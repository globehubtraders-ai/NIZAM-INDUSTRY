let otpVerified = false;

function sendOTP(){
alert("OTP Sent (Demo Mode)");
}

function verifyOTP(){
otpVerified = true;
alert("OTP Verified");
}

document.getElementById("orderForm").addEventListener("submit",function(e){
e.preventDefault();
if(!otpVerified){
alert("Please verify OTP first");
return;
}
alert("Order Submitted Successfully");
});