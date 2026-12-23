// Noleggi e persone da contattare. Raccolti il 23/12/2026 dai siti indicati.
// Voci: [nome, link, telefono, email, nota]
const contatti={
senegal:{moto:[
['Sénégal Moto','https://au-senegal.com/senegal-moto,6543.html','','','Ngaparou, vicino Saly. Ha una KTM 525 EXC e una Suzuki 250 RMZ e cerca altre enduro per i gruppi. Uscite accompagnate. Si scrive dal modulo sulla pagina.'],
['Sénégal Moto Raid (SMR)','https://au-senegal.com/senegal-moto-raid-smr,5456.html','','','Nianing, a sud di Saly. Beta 400 enduro, uscite accompagnate su prenotazione. Si scrive dal modulo sulla pagina.'],
['Couleurs d’Afrique','https://couleurs-afrique.com/raid-moto-decouverte-afrique-tours/','+226 78 81 11 48','cdafrique@yahoo.fr','Agenzia del Burkina Faso con rappresentanza in Senegal. Suzuki DR 350, Yamaha TT-R 250, Honda CRF 250/300, KTM 450 su richiesta. Raid con guida e 4×4, da 4 a 10 persone.'],
['Rentalmotorbike · Classic Senegal Enduro','https://www.rentalmotorbike.com/tours/motorcycle-enduro-off-road-tour-classic-senegal-enduro','+34 910 052 345','','Intermediario spagnolo. Tour di 9 giorni con guida, Honda CRF 300 L o Suzuki DR 350, da €2.200, minimo 4 persone.']],
chi:[
['Direzione del parco Niokolo-Koba','https://biodiversity.unesco.org/profile/site/SNNi1981','+221 33 981 10 97','parcnationalniokolokoba@gmail.com','Per il permesso delle moto nel parco, giorno 5.'],
['Les pistes de Kédougou','https://au-senegal.com/les-pistes-de-kedougou,5498.html','','','Raid in moto nel sud-est dal 1999, con archivio di punti GPS. Buoni per chiedere delle piste vicino al parco. Modulo sulla pagina.'],
['Sénégal Moto Verte','https://au-senegal.com/senegal-moto-verte,1474.html','','','Club di motocross. Utile per trovare piloti del posto. Modulo sulla pagina.']]},
andalusia:{moto:[
['Spain Enduro Touring / Sacromonte Off Road','https://spainendurotouring.com/','+34 607 195 060','info@sacromonteoffroad.com','Granada, Camino de Beas del Sacromonte 29. Beta Xtrainer 300, tour con guida, massimo 5 persone. È il più comodo: partite da Granada. Risponde anche su WhatsApp.'],
['Gas & Fun','https://www.gasandfun.com/en/motorcycle-rental-spain/','+34 607 689 690','info@gasandfun.com','Marbella. Husqvarna 300 2T, Sherco 300, KTM 250 EXC-F a €100 al giorno, solo con i loro tour guidati. Anche WhatsApp.'],
['Andries Adventures','https://andriesadventures.com/enduro-tours/','+34 606 331 633','info@andriesadventures.com','Almuñécar, sulla costa sotto Granada. Tour enduro guidati di 3 e 4 giorni. Chiedere i modelli.']],
chi:[
['Federazione andalusa di motociclismo','https://famotos.com/','','info@famotos.com','Per sapere dove si può girare e trovare motoclub della zona.'],
['Ambiente, Junta de Andalucía · Granada','https://www.juntadeandalucia.es/organismos/sostenibilidadymedioambiente.html','+34 958 14 52 00','','Per le piste forestali e i parchi. Numero preso da un documento ufficiale non recente.']]},
kenya:{moto:[
['Thrillblaze Africa','https://thrillblazeafrica.com/st_tour/amboseli-taita-hills-8-days/','+254 114 169 406','info@thrillblazeafrica.com','KTM 450 EXC-F. Fa già un giro di 8 giorni Nairobi–Amboseli–Taita, quasi il nostro. È il primo da chiamare.'],
['Dusty Helmets','https://www.dustyhelmets.com/bikes','+254 114 628 076','info@dustyhelmets.com','Nairobi. Husaberg FE390, KTM 250 EXC-F, Freeride 250 e 350. Giri con guida. Risponde anche su WhatsApp.'],
['iRide Nairobi','https://www.iridenairobi.com/','+254 794 592 350','info@iridenairobi.com','Nairobi. Noleggio di KTM 390, Voge 300 e Kibo 250: più turistiche che enduro. Piano B, da circa 100 dollari al giorno la KTM.']],
chi:[
['Conservancies di Taita Taveta (TTWCA)','https://www.ttwcakenya.com/','+254 707 780 438','info@ttwcakenya.com','Voi. Riunisce le riserve e i ranch dei giorni 6, 7 e 8: chiedere a loro quali piste sono aperte alle moto.'],
['Kenya Wildlife Service','https://kws.go.ke/park/tsavo-west-national-park/','+254 726 610 509','customerservice@kws.go.ke','Parchi nazionali. Per la strada A23 dentro lo Tsavo West, giorno 6. Il numero è WhatsApp.']]},
rajasthan:{moto:[
['Aventura en India · Dani Guarinos','https://aventuraenindia.es/india-en-moto-off-road-enduro-ktm-450/','+34 618 323 131','','KTM 450 EXC. Tour da Khimsar e Jodhpur a Jaipur, 80% fuoristrada dichiarato, €4.590 voli esclusi. Ha le tracce che a noi mancano.'],
['Adventure Rides','https://adventurerides.fr/en/your-next-adventure/','+91 96675 74757','contact@adventurerides.travel','Ufficio a Delhi. KTM 450 EXC-F in Rajasthan, 6 o 10 giorni. Risponde anche su WhatsApp.'],
['Vintage Rides','https://www.vintagerides.com/us/motorcycle-tour/north-india-rajasthan/','+1 760 350 9700','teamvr@vintagerides.com','Royal Enfield Himalayan 450, tour con guida e molto asfalto. Solo come ripiego.']],
chi:[
['Turismo del Rajasthan · Jodhpur','https://www.tourism.rajasthan.gov.in/','+91 291 254 5083','','Ufficio turistico di High Court Road. Numero preso da una guida di viaggio, forse vecchio.'],
['Numero verde turisti India','https://www.tourism.rajasthan.gov.in/','1800 11 1363','','Numero gratuito dall’India, preso da un elenco non ufficiale.'],
['Ufficio stranieri (FRRO)','https://indianfrro.gov.in/','','','Per la zona di frontiera a ovest. Solo dal sito.']]}
};
Object.assign(contatti,{
laos:{moto:[
['Lao Adv Tours','https://laoadvtours.com','+856 20 91374267','laoadvtours@gmail.com','Luang Prabang. Honda CRF 300 L e 250 L da £45 al giorno, deposito 200 dollari, non trattengono il passaporto. Anche tour guidati.'],
['Style Motorbikes','https://stylemotorbikes-laos.com','+856 20 91445588','contact@stylemotorbikes.com','Luang Prabang, Vientiane e Pakse. Kawasaki KLX 230, Honda XR 150, Himalayan 450. Ritiro e riconsegna anche in città diverse.'],
['Golden Trail Travel','https://www.madornomad.com/laos-motorcycle-rental-and-tours/','+84 832 126 699','info@goldentrailtravel.com','Agenzia di Hanoi che organizza tour anche in Laos. Il link è alla guida di Mad or Nomad, con altri noleggi.']],
motoNote:'Noleggiano moto da 150 a 450 cc: non abbiamo trovato enduro 350–500 in Laos. Chiedere se si può uscire in fuoristrada senza guida.',chi:[
['Fabrizio Mariani','https://it.wikiloc.com/percorsi-enduro/laos-ho-chi-min-trail-august-2017-during-raining-season-21686982','','','Autore della Ho Chi Minh Trail e di due giri nel nord. Risponde nei commenti di Wikiloc: è la prima persona da sentire.'],
['danou.samnang','https://it.wikiloc.com/percorsi-enduro/ban-pakvet-ban-noun-31392437','','','Autore delle due piste “molto difficili” intorno a Luang Prabang. Chiedere se sono ancora aperte.'],
['solopaul','https://it.wikiloc.com/percorsi-enduro/laos-day-12-249470444','','','Ha fatto il Laos in enduro a gennaio e febbraio 2026: ha le informazioni più fresche.'],
['vieux moktar','https://it.wikiloc.com/percorsi-enduro/laos-jour-4-123162693','','','Autore del Jour 4. Scrive in francese.'],
['Nam Et-Phou Louey','https://www.namet.org/muang-hiam/','','','Sito dell’area protetta con informazioni su Muang Hiam, giorno 4.']]},
croazia:{moto:[],chi:[
['Dinaric Rally','https://dinaricrally.com','+385 95 906 1237','org@untamed.hr','Organizzazione del rally di Knin. Chiedere quali piste sono aperte fuori gara.'],
['Trans Euro Trail · Croazia','https://transeurotrail.org/croatia/','','','Regole e referenti locali.'],
['Eco Camp Krka','https://www.campercontact.com/en/md/194802','+385 98 995 1861','','Vicino a Knin, piazzole per mezzi fino a 10 metri. Riserva se l’alloggio non ha posto per il carrello.']]},
grecia:{moto:[],chi:[
['Hellas Rally Raid','https://hellasrally.org','+30 693 665 9909','','Organizzazione del rally. Chiedere di piste e chiusure intorno a Karpenisi.'],
['Trans Euro Trail · Grecia','https://transeurotrail.org/greece/','','','Referente nazionale e regole.'],
['Trekking Hellas','https://trekking.gr/en/camps/karpenisi-summer-camp','+30 210 3310323','','Ufficio di Atene, attivi anche a Karpenisi.']]}
});
Object.assign(contatti,{
marocco:{moto:[
['Said Rental Moto · Merzouga','https://www.google.com/maps/search/?api=1&query=Said%20Mecanique%20Merzouga%20KTM','+212 6 18 65 92 64','','Enduro 450 KTM e Husqvarna, con officina. Il primo da chiamare: chiedere prezzo, se porta le moto a Fez e se lascia uscire senza guida.'],
['Riderly · Fez','https://riderly.com/rental-locations/morocco/fes/','','','Suzuki DR-Z 400 e Honda CRF 300 L Rally, ritiro a Fez. Si prenota dal sito.'],
['Rental Motorbike','https://www.rentalmotorbike.com/viajes/viaje-en-moto-enduro-marruecos-atlas-y-sahara-ktm','','','Viaggi in KTM 450 e 500 EXC con partenza da Fez. Chiedere se noleggiano anche solo le moto.']],
motoNote:'A Fez si trovano soprattutto maxi-enduro e moto leggere. Le 450 vere sono a Merzouga.',chi:[
['Gîte Tilougguite','https://www.google.com/maps/search/?api=1&query=Gite%20Tilouguite%20Maroc','+212 6 66 93 13 86','','Chiedere se le piste dal Dades e l’Assif Melloul sono aperte, e se c’è benzina in paese.'],
['Auberge Ouabas · Agoudim','https://aubergeouabas.dromy.co','+212 6 13 03 28 25','','Chiedere di neve e passi tra Imilchil e Tounfite.'],
['Obira Oasis · Merzouga','https://www.google.com/maps/search/?api=1&query=Obira%20Oasis%20Merzouga%20Camp','+212 6 66 21 25 87','','Chiedere le due notti, la tenda tra le dune e la benzina verso Tafraoute.'],
['RUBENAH','https://it.wikiloc.com/percorsi-enduro/marruecos-larga-235851758','','','Ha fatto tutto il giro a ottobre 2025: ha le informazioni più fresche. Si scrive nei commenti di Wikiloc.'],
['Yus SJC','https://it.wikiloc.com/percorsi-enduro/fez-a-cedre-de-gouraud-circo-jaffar-y-midelt-195767511','','','Ha girato qui a dicembre 2023 e 2024: è la persona giusta per chiedere di neve e ghiaccio.'],
['advmaroc','http://www.advmaroc.com','','','Raid di dicembre 2017 fino a Zagora, con racconto e tracce sul sito.']]}
});
