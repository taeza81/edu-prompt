/* 출력 방식·시안 조건·명확한 필수 조건 충돌을 한 곳에서 관리한다. */
(function (root) {
  "use strict";

  const DEVICE_PROFILES = Object.freeze({
    board: { label: "전자칠판", note: "원거리 가독성과 큰 그림" },
    tablet: { label: "태블릿 PC", note: "손가락 조작과 넉넉한 버튼 간격" },
    phone: { label: "스마트폰", note: "현재 활동 중심의 간결한 배치와 안전 영역" }
  });
  const ORIENTATION_PROFILES = Object.freeze({
    landscape: { label: "16:9(가로)", note: "활동과 선택지를 좌우로 배치" },
    portrait: { label: "9:16(세로)", note: "안내·활동·선택지를 위아래로 배치" }
  });

  // 장애명은 지원의 출발점이며, 개별 학생의 수행 수준을 대신하지 않는다.
  const DISABILITY_SUPPORT = Object.freeze({
    "지적장애": "한 번에 한 가지 행동을 짧은 문장과 구체적 그림으로 안내하고, 같은 조작과 피드백을 일관되게 반복하세요.",
    "자폐성장애": "배치와 활동 순서를 예측 가능하게 유지하고 전환을 미리 표시하세요. 불필요한 점멸·자동 재생·장식 애니메이션을 줄이세요.",
    "발달지체": "그림·시범 뒤 바로 조작하게 하고 필요한 단서를 대상 가까이 제시하세요. 단계 길이와 도움 수준은 입력한 수행 수준에 맞추세요.",
    "지체장애": "정밀한 드래그·빠른 연속 입력·시간 제한에 의존하지 말고, 넓은 선택 영역과 여유 있는 조작 시간을 제공하세요.",
    "시각장애": "그림·글자를 크게 표시하고 배경과 명확한 대비를 주세요. 그림의 의미와 선택 결과를 짧은 음성으로도 안내하고, 색상만으로 구분하지 마세요.",
    "청각장애": "음성 안내와 정오답 소리에 대응하는 글·그림·시각 피드백을 함께 제공하여 소리 없이도 활동을 완료할 수 있게 하세요.",
    "정서·행동장애": "진행과 완료를 예측 가능하게 표시하고 차분한 피드백과 재시도를 제공하세요. 위협적 효과·벌점·속도 경쟁을 피하세요.",
    "의사소통장애": "말하기·문자 입력을 필수 응답으로 요구하지 말고 그림·상징 선택으로 의사를 표현할 수 있게 하세요. 선택한 의미를 시각적으로 확인해 주세요.",
    "학습장애": "안내를 짧게 나누고 핵심어와 예시를 가까이 제시하세요. 읽기 부담이 학습 목표가 아니라면 듣기 지원을 제공하세요.",
    "중복장애": "명시된 감각·운동·의사소통 지원을 함께 반영하고 대체 입력·출력을 제공하세요. 중복된 장애의 세부 유형이 없으면 임의로 가정하지 마세요."
  });

  function getDisabilitySupport(type) {
    if (!type || type === "장애 유형 미지정") return "";
    return Object.hasOwn(DISABILITY_SUPPORT, type) ? DISABILITY_SUPPORT[type]
      : "직접 입력한 특성에 필요한 감각·조작·의사표현 지원을 반영하고, 적히지 않은 특성은 추정하지 마세요.";
  }

  function normalizeEnvironment(environment = {}) {
    const devices = environment.devices === undefined ? ["board"] : environment.devices;
    const orientations = environment.orientations === undefined ? ["landscape"] : environment.orientations;
    return {
      devices: [...new Set(devices)].filter(key => Object.hasOwn(DEVICE_PROFILES, key)),
      orientations: [...new Set(orientations)].filter(key => Object.hasOwn(ORIENTATION_PROFILES, key))
    };
  }

  function findConstraintConflict(text, format, environment) {
    const { orientations } = normalizeEnvironment(environment);
    const clauses = String(text || "").replace(/\.(svg|png|html|zip|css|js)\b/gi, "$1").split(/[,.!?;\n]+/);
    const negative = /(?:사용|제작|생성|구현|대체|포함|내장|저장|지원|최적화|압축|표시|출력|불러오|로드|연결)(?:하)?지\s*(?:말|마(?:세요|시고|십시오|라)?|않)|(?:금지|제외|쓰지\s*(?:말|마)|사용\s*안|안\s*쓰)|(?:SVG|벡터|Canvas|캔버스|이모지|CSS|Base64|data:image|ZIP)\s*(?:파일|이미지|그림)?\s*(?:는|은|를|을|가|이)?\s*(?:없이|없는|말고|대신|아니(?:라|고))/i;
    const action = /사용|제작|생성|구현|그려|그리|대체|포함|내장|저장|넣|지원|최적화|압축|만들|만드|써\s*주|쓰고|표시|보여|출력|불러(?:오|와|올)|로드|참조|연결|해\s*주|구성|배치|표현|분리|묶/i;
    for (const raw of clauses) {
      const clause = raw.trim();
      if (!clause) continue;
      const learningArt = /학습용|일러스트|삽화|장면|과일|사진|학습\s*(?:그림|이미지|대상)|(?:사과|동물|사물|캐릭터|배경|카드)\s*그림/i.test(clause);
      const uiOnly = /버튼|테두리|아이콘|진행\s*표시|도장|스탬프|배지|별표|별\s*(?:모양|아이콘|스티커|도장|보상|점수)|⭐|보상|Gemini\s*Canvas|따라\s*쓰기|따라\s*그리기|그리기\s*(?:영역|활동|입력)/i.test(clause) && !learningArt;
      // PNG 거부·제외·대체는 부정형이므로 일반 부정 필터보다 먼저 확인한다.
      if (format === "chatgpt_zip" && !uiOnly && (
        /PNG.{0,20}(?:없이|금지|제외|말고|대신|아니(?:라|고))/i.test(clause) ||
        /PNG\s*(?:파일|이미지|그림)?\s*(?:은|는|을|를|도)?\s*(?:사용|생성|제작|쓰|넣)(?:하)?지\s*(?:말|마|않)|PNG.{0,10}(?:안\s*쓰|사용\s*안)/i.test(clause)
      )) {
        return "고화질 이미지 포함 패키지에는 실제 PNG 학습 그림이 필요합니다. PNG를 제외하거나 사용하지 말라는 요청을 수정해 주세요.";
      }
      if (negative.test(clause)) continue;
      if (format === "chatgpt_zip" && !uiOnly && action.test(clause) && /SVG|벡터|Canvas|캔버스|이모지|CSS\s*(?:그림|도형)|Base64|data:image/i.test(clause)) {
        return "고화질 이미지 포함 패키지의 학습 그림은 AI 생성 실제 PNG를 사용합니다. SVG·Canvas/CSS 그림·이모지·내장 이미지로 제작하라는 요청을 수정하거나 출력 방식을 '단일 통합 실행 파일'로 변경해 주세요.";
      }
      if (format === "chatgpt_zip" && action.test(clause) && /단일\s*(?:HTML|통합\s*실행)\s*파일|HTML\s*(?:파일\s*)?(?:한\s*개|1개)로/i.test(clause)) {
        return "고화질 이미지 포함 패키지는 코드와 images/ 폴더를 분리해 제작합니다. HTML 한 개로 제작하려면 출력 방식을 '단일 통합 실행 파일'로 변경해 주세요.";
      }
      if (format === "chatgpt_zip" && action.test(clause) && /ZIP|압축\s*파일|learning-appzip/i.test(clause)) {
        return "고화질 이미지 포함 패키지는 ZIP 압축 없이 learning-app/ 폴더 형태로 직접 제작합니다. ZIP 압축 요청을 삭제해 주세요.";
      }
      if (format === "single_executable" && action.test(clause) && /ZIP|learning-app|images\s*(?:\/|폴더)|(?:CSS|JS|스크립트|스타일).{0,15}(?:분리|별도\s*파일)|(?:이미지|그림|PNG|SVG).{0,20}(?:별도\s*파일|외부\s*파일)|(?:별도\s*파일|외부\s*파일).{0,20}(?:이미지|그림|PNG|SVG)|외부\s*(?:이미지|그림)\s*(?:파일|URL|링크|주소)/i.test(clause)) {
        return "단일 통합 실행 파일은 HTML 한 개에 모든 코드와 자산을 포함합니다. ZIP 압축·별도 파일/폴더·외부 이미지 요청을 수정하거나, 이미지 폴더 구성이 필요하면 출력 방식을 '고화질 이미지 포함 패키지'로 변경해 주세요.";
      }
      if (action.test(clause) && !/(?:그림|이미지|일러스트).{0,10}(?:비율|크기|해상도)/.test(clause)) {
        if (!orientations.includes("portrait") && /세로\s*(?:화면|모드|전용)|portrait|9\s*:\s*16/i.test(clause)) return "세로 화면을 제작하려면 화면 비율에서 9:16(세로)도 선택해 주세요.";
        if (!orientations.includes("landscape") && /가로\s*(?:화면|모드|전용)|landscape|16\s*:\s*9/i.test(clause)) return "가로 화면을 제작하려면 화면 비율에서 16:9(가로)도 선택해 주세요.";
        if (orientations.length < 2 && /화면\s*회전\s*(?:기능|감지)|가로\s*[/·와및]\s*세로\s*(?:전환|대응)/i.test(clause)) return "양방향 화면에 대응하려면 가로·세로 비율을 모두 선택해 주세요.";
      }
    }
    return "";
  }

  const ASSET_KIND_PROFILES = Object.freeze({
    illustration: {
      label: "학습 삽화·사물",
      header: "다음 대상만 담은 고품질 교육용 독립 PNG 한 장을 생성하세요.",
      rule: "대상이 잘리지 않는 단독 구도와 충분한 여백, 객체는 가능하면 투명 배경. 글자·숫자·버튼·카드 틀·콜라주·앱 화면은 넣지 마세요. 다른 그림을 함께 만들지 마세요."
    },
    photo: {
      label: "실사 사진",
      header: "다음 대상만 담은 선명한 교육용 실사 사진 PNG 한 장을 생성하세요.",
      rule: "피사체가 잘리지 않는 단독 구도와 깔끔한 단순 배경, 자연스러운 조명. 글자·숫자·워터마크·버튼·카드 틀·콜라주·앱 화면은 넣지 마세요. 다른 사진이나 장면을 함께 만들지 마세요."
    },
    ui_button: {
      label: "UI 버튼·아이콘",
      header: "교육용 웹앱의 버튼·아이콘으로 바로 사용할 고품질 독립 PNG 한 장을 생성하세요.",
      rule: "터치 영역에 맞추기 쉬운 깔끔한 단독 그래픽, 투명 배경과 충분한 여백, 뚜렷한 명도 대비. 앱 전체 화면·카드 목록·콜라주·불필요한 배경 장식은 넣지 마세요. 다른 이미지를 함께 만들지 마세요."
    }
  });

  const REVISION_ISSUES = Object.freeze({
    app_blank: {
      label: "화면이 하얗게 나오거나 버튼이 전혀 작동하지 않음",
      instruction: "브라우저 콘솔 오류와 로컬 file:// 실행 차단 원인을 점검하고, <script type=\"module\">·import/export·로컬 fetch()/XHR·외부 CDN 의존성을 제거해 일반 <script defer>와 순수 바닐라 JS로 즉시 실행되게 수정하세요."
    },
    image_broken: {
      label: "그림이 안 보이거나 잘림·찌그러짐",
      instruction: "모든 <img> 경로·파일명 대소문자 또는 인라인 SVG(viewBox)·Canvas 크기를 확인하고, 이미지 영역에 적절한 비율과 object-fit:contain을 적용해 사물이나 손 모양이 잘리거나 찌그러지지 않게 수정하세요."
    },
    meaning_mismatch: {
      label: "그림·글자·음성·정답 불일치 또는 영어 문구 노출",
      instruction: "각 문항의 그림·글자·음성(TTS)·정답이 정확히 일치하도록 데이터를 점검하고, 학생 화면의 모든 버튼·안내 문구에서 영어와 브라우저 alert/confirm 팝업을 제거해 쉬운 한국어로 통일하세요."
    },
    touch_small: {
      label: "버튼·선택지가 너무 작거나 간격이 좁음",
      instruction: "주요 터치·클릭 영역을 모바일 48px 이상(전자칠판·태블릿은 60px 이상, 최소 44px 보장)으로 키우고 버튼 간 여백(12px 이상)을 넓혀 오터치를 방지하세요."
    },
    content_too_small: {
      label: "글자·그림 크기가 전반적으로 작아 잘 안 보임",
      instruction: "핵심 문제 글자와 학습 그림 영역을 화면 비율에 맞게 더 크게 확대하고, 배경과 글자·그림의 명도 대비를 또렷하게 높이세요."
    },
    tts_issue: {
      label: "음성(TTS)이 안 나오거나 기계음·속도가 부자연스러움",
      instruction: "한국어(ko-KR) Web Speech API를 try/catch로 감싸 사용자 첫 터치 이후 안정적으로 재생하고, voiceschanged와 getVoices()로 브라우저별 가장 자연스러운 무료 한국어 음성(Edge: Microsoft SunHi Online (Natural) 우선 > InJoon/Hyunsu Natural, Chrome: Google 한국의, 기타: Yuna/Sora 및 오프라인·오류 시 로컬 ko-KR 폴백; 기계음 Heami 우선 선택 금지)을 자동 선택하세요. 새 발화 전 이전 음성을 취소하고 속도(rate 0.85~0.95)와 '다시 듣기' 버튼을 유지하세요."
    },
    offline_audio_broken: {
      label: "오프라인에서 화면이 깨지거나 효과음이 안 남",
      instruction: "Tailwind·웹폰트·아이콘·외부 음원 등 모든 외부 CDN·원격 URL을 제거해 순수 HTML/CSS/바닐라 JS로 재구성하고, 효과음은 Web Audio API(AudioContext)로 코드 합성해 첫 터치 시 활성화하세요."
    },
    error_feedback_harsh: {
      label: "오답 표시가 자극적이거나 힌트 없이 진행이 막힘",
      instruction: "오답 시 자극적인 경고음이나 과도한 빨간 X 대신 부드러운 안내로 다시 시도하게 하고, 오답이 반복되면 오답 선택지를 흐리게 줄이거나 힌트를 강화해 성공 경험을 보장하세요."
    },
    difficulty_high: {
      label: "화면 정보가 너무 많거나 난이도가 높음",
      instruction: "불필요한 장식과 부가 텍스트를 줄여 한 화면의 핵심 요소만 남기고, 단계당 정보량을 최소화하세요."
    },
    progression_stuck: {
      label: "다음 단계 전환·완료·초기화가 꼬임",
      instruction: "각 단계의 완료 조건 판정과 다음 단계 이동, 마지막 완료 화면, 연타 입력 잠금, 다시 시작 시 타이머·TTS·점수·배치·캔버스 전체 초기화 로직을 점검하여 진행이 막히지 않게 수정하세요."
    },
    layout_overflow: {
      label: "화면 겹침·잘림·불필요한 스크롤 발생",
      instruction: "선택한 기기와 화면 비율의 100dvh(100vh 폴백) 한 화면 안에 모든 요소가 안정적으로 들어가도록 flex/grid 배치를 조정하고, 겹침·화면 밖 이탈·불필요한 스크롤을 제거하세요."
    },
    interaction_dual: {
      label: "끌어다 놓기와 터치 선택이 서로 꼬임",
      instruction: "HTML5 draggable 대신 Pointer Events와 touch-action:none을 사용해 같은 화면에서 드래그&드롭과 대상 터치→목표 터치가 모두 동일하게 동작하게 하고, 드래그 직후 클릭 이벤트 중복 집계를 방지하세요."
    },
    drawing_offset: {
      label: "따라 쓰기 선 위치 밀림·화면 같이 스크롤됨",
      instruction: "그리기 캔버스가 화면에 표시될 때와 리사이즈 시 실제 표시 크기와 DPI(devicePixelRatio) 좌표를 재동기화하고, 그리기 영역에 touch-action:none을 적용해 손가락·펜 입력 중 화면이 따라 스크롤되지 않게 수정하세요."
    }
  });

  function detectAssetKind(description, fallbackKind = "illustration") {
    const raw = String(description || "").trim();
    const match = raw.match(/^\[(삽화|사진|버튼|아이콘|UI)\]\s*(.+)$/i);
    if (match) {
      const tag = match[1].toLowerCase();
      const cleaned = match[2].trim();
      if (tag === "사진") return { kind: "photo", description: cleaned };
      if (tag === "버튼" || tag === "아이콘" || tag === "ui") return { kind: "ui_button", description: cleaned };
      return { kind: "illustration", description: cleaned };
    }
    const kind = Object.hasOwn(ASSET_KIND_PROFILES, fallbackKind) ? fallbackKind : "illustration";
    return { kind, description: raw };
  }

  function parseAssetList(text) {
    const descriptions = [...new Set(String(text || "").split(/\r?\n/).map(line => line.trim()).filter(Boolean))];
    return descriptions.map((description, index) => ({ fileName: `asset-${String(index + 1).padStart(2, "0")}.png`, description }));
  }

  function buildAssetPrompt(asset, options = {}) {
    if (!asset?.description) return "";
    const parsed = detectAssetKind(asset.description, options.kind || "illustration");
    if (!parsed.description) return "";
    const profile = ASSET_KIND_PROFILES[parsed.kind] || ASSET_KIND_PROFILES.illustration;
    const style = String(options.style || "").trim();
    const isNonPhotoStyle = /일러스트|동화|애니메이션|카툰|만화|수채화|클레이|3D/i.test(style);
    const styleLine = style
      ? (parsed.kind === "photo" && isNonPhotoStyle
        ? `\n참고 분위기: ${style} (실사 사진의 사실적 질감을 우선하되, 세트의 밝기·색감 분위기만 자연스럽게 조화시키세요.)`
        : `\n공통 화풍: ${style} (세트의 다른 이미지와 동일한 화풍·색감·조명을 일관되게 유지하세요.)`)
      : "";
    return `${profile.header}\n대상: ${parsed.description}${styleLine}\n${profile.rule}`;
  }

  function buildRevisionPrompt(input = {}) {
    const issueKeys = [...new Set(input.issues || [])].filter(key => Object.hasOwn(REVISION_ISSUES, key));
    const customNote = String(input.customNote || "").trim();
    if (!issueKeys.length && !customNote) return "";
    const zip = input.outputFormat === "chatgpt_zip";
    const env = input.environment ? normalizeEnvironment(input.environment) : null;
    const envLine = env && env.devices.length && env.orientations.length
      ? `\n\n# 대상 환경\n- 기기: ${env.devices.map(k => DEVICE_PROFILES[k].label).join(", ")} / 화면 비율: ${env.orientations.map(k => ORIENTATION_PROFILES[k].label).join(", ")}`
      : "";
    const lines = issueKeys.map((key, idx) => {
      let instruction = REVISION_ISSUES[key].instruction;
      if (key === "image_broken") {
        instruction = zip
          ? "모든 ./images/ 상대경로와 실제 PNG 파일명(대소문자 포함)·object-fit:contain을 확인해 엑박·잘림을 수정하세요. PNG를 SVG·이모지·Canvas로 대체하지 말고, 그림 교체가 필요할 때만 해당 객체 PNG만 새로 생성해 images/에 교체하세요."
          : "단순 이모지나 깨진 <img> 경로 대신 viewBox와 preserveAspectRatio=\"xMidYMid meet\"를 갖춘 선명한 인라인 SVG(복수 카드 시 defs/clipPath ID 중복 금지)로 개선하고 object-fit:contain·비율 보존을 적용해 잘림·찌그러짐을 수정하세요.";
      }
      return `${idx + 1}. [${REVISION_ISSUES[key].label}] ${instruction}`;
    });
    if (customNote) lines.push(`${lines.length + 1}. [교사 추가 요청] ${customNote}`);
    const delivery = zip
      ? "기존 learning-app/ 폴더 구조, ./images/ PNG 연결, 로컬 file:// 바로 실행(type=\"module\"·fetch()·외부 CDN 금지) 원칙을 유지한 채 폴더 내 해당 파일만 직접 수정하세요. 수정 후 파일 연결과 스크립트 오류를 다시 확인하세요."
      : "단일 HTML 파일(index.html) 구조를 유지하고, 어떤 부분도 '// 생략'·'기존과 동일' 등으로 줄이지 말고 <!DOCTYPE html>부터 </html>까지 즉시 실행 가능한 수정본 전체 코드를 출력하세요.";
    return `방금 제작한 교육용 웹앱을 실제 실행해 본 결과 아래 수정이 필요합니다. 기존에 잘 동작하던 학습 흐름과 디자인은 유지하고, 지적한 문제만 정확히 수정해 주세요.${envLine}\n\n# 수정할 문제\n${lines.join("\n")}\n\n# 전달 방식\n${delivery} 수정한 부분과 확인 결과를 짧게 알려주세요.`;
  }

  function buildPrompt(input) {
    const zip = input.outputFormat === "chatgpt_zip";
    const providedImages = zip && input.imageMode === "provided";
    const providedAssets = providedImages ? (input.providedAssets || []) : [];
    const support = getDisabilitySupport(input.disabilityType || input.disability);
    const learnerSupport = support ? `\n- 학습자 지원: ${support} 장애명만으로 능력·난이도를 단정하지 말고 교사가 입력한 인지·언어 수준과 개별 요구를 우선하세요.` : "";
    const environment = normalizeEnvironment(input.environment);
    const materials = input.materialTypes || [];
    const hasGrading = materials.some(type => [
      "화면 끌어다 놓기 짝짓기", "그림 조각 퍼즐", "기준에 따라 분류하기", "시간/논리적 순서 맞추기",
      "같은 그림·다른 그림 변별하기", "화면 속 목표 사물 찾기", "생활 상황 선택 체험",
      "음성 듣고 알맞은 그림 고르기", "O/X 선택 퀴즈", "객관식 퀴즈"
    ].includes(type));
    const hasMovement = materials.some(type => ["화면 끌어다 놓기 짝짓기", "그림 조각 퍼즐", "기준에 따라 분류하기", "시간/논리적 순서 맞추기", "가상 교구"].includes(type));
    const hasExploration = materials.some(type => ["화면 따라 쓰기/그리기", "가상 교구"].includes(type));
    const hasAac = materials.includes("AAC 그림 상징 의사표현 보드");
    const hasStory = materials.includes("그림 이야기/행동 시범 보기");
    const hasTtsCore = materials.some(type => [
      "음성지원 낱말카드", "그림 이야기/행동 시범 보기", "AAC 그림 상징 의사표현 보드",
      "음성 듣고 알맞은 그림 고르기", "생활 상황 선택 체험", "단순 터치/클릭 반응형 놀이"
    ].includes(type))
      || /시각|저시력|맹|학습/.test(input.disabilityType || input.disability || "")
      || /음성|TTS|읽어|소리|듣기|무발화|비구어|청각\s*안내|나레이션|내레이션|발음/i.test(`${input.language || ""} ${input.cognitive || ""} ${input.objective || ""} ${input.stepsLines || ""} ${input.detailedReq || ""}`);
    const deviceText = environment.devices.map(key => `${DEVICE_PROFILES[key].label}: ${DEVICE_PROFILES[key].note}`).join("; ");
    const ratioText = environment.orientations.map(key => `${ORIENTATION_PROFILES[key].label}: ${ORIENTATION_PROFILES[key].note}`).join("; ");
    const layout = environment.devices.length * environment.orientations.length > 1
      ? "하나의 반응형 웹앱에서 선택한 모든 기기 × 화면 비율 조합을 지원하세요."
      : "선택한 기기·비율에 맞게 구성하세요.";
    const direction = environment.orientations.length > 1 ? " 뷰포트 방향에 따라 CSS 미디어쿼리로 가로·세로 배치를 전환하게 하세요(별도 전환 버튼 불필요)." : "";
    const reference = input.referenceMode === "attached"
      ? `참고 화면: ${input.referenceDescription}. 첨부되었거나 작업 폴더에 있는 시안의 배치·색상·화풍을 선택 환경에 맞춰 반영하세요. 시안이 없으면 알리세요.`
      : "참고 화면 없음.";
    const workStart = zip
      ? (providedImages
        ? "[제작 순서] 첨부된 PNG를 사용하는 웹앱 코드를 작업 폴더(learning-app/)에 제작하세요. 이미지 생성 도구를 호출하지 마세요. 파일 작성이 불가능하면 제한을 알리세요."
        : "[제작 순서] 파일 작성이 불가능하면 이미지 생성 전에 제한을 알리세요. 가능하면 먼저 learning-app/(index.html, style.css, app.js, images/) 코드를 작성하세요. 이미지 도구가 있으면 객체 PNG를 learning-app/images/에 영문 소문자 파일명으로 저장·연결한 뒤 검증하세요(이미지만 생성하고 답변을 끝내지 마세요). 도구가 없으면 가짜 그림 대신 실행 가능한 코드·빈 images/·onerror 안내 카드의 '이미지 제작 대기 초안'으로 전달하고 파일명별 이미지 프롬프트를 제공하세요.")
      : "[출력 계약] React/JSX·빌드 도구·외부 CDN·생략 주석(// 생략 등) 없이 바로 열리는 순수 <!DOCTYPE html> 단일 파일(index.html) 전체 코드만 작성하세요.";
    const hasButtonAsset = providedImages && (
      input.assetKind === "ui_button" ||
      providedAssets.some(asset => detectAssetKind(asset.description, input.assetKind || "illustration").kind === "ui_button")
    );
    const imagePolicy = zip
      ? (providedImages
        ? `[첨부 그림 사용] 아래 목록과 첨부 파일을 대조하여 해당 PNG 원본을 images/에 넣으세요. 실제로 첨부되지 않은 파일은 누락된 이름을 알리고 완성본으로 표시하지 마세요. 학습 그림을 새로 생성·그리거나 통합 화면에서 잘라 대체하지 마세요. ${hasButtonAsset ? "같은 PNG를 여러 독립 요소에 재사용하며, 일반 UI는 HTML/CSS로 구현하고 목록의 [버튼]/[아이콘] PNG는 해당 UI 요소에 직접 연결하세요." : "같은 PNG를 여러 독립 요소에 재사용하며 UI는 HTML/CSS로 구현하세요."}`
        : "[패키지 핵심] 학습 그림은 실제 이미지 생성 도구의 고품질 독립 PNG 원본을 사용하세요(실사 요청 시 실사 사진, 그 외 2D 일러스트). SVG·이모지·Canvas/CSS·Python/Pillow로 그리거나 래스터화한 PNG·외부 URL로 대체하지 마세요. UI와 그리기 입력용 Canvas는 코드로 구현 가능합니다. 사용 도구·파일 매핑은 주석에 적되 PC 절대경로는 적지 마세요.")
      : "";
    const output = zip
      ? "패키지 폴더: 작업 폴더에 learning-app/(index.html, style.css, app.js, images/)만 순수 HTML·CSS·바닐라 JS로 구성하세요. 빌드 도구·로컬 서버·ZIP 압축 파일·별도 설명 문서는 만들지 마세요. file:// 더블클릭 실행을 위해 일반 <script src=\"./app.js\" defer>만 쓰고 <script type=\"module\">·import/export·로컬 fetch()/XHR·canvas.toDataURL()은 금지하세요. PNG는 영문 소문자 파일명의 ./images/ img 상대경로로 연결하세요."
      : "단일 HTML: 모든 HTML·CSS·JS와 시각 자산을 index.html 한 개에 포함하세요. 외부 이미지 경로(<img src>)나 별도 파일은 만들지 말고, 학습 그림은 viewBox와 preserveAspectRatio=\"xMidYMid meet\"를 갖춘 선명한 인라인 SVG(복수 요소 시 defs/clipPath ID 중복 금지) 또는 Canvas/CSS·내장 이미지로 구현하세요. 단순 이모지만으로 학습 사물·장면을 대체하지 마세요.";
    const imageRequest = zip && !providedImages
      ? '[이미지 도구 요청]\n호출마다 앱 전체 지침 대신 객체 설명만 전달하세요: "{객체 하나 또는 행동 장면 하나}의 {교육용 2D 일러스트 또는 실사 사진} 한 장. {필수 시각 단서}. 단독 구도, 투명/단순 배경. 통합 화면 시안·글자·버튼·카드 틀·콜라주 없이 독립 PNG 한 장." 예: "빨간 사과 한 개, 초록 잎 한 장, 중앙 단독 구도, 투명 배경, 교육용 2D 일러스트 PNG." 기기·화면 비율·단계 배치는 HTML/CSS에만 적용하고 같은 그림은 1장만 생성해 재사용하세요(사과 5개는 사과 PNG 한 장을 5개 요소에 배치). 오류 시 해당 객체만 새 요청을 보내 1회 수정하며 통합 화면을 편집·크롭해 재사용하지 마세요.'
      : "";
    const assetStyleNotes = [];
    if (providedImages && String(input.assetStyle || "").trim()) {
      assetStyleNotes.push(`- 첨부 그림 화풍 기준: ${String(input.assetStyle).trim()} (UI 색상·배경·테두리도 이 화풍과 조화롭게 맞추세요.)`);
    }
    if (hasButtonAsset) {
      assetStyleNotes.push("- [버튼]/[아이콘] 항목은 학습 카드가 아닌 해당 UI 버튼·아이콘 영역에 직접 연결하세요.");
    }
    const assetHeaderNote = assetStyleNotes.length ? `\n${assetStyleNotes.join("\n")}` : "";
    const assetList = providedImages
      ? `\n[첨부할 PNG 목록]${assetHeaderNote}\n${providedAssets.map(asset => `- images/${asset.fileName}: ${asset.description}`).join("\n") || "그림 목록이 없습니다. 필요한 PNG와 설명을 먼저 요청하세요."}`
      : "";
    const topBlock = [
      "학생이 사용할 간단한 교육용 웹앱을 실제로 완성하세요.",
      workStart,
      imagePolicy,
      imageRequest
    ].filter(Boolean).join("\n");
    const implLines = [
      "- 학생 화면의 모든 제목·버튼·상태·피드백은 쉬운 한국어만 사용하세요(영어 버튼·브라우저 alert/confirm 팝업 금지).",
      `- 100dvh(100vh 폴백) 내 flex/grid로 겹침·잘림·불필요한 스크롤 없이 한 화면에 맞추고, ${zip ? "그림은 object-fit:contain으로 비율을 보존하세요" : "인라인 SVG는 viewBox로, 이미지는 object-fit:contain으로 비율을 보존하세요"}. 큰 글자·뚜렷한 대비와 넉넉한 터치 영역(모바일 48px+, 태블릿·전자칠판 60px+·간격 12px+)을 확보하세요.`,
      hasMovement ? "- 이동·배치 활동은 HTML5 draggable 대신 Pointer Events와 touch-action:none으로 구현해 터치 드래그 시 화면 스크롤을 막으세요. 같은 화면에서 드래그&드롭과 터치&터치를 동시에 지원하고 모드 전환 버튼은 만들지 마세요. 손가락·펜·마우스로 끌어 놓기 또는 대상 터치→목표 터치가 같은 결과를 내게 하세요. 선택 강조·취소를 제공하고 드래그 직후 터치가 중복 처리되지 않게 하세요." : "",
      hasGrading ? "- 정답이 있는 활동에만 정오답·힌트·재시도와 완료 전 진행 차단을 적용하세요. 자극적 경고음·벌점 없이 부드럽게 재시도를 안내하고, 2회 이상 오답 시 오답 선택지를 줄이거나 힌트를 강화하며 정답 전환 중 연타로 중복 집계·단계 건너뛰기가 생기지 않게 입력을 잠그세요." : "",
      hasExploration ? "- 그리기·자유탐색은 교사가 정답 기준을 지정하지 않았다면 완료 버튼으로 진행하세요." : "",
      hasStory ? "- 그림 이야기·행동 시범은 오류 없이 이전·다음으로 차례대로 보고 들은 뒤 다음 단계로 넘어가게 하세요." : "",
      hasAac ? "- AAC 의사표현 보드는 별도 정오답·완료 차단 없이 상시 선택·한국어 음성 재생·초기화가 가능하게 구성하세요." : "",
      hasTtsCore ? "- 한국어(ko-KR) 음성(TTS)은 새 발화 전 이전 음성을 취소하고 speechSynthesis를 try/catch로 감싸 lang='ko-KR'·rate 0.85~0.95로 재생하세요. voiceschanged와 getVoices()로 브라우저 무료 내장 한국어 음성 중 가장 자연스러운 엔진을 우선 선택하세요(1순위 Edge: Microsoft SunHi Online (Natural) > InJoon/Hyunsu Online (Natural), 2순위 Chrome: Google 한국의, 3순위 Yuna/Sora 등 기타 ko-KR, 오프라인·오류 시 로컬 ko-KR 폴백; 기계음 Heami 우선 선택 금지). 자동재생 제한 시 첫 터치로 활성화하고 상시 '다시 듣기' 버튼을 두세요." : "",
      "- 상단 진행 표시·완료 화면·'다시 시작'을 두고 단계 이동·초기화 시 타이머·TTS·점수·배치·캔버스를 완전 초기화하세요. 전체화면(사용자 클릭) 및 화면 변경 시 진행을 유지하세요.",
      "- 개인정보 입력·외부 전송과 Tailwind·웹폰트·아이콘·외부 음원 등 모든 외부 CDN·원격 URL을 금지해 오프라인·file://에서 완전 동작하게 하세요. 효과음은 Web Audio API로 합성하고 첫 터치 시 활성화하세요."
    ].filter(Boolean).join("\n");
    const verifyAndDeliver = zip
      ? "완성 후 ① type=\"module\"·fetch()·외부 URL 미포함, ② ./images/ 상대경로와 PNG 파일명(대소문자) 일치, ③ 핵심 조작과 배치를 한 번 확인하고 오류 부분만 수정·재확인하세요. 별도 보고서는 만들지 마세요. learning-app/ 경로와 index.html 실행법, 미확인 사항만 짧게 알리고 없는 링크나 미수행 검사를 쓰지 마세요."
      : "출력 전 ① 그림·글자·음성·정답 일치, ② 외부 CDN·영어 UI·코드 생략 미포함, ③ 핵심 조작과 배치를 한 번 확인하고 오류 부분만 수정·재확인하세요. 별도 보고서는 만들지 마세요. <!DOCTYPE html>부터 </html>까지 전체 코드와 저장·실행법(3줄 이내), 미확인 사항만 짧게 알리고 없는 링크를 쓰지 마세요.";

    return `${topBlock}

# 1. 수업 내용
- 학습자: ${input.disability} / 인지: ${input.cognitive} / 언어: ${input.language}${learnerSupport}
- 교육과정: ${input.standardText}
- 목표: ${input.objective}
- 추가 요구: ${input.detailedReq}
${input.stepsLines}- 입력한 단계·활동·수량 범위를 보존하고 선택한 자료 형태를 모두 구현하세요. 그림·낱말·음성·정답의 의미가 일치해야 합니다.

# 2. 사용 환경
- 기기: ${deviceText}
- 화면 비율: ${ratioText}
- ${layout}${direction}
${reference}

# 3. 결과물
${output}${assetList}

# 4. 구현
${implLines}

# 5. 확인·전달
${verifyAndDeliver}`;
  }

  const api = Object.freeze({
    buildPrompt, parseAssetList, buildAssetPrompt, detectAssetKind, buildRevisionPrompt,
    getDisabilitySupport, findConstraintConflict, normalizeEnvironment,
    DEVICE_PROFILES, ORIENTATION_PROFILES, ASSET_KIND_PROFILES, REVISION_ISSUES
  });
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PromptGuide = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
