import React from 'react';
import heroImg from './assets/product-hero.png';
import ingredientsImg from './assets/ingredients-black-seed.png';
import healthyHairImg from './assets/healthy-hair.png';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter text-emerald-900">Hairnature</div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#about" className="hover:text-emerald-700 transition-colors">About</a>
            <a href="#benefits" className="hover:text-emerald-700 transition-colors">Benefits</a>
            <a href="#ingredients" className="hover:text-emerald-700 transition-colors">Ingredients</a>
            <a href="#how-to-use" className="hover:text-emerald-700 transition-colors">How to Use</a>
            <a href="#faq" className="hover:text-emerald-700 transition-colors">FAQ</a>
          </nav>
          <button className="bg-emerald-800 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-emerald-900 transition-colors">
            Shop Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-stone-100 overflow-hidden">
        <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-2 lg:gap-8 items-center pt-12 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="mb-12 lg:mb-0">
            <h1 className="text-5xl md:text-6xl font-extrabold text-stone-900 leading-tight mb-6">
              Unlock Your Hair's <span className="text-emerald-800">Natural Potential.</span>
            </h1>
            <p className="text-lg text-stone-600 mb-8 max-w-lg">
              Harness the ancient power of Black Seed Oil for thicker, fuller, and healthier hair. Experience the "Blessed Seed" difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-emerald-800 text-white px-8 py-4 rounded-lg font-bold hover:bg-emerald-900 transition-shadow shadow-lg">
                Shop Hairnature Now
              </button>
              <button className="bg-white text-emerald-800 border-2 border-emerald-800 px-8 py-4 rounded-lg font-bold hover:bg-emerald-50 transition-colors">
                Discover the Science
              </button>
            </div>
          </div>
          <div className="relative">
            <img 
              src={heroImg} 
              alt="Hairnature Product" 
              className="rounded-2xl shadow-2xl w-full object-cover h-[500px]"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-stone-900 mb-8">Our Story</h2>
          <p className="text-xl text-stone-600 leading-relaxed mb-12">
            At Hairnature, we believe that the secret to vibrant hair isn't found in a lab, but in the earth. Our journey began with a simple search for a clean, effective alternative to chemical-laden hair growth products. We rediscovered Nigella Sativa—Black Seed Oil—an ancient remedy used for millennia to restore and protect.
          </p>
          <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100">
            <h3 className="text-xl font-bold text-emerald-900 mb-4">Our Mission</h3>
            <p className="text-stone-700">
              To empower your hair journey with the purest botanical ingredients. We combine traditional wisdom with modern hair care needs to create products that actually work, without the side effects.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src={healthyHairImg} 
                alt="Healthy Shiny Hair" 
                className="rounded-2xl shadow-xl w-full object-cover h-[600px]"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-stone-900 mb-8">Why Your Hair Will Love It</h2>
              <ul className="space-y-6">
                {[
                  { title: "Natural Growth Stimulant", desc: "Contains Thymoquinone, a potent bioactive compound that helps nourish hair follicles and encourage growth." },
                  { title: "Scalp Harmony", desc: "Its anti-inflammatory and antifungal properties soothe irritation and help eliminate dandruff at the source." },
                  { title: "Reduced Breakage", desc: "Packed with essential fatty acids (Omega 3, 6, and 9) that strengthen the hair shaft and prevent split ends." },
                  { title: "Intense Shine", desc: "Seals moisture into the hair cuticle, leaving your hair looking lustrous and feeling soft." }
                ].map((benefit, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900">{benefit.title}</h4>
                      <p className="text-stone-600">{benefit.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section id="ingredients" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-stone-900 mb-4">Our Signature Ingredients</h2>
          <p className="text-stone-600 mb-16 max-w-2xl mx-auto">
            We don't hide behind "fragrance" or fillers. Every drop serves a purpose.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Pure Organic Black Seed Oil", desc: "Our star ingredient, cold-pressed to retain maximum potency." },
              { name: "Premium Castor Oil", desc: "Provides a protective barrier and deep hydration to support thickness." },
              { name: "Rosemary Essential Oil", desc: "Known for improving scalp circulation and clarity." },
              { name: "Vitamin E", desc: "A powerful antioxidant that defends against environmental stressors." }
            ].map((ing, i) => (
              <div key={i} className="p-6 bg-stone-50 rounded-xl border border-stone-100 hover:shadow-md transition-shadow">
                <h4 className="font-bold text-emerald-900 mb-2">{ing.name}</h4>
                <p className="text-sm text-stone-600">{ing.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <img src={ingredientsImg} alt="Black Seeds" className="rounded-2xl mx-auto max-w-md shadow-lg" />
          </div>
        </div>
      </section>

      {/* How to Use */}
      <section id="how-to-use" className="py-24 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-16 text-center">How to Use</h2>
          <div className="grid md:grid-cols-5 gap-8">
            {[
              { step: "Patch Test", desc: "Apply a small amount to a discreet area to check for sensitivity." },
              { step: "Apply", desc: "Dispense 3-5 drops into your palms or directly onto the scalp." },
              { step: "Massage", desc: "Using fingertips, massage gently for 5-10 minutes." },
              { step: "Wait", desc: "Allow it to penetrate for at least 30 minutes or overnight." },
              { step: "Cleanse", desc: "Wash your hair with a gentle shampoo." }
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                  {i + 1}
                </div>
                <h4 className="font-bold mb-2">{step.step}</h4>
                <p className="text-emerald-100 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-16 text-center italic text-emerald-200">
            Recommended use: 2-3 times per week.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-stone-900 mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            {[
              { q: "How long does it take to see results?", a: "Scalp comfort often improves after the first use. For visible changes in hair density and growth, we recommend consistent use for 8-12 weeks." },
              { q: "Is Hairnature oil greasy?", a: "While it is an oil, it is designed to be absorbed by the scalp. When used as a pre-wash treatment, it washes out easily, leaving no heavy residue." },
              { q: "Can I use this on my beard?", a: "Absolutely! Black Seed Oil is excellent for beard growth and softening facial hair." },
              { q: "Is it safe for color-treated hair?", a: "Yes. Our formula is 100% natural and free from harsh chemicals that strip color." }
            ].map((item, i) => (
              <div key={i}>
                <h4 className="font-bold text-stone-900 mb-2">Q: {item.q}</h4>
                <p className="text-stone-600">A: {item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold text-white mb-6">Hairnature</div>
              <p className="text-sm">Natural hair care powered by the ancient wisdom of Black Seed Oil.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Contact Us</h4>
              <ul className="text-sm space-y-4">
                <li>Email: hello@hairnature.co</li>
                <li>Social: @HairnatureOfficial</li>
                <li>123 Botanical Way, Nature's Valley, CA</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Links</h4>
              <ul className="text-sm space-y-4">
                <li><a href="#about" className="hover:text-white">About</a></li>
                <li><a href="#benefits" className="hover:text-white">Benefits</a></li>
                <li><a href="#ingredients" className="hover:text-white">Ingredients</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Join our Newsletter</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-stone-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-emerald-500" 
                />
                <button className="bg-emerald-800 text-white px-4 py-2 rounded-r-lg hover:bg-emerald-700">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 text-center text-xs">
            &copy; {new Date().getFullYear()} Hairnature. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
