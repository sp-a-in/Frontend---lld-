export function ListItem({ item }) {
    return (
        <div className="border p-4 rounded shadow">
            <h2 className="text-l font-bold mb-2">{item.title}</h2>
            <p>{item.description}</p>
        </div>
    )
}