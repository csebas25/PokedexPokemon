// Lógica de Mi Pokédex Switch. Depende de js/data/*.js (cargados antes en index.html).
{
const S=s=>s.split(', ');
const K151=S('bulbasaur, ivysaur, venusaur, charmander, charmeleon, charizard, squirtle, wartortle, blastoise, caterpie, metapod, butterfree, weedle, kakuna, beedrill, pidgey, pidgeotto, pidgeot, rattata, raticate, spearow, fearow, ekans, arbok, pikachu, raichu, sandshrew, sandslash, nidoran-f, nidorina, nidoqueen, nidoran-m, nidorino, nidoking, clefairy, clefable, vulpix, ninetales, jigglypuff, wigglytuff, zubat, golbat, oddish, gloom, vileplume, paras, parasect, venonat, venomoth, diglett, dugtrio, meowth, persian, psyduck, golduck, mankey, primeape, growlithe, arcanine, poliwag, poliwhirl, poliwrath, abra, kadabra, alakazam, machop, machoke, machamp, bellsprout, weepinbell, victreebel, tentacool, tentacruel, geodude, graveler, golem, ponyta, rapidash, slowpoke, slowbro, magnemite, magneton, farfetchd, doduo, dodrio, seel, dewgong, grimer, muk, shellder, cloyster, gastly, haunter, gengar, onix, drowzee, hypno, krabby, kingler, voltorb, electrode, exeggcute, exeggutor, cubone, marowak, hitmonlee, hitmonchan, lickitung, koffing, weezing, rhyhorn, rhydon, chansey, tangela, kangaskhan, horsea, seadra, goldeen, seaking, staryu, starmie, mr-mime, scyther, jynx, electabuzz, magmar, pinsir, tauros, magikarp, gyarados, lapras, ditto, eevee, vaporeon, jolteon, flareon, porygon, omanyte, omastar, kabuto, kabutops, aerodactyl, snorlax, articuno, zapdos, moltres, dratini, dragonair, dragonite, mewtwo, mew, meltan, melmetal');
const LOC=["Bosque Verde (raro) · regalo en Ciudad Celeste (30+ capturas)", "Evoluciona de Bulbasaur (Nv. 16)", "Evoluciona de Ivysaur (Nv. 32)", "Rutas 3, 4 · Túnel Roca (raro) · regalo en Ruta 24 (50+ capturas)", "Evoluciona de Charmander (Nv. 16)", "Volando en Rutas 1–4, 6–25 (postgame, raro) · evoluciona Nv. 36", "Rutas 24, 25 · Islas Espuma (raro) · regalo en Ciudad Carmín (60+ capturas)", "Evoluciona de Squirtle (Nv. 16)", "Evoluciona de Wartortle (Nv. 36)", "Bosque Verde · Ruta 2", "Bosque Verde · evoluciona Nv. 7", "Evoluciona de Metapod (Nv. 10)", "Ruta 2 · Bosque Verde", "Bosque Verde · evoluciona Nv. 7", "Bosque Verde · evoluciona Nv. 10", "Muchas rutas · Bosque Verde", "Muchas rutas · evoluciona Nv. 18", "Evoluciona de Pidgeotto (Nv. 36)", "Muchas rutas · Isla Canela · forma Alola por intercambio en Ciudad Celeste", "Rutas 7–21 · Isla Canela · evoluciona Nv. 20", "Rutas 3, 4, 9, 10, 22, 23", "Rutas 9, 10, 23 · evoluciona Nv. 20", "Solo Eevee: Rutas 3, 4", "Evoluciona de Ekans (Nv. 22)", "Bosque Verde", "Piedra Trueno", "Solo Pikachu: Rutas 3, 4", "Evoluciona Nv. 22 · Piedra Hielo para forma Alola", "Rutas 9, 10, 22, 23", "Rutas 9, 10, 23 · evoluciona Nv. 16", "Ruta 23 · Piedra Lunar", "Rutas 9, 10, 22, 23", "Rutas 9, 10, 23 · evoluciona Nv. 16", "Ruta 23 · Piedra Lunar", "Mt. Moon", "Mt. Moon · Piedra Lunar", "Rutas 5–8", "Rutas 7, 8 · Piedra Fuego", "Rutas 5–8", "Piedra Lunar", "Túnel Roca, Torre Pokémon, Islas Espuma, Calle Victoria y otras cuevas", "Túnel Roca, Cueva Celeste, Torre Pokémon, Calle Victoria, Islas Espuma · evoluciona Nv. 22", "Solo Pikachu: Rutas 1, 2, 12–15, 21, 24, 25 · Bosque Verde", "Solo Pikachu: Rutas 12–15, 21 · evoluciona Nv. 21", "Solo Pikachu: Ruta 21 · Piedra Hoja", "Mt. Moon", "Evoluciona de Paras (Nv. 24)", "Rutas 14, 15, 24, 25", "Rutas 14, 15 · evoluciona Nv. 31", "Cueva Diglett", "Cueva Diglett · evoluciona Nv. 26", "Solo Eevee: Rutas 24, 25", "Intercambio en Ciudad Carmín (Pikachu) · evoluciona Nv. 28", "Rutas 4, 6, 17, 24, 25 · Cueva Celeste", "Cueva Celeste · evoluciona Nv. 33", "Solo Pikachu: Rutas 3, 4", "Evoluciona de Mankey (Nv. 28)", "Solo Pikachu: Rutas 24, 25", "Piedra Fuego · intercambio en Ciudad Carmín (Eevee)", "Rutas 22, 23, 25 · Cueva Celeste", "Rutas 22, 23, 25 · evoluciona Nv. 25", "Cueva Celeste · Piedra Agua", "Rutas 5–8", "Rutas 7, 8", "Intercambia a Kadabra", "Túnel Roca · Calle Victoria", "Calle Victoria", "Intercambia a Machoke", "Solo Eevee: Rutas 1, 2, 12–15, 21, 24, 25 · Bosque Verde", "Solo Eevee: Rutas 12–15, 21 · evoluciona Nv. 21", "Solo Eevee: Ruta 21 · Piedra Hoja", "Rutas con agua · Islas Espuma", "Rutas con agua · Islas Espuma · evoluciona Nv. 30", "Mt. Moon, Túnel Roca, Calle Victoria, Cueva Celeste", "Cuevas · evoluciona Nv. 25", "Intercambia a Graveler", "Ruta 17", "Ruta 17 · evoluciona Nv. 40", "Islas Espuma", "Islas Espuma · evoluciona Nv. 37", "Central Energía", "Central Energía · evoluciona Nv. 30", "Rutas 12, 13", "Rutas 16–18", "Rutas 16–18 · evoluciona Nv. 31", "Islas Espuma", "Islas Espuma · evoluciona Nv. 34", "Solo Pikachu: Central Energía, Mansión Pokémon", "Solo Pikachu: Central Energía, Mansión Pokémon · evoluciona Nv. 38", "Islas Espuma", "Islas Espuma · Piedra Agua", "Torre Pokémon", "Torre Pokémon · evoluciona Nv. 25", "Intercambia a Haunter", "Mt. Moon, Túnel Roca, Calle Victoria", "Ruta 11", "Evoluciona de Drowzee (Nv. 26)", "Rutas 10, 12, 13", "Rutas 12, 13 · evoluciona Nv. 28", "Central Energía", "Central Energía · evoluciona Nv. 30", "Ruta 23", "Ruta 23 · Piedra Hoja", "Túnel Roca · Torre Pokémon", "Evoluciona de Cubone (Nv. 28)", "Calle Victoria (raro) · Dojo de Ciudad Azafrán (elige uno)", "Calle Victoria (raro) · Dojo de Ciudad Azafrán (elige uno)", "Cueva Celeste", "Solo Eevee: Central Energía, Mansión Pokémon", "Solo Eevee · evoluciona de Koffing (Nv. 35)", "Mt. Moon, Calle Victoria, Cueva Celeste", "Calle Victoria, Cueva Celeste · evoluciona Nv. 42", "Raro: Rutas 5, 6, 8–18, 21, 23 · Cueva Diglett, Mt. Moon, Torre Pokémon, Central Energía, Mansión Pokémon, Calle Victoria", "Ruta 21", "Túnel Roca", "Rutas 11–13", "Rutas 11–13 · evoluciona Nv. 32", "Ruta 6", "Ruta 6 · evoluciona Nv. 33", "Rutas 18, 19, 21", "Rutas 18, 19, 21 · Piedra Agua", "Ruta 11", "Solo Pikachu: Rutas 14, 15", "Islas Espuma", "Central Energía", "Mansión Pokémon", "Solo Eevee: Rutas 14, 15", "Rutas 14, 15", "Rutas con agua · Islas Espuma · Cueva Celeste", "Ruta 20", "Raro: Rutas 19, 20", "Mansión Pokémon · Cueva Celeste", "Ruta 17", "Piedra Agua", "Piedra Trueno", "Piedra Fuego", "Raro: Ruta 7 · regalo en Silph S.A. (postgame)", "Fósil Hélice → científico de Isla Canela", "Evoluciona de Omanyte (Nv. 40)", "Fósil Domo → científico de Isla Canela", "Evoluciona de Kabuto (Nv. 40)", "Ámbar Viejo → científico de Isla Canela", "Poké Flauta en Rutas 12 y 16 · Cueva Celeste (raro)", "Islas Espuma · Volando en Rutas 1–4, 6–25 (postgame, raro)", "Central Energía · Volando en Rutas 1–4, 6–25 (postgame, raro)", "Calle Victoria · Volando en Rutas 1–4, 6–25 (postgame, raro)", "Ruta 10", "Ruta 10 · evoluciona Nv. 30", "Evoluciona Nv. 55 · Volando en Rutas 1–4, 6–25 (postgame, raro)", "Cueva Celeste (tras el Alto Mando)", "Poké Ball Plus (promoción)", "Solo desde Pokémon GO (GO Park)", "Con 400 caramelos de Meltan en Pokémon GO"];
const PLACES=['Bosque Verde','Mt. Moon','Túnel Roca','Cueva Diglett','Torre Pokémon','Central Energía','Islas Espuma','Mansión Pokémon','Calle Victoria','Cueva Celeste','Isla Canela'];
const NAT=[...K151.slice(0,151),...S(window.PD.NAT2),...S(window.PD.NAT4)];
const DEX={
galar:'grookey, thwackey, rillaboom, scorbunny, raboot, cinderace, sobble, drizzile, inteleon, blipbug, dottler, orbeetle, caterpie, metapod, butterfree, grubbin, charjabug, vikavolt, hoothoot, noctowl, rookidee, corvisquire, corviknight, skwovet, greedent, pidove, tranquill, unfezant, nickit, thievul, zigzagoon, linoone, obstagoon, wooloo, dubwool, lotad, lombre, ludicolo, seedot, nuzleaf, shiftry, chewtle, drednaw, purrloin, liepard, yamper, boltund, bunnelby, diggersby, minccino, cinccino, bounsweet, steenee, tsareena, oddish, gloom, vileplume, bellossom, budew, roselia, roserade, wingull, pelipper, joltik, galvantula, electrike, manectric, vulpix, ninetales, growlithe, arcanine, vanillite, vanillish, vanilluxe, swinub, piloswine, mamoswine, delibird, snorunt, glalie, froslass, baltoy, claydol, mudbray, mudsdale, dwebble, crustle, golett, golurk, munna, musharna, natu, xatu, stufful, bewear, snover, abomasnow, krabby, kingler, wooper, quagsire, corphish, crawdaunt, nincada, ninjask, shedinja, tyrogue, hitmonlee, hitmonchan, hitmontop, pancham, pangoro, klink, klang, klinklang, combee, vespiquen, bronzor, bronzong, ralts, kirlia, gardevoir, gallade, drifloon, drifblim, gossifleur, eldegoss, cherubi, cherrim, stunky, skuntank, tympole, palpitoad, seismitoad, duskull, dusclops, dusknoir, machop, machoke, machamp, gastly, haunter, gengar, magikarp, gyarados, goldeen, seaking, remoraid, octillery, shellder, cloyster, feebas, milotic, basculin, wishiwashi, pyukumuku, trubbish, garbodor, sizzlipede, centiskorch, rolycoly, carkol, coalossal, diglett, dugtrio, drilbur, excadrill, roggenrola, boldore, gigalith, timburr, gurdurr, conkeldurr, woobat, swoobat, noibat, noivern, onix, steelix, arrokuda, barraskewda, meowth, perrserker, persian, milcery, alcremie, cutiefly, ribombee, ferroseed, ferrothorn, pumpkaboo, gourgeist, pichu, pikachu, raichu, eevee, vaporeon, jolteon, flareon, espeon, umbreon, leafeon, glaceon, sylveon, applin, flapple, appletun, espurr, meowstic, swirlix, slurpuff, spritzee, aromatisse, dewpider, araquanid, wynaut, wobbuffet, farfetchd, sirfetchd, chinchou, lanturn, croagunk, toxicroak, scraggy, scrafty, stunfisk, shuckle, barboach, whiscash, shellos, gastrodon, wimpod, golisopod, binacle, barbaracle, corsola, cursola, impidimp, morgrem, grimmsnarl, hatenna, hattrem, hatterene, salandit, salazzle, pawniard, bisharp, throh, sawk, koffing, weezing, bonsly, sudowoodo, cleffa, clefairy, clefable, togepi, togetic, togekiss, munchlax, snorlax, cottonee, whimsicott, rhyhorn, rhydon, rhyperior, gothita, gothorita, gothitelle, solosis, duosion, reuniclus, karrablast, escavalier, shelmet, accelgor, elgyem, beheeyem, cubchoo, beartic, rufflet, braviary, vullaby, mandibuzz, skorupi, drapion, litwick, lampent, chandelure, inkay, malamar, sneasel, weavile, sableye, mawile, maractus, sigilyph, riolu, lucario, torkoal, mimikyu, cufant, copperajah, qwilfish, frillish, jellicent, mareanie, toxapex, cramorant, toxel, toxtricity, silicobra, sandaconda, hippopotas, hippowdon, durant, heatmor, helioptile, heliolisk, hawlucha, trapinch, vibrava, flygon, axew, fraxure, haxorus, yamask, runerigus, cofagrigus, honedge, doublade, aegislash, ponyta, rapidash, sinistea, polteageist, indeedee, phantump, trevenant, morelull, shiinotic, oranguru, passimian, morpeko, falinks, drampa, turtonator, togedemaru, snom, frosmoth, clobbopus, grapploct, pincurchin, mantyke, mantine, wailmer, wailord, bergmite, avalugg, dhelmise, lapras, lunatone, solrock, mime-jr, mr-mime, mr-rime, darumaka, darmanitan, stonjourner, eiscue, duraludon, rotom, ditto, dracozolt, arctozolt, dracovish, arctovish, charmander, charmeleon, charizard, type-null, silvally, larvitar, pupitar, tyranitar, deino, zweilous, hydreigon, goomy, sliggoo, goodra, jangmo-o, hakamo-o, kommo-o, dreepy, drakloak, dragapult, zacian, zamazenta, eternatus',
ioa:'slowpoke, slowbro, slowking, buneary, lopunny, happiny, chansey, blissey, skwovet, greedent, igglybuff, jigglypuff, wigglytuff, blipbug, dottler, orbeetle, fomantis, lurantis, applin, flapple, appletun, fletchling, fletchinder, talonflame, shinx, luxio, luxray, klefki, pawniard, bisharp, abra, kadabra, alakazam, ralts, kirlia, gardevoir, gallade, krabby, kingler, tentacool, tentacruel, magikarp, gyarados, remoraid, octillery, mantyke, mantine, wingull, pelipper, skorupi, drapion, dunsparce, bouffalant, lickitung, lickilicky, chewtle, drednaw, wooper, quagsire, goomy, sliggoo, goodra, druddigon, shelmet, accelgor, karrablast, escavalier, bulbasaur, ivysaur, venusaur, squirtle, wartortle, blastoise, venipede, whirlipede, scolipede, foongus, amoonguss, comfey, tangela, tangrowth, croagunk, toxicroak, pichu, pikachu, raichu, zorua, zoroark, oranguru, passimian, corphish, crawdaunt, cramorant, goldeen, seaking, arrokuda, barraskewda, staryu, starmie, kubfu, urshifu, emolga, dedenne, morpeko, magnemite, magneton, magnezone, inkay, malamar, wishiwashi, carvanha, sharpedo, lillipup, herdier, stoutland, tauros, miltank, scyther, scizor, pinsir, heracross, dwebble, crustle, wimpod, golisopod, pincurchin, mareanie, toxapex, clobbopus, grapploct, shellder, cloyster, sandygast, palossand, drifloon, drifblim, barboach, whiscash, azurill, marill, azumarill, poliwag, poliwhirl, poliwrath, politoed, psyduck, golduck, whismur, loudred, exploud, woobat, swoobat, skarmory, roggenrola, boldore, gigalith, rockruff, lycanroc, salandit, salazzle, scraggy, scrafty, mienfoo, mienshao, jangmo-o, hakamo-o, kommo-o, sandshrew, sandslash, cubone, marowak, kangaskhan, torkoal, silicobra, sandaconda, sandile, krokorok, krookodile, rufflet, braviary, vullaby, mandibuzz, rhyhorn, rhydon, rhyperior, larvesta, volcarona, chinchou, lanturn, wailmer, wailord, frillish, jellicent, skrelp, dragalge, clauncher, clawitzer, horsea, seadra, kingdra, petilil, lilligant, combee, vespiquen, exeggcute, exeggutor, ditto, porygon, porygon2, porygon-z, zarude',
ct:'snom, frosmoth, wooloo, dubwool, skwovet, greedent, swinub, piloswine, mamoswine, mime-jr, mr-mime, mr-rime, smoochum, jynx, elekid, electabuzz, electivire, magby, magmar, magmortar, audino, vanillite, vanillish, vanilluxe, snorunt, glalie, froslass, sneasel, weavile, cryogonal, snover, abomasnow, phantump, trevenant, swablu, altaria, impidimp, morgrem, grimmsnarl, hatenna, hattrem, hatterene, cleffa, clefairy, clefable, mimikyu, spiritomb, litwick, lampent, chandelure, gothita, gothorita, gothitelle, solosis, duosion, reuniclus, timburr, gurdurr, conkeldurr, barboach, whiscash, magikarp, gyarados, basculin, nidoran-f, nidorina, nidoqueen, nidoran-m, nidorino, nidoking, zigzagoon, linoone, obstagoon, eevee, vaporeon, jolteon, flareon, umbreon, espeon, glaceon, leafeon, sylveon, tyrunt, tyrantrum, amaura, aurorus, bronzor, bronzong, stonjourner, eiscue, dewpider, araquanid, joltik, galvantula, karrablast, escavalier, shelmet, accelgor, sizzlipede, centiskorch, durant, heatmor, darumaka, darmanitan, ponyta, rapidash, absol, cufant, copperajah, dreepy, drakloak, dragapult, bagon, shelgon, salamence, gible, gabite, garchomp, druddigon, delibird, cubchoo, beartic, omanyte, omastar, kabuto, kabutops, aerodactyl, carbink, beldum, metang, metagross, sinistea, polteageist, riolu, lucario, deino, zweilous, hydreigon, larvitar, pupitar, tyranitar, bergmite, avalugg, zubat, golbat, crobat, tirtouga, carracosta, archen, archeops, baltoy, claydol, golett, golurk, yamper, boltund, morpeko, pincurchin, spheal, sealeo, walrein, dhelmise, rookidee, corvisquire, corviknight, gossifleur, eldegoss, cottonee, whimsicott, shuckle, indeedee, munchlax, snorlax, sableye, mawile, rolycoly, carkol, coalossal, ferroseed, ferrothorn, noibat, noivern, lileep, cradily, anorith, armaldo, relicanth, feebas, milotic, lapras, aron, lairon, aggron, dratini, dragonair, dragonite, regirock, regice, registeel, regieleki, regidrago, articuno, zapdos, moltres, cobalion, terrakion, virizion, glastrier, spectrier, calyrex',
sinnoh:'turtwig, grotle, torterra, chimchar, monferno, infernape, piplup, prinplup, empoleon, starly, staravia, staraptor, bidoof, bibarel, kricketot, kricketune, shinx, luxio, luxray, abra, kadabra, alakazam, magikarp, gyarados, budew, roselia, roserade, zubat, golbat, crobat, geodude, graveler, golem, onix, steelix, cranidos, rampardos, shieldon, bastiodon, machop, machoke, machamp, psyduck, golduck, burmy, wormadam, mothim, wurmple, silcoon, beautifly, cascoon, dustox, combee, vespiquen, pachirisu, buizel, floatzel, cherubi, cherrim, shellos, gastrodon, heracross, aipom, ambipom, drifloon, drifblim, buneary, lopunny, gastly, haunter, gengar, misdreavus, mismagius, murkrow, honchkrow, glameow, purugly, goldeen, seaking, barboach, whiscash, chingling, chimecho, stunky, skuntank, meditite, medicham, bronzor, bronzong, ponyta, rapidash, bonsly, sudowoodo, mime-jr, mr-mime, happiny, chansey, blissey, cleffa, clefairy, clefable, chatot, pichu, pikachu, raichu, hoothoot, noctowl, spiritomb, gible, gabite, garchomp, munchlax, snorlax, unown, riolu, lucario, wooper, quagsire, wingull, pelipper, girafarig, hippopotas, hippowdon, azurill, marill, azumarill, skorupi, drapion, croagunk, toxicroak, carnivine, remoraid, octillery, finneon, lumineon, tentacool, tentacruel, feebas, milotic, mantyke, mantine, snover, abomasnow, sneasel, weavile, uxie, mesprit, azelf, dialga, palkia, manaphy',
hisui:'rowlet, dartrix, decidueye, cyndaquil, quilava, typhlosion, oshawott, dewott, samurott, bidoof, bibarel, starly, staravia, staraptor, shinx, luxio, luxray, wurmple, silcoon, beautifly, cascoon, dustox, ponyta, rapidash, eevee, vaporeon, jolteon, flareon, espeon, umbreon, leafeon, glaceon, sylveon, zubat, golbat, crobat, drifloon, drifblim, kricketot, kricketune, buizel, floatzel, burmy, wormadam, mothim, geodude, graveler, golem, stantler, wyrdeer, munchlax, snorlax, paras, parasect, pichu, pikachu, raichu, abra, kadabra, alakazam, chimchar, monferno, infernape, buneary, lopunny, cherubi, cherrim, psyduck, golduck, combee, vespiquen, scyther, kleavor, scizor, heracross, mime-jr, mr-mime, aipom, ambipom, magikarp, gyarados, shellos, gastrodon, qwilfish, overqwil, happiny, chansey, blissey, budew, roselia, roserade, carnivine, petilil, lilligant, tangela, tangrowth, barboach, whiscash, croagunk, toxicroak, ralts, kirlia, gardevoir, gallade, yanma, yanmega, hippopotas, hippowdon, pachirisu, stunky, skuntank, teddiursa, ursaring, ursaluna, goomy, sliggoo, goodra, onix, steelix, rhyhorn, rhydon, rhyperior, bonsly, sudowoodo, lickitung, lickilicky, togepi, togetic, togekiss, turtwig, grotle, torterra, porygon, porygon2, porygon-z, gastly, haunter, gengar, spiritomb, murkrow, honchkrow, unown, spheal, sealeo, walrein, remoraid, octillery, skorupi, drapion, growlithe, arcanine, glameow, purugly, machop, machoke, machamp, chatot, duskull, dusclops, dusknoir, piplup, prinplup, empoleon, mantyke, mantine, basculin, basculegion, vulpix, ninetales, tentacool, tentacruel, finneon, lumineon, magby, magmar, magmortar, magnemite, magneton, magnezone, bronzor, bronzong, elekid, electabuzz, electivire, gligar, gliscor, gible, gabite, garchomp, nosepass, probopass, voltorb, electrode, rotom, chingling, chimecho, misdreavus, mismagius, cleffa, clefairy, clefable, sneasel, sneasler, weavile, snorunt, glalie, froslass, cranidos, rampardos, shieldon, bastiodon, swinub, piloswine, mamoswine, bergmite, avalugg, snover, abomasnow, zorua, zoroark, rufflet, braviary, riolu, lucario, uxie, mesprit, azelf, heatran, regigigas, cresselia, tornadus, thundurus, landorus, enamorus, dialga, palkia, giratina, arceus, phione, manaphy, shaymin, darkrai',
paldea:'sprigatito, floragato, meowscarada, fuecoco, crocalor, skeledirge, quaxly, quaxwell, quaquaval, lechonk, oinkologne, tarountula, spidops, nymble, lokix, hoppip, skiploom, jumpluff, fletchling, fletchinder, talonflame, pawmi, pawmo, pawmot, houndour, houndoom, yungoos, gumshoos, skwovet, greedent, sunkern, sunflora, kricketot, kricketune, scatterbug, spewpa, vivillon, combee, vespiquen, rookidee, corvisquire, corviknight, happiny, chansey, blissey, azurill, marill, azumarill, surskit, masquerain, buizel, floatzel, wooper, clodsire, psyduck, golduck, chewtle, drednaw, igglybuff, jigglypuff, wigglytuff, ralts, kirlia, gardevoir, gallade, drowzee, hypno, gastly, haunter, gengar, tandemaus, maushold, pichu, pikachu, raichu, fidough, dachsbun, slakoth, vigoroth, slaking, bounsweet, steenee, tsareena, smoliv, dolliv, arboliva, bonsly, sudowoodo, rockruff, lycanroc, rolycoly, carkol, coalossal, shinx, luxio, luxray, starly, staravia, staraptor, oricorio, mareep, flaaffy, ampharos, petilil, lilligant, shroomish, breloom, applin, flapple, appletun, spoink, grumpig, squawkabilly, misdreavus, mismagius, makuhita, hariyama, crabrawler, crabominable, salandit, salazzle, phanpy, donphan, cufant, copperajah, gible, gabite, garchomp, nacli, naclstack, garganacl, wingull, pelipper, magikarp, gyarados, arrokuda, barraskewda, basculin, gulpin, swalot, meowth, persian, drifloon, drifblim, flabebe, floette, florges, diglett, dugtrio, torkoal, numel, camerupt, bronzor, bronzong, axew, fraxure, haxorus, mankey, primeape, annihilape, meditite, medicham, riolu, lucario, charcadet, armarouge, ceruledge, barboach, whiscash, tadbulb, bellibolt, goomy, sliggoo, goodra, croagunk, toxicroak, wattrel, kilowattrel, eevee, vaporeon, jolteon, flareon, espeon, umbreon, leafeon, glaceon, sylveon, dunsparce, dudunsparce, deerling, sawsbuck, girafarig, farigiraf, grimer, muk, maschiff, mabosstiff, toxel, toxtricity, dedenne, pachirisu, shroodle, grafaiai, stantler, foongus, amoonguss, voltorb, electrode, magnemite, magneton, magnezone, ditto, growlithe, arcanine, teddiursa, ursaring, zangoose, seviper, swablu, altaria, skiddo, gogoat, tauros, litleo, pyroar, stunky, skuntank, zorua, zoroark, sneasel, weavile, murkrow, honchkrow, gothita, gothorita, gothitelle, sinistea, polteageist, mimikyu, klefki, indeedee, bramblin, brambleghast, toedscool, toedscruel, tropius, fomantis, lurantis, klawf, capsakid, scovillain, cacnea, cacturne, rellor, rabsca, venonat, venomoth, pineco, forretress, scyther, scizor, heracross, flittle, espathra, hippopotas, hippowdon, sandile, krokorok, krookodile, silicobra, sandaconda, mudbray, mudsdale, larvesta, volcarona, bagon, shelgon, salamence, tinkatink, tinkatuff, tinkaton, hatenna, hattrem, hatterene, impidimp, morgrem, grimmsnarl, wiglett, wugtrio, bombirdier, finizen, palafin, varoom, revavroom, cyclizar, orthworm, sableye, shuppet, banette, falinks, hawlucha, spiritomb, noibat, noivern, dreepy, drakloak, dragapult, glimmet, glimmora, rotom, greavard, houndstone, oranguru, passimian, komala, larvitar, pupitar, tyranitar, stonjourner, eiscue, pincurchin, sandygast, palossand, slowpoke, slowbro, slowking, shellos, gastrodon, shellder, cloyster, qwilfish, luvdisc, finneon, lumineon, bruxish, alomomola, skrelp, dragalge, clauncher, clawitzer, tynamo, eelektrik, eelektross, mareanie, toxapex, flamigo, dratini, dragonair, dragonite, snom, frosmoth, snover, abomasnow, delibird, cubchoo, beartic, snorunt, glalie, froslass, cryogonal, cetoddle, cetitan, bergmite, avalugg, rufflet, braviary, pawniard, bisharp, kingambit, deino, zweilous, hydreigon, veluza, dondozo, tatsugiri, great-tusk, scream-tail, brute-bonnet, flutter-mane, slither-wing, sandy-shocks, iron-treads, iron-bundle, iron-hands, iron-jugulis, iron-moth, iron-thorns, frigibax, arctibax, baxcalibur, gimmighoul, gholdengo, wo-chien, chien-pao, ting-lu, chi-yu, roaring-moon, iron-valiant, koraidon, miraidon',
kita:'spinarak, ariados, yanma, yanmega, wooper, quagsire, poochyena, mightyena, volbeat, illumise, corphish, crawdaunt, sewaddle, swadloon, leavanny, cutiefly, ribombee, ekans, arbok, pichu, pikachu, raichu, bellsprout, weepinbell, victreebel, sentret, furret, starly, staravia, staraptor, fomantis, lurantis, applin, flapple, appletun, dipplin, vulpix, ninetales, poliwag, poliwhirl, poliwrath, politoed, magikarp, gyarados, hoothoot, noctowl, aipom, ambipom, heracross, swinub, piloswine, mamoswine, stantler, seedot, nuzleaf, shiftry, ralts, kirlia, gardevoir, gallade, kricketot, kricketune, pachirisu, riolu, lucario, petilil, lilligant, phantump, trevenant, rockruff, lycanroc, skwovet, greedent, toedscool, toedscruel, poltchageist, sinistcha, growlithe, arcanine, geodude, graveler, golem, bonsly, sudowoodo, timburr, gurdurr, conkeldurr, noibat, noivern, arrokuda, barraskewda, hatenna, hattrem, hatterene, morpeko, orthworm, tandemaus, maushold, mankey, primeape, annihilape, munchlax, snorlax, lotad, lombre, ludicolo, nosepass, probopass, shinx, luxio, luxray, grubbin, charjabug, vikavolt, oricorio, sandshrew, sandslash, gastly, haunter, gengar, gligar, gliscor, houndour, houndoom, spoink, grumpig, vullaby, mandibuzz, mudbray, mudsdale, jangmo-o, hakamo-o, kommo-o, bombirdier, koffing, weezing, mienfoo, mienshao, duskull, dusclops, dusknoir, chingling, chimecho, slugma, magcargo, litwick, lampent, chandelure, surskit, masquerain, cleffa, clefairy, clefable, bronzor, bronzong, glimmet, glimmora, feebas, milotic, dunsparce, dudunsparce, barboach, whiscash, gible, gabite, garchomp, carbink, salandit, salazzle, sneasel, weavile, snorunt, glalie, froslass, tynamo, eelektrik, eelektross, goomy, sliggoo, goodra, ducklett, swanna, chewtle, drednaw, cramorant, pawniard, bisharp, kingambit, mimikyu, impidimp, morgrem, grimmsnarl, indeedee, basculin, basculegion, ursaluna, okidogi, munkidori, fezandipiti, ogerpon',
blue:'doduo, dodrio, exeggcute, exeggutor, rhyhorn, rhydon, rhyperior, venonat, venomoth, elekid, electabuzz, electivire, magby, magmar, magmortar, happiny, chansey, blissey, scyther, scizor, kleavor, tauros, blitzle, zebstrika, girafarig, farigiraf, sandile, krokorok, krookodile, rellor, rabsca, rufflet, braviary, vullaby, mandibuzz, litleo, pyroar, deerling, sawsbuck, smeargle, rotom, milcery, alcremie, trapinch, vibrava, flygon, pikipek, trumbeak, toucannon, tentacool, tentacruel, horsea, seadra, kingdra, bruxish, cottonee, whimsicott, comfey, slakoth, vigoroth, slaking, oddish, gloom, vileplume, bellossom, diglett, dugtrio, grimer, muk, zangoose, seviper, crabrawler, crabominable, oricorio, slowpoke, slowbro, slowking, chinchou, lanturn, inkay, malamar, luvdisc, finneon, lumineon, alomomola, torkoal, fletchling, fletchinder, talonflame, dewpider, araquanid, tyrogue, hitmonlee, hitmonchan, hitmontop, geodude, graveler, golem, drilbur, excadrill, gothita, gothorita, gothitelle, espurr, meowstic, minior, cranidos, rampardos, shieldon, bastiodon, minccino, cinccino, skarmory, swablu, altaria, magnemite, magneton, magnezone, plusle, minun, scraggy, scrafty, golett, golurk, numel, camerupt, sinistea, polteageist, porygon, porygon2, porygon-z, joltik, galvantula, tynamo, eelektrik, eelektross, beldum, metang, metagross, axew, fraxure, haxorus, seel, dewgong, lapras, qwilfish, overqwil, solosis, duosion, reuniclus, snubbull, granbull, cubchoo, beartic, sandshrew, sandslash, vulpix, ninetales, snover, abomasnow, duraludon, archaludon, hydrapple, bulbasaur, ivysaur, venusaur, charmander, charmeleon, charizard, squirtle, wartortle, blastoise, chikorita, bayleef, meganium, cyndaquil, quilava, typhlosion, totodile, croconaw, feraligatr, treecko, grovyle, sceptile, torchic, combusken, blaziken, mudkip, marshtomp, swampert, turtwig, grotle, torterra, chimchar, monferno, infernape, piplup, prinplup, empoleon, snivy, servine, serperior, tepig, pignite, emboar, oshawott, dewott, samurott, chespin, quilladin, chesnaught, fennekin, braixen, delphox, froakie, frogadier, greninja, rowlet, dartrix, decidueye, litten, torracat, incineroar, popplio, brionne, primarina, grookey, thwackey, rillaboom, scorbunny, raboot, cinderace, sobble, drizzile, inteleon, gouging-fire, raging-bolt, iron-crown, iron-boulder, terapagos, walking-wake, iron-leaves, pecharunt',
lumi:'chikorita, bayleef, meganium, tepig, pignite, emboar, totodile, croconaw, feraligatr, fletchling, fletchinder, talonflame, bunnelby, diggersby, scatterbug, spewpa, vivillon, weedle, kakuna, beedrill, pidgey, pidgeotto, pidgeot, mareep, flaaffy, ampharos, patrat, watchog, budew, roselia, roserade, magikarp, gyarados, binacle, barbaracle, staryu, starmie, flabebe, floette, florges, skiddo, gogoat, espurr, meowstic, litleo, pyroar, pancham, pangoro, trubbish, garbodor, dedenne, pichu, pikachu, raichu, cleffa, clefairy, clefable, spinarak, ariados, ekans, arbok, abra, kadabra, alakazam, gastly, haunter, gengar, venipede, whirlipede, scolipede, honedge, doublade, aegislash, bellsprout, weepinbell, victreebel, pansage, simisage, pansear, simisear, panpour, simipour, meditite, medicham, electrike, manectric, ralts, kirlia, gardevoir, gallade, houndour, houndoom, swablu, altaria, audino, spritzee, aromatisse, swirlix, slurpuff, eevee, vaporeon, jolteon, flareon, espeon, umbreon, leafeon, glaceon, sylveon, buneary, lopunny, shuppet, banette, vanillite, vanillish, vanilluxe, numel, camerupt, hippopotas, hippowdon, drilbur, excadrill, sandile, krokorok, krookodile, machop, machoke, machamp, gible, gabite, garchomp, carbink, sableye, mawile, absol, riolu, lucario, slowpoke, slowbro, slowking, carvanha, sharpedo, tynamo, eelektrik, eelektross, dratini, dragonair, dragonite, bulbasaur, ivysaur, venusaur, charmander, charmeleon, charizard, squirtle, wartortle, blastoise, stunfisk, furfrou, inkay, malamar, skrelp, dragalge, clauncher, clawitzer, goomy, sliggoo, goodra, delibird, snorunt, glalie, froslass, snover, abomasnow, bergmite, avalugg, scyther, scizor, pinsir, heracross, emolga, hawlucha, phantump, trevenant, scraggy, scrafty, noibat, noivern, klefki, litwick, lampent, chandelure, aerodactyl, tyrunt, tyrantrum, amaura, aurorus, onix, steelix, aron, lairon, aggron, helioptile, heliolisk, pumpkaboo, gourgeist, larvitar, pupitar, tyranitar, froakie, frogadier, greninja, falinks, chespin, quilladin, chesnaught, skarmory, fennekin, braixen, delphox, bagon, shelgon, salamence, kangaskhan, drampa, beldum, metang, metagross, xerneas, yveltal, zygarde, diancie, mewtwo',
hyper:'mankey, primeape, annihilape, meowth, persian, perrserker, farfetchd, sirfetchd, cubone, marowak, porygon, porygon2, porygon-z, capsakid, scovillain, tinkatink, tinkatuff, tinkaton, cyclizar, glimmet, glimmora, rotom, greavard, houndstone, sandygast, palossand, kecleon, flamigo, cryogonal, dondozo, tatsugiri, frigibax, arctibax, baxcalibur, gimmighoul, gholdengo, qwilfish, overqwil, treecko, grovyle, sceptile, torchic, combusken, blaziken, mudkip, marshtomp, swampert, feebas, milotic, chingling, chimecho, indeedee, purrloin, liepard, munna, musharna, throh, sawk, yamask, cofagrigus, runerigus, wimpod, golisopod, nickit, thievul, clobbopus, grapploct, mimikyu, kleavor, morpeko, golett, golurk, rookidee, corvisquire, corviknight, igglybuff, jigglypuff, wigglytuff, fidough, dachsbun, starly, staravia, staraptor, spoink, grumpig, squawkabilly, crabrawler, crabominable, nacli, naclstack, garganacl, gulpin, swalot, zubat, golbat, crobat, charcadet, armarouge, ceruledge, maschiff, mabosstiff, toxel, toxtricity, shroodle, grafaiai, zangoose, seviper, mime-jr, mr-mime, mr-rime, foongus, amoonguss, heatran, volcanion, cobalion, terrakion, virizion, keldeo, meloetta, genesect, hoopa, marshadow, meltan, melmetal, darkrai, latias, latios, kyogre, groudon, rayquaza, magearna, zeraora'
};
const FIX={'mr-mime':'Mr. Mime','mime-jr':'Mime Jr.','mr-rime':'Mr. Rime',farfetchd:"Farfetch'd",sirfetchd:"Sirfetch'd",'type-null':'Código Cero','porygon-z':'Porygon-Z','nidoran-f':'Nidoran♀','nidoran-m':'Nidoran♂',flabebe:'Flabébé','jangmo-o':'Jangmo-o','hakamo-o':'Hakamo-o','kommo-o':'Kommo-o','ho-oh':'Ho-Oh'};
const nice=s=>window.PD.ES[s]||FIX[s]||s.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(s.startsWith('iron-')||/-(tusk|tail|bonnet|mane|wing|shocks|moon|fire|bolt|wake|chien|pao|lu|yu)$/.test(s)?' ':'-').replace(/^Wo Chien|^Chien Pao|^Ting Lu|^Chi Yu/,m=>m.replace(' ','-'));

const TN={no:'Normal',fu:'Fuego',ag:'Agua',pl:'Planta',el:'Eléctrico',hi:'Hielo',lu:'Lucha',ve:'Veneno',ti:'Tierra',vo:'Volador',ps:'Psíquico',bi:'Bicho',ro:'Roca',fa:'Fantasma',dr:'Dragón',si:'Siniestro',ac:'Acero',ha:'Hada'};
const TY={},NEXT={},PREV={};
for(const line of window.PD.FAM.split('\n')){let p=null;for(const seg of line.split('>')){const [a,m]=seg.split('@'),[n,t]=a.split(':');if(t)TY[n]=t.split(',');if(p){(NEXT[p]=NEXT[p]||[]).push([n,m]);PREV[n]=[p,m]}p=n}}
const TC={Roca:'#8b7a4a',Agua:'#2f7fd6',Eléctrico:'#d9a400',Planta:'#3c9a3c',Veneno:'#8a3fa8',Psíquico:'#e0457b',Fuego:'#e0611f',Tierra:'#a8772d',Hielo:'#3fb0c4',Lucha:'#b8342a',Fantasma:'#5c4a9c',Dragón:'#4a3fcf',Bicho:'#7f9a14',Hada:'#d46fb6',Siniestro:'#4b3c33',Acero:'#6c7a88',Normal:'#8a8a74',Volador:'#7a8ee0',Mixto:'#333a44'};

const chip=c=>`<i style="background:${TC[TN[c]]}">${TN[c]}</i>`;
function method(m){if(G.id==='pla')m=m.replace(/^Intercambio con /,'Usar ').replace(/^Intercambio( por un \w+)?$/,'Cordón Unión');return m}
function typesOf(m){if(G.id==='frlg'&&window.PD.FRLG[m])return window.PD.FRLG[m].split(',');return TY[m]||[]}
const L=(n,t,p,team,es,x)=>({n,t,p,team,es,x});
const GAMES=[
{id:'lgpe',tab:"Let's Go",name:"Let's Go, Pikachu! / Eevee!",year:2018,region:'Kanto',gen:'Gen. 1 (remake)',chips:['153 Pokémon','Sin combates salvajes','Compatible con Pokémon GO'],
 dex:[['Kanto',K151,LOC]],places:PLACES,
 groups:[{title:'Gimnasios',items:[
  L('Brock','Roca','Ciudad Plateada',[['Geodude',11],['Onix',12]]),
  L('Misty','Agua','Ciudad Celeste',[['Psyduck',18],['Starmie',19]]),
  L('Lt. Surge','Eléctrico','Ciudad Carmín',[['Voltorb',25],['Magnemite',25],['Raichu',26]]),
  L('Erika','Planta','Ciudad Azulona',[['Tangela',33],['Weepinbell',33],['Vileplume',34]]),
  L('Koga','Veneno','Ciudad Fucsia',[['Weezing',43],['Muk',43],['Golbat',43],['Venomoth',44]]),
  L('Sabrina','Psíquico','Ciudad Azafrán',[['Mr. Mime',43],['Slowbro',43],['Jynx',43],['Alakazam',44]]),
  L('Blaine','Fuego','Isla Canela',[['Magmar',47],['Rapidash',47],['Ninetales',47],['Arcanine',48]]),
  L('Giovanni','Tierra','Ciudad Verde',[['Dugtrio',49],['Nidoqueen',49],['Nidoking',49],['Rhydon',50]])]},
  {title:'Alto Mando y campeón',items:[
  L('Lorelei','Hielo','Alto Mando',[['Dewgong',51],['Jynx',51],['Cloyster',51],['Slowbro',51],['Lapras',52]]),
  L('Bruno','Lucha','Alto Mando',[['Onix',52],['Hitmonlee',52],['Hitmonchan',52],['Poliwrath',52],['Machamp',53]]),
  L('Agatha','Fantasma','Alto Mando',[['Arbok',53],['Gengar',53],['Golbat',53],['Weezing',53],['Gengar',54]]),
  L('Lance','Dragón','Alto Mando',[['Seadra',54],['Aerodactyl',54],['Gyarados',54],['Charizard',54],['Dragonite',55]]),
  L('Campeón','Mixto','Liga Pokémon',[['Pidgeot',56],['Vileplume',56],['Marowak',56],['Rapidash',56],['Slowbro',56],['Jolteon (en Eevee) / Raichu (en Pikachu)',57]],'',true)]}],
 odds:[['Base',4096],['Amuleto iris',1365],['Combo de captura 31+',341],['Combo 31+ + amuleto + Incienso',273]],
 feat:['<b>Combo de captura:</b> atrapar seguido la misma especie sube la probabilidad de shiny y de IVs altos; se rompe si huye o atrapas otra.','<b>Incienso (Lure):</b> atrae más Pokémon y suma una tirada shiny.','<b>Caramelos:</b> reemplazan las vitaminas para subir estadísticas.','<b>GO Park:</b> traslada Pokémon de Kanto desde Pokémon GO; Meltan y Melmetal solo llegan por GO.','<b>Mew:</b> se consigue con la Poké Ball Plus.','<b>Maestros Pokémon:</b> postgame con un rival por especie.'],
 extra:[['Combo de captura',`<table class="t"><thead><tr><th>Combo</th><th>IVs al máximo</th><th>Shiny</th><th>Shiny + amuleto + incienso</th><th>Aparición rara</th></tr></thead><tbody>
<tr><td>0–1</td><td>0</td><td>1/4096</td><td>1/1024</td><td>0,5 %</td></tr><tr><td>2–5</td><td>0</td><td>1/4096</td><td>1/1024</td><td>0,75 %</td></tr>
<tr><td>6–10</td><td>1</td><td>1/4096</td><td>1/1024</td><td>1 %</td></tr><tr><td>11–20</td><td>2</td><td>1/1024</td><td>1/585</td><td>50 %</td></tr>
<tr><td>21–30</td><td>3</td><td>1/512</td><td>1/372</td><td>50 %</td></tr><tr><td><b>31+</b></td><td><b>4</b></td><td><b>1/341</b></td><td><b>1/273</b></td><td><b>50 %</b></td></tr></tbody></table>
<p class="note">Los saltos están en 11, 21 y 31 (no en cada 10 exacto). El bono de shiny solo afecta a la siguiente aparición de esa especie: sigue capturando para mantenerlo. Huir no rompe el combo; capturar otra especie, sí.</p>`],['Apariciones raras',`<ul><li><b>Bulbasaur:</b> Bosque Verde</li><li><b>Charmander:</b> Rutas 3, 4 y Túnel Roca</li><li><b>Squirtle:</b> Rutas 24, 25 e Islas Espuma</li><li><b>Hitmonlee / Hitmonchan:</b> Calle Victoria</li><li><b>Chansey:</b> casi todas las rutas y varios edificios</li><li><b>Lapras:</b> Rutas 19, 20</li><li><b>Porygon:</b> Ruta 7</li><li><b>Snorlax:</b> Cueva Celeste</li><li><b>Charizard, Dragonite y aves legendarias:</b> volando en el cielo, postgame (las aves ≈1/2000 por tirada; el incienso da 2 tiradas)</li></ul>
<p class="note">El combo puede seguir de una ruta a otra: haz combo en una ruta y cambia a la del raro que buscas.</p>`]],
 iris:'Lo da el empleado de Game Freak del hotel de Ciudad Azulona al completar la Pokédex de Kanto. Añade 2 tiradas extra: de 1/4096 a ≈1/1365, y se suma al combo de captura.'},

{id:'swsh',tab:'Espada/Escudo',name:'Espada / Escudo',year:2019,region:'Galar',gen:'Gen. 8',chips:['400 Galar','+ Isla de la Armadura','+ Corona Nieves','Dinamax'],
 dex:[['Galar',DEX.galar],['Isla Armadura',DEX.ioa],['Corona Nieves',DEX.ct]],rr:[1,10],places:['Área Silvestre','Isla Armadura','Corona Nieves','Bosque Letargo','Mina de Galar','Bosque Lumirinto','Lake of Outrage','Bridge Field','Dusty Bowl','Giant\'s Cap','Pesca','Surf','Sacudir árboles'],locNote:'Ubicaciones de rutas, Área Silvestre, Isla de la Armadura y Corona Nieves (zonas del DLC y del Área Silvestre en inglés). No incluye guaridas de Incursiones Dinamax. Fuente: PokémonDB.',
 groups:[{title:'Gimnasios',items:[
  L('Milo','Planta','Turffield',[['Gossifleur',19],['Eldegoss ⓓ',20]]),
  L('Cathy','Agua','Hulbury',[['Goldeen',22],['Arrokuda',23],['Drednaw ⓓ',24]],'Nessa'),
  L('Naboru','Fuego','Motostoke',[['Ninetales',25],['Arcanine',25],['Centiskorch Ⓖ',27]],'Kabu'),
  L('Judith (Espada)','Lucha','Stow-on-Side',[['Hitmontop',34],['Pangoro',34],["Sirfetch'd",35],['Machamp Ⓖ',36]],'Bea'),
  L('Alistair (Escudo)','Fantasma','Stow-on-Side',[['Yamask',34],['Mimikyu',34],['Cursola',35],['Gengar Ⓖ',36]],'Allister'),
  L('Sally','Hada','Ballonlea',[['Weezing',36],['Mawile',36],['Togekiss',37],['Alcremie Ⓖ',38]],'Opal'),
  L('Morris (Espada)','Roca','Circhester',[['Barbaracle',40],['Shuckle',40],['Stonjourner',41],['Coalossal Ⓖ',42]],'Gordie'),
  L('Mel (Escudo)','Hielo','Circhester',[['Frosmoth',40],['Darmanitan',40],['Eiscue',41],['Lapras Ⓖ',42]],'Melony'),
  L('Nerio','Siniestro','Spikemuth',[['Scrafty',44],['Malamar',45],['Skuntank',45],['Obstagoon',46]],'Piers'),
  L('Roy','Dragón','Hammerlocke',[['Gigalith',46],['Flygon',47],['Sandaconda',46],['Duraludon Ⓖ',48]],'Raihan')]},
  {title:'Torneo de Campeones',items:[
  L('Roxy','Siniestro','Semifinal',[['Liepard',47],['Toxicroak',47],['Scrafty',47],['Morpeko',48],['Grimmsnarl',49]],'Marnie'),
  L('Paul','Mixto','Semifinal',[['Pincurchin',47],['Snorlax',47],['Dubwool',48],['Corviknight',48],['Inicial (según el tuyo)',49]],'Hop'),
  L('Berto','Hada','Final',[['Mawile',51],['Gardevoir',51],['Rapidash',52],['Hatterene',53]],'Bede'),
  L('Cathy','Agua','Final',[['Golisopod',51],['Pelipper',51],['Barraskewda',52],['Seaking',52],['Drednaw',53]],'Nessa'),
  L('Judith / Alistair','Mixto','Final',[['Hawlucha / Dusknoir',52],['Grapploct / Chandelure',52],["Sirfetch'd / Cursola",53],['Falinks / Polteageist',53],['Machamp / Gengar',54]],'Bea / Allister'),
  L('Roy','Dragón','Final',[['Torkoal',53],['Goodra',54],['Turtonator',54],['Flygon',54],['Duraludon',55]],'Raihan'),
  L('Campeón','Mixto','Estadio Wyndon',[['Aegislash',62],['Dragapult',62],['Haxorus',63],['Seismitoad / Mr. Rime / Rhyperior',64],['Inicial con ventaja sobre el tuyo',64],['Charizard Ⓖ',65]],'',true)]}],
 noteBoss:'ⓓ = Dinamax · Ⓖ = Gigamax. Judith/Morris salen en Espada; Alistair/Mel en Escudo.',
 odds:[['Base',4096],['Amuleto iris',1365],['Método Masuda',683],['Masuda + amuleto',512],['Aventuras Dinamax',300],['Aventuras Dinamax + amuleto',100]],
 feat:['<b>Dinamax y Gigamax:</b> 3 turnos gigantes por combate; Gigamax cambia la forma y da un movimiento exclusivo.','<b>Área Silvestre:</b> zona abierta con clima que cambia los Pokémon que aparecen.','<b>Incursiones Dinamax:</b> en las guaridas con luz roja/morada; se juegan en grupo de 4.','<b>Aventuras Dinamax (Corona Nieves):</b> la mejor forma de conseguir legendarios shiny.','<b>Contador de combate:</b> derrotar muchas veces la misma especie hace aparecer “Pokémon con aura” y mejora el shiny de esa especie.','<b>Shiny cuadrados:</b> variante visual exclusiva de esta generación.','<b>Curry:</b> sube amistad y se colecciona en la Curridex.'],
 extra:[['Límite de captura por medalla',`<table class="t"><thead><tr><th>Medalla</th><th>Nivel máx. capturable</th></tr></thead><tbody>
<tr><td>Ninguna</td><td>20</td></tr><tr><td>Planta (Milo)</td><td>25</td></tr><tr><td>Agua (Cathy)</td><td>30</td></tr><tr><td>Fuego (Naboru)</td><td>35</td></tr>
<tr><td>Lucha / Fantasma</td><td>40</td></tr><tr><td>Hada (Sally)</td><td>45</td></tr><tr><td>Roca / Hielo</td><td>50</td></tr><tr><td>Siniestro (Nerio)</td><td>55</td></tr><tr><td>Dragón (Roy)</td><td>Sin límite</td></tr></tbody></table>
<p class="note">Por encima de ese nivel el juego dice que el Pokémon “parece muy fuerte” y no te deja lanzar Poké Balls. Muy común en el Área Silvestre.</p>`],['Penalización por nivel',`<p>Hasta que tengas la <b>8.ª medalla</b>, si el Pokémon salvaje tiene <b>más nivel que tu Pokémon activo</b>, la probabilidad de captura se multiplica por <b>≈0,1</b> (410/4096). Es decir, es unas 10 veces más difícil.</p>
<p class="note">Truco: saca a combatir a tu Pokémon de mayor nivel antes de lanzar la Ball, aunque luego lo cambies. Con las 8 medallas la penalización desaparece. Aplica igual en Diamante Brillante/Perla Reluciente.</p>`]],
 iris:'Al completar la Pokédex de Galar, el director de Game Freak te lo da en el hotel de Circhester. Suma 2 tiradas (≈1/1365). En las Aventuras Dinamax lo cambia todo: de 1/300 a 1/100.'},

{id:'bdsp',tab:'DB/PR',name:'Diamante Brillante / Perla Reluciente',year:2021,region:'Sinnoh',gen:'Gen. 4 (remake)',chips:['151 Sinnoh','493 Nacional','Gran Subsuelo'],
 dex:[['Sinnoh',DEX.sinnoh],['Nacional',NAT]],rr:[201,230],places:['Monte Corona','Bosque Vetusto','Gran Pantano','Calle Victoria','Montaña Dura','Isla Hierro','Forja Fuego','Valle Eólico','Jardín Trofeo','Lago Veraz','Lago Valor','Lago Agudeza','Cueva Extravío','Cueva Retorno','Torre Perdida','Ruinas Sosiego','Manantial Adiós','Árbol de miel','Gran Subsuelo','Grassland','Sunlit','Spacious','Riverbank','Fountainspring','Still-Water','Swampy','Bogsunk','Rocky','Big Bluff','Dazzling','Stargleam','Glacial','Icy','Sandsear','Typhlo','Volcanic','Whiteout'],locNote:'Ubicaciones completas: rutas, ciudades, cuevas y las 18 grutas del Gran Subsuelo (nombres de grutas en inglés). Fuente: PokémonDB y Serebii.',
 groups:[{title:'Gimnasios',items:[
  L('Roco','Roca','Ciudad Pirita',[['Geodude',12],['Onix',12],['Cranidos',14]],'Roark'),
  L('Gardenia','Planta','Ciudad Vetusta',[['Cherubi',19],['Turtwig',19],['Roserade',22]]),
  L('Brega','Lucha','Ciudad Rocavelo',[['Meditite',27],['Machoke',27],['Lucario',30]],'Maylene'),
  L('Mananti','Agua','Ciudad Pradera',[['Gyarados',27],['Quagsire',27],['Floatzel',30]],'Crasher Wake'),
  L('Fantina','Fantasma','Ciudad Corazón',[['Drifblim',32],['Gengar',34],['Mismagius',36]]),
  L('Acerón','Acero','Ciudad Canal',[['Bronzor',36],['Steelix',36],['Bastiodon',39]],'Byron'),
  L('Inverna','Hielo','Ciudad Puntaneva',[['Snover',38],['Sneasel',38],['Medicham',40],['Abomasnow',42]],'Candice'),
  L('Lectro','Eléctrico','Ciudad Marina',[['Raichu',46],['Ambipom',47],['Octillery',47],['Luxray',49]],'Volkner')]},
  {title:'Alto Mando y campeona',items:[
  L('Alecrán','Bicho','Alto Mando',[['Dustox',53],['Beautifly',53],['Vespiquen',54],['Heracross',54],['Drapion',57]],'Aaron'),
  L('Gaia','Tierra','Alto Mando',[['Quagsire',55],['Whiscash',55],['Sudowoodo',56],['Golem',56],['Hippowdon',59]],'Bertha'),
  L('Fausto','Fuego','Alto Mando',[['Steelix',57],['Lopunny',57],['Rapidash',58],['Drifblim',58],['Infernape',61]],'Flint'),
  L('Delos','Psíquico','Alto Mando',[['Mr. Mime',59],['Girafarig',59],['Medicham',60],['Alakazam',60],['Bronzong',63]],'Lucian'),
  L('Campeona','Mixto','Liga Pokémon',[['Roserade',60],['Gastrodon',60],['Spiritomb',61],['Lucario',63],['Milotic',63],['Garchomp',66]],'',true)]},
  {post:true,title:'Revanchas de gimnasio · tras la Pokédex Nacional, una vez al día',items:[
  L('Roco','Roca','Ciudad Pirita',[['Relicanth',64],['Aerodactyl',66],['Tyranitar',68],['Probopass',68],['Armaldo',70],['Rampardos',72]],'Roark'),
  L('Gardenia','Planta','Ciudad Vetusta',[['Jumpluff',66],['Breloom',68],['Torterra',68],['Cherrim',69],['Sunflora',70],['Roserade',72]]),
  L('Brega','Lucha','Ciudad Rocavelo',[['Hitmontop',64],['Breloom',66],['Heracross',68],['Infernape',70],['Medicham',72],['Lucario',74]],'Maylene'),
  L('Mananti','Agua','Ciudad Pradera',[['Politoed',68],['Kingdra',68],['Ludicolo',68],['Huntail',70],['Gyarados',70],['Floatzel',72]],'Crasher Wake'),
  L('Fantina','Fantasma','Ciudad Corazón',[['Banette',65],['Drifblim',68],['Dusknoir',70],['Mismagius',70],['Froslass',72],['Gengar',72]]),
  L('Acerón','Acero','Ciudad Canal',[['Skarmory',69],['Steelix',69],['Magnezone',70],['Empoleon',70],['Aggron',72],['Bastiodon',72]],'Byron'),
  L('Inverna','Hielo','Ciudad Puntaneva',[['Abomasnow',68],['Mamoswine',68],['Jynx',70],['Froslass',70],['Glaceon',70],['Weavile',72]],'Candice'),
  L('Lectro','Eléctrico','Ciudad Marina',[['Lanturn',66],['Jolteon',68],['Pelipper',70],['Raichu',70],['Luxray',70],['Electivire',75]],'Volkner')]},
  {post:true,title:'Liga · revancha 1 (tras la Pokédex Nacional)',items:[
  L('Alecrán','Bicho','Alto Mando',[['Yanmega',65],['Scizor',65],['Vespiquen',66],['Heracross',67],['Drapion',69]],'Aaron'),
  L('Gaia','Tierra','Alto Mando',[['Whiscash',66],['Golem',68],['Hippowdon',68],['Gliscor',69],['Rhyperior',71]],'Bertha'),
  L('Fausto','Fuego','Alto Mando',[['Houndoom',68],['Rapidash',69],['Flareon',71],['Infernape',71],['Magmortar',73]],'Flint'),
  L('Delos','Psíquico','Alto Mando',[['Mr. Mime',69],['Bronzong',70],['Espeon',71],['Alakazam',72],['Gallade',75]],'Lucian'),
  L('Campeona','Mixto','Liga Pokémon',[['Spiritomb',74],['Roserade',74],['Milotic',74],['Togekiss',76],['Lucario',76],['Garchomp',78]],'',true)]},
  {post:true,title:'Liga · revancha 2, la más fuerte (más adelante en el postgame)',items:[
  L('Alecrán','Bicho','Alto Mando',[['Yanmega',75],['Scizor',75],['Flygon',75],['Vespiquen',77],['Heracross',77],['Drapion',79]],'Aaron'),
  L('Gaia','Tierra','Alto Mando',[['Whiscash',76],['Nidoking',78],['Hippowdon',78],['Mamoswine',78],['Gliscor',79],['Rhyperior',81]],'Bertha'),
  L('Fausto','Fuego','Alto Mando',[['Ninetales',78],['Houndoom',78],['Rapidash',79],['Infernape',81],['Arcanine',81],['Magmortar',83]],'Flint'),
  L('Delos','Psíquico','Alto Mando',[['Mr. Mime',79],['Bronzong',80],['Espeon',81],['Alakazam',82],['Slowbro',82],['Gallade',85]],'Lucian'),
  L('Campeona','Mixto','Liga Pokémon',[['Spiritomb',84],['Milotic',84],['Porygon-Z',85],['Togekiss',86],['Lucario',86],['Garchomp',88]],'',true)]}],
 noteBoss:'La campeona de Sinnoh es famosa por su dificultad: su as llega a Nv. 66, tres por encima del último miembro del Alto Mando.',
 odds:[['Base',4096],['Amuleto iris',1365],['Método Masuda',683],['Masuda + amuleto',512],['Poké Radar (cadena 40)',99]],
 feat:['<b>Poké Radar:</b> encadenar la misma especie en hierba que se agita; a cadena 40 el shiny es ≈1/99 y la cadena guarda bien los IVs.','<b>Gran Subsuelo:</b> Grutas Pokémon con especies de otras regiones; las estatuas cambian qué aparece.','<b>Parque Ramanas:</b> postgame para legendarios de otras regiones.','<b>Concursos Pokémon</b> y <b>Pokétch</b>.','<b>MOs ya no ocupan movimiento:</b> se usan con el Pokétch.'],
 extra:[['Gran Subsuelo: nivel según medallas',`<table class="t"><thead><tr><th>Progreso</th><th>Nivel de los Pokémon</th></tr></thead><tbody>
<tr><td>1 medalla</td><td>16–20</td></tr><tr><td>2 medallas</td><td>25–29</td></tr><tr><td>3 medallas</td><td>29–33</td></tr><tr><td>4 medallas</td><td>33–37</td></tr>
<tr><td>5 medallas</td><td>36–40</td></tr><tr><td>6 medallas</td><td>39–43</td></tr><tr><td>7 medallas</td><td>42–46</td></tr><tr><td>8 medallas</td><td>50–55</td></tr><tr><td><b>Alto Mando vencido</b></td><td><b>58–63</b></td></tr></tbody></table>
<p class="note">Además aparecen más especies al conseguir medallas, MT (Surf, Cascada…) y la Pokédex Nacional. Todos traen al menos un movimiento huevo si pueden. Ojo: como suben de nivel contigo, suelen superar a tu equipo y se activa la penalización de captura.</p>`],['Penalización por nivel',`<p>Hasta que tengas la <b>8.ª medalla</b>, si el Pokémon salvaje tiene <b>más nivel que tu Pokémon activo</b>, la probabilidad de captura se multiplica por <b>≈0,1</b> (410/4096). Es decir, es unas 10 veces más difícil.</p>
<p class="note">Truco: saca a combatir a tu Pokémon de mayor nivel antes de lanzar la Ball, aunque luego lo cambies. Con las 8 medallas la penalización desaparece. Aplica igual en Espada/Escudo.</p>`]],
 iris:'Lo entrega el Prof. Oak al completar la Pokédex Nacional. Suma 2 tiradas (≈1/1365) y con Masuda llega a 1/512. No afecta al Poké Radar, que ya tiene su propia fórmula.'},

{id:'pla',tab:'Arceus',name:'Leyendas Pokémon: Arceus',year:2022,region:'Hisui',gen:'Gen. 8 (Leyendas)',chips:['242 Hisui','Mundo abierto','Sin gimnasios'],
 dex:[['Hisui',DEX.hisui]],rr:[0,-1],places:['Llanura Obsidiana','Pantanal Carmesí','Costa Cobalto','Altiplanicie Corona','Tierras Alabastro','de noche','Distorsiones'],locNote:'Ubicaciones por región de Hisui (sin subzonas). Fuente: Nintendo Life.',bossTitle:'Señores y Damas (Nobles)',
 groups:[{title:'Nobles en orden de historia',items:[
  L('Señor del Bosque','Bicho','Llanura Obsidiana · guardián Lian',[['Kleavor',18]],'Lord of the Woods'),
  L('Dama de la Cresta','Planta','Pantanal Carmesí · guardiana Arezu',[['Lilligant (Hisui)',30]],'Lady of the Ridge'),
  L('Señor de las Islas','Fuego','Costa Cobalto · guardiana Palina',[['Arcanine (Hisui)',36]],'Lord of the Isles'),
  L('Señor de la Hondonada','Eléctrico','Altiplanicie Corona · guardiana Melli',[['Electrode (Hisui)',46]],'Lord of the Hollow'),
  L('Señor de la Tundra','Hielo','Tierras Alabastro · guardián Gaeric',[['Avalugg (Hisui)',56]],'Lord of the Tundra')]}],
 noteBoss:'No hay Liga: los jefes son Nobles “frenéticos” que calmas con bálsamos. Las revanchas postgame son a nivel 70.',
 odds:[['Base',4096],['Amuleto iris',1024],['Brote masivo + todo',158],['Brote masivo masivo + todo',128]],
 feat:['<b>Tareas de investigación:</b> cada especie sube de nivel 1 a 10 (y “perfecta”); eso suma tiradas shiny.','<b>Alfas:</b> Pokémon grandes de ojos rojos, más fuertes y a veces shiny.','<b>Brotes masivos</b> y <b>brotes masivos masivos</b>: el mejor método shiny del juego.','<b>Distorsiones espaciotemporales:</b> sueltan objetos y Pokémon raros.','<b>Estilo Ágil / Fuerte:</b> cambia velocidad y potencia de los movimientos.','<b>Sonido de shiny:</b> suena un tintineo al aparecer uno cerca.'],
 iris:'Lo da el Prof. Laventon cuando todas las entradas llegan a nivel de investigación 10. Aquí es más fuerte que en otros juegos (+3 tiradas, ≈1/1024) y se acumula con investigación perfecta y brotes.'},

{id:'sv',tab:'Escarlata/Púrpura',name:'Escarlata / Púrpura',year:2022,region:'Paldea',gen:'Gen. 9',chips:['400 Paldea','+ La máscara turquesa','+ El disco índigo','Teracristal'],
 dex:[['Paldea',DEX.paldea],['Noroteo',DEX.kita],['Arándano',DEX.blue]],rr:[0,-1],places:['Prov. Sur','Prov. Este','Prov. Oeste','Prov. Norte','Mar del','Montaña Glaseado','Lago Casseroya','Desierto Asado','Pasaje Dalizapa','Bosque Tagtree','Zona Cero','Noroteo','Terrario','Sabana','Costa','Cañón','Polar','de noche'],locNote:'Ubicaciones por provincia y zona de Paldea, Noroteo y los biomas del Terrario (nombres de Noroteo en inglés). Fuente: Nintendo Life.',
 groups:[{title:'Gimnasios (orden sugerido)',items:[
  L('Katy','Bicho','Cortondo',[['Nymble',14],['Tarountula',14],['Teddiursa ✦Bicho',15]]),
  L('Brassius','Planta','Artazon',[['Petilil',16],['Smoliv',16],['Sudowoodo ✦Planta',17]]),
  L('Iono','Eléctrico','Levincia',[['Wattrel',23],['Bellibolt',23],['Luxio',23],['Mismagius ✦Eléctrico',24]]),
  L('Kofu','Agua','Cascarrafa',[['Veluza',29],['Wugtrio',29],['Crabominable ✦Agua',30]]),
  L('Larry','Normal','Medali',[['Komala',35],['Dudunsparce',35],['Staraptor ✦Normal',36]]),
  L('Ryme','Fantasma','Montenevera · combate doble',[['Banette',41],['Mimikyu',41],['Houndstone',41],['Toxtricity ✦Fantasma',42]]),
  L('Tulip','Psíquico','Alfornada',[['Farigiraf',44],['Gardevoir',44],['Espathra',44],['Florges ✦Psíquico',45]]),
  L('Grusha','Hielo','Glaseado',[['Frosmoth',47],['Beartic',47],['Cetitan',47],['Altaria ✦Hielo',48]])]},
  {title:'Alto Mando y campeona',items:[
  L('Rika','Tierra','Alto Mando',[['Whiscash',57],['Camerupt',57],['Donphan',57],['Dugtrio',57],['Clodsire ✦Tierra',58]]),
  L('Poppy','Acero','Alto Mando',[['Copperajah',58],['Magnezone',58],['Bronzong',58],['Corviknight',58],['Tinkaton ✦Acero',59]]),
  L('Larry','Volador','Alto Mando',[['Tropius',59],['Oricorio',59],['Altaria',59],['Staraptor',59],['Flamigo ✦Volador',60]]),
  L('Hassel','Dragón','Alto Mando',[['Noivern',60],['Haxorus',60],['Dragalge',60],['Flapple',60],['Baxcalibur ✦Dragón',61]]),
  L('Campeona','Mixto','Liga Pokémon',[['Espathra',61],['Gogoat',61],['Veluza',61],['Avalugg',61],['Kingambit',61],['Glimmora ✦Roca',62]],'',true)]}],
 noteBoss:'✦ = Teratipo del as. Mundo abierto: puedes ir en cualquier orden, pero los niveles no se ajustan.',
 odds:[['Base',4096],['Amuleto iris',1365],['Masuda + amuleto',512],['Brote 60+ KO + Brillo 3 + amuleto',512]],
 feat:['<b>Teracristalización:</b> cambia el tipo del Pokémon durante el combate.','<b>Sándwiches:</b> dan Poderes; el <b>Poder Brillo</b> nivel 3 (requiere Hierba Mística) sube mucho el shiny del tipo elegido.','<b>Brotes:</b> derrota 60 de la especie del brote para el máximo bonus.','<b>Teraincursiones:</b> de 1★ a 7★; los shiny de incursión no usan el amuleto.','<b>Pokémon Paradoja:</b> versiones antiguas (Escarlata) o futuras (Púrpura).','<b>Marcas y títulos:</b> algunas se ven más con el Amuleto marca.'],
 extra:[['Penalización por medallas',`<p>Escarlata/Púrpura cambió la regla de Gen. 8 por una más suave: <b>cada medalla que te falte</b> reduce un poco la captura de Pokémon de nivel alto, en vez del ×0,1 de golpe. Sin ninguna medalla, el peor caso es ≈×0,17.</p>
<p class="note">También hay un pequeño bono para atrapar Pokémon de nivel 13 o menos, que facilita el inicio del juego.</p>`]],
 iris:'Al completar la Pokédex de Paldea, habla con Jacq en la academia. Suma 2 tiradas (≈1/1365) y se acumula con brotes y sándwiches de Poder Brillo: el máximo práctico es ≈1/512.'},

{id:'za',tab:'Z-A',name:'Leyendas Pokémon: Z-A',year:2025,region:'Ciudad Luminalia (Kalos)',gen:'Gen. 9 (Leyendas)',chips:['Luminalia','+ Mega Dimensión','Megaevolución','Switch y Switch 2'],
 dex:[['Luminalia',DEX.lumi],['Hiperespacio',DEX.hyper]],rr:[1,20],rrLabel:'Zona Salvaje',places:['Hiperespacio','postgame'],locNote:'Ubicaciones por Zona Salvaje (Serebii). Los Pokémon que solo aparecen por las calles de la ciudad o en misiones pueden no figurar.',bossTitle:'Megaevoluciones Salvajes',
 groups:[{title:'Historia principal',items:[
  L('Misión 9','Siniestro','Mega Absol',[['Mega Absol',25]]),
  L('Misión 11','Agua','Mega Slowbro',[['Mega Slowbro',34]]),
  L('Misión 12','Fuego','Mega Camerupt',[['Mega Camerupt','?']]),
  L('Misión 13','Planta','Mega Victreebel',[['Mega Victreebel','?']]),
  L('Misiones 16–18','Bicho','Cualquier orden',[['Mega Beedrill',41],['Mega Hawlucha',41],['Mega Banette',41]]),
  L('Misiones 21–23','Acero','Cualquier orden',[['Mega Mawile',48],['Mega Barbaracle','?'],['Mega Ampharos','?']]),
  L('Misiones 27–29','Hielo','Cualquier orden',[['Mega Froslass',53],['Mega Altaria',53],['Mega Venusaur',53]]),
  L('Misiones 32–34','Dragón','Tramo final',[['Mega Dragonite',59],['Mega Tyranitar','?'],['Mega Starmie','?']])]},
  {title:'DLC Mega Dimensión (Hiperespacio)',items:[
  L('Hiperespacio 1','Siniestro','',[['Mega Absol Z',105]]),
  L('Hiperespacio 3','Normal','',[['Mega Staraptor',120]]),
  L('Hiperespacio 6','Dragón','',[['Mega Tatsugiri',140]]),
  L('Hiperespacio 8','Psíquico','',[['Mega Meowstic',150]]),
  L('Hiperespacio 9','Fuego','',[['Mega Heatran',180]]),
  L('Hiperespacio 11','Siniestro','',[['Mega Darkrai',200]]),
  L('Hiperespacio 12–14','Dragón','Clímax del DLC',[['Rayquaza','?'],['Groudon Primigenio','?'],['Kyogre Primigenio','?']],'',true)]}],
 noteBoss:'No hay gimnasios: la historia avanza con el Z-A Royale (rangos Z → A) y estos combates contra Megas descontroladas. “?” = nivel no confirmado en las fuentes.',
 odds:[['Base',4096],['Amuleto iris',1024],['Brillo 3 + amuleto (Hiperespacio)',585]],
 feat:['<b>Megaevolución:</b> regresa con muchas megas nuevas; derrotar a cada Mega descontrolada te da su megapiedra.','<b>Combate en tiempo real:</b> te mueves y das órdenes sin turnos.','<b>Zonas Salvajes:</b> áreas de la ciudad donde se captura; guardan hasta 10 shiny sin que desaparezcan.','<b>Z-A Royale:</b> combates nocturnos para subir de rango.','<b>Donas (DLC):</b> con mucho sabor Dulce pueden dar Poder Brillo; a nivel 3 garantiza un shiny del tipo dentro del portal.','<b>Shiny marcados:</b> suenan y brillan al aparecer.'],
 iris:'Se gana al llegar al nivel 50 de la Investigación de Mable. En el juego base es la única forma de mejorar el shiny (≈1/1024). Con el DLC, combinado con donas de Poder Brillo 3 baja a ≈1/585 dentro del Hiperespacio.'},
{id:'frlg',tab:'RF/VH',name:'Rojo Fuego / Verde Hoja',year:2026,region:'Kanto + Islas Sete',gen:'Gen. 3 (remake de 2004)',chips:['Reedición digital de GBA','151 Kanto','386 Nacional','Islas Sete'],
 dex:[['Kanto',K151.slice(0,151)],['Nacional',NAT.slice(0,386)]],rr:[1,25],places:['Bosque Verde','Mt. Moon','Túnel Roca','Cueva Diglett','Torre Pokémon','Central Energía','Islas Espuma','Mansión Pokémon','Calle Victoria','Cueva Celeste','Zona Safari','Kindle Road','Monte Ascuas','Bosque Baya','Icefall Cave','Pattern Bush','Ruinas Tanoby','Sevault Canyon','Lost Cave','Five Isle Meadow','Ruin Valley','Water Path','Cape Brink','Treasure Beach','Bond Bridge'],locNote:'Ubicaciones completas de Kanto e Islas Sete (nombres de las Islas Sete en inglés). Fuente: PokémonDB.',noLoc:'No aparece en RF/VH: en el juego original llegaba por intercambio con Rubí, Zafiro o Esmeralda.',
 groups:[{title:'Gimnasios',items:[
  L('Brock','Roca','Ciudad Plateada',[['Geodude',12],['Onix',14]]),
  L('Misty','Agua','Ciudad Celeste',[['Staryu',18],['Starmie',21]]),
  L('Lt. Surge','Eléctrico','Ciudad Carmín',[['Pikachu',18],['Voltorb',21],['Raichu',24]]),
  L('Erika','Planta','Ciudad Azulona',[['Tangela',24],['Victreebel',29],['Vileplume',29]]),
  L('Koga','Veneno','Ciudad Fucsia',[['Koffing',37],['Koffing',37],['Muk',39],['Weezing',43]]),
  L('Sabrina','Psíquico','Ciudad Azafrán',[['Mr. Mime',37],['Kadabra',38],['Venomoth',38],['Alakazam',43]]),
  L('Blaine','Fuego','Isla Canela',[['Ponyta',40],['Growlithe',42],['Rapidash',42],['Arcanine',47]]),
  L('Giovanni','Tierra','Ciudad Verde',[['Dugtrio',42],['Nidoqueen',44],['Rhyhorn',45],['Nidoking',45],['Rhydon',50]])]},
  {title:'Alto Mando y campeón',items:[
  L('Lorelei','Hielo','Alto Mando',[['Cloyster',51],['Dewgong',52],['Slowbro',52],['Jynx',54],['Lapras',54]]),
  L('Bruno','Lucha','Alto Mando',[['Onix',51],['Hitmonchan',53],['Hitmonlee',53],['Onix',54],['Machamp',56]]),
  L('Agatha','Fantasma','Alto Mando',[['Haunter',53],['Gengar',54],['Golbat',54],['Arbok',56],['Gengar',58]]),
  L('Lance','Dragón','Alto Mando',[['Dragonair',54],['Dragonair',54],['Gyarados',56],['Aerodactyl',58],['Dragonite',60]]),
  L('Campeón','Mixto','Meseta Añil',[['Alakazam',57],['Pidgeot',59],['Rhydon',59],['Según tu inicial (2 Pokémon)','59–61'],['Inicial final del rival',63]],'',true)]},
  {post:true,title:'Liga · revancha (tras las Islas Sete)',items:[
  L('Lorelei','Hielo','Alto Mando',[['Cloyster',63],['Piloswine',63],['Dewgong',64],['Jynx',66],['Lapras',66]]),
  L('Bruno','Lucha','Alto Mando',[['Steelix',65],['Hitmonchan',65],['Hitmonlee',65],['Steelix',66],['Machamp',68]]),
  L('Agatha','Fantasma','Alto Mando',[['Misdreavus',65],['Gengar',66],['Crobat',66],['Arbok',68],['Gengar',70]]),
  L('Lance','Dragón','Alto Mando',[['Dragonite',66],['Kingdra',66],['Gyarados',68],['Aerodactyl',70],['Dragonite',72]]),
  L('Campeón','Mixto','Meseta Añil',[['Heracross',72],['Tyranitar',72],['Alakazam',73],['Según tu inicial (2 Pokémon)',73],['Inicial final del rival',75]],'',true)]}],
 noteBoss:'Los líderes de gimnasio no tienen revancha en esta generación; solo la Liga, después de las Islas Sete.',
 odds:[['Base (Gen. 3)',8192]],
 feat:['<b>Es el juego de GBA tal cual:</b> no es remake nuevo; gráficos y reglas de 2004.','<b>Islas Sete:</b> postgame con zonas nuevas y la Pokédex Nacional (386).','<b>Buscapelea:</b> permite repetir combates contra entrenadores ya vencidos.','<b>Físico o especial según el tipo:</b> en Gen. 3 lo decide el tipo del movimiento, no el movimiento (Fuego, Agua, Planta, etc. siempre son especiales).','<b>Intercambio local</b> entre consolas en lugar del cable link; la compatibilidad con Pokémon HOME se ha anunciado para más adelante.','<b>Shiny:</b> no hay métodos para mejorarlo; solo reinicios (soft reset) o encuentros aleatorios.'],
 iris:'No existe en este juego: el amuleto iris apareció hasta la 5.ª generación (Negro 2/Blanco 2). Aquí la probabilidad es siempre 1/8192, el doble de difícil que en los juegos modernos.'}
];

// state
let st={};try{st=JSON.parse(localStorage.getItem('pdx-switch')||'{}')}catch(e){}
// Guardado: escribe, vuelve a leer para comprobar y avisa en pantalla si el navegador no guarda.
let saveOk=null,persistAsked=false;
const save=()=>{let ok=false;try{const v=JSON.stringify(st);localStorage.setItem('pdx-switch',v);ok=localStorage.getItem('pdx-switch')===v}catch(e){}
 saveOk=ok;storeStatus();
 if(ok&&!persistAsked&&Object.keys(st.marks||{}).length){persistAsked=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}}
 return ok};
