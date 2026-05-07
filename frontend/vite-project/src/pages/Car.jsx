import { useState, useEffect } from "react";
import axios from "axios";

const Car = () => {
  const [plateNumber, setPlate] = useState('');
  const [type, setType] = useState('');
  const [model, setModel] = useState('');
  const [manufacturingYear, setManufacturingYear] = useState('');
  const [driverPhone, setDriverPhone] = useState('');
  const [mechanicName, setMechanicName] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const carData = { plateNumber, type, model, manufacturingYear, driverPhone, mechanicName };

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/cars`, carData
      );
      alert("Car added!");
      console.log(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Car Management</h1>
      <h2>Add Car</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" value={plateNumber} placeholder="Plate Number..." onChange={e => setPlate(e.target.value)} />
        <input type="text" value={type} placeholder="Type..." onChange={e => setType(e.target.value)} />
        <input type="text" value={model} placeholder="Model..." onChange={e => setModel(e.target.value)} />
        <input type="number" value={manufacturingYear} placeholder="Manufacturing Year..." onChange={e => setManufacturingYear(e.target.value)} />
        <input type="tel" value={driverPhone} placeholder="Driver Phone..." onChange={e => setDriverPhone(e.target.value)} />
        <input type="text" value={mechanicName} placeholder="Mechanic Name..." onChange={e => setMechanicName(e.target.value)} />
        <button type="submit">Add Car</button>
      </form>
    </div>
  );
};

export default Car;