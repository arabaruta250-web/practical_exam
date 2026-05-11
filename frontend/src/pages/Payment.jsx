import React, { useEffect, useState } from "react";
import axios from "axios";

const Payment = () => {
  const [records, setRecords] = useState([]);
  const [payments, setPayments] = useState([]);
  const [paymentNumber, setNumber] = useState();
  const [amountPaid, setAmount] = useState("");
  const [paymentDate, setDate] = useState("");
  const [recordId, setRecordId] = useState("");

  const fetchData = async () => {
    const recordsRes = await axios.get(
      `${import.meta.env.VITE_API_URL}/servicerecords`,
    );
    setRecords(recordsRes.data);

    const paymentsRes = await axios.get(
      `${import.meta.env.VITE_API_URL}/payments`,
    );
    setPayments(paymentsRes.data);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    fetchData();
  }, []);

  const handleSubmit = async () => {
    const payment = { paymentNumber, amountPaid, paymentDate, recordId };

    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/payments`,
      payment,
    );
    alert("Payment Added!", res.status);
    setPayments((prev) => [...prev, res.data.payment]);
  };
  return (
    <div className="flex flex-col items-center min-h-screen pt-4">
      <h1 className="text-2xl uppercase font-bold m-3">Payment Management</h1>
      <div className="bg-white w-full max-w-md p-3 rounded-xl text-center">
        <h1  className="uppercase font-semibold m-2">Add Payment</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-1">
          <input
            type="number"
            value={paymentNumber}
            name="pNumber"
            placeholder="PaymentNumber..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setNumber(e.target.value)}
          />
          <input
            type="text"
            value={amountPaid}
            name="aPaid"
            placeholder="AmountPaid..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setAmount(e.target.value)}
          />
          <input
            type="date"
            value={paymentDate}
            name="pDate"
            placeholder="PaymentDate..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setDate(e.target.value)}
          />
          <label htmlFor="record" className="font-semibold text-left">Select Record:</label>
          <select
            name="record"
            id="record"
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setRecordId(e.target.value)}
          >
            <option value="">--Select Record--</option>
            {records.map((r) => (
              <option value={r._id} key={r._id}>
                {r.carId?.plateNumber}-{r.serviceId?.serviceName}
              </option>
            ))}
          </select>
          <button className="bg-blue-800 rounded-xl h-10 cursor-pointer transition-colors duration-300 text-white hover:bg-blue-500">Add</button>
        </form>
      </div>
      <div className="flex flex-col items-center mt-4">
        <h1 className="uppercase font-semibold font-serif">View All Payments</h1>
        <table className="w-150 text-left">
          <thead className="bg-blue-900">
            <tr className="border-b-2 border-black">
              <th>PaymentNumber</th>
              <th>AmountPaid</th>
              <th>PaymentDate</th>
              <th>Car</th>
              <th>ServiceOffered</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p._id} className="border-b-2 border-black">
                <td>{p.paymentNumber}</td>
                <td>{p.amountPaid}</td>
                <td>{p.paymentDate ? p.paymentDate.split("T")[0] : ""}</td>
                <td>{p.recordId?.carId?.plateNumber}</td>
                <td>{p.recordId?.serviceId?.serviceName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payment;
