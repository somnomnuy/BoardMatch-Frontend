"use client";

import React, { useState, useEffect } from "react";
// ** 1. Import useRouter กลับมาใช้ **
import { useRouter } from "next/navigation";
import { Range, getTrackBackground } from "react-range";
import { motion, AnimatePresence } from "framer-motion";

enum QuestionType {
	MultipleChoice,
	Dropdown,
	twoSideSlide,
	Write,
	Slide,
}

type SliderConfig = { min: number; max: number; step: number };
type InputField = { name: string; placeholder: string; dataType: "number" | "text"; maxLength?: number };
type StructuredWriteConfig = { inputs: [InputField, InputField]; buttonText: string };
type Question = {
	title: string;
	question: string;
	type: QuestionType;
	choices?: string[] | (() => Promise<string[]>);
	SliderSetting?: SliderConfig;
	InputSetting?: StructuredWriteConfig;
};

let backendHost = process.env.NEXT_BACKEND_HOST || "http://localhost:5000";
let boardgamesCataories: string[] = [];

const questions: Question[] = [
	{
		title: "Let’s get started! First, tell us your age group.",
		question: "player age range",
		type: QuestionType.Write,
	},
	{
		title: "Everyone plays differently—some are new, some are pros.",
		question: "How experienced are you with board or puzzle games?",
		type: QuestionType.Slide,
		SliderSetting: { min: 0, max: 5, step: 0.01 },
	},
	{
		title: "Do you prefer to play alone or with friends?",
		question: "How many players do you want to play with?",
		type: QuestionType.twoSideSlide,
		SliderSetting: { min: 1, max: 30, step: 1 },
	},
	{
		title: "Got a few minutes or a whole evening?",
		question: "How much time do you want to spend playing?",
		type: QuestionType.Write,
		InputSetting: {
			inputs: [
				{ name: "hours", placeholder: "HH", dataType: "number", maxLength: 2 },
				{ name: "minutes", placeholder: "MM", dataType: "number", maxLength: 2 },
			],
			buttonText: "Submit",
		},
	},
	{
		title: "Everyone has a favorite style of fun.",
		question: "Which type of game do you prefer?",
		type: QuestionType.Dropdown,
		choices: async () => {
			const res = fetch(`${backendHost}/boardgames/categories`);
			return await (await res).json();
		},
	},
];

const questionVariants = {
	initial: { opacity: 0, x: 50, scale: 0.95 },
	animate: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } },
	exit: { opacity: 0, x: -50, scale: 0.95, transition: { duration: 0.3 } },
};

