
import { useContext } from "react";
import { Authcontext, type AuthContextType } from "./Context/AuthContext";


const About = () => {

  const abouxt = useContext(Authcontext);
  const { user } = abouxt as AuthContextType

  return (
    <>
      {user && <p> Hello {user.username}</p>}
    </>
  )
}
export default About;