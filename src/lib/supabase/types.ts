export type UserProfile = {
  id: string;
  kakao_id: string | null;
  username: string;
  nickname: string;
  school: string | null;
  grade: string | null;
  bio: string | null;
  photo_url: string | null;
  created_at: string;
};

export type ActivityCategory = "offline" | "online" | "study" | "other";
export type ActivityVisibility = "public" | "friends" | "close_friends";
export type ActivityJoinType = "auto" | "approval";
export type ActivityStatus = "open" | "closed" | "done";

export type Activity = {
  id: string;
  host_id: string;
  title: string;
  category: ActivityCategory;
  description: string;
  location: string | null;
  city: string;
  date: string;
  auto_delete_hours: number; // 1~6, 모임 시작 후 자동 삭제까지 시간
  max_participants: number;
  visibility: ActivityVisibility;
  join_type: ActivityJoinType;
  status: ActivityStatus;
  created_at: string;
  host?: UserProfile;
  participants_count?: number;
  my_status?: "pending" | "approved" | "rejected" | "auto_joined" | null;
};

export type ParticipantStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "auto_joined";

export type Participant = {
  id: string;
  activity_id: string;
  user_id: string;
  status: ParticipantStatus;
  created_at: string;
  user?: UserProfile;
};

export type FriendshipStatus = "pending" | "accepted";
export type FriendshipSource = "kakao_sync" | "manual";

export type Friendship = {
  id: string;
  user_id: string;
  friend_id: string;
  source: FriendshipSource;
  is_close_friend: boolean;
  status: FriendshipStatus;
  created_at: string;
  friend?: UserProfile;
};

export type NotificationType =
  | "join_request"
  | "join_approved"
  | "join_rejected"
  | "new_message"
  | "friend_request"
  | "friend_accepted";

export type Notification = {
  id: string;
  user_id: string;
  type: NotificationType;
  content: string;
  read: boolean;
  created_at: string;
  activity_id?: string;
};

export type Message = {
  id: string;
  activity_id: string;
  user_id: string;
  content: string;
  created_at: string;
  user?: UserProfile;
};
