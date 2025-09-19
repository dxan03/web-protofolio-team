import { useState } from "react"

export default function Hero() {

    const [text, setText] = useState("Fullstack Developer")

    return (
        <header>
            <section className="h-96 flex flex-col items-start justify-center bg-gradient-to-r from-cyan-500 to-blue-500 text-center text-white">
                <div className="p-6  m-2">
                    <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">
                        MY PORTFOLIOS
                    </h1>
                    <p className="text-lg max-w-xl">
                        {text}
                    </p>

                </div>
            </section>
        </header>

    )
}