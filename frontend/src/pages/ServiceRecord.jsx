import React, { useState, useEffect } from "react";
import axios from "axios";

const ServiceRecord = () => {
  const [cars, setCars] = useState([]);
  const [services, setServices] = useState([]);
  const [records, setRecords] = useState([]);
  const [recordNumber, setNumber] = useState();
  const [carId, setCarId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [serviceDate, setDate] = useState("");
  const [editId, setEditId] = useState("");
  const [showModal, setShowModal] = useState(false);

  const fetchData = async () => {
    const carsRes = await axios.get(`${import.meta.env.VITE_API_URL}/cars`);
    setCars(carsRes.data);
    const servicesRes = await axios.get(
      `${import.meta.env.VITE_API_URL}/services`,
    );
    setServices(servicesRes.data);
    const recordsRes = await axios.get(
      `${import.meta.env.VITE_API_URL}/servicerecords`,
    );
    setRecords(recordsRes.data);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.defaults.headers.common["Authorization"] = `Beare ${token}`;
    fetchData();
  }, []);

  const handleSubmit = async () => {
    try {
      const record = { recordNumber, carId, serviceId, serviceDate };
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/servicerecords`,
        record,
      );
      setRecords((prev) => [...prev, res.data.record]);
      alert("Record added!", res.status);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmBox = confirm("Are you sure!");
    if (!confirmBox) return;

    await axios.delete(`${import.meta.env.VITE_API_URL}/servicerecords/${id}`);
    setRecords((prev) => prev.filter((r) => r._id !== id));
  };

  const handleEditClick = (record) => {
    setEditId(record._id);
    setNumber(record.recordNumber);
    setCarId(record.carId?._id);
    setServiceId(record.serviceId?._id);
    setDate(record.serviceDate ? record.serviceDate.split("T")[0] : "");
    setShowModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updateData = { recordNumber, carId, serviceId, serviceDate };
    await axios.put(
      `${import.meta.env.VITE_API_URL}/servicerecords/${editId}`,
      updateData,
    );
    alert("Updated!");
    setShowModal(false);
  };
  return (
    <div className="flex flex-col items-center min-h-screen mt-3">
      <h1 className="text-2xl uppercase font-bold m-3">
        ServiceRecords Management
      </h1>
      <div className="bg-white w-full max-w-md p-4 rounded-xl text-center">
        <h1 className="uppercase font-semibold">Add Record</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-1">
          <input
            type="number"
            name="rNumber"
            value={recordNumber}
            placeholder="RecordNumber(EX:1)..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setNumber(e.target.value)}
          />
          <label htmlFor="car" className="text-left font-semibold">
            Choose a Car:
          </label>
          <select
            name="car"
            id="car"
            value={carId}
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setCarId(e.target.value)}
          >
            <option value="">---Select Car---</option>
            {cars.map((c) => (
              <option value={c._id} key={c._id}>
                {c.plateNumber}-{c.type}-{c.model}
              </option>
            ))}
          </select>
          <label htmlFor="service" className="text-left font-semibold">
            Choose a Service:
          </label>
          <select
            name="service"
            id="service"
            value={serviceId}
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setServiceId(e.target.value)}
          >
            <option value="">---Select Service---</option>
            {services.map((s) => (
              <option value={s._id} key={s._id}>
                {s.serviceName}
              </option>
            ))}
          </select>
          <input
            type="date"
            name="srDate"
            value={serviceDate}
            placeholder="ServiceDate..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setDate(e.target.value)}
          />
          <button className="bg-blue-800 rounded-xl h-10 cursor-pointer transition-colors duration-300 text-white hover:bg-blue-500">
            Add
          </button>
        </form>
      </div>
      <div className="flex flex-col items-center mt-3">
        <h1 className="uppercase font-semibold font-serif m-3">
          View All Records
        </h1>
        <table className="w-150 text-left">
          <thead className="bg-blue-500">
            <tr className="border-b-2 border-black">
              <th>RecordNumber</th>
              <th>Car</th>
              <th>Service</th>
              <th>ServiceDate</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r._id} className="border-b-2 border-black">
                <td>{r.recordNumber}</td>
                <td>
                  {r.carId?.plateNumber}-{r.carId?.type}-{r.carId?.model}
                </td>
                <td>{r.serviceId?.serviceName}</td>
                <td>{r.serviceDate ? r.serviceDate.split("T")[0] : ""}</td>
                <td>
                  <button
                    onClick={() => handleDelete(r._id)}
                    className="bg-red-800 rounded-[5px] cursor-pointer p-1 m-1 transition-colors duration-300 text-white hover:bg-red-500"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleEditClick(r)}
                    className="bg-green-800 rounded-[5px] cursor-pointer p-1 m-1 w-10 transition-colors duration-300 text-white hover:bg-green-500"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-blue-800 flex justify-center items-center">
          <div className="bg-white w-full max-w-md p-4 text-center rounded-xl">
            <h1 className="uppercase font-semibold">Edit Record</h1>
            <form onSubmit={handleUpdate} className="flex flex-col gap-1">
              <input
                type="number"
                name="rNumber"
                value={recordNumber}
                placeholder="RecordNumber(EX:1)..."
                className="border-2 border-black p-2 outline-0 rounded-xl"
                onChange={(e) => setNumber(e.target.value)}
              />
              <label htmlFor="car" className="text-left font-semibold">
                Choose a Car:
              </label>
              <select
                name="car"
                id="car"
                value={carId}
                onChange={(e) => setCarId(e.target.value)}
                className="border-2 border-black p-2 outline-0 rounded-xl"
              >
                <option value="">---Select Car---</option>
                {cars.map((c) => (
                  <option value={c._id} key={c._id}>
                    {c.plateNumber}-{c.type}-{c.model}
                  </option>
                ))}
              </select>
              <label htmlFor="service" className="text-left font-semibold">
                Choose a Service:
              </label>
              <select
                name="service"
                id="service"
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="border-2 border-black p-2 outline-0 rounded-xl"
              >
                <option value="">---Select Service---</option>
                {services.map((s) => (
                  <option value={s._id} key={s._id}>
                    {s.serviceName}
                  </option>
                ))}
              </select>
              <input
                type="date"
                name="srDate"
                value={serviceDate}
                placeholder="ServiceDate..."
                className="border-2 border-black p-2 outline-0 rounded-xl"
                onChange={(e) => setDate(e.target.value)}
              />
              <button
                onClick={() => setShowModal(false)}
                className="bg-blue-800 rounded-xl h-10 cursor-pointer transition-colors duration-300 text-white hover:bg-blue-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-800 rounded-xl h-10 cursor-pointer transition-colors duration-300 text-white hover:bg-blue-500"
              >
                Edit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceRecord;
