const studyTopics = [
  {
    id: 1, name: "Kinematika", folder: "1. Kinematika",
    photos: ["IMG_20261217_175234499.jpg", "IMG_20261217_175246642.jpg"],
    cards: [
      ["Teorie", "Co je mechanika?", "Mechanika zkoumá pohyb, klid a rovnováhu těles a jejich příčiny."],
      ["Teorie", "Co je hmotný bod?", "Těleso, u kterého můžeme při daném pohybu zanedbat rozměry a tvar."],
      ["Teorie", "Co je vztažná soustava?", "Těleso nebo soustava těles, souřadnicová soustava a hodiny, vůči nimž popisujeme pohyb."],
      ["Teorie", "Co znamená relativnost klidu a pohybu?", "Klid i pohyb závisí na volbě vztažné soustavy."],
      ["Teorie", "Jak se liší dráha a posunutí?", "Dráha je délka trajektorie. Posunutí je vektor od počáteční polohy k konečné."],
      ["Teorie", "Co je trajektorie?", "Množina bodů, kterými hmotný bod při pohybu prochází."],
      ["Teorie", "Co je okamžitá rychlost?", "Limitní poměr posunutí k velmi krátkému časovému intervalu; je vektorová."],
      ["Vzorec", "Rovnice rovnoměrného přímočarého pohybu", "s = s₀ + vt"],
      ["Vzorec", "Rovnice rychlosti rovnoměrně zrychleného pohybu", "v = v₀ + at"],
      ["Vzorec", "Rovnice dráhy rovnoměrně zrychleného pohybu", "s = s₀ + v₀t + ½at²"],
      ["Vzorec", "Volný pád", "a = g, v = gt, s = ½gt² při nulové počáteční rychlosti."],
      ["Vzorec", "Dostředivé zrychlení", "a_d = v²/r = ω²r; směřuje ke středu kružnice."],
      ["Grafy", "Co znamená přímka rovnoběžná s osou času ve grafu v(t)?", "Rychlost je konstantní, pohyb je rovnoměrný, zrychlení je nulové."],
      ["Grafy", "Jak určíme dráhu z grafu v(t)?", "Jako obsah plochy mezi grafem rychlosti a osou času."],
      ["Grafy", "Jaký tvar má graf s(t) při rovnoměrně zrychleném pohybu?", "Parabolu, protože dráha obsahuje člen t²."],
      ["Aplikace", "Jak se mění rychlost při vodorovném vrhu?", "Vodorovná složka je konstantní. Svislá složka se mění jako při volném pádu."],
      ["Rozlišení", "Rovnoměrně zrychlený versus zpomalený pohyb", "Zrychlení i zpomalení mění velikost rychlosti o stejnou změnu za stejný čas. Zrychlení míří ve směru rychlosti, zpomalení proti němu."]
    ]
  },
  {
    id: 2, name: "Dynamika", folder: "2. Dynamika",
    photos: ["IMG_20261217_175257684.jpg", "IMG_20261217_175302125.jpg", "IMG_20261217_175306353.jpg", "IMG_20261217_175311882.jpg"],
    cards: [
      ["Teorie", "Co je síla?", "Vektorová fyzikální veličina popisující vzájemné působení těles."],
      ["Teorie", "Co je výsledná síla?", "Vektorový součet všech sil působících na těleso."],
      ["Teorie", "První Newtonův zákon", "Těleso setrvává v klidu nebo rovnoměrném přímočarém pohybu, není-li nutkáváno působením jiné síly."],
      ["Teorie", "Druhý Newtonův zákon", "F = ma. Zrychlení je přímo úměrné výsledné síle a nepřímo úměrné hmotnosti."],
      ["Teorie", "Třetí Newtonův zákon", "Síly, jimiž tělesa působí vzájemně, jsou stejně velké a opačně orientované."],
      ["Teorie", "Co je setrvačná vztažná soustava?", "Soustava, vzhledem ke které platí Newtonovy pohybové zákony bez setrvačných sil."],
      ["Teorie", "Co je hybnost?", "Hybnost je součin hmotnosti a rychlosti: p = mv."],
      ["Vzorec", "Impuls síly", "I = FΔt. Je roven změně hybnosti."],
      ["Zákon", "Zákon zachování hybnosti", "Celková hybnost izolované soustavy se nemění."],
      ["Teorie", "Co je gravitační síla?", "Síla vzájemného přitahování těles s hmotností."],
      ["Teorie", "Co je tíhová síla?", "Výslednice gravitační síly Země a setrvačných jevů souvisejících s rotací Země."],
      ["Teorie", "Rozdíl hmotnost a tíha", "Hmotnost je vlastnost tělesa. Tíha je síla působící na těleso v gravitačním poli."],
      ["Teorie", "Směr třecí síly", "Třecí síla působí proti pohybu nebo proti tendenci pohybu."],
      ["Teorie", "Dostředivá a odstředivá síla", "Dostředivá síla je skutečná výsledná síla směřující ke středu. Odstředivá setrvačná síla se projeví ve rotující soustavě."],
      ["Aplikace", "Když je výsledná síla nulová, co platí pro pohyb?", "Těleso setrvává v klidu nebo v rovnoměrném přímočarém pohybu."],
      ["Aplikace", "Jaký pohyb vznikne při konstantní výsledné síle ve směru pohybu?", "Rovnoměrně zrychlený přímočarý pohyb."]
    ]
  },
  {
    id: 3, name: "Mechanika tuhého tělesa", folder: "3. Mechanika tuhého tělesa",
    photos: ["IMG_20261217_175320325.jpg", "IMG_20261217_175325753.jpg", "IMG_20261217_175331170.jpg"],
    cards: [
      ["Teorie", "Co je tuhé těleso?", "Idealizované těleso, jehož vzdálenosti všech bodů se nemění."],
      ["Teorie", "Posuvný pohyb", "Všechny body tělesa mají ve stejném okamžiku stejnou rychlost a trajektorie jsou vzájemně posunuté."],
      ["Teorie", "Otáčivý pohyb", "Body tělesa se pohybují po kružnicích kolem pevné osy."],
      ["Teorie", "Co je moment síly?", "M = Fd, kde d je rameno síly kolmé ke směru působení k ose otáčení."],
      ["Zákon", "Momentová věta", "Výsledná změna momentu hybnosti je rovna momentu výsledné síly."],
      ["Teorie", "Co je těžiště?", "Bod, který představuje účinné působiště výsledné tíhové síly tělesa."],
      ["Teorie", "Kdy je tuhé těleso v rovnováze?", "Výsledná síla i výsledný moment sil jsou rovny nule."],
      ["Teorie", "Co je dvojice sil?", "Dvě stejně velké, opačně orientované síly působící na různé přímky."],
      ["Teorie", "Co je moment setrvačnosti?", "Rozměr popisující odpor tělesa vůči změně otáčivého pohybu vzhledem k ose."],
      ["Vzorec", "Moment setrvačnosti hmotného bodu", "J = mr²"],
      ["Rozlišení", "Stabilní, vratká a labilní rovnováha", "Stabilní se po vychýlení vrací. Vratká je neutrální vůči malému posunutí. Labilní se po vychýlení vzdaluje od rovnovážné polohy."],
      ["Aplikace", "Co určuje snazší otáčení tělesa?", "Velikost momentu setrvačnosti, rozložení hmotnosti a vzdálenost od osy."]
    ]
  },
  {
    id: 4, name: "Mechanika kapalin a plynů", folder: "4. Mechanika kapalin a plynů",
    photos: ["IMG_20261217_175346634.jpg", "IMG_20261217_175352892.jpg"],
    cards: [
      ["Teorie", "Co je ideální kapalina?", "Nestlačitelná kapalina bez vnitřního tření."],
      ["Teorie", "Co je ideální plyn?", "Plyn bez vzájemných vazeb částic a zanedbatelným vlastními objemy molekul."],
      ["Teorie", "Kdy lze použít Pascalův zákon?", "V klidné kapalně, kdy se tlak působením síly přenáší do všech míst kapaliny stejně."],
      ["Vzorec", "Hydrostatický tlak", "p = hρg"],
      ["Zákon", "Archimédův zákon", "Vztlaková síla je rovna tíze vytlačené kapaliny."],
      ["Vzorec", "Rovnice spojitosti", "S₁v₁ = S₂v₂"],
      ["Zákon", "Bernoulliho rovnice", "Součet tlakové, hydrostatické a kinetické energie kapalinového toku je při ustáleném proudění konstantní."],
      ["Teorie", "Kdy je proudění laminární?", "Při uspořádaném proudění v paralelních vrstvách, bez mísení proudnic."],
      ["Teorie", "Kdy je proudění turbulentní?", "Při chaotickém proudění s víry a proměnlivou rychlostí."],
      ["Teorie", "Hydrostatický paradox", "Tlak na dně nádob závisí na výšce hladiny a hustotě, nikoliv na celkovém objemu kapaliny."],
      ["Teorie", "Hydrodynamický paradox", "Při proudění kapaliny vzniká rozdíl tlaků související se změnou rychlosti a velikosti průtočné plochy."],
      ["Aplikace", "Co způsobuje proudění tekutiny kolem tělesa?", "Rozdíly tlaků a rychlostními změnami mohou vzniknout vztlaková nebo odporová síla."]
    ]
  },
  {
    id: 5, name: "Gravitační pole", folder: "5. Gravitační pole",
    photos: ["IMG_20261217_175627391.jpg", "IMG_20261217_175630948.jpg", "IMG_20261217_175637329.jpg"],
    cards: [
      ["Teorie", "Co je gravitační pole?", "Pole vytvářené hmotností, ve kterém působí gravitační síla na jiná tělesa."],
      ["Zákon", "Newtonův gravitační zákon", "F = κm₁m₂/r²"],
      ["Teorie", "Co je intenzita gravitačního pole?", "Síla působící na jednotkovou hmotnost: g = F/m."],
      ["Teorie", "Centrální gravitační pole", "Pole kulově symetrického tělesa; intenzita směřuje do středu a závisí na vzdálenosti."],
      ["Teorie", "Homogenní gravitační pole", "Pole se stejnou velikostí a směrem intenzity ve všech bodech."],
      ["Teorie", "Rozdíl gravitačního a tíhového zrychlení", "Gravitační zrychlení souvisí jen s gravitací. Tíhové zahrnuje i účinky rotace Země."],
      ["Teorie", "Co je tvar trajektorie při vodorovném vrhu?", "Parabola bez odporu prostředí."],
      ["Vzorec", "První kosmická rychlost", "v₁ = √(κM/R)"],
      ["Vzorec", "Druhá kosmická rychlost", "v₂ = √(2κM/R)"],
      ["Teorie", "První Keplerův zákon", "Planety obíhají po elipsách se Sluncem v jednom ohnisku."],
      ["Teorie", "Druhý Keplerův zákon", "Poloměrový vektor planety opíše za stejné doby stejnou plochu."],
      ["Teorie", "Třetí Keplerův zákon", "Čtverec oběžné doby je úměrný třetí mocnině hlavní poloosy dráhy."],
      ["Aplikace", "Co se stane při dosažení první kosmické rychlosti?", "Těleso může obíhat bez dalšího pohonu po kruhové dráze blízko tělesa."],
      ["Aplikace", "Co se stane při dosažení druhé kosmické rychlosti?", "Těleso může uniknout gravitačnímu poli daného tělesa po parabolické trajektorie."]
    ]
  },
  {
    id: 6, name: "Elektrické pole", folder: "6. Elektrické pole",
    photos: ["IMG_20261217_175654357.jpg", "IMG_20261217_175657554.jpg", "IMG_20261217_175704613.jpg", "IMG_20261217_175714130.jpg"],
    cards: [
      ["Teorie", "Co je elektrický náboj?", "Základní vlastnost částic udávající, jak silně a jakým způsobem účinkují v elektromagnetickém poli."],
      ["Zákon", "Coulombův zákon", "F = kQ₁Q₂/r²"],
      ["Teorie", "Co je intenzita elektrického pole?", "Síla působící na jednotkový kladný náboj: E = F/Q."],
      ["Teorie", "Co jsou elektrické siločáry?", "Čáry tečné k intenzitě pole, které znázorňují směr a průběh elektrického pole."],
      ["Teorie", "Co je elektrický potenciál?", "Energetická veličina charakterizující elektrické pole; potenciální energie jednotkového náboje."],
      ["Teorie", "Co jsou ekvipotenciální plochy?", "Plochy bodů se stejným potenciálem. Jsou kolmé na siločáry."],
      ["Teorie", "Co je elektrické napětí?", "Práce elektrické síly vykonaná při přenesení jednotkového náboje mezi dvěma body."],
      ["Vzorec", "Práce elektrického pole", "W = UQ"],
      ["Vzorec", "Napětí v homogenním poli", "U = Ed"],
      ["Teorie", "Co se děje s vodičem v elektrostatickém poli?", "Volné náboje se přerozdělí, uvnitř ideálního vodiče je po ustavení pole nulové."],
      ["Teorie", "Co je elektrostatická indukce?", "Přerozdělení náboje v vodiči působením okolního elektrického pole."],
      ["Teorie", "Co je polarizace dielektrika?", "Orientace nebo posunutí vazebných nábojů ve směru vnějšího elektrického pole."],
      ["Teorie", "Co je permitivita?", "Vlastnost prostředí určující jeho schopnost ovlivnit elektrické pole."],
      ["Vzorec", "Kapacita kondenzátoru", "C = Q/U"],
      ["Teorie", "Sériové a paralelní spojení kondenzátorů", "Při sérii se sčítají převrácené kapacity, při paralelním spojení se kapacity sčítají."]
    ]
  },
  {
    id: 9, name: "Základní poznatky molekulové fyziky a termodynamiky", folder: "9. Základní poznatky molekulové fyziky a termodynamiky",
    photos: ["IMG_20261217_175730311.jpg", "IMG_20261217_175737751.jpg"],
    cards: [
      ["Teorie", "Co předpokládá kinetická teorie látek?", "Látky jsou složeny z částic, které jsou v neuspořádaném pohybu, a částice na sebe působí."],
      ["Teorie", "Co je difuze?", "Samočinný pohyb částic směrem k vyrovnání koncentrace."],
      ["Teorie", "Co je Brownův pohyb?", "Nepravidelný pohyb částic suspendovaných v kapalině nebo plynu."],
      ["Teorie", "Jak vzniká tlak plynu?", "Důsledkem nárazů molekul na stěny nádoby."],
      ["Teorie", "Co je mol?", "Látkové množství obsahující Avogadrovo množství částic."],
      ["Teorie", "Co je molární veličina?", "Veličina vztažená na látkové množství, například molární objem nebo molární hmotnost."],
      ["Teorie", "Co je vnitřní energie?", "Souhrn kinetických a potenciálních energií částic soustavy vzhledem k mikroskopickým pohybům."],
      ["Zákon", "První termodynamický zákon", "ΔU = Q + W, kde W značí práci vykonanou na soustavě; změna vnitřní energie je součtem přijatého tepla a práce na soustavě."],
      ["Teorie", "Co je teplo?", "Forma přenosu energie mezi tělesy nebo soustavami podle rozdílu teplot."],
      ["Vzorec", "Kalorimetrická rovnice", "ΣQ = 0 při izolované soustavě."],
      ["Vzorec", "Měrná tepelná kapacita", "Q = mcΔt"],
      ["Teorie", "Co je teplota na mikroskopické úrovni?", "Je spojena se střední kinetickou energií neuspořádaného pohybu částic."],
      ["Aplikace", "Jak se mění vnitřní energie při ději?", "Může se měnit přenosem tepla nebo konáním práce."]
    ]
  },
  {
    id: 10, name: "Struktura a vlastnosti plynů", folder: "10. Struktura a vlastnosti plynů",
    photos: ["IMG_20261217_175748676.jpg", "IMG_20261217_175753306.jpg", "IMG_20261217_175802327.jpg"],
    cards: [
      ["Teorie", "Rozdíl skutečný a ideální plyn", "Ideální plyn splňuje zjednodušené předpoklady. Skutečný plyn má vlastní objem molekul a vazbové účinky."],
      ["Teorie", "Co je Maxwellovo rozdělení rychlostí?", "Statistické rozdělení rychlostí molekul plynu při dané teplotě."],
      ["Vzorec", "Střední kvadratická rychlost", "vₖ = √(3kT/m₀) = √(3RT/M)"],
      ["Zákon", "Stavová rovnice ideálního plynu", "pV = nRT = NkT"],
      ["Teorie", "Souvislost tlaku a teploty s molekulovým pohybem", "Při vyšší teplotě jsou molekuly rychlejší, tlak souvisí s počtem a hybností nárazů."],
      ["Teorie", "Izotermický děj", "Děj při konstantní teplotě; platí pV = konstanta."],
      ["Teorie", "Izobarický děj", "Děj při konstantním tlaku; platí V/T = konstanta."],
      ["Teorie", "Izochorický děj", "Děj při konstantním objemu; platí p/T = konstanta."],
      ["Teorie", "Adiabatický děj", "Děj bez výměny tepla s okolím."],
      ["Vzorec", "Práce plynu při izobarickém ději", "W = pΔV"],
      ["Zákon", "Druhý termodynamický zákon", "Přirozené děje směřují ke stavu s vyšší entropií; tepelný stroj nemůže mít účinnost 100 %."],
      ["Teorie", "Fyzikální princip tepelného stroje", "Stroj přijímá teplo z teplejšího zásobníku, část mění na práci a část předává do studenějšího zásobníku."],
      ["Grafy", "Jak se znázorňuje kruhový děj?", "Grafem uzavřené smyčky v diagramu stavových veličin, například p-V diagramu."],
      ["Aplikace", "K čemu slouží p-V diagram?", "Znázorňuje stavové změny plynu, práci a průběh jednotlivých dějů."]
    ]
  },
  {
    id: 11, name: "Kapaliny a pevné látky", folder: "11. Kapaliny a pevné látky",
    photos: ["IMG_20261217_175814075.jpg", "IMG_20261217_175818452.jpg", "IMG_20261217_175825647.jpg"],
    cards: [
      ["Teorie", "Co je povrchová vrstva kapaliny?", "Tenká vrstva u povrchu, jejíž molekuly mají nerovnoměrné vazby směrem do kapaliny."],
      ["Teorie", "Co je povrchové napětí?", "Vlastnost povrchu kapaliny odpovídající vztlakové tenzi, která se snaží minimalizovat povrch."],
      ["Teorie", "Co je povrchová energie?", "Energie související s vytvořením povrchu kapaliny."],
      ["Teorie", "Co je povrchová síla?", "Síla působící na hranici povrchu; délkový poměr povrchového napětí."],
      ["Teorie", "Co jsou kapilární jevy?", "Vzestup nebo pokles kapaliny v úzké trubici způsobený povrchovým napětím a smáčením."],
      ["Teorie", "Co je objemová roztažnost kapalin?", "Zvětšení objemu kapaliny při zvýšení teploty."],
      ["Teorie", "Rozdíl krystalická a amorfní látka", "Krystal má dlouhodobě uspořádanou mřížku. Amorfní látka nemá periodické uspořádání."],
      ["Teorie", "Co je krystalová mřížka?", "Periodické uspořádání částic v krystalickém materiálu."],
      ["Teorie", "Co je deformace?", "Změna tvaru nebo rozměru tělesa působením síly."],
      ["Teorie", "Co je Hookův zákon?", "Napětí je přímo úměrné relativní deformaci v oblasti pružné deformace."],
      ["Vzorec", "Hookův zákon", "σ = Eε"],
      ["Teorie", "Co je deformační křivka?", "Graf závislosti napětí na deformaci, který ukazuje pružnou, plastickou a poruchovou oblast."],
      ["Teorie", "Teplotní roztažnost pevných těles", "Pevné látky při zahřívání zvětšují rozměry; platí přibližně Δl = αl₀Δt."]
    ]
  },
  {
    id: 12, name: "Fázové změny", folder: "12. Fázové změny",
    photos: ["IMG_20261217_175836499.jpg", "IMG_20261217_175845643.jpg", "IMG_20261217_175852310.jpg"],
    cards: [
      ["Teorie", "Co je fázová změna?", "Přechod látky mezi skupenstvími, při kterém se mění struktura a energie."],
      ["Teorie", "Co je tání?", "Přechod pevné látky na kapalinu při dodávání tepla."],
      ["Teorie", "Co je tuhnutí?", "Přechod kapaliny na pevnou látku při odvodu tepla."],
      ["Teorie", "Co je skupenské teplo tání a tuhnutí?", "Teplo potřebné k tání nebo uvolněné při tuhnutí jednotkové hmotnosti látky."],
      ["Vzorec", "Skupenské teplo tání", "Q = mLₜ"],
      ["Teorie", "Co je sublimace?", "Přechod pevné látky přímo do plynné fáze."],
      ["Teorie", "Co je desublimace?", "Přechod plynu přímo na pevnou látku."],
      ["Teorie", "Co je vypařování?", "Přechod částic z povrchu kapaliny do páry při libovolné teplotě."],
      ["Teorie", "Rozdíl sytá a přehřátá pára", "Sytá pára je ve rovnováze s kapalinou. Přehřátá pára je vodná pára nad teplotou syté páry při daném tlaku."],
      ["Teorie", "Co je var?", "Vroucí děj vznikající, když tlak páry překoná okolní tlak v celé kapalné vrstvě."],
      ["Teorie", "Co je kritický stav?", "Stav, nad kterým není možné rozlišit kapalnou a plynnou fázi."],
      ["Teorie", "Co je fázový diagram?", "Graf zobrazující podmínky tání, tuhnutí, vypařování a sublimace."],
      ["Teorie", "Absolutní vlhkost vzduchu", "Hmotnost vodní páry obsažená ve jednotkovém objemu vzduchu."],
      ["Teorie", "Relativní vlhkost vzduchu", "Poměr skutečného tlaku vodní páry k tlaku syté páry při dané teplotě, zpravidla v procentech."],
      ["Teorie", "Co je rosný bod?", "Teplota, při které začne být při daném tlaku vodní pára nasycená a začíná kondenzace."],
      ["Grafy", "Co ukazuje křivka tání a tuhnutí?", "Závislost teploty na dodávaném nebo odváděném teple; při skupenské změně teplota konstantní."]
    ]
  },
  {
    id: 13, name: "Elektrický proud v kovech", folder: "13. Elektrický proud v kovech",
    photos: ["IMG_20261217_175902444.jpg", "IMG_20261217_175906933.jpg", "IMG_20261217_175914461.jpg"],
    cards: [
      ["Teorie", "Co je elektrický proud?", "Uspořádaný pohyb volných elektrických nábojů a veličina Q/t."],
      ["Teorie", "Co je elektrický zdroj?", "Zařízení převádějící jinou formu energie na energii elektrického napětí."],
      ["Teorie", "Jaký náboj vede proud v kovu?", "V kovu se pohybují volné vodičové elektrony."],
      ["Zákon", "Ohmův zákon pro část obvodu", "I = U/R"],
      ["Vzorec", "Elektrický odpor vodiče", "R = ρl/S"],
      ["Teorie", "Jaký účinek má teplota na odpor kovu?", "Obecně se odpor kovu s rostoucí teplotou zvyšuje."],
      ["Teorie", "Sériové spojení rezistorů", "Proud je stejný. Napětí se sčítá a celkový odpor je součet odporů."],
      ["Teorie", "Paralelní spojení rezistorů", "Napětí je stejné. Proud se větví a převrácený celkový odpor je součet převrácených odporů."],
      ["Zákon", "Ohmův zákon pro uzavřený obvod", "I = E/(R + r)"],
      ["Teorie", "Co je elektromotorické napětí?", "Napětí zdroje při otevřeném obvodu, představující schopnost zdroje přenášet energii."],
      ["Teorie", "Co je svorkové napětí?", "Napětí mezi svorkami zdroje při odběru proudu; je menší než EMN o úbytek na vnitřním odporu."],
      ["Zákon", "První Kirchhoffův zákon", "Součet proudů do uzlu je roven součtu proudů z uzlu."],
      ["Zákon", "Druhý Kirchhoffův zákon", "Součet napětí na uzavřené smyčce je nulový."],
      ["Vzorec", "Elektrická práce", "W = UIt"],
      ["Vzorec", "Elektrický výkon", "P = UI = RI² = U²/R"],
      ["Vzorec", "Jouleovo teplo", "Q = RI²t"]
    ]
  },
  {
    id: 14, name: "Elektrický proud v polovodičích, kapalinách a plynech", folder: "14. Elektrický proud v polovodičích, kapalinách a plynech",
    photos: ["IMG_20261217_175924760.jpg", "IMG_20261217_175929100.jpg", "IMG_20261217_175938179.jpg"],
    cards: [
      ["Teorie", "Co jsou vlastní polovodiče?", "Polovodiče bez příměsí, kde jsou nositeli náboje elektron-díra páry."],
      ["Teorie", "Jak se mění odpor vlastního polovodiče s teplotou?", "Obvykle klesá, protože roste koncentrace nosičů náboje."],
      ["Teorie", "Co jsou příměsové polovodiče?", "Polovodiče dopované donory nebo akceptory, čímž se vytvářejí převážně nosiče typu N nebo P."],
      ["Teorie", "Co je PN přechod?", "Hranice mezi polovodičem typu P a N; může vést jednosměrně."],
      ["Teorie", "Co je dioda?", "Polovodičová součástka využívající jednoznačnou vodivost PN přechodu."],
      ["Teorie", "Co je tranzistor?", "Polovodičová součástka, která ovládá větší proud pomocí menšího řídicího proudu nebo napětí."],
      ["Teorie", "Co je elektrolytická disociace?", "Rozpad elektrolytů ve vodiči na kladné a záporné ionty."],
      ["Teorie", "Co jsou nosiče náboje v kapalině?", "Kationty a anionty, které se pohybují k opačně nabitým elektrodám."],
      ["Zákon", "Faradayovy zákony elektrolýzy", "Množství látky u elektrody je úměrné náboji průchodu; odpovídá elektrochemickému ekvivalentu."],
      ["Teorie", "Co je primární článek?", "Zařízení, jehož chemické složení po vybití běžně nelze obnovit dobíjením."],
      ["Teorie", "Co je sekundární článek?", "Dobíjitelný akumulátor, u kterého lze průběh reakcí obrátit."],
      ["Teorie", "Jak vznikají nosiče náboje v plynu?", "Ionizací neutralních atomů nebo molekul; vznikají ionty a elektrony."],
      ["Teorie", "Co je nesamostatný výboj?", "Výboj trvá jen při působení externího ionizátoru."],
      ["Teorie", "Co je samostatný výboj?", "Výboj trvá i po ukončení externí ionizace díky zásobování nosičů uvnitř výboje."],
      ["Teorie", "Normální a snížený tlak plynu při výboji", "Snížený tlak mění dráhu ionizace, luminiscenci a tvar výboje; při normálním tlaku je výboj jiné charakteru."],
      ["Grafy", "Co ukazuje voltampérová charakteristika?", "Závislost proudu na napětí pro danou součástku nebo prostředí."]
    ]
  },
  {
    id: 15, name: "Magnetické pole", folder: "15. Magnetické pole",
    photos: ["IMG_20261217_175947334.jpg", "IMG_20261217_175950800.jpg", "IMG_20261217_175956891.jpg"],
    cards: [
      ["Teorie", "Co je stacionární magnetické pole?", "Pole neměnný ve čase, vytvářené permanentními magnety nebo stálým proudem."],
      ["Teorie", "Co jsou magnetické indukční čáry?", "Čáry tečné k magnetické indukci; znázorňují směr a průběh pole."],
      ["Teorie", "Jaké pole vytváří vodič s proudem?", "Kruhové magnetické indukční čáry kolem vodiče."],
      ["Teorie", "Jaké pole vytváří kruhová smyčka?", "Pole podobné magnetu, nejintenzivnější uprostřed smyčky."],
      ["Teorie", "Jaké pole vytváří solenoid?", "Pole uvnitř se blíží homogennímu poli; vně pole připomíná tyčový magnet."],
      ["Teorie", "Co je Lorentzova síla?", "Síla působící na pohybující se náboj v magnetickém poli."],
      ["Vzorec", "Síla na vodič s proudem", "F = BIl sin α"],
      ["Teorie", "Síla mezi rovnoběžnými vodiči", "Proudové vodiče se přitahují, pokud mají proudy stejný směr, a odpuzují, pokud opačný."],
      ["Teorie", "Co jsou paramagnetické látky?", "Látky zesilující pole a částečně se orientující ve směru magnetického pole."],
      ["Teorie", "Co jsou diamagnetické látky?", "Látky slabě zeslabující magnetické pole."],
      ["Teorie", "Co jsou feromagnetické látky?", "Látky výrazně zesilující magnetické pole díky uspořádaným magnetickým doménám."],
      ["Teorie", "Co je nestacionární magnetické pole?", "Pole měnící se v čase a související s elektromagnetickou indukcí."],
      ["Teorie", "Co je magnetický indukční tok?", "Φ = BS cos α; popisuje množství magnetického pole protínajícího plochu."],
      ["Zákon", "Faradayův zákon indukce", "U_i = -ΔΦ/Δt"],
      ["Zákon", "Lenzův zákon", "Indukovaný proud má takový směr, že svým magnetickým polem odpírá změně indukčního toku."],
      ["Teorie", "Co je vlastní indukce?", "Indukované napětí vzniklé změnou proudu a magnetického toku ve vlastní cívce."],
      ["Vzorec", "Energie magnetického pole cívky", "W = ½LI²"]
    ]
  },
  {
    id: 7, name: "Zákony zachování ve fyzice", folder: "7. Zákony zachování ve fyzice", photos: [],
    cards: [
      ["Teorie", "Co je izolovaná soustava?", "Soustava, na kterou nepůsobí prostředí výslednou silou ani se s ní nevyměňuje energie."],
      ["Zákon", "Zákon zachování hmotnosti", "Celková hmotnost uzavřené soustavy se při chemických a fyzikálních dějích nemění."],
      ["Zákon", "Zákon zachování hybnosti", "Celková hybnost izolované soustavy se nemění."],
      ["Zákon", "Zákon zachování mechanické energie", "Součet kinetické a potenciální energie se v mechanickém ději bez ztrát nemění."],
      ["Zákon", "Zákon zachování energie", "Celková energie izolované soustavy se nemění; mění pouze svou formu."],
      ["Zákon", "Zákony zachování mechaniky hmotných bodů", "Platí zachování hybnosti a při konzervativních silách i mechanické energie."],
      ["Zákon", "Zákony zachování mechaniky tuhého tělesa", "Platí zachování celkové hybnosti, momentu hybnosti a při vhodných podmínkách mechanické energie."],
      ["Zákon", "Zákony zachování mechaniky tekutin", "Rovnice spojitosti zachovává proudový objem, Bernoulliho rovnice zachovává energii toku ideální kapaliny."],
      ["Zákon", "První termodynamický zákon", "ΔU = Q + W; změna vnitřní energie je rovna přijatému teplu plus práci přivedené na soustavu."],
      ["Teorie", "Co je kalorimetrická rovnice?", "Podmínka ΣQ = 0 pro tepelně izolovanou soustavu; teplo získané se rovná teplu ztracenému."],
      ["Zákon", "Zachování energie elektromagnetického pole", "Celková energie elektrického a magnetického pole se může přeměnit a předávat soustavou nebo okolím."],
      ["Aplikace", "Jak souvisí energie s teorií relativity?", "Hmotnost a energie jsou ekvivalentní: E₀ = mc²."],
      ["Zákon", "Zachování při jaderných reakcích", "Při reakci se zachovává celkový náboj, nukleonové číslo a celková energie včetně ekvivalentu hmotnosti."]
    ]
  },
  {
    id: 8, name: "Práce, výkon, druhy energie", folder: "8. Práce, výkon, druhy energie a jejich přeměny", photos: [],
    cards: [
      ["Teorie", "Co je mechanická práce?", "Přenos energie působením síly po dráze: W = F s cos α."],
      ["Teorie", "Co je výkon?", "Práce vykonaná za jednotku času: P = W/t."],
      ["Teorie", "Co je účinnost?", "Poměr užitečné energie nebo výkonu k celkovému příkonu, zpravidla v procentech."],
      ["Vzorec", "Kinetická energie", "E_k = ½mv²"],
      ["Vzorec", "Potenciální energie v homogenním gravitačním poli", "E_p = mgh"],
      ["Vzorec", "Rotující těleso", "E_kin,rot = ½Jω²"],
      ["Vzorec", "Tlaková energie ideální kapaliny", "E/V = p"],
      ["Teorie", "Energetické složky proudící kapaliny", "Proudící kapalina nese tlakovou, polohovou a kinetickou energii."],
      ["Teorie", "Energie harmonického oscilátoru", "Celková mechanická energie je součet kinetické a potenciální energie a při netlumeném pohybu je konstantní."],
      ["Vzorec", "Práce plynu", "W = pΔV při izobarickém ději."],
      ["Vzorec", "Energie elektrického pole", "E = ½CU²"],
      ["Teorie", "Co je elektrická práce?", "Přenos energie přenášením náboje napětím: W = UIt."],
      ["Vzorec", "Energie magnetického pole cívky", "W = ½LI²"],
      ["Teorie", "Co jsou primární a sekundární články?", "Primární články se po vybití běžně neobnovují, sekundární články lze dobíjet."],
      ["Aplikace", "Příklad přeměn energie při volném pádu", "Potenciální energie se mění na kinetickou energii."],
      ["Teorie", "Co jsou zdroje a stroje?", "Zdroje dodávají či přeměňují energii. Stroje převádějí energii a vykonávají práci."]
    ]
  },
  {
    id: 16, name: "Střídavý proud", folder: "16. Střídavý proud", photos: [],
    cards: [
      ["Teorie", "Jak vzniká střídavý proud?", "Otáčením vodičové smyčky nebo cívky v magnetickém poli."],
      ["Teorie", "Jaký generátor vytváří sinusový střídavý proud?", "Symetrický generátor, u kterého se indukované napětí mění harmonicky."],
      ["Vzorec", "Okamžité napětí střídavého proudu", "u = Uₘ sin(ωt + φ)"],
      ["Teorie", "Co je účinná hodnota?", "Hodnota stejnosměrného proudu nebo napětí se stejným tepelným účinkem."],
      ["Teorie", "Co je odporová, induktivní a kapacitní reaktance?", "Velikosti odpůrné účinnosti cívky, kondenzátoru a rezistoru při střídavém proudu."],
      ["Vzorec", "Indukční reaktance", "X_L = ωL"],
      ["Vzorec", "Kapacitní reaktance", "X_C = 1/(ωC)"],
      ["Vzorec", "Impedance RLC obvodu", "Z = √(R² + (X_L - X_C)²)"],
      ["Teorie", "Co je rezonanční stav RLC obvodu?", "Stav, kdy se induktivní a kapacitní reaktance vyrovnají a impedance je minimální."],
      ["Vzorec", "Výkon střídavého proudu", "P = UI cos φ"],
      ["Teorie", "Co je účiník?", "cos φ, poměr skutečně spotřebovaného výkonu k zdánlivému výkonu."],
      ["Teorie", "Trojfázový proud", "Soustava tří střídavých napětí posunutých o 120°, používaná k efektivnímu přenosu a pohonu."],
      ["Teorie", "Jak funguje transformátor?", "Přenáší střídavé napětí indukcí mezi dvěma cívkami na společném magnetickém jádře."],
      ["Vzorec", "Převod transformátoru", "U₂/U₁ = N₂/N₁"],
      ["Teorie", "Ztráty při přenosu elektřiny", "Hlavními ztrátami jsou Jouleovy ztráty vodičů, hysterézní a vířivé proudy."],
      ["Teorie", "Co je usměrňovač?", "Obvod měnící střídavé napětí na jednosměrné pomocí diod."]
    ]
  },
  {
    id: 17, name: "Kmitavý pohyb", folder: "17. Kmitavý pohyb", photos: [],
    cards: [
      ["Teorie", "Co je periodický pohyb?", "Pohyb, při kterém se stav soustavy po stejné době pravidelně opakuje."],
      ["Teorie", "Co je harmonické kmitání?", "Kmitání popsané sinusovou nebo kosinusovou funkcí."],
      ["Vzorec", "Výchylka harmonického kmitání", "y = yₘ sin(ωt + φ₀)"],
      ["Vzorec", "Rychlost harmonického kmitání", "v = ωyₘ cos(ωt + φ₀)"],
      ["Vzorec", "Zrychlení harmonického kmitání", "a = -ω²y"],
      ["Teorie", "Co je mechanický oscilátor?", "Soustava schopná periodických kmitů kolem rovnovážné polohy."],
      ["Vzorec", "Pružinové kyvadlo", "ω = √(k/m), T = 2π√(m/k)"],
      ["Vzorec", "Matematické kyvadlo pro malé výchylky", "ω = √(g/l), T = 2π√(l/g)"],
      ["Vzorec", "Energie netlumeného mechanického oscilátoru", "E = ½kyₘ²"],
      ["Teorie", "Rozdíl tlumené a netlumené kmity", "Netlumené kmity nemají ztráty energie; tlumené postupně zmenšují amplitudu."],
      ["Teorie", "Co je vlastní kmitání?", "Kmitání oscilátoru po výchylení bez dalšího periodického buzení."],
      ["Teorie", "Co je nucené kmitání?", "Kmitání oscilátoru vlivem vnější periodické síly."],
      ["Teorie", "Co je rezonance?", "Výrazné zesílení amplitudy, když se frekvence buzení blíží vlastní frekvenci systému."],
      ["Grafy", "Kde je rychlost maximální při harmonickém kmitání?", "V rovnovážné poloze."],
      ["Grafy", "Kde je zrychlení maximální při harmonickém kmitání?", "V krajních polohách, protože a = -ω²y."]
    ]
  },
  {
    id: 18, name: "Mechanické vlnění", folder: "18. Mechanické vlnění", photos: [],
    cards: [
      ["Teorie", "Co je mechanické vlnění?", "Šíření kmitavého stavu a energie prostředím bez přenosu látky na velkou vzdálenost."],
      ["Teorie", "Co je postupná vlna?", "Vlna, u které se fáze a energie šíří prostorem od zdroje."],
      ["Teorie", "Co je stojaté vlnění?", "Vlnění vzniklé superpozicí postupných vln stejné frekvence proti sobě; má uzly a kmitny."],
      ["Teorie", "Rozdělení vlnění podle směru kmitání", "Podélné kmitá ve směru šíření, příčné kolmo k směru šíření."],
      ["Vzorec", "Rychlost postupné vlny", "v = λf = λ/T"],
      ["Vzorec", "Rovnice harmonické postupné vlny", "y = yₘ sin(ωt - kx)"],
      ["Teorie", "Co říká Huygensův princip?", "Každý bod fronty lze chápat jako zdroj elementárních vln, jejich obálka tvoří novou frontu."],
      ["Teorie", "Co je odraz vlnění?", "Změna směru šíření na rozhraní prostředí; úhel dopadu se rovná úhlu odrazu."],
      ["Teorie", "Co je úzký a široký interval stojaté vlny?", "Uzly jsou místa nulové amplitudy, kmitny jsou místa maximální amplitudy."],
      ["Teorie", "Co je zvuk?", "Mechanická podélná vlna frekvencí přibližně od 16 Hz do 20 kHz."],
      ["Teorie", "Co určuje výška a barva tónu?", "Výška souvisí s frekvencí, barva s obsahem harmonických složek."],
      ["Teorie", "Co je hlasitost?", "Vjem intenzity zvuku ovlivněný frekvencí, zpravidla měřený úrovní v decibelech."],
      ["Teorie", "Co je rychlost zvuku?", "Závisí na vlastnostech prostředí; obecně je větší v pevné látce než kapalné a v plynu."],
      ["Teorie", "Infrazvuk a ultrazvuk", "Infrazvuk má frekvence pod 16 Hz, ultrazvuk nad 20 kHz."],
      ["Aplikace", "Co je rezonance mechanické soustavy?", "Zesílení kmitů při buzení vlastní frekvencí soustavy."]
    ]
  },
  {
    id: 19, name: "Elektromagnetické vlnění a záření", folder: "19. Elektromagnetické vlnění, elektromagnetické záření", photos: [],
    cards: [
      ["Teorie", "Co je elektromagnetické pole?", "Pole, které popisuje společný účinek elektrických a magnetických jevů a šíří se jako EM vlna."],
      ["Teorie", "Co je elektromagnetická vlna?", "Popisuje se synchronní elektrickou a magnetickou složkou, která je na sebe i na směr šíření kolmá."],
      ["Vzorec", "Rychlost elektromagnetické vlny ve vakuu", "c = 1/√(ε₀μ₀) ≈ 3·10⁸ m/s"],
      ["Teorie", "Co je elektromagnetický dipól?", "Základní zdroj změného elektromagnetického pole, například oscilující dipólový zářič."],
      ["Teorie", "Klasifikace EM záření", "Od nízkých frekvencí: rádiové, mikrovlnné, infračervené, viditelné, UV, rentgenové a gama záření."],
      ["Teorie", "Co je tepelné záření?", "EM záření vyvolané tepelným pohybem částic tělesa."],
      ["Teorie", "Co je absolutně černé těleso?", "Idealizovaný objekt, který veškeré dopadají záření absorbuje."],
      ["Zákon", "Stefanův–Boltzmannův zákon", "Celková vyzářená intenzita černého tělesa je P = σST⁴."],
      ["Zákon", "Wienův posunovací zákon", "S rostoucí teplotou se maximum spektra posouvá k kratším vlnovým délkám."],
      ["Teorie", "Co je spektrum?", "Rozložení záření podle vlnové délky, frekvence nebo energie."],
      ["Teorie", "Co je spektroskopie?", "Metoda studia látek pomocí jejich emisních nebo absorpčních spekter."],
      ["Teorie", "Rozdíl radiometrie a fotometrie", "Radiometrie měří záření ve fyzikálních jednotkách. Fotometrie zohledňuje citlivost lidského oka."],
      ["Teorie", "Praktické využití", "EM záření se používá ve sdělování, lékařství, astronomii, spektroskopii, topení a detekci."]
    ]
  },
  {
    id: 20, name: "Vlnová optika", folder: "20. Vlnová optika", photos: [],
    cards: [
      ["Teorie", "Co je světlo?", "Elektromagnetická vlna viditelné oblasti spektra; má vlnové i částicové vlastnosti."],
      ["Teorie", "Co je vlnoplocha?", "Plocha bodů se stejnou fázi EM vlnění."],
      ["Teorie", "Co říká Huygensův princip v optice?", "Každý bod vlnoplochy je zdrojem elementární vlny."],
      ["Teorie", "Co je interference?", "Superpozice vln; lze zesílit nebo zeslabit podle fáze."],
      ["Teorie", "Podmínka konstrukční interference na dráhovém rozdílu", "Fázový rozdíl odpovídá celočíselnému násobku vlnové délky."],
      ["Teorie", "Co je interference na tenké vrstvě?", "Rozdíl optických drah od horní a dolní hranice vytváří barevné proužky nebo kroužky."],
      ["Teorie", "Co je ohyb světla?", "Rozložení světla mimo geometrický stín způsobené šířením přes otvor nebo kolem překážky."],
      ["Vzorec", "Ohyb na štěrbině — minimum", "b sin α = kλ"],
      ["Teorie", "Co je optická mřížka?", "Soustava rovnoměrně uspořádaných štěrbin nebo rýh rozkládající světlo podle vlnové délky."],
      ["Teorie", "Co je polarizace?", "Orientace směru elektrického vektoru světla; odráží se například u soustav kolmých filtrů."],
      ["Teorie", "Co je dvojlom?", "Chování anizotropního materiálu, kde se světlo šíří dvěma různými indexy lomu."],
      ["Teorie", "Co je rozptyl světla?", "Odchylování světla částicemi prostředí, částečně závislé na vlnové délce."],
      ["Teorie", "Základní problém ohybu v mikroskopu", "Ohyb omezuje rozlišovací schopnost optického mikroskopu."],
      ["Aplikace", "Kde se využívá vlnová optika?", "Interferenčních a polarizačních filtrech, spektroskopii, měření tloušťky vrstev a optické komunikaci."]
    ]
  },
  {
    id: 21, name: "Geometrická optika", folder: "21. Geometrická optika, optické přístroje", photos: [],
    cards: [
      ["Teorie", "Co je optické zobrazení?", "Převod bodů předmětu na odpovídající obrazy pomocí zrcadla, čočky nebo soustavy."],
      ["Teorie", "Skutečný versus zdánlivý obraz", "Skutečný vzniká průnikem skutečných světelných paprsků. Zdánlivý je průnikem jejich prodloužení."],
      ["Teorie", "Co je rovinné zrcadlo?", "Zrcadlo vytvářející zdánlivý, vzpřímený, stejně velký obraz v zrcadlově symetrické vzdálenosti."],
      ["Teorie", "Kulové zrcadlo", "Zrcadlo s povrchem kulové plochy; může být spojné nebo rozptylné podle povrchu odrážejícího světlo."],
      ["Vzorec", "Zobrazovací rovnice kulového zrcadla", "1/f = 1/a + 1/a′"],
      ["Teorie", "Co je spojná čočka?", "Čočka sbírající paprsky; má kladnou ohniskovou vzdálenost."],
      ["Teorie", "Co je rozptylná čočka?", "Čočka rozbíjející paprsky; má zápornou ohniskovou vzdálenost."],
      ["Vzorec", "Zobrazovací rovnice čočky", "1/f = 1/a + 1/a′"],
      ["Teorie", "Znaménková konvence", "Vzdálenost předmětu je kladná před optickou soustavou, skutečný obraz má podle konvence kladné a zdánlivý záporné znaménko podle používání vzorce."],
      ["Teorie", "Jak oko vytváří obraz?", "Čočka oka mění ohniskovou vzdálenost a obraz vzniká na sítnici."],
      ["Teorie", "Korekce krátkozrakosti", "Rozptylná čočka posouvá obraz z před sítnice zpět na sítnici."],
      ["Teorie", "Korekce dalekozrakosti", "Spojná čočka posouvá obraz z za sítnice dopředu na sítnici."],
      ["Teorie", "Co je lupa?", "Spojná čočka, která vytváří zdánlivý zvětšený obraz blízkého předmětu."],
      ["Teorie", "Jak funguje mikroskop?", "Předmětový objektiv vytváří skutečný zvětšený obraz, který okulár ještě opticky zvětšuje."],
      ["Teorie", "Jak funguje dalekohled?", "Sbírá paprsky vzdálených objektů objektivem a upravuje obraz pomocí okuláru."]
    ]
  },
  {
    id: 22, name: "Základní pojmy kvantové fyziky", folder: "22. Základní pojmy kvantové fyziky", photos: [],
    cards: [
      ["Teorie", "Problém záření absolutně černého tělesa", "Klasická fyzika předpovídala nekonečnou intenzitu při krátkých vlnových délkách."],
      ["Teorie", "Co je ultrafialová katastrofa?", "Chybný klasický závěr, že záření černého tělesa v UV a vyšších frekvencích nekonečně roste."],
      ["Teorie", "Planckova kvantová hypotéza", "Energetická výměna záření probíhá po kvantech E = hf."],
      ["Teorie", "Einsteinova teorie fotoefektu", "Foton předá energii elektronu; elektron může být uvolněn, pokud energie fotonu překoná výstupní práci."],
      ["Vzorec", "Einsteinova rovnice fotoefektu", "h f = W_výst + ½mvₘₐₓ²"],
      ["Teorie", "Co je Comptonův jev?", "Při rozptylu fotonu na volném elektronu se mění vlnová délka fotonu i hybnost elektronů."],
      ["Teorie", "Co je dualismus částice a vlnění?", "Světlo i částice mohou vykazovat vlnové i částicové vlastnosti podle experimentu."],
      ["Vzorec", "de Broglieova vlnová délka", "λ = h/p = h/mv"],
      ["Teorie", "Vývoj modelu atomu", "Od Daltonova a Thomsonova modelu přes Rutherfordův přes Bohrův k kvantově mechanickému modelu."],
      ["Teorie", "Co jsou kvantová čísla?", "Čísla určující stav elektronu v atomu: hlavní, momentové, magnetické a spinové."],
      ["Teorie", "Princip korespondence", "Kvantová teorie musí přecházet v klasické výsledky při makroskopických systémech nebo velkých kvantových číslech."],
      ["Teorie", "Princip nerozlišitelnosti částic", "Elementární částice stejného druhu nemají individuální stopovatelnou identitu."],
      ["Teorie", "Co je stimulovaná emise?", "Důchod excitovaného atomu vyvolaný dopadajícím fotonem; vyzářený foton má stejnou fázi, frekvenci a směr."],
      ["Teorie", "Co je laser?", "Zařízení využívající stimulovanou emisi, optickou rezonanci a inverzi populace."],
      ["Teorie", "Co je luminiscence?", "Světelné záření látky způsobené neradiovým přechodem excitovaných částic."]
    ]
  },
  {
    id: 23, name: "Atomové jádro a částice", folder: "23. Vlastnosti atomového jádra, fyzika elementárních částic", photos: [],
    cards: [
      ["Teorie", "Co tvoří atomové jádro?", "Protony a neutrony nazývané nukleony."],
      ["Teorie", "Co je nuklid?", "Konkrétní druh atomového jádra daný počtem protonů a neutronů."],
      ["Teorie", "Co je izotop?", "Stejný počet protonů, ale jiný počet neutronů a tedy různá hmotnost jádra."],
      ["Teorie", "Co jsou jaderné síly?", "Krátkodosahové, silné přitažlivé interakce mezi nukleony."],
      ["Teorie", "Co je vazebná energie jádra?", "Energie nutná k rozložení jádra na volné nukleony."],
      ["Vzorec", "Hmotnostní defekt", "Δm = Zm_p + Nm_n - m_jádra"],
      ["Vzorec", "E = mc²", "Převod hmotnostního defektu na vazebnou energii: E = Δmc²."],
      ["Zákon", "Zachování při jaderných reakcích", "Zachovávají se náboj, nukleonové číslo a celková energie včetně hmotnostního ekvivalentu."],
      ["Teorie", "Co je štěpná reakce?", "Rozpad těžkého jádra po zachycení neutronu na dvě střední jádra a další částice."],
      ["Teorie", "Co je syntéza jader?", "Spojení lehkých jader za uvolnění vazebné energie."],
      ["Teorie", "Přirozená radioaktivita", "Samovolný rozpad nestabilních jader za emitování částic nebo záření."],
      ["Teorie", "Umělá radioaktivita", "Vznik nestabilních jader jadernou reakcí indukovanou částicí."],
      ["Zákon", "Zákon radioaktivní přeměny", "N = N₀e^{-λt}, poloměr přeměny souvisí s konstantou rozpadu."],
      ["Teorie", "Použití radionuklidů", "Používají se v medicíně, zkoušení materiálů, archeometrii, energetice a stopování."],
      ["Teorie", "Detekce částic", "Detektory využívají ionizaci, scintilaci, dráhy ve zorných komorách nebo změny elektrického signálu."],
      ["Teorie", "Co jsou urychlovače částic?", "Zařízení zvyšující energii nabitých částic elektrickým a magnetickým polem."]
    ]
  },
  {
    id: 24, name: "Speciální teorie relativity", folder: "24. Speciální teorie relativity", photos: [],
    cards: [
      ["Teorie", "Mechanický princip relativity", "Fyzikální zákony mají stejný tvar ve všech inerciálních vztažných soustavách."],
      ["Teorie", "Galileova transformace", "Souřadnice se mění s konstantním pohybem soustavy: x′ = x - vt, t′ = t."],
      ["Teorie", "Michelsonův pokus", "Pokus hledal vztah k hypotetickému éteru. Negativní výsledek podporoval potřebu nového pohledu na čas a prostor."],
      ["Teorie", "Lorentzova transformace", "Transformace souřadnic a času mezi inerciálními soustavami při relativistických rychlostech."],
      ["Zákon", "První Einsteinův postulát", "Zákony fyziky jsou stejné ve všech inerciálních soustavách."],
      ["Zákon", "Druhý Einsteinův postulát", "Rychlost světla ve vakuu je ve všech inerciálních soustavách stejná."],
      ["Teorie", "Relativnost současnosti", "Události současné v jedné soustavě nemusí být současné v jiné."],
      ["Teorie", "Kontrakce délek", "Pohybující se těleso má kratší délku ve směru pohybu než ve vlastní soustavě."],
      ["Teorie", "Dilatace času", "Pohybující se hodiny ve jiné soustavě běží pomaleji než vlastní hodiny."],
      ["Vzorec", "Relativistické skládání rychlostí", "u = (u′ + v)/(1 + vu′/c²)"],
      ["Teorie", "Relativnost hmotnosti", "Relativistická hmotnost a hybnost se mění s rychlostí; moderní popis preferuje invariantní klidovou hmotnost."],
      ["Vzorec", "Energia a hmotnost", "E = mc², úplná energie a klidová energie; E₀ = m₀c²."],
      ["Aplikace", "Důkazy správnosti STR", "Myonové životnosti, relativistická stabilita částic, GPS, dopplerovské posuny a přesnost atomových hodin."]
    ]
  },
  {
    id: 25, name: "Astrofyzika", folder: "25. Základní poznatky astrofyziky", photos: [],
    cards: [
      ["Teorie", "Astronomické jednotky délky", "Používají se astronomická jednotka, světelný rok, parsek a vnitřní délkové jednotky."],
      ["Teorie", "Vznik hvězd", "Hvězda vzniká gravitačním smrštěním molekulárního mraku, zahřátím jádra a zapálením termojaderných reakcí."],
      ["Teorie", "Zdroje energie hvězd", "Hvězdy získávají energii termojaderným slučováním prvků; hlavní jevodový cyklus nebo CNO cyklus."],
      ["Teorie", "Vývoj hvězdy podle hmotnosti", "Hmotnost určuje životnost, teplotu, energetický zdroj i konečnou fázi hvězdy."],
      ["Teorie", "Spektra hvězd", "Spektrum udává složení, teplotu, rychlost, tlak a magnetické vlastnosti hvězdy."],
      ["Teorie", "Spektrální třídy hvězd", "O, B, A, F, G, K, M podle teploty a spektrálních znaků; začíná nejteplejší a končí nejchladnější."],
      ["Teorie", "H-R diagram", "Graf závislosti svítivosti hvězdy na povrchové teplotě nebo spektrální třídě."],
      ["Teorie", "Závěrečná stádia lehkých hvězd", "Lehké hvězdy mohou skončit jako červený obr, planetární mlhovina a bílý trpaslík."],
      ["Teorie", "Závěrečná stádia těžkých hvězd", "Těžké hvězdy mohou skončit supernovou, neutronovou hvězdou nebo černou dírou."],
      ["Teorie", "Vznik Sluneční soustavy", "Vznikla z gravitačně se smršťujícího protoplanetárního disku kolem mladého Slunce."],
      ["Teorie", "Objekty Sluneční soustavy", "Slunce, planety, trpasličí planety, měsíce, planetky, komety, meteoroidy a meziplanetární látka."],
      ["Teorie", "Teorie vzniku vesmíru", "Vesmír se vyvíjí z horkého hustého stavu; současné pozorování podporuje rozpínání a standardní model kosmologie."],
      ["Teorie", "Galaxie a hvězdokupy", "Hvězdokupy jsou gravitačně svázané skupiny hvězd, galaxie jsou větší systémy složené z hvězd, plynu, prachu a temné látky."],
      ["Teorie", "Síly ve vesmíru", "Kosmickou strukturu a pohyb formuje gravitace, elektromagnetismus, silná a slabá jaderná interakce."]
    ]
  }
];
