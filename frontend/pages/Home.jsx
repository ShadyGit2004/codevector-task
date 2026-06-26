
import { useCallback, useEffect, useState } from "react";
import axios from "../api/axios.config.jsx"
import ProductCard from "../components/ProductCard.jsx"

const Home = () => {
  // const categoryArr = ["Electronics", "Books","Clothing","Sports","Home"]
  const [products, setProducts] = useState([])
  const [nextCursor, setNextCursor] = useState({})
  // const [productCategory, setProductCategory] = useState("")
 
  const fetchProducts = useCallback(async function (limit = 20, cursorUpdatedAt="", cursorId="") {
    const {data} = await axios.get(`/products?limit=${limit}&cursorUpdatedAt=${cursorUpdatedAt}&cursorId=${cursorId}`)
    setNextCursor(data.nextCursor)
    setProducts((prev)=> [...prev, ...(data.products?.map((p)=>        
      <ProductCard key={p._id} name={p.name} price={p.price} category={p.category} />
    ))])   
   console.log("render 1")
  })

  // function handleCategory(value) {
  //   setProductCategory(value)
  //   console.log(value); 
  //  console.log("render 2")
  // fetchProducts()
  // }


  useEffect(() => {
   console.log("render 3")
  fetchProducts()
  }, [])  

  return (
    <div className="py-8 p-6">
      <h1 className="text-6xl mb-5">All Products</h1>
      {products ?
      (<div > 
        {/* <select onChange={(e)=>{handleCategory(e.target.value)}} className="cursor-pointer block border my-3 text-2xl text-white bg-gray-700">
        {categoryArr.map((c, idx)=>
          <option key={idx} value={c}>{c}</option>
        )}
        </select> */}
          {products.length && products.length + " Products"}
          <div className="flex flex-wrap gap-2">{products}</div>
          <button className = "cursor-pointer border border-gray-400 text-2xl px-4 py-2 reounded" onClick={()=>{fetchProducts(20, nextCursor.cursorUpdatedAt, nextCursor.cursorId)}}>Load produts</button>
        </div>
      ) : ("Loading...")}
    </div>
  )
}

export default Home
