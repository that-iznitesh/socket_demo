// import { useEffect, useState } from "react";
// import socket from "./socket";

// function Mini_whats() {

//   const [message, setMessage] = useState("");
//   const [messages, setMessages] = useState([]);

//   const sendMessage = () => {
//     socket.emit("message", message);
//     setMessage("");
//   };

//   useEffect(() => {

//     socket.on("message", (msg) => {

//       setMessages((prev) => [...prev, msg]);

//     });

//     return () => socket.off("message");

//   }, []);

//   return (
//     <>
//       <input
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//       />

//       <button onClick={sendMessage}>
//         Send
//       </button>

//       {
//         messages.map((m, i) => (
//           <p key={i}>{m}</p>
//         ))
//       }
//     </>
//   );
  
// }

// export default Mini_whats;

import { useEffect, useState } from "react";
import socket from "./socket";

function Mini_whats() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [room, setRoom] = useState("");

  const handleJoinRoom = () => {
    if (room) {
      socket.emit("join-room", room);
    }
    alert(`Joined room: ${room}`);
  };

  useEffect(() => {

    socket.on("message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("message");

  }, []);

  const sendMessage = () => {

    socket.emit("message", {
      room: room,
      message,
    });

    setMessage("");

  };

  return (
    <>

     Enter room name: <br />
     <input 
     value={room}
     onChange={(e) => setRoom(e.target.value)}
     /> 
     <button onClick={handleJoinRoom}>
      Join Room
     </button>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>
        Send
      </button>

      {messages.map((m, i) => (
        <p key={i}>{m}</p>
      ))}
    </>
  );
}

export default Mini_whats;