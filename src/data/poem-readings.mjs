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
      'There is a small betrayal in the word “magar”, or “but”. The speaker has just blessed the hands that will touch the beloved’s hair. Now he wants to see them. Somewhere in the lines of those palms there must be a place where two lives met and his own was left out.',
      'Each return to “tera sukoon barkaraar rahe” sounds a little more difficult. By the end, the speaker has found a way to leave. He still signs the poem “Still Yours.”',
    ],
  },
  lost: {
    reflection: [
      'The chairs are empty, but the first real interruption comes from someone who still expects the speaker to know how the others are doing. For an instant, that ordinary question brings everyone back into the room.',
      '“And then I’m lost again” gets a whole stanza to itself. When the line returns, the speaker stops trying to get out of the memory. The last two sentences give the absent and the present an equal share of the page. “They stay. So do I.”',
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
      'In Hindi, “kal” can mean yesterday or tomorrow. The very first line puts a meeting beside a memory and lets the reader decide which way time is running. There is a peculiar grief in sitting with someone and already knowing how you will miss them.',
      'The last stanza makes a precise distinction. Today the feeling shows in spite of every effort to hide it. Tomorrow, when the speaker might finally be ready to say it, the listener will be gone.',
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
      'Everyone is waiting for the moon except the person telling us how beautiful it is. That small difference in where people are looking is the whole distance between the speaker and the beloved.',
      'At first, calling day night sounds like a playful test of devotion. After “even if it’s a lie”, the same invitation is harder to hear. The speaker is willing to believe the impossible for the length of a sentence.',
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
      'The opening warning works both ways. Someone trying to mend a broken thing may be cut by it. So may the person who has to hold the pieces together while an explanation is offered.',
      'One verb does two jobs in “chhod kar bhi”. Leaving is an act the speaker can perform, and a feeling he cannot finish. The English ending imagines standing in his own name. The dedication that follows still gives the poem away.',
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
      'For ten lines we are allowed to believe in a person who arrives before the tears do. Then comes “kaash”. Two words in English, “if only”, turn the whole scene into a wish. We have to go back and read the tenderness again, this time feeling its absence.',
      'Later the speaker takes offence at himself for the small comfort of knowing who will come back to make amends. There is humour in that arrangement, and a loneliness so exact that even a shadow needs more light than the world will give.',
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
      'The refrain falls like a footstep. By the fourth stanza its rhythm has become so persuasive that the sudden question can almost trip you. Why is this particular destination yours?',
      'The traveller who has been told over and over to keep walking is now told to change roads if envy or the crowd chose the way. It takes a different kind of resolve to turn around. The poem asks for both.',
    ],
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
      'An eyelid closing is almost too small an event to count as time. Here the eyes try to negotiate even that instant away. A face has finally stepped out of the imagination, and a blink would cost a moment of it.',
      'By the time the eyes open again, there is a mirror in the beloved’s gaze. The little English line at the end, “Feels like myself”, leaves open the question of who has just been met face to face.',
    ],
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
      'The heart comes running as soon as it hears that rent might be collected. There’s something wonderfully petty about this household. The eyes, the heart and the mind have each given someone a place to live, and each has kept a separate account.',
      'The soul lets them have their way. Look at the payment she asks for, though. A glance, an embrace, a memory. Once the debt is settled, the beloved will occupy even more space than before.',
    ],
  },
  'to-you': {
    reflection: [
      'The capital letter in “You” leaves room for more than one kind of devotion. The poem never supplies a name. Instead it gives us a way to recognise the person being addressed.',
      'The grandest words come early, with the divine presence and the glimpse of heaven. The thank-you at the end rests on a much smaller piece of evidence. A smile no longer takes an effort to arrange.',
    ],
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
  return { editions, reflection: reading?.reflection ?? [] };
}
