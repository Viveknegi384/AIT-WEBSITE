import TopHeader from "./TopHeader.jsx";
import BottomHeader from "./BottomHeader.jsx";
export default function Header() {
  return (
    <div className='fixed z-50 w-full'>
      <TopHeader />
      <BottomHeader />
    </div>
  );
}
