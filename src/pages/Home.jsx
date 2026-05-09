import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/product-hero.png';
import ingredientsImg from '../assets/ingredients-black-seed.png';
import healthyHairImg from '../assets/healthy-hair.png';
import { CheckCircle } from 'lucide-react';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-stone-100 overflow-hidden">
        <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-2 lg:gap-12 items-center pt-12 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="mb-12 lg:mb-0">
            <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full mb-4 tracking-wider uppercase">
              100% Organic & Vegan
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-stone-900 leading-tight mb-6">
              Unlock Your Hair's <span className="text-emerald-800">Natural Potential.</span>
            </h1>
            <p className="text-lg text-stone-600 mb-8 max-w-lg leading-relaxed">
              Harness the ancient power of Black Seed Oil for thicker, fuller, and healthier hair. Experience the "Blessed Seed" difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/product/signature-growth-elixir" className="bg-emerald-800 text-white px-8 py-4 rounded-lg font-bold hover:bg-emerald-900 transition-all shadow-lg text-center">
                Shop Signature Elixir
              </Link>
              <a href="#about" className="bg-white text-emerald-800 border-2 border-emerald-800 px-8 py-4 rounded-lg font-bold hover:bg-emerald-50 transition-colors text-center">
                Discover the Science
              </a>
            </div>
          </div>
          <div className="relative">
            <img 
              src={heroImg} 
              alt="Hairnature Signature Elixir" 
              className="rounded-2xl shadow-2xl w-full object-cover h-[500px] lg:h-[600px]"
            />
          </div>
        </div>
      </section>

      {/* Trust Elements */}
      <section className="py-12 border-b border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16">
          <div className="flex items-center space-x-2 text-stone-500 font-medium">
            <CheckCircle className="text-emerald-600" size={20} />
            <span>Cruelty Free</span>
          </div>
          <div className="flex items-center space-x-2 text-stone-500 font-medium">
            <CheckCircle className="text-emerald-600" size={20} />
            <span>Organic Ingredients</span>
          </div>
          <div className="flex items-center space-x-2 text-stone-500 font-medium">
            <CheckCircle className="text-emerald-600" size={20} />
            <span>Sustainable Sourcing</span>
          </div>
          <div className="flex items-center space-x-2 text-stone-500 font-medium">
            <CheckCircle className="text-emerald-600" size={20} />
            <span>30-Day Guarantee</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-8 tracking-tight">Our Story</h2>
          <p className="text-xl text-stone-600 leading-relaxed mb-12">
            At Hairnature, we believe that the secret to vibrant hair isn't found in a lab, but in the earth. Our journey began with a simple search for a clean, effective alternative to chemical-laden hair growth products. We rediscovered Nigella Sativa—Black Seed Oil—an ancient remedy used for millennia to restore and protect.
          </p>
          <div className="bg-emerald-50 p-10 rounded-2xl border border-emerald-100 shadow-sm">
            <h3 className="text-2xl font-bold text-emerald-900 mb-4">Our Mission</h3>
            <p className="text-stone-700 text-lg max-w-2xl mx-auto">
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
                className="rounded-2xl shadow-xl w-full object-cover h-[500px] lg:h-[650px]"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-stone-900 mb-8 tracking-tight">Why Your Hair Will Love It</h2>
              <ul className="space-y-8">
                {[
                  { title: "Natural Growth Stimulant", desc: "Contains Thymoquinone, a potent bioactive compound that helps nourish hair follicles and encourage growth." },
                  { title: "Scalp Harmony", desc: "Its anti-inflammatory and antifungal properties soothe irritation and help eliminate dandruff at the source." },
                  { title: "Reduced Breakage", desc: "Packed with essential fatty acids (Omega 3, 6, and 9) that strengthen the hair shaft and prevent split ends." },
                  { title: "Intense Shine", desc: "Seals moisture into the hair cuticle, leaving your hair looking lustrous and feeling soft." }
                ].map((benefit, i) => (
                  <li key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center font-bold text-xl">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-stone-900 mb-2">{benefit.title}</h4>
                      <p className="text-stone-600 leading-relaxed text-lg">{benefit.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-12">
                <Link to="/product/signature-growth-elixir" className="inline-block bg-emerald-800 text-white px-10 py-5 rounded-lg font-bold hover:bg-emerald-900 transition-all shadow-md">
                   Experience the Results
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients Highlight */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-stone-900 mb-4 tracking-tight">Potent. Pure. Proven.</h2>
              <p className="text-stone-600 text-lg max-w-2xl mx-auto leading-relaxed">
                We believe in full transparency. No fillers, no "fragrance" loops, just concentrated botanical power.
              </p>
           </div>
           
           <div className="grid md:grid-cols-2 items-center gap-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {[
                    { name: "Organic Black Seed Oil", desc: "Follicle stimulation and anti-inflammatory support." },
                    { name: "Premium Castor Oil", desc: "Protective moisture barrier for visible thickness." },
                    { name: "Rosemary Essential Oil", desc: "Enhances scalp circulation and clarity." },
                    { name: "Pure Vitamin E", desc: "Antioxidant defense against environmental stress." }
                 ].map((item, i) => (
                    <div key={i} className="p-6 bg-stone-50 rounded-xl border border-stone-100">
                       <h4 className="font-bold text-emerald-900 mb-2">{item.name}</h4>
                       <p className="text-stone-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                 ))}
              </div>
              <div className="relative">
                 <img src={ingredientsImg} alt="Black Seeds and Oil" className="rounded-3xl shadow-2xl" />
                 <div className="absolute -bottom-6 -right-6 bg-emerald-800 text-white p-8 rounded-2xl hidden lg:block max-w-[250px] shadow-xl">
                    <p className="text-sm italic">"Cold-pressed to retain 100% of the active Thymoquinone content."</p>
                 </div>
              </div>
           </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-12 text-center tracking-tight">Common Questions</h2>
          <div className="space-y-8">
            {[
              { q: "How long does it take to see results?", a: "Scalp comfort often improves after the first use. For visible changes in hair density and growth, we recommend consistent use for 8-12 weeks." },
              { q: "Is Hairnature oil greasy?", a: "While it is an oil, it is designed to be absorbed by the scalp. When used as a pre-wash treatment, it washes out easily, leaving no heavy residue." },
              { q: "Can I use this on my beard?", a: "Absolutely! Black Seed Oil is excellent for beard growth and softening facial hair." },
              { q: "Is it safe for color-treated hair?", a: "Yes. Our formula is 100% natural and free from harsh chemicals that strip color." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
                <h4 className="font-bold text-stone-900 mb-3 text-lg">Q: {item.q}</h4>
                <p className="text-stone-600 leading-relaxed">A: {item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
