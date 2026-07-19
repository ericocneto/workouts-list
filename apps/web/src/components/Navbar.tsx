import Link from "next/link"

export default function Navbar(){
    return <nav className="w-full h-18 flex flex-row justify-center items-center bg-neutral-950 text-neutral-200">
        <ul className="flex flex-row gap-4">
            <li>
                <Link href="/register">Register</Link>
            </li>
            <li>
                <Link href="/login">Login</Link>
            </li>

        </ul>
    </nav>
}
