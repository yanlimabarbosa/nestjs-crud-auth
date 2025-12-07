import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { User } from 'src/auth/user.entity'
import { Repository } from 'typeorm'
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto'
import { Task } from './task-entity'

@Injectable()
export class TasksRepository {
  private logger = new Logger('TasksRepository', { timestamp: true })

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>
  ) {}

  public async getTasks(
    filterDto: GetTasksFilterDto,
    user: User
  ): Promise<Task[]> {
    const { status, search } = filterDto

    const query = this.taskRepository.createQueryBuilder('task')
    query.where({ user })

    if (status) {
      query.andWhere('task.status = :status', { status })
    }

    if (search) {
      query.andWhere(
        '(LOWER(task.title) LIKE LOWER(:search) OR (task.description IS NOT NULL AND LOWER(task.description) LIKE LOWER(:search)))',
        { search: `%${search}%` }
      )
    }

    try {
      const tasks = await query.getMany()
      return tasks
    } catch (error) {
      this.logger.error(
        `Failed to retrieve tasks for user "${user.username}". Filters: ${JSON.stringify(
          filterDto
        )}`,
        error.stack
      )
      throw new InternalServerErrorException()
    }
  }

  public async findById(id: string, user: User): Promise<Task | null> {
    return this.taskRepository.findOne({ where: { id, user } })
  }

  public async create(data: Partial<Task>, user: User): Promise<Task> {
    const task = this.taskRepository.create({
      ...data,
      user,
    })
    return this.taskRepository.save(task)
  }

  public async deleteById(id: string, user: User): Promise<boolean> {
    const result = await this.taskRepository.delete({ user, id })
    return (result.affected ?? 0) > 0
  }

  public async updateEntity(task: Task): Promise<Task> {
    return this.taskRepository.save(task)
  }
}
