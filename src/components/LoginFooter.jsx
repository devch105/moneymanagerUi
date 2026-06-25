import ShinyText from "./ShinyText";

const LoginFooter = () => {
  return (
    <footer className=" bg-transparent rounded-2xl backdrop-blur-md ">
      <div className="mx-auto text-center max-w-7xl">
        <h3 className="mt-4 text-3xl lg:text-4xl md:text-3xl font-extrabold leading-tight tracking-tight">
          <ShinyText
            text="Money Manager"
            speed={4}
            delay={0}
            color="#065F46"
            shineColor="#d4c8c8"
            spread={120}
            direction="up"
            yoyo={true}
            pauseOnHover={true}
            disabled={false}
          />
        </h3>

        <p className="mt-3 text-xl lg:text-2xl text-slate-500 m">
          Track expenses, manage income and achieve your financial goals.
        </p>
      </div>

      <div className="mt-3 mb-5  pt-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Money Manager. Made By Dev Dhama
      </div>
    </footer>
  );
};

export default LoginFooter;
