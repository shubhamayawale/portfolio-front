import { useEffect, useState } from "react";
import {useAuth}  from "../store/auth";
import { toast} from"react-toastify";
 

export const AdminContact = () =>{
    const [contactData,setContactData] = useState([])
    const { authorizationToken} = useAuth();

   const getContactsData  = async () => {
     try{
        const response = await fetch("http://localhost:5000/api/admin/contacts",
       {
        method: 'GET',
        headers:{
            Authorization: authorizationToken,
        },
       }
        );

        const data =  await response.json();
        console.log("contact data:",data);
      if(response.ok){
        setContactData(data); 
        console.log(contactData);
                      

      }

     }catch(Error){
        console.log(Error);
     }
   }


    //defining the function  to delete contact
    const deleteContactById = async (id) => {
        try {
           const  response = await fetch(`http://localhost:5000/api/admin/contacts/delete/${id}`, {
                method: 'DELETE',
                headers:{
                    Authorization: authorizationToken,
                }

        });
    if(response.ok){
      getContactsData ();
      toast.success("Contact Deleted Successfully");
    }
    
    }catch(error){
        console.log(error);
    }}



    useEffect ( () =>{ 
        getContactsData();
    },[]);
    return<>
  
    <h1>Admin Contact Data </h1>
<div className="container admin-users">
  {contactData.map((curContactData, index) =>{
    console.log(curContactData);
    
    const {username,email,message,_id} =curContactData;
    return(
      <div key={index}> 
      <p>Username: {username}</p>
      <p>Email: {email}</p>
      <p>Message: {message}</p>

      <button className="btn"onClick={() =>deleteContactById(_id) }>Delete</button>
      </div>
    );
  }

)}
</div>
  
    </>
    }
  