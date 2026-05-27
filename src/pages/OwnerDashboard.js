import React, { useState, useContext } from "react";
import { addProduct } from "../services/api";
import { NotificationContext } from "../context/NotificationContext";
import "./OwnerDashboard.css";

function OwnerDashboard() {
    const { showNotification } = useContext(NotificationContext);
    const ownerId = localStorage.getItem("userId");
    const ownerName = localStorage.getItem("userName");

    const [formData, setFormData] = useState({
        title: "",
        size: "",
        conditionStatus: "",
        pricePerDay: "",
        description: "",
    });

    const [imageFile, setImageFile] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title || !formData.pricePerDay) {
            showNotification("Please fill required fields (Title, Price)", "error");
            return;
        }

        setIsSubmitting(true);
        try {
            const data = new FormData();
            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("pricePerDay", formData.pricePerDay);
            data.append("size", formData.size);
            data.append("conditionStatus", formData.conditionStatus);

            if (imageFile) {
                data.append("imageFile", imageFile);
            }

            await addProduct(ownerId, data);
            showNotification("Product added successfully! 🎉", "success");

            // Reset form
            setFormData({
                title: "",
                size: "",
                conditionStatus: "",
                pricePerDay: "",
                description: "",
            });
            setImageFile(null);
            // Reset file input
            document.getElementById("imageInput").value = "";

        } catch (error) {
            console.error("Add product failed", error);
            showNotification("Failed to add product", "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return React.createElement(
        "div",
        { className: "owner-dashboard-container" },

        // Welcome Section
        React.createElement(
            "div",
            { className: "owner-welcome" },
            React.createElement("h1", null, `Welcome, ${ownerName || "Owner"}!`),
            React.createElement("p", null, "Manage your rental inventory and grow your business")
        ),

        // Main Content
        React.createElement(
            "div",
            { className: "owner-content" },

            // Add Product Section
            React.createElement(
                "div",
                { className: "add-product-section" },

                React.createElement("h2", { className: "section-title" }, "Add Product for Rent"),
                React.createElement("p", { className: "section-subtitle" }, "List your fashion items and start earning"),

                React.createElement(
                    "form",
                    { className: "product-form", onSubmit: handleSubmit },

                    // Product Title
                    React.createElement("input", {
                        type: "text",
                        name: "title",
                        placeholder: "Product Title *",
                        className: "form-input",
                        value: formData.title,
                        onChange: handleChange,
                        required: true
                    }),

                    // Size
                    React.createElement("input", {
                        type: "text",
                        name: "size",
                        placeholder: "Size (e.g., S, M, L, XL)",
                        className: "form-input",
                        value: formData.size,
                        onChange: handleChange
                    }),

                    // Condition
                    React.createElement("input", {
                        type: "text",
                        name: "conditionStatus",
                        placeholder: "Condition (e.g., New, Like New, Good)",
                        className: "form-input",
                        value: formData.conditionStatus,
                        onChange: handleChange
                    }),

                    // Price per Day
                    React.createElement("input", {
                        type: "number",
                        name: "pricePerDay",
                        placeholder: "Price per Day (₹) *",
                        className: "form-input",
                        value: formData.pricePerDay,
                        onChange: handleChange,
                        required: true,
                        min: "0",
                        step: "0.01"
                    }),

                    // Description
                    React.createElement("textarea", {
                        name: "description",
                        placeholder: "Product Description",
                        className: "form-input textarea",
                        value: formData.description,
                        onChange: handleChange,
                        rows: 4
                    }),

                    // Image Upload
                    React.createElement(
                        "div",
                        { className: "file-input-wrapper" },
                        React.createElement("label", { htmlFor: "imageInput", className: "file-label" },
                            imageFile ? `📷 ${imageFile.name}` : "📷 Upload Product Image"
                        ),
                        React.createElement("input", {
                            type: "file",
                            id: "imageInput",
                            className: "file-input",
                            onChange: handleFileChange,
                            accept: "image/*"
                        })
                    ),

                    // Submit Button
                    React.createElement(
                        "button",
                        {
                            className: "submit-btn",
                            type: "submit",
                            disabled: isSubmitting
                        },
                        isSubmitting ? "Adding Product..." : "Add Product"
                    )
                )
            )
        )
    );
}

export default OwnerDashboard;
