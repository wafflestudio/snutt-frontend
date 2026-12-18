// 자동 생성 파일. 직접 수정하지 않는다. (yarn generate:snutt-timetable)
// 출처: https://snutt-api-dev.wafflestudio.com/v3/api-docs/v2
import { Int64, Int32, Double } from '../types';

export type TimetableModifyThemeRequest = { themeId: Int64 };

export type ClassPlaceAndTime = { day: 0 | 1 | 2 | 3 | 4 | 5 | 6; place: string; startMinute: Int32; endMinute: Int32 };

export type ColorSet = { backgroundColor: string; foregroundColor: string };

export type TimetableLectureResponse = {
  id: Int64;
  lectureId?: Int64 | null;
  courseId?: Int64 | null;
  academicYear?: string | null;
  category?: string | null;
  categoryPre2025?: string | null;
  classification?: string | null;
  courseNumber?: string | null;
  lectureNumber?: string | null;
  department?: string | null;
  quota?: Int32 | null;
  freshmanQuota?: Int32 | null;
  courseTitle: string;
  instructor?: string | null;
  credit?: Int32 | null;
  remark?: string | null;
  classPlaceAndTimes: ClassPlaceAndTime[];
  color: ColorSet;
  customColor?: ColorSet;
  paletteIndex: Int32;
};

export type TimetableResponse = {
  id: Int64;
  year: Int32;
  semester: 1 | 2 | 3 | 4;
  title: string;
  themeId: Int64;
  isPrimary: boolean;
  updatedAt: Int64;
  lectures: TimetableLectureResponse[];
};

export type TimetableBriefResponse = {
  id: Int64;
  year: Int32;
  semester: 1 | 2 | 3 | 4;
  title: string;
  isPrimary: boolean;
  updatedAt: Int64;
  totalCredit: Int32;
};

export type TimetableLectureReminderModifyRequest = {
  option: 'NONE' | 'TEN_MINUTES_BEFORE' | 'ZERO_MINUTE' | 'TEN_MINUTES_AFTER';
};

export type TimetableLectureReminderResponse = {
  timetableLectureId: Int64;
  courseTitle: string;
  option: 'NONE' | 'TEN_MINUTES_BEFORE' | 'ZERO_MINUTE' | 'TEN_MINUTES_AFTER';
};

export type SocialTokenRequest = { token: string };

export type AuthProvidersResponse = {
  authProviders: ('LOCAL' | 'FACEBOOK' | 'APPLE' | 'GOOGLE' | 'KAKAO')[];
  accessToken: string;
  refreshToken: string;
};

export type PushPreferenceDto = { pushPreferences: PushPreferenceItem[] };

export type PushPreferenceItem = {
  type: 'NORMAL' | 'LECTURE_UPDATE' | 'VACANCY_NOTIFICATION' | 'DIARY';
  isEnabled: boolean;
};

export type AttachLocalRequest = { localId: string; password: string };

export type SendVerificationEmailRequest = { email: string };

export type VerificationCodeRequest = { code: string };

export type EmailVerificationResultResponse = { isEmailVerified: boolean };

export type TimetableAddRequest = { year: Int32; semester: 1 | 2 | 3 | 4; title: string };

export type TimetableLectureAddRequest = { lectureId: Int64; isForced: boolean };

export type ResetLectureRequestBody = { isForced: boolean };

export type CustomTimetableLectureAddRequest = {
  courseTitle: string;
  instructor?: string | null;
  credit?: Int32 | null;
  classPlaceAndTimes: ClassPlaceAndTime[];
  remark?: string | null;
  customColor?: ColorSet;
  paletteIndex?: Int32 | null;
  isForced: boolean;
};

export type ThemeAddRequest = { name: string; colors: ColorSet[] };

export type ThemePublicationResponse = {
  id: Int64;
  name: string;
  colors: ColorSet[];
  authorId?: Int64 | null;
  authorNickname?: string | null;
  authorAnonymous: boolean;
  listed: boolean;
  downloadCount: Int64;
  isMine: boolean;
};

