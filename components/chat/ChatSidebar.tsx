import React from "react";
import { Card, Badge } from "@/components/ui";
import { format } from "date-fns";
import { ChatBubbleIcon } from "@radix-ui/react-icons";

interface ChatRoom {
  id: string;
  name: string;
  type: string;
  lastMessage?: {
    content: string;
    createdAt: string;
  } | null;
  unreadCount: number;
  updatedAt?: string;
}

interface ChatSidebarProps {
  rooms: ChatRoom[];
  activeRoomId?: string;
  onSelectRoom: (roomId: string) => void;
}

export function ChatSidebar({ rooms, activeRoomId, onSelectRoom }: ChatSidebarProps) {
  if (rooms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <ChatBubbleIcon className="mb-4 h-12 w-12 text-gray-400" />
        <p className="text-sm text-gray-600">No conversations yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {rooms.map((room) => (
        <Card
          key={room.id}
          clickable
          hover
          onClick={() => onSelectRoom(room.id)}
          className={`cursor-pointer transition-colors ${
            activeRoomId === room.id
              ? "border-2 border-indigo-500 bg-indigo-50"
              : ""
          }`}
        >
          <div className="p-4">
            <div className="mb-2 flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="truncate font-semibold text-gray-900">
                  {room.name}
                </h3>
                {room.type === "peer_group" && (
                  <Badge variant="outline" size="sm" className="mt-1">
                    Group
                  </Badge>
                )}
              </div>
              {room.unreadCount > 0 && (
                <Badge variant="danger" size="sm">
                  {room.unreadCount}
                </Badge>
              )}
            </div>

            {room.lastMessage && (
              <>
                <p className="mb-1 truncate text-sm text-gray-600">
                  {room.lastMessage.content}
                </p>
                <p className="text-xs text-gray-500">
                  {format(new Date(room.lastMessage.createdAt), "MMM d, h:mm a")}
                </p>
              </>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}


