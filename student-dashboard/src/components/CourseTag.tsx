export const CourseTag = ({courseName,color}:{courseName:string;color:string }) => {
  return (
    <>
    <span className='course_tag' style={{color:color}}>{courseName} </span>
    </>
  )
}
