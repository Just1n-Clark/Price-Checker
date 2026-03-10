import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import Prices from './pages/Prices.jsx';

function App()
{
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/prices" element={<Prices />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
