/* ─────────────────────────────────────────────────────────────
   달빛콩 타로 · 오늘의 운세
   22장 메이저 아르카나 · 총운 / 재물운 / 연애운
   개인정보 수집·저장 없음 (localStorage도 쓰지 않아요)
   ───────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };

  /* ───────── 카드 앞면 그림 (금빛 선화) ───────── */
  var ART = {
    fool: '<path d="M74 22a17 17 0 1 0 12 29 21 21 0 0 1-12-29Z"/><path d="M14 96h34l8-8"/><circle cx="60" cy="50" r="4.6"/><path d="M60 55v15M53 64l7-5 7 5M53 70l7 22M67 70l-7 22"/><path d="M40 32l1.8 4.7L46 38.5l-4.2 1.8L40 45l-1.8-4.7L34 38.5l4.2-1.8Z" fill="currentColor" stroke="none"/>',
    magician: '<ellipse cx="52" cy="56" rx="8.6" ry="6.4"/><ellipse cx="68" cy="56" rx="8.6" ry="6.4"/><path d="M60 16v24"/><path d="M60 11l2.8 6.8H57.2Z" fill="currentColor" stroke="none"/><path d="M22 96h76M30 96v-9h11v9M79 96v-9h11v9"/><circle cx="60" cy="78" r="4.2"/>',
    priestess: '<path d="M36 32v62M84 32v62M28 32h16M76 32h16M28 94h16M76 94h16"/><path d="M60 22a13 13 0 1 0 9 22 16 16 0 0 1-9-22Z"/><path d="M48 64h24M48 72h24"/><circle cx="60" cy="84" r="3" fill="currentColor" stroke="none"/>',
    empress: '<path d="M60 42c-7-8-21-4-21 6 0 10 13 17 21 23 8-6 21-13 21-23 0-10-14-14-21-6Z"/><path d="M44 26l4.5 8 5.5-6 6 6 6-6 4.5 8"/><path d="M24 96c7-11 19-16 36-16s29 5 36 16"/><circle cx="60" cy="62" r="2.4" fill="currentColor" stroke="none"/>',
    emperor: '<path d="M34 96V52M86 96V52M34 52h52"/><path d="M42 52v-7M54 52v-7M66 52v-7M78 52v-7"/><path d="M60 20v22M51 30h18"/><path d="M46 38c-7-4-9-11-7-16M74 38c7-4 9-11 7-16"/><path d="M20 96h80"/>',
    hierophant: '<path d="M60 22v58M48 34h24M43 48h34M50 62h20"/><circle cx="60" cy="15" r="4.2"/><path d="M38 88c7 6 14 8 22 8s15-2 22-8"/><path d="M30 96h60"/>',
    lovers: '<circle cx="46" cy="54" r="15"/><circle cx="74" cy="54" r="15"/><path d="M60 32v-8M56 20l4-6 4 6"/><path d="M60 78v18M52 90h16"/><path d="M46 48c-3 3-3 8 0 11M74 48c3 3 3 8 0 11"/>',
    chariot: '<circle cx="60" cy="64" r="19"/><circle cx="60" cy="64" r="6.5"/><path d="M60 45v-6M60 83v6M41 64h-6M79 64h6M47 51l-4.4-4.4M73 51l4.4-4.4M47 77l-4.4 4.4M73 77l4.4 4.4"/><path d="M40 32c6-8 34-8 40 0"/><path d="M28 96h64"/>',
    strength: '<circle cx="60" cy="38" r="12"/><path d="M50 50c-10 7-13 19-5 26 6 6 24 6 30 0 8-7 5-19-5-26"/><path d="M22 96c10-8 23-12 38-12s28 4 38 12"/><circle cx="60" cy="38" r="3" fill="currentColor" stroke="none"/>',
    hermit: '<path d="M44 96V54c0-13 7-21 16-21s16 8 16 21v42"/><circle cx="60" cy="68" r="9"/><path d="M60 59v-5"/><path d="M60 22l2.2 5.6 5.6 2.2-5.6 2.2L60 37.6l-2.2-5.6-5.6-2.2 5.6-2.2Z" fill="currentColor" stroke="none"/><path d="M36 96h48"/>',
    wheel: '<circle cx="60" cy="58" r="26"/><circle cx="60" cy="58" r="7"/><path d="M60 32v-6M60 84v6M34 58h-6M86 58h6M43 41l-4.2-4.2M77 41l4.2-4.2M43 75l-4.2 4.2M77 75l4.2 4.2"/><path d="M44 74c5-7 27-7 32 0"/><path d="M40 96h40"/><circle cx="60" cy="58" r="2.6" fill="currentColor" stroke="none"/>',
    justice: '<path d="M60 22v64M50 30h20"/><circle cx="60" cy="15" r="4"/><path d="M24 44h72"/><path d="M24 44v12M96 44v12"/><path d="M12 56h24M84 56h24"/><path d="M12 56c0 9 5.4 13 12 13s12-4 12-13M84 56c0 9 5.4 13 12 13s12-4 12-13"/><path d="M42 94h36"/>',
    hanged: '<path d="M28 22h64"/><path d="M60 22v12"/><circle cx="60" cy="42" r="6"/><path d="M60 48v14M60 54l-11 8M60 54l11 8M60 62l-9 15M60 62l9 15"/><path d="M38 96h44"/><path d="M46 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="currentColor" stroke="none"/>',
    death: '<path d="M60 18v54"/><path d="M60 18c9 0 15 7 15 15M60 18c-9 0-15 7-15 15"/><path d="M38 96c0-21 10-31 22-31s22 10 22 31"/><path d="M60 44c-5 0-8 4-8 7 0 5 5 8 8 11 3-3 8-6 8-11 0-3-3-7-8-7Z"/><path d="M27 96h66"/>',
    temperance: '<path d="M30 34h22l-3 12c-2 8-14 8-16 0Z"/><path d="M68 74h22l-3 12c-2 8-14 8-16 0Z"/><path d="M50 48c11 8 1 18 11 24"/><path d="M60 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="currentColor" stroke="none"/><circle cx="60" cy="94" r="2.2" fill="currentColor" stroke="none"/>',
    devil: '<path d="M42 62c0-14 8-23 18-23s18 9 18 23"/><path d="M42 62c-7-4-9-13-5-19M78 62c7-4 9-13 5-19"/><circle cx="60" cy="54" r="4.2"/><path d="M44 80c6-6 26-6 32 0"/><path d="M50 90c0 4 4.5 6 10 6s10-2 10-6"/><path d="M36 96h48"/><path d="M60 60v12M55 66h10"/>',
    tower: '<path d="M42 96V48h36v48"/><path d="M42 48l5-12 6 7 7-11 7 11 6-7 5 12"/><path d="M60 14l-8 17h7l-5 11 15-17h-7l5-11Z" fill="currentColor" stroke="none"/><path d="M52 66h6v7h-6zM66 66h6v7h-6z"/><path d="M26 96h68"/>',
    star: '<path d="M60 18l4.6 13L78 36l-13.4 5L60 54l-4.6-13L42 36l13.4-5Z"/><path d="M32 46l2 5.2 5.2 2-5.2 2-2 5.2-2-5.2-5.2-2 5.2-2Z" fill="currentColor" stroke="none"/><path d="M88 54l1.6 4.2 4.2 1.6-4.2 1.6L88 66l-1.6-4.2L82 60l4.2-1.6Z" fill="currentColor" stroke="none"/><path d="M28 88c10-6 22-6 32 0s22 6 32 0"/><path d="M32 96c10-5 20-5 28 0s18 5 28 0"/>',
    moon: '<path d="M66 22a20 20 0 1 0 12 32 24 24 0 0 1-12-32Z"/><path d="M36 96V74h11v22M73 96V74h11v22"/><path d="M60 96V64"/><path d="M60 78c-7 4-11 10-11 18M60 78c7 4 11 10 11 18"/><circle cx="60" cy="60" r="2" fill="currentColor" stroke="none"/>',
    sun: '<circle cx="60" cy="50" r="16"/><path d="M60 22v-8M60 78v8M32 50h-8M88 50h8M40 30l-6-6M80 30l6-6M40 70l-6 6M80 70l6 6"/><path d="M60 86v10"/><path d="M38 96c7-7 15-7 22 0s15 7 22 0"/><circle cx="60" cy="50" r="3" fill="currentColor" stroke="none"/>',
    judgement: '<path d="M26 44c8-9 18-9 24-3l12 9-12 9c-6 6-16 6-24-3"/><path d="M62 40h32l-8 10 8 10H62Z"/><path d="M40 88c6-6 14-6 20 0M64 88c6-6 14-6 20 0"/>',
    world: '<ellipse cx="60" cy="58" rx="23" ry="31"/><ellipse cx="60" cy="58" rx="14" ry="22"/><circle cx="60" cy="58" r="4"/><path d="M60 12v6M60 98v6M28 58h-6M98 58h6"/><path d="M31 27l1.8 4.6 4.6 1.8-4.6 1.8L31 40l-1.8-4.8L24.6 33.4l4.6-1.8Z" fill="currentColor" stroke="none"/><path d="M89 76l1.6 4.2 4.2 1.6-4.2 1.6L89 88l-1.6-4.6-4.2-1.6 4.2-1.6Z" fill="currentColor" stroke="none"/>'
  };

  /* ───────── 22장 메이저 아르카나 ───────── */
  var CARDS = [
    { id:'fool', num:'0', name:'바보', en:'The Fool', art:'fool', sub:'설레는 첫걸음',
      kw:{ total:['시작','자유','설렘'], money:['새 수입','가벼운 지출','무리한 베팅 주의'], love:['첫 만남','고백','가벼운 인연'] },
      say:{
        total:'아직 계획이 반쯤이어도 괜찮아요. 오늘은 완벽한 준비보다 가벼운 첫 한 걸음이 운을 열어요. 망설이던 그 일, 딱 하나만 시작해 보세요.',
        money:'새로운 수입의 씨앗이 보이는 날이에요. 다만 한 번에 크게보다 작게 여러 번이 오늘의 재물 흐름이에요. 충동 결제는 하루만 미뤄 두세요.',
        love:'먼저 다가가는 쪽이 오늘은 유리해요. 가벼운 안부 한 줄이 생각보다 큰 파장을 만들어요. 아직 마음을 정하지 못했다면 설렘 자체를 즐겨도 괜찮아요.'
      },
      color:{ name:'코랄 오렌지', hex:'#FF9B71' }, item:{ e:'🎈', name:'작은 풍선' } },

    { id:'magician', num:'I', name:'마법사', en:'The Magician', art:'magician', sub:'의지가 현실이 되는 날',
      kw:{ total:['재능','집중','실행'], money:['재능 수익화','제안','견적'], love:['표현','매력','진심'] },
      say:{
        total:'필요한 재료는 이미 다 손에 있어요. 오늘은 아이디어를 말로만 두지 말고, 하나를 실제 모양으로 만들어 보는 날이에요.',
        money:'재능이 돈이 되는 길이 열려요. 제안서·견적서·판매글처럼 보여지는 문서 하나를 정리해 두면 그게 시작점이 돼요.',
        love:'말솜씨가 매력이 되는 날이에요. 진심을 조금 더 또렷하게, 장난처럼 가볍지 않게 전해 보세요.'
      },
      color:{ name:'골드', hex:'#F2C14E' }, item:{ e:'✒️', name:'만년필' } },

    { id:'priestess', num:'II', name:'여사제', en:'The High Priestess', art:'priestess', sub:'말하지 않은 진실',
      kw:{ total:['직감','관찰','침묵'], money:['조건 확인','지출 점검','보류'], love:['눈치','기다림','비밀'] },
      say:{
        total:'설명하기 어려운 느낌이 오늘의 정답에 가까워요. 결론을 서두르지 말고 하루만 더 관찰해 보세요.',
        money:'숫자 뒤에 숨은 조건을 확인하세요. 지금은 벌기보다 새는 곳을 막는 쪽이 확실히 이득이에요.',
        love:'상대가 말하지 않은 것을 먼저 알아차릴 수 있어요. 다만 추측으로 단정하지는 마세요. 기다림이 관계를 깊게 해요.'
      },
      color:{ name:'미드나잇 블루', hex:'#2E3A6E' }, item:{ e:'🌙', name:'달 모양 스탠드' } },

    { id:'empress', num:'III', name:'여황제', en:'The Empress', art:'empress', sub:'풍요의 손길',
      kw:{ total:['풍요','돌봄','감각'], money:['기분 소비','선물','여유'], love:['다정함','스킨십','안정'] },
      say:{
        total:'오늘은 나를 잘 돌보는 것이 곧 운을 키우는 일이에요. 따뜻한 밥, 좋은 향, 편한 옷. 감각을 좋게 하는 선택이 하루를 바꿔요.',
        money:'쓰는 돈이 아깝지 않은 날이에요. 다만 기분 좋은 소비와 꼭 필요한 소비를 한 번만 나눠 보세요.',
        love:'애정 표현이 자연스럽게 통해요. 스킨십·칭찬·작은 선물처럼 손에 잡히는 다정함이 좋아요.'
      },
      color:{ name:'로즈 핑크', hex:'#F2A3B3' }, item:{ e:'🌷', name:'튤립 한 송이' } },

    { id:'emperor', num:'IV', name:'황제', en:'The Emperor', art:'emperor', sub:'단단한 울타리',
      kw:{ total:['질서','책임','결단'], money:['고정비','예산','자동결제'], love:['규칙','경계','약속'] },
      say:{
        total:'오늘은 감정보다 순서가 중요해요. 해야 할 일 세 가지를 적고, 위에서부터 하나씩 지워 보세요.',
        money:'고정비를 점검하기 좋은 날이에요. 구독·자동결제 목록을 한 번 훑으면 뜻밖의 새는 돈이 보여요.',
        love:'관계의 규칙을 말해도 괜찮은 날이에요. 서운한 것을 담아두지 말고 짧고 분명하게 전하세요.'
      },
      color:{ name:'딥 그린', hex:'#2F6B52' }, item:{ e:'🗝️', name:'오래된 열쇠' } },

    { id:'hierophant', num:'V', name:'교황', en:'The Hierophant', art:'hierophant', sub:'배움과 안내',
      kw:{ total:['조언','배움','신뢰'], money:['공식 안내','전문가','확인'], love:['소개','공식','검증'] },
      say:{
        total:'혼자 고민하지 마세요. 오늘은 이미 지나온 사람의 조언이 가장 빠른 지름길이에요.',
        money:'전문가나 공식 안내를 먼저 확인하세요. 검색 한 번이 손해를 막는 날이에요.',
        love:'소개나 모임처럼 검증된 자리에서 좋은 인연이 와요. 관계를 공식석상에 꺼내는 것도 잘 어울려요.'
      },
      color:{ name:'샌드 베이지', hex:'#D9C3A0' }, item:{ e:'📖', name:'손때 묻은 책' } },

    { id:'lovers', num:'VI', name:'연인', en:'The Lovers', art:'lovers', sub:'마음의 선택',
      kw:{ total:['사랑','선택','조화'], money:['공동 지출','나눔','균형'], love:['확신','표현','우리'] },
      say:{
        total:'오늘은 선택의 날이에요. 둘 다 좋아 보인다면 미루지 말고 하나를 골라야 다음이 열려요.',
        money:'같이 쓰는 돈에서 균형을 맞추세요. 누가 더 냈는지보다 어떻게 나눌지를 정하면 마음이 편해져요.',
        love:'마음이 분명해지는 날이에요. 좋아하는 마음을 확인했다면 표현하세요. 만나는 중이라면 오늘은 우리를 이야기하기 좋아요.'
      },
      color:{ name:'라벤더', hex:'#B9A2E3' }, item:{ e:'💌', name:'손편지' } },

    { id:'chariot', num:'VII', name:'전차', en:'The Chariot', art:'chariot', sub:'멈추지 않는 추진력',
      kw:{ total:['전진','속도','의지'], money:['목표 금액','결제','계획'], love:['밀고 나가기','약속','고백'] },
      say:{
        total:'속도를 내도 좋은 날이에요. 다만 방향을 한 번 확인하고 출발하세요. 밀어붙이면 통하는 하루예요.',
        money:'목표 금액을 정하고 움직이면 빠르게 가까워져요. 계획된 큰 지출은 오히려 이득이 되기도 해요.',
        love:'연락·약속·고백 모두 밀고 나가세요. 오늘의 주저함은 상대에게 관심 없음으로 보여요.'
      },
      color:{ name:'실버', hex:'#C9CED9' }, item:{ e:'🎧', name:'좋아하는 플레이리스트' } },

    { id:'strength', num:'VIII', name:'힘', en:'Strength', art:'strength', sub:'부드러운 용기',
      kw:{ total:['인내','용기','조련'], money:['참는 소비','절약','습관'], love:['다독임','화해','신뢰'] },
      say:{
        total:'오늘의 답은 세게가 아니라 부드럽게예요. 화가 나도 한 박자 쉬면 오히려 이겨요.',
        money:'참는 소비가 복이 되는 날이에요. 장바구니에 담아 두고 하루만 기다려 보세요.',
        love:'서운함을 부드럽게 꺼내는 것이 진짜 용기예요. 목소리를 낮추면 상대가 더 가까워져요.'
      },
      color:{ name:'테라코타', hex:'#C86B4E' }, item:{ e:'🧣', name:'부드러운 목도리' } },

    { id:'hermit', num:'IX', name:'은둔자', en:'The Hermit', art:'hermit', sub:'혼자만의 등불',
      kw:{ total:['성찰','거리두기','정리'], money:['지출 복기','충동 이유','저축'], love:['거리','준비','기다림'] },
      say:{
        total:'사람을 잠깐 멀리해도 괜찮은 날이에요. 혼자 정리한 생각이 한 해의 방향을 바꿔요.',
        money:'지출을 한 달치 되돌아보며 왜 샀는지를 물어보세요. 그 답이 다음 돈 벌 곳을 알려줘요.',
        love:'연락을 재촉하지 말고 내 마음이 준비될 때까지 기다려 보세요. 거리는 끝이 아니라 정비예요.'
      },
      color:{ name:'인디고', hex:'#3B3F72' }, item:{ e:'🕯️', name:'향초' } },

    { id:'wheel', num:'X', name:'운명의 수레바퀴', en:'Wheel of Fortune', art:'wheel', sub:'돌아오는 타이밍',
      kw:{ total:['전환','행운','타이밍'], money:['환급','정산','때'], love:['재회','우연','인연'] },
      say:{
        total:'흐름이 바뀌는 날이에요. 막혀 있던 일이 예상 밖의 방식으로 풀릴 수 있으니, 오늘은 기다리는 것도 전략이에요.',
        money:'타이밍 운이 좋아요. 미뤄 둔 환급·정산·청구를 오늘 처리하면 돌아오는 돈이 있어요.',
        love:'인연의 때가 다시 돌아와요. 오래된 연락이 오거나 우연이 만남처럼 느껴질 수 있어요.'
      },
      color:{ name:'바이올렛', hex:'#8E6FC9' }, item:{ e:'🪙', name:'동전 지갑' } },

    { id:'justice', num:'XI', name:'정의', en:'Justice', art:'justice', sub:'정확한 저울',
      kw:{ total:['균형','사실','책임'], money:['계약','정산서','근거'], love:['공평','솔직','조건'] },
      say:{
        total:'오늘은 정확함이 무기예요. 감정보다 사실, 느낌보다 근거를 챙기면 유리해요.',
        money:'계약서와 정산서를 꼼꼼히 읽으세요. 작은 조문 하나가 다음 달의 돈을 지켜요.',
        love:'서로의 몫을 공평하게 이야기해 보세요. 솔직한 조건이 오히려 관계를 편하게 해요.'
      },
      color:{ name:'아이보리', hex:'#F1E7D6' }, item:{ e:'📿', name:'진주 목걸이' } },

    { id:'hanged', num:'XII', name:'매달린 사람', en:'The Hanged Man', art:'hanged', sub:'잠깐의 멈춤',
      kw:{ total:['관점','기다림','양보'], money:['묶인 돈','관망','재해석'], love:['한 걸음 뒤','이해','인내'] },
      say:{
        total:'오늘은 서두르지 마세요. 잠깐 멈추면 그동안 안 보이던 게 보여요. 거꾸로 보면 답이 나오는 하루예요.',
        money:'돈이 묶였다면 지금 주무르지 말고 두세요. 대신 다른 관점으로 새 수입을 상상해 보세요.',
        love:'한 걸음 물러나 상대의 입장에서 보세요. 지금은 밀고 나가기보다 기다리는 쪽이 유리해요.'
      },
      color:{ name:'스카이 블루', hex:'#8FC7E8' }, item:{ e:'☕', name:'따뜻한 아메리카노' } },

    { id:'death', num:'XIII', name:'죽음', en:'Death', art:'death', sub:'끝이 아니라 갈아입기',
      kw:{ total:['마무리','재생','정리'], money:['구독 정리','계좌','이동'], love:['한 챕터','정리','새 시작'] },
      say:{
        total:'끝내야 새로 시작돼요. 미련이 남은 일 하나를 오늘 정리하면 다음 문이 열려요.',
        money:'안 쓰는 구독과 비효율 계좌를 정리하세요. 버리는 게 곧 채우는 일이에요.',
        love:'관계의 한 챕터가 접어지는 날일 수 있어요. 끝이 나쁜 것만은 아니니 감정을 정직하게 마주해 보세요.'
      },
      color:{ name:'차콜 그레이', hex:'#4A4A55' }, item:{ e:'🧴', name:'새 향수' } },

    { id:'temperance', num:'XIV', name:'절제', en:'Temperance', art:'temperance', sub:'섞임의 예술',
      kw:{ total:['균형','조율','절제'], money:['반반 리듬','소액','꾸준함'], love:['속도 조절','리듬','중간'] },
      say:{
        total:'적당함이 가장 큰 무기가 되는 날이에요. 한 번 더 섞고, 한 번 더 재 보세요.',
        money:'수입과 지출을 비슷한 리듬으로 맞춰 보세요. 무리한 투자보다 꾸준한 소액이 유리해요.',
        love:'속도 조절이 필요해요. 밀당을 기술처럼 쓰기보다 서로의 리듬을 맞추면 깊어져요.'
      },
      color:{ name:'민트', hex:'#9CD8C4' }, item:{ e:'🍵', name:'캐모마일 티' } },

    { id:'devil', num:'XV', name:'악마', en:'The Devil', art:'devil', sub:'달콤한 족쇄',
      kw:{ total:['유혹','집착','끊어내기'], money:['스트레스 소비','지름신','구독'], love:['질투','확인 욕구','거리'] },
      say:{
        total:'오늘은 끌리는 것에 솔직해져야 해요. 다만 달콤한 유혹이 내 시간과 돈을 가져가지 않게 한 번 확인하세요.',
        money:'지르고 싶은 결제가 있다면 원인을 찾아보세요. 오늘은 스트레스성 소비가 유난히 잘 보여요.',
        love:'집착과 질투가 슬쩍 올라오는 날이에요. 확인하고 싶은 마음은 이해되지만 먼저 숨을 고르세요.'
      },
      color:{ name:'버건디', hex:'#7E2338' }, item:{ e:'🍫', name:'다크 초콜릿' } },

    { id:'tower', num:'XVI', name:'탑', en:'The Tower', art:'tower', sub:'무너져야 보이는 것',
      kw:{ total:['변화','충격','해방'], money:['지출 사고','정기결제','점검'], love:['폭발','솔직','재정비'] },
      say:{
        total:'예상 못 한 일로 계획이 흔들릴 수 있어요. 하지만 무너진 자리에서 진짜 필요한 게 보여요.',
        money:'작은 지출 사고를 조심하세요. 확인 문자와 정기결제를 오늘 한 번만 점검하면 막을 수 있어요.',
        love:'말하지 않던 것이 터져 나올 수 있어요. 다행히 터진 뒤가 오히려 솔직해져요.'
      },
      color:{ name:'오렌지 레드', hex:'#E0523F' }, item:{ e:'🪴', name:'새 화분' } },

    { id:'star', num:'XVII', name:'별', en:'The Star', art:'star', sub:'회복의 빛',
      kw:{ total:['희망','치유','소원'], money:['준비의 결실','적립','청약'], love:['바람','설렘','좋은 기운'] },
      say:{
        total:'회복의 기운이 있어요. 아팠던 마음이 오늘 조금 가벼워질 수 있으니, 밤하늘을 한 번 올려다보세요.',
        money:'오래 준비한 일이 현실로 가까워져요. 크게 벌기보다 꾸준히 적립하는 계획이 좋아요.',
        love:'바라는 마음이 현실을 부르는 날이에요. 좋아하는 사람에게 좋은 기운이 오해 없이 전해져요.'
      },
      color:{ name:'페일 골드', hex:'#FFE3A3' }, item:{ e:'⭐', name:'별 모양 스티커' } },

    { id:'moon', num:'XVIII', name:'달', en:'The Moon', art:'moon', sub:'흐릿한 확신',
      kw:{ total:['직감','불안','비밀'], money:['숨은 비용','야간 결제','확인'], love:['분위기','추측','질문'] },
      say:{
        total:'오늘은 모든 게 흐릿하게 느껴질 수 있어요. 확신이 들지 않는다면 중요한 결정은 하루만 미루세요.',
        money:'숨은 비용이 있으니 영수증과 청구서를 확인하세요. 밤늦은 결제는 특히 조심하세요.',
        love:'상대의 말보다 분위기에 흔들리기 쉬워요. 추측으로 확인하지 말고 한 번 물어보세요.'
      },
      color:{ name:'실버 그레이', hex:'#C9C4D6' }, item:{ e:'🐚', name:'조개껍데기' } },

    { id:'sun', num:'XIX', name:'태양', en:'The Sun', art:'sun', sub:'한낮의 확신',
      kw:{ total:['기쁨','성과','드러남'], money:['수익 인증','판매','성과'], love:['공개','칭찬','함께'] },
      say:{
        total:'밝은 기운이 하루를 덮는 날이에요. 미뤄 둔 발표·연락·인사를 하기 좋아요. 웃는 얼굴이 운을 데려와요.',
        money:'성과가 눈에 보이는 날이에요. 수익을 기록하거나 공유하면 다음 일이 따라와요.',
        love:'관계가 환하게 드러나는 날이에요. 함께 찍은 사진, 공개적인 칭찬이 특히 좋아요.'
      },
      color:{ name:'옐로우', hex:'#FFD447' }, item:{ e:'🕶️', name:'선글라스' } },

    { id:'judgement', num:'XX', name:'심판', en:'Judgement', art:'judgement', sub:'다시 부르는 이름',
      kw:{ total:['부활','소명','연락'], money:['미뤄 둔 서류','정산','기록'], love:['재회','답장','새 출발'] },
      say:{
        total:'오래된 일이 다시 불려 나오는 날이에요. 부끄러워 말고, 그때보다 나아진 나로 답하세요.',
        money:'미뤄 둔 서류와 정산이 해결돼요. 정리해 둔 기록이 돈으로 돌아올 수 있어요.',
        love:'잊고 있던 인연에게서 연락이 와요. 지금의 나로 답하면 관계가 새로 시작돼요.'
      },
      color:{ name:'페일 블루', hex:'#BDD7F0' }, item:{ e:'📞', name:'오래된 친구에게 보내는 문자' } },

    { id:'world', num:'XXI', name:'세계', en:'The World', art:'world', sub:'한 바퀴의 완성',
      kw:{ total:['완성','확장','여행'], money:['목표 마무리','정산','다음 문'], love:['안정','여행','소개'] },
      say:{
        total:'한 바퀴가 완성되는 날이에요. 끝낸 일을 스스로 인정해 주세요. 그리고 다음 여행지를 그려 보세요.',
        money:'하나의 목표가 마무리돼요. 정산과 보고를 마치면 다음 수입의 문이 열려요.',
        love:'관계가 안정된 자리로 들어가요. 함께 여행을 계획하거나 소개하는 이야기가 잘 어울려요.'
      },
      color:{ name:'에메랄드', hex:'#35A47B' }, item:{ e:'🧳', name:'작은 캐리어' } }
  ];

  var CAT = {
    total: { label: '총운', icon: '🌙', res: '오늘의 총운' },
    money: { label: '재물운', icon: '💰', res: '오늘의 재물운' },
    love:  { label: '연애운', icon: '💗', res: '오늘의 연애운' }
  };

  /* ───────── 요소 ───────── */
  var screens = { intro: $('#s-intro'), pick: $('#s-pick'), result: $('#s-result') };
  var deckEl = $('#deck'), revealBtn = $('#revealBtn'), pickCat = $('#pickCat'), pickHint = $('#pickHint');
  var stage = $('#stage');
  var state = { cat: 'total', cards: [], chosen: -1, busy: false };

  /* ───────── 별 배경 ───────── */
  (function stars() {
    var box = $('#stars'), n = window.innerWidth < 700 ? 54 : 90, html = '';
    for (var i = 0; i < n; i++) {
      var s = (Math.random() * 1.9 + 0.7).toFixed(1);
      html += '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;top:' +
              (Math.random() * 100).toFixed(2) + '%;width:' + s + 'px;height:' + s +
              'px;animation-delay:' + (Math.random() * 4).toFixed(2) + 's"></i>';
    }
    box.innerHTML = html;
  })();

  /* ───────── 화면 ───────── */
  function show(name) {
    Object.keys(screens).forEach(function (k) {
      screens[k].classList.toggle('active', k === name);
    });
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function cardFrontHTML(card, withNum) {
    return '<span class="tf">' +
      (withNum ? '<span class="num">' + card.num + '</span>' : '') +
      '<span class="corner c1"></span><span class="corner c2"></span>' +
      '<span class="corner c3"></span><span class="corner c4"></span>' +
      (withNum ? '<span class="cname">' + card.en + '</span>' : '') +
      '<svg class="art" viewBox="8 2 104 112" fill="none" stroke="currentColor" ' +
      'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ART[card.art] + '</svg></span>';
  }

  var backHTML = '<span class="cback"><svg viewBox="0 0 100 100" fill="none" aria-hidden="true">' +
    '<path d="M64 16a32 32 0 1 0 20 54 38 38 0 0 1-20-54Z" stroke="#F2D69C" stroke-width="1.2"/>' +
    '<path d="M24 36l1.5 4 4 1.5-4 1.5L24 47l-1.5-4-4-1.5 4-1.5Z" fill="#F2D69C" opacity=".8"/>' +
    '<path d="M76 62l1.2 3.2 3.2 1.2-3.2 1.2L76 71l-1.2-3.4L71.6 66.6l3.2-1.2Z" fill="#F2D69C" opacity=".6"/>' +
    '</svg></span>';

  /* ───────── 카드 배치 ───────── */
  function slotTransform(i) {
    var n = 5, d = i - (n - 1) / 2;
    var wide = window.innerWidth >= 900;
    var step = wide ? 78 : Math.min(52, (window.innerWidth - 110) / 4);
    var rot = d * 7.5;
    var y = Math.abs(d) * Math.abs(d) * (wide ? 5 : 4);
    return 'translate(' + (d * step).toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + rot + 'deg)';
  }

  function layoutDeck() {
    if (!deckEl.children.length) return;
    if (deckEl.classList.contains('picked')) return;
    Array.prototype.forEach.call(deckEl.children, function (slot, i) {
      slot.style.transform = slotTransform(i);
    });
  }

  function renderDeck() {
    var pool = CARDS.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    state.cards = pool.slice(0, 5);
    state.chosen = -1;
    state.busy = false;

    deckEl.classList.remove('picked');
    deckEl.innerHTML = state.cards.map(function (c, i) {
      return '<button class="slot" type="button" data-i="' + i + '" aria-label="' + (i + 1) +
        '번째 카드 뒤집기">' +
        '<span class="inner">' + backHTML + '<span class="face front">' + cardFrontHTML(c, false) + '</span></span>' +
        '</button>';
    }).join('');

    Array.prototype.forEach.call(deckEl.children, function (slot, i) {
      slot.style.transform = slotTransform(i);
      slot.addEventListener('click', function () { pickCard(i, slot); });
    });

    revealBtn.hidden = true;
    pickCat.textContent = CAT[state.cat].icon + ' ' + CAT[state.cat].label;
    pickHint.textContent = '카드를 누르면 달빛이 뒤집어요';
  }

  /* ───────── 카드 뒤집기 ───────── */
  function pickCard(i, slot) {
    if (state.busy) return;
    state.busy = true;
    state.chosen = i;
    slot.classList.add('flipped');
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }

    setTimeout(function () {
      deckEl.classList.add('picked');
      slot.classList.add('chosen');
      revealBtn.hidden = false;
      pickHint.textContent = '달빛이 카드를 비췄어요';
      revealBtn.focus({ preventScroll: true });
    }, 820);
  }

  /* ───────── 결과 ───────── */
  function todayLabel() {
    var d = new Date();
    var w = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + w + '요일';
  }

  function showResult() {
    var card = state.cards[state.chosen];
    if (!card) return;
    var cat = CAT[state.cat];

    stage.innerHTML = cardFrontHTML(card, true);
    $('#resCat').textContent = cat.res;
    $('#resName').textContent = card.name;
    $('#resEn').textContent = card.num + ' · ' + card.en;
    $('#resSub').textContent = '“' + card.sub + '”';
    $('#resKw').innerHTML = card.kw[state.cat].map(function (k) {
      return '<span>' + k + '</span>';
    }).join('');
    $('#resSay').textContent = card.say[state.cat];
    $('#resSwatch').style.background = card.color.hex;
    $('#resSwatch').style.boxShadow = '0 0 10px ' + card.color.hex;
    $('#resColor').textContent = card.color.name;
    $('#resItemE').textContent = card.item.e;
    $('#resItem').textContent = card.item.name;
    $('#resFortune').textContent = todayLabel() + ' · ' + cat.label +
      '으로 뽑은 카드 · 메이저 아르카나 22장 중 ' + (CARDS.indexOf(card) + 1) + '번째';

    show('result');
    document.title = '🌙 ' + cat.res + ' — ' + card.name + ' | 달빛콩 타로';
  }

  function resultText() {
    var card = state.cards[state.chosen];
    var cat = CAT[state.cat];
    return '🌙 ' + cat.res + ' · ' + todayLabel() + '\n' +
      '「' + card.name + '」 ' + card.num + ' · ' + card.en + '\n' +
      '키워드 · ' + card.kw[state.cat].join(' / ') + '\n\n' +
      '오늘의 조언\n' + card.say[state.cat] + '\n\n' +
      '행운 컬러 : ' + card.color.name + ' (' + card.color.hex + ')\n' +
      '행운 아이템 : ' + card.item.e + ' ' + card.item.name + '\n\n' +
      '달빛콩 타로 · https://dandankong95.github.io/dandan-tarot/';
  }

  /* ───────── 토스트 ───────── */
  var toastEl = $('#toast'), toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2100);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); }
      catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  /* ───────── 이벤트 ───────── */
  Array.prototype.forEach.call(document.querySelectorAll('.fcard'), function (btn) {
    btn.addEventListener('click', function () {
      state.cat = btn.getAttribute('data-cat');
      renderDeck();
      show('pick');
    });
  });

  revealBtn.addEventListener('click', showResult);

  $('#btnCopy').addEventListener('click', function () {
    copyText(resultText()).then(function () {
      toast('결과를 복사했어요 🌙');
    }).catch(function () {
      toast('복사가 안 되면 길게 눌러 선택해 주세요');
    });
  });

  $('#btnShare').addEventListener('click', function () {
    var text = resultText();
    if (navigator.share) {
      navigator.share({
        title: '🌙 달빛콩 타로 — ' + CAT[state.cat].res,
        text: text,
        url: 'https://dandankong95.github.io/dandan-tarot/'
      }).catch(function () { /* 사용자가 취소한 경우 */ });
    } else {
      copyText(text).then(function () { toast('공유 대신 복사했어요 🌙'); })
        .catch(function () { toast('길게 눌러 복사해 주세요'); });
    }
  });

  $('#btnAgain').addEventListener('click', function () {
    document.title = '달빛콩 타로 · 오늘의 운세 카드 뽑기 | 단단콩';
    renderDeck();
    show('pick');
  });

  $('#changeCat').addEventListener('click', function () {
    state.busy = false;
    show('intro');
  });

  window.addEventListener('resize', layoutDeck);
  window.addEventListener('orientationchange', function () { setTimeout(layoutDeck, 120); });

  /* 카드 도감 (검증용 ?gallery=1) */
  if (/[?&]gallery=1/.test(location.search)) {
    Array.prototype.forEach.call(document.querySelectorAll('.screen'), function (el) {
      el.classList.remove('active');
    });
    var wrap = document.createElement('section');
    wrap.className = 'gallery-wrap';
    wrap.innerHTML = '<h1>카드 도감 · 22장</h1><p>메이저 아르카나 · 정방향</p><div class="gallery">' +
      CARDS.map(function (c) {
        return '<figure><div class="gcard">' + cardFrontHTML(c, true) + '</div>' +
               '<figcaption>' + c.num + ' · ' + c.name + '</figcaption></figure>';
      }).join('') + '</div>';
    document.querySelector('.app').appendChild(wrap);
  } else {
    show('intro');
  }
})();
