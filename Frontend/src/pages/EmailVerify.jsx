import React, { useContext, useState, useRef } from 'react';
import { assets } from "../assets/assets";
import Logo from "../components/logo";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppContent } from '../context/appContext';
import { toast } from 'react-toastify';
import Footer from '../components/Footer';

const EmailVerify = () => {
    axios.defaults.withCredentials = true;

    const { backendUrl } = useContext(AppContent);
    const navigate = useNavigate();
    const inputRefs = useRef([]);
    const [otp, setOtp] = useState(Array(6).fill(""));

    const handleInput = (e, index) => {
        let value = e.target.value;
        if (/^\d$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);
            if (index < 5) inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData('text').slice(0, 6).split('');
        if (pasteData.length === 6) {
            setOtp(pasteData);
            pasteData.forEach((char, index) => {
                if (inputRefs.current[index]) {
                    inputRefs.current[index].value = char;
                }
            });
        }
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        const otpString = otp.join("");

        if (otpString.length !== 6) {
            toast.error("Please enter a valid 6-digit OTP");
            return;
        }

        try {
            console.log("🔄 Sending OTP for verification:", otpString);

            const response = await axios.post(`${backendUrl}/password-reset/verify-otp`, { otp: otpString });

            console.log("✅ Response from backend:", response.data);
            
            setTimeout(() => navigate('/new-password'), 500);  // Delay navigation

        } catch (error) {
            console.error(" Error verifying OTP:", error.response?.data || error);
            toast.error(error.response?.data?.message || "Invalid OTP, please try again!");
        }
    };



    return (
        <div  className="overscroll-none ">
        <div className='bg-cyan-800  lg:px-[7vw] max-sm:px-[5vw] md:px-[7vw]'>
                 <Logo />
                 </div>
                 
                 
        
        
             <div className="bg-[url('/src/assets/login-background.jpeg')] pt-10  bg-cover bg-center shadow-[inset_0_4px_100px_rgba(0,0,0,0.9)]">
             {/* <img src={assets.login_background}  className="max-w-xl" alt="Logo" /> */}
             <div className="flex items-center  justify-center h-screen  ">
        
             <div className=" rounded-lg p-6 w-96 shadow-lg   text-cyan-100  bg-cyan-950 bg-opacity-70" >
        
              <div className="flex items-center justify-between h-16"> 
                <button onClick={() => navigate('/login')} className="me-2">
                  <img src={assets.arrow_back} alt="" className="w-6 h-6" />
                </button>
              
                {/* Center the text vertically */}
                <h2 className="text-3xl text-center font-bold mb-2 text-cyan-500">Reset Password OTP</h2>
              
                {/* Empty div for spacing */}
                <div className="w-6"></div> 
              </div>
                    <p className='text-sm text-center text-cyan-200 mb-6'>Enter the 6-digit code sent to your email</p>

                    <form onSubmit={onSubmitHandler}>
                        <div className='mb-4 flex justify-between items-center w-full'>
                            {Array(6).fill("").map((_, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    className='w-12 h-12 bg-cyan-950 text-white text-center text-xl rounded-md'
                                    ref={(el) => inputRefs.current[index] = el}
                                    value={otp[index]}
                                    onChange={(e) => handleInput(e, index)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    onPaste={handlePaste}
                                />
                            ))}
                        </div>
                        
                        <button type="submit" 
                            className="w-full bg-cyan-600 rounded-full text-white py-2 mb-4 hover:bg-cyan-700 transition duration-200">
                            Verify
                        </button>
                    </form>
                </div>
                </div>
            </div>
            <Footer/>
        </div>
    );
}

export default EmailVerify;
