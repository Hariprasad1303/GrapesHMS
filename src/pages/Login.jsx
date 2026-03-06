import React, { useState } from "react";
import logo from "../assets/grapeslogo.png";
import { loginAPI, preLoginAuthentication } from "../services/allAPI";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [hospitalList, setHospitalList] = useState([]);
  const [hospitalID, setHospitalID] = useState("");
  const [password, setPassword] = useState("");

  //get hospitals
  const getHospitals = async () => {
    if (!phoneNumber) {
      alert("please enter the phone number");
    }
    const result = await preLoginAuthentication(phoneNumber);
    console.log(result);
    if (result.status == 200) {
      setHospitalList(result.data.Hospital);
    } else {
      alert("Unable to fetch the details");
    }
  };

  const handleLogin = async () => {
    if (!phoneNumber || !hospitalID || !password) {
      alert("please enter all the fields");
    }
    const result = await loginAPI({ phoneNumber, hospitalID, password });
    console.log(result);
    if (result.status == 200) {
      const token = result.data.token;
      localStorage.setItem("token", token);
      navigate("/dashboard");
    } else {
      console.log("login Failed");
    }
  };
  return (
    <div className="max-w-full md:w-full grid grid-cols-1 md:grid-cols-2 md:h-screen">
      {/*left section  */}
      <div className=" text-black w-full flex flex-col justify-center items-center">
        <img src={logo} alt="grapes logo" className="w-56 mb-6" />
        <h1 className="text-center text-purple-900 text-4xl mb-8 font-bold">
          welcome to Grapes
        </h1>
        <p className="text-gray-600 text-center mb-8 max-w-md">
          A smarter hospital management system for seamless patient care, doctor
          coordination and hospital operations.
        </p>
        <img
          src="https://th.bing.com/th/id/R.08aca955e9663ab44ff7cf615e3acd4b?rik=CEztf0RwuGtiKw&pid=ImgRaw&r=0"
          className="w-80 object-contain"
          alt="grapes logo"
        />
      </div>
      {/* Right Section */}
      <div className="flex justify-center items-center">
        <form className="border-2 shadow-lg p-8 rounded-lg w-80 flex flex-col gap-4">
          <h2 className="text-3xl text-center  font-bold mb-4">Login</h2>
          {/* phone number */}
          <label htmlFor="pnumber">phone number</label>
          <input
            type="text"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="border rounded outline-0 p-2"
            id="pnumber"
          />

          {/* get hospital */}
          <button
            onClick={getHospitals}
            type="button"
            className="bg-purple-700 text-white p-2 rounded"
          >
            get Hospitals
          </button>
          {/* hospital id */}
          <label htmlFor="hospitalID"></label>
          <select
            id="hospitalID"
            className="border p-2 rounded"
            value={hospitalID}
            onChange={(e) => setHospitalID(e.target.value)}
          >
            <option value="">Select</option>
            {hospitalList.map((hospital) => (
              <option key={hospital.hospital_id} value={hospital.hospital_id}>
                {hospital.hospital_name}
              </option>
            ))}
          </select>

          {/* password */}
          <label htmlFor="password">password</label>
          <input
            type="password"
            value={password}
            className="border p-2 rounded"
            onChange={(e) => setPassword(e.target.value)}
            id="password"
          />

          {/* login button */}
          <button
            type="button"
            onClick={handleLogin}
            className="bg-purple-700 text-white p-2 rounded"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
