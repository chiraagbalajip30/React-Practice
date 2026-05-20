import Trial1 from "./Trial1";
import React, { useEffect, useState } from "react";

// 1. Create a functional component that displays 'Hello, World!' on the screen.

// const Home1 = () => {
//   return (
//     <div>
//       <h1>Hello, World!</h1>
//     </div>
//   );
// };

// export default Home1;

// 2. Write a React component that accepts a hardcoded name prop and displays 'Hello, {name}!'.

// const Home1 = () => {
//     return (
//         <div>
//             <Trial1 name="John" />
//         </div>
//      );
// }

// export default Home1;

//3. Create a button that, when clicked, displays an alert saying 'Button clicked!'.

// const Home1 = () => {
//   const handleClick = () => {
//     alert("Button Clicked!");
//   };

//   return (
//     <div>
//       <button onClick={handleClick}>Click Me</button>
//     </div>
//   );
// };

// export default Home1;

// 4. Build a React component that renders a list of items from a hardcoded array.
// items = ['Apple', 'Banana', 'Cherry']

// const Home1 = () => {
//     const items = ['Apple', 'Banana', 'Cherry'];

//     return (
//         <ul>
//             {items.map((item, index) => (
//                 <li key={index}>{item}</li>
//             ))}
//         </ul>
//      );
// };

// export default Home1;

// 5. Create a component that changes its text color to red when a button is clicked.
// Expected Output - Clicking the button changes the text color to red.

// const Home1 = () => {
//   const [color, setColor] = useState("black");

//   const handleClick = () => {
//     setColor("red");
//   };

//   const handleAllColors = () => {
//     setColor((prevColor) => (prevColor === "black" ? "red" : "black"));
//   };

//   return (
//     <div>
//       <p style={{ color }}>This text will change color</p>
//       <button
//         className="border border-black bg-amber-200"
//         onClick={handleClick}
//       >
//         Change Color
//       </button>
//     </div>
//   );
// };

// export default Home1;

// 6. Write a simple React component that shows the current date using JavaScript's Date object.
// Expected Output - Today's date is: YYYY-MM-DD (e.g., Today's date is: 2024-11-12)

// const Home1 = () => {
//   const today = new Date();
//   const formattedDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

//   return <div>Today's date is: {formattedDate}</div>;
// };

// export default Home1;

// 7. Build a counter component that increases the count by 1 every time a button is clicked.

// const Home1 = () => {
//   const [count, setCount] = useState(0);

//   const handleIncrement = () => {
//     setCount(count + 1);
//   };

//   return (
//     <div>
//       <p>Count: {count}</p>
//       <button onClick={handleIncrement}>Increment</button>
//     </div>
//   );
// };

// export default Home1;

// 8. Create a React form with an input field and a submit button that logs the input value to the console.
// Input - Hardcoded initial input value: 'React'
// Output - Console log: Input value: React (when the form is submitted)

// const Home1 = () => {
//   const [inputValue, setInputValue] = useState("React");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(`Input value: ${inputValue}`);
//   };

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           value={inputValue}
//           onChange={(e) => setInputValue(e.target.value)}
//         />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default Home1;

// 9. Write a React component that toggles between 'ON' and 'OFF' when a button is clicked.

// const Home1 = () => {
//   const [isOn, setIsOn] = useState(false);

//   const handleToggle = () => {
//     setIsOn(!isOn);
//   };

//   return (
//     <div className="p-4">
//       <p>{isOn ? "ON" : "OFF"}</p>
//       <button
//         className="border-2 border-b-slate-700 p-2"
//         onClick={handleToggle}
//       >
//         Toggle
//       </button>
//     </div>
//   );
// };
// export default Home1;

// 10. Create a component that displays an image from a given hardcoded URL using props.

// const Home1 = () => {
//   const imageUrl = "https://via.placeholder.com/150";

//   return (
//     <div>
//       <Trial1 img={imageUrl} />
//     </div>
//   );
// };

// export default Home1;

// 11. Build a component that changes the background color of a <div> when hovered over.
// Expected Output - The <div> changes its background color to blue when hovered over.

// const Home1 = () => {
//   const [bgColor, setBgColor] = useState("white");

//   return (
//     <div
//       style={{ backgroundColor: bgColor, width: "200px", height: "100px" }}
//       onMouseEnter={() => setBgColor("blue")}
//       onMouseLeave={() => setBgColor("white")}
//     >
//       Hover over me!
//     </div>
//   );
// };

// export default Home1;

