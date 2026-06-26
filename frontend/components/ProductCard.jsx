
const ProductCard = (props) => {    
  const {name, price, category} = props
  return (
     <div className="w-fit p-6 my-3 flex flex-col justify-center border border-slate-600">
            <h1>Name - {name}</h1>
            <span>Price - {price}&#8377;</span>
            <span>Category - {category}</span>
    </div>
  )
}

export default ProductCard
