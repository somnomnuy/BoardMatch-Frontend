import { Club } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-transparent fixed top-0 left-0 w-full z-50">
      <div className="w-full py-4 px-6 flex items-center justify-between">
        
        {/* โลโก้ + ชื่อ (คลิกกลับหน้าแรก) */}
        <a 
          href="/" 
          className="flex gap-2 items-center text-white text-lg hover:opacity-80 transition-opacity"
        >
          <Club className="text-white" size={24} />
          <p className="font-serif">BoardMatch</p>
        </a>

        {/* เมนู */}
        <ul className="flex space-x-6 text-white font-serif">
          <li>
            <a href="/" className="hover:underline ">Home</a>
          </li>
          <li>
            <a href="/about" className="hover:underline ">About</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
