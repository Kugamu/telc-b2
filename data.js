// Увесь навчальний вміст. Тексти вправ вигадані для тренування.
const PLAN = [
  ["Діагностика", "Зроби Sprachbausteine 1А і Lesen Teil 2. Запиши, на яких темах помилився.", "sprachbausteine"],
  ["Будова листа", "Прочитай схему й обидва зразки. Випиши 10 фраз: вступ, перехід, прохання, кінець.", "schreiben"],
  ["Порядок слів", "Граматика, теми 1–3. Напиши по 5 власних речень із weil, obwohl, deshalb.", "grammatik"],
  ["Перший лист", "Завдання 1 (запит) без таймера, можна з фразами перед очима. Перевір за чеклистом.", "schreiben"],
  ["Lesen Teil 1 і 3", "Teil 1 за 15 хв, Teil 3 за 15 хв. Розбери кожну помилку: яке слово тебе обдурило?", "lesen"],
  ["Слова + дієслова", "25 карток. Граматика, тема 4 (Verben mit Präpositionen).", "wortschatz"],
  ["Повний тест №1", "Офіційний Übungstest 1 із telc.net: 90 + 20 + 30 хв за один раз, з Antwortbogen.", "start"],
  ["Розбір тесту", "Порахуй бали. Дві найслабші частини тренуєш удвічі більше наступного тижня.", "start"],
  ["Скарга", "Завдання 2 (Beschwerde), ще без таймера. Порівняй зі зразком.", "schreiben"],
  ["Закінчення", "Граматика, теми 5–6: прикметники й Relativsätze. Підкресли всі відмінки у своєму листі.", "grammatik"],
  ["Sprachbausteine", "Набори 1Б і 2А. Мета: до 10 хв на набір.", "sprachbausteine"],
  ["Hören", "Усі три частини, кожну слухай ОДИН раз. Потім читай текст і шукай пропущене.", "hoeren"],
  ["Лист на час", "Завдання 3, таймер 30 хв. Далі тільки з таймером.", "schreiben"],
  ["Konjunktiv II і Passiv", "Граматика, теми 7–8. Перепиши 5 наказів як ввічливі прохання.", "grammatik"],
  ["Лист + слова", "Завдання 4 з таймером. 25 нових карток.", "schreiben"],
  ["Sprachbausteine 2Б", "Плюс граматичний тест цілком. Мета: 20 із 24.", "sprachbausteine"],
  ["Лист на час", "Завдання 5. Випиши свої 5 типових помилок на окремий аркуш.", "schreiben"],
  ["Слабке місце", "Повтори частину, де найменше балів. Послухай 20 хв новин Deutschlandfunk.", "start"],
  ["Повний тест №2", "Інший модельний тест (Klett, Hueber або telc) у реальному режимі.", "start"],
  ["Останній лист", "Завдання 6 або 7 на час. Перевір його за своїм списком помилок.", "schreiben"],
  ["Легкий день", "Тільки фрази й картки, 30 хв. Підготуй документ і ручку, виспись.", "wortschatz"]
];

