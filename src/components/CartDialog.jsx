import React from "react";
import { useCart } from "../context/CartContext";
import {
  MdDeleteForever,
  MdClose,
  MdShoppingCartCheckout,
} from "react-icons/md";
import { FaShoppingBag } from "react-icons/fa";

const CartDialog = ({ open, handleClose }) => {
  const { cart, handleRemoveFromCart } = useCart();

  const totalPrice = cart.reduce((total, item) => total + (item.price || 0), 0);
  const totalItems = cart.length;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
        onClick={handleClose}
      />

      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] flex flex-col animate-in fade-in-0 zoom-in-95 duration-300">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-full">
              <FaShoppingBag className="text-orange-600" size={20} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Shopping Cart
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <MdClose size={24} className="text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-hidden">
          {cart.length > 0 ? (
            <div className="max-h-96 overflow-y-auto">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-6 border-b border-gray-50 hover:bg-gray-25 transition-colors duration-200 group"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-16 w-16 object-contain rounded-lg border border-gray-100 bg-white p-2"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 mb-2">
                        Category: {item.category || "General"}
                      </p>
                      {item.price && (
                        <p className="font-bold text-orange-600 text-lg">
                          ${item.price.toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemoveFromCart(item.id)}
                    className="p-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-all duration-200 hover:scale-105 group-hover:shadow-md"
                    title="Remove from cart"
                  >
                    <MdDeleteForever size={20} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 px-6">
              <div className="p-4 bg-gray-100 rounded-full mb-4">
                <FaShoppingBag size={48} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Your cart is empty
              </h3>
              <p className="text-gray-500 text-center mb-6">
                Looks like you haven't added any items to your cart yet.
              </p>
              <button
                onClick={handleClose}
                className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors duration-200"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold text-gray-700">
                Total:
              </span>
              <span className="text-2xl font-bold text-orange-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleClose}
                className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-medium"
              >
                Continue Shopping
              </button>
              <button className="flex-1 py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all duration-200 font-medium flex items-center justify-center gap-2 hover:shadow-lg">
                <MdShoppingCartCheckout size={20} />
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDialog;
