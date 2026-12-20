/* The very same PNG shown in each wardrobe card is placed on the character.
   Coordinates are tuned for the two characters' shared 1024 × 1536 pose. */
const CharacterArt = (() => {
  const placement = {
    boots:     {x:277,y:1230,width:470,height:280},
    hat:       {x:345,y:-28,width:334,height:220},
    coat:      {x:190,y:365,width:644,height:590},
    dress:     {x:205,y:370,width:614,height:570},
    hoodie:    {x:190,y:370,width:644,height:520},
    jacket:    {x:175,y:370,width:674,height:450},
    jeans:     {x:264,y:720,width:496,height:700},
    jumper:    {x:165,y:370,width:694,height:455},
    shirt:     {x:150,y:370,width:724,height:455},
    shoes:     {x:262,y:1350,width:500,height:185},
    skirt:     {x:295,y:735,width:434,height:290},
    'T-shirt': {x:220,y:380,width:584,height:390},
    top:       {x:340,y:390,width:344,height:390},
    tracksuit: {x:170,y:370,width:684,height:1040},
    trainers:  {x:262,y:1350,width:500,height:185},
    trousers:  {x:212,y:720,width:600,height:720}
  };

  function garment(item) {
    const p=placement[item.word];
    return `<image href="assets/${item.file}" x="${p.x}" y="${p.y}" width="${p.width}" height="${p.height}" preserveAspectRatio="none"/>`;
  }

  function render(target, character, outfit) {
    const layers=['lower','body','head','feet'].map(slot=>outfit[slot]?garment(outfit[slot]):'').join('');
    target.innerHTML=`<svg class="character-svg" viewBox="0 0 1024 1536" role="img" aria-label="${character==='girl'?'Девочка':'Мальчик'} в выбранной одежде" xmlns="http://www.w3.org/2000/svg"><image href="assets/${character}.png" x="0" y="0" width="1024" height="1536"/>${layers}</svg>`;
  }

  return {render};
})();
