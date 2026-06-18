import { useEffect, useState } from "react";
import { CustomSpin } from "./CustomSpin";

function Productss() {
  const [data, setdata] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((response) => {
        console.log(response.recipes);
        setdata(response.recipes);
      });
  }, []);

  return (
    <div syle={{ display: "flex", flexWrap: "wrap"}}>
      {data.length > 0 ? (
        <>
          {data.map((e) => (
            <img
              key={e.id}
              style={{ width: "245px" ,borderRadius:'50%'}}
              src={e.image}
              alt={e.name}
            />
            
          ))}
        </>
      ) : (
        <CustomSpin />
      )}
    </div>
  );
}

export default Productss;








// import { useEffect, useState } from "react"
// import { CustomSpin } from "./CustomSpin";

// function Productss(){
//     const[data,setdata]=useState([])
//     useEffect(()=>{
//         fetch('https://dummyjson.com/recipes')
// .then(res => res.json())
// .then((response)=>{
//     console.log(response.recipes)
//     setdata(response.recipes)
// });

//     },[])
//     return(
//     <>
//     {data.length>0?
//     <>{data.map(e=><img style={{width:'250px'}} src={e.image}/>)}</>
//     :<CustomSpin/>}
//     </>)
// }
// export default Productss;





// import { useEffect, useState } from "react";

// function Productss() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     fetch("https://dummyjson.com/recipes")
//       .then((res) => res.json())
//       .then((response) => {
//         const recipes = response.recipes.map((item) => ({
//           ...item,
//           count: 0,
//         }));

//         setData(recipes);
//       })
//       .catch((err) => console.log(err));
//   }, []);

//   const increment = (id) => {
//     setData(
//       data.map((item) =>
//         item.id === id
//           ? { ...item, count: item.count + 1 }
//           : item
//       )
//     );
//   };

//   const decrement = (id) => {
//     setData(
//       data.map((item) =>
//         item.id === id
//           ? {
//               ...item,
//               count: item.count > 0 ? item.count - 1 : 0,
//             }
//           : item
//       )
//     );
//   };

//   return (
//     <div>
//       <h1>Recipes</h1>

//       {data.length > 0 ? (
//         data.map((item) => (
//           <div
//             key={item.id}
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: "20px",
//               border: "1px solid gray",
//               margin: "10px",
//               padding: "10px",
//             }}
//           >
//             <img
//               src={item.image}
//               alt={item.name}
//               style={{
//                 width: "120px",
//                 height: "120px",
//               }}
//             />

//             <h3>{item.name}</h3>

//             <button
//               onClick={() => decrement(item.id)}
//               style={{
//                 backgroundColor: "red",
//                 color: "white",
//                 padding: "5px 10px",
//               }}
//             >
//               -
//             </button>

//             <h2>{item.count}</h2>

//             <button
//               onClick={() => increment(item.id)}
//               style={{
//                 backgroundColor: "green",
//                 color: "white",
//                 padding: "5px 10px",
//               }}
//             >
//               +
//             </button>
//           </div>
//         ))
//       ) : (
//         <h2>Loading...</h2>
//       )}
//     </div>
//   );
// }

// export default Productss;
