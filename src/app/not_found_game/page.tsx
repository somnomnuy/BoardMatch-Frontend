"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NotFoundGamePage() {
  const router = useRouter();
  const [text, setText] = useState("");

  const downloadJSON = (obj: unknown, filename = "experience.json") => {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = () => {
    if (!text.trim()) return;
    const data = {
      input: text.trim()
    };
    downloadJSON(data, "experience.json");
    setText("");
    // ถ้าจะส่งต่อไป backend ก็ทำที่นี่ได้ เช่น fetch("/api/experience", { method:"POST", body: JSON.stringify(data) })
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-purple-400 to-pink-300 text-white px-4 py-8">
      {/* หัวข้อ */}
      <h1 className="font-serif text-3xl text-yellow-50 font-light mb-2 text-center">
        ???
      </h1>
      <h1 className="font-serif text-3xl text-yellow-50 font-light mb-2 mt-3 text-center">
        We couldn't discover similar game
      </h1>
      {/* กล่องกรอกเกม */}
      <div className="flex items-center w-full max-w-xl bg-yellow-50 text-gray-800 mt-4 rounded-full overflow-hidden shadow-lg">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type your favorite game again..."
          className="font-serif flex-1 px-6 py-3 text-gray-700 outline-none bg-transparent"
        />
        <button onClick={handleSubmit} className="bg-purple-400 hover:bg-purple-600 text-yellow-50 px-5 py-3 transition">
          ➤
        </button>
      </div>
      {/* หรือ */}
      <div className="flex items-center w-full max-w-xl my-6">
        <div className="flex-1 h-px bg-yellow-50 opacity-40"></div>
        <span className="font-serif mx-4 text-yellow-50">or</span>
        <div className="flex-1 h-px bg-yellow-50 opacity-40"></div>
      </div>
      {/* ปุ่มไม่มีเกม */}
      <button
        onClick={() => router.push("/game")}
        className="font-serif bg-yellow-50 text-purple-400 font-semibold px-8 py-3 rounded-full shadow-md hover:bg-pink-100 transition"
      >
        Find new together ☺️
      </button>
    </div>
  );
}