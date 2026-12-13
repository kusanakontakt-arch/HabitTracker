import { useState } from 'react'
import Home from './components/Home';
import AddHabit from './components/AddHabit';
import HabitGrid from './components/HabitGrid';


export default function App() {
  const [tab, setTab] = useState("home")
  
  
  return (
    <div className="App">

      <button onClick={() => setTab("home")}>Home</button>
      <button onClick={() => setTab("track")}>Track Habit</button>
      <button onClick={() => setTab("add")}>Add habit</button>

      {tab === "home" && <Home/>}
      {tab === "track" && <HabitGrid/>}
      {tab === "add" && <AddHabit/>}
    </div>
  );
}