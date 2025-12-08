import { Routes, Route } from 'react-router-dom';
import Menu from './pages/Menu/Menu';
import Tracking from './pages/Tracking/Tracking';
import CreateUser from './pages/CreateUser/CreateUser';
import Payment from './pages/Payment/Payment';
import LoginPage from './pages/LoginPage/LoginPage';
import MainPage from './pages/MainPage/MainPage';
import SpecificRestaurant from './pages/SpecificResturant/SpecificResturant';
import Admin from './pages/Admin/Admin';
import Header from './components/Header';
import RequireAuth from './components/RequireAuth';


function App() {
  return (
    <div className="layout-wrapper">
      <Header />
      <div className="content-wrapper">
        <div className='content'>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/create-user" element={<CreateUser />} />

            {/* Protected routes: require login for all other pages */}
            <Route path="/" element={<RequireAuth><MainPage /></RequireAuth>} />
            <Route path="/payment" element={<RequireAuth><Payment /></RequireAuth>} />
            <Route path="/specific-restaurant/:id" element={<RequireAuth><SpecificRestaurant /></RequireAuth>} />
            <Route path="/menu" element={<RequireAuth><Menu /></RequireAuth>} />
            <Route path="/tracking" element={<RequireAuth><Tracking /></RequireAuth>} />
            <Route path="/admin" element={<RequireAuth><Admin /></RequireAuth>} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App;