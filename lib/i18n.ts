export type Locale = "en" | "am" | "ti"

export const locales: Locale[] = ["en", "am", "ti"]

export const localeNames: Record<Locale, string> = {
  en: "EN",
  am: "አማ",
  ti: "ትግ",
}

export const getLocale = (locale?: string): Locale => {
  if (locale === "am") return "am"
  if (locale === "ti") return "ti"
  return "en"
}

export const localizePath = (locale: Locale, path: string) => {
  if (locale === "en") return path
  if (path === "/") return `/${locale}`
  return `/${locale}${path}`
}

export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      products: "Products",
      contact: "Contact",
    },
    home: {
      pill: "Ethiopian Agricultural Development",
      heading: "Cultivating growth for Ethiopia and the world",
      description:
        "Abrhaley Yideg grows premium sesame, cotton, pulses and grains across the fertile lands of Humera and Gambela — creating jobs, strengthening food security, and exporting quality to global markets.",
      productsCta: "Explore our crops",
      aboutCta: "About us",
      stats: [
        "Jobs created",
        "Core crops",
        "Export markets",
        "Established",
      ],
      whoWeAre: "A modern agribusiness rooted in Ethiopian soil",
      whoWeAreText:
        "Since 2006 E.C., we have grown from a family farming venture into an integrated agricultural enterprise. We combine modern irrigation, sustainable practices, and dedicated local teams to produce crops that feed families and reach international markets.",
      valueCards: [
        {
          title: "Quality you can trust",
          text: "Export-grade crops meeting international standards.",
        },
        {
          title: "Community first",
          text: "Thousands of seasonal and permanent jobs across our farms.",
        },
        {
          title: "Reliable supply",
          text: "Consistent volumes for domestic buyers and global exporters.",
        },
      ],
      featuredTitle: "Featured products",
      featuredSubtitle: "Our crops",
      featuredCta: "View all products",
      ctaHeading: "Partner with us for reliable, quality Ethiopian crops",
      ctaText:
        "Whether you are a domestic buyer or an international importer, our team is ready to discuss volumes, quality, and delivery.",
      ctaButton: "Contact our team",
    },
    about: {
      title: "About",
      pageLabel: "About us",
      heading: "Growing Ethiopia's agricultural future",
      summary:
        "Abrhaley Yideg Agricultural Development is an integrated agricultural enterprise established in 2006 E.C., headquartered in Addis Ababa.",
      storyHeading: "Our story",
      storyText1:
        "What began as a modest farming venture has grown into one of the region's trusted agricultural producers. We cultivate thousands of hectares across the fertile lowlands of Humera and the rich soils of Gambela.",
      storyText2:
        "By investing in modern irrigation, mechanization, and skilled local teams, we produce consistent, high-quality harvests of sesame, cotton, pulses, and grains — supplying both Ethiopian markets and international buyers.",
      storyText3:
        "Our growth is measured not only in tonnage, but in the livelihoods we support and the food security we help build for our nation.",
      missionTitle: "Our mission",
      missionText:
        "To produce high-quality agricultural products through sustainable farming, creating employment, advancing food security, and generating foreign exchange for Ethiopia through exports.",
      visionTitle: "Our vision",
      visionText:
        "To become a leading, innovative agricultural enterprise in East Africa — recognized for quality, sustainability, and the positive impact we bring to communities and markets.",
      valuesHeading: "Our core values",
      valuesIntro:
        "The principles that guide every decision, from the field to the market.",
      productsHeading: "Where we operate",
      headOffice: "Head Office",
      farmsHeading: "Farm",
      ctaHeading: "Want to learn more or work with us?",
      ctaButton: "Get in touch",
    },
    products: {
      title: "Products",
      summary:
        "Explore our range of crops — sesame, cotton, mung bean, maize, sorghum, and animal feed — grown across Humera and Gambela for domestic and export markets.",
      empty: "Products are being updated. Please check back soon.",
      itemsSuffix: (count: number) => `${count} ${count === 1 ? "product" : "products"}`,
    },
    contact: {
      title: "Contact",
      pageLabel: "Contact us",
      heading: "We're here to help your business grow.",
      description:
        "Reach out for inquiries about our crops, export opportunities, partnership requests, or general questions. Our team is ready to support buyers, traders, and community partners across Ethiopia and international markets.",
      headOffice: "Head office",
      email: "Email",
      phone: "Phone",
      message: "Message",
      sendMessageTitle: "Send a message",
      sendMessageIntro:
        "We’ll route your request to the right internal team.",
      nameLabel: "Name",
      emailLabel: "Email",
      companyLabel: "Company / Organization",
      messageLabel: "Message",
      privacy:
        "We respect your privacy and will only use this information to respond.",
      submit: "Send inquiry",
    },
    footer: {
      explore: "Explore",
      contact: "Contact",
      admin: "Admin",
    },
  },
  am: {
    nav: {
      home: "መስክ",
      about: "ስለ እኛ",
      products: "ምርቶች",
      contact: "እውቂያ",
    },
    home: {
      title: "ዋና",
      pill: "የኢትዮጵያ ግብርና ልማት",
      heading: "ለኢትዮጵያና ለዓለም እድገትን እንከብባለን",
      description:
        "አብርሃለይ ይደግ መሰማር፣ ኮትተን፣ ምግብ ነገርና ቢልት የተባሉ ምርቶችን በሁምራና ገርጋላ ግድብ አቅርበናል፣ ስራዎችን እንፈጥራለን፣ የምግብ ደህንነትን እንጠናክራለን፣ እና ጥራት ምርቶችን ወደ ዓለም እንወስዳለን።",
      productsCta: "ምርቶቻችንን ይመልከቱ",
      aboutCta: "ስለ እኛ",
      stats: [
        "የተፈጠሩ ስራዎች",
        "ቀንዶች ከላይ",
        "የላኪያ ገበያዎች",
        "ተቋቋም የሰጠው",
      ],
      whoWeAre: "በኢትዮጵያ ምድር ላይ የተመሰረተ ዘመናዊ አገልግሎት የሰራተኛ ድርጅት",
      whoWeAreText:
        "ከዚህ በፊት እንኳን እንደ ቤተሰብ የግብርና ንግድ እንሆን አብርሃለይ ይደግ በአለም አቀፍ ገበያዎች ላይ ለሚወዷቸው እና ለሚኖሩ ሰራተኞች ስራዎች ማቅረብ ያለበት የተዘጋጅ ተቋም ሆነ።",
      valueCards: [
        {
          title: "ታማኝነት የሚታመንበት",
          text: "ወደ ዓለም አቀፍ መለኪያ የሚሆኑ ምርቶች የወጣጥ ደረጃ ናቸው።",
        },
        {
          title: "ማህበረሰብ ከፍ ላይ",
          text: "በግርድ እና ቋሚ ስራዎች በሚያገሙ ሺዎች ሰራተኞች።",
        },
        {
          title: "ታማኝ አቅርቦት",
          text: "ለአገልግሎት ደንበኞች እና ዓለም አቀፍ የላኪያ እሴቶች ማስተናገድ።",
        },
      ],
      featuredTitle: "የተመረጡ ምርቶች",
      featuredSubtitle: "ምርቶቻችን",
      featuredCta: "ሁሉንም ምርቶች ይመልከቱ",
      ctaHeading: "ከእኛ ጋር ለታማኝ የኢትዮጵያ ምርቶች ጋር ተባበሩ",
      ctaText:
        "የገዢ ወይም ዓለም አቀፍ የላኪያ ደንበኛ ከሆኑ ፣ ቡድናችን ስለ ብዛት፣ ጥራት እና እንዲደርስ ልክ ለማወያየት ዝግጁ ነው።",
      ctaButton: "ቡድናችንን ያግኙ",
    },
    about: {
      title: "ስለ እኛ",
      pageLabel: "ስለ እኛ",
      heading: "የኢትዮጵያ የግብርና ወደፊት እድገት",
      summary:
        "አብርሃለይ ይደግ የግብርና ልማት ከ2006 ዓ.ም. የተመሰረተ የተጋራ ንግድ ተቋም ነው፣ በአዲስ አበባ የተመሰረተ።",
      storyHeading: "ታሪካችን",
      storyText1:
        "እንደ ቤተሰብ የግብርና ድርጅት የተጀመረው የሰር ተቋም እ.ኤ.አ. ተቀርቦ ሲሆን አሁን በሁምራና ገርጋላ በሚገኙ ስፍራዎች ከፍተኛ የጥራት ምርቶች ይዘው የሚታወቁ አለቃ ሆኑ።",
      storyText2:
        "በዘመናዊ እረፍት ውስጥ በመጠቀም ፣ በብርቱ ባለሞያ ቡድን ጋር ሆነን ለማንበብ እና ለአውታረ ገበያ ተዘጋጅተናል።",
      storyText3:
        "እኛ የምንመጣው እድገት በብዛት ብቻ ሳይኖረው በየትኛውም ሰው እንደምንያደርገው ምርት እንሆናለን።",
      missionTitle: "ተልዕኮቻችን",
      missionText:
        "የጥራት ግብርና ምርቶችን በተስፋፋ ስርዓት ለማቅረብ፣ ስራ ለማድረግ፣ ምግብ ደህንነትን ለማሻሻል፣ እና ለኢትዮጵያ የውጭ የገንዘብ ምንጭ ለማምጣት ነው።",
      visionTitle: "ራዕይቻችን",
      visionText:
        "በምስራቅ አፍሪካ ውስጥ በጥራት፣ ታማኝነትና በማህበረሰብ ላይ የምንያሳየው ታላቅ የግብርና ድርጅት ለማለት ነው።",
      valuesHeading: "ዋና ዋና እሴቶቻችን",
      valuesIntro:
        "ከመሬት እስከ ገበያ ድረስ የየተደረገውን የሥራ መሪነት ይገልፃሉ።",
      productsHeading: "የምንሰራው እስትንፋስ",
      headOffice: "ዋና ቢሮ",
      farmsHeading: "ገዳማ",
      ctaHeading: "በእኛ ጋር የተጋራ ስራ ለማድረግ ትንሽ ላይን እንሸከማለን?",
      ctaButton: "እንግና",
    },
    products: {
      title: "ምርቶች",
      summary:
        "በሁምራና ገርጋላ የተባሉ እርሻ መስኮች ላይ የተፈጥረ የምርቶች እድል ይገኛል።",
      empty: "ምርቶች በሚከተለው ጊዜ ይምረጣሉ።",
      itemsSuffix: (count: number) => `${count} ${count === 1 ? "ምርት" : "ምርቶች"}`,
    },
    contact: {
      title: "እውቂያ",
      pageLabel: "እውቂያ",
      heading: "ለንግድዎ እድገት እንደሚረዳን እንደርሳለን።",
      description:
        "ስለ ምርቶቻችን፣ የወደፊት ዕድሎች፣ የባለስልጣናችን ጥያቄዎች ወይም አጠቃላይ ጥያቄዎች ይደውሉን። ቡድናችን ለውስጣዊ እና የዓለም አቀፍ ደንበኞች የሚያገለግል ዝግጁ ነው።",
      headOffice: "ዋና ቢሮ",
      email: "ኢሜይል",
      phone: "ስልክ",
      message: "መልእክት",
      sendMessageTitle: "መልእክት ይላኩ",
      sendMessageIntro: "ጥያቄዎችዎን ወደ ትክክለኛው ቡድን እናቀርባለን።",
      nameLabel: "ስም",
      emailLabel: "ኢሜይል",
      companyLabel: "ድርጅት / ድርጅት",
      messageLabel: "መልእክት",
      privacy:
        "የእርስዎን የግል መረጃ እንከታተላለንና እንደምንጠቀም ብቻ ነው።",
      submit: "ጥያቄ ይላኩ",
    },
    footer: {
      explore: "ይመልከቱ",
      contact: "እውቂያ",
      admin: "አስተዳደር",
    },
  },
  ti: {
    nav: {
      home: "መእኛ",
      about: "ንስኻ።",
      products: "ምርታት",
      contact: "ናይ ግንኙነት",
    },
    home: {
      title: "መእኛ",
      pill: "የኢትዮጵያ ኣቕሓጽታ ልምዓት",
      heading: "ንኢትዮጵያን ንሓርነት ዘለኣለም ሓርነት ናይ ምትክፍን እንጽባሕ",
      description:
        "አብርሃለይ ይደግ ምርታት ዝተመርሑ ሲደስታ፣ ኮትተን፣ ፑልስ እና ዘርብ በሒምራ እና ገርጋላ ዝኸተኑ ሃገራዊ ቦታታት ላዕለዋ።",
      productsCta: "ምርታታትና ተመልከት",
      aboutCta: "ንስኻ።",
      stats: [
        "ስራሕ ዝፈጥሩ",
        "ሓርነታት ኣምር",
        "ገበያታት ወይ ላክን",
        "ብትዕቢት እንታይን",
      ],
      whoWeAre: "ዘመናዊ ኣቕሓጽታ ኣብ ምድሪ ኢትዮጵያ",
      whoWeAreText:
        "ካብ ብቍጽቋም ሓርነት ዝተጀመረ ንግድ ንብረት ጻዕነት ኣብርሃለይ ይደግ ዓለምን መሳርሕን ሓገዝን ትርፍ ዝልቀቕ።",
      valueCards: [
        {
          title: "ብርቱ ጥራይ",
          text: "ዓለም ርእይቶ ዝተኣቦይ ምርታት።",
        },
        {
          title: "ማህበር ኣንቀጽ",
          text: "ሺዎች ኣገልግሎታት እዩ ዘለዎ ብሰራሕተኛታት።",
        },
        {
          title: "ኣዋጅ ናይ እቶም",
          text: "ብብርታ ዝተረኸተ ንግዲ ኣገልግሎት ምሕዳር።",
        },
      ],
      featuredTitle: "ዝተመረጹ ምርታት",
      featuredSubtitle: "ምርታታትና",
      featuredCta: "ኩሉ ምርታት ተመልከት",
      ctaHeading: "ክንተዋደድ ንምስ ኣብ ኢትዮጵያ ምርታት ክንገንዘቡ",
      ctaText:
        "ከም ተወሳኺ ገዲፍ ወይ ኣለም ላይ ተዓቂ ከሎም ፣ ቡድናና ምስ ገንዘብ፣ ጥራይን ንምኽንያት ዝተቀጥሎ ዝተደረገ እዩ።",
      ctaButton: "ቡድናና ይደንጉ",
    },
    about: {
      title: "ንስኻ።",
      pageLabel: "ንስኻ።",
      heading: "ፊትና ሓርነት ኢትዮጵያ",
      summary:
        "አብርሃለይ ይደግ ዝገበየ ግብርና ስራሕ ን2006 ዓ.ም. ዝተቐመጸ መንግስቲ ሓርነት እዩ።",
      storyHeading: "ታሪኻ ንንታ",
      storyText1:
        "ከጀምርና ነቲ ዘነበረ ሓርነት ዝለዓት እዩ ፣ ዝተነገረ ብሙሉ ግልጋሎት ሲማን ብርትዕ ክንደው ዝርከብ።",
      storyText2:
        "ንምትክፍን ናይ ዘገና ስራሕ ኣብ ግንባር ምስ ሓርነት ዘለው ቡድን ይሰርሕ።",
      storyText3:
        "እዩ ንምስጢር ፍቕሪ ምንጭ ንሓርነትና ዘላፍ።",
      missionTitle: "ሓላፍነትና",
      missionText:
        "ናይ ምርታት ብረኻን ሕጋዊ ኣቓዓትን ብምግባር ንምምሕዳር ፣ ስራሕ እንስራሕ ንምንቕሳብ፣ ምግቢ ደህንነት ንማሕከርን ምምሕዳር ኣለና።",
      visionTitle: "ራሕይና",
      visionText:
        "ንምዕባለ ኣፍሪቃ ምድሪ ኣብ ሓርነት፣ ታማኝነትን ማህበራዊ ኣቕሓጽታን ንምውዓት እዩ ዝሓለፈ።",
      valuesHeading: "ኣቕሓጽታታትና",
      valuesIntro:
        "ናይ ምግባርና ዝተዋሐድ እታ ምሁራዊ ፍሉይነት ነይሩ።",
      productsHeading: "ኣብ ወዲ እንሰርሕ",
      headOffice: "ዋና ቢሮ",
      farmsHeading: "ኣቦኻር",
      ctaHeading: "ነዛ ጋር ምስ ምህዳር ክትኽንእኑ ምስታእን",
      ctaButton: "ንምውዓት ይእሉ",
    },
    products: {
      title: "ምርታት",
      summary:
        "ምርታትና ናብ ሕጂ ናይ ሓርነት ገበያ፣ ገርጋላን ሁምራን ዝገበረ እዩ።",
      empty: "ምርታት ንምትኽፍ ይሕልፋ።",
      itemsSuffix: (count: number) => `${count} ${count === 1 ? "ምርት" : "ምርታት"}`,
    },
    contact: {
      title: "ናይ ግንኙነት",
      pageLabel: "ናይ ግንኙነት",
      heading: "ንዕድልኻ ዝተመርተ ኣገልግሎት እንድኽንስርሕ።",
      description:
        "ንጥያቄ ንምርጥ፣ ምርታት ምውዓት፣ ግንኙነት ሓሳብ ወይ ኣጠቃላይ ጥያቄ ንምስግና፣ ቡድናና ዝተሓገዘ ስለምንሰርሕ ንኽርኣይ ዝኾነ ዝተኻእለ ነው።",
      headOffice: "ዋና ቢሮ",
      email: "ኢሜይል",
      phone: "ስልኪ",
      message: "መልእኽቲ",
      sendMessageTitle: "መልእኽቲ ይልኩ",
      sendMessageIntro:
        "ጥያቄኻትካ ንብዙሕ ሓርነት ቡድን ንኽንድልይ እንተደሊኻ።",
      nameLabel: "ስም",
      emailLabel: "ኢሜይል",
      companyLabel: "ገንዘብ / ድርጅት",
      messageLabel: "መልእኽቲ",
      privacy:
        "ናብን ዝከተልና ዝገብረሉ ነገራት እንረኽብ እንደምንቀርብ ናብን ኡምሲ እዩ።",
      submit: "ጥያቄ ይልኩ",
    },
    footer: {
      explore: "ኽንዲሉ",
      contact: "ናይ ግንኙነት",
      admin: "ኣስተዳደር",
    },
  },
}
