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
    title: "Get Started",
    question: "How many players will join?",
    type: QuestionType.MultipleChoice,
    choices: ["Just me", "2-4 players", "A big group"],
  },
  {
    title: "Pick a vibe",
    question: "What kind of energy are you looking for?",
    type: QuestionType.MultipleChoice,
    choices: ["Chill", "Fun & Loud", "Competitive"],
  },
  {
    title: "Time check",
    question: "How much time do you have?",
    type: QuestionType.MultipleChoice,
    choices: ["10 minutes", "30 minutes", "An hour or more"],
  },
  {
    title: "Location",
    question: "Where are you playing?",
    type: QuestionType.MultipleChoice,
    choices: ["At home", "Outdoors", "At a party"],
  },
  {
    title: "Tech or no tech?",
    question: "Are phones or screens allowed?",
    type: QuestionType.MultipleChoice,
    choices: ["No tech", "Some tech", "All in with apps"],
  },
  {
    title: "Age group",
    question: "What's the general age group?",
    type: QuestionType.MultipleChoice,
    choices: ["Kids", "Teens", "Adults", "Mixed ages"],
  },
  {
    title: "Game style",
    question: "Select your preferred game style:",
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
      alert("All questions answered! 🎉");
      // You can redirect or reset here if needed
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300 px-4 text-white">
      <div className="max-w-md w-full bg-white text-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold mb-2">{currentQuestion.title}</h2>
        <p className="mb-4">{currentQuestion.question}</p>

        {currentQuestion.type === QuestionType.MultipleChoice ? (
          <div className="space-y-2">
            {currentQuestion.choices.map((choice, index) => (
              <button
                key={index}
                onClick={handleAnswer}
                className="w-full bg-purple-100 hover:bg-purple-200 text-purple-800 py-2 px-4 rounded-md transition-colors"
              >
                {choice}
              </button>
            ))}
          </div>
        ) : (
          <select
            className="w-full bg-purple-100 text-purple-800 p-2 rounded-md"
            onChange={handleAnswer}
            defaultValue=""
          >
            <option value="" disabled>
              Select one
            </option>
            {currentQuestion.choices.map((choice, index) => (
              <option key={index} value={choice}>
                {choice}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