export default function GamePage() {
	const router = useRouter(); // ** 2. เรียกใช้ useRouter **
	const [currentIndex, setCurrentIndex] = useState(0);
	const [sliderValue, setSliderValue] = useState(0);
	const [rangeValues, setRangeValues] = useState([5, 20]);
	const [inputValues, setInputValues] = useState({ hours: "0", minutes: "0" });
	const [age, setAge] = useState("");
	const [ageError, setAgeError] = useState("");
	const [playtimeError, setPlaytimeError] = useState("");
	const [allAnswers, setAllAnswers] = useState<any[]>([]);
	const [selectedChoice, setSelectedChoice] = useState("");
	const [dropdownChoices, setDropdownChoices] = useState<string[]>([]);

	const currentQuestion = questions[currentIndex];
	const hasChoices = currentQuestion.choices ? true : false;

	useEffect(() => {
		if (currentQuestion.type === QuestionType.Dropdown && typeof currentQuestion.choices === "function") {
			(currentQuestion.choices as () => Promise<string[]>)().then((fetchedChoices) => {
				setDropdownChoices(fetchedChoices);
			});
		}
	}, [currentIndex, currentQuestion]);

	// ฟังก์ชันดาวน์โหลด JSON
	const downloadJSON = (answers: any) => {
		const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(answers, null, 2));
		const downloadAnchorNode = document.createElement("a");
		downloadAnchorNode.setAttribute("href", dataStr);
		downloadAnchorNode.setAttribute("download", "answers.json");
		document.body.appendChild(downloadAnchorNode);
		// ** ทริค: หน่วงเวลาเล็กน้อยเพื่อให้เบราว์เซอร์เริ่มดาวน์โหลดก่อนที่จะเปลี่ยนหน้าทันที **
		setTimeout(() => {
			downloadAnchorNode.click();
			downloadAnchorNode.remove();
		}, 100);
	};

	// แปลงคำตอบทั้งหมดเป็น JSON format ที่ backend ต้องการ (เหมือนเดิม)
	const mapAnswersToBackendFormat = (allAnswers: any[]) => {
		let data = {
			minimum_age: 0,
			"playtime(hour)": 0,
			"playtime(min)": 0,
			min_player: 0,
			max_player: 0,
			complexity: 0,
			preferred_game_type: "",
		};

		allAnswers.forEach((ans) => {
			switch (ans.question) {
				case "player age range":
					data["minimum_age"] = Number(ans.answer);
					break;
				case "How much time do you want to spend playing?":
					data["playtime(hour)"] = Number(ans.answer.hours);
					data["playtime(min)"] = Number(ans.answer.minutes);
					break;
				case "How many players do you want to play with?":
					data["min_player"] = Number(ans.answer[0]);
					data["max_player"] = Number(ans.answer[1]);
					break;
				case "How experienced are you with board or puzzle games?":
					data["complexity"] = Number(ans.answer);
					break;
				case "Which type of game do you prefer?":
					data["preferred_game_type"] = String(ans.answer);
					break;
				default:
					break;
			}
		});

		return data;
	};

	const handleAnswer = (answer: any) => {
		const standardizedAnswer = { question: currentQuestion.question, answer };
		const newAllAnswers = [...allAnswers, standardizedAnswer];
		setAllAnswers(newAllAnswers);

		if (currentIndex < questions.length - 1) {
			setTimeout(() => {
				setCurrentIndex(currentIndex + 1);
				setSliderValue(0);
				setRangeValues([5, 20]);
				setInputValues({ hours: "0", minutes: "0" });
				setAge("");
				setAgeError("");
				setPlaytimeError("");
				setSelectedChoice("");
			}, 300);
		} else {
			// ** 3. ทำงานสองอย่างพร้อมกัน: โหลด JSON ตามด้วย Redirect **
			const backendData = mapAnswersToBackendFormat(newAllAnswers);

			const res = fetch(`${backendHost}/boardgames/findSimilar`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(backendData),
			});

			res.then(async (res) => {
				if (res.ok) {
					const data = await res.json();

					const queryString = new URLSearchParams({
						games: JSON.stringify(data),
					}).toString();

					router.push(`/i_found_u?${queryString}`);
				} else {
					res.text().then((text) => {
						alert(`Request failed: ${res.status}\n${text}`);
					});
				}
			});
		}
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		let val = value.replace(/[^0-9]/g, "");

		let max = name === "hours" ? 99 : 59;
		if (parseInt(val) > max) {
			val = max.toString();
		}

		setInputValues((prev) => ({ ...prev, [name]: val }));
		setPlaytimeError("");
	};

	const handleSubmitWrite = () => {
		let hours = inputValues.hours ? Math.min(Math.max(parseInt(inputValues.hours), 0), 99) : 0;
		let minutes = inputValues.minutes ? Math.min(Math.max(parseInt(inputValues.minutes), 0), 59) : 0;

		const totalMinutes = hours * 60 + minutes;

		if (totalMinutes < 1) {
			setPlaytimeError("Please enter a minimum playtime of 1 minute.");
			return;
		}

		setPlaytimeError("");
		handleAnswer({ hours, minutes });
		setInputValues({ hours: "0", minutes: "0" });
	};

	const handleChoiceSubmit = () => {
		if (selectedChoice) {
			handleAnswer(selectedChoice);
		} else {
			alert("Please select a game type before submitting.");
		}
	};

	const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		let val = e.target.value.replace(/[^0-9]/g, "");
		let num = Math.min(Math.max(parseInt(val || "0"), 0), 99);
		setAge(num.toString());
	};

	return (
		<div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300 px-4 text-white space-y-8">
			<AnimatePresence mode="wait">
				<motion.div
					key={currentIndex}
					variants={questionVariants}
					initial="initial"
					animate="animate"
					exit="exit"
					className="flex flex-col items-center w-full max-w-2xl text-center"
				>
					<div className="w-full">
						<h2 className="font-serif text-2xl mb-5">{currentQuestion.title}</h2>
						<h1 className="text-4xl md:text-5xl font-serif leading-snug">
							{currentQuestion.question}
						</h1>
					</div>

					{/* Dropdown (คำถามสุดท้าย) */}
					{currentQuestion.type === QuestionType.Dropdown && hasChoices && (
						<motion.div
							className="flex flex-col items-center space-y-4 mt-8"
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
						>
							<select
								className="w-64 font-serif bg-purple-100 text-purple-800 p-2 rounded-2xl text-center shadow-lg"
								onChange={(e) => setSelectedChoice(e.target.value)}
								value={selectedChoice}
							>
								<option value="" disabled>
									Select one
								</option>
								{dropdownChoices.map((c, i) => (
									<option key={i} value={c}>
										{c}
									</option>
								))}
							</select>
							<button
								onClick={handleChoiceSubmit}
								disabled={!selectedChoice}
								className={`bg-pink-100 mt-5 shadow-lg font-serif text-purple-800 py-2 px-6 rounded-2xl transition-colors hover:scale-[1.03] duration-150 ${
									!selectedChoice ? "opacity-50 cursor-not-allowed" : "hover:bg-pink-200"
								}`}
							>
								Confirm Choice
							</button>
						</motion.div>
					)}

					{/* Slider */}
					{currentQuestion.type === QuestionType.Slide && currentQuestion.SliderSetting && (
						<motion.div
							className="flex flex-col items-center w-full max-w-md space-y-4 mt-8"
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
						>
							<div className="relative w-full h-6 font-serif">
								{/* ... Slider labels ... */}
								<span className="absolute left-0 top-0 text-white ">Easy</span>
								<span className="absolute left-1/2 top-0 transform -translate-x-1/2 text-white ">
									Medium
								</span>
								<span className="absolute right-0 top-0 text-white ">Complex</span>

								<input
									type="range"
									min={0}
									max={5}
									step={0.01}
									value={sliderValue}
									onChange={(e) => setSliderValue(parseFloat(e.target.value))}
									className="w-full h-2 bg-pink-100 rounded-2xl appearance-none cursor-pointer mt-10"
								/>
							</div>

							<button
								onClick={() => handleAnswer(sliderValue)}
								className="bg-pink-100 font-serif hover:bg-pink-200 text-purple-800 shadow-lg py-2 px-6 rounded-2xl transition-colors hover:scale-[1.03] duration-150 mt-15"
							>
								Submit
							</button>
						</motion.div>
					)}

					{/* Two-side Slider */}
					{currentQuestion.type === QuestionType.twoSideSlide && currentQuestion.SliderSetting && (
						<motion.div
							className="flex flex-col items-center w-full font-serif max-w-md space-y-4 mt-8"
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
						>
							<Range
								values={rangeValues}
								step={currentQuestion.SliderSetting.step}
								min={currentQuestion.SliderSetting.min}
								max={currentQuestion.SliderSetting.max}
								onChange={setRangeValues}
								renderTrack={({ props, children }) => (
									<div
										{...props}
										style={{
											...props.style,
											height: "6px",
											width: "100%",
											background: getTrackBackground({
												values: rangeValues,
												colors: ["#fefefeff", "#a556c2ff", "#ffffffff"],
												min: currentQuestion.SliderSetting!.min,
												max: currentQuestion.SliderSetting!.max,
											}),
										}}
									>
										{children}
									</div>
								)}
								renderThumb={({ props }) => {
									const { key, ...restProps } = props;
									return (
										<div
											key={key}
											{...restProps}
											style={{
												...restProps.style,
												height: "20px",
												width: "20px",
												backgroundColor: "#a556c2ff",
												borderRadius: "50%",
											}}
										/>
									);
								}}
							/>
							<div className="text-lg font-serif">
								{rangeValues[0]} - {rangeValues[1]} Players
							</div>
							<button
								onClick={() => handleAnswer([Number(rangeValues[0]), Number(rangeValues[1])])}
								className="bg-pink-100 mt-15 font-serif shadow-lg hover:bg-pink-200 text-purple-800 py-2 px-6 rounded-2xl transition-colors hover:scale-[1.03] duration-150"
							>
								Confirm
							</button>
						</motion.div>
					)}

					{/* HH:MM Input */}
					{currentQuestion.type === QuestionType.Write && currentQuestion.InputSetting && (
						<motion.div
							className="flex flex-col items-center space-y-4 mt-8"
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
						>
							<div className="flex space-x-4 font-serif">
								{currentQuestion.InputSetting.inputs.map((input, i) => (
									<div key={i} className="flex flex-col items-center">
										<span className="text-sm font-light text-white mb-1">
											{input.name === "hours" ? "Hours" : "Minutes"}
										</span>
										<input
											name={input.name}
											type="number"
											min="0"
											max={input.name === "hours" ? "99" : "59"}
											placeholder={input.placeholder}
											maxLength={input.maxLength}
											value={inputValues[input.name as keyof typeof inputValues]}
											onChange={handleInputChange}
											className="w-16 bg-white font-serif text-purple-800 p-2 rounded-2xl text-center focus:outline-none appearance-none shadow-md"
										/>
									</div>
								))}
							</div>

							{playtimeError && (
								<span className="text-red-500 text-sm font-serif">{playtimeError}</span>
							)}

							<button
								onClick={handleSubmitWrite}
								className="bg-pink-100 font-serif mt-5 shadow-lg hover:bg-pink-200 text-purple-800 py-2 px-6 rounded-2xl transition-colors hover:scale-[1.03] duration-150"
							>
								{currentQuestion.InputSetting.buttonText}
							</button>
						</motion.div>
					)}

					{/* Age input */}
					{currentQuestion.type === QuestionType.Write && !currentQuestion.InputSetting && (
						<motion.div
							className="flex flex-col items-center space-y-2 mt-8"
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
						>
							<input
								type="number"
								placeholder="Enter player age..."
								value={age}
								onChange={handleAgeChange}
								min={0}
								max={99}
								className="w-64 bg-white font-serif text-purple-800 p-2 rounded-2xl text-center focus:outline-none appearance-none shadow-md"
							/>
							{ageError && <span className="text-red-500 text-sm font-serif">{ageError}</span>}
							<button
								onClick={() => {
									if (!age || parseInt(age) === 0) {
										setAgeError("Please enter your age.");
										return;
									}
									setAgeError("");
									handleAnswer(age);
								}}
								className="bg-pink-100 font-serif hover:bg-pink-200 text-purple-800 py-2 px-6 shadow-lg rounded-2xl transition-colors hover:scale-[1.03] duration-150 mt-5"
							>
								Submit
							</button>
						</motion.div>
					)}
				</motion.div>
			</AnimatePresence>
		</div>
	);
}
