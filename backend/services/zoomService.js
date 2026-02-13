import axios from "axios";
import fs from "fs";

export async function scheduleZoom(email, interviewTime) {
  const token = Buffer.from(
    process.env.ZOOM_CLIENT_ID + ":" + process.env.ZOOM_CLIENT_SECRET
  ).toString("base64");

  const auth = await axios.post(
    "https://zoom.us/oauth/token?grant_type=account_credentials&account_id=" +
      process.env.ZOOM_ACCOUNT_ID,
    {},
    { headers: { Authorization: `Basic ${token}`,
   "Content-Type": "application/x-www-form-urlencoded"
  } }
  );

  const accessToken = auth.data.access_token;

  const meeting = await axios.post(
    "https://api.zoom.us/v2/users/me/meetings",
    {
      topic: "Interview",
      type: 2,
      start_time: interviewTime,
      duration: 30
    },
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  return meeting.data.join_url;
  

}
