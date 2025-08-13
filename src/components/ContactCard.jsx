// import React from "react";

// const ContactCard = ({ contact }) => {
//     return (
//         <div className="contact-card mb-3 p-3 w-50 justify-content border rounded">
//             {/* <img src={contact.avatar || "default-avatar.png"} alt={contact.name} /> */}
//             {/* <img src=
//             "https://images.unsplash.com/photo-1754814506614-a779064e1603?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2Nnx8fGVufDB8fHx8fA%3D%3D"
//             width="150" height="200"></img> */}
//             <h3>{contact.name} </h3>
//             <p>Email: {contact.email} </p>
//             <p>Phone: {contact.phone} </p>
//             <p>Address: {contact.address} </p>
//         </div>
//     );
// };

// export default ContactCard;

import React, { useState } from 'react';
import UseActions from '../hooks/UseActions';

const ContactCard = ({ contact, setSlugs }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editContact, setEditContact] = useState({
        name: contact.name,
        email: contact.email,
        phone: contact.phone || '',
        address: contact.address || ''
    });

    const { updateContact, deleteContact } = UseActions();

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        
        if (!editContact.name.trim() || !editContact.email.trim()) {
            alert("Name and Email are required!");
            return;
        }

        try {
            await updateContact(contact.id, editContact);
            setIsEditing(false);
            alert("Contact updated successfully!");
        } catch (error) {
            console.error("Error updating contact:", error);
            alert("Error updating contact");
        }
    };

    const handleCancel = () => {
        setEditContact({
            name: contact.name,
            email: contact.email,
            phone: contact.phone || '',
            address: contact.address || ''
        });
        setIsEditing(false);
    };

    const handleDelete = async () => {
        if (window.confirm(`Are you sure you want to delete ${contact.name}?`)) {
            try {
                await deleteContact(contact.id);
                alert("Contact deleted successfully!");
            } catch (error) {
                console.error("Error deleting contact:", error);
                alert("Error deleting contact");
            }
        }
    };

    const handleInputChange = (field, value) => {
        setEditContact(prev => ({
            ...prev,
            [field]: value
        }));
    };

    if (isEditing) {
        return (
            <div className="card">
                <div className="card-body">
                    <form onSubmit={handleSave}>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <label className="form-label">Name *</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editContact.name}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Email *</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        value={editContact.email}
                                        onChange={(e) => handleInputChange('email', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <label className="form-label">Phone</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        value={editContact.phone}
                                        onChange={(e) => handleInputChange('phone', e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Address</label>
                                    <textarea
                                        className="form-control"
                                        rows="2"
                                        value={editContact.address}
                                        onChange={(e) => handleInputChange('address', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-success">
                                Save
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <div className="card-body">
                <div className="row align-items-center">
                    <div className="col-md-8">
                        <h5 className="card-title mb-1">{contact.name}</h5>
                        <div className="text-muted">
                            <div className="mb-1">
                                <i className="fas fa-envelope me-2"></i>
                                {contact.email}
                            </div>
                            {contact.phone && (
                                <div className="mb-1">
                                    <i className="fas fa-phone me-2"></i>
                                    {contact.phone}
                                </div>
                            )}
                            {contact.address && (
                                <div className="mb-1">
                                    <i className="fas fa-map-marker-alt me-2"></i>
                                    {contact.address}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="col-md-4 text-end">
                        <button
                            className="btn btn-outline-primary btn-sm me-2"
                            onClick={handleEdit}
                        >
                            <i className="fas fa-edit"></i> Edit
                        </button>
                        <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={handleDelete}
                        >
                            <i className="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactCard;