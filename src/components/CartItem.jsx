import React from "react";

const CartItem = ({ item, onChangeQty, onRemove }) => {
  // Decrease qty but not below 1
  const handleDecrease = () => {
    if (item.qty > 1) onChangeQty(item.id, item.qty - 1);
  };

  // Always increase qty
  const handleIncrease = () => {
    onChangeQty(item.id, item.qty + 1);
  };

  // Handle direct input typing
  const handleInputChange = (e) => {
    let value = Number(e.target.value);
    if (isNaN(value) || value < 1) value = 1;
    onChangeQty(item.id, Math.floor(value));
  };

  return (
    <div className="cart-item" data-id={item.id}>
      <div className="item-image">
        <img src={item.image} alt={item.title} />
      </div>

      <div className="item-details">
        <h3>{item.title}</h3>
        <p className="item-price">₹{item.price.toFixed(2)}</p>

        <div className="quantity-control">
          <button onClick={handleDecrease} disabled={item.qty <= 1}>
            −
          </button>

          <input
            type="number"
            value={item.qty}
            min="1"
            onChange={handleInputChange}
          />

          <button onClick={handleIncrease}>+</button>
        </div>
      </div>

      <button className="remove-item" onClick={() => onRemove(item.id)}>
        ×
      </button>
    </div>
  );
};

export default CartItem;
