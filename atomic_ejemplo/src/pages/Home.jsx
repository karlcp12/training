import { ProductCard } from "../components/organisms/ProductCard";
import { products } from "../data/Products";

export function Home () {
    return (
        <div style={{ display: "flex", gap: "20px" }}>
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}

        </div>
    )
}

export default Home 