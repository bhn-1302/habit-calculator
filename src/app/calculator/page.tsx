"use client";

import { useState, useEffect } from "react";

export default function CalculatorPage() {
  const [habit, setHabit] = useState("");
  const [value, setValue] = useState("");
  const [usesPerDay, setUsesPerDay] = useState("");

  const numericValue = Number(value) || 0;
  const numericUses = Number(usesPerDay) || 0;

  const daily = numericValue * numericUses;
  const monthly = daily * 30;
  const yearly = daily * 365;
  const fiveYears = yearly * 5;

  const hasData = numericValue > 0 && numericUses > 0;

  const format = (value: number) =>
    value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const [animatedDaily, setAnimatedDaily] = useState(0);
  const [animatedMonthly, setAnimatedMonthly] = useState(0);
  const [animatedYearly, setAnimatedYearly] = useState(0);
  const [animatedFiveYears, setAnimatedFiveYears] = useState(0);

  useEffect(() => {
    const duration = 300;

    const animate = (
      start: number,
      end: number,
      setter: (value: number) => void,
    ) => {
      const startTime = performance.now();

      const update = (currentTime: number) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setter(start + (end - start) * progress);

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    };

    animate(0, daily, setAnimatedDaily);
    animate(0, monthly, setAnimatedMonthly);
    animate(0, yearly, setAnimatedYearly);
    animate(0, fiveYears, setAnimatedFiveYears);
  }, [daily, monthly, yearly, fiveYears]);

  function fillExample() {
    setHabit("Café diário");
    setValue("8");
    setUsesPerDay("2");
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white shadow-xl rounded-3xl p-8 space-y-8">
        {/* HEADER */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            Quanto custa esse hábito?
          </h1>
          <p className="text-gray-500 text-sm">
            Descubra o impacto financeiro ao longo do tempo
          </p>
        </div>

        {/* FORM */}
        <div className="space-y-4">
          <button
            onClick={fillExample}
            className="w-full bg-black text-white py-2 rounded-xl hover:opacity-90 transition text-sm font-medium cursor-pointer"
          >
            ⚡ Exemplo rápido
          </button>
          <input
            type="text"
            value={habit}
            onChange={(e) => setHabit(e.target.value)}
            placeholder="Ex: Café diário, delivery, streaming..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Quanto custa cada uso? (R$)"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="number"
            value={usesPerDay}
            onChange={(e) => setUsesPerDay(e.target.value)}
            placeholder="Quantas vezes por dia você faz isso?"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* RESULTADO */}
        {hasData && (
          <div className="space-y-6">
            {/* CARD PRINCIPAL */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3">
              <h2 className="font-semibold text-gray-800">
                {habit ? `Impacto de: ${habit}` : "Impacto financeiro"}
              </h2>

              <div className="text-sm text-gray-700 space-y-2">
                <div className="flex justify-between">
                  <span>💸 Por dia</span>
                  <span className="font-medium">{format(animatedDaily)}</span>
                </div>

                <div className="flex justify-between">
                  <span>📆 Por mês</span>
                  <span className="font-medium">{format(animatedMonthly)}</span>
                </div>

                <div className="flex justify-between">
                  <span>📆 Por ano</span>
                  <span className="font-medium">{format(animatedYearly)}</span>
                </div>

                <div className="flex justify-between font-semibold text-black pt-2 border-t border-gray-200">
                  <span>🧮 Em 5 anos</span>
                  <span className="font-medium text-lg">
                    {format(animatedFiveYears)}
                  </span>
                </div>
              </div>
            </div>

            {/* IMPACTO EMOCIONAL */}
            <div className="bg-black text-white rounded-2xl p-5 space-y-2">
              <h3 className="font-semibold text-lg">⚠️ Impacto invisível</h3>

              <p className="text-sm text-gray-300">
                Esse hábito custa aproximadamente{" "}
                <span className="text-white font-semibold">
                  {format(monthly)} por mês
                </span>
                .
              </p>

              <p className="text-sm text-gray-300">
                Em 1 ano, isso representa{" "}
                <span className="text-white font-semibold">
                  {format(yearly)}
                </span>
                .
              </p>

              <p className="text-sm text-gray-300">
                Pequenos gastos diários se transformam em valores significativos
                no longo prazo.
              </p>
            </div>

            {/* GRÁFICO */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
              <h3 className="font-semibold text-gray-800">
                📊 Visual do impacto
              </h3>

              <div className="space-y-3 text-sm">
                <div>
                  <div className="flex justify-between text-gray-600">
                    <span>Dia</span>
                    <span>{format(animatedDaily)}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-black" style={{ width: "20%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-gray-600">
                    <span>Mês</span>
                    <span>{format(animatedMonthly)}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-black" style={{ width: "50%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-gray-600">
                    <span>Ano</span>
                    <span>{format(animatedYearly)}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-black" style={{ width: "80%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold text-gray-600">
                    <span>5 anos</span>
                    <span>{format(animatedFiveYears)}</span>
                  </div>
                  <div className="h-2 bg-black rounded-full" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
