// 1. Create a functional component that displays 'Hello, World!' on the screen.

import { useState } from "react";
import Trial from "./Trial";

// const Home = () => {
//     return (
//         <div>
//             <h1>Hello World</h1>
//         </div>
//      );
// }

// export default Home;

// ------------------------------

// 2. Write a React component that accepts a hardcoded name prop and displays 'Hello, {name}!'.

// const Home = () => {
//   return (
//     <div>
//       <Trial name="MCB" />
//     </div>
//   );
// };

// export default Home;

// ---------------------------------------------

// 3. Create a button that, when clicked, displays an alert saying 'Button clicked!'.

// const Home = () => {
//   return <div>
//     <button onClick={() => alert("Button clicked!")}>Click Me</button>
//   </div>;
// };

// export default Home;

// const Home = () => {
//     const handleAlert = () => {
//         alert("Button clicked!")
//     }
//   return <div>
//     <button onClick={handleAlert}>Click Me</button>
//   </div>;
// };

// export default Home;

// ------------------------------------------

// 4. Build a React component that renders a list of items from a hardcoded array.

// const Home = () => {
//   const items = ["Apple", "Banana", "Cherry"];

//   return (
//     <div>
//       <ul>
//         {items.map((item, index) => (
//           <li key={index}>{item}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Home;

// --------------------------------------------

// 5. Create a component that changes its text color to red when a button is clicked.

// const Home = () => {
//   const [color, setColor] = useState("black");

//   const handleClick = () => {
//     setColor("red");
//   };

//   return (
//     <div>
//       <p style={{ color }}>This text will change color</p>
//       <button onClick={handleClick}>Change Color</button>
//     </div>
//   );
// };

// export default Home;

// -------------------------------------------

// 6. Write a simple React component that shows the current date using JavaScript's Date object.
// Expected Output: Today's date is: YYYY-MM-DD (e.g., Today's date is: 2024-11-12)

// const Home = () => {
//   const today = new Date();
//   const formattedDate = `${today.getFullYear()}-${String(
//     today.getMonth() + 1
//   ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

//   return <div>Today's Date is: {formattedDate}</div>;
// };

// export default Home;

// 7. Build a counter component that increases the count by 1 every time a button is clicked.

// const Home = () => {
//   const [count, setCount] = useState(0);

//   const handleClick = () => {
//     setCount(count + 1);
//   };
//   return (
//     <div>
//       <p className="mb-4 mt-4 text-center">Count is: {count}</p>
//       <button
//         style={{ backgroundColor: "pink", borderRadius: "20%", padding: "4px" }}
//         onClick={handleClick}
//       >
//         Click Me To Increase Count
//       </button>
//     </div>
//   );
// };

// export default Home;

// 8. Create a React form with an input field and a submit button that logs the input value to the console.

const Home = () => {
  const [inputValue, setInputValue] = useState("React");

  const handleSubmit = () => {
    e.preventDefault();
    console.log(`Input value: ${inputValue}`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Home;
