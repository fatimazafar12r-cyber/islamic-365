import { q, hadith, type SourceRef } from "./quran";

export type QuestionType = "mcq" | "truefalse";

export type Question = {
  id: string;
  type: QuestionType;
  prompt: string;
  /** For MCQ exactly four options. For true/false a fixed pair is used. */
  options: string[];
  answer: number;
  explanation: string;
  refs?: SourceRef[];
};

export type FactCard = {
  title: string;
  body: string;
  refs: SourceRef[];
};

export type Level = {
  id: string;
  mode: "quiz" | "truefalse" | "quran";
  order: number;
  title: string;
  description: string;
  icon: string;
  cards?: FactCard[];
  questions: Question[];
};

const TRUE_INDEX = 0;
const FALSE_INDEX = 1;

function mcq(
  id: string,
  prompt: string,
  options: [string, string, string, string],
  answer: number,
  explanation: string,
  refs?: SourceRef[],
): Question {
  return { id, type: "mcq", prompt, options, answer, explanation, refs };
}

function tf(
  id: string,
  statement: string,
  isTrue: boolean,
  explanation: string,
  refs?: SourceRef[],
): Question {
  return {
    id,
    type: "truefalse",
    prompt: statement,
    options: ["True", "False"],
    answer: isTrue ? TRUE_INDEX : FALSE_INDEX,
    explanation,
    refs,
  };
}

/* ------------------------------------------------------------------ */
/* ISLAMIC QUIZ — multiple choice levels                               */
/* ------------------------------------------------------------------ */

