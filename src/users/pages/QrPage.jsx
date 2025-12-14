import React, { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useNavigate } from "react-router-dom";
import {loadStripe} from '@stripe/stripe-js';
function QrPage() {
  const [scanResult, setScanResult] = useState("");
  const navigate = useNavigate();
 useEffect(() => {
  setTimeout(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      fps: 5,
      qrbox: { width: 250, height: 250 },
    });

    // const success = (result) => {
    //   scanner.clear();
    //   setScanResult(result);
    //   navigate('/payment')
    // };
    const success = async (result) => {
  scanner.clear();
  setScanResult(result);

  try {
    // Load Stripe
    const stripe = await loadStripe(
      'pk_test_51Scf68EPgKHQmUex90yIz1v1yKyscBrJ3rBKw3kfqQG1F3yyNNSZ82kAOT55l4lp8NboSFUToN9S51DhoGtcSeEo00MK5AUqFh'
    );

 
    const updatedToken = token.replace(/"/g, "");
    const reqHeader = { Authorization: `Bearer ${updatedToken}` };

    // Send scanned QR result to backend
    const payresponse = await makePaymentAPI(result, reqHeader);

    console.log("Payment response:", payresponse);


    const checkoutUrl = payresponse?.data?.url;

    if (checkoutUrl) {
      // Redirect user to Stripe Checkout
      window.location.href = checkoutUrl;
      return; 
    }

    alert("Payment failed or no checkout URL received.");
  } catch (err) {
    console.error("Error processing payment:", err);
  }
};


    const error = (err) => console.warn(err);

    scanner.render(success, error);
  }, 200);
}, []);


  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>QR Code Scanner</h1>

      {scanResult ? (
        <h3>Result: {scanResult}</h3>
      ) : (
        <div id="reader" style={{ width: "300px", margin: "auto" }}></div>
      )}
    </div>
  );
}

export default QrPage;
