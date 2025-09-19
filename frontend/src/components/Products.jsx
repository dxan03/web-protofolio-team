import Card from "./Card";


export default function Products() {
    return (
        <section className="py-12 bg-gray-50">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Projects </h2>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-3 place-items-cente">
                <Card
                    title="Project 1"
                    description="Ini deskripsi project 1."
                    image="https://source.unsplash.com/random/400x300?tech"
                />
                <Card
                    title="Project 2"
                    description="Ini deskripsi project 2."
                    image="https://source.unsplash.com/random/400x300?code"
                />
                <Card
                    title="Project 3"
                    description="Ini deskripsi project 3."
                    image="https://source.unsplash.com/random/400x300?app"
                    variant="circle"
                />
            </div>

        </section>
    )
}