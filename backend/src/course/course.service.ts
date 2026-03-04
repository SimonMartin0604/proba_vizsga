import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { PrismaService } from 'src/prisma.service';
import { NotFoundError } from 'rxjs';
import { CreateApplicationDto } from 'src/applications/dto/create-application.dto';

@Injectable()
export class CourseService {
  constructor(private readonly db: PrismaService) {}
  async apply(id: number){
    const course = await this.db.courses.findFirst({
      where: { id: id },
      select: {
        length: true,
      },
    });

    if (!course) {
      throw new NotFoundException("Course not found");
    }

    return this.db.applications.create({
      data: {
        course_id: id,
        price: course.length * 500,
      },
    });
  }
      

  create(createCourseDto: CreateCourseDto) {
    return this.db.courses.create({
      data: createCourseDto,
      select: {
        name: true,
        type: true,
        length: true,
        instructor: true,
        created_at: false,
        updated_at: false,
      },
    });
  }

  findAll() {
    return this.db.courses.findMany({
      select: {
        id: true,
        name: true,
        type: true,
        length: true,
        instructor: true,
        created_at: false,
        updated_at: false,
      },
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} course`;
  }

  update(id: number, updateCourseDto: UpdateCourseDto) {
    return `This action updates a #${id} course`;
  }

  remove(id: number) {
    return `This action removes a #${id} course`;
  }
}
