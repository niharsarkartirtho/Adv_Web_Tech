import { Body, Controller, Get, Param, Post, } from '@nestjs/common';
import { CourseService } from './course.service.js';

@Controller('course')
export class CourseController {
    constructor(private readonly courseservice:CourseService){}
    
    @Get()
    getAllcourse(){
        return this.courseservice.getAllCourse();
    }

    @Get(":id")
    getById(@Param("id") id:string){
        return this.courseservice.getCourseById(id);
    }

    @Post()
    createCourse(@Body() body:{name:string,code:string}){
        return this.courseservice.createCourse(body.name,body.code);
    }
}

