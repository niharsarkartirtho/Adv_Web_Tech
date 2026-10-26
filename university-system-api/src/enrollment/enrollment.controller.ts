import { Body, Controller, Get, Post } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service.js';

@Controller('enrollment')
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @Get()
  getEnrollment(){
    return this.enrollmentService.getEnrollments();
  }

  @Post()
  enrollStudent(@Body() body:{name:string,courseid:string}){
    return this.enrollmentService.enrollStudents(body.name,body.courseid);
  }

}
