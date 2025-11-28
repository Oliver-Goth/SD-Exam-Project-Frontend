import { Routes, Route } from 'react-router-dom';
import Menu from './pages/Menu/Menu';
import Tracking from './pages/Tracking/Tracking';
import CreateUser from './pages/CreateUser/CreateUser';
import Payment from './pages/Payment/Payment';
import LoginPage from './pages/LoginPage/LoginPage';
import MainPage from './pages/MainPage/MainPage';
import SpecificRestaurant from './pages/SpecificResturant/SpecificResturant';
import Header from './components/Header';

function App() {
  return (
    <div className="layout-wrapper">
      <Header />
      <div className="content-wrapper">
        <div className='content'>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/create-user" element={<CreateUser />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/specific-restaurant/:id" element={<SpecificRestaurant />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/tracking" element={<Tracking />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App;
