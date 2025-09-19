const itineraries = {
  "paris": {
    hotels: [
      { name: "Le Bristol Paris", detail: "Iconic luxury hotel near the Champs-Élysées." },
      { name: "Hôtel Particulier Montmartre", detail: "Secluded and artistic boutique hotel." }
    ],
    restaurants: [
      { name: "Le Cinq", detail: "A 3-Michelin star dining experience." },
      { name: "L'Ambroisie", detail: "Classic French cuisine in a historic setting." }
    ],
    schedule: [
      {
        day: "Day 1",
        title: "Arrival and Eiffel Tower",
        activities: [
          { icon: "fa-solid fa-plane-arrival", title: "Arrive at Charles de Gaulle", description: "Collect your bags and take a taxi to your hotel in central Paris." },
          { icon: "fa-solid fa-utensils", title: "Lunch at a Local Brasserie", description: "Enjoy a classic croque-monsieur at a charming local brasserie." },
          { icon: "fa-solid fa-tower-observation", title: "Eiffel Tower Experience", description: "Ascend the Eiffel Tower for breathtaking panoramic views of the city as the sun sets." }
        ]
      },
      {
        day: "Day 2",
        title: "Art and History",
        activities: [
          { icon: "fa-solid fa-palette", title: "Musée du Louvre", description: "Spend the morning exploring the vast collections of the Louvre, home to the Mona Lisa." },
          { icon: "fa-solid fa-landmark-dome", title: "Notre-Dame Cathedral", description: "Visit the iconic Notre-Dame Cathedral and admire its stunning Gothic architecture." },
          { icon: "fa-solid fa-ship", title: "Seine River Cruise", description: "Take a relaxing evening cruise along the Seine River to see the city's landmarks illuminated at night." }
        ]
      }
    ]
  },
  "rome": {
    hotels: [
      { name: "Hotel Hassler Roma", detail: "Legendary hotel atop the Spanish Steps." },
      { name: "Portrait Roma", detail: "Luxurious suites with a rooftop lounge." }
    ],
    restaurants: [
        { name: "La Pergola", detail: "Rome's only 3-Michelin star restaurant with stunning city views." },
        { name: "Roscioli Salumeria con Cucina", detail: "A famous deli and restaurant near Campo de' Fiori." }
    ],
    schedule: [
      {
        day: "Day 1",
        title: "Ancient Rome",
        activities: [
          { icon: "fa-solid fa-landmark", title: "The Colosseum", description: "Explore the ancient amphitheater, a testament to Roman engineering and history." },
          { icon: "fa-solid fa-torii-gate", title: "Roman Forum & Palatine Hill", description: "Walk through the heart of ancient Rome, where temples and government buildings once stood." },
          { icon: "fa-solid fa-pizza-slice", title: "Dinner in Trastevere", description: "Enjoy an authentic Roman pizza in the charming, cobblestoned neighborhood of Trastevere." }
        ]
      },
      {
        day: "Day 2",
        title: "Vatican City & Art",
        activities: [
          { icon: "fa-solid fa-church", title: "Vatican Museums & Sistine Chapel", description: "Discover masterpieces of art, including Michelangelo's famous frescoes in the Sistine Chapel." },
          { icon: "fa-solid fa-place-of-worship", title: "St. Peter's Basilica", description: "Visit the largest church in the world, a masterpiece of Renaissance architecture." },
          { icon: "fa-solid fa-fountain", title: "Trevi Fountain & Spanish Steps", description: "Toss a coin in the Trevi Fountain and climb the famous Spanish Steps." }
        ]
      }
    ]
  },
  "tokyo": {
    hotels: [
      { name: "Park Hyatt Tokyo", detail: "Famous for its role in 'Lost in Translation' with incredible city views." },
      { name: "Hoshinoya Tokyo", detail: "A modern, luxurious take on a traditional Japanese ryokan." }
    ],
    restaurants: [
        { name: "Sukiyabashi Jiro", detail: "One of the world's most famous sushi restaurants." },
        { name: "Ichiran Ramen", detail: "Enjoy a classic bowl of tonkotsu ramen in your own private booth." }
    ],
    schedule: [
      {
        day: "Day 1",
        title: "Modern Marvels & Bustling Crossings",
        activities: [
          { icon: "fa-solid fa-street-view", title: "Shibuya Crossing", description: "Witness the world's busiest intersection, an iconic symbol of modern Tokyo." },
          { icon: "fa-solid fa-utensils", title: "Lunch in Harajuku", description: "Explore the trendy Takeshita Street and grab some colorful and unique snacks." },
          { icon: "fa-solid fa-robot", title: "Shinjuku Gyoen & Robot Restaurant", description: "Stroll through the beautiful Shinjuku Gyoen National Garden before an electrifying evening show." }
        ]
      },
      {
        day: "Day 2",
        title: "Tradition and Culture",
        activities: [
          { icon: "fa-solid fa-torii-gate", title: "Senso-ji Temple", description: "Visit Tokyo's oldest temple in the historic Asakusa district." },
          { icon: "fa-solid fa-fish", title: "Tsukiji Outer Market", description: "Explore the bustling market and enjoy some of the freshest sushi for breakfast." },
          { icon: "fa-solid fa-tower-broadcast", title: "Tokyo Skytree", description: "Get a bird's-eye view of the sprawling metropolis from one of the world's tallest towers." }
        ]
      }
    ]
  }
};
