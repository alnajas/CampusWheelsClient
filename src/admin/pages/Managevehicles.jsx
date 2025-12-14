import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import { addVehicleAPI, deleteAdminVehicleAPI, getadminVehicleAPI, getVehicleAPI } from "../../services/allAPIs";


function Managevehicles() {
  const [token, setToken] = useState("");
  const [vehiclesData, setVehiclesData] = useState([]);

  
  const [vehicles, setVehicles] = useState({
    title: "",
    type: "",
    noOfSeats: "",
    rent: "",
    abstract: "",
    vehicleNo: "",
    available: true,
  });

  const { title, type, noOfSeats, rent, abstract, vehicleNo, available } =vehicles;


  const handleAddVehicle = async () => {
    if (!title || !type || !noOfSeats || !rent || !vehicleNo) {
      alert("Fill the form");
      return;
    }

    const updatedToken = token.replace(/"/g, "");
    const reqHeader = { Authorization: `Bearer ${updatedToken}` };

    const reqBody = new FormData();
    for (let key in vehicles) {
      reqBody.append(key, vehicles[key]);
    }

    try {
      const response = await addVehicleAPI(reqBody, reqHeader);

      if (response?.data) {
        setVehiclesData((prev) => [...prev, response.data]);
      }

      setVehicles({
        title: "",
        type: "",
        noOfSeats: "",
        rent: "",
        abstract: "",
        vehicleNo: "",
        available: true,
      });
       getAllVehiclesdata(token)
    } catch (err) {
      console.log(err);
    }
  };


  const getAllVehiclesdata = async (token) => {
    const updatedToken = token.replace(/"/g, "");
    const reqHeader = { Authorization: `Bearer ${updatedToken}` };

    try {
      const response = await getadminVehicleAPI(reqHeader);
      if (response?.data) {
        setVehiclesData(response.data);
      }
    } catch (err) {
      console.log(err);
    }
  };
const removevehicles=async(id)=>{
const updatedToken = token.replace(/"/g, "");
    const reqHeader = { Authorization: `Bearer ${updatedToken}` };
    try{
    const response=await deleteAdminVehicleAPI(id,reqHeader)
    alert(response.data.message)
    getAllVehiclesdata(token)
    }
    catch (err) {
      console.log(err);
    }
}
  
  useEffect(() => {
   setToken(sessionStorage.getItem('token'))
  }, [token]);

 
  useEffect(() => {
    if (token) getAllVehiclesdata(token);
  }, [token]);

  return (
    <div>
      <AdminHeader />
      <div className="min-h-screen bg-teal-50 p-8 max-w-full mx-auto mt-8">
        <h1 className="text-4xl font-bold mb-8 text-teal-900">
          Manage Vehicles
        </h1>

 
        <form className="mb-8 bg-white rounded-2xl shadow p-6 grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
          <input
            onChange={(e) =>
              setVehicles({ ...vehicles, title: e.target.value })
            }
            value={title}
            type="text"
            placeholder="Vehicle"
            className="border border-gray-300 px-4 py-2 rounded-lg col-span-2"
            required
          />

          <select
            onChange={(e) =>
              setVehicles({ ...vehicles, type: e.target.value })}
            value={type}
            className="border border-gray-300 px-4 py-2 rounded-lg col-span-2"
            required
          >
            <option value="" hidden>
              Select Type
            </option>
            <option value="car">Car</option>
            <option value="scooter">Scooter</option>
            <option value="e-scooter">E-Scooter</option>
            <option value="cycle">Cycle</option>
          </select>

          <input
            onChange={(e) =>
              setVehicles({ ...vehicles, noOfSeats:e.target.value })
            }
            value={noOfSeats}
            type="number"
            placeholder="Seats"
            min="1"
            className="border border-gray-300 px-4 py-2 rounded-lg"
            required
          />

          <input
            onChange={(e) => setVehicles({ ...vehicles, rent: e.target.value })}
            value={rent}
            type="text"
            placeholder="Rate (e.g. ₹80/hr)"
            className="border border-gray-300 px-4 py-2 rounded-lg"
            required
          />

          <input
            onChange={(e) =>
              setVehicles({ ...vehicles, abstract: e.target.value })}
            value={abstract}
            type="text"
            placeholder="About"
            className="border border-gray-300 px-4 py-2 rounded-lg"
          />

          <input
            onChange={(e) =>
              setVehicles({ ...vehicles, vehicleNo: e.target.value })}
            value={vehicleNo}
            type="text"
            placeholder="Vehicle no"
            className="border border-gray-300 px-4 py-2 rounded-lg"
          />

          <label className="flex items-center gap-2 ml-4">
            <input
              type="checkbox"
              checked={available}
              onChange={(e) =>
                setVehicles({ ...vehicles, available: e.target.checked })}
              className="form-checkbox h-5 w-5 text-teal-600"
            />
            Available
          </label>

          <button
            type="button"
            onClick={handleAddVehicle}
            className="px-6 py-2 bg-teal-600 text-white rounded-lg font-semibold hover:bg-teal-700 transition col-span-1"
          >
            Add
          </button>
        </form>

        <div className="bg-white rounded-2xl shadow p-6 overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead className="bg-blue-100">
              <tr>
                <th className="border px-5 py-3 text-left">Vehicle No</th>
                <th className="border px-5 py-3 text-left">Type</th>
                <th className="border px-5 py-3 text-left">Seats</th>
                <th className="border px-5 py-3 text-left">Rate</th>
                <th className="border px-5 py-3 text-left">Availability</th>
                <th className="border px-5 py-3 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {vehiclesData.map((item) => (
                <tr
                  key={item._id || item.vehicleNo}
                  className={`hover:bg-blue-50 transition ${
                    !item.available ? "text-gray-400 line-through" : ""
                  }`}
                >
                  <td className="border px-5 py-3">{item.vehicleNo}</td>
                  <td className="border px-5 py-3">{item.type}</td>
                  <td className="border px-5 py-3">{item.noOfSeats}</td>
                  <td className="border px-5 py-3">{item.rent}</td>
                  <td className="border px-5 py-3 font-semibold">
                    {item.available ? "Available" : "Unavailable"}
                  </td>
                  <td className="border px-5 py-3">
                    <button onClick={()=>removevehicles(item._id)} className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Managevehicles;
