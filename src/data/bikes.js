export const bikes = [
  {
    id: "nomad",
    slug: "nomad",
    name: "Nomad",
    tagline: "Send comfort packing.",
    category: "Mountain",
    basePrice: 5499,
    description: "The Nomad has a reputation for being a defender of the faith for pure gravity riding. If you're looking for a bike that can handle the biggest descents, park laps, and wild trails, but still pedaling back up, the Nomad is your ticket.",
    travel: "170mm Rear / 170mm Front",
    wheelSize: "MX (29\" Front, 27.5\" Rear)",
    frameMaterial: "Carbon C & Carbon CC",
    colors: [
      { name: "Matte Olive", hex: "#4b5320", image: "/images/bikes/nomad-olive.png" },
      { name: "Gloss Red", hex: "#e51937", image: "/images/bikes/nomad-red.png" }
    ],
    sizes: ["S", "M", "L", "XL"],
    kits: [
      {
        name: "R-Kit / Carbon C",
        priceOffset: 0,
        fork: "RockShox ZEB Base, 170mm",
        shock: "RockShox Super Deluxe Select",
        drivetrain: "SRAM NX Eagle, 12spd",
        brakes: "SRAM DB8",
        wheels: "RaceFace AR Offset 30 rims w/ SRAM hubs"
      },
      {
        name: "S-Kit / Carbon C",
        priceOffset: 1200,
        fork: "FOX 38 Float Performance, 170mm",
        shock: "RockShox Super Deluxe Select+",
        drivetrain: "SRAM GX Eagle, 12spd",
        brakes: "SRAM Code R",
        wheels: "RaceFace AR Offset 30 rims w/ DT Swiss 370 hubs"
      },
      {
        name: "GX AXS / Carbon C",
        priceOffset: 2400,
        fork: "FOX 38 Float Performance Elite, 170mm",
        shock: "RockShox Super Deluxe Select+",
        drivetrain: "SRAM GX Eagle AXS Transmission, 12spd",
        brakes: "SRAM Code Silver Stealth",
        wheels: "Reserve 30|HD Carbon rims w/ DT Swiss 370 hubs"
      }
    ],
    geometry: {
      reach: { S: 425, M: 455, L: 475, XL: 500 },
      stack: { S: 618, M: 627, L: 636, XL: 654 },
      headAngle: { S: "63.5°", M: "63.5°", L: "63.5°", XL: "63.5°" },
      seatAngle: { S: "77.9°", M: "77.6°", L: "77.5°", XL: "77.2°" },
      chainstay: { S: 440, M: 441, L: 443, XL: 446 }
    },
    specs: {
      frame: "Carbon C 27.5/29 170mm Travel VPP",
      shifters: "SRAM NX Eagle, 12spd",
      rearDerailleur: "SRAM NX Eagle, 12spd",
      crankset: "SRAM Descendant Eagle 148 DUB 32t",
      cassette: "SRAM PG1230, 12spd, 11-50t",
      chain: "SRAM NX Eagle, 12spd",
      bottomBracket: "SRAM DUB 68/73mm Threaded BB",
      handlebars: "Burgtec RideWide Alloy Bar, 800mm",
      stem: "Burgtec Enduro MK3, 42mm",
      seatpost: "SDG Tellis Dropper, 31.6"
    }
  },
  {
    id: "bronson",
    slug: "bronson",
    name: "Bronson",
    tagline: "If in doubt, take a Bronson out.",
    category: "Mountain",
    basePrice: 4999,
    description: "You know what's fun? Riding fast, hitting jumps, and sliding around turns. The Bronson is the ultimate mix of speed, style, and capability. With MX wheels and 150mm of VPP travel, it is the perfect all-rounder.",
    travel: "150mm Rear / 160mm Front",
    wheelSize: "MX (29\" Front, 27.5\" Rear)",
    frameMaterial: "Carbon C & Carbon CC",
    colors: [
      { name: "Gloss Yellow", hex: "#d4af37", image: "/images/bikes/bronson-yellow.png" },
      { name: "Matte Black", hex: "#1c1c1c", image: "/images/bikes/bronson-black.png" }
    ],
    sizes: ["S", "M", "L", "XL"],
    kits: [
      {
        name: "R-Kit / Carbon C",
        priceOffset: 0,
        fork: "RockShox Lyrik Base, 160mm",
        shock: "FOX Float X Performance",
        drivetrain: "SRAM NX Eagle, 12spd",
        brakes: "SRAM DB8",
        wheels: "RaceFace AR Offset 30 rims"
      },
      {
        name: "S-Kit / Carbon C",
        priceOffset: 1000,
        fork: "FOX 36 Float Performance, 160mm",
        shock: "FOX Float X Performance Elite",
        drivetrain: "SRAM GX Eagle, 12spd",
        brakes: "SRAM Code R",
        wheels: "RaceFace AR Offset 30 rims w/ DT 370 hubs"
      }
    ],
    geometry: {
      reach: { S: 427, M: 452, L: 472, XL: 497 },
      stack: { S: 611, M: 620, L: 629, XL: 642 },
      headAngle: { S: "64.5°", M: "64.5°", L: "64.5°", XL: "64.5°" },
      seatAngle: { S: "76.9°", M: "76.7°", L: "76.5°", XL: "76.3°" },
      chainstay: { S: 436, M: 437, L: 439, XL: 442 }
    },
    specs: {
      frame: "Carbon C MX 150mm Travel VPP",
      shifters: "SRAM NX Eagle, 12spd",
      rearDerailleur: "SRAM NX Eagle, 12spd",
      crankset: "SRAM Descendant Eagle DUB 32t",
      cassette: "SRAM PG1230, 11-50t",
      chain: "SRAM NX Eagle, 12spd",
      bottomBracket: "SRAM DUB Threaded BB",
      handlebars: "Burgtec RideWide Alloy Bar",
      stem: "Burgtec Enduro MK3",
      seatpost: "SDG Tellis Dropper"
    }
  },
  {
    id: "megatower",
    slug: "megatower",
    name: "Megatower",
    tagline: "The absolute power.",
    category: "Mountain",
    basePrice: 5999,
    description: "The Megatower is a modern day brawler. Large 29\" wheels, long travel VPP suspension, and high-performance carbon frame components make this a race machine built to conquer the Enduro World Series.",
    travel: "165mm Rear / 170mm Front",
    wheelSize: "29\"",
    frameMaterial: "Carbon C & Carbon CC",
    colors: [
      { name: "Gloss Blue", hex: "#1f3a60", image: "/images/bikes/megatower-blue.png" },
      { name: "Matte Translucent Black", hex: "#111111", image: "/images/bikes/megatower-black.png" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    kits: [
      {
        name: "S-Kit / Carbon C",
        priceOffset: 0,
        fork: "FOX 38 Float Performance, 170mm",
        shock: "RockShox Super Deluxe Select+",
        drivetrain: "SRAM GX Eagle, 12spd",
        brakes: "SRAM Code R",
        wheels: "RaceFace AR Offset 30 rims"
      },
      {
        name: "GX AXS / Carbon C",
        priceOffset: 1500,
        fork: "FOX 38 Float Performance Elite, 170mm",
        shock: "RockShox Super Deluxe Select+",
        drivetrain: "SRAM GX Eagle AXS Transmission",
        brakes: "SRAM Code Silver Stealth",
        wheels: "RaceFace AR Offset 30 rims"
      }
    ],
    geometry: {
      reach: { S: 430, M: 455, L: 475, XL: 500, XXL: 520 },
      stack: { S: 615, M: 624, L: 633, XL: 647, XXL: 660 },
      headAngle: { S: "63.5°", M: "63.5°", L: "63.5°", XL: "63.5°", XXL: "63.5°" },
      seatAngle: { S: "77.8°", M: "77.5°", L: "77.2°", XL: "76.8°", XXL: "76.4°" },
      chainstay: { S: 440, M: 441, L: 443, XL: 446, XXL: 448 }
    },
    specs: {
      frame: "Carbon C 29\" 165mm Travel VPP",
      shifters: "SRAM GX Eagle, 12spd",
      rearDerailleur: "SRAM GX Eagle, 12spd",
      crankset: "SRAM GX Eagle DUB 30t",
      cassette: "SRAM XG1275 Eagle, 10-52t",
      chain: "SRAM GX Eagle, 12spd",
      bottomBracket: "SRAM DUB Threaded BB",
      handlebars: "Santa Cruz Carbon Riser Bar",
      stem: "Burgtec Enduro MK3",
      seatpost: "OneUp V2 Dropper"
    }
  },
  {
    id: "stigmata",
    slug: "stigmata",
    name: "Stigmata",
    tagline: "The road less traveled.",
    category: "Gravel",
    basePrice: 3999,
    description: "The Stigmata is a gravel bike designed for riders who want to escape the tarmac and push boundaries on gravel, dirt, and light singletrack. Standard carbon frame, ample tire clearance, and multiple mounting points.",
    travel: "Rigid (Optional 40mm Front)",
    wheelSize: "700c",
    frameMaterial: "Carbon CC",
    colors: [
      { name: "Gloss Lavender", hex: "#b5a7db", image: "/images/bikes/stigmata-lavender.png" },
      { name: "Matte Olive", hex: "#3e4a3d", image: "/images/bikes/stigmata-olive.png" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    kits: [
      {
        name: "Apex 1 / Carbon CC",
        priceOffset: 0,
        fork: "Stigmata CC Carbon Rigid Fork",
        shock: "None",
        drivetrain: "SRAM Apex 1, 11spd",
        brakes: "SRAM Apex Hydraulic",
        wheels: "WTB EZR i23 rims w/ DT 370 hubs"
      },
      {
        name: "Rival AXS / Carbon CC",
        priceOffset: 1200,
        fork: "Stigmata CC Carbon Rigid Fork",
        shock: "None",
        drivetrain: "SRAM Rival AXS, 12spd",
        brakes: "SRAM Rival AXS",
        wheels: "WTB EZR i23 rims w/ DT 370 hubs"
      }
    ],
    geometry: {
      reach: { XS: 375, S: 383, M: 390, L: 397, XL: 404 },
      stack: { XS: 520, S: 542, M: 567, L: 591, XL: 615 },
      headAngle: { XS: "71.0°", S: "71.5°", M: "72.0°", L: "72.5°", XL: "73.0°" },
      seatAngle: { XS: "74.5°", S: "74.0°", M: "73.5°", L: "73.0°", XL: "72.5°" },
      chainstay: { XS: 425, S: 425, M: 425, L: 425, XL: 425 }
    },
    specs: {
      frame: "Carbon CC Gravel Frame 142mm Thru-Axle",
      shifters: "SRAM Apex 1, 11spd",
      rearDerailleur: "SRAM Apex 1, 11spd",
      crankset: "SRAM Apex 1 40t",
      cassette: "SRAM PG1130, 11-42t",
      chain: "SRAM PC1110",
      bottomBracket: "SRAM DUB Road 68mm BB",
      handlebars: "Easton EA50 AX Flare Bar",
      stem: "Easton EA50 stem",
      seatpost: "Easton EA50 Seatpost"
    }
  },
  {
    id: "heckler",
    slug: "heckler",
    name: "Heckler",
    tagline: "Always electric.",
    category: "E-Bike",
    basePrice: 7999,
    description: "The Heckler is our premier electric mountain bike. Built around a powerful Shimano STEPS motor and massive 720Wh battery, it expands your range, turns climbs into speedways, and opens up new dimensions of fun.",
    travel: "150mm Rear / 160mm Front",
    wheelSize: "MX or 29\"",
    frameMaterial: "Carbon C & Carbon CC",
    colors: [
      { name: "Gloss Crimson", hex: "#99001b", image: "/images/bikes/heckler-crimson.png" },
      { name: "Matte Slate", hex: "#5d6d7e", image: "/images/bikes/heckler-slate.png" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    kits: [
      {
        name: "R-Kit / Carbon C",
        priceOffset: 0,
        fork: "RockShox Lyrik Base, 160mm",
        shock: "FOX Float DPS Performance",
        drivetrain: "SRAM NX Eagle, 12spd",
        brakes: "SRAM DB8",
        wheels: "RaceFace AR Offset 30 rims"
      },
      {
        name: "S-Kit / Carbon C",
        priceOffset: 1500,
        fork: "FOX 36 Float Performance, 160mm",
        shock: "RockShox Super Deluxe Select+",
        drivetrain: "SRAM GX Eagle, 12spd",
        brakes: "SRAM Code R",
        wheels: "RaceFace AR Offset 30 rims w/ DT 370 hubs"
      }
    ],
    geometry: {
      reach: { M: 452, L: 472, XL: 497, XXL: 520 },
      stack: { M: 622, L: 631, XL: 644, XXL: 657 },
      headAngle: { M: "64.5°", L: "64.5°", XL: "64.5°", XXL: "64.5°" },
      seatAngle: { M: "76.7°", L: "76.5°", XL: "76.3°", XXL: "75.9°" },
      chainstay: { M: 445, L: 445, XL: 445, XXL: 445 }
    },
    specs: {
      frame: "Carbon C E-Bike 150mm Travel VPP",
      motor: "Shimano DU-EP801",
      battery: "Darfon 720Wh Integrated",
      shifters: "SRAM NX Eagle, 12spd",
      rearDerailleur: "SRAM NX Eagle, 12spd",
      crankset: "Shimano EM600 Crankarms 165mm",
      cassette: "SRAM PG1230, 11-50t",
      chain: "SRAM NX Eagle",
      handlebars: "Santa Cruz Carbon Di2 Bar",
      stem: "Burgtec Enduro MK3",
      seatpost: "SDG Tellis Dropper"
    }
  }
];
