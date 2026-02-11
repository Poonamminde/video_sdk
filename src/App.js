import React, { useState } from "react";
import { createRoom } from "./api";
import Room from "./Room";

function App() {
  const [roomA, setRoomA] = useState("");
  const [roomB, setRoomB] = useState("");
  const [joinRoom, setJoinRoom] = useState("");

  const handleCreateA = async () => {
    const id = await createRoom();
    setRoomA(id);
  };

  const handleCreateB = async () => {
    const id = await createRoom();
    setRoomB(id);
  };

  return (
    <div>
      <h1>Two Rooms Example</h1>

      <div>
        <button onClick={handleCreateA}>Create Room A</button>
        {roomA && (
          <button onClick={() => setJoinRoom(roomA)}>Join Room A</button>
        )}
      </div>

      <div>
        <button onClick={handleCreateB}>Create Room B</button>
        {roomB && (
          <button onClick={() => setJoinRoom(roomB)}>Join Room B</button>
        )}
      </div>

      {joinRoom && <Room roomId={joinRoom} />}
    </div>
  );
}

export default App;
