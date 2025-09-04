// // import React, { useEffect, useState } from "react";

// // const UserList = () => {
// //   const [user, setUser] = useState([]);

// //   useEffect(() => {
// //     fetch("https://jsonplaceholder.typicode.com/users")
// //       .then((res) => {
// //         if (!res.ok) {
// //           throw new Error("Network response was not ok");
// //         }
// //         return res.json();
// //       })
// //       .then((data) => {
// //         console.log(data);
// //         setUser(data);
// //       })
// //       .catch((err) => {
// //         console.log(err);
// //       });
// //   });
// //   return (
// //     <div>
// //       <h1>UserList</h1>
// //       <ul>
// //         <li>Women</li>
// //         <li>men</li>
// //       </ul>
// //     </div>
// //   );
// // };

// // export default UserList;

// import React, { useEffect, useState } from "react";

// const UserList = () => {
//   const [user, setUser] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error("Network response was not ok");
//         }
//         return res.json();
//       })
//       .then((data) => {
//         // console.log(data)
//         setUser(data);
//       })
//       .catch((err) => console.log(err));
//   },[]);
//   return (
//     <div className="">
//       <h1>UserList</h1>
//       <ul>
//         {
//         user.map((users)=>{
//         return(
//             <li key={users.id}>
//             {users.name}

//             <br />

//             {users.email}
//           </li>
//         )
//         })
//       }
//       </ul>
//     </div>
//   );
// };

// export default UserList;

import React, { useEffect, useState } from "react";

const UserList = () => {
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((data) => {
        setUser(data);
      })
      .catch((err) => console.log(err));
  });
  return (
    <>
      <div>
        <h1>UserList</h1>
        <ul>
          {user.map((users) => {
            return (
              <li key={users.id}>
                {users.name} - {users.email}
                
              </li>
            );
          }) }
        </ul>
      </div>
    </>
  );
};

export default UserList;
