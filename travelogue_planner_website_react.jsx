export default function TraveloguePlanner() {
  const destinations = [
    {
      city: 'Kyoto',
      country: 'Japan',
      vibe: 'Temples, tea houses, and quiet streets',
      image:
        'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
    },
    {
      city: 'Reykjavík',
      country: 'Iceland',
      vibe: 'Northern lights and volcanic adventures',
      image:
        'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=1200&auto=format&fit=crop',
    },
    {
      city: 'Munnar',
      country: 'India',
      vibe: 'Tea plantations and misty hills',
      image:
        'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const itinerary = [
    {
      day: 'Day 1',
      title: 'Arrival & Café Hopping',
      description: 'Check in, explore local cafés, and capture your first journal entries.',
    },
    {
      day: 'Day 2',
      title: 'Hidden Spots Tour',
      description: 'Discover scenic places with a custom walking route and photo checklist.',
    },
    {
      day: 'Day 3',
      title: 'Travel Reflection',
      description: 'Write memories, upload photos, and rate your favorite moments.',
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      <header className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-fuchsia-500/10 to-amber-400/10 blur-3xl" />

        <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">Nomad Notes</h1>
            <p className="text-sm text-neutral-400">Travelogue Planning Platform</p>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-neutral-300">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#destinations" className="hover:text-white transition">Destinations</a>
            <a href="#planner" className="hover:text-white transition">Planner</a>
            <button className="bg-white text-black px-4 py-2 rounded-full font-medium hover:scale-105 transition">
              Start Planning
            </button>
          </div>
        </nav>

        <section className="relative z-10 max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm text-neutral-300 mb-6">
              ✈️ Smart Journaling + Itinerary Builder
            </div>

            <h2 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
              Plan journeys.
              <span className="block text-cyan-400">Capture stories.</span>
            </h2>

            <p className="mt-6 text-lg text-neutral-300 max-w-xl leading-relaxed">
              Design immersive travel plans, organize memories, and turn every trip into a beautiful digital travelogue.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
                Create New Trip
              </button>
              <button className="border border-white/20 px-6 py-3 rounded-2xl hover:bg-white/5 transition">
                Explore Templates
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-8 -left-8 h-32 w-32 bg-fuchsia-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-8 -right-8 h-40 w-40 bg-cyan-500/20 rounded-full blur-3xl" />

            <div className="relative bg-white/5 border border-white/10 rounded-[32px] p-6 backdrop-blur-xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1200&auto=format&fit=crop"
                alt="Travel planning"
                className="rounded-3xl h-[420px] w-full object-cover"
              />

              <div className="grid grid-cols-2 gap-4 mt-5">
                <div className="bg-neutral-900 rounded-2xl p-4 border border-white/10">
                  <p className="text-sm text-neutral-400">Trips Planned</p>
                  <h3 className="text-3xl font-bold mt-1">128</h3>
                </div>

                <div className="bg-neutral-900 rounded-2xl p-4 border border-white/10">
                  <p className="text-sm text-neutral-400">Journal Entries</p>
                  <h3 className="text-3xl font-bold mt-1">2.4k</h3>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-20 space-y-24">
        <section id="features">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <p className="text-cyan-400 font-medium mb-2">FEATURES</p>
              <h3 className="text-4xl font-bold">Everything for modern explorers</h3>
            </div>
            <p className="text-neutral-400 max-w-xl">
              Built for solo travelers, creators, backpackers, and groups who want more than a basic itinerary.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              {
                title: 'AI Trip Planner',
                desc: 'Generate personalized itineraries based on your vibe, budget, and travel dates.',
                icon: '🧭',
              },
              {
                title: 'Travel Journals',
                desc: 'Write memories daily and attach photos, maps, and mood notes.',
                icon: '📓',
              },
              {
                title: 'Collaborative Planning',
                desc: 'Invite friends to edit routes, vote on places, and split expenses.',
                icon: '👥',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition duration-300"
              >
                <div className="text-4xl mb-5">{feature.icon}</div>
                <h4 className="text-2xl font-semibold">{feature.title}</h4>
                <p className="mt-4 text-neutral-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="destinations">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-fuchsia-400 font-medium mb-2">POPULAR DESTINATIONS</p>
              <h3 className="text-4xl font-bold">Find your next adventure</h3>
            </div>

            <button className="border border-white/20 px-5 py-3 rounded-2xl hover:bg-white/5 transition">
              View All Places
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mt-10">
            {destinations.map((place) => (
              <div
                key={place.city}
                className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5"
              >
                <div className="overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.city}
                    className="h-80 w-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="text-2xl font-semibold">{place.city}</h4>
                      <p className="text-neutral-400">{place.country}</p>
                    </div>
                    <button className="bg-white text-black rounded-full px-4 py-2 text-sm font-medium">
                      Save
                    </button>
                  </div>

                  <p className="mt-4 text-neutral-300">{place.vibe}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="planner" className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="bg-gradient-to-br from-cyan-500/10 to-fuchsia-500/10 border border-white/10 rounded-[32px] p-8">
            <p className="text-cyan-400 font-medium mb-2">ITINERARY SAMPLE</p>
            <h3 className="text-4xl font-bold mb-8">A seamless travel timeline</h3>

            <div className="space-y-5">
              {itinerary.map((item) => (
                <div
                  key={item.day}
                  className="bg-black/30 border border-white/10 rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-xl font-semibold">{item.title}</h4>
                    <span className="text-sm text-cyan-300">{item.day}</span>
                  </div>
                  <p className="text-neutral-300 mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white text-black rounded-[32px] p-8 shadow-2xl">
            <p className="text-sm font-medium text-neutral-500">CREATE A NEW TRIP</p>
            <h3 className="text-4xl font-black mt-2">Start your next story</h3>

            <div className="mt-8 space-y-5">
              <div>
                <label className="text-sm font-medium">Destination</label>
                <input
                  className="w-full mt-2 rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="e.g. Bali, Indonesia"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Start Date</label>
                  <input
                    type="date"
                    className="w-full mt-2 rounded-2xl border border-neutral-200 px-4 py-3 outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">End Date</label>
                  <input
                    type="date"
                    className="w-full mt-2 rounded-2xl border border-neutral-200 px-4 py-3 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Travel Style</label>
                <select className="w-full mt-2 rounded-2xl border border-neutral-200 px-4 py-3 outline-none">
                  <option>Adventure</option>
                  <option>Luxury</option>
                  <option>Backpacking</option>
                  <option>Relaxation</option>
                </select>
              </div>

              <button className="w-full bg-black text-white rounded-2xl py-4 font-semibold hover:opacity-90 transition">
                Generate Travelogue Plan
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 mt-24">
        <div className="max-w-7xl mx-auto px-8 py-8 flex flex-wrap gap-4 items-center justify-between text-neutral-400 text-sm">
          <p>© 2026 Nomad Notes — Designed for curious travelers.</p>

          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">YouTube</a>
            <a href="#" className="hover:text-white transition">Community</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
