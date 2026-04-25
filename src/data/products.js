// function img(url) {
//   return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=600`;
// }

// const data = {
//   products: [
//     {
//       mens: [
//         {
//           id: 1,
//           title: "Rainbow logo tee",
//           description: "If your entire wardrobe is black and at least one person in your life has told you to wear more color, this shirt is the compromise you've been waiting for.",
//           price: 549, discountPercentage: 12.96, rating: 4.69, stock: 94, quantity: 2,
//           brand: "Figma", category: "apparels",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/Figma-Store1096_1000x.jpg?v=1636599836"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/Figma-Store1039_1000x.jpg?v=1636599836"),
//             img("https://store.figma.com/cdn/shop/products/Figma-Store1108_1000x.jpg?v=1636599836"),
//             img("https://store.figma.com/cdn/shop/products/Figma-Store---Product4381_1000x.jpg?v=1636323317"),
//           ]
//         },
//         {
//           id: 2,
//           title: "Tidy up tee",
//           description: "If only there was a Tidy Up button for our lives…sigh.",
//           price: 899, discountPercentage: 17.94, rating: 4.44, stock: 34, quantity: 1,
//           brand: "Figma", category: "apparels",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/figma-store_tidy-uptee_01_1000x.jpg?v=1670516715"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/figma-store_tidy-uptee_01_1000x.jpg?v=1670516715"),
//             img("https://store.figma.com/cdn/shop/products/figma-store_tidy-uptee_01_1000x.jpg?v=1670516715"),
//             img("https://store.figma.com/cdn/shop/products/figma-store_tidy-uptee_01_1000x.jpg?v=1670516715"),
//           ]
//         },
//         {
//           id: 3,
//           title: "Pixel perfect dark mode tee",
//           description: "This tee is in dark mode, just like your design soul.",
//           price: 1499, discountPercentage: 4.15, rating: 4.25, stock: 50, quantity: 4,
//           brand: "Figma", category: "apparels",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/IMG_9207_1000x.png?v=1651177999"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/IMG_9221_1000x.jpg?v=1651178100"),
//             img("https://store.figma.com/cdn/shop/products/IMG_9221_1000x.jpg?v=1651178100"),
//             img("https://store.figma.com/cdn/shop/products/IMG_0060_1000x.jpg?v=1652132420"),
//           ]
//         }
//       ],
//       womens: [
//         {
//           id: 4,
//           title: "Design in bloom tee",
//           description: "We raided the arts and crafts box to raise the bar (and the ink) on this blossoming tee. 100% cotton, unisex sizing. Printed with puff ink on a Comfort Colors tee.",
//           price: 1249, discountPercentage: 15.46, rating: 4.09, stock: 36, quantity: 5,
//           brand: "Figma", category: "apparels",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/figma-store_frameworktee_01_1000x.jpg?v=1670515454"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/figma-store_frameworktee_01_1000x.jpg?v=1670515454"),
//             img("https://store.figma.com/cdn/shop/products/figma-store_frameworktee_03_1000x.jpg?v=1670597451"),
//             img("https://store.figma.com/cdn/shop/products/figma-store_frameworktee_04_1000x.jpg?v=1670597451"),
//             img("https://store.figma.com/cdn/shop/products/figma-store_frameworktee_05_1000x.jpg?v=1670597451"),
//           ]
//         },
//         {
//           id: 5,
//           title: "Dress code hat",
//           description: "Are you casting a spell or is that just hex code? Yes.",
//           price: 280, discountPercentage: 17.91, rating: 4.3, stock: 123, quantity: 5,
//           brand: "Figma", category: "apparels",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/figma-store_dress-codehat_01_600x.png?v=1677707527"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/figma-store_dress-codehat_01_1000x.png?v=1677707527"),
//             img("https://store.figma.com/cdn/shop/products/figma-store_dress-codehat_01_1000x.png?v=1677707527"),
//             img("https://store.figma.com/cdn/shop/products/figma-store_dress-codehat_01_1000x.png?v=1677707527"),
//           ]
//         },
//         {
//           id: 6,
//           title: "Shape up tee",
//           description: "100% cotton comfort tee with original Figma artwork printed front and center.",
//           price: 1499, discountPercentage: 10.23, rating: 4.43, stock: 68, quantity: 1,
//           brand: "Figma", category: "apparels",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/Figma-Store3814_1000x.jpg?v=1636599369"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/Figma-Store3804_1000x.jpg?v=1636599369"),
//             img("https://store.figma.com/cdn/shop/products/Figma-Store3917_1000x.jpg?v=1636599369"),
//           ]
//         },
//         {
//           id: 7,
//           title: "Version history coach jacket",
//           description: "Every version tells a story. Wear yours.",
//           price: 1099, discountPercentage: 11.83, rating: 4.54, stock: 96, quantity: 2,
//           brand: "Figma", category: "apparels",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/Figma-Store2327_600x.jpg?v=1636599425"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/Figma-Store2327_600x.jpg?v=1636599425"),
//             img("https://store.figma.com/cdn/shop/products/Figma-Store2327_600x.jpg?v=1636599425"),
//           ]
//         }
//       ],
//       accessories: [
//         {
//           id: 8,
//           title: "Toolkit mug",
//           description: "Start your mornings right with a mug that says you mean design business.",
//           price: 499, discountPercentage: 10.58, rating: 4.09, stock: 32, quantity: 3,
//           brand: "Figma", category: "accessories",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/figma-store_tool-kitmug_01_1000x.jpg?v=1670520016"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/figma-store_tool-kitmug_02_1000x.jpg?v=1670520015"),
//             img("https://store.figma.com/cdn/shop/products/figma-store_tool-kitmug_02_1000x.jpg?v=1670520015"),
//             img("https://store.figma.com/cdn/shop/products/figma-store_tool-kitmug_02_1000x.jpg?v=1670520015"),
//           ]
//         },
//         {
//           id: 9,
//           title: "Smiley Face Pin",
//           description: "What we imagine you look like every time you open a Figma file.",
//           price: 1749, discountPercentage: 11.02, rating: 4.57, stock: 83, quantity: 5,
//           brand: "Figma", category: "accessories",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/Figma-Store3504_1000x.jpg?v=1636599916"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/Figma-Store3550_1000x.jpg?v=1636599916"),
//             img("https://store.figma.com/cdn/shop/products/Figma-Store3579_1000x.jpg?v=1636599916"),
//           ]
//         },
//         {
//           id: 10,
//           title: "Cursor tote bag",
//           description: "Totes are just a mobile version of that one really full drawer of random stuff we all have at home. We celebrate that with this canvas of possibilities.",
//           price: 1099, discountPercentage: 6.18, rating: 4.43, stock: 89, quantity: 0,
//           brand: "Figma", category: "accessories",
//           thumbnail: img("https://store.figma.com/cdn/shop/products/FigmaStore_Tote25_1000x.jpg?v=1657055226"),
//           images: [
//             img("https://store.figma.com/cdn/shop/products/FigmaStore_Tote25_1000x.jpg?v=1657055226"),
//             img("https://store.figma.com/cdn/shop/products/FigmaStore_Tote25_1000x.jpg?v=1657055226"),
//           ]
//         }
//       ]
//     }s
//   ]
// };

