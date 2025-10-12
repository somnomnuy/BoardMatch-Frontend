"use client";

import { useState } from "react";
import { Diamond } from "lucide-react";
import { useRouter } from "next/navigation"; // 👈 1. Import useRouter
import Link from "next/link";

export default function ExperiencePage() {
  const router = useRouter(); // 👈 2. เรียกใช้ useRouter
  const [text, setText] = useState("");

  const downloadJSON = (obj: unknown, filename = "experience.json") => {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    
    // หน่วงเวลาเล็กน้อยเพื่อให้เบราว์เซอร์เริ่มดาวน์โหลดก่อนที่จะเปลี่ยนหน้า
    setTimeout(() => {
      a.click();
      a.remove();
    }, 100); 
    
    URL.revokeObjectURL(url);
  };

  const handleSubmit = () => {
    if (!text.trim()) {
      alert("Please enter a game name.");
      return;
    }
    
    const data = {
      input: text.trim(),
      created_at: new Date().toISOString()
    };
    
    // 3.1. โหลด JSON
    downloadJSON(data, "experience.json");
    
    setText("");
    
    // 3.2. Redirect ไปยังหน้าปลายทาง
    // หน่วงเวลาเพื่อให้การดาวน์โหลดมีโอกาสเริ่มก่อนการเปลี่ยนหน้า
    setTimeout(() => {
      router.push("/from_your_experience"); // 👈 เปลี่ยนเป็นพาธปลายทางตามที่คุณต้องการ
    }, 500); 
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-purple-400 to-pink-300 text-white px-4 py-8">
      <Diamond className="w-12 h-12 mb-4" />
      <h1 className="font-serif text-4xl mb-2 text-center">We'll try to match you with something similar!</h1>
      <h2 className="font-serif text-lg p-4 mb-8 text-center">
        If you've ever found you like, Let's discover something new from your experience.
      </h2>
      
      {/* 4. ปรับปรุงส่วน Input และปุ่มส่งข้อมูล */}
      <div className="flex items-center w-full max-w-xl bg-yellow-50 text-gray-800 rounded-full overflow-hidden shadow-lg">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type your favorite game..."
          className="font-serif flex-1 px-6 py-3 outline-none bg-transparent"
        />
        
        {/* 5. เปลี่ยนจาก Link เป็น Button และผูกกับ handleSubmit */}
        <button 
          onClick={handleSubmit} 
          disabled={!text.trim()} // ปิดการใช้งานถ้าไม่มีข้อความ
          className={`px-5 py-3 transition ${text.trim() ? 'bg-purple-400 hover:bg-purple-600 text-white' : 'bg-gray-400 text-gray-200 cursor-not-allowed'}`}
        >
          ➤
        </button>
      </div>
      
      <div className="flex items-center w-full max-w-xl my-6">
        <div className="flex-1 h-px bg-yellow-50/40"></div>
        <span className="font-serif mx-4">or</span>
        <div className="flex-1 h-px bg-yellow-50/40"></div>
      </div>
      
      <Link href="/game">
        <button className="font-serif bg-yellow-50 font-medium text-purple-400 px-8 py-3 rounded-full shadow-md hover:bg-pink-100 transition">
          I've never found my fav
        </button>
      </Link>
    </div>
  );
}