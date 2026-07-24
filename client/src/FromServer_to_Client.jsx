import { useEffect } from "react";
import socket from "./socket";

function FromServer_to_Client() {

  useEffect(() => {

    socket.on("welcome", (msg) => {

      console.log(msg);

    });

    return () => {
      socket.off("welcome");
    };

  }, []);

  return <h1>Hello</h1>;
}

export default FromServer_to_Client;