import { Test, TestingModule } from '@nestjs/testing';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TaskService],
    }).compile();

    service = module.get<TaskService>(TaskService);
  });

  it('должен быть определён', () => {
    expect(service).toBeDefined();
  });

  describe('getAllTasks', () => {
    it('должен возвращать корректный объект', () => {
      const result = service.getAllTasks();

      expect(result).toEqual({
        message: 'Получены данные всех задач',
        errCode: 0,
        data: [],
      });
    });
  });

  describe('getAllUserTasks', () => {
    it('должен возвращать корректный объект', () => {

      const id = 5;
      const result = service.getAllUserTasks(id);

      expect(result).toEqual({
        message: 'Получены данные всех задач пользователя с выбранным id',
        errCode: 0,
        data: [],
      });
    });
  });

  describe('getTaskById', () => {
    it('должен возвращать корректный объект с id', () => {
      const id = 7;

      const result = service.getTaskById(id);

      expect(result).toEqual({
        message: `Получены данные задачи с id =${id}`,
        errCode: 0,
        data: [],
      });
    });
  });

  describe('createTask', () => {
    it('должен возвращать сообщение о создании задачи', () => {
      const dto = { id: 1, title: 'Test task', description: 'Test description', dueDate: '2025-01-01' };

      const result = service.createTask(dto);

      expect(result).toEqual({
        message: 'Задача создана',
        errCode: 0,
        data: [],
      });
    });
  });

  describe('updateTask', () => {
    it('должен возвращать корректный объект с id', () => {
      const dto = { id: 7, title: 'Test task', description: 'Test description', dueDate: '2025-01-01' };

      const result = service.updateTask(dto);

      expect(result).toEqual({
        message: `Задача с id =${dto.id} обновлена`,
        errCode: 0,
        data: [],
      });
    });
  });

});
