import bCity from "@/assets/mangaluru-city.jpg";
import bKadri from "@/assets/kadri.jpg";
import bCoorg from "@/assets/abbey falls.jpg";
import bAirport from "@/assets/blog-real-airport.jpg";
import bChik from "@/assets/chikamagaluru-tour.jpg";
import bGoaBeach from "@/assets/calangute-and-baga-beaches.jpg";
import bBengaluru from "@/assets/blog-real-bengaluru.jpg";
import bGokarna from "@/assets/murudeshwara.jpg";
import bKudremukh from "@/assets/kudremukha-peak.jpg";
import bHoranadu from "@/assets/sringeri-tour.jpg";
import bHoneymoon from "@/assets/raja seat.jpg";

/* ------------------------------------------------------------------ */
/*  EDIT BLOG POSTS HERE – the Blog pages read this file.             */
/*  To add a post, copy one block below and change the slug and text. */
/* ------------------------------------------------------------------ */

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  img: string;
  imgAlt: string;
  photoCredit?: { author: string; source: string; license: string; licenseUrl: string };
  date: string;
  tag: string;
  sources?: { label: string; url: string }[];
  sections: { heading?: string; body: string[] }[];
};

export const posts: BlogPost[] = [
  {
    slug: "top-tourist-attractions-in-goa",
    title: "Goa from Mangalore: Beaches, Forts and Heritage",
    excerpt: "Plan a Goa break with beach time, Old Goa heritage and a separate day for inland sights.",
    img: bGoaBeach,
    imgAlt: "Beach umbrellas along the Calangute and Baga coastline",
    date: "2026-11-21",
    tag: "Coastal Escapes",
    sections: [
      { body: ["Allow a full travel day from Mangalore to Goa via the coastal highway. Your arrival time depends on whether you stay in South Goa or farther north, as well as traffic and breaks. Three or more nights gives you time to explore without spending every day on the road."] },
      { heading: "North Goa beaches", body: ["Calangute is one of North Goa’s popular beaches, with shacks and seasonal water activities. Confirm operating conditions and use authorised providers.", "Baga sits next to Calangute and is the place for beach parties, nightlife and seafood.", "Anjuna is the old hippie beach, quieter through the day and liveliest on Wednesdays, when the flea market runs in season (roughly November to April)."] },
      { heading: "Forts and churches", body: ["Aguada Fort, about 18 km from Panjim, is a Portuguese fort on the headland with a lighthouse and views over the Arabian Sea.", "Basilica of Bom Jesus in Old Goa, part of the UNESCO-listed Churches and Convents of Goa, holds the relics of St. Francis Xavier and is known for its baroque facade.", "The Church of Our Lady of the Immaculate Conception in Panjim is the whitewashed landmark on the hill above the capital.", "Mangeshi Temple, one of the oldest and largest shrines in Goa, is dedicated to Lord Mangesh, a form of Shiva."] },
      { heading: "Waterfalls and wildlife", body: ["Dudhsagar Falls, on the Goa-Karnataka border, is a four-tiered waterfall inside Bhagwan Mahavir sanctuary. Private cars are not allowed beyond Kulem, so the last stretch is by forest department jeep, and the jeep safari usually does not run during the monsoon.", "Bondla Wildlife Sanctuary is an inland option for a nature-focused outing. Check the current opening days and visitor facilities before making the drive."] },
      { heading: "Planning tip", body: ["Base yourself in north Goa for beaches and Old Goa, and keep one day for the south. Ask for a trip quote that specifies the vehicle, daily allowance, driver charges, tolls and parking before comparing transport options."] },
      { heading: "A manageable three-night plan", body: ["Use your arrival evening for the beach near your hotel. Spend one day on North Goa beaches and Fort Aguada, and another on Old Goa and Panjim. Dudhsagar is a separate excursion with seasonal access and transfers, so add a day if it is a priority."] },
    ],
  },
  {
    slug: "best-places-to-visit-in-bengaluru",
    sources: [{ label: "Bengaluru Urban district visitor information", url: "https://bengaluruurban.nic.in/en/tourist-places/" }],
    title: "Bengaluru from Mangalore: A City Break Guide",
    excerpt: "Gardens, palaces, temples and a hilltop sunrise: what to see in Bangalore on a trip from Mangalore.",
    img: bBengaluru,
    photoCredit: {"author": "Prateek Karandikar", "source": "https://commons.wikimedia.org/wiki/File:UB_City,_Bangalore.JPG", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"},
    imgAlt: "UB City skyline in Bengaluru",
    date: "2026-11-19",
    tag: "City Guides",
    sections: [
      { body: ["Bengaluru is roughly 350 km from Mangaluru, seven to eight hours by road on NH 75 over the Shiradi Ghat. Treat the journey as a travel day and allow at least two days in the city. Group stops by neighbourhood to reduce time in traffic."] },
      { heading: "Parks and gardens", body: ["Lalbagh Botanical Garden was laid out by Hyder Ali in the 1760s and expanded by Tipu Sultan. It has a glass house modelled on London's Crystal Palace and a rocky outcrop with an old watchtower.", "Cubbon Park, in the middle of the city, is a large expanse of old trees, walkways and the red Gothic State Library. Roads through it are closed to traffic early in the morning and on Sundays.", "Bannerghatta Biological Park, south of the city, offers zoo and safari attractions. Check the official visitor information for current tickets and operating days."] },
      { heading: "Palaces and buildings", body: ["Bangalore Palace is known for its Tudor-style architecture. Confirm visitor access and any photography charges before planning a stop.", "Tipu Sultan's Summer Palace near Kalasipalyam in old Bengaluru is a small Indo-Islamic wooden structure completed in 1791, now a museum.", "Vidhana Soudha, the state legislature, is worth a stop for the architecture. Plan to admire the exterior from permitted public areas and confirm any visitor access in advance."] },
      { heading: "Temples and markets", body: ["ISKCON Temple on Hare Krishna Hill is the city's best known temple and stays busy through the day.", "Bull Temple in Basavanagudi has a monolithic Nandi carved in the 16th century.", "Commercial Street and Chickpet are the places to shop for silk, spices and street food."] },
      { heading: "Nandi Hills day trip", body: ["Nandi Hills, about 60 km north of the city, is the classic sunrise drive. Check current entry arrangements before setting off. Keep this as a separate excursion, with time for queues and the return drive."] },
      { heading: "Group your stops by area", body: ["Pair Lalbagh with Basavanagudi and the Bull Temple, then leave a separate day for Cubbon Park and central Bengaluru. Bannerghatta Biological Park and Nandi Hills are outside the central sightseeing area and each needs a substantial time allowance."] },
    ],
  },
  {
    slug: "gokarna-and-murudeshwar-trip",
    title: "Gokarna and Murudeshwar: A Coastal Trip from Mangalore",
    excerpt: "Two temple towns, a handful of quiet beaches and the giant Shiva statue, all on one coastal drive.",
    img: bGokarna,
    imgAlt: "Murudeshwara Shiva statue beside the Arabian Sea",
    date: "2026-11-17",
    tag: "Coastal Escapes",
    sections: [
      { body: ["The stretch of coast north of Mangaluru has two of the most visited temple towns in Karnataka: Murudeshwar, about 160 km away, and Gokarna, about 240 km away. Both can be seen on a two day trip with a night's stay, with coastal scenery at selected stretches along the route."] },
      { heading: "Murudeshwar", body: ["The town is built around the Murudeshwar Temple, whose 123 feet Shiva statue stands on a hill with the sea on three sides.", "The 20 storey Raja Gopura beside it has a lift that takes visitors up for a view over the statue and the sea.", "Netrani Island, a short boat ride from the shore, is a well known spot for scuba diving and snorkelling."] },
      { heading: "Gokarna", body: ["Mahabaleshwar Temple is the reason Gokarna is a pilgrimage town, and the Atmalinga here is one of the most important Shiva shrines on the coast.", "Om Beach has two curved bays, while Kudle is popular for cafes and sunset walks. Sea conditions can be dangerous even when the surface looks calm. Follow lifeguard instructions and local restrictions, and allow for paths and steps when choosing beach access.", "Mirjan Fort, a little south of Gokarna towards Kumta, is a laterite fort in the middle of paddy fields and makes a good stop on the way back."] },
      { heading: "When to go", body: ["October to March is generally a comfortable season for sightseeing, though weekends and festivals can be busy. Sea conditions vary throughout the year. Avoid the monsoon for the boat rides and beach time."] },
      { heading: "Planning tip", body: ["Both towns are temple towns, so dress modestly for darshan. Plan Murudeshwar for the first day and Gokarna for the second, staying overnight in Gokarna where there are more places to eat and stay."] },
      { heading: "Allow time for the return drive", body: ["On day one, visit Murudeshwar before continuing to Gokarna for the night. On day two, choose temple visits and one beach before returning to Mangalore. A Netrani diving trip needs separate operator arrangements and additional time, subject to weather and sea conditions."] },
    ],
  },
  {
    slug: "kudremukh-national-park-guide",
    title: "Kudremukh National Park: Trekking and Waterfalls",
    excerpt: "The horse-face peak, the Western Ghats grasslands and the waterfalls on the way, from Mangalore.",
    img: bKudremukh,
    imgAlt: "Kudremukha peak and surrounding grassland",
    date: "2026-11-15",
    tag: "Hill Stations",
    sections: [
      { body: ["Kudremukh lies in Chikkamagaluru district in the Western Ghats. Confirm whether your destination is the park area, Kalasa or the Mullodi trailhead before planning the drive, as these are different drop-off points. The name means horse face, after the shape of the main peak, and the national park around it is one of the greenest parts of the Western Ghats."] },
      { heading: "The Kudremukh peak trek", body: ["The trek is roughly 20 to 22 km round trip from Mullodi village, a day hike of seven to nine hours. A forest permit and a guide are compulsory, entry is subject to daily limits and forest department rules. Confirm the current authorised booking process, guide arrangements and trail status before paying for the trip. Camping is not allowed, so everyone has to be back before sunset.", "The trail climbs through shola forest and grassland, with the last stretch along an open ridge. Start early, carry water and rain protection, and expect leeches during the monsoon."] },
      { heading: "On the way", body: ["Hanuman Gundi Falls is a possible stop in the park area, subject to current forest access rules. Confirm that the site is open before adding it to your route.", "The Karkala and Kalasa road up to the park is hill road most of the way, with viewpoints and small waterfalls in the rains.", "Kalasa, on the Bhadra river, is close by if you are continuing towards Horanadu."] },
      { heading: "Best time to visit", body: ["October to February is best for the trek. The monsoon from June to September is spectacular for the falls and greenery but the trail is slippery and leeches are common."] },
      { heading: "Planning tip", body: ["The trail starts at Mullodi, up a rough jeep track from the main road. For the summit trek, stay near the trailhead the previous night and arrange the local transfer separately. A long trek plus the drive from and back to Mangalore makes an exhausting day."] },
      { heading: "Choose trekking or sightseeing", body: ["The summit trek is a demanding full-day walk with limited facilities. Travellers who prefer a gentler visit can plan Kalasa and permitted roadside viewpoints instead. Confirm trail access and weather close to departure, and leave protected areas as directed by forest staff."] },
    ],
  },
  {
    slug: "horanadu-and-sringeri-temple-trip",
    sources: [{ label: "Sringeri Sharada Peetham visitor information", url: "https://www.sringeri.net/" }],
    title: "Horanadu and Sringeri Temple Trip from Mangalore",
    excerpt: "Plan a pilgrimage through the Western Ghats to Sringeri and Horanadu, with time for darshan and hill-road travel.",
    img: bHoranadu,
    imgAlt: "Vidyashankara Temple in Sringeri",
    date: "2026-11-13",
    tag: "Temple Yatra",
    sections: [
      { body: ["Horanadu and Sringeri sit in the hills of Chikkamagaluru district and are both doable from Mangaluru. Sringeri is about 110 km away and Horanadu about 125 km. Covering both makes a long day, so many guests leave early and stay a night at Sringeri."] },
      { heading: "Sringeri Sharadamba Temple", body: ["Sringeri is one of the four peethas established by Adi Shankaracharya, on the banks of the Tunga.", "The Sharadamba Temple, the Vidyashankara Temple with its twelve zodiac pillars, and the river ghat all sit within a short walk of each other.", "Meals are served free at fixed times, and queues can be longer during festivals. Leave time for the temples and a quiet walk by the river."] },
      { heading: "Horanadu Annapoorneshwari Temple", body: ["The Annapoorneshwari Temple at Horanadu sits in thick forest in the Western Ghats and is known for the annadana meals served to every visitor.", "The drive from Sringeri to Horanadu is about 75 km through Kalasa, mostly hill road, so allow extra time in the rains."] },
      { heading: "What to wear and carry", body: ["Traditional clothes are expected for darshan, and in many Karnataka temples men are asked to remove their shirts in the inner sanctum.", "Check each temple’s published darshan and meal timings shortly before travel, especially around festivals."] },
      { heading: "Planning tip", body: ["If you want a relaxed trip, stay overnight at Sringeri and add Kalasa and the Kudremukh side the next morning. Ask us on WhatsApp and we will work out the order around the darshan timings."] },
      { heading: "Build in time for hill roads", body: ["Choose the order of the temples around confirmed darshan hours and your overnight stop. Keep time for meals and breaks, especially with older travellers. Share any walking or mobility needs when booking so that pickup points and the pace can be planned."] },
    ],
  },
  {
    slug: "best-places-to-visit-in-mangalore",
    title: "Mangalore Sightseeing: Temples, Beaches and Heritage",
    excerpt: "Temples, beaches, churches and food: the places every first time visitor to Mangaluru should not miss.",
    img: bCity,
    imgAlt: "City streets in Mangalore",
    date: "2026-11-10",
    tag: "City Guides",
    sections: [
      { body: ["Mangaluru is a port city on the Arabian Sea where old temples, Portuguese era churches and long sandy beaches sit within a short drive of each other. Use this guide to choose a mix of heritage stops and beach time for your first visit."] },
      { heading: "Temples", body: ["Kadri Manjunatha Temple, one of the oldest in the city, is known for its ancient bronze statues and hillside ponds.", "Mangaladevi Temple gave the city its name and has calm Kerala style courtyards.", "Kudroli Gokarnanatheshwara Temple is famous for its golden gopura and the grand Mangaluru Dasara celebrations."] },
      { heading: "Churches", body: ["St. Aloysius Chapel has walls and ceilings covered in 19th century paintings by Antonio Moscheni.", "Rosario Cathedral and Milagres Church are two of the oldest churches on the coast."] },
      { heading: "Beaches", body: ["Panambur Beach is lively with water sports and food stalls, Tannirbhavi is another popular sunset stop, and Someshwara Beach has dramatic rocks at the river mouth.", "Sultan Battery, a small watchtower built by Tipu Sultan, is close to Tannirbhavi and makes an easy add-on."] },
      { heading: "Planning tip", body: ["Choose four or five stops for a relaxed day, allowing for darshan, lunch and city traffic. Spread the full list across two days. Start with temples in the morning, churches around midday and finish on the beach at sunset."] },
      { heading: "A relaxed first-day route", body: ["Start with Kadri or Kudroli, pause for lunch, then visit St. Aloysius Chapel if visitor access is open. Choose one beach for the evening. Keep footwear convenient for temple visits and check photography rules inside places of worship."] },
    ],
  },
  {
    slug: "famous-temples-around-mangalore",
    title: "Famous Temples in and Around Mangalore",
    excerpt: "From Dharmasthala and Kukke Subramanya to Udupi and Kollur, the temple circuit of coastal Karnataka.",
    img: bKadri,
    imgAlt: "Entrance tower of Kadri Manjunatha Temple",
    date: "2026-11-05",
    tag: "Temple Yatra",
    sections: [
      { body: ["Coastal Karnataka has some of the most visited temples in South India, and most of them are a comfortable day trip from Mangaluru by cab."] },
      { heading: "Within a day trip", body: ["Udupi Sri Krishna Matha (about 60 km): darshan through the Navagraha Kindi window and the famous Udupi meals.", "Dharmasthala Sri Manjunatha Temple (about 75 km): free annadana meals served to every visitor.", "Kukke Subramanya (about 105 km): known for Sarpa Samskara and Ashlesha Bali poojas.", "Kateel Durgaparameshwari (about 30 km): a temple on an island in the Nandini river."] },
      { heading: "Longer trips", body: ["Kollur Mookambika (about 135 km) at the foot of Kodachadri, Murudeshwara (about 165 km) with its giant Shiva statue, and Gokarna Mahabaleshwara (about 240 km) are best done with an early start or an overnight stay."] },
      { heading: "Dress code and timings", body: ["Dress and entry rules differ between temples. Check each temple’s current requirements, darshan hours and ritual booking arrangements before travelling. Allow extra time on festival days."] },
      { heading: "Choose one temple circuit", body: ["Pair Udupi and Kateel for a coastal day, or focus a separate day on Dharmasthala. Kukke Subramanya deserves more time when a booked ritual is part of the visit. Treat Kollur, Murudeshwara and Gokarna as a longer northbound itinerary, with overnight stops where needed."] },
    ],
  },
  {
    slug: "mangalore-airport-taxi-guide",
    sources: [{ label: "Mangaluru International Airport passenger information", url: "https://www.adani.com/mangaluru-airport" }],
    title: "Mangalore Airport Taxi Guide: Pickup, Drop and Fares",
    excerpt: "How far the airport is, how long it takes and what to expect when you book a cab to or from IXE.",
    img: bAirport,
    photoCredit: {"author": "Premnath Kudva", "source": "https://commons.wikimedia.org/wiki/File:Mangalore_Airport_New_Terminal.jpg", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"},
    imgAlt: "Mangaluru International Airport terminal",
    date: "2026-10-28",
    tag: "Travel Tips",
    sections: [
      { body: ["Mangaluru International Airport (IXE) is at Bajpe, about 15 km from the city centre. The drive takes around 30 to 45 minutes depending on traffic."] },
      { heading: "Booking a pickup", body: ["Share your flight number when you book. Confirm the driver contact, meeting point, flight-delay arrangements and waiting charges with our team before arrival. Follow the airport’s designated pickup arrangements."] },
      { heading: "Popular airport routes", body: ["Airport to Mangaluru city, Udupi and Manipal, Dharmasthala, Kukke Subramanya, Madikeri (Coorg) and Kasaragod are the trips we run most often. One-way and return transfers are both available."] },
      { heading: "Fares", body: ["Request a quote for your exact pickup, destination, date and vehicle. Ask whether parking, tolls, waiting time and any late-night charges are included. Confirm the final transfer price before booking."] },
      { heading: "What to share before you book", body: ["Send your flight number, travel date, passenger count, luggage count and full destination address. Mention child-seat or accessibility needs in advance so availability can be confirmed. For departures, work backwards from your airline\u2019s recommended airport arrival time and add a traffic buffer."] },
    ],
  },
  {
    slug: "coorg-trip-from-mangalore",
    sources: [{ label: "Kodagu district tourism", url: "https://kodagu.nic.in/en/tourism/" }],
    title: "Planning a Coorg Trip from Mangalore",
    excerpt: "The best route, how many days you need and the sights to cover in Karnataka's coffee country.",
    img: bCoorg,
    imgAlt: "Abbey Falls near Madikeri in Coorg",
    date: "2026-10-20",
    tag: "Hill Stations",
    sections: [
      { body: ["Coorg (Kodagu) is about 140 km from Mangaluru, and the drive via Sullia and Sampaje Ghat takes around four hours. The road climbs through forest, so an experienced hill driver makes the trip far more relaxed."] },
      { heading: "How many days", body: ["Two nights gives you a more relaxed introduction, with time for the drive in each direction. Three days lets you add Dubare elephant camp, the Golden Temple at Bylakuppe and a day at a coffee estate stay."] },
      { heading: "Top sights", body: ["Abbey Falls, Raja's Seat, Madikeri Fort, Mandalpatti viewpoint, Talacauvery, Bhagamandala, Dubare elephant camp and the Namdroling Monastery at Bylakuppe."] },
      { heading: "Best time to visit", body: ["October to March has cool, pleasant weather. The monsoon from June to September is lush and the waterfalls are at their best, but some roads and viewpoints can be slippery."] },
      { heading: "Plan by area", body: ["For a two-night stay, spend one day around Madikeri with Abbey Falls and Raja\u2019s Seat, then choose either the Talacauvery side or the Kushalnagar area. Dubare and Bylakuppe pair more naturally together than with a rushed cross-district circuit. Mandalpatti may require a separately arranged local vehicle depending on access conditions."] },
    ],
  },
  {
    slug: "tourist-places-in-chikmagalur",
    title: "Chikkamagaluru Travel Guide: Hills, Coffee and Waterfalls",
    excerpt: "Peaks, waterfalls and coffee estates in one of Karnataka's most scenic hill districts.",
    img: bChik,
    imgAlt: "Green hills in Chikkamagaluru",
    date: "2026-10-12",
    tag: "Hill Stations",
    sections: [
      { body: ["Chikkamagaluru is known for coffee estates and Western Ghats scenery. The drive from Mangalore involves hill roads, so allow a generous travel window and check the route before leaving. It is a favourite weekend escape for families and trekkers alike."] },
      { heading: "Peaks and viewpoints", body: ["Mullayanagiri, the highest peak in Karnataka, Baba Budangiri, Kyathanamakki, Z Point and Kudremukh."] },
      { heading: "Waterfalls", body: ["Jhari (Buttermilk) Falls, Hebbe Falls, Kalhatti Falls and Manikyadhara Falls are best from the monsoon until January."] },
      { heading: "Temples and towns", body: ["Sringeri Sharadamba Temple, Horanadu Annapoorneshwari Temple, Kalasa and Belur, which is about an hour away, are spread across a wide area. Choose one cluster per day instead of trying to cover them all in a short break."] },
      { heading: "A practical weekend plan", body: ["Stay near Chikkamagaluru town and spend one day on the Mullayanagiri and Baba Budangiri side, subject to local access. Use another day for a pre-arranged coffee-estate visit or a waterfall outing. Kudremukh, Sringeri and Horanadu are separate hill-road journeys and are better added with extra nights."] },
    ],
  },
  {
    slug: "honeymoon-places-in-south-india",
    title: "Best Honeymoon Places in South India by Road",
    excerpt: "Choose a coastal escape, a coffee-country stay or a longer Kerala road trip to suit your time together.",
    img: bHoneymoon,
    imgAlt: "View from Raja’s Seat in Madikeri",
    date: "2026-10-01",
    tag: "Travel Ideas",
    sections: [
      { body: ["A private cab gives couples the freedom to stop wherever they like and travel at their own pace. These are the honeymoon trips we plan most often from Mangaluru."] },
      { heading: "Hill stations", body: ["Coorg, Chikkamagaluru, Ooty, Kodaikanal, Munnar and Wayanad offer cool weather, misty views and cosy homestays."] },
      { heading: "Beaches", body: ["Goa, Gokarna and the quiet beaches of Udupi and Kundapura are ideal for couples who love the sea."] },
      { heading: "Backwaters", body: ["Alleppey and Kumarakom in Kerala are known for houseboat stays on the backwaters, a long journey from Mangaluru that needs a dedicated travel day and may benefit from an overnight break."] },
      { heading: "Tip", body: ["Combine two places for a five to seven day trip, for example Coorg and Mysuru, or Munnar and Alleppey. Ask us on WhatsApp and we will suggest a route."] },
      { heading: "Match the destination to your time", body: ["For two or three nights, choose one base such as Coorg, Chikkamagaluru or Gokarna. With five to seven days, consider a wider circuit with planned overnight stops. Ooty, Kodaikanal, Munnar and the Kerala backwaters need much more driving, so avoid combining too many distant places."] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const readingTime = (post: BlogPost) => `${Math.max(1, Math.ceil(post.sections.flatMap((section) => section.body).join(" ").split(/\s+/).length / 200))} min read`;
