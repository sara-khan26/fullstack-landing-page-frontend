const features = [
  {
    title: "Quality Work",
    description:
      "We ensure high standards in every project we deliver."
  },
  {
    title: "Experienced Team",
    description:
      "Our team consists of skilled professionals with real-world experience."
  },
  {
    title: "On-Time Delivery",
    description:
      "We respect deadlines and deliver projects on schedule."
  },
  {
    title: "Customer Support",
    description:
      "We provide continuous support even after project completion."
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-gray-50" id="why-choose-us">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
