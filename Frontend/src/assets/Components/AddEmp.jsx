import React, { useRef, useState, useEffect } from "react";
import "../CSS/AddEmp.css";

function AddEmployee() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [captured, setCaptured] = useState(false);
  const [photo, setPhoto] = useState(null);

  // Start webcam
  useEffect(() => {
    startCamera();
    return () => stopCamera(); // stop camera on unmount
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
  };

  // Capture photo from webcam
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, 320, 240);
    const image = canvas.toDataURL("image/png");
    setPhoto(image);
    setCaptured(true);
    stopCamera();
  };

  const retakePhoto = () => {
    setCaptured(false);
    setPhoto(null);
    startCamera();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Get form values
    const name = e.target[0].value;
    const salary = e.target[1].value;

    // Prepare payload
    const payload = {
      name,
      salary,
      faceImage: photo, // base64 string from canvas
    };

    try {
      const response = await fetch("http://localhost:5000/api/employees/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Employee added successfully!");
        // reset form
        e.target.reset();
        setPhoto(null);
        setCaptured(false);
      } else {
        alert("Error: " + data.message);
      }
    } catch (err) {
      console.error("Error sending data:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="tab-content">
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" placeholder="Enter Name" required />

        <label>Salary:</label>
        <input type="number" placeholder="Enter Salary" required />

        <label>Face Capture:</label>
        <div className="camera-wrapper">
          <div className="camera-container">
            {!captured ? (
              <video ref={videoRef} width="320" height="240" autoPlay />
            ) : (
              <img src={photo} alt="Captured face" width="320" height="240" />
            )}
            <canvas ref={canvasRef} width="320" height="240" hidden />
          </div>
          <div className="camera-buttons">
            {!captured ? (
              <button type="button" onClick={capturePhoto}>
                Capture
              </button>
            ) : (
              <button type="button" onClick={retakePhoto}>
                Retake
              </button>
            )}
          </div>
        </div>

        {captured && (
          <p style={{ color: "green" }}>Face captured successfully!</p>
        )}

        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
}

export default AddEmployee;