function storeStatus(){
 const w=document.getElementById('noSave'),s=document.getElementById('bkStore');
 if(w)w.hidden=saveOk!==false;
 if(s){const n=Object.keys(st.marks||{}).length;s.textContent=saveOk===false?'⚠ Este navegador no está guardando tus marcas.':`✓ ${n} ${n===1?'marca guardada':'marcas guardadas'} en este dispositivo.`;s.classList.toggle('bad',saveOk===false)}
}
// Prueba al abrir: si no se puede escribir, se avisa antes de que marques nada.
try{const k='pdx-test',v=String(Date.now());localStorage.setItem(k,v);saveOk=localStorage.getItem(k)===v;localStorage.removeItem(k)}catch(e){saveOk=false}
st.marks=st.marks||{};
let MIG=true;if(st.spoil===undefined)st.spoil=true;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
if(MIG){const nm={};for(const k in st.marks){const p=k.split('/');if(p.length===3&&/^\d+$/.test(p[2])){const g=GAMES.find(x=>x.id===p[0]),d=g&&g.dex.find(x=>x[0]===p[1]);if(d){const a=Array.isArray(d[1])?d[1]:S(d[1]),sl=a[+p[2]];if(sl){const nk=p[0]+'/'+sl;nm[nk]=Math.max(nm[nk]||0,st.marks[k])}}}else nm[k]=st.marks[k]}st.marks=nm;save()}
let DX=null; // tarjetas de la Pokédex visible: permite actualizar una sola sin redibujar todo
let G=GAMES[0],sub=0,revealed=new Set(),all=false,post=false;

