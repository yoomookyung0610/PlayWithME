# 놀자고 — 구현 계획서

> 최종 업데이트: 2026-05-17

---

## 프로젝트 개요

- **프로젝트명**: 놀자고
- **대상 사용자**: 같이 놀 사람을 찾는 학생들
- **핵심 기능**: 활동 모집 글 작성 / 참가 신청 / 친구 시스템

---

## 기술 스택

| 영역 | 기술 |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| UI | Tailwind CSS + shadcn/ui |
| 테마 | next-themes (라이트 기본 / 다크모드 설정) |
| DB / Backend | Supabase (PostgreSQL + Realtime) |
| 인증 + 친구동기화 | Kakao OAuth (Supabase Auth + 카카오 소셜 API) |
| i18n | next-intl (한국어 / 영어) |
| 배포 | Vercel |

---

## 페이지 구조

```
/              → 피드 (공개 + 친구 공개 활동 목록)
/create        → 활동 모집 글 작성
/activity/[id] → 활동 상세 + 참가 신청
/activity/[id]/chat → 참가 확정자 채팅방
/friends       → 친구 목록 / 친구 추가 (아이디 검색)
/profile/[id]  → 유저 프로필
/my            → 내 활동 (만든 것 / 신청한 것)
/notifications → 알림 센터
/settings      → 다크모드, 언어 설정
/login         → 카카오 로그인
```

---

## DB 스키마

### users
```
id, kakao_id, username(고유 아이디), nickname,
school, grade, bio, photo_url, created_at
```

### friendships
```
id, user_id, friend_id,
source (kakao_sync | manual),
is_close_friend (bool),   ← 사용자가 직접 지정
status (pending | accepted),
created_at
```

### activities
```
id, host_id, title, category,
description, location, date, max_participants,
visibility (public | friends | close_friends),
join_type (auto | approval),
status (open | closed | done),
created_at
```

### participants
```
id, activity_id, user_id,
status (pending | approved | rejected | auto_joined),
created_at
```

### messages
```
id, activity_id, user_id, content, created_at
(Supabase Realtime 구독)
```

### notifications
```
id, user_id, type, content, read (bool), created_at
```

---

## 친구 시스템 흐름

1. **카카오 로그인** → 카카오 소셜 API로 친구 목록 조회
   → 앱에 이미 가입된 카카오 친구는 자동으로 친구 추가 (`source: kakao_sync`)
2. **아이디 검색** → `/friends`에서 `username` 검색 → 친구 신청 → 상대 수락
3. **친한친구 지정** → 친구 목록에서 별표(★) 눌러 `is_close_friend: true` 설정

---

## 모집 글 작성 시 설정 항목

| 항목 | 선택지 |
|---|---|
| 카테고리 | 오프라인 / 온라인 / 스터디 / 기타 |
| 날짜 & 시간 | 날짜 피커 |
| 장소 | 텍스트 입력 (오프라인일 때) |
| 최대 인원 | 숫자 입력 |
| 공개 범위 | 전체 공개 / 친구만 / 친한친구만 |
| 참가 방식 | 자동 참가 / 신청 후 승인 |

---

## UI / 테마 방향

- **기본 테마**: 라이트 모드, 밝고 생동감 있는 분위기
- **다크모드**: `/settings`에서 토글, `next-themes`로 시스템 설정 연동
- **레이아웃**: 모바일 퍼스트
- **하단 네비게이션**: 피드 / 만들기 / 친구 / 알림 / 마이

---

## 구현 순서 (Phase)

| Phase | 내용 | 상태 |
|---|---|---|
| 1 | 프로젝트 세팅, Supabase 연결, 카카오 OAuth | ⬜ 대기 |
| 2 | 피드 페이지, 모집 글 작성/상세 | ⬜ 대기 |
| 3 | 친구 시스템 (카카오 동기화 + 아이디 검색) | ⬜ 대기 |
| 4 | 참가 신청 / 승인 플로우 | ⬜ 대기 |
| 5 | 실시간 채팅 + 알림 | ⬜ 대기 |
| 6 | 다크모드, i18n, 설정 페이지 | ⬜ 대기 |

---

## 변경 이력

| 날짜 | 내용 |
|---|---|
| 2026-05-16 | 초안 작성 및 전체 계획 확정 |
| 2026-05-16 | 스토리 기능 추가, 다크모드 밝기 개선 |
| 2026-05-16 | 피드 탭 분리: 전체(공개) / 친구(친구·친한친구 모집글) |
| 2026-05-17 | 프로젝트명 "Play With Me" → "놀자고" 변경 |
