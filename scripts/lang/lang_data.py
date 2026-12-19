# Beginner course content for NariPath's language lessons.
# Every phrase: target text | Bangla-letter pronunciation | romanisation (ja, zh only).
# The speaker is a woman: feminine forms are used where a language marks them.
UNITS = [
 ("basics", "Getting started", "শুরু করি", "hello", [
  ("b1", "Hello", "শুভেচ্ছা (হ্যালো)"), ("b2", "Thank you", "ধন্যবাদ"), ("b3", "Yes", "হ্যাঁ"), ("b4", "No", "না"),
  ("b5", "Please", "দয়া করে"), ("b6", "Sorry", "দুঃখিত"), ("b7", "I don't understand", "আমি বুঝতে পারছি না"),
  ("b8", "Please speak slowly", "দয়া করে আস্তে বলুন"), ("b9", "My name is Amina", "আমার নাম আমিনা"), ("b10", "I am from Bangladesh", "আমি বাংলাদেশ থেকে এসেছি")]),
 ("numbers", "Numbers and money", "সংখ্যা ও টাকা", "coins", [
  ("n1", "1", "১ (এক)"), ("n2", "2", "২ (দুই)"), ("n3", "3", "৩ (তিন)"), ("n4", "4", "৪ (চার)"), ("n5", "5", "৫ (পাঁচ)"),
  ("n6", "6", "৬ (ছয়)"), ("n7", "7", "৭ (সাত)"), ("n8", "8", "৮ (আট)"), ("n9", "9", "৯ (নয়)"), ("n10", "10", "১০ (দশ)"),
  ("n20", "20", "২০ (বিশ)"), ("n50", "50", "৫০ (পঞ্চাশ)"), ("n100", "100", "১০০ (একশো)"), ("n1000", "1000", "১০০০ (এক হাজার)")]),
 ("work", "At work", "কাজের সময়", "house", [
  ("w1", "What should I do?", "আমি কী করব?"), ("w2", "I have finished", "আমার কাজ শেষ"), ("w3", "Where is it?", "এটা কোথায়?"),
  ("w4", "I will clean the room", "আমি ঘর পরিষ্কার করব"), ("w5", "I will cook", "আমি রান্না করব"), ("w6", "Please show me", "দয়া করে আমাকে দেখান"),
  ("w7", "Please wait a moment", "দয়া করে একটু অপেক্ষা করুন"), ("w8", "OK, I understand", "ঠিক আছে, বুঝেছি")]),
 ("daily", "Daily needs", "দৈনন্দিন প্রয়োজন", "glass", [
  ("d1", "Water", "পানি"), ("d2", "Food", "খাবার"), ("d3", "Where is the toilet?", "টয়লেট কোথায়?"), ("d4", "I am hungry", "আমার ক্ষুধা লেগেছে"),
  ("d5", "I am tired", "আমি ক্লান্ত"), ("d6", "I need to rest", "আমার বিশ্রাম দরকার"), ("d7", "How much is this?", "এটার দাম কত?")]),
 ("health", "Health", "স্বাস্থ্য", "clinic", [
  ("h1", "I am sick", "আমি অসুস্থ"), ("h2", "It hurts here", "এখানে ব্যথা করছে"), ("h3", "I have a fever", "আমার জ্বর"),
  ("h4", "I need a doctor", "আমার ডাক্তার দরকার"), ("h5", "Medicine", "ওষুধ"), ("h6", "Hospital", "হাসপাতাল")]),
 ("money", "Pay and rights", "বেতন ও অধিকার", "wallet", [
  ("m1", "Salary", "বেতন"), ("m2", "When is payday?", "বেতন কবে দেবেন?"), ("m3", "I have not been paid", "আমি বেতন পাইনি"),
  ("m4", "Day off", "ছুটির দিন"), ("m5", "I want my day off", "আমি আমার ছুটির দিন চাই"), ("m6", "Please give me my passport", "দয়া করে আমার পাসপোর্ট আমাকে দিন"),
  ("m7", "Contract", "চুক্তিপত্র"), ("m8", "This is not in my contract", "এটা আমার চুক্তিপত্রে নেই")]),
 ("safety", "Safety", "নিরাপত্তা", "shield", [
  ("s1", "Help!", "বাঁচান!"), ("s2", "Please call the police", "দয়া করে পুলিশ ডাকুন"), ("s3", "Don't touch me", "আমাকে ছোঁবেন না"),
  ("s4", "Stop!", "থামুন!"), ("s5", "I want to call my family", "আমি আমার পরিবারকে ফোন করতে চাই"),
  ("s6", "Where is the Bangladesh Embassy?", "বাংলাদেশ দূতাবাস কোথায়?"), ("s7", "I want to go home", "আমি দেশে ফিরতে চাই"), ("s8", "I need help", "আমার সাহায্য দরকার")]),
]

