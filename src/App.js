import './scss/app.scss';
import Header from './components/Header';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Cart from './pages/Cart';
import React from 'react';

import { Route, Routes } from 'react-router-dom';

export const contextInput = React.createContext();

function App() {
  const [searchValue, setSearchValue] = React.useState('');

  return (
    <div class="wrapper">
      <contextInput.Provider value={{ searchValue, setSearchValue }}>
        <Header />
        <div class="content">
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="*" element={<NotFound />}></Route>
            <Route path="/cart" element={<Cart />}></Route>
          </Routes>
        </div>
      </contextInput.Provider>
    </div>
  );
}

export default App;
