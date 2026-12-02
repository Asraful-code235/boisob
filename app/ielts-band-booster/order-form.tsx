"use client";

import { useState } from "react";
import { bandBoosterPath } from "../site";
import { price, taka } from "./offer";

const defaultQuantity = "1";

export function OrderForm() {
  const [quantity, setQuantity] = useState(defaultQuantity);
  const count = Number(quantity);
  const total = Number.isSafeInteger(count * price) && count > 0 ? taka(count * price) : "—";

  return (
    <form
      className="order-form"
      name="band-booster-order"
      method="POST"
      action={`${bandBoosterPath}order-received/`}
      data-netlify="true"
      netlify-honeypot="bot-field"
    >
      <input type="hidden" name="form-name" value="band-booster-order" />
      <input type="hidden" name="product" value="IELTS Band Booster 7.5+" />
      <p hidden><label>Leave this blank <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>

      <div className="order-form-details">
        <h3>ডেলিভারির তথ্য</h3>
        <label>পূর্ণ নাম <input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>ফোন নম্বর <input name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={24} /></label>
        <label>সম্পূর্ণ ঠিকানা <textarea name="address" autoComplete="street-address" required maxLength={400} rows={3} /></label>
        <label>কুপন কোড (ঐচ্ছিক) <input name="coupon" maxLength={60} aria-describedby="coupon-note" /></label>
        <p id="coupon-note" className="order-note">কুপন থাকলে Boisob অর্ডার নিশ্চিত করার সময় তা যাচাই করবে।</p>
      </div>

      <div className="offer-checkout">
        <h3><span lang="en">IELTS Band Booster 7.5+</span></h3>
        <label className="order-quantity">পরিমাণ <input type="number" name="quantity" min={1} step={1} required value={quantity} onChange={(event) => setQuantity(event.target.value)} /></label>
        <dl className="contact-details">
          <div><dt>প্রতি প্যাকেজ</dt><dd>{taka(price)}</dd></div>
          <div><dt>ডেলিভারি</dt><dd>ফ্রি</dd></div>
          <div><dt>আনুমানিক মোট</dt><dd><output aria-live="polite">{total}</output></dd></div>
        </dl>
        <button type="submit" className="button">অর্ডার পাঠান</button>
        <p className="order-note">অর্ডার নিশ্চিত করতে Boisob ফোনে যোগাযোগ করবে। এখানে পেমেন্ট নেওয়া হয় না।</p>
        <p className="order-note">আপনার তথ্য এই অর্ডার ও ডেলিভারি সম্পন্ন করতে ব্যবহার করা হবে।</p>
      </div>
    </form>
  );
}
