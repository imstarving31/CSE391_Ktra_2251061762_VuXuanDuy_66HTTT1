import ProductRow from "./ProductRow"

function ProductTable({ products }) {
    return (
        <div className="card shadow-sm h-100">
            <div className="card-body">
                <h5 className="card-title fw-bold">Danh sách sản phẩm</h5>
                <p className="text-muted small">Danh sách sản phẩm mẫu được hiển thị từ dữ liệu hệ thống</p>
                <table className="table table-hover align-middle ">
                    <thead>
                        <th>STT</th>
                        <th>TÊN SẢN PHẨM</th>
                        <th>DANH MỤC</th>
                        <th>GIÁ</th>
                        <th>TRẠNG THÁI</th>
                    </thead>
                    <tbody>
                        {
                            products.map((product, index) =>
                                <ProductRow key={product.id} product={product} stt={index + 1} />
                            )
                        }
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default ProductTable