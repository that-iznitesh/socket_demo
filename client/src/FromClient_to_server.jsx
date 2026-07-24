import socket from "./socket";

function FromClient_to_server() {

  const sendMessage = () => {

    socket.emit("message", "Hello Server");

  };

  return (
    <button onClick={sendMessage}>
      Send
    </button>
  );
}

export default FromClient_to_server;