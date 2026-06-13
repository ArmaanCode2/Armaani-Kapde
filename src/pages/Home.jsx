import { getProductById, getProducts } from "../data/products.js"
import {ProductCard}  from "../components/product-card.jsx"
import {Link} from 'react-router-dom'

export default function Home(){
    const products = getProducts();
    return (
        <>
            <div className="page">
                <div className="home-hero">
                    <h1>Welcome to Armaani Kapde</h1>
                    <p className="home-subtitile">Discover amazing products</p>
                </div>
                <div className="container">
                    <h2 className="page-title">Our Products</h2>
                    <div className="product-grid">
                        {products.map((product) =>(
                            <ProductCard product={product} key={product.id}/>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}