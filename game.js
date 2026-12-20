const items = [
  {word:'boots',file:'boots.png',audio:'boots.mp3',slot:'feet',top:73,width:57,height:27,group:'feet'},
  {word:'hat',file:'cap.png',audio:'hat.mp3',slot:'head',group:'head'},
  {word:'coat',file:'coat.png',audio:'coat.mp3',slot:'body',top:33,width:84,group:'body'},
  {word:'dress',file:'dress.png',audio:'dress.mp3',slot:'body',top:34,width:82,group:'body'},
  {word:'hoodie',file:'hoodie.png',audio:'hoodie.mp3',slot:'body',top:36,width:76,group:'body'},
  {word:'jacket',file:'jacket.png',audio:'jacket.mp3',slot:'body',top:36,width:78,group:'body'},
  {word:'jeans',file:'jeans.png',audio:'jeans.mp3',slot:'lower',top:52,width:56,height:43,group:'lower'},
  {word:'jumper',file:'jumper.png',audio:'jumper.mp3',slot:'body',top:36,width:77,group:'body'},
  {word:'shirt',file:'shirt.png',audio:'shirt.mp3',slot:'body',top:36,width:76,group:'body'},
  {word:'shoes',file:'shoes.png',audio:'shoes.mp3',slot:'feet',top:75,width:60,height:26,group:'feet'},
  {word:'skirt',file:'skirt.png',audio:'skirt.mp3',slot:'lower',top:52,width:78,group:'lower'},
  {word:'T-shirt',file:'tshirt.png',audio:'tshirt.mp3',slot:'body',top:37,width:76,group:'body'},
  {word:'top',file:'top.png',audio:'top.mp3',slot:'body',top:38,width:74,group:'body'},
  {word:'tracksuit',file:'tracksuit.png',audio:'tracksuit.mp3',slot:'body',top:29,width:70,height:70,group:'body'},
  {word:'trainers',file:'trainers.png',audio:'trainers.mp3',slot:'feet',top:75,width:60,height:26,group:'feet'},
  {word:'trousers',file:'trousers.png',audio:'trousers.mp3',slot:'lower',top:52,width:56,height:43,group:'lower'}
];

const $ = id => document.getElementById(id);
const views = ['welcome','quiz','transition','chooseCharacter','dress','finish'];
let questions = [];
let questionIndex = 0;
let score = 0;
let answered = false;
let outfit = {head:null,body:null,lower:null,feet:null};
let character = 'boy';
const voiceAudio = new Audio();
voiceAudio.preload = 'auto';

