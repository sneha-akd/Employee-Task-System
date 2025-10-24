import { useState } from "react";


const Register = () => {

  const [user, setuser] = useState({
    username: "",
    email: "",
    phone: "",
    password: ""
  });


  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let name = (e.target.name);
    let value = (e.target.value);

    setuser({
      ...user,
      [name]: value,

    })

  }

  const handlesubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Register submit called", user)
    try {
      const response = await fetch(`http://localhost:5010/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
      })
      if (response.ok) {
        const data = await response.json()
        console.log(data)
        alert("Registraion is successfully")
        setuser({
          username: "",
          email: "",
          phone: "",
          password: ""
        })
      }

    } catch (error) {
      console.log(error)
    }
  }


  return (
    <>
      <form onSubmit={handlesubmit}>
        <div >
          <input onChange={handleInput} value={user.username} type='text' style={{ marginBottom: " 5px " }} placeholder="username" name="username"></input>
        </div>
        <div>
          <input onChange={handleInput} value={user.email} type="text" style={{ marginBottom: " 5px " }} placeholder="email" name="email"></input>
        </div>
        <div>
          <input onChange={handleInput} value={user.phone} type="text" style={{ marginBottom: " 5px " }} placeholder="phone" name="phone"></input>
        </div>
        <div>
          <input onChange={handleInput} value={user.password} type="text" style={{ marginBottom: " 5px " }} placeholder="password" name="password"></input>
        </div>

        <button>Register Now</button>
      </form >
    </>
  )
}
export default Register;