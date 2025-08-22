"use client";

const HiringProcess = () => {
  const steps = [
    {
      id: 1,
      title: "INQUIRY",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      icon: "/assets/image/Layer1.png", // <-- your image path
    },
    {
      id: 2,
      title: "SELECT DEVELOPERS",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      icon: "/assets/image/Layer2.png",
    },
    {
      id: 3,
      title: "TEAM INTEGRATION",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      icon: "/assets/image/Layer3.png",
    },
    {
      id: 4,
      title: "TEAM SCALING",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      icon: "/assets/image/Layer4.png",
    },
  ];

  return (
    <section
      className="relative w-full py-16 px-6 md:px-12 bg-cover bg-center"
      style={{ backgroundImage: "url('/assets/image/blog-bg1.png')" }}
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900">Our Hiring Process</h2>
        <p className="mt-2 text-gray-600">
          Take a look at our simple and straightforward process to hire software developers from ValueCoders.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {steps.map((step) => (
          <div key={step.id} className="flex flex-col items-center text-center relative">
            <div className="relative flex items-center justify-center w-32 h-32 rounded-full border-4 border-green-500 overflow-hidden">
              <img src={step.icon} alt={step.title} className="w-14 h-14 object-contain" />
              <div className="absolute -top-3 -right-3 bg-red-500 text-white w-8 h-8 flex items-center justify-center rounded-full font-bold">
                {step.id}
              </div>
            </div>
            <h3 className="mt-4 font-semibold text-gray-900">{step.title}</h3>
            <p className="mt-2 text-gray-600 text-sm">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HiringProcess;
