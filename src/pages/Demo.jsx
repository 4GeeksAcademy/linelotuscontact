// Import necessary components from react-router-dom and other parts of the application.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import UseActions from "../hooks/UseActions";
import useGlobalReducer from "../hooks/useGlobalReducer";  // Custom hook for accessing the global state.


export const Demo = () => {
  // Access the global state and dispatch function using the useGlobalReducer hook.
  const { store, dispatch } = useGlobalReducer()
  const { createContact } = UseActions();

  // useState as an object
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // FIXED: Logic error in validation (was ||, should be &&)
    if (!contact.name.trim() || !contact.email.trim()) {
      alert("Name and Email required!");
      return;
    }
    
    createContact(contact);

    // Reset form
    setContact({
      name: "",
      email: "",
      phone: "",
      address: ""
    });

    alert("Contact created successfully!");
  };

  // FIXED: Moved handleInput function to proper scope
  const handleInput = (field) => (e) => {
    setContact({...contact, [field]: e.target.value});
  };
  
  // FIXED: Only ONE return statement
  return (
    <div className="container">
      <h1 className="display-4">Add A New Contact</h1>
      
      {/* Create form */}
      <form onSubmit={handleSubmit} className="mt-4">
        <div className="row">
          <div className="col-md-6">
            {/* Name Field */}
            <div className="form-group mb-3">
              <label htmlFor="name" className="form-label">Name *</label>
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Enter full name"
                onChange={(e) => setContact({...contact, name: e.target.value})}
                value={contact.name}
                required
              />
            </div>

            {/* Email Field */}
            <div className="form-group mb-3">
              <label htmlFor="email" className="form-label">Email *</label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter email address"
                onChange={(e) => setContact({...contact, email: e.target.value})}
                value={contact.email}
                required
              />
            </div>
          </div>

          <div className="col-md-6">
            {/* Phone Field */}
            <div className="form-group mb-3">
              <label htmlFor="phone" className="form-label">Phone</label>
              <input
                type="tel"
                className="form-control"
                id="phone"
                placeholder="Enter phone number"
                onChange={(e) => setContact({...contact, phone: e.target.value})}
                value={contact.phone}
              />
            </div>

            {/* Address Field */}
            <div className="form-group mb-3">
              <label htmlFor="address" className="form-label">Address</label>
              <textarea
                className="form-control"
                id="address"
                rows="3"
                placeholder="Enter address"
                onChange={(e) => setContact({...contact, address: e.target.value})}
                value={contact.address}
              />
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="form-group mt-4">
          <button type="submit" className="btn btn-success me-2">
            Save Contact
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary me-2"
            onClick={() => setContact({name: "", email: "", phone: "", address: ""})}
          >
            Clear Form
          </button>
          
          <Link to="/">
            <button type="button" className="btn btn-primary">
              Back Home
            </button>
          </Link>
        </div>
      </form>

      {/* Debug: Show current form state */}
      {/* <div className="mt-5">
        <details>
          <summary>Form State Debug</summary>
          <pre className="bg-light p-3 mt-2">
            {JSON.stringify(contact, null, 2)}
          </pre>
        </details>
      </div> */}
    </div>
  );
};

export default Demo;

// export const Demo = () => {
//   // Access the global state and dispatch function using the useGlobalReducer hook.
//   const { store, dispatch } = useGlobalReducer()
//   const { createContact } = UseActions();

//   // usestates will be here. practice using uestate as an object

//   const [contact, setContact] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: ""
//   });


//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if(contact.name.trim() || !contact.email.trim()) {
//       alert("Name and Email required!");
//       return;
//   }
  
//   createContact(contact);

//   setContact({
//     name: "",
//     email: "",
//     phone: "",
//     address: ""
//   });

//   const handleInput = (field) => (e) => {
//     setContact({...contact, [field]: e.target.value});
//   };

//   return (
//   <input 
//     type="text"
//     onChange={handleInput} // Now it will work
//     value={contact.name} 
//   />
// );

  
//   // onChange={(e) => setContact({...contact, name: e.target.value})}
//   // value={contact.name}

//   return (
//     <div className="container">
//       <h1 className="display-4">Add A New Contact</h1>
//  {/* Create form */}
//       <form onSubmit={handleSubmit} className="mt-4">
//         <div className="row">
//           <div className="col-md-6">
//             {/* Name Field */}
//             <div className="form-group mb-3">
//               <label htmlFor="name" className="form-label">Name *</label>
//               <input
//                 type="text"
//                 className="form-control"
//                 id="name"
//                 placeholder="Enter full name"
//                 onChange={(e) => setContact({...contact, name: e.target.value})}
//                 value={contact.name}
//                 required
//               />
//             </div>

//             {/* Email Field */}
//             <div className="form-group mb-3">
//               <label htmlFor="email" className="form-label">Email *</label>
//               <input
//                 type="email"
//                 className="form-control"
//                 id="email"
//                 placeholder="Enter email address"
//                 onChange={(e) => setContact({...contact, email: e.target.value})}
//                 value={contact.email}
//                 required
//               />
//             </div>
//           </div>

//           <div className="col-md-6">
//             {/* Phone Field */}
//             <div className="form-group mb-3">
//               <label htmlFor="phone" className="form-label">Phone</label>
//               <input
//                 type="tel"
//                 className="form-control"
//                 id="phone"
//                 placeholder="Enter phone number"
//                 onChange={(e) => setContact({...contact, phone: e.target.value})}
//                 value={contact.phone}
//               />
//             </div>

//             {/* Address Field */}
//             <div className="form-group mb-3">
//               <label htmlFor="address" className="form-label">Address</label>
//               <textarea
//                 className="form-control"
//                 id="address"
//                 rows="3"
//                 placeholder="Enter address"
//                 onChange={(e) => setContact({...contact, address: e.target.value})}
//                 value={contact.address}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Form Actions */}
//         <div className="form-group mt-4">
//           <button type="submit" className="btn btn-success me-2">
//             Save Contact
//           </button>
          
//           <button 
//             type="button" 
//             className="btn btn-secondary me-2"
//             onClick={() => setContact({name: "", email: "", phone: "", address: ""})}
//           >
//             Clear Form
//           </button>
          
//           <Link to="/">
//             <button type="button" className="btn btn-primary">
//               Back Home
//             </button>
//           </Link>
//         </div>
//       </form>

//       {/* Debug: Show current form state */}
//       {/* <div className="mt-5">
//         <details>
//           <summary>Form State Debug</summary>
//           <pre className="bg-light p-3 mt-2">
//             {JSON.stringify(contact, null, 2)}
//           </pre>
//         </details>
//       </div> */}
//     </div>
//   );
// };
// };

// export default Demo;
