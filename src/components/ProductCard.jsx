/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { BiCart, BiPencil, BiTrash } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { deleteProductById } from "../redux/product/productActions";
import { useState } from "react";
import Modal from "./Modal";
import Spinner from "./Spinner";
import { addProductToCart } from "../redux/cart/cartSlice";
import { EDIT_ROUTE, PRODUCTS_ROUTE } from "../constants/routes";

const placeholderImage =
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80";

const ProductCard = ({
  id,
  name,
  category,
  brand = "Default brand",
  price = 0,
}) => {
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  const {
    delete: { loading },
  } = useSelector((state) => state.product);

  function deleteProduct() {
    setShowDeletePopup(true);
  }

  function confirmDeleteProduct() {
    dispatch(deleteProductById(id));
  }

  function addToCart() {
    dispatch(
      addProductToCart({
        id,
        name,
        category,
        brand,
        price,
      })
    );
  }

  return (
    <div className="px-5 py-10 rounded-2xl text-center shadow-md border border-emerald-100 bg-white">
      <img
        src={placeholderImage}
        alt={`${name} packaging`}
        className="h-28 w-full object-cover rounded-xl mx-auto shadow-sm"
      />
      <div className="rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 w-max mx-auto mt-5 text-sm font-semibold">
        {category || "Health care"}
      </div>
      <h2 className="text-3xl font-semibold mb-3">{name}</h2>
      <div>{brand}</div>
      <div className="text-xl text-emerald-700 mb-3 font-semibold">
        ${price}
      </div>
      <div className="flex justify-between items-center">
        <Link
          to={`${id}`}
          className="text-white bg-slate-900 px-5 py-2 rounded hover:bg-slate-800 transition"
        >
          View Details
        </Link>
        {user ? (
          <div className="flex">
            <button
              className="text-white bg-emerald-600 hover:bg-emerald-700 p-3 rounded ml-2 transition"
              onClick={addToCart}
            >
              <BiCart />
            </button>
            <Link
              to={`/${PRODUCTS_ROUTE}/${EDIT_ROUTE}/${id}`}
              className="text-white bg-cyan-600 hover:bg-cyan-700 p-3 rounded ml-2 transition"
            >
              <BiPencil />
            </Link>
            <button
              className="text-white bg-rose-500 hover:bg-rose-600 p-3 rounded ml-2 transition"
              onClick={deleteProduct}
            >
              <BiTrash />
            </button>
          </div>
        ) : (
          <button
            className="text-white bg-green-700 p-3 rounded ml-2"
            onClick={addToCart}
          >
            <BiCart />
          </button>
        )}
      </div>
      <Modal
        isOpen={showDeletePopup}
        setIsOpen={setShowDeletePopup}
        title="Delete Product"
        content={
          <div className="flex justify-start">
            Are you sure you want to delete this product?
          </div>
        }
        actions={
          <button
            className="bg-red-500 text-white py-2 px-5 rounded flex items-center"
            onClick={confirmDeleteProduct}
          >
            <span className="mr-2">Delete</span>
            {loading ? <Spinner /> : <BiTrash className="text-xl" />}
          </button>
        }
      />
    </div>
  );
};

export default ProductCard;
