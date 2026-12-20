const items = [
  {word:'boots',file:'boots.png',slot:'feet',top:73,width:38,group:'feet'},
  {word:'cap',file:'cap.png',slot:'head',top:0,width:47,group:'head'},
  {word:'coat',file:'coat.png',slot:'body',top:32,width:61,group:'body'},
  {word:'dress',file:'dress.png',slot:'body',top:35,width:57,group:'body'},
  {word:'hoodie',file:'hoodie.png',slot:'body',top:36,width:56,group:'body'},
  {word:'jacket',file:'jacket.png',slot:'body',top:36,width:58,group:'body'},
  {word:'jeans',file:'jeans.png',slot:'lower',top:54,width:30,group:'lower'},
  {word:'jumper',file:'jumper.png',slot:'body',top:36,width:56,group:'body'},
  {word:'shirt',file:'shirt.png',slot:'body',top:36,width:55,group:'body'},
  {word:'shoes',file:'shoes.png',slot:'feet',top:75,width:48,group:'feet'},
  {word:'skirt',file:'skirt.png',slot:'lower',top:55,width:50,group:'lower'},
  {word:'T-shirt',file:'tshirt.png',slot:'body',top:37,width:55,group:'body'},
  {word:'top',file:'top.png',slot:'body',top:39,width:50,group:'body'},
  {word:'tracksuit',file:'tracksuit.png',slot:'body',top:35,width:48,group:'body'},
  {word:'trainers',file:'trainers.png',slot:'feet',top:75,width:48,group:'feet'},
  {word:'trousers',file:'trousers.png',slot:'lower',top:54,width:30,group:'lower'}
];

const $ = id => document.getElementById(id);
const views = ['welcome','quiz','transition','dress','finish'];
let questions = [];
let questionIndex = 0;
let score = 0;
let answered = false;
let outfit = {head:null,body:null,lower:null,feet:null};

function show(view){for(const id of views) $(id).classList.toggle('hidden',id!==view);window.scrollTo({top:0,behavior:'smooth'});}
function shuffle(values){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function speak(word){if(!('speechSynthesis' in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);u.lang='en-GB';u.rate=.8;window.speechSynthesis.speak(u);}
function start(){questions=shuffle(items);questionIndex=0;score=0;answered=false;outfit={head:null,body:null,lower:null,feet:null};$('score').textContent='0';renderQuestion();show('quiz');}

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
  $('quizFeedback').textContent=`Yes! It's ${item.word==='boots'||item.word==='jeans'||item.word==='shoes'||item.word==='trainers'||item.word==='trousers'?'':'a '}${item.word}!`;
  $('progressFill').style.width=`${100*(questionIndex+1)/questions.length}%`;
  $('hearBtn').disabled=false;
  $('nextQuizBtn').textContent=questionIndex===questions.length-1?'В примерочную →':'Следующее слово →';
  $('nextQuizBtn').classList.remove('hidden');
  speak(item.word);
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
  else{outfit[item.slot]=item;$('dressFeedback').textContent=`Great choice! ${item.word}!`;speak(item.word);
    if(item.word==='dress'||item.word==='tracksuit')outfit.lower=null;
    if(item.slot==='lower'&&['dress','tracksuit'].includes(outfit.body?.word))outfit.body=null;
  }
  renderOutfit();
}

function renderOutfit(){
  for(const stage of [$('outfit'),$('finalOutfit')]){
    stage.replaceChildren();
    for(const slot of ['lower','body','head','feet']){
      const item=outfit[slot];if(!item)continue;
      const img=document.createElement('img');img.className='worn';img.dataset.slot=slot;img.src=`assets/${item.file}`;img.alt='';img.style.top=`${item.top}%`;img.style.width=`${item.width}%`;stage.append(img);
    }
  }
  for(const button of $('wardrobe').querySelectorAll('.item-card')){
    const selected=Object.values(outfit).some(item=>item?.word===button.dataset.word);
    button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));
  }
}

function resetOutfit(){outfit={head:null,body:null,lower:null,feet:null};$('dressFeedback').textContent='Choose clothes for your snowman!';renderOutfit();}
function finish(){const chosen=Object.values(outfit).filter(Boolean).map(x=>x.word);if(!chosen.length){$('dressFeedback').textContent='Сначала выбери одежду!';return;}$('finishWords').textContent=`Your snowman is wearing: ${chosen.join(', ')}.`;show('finish');}

$('startBtn').addEventListener('click',start);
$('nextQuizBtn').addEventListener('click',nextQuiz);
$('hearBtn').addEventListener('click',()=>speak(questions[questionIndex].word));
$('dressBtn').addEventListener('click',()=>{renderWardrobe();show('dress');});
$('resetBtn').addEventListener('click',resetOutfit);
$('finishBtn').addEventListener('click',finish);
$('backDressBtn').addEventListener('click',()=>show('dress'));
$('restartBtn').addEventListener('click',start);
