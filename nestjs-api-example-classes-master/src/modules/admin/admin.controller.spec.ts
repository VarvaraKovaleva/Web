import { Test, TestingModule } from '@nestjs/testing';
import { AdminController } from './admin.controller';
import { UserService } from '../user/user.service';
import { TaskService } from '../task/task.service';

describe('AdminController', () => {
  let controller: AdminController;
  let userService: UserService;
  let taskService: TaskService;

  const mockUserService = {
    getAllUsers: jest.fn(),
    getUserById: jest.fn(),
  };

  const mockTaskService = {
    getAllTasks: jest.fn(),
    getTaskById: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AdminController],
      providers: [
        { provide: UserService, useValue: mockUserService },
        { provide: TaskService, useValue: mockTaskService },
      ],
    }).compile();

    controller = module.get<AdminController>(AdminController);
    userService = module.get<UserService>(UserService);
    taskService = module.get<TaskService>(TaskService);
  });

  afterEach(() => jest.clearAllMocks());

  // ============================
  // TEST: getAllUsers
  // ============================
  it('should return all users', () => {
    const fakeUsers = [{ id: 1 }, { id: 2 }];
    mockUserService.getAllUsers.mockReturnValue({
      message: 'OK',
      errCode: 0,
      data: fakeUsers,
    });

    const result = controller.getAllUsers();

    expect(userService.getAllUsers).toHaveBeenCalled();
    expect(result).toEqual({
      message: 'Получены все пользователи',
      errCode: 0,
      data: fakeUsers,
    });
  });

  // ============================
  // TEST: getUserProfile
  // ============================
  it('should return user by id', () => {
    const id = 5;
    const fakeUser = [{ id, name: 'John' }];

    mockUserService.getUserById.mockReturnValue({
      message: 'OK',
      errCode: 0,
      data: fakeUser,
    });

    const result = controller.getUserProfile(id);

    expect(userService.getUserById).toHaveBeenCalledWith(id);
    expect(result).toEqual({
      message: `Получены данные пользователя с id = ${id}`,
      errCode: 0,
      data: fakeUser,
    });
  });

  // ============================
  // TEST: getAllTasks
  // ============================
  it('should return all tasks', () => {
    const fakeTasks = [{ id: 1 }, { id: 2 }];

    mockTaskService.getAllTasks.mockReturnValue({
      message: 'OK',
      errCode: 0,
      data: fakeTasks,
    });

    const result = controller.getAllTasks();

    expect(taskService.getAllTasks).toHaveBeenCalled();
    expect(result).toEqual({
      message: 'Получены все задачи',
      errCode: 0,
      data: fakeTasks,
    });
  });

  // ============================
  // TEST: getTask
  // ============================
  it('should return task by id', () => {
    const id = 10;
    const fakeTask = [{ id, title: 'Fix bug' }];

    mockTaskService.getTaskById.mockReturnValue({
      message: 'OK',
      errCode: 0,
      data: fakeTask,
    });

    const result = controller.getTask(id);

    expect(taskService.getTaskById).toHaveBeenCalledWith(id);
    expect(result).toEqual({
      message: `Получены данные задачи с id = ${id}`,
      errCode: 0,
      data: fakeTask,
    });
  });
});
