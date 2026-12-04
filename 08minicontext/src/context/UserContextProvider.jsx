import React from "react";
import UserContext from "./UserContext";

const UserContextPrvider = ({ children }) => {
    const [user, setUser] = React.useState(null)
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextPrvider;