import { Contact as ContactComp } from "../../components";
import {
  //   Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardContentWrapper,
} from "@/components/ui/card";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <>
      {/*  Headline */}
      <div className="w-full text-center px-4 md:px-8 lg:px-16 py-8 bg-white">
        <h1 className="text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-bold leading-snug text-gray-900 max-w-4xl mx-auto">
          Your idea deserves <span className="text-red-600">capital</span>,{" "}
          <span className="text-red-600">cloud</span>, and{" "}
          <span className="text-red-600">confidence</span>. <br />
          We bring all three.
        </h1>
      </div>

      <div className="flex flex-col relative py-12 sm:py-20 px-4 md:px-6 bg-gradient-to-tr from-red-700 to-red-400 text-white justify-center items-center overflow-hidden">
        <div className="flex justify-center items-center mb-7">
          {/* <Card className="bg-transparent shadow-none border-none py-0 justify-start"> */}
          <CardContentWrapper className="">
            <CardHeader>
              <CardDescription className="text-2xl lg:text-3xl xl:text-4xl font-bold text-black leading-snug mb-3 z-10">
                <span className="text-white">|</span> Get in Touch
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="max-w-4xl text-sm md:text-base xl:text-lg font-medium text-white leading-relaxed mb-6 z-10">
                Whether you’re a startup with a bold pitch deck, an AI company
                needing structured datasets, or a SaaS team looking for secure
                hosting—Mark One is your partner.
              </p>
              <div>
                <p className="text-base md:text-base xl:text-lg font-bold text-black">
                  Contact Support
                </p>
                <Link
                  to="mailto:hello@markone.example.com"
                  className="hover:text-gray-500 flex items-center gap-1.5"
                >
                  <Mail className="size-4" />
                  hello@markone.example.com
                </Link>
              </div>
            </CardContent>
          </CardContentWrapper>
          {/* </Card> */}
        </div>
        <BackgroundBeams />
      </div>
      <ContactComp />
      <div className="w-full text-center pt-4 sm:pt-8 md:pt-8 pb-8 lg:px-16 py-4 sm:py-8 bg-white">
        <h2 className="text-lg md:text-2xl lg:text-3xl font-semibold text-gray-900">
          <span className="text-red-600">Pitch in. Plug in.</span>{" "}
          <span className="text-red-600">Power up</span> — with Mark One.
        </h2>
      </div>
    </>
  );
};

export default Contact;