export type ThemeResponse = {
  id: Int64;
  name: string;
  colors: ColorSet[];
  kind: 'BUILTIN' | 'CUSTOM' | 'DOWNLOADED';
  builtinCode?: string | null;
  publicationId?: Int64 | null;
  isDefault: boolean;
  publication?: ThemePublicationResponse;
};

export type ThemePublishRequest = { name: string; authorAnonymous: boolean };

export type EvaluationWriteRequestBody = {
  content: string;
  gradeSatisfaction: Double;
  teachingSkill: Double;
  gains: Double;
  lifeBalance: Double;
  rating: Double;
};

export type EvaluationResponse = {
  id: Int64;
  courseId: Int64;
  courseTitle: string;
  instructor: string;
  content: string;
  gradeSatisfaction?: Double | null;
  teachingSkill?: Double | null;
  gains?: Double | null;
  lifeBalance?: Double | null;
  rating: Double;
  likeCount: Int64;
  isLiked: boolean;
  fromSnuev: boolean;
  year: Int32;
  semester: 1 | 2 | 3 | 4;
  isMine: boolean;
};

export type LectureSearchRequest = {
  year: Int32;
  semester: 1 | 2 | 3 | 4;
  query?: string | null;
  classification?: string[] | null;
  credit?: Int32[] | null;
  courseNumber?: string[] | null;
  academicYear?: string[] | null;
  department?: string[] | null;
  category?: string[] | null;
  categoryPre2025?: string[] | null;
  etcTags?: string[] | null;
  times?: SearchTime[] | null;
  timesToExclude?: SearchTime[] | null;
  cursor?: string | null;
  limit: Int32;
  sort: 'DEFAULT' | 'RATING_DESC' | 'COUNT_DESC';
};

export type SearchTime = { day: 0 | 1 | 2 | 3 | 4 | 5 | 6; startMinute: Int32; endMinute: Int32 };

export type CursorPageLectureResponse = {
  content: LectureResponse[];
  cursor?: string | null;
  size: Int32;
  last: boolean;
  totalCount?: Int64 | null;
};

export type LectureEvSummaryResponse = { avgRating?: Double | null; evalCount: Int64 };

export type LectureResponse = {
  id: Int64;
  courseId?: Int64 | null;
  year: Int32;
  semester: 1 | 2 | 3 | 4;
  courseNumber: string;
  lectureNumber: string;
  courseTitle: string;
  instructor?: string | null;
  department?: string | null;
  academicYear?: string | null;
  category?: string | null;
  categoryPre2025?: string | null;
  classification?: string | null;
  credit: Int32;
  quota: Int32;
  freshmanQuota?: Int32 | null;
  remark?: string | null;
  classPlaceAndTimes: ClassPlaceAndTime[];
  evaluationSummary?: LectureEvSummaryResponse;
};

export type FriendRequest = { nickname: string; nicknameTag: string };

export type FriendResponse = {
  id: Int64;
  userId: Int64;
  displayName?: string | null;
  nickname: string;
  nicknameTag: string;
  createdAt: Int64;
};

export type FeedbackPostRequest = { email?: string | null; message: string };

export type EvaluationReportRequestBody = { content: string };

export type DiarySubmissionRequestDto = {
  lectureId: Int64;
  dailyClassTypes: string[];
  questionAnswers: QuestionAnswer[];
  comment: string;
};

export type QuestionAnswer = { questionId: Int64; answerIndex: Int32 };

export type DiaryQuestionnaireRequestDto = { lectureId: Int64; dailyClassTypes: string[] };

export type DiaryQuestionResponse = {
  id: Int64;
  question: string;
  shortQuestion: string;
  answers: string[];
  shortAnswers: string[];
};

export type DiaryQuestionnaireResponse = {
  courseTitle: string;
  questions: DiaryQuestionResponse[];
  nextLecture?: DiaryTargetLectureResponse;
};

export type DiaryTargetLectureResponse = {
  lectureId: Int64;
  courseTitle: string;
  instructor?: string | null;
  credit?: Int32 | null;
  classPlaceAndTimes: ClassPlaceAndTime[];
};

export type LegacyTokenExchangeRequest = { legacyToken: string };

