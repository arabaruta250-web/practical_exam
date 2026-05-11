import React, { useState, useEffect } from "react";
import axios from "axios";

const Service = () => {
  const [services, setServices] = useState([]);
  const [serviceCode, setCode] = useState("");
  const [serviceName, setName] = useState("");
  const [servicePrice, setPrice] = useState("");

  const fetchServices = async () => {
    const servicesRes = await axios.get(
      `${import.meta.env.VITE_API_URL}/services`,
    );
    setServices(servicesRes.data);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.defaults.headers.common["Authorization"] = `Beare ${token}`;
    fetchServices();
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const serviceData = { serviceCode, serviceName, servicePrice };
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/services`,
        serviceData,
      );
      setServices((prev) => [...prev, res.data.service]);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="flex flex-col items-center min-h-screen p-5">
      <h1 className="text-2xl uppercase font-bold m-3">Service Management</h1>
      <div className="bg-white w-full max-w-md p-3 rounded-xl text-center">
        <h1 className="uppercase font-semibold">Add Service</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-1">
          <input
            type="text"
            name="sr-code"
            value={serviceCode}
            placeholder="ServiceCode(Ex: SR001)..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setCode(e.target.value)}
          />
          <input
            type="text"
            name="sr-name"
            value={serviceName}
            placeholder="ServiceName..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            name="sr-price"
            value={servicePrice}
            placeholder="ServicePrice(RWF)..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setPrice(e.target.value)}
          />
          <button className="bg-blue-800 rounded-xl h-10 cursor-pointer transition-colors duration-300 text-white hover:bg-blue-500">
            Add
          </button>
        </form>
      </div>
      <div className="flex flex-col items-center mt-4">
        <h1 className="uppercase font-semibold font-serif">View All Services</h1>
        <table className="w-150 text-left">
          <thead className="bg-blue-900">
            <tr className="border-b-2 border-black">
              <th>ServiceCode</th>
              <th>ServiceName</th>
              <th>ServicePrice</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s._id} className="border-b-2 border-black">
                <td>{s.serviceCode}</td>
                <td>{s.serviceName}</td>
                <td>{s.servicePrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Service;
