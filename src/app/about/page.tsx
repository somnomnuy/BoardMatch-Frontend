import Image from "next/image";
import { Club, Play } from "lucide-react";
export default function AboutPage() {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300">
            <Club className="text-white" size={20} />
        </div>
    )
}