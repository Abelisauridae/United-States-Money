window.moneyAtlasData = {
  updated: "2026-05-23",
  scope:
    "A form-level atlas of United States legal tender, lawful money, official paper money, circulating coinage, and historically important predecessor or special-purpose issues from the Revolutionary era through 2026.",
  sources: {
    uscode5103: {
      title: "31 U.S.C. 5103 - Legal tender",
      publisher: "Office of the Law Revision Counsel, U.S. House of Representatives",
      url: "https://uscode.house.gov/view.xhtml?edition=prelim&num=0&req=granuleid%3AUSC-prelim-title31-section5103"
    },
    uscurrencyHistory: {
      title: "U.S. Currency History",
      publisher: "U.S. Currency Education Program",
      url: "https://www.uscurrency.gov/history/archived"
    },
    uscurrencyLibrary: {
      title: "Multimedia Library",
      publisher: "U.S. Currency Education Program",
      url: "https://www.uscurrency.gov/media/multimedia-library"
    },
    uscurrencyImageUse: {
      title: "Currency Image Use",
      publisher: "U.S. Currency Education Program",
      url: "https://www.uscurrency.gov/media/currency-image-use"
    },
    bepHistorical: {
      title: "Historical Currency",
      publisher: "Bureau of Engraving and Printing",
      url: "https://www.bep.gov/currency/history/historical-currency"
    },
    federalReserveFaq: {
      title: "Currency and Coin Frequently Asked Questions",
      publisher: "Board of Governors of the Federal Reserve System",
      url: "https://www.federalreserve.gov/faqs/currency_12600.htm"
    },
    federalReserveBanknotes: {
      title: "A Brief History of Bank Notes in the United States",
      publisher: "Board of Governors of the Federal Reserve System",
      url: "https://www.federalreserve.gov/econres/notes/feds-notes/a-brief-history-of-bank-notes-in-the-united-states-and-some-lessons-for-stablecoins-20260206.html"
    },
    usmintCirculating: {
      title: "Circulating Coins",
      publisher: "United States Mint",
      url: "https://www.usmint.gov/learn/coins-and-medals/circulating-coins"
    },
    usmintHistory: {
      title: "History of U.S. Circulating Coins",
      publisher: "United States Mint",
      url: "https://www.usmint.gov/learn/history/us-circulating-coins"
    },
    usmintImageLibrary: {
      title: "Circulating Coins Image Library",
      publisher: "United States Mint",
      url: "https://www.usmint.gov/news/image-library/circulating"
    },
    usmintGoldEagles: {
      title: "Gold Eagles",
      publisher: "United States Mint",
      url: "https://www.usmint.gov/learn/coins-and-medals/circulating-coins/gold-eagles"
    },
    usmint2026: {
      title: "2026 Semiquincentennial Circulating Coins",
      publisher: "United States Mint",
      url: "https://www.usmint.gov/learn/coin-and-medal-programs/circulating-coins/2026-semiquincentennial-coins"
    }
  },
  entries: [
    {
      id: "colonial-state-paper",
      title: "Colonial and state paper money",
      years: "1690s-1780s",
      start: 1690,
      end: 1789,
      era: "Revolutionary Era",
      type: "Paper money",
      status: "Context",
      legalStatus:
        "Pre-federal context; issued by colonies and states rather than the later federal government.",
      issuer: "Colonial and state governments",
      denominations: ["pounds", "shillings", "pence", "dollars"],
      summary:
        "Local paper money financed trade and wartime needs before the federal dollar system. These notes explain why later U.S. money law focused so heavily on uniform national currency.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/1766%20-%20Independence%20and%20Strength.jpg",
        alt: "Colony of Virginia Three Pound Banknote",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary", "federalReserveBanknotes"],
      tags: ["paper", "pre-federal", "revolutionary"]
    },
    {
      id: "continental-currency",
      title: "Continental Currency",
      years: "1775-1779",
      start: 1775,
      end: 1779,
      era: "Revolutionary Era",
      type: "Paper money",
      status: "Retired",
      legalStatus:
        "Issued by the Continental Congress during the Revolutionary War; historically central but not current U.S. legal tender.",
      issuer: "Continental Congress",
      denominations: ["$1/6", "$1/3", "$1/2", "$1", "$2", "$3", "$4", "$5", "$6", "$7", "$8", "$20", "$30", "$40", "$55", "$60", "$65", "$80"],
      summary:
        "America's war money used dollar-denominated bills before the Constitution and before the federal Mint. Rapid depreciation gave the phrase 'not worth a Continental' its bite.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/1775%20-%20Continental%20Currency.jpg",
        alt: "Continental Currency eight dollar note",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary"],
      tags: ["paper", "revolutionary", "dollar"]
    },
    {
      id: "foreign-coins-spanish-dollar",
      title: "Foreign coins and Spanish milled dollars",
      years: "1775-1857",
      start: 1775,
      end: 1857,
      era: "Early Republic",
      type: "Coin",
      status: "Demonetized",
      legalStatus:
        "Foreign coins, especially Spanish dollars, circulated and were made legal tender by early U.S. law until Congress ended legal-tender status for foreign coins in 1857.",
      issuer: "Foreign mints; accepted under U.S. law",
      denominations: ["8 reales", "bits", "halves", "quarters"],
      summary:
        "The Spanish milled dollar was the practical bridge from colonial money to the federal dollar. Cut pieces of eight helped fill the small-change gap.",
      image: null,
      sourceIds: ["usmintHistory"],
      tags: ["coin", "foreign", "dollar", "early republic"]
    },
    {
      id: "fugio-cent",
      title: "Fugio cents",
      years: "1787",
      start: 1787,
      end: 1787,
      era: "Confederation",
      type: "Coin",
      status: "Retired",
      legalStatus:
        "Congress-authorized Confederation-period copper coinage; a predecessor to federal coinage rather than modern legal tender.",
      issuer: "Confederation Congress contractor",
      denominations: ["1 cent"],
      summary:
        "The Fugio cent is often treated as the first regular U.S.-authorized coin. It carried Franklin's 'Mind Your Business' motto and a chain of linked states.",
      image: null,
      sourceIds: ["usmintHistory"],
      tags: ["coin", "cent", "confederation"]
    },
    {
      id: "coinage-act-1792",
      title: "Federal coinage system",
      years: "1792-present",
      start: 1792,
      end: 2026,
      era: "Early Republic",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "United States coins are legal tender under 31 U.S.C. 5103; many historical types are collectible rather than circulating.",
      issuer: "United States Mint",
      denominations: ["1/2 cent", "1 cent", "half dime", "dime", "quarter", "half dollar", "$1", "$2.50", "$5", "$10"],
      summary:
        "The Mint Act of 1792 created a decimal coinage system and the U.S. Mint. Copper, silver, and gold denominations formed the baseline for American money.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/1792%20-%20The%20Mint%20Act.png",
        alt: "Seal of the United States Mint",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscode5103", "usmintHistory", "uscurrencyHistory"],
      tags: ["coin", "mint", "legal tender"]
    },
    {
      id: "cents-half-cents",
      title: "Copper, bronze, and zinc cents",
      years: "1793-2025 circulation; collectible issues after",
      start: 1793,
      end: 2026,
      era: "Early Republic",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "Cents remain U.S. legal tender, although the U.S. Mint identifies the penny as no longer circulating after 2025 and limited to collectible sets.",
      issuer: "United States Mint",
      denominations: ["1/2 cent", "1 cent", "2 cents"],
      summary:
        "Small copper and bronze coins supplied everyday change. The two-cent piece also introduced 'In God We Trust' on U.S. coinage during the Civil War.",
      image: null,
      sourceIds: ["uscode5103", "usmintCirculating", "usmintHistory", "usmintImageLibrary"],
      tags: ["coin", "cent", "small change"]
    },
    {
      id: "silver-fractional-coins",
      title: "Silver and clad fractional coins",
      years: "1792-present",
      start: 1792,
      end: 2026,
      era: "Early Republic",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "Dimes, quarters, half dollars, and earlier fractional denominations remain legal tender when genuine, though older silver pieces trade as collectibles or bullion.",
      issuer: "United States Mint",
      denominations: ["3 cents", "half dime", "5 cents", "10 cents", "20 cents", "25 cents", "50 cents"],
      summary:
        "The half dime, three-cent silver, twenty-cent piece, dime, quarter, and half dollar show how the United States kept tuning small change to commerce.",
      image: null,
      sourceIds: ["uscode5103", "usmintCirculating", "usmintHistory", "usmintImageLibrary"],
      tags: ["coin", "silver", "clad", "change"]
    },
    {
      id: "silver-dollar-dollar-coins",
      title: "Silver dollars and modern dollar coins",
      years: "1794-present",
      start: 1794,
      end: 2026,
      era: "Early Republic",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "Dollar coins remain legal tender but generally circulate lightly in modern commerce.",
      issuer: "United States Mint",
      denominations: ["$1"],
      summary:
        "From Flowing Hair and Morgan dollars through Eisenhower, Susan B. Anthony, Sacagawea, Presidential, and Innovation dollars, the dollar coin has repeatedly returned without replacing the note.",
      image: null,
      sourceIds: ["uscode5103", "usmintHistory", "usmintCirculating"],
      tags: ["coin", "dollar", "silver", "modern"]
    },
    {
      id: "gold-coins-eagles",
      title: "Gold coins and eagles",
      years: "1795-1933 circulation; bullion legal tender after 1986",
      start: 1795,
      end: 2026,
      era: "Early Republic",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "Historical gold coins were legal tender; modern American Eagle and Buffalo bullion coins also carry legal-tender face values, though they trade by metal value.",
      issuer: "United States Mint",
      denominations: ["$1", "$2.50", "$3", "$5", "$10", "$20", "$5 bullion", "$10 bullion", "$25 bullion", "$50 bullion", "$100 bullion"],
      summary:
        "Gold dollars, quarter eagles, half eagles, eagles, and double eagles anchored the bimetallic and gold-standard eras. Modern bullion coins preserve legal tender status in a collector and investment form.",
      image: null,
      sourceIds: ["uscode5103", "usmintHistory", "usmintGoldEagles"],
      tags: ["coin", "gold", "bullion"]
    },
    {
      id: "obsolete-bank-notes",
      title: "State-chartered bank notes",
      years: "1790s-1860s",
      start: 1790,
      end: 1865,
      era: "Early Republic",
      type: "Bank note",
      status: "Context",
      legalStatus:
        "Privately issued bank notes circulated as money but were not uniform federal legal tender.",
      issuer: "State-chartered banks",
      denominations: ["$1", "$2", "$3", "$5", "$10", "$20", "$50", "$100"],
      summary:
        "Before national currency, thousands of bank note designs circulated at varying discounts. Counterfeiting and bank failures helped push the country toward federal note systems.",
      image: null,
      sourceIds: ["federalReserveBanknotes"],
      tags: ["paper", "bank note", "obsolete"]
    },
    {
      id: "demand-notes",
      title: "Demand Notes",
      years: "1861-1862",
      start: 1861,
      end: 1862,
      era: "Civil War",
      type: "Paper money",
      status: "Still valid if genuine",
      legalStatus:
        "Early federal paper money; genuine U.S. currency issued since 1861 remains valid and redeemable at face value.",
      issuer: "U.S. Treasury",
      denominations: ["$5", "$10", "$20"],
      summary:
        "Demand Notes were the first general-circulation federal paper dollars of the Civil War era. Their green ink helped make 'greenbacks' a lasting nickname.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/1861%20-%20Greenbacks.jpg",
        alt: "$5 Demand Note face",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary"],
      tags: ["paper", "treasury", "greenback", "civil war"]
    },
    {
      id: "united-states-notes",
      title: "United States Notes / Legal Tender Notes",
      years: "1862-1971 printed",
      start: 1862,
      end: 1971,
      era: "Civil War",
      type: "Paper money",
      status: "Still valid if genuine",
      legalStatus:
        "Legal Tender Notes were U.S. Treasury obligations; surviving genuine notes remain lawful money at face value.",
      issuer: "U.S. Treasury",
      denominations: ["$1", "$2", "$5", "$10", "$20", "$50", "$100", "$500", "$1,000", "$5,000", "$10,000"],
      summary:
        "Authorized during the Civil War, United States Notes became a major federal paper-money form and remained part of the currency landscape for more than a century.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/1862%20-%20United%20States%20Notes.jpg",
        alt: "$1 Legal Tender Note",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary"],
      tags: ["paper", "legal tender note", "greenback"]
    },
    {
      id: "fractional-currency",
      title: "Fractional Currency and postage currency",
      years: "1862-1876",
      start: 1862,
      end: 1876,
      era: "Civil War",
      type: "Paper money",
      status: "Still valid if genuine",
      legalStatus:
        "Federal small-denomination paper money issued when coins vanished from circulation; obsolete as money but redeemable if genuine.",
      issuer: "U.S. Treasury",
      denominations: ["3 cents", "5 cents", "10 cents", "15 cents", "25 cents", "50 cents"],
      summary:
        "Fractional Currency replaced hoarded coins during and after the Civil War. Its tiny denominations make it one of the strangest legal-tender branches of U.S. money.",
      image: null,
      sourceIds: ["uscurrencyHistory", "bepHistorical"],
      tags: ["paper", "fractional", "civil war"]
    },
    {
      id: "interest-bearing-notes",
      title: "Interest-bearing Treasury notes",
      years: "1861-1865",
      start: 1861,
      end: 1865,
      era: "Civil War",
      type: "Paper money",
      status: "Retired",
      legalStatus:
        "Debt instruments that circulated to varying degrees; important wartime lawful money but not ordinary current currency.",
      issuer: "U.S. Treasury",
      denominations: ["$10", "$20", "$50", "$100", "$500", "$1,000", "$5,000"],
      summary:
        "These notes blurred the line between currency and government debt by paying interest while passing through financial channels.",
      image: null,
      sourceIds: ["bepHistorical", "uscurrencyHistory"],
      tags: ["paper", "treasury", "interest bearing"]
    },
    {
      id: "compound-interest-notes",
      title: "Compound Interest Treasury Notes",
      years: "1863-1865",
      start: 1863,
      end: 1865,
      era: "Civil War",
      type: "Paper money",
      status: "Retired",
      legalStatus:
        "Civil War Treasury obligations that functioned partly as money and partly as interest-bearing debt.",
      issuer: "U.S. Treasury",
      denominations: ["$10", "$20", "$50", "$100", "$500", "$1,000"],
      summary:
        "Compound Interest Treasury Notes paid interest compounded over three years, making them attractive to hold rather than spend.",
      image: null,
      sourceIds: ["bepHistorical", "uscurrencyHistory"],
      tags: ["paper", "treasury", "interest bearing"]
    },
    {
      id: "national-bank-notes",
      title: "National Bank Notes",
      years: "1863-1935",
      start: 1863,
      end: 1935,
      era: "Civil War",
      type: "Bank note",
      status: "Still valid if genuine",
      legalStatus:
        "Federally chartered bank notes secured by U.S. bonds; obsolete but still redeemable at face value if genuine.",
      issuer: "National banks under federal charter",
      denominations: ["$1", "$2", "$5", "$10", "$20", "$50", "$100", "$500", "$1,000"],
      summary:
        "National Bank Notes created a standardized national bank-note system while still naming thousands of issuing banks across the country.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/1863%20-%20First%20Division%20of%20the%20National%20Currency%20Bureau.png",
        alt: "Seal of the Office of the Comptroller of the Currency",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "federalReserveBanknotes"],
      tags: ["paper", "bank note", "national bank"]
    },
    {
      id: "national-gold-bank-notes",
      title: "National Gold Bank Notes",
      years: "1870-1883",
      start: 1870,
      end: 1883,
      era: "Gilded Age",
      type: "Bank note",
      status: "Still valid if genuine",
      legalStatus:
        "A special national bank-note branch payable in gold coin; issued primarily in California.",
      issuer: "National gold banks",
      denominations: ["$5", "$10", "$20", "$50", "$100", "$500"],
      summary:
        "Gold Bank Notes served gold-heavy West Coast commerce and are among the most regionally distinctive federal-era bank notes.",
      image: null,
      sourceIds: ["bepHistorical", "federalReserveBanknotes"],
      tags: ["paper", "gold", "bank note"]
    },
    {
      id: "gold-certificates",
      title: "Gold Certificates",
      years: "1863-1934 public issues; 1934 interbank certificates",
      start: 1863,
      end: 1934,
      era: "Gilded Age",
      type: "Certificate",
      status: "Still valid if genuine",
      legalStatus:
        "Once certificates for gold coin or bullion; public gold redemption ended in the 20th century, but genuine currency remains valid at face value.",
      issuer: "U.S. Treasury",
      denominations: ["$10", "$20", "$50", "$100", "$500", "$1,000", "$5,000", "$10,000", "$100,000"],
      summary:
        "Gold Certificates transformed stored gold into spendable paper claims. The 1934 $100,000 issue belonged to this family but was restricted to official interbank use.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/Image%2040.jpg",
        alt: "$100,000 Gold Certificate",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary", "bepHistorical"],
      tags: ["paper", "certificate", "gold", "high denomination"]
    },
    {
      id: "silver-certificates",
      title: "Silver Certificates",
      years: "1878-1964 printed",
      start: 1878,
      end: 1964,
      era: "Gilded Age",
      type: "Certificate",
      status: "Still valid if genuine",
      legalStatus:
        "No longer redeemable for silver, but genuine Silver Certificates remain legal tender at face value.",
      issuer: "U.S. Treasury",
      denominations: ["$1", "$2", "$5", "$10", "$20", "$50", "$100", "$500", "$1,000"],
      summary:
        "Silver Certificates were paper claims on silver dollars and bullion. The 1896 'Educational Series' is among the most celebrated U.S. note designs.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/1896%20-%20Educational%20Note%20Series.jpg",
        alt: "$1 Silver Certificate, Educational Series",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary"],
      tags: ["paper", "certificate", "silver"]
    },
    {
      id: "treasury-coin-notes",
      title: "Treasury Notes of 1890 / Coin Notes",
      years: "1890-1893",
      start: 1890,
      end: 1893,
      era: "Gilded Age",
      type: "Paper money",
      status: "Still valid if genuine",
      legalStatus:
        "Treasury obligations issued under the Sherman Silver Purchase Act; obsolete but redeemable if genuine.",
      issuer: "U.S. Treasury",
      denominations: ["$1", "$2", "$5", "$10", "$20", "$50", "$100", "$500", "$1,000"],
      summary:
        "Coin Notes were redeemable in coin at Treasury discretion and produced several dramatic large-size designs.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/Image%2019.jpg",
        alt: "$1,000 Treasury Note, Series 1890",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary", "bepHistorical"],
      tags: ["paper", "treasury", "coin note"]
    },
    {
      id: "federal-reserve-notes",
      title: "Federal Reserve Notes",
      years: "1914-present",
      start: 1914,
      end: 2026,
      era: "Federal Reserve Era",
      type: "Paper money",
      status: "Current legal tender",
      legalStatus:
        "The dominant current U.S. paper currency; Federal Reserve notes are legal tender under 31 U.S.C. 5103.",
      issuer: "Federal Reserve System; printed by BEP",
      denominations: ["$1", "$2", "$5", "$10", "$20", "$50", "$100", "$500", "$1,000", "$5,000", "$10,000"],
      summary:
        "Introduced after the Federal Reserve Act, Federal Reserve Notes became the everyday national banknote form and remain the only U.S. paper notes issued for public circulation in 2026.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/media/images/100-front-2013-present.jpg",
        alt: "$100 Federal Reserve Note face, Series 2013-present",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscode5103", "uscurrencyHistory", "uscurrencyLibrary", "federalReserveFaq"],
      tags: ["paper", "federal reserve", "current"]
    },
    {
      id: "federal-reserve-bank-notes",
      title: "Federal Reserve Bank Notes",
      years: "1915-1934",
      start: 1915,
      end: 1934,
      era: "Federal Reserve Era",
      type: "Bank note",
      status: "Still valid if genuine",
      legalStatus:
        "Issued by individual Federal Reserve Banks under separate authority; obsolete but redeemable if genuine.",
      issuer: "Federal Reserve Banks",
      denominations: ["$1", "$2", "$5", "$10", "$20", "$50", "$100"],
      summary:
        "Often confused with Federal Reserve Notes, these emergency and transitional notes named specific Reserve Banks as issuers.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/1929%20-%20Standardization%20of%20Design.jpg",
        alt: "$20 Federal Reserve Bank Note, 1929",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary", "bepHistorical"],
      tags: ["paper", "federal reserve bank", "bank note"]
    },
    {
      id: "small-size-notes",
      title: "Small-size standardized notes",
      years: "1928-present",
      start: 1928,
      end: 2026,
      era: "Modern Currency",
      type: "Paper money",
      status: "Current legal tender",
      legalStatus:
        "A design and size standard spanning several note classes; current small-size Federal Reserve Notes are legal tender.",
      issuer: "U.S. Treasury, BEP, Federal Reserve",
      denominations: ["$1", "$2", "$5", "$10", "$20", "$50", "$100", "$500", "$1,000", "$5,000", "$10,000", "$100,000"],
      summary:
        "In 1928-1929 the United States reduced note size and standardized portrait-denomination pairings, making modern wallets possible.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/media/images/Older%20Design%20Notes%20-%20480%402x.png",
        alt: "Older design U.S. notes",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary", "federalReserveFaq"],
      tags: ["paper", "standardization", "modern"]
    },
    {
      id: "hawaii-north-africa-overprints",
      title: "World War II emergency notes",
      years: "1942-1945",
      start: 1942,
      end: 1945,
      era: "World War II",
      type: "Paper money",
      status: "Still valid if genuine",
      legalStatus:
        "Emergency overprints on otherwise valid U.S. currency; genuine notes remain redeemable at face value.",
      issuer: "U.S. Treasury and Federal Reserve",
      denominations: ["$1", "$5", "$10", "$20"],
      summary:
        "Hawaii overprints and North Africa notes were designed so wartime currency could be isolated or repudiated if enemy forces captured it.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/Image%2034.jpg",
        alt: "WWII-era Hawaii overprint $20 Federal Reserve Note",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary"],
      tags: ["paper", "wartime", "emergency"]
    },
    {
      id: "allied-military-currency",
      title: "Allied Military Currency",
      years: "1943-1945",
      start: 1943,
      end: 1945,
      era: "World War II",
      type: "Special purpose",
      status: "Special purpose",
      legalStatus:
        "Occupation and military currency, not general U.S. domestic legal tender.",
      issuer: "Allied military authorities",
      denominations: ["local-currency denominations"],
      summary:
        "Allied Military Currency supported liberated and occupied economies during World War II. It belongs in the atlas as official U.S.-associated wartime money, not domestic legal tender.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/Image%2035.jpg",
        alt: "100 Lire Allied Military Currency",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyHistory", "uscurrencyLibrary"],
      tags: ["wartime", "occupation", "special purpose"]
    },
    {
      id: "military-payment-certificates",
      title: "Military Payment Certificates",
      years: "1946-1973",
      start: 1946,
      end: 1973,
      era: "Modern Currency",
      type: "Special purpose",
      status: "Special purpose",
      legalStatus:
        "Used by U.S. military personnel overseas; not general U.S. domestic legal tender.",
      issuer: "U.S. Department of War / Department of Defense",
      denominations: ["5 cents", "10 cents", "25 cents", "50 cents", "$1", "$5", "$10", "$20"],
      summary:
        "MPCs helped control hard currency in overseas military economies after World War II and through Vietnam.",
      image: null,
      sourceIds: ["bepHistorical"],
      tags: ["military", "certificate", "special purpose"]
    },
    {
      id: "high-500",
      title: "$500 notes",
      years: "1860s-1969 public circulation era",
      start: 1862,
      end: 1969,
      era: "High Denominations",
      type: "Banknote denomination",
      status: "Still valid if genuine",
      legalStatus:
        "Discontinued for new issue but still legal tender when genuine.",
      issuer: "U.S. Treasury and Federal Reserve note classes",
      denominations: ["$500"],
      summary:
        "$500 notes appeared across several note classes. The best-known small-size Federal Reserve Note features William McKinley.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/Image%2036.jpg",
        alt: "$500 Federal Reserve Note face, Series 1928",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyLibrary", "bepHistorical", "federalReserveFaq"],
      tags: ["paper", "high denomination", "500"]
    },
    {
      id: "high-1000",
      title: "$1,000 notes",
      years: "1860s-1969 public circulation era",
      start: 1862,
      end: 1969,
      era: "High Denominations",
      type: "Banknote denomination",
      status: "Still valid if genuine",
      legalStatus:
        "Discontinued for new issue but still legal tender when genuine.",
      issuer: "U.S. Treasury and Federal Reserve note classes",
      denominations: ["$1,000"],
      summary:
        "$1,000 notes served bank transfers and large cash settlements before electronic payments displaced them.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/1918%20-%201000%20Federal%20Reserve%20Notes.jpg",
        alt: "$1,000 Federal Reserve Note front",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyLibrary", "bepHistorical", "federalReserveFaq"],
      tags: ["paper", "high denomination", "1000"]
    },
    {
      id: "high-5000",
      title: "$5,000 notes",
      years: "1860s-1969 public circulation era",
      start: 1862,
      end: 1969,
      era: "High Denominations",
      type: "Banknote denomination",
      status: "Still valid if genuine",
      legalStatus:
        "Discontinued for new issue but still legal tender when genuine.",
      issuer: "U.S. Treasury and Federal Reserve note classes",
      denominations: ["$5,000"],
      summary:
        "$5,000 notes are among the rarest public high denominations. The small-size Federal Reserve Note depicts James Madison.",
      image: {
        url: "https://www.bep.gov/sites/default/files/inline-images/5000_note_blue_seal_front.jpg",
        alt: "$5,000 note, blue seal",
        credit: "Bureau of Engraving and Printing"
      },
      sourceIds: ["bepHistorical", "federalReserveFaq"],
      tags: ["paper", "high denomination", "5000"]
    },
    {
      id: "high-10000",
      title: "$10,000 notes",
      years: "1860s-1969 public circulation era",
      start: 1862,
      end: 1969,
      era: "High Denominations",
      type: "Banknote denomination",
      status: "Still valid if genuine",
      legalStatus:
        "Discontinued for new issue but still legal tender when genuine.",
      issuer: "U.S. Treasury and Federal Reserve note classes",
      denominations: ["$10,000"],
      summary:
        "$10,000 notes were the highest denomination released for public use. The small-size Federal Reserve Note depicts Salmon P. Chase.",
      image: {
        url: "https://www.bep.gov/sites/default/files/inline-images/10000_note_blue_seal_front.jpg",
        alt: "$10,000 note, blue seal",
        credit: "Bureau of Engraving and Printing"
      },
      sourceIds: ["bepHistorical", "federalReserveFaq"],
      tags: ["paper", "high denomination", "10000"]
    },
    {
      id: "gold-certificate-100000",
      title: "$100,000 Gold Certificate",
      years: "1934-1935",
      start: 1934,
      end: 1935,
      era: "High Denominations",
      type: "Banknote denomination",
      status: "Restricted historical issue",
      legalStatus:
        "Not issued or circulated to the public; used only for official transactions between Federal Reserve Banks.",
      issuer: "U.S. Treasury",
      denominations: ["$100,000"],
      summary:
        "The $100,000 Gold Certificate, Series 1934, is the largest U.S. note denomination ever printed. It was an accounting instrument, not a wallet bill.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/Image%2040.jpg",
        alt: "$100,000 Gold Certificate",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyLibrary", "bepHistorical"],
      tags: ["paper", "high denomination", "100000", "gold"]
    },
    {
      id: "current-frn-denominations",
      title: "Current Federal Reserve Note denominations",
      years: "2026",
      start: 2026,
      end: 2026,
      era: "2026 Snapshot",
      type: "Paper money",
      status: "Current legal tender",
      legalStatus:
        "Issued for public circulation in seven denominations: $1, $2, $5, $10, $20, $50, and $100.",
      issuer: "Federal Reserve System; printed by BEP",
      denominations: ["$1", "$2", "$5", "$10", "$20", "$50", "$100"],
      summary:
        "Modern U.S. paper money is Federal Reserve Notes only. Older designs remain valid, but the current issue set stops at $100.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/media/images/100-front-2013-present.jpg",
        alt: "$100 Federal Reserve Note face, Series 2013-present",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscode5103", "uscurrencyHistory", "federalReserveFaq"],
      tags: ["paper", "current", "federal reserve"]
    },
    {
      id: "two-dollar-note",
      title: "$2 Federal Reserve Note",
      years: "1862-present denomination; 1976-present modern issue",
      start: 1862,
      end: 2026,
      era: "Modern Currency",
      type: "Banknote denomination",
      status: "Current legal tender",
      legalStatus:
        "Current Federal Reserve Note denomination, although it circulates less frequently than other notes.",
      issuer: "U.S. Treasury and Federal Reserve System",
      denominations: ["$2"],
      summary:
        "The $2 denomination has moved through Legal Tender Notes, Silver Certificates, Treasury Notes, National Bank Notes, and modern Federal Reserve Notes.",
      image: {
        url: "https://www.uscurrency.gov/sites/default/files/US_%242_bill_reverse_series_2003_A.jpg",
        alt: "$2 Federal Reserve Note back, Series 1976",
        credit: "U.S. Currency Education Program"
      },
      sourceIds: ["uscurrencyLibrary", "federalReserveFaq"],
      tags: ["paper", "current", "2 dollar"]
    },
    {
      id: "modern-clad-coins",
      title: "Modern clad circulating coinage",
      years: "1965-present",
      start: 1965,
      end: 2026,
      era: "Modern Coinage",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "Clad coins are legal tender; circulating composition shifted away from silver in 1965 for everyday denominations.",
      issuer: "United States Mint",
      denominations: ["10 cents", "25 cents", "50 cents", "$1"],
      summary:
        "Rising silver prices pushed the United States toward copper-nickel clad dimes and quarters, with half dollars reduced and then removed from regular circulation.",
      image: null,
      sourceIds: ["uscode5103", "usmintCirculating", "usmintHistory", "usmintImageLibrary"],
      tags: ["coin", "clad", "current"]
    },
    {
      id: "current-circulating-coins-2026",
      title: "Current circulating coins in 2026",
      years: "2026",
      start: 2026,
      end: 2026,
      era: "2026 Snapshot",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "The U.S. Mint lists the nickel, dime, quarter, and half dollar as current circulating coins; older cents and dollar coins remain legal tender when genuine.",
      issuer: "United States Mint",
      denominations: ["5 cents", "10 cents", "25 cents", "50 cents"],
      summary:
        "By 2026 the Mint's active circulating lineup excludes the penny and dollar coin from everyday circulating production, while preserving their legal-tender status.",
      image: null,
      sourceIds: ["uscode5103", "usmintCirculating", "usmintImageLibrary"],
      tags: ["coin", "current", "2026"]
    },
    {
      id: "modern-dollar-coins",
      title: "Modern dollar coin programs",
      years: "1971-present",
      start: 1971,
      end: 2026,
      era: "Modern Coinage",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "Dollar coins are legal tender but are primarily produced for collectors and limited channels rather than broad daily circulation.",
      issuer: "United States Mint",
      denominations: ["$1"],
      summary:
        "Eisenhower, Susan B. Anthony, Sacagawea, Native American, Presidential, and American Innovation dollars show repeated attempts to make a durable dollar coin work in a note-loving economy.",
      image: null,
      sourceIds: ["uscode5103", "usmintCirculating", "usmintHistory"],
      tags: ["coin", "dollar", "modern"]
    },
    {
      id: "commemorative-coins",
      title: "Commemorative legal tender coins",
      years: "1892-present",
      start: 1892,
      end: 2026,
      era: "Modern Coinage",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "Commemorative coins carry legal-tender face values, though they are sold mainly as collectibles.",
      issuer: "United States Mint",
      denominations: ["50 cents", "$1", "$5", "$10", "$100"],
      summary:
        "Commemoratives use legal-tender coinage to mark people, places, anniversaries, and national causes. Their spending value is usually far below their collector or metal value.",
      image: null,
      sourceIds: ["uscode5103", "usmintHistory"],
      tags: ["coin", "commemorative", "collector"]
    },
    {
      id: "bullion-coins",
      title: "Bullion legal tender coins",
      years: "1986-present",
      start: 1986,
      end: 2026,
      era: "Modern Coinage",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "American Eagle, American Buffalo, and related bullion coins have legal-tender face values but are traded for metal content and numismatic premium.",
      issuer: "United States Mint",
      denominations: ["$1 silver", "$5 gold", "$10 gold", "$25 gold", "$50 gold", "$100 platinum"],
      summary:
        "Bullion coins keep precious-metal coinage alive as investment and collector products rather than circulating pocket money.",
      image: null,
      sourceIds: ["uscode5103", "usmintGoldEagles"],
      tags: ["coin", "bullion", "gold", "silver"]
    },
    {
      id: "quarter-programs",
      title: "Modern circulating quarter programs",
      years: "1999-2025",
      start: 1999,
      end: 2025,
      era: "Modern Coinage",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "Program quarters are ordinary legal-tender quarter dollars with rotating reverse designs.",
      issuer: "United States Mint",
      denominations: ["25 cents"],
      summary:
        "State, D.C. and territory, America the Beautiful, and American Women quarters turned pocket change into a rolling public-history project.",
      image: null,
      sourceIds: ["uscode5103", "usmintCirculating", "usmintImageLibrary"],
      tags: ["coin", "quarter", "program"]
    },
    {
      id: "semiquincentennial-2026-coins",
      title: "2026 Semiquincentennial circulating coins",
      years: "2026",
      start: 2026,
      end: 2026,
      era: "2026 Snapshot",
      type: "Coin",
      status: "Current legal tender",
      legalStatus:
        "Special 2026 circulating designs for the nation's 250th anniversary, issued as ordinary legal-tender coins.",
      issuer: "United States Mint",
      denominations: ["5 cents", "10 cents", "25 cents", "50 cents", "$1"],
      summary:
        "For 2026 the Mint prepared special Semiquincentennial designs across circulating denominations, connecting the Revolutionary starting point of this atlas to its endpoint.",
      image: null,
      sourceIds: ["uscode5103", "usmint2026", "usmintImageLibrary"],
      tags: ["coin", "2026", "semiquincentennial"]
    }
  ]
};
