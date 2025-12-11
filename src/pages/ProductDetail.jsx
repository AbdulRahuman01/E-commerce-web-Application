import React, {useState} from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import LoginRequiredModal from "../components/LoginRequiredModal";
import { useNavigate } from "react-router-dom";
import AddedToCartModal from "../components/AddedToCartModal";




const ProductDetail = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [showAddToCartModal, setShowAddToCartModal] = useState(false); // New state
// ... existing states (showLoginModal)

    const [showLoginModal, setShowLoginModal] = useState(false);
    const navigate = useNavigate();

    const openLoginModal = () => setShowLoginModal(true);
    const closeLoginModal = () => setShowLoginModal(false);

    const goToLogin = () => navigate("/login");

    const product = products.find((p) => p.id == id);
    const { addToCart } = useContext(CartContext);

    if (!product) return <h2 className="text-center mt-5">Product not found</h2>;

    // Similar products = same category but different id
    const similar = products.filter(
        (p) => p.category === product.category && p.id !== product.id
    );
    const handleAddToCart = () => {
        if (!user) {
            openLoginModal();
            return;
        }
        addToCart(product);
        setShowAddToCartModal(true); // Open the new modal!
    };
    const handleBuyNow = () => {
        if (!user) {
          openLoginModal();
          return;
        }
        navigate(`/checkout?buy=${product.id}`);
    };
    
    
      


    return (
        <div className="container my-5">

            {/* PRODUCT TOP SECTION */}
            <div className="row mb-5">

                {/* IMAGE LEFT */}
                <div className="col-md-6 text-center">
                    <img
                        src={product.img}
                        alt={product.title}
                        className="img-fluid rounded"
                        style={{ maxHeight: "400px", objectFit: "contain" }}
                    />
                </div>

                {/* DETAILS RIGHT */}
                <div className="col-md-6">
                    <h2 className="fw-bold">{product.title}</h2>

                    <p className="text-primary fw-bold fs-3 mt-3">₹ {product.price}</p>
                    <p className="text-muted">⭐ {product.rating}</p>

                    <p className="mt-4">{product.desc}</p>

                    <div className="d-flex gap-3 mt-4">
                        <button className="btn btn-warning flex-fill fw-bold" onClick={handleAddToCart}>
                            ADD TO CART
                        </button>
                        <button className="btn btn-primary flex-fill fw-bold" onClick={handleBuyNow}>
                            BUY NOW
                        </button>
                    </div>
                </div>
            </div>

            {/* SIMILAR PRODUCTS */}
            <h4 className="fw-bold mb-3">Similar Products</h4>

            <div className="row">
                {similar.length > 0 ? (
                    similar.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))
                ) : (
                    <p>No similar products found.</p>
                )}
            </div>
            <LoginRequiredModal 
  show={showLoginModal}
  close={closeLoginModal}
  goToLogin={goToLogin}
/>

<AddedToCartModal 
    show={showAddToCartModal}
    close={() => setShowAddToCartModal(false)}
    product={product} // Pass the product details
/>

        </div>
    );
};

export default ProductDetail;
