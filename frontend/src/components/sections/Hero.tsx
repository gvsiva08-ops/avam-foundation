import Container from "../common/Container";
import logo from "../../assets/logo.png";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-white py-20">

      {/* Background Watermark Logo */}
      <img
        src={logo}
        alt="AVAM Foundation Logo"
        className="absolute left-1/2 top-1/2 h-[700px] -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none select-none"
      />

      <Container>
        <div className="relative z-10 flex min-h-[80vh] flex-col items-center justify-center text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Welcome to AVAM Foundation
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight text-slate-900 md:text-7xl">
            Empowering Communities
            <br />
            <span className="text-blue-700">
              Building a Better Tomorrow
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-600">
            AVAM Foundation supports communities through education,
            social welfare, volunteer initiatives and technology,
            creating opportunities that inspire lasting positive change.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <button className="rounded-lg bg-blue-700 px-8 py-4 font-semibold text-white transition hover:bg-blue-800">
              Become a Member
            </button>

            <button className="rounded-lg border border-blue-700 px-8 py-4 font-semibold text-blue-700 transition hover:bg-blue-50">
              Learn More
            </button>

          </div>

        </div>
      </Container>

    </section>
  );
}

export default Hero;