const islamicQuiz: Level[] = [
  {
    id: "quiz-1",
    mode: "quiz",
    order: 1,
    title: "Foundations of Faith",
    description: "The five pillars, the testimony of faith and the articles of belief.",
    icon: "🕌",
    questions: [
      mcq(
        "q1-1",
        "Upon how many pillars is Islam built, as the Prophet ﷺ described?",
        ["Three", "Five", "Seven", "Nine"],
        1,
        "The Prophet ﷺ said: 'Islam is built upon five: the testimony that there is no god but Allah and that Muhammad is the Messenger of Allah, the prayer, the zakah, the pilgrimage, and the fast of Ramadan.'",
        [
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "Hadith of the pillars of Islam, narrated by Ibn 'Umar.",
            "Kitab al-Iman. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q1-2",
        "Which verse commands the believers to know that there is no deity except Allah?",
        [
          "Surah Al-Baqarah (2): 255",
          "Surah Muhammad (47): 19",
          "Surah Al-Ikhlas (112): 1",
          "Surah Al-Hadid (57): 3",
        ],
        1,
        "Allah says: 'So know that there is no deity except Allah, and ask forgiveness for your sin.' The testimony of tawhid is the first pillar of Islam.",
        [q(47, 19), q(3, 18)],
      ),
      mcq(
        "q1-3",
        "In the hadith of Jibril, how many articles of faith are listed?",
        ["Four", "Five", "Six", "Ten"],
        2,
        "Belief in Allah, His angels, His books, His messengers, the Last Day, and belief in the divine decree — both its good and its difficult aspects.",
        [
          hadith(
            "Sahih Muslim",
            "The hadith of Jibril, narrated by 'Umar ibn al-Khattab.",
            "Kitab al-Iman. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q1-4",
        "According to an authentic hadith, which is the greatest verse in the Quran?",
        [
          "The last verse of Surah Al-Baqarah",
          "Ayat al-Kursi (Al-Baqarah 2:255)",
          "The first verse of Surah Al-Fatihah",
          "The verse of the Throne of Surah Al-Mu'minun",
        ],
        1,
        "The Prophet ﷺ told Ubayy ibn Ka'b that the greatest verse in the Book of Allah is Ayat al-Kursi. It is at the end of Surah Al-Baqarah, page 49 of the standard Madani Mushaf.",
        [
          q(2, 255),
          hadith(
            "Sahih Muslim",
            "The Prophet ﷺ said to Ubayy ibn Ka'b: 'The greatest verse in the Book of Allah is Ayat al-Kursi.'",
            "Kitab Salat al-Musafirin. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q1-5",
        "Which surah is called 'the seven oft-repeated' and is recited in every unit of prayer?",
        ["Al-Ikhlas", "Al-Fatihah", "Yasin", "Al-Kafirun"],
        1,
        "Allah says: 'And We have certainly given you seven of the mathani and the great Quran.' The Prophet ﷺ said that there is no prayer for the one who does not recite the Opening of the Book.",
        [
          q(15, 87),
          q(1, 1, 7),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "'There is no prayer for the one who does not recite the Opening of the Book.'",
            "Kitab as-Salah. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q1-6",
        "In which direction do Muslims face during prayer?",
        ["Towards Jerusalem", "Towards the east", "Towards the Ka'bah in Makkah", "Towards the rising sun"],
        2,
        "Allah says: 'So turn your face toward al-Masjid al-Haram.' The first qiblah of the Muslims was Jerusalem, and it was changed to the Ka'bah by revelation in Madinah.",
        [q(2, 144), q(2, 142, 143)],
      ),
      mcq(
        "q1-7",
        "Fasting the month of Ramadan was made obligatory in which verse?",
        [
          "Surah Al-Baqarah (2): 183",
          "Surah At-Tawbah (9): 60",
          "Surah Al-Ma'idah (5): 6",
          "Surah An-Nur (24): 30",
        ],
        0,
        "Allah says: 'O you who believe, fasting is prescribed for you as it was prescribed for those before you, that you may become righteous.' The verses of fasting are in Surah Al-Baqarah, pages 26–28 of the Madani Mushaf.",
        [q(2, 183), q(2, 184, 185)],
      ),
    ],
  },
  {
    id: "quiz-2",
    mode: "quiz",
    order: 2,
    title: "The Holy Quran",
    description: "Surahs, revelation, famous verses and the structure of the Book of Allah.",
    icon: "📖",
    questions: [
      mcq(
        "q2-1",
        "How many surahs are there in the Quran?",
        ["100", "110", "114", "116"],
        2,
        "The Quran contains 114 surahs and 6236 ayahs, beginning with Surah Al-Fatihah and ending with Surah An-Nas.",
        [q(1, 1), q(114, 1, 6)],
      ),
      mcq(
        "q2-2",
        "Which surah has the largest number of ayahs?",
        ["Aal-Imran", "Al-Baqarah", "An-Nisa", "Al-A'raf"],
        1,
        "Surah Al-Baqarah contains 286 ayahs and spans pages 2 to 49 of the standard Madani Mushaf. The Prophet ﷺ said that its last two verses were given to him from a treasure under the Throne.",
        [
          q(2, 286),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "The last two verses of Surah Al-Baqarah were given to the Prophet ﷺ from a treasure under the Throne.",
            "Kitab al-Iman / Kitab Fada'il al-Quran. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q2-3",
        "Which of these surahs has only three ayahs?",
        ["Al-Fatihah", "Al-Ikhlas", "Al-Kawthar", "Al-Falaq"],
        2,
        "Surah Al-Kawthar has three ayahs and is on page 602 of the standard Madani Mushaf. Surahs Al-Asr and An-Nasr also contain three ayahs each.",
        [q(108, 1, 3), q(103, 1, 3)],
      ),
      mcq(
        "q2-4",
        "Which was the first portion of the Quran to be revealed?",
        [
          "Surah Al-Fatihah",
          "The first five verses of Surah Al-Alaq",
          "Surah Al-Muddaththir",
          "Ayat al-Kursi",
        ],
        1,
        "The revelation began in the cave of Hira with the words: 'Read in the name of your Lord who created.' The first five verses of Surah Al-Alaq begin on page 604 of the Madani Mushaf.",
        [
          q(96, 1, 5),
          hadith(
            "Sahih al-Bukhari",
            "The narration of the beginning of revelation from 'A'ishah.",
            "Kitab Bad' al-Wahy. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q2-5",
        "In which surah is the story of the young men of the cave (Ashab al-Kahf) told?",
        ["Al-Hijr", "Al-Kahf", "Ta-Ha", "Sad"],
        1,
        "Allah says: 'Or have you thought that the companions of the cave and the inscription were of Our wonders?' Their story runs from Surah Al-Kahf ayah 9 to ayah 26, starting on page 296 of the Madani Mushaf.",
        [q(18, 9, 26)],
      ),
      mcq(
        "q2-6",
        "Which surah is named after a metal sent down by Allah?",
        ["Al-Hadid (Iron)", "Ad-Dukhan (Smoke)", "At-Tin (Fig)", "Al-Fil (Elephant)"],
        0,
        "Allah says: 'And We sent down iron, wherein is great might and benefits for the people.' The surah begins on page 537 of the Madani Mushaf.",
        [q(57, 25)],
      ),
      mcq(
        "q2-7",
        "Which surah does the Quran say is equal to one third of the Quran in reward?",
        ["Al-Fatihah", "Al-Ikhlas", "Yasin", "Al-Mulk"],
        1,
        "The Prophet ﷺ said: 'Is any of you unable to recite a third of the Quran in one night?' They said it was difficult, and he ﷺ replied that Surah Al-Ikhlas is equivalent to a third of the Quran.",
        [
          q(112, 1, 4),
          hadith(
            "Sahih al-Bukhari",
            "Surah Al-Ikhlas is equal to a third of the Quran.",
            "Kitab Fada'il al-Quran. Numbering differs between editions.",
          ),
        ],
      ),
    ],
  },
  {
    id: "quiz-3",
    mode: "quiz",
    order: 3,
    title: "Prophets of Allah",
    description: "The messengers mentioned in the Quran and their signs.",
    icon: "🌟",
    questions: [
      mcq(
        "q3-1",
        "Who was the first prophet and the first man?",
        ["Nuh", "Adam", "Idris", "Ibrahim"],
        1,
        "Allah created Adam with His own hands, taught him the names of all things, and commanded the angels to prostrate to him. From Adam all human beings descend.",
        [q(3, 59), q(38, 71, 72), q(4, 1)],
      ),
      mcq(
        "q3-2",
        "Which prophet built the ship under Allah's direction?",
        ["Hud", "Nuh", "Lut", "Yusuf"],
        1,
        "Allah told Nuh: 'Construct the ship under Our observation and Our inspiration.' The flood then destroyed his people after 950 years of calling them.",
        [q(11, 37), q(29, 14)],
      ),
      mcq(
        "q3-3",
        "Which prophet was thrown into a fire that Allah commanded to be cool?",
        ["Ibrahim", "Musa", "Zakariyya", "Isa"],
        0,
        "The answer of his people was: 'Kill him or burn him,' but Allah said: 'O fire, be cool and safe upon Ibrahim.'",
        [q(29, 24), q(21, 68, 69)],
      ),
      mcq(
        "q3-4",
        "Which prophet was swallowed by a great fish after leaving his people in anger?",
        ["Yahya", "Yunus", "Ayyub", "Ilyas"],
        1,
        "Yunus is called Dhul-Nun, the man of the fish. He called upon Allah in the darkness: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.' Allah saved him.",
        [q(37, 139, 144), q(21, 87, 88)],
      ),
      mcq(
        "q3-5",
        "Which prophet was afflicted with illness and loss and remained patient?",
        ["Ayyub", "Harun", "Dawud", "Yaqub"],
        0,
        "Ayyub called upon his Lord: 'Harm has touched me, and You are the Most Merciful of the merciful.' Allah removed the harm, restored his family and gave him mercy.",
        [q(21, 83, 84), q(38, 41, 44)],
      ),
      mcq(
        "q3-6",
        "Which prophet was given the Zabur (Psalms)?",
        ["Dawud", "Sulaiman", "Ibrahim", "Musa"],
        0,
        "The Quran says: 'And to Dawud We gave the Zabur.' Sulaiman inherited his kingdom and was given understanding of judgement.",
        [q(4, 163), q(17, 55)],
      ),
      mcq(
        "q3-7",
        "Which prophet spoke as a baby in the cradle?",
        ["Yahya", "Isa", "Yusuf", "Musa"],
        1,
        "Isa said: 'Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet.'",
        [q(19, 29, 33)],
      ),
    ],
  },
  {
    id: "quiz-4",
    mode: "quiz",
    order: 4,
    title: "The Seerah of the Prophet ﷺ",
    description: "Makkah, the revelation, the Hijrah and the victory.",
    icon: "🕋",
    questions: [
      mcq(
        "q4-1",
        "In which city was the Prophet ﷺ born?",
        ["Madinah", "Ta'if", "Makkah", "Jerusalem"],
        2,
        "He ﷺ was born in Makkah into the tribe of Quraysh around 570 CE. The Quran mentions the city as 'this secure town' and as the valley of Makkah without cultivation.",
        [q(95, 3), q(14, 37)],
      ),
      mcq(
        "q4-2",
        "In which cave did the first revelation take place?",
        ["Thawr", "Hira", "Al-Kahf", "Uhud"],
        1,
        "The Prophet ﷺ used to withdraw to the cave of Hira before prophethood, and the first five verses of Surah Al-Alaq were revealed to him there.",
        [
          q(96, 1, 5),
          hadith(
            "Sahih al-Bukhari",
            "The narration of the beginning of revelation from 'A'ishah.",
            "Kitab Bad' al-Wahy. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q4-3",
        "Allah gave the believers victory at which battle in the second year after the Hijrah?",
        ["Uhud", "Badr", "The Trench", "Hunayn"],
        1,
        "Allah says: 'And Allah had certainly given you victory at Badr while you were weak.' It is also called the Day of Distinction in the Quran.",
        [q(3, 123), q(8, 41)],
      ),
      mcq(
        "q4-4",
        "Which surah speaks of the great victory when people enter the religion of Allah in multitudes?",
        ["An-Nasr", "Al-Fath", "Al-Kafirun", "Al-Ma'un"],
        0,
        "Surah An-Nasr says: 'When the victory of Allah and the conquest comes, and you see the people entering into the religion of Allah in multitudes.' The Prophet ﷺ taught that it is recited in the tashahhud position.",
        [q(110, 1, 3), q(48, 1)],
      ),
      mcq(
        "q4-5",
        "What did Allah reveal to the Prophet ﷺ in the cave during the Hijrah to Madinah?",
        [
          "'Do not grieve; indeed Allah is with us'",
          "'Read in the name of your Lord'",
          "'Indeed, with hardship comes ease'",
          "'We have not sent you except as a mercy'",
        ],
        0,
        "The Prophet ﷺ and Abu Bakr hid in the cave of Thawr while the Quraysh searched for them, and Allah revealed: 'Do not grieve; indeed Allah is with us.'",
        [q(9, 40)],
      ),
      mcq(
        "q4-6",
        "How is the Prophet ﷺ described in Surah Al-Anbiya?",
        [
          "A mercy to the worlds",
          "A king of the Arabs",
          "The greatest of the reciters",
          "A master of the merchants",
        ],
        0,
        "Allah says: 'And We have not sent you except as a mercy to the worlds.'",
        [q(21, 107)],
      ),
      mcq(
        "q4-7",
        "Which verse states that Muhammad ﷺ is the final prophet?",
        [
          "Surah Al-Ahzab (33): 40",
          "Surah An-Nisa (4): 163",
          "Surah Al-Ma'idah (5): 3",
          "Surah At-Tawbah (9): 128",
        ],
        0,
        "Allah says: 'Muhammad is not the father of any of your men, but the Messenger of Allah and seal of the prophets.'",
        [q(33, 40), q(3, 144)],
      ),
    ],
  },
  {
    id: "quiz-5",
    mode: "quiz",
    order: 5,
    title: "Prayer and Purity",
    description: "Salah, wudu, tayammum and the day of Jumu'ah.",
    icon: "🧎",
    questions: [
      mcq(
        "q5-1",
        "How many obligatory prayers are there in a day and night?",
        ["Three", "Four", "Five", "Six"],
        2,
        "The five prayers were prescribed on the night journey of the Isra' and Mi'raj. The Quran also mentions prayer at set times: 'Establish prayer at the decline of the sun until the darkness of the night.'",
        [
          q(17, 78),
          q(30, 17, 18),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "The five prayers were prescribed on the night of the Isra'.",
            "Kitab as-Salah. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q5-2",
        "Which verse describes how to perform wudu (ablution)?",
        [
          "Surah Al-Ma'idah (5): 6",
          "Surah Al-Baqarah (2): 43",
          "Surah An-Nisa (4): 43",
          "Surah Al-Anfal (8): 41",
        ],
        0,
        "Allah says: 'O you who believe, when you rise to prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles.' The same verse allows tayammum with clean earth when water is unavailable or one is ill.",
        [q(5, 6)],
      ),
      mcq(
        "q5-3",
        "What is the command concerning the Friday prayer?",
        [
          "Hasten to the remembrance of Allah and leave trade",
          "Pray it only in Makkah",
          "Fast on that day instead of praying",
          "Recite Surah Al-Kahf before dawn only",
        ],
        0,
        "Allah says: 'O you who believe, when the call is made for prayer on the day of Jumu'ah, then hasten to the remembrance of Allah and leave trade.'",
        [q(62, 9, 10)],
      ),
      mcq(
        "q5-4",
        "What is the Islamic greeting exchanged between believers?",
        [
          "As-salamu alaykum",
          "Good morning",
          "Peace be upon the king",
          "Congratulations",
        ],
        0,
        "Allah says: 'And when those come to you who believe in Our verses, say: Peace be upon you.' The Prophet ﷺ commanded the spreading of peace among the believers.",
        [
          q(6, 54),
          hadith(
            "Sahih Muslim",
            "'You will not enter Paradise until you believe, and you will not believe until you love one another... spread peace among you.'",
            "Kitab al-Iman. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q5-5",
        "What is the direction of prayer called?",
        ["Mihrab", "Qiblah", "Minbar", "Talbiyah"],
        1,
        "The qiblah is the Ka'bah in Makkah. The Quran says: 'Wherever you are, turn your faces toward it.'",
        [q(2, 144), q(2, 150)],
      ),
      mcq(
        "q5-6",
        "What is the state of purification called when tayammum is used?",
        [
          "Purification with clean earth when water cannot be used",
          "Purification with rain water only",
          "Purification inside a mosque",
          "Purification with sand from Madinah only",
        ],
        0,
        "The Quran commands: 'If you are ill or on a journey or one of you comes from the place of relieving himself or you have contacted women and do not find water, then seek clean earth and wipe your faces and your forearms with it.'",
        [q(5, 6), q(4, 43)],
      ),
      mcq(
        "q5-7",
        "Which of these is described in the Quran as an act that the believers are commanded to do along with prayer?",
        ["Give zakah", "Trade in gold", "Travel to Yemen", "Build palaces"],
        0,
        "The pairing of 'establish prayer and give zakah' appears in many places in the Quran, for example: 'And establish prayer and give zakah and bow with those who bow.'",
        [q(2, 43), q(2, 110)],
      ),
    ],
  },
  {
    id: "quiz-6",
    mode: "quiz",
    order: 6,
    title: "Manners and Character",
    description: "The Quranic teaching on parents, speech, anger and honesty.",
    icon: "🌸",
    questions: [
      mcq(
        "q6-1",
        "What does Allah command concerning parents in Surah Al-Isra?",
        [
          "Do not say to them even 'uff' and do not repel them",
          "Obey them in everything",
          "Speak to them only once a year",
          "Give them money instead of kindness",
        ],
        0,
        "Allah says: 'Your Lord has decreed that you not worship except Him, and to parents, good treatment. Either of them or both of them reach old age with you, do not say to them 'uff' and do not repel them but speak to them a noble word.'",
        [q(17, 23, 24)],
      ),
      mcq(
        "q6-2",
        "In Surah Al-Hujurat, what is backbiting compared to?",
        [
          "Eating the flesh of your dead brother",
          "Drinking wine",
          "Burning a house",
          "Carrying a heavy stone",
        ],
        0,
        "Allah says: 'And do not backbite one another. Would one of you like to eat the flesh of his dead brother? You would detest it.'",
        [q(49, 12)],
      ),
      mcq(
        "q6-3",
        "Which quality does Allah say He loves in Surah Aal-Imran?",
        [
          "Those who restrain anger and who pardon people",
          "Those who gather much wealth",
          "Those who speak loudly",
          "Those who travel far",
        ],
        0,
        "Allah says: 'And who restrain anger and who pardon people — and Allah loves the doers of good.'",
        [q(3, 134)],
      ),
      mcq(
        "q6-4",
        "What does Surah Al-Asr say about mankind?",
        [
          "Mankind is in loss except those who believe, do good, and advise truth and patience",
          "Mankind is created for trade",
          "Mankind is divided into tribes that cannot mix",
          "Mankind is in a state of ease",
        ],
        0,
        "Allah says: 'By time, indeed, mankind is in loss, except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.'",
        [q(103, 1, 3)],
      ),
      mcq(
        "q6-5",
        "How does the Quran describe the way the servants of the Most Merciful walk on the earth?",
        ["Humbly", "Proudly", "Quickly", "Barefoot"],
        0,
        "Allah says: 'And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them, they say words of peace.'",
        [q(25, 63)],
      ),
      mcq(
        "q6-6",
        "Which groups are mentioned in Surah An-Nisa as deserving kindness along with parents?",
        [
          "Relatives, orphans, the needy, the neighbour and the companion",
          "Only the scholars",
          "Only the rulers",
          "Only the traders of Makkah",
        ],
        0,
        "Allah says: 'Worship Allah and associate nothing with Him, and to parents do good, and to relatives, orphans, the needy, the near neighbour, the neighbour farther away, the companion at your side, the traveller, and those whom your right hands possess.'",
        [q(4, 36)],
      ),
      mcq(
        "q6-7",
        "What is the teaching of the Prophet ﷺ about truthfulness?",
        [
          "Truthfulness leads to righteousness, and righteousness leads to Paradise",
          "Truthfulness is only for scholars",
          "A small lie is always permitted",
          "Truthfulness is only in prayer",
        ],
        0,
        "The Prophet ﷺ said: 'Truthfulness leads to righteousness, and righteousness leads to Paradise. A man keeps telling the truth until he becomes truthful. Lying leads to wickedness, and wickedness leads to the Fire.'",
        [
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "Hadith narrated by Ibn Mas'ud on truthfulness and lying.",
            "Kitab al-Adab / Kitab al-Birr. Numbering differs between editions.",
          ),
        ],
      ),
    ],
  },
  {
    id: "quiz-7",
    mode: "quiz",
    order: 7,
    title: "Islamic History",
    description: "The rightly guided caliphs and the preservation of the Quran.",
    icon: "🕰️",
    questions: [
      mcq(
        "q7-1",
        "Who became the leader of the Muslims immediately after the Prophet ﷺ passed away?",
        ["'Umar ibn al-Khattab", "Abu Bakr as-Siddiq", "'Uthman ibn 'Affan", "'Ali ibn Abi Talib"],
        1,
        "Abu Bakr was the closest companion of the Prophet ﷺ and his companion in the cave. He led the Muslims until his death two years later.",
        [q(9, 40)],
      ),
      mcq(
        "q7-2",
        "Which caliph ordered the collection of the Quran into a single written compilation?",
        ["Abu Bakr", "'Ali", "Mu'awiyah", "'Umar ibn 'Abdul-'Aziz"],
        0,
        "After the battle of Yamamah, in which many memorisers of the Quran were killed, Abu Bakr accepted the advice of 'Umar and entrusted Zayd ibn Thabit with collecting the Quran into one book. This is recorded in Sahih al-Bukhari.",
        [
          hadith(
            "Sahih al-Bukhari",
            "Zayd ibn Thabit narrated how Abu Bakr ordered the collection of the Quran after the battle of Yamamah.",
            "Kitab Fada'il al-Quran. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q7-3",
        "Which caliph distributed standard copies of the Quran to the provinces so that the recitation would be unified?",
        ["'Uthman ibn 'Affan", "Abu Bakr", "'Umar", "Harun ar-Rashid"],
        0,
        "After the Muslims of Syria and Iraq began reciting with different dialects, 'Uthman commissioned a standard copy from the compilation made in the time of Abu Bakr and sent one to each province. This event is reported in the hadith collections.",
        [
          hadith(
            "Sahih al-Bukhari",
            "Anas ibn Malik narrated that 'Uthman ordered Zayd ibn Thabit and others to copy the compilation into standard manuscripts and sent them to the provinces after Hudaybiyyah.",
            "Kitab Fada'il al-Quran. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "q7-4",
        "In which year after the Hijrah did the conquest of Makkah take place?",
        ["2 AH", "5 AH", "8 AH", "11 AH"],
        2,
        "Makkah was opened in 8 AH, after the treaty of Hudaybiyyah was broken. The Quran refers to the true promise of victory in Surah Al-Fath, which was revealed after Hudaybiyyah in 6 AH.",
        [q(48, 1, 3), q(110, 1, 3)],
      ),
      mcq(
        "q7-5",
        "Which battle is discussed in Surah Aal-Imran?",
        ["Badr", "Uhud", "The Trench", "Hunayn"],
        1,
        "Surah Aal-Imran addresses the setback at Uhud and its lessons, beginning: 'And [remember] when you set out from your family at morning to post the believers at their stations for the battle.'",
        [q(3, 121, 180), q(3, 152, 153)],
      ),
      mcq(
        "q7-6",
        "What does the Quran say about the Quran itself being preserved?",
        [
          "Allah has taken upon Himself the protection of the reminder",
          "It is preserved by the scholars alone",
          "It is preserved in one library",
          "It does not need preservation",
        ],
        0,
        "Allah says: 'Indeed, it is We who sent down the reminder and indeed, We will be its guardian.'",
        [q(15, 9)],
      ),
      mcq(
        "q7-7",
        "Which nation was destroyed by a wind that blew for seven nights and eight days?",
        ["Thamud", "'Aad", "The people of Lut", "The people of Nuh"],
        1,
        "The people of 'Aad, to whom Hud was sent, were destroyed by a violent wind; the Quran describes them as being swept away like trunks of hollow palm trees.",
        [q(69, 6, 8), q(41, 16)],
      ),
    ],
  },
  {
    id: "quiz-8",
    mode: "quiz",
    order: 8,
    title: "Ramadan, Zakah and Hajj",
    description: "The fasting month, the poor due and the pilgrimage to the House of Allah.",
    icon: "🌙",
    questions: [
      mcq(
        "q8-1",
        "What is Laylat al-Qadr better than, according to the Quran?",
        ["A thousand months", "A hundred years", "Ten years", "A lifetime"],
        0,
        "Allah says: 'The Night of Decree is better than a thousand months. The angels and the Spirit descend therein, by permission of their Lord, for every matter.'",
        [q(97, 1, 5)],
      ),
      mcq(
        "q8-2",
        "Which is the first House of worship appointed for mankind?",
        [
          "The mosque of Jerusalem",
          "The Ka'bah at Makkah",
          "The mosque of the Prophet ﷺ",
          "The mosque of Quba",
        ],
        1,
        "Allah says: 'Indeed, the first House set up for mankind was that at Bakkah — blessed and a guidance for the worlds.'",
        [q(3, 96, 97)],
      ),
      mcq(
        "q8-3",
        "The rites of sacrifice in Islam trace back to which prophet?",
        ["Ibrahim", "Musa", "Isa", "Nuh"],
        0,
        "Ibrahim was ransomed with a great sacrifice, and Allah says: 'And for every nation We have appointed a rite of sacrifice, that they may mention the name of Allah.'",
        [q(37, 107), q(22, 34)],
      ),
      mcq(
        "q8-4",
        "What is the command in Surah Al-Baqarah about Hajj and 'Umrah?",
        [
          "Complete the Hajj and 'Umrah for Allah",
          "Perform Hajj only in Makkah twice",
          "Perform 'Umrah only in Ramadan",
          "Hajj is only for the Arabs",
        ],
        0,
        "Allah says: 'And complete the Hajj and 'Umrah for Allah.' The following verses explain what to do if one is prevented along the way.",
        [q(2, 196, 197)],
      ),
      mcq(
        "q8-5",
        "What was the call that Ibrahim was commanded to make among the people?",
        [
          "Proclaim the pilgrimage",
          "Proclaim the fasting of Ramadan",
          "Proclaim the war against the idolaters",
          "Proclaim the building of palaces",
        ],
        0,
        "Allah says: 'And proclaim to the people the Hajj; they will come to you on foot and on every lean camel; they will come from every distant pass.'",
        [q(22, 27, 28)],
      ),
      mcq(
        "q8-6",
        "Which eight categories of people are the recipients of zakah, as listed in the Quran?",
        [
          "The poor, the needy, those employed to collect it, those whose hearts are to be reconciled, freeing captives, those in debt, in the cause of Allah, and the stranded traveller",
          "Only the poor and the imams",
          "Only relatives and scholars",
          "Only the ruler and the army",
        ],
        0,
        "The list appears in Surah At-Tawbah, verse 60, which is on page 200 of the standard Madani Mushaf.",
        [q(9, 60)],
      ),
      mcq(
        "q8-7",
        "What are the two hills between which Hajar ran, as confirmed in the Quran as symbols of Allah?",
        ["Safa and Marwah", "Uhud and Thawr", "Judi and Sinai", "'Arafah and Mina"],
        0,
        "Allah says: 'Indeed, as-Safa and al-Marwah are among the symbols of Allah. So whoever performs Hajj or 'Umrah — there is no blame upon him for walking between them.'",
        [q(2, 158)],
      ),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* TRUE OR FALSE — statement judgement levels                           */
/* ------------------------------------------------------------------ */

const trueFalse: Level[] = [
  {
    id: "tf-1",
    mode: "truefalse",
    order: 1,
    title: "Prophets and Their People",
    description: "Decide whether each statement about the prophets is true or false.",
    icon: "⚖️",
    questions: [
      tf(
        "t1-1",
        "Nuh called his people for 950 years before the flood.",
        true,
        "Allah says: 'And We certainly sent Nuh to his people, and he remained among them a thousand years minus fifty years, and the flood seized them while they were wrongdoers.'",
        [q(29, 14)],
      ),
      tf(
        "t1-2",
        "Ibrahim broke the idols and blamed the largest one of them.",
        true,
        "He struck them with his right hand, and when he was questioned he said: 'Rather, this — the largest of them — did it, so ask them if they can speak.'",
        [q(21, 58, 63)],
      ),
      tf(
        "t1-3",
        "The she-camel of Salih was allowed to drink on alternate days with the people of Thamud.",
        true,
        "Allah says that she would have her share of water and they their share, on alternating days, so they were tested with a clear sign.",
        [q(54, 28)],
      ),
      tf(
        "t1-4",
        "Yusuf's brothers sold him for a high price to a noble family.",
        false,
        "The Quran says he was sold for a low price, a few dirhams, because they were indifferent to him. Allah nonetheless made him a prophet and an authority in Egypt.",
        [q(12, 20)],
      ),
      tf(
        "t1-5",
        "Musa was raised in the palace of Pharaoh after being found in the river.",
        true,
        "The family of Pharaoh picked him up from the river, and Pharaoh's wife said: 'A comfort of the eye for me and for you.' Allah returned him to his mother so that she would not grieve.",
        [q(28, 8, 13)],
      ),
      tf(
        "t1-6",
        "Isa was crucified according to the Quran.",
        false,
        "The Quran states clearly that they did not kill him or crucify him, but it was made to appear so to them, and Allah raised him to Himself.",
        [q(4, 157, 158)],
      ),
      tf(
        "t1-7",
        "The prophet who was swallowed by the fish was Yunus.",
        true,
        "Yunus is called Dhul-Nun in the Quran. He called upon Allah from the darkness and Allah responded to him and saved him from the distress.",
        [q(21, 87, 88), q(37, 142, 144)],
      ),
      tf(
        "t1-8",
        "The Prophet Muhammad ﷺ is the father of several prophets mentioned in the Quran.",
        false,
        "Allah says: 'Muhammad is not the father of any of your men, but the Messenger of Allah and the seal of the prophets.'",
        [q(33, 40)],
      ),
    ],
  },
  {
    id: "tf-2",
    mode: "truefalse",
    order: 2,
    title: "The Book of Allah",
    description: "Statements about the revelation and the content of the Quran.",
    icon: "📕",
    questions: [
      tf(
        "t2-1",
        "The Quran was revealed to the Prophet ﷺ over a single night.",
        false,
        "The Quran was revealed in stages over approximately twenty-three years. Allah says: 'And it is a Quran which We have divided, that you may recite it to the people over a prolonged period. And We have sent it down progressively.'",
        [q(17, 106), q(25, 32)],
      ),
      tf(
        "t2-2",
        "The Quran confirms the earlier scriptures such as the Tawrah and the Injil.",
        true,
        "Allah says: 'And this Quran is not such as could be invented by other than Allah; but it is a confirmation of what was before it.'",
        [q(10, 37), q(5, 48)],
      ),
      tf(
        "t2-3",
        "Surah Al-Fatihah has seven ayahs.",
        true,
        "Al-Fatihah contains seven ayahs and is described in the Quran as 'seven of the mathani'. It is recited in every unit of prayer.",
        [q(1, 1, 7), q(15, 87)],
      ),
      tf(
        "t2-4",
        "There are 100 surahs in the Quran.",
        false,
        "The Quran contains 114 surahs, from Surah Al-Fatihah to Surah An-Nas, and 6236 ayahs in total.",
        [q(1, 1), q(114, 1, 6)],
      ),
      tf(
        "t2-5",
        "The Quran was revealed in the Arabic language.",
        true,
        "Allah says: 'Indeed, We have sent it down as an Arabic Quran, that you might understand.'",
        [q(12, 2), q(43, 3)],
      ),
      tf(
        "t2-6",
        "Surah Al-Kahf mentions the story of Dhul-Qarnayn.",
        true,
        "The surah contains three stories: the companions of the cave, the owner of the two gardens, and Dhul-Qarnayn, whose account runs from ayah 83 to ayah 98.",
        [q(18, 83, 98)],
      ),
      tf(
        "t2-7",
        "The Night of Decree is better than a thousand months.",
        true,
        "Allah says: 'The Night of Decree is better than a thousand months.' It is a night of peace until the emergence of dawn.",
        [q(97, 3, 5)],
      ),
      tf(
        "t2-8",
        "Allah has promised to guard the Quran from corruption.",
        true,
        "Allah says: 'Indeed, it is We who sent down the reminder, and indeed, We will be its guardian.'",
        [q(15, 9)],
      ),
    ],
  },
  {
    id: "tf-3",
    mode: "truefalse",
    order: 3,
    title: "Acts of Worship",
    description: "Rulings on prayer, fasting, zakah and Hajj.",
    icon: "🕌",
    questions: [
      tf(
        "t3-1",
        "Fasting is prescribed only for the Muslim nation of Muhammad ﷺ.",
        false,
        "Allah says fasting was also prescribed for the nations before the Muslims, so that they might become righteous. The form of that fasting is known only to Allah.",
        [q(2, 183)],
      ),
      tf(
        "t3-2",
        "Tayammum is allowed when water is not available or one is ill.",
        true,
        "The Quran commands seeking clean earth and wiping the face and forearms with it in those situations.",
        [q(5, 6), q(4, 43)],
      ),
      tf(
        "t3-3",
        "The qiblah was changed from Jerusalem to the Ka'bah in Makkah.",
        true,
        "Allah says: 'So turn your face toward al-Masjid al-Haram. And wherever you are, turn your faces toward it.' This was a great test for the believers.",
        [q(2, 144), q(2, 142, 143)],
      ),
      tf(
        "t3-4",
        "Zakah is an optional act of charity that a believer may choose to ignore.",
        false,
        "Zakah is one of the pillars of Islam and is commanded alongside prayer in many verses. Allah says: 'And establish prayer and give zakah.'",
        [q(2, 43), q(2, 110), q(9, 60)],
      ),
      tf(
        "t3-5",
        "Hajj is obligatory once in a lifetime for those who are able.",
        true,
        "Allah says: 'And due to Allah from the people is a pilgrimage to the House — for whoever is able to find a way.' The detail of 'once' comes from the Sunnah.",
        [
          q(3, 97),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "The Prophet ﷺ was asked whether Hajj is every year and he said: 'If I said yes, it would become obligatory,' then he said: 'One Hajj.'",
            "Kitab al-Hajj. Numbering differs between editions.",
          ),
        ],
      ),
      tf(
        "t3-6",
        "The Quran commands lowering the gaze and guarding chastity for both men and women.",
        true,
        "Surah An-Nur commands the believing men to lower their gaze and guard their private parts, and the same command is given to the believing women in the following verses.",
        [q(24, 30, 31)],
      ),
      tf(
        "t3-7",
        "The Friday prayer is described in the Quran as a time to leave trade and hasten to remembrance.",
        true,
        "Allah says: 'O you who believe, when the call is made for prayer on the day of Jumu'ah, then hasten to the remembrance of Allah and leave trade. That is better for you, if you only knew.'",
        [q(62, 9)],
      ),
      tf(
        "t3-8",
        "Muslims are commanded in the Quran to face the east for prayer.",
        false,
        "Muslims face the Ka'bah in Makkah, which is the qiblah appointed by Allah. The direction differs depending on where the worshipper is in the world.",
        [q(2, 144), q(2, 150)],
      ),
    ],
  },
  {
    id: "tf-4",
    mode: "truefalse",
    order: 4,
    title: "Beliefs and Doctrine",
    description: "Tawhid, the unseen, the angels and the Last Day.",
    icon: "🕊️",
    questions: [
      tf(
        "t4-1",
        "The Quran teaches that Allah has a son.",
        false,
        "Allah says: 'He neither begets nor is born, nor is there to Him any equivalent.' In Surah Maryam He says: 'It is not for Allah to take a son.'",
        [q(112, 3), q(19, 35)],
      ),
      tf(
        "t4-2",
        "Belief in the angels is part of Islamic belief.",
        true,
        "Belief in the angels is mentioned in Surah Al-Baqarah: 'Righteousness is not that you turn your faces toward the east or the west, but the righteous is one who believes in Allah, the Last Day, the angels, the Book, and the prophets.'",
        [q(2, 177)],
      ),
      tf(
        "t4-3",
        "The Quran states that the Prophet ﷺ was sent only to the Arabs.",
        false,
        "Allah says: 'And We have not sent you except comprehensively to mankind as a bringer of good tidings and a warner.'",
        [q(34, 28), q(21, 107)],
      ),
      tf(
        "t4-4",
        "Allah has knowledge of everything in the heavens and the earth.",
        true,
        "Allah says: 'And with Him are the keys of the unseen; none knows them except Him. And He knows what is on the land and in the sea.'",
        [q(6, 59), q(2, 255)],
      ),
      tf(
        "t4-5",
        "Every soul will taste death.",
        true,
        "Allah says: 'Every soul will taste death, and you will only be given your compensation on the Day of Resurrection.'",
        [q(3, 185), q(21, 35)],
      ),
      tf(
        "t4-6",
        "The Quran mentions the resurrection of the dead and the renewal of creation.",
        true,
        "Allah says: 'Say: He will give them life who produced them the first time; and He is, of all creation, Knowing.'",
        [q(36, 79), q(17, 99)],
      ),
      tf(
        "t4-7",
        "Intercession belongs only to Allah, and no one can intercede except by His permission.",
        true,
        "Allah says in Ayat al-Kursi: 'Who is it that can intercede with Him except by His permission?'",
        [q(2, 255)],
      ),
      tf(
        "t4-8",
        "Satan (Iblis) is described in the Quran as a fallen angel.",
        false,
        "The Quran describes Iblis as being of the jinn, who disobeyed the command of his Lord. He was not of the angels, who do not disobey Allah.",
        [q(18, 50)],
      ),
    ],
  },
  {
    id: "tf-5",
    mode: "truefalse",
    order: 5,
    title: "History and Preservation",
    description: "The early community, the revelation and the places of revelation.",
    icon: "📜",
    questions: [
      tf(
        "t5-1",
        "Madinah is the city where the first Islamic community was established after the Hijrah.",
        true,
        "After the migration from Makkah, the Muslims built the mosque of the Prophet ﷺ in Madinah and the Muhajirun were paired with the Ansar. The Quran praises those who followed them in good.",
        [q(59, 8, 9), q(9, 40)],
      ),
      tf(
        "t5-2",
        "The Quran was first written down in the era of 'Uthman and never before.",
        false,
        "The revelation was written down as it was revealed, on palm stalks, thin stones and other materials. Abu Bakr later ordered its collection into a single compilation, and 'Uthman then distributed standard copies to unify recitation.",
        [
          hadith(
            "Sahih al-Bukhari",
            "Zayd ibn Thabit narrated the collection of the Quran during the caliphate of Abu Bakr.",
            "Kitab Fada'il al-Quran. Numbering differs between editions.",
          ),
        ],
      ),
      tf(
        "t5-3",
        "The first verses revealed were from Surah Al-'Alaq.",
        true,
        "The revelation began with 'Read in the name of your Lord who created,' the first five verses of Surah Al-'Alaq.",
        [q(96, 1, 5)],
      ),
      tf(
        "t5-4",
        "Surah Al-Baqarah is a Makkan surah.",
        false,
        "Surah Al-Baqarah is a Madinan surah, revealed after the migration to Madinah, and it is the longest surah in the Quran.",
        [q(2, 1, 5)],
      ),
      tf(
        "t5-5",
        "The Quran mentions the People of the Ditch who persecuted believers.",
        true,
        "Surah Al-Buruj describes them: 'Cursed were the companions of the ditch, containing the fire with fuel, when they were seated over it and were themselves witnesses of what they were doing to the believers.'",
        [q(85, 4, 8)],
      ),
      tf(
        "t5-6",
        "The Quran commands the believers to obey Allah, the Messenger and those in authority among them.",
        true,
        "Allah says: 'O you who believe, obey Allah and obey the Messenger and those in authority among you. If you disagree over anything, refer it to Allah and the Messenger.'",
        [q(4, 59)],
      ),
      tf(
        "t5-7",
        "Badr was the first major battle in which Allah granted the believers victory.",
        true,
        "Allah says: 'And Allah had certainly given you victory at Badr while you were weak. And fear Allah that you may be grateful.'",
        [q(3, 123), q(8, 1, 10)],
      ),
      tf(
        "t5-8",
        "The Quran mentions the names of all of the prophets' companions.",
        false,
        "The Quran names a number of prophets and some companions, such as Abu Bakr being referred to as the second of the two in the cave, and Talut, and the disciples of Isa. It does not name all companions; those names come from the hadith and history literature.",
        [q(9, 40), q(2, 247), q(3, 52)],
      ),
    ],
  },
  {
    id: "tf-6",
    mode: "truefalse",
    order: 6,
    title: "Manners and Daily Life",
    description: "Speech, charity, neighbours and daily conduct.",
    icon: "🌿",
    questions: [
      tf(
        "t6-1",
        "The Quran commands believers to speak to people in the best manner.",
        true,
        "Allah says about the Prophet ﷺ: 'And tell My servants to say that which is best. Indeed, Satan induces disharmony between them.'",
        [q(17, 53)],
      ),
      tf(
        "t6-2",
        "A kind word and forgiveness are better than charity followed by injury.",
        true,
        "Allah says: 'A kind word and forgiveness are better than charity followed by injury.'",
        [q(2, 263)],
      ),
      tf(
        "t6-3",
        "The Quran permits cheating in trade if the loss is small.",
        false,
        "The Quran commands giving full measure and weighing with an even balance, and it warns: 'Woe to those who give less than due.'",
        [q(6, 152), q(83, 1, 3)],
      ),
      tf(
        "t6-4",
        "The Quran encourages spending on relatives, orphans and the needy in secret and openly.",
        true,
        "Allah says: 'They ask you what they should spend. Say: whatever good you spend is for parents, relatives, orphans, the needy, and the traveller — and whatever good you do, indeed Allah is Knowing of it.'",
        [q(2, 215), q(2, 274)],
      ),
      tf(
        "t6-5",
        "The Quran allows mockery of others as long as it is not in public.",
        false,
        "Allah says: 'O you who believe, let not a people ridicule another people; perhaps they may be better than them.' The same verse forbids women from mocking other women, and it forbids insulting names.",
        [q(49, 11)],
      ),
      tf(
        "t6-6",
        "Modesty is described as a branch of faith in authentic hadith.",
        true,
        "The Prophet ﷺ said: 'Modesty is a branch of faith.' The Quran likewise commands the believers to lower their gaze and guard their chastity.",
        [
          q(24, 30, 31),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "'Modesty is a branch of faith.'",
            "Kitab al-Iman. Numbering differs between editions.",
          ),
        ],
      ),
      tf(
        "t6-7",
        "The Quran teaches that seeking forgiveness is linked to strength in the earth.",
        true,
        "Allah says to the people of Hud: 'And ask forgiveness of your Lord and then repent to Him. He will send rain upon you in abundance and increase you in strength upon your strength.'",
        [q(11, 52), q(71, 10, 12)],
      ),
      tf(
        "t6-8",
        "Parents may be treated harshly when they are old if they are difficult.",
        false,
        "Allah says: 'Do not say to them 'uff' and do not repel them, but speak to them a noble word. And lower to them the wing of humility out of mercy.'",
        [q(17, 23, 24)],
      ),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* QURAN KNOWLEDGE — study cards then quiz                              */
/* ------------------------------------------------------------------ */

const quranKnowledge: Level[] = [
  {
    id: "qk-1",
    mode: "quran",
    order: 1,
    title: "The Opening of the Book",
    description: "Surah Al-Fatihah, its names and its place in prayer.",
    icon: "🕋",
    cards: [
      {
        title: "Surah Al-Fatihah (1) — The Opening",
        body: "Al-Fatihah is the first surah of the Quran and has seven ayahs. It is a Makkan surah and stands on page 1 of the standard Madani Mushaf. It contains the praise of Allah, the acknowledgement of the Day of Judgement, the request for guidance to the straight path, and the description of the path of those blessed and not of those who earned anger or went astray.",
        refs: [q(1, 1, 7)],
      },
      {
        title: "The seven oft-repeated",
        body: "Allah says in Surah Al-Hijr: 'And We have certainly given you seven of the mathani and the great Quran.' The scholars of tafsir explain that the seven mathani is Surah Al-Fatihah, because it is repeated in every unit of prayer.",
        refs: [q(15, 87)],
      },
      {
        title: "The answer of the servant",
        body: "After the Fatiha, the worshipper says 'Amin'. The Prophet ﷺ said that when the imam says 'not of those who earned anger nor of those who went astray', the worshippers should say 'Amin', because whoever's saying of it coincides with the angels' saying of it will be forgiven his previous sins.",
        refs: [
          q(1, 6, 7),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "When the imam recites 'nor of those who earned anger nor of those who went astray', say 'Amin'.",
            "Kitab as-Salah. Numbering differs between editions.",
          ),
        ],
      },
    ],
    questions: [
      mcq(
        "k1-1",
        "How many ayahs does Surah Al-Fatihah contain?",
        ["Five", "Six", "Seven", "Nine"],
        2,
        "Al-Fatihah has seven ayahs and is the first surah of the Quran, on page 1 of the standard Madani Mushaf.",
        [q(1, 1, 7)],
      ),
      mcq(
        "k1-2",
        "On which page of the standard Madani Mushaf does Surah Al-Fatihah begin?",
        ["Page 1", "Page 2", "Page 5", "Page 10"],
        0,
        "Surah Al-Fatihah begins on page 1, followed by the beginning of Surah Al-Baqarah on the same page.",
        [q(1, 1), q(2, 1, 5)],
      ),
      mcq(
        "k1-3",
        "Which verse of Al-Fatihah asks for guidance to the straight path?",
        [
          "Ayah 3",
          "Ayah 5",
          "Ayah 6",
          "Ayah 7",
        ],
        2,
        "Allah says: 'Guide us to the straight path' — ayah 6 of Surah Al-Fatihah. Ayah 7 then describes that path.",
        [q(1, 6, 7)],
      ),
      mcq(
        "k1-4",
        "Where is Al-Fatihah described as 'seven of the mathani'?",
        ["Surah Al-Hijr (15): 87", "Surah Yasin (36): 2", "Surah Al-Baqarah (2): 2", "Surah Al-Qamar (54): 17"],
        0,
        "Allah says: 'And We have certainly given you seven of the mathani and the great Quran.' The verse appears in Surah Al-Hijr.",
        [q(15, 87)],
      ),
      mcq(
        "k1-5",
        "Which two groups are mentioned in the final ayah of Al-Fatihah?",
        [
          "Those who earned anger and those who went astray",
          "The believers and the hypocrites",
          "The angels and the jinn",
          "The people of Makkah and Madinah",
        ],
        0,
        "Ayah 7 asks not to be of those who earned anger, nor of those who went astray.",
        [q(1, 7)],
      ),
      mcq(
        "k1-6",
        "What is Al-Fatihah called with reference to its use in prayer?",
        [
          "The Mother of the Book and the oft-repeated seven",
          "The longest surah",
          "The surah of the cave",
          "The surah of iron",
        ],
        0,
        "It is known as Umm al-Kitab and as-Sab' al-Mathani, and it is recited in every unit of every prayer.",
        [q(15, 87), q(43, 4)],
      ),
    ],
  },
  {
    id: "qk-2",
    mode: "quran",
    order: 2,
    title: "Ayat al-Kursi and the Greatest Verse",
    description: "The greatest verse of the Quran and where it appears.",
    icon: "✨",
    cards: [
      {
        title: "Ayat al-Kursi — Surah Al-Baqarah (2): 255",
        body: "Allah says: 'Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass nothing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.'",
        refs: [q(2, 255)],
      },
      {
        title: "Where it is found in the Mushaf",
        body: "Ayat al-Kursi is the 255th ayah of Surah Al-Baqarah. It appears on page 49 of the standard Madani Mushaf, near the end of the surah, whose final ayah is 286.",
        refs: [q(2, 255), q(2, 286)],
      },
      {
        title: "Its virtue",
        body: "The Prophet ﷺ said that the greatest verse in the Book of Allah is Ayat al-Kursi, in answer to Ubayy ibn Ka'b. In another authentic narration, whoever recites it after every prescribed prayer will have nothing preventing him from entering Paradise except death.",
        refs: [
          q(2, 255),
          hadith(
            "Sahih Muslim",
            "The Prophet ﷺ said: 'The greatest verse in the Book of Allah is Ayat al-Kursi.'",
            "Kitab Salat al-Musafirin. Numbering differs between editions.",
          ),
        ],
      },
    ],
    questions: [
      mcq(
        "k2-1",
        "In which surah and at which ayah is Ayat al-Kursi found?",
        [
          "Al-Baqarah (2): 255",
          "Al-Baqarah (2): 286",
          "Aal-Imran (3): 190",
          "An-Nur (24): 35",
        ],
        0,
        "Ayat al-Kursi is ayah 255 of Surah Al-Baqarah, and it is the greatest verse of the Quran according to authentic hadith.",
        [q(2, 255)],
      ),
      mcq(
        "k2-2",
        "On which page of the standard Madani Mushaf is Ayat al-Kursi?",
        ["Page 6", "Page 26", "Page 49", "Page 60"],
        2,
        "It falls on page 49 of the Madani Mushaf, close to the end of Surah Al-Baqarah.",
        [q(2, 255)],
      ),
      mcq(
        "k2-3",
        "Which attribute of Allah is described as extending over the heavens and the earth?",
        ["The Kursi", "The Throne ('Arsh)", "The Pen", "The Tablet"],
        0,
        "The verse says: 'His Kursi extends over the heavens and the earth.' The 'Arsh is distinct and is described in other verses as the greatest of creation.",
        [q(2, 255)],
      ),
      mcq(
        "k2-4",
        "What does Ayat al-Kursi say never overtakes Allah?",
        ["Drowsiness and sleep", "Hunger and thirst", "Anger and regret", "Fatigue of reckoning"],
        0,
        "Allah says: 'Neither drowsiness overtakes Him nor sleep,' while the preservation of the heavens and the earth does not tire Him.",
        [q(2, 255)],
      ),
      mcq(
        "k2-5",
        "Which verse describes light and the glass like a brilliant star?",
        [
          "Surah An-Nur (24): 35",
          "Surah Al-Mulk (67): 1",
          "Surah Al-Fajr (89): 1",
          "Surah At-Tur (52): 1",
        ],
        0,
        "Surah An-Nur, ayah 35, is called the Verse of Light and begins on page 349 of the Madani Mushaf.",
        [q(24, 35)],
      ),
      mcq(
        "k2-6",
        "Who is described in the Quran as 'the second of two' in the cave?",
        ["Abu Bakr as-Siddiq", "'Umar", "'Uthman", "'Ali"],
        0,
        "Allah says: 'When the two were in the cave and he said to his companion: Do not grieve; indeed Allah is with us.'",
        [q(9, 40)],
      ),
    ],
  },
  {
    id: "qk-3",
    mode: "quran",
    order: 3,
    title: "Surahs Named After Prophets",
    description: "Learn which surahs carry the names of prophets.",
    icon: "🌀",
    cards: [
      {
        title: "Surahs named after prophets",
        body: "Surah 3 Aal-Imran, Surah 10 Yunus, Surah 11 Hud, Surah 12 Yusuf, Surah 14 Ibrahim, Surah 19 Maryam, Surah 47 Muhammad, and Surah 71 Nuh. Maryam is the only woman after whom a surah is named.",
        refs: [q(3, 1), q(10, 1), q(11, 1), q(12, 1), q(14, 1), q(19, 1), q(47, 1), q(71, 1)],
      },
      {
        title: "Yunus (10)",
        body: "Surah Yunus is a Makkan surah named after the prophet of the fish, although his story appears only briefly in it. His account is detailed in Surah As-Saffat (37) and Surah Al-Anbiya (21).",
        refs: [q(10, 98), q(37, 139, 148), q(21, 87, 88)],
      },
      {
        title: "Maryam (19)",
        body: "Surah Maryam begins on page 305 of the standard Madani Mushaf. It contains the accounts of Zakariyya, Yahya, Maryam and Isa, and Ibrahim, and it is recited for its beautiful rhythm and its proofs of the oneness of Allah.",
        refs: [q(19, 1, 15), q(19, 16, 36)],
      },
    ],
    questions: [
      mcq(
        "k3-1",
        "Which of these surahs is named after a prophet?",
        ["Yunus", "Al-Fil", "Quraysh", "Al-Ma'un"],
        0,
        "Surah 10 is named Surah Yunus, after the prophet who was swallowed by the fish.",
        [q(10, 1)],
      ),
      mcq(
        "k3-2",
        "After which woman is a surah named?",
        ["Maryam", "Hajar", "Khadijah", "'A'ishah"],
        0,
        "Surah 19 is named Surah Maryam, and she is the only woman named in the Quran.",
        [q(19, 1), q(19, 16, 21)],
      ),
      mcq(
        "k3-3",
        "On which page does Surah Yusuf begin?",
        ["Page 111", "Page 204", "Page 235", "Page 260"],
        2,
        "Surah Yusuf begins on page 235 of the standard Madani Mushaf and ends on page 248.",
        [q(12, 1), q(12, 111)],
      ),
      mcq(
        "k3-4",
        "Which surah is named after the Prophet ﷺ?",
        ["Al-Fath", "Muhammad", "Al-Ahzab", "An-Nur"],
        1,
        "Surah 47 is named Surah Muhammad. It is a Madinan surah beginning on page 507 of the Madani Mushaf.",
        [q(47, 1)],
      ),
      mcq(
        "k3-5",
        "Which of these is NOT a surah named after a prophet?",
        ["Hud", "Ibrahim", "Nuh", "Al-Kahf"],
        3,
        "Surah Al-Kahf (18) is named after the cave of the young believers, not after a prophet.",
        [q(18, 1, 10), q(11, 1), q(14, 1), q(71, 1)],
      ),
      mcq(
        "k3-6",
        "Surah Aal-Imran is named after the family of which prophet?",
        ["Ibrahim", "Imran, the family of Maryam", "Yaqub", "Musa"],
        1,
        "Surah 3 is called Aal-Imran, referring to the family of Imran, the family of Maryam. In Surah Al-Ma'idah the Quran says that Allah chose the family of Imran above the worlds.",
        [q(3, 33, 34), q(5, 12)],
      ),
    ],
  },
  {
    id: "qk-4",
    mode: "quran",
    order: 4,
    title: "Makkan and Madinan Revelation",
    description: "The two phases of revelation and how they are identified.",
    icon: "🕋",
    cards: [
      {
        title: "Makkan surahs",
        body: "Makkan revelation came before the Hijrah. It focuses on tawhid, the resurrection, the stories of the prophets and the fate of the nations. Its surahs are often shorter and their rhythm is striking, such as Surah Al-Ikhlas and Surah Al-Qari'ah.",
        refs: [q(112, 1, 4), q(101, 1, 11), q(69, 1, 8)],
      },
      {
        title: "Madinan surahs",
        body: "Madinan revelation came after the Hijrah and deals with legislation, the community, Jihad, family law, contracts and inheritance. Surah Al-Baqarah, An-Nisa, Al-Ma'idah and At-Tawbah are Madinan.",
        refs: [q(2, 1, 5), q(4, 1, 14), q(9, 60), q(5, 3)],
      },
      {
        title: "How it is known",
        body: "The classification of a surah as Makkan or Madinan is a scholarly discipline transmitted with the tafsir tradition. It is not written in the text of the Quran itself, so it is treated as knowledge of the scholars rather than revelation.",
        refs: [q(2, 286)],
      },
    ],
    questions: [
      mcq(
        "k4-1",
        "Which of these is a Madinan surah?",
        ["Al-Baqarah", "Al-Ikhlas", "Al-Fil", "An-Naba"],
        0,
        "Surah Al-Baqarah is Madinan and is the longest surah in the Quran, with 286 ayahs, from page 2 to page 49 of the Madani Mushaf.",
        [q(2, 1, 5), q(2, 286)],
      ),
      mcq(
        "k4-2",
        "What is the main theme of the Makkan surahs?",
        [
          "Tawhid, resurrection and the stories of the prophets",
          "Inheritance law",
          "Trade contracts",
          "The rules of the mosque",
        ],
        0,
        "The Makkan phase concentrated on belief in Allah alone, the Day of Judgement and the warning of the earlier nations.",
        [q(112, 1, 4), q(99, 1, 8)],
      ),
      mcq(
        "k4-3",
        "On which page does Surah At-Tawbah (9) begin?",
        ["Page 148", "Page 170", "Page 187", "Page 200"],
        2,
        "Surah At-Tawbah begins on page 187 of the standard Madani Mushaf. It is the only surah that does not begin with the basmalah.",
        [q(9, 1)],
      ),
      mcq(
        "k4-4",
        "Which juz begins at Surah Al-Mulk (67)?",
        ["Juz 25", "Juz 27", "Juz 29", "Juz 30"],
        2,
        "Juz 29 begins with Surah Al-Mulk, which starts on page 562 of the standard Madani Mushaf and continues to Surah Al-Mursalat.",
        [q(67, 1, 2)],
      ),
      mcq(
        "k4-5",
        "How many juz (parts) is the Quran divided into for recitation over a month?",
        ["20", "30", "40", "60"],
        1,
        "The standard Madani Mushaf of 604 pages is divided into 30 ajza' of roughly twenty pages each, and further into ahzab and quarters.",
        [q(1, 1), q(2, 1)],
      ),
      mcq(
        "k4-6",
        "Which is the longest surah of the Quran?",
        ["Aal-Imran", "Al-Baqarah", "An-Nisa", "Al-A'raf"],
        1,
        "Surah Al-Baqarah has 286 ayahs, more than any other surah. It is followed in length by Aal-Imran with 200 ayahs.",
        [q(2, 286), q(3, 1)],
      ),
    ],
  },
  {
    id: "qk-5",
    mode: "quran",
    order: 5,
    title: "Famous Verses and Their Places",
    description: "Well-known verses and where to find them in the Mushaf.",
    icon: "🔎",
    cards: [
      {
        title: "The Verse of the Throne of Surah Al-A'raf",
        body: "A well-known passage describing the Kursi is also found in Surah Al-A'raf, ayah 54, which is on page 159 of the Madani Mushaf: 'Indeed, your Lord is Allah, who created the heavens and the earth in six days and then established Himself above the Throne.'",
        refs: [q(7, 54)],
      },
      {
        title: "The Verse of the Light",
        body: "The Verse of Light is Surah An-Nur, ayah 35, on page 349 of the Madani Mushaf. It describes the light of Allah with the parable of a niche, a lamp, a glass and a blessed olive tree.",
        refs: [q(24, 35)],
      },
      {
        title: "The Verse of the Debt",
        body: "The longest ayah in the Quran is the verse of the debt, Surah Al-Baqarah, ayah 282, on page 49 of the Madani Mushaf. It sets out the writing of debts and the witnessing of contracts in detail.",
        refs: [q(2, 282)],
      },
    ],
    questions: [
      mcq(
        "k5-1",
        "Where is the Verse of the Light found?",
        [
          "Surah An-Nur (24): 35",
          "Surah Al-Ma'idah (5): 3",
          "Surah Al-Hadid (57): 25",
          "Surah At-Tur (52): 1",
        ],
        0,
        "The Verse of Light is ayah 35 of Surah An-Nur, on page 349 of the standard Madani Mushaf.",
        [q(24, 35)],
      ),
      mcq(
        "k5-2",
        "Which is the longest ayah in the Quran?",
        [
          "The verse of the debt (2:282)",
          "Ayat al-Kursi (2:255)",
          "The verse of inheritance (4:11)",
          "The verse of light (24:35)",
        ],
        0,
        "The verse of the debt in Surah Al-Baqarah, ayah 282, is the longest ayah in the Quran.",
        [q(2, 282)],
      ),
      mcq(
        "k5-3",
        "Which verse says that Allah created the heavens and the earth in six days?",
        [
          "Surah Al-A'raf (7): 54",
          "Surah Al-Anfal (8): 41",
          "Surah An-Naml (27): 20",
          "Surah Al-Jumu'ah (62): 9",
        ],
        0,
        "Allah says: 'Indeed, your Lord is Allah, who created the heavens and the earth in six days and then established Himself above the Throne.'",
        [q(7, 54), q(10, 3)],
      ),
      mcq(
        "k5-4",
        "Which verse commands justice and good conduct even with those we dislike?",
        [
          "Surah An-Nisa (4): 58",
          "Surah Al-Ma'idah (5): 8",
          "Surah Al-An'am (6): 152",
          "Surah An-Nahl (16): 90",
        ],
        3,
        "Surah An-Nahl, ayah 90 commands justice and the doing of good; while Surah Al-Ma'idah, ayah 8 specifically commands being just even against one's own desire. Surah An-Nahl 16:90 is the verse that commands justice in the clearest general terms.",
        [q(16, 90), q(5, 8)],
      ),
      mcq(
        "k5-5",
        "Which verse is known as the greatest command of the Quran regarding the oneness of worship?",
        [
          "Surah Al-Isra (17): 23",
          "Surah Al-Baqarah (2): 21",
          "Surah Ta-Ha (20): 14",
          "Surah Al-Ikhlas (112): 1",
        ],
        1,
        "Allah says: 'O mankind, worship your Lord, who created you and those before you, that you may become righteous.' Every command of worship in the Quran is built upon tawhid.",
        [q(2, 21, 22), q(17, 23)],
      ),
      mcq(
        "k5-6",
        "Which verse of Surah Al-Ma'idah declares the completion of the religion?",
        [
          "Ayah 3",
          "Ayah 6",
          "Ayah 32",
          "Ayah 90",
        ],
        0,
        "Allah says: 'This day I have perfected for you your religion and completed My favour upon you and have approved for you Islam as your religion.'",
        [q(5, 3)],
      ),
    ],
  },
  {
    id: "qk-6",
    mode: "quran",
    order: 6,
    title: "Reading the Mushaf with Respect",
    description: "Etiquette of recitation and the virtues of certain surahs.",
    icon: "📿",
    cards: [
      {
        title: "Recitation with reflection",
        body: "Allah says: 'A blessed Book We have sent down to you, that they may reflect upon its verses and that those of understanding would be reminded.' Recitation is not merely the movement of the tongue but reflection on the meaning.",
        refs: [q(38, 29), q(47, 24)],
      },
      {
        title: "Reciting slowly and beautifully",
        body: "Allah says: 'And recite the Quran with measured recitation.' The Prophet ﷺ said that the one who is skilled in the Quran is with the noble and righteous scribes, and the one who recites it with difficulty, stammering, receives two rewards.",
        refs: [
          q(73, 4),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "The skilled reciter is with the noble scribes, and the one who struggles receives two rewards.",
            "Kitab Fada'il al-Quran. Numbering differs between editions.",
          ),
        ],
      },
      {
        title: "Virtues of specific recitation",
        body: "Surah Al-Fatihah is recited in prayer, Ayat al-Kursi after prayer, Surah Al-Kahf on Fridays, Surah Al-Ikhlas is equivalent to a third of the Quran, and Surahs Al-Falaq and An-Nas are recited for protection. The Prophet ﷺ also taught reciting the last two ayahs of Surah Al-Baqarah.",
        refs: [q(2, 285, 286), q(18, 1, 10), q(112, 1, 4), q(113, 1, 5), q(114, 1, 6)],
      },
    ],
    questions: [
      mcq(
        "k6-1",
        "What does the Quran command about the manner of recitation?",
        [
          "To recite with measured recitation",
          "To recite as quickly as possible",
          "To recite only in the mosque",
          "To recite only after midnight",
        ],
        0,
        "Allah says in Surah Al-Muzzammil: 'And recite the Quran with measured recitation.'",
        [q(73, 4)],
      ),
      mcq(
        "k6-2",
        "Which two surahs are known as Al-Mu'awwidhatayn?",
        ["Al-Falaq and An-Nas", "Al-Ikhlas and Al-Kafirun", "Al-Fatihah and Al-Baqarah", "Yasin and Al-Mulk"],
        0,
        "Al-Falaq (113) and An-Nas (114) are the two surahs of seeking refuge, and the Prophet ﷺ used to seek protection with them.",
        [q(113, 1, 5), q(114, 1, 6)],
      ),
      mcq(
        "k6-3",
        "What is said about the last two ayahs of Surah Al-Baqarah in authentic hadith?",
        [
          "They were given to the Prophet ﷺ from a treasure under the Throne",
          "They were the first to be revealed",
          "They are only recited in Ramadan",
          "They are only for the people of Madinah",
        ],
        0,
        "The Prophet ﷺ said that the last two verses of Surah Al-Baqarah were given to him from a treasure under the Throne, and whoever recites them at night will be sufficed.",
        [
          q(2, 285, 286),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "The last two verses of Surah Al-Baqarah were given from a treasure under the Throne.",
            "Kitab Fada'il al-Quran. Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "k6-4",
        "Which verse calls the Quran a blessed Book sent down for reflection?",
        [
          "Surah Sad (38): 29",
          "Surah Maryam (19): 1",
          "Surah Al-Ankabut (29): 2",
          "Surah Ar-Rahman (55): 1",
        ],
        0,
        "Allah says: 'This is a Book We have sent down to you, blessed, that they may reflect upon its verses.'",
        [q(38, 29)],
      ),
      mcq(
        "k6-5",
        "Which surah is recommended to be recited on Friday?",
        ["Al-Kahf", "Al-Mulk", "Al-Waqi'ah", "Ad-Dukhan"],
        0,
        "The recommendation of reciting Surah Al-Kahf on Friday is reported in authentic hadith collections; the Quran itself describes the surah's stories.",
        [
          q(18, 1, 10),
          hadith(
            "Sahih Muslim / Sunan an-Nasa'i & al-Hakim",
            "Whoever recites Surah Al-Kahf on Friday will have light between the two Fridays.",
            "Numbering differs between editions.",
          ),
        ],
      ),
      mcq(
        "k6-6",
        "What does the Quran say about those who are given the Book and then recite it as it should be recited?",
        [
          "They are the ones who truly believe in it",
          "They are the ones who will be wealthy",
          "They are the scholars of Arabic only",
          "They are only the companions of the Prophet ﷺ",
        ],
        0,
        "Allah says: 'Those to whom We have given the Book and who recite it with true recitation — those believe in it.'",
        [q(2, 121)],
      ),
    ],
  },
];

export const levels: Level[] = [...islamicQuiz, ...trueFalse, ...quranKnowledge];

/** Guards the quality requirement: every MCQ must have exactly four options. */
for (const level of levels) {
  for (const question of level.questions) {
    if (question.type === "mcq" && question.options.length !== 4) {
      throw new Error(
        `${level.id} / ${question.id} must have exactly four options (found ${question.options.length}).`,
      );
    }
    if (question.answer < 0 || question.answer >= question.options.length) {
      throw new Error(`${level.id} / ${question.id} has an invalid answer index.`);
    }
  }
}

export function getLevels(mode: Level["mode"]): Level[] {
  return levels.filter((l) => l.mode === mode).sort((a, b) => a.order - b.order);
}

export type ModeId = Level["mode"] | "stories";

export const modeMeta: Record<
  ModeId,
  { title: string; tagline: string; icon: string }
> = {
  quiz: {
    title: "Islamic Quiz",
    tagline: "Multiple choice questions with Quran references",
    icon: "🎓",
  },
  truefalse: {
    title: "True or False",
    tagline: "Judge Islamic statements correctly",
    icon: "⚖️",
  },
  quran: {
    title: "Quran Knowledge",
    tagline: "Learn Quranic references and information",
    icon: "📖",
  },
  stories: {
    title: "Prophets Stories",
    tagline: "Authentic stories with chapter quizzes",
    icon: "🕋",
  },
};