T = {}
T["ar"] = """b1|السَّلَامُ عَلَيْكُمْ|আস-সালামু আলাইকুম
b2|شُكْرًا|শুকরান
b3|نَعَمْ|নাআম
b4|لَا|লা
b5|مِنْ فَضْلِكَ|মিন ফাদ্‌লিক
b6|آسِفَة|আসিফা
b7|أَنَا لَا أَفْهَمُ|আনা লা আফহাম
b8|تَكَلَّمْ بِبُطْءٍ مِنْ فَضْلِكَ|তাকাল্লাম বিবুত্‌ইন মিন ফাদ্‌লিক
b9|اِسْمِي أَمِينَة|ইসমি আমিনা
b10|أَنَا مِنْ بَنْغْلَادِيش|আনা মিন বাংলাদেশ
n1|وَاحِد|ওয়াহিদ
n2|اِثْنَان|ইসনান
n3|ثَلَاثَة|সালাসা
n4|أَرْبَعَة|আরবাআ
n5|خَمْسَة|খামসা
n6|سِتَّة|সিত্তা
n7|سَبْعَة|সাবআ
n8|ثَمَانِيَة|সামানিয়া
n9|تِسْعَة|তিসআ
n10|عَشَرَة|আশারা
n20|عِشْرُون|ইশরুন
n50|خَمْسُون|খামসুন
n100|مِائَة|মিআ
n1000|أَلْف|আল্‌ফ
w1|مَاذَا أَفْعَلُ؟|মাযা আফআল?
w2|اِنْتَهَيْتُ|ইনতাহাইতু
w3|أَيْنَ هُوَ؟|আইনা হুয়া?
w4|سَأُنَظِّفُ الْغُرْفَةَ|সাউনাজ্জিফুল গুরফা
w5|سَأَطْبُخُ|সাআত্‌বুখ
w6|أَرِنِي مِنْ فَضْلِكَ|আরিনি মিন ফাদ্‌লিক
w7|لَحْظَةً مِنْ فَضْلِكَ|লাহজাতান মিন ফাদ্‌লিক
w8|حَسَنًا، فَهِمْتُ|হাসানান, ফাহিমতু
d1|مَاء|মা-আ
d2|طَعَام|তাআম
d3|أَيْنَ الْحَمَّامُ؟|আইনাল হাম্মাম?
d4|أَنَا جَائِعَة|আনা জাইআ
d5|أَنَا مُتْعَبَة|আনা মুতআবা
d6|أَحْتَاجُ إِلَى الرَّاحَةِ|আহতাজু ইলার রাহা
d7|بِكَمْ هَذَا؟|বিকাম হাযা?
h1|أَنَا مَرِيضَة|আনা মারিদা
h2|يُؤْلِمُنِي هُنَا|ইউলিমুনি হুনা
h3|عِنْدِي حُمَّى|ইনদি হুম্মা
h4|أَحْتَاجُ إِلَى طَبِيبٍ|আহতাজু ইলা তাবিব
h5|دَوَاء|দাওয়া
h6|مُسْتَشْفَى|মুসতাশফা
m1|رَاتِب|রাতিব
m2|مَتَى يَوْمُ الرَّاتِبِ؟|মাতা ইয়াওমুর রাতিব?
m3|لَمْ أَسْتَلِمْ رَاتِبِي|লাম আসতালিম রাতিবি
m4|يَوْمُ إِجَازَةٍ|ইয়াওমু ইজাযা
m5|أُرِيدُ يَوْمَ إِجَازَتِي|উরিদু ইয়াওমা ইজাযাতি
m6|أَعْطِنِي جَوَازَ سَفَرِي مِنْ فَضْلِكَ|আ'তিনি জাওয়াযা সাফারি মিন ফাদ্‌লিক
m7|عَقْد|আক্‌দ
m8|هَذَا لَيْسَ فِي عَقْدِي|হাযা লাইসা ফি আক্‌দি
s1|سَاعِدُونِي!|সাইদুনি!
s2|اُطْلُبُوا الشُّرْطَةَ مِنْ فَضْلِكُمْ|উতলুবুশ শুরতা মিন ফাদ্‌লিকুম
s3|لَا تَلْمِسْنِي|লা তালমিসনি
s4|تَوَقَّفْ!|তাওয়াক্কাফ!
s5|أُرِيدُ أَنْ أَتَّصِلَ بِعَائِلَتِي|উরিদু আন আত্তাসিলা বিআইলাতি
s6|أَيْنَ سِفَارَةُ بَنْغْلَادِيش؟|আইনা সিফারাতু বাংলাদেশ?
s7|أُرِيدُ أَنْ أَعُودَ إِلَى بَلَدِي|উরিদু আন আউদা ইলা বালাদি
s8|أَحْتَاجُ إِلَى مُسَاعَدَةٍ|আহতাজু ইলা মুসাআদা"""

