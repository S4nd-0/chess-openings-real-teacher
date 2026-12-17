// Lezioni d'apertura: ogni mossa della linea ha il suo "perché".
// main: [[SAN, commento], ...] dalla posizione iniziale.
// vars: {n: titolo, at: semimosse della linea principale giocate prima di deviare, moves: [[SAN, commento], ...]}
window.LESSONS = [
{id:'italiana', n:'Italiana (Giuoco Piano)', cat:'1.e4 e5', g:0, game:'steinitz',
 intro:"L'apertura più antica che si gioca ancora oggi. Il Bianco sviluppa in fretta, punta l'alfiere su f7 e prova a costruire un grande centro con c3 e d4.",
 main:[
  ['e4',"Il pedone occupa il centro e libera la strada ad alfiere e donna."],
  ['e5',"Il Nero risponde allo stesso modo: anche lui vuole la sua parte di centro."],
  ['Nf3',"Il cavallo si sviluppa attaccando subito il pedone e5."],
  ['Nc6',"Difende e5 sviluppando un pezzo: meglio che difenderlo con un pedone."],
  ['Bc4',"L'alfiere va sulla diagonale più pericolosa: punta f7, la casa difesa solo dal re."],
  ['Bc5',"Il Nero copia l'idea: anche il suo alfiere punta f2."],
  ['c3',"Prepara d4: così il Bianco potrà avere due pedoni al centro, in d4 ed e4."],
  ['Nf6',"Contrattacca e4. Ora il Bianco deve agire subito al centro."],
  ['d4',"Il colpo previsto: attacca l'alfiere c5 con il pedone e apre il gioco."],
  ['exd4',"Il Nero cambia per non subire d5 o dxe5."],
  ['cxd4',"Il Bianco riprende con il pedone: ora ha il centro ideale d4 + e4."],
  ['Bb4+',"Scacco con l'alfiere attaccato: il Nero guadagna un tempo invece di ritirarsi."],
  ['Bd2',"Para lo scacco offrendo il cambio degli alfieri: semplice e sicuro."],
  ['Bxd2+',"Il Nero cambia: il suo alfiere non aveva case migliori."],
  ['Nbxd2',"Riprende con il cavallo, che così si sviluppa e difende e4."],
  ['d5!',"La mossa chiave per il Nero: colpisce subito il centro prima che il Bianco giochi e5."],
  ['exd5',"Il Bianco cambia: tenere e4 non era possibile."],
  ['Nxd5',"Il cavallo nero arriva al centro in una casa forte."],
  ['Qb3',"La donna attacca il cavallo d5 e, dietro, il pedone b7: due bersagli insieme."],
  ['Nce7',"Il cavallo c6 va in e7 a difendere d5: struttura solida."],
  ['O-O',"Il Bianco mette al sicuro il re prima di tutto."],
  ['O-O',"Anche il Nero arrocca: la posizione è pari."],
  ['Rfe1',"La torre va sulla colonna aperta e: pressione sul cavallo e7."],
  ['c6',"Rinforza d5. Il Bianco ha il pedone isolato d4: più spazio e attività in cambio di una debolezza."]
 ],
 vars:[
  {n:'Pianissimo: il piano lento con d3', at:8, moves:[
   ['d3',"Invece di aprire subito con d4, il Bianco protegge e4 e prepara una lunga manovra. È la scelta più giocata oggi ad alto livello."],
   ['d6',"Il Nero fa lo stesso: protegge e5 e libera l'alfiere c8."],
   ['O-O',"Prima di tutto il re al sicuro."],
   ['O-O',"Il Nero arrocca a sua volta."],
   ['Re1',"Rinforza e4 e prepara Nbd2-f1-g3: il cavallo viaggia verso il lato di re."],
   ['a6',"Fa spazio all'alfiere: quando verrà attaccato da b4 o d4 potrà ritirarsi in a7."],
   ['Bb3',"Toglie l'alfiere dagli attacchi di ...Na5 o ...d5 prima che arrivino."],
   ['Ba7',"Anche l'alfiere nero si mette al riparo sulla stessa diagonale."],
   ['h3',"Impedisce ...Bg4 e ...Ng4: piccola mossa, molto utile nelle posizioni lente."]
  ]},
  {n:'Trappola: 3...Nd4 e il pedone e5 avvelenato', at:5, moves:[
   ['Nd4',"Mossa strana che invita il Bianco a prendere e5. È una trappola (Blackburne)."],
   ['Nxe5?',"Sembra un pedone gratis, ma è proprio ciò che il Nero voleva."],
   ['Qg5!',"Attacca il cavallo e5 e il pedone g2 insieme."],
   ['Nxf7??',"Il Bianco insiste: prende f7 attaccando donna e torre. Ma ora arriva il matto."],
   ['Qxg2',"La donna mangia g2 e attacca la torre h1."],
   ['Rf1',"La torre scappa."],
   ['Qxe4+',"Scacco: l'alfiere deve parare in e2."],
   ['Be2',"Unica mossa."],
   ['Nf3#',"Matto soffocato: il re è chiuso dai suoi pezzi. Lezione: con 3...Nd4 gioca 4.Nxd4 exd4 5.O-O, non 4.Nxe5."]
  ]},
  {n:'La risposta giusta a 3...Nd4', at:5, moves:[
   ['Nd4',"Il Nero prova la trappola."],
   ['Nxd4',"Cambia il cavallo che si era spinto avanti: niente avidità."],
   ['exd4',"Il Nero riprende, ma il suo pedone in d4 è avanzato e un po' debole."],
   ['O-O',"Arrocco e poi c3: il Bianco è sviluppato meglio e sta già un po' meglio."]
  ]}
 ]},

{id:'evans', n:'Gambetto Evans', cat:'1.e4 e5', g:1, game:'sempreverde',
 intro:"Un'Italiana in cui il Bianco regala il pedone b4 per guadagnare tempi: con c3 e d4 apre il centro mentre l'alfiere nero perde mosse. Aggressivo e pieno di trappole.",
 main:[
  ['e4',"Il pedone al centro."],['e5',"Il Nero risponde simmetrico."],
  ['Nf3',"Attacca e5."],['Nc6',"Difende e5."],
  ['Bc4',"Alfiere su f7, come nell'Italiana."],['Bc5',"Il Nero sceglie il Giuoco Piano."],
  ['b4!?',"Il gambetto: il pedone attira l'alfiere nero."],
  ['Bxb4',"Accettare è la scelta più naturale."],
  ['c3',"Attacca l'alfiere con un tempo e prepara d4."],
  ['Ba5',"L'alfiere si ritira ma resta a guardare c3 ed e1."],
  ['d4',"Il Bianco apre il centro: è per questo che ha dato un pedone."],
  ['exd4',"Il Nero prende ancora."],
  ['O-O',"Sviluppo prima del materiale: il re va al sicuro e la torre è pronta per la colonna e."],
  ['Nge7',"Difesa moderna: il cavallo va in e7 per controllare d5 e preparare ...d5."],
  ['cxd4',"Il Bianco recupera un pedone e ha il centro."],
  ['d5',"Il Nero restituisce subito per liberarsi: è la reazione corretta."],
  ['exd5',"Il Bianco cambia."],
  ['Nxd5',"Il cavallo nero è centralizzato."],
  ['Ba3',"L'alfiere impedisce l'arrocco nero: il re nero resta al centro, dove il Bianco vuole attaccarlo."]
 ],
 vars:[
  {n:'Il Nero prende tutto: difesa compromessa', at:12, moves:[
   ['O-O',"Il Bianco arrocca."],
   ['dxc3',"Il Nero prende il terzo pedone: troppa avidità."],
   ['Qb3',"La donna attacca f7 e b7 insieme."],
   ['Qf6',"Difende f7."],
   ['e5',"Attacca la donna e chiude la sua difesa di f7."],
   ['Qg6',"La donna si sposta."],
   ['Nxc3',"Il Bianco riprende e ha uno sviluppo enorme in cambio dei pedoni: molto pericoloso per il Nero."]
  ]},
  {n:'Gambetto rifiutato: 4...Bb6', at:7, moves:[
   ['Bb6',"Il Nero non prende: tiene l'alfiere sulla diagonale buona."],
   ['a4',"Minaccia a5 per intrappolare l'alfiere."],
   ['a6',"Dà all'alfiere la ritirata in a7."],
   ['Nc3',"Sviluppo semplice: il pedone b4 dà comunque spazio al Bianco."]
  ]}
 ]},

{id:'duecavalli', n:'Due Cavalli e attacco Ng5', cat:'1.e4 e5', g:0,
 intro:"Il Nero risponde a 3.Bc4 attaccando e4 invece di sviluppare l'alfiere. Se il Bianco attacca f7 con Ng5 si entra in posizioni taglienti: col Nero bisogna sapere 5...Na5, col Bianco bisogna conoscere il Fegatello.",
 main:[
  ['e4',"Il pedone al centro."],['e5',"Risposta simmetrica."],
  ['Nf3',"Attacca e5."],['Nc6',"Difende."],
  ['Bc4',"Alfiere verso f7."],
  ['Nf6',"Due Cavalli: il Nero contrattacca e4 invece di giocare ...Bc5."],
  ['Ng5',"Attacco diretto su f7: cavallo e alfiere insieme."],
  ['d5!',"L'unica difesa buona: chiude la diagonale dell'alfiere c4."],
  ['exd5',"Il Bianco prende."],
  ['Na5!',"La mossa giusta: attacca l'alfiere invece di riprendere in d5 (dove arriverebbe il Fegatello)."],
  ['Bb5+',"L'alfiere scappa dando scacco."],
  ['c6',"Il Nero para e attacca ancora l'alfiere."],
  ['dxc6',"Il Bianco prende un secondo pedone."],
  ['bxc6',"Il Nero apre la colonna b e guadagna tempo sull'alfiere."],
  ['Be2',"L'alfiere torna indietro: ha perso tempo, ma ha un pedone in più."],
  ['h6',"Caccia il cavallo g5: il Nero ha più sviluppo in cambio del pedone."],
  ['Nf3',"Il cavallo si ritira."],
  ['e4',"Attacca di nuovo il cavallo e conquista spazio."],
  ['Ne5',"Il cavallo va al centro, la casa migliore."],
  ['Bd6',"Il Nero sviluppa e attacca il cavallo e5: compenso pieno per il pedone."],
  ['d4',"Il Bianco sostiene il cavallo. Posizione complessa: il Nero ha attività, il Bianco un pedone."]
 ],
 vars:[
  {n:'Fegatello: se il Nero riprende 5...Nxd5?', at:9, moves:[
   ['Nxd5?',"Naturale ma sbagliata: ora il Bianco può sacrificare in f7."],
   ['Nxf7!?',"Il Fegatello: il cavallo si sacrifica per tirare fuori il re nero."],
   ['Kxf7',"Il Nero accetta: altrimenti perde la donna o la torre."],
   ['Qf3+',"Scacco e attacco doppio al cavallo d5 inchiodato."],
   ['Ke6',"Il re deve difendere il cavallo d5: finisce in mezzo alla scacchiera."],
   ['Nc3',"Altro pezzo contro d5. Il re nero è in pericolo: in partite veloci si vince spesso così."]
  ]},
  {n:'Variante tranquilla: 4.d3', at:6, moves:[
   ['d3',"Il Bianco evita le complicazioni e protegge e4."],
   ['Be7',"Il Nero sviluppa senza fretta."],
   ['O-O',"Arrocco."],
   ['O-O',"Arrocco: siamo in un'Italiana lenta."]
  ]}
 ]},

{id:'scozzese', n:'Scozzese e Gambetto Scozzese', cat:'1.e4 e5', g:0,
 intro:"Il Bianco apre subito il centro con 3.d4. Gioco aperto e diretto, con meno teoria della Spagnola. Kasparov la riportò in auge nel 1990.",
 main:[
  ['e4',"Il pedone al centro."],['e5',"Risposta simmetrica."],
  ['Nf3',"Attacca e5."],['Nc6',"Difende."],
  ['d4',"La Scozzese: il Bianco sfida subito e5."],
  ['exd4',"Il Nero deve prendere: difendere e5 è scomodo."],
  ['Nxd4',"Il cavallo riprende al centro."],
  ['Nf6',"Attacca e4: il Bianco deve stare attento."],
  ['Nxc6',"Cambia il cavallo per guadagnare tempo con e5."],
  ['bxc6',"Il Nero riprende verso il centro."],
  ['e5',"Caccia il cavallo f6."],
  ['Qe7',"Inchioda il pedone e5 al re: il Bianco non può spingerlo senza difesa."],
  ['Qe2',"Difende e5."],
  ['Nd5',"Il cavallo trova una bella casa al centro."],
  ['c4',"Lo caccia via e prende spazio."],
  ['Ba6',"L'alfiere inchioda c4 alla donna: il cavallo d5 resta in piedi."],
  ['b3',"Difende c4. Il Bianco ha spazio, il Nero pezzi attivi."]
 ],
 vars:[
  {n:'Classica: 4...Bc5', at:7, moves:[
   ['Bc5',"L'alfiere attacca il cavallo d4."],
   ['Be3',"Difende d4 con un pezzo nuovo."],
   ['Qf6',"Minaccia di prendere in d4."],
   ['c3',"Rinforza il cavallo."],
   ['Nge7',"Il Nero sviluppa senza bloccare la donna."],
   ['Bc4',"Sviluppo e pressione su f7: posizione equilibrata ma ricca."]
  ]},
  {n:'Gambetto Scozzese: 4.Bc4', at:6, moves:[
   ['Bc4',"Invece di riprendere d4, il Bianco sviluppa l'alfiere verso f7."],
   ['Bc5',"Il Nero difende d4."],
   ['c3',"Offre un altro pedone per aprire linee."],
   ['Nf6',"Il Nero attacca e4."],
   ['cxd4',"Il Bianco riprende e ha il centro."],
   ['Bb4+',"Scacco: si arriva a posizioni dell'Italiana."],
   ['Bd2',"Para lo scacco offrendo il cambio."]
  ]}
 ]},

{id:'spagnola', n:'Spagnola (Ruy Lopez)', cat:'1.e4 e5', g:0, game:'marshall',
 intro:"L'apertura più studiata della storia. L'alfiere in b5 attacca il difensore di e5: pressione lenta e duratura. Per il tuo livello conta capire i piani, non memorizzare 20 mosse.",
 main:[
  ['e4',"Il pedone al centro."],['e5',"Risposta simmetrica."],
  ['Nf3',"Attacca e5."],['Nc6',"Difende."],
  ['Bb5',"Attacca il cavallo che difende e5: una minaccia indiretta."],
  ['a6',"Chiede subito all'alfiere cosa vuole fare."],
  ['Ba4',"L'alfiere mantiene la pressione."],
  ['Nf6',"Sviluppo e attacco a e4."],
  ['O-O',"Il Bianco arrocca e lascia e4: se il Nero lo prende, Re1 lo recupera."],
  ['Be7',"Sviluppo tranquillo, prepara l'arrocco."],
  ['Re1',"Ora e4 è difeso e c'è la minaccia Bxc6 seguito da Nxe5."],
  ['b5',"Il Nero caccia l'alfiere."],
  ['Bb3',"L'alfiere va sulla diagonale verso f7."],
  ['d6',"Difende e5 e libera l'alfiere c8."],
  ['c3',"Prepara d4 e dà all'alfiere la ritirata in c2."],
  ['O-O',"Il Nero arrocca."],
  ['h3',"Impedisce ...Bg4, che attaccherebbe il cavallo difensore di d4."],
  ['Nb8',"Variante Breyer: il cavallo torna indietro per andare in d7, dove sostiene e5."],
  ['d4',"Il Bianco prende il centro."],
  ['Nbd7',"Il cavallo è arrivato. Struttura solida: si gioca a lungo, con manovre."]
 ],
 vars:[
  {n:'Attacco Marshall: il gambetto del Nero', at:13, moves:[
   ['O-O',"Il Nero arrocca prima di ...d6."],
   ['c3',"Il Bianco prepara d4."],
   ['d5!?',"Il gambetto Marshall: un pedone per l'attacco sul re bianco."],
   ['exd5',"Il Bianco accetta."],
   ['Nxd5',"Il cavallo riprende."],
   ['Nxe5',"Il Bianco prende anche e5."],
   ['Nxe5',"Cambio dei cavalli."],
   ['Rxe5',"Il Bianco ha un pedone in più."],
   ['c6',"Il Nero prepara ...Bd6 e ...Qh4: forte attacco. Prima volta: Capablanca-Marshall, 1918."]
  ]},
  {n:'Difesa Berlinese', at:5, moves:[
   ['Nf6',"Il Nero attacca e4 subito."],
   ['O-O',"Il Bianco lascia e4."],
   ['Nxe4',"Il Nero prende."],
   ['d4',"Il Bianco apre il centro: e5 e il cavallo e4 sono in vista."],
   ['Nd6',"Il cavallo attacca l'alfiere."],
   ['Bxc6',"Cambio."],
   ['dxc6',"Riprende verso il centro."],
   ['dxe5',"Il Bianco caccia il cavallo."],
   ['Nf5',"Il cavallo si ritira."],
   ['Qxd8+',"Cambio delle donne: il famoso finale Berlinese, solidissimo per il Nero."],
   ['Kxd8',"Il re nero perde l'arrocco, ma senza donne non corre rischi."]
  ]},
  {n:"Trappola dell'Arca di Noè", at:7, moves:[
   ['d6',"Il Nero difende e5 col pedone."],
   ['d4',"Il Bianco apre il centro."],
   ['b5',"Caccia l'alfiere."],
   ['Bb3',"L'alfiere si ritira."],
   ['Nxd4',"Il Nero cambia in d4..."],
   ['Nxd4',"...il Bianco riprende..."],
   ['exd4',"...e il Nero riprende ancora."],
   ['Qxd4??',"Errore naturale: la donna riprende il pedone."],
   ['c5',"Attacca la donna: dove va, l'alfiere b3 resta senza case."],
   ['Qd5',"La donna attacca la torre a8."],
   ['Be6',"Para con tempo."],
   ['Qc6+',"Scacco."],
   ['Bd7',"Para di nuovo."],
   ['Qd5',"La donna torna."],
   ['c4',"L'alfiere b3 è intrappolato: il Nero vince un pezzo. Con 8.Qxd4 il Bianco ha perso: meglio 8.c3 o 8.Bd5."]
  ]}
 ]},

{id:'gre', n:'Gambetto di Re', cat:'1.e4 e5', g:1, game:'immortale',
 intro:"Il gambetto romantico per eccellenza: il Bianco dà il pedone f4 per aprire la colonna f e prendere il centro con d4. Pericoloso per entrambi: il re bianco è più esposto del solito.",
 main:[
  ['e4',"Il pedone al centro."],['e5',"Risposta simmetrica."],
  ['f4',"Il gambetto: attacca e5 e offre il pedone f."],
  ['exf4',"Accettato: il Nero prende."],
  ['Nf3',"Sviluppa e impedisce ...Qh4+, lo scacco fastidioso."],
  ['g5',"Il Nero difende il pedone f4 con un altro pedone."],
  ['h4',"Il Bianco colpisce subito la catena: g5 deve decidere."],
  ['g4',"Il pedone avanza attaccando il cavallo."],
  ['Ne5',"Gambetto Kieseritzky: il cavallo va al centro, punta f7 e g4."],
  ['Nf6',"Il Nero sviluppa e attacca e4."],
  ['d4',"Il Bianco difende e4 indirettamente e libera l'alfiere c1 verso f4."],
  ['d6',"Caccia il cavallo e5."],
  ['Nd3',"Il cavallo si ritira ma attacca f4."],
  ['Nxe4',"Il Nero prende e4."],
  ['Bxf4',"Il Bianco recupera il pedone f4: sviluppo e colonne aperte in cambio del pedone dato."]
 ],
 vars:[
  {n:'Rifiutato: 2...Bc5', at:3, moves:[
   ['Bc5',"Il Nero non prende: l'alfiere impedisce al Bianco di arroccare corto."],
   ['Nf3',"Sviluppa e attacca e5."],
   ['d6',"Difende e5."],
   ['c3',"Prepara d4 per cacciare l'alfiere."]
  ]},
  {n:'Controgambetto Falkbeer: 2...d5', at:3, moves:[
   ['d5',"Il Nero contrattacca al centro invece di prendere."],
   ['exd5',"Il Bianco prende."],
   ['exf4',"Ora il Nero prende f4."],
   ['Nf3',"Il Bianco sviluppa e impedisce ...Qh4+."]
  ]},
  {n:'Difesa moderna: 3...d5', at:5, moves:[
   ['d5',"Il Nero restituisce subito per liberare i pezzi."],
   ['exd5',"Il Bianco prende."],
   ['Nf6',"Il Nero sviluppa e attacca d5."],
   ['Bc4',"Il Bianco difende d5."],
   ['Nxd5',"Il Nero riprende comunque."],
   ['O-O',"Il Bianco arrocca e punta al pedone f4."]
  ]}
 ]},

{id:'siciliana', n:'Siciliana (Najdorf, Dragone, Smith-Morra)', cat:'1.e4, altre', g:0,
 intro:"La difesa più combattiva contro 1.e4: il Nero lotta per d4 dal lato e crea posizioni sbilanciate. Col Bianco, contro la Siciliana puoi anche scegliere il Gambetto Smith-Morra.",
 main:[
  ['e4',"Il pedone al centro."],
  ['c5',"La Siciliana: il Nero controlla d4 senza mettere un pedone al centro."],
  ['Nf3',"Prepara d4."],
  ['d6',"Controlla e5 e libera l'alfiere c8."],
  ['d4',"Il Bianco apre il centro."],
  ['cxd4',"Il Nero cambia un pedone laterale per uno centrale: un piccolo vantaggio strutturale."],
  ['Nxd4',"Il cavallo riprende al centro."],
  ['Nf6',"Attacca e4."],
  ['Nc3',"Difende e4 sviluppando."],
  ['a6',"La Najdorf: controlla b5 e prepara ...e5 o ...b5."],
  ['Be3',"Attacco inglese: il Bianco prepara f3, Qd2 e arrocco lungo."],
  ['e5',"Caccia il cavallo d4."],
  ['Nb3',"Il cavallo si ritira."],
  ['Be6',"Sviluppa e controlla d5, la casa chiave."],
  ['f3',"Protegge e4 e prepara g4."],
  ['Be7',"Sviluppo e arrocco."],
  ['Qd2',"Collega i pezzi e prepara l'arrocco lungo."],
  ['O-O',"Il Nero arrocca corto."],
  ['O-O-O',"Arrocchi opposti: ognuno attacca il re dell'altro."],
  ['Nbd7',"Il cavallo va verso b6 o c5."],
  ['g4',"Il Bianco lancia i pedoni contro il re nero."],
  ['b5',"Il Nero fa lo stesso sul lato di donna: vince chi arriva prima."]
 ],
 vars:[
  {n:'Dragone: 5...g6', at:9, moves:[
   ['g6',"Il Dragone: l'alfiere andrà in g7 sulla grande diagonale."],
   ['Be3',"Attacco jugoslavo."],
   ['Bg7',"L'alfiere punta verso d4 e b2."],
   ['f3',"Protegge e4 e prepara g4-h4."],
   ['O-O',"Il Nero arrocca."],
   ['Qd2',"Prepara Bh6 per cambiare l'alfiere del Dragone."],
   ['Nc6',"Sviluppo."],
   ['Bc4',"L'alfiere punta f7 e controlla d5."],
   ['Bd7',"Collega le torri: la torre andrà in c8."],
   ['O-O-O',"Arrocchi opposti: corsa all'attacco."]
  ]},
  {n:'Gambetto Smith-Morra (col Bianco)', at:2, moves:[
   ['d4',"Il Bianco sfida subito c5."],
   ['cxd4',"Il Nero prende."],
   ['c3',"Il gambetto: un pedone per lo sviluppo veloce."],
   ['dxc3',"Accettato."],
   ['Nxc3',"Il cavallo riprende e il Bianco è molto avanti nello sviluppo."],
   ['Nc6',"Sviluppo."],
   ['Nf3',"Sviluppo."],
   ['d6',"Controlla e5."],
   ['Bc4',"L'alfiere punta f7."],
   ['e6',"Chiude la diagonale verso f7."],
   ['O-O',"Arrocco."],
   ['Nf6',"Sviluppo."],
   ['Qe2',"Prepara Rd1: pressione sul pedone d6 lungo la colonna aperta."],
   ['Be7',"Sviluppo."],
   ['Rd1',"Ora Nb5 o e5 sono minacce reali: il Nero deve difendersi con precisione."]
  ]},
  {n:'Alapin: 2.c3', at:2, moves:[
   ['c3',"Prepara d4 per riprendere con un pedone."],
   ['Nf6',"Attacca e4."],
   ['e5',"Il pedone caccia il cavallo."],
   ['Nd5',"Il cavallo si centralizza."],
   ['d4',"Il Bianco prende il centro."],
   ['cxd4',"Cambio."],
   ['Nf3',"Sviluppo prima di riprendere."],
   ['Nc6',"Sviluppo."],
   ['cxd4',"Riprende: centro forte per il Bianco."],
   ['d6',"Il Nero attacca e5."]
  ]}
 ]},

{id:'francese', n:'Francese', cat:'1.e4, altre', g:0, game:'oro',
 intro:"Il Nero accetta meno spazio ma costruisce una struttura solida, poi attacca la catena di pedoni bianca con ...c5 e ...f6. Il problema eterno: l'alfiere c8 chiuso dietro e6.",
 main:[
  ['e4',"Il pedone al centro."],
  ['e6',"Prepara ...d5 con un pedone di sostegno."],
  ['d4',"Il Bianco prende tutto il centro."],
  ['d5',"Il Nero sfida e4."],
  ['Nc3',"Difende e4 sviluppando."],
  ['Nf6',"Attacca di nuovo e4."],
  ['e5',"Il Bianco spinge e caccia il cavallo: guadagna spazio."],
  ['Nfd7',"Il cavallo va in d7 per attaccare la catena con ...c5 e ...f6."],
  ['f4',"Variante Steinitz: rinforza e5."],
  ['c5',"Il Nero colpisce la base della catena, il pedone d4."],
  ['Nf3',"Difende d4."],
  ['Nc6',"Più pressione su d4."],
  ['Be3',"Ancora un difensore di d4."],
  ['cxd4',"Il Nero apre la colonna c."],
  ['Nxd4',"Il cavallo riprende."],
  ['Bc5',"L'alfiere attacca il cavallo d4."],
  ['Qd2',"Collega i pezzi e prepara l'arrocco lungo."],
  ['O-O',"Il Nero arrocca."],
  ['O-O-O',"Arrocchi opposti: il Bianco attaccherà sul lato di re."]
 ],
 vars:[
  {n:"Variante d'avanzata: 3.e5", at:4, moves:[
   ['e5',"Il Bianco chiude subito il centro."],
   ['c5',"Il Nero attacca la base della catena."],
   ['c3',"Rinforza d4."],
   ['Nc6',"Più pressione su d4."],
   ['Nf3',"Ancora un difensore."],
   ['Qb6',"La donna attacca d4 e b2."],
   ['a3',"Prepara b4 per guadagnare spazio."],
   ['c4',"Il Nero chiude il lato di donna."],
   ['Nbd2',"Il cavallo va verso f1-g3 o b1-d2."],
   ['Na5',"Il cavallo punta b3."]
  ]},
  {n:'Winawer: 3...Bb4', at:5, moves:[
   ['Bb4',"Inchioda il cavallo c3 e minaccia e4."],
   ['e5',"Il Bianco chiude il centro."],
   ['c5',"Attacca d4."],
   ['a3',"Chiede all'alfiere di decidere."],
   ['Bxc3+',"Il Nero cambia e rovina i pedoni bianchi."],
   ['bxc3',"Pedoni doppiati, ma la coppia degli alfieri."],
   ['Ne7',"Il cavallo va in e7 per proteggere g7 e andare in f5."],
   ['Qg4',"La donna attacca g7: il re nero non è comodo."]
  ]}
 ]},

{id:'carokann', n:'Caro-Kann', cat:'1.e4, altre', g:0, game:'reti',
 intro:"Come la Francese, ma l'alfiere c8 esce prima di chiudersi dietro e6. Solida, con finali buoni per il Nero. Ottima per chi vuole posizioni sane.",
 main:[
  ['e4',"Il pedone al centro."],
  ['c6',"Prepara ...d5 tenendo libera la diagonale dell'alfiere c8."],
  ['d4',"Il Bianco prende il centro."],
  ['d5',"Sfida e4."],
  ['Nc3',"Difende e4."],
  ['dxe4',"Il Nero cambia al centro."],
  ['Nxe4',"Il cavallo riprende."],
  ['Bf5',"L'alfiere esce attaccando il cavallo: il pregio della Caro-Kann."],
  ['Ng3',"Il cavallo attacca l'alfiere."],
  ['Bg6',"L'alfiere si ritira restando attivo."],
  ['h4',"Minaccia h5 per intrappolare l'alfiere."],
  ['h6',"Prepara la ritirata in h7."],
  ['Nf3',"Sviluppo."],
  ['Nd7',"Controlla e5 e prepara ...Ngf6."],
  ['h5',"Prende spazio."],
  ['Bh7',"L'alfiere si mette al riparo."],
  ['Bd3',"Offre il cambio dell'alfiere migliore del Nero."],
  ['Bxd3',"Il Nero accetta."],
  ['Qxd3',"La donna riprende ed è attiva."],
  ['e6',"Struttura solida."],
  ['Bd2',"Prepara l'arrocco lungo."],
  ['Ngf6',"Sviluppo."],
  ['O-O-O',"Il Bianco ha più spazio, il Nero è solido: posizione equilibrata."]
 ],
 vars:[
  {n:"Variante d'avanzata: 3.e5", at:4, moves:[
   ['e5',"Il Bianco chiude il centro."],
   ['Bf5',"L'alfiere esce prima di ...e6."],
   ['Nf3',"Sviluppo."],
   ['e6',"Struttura solida."],
   ['Be2',"Prepara l'arrocco."],
   ['c5',"Il Nero attacca d4: la mossa tipica in questa struttura."],
   ['Be3',"Difende d4."]
  ]},
  {n:'Trappola: 4...Nd7 5.Qe2 e il matto in d6', at:7, moves:[
   ['Nd7',"Una mossa normale."],
   ['Qe2',"Sembra innocua, ma prepara Nd6."],
   ['Ngf6??',"Errore: ora il pedone e7 è inchiodato dalla donna."],
   ['Nd6#',"Matto soffocato: il pedone e7 non può prendere perché è inchiodato. Con 5.Qe2 gioca 5...Ndf6."]
  ]}
 ]},

{id:'scandinava', n:'Scandinava', cat:'1.e4, altre', g:0,
 intro:"Il Nero sfida e4 alla prima mossa. La donna esce presto ma da a5 è al sicuro. Poca teoria, struttura semplice: buona per cominciare col Nero.",
 main:[
  ['e4',"Il pedone al centro."],
  ['d5',"Attacco immediato a e4."],
  ['exd5',"Il Bianco prende."],
  ['Qxd5',"La donna riprende."],
  ['Nc3',"Sviluppa attaccando la donna: guadagno di tempo."],
  ['Qa5',"La donna va in a5: lontana dal centro ma sicura, e inchioda il cavallo c3."],
  ['d4',"Il Bianco prende il centro."],
  ['Nf6',"Sviluppo."],
  ['Nf3',"Sviluppo."],
  ['c6',"Dà alla donna una ritirata in c7 e protegge b5 e d5."],
  ['Bc4',"Alfiere attivo."],
  ['Bf5',"L'alfiere esce prima di ...e6."],
  ['Bd2',"Toglie l'inchiodatura del cavallo c3: minaccia Nd5 o Nb5."],
  ['e6',"Struttura solida simile alla Caro-Kann."]
 ],
 vars:[
  {n:'Moderna: 2...Nf6', at:3, moves:[
   ['Nf6',"Il Nero riprenderà con il cavallo invece che con la donna."],
   ['d4',"Il Bianco prende il centro."],
   ['Nxd5',"Riprende."],
   ['Nf3',"Sviluppo."],
   ['Bg4',"Inchioda il cavallo."],
   ['Be2',"Toglie l'inchiodatura."],
   ['e6',"Struttura solida."]
  ]},
  {n:'3...Qd6', at:5, moves:[
   ['Qd6',"La donna in d6 controlla e5 e resta vicina al centro."],
   ['d4',"Centro."],
   ['Nf6',"Sviluppo."],
   ['Nf3',"Sviluppo."],
   ['a6',"Impedisce Nb5 che attaccherebbe la donna."]
  ]}
 ]},

{id:'petrov', n:'Petrov e Gambetto Stafford', cat:'1.e4 e5', g:0,
 intro:"Col Nero: difesa simmetrica e solidissima. Col Bianco: impara a non cadere nelle trappole del Gambetto Stafford, molto diffuso online.",
 main:[
  ['e4',"Il pedone al centro."],['e5',"Risposta simmetrica."],
  ['Nf3',"Attacca e5."],
  ['Nf6',"Petrov: il Nero contrattacca e4 invece di difendere e5."],
  ['Nxe5',"Il Bianco prende."],
  ['d6!',"Prima caccia il cavallo: prendere subito e4 è un errore (vedi variante)."],
  ['Nf3',"Il cavallo si ritira."],
  ['Nxe4',"Ora il Nero recupera il pedone."],
  ['d4',"Il Bianco prende il centro."],
  ['d5',"Il Nero sostiene il cavallo e4."],
  ['Bd3',"Attacca il cavallo e4."],
  ['Nc6',"Sviluppo."],
  ['O-O',"Arrocco."],
  ['Be7',"Sviluppo."],
  ['c4',"Attacca la base d5 del cavallo."],
  ['Nb4',"Il cavallo attacca l'alfiere d3."],
  ['Be2',"L'alfiere si ritira."],
  ['O-O',"Posizione simmetrica ed equilibrata."]
 ],
 vars:[
  {n:'Errore tipico: 3...Nxe4?', at:5, moves:[
   ['Nxe4?',"Il Nero prende subito: sembra logico."],
   ['Qe2!',"La donna attacca il cavallo e4."],
   ['Qe7',"Unica: 4...Nf6?? 5.Nc6+ scopre la donna e la vince."],
   ['Qxe4',"Il Bianco prende il cavallo."],
   ['d6',"Attacca il cavallo e5 inchiodato."],
   ['d4',"Difende il cavallo."],
   ['dxe5',"Il Nero riprende..."],
   ['dxe5',"...ma il Bianco resta con un pedone in più."]
  ]},
  {n:'Gambetto Stafford: come difendersi col Bianco', at:4, moves:[
   ['Nxe5',"Il Bianco prende."],
   ['Nc6?!',"Il Gambetto Stafford: un pedone per le trappole."],
   ['Nxc6',"Il Bianco cambia."],
   ['dxc6',"Il Nero apre le linee ai suoi alfieri."],
   ['d3',"Semplice e forte: protegge e4 e non concede niente."],
   ['Bc5',"L'alfiere punta f2."],
   ['Be2',"Sviluppo e preparazione dell'arrocco."],
   ['h5',"Il Nero minaccia ...Ng4: il Bianco deve stare attento a f2 ma è meglio."]
  ]},
  {n:'Trappola Stafford: 5.e5? e la donna persa', at:4, moves:[
   ['Nxe5',"Il Bianco prende."],
   ['Nc6',"Stafford."],
   ['Nxc6',"Cambio."],
   ['dxc6',"Ripresa."],
   ['e5?',"Il Bianco caccia il cavallo: sembra forte."],
   ['Ne4',"Il cavallo va al centro."],
   ['d3',"Attacca il cavallo."],
   ['Bc5!',"Ignora l'attacco e punta f2."],
   ['dxe4??',"Il Bianco prende il cavallo..."],
   ['Bxf2+',"Scacco."],
   ['Ke2',"Il re non ha altre case."],
   ['Bg4+',"Scacco dell'alfiere: il re deve spostarsi."],
   ['Kxf2',"Il re prende l'alfiere."],
   ['Qxd1',"La colonna d era aperta: il Nero vince la donna."]
  ]}
 ]},

{id:'philidor', n:'Philidor, Légal e Partita dell\'Opera', cat:'1.e4 e5', g:0, game:'opera',
 intro:"La Philidor è solida ma passiva. Qui impari soprattutto cosa succede al Nero che gioca ...Bg4 senza sviluppare: due trappole storiche che puoi usare anche tu col Bianco.",
 main:[
  ['e4',"Il pedone al centro."],['e5',"Risposta simmetrica."],
  ['Nf3',"Attacca e5."],
  ['d6',"La Philidor: difende e5 con un pedone. Solido ma chiude l'alfiere f8."],
  ['d4',"Il Bianco attacca subito e5."],
  ['Nf6',"Contrattacco a e4."],
  ['Nc3',"Difende e4."],
  ['Nbd7',"Difesa Hanham: il cavallo difende e5."],
  ['Bc4',"Alfiere verso f7."],
  ['Be7',"Sviluppo."],
  ['O-O',"Arrocco."],
  ['O-O',"Arrocco."],
  ['Re1',"Rinforza e4."],
  ['c6',"Prepara ...b5 o ...Qc7."],
  ['a4',"Impedisce ...b5. Il Bianco ha più spazio."]
 ],
 vars:[
  {n:'Matto di Légal', at:4, moves:[
   ['Bc4',"Alfiere verso f7."],
   ['Bg4',"Inchioda il cavallo alla donna."],
   ['Nc3',"Sviluppo."],
   ['g6?',"Il Nero perde tempo."],
   ['Nxe5!',"Il cavallo prende e lascia la donna in presa!"],
   ['Bxd1??',"Il Nero prende la donna..."],
   ['Bxf7+',"Scacco."],
   ['Ke7',"Unica casa."],
   ['Nd5#',"Matto con tre pezzi minori. Il Nero doveva giocare 5...dxe5 e restare con un pezzo in meno, non prendere la donna."]
  ]},
  {n:"Partita dell'Opera: l'inizio", at:5, moves:[
   ['Bg4?',"Morphy-Brunswick 1858: l'alfiere inchioda il cavallo."],
   ['dxe5',"Il Bianco attacca."],
   ['Bxf3',"Il Nero cambia per non perdere un pedone."],
   ['Qxf3',"La donna riprende ed è attiva."],
   ['dxe5',"Riprende."],
   ['Bc4',"Minaccia Qxf7 matto."],
   ['Nf6',"Para la minaccia."],
   ['Qb3',"Attacco doppio a f7 e b7."],
   ['Qe7',"Difende f7."],
   ['Nc3',"Morphy sviluppa invece di prendere b7: sviluppo prima del materiale."]
  ]}
 ]},

{id:'gdonna', n:'Gambetto di Donna (rifiutato, accettato, Slava)', cat:'1.d4', g:1, game:'reykjavik',
 intro:"Contro 1...d5 il Bianco offre il pedone c4 per allontanare d5 dal centro. Non è un vero sacrificio: se il Nero prende, il Bianco di solito lo recupera.",
 main:[
  ['d4',"Il pedone al centro, protetto dalla donna."],
  ['d5',"Il Nero blocca."],
  ['c4',"Il Gambetto di Donna: attacca d5 dal lato."],
  ['e6',"Rifiutato: il Nero sostiene d5 con un pedone."],
  ['Nc3',"Più pressione su d5."],
  ['Nf6',"Difende d5."],
  ['Bg5',"Inchioda il cavallo f6, difensore di d5."],
  ['Be7',"Toglie l'inchiodatura."],
  ['e3',"Libera l'alfiere f1."],
  ['O-O',"Arrocco."],
  ['Nf3',"Sviluppo."],
  ['h6',"Chiede all'alfiere di decidere."],
  ['Bh4',"Mantiene l'inchiodatura."],
  ['b6',"Tartakower: l'alfiere c8 andrà in b7 o e6."],
  ['cxd5',"Il Bianco chiarisce il centro."],
  ['Nxd5',"Il cavallo riprende per cambiare pezzi."],
  ['Bxe7',"Cambio."],
  ['Qxe7',"Riprende."],
  ['Nxd5',"Altro cambio."],
  ['exd5',"Pedone in d5: il Nero libera l'alfiere c8."],
  ['Rc1',"La torre sulla colonna c, contro il pedone c7."],
  ['Be6',"Sviluppo. Fischer-Spassky 1972, partita 6, arrivò proprio qui."]
 ],
 vars:[
  {n:'Accettato: 2...dxc4', at:3, moves:[
   ['dxc4',"Il Nero prende senza provare a tenerlo."],
   ['Nf3',"Sviluppo: il Bianco non ha fretta di riprendere."],
   ['Nf6',"Sviluppo."],
   ['e3',"Libera l'alfiere per riprendere c4."],
   ['e6',"Il Nero libera il suo alfiere."],
   ['Bxc4',"Pedone recuperato."],
   ['c5',"Il Nero attacca il centro."],
   ['O-O',"Arrocco."],
   ['a6',"Prepara ...b5 con tempo sull'alfiere."]
  ]},
  {n:'Slava: 2...c6', at:3, moves:[
   ['c6',"Difende d5 tenendo libero l'alfiere c8."],
   ['Nf3',"Sviluppo."],
   ['Nf6',"Sviluppo."],
   ['Nc3',"Più pressione su d5."],
   ['dxc4',"Ora il Nero prende: ...b5 potrebbe difenderlo."],
   ['a4',"Impedisce ...b5."],
   ['Bf5',"L'alfiere esce prima di ...e6."],
   ['e3',"Prepara Bxc4."],
   ['e6',"Struttura solida."],
   ['Bxc4',"Pedone recuperato."],
   ['Bb4',"Inchioda il cavallo c3."]
  ]},
  {n:"Trappola dell'Elefante", at:6, moves:[
   ['Bg5',"Inchioda il cavallo f6."],
   ['Nbd7',"Sembra che il cavallo d5 sia difeso male..."],
   ['cxd5',"Cambio."],
   ['exd5',"Ripresa."],
   ['Nxd5??',"Il Bianco prende il pedone: pensa che il cavallo f6 sia inchiodato. Non lo è!"],
   ['Nxd5!',"Il Nero lascia la donna..."],
   ['Bxd8',"Il Bianco prende la donna."],
   ['Bb4+',"Scacco: l'unica parata costa la donna."],
   ['Qd2',"Parata."],
   ['Bxd2+',"Il Nero recupera la donna."],
   ['Kxd2',"Il re riprende."],
   ['Kxd8',"Il Nero ha un pezzo in più. Lezione: un'inchiodatura sulla donna non è assoluta."]
  ]}
 ]},

{id:'londra', n:'Sistema Londra', cat:'1.d4', g:0,
 intro:"Stessa struttura quasi contro tutto: d4, Bf4, e3, c3, Nbd2. Poca teoria e piani chiari: il cavallo in e5 e l'attacco sul lato di re.",
 main:[
  ['d4',"Il pedone al centro."],
  ['d5',"Il Nero blocca."],
  ['Bf4',"Il Londra: l'alfiere esce prima di e3, così non resta chiuso."],
  ['Nf6',"Sviluppo."],
  ['e3',"Sostiene d4 e libera l'alfiere f1."],
  ['e6',"Struttura solida."],
  ['Nf3',"Sviluppo."],
  ['c5',"Il Nero attacca d4."],
  ['c3',"La piramide c3-d4-e3: il centro è solidissimo."],
  ['Nc6',"Più pressione su d4."],
  ['Nbd2',"Il cavallo va in d2 per sostenere e4 o f3."],
  ['Bd6',"Offre il cambio dell'alfiere f4."],
  ['Bg3',"Il Bianco tiene l'alfiere: se il Nero cambia, si apre la colonna h."],
  ['O-O',"Arrocco."],
  ['Bd3',"Alfiere puntato verso h7."],
  ['b6',"L'alfiere c8 andrà in b7."],
  ['Ne5',"Il cavallo occupa e5: base dell'attacco al lato di re."]
 ],
 vars:[
  {n:'Contro il fianchetto: 1...Nf6 2.Bf4 g6', at:1, moves:[
   ['Nf6',"Il Nero non mette il pedone in d5."],
   ['Bf4',"Il Londra si gioca lo stesso."],
   ['g6',"Il Nero prepara l'alfiere in g7."],
   ['e3',"Struttura del Londra."],
   ['Bg7',"Fianchetto."],
   ['Nf3',"Sviluppo."],
   ['O-O',"Arrocco."],
   ['Be2',"Contro ...g6 l'alfiere sta meglio in e2."],
   ['d6',"Il Nero prepara ...e5."],
   ['h3',"Dà all'alfiere f4 la ritirata in h2."]
  ]},
  {n:'Attenzione a ...Qb6: il pedone b2', at:9, moves:[
   ['Qb6',"La donna attacca b2."],
   ['Qb3',"Il Bianco oppone la donna."],
   ['c4',"Il Nero attacca la donna."],
   ['Qc2',"La donna si ritira; b2 è salvo."],
   ['Nc6',"Sviluppo: posizione normale."]
  ]}
 ]},

{id:'indianare', n:'Indiana di Re', cat:'1.d4', g:0, game:null,
 intro:"Il Nero lascia il centro al Bianco, poi lo attacca con ...e5 e lancia i pedoni contro il re bianco. Il Bianco attacca sul lato di donna: corsa fra due attacchi.",
 main:[
  ['d4',"Il pedone al centro."],
  ['Nf6',"Sviluppo che impedisce e4."],
  ['c4',"Più spazio."],
  ['g6',"Prepara il fianchetto."],
  ['Nc3',"Prepara e4."],
  ['Bg7',"L'alfiere sulla grande diagonale."],
  ['e4',"Il Bianco prende tutto il centro."],
  ['d6',"Il Nero controlla e5 e prepara ...e5."],
  ['Nf3',"Sviluppo."],
  ['O-O',"Arrocco."],
  ['Be2',"Variante classica."],
  ['e5',"Il colpo al centro."],
  ['O-O',"Arrocco."],
  ['Nc6',"Pressione su d4."],
  ['d5',"Il Bianco chiude il centro."],
  ['Ne7',"Il cavallo va verso il lato di re."],
  ['Ne1',"Prepara f3 e l'attacco sul lato di donna con c5."],
  ['Nd7',"Prepara ...f5."],
  ['Be3',"Sviluppo."],
  ['f5',"Il Nero attacca e4: l'attacco sul lato di re comincia."],
  ['f3',"Sostiene e4."],
  ['f4',"Il Nero chiude e prepara ...g5-g4."],
  ['Bf2',"L'alfiere si ritira."],
  ['g5',"I pedoni avanzano verso il re bianco."]
 ],
 vars:[
  {n:'Sämisch: 5.f3', at:8, moves:[
   ['f3',"Il Bianco rinforza e4 e prepara Be3, Qd2."],
   ['O-O',"Arrocco."],
   ['Be3',"Sviluppo."],
   ['e5',"Colpo al centro."],
   ['d5',"Il Bianco chiude."]
  ]}
 ]},

{id:'budapest', n:'Gambetto Budapest', cat:'1.d4', g:1, game:null,
 intro:"Gambetto a sorpresa contro 1.d4: il Nero di solito recupera il pedone e5 con pezzi attivi, e c'è una trappola famosa.",
 main:[
  ['d4',"Il pedone al centro."],
  ['Nf6',"Sviluppo."],
  ['c4',"Più spazio."],
  ['e5',"Il Budapest: il Nero offre il pedone."],
  ['dxe5',"Il Bianco prende."],
  ['Ng4',"Il cavallo attacca e5."],
  ['Nf3',"Difende e5."],
  ['Bc5',"L'alfiere punta f2."],
  ['e3',"Chiude la diagonale."],
  ['Nc6',"Più pressione su e5."],
  ['Be2',"Sviluppo."],
  ['Ngxe5',"Il Nero recupera il pedone."],
  ['Nxe5',"Cambio."],
  ['Nxe5',"Il cavallo nero è attivo al centro."]
 ],
 vars:[
  {n:'Trappola di Kieninger', at:6, moves:[
   ['Bf4',"Il Bianco difende e5 con l'alfiere."],
   ['Nc6',"Più pressione su e5."],
   ['Nf3',"Ancora un difensore."],
   ['Bb4+',"Scacco."],
   ['Nbd2',"Parata naturale."],
   ['Qe7',"La donna attacca e5 e prepara la trappola."],
   ['a3',"Il Bianco attacca l'alfiere."],
   ['Ngxe5',"Il Nero recupera il pedone."],
   ['axb4??',"Il Bianco prende l'alfiere..."],
   ['Nd3#',"Matto soffocato: il pedone e2 è inchiodato dalla donna e7."]
  ]}
 ]},

{id:'viennese', n:'Gambetto Viennese', cat:'1.e4 e5', g:1, game:null,
 intro:"Prima Nc3, poi f4: le idee del Gambetto di Re, ma con il cavallo che controlla d5 e il re bianco meno esposto. Il Nero risponde meglio al centro con ...d5.",
 main:[
  ['e4',"Il pedone al centro."],
  ['e5',"Risposta simmetrica."],
  ['Nc3',"La Viennese: il cavallo controlla d5 e lascia libero il pedone f per f4."],
  ['Nf6',"Sviluppo e attacco a e4."],
  ['f4',"Il gambetto: il Bianco attacca e5 e vuole aprire la colonna f."],
  ['d5',"La risposta migliore: contrattacco al centro invece di prendere f4."],
  ['fxe5',"Il Bianco prende e5 e caccia il cavallo f6."],
  ['Nxe4',"Il cavallo salta in e4, al centro e attivo."],
  ['Nf3',"Sviluppo: difende e5 e prepara d4."],
  ['Be7',"Sviluppo tranquillo, prepara l'arrocco."],
  ['d4',"Il Bianco ha più spazio al centro con e5 e d4."],
  ['O-O',"Il re nero al sicuro."],
  ['Bd3',"Attacca il cavallo e4 e punta verso h7."],
  ['f5',"Il Nero sostiene il cavallo e4: posizione equilibrata, il Bianco ha spazio, il Nero pezzi attivi."]
 ],
 vars:[
  {n:'Il Nero accetta: 3...exf4', at:5, moves:[
   ['exf4',"Il Nero prende il pedone."],
   ['e5',"Il Bianco caccia il cavallo con tempo."],
   ['Ng8',"Il cavallo torna a casa: l'unica casa sicura."],
   ['Nf3',"Sviluppo: il Bianco ha spazio e un pezzo in più sviluppato."],
   ['d6',"Il Nero attacca e5 per liberarsi."],
   ['d4',"Il Bianco sostiene il centro: in cambio del pedone ha centro e sviluppo."]
  ]}
 ]},

{id:'danese', n:'Gambetto Danese', cat:'1.e4 e5', g:1, game:null,
 intro:"Il Bianco regala due pedoni per due alfieri che sparano su f7 e g7 e un grande vantaggio di sviluppo. Pericolosissimo se il Nero è avido: la difesa migliore è restituire con ...d5.",
 main:[
  ['e4',"Il pedone al centro."],
  ['e5',"Risposta simmetrica."],
  ['d4',"Il Bianco apre subito il centro."],
  ['exd4',"Il Nero prende."],
  ['c3',"Il Danese: il Bianco offre un altro pedone."],
  ['dxc3',"Il Nero accetta."],
  ['Bc4',"Il Bianco offre anche il terzo: sviluppo prima del materiale."],
  ['cxb2',"Il Nero prende ancora: ha due pedoni in più."],
  ['Bxb2',"Ora due alfieri puntano su f7 e g7: il Bianco è molto avanti nello sviluppo."],
  ['d5',"La difesa giusta: il Nero restituisce un pedone per aprire il gioco e cambiare pezzi."],
  ['Bxd5',"Il Bianco prende e attacca b7 e f7."],
  ['Nf6',"Sviluppo con attacco all'alfiere d5."],
  ['Bxf7+',"Il Bianco prende f7 con scacco per aprire la colonna d."],
  ['Kxf7',"Il re riprende."],
  ['Qxd8',"Il Bianco prende la donna: sembra vincere..."],
  ['Bb4+',"...ma lo scacco di alfiere rimette tutto a posto."],
  ['Qd2',"L'unica parata."],
  ['Bxd2+',"Il Nero recupera la donna."],
  ['Nxd2',"Materiale pari e donne cambiate: l'attacco bianco è sparito e il Nero sta bene. Morale: contro il Danese restituisci con ...d5 e cambia i pezzi."]
 ],
 vars:[
  {n:'Il Nero tiene i pedoni: 5...d6', at:9, moves:[
   ['d6',"Il Nero difende e tiene i due pedoni in più."],
   ['Qb3',"Donna e alfiere attaccano f7 insieme."],
   ['Qd7',"La donna difende f7 lungo la settima traversa."],
   ['Nc3',"Altro pezzo in gioco: il Bianco ha un enorme vantaggio di sviluppo, il Nero deve difendersi con precisione."]
  ]},
  {n:'Rifiutare con 3...d5', at:5, moves:[
   ['d5',"Il Nero non prende c3 e contrattacca al centro."],
   ['exd5',"Il Bianco prende."],
   ['Qxd5',"La donna riprende ed è forte al centro."],
   ['cxd4',"Il Bianco recupera il pedone."],
   ['Nc6',"Sviluppo con attacco a d4."],
   ['Nf3',"Difende d4."],
   ['Bg4',"Inchioda il cavallo che difende d4."],
   ['Be2',"Toglie l'inchiodatura: posizione equilibrata, il Bianco ha un pedone isolato in d4."]
  ]}
 ]},

{id:'pirc', n:'Difesa Pirc', cat:'1.e4, altre', g:0, game:'kasparov',
 intro:"Il Nero lascia il centro al Bianco e lo attacca dopo con l'alfiere g7, ...c5, ...e5 o ...b5. Apertura elastica, ma bisogna sapere quando colpire.",
 main:[
  ['e4',"Il pedone al centro."],
  ['d6',"La Pirc: un passo piccolo, prepara ...Nf6 senza farsi cacciare da e5."],
  ['d4',"Il Bianco prende tutto il centro."],
  ['Nf6',"Attacca e4."],
  ['Nc3',"Difende e4 sviluppando."],
  ['g6',"Prepara l'alfiere in fianchetto su g7, contro il centro bianco."],
  ['Be3',"Piano aggressivo: Be3, Qd2 e poi Bh6 per cambiare l'alfiere g7."],
  ['Bg7',"Il fianchetto."],
  ['Qd2',"La donna sostiene Bh6 e prepara l'arrocco lungo."],
  ['c6',"Prepara ...b5: il Nero attaccherà sul lato di donna, dove il Bianco vuole arroccare."],
  ['f3',"Difende e4 e prepara g4-h4: attacco di pedoni sul re nero."],
  ['b5',"Il Nero guadagna spazio e minaccia ...b4 contro il cavallo c3."],
  ['Nge2',"Sviluppo flessibile: il cavallo può andare in c1-b3 o g3."],
  ['Nbd7',"Prepara ...e5 o ...c5 per colpire il centro: partita a doppio taglio."]
 ],
 vars:[
  {n:'Attacco Austriaco: 4.f4', at:6, moves:[
   ['f4',"Il Bianco prende ancora più centro, minacciando e5."],
   ['Bg7',"Il fianchetto."],
   ['Nf3',"Sviluppo e sostegno a e5."],
   ['O-O',"Il Nero arrocca."],
   ['Bd3',"L'alfiere punta verso h7 e difende e4."],
   ['Na6',"Il cavallo va verso c5 o b4 per colpire il centro."],
   ['O-O',"Il Bianco arrocca."],
   ['c5',"Il Nero colpisce d4: bisogna rompere il centro prima che avanzi."],
   ['d5',"Il Bianco chiude con spazio: il Nero gioca sul lato di donna con ...Rb8 e ...b5."]
  ]}
 ]},

{id:'nimzo', n:'Nimzo-Indiana', cat:'1.d4', g:0, game:null,
 intro:"L'alfiere inchioda il cavallo c3 per controllare e4. Il Nero è spesso disposto a cambiare l'alfiere col cavallo per rovinare i pedoni bianchi.",
 main:[
  ['d4',"Il pedone al centro."],
  ['Nf6',"Sviluppo: controlla e4."],
  ['c4',"Più spazio e pressione su d5."],
  ['e6',"Apre la diagonale all'alfiere f8."],
  ['Nc3',"Il Bianco prepara e4."],
  ['Bb4',"La Nimzo-Indiana: l'inchiodatura impedisce e4."],
  ['e3',"Variante Rubinstein: solida, il Bianco sviluppa e arrocca."],
  ['O-O',"Il re al sicuro."],
  ['Bd3',"Sviluppo verso il lato di re."],
  ['d5',"Il Nero prende la sua parte di centro."],
  ['Nf3',"Sviluppo."],
  ['c5',"Colpisce d4."],
  ['O-O',"Il Bianco arrocca."],
  ['Nc6',"Più pressione su d4."],
  ['a3',"Chiede all'alfiere b4 di decidere."],
  ['Bxc3',"Il Nero cambia: il Bianco avrà la coppia degli alfieri ma pedoni doppiati."],
  ['bxc3',"Riprende verso il centro."],
  ['dxc4',"Il Nero apre il gioco."],
  ['Bxc4',"L'alfiere riprende."],
  ['Qc7',"Prepara ...e5: il Nero contesta il centro. Il Bianco ha gli alfieri, il Nero una struttura migliore."]
 ],
 vars:[
  {n:'Variante classica: 4.Qc2', at:6, moves:[
   ['Qc2',"La donna controlla e4 e permette di riprendere in c3 senza doppiare i pedoni."],
   ['O-O',"Il re al sicuro."],
   ['a3',"Chiede all'alfiere di decidere."],
   ['Bxc3+',"Il Nero cambia."],
   ['Qxc3',"La donna riprende: struttura sana e coppia degli alfieri."],
   ['b6',"Prepara ...Bb7 per controllare e4 dall'altro lato."],
   ['Bg5',"Inchioda il cavallo f6."],
   ['Bb7',"L'alfiere sulla grande diagonale: lotta per la casa e4."]
  ]}
 ]},

{id:'grunfeld', n:'Grünfeld', cat:'1.d4', g:0, game:null,
 intro:"Il Nero lascia al Bianco un grande centro di pedoni per poi demolirlo con l'alfiere g7, ...c5 e i pezzi.",
 main:[
  ['d4',"Il pedone al centro."],
  ['Nf6',"Sviluppo."],
  ['c4',"Più spazio."],
  ['g6',"Prepara il fianchetto."],
  ['Nc3',"Prepara e4."],
  ['d5',"La Grünfeld: il Nero sfida subito il centro."],
  ['cxd5',"Variante di cambio: il Bianco prende."],
  ['Nxd5',"Il cavallo riprende."],
  ['e4',"Caccia il cavallo e costruisce il centro."],
  ['Nxc3',"Il Nero cambia i cavalli."],
  ['bxc3',"Il Bianco ha un centro enorme: c3, d4, e4."],
  ['Bg7',"L'alfiere punta già su d4 e c3."],
  ['Nf3',"Sviluppo: difende d4."],
  ['c5',"Seconda leva contro d4: il Nero attacca il centro da ogni lato."],
  ['Rb1',"La torre va sulla colonna b, contro b7, e si toglie dalla diagonale dell'alfiere g7."],
  ['O-O',"Il re al sicuro."],
  ['Be2',"Sviluppo."],
  ['cxd4',"Il Nero apre la colonna c."],
  ['cxd4',"Il Bianco riprende: centro ancora intatto."],
  ['Qa5+',"Scacco: la donna punta il pedone a2."],
  ['Bd2',"Para lo scacco."],
  ['Qxa2',"Il Nero prende un pedone."],
  ['O-O',"Il Bianco ha dato il pedone a2 per sviluppo e un centro forte: gioco dinamico per entrambi."]
 ],
 vars:[
  {n:'Sistema russo: 4.Nf3 e 5.Qb3', at:6, moves:[
   ['Nf3',"Sviluppo prima di decidere."],
   ['Bg7',"Il fianchetto."],
   ['Qb3',"La donna attacca d5."],
   ['dxc4',"Il Nero cede il centro: lo attaccherà con i pezzi."],
   ['Qxc4',"La donna riprende."],
   ['O-O',"Il re al sicuro."],
   ['e4',"Il Bianco ha il centro ideale: il Nero lo attaccherà con ...Bg4, ...Nc6 o ...a6 e ...b5."]
  ]}
 ]},

{id:'olandese', n:'Olandese', cat:'1.d4', g:0, game:'lasker',
 intro:"...f5 controlla e4 e prepara l'attacco sul lato di re. Apertura combattiva, ma il pedone f5 indebolisce un po' il re nero.",
 main:[
  ['d4',"Il pedone al centro."],
  ['f5',"L'Olandese: il Nero controlla e4 con un pedone."],
  ['g3',"Il Bianco prepara il fianchetto: l'alfiere g2 punterà su e4 e sulla diagonale lunga."],
  ['Nf6',"Sviluppo: anche il cavallo controlla e4."],
  ['Bg2',"Il fianchetto."],
  ['e6',"Libera l'alfiere f8."],
  ['Nf3',"Sviluppo."],
  ['Be7',"Prepara l'arrocco."],
  ['O-O',"Il Bianco arrocca."],
  ['O-O',"Anche il Nero."],
  ['c4',"Più spazio al centro."],
  ['d6',"Prepara ...e5 e libera la casa e8 per la donna."],
  ['Nc3',"Prepara e4."],
  ['Qe8',"Idea tipica: la donna va in h5 o g6 per l'attacco sul lato di re."]
 ],
 vars:[
  {n:'Gambetto Staunton: 2.e4', at:2, moves:[
   ['e4',"Il Bianco offre subito un pedone per sviluppo rapido e attacco."],
   ['fxe4',"Il Nero accetta."],
   ['Nc3',"Attacca e4."],
   ['Nf6',"Difende e4."],
   ['Bg5',"Inchioda il cavallo f6: il Bianco recupererà e4 o attaccherà con f3."]
  ]},
  {n:'Trappola con 2.Bg5', at:2, moves:[
   ['Bg5',"L'alfiere esce subito."],
   ['h6',"Il Nero lo caccia."],
   ['Bh4',"L'alfiere resta sulla diagonale."],
   ['g5',"Il Nero insiste e indebolisce il suo re."],
   ['Bg3',"L'alfiere si ritira."],
   ['f4',"Attacca l'alfiere."],
   ['e3',"Il Bianco apre la diagonale alla donna."],
   ['h5',"Il Nero insiste con i pedoni."],
   ['Bd3',"L'alfiere punta g6."],
   ['Rh6??',"Il Nero difende g6... ma la diagonale e8-h5 è aperta."],
   ['Qxh5+',"La donna si sacrifica con scacco."],
   ['Rxh5',"La torre prende."],
   ['Bg6#',"Matto: i pedoni f e g avanzati hanno lasciato il re senza difesa."]
  ]}
 ]},

{id:'benko', n:'Gambetto Benko', cat:'1.d4', g:1, game:null,
 intro:"Il Nero dà un pedone per le colonne a e b aperte e una pressione lunga sul lato di donna. Spesso il Nero gioca bene anche il finale col pedone in meno.",
 main:[
  ['d4',"Il pedone al centro."],
  ['Nf6',"Sviluppo."],
  ['c4',"Più spazio."],
  ['c5',"Il Nero attacca d4."],
  ['d5',"Il Bianco avanza e prende spazio."],
  ['b5',"Il Benko: il Nero offre il pedone b."],
  ['cxb5',"Il Bianco accetta."],
  ['a6',"Il Nero offre anche il pedone a per aprire le colonne."],
  ['bxa6',"Il Bianco prende."],
  ['Bxa6',"L'alfiere riprende: colonne a e b aperte per le torri nere."],
  ['Nc3',"Sviluppo."],
  ['d6',"Prepara il fianchetto e ...Nbd7."],
  ['e4',"Il Bianco prende il centro."],
  ['Bxf1',"Cambio degli alfieri: il re bianco perde l'arrocco."],
  ['Kxf1',"Il re riprende."],
  ['g6',"Prepara l'alfiere g7, che spara lungo la diagonale verso b2."],
  ['g3',"Il Bianco prepara Kg2: un arrocco fatto a mano."],
  ['Bg7',"Il fianchetto."],
  ['Kg2',"Il re al sicuro."],
  ['O-O',"Il Nero arrocca."],
  ['Nf3',"Sviluppo."],
  ['Nbd7',"Piano tipico: ...Qa5, ...Rfb8 e pressione su a2 e b2. Il pedone in meno vale l'iniziativa."]
 ],
 vars:[
  {n:'Restituire il pedone: 5.b6', at:8, moves:[
   ['b6',"Il Bianco restituisce il pedone per non aprire la colonna a."],
   ['Qxb6',"La donna riprende."],
   ['Nc3',"Sviluppo."],
   ['d6',"Sviluppo calmo: il Nero ha comunque un buon gioco sul lato di donna."],
   ['e4',"Il Bianco prende il centro."],
   ['g6',"Fianchetto: l'alfiere g7 premerà su b2."]
  ]}
 ]},

{id:'inglese', n:'Inglese', cat:'1.c4', g:0, game:null,
 intro:"Il Bianco controlla d5 dal lato. Con 1...e5 è una Siciliana a colori invertiti, con un tempo in più per il Bianco.",
 main:[
  ['c4',"L'Inglese: controlla d5 senza occuparlo."],
  ['e5',"Il Nero prende il centro."],
  ['Nc3',"Altro controllo su d5."],
  ['Nf6',"Sviluppo."],
  ['Nf3',"Attacca e5."],
  ['Nc6',"Difende e5: quattro cavalli."],
  ['g3',"Prepara il fianchetto: l'alfiere g2 punterà su d5 e b7."],
  ['d5',"Il Nero si prende il centro."],
  ['cxd5',"Il Bianco cambia."],
  ['Nxd5',"Il cavallo riprende."],
  ['Bg2',"Il fianchetto: l'alfiere attacca il cavallo d5."],
  ['Nb6',"Il cavallo si ritira e non si fa cambiare."],
  ['O-O',"Il Bianco arrocca."],
  ['Be7',"Sviluppo, prepara l'arrocco."],
  ['d3',"Solido: apre l'alfiere c1."],
  ['O-O',"Il Nero arrocca."],
  ['a3',"Prepara b4: il Bianco attacca sul lato di donna, come il Nero nella Siciliana."]
 ],
 vars:[
  {n:'Sistema Botvinnik', at:3, moves:[
   ['Nc6',"Sviluppo."],
   ['g3',"Prepara il fianchetto."],
   ['g6',"Anche il Nero fa il fianchetto."],
   ['Bg2',"L'alfiere controlla d5."],
   ['Bg7',"Lo stesso per il Nero."],
   ['d3',"Apre l'alfiere c1."],
   ['d6',"Lo stesso."],
   ['e4',"Il Sistema Botvinnik: c4 ed e4 stringono la casa d5."]
  ]}
 ]}
];

