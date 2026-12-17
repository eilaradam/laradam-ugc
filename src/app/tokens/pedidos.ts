// Pedidos do Reels do assalto ("Operação Bilhão"), adaptados pra quem recebe usar a própria foto.
// Fonte: ~/Desktop/assalto-muse/ROTEIRO-OPERACAO-BILHAO.md
export type Pedido = { titulo: string; dica?: string; texto: string };
export type Bloco = { titulo: string; sub: string; itens: Pedido[] };

export const BLOCOS: Bloco[] = [
  {
    titulo: "1. Os personagens",
    sub: "Gera primeiro e guarda as melhores imagens. Elas vão junto em todas as cenas.",
    itens: [
      {
        titulo: "Você, versão assalto",
        dica: "Manda 2 ou 3 fotos suas como referência.",
        texto: "Character sheet of the woman in the reference photos, same face, same hair and makeup. Heist outfit: black fitted turtleneck, black cargo pants, black leather gloves, small black earpiece. Three views on a neutral grey studio background: front, three-quarter, full body. Cinematic lighting, photorealistic, 35mm film look, sharp focus on the face, eyes open.",
      },
      {
        titulo: "O bonequinho do Muse, versão malvado",
        dica: "Manda uma imagem do mascote do Muse como referência.",
        texto: "Character sheet of the small beige fluffy plush creature from the reference image: round fuzzy hood around a smooth round face, tiny black bead eyes, rosy cheeks, soft felt texture, about knee height. Same character, but with a villain expression: furrowed tiny eyebrows, half-closed eyes, sly one-sided smirk, scheming look. Cute-evil, not scary. Wearing a tiny black beanie and a tiny black utility belt. Front, side and back views on a neutral grey studio background. Pixar-quality 3D plush, soft studio light.",
      },
    ],
  },
  {
    titulo: "2. Os lugares",
    sub: "Gera sem ninguém. Depois os personagens entram por cima.",
    itens: [
      { titulo: "O esconderijo", texto: "Vertical 9:16 cinematic shot of a dark abandoned warehouse hideout at night. A large wooden table under a single hanging lamp with warm amber light. On the table: blueprints of a bank vault, a red marker, small gadgets. Behind it, a corkboard with photos, maps and red string connecting them. Teal shadows, dust in the light beam, heist movie atmosphere, photorealistic, no people." },
      { titulo: "A fachada do banco", texto: "Vertical 9:16 cinematic night shot of a grand neoclassical bank building with tall marble columns and a heavy bronze door, wet street reflecting golden lights after the rain, light fog, no readable signs, heist movie atmosphere, photorealistic, low angle, no people." },
      { titulo: "O duto de ar", texto: "Vertical 9:16 cinematic shot inside a narrow metal air duct, seen from inside looking forward, cold blue light coming through the vent grilles ahead, dust particles, tense heist movie mood, photorealistic, no people." },
      { titulo: "O corredor dos lasers", texto: "Vertical 9:16 cinematic shot of a polished marble corridor inside a bank at night, crossed by thin bright red security laser beams at different heights, light haze making the lasers visible, a huge round steel vault door glowing at the end of the corridor, photorealistic, no people." },
      { titulo: "A porta do cofre", texto: "Vertical 9:16 close cinematic shot of a giant circular steel bank vault door with a large spoked wheel handle and heavy bolts, brushed metal with reflections, dramatic side lighting in teal and amber, photorealistic, no people." },
      { titulo: "Dentro do cofre", texto: "Vertical 9:16 cinematic shot inside an open bank vault filled floor to ceiling with glowing golden token coins, piles and waves of coins, warm golden light pouring out, sparkles floating in the air, magical and epic, photorealistic, no people." },
    ],
  },
  {
    titulo: "3. As cenas",
    sub: "Primeiro a imagem (personagens + lugar como referência), depois o vídeo animando essa imagem.",
    itens: [
      { titulo: "Abertura · imagem", texto: "Extreme close-up of the evil plush creature from the reference, in the dark warehouse hideout, face lit from below by the amber lamp, furrowed eyebrows, sly smirk, eyes narrowing slowly. Cinematic, shallow depth of field, rain on the window behind." },
      { titulo: "Abertura · vídeo", texto: "Slow push-in on the plush creature's face. It narrows its eyes and its smirk grows. Lightning flashes behind it. Keep the character identical." },
      { titulo: "O plano · imagem", texto: "The woman from the reference (heist outfit) leaning over the blueprint table in the warehouse hideout, pointing at the vault on the map. The evil plush creature stands ON the table next to the blueprints, holding a red marker bigger than its arm, scheming face. Amber lamp light, teal shadows, cinematic heist movie still." },
      { titulo: "O plano · vídeo", texto: "The plush creature draws a big red circle around the vault on the blueprint, then looks up at the woman with an evil grin. She smiles and nods. Slow camera orbit around the table." },
      { titulo: "Chegada · imagem", texto: "Night, rainy street in front of the grand neoclassical bank. The woman in the heist outfit stepping out of a black van, the evil plush creature riding on her shoulder, both looking up at the bank. Wet street reflections, low angle, cinematic." },
      { titulo: "Chegada · vídeo", texto: "She steps out of the van and looks up at the bank. The plush on her shoulder slowly rubs its tiny paws together. Camera cranes up toward the bank columns." },
      { titulo: "Duto de ar · imagem", texto: "Inside a narrow metal air duct: the evil plush creature crawling first with a tiny flashlight, the woman crawling right behind it, face lit by the blue light from the vent grilles, focused expression, eyes open." },
      { titulo: "Duto de ar · vídeo", texto: "They crawl forward through the duct. The plush stops, raises a paw for silence and looks back at her with a sly face. Camera moves backward in front of them." },
      { titulo: "Lasers · imagem", texto: "Marble bank corridor crossed by red laser beams. The small plush creature rolling under the lowest laser like a ball, the woman bending backwards to pass between two lasers, vault door glowing at the end. Haze, cinematic." },
      { titulo: "Lasers · vídeo", texto: "The plush rolls under the lasers and lands in a heroic pose. She bends gracefully between the beams. Slow motion, camera tracking sideways." },
      { titulo: "O cofre · imagem", texto: "In front of the giant circular vault door: the evil plush creature standing on the woman's hands, gripping the huge spoked wheel with both tiny paws, villain face full of effort, she holds it up. Teal and amber light, sparks." },
      { titulo: "O cofre · vídeo", texto: "The plush turns the giant wheel with all its strength, the bolts unlock one by one, the heavy door starts to swing open and golden light spills out onto their faces." },
      { titulo: "Os tokens · imagem", texto: "Inside the open vault full of glowing golden token coins: the woman with her mouth open in amazement, golden light on her face, the evil plush creature sitting on top of a pile of coins, throwing coins in the air with a triumphant evil laugh. Sparkles in the air, epic." },
      { titulo: "Os tokens · vídeo", texto: "Golden coins rain down in slow motion. She laughs in disbelief, the plush throws coins up and winks at the camera. Camera slowly pulls back to reveal the whole vault." },
    ],
  },
];
