import Container from "../common/Container";
import {
  HeartHandshake,
  GraduationCap,
  Briefcase,
  Gift,
} from "lucide-react";

const programs = [
  {
    icon: HeartHandshake,
    title: "Community Welfare",
    description:
      "Supporting families through social welfare initiatives and community outreach.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Empowering students with educational support, scholarships and skill development.",
  },
  {
    icon: Briefcase,
    title: "Business Support",
    description:
      "Helping entrepreneurs and professionals grow through networking and guidance.",
  },
  {
    icon: Gift,
    title: "Special Rewards",
    description:
      "Recognizing members and volunteers for their dedication and service.",
  },
];

function Programs() {
  return (
    <section className="bg-white py-24">
      <Container>

        <div className="text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Our Programs
          </h2>

          <p className="mt-4 text-gray-600">
            Making a meaningful impact through our initiatives.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <div
                key={program.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-full bg-blue-100 p-4">
                  <Icon className="h-8 w-8 text-blue-700" />
                </div>

                <h3 className="text-xl font-semibold">
                  {program.title}
                </h3>

                <p className="mt-4 text-gray-600">
                  {program.description}
                </p>
              </div>
            );
          })}

        </div>

      </Container>
    </section>
  );
}

export default Programs;