const $=i=>document.getElementById(i);
function routes(t){const o=new Set();for(const m of t.matchAll(/(?:Rutas?|Zonas? Salvajes?) ([\d–\-, y]+)/g))for(const p of m[1].split(/,| y /)){const [a,b]=p.trim().split(/[–-]/).map(Number);if(!a)continue;for(let i=a;i<=(b||a);i++)o.add(i)}return o}
function inPlace(t,v){if(!v)return true;if(v[0]==='r')return routes(t).has(+v.slice(1));return t.includes(v)}
let SP=new Set(),MK=new Set(),CP=new Set();
function gameSets(){SP=new Set();G.dex.forEach(d=>(Array.isArray(d[1])?d[1]:S(d[1])).forEach(x=>SP.add(x)));MK=new Set();CP=new Set();SP.forEach(x=>{const v=st.marks[G.id+'/'+x];if(v)MK.add(x);if(v===2)CP.add(x)})}
function evo(m){const out=[],sp=x=>st.spoil&&!MK.has(x)?'???':nice(x);const p=PREV[m];if(p&&SP.has(p[0]))out.push(`← ${sp(p[0])}: ${method(p[1])}`);for(const [n,mm] of NEXT[m]||[])if(SP.has(n))out.push(`→ ${sp(n)}: ${method(mm)}`);if(!out.length&&!p&&!NEXT[m])out.push('No evoluciona');return out.join(' · ')}
function list(){const d=G.dex[sub][1];return Array.isArray(d)?d:S(d)}
function key(i){return G.id+'/'+list()[i]}

