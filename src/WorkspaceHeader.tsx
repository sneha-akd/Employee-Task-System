import { useContext, useEffect, useRef, useState } from "react";

import { BsFillPencilFill } from "react-icons/bs";
import { BsCheckLg } from "react-icons/bs";


import type { WorkspaceType } from "./Home";
import { Authcontext, type AuthContextType } from "./Context/AuthContext";
import AppModal from "./Components/AppModal";

type Props = {
  selectedworkspace: WorkspaceType | undefined;
  setselectedworkspace: React.Dispatch<React.SetStateAction<WorkspaceType | undefined>>;
  setWorkspaces: React.Dispatch<React.SetStateAction<WorkspaceType[]>>;
}

export type UserType = {
  "_id": string;
  username: string;
  email: string;
  phone: string;
};

const WorkspaceHeader = ({ selectedworkspace, setselectedworkspace, setWorkspaces }: Props) => {
  if (selectedworkspace === undefined) return <></>;

  // State Variables
  const gettoken = useContext(Authcontext);
  const { token } = gettoken as AuthContextType;

  const [selectedUsers, setSelectedUsers] = useState<UserType[]>([]); // selected members
  const [users, setusers] = useState<UserType[]>([]);
  const [showUserList, setShowUserList] = useState(false); // to toggle dropdown
  const userSelectorInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [title, setTitle] = useState("");
  const [color, setColor] = useState("");
  const [showeditpanel, setshoweditpanel] = useState(false);

  // Fetch function
  const getusers = async () => {

    try {
      const res = await fetch('http://localhost:5010/auth/users', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },

      });

      if (res.ok) {
        const userdata = await res.json();
        console.log("get me username", userdata.users);
        setusers(userdata.users);
        // setShowUserList(prev => !prev);

      }
    } catch (error) {
      console.log(error)
    }
  }

  const update_workspace = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, postbody: any, onPostSuccess: (data: WorkspaceType) => void) => {
    e.stopPropagation();
    try {
      const res = await fetch(`http://localhost:5010/workspace/${selectedworkspace._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(postbody)
      });

      if (res.ok) {
        const response = await res.json();
        console.log(response);
        onPostSuccess(response.workspace);
      }

    } catch (error) {
      console.log(error)
    }
  }

  // State Modifier methods

  const handleAddUser = (user: UserType) => {
    // Check if the user is already in the list
    if (!selectedUsers.some(u => u._id === user._id)) {
      setSelectedUsers([...selectedUsers, user]);
    }
    if (userSelectorInputRef.current) {
      userSelectorInputRef.current.value = "";
      userSelectorInputRef.current?.focus();
    }
  };
  const handleRemoveUser = (userId: string) => {
    setSelectedUsers(selectedUsers.filter(user => user._id !== userId));
  };

  const showFilteredUserList = (_e: React.FocusEvent<HTMLInputElement, Element> | React.ChangeEvent<HTMLInputElement>) => {
    setShowUserList(true)
  }


  const saveUsers = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    await update_workspace(e, { members: selectedUsers.map(user => user._id) }, (workspace) => {
      console.log("Updated Users on", workspace);
    });
  }

  const savetitle = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    update_workspace(e, { title }, (updatedWorkspace) => {
      setselectedworkspace((prev) => {
        console.log("setselectedworkspace", prev?._id, updatedWorkspace);
        return prev && prev._id === updatedWorkspace._id
          ? { ...prev, title: updatedWorkspace.title }
          : prev

      });

      setWorkspaces((prev) => {
        return prev.map((ws) => {
          if (ws._id === updatedWorkspace._id) {
            return { ...ws, title: updatedWorkspace.title };
          }
          return ws;
        });
      });
    })

  }

  const savecolor = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    update_workspace(e, { color }, (updatedWorkspace) => {
      console.log("Color changed", updatedWorkspace)
      setselectedworkspace((prev) => {
        console.log("setselectedworkspace", prev?._id, updatedWorkspace);
        return prev && prev._id === updatedWorkspace._id
          ? { ...prev, color: updatedWorkspace.color }
          : prev

      });

      setWorkspaces((prev) => {
        return prev.map((ws) => {
          if (ws._id === updatedWorkspace._id) {
            return { ...ws, color: updatedWorkspace.color };
          }
          return ws;
        });
      });
    });
  }

  const handleSpecialKeys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (userSelectorInputRef.current?.value.length === 0) {
        // handle backspace
        let newUsers = [...selectedUsers]
        newUsers.pop();
        setSelectedUsers(newUsers);
      }
    } else if (e.key === 'Escape') {
      userSelectorInputRef.current?.blur();
      setShowUserList(false);
    }
  }

  const handleModalClose = () => {
    setshoweditpanel(false);
  }

  // Use Effects

  useEffect(() => {
    if (selectedworkspace) {
      setTitle(selectedworkspace.title);
    }
  }, [selectedworkspace?.title]);

  useEffect(() => {
    if (selectedworkspace) {
      setColor(selectedworkspace.color);
    }
  }, [selectedworkspace?.color]);

  useEffect(() => {
    if (selectedworkspace) {
      setusers(selectedworkspace?.members);
    }
  }, [selectedworkspace?.members]);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowUserList(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  useEffect(() => {
    getusers()
  }, []);

  return <>
    {

      selectedworkspace ? (
        <div className="mb-4 flex gap-2 items-center" >
          <h5 className="text-xl font-bold" style={{ color: selectedworkspace.color }}>
            {selectedworkspace.title}
          </h5>
          <button onClick={() => setshoweditpanel((prev) => !prev)}>
            <BsFillPencilFill />
          </button>
          <div>
            <AppModal isOpen={showeditpanel} onClose={handleModalClose}>
              <div className="relative" ref={dropdownRef}>
                <div
                  className="border px-2 py-1 rounded-md w-full flex gap-1 items-center"
                >
                  <div
                    className="rounded-md w-full cursor-pointer flex flex-wrap gap-1 items-center"
                  >

                    {selectedUsers.map((user) => (
                      <div
                        key={user._id}
                        className="bg-blue-100 px-2 py-1 rounded flex items-center gap-1"
                      >
                        <span>{user.username}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveUser(user._id);
                          }}
                          className="text-red-500"
                        >
                          &times;
                        </button>
                      </div>
                    ))}


                    {/* <span className="text-gray-500">+ Add member</span> */}
                    <input type="text" onFocus={showFilteredUserList} className="border-none focus:outline-none flex-1 min-w-20" ref={userSelectorInputRef}
                      onKeyDownCapture={handleSpecialKeys}>
                    </input>
                  </div>
                  <button onClick={saveUsers}><BsCheckLg /></button>
                </div>
                <div>
                  <input className="border rounded-md" type="text" placeholder="title" value={title} onChange={(e) => setTitle(e.target.value)} >
                  </input>
                  <button onClick={savetitle}><BsCheckLg /></button>
                </div>

                <div>
                  <input className="border rounded-md" type="color" placeholder="color" value={color} onChange={(e) => setColor(e.target.value)}>
                  </input>
                  <button onClick={savecolor}><BsCheckLg /></button>

                </div>

                {showUserList && (
                  <div className="absolute top-full left-0 z-10 bg-white border shadow-md w-full max-h-dvh overflow-auto">
                    {users.map((user) => (
                      <div
                        key={user._id}
                        className="px-2 py-1 hover:bg-blue-100 cursor-pointer"
                        onClick={() => {
                          handleAddUser(user);
                        }}
                      >
                        {user.username}
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </AppModal >
          </div>
        </div >
      ) : (
        <p className="text-gray-500 mb-4">Select a workspace from the left panel.</p>
      )}
  </>;
};

export default WorkspaceHeader;

