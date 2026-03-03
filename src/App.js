import logo from './logo.svg';
import './App.css';
import News from './components/News';
import { useState} from 'react';
import TimerApp from './components/TimerApp';


function App() {
  // Create a State to store the selected category
  // const [category, setCategory] = useState("general");

  return (
    <div className="App">
      {/* <h1>News Application</h1>
      <button onClick = {() => setCategory("general") }>General</button>
      <button onClick = {() => setCategory("technology") }>Technology</button>
      <button onClick = {() => setCategory("sports") }>Sports</button>

      <News category = {category} />  */}
      <TimerApp/>

    </div>
  );
}

export default App;
