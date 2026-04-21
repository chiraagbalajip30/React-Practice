import Trial1 from "./Trial1";
import { useState } from "react";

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

const Home1 = () => {
  const [color, setColor] = useState("black");

  const handleClick = () => {
    setColor("red");
  };

  const handleAllColors = () => {
    setColor((prevColor) => (prevColor === "black" ? "red" : "black"));
  };

  return (
    <div>
      <p style={{ color }}>This text will change color</p>
      <button
        className="border border-black bg-amber-200"
        onClick={handleClick}
      >
        Change Color
      </button>
    </div>
  );
};

export default Home1;
