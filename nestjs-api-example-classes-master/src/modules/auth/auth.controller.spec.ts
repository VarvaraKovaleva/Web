import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  const mockAuthService = {
    signUp: jest.fn(),
    signIn: jest.fn(),
    recovery: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => jest.clearAllMocks());

  // ============================
  // TEST: signup
  // ============================
  it('should call authService.signUp and return its response', () => {
    const dto = { login: 'test', password: '123' };
    const expectedResponse = {
      message: 'Пользователь зарегистрирован',
      errCode: 0,
      data: [],
    };

    mockAuthService.signUp.mockReturnValue(expectedResponse);

    const result = controller.signUp(dto);

    expect(service.signUp).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expectedResponse);
  });

  // ============================
  // TEST: signin
  // ============================
  it('should call authService.signIn and return its response', () => {
    const dto = { login: 'user', password: 'pass' };
    const expectedResponse = {
      message: 'Пользователь аутентифицирован',
      errCode: 0,
      data: [{ token: 'abc' }],
    };

    mockAuthService.signIn.mockReturnValue(expectedResponse);

    const result = controller.signIn(dto);

    expect(service.signIn).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expectedResponse);
  });

  // ============================
  // TEST: recovery
  // ============================
  it('should call authService.recovery and return its response', () => {
    const token = 'recovery-token';
    const expectedResponse = {
      message: 'Пароль восстановлен',
      errCode: 0,
      data: [],
    };

    mockAuthService.recovery.mockReturnValue(expectedResponse);

    const result = controller.recovery(token);

    expect(service.recovery).toHaveBeenCalledWith(token);
    expect(result).toEqual(expectedResponse);
  });
});
