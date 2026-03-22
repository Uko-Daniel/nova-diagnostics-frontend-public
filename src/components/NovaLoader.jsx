import React from "react";

const NovaLoader = () => {
  return (
    <>
      <div style={wrapperStyle}>
        <div style={containerStyle}>
          <div style={{ ...cubeStyle, animationDelay: "0s" }}>
            <div style={{ ...innerStyle, animationDelay: "0s" }}></div>
          </div>
          <div style={{ ...cubeStyle, animationDelay: "-0.36s" }}>
            <div style={{ ...innerStyle, animationDelay: "-0.36s" }}></div>
          </div>
          <div style={{ ...cubeStyle, animationDelay: "-0.2s" }}>
            <div style={{ ...innerStyle, animationDelay: "-0.2s" }}></div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes jump {
          0% { transform: translateY(0px); }
          30% { transform: translateY(0px); animation-timing-function: ease-out; }
          50% { transform: translateY(-200%); animation-timing-function: ease-in; }
          75% { transform: translateY(0px); animation-timing-function: ease-in; }
        }

        @keyframes morph {
          0%, 10% { transform: scaleY(1); }
          20%, 25% { transform: scaleY(0.6) scaleX(1.3); animation-timing-function: ease-in-out; }
          30% { transform: scaleY(1.15) scaleX(0.9); animation-timing-function: ease-in-out; }
          40%, 70%, 85%, 100% { transform: scaleY(1); }
          75% { transform: scaleY(0.8) scaleX(1.2); }
        }
      `}</style>
    </>
  );
};

const size = 45;
const color = "#242775";
const speed = 1.75;

const wrapperStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  background: "white",
};

const containerStyle = {
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "space-between",
  paddingBottom: "20%",
  width: `${size}px`,
  height: `${size * 0.6}px`,
};

const cubeStyle = {
  width: `${size * 0.2}px`,
  height: `${size * 0.2}px`,
  animation: `jump ${speed}s ease-in-out infinite`,
  flexShrink: 0,
};

const innerStyle = {
  width: "100%",
  height: "100%",
  borderRadius: "25%",
  backgroundColor: color,
  transformOrigin: "center bottom",
  animation: `morph ${speed}s ease-in-out infinite`,
  transition: "background-color 0.3s ease",
};

export default NovaLoader;
