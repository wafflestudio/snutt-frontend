import { Api, GetApiSpecsParameter } from '../..';
import { SuccessResponse } from '../../../response';
import {
  // 인증
  LoginLocalRequest,
  SocialLoginRequest,
  RegisterLocalRequest,
  RefreshRequest,
  LogoutRequest,
  TokenResponse,
  // 유저
  UserResponse,
  UpdateUserRequest,
  AuthProvidersResponse,
  SocialTokenRequest,
  AttachLocalRequest,
  ChangePasswordRequest,
  ChangePasswordResponse,
  // 시간표
  TimetableBriefResponse,
  TimetableResponse,
  TimetableAddRequest,
  TimetableModifyRequest,
  TimetableModifyThemeRequest,
  TimetableLectureAddRequest,
  TimetableLectureModifyRequest,
  CustomTimetableLectureAddRequest,
  ResetLectureRequestBody,
  // 강의 검색
  LectureSearchRequest,
  CursorPageLectureResponse,
  // 강의평
  CourseEvaluationDetailsResponse,
  CourseDetailResponse,
  CursorPageEvaluationResponse,
  EvaluationResponse,
  EvaluationWriteRequestBody,
  EvaluationUpdateRequestBody,
  EvaluationReportRequestBody,
  EvaluationTagResponse,
  CursorPageCourseResponse,
  TakenLectureResponse,
  // 비밀번호 재설정 · 아이디 찾기
  RequestPasswordResetRequest,
  RequestPasswordResetResponse,
  VerifyPasswordResetCodeRequest,
  VerifyPasswordResetCodeResponse,
  ConfirmPasswordResetRequest,
  FindIdRequest,
  // 이메일 인증
  SendVerificationEmailRequest,
  VerificationCodeRequest,
  EmailVerificationResultResponse,
  // 즐겨찾기
  BookmarkResponse,
  BuildingResponse,
  // 빈자리 알림
  VacancyNotificationLecturesResponse,
  // 알림
  CursorPageNotificationResponse,
  NotificationCountResponse,
  // 검색 태그 / 학기 / 수강편람
  TagListResponse,
  CourseTagListResponse,
  CoursebookResponse,
  SemesterStatusResponse,
  // 테마
  ThemeResponse,
  ThemeAddRequest,
  ThemeModifyRequest,
  // 테마 마켓
  ThemePublishRequest,
  ThemePublicationResponse,
  CursorPageThemePublicationResponse,
  // 친구
  FriendRequest,
  FriendResponse,
  UpdateFriendDisplayNameRequest,
  FriendRequestLinkResponse,
  YearAndSemesterResponse,
  // 피드백
  FeedbackPostRequest,
} from './schemas';

type AuthProvider = AuthProvidersResponse['authProviders'][number];

/** 친구 목록의 상태. ACTIVE: 친구, REQUESTED: 받은 요청, REQUESTING: 보낸 요청 */
type FriendState = 'ACTIVE' | 'REQUESTED' | 'REQUESTING';

const toQueryString = (query?: Record<string, string | undefined>) => {
  const entries = Object.entries(query ?? {}).filter((entry): entry is [string, string] => entry[1] !== undefined);
  return entries.length > 0 ? `?${new URLSearchParams(entries)}` : '';
};

