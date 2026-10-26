import { forwardRef, Injectable ,Inject } from '@nestjs/common';
import { EnrollmentService } from '../enrollment/enrollment.service.js';

@Injectable()
export class NotificationService {
    
    constructor(
        @Inject(forwardRef(()=>EnrollmentService))
        private enrollmentService:any, //EnrollmentService,
    ){}

    sendNotification(studentName:string,message:string){
        return {Name:studentName,message:message};
    }

    checkEnrollmentAndNotify(studentName:string,courseId:string){
        const data = this.enrollmentService.getEnrollments();
         
        return {studentName:studentName,courseId:courseId,data};
    }
}