// Linee senza commento mossa per mossa (solo idea): si possono comunque allenare.
window.BASIC = [];

window.GAMES = [
 {id:'opera', t:"Partita dell'Opera", p:'Morphy – Duca di Brunswick e Conte Isouard', y:'Parigi 1858',
  m:"1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3 Qe7 8.Nc3 c6 9.Bg5 b5 10.Nxb5 cxb5 11.Bxb5+ Nbd7 12.O-O-O Rd8 13.Rxd7 Rxd7 14.Rd1 Qe6 15.Bxd7+ Nxd7 16.Qb8+ Nxb8 17.Rd8#",
  note:"Lezione perfetta di sviluppo: Morphy porta fuori tutti i pezzi mentre il Nero ha torre h8 e alfiere f8 ancora a casa.",
  notes:{9:"La donna riprende: il Bianco è già avanti nello sviluppo.",13:"Attacco doppio a f7 e b7.",15:"Morphy non prende b7: sviluppa prima.",19:"Sacrificio del cavallo per aprire linee contro il re nero ancora al centro.",21:"Scacco: il cavallo che para resterà inchiodato.",23:"Arrocco lungo: la torre entra subito sulla colonna d.",25:"Un'altra torre data per tenere aperta la colonna.",31:"Sacrificio di donna: il cavallo deve prenderla.",33:"Matto con torre e alfiere."}},
 {id:'legal', t:'Matto di Légal', p:'Légal – Saint Brie', y:'Parigi, circa 1750',
  m:"1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5 Bxd1 6.Bxf7+ Ke7 7.Nd5#",
  note:"Il Bianco lascia la donna per dare matto con i pezzi minori.",
  notes:{9:"Il cavallo lascia la donna in presa: l'inchiodatura era solo apparente.",10:"Il Nero prende la donna: errore decisivo.",13:"Matto con tre pezzi minori."}},
 {id:'immortale', t:"L'Immortale", p:'Anderssen – Kieseritzky', y:'Londra 1851',
  m:"1.e4 e5 2.f4 exf4 3.Bc4 Qh4+ 4.Kf1 b5 5.Bxb5 Nf6 6.Nf3 Qh6 7.d3 Nh5 8.Nh4 Qg5 9.Nf5 c6 10.g4 Nf6 11.Rg1 cxb5 12.h4 Qg6 13.h5 Qg5 14.Qf3 Ng8 15.Bxf4 Qf6 16.Nc3 Bc5 17.Nd5 Qxb2 18.Bd6 Bxg1 19.e5 Qxa1+ 20.Ke2 Na6 21.Nxg7+ Kd8 22.Qf6+ Nxf6 23.Be7#",
  note:"Gambetto di Re: Anderssen sacrifica alfiere, due torri e donna. Lo sviluppo conta più del materiale.",
  notes:{5:"Il Gambetto di Re dell'alfiere.",21:"Rg1: Anderssen lascia l'alfiere b5 e prepara h4 per cacciare la donna nera.",35:"Bd6!: lascia anche le torri, ma i pezzi bianchi chiudono il re nero.",37:"Il pedone e5 toglie la casa f6 alla donna nera.",43:"Sacrificio di donna.",45:"Matto con i pezzi minori."}},
 {id:'sempreverde', t:'La Sempreverde', p:'Anderssen – Dufresne', y:'Berlino 1852',
  m:"1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4 Bxb4 5.c3 Ba5 6.d4 exd4 7.O-O d3 8.Qb3 Qf6 9.e5 Qg6 10.Re1 Nge7 11.Ba3 b5 12.Qxb5 Rb8 13.Qa4 Bb6 14.Nbd2 Bb7 15.Ne4 Qf5 16.Bxd3 Qh5 17.Nf6+ gxf6 18.exf6 Rg8 19.Rad1 Qxf3 20.Rxe7+ Nxe7 21.Qxd7+ Kxd7 22.Bf5+ Ke8 23.Bd7+ Kf8 24.Bxe7#",
  note:"Gambetto Evans in azione: il re nero resta al centro e le linee aperte decidono.",
  notes:{7:"Il Gambetto Evans.",21:"L'alfiere a3 impedisce l'arrocco nero.",33:"Sacrificio del cavallo per aprire la colonna e.",37:"Anderssen lascia il cavallo f3: prepara il finale.",41:"Sacrificio di donna.",47:"Matto."}},
 {id:'reti', t:'Miniatura di Réti', p:'Réti – Tartakower', y:'Vienna 1910',
  m:"1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Qd3 e5 6.dxe5 Qa5+ 7.Bd2 Qxe5 8.O-O-O Nxe4 9.Qd8+ Kxd8 10.Bg5+ Kc7 11.Bd8#",
  note:"Caro-Kann: il Nero prende un pezzo di troppo e il Bianco dà matto con sacrificio di donna.",
  notes:{15:"Arrocco lungo: la torre d1 entra in gioco.",16:"Il Nero prende il cavallo: troppa avidità.",17:"Sacrificio di donna.",19:"Scacco doppio: alfiere e torre insieme.",21:"Matto."}},
 {id:'secolo', t:'La Partita del Secolo', p:'Donald Byrne – Bobby Fischer', y:'New York 1956',
  m:"1.Nf3 Nf6 2.c4 g6 3.Nc3 Bg7 4.d4 O-O 5.Bf4 d5 6.Qb3 dxc4 7.Qxc4 c6 8.e4 Nbd7 9.Rd1 Nb6 10.Qc5 Bg4 11.Bg5 Na4 12.Qa3 Nxc3 13.bxc3 Nxe4 14.Bxe7 Qb6 15.Bc4 Nxc3 16.Bc5 Rfe8+ 17.Kf1 Be6 18.Bxb6 Bxc4+ 19.Kg1 Ne2+ 20.Kf1 Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6 24.Qb4 Ra4 25.Qxb6 Nxd1 26.h3 Rxa2 27.Kh2 Nxf2 28.Re1 Rxe1 29.Qd8+ Bf8 30.Nxe1 Bd5 31.Nf3 Ne4 32.Qb8 b5 33.h4 h5 34.Ne5 Kg7 35.Kg1 Bc5+ 36.Kf1 Ng3+ 37.Ke1 Bb4+ 38.Kd1 Bb3+ 39.Kc1 Ne2+ 40.Kb1 Nc3+ 41.Kc1 Rc2#",
  note:"Fischer, 13 anni, sacrifica la donna e coordina i pezzi minori fino al matto.",
  notes:{22:"Il cavallo va in a4: comincia la combinazione.",26:"Il cavallo prende e4 sfruttando l'inchiodatura.",34:"Be6!!: Fischer lascia la donna.",38:"Il mulino: scacchi di cavallo e alfiere che raccolgono materiale.",82:"Matto con torre, alfieri e cavallo."}},
 {id:'steinitz', t:"Il capolavoro di Hastings", p:"Steinitz – von Bardeleben", y:"Hastings 1895",
  m:"1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Nc3 d5 8.exd5 Nxd5 9.O-O Be6 10.Bg5 Be7 11.Bxd5 Bxd5 12.Nxd5 Qxd5 13.Bxe7 Nxe7 14.Re1 f6 15.Qe2 Qd7 16.Rac1 c6 17.d5 cxd5 18.Nd4 Kf7 19.Ne6 Rhc8 20.Qg4 g6 21.Ng5+ Ke8 22.Rxe7+ Kf8 23.Rf7+ Kg8 24.Rg7+ Kh8 25.Rxh7+",
  note:"Giuoco Piano con c3 e d4: il re nero resta al centro e Steinitz lo attacca con una torre che nessuno può prendere.",
  notes:{9:"Il piano classico: c3 e d4 per un grande centro.",27:"Torre sulla colonna e: il cavallo e7 è inchiodato davanti al re.",33:"Sacrificio di pedone: libera la casa d4 per il cavallo.",37:"Il cavallo entra in e6, nel cuore della posizione nera.",43:"La mossa famosa: la torre non si può prendere. Se la donna prende, Rxc8+ vince un pezzo; se il re prende, Re1+ e l'attacco vince.",45:"La torre dà scacco davanti al re senza farsi prendere. Non può fermarsi: il Nero minaccia Rxc1.",49:"Von Bardeleben lasciò la sala senza abbandonare e perse per tempo. Steinitz mostrò poi il matto: 25...Kg8 26.Rg7+ Kh8 27.Qh4+ Kxg7 28.Qh7+ Kf8 29.Qh8+ Ke7 30.Qg7+ Ke8 31.Qg8+ Ke7 32.Qf7+ Kd8 33.Qf8+ Qe8 34.Nf7+ Kd7 35.Qd6#."}},
 {id:'lasker', t:"La caccia al re", p:"Edward Lasker – George Thomas", y:"Londra 1912",
  m:"1.d4 e6 2.Nf3 f5 3.Nc3 Nf6 4.Bg5 Be7 5.Bxf6 Bxf6 6.e4 fxe4 7.Nxe4 b6 8.Ne5 O-O 9.Bd3 Bb7 10.Qh5 Qe7 11.Qxh7+ Kxh7 12.Nxf6+ Kh6 13.Neg4+ Kg5 14.h4+ Kf4 15.g3+ Kf3 16.Be2+ Kg2 17.Rh2+ Kg1 18.Kd2#",
  note:"Olandese: il Bianco sacrifica la donna e porta il re nero da g8 fino a g1, dove riceve matto.",
  notes:{20:"Errore: con 10...Bxe5 il Nero era a posto e vinceva anche un pedone.",21:"Sacrificio di donna: il re è costretto a uscire.",23:"Scacco doppio di cavallo e alfiere: il re deve avanzare.",25:"Ogni scacco spinge il re più avanti, verso il campo bianco.",33:"Il re nero è arrivato in prima traversa.",35:"Matto con una mossa di re! Anche l'arrocco lungo dava matto."}},
 {id:'oro', t:"La pioggia d'oro", p:"Levitsky – Marshall", y:"Breslavia 1912",
  m:"1.d4 e6 2.e4 d5 3.Nc3 c5 4.Nf3 Nc6 5.exd5 exd5 6.Be2 Nf6 7.O-O Be7 8.Bg5 O-O 9.dxc5 Be6 10.Nd4 Bxc5 11.Nxe6 fxe6 12.Bg4 Qd6 13.Bh3 Rae8 14.Qd2 Bb4 15.Bxf6 Rxf6 16.Rad1 Qc5 17.Qe2 Bxc3 18.bxc3 Qxc3 19.Rxd5 Nd4 20.Qh5 Ref8 21.Re5 Rh6 22.Qg5 Rxh3 23.Rc5 Qg3",
  note:"Francese: Marshall chiude con una delle mosse più famose della storia, la donna in presa tre volte. Secondo Marshall, il pubblico lanciò monete d'oro sulla scacchiera.",
  notes:{6:"Contrattacco immediato al centro.",22:"Il Nero riprende verso il centro e apre la colonna f per le torri.",37:"Il Bianco prende un pedone, ma i pezzi neri sono più attivi.",39:"Errore: la donna si allontana dalla difesa del re.",44:"La torre prende l'alfiere: se gxh3, Nf3+ attacca re e donna insieme.",46:"La donna si mette dove tre pezzi possono prenderla, ma ogni cattura perde: hxg3 Ne2#, fxg3 Ne2+ e Rxf1#, Qxg3 Ne2+ e il Nero resta con un pezzo in più. Levitsky abbandona."}},
 {id:'kasparov', t:"L'Immortale di Kasparov", p:"Kasparov – Topalov", y:"Wijk aan Zee 1999",
  m:"1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 c6 6.f3 b5 7.Nge2 Nbd7 8.Bh6 Bxh6 9.Qxh6 Bb7 10.a3 e5 11.O-O-O Qe7 12.Kb1 a6 13.Nc1 O-O-O 14.Nb3 exd4 15.Rxd4 c5 16.Rd1 Nb6 17.g3 Kb8 18.Na5 Ba8 19.Bh3 d5 20.Qf4+ Ka7 21.Rhe1 d4 22.Nd5 Nbxd5 23.exd5 Qd6 24.Rxd4 cxd4 25.Re7+ Kb6 26.Qxd4+ Kxa5 27.b4+ Ka4 28.Qc3 Qxd5 29.Ra7 Bb7 30.Rxb7 Qc4 31.Qxf6 Kxa3 32.Qxa6+ Kxb4 33.c3+ Kxc3 34.Qa1+ Kd2 35.Qb2+ Kd1 36.Bf1 Rd2 37.Rd7 Rxd7 38.Bxc4 bxc4 39.Qxh8 Rd3 40.Qa8 c3 41.Qa4+ Ke1 42.f4 f5 43.Kc1 Rd2 44.Qa7",
  note:"Pirc: Kasparov sacrifica una torre e insegue il re nero da una parte all'altra della scacchiera.",
  notes:{15:"Il Bianco cambia l'alfiere g7, il miglior difensore del Nero.",26:"Il Nero arrocca lungo: il re va sul lato dove si giocherà la partita.",47:"Sacrificio di torre: apre la strada verso il re nero.",49:"La seconda torre dà scacco sulla settima traversa: il re deve uscire.",51:"La donna riprende il pedone con scacco: comincia la caccia.",65:"Il re nero è ormai nel campo bianco, inseguito a ogni mossa.",71:"Mossa silenziosa: l'alfiere attacca la donna in c4.",73:"La torre si offre per deviare la torre nera.",77:"Il Bianco ha la donna contro la torre: la partita è decisa.",87:"Topalov abbandona."}},
 {id:'reykjavik', t:"Fischer e il Gambetto di Donna", p:"Fischer – Spassky", y:"Reykjavík 1972, partita 6",
  m:"1.c4 e6 2.Nf3 d5 3.d4 Nf6 4.Nc3 Be7 5.Bg5 O-O 6.e3 h6 7.Bh4 b6 8.cxd5 Nxd5 9.Bxe7 Qxe7 10.Nxd5 exd5 11.Rc1 Be6 12.Qa4 c5 13.Qa3 Rc8 14.Bb5 a6 15.dxc5 bxc5 16.O-O Ra7 17.Be2 Nd7 18.Nd4 Qf8 19.Nxe6 fxe6 20.e4 d4 21.f4 Qe7 22.e5 Rb8 23.Bc4 Kh8 24.Qh3 Nf8 25.b3 a5 26.f5 exf5 27.Rxf5 Nh7 28.Rcf1 Qd8 29.Qg3 Re7 30.h4 Rbb7 31.e6 Rbc7 32.Qe5 Qe8 33.a4 Qd8 34.R1f2 Qe8 35.R2f3 Qd8 36.Bd3 Qe8 37.Qe4 Nf6 38.Rxf6 gxf6 39.Rxf6 Kg8 40.Bc4 Kh8 41.Qf4",
  note:"Fischer giocava quasi sempre 1.e4: qui sceglie il Gambetto di Donna e lo gioca alla perfezione. Alla fine Spassky applaude insieme al pubblico.",
  notes:{5:"Si passa al Gambetto di Donna rifiutato.",14:"La variante Tartakower, la preferita di Spassky.",28:"Imprecisione: si giocava 14...Qb7.",39:"La mossa chiave: colpisce il centro nero e apre il gioco ai pezzi bianchi.",51:"Si apre la colonna f per le torri bianche.",61:"Il pedone avanzato blocca i pezzi neri.",75:"Sacrificio di qualità che apre il re nero.",81:"Spassky abbandona."}},
 {id:'marshall', t:"L'Attacco Marshall", p:"Capablanca – Marshall", y:"New York 1918",
  m:"1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 O-O 8.c3 d5 9.exd5 Nxd5 10.Nxe5 Nxe5 11.Rxe5 Nf6 12.Re1 Bd6 13.h3 Ng4 14.Qf3 Qh4 15.d4 Nxf2 16.Re2 Bg4 17.hxg4 Bh2+ 18.Kf1 Bg3 19.Rxf2 Qh1+ 20.Ke2 Bxf2 21.Bd2 Bh4 22.Qh3 Rae8+ 23.Kd3 Qf1+ 24.Kc2 Bf2 25.Qf3 Qg1 26.Bd5 c5 27.dxc5 Bxc5 28.b4 Bd6 29.a4 a5 30.axb5 axb4 31.Ra6 bxc3 32.Nxc3 Bb4 33.b6 Bxc3 34.Bxc3 h6 35.b7 Re3 36.Bxf7+",
  note:"Marshall aveva preparato in segreto un gambetto nella Spagnola. Capablanca accetta la sfida, si difende con precisione e vince.",
  notes:{16:"Il gambetto: il Nero dà un pedone per attaccare.",19:"Capablanca prende il pedone e accetta la sfida.",22:"Oggi si gioca 11...c6, più forte.",26:"Comincia l'attacco contro il re bianco.",30:"Sacrificio di cavallo troppo ottimista.",41:"Capablanca completa lo sviluppo: il re bianco andrà al sicuro sul lato di donna.",47:"L'attacco nero è finito: il re bianco è al sicuro e il Bianco ha due pezzi minori in cambio di una torre.",71:"Marshall abbandona."}}
];
