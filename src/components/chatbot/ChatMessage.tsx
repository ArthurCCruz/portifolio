'use client';

import { useThemeColors } from '@/hooks/useThemeColors';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const { colors } = useThemeColors();

  return (
    <div
      className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
          message.isUser ? 'rounded-br-sm' : 'rounded-bl-sm'
        }`}
        style={{
          backgroundColor: message.isUser 
            ? colors.accent.primary 
            : colors.background.cardSecondary,
          color: message.isUser 
            ? colors.text.inverse 
            : colors.text.primary
        }}
      >
        {message.isUser ? (
          <p className="text-sm">{message.text}</p>
        ) : (
          <div className="text-sm prose prose-sm max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                ul: ({ children }) => <ul className="mb-2 last:mb-0 pl-4">{children}</ul>,
                ol: ({ children }) => <ol className="mb-2 last:mb-0 pl-4">{children}</ol>,
                li: ({ children }) => <li className="mb-1">{children}</li>,
                strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                em: ({ children }) => <em className="italic">{children}</em>,
                code: ({ children }) => (
                  <code 
                    className="px-1 py-0.5 rounded text-xs font-mono"
                    style={{ 
                      backgroundColor: colors.background.tertiary,
                      color: colors.accent.primary 
                    }}
                  >
                    {children}
                  </code>
                ),
                pre: ({ children }) => (
                  <pre 
                    className="p-2 rounded text-xs font-mono overflow-x-auto mb-2 last:mb-0"
                    style={{ 
                      backgroundColor: colors.background.tertiary,
                      color: colors.text.primary 
                    }}
                  >
                    {children}
                  </pre>
                ),
                blockquote: ({ children }) => (
                  <blockquote 
                    className="border-l-2 pl-2 mb-2 last:mb-0 italic"
                    style={{ 
                      borderLeftColor: colors.accent.primary,
                      color: colors.text.secondary 
                    }}
                  >
                    {children}
                  </blockquote>
                ),
                h1: ({ children }) => (
                  <h1 className="text-lg font-bold mb-2 last:mb-0">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-base font-bold mb-2 last:mb-0">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-sm font-bold mb-2 last:mb-0">{children}</h3>
                ),
                a: ({ href, children }) => (
                  <a 
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:no-underline transition-all"
                    style={{ color: colors.accent.secondary }}
                  >
                    {children}
                  </a>
                ),
                table: ({ children }) => (
                  <div className="overflow-x-auto mb-2 last:mb-0">
                    <table className="min-w-full border-collapse">
                      {children}
                    </table>
                  </div>
                ),
                thead: ({ children }) => (
                  <thead style={{ backgroundColor: colors.background.tertiary }}>
                    {children}
                  </thead>
                ),
                tbody: ({ children }) => <tbody>{children}</tbody>,
                tr: ({ children }) => (
                  <tr className="border-b" style={{ borderBottomColor: colors.border.primary }}>
                    {children}
                  </tr>
                ),
                th: ({ children }) => (
                  <th 
                    className="px-2 py-1 text-left font-semibold text-xs"
                    style={{ color: colors.text.primary }}
                  >
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td 
                    className="px-2 py-1 text-xs"
                    style={{ color: colors.text.secondary }}
                  >
                    {children}
                  </td>
                ),
                hr: () => (
                  <hr 
                    className="my-2"
                    style={{ borderColor: colors.border.primary }}
                  />
                ),
              }}
            >
              {message.text}
            </ReactMarkdown>
          </div>
        )}
        <p 
          className="text-xs mt-1 opacity-70"
          style={{ 
            color: message.isUser 
              ? colors.text.inverse 
              : colors.text.muted 
          }}
        >
          {message.timestamp.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
    </div>
  );
}