export type TokenResponse = { userId: Int64; accessToken: string; refreshToken: string };

export type RegisterLocalRequest = { localId: string; password: string; email: string };

export type RefreshRequest = { refreshToken: string };

export type VerifyPasswordResetCodeRequest = { localId: string; code: string };

export type VerifyPasswordResetCodeResponse = { resetToken: string };

export type RequestPasswordResetRequest = { localId: string };

export type RequestPasswordResetResponse = { email: string };

export type ConfirmPasswordResetRequest = { resetToken: string; newPassword: string };

export type LogoutRequest = { refreshToken: string; fcmRegistrationId?: string | null };

export type LoginLocalRequest = { localId: string; password: string };

export type SocialLoginRequest = { token: string };

export type FindIdRequest = { email: string };

export type UpdateUserRequest = { nickname: string };

export type UserResponse = {
  id: Int64;
  localId?: string | null;
  nickname: string;
  nicknameTag: string;
  email?: string | null;
  isEmailVerified: boolean;
  authProviders: ('LOCAL' | 'FACEBOOK' | 'APPLE' | 'GOOGLE' | 'KAKAO')[];
  isAdmin: boolean;
};

export type ChangePasswordRequest = { currentPassword: string; newPassword: string };

export type ChangePasswordResponse = { accessToken: string; refreshToken: string };

export type TimetableModifyRequest = { title: string };

export type TimetableLectureModifyRequest = {
  resetFields: (
    | 'courseTitle'
    | 'instructor'
    | 'credit'
    | 'remark'
    | 'classPlaceAndTimes'
    | 'academicYear'
    | 'category'
    | 'classification'
    | 'categoryPre2025'
  )[];
  courseTitle?: string | null;
  instructor?: string | null;
  credit?: Int32 | null;
  classPlaceAndTimes?: ClassPlaceAndTime[] | null;
  remark?: string | null;
  customColor?: ColorSet;
  paletteIndex?: Int32 | null;
  legacyColorIndex?: Int32 | null;
  academicYear?: string | null;
  category?: string | null;
  classification?: string | null;
  categoryPre2025?: string | null;
  isForced: boolean;
};

export type ThemeModifyRequest = { name?: string | null; colors?: ColorSet[] | null };

export type UpdateFriendDisplayNameRequest = { displayName: string };

export type EvaluationUpdateRequestBody = {
  lectureId?: Int64 | null;
  content?: string | null;
  gradeSatisfaction?: Double | null;
  teachingSkill?: Double | null;
  gains?: Double | null;
  lifeBalance?: Double | null;
  rating?: Double | null;
};

export type VacancyNotificationLectureResponse = {
  id: Int64;
  courseId?: Int64 | null;
  courseTitle: string;
  courseNumber: string;
  lectureNumber: string;
  instructor?: string | null;
  credit: Int32;
  quota: Int32;
  registrationCount: Int32;
  wasFull: boolean;
};

export type VacancyNotificationLecturesResponse = { lectures: VacancyNotificationLectureResponse[] };

export type TakenLectureResponse = {
  id: Int64;
  lectureId: Int64;
  title: string;
  instructor: string;
  courseNumber: string;
  department?: string | null;
  credit?: Int32 | null;
  academicYear?: string | null;
  category?: string | null;
  classification?: string | null;
  takenYear: Int32;
  takenSemester: 1 | 2 | 3 | 4;
  avgRating?: Double | null;
  evalCount: Int64;
  myEvaluationExists: boolean;
  recentEvaluations: EvaluationResponse[];
};

export type CursorPageThemePublicationResponse = {
  content: ThemePublicationResponse[];
  cursor?: string | null;
  size: Int32;
  last: boolean;
  totalCount?: Int64 | null;
};

export type SortCriterionResponse = { value: string; label: string };

export type TagListResponse = {
  classification: string[];
  department: string[];
  academicYear: string[];
  credit: Int32[];
  instructor: string[];
  category: string[];
  categoryPre2025: string[];
  sortCriteria: SortCriterionResponse[];
  updatedAt?: Int64 | null;
};

