import React from "react";

export default function Separator({ margin, isVertical = false, l }) {
  return (
    <>
      <div className="separator" />
      <style jsx>{`
        .separator {
          display: flex;
          width: ${isVertical ? "1px" : l ? l : "100%"};
          height: ${!isVertical ? "1px" : l ? l : "100%"};
          background: #dcdce1;
          margin-top: ${isVertical ? 0 : margin};
          margin-bottom: ${isVertical ? 0 : margin};
          margin-left: ${isVertical ? margin : 0};
          margin-right: ${isVertical ? margin : 0};
        }
      `}</style>
    </>
  );
}
