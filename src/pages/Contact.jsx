import { BiEnvelope, BiMap, BiPhone } from "react-icons/bi";

const Contact = () => {
  return (
    <section className="py-10 px-5">
      <div className="container mx-auto">
        <h1 className="text-5xl font-semibold text-slate-900">Contact Us</h1>

        <ul className="mt-8">
          <li className="flex items-center py-2 text-xl">
            <BiMap className="text-3xl text-emerald-600" />
            <a
              href="https://maps.app.goo.gl/7Qkt1ZzsZ6yHvbR97"
              className="px-2 hover:text-emerald-700 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              245 Wellness Ave, Suite 12, New York, NY 10029
            </a>
          </li>
          <li className="flex items-center py-2 text-xl">
            <BiPhone className="text-3xl text-emerald-600" />
            <a
              href="tel:+11234567890"
              className="px-2 hover:text-emerald-700 hover:underline"
            >
              +1 (123) 456-7890
            </a>
          </li>
          <li className="flex items-center py-2 text-xl">
            <BiEnvelope className="text-3xl text-emerald-600" />
            <a
              href="mailto:care@medease.com"
              className="px-2 hover:text-emerald-700 hover:underline"
            >
              care@medease.com
            </a>
          </li>
        </ul>

        <div className="py-10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.9014013392627!2d-73.95479722398747!3d40.77978323401345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f917ea7a2b%3A0xc8c0ae1c7ec775d1!2sMount%20Sinai%20Hospital!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="600"
            allowfullscreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
