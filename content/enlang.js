// English Language: লেসনের তথ্য। প্রতিটি লেসন {id, t: শিরোনাম, s: কী শিখবেন, lvl: গুরুত্ব ১-৩, b: ব্লক}
// ব্লকের ধরন ও আকার: assets/js/lib/blocks.js দেখুন
export default {
  intro: "Vocabulary, preposition আর grammar-এর প্রশ্নে শব্দের মূল (root) আর ব্যবহার বুঝলে অচেনা শব্দেও উত্তর মেলে। প্রতিটি টপিকে আগে নিয়ম, তারপর উদাহরণ, শেষে কুইজ।",
  units: [
    { t: "শব্দমূল দিয়ে Vocabulary", s: "এক root থেকে অনেক শব্দ", lessons: [
      { id: "roots-1", t: "Root: SPEC, DICT, PHIL", s: "দেখা, বলা, ভালোবাসা", lvl: 3, b: [
        {"k":"p","x":"একটা root জানলে পাঁচ-দশটা শব্দের মানে আন্দাজ করা যায়। **spect** মানে দেখা: inspect (ভেতরে দেখা), retrospect (পেছনে দেখা), spectator (যে দেখে)।"},
        {"k":"map","h":"SPEC","s":"দেখা","b":[["Spectator","দর্শক"],["Inspect","খুঁটিয়ে দেখা"],["Retrospect","পেছন ফিরে দেখা"],["Circumspect","চারদিক দেখে চলা, সতর্ক"],["Spectacle","দেখার মতো দৃশ্য"]],"t":"Retro = পেছনে, circum = চারদিকে: উপসর্গ বদলালে দেখার দিক বদলায়।"},
        {"k":"map","h":"DICT","s":"বলা","b":[["Dictate","বলে লেখানো, আদেশ"],["Predict","আগে বলা"],["Contradict","বিপরীত বলা"],["Verdict","সত্য কথা, রায়"],["Edict","ঘোষিত আদেশ"]],"t":"Ver = সত্য, তাই verdict = সত্য কথা, মানে আদালতের রায়।"},
        {"k":"map","h":"PHIL","s":"ভালোবাসা","b":[["Philanthropy","মানুষকে ভালোবাসা, দানশীলতা"],["Philosophy","জ্ঞানকে ভালোবাসা, দর্শন"],["Bibliophile","বইপ্রেমী"],["Philately","ডাকটিকিট সংগ্রহ"],["Philology","ভাষাতত্ত্ব"]],"t":"বিপরীত মূল MIS/MISO = ঘৃণা: philanthropist ↔ misanthrope।"},
        {"k":"quiz","x":[["\"Retrospect\" means",["looking forward","looking back","looking inside","looking around"],1],["\"Benediction\" means",["curse","blessing","speech","order"],1],["A \"philanthropist\" is someone who",["hates mankind","loves mankind","studies stamps","loves wisdom"],1]]},
      ] },
      { id: "roots-2", t: "Root: PATH, OMNI, AMBI, MORT, LOQU, GREG", s: "অনুভূতি, সব, দুই, মৃত্যু, কথা, দল", lvl: 3, b: [
        {"k":"map","h":"PATH","s":"অনুভূতি","b":[["Apathy","অনুভূতিহীনতা, উদাসীনতা"],["Empathy","অন্যের অনুভূতি নিজের মতো বোঝা"],["Sympathy","সহানুভূতি"],["Antipathy","বিতৃষ্ণা, বিরূপতা"],["Pathetic","করুণ"]],"t":"a = নেই, em = ভেতরে, sym = সঙ্গে, anti = বিরুদ্ধে।"},
        {"k":"map","h":"OMNI / AMBI","s":"সব / দুই","b":[["Omnipotent","সর্বশক্তিমান"],["Omniscient","সর্বজ্ঞ"],["Omnivorous","সর্বভুক"],["Ambiguous","দ্ব্যর্থক"],["Ambivalent","দোটানায় থাকা"],["Ambidextrous","দুই হাতেই সমান দক্ষ"]],"t":"potent = শক্তি, scient = জ্ঞান, vor = খাওয়া; আগে omni বসালে \"সব\"।"},
        {"k":"map","h":"MORT","s":"মৃত্যু","b":[["Mortal","মরণশীল"],["Immortal","অমর"],["Mortality","মৃত্যুহার"],["Mortify","লজ্জা দেওয়া (মনে মরে যাওয়া)"],["Mortgage","বন্ধক (মৃত চুক্তি)"]],"t":"Post-mortem = মৃত্যুর পরে; এই একটা শব্দ থেকে পুরো ঝাঁক মনে আসে।"},
        {"k":"map","h":"LOQU / LOC","s":"কথা বলা","b":[["eloquent","সাবলীল, সুবক্তা"],["loquacious","বাচাল"],["soliloquy","মঞ্চে একা নিজের সাথে কথা"],["colloquial","কথ্য"],["circumlocution","ঘুরিয়ে বলা"],["obloquy","নিন্দা, অপবাদ"]],"t":"solo + loqu = একা কথা (soliloquy); circum (চারদিকে) + loqu = ঘুরিয়ে বলা।"},
        {"k":"map","h":"GREG","s":"দল, পাল (flock)","b":[["gregarious","দলপ্রিয়, মিশুক"],["congregate","জড়ো হওয়া"],["segregate","আলাদা করা (দল থেকে বের করা)"],["aggregate","মোট, সমষ্টি"],["egregious","চরম খারাপ (দলের বাইরে, অস্বাভাবিক)"]],"t":"se- = আলাদা, con- = একসাথে, e- = বাইরে। তাই egregious মানে \"দল ছাড়িয়ে যাওয়া\", অর্থাৎ ভয়ানক।"},
        {"k":"quiz","x":[["\"Loquacious\" means",["silent","talkative","wise","angry"],1],["\"Gregarious\" means",["solitary","sociable","greedy","grave"],1],["\"Ambivalent\" means",["certain","having mixed feelings","all-powerful","deathless"],1],["\"Apathy\" means",["sympathy","lack of feeling","deep love","strong anger"],1]]},
      ] },
      { id: "praise-blame", t: "Praise বনাম Criticism", s: "synonym-antonym দলে ভাগ করে", lvl: 2, b: [
        {"k":"map","h":"প্রশংসা বনাম নিন্দা","s":"বিপরীত শব্দের প্রশ্ন","b":[["প্রশংসা","laud, extol, commend, eulogize, accolade (সম্মাননা)"],["নিন্দা","rebuke, censure, reprimand, castigate, deprecate"],["জোড়া","extol ↔ deprecate; commend ↔ censure"],["সাবধান","deprecate মানে অপছন্দ প্রকাশ; depreciate মানে দাম কমা"]],"t":"Synonym চাইলে একই দলের শব্দ, antonym চাইলে অন্য দলের শব্দ খুঁজুন; অর্থ না জানলেও দল চিনলে উত্তর মেলে।"},
        {"k":"quiz","x":[["Synonym of \"extol\"",["condemn","praise","ignore","deny"],1],["Antonym of \"commend\"",["laud","censure","acclaim","applaud"],1],["\"Castigate\" means",["to scold severely","to praise","to forgive","to reward"],0]]},
      ] },
      { id: "confusables", t: "গুলিয়ে যাওয়া শব্দজোড়া", s: "principal/principle থেকে food security/safety", lvl: 3, b: [
        {"k":"table","h":"কাছাকাছি শব্দ, আলাদা মানে","c":["শব্দ","মানে","উদাহরণ"],"r":[["principal / principle","প্রধান, অধ্যক্ষ / নীতি","a man of principle"],["affect / effect","প্রভাবিত করা (verb) / ফল (noun)","The flood affected crops; its effect was severe."],["stationary / stationery","স্থির / লেখার সামগ্রী",""],["complement / compliment","পরিপূরক / প্রশংসা",""],["eminent / imminent","বিশিষ্ট / আসন্ন","an imminent danger"],["council / counsel","পরিষদ / পরামর্শ",""],["ingenious / ingenuous","উদ্ভাবনী / সরল",""],["economic / economical","অর্থনীতি-সংক্রান্ত / মিতব্যয়ী",""],["historic / historical","ঐতিহাসিক গুরুত্বের / ইতিহাস-সংক্রান্ত","a historic victory"],["food security / food safety","সবার জন্য খাদ্যের প্রাপ্যতা ও প্রবেশাধিকার / খাদ্য নিরাপদ ও দূষণমুক্ত কিনা",""],["climate / weather","দীর্ঘমেয়াদি গড় অবস্থা / প্রতিদিনের অবস্থা",""]]},
        {"k":"tip","x":"princip**le** = ru**le** (দুটোই -le)। station**e**ry = **e**nvelope, pap**er** (e আছে, লেখার জিনিস)।"},
        {"k":"quiz","x":[["\"An ___ danger\" (আসন্ন বিপদ)",["eminent","imminent","immanent","emanant"],1],["খাদ্য নিরাপদ ও দূষণমুক্ত কিনা, এর ইংরেজি",["food security","food safety","food sovereignty","food sufficiency"],1],["\"He gave me a ___ on my essay\"",["complement","compliment","complimentary","supplement"],1]]},
      ] },
    ] },
    { t: "Grammar", s: "Preposition, group verb, parts of speech, verb", lessons: [
      { id: "prepositions", t: "Appropriate preposition", s: "যে শব্দের পরে যে preposition", lvl: 3, b: [
        {"k":"table","h":"একই শব্দ, ভিন্ন preposition, ভিন্ন মানে","c":["শব্দ","ব্যবহার"],"r":[["agree","agree **with** a person; agree **to** a proposal; agree **on** a point"],["angry","angry **with** a person; angry **at** something"],["differ","differ **with** (মতভেদ) a person; differ **from** (ভিন্ন) something"],["part","part **from** a person; part **with** a thing"],["die","die **of** a disease; die **from** a wound; die **for** a cause"],["look","look **after** (যত্ন), look **for** (খোঁজা), look **into** (তদন্ত), look **down upon** (অবজ্ঞা)"],["put","put **off** (স্থগিত), put **up with** (সহ্য), put **out** (নেভানো)"],["call","call **off** (বাতিল), call **on** (দেখা করা), call **for** (দাবি করা)"]]},
        {"k":"facts","h":"স্থির preposition (মুখস্থ)","x":[["abide","by (a rule)"],["accused","of"],["charged","with"],["congratulate","on"],["comply","with"],["deprived","of"],["indifferent","to"],["prefer","to (I prefer tea to coffee)"],["senior / junior / superior","to"],["insist","on"],["conversant","with"],["averse","to"]]},
        {"k":"trap","x":"**prefer A to B**, than নয়। **senior to**, than নয়। Latin থেকে আসা -ior শব্দের পরে সবসময় **to**।"},
        {"k":"quiz","x":[["I agree ___ your proposal.",["with","to","on","at"],1],["He died ___ cholera.",["from","of","by","with"],1],["The meeting was called ___ due to rain.",["on","off","for","up"],1],["He is senior ___ me.",["than","to","from","of"],1],["She is charged ___ theft.",["of","with","for","about"],1]]},
      ] },
      { id: "parts-of-speech", t: "Parts of speech: কাজ দেখে চেনা", s: "একই শব্দ ভিন্ন বাক্যে ভিন্ন part of speech", lvl: 3, b: [
        {"k":"steps","h":"কীভাবে চিনবেন","x":[["শব্দটা কী করছে দেখুন","নাম বোঝালে noun, কাজ বোঝালে verb, গুণ বোঝালে adjective, verb/adjective-কে বিশেষিত করলে adverb।","He runs **fast** (adverb); a **fast** train (adjective)"],["-ing শব্দ","subject বা object হলে gerund (noun-এর কাজ); noun-কে বিশেষিত করলে participle (adjective)।","**Swimming** is good (gerund); a **falling** leaf (participle)"],["বাক্যে সম্পর্ক বোঝালে preposition","noun/pronoun-এর আগে বসে সম্পর্ক বোঝায়।","**including** taxes, **regarding** the matter"],["দুই বাক্য জুড়লে conjunction","since, because, though, unless…","**Since** you are here, stay."]]},
        {"k":"quiz","x":[["\"He works hard.\" এখানে hard",["adjective","adverb","noun","verb"],1],["\"Walking is a good exercise.\" এখানে walking",["participle","gerund","verb","adjective"],1],["\"The price, including VAT, is 500.\" including",["verb","preposition","gerund","adverb"],1]]},
      ] },
      { id: "idioms-en", t: "Idioms and phrases", s: "প্রিলিতে বারবার আসা idiom", lvl: 2, b: [
        {"k":"pairs","h":"Idiom → meaning","x":[["A bolt from the blue","হঠাৎ বিপদ"],["At sixes and sevens","বিশৃঙ্খল"],["Bad blood","শত্রুতা"],["Bell the cat","বিপজ্জনক কাজের দায়িত্ব নেওয়া"],["Crocodile tears","মায়াকান্না"],["Cry for the moon","অসম্ভব কিছু চাওয়া"],["A white elephant","ব্যয়বহুল কিন্তু অকাজের জিনিস"],["Achilles' heel","দুর্বল জায়গা"],["Red-letter day","স্মরণীয় দিন"],["Herculean task","অত্যন্ত কঠিন কাজ"],["Apple of discord","বিবাদের কারণ"],["Break the ice","নীরবতা ভাঙা"]]},
        {"k":"quiz","x":[["\"A white elephant\" means",["a rare animal","a costly but useless possession","a peace symbol","a big success"],1],["\"Achilles' heel\" means",["strong point","weak point","hard work","quick escape"],1],["\"Bad blood\" means",["illness","enmity","bad luck","injury"],1]]},
      ] },
      { id: "strong-words", t: "\"very\" ছাড়া জোরালো শব্দ", s: "লিখিতে ভাষা উন্নত করতে", lvl: 1, b: [
        {"k":"table","h":"very + সাধারণ শব্দ → এক শব্দে","c":["very ...","বদলে লিখুন"],"r":[["very big","enormous, massive"],["very small","minute, tiny"],["very important","crucial, vital"],["very bad","dreadful, atrocious"],["very good","excellent, superb"],["very tired","exhausted"],["very happy","delighted, elated"],["very poor","destitute, impoverished"],["very old","ancient, antique"],["very clear","obvious, evident"]]},
        {"k":"quiz","x":[["\"very poor\" এর এক শব্দ",["frugal","destitute","modest","humble"],1],["\"very tired\"",["exhausted","lazy","sleepy","dull"],0]]},
      ] },
    ] },
  ],
};
