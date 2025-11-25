import type React from "react";
import { useEffect, useRef, useState } from "react";
import { t } from "ttag";

import { Icon } from "metabase/ui";
// import { IconBrain, IconCpu, IconRobot, IconSparkles } from "metabase/ui/icons";

import {
  ChatControls,
  ChatHeader,
  ChatInput,
  ChatMessages,
  ChatPanel,
  ChatPanelContainer,
  ChatToggleButton,
  CloseButton,
  HeaderLeft,
  InputArea,
  InsertButton,
  Message,
  ModelSelect,
  ModelSelector,
  SendButton,
} from "./SQLChatPanel.styled";

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  sqlQuery?: string;
  timestamp: Date;
}

interface SQLChatPanelProps {
  onInsertSQL: (sql: string) => void;
}

// Available AI models
const AI_MODELS = [
  { value: "Data-Analyst", label: "Data Analyst (Most Trusted)" },
  // { value: "gpt-4", label: "GPT-4 (Most Capable)" },
  // { value: "gpt-3.5-turbo", label: "GPT-3.5 Turbo (Fast)" },
  // { value: "claude-3-sonnet", label: "Claude 3 Sonnet" },
  // { value: "claude-3-haiku", label: "Claude 3 Haiku (Fastest)" },
  // { value: "gemini-pro", label: "Gemini Pro" },
];

