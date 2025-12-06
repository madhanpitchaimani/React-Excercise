import React from 'react'
import Task1 from './Components/Task1'
import Task2 from '../src/Components/Task2';
import Task3 from '../src/Components/Task3';
import Form from '../src/Components/Form';
import MovieCard from './Components/Props/MovieCard';
import StudentForm from './Components/Props/StudentForm';
import Provider from './Components/Props/ContextFile/Provider';
import Wrap from '../src/Components/ToggleTheme/Wrap'
import Usersystem from './Components/API/Usersystem';
import Reservation from './Components/Reservation';
function App() {
  return (
    <div>
        <Task1/>
        <Task2/>
         <Task3/>
         <Form/>
    <MovieCard/>
    <StudentForm/>
    <Provider/>
    <Wrap/>
    <Usersystem/>
      <Reservation/>

    </div>
  )
}

export default App