import { Diamond } from "lucide-react";
import Link from "next/link"; 

export default function ExperiencePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300 text-white px-4">
      
      {/* ไอคอนด้านบน */}
      <Diamond className="w-12 h-12 mb-4" />

      {/* หัวข้อ */}
      <h1 className="font-serif text-3xl text-yellow-50 text-gray-800 font-semibold-thin mb-2 text-center">
        We’ll try to match you with something similar!
      </h1>

      {/* คำถามหลัก */}
      <h2 className="font-serif text-l text-yellow-50 text-gray-700 p-4 font-semibold-thin mb-8 text-center">
        If you've ever found you like, Let's discover something new from your experience.
      </h2>

      {/* กล่องกรอกเกม */}
      <div className="flex items-center w-full max-w-xl bg-yellow-50 text-gray-800 rounded-full overflow-hidden shadow-lg">
        <input
          type="text"
          placeholder="Type your favorite game..."
          className="font-serif flex-1 px-6 py-3 text-gray-700 outline-none"
        />
        <button className="bg-purple-400 hover:bg-purple-600 text-yellow-50 text-gray-800 px-5 py-3 transition">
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
      <Link href="/game">  {/* ✅ ครอบด้วย Link */}
        <button className="font-serif font-medium bg-yellow-50 text-gray-800 text-purple-400 px-8 py-3 rounded-full shadow-md hover:bg-pink-100 transition">
          I've never found my fav
        </button>
      </Link>
    </div>
  );
}

