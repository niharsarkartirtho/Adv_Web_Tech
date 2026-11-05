import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';

@Injectable()
export class CourseService {
  getAllCourses() {
    return { message: 'All course fetched succesfully', data: [] };
  }

  getCourseById(id: string) {
    return { message: 'Course fetched succesfully', id: id };
  }

  createCourse(dto: CreateCourseDto) {
    const course = {
      message: 'Course created succesfully',
      data: dto,
    };
    return course;
  }

  updateCourse(id: string, dto: UpdateCourseDto) {
    return {
      message: 'Course updated succesfully',
      id: id,
      data: dto,
    };
  }

  patchCourse(id: string, dto: UpdateCourseDto) {
    return {
      message: 'Course patched succesfully',
      id: id,
      updatedFields: dto,
    };
  }

  deleteCourse(id: string) {
    return {
      message: 'course delted succesfully',
      id: id,
    };
  }

  uploadCourseMaterial(id: string, file: Express.Multer.File) {
    return {
        message: "Material uploaded successfully",
        courseId: id,
        filename: file.filename,
        path: `uploads/${file.filename}`
    };
  }
}
