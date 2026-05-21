export default function Deals({ products }: any) {
  return (
    <div className="bg-white mt-4 p-4 shadow">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Deals of the Day</h2>
        <button className="bg-blue-500 text-white px-4 py-1 text-sm" style={{ color: "white" }}>
          VIEW ALL
        </button>
      </div>

      {/* Scroll Items */}
      <div className="flex overflow-x-auto gap-6 mt-4 scrollbar-hide">
        {products.map((p: any) => (
          <div key={p.id} className="min-w-[150px] text-center">

            <img
              src={p.image}
              className="h-32 mx-auto hover:scale-105 transition"
            />

            <p className="text-sm">{p.name}</p>
            <p className="text-green-600 font-semibold">₹{p.price}</p>

          </div>
        ))}
      </div>
    </div>
  );
}