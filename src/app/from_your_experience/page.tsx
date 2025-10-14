"use client"; // ✅ ต้องมีถ้าใช้ useRouter
import { useRouter, useSearchParams } from "next/navigation"; // ✅ เพิ่ม useSearchParams
import { useEffect, useState } from "react"; // เพิ่ม useEffect และ useState

type Game = {
	boardgame: string;
	categories: string;
	url: string;
};

export default function FromUrExperiencePage() { // ลบ default prop games = gamesData
	const router = useRouter(); // ✅ ใช้เปลี่ยนหน้า
	const searchParams = useSearchParams(); // ดึง query parameters
	const [games, setGames] = useState<Game[] | null>(null); // เพิ่ม state สำหรับเก็บข้อมูลเกม

	useEffect(() => {
		const searchResultsParam = searchParams.get("searchResults");
		if (searchResultsParam) {
			try {
				const parsedGames: Game[] = JSON.parse(searchResultsParam);
				setGames(parsedGames);
			} catch (error) {
				console.error("Error parsing searchResults from URL:", error);
				// Optionally, handle the error, e.g., redirect to an error page or show a message
			}
		}
	}, [searchParams]); // ให้ useEffect ทำงานเมื่อ searchParams เปลี่ยน

	return (
		<div className="relative flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300 text-white px-4">
			{/* หัวข้อ */}
			<h1 className="font-serif text-4xl md:text-4xl tracking-wide mb-6 text-center mt-20">
				We found your similarity!
			</h1>

			{/* กล่อง list board game */}
			<div className="w-full max-w-3xl bg-rose-100/90 rounded-xl shadow-lg p-6">
				{games && games.length > 0 ? ( // ตรวจสอบว่ามีข้อมูลเกมและไม่ว่างเปล่า
					<div className="grid grid-cols-3 gap-4">
						{games.map((g, i) => (
							<div
								key={i}
								className="flex flex-col items-center text-gray-800 bg-white/70 rounded-lg p-4 shadow-md hover:shadow-lg transition"
							>
								<h2 className="font-serif font-bold text-xl mb-2 text-yellow-900 text-center">
									{g.boardgame}
								</h2>
								<p className="text-sm text-center">{g.categories}</p>
								<a href={g.url} target="_blank" className="text-pink-300 underline mt-2">
									More info
								</a>
							</div>
						))}
					</div>
				) : (
					<div className="h-56 flex items-center justify-center text-gray-600 italic">
						{games === null ? "Loading board games..." : "No board games found."}
					</div>
				)}
			</div>

			{/* ปุ่ม Try again / OKAY */}
			<div className="absolute bottom-4 right-4 flex gap-2">
				<button
					onClick={() => router.push("/experience")} // ✅ ไปหน้า experience
					className="font-serif bg-yellow-50 text-gray-500 px-5 py-2 rounded-full shadow-md hover:bg-pink-100 transition"
				>
					Try again
				</button>

				<button
					onClick={() => router.push("/")} // ✅ กลับหน้าแรก
					className="font-serif bg-yellow-50 text-gray-500 px-5 py-2 rounded-full shadow-md hover:bg-pink-100 transition"
				>
					It's GOOD 👍
				</button>
			</div>
		</div>
	);
}
