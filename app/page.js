// app/page.js
"use client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <h1 className="text-3xl font-bold text-brandRed mb-2">ClariMed</h1>
      <p className="text-gray-700 mb-8 max-w-md">
        Track patient compliance with prescriptions and appointments.
      </p>

      <div className="grid gap-4 w-full max-w-xs">
        <button
          onClick={() => router.push("/clinic")}
          className="w-full py-3 rounded-xl bg-brandGreen text-white font-semibold shadow"
        >
          I’m a Clinic
        </button>

        <button
          onClick={() => router.push("/patient")}
          className="w-full py-3 rounded-xl bg-brandYellow text-gray-900 font-semibold shadow"
        >
          I’m a Patient
        </button>
      </div>

      <footer className="mt-10 text-sm text-gray-500">
        © {new Date().getFullYear()} ClariMed
      </footer>
    </main>
  );
}
