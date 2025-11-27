import { Injectable } from '@nestjs/common';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';
import { ResponseDto } from '../../common/dto/response.dto';

@Injectable()
export class AuthService {

    signUp(dto: SignUpDto): ResponseDto<any[]> {
        return new ResponseDto("Пользователь зарегистрирован", 0, []);
    }

    signIn(dto: SignInDto): ResponseDto<any[]> {
        return new ResponseDto("Пользователь аутентифицирован", 0, []);
    }

    recovery(recoveryToken: string): ResponseDto<any[]> {
        return new ResponseDto("Пароль восстановлен", 0, []);
    }

}
