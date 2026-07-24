// // import socket from "./socket";

// // function App() {

// //   console.log(socket.id);

// //   return (
// //     <h1>Socket Connected</h1>
// //   );
// // }

// // export default App;
// import { useEffect } from "react";
// import socket from "./socket";

// function App() {

//   useEffect(() => {
//     socket.on("connect", () => {
//       console.log("Connected:", socket.id);
//     });

//     return () => {
//       socket.off("connect");
//     };
//   }, []);

//   return <h1>Socket Connected</h1>;
// }

// export default App;

import FromClient_to_server from "./FromClient_to_server";
import FromServer_to_Client from "./FromServer_to_Client";
import Mini_whats from "./Mini_whats";
function App() {

  return (
    <div>
      <h1>Socket Connected</h1>
      {/* <FromClient_to_server />
      <FromServer_to_Client /> */}

      <Mini_whats />
    </div>
  );
}

export default App;