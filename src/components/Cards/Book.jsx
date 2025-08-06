import React from "react";

export default class BrochureList extends React.Component {
  render() {
    const { brochures = [] } = this.props; // Default value as an empty array
    return (
      <div>
        {brochures.map((item, index) => (
          <div key={index} className="flex gap-10 items-center shadow-box_shadow p-4 rounded-sm my-4">
            <img src={item.image} alt="cover" className="h-28 w-24" />
            <div>
              {item.link ? (
                <a href={item.link} className="text-h3 font-bold text-blue-500 underline">
                  {item.name}
                </a>
              ) : (
                <p className="text-h3 font-bold">{item.name}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }
}
