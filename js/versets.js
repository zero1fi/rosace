// Versets du jour, tirés du dossier textes/.
const VERSETS = {
 "jours": [
  {
   "r": [
    "PSA",
    118,
    24,
    24
   ],
   "fr": "Voici le jour que le SEIGNEUR a fait. Réjouissons-nous et soyons dans l’allégresse en ce jour !",
   "en": "This is the day that Yahweh has made. We will rejoice and be glad in it!"
  },
  {
   "r": [
    "LAM",
    3,
    22,
    23
   ],
   "fr": "Grâce aux bontés du SEIGNEUR, nous ne sommes pas anéantis, car ses marques de compassion ne s’épuisent pas. Elles se renouvellent chaque matin. Grande est ta fidélité !",
   "en": "It is because of Yahweh’s loving kindnesses that we are not consumed, because his mercies don’t fail. They are new every morning. Great is your faithfulness."
  },
  {
   "r": [
    "MAT",
    11,
    28,
    28
   ],
   "fr": "Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos.",
   "en": "Come to me, all you who labor and are heavily burdened, and I will give you rest."
  },
  {
   "r": [
    "JHN",
    8,
    12,
    12
   ],
   "fr": "Jésus leur parla de nouveau : « Je suis la lumière du monde. Celui qui me suit ne marchera pas dans les ténèbres, mais il aura la lumière de la vie. »",
   "en": "Again, therefore, Jesus spoke to them, saying, “I am the light of the world. He who follows me will not walk in the darkness, but will have the light of life.”"
  },
  {
   "r": [
    "PSA",
    46,
    1,
    1
   ],
   "fr": "Dieu est pour nous un refuge et un appui, un secours qui ne manque jamais dans la détresse.",
   "en": "God is our refuge and strength, a very present help in trouble."
  },
  {
   "r": [
    "ISA",
    41,
    10,
    10
   ],
   "fr": "Ne crains rien, car je suis avec toi. Ne sois pas effrayé, car je suis ton Dieu. Je te fortifierai. Oui, je t’aiderai. Oui, je te soutiendrai par ma main droite, porteuse de justice.",
   "en": "Don’t you be afraid, for I am with you. Don’t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness."
  },
  {
   "r": [
    "1JN",
    4,
    7,
    7
   ],
   "fr": "Bien-aimés, aimons-nous les uns les autres, car l’amour vient de Dieu. Quiconque aime est né de Dieu et connaît Dieu.",
   "en": "Beloved, let’s love one another, for love is of God; and everyone who loves has been born of God and knows God."
  },
  {
   "r": [
    "MAT",
    6,
    34,
    34
   ],
   "fr": "Ne vous inquiétez donc pas du lendemain ; car le lendemain aura soin de lui-même. À chaque jour suffit sa peine.",
   "en": "Therefore don’t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day’s own evil is sufficient."
  },
  {
   "r": [
    "PSA",
    34,
    18,
    18
   ],
   "fr": "Le SEIGNEUR est près de ceux qui ont le cœur brisé, et il sauve ceux qui ont l’esprit abattu.",
   "en": "Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit."
  },
  {
   "r": [
    "JHN",
    13,
    34,
    34
   ],
   "fr": "Je vous donne un commandement nouveau : aimez-vous les uns les autres. Comme je vous ai aimés, vous aussi, aimez-vous les uns les autres.",
   "en": "A new commandment I give to you, that you love one another. Just as I have loved you, you also love one another."
  },
  {
   "r": [
    "PHP",
    4,
    6,
    7
   ],
   "fr": "Ne vous inquiétez de rien, mais en toute chose, par la prière et la supplication, avec des actions de grâces, faites connaître vos demandes à Dieu. Et la paix de Dieu, qui surpasse toute intelligence, gardera vos cœurs et vos pensées en Christ Jésus.",
   "en": "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus."
  },
  {
   "r": [
    "PRO",
    3,
    5,
    6
   ],
   "fr": "Confie-toi au SEIGNEUR de tout ton cœur, et ne t’appuie pas sur ta propre intelligence. Reconnais-le dans toutes tes voies, et il aplanira tes sentiers.",
   "en": "Trust in Yahweh with all your heart, and don’t lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight."
  },
  {
   "r": [
    "ROM",
    12,
    21,
    21
   ],
   "fr": "Ne te laisse pas vaincre par le mal, mais sois vainqueur du mal par le bien.",
   "en": "Don’t be overcome by evil, but overcome evil with good."
  },
  {
   "r": [
    "PSA",
    23,
    1,
    3
   ],
   "fr": "Le SEIGNEUR est mon berger ; je ne manquerai de rien. Il me fait reposer dans de verts pâturages. Il me conduit près des eaux paisibles. Il restaure mon âme. Il me conduit dans les sentiers de la justice, à cause de son nom.",
   "en": "Yahweh is my shepherd; I shall lack nothing. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul. He guides me in the paths of righteousness for his name’s sake."
  },
  {
   "r": [
    "LUK",
    12,
    6,
    7
   ],
   "fr": "Ne vend-on pas cinq moineaux pour deux as ? Cependant, pas un seul d’entre eux n’est oublié devant Dieu. Et même les cheveux de votre tête sont tous comptés. Ne craignez donc pas : vous valez plus que beaucoup de moineaux.",
   "en": "Aren’t five sparrows sold for two assaria coins? Not one of them is forgotten by God. But the very hairs of your head are all counted. Therefore don’t be afraid. You are of more value than many sparrows."
  },
  {
   "r": [
    "MIC",
    6,
    8,
    8
   ],
   "fr": "On t’a fait connaître, ô homme, ce qui est bien. Et qu’est-ce que le SEIGNEUR demande de toi, si ce n’est d’agir avec justice, d’aimer la miséricorde, et de marcher humblement avec ton Dieu ?",
   "en": "He has shown you, O man, what is good. What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your God?"
  },
  {
   "r": [
    "JHN",
    14,
    27,
    27
   ],
   "fr": "Je vous laisse la paix, je vous donne ma paix. Je ne vous la donne pas comme le monde la donne. Que votre cœur ne se trouble pas et ne s’alarme pas.",
   "en": "Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don’t let your heart be troubled, neither let it be fearful."
  },
  {
   "r": [
    "GAL",
    5,
    22,
    23
   ],
   "fr": "Mais le fruit de l’Esprit, c’est l’amour, la joie, la paix, la patience, la bienveillance, la bonté, la foi, la douceur et la maîtrise de soi. Contre de telles choses, il n’y a pas de loi.",
   "en": "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. Against such things there is no law."
  },
  {
   "r": [
    "PSA",
    139,
    14,
    14
   ],
   "fr": "Je te rends grâce, car tu m’as façonné d’une manière prodigieuse et merveilleuse. Tes œuvres sont admirables, et mon âme le sait très bien.",
   "en": "I will give thanks to you, for I am fearfully and wonderfully made. Your works are wonderful. My soul knows that very well."
  },
  {
   "r": [
    "MRK",
    9,
    24,
    24
   ],
   "fr": "Aussitôt le père de l’enfant s’écria en pleurant : « Je crois. Viens au secours de mon incrédulité ! »",
   "en": "Immediately the father of the child cried out with tears, “I believe. Help my unbelief!”"
  },
  {
   "r": [
    "1CO",
    13,
    4,
    5
   ],
   "fr": "L’amour est patient et il est plein de bonté. L’amour n’est pas envieux. L’amour ne se vante pas, il ne s’enfle pas d’orgueil, ne fait rien d’inconvenant, ne cherche pas son propre intérêt, ne s’irrite pas, ne tient pas compte du mal.",
   "en": "Love is patient and is kind. Love doesn’t envy. Love doesn’t brag, is not proud, doesn’t behave itself inappropriately, doesn’t seek its own way, is not provoked, takes no account of evil."
  },
  {
   "r": [
    "ISA",
    43,
    4,
    4
   ],
   "fr": "Parce que tu es précieux et honoré à mes yeux, et que je t’aime, je donnerai des hommes à ta place, et des nations en échange de ta vie.",
   "en": "Since you have been precious and honored in my sight, and I have loved you, therefore I will give people in your place, and nations instead of your life."
  },
  {
   "r": [
    "MAT",
    5,
    14,
    16
   ],
   "fr": "Vous êtes la lumière du monde. Une ville située sur une montagne ne peut être cachée. On n’allume pas non plus une lampe pour la mettre sous un boisseau, mais on la met sur un chandelier ; et elle éclaire tous ceux qui sont dans la maison. Que votre lumière luise ainsi devant les hommes, afin qu’ils voient vos bonnes œuvres et qu’ils glorifient votre Père qui est dans les cieux.",
   "en": "You are the light of the world. A city located on a hill can’t be hidden. Neither do you light a lamp and put it under a measuring basket, but on a stand; and it shines to all who are in the house. Even so, let your light shine before men, that they may see your good works and glorify your Father who is in heaven."
  },
  {
   "r": [
    "JAS",
    1,
    19,
    19
   ],
   "fr": "Ainsi donc, mes frères bien-aimés, que chacun soit prompt à écouter, lent à parler et lent à se mettre en colère.",
   "en": "So, then, my beloved brothers, let every man be swift to hear, slow to speak, and slow to anger."
  },
  {
   "r": [
    "PSA",
    27,
    1,
    1
   ],
   "fr": "Le SEIGNEUR est ma lumière et mon salut. Qui pourrais-je craindre ? Le SEIGNEUR est le rempart de ma vie. De qui aurais-je peur ?",
   "en": "Yahweh is my light and my salvation. Whom shall I fear? Yahweh is the strength of my life. Of whom shall I be afraid?"
  },
  {
   "r": [
    "COL",
    3,
    13,
    13
   ],
   "fr": "Supportez-vous les uns les autres et pardonnez-vous réciproquement, si l’un de vous a un grief contre un autre. De même que Christ vous a pardonné, pardonnez-vous aussi.",
   "en": "Bearing with one another, and forgiving each other, if any man has a complaint against any; even as Christ forgave you, so you also do."
  },
  {
   "r": [
    "JOS",
    1,
    9,
    9
   ],
   "fr": "Ne te l’ai-je pas commandé ? Sois fort et courageux. Ne sois pas effrayé ni consterné, car le SEIGNEUR ton Dieu est avec toi partout où tu iras.",
   "en": "Haven’t I commanded you? Be strong and courageous. Don’t be afraid. Don’t be dismayed, for Yahweh your God is with you wherever you go."
  },
  {
   "r": [
    "LUK",
    6,
    31,
    31
   ],
   "fr": "Ce que vous voulez que les hommes fassent pour vous, faites-le de même pour eux.",
   "en": "As you would like people to do to you, do exactly so to them."
  },
  {
   "r": [
    "PSA",
    121,
    1,
    2
   ],
   "fr": "Je lève mes yeux vers les montagnes. D’où me viendra le secours ? Mon secours vient du SEIGNEUR, qui a fait les cieux et la terre.",
   "en": "I will lift up my eyes to the hills. Where does my help come from? My help comes from Yahweh, who made heaven and earth."
  },
  {
   "r": [
    "2CO",
    12,
    9,
    9
   ],
   "fr": "Mais il m’a dit : « Ma grâce te suffit, car ma puissance s’accomplit dans la faiblesse. » Je me glorifierai donc bien plus volontiers de mes faiblesses, afin que la puissance du Christ repose sur moi.",
   "en": "He has said to me, “My grace is sufficient for you, for my power is made perfect in weakness.” Most gladly therefore I will rather glory in my weaknesses, that the power of Christ may rest on me."
  },
  {
   "r": [
    "MAT",
    7,
    7,
    7
   ],
   "fr": "Demandez, et l’on vous donnera. Cherchez, et vous trouverez. Frappez, et l’on vous ouvrira.",
   "en": "Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you."
  },
  {
   "r": [
    "ROM",
    8,
    38,
    39
   ],
   "fr": "Car je suis persuadé que ni la mort, ni la vie, ni les anges, ni les dominations, ni les choses présentes, ni les choses à venir, ni les puissances, ni la hauteur, ni la profondeur, ni aucune autre réalité créée ne pourra nous séparer de l’amour de Dieu manifesté en Jésus-Christ notre Seigneur.",
   "en": "For I am persuaded that neither death, nor life, nor angels, nor principalities, nor things present, nor things to come, nor powers, nor height, nor depth, nor any other created thing will be able to separate us from God’s love which is in Christ Jesus our Lord."
  },
  {
   "r": [
    "ZEP",
    3,
    17,
    17
   ],
   "fr": "Le SEIGNEUR, ton Dieu, est au milieu de toi, puissant pour te sauver. Tu seras pour lui une grande joie. Dans son amour, il t’apaisera. Il se réjouira de toi par des chants d’allégresse.",
   "en": "Yahweh, your God, is among you, a mighty one who will save. He will rejoice over you with joy. He will calm you in his love. He will rejoice over you with singing."
  },
  {
   "r": [
    "JHN",
    15,
    12,
    13
   ],
   "fr": "Voici mon commandement : aimez-vous les uns les autres, comme je vous ai aimés. Il n’y a pas de plus grand amour que de donner sa vie pour ses amis.",
   "en": "This is my commandment, that you love one another, even as I have loved you. Greater love has no one than this, that someone lay down his life for his friends."
  },
  {
   "r": [
    "PSA",
    103,
    8,
    8
   ],
   "fr": "Le SEIGNEUR est miséricordieux et compatissant, lent à la colère et riche en amour fidèle.",
   "en": "Yahweh is merciful and gracious, slow to anger, and abundant in loving kindness."
  },
  {
   "r": [
    "1PE",
    5,
    7,
    7
   ],
   "fr": "En vous déchargeant sur lui de toutes vos inquiétudes, car il prend soin de vous.",
   "en": "Casting all your worries on him, because he cares for you."
  },
  {
   "r": [
    "ECC",
    3,
    1,
    1
   ],
   "fr": "Il y a un moment pour tout, et un temps pour chaque dessein sous le ciel.",
   "en": "For everything there is a season, and a time for every purpose under heaven."
  },
  {
   "r": [
    "MAT",
    18,
    20,
    20
   ],
   "fr": "Car là où deux ou trois sont assemblés en mon nom, je suis au milieu d’eux.",
   "en": "For where two or three are gathered together in my name, there I am in the middle of them."
  },
  {
   "r": [
    "PSA",
    51,
    10,
    10
   ],
   "fr": "Crée en moi un cœur pur, ô Dieu. Renouvelle en moi un esprit bien disposé.",
   "en": "Create in me a clean heart, O God. Renew a right spirit within me."
  },
  {
   "r": [
    "HEB",
    11,
    1,
    1
   ],
   "fr": "Or la foi est une ferme assurance des choses qu’on espère, une démonstration de celles qu’on ne voit pas.",
   "en": "Now faith is assurance of things hoped for, proof of things not seen."
  },
  {
   "r": [
    "JHN",
    1,
    5,
    5
   ],
   "fr": "La lumière brille dans les ténèbres, et les ténèbres ne l’ont pas vaincue.",
   "en": "The light shines in the darkness, and the darkness hasn’t overcome it."
  },
  {
   "r": [
    "PRO",
    15,
    1,
    1
   ],
   "fr": "Une réponse douce calme la fureur, mais une parole dure excite la colère.",
   "en": "A gentle answer turns away wrath, but a harsh word stirs up anger."
  },
  {
   "r": [
    "ISA",
    40,
    31,
    31
   ],
   "fr": "Mais ceux qui s’attendent au SEIGNEUR renouvelleront leur force. Ils s’élèveront avec des ailes comme les aigles. Ils courront sans se lasser. Ils marcheront sans se fatiguer.",
   "en": "But those who wait for Yahweh will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint."
  },
  {
   "r": [
    "MAT",
    5,
    9,
    9
   ],
   "fr": "Heureux les artisans de paix, car ils seront appelés enfants de Dieu.",
   "en": "Blessed are the peacemakers, for they shall be called children of God."
  },
  {
   "r": [
    "1TH",
    5,
    16,
    18
   ],
   "fr": "Réjouissez-vous toujours. Priez sans cesse. Rendez grâces en toute circonstance, car telle est la volonté de Dieu en Jésus-Christ à votre égard.",
   "en": "Always rejoice. Pray without ceasing. In everything give thanks, for this is the will of God in Christ Jesus toward you."
  },
  {
   "r": [
    "PSA",
    37,
    5,
    5
   ],
   "fr": "Confie ta voie au SEIGNEUR. Mets ta confiance en lui, et il agira.",
   "en": "Commit your way to Yahweh. Trust also in him, and he will do this."
  },
  {
   "r": [
    "GAL",
    6,
    2,
    2
   ],
   "fr": "Portez les fardeaux les uns des autres, et vous accomplirez ainsi la loi de Christ.",
   "en": "Bear one another’s burdens, and so fulfill the law of Christ."
  },
  {
   "r": [
    "JHN",
    3,
    16,
    16
   ],
   "fr": "Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse pas, mais qu’il ait la vie éternelle.",
   "en": "For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life."
  },
  {
   "r": [
    "PSA",
    147,
    3,
    3
   ],
   "fr": "Il guérit ceux qui ont le cœur brisé, et panse leurs blessures.",
   "en": "He heals the broken in heart, and binds up their wounds."
  },
  {
   "r": [
    "ROM",
    12,
    12,
    12
   ],
   "fr": "Réjouissez-vous en espérance. Soyez patients dans l’affliction. Persévérez dans la prière.",
   "en": "Rejoicing in hope, enduring in troubles, continuing steadfastly in prayer."
  },
  {
   "r": [
    "EPH",
    4,
    32,
    32
   ],
   "fr": "Soyez bons les uns envers les autres, compatissants, vous pardonnant réciproquement, comme Dieu aussi vous a pardonné en Christ.",
   "en": "And be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you."
  },
  {
   "r": [
    "PSA",
    130,
    5,
    6
   ],
   "fr": "J’attends le SEIGNEUR. Mon âme l’attend. J’espère en sa parole. Mon âme attend le Seigneur plus que les veilleurs n’attendent le matin, oui, plus que les veilleurs n’attendent le matin.",
   "en": "I wait for Yahweh. My soul waits. I hope in his word. My soul longs for the Lord more than watchmen long for the morning, more than watchmen for the morning."
  },
  {
   "r": [
    "REV",
    3,
    20,
    20
   ],
   "fr": "Je me tiens à la porte et je frappe. Si quelqu’un entend ma voix et ouvre la porte, j’entrerai chez lui, je prendrai le repas avec lui, et lui avec moi.",
   "en": "Behold, I stand at the door and knock. If anyone hears my voice and opens the door, then I will come in to him and will dine with him, and he with me."
  },
  {
   "r": [
    "PRO",
    17,
    17,
    17
   ],
   "fr": "L’ami aime en tout temps, et un frère est là pour les jours de détresse.",
   "en": "A friend loves at all times; and a brother is born for adversity."
  },
  {
   "r": [
    "JHN",
    6,
    35,
    35
   ],
   "fr": "Jésus leur dit : Je suis le pain de vie. Celui qui vient à moi n’aura jamais faim, et celui qui croit en moi n’aura jamais soif.",
   "en": "Jesus said to them, I am the bread of life. Whoever comes to me will not be hungry, and whoever believes in me will never be thirsty."
  },
  {
   "r": [
    "PSA",
    16,
    11,
    11
   ],
   "fr": "Tu me feras connaître le sentier de la vie. En ta présence, la joie est à son comble. À ta droite se trouvent des délices éternelles.",
   "en": "You will show me the path of life. In your presence is fullness of joy. In your right hand there are pleasures forever more."
  },
  {
   "r": [
    "2TI",
    1,
    7,
    7
   ],
   "fr": "Car Dieu ne nous a pas donné un esprit de crainte, mais de puissance, d’amour et de maîtrise de soi.",
   "en": "For God didn’t give us a spirit of fear, but of power, love, and self-control."
  },
  {
   "r": [
    "MRK",
    10,
    45,
    45
   ],
   "fr": "Car le Fils de l’homme est venu, non pour être servi, mais pour servir et donner sa vie en rançon pour beaucoup.",
   "en": "For the Son of Man also came not to be served but to serve, and to give his life as a ransom for many."
  }
 ],
 "fetes": {
  "avent": {
   "r": [
    "ISA",
    9,
    2,
    2
   ],
   "fr": "Le peuple qui marchait dans les ténèbres a vu une grande lumière. Sur ceux qui habitaient le pays de l’ombre de la mort, la lumière a resplendi.",
   "en": "The people who walked in darkness have seen a great light. The light has shined on those who lived in the land of the shadow of death."
  },
  "noel": {
   "r": [
    "LUK",
    2,
    10,
    11
   ],
   "fr": "L’ange leur dit : Ne craignez pas, car voici, je vous annonce une bonne nouvelle d’une grande joie qui sera pour tout le peuple. Car il vous est né aujourd’hui, dans la ville de David, un Sauveur, qui est le Christ le Seigneur.",
   "en": "The angel said to them, Don’t be afraid, for behold, I bring you good news of great joy which will be to all the people. For there is born to you today, in David’s city, a Savior, who is Christ the Lord."
  },
  "epiphanie": {
   "r": [
    "MAT",
    2,
    10,
    11
   ],
   "fr": "Quand ils aperçurent l’étoile, ils éprouvèrent une très grande joie. Ils entrèrent dans la maison, virent le petit enfant avec Marie, sa mère, et ils se prosternèrent et l’adorèrent. Ouvrant leurs trésors, ils lui offrirent des présents : de l’or, de l’encens et de la myrrhe.",
   "en": "When they saw the star, they rejoiced with exceedingly great joy. They came into the house and saw the young child with Mary, his mother, and they fell down and worshiped him. Opening their treasures, they offered to him gifts: gold, frankincense, and myrrh."
  },
  "cendres": {
   "r": [
    "JOL",
    2,
    13,
    13
   ],
   "fr": "Déchirez vos cœurs et non vos vêtements, et revenez au SEIGNEUR, votre Dieu ; car il est compatissant et miséricordieux, lent à la colère, et riche en amour fidèle, et il renonce à envoyer le malheur.",
   "en": "Tear your heart and not your garments, and turn to Yahweh, your God; for he is gracious and merciful, slow to anger, and abundant in loving kindness, and relents from sending calamity."
  },
  "rameaux": {
   "r": [
    "MAT",
    21,
    9,
    9
   ],
   "fr": "Les foules qui précédaient et celles qui suivaient criaient : « Hosanna au fils de David ! Béni soit celui qui vient au nom du SEIGNEUR ! Hosanna au plus haut des cieux ! »",
   "en": "The multitudes who went in front of him, and those who followed, kept shouting, “Hosanna to the son of David! Blessed is he who comes in the name of the Lord! Hosanna in the highest!”"
  },
  "jeudi": {
   "r": [
    "JHN",
    13,
    14,
    15
   ],
   "fr": "Si donc moi, le Seigneur et le Maître, je vous ai lavé les pieds, vous devez aussi vous laver les pieds les uns aux autres. Car je vous ai donné un exemple, afin que vous agissiez comme j’ai agi envers vous.",
   "en": "If I then, the Lord and the Teacher, have washed your feet, you also ought to wash one another’s feet. For I have given you an example, that you should also do as I have done to you."
  },
  "vendredi": {
   "r": [
    "ISA",
    53,
    5,
    5
   ],
   "fr": "Mais il fut transpercé pour nos transgressions. Il fut écrasé pour nos iniquités. Le châtiment qui nous donne la paix est tombé sur lui ; et par ses blessures nous sommes guéris.",
   "en": "But he was pierced for our transgressions. He was crushed for our iniquities. The punishment that brought our peace was on him; and by his wounds we are healed."
  },
  "paques": {
   "r": [
    "JHN",
    11,
    25,
    25
   ],
   "fr": "Jésus lui dit : Je suis la résurrection et la vie. Celui qui croit en moi vivra, même s’il meurt.",
   "en": "Jesus said to her, I am the resurrection and the life. He who believes in me will still live, even if he dies."
  },
  "ascension": {
   "r": [
    "MAT",
    28,
    20,
    20
   ],
   "fr": "Et enseignez-leur à observer tout ce que je vous ai prescrit. Et voici, je suis avec vous tous les jours, jusqu’à la fin du monde. Amen.",
   "en": "Teaching them to observe all things that I commanded you. Behold, I am with you always, even to the end of the age. Amen."
  },
  "pentecote": {
   "r": [
    "ACT",
    2,
    3,
    4
   ],
   "fr": "Ils virent apparaître des langues semblables à des flammes, qui se séparèrent les unes des autres et se posèrent sur chacun d’eux. Ils furent tous remplis du Saint-Esprit et commencèrent à parler en d’autres langues, selon que l’Esprit leur donnait de s’exprimer.",
   "en": "Tongues like fire appeared and were distributed to them, and one sat on each of them. They were all filled with the Holy Spirit and began to speak with other languages, as the Spirit gave them the ability to speak."
  },
  "assomption": {
   "r": [
    "LUK",
    1,
    46,
    47
   ],
   "fr": "Marie dit : Mon âme exalte le Seigneur. Mon esprit s’est réjoui en Dieu mon Sauveur.",
   "en": "Mary said, My soul magnifies the Lord. My spirit has rejoiced in God my Savior."
  },
  "toussaint": {
   "r": [
    "MAT",
    5,
    8,
    8
   ],
   "fr": "Heureux ceux qui ont le cœur pur, car ils verront Dieu.",
   "en": "Blessed are the pure in heart, for they shall see God."
  }
 }
};
