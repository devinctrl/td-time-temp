import TimeDisplay from './components/TimeDisplay.jsx';
import TempDisplay from './components/TempDisplay.jsx';

export default function App() {
  return (
    <main className="min-h-screen bg-white text-emerald-800">
      {/* Two columns: left content + right green panel */}
      <div className="mx-auto max-w-6xl grid md:grid-cols-[1fr_480px] min-h-screen">
        {/* LEFT: Time & Temp */}
        <section className="flex items-center">
          <div className="w-full px-10 md:px-14 py-12">
            <div className="border-r md:pr-12" /* divider to the right */>
              {/* Time block */}
              <div className="mb-10">
                <div className="text-2xl font-semibold tracking-tight">Time</div>
                <div className="mt-2">
                  {/* We’ll style the number inside TimeDisplay */}
                  <TimeDisplay />
                </div>
              </div>

              {/* Temp block */}
              <div>
                <div className="text-2xl font-semibold tracking-tight">Temp</div>
                <div className="mt-2">
                  <TempDisplay />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT: Green brand panel */}
        <aside className="bg-emerald-600 text-white flex flex-col">
          {/* Headline area */}
          <div className="flex-1 p-10 md:p-12 flex items-center">
            <div>
              <p className="text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-sm">
                Everything you’d expect
                <br />from a bank,
              </p>
              <p className="mt-4 text-2xl md:text-3xl font-semibold opacity-90">
                plus everything you wouldn’t.
              </p>
            </div>
          </div>

          {/* Bottom strip: logo + tagline */}
          <div className="bg-white text-emerald-800 px-6 py-4 flex items-center justify-between">
            {/* Faux TD logo box */}
            <div className="flex items-center gap-3">
              <div className="bg-emerald-600 text-white font-extrabold rounded-[2px] px-2 py-1 text-base leading-none">
                TD
              </div>
              <div className="font-semibold">Bank</div>
            </div>
            <div className="text-sm opacity-80">Unexpectedly Human</div>
          </div>
        </aside>
      </div>
    </main>
  );
}
