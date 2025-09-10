import { Routes, Route } from "react-router-dom";
import Login from "./login/Login";
import RegisterCompany from "../src/regCompany/RegisterCompany";
import OwnerDashboard from "./owner/OwnerDashboard";
import AddUserForm from "./owner/AddUserForm";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register-company" element={<RegisterCompany />} />
        <Route path="/owner-dashboard" element={<OwnerDashboard/>} />
        <Route path="/owner/add-user" element={<AddUserForm/>} />
      </Routes>
    </div>
  );
}

export default App;
