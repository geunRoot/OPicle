// OPIc IL → AL 학습트래커 v5 — 문제 은행
// 기본 일반 풀 132 (기존 37 + 19절 95) + AL 심화 28 = 활성 160, 자체 모의고사 60 = 총 220
window.OPIC_BANK = {
  questions: [
    // ── 9절 기존 37문항 (v5 원문, 19.5 유형·주제 정규화) ──
    { id: "DIAG01", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "BG04", typeId: "T01", sec: [], q: `Can you describe your home? Tell me about your favorite room.`, ko: `` },
    { id: "DIAG02", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "BG00", typeId: "T02", sec: [], q: `What do you usually do after work?`, ko: `` },
    { id: "DIAG03", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "BG00", typeId: "T03", sec: [], q: `Tell me about a memorable experience you had last weekend.`, ko: `` },
    { id: "DIAG04", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "BG00", typeId: "T04", sec: [], q: `How has your neighborhood changed over the past few years?`, ko: `` },
    { id: "DIAG05", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "RP02", typeId: "T05", sec: [], q: `You want to book a hotel room. Call the hotel and ask three or four questions.`, ko: `` },
    { id: "DIAG06", src: "old", group: "DIAG", groupName: "첫날 실력 진단", topicId: "BG00", typeId: "T06", sec: [], q: `You received the wrong item from an online store. Explain the problem and suggest two possible solutions.`, ko: `일반 역할 상황(BG00)으로 분류. 원문 유지.` },

    { id: "JOB01", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T01", sec: [], q: `Can you describe the company you work for?`, ko: `` },
    { id: "JOB02", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T02", sec: ["T01"], q: `What are your main responsibilities at work?`, ko: `` },
    { id: "JOB03", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T02", sec: [], q: `What does a typical workday look like for you?`, ko: `` },
    { id: "JOB04", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T01", sec: [], q: `Can you describe your workplace?`, ko: `` },
    { id: "JOB05", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T01", sec: [], q: `Tell me about a coworker you often work with.`, ko: `` },
    { id: "JOB06", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T03", sec: [], q: `Tell me about a time you worked on something with your coworkers.`, ko: `` },
    { id: "JOB07", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T03", sec: [], q: `Tell me about a memorable day at work.`, ko: `` },
    { id: "JOB08", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T07", sec: ["T03"], q: `Describe a problem you had at work and how you solved it.`, ko: `` },
    { id: "JOB09", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T04", sec: [], q: `How has your job changed over the past few years?`, ko: `` },
    { id: "JOB10", src: "old", group: "JOB", groupName: "직장인 전용", topicId: "BG01", typeId: "T02", sec: [], q: `How do you usually get to work?`, ko: `` },

    { id: "STAY01", src: "old", group: "STAY", groupName: "집에서 보내는 휴가", topicId: "S10", typeId: "T02", sec: [], q: `What do you usually do when you spend your vacation at home?`, ko: `` },
    { id: "STAY02", src: "old", group: "STAY", groupName: "집에서 보내는 휴가", topicId: "S10", typeId: "T03", sec: [], q: `Tell me about a memorable vacation you spent at home.`, ko: `` },
    { id: "STAY03", src: "old", group: "STAY", groupName: "집에서 보내는 휴가", topicId: "S10", typeId: "T08", sec: [], q: `Why do you sometimes prefer staying home to traveling?`, ko: `` },

    { id: "GYM01", src: "old", group: "GYM", groupName: "헬스 (근력 운동·헬스장)", topicId: "S09", typeId: "T01", sec: [], q: `Describe the gym where you usually work out. What equipment is available, and what is the atmosphere like?`, ko: `v5 신규 · 헬스장 시설: weights, treadmill, locker room, atmosphere` },
    { id: "GYM02", src: "old", group: "GYM", groupName: "헬스 (근력 운동·헬스장)", topicId: "S09", typeId: "T02", sec: [], q: `Walk me through a typical workout at the gym, from warming up to finishing your last exercise.`, ko: `근력 운동 순서: warm up, sets, reps, rest, cool down` },
    { id: "GYM03", src: "old", group: "GYM", groupName: "헬스 (근력 운동·헬스장)", topicId: "S09", typeId: "T03", sec: ["T07"], q: `Tell me about a time your workout did not go as planned. What happened, how did you adjust your routine, and what was the result?`, ko: `운동 문제·대처: busy equipment, changed routine, result` },

    { id: "DOM01", src: "old", group: "DOM", groupName: "국내 여행", topicId: "S11", typeId: "T01", sec: [], q: `Tell me about your favorite travel destination in Korea.`, ko: `` },
    { id: "DOM02", src: "old", group: "DOM", groupName: "국내 여행", topicId: "S11", typeId: "T03", sec: [], q: `Describe a memorable trip you took within Korea.`, ko: `` },
    { id: "DOM03", src: "old", group: "DOM", groupName: "국내 여행", topicId: "S11", typeId: "T04", sec: [], q: `How has the way you plan trips within Korea changed over the years? Compare your past and present habits.`, ko: `v5 교체 · 여행 계획 방식 변화: used to, now, booking, maps` },
    { id: "DOM04", src: "old", group: "DOM", groupName: "국내 여행", topicId: "S11", typeId: "T04", sec: [], q: `How is traveling within Korea different from traveling abroad?`, ko: `v4 복원 · 국내/해외 여행 비교` },

    { id: "OUT01", src: "old", group: "OUT", groupName: "걷기·조깅 보완", topicId: "S07", typeId: "T02", sec: ["T01"], q: `Where do you usually go for a walk, and what do you like about that place?`, ko: `` },
    { id: "OUT02", src: "old", group: "OUT", groupName: "걷기·조깅 보완", topicId: "S08", typeId: "T03", sec: [], q: `How did you start jogging? What was it like in the beginning?`, ko: `` },

    { id: "CULT01", src: "old", group: "CULT", groupName: "음악 감상 보완", topicId: "S06", typeId: "T02", sec: ["T01"], q: `What kind of music do you usually listen to, and when do you listen to it?`, ko: `` },

    { id: "BEACH01", src: "old", group: "BEACH", groupName: "해변 보완", topicId: "S03", typeId: "T03", sec: [], q: `Tell me about a beach visit you remember well. What did you do there, and what made the trip memorable?`, ko: `v5 신규 · 해변 방문 경험: activity, weather, memory` },
    { id: "BEACH02", src: "old", group: "BEACH", groupName: "해변 보완", topicId: "S03", typeId: "T07", sec: ["T03", "T09"], q: `Tell me about an unexpected problem you had at a beach. How did you deal with it, and what would you do differently on your next visit?`, ko: `v5 신규 · 해변 예상 밖 문제: problem, action, next time` },

    { id: "TECH01", src: "old", group: "TECH", groupName: "기술·가전 보완", topicId: "U04", typeId: "T02", sec: [], q: `How do you use your smartphone in your daily life?`, ko: `` },
    { id: "TECH02", src: "old", group: "TECH", groupName: "기술·가전 보완", topicId: "U04", typeId: "T03", sec: ["T07"], q: `Tell me about a time when your phone or another device stopped working.`, ko: `` },
    { id: "TECH03", src: "old", group: "TECH", groupName: "기술·가전 보완", topicId: "U04", typeId: "T07", sec: ["T03"], q: `What did you do to fix the problem? What happened in the end?`, ko: `TECH02에 이어서 사용. 단독 출제 시 'Think of a time your device stopped working.' 상황을 먼저 제시.` },
    { id: "TECH04", src: "old", group: "TECH", groupName: "기술·가전 보완", topicId: "U04", typeId: "T04", sec: ["T08"], q: `How have smartphones changed the way people communicate? What are some advantages and disadvantages?`, ko: `` },

    { id: "ROLE01", src: "old", group: "ROLE", groupName: "롤플레이 보완", topicId: "RP01", typeId: "T05", sec: [], q: `You want to reserve a table at a restaurant. Call the restaurant and ask three or four questions before booking.`, ko: `` },
    { id: "ROLE02", src: "old", group: "ROLE", groupName: "롤플레이 보완", topicId: "RP02", typeId: "T06", sec: [], q: `You need to change your hotel reservation. Explain the situation and ask about two possible alternatives.`, ko: `` },
    { id: "ROLE03", src: "old", group: "ROLE", groupName: "롤플레이 보완", topicId: "BG00", typeId: "T06", sec: [], q: `You bought a product that does not work. Call the store, explain the issue, and suggest possible solutions.`, ko: `일반 역할 상황(BG00)으로 분류. 원문 유지.` },

    // ── 19.1 주제별 콤보 56문항 (14주제 × 4유형) ──
    { id: "C01-01", src: "C", combo: "C01", topicId: "BG01", typeId: "T01", sec: [], q: `Describe your workplace. What does it look like, and what is it like to work there?`, ko: `근무 공간 특징: office, desk, coworkers, quiet` },
    { id: "C01-02", src: "C", combo: "C01", topicId: "BG01", typeId: "T02", sec: [], q: `Walk me through a typical day at work. What do you do from the time you arrive until you leave?`, ko: `출근~퇴근 일과: check, plan, meetings, finish` },
    { id: "C01-03", src: "C", combo: "C01", topicId: "BG01", typeId: "T03", sec: [], q: `Tell me about a memorable time you worked with a coworker. What happened, and how did it end?`, ko: `협업 경험: last month, worked together, finished, relieved` },
    { id: "C01-04", src: "C", combo: "C01", topicId: "BG01", typeId: "T04", sec: [], q: `How has your daily work routine changed over the years? What is different now?`, ko: `업무 변화: used to, now, more, because` },

    { id: "C02-01", src: "C", combo: "C02", topicId: "BG04", typeId: "T01", sec: [], q: `Describe the home you live in. Which room do you like best, and why?`, ko: `집·좋아하는 방: apartment, living room, cozy` },
    { id: "C02-02", src: "C", combo: "C02", topicId: "BG04", typeId: "T02", sec: [], q: `What do you usually do at home on a weekday evening when you are on your own? Describe how you manage your daily routine.`, ko: `v5 교체 · 혼자 사는 집 일과: get home, cook, clean, relax` },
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

    { id: "C05-01", src: "C", combo: "C05", topicId: "S03", typeId: "T01", sec: [], q: `Describe a beach you like to visit. What does the beach look like, and what facilities or activities are available there?`, ko: `v5 교체 · 해변 풍경·시설: shoreline, sand, waves, facilities` },
    { id: "C05-02", src: "C", combo: "C05", topicId: "S03", typeId: "T02", sec: [], q: `When you visit a beach, what do you normally do before leaving home, while you are there, and before returning?`, ko: `v5 교체 · 해변 방문 순서: check weather, pack, walk, relax` },
    { id: "C05-03", src: "C", combo: "C05", topicId: "S03", typeId: "T03", sec: [], q: `Tell me about a memorable beach visit when something unexpected happened. Describe the situation, what you did, and how the day ended.`, ko: `v5 교체 · 해변 예상 밖 사건: weather, crowded, changed plans, result` },
    { id: "C05-04", src: "C", combo: "C05", topicId: "S03", typeId: "T04", sec: [], q: `Compare a beach you visited in the past with the same beach today, or two beaches you know. Explain how the differences affect your visits.`, ko: `v5 교체 · 해변 비교: facilities, crowds, access, effect` },

    { id: "C06-01", src: "C", combo: "C06", topicId: "S04", typeId: "T01", sec: [], q: `Describe a reality show you enjoy watching. What is its format, who appears in it, and what makes it interesting to you?`, ko: `v5 교체 · 리얼리티 쇼 형식·출연자: contestants, challenges, unscripted, host` },
    { id: "C06-02", src: "C", combo: "C06", topicId: "S04", typeId: "T02", sec: [], q: `When and where do you usually watch reality shows? How do you choose episodes and what do you do after watching them?`, ko: `v5 교체 · 시청 습관: streaming, episodes, after work, discuss` },
    { id: "C06-03", src: "C", combo: "C06", topicId: "S04", typeId: "T03", sec: [], q: `Tell me about a reality show episode you remember clearly. What happened in it, what surprised you, and how did you react?`, ko: `v5 교체 · 회차 사건·반응: contestant, challenge, surprised, reacted` },
    { id: "C06-04", src: "C", combo: "C06", topicId: "S04", typeId: "T04", sec: [], q: `How have the reality shows you watch or the ways you watch them changed over time? Give specific examples of the past and present.`, ko: `v5 교체 · 시청 방식·형식 변화: scheduled TV, streaming, short clips` },

    { id: "C07-01", src: "C", combo: "C07", topicId: "S05", typeId: "T01", sec: [], q: `Describe a cooking-related program you enjoy watching. What does the host or chef do, and what makes the program appealing to you?`, ko: `v5 교체 · 요리 방송 형식: chef, demonstrations, competition, recipes` },
    { id: "C07-02", src: "C", combo: "C07", topicId: "S05", typeId: "T02", sec: [], q: `How do you usually choose and watch cooking programs? Tell me when you watch them, what you pay attention to, and what you do with useful ideas.`, ko: `v5 교체 · 프로그램 시청 과정: choose, watch, pause, save recipes` },
    { id: "C07-03", src: "C", combo: "C07", topicId: "S05", typeId: "T03", sec: [], q: `Tell me about a particular episode of a cooking program that stayed in your mind. What happened in the episode, and why did it affect you?`, ko: `v5 교체 · 인상적 회차: dish, technique, mistake, reaction` },
    { id: "C07-04", src: "C", combo: "C07", topicId: "S05", typeId: "T04", sec: [], q: `Compare cooking programs you used to watch with those you watch now. How have the format and your viewing habits changed?`, ko: `v5 교체 · 방송 형식·습관 비교: TV, online videos, on demand, detail` },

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

    { id: "C11-01", src: "C", combo: "C11", topicId: "S09", typeId: "T01", sec: [], q: `Describe the gym you use. What is it like inside, what equipment does it have, and which part of the gym do you use most?`, ko: `v5 교체 · 헬스장 시설: weights, treadmill, bench, locker room` },
    { id: "C11-02", src: "C", combo: "C11", topicId: "S09", typeId: "T02", sec: [], q: `Walk me through your usual gym workout. Explain how you choose exercises, warm up, work out, and finish your session.`, ko: `v5 교체 · 헬스 순서: warm up, sets, reps, rest, cool down` },
    { id: "C11-03", src: "C", combo: "C11", topicId: "S09", typeId: "T03", sec: [], q: `Tell me about a memorable gym workout when your plan had to change. What happened, how did you adjust, and how did it turn out?`, ko: `v5 교체 · 헬스 문제·대처: busy equipment, change routine, result` },
    { id: "C11-04", src: "C", combo: "C11", topicId: "S09", typeId: "T04", sec: [], q: `Compare your gym routine when you first started with your routine today. What has changed in the exercises, frequency, or reasons for training?`, ko: `v5 교체 · 헬스 변화: beginner, strength, schedule, progress` },

    { id: "C12-01", src: "C", combo: "C12", topicId: "S10", typeId: "T01", sec: [], q: `Describe what a relaxing vacation at home looks like for you.`, ko: `집 휴가 모습: comfortable, quiet, hobbies` },
    { id: "C12-02", src: "C", combo: "C12", topicId: "S10", typeId: "T02", sec: [], q: `What do you normally do from morning to evening when you spend a vacation at home?`, ko: `휴가 하루: sleep in, cook, watch` },
    { id: "C12-03", src: "C", combo: "C12", topicId: "S10", typeId: "T03", sec: [], q: `Tell me about a vacation you spent at home that you really enjoyed. What did you do?`, ko: `기억에 남는 휴가: stayed, enjoyed, rested` },
    { id: "C12-04", src: "C", combo: "C12", topicId: "S10", typeId: "T04", sec: [], q: `Compare spending a vacation at home with taking a trip. What are the differences for you?`, ko: `집/여행: cost, time, stress` },

    { id: "C13-01", src: "C", combo: "C13", topicId: "S11", typeId: "T01", sec: [], q: `Describe a place in Korea that you enjoy visiting. What can people see or do there?`, ko: `국내 여행지: beach, food, attractions` },
    { id: "C13-02", src: "C", combo: "C13", topicId: "S11", typeId: "T02", sec: [], q: `How do you usually prepare for a trip within Korea?`, ko: `국내 여행 준비: transport, hotel, plan` },
    { id: "C13-03", src: "C", combo: "C13", topicId: "S11", typeId: "T03", sec: [], q: `Tell me about a domestic trip you took when you were younger. What do you remember?`, ko: `어린/젊은 시절 여행: traveled, visited, family` },
    { id: "C13-04", src: "C", combo: "C13", topicId: "S11", typeId: "T04", sec: [], q: `How is traveling within Korea different today from when you were younger?`, ko: `여행 방식 변화: bookings, maps, transport` },

    { id: "C14-01", src: "C", combo: "C14", topicId: "S12", typeId: "T01", sec: [], q: `Describe a dish you enjoy cooking at home. What ingredients does it contain, what does it taste like, and why do you like making it?`, ko: `v5 교체 · 직접 만드는 음식: ingredients, flavor, texture, simple` },
    { id: "C14-02", src: "C", combo: "C14", topicId: "S12", typeId: "T02", sec: [], q: `Explain how you prepare and cook a meal you make often, from choosing ingredients to cleaning up afterward.`, ko: `v5 교체 · 조리 과정: chop, mix, heat, season, clean up` },
    { id: "C14-03", src: "C", combo: "C14", topicId: "S12", typeId: "T03", sec: [], q: `Tell me about a time something went wrong while you were cooking. Explain what happened, what you did to fix it, and how the meal turned out.`, ko: `v5 교체 · 요리 실패·해결: missing ingredient, overcooked, adjusted, result` },
    { id: "C14-04", src: "C", combo: "C14", topicId: "S12", typeId: "T04", sec: [], q: `How have your cooking habits changed since you started living on your own, or over the past few years? Compare your past and current routines.`, ko: `v5 교체 · 혼자 사는 요리 변화: used to, portions, leftovers, now` },
    { id: "C15-01", src: "C", combo: "C15", topicId: "S13", typeId: "T01", sec: [], q: `Describe a place abroad that you have visited or know well. What makes it interesting?`, ko: `v4 복원 · 해외 여행지: city, food, culture` },
    { id: "C15-02", src: "C", combo: "C15", topicId: "S13", typeId: "T02", sec: [], q: `What do you usually prepare before an overseas trip?`, ko: `v4 복원 · 해외 준비: passport, flights, packing` },
    { id: "C15-03", src: "C", combo: "C15", topicId: "S13", typeId: "T03", sec: [], q: `Tell me about your first or most memorable trip abroad. What happened during the trip?`, ko: `v4 복원 · 해외 여행 경험: flew, arrived, explored` },
    { id: "C15-04", src: "C", combo: "C15", topicId: "S13", typeId: "T04", sec: [], q: `Compare traveling abroad independently with traveling with a group.`, ko: `v4 복원 · 개인/단체 여행: flexibility, schedule, support` },

    // ── 19.1 AL 변형 28문항 (14주제 × 2, pool: al_extension) ──
    { id: "AL01-F", src: "AL", pool: "al_extension", combo: "AL01", comboId: "AL01", topicId: "BG01", typeId: "T09", sec: ["T01", "T02"], q: `Describe what a typical workday will look like if your team adopts a new tool next month. Explain how you will prepare and what may change.`, ko: `` },
    { id: "AL01-P", src: "AL", pool: "al_extension", combo: "AL01", comboId: "AL01", topicId: "BG01", typeId: "T07", sec: ["T03"], q: `Tell me about a time a change at work disrupted your plans. Explain how you coordinated with others, what you did, and the outcome.`, ko: `` },
    { id: "AL02-F", src: "AL", pool: "al_extension", combo: "AL02", comboId: "AL02", topicId: "BG04", typeId: "T09", sec: ["T01", "T02"], q: `Imagine you are moving to another apartment on your own next month. Describe the home you hope to live in, your moving plans, and how you will handle a delay.`, ko: `` },
    { id: "AL02-P", src: "AL", pool: "al_extension", combo: "AL02", comboId: "AL02", topicId: "BG04", typeId: "T07", sec: ["T03"], q: `Tell me about an unexpected problem you faced while living alone. Describe the situation, your actions, the result, and what you learned.`, ko: `` },
    { id: "AL03-F", src: "AL", pool: "al_extension", combo: "AL03", comboId: "AL03", topicId: "S01", typeId: "T09", sec: ["T01", "T02"], q: `Describe how you plan to watch a movie next weekend, including what you will do if the screening time changes.`, ko: `` },
    { id: "AL03-P", src: "AL", pool: "al_extension", combo: "AL03", comboId: "AL03", topicId: "S01", typeId: "T07", sec: ["T03"], q: `Tell me about a movie viewing experience that did not go as expected. Describe the problem, how you responded, and the outcome.`, ko: `` },
    { id: "AL04-F", src: "AL", pool: "al_extension", combo: "AL04", comboId: "AL04", topicId: "S02", typeId: "T09", sec: ["T01", "T02"], q: `Describe a park visit you are planning and what the park might be like during a holiday. Explain how you will adapt if it is crowded.`, ko: `` },
    { id: "AL04-P", src: "AL", pool: "al_extension", combo: "AL04", comboId: "AL04", topicId: "S02", typeId: "T07", sec: ["T03"], q: `Tell me about a time an unexpected situation interrupted your visit to a park. What did you do, and what happened afterward?`, ko: `` },
    { id: "AL05-F", src: "AL", pool: "al_extension", combo: "AL05", comboId: "AL05", topicId: "S03", typeId: "T09", sec: ["T01", "T02"], q: `Describe a beach trip you hope to take next summer. What will the place and activities be like, how will you prepare, and what will you do if the weather changes?`, ko: `` },
    { id: "AL05-P", src: "AL", pool: "al_extension", combo: "AL05", comboId: "AL05", topicId: "S03", typeId: "T07", sec: ["T03"], q: `Tell me about a time when your group disagreed about a beach trip or an outdoor plan after a sudden change. Explain each option, how you reached a decision, and what happened in the end.`, ko: `` },
    { id: "AL06-F", src: "AL", pool: "al_extension", combo: "AL06", comboId: "AL06", topicId: "S04", typeId: "T09", sec: ["T01", "T02"], q: `Describe the kind of reality show you expect to watch in the future and how you plan to fit it into your routine if your schedule changes.`, ko: `` },
    { id: "AL06-P", src: "AL", pool: "al_extension", combo: "AL06", comboId: "AL06", topicId: "S04", typeId: "T07", sec: ["T03"], q: `Describe a time you missed an episode or had a problem while watching a reality show. Explain how you dealt with it and how your viewing habits changed afterward.`, ko: `` },
    { id: "AL07-F", src: "AL", pool: "al_extension", combo: "AL07", comboId: "AL07", topicId: "S05", typeId: "T09", sec: ["T01", "T02"], q: `Describe a cooking program you would like to watch next. Explain what you expect to learn and how you will use it if a recipe is difficult to follow.`, ko: `` },
    { id: "AL07-P", src: "AL", pool: "al_extension", combo: "AL07", comboId: "AL07", topicId: "S05", typeId: "T07", sec: ["T03"], q: `Tell me about a time a cooking program showed something confusing or unexpected. Describe what you saw, what you did to understand it, and the result.`, ko: `` },
    { id: "AL08-F", src: "AL", pool: "al_extension", combo: "AL08", comboId: "AL08", topicId: "S06", typeId: "T09", sec: ["T01", "T02"], q: `Describe how you expect your music listening habits to change in the future. What will you do to discover new music, and why?`, ko: `` },
    { id: "AL08-P", src: "AL", pool: "al_extension", combo: "AL08", comboId: "AL08", topicId: "S06", typeId: "T07", sec: ["T03"], q: `Tell me about a time a problem interrupted your music listening. Explain what happened, how you solved it, and the result.`, ko: `` },
    { id: "AL09-F", src: "AL", pool: "al_extension", combo: "AL09", comboId: "AL09", topicId: "S07", typeId: "T09", sec: ["T01", "T02"], q: `Describe a new walking route you plan to try and how you will adjust your plans if part of it is closed.`, ko: `` },
    { id: "AL09-P", src: "AL", pool: "al_extension", combo: "AL09", comboId: "AL09", topicId: "S07", typeId: "T07", sec: ["T03"], q: `Tell me about a walk when something unexpected happened. Describe the setting, your response, and the outcome.`, ko: `` },
    { id: "AL10-F", src: "AL", pool: "al_extension", combo: "AL10", comboId: "AL10", topicId: "S08", typeId: "T09", sec: ["T01", "T02"], q: `Describe your jogging plans for the coming months, the route or schedule you will use, and how you will adapt if conditions change.`, ko: `` },
    { id: "AL10-P", src: "AL", pool: "al_extension", combo: "AL10", comboId: "AL10", topicId: "S08", typeId: "T07", sec: ["T03"], q: `Tell me about a time you could not finish a jog as planned. Explain the problem, your response, and what changed afterward.`, ko: `` },
    { id: "AL11-F", src: "AL", pool: "al_extension", combo: "AL11", comboId: "AL11", topicId: "S09", typeId: "T09", sec: ["T01", "T02"], q: `Describe the workout routine you plan to follow next month. Explain how you will schedule it and what you will do if the equipment or classes are unavailable.`, ko: `` },
    { id: "AL11-P", src: "AL", pool: "al_extension", combo: "AL11", comboId: "AL11", topicId: "S09", typeId: "T07", sec: ["T03"], q: `Tell me about a time when a gym facility or service you expected to use became unavailable. Explain how it affected your routine, what options you considered, how you dealt with the situation, and the outcome.`, ko: `` },
    { id: "AL12-F", src: "AL", pool: "al_extension", combo: "AL12", comboId: "AL12", topicId: "S10", typeId: "T09", sec: ["T01", "T02"], q: `Describe your next vacation at home. Explain what you expect each day to be like and how you will adapt if your plans are interrupted.`, ko: `` },
    { id: "AL12-P", src: "AL", pool: "al_extension", combo: "AL12", comboId: "AL12", topicId: "S10", typeId: "T07", sec: ["T03"], q: `Tell me about a time something unexpected affected a vacation at home. What did you do instead, and how did it turn out?`, ko: `` },
    { id: "AL13-F", src: "AL", pool: "al_extension", combo: "AL13", comboId: "AL13", topicId: "S11", typeId: "T09", sec: ["T01", "T02"], q: `Describe a domestic trip you plan to take and how you will prepare. Explain what you will do if transportation or accommodation plans change.`, ko: `` },
    { id: "AL13-P", src: "AL", pool: "al_extension", combo: "AL13", comboId: "AL13", topicId: "S11", typeId: "T07", sec: ["T03"], q: `Tell me about a domestic trip where an unexpected problem arose. Describe the options you considered, what you chose, and the result.`, ko: `` },
    { id: "AL14-F", src: "AL", pool: "al_extension", combo: "AL14", comboId: "AL14", topicId: "S12", typeId: "T09", sec: ["T01", "T02"], q: `Describe a meal you plan to cook in the future. Explain the steps you will take and what you will do if an ingredient is unavailable.`, ko: `` },
    { id: "AL14-P", src: "AL", pool: "al_extension", combo: "AL14", comboId: "AL14", topicId: "S12", typeId: "T07", sec: ["T03"], q: `Tell me about a time when you had to change a meal because of an unexpected guest, a missing ingredient, or a change in plans. Explain how you adapted the menu, why you chose that solution, and what happened.`, ko: `` },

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
    { id: "U04-03", src: "U", combo: "U04", topicId: "U04", typeId: "T07", sec: ["T03"], q: `Tell me about a time your device stopped working. How did you solve the problem?`, ko: `고장 경험: stopped, restarted, repaired` },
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
    { id: "RP03-11", src: "RP", combo: "RP03", topicId: "RP03", typeId: "T05", sec: [], q: `You want to join a gym near your home. Call the gym and ask three or four questions about its membership, facilities, or classes.`, ko: `v5 교체 · 헬스 문의: fee, hours, equipment, classes` },
    { id: "RP03-12", src: "RP", combo: "RP03", topicId: "RP03", typeId: "T06", sec: [], q: `The gym class you signed up for has been moved to a time when you cannot attend. Call the gym, explain the problem, and suggest two solutions.`, ko: `v5 교체 · 수업 시간 변경: different class, credit/refund` },
    { id: "RP03-13", src: "RP", combo: "RP03", topicId: "RP03", typeId: "T07", sec: [], q: `Tell me about a time a service or activity you had planned was changed unexpectedly. Explain how you handled the situation and what happened in the end.`, ko: `v5 교체 · 서비스/활동 변경 실제 경험` },
    { id: "RP04-11", src: "RP", combo: "RP04", topicId: "RP04", typeId: "T05", sec: [], q: `Your friend wants to go to the beach with you. Ask three or four questions to make a plan.`, ko: `v5 교체 · 해변 약속: date, transport, activities, facilities` },
    { id: "RP04-12", src: "RP", combo: "RP04", topicId: "RP04", typeId: "T06", sec: [], q: `You find out that the beach will be closed on the day you planned to visit. Contact your friend, explain the situation, and offer two alternatives.`, ko: `v5 교체 · 해변 폐쇄: different beach, another day` },
    { id: "RP04-13", src: "RP", combo: "RP04", topicId: "RP04", typeId: "T07", sec: [], q: `Tell me about a time you had to change a beach visit or another outdoor plan with a friend. What did you do and how did it turn out?`, ko: `v5 교체 · 야외 약속 변경 실제 경험` },

    // ── 19.4 추가·심화 12문항 ──
    { id: "X01", src: "X", topicId: "U04", typeId: "T04", sec: [], q: `How has the way people communicate changed since you were younger?`, ko: `소통 변화: phone, messages, before/now` },
    { id: "X02", src: "X", topicId: "U04", typeId: "T08", sec: [], q: `What are some advantages and disadvantages of using smartphones in daily life?`, ko: `스마트폰 장단점: convenient, distraction` },
    { id: "X03", src: "X", topicId: "U02", typeId: "T08", sec: [], q: `What problems do people face when using public transportation, and what could make it better?`, ko: `교통 문제와 개선: crowded, frequent buses` },
    { id: "X04", src: "X", topicId: "U03", typeId: "T08", sec: [], q: `Why do you think recycling is important? What can individuals do to help?`, ko: `재활용 중요성·행동: waste, reuse, separate` },
    { id: "X05", src: "X", topicId: "S04", typeId: "T08", sec: ["S05"], q: `What do you think about the influence of reality shows and cooking programs on viewers' everyday choices? Give a concrete example and explain one possible benefit or concern.`, ko: `v5 교체 · 방송 영향: influence, expectations, useful ideas, concern` },
    { id: "X06", src: "X", topicId: "BG01", typeId: "T04", sec: [], q: `How has the way people work changed over the last few years?`, ko: `업무 변화: technology, communication, meetings` },
    { id: "X07", src: "X", topicId: "BG01", typeId: "T08", sec: [], q: `What is one concern people have about technology at work? What is your opinion?`, ko: `업무 기술 우려: privacy, distraction, training` },
    { id: "X08", src: "X", topicId: "S11", typeId: "T09", sec: ["S03"], q: `What kind of trip would you like to take next, and how would you prepare for it?`, ko: `미래 여행 계획: place, reason, booking` },
    { id: "X09", src: "X", topicId: "S09", typeId: "T09", sec: ["S07", "S08"], q: `What would you like to change about your exercise routine in the future?`, ko: `운동 미래 계획: more often, schedule` },
    { id: "X10", src: "X", topicId: "S06", typeId: "T10", sec: [], q: `I also enjoy music. Ask me three questions about the music I listen to.`, ko: `상대에게 음악 질문 3개` },
    { id: "X11", src: "X", topicId: "S11", typeId: "T10", sec: [], q: `I like traveling. Ask me three or four questions about my travel habits.`, ko: `상대에게 여행 질문 3~4개` },
    { id: "X12", src: "X", topicId: "BG00", typeId: "T03", sec: [], q: `Tell me about something you enjoyed doing as a child that you still enjoy today.`, ko: `어린 시절 구체적 경험과 현재 연결` }
  ],
  mockSets: [
    {
      id: "M01", date: "2026-12-06", style: "3-3 기초", title: "M01 · 기초 3-3 스타일 대체",
      note: "E01과 같은 날짜의 대체 선택지입니다. E01과 M01을 함께 실시하지 않습니다. 질문 유형은 종료 후 공개됩니다.",
      groups: [
        { label: "동네(BG00)", range: "Q2~4", qs: ["M01-Q02", "M01-Q03", "M01-Q04"] },
        { label: "식사·외식(BG00)", range: "Q5~7", qs: ["M01-Q05", "M01-Q06", "M01-Q07"] },
        { label: "요리하기(S12)", range: "Q8~10", qs: ["M01-Q08", "M01-Q09", "M01-Q10"] },
        { label: "친구 약속(BG00)", range: "Q11~13", qs: ["M01-Q11", "M01-Q12", "M01-Q13"] },
        { label: "음악(S06)", range: "Q14~15", qs: ["M01-Q14", "M01-Q15"] }
      ],
      questions: [
        { id: "M01-Q01", n: 1, typeId: "T00", q: `Please tell me a little about yourself and your interests.` },
        { id: "M01-Q02", n: 2, typeId: "T01", q: `What is your neighborhood like? Describe the area where you live.` },
        { id: "M01-Q03", n: 3, typeId: "T02", q: `What do you normally do in your neighborhood on weekends?` },
        { id: "M01-Q04", n: 4, typeId: "T03", q: `Tell me about an enjoyable day you spent near your home. What did you do?` },
        { id: "M01-Q05", n: 5, typeId: "T01", q: `Describe a place where you like to have a meal with friends.` },
        { id: "M01-Q06", n: 6, typeId: "T02", q: `How do you usually choose a place to eat? What do you do when you get there?` },
        { id: "M01-Q07", n: 7, typeId: "T03", q: `Tell me about a meal you remember from a special occasion.` },
        { id: "M01-Q08", n: 8, typeId: "T01", q: `Describe a dish you enjoy cooking for yourself. What ingredients does it contain, and what does it taste like?` },
        { id: "M01-Q09", n: 9, typeId: "T02", q: `What do you usually do when you prepare a meal at home? Describe the steps you take.` },
        { id: "M01-Q10", n: 10, typeId: "T03", q: `Tell me about the first meal you remember cooking on your own. How did it go?` },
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
        { label: "리얼리티 쇼(S04)", range: "Q5~7", qs: ["M02-Q05", "M02-Q06", "M02-Q07"] },
        { label: "전자기기(U04)", range: "Q8~10", qs: ["M02-Q08", "M02-Q09", "M02-Q10"] },
        { label: "헬스장(RP03)", range: "Q11~13", qs: ["M02-Q11", "M02-Q12", "M02-Q13"] },
        { label: "주말 활동(BG00)", range: "Q14~15", qs: ["M02-Q14", "M02-Q15"] }
      ],
      questions: [
        { id: "M02-Q01", n: 1, typeId: "T00", q: `Tell me about yourself, including what you do in your free time.` },
        { id: "M02-Q02", n: 2, typeId: "T01", q: `Describe a room in your home where you spend a lot of time when you are on your own.` },
        { id: "M02-Q03", n: 3, typeId: "T04", q: `How has that room changed since you began living there?` },
        { id: "M02-Q04", n: 4, typeId: "T03", q: `Tell me about a time you moved or rearranged things in your home. What happened?` },
        { id: "M02-Q05", n: 5, typeId: "T01", q: `Describe a reality show you like. What is the show about, and what makes the format interesting?` },
        { id: "M02-Q06", n: 6, typeId: "T02", q: `How do you usually choose reality shows and watch them in your free time?` },
        { id: "M02-Q07", n: 7, typeId: "T03", q: `Tell me about a memorable episode of a reality show you watched. What happened, and how did you react?` },
        { id: "M02-Q08", n: 8, typeId: "T01", q: `Describe the kind of electronic device people often use at home.` },
        { id: "M02-Q09", n: 9, typeId: "T02", q: `How do you usually use electronic devices at home during the day?` },
        { id: "M02-Q10", n: 10, typeId: "T07", q: `Tell me about a time an electronic device caused a problem for you. How did you handle it?` },
        { id: "M02-Q11", n: 11, typeId: "T05", q: `You want to sign up for a gym membership. Call the gym and ask three or four questions before joining.` },
        { id: "M02-Q12", n: 12, typeId: "T06", q: `You find out that the gym class you wanted is full. Explain your situation and suggest two alternatives.` },
        { id: "M02-Q13", n: 13, typeId: "T07", q: `Tell me about a time a planned activity was unavailable or canceled. What did you do instead?` },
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
        { label: "요리 관련 프로그램(S05)", range: "Q8~10", qs: ["M03-Q08", "M03-Q09", "M03-Q10"] },
        { label: "운동 수업(RP03)", range: "Q11~13", qs: ["M03-Q11", "M03-Q12", "M03-Q13"] },
        { label: "뉴스·온라인 정보(BG00)", range: "Q14~15", qs: ["M03-Q14", "M03-Q15"] }
      ],
      questions: [
        { id: "M03-Q01", n: 1, typeId: "T00", q: `Introduce yourself and tell me about something you enjoy doing.` },
        { id: "M03-Q02", n: 2, typeId: "T01", q: `Describe the place where you work and the kinds of people you work with.` },
        { id: "M03-Q03", n: 3, typeId: "T04", q: `How are your responsibilities today different from those you had when you started working?` },
        { id: "M03-Q04", n: 4, typeId: "T03", q: `Tell me about a challenging assignment you completed at work. Describe how you handled it and what you learned.` },
        { id: "M03-Q05", n: 5, typeId: "T01", q: `Describe a destination you would recommend to someone visiting your country.` },
        { id: "M03-Q06", n: 6, typeId: "T09", q: `Describe a trip within Korea you plan to take in the coming months. Explain how you will prepare, what you expect to do, and how you would adjust if your transportation plans changed.` },
        { id: "M03-Q07", n: 7, typeId: "T07", q: `Tell me about a trip within Korea that did not go as expected. Explain what went wrong, how you dealt with it, and how the trip ended.` },
        { id: "M03-Q08", n: 8, typeId: "T01", q: `Describe a cooking program you enjoy watching. Explain its format, what the host or contestants do, and why it appeals to you.` },
        { id: "M03-Q09", n: 9, typeId: "T04", q: `How have cooking programs or the ways you watch them changed over the years? Describe specific differences between the past and the present and explain their effect on you.` },
        { id: "M03-Q10", n: 10, typeId: "T03", q: `Tell me about a cooking program episode that changed the way you think about preparing food. Describe what happened in the episode and what you did afterward.` },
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
        { label: "집에서 휴가(S10)", range: "Q2~4", qs: ["M04-Q02", "M04-Q03", "M04-Q04"] },
        { label: "해변(S03)", range: "Q5~7", qs: ["M04-Q05", "M04-Q06", "M04-Q07"] },
        { label: "교통(U02)", range: "Q8~10", qs: ["M04-Q08", "M04-Q09", "M04-Q10"] },
        { label: "해변 활동 대여(BG00)", range: "Q11~13", qs: ["M04-Q11", "M04-Q12", "M04-Q13"] },
        { label: "여가·지역사회(BG00)", range: "Q14~15", qs: ["M04-Q14", "M04-Q15"] }
      ],
      questions: [
        { id: "M04-Q01", n: 1, typeId: "T00", q: `Tell me something about your life and what you like to do.` },
        { id: "M04-Q02", n: 2, typeId: "T01", q: `Describe what a relaxing vacation at home looks like for you when you are spending time on your own.` },
        { id: "M04-Q03", n: 3, typeId: "T04", q: `Compare how you spent vacations at home when you were younger with how you spend them now. Explain why your habits have changed.` },
        { id: "M04-Q04", n: 4, typeId: "T03", q: `Tell me about a vacation at home when something unexpected changed your plans. What happened, how did you respond, and what was the result?` },
        { id: "M04-Q05", n: 5, typeId: "T01", q: `Describe a beach you would recommend to a visitor. Explain its scenery, facilities, and what people can do there.` },
        { id: "M04-Q06", n: 6, typeId: "T09", q: `Imagine you are planning a beach visit next month. Describe what you will do to prepare, what you expect to do there, and how you will adjust if the weather changes.` },
        { id: "M04-Q07", n: 7, typeId: "T07", q: `Tell me about a beach visit that did not go the way you expected. Explain the problem, your response, and what happened afterward.` },
        { id: "M04-Q08", n: 8, typeId: "T01", q: `Describe the transportation options available to visitors in your area.` },
        { id: "M04-Q09", n: 9, typeId: "T04", q: `How have those transportation options changed over the past several years?` },
        { id: "M04-Q10", n: 10, typeId: "T07", q: `Tell me about a transportation problem you experienced. Explain how you dealt with it.` },
        { id: "M04-Q11", n: 11, typeId: "T05", q: `You are going to rent equipment for an activity at the beach. Call the rental shop and ask three or four questions about availability, fees, and conditions.` },
        { id: "M04-Q12", n: 12, typeId: "T06", q: `The equipment you rented for your beach activity does not work properly. Contact the shop, explain the situation, and propose two solutions.` },
        { id: "M04-Q13", n: 13, typeId: "T07", q: `Tell me about a time you borrowed or rented something that did not work as expected. Explain what you did and how the problem was resolved.` },
        { id: "M04-Q14", n: 14, typeId: "T04", q: `How has technology changed the way people plan their leisure activities?` },
        { id: "M04-Q15", n: 15, typeId: "T08", q: `What should communities do to make leisure activities accessible to more people? Explain your view.` }
      ]
    }
  ]
};