export const getSnuttTimetableV2Apis = ({ callWithToken, callWithoutToken }: GetApiSpecsParameter) =>
  ({
    // ── 인증 ─────────────────────────────────────────────────────────────────
    'POST /v2/auth/login': ({ body }: { body: LoginLocalRequest }) =>
      callWithoutToken<SuccessResponse<TokenResponse>>({
        method: 'post',
        path: '/v2/auth/login',
        body,
      }),
    'POST /v2/auth/login/:provider': ({
      body,
      params,
    }: {
      body: SocialLoginRequest;
      params: { provider: AuthProvider };
    }) =>
      callWithoutToken<SuccessResponse<TokenResponse>>({
        method: 'post',
        path: `/v2/auth/login/${params.provider}`,
        body,
      }),
    'POST /v2/auth/register': ({ body }: { body: RegisterLocalRequest }) =>
      callWithoutToken<SuccessResponse<TokenResponse>>({
        method: 'post',
        path: '/v2/auth/register',
        body,
      }),
    // refresh token 은 쓸 때마다 새것으로 바뀌고, 쓴 것은 다시 쓸 수 없다
    'POST /v2/auth/refresh': ({ body }: { body: RefreshRequest }) =>
      callWithoutToken<SuccessResponse<TokenResponse>>({
        method: 'post',
        path: '/v2/auth/refresh',
        body,
      }),
    // refresh token 을 폐기한다. 응답 본문은 없다
    'POST /v2/auth/logout': ({ body }: { body: LogoutRequest }) =>
      callWithoutToken<SuccessResponse<never>>({
        method: 'post',
        path: '/v2/auth/logout',
        body,
      }),
    // 비밀번호 재설정 1단계: 아이디로 이메일 확인 및 인증코드 전송. 응답에 가린 이메일을 돌려준다
    'POST /v2/auth/password/reset/request': ({ body }: { body: RequestPasswordResetRequest }) =>
      callWithoutToken<SuccessResponse<RequestPasswordResetResponse>>({
        method: 'post',
        path: '/v2/auth/password/reset/request',
        body,
      }),
    // 비밀번호 재설정 2단계: 인증코드 확인. 성공하면 resetToken 을 돌려준다
    'POST /v2/auth/password/reset/verify': ({ body }: { body: VerifyPasswordResetCodeRequest }) =>
      callWithoutToken<SuccessResponse<VerifyPasswordResetCodeResponse>>({
        method: 'post',
        path: '/v2/auth/password/reset/verify',
        body,
      }),
    // 비밀번호 재설정 3단계: resetToken 과 새 비밀번호로 재설정. 응답 본문 없음
    'POST /v2/auth/password/reset/confirm': ({ body }: { body: ConfirmPasswordResetRequest }) =>
      callWithoutToken<SuccessResponse<never>>({
        method: 'post',
        path: '/v2/auth/password/reset/confirm',
        body,
      }),
    // 아이디 찾기: 이메일로 아이디를 전송한다. 응답 본문 없음
    'POST /v2/auth/id/find': ({ body }: { body: FindIdRequest }) =>
      callWithoutToken<SuccessResponse<never>>({
        method: 'post',
        path: '/v2/auth/id/find',
        body,
      }),

    // ── 유저 ─────────────────────────────────────────────────────────────────
    'GET /v2/users/me': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<UserResponse>>({
        method: 'get',
        path: `/v2/users/me`,
        token,
      }),
    'PATCH /v2/users/me': ({ token, body }: { token: string; body: UpdateUserRequest }) =>
      callWithToken<SuccessResponse<UserResponse>>({
        method: 'patch',
        path: `/v2/users/me`,
        body,
        token,
      }),
    'DELETE /v2/users/me': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'delete',
        path: `/v2/users/me`,
        token,
      }),
    'POST /v2/users/me/social/:provider': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: SocialTokenRequest;
      params: { provider: AuthProvider };
    }) =>
      callWithToken<SuccessResponse<AuthProvidersResponse>>({
        method: 'post',
        path: `/v2/users/me/social/${params.provider}`,
        body,
        token,
      }),
    'DELETE /v2/users/me/social/:provider': ({
      token,
      params,
    }: {
      token: string;
      params: { provider: AuthProvider };
    }) =>
      callWithToken<SuccessResponse<AuthProvidersResponse>>({
        method: 'delete',
        path: `/v2/users/me/social/${params.provider}`,
        token,
      }),
    /** 이메일 인증 메일 보내기. 강의평은 인증한 사용자만 쓸 수 있다 */
    'POST /v2/users/me/email/verification': ({ token, body }: { token: string; body: SendVerificationEmailRequest }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'post',
        path: '/v2/users/me/email/verification',
        body,
        token,
      }),
    /** 메일로 받은 인증번호 확인 */
    'POST /v2/users/me/email/verification/code': ({ token, body }: { token: string; body: VerificationCodeRequest }) =>
      callWithToken<SuccessResponse<EmailVerificationResultResponse>>({
        method: 'post',
        path: '/v2/users/me/email/verification/code',
        body,
        token,
      }),
    'POST /v2/users/me/password': ({ token, body }: { token: string; body: AttachLocalRequest }) =>
      callWithToken<SuccessResponse<AuthProvidersResponse>>({
        method: 'post',
        path: `/v2/users/me/password`,
        body,
        token,
      }),
    'PATCH /v2/users/me/password': ({ token, body }: { token: string; body: ChangePasswordRequest }) =>
      callWithToken<SuccessResponse<ChangePasswordResponse>>({
        method: 'patch',
        path: `/v2/users/me/password`,
        body,
        token,
      }),

    // ── 시간표 ───────────────────────────────────────────────────────────────
    'GET /v2/timetables': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<TimetableBriefResponse[]>>({
        method: 'get',
        path: `/v2/timetables`,
        token,
      }),
    'POST /v2/timetables': ({ token, body }: { token: string; body: TimetableAddRequest }) =>
      callWithToken<SuccessResponse<TimetableBriefResponse[]>>({
        method: 'post',
        path: `/v2/timetables`,
        body,
        token,
      }),
    'GET /v2/timetables/recent': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<TimetableResponse>>({
        method: 'get',
        path: `/v2/timetables/recent`,
        token,
      }),
    'GET /v2/timetables/:timetableId': ({ token, params }: { token: string; params: { timetableId: string } }) =>
      callWithToken<SuccessResponse<TimetableResponse>>({
        method: 'get',
        path: `/v2/timetables/${params.timetableId}`,
        token,
      }),
    'PATCH /v2/timetables/:timetableId': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: TimetableModifyRequest;
      params: { timetableId: string };
    }) =>
      callWithToken<SuccessResponse<TimetableBriefResponse[]>>({
        method: 'patch',
        path: `/v2/timetables/${params.timetableId}`,
        body,
        token,
      }),
    'DELETE /v2/timetables/:timetableId': ({ token, params }: { token: string; params: { timetableId: string } }) =>
      callWithToken<SuccessResponse<TimetableBriefResponse[]>>({
        method: 'delete',
        path: `/v2/timetables/${params.timetableId}`,
        token,
      }),
    'GET /v2/timetables/:year/:semester': ({
      token,
      params,
    }: {
      token: string;
      params: { year: string; semester: string };
    }) =>
      callWithToken<SuccessResponse<TimetableResponse[]>>({
        method: 'get',
        path: `/v2/timetables/${params.year}/${params.semester}`,
        token,
      }),
    'PUT /v2/timetables/:timetableId/primary': ({
      token,
      params,
    }: {
      token: string;
      params: { timetableId: string };
    }) =>
      callWithToken<SuccessResponse<TimetableBriefResponse[]>>({
        method: 'put',
        path: `/v2/timetables/${params.timetableId}/primary`,
        token,
      }),
    'DELETE /v2/timetables/:timetableId/primary': ({
      token,
      params,
    }: {
      token: string;
      params: { timetableId: string };
    }) =>
      callWithToken<SuccessResponse<TimetableBriefResponse[]>>({
        method: 'delete',
        path: `/v2/timetables/${params.timetableId}/primary`,
        token,
      }),
    'POST /v2/timetables/:timetableId/copy': ({ token, params }: { token: string; params: { timetableId: string } }) =>
      callWithToken<SuccessResponse<TimetableBriefResponse[]>>({
        method: 'post',
        path: `/v2/timetables/${params.timetableId}/copy`,
        token,
      }),
    'PUT /v2/timetables/:timetableId/theme': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: TimetableModifyThemeRequest;
      params: { timetableId: string };
    }) =>
      callWithToken<SuccessResponse<TimetableResponse>>({
        method: 'put',
        path: `/v2/timetables/${params.timetableId}/theme`,
        body,
        token,
      }),

    // ── 시간표 강의 ──────────────────────────────────────────────────────────
    'POST /v2/timetables/:timetableId/lectures': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: TimetableLectureAddRequest;
      params: { timetableId: string };
    }) =>
      callWithToken<SuccessResponse<TimetableResponse>>({
        method: 'post',
        path: `/v2/timetables/${params.timetableId}/lectures`,
        body,
        token,
      }),
    'POST /v2/timetables/:timetableId/lectures/custom': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: CustomTimetableLectureAddRequest;
      params: { timetableId: string };
    }) =>
      callWithToken<SuccessResponse<TimetableResponse>>({
        method: 'post',
        path: `/v2/timetables/${params.timetableId}/lectures/custom`,
        body,
        token,
      }),
    'PATCH /v2/timetables/:timetableId/lectures/:timetableLectureId': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: TimetableLectureModifyRequest;
      params: { timetableId: string; timetableLectureId: string };
    }) =>
      callWithToken<SuccessResponse<TimetableResponse>>({
        method: 'patch',
        path: `/v2/timetables/${params.timetableId}/lectures/${params.timetableLectureId}`,
        body,
        token,
      }),
    'DELETE /v2/timetables/:timetableId/lectures/:timetableLectureId': ({
      token,
      params,
    }: {
      token: string;
      params: { timetableId: string; timetableLectureId: string };
    }) =>
      callWithToken<SuccessResponse<TimetableResponse>>({
        method: 'delete',
        path: `/v2/timetables/${params.timetableId}/lectures/${params.timetableLectureId}`,
        token,
      }),
    'POST /v2/timetables/:timetableId/lectures/:timetableLectureId/reset': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: ResetLectureRequestBody;
      params: { timetableId: string; timetableLectureId: string };
    }) =>
      callWithToken<SuccessResponse<TimetableResponse>>({
        method: 'post',
        path: `/v2/timetables/${params.timetableId}/lectures/${params.timetableLectureId}/reset`,
        body,
        token,
      }),

    // ── 강의 검색 ────────────────────────────────────────────────────────────
    'POST /v2/lectures/search': ({ body }: { body: LectureSearchRequest }) =>
      callWithoutToken<SuccessResponse<CursorPageLectureResponse>>({
        method: 'post',
        path: '/v2/lectures/search',
        body,
      }),

    // ── 강의평 ───────────────────────────────────────────────────────────────
    // 강의평은 강좌(courseId, 같은 과목 · 교수의 여러 학기 강의를 묶은 것) 단위로 모인다. 쓸 때만 강의(lectureId)를 고른다
    /** 강좌와 그 강좌의 학기별 강의. 강의평을 쓸 학기(강의)를 고를 때 쓴다. 강의마다 내 강의평이 있는지(myEvaluationExists)가 온다 */
    'GET /v2/courses/:courseId': ({ token, params }: { token: string; params: { courseId: string } }) =>
      callWithToken<SuccessResponse<CourseDetailResponse>>({
        method: 'get',
        path: `/v2/courses/${params.courseId}`,
        token,
      }),
    'GET /v2/courses/:courseId/evaluation-summary': ({
      token,
      params,
    }: {
      token: string;
      params: { courseId: string };
    }) =>
      callWithToken<SuccessResponse<CourseEvaluationDetailsResponse>>({
        method: 'get',
        path: `/v2/courses/${params.courseId}/evaluation-summary`,
        token,
      }),
    'GET /v2/courses/:courseId/evaluations': ({
      token,
      params,
      query,
    }: {
      token: string;
      params: { courseId: string };
      query?: { cursor?: string; sort?: 'LATEST' | 'RECOMMENDED'; year?: string; semester?: string };
    }) =>
      callWithToken<SuccessResponse<CursorPageEvaluationResponse>>({
        method: 'get',
        path: `/v2/courses/${params.courseId}/evaluations${toQueryString(query)}`,
        token,
      }),
    'GET /v2/courses/:courseId/evaluations/me': ({ token, params }: { token: string; params: { courseId: string } }) =>
      callWithToken<SuccessResponse<EvaluationResponse[]>>({
        method: 'get',
        path: `/v2/courses/${params.courseId}/evaluations/me`,
        token,
      }),
    'POST /v2/lectures/:lectureId/evaluations': ({
      token,
      params,
      body,
    }: {
      token: string;
      params: { lectureId: string };
      body: EvaluationWriteRequestBody;
    }) =>
      callWithToken<SuccessResponse<EvaluationResponse>>({
        method: 'post',
        path: `/v2/lectures/${params.lectureId}/evaluations`,
        body,
        token,
      }),
    'PATCH /v2/evaluations/:evaluationId': ({
      token,
      params,
      body,
    }: {
      token: string;
      params: { evaluationId: string };
      body: EvaluationUpdateRequestBody;
    }) =>
      callWithToken<SuccessResponse<EvaluationResponse>>({
        method: 'patch',
        path: `/v2/evaluations/${params.evaluationId}`,
        body,
        token,
      }),
    'DELETE /v2/evaluations/:evaluationId': ({ token, params }: { token: string; params: { evaluationId: string } }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'delete',
        path: `/v2/evaluations/${params.evaluationId}`,
        token,
      }),
    'POST /v2/evaluations/:evaluationId/like': ({
      token,
      params,
    }: {
      token: string;
      params: { evaluationId: string };
    }) =>
      callWithToken<SuccessResponse<EvaluationResponse>>({
        method: 'post',
        path: `/v2/evaluations/${params.evaluationId}/like`,
        token,
      }),
    'DELETE /v2/evaluations/:evaluationId/like': ({
      token,
      params,
    }: {
      token: string;
      params: { evaluationId: string };
    }) =>
      callWithToken<SuccessResponse<EvaluationResponse>>({
        method: 'delete',
        path: `/v2/evaluations/${params.evaluationId}/like`,
        token,
      }),
    'POST /v2/evaluations/:evaluationId/report': ({
      token,
      params,
      body,
    }: {
      token: string;
      params: { evaluationId: string };
      body: EvaluationReportRequestBody;
    }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'post',
        path: `/v2/evaluations/${params.evaluationId}/report`,
        body,
        token,
      }),
    /** 강의평 탭의 둘러보기 태그(최신, 추천, 꿀강 등). 제목 · 설명은 서버가 준다 */
    'GET /v2/evaluations/tags': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<EvaluationTagResponse[]>>({
        method: 'get',
        path: '/v2/evaluations/tags',
        token,
      }),
    /** 태그의 강의평 목록. cursor 기반 */
    'GET /v2/evaluations/tags/:tag': ({
      token,
      params,
      query,
    }: {
      token: string;
      params: { tag: string };
      query?: { cursor?: string };
    }) =>
      callWithToken<SuccessResponse<CursorPageEvaluationResponse>>({
        method: 'get',
        path: `/v2/evaluations/tags/${params.tag}${toQueryString(query)}`,
        token,
      }),
    /** 내가 쓴 강의평 전체. cursor 기반 */
    'GET /v2/evaluations/me': ({ token, query }: { token: string; query?: { cursor?: string } }) =>
      callWithToken<SuccessResponse<CursorPageEvaluationResponse>>({
        method: 'get',
        path: `/v2/evaluations/me${toQueryString(query)}`,
        token,
      }),
    /**
     * 강좌 검색 (강의평 탭). 강의명 · 교수명으로 찾는다. cursor 기반.
     * 거르는 값(분류 · 학과 등)은 명세에서 배열이지만 지금은 값 하나만 보낼 수 있다
     */
    'GET /v2/courses': ({
      token,
      query,
    }: {
      token: string;
      query?: {
        query?: string;
        cursor?: string;
        classification?: string;
        department?: string;
        academicYear?: string;
        credit?: string;
        category?: string;
        categoryPre2025?: string;
        year?: string;
        semester?: string;
      };
    }) =>
      callWithToken<SuccessResponse<CursorPageCourseResponse>>({
        method: 'get',
        path: `/v2/courses${toQueryString(query)}`,
        token,
      }),
    /** 최근 학기에 수강한 강의. excludeEvaluated=true 면 강의평을 쓴 강의를 뺀다 */
    'GET /v2/users/me/lectures/latest': ({
      token,
      query,
    }: {
      token: string;
      query?: { excludeEvaluated?: 'true' | 'false' };
    }) =>
      callWithToken<SuccessResponse<TakenLectureResponse[]>>({
        method: 'get',
        path: `/v2/users/me/lectures/latest${toQueryString(query)}`,
        token,
      }),

    // ── 즐겨찾기 ─────────────────────────────────────────────────────────────
    'GET /v2/bookmarks': ({ token, query }: { token: string; query: { year: string; semester: string } }) =>
      callWithToken<SuccessResponse<BookmarkResponse>>({
        method: 'get',
        path: `/v2/bookmarks${toQueryString(query)}`,
        token,
      }),
    'POST /v2/bookmarks/lectures/:lectureId': ({ token, params }: { token: string; params: { lectureId: string } }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'post',
        path: `/v2/bookmarks/lectures/${params.lectureId}`,
        token,
      }),
    'DELETE /v2/bookmarks/lectures/:lectureId': ({ token, params }: { token: string; params: { lectureId: string } }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'delete',
        path: `/v2/bookmarks/lectures/${params.lectureId}`,
        token,
      }),
    'GET /v2/bookmarks/lectures/:lectureId/state': ({
      token,
      params,
    }: {
      token: string;
      params: { lectureId: string };
    }) =>
      callWithToken<SuccessResponse<boolean>>({
        method: 'get',
        path: `/v2/bookmarks/lectures/${params.lectureId}/state`,
        token,
      }),

    // ── 빈자리 알림 ──────────────────────────────────────────────────────────
    'GET /v2/vacancy-notifications/lectures': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<VacancyNotificationLecturesResponse>>({
        method: 'get',
        path: `/v2/vacancy-notifications/lectures`,
        token,
      }),
    'POST /v2/vacancy-notifications/lectures/:lectureId': ({
      token,
      params,
    }: {
      token: string;
      params: { lectureId: string };
    }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'post',
        path: `/v2/vacancy-notifications/lectures/${params.lectureId}`,
        token,
      }),
    'DELETE /v2/vacancy-notifications/lectures/:lectureId': ({
      token,
      params,
    }: {
      token: string;
      params: { lectureId: string };
    }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'delete',
        path: `/v2/vacancy-notifications/lectures/${params.lectureId}`,
        token,
      }),
    'GET /v2/vacancy-notifications/lectures/:lectureId/state': ({
      token,
      params,
    }: {
      token: string;
      params: { lectureId: string };
    }) =>
      callWithToken<SuccessResponse<boolean>>({
        method: 'get',
        path: `/v2/vacancy-notifications/lectures/${params.lectureId}/state`,
        token,
      }),

    // ── 알림 ─────────────────────────────────────────────────────────────────
    'GET /v2/notifications': ({
      token,
      query,
    }: {
      token: string;
      query?: { cursor?: string; limit?: string; explicit?: 'true' | 'false' };
    }) =>
      callWithToken<SuccessResponse<CursorPageNotificationResponse>>({
        method: 'get',
        path: `/v2/notifications${toQueryString(query)}`,
        token,
      }),
    'GET /v2/notifications/count': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<NotificationCountResponse>>({
        method: 'get',
        path: `/v2/notifications/count`,
        token,
      }),

    // ── 피드백 ───────────────────────────────────────────────────────────────
    // 앱의 `개발자 괴롭히기`. 응답 본문은 없다 (명세)
    'POST /v2/feedback': ({ token, body }: { token: string; body: FeedbackPostRequest }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'post',
        path: `/v2/feedback`,
        body,
        token,
      }),

    // ── 검색 태그 ────────────────────────────────────────────────────────────
    'GET /v2/tags/:year/:semester': ({
      token,
      params,
    }: {
      token: string;
      params: { year: string; semester: string };
    }) =>
      callWithToken<SuccessResponse<TagListResponse>>({
        method: 'get',
        path: `/v2/tags/${params.year}/${params.semester}`,
        token,
      }),
    'GET /v2/tags/courses': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<CourseTagListResponse>>({
        method: 'get',
        path: '/v2/tags/courses',
        token,
      }),

    // ── 수강편람 / 학기 ──────────────────────────────────────────────────────
    'GET /v2/coursebooks': () =>
      callWithoutToken<SuccessResponse<CoursebookResponse[]>>({
        method: 'get',
        path: '/v2/coursebooks',
      }),
    'GET /v2/coursebooks/recent': () =>
      callWithoutToken<SuccessResponse<CoursebookResponse>>({
        method: 'get',
        path: '/v2/coursebooks/recent',
      }),
    'GET /v2/semesters/status': () =>
      callWithoutToken<SuccessResponse<SemesterStatusResponse>>({
        method: 'get',
        path: '/v2/semesters/status',
      }),

    // ── 건물 ─────────────────────────────────────────────────────────────────
    /** 강의 장소(`301-118` 등)를 쉼표로 이어 보내면 그 건물들을 돌려준다. 강의 상세의 지도에서 쓴다 */
    'GET /v2/buildings': ({ query }: { query: { places: string } }) =>
      callWithoutToken<SuccessResponse<BuildingResponse[]>>({
        method: 'get',
        path: `/v2/buildings${toQueryString(query)}`,
      }),

    // ── 테마 ─────────────────────────────────────────────────────────────────
    'GET /v2/themes': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<ThemeResponse[]>>({
        method: 'get',
        path: `/v2/themes`,
        token,
      }),
    'POST /v2/themes': ({ token, body }: { token: string; body: ThemeAddRequest }) =>
      callWithToken<SuccessResponse<ThemeResponse[]>>({
        method: 'post',
        path: `/v2/themes`,
        body,
        token,
      }),
    'GET /v2/themes/:themeId': ({ token, params }: { token: string; params: { themeId: string } }) =>
      callWithToken<SuccessResponse<ThemeResponse>>({
        method: 'get',
        path: `/v2/themes/${params.themeId}`,
        token,
      }),
    'PATCH /v2/themes/:themeId': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: ThemeModifyRequest;
      params: { themeId: string };
    }) =>
      callWithToken<SuccessResponse<ThemeResponse[]>>({
        method: 'patch',
        path: `/v2/themes/${params.themeId}`,
        body,
        token,
      }),
    'DELETE /v2/themes/:themeId': ({ token, params }: { token: string; params: { themeId: string } }) =>
      callWithToken<SuccessResponse<ThemeResponse[]>>({
        method: 'delete',
        path: `/v2/themes/${params.themeId}`,
        token,
      }),
    'POST /v2/themes/:themeId/copy': ({ token, params }: { token: string; params: { themeId: string } }) =>
      callWithToken<SuccessResponse<ThemeResponse[]>>({
        method: 'post',
        path: `/v2/themes/${params.themeId}/copy`,
        token,
      }),
    'POST /v2/themes/:themeId/default': ({ token, params }: { token: string; params: { themeId: string } }) =>
      callWithToken<SuccessResponse<ThemeResponse[]>>({
        method: 'post',
        path: `/v2/themes/${params.themeId}/default`,
        token,
      }),
    'DELETE /v2/themes/:themeId/default': ({ token, params }: { token: string; params: { themeId: string } }) =>
      callWithToken<SuccessResponse<ThemeResponse[]>>({
        method: 'delete',
        path: `/v2/themes/${params.themeId}/default`,
        token,
      }),

    // ── 테마 마켓 ────────────────────────────────────────────────────────────
    // 내 커스텀 테마를 마켓에 올린다. 올린 것(publication)은 테마와 다른 id 를 가진다
    'POST /v2/themes/:themeId/publish': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: ThemePublishRequest;
      params: { themeId: string };
    }) =>
      callWithToken<SuccessResponse<ThemePublicationResponse>>({
        method: 'post',
        path: `/v2/themes/${params.themeId}/publish`,
        body,
        token,
      }),
    // 마켓에 올라온 테마. query 가 있으면 검색한다
    'GET /v2/theme-publications': ({ token, query }: { token: string; query?: { cursor?: string; query?: string } }) =>
      callWithToken<SuccessResponse<CursorPageThemePublicationResponse>>({
        method: 'get',
        path: `/v2/theme-publications${toQueryString(query)}`,
        token,
      }),
    // 내가 올린 테마
    'GET /v2/theme-publications/me': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<ThemePublicationResponse[]>>({
        method: 'get',
        path: `/v2/theme-publications/me`,
        token,
      }),
    // 친구가 올린 테마
    'GET /v2/theme-publications/friends': ({ token, query }: { token: string; query?: { cursor?: string } }) =>
      callWithToken<SuccessResponse<CursorPageThemePublicationResponse>>({
        method: 'get',
        path: `/v2/theme-publications/friends${toQueryString(query)}`,
        token,
      }),
    'GET /v2/theme-publications/:publicationId': ({
      token,
      params,
    }: {
      token: string;
      params: { publicationId: string };
    }) =>
      callWithToken<SuccessResponse<ThemePublicationResponse>>({
        method: 'get',
        path: `/v2/theme-publications/${params.publicationId}`,
        token,
      }),
    // 마켓에서 내린다. 응답 본문은 없다
    'DELETE /v2/theme-publications/:publicationId': ({
      token,
      params,
    }: {
      token: string;
      params: { publicationId: string };
    }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'delete',
        path: `/v2/theme-publications/${params.publicationId}`,
        token,
      }),
    // 올라온 테마를 내 테마로 담는다. 바뀐 내 테마 목록이 온다
    'POST /v2/theme-publications/:publicationId/download': ({
      token,
      params,
    }: {
      token: string;
      params: { publicationId: string };
    }) =>
      callWithToken<SuccessResponse<ThemeResponse[]>>({
        method: 'post',
        path: `/v2/theme-publications/${params.publicationId}/download`,
        token,
      }),

    // ── 친구 ─────────────────────────────────────────────────────────────────
    'GET /v2/friends': ({ token, query }: { token: string; query: { state: FriendState } }) =>
      callWithToken<SuccessResponse<FriendResponse[]>>({
        method: 'get',
        path: `/v2/friends${toQueryString(query)}`,
        token,
      }),
    // 닉네임(`닉네임#0000` 의 이름과 태그)으로 친구 요청을 보낸다
    'POST /v2/friends': ({ token, body }: { token: string; body: FriendRequest }) =>
      callWithToken<SuccessResponse<FriendResponse>>({
        method: 'post',
        path: `/v2/friends`,
        body,
        token,
      }),
    // 친구 끊기. 보낸 요청을 취소할 때도 쓴다. 응답 본문은 없다
    'DELETE /v2/friends/:friendId': ({ token, params }: { token: string; params: { friendId: string } }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'delete',
        path: `/v2/friends/${params.friendId}`,
        token,
      }),
    'POST /v2/friends/:friendId/accept': ({ token, params }: { token: string; params: { friendId: string } }) =>
      callWithToken<SuccessResponse<FriendResponse>>({
        method: 'post',
        path: `/v2/friends/${params.friendId}/accept`,
        token,
      }),
    // 응답 본문은 없다
    'POST /v2/friends/:friendId/decline': ({ token, params }: { token: string; params: { friendId: string } }) =>
      callWithToken<SuccessResponse<never>>({
        method: 'post',
        path: `/v2/friends/${params.friendId}/decline`,
        token,
      }),
    'PATCH /v2/friends/:friendId/display-name': ({
      token,
      body,
      params,
    }: {
      token: string;
      body: UpdateFriendDisplayNameRequest;
      params: { friendId: string };
    }) =>
      callWithToken<SuccessResponse<FriendResponse>>({
        method: 'patch',
        path: `/v2/friends/${params.friendId}/display-name`,
        body,
        token,
      }),
    // 카카오 링크로 보낼 친구 요청 토큰
    'GET /v2/friends/generate-link': ({ token }: { token: string }) =>
      callWithToken<SuccessResponse<FriendRequestLinkResponse>>({
        method: 'get',
        path: `/v2/friends/generate-link`,
        token,
      }),
    'POST /v2/friends/accept-link/:requestToken': ({
      token,
      params,
    }: {
      token: string;
      params: { requestToken: string };
    }) =>
      callWithToken<SuccessResponse<FriendResponse>>({
        method: 'post',
        path: `/v2/friends/accept-link/${params.requestToken}`,
        token,
      }),
    // 친구의 학기 기본 시간표
    'GET /v2/friends/:friendId/primary-table': ({
      token,
      params,
      query,
    }: {
      token: string;
      params: { friendId: string };
      query: { year: string; semester: string };
    }) =>
      callWithToken<SuccessResponse<TimetableResponse>>({
        method: 'get',
        path: `/v2/friends/${params.friendId}/primary-table${toQueryString(query)}`,
        token,
      }),
    // 친구가 기본 시간표를 가진 학기 목록
    'GET /v2/friends/:friendId/coursebooks': ({ token, params }: { token: string; params: { friendId: string } }) =>
      callWithToken<SuccessResponse<YearAndSemesterResponse[]>>({
        method: 'get',
        path: `/v2/friends/${params.friendId}/coursebooks`,
        token,
      }),
  }) satisfies Record<string, Api>;
