import { Injectable, NotFoundException } from '@nestjs/common'
import { Task, TaskStatus } from './task.model'
import { v4 as uuid } from 'uuid'
import { CreateTaskDto } from './dto/create-task-dto'
import { GetTasksFilterDto } from './dto/get-tasks-filter-dto'

@Injectable()
export class TasksService {
    private tasks: Task[] = []

    public getAllTasks(): Task[] {
        return this.tasks
    }

    public getTasksWithFilter(filterDto: GetTasksFilterDto) {
        const { status, search } = filterDto

        let tasks = this.getAllTasks()

        if (status) {
            tasks = tasks.filter((task) => task.status === status)
        }

        if (search) {
            tasks = tasks.filter((t) =>
                [t.title, t.description].some((f) =>
                    f?.toLowerCase().includes(search.toLowerCase()),
                ),
            )
        }

        return tasks
    }

    public getTaskById(id: string): Task {
        const task = this.tasks.find((task) => task.id === id)

        if (!task) {
            throw new NotFoundException('Task not found')
        }
        return task
    }

    public createTask(createTaskDto: CreateTaskDto): Task {
        const { title, description } = createTaskDto

        const task: Task = {
            id: uuid(),
            title,
            description,
            status: TaskStatus.OPEN,
        }

        this.tasks.push(task)

        return task
    }

    public deleteTask(id: string) {
        this.tasks = this.tasks.filter((task) => task.id !== id)
    }

    public updateTaskStatus(id: string, status: any) {
        const task = this.getTaskById(id)
        task.status = status
        return task
    }
}
