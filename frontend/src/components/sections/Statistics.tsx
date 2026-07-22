import Container from "../common/Container";

const stats = [
  {
    number: "2,500+",
    label: "Members",
  },
  {
    number: "100+",
    label: "Volunteers",
  },
  {
    number: "50+",
    label: "Events Conducted",
  },
  {
    number: "10+",
    label: "Programs",
  },
];

function Statistics() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Our Impact
          </h2>

          <p className="mt-4 text-gray-600">
            Together we are creating meaningful change in our communities.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <h3 className="text-4xl font-bold text-blue-700">
                {item.number}
              </h3>

              <p className="mt-3 text-gray-600">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Statistics;