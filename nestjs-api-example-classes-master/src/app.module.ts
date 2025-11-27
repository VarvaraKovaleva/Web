import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RouterModule } from '@nestjs/core';

import { UserModule } from './modules/user/user.module';
import { TaskModule } from './modules/task/task.module';
import { AuthModule } from './modules/auth/auth.module';
import { AdminModule } from './modules/admin/admin.module';
import { MeModule } from './modules/me/me.module';
import { TypeOrmModule } from '@nestjs/typeorm'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: '_it323ofnestjs',
      autoLoadEntities: true,
      synchronize: true,
    }),
    RouterModule.register([{
      path: 'admin',
      module: AdminModule,
    },
    {
      path: 'me',
      module: MeModule,
    },
    {
      path: 'auth',
      module: AuthModule,
    }
    ]),
    UserModule,
    TaskModule,
    AuthModule,
    AdminModule,
    MeModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
