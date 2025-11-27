import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { TaskService } from '../task/task.service';
import { CreateTaskDto } from '../task/dto/create-task.dto';
import { ResponseDto } from '../../common/dto/response.dto';

@Controller()
export class MeController {

    constructor(private readonly userService: UserService, private readonly taskService: TaskService) { }

    @Get()
    getProfile(): ResponseDto<any[]> {

        const id = 1; // Значение должно быть получено из токена авторизации
        const response = this.userService.getUserById(id);
        const data = response.data;

        return new ResponseDto("Мой профиль", 0, data);
    }

    @Patch()
    updateProfile(): ResponseDto<any[]> {

        const id = 1; // Значение должно быть получено из токена авторизации
        const response = this.userService.updateUser(id);
        const data    = response.data;

        return new ResponseDto("Мой профиль обновлен", 0, data);
    }

    @Delete()
    deleteProfile(): ResponseDto<any[]> {

        const id = 1; // Значение должно быть получено из токена авторизации
        const response = this.userService.deleteUser(id);
        const data = response.data;

        return new ResponseDto("Мой профиль удален", 0, data);
    }

    @Post('task')
    createTask(@Body() dto: CreateTaskDto): ResponseDto<any[]> {

        dto.id = 1; // Значение должно быть получено из токена авторизации
        const response = this.taskService.createTask(dto);
        const data = response.data;

        return new ResponseDto("Задача создана", 0, data);
    }

    @Get('task')
    getTasks(): ResponseDto<any[]> {

        const id = 1; // Значение должно быть получено из токена авторизации
        const response = this.taskService.getAllUserTasks(id);
        const data = response.data;

        return new ResponseDto("Все задачи пользователя", 0, data);
    }
}

