import React from "react";
import Avatar from "../assets/images/avatar.png";
const Testimonials = () => {
  const allTestimonies = [
    {
      id: 1,
      img: Avatar,
      person: "Sanyade Okoli",
      testimony:
        "Our aim is to position Koppoh as a transformative solution catering precisely to market needs and we are committed to communicating that Koppoh is the definitive answer to the challenges faced by businesses in today's dynamic environment",
    },
    {
      id: 2,
      img: Avatar,
      person: "Ijeoma Taylaur",
      testimony:
        "Our aim is to position Koppoh as a transformative solution catering precisely to market needs and we are committed to communicating that Koppoh is the definitive answer to the challenges faced by businesses in today's dynamic environment",
    },
    {
      id: 3,
      img: Avatar,
      person: "Sanyade Okoli",
      testimony:
        "Our aim is to position Koppoh as a transformative solution catering precisely to market needs and we are committed to communicating that Koppoh is the definitive answer to the challenges faced by businesses in today's dynamic environment",
    },
    {
      id: 4,
      img: Avatar,
      person: "Ijeoma Taylaur",
      testimony:
        "Our aim is to position Koppoh as a transformative solution catering precisely to market needs and we are committed to communicating that Koppoh is the definitive answer to the challenges faced by businesses in today's dynamic environment",
    },
  ];
  const testimonies = (
    <div className=" flex items-center gap-5 mx-auto py-10 px-4 w-full">
      {allTestimonies.map((item) => (
        <div className="flex gap-5 p-8 bg-black text-white min-w-100 min-h-60 rounded-2xl">
          <img src={item.img} className="w-16 h-16" alt="" />
          <div>
            <p className="text-sm">{item.testimony}</p>
            <p className="pt-5 text-sm">{item.person}</p>
          </div>
        </div>
      ))}
    </div>
  );
  return (
    <div className="w-full overflow-hidden">
      <div className="animate-scroll ">
        {" "}
        {testimonies}
        {testimonies}
      </div>
    </div>
  );
};

export default Testimonials;
