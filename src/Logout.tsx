import { useContext, useEffect } from "react";
import { Authcontext, type AuthContextType } from "./Context/AuthContext";
import { useNavigate } from "react-router-dom";

const Logout = () => {

  const authctx = useContext(Authcontext);
  const { setToken } = authctx as AuthContextType;
  const navigate = useNavigate();

  useEffect(() => {
    setToken(undefined);
    navigate("/");
  }, []);

  return (
    <>
    </>
  )
}
export default Logout;