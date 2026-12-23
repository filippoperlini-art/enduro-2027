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
