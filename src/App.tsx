import { Link, NavLink } from "react-router-dom"
import RoutingLayout from "./RoutingLayout"
import "./App.css"

const App = () => {
  return (
    <>
      <header>
        <nav>
          <NavLink to={"/"}>Home</NavLink>
          <NavLink to={"/about"} >About</NavLink>
          <NavLink to={"/contact"} >Contact</NavLink>
        </nav>
      </header>
      <RoutingLayout/>
    </>
  )
}

export default App