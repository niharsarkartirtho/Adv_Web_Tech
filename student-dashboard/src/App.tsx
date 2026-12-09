import { useEffect, useState } from 'react';
import './App.css'
import { DashBoard } from './components/DashBoard'
import { StatBadge } from './components/StatBadge'
import { StudentCard } from './components/StudentCard'
import { SearchBar } from './components/SearchBar';
import { SortControls, type SortOption } from './components/SortControls';

type Student = {
  name: string;
  id: string;
  cgpa: number;
  avatar: string;
  major: string;
  credits: number;
  courses: { name: string; color: string }[];
};

const stu1: Student = {
  name: "Nihar",
  id: "101",
  cgpa: 0,
  avatar: "https://i.pravatar.cc/150?img=46",
  major: "Computer Science",
  credits: 90,
  courses: [
    { name: "Data Structures", color: "#6366f1" },
    { name: "Databases", color: "#14b8a6" },
  ],
};

const stu2: Student = {
  name: "Tirtho",
  id: "102",
  cgpa: 3.4,
  avatar: "https://i.pravatar.cc/150?img=12",
  major: "Software Engineering",
  credits: 84,
  courses: [
    { name: "OOP", color: "#f59e0b" },
    { name: "Web Tech", color: "#3b82f6" },
  ],
};

const stu3: Student = {
  name: "Sagor",
  id: "103",
  cgpa: 3.9,
  avatar: "https://i.pravatar.cc/150?img=30",
  major: "Data Science",
  credits: 102,
  courses: [
    { name: "Machine Learning", color: "#8b5cf6" },
    { name: "Statistics", color: "#10b981" },
  ],
};

const stu4: Student = {
  name: "Priyonto",
  id: "104",
  cgpa: 3.2,
  avatar: "https://i.pravatar.cc/150?img=15",
  major: "Electrical Engineering",
  credits: 78,
  courses: [
    { name: "Circuits", color: "#f97316" },
    { name: "Signals", color: "#0ea5e9" },
  ],
};

const stu5: Student = {
  name: "Kaushik",
  id: "105",
  cgpa: 4.0,
  avatar: "https://i.pravatar.cc/150?img=33",
  major: "Electrical Engineering",
  credits: 78,
  courses: [
    { name: "Circuits", color: "#f97316" },
    { name: "Signals", color: "#0ea5e9" },
  ],
};

const Students: Student[] = [stu1, stu2, stu3, stu4, stu5];
function App() {

  const [students, setstudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => new Set());
  const [sortOption, setSortOption] = useState<SortOption>('default');

  useEffect(() => {
    const timer = setTimeout(() => {
      setstudents(Students);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);


  const [searchQuery,setSearchChange] =  useState("");

  const filteredStudents = students.filter(
  (student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
);

  const displayedStudents = [...filteredStudents].sort((first, second) => {
    if (sortOption === 'name') return first.name.localeCompare(second.name);
    if (sortOption === 'gpa') return second.cgpa - first.cgpa;
    return 0;
  });

  useEffect(() => {
    const count = displayedStudents.length;
    document.title = `Dashboard — ${count} Student${count === 1 ? '' : 's'}`;
  }, [displayedStudents.length]);

  const handleFavoriteChange = (id: string, isFavorite: boolean) => {
    setFavoriteIds((currentFavorites) => {
      const nextFavorites = new Set(currentFavorites);
      if (isFavorite) nextFavorites.add(id);
      else nextFavorites.delete(id);
      return nextFavorites;
    });
  };

  return (
    <>
    <DashBoard title={"AIUB Student Dashboard"} tagline={"Wellcome to AIUB student dashboard  Where Leaders are Created"} favoriteCount={favoriteIds.size}></DashBoard>
    <div className='container'>
      <StatBadge label="Total Students" value={filteredStudents.length} />
      <SearchBar searchQuery={searchQuery} OnSearchChange={setSearchChange} />
      <SortControls sortOption={sortOption} onSortChange={setSortOption} />
      {loading ? (<div className='spiner'></div>) : (

      <div className='cards'>
        {
        displayedStudents.map((student) =>(
          <StudentCard key={student.id} name={student.name} id={student.id} avatar={student.avatar} cgpa={student.cgpa} major={student.major} credits={student.credits} courses={student.courses} isFavorite={favoriteIds.has(student.id)} onFavoriteChange={handleFavoriteChange}></StudentCard>
        ))
        }
        {displayedStudents.length === 0 && <p>No students found.</p>}
      </div>)}
        
    </div>
    </>
  )
}

export default App
