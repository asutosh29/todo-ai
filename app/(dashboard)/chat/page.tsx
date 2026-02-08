"use client";

import { useMemo, useState } from "react";

import { LangSmithDeploymentTransport } from "@ai-sdk/langchain";
import { useChat } from "@ai-sdk/react";
import { ToolUIPart } from "ai";
import { CheckIcon, XIcon } from "lucide-react";
import { nanoid } from "nanoid";

import {
  Confirmation,
  ConfirmationAccepted,
  ConfirmationRejected,
  ConfirmationRequest,
  ConfirmationTitle,
} from "@/components/ai-elements/confirmation";
import {
  Conversation,
  ConversationContent,
  ConversationDownload,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import {
  Tool,
  ToolContent,
  ToolHeader,
  ToolInput,
  ToolOutput,
} from "@/components/ai-elements/tool";
import { Input } from "@/components/ui/input";

const ChatPage = () => {
  const [input, setInput] = useState("second");

  const transport = useMemo(
    () =>
      new LangSmithDeploymentTransport({
        // Local development server:
        url: "http://localhost:2024",
        // Or for a LangSmith deployment:
        // url: 'https://your-deployment.langsmith.app',
        // apiKey: process.env.NEXT_PUBLIC_LANGSMITH_API_KEY,
      }),
    []
  );

  const { messages, sendMessage, status } = useChat({
    transport,
  });

  // const { messages, status, sendMessage } = useChat();
  const handleSubmit = (message: PromptInputMessage) => {
    const hasText = Boolean(message.text);
    const hasAttachments = Boolean(message.files?.length);

    if (!(hasText || hasAttachments)) {
      return;
    }

    sendMessage({
      text: message.text || "Sent with attachments",
      files: message.files,
    });
    setInput("");
  };

  return (
    <div className="flex size-full flex-col">
      <div className="flex h-full flex-col">
        <Conversation>
          <ConversationContent>
            {JSON.stringify(messages)}
            {messages.map((message) => (
              <Message from={message.role} key={message.id}>
                <MessageContent>
                  {message.parts.map((part, i) => {
                    switch (part.type) {
                      case "text":
                        return (
                          <MessageResponse key={`${message.id}-${i}`}>
                            {part.text}
                          </MessageResponse>
                        );
                      case "dynamic-tool":
                        return (
                          <Tool>
                            <ToolHeader
                              state={
                                "approval-responded" as ToolUIPart["state"]
                              }
                              title="database_query"
                              type="tool-database_query"
                            />
                            <ToolContent>
                              <ToolInput input={part.input} />
                              <Confirmation
                                approval={{ approved: true, id: nanoid() }}
                                state="approval-responded"
                              >
                                <ConfirmationTitle>
                                  <ConfirmationRequest>
                                    This tool will execute a query on the
                                    production database.
                                  </ConfirmationRequest>
                                  <ConfirmationAccepted>
                                    <CheckIcon className="size-4 text-green-600 dark:text-green-400" />
                                    <span>Accepted</span>
                                  </ConfirmationAccepted>
                                  <ConfirmationRejected>
                                    <XIcon className="text-destructive size-4" />
                                    <span>Rejected</span>
                                  </ConfirmationRejected>
                                </ConfirmationTitle>
                              </Confirmation>
                              <ToolOutput
                                output={
                                  <MessageResponse>
                                    {part.output as string}
                                  </MessageResponse>
                                }
                                errorText={part.errorText}
                              />
                            </ToolContent>
                          </Tool>
                        );
                      default:
                        return null;
                    }
                  })}
                </MessageContent>
              </Message>
            ))}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>
      </div>

      <PromptInput onSubmit={handleSubmit} className="mt-4">
        <PromptInputBody>
          <PromptInputTextarea
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />
        </PromptInputBody>
        <PromptInputFooter className="flex flex-row-reverse">
          <PromptInputSubmit disabled={!input && !status} status={status} />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
};

export default ChatPage;
