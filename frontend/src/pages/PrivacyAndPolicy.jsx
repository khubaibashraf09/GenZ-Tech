import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const PrivacyAndPolicy = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t border-gray-300">
        <Title text1={"PRIVACY &"} text2={"POLICY"} />
      </div>
      <div className="my-10 flex flex-col lg:flex-row  gap-16">
        <img src={assets.privacy} className="w-full lg:max-w-[450px]" alt="" />
        <div className="flex flex-col justify-center gap-6 lg:w-2/4 text-gray-600">
          <p>
            Welcome to{" "}
            <span className="text-gray-700 hover:underline font-medium">
              <Link to={"/"}>GenZ Tech</Link>
            </span>
            . Your privacy is important to us, and this Privacy Policy explains
            how we collect, use, disclose, and safeguard your information when
            you visit our website, including any other media form, media
            channel, or mobile website related or connected to it.
          </p>

          <p>
            By accessing or using our website, you agree to this Privacy Policy.
            If you do not agree with the terms of this policy, please do not
            access the site.
          </p>
          <p>
            When you use our Platform, we collect and store your information
            which is provided by you from time to time. Once you give us your
            personal data, you are not anonymous to us. Where possible, we
            indicate which fields are required and which fields are optional.
            You always have the option to not provide data by choosing not to
            use a particular service, product or feature on the Platform.
          </p>
          <b className="text-gray-800 ">Our Mission</b>
          <p>
            Our mission at{" "}
            <span className="font-medium text-gray-700 hover:underline">
              <Link to={"/"}>GenZ Tech</Link>
            </span>{" "}
            is to empower customers with choice, convenience, and confidence.
            We're dedicated to providing a seamless shopping experience that
            exceeds expectations, from browsing and ordering to delivery and
            beyond.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyAndPolicy;
