export const authToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcGlrZXkiOiIzZjg5NTkzMS0wYTI4LTRkMTMtYmI0NS00ODJlZDczMTU0ZGUiLCJwZXJtaXNzaW9ucyI6WyJhbGxvd19qb2luIl0sInJvbGVzIjpbImNyYXdsZXIiXSwiaWF0IjoxNzcwODI3MjEwLCJleHAiOjE3NzM0MTkyMTB9.ojtVrhrJOH5LPQD5imvEJGbtGR8x923PXQE4t9Al-Rs"; // Generate from VideoSDK dashboard

export const createRoom = async () => {
  const res = await fetch("https://api.videosdk.live/v2/rooms", {
    method: "POST",
    headers: {
      authorization: authToken,
      "Content-Type": "application/json",
    },
  });
  const { roomId } = await res.json();
  return roomId;
};
