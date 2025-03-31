import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


export const AppContent = createContext();
 export const AppContextProvider = (props)=>{
    const navigate = useNavigate();

    const backendUrl =  import.meta.env.VITE_BACKEND_URL

    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [userData, setUserData] = useState(false)


    const getAuthState = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/api/auth/is-auth`, {
                withCredentials: true,
            });
    
            if (data.success) {
                setIsLoggedIn(true);
                getUserData();
                navigate('/dashboard')
            } else {
                setIsLoggedIn(false); // Ensure UI updates if user is not logged in
                navigate('/')
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsLoggedIn(false); // Just update state, don't show an error
                navigate('/')
            } else {
                toast.error(error.response?.data?.message || "Something went wrong.");
            }
        }
    };
    


    const getUserData = async ()=>{
        try {
        const {data} = await axios.get(`${backendUrl}/api/user/data`,{
            withCredentials: true

        }

        )
        data.success? setUserData(data.userData) : toast.error(data.message)
        } 
        catch (error) {
        toast.error(error.message)
        }
    } 

    useEffect(() =>{
        getAuthState();
        }, [])


    const value={
        backendUrl,
        isLoggedIn, setIsLoggedIn,
        userData, setUserData,
        getUserData, 
    }



    return(
        <AppContent.Provider value={value}>
            {props.children}
        </AppContent.Provider>
     )

 }
 

   