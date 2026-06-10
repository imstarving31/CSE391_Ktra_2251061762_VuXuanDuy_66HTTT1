
import { useState } from 'react'

function ProductForm({ onAddProduct, categories }) { // nhớ thêm props

    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [status, setStatus] = useState("Còn hàng");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newProduct = {
            id: Date.now(),
            name: name,
            category: category,
            price: Number(price),
            status: status,
        };

        onAddProduct(newProduct);
        handleReset();
    }

    const handleReset = () => {
        setName("");
        setCategory("");
        setPrice("");
        setStatus("Còn hàng")
    }

    return (
        <div className='card shadow-sm h-100'>
            <div className='card-body'>
                <h5 className='card-title fw-bold'>Thêm sản phẩm mới</h5>
                <p className='text-muted small'>Nhập đầy đủ thông tin để thêm sản phẩm vào danh sách</p>
                <form onSubmit={handleSubmit} className='text-start'>
                    <div className='mb-3'>
                        <label htmlFor="" className='form-label'>Tên sản phẩm</label>
                        <input
                            type="text"
                            className='form-control'
                            placeholder='Nhập tên sản phẩm'
                            value={name}
                            onChange={(e) => setName(e.target.value)}

                        />
                    </div>

                    <div className='mb-3'>
                        <label htmlFor="" className='form-label'>Danh mục</label>
                        <select className='form-select'
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="">--Chọn danh mục--</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))

                            }

                        </select>
                    </div>

                    <div className='mb-3'>
                        <label htmlFor="" className='form-label'>Giá</label>
                        <input type="text"
                            className='form-control'
                            placeholder='Nhập giá'
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}

                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Trạng thái còn hàng</label>
                        <select
                            className="form-select"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Còn hàng">Còn hàng</option>
                            <option value="Hết hàng">Hết hàng</option>
                        </select>
                    </div>
                    <div className='d-flex gap-2'>
                        <button type='submit' className='btn btn-primary'>
                            Thêm sản phẩm
                        </button>
                        <button type='button' className='btn btn-outline-secondary' onClick={handleReset}>
                            Làm mới form
                        </button>
                    </div>
                </form>
            </div>

        </div>
    )
}

export default ProductForm