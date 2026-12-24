(function () {
const SB = "https://egeltlddxzzoldhhckho.supabase.co";
const ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVnZWx0bGRkeHp6b2xkaGhja2hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NTAyNTgsImV4cCI6MjExMjEyNjI1OH0.OoqSJcqcclWCVMCIHfbmWVNCkfnp1ce8XnU_QE1cpdU";
const HC = [{"n":"Florencia","c":"FLR","q":"Florence","la":43.7731,"lo":11.256},{"n":"Bolonia","c":"BLQ","q":"Bologna","la":44.4949,"lo":11.3426},{"n":"Pisa","c":"PSA","q":"Pisa","la":43.7228,"lo":10.4017},{"n":"Bari","c":"BRI","q":"Bari","la":41.1171,"lo":16.8719},{"n":"Palermo","c":"PMO","q":"Palermo","la":38.1157,"lo":13.3615},{"n":"Catania","c":"CTA","q":"Catania","la":37.5079,"lo":15.083},{"n":"Cerdeña (Cagliari)","c":"CAG","q":"Cagliari","la":39.2238,"lo":9.1217},{"n":"Niza","c":"NCE","q":"Nice","la":43.7102,"lo":7.262},{"n":"Lyon","c":"LYS","q":"Lyon","la":45.764,"lo":4.8357},{"n":"Marsella","c":"MRS","q":"Marseille","la":43.2965,"lo":5.3698},{"n":"Burdeos","c":"BOD","q":"Bordeaux","la":44.8378,"lo":-0.5792},{"n":"Toulouse","c":"TLS","q":"Toulouse","la":43.6047,"lo":1.4442},{"n":"Hamburgo","c":"HAM","q":"Hamburg","la":53.5511,"lo":9.9937},{"n":"Fráncfort","c":"FRA","q":"Frankfurt","la":50.1109,"lo":8.6821},{"n":"Colonia","c":"CGN","q":"Cologne","la":50.9375,"lo":6.9603},{"n":"Düsseldorf","c":"DUS","q":"Dusseldorf","la":51.2277,"lo":6.7735},{"n":"Manchester","c":"MAN","q":"Manchester","la":53.4808,"lo":-2.2426},{"n":"Liverpool","c":"LPL","q":"Liverpool","la":53.4084,"lo":-2.9916},{"n":"Bristol","c":"BRS","q":"Bristol","la":51.4545,"lo":-2.5879},{"n":"Glasgow","c":"GLA","q":"Glasgow","la":55.8642,"lo":-4.2518},{"n":"Belfast","c":"BFS","q":"Belfast","la":54.5973,"lo":-5.9301},{"n":"Cracovia","c":"KRK","q":"Krakow","la":50.0647,"lo":19.945},{"n":"Gdansk","c":"GDN","q":"Gdansk","la":54.352,"lo":18.6466},{"n":"Bratislava","c":"BTS","q":"Bratislava","la":48.1486,"lo":17.1077},{"n":"Liubliana","c":"LJU","q":"Ljubljana","la":46.0569,"lo":14.5058},{"n":"Split","c":"SPU","q":"Split","la":43.5081,"lo":16.4402},{"n":"Dubrovnik","c":"DBV","q":"Dubrovnik","la":42.6507,"lo":18.0944},{"n":"Belgrado","c":"BEG","q":"Belgrade","la":44.7866,"lo":20.4489},{"n":"Sofía","c":"SOF","q":"Sofia","la":42.6977,"lo":23.3219},{"n":"Tirana","c":"TIA","q":"Tirana","la":41.3275,"lo":19.8187},{"n":"Tesalónica","c":"SKG","q":"Thessaloniki","la":40.6401,"lo":22.9444},{"n":"Santorini","c":"JTR","q":"Santorini","la":36.4167,"lo":25.432},{"n":"Mykonos","c":"JMK","q":"Mykonos","la":37.4467,"lo":25.3289},{"n":"Creta (Heraclión)","c":"HER","q":"Heraklion","la":35.3387,"lo":25.1442},{"n":"Chipre (Lárnaca)","c":"LCA","q":"Larnaca","la":34.9167,"lo":33.629},{"n":"Madeira","c":"FNC","q":"Funchal","la":32.6669,"lo":-16.9241},{"n":"Azores","c":"PDL","q":"Ponta Delgada","la":37.7412,"lo":-25.6756},{"n":"Faro","c":"FAO","q":"Faro","la":37.0194,"lo":-7.9304},{"n":"Bergen","c":"BGO","q":"Bergen","la":60.3913,"lo":5.3221},{"n":"Tromsø","c":"TOS","q":"Tromso","la":69.6492,"lo":18.9553},{"n":"Rovaniemi","c":"RVN","q":"Rovaniemi","la":66.5039,"lo":25.7294},{"n":"Tenerife","c":"TFS","q":"Tenerife","la":28.0916,"lo":-16.73},{"n":"Gran Canaria","c":"LPA","q":"Las Palmas de Gran Canaria","la":28.1235,"lo":-15.4363},{"n":"Lanzarote","c":"ACE","q":"Lanzarote","la":28.9637,"lo":-13.5477},{"n":"Fuerteventura","c":"FUE","q":"Fuerteventura","la":28.5004,"lo":-13.8627},{"n":"La Palma","c":"SPC","q":"La Palma Canary Islands","la":28.6835,"lo":-17.7642},{"n":"Ibiza","c":"IBZ","q":"Ibiza","la":38.9067,"lo":1.4206},{"n":"Menorca","c":"MAH","q":"Menorca","la":39.8885,"lo":4.2658},{"n":"Mallorca","c":"PMI","q":"Palma de Mallorca","la":39.5696,"lo":2.6502},{"n":"Santiago de Compostela","c":"SCQ","q":"Santiago de Compostela","la":42.8782,"lo":-8.5448},{"n":"Asturias","c":"OVD","q":"Oviedo","la":43.3614,"lo":-5.8593},{"n":"Santander","c":"SDR","q":"Santander","la":43.4623,"lo":-3.81},{"n":"Granada","c":"GRX","q":"Granada","la":37.1773,"lo":-3.5986},{"n":"Jerez","c":"XRY","q":"Jerez de la Frontera","la":36.685,"lo":-6.1261},{"n":"Osaka","c":"KIX","q":"Osaka","la":34.6937,"lo":135.5023},{"n":"Seúl","c":"ICN","q":"Seoul","la":37.5665,"lo":126.978},{"n":"Pekín","c":"PEK","q":"Beijing","la":39.9042,"lo":116.4074},{"n":"Shanghái","c":"PVG","q":"Shanghai","la":31.2304,"lo":121.4737},{"n":"Hong Kong","c":"HKG","q":"Hong Kong","la":22.2808,"lo":114.1588},{"n":"Taipéi","c":"TPE","q":"Taipei","la":25.033,"lo":121.5654},{"n":"Singapur","c":"SIN","q":"Singapore","la":1.2903,"lo":103.852},{"n":"Phuket","c":"HKT","q":"Phuket","la":7.8804,"lo":98.3923},{"n":"Chiang Mai","c":"CNX","q":"Chiang Mai","la":18.7883,"lo":98.9853},{"n":"Bali","c":"DPS","q":"Bali Kuta","la":-8.718,"lo":115.1686},{"n":"Kuala Lumpur","c":"KUL","q":"Kuala Lumpur","la":3.1478,"lo":101.6953},{"n":"Hanói","c":"HAN","q":"Hanoi","la":21.0285,"lo":105.8542},{"n":"Ho Chi Minh","c":"SGN","q":"Ho Chi Minh City","la":10.7769,"lo":106.7009},{"n":"Manila","c":"MNL","q":"Manila","la":14.5995,"lo":120.9842},{"n":"Delhi","c":"DEL","q":"New Delhi","la":28.6139,"lo":77.209},{"n":"Bombay","c":"BOM","q":"Mumbai","la":19.076,"lo":72.8777},{"n":"Katmandú","c":"KTM","q":"Kathmandu","la":27.7172,"lo":85.324},{"n":"Sri Lanka (Colombo)","c":"CMB","q":"Colombo","la":6.9271,"lo":79.8612},{"n":"Maldivas","c":"MLE","q":"Male","la":4.1755,"lo":73.5093},{"n":"Abu Dabi","c":"AUH","q":"Abu Dhabi","la":24.4539,"lo":54.3773},{"n":"Doha","c":"DOH","q":"Doha","la":25.2854,"lo":51.531},{"n":"Tel Aviv","c":"TLV","q":"Tel Aviv","la":32.0853,"lo":34.7818},{"n":"Amán","c":"AMM","q":"Amman","la":31.9539,"lo":35.9106},{"n":"Boston","c":"BOS","q":"Boston","la":42.3601,"lo":-71.0589},{"n":"Washington","c":"IAD","q":"Washington DC","la":38.9072,"lo":-77.0369},{"n":"Chicago","c":"ORD","q":"Chicago","la":41.8781,"lo":-87.6298},{"n":"Orlando","c":"MCO","q":"Orlando","la":28.5383,"lo":-81.3792},{"n":"Los Ángeles","c":"LAX","q":"Los Angeles","la":34.0522,"lo":-118.2437},{"n":"San Francisco","c":"SFO","q":"San Francisco","la":37.7749,"lo":-122.4194},{"n":"Las Vegas","c":"LAS","q":"Las Vegas","la":36.1147,"lo":-115.1728},{"n":"Toronto","c":"YYZ","q":"Toronto","la":43.6532,"lo":-79.3832},{"n":"Montreal","c":"YUL","q":"Montreal","la":45.5019,"lo":-73.5674},{"n":"Punta Cana","c":"PUJ","q":"Punta Cana","la":18.5601,"lo":-68.3725},{"n":"La Habana","c":"HAV","q":"Havana","la":23.1136,"lo":-82.3666},{"n":"San José (Costa Rica)","c":"SJO","q":"San Jose Costa Rica","la":9.9281,"lo":-84.0907},{"n":"Bogotá","c":"BOG","q":"Bogota","la":4.711,"lo":-74.0721},{"n":"Medellín","c":"MDE","q":"Medellin","la":6.2442,"lo":-75.5812},{"n":"Cartagena de Indias","c":"CTG","q":"Cartagena Colombia","la":10.391,"lo":-75.4794},{"n":"Lima","c":"LIM","q":"Lima","la":-12.0464,"lo":-77.0428},{"n":"Cusco","c":"CUZ","q":"Cusco","la":-13.532,"lo":-71.9675},{"n":"Quito","c":"UIO","q":"Quito","la":-0.1807,"lo":-78.4678},{"n":"Santiago de Chile","c":"SCL","q":"Santiago Chile","la":-33.4489,"lo":-70.6693},{"n":"Montevideo","c":"MVD","q":"Montevideo","la":-34.9011,"lo":-56.1645},{"n":"Río de Janeiro","c":"GIG","q":"Rio de Janeiro","la":-22.9068,"lo":-43.1729},{"n":"São Paulo","c":"GRU","q":"Sao Paulo","la":-23.5505,"lo":-46.6333},{"n":"Fez","c":"FEZ","q":"Fes","la":34.0181,"lo":-5.0078},{"n":"Tánger","c":"TNG","q":"Tangier","la":35.7595,"lo":-5.834},{"n":"Casablanca","c":"CMN","q":"Casablanca","la":33.5731,"lo":-7.5898},{"n":"Agadir","c":"AGA","q":"Agadir","la":30.4278,"lo":-9.5981},{"n":"El Cairo","c":"CAI","q":"Cairo","la":30.0444,"lo":31.2357},{"n":"Túnez","c":"TUN","q":"Tunis","la":36.8065,"lo":10.1815},{"n":"Dakar","c":"DSS","q":"Dakar","la":14.7167,"lo":-17.4677},{"n":"Cabo Verde (Sal)","c":"SID","q":"Santa Maria Sal Cape Verde","la":16.6,"lo":-22.9},{"n":"Nairobi","c":"NBO","q":"Nairobi","la":-1.2921,"lo":36.8219},{"n":"Zanzíbar","c":"ZNZ","q":"Zanzibar","la":-6.1659,"lo":39.2026},{"n":"Ciudad del Cabo","c":"CPT","q":"Cape Town","la":-33.9249,"lo":18.4241},{"n":"Johannesburgo","c":"JNB","q":"Johannesburg","la":-26.2041,"lo":28.0473},{"n":"Isla Mauricio","c":"MRU","q":"Mauritius Grand Baie","la":-20.0125,"lo":57.58},{"n":"Sídney","c":"SYD","q":"Sydney","la":-33.8688,"lo":151.2093},{"n":"Melbourne","c":"MEL","q":"Melbourne","la":-37.8136,"lo":144.9631},{"n":"Brisbane","c":"BNE","q":"Brisbane","la":-27.4698,"lo":153.0251},{"n":"Perth","c":"PER","q":"Perth","la":-31.9505,"lo":115.8605},{"n":"Auckland","c":"AKL","q":"Auckland","la":-36.8485,"lo":174.7633},{"n":"Queenstown","c":"ZQN","q":"Queenstown New Zealand","la":-45.0312,"lo":168.6626},{"n":"Fiyi","c":"NAN","q":"Nadi","la":-17.7765,"lo":177.4356},{"n":"Tahití","c":"PPT","q":"Papeete","la":-17.5516,"lo":-149.5585},{"n":"Ámsterdam","c":"AMS","q":"Amsterdam"},{"n":"Atenas","c":"ATH","q":"Athens"},{"n":"Berlín","c":"BER","q":"Berlin"},{"n":"Bruselas","c":"BRU","q":"Brussels"},{"n":"Bucarest","c":"OTP","q":"Bucharest"},{"n":"Budapest","c":"BUD","q":"Budapest"},{"n":"Copenhague","c":"CPH","q":"Copenhagen"},{"n":"Dublín","c":"DUB","q":"Dublin"},{"n":"Edimburgo","c":"EDI","q":"Edinburgh"},{"n":"Estambul","c":"IST","q":"Istanbul"},{"n":"Estocolmo","c":"STO","q":"Stockholm"},{"n":"Ginebra","c":"GVA","q":"Geneva"},{"n":"Helsinki","c":"HEL","q":"Helsinki"},{"n":"Lisboa","c":"LIS","q":"Lisbon"},{"n":"Londres","c":"LON","q":"London"},{"n":"Luxemburgo","c":"LUX","q":"Luxembourg"},{"n":"Malta","c":"MLA","q":"Valletta"},{"n":"Milán","c":"MIL","q":"Milan"},{"n":"Múnich","c":"MUC","q":"Munich"},{"n":"Nápoles","c":"NAP","q":"Naples"},{"n":"Oporto","c":"OPO","q":"Porto"},{"n":"Oslo","c":"OSL","q":"Oslo"},{"n":"París","c":"PAR","q":"Paris"},{"n":"Praga","c":"PRG","q":"Prague"},{"n":"Reikiavik","c":"KEF","q":"Reykjavik"},{"n":"Riga","c":"RIX","q":"Riga"},{"n":"Roma","c":"ROM","q":"Rome"},{"n":"Tallin","c":"TLL","q":"Tallinn"},{"n":"Varsovia","c":"WAW","q":"Warsaw"},{"n":"Venecia","c":"VCE","q":"Venice"},{"n":"Viena","c":"VIE","q":"Vienna"},{"n":"Vilna","c":"VNO","q":"Vilnius"},{"n":"Zagreb","c":"ZAG","q":"Zagreb"},{"n":"Zúrich","c":"ZRH","q":"Zurich"},{"n":"Tokio","c":"HND","q":"Tokyo"},{"n":"Bangkok","c":"BKK","q":"Bangkok"},{"n":"Dubái","c":"DXB","q":"Dubai"},{"n":"Nueva York","c":"NYC","q":"New York"},{"n":"Miami","c":"MIA","q":"Miami"},{"n":"Cancún","c":"CUN","q":"Cancun"},{"n":"Ciudad de México","c":"MEX","q":"Mexico City"},{"n":"Buenos Aires","c":"EZE","q":"Buenos Aires"},{"n":"Marrakech","c":"RAK","q":"Marrakech"}];
const I = window.FFI18N || { lang: "es", loc: "es-ES", t: (s, v) => String(s).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? ""), city: (n) => n };
const EXTRA = {
"Habitaciones": ["Rooms", "Chambres", "Zimmer", "Quartos"],
"1 habitación": ["1 room", "1 chambre", "1 Zimmer", "1 quarto"],
"{n} habitaciones": ["{n} rooms", "{n} chambres", "{n} Zimmer", "{n} quartos"],
"{p} / habitación y noche": ["{p} / room per night", "{p} / chambre et nuit", "{p} / Zimmer und Nacht", "{p} / quarto e noite"],
"Precios para las {n} habitaciones juntas": ["Prices for all {n} rooms together", "Prix pour les {n} chambres ensemble", "Preise für alle {n} Zimmer zusammen", "Preços para os {n} quartos juntos"],
"Precio más bajo": ["Lowest price", "Prix le plus bas", "Niedrigster Preis", "Preço mais baixo"],
"Mejor nota": ["Best rating", "Meilleure note", "Beste Bewertung", "Melhor nota"],
"Más céntrico": ["Most central", "Le plus central", "Am zentralsten", "Mais central"],
"Cuadrícula": ["Grid", "Grille", "Raster", "Grelha"],
"Lista": ["List", "Liste", "Liste", "Lista"],
"Vista": ["View", "Affichage", "Ansicht", "Vista"],
"Mostrando {a} de {b} hoteles": ["Showing {a} of {b} hotels", "{a} hôtels affichés sur {b}", "{a} von {b} Hotels angezeigt", "A mostrar {a} de {b} hotéis"],
"Ver {n} hoteles más": ["Show {n} more hotels", "Voir {n} hôtels de plus", "{n} weitere Hotels anzeigen", "Ver mais {n} hotéis"],
"{n} hoteles en {c} · elige uno y el presupuesto se actualiza": ["{n} hotels in {c} · pick one and the budget updates", "{n} hôtels à {c} · choisissez-en un et le budget se met à jour", "{n} Hotels in {c} · wähle eines und das Budget passt sich an", "{n} hotéis em {c} · escolha um e o orçamento atualiza-se"],
"Más barato": ["Cheapest", "Moins cher", "Günstigste", "Mais barato"],
"Ver más hoteles de {c} ({n})": ["See more hotels in {c} ({n})", "Voir plus d’hôtels à {c} ({n})", "Mehr Hotels in {c} ansehen ({n})", "Ver mais hotéis em {c} ({n})"],
"Ver menos": ["Show less", "Voir moins", "Weniger anzeigen", "Ver menos"],
"Al continuar aceptas los <a href=\"terminos.html\">Términos de uso</a> y la <a href=\"privacidad.html\">Política de privacidad</a>.": ["By continuing you accept the <a href=\"terminos.html\">Terms of use</a> and the <a href=\"privacidad.html\">Privacy policy</a>.", "En continuant, vous acceptez les <a href=\"terminos.html\">Conditions d’utilisation</a> et la <a href=\"privacidad.html\">Politique de confidentialité</a>.", "Mit dem Fortfahren akzeptierst du die <a href=\"terminos.html\">Nutzungsbedingungen</a> und die <a href=\"privacidad.html\">Datenschutzerklärung</a>.", "Ao continuar, aceita os <a href=\"terminos.html\">Termos de utilização</a> e a <a href=\"privacidad.html\">Política de privacidade</a>."],
"Ver planes": ["See plans", "Voir les forfaits", "Tarife ansehen", "Ver planos"],
"✓ Elegido": ["✓ Chosen", "✓ Choisi", "✓ Gewählt", "✓ Escolhido"],
"RESERVAR": ["BOOK", "RÉSERVER", "BUCHEN", "RESERVAR"],
"Guardar presupuesto": ["Save budget", "Enregistrer le budget", "Budget speichern", "Guardar orçamento"],
"Presupuesto guardado": ["Budget saved", "Budget enregistré", "Budget gespeichert", "Orçamento guardado"],
"Lo verás en el Historial de la app, en Hoteles.": ["You'll find it in the app's History, under Hotels.", "Vous le trouverez dans l’Historique de l’app, rubrique Hôtels.", "Du findest es im Verlauf der App unter Hotels.", "Vai encontrá-lo no Histórico da app, em Hotéis."],
"Inicia sesión para guardar el presupuesto.": ["Sign in to save the budget.", "Connectez-vous pour enregistrer le budget.", "Melde dich an, um das Budget zu speichern.", "Inicie sessão para guardar o orçamento."],
"Reserva tus hoteles en {n} pasos": ["Book your hotels in {n} steps", "Réservez vos hôtels en {n} étapes", "Buche deine Hotels in {n} Schritten", "Reserve os seus hotéis em {n} passos"],
"FlyingFree es un comparador: buscamos y comparamos los hoteles por ti, pero no vendemos las habitaciones. Cada hotel se reserva y se paga por separado en nuestro portal de reservas, con tus fechas ya puestas.": ["FlyingFree is a comparison tool: we search and compare hotels for you, but we don't sell the rooms. Each hotel is booked and paid separately on our booking portal, with your dates already filled in.", "FlyingFree est un comparateur : nous cherchons et comparons les hôtels pour vous, mais nous ne vendons pas les chambres. Chaque hôtel se réserve et se paie séparément sur notre portail de réservation, avec vos dates déjà indiquées.", "FlyingFree ist ein Vergleichsportal: Wir suchen und vergleichen Hotels für dich, verkaufen aber keine Zimmer. Jedes Hotel wird separat in unserem Buchungsportal gebucht und bezahlt – deine Daten sind schon eingetragen.", "A FlyingFree é um comparador: pesquisamos e comparamos os hotéis por si, mas não vendemos os quartos. Cada hotel é reservado e pago em separado no nosso portal de reservas, com as suas datas já preenchidas."],
"Comprobamos que queda habitación": ["We check rooms are still available", "Nous vérifions qu’il reste des chambres", "Wir prüfen, ob noch Zimmer frei sind", "Verificamos que há quartos disponíveis"],
"Reservas cada hotel en el portal": ["You book each hotel on the portal", "Vous réservez chaque hôtel sur le portail", "Du buchst jedes Hotel im Portal", "Reserva cada hotel no portal"],
"El hotel te confirma por email": ["The hotel confirms by email", "L’hôtel vous confirme par e-mail", "Das Hotel bestätigt per E-Mail", "O hotel confirma por email"],
"Comprobando habitaciones…": ["Checking rooms…", "Vérification des chambres…", "Zimmer werden geprüft…", "A verificar quartos…"],
"Quedan habitaciones": ["Rooms available", "Chambres disponibles", "Zimmer verfügbar", "Há quartos disponíveis"],
"Quedan habitaciones · el precio ha cambiado": ["Rooms available · the price has changed", "Chambres disponibles · le prix a changé", "Zimmer verfügbar · der Preis hat sich geändert", "Há quartos · o preço mudou"],
"Sin habitaciones": ["No rooms left", "Plus de chambres", "Keine Zimmer mehr", "Sem quartos"],
"No se pudo comprobar ahora": ["Couldn't check right now", "Impossible de vérifier pour le moment", "Gerade nicht prüfbar", "Não foi possível verificar agora"],
"Este hotel se ha quedado sin habitaciones para esas fechas. Vuelve atrás y elige otro en esta ciudad.": ["This hotel has no rooms left for those dates. Go back and choose another one in this city.", "Cet hôtel n’a plus de chambres pour ces dates. Revenez en arrière et choisissez-en un autre dans cette ville.", "Dieses Hotel hat für diese Daten keine Zimmer mehr. Geh zurück und wähle ein anderes in dieser Stadt.", "Este hotel ficou sem quartos para essas datas. Volte atrás e escolha outro nesta cidade."],
"Este hotel se ha quedado sin habitaciones para esas fechas. Elige otro.": ["This hotel has no rooms left for those dates. Choose another.", "Cet hôtel n’a plus de chambres pour ces dates. Choisissez-en un autre.", "Dieses Hotel hat für diese Daten keine Zimmer mehr. Wähle ein anderes.", "Este hotel ficou sem quartos para essas datas. Escolha outro."],
"Reservar en el portal": ["Book on the portal", "Réserver sur le portail", "Im Portal buchen", "Reservar no portal"],
"Ya lo he reservado": ["I've booked it", "Je l’ai réservé", "Ich habe es gebucht", "Já reservei"],
"Reservado": ["Booked", "Réservé", "Gebucht", "Reservado"],
"Marcar como pendiente": ["Mark as pending", "Marquer comme à faire", "Als offen markieren", "Marcar como pendente"],
"Ya has usado tus 3 búsquedas de hotel gratis. Hazte Premium para seguir buscando.": ["You've used your 3 free hotel searches. Go Premium to keep searching.", "Vous avez utilisé vos 3 recherches d’hôtel gratuites. Passez à Premium pour continuer.", "Du hast deine 3 kostenlosen Hotelsuchen verbraucht. Werde Premium, um weiterzusuchen.", "Já usou as suas 3 pesquisas de hotel grátis. Passe a Premium para continuar."],
"Crea una cuenta gratis para buscar hoteles.": ["Create a free account to search hotels.", "Créez un compte gratuit pour rechercher des hôtels.", "Erstelle ein kostenloses Konto, um Hotels zu suchen.", "Crie uma conta grátis para pesquisar hotéis."],
"Total hoteles": ["Hotels total", "Total hôtels", "Hotels gesamt", "Total hotéis"],
"Reservar": ["Book", "Réserver", "Buchen", "Reservar"],
};
const LCOL = ["en", "fr", "de", "pt"].indexOf(I.lang);
const T = (s, v) => (LCOL >= 0 && EXTRA[s] ? String(EXTRA[s][LCOL]).replace(/\{(\w+)\}/g, (_, k) => v?.[k] ?? "") : I.t(s, v));
function legalNote() {
const btn = document.getElementById("authBtn");
if (!btn || document.getElementById("authLegal")) return;
const p = document.createElement("p");
p.id = "authLegal"; p.className = "muted"; p.style.cssText = "margin:0;font-size:13px;line-height:1.5";
p.innerHTML = T("Al continuar aceptas los <a href=\"terminos.html\">Términos de uso</a> y la <a href=\"privacidad.html\">Política de privacidad</a>.");
btn.before(p);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", legalNote); else legalNote();
for (const c of HC) { c.es = c.n; c.n = I.city(c.n); }
const DEMO = /claude|claudeusercontent|localhost|^$/.test(location.hostname) || location.protocol === "file:";
const store = { get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const eur = (n) => new Intl.NumberFormat(I.loc, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Math.round(n));
const cityByCode = (code) => HC.find((c) => c.c === code) || HC.find((c) => c.c === ({ TYO: "HND", BUE: "EZE", NRT: "HND", AEP: "EZE", SAW: "IST" })[code]);
const cityByName = (name) => { const s = String(name).trim().toLowerCase(); return HC.find((c) => c.n.toLowerCase() === s || c.es.toLowerCase() === s); };
const day = (s) => new Date(s + "T00:00:00Z");
const addDays = (s, n) => new Date(day(s).getTime() + n * 864e5).toISOString().slice(0, 10);
const nightsBetween = (a, b) => Math.round((day(b) - day(a)) / 864e5);
const fmtDay = (s) => new Intl.DateTimeFormat(I.loc, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(day(s));
async function token() {
const s = store.get("ff.session"); if (!s) return null;
if (DEMO || Date.now() < s.exp - 60000) return s.access;
try {
const r = await fetch(`${SB}/auth/v1/token?grant_type=refresh_token`, { method: "POST", headers: { apikey: ANON, "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: s.refresh }) });
const j = await r.json(); if (!r.ok || !j.access_token) throw 0;
const ns = { ...s, access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (j.expires_in ?? 3600) * 1000 };
store.set("ff.session", ns); return ns.access;
} catch { return null; }
}
const signedIn = () => !!store.get("ff.session");
const DEMO_NAMES = ["Hotel cerca de la estación", "Hotel boutique en el centro histórico", "Hotel junto a la plaza mayor", "Apartahotel con cocina", "Hotel de diseño junto al río", "B&B familiar"];
function demoHotels(p) {
const n = nightsBetween(p.checkin, p.checkout); let seed = [...(p.city + p.checkin)].reduce((a, ch) => a + ch.charCodeAt(0), 0);
const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
const hotels = Array.from({ length: 30 }, (_, i) => { const pn = Math.round(55 + rnd() * 90); return { id: "demo" + i, name: DEMO_NAMES[i % DEMO_NAMES.length] + (i >= DEMO_NAMES.length ? " " + (Math.floor(i / DEMO_NAMES.length) + 1) : ""), pricePerNight: pn, total: pn * n, score: Math.round((6.8 + rnd() * 2.6) * 10) / 10, stars: 2 + (i % 3), km: Math.round((0.2 + rnd() * 4) * 10) / 10, photo: null, board: i % 4 === 1 ? "Desayuno incluido" : null, hotelType: [204, 206, 201, 213, 220][i % 5] }; });
hotels.sort((a, b) => a.total - b.total);
return { hotels, found: 400 + Math.round(rnd() * 300), nights: n, demo: true };
}
// Tipos de alojamiento (los mismos grupos que la función «hotels»): las búsquedas completas traen todos menos albergues y la página filtra
const TG = { hotels: [204, 205, 207, 208, 216, 218, 227, 231, 247, 276, 278], resorts: [206, 274], apartments: [201, 219, 229], villas: [213, 250], houses: [220, 221, 222, 223, 228, 230, 212], hostels: [203] };
window.FFTG = (id) => { for (const k in TG) if (TG[k].includes(+id)) return k; return "hotels"; };
window.FFTGK = [["hotels", "Hoteles"], ["resorts", "Resorts y todo incluido"], ["apartments", "Apartamentos"], ["villas", "Villas"], ["houses", "Casas y alojamientos rurales"], ["hostels", "Albergues"]];
window.FFTGL = { "Tipo de alojamiento": ["Property type", "Type d'hébergement", "Unterkunftsart", "Tipo de alojamento"], "Hoteles": ["Hotels", "Hôtels", "Hotels", "Hotéis"], "Resorts y todo incluido": ["Resorts and all-inclusive", "Resorts et tout compris", "Resorts und All-inclusive", "Resorts e tudo incluído"], "Apartamentos": ["Apartments", "Appartements", "Apartments", "Apartamentos"], "Villas": ["Villas", "Villas", "Villen", "Moradias"], "Casas y alojamientos rurales": ["Houses and country stays", "Maisons et gîtes", "Häuser und Landunterkünfte", "Casas e turismo rural"], "Albergues": ["Hostels", "Auberges", "Hostels", "Albergues"] };
async function search(p) {
if (p && p.all && !p.types) p = { ...p, types: ["hotels", "resorts", "apartments", "villas", "houses"] };
if (DEMO) { await new Promise((r) => setTimeout(r, 700)); return demoHotels(p); }
const t = await token();
if (!t) { const e = new Error(T("Inicia sesión para ver los hoteles.")); e.code = "login"; throw e; }
const r = await fetch(`${SB}/functions/v1/web-hotels`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify(p) });
const j = await r.json().catch(() => ({ error: T("Respuesta no válida del servidor.") }));
if (!r.ok || j.error) { const e = new Error(j.error || `Error ${r.status}`); e.code = j.code; throw e; }
return j;
}
/** Parámetros para la función de hoteles a partir de un código de ciudad */
function params(code, checkin, checkout, adults, f = {}, rooms = curRooms()) {
const c = cityByCode(code); if (!c) return null;
const p = { city: c.q, checkin, checkout, adults };
if (rooms > 1) p.rooms = rooms;
if (c.la != null) { p.lat = c.la; p.lon = c.lo; }
if (f.maxPrice) p.maxPrice = f.maxPrice;
if (f.minStars) p.minStars = f.minStars;
if (f.minScore) p.minScore = f.minScore;
if (f.maxKm) p.maxKm = f.maxKm;
return p;
}
/** ¿Sigue habiendo habitación? Consulta en directo (no gasta búsquedas). { available, total } */
async function check(h, checkin, checkout, adults, rooms = curRooms()) {
if (DEMO) { await new Promise((r) => setTimeout(r, 500)); return { available: true, total: h.total }; }
const t = await token(); if (!t) throw new Error(T("Inicia sesión para reservar."));
const r = await fetch(`${SB}/functions/v1/web-hotels`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify({ action: "check", hotelId: h.id, checkin, checkout, adults, ...(rooms > 1 ? { rooms } : {}) }) });
const j = await r.json().catch(() => ({}));
if (!r.ok || j.error) throw new Error(j.error || `Error ${r.status}`);
return j;
}
/** Guarda un presupuesto de varias ciudades en la cuenta (lo ve también la app, en Historial › Hoteles) */
async function saveBudget(b) {
if (DEMO) { await new Promise((r) => setTimeout(r, 400)); return; }
const t = await token(); if (!t) throw new Error(T("Inicia sesión para guardar el presupuesto."));
const r = await fetch(`${SB}/rest/v1/hotel_budgets`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(b) });
if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.message || `Error ${r.status}`); }
}
async function book(h, checkin, checkout, adults, rooms, skipCheck) {
const w = window.open("", "_blank");
try {
if (!DEMO && !skipCheck) {
const c = await check(h, checkin, checkout, adults, rooms || curRooms()).catch(() => null);
if (c && c.available === false) { if (w) w.close(); alertLike(T("Este hotel se ha quedado sin habitaciones para esas fechas. Elige otro.")); return; }
}
if (DEMO) { if (w) w.close(); alertLike(T("En la web real se abre la ficha del hotel en la web de reservas, con tus fechas.")); return; }
const t = await token(); if (!t) throw new Error(T("Inicia sesión para reservar."));
const r = await fetch(`${SB}/functions/v1/web-hotels`, { method: "POST", headers: { apikey: ANON, Authorization: `Bearer ${t}`, "Content-Type": "application/json" }, body: JSON.stringify({ action: "link", hotelId: h.id, checkin, checkout, adults, rooms: rooms || curRooms(), lang: I.lang }) });
const j = await r.json(); if (!r.ok || !j.url) throw new Error(j.error || T("No se pudo abrir la reserva."));
if (w) w.location.href = j.url; else location.href = j.url;
} catch (e) { if (w) w.close(); alertLike(e.message); }
}
/** Grupos (página Hoteles): selector de 1 a 10 habitaciones junto a «Huéspedes» */
const $q = (s) => document.querySelector(s);
function curRooms() { const multi = $q("#multiHead") && !$q("#multiHead").hidden; const el = $q(multi ? "#mRooms" : "#rooms"); return el ? +el.value || 1 : 1; }
function groupUI() {
if (!$q("#adults") || !$q("#mAdults") || $q("#rooms")) return;
const paxOpts = Array.from({ length: 40 }, (_, i) => i + 1).map((n) => `<option value="${n}">${n === 1 ? T("1 adulto") : T("{n} adultos", { n })}</option>`).join("");
const roomOpts = Array.from({ length: 10 }, (_, i) => i + 1).map((n) => `<option value="${n}">${n === 1 ? T("1 habitación") : T("{n} habitaciones", { n })}</option>`).join("");
const qs = new URLSearchParams(location.search);
for (const [ad, rm] of [["#adults", "rooms"], ["#mAdults", "mRooms"]]) {
const sel = $q(ad), v = sel.value; sel.innerHTML = paxOpts; sel.value = v;
const lab = document.createElement("label"); lab.className = "f"; lab.innerHTML = `${esc(T("Habitaciones"))}<select id="${rm}">${roomOpts}</select>`;
sel.closest("label").after(lab);
const r = $q("#" + rm);
const fit = (changed) => {
let a = +sel.value; const n0 = +r.value;
if (changed === "rooms" && (a < n0 || a > n0 * 4 || n0 > 1 && a < n0 * 2)) a = Math.min(40, n0 * 2);
if (changed === "adults" && a > 8 && n0 === 1) r.value = Math.ceil(a / 2);
const n = +r.value; if (a < n) a = n; if (a > n * 4) a = n * 4;
if (+sel.value !== a) { sel.value = a; sel.dispatchEvent(new Event("change")); }
};
sel.addEventListener("change", () => fit("adults"));
r.addEventListener("change", () => { fit("rooms"); sel.dispatchEvent(new Event("change")); });
}
if (qs.get("rooms")) $q("#rooms").value = qs.get("rooms");
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", groupUI); else groupUI();
function alertLike(msg) {
let n = document.getElementById("hotToast");
if (!n) { n = document.createElement("div"); n.id = "hotToast"; n.setAttribute("role", "status"); n.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#0B1440;color:#fff;padding:14px 20px;border-radius:16px;font-weight:600;z-index:50;max-width:min(92vw,520px);box-shadow:0 12px 30px rgb(0 0 0 / .2)"; document.body.appendChild(n); }
n.textContent = msg; n.hidden = false; clearTimeout(n._t); n._t = setTimeout(() => (n.hidden = true), 4200);
}
const BED = `<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/></svg>`;
function meta(h) {
return [h.stars ? "★".repeat(h.stars) : null, h.score ? T("nota {s}", { s: String(h.score).replace(".", I.loc.startsWith("en") ? "." : ",") }) : null, h.km != null ? T("{k} km del centro", { k: String(h.km).replace(".", I.loc.startsWith("en") ? "." : ",") }) : null, h.board && !/room only/i.test(h.board) ? esc(h.board) : null].filter(Boolean).join(" · ");
}
function cardHTML(h, i, tag, o = {}) {
return `<article class="hcard${o.sel ? " sel" : ""}"><div class="hph">${h.photo ? `<img src="${esc(h.photo)}" alt="" loading="lazy">` : BED}${o.sel ? `<span class="hbadge">✓ ${T("Elegido")}</span>` : ""}</div>
<div class="hbody"><div class="hinfo">${tag ? `<span class="htag">${esc(tag)}</span>` : ""}<h3>${esc(h.name)}</h3><span class="muted hmeta">${meta(h)}</span></div>
<div class="hprice"><b>${eur(h.total)}</b><span class="muted">${h.perRoomNight && h.perRoomNight < h.pricePerNight ? T("{p} / habitación y noche", { p: eur(h.perRoomNight) }) : T("{p} / noche", { p: eur(h.pricePerNight) })}</span></div>
<button type="button" class="hbook" ${o.attr ?? `data-i="${i}"`}>${o.btn ?? T("Reservar")}</button></div></article>`;
}
/** Tres destacados: más barato, mejor nota por precio y más céntrico */
function highlights(list) {
if (!list.length) return [];
const cheap = list[0];
const scored = list.filter((h) => h.score && h !== cheap).sort((a, b) => b.score / b.pricePerNight - a.score / a.pricePerNight)[0];
const central = list.filter((h) => h.km != null && h !== cheap && h !== scored).sort((a, b) => a.km - b.km)[0];
return [[cheap, T("EL MÁS BARATO")], [scored, T("MEJOR NOTA POR PRECIO")], [central, T("MÁS CÉNTRICO")]].filter(([h]) => h);
}
const CSS = `.hgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}
.hcard{background:#fff;border:1.5px solid #ece9fb;border-radius:22px;overflow:hidden;display:flex;flex-direction:column}
.hph{position:relative;aspect-ratio:4/3;overflow:hidden;display:grid;place-items:center;background:#E6E1FF;color:#6b4fd8;flex:none}.hph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hinfo{display:flex;flex-direction:column;gap:6px}.hbadge{position:absolute;top:10px;left:10px;z-index:1;background:#0B1440;color:#fff;font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px}
.hcard.sel{border:2px solid #6b4fd8;box-shadow:0 10px 30px rgb(107 79 216 / .18)}.hcard.sel .hbook{background:#0B1440;color:#fff}
.hgrid.small{grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px}.hgrid.small .hbody{padding:12px;gap:6px}.hgrid.small .hbody h3{font-size:15px}.hgrid.small .hmeta{font-size:13px}.hgrid.small .hprice b{font-size:19px}.hgrid.small .hbook{min-height:42px;font-size:14px}
.hgrid.list{grid-template-columns:minmax(0,1fr);gap:12px}.hgrid.list .hcard{flex-direction:row;flex-wrap:wrap}.hgrid.list .hph{flex:0 0 200px;aspect-ratio:auto;min-height:140px}.hgrid.list .hbody{flex:1 1 300px;flex-direction:row;flex-wrap:wrap;align-items:center;gap:16px}.hgrid.list .hinfo{flex:1 1 220px}.hgrid.list .hprice{flex-direction:column;align-items:flex-end;margin:0;padding:0}.hgrid.list .hbook{padding:0 26px}
@media(max-width:640px){.hgrid.list .hph{flex-basis:100%;min-height:180px}}
.hbody{padding:16px;display:flex;flex-direction:column;gap:8px;flex:1}.hbody h3{font-size:18px;line-height:1.25}
.htag{font-size:12px;font-weight:700;color:#6b4fd8;letter-spacing:.04em}.hmeta{font-size:14px}
.hprice{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:auto;padding-top:6px}.hprice b{font-size:24px}.hprice span{font-size:13px}
.hbook{border:1.5px solid #0B1440;background:#fff;border-radius:999px;min-height:46px;font-weight:700}
.hbook:hover{background:#0B1440;color:#fff}
#stepsDlg{border:0;padding:0;border-radius:28px;width:min(640px,94vw);max-height:92vh;background:#F1EFFF}#stepsDlg::backdrop{background:rgb(11 20 64 / .45)}
.steps3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.steps3 div{background:#fff;border-radius:18px;padding:12px 8px;text-align:center;font-size:13px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:8px}.steps3 i{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#E6E1FF;color:#6b4fd8;font-style:normal;font-weight:800}
.bstop{background:#fff;border-radius:22px;padding:16px;display:flex;flex-direction:column;gap:12px;border:2px solid transparent}.bstop.done{border-color:#16805A99}.bstop .num{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#0B1440;color:#fff;font-weight:800;flex:none}.bstop.done .num{background:#16805A}
.bstop .ph{width:72px;height:56px;border-radius:12px;overflow:hidden;background:#E6E1FF;flex:none;display:grid;place-items:center;color:#6b4fd8}.bstop .ph img{width:100%;height:100%;object-fit:cover}
.av-ok{color:#16805A;font-weight:600;font-size:13px}.av-no{color:#c2410c;font-weight:600;font-size:13px}
.chips{display:flex;flex-wrap:wrap;gap:8px}.chip{border:0;background:#F1EFFF;border-radius:999px;padding:10px 14px;min-height:42px;font-weight:600;font-size:14px}.chip.on{background:#0B1440;color:#fff}`;
function injectCSS() { if (document.getElementById("hotCSS")) return; const s = document.createElement("style"); s.id = "hotCSS"; s.textContent = CSS; document.head.appendChild(s); }
window.FFHotels = { meta, HC, T, I, DEMO, esc, eur, cityByCode, cityByName, addDays, nightsBetween, fmtDay, search, params, book, check, saveBudget, cardHTML, highlights, injectCSS, signedIn, alertLike };
{ const x = document.createElement("script"); x.src = "hotels-extra.js"; document.head.appendChild(x); }
})();