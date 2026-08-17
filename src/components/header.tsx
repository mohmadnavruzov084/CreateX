import Logo from "../img/logo.svg";
import Chat from "../img/Chat.svg";
import Iphone from "../img/iPhone.svg";
export const Header = () => {
  return (
    <div className="flex max-w-[1230px] mx-auto px-4 justify-between items-center py-4 gap-15 pt-5">
      <div className="">
        <Logo />
      </div>
      <div className="flex gap-10 font-bold text-base leading-[160%] text-[#424551] mr-30 ">
        <a href="#" className="whitespace-nowrap">
          About Us
        </a>
        <a href="#">Services</a>
        <a href="#">News</a>
        <a href="#">Contacts</a>
      </div>
      <div className="flex justify-end gap-9  ">
        <div className="flex ">
          <div className="font-bold text-sm leading-[150%] text-[#424551] flex items-center gap-5 ">
            <div>
              <Iphone />
            </div>
            <div className="flex-col">
              Call us
              <div className="font-normal text-lg leading-[150%] text-[#1e212c] text-center items-center whitespace-nowrap">
                <a href="#">(405) 555-0128</a>
              </div>
            </div>
          </div>
        </div>
        <div className="flex ">
          <div className="font-bold text-sm leading-[150%] text-[#424551] flex items-center gap-5">
            <div>
              <Chat />
            </div>
            <div className="flex-col">
              Talk to us
              <div className="font-normal text-lg leading-[150%] text-[#1e212c] text-center items-center whitespace-nowrap">
                <a href="#">hello@createx.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
