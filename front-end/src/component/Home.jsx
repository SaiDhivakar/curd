// import React,{useEffect , useState} from 'react'
// import axios from "axios"

// const Home = () => {

//     let [user ,setUser] = useState([])


//     let fetchData =async () =>{
//         let data1 =await axios.get("http://localhost:8080/users")
//         console.log(data1);
//         let {data} =data1
//         console.log(data);
//         setUser(data)
//     }
//     useEffect (() =>{
//         fetchData()
//     } ,[])
//   return (
//     <div>
//             <button>Create New Users</button>
//         <table border={2}>
//             <thead>
//                 <tr>
//                     <th>name</th>
//                     <th>id</th>
//                     <th>role</th>
//                     <th>action</th>
//                 </tr>
//             </thead>
//             <tbody>
//                 {
//                     user.map((value,index)=>{
//                         return(
//                             <tr key={index}>
//                                 <td>{value.name}</td>
//                                 <td>{value.id}</td>
//                                 <td>{value.role}</td>
//                                 <button>Delete</button>
//                                 <button>Edit</button>
//                             </tr>
//                         )
//                     })
//                 }
//             </tbody>
//         </table>
//     </div>
//   )
// }

// export default Home

import React, { useEffect, useState } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom'

const Home = () => {

    let [user , setUser] = useState([])

    let fetchData = async () => {
          let data1 = await axios.get("http://localhost:8080/users")
          console.log(data1);
          let {data} = data1
          console.log(data);
          setUser(data)
   
    }

    useEffect(() => {
        fetchData()
    } , [])


    // code for delete

    let deleteData = (id) => {
         console.log(id);
        if(window.confirm("do you want delete the data"))
        {
              axios.delete(`http://localhost:8080/users/${id}`)
         .then(() => {
            console.log("data is deleted");
            window.location.reload()
         })
         .catch(() => {
            console.log("error occured");
            
         })
        }
    }

  return (
    <div>
        <button> <Link to="/create">Create New Users</Link> </button>
         {
            user.length && user ?   <table border="">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Id</th>
                    <th>Role</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    user.map((value , index) => {
                            return (
                                <tr key={index} >
                                    <td>{value.name}</td>
                                    <td>{value.id}</td>
                                    <td>{value.role}</td>
                                    <td>
                                        <button onClick={() => {deleteData(value.id)}} >Delete</button>
                                        <button><Link to={`/edit/${value.id}`}>Edit</Link></button>
                                    </td>
                                </tr>
                            )
                    })
                }
            </tbody>
        </table>   :  <h1>data not found ...!</h1>
         }
    </div>
  )
}

export default Home