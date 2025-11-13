import React from "react";
import { FiCheckSquare } from "react-icons/fi";
import { MdArrowRightAlt } from "react-icons/md";
import Testimonials from "../components/testimonials";
import Faqs from "../components/faq;";
import Footer from "../components/footer";

const Home = () => {
  return (
    <>
      {/* Hero-section */}
      <div className="bg-gray-100 w-full">
        <section
          // style={{ backgroundImage: url("") }}
          className="max-w-300 mx-auto py-16 px-4 bg-gray-100 flex md:flex-row flex-col gap-10 md:gap-0  justify-between items-center sm:px-6 lg:px-8 w-full min-h-screen md:min-h-[80vh]"
        >
          <div className="md:w-[50%] w-full">
            <h1 className="text-4xl md:text-5xl md:leading-14 leading-12 font-semibold">
              The <span className="text-[#08870a]">best</span> Fundraising
              platform in <span className="text-[#08870a]">Africa</span>
            </h1>
            <p className="text-gray-600 pt-5 text-lg">
              Understanding the unique challenges of African SMEs and Startups,
              our innovative solutions streamline your journey to success.
            </p>

            <div className="flex gap-5 md:flex-row flex-col mt-10">
              <button className="py-4 cursor-pointer tracking-tight lg:px-7 md:px-5 text-white  rounded-md font-semibold bg-[#0D2182]">
                Get Started with Koppoh
              </button>
              <button className="py-4 lg:px-7 cursor-pointer tracking-tight md:px-5 bg-transparent text-[#0D2182] border rounded-md border-[#0D2182]">
                Watch Live Demo
              </button>
            </div>
          </div>

          <div className="md:w-[50%] w-full">
            <img
              src="https://koppoh.ng/img/main-image.f60e81bb.png"
              className="md:float-right"
              alt=""
            />
          </div>
        </section>
      </div>

      <section className="max-w-300 mx-auto py-16 px-4 w-full">
        <h1 className="text-4xl font-semibold text-center w-full text-[#0D2182] mx-auto">
          Secure the funding you need
        </h1>
        <p className="md:w-[40%] w-[90%] text-center pt-3   mx-auto">
          We streamline your fundraising journey with products and services
          designed to ensure the success of your business.
        </p>
        {/* box1 */}
        <div className="bg-white rounded-2xl md:p-16 px-4 py-10 shadow-xl md:w-[70%] w-full relative">
          <h1 className="text-4xl font-semibold">SmartMatch</h1>
          <p className="md:w-[70%] pt-5 leading-8">
            Instantly connect with multiple investors ready to support your
            vision. If you have a compelling pitch deck and a solid value
            proposition, our smart investor match & data tool is your quickest
            path to securing funding.
          </p>

          <div className="flex flex-col gap-8 pt-10 pb-42 md:pb-0">
            <p className="flex items-center gap-7">
              {" "}
              <FiCheckSquare className="text-[#08870a] text-2xl" />{" "}
              <span>Increase response rates from investors by 40%</span>
            </p>
            <p className="flex items-center gap-7">
              {" "}
              <FiCheckSquare className="text-[#08870a] text-2xl" />{" "}
              <span>Save 80% of your time and energy in applying</span>
            </p>
            <p className="flex items-center gap-7">
              {" "}
              <FiCheckSquare className="text-[#08870a] text-2xl" />
              <span>Connect with a database over 3000 active investors</span>
            </p>
          </div>

          <p className="text-[#08870a] font-semibold *:cursor-pointer pt-10 flex items-center gap-3">
            <span className="">Get started with SmartMatch</span>{" "}
            <MdArrowRightAlt className="text-xl" />
          </p>
          <img
            src="https://koppoh.ng/img/smart-connect-pic.87f00e6a.svg"
            alt=""
            className="absolute right-0 bottom-0 w-68"
          />
        </div>
        {/* box2 */}
        <div className="bg-white float-right mt-10 rounded-2xl  md:p-16 px-4 py-10 shadow-xl md:w-[70%] w-full relative">
          <div className="float-right md:max-w-[60%]">
            <h1 className="text-4xl  font-semibold float-left">
              Guided Fundraise
            </h1>
          </div>
          <p className="md:w-[60%] pt-5 leading-8 float-right">
            Receive tailored guidance and support to ensure you're
            investor-ready. If you need help refining your pitch or preparing
            your documents, our guided fundraise service is designed for you.
          </p>

          <div className="flex md:max-w-[60%] flex-col gap-8 pt-10 pb-42 md:pb-0 float-right">
            <p className="flex items-center gap-7">
              {" "}
              <FiCheckSquare className="text-[#08870a] text-2xl" />{" "}
              <span>
                Improve your pitch deck quality by 150% with expert review
              </span>
            </p>
            <p className="flex items-center gap-7">
              {" "}
              <FiCheckSquare className="text-[#08870a] text-2xl" />{" "}
              <span>
                Personalized support for document preparation and insights
              </span>
            </p>
            <p className="flex items-center gap-7">
              {" "}
              <FiCheckSquare className="text-[#08870a] text-2xl" />
              <span>Connect with investor through direct introductions</span>
            </p>
          </div>

          {/* <p className="text-[#08870a] max-w-[60%] float-right font-semibold *:cursor-pointer pt-10 flex items-center gap-3">
            <span className="">Get started with SmartMatch</span>{" "}
            <MdArrowRightAlt className="text-xl" />
          </p> */}
          <img
            src="https://koppoh.ng/img/guided-application-pic.b84bcb89.svg"
            alt=""
            className="absolute left-0 bottom-0 w-68"
          />
        </div>
      </section>

      <div className="max-w-300 mx-auto py-16 px-4 w-full flex items-center justify-between md:flex-row flex-col">
        <div>
          <h1 className="text-4xl md:w-[60%] font-semibold ">
            Expand Your Reach, Accelerate Growth
          </h1>
          <p className="md:w-[70%] pt-5 leading-8 ">
            Our platform is a one-stop-shop for all your fundraising needs which
            includes document preparation, venture building, legal counsel and
            others.
          </p>

          <div className="flex flex-col gap-8 pt-10 ">
            <p className="flex items-center gap-7">
              {" "}
              <FiCheckSquare className="text-[#08870a] text-2xl" />{" "}
              <span>
                Gain insights that increase your strategic clarity by 40%
              </span>
            </p>
            <p className="flex items-center gap-7">
              {" "}
              <FiCheckSquare className="text-[#08870a] text-2xl" />{" "}
              <span>Accelerate growth by 50%</span>
            </p>
            <p className="flex items-center gap-7">
              {" "}
              <FiCheckSquare className="text-[#08870a] text-2xl" />
              <span>Improve document quality by 30%</span>
            </p>
          </div>
        </div>

        <img src="https://koppoh.com/img/expand-reach.500637ff.svg" alt="" />
      </div>
      <Testimonials />
      <Faqs />
      <Footer />
    </>
  );
};

export default Home;
