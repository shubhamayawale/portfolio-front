import { NavLink, Outlet,Navigate } from "react-router-dom";
import { HiMiniUsers } from "react-icons/hi2";
import { IoIosContacts } from "react-icons/io";
import { MdMiscellaneousServices } from "react-icons/md";
import { FaHome } from "react-icons/fa";
import { useAuth} from "../../store/auth";

  export const  AdminLayout =()  => {

    const { user,isLoading } = useAuth();  
    console.log("admin layout",user);

    if(isLoading){
      return <h1>Loading...</h1>;
    }
   if(!user.isAdmin){
    return <Navigate to="/"  />  
   }



    return (
    <>
    <header>
        <div className="container">
            <nav>
                <ul>
                <li> <NavLink to="/admin/users" > <HiMiniUsers />users</NavLink> </li>
                <li> <NavLink to="/admin/contacts"> <IoIosContacts />contacts</NavLink></li>
                <li>  <NavLink to="/Service"> <MdMiscellaneousServices />service</NavLink></li>

                <li> <NavLink to="/"><FaHome />
                Home</NavLink></li>
                
                </ul>
            </nav>
        </div>

    </header>
   <Outlet />
   </>
   
    );
  };
