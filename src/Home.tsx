import { useContext, useEffect, useState } from "react";
import { Authcontext, type AuthContextType } from "./Context/AuthContext";
import Project from "./Project";




export type WorkspaceType = {
  members(members: any): unknown;
  color: string,
  title: string,
  _id: string,
};

const Home = () => {
  const authcontext = useContext(Authcontext);
  const { token } = authcontext as AuthContextType;

  const [workspace, setWorkspace] = useState<WorkspaceType[]>([]);
  const [create_input_visiblilty, setCreateInputVisibiliy] = useState<boolean>(false);
  const [title, settitle] = useState("");
  const [selectedworkspace, setselectedworkspace] = useState<WorkspaceType | undefined>(
    localStorage.getItem("selectedworkspace")
      ? JSON.parse(localStorage.getItem("selectedworkspace") as string)
      : undefined);


  useEffect(() => {


    fetch('http://localhost:5010/workspace/', {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          return response.json().then((res) => {
            throw new Error(`Network response was not ok: ${res.message}`);
          });
        }
        return response.json();
      })
      .then((response) => {
        setWorkspace(response.workspace);
      })
      .catch(error => console.error('Fetch error:', error));
  }, [token]);

  const handlesubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:5010/workspace/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title
        })
      });

      if (res.ok) {
        const data = await res.json();
        addworkspace(data.workspace);
        settitle("");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleinput = (e: React.ChangeEvent<HTMLInputElement>) => {
    settitle(e.target.value);
  };

  const handleshow = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    setCreateInputVisibiliy(true);
  };

  const handlecancel = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    setCreateInputVisibiliy(false);
  };

  const addworkspace = (input: WorkspaceType) => {
    setWorkspace([...workspace, input]);
  };


  const handleWorkspaceSelect = (workspaceId: string) => {
    const selectworkspace = workspace.find((w) => w._id === workspaceId)
    if (selectworkspace) {
      setselectedworkspace(selectworkspace);
      localStorage.setItem("selectedworkspace", JSON.stringify(selectworkspace))
    }
  };


  return (
    <>
      <div className="flex">
        {/* Left panel - full height of the screen */}
        <aside className="w-3xs h-screen bg-gray-100 border-r border-gray-300 p-4">
          <h2 className="text-lg font-semibold mb-4">Left Panel (Full Height)</h2>
          <div>
            <h4 className="bg-gray-20 w-full flex justify-between relative">
              Workspace
              <button onClick={handleshow}>+</button>
              {create_input_visiblilty && (
                <div className="absolute bg-blue-50 mt-6 shadow-2xl p-2 border-blue-200 border-2 rounded-md">
                  <form onSubmit={handlesubmit}>
                    <input
                      className="mb-2 px-1 focus:border-blue-200"
                      type="text"
                      placeholder="workspace"
                      value={title}
                      onChange={handleinput}
                    />
                    <button type="submit" className="w-1/2">
                      Create
                    </button>
                    <button onClick={handlecancel} className="w-1/2">
                      Cancel
                    </button>
                  </form>
                </div>
              )}
            </h4>
            <div>
              {workspace?.map((item, index) => (
                <div
                  key={index}
                  className="flex my-1 cursor-pointer"
                  onClick={() => handleWorkspaceSelect(item._id)}
                >
                  <div
                    className={`size-6 rounded-md me-1`}
                    style={{
                      backgroundColor: item.color,
                    }}
                  ></div>
                  <p className="">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Right panel - starts below navbar */}
        <main className="w-1/2 p-4">
          <Project selectedworkspace={selectedworkspace} setselectedworkspace={setselectedworkspace} setWorkspaces={setWorkspace} />
        </main>
      </div>
    </>
  );
};

export default Home;