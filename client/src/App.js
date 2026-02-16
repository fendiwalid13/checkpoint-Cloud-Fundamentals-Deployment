
import { Route, Routes } from 'react-router-dom';
import './App.css';
import NavUsers from './Components/NavUsers';
import Home from './Components/Home';
import Login from './Components/Login';
import Register from './Components/Register';
import Profil from './Components/Profil';
import PrivateRoute from './Components/PrivateRoute';
import Error from './Components/Error';

function App() {
  return (
    <div >
      <NavUsers/>
      <Error/>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Profil' element={<PrivateRoute><Profil/></PrivateRoute>}/> 
      </Routes>
    </div>
  );
}

export default App;
