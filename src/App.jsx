import Card from "./Card.jsx"
import Button from "./Button.jsx";
import Student from "./Student.jsx";
import UserGreeting from "./UserGreeting.jsx";
import List from "./List.jsx";

function App() {
    // const fruits = [
    //     {id : 1, name:"apple", calories:95},
    //     {id : 2, name :"orange", calories: 45}, 
    //     {id : 3, name: "banana", calories: 105}, 
    //     {id : 4, name : "cocunut", calories: 159}, 
    //     {id : 5, name: "pineapple", calories: 37}
    // ];

    // const vegetables = [
    //     {id : 6, name:"Pepper", calories:110},
    //     {id : 7, name :"Carrot", calories:15}, 
    //     {id : 8, name: "Tomato", calories: 25}, 
    //     {id : 9, name : "Lettuce", calories: 63}, 
    //     {id : 10, name: "Onion", calories: 50}
    // ];

  return(
    <>
      {/* Conditional rendering */}
      {/* {fruits.length > 0 ? <List items={fruits} category="Fruits" /> : null}

      <List items={vegetables} category="Vegetables" />  */}

      <Button/>

    </>
  );
}

export default App
