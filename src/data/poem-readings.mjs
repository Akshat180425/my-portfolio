// Separate readings keep the original text and English closing stanzas intact.
// Blank lines divide stanzas. Each line corresponds to a line of the Hindi text.
const readings = {
  hijr: {
    roman: `Main khud chala jaaunga, tera sukoon barkaraar rahe,
Chura loonga ye aankhein, tera sukoon barkaraar rahe.
Jo harf dil se zabaan tak aa na paaye kabhi,
Unhein dil hi mein chhupa loonga, tera sukoon barkaraar rahe.
Sajaaya toh tha is dil ko tere hi rehne ki khaatir,
Is banjar zameen par baarishein jo ki thiin tune kabhi.
Main woh ghataayein hata loonga, ye dil samjha loonga,
Main hijr apna loonga, tera sukoon barkaraar rahe,
Main khud chala jaaunga, tera sukoon barkaraar rahe.

Haan tu jeet gayi, main haar gaya!
Tu jaa rahi mere sapnon ko kuchalte hue magar,
Khush rahe tu jin bhi baahon ko rakhne ki ijaazat de,
Woh baahein tere qaabil hon,
Woh aankhein jinhein teri deed ki aadat ho jaayegi,
Woh aankhein tere qaabil hon,
Woh honth jinhein tere rukhsaar choomne ka haq ho,
Woh honth tere qaabil hon,
Woh haath jo teri mulaayam zulfon ka safar kare,
Woh haath tere qaabil hon,
Magar un haathon ko ek martaba dekhna zaroor chaahoonga main,
Dhoondhoonga lakeerein do jaa kar milti kahaan hain,
Jis ke kaaran mera pindaar imroz zinda nahin,
Jaanoonga woh kali jaa kar khilti kahaan hai.
Ye bhare safar-e-aalam jhooth ko sach maana hai,
Zara aur jata loonga, tera sukoon barkaraar rahe,
Main khud chala jaaunga, tera sukoon barkaraar rahe,
Main hijr apna loonga, tera sukoon barkaraar rahe.`,
    reflection: [
      "There is a quiet tragedy in a love that chooses its own absence for the beloved’s peace. The heart, once a barren land brought to life by another’s rains, must now persuade itself to endure the drought again, concealing its unspoken confessions and dismantling the very home it had built for someone who will never inhabit it.",
      "Yet beneath the grace of this surrender lies the anguish of a defeated heart. It wishes the beloved tenderness in another’s embrace, even as it wonders what the lines of another’s palms possessed that its own were denied. For how does one reconcile the sincerity of a lifetime’s wishes with the cruelty of a destiny that grants them to someone else?",
      "Perhaps the most agonising farewell is not the one in which love ceases to exist, but the one in which it must learn to exist in silence, where longing becomes a solitary inheritance, grief an unspoken companion, and the beloved’s happiness the last surviving prayer of a heart that no longer has a place in her world.",
    ],
  },
  lost: {
    reflection: [
      "Absence has a peculiar way of making itself present. An empty chair, a familiar path, or an innocent question can awaken an entire world of recollections. Places cease to be merely places; they become silent custodians of the laughter, affection, and companionship they once witnessed.",
      "The mind, in its attempts to escape remembrance, finds itself returning to the very memories it seeks to evade. Even the simplest pleasures lose their essence, for perhaps their beauty never resided entirely within them, but in the souls with whom they were shared. And when the world continues to recognise us in relation to those who are absent, we are reminded of how profoundly our identities have become intertwined.",
      "Yet beneath this melancholy lies a quiet willingness to remain lost. There is no resentment towards these recollections, for the sorrow they awaken is also a testament to the happiness they preserve.",
      "Perhaps some memories are not meant to be escaped, nor some absences meant to be overcome. Like flowers blooming in the shadows, they continue to inhabit the quieter corners of our existence, reminding us that companionship need not always be a matter of physical presence. Sometimes, to lose oneself in the remembrance of others is simply another way of being with them.",
    ],
  },
  'aaj-aur-kal': {
    roman: `Aaj ki mulaaqaaton aur kal ki yaadon mein,
Ye aaj-kal ka waqt kuch is tarah beeta hai,
Ki waqt ke baare mein mein socha toh waqt ka ikhtiyaar na raha,
Aur waqt ke is khel mein waqt se na haara ho,
Aisa hamaare dil ka koi taar na raha.

Ki in guzre lamhon mein humne hai paaya
Ek apna, koi pyaara aur woh madhur saaya.
Har woh pal, har lamha, ek oj-sa phailaaya,
Inhi ne toh hamaara har din banaaya.
Haan maana, samay se bandhe hain hum,
Kuch is tarah bichhe hain aaj raaste,
Par yaad aayega woh sahaara,
Yaad aayengi woh baatein,
Yaad aayengi woh mastiyaan aur aapke pyaar ki chhaaya,
Aur woh madhur saaya.

Haan! Ab manzilein jald hi alag ho jaayengi,
Kehne ko vaadon ki baatein,
Sab kahaan hi sach ho paayengi,
Sang rahegi toh bas inhi baaton ki maaya,
Aur hum muskuraayenge us dilkash sitaare ki yaad mein,
Lagega aaj unhein bhi koi lamha yaad aaya hoga,
Kuch bandhi hui-si dil ki doron ne harkat ki hogi,
Kahin Khuda ne aaj hum par barkat ki hogi.
Bas inhi khayaalon ka sahaara hoga,
Kadaachit koi hamaara hoga,
Jise hum bhi qisse sunaayenge,
Ki taare phir timtimaayenge.
Aapke roop mein humne jawaab paaya,
Jab koi poochhega ki dil ko bech kar kya kamaaya,
Aapke roop mein humne jawaab paaya.

Kehne ko toh abhi bahut kuch shesh hai,
Par shabdon ke dhaagon mein dil ki baaton ko piroya jaa nahin sakta.
Aur humein toh lagta hai aap ek ajoobe se kam nahin,
Kyonki itna bada dil ek seene mein samaa nahin sakta.

Ki kitne khaas ho aap hamaare liye, hum bata nahin sakte,
Kya sthaan hamaari zindagi mein, aap ko ye jata nahin sakte,
Taras rahe hain sang aapke ek-ek pal bitaane ko,
Par bheege is mausam ke chalte, aankhein tak mila nahin sakte.
Aane waale kal ki baaton mein aaj ko toh dafna nahin sakte,
Par dil toh hamaara bhi vivash hai, hum virah toh apna nahin sakte.
Hamaara aaj bhi adhoora hai, aur hoga kal bhi poora nahin,
Bas antar itna hi hai hamaare aaj aur kal mein,
Hum aaj ke aansu chhupa nahin sakte, aur kal ka pyaar aapko jata nahin sakte.`,
    reflection: [
      "Time, in its relentless passage, may untangle the paths of those whose hearts it once intertwined, but some bonds transcend the tyranny of time. Beneath the shadow of impending separation lies the warmth of a thousand cherished moments, the silent trembling of heartstrings, and the hope that somewhere, beneath the same stars, a shared memory will awaken two hearts.",
      "For what the lips fail to confess, the eyes struggle to conceal; and what tomorrow may take away, yesterday shall forever preserve. Perhaps the greatest tragedy of affection is not the distance that follows, but the abundance of love that remains, with neither the time to express it nor the words to contain it.",
    ],
  },
  'ek-dafaa': {
    roman: `Kehte hain ishq ibaadat hai,
Yaqeen hi rifaaqat hai,
Ki tum kabhi ek dafaa
Din ko raat keh kar toh dekho.
Abr phool barsaayenge,
Aur hum fanaa ho jaayenge,
Ki tum kabhi ek dafaa
Dil ki baat keh kar toh dekho,
Din ko raat keh kar toh dekho.

Ki baadalon ke peechhe se jab chaand hamaari or jhaank raha tha,
The sab dekh rahe — kaise chaandni yaamini ko gulzaar karti,
Khoobsoorati aisi ki nainon ko ye bebas aur laachaar karti,
Aur hum soch rahe the ki ’gar tum na hoti,
Toh hamaari aankhein bhi shaayad chaand ka intezaar kartiin.
In aankhon ki shiddat ka kabhi humein kuch uphaar toh do,
Ki ek dafaa apne chehre ka pyaar bhara deedaar toh do,
Nigaah-e-dil ko qaraar toh do,
Jhootha hi sahi, izhaar toh do.
Chattaanon ki salaabat ke sang hi toh dariya-e-ishq hai,
Ki tum kabhi ek dafaa
In maujon mein beh kar toh dekho,
Abr phool barsaayenge,
Aur hum fanaa ho jaayenge,
Ki tum kabhi ek dafaa
Dil ki baat keh kar toh dekho,
Din ko raat keh kar toh dekho.`,
    reflection: [
      "Love, in its purest form, is an act of worship, and faith in the beloved becomes its most sacred prayer. Such is the surrender of a heart in love that even the immutable truths of the universe may yield to a single utterance from the beloved. For what splendour could the moon possibly offer to eyes that have already found their universe in another?",
      "Yet beneath this boundless devotion lies a tender longing, not for grand promises, but for a fleeting glance, a whispered confession, an assurance, however fragile, that the heart does not dream alone. For even amidst the unyielding rocks of uncertainty, the river of love continues to flow, carrying the hope that two wandering shadows might someday become one.",
      "Perhaps that is the beautiful vulnerability of love, to place one's eternity in another's hands, and to wait, beneath the patient heavens, for a single word that could make even the impossible feel destined.",
    ],
  },
  karan: {
    roman: `Tooti hui cheezein aksar zakhm de jaati hain,
Is dil ko safaai de kar jodne ki koshish na karo.
Mera zameer mujhe tumhein maaf karne ki ijaazat nahin dega,
Tum mere usoolon ko todne ki koshish na karo.
Magar shikwe le kar bhi hum tumse naata tod nahin paayenge,
Is dariya-e-ishq ka rasta mod nahin paayenge.
Bhatkoge tum toh dar-ba-dar apna hi ghar veeraan kar ke,
Aur hum chhod kar bhi tumhein kabhi chhod nahin paayenge.

Jaa toh rahi ho tum imroz tez-taal peeth dikha kar mujhe magar,
Kadam tumhaare is faisle par tum hi se kaar-zaar karenge.
Jaante hain hum tum lautogi nahin ek dafaa mud kar,
Phir bhi hum apne janaaze par tumhaara intezaar karenge.
Par ye mat samjho mohabbat hai toh qaraabat kahin bach baithi hai,
Ek ashk aa jaane par hum zikr-e-khata do baar karenge.
Tum jaao, yahi munaasib hai, raqeeb mukammal kare Khuda,
Humein tum se ranj bhi mil paaya, hum is hi ka ahankaar karenge.`,
    reflection: [
      "Not every broken thing longs to be mended, for some fractures become the very boundaries of one's dignity. There comes a moment when the heart, despite the immensity of its affection, must refuse reconciliation, not because love has diminished, but because forgiveness would demand the betrayal of one's own conscience.",
      "Yet the heart remains a prisoner of its own contradictions. It refuses to welcome the beloved back, but cannot persuade her memories to leave. The river of love continues along its course, even when its shores no longer meet. Such is the paradox of wounded affection, to relinquish someone's presence without ever quite relinquishing their place within oneself.",
      "Beneath the bitterness of betrayal survives a strange tenderness: a prayer for the beloved's happiness, an unreasoning hope of being remembered at one's final farewell, and a quiet pride in having received even sorrow from someone once so dear. But this tenderness is no longer an invitation to return; love may survive where trust and intimacy cannot.",
      "Perhaps the ultimate triumph lies not in being loved again by the one who left, but in emerging from the wreckage without having abandoned oneself. To carry the scars without surrendering one's principles, to acknowledge the love without excusing the wound, and someday, beneath a quieter sky, to stand not as a remnant of another's affection, but as the rightful bearer of one's own name.",
    ],
  },
  kaash: {
    roman: `Ki woh aansuon se pehle meri udaasi mein,
Apni shafqat ka saaya liye,
Mere paas chala aata hai.
Meri khushi mein, mere sapnon mein,
Woh khud bhi kho jaata hai.
Faqat nazrein mila lene se hamaari baatein ho jaati hain,
Woh bheegi hon ’gar toh aankhein uski bhi ro jaati hain.
Ki woh samajh jaata hai mujhe, padh leta hai mujhe,
Jab kabhi mere haath kapkapaate,
Jab kabhi hum nigaahein churaate,
Kaash hum aisa kisi ke liye keh paate.

Ki muddatein ho gayin, humne kisi ko khud par haq jataate dekha nahin,
Mann ke hamaare is andhere mein koi diya jalaate dekha nahin.
Par haan, kabhi ek shakhs ko manmaani ki khoob ijaazat hua karti thi,
Jo kho chuka hai, shaayad kisi ka ho chuka hai,
Unhein bhi hamaari aadat hua karti thi.
Lekin ab mukhtalif ho chuki hain raahein,
Aur sabr itna ho chala hai ki hum shikwe bhi bhoole jaate hain,
Roothna ho bhi agar toh khud hi se rooth jaate hain,
Ye tasalli toh hoti hai ki vaapis manaane aayenge,
Haan dil se toh shaayad hum bhi nahin, par kisi bahaane aayenge.
Ki manaane ka jinhein ilm tha, unhone toh rasta mod liya,
Unhein dooriyaan bhaane lagin, humne waqt maangna chhod diya.

Bas yahi gham hai ki ek ishaara toh kiya hota,
Hum aapke naam apni rooh qurbaan karaa jaate.
Par ab toh hum bas yahi kehne laayaq bache hain ki,
Kaash woh lamhe phir se laut aate.

Aisa nahin hai ki humein kisi mein ummeed nazar nahin aati,
Par ye ummeedein, jo toot kar phir judi hain, inhein dar sataata hai.
Dar us akelepan ka,
Jahaan hum saaye se saath maangte hain toh zindagi roshni chheen leti hai.
Dar us sunsaan padi dil ki banjar zameen ka,
Jo raaj kiya karti hai har pal har khayaal, har faisle par.
Ki dar hai us lafz-e-mohabbat ko zubaan par laane ka,
Dar hai phir kisi kandhe ko apna sukoon banaane ka.
Dar hai ki un aansuon ki qadr nahin, jo beh jaayenge shaayad,
Dar hai ki is dafaa nahin seh paayenge shaayad.
Ki sab kuch kho kar ab khud ko khud se khone ka dar hai,
Ki tera ho kar bhi tere na hone ka dar hai.

Kaash hum is dar ke paar jaa kar tumhein ye ittilaah kar paate,
Ki kitni raatein bitaayi hain humne sirf tumhaare khayaalon mein,
Kitne din ek tasavvur ko dekhte guzaar diye.
Ek jhalak ne tumhaari kya in aankhon ka hashr kiya,
Ki tumhaari yaadon ne kitne is dil ko gulzaar diye.
Ki us shab-e-shauq hum bhi fanaa ho gaye the,
Intezaar-e-hasrat-e-deedaar faut hone par,
Ki kaise masroor ho kar mastishk ne istaqbaal kiya,
Har martaba aankhon mein khwaab pirone par.
Tum jaante, muskuraate, aur shaayad gale se lagaate,
Kaash tum hamaara haal poochh lete, hum apne sab gham bhool jaate.
Bhool jaate ki kya kuch khoya hai humne is safar-e-hayaat mein,
Woh shikwe, woh shikaayatein, woh akelapan, woh dar, haan sab bhool jaate.
Hum tumhein apni khushiyon ka saara jahaan de jaate,
Yoon na hum chupke duniya se kabhi aansu bahaate,
Dikhaawe se hat kar, hum sach ka muskuraate,
Kaash tum bhi apne dil mein humein panaah de paate.`,
    reflection: [
      "There is a certain loneliness in longing to be understood without having to explain oneself, to have someone recognise the trembling of one's hands, decipher the silence between words, and arrive with tenderness even before the tears do. Yet when those who once held the privilege of knowing our hearts become strangers, we learn to console ourselves, surrendering even the innocent luxury of being upset with someone.",
      "Beneath this reluctant self-sufficiency lies a heart caught between the desire to belong and the fear of belonging again. Having once sought companionship from its own shadow, only to be deprived of light, it now fears the very warmth it yearns for. For the fear is no longer merely of losing another, but of losing whatever remains of oneself in the pursuit of love.",
      "And yet, amidst the ruins, affection finds the courage to breathe again. A fleeting glance becomes a garden upon barren land; an imagined embrace promises respite from the weariness of existence. The heart asks for little, perhaps a question about its well-being, a sanctuary where its vulnerabilities need no disguise, and a reason to smile without pretence.",
      "Perhaps the deepest conflict of a wounded heart is that it continues to dream of the very tenderness it has grown afraid to receive. And somewhere between the remnants of yesterday and the possibilities of tomorrow, it awaits a dawn it scarcely dares to believe in, learning, with trembling steps, to trust the light once more.",
    ],
  },
  musafir: {
    roman: `Raah mein tujhko pathik o, anekon patthar aayenge,
Pad chuke hain pairon mein jo chhaale, woh bhi chhil jaayenge.
Tu na thakna, tu na rukna, bas adig ho chalte rehna,
Hai yahi jeevan musaafir,
Chaaron or jwaalaayein hain, karm tera jalte rehna.

Raah mein tujhko pathik o, anginat kantak chubhenge,
Sang jo tere jal rahe, woh deep bhi ek din bujhenge.
Saath inka le ke na tu har waqt yoon phalte rehna,
Hai yahi jeevan musaafir,
Maanyataayein hain jo teri, tu na un mein palte rehna.
Hai yahi jeevan musaafir.

Tere shram pe ye nirbhar hai, teri jeet hai ki haar hai,
Yadi haar hai toh kya tera prayaas baarambaar hai.
Yadi phir bhi tera naash ho, toh satya tere sang nahin,
Hai yahi jeevan musaafir
’Gar woh nahin hai sang tere, phir srishti mein koi rang nahin.

Jo lakshya tera hai, woh lakshya kyon hai? Ye vichaar kar,
Yadi eershya ya bheed se, toh anivaarya ki tu path badal.
Angaaron-si raah par bhi, hon pag tere dagmag nahin,
Hai yahi jeevan musaafir,
Sankalp jinka dridh ho, unke madhya aata jag nahin,
Hai yahi jeevan musaafir.

Hai jo tere saamne, yeh andhera hi ujaala hai,
Is hi ki parastish mein toh, har koi matwaala hai.
Kadam-kadam par, pag pag par, tujhe khud ka deep jalaana hai,
Hai yahi jeevan musaafir,
Ye ghaav tera shringaar hain, na tujhko marham lagaana hai.

Jo oj tu phailaayega, woh tera deep jalaayegi,
Museebat khud aa kar aage, tera parcham lehraayegi.
Ho raakh bhi jalne ko aatur, aisa utsaah banaana hai,
Hai yahi jeevan musaafir,
Ki manzil teri door nahin, bas pehla kadam uthaana hai,
Hai yahi jeevan musaafir.`,
    reflection: [
      "Life is not a journey towards the absence of suffering, but towards the strength to transcend it. The stones that wound the traveller, the thorns that pierce his feet, and the flames that surround his path are not merely impediments; they are the very elements through which perseverance acquires its meaning. Even the lamps that once illuminated his journey may eventually extinguish, for no borrowed light can guide him through every darkness.",
      "Yet perseverance without introspection is merely motion without purpose. One must question not only the strength of one's resolve, but also the sanctity of one's destination. A pursuit born of envy, conformity, or borrowed convictions, however relentlessly undertaken, may lead one further away from oneself. True endeavour finds its foundation in truth, its direction in conviction, and its fulfilment in conscious purpose.",
      "The darkness, then, is not necessarily the adversary of light, but the very canvas upon which one's radiance must emerge. The wounds become ornaments of endurance, and adversity, once an obstacle, becomes the bearer of one's triumph.",
      "Perhaps the essence of life lies in cultivating a fire so resolute that even the ashes aspire to burn again. For the distance between the traveller and his destination is not always measured in the vastness of the road, but sometimes in the courage it takes to lift one's foot and take the first step.",
    ],
    reflectionClosing: "The path is not merely something one traverses; it is something through which one becomes.",
  },
  roobaroo: {
    roman: `Jis adaa se usne zulfon se be-naqaab kiya apne chehre ko,
Khuda bhi ik pal ko apni khudaai khone sa laga,
Jis tasavvur mein khoye the hum itne arson se,
Use roobaroo dekh aisa laga jaise kuch hone sa laga.
Kuch toh nasha tha uski gehri aankhon mein,
Humein hi ilm na hua, hum fanaa ho baithe,
Saansein ruk gayin aur na rukne ki ek wajah de gayin,
Humne sab jeet liya magar dil kho baithe.
Is qadr kho gaye hum uski nigaahon mein
Ki hamaari nigaahon ne palkon se na milne ki iltija ki,
Par palkein mili jab, toh aankhein bhar aayin,
Aur woh chehra sadaa muskuraaye ye dua ki.
Kuch toh nasha tha uski gehri aankhon mein,
Dil ki banjar zameen ko woh bhigone sa laga,
Ye dil bhi naa-samajh hosh gawa baitha,
Aur naye-naye khwaab pirone sa laga.
Muddaton sa woh ek pal us nashe mein behka hua
Jab beet gaya toh unhi aankhon mein aaina dikha,
Aaine se mile toh qatra-qatra
Mohabbat ki chingaariyaan chubhone sa laga,
Aisa laga jaise kuch hone sa laga.`,
    reflection: [
      "There are moments when beauty transcends the realm of perception and becomes an experience of the soul. When the face once confined to the corridors of imagination reveals itself before one's eyes, even the divine seems momentarily humbled. Time loses its measure, breaths lose their rhythm, and a fleeting glance becomes an eternity in itself.",
      "Such is the intoxication of affection that surrender begins to feel like conquest. The heart loses itself, yet discovers a reason to live; the eyes resist even the momentary separation imposed by a blink, and the tears that eventually escape carry not sorrow, but a silent prayer for the beloved's everlasting happiness.",
      "Beneath this enchantment lies something more profound than admiration. The beloved's gaze becomes the rain that awakens a long-barren heart, allowing forgotten hopes to blossom and delicate dreams to take root again. And when those very eyes become a mirror, one encounters not merely the beauty of another, but the reflection of a self once lost, capable of dreaming, feeling, and loving with an almost forgotten intensity.",
      "Perhaps the true wonder of such a moment lies not in how effortlessly one loses oneself in another, but in how unexpectedly, through that very surrender, one begins to rediscover oneself.",
    ],
    reflectionClosing: "For sometimes, in the depths of another's eyes, we find our way back to our own soul.",
  },
  rooh: {
    roman: `Na chaahte hue bhi aaj ek aisa mod aaya hai,
Kaise sawaalon mein na jaane in palkon ki chhaaya hai.
Boli ki jinhein in aankhon mein itne aadar se basaaya hai,
Unhein ittilaah toh karo ki hamaara kya kiraaya hai.

Dil ne jab suna toh dauda chala aaya,
Aur bola ki mujh mein bhi toh yahi dal samaaya hai.
Haq toh mera bhi aakhir theek utna hi in par banta hai,
Ki muqaam de kar, makaan de kar, maine bhi kya hi kamaaya hai.

Mann aaya aur bola ki ab hum bhi kuch toh kehte hain,
Har waqt, har lamha, ye mere khayaalon mein rehte hain.
Mera bhi toh adhikaar hai, na mujhe yoon ghamzada karo,
Mere ghar ki bhi toh tum mujhko koi keemat adaa karo.

Ab rooh akad kar khadi hui, aur boli kya tum kehte ho,
Bhoolo mat ki tum sab yahaan meri hi khaatir rehte ho.
Jinsai main hoon, unse kyon tum saude ki maaya karte ho,
Is harkat se kyon tum mere apnon ko paraaya karte ho.

Chalo maan tumhaara rakh leti hoon, unko paighaam ye deti hoon,
Aankhon ke liye ek pal ke liye bas nazrein tum mila lena,
Aur dil ki khaatir ek dafaa seene se tum laga lena.
Mann ke liye ek yaad nayi mil kar hum-tum bana lenge,
’Gar roothe ho toh kisi tarah tumko bhi hum mana lenge.
Bas jaam pyaar ka ek ghoont mil kar hum-tum pee lete hain,
Aao, is ek pal mein zindagi jee lete hain.`,
    reflection: [
      "There is a delightful conflict within a being entirely consumed by affection. The eyes claim their right over the image they so reverently preserve, the heart seeks recompense for the sanctuary it has offered, and the mind demands recognition for the countless thoughts it has devoted. Each, in its own innocence, seeks something in return for having made the beloved an inhabitant of its existence.",
      "Yet the soul, rising above these tender disputes, reminds them that love loses its sanctity the moment it becomes a transaction. How can one demand a price from someone whose presence has become an inseparable part of one's very being? For the beloved is no longer a guest within these chambers, but the very essence that gives them life.",
      "And so, the soul transforms these demands into gentle invitations, a fleeting meeting of the eyes, the warmth of an embrace, and the creation of another memory worth carrying through eternity. What was once spoken of as a debt reveals itself to be nothing more than the innocent longing for affection to be reciprocated.",
      "Perhaps love, in its most beautiful simplicity, seeks neither possession nor repayment, but participation, the willingness of two souls to share a moment so profoundly that the vastness of an entire lifetime seems to dissolve within it.",
    ],
    reflectionClosing: "For sometimes, a lifetime is not measured in the moments we live, but in the moments in which we truly live.",
  },
  'to-you': {
    reflection: [
      "There are souls whose presence becomes a quiet refuge from the indifference of the world. When rejection renders existence cold and solitude begins to weigh upon the heart, their affection becomes a source of warmth, a reminder that even amidst the darkness, there remains something worth smiling for.",
      "Such companionship transcends the limitations of physical presence. Even in their absence, memories become little reservoirs of light, illuminating the corners of a life that sorrow has left colourless. Often unknowingly, they restore what the world has gradually taken away, the innocence of happiness, the tranquillity of belonging, and the courage to feel again.",
      "Beneath this expression of gratitude lies a tender prayer: that time may be kind to this bond, that distances may never diminish its warmth, and that the soul which has brought such relief may forever remain a part of one's journey.",
      "Perhaps the most beautiful measure of someone's significance is not how often they make us smile, but how, in their presence, smiling ceases to be an act of pretence.",
    ],
    reflectionClosing: "For some souls do not merely bring happiness into our lives; they make happiness feel like our own again.",
  },
};

function romanStanzas(poem, value) {
  const lang = 'hi-Latn';
  const parts = value.trim().split(/\n\s*\n/).map(part => part.split('\n'));
  let index = 0;
  const stanzas = poem.stanzas.map(stanza => {
    if (stanza.lang === 'en') return stanza;
    const lines = parts[index++];
    if (lines?.length !== stanza.lines.length) throw Error(`Check ${poem.slug}, ${lang}, stanza ${index}`);
    return { ...stanza, lines, lang };
  });
  if (index !== parts.length) throw Error(`Extra stanza in ${poem.slug}, ${lang}`);
  return stanzas;
}

export function poemReading(poem) {
  const reading = readings[poem.slug];
  const editions = [{ id: 'original', label: 'Original', lang: poem.lang, stanzas: poem.stanzas }];
  if (poem.lang === 'hi' && reading?.roman) {
    editions.push({ id: 'roman', label: 'Roman', lang: 'hi-Latn', stanzas: romanStanzas(poem, reading.roman) });
  }
  return { editions, reflection: reading?.reflection ?? [], reflectionClosing: reading?.reflectionClosing };
}