export type CourseTagListResponse = {
  classification: string[];
  department: string[];
  academicYear: string[];
  credit: Int32[];
  category: string[];
  categoryPre2025: string[];
  semesters: YearAndSemesterResponse[];
  updatedAt?: Int64 | null;
};

export type YearAndSemesterResponse = { year: Int32; semester: 1 | 2 | 3 | 4 };

export type SemesterStatusResponse = { current?: YearAndSemesterResponse; next: YearAndSemesterResponse };

export type PopupResponse = {
  id: Int64;
  popupKey: string;
  imageUri: string;
  linkUrl?: string | null;
  hiddenDays?: Int32 | null;
};

export type CursorPageNotificationResponse = {
  content: NotificationResponse[];
  cursor?: string | null;
  size: Int32;
  last: boolean;
  totalCount?: Int64 | null;
};

export type NotificationResponse = {
  id: Int64;
  userId?: Int64 | null;
  title: string;
  message: string;
  type: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
  deeplink?: string | null;
  createdAt: Int64;
};

export type NotificationCountResponse = { count: Int64 };

export type FriendRequestLinkResponse = { requestToken: string };

export type EvaluationTagResponse = { key: string; title: string; description: string };

export type CursorPageEvaluationResponse = {
  content: EvaluationResponse[];
  cursor?: string | null;
  size: Int32;
  last: boolean;
  totalCount?: Int64 | null;
};

export type DiaryShortQuestionReplyResponse = { questionId: Int64; shortQuestion: string; shortAnswer: string };

export type DiarySubmissionSummaryResponse = {
  id: Int64;
  lectureId?: Int64 | null;
  year: Int32;
  semester: 1 | 2 | 3 | 4;
  courseTitle: string;
  comment: string;
  createdAt: Int64;
  shortQuestionReplies: DiaryShortQuestionReplyResponse[];
};

export type DiarySubmissionsOfYearSemesterResponse = {
  year: Int32;
  semester: 1 | 2 | 3 | 4;
  submissions: DiarySubmissionSummaryResponse[];
};

export type DiaryDailyClassTypeResponse = { id: Int64; name: string };

export type CourseEvaluationSummaryResponse = { avgRating?: Double | null; evalCount: Int64 };

export type CourseResponse = {
  id: Int64;
  title: string;
  instructor: string;
  courseNumber: string;
  evaluation: CourseEvaluationSummaryResponse;
};

export type CursorPageCourseResponse = {
  content: CourseResponse[];
  cursor?: string | null;
  size: Int32;
  last: boolean;
  totalCount?: Int64 | null;
};

export type CourseDetailResponse = { course: CourseResponse; lectures: CourseLectureResponse[] };

export type CourseLectureResponse = {
  id: Int64;
  lectureNumber: string;
  courseTitle: string;
  credit: Int32;
  academicYear?: string | null;
  classification?: string | null;
  category?: string | null;
  department?: string | null;
  year: Int32;
  semester: 1 | 2 | 3 | 4;
  myEvaluationExists: boolean;
};

export type CourseEvaluationDetailsResponse = {
  courseId: Int64;
  evalCount: Int64;
  avgGradeSatisfaction?: Double | null;
  avgTeachingSkill?: Double | null;
  avgGains?: Double | null;
  avgLifeBalance?: Double | null;
  avgRating?: Double | null;
};

export type CoursebookResponse = { id: Int64; year: Int32; semester: 1 | 2 | 3 | 4; updatedAt: Int64 };

export type CoursebookOfficialResponse = { url: string };

export type JsonNode = unknown;

export type BuildingResponse = {
  id: Int64;
  buildingNumber: string;
  buildingNameKor: string;
  buildingNameEng: string;
  campus: 'GWANAK' | 'YEONGEON' | 'PYEONGCHANG';
  location?: GeoCoordinate;
};

export type GeoCoordinate = { latitude: Double; longitude: Double };

export type BookmarkResponse = { year: Int32; semester: 1 | 2 | 3 | 4; lectures: LectureResponse[] };

