import { useContext, useState } from "react";
import { Authcontext, type AuthContextType } from "./Context/AuthContext";


const Login = () => {
  const authctx = useContext(Authcontext);
  const { setToken } = authctx as AuthContextType;

  const [user, setuser] = useState({
    email: "",
    password: ""
  })



  const handleinput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let name = e.target.name;
    let value = e.target.value;
    setuser({
      ...user,
      [name]: value,
    })
  }



  const handlesubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("login submit", user);
    try {

      const response = await fetch(`http://localhost:5010/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify(user)
      })
      if (response.ok) {
        const resdata = await response.json();
        console.log("data", resdata);

        // Set value in context
        setToken(resdata.token);
        // alert("Login successfully");

        setuser({
          email: "",
          password: ""
        });

      } else {
        alert("Invalid Credential")
      }

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <form onSubmit={handlesubmit}>
        <div className='container'>
          <div>
            <input onChange={handleinput} value={user.email} className="email" type="text" placeholder='Email' name="email" autoComplete="username"></input>
          </div>
          <div>
            <input onChange={handleinput} value={user.password} style={{ marginTop: "6px ", marginBottom: "6px" }} type="password" placeholder='Password' name="password" autoComplete="current-password" />
          </div>
          <button className='button' style={{ marginLeft: "70px" }}>Login</button>
        </div>
      </form>
    </>

  )
}
export default Login;