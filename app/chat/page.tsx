'use client';

import { useChat } from 'ai/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useEffect, useRef } from 'react';

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat({
      api: '/api/chat',
    });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <h1 className="font-bold">AI Chat</h1>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto max-w-3xl py-8">
          {messages.length === 0 ? (
            <div className="flex h-[60vh] items-center justify-center">
              <div className="text-center space-y-4">
                <Bot className="h-12 w-12 mx-auto text-muted-foreground" />
                <h2 className="text-2xl font-bold">Start a conversation</h2>
                <p className="text-muted-foreground">
                  Ask me anything or try one of the examples below
                </p>
                <div className="flex flex-wrap gap-2 justify-center mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const event = new Event('submit', {
                        bubbles: true,
                        cancelable: true,
                      });
                      const form = document.querySelector('form');
                      const input = form?.querySelector('input');
                      if (input) {
                        input.value = 'What can you help me with?';
                        form?.dispatchEvent(event);
                      }
                    }}
                  >
                    What can you help me with?
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const event = new Event('submit', {
                        bubbles: true,
                        cancelable: true,
                      });
                      const form = document.querySelector('form');
                      const input = form?.querySelector('input');
                      if (input) {
                        input.value = 'Explain quantum computing in simple terms';
                        form?.dispatchEvent(event);
                      }
                    }}
                  >
                    Explain quantum computing
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-background shadow">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}
                  <Card
                    className={`max-w-[80%] p-4 ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : ''
                    }`}
                  >
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      {message.role === 'user' ? (
                        <p className="m-0">{message.content}</p>
                      ) : (
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      )}
                    </div>
                    {message.toolInvocations && (
                      <div className="mt-2 space-y-2">
                        {message.toolInvocations.map((tool, index) => (
                          <div
                            key={index}
                            className="rounded border bg-muted p-2 text-sm"
                          >
                            <p className="font-medium">Tool: {tool.toolName}</p>
                            {tool.state === 'result' && (
                              <pre className="mt-1 overflow-x-auto text-xs">
                                {JSON.stringify(tool.result, null, 2)}
                              </pre>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </Card>
                  {message.role === 'user' && (
                    <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-background shadow">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-background shadow">
                    <Bot className="h-4 w-4" />
                  </div>
                  <Card className="p-4">
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </Card>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="border-t bg-background">
        <div className="container mx-auto max-w-3xl py-4">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button type="submit" disabled={isLoading || !input.trim()}>
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
