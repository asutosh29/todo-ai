"use client";

import { useEffect, useMemo, useState } from "react";

import { useParams, useRouter } from "next/navigation";

import { LangSmithDeploymentTransport } from "@ai-sdk/langchain";
import { useChat } from "@ai-sdk/react";
import { ToolUIPart } from "ai";
import { CheckIcon, XIcon } from "lucide-react";
import { string } from "zod";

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
import { getThreadHistory } from "@/lib/langgraph-client/messages";
import { createThread } from "@/lib/langgraph-client/threads";

const ChatPage = () => {
  const router = useRouter();
  const params = useParams();
  const [input, setInput] = useState("second");
  const threadIdParam = params.threadId;
  const [threadId, setThreadId] = useState<string>(String(threadIdParam));

  // 2. Generate the ID inside useEffect (runs only on client)
  // useEffect(() => {
  //   setThreadId(crypto.randomUUID());
  // }, []);

  const { messages, setMessages, sendMessage, status, id } = useChat({
    id: threadId,
    onError: (error) => {
      console.error("Chat error:", error);
    },
  });

  useEffect(() => {
    const loadHistory = async () => {
      if (!threadId) return;

      try {
        const history = await getThreadHistory(threadId);
        console.log("===HISTORY===", history);
        if (history && history.length > 0) {
          setMessages(history);
        }
      } catch (error) {
        console.error("Failed to load history from checkpointer:", error);
      }
    };

    loadHistory();
  }, [threadId, setMessages]);

  // const { messages, status, sendMessage } = useChat();
  const handleSubmit = async (message: PromptInputMessage) => {
    if (threadId === "") {
      const { thread_id } = await createThread();
      setThreadId(thread_id);
      console.log("I was called!!!!!!!-----------------");
      router.push(`/chat/${thread_id}`);
    }

    const hasText = Boolean(message.text);
    const hasAttachments = Boolean(message.files?.length);

    if (!(hasText || hasAttachments)) {
      return;
    }

    sendMessage(
      {
        text: message.text || "Sent with attachments",
        files: message.files,
      },
      {
        body: {
          threadId,
        },
      }
    );
    setInput("");
  };

  return (
    <div className="flex size-full flex-col">
      <div className="mb-2 font-mono text-xs text-gray-400">
        Thread ID: {threadId}
      </div>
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
                        <Tool key={part.toolCallId}>
                          <ToolHeader
                            state={part.state as ToolUIPart["state"]}
                            toolName={part.toolName}
                            title={part.title}
                            type={"dynamic-tool"}
                          />
                          <ToolContent>
                            <ToolInput input={part.input} />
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
