const integrations = [
  {
    icon: "payments",
    label: "بوابات دفع",
  },
  {
    icon: "local_shipping",
    label: "شركات شحن",
  },
  {
    icon: "storefront",
    label: "منصات تجارة",
  },
  {
    icon: "cloud_sync",
    label: "تطبيقات سحابية",
  },
];

const Integrations = () => {
  return (
    <section className="bg-white border-b-2 border-slate-700 px-6 py-16 md:px-24 md:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-12 text-3xl font-black">
          يرتبط بسلاسة مع أدواتك المفضلة
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 grayscale opacity-60">
          {integrations.map(({ icon, label }) => (
            <div
              key={icon}
              className="flex flex-col items-center gap-2 transition-all duration-300 hover:opacity-100 hover:grayscale-0"
            >
              <span
                className="material-symbols-outlined text-5xl"
                data-icon={icon}
              >
                {icon}
              </span>

              <span className="text-sm font-bold">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Integrations;
