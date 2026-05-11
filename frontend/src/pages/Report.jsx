import React, { useState, useEffect } from "react";
import axios from "axios";
import { CSVLink } from "react-csv";

const Report = () => {
  const [records, setRecords] = useState([]);

  const fetchData = async () => {
    const recordsRes = await axios.get(
      `${import.meta.env.VITE_API_URL}/servicerecords`,
    );
    setRecords(recordsRes.data);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    fetchData();
  }, []);

  const headers = [
    { label: "RecordNumber", key: "recordNumber" },
    { label: "Car", key: "car" },
    { label: "Service", key: "service" },
    { label: "ServiceDate", key: "serviceDate" },
  ];

  const mappedRecords = records.map((r) => {
    return {
      recordId: r._id,
      recordNumber: r.recordNumber,
      car: r.carId?.plateNumber,
      service: r.serviceId?.serviceName,
      serviceDate: r.serviceDate ? r.serviceDate.split("T")[0] : "",
    };
  });
  return (
    <div className="flex flex-col items-center min-h-screen p-5">
      <div className="bg-white w-full p-3 rounded-xl flex flex-col items-center justify-center">
        <h1 className="text-2xl uppercase font-bold m-3">Report of service records</h1>
        <table className="w-150 text-left">
          <thead className="bg-blue-900">
            <tr className="border-b-2 border-black">
              <th>RecordNumber</th>
              <th>Car</th>
              <th>Service</th>
              <th>ServiceDate</th>
            </tr>
          </thead>
          <tbody>
            {mappedRecords.map((r) => (
              <tr key={r.recordId} className="border-b-2 border-black">
                <td>{r.recordNumber}</td>
                <td>{r.car}</td>
                <td>{r.service}</td>
                <td>{r.serviceDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 bg-black text-white p-3 rounded-xl">
        <CSVLink data={mappedRecords} headers={headers} filename="servicerecords.csv">
          Download this report
        </CSVLink>
      </div>
    </div>
  );
};

export default Report;
