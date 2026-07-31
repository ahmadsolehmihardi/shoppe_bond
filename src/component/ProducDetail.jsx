
import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { CardContext } from "./CardContext";
import { ProductContex } from "./ProductContext";

export const ProducDetail = () => {
  const { id } = useParams();
  const { product } = useContext(ProductContex);
  const { addCard } = useContext(CardContext);

  const selectedProduct = product.find((item) => item.id === Number(id));

  if (product.length === 0) {
    return (
      <section className="min-h-screen pt-28 px-20 flex items-center justify-center">
        <p className="text-gray-500 font-semibold">Loading product...</p>
      </section>
    );
  }

  if (!selectedProduct) {
    return (
      <section className="min-h-screen pt-28 px-20 flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Product tidak ditemukan</h1>
        <Link to="/" className="text-red-900 font-semibold border-b border-red-900">
          Kembali ke home
        </Link>
      </section>
    );
  }

  const { title, category, price, image, description, rating } = selectedProduct;

  return (
    <section className="min-h-screen pt-28 px-20 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="border-2 border-gray-200 rounded-xl p-12 flex items-center justify-center min-h-[480px]">
          <img src={image} alt={title} className="max-h-[380px] object-contain" />
        </div>

        <div>
          <p className="text-sm uppercase tracking-wide text-gray-500 font-semibold">
            {category}
          </p>
          <h1 className="mt-3 text-4xl font-bold text-gray-800">{title}</h1>
          <p className="mt-5 text-3xl font-black text-red-900">$ {price}</p>

          {rating && (
            <p className="mt-3 text-sm text-gray-500">
              Rating {rating.rate} dari {rating.count} review
            </p>
          )}

          <p className="mt-8 text-gray-600 leading-7">{description}</p>

          <div className="mt-10 flex gap-4">
            <button
              onClick={() => addCard(selectedProduct)}
              className="bg-red-900 text-white px-8 py-3 font-bold hover:bg-red-800 transition-all"
            >
              Add to Cart
            </button>
            <Link
              to="/"
              className="border border-gray-300 px-8 py-3 font-bold text-gray-700 hover:border-red-900 hover:text-red-900 transition-all"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
