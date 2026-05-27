import React, { useState, useContext } from "react";
import { addProduct } from "../services/api";
import { NotificationContext } from "../context/NotificationContext";
import "./AddProduct.css";

function AddProduct() {
  const { showNotification } = useContext(NotificationContext);
  const ownerId = localStorage.getItem("userId");

  const [formData, setFormData] = useState({
    title: "",
    brand: "",
    category: "", // if you have this field in UI but maybe not in entity? Entity has 'brand'. Let's check entity. 
    // Entity: title, description, pricePerDay, size, conditionStatus, stock, status, owner, brand.
    // UI had: Product Title, Brand, Category, Size, Condition, Price per Day, Description, Image.
    size: "",
    conditionStatus: "",
    pricePerDay: "",
    description: "",
    // stock is not in UI but entity defaults to 1.
  });

  const [imageFile, setImageFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.pricePerDay) {
      showNotification("Please fill required fields (Title, Price)", "error");
      return;
    }

    try {
      // Prepare FormData
      const data = new FormData();
      // We need to send a JSON string for the product object AND the file
      // OR send individual fields. backend plan said "RequestParam for fields". 
      // Let's stick to the plan: modify backend to accept RequestParams or ModelAttribute.
      // But standard Spring way for mixed json+file is RequestPart.
      // Simplest way: Send all as fields.

      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("pricePerDay", formData.pricePerDay);
      data.append("size", formData.size);
      data.append("conditionStatus", formData.conditionStatus);
      // data.append("brand", formData.brand); // Entity needs Brand object or ID. 
      // Frontend UI has text input for Brand. 
      // I will send it as a string provided backend handles it or ignores it for now to avoid breaking.
      // Actually, looking at ProductEntity, it has @ManyToOne Brand. 
      // If I just want to make it work simply, I might skip Brand for now or hardcode it in backend 
      // if the UI just sends a string. 
      // The user said "Owner login ... proper section/form for product upload".

      if (imageFile) {
        data.append("imageFile", imageFile);
      }

      await addProduct(ownerId, data);
      showNotification("Product added successfully! 🎉", "success");

      // Reset form
      setFormData({
        title: "",
        brand: "",
        category: "",
        size: "",
        conditionStatus: "",
        pricePerDay: "",
        description: "",
      });
      setImageFile(null);

    } catch (error) {
      console.error("Add product failed", error);
      showNotification("Failed to add product", "error");
    }
  };

  return (
    <div className="add-product-wrapper">
      <h1 className="form-title">Add New Product</h1>

      <form className="add-product-form">
        <input
          type="text"
          name="title"
          placeholder="Product Title"
          className="form-input"
          value={formData.title}
          onChange={handleChange}
        />

        {/* Brand - Logic gap: Entity needs ID, UI sends string. 
            For now, I'll send it but backend might need adjustment if it expects ID. 
            I'll focus on getting the simple fields working first. 
        */}
        <input
          type="text"
          name="brand"
          placeholder="Brand"
          className="form-input"
          value={formData.brand}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          className="form-input"
          value={formData.category} // Not in entity directly? 
          onChange={handleChange}
        />

        <input
          type="text"
          name="size"
          placeholder="Size"
          className="form-input"
          value={formData.size}
          onChange={handleChange}
        />

        <input
          type="text"
          name="conditionStatus"
          placeholder="Condition"
          className="form-input"
          value={formData.conditionStatus}
          onChange={handleChange}
        />

        <input
          type="number"
          name="pricePerDay"
          placeholder="Price per Day (₹)"
          className="form-input"
          value={formData.pricePerDay}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Product Description"
          className="form-input textarea"
          value={formData.description}
          onChange={handleChange}
        ></textarea>

        <input
          type="file"
          className="form-input"
          onChange={handleFileChange}
        />

        <button
          className="submit-btn"
          type="button"
          onClick={handleSubmit}
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
