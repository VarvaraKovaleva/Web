import { Module } from '@nestjs/common';
import { MeController } from './me.controller';
import { UserModule } from '../user/user.module';
import { TaskModule } from '../task/task.module';

@Module({
  imports: [UserModule, TaskModule],
  controllers: [MeController]
})
export class MeModule {}
