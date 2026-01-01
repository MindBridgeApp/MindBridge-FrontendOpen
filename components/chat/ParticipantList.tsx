import React from "react";
import { Avatar, Badge } from "@/components/ui";

interface Participant {
  id: string;
  name: string;
  role: string;
}

interface ParticipantListProps {
  participants: Participant[];
  onlineUserIds?: string[];
}

export function ParticipantList({ participants, onlineUserIds = [] }: ParticipantListProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700">
        Participants ({participants.length})
      </h3>
      
      <div className="space-y-2">
        {participants.map((participant) => {
          const isOnline = onlineUserIds.includes(participant.id);
          
          return (
            <div key={participant.id} className="flex items-center gap-3">
              <div className="relative">
                <Avatar
                  initials={participant.name?.charAt(0) || "?"}
                  size="sm"
                />
                {isOnline && (
                  <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium text-gray-900">
                  {participant.name || "Anonymous"}
                </p>
                {participant.role === "supervisor" && (
                  <Badge variant="outline" size="sm">
                    Supervisor
                  </Badge>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


