import { css } from "@emotion/react";
import styled from "@emotion/styled";

import { color } from "metabase/lib/colors";
// export const ChatToggleButton = styled.button<{ isOpen: boolean }>`
//   position: fixed;
//   bottom: 20px;
//   right: 20px;
//   width: 160px;
//   height: 40px;
//   border-radius: 8px;
//   background: ${(props) => (props.isOpen ? "#6B7C93" : "#509EE3")};
//   border: none;
//   color: white;
//   font-size: 16px;
//   cursor: pointer;
//   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
//   z-index: 10;
//   display: flex;
//   align-items: center;
//   justify-content: center;

//   &:hover {
//     background: ${(props) => (props.isOpen ? "#5A6B82" : "#3D8DD9")};
//     transform: scale(1.05);
//   }
// `;

export const ChatToggleButton = styled.button<{ isOpen?: boolean }>`
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 12px 16px;
  background: ${(props) =>
    props.isOpen
      ? color("text-light")
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"};
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }

  /* Futuristic styles */
  &.futuristic-toggle {
    background: linear-gradient(135deg, #00b4db, #0083b0);
    border: 1px solid rgba(255, 255, 255, 0.2);

    .ai-icon-wrapper {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }

  /* Animated gradient version */
  &.ai-glow-button {
    display: flex;
    align-items: center;
    gap: 8px;
    position: relative;
    overflow: hidden;

    .gradient-text {
      background: linear-gradient(45deg, #ff6b6b, #ffd93d, #6bcf7f, #4d96ff);
      background-size: 300% 300%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradientShift 3s ease infinite;
    }

    .pulse-dot {
      width: 6px;
      height: 6px;
      background: #00ff88;
      border-radius: 50%;
      animation: pulse 2s infinite;
      margin-left: 4px;
    }
  }

  /* Modern AI button */
  &.futuristic-ai-button {
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);

    .ai-state {
      display: flex;
      align-items: center;
      gap: 8px;
      position: relative;

      .brain-icon {
        color: #00ff88;
        filter: drop-shadow(0 0 8px #00ff88);
      }

      .glowing-text {
        color: white;
        text-shadow: 0 0 10px rgba(0, 255, 136, 0.5);
      }

      .neon-glow {
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        background: linear-gradient(45deg, #ff6b6b, #ffd93d, #6bcf7f, #4d96ff);
        border-radius: 25px;
        z-index: -1;
        opacity: 0.3;
        animation: rotate 3s linear infinite;
      }
    }

    .close-state {
      display: flex;
      align-items: center;
      gap: 6px;
    }
  }

  @keyframes gradientShift {
    0%,
    100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.7;
      transform: scale(1.2);
    }
  }

  @keyframes rotate {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

export const ChatPanelContainer = styled.div`
  position: fixed;
  bottom: 90px;
  right: 20px;
  /* left: 20px; Make it span almost full width */
  height: 400px;
  z-index: 10;
  background: white;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;

  /* Responsive max-width for very large screens */
  @media (min-width: 1400px) {
    /* left: 50%;
    right: 20px;
    transform: translateX(-50%); */
    width: calc(100% - 40px);
    max-width: 1200px;
  }
`;

export const ChatPanel = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: white;
  border-radius: 12px;
  overflow: hidden;
`;

export const ChatHeader = styled.div`
  background: #509ee3;
  color: white;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
`;

export const HeaderLeft = styled.div`
  flex: 1;

  h3 {
    margin: 0 0 4px 0;
    font-size: 18px;
    font-weight: 700;
  }

  p {
    margin: 0;
    opacity: 0.9;
    font-size: 13px;
  }
`;

export const ChatControls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const ModelSelector = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  background: rgba(255, 255, 255, 0.15);
  padding: 6px 10px;
  border-radius: 6px;

  span {
    font-weight: 500;
    white-space: nowrap;
  }
`;

export const ModelSelect = styled.select`
  background: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 11px;
  color: #333;
  min-width: 140px;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    border-color: white;
  }
`;

export const CloseButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

export const ChatMessages = styled.div`
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #fafbfc;
`;

export const Message = styled.div<{ isUser: boolean }>`
  max-width: 90%; /* Allow more width in the broader panel */
  padding: 12px 16px;
  border-radius: 16px;
  line-height: 1.4;
  font-size: 14px;

  ${(props) =>
    props.isUser
      ? css`
          background: #509ee3;
          color: white;
          align-self: flex-end;
          border-bottom-right-radius: 4px;
        `
      : css`
          background: white;
          color: #333;
          align-self: flex-start;
          border-bottom-left-radius: 4px;
          border: 1px solid #e8e8e8;

          .sql-block {
            margin: 8px 0 0 0;
          }

          code {
            background: #f8f9fa;
            border: 1px solid #e8e8e8;
            border-radius: 6px;
            padding: 16px; /* More padding for broader view */
            font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
            font-size: 12px;
            display: block;
            white-space: pre-wrap;
            margin-bottom: 8px;
            color: #2d3747;
            line-height: 1.5;
            max-width: 100%;
            overflow-x: auto;
          }

          .sql-actions {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 8px;
          }

          .model-badge {
            font-size: 11px;
            color: #6b7c93;
            background: #f1f3f5;
            padding: 4px 8px;
            border-radius: 4px;
            font-weight: 500;
          }

          .loading {
            color: #6b7c93;
            font-style: italic;
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .loading-spinner {
            width: 16px;
            height: 16px;
            border: 2px solid #f1f3f5;
            border-top: 2px solid #509ee3;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }

          @keyframes spin {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

          ul {
            margin: 8px 0;
            padding-left: 20px;

            li {
              margin: 4px 0;
            }
          }
        `}
`;

export const InputArea = styled.div`
  padding: 16px;
  border-top: 1px solid #e8e8e8;
  background: white;
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const ChatInput = styled.input`
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #509ee3;
    box-shadow: 0 0 0 1px #509ee3;
  }

  &:disabled {
    background: #f5f5f5;
    color: #999;
  }
`;

export const SendButton = styled.button<{ disabled: boolean }>`
  background: ${(props) => (props.disabled ? "#CCC" : "#509EE3")};
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  font-size: 14px;
  font-weight: 500;
  min-width: 80px;

  &:hover:not(:disabled) {
    background: #3d8dd9;
  }
`;

export const InsertButton = styled.button`
  background: #37b26c;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;

  &:hover {
    background: #2e9d5f;
  }
`;