function show(view){for(const id of views) $(id).classList.toggle('hidden',id!==view);$('homeBtn').classList.toggle('hidden',view==='welcome');$('scoreBadge').classList.toggle('hidden',!['quiz','transition'].includes(view));window.scrollTo({top:0,behavior:'smooth'});}
function shuffle(values){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function playVoice(item){voiceAudio.pause();voiceAudio.src=`assets/audio/${item.audio}`;voiceAudio.currentTime=0;voiceAudio.play().catch(()=>{});}
function startQuiz(){questions=shuffle(items);questionIndex=0;score=0;answered=false;$('score').textContent='0';renderQuestion();show('quiz');}
function startDress(){outfit={head:null,body:null,lower:null,feet:null};show('chooseCharacter');}
function chooseCharacter(choice){character=choice;$('dressHeading').textContent=choice==='girl'?'Choose her clothes!':'Choose his clothes!';$('dressFeedback').textContent='Choose clothes for your character!';renderWardrobe();show('dress');}
function phrase(item){return ['boots','jeans','shoes','trainers','trousers'].includes(item.word)?`These are ${item.word}!`:`This is a ${item.word}!`;}

function renderQuestion(){
  answered=false;
  const item=questions[questionIndex];
  $('quizProgress').textContent=`${questionIndex+1} / ${questions.length}`;
  $('progressFill').style.width=`${100*questionIndex/questions.length}%`;
  $('quizImage').src=`assets/${item.file}`;
  $('quizImage').alt='Картинка с предметом одежды. Выбери его английское название.';
  $('quizFeedback').className='feedback';
  $('quizFeedback').textContent='Выбери один вариант.';
  $('nextQuizBtn').classList.add('hidden');
  $('hearBtn').disabled=true;
  const same=shuffle(items.filter(x=>x.word!==item.word&&x.group===item.group));
  const others=shuffle(items.filter(x=>x.word!==item.word&&!same.includes(x)));
  const choices=shuffle([item,...same,...others].slice(0,3));
  const box=$('quizChoices');box.replaceChildren();
  for(const choice of choices){const btn=document.createElement('button');btn.type='button';btn.className='choice';btn.textContent=choice.word;btn.addEventListener('click',()=>chooseWord(btn,choice,item));box.append(btn);}
}

function chooseWord(button,choice,item){
  if(answered)return;
  if(choice.word!==item.word){
    button.classList.add('wrong');
    $('quizFeedback').className='feedback bad';
    $('quizFeedback').textContent='Try again! Попробуй ещё раз.';
    window.setTimeout(()=>button.classList.remove('wrong'),750);
    return;
  }
  answered=true;score++;$('score').textContent=String(score);
  button.classList.add('correct');
  $('quizFeedback').className='feedback good';
  $('quizFeedback').textContent=`Yes! ${phrase(item)}`;
  $('progressFill').style.width=`${100*(questionIndex+1)/questions.length}%`;
  $('hearBtn').disabled=false;
  $('nextQuizBtn').textContent=questionIndex===questions.length-1?'В примерочную →':'Следующее слово →';
  $('nextQuizBtn').classList.remove('hidden');
  playVoice(item);
}

function nextQuiz(){if(!answered)return;if(questionIndex===questions.length-1){show('transition');return;}questionIndex++;renderQuestion();}

function renderWardrobe(){
  const box=$('wardrobe');box.replaceChildren();
  for(const item of items){
    const btn=document.createElement('button');btn.type='button';btn.className='item-card';btn.dataset.word=item.word;
    btn.setAttribute('aria-label',`Выбрать ${item.word}`);
    const img=document.createElement('img');img.src=`assets/${item.file}`;img.alt='';
    const label=document.createElement('span');label.textContent=item.word;
    btn.append(img,label);btn.addEventListener('click',()=>chooseClothing(item));box.append(btn);
  }
  renderOutfit();
}

function chooseClothing(item){
  if(outfit[item.slot]?.word===item.word){outfit[item.slot]=null;$('dressFeedback').textContent=`${item.word} off!`;}
  else{outfit[item.slot]=item;$('dressFeedback').textContent=`Great choice! ${item.word}!`;playVoice(item);
    if(item.word==='dress'||item.word==='tracksuit')outfit.lower=null;
    if(item.slot==='lower'&&['dress','tracksuit'].includes(outfit.body?.word))outfit.body=null;
  }
  renderOutfit();
}

function renderOutfit(){
  CharacterArt.render($('outfit'),character,outfit);
  CharacterArt.render($('finalOutfit'),character,outfit);
  $('characterName').textContent=character==='girl'?'GIRL':'BOY';
  for(const button of $('wardrobe').querySelectorAll('.item-card')){
    const selected=Object.values(outfit).some(item=>item?.word===button.dataset.word);
    button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));
  }
}

function resetOutfit(){outfit={head:null,body:null,lower:null,feet:null};$('dressFeedback').textContent='Choose clothes for your character!';renderOutfit();}
function finish(){const chosen=Object.values(outfit).filter(Boolean).map(x=>x.word);if(!chosen.length){$('dressFeedback').textContent='Сначала выбери одежду!';return;}$('finishWords').textContent=`${character==='girl'?'She':'He'} is wearing: ${chosen.join(', ')}.`;show('finish');}

$('quizStartBtn').addEventListener('click',startQuiz);
$('dressStartBtn').addEventListener('click',startDress);
$('homeBtn').addEventListener('click',()=>show('welcome'));
$('nextQuizBtn').addEventListener('click',nextQuiz);
$('hearBtn').addEventListener('click',()=>playVoice(questions[questionIndex]));
$('dressBtn').addEventListener('click',startDress);
for(const button of document.querySelectorAll('[data-character]'))button.addEventListener('click',()=>chooseCharacter(button.dataset.character));
$('switchCharacterBtn').addEventListener('click',()=>show('chooseCharacter'));
$('resetBtn').addEventListener('click',resetOutfit);
$('finishBtn').addEventListener('click',finish);
$('backDressBtn').addEventListener('click',()=>show('dress'));
$('restartBtn').addEventListener('click',()=>show('welcome'));
