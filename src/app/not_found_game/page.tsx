

export default function NotFoundGamePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-purple-400 to-pink-300 text-white px-4">
      
      {/* หัวข้อ */}
      <h1 className="font-serif text-3xl text-yellow-50 text-gray-800  font-semibold-thin mb-2 text-center">
        ???
      </h1>

      {/* หัวข้อ */}
      <h1 className="font-serif text-3xl text-yellow-50 text-gray-800  font-semibold-thin mb-2 text-center">
        We couldn't discover similar
      </h1>

      

      {/* กล่องกรอกเกม */}
      <div className="flex items-center w-full max-w-xl bg-yellow-50 text-gray-800 rounded-full overflow-hidden shadow-lg">
        <input
          type="text "
          placeholder="Type your favorite game again..."
          className="font-serif flex-1 px-6 py-3 text-gray-700 outline-none"
        />
        <button className="bg-purple-400 hover:bg-purple-600 text-yellow-50 text-gray-800  px-5 py-3 transition">
          ➤
        </button>
      </div>

      {/* หรือ */}
      <div className="flex items-center w-full max-w-xl my-6">
        <div className="flex-1 h-px bg-yellow-50 text-gray-800  opacity-40"></div>
        <span className="font-serif mx-4 text-yellow-50 text-gray-800 ">or</span>
        <div className="flex-1 h-px bg-yellow-50 text-gray-800  opacity-40"></div>
      </div>

      {/* ปุ่มไม่มีเกม */}
      <button className="font-serif bg-yellow-50 text-gray-800 p-4 text-purple-400 font-semibold px-8 py-3 rounded-full shadow-md hover:bg-pink-100 transition">
        Find new together ☺️
      </button>
    </div>
  );
}
