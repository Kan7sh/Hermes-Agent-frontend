"use client";

import { useEffect, useState } from "react";

import {redirect} from "next/navigation";

export default function Page() {

    const [user]  = useState();
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
        const fetchUser = async()=>{

           try{
            
             const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`,{
                method:'GET',
                credentials:'include',
                headers:{
                    "Content-Type":"application/json"
                }
            });

            if(res.ok){
                const userData = await res.json();

                const authData = userData?.authData as {_id:string,name:string,email:string,image:string};
                localStorage.setItem("userData",JSON.stringify(authData));
                if(authData){
                  window.location.href = "/chat/threadId";
                }else{
                  window.location.href = "/login";
                }
                redirect("/chat/threadId");

            }else{
                console.error("Not authenticated");
            }
           }catch(error){
                console.log("Failed to fetch user",error);
           } finally{
            setLoading(false);
           }
        };
        fetchUser();
    },[]);




    if(!loading) return <div>Loading..</div>



  return (
    <>
      <div >
      </div>
    </>
  );
}

