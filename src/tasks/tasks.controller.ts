import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common'
import { TasksService } from './tasks.service'
import { Task, TaskStatus } from './task.model'
import { CreateTaskDto } from './dto/create-task-dto'
import { GetTasksFilterDto } from './dto/get-tasks-filter-dto'
import { UpdateTaskStatusDto } from './dto/update-task-status-dto'

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) {
        this.tasksService.getAllTasks()
    }

    @Get()
    public getTasks(@Query() filterDto: GetTasksFilterDto): Task[] {
        if (Object.keys(filterDto).length) {
            return this.tasksService.getTasksWithFilter(filterDto)
        }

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

    @Delete('/:id')
    public deleteTask(@Param('id') id: string) {
        return this.tasksService.deleteTask(id)
    }

    @Patch('/:id/status')
    public updateTaskStatus(
        @Param('id') id: string,
        @Body() updateTaskStatusDto: UpdateTaskStatusDto
    ): Task {
        const { status } = updateTaskStatusDto
        return this.tasksService.updateTaskStatus(id, status)
    }
}
