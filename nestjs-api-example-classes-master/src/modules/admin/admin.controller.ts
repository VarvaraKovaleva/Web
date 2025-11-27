import { Controller, Get, Inject, Param } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { TaskService } from '../task/task.service';
import { User } from '../user/user.entities';
import { Repository } from 'typeorm';
import { ResponseDto } from '../../common/dto/response.dto';
import { InjectRepository } from '@nestjs/typeorm';

@Controller()
export class AdminController {

    constructor(@InjectRepository(User) private readonly repo: Repository<User>) {};
    
        async getAllUsers(): Promise<ResponseDto<any[]>> {
            const data = await this.repo.find();
            return new ResponseDto("Получены данные всех пользователей", 0, data);
        }


    @Get('user/:id')
    getUserProfile(@Param('id') id: number): ResponseDto<any[]> {

        const response = this.userService.getUserById(id);
        const data = response.data;

        return new ResponseDto(`Получены данные пользователя с id = ${id}`, 0, data);
    }


    @Get('task')
    getAllTasks(): ResponseDto<any[]> {

        const response = this.taskService.getAllTasks();
        const data = response.data;

        return new ResponseDto("Получены все задачи", 0, data);
    }


    @Get('task/:id')
    getTask(@Param('id') id: number): ResponseDto<any[]> {

        const response = this.taskService.getTaskById(id);
        const data = response.data;

        return new ResponseDto(`Получены данные задачи с id = ${id}`, 0, data);
    }

}