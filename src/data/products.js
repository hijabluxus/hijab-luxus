import productHero from '../assets/product-hero.png';
import ingredientsImg from '../assets/ingredients-black-seed.png';

export const products = [
  {
    id: 'signature-growth-elixir',
    shopifyId: 'gid://shopify/Product/123456789',
    name: 'Signature Growth Elixir',
    price: 34.00,
    size: '50ml / 1.7 fl. oz.',
    shortDescription: 'A nutrient-dense concentrate of Nigella Sativa and restorative botanicals, formulated to ground the scalp and fortify the hair from root to tip.',
    fullDescription: `The Signature Growth Elixir is a testament to the synergy between ancient botanical wisdom and modern hair science. It is not merely an oil, but a comprehensive scalp therapy. 

Centuries ago, the Nigella Sativa seed was revered as a panacea. Today, we harness its most potent extract—Thymoquinone—to target the foundations of hair health. This elixir delivers deep, plant-derived micro-nourishment without the weight of synthetic silicons, leaving the scalp balanced and the hair imbued with a quiet, natural radiance.`,
    experience: {
      aroma: 'Earthy Nigella grounded by the sharp, herbal clarity of steam-distilled Rosemary.',
      feel: 'A rich, viscous oil that absorbs intentionally, leaving a silken, non-greasy finish.',
      result: 'A balanced scalp environment and hair that feels structurally reinforced.'
    },
    ingredients: [
      { name: 'Nigella Sativa (Black Seed Oil)', desc: 'Our star botanical, cold-pressed to preserve Thymoquinone. A powerful antioxidant that calms the scalp.' },
      { name: 'Ricinus Communis (Castor Oil)', desc: 'An omega-rich humectant that provides a protective sheath around the hair shaft.' },
      { name: 'Rosmarinus Officinalis (Rosemary)', desc: 'Steam-distilled to capture its invigorating essence. Encourages micro-circulation.' },
      { name: 'Tocopherol (Vitamin E)', desc: 'A lipid-soluble antioxidant that shields the hair from environmental oxidative stress.' }
    ],
    ritual: [
      { title: 'The Prelude', desc: 'Apply a small amount to the inner wrist to ensure harmony with your skin.' },
      { title: 'The Application', desc: 'Dispense 3-5 drops into the palms. Warm the oil by rubbing your hands together, releasing the herbal aromatics.' },
      { title: 'The Massage', desc: 'Press into the scalp. Using the pads of your fingers, perform a slow, circular massage for 5-10 minutes.' },
      { title: 'The Stillness', desc: 'Allow the botanicals to penetrate for a minimum of 30 minutes or as an overnight mask.' },
      { title: 'The Cleanse', desc: 'Rinse thoroughly with a gentle, sulfate-free cleanser.' }
    ],
    image: productHero,
    ingredientsImage: ingredientsImg,
    reviews: [
      { rating: 5, author: 'Adeline V.', text: "A rare find. My scalp feels grounded for the first time in years, and the texture of my hair has a new-found density." },
      { rating: 5, author: 'Julian M.', text: "The scent alone is a ritual. It’s an essential part of my self-care routine now. Truly transformative." },
      { rating: 4, author: 'Siena K.', text: "Sophisticated and effective. I noticed significantly less shedding after the second month of consistent use." }
    ]
  }
];
