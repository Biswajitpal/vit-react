import { useState } from 'react';
import Header from './component/layout/header';
import Body from './component/layout/body';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './component/home';
import Cart from './component/cart'; // Assuming this is your cart page component

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
