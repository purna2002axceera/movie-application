import './App.css'
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import MovieContent from './pages/MovieContent';
import Home from './pages/Home';

function App() {
  return (
    <div className='app-container'>
      <Navbar/>
      <div className='content'>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/search/:query' element={<Dashboard/>}/>
        <Route path='/content/:id' element={<MovieContent/>}/>
       </Routes>
      </div>
    </div>
  )
}

export default App;
