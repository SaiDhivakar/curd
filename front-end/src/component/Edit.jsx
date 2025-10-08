// import React, { useEffect, useState } from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import axios from 'axios'
// import { toast } from 'react-toastify'

// const Edit = () => {

//     let [name , setName] = useState()
//     let [id , setId] = useState()
//     let [role , setRole] = useState()

//     let {userid} = useParams()
//     console.log(userid);

//     let navigate = useNavigate()
    
//     //read the data
     
//     useEffect(() => {
//         axios.get(`http://localhost:8080/users/${userid}`)
//         .then((res) => {
//             console.log(res);
//             let {data} = res
//             console.log(data);
//             setName(data.name)
//             setId(data.id)
//             setRole(data.role)
//         })
        
//     } , [])

//     //update the data

//     let updateDate = (e) => {
//         let payload = {name , id , role}
//         console.log(payload);
        
//        e.preventDefault()
//        axios.put(`http://localhost:8080/users/${userid},payload`)
//        .then(() => {
//         console.log("data updated");
//         toast.success("data updtaed successfully")
//         navigate("/")
//        })
//        .catch(() => {
//         console.log("error occured");
        
//        })
//     }


//   return (
//     <div>
//          <form action="">
//             name : <input type="text" name="" id="" value={name} onChange={(e) => {setName(e.target.value)}}  />
//             <br /><br />
//             id : <input type="tel" name="" id="" value={id} onChange={(e) => {setId(e.target.value)}} />
//             <br /><br />
//             role : <input type="text" name="" id="" value={role}  onChange={(e) => {setRole(e.target.value)}}/>
//             <br /><br />
//             <button onClick={updateDate}>edit</button>
//          </form>
//     </div>
//   )
// }

// export default Edit


import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Edit = () => {
    const [name, setName] = useState('');
    const [id, setId] = useState('');
    const [role, setRole] = useState('');

    const { userid } = useParams();
    const navigate = useNavigate();

    // Fetch data when component mounts
    useEffect(() => {
        axios.get(`http://localhost:8080/users/${userid}`)
            .then((res) => {
                const { data } = res;
                setName(data.name);
                setId(data.id);
                setRole(data.role);
            })
            .catch(() => {
                console.error("Error fetching data");
                toast.error("Failed to load user data");
            });
    }, [userid]);

    // Update data function
    const updateData = (e) => {
        e.preventDefault(); // Prevent page reload
        const payload = { name, id, role };
        axios.put(`http://localhost:8080/users/${userid}`, payload)
            .then(() => {
                toast.success("Data updated successfully");
                navigate('/');
            })
            .catch(() => {
                console.error("Error updating data");
                toast.error("Failed to update data");
            });
    };

    return (
        <div>
            <form onSubmit={updateData}>
                <label>
                    Name:
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </label>
                <br /><br />
                <label>
                    ID:
                    <input
                        type="tel"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        required
                    />
                </label>
                <br /><br />
                <label>
                    Role:
                    <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        required
                    />
                </label>
                <br /><br />
                <button type="submit">Edit</button>
            </form>
        </div>
    );
};

export default Edit;
