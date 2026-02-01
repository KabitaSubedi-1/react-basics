import React, { useState } from "react";

function ProfileCard({ name, bio }) {
  const [likes, setLikes] = useState(0);

  let message = "";

  if (likes === 0) {
    message = "Be the first to like this profile";
  } else if (likes >= 1 && likes <= 4) {
    message = "This profile is getting some attention";
  } else if (likes >= 5 && likes <= 10) {
    message = "This profile is getting popular";
  } else if (likes > 10) {
    message = "This profile is a superstar";
  }

  return (
    <div>
      <h2>{name}</h2>
      <p>{bio}</p>

      <button onClick={() => setLikes(likes + 1)}>
        Like ({likes})
      </button>

      <p>{message}</p>
    </div>
  );
}

export default ProfileCard;