// 12. Write a React component that conditionally displays 'Logged In' or 'Logged Out' based on a hardcoded boolean state.
// Input - isLoggedIn = true
// Output - Logged In (if true) or Logged Out (if false).

// const Home1 = () => {
//   const isLoggedIn = true;

//   return <div>{isLoggedIn ? "Logged In" : "Logged Out"}</div>;
// };

// export default Home1;

// 13. Create a button that disables itself after being clicked once.
// Output - The button text changes to 'Clicked!' and the button becomes disabled.

// const Home1 = () => {
//   const [isDisabled, setIsDisabled] = useState(false);

//   return (
//     <div>
//       <button
//         disabled={isDisabled}
//         onClick={() => {
//           setIsDisabled(true);
//         }}
//       >
//         {isDisabled ? "Clicked!" : "Click Me"}
//       </button>
//     </div>
//   );
// };

// export default Home1;

// 14. Build a component that takes two hardcoded props, firstName and lastName, and displays the full name.

// const Home1 = () => {
//   return (
//     <div>
//       <Trial1 firstName="Mourya Chiraag" lastname="Balaji" />
//     </div>
//   );
// };

// export default Home1;

// 15. Write a React component that displays a greeting based on the current hour (e.g., 'Good Morning,' 'Good Afternoon').
// Output - Good Morning, Good Afternoon, or Good Evening based on the time of day.

// const Home1 = () => {
//   const hour = new Date().getHours();
//   let greeting;

//   if (hour < 12) {
//     greeting = "Good Morning";
//   } else if (hour < 18) {
//     greeting = "Good Afternoon";
//   } else {
//     greeting = "Good Evening";
//   }
//   return <div>{greeting}</div>;
// };

// export default Home1;

// ----------------------------------
// CHATGPT Interview Practice Questions

// 🔥 Counter with Increment / Decrement
//❓ Question - Create a counter with + and - buttons.

// const Home1 = () => {
//   const [count, setCount] = useState(0);

//   return (
//     <div className="p-6 bg-amber-500 text-center">
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>+</button>
//       <button onClick={(prev) => Math.max(0, prev - 1)}>-</button>
//     </div>
//   );
// };

// export default Home1;

// ---------------------------------
// Normal Website Questions Continued

// 16. 16. Create a component that renders a paragraph with a random color every time a button is clicked.

// Output - The paragraph text color changes to a random color when the button is clicked.

// const RandomColor = () => {
//   const [color, setColor] = useState("black");

//   const changeColor = () => {
//     const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
//     setColor(randomColor);
//   };

//   return (
//     <div>
//       <p style={{ color }}>This is random color text.</p>
//       <button onClick={changeColor}>Change Color</button>
//     </div>
//   );
// };

// export default RandomColor;

// 17. Build a simple React component that takes a hardcoded title prop and displays it in an <h1> tag.
// Input - title = 'Welcome to React'
// Output - Welcome to React

// const Home1 = () => {
//   return (
//     <div>
//       <Trial1 title="Welcome to React" />
//     </div>
//   );
// };

// export default Home1;

// 18. Write a component that renders a checkbox and displays 'Checked' or 'Unchecked' based on its state.

// Output - Unchecked (initially), changes to Checked when the checkbox is checked.

// const Home1 = () => {
//   const [isChecked, setIsChecked] = useState(false);

//   const handleChange = () => {
//     setIsChecked(!isChecked);
//   };

//   return (
//     <div>
//       <input type="checkbox" onChange={handleChange} />
//       <p>{isChecked ? "Checked" : "Unchecked"}</p>
//     </div>
//   );
// };

// export default Home1;

// 19. Create a React component that counts how many times a specific key (e.g., 'a') is pressed on the keyboard.

// Output - Key 'a' pressed: 0 (increases each time 'a' is pressed).

// const Home1 = () => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const handleKeyPress = (event) => {
//       if (event.key === "a" || "A") {
//         setCount((prevCount) => prevCount + 1);
//       }
//     };

//     window.addEventListener("keydown", handleKeyPress);

//     return () => {
//       window.removeEventListener("keydown", handleKeyPress);
//     };
//   }, []);

//   return (
//     <div>
//       <p>Key "a" pressed: {count}</p>
//     </div>
//   );
// };

// export default Home1;

// 20. Build a React component that shows or hides text when a button is clicked.

// Output - A button toggles the visibility of 'This is hidden text.'

const ToggleText = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide" : "Show"}
      </button>
      {isVisible && <p>This is hidden text.</p>}
    </div>
  );
};

export default ToggleText;
