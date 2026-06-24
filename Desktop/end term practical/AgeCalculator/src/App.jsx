import React, { useState } from "react";

function App() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!dob) {
      alert("Please select your date of birth");
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;

      const daysInPrevMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate();

      days += daysInPrevMonth;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge({ years, months, days });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f4f4",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "350px",
        }}
      >
        <h1>Age Calculator</h1>

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            fontSize: "16px",
          }}
        />

        <button
          onClick={calculateAge}
          style={{
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Calculate Age
        </button>

        {age && (
          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              backgroundColor: "#e9f5ff",
              borderRadius: "8px",
            }}
          >
            <h3>Your Age</h3>
            <p>
              <strong>{age.years}</strong> Years{" "}
              <strong>{age.months}</strong> Months{" "}
              <strong>{age.days}</strong> Days
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;