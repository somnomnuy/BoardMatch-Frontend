"use client";

import { Club, Play } from "lucide-react";
import Link from 'next/link';
import { motion } from "framer-motion"; 

export default function Home() {
  
  // 1. กำหนด Variants สำหรับ Container (ควบคุมลำดับเวลา)
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, 
        delayChildren: 0.1, 
      },
    },
  };

  // 2. กำหนด Variants สำหรับ Item (ลักษณะการผุดขึ้น)
  const itemVariants = {
    hidden: { opacity: 0, y: 30 }, 
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 150, 
        damping: 15,
      },
    },
  };
  
  // 3. กำหนด Variants สำหรับปุ่ม (ให้มีลูกเล่นพิเศษ)
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { 
        opacity: 1, 
        scale: 1, 
        transition: {
            type: "spring", 
            stiffness: 100, 
            delay: 0.8, 
        } 
    },
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300 px-4">
      
      <motion.div
        className="flex flex-col items-center justify-center"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
          {/* 1. Icon (แก้ไข: ใช้ motion.span หุ้ม Club) */}
          <motion.span variants={itemVariants}>
            <Club className="text-white" size={48} />
          </motion.span>
          
          {/* 2. Title (motion.h1) */}
          <motion.h1 
            className="font-serif font-light text-white text-[6rem] mt-4 tracking-wider"
            variants={itemVariants}
          >
            BoardMatch
          </motion.h1>

          {/* 3. Paragraph (แก้ไข: ใช้ motion.p) */}
          <motion.p variants={itemVariants} className="max-w-2xl mt-4 text-center text-white font-serif text-2xl"> 
            Stop scrolling and start playing: BoardMatch is the data-driven website that analyzes your preferences and perfectly matches you to your next favorite board game.
          </motion.p>

          {/* 4. Play Button (motion.div) */}
          <motion.div 
            className="flex flex-col items-center justify-center"
            variants={buttonVariants}
          >
            <Link
              href="/experience"
              className="group flex flex-col items-center justify-center 
                         bg-pink-100 rounded-2xl w-[12rem] p-4 mt-[4rem] 
                         shadow-lg hover:bg-pink-200 hover:scale-[1.05] transition-all duration-200"
            >
              <Play className="text-purple-700 w-6 h-6 fill-purple-700 group-hover:scale-110 transition-transform" />
              
            </Link>
          </motion.div>

          {/* 5. About Us (motion.div) */}
          <motion.div 
            className="mt-12"
            variants={itemVariants}
          >
            <Link href ="/about" className="text-white font-serif transition-colors hover:text-pink-100">
              about us
            </Link>
          </motion.div>
      </motion.div>
      
      
    </div>
  );
}