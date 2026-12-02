import { useState, useMemo, useCallback } from 'react';

type Department = {
  id: number;
  category: string;
  dept: string;
  isEmergency: boolean;
  isConfusing: boolean;
  symptoms: string;
  diseases: string;
  checkPoints: string;
  distinction: string;
};

type QuizCourse = 'random10' | 'all35' | 'confusing';

// ==========================================
// 1. インラインSVGアイコンコンポーネント群
// ==========================================
const Icons = {
  Hospital: ({ className = "w-6 h-6" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 6v4" /><path d="M14 14h-4" /><path d="M14 18h-4" /><path d="M14 8h-4" />
      <path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" />
      <path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18" />
    </svg>
  ),
  PhoneCall: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      <path d="M14.05 2a9 9 0 0 1 8 7.94" /><path d="M14.05 6A5 5 0 0 1 18 10" />
    </svg>
  ),
  Stethoscope: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" /><circle cx="20" cy="10" r="2" />
    </svg>
  ),
  BookOpen: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  ),
  CheckCircle: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  XCircle: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  ),
  Search: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  RefreshCw: ({ className = "w-4 h-4" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  ),
  ShieldAlert: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  Award: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  Info: ({ className = "w-5 h-5" }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  )
};

// ==========================================
// 2. 全35診療科マスターデータ（部位別・トリアージ基準完備）
// ==========================================
const DEPARTMENTS_35: Department[] = [
  // 1. 全身・緊急
  {
    id: 1,
    category: "全身・緊急",
    dept: "救急科",
    isEmergency: true,
    isConfusing: false,
    symptoms: "突然の激しい痛み、意識がもうろうとしている、強いアレルギー反応（息苦しさ）、大量出血",
    diseases: "急性心筋梗塞、脳卒中、重症外傷、アナフィラキシーショック",
    checkPoints: "意識の有無・呼吸状態・発症時刻を確認。緊急性が高い場合は受付で引き留めず、即座に救急看護師へ転送するか119番要請を確認。",
    distinction: "「徐々に」ではなく「突然・今まさに激しい」命に関わる症状はすべて最優先で救急科へ。"
  },
  {
    id: 2,
    category: "全身・緊急",
    dept: "総合診療科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "熱があるが風邪かどうかわからない、どこを受診していいか全くわからない、全身がだるい",
    diseases: "原因不明の疾患、全身倦怠感、複数領域にまたがる症状",
    checkPoints: "症状が複数あり特定が困難な場合や、初診でどの科か迷う場合の最初の窓口として案内。",
    distinction: "特定の臓器・部位に絞れない初診患者様の総合窓口。"
  },
  {
    id: 3,
    category: "全身・緊急",
    dept: "感染症内科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "長引く高熱、海外渡航後の発熱、インフルエンザ・新型コロナの濃厚接触・疑い",
    diseases: "インフルエンザ、新型コロナウイルス感染症、輸入感染症、不明熱",
    checkPoints: "渡航歴、周囲の感染状況、発熱期間を確認。感染症疑いの場合は一般待合室を避ける発熱外来動線を案内。",
    distinction: "周囲への感染リスクがある場合や渡航後の特殊感染症は感染症内科へ。"
  },
  {
    id: 4,
    category: "全身・緊急",
    dept: "血液内科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "健康診断で貧血や白血球異常を指摘された、血が止まりにくい、身に覚えのないあざができやすい",
    diseases: "白血病、悪性リンパ腫、再生不良性貧血、血友病",
    checkPoints: "健診結果の数値や紹介状の有無を確認。現在進行形で大量出血している場合は救急科へ。",
    distinction: "単なる立ちくらみではなく、血液検査値の異常や止血異常は血液内科へ。"
  },
  {
    id: 5,
    category: "全身・緊急",
    dept: "糖尿病・内分泌内科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "急に体重が減った（または増えた）、異常にのどが渇く、多尿、だるい、異常に汗をかきやすい、首の腫れ",
    diseases: "糖尿病、バセドウ病、橋本病（甲状腺疾患）、副腎疾患",
    checkPoints: "糖尿病の既往歴があるか、健康診断での血糖値・HbA1c・甲状腺の異常指摘かを確認。",
    distinction: "ホルモンや代謝の異常。首の前側の腫れ＋動悸・発汗は甲状腺（内分泌）のサイン。"
  },
  {
    id: 6,
    category: "全身・緊急",
    dept: "アレルギー科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "花粉症の薬が欲しい、特定の食べ物を食べてから蕁麻疹・かゆみが出た、ハウスダストアレルギー",
    diseases: "花粉症、食物アレルギー、アレルギー性鼻炎、アトピー性素因",
    checkPoints: "食物や薬によるアレルギーで「息苦しさ・ゼーゼー音・血圧低下」がある場合は救急科へ転送。",
    distinction: "原因物質（アレルゲン）の特定や体質改善・薬物療法が目的の場合。"
  },

  // 2. 頭・顔・首
  {
    id: 7,
    category: "頭・顔・首",
    dept: "脳神経外科",
    isEmergency: true,
    isConfusing: true,
    symptoms: "バットで殴られたような突然の激しい頭痛、頭を強く打った、急に手足が動かなくなった、呂律が回らない",
    diseases: "くも膜下出血、脳出血、脳梗塞（超急性期）、慢性硬膜下血腫、脳腫瘍",
    checkPoints: "発症が「突然（何時何分から）」か確認。急激な発症や麻痺・言語障害は緊急エスカレーション対象。",
    distinction: "【脳神経内科との違い】外科的処置・救急対応が必要な「突然の激痛・麻痺・頭部外傷・脳卒中疑い」は脳神経外科。"
  },
  {
    id: 8,
    category: "頭・顔・首",
    dept: "脳神経内科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "手足がしびれる、手が震える、歩きにくい・つまずきやすい、物忘れが激しい、慢性的な片頭痛",
    diseases: "パーキンソン病、アルツハイマー型認知症、てんかん、筋萎縮性側索硬化症（ALS）、片頭痛",
    checkPoints: "しびれや震えが「いつから（慢性的か急激か）」を確認。急性の片側麻痺なら脳神経外科へ。",
    distinction: "【脳神経外科との違い】手術ではなく薬やリハビリで治療する「震え・歩行障害・認知症・慢性のしびれ」は脳神経内科。"
  },
  {
    id: 9,
    category: "頭・顔・首",
    dept: "眼科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "目が見えにくい、視界が欠ける、目の痛み・かゆみ・充血、ゴミや薬品が入った、黒い点が見える（飛蚊症）",
    diseases: "白内障、緑内障、結膜炎、網膜剥離、加齢黄斑変性",
    checkPoints: "「急に視野が欠けた・見えなくなった（網膜剥離等）」「薬品が入った」場合は緊急受診を案内。",
    distinction: "眼球および視覚に関するトラブル全般。"
  },
  {
    id: 10,
    category: "頭・顔・首",
    dept: "耳鼻咽喉科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "耳が痛い・聞こえにくい、耳鳴り・ぐるぐる回るめまい、鼻水が止まらない、のどが痛い・声が出ない",
    diseases: "中耳炎、メニエール病、突発性難聴、副鼻腔炎（蓄膿症）、扁桃炎",
    checkPoints: "めまいに加えて「激しい頭痛・呂律難・手足のしびれ」がある場合は脳の病気の可能性があるため脳神経外科へ。",
    distinction: "耳・鼻・のど（首から上の粘膜・感覚器）の症状。突発性難聴は早期受診が重要。"
  },
  {
    id: 11,
    category: "頭・顔・首",
    dept: "歯科口腔外科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "親知らずが腫れて痛い、口内炎が2週間以上治らない、顎がカクカク鳴る・口が開かない、口の中を切った",
    diseases: "智歯周囲炎（親知らず）、顎関節症、口腔がん、顎骨骨折、舌痛症",
    checkPoints: "一般の虫歯治療は行わず、親知らずの抜歯・口腔内の腫瘍や外傷が専門である旨を事前案内。",
    distinction: "歯そのものの虫歯治療ではなく、顎・舌・粘膜・親知らずの外科処置が対象。"
  },

  // 3. 胸・腹・内臓
  {
    id: 12,
    category: "胸・腹・内臓",
    dept: "呼吸器内科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "2週間以上長引く咳、黄色い痰が絡む、息切れ・息苦しい、いびきがひどい（日中の強い眠気）",
    diseases: "肺炎、気管支喘息、COPD（慢性閉塞性肺疾患）、睡眠時無呼吸症候群、間質性肺炎",
    checkPoints: "咳の持続期間、発熱や血痰の有無を確認。激しい呼吸困難がある場合は救急科へ。",
    distinction: "【呼吸器外科との違い】咳・喘息・肺炎など薬物治療が中心の肺・気管支の病気は呼吸器内科。"
  },
  {
    id: 13,
    category: "胸・腹・内臓",
    dept: "呼吸器外科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "健康診断で肺に影があると言われた、肺がんの手術について相談したい、突然胸が痛くなり息が吸えない（若い痩せ型男性など）",
    diseases: "肺がん、自然気胸、縦隔腫瘍、膿胸",
    checkPoints: "基本的には他院や内科からの紹介状・画像データを持参しての手術相談が中心であることを確認。",
    distinction: "【呼吸器内科との違い】肺がんの手術や気胸など、外科的治療が必要なケースは呼吸器外科。"
  },
  {
    id: 14,
    category: "胸・腹・内臓",
    dept: "循環器内科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "歩くと胸が締め付けられるように痛い、動悸がする、脈が飛ぶ、健康診断で高血圧や心電図異常を指摘された",
    diseases: "狭心症、不整脈、高血圧症、心不全、心筋症",
    checkPoints: "「今まさに冷や汗を伴う激しい胸痛がある」場合は心筋梗塞の疑いがあるため即座に救急科へ。",
    distinction: "【心臓血管外科との違い】高血圧・不整脈・狭心症の内科的治療やカテーテル検査は循環器内科。"
  },
  {
    id: 15,
    category: "胸・腹・内臓",
    dept: "心臓血管外科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "心臓の手術を勧められた、足の血管がボコボコ浮き出てだるい、大動脈瘤の経過観察・手術相談",
    diseases: "心臓弁膜症、下肢静脈瘤、大動脈瘤、狭心症（バイパス手術対象）",
    checkPoints: "手術目的や他院からの紹介状があるか確認。下肢静脈瘤の相談もこちらで対応。",
    distinction: "【循環器内科との違い】心臓や大血管の手術、および足の静脈瘤の治療は心臓血管外科。"
  },
  {
    id: 16,
    category: "胸・腹・内臓",
    dept: "乳腺外科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "胸（乳房）にしこりがある、乳頭から血や分泌物が出る、乳がん検診で要精密検査になった、授乳中の胸の腫れ・痛み",
    diseases: "乳がん、乳腺炎、線維腺腫、乳腺症",
    checkPoints: "しこりに気づいた時期、検診結果（マンモグラフィ・エコー）や紹介状の有無を確認。",
    distinction: "乳房・乳腺に関する症状や検診の再検査はすべて乳腺外科へ。"
  },
  {
    id: 17,
    category: "胸・腹・内臓",
    dept: "消化器内科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "胃が痛い、吐き気・嘔吐、下痢・便秘が続く、便に血が混じる（黒色便・鮮血便）、胸やけがする、胃カメラ希望",
    diseases: "胃潰瘍、急性胃腸炎、逆流性食道炎、大腸ポリープ、肝炎、膵炎",
    checkPoints: "初期の腹痛・胃痛はまず内科へ案内。吐血や激しい腹痛で動けない場合は救急科へ。",
    distinction: "【消化器外科との違い】胃痛・下痢・内視鏡検査（胃カメラ・大腸カメラ）など、まずは消化器内科。"
  },
  {
    id: 18,
    category: "胸・腹・内臓",
    dept: "消化器外科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "胃がん・大腸がんの手術の相談、盲腸（虫垂炎）と言われた、足の付け根が膨らむ（脱腸・そけいヘルニア）、胆石の手術",
    diseases: "消化器がん（食道・胃・大腸・肝胆膵）、急性虫垂炎、鼠径ヘルニア、胆石症",
    checkPoints: "内科で診断がついた後の手術目的、または鼠径ヘルニア（脱腸）の相談かを確認。",
    distinction: "【消化器内科との違い】がんの手術や「脱腸（鼠径ヘルニア）」、虫垂炎の手術は消化器外科。"
  },
  {
    id: 19,
    category: "胸・腹・内臓",
    dept: "腎臓内科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "顔や手足がひどくむくむ、尿が異常に泡立つ、健康診断で尿蛋白やクレアチニン異常を指摘された、痛みのない血尿",
    diseases: "慢性腎臓病（CKD）、腎不全、ネフローゼ症候群、糸球体腎炎",
    checkPoints: "健診での尿検査・血液検査の指摘があるか確認。排尿時の痛みがある場合は泌尿器科へ。",
    distinction: "【泌尿器科との違い】「むくみ・尿蛋白・腎機能数値の異常」など腎臓そのものの働きは腎臓内科。"
  },

  // 4. 骨・関節・皮膚
  {
    id: 20,
    category: "骨・関節・皮膚",
    dept: "整形外科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "転んで骨を折った、腰が痛い（ぎっくり腰）、膝や肩の関節が痛い、肩が上がらない、ねんざ、交通事故後の首の痛み",
    diseases: "骨折、腰椎椎間板ヘルニア、変形性膝関節症、五十肩、捻挫、骨粗鬆症",
    checkPoints: "「手足のしびれ」を伴う腰痛や首の痛みも整形外科で対応。骨が飛び出している等の重症は救急科へ。",
    distinction: "【形成外科との違い】骨・関節・筋肉・靭帯など「運動器（体を動かす仕組み）」のケガや痛みは整形外科。"
  },
  {
    id: 21,
    category: "骨・関節・皮膚",
    dept: "リウマチ科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "朝起きると手指の関節が30分以上こわばる、左右対称に複数の関節が腫れて痛い、原因不明の微熱と関節痛",
    diseases: "関節リウマチ、全身性エリテマトーデス（SLE）、シェーグレン症候群などの膠原病",
    checkPoints: "単一の関節のケガではなく、複数の関節の腫れ・朝のこわばりがあるかを確認。",
    distinction: "【整形外科との違い】ケガや加齢による単発の痛みではなく、免疫異常による「朝のこわばり・多発関節炎」はリウマチ科。"
  },
  {
    id: 22,
    category: "骨・関節・皮膚",
    dept: "形成外科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "広範囲・深いやけど、顔のケガ・切り傷（傷跡をきれいに治したい）、まぶたが下がって見えにくい（眼瞼下垂）、ほくろ・皮膚腫瘍の切除",
    diseases: "熱傷（やけど）、顔面骨折、ケロイド・傷跡修正、眼瞼下垂、皮膚良性腫瘍",
    checkPoints: "機能面だけでなく「見た目（形態・整容面）」の修復を伴う外科処置であることを案内。（※自由診療の美容整形とは異なる点に注意）",
    distinction: "【皮膚科・整形外科との違い】「顔のケガの縫合・やけど・傷跡・まぶたの垂れ下がり」など体表面の形態修復は形成外科。"
  },
  {
    id: 23,
    category: "骨・関節・皮膚",
    dept: "外科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "包丁で指を切った（縫合が必要そう）、皮膚の下にしこり・おでき（粉瘤）がある、軽い火傷、巻き爪の処置",
    diseases: "外傷（切り傷・裂傷）、粉瘤（アテローム）、ひょう疽、陥入爪",
    checkPoints: "臓器を特定しない一般的な外科処置や、体表のおできの切開・縫合処置に対応。",
    distinction: "【整形外科・形成外科との違い】骨の異常ではなく、顔面以外の一般的な切り傷や体表のおでき（粉瘤）は一般外科。"
  },
  {
    id: 24,
    category: "骨・関節・皮膚",
    dept: "皮膚科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "湿疹が出た、かゆい、じんましん、水虫、アトピー性皮膚炎、水ぶくれを伴うピリピリした発疹（帯状疱疹の初期）",
    diseases: "アトピー性皮膚炎、接触皮膚炎（かぶれ）、白癬（水虫）、帯状疱疹、蕁麻疹",
    checkPoints: "全身に広がる急速な発疹に加えて「息苦しさ」がある場合はアナフィラキシーの可能性があるため救急科へ。",
    distinction: "【形成外科・ペインクリニックとの違い】薬（塗り薬・飲み薬）で治す皮膚表面のトラブルは皮膚科。発疹消退後の激痛はペインクリニック。"
  },

  // 5. 女性・小児・泌尿器
  {
    id: 25,
    category: "女性・小児・泌尿器",
    dept: "産婦人科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "妊娠したかもしれない、生理痛がひどい、不正出血がある、更年期障害（ほてり・イライラ）、下腹部痛（妊娠の可能性あり）",
    diseases: "妊娠、子宮筋腫、子宮内膜症、卵巣嚢腫、更年期障害、異所性妊娠（子宮外妊娠）",
    checkPoints: "【重要】成人女性の腹痛で「妊娠の可能性がある・生理が遅れている」場合は、内科や外科ではなく真っ先に産婦人科へ案内。",
    distinction: "妊娠・出産および女性特有の臓器（子宮・卵巣）に関する症状全般。"
  },
  {
    id: 26,
    category: "女性・小児・泌尿器",
    dept: "小児科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "（15歳未満の）子どもが熱を出した、咳や鼻水が止まらない、嘔吐・下痢、ひきつけ（熱性けいれん）、予防接種",
    diseases: "小児感染症、気管支喘息、熱性けいれん、急性胃腸炎、川崎病",
    checkPoints: "基本的に「中学生まで（15歳未満）」の年齢は、風邪症状でも皮膚のブツブツでもまず小児科が最初の窓口。",
    distinction: "【小児外科との違い】中学生以下の子どもの内科的疾患・発熱・感染症はすべて小児科。"
  },
  {
    id: 27,
    category: "女性・小児・泌尿器",
    dept: "小児外科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "子どもの足の付け根が腫れる（脱腸・鼠径ヘルニア）、子どもが誤ってボタン電池や異物を飲み込んだ、おへそが飛び出ている",
    diseases: "小児鼠径ヘルニア、臍ヘルニア、停留精巣、異物誤飲、先天性消化管疾患",
    checkPoints: "15歳未満の子どもで「手術や外科的処置」が必要な疾患専門。ボタン電池誤飲などは緊急のため即座に看護師へ。",
    distinction: "【小児科との違い】子どもの病気のうち、脱腸や異物誤飲など手術・外科処置が必要な専門科。"
  },
  {
    id: 28,
    category: "女性・小児・泌尿器",
    dept: "泌尿器科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "おしっこが近い（頻尿）、排尿時にしみる・痛い、残尿感がある、尿が出にくい、背中〜脇腹の激痛を伴う血尿",
    diseases: "急性膀胱炎、尿路結石症、前立腺肥大症、前立腺がん、腎盂腎炎",
    checkPoints: "排尿に関するトラブル全般。男性だけでなく「女性の膀胱炎」も泌尿器科で診察することを丁寧に案内。",
    distinction: "【腎臓内科との違い】「排尿時の痛み・頻尿・尿が出ない・尿路結石」など尿の通り道のトラブルは泌尿器科。"
  },

  // 6. 心・専門外来
  {
    id: 29,
    category: "心・専門外来",
    dept: "心療内科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "ストレスで胃が痛い、通勤電車でお腹を下す、動悸や息苦しさがあるが内科・循環器科の検査で異常なしと言われた",
    diseases: "心身症、過敏性腸症候群（IBS）、自律神経失調症、機能性ディスペプシア",
    checkPoints: "ストレスや心理的要因が「体（身体症状）」に現れているケースが対象。初診は完全予約制であることが多いため予約枠を確認。",
    distinction: "【精神科との違い】心理的ストレスが原因で「胃痛・下痢・動悸などの体の症状」が出ている場合は心療内科。"
  },
  {
    id: 30,
    category: "心・専門外来",
    dept: "精神科",
    isEmergency: false,
    isConfusing: true,
    symptoms: "気分がひどく落ち込んで何もできない、何週間も眠れない、幻覚や幻聴がある、不安でパニックになる、死にたいと思う",
    diseases: "うつ病、双極性障害、統合失調症、パニック障害、不眠症",
    checkPoints: "「心・気分・思考そのもの」の症状が強い場合。希死念慮（死にたい気持ち）が強い場合は緊急性を確認し専門スタッフへ繋ぐ。",
    distinction: "【心療内科との違い】体の痛みよりも「気分の落ち込み・不眠・幻覚・強い不安」など心の症状そのものが主体の場合は精神科。"
  },
  {
    id: 31,
    category: "心・専門外来",
    dept: "ペインクリニック",
    isEmergency: false,
    isConfusing: true,
    symptoms: "帯状疱疹の発疹は治ったのにピリピリした激痛がずっと続く、薬が効かない慢性的な神経痛・腰痛",
    diseases: "帯状疱疹後神経痛、三叉神経痛、坐骨神経痛、慢性疼痛、複合性局所疼痛症候群",
    checkPoints: "神経ブロック注射や専門薬物療法を用いて「痛みそのもの」を緩和する専門科であることを説明。",
    distinction: "【皮膚科・整形外科との違い】発疹が治った後の「帯状疱疹後神経痛」や、原因治療後も残る頑固な痛みはペインクリニック。"
  },
  {
    id: 32,
    category: "心・専門外来",
    dept: "リハビリテーション科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "脳卒中や骨折の手術後に、歩行訓練や言語・嚥下（飲み込み）のリハビリを継続したい",
    diseases: "脳血管疾患後遺症、運動器疾患術後、廃用症候群",
    checkPoints: "原則として単独での飛び込み受診ではなく、他院からの紹介状（診療情報提供書）または院内他科からの依頼が必要。",
    distinction: "ケガや病気の診断ではなく、機能回復トレーニングを専門に行う科。"
  },
  {
    id: 33,
    category: "心・専門外来",
    dept: "緩和ケア内科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "がんの治療中で、体の痛みや吐き気、精神的なつらさを和らげるケアを受けたい",
    diseases: "悪性腫瘍（がん）に伴う身体的・精神的苦痛",
    checkPoints: "がんそのものを手術や抗がん剤で治す科ではなく、患者様とご家族の生活の質（QOL）を保つための専門科。主治医からの紹介状が必要。",
    distinction: "がんの積極的治療ではなく、痛みや苦痛の緩和を目的とする科。"
  },
  {
    id: 34,
    category: "心・専門外来",
    dept: "放射線科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "かかりつけ医から大きな病院でCT・MRI・PET検査を撮ってくるよう紹介された、がんの放射線治療を受けたい",
    diseases: "各種画像診断、悪性腫瘍の放射線治療",
    checkPoints: "患者様個人の希望だけで直接検査予約を取ることはできず、必ず医師（他院または院内各科）の検査オーダー・紹介状が必要。",
    distinction: "画像撮影（CT/MRI）や放射線治療を専門とする中央診療部門。"
  },
  {
    id: 35,
    category: "心・専門外来",
    dept: "麻酔科",
    isEmergency: false,
    isConfusing: false,
    symptoms: "来週予定されている手術前の麻酔について、麻酔科の先生から説明（術前診察）を受けたい",
    diseases: "手術に伴う全身麻酔・区域麻酔管理",
    checkPoints: "一般の外来電話受付で直接案内することは極めて稀。手術が決まった患者様の「術前外来」の予約確認などで案内。",
    distinction: "手術を受ける患者様の麻酔管理を行う専門科（慢性痛の相談はペインクリニックへ）。"
  }
];

