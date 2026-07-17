"use client";

import { useEffect, useRef } from 'react';
import { IoClose, IoTrashOutline, IoAdd, IoRemove } from 'react-icons/io5';
import { toast } from 'react-toastify';
import { useCart } from '@/context/CartContext';
import Button from '../Button/Button';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart
  } = useCart();

  const drawerRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };

    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const handleCheckout = () => {
    toast.success("🚀 Checkout Simulation Successful! Thank you for buying Santa Cruz.", {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    clearCart();
    setIsCartOpen(false);
  };

  const handleRemove = (item) => {
    removeFromCart(item.id, item.color.name, item.size, item.kit.name);
    toast.info(`Removed ${item.name} from cart`, {
      position: "bottom-right",
      autoClose: 2000,
      theme: "dark"
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`${styles.backdrop} ${isCartOpen ? styles.backdropOpen : ''}`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`${styles.drawer} ${isCartOpen ? styles.drawerOpen : ''}`}
        ref={drawerRef}
        aria-hidden={!isCartOpen}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>Your Cart</h2>
          <button
            className={styles.closeBtn}
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <IoClose size={24} />
          </button>
        </div>

        <div className={styles.body}>
          {cartItems.length === 0 ? (
            <div className={styles.emptyCart}>
              <p>Your cart is empty.</p>
              <Button
                variant="outline"
                size="md"
                onClick={() => setIsCartOpen(false)}
                className={styles.shopBtn}
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className={styles.itemsList}>
              {cartItems.map((item, idx) => (
                <div
                  key={`${item.id}-${item.color.name}-${item.size}-${item.kit.name}-${idx}`}
                  className={styles.cartItem}
                >
                  <div
                    className={styles.itemImgWrapper}
                    style={{ backgroundColor: item.color.hex }}
                  >
                    {/* Fallback box for bike image preview with color */}
                    <div className={styles.bikeColorIndicator}>
                      <span>{item.color.name[0]}</span>
                    </div>
                  </div>

                  <div className={styles.itemDetails}>
                    <div className={styles.itemHeader}>
                      <h4 className={styles.itemName}>{item.name}</h4>
                      <button
                        className={styles.removeBtn}
                        onClick={() => handleRemove(item)}
                        aria-label="Remove item"
                      >
                        <IoTrashOutline size={16} />
                      </button>
                    </div>

                    <p className={styles.itemMeta}>
                      Size: {item.size} | Color: {item.color.name}
                    </p>
                    <p className={styles.itemMeta}>
                      Kit: {item.kit.name}
                    </p>

                    <div className={styles.itemFooter}>
                      <div className={styles.quantityControl}>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.color.name,
                              item.size,
                              item.kit.name,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                        >
                          <IoRemove size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.color.name,
                              item.size,
                              item.kit.name,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                        >
                          <IoAdd size={14} />
                        </button>
                      </div>
                      <div className={styles.itemPrice}>
                        ${(item.price * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span className={styles.totalPrice}>
                ${cartTotal.toLocaleString()}
              </span>
            </div>
            <p className={styles.taxNote}>
              Taxes and shipping calculated at checkout.
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={handleCheckout}
              className={styles.checkoutBtn}
            >
              Proceed to Checkout
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
