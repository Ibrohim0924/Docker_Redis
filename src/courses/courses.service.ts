import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './entities/course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
  ) {}

  async create(createCourseDto: CreateCourseDto) {
    const course = this.courseRepository.create(createCourseDto);
    return await this.courseRepository.save(course);
  }

  async findAll() {
    return await this.courseRepository.find({ relations: ['students'] });
  }

  async findOne(id: number): Promise<Course> {
    const course = await this.courseRepository.findOne({
      where: { id },
      relations: ['students'],
    });

    if (!course) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }

    return course;
  }

  async update(id: number, updateCourseDto: UpdateCourseDto) {
    const course = await this.courseRepository.findOne({
      where: { id }
    });

    if (!course) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }
    const update = await this.courseRepository.update(id, updateCourseDto);
    return update;
  }

  async remove(id: number) {
    const course = await this.courseRepository.findOne({
      where: { id }
    });

    if (!course) {
      throw new NotFoundException(`Course with id ${id} not found`);
    }
    await this.courseRepository.delete(id);
  }
}
