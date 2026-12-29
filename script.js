
const DAYS = {
  "01.12": {
    title: "상하이 도착 & 도심 야경",
    subtitle: "예원과 와이탄에서 시작하는 첫날",
    events: [
      ["10:00","상하이 푸둥공항 도착","입국 수속 및 호텔 이동"],
      ["11:30","The Eton Hotel","호텔에 짐 보관"],
      ["12:30","点都德 · 딘두더","딤섬과 홍미창펀"],
      ["14:00","예원 · 豫园","예원 주변 구경과 쇼핑"],
      ["16:00","다후춘 · 大壶春","생전바오 맛보기"],
      ["17:30","동방명주 · 东方明珠","전망대에서 상하이 전경"],
      ["19:00","와이탄 · 外滩","야경 감상"],
      ["20:00","상하이 라오라오 · 上海姥姥","홍샤오로우 식사"],
      ["21:00","홍쿠이자 · 红盔甲","마라롱샤"]
    ]
  },
  "01.13": {
    title: "상하이 도심 탐방",
    subtitle: "감성 거리와 쇼핑 스폿 둘러보기",
    events: [
      ["09:30","우캉루 · 武康路","거리 산책과 사진"],
      ["11:00","우캉맨션 · 武康大楼","건물 주변 구경"],
      ["12:00","점심 식사","근처에서 점심"],
      ["13:00","대한민국 임시정부 옛터","역사 유적 관람"],
      ["14:00","톈즈팡 · 田子坊","골목 상점과 기념품"],
      ["16:00","바이롄 ZX · 百联ZX","애니메이션·캐릭터 쇼핑"],
      ["17:00","MINISO LAND","기념품 쇼핑"],
      ["18:00","릴리안 베이커리 · HEYTEA","에그타르트와 음료"],
      ["19:00","저녁 식사","동베이런자 또는 헌지우이치엔"]
    ]
  },
  "01.14": {
    title: "상하이 디즈니랜드",
    subtitle: "하루 종일 마음껏 즐기는 디즈니 데이",
    events: [
      ["08:00","호텔 출발","택시로 디즈니랜드 이동"],
      ["09:00","디즈니랜드 도착","입장 및 앱 확인"],
      ["오전","주토피아","주요 어트랙션 즐기기"],
      ["점심","파크 내 점심","동선에 맞춰 식사"],
      ["오후","어트랙션 & 포토존","퍼레이드 시간 확인"],
      ["저녁","퍼레이드 및 야간 공연","야간 쇼 관람"],
      ["마감","호텔 복귀","택시로 숙소 이동"]
    ]
  },
  "01.15": {
    title: "서울로 돌아가는 날",
    subtitle: "아쉬움을 뒤로하고 안전하게 귀국",
    events: [
      ["오전","호텔 체크아웃","짐 확인 후 출발"],
      ["오전","푸둥공항 이동","여유 있게 이동"],
      ["14:05","상하이 출발","MU8603 / FM827"],
      ["17:25","인천 도착","여행 종료"]
    ]
  }
};

