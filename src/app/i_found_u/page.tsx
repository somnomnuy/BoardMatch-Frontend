"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type Game = {
	boardgame: string;
	categories: string;
	url: string;
};

export default function FromUrExperiencePage() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [games, setGames] = useState<Game[]>([]);

	useEffect(() => {
		const gamesData = searchParams.get("games");
		if (gamesData) {
			try {
				const parsedGames = JSON.parse(gamesData);
				setGames(parsedGames);
			} catch (error) {
				console.error("Error parsing games data from URL", error);
			}
		}
	}, [searchParams]);

	return (
		<div className="relative flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300 text-white px-4">
			{/* หัวข้อ */}
			<h1 className="font-serif text-4xl tracking-wide mb-6 text-center">We found yours !</h1>

			{/* กล่อง list board game */}
			<div className="w-full max-w-3xl bg-rose-100/90 rounded-xl shadow-lg p-6 min-h-[224px]">
				{games && games.length > 0 ? (
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						{games.map((g, i) => (
							<div
								key={i}
								className="flex flex-col items-center text-gray-800 bg-white/70 rounded-lg p-4 shadow-md hover:shadow-lg transition"
							>
								<h2 className="font-serif font-bold text-xl mb-2 text-yellow-900 text-center">
									{g.boardgame}
								</h2>
								<p className="text-sm text-center">{g.categories.replace(/;/g, ",")}</p>
								<a href={g.url} target="_blank" className="text-pink-300 underline mt-2">
									More info
								</a>
							</div>
						))}
					</div>
				) : (
					<div className="h-56 flex items-center justify-center text-gray-600 italic">
						Loading board games...
					</div>
				)}
			</div>

			{/* ปุ่ม Try again / OKAY */}
			<div className="absolute bottom-4 right-4 flex gap-2">
				<button
					onClick={() => router.push("/experience")}
					className="font-serif bg-yellow-50 text-gray-500 px-5 py-2 rounded-full shadow-md hover:bg-pink-100 transition"
				>
					Try again
				</button>
				<button
					onClick={() => router.push("/")}
					className="font-serif bg-yellow-50 text-gray-500 px-5 py-2 rounded-full shadow-md hover:bg-pink-100 transition"
				>
					That's sigma😎
				</button>
			</div>
		</div>
	);
}
