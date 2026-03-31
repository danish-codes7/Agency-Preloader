import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef, useState } from "react";

const App = () => {
  const watchRef = useRef(null);
  const navRef = useRef(null);
  const leftRef = useRef(null);
  const paraRef = useRef(null);

  const nameRef = useRef(null);
  const colorRef = useRef(null);
  const priceRef = useRef(null);
  const CTARef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const counterRef = useRef(null);
  const barRef = useRef(null);

  const loader1Ref = useRef(null);
  const loader2Ref = useRef(null);

  useGSAP(() => {
    const obj = { value: 0 };

    const tl = gsap.timeline();

    tl.to(obj, {
      value: 100,
      duration: 1.6,
      onUpdate: () => {
        const value = Math.floor(obj.value);
        counterRef.current.innerText = `${value}%`;

        // update progress bar width
        barRef.current.style.width = `${value}%`;
      },
      delay: 0.3,
    });

    tl.to(
      loader1Ref.current,
      {
        y: "-100%",
        duration: 1.5,
        display: "none",
        ease: "expo.inOut",
      },
      "+=0.5",
    );

    tl.to(
      loader2Ref.current,
      {
        y: "100%",
        duration: 1.5,
        display: "none",
        ease: "expo.inOut",
      },
      "<",
    );

    tl.from(
      navRef.current,
      {
        y: -30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      },
      "+=0.1",
    );
    tl.from(
      watchRef.current,
      { y: -630, duration: 2, ease: "expo.out" },
      "<",
    );

    tl.from(
      leftRef.current,
      { y: -100, stagger: 1, opacity: 0, duration: 1.2, ease: "power3.out" },
      "<",
    );
    tl.from(
      paraRef.current,
      { x: -100, opacity: 0, duration: 2, ease: "power2.inOut" },
      "<",
    );
    tl.from(
      nameRef.current,
      { opacity: 0, duration: 2, ease: "back.out(1.7)" },
      "<",
    );
    tl.from(
      colorRef.current,
      { opacity: 0, duration: 2, ease: "back.out(1.7)" },
      "<",
    );
    tl.from(
      priceRef.current,
      { opacity: 0, duration: 2, ease: "back.out(1.7)" },
      "<",
    );
    tl.from(
      CTARef.current,
      { x: 50, opacity: 0, duration: 2, ease: "elastic.out(1, 0.4)" },
      "<",
    );
  }, []);

  return (
    <div className="relative h-screen w-screen">
      <div className='min-h-screen w-screen bg-[url("https://i.pinimg.com/1200x/af/77/1c/af771cc65e15111095e50784786b21e5.jpg")] bg-cover bg-center overflow-x-hidden'>
        {/* ── NAVBAR ── */}
        <div
          ref={navRef}
          className="py-4 px-5 sm:px-8 lg:px-10 flex items-center justify-between relative z-50"
        >
          {/* LOGO */}
          <div className="flex flex-col items-center">
            <img
              className="h-10 sm:h-12 lg:h-16"
              src="/images/rolex-logo.png"
              alt="Rolex Logo"
            />
            <span className="font-[font1] text-white text-xs sm:text-sm">
              ROLEX
            </span>
          </div>

          {/* Desktop MENU (lg+) */}
          <div className="hidden lg:flex pr-10 flex-col items-center gap-4 font-bold font-[font1] text-lg text-white">
            <div className="flex items-center pl-20 gap-8">
              {["HOME", "COLLECTIONS"].map((item) => (
                <span key={item} className="relative cursor-pointer group">
                  <h1>{item}</h1>
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </span>
              ))}
            </div>
            <div className="flex gap-10 items-center">
              {["ABOUT", "SERVICE"].map((item) => (
                <span key={item} className="relative cursor-pointer group">
                  <h1>{item}</h1>
                  <span className="absolute left-0 bottom-0 w-full h-0.5 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </span>
              ))}
              <i className="ri-search-line cursor-pointer bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent text-2xl"></i>
              <i className="ri-heart-3-line cursor-pointer bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent text-2xl"></i>
            </div>
          </div>

          {/* Tablet MENU (sm–md) */}
          <div className="hidden sm:flex lg:hidden items-center gap-5 font-bold font-[font1] text-sm text-white">
            {["HOME", "COLLECTIONS", "ABOUT", "SERVICE"].map((item) => (
              <span key={item} className="relative cursor-pointer group">
                <h1>{item}</h1>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </span>
            ))}
            <i className="ri-search-line cursor-pointer bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent text-xl"></i>
            <i className="ri-heart-3-line cursor-pointer bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent text-xl"></i>
          </div>

          {/* Mobile Hamburger (xs) */}
          <button
            className="sm:hidden text-white text-2xl focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <i className={menuOpen ? "ri-close-line" : "ri-menu-line"}></i>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="sm:hidden absolute top-[72px] left-0 w-full bg-black/80 backdrop-blur-sm z-40 flex flex-col items-center gap-6 py-8 font-[font1] text-white font-bold text-lg">
            {["HOME", "COLLECTIONS", "ABOUT", "SERVICE"].map((item) => (
              <span
                key={item}
                className="cursor-pointer hover:text-[#C9A96E] transition-colors duration-200"
              >
                {item}
              </span>
            ))}
            <div className="flex gap-6 mt-2">
              <i className="ri-search-line cursor-pointer text-2xl text-[#C9A96E]"></i>
              <i className="ri-heart-3-line cursor-pointer text-2xl text-[#C9A96E]"></i>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════
          MOBILE layout  (< sm = < 640px)
          Stacked: watch → left text → right info
      ══════════════════════════════════════ */}
        <div className="sm:hidden flex flex-col items-center px-5 pt-4 pb-10 gap-6">
          <img
            ref={watchRef}
            className="h-56 object-contain"
            src="/images/watch.png"
            alt="Rolex Watch"
          />

          <div ref={leftRef} className="w-full text-center">
            <h1 className="text-sm text-white tracking-tighter font-bold uppercase font-[font1]">
              limited collection
            </h1>
            <h1 className="text-5xl bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent mt-3 font-bold uppercase font-[font4]">
              classic <br /> watch
            </h1>
            <h1 className="font-thin text-white uppercase tracking-widest mt-2 text-xs">
              starting in the swiss mountains
            </h1>
            <div className="w-32 rounded-full h-0.5 bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] mt-4 mx-auto" />
            <p
              ref={paraRef}
              className="text-sm font-medium mt-2 text-white font-[font1] uppercase leading-relaxed"
            >
              A symphony of precision and elegance, this watch is a marvel of
              modern horology. Its heart beats with the Caliber 3235.
            </p>
          </div>

          <div className="w-full flex flex-col items-center gap-4">
            <h1
              ref={nameRef}
              className="text-2xl uppercase font-bold bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent font-[font2] text-center"
            >
              Rolex Submariner
            </h1>

            <div ref={colorRef} className="flex flex-col items-center">
              <p className="text-base text-white font-[font1]">colors</p>
              <div className="flex bg-white w-32 px-4 py-2 rounded-full items-center justify-center gap-5 mt-2">
                <div className="h-5 w-5 hover:scale-125 transition-all duration-300 cursor-pointer rounded-full bg-[#275e3b]" />
                <div className="h-5 w-5 hover:scale-125 transition-all duration-300 cursor-pointer rounded-full bg-black" />
                <div className="h-5 w-5 hover:scale-125 transition-all duration-300 cursor-pointer rounded-full bg-[#C9A96E]" />
              </div>
            </div>

            <div
              ref={priceRef}
              className="border-2 border-white flex items-center justify-center p-2 rounded-2xl w-full max-w-xs"
            >
              <h1 className="text-base text-white font-[font1]">
                MRP : $ 9,450 - $ 16,800
              </h1>
            </div>

            <div ref={CTARef} className="flex items-center gap-4">
              <button className="bg-white rounded-full hover:scale-110 transition-all duration-300 cursor-pointer px-5 py-2 font-bold">
                <span className="bg-gradient-to-br text-base font-[font1] from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent">
                  Buy Now
                </span>
              </button>
              <button className="bg-white hover:scale-110 transition-all duration-300 cursor-pointer rounded-full px-5 py-2 font-bold">
                <span className="bg-gradient-to-br text-base font-[font1] from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent">
                  discover
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
          TABLET layout  (sm–lg = 640–1023px)
          Watch centered top, two columns below
      ══════════════════════════════════════ */}
        <div className="hidden sm:flex lg:hidden flex-col items-center px-8 pt-2 pb-10 gap-4">
          <img
            ref={watchRef}
            className="h-72 object-contain"
            src="/images/watch.png"
            alt="Rolex Watch"
          />

          <div className="w-full flex justify-between items-start gap-6 mt-2">
            {/* Left column */}
            <div ref={leftRef} className="flex-1">
              <h1 className="text-xl text-white tracking-tighter font-bold uppercase font-[font1]">
                limited collection
              </h1>
              <h1 className="text-5xl bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent mt-3 font-bold uppercase font-[font4] leading-tight">
                classic <br /> watch
              </h1>
              <h1 className="font-thin text-white uppercase tracking-widest mt-2 text-xs">
                starting in the swiss mountains
              </h1>
              <div className="w-32 rounded-full h-0.5 bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] mt-4" />
              <p
                ref={paraRef}
                className="text-sm font-medium mt-2 text-white font-[font1] uppercase leading-relaxed max-w-xs"
              >
                A symphony of precision and elegance, this watch is a marvel of
                modern horology. Its heart beats with the Caliber 3235.
              </p>
            </div>

            {/* Right column */}
            <div className="flex-1 flex flex-col items-start gap-4 mt-4">
              <h1
                ref={nameRef}
                className="text-2xl uppercase font-bold bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent font-[font2]"
              >
                Rolex Submariner
              </h1>

              <div ref={colorRef}>
                <p className="text-base text-white font-[font1]">colors</p>
                <div className="flex bg-white w-32 px-4 py-2 rounded-full items-center justify-center gap-5 mt-2">
                  <div className="h-5 w-5 hover:scale-125 transition-all duration-300 cursor-pointer rounded-full bg-[#275e3b]" />
                  <div className="h-5 w-5 hover:scale-125 transition-all duration-300 cursor-pointer rounded-full bg-black" />
                  <div className="h-5 w-5 hover:scale-125 transition-all duration-300 cursor-pointer rounded-full bg-[#C9A96E]" />
                </div>
              </div>

              <div
                ref={priceRef}
                className="border-2 border-white flex items-center justify-center p-2 rounded-2xl w-full"
              >
                <h1 className="text-base text-white font-[font1]">
                  MRP : $ 9,450 - $ 16,800
                </h1>
              </div>

              <div ref={CTARef} className="flex items-center gap-4">
                <button className="bg-white rounded-full hover:scale-110 transition-all duration-300 cursor-pointer px-5 py-2 font-bold">
                  <span className="bg-gradient-to-br text-base font-[font1] from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent">
                    Buy Now
                  </span>
                </button>
                <button className="bg-white hover:scale-110 transition-all duration-300 cursor-pointer rounded-full px-5 py-2 font-bold">
                  <span className="bg-gradient-to-br text-base font-[font1] from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent">
                    discover
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 
          DESKTOP layout  (lg+ = 1024px+)
          Original three-column side-by-side
       */}
        <div className="hidden lg:flex w-full items-center gap-4">
          {/* Left-content */}
          <div ref={leftRef} className="p-5 pl-10 mt-5 shrink-0">
            <h1 className="text-4xl text-white tracking-tighter whitespace-nowrap font-bold uppercase font-[font1]">
              limited collection
            </h1>
            <h1 className="text-8xl bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent mt-5 whitespace-nowrap font-bold uppercase font-[font4]">
              classic <br /> watch
            </h1>
            <h1 className="font-thin text-white uppercase tracking-widest ml-2 mt-3 text-xl">
              starting in the swiss mountains
            </h1>
            <div className="w-50 rounded-full h-1 bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] mt-8" />
            <p
              ref={paraRef}
              className="text-lg w-[30rem] font-medium mt-2 pr-10 text-white font-[font1] uppercase"
            >
              A symphony of precision and elegance , this watch is a marvel of
              modern horology. Its heart beats with the Caliber 3235.
            </p>
          </div>

          {/* Center Watch Image */}
          <img
            ref={watchRef}
            className="h-110 ml-5 shrink-0"
            src="/images/watch.png"
            alt="Rolex Watch"
          />

          {/* Right-content */}
          <div className="ml-24 mt-40 shrink-0">
            <h1
              ref={nameRef}
              className="text-4xl uppercase whitespace-nowrap font-bold bg-gradient-to-br from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent font-[font2]"
            >
              Rolex Submariner
            </h1>

            <div ref={colorRef}>
              <p className="text-xl mt-5 text-white font-[font1]">colors</p>
              <div className="flex bg-white w-35 px-4 py-3 rounded-full items-center justify-center gap-5 mt-2">
                <div className="h-5 w-5 hover:scale-125 transition-all duration-300 cursor-pointer rounded-full bg-[#275e3b]" />
                <div className="h-5 w-5 hover:scale-125 transition-all duration-300 cursor-pointer rounded-full bg-black" />
                <div className="h-5 w-5 hover:scale-125 transition-all duration-300 cursor-pointer rounded-full bg-[#C9A96E]" />
              </div>
            </div>

            <div
              ref={priceRef}
              className="border-2 border-white flex items-center justify-center p-2 rounded-2xl mt-5 w-90"
            >
              <h1 className="text-xl text-white font-[font1]">
                MRP : $ 9,450 - $ 16,800
              </h1>
            </div>

            <div ref={CTARef} className="mt-8 flex items-center gap-5">
              <button className="bg-white rounded-full hover:scale-110 transition-all duration-300 cursor-pointer px-6 py-3 font-bold">
                <span className="bg-gradient-to-br text-lg font-[font1] from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent">
                  Buy Now
                </span>
              </button>
              <button className="bg-white hover:scale-110 transition-all duration-300 cursor-pointer rounded-full px-6 py-3 font-bold">
                <span className="bg-gradient-to-br text-lg font-[font1] from-[#3d2b1a] via-[#C9A96E] to-[#DFDBD0] bg-clip-text text-transparent">
                  discover
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed top-0 left-0 w-full h-screen z-999">
        <div ref={loader1Ref} className="h-[50%] flex flex-col items-center justify-between w-full bg-white">
          <div className="w-full h-3 rounded-2xl overflow-hidden">
            <div ref={barRef} className="h-full w-0 bg-green-900"></div>
          </div>
          <img className="h-30" src="/images/rolex-logo.png" alt="" />
        </div>
        <div
          ref={loader2Ref}
          className="h-[50%] relative w-full bg-white flex items-end justify-start"
        >
          <h1 className="text-3xl absolute top-0 left-[45.5vw] text-green-900 font-bold font-[font1]">ROLEX</h1>
          <h1 ref={counterRef} className="text-7xl text-green-900 p-10 font-[font1]">
            0%
          </h1>
        </div>
      </div>
    </div>
  );
};

export default App;
