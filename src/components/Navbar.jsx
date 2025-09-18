import { useCart } from "../context/CartContext";
import { useState } from "react";
import { MdHome } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import CartDialog from "./CartDialog";

const Navbar = () => {
  const { cart } = useCart();
  const [isCartDialogOpen, setIsCartDialogOpen] = useState(false);

  return (
    <>
      <nav className="max-w-6xl mx-auto fixed top-4 left-4 right-4 z-50">
        <div className="bg-white/90 backdrop-blur-md border border-gray-200/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-3xl font-bold tracking-tight cursor-pointer hover:scale-105 transition-transform duration-200">
                <span className="text-gray-800">Fake</span>
                <span className=" bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent">
                  Store
                </span>
              </h1>
            </div>

            {/* Navigation Items */}
            <div className="flex items-center gap-4">
              {/* Home Button */}
              <button className="group relative flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-200 transition-all duration-200 hover:shadow-md">
                <MdHome
                  className="text-gray-600 group-hover:text-orange-600 transition-colors duration-200"
                  size={20}
                />
                <span className="text-sm font-medium text-gray-700 group-hover:text-orange-700 hidden sm:block">
                  Home
                </span>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-400/0 to-orange-600/0 group-hover:from-orange-400/5 group-hover:to-orange-600/5 transition-all duration-200"></div>
              </button>

              {/* Cart Button */}
              <button
                className="group relative flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/25 hover:-translate-y-0.5"
                onClick={() => setIsCartDialogOpen(true)}
              >
                <div className="relative">
                  <FaShoppingCart
                    className="text-white transition-transform duration-200 group-hover:scale-110"
                    size={18}
                  />
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
                </div>
                <span className="text-sm font-medium hidden sm:block">
                  Cart
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      {isCartDialogOpen && (
        <CartDialog
          open={isCartDialogOpen}
          handleClose={() => setIsCartDialogOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
