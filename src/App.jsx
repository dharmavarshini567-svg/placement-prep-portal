import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");

  const handleLogin = () => {
    const colleges = [
      "JAMAL MOHAMED COLLEGE",
      "HOLY CROSS COLLEGE",
      "KAVERI COLLEGE",
    ];

    if (colleges.includes(password.toUpperCase())) {
      setLoggedIn(true);
    } else {
      alert("Enter Valid College Name");
    }
  };

  // Aptitude Page
  if (loggedIn && page === "aptitude") {
    const questions = [
      ["25% of 200?", "50"],
      ["Average of 10,20,30?", "20"],
      ["15 × 5?", "75"],
      ["100 ÷ 4?", "25"],
      ["40% of 500?", "200"],
      ["Square of 12?", "144"],
      ["Cube of 3?", "27"],
      ["18 + 22?", "40"],
      ["90 - 45?", "45"],
      ["50% of 80?", "40"],
    ];

    return (
      <div className="min-h-screen bg-black text-white p-8">
        <h1 className="text-5xl font-bold text-cyan-400 text-center mb-6">
          Welcome, {name} 👋
        </h1>

        <h2 className="text-3xl font-bold mb-6">Aptitude Skills</h2>

        {questions.map((q, i) => (
          <div key={i} className="mb-4 bg-gray-900 p-4 rounded">
            <p>{i + 1}. {q[0]}</p>
            <p className="text-green-400">Answer: {q[1]}</p>
          </div>
        ))}

        <button
          onClick={() => setPage("dashboard")}
          className="bg-blue-600 px-4 py-2 rounded"
        >
          Back
        </button>
      </div>
    );
  }

  // Coding Page
  if (loggedIn && page === "coding") {
    return (
      <div className="min-h-screen bg-black text-white p-8">
        <h1 className="text-5xl font-bold text-cyan-400 text-center mb-6">
          Welcome, {name} 👋
        </h1>

        <h2 className="text-3xl font-bold mb-6">Coding Skills</h2>

        <div className="space-y-4">
          <div className="bg-gray-900 p-4 rounded">
            <p>1. Print Hello World</p>
            <pre>{`console.log("Hello World");`}</pre>
          </div>

          <div className="bg-gray-900 p-4 rounded">
            <p>2. Add Two Numbers</p>
            <pre>{`let a=10,b=20;\nconsole.log(a+b);`}</pre>
          </div>

          <div className="bg-gray-900 p-4 rounded">3. Even or Odd Number</div>
          <div className="bg-gray-900 p-4 rounded">4. Reverse String</div>
          <div className="bg-gray-900 p-4 rounded">5. Largest Number</div>
          <div className="bg-gray-900 p-4 rounded">6. Swap Numbers</div>
          <div className="bg-gray-900 p-4 rounded">7. Factorial Program</div>
          <div className="bg-gray-900 p-4 rounded">8. Prime Number</div>
          <div className="bg-gray-900 p-4 rounded">9. Fibonacci Series</div>
          <div className="bg-gray-900 p-4 rounded">10. Palindrome</div>
        </div>

        <button
          onClick={() => setPage("dashboard")}
          className="bg-blue-600 px-4 py-2 rounded mt-6"
        >
          Back
        </button>
      </div>
    );
  }

  // Interview Page
  if (loggedIn && page === "interview") {
    const questions = [
      "Tell me about yourself",
      "What are your strengths?",
      "What are your weaknesses?",
      "Why should we hire you?",
      "Why do you want this job?",
      "What are your goals?",
      "Explain teamwork",
      "How do you handle pressure?",
      "Describe a challenge",
      "Any questions for us?"
    ];

    return (
      <div className="min-h-screen bg-black text-white p-8">
        <h1 className="text-5xl font-bold text-cyan-400 text-center mb-6">
          Welcome, {name} 👋
        </h1>

        <h2 className="text-3xl font-bold mb-6">Interview Skills</h2>

        {questions.map((q, i) => (
          <div key={i} className="bg-gray-900 p-4 rounded mb-3">
            {i + 1}. {q}
          </div>
        ))}

        <button
          onClick={() => setPage("dashboard")}
          className="bg-blue-600 px-4 py-2 rounded mt-6"
        >
          Back
        </button>
      </div>
    );
  }

  // Resume Page
  if (loggedIn && page === "resume") {
    const topics = [
      "Personal Information",
      "Career Objective",
      "Education",
      "Technical Skills",
      "Soft Skills",
      "Projects",
      "Internship",
      "Certifications",
      "Achievements",
      "Declaration"
    ];

    return (
      <div className="min-h-screen bg-black text-white p-8">
        <h1 className="text-5xl font-bold text-cyan-400 text-center mb-6">
          Welcome, {name} 👋
        </h1>

        <h2 className="text-3xl font-bold mb-6">Resume Writing</h2>

        {topics.map((item, i) => (
          <div key={i} className="bg-gray-900 p-4 rounded mb-3">
            {i + 1}. {item}
          </div>
        ))}

        <button
          onClick={() => setPage("dashboard")}
          className="bg-blue-600 px-4 py-2 rounded mt-6"
        >
          Back
        </button>
      </div>
    );
  }

  // Dashboard
  if (loggedIn) {
    return (
      <div className="min-h-screen bg-black text-white p-8">

        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-cyan-400">
            Welcome, {name} 👋
          </h1>

          <p className="text-gray-400 mt-2 text-lg">
            Interview Preparation Portal
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div
            onClick={() => setPage("aptitude")}
            className="bg-gray-900 p-6 rounded-xl cursor-pointer hover:bg-gray-800"
          >
            <h2 className="text-2xl font-bold">Aptitude Skills</h2>
          </div>

          <div
            onClick={() => setPage("coding")}
            className="bg-gray-900 p-6 rounded-xl cursor-pointer hover:bg-gray-800"
          >
            <h2 className="text-2xl font-bold">Coding Skills</h2>
          </div>

          <div
            onClick={() => setPage("interview")}
            className="bg-gray-900 p-6 rounded-xl cursor-pointer hover:bg-gray-800"
          >
            <h2 className="text-2xl font-bold">Interview Skills</h2>
          </div>

          <div
            onClick={() => setPage("resume")}
            className="bg-gray-900 p-6 rounded-xl cursor-pointer hover:bg-gray-800"
          >
            <h2 className="text-2xl font-bold">Resume Writing</h2>
          </div>

        </div>

        <div className="bg-blue-900 mt-10 p-6 rounded-xl text-center">
          <h2 className="text-2xl font-bold">
            These skills help students get ready for interviews and future jobs.
          </h2>
        </div>
        <div className="mt-8 text-center">
  <h2 className="text-3xl font-bold text-green-400">
    🎉 Thank You for Using Interview Preparation Portal 🎉
  </h2>

  <p className="text-gray-300 mt-3 text-lg">
    We wish you success in your interviews, placements,
    and future career opportunities.
  </p>

  <p className="text-cyan-400 mt-2">
    Keep Learning • Keep Practicing • Keep Growing 🚀
  </p>
</div>
      </div>
    );
  }

  // Login Page
  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <div className="bg-gray-900 p-10 rounded-2xl w-96">

        <h1 className="text-white text-4xl font-bold text-center mb-8">
          LOGIN
        </h1>

        <label className="text-white block mb-2">Name</label>

        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 rounded mb-5 bg-gray-800 text-white"
        />

        <label className="text-white block mb-2">Password</label>

        <input
          type="password"
          placeholder="Enter College Name"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded mb-5 bg-gray-800 text-white"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default App;