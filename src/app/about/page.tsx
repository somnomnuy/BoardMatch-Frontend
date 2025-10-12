import Image from "next/image";
import { Club, Play } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300 text-white px-8">
      {/* หัวข้อใหญ่ */}
      <h1 className="text-6xl font-serif font-bold mb-8 text-center tracking-wide ">
        MEMBER
      </h1>

      {/* รายชื่อสมาชิก */}
      <div className="w-full max-w-md">
        <ul className="space-y-3 text-left text-xl font-light">
          <li>• จักรภัทร แก้วทอง 67010117 </li>
          <li>• ณัชชา แซ่เฮ้ง 67010266 </li>
          <li>• แทนรัก สุยคำไฮ 67010357</li>
          <li>• ธชาดล วงพนิตกฤต 67010359 </li>
        </ul>
      </div>
    </div>
  );
}
