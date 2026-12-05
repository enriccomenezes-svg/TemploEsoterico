/* Artigos da enciclopédia. Links internos: [[id]] ou [[id|texto]]. Itálico: *texto*.
   ano: data aproximada para a linha do tempo (negativo = a.C.). */
window.CATEGORIAS = [
  {id:"tradicoes", nome:"Tradições", desc:"Correntes, escolas e cultos de mistério"},
  {id:"textos", nome:"Textos", desc:"Livros, papiros e corpora"},
  {id:"figuras", nome:"Figuras", desc:"Mestres, autores e iniciados"},
  {id:"simbolos", nome:"Símbolos e conceitos", desc:"Imagens, números e doutrinas"}
];

window.ARTIGOS = [
/* ───────── TRADIÇÕES ───────── */
{id:"hermetismo", t:"Hermetismo", c:"tradicoes", alt:"Hermetica",
 info:[["Origem","Egito greco-romano"],["Período","séc. I–III d.C. (textos filosóficos)"],["Figura tutelar","[[hermes-trismegisto|Hermes Trismegisto]]"],["Textos","[[corpus-hermeticum|Corpus Hermeticum]], Asclépio, [[tabua-esmeralda|Tábua de Esmeralda]]"]],
 ano:150, anoTxt:"Hermetismo filosófico",
 lead:"Conjunto de doutrinas religiosas e filosóficas atribuídas a [[hermes-trismegisto|Hermes Trismegisto]], nascido no Egito sob domínio romano da fusão entre o pensamento grego, sobretudo platônico e estoico, e a religião egípcia.",
 secs:[
  ["Hermética técnica e filosófica","Os estudiosos distinguem dois grupos de escritos. A hermética *técnica* trata de [[astrologia]], [[alquimia]], magia e propriedades ocultas de plantas e pedras. A hermética *filosófica*, reunida no [[corpus-hermeticum|Corpus Hermeticum]] e no Asclépio, ensina o caminho da alma rumo ao conhecimento de Deus. O historiador Garth Fowden mostrou que os dois grupos circulavam nos mesmos ambientes e não podem ser separados de forma rígida."],
  ["Doutrinas centrais","Deus é Mente (*Nous*) e Pai de todas as coisas; o cosmos é sua imagem e o ser humano, imagem do cosmos. A alma desceu através das esferas dos [[sete-planetas|sete planetas]], recebendo de cada uma um vício, e deve subir de volta, despojando-se deles. O ponto culminante é a *gnose*, um conhecimento que transforma quem conhece, descrito no tratado XIII como um novo nascimento. O texto de Nag Hammadi chamado *Discurso sobre a Oitava e a Nona* mostra um discípulo subindo além das sete esferas."],
  ["Renascimento","Em 1463 [[marsilio-ficino|Marsílio Ficino]] traduziu o Corpus para o latim a pedido de Cosme de Médici, interrompendo a tradução de Platão. Hermes passou a ser visto como um sábio antiquíssimo, contemporâneo de Moisés, até que Isaac Casaubon, em 1614, demonstrou pela língua dos textos que eram da era cristã."]
 ],
 ver:["corpus-hermeticum","gnosticismo","neoplatonismo","tabua-esmeralda"],
 fontes:["Garth Fowden, *The Egyptian Hermes*, 1986","Brian Copenhaver, *Hermetica*, 1992","Frances Yates, *Giordano Bruno and the Hermetic Tradition*, 1964"]},

{id:"gnosticismo", t:"Gnosticismo", c:"tradicoes", alt:"do grego gnōsis, conhecimento",
 info:[["Período","séc. II–IV d.C."],["Regiões","Alexandria, Roma, Síria"],["Escolas","setianos, valentinianos, basilidianos"],["Fontes","[[nag-hammadi|Nag Hammadi]], Códice de Berlim, heresiólogos"]],
 ano:140, anoTxt:"Valentino em Roma",
 lead:"Nome moderno para um grupo de movimentos religiosos dos primeiros séculos cristãos que ensinavam a salvação pela *gnose*: o conhecimento da origem divina da alma, aprisionada num mundo criado por um deus inferior.",
 secs:[
  ["O mito","No mito setiano, como no *Apócrifo de João*, o Deus verdadeiro é incognoscível e habita o *Pleroma*, a plenitude dos éons. Sofia, o último éon, gera sem consorte um ser imperfeito, Yaldabaoth, o *demiurgo*. Ignorante do que há acima dele, Yaldabaoth cria o mundo material e os arcontes que o governam, e declara: \"Eu sou um deus ciumento, não há outro além de mim\". Uma centelha de luz roubada de Sofia acaba dentro do ser humano, e o salvador desce para despertá-la."],
  ["Mestres e escolas","Basílides ensinou em Alexandria por volta de 120–140; dele vem o nome [[abraxas|Abraxas]]. Valentino, que quase foi eleito bispo de Roma segundo Tertuliano, fundou a escola mais influente, com um sistema de trinta éons. Os setianos se viam como descendentes de Sete, terceiro filho de Adão."],
  ["Como os conhecemos","Até o século XX, os gnósticos eram conhecidos quase só por seus inimigos: Ireneu de Lyon (*Contra as Heresias*, c. 180), Hipólito e Epifânio. A descoberta da biblioteca de [[nag-hammadi|Nag Hammadi]] em 1945 permitiu lê-los em suas próprias palavras. Hoje muitos estudiosos, como Michael Williams e Karen King, questionam se \"gnosticismo\" descreve uma única religião."]
 ],
 ver:["nag-hammadi","abraxas","hermetismo","neoplatonismo"],
 fontes:["Ireneu de Lyon, *Adversus Haereses*, c. 180","Hans Jonas, *The Gnostic Religion*, 1958","Karen L. King, *What Is Gnosticism?*, 2003"]},

{id:"neoplatonismo", t:"Neoplatonismo", c:"tradicoes", alt:"platonismo tardio",
 info:[["Fundador","[[plotino|Plotino]]"],["Período","séc. III–VI d.C."],["Centros","Roma, Apameia, Atenas, Alexandria"],["Ideias","o Uno, emanação, retorno"]],
 ano:244, anoTxt:"Plotino chega a Roma",
 lead:"Última grande escola da filosofia grega, iniciada por [[plotino|Plotino]] no século III. Concebe toda a realidade como emanação de um princípio absolutamente simples, o Uno, e a vida filosófica como o retorno da alma a ele.",
 secs:[
  ["As três hipóstases","Do Uno, que está além do ser e de todo nome, procede o Intelecto (*Nous*), onde residem as Formas de Platão. Do Intelecto procede a Alma, que anima e ordena o cosmos sensível. Cada nível contempla o anterior e produz o seguinte, como a luz que se afasta do sol. A matéria, no limite extremo, é quase não-ser."],
  ["Filosofia e rito","Plotino buscava a união com o Uno pela contemplação. Seus sucessores divergiram: [[jamblico|Jâmblico]] defendeu que a alma, descida por inteiro no corpo, precisa dos ritos da [[jamblico|teurgia]] e dos [[oraculos-caldeus|Oráculos Caldeus]] para se elevar. Proclo (412–485), em Atenas, sistematizou tudo numa hierarquia vertiginosa de deuses e causas."],
  ["Legado","Pseudo-Dionísio Areopagita levou o esquema neoplatônico à mística cristã; na Renascença, [[marsilio-ficino|Ficino]] traduziu Plotino (1492). A Academia de Atenas perdeu sua renda após o édito de Justiniano em 529, e parte dos filósofos partiu para a Pérsia."]
 ],
 ver:["plotino","jamblico","oraculos-caldeus","hermetismo"],
 fontes:["Plotino, *Enéadas*","Lucas Siorvanes, *Proclus*, 1996","Pierre Hadot, *Plotino ou a simplicidade do olhar*, 1963"]},

{id:"cabala", t:"Cabala", c:"tradicoes", alt:"hebraico qabbalah, tradição recebida",
 info:[["Origem","Provença e Catalunha, séc. XII–XIII"],["Raízes","misticismo da Merkavá, [[sefer-yetzirah|Sefer Yetzirah]]"],["Textos","Bahir, [[zohar|Zohar]]"],["Diagrama","[[arvore-da-vida|Árvore da Vida]]"]],
 ano:1180, anoTxt:"Sefer ha-Bahir, Provença",
 lead:"Tradição mística judaica que interpreta a Torá como expressão da vida interna de Deus, manifestada em dez emanações, as *sefirot*. Seu nome significa \"recebimento\": um saber transmitido de mestre a discípulo.",
 secs:[
  ["Antecedentes","Na Antiguidade tardia, a literatura da *Merkavá* (o carro de Ezequiel) e dos *Hekhalot* (palácios) descrevia a subida do místico pelos sete palácios celestes. O [[sefer-yetzirah|Sefer Yetzirah]] ensinava que o mundo foi criado pelas dez *sefirot* e pelas vinte e duas letras hebraicas."],
  ["Cabala clássica","O *Sefer ha-Bahir* surge na Provença por volta de 1180. Em Girona, Nahmânides e seus colegas desenvolvem a doutrina. Em Castela, por volta de 1280–1290, aparece o [[zohar|Zohar]], obra central da Cabala. Deus em si é *Ein Sof*, o Sem Fim; suas qualidades ativas formam a [[arvore-da-vida|Árvore da Vida]]."],
  ["Safed e depois","Após a expulsão da Espanha (1492), a Cabala floresce em Safed, na Galileia. Isaac Luria (1534–1572) ensina o *tzimtzum* (a contração de Deus para dar lugar ao mundo), a quebra dos vasos e o *tikun*, a reparação confiada à humanidade. Pico della Mirandola e Johannes Reuchlin criaram uma Cabala cristã, que alimentou o ocultismo europeu."]
 ],
 ver:["arvore-da-vida","zohar","sefer-yetzirah","agrippa"],
 fontes:["Gershom Scholem, *As grandes correntes da mística judaica*, 1941","Moshe Idel, *Kabbalah: New Perspectives*, 1988"]},

{id:"alquimia", t:"Alquimia", c:"tradicoes", alt:"árabe al-kīmiyāʾ",
 info:[["Origem","Egito greco-romano, séc. I–IV"],["Fases","grega, árabe, latina"],["Meta","transmutação, [[pedra-filosofal|pedra filosofal]], elixir"],["Autores","[[zosimo|Zósimo]], [[maria-judia|Maria]], Jabir, Paracelso"]],
 ano:300, anoTxt:"Zósimo de Panópolis",
 lead:"Arte de transformar a matéria, sobretudo de converter metais vis em ouro, unida a uma filosofia da natureza e, com frequência, a uma disciplina espiritual. Nasceu no Egito greco-romano e passou pelo mundo islâmico antes de chegar à Europa latina.",
 secs:[
  ["Alexandria","Os primeiros textos gregos, atribuídos a Demócrito (o pseudo-Demócrito), ensinavam receitas de tingir metais. [[maria-judia|Maria, a Judia]] inventou aparelhos de destilação e sublimação; [[zosimo|Zósimo de Panópolis]], por volta de 300, deu à obra uma dimensão visionária. O símbolo do [[ouroboros]] e a fórmula \"um é o todo\" vêm dessa época."],
  ["O mundo islâmico","O corpus atribuído a Jabir ibn Hayyan (séc. IX–X) formulou a teoria de que todos os metais nascem de enxofre e mercúrio em proporções diversas, e introduziu o *iksir*, de onde vem \"elixir\". Al-Razi classificou substâncias e aparelhos com rigor quase experimental."],
  ["Europa latina","A partir de 1144, com a tradução do *Livro da composição da alquimia* por Roberto de Chester, a arte entra no latim. A *Summa perfectionis* de um pseudo-Geber (fim do séc. XIII) tornou-se o manual padrão. [[paracelso|Paracelso]] acrescentou o sal ao par enxofre-mercúrio e voltou a alquimia para a medicina. A obra se descrevia em cores: *nigredo*, *albedo*, *citrinitas* e *rubedo*."]
 ],
 ver:["pedra-filosofal","sete-planetas","zosimo","tabua-esmeralda"],
 fontes:["Lawrence Principe, *The Secrets of Alchemy*, 2013","Michèle Mertens (ed.), *Zosime de Panopolis*, 1995"]},

{id:"astrologia", t:"Astrologia helenística", c:"tradicoes", alt:"astrologia horoscópica",
 info:[["Origem","Egito ptolomaico, séc. II–I a.C."],["Raízes","presságios babilônicos, [[decanos]] egípcios"],["Autores","Doroteu, Vettius Valens, Ptolomeu"],["Elementos","signos, planetas, casas, lotes"]],
 ano:-100, anoTxt:"Nasce o horóscopo",
 lead:"Sistema de interpretação do céu no instante do nascimento, criado no Egito helenístico. Uniu a tradição babilônica de presságios celestes, a contagem egípcia das horas por estrelas e a cosmologia grega, e é a base de quase toda a astrologia posterior.",
 secs:[
  ["Raízes","A Mesopotâmia observava o céu há séculos; o horóscopo cuneiforme mais antigo conhecido data de 410 a.C. O zodíaco de doze signos iguais de 30° foi fixado por astrônomos babilônicos por volta do século V a.C. Do Egito vieram os 36 [[decanos]] e a ideia de que o ponto que sobe no horizonte oriental, o *horoskopos*, governa a vida."],
  ["A técnica","O mapa combina os [[sete-planetas|sete planetas]], os doze signos e doze *lugares* (as casas) contados a partir do ascendente. Os astrólogos calculavam ainda os *lotes*, como o Lote da Fortuna, e técnicas de períodos para prever as fases da vida. Textos atribuídos a Nechepso e Petosíris, no séc. II a.C., eram tidos como a revelação fundadora."],
  ["Autores","Doroteu de Sídon escreveu um poema didático no séc. I; Vettius Valens, nas *Antologias* (séc. II), preservou mapas reais de clientes. Cláudio Ptolomeu, no *Tetrabiblos* (c. 150), deu à astrologia uma explicação física, por influências de calor e umidade. Por meio dos persas e árabes, essa tradição chegou à Europa medieval."]
 ],
 ver:["decanos","sete-planetas","picatrix","quatro-elementos"],
 fontes:["Chris Brennan, *Hellenistic Astrology*, 2017","Tamsyn Barton, *Ancient Astrology*, 1994"]},

{id:"misterios-eleusis", t:"Mistérios de Elêusis", c:"tradicoes", alt:"ta Eleusinia",
 info:[["Local","Elêusis, Ática"],["Divindades","Deméter e Perséfone"],["Período","séc. VII a.C. – 392 d.C."],["Graus","mystēs, epoptēs"]],
 ano:-600, anoTxt:"Hino homérico a Deméter",
 lead:"Os mais célebres ritos de iniciação da Grécia antiga, celebrados por quase mil anos em honra de Deméter e de sua filha Perséfone. O segredo foi tão bem guardado que ainda hoje não se sabe exatamente o que se via no santuário.",
 secs:[
  ["O mito","O *Hino Homérico a Deméter* conta que Hades raptou Perséfone. Deméter vagou em luto pela terra, que deixou de dar frutos, e foi acolhida em Elêusis, disfarçada de velha. Zeus ordenou o retorno da filha, mas, por ter comido uma semente de romã, Perséfone passaria parte do ano no mundo dos mortos. Em gratidão, Deméter ensinou aos eleusinos os seus ritos."],
  ["O rito","Os Pequenos Mistérios aconteciam na primavera, em Agras. Os Grandes, no mês de Boedrômion (setembro–outubro): purificação no mar, procissão de Atenas a Elêusis pela Via Sagrada, jejum quebrado com o *kykeon*, bebida de cevada e poejo. À noite, no Telestério, o hierofante mostrava \"as coisas sagradas\". Quem voltava no ano seguinte tornava-se *epoptēs*, \"aquele que viu\"."],
  ["Fim","Escravos, mulheres e estrangeiros de língua grega podiam ser iniciados; Cícero escreveu que ali se aprendia \"a viver com alegria e a morrer com melhor esperança\". O culto foi proibido pelos decretos de Teodósio em 392 e o santuário foi devastado em 396."]
 ],
 ver:["orfismo","mitraismo","pitagorismo"],
 fontes:["*Hino Homérico a Deméter*","Walter Burkert, *Ancient Mystery Cults*, 1987","Karl Kerényi, *Eleusis*, 1967"]},

{id:"orfismo", t:"Orfismo", c:"tradicoes", alt:"ta Orphika",
 info:[["Fundador mítico","Orfeu da Trácia"],["Período","séc. VI a.C. em diante"],["Fontes","Papiro de Derveni, lâminas de ouro, Hinos Órficos"],["Doutrina","alma imortal, ciclo de renascimentos"]],
 ano:-400, anoTxt:"Lâminas de ouro de Hipônio",
 lead:"Movimento religioso grego que reivindicava os poemas de Orfeu, o cantor que desceu ao Hades. Ensinava que a alma é divina e está presa ao corpo como castigo, e que ritos e uma vida pura podiam libertá-la do ciclo de renascimentos.",
 secs:[
  ["O mito de Dioniso","Na teogonia órfica, os Titãs despedaçam e devoram o menino Dioniso; Zeus os fulmina e de suas cinzas nascem os humanos. Por isso temos em nós uma parte titânica e uma parte divina. A versão completa do mito é tardia, e alguns estudiosos discutem sua antiguidade."],
  ["As lâminas de ouro","Em túmulos da Itália do Sul, de Creta e da Tessália, foram encontradas finas lâminas de ouro com instruções para a alma no Além. A de Hipônio, de cerca de 400 a.C., manda evitar a primeira fonte e pedir água do lago de Mnemósine, dizendo aos guardas: \"Sou filho da Terra e do Céu estrelado\"."],
  ["O papiro de Derveni","Encontrado em 1962 numa pira funerária perto de Tessalônica, é considerado o livro mais antigo da Europa (c. 340 a.C.). Traz um comentário alegórico de um poema órfico sobre a origem dos deuses. Os órficos se abstinham de carne, e os neoplatônicos tratavam Orfeu como um dos teólogos primordiais."]
 ],
 ver:["pitagorismo","misterios-eleusis","neoplatonismo"],
 fontes:["Alberto Bernabé e Ana Jiménez San Cristóbal, *Instructions for the Netherworld*, 2008","Radcliffe Edmonds, *Redefining Ancient Orphism*, 2013"]},

{id:"pitagorismo", t:"Pitagorismo", c:"tradicoes", alt:"escola itálica",
 info:[["Fundador","[[pitagoras|Pitágoras de Samos]]"],["Centro","Crotona, Magna Grécia"],["Período","séc. VI a.C. – séc. I a.C.; renascido como neopitagorismo"],["Símbolos","[[tetraktys]], [[pentagrama]]"]],
 ano:-530, anoTxt:"Pitágoras em Crotona",
 lead:"Comunidade filosófica e religiosa fundada por [[pitagoras|Pitágoras]] na Itália meridional. Para seus membros, o número é o princípio de todas as coisas, a alma transmigra de corpo em corpo, e o modo de viver purifica a alma.",
 secs:[
  ["Vida em comum","Os seguidores dividiam bens, seguiam regras de silêncio e preceitos curtos, os *akousmata*: não comer favas, não atiçar o fogo com faca, calçar primeiro o pé direito. Antigos autores distinguem os *acusmáticos*, fiéis às regras, dos *matemáticos*, dedicados à ciência."],
  ["Número e harmonia","Os pitagóricos descobriram que as consonâncias musicais correspondem a razões simples: oitava 2:1, quinta 3:2, quarta 4:3. Daí a crença de que o cosmos inteiro é ordenado por número e de que os planetas, em movimento, produzem uma \"harmonia das esferas\". Filolau (séc. V a.C.) propôs um fogo central em torno do qual giraria a Terra."],
  ["Neopitagorismo","No século I a.C. surge em Roma e Alexandria um pitagorismo renovado e mais místico, com figuras como Apolônio de Tiana e Numênio de Apameia. Biografias de Pitágoras escritas por Porfírio e [[jamblico|Jâmblico]] o retratam como um sábio quase divino."]
 ],
 ver:["pitagoras","tetraktys","pentagrama","orfismo"],
 fontes:["Walter Burkert, *Lore and Science in Ancient Pythagoreanism*, 1972","Jâmblico, *Sobre a vida pitagórica*"]},

{id:"heka", t:"Magia egípcia", c:"tradicoes", alt:"egípcio ḥkꜣ, heka",
 info:[["Conceito","heka, força criadora e mágica"],["Período","c. 3000 a.C. – séc. IV d.C."],["Praticantes","sacerdote-leitor (kheri-heb)"],["Textos","Textos das Pirâmides, [[livro-dos-mortos|Livro dos Mortos]]"]],
 ano:-2350, anoTxt:"Textos das Pirâmides de Unas",
 lead:"No Egito antigo, *heka* era ao mesmo tempo um deus e a força pela qual o criador fez o mundo. Não era vista como prática marginal: reis, sacerdotes e camponeses a usavam para proteger, curar e garantir a vida após a morte.",
 secs:[
  ["Uma arma dada aos homens","A *Instrução para Merikare* (c. 2000 a.C.) diz que o deus criador fez a heka para os humanos \"como arma para afastar o golpe dos acontecimentos\". O poder da palavra era central: nomear uma coisa era agir sobre ela, e as imagens podiam ganhar vida."],
  ["Prática","O sacerdote-leitor, *kheri-heb*, lia os rituais nos templos e era o mago das histórias egípcias. Usavam-se amuletos como o olho *udjat* e o escaravelho, estatuetas, estelas de Hórus sobre os crocodilos para curar picadas, e os *textos de execração*, nomes de inimigos escritos em vasos que eram quebrados."],
  ["Para a eternidade","Os Textos das Pirâmides, gravados na pirâmide de Unas por volta de 2350 a.C., são o mais antigo corpus de fórmulas religiosas do mundo. Deles descendem os Textos dos Sarcófagos e o [[livro-dos-mortos|Livro dos Mortos]]. Essa tradição sobrevive, em grego e demótico, nos [[papiros-magicos|Papiros Mágicos Gregos]]."]
 ],
 ver:["livro-dos-mortos","papiros-magicos","hermes-trismegisto","decanos"],
 fontes:["Robert K. Ritner, *The Mechanics of Ancient Egyptian Magical Practice*, 1993","Geraldine Pinch, *Magic in Ancient Egypt*, 1994"]},

{id:"mitraismo", t:"Mistérios de Mitra", c:"tradicoes", alt:"mitraísmo",
 info:[["Período","séc. I–IV d.C."],["Extensão","todo o Império Romano, sobretudo exército"],["Templo","mitreu, imitação de caverna"],["Graus","sete, um para cada [[sete-planetas|planeta]]"]],
 ano:200, anoTxt:"Auge dos mitreus",
 lead:"Culto iniciático romano dedicado ao deus Mitra, praticado em pequenos templos subterrâneos por grupos de homens, muitos deles soldados, funcionários e mercadores. Não deixou textos sagrados: é conhecido quase só pelas imagens e inscrições.",
 secs:[
  ["A tauroctonia","Todo mitreu tinha ao fundo a mesma cena: Mitra, de barrete frígio, mata um touro. Um cão e uma serpente bebem o sangue, um escorpião ataca os testículos do animal, e da cauda brotam espigas. Ao lado estão os portadores de tocha Cautes e Cautópates. Para David Ulansey e outros, a cena é um mapa de constelações."],
  ["Os sete graus","Um mosaico do mitreu de Felicíssimo, em Óstia, mostra os sete graus e seus planetas: Corvo (Mercúrio), Noivo (Vênus), Soldado (Marte), Leão (Júpiter), Persa (Lua), Corredor do Sol (Sol) e Pai (Saturno). Celso, citado por Orígenes, descreve uma escada de sete portas de metais diferentes."],
  ["Banquete e fim","Os iniciados comiam juntos em bancos laterais, reproduzindo o banquete de Mitra com o Sol. O culto declinou com a cristianização no século IV, e muitos mitreus foram selados ou destruídos. Hoje se conhecem centenas, de Roma à muralha de Adriano."]
 ],
 ver:["sete-planetas","misterios-eleusis","astrologia"],
 fontes:["Manfred Clauss, *The Roman Cult of Mithras*, 2000","Roger Beck, *The Religion of the Mithras Cult in the Roman Empire*, 2006"]},

/* ───────── TEXTOS ───────── */
{id:"corpus-hermeticum", t:"Corpus Hermeticum", c:"textos", alt:"inclui o Poimandres",
 info:[["Língua","grego"],["Data","séc. II–III d.C."],["Tratados","17 (numerados I–XVIII, sem o XV)"],["Tradução latina","[[marsilio-ficino|Ficino]], 1463; impressa em 1471"]],
 ano:1463, anoTxt:"Ficino traduz o Corpus",
 lead:"Coleção de diálogos gregos atribuídos a [[hermes-trismegisto|Hermes Trismegisto]], reunida em Bizâncio e redescoberta no Ocidente no século XV. É o texto fundador do [[hermetismo]] filosófico.",
 secs:[
  ["Poimandres","O primeiro tratado narra uma visão: Poimandres, \"a Mente da Soberania\", revela a Hermes a criação do mundo a partir da luz, a queda do Homem primordial, que se apaixonou pela Natureza ao ver seu reflexo, e a subida da alma pelas sete esferas até se fundir com Deus."],
  ["Outros tratados","O tratado XIII descreve o renascimento do discípulo Tat; o XVI, dirigido ao rei Amon, defende que a língua egípcia tem poder que o grego perde. Fora do Corpus, o *Asclépio*, conservado em latim, contém a famosa passagem sobre estátuas animadas pelos deuses e uma profecia do abandono do Egito pelas divindades. Os fragmentos reunidos por João Estobeu e três textos coptas de [[nag-hammadi|Nag Hammadi]] completam a coleção."],
  ["Destino","O manuscrito chegou a Florença em 1460, trazido da Macedônia por um monge a serviço dos Médici. A tradução de [[marsilio-ficino|Ficino]], intitulada *Pimander*, teve dezesseis edições até 1641."]
 ],
 ver:["hermetismo","hermes-trismegisto","tabua-esmeralda","nag-hammadi"],
 fontes:["Brian Copenhaver, *Hermetica*, 1992","A. D. Nock e A.-J. Festugière, *Corpus Hermeticum*, 1945–54"]},

{id:"tabua-esmeralda", t:"Tábua de Esmeralda", c:"textos", alt:"Tabula Smaragdina",
 info:[["Origem","árabe, séc. VIII–IX"],["Fonte","*Livro do segredo da criação*, de Balinas"],["Latim","séc. XII"],["Tradutores célebres","Hortulano, Isaac Newton"]],
 ano:800, anoTxt:"Tábua de Esmeralda",
 lead:"Texto curto e enigmático atribuído a [[hermes-trismegisto|Hermes]], venerado pelos alquimistas como a síntese de toda a Obra. Segundo a lenda, foi encontrado numa tábua de esmeralda nas mãos do cadáver de Hermes, numa caverna.",
 secs:[
  ["Origem","A versão mais antiga está em árabe, no final do *Kitāb sirr al-khalīqa*, atribuído a Balinas, isto é, Apolônio de Tiana. A obra provavelmente data dos séculos VIII ou IX. Traduzida ao latim no século XII, a Tábua recebeu comentários de Hortulano no século XIV e ganhou uma versão inglesa do próprio Isaac Newton."],
  ["O texto","Começa: \"É verdade, sem mentira, certo e muito verdadeiro: o que está embaixo é como o que está em cima, e o que está em cima é como o que está embaixo, para realizar os milagres de uma só coisa\". Segue: \"Seu pai é o Sol, sua mãe é a Lua, o vento o carregou em seu ventre, a terra é sua ama\". Fala em separar o sutil do espesso e termina com o nome de Hermes, \"três vezes grande\"."],
  ["Leituras","Para os alquimistas, descrevia a preparação da [[pedra-filosofal|pedra]]. Para os ocultistas modernos, tornou-se a fórmula da correspondência entre macrocosmo e microcosmo."]
 ],
 ver:["alquimia","hermes-trismegisto","pedra-filosofal"],
 fontes:["Julius Ruska, *Tabula Smaragdina*, 1926","Isaac Newton, Keynes MS 28, King's College"]},

{id:"nag-hammadi", t:"Biblioteca de Nag Hammadi", c:"textos", alt:"Códices de Nag Hammadi",
 info:[["Descoberta","dezembro de 1945"],["Local","Alto Egito, perto de Nag Hammadi"],["Conteúdo","13 códices, 52 tratados"],["Língua","copta (traduções do grego)"],["Data dos códices","séc. IV"]],
 ano:350, anoTxt:"Códices de Nag Hammadi",
 lead:"Conjunto de códices de papiro encadernados em couro, encontrados num jarro enterrado no Alto Egito. Transformou o estudo do [[gnosticismo]] e do cristianismo primitivo ao revelar dezenas de textos antes perdidos.",
 secs:[
  ["A descoberta","Em 1945, o camponês Muhammad Ali al-Samman encontrou o jarro ao cavar em busca de fertilizante perto da montanha Jabal al-Tarif. Parte das folhas teria sido queimada como lenha. Os códices passaram por antiquários até chegar ao Museu Copta do Cairo; o códice I foi comprado pelo Instituto Jung e voltou ao Egito em 1975."],
  ["Os textos","Entre os 52 tratados estão o *Evangelho de Tomé*, com 114 ditos de Jesus, o *Evangelho da Verdade*, de tradição valentiniana, o *Evangelho de Filipe*, o *Apócrifo de João*, a *Hipóstase dos Arcontes* e o *Trovão, Mente Perfeita*. Há também um trecho da *República* de Platão e três escritos herméticos."],
  ["Por que foram enterrados","Uma hipótese liga os códices aos mosteiros pacomianos da região, que teriam escondido os livros após a carta de Atanásio de 367 condenando escritos apócrifos. A questão continua em debate."]
 ],
 ver:["gnosticismo","corpus-hermeticum","abraxas"],
 fontes:["James M. Robinson (ed.), *The Nag Hammadi Library in English*, 1977","Marvin Meyer (ed.), *The Nag Hammadi Scriptures*, 2007"]},

{id:"oraculos-caldeus", t:"Oráculos Caldeus", c:"textos", alt:"Logia Chaldaica",
 info:[["Autores","Juliano, o Caldeu, e Juliano, o Teurgo"],["Data","séc. II d.C., sob Marco Aurélio"],["Forma","hexâmetros gregos, só fragmentos"],["Comentadores","Porfírio, Proclo, Psellos"]],
 ano:170, anoTxt:"Oráculos Caldeus",
 lead:"Poema oracular em versos gregos, apresentado como revelação dos deuses, composto por um pai e um filho chamados Juliano. Os neoplatônicos tardios o consideravam tão sagrado quanto o *Timeu* de Platão.",
 secs:[
  ["Cosmologia","Acima de tudo está o Pai, que \"arrebatou a si mesmo\" e não se mistura à sua criação; dele vem o Intelecto, chamado de segundo fogo. Hécate, como Alma do mundo, faz a mediação entre os mundos. A alma deve subir \"pela via do fogo\", despojando-se dos invólucros que recebeu na descida."],
  ["Teurgia","Juliano, o Teurgo, teria usado o termo *theourgia*, \"obra divina\", pela primeira vez. Os Oráculos mencionam o *iunx*, um pião mágico, as \"senhas\" e os \"símbolos\" que o Pai semeou no mundo. Uma tradição atribuía a ele a chuva milagrosa que salvou o exército de Marco Aurélio em 172."],
  ["Transmissão","O texto se perdeu. Restam cerca de duzentos fragmentos citados pelos neoplatônicos e por Miguel Psellos, no século XI, cujos comentários chegaram a Gemisto Pletão e, através dele, à Florença de [[marsilio-ficino|Ficino]]."]
 ],
 ver:["jamblico","neoplatonismo","papiros-magicos"],
 fontes:["Ruth Majercik, *The Chaldean Oracles*, 1989","Hans Lewy, *Chaldaean Oracles and Theurgy*, 1956"]},

{id:"papiros-magicos", t:"Papiros Mágicos Gregos", c:"textos", alt:"PGM, Papyri Graecae Magicae",
 info:[["Período","séc. II a.C. – séc. V d.C."],["Origem","Egito greco-romano"],["Línguas","grego, demótico, copta"],["Edição","Preisendanz, 1928–31; Betz, 1986"]],
 ano:300, anoTxt:"Grande Papiro de Paris",
 lead:"Coleção de livros de receitas de magos profissionais do Egito romano, com feitiços de amor, invocações, exorcismos, adivinhações e ritos de iniciação. É a maior fonte direta sobre a magia antiga como era de fato praticada.",
 secs:[
  ["A biblioteca tebana","Grande parte dos papiros foi comprada em Tebas (Luxor) por volta de 1820 pelo diplomata Giovanni Anastasi e repartida entre museus de Londres, Paris, Leiden e Berlim. Muitos parecem vir de uma única biblioteca de um sacerdote ou mago."],
  ["Conteúdo","Os feitiços misturam deuses egípcios, gregos e judaicos: Hélios, Hécate, Tot, Set-Tifão e Iao convivem na mesma página. Usam *voces magicae*, nomes incompreensíveis, e *charaktēres*, sinais desenhados. Há instruções para fazer anéis, invocar um assistente divino e consultar lâmpadas."],
  ["A Liturgia de Mitra","No Grande Papiro de Paris (PGM IV), do século IV, está um rito de subida aos céus em que o iniciado encontra Hélios e o deus supremo. Albrecht Dieterich o chamou de \"Liturgia de Mitra\" em 1903, embora sua ligação com o [[mitraismo|culto de Mitra]] seja discutida."]
 ],
 ver:["heka","abraxas","oraculos-caldeus","mitraismo"],
 fontes:["Hans Dieter Betz (ed.), *The Greek Magical Papyri in Translation*, 1986","Karl Preisendanz, *Papyri Graecae Magicae*, 1928–31"]},

{id:"livro-dos-mortos", t:"Livro dos Mortos", c:"textos", alt:"egípcio rw nw prt m hrw, Fórmulas para sair durante o dia",
 info:[["Período","c. 1550 a.C. – séc. I a.C."],["Suporte","rolos de papiro, mortalhas"],["Fórmulas","cerca de 190"],["Exemplar célebre","Papiro de Ani, c. 1250 a.C."]],
 ano:-1550, anoTxt:"Livro dos Mortos",
 lead:"Coleção de fórmulas funerárias egípcias colocadas junto do morto para guiá-lo e protegê-lo no outro mundo. O nome é moderno: os egípcios o chamavam \"Fórmulas para sair durante o dia\".",
 secs:[
  ["Formação","Descende dos Textos das Pirâmides e dos Textos dos Sarcófagos. A partir do Novo Império, por volta de 1550 a.C., as fórmulas passam a ser escritas em rolos de papiro ilustrados. Cada rolo era uma seleção feita sob encomenda; não existe um único Livro dos Mortos fixo. Karl Richard Lepsius numerou as fórmulas em 1842."],
  ["O julgamento","A fórmula 125 descreve o tribunal de Osíris. O morto recita a \"confissão negativa\" diante de 42 juízes: \"Não fiz mal a ninguém… não roubei… não matei\". Seu coração é pesado contra a pena de Maat, a ordem e a verdade, enquanto Tot registra o resultado. Se o coração pesar, Ammit, a Devoradora, o engole."],
  ["Outras fórmulas","A fórmula 30B pede ao coração que não testemunhe contra seu dono, e era gravada nos escaravelhos do coração. Outras permitem ao morto transformar-se em falcão, garça ou serpente, e trabalhar nos Campos de Juncos por meio dos *ushabtis*."]
 ],
 ver:["heka","hermes-trismegisto","papiros-magicos"],
 fontes:["Raymond O. Faulkner, *The Egyptian Book of the Dead*, 1994","John H. Taylor (ed.), *Journey through the Afterlife*, British Museum, 2010"]},

{id:"sefer-yetzirah", t:"Sefer Yetzirah", c:"textos", alt:"Livro da Formação",
 info:[["Língua","hebraico"],["Data","incerta, séc. II–VI d.C."],["Atribuição","tradicional: Abraão"],["Estrutura","32 caminhos: 10 sefirot e 22 letras"]],
 ano:400, anoTxt:"Sefer Yetzirah",
 lead:"O mais antigo texto de especulação cosmológica em hebraico. Em poucas páginas, ensina que Deus criou o mundo por meio de trinta e dois caminhos maravilhosos de sabedoria: dez números e vinte e duas letras.",
 secs:[
  ["As dez sefirot","Aqui as *sefirot* ainda não são os atributos divinos da [[cabala]] posterior, mas dez números ou dimensões: o espírito de Deus, ar, água, fogo, e as seis direções do espaço, seladas com permutações do nome divino."],
  ["As 22 letras","As letras se dividem em três *mães* (Alef, Mem e Shin, ligadas a ar, água e fogo), sete *duplas*, que têm dois sons e regem os [[sete-planetas|sete planetas]], os sete dias e os sete orifícios do rosto, e doze *simples*, que regem os signos do zodíaco, os meses e os órgãos. Combinando letras, Deus formou todas as coisas."],
  ["Recepção","Há versões curta e longa. Saadia Gaon escreveu um comentário em 931, e os cabalistas medievais o leram como raiz da [[arvore-da-vida|Árvore da Vida]]. Da tradição de \"criar pela combinação de letras\" nasceram as lendas do golem."]
 ],
 ver:["cabala","arvore-da-vida","zohar"],
 fontes:["A. Peter Hayman, *Sefer Yesira: Edition, Translation and Text-Critical Commentary*, 2004"]},

{id:"zohar", t:"Zohar", c:"textos", alt:"Sefer ha-Zohar, Livro do Esplendor",
 info:[["Língua","aramaico"],["Data","c. 1280–1300, Castela"],["Autor provável","Moisés de León e seu círculo"],["Atribuição","Rabi Shimon bar Yochai, séc. II"]],
 ano:1286, anoTxt:"Zohar, Castela",
 lead:"Obra central da [[cabala]]: um vasto comentário místico à Torá, escrito em aramaico, em que o rabi Shimon bar Yochai e seus companheiros caminham pela Galileia revelando os segredos ocultos de cada versículo.",
 secs:[
  ["Autoria","O Zohar apareceu em Castela no fim do século XIII, divulgado por Moisés de León, que dizia copiar um manuscrito antigo. Gershom Scholem concluiu que ele próprio era o autor principal; estudiosos posteriores, como Yehuda Liebes, veem a obra como produção de um círculo de cabalistas."],
  ["Doutrina","Tudo na Torá fala das *sefirot*, as dez potências da [[arvore-da-vida|Árvore da Vida]]. A *Shekhiná*, a presença divina feminina, está exilada e separada de seu esposo, o Santo, Bendito Seja; os atos humanos, com intenção correta, promovem sua união. O mal é descrito como a *sitra ahra*, o \"outro lado\", feito de cascas, as *kelipot*."],
  ["Prestígio","Impresso em Mântua e Cremona entre 1558 e 1560, o Zohar ganhou entre muitos judeus status de texto sagrado, ao lado da Bíblia e do Talmude."]
 ],
 ver:["cabala","arvore-da-vida","sefer-yetzirah"],
 fontes:["Gershom Scholem, *As grandes correntes da mística judaica*, 1941","Daniel Matt (trad.), *The Zohar: Pritzker Edition*, 2004–17"]},

{id:"picatrix", t:"Picatrix", c:"textos", alt:"árabe Ghāyat al-Ḥakīm, O objetivo do sábio",
 info:[["Língua original","árabe"],["Data","séc. X ou XI, al-Andalus"],["Atribuição falsa","Maslama al-Majriti"],["Tradução","castelhano e latim, corte de Afonso X, c. 1256"]],
 ano:1256, anoTxt:"Picatrix em latim",
 lead:"O mais completo manual de magia astral da Idade Média. Ensina a fabricar talismãs que captam a força dos astros, a invocar os espíritos dos [[sete-planetas|planetas]] e a escolher o momento certo para cada operação.",
 secs:[
  ["Conteúdo","Seus quatro livros reúnem fontes muito diversas: os sabeus de Harran, textos herméticos, a agricultura nabateia e a astrologia indiana. Explicam que o talismã é \"espírito sobre corpo\": a influência de um astro aprisionada numa matéria preparada sob uma configuração celeste favorável. Há orações a cada planeta, com cores, perfumes e oferendas."],
  ["Imagens dos decanos","O livro descreve as figuras dos [[decanos]] e as imagens dos planetas que deviam ser gravadas nos talismãs. Essas imagens foram pintadas nos afrescos do Palazzo Schifanoia, em Ferrara, por volta de 1470."],
  ["Influência","Circulou em manuscrito por toda a Europa, quase sempre às escondidas. [[marsilio-ficino|Ficino]] usou suas ideias na magia natural do *De vita* (1489), e [[agrippa|Agrippa]] tomou dele boa parte de seu segundo livro."]
 ],
 ver:["astrologia","decanos","sete-planetas","agrippa"],
 fontes:["David Pingree (ed.), *Picatrix: The Latin Version*, 1986","Dan Attrell e David Porreca (trad.), *Picatrix*, 2019"]},

/* ───────── FIGURAS ───────── */
{id:"hermes-trismegisto", t:"Hermes Trismegisto", c:"figuras", alt:"Hermes, três vezes grande",
 info:[["Origem","fusão de Tot e Hermes"],["Lugar de culto","Hermópolis (Khemenu)"],["Obras atribuídas","[[corpus-hermeticum|Corpus Hermeticum]], [[tabua-esmeralda|Tábua de Esmeralda]]"],["Natureza","sábio lendário"]],
 lead:"Figura lendária a quem se atribuíam os escritos do [[hermetismo]]. Resulta da identificação, no Egito ptolomaico, do deus egípcio Tot, senhor da escrita e da sabedoria, com o grego Hermes, mensageiro dos deuses e guia das almas.",
 secs:[
  ["O nome","O epíteto \"três vezes grande\" ecoa títulos egípcios de Tot, como \"grande, grande\". Já no século II a.C., documentos gregos de Saqqara chamam Hermes de \"o maior e maior grande deus\". Hermópolis, no Médio Egito, era o principal centro de culto de Tot."],
  ["De deus a sábio","Nos textos herméticos, Hermes é um mestre humano divinizado, que ensina seu filho Tat, Asclépio e o rei Amon. Autores cristãos como Lactâncio o trataram como um profeta pagão que pressentira a Trindade; Agostinho, por outro lado, condenou o trecho do Asclépio sobre estátuas animadas."],
  ["Prisca theologia","No Renascimento, [[marsilio-ficino|Ficino]] o colocou numa genealogia de sábios antigos: Zoroastro, Hermes, Orfeu, Aglaofemo, [[pitagoras|Pitágoras]] e Platão. No piso da catedral de Siena, um mosaico de 1488 mostra \"Hermes Mercurius Trismegistus, contemporâneo de Moisés\"."]
 ],
 ver:["hermetismo","corpus-hermeticum","tabua-esmeralda","heka"],
 fontes:["Garth Fowden, *The Egyptian Hermes*, 1986","Florian Ebeling, *The Secret History of Hermes Trismegistus*, 2007"]},

{id:"pitagoras", t:"Pitágoras", c:"figuras", alt:"Pythagoras de Samos",
 info:[["Nascimento","Samos, c. 570 a.C."],["Morte","Metaponto, c. 495 a.C."],["Escola","[[pitagorismo|Pitagorismo]]"],["Ideias","número, metempsicose, harmonia"]],
 ano:-570, anoTxt:"Nasce Pitágoras",
 lead:"Filósofo e mestre religioso grego, fundador de uma comunidade em Crotona. Não deixou escritos, e sua figura se cobriu de lendas já na Antiguidade: de matemático a sábio com coxa de ouro, capaz de estar em dois lugares ao mesmo tempo.",
 secs:[
  ["Vida","Nascido em Samos, teria viajado ao Egito e à Babilônia, segundo fontes tardias. Por volta de 530 a.C. instalou-se em Crotona, na Itália do Sul, onde sua comunidade ganhou influência política. Uma revolta contra os pitagóricos o forçou a fugir para Metaponto, onde morreu."],
  ["Doutrina","O testemunho mais antigo sobre ele, de Xenófanes, zomba de sua crença na transmigração: Pitágoras teria reconhecido a voz de um amigo morto no latido de um cão espancado. Atribuíam-lhe a descoberta das razões musicais e a [[tetraktys]]. O teorema que leva seu nome já era conhecido pelos babilônios séculos antes."],
  ["O mito","Biógrafos como Porfírio e [[jamblico|Jâmblico]], que escreviam oito séculos depois, o pintaram como filho de Apolo. Para o Renascimento, foi um dos elos da sabedoria antiga ao lado de [[hermes-trismegisto|Hermes]]."]
 ],
 ver:["pitagorismo","tetraktys","pentagrama","orfismo"],
 fontes:["Charles H. Kahn, *Pythagoras and the Pythagoreans*, 2001","Diógenes Laércio, *Vidas*, livro VIII"]},

{id:"plotino", t:"Plotino", c:"figuras", alt:"Plotinus",
 info:[["Nascimento","Licópolis, Egito, 204/205"],["Morte","Campânia, 270"],["Mestre","Amônio Sacas, Alexandria"],["Obra","*Enéadas*, editadas por Porfírio"]],
 lead:"Filósofo grego nascido no Egito, fundador do [[neoplatonismo]]. Seus tratados, organizados por seu discípulo Porfírio em seis grupos de nove, as *Enéadas*, estão entre os textos místicos mais influentes da história.",
 secs:[
  ["Vida","Aos 28 anos, insatisfeito com os mestres de Alexandria, encontrou Amônio Sacas e ficou com ele onze anos. Acompanhou a expedição do imperador Gordiano III contra a Pérsia para conhecer a sabedoria persa e indiana, mas a campanha fracassou. Em 244 fundou uma escola em Roma, frequentada por senadores e pelo imperador Galieno."],
  ["Pensamento","Porfírio conta que Plotino \"parecia envergonhado de estar num corpo\" e que, durante os seis anos em que conviveram, alcançou a união com o Uno quatro vezes. A última frase das *Enéadas* resume sua via: \"a fuga do só para o Só\"."],
  ["Magia","Plotino aceitava que o cosmos é um único ser vivo cujas partes se afetam por simpatia, o que explicaria a eficácia da magia. Mas a alma do sábio, dizia, não pode ser enfeitiçada. Porfírio relata que um rival, Olímpio, tentou atacá-lo com magia astral e o feitiço voltou-se contra o autor."]
 ],
 ver:["neoplatonismo","jamblico","hermetismo"],
 fontes:["Porfírio, *Vida de Plotino*","Plotino, *Enéadas*, trad. Armstrong, Loeb"]},

{id:"jamblico", t:"Jâmblico e a teurgia", c:"figuras", alt:"Iamblichus de Cálcis",
 info:[["Nascimento","Cálcis, Síria, c. 245"],["Morte","c. 325"],["Obra","*Sobre os Mistérios*"],["Conceito","teurgia, obra divina"]],
 ano:300, anoTxt:"Jâmblico, Sobre os Mistérios",
 lead:"Filósofo neoplatônico sírio, aluno de Porfírio, que defendeu a *teurgia*: ritos pelos quais os deuses, e não o raciocínio humano, elevam a alma. Seu pensamento marcou todo o [[neoplatonismo]] posterior.",
 secs:[
  ["Sobre os Mistérios","Porfírio havia escrito uma carta ao sacerdote egípcio Anebo questionando como os deuses, impassíveis, poderiam ser movidos por orações e sacrifícios. Jâmblico respondeu sob o nome do sacerdote Abamon. Na resposta, mais tarde intitulada por [[marsilio-ficino|Ficino]] *De mysteriis Aegyptiorum*, explica que o rito não força os deuses: é um dom deles, e os símbolos atuam por si mesmos, além da compreensão de quem os usa."],
  ["A alma descida","Contra [[plotino|Plotino]], para quem uma parte da alma nunca deixa o mundo inteligível, Jâmblico sustenta que a alma desce inteira ao corpo. Por isso precisa de meios materiais, como pedras, ervas, sons e nomes, ordenados segundo a simpatia cósmica, para subir degrau por degrau."],
  ["Escola","Fundou uma escola em Apameia, na Síria. O imperador Juliano, o Apóstata, chamou-o de \"divino\" e via nele o maior dos filósofos depois de Platão."]
 ],
 ver:["neoplatonismo","oraculos-caldeus","plotino","pitagorismo"],
 fontes:["Jâmblico, *De Mysteriis*, trad. Clarke, Dillon e Hershbell, 2003","Gregory Shaw, *Theurgy and the Soul*, 1995"]},

{id:"zosimo", t:"Zósimo de Panópolis", c:"figuras", alt:"Zosimos",
 info:[["Origem","Panópolis (Akhmim), Egito"],["Atividade","c. 300 d.C."],["Destinatária","Teosébia"],["Obras","fragmentos, *Visões*, *Sobre as letras*"]],
 lead:"O primeiro alquimista cuja personalidade conhecemos. Egípcio de língua grega, escreveu uma enciclopédia da arte dedicada à sua discípula Teosébia, misturando técnica de laboratório, [[hermetismo]] e [[gnosticismo]].",
 secs:[
  ["As visões","Em um texto famoso, Zósimo sonha com um sacerdote sobre um altar em forma de taça, com quinze degraus, que é desmembrado e queimado e se transforma em espírito. A cena descreve, em forma de alegoria, a transmutação de metais. C. G. Jung dedicou um ensaio a essas visões."],
  ["Técnica","Zósimo descreve aparelhos de destilação e o *kerotakis*, além de citar com reverência [[maria-judia|Maria, a Judia]]. Adverte Teosébia contra os sacerdotes que prometem \"tingimentos oportunos\", obtidos pelo favor dos demônios em momentos astrológicos certos."],
  ["Espiritualidade","Para Zósimo, o verdadeiro alquimista deve purificar a alma, como ensinam os livros de [[hermes-trismegisto|Hermes]], e não depender dos demônios. Seus escritos sobreviveram em compilações bizantinas, sobretudo o manuscrito Marciano grego 299, em Veneza."]
 ],
 ver:["alquimia","maria-judia","ouroboros","hermetismo"],
 fontes:["Michèle Mertens, *Zosime de Panopolis: Mémoires authentiques*, 1995","Shannon Grimes, *Becoming Gold*, 2018"]},

{id:"maria-judia", t:"Maria, a Judia", c:"figuras", alt:"Maria Hebraea, Maria Prophetissa",
 info:[["Atividade","séc. I–III d.C., Alexandria"],["Conhecida por","citações de [[zosimo|Zósimo]]"],["Invenções","tribikos, kerotakis"],["Legado","banho-maria"]],
 lead:"Alquimista de Alexandria, considerada por [[zosimo|Zósimo]] uma das mestras fundadoras da arte. Nada de sua obra sobreviveu completo, mas os aparelhos que lhe são atribuídos foram usados nos laboratórios por séculos.",
 secs:[
  ["Aparelhos","O *tribikos* é um alambique de três bicos, feito de cobre e barro, para destilar líquidos. O *kerotakis* é um recipiente fechado onde vapores de mercúrio, enxofre ou arsênio agem sobre uma lâmina de metal. A tradição medieval lhe atribuiu ainda o aquecimento em água, o *balneum Mariae*, que deu origem ao nosso \"banho-maria\"."],
  ["Axioma de Maria","Fontes posteriores atribuem a ela a fórmula: \"Um torna-se dois, dois torna-se três, e do terceiro vem o um como o quarto\". Jung a tomou como símbolo do processo de individuação."],
  ["Lenda","Textos medievais a identificam com Miriam, irmã de Moisés, e a fazem dialogar com o filósofo Aros. Zósimo cita sua opinião de que os metais, como os seres vivos, têm corpo e espírito."]
 ],
 ver:["alquimia","zosimo","pedra-filosofal"],
 fontes:["Raphael Patai, *The Jewish Alchemists*, 1994","Lawrence Principe, *The Secrets of Alchemy*, 2013"]},

{id:"marsilio-ficino", t:"Marsílio Ficino", c:"figuras", alt:"Marsilio Ficino",
 info:[["Nascimento","Figline Valdarno, 1433"],["Morte","Careggi, Florença, 1499"],["Patronos","Cosme e Lourenço de Médici"],["Obras","traduções de Platão, Plotino e Hermes; *De vita*"]],
 ano:1489, anoTxt:"Ficino, De vita",
 lead:"Sacerdote, médico e filósofo florentino que devolveu à Europa latina Platão, [[plotino|Plotino]] e os escritos herméticos. Sua obra fez do Renascimento um tempo de redescoberta da sabedoria oculta antiga.",
 secs:[
  ["Tradutor","Em 1462, Cosme de Médici lhe deu uma vila em Careggi e manuscritos gregos. No ano seguinte, Cosme, velho e doente, pediu que deixasse Platão de lado para traduzir primeiro o [[corpus-hermeticum|Corpus Hermeticum]]. Ficino publicou depois as obras completas de Platão (1484) e as *Enéadas* (1492)."],
  ["Magia natural","No terceiro livro do *De vita* (1489), \"Sobre obter a vida do céu\", ensina a atrair o espírito do mundo por meio de música, perfumes, cores, alimentos e imagens ligados aos [[sete-planetas|planetas]] benéficos. Como melancólico nascido sob Saturno, buscava o socorro de Júpiter, do Sol e de Vênus. Usou fontes como o [[picatrix|Picatrix]], mas insistia que sua magia era natural, não demoníaca."],
  ["Teologia antiga","Ficino concebia uma *prisca theologia* transmitida de [[hermes-trismegisto|Hermes]] a Platão e harmonizada com o cristianismo. A ideia marcou Pico della Mirandola, [[agrippa|Agrippa]] e toda a tradição ocultista posterior."]
 ],
 ver:["corpus-hermeticum","hermetismo","agrippa","neoplatonismo"],
 fontes:["Marsílio Ficino, *Three Books on Life*, ed. Kaske e Clark, 1989","D. P. Walker, *Spiritual and Demonic Magic from Ficino to Campanella*, 1958"]},

{id:"agrippa", t:"Cornélio Agrippa", c:"figuras", alt:"Heinrich Cornelius Agrippa von Nettesheim",
 info:[["Nascimento","Colônia, 1486"],["Morte","Grenoble, 1535"],["Obra principal","*De occulta philosophia libri tres*, 1533"],["Outras","*Da incerteza e vaidade das ciências*, 1530"]],
 ano:1533, anoTxt:"De occulta philosophia",
 lead:"Erudito, médico e soldado alemão, autor dos *Três livros de filosofia oculta*, a grande síntese da magia renascentista. Sua obra reuniu [[hermetismo]], [[neoplatonismo]], [[cabala]] cristã e magia astral num único sistema.",
 secs:[
  ["Os três mundos","A obra segue a divisão do cosmos em três mundos. O livro I trata do mundo elemental e da magia natural: virtudes ocultas de pedras, plantas e animais, simpatias e antipatias. O livro II, do mundo celeste: números, figuras geométricas, quadrados mágicos dos [[sete-planetas|planetas]], harmonia. O livro III, do mundo intelectual: nomes divinos, anjos, Cabala e religião."],
  ["Vida errante","Escreveu a primeira versão em 1510 e a enviou ao abade Tritêmio. Trabalhou como professor, médico municipal e historiógrafo de Margarida da Áustria, sempre perseguido por acusações de heresia. Em 1530 publicou um ataque cético a todas as ciências, inclusive a magia, antes de imprimir a *Filosofia oculta* em 1533."],
  ["Lenda","Depois de sua morte, espalhou-se a história de que seu cão negro, Monsieur, era um demônio. Um falso *Quarto livro* de magia cerimonial circulou com seu nome a partir de 1559."]
 ],
 ver:["marsilio-ficino","cabala","picatrix","pentagrama"],
 fontes:["Agrippa, *Three Books of Occult Philosophy*, ed. Tyson, 1993","Christopher Lehrich, *The Language of Demons and Angels*, 2003"]},

{id:"paracelso", t:"Paracelso", c:"figuras", alt:"Theophrastus von Hohenheim",
 info:[["Nascimento","Einsiedeln, Suíça, 1493/94"],["Morte","Salzburgo, 1541"],["Áreas","medicina, alquimia, filosofia natural"],["Conceito","tria prima: enxofre, mercúrio, sal"]],
 ano:1527, anoTxt:"Paracelso em Basileia",
 lead:"Médico suíço itinerante que revolucionou a medicina ao voltar a [[alquimia]] para a preparação de remédios. Rejeitou a autoridade de Galeno e Avicena e defendeu a experiência direta da natureza.",
 secs:[
  ["Iatroquímica","Para Paracelso, o objetivo da alquimia não era fazer ouro, mas medicamentos. Usou compostos minerais, como o mercúrio contra a sífilis, e formulou a ideia de que \"a dose faz o veneno\". Em Basileia, em 1527, queimou publicamente um exemplar de Avicena e deu aulas em alemão, não em latim."],
  ["Tria prima","Somou ao par tradicional enxofre e mercúrio um terceiro princípio, o sal. O enxofre é o que arde, o mercúrio o que evapora, o sal o que resta como cinza. Os três correspondem a alma, espírito e corpo."],
  ["Cosmologia","O homem é um microcosmo que contém todo o céu; o médico deve conhecer a astronomia, a alquimia e a virtude. Escreveu sobre seres elementais: ondinas, silfos, gnomos e salamandras. Seus seguidores, os paracelsianos, influenciaram os rosacruzes do século XVII."]
 ],
 ver:["alquimia","quatro-elementos","pedra-filosofal"],
 fontes:["Charles Webster, *Paracelsus: Medicine, Magic and Mission*, 2008","Walter Pagel, *Paracelsus*, 1958"]},

{id:"john-dee", t:"John Dee", c:"figuras", alt:"John Dee de Mortlake",
 info:[["Nascimento","Londres, 1527"],["Morte","Mortlake, 1608/09"],["Funções","conselheiro de Elizabeth I, matemático"],["Obras","*Monas Hieroglyphica*, 1564"]],
 ano:1582, anoTxt:"Dee e Kelley: sessões angélicas",
 lead:"Matemático, astrólogo e antiquário inglês, conselheiro da rainha Elizabeth I. Reuniu a maior biblioteca da Inglaterra de seu tempo e passou os últimos anos tentando conversar com anjos.",
 secs:[
  ["Ciência e Coroa","Dee estudou em Cambridge e Lovaina, escreveu o célebre prefácio à primeira tradução inglesa de Euclides (1570) e ensinou navegação aos exploradores. Escolheu, por astrologia, a data da coroação de Elizabeth, e foi quem cunhou a expressão \"Império Britânico\"."],
  ["Mônada hieroglífica","Em 1564 publicou a *Monas Hieroglyphica*, em que um único sinal, combinando os símbolos da Lua, do Sol, da cruz dos elementos e de Áries, contém todos os [[sete-planetas|planetas]] e a chave da [[alquimia]]."],
  ["Os anjos","A partir de 1582, com o vidente Edward Kelley, registrou centenas de sessões em que anjos transmitiam uma língua própria, chamada depois de enoquiana, por meio de uma pedra de cristal. Os dois viajaram pela Polônia e pela Boêmia. Dee morreu pobre; sua pedra negra de obsidiana está hoje no British Museum."]
 ],
 ver:["agrippa","alquimia","sete-planetas"],
 fontes:["Deborah Harkness, *John Dee's Conversations with Angels*, 1999","Glyn Parry, *The Arch-Conjuror of England*, 2011"]},

/* ───────── SÍMBOLOS ───────── */
{id:"ouroboros", t:"Ouroboros", c:"simbolos", alt:"grego ouroboros, que devora a cauda",
 info:[["Primeira aparição","santuário de Tutankhamon, séc. XIV a.C."],["Na alquimia","*Crisopeia de Cleópatra*"],["Lema","hen to pan, um é o todo"],["Sentidos","eternidade, ciclo, unidade da matéria"]],
 ano:-1325, anoTxt:"Ouroboros em Tutankhamon",
 lead:"Serpente ou dragão que morde a própria cauda, formando um círculo. Um dos símbolos mais antigos e duradouros do esoterismo, representa o tempo cíclico, a eternidade e a unidade de todas as coisas.",
 secs:[
  ["Egito","A representação mais antiga conhecida está no segundo santuário dourado de Tutankhamon, no *Livro enigmático do mundo inferior*: duas serpentes cercam a cabeça e os pés de uma figura mumificada. A serpente que se envolve era associada ao deus solar e ao oceano primordial que cerca o mundo."],
  ["Alquimia","Na *Crisopeia de Cleópatra*, um texto alquímico greco-egípcio conservado em manuscritos bizantinos, o ouroboros aparece metade escuro, metade claro, envolvendo as palavras *hen to pan*, \"um é o todo\". Para os alquimistas, mostrava que a obra é um ciclo fechado em que a matéria se dissolve e se recompõe."],
  ["Gnose e magia","Nos [[papiros-magicos|papiros mágicos]] e nas gemas gnósticas, o ouroboros cerca figuras como [[abraxas|Abraxas]]. Horapolo, no século V, explicava que ele significava o universo. O químico August Kekulé disse em 1890 ter sonhado com uma serpente que mordia a cauda ao descobrir o anel do benzeno."]
 ],
 ver:["alquimia","abraxas","zosimo"],
 fontes:["Horapolo, *Hieroglyphica*","Lawrence Principe, *The Secrets of Alchemy*, 2013"]},

{id:"arvore-da-vida", t:"Árvore da Vida", c:"simbolos", alt:"hebraico Etz Chaim", fig:"arvore",
 info:[["Tradição","[[cabala]]"],["Elementos","10 sefirot, 22 caminhos"],["Colunas","misericórdia, rigor, equilíbrio"],["Forma clássica","Kircher, *Oedipus Aegyptiacus*, 1652"]],
 lead:"Diagrama que dispõe as dez *sefirot*, as emanações de Deus segundo a [[cabala]], em três colunas ligadas por vinte e dois caminhos. É a imagem mais conhecida do misticismo judaico e do ocultismo ocidental.",
 secs:[
  ["As dez sefirot","De cima para baixo: *Keter* (Coroa), *Chokhmah* (Sabedoria), *Binah* (Entendimento), *Chesed* (Bondade), *Gevurah* (Rigor), *Tiferet* (Beleza), *Netzach* (Vitória), *Hod* (Esplendor), *Yesod* (Fundamento) e *Malkhut* (Reino), que é a Shekhiná. Acima de Keter está *Ein Sof*, o infinito, de quem nada se pode dizer."],
  ["Três colunas","À direita, a coluna da misericórdia (Chokhmah, Chesed, Netzach); à esquerda, a do rigor (Binah, Gevurah, Hod); no centro, a do equilíbrio, que vai de Keter a Malkhut passando por Tiferet. O mundo depende da harmonia entre o amor sem limite e o julgamento sem piedade."],
  ["Os caminhos","Os vinte e dois caminhos correspondem às letras do alfabeto hebraico, como no [[sefer-yetzirah|Sefer Yetzirah]]. O traçado mais usado hoje vem da gravura de Athanasius Kircher (1652), retomada pelo ocultismo do século XIX, que ligou os caminhos às cartas do tarô."]
 ],
 ver:["cabala","zohar","sefer-yetzirah"],
 fontes:["Gershom Scholem, *Kabbalah*, 1974","Arthur Green, *A Guide to the Zohar*, 2004"]},

{id:"sete-planetas", t:"Os sete planetas", c:"simbolos", alt:"astros errantes da Antiguidade", fig:"heptagrama",
 info:[["Ordem caldeia","Saturno, Júpiter, Marte, Sol, Vênus, Mercúrio, Lua"],["Metais","chumbo, estanho, ferro, ouro, cobre, mercúrio, prata"],["Dias","a semana segue o heptagrama"],["Usos","[[astrologia]], [[alquimia]], magia"]],
 lead:"Para a Antiguidade, eram sete os astros que se movem contra o fundo das estrelas fixas: Sol, Lua, Mercúrio, Vênus, Marte, Júpiter e Saturno. Cada um governava um metal, um dia, uma cor e uma parte do corpo e da alma.",
 secs:[
  ["A ordem caldeia","Ordenados pela velocidade aparente, do mais lento ao mais rápido, os planetas formam a sequência caldeia: Saturno, Júpiter, Marte, Sol, Vênus, Mercúrio e Lua. A alma, segundo o [[hermetismo]] e o [[mitraismo|mitraísmo]], desce e sobe por essas esferas."],
  ["A semana","Cada hora do dia era regida por um planeta, na ordem caldeia. O planeta da primeira hora dava nome ao dia. Ao colocar os planetas num círculo e ligar cada um ao terceiro seguinte, forma-se uma estrela de sete pontas que percorre exatamente a semana: Sol, Lua, Marte, Mercúrio, Júpiter, Vênus, Saturno. Daí *Sunday*, *lunedì*, *martes*, *mercredi*."],
  ["Planetas e metais","A [[alquimia]] associou ouro ao Sol, prata à Lua, cobre a Vênus (Chipre, ilha do cobre), ferro a Marte, estanho a Júpiter, chumbo a Saturno e o mercúrio ao planeta de mesmo nome. Os símbolos dos planetas serviam também para os metais."]
 ],
 ver:["astrologia","alquimia","mitraismo","picatrix"],
 fontes:["Cássio Dião, *História Romana* 37.18–19","Vettius Valens, *Antologias*"]},

{id:"quatro-elementos", t:"Os quatro elementos", c:"simbolos", alt:"stoicheia",
 info:[["Criador da teoria","Empédocles, séc. V a.C."],["Elementos","fogo, ar, água, terra"],["Qualidades","quente, frio, seco, úmido"],["Quinto","éter, a quintessência"]],
 ano:-450, anoTxt:"Empédocles e as quatro raízes",
 lead:"Teoria segundo a qual toda a matéria é composta de quatro substâncias básicas: fogo, ar, água e terra. Dominou a filosofia natural, a medicina, a [[astrologia]] e a [[alquimia]] por mais de dois mil anos.",
 secs:[
  ["Empédocles","O filósofo siciliano chamou-as de \"raízes\" e deu-lhes nomes de deuses: Zeus, Hera, Aidoneu e Néstis. Duas forças, o Amor e a Discórdia, unem e separam essas raízes num ciclo cósmico sem fim."],
  ["Platão e Aristóteles","No *Timeu*, Platão associa cada elemento a um sólido: fogo ao tetraedro, ar ao octaedro, água ao icosaedro e terra ao cubo. Aristóteles explica os elementos por pares de qualidades: o fogo é quente e seco, o ar quente e úmido, a água fria e úmida, a terra fria e seca. Como as qualidades podem mudar, os elementos se transformam uns nos outros, ideia que fundamenta a transmutação alquímica. Os céus são feitos de um quinto elemento, o éter."],
  ["Temperamentos","A medicina hipocrática e galênica ligou os elementos aos quatro humores (sangue, fleuma, bile amarela e bile negra) e aos temperamentos. Na astrologia, os doze signos dividem-se em quatro triplicidades de fogo, terra, ar e água."]
 ],
 ver:["alquimia","astrologia","paracelso","pentagrama"],
 fontes:["Empédocles, fragmentos","Platão, *Timeu* 53c–56c","Aristóteles, *Sobre a geração e a corrupção*"]},

{id:"pedra-filosofal", t:"Pedra filosofal", c:"simbolos", alt:"lapis philosophorum",
 info:[["Tradição","[[alquimia]]"],["Poderes","transmutação, cura, longevidade"],["Etapas","nigredo, albedo, citrinitas, rubedo"],["Cor final","vermelha"]],
 lead:"Substância lendária, meta da [[alquimia]], capaz de transformar metais vis em ouro e, em algumas tradições, de curar todas as doenças e prolongar a vida. Era também chamada de elixir, tintura ou medicina.",
 secs:[
  ["A Grande Obra","A pedra se obtinha pela *Grande Obra*, uma sequência de operações descrita por cores. A *nigredo*, o enegrecimento, era a putrefação da matéria; a *albedo*, o embranquecimento, sua purificação; a *citrinitas*, o amarelecimento, raramente citada após o século XV; e a *rubedo*, o avermelhamento, a perfeição. A pedra branca transformaria metais em prata; a vermelha, em ouro."],
  ["Imagens","Os alquimistas falavam da obra por enigmas: o casamento do rei e da rainha, o leão verde que devora o sol, o corvo, o pelicano que alimenta os filhotes com o próprio sangue. Livros como o *Rosarium philosophorum* (1550) narravam o processo em xilogravuras."],
  ["Lendas","A tradição atribuiu a pedra a Nicolas Flamel, escrivão parisiense do século XIV, embora as obras alquímicas com seu nome tenham surgido duzentos anos depois. Isaac Newton e Robert Boyle ainda a procuravam no século XVII."]
 ],
 ver:["alquimia","tabua-esmeralda","maria-judia","paracelso"],
 fontes:["Lawrence Principe, *The Secrets of Alchemy*, 2013","Adam McLean (ed.), *The Rosary of the Philosophers*, 1980"]},

{id:"abraxas", t:"Abraxas", c:"simbolos", alt:"Abrasax",
 info:[["Fonte","Ireneu, sobre Basílides"],["Valor numérico","365"],["Imagem","anguípede: cabeça de galo, pernas de serpente"],["Suporte","gemas mágicas, séc. II–IV"]],
 lead:"Nome de uma divindade ou poder cósmico ligado ao gnóstico Basílides e muito usado em amuletos antigos. Escrito em letras gregas, seu valor numérico é 365, o número dos dias do ano.",
 secs:[
  ["O número","Na Antiguidade as letras gregas tinham valor numérico. Α (1) + Β (2) + Ρ (100) + Α (1) + Σ (200) + Α (1) + Ξ (60) = 365. Segundo Ireneu, Basílides ensinava que existem 365 céus, governados por um arconte chamado Abrasax."],
  ["A figura","Centenas de gemas gravadas mostram uma figura com cabeça de galo, corpo humano em armadura e pernas de serpente, segurando um chicote e um escudo, muitas vezes com o nome IAO. Essa figura, chamada *anguípede*, é tradicionalmente identificada com Abraxas, embora o nome também apareça sozinho ou com outros deuses."],
  ["Recepção","Abraxas aparece nos [[papiros-magicos|papiros mágicos gregos]] como um dos nomes do deus supremo. No século XX foi retomado por Carl Jung, nos *Sete sermões aos mortos*, e por Hermann Hesse, em *Demian*, como um deus que une bem e mal."]
 ],
 ver:["gnosticismo","papiros-magicos","ouroboros"],
 fontes:["Ireneu, *Adversus Haereses* I.24","Campbell Bonner, *Studies in Magical Amulets*, 1950"]},

{id:"tetraktys", t:"Tetraktys", c:"simbolos", alt:"grego tetraktys, quaternário", fig:"tetraktys",
 info:[["Tradição","[[pitagorismo]]"],["Forma","triângulo de 10 pontos em 4 linhas"],["Soma","1 + 2 + 3 + 4 = 10"],["Razões","2:1, 3:2, 4:3"]],
 lead:"Figura triangular de dez pontos dispostos em quatro linhas, de um a quatro. Era o símbolo mais sagrado dos pitagóricos, que juravam por ela como pela fonte da natureza.",
 secs:[
  ["O juramento","Os pitagóricos juravam: \"Não, por aquele que transmitiu à nossa geração a tetraktys, fonte que contém as raízes da natureza eterna\". \"Aquele\" era o próprio [[pitagoras|Pitágoras]], cujo nome eles evitavam pronunciar."],
  ["Os significados","A primeira linha é o ponto, a segunda a linha, a terceira a superfície, a quarta o sólido: as dimensões do espaço. As razões entre as linhas dão as consonâncias musicais: oitava (2:1), quinta (3:2) e quarta (4:3). A soma, dez, é a década, número perfeito que contém todos os outros."],
  ["Ecos","Fílon, [[jamblico|Jâmblico]] e outros estenderam a tetraktys a quatro elementos, quatro estações e quatro idades. Na [[cabala]] cristã, foi comparada ao Tetragrama, o nome de quatro letras de Deus, que escrito em forma de triângulo também dá dez letras."]
 ],
 ver:["pitagorismo","pitagoras","pentagrama","quatro-elementos"],
 fontes:["Sexto Empírico, *Contra os matemáticos* VII.94","Walter Burkert, *Lore and Science in Ancient Pythagoreanism*, 1972"]},

{id:"pentagrama", t:"Pentagrama", c:"simbolos", alt:"pentalpha",
 info:[["Uso pitagórico","sinal de reconhecimento, saúde"],["Geometria","proporção áurea"],["Renascimento","homem-microcosmo de [[agrippa|Agrippa]]"],["Outros nomes","pentáculo, pé de bruxa, nó infinito"]],
 lead:"Estrela de cinco pontas traçada com uma única linha contínua. Usado desde a Antiguidade como sinal de proteção, os pitagóricos o tinham como símbolo da saúde, e o Renascimento o tornou figura do ser humano como pequeno mundo.",
 secs:[
  ["Pitagóricos","Segundo Luciano de Samósata, os pitagóricos o usavam como sinal de reconhecimento entre si e o chamavam *hygieia*, saúde; fontes tardias falam de letras de ΥΓΙΕΙΑ escritas em suas pontas. A figura fascinava pela geometria: cada linha corta as outras na proporção áurea, que reaparece infinitamente nos pentágonos internos."],
  ["Proteção","Na Antiguidade e na Idade Média, era desenhado em portas, berços e amuletos contra o mal, e ficou conhecido como \"selo de Salomão\" em algumas tradições. No poema inglês *Sir Gawain e o Cavaleiro Verde* (séc. XIV), o pentagrama no escudo de Gawain simboliza as cinco virtudes do cavaleiro."],
  ["O homem-microcosmo","No livro II da *Filosofia oculta*, [[agrippa|Agrippa]] inscreve um homem de braços e pernas abertos num pentagrama, com os [[sete-planetas|planetas]] nas pontas e no centro. A associação da ponta voltada para baixo com o mal é muito posterior: vem de Éliphas Lévi, no século XIX."]
 ],
 ver:["pitagorismo","tetraktys","agrippa","quatro-elementos"],
 fontes:["Luciano, *Sobre um erro na saudação* 5","Agrippa, *De occulta philosophia* II.27"]},

{id:"decanos", t:"Decanos", c:"simbolos", alt:"grego dekanoi",
 info:[["Origem","Egito, c. 2100 a.C."],["Número","36"],["Extensão","10° do zodíaco cada"],["Representações","zodíaco de Dendera, [[picatrix|Picatrix]]"]],
 ano:-2100, anoTxt:"Relógios estelares dos decanos",
 lead:"Trinta e seis grupos de estrelas usados pelos egípcios para medir as horas da noite. Na [[astrologia]] helenística, tornaram-se divisões de dez graus do zodíaco, cada uma com sua própria divindade, imagem e poder.",
 secs:[
  ["Relógio estelar","Na tampa de sarcófagos do Primeiro Período Intermediário, por volta de 2100 a.C., aparecem tabelas com estrelas que nasciam no horizonte em sequência, uma a cada dez dias. Doze delas marcavam as horas da noite. O ano egípcio de 360 dias mais cinco epagômenos fazia 36 decanos de dez dias."],
  ["No zodíaco","Os astrólogos gregos dividiram cada signo em três decanos de 10°. Textos herméticos, como o *Livro sagrado de Hermes a Asclépio*, deram a cada um uma pedra, uma planta e uma doença a curar. No teto do templo de Dendera, de época ptolomaica, os 36 decanos circundam o zodíaco."],
  ["Imagens","As figuras dos decanos chegaram à Índia e voltaram pelo [[picatrix|Picatrix]] e por Abu Ma'shar. Foram pintadas no Salão dos Meses do Palazzo Schifanoia, em Ferrara, e Aby Warburg fez delas, em 1912, o ponto de partida da iconologia."]
 ],
 ver:["astrologia","heka","picatrix","sete-planetas"],
 fontes:["Otto Neugebauer e Richard Parker, *Egyptian Astronomical Texts*, 1960–69","Aby Warburg, conferência sobre o Palazzo Schifanoia, 1912"]}
];
