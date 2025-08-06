import {
  DeptMeetingMOM20210405,
  DeptMeetingMOM20210422,
  DeptMeetingMOM20210518,
  DeptMeetingMOM20230223,
  MOMAACReportDec2018,
  MOMAACReportDec2020,
  MOMAACReportDec2023,
  MOMAACReportJun2022,
  MOMAACReportMay2023,
  MOMAACReportOct2019,
} from "../../../../public/files/departments/Mech/AAC_DEPT";

const aacmeetingdata = [
  { year: "2023-24", month: "Dec 2023", link: MOMAACReportDec2023 },
  { year: "2022-23", month: "May 2023", link: MOMAACReportMay2023 },
  { year: "2021-22", month: "Jun 2022", link: MOMAACReportJun2022 },
  { year: "2020-21", month: "Dec 2020", link: MOMAACReportDec2020 },
  { year: "2019-20", month: "Oct 2019", link: MOMAACReportOct2019 },
  { year: "2018-19", month: "Dec 2018", link: MOMAACReportDec2018 },
];

const aacdeptdata = [
  { year: "2022-23", month: "23 Feb 2023", link: DeptMeetingMOM20230223 },
  { year: "2020-21", month: "5 Apr 2021", link: DeptMeetingMOM20210405 },
  { year: "2020-21", month: "22 Apr 2021", link: DeptMeetingMOM20210422 },
  { year: "2020-21", month: "18 May 2021", link: DeptMeetingMOM20210518 },
];

export { aacdeptdata, aacmeetingdata };
