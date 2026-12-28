import { useState } from "react";

function CheckoutForm({ onOrder }) {
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [formError, setFormError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.address.trim()) {
      setFormError("Please enter your name and address.");
      return;
    }
    onOrder(form.name.trim());
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h2>Where should we send it?</h2>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        Email
        <input type="email" name="email" value={form.email} onChange={handleChange} required />
      </label>
      <label>
        Address
        <textarea name="address" rows="3" value={form.address} onChange={handleChange} required />
      </label>
      {formError && <p className="error">{formError}</p>}
      <button type="submit">Place order</button>
      <p>This is a student project. No payment is taken and nothing is sent.</p>
    </form>
  );
}

export default CheckoutForm;
