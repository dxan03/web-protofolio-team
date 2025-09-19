import { Link } from "react-router-dom"

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between bg-blue-600 px-6 py-4">
            {/* Menu kiri */}
            <div className="flex gap-6 text-white font-medium">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </div>

            {/* Tombol kanan */}
            <div>
                <button className="inline-flex items-center justify-center px-4 py-2 border-2 border-white rounded-md text-white font-semibold hover:bg-white hover:text-blue-600 transition">
                    LOGIN
                </button>
            </div>
        </nav>
    )
}