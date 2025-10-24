import { useState } from "react";


const Contact = () => {
  const [username, setusername] = useState("");
  const [email, setemail] = useState("");
  const [message, setmessage] = useState("");

  const handlesubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(username, email, message);
    try {
      const response = await fetch(`http://localhost:5010/auth/form/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: username,
          email: email,
          message: message
        })
      })
      if (response.ok) {
        const resdata = await response.json();
        console.log(resdata);
        alert("Contact is save successfully ")

        setusername("");
        setemail("");
        setmessage("");

      }

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <form onSubmit={(e) => handlesubmit(e)}>
        <div>
          <input value={username} onChange={(e) => setusername(e.target.value)} type="text" style={{ marginBottom: " 5px " }} placeholder="username"></input>
        </div>
        <div>
          <input value={email} onChange={(e) => setemail(e.target.value)} type="text" style={{ marginBottom: " 5px " }} placeholder="email"></input>
        </div>
        <div>
          <textarea value={message} onChange={(e) => setmessage(e.target.value)} placeholder="message"></textarea>
        </div>
        <button>Submit</button>
      </form>
    </>
  )
}
export default Contact;