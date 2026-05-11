import  { useState, useEffect } from "react";
import axios from "axios";

const Car = () => {
  const [cars, setCars] = useState([]);
  const [plateNumber, setPlate] = useState("");
  const [type, setType] = useState("");
  const [model, setModel] = useState("");
  const [manufacturingYear, setYear] = useState("");
  const [driverPhone, setPhone] = useState("");
  const [mechanicName, setName] = useState("");

  const fetchCars = async () => {
    const carRes = await axios.get(`${import.meta.env.VITE_API_URL}/cars`);
    setCars(carRes.data);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    fetchCars();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const carData = {
        plateNumber,
        type,
        model,
        manufacturingYear,
        driverPhone,
        mechanicName,
      };
      if (
        carData.plateNumber == "" ||
        carData.type == "" ||
        carData.model == "" ||
        carData.manufacturingYear == "" ||
        carData.driverPhone == "" ||
        carData.driverPhone == ""
      ) {
        alert("Please fill out these fields!");
        return;
      }
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/cars`,
        carData,
      );
      setCars((prev) => [...prev, res.data.car]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col items-center pt-3">
      <h1 className="text-2xl uppercase font-bold m-3">Car Management</h1>
      <div className="bg-white w-full max-w-md p-3 rounded-xl text-center">
        <h1 className="uppercase font-semibold">Add Car</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-1">
          <input
            type="text"
            name="plate"
            value={plateNumber}
            placeholder="PlateNumber..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setPlate(e.target.value)}
          />
          <input
            type="text"
            name="type"
            value={type}
            placeholder="Type..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setType(e.target.value)}
          />
          <input
            type="text"
            name="model"
            value={model}
            placeholder="Model"
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setModel(e.target.value)}
          />
          <input
            type="text"
            name="m-year"
            value={manufacturingYear}
            placeholder="Manufacturing year..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setYear(e.target.value)}
          />
          <input
            type="text"
            name="d-name"
            value={driverPhone}
            placeholder="DriverPhone..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="text"
            name="m-name"
            value={mechanicName}
            placeholder="MechanicName..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setName(e.target.value)}
          />
          <button className="bg-gray-800 rounded-xl h-10 cursor-pointer transition-colors duration-300 text-white hover:bg-blue-500">
            Add
          </button>
        </form>
      </div>
      <div className="flex flex-col items-center mt-4">
        <h1 className="uppercase font-semibold font-serif">View All Cars</h1>
        <table className="w-170 text-left">
          <thead className="bg-gray-500 text-white">
            <tr className="border-b-2 border-black">
              <th>PlateNumber</th>
              <th>Type</th>
              <th>Model</th>
              <th>ManufacturingYear</th>
              <th>DriverPhone</th>
              <th>MechanicName</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((c) => (
              <tr key={c._id} className="border-b-2 border-black">
                <td>{c.plateNumber}</td>
                <td>{c.type}</td>
                <td>{c.model}</td>
                <td>{c.manufacturingYear}</td>
                <td>{c.driverPhone}</td>
                <td>{c.mechanicName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Car;
