import React from "react";
import Header from '../../components/Header';


const HealthCardIntro = () => {
  return (
    <div className="w-full px-4 md:px-10 py-12 space-y-20">
        <Header scrollLinks={['home', 'about', 'gallery']}/>
      {/* Section 1: Title + Description + Image */}
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-semibold text-gray-800 leading-snug ml-5">
            Health Card <br /> Application & Claim Process
          </h1>

          
        </div>

        <div className="w-full lg:w-1/2 flex justify-end">
          <div className="rounded-[30px] overflow-hidden bg-gradient-to-br  p-1 w-full max-w-lg lg:max-w-xl mt-10">
            <img
              src="/images/healthinfo1.png"
              alt="Nurse holding card"
              className="w-full h-auto object-cover rounded-[28px]"
            />
          </div>
        </div>
      </div>
<div className="mt-10">
            <h2 className="text-2xl md:text-5xl font-semibold text-[#890C25] mb-4">
              What is a Health Card?
            </h2>
            <p className="text-gray-700 text-base md:text-3xl leading-relaxed">
              Our Health Card is your gateway to affordable and accessible healthcare. With just a
              one-time fee of Rs. 400/-, you can enjoy a range of medical benefits and services for
              you and your family.
            </p>
          </div>
      {/* Section 2: Key Benefits */}
      <div className="text-center">
        <h2 className="text-2xl md:text-5xl font-semibold text-[#890C25] mb-10">
          Key Benefits
        </h2>
        <img
          src="/images/key-Benefits.png"
          alt="Key Benefits"
          className="mx-auto max-w-full h-auto"
        />
      </div>

      {/* Section 3: How to Apply for a Health Card */}
      <div className="text-center">
        <h2 className="text-2xl md:text-4xl font-semibold text-[#890C25] mb-15">
          How to Apply for a Health Card
        </h2>
        <img
          src="/images/how-to-apply.png"
          alt="How to Apply"
          className="mx-auto max-w-full h-auto"
        />
      </div>

      {/* Section 4: How to Claim Benefits */}
      <div className="text-center">
        <h2 className="text-2xl md:text-4xl font-semibold text-[#890C25] mb-15">
          How to Claim Benefits
        </h2>
        <img
          src="/images/how-to-claim.png"
          alt="How to Claim"
          className="mx-auto max-w-full h-auto"
        />

        {/* Button Row */}
  <div className="flex flex-col md:flex-row justify-center md:justify-end mt-8 gap-4 px-4 md:px-20">
  <button className="w-full md:w-auto border-2 border-[#890C25] text-black font-semibold px-6 py-3 text-lg rounded-sm hover:bg-[#f3eaea] transition">
    Download e-Health Card
  </button>
  <button className="w-full md:w-auto bg-[#890C25] text-white font-semibold px-6 py-3 text-lg rounded-lg hover:bg-[#6b0a1c] transition">
    Apply Now
  </button>
</div>

      </div>
    </div>
  );
};

export default HealthCardIntro;
