import React from "react";

const AboutUs = () => {
  return (
    <div className="w-full text-center">
      {/* Video Section with Overlay */}
      <div className="relative w-full md:h-screen">
        <video
          src="/aboutvid.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-[80vh] md:h-screen object-cover"
        />

        {/* Overlay Text */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <h1 className="text-black text-5xl md:text-7xl font-bold">ABOUT US</h1>
        </div>
      </div>

      {/* Below Video Text Section */}
      <div className="mt-10 mb-10 pb-20 border-b-1">
        <h1 className="text-3xl font-semibold">LET THERE BE FRAGRANCE</h1>
        <p>In the beginning, when the world was void and formless, a whisper of creation filled the air—Let There Be Fragrance.</p>
      </div>

        <div className="mt-10 mb-10 pb-20 ">
        <h1 className="text-3xl font-semibold">Mission</h1>
        <p>At Let There Be Fragrance, our mission is to create captivating, high-quality scents that tell stories, spark memories, and celebrate individuality. </p>
      </div>

        <div className="mt-10 mb-10 pb-20">
        <h1 className="text-3xl font-semibold">Vision</h1>
        <p>To awaken the senses and elevate everyday moments through the transformative power of fragrance, crafting a world where scent becomes a universal language of beauty, emotion, and identity.</p>
      </div>

      <div className="border m-7 p-20">
        <p>“Let There Be Fragrance is more than a brand. It’s a movement. A quiet revolution of self-expression.  Let scent be your story. Let it linger. Let it speak.”
 Let there be fragrance</p>
      </div>


    </div>
  );
};

export default AboutUs;
