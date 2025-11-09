import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { Task } from './task-entity'
import { TaskStatus } from './task-status.enum'

@Injectable()
export class TasksRepository {
    constructor(
        @InjectRepository(Task)
        private readonly taskRepository: Repository<Task>,
    ) { }

    public async getTasks(status?: TaskStatus, search?: string): Promise<Task[]> {
        const query = this.taskRepository.createQueryBuilder('task')

        if (status) {
            query.andWhere('task.status = :status', { status })
        }

        if (search) {
            query.andWhere(
                '(LOWER(task.title) LIKE LOWER(:search) OR (task.description IS NOT NULL AND LOWER(task.description) LIKE LOWER(:search)))',
                { search: `%${search}%` }
            )
        }

        return query.getMany()
    }

    public async findById(id: string): Promise<Task | null> {
        return this.taskRepository.findOne({ where: { id } })
    }

    public async create(data: Partial<Task>): Promise<Task> {
        const task = this.taskRepository.create(data)
        return this.taskRepository.save(task)
    }

    public async deleteById(id: string): Promise<boolean> {
        const result = await this.taskRepository.delete(id)
        return (result.affected ?? 0) > 0
    }

    public async updateEntity(task: Task): Promise<Task> {
        return this.taskRepository.save(task)
    }
}