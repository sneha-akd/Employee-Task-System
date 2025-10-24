import { createContext, useEffect, useState, type ReactNode } from "react";

export type UserType = {
  username: string,
  email: string,
  phone: string,
  isAdmin: boolean
};
export type AuthContextType = {
  user: UserType | undefined;
  setToken: React.Dispatch<React.SetStateAction<string | undefined>>;
  token: string | undefined;

}

export const Authcontext = createContext<AuthContextType | undefined>(undefined);

const Authprovider = ({ children }: {
  children: ReactNode
}) => {

  const [user, setuser] = useState<UserType | undefined>();
  const [token, setToken] = useState<string | undefined>(localStorage.getItem("token") ?? undefined);



  const userAuthetication = async () => {

    try {
      const response = await fetch(`http://localhost:5010/auth/user`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      if (response.ok) {
        const data = await response.json();
        console.log(data.userData);
        setuser(data.userData);
      }

      // Using the then keyword
      /**
       * fetch(`http://localhost:5010/auth/user`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
       }).then((response) => {
          const data = await response.json();
          console.log(data.userData);
          setuser(data.userData);
        })
       */

      // tasklist []
      // userAuthetication() -> tasklist [userauthentication_code]
      // fetch() -> tasklist [userauthentication_code, fetch]
      // 
      // style 1, (uncommented code)
      // on fetch finish -> tasklist [userauthentication_code]
      // on userAuthetication() finish -> tasklist []

      // style 2: (commented code above)
      // first userAuthetication() finish -> tasklist [fetch]
      // on fetch finish -> tasklist [fetch_then]
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    // this function sets the user info
    if (token) {
      localStorage.setItem("token", token);
      userAuthetication();
    }
    else {
      localStorage.removeItem("token");
      setuser(undefined);
    }
  }, [token]);



  useEffect(() => {
    // initialize token from LocalStorage
    const stored_token = localStorage.getItem("token");
    console.log("Stored_toek", stored_token);
    if (stored_token) {
      setToken(stored_token);
    }
  }, []);



  return (
    <>
      <Authcontext.Provider value={{
        user,
        setToken,
        token
      }}>
        {children}
      </Authcontext.Provider>
    </>

  )
}

export default Authprovider;