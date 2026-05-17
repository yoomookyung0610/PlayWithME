"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Search, Star, RefreshCw, UserPlus, Check } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BottomNav } from "@/components/layout/BottomNav";
import { mockFriends, mockUsers } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function FriendsPage() {
  const params = useParams();
  const locale = params.locale as string;
  const isKo = locale === "ko";

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<(typeof mockUsers)[0] | null>(null);
  const [searched, setSearched] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [closeFriends, setCloseFriends] = useState<Set<string>>(
    new Set(mockFriends.filter((f) => f.is_close_friend).map((f) => f.friend_id))
  );

  const allFriends = mockFriends;
  const starredFriends = allFriends.filter((f) => closeFriends.has(f.friend_id));

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    setSearched(true);
    const found = mockUsers.find(
      (u) => u.username === searchQuery.trim() && u.id !== "user-1"
    );
    setSearchResult(found ?? null);
  };

  const handleSync = async () => {
    setSyncing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSyncing(false);
    toast.success(
      isKo
        ? "카카오 친구 동기화 완료! (데모)"
        : "Kakao friends synced! (Demo)"
    );
  };

  const toggleCloseFriend = (friendId: string) => {
    const next = new Set(closeFriends);
    if (next.has(friendId)) {
      next.delete(friendId);
      toast.info(isKo ? "친한친구에서 해제했어요" : "Removed from close friends");
    } else {
      next.add(friendId);
      toast.success(isKo ? "친한친구로 추가했어요 ⭐" : "Added to close friends ⭐");
    }
    setCloseFriends(next);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-md mx-auto flex items-center h-14 px-4">
          <h1 className="font-bold text-lg">{isKo ? "친구" : "Friends"}</h1>
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-24">
        {/* Search */}
        <div className="bg-card rounded-2xl p-4 mb-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            {isKo ? "아이디로 친구 찾기" : "Find by Username"}
          </p>
          <div className="flex gap-2">
            <Input
              placeholder={isKo ? "@아이디 입력" : "@username"}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearched(false);
                setSearchResult(null);
              }}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="border-0 bg-muted rounded-xl focus-visible:ring-1 focus-visible:ring-primary"
            />
            <Button
              onClick={handleSearch}
              size="icon"
              className="rounded-xl shrink-0"
            >
              <Search size={18} />
            </Button>
          </div>

          {searched && (
            <div className="mt-3">
              {searchResult ? (
                <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/20 text-primary font-bold">
                      {searchResult.nickname[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-bold text-foreground text-sm">
                      {searchResult.nickname}
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      @{searchResult.username} · {searchResult.school}
                    </p>
                  </div>
                  <Button size="sm" className="rounded-xl text-xs">
                    <UserPlus size={14} className="mr-1" />
                    {isKo ? "추가" : "Add"}
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-2">
                  {isKo ? "해당 아이디의 사용자를 찾을 수 없어요" : "User not found"}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Kakao Sync */}
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/10 dark:to-amber-900/10 rounded-2xl p-4 mb-4 border border-yellow-200/50 dark:border-yellow-800/30">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💛</span>
            <div className="flex-1">
              <p className="font-bold text-foreground text-sm mb-0.5">
                {isKo ? "카카오 친구 동기화" : "Sync Kakao Friends"}
              </p>
              <p className="text-[12px] text-muted-foreground mb-3">
                {isKo
                  ? "카카오톡 친구 중 앱에 가입한 친구를 자동으로 추가해요"
                  : "Auto-add Kakao friends who joined 놀자고"}
              </p>
              <Button
                size="sm"
                variant="secondary"
                onClick={handleSync}
                disabled={syncing}
                className="rounded-xl bg-[#FEE500] hover:bg-[#F0D800] text-[#3C1E1E] font-bold border-0"
              >
                <RefreshCw
                  size={14}
                  className={cn("mr-1.5", syncing && "animate-spin")}
                />
                {syncing
                  ? isKo
                    ? "동기화 중..."
                    : "Syncing..."
                  : isKo
                  ? "동기화하기"
                  : "Sync Now"}
              </Button>
            </div>
          </div>
        </div>

        {/* Friends tabs */}
        <Tabs defaultValue="all">
          <TabsList className="w-full rounded-xl mb-4">
            <TabsTrigger value="all" className="flex-1 rounded-lg">
              {isKo ? `전체 (${allFriends.length})` : `All (${allFriends.length})`}
            </TabsTrigger>
            <TabsTrigger value="close" className="flex-1 rounded-lg">
              ⭐{" "}
              {isKo
                ? `친한친구 (${starredFriends.length})`
                : `Close (${starredFriends.length})`}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-2 mt-0">
            {allFriends.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p className="text-3xl mb-2">👥</p>
                <p className="text-sm">{isKo ? "아직 친구가 없어요" : "No friends yet"}</p>
              </div>
            ) : (
              allFriends.map((friendship) => (
                <div
                  key={friendship.id}
                  className="flex items-center gap-3 bg-card p-3 rounded-2xl"
                >
                  <Avatar className="h-11 w-11">
                    <AvatarFallback className="bg-primary/20 text-primary font-bold">
                      {friendship.friend?.nickname[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="font-bold text-foreground text-sm truncate">
                        {friendship.friend?.nickname}
                      </p>
                      {friendship.source === "kakao_sync" && (
                        <span className="text-[10px] bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 px-1.5 py-0.5 rounded-full font-semibold shrink-0">
                          K
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] text-muted-foreground truncate">
                      @{friendship.friend?.username} · {friendship.friend?.school}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleCloseFriend(friendship.friend_id)}
                    className={cn(
                      "p-2 rounded-full transition-all",
                      closeFriends.has(friendship.friend_id)
                        ? "text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20"
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    <Star
                      size={18}
                      fill={
                        closeFriends.has(friendship.friend_id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>
                </div>
              ))
            )}
          </TabsContent>

          <TabsContent value="close" className="space-y-2 mt-0">
            {starredFriends.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p className="text-3xl mb-2">⭐</p>
                <p className="text-sm">
                  {isKo
                    ? "친한친구를 별표로 지정해보세요"
                    : "Star friends to mark as close"}
                </p>
              </div>
            ) : (
              starredFriends.map((friendship) => (
                <div
                  key={friendship.id}
                  className="flex items-center gap-3 bg-card p-3 rounded-2xl"
                >
                  <Avatar className="h-11 w-11 ring-2 ring-yellow-400">
                    <AvatarFallback className="bg-yellow-100 text-yellow-700 font-bold">
                      {friendship.friend?.nickname[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-bold text-foreground text-sm">
                      {friendship.friend?.nickname}
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      {friendship.friend?.school} · {friendship.friend?.grade}
                    </p>
                  </div>
                  <Check size={16} className="text-yellow-500" />
                </div>
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav locale={locale} />
    </div>
  );
}
