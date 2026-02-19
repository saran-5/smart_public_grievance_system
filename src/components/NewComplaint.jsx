import React, { useState } from "react";

const NewComplaint = ({ onAddComplaint }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "Road",
    description: "",
    address: "",
    photo: null,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData({
          ...formData,
          photo: e.target.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.address) {
      alert("Please fill in all required fields");
      return;
    }

    const complaint = onAddComplaint(formData);
    setSubmitted(true);

    // Reset form
    setFormData({
      title: "",
      category: "Road",
      description: "",
      address: "",
      photo: null,
    });

    // Hide success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  if (submitted) {
    return (
      <div className="complaint-form">
        <div style={{ textAlign: "center", padding: "40px" }}>
          <i
            className="fas fa-check-circle"
            style={{ fontSize: "48px", color: "#27ae60", marginBottom: "20px" }}
          ></i>
          <h2 style={{ color: "#27ae60", marginBottom: "10px" }}>
            Complaint Submitted Successfully!
          </h2>
          <p>Your complaint has been received and will be processed shortly.</p>
          <p>You can track the status in the "Check Status" section.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="complaint-form">
      <h2 style={{ marginBottom: "30px" }}>Submit New Complaint</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Complaint Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Brief title of your complaint"
              required
            />
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="Road">Road Damage</option>
              <option value="Water">Water Supply</option>
              <option value="Electricity">Electricity</option>
              <option value="Sanitation">Sanitation</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Detailed description of the issue..."
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label>Location/Address *</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Exact location or address where the issue exists..."
            rows="2"
            required
          />
        </div>

        <div className="form-group">
          <label>Upload Photo (Optional)</label>
          <div className="photo-upload">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              style={{ display: "none" }}
              id="photo-upload"
            />
            <label htmlFor="photo-upload" style={{ cursor: "pointer" }}>
              <i
                className="fas fa-camera"
                style={{ fontSize: "24px", marginBottom: "10px" }}
              ></i>
              <div>Click to upload photo evidence</div>
              <small style={{ color: "#7f8c8d" }}>
                Supports JPG, PNG (Max 5MB)
              </small>
            </label>
            {formData.photo && (
              <img
                src={formData.photo}
                alt="Preview"
                className="photo-preview"
              />
            )}
          </div>
        </div>

        <button type="submit" className="btn btn-success">
          <i className="fas fa-paper-plane"></i> Submit Complaint
        </button>
      </form>
    </div>
  );
};

export default NewComplaint;
