"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { jsPDF } from "jspdf";

type AnswerType = "yes" | "no";

export default function TbRiskChecker() {
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [answers, setAnswers] = useState<Record<number, AnswerType>>({});
  const [risk, setRisk] = useState<number | null>(null);

  const questions: string[] = [
    "Persistent cough for more than 2 weeks?",
    "Chest pain?",
    "Coughing up blood?",
    "Night sweats?",
    "Fever for more than a week?",
    "Unexplained weight loss?",
    "Fatigue or weakness?",
    "Contact with someone with TB?",
    "Difficulty breathing?",
    "Smoking regularly?",
    "Recent travel to TB-prone regions?",
    "Reduced appetite?",
  ];

  const totalQuestions = questions.length;

  const handleAnswer = (index: number, value: AnswerType) => {
    setAnswers((prev: Record<number, AnswerType>) => ({
      ...prev,
      [index]: value,
    }));
  };

  const calculateRisk = () => {
    if (!name || !age || Object.keys(answers).length !== totalQuestions) {
      alert("Please fill all fields and answer all questions.");
      return;
    }

    const yesCount = Object.values(answers).filter((v) => v === "yes").length;
    setRisk(Math.round((yesCount / totalQuestions) * 100));
  };

  const downloadPDF = async () => {
    if (risk === null) return;

    const { default: jsPDFModule } = await import("jspdf");
    const autoTableModule = await import("jspdf-autotable");

    // Fixed typing for autoTable
    const autoTable: (
      doc: jsPDF,
      options: {
        startY: number;
        head: (string | number)[][];
        body: (string | number)[][];
        styles?: Record<string, unknown>;
        headStyles?: Record<string, unknown>;
      }
    ) => void = autoTableModule.default;

    const doc = new jsPDFModule();

    doc.setFontSize(20);
    doc.setTextColor(10, 30, 100);
    doc.text("TB Risk Assessment Report", 14, 20);

    doc.setFontSize(12);
    doc.text(`Name: ${name}`, 14, 30);
    doc.text(`Age: ${age}`, 14, 36);
    doc.text(`Risk: ${risk}%`, 14, 42);

    const tableData: (string | number)[][] = questions.map((q, i) => [
      i + 1,
      q,
      answers[i] ?? "N/A",
    ]);

    autoTable(doc, {
      startY: 50,
      head: [["#", "Question", "Answer"]],
      body: tableData,
      styles: { fillColor: [240, 240, 255], textColor: [20, 20, 60] },
      headStyles: { fillColor: [100, 149, 237], textColor: 255, fontStyle: "bold" },
    });

    doc.save("TB_Risk_Report.pdf");
  };

  return (
    <div className="min-h-screen pt-32 px-6 flex justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-3xl w-full p-8 rounded-3xl shadow-2xl backdrop-blur-xl bg-white/50 border border-white/30">
        <h1 className="text-4xl font-bold text-blue-700 text-center mb-6">
          TB Risk Assessment
        </h1>

        <input
          type="text"
          placeholder="Enter your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded-lg border mb-4 text-gray-800 bg-white/60 backdrop-blur-md"
        />
        <input
          type="number"
          placeholder="Enter your Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="w-full p-3 rounded-lg border mb-6 text-gray-800 bg-white/60 backdrop-blur-md"
        />

        <div className="space-y-6">
          {questions.map((q, index) => (
            <div
              key={index}
              className="p-5 rounded-2xl bg-white/60 border backdrop-blur-lg shadow"
            >
              <p className="font-semibold text-gray-900 mb-3">{q}</p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => handleAnswer(index, "yes")}
                  className={`px-6 py-2 rounded-full border-2 ${
                    answers[index] === "yes"
                      ? "bg-blue-600 text-white border-blue-700"
                      : "border-blue-600 text-blue-700 hover:bg-blue-100"
                  }`}
                >
                  Yes
                </button>
                <button
                  onClick={() => handleAnswer(index, "no")}
                  className={`px-6 py-2 rounded-full border-2 ${
                    answers[index] === "no"
                      ? "bg-blue-600 text-white border-blue-700"
                      : "border-blue-600 text-blue-700 hover:bg-blue-100"
                  }`}
                >
                  No
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <button
            onClick={calculateRisk}
            className="px-8 py-3 rounded-full font-bold text-blue-700 border-2 border-blue-600 hover:bg-blue-700 hover:text-white shadow-lg backdrop-blur-md bg-white/40"
          >
            Check TB Risk
          </button>

          {risk !== null && (
            <>
              <button
                onClick={downloadPDF}
                className="px-8 py-3 rounded-full font-bold text-green-700 border-2 border-green-600 hover:bg-green-600 hover:text-white shadow-lg backdrop-blur-md bg-white/40"
              >
                Download Report
              </button>

              <button
                onClick={() => router.push("/contact")}
                className="px-8 py-3 rounded-full font-bold text-red-700 border-2 border-red-600 hover:bg-red-600 hover:text-white shadow-lg backdrop-blur-md bg-white/40"
              >
                Contact Doctor
              </button>
            </>
          )}
        </div>

        {risk !== null && (
          <h2 className="mt-6 text-2xl font-bold text-center text-blue-700">
            Your TB Risk: {risk}%
          </h2>
        )}
      </div>
    </div>
  );
}
