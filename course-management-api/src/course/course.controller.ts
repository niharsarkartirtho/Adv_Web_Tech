import {Body,Controller,Delete,Get,Param,Patch,Post,Put,UploadedFile,UseInterceptors,BadRequestException} from '@nestjs/common';
import { CourseService } from './course.service.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, basename } from 'path';

@Controller('course')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Get()
  getAllCourses() {
    return this.courseService.getAllCourses();
  }

  @Get(':id')
  getCourseById(@Param('id') id: string) {
    return this.courseService.getCourseById(id);
  }

  @Post()
  createCourse(@Body() body: CreateCourseDto) {
    return this.courseService.createCourse(body);
  }

  @Put(':id')
  updateCourse(@Param('id') id: string, @Body() body: UpdateCourseDto) {
    return this.courseService.updateCourse(id, body);
  }

  @Patch(':id')
  patchCourse(@Param('id') id: string, @Body() body: UpdateCourseDto) {
    return this.courseService.patchCourse(id, body);
  }

  @Delete(':id')
  deleteCourse(@Param('id') id: string) {
    return this.courseService.deleteCourse(id);
  }

  @Post(':id/upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './src/uploads',
        filename: (req, file, cb) => {
          const fileName =
          Date.now() + '-' + basename(file.originalname);
          cb(null, fileName);
        }
      }),

      limits: {fileSize: 2 * 1024 * 1024},

      fileFilter: (req, file, cb) => {
        const allowedExtensions = ['.jpg','.jpeg','.png','.pdf'];

        const extension = extname(file.originalname).toLowerCase();

        if (allowedExtensions.includes(extension)) {
          cb(null, true);
        } 
        else {
          cb(new BadRequestException('Only JPG, JPEG, PNG and PDF files are allowed'),false);
        }
      }
    })
  )
  uploadCourseMaterial(@Param('id') id: string, @UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Please upload a file');
    }
    return this.courseService.uploadCourseMaterial(id, file);
  }
}
