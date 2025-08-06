import {
  FDPOrganized,
  ReportNCCCILMedia,
  ReportNCCCIL,
  FacultyInteraction2015_16,
  FacultyInteraction2016_17,
  FacultyInteraction2017_18,
  FacultyInteraction2018_19,
  FacultyInteraction2019_20,
  FacultyInteraction2020_21,
  FacultyInteraction2021_22,
  FacultyInteraction2022_23,
  FacultyInteraction2023_24,
  GuestLectures2015_16,
  GuestLectures2016_17,
  GuestLectures2017_18,
  GuestLectures2018_19,
  GuestLectures2019_20,
  GuestLectures2020_21,
  GuestLectures2021_22,
  GuestLectures2022_23,
  GuestLectures2023_24,
  VAC2020_21,
  StudentAchievements2016_17,
  StudentAchievements2017_18,
  StudentAchievements2018_19,
  StudentAchievements2019_20,
  StudentAchievements2020_21,
  StudentAchievements2021_22,
  StudentAchievements2022_23,
  StudentAchievements2023_24,
  StudentActivity2015_16,
} from "../../../../public/files/departments/IT/Activities/index";

const activities = [
  {
    id: 1,
    name: "Report",
    link: ReportNCCCIL,
  },
  {
    id: 2,
    name: "Media Coverage",
    link: ReportNCCCILMedia,
  },
];

const fdp = [
  {
    id: 1,
    name: "FDP Organised by Department with report (2015-16 to 2022-23):",
    shadow: "shadow-box_shadow",
    link: FDPOrganized,
  },
];

const GuestLecture = [
  {
    id: 0,
    name: "2023-2024",
    link: GuestLectures2023_24,
  },
  {
    id: 1,
    name: "2022-2023",
    link: GuestLectures2022_23,
  },
  {
    id: 2,
    name: "2021-2022",
    link: GuestLectures2021_22,
  },
  {
    id: 3,
    name: "2020-2021",
    link: GuestLectures2020_21,
  },
  {
    id: 4,
    name: "2019-2020",
    link: GuestLectures2019_20,
  },
  {
    id: 5,
    name: "2018-2019",
    link: GuestLectures2018_19,
  },
  {
    id: 6,
    name: "2017-2018",
    link: GuestLectures2017_18,
  },
  {
    id: 7,
    name: "2016-2017",
    link: GuestLectures2016_17,
  },
  {
    id: 8,
    name: "2015-2016",
    link: GuestLectures2015_16,
  },
];

const FacultyActivities = [
  {
    id: 0,
    name: "2023-2024",
    link: FacultyInteraction2023_24,
  },
  {
    id: 1,
    name: "2022-2023",
    link: FacultyInteraction2022_23,
  },
  {
    id: 2,
    name: "2021-2022",
    link: FacultyInteraction2021_22,
  },
  {
    id: 3,
    name: "2020-2021",
    link: FacultyInteraction2020_21,
  },
  {
    id: 4,
    name: "2019-2020",
    link: FacultyInteraction2019_20,
  },
  {
    id: 5,
    name: "2018-2019",
    link: FacultyInteraction2018_19,
  },
  {
    id: 6,
    name: "2017-2018",
    link: FacultyInteraction2017_18,
  },
  {
    id: 7,
    name: "2016-2017",
    link: FacultyInteraction2016_17,
  },
  {
    id: 8,
    name: "2015-2016",
    link: FacultyInteraction2015_16,
  },
];

const StudentActivities = [
  {
    id: 1,
    name: "2023-2024",
    link: StudentAchievements2023_24,
  },
  {
    id: 2,
    name: "2022-2023",
    link: StudentAchievements2022_23,
  },
  {
    id: 3,
    name: "2021-2022",
    link: StudentAchievements2021_22,
  },
  {
    id: 4,
    name: "2020-2021",
    link: StudentAchievements2020_21,
  },
  {
    id: 5,
    name: "2019-2020",
    link: StudentAchievements2019_20,
  },
  {
    id: 6,
    name: "2018-2019",
    link: StudentAchievements2018_19,
  },
  {
    id: 7,
    name: "2017-2018",
    link: StudentAchievements2017_18,
  },
  {
    id: 8,
    name: "2016-2017",
    link: StudentAchievements2016_17,
  },
  {
    id: 9,
    name: "2015-2016",
    link: StudentActivity2015_16,
  },
];

const ValueAddedCourses = [
  {
    id: 1,
    name: "2020-21",
    link: VAC2020_21,
  },
];

export {
  activities,
  fdp,
  GuestLecture,
  FacultyActivities,
  StudentActivities,
  ValueAddedCourses,
};
