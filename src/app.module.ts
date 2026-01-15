import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { DataSource } from 'typeorm';
import { Users} from './user/user.entity';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ShiftsModule } from './shifts/shifts.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users]),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'rootpass123',
      database: 'MILITARY_DB',
      entities: [Users],
      synchronize: true,
    }),
    UserModule,
    AuthModule,
    UsersModule,
    ShiftsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule { 
  constructor(private dataSource: DataSource) {}
}