// ==========================================
// 3. 電話受付オペレーションの鉄則（クイックガイド用データ）
// ==========================================
const OPERATION_RULES = [
  {
    title: "1. 絶対に診断・医学的助言をしない",
    badge: "最重重要ルール",
    badgeColor: "bg-red-100 text-red-700 border-red-200",
    desc: "「〇〇病ですね」「市販薬で様子を見てください」は厳禁。受付の役割は『事実（いつ・どこが・どのように）の聞き取り』と『適切な診療科・看護師への橋渡し』です。"
  },
  {
    title: "2. レッドフラグ（緊急サイン）は即エスカレーション",
    badge: "命を守る対応",
    badgeColor: "bg-red-100 text-red-700 border-red-200",
    desc: "「突然の激しい頭痛・胸痛」「意識障害」「冷や汗」「呼吸困難」「片側の麻痺・呂律難」「大量出血」は事務手続きを飛ばして即座に救急科看護師へ転送します。"
  },
  {
    title: "3. 折り返し・保留は具体的な期限を切る",
    badge: "信頼構築",
    badgeColor: "bg-sky-100 text-sky-700 border-sky-200",
    desc: "確認が必要な際は「後ほど」ではなく、「本日17時までに」「3分ほど保留でお待ちいただけますか」と具体的な時間を明示します。"
  },
  {
    title: "4. クレーム時は「部分謝罪」＋「ID確認」で鎮静化",
    badge: "接遇スキル",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    desc: "言い訳は厳禁。まず「ご不快な思いをさせたこと」へ謝罪し、フルネームと診察券番号を伺うことで相手の思考を落ち着かせ、責任者へ正確に共有します。"
  }
];

