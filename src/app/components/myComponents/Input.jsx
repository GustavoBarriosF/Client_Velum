import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";

export default function Input({
  label,
  placeholder,
  type = "text",
  width = "100%",
  height = "45px",
  required,
  onChange = () => {},
  value,
  max,
  labelColor = "#ffffff",
  theme = "dark",
  onKeyPress,
}) {
  const [iconViewPass, setIconViewPass] = useState(false);
  const [isViewPass, setIsViewPass] = useState(type);

  useEffect(() => {
    if (type === "password") {
      if (iconViewPass) {
        setIsViewPass("text");
      } else {
        setIsViewPass("password");
      }
    }
  }, [iconViewPass]);

  // Estilos dinámicos con paleta de Veltrix Funding
  const getThemeStyles = () => {
    if (theme === "dark") {
      return {
        borderColor: "rgba(7, 255, 114, 0.4)",
        borderColorHover: "#07ff72",
        borderColorFocus: "#07ff72",
        backgroundColor: "rgba(18, 32, 52, 0.5)",
        inputColor: "#ffffff",
        placeholderColor: "rgba(255, 255, 255, 0.5)",
        iconColor: "#07ff72",
        iconHoverColor: "#04cc5a",
        shadowColor: "rgba(7, 255, 114, 0.15)",
      };
    } else {
      // Tema claro
      return {
        borderColor: "#cbd1db",
        borderColorHover: "#07ff72",
        borderColorFocus: "#07ff72",
        backgroundColor: "#ffffff",
        inputColor: "#122034",
        placeholderColor: "#cbd1db",
        iconColor: "#122034",
        iconHoverColor: "#07ff72",
        shadowColor: "rgba(7, 255, 114, 0.15)",
      };
    }
  };

  const themeStyles = getThemeStyles();

  return (
    <>
      <div className="principalContainer">
        {label && <label className="label">{label}</label>}
        <div className="input">
          <input
            type={isViewPass}
            placeholder={placeholder}
            required={required}
            onChange={onChange}
            onKeyPress={onKeyPress}
            value={value}
            max={max}
          />
          {type === "password" && (
            <div
              className="viewPassword"
              onClick={() => {
                setIconViewPass(!iconViewPass);
              }}
            >
              <FontAwesomeIcon
                icon={!iconViewPass ? faEyeSlash : faEye}
                width={20}
              />
            </div>
          )}
        </div>
      </div>
      <style jsx>{`
        .principalContainer {
          display: flex;
          flex-direction: column;
          width: ${width};
        }
        .label {
          color: ${labelColor};
          padding: 8px 0;
          font-size: 0.875rem;
          font-family: helvetica;
          font-weight: 500;
          margin-bottom: 4px;
        }
        .input {
          display: flex;
          border: solid 2px ${themeStyles.borderColor};
          border-radius: 8px;
          background-color: ${themeStyles.backgroundColor};
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }
        .input:hover {
          border-color: ${themeStyles.borderColorHover};
        }
        .input:focus-within {
          border-color: ${themeStyles.borderColorFocus};
          box-shadow: 0 0 0 3px ${themeStyles.shadowColor};
        }
        input {
          border: none;
          width: 100%;
          height: ${height};
          font-size: 0.875rem;
          padding: 12px 16px;
          border-radius: 6px;
          font-family: helvetica;
          background-color: transparent;
          color: ${themeStyles.inputColor};
          outline: none;
        }
        input::placeholder {
          color: ${themeStyles.placeholderColor};
          font-size: 0.875rem;
          font-weight: 400;
          font-family: helvetica;
        }
        .viewPassword {
          display: flex;
          width: 50px;
          height: ${height};
          justify-content: center;
          align-items: center;
          border-left: solid 2px ${themeStyles.borderColor};
          cursor: pointer;
          color: ${themeStyles.iconColor};
          transition: all 0.3s ease;
          border-radius: 0 6px 6px 0;
        }
        .viewPassword:hover {
          color: ${themeStyles.iconHoverColor};
          background-color: ${themeStyles.shadowColor};
        }
      `}</style>
    </>
  );
}
