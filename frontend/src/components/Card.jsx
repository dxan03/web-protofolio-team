export default function Card({ title, description, image, variant = "box" }) {
    if (variant === "circle") {
        // versi lingkaran
        return (
            <div className="max-w-sm mx-auto text-center p-4">
                <img
                    src={image}
                    // alt={title}
                    className="w-40 h-40 mx-auto border-2 rounded-full object-cover"
                />
                <h2 className="text-xl font-semibold mt-4">{title}</h2>
                <p className="text-gray-600 mb-4">{description}</p>
            </div>
        );
    }

    // default: versi kotak
    return (
        <div className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
            <img
                src={image}
                alt={title}
                className="w-full h-48 object-cover"
            />
            <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{title}</h2>
                <p className="text-gray-600 mb-4">{description}</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                    Lihat Detail
                </button>
            </div>
        </div>
    );
}
