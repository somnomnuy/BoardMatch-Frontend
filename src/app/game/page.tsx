"use client"

import React, { useState } from "react";

enum QuestionType {
  MultipleChoice,
  Dropdown,
}

type Question = {
  title: string;
  question: string;
  type: QuestionType;
  choices: string[];
};

// List of 7 example questions
const questions: Question[] = [
  {
    title: "Let’s get started! First, tell us your age group.",
    question: "How old are you?",
    type: QuestionType.MultipleChoice,
    choices: ["under 13", "13-17", "over 18"],
  },
  {
    title: "Everyone plays differently—some are new, some are pros.",
    question: "How experienced are you with board or puzzle games?",
    type: QuestionType.MultipleChoice,
    choices: ["easy", "intermediate", "hard"],
  },
  {
    title: "Do you prefer to play alone or with friends?",
    question: "How many players do you want to play with?",
    type: QuestionType.MultipleChoice,
    choices: ["just me (solo)", "2-4 players", "a big group"],
  },
  {
    title: "Got a few minutes or a whole evening?",
    question: "How much time do you want to spend playing?",
    type: QuestionType.MultipleChoice,
    choices: ["Less than 15 minutes", "30 - 60 mins", "1 hour or more"],
  },
  {
    title: "Everyone has a favorite style of fun.",
    question: "Which type of game do you prefer?",
    type: QuestionType.Dropdown,
    choices: ["Strategy", "Luck-based", "Teamwork", "Trivia", "Physical"],
  },
];

export default function GamePage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      alert("ตอบคำถามหมดละจ้า รอแปปเน้อ 🎉");

      // send to backend

      // You can redirect or reset here if needed
    }
  };
        

return (
  <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300 px-4 text-white">
    <div className="max-w-2xl w-full text-center">
      {/* ส่วนข้อความ */}
      <div className="mb-6">
        <h2 className="font-serif text-2xl text-white mb-5">
          {currentQuestion.title}
        </h2>
        <h1 className="text-4xl md:text-5xl font-serif leading-snug">
          {currentQuestion.question}
        </h1>
      </div>

      {/* ส่วนคำตอบ */}
      {currentQuestion.type === QuestionType.MultipleChoice ? (
        <div className="flex flex-col items-center space-y-3">
          {currentQuestion.choices.map((choice, index) => (
            <button
              key={index}
              onClick={handleAnswer}
              className="w-64 bg-pink-100 hover:bg-pink-200 text-purple-800 py-2 px-4 rounded-md transition-colors"
            >
              {choice}
            </button>
          ))}
        </div>
      ) : (
        <select
          className="w-64 bg-purple-100 text-purple-800 p-2 rounded-md text-center"
          onChange={handleAnswer}
          defaultValue=""
        >
          <option value="" disabled className="text-center">
            Select one
          </option>
          {currentQuestion.choices.map((choice, index) => (
            <option key={index} value={choice} className="text-center">
              {choice}
            </option>
          ))}
        </select>
      )}
    </div>
  </div>
)
}