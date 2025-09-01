"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ClinicDashboard() {
  const router = useRouter();
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [appointment, setAppointment] = useState("");
  const [medication, setMedication] = useState("");

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("clarimed_patients");
    if (stored) setPatients(JSON.parse(stored));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("clarimed_patients", JSON.stringify(patients));
  }, [patients]);

  const addPatient = (e) => {
    e.preventDefault();
    if (!name || !appointment || !medication) return;

    const newPatient = {
      id: Date.now(),
      name,
      appointment,
      medication,
      compliance: {}, // new
    };

    setPatients([...patients, newPatient]);
    setName("");
    setAppointment("");
    setMedication("");
  };

  return (
    <main className="flex flex-col min-h-screen px-4 py-6">
      <h1 className="text-2xl font-bold text-brandGreen mb-4">
        Clinic Dashboard
      </h1>

      {/* Add Patient Form */}
      <form onSubmit={addPatient} className="space-y-4 mb-8">
        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border rounded-xl"
        />

        <input
          type="datetime-local"
          value={appointment}
          onChange={(e) => setAppointment(e.target.value)}
          className="w-full p-3 border rounded-xl"
        />

        <input
          type="text"
          placeholder="Medication (e.g., Eye drops 2x daily)"
          value={medication}
          onChange={(e) => setMedication(e.target.value)}
          className="w-full p-3 border rounded-xl"
        />

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-brandRed text-white font-semibold shadow"
        >
          Add Patient
        </button>
      </form>

      {/* Patient List */}
      <h2 className="text-lg font-semibold mb-2">Registered Patients</h2>
      <ul className="space-y-3">
        {patients.length === 0 && (
          <p className="text-gray-500">No patients added yet.</p>
        )}
        {patients.map((p) => (
          <li
            key={p.id}
            className="p-3 rounded-xl bg-brandYellow text-gray-900 shadow"
          >
            <p className="font-semibold">{p.name}</p>
            <p className="text-sm">
              Appointment: {new Date(p.appointment).toLocaleString()}
            </p>
            <p className="text-sm">Medication: {p.medication}</p>

            {/* Compliance Logs */}
            <div className="mt-2 text-sm">
              <p>
                Appointment Status:{" "}
                {p.compliance?.appointment === new Date().toDateString()
                  ? "✅ Attended"
                  : "❌ Not marked"}
              </p>
              <p>
                Medication Status:{" "}
                {p.compliance?.medication === new Date().toDateString()
                  ? "✅ Taken"
                  : "❌ Not marked"}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <button
        onClick={() => router.push("/")}
        className="mt-auto py-2 text-sm text-gray-500 underline"
      >
        ← Back to Home
      </button>
    </main>
  );
}
