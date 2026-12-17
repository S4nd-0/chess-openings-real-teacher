// Lezioni d'apertura: ogni mossa della linea ha il suo "perché".
// main: [[SAN, commento], ...] dalla posizione iniziale.
// vars: {n: titolo, at: semimosse della linea principale giocate prima di deviare, moves: [[SAN, commento], ...]}
window.LESSONS = [
{id:'italiana', n:'Italiana (Giuoco Piano)', cat:'1.e4 e5', g:0, game:'opera',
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

{id:'spagnola', n:'Spagnola (Ruy Lopez)', cat:'1.e4 e5', g:0,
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

{id:'francese', n:'Francese', cat:'1.e4, altre', g:0,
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

{id:'gdonna', n:'Gambetto di Donna (rifiutato, accettato, Slava)', cat:'1.d4', g:1, game:null,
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
 ]}
];

// Linee senza commento mossa per mossa (solo idea): si possono comunque allenare.
window.BASIC = [
 {id:'viennese', n:'Gambetto Viennese', cat:'1.e4 e5', g:1, m:"1.e4 e5 2.Nc3 Nf6 3.f4 d5 4.fxe5 Nxe4 5.Nf3", intro:"Prima Nc3, poi f4: idee del Gambetto di Re ma con il cavallo che controlla d5."},
 {id:'danese', n:'Gambetto Danese', cat:'1.e4 e5', g:1, m:"1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 d5", intro:"Due pedoni regalati per due alfieri che sparano su f7 e g7. La difesa migliore è restituire con ...d5."},
 {id:'pirc', n:'Difesa Pirc', cat:'1.e4, altre', g:0, m:"1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Be3 Bg7 5.Qd2 c6 6.f3 b5", intro:"Il Nero lascia il centro al Bianco e lo attacca dopo con alfiere g7, ...c5 o ...e5."},
 {id:'nimzo', n:'Nimzo-Indiana', cat:'1.d4', g:0, m:"1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.e3 O-O 5.Bd3 d5 6.Nf3 c5 7.O-O", intro:"L'alfiere inchioda il cavallo c3 per controllare e4."},
 {id:'grunfeld', n:'Grünfeld', cat:'1.d4', g:0, m:"1.d4 Nf6 2.c4 g6 3.Nc3 d5 4.cxd5 Nxd5 5.e4 Nxc3 6.bxc3 Bg7 7.Nf3 c5", intro:"Il Nero lascia al Bianco un grande centro per poi demolirlo."},
 {id:'olandese', n:'Olandese', cat:'1.d4', g:0, m:"1.d4 f5 2.g3 Nf6 3.Bg2 e6 4.Nf3 Be7 5.O-O O-O 6.c4 d6", intro:"...f5 controlla e4 e prepara l'attacco sul lato di re."},
 {id:'benko', n:'Gambetto Benko', cat:'1.d4', g:1, m:"1.d4 Nf6 2.c4 c5 3.d5 b5 4.cxb5 a6 5.bxa6 Bxa6 6.Nc3 d6", intro:"Un pedone per le colonne a e b aperte e pressione lunga sul lato di donna."},
 {id:'inglese', n:'Inglese', cat:'1.c4', g:0, m:"1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.g3 d5 5.cxd5 Nxd5 6.Bg2 Nb6 7.O-O Be7", intro:"Una Siciliana a colori invertiti."}
];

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
  notes:{22:"Il cavallo va in a4: comincia la combinazione.",26:"Il cavallo prende e4 sfruttando l'inchiodatura.",34:"Be6!!: Fischer lascia la donna.",38:"Il mulino: scacchi di cavallo e alfiere che raccolgono materiale.",82:"Matto con torre, alfieri e cavallo."}}
];