function hero(){
 gameSets();const tot=SP.size,c=CP.size,s=MK.size-CP.size;
 $('hero').innerHTML=`<div><h2>${esc(G.name)}</h2><p class="meta">${G.year} · ${esc(G.region)} · ${esc(G.gen)}</p><div class="chips">${G.chips.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>
 <div class="spoil"><button type="button" class="sw" id="spBtn" role="switch" aria-checked="${!!st.spoil}" aria-labelledby="spLbl" aria-describedby="spDesc"></button><span><b id="spLbl">Modo sin spoilers</b><br><span id="spDesc" style="color:var(--mut)">Oculta los Pokémon que aún no has marcado</span></span></div></div>
 <div class="screen"><div class="lbl">Capturados en ${esc(G.tab)}</div><div class="big">${c}<span style="font-size:.45em;opacity:.7"> / ${tot}</span></div>
 <div class="bar"><i style="width:${tot?Math.round(c/tot*100):0}%"></i></div>
 <div class="trio"><span><b>${s}</b>vistos</span><span><b>${tot-c-s}</b>por descubrir</span><span><b>${G.dex.length}</b>Pokédex</span></div></div>`;
 $('spBtn').onclick=()=>{st.spoil=!st.spoil;save();hero();dex();$('spBtn').focus()};
}
function dex(){
 $('dexsub').innerHTML=G.dex.length>1?G.dex.map((d,i)=>`<button data-i="${i}" aria-pressed="${i===sub}">${esc(d[0])}</button>`).join(''):'';
 gameSets();
 const LM=(window.PD.LOC||{})[G.id],L=G.dex[sub][2]||(LM?list().map(x=>LM[x]||''):null),rt=$('rt'),RR=G.rr||[1,25],PL=G.places||[];
 if(L){if(!rt.options.length)rt.innerHTML='<option value="">Todos los lugares</option>'+Array.from({length:RR[1]-RR[0]+1},(_,i)=>`<option value="r${i+RR[0]}">${G.rrLabel||'Ruta'} ${i+RR[0]}</option>`).join('')+PL.map(p=>`<option value="${esc(p)}">${esc(p)}</option>`).join('');rt.hidden=false}else{rt.hidden=true;rt.innerHTML=''}
 $('dex').classList.toggle('loc',!!L);$('locNote').hidden=!G.locNote;$('locNote').textContent=G.locNote||'';
 const VR=window.PD.VER[G.id],vf=$('vf');
 if(VR){if(!vf.options.length)vf.innerHTML=`<option value="">Ambas versiones</option><option value="a">Solo ${esc(VR.v[0])}</option><option value="b">Solo ${esc(VR.v[1])}</option>`;vf.hidden=false}else{vf.hidden=true;vf.innerHTML=''}
 const VA=VR?new Set(VR.a.split(' ')):null,VB=VR?new Set(VR.b.split(' ')):null,vv=VR?vf.value:'';
 const q=$('q').value.trim().toLowerCase(),arr=list(),pv=L?rt.value:'';
 // Cada tarjeta: un <button> nativo (el nombre) cuyo área se estira a toda la tarjeta; el enlace a WikiDex queda encima.
 // Modern Web Guidance: ui-components/card (stretched target) + accessibility (native button, visually hidden state).
 const ST=['sin marcar','visto','capturado'];
 const card=i=>{const m=arr[i],k=key(i),v=st.marks[k]||0,hid=st.spoil&&!v,nm=nice(m),no=String(i+1).padStart(3,'0');
  const lc=L?L[i]:'';if(pv&&!inPlace(lc,pv))return '';
  const ex=VA?(VA.has(m)?VR.v[0]:VB.has(m)?VR.v[1]:''):'';if(vv&&!(vv==='a'?VA.has(m):VB.has(m)))return '';const cap=(window.PD.CAP[G.id]||{})[m]||(G.noLoc&&L&&!lc&&!(PREV[m]&&SP.has(PREV[m][0]))?G.noLoc:'');
  if(q&&(hid||!nm.toLowerCase().includes(q))&&!(lc&&lc.toLowerCase().includes(q)))return '';
  return `<div class="mon ${v===2?'c':v===1?'s':''} ${hid?'h':''}" data-k="${k}" data-i="${i}"><span class="n" aria-hidden="true">${no}</span><span class="tx"><button type="button" class="nm mk" aria-describedby="mkHint"><span class="vh">N.º ${no}: </span>${hid?'???<span class="vh"> (oculto)</span>':esc(nm)}<span class="vh">, ${ST[v]}</span></button>${hid?'':`<span class="ty">${typesOf(m).map(chip).join('')}${G.id in window.PD.ALT&&window.PD.ALT[G.id][m]?`<em>${window.PD.ALTNAME[G.id]}:</em>${window.PD.ALT[G.id][m].split(',').map(chip).join('')}`:''}</span>`}${hid?'':(e=>e?`<small class="ev">${esc(e)}</small>`:'')(evo(m))}${lc?`<small>${esc(lc)}</small>`:''}${ex?`<small class="vx">Exclusivo de ${esc(ex)}</small>`:''}${cap&&!hid?`<small class="cp">★ ${esc(cap)}</small>`:''}${hid?'':`<a class="wk" href="https://www.wikidex.net/wiki/${encodeURIComponent(nm.replace(/ /g,'_'))}" target="_blank" rel="noopener">Ubicaciones en WikiDex<span class="vh"> de ${esc(nm)}</span> ↗</a>`}</span><span class="dot" aria-hidden="true"></span></div>`};
 const idx=new Map(arr.map((m,i)=>[m,i]));
 DX={card,idx,arr};
 const html=arr.map((m,i)=>card(i)).join('');
 $('dex').innerHTML=html||'<p class="empty">Nada por aquí. Con el modo sin spoilers solo se buscan Pokémon que ya marcaste.</p>';
}
function boss(){
 $('bossTitle').textContent=G.bossTitle||'Líderes, Alto Mando y campeón';
 $('bossNote').textContent=G.noteBoss||'Niveles del primer combate. Toca un equipo para verlo.';
 $('revAll').setAttribute('aria-pressed',all);$('revAll').textContent=all?'Ocultar equipos':'Mostrar todos los equipos';
 const hasPost=G.groups.some(g=>g.post);$('revPost').hidden=!hasPost;$('revPost').setAttribute('aria-pressed',post);$('revPost').textContent=post?'Ocultar revanchas':'Ver revanchas (postgame)';
 $('boss').innerHTML=G.groups.map((g,gi)=>g.post&&!post?'':`<div class="grp">${esc(g.title)}</div><div class="grid">${g.items.map((l,li)=>{
  const id=gi+'-'+li,open=all||revealed.has(id),lv=Math.max(...l.team.map(t=>typeof t[1]==='number'?t[1]:0))||'?';
  const nameHid=l.x&&!open;
  return `<div class="lead"><div class="lh"><div class="badge" style="background:${TC[l.t]||'#555'}">${esc(l.t.slice(0,2))}</div>
  <div><h4>${nameHid?'??? (identidad oculta)':esc(l.n)}</h4><small>${esc(l.t)}${l.p?' · '+esc(l.p):''}${l.es&&!nameHid?' · '+esc(l.es):''}</small></div>
  <div class="lv">${lv}<br><small>nivel máx.</small></div></div>
  ${open?`<ul class="team">${l.team.map(t=>`<li><span>${esc(t[0])}</span><span>Nv. ${esc(t[1])}</span></li>`).join('')}</ul>`:`<button class="reveal" data-r="${id}">Ver equipo (${l.team.length} Pokémon)${l.x?' y nombre':''}</button>`}
  </div>`}).join('')}</div>`).join('');
}
function mech(){
 const best=Math.min(...G.odds.map(o=>o[1]));
 $('odds').innerHTML=G.odds.map(o=>`<div class="orow"><span>${esc(o[0])}</span><b>1/${o[1]}</b><div class="ob"><i style="width:${Math.max(3,best/o[1]*100)}%"></i></div></div>`).join('');
 $('feat').innerHTML=G.feat.map(f=>`<li>${f}</li>`).join('');
 $('extra').innerHTML=(G.extra||[]).map(x=>`<div class="panel"><h4>${esc(x[0])}</h4><div class="scroll">${x[1]}</div></div>`).join('');$('extra').hidden=!G.extra;
 $('iris').innerHTML=`<h4>Amuleto iris en ${esc(G.tab)}</h4><p>El amuleto iris (Shiny Charm) es un objeto clave que hace que el juego “tire el dado” varias veces más cada vez que aparece un Pokémon, así que no cambia nada visible, solo multiplica tus oportunidades de shiny.</p><p>${esc(G.iris)}</p>`;
}
function go(){
 const h=location.hash.slice(1);
 if(h==='tipos'){$('gameView').hidden=true;$('typeView').hidden=false;$('tabs').innerHTML=GAMES.map(g=>`<a href="#${g.id}">${esc(g.tab)}</a>`).join('')+'<a href="#tipos" aria-current="page">Tabla de tipos</a>';types();return}
 $('gameView').hidden=false;$('typeView').hidden=true;
 G=GAMES.find(g=>g.id===h)||GAMES[0];sub=0;revealed=new Set();all=false;post=false;$('q').value='';$('rt').innerHTML='';$('vf').innerHTML='';
 $('tabs').innerHTML=GAMES.map(g=>`<a href="#${g.id}" ${g===G?'aria-current="page"':''}>${esc(g.tab)}</a>`).join('')+'<a href="#tipos">Tabla de tipos</a>';
 hero();dex();boss();mech();
}
// Marcar: actualiza solo la tarjeta tocada (y, en modo sin spoilers, las de su línea evolutiva directa),
// en vez de redibujar cientos de tarjetas. Mantiene el foco del teclado. (Modern Web Guidance: performance/INP)
$('dex').addEventListener('click',e=>{const b=e.target.closest('.mk');if(!b||!DX)return;const c=b.closest('.mon'),k=c.dataset.k,i=+c.dataset.i,had=document.activeElement===b;
 const v=((st.marks[k]||0)+1)%3;if(v)st.marks[k]=v;else delete st.marks[k];save();gameSets();
 const m=DX.arr[i],ids=new Set([i]);if(st.spoil){const p=PREV[m];if(p&&DX.idx.has(p[0]))ids.add(DX.idx.get(p[0]));for(const [n] of NEXT[m]||[])if(DX.idx.has(n))ids.add(DX.idx.get(n))}
 for(const j of ids){const el=$('dex').querySelector(`.mon[data-i="${j}"]`);if(!el)continue;const h=DX.card(j);if(!h){el.remove();continue}
  const t=document.createElement('template');t.innerHTML=h;const n=t.content.firstElementChild;el.replaceWith(n);if(j===i&&had)n.querySelector('.mk').focus({preventScroll:true})}
 hero()});
