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
    <div className="p-8">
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
  );
}
