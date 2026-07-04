import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
      <h1 className="text-3xl font-bold text-gray-800">
        Quanto custa esse hábito?
      </h1>

      <p className="text-gray-500 mt-3 max-w-md">
        Descubra quanto pequenos gastos do dia a dia custam no longo prazo.
      </p>

      <Link
        href="/calculator"
        className="mt-6 bg-black text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
      >
        Começar
      </Link>
    </main>
  );
}
