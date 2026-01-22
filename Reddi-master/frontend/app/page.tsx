"use client";

import { useState } from "react";

export default function LecturePage() {
  const [file, setFile] = useState<File | null>(null);
  //const [lecture, setLecture] = useState<string>("");

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    // 1️⃣ Upload file to backend
    const uploadRes = await fetch("http://localhost:8000/upload", {
      method: "POST",
      body: formData,
    });
    //const { file_path } = await uploadRes.json();

    
     
    // 2️⃣ Generate lecture
    //const lectureRes = await fetch("http://localhost:8000/generate", {
      //method: "POST",
      //headers: { "Content-Type": "application/json" },
      //body: JSON.stringify({ file_path }),
    //});
    //const data = await lectureRes.json();
    //setLecture(data.lecture);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-slate-50 to-sky-100 text-slate-800">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <aside className="flex w-72 flex-col border-r border-slate-200 bg-white px-6 py-8 shadow-[1px_0_0_rgba(148,163,184,0.2)]">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md">
              <img
                src="/reddi-logo.svg"
                alt="Reddi logo"
                className="h-14 w-14 object-contain"
              />
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-700">Reddi</p>
              <p className="text-sm text-slate-400">Din personlige assistent</p>
            </div>
          </div>

          <button className="mt-10 flex items-center gap-3 rounded-2xl bg-slate-800 px-5 py-4 text-left text-white shadow-lg shadow-slate-200 transition hover:bg-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-2xl font-bold">
              +
            </span>
            <span className="text-lg font-semibold">Planlegg en økt</span>
          </button>

          <button className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left text-slate-700 shadow-sm transition hover:border-slate-300">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-lg">
              📁
            </span>
            <span className="text-lg font-semibold">Min samling</span>
          </button>

          <div className="mt-auto flex items-center gap-4 pt-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-purple-700 text-lg font-semibold text-purple-700">
              MF
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Mina F.</p>
              <p className="text-xs text-slate-400">Lærer</p>
            </div>
          </div>
        </aside>

        <main className="flex flex-1 flex-col gap-10 px-10 py-12">
          <section className="flex flex-col gap-8 lg:flex-row lg:items-start">
            <div className="relative flex-1">
              <div className="rounded-[32px] border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-200">
                <div className="flex items-start justify-between">
                  <h1 className="text-2xl font-semibold text-slate-800">Hei!</h1>
                  <button className="text-2xl text-slate-400">✕</button>
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Jeg heter Reddi, og jeg er din personlige assistent som skal gi deg
                  god støtte til å lage et knallbra undervisningsopplegg.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Jeg kan foreslå ulike strukturer for økta, legge til rette for
                  variasjon, hjelpe til med å utnytte tiden godt, tipse om
                  læringsrike aktiviteter og finne fram ressurser som du enten har
                  listet til eller som ligger åpent på nettet.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Trykk på knappen «Planlegg en økt» for å lage et
                  undervisningsopplegg sammen med meg.
                </p>
              </div>
              <div className="absolute -left-6 top-12 hidden h-10 w-10 -rotate-45 rounded-br-2xl border-b border-r border-slate-200 bg-white lg:block"></div>
            </div>

            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-200 text-2xl">
                  📂
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-800">Mapper</p>
                  <p className="text-sm text-slate-400">
                    Ingen mapper tilgjengelig
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white/80 p-8 shadow-lg shadow-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-slate-800">
                Alle undervisningsopplegg
              </h2>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
                  Sist brukt <span className="text-lg">⌄</span>
                </button>
                <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-lg text-slate-500 shadow-sm">
                  ⬚⬚
                </button>
                <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-lg text-slate-500 shadow-sm">
                  ≡
                </button>
              </div>
            </div>
            <div className="mt-10 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center text-sm text-slate-400">
              Ingen undervisningsopplegg tilgjengelig
            </div>
          </section>

          <div className="sr-only">
            <h1 className="text-2xl font-bold mb-4">AI Teacher Assistant</h1>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="mb-4"
            />
            <button
              onClick={handleUpload}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Upload File
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
