import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { CourseService } from '../course/course.service.js';
import { NotificationService } from '../notification/notification.service.js';

@Injectable()
export class EnrollmentService {
    constructor(
        private readonly courseservice:CourseService,
        @Inject(forwardRef(()=>NotificationService))
        private notificationservice:any, //NotificationService,
    ){}
   
  
    enrollStudents(studentName:string,courseId:string){
        const course =  this.courseservice.getCourseById(courseId);

        const notify = this.notificationservice.sendNotification(studentName,"Enrollment done")
        return {message:'student enrolled succesfully',student:studentName,course:course,notification:notify};
    }

    getEnrollments(){
        return {message:"all enrollments feteched",data:[]};
    }
}
