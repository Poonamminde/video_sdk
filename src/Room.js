import React, { useState } from "react";
import { MeetingProvider, useMeeting } from "@videosdk.live/react-sdk";

const Room = ({ initialRoomId }) => {
  const [currentRoomId, setCurrentRoomId] = useState(initialRoomId);
  const [meetingInstance, setMeetingInstance] = useState(null);

  const handleRoomSwitch = (newRoomId) => {
    if (!meetingInstance) {
      console.error("Meeting instance is not available.");
      return;
    }

    // Leave the current room
    meetingInstance.leave().then(() => {
      // Update the room ID and rejoin the new room
      setCurrentRoomId(newRoomId);
    }).catch((error) => {
      console.error("Error leaving the room:", error);
    });
  };

  const onMeetingJoined = (meeting) => {
    setMeetingInstance(meeting);
  };

  return (
    <MeetingProvider
      token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcGlrZXkiOiIzZjg5NTkzMS0wYTI4LTRkMTMtYmI0NS00ODJlZDczMTU0ZGUiLCJwZXJtaXNzaW9ucyI6WyJhbGxvd19qb2luIl0sInJvbGVzIjpbImNyYXdsZXIiXSwiaWF0IjoxNzcwODI3MjEwLCJleHAiOjE3NzM0MTkyMTB9.ojtVrhrJOH5LPQD5imvEJGbtGR8x923PXQE4t9Al-Rs"
      config={{
        meetingId: currentRoomId,
        micEnabled: true,
        webcamEnabled: true,
        name: "Participant",
      }}
      onMeetingJoined={onMeetingJoined} // Set the meeting instance when joined
    >
      <div>
        <h2>In Room: {currentRoomId}</h2>
        {/* Button to switch rooms */}
        <button onClick={() => handleRoomSwitch("RoomB")}>Switch to Room B</button>
      </div>
    </MeetingProvider>
  );
};

export default Room;
