import { CourseTag } from './CourseTag';
import { StatBadge } from './StatBadge';

type Course={
  name:string;
  color:string;
};

export const StudentCard = ({name,id,avatar,cgpa,major,credits,courses}:{name:string;id:string;avatar:string;cgpa:number;major:string;credits:number;courses:Course[]}) => {
  return (
    <>
    <div className='studentcard'>
        <img src={avatar}></img>
        <p>Student Name: {name}</p>
        <p>Student id: {id}</p>
        <p>major : {major}</p>

        <StatBadge label='CGPA' value={cgpa}></StatBadge>
        <StatBadge label='Total Credits' value={credits}></StatBadge>


        <p className='courses'>
            Courses : {
            courses.map((courses)=>(
            <CourseTag key={courses.name} courseName={courses.name} color={courses.color}></CourseTag>))
            }
        </p>
    </div>
    </>
  )
}
