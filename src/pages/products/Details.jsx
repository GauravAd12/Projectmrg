import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProductById } from "../../redux/product/productActions";
import { FaStar, FaStarHalf } from "react-icons/fa";
import Spinner from "../../components/Spinner";
import RelatedProducts from "../../components/RelatedProducts";

const productImage =
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80";

const ProductDetails = () => {
  const params = useParams();

  const { loading, product } = useSelector((state) => state.product);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProductById(params.id));
  }, [dispatch, params.id]);

  if (loading)
    return (
      <div className="flex items-center justify-center w-100 h-[80vh]">
        <Spinner height="h-20" width="w-20" />
      </div>
    );

  return (
    <div className="container mx-auto">
      <div className="flex flex-col lg:flex-row justify-evenly items-center py-10 gap-10">
        <img
          src={productImage}
          className="h-[70vh] w-auto rounded-2xl shadow-lg object-cover"
          alt={`${product?.name} packaging`}
        />
        <div className="lg:w-2/5 py-10">
          <span className="rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 text-sm font-semibold">
            {product?.category}
          </span>
          <h1 className="text-4xl lg:text-5xl font-semibold text-slate-900 mt-3">
            {product?.name}
          </h1>
          <div className="flex text-amber-400 mt-2 ml-1">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStarHalf />
          </div>
          <p className="py-8">
            Clinically trusted medicines and devices sourced directly from
            verified distributors. Each order is checked by our pharmacists, and
            handled with temperature-safe packaging so your care arrives as
            intended.
          </p>

          <p className="mb-3 text-slate-700 font-medium">
            Brand: {product?.brand}
          </p>

          <h4 className="text-slate-800 mb-5 flex items-baseline gap-1">
            <span className="text-4xl">$</span>
            <span className="text-3xl font-semibold">{product?.price}</span>
          </h4>

          <button className="bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-white rounded-lg shadow transition">
            Buy Now
          </button>
        </div>
      </div>
      <hr />
      <RelatedProducts category={product.category} />
    </div>
  );
};

export default ProductDetails;