const defaultPlaces = [
  {id:1,day:"01.12",category:"식당",name:"点都德 · 딘두더",address:"상하이 지점 확인 필요",search:"点都德 上海"},
  {id:2,day:"01.12",category:"식당",name:"大壶春 · 다후춘",address:"四川中路136号",search:"大壶春 四川中路136号"},
  {id:3,day:"01.12",category:"식당",name:"上海姥姥 · 상하이 라오라오",address:"福州路70号 일대 · 지점 확인 필요",search:"上海姥姥 福州路 上海"},
  {id:4,day:"01.12",category:"식당",name:"红盔甲 · 홍쿠이자",address:"金陵东路500号 亚龙国际广场2楼",search:"红盔甲 金陵东路500号"},
  {id:5,day:"01.12",category:"관광지",name:"豫园 · 예원",address:"福佑路168号",search:"豫园 福佑路168号"},
  {id:6,day:"01.12",category:"관광지",name:"东方明珠 · 동방명주",address:"浦东新区陆家嘴",search:"东方明珠 上海"},
  {id:7,day:"01.12",category:"관광지",name:"外滩 · 와이탄",address:"中山东一路",search:"外滩 上海 中山东一路"},
  {id:8,day:"01.13",category:"식당",name:"很久以前羊肉串 · 헌지우이치엔",address:"南京东路830号 第一百货商业中心B馆6楼",search:"很久以前羊肉串 第一百货商业中心"},
  {id:9,day:"01.13",category:"식당",name:"东北人家 · 동베이런자",address:"상하이 지점 확인 필요",search:"东北人家 上海"},
  {id:10,day:"01.13",category:"쇼핑",name:"百联ZX创趣场 · 바이롄 ZX",address:"南京东路340-372号",search:"百联ZX创趣场 南京东路340号"},
  {id:11,day:"01.13",category:"쇼핑",name:"MINISO LAND",address:"南京东路479号 U479",search:"MINISO LAND 南京东路479号"},
  {id:12,day:"01.13",category:"카페·디저트",name:"莉莲蛋挞 · 릴리안 베이커리",address:"南京西路2号 新世界城 · 지점 확인 필요",search:"莉莲蛋挞 南京西路2号"},
  {id:13,day:"01.13",category:"카페·디저트",name:"喜茶 · HEYTEA",address:"인민광장 지점 확인 필요",search:"喜茶 人民广场 上海"},
  {id:14,day:"01.13",category:"관광지",name:"武康路 · 우캉루",address:"徐汇区武康路",search:"武康路 上海"},
  {id:15,day:"01.13",category:"관광지",name:"武康大楼 · 우캉맨션",address:"淮海中路1850号",search:"武康大楼 淮海中路1850号"},
  {id:16,day:"01.13",category:"관광지",name:"대한민국 임시정부 옛터",address:"马当路304号",search:"大韩民国临时政府旧址 马当路304号"},
  {id:17,day:"01.13",category:"관광지",name:"田子坊 · 톈즈팡",address:"泰康路210弄",search:"田子坊 泰康路210弄"},
  {id:18,day:"01.14",category:"관광지",name:"上海迪士尼乐园 · 상하이 디즈니랜드",address:"浦东新区川沙镇黄赵路310号",search:"上海迪士尼乐园 黄赵路310号"},
  {id:19,day:"01.15",category:"숙소·교통",name:"The Eton Hotel Shanghai",address:"浦东大道535号",search:"The Eton Hotel Shanghai"},
  {id:20,day:"01.15",category:"숙소·교통",name:"上海浦东国际机场 · 푸둥공항",address:"浦东新区迎宾大道",search:"上海浦东国际机场"}
];

const packingGroups = {
  "필수 준비물":["여권","항공권 및 호텔 예약 확인서","중국 입국 관련 서류 확인","현금 및 카드","휴대폰","보조배터리"],
  "전자기기":["충전기","멀티 어댑터","이어폰","카메라"],
  "의류 및 세면":["속옷 및 양말","상의 및 하의","외투","잠옷","화장품","세면도구","렌즈 및 렌즈 용품"],
  "기타":["상비약","마스크","물티슈","손수건","작은 가방","디즈니랜드 준비물"]
};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const STORAGE = {
  schedules:"triplog_schedules_v2",
  places:"triplog_custom_places",
  packing:"triplog_packing"
};

let selectedDay = "01.12";
let customPlaces = readJSON(STORAGE.places, []);
let packingState = readJSON(STORAGE.packing, {});
let schedules = loadSchedules();

function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
}

function makeEvents(items) {
  return items.map((item, index) => ({
    id:`event-${Date.now()}-${index}-${Math.random().toString(16).slice(2,6)}`,
    time:item[0],
    title:item[1],
    note:item[2]
  }));
}

function loadSchedules() {
  const saved = readJSON(STORAGE.schedules, null);
  const result = {};

  Object.keys(DAYS).forEach(day => {
    result[day] = saved && Array.isArray(saved[day])
      ? saved[day]
      : makeEvents(DAYS[day].events);
  });

  return result;
}

function showSection(section) {
  if (!$("#" + section)) return;

  $$(".page-section").forEach(page => {
    page.classList.toggle("active", page.id === section);
  });

  $$(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.section === section);
  });

  if (section === "schedule") renderSchedule(selectedDay);
  if (section === "places") renderPlaces();
  if (section === "packing") renderPacking();

  window.scrollTo({top:0, behavior:"smooth"});
}

function selectDay(day) {
  if (!DAYS[day]) return;

  selectedDay = day;

  $$(".day-link").forEach(button => {
    button.classList.toggle("active", button.dataset.day === day);
  });

  $$(".date-tab").forEach(button => {
    button.classList.toggle("active", button.dataset.day === day);
  });

  $("#schedule-date").value = day;
  renderSchedule(day);
}

