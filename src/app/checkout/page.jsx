"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { toast } from 'react-toastify';
import Button from '@/components/Button/Button';
import styles from './page.module.css';

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  
  const [deliveryMethod, setDeliveryMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', phone: '', email: '',
    country: '', city: '', address: '', zip: '',
    // Card details
    cardNumber: '', cardName: '', cardExpiry: '', cardCvv: '',
    // Mobile banking
    mobileBankingNumber: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const shippingCost = deliveryMethod === 'express' ? 30 : 0;
  const cartSubtotal = cartTotal;
  const grandTotal = cartSubtotal + shippingCost;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!agreeToTerms) {
      toast.error("Please agree to the terms and conditions.", { theme: "dark" });
      return;
    }
    if (cartItems.length === 0) {
      toast.error("Your cart is empty.", { theme: "dark" });
      return;
    }

    // Simulate order placement
    toast.success("🎉 Order placed successfully! Thank you for shopping.", { 
      autoClose: 5000,
      theme: "dark" 
    });
    
    clearCart();
    
    // In a real app, redirect to a success page here
  };

  return (
    <div className={styles.checkoutPage}>
      <div className="container">
        <h1 className={styles.checkoutHeader}>CHECKOUT</h1>

        <div className={styles.grid}>
          {/* LEFT COLUMN */}
          <div className={styles.leftCol}>
            
            {/* Information Section */}
            <section>
              <div className={styles.sectionTitle}>
                <h2>Information</h2>
                <span className={styles.loginLink}>Already have an account? <Link href="#">Log in</Link></span>
              </div>
              
              <h3 className={styles.subTitle}>Personal Information</h3>
              <div className={styles.formGrid}>
                <input type="text" name="firstName" placeholder="First name" className={styles.inputField} onChange={handleInputChange} />
                <input type="text" name="lastName" placeholder="Last name" className={styles.inputField} onChange={handleInputChange} />
                <input type="tel" name="phone" placeholder="Phone number" className={styles.inputField} onChange={handleInputChange} />
                <input type="email" name="email" placeholder="Email" className={styles.inputField} onChange={handleInputChange} />
              </div>

              <h3 className={styles.subTitle}>Shipping Information</h3>
              <div className={styles.formGrid}>
                <input type="text" name="country" placeholder="Country / Region" className={styles.inputField} onChange={handleInputChange} />
                <input type="text" name="city" placeholder="City" className={styles.inputField} onChange={handleInputChange} />
                <input type="text" name="address" placeholder="Address" className={styles.inputField} onChange={handleInputChange} />
                <input type="text" name="zip" placeholder="Zip / Postal code" className={styles.inputField} onChange={handleInputChange} />
              </div>
              
              <label className={styles.checkboxRow}>
                <input type="checkbox" />
                <span>Save for future purchases</span>
              </label>
            </section>

            {/* Delivery Section */}
            <section>
              <div className={styles.sectionTitle}>
                <h2>Delivery</h2>
              </div>
              <div className={styles.radioGroup}>
                <label className={styles.radioOption} onClick={() => setDeliveryMethod('standard')}>
                  <div className={styles.radioLabel}>
                    <input type="radio" checked={deliveryMethod === 'standard'} readOnly />
                    <span>
                      Standard Delivery
                      <span className={styles.deliveryTime}>Delivery within 5-7 days</span>
                    </span>
                  </div>
                  <span className={styles.radioPrice}>Free</span>
                </label>
                <label className={styles.radioOption} onClick={() => setDeliveryMethod('express')}>
                  <div className={styles.radioLabel}>
                    <input type="radio" checked={deliveryMethod === 'express'} readOnly />
                    <span>
                      Express Shipping
                      <span className={styles.deliveryTime}>Delivery within 1-3 days</span>
                    </span>
                  </div>
                  <span className={styles.radioPrice}>$30.00</span>
                </label>
              </div>
            </section>

            {/* Payment Section */}
            <section>
              <div className={styles.sectionTitle}>
                <h2>Payment</h2>
              </div>
              
              <div className={styles.radioGroup}>
                {/* Credit Card Option */}
                <div className={styles.radioOption} onClick={() => setPaymentMethod('card')}>
                  <div className={styles.radioLabel}>
                    <input type="radio" checked={paymentMethod === 'card'} readOnly />
                    <span>Credit card</span>
                  </div>
                  <div className={styles.paymentIcons}>
                    <span style={{color: '#1a1f71', fontWeight: 800, fontSize: '0.8rem', fontStyle: 'italic'}}>VISA</span>
                    <span style={{color: '#eb001b', fontWeight: 800, fontSize: '0.8rem', fontStyle: 'italic', marginLeft: '4px'}}>MC</span>
                  </div>
                </div>
                {paymentMethod === 'card' && (
                  <div className={styles.paymentDetails}>
                    <div className={styles.formGrid}>
                      <input type="text" name="cardNumber" placeholder="Card number" className={styles.inputField} onChange={handleInputChange} />
                      <input type="text" name="cardName" placeholder="Cardholder name" className={styles.inputField} onChange={handleInputChange} />
                      <input type="text" name="cardExpiry" placeholder="Expiration date (MM/YY)" className={styles.inputField} onChange={handleInputChange} />
                      <input type="text" name="cardCvv" placeholder="CVV" className={styles.inputField} onChange={handleInputChange} />
                    </div>
                  </div>
                )}

                {/* bKash Option */}
                <div className={styles.radioOption} onClick={() => setPaymentMethod('bkash')}>
                  <div className={styles.radioLabel}>
                    <input type="radio" checked={paymentMethod === 'bkash'} readOnly />
                    <span>bKash</span>
                  </div>
                </div>
                {paymentMethod === 'bkash' && (
                  <div className={styles.paymentDetails}>
                    <input type="tel" name="mobileBankingNumber" placeholder="Enter bKash Number" className={styles.inputField} onChange={handleInputChange} style={{width: '50%'}} />
                  </div>
                )}

                {/* Nagad Option */}
                <div className={styles.radioOption} onClick={() => setPaymentMethod('nagad')}>
                  <div className={styles.radioLabel}>
                    <input type="radio" checked={paymentMethod === 'nagad'} readOnly />
                    <span>Nagad</span>
                  </div>
                </div>
                {paymentMethod === 'nagad' && (
                  <div className={styles.paymentDetails}>
                    <input type="tel" name="mobileBankingNumber" placeholder="Enter Nagad Number" className={styles.inputField} onChange={handleInputChange} style={{width: '50%'}} />
                  </div>
                )}

                {/* Rocket Option */}
                <div className={styles.radioOption} onClick={() => setPaymentMethod('rocket')}>
                  <div className={styles.radioLabel}>
                    <input type="radio" checked={paymentMethod === 'rocket'} readOnly />
                    <span>Rocket</span>
                  </div>
                </div>
                {paymentMethod === 'rocket' && (
                  <div className={styles.paymentDetails}>
                    <input type="tel" name="mobileBankingNumber" placeholder="Enter Rocket Number" className={styles.inputField} onChange={handleInputChange} style={{width: '50%'}} />
                  </div>
                )}

                {/* COD Option */}
                <div className={styles.radioOption} onClick={() => setPaymentMethod('cod')}>
                  <div className={styles.radioLabel}>
                    <input type="radio" checked={paymentMethod === 'cod'} readOnly />
                    <span>Cash on Delivery</span>
                  </div>
                </div>
              </div>
              
              <label className={styles.checkboxRow} style={{marginTop: '2rem'}}>
                <input type="checkbox" checked={agreeToTerms} onChange={(e) => setAgreeToTerms(e.target.checked)} />
                <span>I agree to terms and conditions</span>
              </label>

              <button className={styles.payButton} onClick={handlePlaceOrder}>
                Pay and Place Order
              </button>
            </section>
            
          </div>

          {/* RIGHT COLUMN: Order Summary */}
          <div className={styles.rightCol}>
            <div className={styles.sectionTitle}>
              <h2>Shopping Bag ({cartItems.length})</h2>
            </div>
            
            {cartItems.length > 0 ? (
              <>
                <div className={styles.cartItemsList}>
                  {cartItems.map((item, index) => (
                    <div key={`${item.id}-${index}`} className={styles.cartItem}>
                      <div className={styles.itemImage}>
                        <img src={item.color?.image || '/images/landing/rider-small.png'} alt={item.name} />
                      </div>
                      <div className={styles.itemDetails}>
                        <div className={styles.itemHeader}>
                          <span className={styles.itemName}>{item.name} {item.kit ? item.kit.name.split('/')[0].trim() : ''}</span>
                          <span className={styles.itemPrice}>${(item.price * item.quantity).toLocaleString()}.00</span>
                        </div>
                        <div className={styles.itemMeta}>
                          {item.size && <span>Size: &nbsp;&nbsp;&nbsp;&nbsp;{item.size}</span>}
                          {item.color && <span>Color: &nbsp;&nbsp;&nbsp;{item.color.name}</span>}
                          <span>Quantity: {item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.promoGroup}>
                  <input type="text" placeholder="Promocode" className={styles.inputField} />
                  <button className={styles.applyBtn}>Apply</button>
                </div>

                <div className={styles.totals}>
                  <div className={styles.totalsRow}>
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? 'Free' : `$${shippingCost}.00`}</span>
                  </div>
                  <div className={styles.totalsRow}>
                    <span>Discount</span>
                    <span>$0.00</span>
                  </div>
                  <div className={`${styles.totalsRow} ${styles.grandTotal}`}>
                    <span>Total:</span>
                    <span>${grandTotal.toLocaleString()}.00</span>
                  </div>
                </div>
              </>
            ) : (
              <div className={styles.emptyCart}>
                <p>Your shopping bag is empty.</p>
                <Button href="/bikes" variant="outline" size="md">Continue Shopping</Button>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
