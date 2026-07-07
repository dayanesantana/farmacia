import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react";

function Footer() {
  let data = new Date().getFullYear();

  return (
    <>
      <div className="flex justify-center bg-teal-900 text-white">
        <div className="container flex flex-col items-center py-4">
          <p className="text-xl font-semibold">CuraVita | &copy; {data}</p>
          <div className="flex gap-2 mt-2">
            <a href="#" target="_blank">
              <LinkedinLogoIcon size={48} weight="bold" />
            </a>
            <a href="#" target="_blank">            
              <InstagramLogoIcon size={48} weight="bold" />
            </a>
            <a href="#" target="_blank">
              <FacebookLogoIcon size={48} weight="bold" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
export default Footer;
