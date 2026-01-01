import React from "react";
import { Badge } from "@/components/ui";
import { InfoCircledIcon } from "@radix-ui/react-icons";

interface RoomHeaderProps {
  roomName: string;
  roomType: string;
  participantCount?: number;
  onShowInfo?: () => void;
}

export function RoomHeader({
  roomName,
  roomType,
  participantCount,
  onShowInfo,
}: RoomHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-gray-200 bg-white p-4">
      <div className="flex-1">
        <h2 className="text-lg font-semibold text-gray-900">
          {roomName}
        </h2>
        <div className="flex items-center gap-2 mt-1">
          {roomType === "peer_group" && (
            <Badge variant="outline" size="sm">
              Group Supervision
            </Badge>
          )}
          {participantCount && (
            <span className="text-sm text-gray-600">
              {participantCount} participant{participantCount !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>

      {onShowInfo && (
        <button
          onClick={onShowInfo}
          className="rounded-full p-2 text-gray-600 hover:bg-gray-100"
          aria-label="Room info"
        >
          <InfoCircledIcon className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}


