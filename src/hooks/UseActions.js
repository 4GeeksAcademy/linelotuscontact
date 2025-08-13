// import useGlobalReducer from "./useGlobalReducer"; // gives acess to the store.js 

// const UseActions = () => {
//       //main purpose of this file is to define actions that can be used throughout the app

//     ///all functions must be within the scope of the UseActions

//     const {store, dispatch} = useGlobalReducer();

//     const getContacts = async () => {

//         const response = await fetch(`https://playground.4geeks.com/contact/agendas/${store.slug}/contacts`);

//         if(!response.ok) {
//             console.error('Network response was not ok');
//             return;
//         }
//         const data = await response.json();
//         dispatch({type:'setContacts',payload:data.contacts})
//             return data;
//     }
//     //this fetch can go to any page necessary. No need to repeat code
//     const createContact = async (contact) => {
//         const response = await fetch(`https://playground.4geeks.com/contact/agendas/${store.slug}/contacts`, {
//             method: 'POST',
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(contact)
//         });
//         if (!response.ok) {
//             console.error('Network response was invalid');
//             return;
//         }
//         const data = await response.json();
//         await getContacts();
//         return data;
//     }

//     const createSlug = async (name) => {
//         const response = await fetch(`https://playground.4geeks.com/contact/agendas/${name}`, {
//             method: 'POST',
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });
//         if (!response.ok){
//             console.error('Username invalid');
//         }
//         const data = await response.json();
//         dispatch({type:'setSlug', payload:data.slug})
//         await getContacts();
//         return data;
//     }

//     return {
//         getContacts, 
        
//         // Other actions can be added here
//         createContact,

//         createSlug,


//     };
// }


// export default UseActions;

import useGlobalReducer from "./useGlobalReducer";

const UseActions = () => {
    const { store, dispatch } = useGlobalReducer();

    const getContacts = async () => {
        try {
            const response = await fetch(`https://playground.4geeks.com/contact/agendas/${store.slug}/contacts`);
            
            if (!response.ok) {
                console.error('Network response was not ok');
                return;
            }
            
            const data = await response.json();
            dispatch({ type: 'setContacts', payload: data.contacts });
            return data;
        } catch (error) {
            console.error('Error fetching contacts:', error);
        }
    };

    const createContact = async (contact) => {
        try {
            const response = await fetch(`https://playground.4geeks.com/contact/agendas/${store.slug}/contacts`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contact)
            });
            
            if (!response.ok) {
                console.error('Network response was invalid');
                return;
            }
            
            const data = await response.json();
            await getContacts(); // Refresh the contacts list
            return data;
        } catch (error) {
            console.error('Error creating contact:', error);
        }
    };

    const updateContact = async (contactId, updatedContact) => {
        try {
            const response = await fetch(`https://playground.4geeks.com/contact/agendas/${store.slug}/contacts/${contactId}`, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedContact)
            });
            
            if (!response.ok) {
                console.error('Network response was invalid');
                return;
            }
            
            const data = await response.json();
            await getContacts(); // Refresh the contacts list
            return data;
        } catch (error) {
            console.error('Error updating contact:', error);
            throw error;
        }
    };

    const deleteContact = async (contactId) => {
        try {
            const response = await fetch(`https://playground.4geeks.com/contact/agendas/${store.slug}/contacts/${contactId}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                console.error('Network response was invalid');
                return;
            }
            
            await getContacts(); // Refresh the contacts list
            return true;
        } catch (error) {
            console.error('Error deleting contact:', error);
            throw error;
        }
    };

    const createSlug = async (name) => {
        try {
            const response = await fetch(`https://playground.4geeks.com/contact/agendas/${name}`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                }
            });
            
            if (!response.ok) {
                console.error('Username invalid');
                return;
            }
            
            const data = await response.json();
            dispatch({ type: 'setSlug', payload: data.slug });
            await getContacts();
            return data;
        } catch (error) {
            console.error('Error creating slug:', error);
        }
    };

    return {
        getContacts,
        createContact,
        updateContact,
        deleteContact,
        createSlug
    };
};

export default UseActions;