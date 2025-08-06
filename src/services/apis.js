// const BASE_URL = "https://aitwebserver.onrender.com/api/v1";
// const BASE_URL = "http://localhost:5080/api/v1";
// const BASE_URL = "https://localhost:8080/api/v1";

const BASE_URL = "https://aitpune.in:8080/api/v1";
export const departmentNoticeEndpoints = {
  GET_ALL_DEPARTMENT_NOTICE: BASE_URL + "/department/get-all-notices",
};

export const emagazineEndpoints = {
  GET_ALL_EMAGAZINE: BASE_URL + "/emagazine/get-all-emagazine",
};

export const facultyStaffEndpoints = {
  GET_ALL_FACULTY_STAFF: BASE_URL + "/faculty_staff/get-all-faculty_staff",
};

export const placementDetailEndpoints = {
  GET_ALL_PLACEMENT_DETAIL: BASE_URL + "/placement/get-all-placement-detail",
};

export const studentRollEndpoints = {
  GET_ALL_STUDENT_ROLL: BASE_URL + "/studentroll/get-all-student-roll",
};

export const studentTopperEndpoints = {
  GET_ALL_TOPPER: BASE_URL + "/studentTopper/get-all-student-topper",
};

export const syllabusEndpoints = {
  GET_ALL_SYLLABUS: BASE_URL + "/syllabus/get-all-syllabus",
};

export const emailProxyEndPoint = {
  GET_EMAIL: BASE_URL + "/contact-email/",
};