export type ProblemType =
  | '/problems/invalid-parameter'
  | '/problems/invalid-request-body'
  | '/problems/invalid-registration-for-previous-semester-course'
  | '/problems/invalid-nickname'
  | '/problems/invalid-display-name'
  | '/problems/cannot-delete-last-timetable'
  | '/problems/invalid-theme-color-count'
  | '/problems/not-default-theme'
  | '/problems/too-many-files'
  | '/problems/update-app-version'
  | '/problems/email-already-verified'
  | '/problems/too-many-verification-code-requests'
  | '/problems/invalid-verification-code'
  | '/problems/invalid-password-reset-token'
  | '/problems/already-local-account'
  | '/problems/already-social-account'
  | '/problems/not-published-theme'
  | '/problems/cannot-delete-published-theme'
  | '/problems/timetable-lecture-reminder-invalid-time'
  | '/problems/invalid-diary-question'
  | '/problems/diary-comment-too-long'
  | '/problems/evaluation-content-too-short'
  | '/problems/evaluation-rating-out-of-range'
  | '/problems/evaluation-report-content-blank'
  | '/problems/invalid-timetable-title'
  | '/problems/invalid-class-time'
  | '/problems/invalid-evaluation-sort'
  | '/problems/invalid-cursor'
  | '/problems/diary-submission-too-frequent'
  | '/problems/social-login-failed'
  | '/problems/invalid-apple-login-token'
  | '/problems/expired-access-token'
  | '/problems/invalid-refresh-token'
  | '/problems/missing-access-token'
  | '/problems/not-my-evaluation'
  | '/problems/wrong-api-key'
  | '/problems/invalid-access-token'
  | '/problems/invalid-legacy-token'
  | '/problems/user-not-admin'
  | '/problems/unregistered-local-id'
  | '/problems/password-mismatch'
  | '/problems/invalid-local-id'
  | '/problems/invalid-password'
  | '/problems/duplicate-local-id'
  | '/problems/duplicate-timetable-title'
  | '/problems/duplicate-lecture'
  | '/problems/lecture-semester-mismatch'
  | '/problems/invalid-timetable-semester'
  | '/problems/lecture-time-overlap'
  | '/problems/cannot-reset-custom-lecture'
  | '/problems/invalid-email'
  | '/problems/email-not-registered'
  | '/problems/email-not-verified'
  | '/problems/timetable-not-found'
  | '/problems/primary-timetable-not-found'
  | '/problems/config-not-found'
  | '/problems/friend-not-found'
  | '/problems/user-not-found-by-nickname'
  | '/problems/theme-not-found'
  | '/problems/evaluation-target-not-found'
  | '/problems/friend-link-not-found'
  | '/problems/social-provider-not-attached'
  | '/problems/diary-question-not-found'
  | '/problems/diary-daily-class-type-not-found'
  | '/problems/diary-target-lecture-not-found'
  | '/problems/diary-submission-not-found'
  | '/problems/evaluation-not-found'
  | '/problems/course-not-found'
  | '/problems/lecture-not-found'
  | '/problems/user-not-found'
  | '/problems/timetable-lecture-not-found'
  | '/problems/coursebook-not-found'
  | '/problems/duplicate-vacancy-notification'
  | '/problems/duplicate-email'
  | '/problems/duplicate-friend'
  | '/problems/self-friend-request'
  | '/problems/not-custom-theme'
  | '/problems/duplicate-popup-key'
  | '/problems/already-downloaded-theme'
  | '/problems/cannot-download-own-theme'
  | '/problems/duplicate-social-account'
  | '/problems/cannot-remove-last-auth-provider'
  | '/problems/duplicate-evaluation'
  | '/problems/duplicate-evaluation-report'
  | '/problems/duplicate-evaluation-like'
  | '/problems/evaluation-not-liked'
  | '/problems/my-evaluation-report'
  | '/problems/evaluation-lecture-mismatch'
  | '/problems/duplicate-nickname'
  | '/problems/social-provider-unavailable'
  | '/problems/feedback-upstream-unavailable'
  | string;

export type ProblemDetails = {
  type: ProblemType;
  title: string;
  status: Int32;
  detail: string;
  instance: string;
  errors: { field: string; detail: string }[];
};
