// Pedidos do Reels do assalto ("Operação Bilhão"): o pedido do vídeo que a Lara usou (17/12/2026)
// e os pedidos das 10 imagens de referência, adaptados pra quem recebe usar a própria foto.
export type Pedido = { titulo: string; dica?: string; texto: string; img?: string };
export type Bloco = { titulo: string; sub: string; itens: Pedido[] };

export const BLOCOS: Bloco[] = [
  {
    "titulo": "1. O pedido do vídeo",
    "sub": "É esse que faz o vídeo inteiro de 15 segundos, com os 9 cortes. Antes, gera as 10 imagens do passo 2 e anexa na ordem.",
    "itens": [
      {
        "titulo": "Operação Bilhão · vídeo",
        "dica": "Anexa as 10 imagens na ordem do passo 2.",
        "texto": "FORMAT — 15 seconds in 9 shots; HARD CUTS only, at the seconds given; the shots come strictly in their numbered order. A fast heist movie trailer: a woman and her small evil plush creature partner plan and rob a bank vault full of golden token coins. Each shot shows ONE action already in motion when the shot begins and is cut the moment it lands. Horizontal 16:9. Nobody speaks. No music: only sharp real sound effects. Shot numbers and time codes belong to this text only; nothing is written on screen.\n\nREFERENCE IMAGES — ten images are attached, in this order. @Image 1 is THE WOMAN's face and hair: keep them exactly identical in every shot where her face is visible, real skin texture, eyes open, no beautifying. @Image 2 is ONLY her heist outfit: black fitted turtleneck, black cargo pants, black leather gloves, black boots, small earpiece. @Image 3 is how she looks with the black knit balaclava pulled down: only her eyes visible. @Image 4 is THE CREATURE: a real physical beige fluffy plush about 60 cm tall that moves on its own, round fuzzy hood, smooth pale face, black dot eyes, rosy cheeks, small furrowed eyebrows, sly one-sided smirk, black knit beanie, black utility belt; keep it identical in every shot, real fibres reacting to movement. @Image 5 is THE HIDEOUT. @Image 6 is THE BANK FACADE at night. @Image 7 is THE AIR DUCT. @Image 8 is THE LASER CORRIDOR. @Image 9 is THE VAULT DOOR. @Image 10 is THE INSIDE OF THE VAULT full of golden coins. Location images show the place only; never copy their camera angle.\n\nLOOK — a real heist film shot on ARRI Alexa with anamorphic lenses: shallow depth of field, real film grain, 180-degree shutter with natural motion blur, teal shadows and warm amber practical light, gold light in the vault, deep but readable blacks, faces always clearly lit.\n\nCAMERA — real operator camera in every shot: firm handheld with weight, short decisive push-ins and reframes, never floating, never gliding, never orbiting smoothly. Everything moves at real human speed, people breathe, hair and fabric react, real gravity. No slow motion anywhere.\n\nSHOT 1 (0.0–1.4 s) — Image 5\nExtreme close-up of the creature's face in the dark, lit from below by the amber lamp; its eyes narrow and the smirk widens; a lightning flash lights the rainy window behind it.\n\nSHOT 2 (1.4–3.0 s) — Image 5\nOver the blueprint table under the hanging lamp: the creature, standing on the table, slashes a red circle around the vault on the map with a marker as long as its arm; the woman's gloved finger taps the circle twice.\n\nSHOT 3 (3.0–4.2 s) — Image 5\nTight close-up: the woman yanks a black leather glove tight and flexes her fingers; in the same frame the creature snaps tiny night-vision goggles down over its eyes.\n\nSHOT 4 (4.2–5.8 s) — Image 6\nLow angle on the wet night street in the rain in front of the bank: the woman steps out of a black van, the creature on her shoulder; she pulls the rolled balaclava down over her face in one sharp move, now as in Image 3.\n\nSHOT 5 (5.8–7.2 s) — Image 7\nInside the tight metal duct, camera low in front of them: the creature crawls first with a tiny flashlight, the woman in the balaclava right behind on her elbows; the creature freezes and raises one paw for silence.\n\nSHOT 6 (7.2–8.8 s) — Image 8\nSide tracking shot in the marble corridor full of red lasers in haze: the creature rolls like a fluffy ball under the lowest beam and pops up; the woman in the balaclava bends her back and slides between two crossing beams.\n\nSHOT 7 (8.8–10.6 s) — Image 9\nLow angle at the giant vault door: she holds the creature up and it heaves the huge spoked wheel around with its whole body; the bolts retract with heavy clunks and the door swings open, golden light spilling over them.\n\nSHOT 8 (10.6–13.0 s) — Image 10\nInside the vault among shelves and piles of golden coins: she pulls the balaclava off in one move, her hair falls around her face as in Image 1, golden light on her face, her mouth opens and she laughs in disbelief.\n\nSHOT 9 (13.0–15.0 s) — Image 10\nThe creature sits on top of a coin pile, scoops coins with both paws and throws them up; the coins fall back at real speed and bounce; it looks straight into the lens and winks with a triumphant evil grin.\n\nAUDIO — rain and thunder, marker squeak, leather glove stretch, goggle snap, van door, splash, metal duct creaking, laser hum, gears grinding and heavy bolts clunking, coins clinking and pouring, her short laugh. No music, no speech, no dialogue, no narration.\n\nRULES — keep the woman's face from Image 1 and the creature from Image 4 identical in every shot; only two characters in the whole film; no extra people, no extra limbs, no morphing, no slow motion, no on-screen text, no subtitles, no logos, no readable signs."
      }
    ]
  },
  {
    "titulo": "2. As 10 imagens de referência",
    "sub": "Gera uma por uma e guarda. A ordem importa: é a mesma que o pedido do vídeo chama de Image 1 a 10.",
    "itens": [
      {
        "titulo": "Image 1 · seu rosto",
        "img": "/tokens/refs/rosto.jpg",
        "dica": "Não precisa gerar: usa uma foto sua de frente, bem iluminada, olhando pra câmera. A minha ficou assim 👇",
        "texto": "Sua foto de rosto, de frente, sem óculos, com luz boa. Nada pra copiar aqui 🙂"
      },
      {
        "titulo": "Image 2 · sua roupa de assalto",
        "img": "/tokens/refs/rosto.jpg",
        "dica": "Anexa a sua foto de rosto.",
        "texto": "Portrait of the woman in the reference photo, same face and hair, wearing a black fitted turtleneck and a small black earpiece, neutral grey studio background, soft even light, photorealistic, real skin texture, eyes open, vertical 9:16."
      },
      {
        "titulo": "Image 3 · você de balaclava",
        "img": "/tokens/refs/balaclava.jpg",
        "dica": "Anexa a imagem 2.",
        "texto": "Same woman and same outfit as the reference, now wearing a black ribbed knit balaclava pulled down over her face, only her eyes visible, same eyes and eyebrows, neutral grey studio background, soft even light, photorealistic, vertical 9:16."
      },
      {
        "titulo": "Image 4 · o bonequinho malvado",
        "img": "/tokens/refs/boneco.jpg",
        "dica": "Anexa uma imagem do mascote do Muse.",
        "texto": "The beige fluffy plush creature from the reference, a real physical plush about 60 cm tall: round fuzzy hood around a smooth pale face, black dot eyes, rosy cheeks. Villain version: small furrowed eyebrows, half-closed eyes, sly one-sided smirk. Wearing a tiny black knit beanie with a pompom and a black utility belt with small pouches. Full body, standing, neutral grey studio background, soft studio light, real fibres, photorealistic, vertical 9:16."
      },
      {
        "titulo": "Image 5 · o esconderijo",
        "img": "/tokens/refs/esconderijo.jpg",
        "texto": "Horizontal 16:9 cinematic shot of a dark abandoned warehouse hideout at night. A large table under a single hanging lamp with warm amber light, covered with blueprints of a bank vault. Behind it, a corkboard with photos, maps and red string. A big window wall on the right, ladders against the wall. Teal shadows, dust in the light, heist movie atmosphere, photorealistic, no people."
      },
      {
        "titulo": "Image 6 · a fachada do banco",
        "img": "/tokens/refs/banco.jpg",
        "texto": "Horizontal 16:9 cinematic night shot of a grand neoclassical bank building with tall white columns lit from below and a heavy wooden door, a black van parked in front, wet street after the rain, light fog, a street lamp, no readable signs, heist movie atmosphere, photorealistic, no people."
      },
      {
        "titulo": "Image 7 · o duto de ar",
        "img": "/tokens/refs/duto.jpg",
        "texto": "Horizontal 16:9 cinematic shot inside a narrow corrugated metal air duct, looking forward to a vent grille at the end, cold teal light with a warm glow behind the grille, dust, tense heist movie mood, photorealistic, no people."
      },
      {
        "titulo": "Image 8 · o corredor dos lasers",
        "img": "/tokens/refs/lasers.jpg",
        "texto": "Horizontal 16:9 cinematic shot of a white marble corridor inside a bank at night, crossed by thin bright red security laser beams at different heights, light haze, a huge round steel vault door at the end of the corridor, photorealistic, no people."
      },
      {
        "titulo": "Image 9 · a porta do cofre",
        "img": "/tokens/refs/porta.jpg",
        "texto": "Horizontal 16:9 low cinematic close shot of a giant circular bank vault door with a spoked wheel handle, heavy rivets and steel bolts around the edge, brass and steel with reflections, marble floor, dramatic side lighting in teal and amber, photorealistic, no people."
      },
      {
        "titulo": "Image 10 · dentro do cofre",
        "img": "/tokens/refs/cofre.jpg",
        "texto": "Horizontal 16:9 cinematic shot through an open round vault door into a vault filled with shelves overflowing with golden token coins, huge piles of coins spilling onto the floor, sacks of coins, warm golden light, epic, photorealistic, no people."
      }
    ]
  }
];
