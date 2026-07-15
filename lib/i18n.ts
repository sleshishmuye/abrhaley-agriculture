export type Locale = "en" | "am"

export const locales: Locale[] = ["en", "am"]

export const localeNames: Record<Locale, string> = {
  en: "EN",
  am: "አማ",
}

export const getLocale = (locale?: string | string[]): Locale => {
  if (Array.isArray(locale)) {
    locale = locale[0]
  }

  if (locale === "am") return "am"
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
      newsHeading: "News & updates",
      newsSubtitle: "Latest developments from our farms, exports, and community programs.",
      newsItems: [
        {
          title: "New sesame export agreement",
          description: "Expanded shipping routes now connect our sesame to markets in Europe and the Middle East.",
          imageUrl: "/images/hero-farm.png",
        },
        {
          title: "Sustainable farming recognition",
          description: "Our production practices were honored for responsible water and soil management.",
          imageUrl: "/images/farmers-field.png",
        },
        {
          title: "Community training launch",
          description: "Local farmers began a new training program for higher crop yield and quality.",
          imageUrl: "/images/maize.png",
        },
      ],
      certificationsHeading: "Certifications",
      certificationsIntro: "Verified quality standards that support our export and local market reputation.",
      certifications: [
        {
          title: "Global GAP",
          description: "Certified sustainable agriculture and farm safety practices.",
          imageUrl: "/images/farmers-field.png",
        },
        {
          title: "ISO 22000",
          description: "Food safety management that protects customers and consumers.",
          imageUrl: "/images/hero-farm.png",
        },
      ],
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
      ownerLabel: "Owner",
      ownerName: "Abrhaley Yideg",
      ownerTitle: "Founder & Owner, Abrhaley Yideg Agricultural Development",
      ownerQuote:
        "Leading the company with a focus on sustainable agriculture, community impact, and trusted export quality.",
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
      social: "Social media",
      youtubeTitle: "YouTube",
      youtubeDesc: "Showcase farming development videos and visual crop updates.",
      tiktokTitle: "TikTok",
      tiktokDesc: "Share short agriculture activity clips with the community.",
      facebookTitle: "Facebook",
      facebookDesc: "Promote news and products with timely social updates.",
      whatsappTitle: "WhatsApp",
      whatsappDesc: "Let customers message company representatives directly.",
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
      newsHeading: "ዜና እና አዳዲስ ሁኔታዎች",
      newsSubtitle: "ከእኛ ርስት እና በምድር ውስጥ የሚካሄዱ የቅርብ ጊዜ እድገቶች።",
      newsItems: [
        {
          title: "የሴሳም ዕቃ ላኪያ ስምምነት",
          description: "የሴሳም ምርታችን እንዲወጣ ወደ አውሮፓ እና ወደ ደንበኞች ስርዓቶች ተስማሚ እንዲሆን ተስማምተናል።",
          imageUrl: "/images/hero-farm.png",
        },
        {
          title: "የተጠገነ ግብርና ሽልማት",
          description: "በውሃ እና በመሬት እንካቶ ለማስተዳደር መረጃ የተረጋገጠ የግብርና ልምድ አገኘን።",
          imageUrl: "/images/farmers-field.png",
        },
        {
          title: "የማህበረሰብ ስልጠና መስመር ተከፈተ",
          description: "አካባቢ ተከታዮች ለከብት እና ለምርት እድገት የብስራት ስልጠና ጀመሩ።",
          imageUrl: "/images/maize.png",
        },
      ],
      certificationsHeading: "ማረጋገጫዎች",
      certificationsIntro: "የጥራትና የተጠቃሚ ፍትሕ የሚያሳይ የምርት ደረጃዎች።",
      certifications: [
        {
          title: "Global GAP",
          description: "የተከታዩ የተከታታይ ግብርና ደረጃ ፈቃድ።",
          imageUrl: "/images/farmers-field.png",
        },
        {
          title: "ISO 22000",
          description: "የመጀመሪያ ደረጃ የምግብ ደህንነት እና እርሻ እንቅስቃሴዎች።",
          imageUrl: "/images/hero-farm.png",
        },
      ],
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
      social: "የማህበራዊ ሚዲያ",
      youtubeTitle: "YouTube",
      youtubeDesc: "የእርሻ ልማቱን ተንቀሳቃሽ ምስሎች ለማሳየት።",
      tiktokTitle: "TikTok",
      tiktokDesc: "አጫጭር የግብርና እንቅስቃሴዎችን ለህብረተሰቡ ለማጋራት።",
      facebookTitle: "Facebook",
      facebookDesc: "ወቅታዊ መረጃዎችን እና ምርቶችን ለማስተዋወቅ።",
      whatsappTitle: "WhatsApp",
      whatsappDesc: "ደንበኞች በቀጥታ ከድርጅቱ የስራ ኃላፊዎች ጋር ፈጣን ውይይት እንዲያደርጉ።",
      admin: "አስተዳደር",
    },
  },
}
