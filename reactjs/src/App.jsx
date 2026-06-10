import { useState } from 'react'
import Header from './components/Header'
import ProductTable from './components/ProductTable'
import ProductForm from './components/ProductForm'
import { products as initialProducts } from './data/data.js'


function App() {
  const [products, setProducts] = useState(initialProducts);
  const categories = ["Điện thoại", "Máy tính bảng", "Phụ kiện", "Laptop", "Tai nghe"];
  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  }
  return (

    <div className='container py-4'>
      <Header />
      <div className="row g-4">
        <div className='col-md-4'>
          <ProductForm
            onAddProduct={handleAddProduct}
            categories={categories}
          />
        </div>
        <div className='col-md-8'>
          <ProductTable products={products} />
        </div>
      </div>
    </div>
  )
}

export default App
