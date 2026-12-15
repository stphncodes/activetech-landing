"use client";

import { agileProcesses, whyChooseAgile } from "../../constants/homepage";
import useDimension from "../../hooks/useDimension";
import { FadeInUp, StaggerContainer } from "../AnimationWrapper";

export default function AgileProcessSection() {
  const { width } = useDimension();

  const isTabletView = width < 840;

  return (
    <div id="agile-process-section" className="general-padding py-12 md:py-20">
      <FadeInUp className="max-w-[45rem] smLaptop:max-w-[50rem]">
        <h3 className="section-heading">Agile Software Development Process</h3>

        <p className="mt-6 max-xxmd:text-sm">
          We embrace the Agile software development methodology to deliver
          high-quality solutions that meet our clients' evolving needs. Our
          commitment to Agile principles allows us to create innovative software
          with flexibility, collaboration, and a customer-centric focus.
        </p>
      </FadeInUp>

      {!isTabletView ? (
        <div className="w-full mt-20 mb-48 px-4">
          <div className="max-w-[32rem] smLaptop:max-w-[35rem] xlaptop:max-w-[40rem] desktop:max-w-[50rem] w-full mx-auto h-[750px] smLaptop:h-[850px] desktop:h-[950px] border border-black dark:border-pale-sky/50 rounded-[12rem] flex justify-center items-center relative">
            <img
              src="/Images/lightLogo.png"
              alt="Active Tech Logo"
              className="w-40 smLaptop:w-44 desktop:w-56 dark:hidden"
            />
            <img
              src="/Images/darkLogo.png"
              alt="Active Tech Logo"
              className="w-40 smLaptop:w-44 desktop:w-56 hidden dark:block"
            />

            {agileProcesses.map((process, idx) => {
              return (
                <div
                  key={idx}
                  className={`absolute ${process.containerStyle}  text-center max-w-[13rem] smLaptop:max-w-[18rem] xlaptop:max-w-[20rem] desktop:max-w-[22rem]`}
                >
                  {idx !== 0 && idx !== 3 && (
                    <svg
                      className={`w-2 h-2 absolute ${process.iconStyle}`}
                      viewBox="0 0 10 10"
                      fill="currentColor"
                    >
                      <polygon points="0,10 10,5 0,0" />
                    </svg>
                  )}
                  <div className="mx-auto bg-base px-14 py-2 smLaptop:py-4 w-fit relative">
                    {(idx === 0 || idx === 3) && (
                      <svg
                        className={`w-2 h-2 absolute ${process.iconStyle}`}
                        viewBox="0 0 10 10"
                        fill="currentColor"
                      >
                        <polygon points="0,10 10,5 0,0" />
                      </svg>
                    )}
                    <img
                      src="/Images/normalOverlay.png"
                      alt="Active Tech Vector"
                      className="w-8 smLaptop:w-10 desktop:w-12 -rotate-45 "
                    />
                  </div>
                  <div className="smLaptop:text-xl text-lg font-bold">
                    {process.title}
                  </div>
                  <div className="mt-2 grid gap-2">
                    {process.desc.map((text, index) => {
                      return (
                        <div key={index} className="max-desktop:text-sm">
                          {text}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-20 grid grid-cols-1 xmd:grid-cols-2 gap-x-5 smLaptop:gap-x-10">
          {agileProcesses.map((item, idx) => {
            return (
              <div
                key={idx}
                className={`ml-5 relative ${idx === 5 && "!border-none"} ${
                  idx === 4 && "!border-l  xmd:!border-none"
                } border-l dark:border-pale-sky/50 border-dashed pl-8 smLaptop:pl-12 md:pr-4 desktop:px-16 pb-8 xmd:pb-14 md:pb-20 xlaptop:pb-28`}
              >
                <img
                  src="/Images/normalOverlay.png"
                  alt="Active Tech Vector"
                  className="w-10 smLaptop:w-12 absolute top-0 left-0 -translate-x-1/2 -rotate-45"
                />
                <div className="card-heading">{item.title}</div>
                <div className="mt-2 xmd:mt-4 grid gap-2">
                  {item.desc.map((text, index) => {
                    return (
                      <div key={index} className="max-smLaptop:text-sm">
                        {text}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div id="why-choose-agile-section" className="mt-10 mobile:mt-16">
        <FadeInUp>
          <h3 className="section-heading">Why Choose Agile with Active Tech</h3>
        </FadeInUp>
        <div className="my-5 grid grid-cols-1 mobile:grid-cols-2 smLaptop:grid-cols-3 gap-4 relative overflow-hidden">
          <div className="absolute rounded-md z-10 inset-0 bg-gradient-to-r from-transparent via-white/80 dark:via-black/60 to-transparent bg-no-repeat animate-slide"></div>
          {[...Array(3)].map((_, idx) => {
            return (
              <div
                key={idx}
                className={` 
                ${idx === 0 && "bg-primary max-smLaptop:hidden"} 
                ${idx === 1 && "bg-gradient-to-r from-primary to-secondary"} 
                ${idx === 2 && "bg-secondary max-mobile:hidden"}
                   h-2 rounded-md relative overflow-hidden `}
              ></div>
            );
          })}
        </div>

        <StaggerContainer className="mt-6 mobile:mt-10 grid grid-cols-1 mobile:grid-cols-2 smLaptop:grid-cols-3 gap-4 gap-y-6 xxmd:gap-y-10">
          {whyChooseAgile.map((item, idx) => {
            return (
              <div
                key={idx}
                className="p-[1.5px] bg-gradient-to-r from-primary to-secondary rounded-2xl"
              >
                <div className="bg-white dark:bg-dark rounded-2xl h-full p-5">
                  <div className="card-heading">{item.title}</div>

                  <div className="mt-2 xxmd:mt-4 max-xxmd:text-sm">
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </StaggerContainer>
      </div>
    </div>
  );
}