const TASKS = [
 {t:"Запит: мовна подорож", ad:"Sprachreisen Horizont", lines:["Zwei bis acht Wochen Deutsch lernen in Wien, Hamburg oder München","Kleine Gruppen, erfahrene Lehrkräfte","Unterkunft in Gastfamilien oder Wohnheimen","Buntes Freizeitprogramm"],
  sit:"Sie interessieren sich für einen Intensivkurs, haben aber noch Fragen. Bitten Sie in einer E-Mail um mehr Informationen.",
  lp:["Erklären Sie, warum Sie einen solchen Kurs besuchen möchten.","Beschreiben Sie Ihre bisherigen Deutschkenntnisse.","Erläutern Sie Ihre Wünsche zur Unterkunft.","Stellen Sie Fragen zu Preisen und zum Freizeitprogramm."],
  m:[["Betreff","Anfrage zu Ihren Intensivkursen in Hamburg"],["Anrede","Sehr geehrte Damen und Herren,"],
   ["Вступ","mit großem Interesse habe ich Ihre Anzeige gelesen. Da ich im Sommer einen Intensivkurs besuchen möchte, hätte ich noch einige Fragen."],
   ["Пункт 1","Zurzeit arbeite ich als Pflegehelfer in einem Seniorenheim und möchte im Herbst eine Ausbildung zur Pflegefachkraft beginnen. Dafür muss ich mich nicht nur im Alltag, sondern auch im Beruf sicher ausdrücken können. Deshalb ist mir ein Kurs mit viel mündlicher Praxis besonders wichtig."],
   ["Пункт 2","Was meine Vorkenntnisse betrifft, so lerne ich seit drei Jahren Deutsch und habe im letzten Jahr die B1-Prüfung bestanden. Obwohl ich Texte gut verstehe, fällt es mir noch schwer, spontan zu sprechen."],
   ["Пункт 3","Außerdem würde ich gern bei einer Gastfamilie wohnen, um auch nach dem Unterricht Deutsch zu sprechen. Wäre es möglich, ein Einzelzimmer in der Nähe der Schule zu bekommen?"],
   ["Пункт 4","Darüber hinaus wüsste ich gern, wie viel ein vierwöchiger Kurs inklusive Unterkunft kostet und ob die Ausflüge bereits im Preis enthalten sind."],
   ["Кінець","Für eine baldige Antwort wäre ich Ihnen sehr dankbar.\n\nMit freundlichen Grüßen\nAlex Melnyk"]]},
 {t:"Скарга: готель", ad:"Hotel Seeblick, Ostsee", lines:["Ruhige Lage direkt am Strand","Alle Zimmer mit Meerblick","Reichhaltiges Frühstücksbuffet","Kostenloses WLAN im ganzen Haus"],
  sit:"Sie haben eine Woche in diesem Hotel verbracht und waren sehr enttäuscht. Schreiben Sie eine Beschwerde an die Hotelleitung.",
  lp:["Beschreiben Sie, was nicht der Anzeige entsprach.","Erklären Sie, welche Folgen das für Ihren Urlaub hatte.","Berichten Sie, wie das Personal reagiert hat.","Legen Sie dar, was Sie jetzt vom Hotel erwarten."],
  m:[["Betreff","Beschwerde über meinen Aufenthalt vom 3. bis 10. August"],["Anrede","Sehr geehrte Damen und Herren,"],
   ["Вступ","vom 3. bis 10. August war ich Gast in Ihrem Hotel. Leider muss ich Ihnen mitteilen, dass ich mit meinem Aufenthalt äußerst unzufrieden war."],
   ["Пункт 1","In Ihrer Anzeige werben Sie mit einer ruhigen Lage und Zimmern mit Meerblick. Tatsächlich lag mein Zimmer jedoch direkt über einer Baustelle, auf der jeden Morgen ab sieben Uhr gearbeitet wurde. Statt des Meeres sah ich nur einen Parkplatz."],
   ["Пункт 2","Wegen des ständigen Lärms konnte ich kaum schlafen, sodass von Erholung keine Rede sein konnte. Hinzu kommt, dass das WLAN nicht funktionierte, obwohl ich es für dringende berufliche E-Mails gebraucht hätte."],
   ["Пункт 3","Ich habe mich sofort an die Rezeption gewandt und um ein anderes Zimmer gebeten. Die Mitarbeiterin versprach mir zwar, sich darum zu kümmern, es ist aber bis zu meiner Abreise nichts passiert."],
   ["Пункт 4","Unter diesen Umständen halte ich es für angemessen, dass Sie mir 40 Prozent des Preises erstatten. Ich bitte Sie, mir bis zum 31. August eine Lösung vorzuschlagen."],
   ["Кінець","In Erwartung Ihrer Antwort verbleibe ich\n\nmit freundlichen Grüßen\nAlex Melnyk"]]},
 {t:"Скарга: онлайн-покупка", ad:"TechnikPunkt Online", lines:["Geprüfte Laptops zu fairen Preisen","Lieferung innerhalb von drei Werktagen","Zwei Jahre Garantie","Persönliche Beratung per Telefon"],
  sit:"Sie haben dort einen Laptop bestellt. Lieferung und Gerät waren nicht in Ordnung. Beschweren Sie sich beim Kundenservice.",
  lp:["Beschreiben Sie die Probleme mit der Lieferung.","Erklären Sie, welche Mängel das Gerät hat.","Berichten Sie von Ihren Erfahrungen mit der Beratung.","Machen Sie einen Vorschlag zur Lösung des Problems."]},
 {t:"Запит: фітнес-студія", ad:"Vitalis Fitness und Gesundheit", lines:["Über 60 Kurse pro Woche","Individueller Trainingsplan","Sauna und Kinderbetreuung","Flexible Verträge, kostenloses Probetraining"],
  sit:"Sie möchten etwas für Ihre Gesundheit tun und überlegen, Mitglied zu werden. Bitten Sie um weitere Informationen.",
  lp:["Erklären Sie, warum Sie mit dem Training anfangen möchten.","Beschreiben Sie, welche Erfahrungen Sie mit Sport haben.","Erläutern Sie, zu welchen Zeiten Sie trainieren könnten.","Stellen Sie Fragen zu Vertrag und Kosten."]},
 {t:"Скарга: мовний курс", ad:"Sprachinstitut Lingua Plus", lines:["B2-Intensivkurs mit höchstens zwölf Teilnehmenden","Qualifizierte Lehrkräfte","Moderne Räume im Stadtzentrum","Gezielte Prüfungsvorbereitung"],
  sit:"Sie besuchen diesen Kurs seit einem Monat und sind unzufrieden. Schreiben Sie eine Beschwerde an die Institutsleitung.",
  lp:["Beschreiben Sie, was anders ist als in der Anzeige.","Erklären Sie, warum der Kurs für Sie wichtig ist.","Geben Sie Beispiele aus dem Unterricht.","Sagen Sie, welche Änderungen Sie erwarten."]},
 {t:"Запит: переїзд", ad:"Umzüge Krause", lines:["Stressfrei umziehen, bundesweit","Ein- und Auspackservice","Möbelmontage und Einlagerung","Kostenloser Besichtigungstermin"],
  sit:"Sie ziehen bald in eine andere Stadt und möchten diese Firma beauftragen. Bitten Sie um Informationen.",
  lp:["Beschreiben Sie Ihre jetzige und Ihre neue Wohnung.","Erklären Sie, welche Hilfe Sie brauchen.","Weisen Sie auf besonders empfindliche Gegenstände hin.","Stellen Sie Fragen zu Kosten und Versicherung."]},
 {t:"Скарга: кейтеринг", ad:"Partyservice Genuss & Fest", lines:["Frische regionale Küche","Auch vegetarische und vegane Gerichte","Pünktliche Lieferung und freundliches Personal","Für Feiern ab 15 Personen"],
  sit:"Sie haben für eine Familienfeier Essen bestellt, aber vieles ist schiefgegangen. Beschweren Sie sich schriftlich.",
  lp:["Beschreiben Sie den Anlass und Ihre Bestellung.","Erklären Sie, was nicht funktioniert hat.","Schildern Sie die Reaktion Ihrer Gäste.","Fordern Sie eine angemessene Entschädigung."]},
 {t:"Запит: волонтерство", ad:"Freiwilligenagentur Miteinander", lines:["Engagieren Sie sich für andere!","Projekte mit Kindern, Senioren und Geflüchteten","Einführung und Begleitung durch Fachkräfte","Schon ab zwei Stunden pro Woche"],
  sit:"Sie möchten sich in Ihrer Freizeit engagieren und haben noch Fragen. Schreiben Sie an die Agentur.",
  lp:["Erklären Sie, warum Sie sich engagieren möchten.","Beschreiben Sie Ihre Fähigkeiten und Erfahrungen.","Erläutern Sie, welches Projekt zu Ihnen passen würde.","Stellen Sie Fragen zu Ablauf und Einführung."]}
];

