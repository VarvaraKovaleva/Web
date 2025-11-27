import { Test, TestingModule } from '@nestjs/testing';
import { MeController } from './me.controller';
import { UserService } from '../user/user.service';
import { TaskService } from '../task/task.service';
import { CreateTaskDto } from '../task/dto/create-task.dto';

describe('MeController', () => {
  let controller: MeController;
  let userService: UserService;
  let taskService: TaskService;

  const mockUserService = {
    getUserById: jest.fn(),
    updateUser: jest.fn(),
    deleteUser: jest.fn(),
  };

  const mockTaskService = {
    createTask: jest.fn(),
    getAllUserTasks: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MeController],
      providers: [
        { provide: UserService, useValue: mockUserService },
        { provide: TaskService, useValue: mockTaskService },
      ],
    }).compile();

    controller = module.get<MeController>(MeController);
    userService = module.get<UserService>(UserService);
    taskService = module.get<TaskService>(TaskService);
  });

  afterEach(() => jest.clearAllMocks());

  // ============================
  // GET /
  // ============================
  it('should return profile data for GET /', () => {
    const fakeUser = [{ id: 1, name: 'John' }];

    mockUserService.getUserById.mockReturnValue({
      message: 'OK',
      errCode: 0,
      data: fakeUser,
    });

    const result = controller.getProfile();

    expect(userService.getUserById).toHaveBeenCalledWith(1);
    expect(result).toEqual({
      message: 'Мой профиль',
      errCode: 0,
      data: fakeUser,
    });
  });

  // ============================
  // PATCH /
  // ============================
  it('should update profile for PATCH /', () => {
    mockUserService.updateUser.mockReturnValue({
      message: 'UPDATED',
      errCode: 0,
      data: [],
    });

    const result = controller.updateProfile();

    expect(userService.updateUser).toHaveBeenCalledWith(1);
    // Контроллер игнорирует data из сервиса и возвращает пустой массив
    expect(result).toEqual({
      message: 'Мой профиль обновлен',
      errCode: 0,
      data: [],
    });
  });

  // ============================
  // DELETE /
  // ============================
  it('should delete profile for DELETE /', () => {
    mockUserService.deleteUser.mockReturnValue({
      message: 'DELETED',
      errCode: 0,
      data: [],
    });

    const result = controller.deleteProfile();

    expect(userService.deleteUser).toHaveBeenCalledWith(1);
    // Контроллер возвращает только message и errCode
    expect(result).toEqual({
      message: 'Мой профиль удален',
      errCode: 0,
      data: [],
    });
  });

  // ============================
  // POST /task
  // ============================
  it('should create task for POST /task', () => {
    const dto: CreateTaskDto = {
      // поля, которые у тебя есть в CreateTaskDto
      // пример:
      title: 'Test task',
      description: 'desc',
      // id здесь может быть не задан, контроллер его перезапишет
    } as any;

    const expectedTask = [{ id: 1, title: 'Test task' }];

    mockTaskService.createTask.mockReturnValue({
      message: 'OK',
      errCode: 0,
      data: expectedTask,
    });

    const result = controller.createTask(dto);

    // Проверяем, что в сервис ушёл dto с id = 1
    expect(taskService.createTask).toHaveBeenCalledWith(
      expect.objectContaining({ id: 1 }),
    );

    expect(result).toEqual({
      message: 'Задача создана',
      errCode: 0,
      data: expectedTask,
    });
  });

  // ============================
  // GET /task
  // ============================
  it('should return all user tasks for GET /task', () => {
    const fakeTasks = [{ id: 1, title: 'Task 1' }];

    mockTaskService.getAllUserTasks.mockReturnValue({
      message: 'OK',
      errCode: 0,
      data: fakeTasks,
    });

    const result = controller.getTasks();

    expect(taskService.getAllUserTasks).toHaveBeenCalledWith(1);
    expect(result).toEqual({
      message: 'Все задачи пользователя',
      errCode: 0,
      data: fakeTasks,
    });
  });
});