T["ja"] = """b1|こんにちは|কোন্নিচিওয়া|konnichiwa
b2|ありがとうございます|আরিগাতো গোজাইমাস|arigatō gozaimasu
b3|はい|হাই|hai
b4|いいえ|ইইএ|iie
b5|おねがいします|ওনেগাই শিমাস|onegai shimasu
b6|すみません|সুমিমাসেন|sumimasen
b7|わかりません|ওয়াকারিমাসেন|wakarimasen
b8|ゆっくり話してください|ইউক্কুরি হানাশিতে কুদাসাই|yukkuri hanashite kudasai
b9|わたしの名前はアミナです|ওয়াতাশি নো নামায়ে ওয়া আমিনা দেস|watashi no namae wa Amina desu
b10|バングラデシュから来ました|বাংগুরাদেশু কারা কিমাশিতা|Banguradeshu kara kimashita
n1|いち|ইচি|ichi
n2|に|নি|ni
n3|さん|সান|san
n4|よん|ইয়োন|yon
n5|ご|গো|go
n6|ろく|রোকু|roku
n7|なな|নানা|nana
n8|はち|হাচি|hachi
n9|きゅう|কিউ|kyū
n10|じゅう|জু|jū
n20|にじゅう|নিজু|nijū
n50|ごじゅう|গোজু|gojū
n100|ひゃく|হিয়াকু|hyaku
n1000|せん|সেন|sen
w1|何をしますか？|নানি ও শিমাস কা?|nani o shimasu ka?
w2|終わりました|ওয়ারিমাশিতা|owarimashita
w3|どこですか？|দোকো দেস কা?|doko desu ka?
w4|部屋を掃除します|হেয়া ও সোজি শিমাস|heya o sōji shimasu
w5|料理をします|রিওরি ও শিমাস|ryōri o shimasu
w6|見せてください|মিসেতে কুদাসাই|misete kudasai
w7|ちょっと待ってください|চোত্তো মাত্তে কুদাসাই|chotto matte kudasai
w8|はい、わかりました|হাই, ওয়াকারিমাশিতা|hai, wakarimashita
d1|水|মিজু|mizu
d2|食べ物|তাবেমোনো|tabemono
d3|トイレはどこですか？|তোইরে ওয়া দোকো দেস কা?|toire wa doko desu ka?
d4|おなかがすきました|ওনাকা গা সুকিমাশিতা|onaka ga sukimashita
d5|つかれました|ৎসুকারেমাশিতা|tsukaremashita
d6|休みたいです|ইয়াসুমিতাই দেস|yasumitai desu
d7|これはいくらですか？|কোরে ওয়া ইকুরা দেস কা?|kore wa ikura desu ka?
h1|気分が悪いです|কিবুন গা ওয়ারুই দেস|kibun ga warui desu
h2|ここが痛いです|কোকো গা ইতাই দেস|koko ga itai desu
h3|熱があります|নেৎসু গা আরিমাস|netsu ga arimasu
h4|医者が必要です|ইশা গা হিৎসুইয়ো দেস|isha ga hitsuyō desu
h5|薬|কুসুরি|kusuri
h6|病院|বিয়োইন|byōin
m1|給料|কিউরিও|kyūryō
m2|給料日はいつですか？|কিউরিওবি ওয়া ইৎসু দেস কা?|kyūryōbi wa itsu desu ka?
m3|給料をもらっていません|কিউরিও ও মোরাত্তে ইমাসেন|kyūryō o moratte imasen
m4|休みの日|ইয়াসুমি নো হি|yasumi no hi
m5|休みの日がほしいです|ইয়াসুমি নো হি গা হোশিই দেস|yasumi no hi ga hoshii desu
m6|パスポートを返してください|পাসুপোতো ও কায়েশিতে কুদাসাই|pasupōto o kaeshite kudasai
m7|契約|কেইয়াকু|keiyaku
m8|これは契約にありません|কোরে ওয়া কেইয়াকু নি আরিমাসেন|kore wa keiyaku ni arimasen
s1|助けて！|তাসুকেতে!|tasukete!
s2|警察を呼んでください|কেইসাৎসু ও ইয়োন্দে কুদাসাই|keisatsu o yonde kudasai
s3|さわらないでください|সাওয়ারানাইদে কুদাসাই|sawaranaide kudasai
s4|やめてください！|ইয়ামেতে কুদাসাই!|yamete kudasai!
s5|家族に電話したいです|কাজোকু নি দেনওয়া শিতাই দেস|kazoku ni denwa shitai desu
s6|バングラデシュ大使館はどこですか？|বাংগুরাদেশু তাইশিকান ওয়া দোকো দেস কা?|Banguradeshu taishikan wa doko desu ka?
s7|国に帰りたいです|কুনি নি কায়েরিতাই দেস|kuni ni kaeritai desu
s8|助けが必要です|তাসুকে গা হিৎসুইয়ো দেস|tasuke ga hitsuyō desu"""