const PHRASES = [
 ["Вступ: запит",["mit großem Interesse habe ich Ihre Anzeige gelesen.","Ihr Angebot hat mich sehr angesprochen, allerdings hätte ich noch einige Fragen."]],
 ["Вступ: скарга",["leider muss ich Ihnen mitteilen, dass ich mit … äußerst unzufrieden bin.","hiermit möchte ich mich über … beschweren."]],
 ["Розказати про себе",["Was meine Vorkenntnisse betrifft, so …","Ich verfüge bereits über Erfahrung in …","Besonders wichtig ist mir, dass …"]],
 ["Питати ввічливо",["Könnten Sie mir bitte mitteilen, ob …?","Darüber hinaus wüsste ich gern, wie …","Wäre es möglich, … zu …?"]],
 ["Описати проблему",["In Ihrer Anzeige werben Sie mit … Tatsächlich war jedoch …","Entgegen Ihrer Beschreibung …","Hinzu kommt, dass …","Das hatte zur Folge, dass …"]],
 ["Вимагати",["Ich halte es für angemessen, dass Sie mir … erstatten.","Ich bitte Sie, mir bis zum … eine Lösung vorzuschlagen.","Andernfalls sehe ich mich gezwungen, weitere Schritte einzuleiten."]],
 ["Зв’язати думки",["Einerseits …, andererseits …","Zwar …, aber …","Aus diesem Grund …","Außerdem … / Darüber hinaus …"]],
 ["Кінець",["Für eine baldige Antwort wäre ich Ihnen sehr dankbar.","Ich freue mich auf Ihre Rückmeldung.","Mit freundlichen Grüßen"]]
];

const GRAM = [
 ["1. Дієслово на другому місці","Якщо речення починається не з підмета, дієслово все одно друге, а підмет іде після нього.","Leider <b>habe ich</b> keine Antwort bekommen.","Leider ich habe …"],
 ["2. Дієслово в кінці","Після weil, dass, ob, obwohl, wenn, damit, sodass, da особове дієслово стоїть останнім.","…, weil das Gerät nicht <b>funktioniert</b>.","…, weil das Gerät funktioniert nicht."],
 ["3. Obwohl, trotzdem, trotz","obwohl + підрядне речення; trotzdem + дієслово; trotz + іменник у Genitiv. Так само: weil / deshalb / wegen.","<b>Trotz des Regens</b> kam er. Es regnete, <b>trotzdem kam</b> er.","Trotzdem es regnete …"],
 ["4. Дієслова з прийменниками","Учи одразу цілим: sich interessieren für + Akk., warten auf + Akk., sich beschweren über + Akk., teilnehmen an + Dat., sich gewöhnen an + Akk., abhängen von + Dat.","Ich beschwere mich <b>über den</b> Service.","Ich interessiere mich mit …"],
 ["5. Закінчення прикметників","Якщо артикль показує рід і відмінок, прикметник має -e або -en. Якщо не показує, закінчення бере прикметник. У Dativ і Genitiv після артикля завжди -en.","ein gut<b>es</b> Hotel, mit ein<b>em</b> gut<b>en</b> Hotel, gut<b>er</b> Service","mit einem gutem Hotel"],
 ["6. Relativsätze","Рід і число бери від іменника, відмінок від ролі в підрядному реченні. Genitiv: dessen, deren. Dativ множини: denen.","Die Gäste, <b>denen</b> das Essen nicht schmeckte, gingen früh.","Die Gäste, die das Essen nicht schmeckte …"],
 ["7. Konjunktiv II","Ввічливість і нереальна умова: könnte, hätte, wäre, würde + Infinitiv, wüsste. Минуле: hätte / wäre + Partizip II.","Wenn ich das gewusst <b>hätte</b>, <b>hätte</b> ich nicht gebucht.","Wenn ich würde das wissen …"],
 ["8. Passiv","Дія: werden + Partizip II. Стан: sein + Partizip II. З модальним: muss repariert werden. Perfekt: ist repariert worden.","Das Zimmer <b>wurde</b> nicht <b>geputzt</b>.","Das Zimmer wurde nicht geputzt geworden."],
 ["9. Infinitiv із zu","um … zu: мета з тим самим підметом. Різні підмети: damit. Після модальних дієслів zu немає. У відокремлюваних zu стоїть усередині: anzurufen.","Ich schreibe, <b>um</b> mich <b>zu</b> beschweren.","Ich schreibe, für mich beschweren."],
 ["10. Парні сполучники","sowohl … als auch; weder … noch; entweder … oder; nicht nur … sondern auch; zwar … aber; je + Komparativ … desto + Komparativ.","<b>Je</b> länger ich wartete, <b>desto</b> ärgerlicher wurde ich.","Je länger, je mehr ich wurde ärgerlich"]
];

const GQUIZ = {id:"g1", title:"Граматичний тест", pts:1, items:[
 ["Gestern ___ endlich das Paket angekommen.",["ist","hat","wird"],0,"ankommen: рух до мети, Perfekt із sein."],
 ["Ich schreibe Ihnen, weil ich mit dem Service nicht zufrieden ___.",["bin","sein","war ich"],0,"Після weil особове дієслово останнє."],
 ["Das Hotel war teuer. ___ haben wir es gebucht.",["Trotzdem","Obwohl","Trotz"],0,"Головне речення, дієслово одразу далі: trotzdem."],
 ["___ des Lärms konnte ich nicht schlafen.",["Weil","Wegen","Deshalb"],1,"wegen + Genitiv перед іменником."],
 ["Ich habe mich sehr ___ das Essen geärgert.",["auf","über","an"],1,"sich ärgern über + Akkusativ."],
 ["Haben Sie schon einmal ___ einem Sprachkurs teilgenommen?",["in","bei","an"],2,"teilnehmen an + Dativ."],
 ["Das hängt ___ Wetter ab.",["vom","am","beim"],0,"abhängen von + Dativ."],
 ["Wir suchen eine Wohnung mit ___ Balkon.",["großem","großen","großer"],0,"Без артикля, der Balkon, Dativ: закінчення -em."],
 ["Ich wohne in einer ___ Stadt.",["kleine","kleinen","kleiner"],1,"Після einer у Dativ завжди -en."],
 ["Es war ein sehr ___ Gespräch.",["interessantes","interessante","interessanter"],0,"das Gespräch, Nominativ після ein: -es."],
 ["Die Firma, ___ Angebot ich gelesen habe, sitzt in Köln.",["dessen","deren","die"],1,"die Firma, присвійне: deren."],
 ["Die Kollegen, mit ___ ich arbeite, sind nett.",["den","die","denen"],2,"Dativ множини у Relativsatz: denen."],
 ["Das ist der Kurs, ___ ich mich angemeldet habe.",["für den","für das","auf den"],0,"sich anmelden für + Akkusativ, der Kurs."],
 ["Wenn ich mehr Zeit ___, würde ich öfter Sport treiben.",["habe","hätte","würde"],1,"Нереальна умова: Konjunktiv II."],
 ["Wenn Sie mir früher Bescheid gesagt hätten, ___ ich nicht gekommen.",["hätte","wäre","würde"],1,"kommen утворює Perfekt із sein, тому wäre gekommen."],
 ["Der Laptop muss so schnell wie möglich repariert ___.",["werden","worden","sein zu"],0,"Модальне дієслово + Partizip II + werden."],
 ["Mir ist nie eine Rechnung geschickt ___.",["geworden","worden","werden"],1,"Passiv Perfekt: ist … worden."],
 ["Ich habe angerufen, ___ einen Termin zu vereinbaren.",["damit","für","um"],2,"Мета, один підмет: um … zu."],
 ["Ich bitte Sie, mich so bald wie möglich ___.",["anzurufen","zu anrufen","anrufen"],0,"У відокремлюваних дієслів zu стоїть усередині."],
 ["Ich spreche lauter, ___ mich alle verstehen.",["um","damit","dass"],1,"Різні підмети: damit."],
 ["Das Zimmer war ___ sauber noch ruhig.",["weder","entweder","nicht nur"],0,"weder … noch."],
 ["Je mehr man liest, ___ größer wird der Wortschatz.",["als","desto","so"],1,"je … desto + Komparativ."],
 ["Können Sie mir sagen, wann ___?",["beginnt der Kurs","der Kurs beginnt","der Kurs beginnen"],1,"Непряме питання: дієслово в кінці."],
 ["Der Sprecher sagte, die Lage ___ stabil.",["sei","seien","ist gewesen sein"],0,"Чужі слова в новинах: Konjunktiv I."]
]};

