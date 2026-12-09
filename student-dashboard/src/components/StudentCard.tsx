import { useState } from 'react';
import { CourseTag } from './CourseTag';
import { StatBadge } from './StatBadge';

type Course={
  name:string;
  color:string;
};

type StudentCardProps = {
  name: string;
  id: string;
  avatar: string;
  cgpa: number;
  major: string;
  credits: number;
  courses: Course[];
  isFavorite: boolean;
  onFavoriteChange: (id: string, isFavorite: boolean) => void;
};

export const StudentCard = ({name,id,avatar,cgpa,major,credits,courses,isFavorite,onFavoriteChange}:StudentCardProps) => {
  const [favorite, setFavorite] = useState(isFavorite);

  const toggleFavorite = () => {
    const nextFavorite = !favorite;
    setFavorite(nextFavorite);
    onFavoriteChange(id, nextFavorite);
  };

  return (
    <>
    <div className='studentcard'>
        <img src={avatar}></img>
        <button
          type='button'
          className={`favorite_button${favorite ? ' is_favorite' : ''}`}
          aria-label={favorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
          aria-pressed={favorite}
          onClick={toggleFavorite}
        >
          {favorite ? 'Favourited' : 'Favourite'}
        </button>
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