function renderSchedule(day) {
  const data = DAYS[day];
  if (!data) return;

  selectedDay = day;

  $$(".date-tab").forEach(button => {
    button.classList.toggle("active", button.dataset.day === day);
  });

  $$(".day-link").forEach(button => {
    button.classList.toggle("active", button.dataset.day === day);
  });

  $("#schedule-date").value = day;

  const events = schedules[day] || [];

  $("#day-content").innerHTML = `
    <h2 class="day-title">${escapeHTML(data.title)}</h2>
    <p class="day-subtitle">${escapeHTML(data.subtitle)}</p>
    <div class="timeline">
      ${events.length ? events.map(event => `
        <article class="timeline-item">
          <div class="timeline-time">${escapeHTML(event.time)}</div>
          <div class="timeline-marker"></div>
          <div class="timeline-info">
            <strong>${escapeHTML(event.title)}</strong>
            <p>${escapeHTML(event.note)}</p>
          </div>
          <div class="event-actions">
            <button type="button" data-edit-event="${escapeHTML(event.id)}">수정</button>
            <button type="button" data-delete-event="${escapeHTML(event.id)}">삭제</button>
          </div>
        </article>
      `).join("") : "<p>등록된 일정이 없어요. 새 일정을 추가해 보세요.</p>"}
    </div>
  `;
}

function resetScheduleForm() {
  $("#schedule-form").reset();
  $("#schedule-edit-id").value = "";
  $("#schedule-date").value = selectedDay;
  $("#schedule-form-title").textContent = "일정 추가하기";
  $("#schedule-submit").textContent = "일정 추가 ＋";
  $("#cancel-edit").classList.add("hidden");
}

function startEditEvent(id) {
  const day = Object.keys(schedules).find(key =>
    schedules[key].some(item => String(item.id) === String(id))
  );

  if (!day) return;

  const event = schedules[day].find(item => String(item.id) === String(id));

  selectedDay = day;
  renderSchedule(day);

  $("#schedule-edit-id").value = event.id;
  $("#schedule-date").value = day;
  $("#schedule-time").value = /^\d{2}:\d{2}$/.test(event.time) ? event.time : "";
  $("#schedule-place").value = event.title;
  $("#schedule-note").value = event.note;

  $("#schedule-form-title").textContent = "일정 수정하기";
  $("#schedule-submit").textContent = "수정 내용 저장 ✓";
  $("#cancel-edit").classList.remove("hidden");

  $("#schedule-editor").scrollIntoView({behavior:"smooth",block:"nearest"});
}

function deleteEvent(id) {
  const event = schedules[selectedDay].find(item => String(item.id) === String(id));
  if (!event) return;

  if (!confirm(`'${event.title}' 일정을 삭제할까요?`)) return;

  schedules[selectedDay] = schedules[selectedDay].filter(
    item => String(item.id) !== String(id)
  );

  saveJSON(STORAGE.schedules, schedules);
  resetScheduleForm();
  renderSchedule(selectedDay);
}

function renderPlaces() {
  const dateFilter = $("#place-date-filter").value;
  const categoryFilter = $("#place-category-filter").value;

  const filtered = [...defaultPlaces, ...customPlaces].filter(place =>
    (dateFilter === "all" || place.day === dateFilter) &&
    (categoryFilter === "all" || place.category === categoryFilter)
  );

  $("#place-list").innerHTML = filtered.map(place => `
    <article class="place-card">
      <div class="place-card-top">
        <span class="place-category">${escapeHTML(place.category)}</span>
        <span class="place-day">${escapeHTML(place.day)} · 2027</span>
      </div>
      <h3>${escapeHTML(place.name)}</h3>
      <p class="place-address">${escapeHTML(place.address)}</p>
      <div class="place-actions">
        <button type="button" data-map="${escapeHTML(place.search || place.address)}">지도에서 찾기 ↗</button>
        <button type="button" data-copy="${escapeHTML(place.address)}">주소 복사</button>
        ${place.custom ? `<button type="button" data-remove-place="${escapeHTML(place.id)}">삭제</button>` : ""}
      </div>
    </article>
  `).join("") || "<p>조건에 맞는 장소가 없어요.</p>";
}

function addPlace(event) {
  event.preventDefault();

  const name = $("#new-place-name").value.trim();
  const address = $("#new-place-address").value.trim();

  if (!name || !address) return;

  customPlaces.push({
    id:`place-${Date.now()}`,
    day:$("#new-place-date").value,
    category:$("#new-place-category").value,
    name,
    address,
    search:address,
    custom:true
  });

  saveJSON(STORAGE.places, customPlaces);
  $("#place-form").reset();
  renderPlaces();
}

