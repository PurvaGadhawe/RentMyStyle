// import "./ProductCard.css";

// function ProductCard({ product, onClick, onWishlist }) {
//   return (
//     <div className="product-card" onClick={onClick}>
      
//       {/* Wishlist */}
//       <div
//         className="wishlist-icon"
//         onClick={(e) => {
//           e.stopPropagation(); // 🔥 prevent card click
//           onWishlist(product.product_id);
//         }}
//       >
//         ❤
//       </div>

//       <img src={product.image} alt={product.title} />

//       <h3>{product.title}</h3>
//       <p>{product.brand}</p>
//       <span>₹{product.price_per_day}/day</span>

//       <button className="rent-btn">Rent Now</button>
//     </div>
//   );
// }

// export default ProductCard;


import "./ProductCard.css";

function ProductCard({ product, onClick, onWishlist, isWishlisted }) {
  return (
    <div className="product-card" onClick={onClick}>
      
      {/* Wishlist */}
      <div
        className={`wishlist-icon ${isWishlisted ? "active" : ""}`}
        onClick={(e) => {
          e.stopPropagation(); // 🔥 prevent card click
          onWishlist();
        }}
      >
        ❤
      </div>

      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>
      <p>{product.brand}</p>
      <span>₹{product.price_per_day}/day</span>

      <button
        className="rent-btn"
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        Rent Now
      </button>
    </div>
  );
}

export default ProductCard;
