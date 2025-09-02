import React, { useRef, useState, useEffect } from "react";
import * as faceapi from "face-api.js";

function Attendance() {
  const [empID, setEmpID] = useState("");
  const [captured, setCaptured] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [employeeFaceDescriptor, setEmployeeFaceDescriptor] = useState(null);
  const [status, setStatus] = useState("");

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Load Face API models
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL =
        "https://justadudewhohacks.github.io/face-api.js/models";
      try {
        setStatus("Loading face models...");
        await faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL);
        await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
        await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);
        setStatus("Models loaded ✅");
        startCamera();
      } catch (err) {
        console.error(err);
        setStatus("Error loading models ❌");
      }
    };

    loadModels();
    return () => stopCamera();
  }, []);

  // Start and stop camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
    } catch (err) {
      console.error("Camera error:", err);
      setStatus("Cannot access camera ❌");
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) stream.getTracks().forEach((track) => track.stop());
  };

  // Capture photo
  const capturePhoto = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, 320, 240);
    const imageData = canvasRef.current.toDataURL("image/png");
    setPhoto(imageData);
    setCaptured(true);
    stopCamera();
    setStatus("Photo captured 📸");
  };

  const retakePhoto = () => {
    setCaptured(false);
    setPhoto(null);
    startCamera();
    setStatus("Retake your photo 🔄");
  };

  // Load employee face descriptor
  const loadEmployeeFaceDescriptor = async () => {
    if (!empID) throw new Error("Enter Employee ID");

    setStatus("Fetching employee data...");
    const res = await fetch(`http://localhost:5000/api/employees/${empID}`);
    const data = await res.json();

    console.log(data);
    if (!data.faceImage) throw new Error("Employee face not found");

    const img = await faceapi.fetchImage(data.faceImage);
    const detection = await faceapi
      .detectSingleFace(img)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) throw new Error("Face not detectable in stored image");
    else console.log("Face detecyed");

    setEmployeeFaceDescriptor(detection.descriptor);
  };

  // Verify captured face
  const verifyFace = async () => {
    if (!photo) throw new Error("No photo captured");

    const capturedImg = await faceapi.fetchImage(photo);
    const detection = await faceapi
      .detectSingleFace(capturedImg)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) throw new Error("Face not detectable in captured photo");
    if (!employeeFaceDescriptor)
      throw new Error("Employee face descriptor missing");

    const distance = faceapi.euclideanDistance(
      detection.descriptor,
      employeeFaceDescriptor
    );

    return distance < 0.6; // Matching threshold
  };

  // Submit attendance
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Processing... ⏳");

    try {
      await loadEmployeeFaceDescriptor();
      const isMatch = await verifyFace();

      if (!isMatch) {
        setStatus("Face does not match ❌");
        return alert("Face does not match!");
      } else {
        console.log("Face Matched");
      }

      // Mark attendance via API
      const res = await fetch("http://localhost:5000/api/attendance/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employeeID: empID }),
      });

      const result = await res.json();
      console.log(result);
      setStatus(result.message || "Attendance marked ✅");
      alert(result.message || "Attendance marked ✅");
    } catch (err) {
      console.error("ghfgfghfgfghfgfghf", err);
      setStatus(err.message || "Error during attendance ❌");
      alert(err.message || "Error verifying face");
    }
  };

  return (
    <div className="attendance-container" style={{ textAlign: "center" }}>
      <h2>Employee Attendance</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Employee ID:</label>
          <input
            type="text"
            value={empID}
            onChange={(e) => setEmpID(e.target.value)}
            required
          />
        </div>

        <div style={{ margin: "20px 0" }}>
          {!captured ? (
            <video ref={videoRef} width="320" height="240" autoPlay />
          ) : (
            <img src={photo} alt="Captured" width="320" height="240" />
          )}
          <canvas ref={canvasRef} width="320" height="240" hidden />
        </div>

        <div style={{ marginBottom: "20px" }}>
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

        <button type="submit">Mark Attendance</button>
      </form>
      <p style={{ marginTop: "15px", fontWeight: "bold" }}>{status}</p>
    </div>
  );
}

export default Attendance;
