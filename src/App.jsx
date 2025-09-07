import Assesment from "./components/Assesment";
import Card from "./components/Card";
import Counter from "./components/Counter";


const App = () => {

const users = [
  { id: 1, name: "Alice", age: 20 },
  { id: 2, name: "Bob", age: 25 },
  { id: 3, name: "Charlie", age: 30 },
  { id: 4, name: "Diana", age: 22 },
  { id: 5, name: "Ethan", age: 28 }
];


  return (
    <div>
      {/* <Card users = {users} color= 'red'/> */}
      <Assesment/>
      {/* <Counter/> */}
    </div>
  )
}

export default App
