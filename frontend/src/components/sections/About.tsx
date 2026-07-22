import Container from "../common/Container";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Community Welfare Programs",
  "Educational Support",
  "Volunteer Opportunities",
  "Business Networking",
];

function About() {
  return (
    <section className="bg-slate-100 py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Side */}
          <div>
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              About AVAM Foundation
            </span>

            <h2 className="mt-6 text-4xl font-bold text-slate-900">
              Together We Create
              <span className="text-blue-700"> Lasting Impact</span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              AVAM Foundation is dedicated to empowering communities through
              education, social welfare, business collaboration and volunteer
              initiatives. We believe that together we can build a stronger,
              healthier and more connected society.
            </p>

            <div className="mt-8 space-y-4">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div className="rounded-3xl bg-white p-10 shadow-xl">
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-xl bg-blue-50 p-6 text-center">
                <h3 className="text-4xl font-bold text-blue-700">2500+</h3>
                <p className="mt-2 text-gray-600">Members</p>
              </div>

              <div className="rounded-xl bg-green-50 p-6 text-center">
                <h3 className="text-4xl font-bold text-green-700">100+</h3>
                <p className="mt-2 text-gray-600">Volunteers</p>
              </div>

              <div className="rounded-xl bg-orange-50 p-6 text-center">
                <h3 className="text-4xl font-bold text-orange-600">50+</h3>
                <p className="mt-2 text-gray-600">Events</p>
              </div>

              <div className="rounded-xl bg-purple-50 p-6 text-center">
                <h3 className="text-4xl font-bold text-purple-700">10+</h3>
                <p className="mt-2 text-gray-600">Programs</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;