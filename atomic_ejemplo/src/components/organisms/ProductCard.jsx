import { ProductInfo } from "../molecules/Productlnfo";
import { Button } from "../atoms/Button";

export function ProductCard ({ product }) {
    return (
        <div style={{border: "1px solid #ddd", padding: "16px"}}>
            <img 
            src={product.imagen}
            alt={product.title} 
            style={{while: "100%" }}
            />

            <ProductInfo
            title={product.title}
            price={product.price}
            />
            <Button>pagar</Button>
        </div>
    )
}

export default ProductCard