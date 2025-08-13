import React, { useState, useContext, createContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import UseActions from '../hooks/UseActions';
import ContactCard from '../components/ContactCard';
import useGlobalReducer from '../hooks/useGlobalReducer';

export const Home = () => {
    const { store, dispatch, setSlugs } = useGlobalReducer();
    const { getContacts, createSlug } = UseActions();

    useEffect(() => {
        if (store.slug) {
            getContacts();
        }
    }, [store.slug]);

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="display-4">Contact List</h1>
                 </div>

            <div className="list-container">
                {store.contacts && store.contacts.length > 0 ? (
                    <ul className="list-unstyled">
                        {store.contacts.map((contact) => (
                            <li key={contact.id} >
                                <ContactCard 
                                    contact={contact} 
                                    setSlugs={setSlugs} 
                                />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="text-center py-5">
                        <h3>No contacts found</h3>
                        <p>Start by adding your first contact!</p>
                        {/* <Link to="/demo" className="btn btn-primary">
                            Add Contact
                        </Link> */}
                    </div>
                )}
            </div>
        </div>
    );
};

