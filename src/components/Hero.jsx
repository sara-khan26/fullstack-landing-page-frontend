import ContactForm from "./ContactForm";
 
const Hero = () => {
  return (
    <section className="min-h-screen bg-gray-50 flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              We Build Digital Solutions <br />
              That Grow Your Business
            </h1>

            <p className="text-gray-600 text-lg mb-6 max-w-xl">
              From idea to execution, we help businesses create modern,
              scalable, and impactful digital products.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li>Professional Team</li>
              <li>On-Time Delivery</li>
              <li>Quality Guaranteed</li>
            </ul>
          </div>

          <div>
            <ContactForm />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