const SB = [
 {id:"s1a",title:"Teil 1, набір А: лист до школи",min:10,pts:1.5,first:21,text:`Sehr geehrte Frau Brandt,

vielen Dank für Ihr Schreiben vom 3. März, [21] ich mich sehr gefreut habe. Leider konnte ich nicht früher antworten, [22] ich zwei Wochen im Krankenhaus lag. Inzwischen geht es mir wieder gut, [23] ich den Kurs wie geplant besuchen kann.

Ich interessiere mich besonders [24] den Abendkurs. [25] ich tagsüber arbeite, kommt ein Vormittagskurs für mich nicht infrage. Könnten Sie mir bitte mitteilen, [26] es noch freie Plätze gibt? Außerdem [27] ich gern, wie viele Teilnehmende in einer Gruppe sind. [28] der hohen Nachfrage sollte man sich bei Ihnen ja früh anmelden.

Für eine baldige Antwort wäre ich Ihnen sehr [29]. Falls Sie noch Unterlagen benötigen, lassen Sie es mich bitte [30].

Mit freundlichen Grüßen
Oksana Koval`,items:[
 ["",["über den","auf das","über das"],2,"das Schreiben + sich freuen über (уже сталося)."],
 ["",["denn","weil","deshalb"],1,"Дієслово lag у кінці: weil."],
 ["",["sodass","damit","obwohl"],0,"Наслідок: sodass."],
 ["",["an","für","auf"],1,"sich interessieren für."],
 ["",["Denn","Trotz","Da"],2,"Причина на початку речення: da."],
 ["",["dass","wenn","ob"],2,"Непряме питання без питального слова: ob."],
 ["",["wüsste","wusste","weiß"],0,"Ввічливо: wüsste ich gern."],
 ["",["Obwohl","Wegen","Statt"],1,"wegen + Genitiv."],
 ["",["dankbar","dankend","bedankt"],0,"jemandem dankbar sein."],
 ["",["gewusst","zu wissen","wissen"],2,"lassen + Infinitiv без zu."]]},
 {id:"s1b",title:"Teil 1, набір Б: лист подрузі",min:10,pts:1.5,first:21,text:`Liebe Jana,

endlich komme ich [21], dir zu schreiben. Seit ich die neue Stelle habe, [22] ich kaum noch Freizeit. Die Kollegen, mit [23] ich zusammenarbeite, sind zum Glück sehr nett. Am Anfang musste ich mich erst [24] die frühen Arbeitszeiten gewöhnen, aber jetzt macht es mir nichts mehr [25], um fünf Uhr aufzustehen. Je länger ich hier arbeite, [26] besser gefällt es mir. Letzte Woche [27] ich sogar von meiner Chefin gelobt!

[28] du im Sommer noch nichts vorhast, könntest du mich doch besuchen. Du brauchst kein Hotel [29] buchen, denn ich habe ein Gästezimmer. Ich würde mich riesig freuen, dich [30].

Liebe Grüße
deine Mira`,items:[
 ["",["daran","dazu","davon"],1,"dazu kommen, etwas zu tun: нарешті дійти до справи."],
 ["",["habe","hätte","hatte"],0,"seit + дія триває досі: Präsens."],
 ["",["den","die","denen"],2,"mit + Dativ множини: denen."],
 ["",["an","auf","mit"],0,"sich gewöhnen an + Akkusativ."],
 ["",["ein","an","aus"],2,"Das macht mir nichts aus: мені не заважає."],
 ["",["desto","als","so"],0,"je … desto."],
 ["",["bin","wurde","hatte"],1,"Passiv Präteritum: wurde gelobt."],
 ["",["Ob","Als","Falls"],2,"Умова: falls."],
 ["",["zu","um","für"],0,"nicht / kein brauchen + zu + Infinitiv."],
 ["",["wiedersehen","wiederzusehen","wiedergesehen"],1,"sich freuen + Infinitiv із zu всередині."]]},
 {id:"s2a",title:"Teil 2, набір А: Arbeiten von zu Hause",min:10,pts:1.5,first:31,bank:["ALLERDINGS","AUFGRUND","DAFÜR","DEUTLICH","DURCHGEFÜHRT","ERHÖHEN","GEGENÜBER","LAUT","OBWOHL","SOWOHL","STATT","VERZICHTEN","VORAUSSETZUNG","WEDER","ZUFRIEDEN"],text:`[31] einer Umfrage arbeitet inzwischen jeder Vierte zumindest teilweise zu Hause. Die Befragung wurde im Frühjahr von einem Forschungsinstitut [32]. Die meisten Beschäftigten sind mit dieser Arbeitsform sehr [33]. [34] der eingesparten Fahrzeit bleibt ihnen mehr Zeit für Familie und Hobbys. [35] Männer als auch Frauen geben an, zu Hause konzentrierter zu arbeiten.

Es gibt [36] auch Nachteile. Viele vermissen den persönlichen Austausch, [37] sie regelmäßig an Videokonferenzen teilnehmen. Auf das Büro ganz [38] möchte deshalb kaum jemand. Eine wichtige [39] für gutes Arbeiten zu Hause ist ein eigener Arbeitsplatz. Experten rechnen damit, dass die Zahl der Heimarbeitenden in den nächsten Jahren [40] steigen wird.`,items:[
 ["",null,"LAUT","laut + джерело: «за даними»."],["",null,"DURCHGEFÜHRT","eine Befragung durchführen."],["",null,"ZUFRIEDEN","zufrieden sein mit."],["",null,"AUFGRUND","aufgrund + Genitiv: причина."],["",null,"SOWOHL","sowohl … als auch."],["",null,"ALLERDINGS","Обмеження: «щоправда»."],["",null,"OBWOHL","Дієслово в кінці, суперечність."],["",null,"VERZICHTEN","verzichten auf + Akkusativ."],["",null,"VORAUSSETZUNG","Voraussetzung für: передумова."],["",null,"DEUTLICH","deutlich steigen: помітно зростати."]]},
 {id:"s2b",title:"Teil 2, набір Б: Reparieren statt wegwerfen",min:10,pts:1.5,first:31,bank:["ANGEBOTEN","BEITRAGEN","BIS","DAVON","DENNOCH","EHRENAMTLICH","ENTSTANDEN","GEWORDEN","IMMER","INDEM","SONDERN","STEHEN","TROTZ","UM","ZWAR"],text:`In vielen deutschen Städten gibt es inzwischen Reparaturcafés. Die Idee ist 2009 in den Niederlanden [31]. Das Prinzip ist einfach: Defekte Geräte werden nicht weggeworfen, [32] gemeinsam repariert. Die Helferinnen und Helfer arbeiten [33], also ohne Bezahlung. Werkzeug und Kaffee [34] für alle bereit. Die Besucher schonen die Umwelt, [35] sie alte Dinge länger nutzen. Viele kommen aber auch, [36] neue Leute kennenzulernen.

[37] des großen Erfolgs gibt es Probleme: Für viele Geräte bekommt man [38] Ersatzteile, aber sie sind oft teuer. [39] hoffen die Organisatoren, dass bald weitere Cafés eröffnet werden. Sie sind überzeugt, dass solche Projekte zu weniger Müll [40] können.`,items:[
 ["",null,"ENTSTANDEN","entstehen, Perfekt із sein."],["",null,"SONDERN","nicht …, sondern."],["",null,"EHRENAMTLICH","Підказка в тексті: ohne Bezahlung."],["",null,"STEHEN","bereitstehen."],["",null,"INDEM","indem: у який спосіб."],["",null,"UM","um … zu: мета."],["",null,"TROTZ","trotz + Genitiv."],["",null,"ZWAR","zwar …, aber."],["",null,"DENNOCH","«Попри це», далі одразу дієслово."],["",null,"BEITRAGEN","beitragen zu + Dativ."]]}
];

