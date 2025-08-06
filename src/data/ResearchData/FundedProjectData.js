import {
  FundedFDP202021,
  ResearchFunding201516,
  ResearchFunding201819,
  ResearchFunding202122,
  DETCFundedPrj201516,
  ETCFundedPrj201718,
  ETCFundedPrj201819,
  ETCFundedPrj201920,
  ETCFundedPrj202122,
  ResearchFunding201617,
  ResearchFunding201819IT,
  MODROBFDPGrant201516,
  MODROBFDPGrant201718,
  MODROBFDPGrant201819,
  MODROBFDPGrant201920,
  MODROBFDPGrant202021,
  FundingProject201617,
} from "../../../public/files/Research/funded-projects/index";

const EntcFunded = [
  { id: 1, name: "2021-2022", link: ETCFundedPrj202122 },
  { id: 2, name: "2019-2020", link: ETCFundedPrj201920 },
  { id: 3, name: "2018-2019", link: ETCFundedPrj201819 },
  { id: 4, name: "2017-2018", link: ETCFundedPrj201718 },
  { id: 5, name: "2015-2016", link: DETCFundedPrj201516 },
];

const ItFundedModrob = [
  { id: 1, name: "2020-2021", link: MODROBFDPGrant202021 },
  { id: 2, name: "2019-2020", link: MODROBFDPGrant201920 },
  { id: 3, name: "2018-2019", link: MODROBFDPGrant201819 },
  { id: 4, name: "2017-2018", link: MODROBFDPGrant201718 },
  { id: 5, name: "2015-2016", link: MODROBFDPGrant201516 },
];

const ItFundedAicte = [
  { id: 1, name: "2018-2019", link: ResearchFunding201819IT },
  { id: 2, name: "2016-2017", link: ResearchFunding201617 },
];

const MechFunded = [{ id: 1, name: "2016-2017", link: FundingProject201617 }];

const CompFunded = [
  { id: 1, name: "2021-2022", link: ResearchFunding202122 },
  { id: 2, name: "2020-2021", link: FundedFDP202021 },
  { id: 3, name: "2018-2019", link: ResearchFunding201819 },
  { id: 4, name: "2015-2016", link: ResearchFunding201516 },
];

export { EntcFunded, ItFundedModrob, ItFundedAicte, MechFunded, CompFunded };