$('dexsub').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sub=+b.dataset.i;dex()});
$('q').addEventListener('input',dex);$('rt').addEventListener('change',dex);$('vf').addEventListener('change',dex);
$('boss').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;revealed.add(b.dataset.r);boss()});
$('revPost').onclick=()=>{post=!post;boss()};
$('revAll').onclick=()=>{all=!all;if(!all)revealed.clear();boss()};
const TO=Object.keys(TN);
const EF={no:[[],['ro','ac'],['fa']],fu:[['pl','hi','bi','ac'],['fu','ag','ro','dr'],[]],ag:[['fu','ti','ro'],['ag','pl','dr'],[]],el:[['ag','vo'],['el','pl','dr'],['ti']],pl:[['ag','ti','ro'],['fu','pl','ve','vo','bi','dr','ac'],[]],hi:[['pl','ti','vo','dr'],['fu','ag','hi','ac'],[]],lu:[['no','hi','ro','si','ac'],['ve','vo','ps','bi','ha'],['fa']],ve:[['pl','ha'],['ve','ti','ro','fa'],['ac']],ti:[['fu','el','ve','ro','ac'],['pl','bi'],['vo']],vo:[['pl','lu','bi'],['el','ro','ac'],[]],ps:[['lu','ve'],['ps','ac'],['si']],bi:[['pl','ps','si'],['fu','lu','ve','vo','fa','ac','ha'],[]],ro:[['fu','hi','vo','bi'],['lu','ti','ac'],[]],fa:[['ps','fa'],['si'],['no']],dr:[['dr'],['ac'],['ha']],si:[['ps','fa'],['lu','si','ha'],[]],ac:[['hi','ro','ha'],['fu','ag','el','ac'],[]],ha:[['lu','dr','si'],['fu','ve','ac'],[]]};
const eff=(a,d)=>EF[a][0].includes(d)?2:EF[a][1].includes(d)?.5:EF[a][2].includes(d)?0:1;
const tc=c=>`<span class="tc" style="background:${TC[TN[c]]}">${TN[c]}</span>`;
function types(){
 if(!$('t1').options.length){$('t1').innerHTML=TO.map(c=>`<option value="${c}">${TN[c]}</option>`).join('');$('t2').innerHTML='<option value="">— sin 2.º tipo —</option>'+TO.map(c=>`<option value="${c}">${TN[c]}</option>`).join('');$('t1').value='pl';$('t2').value='ve'}
 $('mx').innerHTML=`<thead><tr><th class="corner">Ataque ↓ / Defensa →</th>${TO.map(c=>`<th style="background:${TC[TN[c]]}">${TN[c]}</th>`).join('')}</tr></thead><tbody>${TO.map(a=>`<tr><th style="background:${TC[TN[a]]}">${TN[a]}</th>${TO.map(d=>{const e=eff(a,d);return `<td class="${e===2?'x2':e===.5?'x5':e===0?'x0':''}">${e===2?'2':e===.5?'½':e===0?'0':''}</td>`}).join('')}</tr>`).join('')}</tbody>`;
 calc();
}
function calc(){const a=$('t1').value,b=$('t2').value&&$('t2').value!==a?$('t2').value:'';const g={};for(const t of TO){const m=eff(t,a)*(b?eff(t,b):1);(g[m]=g[m]||[]).push(t)}
 const rows=[[4,'Muy débil ×4'],[2,'Débil ×2'],[.5,'Resiste ×½'],[.25,'Resiste ×¼'],[0,'Inmune']];
 $('res').innerHTML=rows.filter(r=>g[r[0]]).map(r=>`<div><b>${r[1]}</b>${g[r[0]].map(tc).join('')}</div>`).join('')}