const CUSHION_WORDS = [
  { ng: "無理です・できません", ok: "大変恐れ入りますが、〇〇の理由によりいたしかねます。" },
  { ng: "ちょっと待ってください", ok: "恐れ入りますが、少々お待ちいただけますでしょうか。" },
  { ng: "紹介状がないと高いです", ok: "紹介状をお持ちでない場合、初診時選定療養費（7,700円〜）をご負担いただいております。" },
  { ng: "何の用ですか？", ok: "本日はどのようなご用件でしょうか？ / どのような症状でお困りでしょうか？" },
  { ng: "医師がいないので分かりません", ok: "担当の医師（看護師）に確認いたしますので、少々お時間をいただけますでしょうか。" }
];

// ==========================================
// 4. メインアプリケーションコンポーネント
// ==========================================
export default function App() {
  // 上部ナビゲーションタブ状態 ('reference' | 'quiz')
  const [activeTab, setActiveTab] = useState<'reference' | 'quiz'>('reference');

  // --- [スピード振り分けクイズ] 状態管理 ---
  const [quizCourse, setQuizCourse] = useState<QuizCourse | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<Department[]>([]);
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizOptions, setQuizOptions] = useState<string[]>([]);
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const shuffleArray = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const buildOptionsForDept = useCallback((targetItem: Department): string[] => {
    const allDeptNames = DEPARTMENTS_35.map((d) => d.dept);
    // 同じカテゴリの科や類似科を優先して紛らわしい選択肢を作る
    const sameCatDepts = DEPARTMENTS_35.filter(
      (d) => d.category === targetItem.category && d.dept !== targetItem.dept
    ).map((d) => d.dept);
    const otherDepts = allDeptNames.filter(
      (name) => name !== targetItem.dept && !sameCatDepts.includes(name)
    );
    const distractors = [
      ...shuffleArray(sameCatDepts).slice(0, 2),
      ...shuffleArray(otherDepts)
    ].slice(0, 3);

    return shuffleArray([targetItem.dept, ...distractors]);
  }, []);

  const startQuiz = (courseType: QuizCourse) => {
    let pool: Department[] = [];
    if (courseType === 'random10') {
      pool = shuffleArray(DEPARTMENTS_35).slice(0, 10);
    } else if (courseType === 'all35') {
      pool = shuffleArray(DEPARTMENTS_35);
    } else if (courseType === 'confusing') {
      pool = shuffleArray(DEPARTMENTS_35.filter((d) => d.isConfusing));
    }
    setQuizCourse(courseType);
    setQuizQuestions(pool);
    setQuizIndex(0);
    setQuizSelected(null);
    setQuizScore(0);
    setQuizFinished(false);
    setQuizOptions(buildOptionsForDept(pool[0]));
  };

  const handleQuizAnswer = (deptName: string) => {
    if (quizSelected !== null) return;
    setQuizSelected(deptName);
    if (deptName === quizQuestions[quizIndex].dept) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleQuizNext = () => {
    const next = quizIndex + 1;
    if (next < quizQuestions.length) {
      setQuizIndex(next);
      setQuizSelected(null);
      setQuizOptions(buildOptionsForDept(quizQuestions[next]));
    } else {
      setQuizFinished(true);
    }
  };

  // --- [モード3: 全35診療科 検索＆早見表] 状態管理 ---
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('すべて');
  const [showRulesModal, setShowRulesModal] = useState<boolean>(false);

  const CATEGORIES = [
    'すべて',
    '全身・緊急',
    '頭・顔・首',
    '胸・腹・内臓',
    '骨・関節・皮膚',
    '女性・小児・泌尿器',
    '心・専門外来'
  ];

  const filteredDepartments = useMemo(() => {
    return DEPARTMENTS_35.filter((item) => {
      const matchCat = selectedCategory === 'すべて' || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.dept.toLowerCase().includes(q) ||
        item.symptoms.toLowerCase().includes(q) ||
        item.diseases.toLowerCase().includes(q) ||
        item.checkPoints.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  // ==========================================
  // レンダリング
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* トップ医療コンソールヘッダー */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 gap-3">
            {/* ロゴ・病院システム名 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-sm">
                  <Icons.Hospital className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      総合病院 電話受付トリアージガイド
                    </h1>
                    <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                      全35診療科対応
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Medical Receptionist Triage Reference & Quiz
                  </p>
                </div>
              </div>
            </div>

            {/* ナビゲーションタブ */}
            <nav className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200/80 overflow-x-auto">
              <button
                onClick={() => setActiveTab('reference')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === 'reference'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <Icons.BookOpen className="w-4 h-4" />
                <span>全35科 検索＆早見表</span>
              </button>

              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === 'quiz'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <Icons.Stethoscope className="w-4 h-4" />
                <span>全35科 スピード振り分け</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* メインコンテンツエリア */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* ==============================================================
            全35診療科 スピード振り分けクイズ（トリアージ特訓モード）
        ============================================================== */}
        {activeTab === 'quiz' && (
          <div>
            {!quizCourse ? (
              /* コース選択画面 */
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 mb-2">
                    <Icons.Stethoscope className="w-3.5 h-3.5" />
                    全35診療科 瞬発トリアージ特訓
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">
                    トレーニングコースを選択してください
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    患者様からの主訴（症状・健診指摘など）を見て、全35診療科の中から最適な案内先を瞬時に判断するクイズです。回答後には「想定病名」「必須確認事項」「迷いやすい他科との見分け方」が表示されます。
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* コース1 */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-sky-400 hover:shadow-md transition-all">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200 mb-3">
                        基本・デイリー演習
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">ランダム10問テスト</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        全35診療科の中からランダムに10問を出題します。毎日の業務前のウォームアップに最適です。
                      </p>
                    </div>
                    <button
                      onClick={() => startQuiz('random10')}
                      className="mt-6 w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl text-sm transition-colors"
                    >
                      10問テストを開始
                    </button>
                  </div>

                  {/* コース2 */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-amber-400 hover:shadow-md transition-all">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 mb-3">
                        弱点克服・実践向け
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">間違いやすい類似科特訓</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        「脳神経外科 vs 脳神経内科」「腎臓内科 vs 泌尿器科」「心療内科 vs 精神科」「形成外科 vs 皮膚科/外科」など、現場で迷いやすい科を集中特訓します。
                      </p>
                    </div>
                    <button
                      onClick={() => startQuiz('confusing')}
                      className="mt-6 w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-xl text-sm transition-colors"
                    >
                      類似科特訓を開始（全{DEPARTMENTS_35.filter((d) => d.isConfusing).length}問）
                    </button>
                  </div>

                  {/* コース3 */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-teal-400 hover:shadow-md transition-all">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 mb-3">
                        マスター認定試験
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">全35科コンプリート挑戦</h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        総合病院の全35診療科すべてを網羅した完全制覇モード。全科の守備範囲を完璧にマスターしましょう。
                      </p>
                    </div>
                    <button
                      onClick={() => startQuiz('all35')}
                      className="mt-6 w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl text-sm transition-colors"
                    >
                      全35問に挑戦する
                    </button>
                  </div>
                </div>
              </div>
            ) : !quizFinished ? (
              /* クイズ出題画面 */
              <div className="max-w-3xl mx-auto">
                <div className="mb-4 flex items-center justify-between">
                  <button
                    onClick={() => setQuizCourse(null)}
                    className="text-sm font-bold text-slate-600 hover:text-sky-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200"
                  >
                    ← コース選択に戻る
                  </button>
                  <div className="flex items-center gap-3 text-sm font-bold">
                    <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700">
                      問題 {quizIndex + 1} / {quizQuestions.length}
                    </span>
                    <span className="bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-200 text-sky-700">
                      正解数: {quizScore}
                    </span>
                  </div>
                </div>

                {/* プログレスバー */}
                <div className="w-full bg-slate-200 h-2 rounded-full mb-5 overflow-hidden">
                  <div
                    className="bg-sky-600 h-full transition-all duration-300"
                    style={{ width: `${((quizIndex + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
                  {/* 患者様の主訴カード */}
                  <div className="bg-sky-50/80 border-l-4 border-sky-600 rounded-r-xl p-5 mb-6">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-extrabold text-sky-700 uppercase tracking-wider flex items-center gap-1.5">
                        <Icons.PhoneCall className="w-4 h-4" />
                        患者様からの電話主訴（領域：{quizQuestions[quizIndex].category}）
                      </span>
                    </div>
                    <p className="text-lg sm:text-xl font-bold text-slate-900 leading-snug mt-1">
                      「{quizQuestions[quizIndex].symptoms}」
                    </p>
                  </div>

                  {/* 4択ボタン */}
                  <p className="text-xs font-bold text-slate-500 mb-3">
                    どの診療科へ案内すべきですか？（4択から選択）
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {quizOptions.map((deptName, idx) => {
                      const correctDept = quizQuestions[quizIndex].dept;
                      let btnClass =
                        'border-slate-200 bg-white hover:border-sky-500 hover:bg-sky-50/60 text-slate-800';
                      if (quizSelected !== null) {
                        if (deptName === correctDept) {
                          btnClass = 'border-teal-600 bg-teal-50 text-teal-950 ring-1 ring-teal-600';
                        } else if (deptName === quizSelected) {
                          btnClass = 'border-red-500 bg-red-50 text-red-950';
                        } else {
                          btnClass = 'border-slate-200 bg-slate-50 text-slate-400 opacity-55';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={quizSelected !== null}
                          onClick={() => handleQuizAnswer(deptName)}
                          className={`p-4 rounded-xl border-2 text-left font-bold text-base transition-all flex items-center justify-between ${btnClass}`}
                        >
                          <span>{deptName}</span>
                          {quizSelected !== null && deptName === correctDept && (
                            <Icons.CheckCircle className="w-5 h-5 text-teal-600 shrink-0" />
                          )}
                          {quizSelected !== null && deptName === quizSelected && deptName !== correctDept && (
                            <Icons.XCircle className="w-5 h-5 text-red-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* 回答後の詳細トリアージ解説 */}
                  {quizSelected !== null && (
                    <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
                      <div
                        className={`p-4 rounded-xl border-l-4 flex items-center justify-between ${
                          quizSelected === quizQuestions[quizIndex].dept
                            ? 'bg-teal-50 border-teal-600 text-teal-900'
                            : 'bg-red-50 border-red-600 text-red-900'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {quizSelected === quizQuestions[quizIndex].dept ? (
                            <Icons.CheckCircle className="w-6 h-6 text-teal-600" />
                          ) : (
                            <Icons.XCircle className="w-6 h-6 text-red-600" />
                          )}
                          <div>
                            <p className="font-extrabold text-base">
                              {quizSelected === quizQuestions[quizIndex].dept
                                ? '正解です！的確な振り分けです。'
                                : `不正解 — 正しい案内先は「${quizQuestions[quizIndex].dept}」です`}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* 3つの詳細ナレッジボックス */}
                      <div className="grid grid-cols-1 gap-3 text-sm">
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                          <p className="text-xs font-bold text-slate-500 mb-1">想定される主な疾患・病名</p>
                          <p className="font-bold text-slate-800">{quizQuestions[quizIndex].diseases}</p>
                        </div>

                        <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-3.5">
                          <p className="text-xs font-bold text-sky-700 mb-1">
                            電話口での必須確認事項・オペレーション
                          </p>
                          <p className="font-medium text-slate-800 leading-relaxed">
                            {quizQuestions[quizIndex].checkPoints}
                          </p>
                        </div>

                        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5">
                          <p className="text-xs font-bold text-amber-800 mb-1">
                            迷いやすい他科との見分け方ポイント
                          </p>
                          <p className="font-medium text-slate-800 leading-relaxed">
                            {quizQuestions[quizIndex].distinction}
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          onClick={handleQuizNext}
                          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors"
                        >
                          <span>
                            {quizIndex + 1 < quizQuestions.length ? '次の問題へ進む' : '結果を見る'}
                          </span>
                          <Icons.ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* クイズ終了リザルト画面 */
              <div className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
                <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-600 border border-sky-200 flex items-center justify-center mx-auto mb-4">
                  <Icons.Award className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">トリアージ特訓 完了！</h2>
                <div className="my-6 bg-slate-50 border border-slate-200 rounded-2xl p-6">
                  <p className="text-xs font-bold text-slate-500 mb-1">最終正答率</p>
                  <p className="text-4xl font-black text-sky-600">
                    {quizScore} <span className="text-xl font-bold text-slate-400">/ {quizQuestions.length} 問正解</span>
                  </p>
                  <p className="text-sm font-bold text-slate-700 mt-3">
                    {quizScore === quizQuestions.length
                      ? '全問正解！総合病院の受付プロフェッショナルレベルです！'
                      : quizScore / quizQuestions.length >= 0.8
                      ? '素晴らしい成績です！迷いやすい科のポイントを復習して完璧を目指しましょう。'
                      : '早見表モードで各科の特徴と確認事項を再チェックして再挑戦しましょう！'}
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => startQuiz(quizCourse)}
                    className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm"
                  >
                    <Icons.RefreshCw className="w-4 h-4" />
                    <span>もう一度挑戦する</span>
                  </button>
                  <button
                    onClick={() => setQuizCourse(null)}
                    className="inline-flex items-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold px-5 py-2.5 rounded-xl text-sm"
                  >
                    <span>コース選択へ戻る</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==============================================================
            モード3：全35診療科 検索＆早見表（現場カンペ・マニュアルモード）
        ============================================================== */}
        {activeTab === 'reference' && (
          <div className="space-y-5">
            {/* 検索・フィルターコントロールバー */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Icons.BookOpen className="w-5 h-5 text-teal-600" />
                    <span>全35診療科 症状別トリアージ早見表（現場カンペ）</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    電話応対中に患者様の症状・病名・科名を入力すると即座に絞り込めます。
                  </p>
                </div>

                <button
                  onClick={() => setShowRulesModal(!showRulesModal)}
                  className="inline-flex items-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors self-start md:self-auto"
                >
                  <Icons.ShieldAlert className="w-4 h-4 text-amber-600" />
                  <span>{showRulesModal ? '電話応対の鉄則を閉じる' : '電話応対の鉄則・クッション言葉表'}</span>
                </button>
              </div>

              {/* 電話受付オペレーションの鉄則（アコーディオン表示） */}
              {showRulesModal && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {OPERATION_RULES.map((rule, idx) => (
                      <div key={idx} className="bg-white border border-slate-200 rounded-lg p-3.5">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900">{rule.title}</h4>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border shrink-0 ${rule.badgeColor}`}>
                            {rule.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{rule.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-3.5">
                    <h4 className="text-xs font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                      <Icons.Info className="w-4 h-4 text-sky-600" />
                      <span>電話受付 クッション言葉・言い換え変換表</span>
                    </h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-100 text-slate-600">
                            <th className="p-2 border border-slate-200 w-1/3">NG表現（避けるべき言い方）</th>
                            <th className="p-2 border border-slate-200 w-2/3">OK表現（クッション言葉＋丁寧な案内）</th>
                          </tr>
                        </thead>
                        <tbody>
                          {CUSHION_WORDS.map((cw, i) => (
                            <tr key={i}>
                              <td className="p-2 border border-slate-200 text-red-700 font-medium bg-red-50/30">
                                × {cw.ng}
                              </td>
                              <td className="p-2 border border-slate-200 text-teal-900 font-medium bg-teal-50/30">
                                ○ {cw.ok}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* キーワード検索バー */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Icons.Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="症状・キーワード・病名・診療科名で検索（例：めまい、しびれ、血尿、帯状疱疹、脱腸、妊娠...）"
                  className="w-full pl-11 pr-20 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-xs font-bold text-slate-400 hover:text-slate-700"
                  >
                    クリア
                  </button>
                )}
              </div>

              {/* 部位別カテゴリタブ */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors border ${
                      selectedCategory === cat
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* 検索ヒット件数 */}
            <div className="flex items-center justify-between px-1 text-xs font-bold text-slate-500">
              <span>表示件数：{filteredDepartments.length} 診療科 / 全35診療科</span>
              <span>※ 赤枠は緊急エスカレーション対象科</span>
            </div>

            {/* 診療科カードグリッド */}
            {filteredDepartments.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <p className="text-base font-bold text-slate-700">該当する診療科が見つかりませんでした</p>
                <p className="text-xs text-slate-500 mt-1">
                  別のキーワード（例：「痛み」「熱」「しびれ」など）で検索するか、カテゴリを「すべて」に戻してください。
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDepartments.map((item) => (
                  <div
                    key={item.id}
                    className={`bg-white rounded-xl border p-4 sm:p-5 shadow-2xs flex flex-col justify-between ${
                      item.isEmergency
                        ? 'border-red-300 ring-1 ring-red-100'
                        : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-slate-400">
                            #{String(item.id).padStart(2, '0')}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                            {item.category}
                          </span>
                          {item.isEmergency && (
                            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-red-100 text-red-700 border border-red-200">
                              緊急対応対象
                            </span>
                          )}
                        </div>
                        <span
                          className={`text-base sm:text-lg font-extrabold px-3 py-0.5 rounded-lg ${
                            item.isEmergency
                              ? 'bg-red-600 text-white'
                              : 'bg-sky-50 text-sky-800 border border-sky-200'
                          }`}
                        >
                          {item.dept}
                        </span>
                      </div>

                      <div className="space-y-2.5 text-xs sm:text-sm">
                        <div>
                          <span className="text-[11px] font-bold text-slate-400 block">
                            主な症状・患者様の訴え
                          </span>
                          <p className="font-bold text-slate-900 leading-snug">{item.symptoms}</p>
                        </div>

                        <div>
                          <span className="text-[11px] font-bold text-slate-400 block">
                            想定される主な疾患
                          </span>
                          <p className="text-slate-600">{item.diseases}</p>
                        </div>

                        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2.5">
                          <span className="text-[11px] font-bold text-sky-700 block mb-0.5">
                            電話口での確認事項・備考
                          </span>
                          <p className="text-xs text-slate-700 leading-relaxed">{item.checkPoints}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-amber-800 bg-amber-50/60 px-2.5 py-1.5 rounded">
                      <span className="font-bold">見分け方：</span>
                      {item.distinction}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
