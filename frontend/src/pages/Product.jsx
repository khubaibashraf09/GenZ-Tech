import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useParams } from "react-router-dom";
import StarRateSharpIcon from '@mui/icons-material/StarRateSharp';
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  let { productId } = useParams();
  let id = productId.slice(1);
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === id) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className="border-t-2 border-gray-300 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* -----------Product Data------------ */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* Product Images */}
        <div className="flex-1 flex flex-col-reverse sm:flex-row gap-3">
          {/* Thumbnails */}
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-auto sm:h-[400px] gap-2 sm:gap-4 sm:w-[18.7%] w-full">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-20 sm:w-full h-auto cursor-pointer transition"
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="w-full sm:w-[80%]">
            <img
              src={image}
              alt="Selected Product"
              className="w-full h-auto"
            />
          </div>
        </div>
        {/* -------------- Product-Info ------------ */}
      <div className="flex-1">
        <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>
        <div className="flex items-center gap-1 mt-2">
          <StarRateSharpIcon className="text-orange-700"/>
          <StarRateSharpIcon className="text-[#CD500C]"/>
          <StarRateSharpIcon className="text-[#ff9529]"/>
          <StarRateSharpIcon className="text-[#ff9529]"/>
          <StarRateSharpIcon className="text-gray-300"/>
          <p className="pl-2">(134)</p> 
        </div>
        <p className="mt-5 text-xl font-medium">{currency} {productData.price}/-</p>
        <p className="my-5 text-gray-500 md:w-4/5">{productData.description}</p>
        <button onClick={() => addToCart(productData._id)} className="bg-black text-white px-8 py-3 text-sm active:bg-gray-500 cursor-pointer">Add to Cart</button>
        <hr className="mt-8 sm:w4/5 text-gray-200"/>
        <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original Product.</p>
            <p> Cash On Delivery is available.</p>
            <p>Easy return and exchange policy within 7 days</p>
        </div>
      </div>
      </div>
      {/* ---------Description & Review Section */}
      <div className="mt-20">
        <div className="flex ">
          <b className="border border-gray-300  px-5 py-3 text-sm">Description</b>
          <p className="border border-gray-300 px-5 py-3 text-sm">Reviews(122)</p>
        </div>
        <div className="border border-gray-300 flex flex-col gap-4 px-6 py-6 text-sm text-gray-500">
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Inventore adipisci eveniet ipsam perspiciatis dolore quasi, vel tenetur, doloremque cupiditate rem nihil ipsa ratione, delectus voluptate voluptates. Nihil ab cum adipisci! </p>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Blanditiis ab neque ex alias ducimus magni architecto rerum quaerat aliquam dolorem voluptas consequatur, veniam perspiciatis omnis libero molestias reprehenderit dignissimos assumenda?</p>
        </div>
      </div>

      {/* -----------Display Related Products------------- */}
      <RelatedProducts category={productData.category}/>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
