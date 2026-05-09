import productHero from '../assets/product-hero.png';
import ingredientsImg from '../assets/ingredients-black-seed.png';

export const products = [
  {
    id: 'signature-growth-elixir',
    name: 'Signature Growth Elixir',
    price: 29.99,
    size: '50ml / 1.7 fl. oz.',
    shortDescription: 'A potent, nutrient-dense blend of Nigella Sativa and botanical oils designed to revitalize dormant follicles and nourish your scalp.',
    fullDescription: `Experience the transformative power of 100% Organic Black Seed Oil. Our Signature Growth Elixir isn't just an oil; it's a comprehensive scalp treatment. 

Centuries ago, Black Seed Oil (Nigella Sativa) was known as the "Blessed Seed" for its healing properties. Today, we’ve bottled that ancient wisdom for the modern world. Infused with Thymoquinone, a powerful bioactive compound, our elixir targets the root causes of hair thinning and scalp irritation.

Whether you're looking to fill in thinning edges, soothe a persistent itch, or simply achieve a mirror-like shine, the Signature Growth Elixir delivers deep, plant-based nutrition without the weight of synthetic silicons.`,
    features: [
      'Thymoquinone Boost: High-concentration active for follicle health.',
      'Micro-Nourishment: Fatty acids Omega 3, 6, and 9 penetrate deep into the hair shaft.',
      '100% Botanical: No synthetic fragrances, parabens, or mineral oils.',
      'Versatile Application: Works as a pre-wash treatment, leave-in shine serum, or beard oil.'
    ],
    ingredients: [
      { name: 'Pure Organic Black Seed Oil', desc: 'Cold-pressed to retain maximum potency and bioactive compounds.' },
      { name: 'Premium Castor Oil', desc: 'Provides a protective barrier and deep hydration to support visible thickness.' },
      { name: 'Rosemary Essential Oil', desc: 'Enhances scalp circulation and provides a refreshing, natural scent.' },
      { name: 'Vitamin E (Tocopherol)', desc: 'A powerful antioxidant that defends against environmental stressors and UV damage.' }
    ],
    usage: [
      'Patch Test: Before full application, apply a small amount to a discreet area of skin to check for sensitivity.',
      'Apply: Dispense 3-5 drops into your palms or directly onto the scalp.',
      'Massage: Using your fingertips, massage the oil into your scalp using gentle, circular motions for 5-10 minutes.',
      'Wait: Allow the oil to penetrate for at least 30 minutes. For an intensive treatment, leave it in overnight.',
      'Cleanse: Wash your hair with a gentle shampoo.'
    ],
    image: productHero,
    ingredientsImage: ingredientsImg,
    reviews: [
      { rating: 5, author: 'Sarah J.', text: "I've tried everything for my thinning edges, but this is the first product that actually made a difference. My hair feels so much stronger!" },
      { rating: 5, author: 'Mark R.', text: "The itchy scalp I've had for years is finally gone. Plus, the oil smells amazing and isn't too heavy." },
      { rating: 4, author: 'Elena V.', text: "Great results after 2 months. My hair is definitely shinier and I'm seeing less shedding in the shower." }
    ]
  }
];
