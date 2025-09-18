import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

import { Stack, Pagination } from "@mui/material";

import { FaCartPlus } from "react-icons/fa";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;
  const { handleAddToCart } = useCart();

  const getAllProducts = async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    setProducts(data);
  };

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(products.length / productsPerPage);

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {/* Products grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentProducts.map((product) => (
          <div key={product.id} className="p-4 border rounded shadow">
            <img
              src={product.image}
              alt={product.title}
              className="h-32 object-contain mx-auto"
            />
            <h2 className="font-semibold mt-2">{product.title}</h2>
            <p className="text-indigo-600 font-bold">${product.price}</p>
            <div
              className="text-red-600 border border-red-300 bg-transparent flex items-center justify-center gap-2 cursor-pointer"
              onClick={() => handleAddToCart(product)}
            >
              <span>Add To Cart</span>
              <span>
                <FaCartPlus color="red" fontSize={20} />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <Stack spacing={2} alignItems="center" className="mt-6">
        <Pagination
          count={totalPages}
          page={currentPage}
          onChange={(e, value) => setCurrentPage(value)}
          color="primary"
          shape="rounded"
          size="large"
        />
      </Stack>
    </div>
  );
};

export default Products;
