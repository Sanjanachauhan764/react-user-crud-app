import "./UserCrud.css";
import { useState, useEffect } from "react";

function UserCrud(){

    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [users,setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
    });
    const [editIndex,setEditIndex] = useState(null);
    const [editName,setEditName] = useState("");
    const [editEmail,setEditEmail] = useState("");
    const [search,setSearch] = useState("");

    function addUser(){
        const newUser = {
            name:name,
            email:email
        };
        setUsers([...users,newUser]);
        setName("");
        setEmail("");
    }
    function editUser(index){
    setEditIndex(index);
    setEditName(users[index].name);
    setEditEmail(users[index].email);
    }
    function updateUser(){
    const updatedUsers = [...users];
    updatedUsers[editIndex] = {
        name: editName,
        email: editEmail
    };
    setUsers(updatedUsers);
    setEditIndex(null);
    }
    function deleteUser(index){
    const updatedUsers =
    users.filter((user,i) => i !== index);
    setUsers(updatedUsers);
    }
    useEffect(() => {
    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );
       }, [users]);

    return(
        <div className="container">
            <h1>User Management</h1>
            <input type="text" placeholder="Enter Name" value={name} onChange={(e)=>setName(e.target.value)}/><br/><br/>
            <input type="email" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
            <button onClick={addUser}>Add User</button><br/><br/>
            <input type="text" placeholder="Search User" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            <hr/>
            {
            users.length === 0 &&
            <p>No Users Found</p>
            }
            {
                users.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()))
                .map((user,index)=>(
                    <div key={index}  style={{border:"1px solid gray",padding:"10px",marginTop:"10px",borderRadius:"8px"}}>
                        {
                            editIndex === index ? (
                            <>
                            <input value={editName} onChange={(e)=>setEditName(e.target.value)}/><br/><br/>
                            <input value={editEmail} onChange={(e)=>setEditEmail(e.target.value)}/><br/><br/>
                            <button onClick={updateUser}>Update</button>
                            </>
                            ) :
                            (
                            <>
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                            <button onClick={() => editUser(index)}>Edit</button>
                            <button onClick={() => deleteUser(index)} style={{marginLeft:"10px",backgroundColor:"red",color:"white"}}>Delete</button>
                            </>
                            )
                        }
                    </div>
                ))
            }
        </div>
    )
}

export default UserCrud;