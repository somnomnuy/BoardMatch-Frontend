import { Club } from 'lucide-react'
 
export default function Navbar() {
    return (
        <nav className="bg-transparent fixed top-0 left-0 w-full z-50">
  <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
    <div className="flex gap-2 text-white text-lg">
        <Club className="text-white" size={24} />
        <p className='font-serif'>BoardMatch</p>
    </div>
    <ul className="flex space-x-6 text-white">
      <li><a href="/">Home</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </div>
</nav>

    )
}