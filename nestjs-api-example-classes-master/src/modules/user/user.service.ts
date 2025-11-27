import { Injectable } from '@nestjs/common';

import { CreateUserDto } from './dto/create-user.dto';
import { AuthUserDto } from './dto/auth-user.dto';
import { Repository } from 'typeorm'
import { ResponseDto } from '../../common/dto/response.dto';
import { User } from './user.entities';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserService {

    constructor(@InjectRepository(User) private readonly repo: Repository<User>) {};

    async getAllUsers(): Promise<ResponseDto<any[]>> {
        const data = await this.repo.find();
        return new ResponseDto("Получены данные всех пользователей", 0, data);
    }

    getUserById(id: number): ResponseDto<any[]> {
        return new ResponseDto(`Получены данные пользователя с id =${id}`, 0, []);
    }

    getUserByEmail(email: string): ResponseDto<any[]> {
        return new ResponseDto(`Получены данные пользователя с email: ${email}`, 0, []);
    }

    createUser(dto: CreateUserDto): ResponseDto<any[]> {
        return new ResponseDto("Пользователь создан", 0, []);
    }

    updateUser(id: number): ResponseDto<any[]> {
        return new ResponseDto(`Данные пользователя с id =${id} обновлены`, 0, []);
    }

    deleteUser(id: number): ResponseDto<any[]> {
        // return {
        //     message: `Профиль пользователя с id =${id} удален`,
        //     errCode: 0,
        //     data: [],
        // };
        return new ResponseDto(`Профиль пользователя с id =${id} удален`, 0, []);
    }

}
