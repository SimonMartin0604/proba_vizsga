import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { CourseModule } from './course/course.module';
import { ApplicationsModule } from './applications/applications.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }), CourseModule, ApplicationsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
