import { Injectable, NotFoundException } from '@nestjs/common'
import { User } from 'src/auth/user.entity'
import { CreateTaskDto } from './dto/create-task.dto'
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto'
import { Task } from './task-entity'
import { TaskStatus } from './task-status.enum'
import { TasksRepository } from './tasks.repository'

@Injectable()
export class TasksService {
  constructor(private readonly tasksRepository: TasksRepository) {}

  public async getTasks(filterDto: GetTasksFilterDto): Promise<Task[]> {
    const { status, search } = filterDto
    return this.tasksRepository.getTasks(status, search)
  }

  public async getTaskById(id: string): Promise<Task> {
    const task = await this.tasksRepository.findById(id)
    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`)
    }
    return task
  }

  public async createTask(
    createTaskDto: CreateTaskDto,
    user: User
  ): Promise<Task> {
    return this.tasksRepository.create(
      {
        status: TaskStatus.OPEN,
        ...createTaskDto,
      },
      user
    )
  }

  public async deleteTask(id: string): Promise<void> {
    const deleted = await this.tasksRepository.deleteById(id)
    if (!deleted) {
      throw new NotFoundException(`Task with id ${id} not found`)
    }
  }

  public async updateStatusById(id: string, status: TaskStatus): Promise<Task> {
    const task = await this.getTaskById(id)

    task.status = status

    return this.tasksRepository.updateEntity(task)
  }
}
