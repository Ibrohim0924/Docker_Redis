import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseModule } from './courses/courses.module';
import { StudentsModule } from './students/students.module'
import { RedisModule } from '@nestjs-modules/ioredis';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'ibrohimjon0924',
      database: 'learning_center',
      autoLoadEntities: true,
      synchronize: true, 
    }),
    RedisModule.forRoot({
      type: 'single',
      url: 'redis://localhost:6379'
    }),
    CourseModule,
    StudentsModule,
  ],
})
export class AppModule {}
