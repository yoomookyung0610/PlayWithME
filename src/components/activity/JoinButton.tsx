"use client";

import Link from "next/link";
import { toast } from "sonner";
import type { ActivityJoinType, ParticipantStatus } from "@/lib/supabase/types";

type JoinButtonProps = {
  activityId: string;
  locale: string;
  joinType: ActivityJoinType;
  isFull: boolean;
  myStatus: ParticipantStatus | null | undefined;
};

export function JoinButton({
  activityId,
  locale,
  joinType,
  isFull,
  myStatus,
}: JoinButtonProps) {
  const isKo = locale === "ko";
  const isJoined = myStatus === "auto_joined" || myStatus === "approved";
  const isPending = myStatus === "pending";

  const handleJoin = () => {
    toast.info(isKo ? "로그인 후 참가 신청이 가능해요!" : "Please login to join!");
  };

  if (isJoined) {
    return (
      <Link href={`/${locale}/activity/${activityId}/chat`}
        className="block w-full text-center font-bold py-4 rounded-2xl text-[15px] transition-all active:scale-95"
        style={{ background: "#F97316", color: "white", boxShadow: "0 0 20px #F9731650" }}>
        💬 {isKo ? "채팅방 입장" : "Enter Chat"}
      </Link>
    );
  }

  if (isPending) {
    return (
      <button disabled
        className="w-full font-bold py-4 rounded-2xl text-[15px] cursor-not-allowed"
        style={{ background: "#FBBF2420", color: "#FBBF24", border: "1px solid #FBBF2440" }}>
        ⏳ {isKo ? "승인 대기 중" : "Waiting for approval"}
      </button>
    );
  }

  if (isFull) {
    return (
      <button disabled
        className="w-full font-bold py-4 rounded-2xl text-[15px] cursor-not-allowed"
        style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}>
        {isKo ? "마감된 활동이에요" : "This activity is full"}
      </button>
    );
  }

  return (
    <button onClick={handleJoin}
      className="w-full font-bold py-4 rounded-2xl text-[15px] transition-all active:scale-95 hover:opacity-90"
      style={{ background: "#F97316", color: "white", boxShadow: "0 0 16px #F9731640" }}>
      {joinType === "auto"
        ? isKo ? "⚡ 바로 참가하기" : "⚡ Join Now"
        : isKo ? "✋ 참가 신청하기" : "✋ Request to Join"}
    </button>
  );
}
