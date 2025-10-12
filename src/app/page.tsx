import Image from "next/image";
import { Club, Play } from "lucide-react";
import Link from 'next/link';

export default function Home() {

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300">
      <Club className="text-white" size={48} />
      <h1 className="font-serif font-light text-white text-[6rem] mt-4 tracking-wider">BoardMatch</h1>

      <div className="max-w-2xl"> 
        <p className="text-center text-white font-serif text-md">
          Stop scrolling and start playing: BoardMatch is the data-driven website that analyzes your preferences and perfectly matches you to your next favorite board game.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center">
       
        <Link
          href="/experience"
          className="flex flex-col items-center justify-center bg-pink-200 rounded-md w-[12rem] p-4 mt-[4rem] hover:bg-pink-300 hover:cursor-pointer transition-colors"
        >
          <div>
            <Play className="text-purple-700 w-6 h-6 fill-purple-700" />
          </div>
        </Link>
      </div>

      <div className="mt-12">
        <a href="/about" className="text-white font-serif">about us</a>
      </div>
    </div>
  );
}