T["en"] = """b1|Hello|হ্যালো
b2|Thank you|থ্যাংক ইউ
b3|Yes|ইয়েস
b4|No|নো
b5|Please|প্লিজ
b6|Sorry|সরি
b7|I don't understand|আই ডোন্ট আন্ডারস্ট্যান্ড
b8|Please speak slowly|প্লিজ স্পিক স্লোলি
b9|My name is Amina|মাই নেম ইজ আমিনা
b10|I am from Bangladesh|আই অ্যাম ফ্রম বাংলাদেশ
n1|one|ওয়ান
n2|two|টু
n3|three|থ্রি
n4|four|ফোর
n5|five|ফাইভ
n6|six|সিক্স
n7|seven|সেভেন
n8|eight|এইট
n9|nine|নাইন
n10|ten|টেন
n20|twenty|টোয়েন্টি
n50|fifty|ফিফটি
n100|one hundred|ওয়ান হান্ড্রেড
n1000|one thousand|ওয়ান থাউজ্যান্ড
w1|What should I do?|হোয়াট শুড আই ডু?
w2|I have finished|আই হ্যাভ ফিনিশড
w3|Where is it?|হোয়্যার ইজ ইট?
w4|I will clean the room|আই উইল ক্লিন দ্য রুম
w5|I will cook|আই উইল কুক
w6|Please show me|প্লিজ শো মি
w7|Please wait a moment|প্লিজ ওয়েট আ মোমেন্ট
w8|OK, I understand|ওকে, আই আন্ডারস্ট্যান্ড
d1|Water|ওয়াটার
d2|Food|ফুড
d3|Where is the toilet?|হোয়্যার ইজ দ্য টয়লেট?
d4|I am hungry|আই অ্যাম হাংরি
d5|I am tired|আই অ্যাম টায়ার্ড
d6|I need to rest|আই নিড টু রেস্ট
d7|How much is this?|হাউ মাচ ইজ দিস?
h1|I am sick|আই অ্যাম সিক
h2|It hurts here|ইট হার্টস হিয়ার
h3|I have a fever|আই হ্যাভ আ ফিভার
h4|I need a doctor|আই নিড আ ডক্টর
h5|Medicine|মেডিসিন
h6|Hospital|হসপিটাল
m1|Salary|স্যালারি
m2|When is payday?|হোয়েন ইজ পে-ডে?
m3|I have not been paid|আই হ্যাভ নট বিন পেইড
m4|Day off|ডে অফ
m5|I want my day off|আই ওয়ান্ট মাই ডে অফ
m6|Please give me my passport|প্লিজ গিভ মি মাই পাসপোর্ট
m7|Contract|কন্ট্র্যাক্ট
m8|This is not in my contract|দিস ইজ নট ইন মাই কন্ট্র্যাক্ট
s1|Help!|হেল্প!
s2|Please call the police|প্লিজ কল দ্য পুলিশ
s3|Don't touch me|ডোন্ট টাচ মি
s4|Stop!|স্টপ!
s5|I want to call my family|আই ওয়ান্ট টু কল মাই ফ্যামিলি
s6|Where is the Bangladesh Embassy?|হোয়্যার ইজ দ্য বাংলাদেশ এমব্যাসি?
s7|I want to go home|আই ওয়ান্ট টু গো হোম
s8|I need help|আই নিড হেল্প"""

