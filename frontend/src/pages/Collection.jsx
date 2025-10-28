import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ArrowDropDownOutlinedIcon from "@mui/icons-material/ArrowDropDownOutlined";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [priceRange, setPriceRange] = useState([]);
  const [sortType, setSortType] = useState('relevent');


  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  const togglePriceRange = (e) => {
    if (priceRange.includes(e.target.value)) {
      setPriceRange((prev) => prev.filter((range) => range !== e.target.value));
    } else {
      setPriceRange((prev) => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (category.length > 0) {
      productsCopy = productsCopy.filter((product) => category.includes(product.category));
    }

    if(showSearch &&  search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (priceRange.length > 0) {
      productsCopy = productsCopy.filter((product) =>
        priceRange.some((range) => {
          let [min, max] = range.split("-");
          min = Number(min);
          max = max === "above" ? Infinity : Number(max);
          return product.price >= min && product.price <= max;
        })
      );
    }

    setFilterProducts(productsCopy);
  };

  const sortProducts = () => {
    let fpcopy = filterProducts.slice();
    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpcopy.sort((a,b) => (a.price - b.price)))
        break;
        case 'high-low':
          setFilterProducts(fpcopy.sort((a,b) => (b.price - a.price)))
          break;
      default:
        applyFilter();
        break;
    }
  }

  useEffect(() => {
    applyFilter();
  }, [category, priceRange, products, search, showSearch]);

  useEffect(() => {
    sortProducts();
  },[sortType]);
  
  return (
    <div className="mb-10 flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t border-gray-200">
      {/* Filter Options */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl  flex items-center cursor-pointer gap-2"
        >
          FILTERS
          <div className={`sm:hidden ${showFilter ? "rotate-180" : ""}`}>
            <ArrowDropDownOutlinedIcon />
          </div>
        </p>
        {/* Caragory Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"Drones"}
                onChange={toggleCategory}
              />
              Drones
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"Mouse"}
                onChange={toggleCategory}
              />
              Mouse
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"Keyboards"}
                onChange={toggleCategory}
              />
              Keyboards
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"Cameras"}
                onChange={toggleCategory}
              />
              Cameras
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"PC Components"}
                onChange={toggleCategory}
              />
              PC Components
            </p>
          </div>
        </div>
        {/* Price Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 my-5 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">PRICE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"0-2000"}
                onChange={togglePriceRange}
              />
              0-2000
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"2000-4000"}
                onChange={togglePriceRange}
              />
              2000-4000
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"4000-10000"}
                onChange={togglePriceRange}
              />
              4000-10000
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"10000-50000"}
                onChange={togglePriceRange}
              />
              10000-50000
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                id=""
                value={"50000-above"}
                onChange={togglePriceRange}
              />
              50000 or above
            </p>
          </div>
        </div>
      </div>
      {/* Right Side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"ALL"} text2={"COLLECTIONS"} />
          {/* Product Sort */}
          <select onChange={(e) => setSortType(e.target.value)} className="border border-gray-300 text-sm px-2">
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>
        {/* Map Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6 ">
          {filterProducts.length > 0 ? (
            filterProducts.map((item, index) => (
              <ProductItem
                key={index}
                name={item.name}
                id={item._id}
                price={item.price}
                image={item.image}
              />
            ))
          ) : (
            <p className="text-gray-500 text-center col-span-full">No such product found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collection;
