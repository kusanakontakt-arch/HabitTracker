import { useState,useEffect } from "react";

export default function AddHabit() {
    const [habit,setHabit] = useState("")
   
    const [habits, setHabits] = useState([])
  
    useEffect(() =>
    {
      localStorage.setItem('habits', habits);
    }, [habits])

function handleAddHabit(){
    setHabits([...habits,habit])
}

  return (
    <div>
      <form>
        <input 
        type="text" 
        placeholder="Type habit..." 
        value={habit}
        onChange={e => setHabit(e.target.value)}
       
        />
        
        <button type="button" onClick={handleAddHabit} >Accept</button>
        
        
          <ol>
            {habits.map(habit =>
            <li key={habit}> {habit} was added to the list</li>
            
            )}
            
          </ol>
          
         
      </form>
    </div>
  );
}