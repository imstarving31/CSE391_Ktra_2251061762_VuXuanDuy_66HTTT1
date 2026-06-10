

function ProductRow({ stt, product }) {
    return (
        <tr>
            <td>{stt}</td>
            <td>{product.name}</td>
            <td>{product.category}</td>
            <td>{product.price.toLocaleString()}đ</td>
            <td>

                <span className={`badge rounded-pill ${product.status === "Còn hàng" ? "text-bg-success" : "text-bg-danger"}`}>{product.status}</span>
            </td>
        </tr>
    )
}

export default ProductRow