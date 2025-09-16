import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaBriefcase,
  FaWhatsapp,
} from "react-icons/fa";

const contacts = [
  {
    label: "Phone",
    value: "+20 1212257659",
    href: "tel:+201093035722",
    icon: <FaPhoneAlt className="text-xl text-primary" />,
  },
  {
    label: "WhatsApp",
    value: "+20 109 303 5722",
    href: "https://wa.me/201093035722",
    icon: <FaWhatsapp className="text-xl text-green-500" />,
  },
  {
    label: "Upwork",
    value: "upwork.com/freelancers/~ibrahimYasin",
    href: "https://www.upwork.com/freelancers/~01438171ee83bfc1bf?mp_source=share",
    icon: <FaBriefcase className="text-xl text-primary" />,
  },
  {
    label: "GitHub",
    value: "github.com/ibrahimyasin",
    href: "https://github.com/ibrahim607",
    icon: <FaGithub className="text-xl text-primary" />,
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/ibrahim-yasin-23501a250/",
    href: "https://www.linkedin.com/in/ibrahim-yasin-23501a250/",
    icon: <FaLinkedin className="text-xl text-primary" />,
  },
  {
    label: "Location",
    value: "Cairo, Egypt",
    href: "https://maps.google.com/?q=Cairo%20Egypt",
    icon: <FaMapMarkerAlt className="text-xl text-primary" />,
  },
];

export default function ContactMe() {
  return (
    <section
      id="contact"
      className="w-full max-w-4xl mx-auto px-4 py-16 flex flex-col gap-10"
    >
      <h2 className="text-3xl text-amber-50 font-bold tracking-tight text-center">
        Contact Me
      </h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {contacts.map(({ label, value, href, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex bg-black/70 text-amber-50 items-center gap-4 p-6 rounded-2xl shadow-sm hover:shadow-md transition hover:bg-purple-900"
          >
            {icon}
            <div>
              <p className="text-base text-amber-50 font-semibold">{label}</p>
              <p className="text-sm text-gray-300">{value}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
