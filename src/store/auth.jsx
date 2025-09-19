import { createContext, useContext, useState,useEffect } from "react";
export const AuthContext =  createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem
      ("token"));
    const [user, setUser] = useState("");
     const [isLoading,setIsLoading] =useState(true);
    const[services,setServices] = useState("");
    const authorizationToken = `Bearer ${token}`;

const storeTokenInLS =(serverToken) =>{
  setToken(serverToken);
  return localStorage.setItem("token", serverToken);
};


let isLoggedIn = !! token;
console.log("isLoggedIN", isLoggedIn);
const LogoutUser =() =>{
  setToken("");
  return localStorage.removeItem("token");
};

const userAuthentication = async () => {
  try {
    setIsLoading(true);
    const response = await fetch("http://localhost:5000/api/auth/user", {
      method: "GET",
      headers: {
        Authorization: authorizationToken,
      },
    });
    if (response.ok) {
      const data = await response.json();
      // our main goal is to get the user data 👇
      setUser(data.userData);
      setIsLoading(false);
    } else {
      console.error("error fetching user data");
      setIsLoading(false);

    }
  } catch (error) {
    console.log(error);
  }
};
  
    
const getServices =async () => {
  try {
    const response = await fetch("http://localhost:5000/api/data/service", {
      method: "GET",
      headers: {
        Authorization: authorizationToken,
      },
      
       
    });
    if (response.ok) {
      
      const services = await response.json();
      console.log();
      
      setServices(services.msg);
      
      
    }
    
    console.log(data.msg);
    
} catch (error) {
  console.log(`services fronted error: ${error}`);
}
};
                             

    
    useEffect(() => {
        getServices();
      userAuthentication();
    }, []);
  
    return (
      <AuthContext.Provider
        value={{ isLoggedIn, storeTokenInLS,LogoutUser , user,services,authorizationToken,isLoading }}
      >
        {children}
      </AuthContext.Provider>
    );
};  


export const useAuth = () => {
  const authContextValue = useContext(AuthContext);
  if (!authContextValue) {
    throw new Error("useAuth used outside of the Provider");
  }
  return authContextValue;
};