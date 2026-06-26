
import { useEffect, useState } from "react";
import axios from "../api/axios.config.jsx"
import ProductCard from "../components/ProductCard.jsx"

const Home = () => {
  const categoryArr = ["Electronics", "Books","Clothing","Sports","Home"]
  const [products, setProducts] = useState([])
  const [nextCursor, setNextCursor] = useState({})
  const [productCategory, setProductCategory] = useState("")
 
  async function fetchProducts(limit = 20, type="", cursorUpdatedAt="", cursorId="") {
    console.log(limit , type, cursorUpdatedAt, cursorId)
    const {data} = await axios.get(`/products?limit=${limit}&category=${type}&cursorUpdatedAt=${cursorUpdatedAt}&cursorId=${cursorId}`)
    setNextCursor(data?.nextCursor)
    setProducts((prev)=> [...prev, ...data?.products?.map((p)=>        
      <ProductCard key={p._id} name={p.name} price={p.price} category={p.category} />
    )])   
  }

  function handleCategory(e) {
    const value = e.target.value  
    setProductCategory(value)
    setProducts([]);
    fetchProducts(20, value);
  }

  useEffect(() => {
    fetchProducts()
  }, [])  

  return (
    <div className="py-8 p-6">
      <h1 className="text-6xl mb-5">All Products</h1>
      {products ?
      (<div > 
        <select onChange={(e)=>{handleCategory(e)}} className="cursor-pointer block border my-3 text-2xl text-white bg-gray-700">
        {categoryArr.map((c, idx)=>
          <option key={idx} value={c}>{c}</option>
        )}
        </select>
          {(products.length > 0) && products.length + " Products"}
          <div className="flex flex-wrap gap-2">{products}</div>
          <button className = "cursor-pointer border border-gray-400 text-2xl px-4 py-2 reounded" onClick={()=>{fetchProducts(20, productCategory, nextCursor?.cursorUpdatedAt, nextCursor?.cursorId)}}>Load products</button>
        </div>
      ) : ("Loading...")}
    </div>
  )
}

export default Home