const LESEN = [
 {id:"l1",title:"Teil 1: заголовки",min:10,pts:5,first:1,list:["a Zuschüsse für Lastenräder: Nachfrage größer als erwartet","b Stadt streicht Förderung für Lastenräder","c Späterer Schulbeginn: Jugendliche kommen ausgeruhter in den Unterricht","d Eltern fordern kürzere Schultage","e Bibliotheken verleihen mehr als Bücher","f Immer weniger Menschen besuchen Bibliotheken","g Restaurants verkaufen übrig gebliebenes Essen per App","h Neue App hilft beim gesunden Kochen","i Im Ruhestand noch einmal an die Uni","j Universitäten streichen Angebote für Senioren"],opts:"abcdefghij".split(""),items:[
 ["Wer in Neuhausen ein Transportrad kauft, bekommt seit Januar bis zu 800 Euro von der Stadt zurück. Eigentlich sollte das Geld für das ganze Jahr reichen. Doch schon nach sechs Wochen waren so viele Anträge eingegangen, dass der Topf leer war. Der Stadtrat berät nun darüber, weitere Mittel bereitzustellen. Viele Familien nutzen die Räder vor allem für den Weg zur Kita und zum Einkaufen.",null,"a","Гроші скінчилися, бо охочих було більше, ніж планували. Не b: програму хочуть продовжити."],
 ["An der Gesamtschule West klingelt es seit diesem Schuljahr erst um neun Uhr. Anfangs waren manche Eltern skeptisch, weil der Nachmittagsunterricht nun länger dauert. Inzwischen berichten die Lehrkräfte jedoch von wacheren Klassen und weniger Verspätungen. Auch die Schülerinnen und Schüler selbst sagen, dass sie sich in den ersten Stunden besser konzentrieren können als früher.",null,"c","«wachere Klassen» = ausgeruhter. Батьки згадані, але коротшого дня не вимагають."],
 ["Bohrmaschine, Nähmaschine oder Gitarre: Wer in der Stadtbücherei Lindental einen Ausweis besitzt, kann dort seit Kurzem auch Gegenstände ausleihen, die man nur selten braucht. Die Leiterin ist mit dem Start sehr zufrieden. Besonders jüngere Leute, die lange nicht mehr gekommen waren, entdecken das Haus gerade neu. Nebenbei nehmen viele dann doch einen Roman mit nach Hause.",null,"e","Видають речі, не лише книжки. f протилежне: люди повертаються."],
 ["Kurz vor Ladenschluss bleibt in vielen Küchen etwas übrig, was am nächsten Tag nicht mehr angeboten werden darf. Über ein Programm auf dem Smartphone können Gäste solche Portionen nun für wenig Geld reservieren und abends abholen. Was genau in der Tüte steckt, erfahren sie erst zu Hause. Die Wirte verdienen daran kaum, freuen sich aber, dass weniger im Müll landet.",null,"g","Залишки їжі через застосунок. У h теж є App, але про готування тексту немає."],
 ["Endlich Zeit für Geschichte, Philosophie oder Kunst: Immer mehr Menschen über 65 sitzen in Vorlesungen neben Studierenden, die ihre Enkel sein könnten. Einen Abschluss streben die wenigsten an. Ihnen geht es darum, geistig fit zu bleiben und mit Jüngeren ins Gespräch zu kommen. Einige Hochschulen haben ihr Programm für diese Gruppe deshalb bereits erweitert.",null,"i","Університети розширюють пропозицію, тому j хибне."]]},
 {id:"l2",title:"Teil 2: детальне читання",min:15,pts:5,first:6,head:"Morgen fange ich wirklich an",text:`Die Steuererklärung liegt seit Wochen auf dem Schreibtisch, stattdessen wird die Küche geputzt: Fast jeder kennt das Gefühl, eine wichtige Aufgabe immer wieder zu verschieben. Wer das tut, gilt schnell als faul. Doch dieses Urteil greift zu kurz. Faule Menschen tun nichts und fühlen sich dabei wohl. Wer aufschiebt, ist dagegen oft sehr beschäftigt, nur eben mit den falschen Dingen, und hat dabei ein schlechtes Gewissen.

Häufig steckt hinter dem Aufschieben nicht mangelnde Zeitplanung, sondern ein unangenehmes Gefühl. Eine Aufgabe erscheint langweilig, zu groß, oder man fürchtet, an ihr zu scheitern. Indem man ihr ausweicht, verschwindet dieses Gefühl für den Moment. Genau diese kurze Erleichterung macht es so schwer, die Gewohnheit abzulegen. Besonders betroffen sind Menschen, die alles perfekt machen wollen: Sie beginnen lieber gar nicht, als ein mittelmäßiges Ergebnis abzuliefern.

Auch das Umfeld spielt eine Rolle. Wer wie viele Studierende oder Selbstständige kaum feste Termine hat, verschiebt Aufgaben leichter als jemand, dessen Tag klar strukturiert ist. Das Smartphone verstärkt das Problem zwar, ist aber nicht dessen Ursache; aufgeschoben wurde schließlich schon lange vor seiner Erfindung.

Was hilft? Gute Vorsätze allein bewirken wenig. Erfolgversprechender ist es, die Aufgabe in so kleine Schritte zu zerlegen, dass der erste fast lächerlich einfach wirkt: den Ordner öffnen, eine Überschrift schreiben. Ist der Anfang gemacht, fällt das Weitermachen meist leichter. Und wer doch wieder einmal scheitert, sollte nicht zu streng mit sich sein. Wer sich ständig Vorwürfe macht, verbindet die Aufgabe mit noch mehr schlechten Gefühlen und schiebt sie beim nächsten Mal erst recht auf.`,items:[
 ["Menschen, die Aufgaben aufschieben,",["sind in Wirklichkeit einfach faul.","erledigen oft andere Dinge und fühlen sich dabei schlecht.","genießen die freie Zeit ohne Sorgen."],1,"«oft sehr beschäftigt … schlechtes Gewissen»."],
 ["Das Aufschieben wird zur Gewohnheit, weil",["es kurzfristig für Erleichterung sorgt.","man seine Zeit nicht planen kann.","die meisten Aufgaben zu langweilig sind."],0,"«Genau diese kurze Erleichterung …». b прямо заперечено."],
 ["Perfektionisten",["liefern immer sehr gute Ergebnisse ab.","schieben seltener auf als andere.","fangen aus Angst vor einem mäßigen Ergebnis oft nicht an."],2,"«beginnen lieber gar nicht, als …»."],
 ["Das Smartphone",["ist der Hauptgrund für das Aufschieben.","macht ein bereits vorhandenes Problem größer.","hat auf das Aufschieben keinen Einfluss."],1,"«verstärkt das Problem zwar, ist aber nicht dessen Ursache»."],
 ["Im Text wird empfohlen,",["mit einem sehr kleinen Schritt zu beginnen.","strenger mit sich selbst zu sein.","sich für jedes Jahr gute Vorsätze zu machen."],0,"«in so kleine Schritte zu zerlegen …»."]]},
 {id:"l3",title:"Teil 3: ситуації та оголошення",min:12,pts:2.5,first:11,list:["a Spanisch für Anfänger! Abendkurse dienstags und donnerstags ab 19 Uhr, Einstieg ohne Vorkenntnisse.","b Sprachtandem-Börse: Wir bringen Muttersprachler und Fortgeschrittene zusammen. Treffen jeden Samstag, Teilnahme gratis.","c Offene Radwerkstatt: Hier schrauben Sie selbst! Werkzeug und Tipps gibt es gegen eine kleine Spende.","d Mit dem Rad ins Grüne: geführte Touren am Wochenende für Familien mit Kindern ab 8 Jahren.","e Vegetarisch kochen lernen: Wochenendkurs für Einsteiger, Zutaten im Preis enthalten.","f Buffets für Firmenfeste und Jubiläen: Wir liefern warm und kalt, ab 20 Personen.","g Mathe-Nachhilfe für die Klassen 5 bis 10, online und flexibel, erste Stunde kostenlos.","h Umzug geplant? Starke Helfer, auch kurzfristig und sonntags.","i Sozialkaufhaus sucht gut erhaltene Möbel. Wir holen kostenlos bei Ihnen ab.","j Urlaub ohne Hund? Liebevolle Betreuung in unserer Hundepension mit großem Garten.","k Überzeugend im Bewerbungsgespräch: Einzelcoaching mit Videoanalyse, Termine auch kurzfristig.","l Bewegte Pause: Unsere Trainer kommen in Ihren Betrieb und bieten Yoga und Rückentraining an."],opts:"abcdefghijklx".split(""),items:[
 ["Eine Kollegin plant eine Abschiedsfeier in der Firma und sucht Essen für 40 Gäste.",null,"f","Buffet ab 20 Personen."],
 ["Ein Freund möchte seinen alten Schrank verschenken, hat aber kein Auto.",null,"i","Безкоштовно забирають."],
 ["Sie möchten nach der Arbeit mit Spanisch beginnen.",null,"a","Без попередніх знань, увечері."],
 ["Ihre Nachbarin hat nächste Woche ein Vorstellungsgespräch und möchte dafür üben.",null,"k","Vorstellungsgespräch = Bewerbungsgespräch."],
 ["Ihr Bruder sucht für den Urlaub jemanden, der sich um seine Katze kümmert.",null,"x","j бере лише собак. Типова пастка."],
 ["Sie möchten Ihr kaputtes Fahrrad günstig selbst in Ordnung bringen.",null,"c","d теж про велосипед, але це екскурсії."],
 ["Ein Bekannter spricht schon gut Spanisch und möchte es kostenlos üben.",null,"b","a тільки для початківців."],
 ["Die Tochter einer Freundin ist 13 und braucht Hilfe in Englisch.",null,"x","g пропонує лише математику."],
 ["Ihr Chef möchte, dass sich die Mitarbeitenden während des Arbeitstages mehr bewegen.",null,"l","Тренери приходять на підприємство."],
 ["Eine Familie mit Kindern (9 und 11) sucht einen Ausflug für Samstag.",null,"d","Wochenende, Kinder ab 8."]]}
];

