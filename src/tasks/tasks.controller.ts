import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import { TasksService } from './tasks.service'
import { Task } from './task.model'
import { CreateTaskDto } from './dto/create-task-dto'

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) {
        this.tasksService.getAllTasks()
    }

    @Get()
    public getAllTasks(): Task[] {
        return this.tasksService.getAllTasks()
    }

    @Get('/:id')
    public getTaskById(@Param('id') id: string): Task {
        return this.tasksService.getTaskById(id)
    }

    @Post()
    public createTask(@Body() createTaskDto: CreateTaskDto): Task {
        return this.tasksService.createTask(createTaskDto)
    }
}
