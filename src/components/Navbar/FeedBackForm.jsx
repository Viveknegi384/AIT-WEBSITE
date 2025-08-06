import { feedBackIcon } from "../../assets/Images/Open";

const FeedBackForm = () => {
  return (
    <div className="fixed left-1 top-1/2 transform -translate-y-1/2 z-50">
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSdLel-rEOMFWBeWivYaFs5lt5oLKAsq-PGNobbcmGedrWhHCg/viewform"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center opacity-60 hover:opacity-100 transition-all duration-300"
      >
        {/* The Icon */}
        <img
          src={feedBackIcon}
          alt="Feedback"
          className="w-12 h-12 transition-transform transform hover:scale-110 rounded-full bg-black"
        />

        <span
          className="absolute left-full ml-2 whitespace-nowrap px-2 py-1 rounded bg-slate-700 text-white text-sm -translate-y-12 -translate-x-8
                         opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          Feedback Form
        </span>
      </a>
    </div>
  );
};

export default FeedBackForm;
