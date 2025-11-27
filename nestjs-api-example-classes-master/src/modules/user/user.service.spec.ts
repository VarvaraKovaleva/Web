import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserService],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('должен быть определён', () => {
    expect(service).toBeDefined();
  });

  describe('getAllUsers', () => {
    it('должен возвращать корректный объект', () => {
      const result = service.getAllUsers();

      expect(result).toEqual({
        message: 'Получены данные всех пользователей',
        errCode: 0,
        data: [],
      });
    });
  });

  describe('getUserById', () => {
    it('должен возвращать корректное сообщение с id', () => {
      const id = 5;

      const result = service.getUserById(id);

      expect(result).toEqual({
        message: `Получены данные пользователя с id =${id}`,
        errCode: 0,
        data: [],
      });
    });
  });

  describe('getUserByEmail', () => {
    it('должен возвращать корректное сообщение с id', () => {
      const email = 'email@domin.com';

      const result = service.getUserByEmail(email);

      expect(result).toEqual({
        message: `Получены данные пользователя с email: ${email}`,
        errCode: 0,
        data: [],
      });
    });
  });

  describe('createUser', () => {
    it('должен возвращать сообщение о создании пользователя', () => {
      const dto = { login: 'test-login', password: 'secret' };

      const result = service.createUser(dto);

      expect(result).toEqual({
        message: 'Пользователь создан',
        errCode: 0,
        data: [],
      });
    });
  });


  describe('updateUser', () => {
    it('должен возвращать корректное сообщение с id', () => {
      const id = 5;

      const result = service.updateUser(id);

      expect(result).toEqual({
        message: `Данные пользователя с id =${id} обновлены`,
        errCode: 0,
        data: [],
      });
    });
  });

  

  describe('deleteUser', () => {
    it('должен возвращать корректное сообщение с id', () => {
      const id = 5;

      const result = service.deleteUser(id);

      expect(result).toEqual({
        message: `Профиль пользователя с id =${id} удален`,
        errCode: 0,
        data: [],
      });
    });
  });


});
