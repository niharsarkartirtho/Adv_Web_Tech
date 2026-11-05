import {IsNotEmpty,IsString,IsNumber,Min,IsOptional,Max} from 'class-validator';
import {Type} from 'class-transformer';
export class CreateCourseDto{
    @IsNotEmpty()
    @IsString()
    name:string;

    @IsNotEmpty()
    @IsString()
    code:string;

    @IsNotEmpty()
    @IsString()
    instructor:string;

    @Type(()=>Number)
    @Min(1)
    @Max(6)
    @IsNumber({}, { message: 'credits have to be a number' })
    credits:number;

    @IsOptional()
    @IsString()
    description?:string;
}