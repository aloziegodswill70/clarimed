"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PatientDashboard() {
  const router = useRouter();
  const [patients, setPatients] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [reminders, setReminders] = useState([]);

  // Load patients from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("clarimed_patients");
    if (stored) {
      setPatients(JSON.parse(stored));
    }
  }, []);

  // Save updates back to localStorage
  const savePatients = (updated) => {
    setPatients(updated);
    localStorage.setItem("clarimed_patients", JSON.stringify(updated));
  };

  // 🔔 Schedule a notification via service worker
  const scheduleNotification = (title, body, time) => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.ready.then((reg) => {
        const now = Date.now();
        const delay = time - now; // ms until the target time
        if (delay > 0 && reg.active) {
          reg.active.postMessage({
            action: "scheduleNotification",
            title,
            body,
            delay,
          });
        }
      });
    }
  };

  // Update reminders whenever patient changes
  useEffect(() => {
    if (!selectedId) return;

    const patient = patients.find((p) => p.id === parseInt(selectedId));
    if (!patient) return;

    const today = new Date().toDateString();
    const apptDate = new Date(patient.appointment).toDateString();

    const list = [];

    // 📅 Appointment reminder
    if (apptDate === today) {
      const apptTime = new Date(patient.appointment).getTime();

      list.push({
        type: "appointment",
        text: `Appointment today at ${new Date(
          patient.appointment
        ).toLocaleTimeString()}`,
        done: patient.compliance?.appointment === today || false,
      });

      // Schedule appointment notification
      scheduleNotification(
        "Appointment Reminder",
        `📅 ${patient.name}, you have an appointment at ${new Date(
          patient.appointment
        ).toLocaleTimeString()}`,
        apptTime
      );
    }

    // 💊 Medication reminder (default daily at 9:00 AM)
    const medTime = new Date();
    medTime.setHours(9, 0, 0, 0);

    list.push({
      type: "medication",
      text: `Take: ${patient.medication}`,
      done: patient.compliance?.medication === today || false,
    });

    scheduleNotification(
      "Medication Reminder",
      `💊 ${patient.name}, time to take: ${patient.medication}`,
      medTime.getTime()
    );

    setReminders(list);
  }, [selectedId, patients]);

  // Mark reminder as done
  const markDone = (type) => {
    const updated = patients.map((p) => {
      if (p.id === parseInt(selectedId)) {
        return {
          ...p,
          compliance: {
            ...p.compliance,
            [type]: new Date().toDateString(),
          },
        };
      }
      return p;
    });
    savePatients(updated);
  };

  return (
    <main className="flex flex-col min-h-screen px-4 py-6">
      <h1 className="text-2xl font-bold text-brandYellow mb-4">
        Patient Dashboard
      </h1>

      {/* Patient Selector */}
      <label className="block text-sm font-medium mb-2">Select your name:</label>
      <select
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
        className="w-full p-3 border rounded-xl mb-6"
      >
        <option value="">-- Choose Patient --</option>
        {patients.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      {/* Reminders */}
      <h2 className="text-lg font-semibold mb-2">Today's Reminders</h2>
      {selectedId === "" && (
        <p className="text-gray-500">Please select your name above.</p>
      )}

      <div className="space-y-3">
        {reminders.map((r, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-xl shadow flex justify-between items-center ${
              r.type === "appointment"
                ? "bg-brandRed text-white"
                : "bg-brandGreen text-white"
            }`}
          >
            <span>
              {r.type === "appointment" ? "📅 " : "💊 "} {r.text}
            </span>
            {!r.done ? (
              <button
                onClick={() => markDone(r.type)}
                className="ml-4 px-3 py-1 bg-white text-gray-900 rounded-lg text-sm font-semibold"
              >
                Mark Done
              </button>
            ) : (
              <span className="ml-4 text-sm font-semibold">✅ Done</span>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => router.push("/")}
        className="mt-auto py-2 text-sm text-gray-500 underline"
      >
        ← Back to Home
      </button>
    </main>
  );
}