$('t1').addEventListener('change',calc);$('t2').addEventListener('change',calc);
addEventListener('hashchange',()=>{go();document.querySelector('.tabs [aria-current]')?.scrollIntoView({inline:'center',block:'nearest'})});
addEventListener('claude:export',e=>e.detail.setRows('#dex',list().map((m,i)=>({'#':i+1,'Pokémon':nice(m),'Dónde':G.dex[sub][2]?.[i]||'','Estado':['—','Visto','Capturado'][st.marks[key(i)]||0]}))));
// respaldo: exportar, importar y sincronizar progreso
{
 const msg=t=>{$('bkMsg').textContent=t};
 const pl=(n,a,b)=>n===1?a:b;
 // Saca las marcas válidas de un respaldo (formato exportado o contenido crudo de localStorage).
 const marksOf=d=>{const src=d&&d.app==='pdx-switch'&&d.datos?d.datos:d;const m=src&&src.marks;
  if(!m||typeof m!=='object'||Array.isArray(m))return null;
  return Object.entries(m).filter(([k,v])=>typeof k==='string'&&k.includes('/')&&(v===1||v===2))};
 // Combina sin borrar nada: gana la marca más alta.
 const merge=ok=>{let c=0;for(const [k,v] of ok){if(v>(st.marks[k]||0)){st.marks[k]=v;c++}}if(c)save();return c};
 const reloadWith=t=>{try{sessionStorage.setItem('pdx-bk-msg',t)}catch(_){}location.reload()};
 $('bkExp').onclick=()=>{
  const n=Object.keys(st.marks).length;
  const data={app:'pdx-switch',formato:1,exportado:new Date().toISOString(),datos:st};
  const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='pokedex-progreso-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  msg(`Exportado: ${n} ${pl(n,'marca','marcas')}.`);
 };
 $('bkImp').onclick=()=>$('bkFile').click();
 $('bkFile').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  let d;try{d=JSON.parse(await f.text())}catch(_){msg('Ese archivo no es un respaldo válido.');return}
  const ok=marksOf(d);
  if(!ok){msg('Ese archivo no tiene marcas de la Pokédex.');return}
  if(!ok.length){msg('El respaldo está vacío: no hay nada que importar.');return}
  if(!confirm(`Importar ${ok.length} ${pl(ok.length,'marca','marcas')}?\n\nSe combinan con tu progreso actual: si un Pokémon está capturado en cualquiera de los dos, queda capturado. No se borra nada.`))return;
  const c=merge(ok);
  reloadWith(`Importado. ${c} ${pl(c,'marca nueva o mejorada','marcas nuevas o mejoradas')}.`);
 };
 // Sincronización con el repo: lee progreso/progreso.json (publicado junto a la app en GitHub Pages).
 // Se aplica sola una vez por cada respaldo nuevo (según su fecha "exportado"); el botón la fuerza.
 const SYNC='pdx-sync';
 const sync=async manual=>{
  if(location.protocol==='file:'){if(manual)msg('La sincronización solo funciona desde el sitio publicado.');return}
  let d;try{const r=await fetch('progreso/progreso.json',{cache:'no-store'});if(!r.ok)throw r.status;d=await r.json()}
  catch(e){if(manual)msg(e===404?'Todavía no hay progreso en GitHub.':'No se pudo leer el progreso de GitHub. ¿Tienes conexión?');return}
  const ok=marksOf(d);if(!ok){if(manual)msg('El progreso de GitHub no es válido.');return}
  const at=String(d.exportado||'');let last='';try{last=localStorage.getItem(SYNC)||''}catch(_){}
  if(!manual&&at&&at===last)return;
  const c=merge(ok);try{localStorage.setItem(SYNC,at)}catch(_){}
  const when=at?new Date(at).toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'}):'';
  const t=`Sincronizado con GitHub${when?' (respaldo del '+when+')':''}: ${c} ${pl(c,'marca nueva o mejorada','marcas nuevas o mejoradas')}.`;
  if(c)reloadWith(t);else if(manual)msg(t);
 };
 $('bkSync').onclick=()=>sync(true);
 try{const t=sessionStorage.getItem('pdx-bk-msg');if(t){sessionStorage.removeItem('pdx-bk-msg');msg(t)}}catch(_){}
 sync(false);
 storeStatus();
}
go();
document.getElementById('main').removeAttribute('aria-busy'); // ya está dibujado: mostrarlo (evita saltos al cargar)
}