// export default data;
const data = {
  products: [
    {
      mens: [
        {
          id: 1,
          title: "Rainbow logo tee",
          description:
            "If your entire wardrobe is black and at least one person in your life has told you to wear more color, this shirt is the compromise you've been waiting for.",
          price: 549,
          discountPercentage: 12.96,
          rating: 4.69,
          stock: 94,
          quantity: 2,
          brand: "Figma",
          category: "apparels",
          thumbnail:
            "https://store.figma.com/cdn/shop/products/Figma-Store-1096_1000x.jpg?v=1636599836",
          images: [
            "https://store.figma.com/cdn/shop/products/Figma-Store-1039_1000x.jpg?v=1636599836",
            "https://store.figma.com/cdn/shop/products/Figma-Store-1108_1000x.jpg?v=1636599836",
            "https://store.figma.com/cdn/shop/products/Figma-Store---Product-4381_1000x.jpg?v=1636323317"
          ]
        },
        {
          id: 2,
          title: "Tidy up tee",
          description: "If only there was a Tidy Up button for our lives…sigh.",
          price: 899,
          discountPercentage: 17.94,
          rating: 4.44,
          stock: 34,
          quantity: 1,
          brand: "Figma",
          category: "apparels",
          thumbnail:
            "https://store.figma.com/cdn/shop/products/figma-store_tidy-up-tee_01_1000x.jpg?v=1670516715",
          images: [
            "https://store.figma.com/cdn/shop/products/figma-store_tidy-up-tee_01_1000x.jpg?v=1670516715"
          ]
        },
        {
          id: 3,
          title: "Pixel perfect dark mode tee",
          description:
            "This tee is in dark mode, just like your design soul.",
          price: 1499,
          discountPercentage: 4.15,
          rating: 4.25,
          stock: 50,
          quantity: 4,
          brand: "Figma",
          category: "apparels",
          thumbnail:
            "https://store.figma.com/cdn/shop/products/IMG_9207_1000x.png?v=1651177999",
          images: [
            "https://store.figma.com/cdn/shop/products/IMG_9221_1000x.jpg?v=1651178100"
          ]
        }
      ],

      womens: [
        {
          id: 4,
          title: "Framework tee",
          description:
            "Work that frame of yours in a tee that screams design.",
          price: 1249,
          discountPercentage: 15.46,
          rating: 4.09,
          stock: 36,
          quantity: 5,
          brand: "Figma",
          category: "apparels",
          thumbnail:
            "https://store.figma.com/cdn/shop/products/figma-store_framework-tee_01_1000x.jpg?v=1670515454",
          images: [
            "https://store.figma.com/cdn/shop/products/figma-store_framework-tee_03_1000x.jpg?v=1670597451"
          ]
        },
        {
          id: 5,
          title: "Dress code hat",
          description: "Are you casting a spell or is that just hex code?",
          price: 280,
          discountPercentage: 17.91,
          rating: 4.3,
          stock: 123,
          quantity: 5,
          brand: "Figma",
          category: "apparels",
          thumbnail:
            "https://store.figma.com/cdn/shop/products/figma-store_dress-code-hat_01_600x.png?v=1677707527",
          images: [
            "https://store.figma.com/cdn/shop/products/figma-store_dress-code-hat_01_1000x.png?v=1677707527"
          ]
        },
        {
          id: 6,
          title: "Figma wordmark tee",
          description:
            "We’ve heard that a plain tee says something by saying nothing.",
          price: 1499,
          discountPercentage: 10.23,
          rating: 4.43,
          stock: 68,
          quantity: 1,
          brand: "Figma",
          category: "apparels",
          thumbnail:
            "https://store.figma.com/cdn/shop/products/Figma-Store-3814_1000x.jpg?v=1636599369",
          images: [
            "https://store.figma.com/cdn/shop/products/Figma-Store-3804_1000x.jpg?v=1636599369"
          ]
        }
      ],

      accessories: [
        {
          id: 8,
          title: "Toolkit mug",
          description:
            "Start your mornings right with a mug that says design.",
          price: 499,
          discountPercentage: 10.58,
          rating: 4.09,
          stock: 32,
          quantity: 3,
          brand: "Figma",
          category: "accessories",
          thumbnail:
            "https://store.figma.com/cdn/shop/products/figma-store_tool-kit-mug_01_1000x.jpg?v=1670520016",
          images: [
            "https://store.figma.com/cdn/shop/products/figma-store_tool-kit-mug_02_1000x.jpg?v=1670520015"
          ]
        },
        {
          id: 9,
          title: "Smiley Face Pin",
          description:
            "What we imagine you look like every time you open a Figma file.",
          price: 1749,
          discountPercentage: 11.02,
          rating: 4.57,
          stock: 83,
          quantity: 5,
          brand: "Figma",
          category: "accessories",
          thumbnail:
            "https://store.figma.com/cdn/shop/products/Figma-Store-3504_1000x.jpg?v=1636599916",
          images: [
            "https://store.figma.com/cdn/shop/products/Figma-Store-3550_1000x.jpg?v=1636599916"
          ]
        },
        {
          id: 10,
          title: "Cursor tote bag",
          description:
            "Totes are just a mobile version of that one really full drawer.",
          price: 1099,
          discountPercentage: 6.18,
          rating: 4.43,
          stock: 89,
          quantity: 0,
          brand: "Figma",
          category: "accessories",
          thumbnail:
            "https://store.figma.com/cdn/shop/products/FigmaStore_Tote-25_1000x.jpg?v=1657055226",
          images: [
            "https://store.figma.com/cdn/shop/products/FigmaStore_Tote-25_1000x.jpg?v=1657055226"
          ]
        }
      ]
    }
  ]
};

export default data;