const RF = ["richtig","falsch"];
const HOEREN = [
 {id:"h1",title:"Teil 1: новини",pts:5,first:41,note:"Шість новин, п’ять тверджень: до однієї новини твердження немає.",audio:[
 "Guten Abend, hier sind die Nachrichten. Bahnreisende zwischen Kassel und Göttingen brauchen am Wochenende Geduld. Wegen Bauarbeiten fallen von Freitagabend bis Montagfrüh die meisten Regionalzüge aus. Die Fernzüge verkehren zwar, sie werden aber umgeleitet und sind rund vierzig Minuten länger unterwegs.",
 "Das Handwerk klagt weiter über fehlenden Nachwuchs. Obwohl die Betriebe ihre Löhne für Auszubildende erhöht haben, blieben auch in diesem Jahr Tausende Lehrstellen unbesetzt. Besonders schwer haben es Bäckereien und Elektrobetriebe. Die Kammern wollen nun verstärkt an Schulen werben.",
 "Das Stadtmuseum bleibt an jedem ersten Sonntag im Monat kostenlos. Ursprünglich sollte das Angebot zum Jahresende auslaufen. Weil aber deutlich mehr Familien kamen als zuvor, hat der Kulturausschuss es nun um zwei Jahre verlängert.",
 "Sport: Die Volleyballerinnen aus Münster haben das Halbfinale erreicht. Sie gewannen am Nachmittag in einem spannenden Spiel mit drei zu zwei Sätzen gegen Dresden.",
 "In Freiburg sollen bis zum Frühjahr tausend neue Bäume gepflanzt werden. Sie sollen im Sommer Schatten spenden und die Innenstadt kühlen. Die Stadt zahlt dafür nur ein Drittel der Kosten. Der Rest stammt von Bürgerinnen und Bürgern, die für das Projekt gespendet haben.",
 "Und nun das Wetter für morgen: Im Norden ist es freundlich bei Temperaturen bis neunzehn Grad. Im Süden dagegen regnet es den ganzen Tag, und es wird kaum wärmer als elf Grad."],items:[
 ["Am Wochenende fahren zwischen Kassel und Göttingen keine Fernzüge.",RF,1,"«Die Fernzüge verkehren zwar», лише довше."],
 ["Im Handwerk finden viele Betriebe nicht genug Auszubildende.",RF,0,"«Tausende Lehrstellen unbesetzt»."],
 ["Der kostenlose Museumssonntag wird abgeschafft.",RF,1,"Його продовжили на два роки."],
 ["Die neuen Bäume in Freiburg werden größtenteils durch Spenden bezahlt.",RF,0,"Місто платить лише третину."],
 ["Morgen ist es im Süden wärmer als im Norden.",RF,1,"Північ 19 градусів, південь 11."]]},
 {id:"h2",title:"Teil 2: інтерв’ю",pts:2.5,first:46,note:"Розмова з Frau Lindner, яка змінила професію. Твердження йдуть у порядку тексту.",audio:[
 "Heute bei uns im Studio: Karin Lindner. Frau Lindner, Sie haben Ihren Schreibtisch gegen eine Backstube getauscht. Was haben Sie vorher gemacht?",
 "Ich war Kundenberaterin bei einer Bank, und zwar ganze zwölf Jahre lang. Das war ein sicherer Beruf, und verdient habe ich dort wirklich nicht schlecht.",
 "Warum haben Sie dann gekündigt?",
 "Mir hat irgendwann das Gefühl gefehlt, abends etwas geschafft zu haben. In der Bank sieht man nur Zahlen. Ein Brot dagegen kann man anfassen und riechen. Gebacken habe ich schon als Kind gern.",
 "Und wie hat Ihre Familie reagiert?",
 "Na ja, mein Mann war am Anfang ziemlich besorgt, wegen des Geldes natürlich. Es hat einige Monate gedauert, bis er die Idee gut fand. Heute ist er mein bester Kunde.",
 "Mussten Sie noch einmal eine komplette Ausbildung machen?",
 "Eine Ausbildung ja, aber nicht die vollen drei Jahre. Wegen meiner Berufserfahrung durfte ich sie auf zwei Jahre verkürzen. In der Berufsschule saß ich dann mit achtunddreißig zwischen lauter Jugendlichen. Selbst unser Lehrer war jünger als ich!",
 "Bäcker stehen mitten in der Nacht auf. Ist das nicht furchtbar?",
 "Das denken alle. Die ersten Wochen waren tatsächlich hart. Aber inzwischen liebe ich die Ruhe um drei Uhr morgens, und dafür habe ich nachmittags frei.",
 "Seit zwei Jahren haben Sie Ihren eigenen Laden. Wie haben Sie das bezahlt?",
 "Ungefähr die Hälfte hatte ich gespart. Für den Rest habe ich einen Kredit aufgenommen, übrigens bei meiner alten Bank.",
 "Viele Bäckereien öffnen auch am Sonntag. Sie auch?",
 "Nein, der Sonntag gehört meiner Familie. Das habe ich von Anfang an so gemacht, auch wenn mir dadurch Einnahmen entgehen.",
 "Das Geschäft läuft gut. Planen Sie schon eine zweite Filiale?",
 "Danach werde ich oft gefragt. Aber dann würde ich wieder nur im Büro sitzen und organisieren. Nein, ein Laden reicht mir völlig.",
 "Was raten Sie Menschen, die auch den Beruf wechseln möchten?",
 "Nicht sofort kündigen! Machen Sie zuerst ein Praktikum, am besten im Urlaub. Ich habe selbst zwei Wochen in einer Backstube mitgearbeitet. Erst danach war ich mir sicher."],items:[
 ["Frau Lindner hat zwölf Jahre in einer Bank gearbeitet.",RF,0,"«ganze zwölf Jahre lang»."],
 ["Sie hat die Bank verlassen, weil sie zu wenig verdiente.",RF,1,"«verdient habe ich dort wirklich nicht schlecht»."],
 ["Ihr Mann war von der Idee sofort begeistert.",RF,1,"Спершу він був стурбований."],
 ["Sie hat die Ausbildung schneller als üblich abgeschlossen.",RF,0,"Два роки замість трьох."],
 ["Ihr Berufsschullehrer war älter als sie.",RF,1,"«Selbst unser Lehrer war jünger als ich»."],
 ["Das frühe Aufstehen findet sie heute nicht mehr schlimm.",RF,0,"«inzwischen liebe ich die Ruhe»."],
 ["Den Laden hat sie nur mit eigenem Geld finanziert.",RF,1,"Половину взяла в кредит."],
 ["Ihre Bäckerei ist sonntags geschlossen.",RF,0,"«der Sonntag gehört meiner Familie»."],
 ["Sie möchte bald ein zweites Geschäft eröffnen.",RF,1,"«ein Laden reicht mir völlig»."],
 ["Sie empfiehlt, einen neuen Beruf erst auszuprobieren.",RF,0,"«Machen Sie zuerst ein Praktikum»."]]},
 {id:"h3",title:"Teil 3: оголошення",pts:5,first:56,note:"П’ять коротких повідомлень, по одному твердженню до кожного.",audio:[
 "Guten Tag, hier ist die Praxis Doktor Weiß. Wir sind bis einschließlich vierzehnten Juni im Urlaub. In dringenden Fällen wenden Sie sich bitte an unsere Vertretung, die Praxis Doktor Kern in der Gartenstraße.",
 "Achtung am Gleis sieben! Der ICE nach Hamburg, planmäßige Abfahrt vierzehn Uhr zehn, fährt heute abweichend von Gleis zwölf. Die Abfahrt verzögert sich um etwa zehn Minuten.",
 "Guten Tag, Herr Novak, Autohaus Berger hier. Gute Nachrichten: Ihr Wagen ist doch schon heute fertig geworden und nicht erst morgen. Sie können ihn bis achtzehn Uhr bei uns abholen.",
 "Liebe Kundinnen und Kunden, nur heute erhalten Sie zwanzig Prozent Rabatt auf alle Winterjacken. Zeigen Sie dafür an der Kasse einfach Ihre Kundenkarte vor. Sie haben noch keine? Dann sprechen Sie unser Personal an.",
 "Hier ist das Theater am Markt. Wegen einer Erkrankung muss die heutige Vorstellung leider ausfallen. Ihre Karten behalten ihre Gültigkeit für den Ersatztermin am zweiundzwanzigsten. Alternativ erstatten wir Ihnen den Preis."],items:[
 ["Während des Urlaubs hilft in dringenden Fällen eine andere Praxis.",RF,0,"«unsere Vertretung»."],
 ["Der Zug nach Hamburg fährt heute von Gleis sieben ab.",RF,1,"Сьогодні з колії 12."],
 ["Herr Novak kann sein Auto heute abholen.",RF,0,"«doch schon heute fertig»."],
 ["Den Rabatt bekommt man nur mit Kundenkarte.",RF,0,"Картку треба показати на касі."],
 ["Karten für die heutige Vorstellung kann man nicht mehr benutzen.",RF,1,"Вони дійсні на новий термін."]]}
];

