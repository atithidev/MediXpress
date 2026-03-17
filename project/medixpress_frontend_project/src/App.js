import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from './User/Home';
import Login from './User/Login';
import Registration from './User/Registration';
import { useEffect, useState } from 'react';
import Seller from './pages/Seller';
import Medicine from './User/Medicine';
import Viewdetails from './User/Viewdetails';
import PaymentGateway from './User/PaymentGateway';
import Profile from './pages/Profile';
import { UserProvider } from './components/UserContext';
import Logout from './pages/Logout';
import MyOrders from './User/MyOrders';
import AllMedicines from './pages/AllMedicines';
import Storefinder from './User/Storefinder';
import AdminDashboard from './pages/AdminDashboard';
import ManageMedicineCategory from './pages/ManageMedicineCategory';
import AllOrders from './pages/AllOrders';
import ViewCustomers from './pages/ViewCustomers';
import DeliveryPerson from './pages/DeliveryPerson';
import ViewMedicalshopRequest from './pages/ViewMedicalshopRequest';
import ManageMedicine from './pages/ManageMedicine';
import PersonalCare from './User/PersonalCare';
import VitaminsGuide from './User/VitaminsGuide';
import ManageDeliveryPerson from './pages/ManageDeliveryPerson';
import MedicineOrderView from './pages/MedicineOrderView';
import DeliveryPersonOrders from './deliveryPerson/DeliveryPersonOrders';
import store from './redux/store';
import { Provider } from 'react-redux';
import MedicalShopRegistration from './pages/MedicalShopRegistration';
import Cart from './User/Cart';
import EmailVerification from './components/EmailVerification';
import AboutUs from './footer/AboutUs';
import ContactUs from './footer/ContactUs';
import PrivacyPolicy from './footer/PrivacyPolicy';
import TermsOfService from './footer/TermsOfService';
import ChatbotComponent from './chatbot/ChatbotComponent';
import ResetPassword from './User/ResetPassword';
import DiabeticCare from './User/DiabeticCare';
import HealthCareDevices from './User/HealthCareDevices';
import ProtectedRoute from './components/ProtectedRoute'; // Import the ProtectedRoute component
import PublicRoute from './components/PublicRoute'; // Import the PublicRoute component

function App() {

  const [storedUser, setStoredUser] = useState(null);
  useEffect(() => {
    const userData = localStorage.getItem('userRole');
    if (userData) {
      setStoredUser(JSON.parse(userData));
    }
  }, []);
  return (
    <div>
      <Provider store={store}>
      <UserProvider>
      <Router>
        
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/cart" element={
            <ProtectedRoute redirectTo="/login">
              <Cart />
            </ProtectedRoute>
          } />
          <Route exact path="/seller" element={<Seller />} />
          <Route exact path="/payment" element={
            <ProtectedRoute redirectTo="/login">
              <PaymentGateway />
            </ProtectedRoute>
          } />
          <Route exact path="/viewdetails/:id/:categoryid" element={<Viewdetails />} />
          <Route exact path="/medicine/:categoryId" element={<Medicine />} />
          <Route path="/medicine/:query" element={<Medicine />} />
          <Route path="/profile" element={
            <ProtectedRoute redirectTo="/login">
              <Profile />
            </ProtectedRoute>
          }/>
          <Route path="/myorders" element={
            <ProtectedRoute redirectTo="/login">
              <MyOrders />
            </ProtectedRoute>
          }/>
          <Route exact path="/registration" element={
            <PublicRoute redirectTo="/">
              <Registration />
            </PublicRoute>
          } />
          <Route exact path="/login" element={
            <PublicRoute redirectTo="/">
              <Login />
            </PublicRoute>
          } />
          <Route exact path="/logout" element={<Logout/>}/>
          <Route exact path="/allmedicines" element={<AllMedicines />} />
          <Route exact path="/allmedicines/:letter" element={<AllMedicines />} />
          <Route exact path="/storefinder" element={<Storefinder/>}/>
          <Route exact path="/admin" element={
            <ProtectedRoute redirectTo="/login">
              <AdminDashboard />
            </ProtectedRoute>
          }/>
          <Route exact path="/category" element={
            <ProtectedRoute redirectTo="/login">
              <ManageMedicineCategory />
            </ProtectedRoute>
          }/>
          <Route exact path="/allorders" element={
            <ProtectedRoute redirectTo="/login">
              <AllOrders />
            </ProtectedRoute>
          }/>
          <Route exact path="/deliverypersons" element={
            <ProtectedRoute redirectTo="/login">
              <DeliveryPerson />
            </ProtectedRoute>
          }/>
          <Route exact path="/viewcustomers" element={
            <ProtectedRoute redirectTo="/login">
              <ViewCustomers />
            </ProtectedRoute>
          }/>
          <Route exact path="/viewrequest" element={
            <ProtectedRoute redirectTo="/login">
              <ViewMedicalshopRequest />
            </ProtectedRoute>
          }/>
          <Route exact path="/managemedicine" element={
            <ProtectedRoute redirectTo="/login">
              <ManageMedicine />
            </ProtectedRoute>
          }/>
          <Route exact path="/manageDeliveryPerson" element={
            <ProtectedRoute redirectTo="/login">
              <ManageDeliveryPerson />
            </ProtectedRoute>
          } />
          <Route exact path="/owner" element={
            <ProtectedRoute redirectTo="/login">
              <MedicineOrderView />
            </ProtectedRoute>
          }/>
          <Route exact path="/delivery" element={
            <ProtectedRoute redirectTo="/login">
              <DeliveryPersonOrders />
            </ProtectedRoute>
          }/>
          <Route exact path="/medicalshopregistration" element={<MedicalShopRegistration/>}/>
          <Route exact path="/verify" element={
            <PublicRoute redirectTo="/">
              <EmailVerification />
            </PublicRoute> }/>
          <Route exact path="/resetpassword" element={<ResetPassword/>}/>
          <Route exact path="/about-us" element={<AboutUs />} />
          <Route exact path="/contact-us" element={<ContactUs />} />
          <Route exact path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route exact path="/terms-of-service" element={<TermsOfService />} />
          <Route exaxt path="/chatbot" element={<ChatbotComponent />}  />
          <Route exact path="/personalcare" element={<PersonalCare />}/>
          <Route exact path="/vitamins" element={<VitaminsGuide/>}/>
          <Route exact path="/diabetic" element={<DiabeticCare/>}/>
          <Route exact path="/healthcare" element={<HealthCareDevices/>}/>
          <Route path="*" element={<Navigate to="/" />} /> {/* Redirect invalid URLs to home */}
        </Routes>
      </Router>
      </UserProvider>
      </Provider>
    </div>
  );
}
export default App;
