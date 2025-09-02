import React, { useRef, useState, useEffect } from "react";

function UpdateEmployee() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [captured, setCaptured] = useState(false);

  // Start webcam
  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    }
    startCamera();
  }, []);

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, 320, 240);
    setCaptured(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const photoData = canvasRef.current.toDataURL("image/png");
    console.log("Captured face image:", photoData);
    alert("Employee updated!");
  };

  return (
    <div className="tab-content">
      <h2>Update Employee</h2>
      <form onSubmit={handleSubmit}>
        <label>Employee ID:</label>
        <input type="number" placeholder="Enter ID to update" required />

        <label>Name:</label>
        <input type="text" placeholder="Update Name" />

        <label>Salary Per Day:</label>
        <input type="number" placeholder="Update Salary" />

        <label>Face Capture:</label>
        <div className="camera-container">
          <video ref={videoRef} width="320" height="240" autoPlay />
          <canvas
            ref={canvasRef}
            width="320"
            height="240"
            style={{ display: "none" }}
          />
        </div>
        <button
          type="button"
          onClick={capturePhoto}
          style={{ marginBottom: "15px" }}
        >
          Capture Face
        </button>

        {captured && (
          <p style={{ color: "green" }}>Face captured successfully!</p>
        )}

        <button type="submit">Update Employee</button>
      </form>
    </div>
  );
}

export default UpdateEmployee;