function renderPacking() {
  let total = 0;
  let checked = 0;

  $("#packing-list").innerHTML = Object.entries(packingGroups).map(([group, items], groupIndex) => `
    <article class="packing-card">
      <h3>${escapeHTML(group)}</h3>
      ${items.map((item, itemIndex) => {
        const id = `pack-${groupIndex}-${itemIndex}`;
        total++;
        if (packingState[id]) checked++;

        return `
          <label class="packing-item">
            <input type="checkbox" data-pack-id="${id}" ${packingState[id] ? "checked" : ""}>
            <span>${escapeHTML(item)}</span>
          </label>
        `;
      }).join("")}
    </article>
  `).join("");

  $("#packing-count").textContent = `${checked} / ${total}`;
  $("#packing-progress-bar").style.width = `${total ? checked / total * 100 : 0}%`;
}

/* 모든 메뉴와 날짜 버튼을 한 곳에서 처리 */
document.addEventListener("click", event => {
  const sectionButton = event.target.closest("[data-section]");

  if (sectionButton) {
    event.preventDefault();
    showSection(sectionButton.dataset.section);
    return;
  }

  const dayButton = event.target.closest("[data-day]");

  if (dayButton) {
    const day = dayButton.dataset.day;
    resetScheduleForm();
    selectDay(day);

    if (dayButton.classList.contains("day-link") ||
        dayButton.classList.contains("preview-card")) {
      showSection("schedule");
    }

    return;
  }

  const editButton = event.target.closest("[data-edit-event]");
  if (editButton) {
    startEditEvent(editButton.dataset.editEvent);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-event]");
  if (deleteButton) {
    deleteEvent(deleteButton.dataset.deleteEvent);
    return;
  }

  const mapButton = event.target.closest("[data-map]");
  if (mapButton) {
    const url = "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(mapButton.dataset.map);
    window.open(url, "_blank", "noopener");
    return;
  }

  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) {
    const value = copyButton.dataset.copy;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value)
        .then(() => alert("주소를 복사했어요."))
        .catch(() => window.prompt("주소를 복사하세요.", value));
    } else {
      window.prompt("주소를 복사하세요.", value);
    }
    return;
  }

  const removeButton = event.target.closest("[data-remove-place]");
  if (removeButton && confirm("이 장소를 삭제할까요?")) {
    customPlaces = customPlaces.filter(place =>
      String(place.id) !== removeButton.dataset.removePlace
    );
    saveJSON(STORAGE.places, customPlaces);
    renderPlaces();
  }
});

/* 일정 추가 및 수정 */
$("#schedule-form").addEventListener("submit", event => {
  event.preventDefault();

  const day = $("#schedule-date").value;
  const time = $("#schedule-time").value;
  const title = $("#schedule-place").value.trim();
  const note = $("#schedule-note").value.trim();
  const editingId = $("#schedule-edit-id").value;

  if (!day || !time || !title) {
    alert("날짜, 시간, 장소를 입력해 주세요.");
    return;
  }

  if (editingId) {
    Object.keys(schedules).forEach(key => {
      schedules[key] = schedules[key].filter(
        item => String(item.id) !== String(editingId)
      );
    });
  }

  if (!Array.isArray(schedules[day])) schedules[day] = [];

  schedules[day].push({
    id:editingId || `event-${Date.now()}`,
    time,
    title,
    note
  });

  schedules[day].sort((a,b) => {
    const aTime = /^\d{2}:\d{2}$/.test(a.time) ? a.time : "99:99";
    const bTime = /^\d{2}:\d{2}$/.test(b.time) ? b.time : "99:99";
    return aTime.localeCompare(bTime);
  });

  saveJSON(STORAGE.schedules, schedules);

  selectedDay = day;
  resetScheduleForm();
  renderSchedule(day);
});

$("#cancel-edit").addEventListener("click", resetScheduleForm);

$("#schedule-date").addEventListener("change", event => {
  selectedDay = event.target.value;
  resetScheduleForm();
  renderSchedule(selectedDay);
});

$("#place-date-filter").addEventListener("change", renderPlaces);
$("#place-category-filter").addEventListener("change", renderPlaces);
$("#place-form").addEventListener("submit", addPlace);

$("#packing-list").addEventListener("change", event => {
  const checkbox = event.target.closest("[data-pack-id]");
  if (!checkbox) return;

  packingState[checkbox.dataset.packId] = checkbox.checked;
  saveJSON(STORAGE.packing, packingState);
  renderPacking();
});

/* 첫 화면 초기화 */
resetScheduleForm();
renderSchedule(selectedDay);
renderPlaces();
renderPacking();
