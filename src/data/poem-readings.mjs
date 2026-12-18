// Separate readings keep the original text and English closing stanzas intact.
// Blank lines divide stanzas. Each line corresponds to a line of the Hindi text.
const readings = {
  hijr: {
    lineMeanings: {
      'जिस के कारण मेरा पिंदार इमरोज़ ज़िंदा नहीं,': 'It was for her that my pride died today.',
      'जानूंगा वो कली जा कर खिलती कहाँ है।': 'I want to know where that bud will bloom.',
    },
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
    english: `I’ll go of my own accord. May your peace be undisturbed.
I’ll turn my eyes away. May your peace be undisturbed.
The words that never made it from my heart to my lips,
I’ll hide them in my heart. May your peace be undisturbed.
I did make this heart ready for you to live in,
for once it was you who brought rain to this barren ground.
I’ll clear those clouds away, I’ll reason with my heart.
I’ll make a home of separation. May your peace be undisturbed.
I’ll go of my own accord. May your peace be undisturbed.

Yes, you’ve won. I’ve lost!
You walk away, my dreams beneath your feet, and still,
may you be happy in whatever arms you let hold you.
May those arms be worthy of you.
The eyes that will grow used to the sight of you,
may those eyes be worthy of you.
The lips that will have leave to kiss your cheek,
may those lips be worthy of you.
The hands that will travel the length of your soft hair,
may those hands be worthy of you.
But I would like, just once, to see those hands.
I’ll search the palms for where the two lines meet.
The bud for which my pride died today,
I want to know where it will bloom.
All this way through the world I’ve taken a lie for truth.
I’ll keep up the pretence a little longer. May your peace be undisturbed.
I’ll go of my own accord. May your peace be undisturbed.
I’ll make a home of separation. May your peace be undisturbed.`,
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
    lineMeanings: {
      'और वक़्त के इस खेल में वक़्त से न हारा हो,': 'In this game, has anything withstood time?',
      'ऐसा हमारे दिल का कोई तार न रहा।।': 'Not a single string of my heart.',
    },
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
    english: `Between today’s meetings and the memories of tomorrow,
this is how the time has passed of late.
By the time I thought of time, it was out of my hands.
In this game of time there isn’t a string in my heart
that time hasn’t played and beaten.

In the moments that have gone I found
someone of my own, someone dear, and that sweet shade.
Each small hour gave off a light.
Those hours made each day of mine.
I know, I know, we’re bound by time.
That’s how the roads lie before us today.
But I’ll miss having you to lean on,
I’ll miss those conversations,
the mischief and the shelter of your love,
and that sweet shade.

Yes! Soon we’ll be going different ways.
Promises are easy enough to speak.
How could they all come true?
The spell of saying them will come along with me.
I’ll smile at the thought of that lovely star
and think, perhaps some moment came back to you today, too.
Perhaps the knotted strings of a heart stirred a little.
Perhaps God was kind to me today.
I’ll have those thoughts to lean on.
Perhaps there will be someone of my own
to whom I, too, can tell stories,
and the stars will twinkle again.
In you I found my answer.
When someone asks what I earned by selling my heart,
in you I found my answer.

There’s so much left to say,
but how do you thread the heart’s affairs onto a string of words?
I think you’re something of a miracle.
A heart that large could never fit inside one chest.

I can’t tell you how dear you are to me,
can’t show you the place you have in my life.
I ache for every last moment in your company,
yet in weather this wet I can’t even meet your eyes.
I can’t bury today beneath talk of tomorrow,
and my heart is helpless too. I can’t embrace this parting.
Today is incomplete. Tomorrow won’t be whole either.
The only difference between my today and my tomorrow
is that today I can’t hide my tears, and tomorrow I can’t show you my love.`,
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
    english: `They say that love is worship,
that faith itself is fellowship.
Just once,
try calling the day night.
The clouds will rain flowers
and I’ll be lost to myself.
Just once,
try saying what’s in your heart.
Try calling the day night.

When the moon peered out at us from behind the clouds,
everyone was watching how its light made the night blossom,
a beauty that left the eyes quite helpless.
And I was thinking that if you weren’t there,
my eyes, too, might have waited for the moon.
Some day give these eyes a little something for their devotion.
Just once, let me see your face turned to me in love.
Give the eyes of my heart a little rest.
Say it, even if it’s a lie.
The river of love runs up against unyielding stone.
Just once,
try letting these waves carry you.
The clouds will rain flowers
and I’ll be lost to myself.
Just once,
try saying what’s in your heart.
Try calling the day night.`,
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
    english: `Broken things have a way of drawing blood.
Don’t try to piece this heart together with explanations.
My conscience won’t give me leave to forgive you.
Don’t try to break my principles too.
And yet, for all my grievances, I won’t be able to sever this tie,
won’t be able to turn the river of love aside.
You’ll wander from door to door, having laid your own house waste,
and even when I leave you, I’ll never quite leave you.

Today you turn your back on me and walk away so quickly,
but your own feet will fight you over this decision.
I know you won’t turn round and come back even once.
Still, at my own funeral I’ll be waiting for you.
Don’t suppose that because love survives, any closeness has been spared.
For every tear that comes, I’ll name the wrong twice.
Go, it’s for the best. May God grant my rival all that’s missing.
I’ll take pride in this much, that even my sorrow came from you.`,
    reflection: [
      'The opening warning works both ways. Someone trying to mend a broken thing may be cut by it. So may the person who has to hold the pieces together while an explanation is offered.',
      'One verb does two jobs in “chhod kar bhi”. Leaving is an act the speaker can perform, and a feeling he cannot finish. The English ending imagines standing in his own name. The dedication that follows still gives the poem away.',
    ],
  },
  kaash: {
    lineMeanings: {
      'फ़क़त नज़रें मिला लेने से हमारी बातें हो जाती हैं,': 'Our eyes meet and we’ve said it all.',
      'उन्हें भी हमारी आदत हुआ करती थी।': 'They, too, had grown used to having me around.',
      'बस यही ग़म है कि एक इशारा तो किया होता,': 'I only wish you’d given me a sign.',
      'हम आपके नाम अपनी रूह कुर्बां करा जाते।': 'I would have given my soul for you.',
    },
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
    english: `Before the tears, when I’m still only sad,
he brings the shade of his tenderness
and comes to sit beside me.
In my happiness, in my dreams,
he loses himself too.
Our eyes meet and the whole conversation is over.
If mine are wet, his weep as well.
He understands me, reads me,
whenever my hands tremble,
whenever I look away.
If only I could say this of someone.

It’s been ages since anyone took the liberty of calling me their own,
since anyone lit a lamp in this darkness of mine.
There was someone once who had every licence to do as they pleased.
I’ve lost them. Perhaps they belong to somebody now.
They used to be in the habit of me, too.
But our paths have grown so different,
and I’ve grown so patient I forget what hurt me.
If I must take offence, I take it at myself.
At least I know I’ll come back to make it up to me.
Perhaps my heart won’t be in it either, but I’ll find an excuse to come.
The one who knew how to coax me back took another road.
They grew fond of distance. I stopped asking for time.

My only sorrow is that you might have given me a sign,
and I would have laid down my soul in your name.
Now all I have it in me to say is,
if only those moments would come back.

I do see the promise of someone, even now.
But fear haunts these hopes I’ve pieced together after they broke.
Fear of a loneliness
where I ask my shadow for company and life takes away the light.
Fear of that deserted, barren ground inside the heart
that governs every moment, every thought, every decision.
Fear of bringing the word love to my lips,
fear of finding my peace on somebody’s shoulder again.
Fear that the tears I may yet shed will count for nothing,
fear that this time I might not bear it.
Having lost everything, I’m afraid of losing myself to myself,
afraid of being yours and still not being yours.

If only I could get to the other side of this fear and tell you
how many nights I’ve spent thinking of you alone,
how many days I’ve passed looking at a single image.
What a sight one glimpse of you has made of these eyes.
How many gardens your memory has given this heart.
On that night of longing I, too, came undone
when the long wait for a sight of you breathed its last.
How gladly my mind threw open its doors
each time a dream was threaded through my eyes.
You would know, you would smile, perhaps you’d take me in your arms.
If only you’d ask how I am, I’d forget every sorrow.
I’d forget what I’ve lost on this journey through life,
the grievances, the complaints, the loneliness, the fear, yes, all of it.
I’d give you my whole world of happiness.
I’d have no tears to hide from the world,
I’d smile and mean it for once,
if only you, too, could give me shelter in your heart.`,
    reflection: [
      'For ten lines we are allowed to believe in a person who arrives before the tears do. Then comes “kaash”. Two words in English, “if only”, turn the whole scene into a wish. We have to go back and read the tenderness again, this time feeling its absence.',
      'Later the speaker takes offence at himself for the small comfort of knowing who will come back to make amends. There is humour in that arrangement, and a loneliness so exact that even a shadow needs more light than the world will give.',
    ],
  },
  musafir: {
    lineMeanings: {
      'राह में तुझको पथिक ओ, अनेकों पत्थर आएंगे,': 'Traveller, many stones will lie in your path.',
      'पड़ चुके हैं पैरों में जो छाले, वो भी छिल जाएंगे।': 'Even the blisters on your feet will be rubbed raw.',
    },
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
    english: `Traveller, there’ll be stones enough along the way
to tear the skin from blisters already on your feet.
Don’t tire, don’t stop. Walk on with a steady step.
Such is life, traveller.
Flames on every side, and your work is to keep burning.

Traveller, a thousand thorns will prick you on the road.
Even the lamps that burn beside you will go out one day.
You cannot live forever on the strength of their company.
Such is life, traveller.
Don’t spend your life cradled in the beliefs you hold.
Such is life, traveller.

Whether you win or lose rests on the labour of your hands.
If you lose, do you try again, and yet again?
If ruin still comes, then truth is out of step with you.
Such is life, traveller.
Without it at your side, there’s no colour in the world.

That goal of yours, why is it yours? Think it through.
If envy chose it, or the crowd, you must change roads.
Even on a path of embers let your feet be sure.
Such is life, traveller.
The world can’t come between the resolute and their resolve.
Such is life, traveller.

The darkness before you is itself the light.
Everyone is drunk on the worship of it.
Step after step, at every footfall, you must light your own lamp.
Such is life, traveller.
These wounds are your adornment. Leave the balm aside.

The light you cast will kindle your own lamp.
Adversity itself will step forward to raise your flag.
Stir up such ardour that even ash aches to burn.
Such is life, traveller.
Your destination isn’t far. There’s only that first step to take.
Such is life, traveller.`,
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
    english: `The way she drew the veil of hair away from her face,
even God seemed, for a moment, to lose his divinity.
For so long I’d been lost in the thought of her.
Face to face, it felt as though something was beginning.
There was something heady in the depths of her eyes.
Before I knew it I was quite undone.
My breath stopped, and she gave it a reason to go on.
I’d won everything and gone and lost my heart.
So lost was I in her gaze
that my eyes begged my eyelids not to meet.
When at last they touched, my eyes filled,
and I prayed that face would always smile.
There was something heady in the depths of her eyes.
It began to soak the parched earth of my heart.
That foolish heart, too, took leave of its senses
and began to string new dreams together.
When that one moment, drunk and long as years,
had passed, I saw a mirror in those very eyes.
And as I met the mirror, drop by drop,
I felt the prick of sparks of love.
It felt as though something was beginning.`,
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
    english: `Quite against my wishes, things have come to this today.
What strange questions trouble the shade of my lashes.
“Those you’ve lodged with such honour in these eyes,” they said,
“won’t you at least tell them what we charge for rent?”

The heart heard this and came running.
“The very same people have taken up residence in me.
Surely I have just as much right to a claim.
I gave them a place, a whole house. What have I earned?”

The mind came along. “Now let me have a word.
Every hour, every moment, they live in my thoughts.
I have rights too. Don’t leave me here to grieve.
Pay me something for the use of my house.”

Then the soul drew herself up. “What’s all this talk?
Remember, all of you live here on my account.
Why strike a bargain with the very people who make me who I am?
Why go about turning my own into strangers?

All right, I’ll humour you. I’ll send them this message.
For the eyes, just meet my gaze a moment.
For the heart, just once, hold me close.
For the mind, you and I will make a new memory together.
If you’re cross with me, somehow I’ll win you round.
Let’s share one sip from the cup of love.
Come, let’s live a lifetime in this moment.”`,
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

function alternate(poem, value, lang) {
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

// A literary reading may move an image across a line break. Keep those
// exceptions beside the poem and reuse the English edition for the rest.
function pairedStanzas(poem, english, lineMeanings = {}) {
  const unused = new Set(Object.keys(lineMeanings));
  const paired = poem.stanzas.map((stanza, i) => {
    if (stanza.lang === 'en') return stanza;
    const meanings = stanza.lines.map((line, j) => {
      unused.delete(line);
      return lineMeanings[line] ?? english[i].lines[j];
    });
    return { ...stanza, meanings };
  });
  if (unused.size) throw Error(`Unmatched Hindi line in ${poem.slug}: ${[...unused][0]}`);
  return paired;
}

export function poemReading(poem) {
  const reading = readings[poem.slug];
  const editions = [{ id: 'original', label: 'Original', lang: poem.lang, stanzas: poem.stanzas }];
  if (poem.lang === 'hi' && reading) {
    const english = alternate(poem, reading.english, 'en');
    editions.push(
      { id: 'roman', label: 'Roman', lang: 'hi-Latn', stanzas: alternate(poem, reading.roman, 'hi-Latn') },
      { id: 'english', label: 'English', lang: 'en', stanzas: english },
      { id: 'paired', label: 'Hindi + English', lang: 'hi', stanzas: pairedStanzas(poem, english, reading.lineMeanings) },
    );
  }
  return { editions, reflection: reading?.reflection ?? [] };
}
