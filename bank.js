// OPIc IL → IH 학습트래커 v4 — 문제 은행 (일반 132 + 모의고사 60)
// 일반 풀: 기존 37 + 신규 95 (콤보 56 + 돌발 15 + 롤플레이 12 + 추가심화 12)
window.OPIC_BANK = {
  questions: [
    // ── 기존 37문항 (원문 유지, 19.5 유형·주제 정규화) ──
    { id: "DIAG01", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "BG04", typeId: "T01", sec: [], q: `Can you describe your home? Tell me about your favorite room.`, ko: "" },
    { id: "DIAG02", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "BG00", typeId: "T02", sec: [], q: `What do you usually do after work?`, ko: "" },
    { id: "DIAG03", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "BG00", typeId: "T03", sec: [], q: `Tell me about a memorable experience you had last weekend.`, ko: "" },
    { id: "DIAG04", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "BG00", typeId: "T04", sec: [], q: `How has your neighborhood changed over the past few years?`, ko: "" },
    { id: "DIAG05", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "RP02", typeId: "T05", sec: [], q: `You want to book a hotel room. Call the hotel and ask three or four questions.`, ko: "" },
    { id: "DIAG06", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "RP03", typeId: "T06", sec: [], q: `You received the wrong item from an online store. Explain the problem and suggest two possible solutions.`, ko: "" },

    { id: "JOB01", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T01", sec: [], q: `Can you describe the company you work for?`, ko: "" },
    { id: "JOB02", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T02", sec: ["T01"], q: `What are your main responsibilities at work?`, ko: "" },
    { id: "JOB03", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T02", sec: [], q: `What does a typical workday look like for you?`, ko: "" },
    { id: "JOB04", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T01", sec: [], q: `Can you describe your workplace?`, ko: "" },
    { id: "JOB05", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T01", sec: [], q: `Tell me about a coworker you often work with.`, ko: "" },
    { id: "JOB06", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T03", sec: [], q: `Tell me about a time you worked on something with your coworkers.`, ko: "" },
    { id: "JOB07", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T03", sec: [], q: `Tell me about a memorable day at work.`, ko: "" },
    { id: "JOB08", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T07", sec: ["T03"], q: `Describe a problem you had at work and how you solved it.`, ko: "" },
    { id: "JOB09", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T04", sec: [], q: `How has your job changed over the past few years?`, ko: "" },
    { id: "JOB10", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T02", sec: [], q: `How do you usually get to work?`, ko: "" },

    { id: "STAY01", src: "old", group: "STAY", groupName: "집에서 보내는 휴가", topicId: "S10", typeId: "T02", sec: [], q: `What do you usually do when you spend your vacation at home?`, ko: "" },
    { id: "STAY02", src: "old", group: "STAY", groupName: "집에서 보내는 휴가", topicId: "S10", typeId: "T03", sec: [], q: `Tell me about a memorable vacation you spent at home.`, ko: "" },
    { id: "STAY03", src: "old", group: "STAY", groupName: "집에서 보내는 휴가", topicId: "S10", typeId: "T08", sec: [], q: `Why do you sometimes prefer staying home to traveling?`, ko: "" },

    { id: "HIKE01", src: "old", group: "HIKE", groupName: "하이킹·트레킹", topicId: "S09", typeId: "T01", sec: [], q: `Describe a place where you like to go hiking.`, ko: "" },
    { id: "HIKE02", src: "old", group: "HIKE", groupName: "하이킹·트레킹", topicId: "S09", typeId: "T02", sec: [], q: `What do you usually prepare before going hiking?`, ko: "" },
    { id: "HIKE03", src: "old", group: "HIKE", groupName: "하이킹·트레킹", topicId: "S09", typeId: "T03", sec: [], q: `Tell me about a memorable hiking experience.`, ko: "" },

    { id: "DOM01", src: "old", group: "DOM", groupName: "국내 여행", topicId: "S11", typeId: "T01", sec: [], q: `Tell me about your favorite travel destination in Korea.`, ko: "" },
    { id: "DOM02", src: "old", group: "DOM", groupName: "국내 여행", topicId: "S11", typeId: "T03", sec: [], q: `Describe a memorable trip you took within Korea.`, ko: "" },
    { id: "DOM03", src: "old", group: "DOM", groupName: "국내 여행", topicId: "S11", typeId: "T04", sec: [], q: `How is traveling within Korea different from traveling abroad?`, ko: "" },

    { id: "OUT01", src: "old", group: "OUT", groupName: "걷기·조깅 보완", topicId: "S07", typeId: "T02", sec: ["T01"], q: `Where do you usually go for a walk, and what do you like about that place?`, ko: "" },
    { id: "OUT02", src: "old", group: "OUT", groupName: "걷기·조깅 보완", topicId: "S08", typeId: "T03", sec: [], q: `How did you start jogging? What was it like in the beginning?`, ko: "" },

    { id: "CULT01", src: "old", group: "CULT", groupName: "음악·콘서트 보완", topicId: "S06", typeId: "T02", sec: ["T01"], q: `What kind of music do you usually listen to, and when do you listen to it?`, ko: "" },
    { id: "CULT02", src: "old", group: "CULT", groupName: "음악·콘서트 보완", topicId: "S03", typeId: "T03", sec: [], q: `Tell me about a concert you remember well. What made it special?`, ko: "" },
    { id: "CULT03", src: "old", group: "CULT", groupName: "음악·콘서트 보완", topicId: "S03", typeId: "T07", sec: ["T03"], q: `Tell me about an unexpected problem you had when attending a performance. How did you deal with it?`, ko: "" },

    { id: "TECH01", src: "old", group: "TECH", groupName: "기술·가전 보완", topicId: "U04", typeId: "T02", sec: [], q: `How do you use your smartphone in your daily life?`, ko: "" },
    { id: "TECH02", src: "old", group: "TECH", groupName: "기술·가전 보완", topicId: "U04", typeId: "T03", sec: ["T07"], q: `Tell me about a time when your phone or another device stopped working.`, ko: "" },
    { id: "TECH03", src: "old", group: "TECH", groupName: "기술·가전 보완", topicId: "U04", typeId: "T07", sec: ["T03"], q: `What did you do to fix the problem? What happened in the end?`, ko: `TECH02에 이어서 사용. 단독 출제 시 'Think of a time your device stopped working.' 상황을 먼저 제시.` },
    { id: "TECH04", src: "old", group: "TECH", groupName: "기술·가전 보완", topicId: "U04", typeId: "T04", sec: ["T08"], q: `How have smartphones changed the way people communicate? What are some advantages and disadvantages?`, ko: "" },

    { id: "ROLE01", src: "old", group: "ROLE", groupName: "롤플레이 보완", topicId: "RP01", typeId: "T05", sec: [], q: `You want to reserve a table at a restaurant. Call the restaurant and ask three or four questions before booking.`, ko: "" },
    { id: "ROLE02", src: "old", group: "ROLE", groupName: "롤플레이 보완", topicId: "RP02", typeId: "T06", sec: [], q: `You need to change your hotel reservation. Explain the situation and ask about two possible alternatives.`, ko: "" },
    { id: "ROLE03", src: "old", group: "ROLE", groupName: "롤플레이 보완", topicId: "RP03", typeId: "T06", sec: [], q: `You bought a product that does not work. Call the store, explain the issue, and suggest possible solutions.`, ko: "" },

    // ── 19.1 주제별 콤보 56문항 ──
    { id: "C01-01", src: "C", combo: "C01", topicId: "BG01", typeId: "T01", sec: [], q: `Describe your workplace. What does it look like, and what is it like to work there?`, ko: `근무 공간 특징: office, desk, coworkers, quiet` },
    { id: "C01-02", src: "C", combo: "C01", topicId: "BG01", typeId: "T02", sec: [], q: `Walk me through a typical day at work. What do you do from the time you arrive until you leave?`, ko: `출근~퇴근 일과: check, plan, meetings, finish` },
    { id: "C01-03", src: "C", combo: "C01", topicId: "BG01", typeId: "T03", sec: [], q: `Tell me about a memorable time you worked with a coworker. What happened, and how did it end?`, ko: `협업 경험: last month, worked together, finished, relieved` },
    { id: "C01-04", src: "C", combo: "C01", topicId: "BG01", typeId: "T04", sec: [], q: `How has your daily work routine changed over the years? What is different now?`, ko: `업무 변화: used to, now, more, because` },

    { id: "C02-01", src: "C", combo: "C02", topicId: "BG04", typeId: "T01", sec: [], q: `Describe the home you live in. Which room do you like best, and why?`, ko: `집·좋아하는 방: apartment, living room, cozy` },
    { id: "C02-02", src: "C", combo: "C02", topicId: "BG04", typeId: "T02", sec: [], q: `What do you usually do at home on a weekday evening?`, ko: `집 일과: get home, dinner, relax` },
    { id: "C02-03", src: "C", combo: "C02", topicId: "BG04", typeId: "T03", sec: [], q: `Tell me about your first day in your current home. What do you remember most?`, ko: `입주 첫날: moved in, unpacked, felt` },
    { id: "C02-04", src: "C", combo: "C02", topicId: "BG04", typeId: "T04", sec: [], q: `Compare your current home with a home you lived in before. How are they different?`, ko: `이전 집과 현재 집: smaller, brighter, convenient` },

    { id: "C03-01", src: "C", combo: "C03", topicId: "S01", typeId: "T01", sec: [], q: `What kind of movies do you like? Describe a movie you enjoy and what makes it interesting.`, ko: `영화 취향·특징: comedy, story, characters` },
    { id: "C03-02", src: "C", combo: "C03", topicId: "S01", typeId: "T02", sec: [], q: `How do you usually choose and watch movies? What do you do before and after watching them?`, ko: `영화 관람 루틴: reviews, tickets, streaming, talk` },
    { id: "C03-03", src: "C", combo: "C03", topicId: "S01", typeId: "T03", sec: [], q: `Tell me about a movie you watched that you still remember. When did you see it, and why was it memorable?`, ko: `관람 경험: watched, surprised, ending` },
    { id: "C03-04", src: "C", combo: "C03", topicId: "S01", typeId: "T04", sec: [], q: `How is watching movies at home different from going to the theater? Which do you prefer?`, ko: `집/극장 비교: screen, sound, comfortable` },

    { id: "C04-01", src: "C", combo: "C04", topicId: "S02", typeId: "T01", sec: [], q: `Describe a park you often visit. What can people see and do there?`, ko: `공원 모습: path, trees, benches` },
    { id: "C04-02", src: "C", combo: "C04", topicId: "S02", typeId: "T02", sec: [], q: `What do you usually do when you visit a park? Describe your routine.`, ko: `공원 루틴: walk, sit, listen, relax` },
    { id: "C04-03", src: "C", combo: "C04", topicId: "S02", typeId: "T03", sec: [], q: `Tell me about a memorable experience you had at a park. What happened?`, ko: `공원 한 사건: met, weather, enjoyed` },
    { id: "C04-04", src: "C", combo: "C04", topicId: "S02", typeId: "T04", sec: [], q: `How has a park you know changed since you first visited it?`, ko: `공원 변화: before, facilities, now` },

    { id: "C05-01", src: "C", combo: "C05", topicId: "S03", typeId: "T01", sec: [], q: `Describe the kind of concerts or live performances you enjoy. What is the atmosphere like?`, ko: `공연 특징: stage, lights, audience` },
    { id: "C05-02", src: "C", combo: "C05", topicId: "S03", typeId: "T02", sec: [], q: `How do you usually prepare for a concert, from buying tickets to getting there?`, ko: `공연 준비: check dates, book, arrive` },
    { id: "C05-03", src: "C", combo: "C05", topicId: "S03", typeId: "T03", sec: [], q: `Tell me about the first concert you remember attending. What was special about it?`, ko: `첫 공연: went, heard, excited` },
    { id: "C05-04", src: "C", combo: "C05", topicId: "S03", typeId: "T04", sec: [], q: `Compare attending a live concert with watching a performance at home.`, ko: `공연 현장/집: atmosphere, convenient, cost` },

    { id: "C06-01", src: "C", combo: "C06", topicId: "S04", typeId: "T01", sec: [], q: `Describe a cafe you like. What does it look like, and why do you enjoy going there?`, ko: `카페 모습: seats, window, music` },
    { id: "C06-02", src: "C", combo: "C06", topicId: "S04", typeId: "T02", sec: [], q: `When you go to a cafe, what do you usually order and how do you spend your time?`, ko: `주문·활동: order, sit, read, chat` },
    { id: "C06-03", src: "C", combo: "C06", topicId: "S04", typeId: "T03", sec: [], q: `Tell me about a memorable visit to a cafe. What happened during that visit?`, ko: `카페 경험: visited, met, tried` },
    { id: "C06-04", src: "C", combo: "C06", topicId: "S04", typeId: "T04", sec: [], q: `How are cafes you visit today different from the ones you visited several years ago?`, ko: `카페 변화: menus, prices, atmosphere` },

    { id: "C07-01", src: "C", combo: "C07", topicId: "S05", typeId: "T01", sec: [], q: `Describe a store or shopping area you like. What kinds of things can you buy there?`, ko: `쇼핑 장소: clothes, layout, shops` },
    { id: "C07-02", src: "C", combo: "C07", topicId: "S05", typeId: "T02", sec: [], q: `What do you usually do when you need to buy something? How do you decide what to buy?`, ko: `구매 과정: search, compare, choose` },
    { id: "C07-03", src: "C", combo: "C07", topicId: "S05", typeId: "T03", sec: [], q: `Tell me about a time you bought something you were really happy with. What made it a good experience?`, ko: `구매 경험: bought, price, satisfied` },
    { id: "C07-04", src: "C", combo: "C07", topicId: "S05", typeId: "T04", sec: [], q: `How has online shopping changed the way you buy things? Compare your past and present habits.`, ko: `온라인 변화: used to, delivery, convenient` },

    { id: "C08-01", src: "C", combo: "C08", topicId: "S06", typeId: "T01", sec: [], q: `Describe the kind of music you enjoy. What does it sound like, and why do you like it?`, ko: `음악 특징·이유: calm, upbeat, lyrics` },
    { id: "C08-02", src: "C", combo: "C08", topicId: "S06", typeId: "T02", sec: [], q: `When and where do you usually listen to music? What do you do while listening?`, ko: `감상 습관: commute, headphones, relax` },
    { id: "C08-03", src: "C", combo: "C08", topicId: "S06", typeId: "T03", sec: [], q: `Tell me about a time a song made you feel something special. What do you remember about that moment?`, ko: `음악 경험: heard, remembered, felt` },
    { id: "C08-04", src: "C", combo: "C08", topicId: "S06", typeId: "T04", sec: [], q: `How has your taste in music changed since you were younger?`, ko: `취향 변화: younger, preferred, now` },

    { id: "C09-01", src: "C", combo: "C09", topicId: "S07", typeId: "T01", sec: [], q: `Describe a route where you like to walk. What do you see along the way?`, ko: `산책 경로: sidewalk, river, neighborhood` },
    { id: "C09-02", src: "C", combo: "C09", topicId: "S07", typeId: "T02", sec: [], q: `What is your usual walking routine? How often do you walk and why?`, ko: `산책 습관: after dinner, thirty minutes, health` },
    { id: "C09-03", src: "C", combo: "C09", topicId: "S07", typeId: "T03", sec: [], q: `Tell me about a walk that you remember particularly well. What happened?`, ko: `산책 경험: walked, found, talked` },
    { id: "C09-04", src: "C", combo: "C09", topicId: "S07", typeId: "T04", sec: [], q: `Compare walking in a city with walking in a quiet natural area.`, ko: `도시/자연 산책: traffic, peaceful, convenient` },

    { id: "C10-01", src: "C", combo: "C10", topicId: "S08", typeId: "T01", sec: [], q: `Describe the place where you usually go jogging. What makes it suitable for running?`, ko: `조깅 장소: track, flat, safe` },
    { id: "C10-02", src: "C", combo: "C10", topicId: "S08", typeId: "T02", sec: [], q: `What do you usually do before, during, and after a jog?`, ko: `조깅 순서: stretch, warm up, drink` },
    { id: "C10-03", src: "C", combo: "C10", topicId: "S08", typeId: "T03", sec: [], q: `Tell me about when you first started jogging. What was difficult at first, and what did you do?`, ko: `시작 계기: started, tired, improved` },
    { id: "C10-04", src: "C", combo: "C10", topicId: "S08", typeId: "T04", sec: [], q: `How has your jogging routine changed since you started?`, ko: `조깅 변화: distance, speed, frequency` },

    { id: "C11-01", src: "C", combo: "C11", topicId: "S09", typeId: "T01", sec: [], q: `Describe a hiking trail or mountain you know. What is the scenery like?`, ko: `등산로: trail, rocks, view` },
    { id: "C11-02", src: "C", combo: "C11", topicId: "S09", typeId: "T02", sec: [], q: `What do you usually pack and do to prepare for a hike?`, ko: `준비: water, shoes, check weather` },
    { id: "C11-03", src: "C", combo: "C11", topicId: "S09", typeId: "T03", sec: [], q: `Tell me about a memorable hike. Who were you with, and what happened?`, ko: `등산 사건: climbed, stopped, reached` },
    { id: "C11-04", src: "C", combo: "C11", topicId: "S09", typeId: "T04", sec: [], q: `Compare an easy hiking trail with a more challenging one you know.`, ko: `난이도 비교: steep, short, tiring` },

    { id: "C12-01", src: "C", combo: "C12", topicId: "S10", typeId: "T01", sec: [], q: `Describe what a relaxing vacation at home looks like for you.`, ko: `집 휴가 모습: comfortable, quiet, hobbies` },
    { id: "C12-02", src: "C", combo: "C12", topicId: "S10", typeId: "T02", sec: [], q: `What do you normally do from morning to evening when you spend a vacation at home?`, ko: `휴가 하루: sleep in, cook, watch` },
    { id: "C12-03", src: "C", combo: "C12", topicId: "S10", typeId: "T03", sec: [], q: `Tell me about a vacation you spent at home that you really enjoyed. What did you do?`, ko: `기억에 남는 휴가: stayed, enjoyed, rested` },
    { id: "C12-04", src: "C", combo: "C12", topicId: "S10", typeId: "T04", sec: [], q: `Compare spending a vacation at home with taking a trip. What are the differences for you?`, ko: `집/여행: cost, time, stress` },

    { id: "C13-01", src: "C", combo: "C13", topicId: "S11", typeId: "T01", sec: [], q: `Describe a place in Korea that you enjoy visiting. What can people see or do there?`, ko: `국내 여행지: beach, food, attractions` },
    { id: "C13-02", src: "C", combo: "C13", topicId: "S11", typeId: "T02", sec: [], q: `How do you usually prepare for a trip within Korea?`, ko: `국내 여행 준비: transport, hotel, plan` },
    { id: "C13-03", src: "C", combo: "C13", topicId: "S11", typeId: "T03", sec: [], q: `Tell me about a domestic trip you took when you were younger. What do you remember?`, ko: `어린/젊은 시절 여행: traveled, visited, family` },
    { id: "C13-04", src: "C", combo: "C13", topicId: "S11", typeId: "T04", sec: [], q: `How is traveling within Korea different today from when you were younger?`, ko: `여행 방식 변화: bookings, maps, transport` },

    { id: "C14-01", src: "C", combo: "C14", topicId: "S12", typeId: "T01", sec: [], q: `Describe a place abroad that you have visited or know well. What makes it interesting?`, ko: `해외 여행지: city, food, culture` },
    { id: "C14-02", src: "C", combo: "C14", topicId: "S12", typeId: "T02", sec: [], q: `What do you usually prepare before an overseas trip?`, ko: `해외 준비: passport, flights, packing` },
    { id: "C14-03", src: "C", combo: "C14", topicId: "S12", typeId: "T03", sec: [], q: `Tell me about your first or most memorable trip abroad. What happened during the trip?`, ko: `해외 여행 경험: flew, arrived, explored` },
    { id: "C14-04", src: "C", combo: "C14", topicId: "S12", typeId: "T04", sec: [], q: `Compare traveling abroad independently with traveling with a group.`, ko: `개인/단체 여행: flexibility, schedule, support` },

    // ── 19.2 돌발 콤보 15문항 ──
    { id: "U01-01", src: "U", combo: "U01", topicId: "U01", typeId: "T01", sec: [], q: `Describe the weather in your country during different seasons.`, ko: `계절별 날씨: hot, cold, rainy` },
    { id: "U01-02", src: "U", combo: "U01", topicId: "U01", typeId: "T02", sec: [], q: `How do you usually prepare for very hot or rainy days?`, ko: `날씨 대비: check, umbrella, clothes` },
    { id: "U01-03", src: "U", combo: "U01", topicId: "U01", typeId: "T03", sec: [], q: `Tell me about a time bad weather changed your plans. What did you do?`, ko: `날씨로 계획 변경: canceled, stayed, changed` },
    { id: "U02-01", src: "U", combo: "U02", topicId: "U02", typeId: "T01", sec: [], q: `Describe the public transportation available in your area.`, ko: `교통 묘사: buses, subway, stops` },
    { id: "U02-02", src: "U", combo: "U02", topicId: "U02", typeId: "T02", sec: [], q: `How do you usually get around your city on weekdays?`, ko: `이동 습관: commute, transfer, walk` },
    { id: "U02-03", src: "U", combo: "U02", topicId: "U02", typeId: "T03", sec: [], q: `Tell me about a time you were delayed while traveling somewhere. What happened?`, ko: `지연 경험: missed, waited, arrived` },
    { id: "U03-01", src: "U", combo: "U03", topicId: "U03", typeId: "T01", sec: [], q: `Describe the recycling system where you live. What kinds of items are collected?`, ko: `분리수거: paper, plastic, bins` },
    { id: "U03-02", src: "U", combo: "U03", topicId: "U03", typeId: "T02", sec: [], q: `What do you usually do when you recycle household waste?`, ko: `분리수거 순서: separate, clean, take out` },
    { id: "U03-03", src: "U", combo: "U03", topicId: "U03", typeId: "T04", sec: [], q: `How have recycling habits changed in your area over the years?`, ko: `변화: before, rules, more convenient` },
    { id: "U04-01", src: "U", combo: "U04", topicId: "U04", typeId: "T01", sec: [], q: `Describe a device you use every day and its main features.`, ko: `기기 묘사: screen, apps, camera` },
    { id: "U04-02", src: "U", combo: "U04", topicId: "U04", typeId: "T02", sec: [], q: `How do you use technology to organize your everyday life?`, ko: `기기 습관: messages, calendar, maps` },
    { id: "U04-03", src: "U", combo: "U04", topicId: "U04", typeId: "T07", sec: [], q: `Tell me about a time your device stopped working. How did you solve the problem?`, ko: `고장 경험: stopped, restarted, repaired` },
    { id: "U05-01", src: "U", combo: "U05", topicId: "U05", typeId: "T01", sec: [], q: `Describe a place where people in your area go to stay healthy.`, ko: `건강 시설: gym, park, equipment` },
    { id: "U05-02", src: "U", combo: "U05", topicId: "U05", typeId: "T02", sec: [], q: `What do you normally do to take care of your health?`, ko: `건강 습관: sleep, exercise, meals` },
    { id: "U05-03", src: "U", combo: "U05", topicId: "U05", typeId: "T03", sec: [], q: `Tell me about a time you changed a daily habit to feel healthier.`, ko: `건강 변화 경험: started, felt, continued` },

    // ── 19.3 롤플레이 콤보 12문항 ──
    { id: "RP01-11", src: "RP", combo: "RP01", topicId: "RP01", typeId: "T05", sec: [], q: `You want to reserve a table for a family dinner. Call the restaurant and ask three or four questions about the reservation.`, ko: `식당 예약: date, table, menu, hours` },
    { id: "RP01-12", src: "RP", combo: "RP01", topicId: "RP01", typeId: "T06", sec: [], q: `The restaurant has no tables at your preferred time. Explain the situation and suggest two alternatives.`, ko: `시간 불가: earlier time, different day` },
    { id: "RP01-13", src: "RP", combo: "RP01", topicId: "RP01", typeId: "T07", sec: [], q: `Tell me about a time you had a problem with a restaurant or a reservation. How did you handle it?`, ko: `관련 실제 경험: problem, called, result` },
    { id: "RP02-11", src: "RP", combo: "RP02", topicId: "RP02", typeId: "T05", sec: [], q: `You are planning a trip. Call a hotel and ask three or four questions about staying there.`, ko: `호텔 문의: room, price, check-in, breakfast` },
    { id: "RP02-12", src: "RP", combo: "RP02", topicId: "RP02", typeId: "T06", sec: [], q: `You can no longer arrive on the date you booked. Call the hotel, explain why, and suggest two alternatives.`, ko: `일정 변경: change date, cancel/refund` },
    { id: "RP02-13", src: "RP", combo: "RP02", topicId: "RP02", typeId: "T07", sec: [], q: `Tell me about a time your travel plans changed unexpectedly. What did you do?`, ko: `여행 계획 변경의 실제 경험` },
    { id: "RP03-11", src: "RP", combo: "RP03", topicId: "RP03", typeId: "T05", sec: [], q: `You want to buy a new pair of shoes. Ask a store employee three or four questions before buying them.`, ko: `상품 문의: size, price, return, stock` },
    { id: "RP03-12", src: "RP", combo: "RP03", topicId: "RP03", typeId: "T06", sec: [], q: `You discover that the shoes you bought are damaged. Explain the problem to the store and propose two solutions.`, ko: `불량: exchange, refund` },
    { id: "RP03-13", src: "RP", combo: "RP03", topicId: "RP03", typeId: "T07", sec: [], q: `Tell me about a time you returned or exchanged something you bought. What happened in the end?`, ko: `반품/교환 실제 경험` },
    { id: "RP04-11", src: "RP", combo: "RP04", topicId: "RP04", typeId: "T05", sec: [], q: `Your friend wants to attend a concert with you. Ask three or four questions to make a plan.`, ko: `공연 약속: date, ticket, place, transport` },
    { id: "RP04-12", src: "RP", combo: "RP04", topicId: "RP04", typeId: "T06", sec: [], q: `Something unexpected comes up and you cannot attend as planned. Explain the problem to your friend and offer two alternatives.`, ko: `약속 변경: different show, another date` },
    { id: "RP04-13", src: "RP", combo: "RP04", topicId: "RP04", typeId: "T07", sec: [], q: `Tell me about a time you had to change a plan with a friend. How did you work things out?`, ko: `약속 변경 실제 경험` },

    // ── 19.4 추가·심화 12문항 ──
    { id: "X01", src: "X", topicId: "BG00", typeId: "T04", sec: [], q: `How has the way people communicate changed since you were younger?`, ko: `소통 변화: phone, messages, before/now` },
    { id: "X02", src: "X", topicId: "U04", typeId: "T08", sec: [], q: `What are some advantages and disadvantages of using smartphones in daily life?`, ko: `스마트폰 장단점: convenient, distraction` },
    { id: "X03", src: "X", topicId: "U02", typeId: "T08", sec: [], q: `What problems do people face when using public transportation, and what could make it better?`, ko: `교통 문제와 개선: crowded, frequent buses` },
    { id: "X04", src: "X", topicId: "U03", typeId: "T08", sec: [], q: `Why do you think recycling is important? What can individuals do to help?`, ko: `재활용 중요성·행동: waste, reuse, separate` },
    { id: "X05", src: "X", topicId: "S05", typeId: "T08", sec: [], q: `Tell me about an issue related to online shopping that you know about. What do you think about it?`, ko: `온라인 쇼핑 이슈: returns, packaging, opinion` },
    { id: "X06", src: "X", topicId: "BG01", typeId: "T04", sec: [], q: `How has the way people work changed over the last few years?`, ko: `업무 변화: technology, communication, meetings` },
    { id: "X07", src: "X", topicId: "BG01", typeId: "T08", sec: [], q: `What is one concern people have about technology at work? What is your opinion?`, ko: `업무 기술 우려: privacy, distraction, training` },
    { id: "X08", src: "X", topicId: "S12", typeId: "T09", sec: [], q: `What kind of trip would you like to take next, and how would you prepare for it?`, ko: `미래 여행 계획: place, reason, booking` },
    { id: "X09", src: "X", topicId: "S08", typeId: "T09", sec: [], q: `What would you like to change about your exercise routine in the future?`, ko: `운동 미래 계획: more often, schedule` },
    { id: "X10", src: "X", topicId: "S06", typeId: "T10", sec: [], q: `I also enjoy music. Ask me three questions about the music I listen to.`, ko: `상대에게 음악 질문 3개` },
    { id: "X11", src: "X", topicId: "S12", typeId: "T10", sec: [], q: `I like traveling. Ask me three or four questions about my travel habits.`, ko: `상대에게 여행 질문 3~4개` },
    { id: "X12", src: "X", topicId: "BG00", typeId: "T03", sec: [], q: `Tell me about something you enjoyed doing as a child that you still enjoy today.`, ko: `어린 시절 구체적 경험과 현재 연결` }
  ],
  mockSets: [
    {
      id: "M01", date: "2026-12-06", style: "3-3 기초", title: "M01 · 기초 3-3 스타일 대체",
      note: "E01과 같은 날짜의 대체 선택지입니다. E01과 M01을 함께 실시하지 않습니다. 질문 유형은 종료 후 공개됩니다.",
      groups: [
        { label: "동네", range: "Q2~4", qs: ["M01-Q02", "M01-Q03", "M01-Q04"] },
        { label: "식사·외식", range: "Q5~7", qs: ["M01-Q05", "M01-Q06", "M01-Q07"] },
        { label: "의류", range: "Q8~10", qs: ["M01-Q08", "M01-Q09", "M01-Q10"] },
        { label: "친구 약속", range: "Q11~13", qs: ["M01-Q11", "M01-Q12", "M01-Q13"] },
        { label: "음악", range: "Q14~15", qs: ["M01-Q14", "M01-Q15"] }
      ],
      questions: [
        { id: "M01-Q01", n: 1, typeId: "T00", q: `Please tell me a little about yourself and your interests.` },
        { id: "M01-Q02", n: 2, typeId: "T01", q: `What is your neighborhood like? Describe the area where you live.` },
        { id: "M01-Q03", n: 3, typeId: "T02", q: `What do you normally do in your neighborhood on weekends?` },
        { id: "M01-Q04", n: 4, typeId: "T03", q: `Tell me about an enjoyable day you spent near your home. What did you do?` },
        { id: "M01-Q05", n: 5, typeId: "T01", q: `Describe a place where you like to have a meal with friends.` },
        { id: "M01-Q06", n: 6, typeId: "T02", q: `How do you usually choose a place to eat? What do you do when you get there?` },
        { id: "M01-Q07", n: 7, typeId: "T03", q: `Tell me about a meal you remember from a special occasion.` },
        { id: "M01-Q08", n: 8, typeId: "T01", q: `Describe the different types of clothes you usually wear in summer and winter.` },
        { id: "M01-Q09", n: 9, typeId: "T02", q: `How do you usually decide what to wear when you go out?` },
        { id: "M01-Q10", n: 10, typeId: "T03", q: `Tell me about a time you bought clothes for a special event.` },
        { id: "M01-Q11", n: 11, typeId: "T05", q: `You want to meet a friend this weekend. Ask your friend three questions about the plan.` },
        { id: "M01-Q12", n: 12, typeId: "T06", q: `You cannot meet at the time you agreed on. Explain the problem and suggest two other options.` },
        { id: "M01-Q13", n: 13, typeId: "T07", q: `Tell me about a time you could not keep an appointment. What did you do?` },
        { id: "M01-Q14", n: 14, typeId: "T01", q: `Describe a kind of music you enjoy listening to after a busy day.` },
        { id: "M01-Q15", n: 15, typeId: "T10", q: `I enjoy music as well. Ask me three questions about my favorite music.` }
      ]
    },
    {
      id: "M02", date: "2026-12-13", style: "4-4 중간", title: "M02 · 중간 4-4 스타일 대체",
      note: "E02와 같은 날짜의 대체 선택지입니다. E02와 M02를 함께 실시하지 않습니다. 4-4에서도 비교·경험·문제 해결이 나옵니다.",
      groups: [
        { label: "집(BG04)", range: "Q2~4", qs: ["M02-Q02", "M02-Q03", "M02-Q04"] },
        { label: "야외 활동", range: "Q5~7", qs: ["M02-Q05", "M02-Q06", "M02-Q07"] },
        { label: "전자기기(U04)", range: "Q8~10", qs: ["M02-Q08", "M02-Q09", "M02-Q10"] },
        { label: "행사 표", range: "Q11~13", qs: ["M02-Q11", "M02-Q12", "M02-Q13"] },
        { label: "주말 활동", range: "Q14~15", qs: ["M02-Q14", "M02-Q15"] }
      ],
      questions: [
        { id: "M02-Q01", n: 1, typeId: "T00", q: `Tell me about yourself, including what you do in your free time.` },
        { id: "M02-Q02", n: 2, typeId: "T01", q: `Describe a room in your home where you spend a lot of time.` },
        { id: "M02-Q03", n: 3, typeId: "T04", q: `How has that room changed since you began living there?` },
        { id: "M02-Q04", n: 4, typeId: "T03", q: `Tell me about a time you moved or rearranged things in your home. What happened?` },
        { id: "M02-Q05", n: 5, typeId: "T01", q: `Describe a place in your city where people enjoy outdoor activities.` },
        { id: "M02-Q06", n: 6, typeId: "T02", q: `When you go outdoors, how do you decide what activity to do?` },
        { id: "M02-Q07", n: 7, typeId: "T03", q: `Tell me about an outdoor activity you tried for the first time.` },
        { id: "M02-Q08", n: 8, typeId: "T01", q: `Describe the kind of electronic device people often use at home.` },
        { id: "M02-Q09", n: 9, typeId: "T02", q: `How do people in your home usually use electronic devices during the day?` },
        { id: "M02-Q10", n: 10, typeId: "T07", q: `Tell me about a time an electronic device caused a problem for you. How did you handle it?` },
        { id: "M02-Q11", n: 11, typeId: "T05", q: `You want to buy tickets for a local event. Call the ticket office and ask three or four questions.` },
        { id: "M02-Q12", n: 12, typeId: "T06", q: `The event time has changed and you can no longer attend. Explain your situation and offer two alternatives.` },
        { id: "M02-Q13", n: 13, typeId: "T07", q: `Tell me about an occasion when an event or activity was canceled. What did you do instead?` },
        { id: "M02-Q14", n: 14, typeId: "T04", q: `Compare the way you spend weekends now with the way you spent them several years ago.` },
        { id: "M02-Q15", n: 15, typeId: "T10", q: `I enjoy spending weekends outdoors. Ask me three questions about my weekend activities.` }
      ]
    },
    {
      id: "M03", date: "2026-12-19", style: "5-5 최종", title: "M03 · 최종 5-5 스타일 대체",
      note: "E03과 같은 날짜의 대체 선택지입니다. E03과 M03을 함께 실시하지 않습니다. 난이도 결정용 5-5 스타일입니다.",
      groups: [
        { label: "직장(BG01)", range: "Q2~4", qs: ["M03-Q02", "M03-Q03", "M03-Q04"] },
        { label: "국내여행(S11)", range: "Q5~7", qs: ["M03-Q05", "M03-Q06", "M03-Q07"] },
        { label: "일상 쇼핑(S05)", range: "Q8~10", qs: ["M03-Q08", "M03-Q09", "M03-Q10"] },
        { label: "운동 수업", range: "Q11~13", qs: ["M03-Q11", "M03-Q12", "M03-Q13"] },
        { label: "뉴스·온라인 정보", range: "Q14~15", qs: ["M03-Q14", "M03-Q15"] }
      ],
      questions: [
        { id: "M03-Q01", n: 1, typeId: "T00", q: `Introduce yourself and tell me about something you enjoy doing.` },
        { id: "M03-Q02", n: 2, typeId: "T01", q: `Describe the place where you work and the kinds of people you work with.` },
        { id: "M03-Q03", n: 3, typeId: "T04", q: `How are your responsibilities today different from those you had when you started working?` },
        { id: "M03-Q04", n: 4, typeId: "T03", q: `Tell me about a challenging assignment you completed at work. Describe how you handled it and what you learned.` },
        { id: "M03-Q05", n: 5, typeId: "T01", q: `Describe a destination you would recommend to someone visiting your country.` },
        { id: "M03-Q06", n: 6, typeId: "T02", q: `What steps do you usually take to plan a trip to a new destination?` },
        { id: "M03-Q07", n: 7, typeId: "T03", q: `Tell me about a trip that did not go exactly as you expected. What happened?` },
        { id: "M03-Q08", n: 8, typeId: "T01", q: `Describe the places in your area where people buy groceries and other everyday items.` },
        { id: "M03-Q09", n: 9, typeId: "T04", q: `How have grocery shopping habits changed in your area over time?` },
        { id: "M03-Q10", n: 10, typeId: "T03", q: `Tell me about a surprising experience you had while shopping for everyday items.` },
        { id: "M03-Q11", n: 11, typeId: "T05", q: `You want to join a local exercise class. Contact the center and ask three or four questions before registering.` },
        { id: "M03-Q12", n: 12, typeId: "T06", q: `You discover that your class conflicts with your work schedule. Explain the issue and suggest two alternatives.` },
        { id: "M03-Q13", n: 13, typeId: "T07", q: `Tell me about a time you had to change an activity because of your schedule. How did you resolve it?` },
        { id: "M03-Q14", n: 14, typeId: "T04", q: `Compare how people received news in the past with how they receive news today.` },
        { id: "M03-Q15", n: 15, typeId: "T08", q: `What concerns do people have about information they find online? Explain your opinion and give an example.` }
      ]
    },
    {
      id: "M04", date: "2026-12-24", style: "5-5 재시험 대비", title: "M04 · 재시험 대비 5-5 스타일 대체",
      note: "E04와 같은 날짜의 대체 선택지입니다. E04와 M04를 함께 실시하지 않습니다. 2차 시험 대비 마지막 자체 회차입니다.",
      groups: [
        { label: "휴식(S10)", range: "Q2~4", qs: ["M04-Q02", "M04-Q03", "M04-Q04"] },
        { label: "행사·축제", range: "Q5~7", qs: ["M04-Q05", "M04-Q06", "M04-Q07"] },
        { label: "교통(U02)", range: "Q8~10", qs: ["M04-Q08", "M04-Q09", "M04-Q10"] },
        { label: "자전거 대여", range: "Q11~13", qs: ["M04-Q11", "M04-Q12", "M04-Q13"] },
        { label: "여가·지역사회", range: "Q14~15", qs: ["M04-Q14", "M04-Q15"] }
      ],
      questions: [
        { id: "M04-Q01", n: 1, typeId: "T00", q: `Tell me something about your life and what you like to do.` },
        { id: "M04-Q02", n: 2, typeId: "T01", q: `Describe a place where you go to relax when you have time off.` },
        { id: "M04-Q03", n: 3, typeId: "T04", q: `How has your preferred way of relaxing changed since you were younger?` },
        { id: "M04-Q04", n: 4, typeId: "T03", q: `Tell me about a time you discovered a new activity that helped you relax.` },
        { id: "M04-Q05", n: 5, typeId: "T01", q: `Describe a public event or festival that you know about. What is it like?` },
        { id: "M04-Q06", n: 6, typeId: "T02", q: `How do you usually find out about events and decide whether to attend them?` },
        { id: "M04-Q07", n: 7, typeId: "T03", q: `Tell me about an event you attended that was different from what you expected.` },
        { id: "M04-Q08", n: 8, typeId: "T01", q: `Describe the transportation options available to visitors in your area.` },
        { id: "M04-Q09", n: 9, typeId: "T04", q: `How have those transportation options changed over the past several years?` },
        { id: "M04-Q10", n: 10, typeId: "T07", q: `Tell me about a transportation problem you experienced. Explain how you dealt with it.` },
        { id: "M04-Q11", n: 11, typeId: "T05", q: `You are going to rent a bicycle on a trip. Ask the rental shop three or four questions.` },
        { id: "M04-Q12", n: 12, typeId: "T06", q: `The bicycle you rented has a problem. Contact the shop, explain what happened, and propose two solutions.` },
        { id: "M04-Q13", n: 13, typeId: "T07", q: `Tell me about a time rented or borrowed equipment did not work as expected. What did you do?` },
        { id: "M04-Q14", n: 14, typeId: "T04", q: `How has technology changed the way people plan their leisure activities?` },
        { id: "M04-Q15", n: 15, typeId: "T08", q: `What should communities do to make leisure activities accessible to more people? Explain your view.` }
      ]
    }
  ]
};
