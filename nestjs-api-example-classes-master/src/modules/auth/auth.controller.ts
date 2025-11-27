import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ResponseDto } from '../../common/dto/response.dto';

@Controller()
export class AuthController {
    constructor(private readonly authService: AuthService) { }
    
    @Post('signup')
    signUp(@Body() { login, password }: { login: string, password: string }): ResponseDto<any[]> {

        const response = this.authService.signUp({ login, password })
        const data = response.data;

        return new ResponseDto("Пользователь зарегистрирован", 0, data);
    }

    @Post('signin')
    signIn(@Body() { login, password }: { login: string, password: string }): ResponseDto<any[]> {

        const response = this.authService.signIn({ login, password });
        const data = response.data;

        return new ResponseDto("Пользователь аутентифицирован", 0, data);
    }

    @Post('recovery')
    recovery(recoveryToken): ResponseDto<any[]> {

        const response = this.authService.recovery(recoveryToken);
        const data = response.data;

        return new ResponseDto("Пароль восстановлен", 0, data);
    }
}