T["zh"] = """b1|你好|নি হাও|nǐ hǎo
b2|谢谢|শিয়েশিয়ে|xièxie
b3|是的|শি দ্য|shì de
b4|不是|বু শি|bú shì
b5|请|ছিং|qǐng
b6|对不起|দুইবুছি|duìbuqǐ
b7|我听不懂|ওয়ো থিং বু দোং|wǒ tīng bu dǒng
b8|请说慢一点|ছিং শুও মান ই-দিয়েন|qǐng shuō màn yìdiǎn
b9|我叫阿米娜|ওয়ো জিয়াও আমিনা|wǒ jiào Āmǐnà
b10|我来自孟加拉国|ওয়ো লাই-জ্‌ মংজিয়ালাগুও|wǒ láizì Mèngjiālāguó
n1|一|ই|yī
n2|二|আর|èr
n3|三|সান|sān
n4|四|স্‌|sì
n5|五|উ|wǔ
n6|六|লিউ|liù
n7|七|ছি|qī
n8|八|বা|bā
n9|九|জিউ|jiǔ
n10|十|শ্‌|shí
n20|二十|আর-শ্‌|èrshí
n50|五十|উ-শ্‌|wǔshí
n100|一百|ই-বাই|yìbǎi
n1000|一千|ই-ছিয়েন|yìqiān
w1|我该做什么？|ওয়ো গাই জুও শেনমা?|wǒ gāi zuò shénme?
w2|我做完了|ওয়ো জুও ওয়ান লা|wǒ zuò wán le
w3|在哪里？|জাই না-লি?|zài nǎlǐ?
w4|我来打扫房间|ওয়ো লাই দা-সাও ফাং-জিয়েন|wǒ lái dǎsǎo fángjiān
w5|我来做饭|ওয়ো লাই জুও-ফান|wǒ lái zuòfàn
w6|请给我看看|ছিং গেই ওয়ো খান-খান|qǐng gěi wǒ kànkan
w7|请等一下|ছিং দং ই-শিয়া|qǐng děng yíxià
w8|好的，我明白了|হাও দ্য, ওয়ো মিং-বাই লা|hǎo de, wǒ míngbai le
d1|水|শুই|shuǐ
d2|食物|শ্‌-উ|shíwù
d3|厕所在哪里？|ছ্য-সুও জাই না-লি?|cèsuǒ zài nǎlǐ?
d4|我饿了|ওয়ো এ লা|wǒ è le
d5|我累了|ওয়ো লেই লা|wǒ lèi le
d6|我需要休息|ওয়ো শু-ইয়াও শিউ-শি|wǒ xūyào xiūxi
d7|这个多少钱？|জে-গা দুও-শাও ছিয়েন?|zhège duōshao qián?
h1|我生病了|ওয়ো শং-বিং লা|wǒ shēngbìng le
h2|这里疼|জে-লি থং|zhèlǐ téng
h3|我发烧了|ওয়ো ফা-শাও লা|wǒ fāshāo le
h4|我需要看医生|ওয়ো শু-ইয়াও খান ই-শং|wǒ xūyào kàn yīshēng
h5|药|ইয়াও|yào
h6|医院|ই-ইউয়েন|yīyuàn
m1|工资|গোং-জ্‌|gōngzī
m2|什么时候发工资？|শেনমা শ্‌-হৌ ফা গোং-জ্‌?|shénme shíhou fā gōngzī?
m3|我没有拿到工资|ওয়ো মেই-ইয়ৌ না-দাও গোং-জ্‌|wǒ méiyǒu nádào gōngzī
m4|休息日|শিউ-শি-র্‌|xiūxirì
m5|我想要我的休息日|ওয়ো শিয়াং ইয়াও ওয়ো দ্য শিউ-শি-র্‌|wǒ xiǎng yào wǒ de xiūxirì
m6|请把护照还给我|ছিং বা হু-জাও হুয়ান গেই ওয়ো|qǐng bǎ hùzhào huán gěi wǒ
m7|合同|হ্য-থোং|hétong
m8|这不在我的合同里|জে বু জাই ওয়ো দ্য হ্য-থোং লি|zhè bú zài wǒ de hétong lǐ
s1|救命！|জিউ-মিং!|jiùmìng!
s2|请叫警察|ছিং জিয়াও জিং-ছা|qǐng jiào jǐngchá
s3|别碰我|বিয়ে ফং ওয়ো|bié pèng wǒ
s4|住手！|জু-শৌ!|zhùshǒu!
s5|我想给家人打电话|ওয়ো শিয়াং গেই জিয়া-রেন দা দিয়েন-হুয়া|wǒ xiǎng gěi jiārén dǎ diànhuà
s6|孟加拉国大使馆在哪里？|মংজিয়ালাগুও দা-শ্‌-গুয়ান জাই না-লি?|Mèngjiālāguó dàshǐguǎn zài nǎlǐ?
s7|我想回国|ওয়ো শিয়াং হুই-গুও|wǒ xiǎng huíguó
s8|我需要帮助|ওয়ো শু-ইয়াও বাং-জু|wǒ xūyào bāngzhù"""