export const SQLChatPanel = ({ onInsertSQL }: SQLChatPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState("Data-Analyst");
  const [position, setPosition] = useState({
    x: typeof window !== "undefined" ? window.innerWidth - 110 : 20, // 100px from right edge
    y: typeof window !== "undefined" ? window.innerHeight - 80 : 20, // 100px from bottom edge
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Drag and drop handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (toggleButtonRef.current) {
      const rect = toggleButtonRef.current.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      setIsDragging(true);
      e.preventDefault(); // Prevent text selection
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Add and remove global event listeners
  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    if (getModelName(selectedModel).includes("Analyst")) {
      try {
        // REAL API CALL
        const response = await fetch(
          "https://test.flowise.dynamicplanner.com/api/v1/prediction/cb8eb916-0b7a-4ecd-bc13-e8f3551bce2c",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer xQc4xkNIuBvUwvO79LObAi36cy-H6An8-s9TVgKUCSE",
            },
            body: JSON.stringify({ question: inputValue }),
          },
        );

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        // Extract response text from the API
        let responseText =
          "I received your message but couldn't process the response.";

        if (data.text) {
          responseText = data.text;
        } else if (data.executionId) {
          responseText = "Query executed successfully!";
          // You can add more detailed response handling here if needed
        }

        const botMessage: ChatMessage = {
          id: Date.now().toString(),
          text: responseText,
          sqlQuery: responseText,
          isUser: false,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, botMessage]);
      } catch (error) {
        console.error("API call failed:", error);
        const errorMessage: ChatMessage = {
          id: Date.now().toString(),
          text: `Sorry, I encountered an error. Please check the console for details.`,
          isUser: false,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    } else {
      // Simulate API call with model selection
      setTimeout(() => {
        const botResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          text: `Here's the SQL query for your question (generated with ${getModelName(selectedModel)}):`,
          sqlQuery: generateSampleSQL(inputValue, selectedModel),
          isUser: false,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botResponse]);
        setIsLoading(false);
      }, 1500);
    }
  };

  const getModelName = (modelValue: string): string => {
    const model = AI_MODELS.find((m) => m.value === modelValue);
    return model ? model.label : modelValue;
  };

  const generateSampleSQL = (question: string, model: string): string => {
    const lowerQuestion = question.toLowerCase();

    // Different models might generate slightly different SQL styles
    if (model.includes("gpt-4")) {
      if (lowerQuestion.includes("count") && lowerQuestion.includes("user")) {
        return `-- Count active users from the last 30 days\nSELECT \n    COUNT(*) AS active_user_count\nFROM users\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days'\n    AND status = 'active';`;
      } else if (
        lowerQuestion.includes("revenue") &&
        lowerQuestion.includes("month")
      ) {
        return `-- Monthly revenue summary\nSELECT \n    DATE_TRUNC('month', created_at) AS revenue_month,\n    SUM(total_amount) AS total_revenue,\n    COUNT(*) AS order_count\nFROM orders\nWHERE status = 'completed'\nGROUP BY DATE_TRUNC('month', created_at)\nORDER BY revenue_month DESC;`;
      } else if (
        lowerQuestion.includes("all") &&
        lowerQuestion.includes("accounts")
      ) {
        return `-- Select all from accounts table\nSELECT \n    *\nFROM accounts\nLIMIT 100`;
      } else if (
        lowerQuestion.includes("all") &&
        lowerQuestion.includes("account") &&
        lowerQuestion.includes("us")
      ) {
        return `-- Select all from accounts from US\nSELECT \n    *\nFROM accounts\nWHERE country = 'US'\nLIMIT 100`;
      } else if (
        lowerQuestion.includes("all") &&
        lowerQuestion.includes("orders")
      ) {
        return `-- Select all from accounts table\nSELECT \n    *\nFROM orders\nLIMIT 100`;
      }
    } else if (model.includes("claude")) {
      if (lowerQuestion.includes("count") && lowerQuestion.includes("user")) {
        return `/* User count analysis */\nSELECT COUNT(*) AS user_count\nFROM users \nWHERE created_at >= NOW() - INTERVAL '30 days';`;
      }
    }

    // Default SQL for any model
    if (lowerQuestion.includes("count") && lowerQuestion.includes("user")) {
      return "SELECT COUNT(*) AS user_count FROM users WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'";
    } else if (
      lowerQuestion.includes("revenue") &&
      lowerQuestion.includes("month")
    ) {
      return "SELECT \n  DATE_TRUNC('month', created_at) AS month,\n  SUM(total) AS total_revenue\nFROM orders\nGROUP BY DATE_TRUNC('month', created_at)\nORDER BY month DESC";
    } else if (
      lowerQuestion.includes("average") &&
      lowerQuestion.includes("order")
    ) {
      return "SELECT \n  AVG(total) AS average_order_value\nFROM orders\nWHERE status = 'completed'";
    } else {
      return "SELECT \n  *\nFROM your_table\nWHERE condition = 'value'\nLIMIT 100";
    }
  };

  const handleInsertSQL = (sql: string) => {
    onInsertSQL(sql);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedModel(e.target.value);
  };

  return (
    <>
      <ChatToggleButton
        ref={toggleButtonRef}
        isOpen={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        onMouseDown={handleMouseDown}
        title={t`AI Query Assistant`}
        className="futuristic-toggle"
        style={{
          position: "fixed",
          left: `${position.x}px`,
          top: `${position.y}px`,
          cursor: isDragging ? "grabbing" : "grab",
          zIndex: 1000,
          transform: isDragging ? "scale(1.05)" : "scale(1)",
          transition: isDragging ? "none" : "transform 0.2s ease",
          width: "max-content",
          height: "max-content",
        }}
      >
        {isOpen ? (
          <Icon name="close" size={16} />
        ) : (
          <div className="ai-icon-wrapper">
            <Icon name="bolt" size={16} />
            <span>Ask AI</span>
          </div>
        )}
      </ChatToggleButton>

      {isOpen && (
        <ChatPanelContainer
          style={{
            position: "fixed",
            left: `${position.x + 50}px`, // Same left as button
            top: `${position.y - 10}px`, // Same top as button
            transform: "translate(-100%, -100%)", // This moves it up and left by its own dimensions
            zIndex: 1001,
          }}
        >
          <ChatPanel>
            <ChatHeader>
              <HeaderLeft>
                <h3>{t`AI SQL Assistant`}</h3>
                <p>{t`Describe your data question and I'll generate the SQL`}</p>
              </HeaderLeft>

              <ChatControls>
                <ModelSelector>
                  <span>{t`Agent:`}</span>
                  <ModelSelect
                    value={selectedModel}
                    onChange={handleModelChange}
                    disabled={isLoading}
                  >
                    {AI_MODELS.map((model) => (
                      <option key={model.value} value={model.value}>
                        {model.label}
                      </option>
                    ))}
                  </ModelSelect>
                </ModelSelector>

                <CloseButton onClick={() => setIsOpen(false)}>×</CloseButton>
              </ChatControls>
            </ChatHeader>

            <ChatMessages>
              {messages.length === 0 && (
                <Message isUser={false}>
                  <strong>{t`Hello! I can help you write SQL queries using different AI models.`}</strong>
                  <br />
                  {t`Try asking things like:`}
                  <ul>
                    <li>{t`"Show me the total revenue by month"`}</li>
                    <li>{t`"Count users created in the last 30 days"`}</li>
                    <li>{t`"Average order value by status"`}</li>
                  </ul>
                  <br />
                  {t`Different models may produce different SQL styles and performance.`}
                </Message>
              )}

              {messages.map((message) => (
                <div key={message.id}>
                  <Message isUser={message.isUser}>{message.text}</Message>

                  {message.sqlQuery && (
                    <Message isUser={false}>
                      <div className="sql-block">
                        <code>{message.sqlQuery}</code>
                        <div className="sql-actions">
                          <InsertButton
                            onClick={() => handleInsertSQL(message.sqlQuery!)}
                          >
                            {t`Insert into Editor`}
                          </InsertButton>
                          <span className="model-badge">
                            {getModelName(selectedModel)}
                          </span>
                        </div>
                      </div>
                    </Message>
                  )}
                </div>
              ))}

              {isLoading && (
                <Message isUser={false}>
                  <div className="loading">
                    <div className="loading-spinner"></div>
                    {t`Generating SQL with ${getModelName(selectedModel)}...`}
                  </div>
                </Message>
              )}

              <div ref={messagesEndRef} />
            </ChatMessages>

            <InputArea>
              <ChatInput
                value={inputValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setInputValue(e.target.value)
                }
                onKeyPress={handleKeyPress}
                placeholder={t`Describe the data you want to see (e.g., "show me monthly revenue trends")...`}
                disabled={isLoading}
              />
              <SendButton
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
              >
                {isLoading ? t`Generating...` : t`Send`}
              </SendButton>
            </InputArea>
          </ChatPanel>
        </ChatPanelContainer>
      )}
    </>
  );
};
