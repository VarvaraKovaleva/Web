import { Injectable } from '@nestjs/common';

import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ResponseDto } from '../../common/dto/response.dto';

@Injectable()
export class TaskService {

    // В данном случае везде будем возвращать обычный js-объект, затем он
    // будет автоматически преобразован в json-объект (т.е. строку).
    // Но технически можно было бы сразу передавать json-объект, т.е.
    // надо было бы брать ключи в кавычки. С другой стороны надо помнить, что 
    // JS не делает различия между ключами в кавычках и без. Для него все это
    // является js-объектом. При необходимости потом он сам превращает такие объекты в 
    // форматированные строки типа json.
    
    getAllTasks(): ResponseDto<any[]> {
        return new ResponseDto("Получены данные всех задач", 0, []);
    }

    getAllUserTasks(userId: number): ResponseDto<any[]> {
        return new ResponseDto("Получены данные всех задач пользователя с выбранным id", 0, []);
    }

    getTaskById(id: number): ResponseDto<any[]> {
        return new ResponseDto(`Получены данные задачи с id =${id}`, 0, []);
    }

    createTask(dto: CreateTaskDto): ResponseDto<any[]> {
        return new ResponseDto("Задача создана", 0, []);
    }

    updateTask(dto: UpdateTaskDto): ResponseDto<any[]> {
        return new ResponseDto(`Задача с id =${dto.id} обновлена`, 0, []);
    }

}
