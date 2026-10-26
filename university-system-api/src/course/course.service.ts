import { Injectable } from '@nestjs/common';

@Injectable()
export class CourseService {
    getAllCourse(){
        return{ message:"All course fetched",data:[]};
    }
    getCourseById(id:string){
        return {message:'course fetched',id:id};
    }
    createCourse(name:string,code:string){
        return {message:"course created",data:{name,code}};
    }
}
