// pure/Message.jsx
import React from "react";

const Message = React.memo(({ type, text }) => {
  return (
    <p
      className={`
        mb-2 text-sm
        ${type === "ai" ? "text-green-600" : "text-blue-600"}
      `}
    >
      <span className="font-semibold mr-1">
        {type.toUpperCase()}:
      </span>
      {text}
    </p>
  );
});

export default Message;