T["fr"] = """b1|Bonjour|বোঁজুর
b2|Merci|মেরসি
b3|Oui|উই
b4|Non|নোঁ
b5|S'il vous plaît|সিল ভু প্লে
b6|Désolée|দেজোলে
b7|Je ne comprends pas|ঝ্য ন্য কোঁপ্রঁ পা
b8|Parlez lentement, s'il vous plaît|পারলে লঁতমঁ, সিল ভু প্লে
b9|Je m'appelle Amina|ঝ্য মাপেল আমিনা
b10|Je viens du Bangladesh|ঝ্য ভিয়াঁ দ্যু বাংলাদেশ
n1|un|আঁ
n2|deux|দ্যো
n3|trois|ত্রোয়া
n4|quatre|কাত্র
n5|cinq|সাঁক
n6|six|সিস
n7|sept|সেত
n8|huit|উইত
n9|neuf|ন্যফ
n10|dix|দিস
n20|vingt|ভাঁ
n50|cinquante|সাঁকঁত
n100|cent|সঁ
n1000|mille|মিল
w1|Qu'est-ce que je dois faire ?|কেস্‌ক্য ঝ্য দোয়া ফের?
w2|J'ai fini|ঝে ফিনি
w3|C'est où ?|সে উ?
w4|Je vais nettoyer la chambre|ঝ্য ভে নেতোয়াইয়ে লা শাঁব্‌র
w5|Je vais cuisiner|ঝ্য ভে কুইজিনে
w6|Montrez-moi, s'il vous plaît|মোঁত্রে-মোয়া, সিল ভু প্লে
w7|Un moment, s'il vous plaît|আঁ মোমঁ, সিল ভু প্লে
w8|D'accord, je comprends|দাকর, ঝ্য কোঁপ্রঁ
d1|De l'eau|দ্য লো
d2|De la nourriture|দ্য লা নুরিত্যুর
d3|Où sont les toilettes ?|উ সোঁ লে তোয়ালেত?
d4|J'ai faim|ঝে ফাঁ
d5|Je suis fatiguée|ঝ্য সুই ফাতিগে
d6|J'ai besoin de me reposer|ঝে বেজোয়াঁ দ্য ম্য রপোজে
d7|C'est combien ?|সে কোঁবিয়াঁ?
h1|Je suis malade|ঝ্য সুই মালাদ
h2|J'ai mal ici|ঝে মাল ইসি
h3|J'ai de la fièvre|ঝে দ্য লা ফিয়েভ্‌র
h4|J'ai besoin d'un médecin|ঝে বেজোয়াঁ দাঁ মেদসাঁ
h5|Un médicament|আঁ মেদিকামঁ
h6|L'hôpital|লোপিতাল
m1|Le salaire|ল্য সালের
m2|Quand est le jour de paie ?|কঁ এ ল্য ঝুর দ্য পে?
m3|Je n'ai pas été payée|ঝ্য নে পা এতে পেইয়ে
m4|Un jour de congé|আঁ ঝুর দ্য কোঁঝে
m5|Je veux mon jour de congé|ঝ্য ভ্যো মোঁ ঝুর দ্য কোঁঝে
m6|Rendez-moi mon passeport, s'il vous plaît|রঁদে-মোয়া মোঁ পাসপর, সিল ভু প্লে
m7|Le contrat|ল্য কোঁত্রা
m8|Ce n'est pas dans mon contrat|স্য নে পা দঁ মোঁ কোঁত্রা
s1|Au secours !|ও স্যকুর!
s2|Appelez la police, s'il vous plaît|আপলে লা পোলিস, সিল ভু প্লে
s3|Ne me touchez pas|ন্য ম্য তুশে পা
s4|Arrêtez !|আরেতে!
s5|Je veux appeler ma famille|ঝ্য ভ্যো আপলে মা ফামিই
s6|Où est l'ambassade du Bangladesh ?|উ এ লাঁবাসাদ দ্যু বাংলাদেশ?
s7|Je veux rentrer chez moi|ঝ্য ভ্যো রঁত্রে শে মোয়া
s8|J'ai besoin d'aide|ঝে বেজোয়াঁ দেদ"""

def parse():
    ids = [i[0] for u in UNITS for i in u[4]]
    out = {}
    for code, txt in T.items():
        rows = {}
        for line in txt.strip().split("\n"):
            parts = line.split("|")
            rows[parts[0]] = parts[1:]
        missing = [i for i in ids if i not in rows]
        extra = [k for k in rows if k not in ids]
        assert not missing and not extra, (code, missing, extra)
        out[code] = rows
    return out

if __name__ == "__main__":
    d = parse()
    print({k: len(v) for k, v in d.items()}, "items per language:", sum(len(u[4]) for u in UNITS))