const WORDS = `sich beschweren über + Akk.|скаржитися на
sich wenden an + Akk.|звертатися до
verzichten auf + Akk.|відмовлятися від
sich kümmern um + Akk.|дбати про
beitragen zu + Dat.|сприяти
sich gewöhnen an + Akk.|звикати до
abhängen von + Dat.|залежати від
teilnehmen an + Dat.|брати участь у
sich bewerben um + Akk.|подаватися на (посаду)
rechnen mit + Dat.|розраховувати на, очікувати
sich entscheiden für + Akk.|вирішити на користь
bestehen auf + Dat.|наполягати на
verfügen über + Akk.|мати у розпорядженні
sich beziehen auf + Akk.|посилатися на
hinweisen auf + Akk.|вказувати на
führen zu + Dat.|призводити до
eine Entscheidung treffen|прийняти рішення
in Anspruch nehmen|скористатися (послугою)
zur Verfügung stehen|бути доступним
infrage kommen|підходити, бути можливим
Bescheid geben|повідомити
einen Antrag stellen|подати заяву
Rücksicht nehmen auf + Akk.|зважати на
eine Rolle spielen|відігравати роль
Maßnahmen ergreifen|вжити заходів
in Kauf nehmen|миритися з (мінусом)
der Mangel, die Mängel|недолік, дефект
die Entschädigung|компенсація
die Rückerstattung|повернення коштів
die Frist|строк, дедлайн
der Aufenthalt|перебування
die Unterkunft|житло, проживання
die Voraussetzung|передумова
die Anforderung|вимога
die Erfahrung, -en|досвід
die Auswirkung auf + Akk.|вплив на
der Vorteil / der Nachteil|перевага / недолік
das Angebot|пропозиція
der Vertrag|договір
die Vereinbarung|домовленість
die Kündigung|звільнення, розірвання
die Gebühr|збір, плата
die Umfrage|опитування
der Zusammenhang|зв’язок, контекст
erstatten|відшкодовувати
zusichern|гарантувати, обіцяти
entsprechen + Dat.|відповідати (чомусь)
beauftragen|доручити
vereinbaren|домовитися про
verlängern|продовжувати
vermeiden|уникати
behaupten|стверджувати
bezweifeln|сумніватися в
sich auswirken auf + Akk.|впливати на
zunehmen / abnehmen|зростати / зменшуватися
enttäuscht von + Dat.|розчарований
angemessen|відповідний, належний
zuverlässig|надійний
umgehend|негайно
ausführlich|детальний, докладно
vorübergehend|тимчасово
erheblich|значний
mangelhaft|неякісний
tatsächlich|насправді
allerdings|щоправда, однак
hingegen|натомість
folglich|отже
andernfalls|інакше
entgegen + Dat.|всупереч
hinsichtlich + Gen.|щодо
innerhalb + Gen.|протягом, у межах
aufgrund + Gen.|через, з огляду на`.split("\n").map(x => x.split("|"));
