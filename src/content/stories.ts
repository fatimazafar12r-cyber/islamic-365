import { q, hadith, seerah, type SourceRef } from "./quran";

export type StoryChapter = {
  title: string;
  body: string[];
  refs: SourceRef[];
};

export type StoryQuestion = {
  question: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
  refs?: SourceRef[];
};

export type Story = {
  id: string;
  prophet: string;
  arabicName: string;
  honorific: string;
  title: string;
  subtitle: string;
  era: string;
  mentions: string;
  mentionsNote: string;
  chapters: StoryChapter[];
  quiz: StoryQuestion[];
};

const peace = "عليه السلام";

export const stories: Story[] = [
  {
    id: "adam",
    prophet: "Adam",
    arabicName: "آدم",
    honorific: peace,
    title: "The First Man",
    subtitle: "The creation of Adam, the test in Paradise, and the first repentance",
    era: "Beginning of humanity",
    mentions: "The story of Adam is told in Surah Al-Baqarah, Al-A’raf, Ta-Ha, Al-Hijr and Sad.",
    mentionsNote:
      "Adam is mentioned by name in the Quran (for example in Surah Al-Baqarah and Surah Aal-Imran).",
    chapters: [
      {
        title: "Chapter 1 — Allah announces a khalifah on earth",
        body: [
          "Before Adam existed, Allah told the angels that He would place a khalifah (a steward, a successor) on the earth. The angels asked how a creature would live on it who would spread corruption and shed blood, while they glorified Allah and praised Him. Allah answered that He knows what they do not know.",
          "Allah then taught Adam the names of all things and asked the angels to name them. They replied that they only knew what Allah had taught them, and that Allah's knowledge is complete. Allah told Adam to inform the angels of the names, and Adam did so. This proved that Allah had honoured human beings with knowledge.",
          "Allah commanded the angels to prostrate before Adam as a mark of honour for Allah's creation. Every angel prostrated, except Iblis. He refused out of arrogance and pride, claiming that he was better than Adam because he was created from fire while Adam was created from clay. This refusal turned him into the first disbeliever and the open enemy of humanity.",
        ],
        refs: [
          q(2, 30, 39),
          q(15, 28, 35),
          q(38, 71, 85),
          q(7, 11, 12),
          q(18, 50),
        ],
      },
      {
        title: "Chapter 2 — The test in Paradise",
        body: [
          "Allah placed Adam and his wife in the garden and told them to eat freely from wherever they wished, but not to approach one particular tree, or they would become of the wrongdoers. Shaytan whispered to them, swearing that he was a sincere adviser. He told them that the tree would give them eternal life and a kingdom that never fades.",
          "Shaytan tempted them with the promise of something better, and they ate from the tree. Their private parts became apparent to them, and they began to cover themselves with leaves from the garden. Adam disobeyed his Lord and went astray. He did not blame Shaytan for his own choice; he turned back to Allah in humility.",
          "Allah taught Adam words of repentance. Adam and his wife said: 'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy on us, we will surely be among the losers.' Their Lord chose them, turned to them in forgiveness, and guided them. Iblis, on the other hand, refused to repent and was humiliated and expelled.",
        ],
        refs: [
          q(2, 35, 37),
          q(7, 19, 23),
          q(20, 115, 122),
          q(7, 172),
        ],
      },
      {
        title: "Chapter 3 — Descending to the earth with guidance",
        body: [
          "Allah said to them: 'Descend, being enemies to one another. And on the earth you will have a place of settlement and provision for a time.' He also promised guidance: 'If there comes to you guidance from Me, then whoever follows My guidance will neither go astray nor suffer.'",
          "Adam descended to the earth as the first prophet of humanity, and from him all human beings descend. Allah says: 'O mankind, fear your Lord, who created you from one soul and created from it its mate, and dispersed from them many men and women.'",
          "This chapter closes with a warning that is repeated for every generation: do not let Shaytan make you slip as he removed your parents from the garden and stripped them of their covering. Allah does not command immorality, and those who follow the guidance instead of Shaytan are the successful ones.",
        ],
        refs: [q(2, 38, 39), q(7, 24, 25), q(20, 123, 124), q(4, 1), q(7, 26, 27)],
      },
      {
        title: "Chapter 4 — The first lesson and the first murder",
        body: [
          "From Adam's children came the first human tragedy, which the Quran relates as a warning. Each of the two sons of Adam offered a sacrifice; it was accepted from one and not from the other. The rejected one threatened to kill his brother, and the brother answered that Allah accepts only from the righteous, and that he would not raise his hand to kill him.",
          "His lower self convinced him to kill his brother, so he killed him and became one of the losers. Then Allah sent a crow scratching the ground to show him how to bury his brother's body, and he said: 'Woe to me! Have I failed to be like this crow and hide the body of my brother?' The Quran then decrees that whoever kills a soul unjustly, it is as if he has killed all of mankind, and whoever saves a life, it is as if he has saved all of mankind.",
          "The story of Adam therefore ends with two clear teachings: Shaytan is a persistent enemy, and envy destroys the one who carries it.",
        ],
        refs: [q(5, 27, 32), q(2, 36), q(36, 60)],
      },
    ],
    quiz: [
      {
        question: "From what did Allah create Adam?",
        options: ["Fire", "Clay", "Light", "Water"],
        answer: 1,
        explanation:
          "The Quran states that Adam was created from sounding clay, and that this was the reason Iblis gave for refusing to prostrate — a reason Allah rejected as arrogance.",
        refs: [q(15, 26, 29), q(38, 75, 76)],
      },
      {
        question: "Why did Iblis refuse to prostrate to Adam?",
        options: [
          "He was commanded not to",
          "He said he was better because he was created from fire",
          "He was asleep",
          "He did not hear the command",
        ],
        answer: 1,
        explanation:
          "Iblis argued: 'I am better than him; You created me from fire and created him from clay.' Arrogance, not ignorance, caused his refusal, and Allah expelled him.",
        refs: [q(7, 12), q(38, 76)],
      },
      {
        question: "What did Allah teach Adam that proved his honour to the angels?",
        options: [
          "The names of all things",
          "The art of writing",
          "The languages of the jinn",
          "The number of the stars",
        ],
        answer: 0,
        explanation:
          "Allah taught Adam the names of all things, then asked the angels to name them. They said: 'Exalted are You; we have no knowledge except what You have taught us.'",
        refs: [q(2, 31, 33)],
      },
      {
        question: "Which words did Allah teach Adam after the slip?",
        options: [
          "The words of the call to prayer",
      "Words of repentance",
          "The names of the angels",
          "The alphabet",
        ],
        answer: 1,
        explanation:
          "Allah received the repentance of Adam with words that He taught him. In Surah Al-A'raf Adam and his wife pray: 'Our Lord, we have wronged ourselves...'",
        refs: [q(2, 37), q(7, 23)],
      },
      {
        question: "What promise did Allah attach to guidance when Adam descended?",
        options: [
          "Whoever follows His guidance will neither go astray nor suffer",
          "Whoever follows His guidance will never die",
          "Whoever follows His guidance will become an angel",
          "Whoever follows His guidance will be wealthy",
        ],
        answer: 0,
        explanation:
          "Allah said: 'And if there comes to you guidance from Me, then whoever follows My guidance will neither go astray nor suffer.'",
        refs: [q(20, 123)],
      },
    ],
  },
  {
    id: "nuh",
    prophet: "Nuh",
    arabicName: "نُوح",
    honorific: peace,
    title: "The Great Flood",
    subtitle: "Nine hundred and fifty years of calling, the ship, and the water",
    era: "Ancient people, before Ibrahim",
    mentions: "Surah 71 is named Surah Nuh, and his account is narrated in many surahs.",
    mentionsNote:
      "Nuh is the prophet most frequently named in the Quran after Musa and Ibrahim; Surah 71 carries his name.",
    chapters: [
      {
        title: "Chapter 1 — Sent as a clear warner",
        body: [
          "Allah sent Nuh to his people with a clear message: 'O my people, worship Allah; you have no deity other than Him. Indeed, I fear for you the punishment of a tremendous day.' He told them that he was a faithful adviser, calling them to seek forgiveness from Allah so that He would send rain upon them in abundance, give them increase in wealth and children, and provide them with gardens and rivers.",
          "Nuh's people did not argue with evidence. Their answer was class and pride: they said that Nuh was merely a man like them, and that only the lowest and weakest of the people followed him, without a single chief or noble. They demanded that he expel the poor believers before they would sit with him.",
          "Nuh replied that he had no claim on their wealth, that his duty was only to convey the message clearly, and that he would never drive away the believers — they would meet their Lord. He also reminded them that the idols they worshipped, Wadd, Suwa, Yaghuth, Ya'uq and Nasr, were invented names that neither they nor their forefathers had any authority for.",
        ],
        refs: [q(7, 59, 64), q(11, 25, 31), q(71, 1, 10), q(71, 21, 24), q(23, 23, 25)],
      },
      {
        title: "Chapter 2 — Building the ship under Allah's direction",
        body: [
          "Revelation then came to Nuh that no more of his people would believe except those who had already believed, so he was not to grieve over their deeds. He was told: 'Construct the ship under Our observation and Our inspiration, and do not address Me concerning those who wronged; they are to be drowned.'",
          "Whenever the chiefs of his people passed by him while he was building, they ridiculed him. Nuh answered calmly: 'If you ridicule us, we will ridicule you just as you ridicule.'",
          "Nuh called upon his Lord that he had been overcome, so judge between him and his people, and he asked for a decisive judgement. Allah is the Best of judges. Nuh also prayed against the disbelief of his people, asking that no disbeliever be left dwelling upon the earth, because if Allah left them they would mislead His servants and beget only sinners and disbelievers.",
        ],
        refs: [q(11, 36, 39), q(29, 14), q(71, 26, 28), q(54, 9, 12)],
      },
      {
        title: "Chapter 3 — The flood and the son who refused the ship",
        body: [
          "The command came: 'Embark upon the ship, in the name of Allah be its movement and its anchoring.' Water gushed forth from the oven, and Allah said: 'Load upon the ship of each creature two mates, and your family — except those against whom the word has already gone ahead — and those who have believed.' Nuh had two believers: 'And no one had believed with him except a few.'",
          "The ship sailed with them through waves like mountains, and Nuh called to his son who was apart from them: 'O my son, come aboard with us and do not be with the disbelievers.' His son replied that he would take refuge on a mountain that would protect him from the water. Nuh said: 'There is no protector today from the decree of Allah, except He who has mercy.' The waves separated them and the son was among the drowned.",
          "Nuh cried out to his Lord: 'My Lord, indeed my son is of my family, and indeed Your promise is true, and You are the most just of judges.' Allah answered: 'O Nuh, indeed he is not of your family; indeed, he is one whose work was other than righteous.' This taught Nuh, and every believer after him, that family ties do not replace faith, and that Allah's promise is always fulfilled.",
        ],
        refs: [q(11, 40, 47), q(23, 27, 30), q(54, 13, 17)],
      },
      {
        title: "Chapter 4 — The earth swallows the water and the covenant",
        body: [
          "It was said: 'O earth, swallow your water, and O sky, withhold.' The water subsided, the matter was settled, and the ship came to rest upon Mount Judi. Nuh and his family and the believers were saved by the mercy of Allah, and the wrongdoers were drowned.",
          "Nuh called upon his Lord, and Allah responded and saved him and his family from the great disaster, and gave him and his descendants authority in the land. Allah says in Surah Al-Isra: 'O descendants of those We carried with Nuh. Indeed, he was a grateful servant.'",
          "The Quran ends the account with a permanent verdict: the people of Nuh denied the messengers, so Allah drowned them and made them a sign for mankind, and He has prepared for the wrongdoers a painful punishment. The wife of Nuh is set forth by Allah as an example of a disbeliever who betrayed her husband's trust.",
        ],
        refs: [q(11, 48, 49), q(17, 3), q(21, 76, 77), q(37, 75, 76), q(66, 10), q(54, 9)],
      },
    ],
    quiz: [
      {
        question: "How long did Nuh remain among his people?",
        options: ["100 years", "500 years", "950 years", "40 years"],
        answer: 2,
        explanation:
          "The Quran states that Nuh remained among his people a thousand years minus fifty, and the flood seized them while they were wrongdoers.",
        refs: [q(29, 14)],
      },
      {
        question: "Where did the ship come to rest after the flood?",
        options: ["Mount Judi", "Mount Sinai", "Mount Safa", "Mount Uhud"],
        answer: 0,
        explanation:
          "The Quran says: 'And it came to rest upon [Mount] Judiyy,' and it was said: 'Away with the wrongdoing people.'",
        refs: [q(11, 44)],
      },
      {
        question: "What did the son of Nuh say when he refused to board the ship?",
        options: [
          "I will take refuge on a mountain",
          "I will swim across the water",
          "I do not believe in ships",
          "I am already safe with my family",
        ],
        answer: 0,
        explanation:
          "He said: 'I will take refuge on a mountain to protect me from the water.' Nuh replied that no one can protect from the decree of Allah except the one shown mercy.",
        refs: [q(11, 43)],
      },
      {
        question: "Why did Allah say that Nuh's son was 'not of his family'?",
        options: [
          "Because he was not his biological son",
          "Because he was a young child",
          "Because his deeds were unrighteous",
          "Because he lived in another land",
        ],
        answer: 2,
        explanation:
          "Allah said: 'Indeed, he is not of your family; indeed, he is one whose work was other than righteous.' Nearness to Allah is by faith, not by lineage alone.",
        refs: [q(11, 46)],
      },
      {
        question: "How many idols are named in Surah Nuh?",
        options: ["Three", "Five", "Seven", "Nine"],
        answer: 1,
        explanation:
          "Nuh told his people not to supplicate other than Allah, and five invented names are listed: Wadd, Suwa, Yaghuth, Ya'uq and Nasr.",
        refs: [q(71, 23)],
      },
    ],
  },
  {
    id: "hud",
    prophet: "Hud",
    arabicName: "هُود",
    honorific: peace,
    title: "The People of 'Aad",
    subtitle: "Proud builders of towers destroyed by a roaring wind",
    era: "Southern Arabia, after Nuh",
    mentions: "Surah 11 is named Surah Hud, and he is named in Surah Al-A’raf, Hud, Ash-Shu’ara and Fussilat.",
    mentionsNote:
      "Hud is named in Surah Al-A'raf, Hud, Ash-Shu'ara and Fussilat; Surah 11 is named after him.",
    chapters: [
      {
        title: "Chapter 1 — A messenger from among themselves",
        body: [
          "Allah raised Hud among the people of 'Aad, an ancient nation of great strength. He said to them: 'O my people, worship Allah; you have no deity other than Him. You are only inventors.'",
          "Hud reminded them of the blessing of their origins: 'Remember when He made you successors after the people of Nuh and increased you in stature extensively. So remember the favours of Allah that you may succeed.'",
          "The chiefs of his people who disbelieved replied with the same argument used against every messenger: 'We see you in foolishness, and we think you are of the liars.' Hud answered that he was not in foolishness but that he was a messenger from the Lord of the worlds, conveying the messages of his Lord and giving sincere advice. The nobles among his people then pressured the believers: 'If you follow Hud, you will surely be losers.'",
        ],
        refs: [q(7, 65, 72), q(11, 50, 59), q(46, 21), q(7, 60, 68), q(26, 123, 129)],
      },
      {
        title: "Chapter 2 — Arrogance, idols and the cloud of punishment",
        body: [
          "The people of 'Aad said: 'Who is greater than us in strength?' Allah answered them in the Quran: 'Have they not seen that Allah who created them is greater than them in strength?' They continued to worship idols, calling them 'supporters' who would bring them near to Allah.",
          "Hud rejected their idols and put his trust entirely in Allah: 'I have relied upon Allah, my Lord and your Lord. There is no creature but that He holds its forelock.' He warned: 'Indeed, I fear for you the punishment of a tremendous day.'",
          "When they saw a cloud advancing towards their valleys, they said: 'This is a cloud bringing us rain.' Hud answered: 'No, it is what you sought to hasten — a wind containing painful punishment, destroying everything by the command of its Lord.'",
        ],
        refs: [q(41, 15), q(46, 24, 25), q(11, 53, 56), q(26, 130)],
      },
      {
        title: "Chapter 3 — The roaring wind and the empty houses",
        body: [
          "Allah sent upon them a fierce, roaring wind that He let blow against them for seven nights and eight days in succession, so that the people were swept away as if they were trunks of hollow palm trees. Nothing remained standing from what the wind touched, by the command of its Lord, and their dwellings became empty.",
          "The Quran describes them as being found lying face down in their homes, as though they had never lived there. Hud and those who believed with him were saved by mercy from Allah, and they were honoured after that.",
          "The lesson is written in Surah Al-Ahqaf: 'And We made them a lesson and an example for the later people.' Pride in buildings, wealth and strength brought no protection to 'Aad.",
        ],
        refs: [q(41, 16), q(69, 6, 8), q(54, 19, 22), q(11, 58, 60), q(46, 26, 27)],
      },
    ],
    quiz: [
      {
        question: "To which people was Hud sent?",
        options: ["Thamud", "'Aad", "Madyan", "Quraysh"],
        answer: 1,
        explanation:
          "Hud was sent to the people of 'Aad, a powerful nation that succeeded the people of Nuh.",
        refs: [q(7, 65), q(7, 69)],
      },
      {
        question: "How long did the punishing wind blow upon the people of 'Aad?",
        options: [
          "Three days and nights",
          "Seven nights and eight days",
          "Forty days",
          "One year",
        ],
        answer: 1,
        explanation:
          "The Quran says that the violent wind was made to rage against them for seven nights and eight days in succession.",
        refs: [q(69, 7)],
      },
      {
        question: "What did the people of 'Aad say when they saw the cloud?",
        options: [
          "This is a cloud bringing us rain",
          "This is a sign from Hud",
          "This is an army coming",
          "This is smoke from the city",
        ],
        answer: 0,
        explanation:
          "They said: 'This is a cloud bringing us rain.' Hud replied that it was a wind containing a painful punishment.",
        refs: [q(46, 24)],
      },
      {
        question: "What was the sin of 'Aad's arrogance?",
        options: [
          "They said none was greater than them in strength",
          "They refused to farm",
          "They left their city",
          "They rejected the Arabic language",
        ],
        answer: 0,
        explanation:
          "Their arrogance was tested with a question: 'Have they not seen that Allah, who created them, is greater than them in strength?'",
        refs: [q(41, 15)],
      },
    ],
  },
  {
    id: "salih",
    prophet: "Salih",
    arabicName: "صَالِح",
    honorific: peace,
    title: "The She-Camel of Thamud",
    subtitle: "A clear sign from Allah and the plot of nine corrupt men",
    era: "North-west Arabia, after 'Aad",
    mentions: "Surah Al-A’raf, Hud, Ash-Shu’ara and An-Naml give his account, and Surah Ash-Shams mentions the crime of his people.",
    mentionsNote:
      "Salih is named in Surah Al-A'raf, Hud, Ash-Shu'ara, An-Naml and Al-Qamar, and his people Thamud are mentioned in many surahs.",
    chapters: [
      {
        title: "Chapter 1 — 'Here is Allah's she-camel; a sign for you'",
        body: [
          "Allah sent Salih to Thamud, a people who carved their homes out of the mountains and were given abundant gardens and springs. He told them: 'O my people, worship Allah; you have no deity other than Him. He produced you from the earth and settled you in it, so seek His forgiveness, then turn to Him. Indeed, my Lord is near and responsive.'",
          "They demanded a miracle as proof: 'O Salih, you were among us a man of promise before this. Do you forbid us to worship what our fathers worshipped?' Salih told them that his Lord had sent him with clear evidence, and that he was a trustworthy adviser to them.",
          "The sign they received was the she-camel of Allah. Salih said: 'This is the she-camel of Allah, sent to you as a sign. So leave her to eat from the earth of Allah, and do not touch her with harm, or a painful punishment will seize you.' The people were given a fair test: the she-camel had her share of the water and they had theirs, on alternate days.",
        ],
        refs: [q(11, 61, 64), q(7, 73, 74), q(27, 45, 46), q(54, 27, 28)],
      },
      {
        title: "Chapter 2 — The nine plotters and the killing of the she-camel",
        body: [
          "The Quran states that in the city were nine persons who corrupted the land and did not reform. They swore an oath by Allah: 'We will surely kill him and his family by night, then we will say to his heir: we did not witness the destruction of his family.'",
          "The most wicked among them rose and hamstrung the she-camel, and they defied the command of their Lord. The arrogant ones of the group prevented the believers from worshipping Allah and cut off what was forbidden.",
          "Allah's command came: 'So away with them.' Salih told them to enjoy themselves in their homes for three days; that is a promise not to be belied. They did not repent, and they continued in their arrogance.",
        ],
        refs: [q(27, 48, 53), q(7, 75, 77), q(54, 29, 31), q(91, 11, 15)],
      },
      {
        title: "Chapter 3 — One blast and a lesson in stone",
        body: [
          "The torment seized them: the arrogant ones were destroyed by a single blast, and they became as if they had never lived in their homes. Thamud were destroyed by the overwhelming blast; in other places the Quran mentions an earthquake and a shriek. Salih and the believers were saved by the mercy of their Lord.",
          "The Quran repeatedly presents the ruined homes of Thamud as a standing warning and, in Surah Al-A'raf, as a place that the Prophet ﷺ was told not to enter except weeping, so that what befell them might cause reflection.",
          "Thamud's story teaches that rejecting a clear sign after receiving it, and blocking others from the truth, is a crime that Allah does not leave unanswered.",
        ],
        refs: [
          q(11, 65, 68),
          q(69, 5),
          q(51, 44, 45),
          q(54, 31),
          q(7, 74),
          seerah(
            "Sahih al-Bukhari & Sahih Muslim",
            "When the Prophet ﷺ passed the dwellings of Thamud on the expedition to Tabuk, he told the people to enter them only weeping, lest what befell them befall them.",
            "Reported in the Book of the Commentary on the Quran / Maghazi chapters. Numbering differs between editions.",
          ),
        ],
      },
    ],
    quiz: [
      {
        question: "What was the sign that Allah gave to the people of Thamud?",
        options: [
          "A staff that turned into a serpent",
          "The she-camel of Allah",
          "A bright cloud",
          "A spring of milk",
        ],
        answer: 1,
        explanation:
          "Salih said: 'This is the she-camel of Allah, a sign for you.' They were told not to touch her with harm.",
        refs: [q(11, 64), q(7, 73)],
      },
      {
        question: "How were the water rights of the she-camel divided?",
        options: [
          "She drank on one day and they drank the next",
          "She drank only at night",
          "They had no water at all",
          "The she-camel was given all the water permanently",
        ],
        answer: 0,
        explanation:
          "The Quran states that she would have her share of water and they their share, on alternating days.",
        refs: [q(54, 28)],
      },
      {
        question: "How many corrupt persons plotted in the city of Thamud?",
        options: ["Seven", "Nine", "Twelve", "Forty"],
        answer: 1,
        explanation:
          "The Quran says there were nine persons in the city who made mischief in the land and did not reform, and they swore to kill Salih and his family.",
        refs: [q(27, 48)],
      },
      {
        question: "How long were the people of Thamud told to enjoy themselves before the punishment?",
        options: ["One day", "Three days", "Seven days", "Forty nights"],
        answer: 1,
        explanation:
          "Salih said: 'Enjoy yourselves in your homes three days. That is a promise not to be belied.'",
        refs: [q(11, 65)],
      },
    ],
  },
  {
    id: "ibrahim",
    prophet: "Ibrahim",
    arabicName: "إِبْرَاهِيم",
    honorific: peace,
    title: "The Friend of Allah",
    subtitle: "The searcher for truth, the fire, the sacrifice and the Ka'bah",
    era: "Ancient Mesopotamia, then Makkah and Canaan",
    mentions: "Surah 14 is named Surah Ibrahim, and his account is spread across a large number of surahs.",
    mentionsNote:
      "Ibrahim is mentioned by name 69 times in the Quran, more than any prophet except Musa.",
    chapters: [
      {
        title: "Chapter 1 — A young man rejects the stars and the idols",
        body: [
          "Ibrahim grew up among a people who worshipped idols, and his own family made them. Even as a young man he reasoned about the creations that his people worshipped. When the night grew dark he looked at a star and said: 'This is my lord.' When it set he said: 'I do not like things that set.' Then he saw the moon rising and said: 'This is my lord.' When it set he said: 'If my Lord does not guide me, I will surely be among the people gone astray.'",
          "When he saw the sun rising, brighter than both, he said: 'This is my lord; this is greater.' But when it too set, he declared to his people: 'O my people, indeed I am free of what you associate with Allah. Indeed, I have turned my face toward He who created the heavens and the earth, inclining toward truth, and I am not of the polytheists.'",
          "Ibrahim's argument was later joined by a proof in Surah Al-An'am: his people argued with him about Allah, and he said: 'I fear not what you associate with Him, except what my Lord wills. My Lord encompasses all things in knowledge.'",
        ],
        refs: [q(6, 74, 79), q(6, 80, 83), q(21, 51, 53)],
      },
      {
        title: "Chapter 2 — The broken idols and the Great Challenge",
        body: [
          "Ibrahim swore that he would plan against the idols after the people had turned their backs. He looked at the stars and said that he was ill, so the people left him. Then he turned to the idols and struck them with his right hand, reducing them to broken pieces.",
          "When the people returned, they asked who had done this to their gods. Ibrahim answered: 'Rather, this — the largest of them — did it, so ask them, if they can speak.' The people were confounded and said to one another: 'Indeed you yourselves are the wrongdoers.' Then they reverted to their stubbornness and said: 'You already know that these do not speak.'",
          "Ibrahim gave the final answer: 'Then do you worship besides Allah that which does not benefit you at all, nor harm you? Fie upon you and upon what you worship besides Allah. Do you not understand?'",
        ],
        refs: [q(21, 57, 67), q(37, 88, 93)],
      },
      {
        title: "Chapter 3 — The fire that was commanded to be cool",
        body: [
          "His people's only answer was: 'Kill him or burn him.' They built a great furnace and threw him into the fire, but Allah said: 'O fire, be cool and safe upon Ibrahim.'",
          "Ibrahim was saved, and the plots of the disbelievers came to nothing. They intended to destroy him and ended in loss; the fire was made a place of peace, and the plot to burn him failed utterly.",
          "The Quran adds that the answer of Ibrahim's people was no argument but a threat, and the last of the people to be mentioned in that passage says: 'We will surely build over him a structure' — a reminder that the shrine later built around his remembered place was not from Allah.",
        ],
        refs: [q(29, 24), q(21, 68, 70), q(37, 97, 98)],
      },
      {
        title: "Chapter 4 — The honoured guests and the glad tidings",
        body: [
          "Angels came to Ibrahim in the form of guests and were greeted with a roasted calf. When he saw that they did not eat, he became apprehensive of them. They said: 'Do not fear,' and gave him the good news of a knowledgeable boy.",
          "His wife came forward, striking her face in astonishment and laughing, and was given the news of Ishaq and, after Ishaq, of Ya'qub. She said: 'Woe to me! Shall I give birth while I am an old woman and this, my husband, an old man?' They replied that this is the promise of Allah, and that His mercy and blessings are upon the people of the house.",
          "When the angels announced that they were sent to the people of Lut, Ibrahim began to argue with them about the people of Lut, out of concern, and the angels told him to desist: 'Indeed, the command of your Lord has come.'",
        ],
        refs: [q(51, 24, 32), q(11, 69, 76), q(15, 51, 56)],
      },
      {
        title: "Chapter 5 — Makkah, the running of Hajar and the well of Zamzam",
        body: [
          "Allah commanded Ibrahim to leave his wife Hajar and his infant son Isma'il in an uncultivated valley near the Sacred House. Ibrahim prayed: 'Our Lord, I have settled some of my descendants in an uncultivated valley near Your sacred House, that they may establish prayer. So make hearts incline towards them and provide them with fruits, that they may be grateful.'",
          "The Quran also records Ibrahim's prayer: 'Our Lord, send among them a messenger from themselves who will recite to them Your verses and teach them the Book and wisdom.' That messenger was Muhammad ﷺ.",
          "The events of the water running out, Hajar's running between the hills of Safa and Marwah, and the angel causing Zamzam to flow are recorded in authentic hadith, and the Prophet ﷺ described the running of Hajar as the origin of the sa'i of Hajj and 'Umrah. The Quran confirms that Safa and Marwah are among the symbols of Allah and that Allah made Makkah a secure city.",
        ],
        refs: [
          q(14, 37),
          q(2, 129),
          q(2, 158),
          q(2, 126),
          hadith(
            "Sahih al-Bukhari",
            "Ibn 'Abbas narrated that when the water ran out, Hajar ran between Safa and Marwah, and that the angel (Jibril) struck the earth with his heel so that Zamzam flowed.",
            "Book of the Prophets. The Prophet ﷺ said that this is why people run between the two hills.",
          ),
        ],
      },
      {
        title: "Chapter 6 — The dream, the sacrifice and the ransom",
        body: [
          "In old age Ibrahim prayed: 'My Lord, grant me a righteous son.' He was given the good news of a forbearing boy. When the boy reached the age of running with him, Ibrahim said: 'O my son, indeed I have seen in a dream that I must sacrifice you, so see what you think.' The boy replied: 'O my father, do as you are commanded; you will find me, if Allah wills, of the patient.'",
          "When they had both submitted and Ibrahim had laid him on his forehead, Allah called to him: 'O Ibrahim, you have fulfilled the vision.' Ibrahim was ransomed with a great sacrifice, and the boy was replaced. The Quran then states clearly: 'And We gave him good tidings of Ishaq, a prophet from among the righteous.'",
          "This is why the rites of sacrifice in Islam trace back to Ibrahim, and it is the Quranic basis for the annual sacrifice on Eid al-Adha. The Prophet ﷺ said that whoever can afford it and does not sacrifice should not approach his prayer place.",
        ],
        refs: [
          q(37, 99, 109),
          q(37, 110, 113),
          q(22, 34),
          hadith(
            "Sahih Muslim & Sunan an-Nasa'i / Ibn Majah",
            "The Prophet ﷺ said: 'Whoever has the means and does not sacrifice, let him not come near our prayer place.'",
            "Numbering varies between editions.",
          ),
        ],
      },
      {
        title: "Chapter 7 — Building the Ka'bah and the call to Hajj",
        body: [
          "Ibrahim and Isma'il raised the foundations of the House: 'Our Lord, accept this from us. Indeed, You are the Hearing, the Knowing.' They prayed for themselves and their descendants to be Muslims, submitted to Allah, and for a messenger to be raised among them.",
          "Allah commanded Ibrahim: 'Purify My House for those who perform tawaf and those who withdraw for devotion and those who bow and prostrate.' Then he was told to proclaim the pilgrimage among the people, and they would come to you on foot and on every lean camel from every distant pass.",
          "Ibrahim was tested by commands, and he fulfilled them, so Allah made him a leader for mankind. When Ibrahim asked that his descendants also be leaders, Allah answered: 'My covenant does not include the wrongdoers.' He was also commanded to follow the religion as a monotheist, and the Quran tells the Prophet ﷺ: 'Then We revealed to you: follow the religion of Ibrahim, inclining toward truth.'",
        ],
        refs: [q(2, 127, 132), q(22, 26, 27), q(3, 96, 97), q(2, 124), q(16, 120, 123)],
      },
    ],
    quiz: [
      {
        question: "What did Ibrahim first say when he saw the star and the moon?",
        options: [
          "'These are my lords'",
          "'This is my lord'",
          "'These are angels'",
          "'This is a lamp of the sky'",
        ],
        answer: 1,
        explanation:
          "He said of the star and then the moon, 'This is my lord,' and when each set he rejected whatever sets, until he turned to the Creator of the heavens and the earth.",
        refs: [q(6, 76, 79)],
      },
      {
        question: "What reason did Ibrahim give for breaking the idols?",
        options: [
          "He told them to ask the largest idol",
          "He said an earthquake broke them",
          "He said thieves broke them",
          "He said the angels broke them",
        ],
        answer: 0,
        explanation:
          "He said: 'Rather, this — the largest of them — did it, so ask them if they can speak.' This exposed that the idols could neither speak nor defend themselves.",
        refs: [q(21, 63)],
      },
      {
        question: "What did Allah say to the fire into which Ibrahim was thrown?",
        options: [
          "Burn brighter",
          "Be cool and safe upon Ibrahim",
          "Turn to water",
          "Be extinguished forever",
        ],
        answer: 1,
        explanation:
          "Allah said: 'O fire, be cool and safe upon Ibrahim,' and the plot of the disbelievers failed.",
        refs: [q(21, 69)],
      },
      {
        question: "Which son was Ibrahim commanded to sacrifice in the dream?",
        options: ["Ishaq", "Isma'il", "Ya'qub", "Yusuf"],
        answer: 1,
        explanation:
          "The Quran describes the boy as the one Ibrahim was given the good tidings of, who reached the age of running with him, and after the ransom Allah gave the good tidings of Ishaq as a separate glad tiding. This is the account of the Quran; naming the son Isma'il is supported by the context and by the majority of the mufassirun.",
        refs: [q(37, 101, 112)],
      },
      {
        question: "What was the ransom for the sacrificed boy?",
        options: [
          "A great sacrifice",
          "A hundred camels",
          "A flock of sheep",
          "A garden",
        ],
        answer: 0,
        explanation:
          "Allah said: 'And We ransomed him with a great sacrifice,' and the vision had already been fulfilled.",
        refs: [q(37, 107)],
      },
      {
        question: "With whom did Ibrahim raise the foundations of the Ka'bah?",
        options: ["Ishaq", "Isma'il", "Lut", "Yaqub"],
        answer: 1,
        explanation:
          "The Quran says: 'And [mention] when Ibrahim was raising the foundations of the House and Isma'il with him.'",
        refs: [q(2, 127)],
      },
    ],
  },
  {
    id: "yusuf",
    prophet: "Yusuf",
    arabicName: "يُوسُف",
    honorific: peace,
    title: "Beauty, Patience and Forgiveness",
    subtitle: "The best of stories: from a well in Canaan to the treasury of Egypt",
    era: "Canaan and Egypt, before Musa",
    mentions: "Surah 12 is named Surah Yusuf and is devoted entirely to his story.",
    mentionsNote:
      "Surah 12 is entirely the story of Yusuf and is called 'the best of stories' in its opening verses.",
    chapters: [
      {
        title: "Chapter 1 — Eleven stars, the sun and the moon",
        body: [
          "Yusuf said to his father: 'O my father, indeed I have seen eleven stars and the sun and the moon; I saw them prostrating to me.' His father Ya'qub replied: 'O my son, do not relate your vision to your brothers, or they will plan against you a plan. Indeed, Satan is to man a clear enemy.'",
          "Ya'qub did not dismiss the dream. He told Yusuf that his Lord would choose him, teach him the interpretation of narrations, and complete His favour upon him and upon the family of Ya'qub, as He had completed it upon his forefathers Ibrahim and Ishaq before.",
          "The Quran introduces the whole account as the best of stories, revealed to the Prophet ﷺ so that a people who had no knowledge of it might reflect, and as a lesson for those who have patience.",
        ],
        refs: [q(12, 1, 6), q(12, 3), q(12, 7)],
      },
      {
        title: "Chapter 2 — The well and the caravan",
        body: [
          "The brothers envied Yusuf and said: 'Yusuf and his brother are dearer to our father than we, while we are a strong group. Indeed, our father is in clear error.' They planned to kill him or cast him to a distant land, so that their father's attention would turn to them.",
          "One of them advised against killing and suggested throwing him into the bottom of a well, where some caravan would pick him up. They came to their father by night and asked him to send Yusuf with them the next day. Ya'qub agreed but told them to guard him, and that he feared the wolf would devour him while they were careless.",
          "They took him and agreed to place him in the depth of the well, and they came to their father weeping at night, with Yusuf's shirt falsely stained with blood. Ya'qub said: 'Rather, your souls have enticed you to something, so patience is beautiful.' A caravan arrived and sent their water-drawer, who let down his bucket and found a boy. The brothers sold him for a low price, a few dirhams, and Allah was watching over him.",
        ],
        refs: [q(12, 8, 20), q(12, 15), q(12, 17, 18)],
      },
      {
        title: "Chapter 3 — The house of the governor and the torn shirt",
        body: [
          "The Egyptian who bought him said to his wife: 'Make his residence comfortable; perhaps he will benefit us or we will adopt him as a son.' When Yusuf reached maturity, Allah gave him wisdom and knowledge.",
          "The wife of the governor of the city tried to seduce him and locked the doors, saying: 'Come, you are mine.' Yusuf said: 'I seek refuge in Allah. Indeed, my Lord has made good my residence. Indeed, the wrongdoers do not succeed.' She ran after him and tore his shirt from behind. At the door her husband was met, and she accused Yusuf of intending evil against her. A witness from her own family advised that if his shirt was torn from the front, she was truthful, and if it was torn from behind, then she was of the liars.",
          "The husband saw the shirt torn from behind and said: 'Indeed, it is of the plan of you women.' The women of the city mocked the story, and the wife of the governor challenged them and cut their hands with knives while looking at Yusuf's beauty. They admitted that no mortal could be blamed, and Yusuf prayed: 'My Lord, prison is dearer to me than what they invite me to.' He was imprisoned despite the clear proof of his innocence.",
        ],
        refs: [q(12, 21, 29), q(12, 30, 35), q(12, 51, 53)],
      },
      {
        title: "Chapter 4 — Two prisoners and a king's dream",
        body: [
          "Two prisoners entered the prison with Yusuf and each asked for the interpretation of his dream. One had dreamed of pressing wine, the other of carrying bread on his head from which birds ate. Yusuf first called them to the worship of one God, then interpreted: one would be freed and serve wine to his king, and the other would be crucified and birds would eat from his head.",
          "Yusuf asked the one who he judged would be freed to remember him before his king, but Satan made him forget, so Yusuf remained in prison for several years.",
          "The king of Egypt dreamed of seven fat cows eaten by seven lean ones, and seven green ears of grain and others dry. His courtiers said it was confused dreams. The released prisoner then remembered Yusuf and went to him in the prison. Yusuf interpreted: seven years of cultivation, then seven hard years, then a year of relief with pressing rain. He advised the king to store the grain in its ears, except a little for eating.",
        ],
        refs: [q(12, 36, 42), q(12, 43, 49)],
      },
      {
        title: "Chapter 5 — Cleared of blame and given authority",
        body: [
          "The king sent for Yusuf, who refused to leave the prison until his innocence was publicly declared: 'Return to your king and ask him what was the case of the women who cut their hands.' When the women were questioned, they said: 'Allah forbid — we know no evil of him.' The wife of the governor confessed that the truth was now clear and that she had commanded him.",
          "Only then did Yusuf go to the king and say: 'Appoint me over the storehouses of the land; indeed I am a knowledgeable guardian.' So Allah established Yusuf in the land, and he took possession of it wherever he willed.",
          "The years of famine arrived exactly as Yusuf had interpreted, and his brothers came from Canaan to buy grain, entering upon him in the position of humble buyers, while he recognised them and they did not recognise him.",
        ],
        refs: [q(12, 50, 57), q(12, 54, 57), q(12, 58)],
      },
      {
        title: "Chapter 6 — The cup, the reunion and forgiveness",
        body: [
          "Yusuf gave them their provisions and asked them to bring their youngest brother. Their father agreed only after they gave a covenant concerning him, and told them not to enter the city from one gate but from different gates — while admitting that nothing could avert the decree of Allah. When the brothers returned with their brother, Yusuf revealed himself privately to him.",
          "The drinking cup was placed in his brother's saddle, and the brothers were accused of theft. When the cup was found in Benjamin's bag, they protested that a noble brother should not be a thief. Yusuf kept Benjamin with him according to an earlier law, and the eldest brother refused to return to their father, remaining in Egypt until his father permitted.",
          "When they returned to their father, he said: 'Rather, your souls have enticed you to something, so patience is beautiful.' He sent them back with the shirt of Yusuf, saying: 'Cast it over my face and I will regain my sight.' The caravan set out, and when Yusuf's shirt was cast over Ya'qub's face, his sight returned. He said: 'Did I not tell you that I know from Allah what you do not know?'",
          "The family travelled to Egypt and Yusuf raised his parents on the throne, and they fell before him in prostration. Yusuf said: 'O my father, this is the meaning of my vision of before; my Lord has made it true.' Then he said: 'O my father, ask forgiveness for me and my brothers, for indeed I am the forgiver of my sins to the Most Merciful.'",
        ],
        refs: [q(12, 59, 76), q(12, 77, 87), q(12, 88, 98), q(12, 99, 101)],
      },
    ],
    quiz: [
      {
        question: "What did Yusuf see in his dream?",
        options: [
          "Eleven stars, the sun and the moon prostrating to him",
          "A well full of water",
          "Seven fat cows",
          "A ship on the Nile",
        ],
        answer: 0,
        explanation:
          "Yusuf said: 'O my father, indeed I have seen eleven stars and the sun and the moon; I saw them prostrating to me.'",
        refs: [q(12, 4)],
      },
      {
        question: "How was Yusuf's innocence proven in the house of the governor?",
        options: [
          "His shirt was torn from behind",
          "His shirt was torn from the front",
          "The door was locked",
          "A servant testified",
        ],
        answer: 0,
        explanation:
          "A witness from her family said: if his shirt is torn from the front she is truthful, and if from behind then she is of the liars. The shirt was torn from behind.",
        refs: [q(12, 26, 28)],
      },
      {
        question: "What was the interpretation of the king's dream of seven fat cows?",
        options: [
          "Seven years of cultivation followed by seven hard years",
          "Seven kings will rule Egypt",
          "Seven years of war",
          "Seven harvests in one year",
        ],
        answer: 0,
        explanation:
          "Yusuf said: 'You will plant for seven years as is your custom; leave the grain in its ears, except a little which you eat. Then after that will come seven hard years.'",
        refs: [q(12, 47, 48)],
      },
      {
        question: "What item was placed in Benjamin's saddle bag?",
        options: [
          "The king's drinking cup",
          "A gold coin",
          "The shirt of Yusuf",
          "A sealed letter",
        ],
        answer: 0,
        explanation:
          "Yusuf placed the measuring cup in his brother's saddle bag, and the brothers were accused of theft.",
        refs: [q(12, 70, 75)],
      },
      {
        question: "How did Ya'qub regain his sight?",
        options: [
          "Yusuf's shirt was cast over his face",
          "He prayed for forty days",
          "He washed his eyes with water",
          "He saw the moon rise",
        ],
        answer: 0,
        explanation:
          "Ya'qub said: 'Go and search for Yusuf and his brother, and do not despair of the relief of Allah... Take this shirt of mine and cast it over my face.'",
        refs: [q(12, 87, 93)],
      },
      {
        question: "What did Yusuf say when his parents and brothers prostrated to him?",
        options: [
          "This is the meaning of my earlier vision",
          "I have been given a kingdom",
          "My brothers have wronged me",
          "The dream of the king has come true",
        ],
        answer: 0,
        explanation:
          "Yusuf said: 'O my father, this is the meaning of my vision of before; my Lord has made it true.'",
        refs: [q(12, 100)],
      },
    ],
  },
  {
    id: "musa",
    prophet: "Musa",
    arabicName: "مُوسَى",
    honorific: peace,
    title: "The Messenger of the Torah",
    subtitle: "From the river to Pharaoh's court, the sea, the Torah and the calf",
    era: "Egypt and Sinai",
    mentions: "Musa is the prophet most frequently named in the Quran, and his account is the longest of all the prophets.",
    mentionsNote:
      "Musa is the most frequently named prophet in the Quran, mentioned 136 times.",
    chapters: [
      {
        title: "Chapter 1 — A baby in the river",
        body: [
          "Pharaoh had declared that every newborn son of the Children of Israel would be killed while their daughters were allowed to live. Allah revealed to Musa's mother: 'Suckle him, but when you fear for him, cast him into the river and do not fear and do not grieve. Indeed, We will return him to you and will make him one of the messengers.'",
          "She put him in a box and released it into the river, and the family of Pharaoh picked him up, so that he became an enemy and a grief for them, because Fir'awn, Haman and their hosts were sinners. Pharaoh's wife said: 'A comfort of the eye for me and for you. Do not kill him; perhaps he may benefit us, or we may adopt him as a son.'",
          "Allah had forbidden nursing mothers for him, so his sister went to the household and said: 'Shall I direct you to a household that will be responsible for him for you?' Thus Musa was returned to his mother, so that her eyes might be comforted and she would not grieve, and so that she would know that the promise of Allah is true. He was raised among the palace of Pharaoh while belonging to the Children of Israel.",
        ],
        refs: [q(28, 7, 13), q(20, 37, 40), q(40, 25)],
      },
      {
        title: "Chapter 2 — The killing, the flight and the shepherd years",
        body: [
          "When Musa reached maturity and became complete, a man from his people sought his help against an Egyptian, and Musa struck the Egyptian and killed him unintentionally. He said: 'This is from the work of Satan. Indeed, he is a clear misleading enemy.' Then he prayed: 'My Lord, indeed I have wronged myself, so forgive me,' and Allah forgave him.",
          "The next day he found the same man quarrelling with another Israelite and again asked him to desist. The man said: 'O Musa, do you intend to kill me as you killed someone yesterday?' A man came running from the farthest part of the city, warning that the chiefs were plotting against him, and advising him to leave. Musa left in fear, praying: 'My Lord, save me from the wrongdoing people.'",
          "He arrived at the water of Madyan and found a group of men watering their flocks, and two women holding back their sheep. He watered their flocks for them, then went into the shade and prayed: 'My Lord, indeed I am in need of whatever good You send down to me.' One of the two women returned and invited him, and their father offered him employment for eight years, extended to ten if he wished. Musa completed the term and travelled with his family.",
        ],
        refs: [q(28, 14, 28), q(28, 22, 28)],
      },
      {
        title: "Chapter 3 — 'Indeed, I am your Lord, so remove your sandals'",
        body: [
          "Travelling in the direction of Egypt, Musa saw a fire at Mount Sinai and told his family to wait, hoping to bring a brand or find guidance at the fire. When he came to it, a voice called from the right side of the valley in the blessed ground: 'O Musa, indeed I am Allah, Lord of the worlds... Indeed, I am your Lord, so remove your sandals; indeed, you are in the sacred valley of Tuwa.'",
          "Musa was commanded to throw down his staff and it turned into a serpent moving rapidly. He was told to seize it and not to fear; it was restored to its former state. Then he was told to draw his hand to his side, and it came out white without disease — another sign. Allah said: 'Go to Pharaoh; indeed, he has transgressed.'",
          "Musa prayed: 'My Lord, expand for me my breast, and ease for me my task, and untie the knot from my tongue, that they may understand my speech. And appoint for me a helper from my family, Harun, my brother; strengthen my back with him.' Allah granted his request and said: 'You are granted, O Musa.'",
        ],
        refs: [q(20, 9, 24), q(20, 25, 36), q(27, 7, 14), q(28, 29, 35)],
      },
      {
        title: "Chapter 4 — Before Pharaoh: signs and magicians",
        body: [
          "Musa and Harun went to Pharaoh and said: 'We are the messenger of the Lord of the worlds, that we may send the Children of Israel with us.' Pharaoh asked about the Lord of the worlds, and Musa answered: 'The Lord of the heavens and the earth and what is between them, if you are certain.' Pharaoh threatened him with prison, so Musa threw down his staff and it became a serpent, and he drew out his hand, and it was white for the beholders.",
          "Pharaoh assembled his magicians, who came with their ropes and staffs and said: 'By the might of Pharaoh, we will surely be the winners.' They threw their ropes and staffs and the valley seemed to be filled with moving serpents. Allah revealed to Musa: 'Throw your staff,' and it swallowed what they had fabricated. The truth prevailed and what they were doing was defeated.",
          "The magicians fell down in prostration and said: 'We believe in the Lord of Harun and Musa.' Pharaoh threatened to cut off their hands and feet on opposite sides and to crucify them, but they replied: 'We will not prefer you over what has come to us of clear proofs, so decide whatever you decide; you only decide of this worldly life.' Pharaoh's chiefs said: 'Will you leave Musa and his people to spread corruption?'",
        ],
        refs: [q(26, 10, 51), q(7, 103, 126), q(10, 75, 82), q(20, 49, 76)],
      },
      {
        title: "Chapter 5 — The Exodus, the sea and the drowning of Pharaoh",
        body: [
          "Allah sent upon Pharaoh and his people the flood, locusts, lice, frogs and blood as clear signs, but they behaved arrogantly and were a criminal people. When the punishment fell upon them they said: 'O Musa, invoke your Lord for us by what He has promised you; if you remove the punishment from us, we will surely believe.' But when relief came, they broke their promise.",
          "Allah revealed to Musa: 'Travel by night with My servants and strike for them a dry path through the sea.' Pharaoh pursued them with his hosts, and the sea closed over them. Pharaoh, as he was drowning, said: 'I believe that there is no deity except that in whom the Children of Israel believe, and I am of the Muslims.' He was told: 'Now? While you disobeyed before and were of the corrupters?' Allah saved Musa's body so that it might be a sign for those after him.",
          "Allah says that He preferred the Children of Israel over the worlds with knowledge and provision, drowned Pharaoh's people in the sea while they looked on, and made Musa's people inherit the eastern and western parts of the blessed land. The Quran tells the Prophet ﷺ to remember that Allah destroyed the people of Fir'awn and gave the Book to Musa as a reminder.",
        ],
        refs: [q(7, 133, 136), q(20, 77, 79), q(10, 90, 92), q(44, 23, 31), q(17, 101, 104)],
      },
      {
        title: "Chapter 6 — The Torah, the calf and the repentance",
        body: [
          "Allah appointed thirty nights for Musa and completed them with ten, so the term of his Lord was forty nights. Before departing, Musa told his people that he was going to his Lord, and that Allah had written for them in the Torah guidance and light. Harun was left in charge.",
          "In Musa's absence, a man named Samiri made a calf from their ornaments — a body that lowed. The people took it as an object of worship. When Musa returned, he seized his brother by the head and beard in anger, but Harun explained that he had only feared that Musa would say he had caused division among the Children of Israel. Musa then turned to Samiri, who said: 'I saw what they did not see, so I took a handful from the track of the messenger and threw it.' The calf was burned and scattered into the sea.",
          "Musa chose seventy men for an appointed meeting with Allah. When they were seized by a quake, Musa prayed: 'My Lord, if You had willed, You could have destroyed them before and me as well. Would You destroy us for what the foolish among us have done?' For the calf, those who had worshipped it were commanded to kill one another, so that Allah might turn to them in mercy. Allah says that He gave Musa the Torah and the criterion, and He is the best of providers.",
        ],
        refs: [q(7, 142, 154), q(20, 83, 98), q(2, 51, 54), q(7, 155, 157), q(5, 44)],
      },
      {
        title: "Chapter 7 — The cow, the manna and the lesson of the Khidr story",
        body: [
          "The Children of Israel were told to sacrifice a cow, and they kept asking questions about her age, colour and nature, making the command harder for themselves. When they finally slaughtered her, it was a case in which Allah brought the truth of a murder to light. The Quran adds: 'Then your hearts became hardened after that, being like stones or harder.'",
          "Allah provided for them shade from clouds, manna and quails: 'We shaded you with clouds and sent down to you manna and quails. Eat from the good things We provided for you.' They were told to enter a city and eat from it wherever they wished, saying 'hattah' and asking forgiveness, but they changed the words.",
          "Years later, Musa travelled with a young companion to the junction of the two seas. The servant forgot their fish, which came to life and made its way into the sea. They met one of Allah's servants whom Allah had given mercy and knowledge from Himself. Musa asked to follow him so that he might be taught right guidance, and the man agreed on condition that Musa would not question his actions until the man explained them himself. Three incidents followed — a hole scuttled in a boat, a boy killed, and a wall repaired for nothing — each of which was later explained as mercy and hidden good. The name of that servant is not given in the Quran; it is known in later tradition as Al-Khidr, so the Quran itself should be treated as the source of the account.",
        ],
        refs: [q(2, 57, 61), q(2, 67, 74), q(18, 60, 82), q(18, 65, 70)],
      },
    ],
    quiz: [
      {
        question: "What was Musa commanded to remove at the sacred valley?",
        options: ["His cloak", "His sandals", "His ring", "His staff"],
        answer: 1,
        explanation:
          "Allah said: 'Indeed, I am your Lord, so remove your sandals; indeed, you are in the sacred valley of Tuwa.'",
        refs: [q(20, 12)],
      },
      {
        question: "What happened when Musa threw down his staff before Pharaoh?",
        options: [
          "It became a serpent",
          "It turned to gold",
          "It became a tree",
          "It split the sea",
        ],
        answer: 0,
        explanation:
          "The staff turned into a serpent moving swiftly, and it later swallowed what the magicians had fabricated.",
        refs: [q(20, 69), q(26, 45)],
      },
      {
        question: "Which prophet was sent as Musa's helper and brother?",
        options: ["Harun", "Yusha", "Ilyas", "Dhul-Kifl"],
        answer: 0,
        explanation:
          "Musa prayed: 'Appoint for me a helper from my family, Harun, my brother. Strengthen my back with him.'",
        refs: [q(20, 29, 32)],
      },
      {
        question: "How many nights did Allah appoint for Musa before the Torah was given?",
        options: [
          "Thirty nights completed with ten",
          "Forty nights only",
          "Seven nights",
          "One hundred nights",
        ],
        answer: 0,
        explanation:
          "Allah appointed thirty nights for Musa and completed them with ten, so the term of his Lord was forty nights in total.",
        refs: [q(7, 142)],
      },
      {
        question: "What did Samiri make while Musa was away?",
        options: [
          "A calf from their ornaments",
          "A golden throne",
          "A statue of Pharaoh",
          "A bronze serpent",
        ],
        answer: 0,
        explanation:
          "Samiri took their ornaments and made for them a calf — a body which lowed — and the people worshipped it.",
        refs: [q(20, 88), q(7, 148)],
      },
      {
        question: "What happened to Pharaoh as he was drowning?",
        options: [
          "He believed, but he was told it was too late",
          "He was saved and repented",
          "He was turned to stone",
          "He escaped to sea",
        ],
        answer: 0,
        explanation:
          "He said: 'I believe that there is no deity except that in whom the Children of Israel believe.' The reply came: 'Now? And you disobeyed before and were of the corrupters?'",
        refs: [q(10, 91, 92)],
      },
      {
        question: "What was the first condition the knowledgeable servant set for Musa?",
        options: [
          "Not to ask about anything until he explained it",
          "To pay him a wage",
          "To fast for a month",
          "To leave his staff behind",
        ],
        answer: 0,
        explanation:
          "He said: 'If you follow me, do not ask me about anything until I make mention of it to you.'",
        refs: [q(18, 70)],
      },
    ],
  },
  {
    id: "dawud-sulaiman",
    prophet: "Dawud and Sulaiman",
    arabicName: "دَاوُد وَسُلَيْمَان",
    honorific: "عليهما السلام",
    title: "Two Kingdoms and One Wisdom",
    subtitle: "The Psalms, the two disputants, the ant and the Queen of Sheba",
    era: "Jerusalem, around 1000 BCE",
    mentions: "Surah Sad (38) and Surah An-Naml (27) describe their kingdoms and their judgement.",
    mentionsNote:
      "Dawud is named 16 times in the Quran, and Sulaiman 17 times; both are listed among the prophets in Surah An-Nisa.",
    chapters: [
      {
        title: "Chapter 1 — Talut, the army and the defeat of Jalut",
        body: [
          "After Musa, the Children of Israel asked a prophet of theirs to raise a king who would fight in the cause of Allah. Talut was appointed, but they objected that he had not been given extensive wealth. Their prophet replied that Allah had chosen him over them and had increased him in knowledge and stature, and that Allah gives His authority to whom He wills.",
          "Talut tested the army at the river: whoever drank from it would not go with him, except a handful taken with the hand. Most of them drank, and those with true faith said: 'There is no power for us today against Jalut and his soldiers.' But those who were certain of meeting Allah said: 'How many a small group has overcome a large group by permission of Allah. Allah is with the patient.'",
          "They defeated the army of Jalut by the permission of Allah. Dawud killed Jalut, and Allah gave him kingship and wisdom, and taught him what He willed. The Quran adds: 'If Allah did not repel some people by others, the earth would be corrupted.'",
        ],
        refs: [q(2, 246, 251), q(2, 252), q(34, 10)],
      },
      {
        title: "Chapter 2 — The Psalms and the two disputants",
        body: [
          "Allah gave Dawud the Zabur. The Quran says: 'And your Lord is most knowing of whoever is in the heavens and the earth. And We preferred some of the prophets over others, and to Dawud We gave the Zabur.' The mountains and the birds were made to join him in glorifying Allah, and he was given a coat of mail as a blessing from Allah so that he might be grateful.",
          "Two disputants came to Dawud, entering upon him by climbing over the wall of his private chamber. One said: 'This brother of mine has ninety-nine ewes, and I have one ewe; he said: entrust her to me, and he overpowered me in speech.' Dawud judged immediately that the man had wronged him by demanding his only ewe. The Quran says: 'And Dawud thought that We had indeed tested him, so he asked forgiveness of his Lord and fell bowing, and turned in repentance.'",
          "Allah forgave him that, and gave him nearness and a good return. He was told: 'O Dawud, indeed We have made you a successor upon the earth, so judge between the people in truth and do not follow desire.'",
        ],
        refs: [q(17, 55), q(4, 163), q(34, 10, 11), q(21, 78, 80), q(38, 17, 26)],
      },
      {
        title: "Chapter 3 — Sulaiman, the ant and the Queen of Sheba",
        body: [
          "Sulaiman inherited Dawud and said: 'O people, we have been taught the language of birds and have been given of all things. Indeed, this is evident favour.' He was given control over the wind, which flowed by his command, and over the jinn who worked for him by the permission of his Lord.",
          "When his army of jinn, mankind and birds passed through the valley of the ants, an ant said: 'O ants, enter your dwellings so that Sulaiman and his armies do not crush you while they do not notice.' Sulaiman smiled at her words and said: 'My Lord, enable me to be grateful for Your favour which You have bestowed upon me and upon my parents.'",
          "The hoopoe brought news of the Kingdom of Saba' (Sheba), ruled by a queen who had a great throne and who, with her people, prostrated to the sun instead of Allah. Sulaiman sent a letter calling them to submit to Allah. The queen sent a gift, which he refused, and finally came in submission. She was shown a throne resembling hers, entered a palace with a floor of glass, thought it water, and uncovered her legs. She said: 'My Lord, indeed I have wronged myself, and I submit with Sulaiman to Allah, Lord of the worlds.'",
          "The Quran also records a judgement between Dawud and Sulaiman regarding the crops, saying: 'And We gave understanding of it to Sulaiman, and to each We gave judgement and knowledge.'",
        ],
        refs: [q(27, 15, 26), q(27, 27, 44), q(21, 78, 79), q(38, 30, 35), q(34, 12, 13)],
      },
    ],
    quiz: [
      {
        question: "Which book was revealed to Dawud?",
        options: ["The Tawrah", "The Zabur", "The Injil", "The Quran"],
        answer: 1,
        explanation:
          "The Quran says: 'And to Dawud We gave the Zabur.'",
        refs: [q(4, 163), q(17, 55)],
      },
      {
        question: "How many ewes did the disputant claim his brother had?",
        options: [
          "Ninety-nine ewes while he had one",
          "Seventy ewes",
          "Nine ewes",
          "A hundred ewes each",
        ],
        answer: 0,
        explanation:
          "One disputant said his brother had ninety-nine ewes while he had one, and demanded that he entrust her to him.",
        refs: [q(38, 23)],
      },
      {
        question: "What did Sulaiman say when the ant warned her colony?",
        options: [
          "He smiled and prayed to be grateful for Allah's favour",
          "He ordered his army to stop",
          "He rebuked the birds",
          "He wrote a letter",
        ],
        answer: 0,
        explanation:
          "Sulaiman smiled, amused at her speech, and said: 'My Lord, enable me to be grateful for Your favour.'",
        refs: [q(27, 18, 19)],
      },
      {
        question: "Which bird brought Sulaiman news of the Queen of Sheba?",
        options: ["The hoopoe", "The raven", "The eagle", "The pigeon"],
        answer: 0,
        explanation:
          "The hoopoe said: 'I have encompassed that which you have not encompassed, and I have come to you from Saba' with certain news.'",
        refs: [q(27, 20, 22)],
      },
      {
        question: "What caused the Queen of Sheba to uncover her legs?",
        options: [
          "She thought the glass floor was water",
          "The wind lifted her garment",
          "She was running",
          "She was climbing stairs",
        ],
        answer: 0,
        explanation:
          "It was said to her: 'Enter the palace.' It was paved with glass, so she bared her legs thinking it was water, and then submitted to Allah.",
        refs: [q(27, 44)],
      },
    ],
  },
  {
    id: "isa",
    prophet: "Isa",
    arabicName: "عِيسَى",
    honorific: peace,
    title: "The Messiah, Son of Maryam",
    subtitle: "The virgin birth, the miracles, the Injil and the truth about his end",
    era: "Jerusalem, around 1 CE",
    mentions: "Surah 19 is named Surah Maryam, after his mother, the only woman named in the Quran.",
    mentionsNote:
      "Isa is mentioned 25 times in the Quran by name; his mother Maryam is the only woman named in the Quran.",
    chapters: [
      {
        title: "Chapter 1 — Maryam, the chosen one",
        body: [
          "The family of Imran prayed for a child, and the wife of Imran dedicated what was in her womb to the service of Allah. She gave birth to a girl and named her Maryam, seeking refuge for her and her descendants from Satan. Allah accepted her with good acceptance and made her grow in a good manner, and Zakariyya was made her guardian.",
          "Whenever Zakariyya entered the prayer niche to see her, he found provision with her. He asked: 'O Maryam, from where is this coming to you?' She said: 'It is from Allah. Indeed, Allah provides for whom He wills without account.'",
          "The Quran honours Maryam above all women: 'And [mention] when the angels said: O Maryam, indeed Allah has chosen you and purified you and chosen you above the women of the world.' She was commanded to be devout, to bow and prostrate with those who bow, and she is set forth as an example for the believers.",
        ],
        refs: [q(3, 35, 37), q(3, 42, 43), q(19, 16, 21)],
      },
      {
        title: "Chapter 2 — The glad tidings and the birth",
        body: [
          "The angels gave Maryam the good news of a word from Allah, whose name would be the Messiah, Isa the son of Maryam, honoured in this world and the hereafter and among those brought near to Allah. She asked how she could have a son when no man had touched her, and the answer came: 'Thus Allah creates what He wills.'",
          "She withdrew from her family to an eastern place and placed a screen between them and herself. Allah says that He sent to her Our spirit, who appeared to her as a man without any fault. She sought refuge in the Most Merciful from him, and he replied: 'I am only the messenger of your Lord to give you a pure boy.'",
          "She conceived him and withdrew with him to a remote place. The labour pains brought her to the trunk of a palm tree, where she said: 'Would that I had died before this and been a thing forgotten.' A voice said: 'Do not grieve; your Lord has made a stream beneath you. And shake towards you the trunk of the palm tree; it will drop fresh, ripe dates upon you. So eat and drink and be contented.'",
          "When she returned with the baby, her people accused her. She pointed to the baby, and Isa spoke in the cradle: 'Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet. He has made me blessed wherever I am and has enjoined upon me prayer and zakah as long as I remain alive.'",
        ],
        refs: [q(3, 45, 47), q(19, 22, 26), q(19, 27, 33)],
      },
      {
        title: "Chapter 3 — The mission, the miracles and the Injil",
        body: [
          "Allah taught Isa the Scripture and wisdom, the Tawrah and the Injil, and appointed him a prophet to the Children of Israel. He said: 'I have come to you with a sign from your Lord: I create for you from clay the likeness of a bird, then I breathe into it and it becomes a bird by permission of Allah. And I heal the blind and the leper, and I give life to the dead by permission of Allah.'",
          "Isa came to confirm the truth of the Tawrah that came before him, and to make lawful some of what had been forbidden to them. He told his people to fear Allah and follow him, for Allah is his Lord and their Lord.",
          "The Quran states that Allah sent the Injil to Isa, in which there is guidance and light, confirming the Tawrah before it, and that those who judge by it will be judged by it. When Isa sensed disbelief from his followers, he asked: 'Who are my helpers for Allah?' The disciples said: 'We are the helpers of Allah; we believe in Allah and bear witness that we are Muslims.'",
        ],
        refs: [q(3, 48, 51), q(5, 46, 47), q(61, 14), q(19, 30, 33)],
      },
      {
        title: "Chapter 4 — The table and the truth about his end",
        body: [
          "The disciples asked Isa: 'O Isa, son of Maryam, can your Lord send down to us a table from the sky?' He answered that they should fear Allah if they were believers. They said: 'We wish to eat from it and let our hearts be reassured and know that you have been truthful.' Isa prayed for a table as a festival for the first and last of us and a sign from Allah. It was sent down, and Allah warned that whoever disbelieved after it would be punished as no one else had been.",
          "Isa was never killed and never crucified. The Quran states that those who differed about him were in doubt and followed conjecture, and that they did not kill him for certain. Rather, Allah raised him to Himself, and Allah said: 'O Isa, indeed I will take you and raise you to Myself and purify you from those who disbelieve.'",
          "The Quran repeatedly guards against two extremes: Isa is not divine, and he is not a liar. He was a servant of Allah and a messenger, who ate food, and his mother was a truthful woman. The Prophet ﷺ said that no one is a believer until he believes in Isa and his brother Musa, and he ﷺ will descend as a just ruler before the Day of Judgement, breaking the cross, killing the swine and abolishing the jizyah.",
        ],
        refs: [
          q(5, 112, 115),
          q(4, 157, 158),
          q(3, 55),
          q(4, 171, 172),
          q(5, 75),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "The Prophet ﷺ said that the Hour will not come until Isa son of Maryam descends as a just ruler, breaking the cross and killing the swine.",
            "Book of the tribulations / commentary on Surah Maryam. Numbering differs between editions.",
          ),
        ],
      },
    ],
    quiz: [
      {
        question: "Who was the guardian of Maryam in the prayer niche?",
        options: ["Zakariyya", "Imran", "Yusuf", "Yahya"],
        answer: 0,
        explanation:
          "Allah made Zakariyya her guardian, and whenever he entered upon her in the mihrab he found provision with her.",
        refs: [q(3, 37)],
      },
      {
        question: "Which miracle of Isa is described as making a bird from clay?",
        options: [
          "Breathing into a clay bird so it became a bird by Allah's permission",
          "Turning water into a bird",
          "Flying with birds",
          "Speaking the language of birds",
        ],
        answer: 0,
        explanation:
          "Isa said: 'I create for you from clay the likeness of a bird, then I breathe into it and it becomes a bird by permission of Allah.'",
        refs: [q(3, 49), q(5, 110)],
      },
      {
        question: "What did the disciples ask Isa to send down for them?",
        options: [
          "A table from the sky",
          "Rain",
          "Bread",
          "A Scripture",
        ],
        answer: 0,
        explanation:
          "They said: 'Can your Lord send down to us a table from the sky?' Isa prayed for it as a festival and a sign.",
        refs: [q(5, 112, 114)],
      },
      {
        question: "What does the Quran say about the crucifixion of Isa?",
        options: [
          "He was not killed or crucified, but Allah raised him to Himself",
          "He was crucified and buried",
          "He died of old age",
          "He was taken to another land",
        ],
        answer: 0,
        explanation:
          "The Quran says they did not kill him or crucify him, but it was made to appear so to them, and Allah raised him to Himself.",
        refs: [q(4, 157, 158)],
      },
      {
        question: "Which book was revealed to Isa?",
        options: ["The Injil", "The Zabur", "The Tawrah", "The Suhuf"],
        answer: 0,
        explanation:
          "Allah taught Isa the Scripture and wisdom, the Tawrah and the Injil. The Injil confirms the Tawrah.",
        refs: [q(5, 46), q(3, 48)],
      },
      {
        question: "What did Isa say while he was in the cradle?",
        options: [
          "'I am the servant of Allah'",
          "'I am the son of Allah'",
          "'My mother is innocent'",
          "'I will rule the earth'",
        ],
        answer: 0,
        explanation:
          "Isa said: 'Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet.'",
        refs: [q(19, 30)],
      },
    ],
  },
  {
    id: "muhammad",
    prophet: "Muhammad",
    arabicName: "مُحَمَّد",
    honorific: "صلى الله عليه وسلم",
    title: "The Seal of the Prophets",
    subtitle: "The orphan of Makkah, the revelation, the Hijrah and the completion",
    era: "Makkah and Madinah, 570–632 CE",
    mentions: "The name Muhammad appears four times in the Quran, and Ahmad once in Surah As-Saff.",
    mentionsNote:
      "The Prophet ﷺ is named 'Muhammad' five times in the Quran and 'Ahmad' once; he is also described in many verses as the Messenger and the unlettered prophet.",
    chapters: [
      {
        title: "Chapter 1 — The orphan of Makkah",
        body: [
          "Muhammad ﷺ was born in Makkah into the tribe of Quraysh. His father died before his birth, and his mother died when he was six, so he was raised first by his grandfather 'Abdul-Muttalib and then by his uncle Abu Talib. The Quran recalls these favours: 'Did He not find you an orphan and give you refuge? And He found you unaware and guided you. And He found you poor and made you self-sufficient.'",
          "He ﷺ grew up in Makkah as a shepherd, and later took part in trade. He ﷺ was known among his people for honesty and truthfulness before prophethood, so much so that they trusted him with their valuables in times of dispute. These titles of al-Amin (the trustworthy) and as-Sadiq (the truthful) are recorded in the seerah literature, not in the Quran.",
          "He ﷺ disliked the idol worship of his people and used to withdraw to the cave of Hira to reflect, as recorded in the authentic narration of the beginning of the revelation.",
        ],
        refs: [
          q(93, 6, 8),
          q(94, 1, 8),
          seerah(
            "Ibn Hisham, As-Sirah an-Nabawiyyah",
            "The Prophet ﷺ was known among Quraysh as al-Amin (the trustworthy) before prophethood.",
            "Seerah literature is history, not revelation; it is cited here only as biography.",
          ),
          hadith(
            "Sahih al-Bukhari",
            "The narration of the beginning of revelation, reported from 'A'ishah, describes his withdrawal to the cave of Hira.",
            "Book of the Beginning of Revelation (Kitab Bad' al-Wahy). Numbering differs between editions.",
          ),
        ],
      },
      {
        title: "Chapter 2 — The first revelation",
        body: [
          "While he ﷺ was in the cave of Hira, the angel Jibril came to him and asked him to read. He ﷺ replied that he could not read. This happened three times, and then the angel recited: 'Read in the name of your Lord who created — created man from a clinging clot. Read, and your Lord is the most Generous, who taught by the pen, taught man that which he knew not.'",
          "He ﷺ returned to his wife Khadijah trembling and said: 'Wrap me.' She comforted him and reassured him with his good character, truthfulness and care for people. His ﷺ heart was steadied, and the revelation then resumed.",
          "The Quran describes the sight of the messenger in Surah An-Najm: 'The heart did not lie about what it saw. Will you dispute with him over what he sees?' And Surah Al-Qadr mentions the Night of Decree, which is better than a thousand months, on which the angels and the Spirit descend by permission of their Lord.",
        ],
        refs: [
          q(96, 1, 5),
          q(53, 1, 11),
          q(97, 1, 5),
          hadith(
            "Sahih al-Bukhari & Sahih Muslim",
            "The hadith of the beginning of revelation narrated by 'A'ishah: 'The angel came to him and said: Read.'",
            "Kitab Bad' al-Wahy. Numbering differs between editions.",
          ),
        ],
      },
      {
        title: "Chapter 3 — The years of trials in Makkah",
        body: [
          "The message of tawhid was openly proclaimed, and the Quraysh who held power in Makkah rejected it. The believers were tortured, some were killed, and many were forced to migrate to Abyssinia. The Quran addresses the Muslims of that time with a lasting lesson: 'Or do you think that you will enter Paradise while such a trial has not yet come to you as came to those who passed on before you?'",
          "The Prophet ﷺ was commanded to declare the message clearly and to turn away from the idolaters, and he ﷺ was promised that Allah would suffice him against those who mocked him. He ﷺ was patient and never returned abuse with abuse.",
          "The Quran describes a people who were punished for their persecution of believers in Surah Al-Buruj, and it speaks of the relief and expansion that came after hardship: 'Indeed, with hardship comes ease.' The Prophet ﷺ lost his beloved wife Khadijah and his uncle Abu Talib in the same year, known in seerah as the Year of Sorrow.",
        ],
        refs: [q(15, 94), q(2, 214), q(85, 4, 10), q(94, 5, 6), q(6, 33, 34)],
      },
      {
        title: "Chapter 4 — The Hijrah and the building of Madinah",
        body: [
          "The Quraysh plotted to kill the Prophet ﷺ, but Allah planned against them: 'And remember when those who disbelieved plotted against you to restrain you or kill you or expel you. They were plotting and Allah was planning, and Allah is the best of planners.'",
          "He ﷺ left Makkah with Abu Bakr as-Siddiq and stayed in the cave of Thawr, where Allah revealed to him: 'Do not grieve; indeed Allah is with us.' In Madinah the Muslims built the first mosque, the Muhajirun were united with the Ansar, and the constitution of Madinah governed the relations of the Muslims, the Jews and the tribes of the city — a fact recorded in the early history books.",
          "Permission to fight was then granted to those who were fought against because they were wronged: 'For those who have been driven out of their homes without right — only because they say: Our Lord is Allah.' The qiblah was changed from Jerusalem to the Sacred House in Makkah, and the community was tested in the battles of Badr, Uhud and the Trench, all described in the Quran.",
        ],
        refs: [q(8, 30), q(9, 40), q(22, 39, 40), q(2, 144), q(3, 121, 122)],
      },
      {
        title: "Chapter 5 — Mercy, character and the completion of the message",
        body: [
          "The Quran describes the Prophet ﷺ as a mercy: 'And We have not sent you except as a mercy to the worlds.' He ﷺ was told that he is of a great moral character, and the believers were commanded to obey him and to follow his example. His ﷺ gentleness with his followers is itself attributed to Allah's mercy: 'So by mercy from Allah you were lenient with them, and had you been rude and harsh-hearted they would have dispersed from around you.'",
          "He ﷺ was sent with clear proof and guidance to all humanity: 'And We have not sent you except comprehensively to mankind as a bringer of good tidings and a warner.' He ﷺ is the final prophet: 'Muhammad is not the father of any of your men, but the Messenger of Allah and the seal of the prophets.'",
          "In his final pilgrimage he ﷺ delivered the sermon at 'Arafah, and the Quran declares the completion of the religion: 'This day I have perfected for you your religion and completed My favour upon you and have approved for you Islam as your religion.' The Quran instructs him to seek forgiveness for his fault, and tells the believers that the Prophet ﷺ is more caring of them than their own fathers.",
        ],
        refs: [
          q(21, 107),
          q(68, 4),
          q(3, 159),
          q(34, 28),
          q(33, 40),
          q(5, 3),
          q(9, 128),
          q(48, 1, 2),
        ],
      },
    ],
    quiz: [
      {
        question: "What were the first revealed words of the Quran?",
        options: [
          "'Read in the name of your Lord who created'",
          "'O you who covers himself'",
          "'All praise is for Allah'",
          "'Say: He is Allah, one'",
        ],
        answer: 0,
        explanation:
          "The first five verses of Surah Al-Alaq were the first revelation: 'Read in the name of your Lord who created.'",
        refs: [q(96, 1, 5)],
      },
      {
        question: "Who accompanied the Prophet ﷺ in the cave during the Hijrah?",
        options: [
          "Abu Bakr as-Siddiq",
          "'Umar ibn al-Khattab",
          "'Ali ibn Abi Talib",
          "Uthman ibn 'Affan",
        ],
        answer: 0,
        explanation:
          "He ﷺ was with Abu Bakr in the cave, where Allah revealed: 'Do not grieve; indeed Allah is with us.'",
        refs: [q(9, 40)],
      },
      {
        question: "How is the Prophet ﷺ described in Surah Al-Anbiya?",
        options: [
          "A mercy to the worlds",
          "The light of the east",
          "The seal of the scholars",
          "A king of the Arabs",
        ],
        answer: 0,
        explanation:
          "Allah says: 'And We have not sent you except as a mercy to the worlds.'",
        refs: [q(21, 107)],
      },
      {
        question: "What does 'seal of the prophets' mean?",
        options: [
          "He ﷺ is the final prophet after whom no prophet will come",
          "He ﷺ has a physical seal",
          "He ﷺ wrote a book",
          "He ﷺ was the first prophet",
        ],
        answer: 0,
        explanation:
          "The Quran says: 'Muhammad is not the father of any of your men, but the Messenger of Allah and the seal of the prophets.'",
        refs: [q(33, 40)],
      },
      {
        question: "Which verse declares the completion of the religion?",
        options: [
          "'This day I have perfected for you your religion'",
          "'Indeed, the religion in the sight of Allah is Islam'",
          "'And whoever seeks a religion other than Islam'",
          "'Allah is the light of the heavens and the earth'",
        ],
        answer: 0,
        explanation:
          "Surah Al-Ma'idah states: 'This day I have perfected for you your religion and completed My favour upon you.'",
        refs: [q(5, 3)],
      },
      {
        question: "Which companion comforted the Prophet ﷺ after the first revelation?",
        options: ["Khadijah", "'A'ishah", "Fatimah", "Sumayyah"],
        answer: 0,
        explanation:
          "He ﷺ returned to Khadijah saying 'Wrap me,' and she reassured him with his truthfulness and good character, as recorded in the authentic narration of the beginning of revelation.",
        refs: [
          hadith(
            "Sahih al-Bukhari",
            "The hadith of the beginning of revelation from 'A'ishah describes Khadijah's words of comfort.",
            "Kitab Bad' al-Wahy. Numbering differs between editions.",
          ),
        ],
      },
    ],
  },
];

export function getStory(id: string): Story | undefined {
  return stories.find((s) => s.id === id);
}
