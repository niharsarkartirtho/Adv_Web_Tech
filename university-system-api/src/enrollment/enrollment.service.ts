import { Injectable } from '@nestjs/common';
import { CourseService } from '../course/course.service.js';

@Injectable()
export class EnrollmentService {
    constructor(private readonly courseservice:CourseService){}

    enrollStudents(studentName:string,courseId:string){
        const course =  this.courseservice.getCourseById(courseId);
        return {message:'student enrolled succesfully',student:studentName,course:course};
    }

    getEnrollments(){
        return {message:"all enrollments feteched",data:[]};
    }
}
