"use client";

import { motion } from "framer-motion";
// ** 1. Import icons ที่ใช้ตกแต่ง **
import { User, GraduationCap } from "lucide-react"; 

export default function AboutPage() {
  const members = [
    { name: "จักรภัทร แก้วทอง", id: "67010117" },
    { name: "ณัชชา แซ่เฮ้ง", id: "67010266" },
    { name: "แทนรัก สุยคำไฮ", id: "67010357" },
    { name: "ธชาดล วงพนิตกฤต", id: "67010359" },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.2 } }, 
  };

  const item = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 120, damping: 15 } },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -50 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, delay: 0.1 } },
  };


  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-b from-purple-400 to-pink-300 text-white px-6 py-16">
      
      {/* 1. หัวข้อใหญ่ พร้อม Icon และ Animation */}
      <motion.div 
        className="flex flex-col items-center mb-10"
        variants={headerVariants}
        initial="hidden"
        animate="show"
      >
        
        <h1 className="font-serif font-light text-white text-6xl sm:text-[5rem] tracking-wider">
          Team Member
        </h1>
        <GraduationCap size={32} className="text-white mt-4" />
      </motion.div>
      
      {/* 2. Container ของสมาชิก */}
      <motion.div
        className="flex flex-col space-y-3 text-xl md:text-2xl font-light"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {members.map((member, idx) => (
          
          <motion.div 
            key={idx} 
            variants={item} 
            // ** กรอบมนๆ คลุมชื่อทั้งหมด (ไม่เป็นปุ่ม) พร้อมเอฟเฟกต์ Glassmorphism บางๆ **
            className="flex items-center justify-between p-3 px-6 w-full max-w-lg 
                       bg-white/15 rounded-xl transition-all duration-300 backdrop-blur-sm"
          >
            <div className="flex items-center">
                <User size={20} className="text-pink-100 mr-4 flex-shrink-0" />
                <span className="w-40 sm:w-64 text-left font-normal text-lg sm:text-xl">{member.name}</span>
            </div>
            
            {/* รหัสนักศึกษา */}
            <span className="ml-4 font-mono text-base text-white font-medium">#{member.id}</span>
          </motion.div>
        ))}
      </motion.div>
      
    </div>
  );
}