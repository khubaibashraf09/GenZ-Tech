import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);
  return (
    <Link to={`/product/:${id}`} className="cursor-pointer">
      <div className="overflow-hidden">
        <img className="hover:scale-110 transition ease-in-out h-48 object-fill"src={image[0]}alt=""/>
        <p className="text-gray-700 pt-3 pb-1 text-sm">{name}</p>
        <p className="text-sm font-medium">{currency}{price}/-</p>
      </div>
    </Link>
  );
};

export default ProductItem;
