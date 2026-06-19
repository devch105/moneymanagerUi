import { useEffect } from 'react';

import { useContext } from 'react';

import { AppContext } from '../context/AppContext';

import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS } from '../util/apiEndpoints';
import axiosConfig from '../util/axiosConfig';

const useUser = () => {
  
    const { user , setUser , clearUser} = useContext(AppContext);
    const navigate = useNavigate();


    useEffect(  () => {
        if(user){
            return;
        }

        let isMounted = true;

        const fetchUserInfo = async () => {
            try{
                const token = localStorage.getItem("token");
                const response = await axiosConfig.get(API_ENDPOINTS.USER_INFO);

                if(isMounted && response.data){
                    setUser(response.data);
                }
            }catch(err){
                console.error("Error in Fetching the user : "+err);
                if(isMounted){
                   // clearUser();
                   // navigate("/login");
                }
            }

        } 
        fetchUserInfo();

        return () => {
            isMounted=false;
        }
    }, [setUser, clearUser , navigate]);

}

export default useUser
