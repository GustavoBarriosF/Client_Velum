import React from "react";

export default function Space({ size = "5px", isVertical }) {
  return (
    <>
      <div className="space" />
      <style jsx>{`
        .space {
          width: ${!isVertical ? size : 0};
          height: ${isVertical ? size : 0};
        }
      `}</style>
    </>
  );
}
