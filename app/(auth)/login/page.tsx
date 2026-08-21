"use client";

import Image from "next/image";

function LoginPage() {

    const handleGoogleLogin = ()=>{
        window.location.href= "https://localhost:5000/auth/google"; 
    }


  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-6">
            Login
          </h1>

          <button
            onClick={() => handleGoogleLogin()}
            className="flex gap-2 text-gray-600 items-center mb-10 cursor-pointer justify-center w-full"
          >
            <Image
              src="/icons/google.png"
              alt="Google"
              width={30}
              height={30}
            />
            Continue with Google
          </button>
        </div>
      </div>
    </>
  );
}

export default LoginPage;