import { Injectable } from '@nestjs/common';
import {
  Course,
  CourseLevel,
} from './course.interface';
import { CreateCourseDto } from './dto/create-course.dto';

@Injectable()
export class CoursesService {
  private courses: Course[] = [
    {
      id: 1,
      name: 'HTML y CSS',
      level: 'basic',
      active: true,
      durationHours: 20,
    },
    {
      id: 2,
      name: 'TypeScript',
      level: 'intermediate',
      active: true,
      durationHours: 30,
    },
    {
      id: 3,
      name: 'Docker',
      level: 'intermediate',
      active: true,
      durationHours: 15,
    },
    {
      id: 4,
      name: 'NestJS',
      level: 'advanced',
      active: false,
      durationHours: 40,
    },
  ];

  findAll(level?: CourseLevel): Course[] {
    if (!level) {
      return this.courses;
    }

    return this.courses.filter(
      (course) => course.level === level,
    );
  }

  findActive(): Course[] {
    return this.courses.filter(
      (course) => course.active,
    );
  }

  search(name: string): Course[] {
    const term = name.toLowerCase();

    return this.courses.filter((course) =>
      course.name.toLowerCase().includes(term),
    );
  }

  findOne(id: number): Course | undefined {
    return this.courses.find(
      (course) => course.id === id,
    );
  }

  create(data: CreateCourseDto): Course {
    const newCourse: Course = {
      id: this.courses.length + 1,
      name: data.name,
      level: data.level,
      active: true,
      durationHours: data.durationHours,
    };

    this.courses.push(newCourse);

    return newCourse;
  }
}