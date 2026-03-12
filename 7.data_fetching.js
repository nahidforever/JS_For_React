// const fetchUsers = () => {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then((res) => res.json())
//     .then((data) => {
//       // console.log(data);
//       throw new Error("---euerthert Unknown Error");
//     })
//     .catch((e) => console.log(e.message, "Catch Block Trigger"));
// };

// fetchUsers();

const fetchUsers = async () => {
  // Loading True
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    // throw new Error("unknown error");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log(err.message, "Error Block Triggered");
  } finally {
    console.log("I am Finally Block, Always Triggered");
    // Loading False
  }
};

fetchUsers();
