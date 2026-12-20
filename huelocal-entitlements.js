/**
 * HUELOCAL PASS - HỆ THỐNG PHÂN QUYỀN GÓI (FREE / PLUS / PREMIUM)
 * Hỗ trợ đầy đủ 10 ngôn ngữ (vi, en, ja, ko, fr, de, zh, es, th, lo)
 * Cập nhật tức thì không cần reload trang.
 */
(function () {
    const FREE_DAILY_AI_LIMIT = 5;
    const FREE_ALLOWED_SPOTS = ['dainoi', 'nonla', 'huong', 'thienmu', 'colau', 'vongcanh','tuduc','annhien','baovinh'];
    const VALID_PLANS = ['free', 'plus', 'premium'];
    const SUPPORTED_LANGS = ['vi', 'en', 'ja', 'ko', 'fr', 'de', 'zh', 'es', 'th', 'lo'];

    const ENTITLEMENT_I18N = {
        vi: {
            reqPlanNotice: 'Tính năng này yêu cầu gói {plan}. Mời bạn nâng cấp gói HueLocal Pass bên dưới!',
            aiQuotaFree: 'Free: còn {left}/{limit} lượt hôm nay',
            aiQuotaPlus: 'Plus • Không giới hạn AI',
            aiQuotaPremium: 'Premium • AI Lịch trình chuyên sâu',
            aiPlannerTitle: 'ĐẶC QUYỀN PREMIUM: Lập lịch trình AI chuyên sâu theo ngân sách & sở thích',
            aiPlannerActive: 'Đã kích hoạt',
            aiDur1d: '1 ngày tại Huế',
            aiDur2d1n: '2 ngày 1 đêm',
            aiDur3d2n: '3 ngày 2 đêm',
            aiDurVal1d: '1 ngày',
            aiDurVal2d1n: '2 ngày 1 đêm',
            aiDurVal3d2n: '3 ngày 2 đêm',
            aiBudBudget: 'Ngân sách: Tiết kiệm',
            aiBudStandard: 'Ngân sách: Tiêu chuẩn',
            aiBudLuxury: 'Ngân sách: Cao cấp',
            aiBudValBudget: 'Tiết kiệm (dưới 1 triệu)',
            aiBudValStandard: 'Tiêu chuẩn (1.5 - 3 triệu)',
            aiBudValLuxury: 'Nghỉ dưỡng cao cấp (trên 4 triệu)',
            aiStyleHeritage: 'Sở thích: Di sản & Làng nghề',
            aiStyleFood: 'Sở thích: Ẩm thực & Cà phê',
            aiStyleEco: 'Sở thích: Du lịch xanh & Ảnh',
            aiStyleValHeritage: 'Di sản & Làng nghề thủ công',
            aiStyleValFood: 'Ẩm thực bản địa & Cà phê chill',
            aiStyleValEco: 'Du lịch xanh & Chụp ảnh nghệ thuật',
            aiPlannerBtn: 'Tạo lịch trình sâu',
            aiPlannerPrompt: '[LỊCH TRÌNH CHUYÊN SÂU PREMIUM] Hãy thiết kế lịch trình du lịch Huế chi tiết {days}, mức ngân sách {budget}, tập trung vào chủ đề "{style}". Kèm phân bổ chi phí ước tính từng buổi, điểm quét QR tích HuePoints, gợi ý quán ăn bản địa chuẩn vị và mẹo di chuyển xanh.',
            aiLockedDesc: '<strong>Lịch trình AI chuyên sâu theo ngân sách & sở thích</strong> chỉ mở cho gói <strong>Premium</strong>.',
            aiUnlockBtn: 'Mở khóa Premium →',
            aiPlusUnlimitedReq: 'Plus (không giới hạn lượt hỏi AI)',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: 'Bộ nhiệm vụ đặc biệt (Food Explorer • Traditional Craft • Cultural Journey • Hidden Hue)',
            missionsUpgradeBtn: 'Nâng cấp Premium để mở khóa',
            missionsBonusPts: '+{pts} pts thưởng',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: 'Tiến độ: {done}/{total} trạm',
            missionsDone: 'Hoàn thành ✓',
            missionsOpen: 'Đang mở',
            missionsUnlockLink: 'Mở khóa',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: 'Hành trình khám phá tinh hoa ẩm thực cung đình & dân gian Huế (Bún bò, Cơm hến, Chè hẻm).',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: 'Chạm tay vào di sản thủ công 300 năm: Hoa giấy Thanh Tiên, Nón bài thơ Tây Hồ & Hương Thủy Xuân.',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: 'Giải mã kiến trúc triều Nguyễn qua Đại Nội, Lăng Khải Định, Lăng Minh Mạng & Cung An Định.',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: 'Săn hoàng hôn tại những tọa độ tĩnh lặng nhất: Phá Tam Giang, Đồi Vọng Cảnh & Hồ Thủy Tiên.',
            spotLockBadge: 'Gói Plus / Premium',
            royalBadgeTitle: 'Huy hiệu độc quyền: Tinh Hoa Cố Đô (Premium Royal Badge)',
            royalBadgeUnlocked: 'Đã mở khóa đặc quyền thành viên Premium!',
            royalBadgeNeedPts: 'Tích đủ 80 HuePoints để kích hoạt huy hiệu độc quyền.',
            royalBadgeLocked: 'Chỉ dành cho chủ sở hữu gói HueLocal Pass Premium.',
            upgradeShortBtn: 'Nâng cấp',
            unlockPlusBtn: 'Mở ở Plus',
            vipPerkTag: 'Đặc quyền Premium',
            vipPerkTitle: 'Ưu tiên giữ chỗ & Tặng quà lưu niệm bản địa miễn phí tại đối tác Huế',
            vipPerkBtn: 'Đặt ưu tiên ngay',
            vipPerkBookingLabel: 'Ưu tiên giữ chỗ & Quà lưu niệm bản địa Premium',
            cmsTitle: 'Phân quyền gói trong CMS:',
            cmsAiToday: 'Lượt hỏi AI hôm nay: <strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit} (Giới hạn Free)',
            cmsUnlimited: '(Không giới hạn)',
            cmsPlanFree: 'Gói Free ($0)',
            cmsPlanPlus: 'Gói Plus ($4.99)',
            cmsPlanPremium: 'Gói Premium ($9.99)',
            cmsPlanSwitched: 'Đã chuyển sang gói {plan} thành công!'
        },
        en: {
            reqPlanNotice: 'This feature requires the {plan} plan. Please upgrade your HueLocal Pass below!',
            aiQuotaFree: 'Free: {left}/{limit} left today',
            aiQuotaPlus: 'Plus • Unlimited AI',
            aiQuotaPremium: 'Premium • Deep AI Itinerary',
            aiPlannerTitle: 'PREMIUM PRIVILEGE: Deep AI itinerary planning by budget & interests',
            aiPlannerActive: 'Activated',
            aiDur1d: '1 day in Huế',
            aiDur2d1n: '2 days 1 night',
            aiDur3d2n: '3 days 2 nights',
            aiDurVal1d: '1 day',
            aiDurVal2d1n: '2 days 1 night',
            aiDurVal3d2n: '3 days 2 nights',
            aiBudBudget: 'Budget: Economy',
            aiBudStandard: 'Budget: Standard',
            aiBudLuxury: 'Budget: Luxury',
            aiBudValBudget: 'Economy (under $40)',
            aiBudValStandard: 'Standard ($60 - $120)',
            aiBudValLuxury: 'Luxury retreat ($160+)',
            aiStyleHeritage: 'Interests: Heritage & Craft Villages',
            aiStyleFood: 'Interests: Cuisine & Cafés',
            aiStyleEco: 'Interests: Eco Travel & Photo',
            aiStyleValHeritage: 'Heritage & Traditional Craft Villages',
            aiStyleValFood: 'Local Cuisine & Chill Cafés',
            aiStyleValEco: 'Eco Travel & Art Photography',
            aiPlannerBtn: 'Generate deep itinerary',
            aiPlannerPrompt: '[PREMIUM DEEP ITINERARY] Design a detailed Huế travel itinerary for {days} with a {budget} budget, focusing on "{style}". Include estimated cost breakdown per session, QR scan stops for HuePoints, authentic local food spots, and green transport tips.',
            aiLockedDesc: '<strong>Deep AI itinerary planning by budget & interests</strong> is unlocked for <strong>Premium</strong> only.',
            aiUnlockBtn: 'Unlock Premium →',
            aiPlusUnlimitedReq: 'Plus (unlimited AI prompts)',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: 'Special Quest Tracks (Food Explorer • Traditional Craft • Cultural Journey • Hidden Hue)',
            missionsUpgradeBtn: 'Upgrade to Premium to unlock',
            missionsBonusPts: '+{pts} bonus pts',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: 'Progress: {done}/{total} stops',
            missionsDone: 'Completed ✓',
            missionsOpen: 'Open',
            missionsUnlockLink: 'Unlock',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: 'Explore royal and street food highlights of Huế (Bún bò, Cơm hến, alley sweet soups).',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: 'Experience 300-year-old crafts: Thanh Tiên paper flowers, Tây Hồ poem hats & Thủy Xuân incense.',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: 'Discover Nguyễn dynasty architecture across the Imperial City, Khải Định Tomb, Minh Mạng Tomb & An Định Palace.',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: 'Chase sunsets in peaceful spots: Tam Giang Lagoon, Vọng Cảnh Hill & Thủy Tiên Lake.',
            spotLockBadge: 'Plus / Premium Plan',
            royalBadgeTitle: 'Exclusive Badge: Ancient Capital Essence (Premium Royal Badge)',
            royalBadgeUnlocked: 'Premium member privileges unlocked!',
            royalBadgeNeedPts: 'Earn 80 HuePoints to activate the exclusive badge.',
            royalBadgeLocked: 'Exclusive to HueLocal Pass Premium holders.',
            upgradeShortBtn: 'Upgrade',
            unlockPlusBtn: 'Unlock in Plus',
            vipPerkTag: 'Premium Privilege',
            vipPerkTitle: 'Priority booking & Free local souvenir at Huế partners',
            vipPerkBtn: 'Book priority now',
            vipPerkBookingLabel: 'Priority Booking & Premium Local Souvenir',
            cmsTitle: 'CMS Plan Entitlements:',
            cmsAiToday: 'AI prompts today: <strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit} (Free limit)',
            cmsUnlimited: '(Unlimited)',
            cmsPlanFree: 'Free Plan ($0)',
            cmsPlanPlus: 'Plus Plan ($4.99)',
            cmsPlanPremium: 'Premium Plan ($9.99)',
            cmsPlanSwitched: 'Switched to {plan} plan successfully!'
        },
        ja: {
            reqPlanNotice: 'この機能には {plan} プランが必要です。下のHueLocal Passからアップグレードしてください！',
            aiQuotaFree: 'Free：本日あと {left}/{limit} 回',
            aiQuotaPlus: 'Plus • AI 無制限',
            aiQuotaPremium: 'Premium • AI 詳細旅程',
            aiPlannerTitle: 'プレミアム特典：予算と好みに合わせたAI詳細旅程作成',
            aiPlannerActive: '有効化済み',
            aiDur1d: 'フエ日帰り（1日）',
            aiDur2d1n: '1泊2日',
            aiDur3d2n: '2泊3日',
            aiDurVal1d: '1日',
            aiDurVal2d1n: '1泊2日',
            aiDurVal3d2n: '2泊3日',
            aiBudBudget: '予算：エコノミー',
            aiBudStandard: '予算：スタンダード',
            aiBudLuxury: '予算：ラグジュアリー',
            aiBudValBudget: 'エコノミー',
            aiBudValStandard: 'スタンダード',
            aiBudValLuxury: 'ラグジュアリー',
            aiStyleHeritage: '好み：文化遺産＆工芸村',
            aiStyleFood: '好み：グルメ＆カフェ',
            aiStyleEco: '好み：エコ旅＆写真',
            aiStyleValHeritage: '文化遺産＆伝統工芸村',
            aiStyleValFood: 'ローカルグルメ＆カフェ',
            aiStyleValEco: 'エコ旅＆アート写真',
            aiPlannerBtn: '詳細旅程を作成',
            aiPlannerPrompt: '【プレミアム詳細旅程】日程：{days}、予算：{budget}、テーマ：「{style}」でフエ旅行の詳細スケジュールを作成してください。時間帯別の概算費用、HuePointsが貯まるQRスポット、地元グルメ店、エコな移動のコツも含めてください。',
            aiLockedDesc: '<strong>予算と好みに合わせたAI詳細旅程作成</strong>は <strong>Premium</strong> プラン限定です。',
            aiUnlockBtn: 'Premium を解除 →',
            aiPlusUnlimitedReq: 'Plus（AI質問回数無制限）',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: '特別クエストトラック（Food Explorer・Traditional Craft・Cultural Journey・Hidden Hue）',
            missionsUpgradeBtn: 'Premium にアップグレードして解除',
            missionsBonusPts: '+{pts} ボーナスpt',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: '進捗：{done}/{total} スポット',
            missionsDone: '完了 ✓',
            missionsOpen: '進行中',
            missionsUnlockLink: '解除する',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: 'フエの宮廷料理とローカルグルメを巡る旅（ブンボー、コムヘン、路地裏のチェー）。',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: '300年の伝統工芸を体験：タインティエン紙花、タイホー詩笠、トゥイスアン線香。',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: '王宮、カイディン帝陵、ミンマン帝陵、アンディン宮殿でグエン朝建築を紐解く。',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: '静かな絶景で夕日を満喫：タムザン潟湖、ヴォンカン丘、トゥイティエン湖。',
            spotLockBadge: 'Plus / Premium プラン',
            royalBadgeTitle: '限定バッジ：古都の粋（Premium Royal Badge）',
            royalBadgeUnlocked: 'プレミアム会員特典がアンロックされました！',
            royalBadgeNeedPts: '80 HuePoints を貯めると限定バッジが有効になります。',
            royalBadgeLocked: 'HueLocal Pass Premium 会員限定です。',
            upgradeShortBtn: 'アップグレード',
            unlockPlusBtn: 'Plus で解除',
            vipPerkTag: 'プレミアム特典',
            vipPerkTitle: 'フエの提携先で優先予約＆ローカルお土産プレゼント',
            vipPerkBtn: '今すぐ優先予約',
            vipPerkBookingLabel: '優先予約＆プレミアム現地お土産',
            cmsTitle: 'CMS プラン権限設定：',
            cmsAiToday: '本日のAI利用回数：<strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit}（Free上限）',
            cmsUnlimited: '（無制限）',
            cmsPlanFree: 'Free プラン ($0)',
            cmsPlanPlus: 'Plus プラン ($4.99)',
            cmsPlanPremium: 'Premium プラン ($9.99)',
            cmsPlanSwitched: '{plan} プランに切り替えました！'
        },
        ko: {
            reqPlanNotice: '이 기능은 {plan} 요금제가 필요합니다. 아래에서 HueLocal Pass를 업그레이드하세요!',
            aiQuotaFree: 'Free: 오늘 {left}/{limit}회 남음',
            aiQuotaPlus: 'Plus • AI 무제한',
            aiQuotaPremium: 'Premium • AI 심층 일정',
            aiPlannerTitle: '프리미엄 혜택: 예산 및 취향 기반 AI 심층 일정 생성',
            aiPlannerActive: '활성화됨',
            aiDur1d: '후에 1일 여행',
            aiDur2d1n: '1박 2일',
            aiDur3d2n: '2박 3일',
            aiDurVal1d: '1일',
            aiDurVal2d1n: '1박 2일',
            aiDurVal3d2n: '2박 3일',
            aiBudBudget: '예산: 알뜰형',
            aiBudStandard: '예산: 스탠다드',
            aiBudLuxury: '예산: 프리미엄',
            aiBudValBudget: '알뜰형',
            aiBudValStandard: '스탠다드',
            aiBudValLuxury: '프리미엄',
            aiStyleHeritage: '취향: 문화유산 & 공예마을',
            aiStyleFood: '취향: 미식 & 카페',
            aiStyleEco: '취향: 에코 여행 & 사진',
            aiStyleValHeritage: '문화유산 & 전통 공예마을',
            aiStyleValFood: '현지 미식 & 카페',
            aiStyleValEco: '에코 여행 & 사진',
            aiPlannerBtn: '심층 일정 생성',
            aiPlannerPrompt: '[프리미엄 심층 일정] 기간: {days}, 예산: {budget}, 테마: "{style}" 중심으로 후에 상세 여행 일정을 설계해 주세요. 시간대별 예상 비용 배분, HuePoints 적립 QR 스팟, 현지 맛집 추천 및 친환경 이동 팁을 포함해 주세요.',
            aiLockedDesc: '<strong>예산 및 취향 기반 AI 심층 일정 생성</strong>은 <strong>Premium</strong> 요금제 전용입니다.',
            aiUnlockBtn: 'Premium 잠금 해제 →',
            aiPlusUnlimitedReq: 'Plus (AI 질문 무제한)',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: '특별 퀘스트 트랙 (Food Explorer • Traditional Craft • Cultural Journey • Hidden Hue)',
            missionsUpgradeBtn: 'Premium으로 업그레이드하고 잠금 해제',
            missionsBonusPts: '+{pts} 보너스 pt',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: '진행률: {done}/{total}곳',
            missionsDone: '완료 ✓',
            missionsOpen: '진행 중',
            missionsUnlockLink: '잠금 해제',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: '후에의 궁중 음식과 로컬 미식 탐험(분보, 껌헨, 골목 디저트 체).',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: '300년 전통 공예 체험: 타인띠엔 지화, 떠이호 시 삿갓, 투이쑤언 향.',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: '왕궁, 카이딘릉, 민망릉, 안딘궁을 통해 응우옌 왕조 건축 알아보기.',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: '고요한 명소에서 일몰 감상: 땀장 석호, 봉깐 언덕, 투이띠엔 호수.',
            spotLockBadge: 'Plus / Premium 요금제',
            royalBadgeTitle: '독점 배지: 고도의 정수 (Premium Royal Badge)',
            royalBadgeUnlocked: '프리미엄 회원 혜택이 잠금 해제되었습니다!',
            royalBadgeNeedPts: '80 HuePoints를 모으면 독점 배지가 활성화됩니다.',
            royalBadgeLocked: 'HueLocal Pass Premium 보유자 전용입니다.',
            upgradeShortBtn: '업그레이드',
            unlockPlusBtn: 'Plus에서 해제',
            vipPerkTag: '프리미엄 혜택',
            vipPerkTitle: '후에 파트너사 우선 예약 및 로컬 기념품 무료 증정',
            vipPerkBtn: '우선 예약하기',
            vipPerkBookingLabel: '우선 예약 및 프리미엄 로컬 기념품',
            cmsTitle: 'CMS 요금제 권한 설정:',
            cmsAiToday: '오늘 AI 질문 횟수: <strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit} (Free 한도)',
            cmsUnlimited: '(무제한)',
            cmsPlanFree: 'Free 요금제 ($0)',
            cmsPlanPlus: 'Plus 요금제 ($4.99)',
            cmsPlanPremium: 'Premium 요금제 ($9.99)',
            cmsPlanSwitched: '{plan} 요금제로 변경되었습니다!'
        },
        fr: {
            reqPlanNotice: 'Cette fonctionnalité nécessite le forfait {plan}. Passez au forfait supérieur HueLocal Pass ci-dessous !',
            aiQuotaFree: 'Free : {left}/{limit} restantes aujourd\'hui',
            aiQuotaPlus: 'Plus • IA illimitée',
            aiQuotaPremium: 'Premium • Itinéraire IA approfondi',
            aiPlannerTitle: 'AVANTAGE PREMIUM : Itinéraire IA approfondi selon budget et envies',
            aiPlannerActive: 'Activé',
            aiDur1d: '1 jour à Huế',
            aiDur2d1n: '2 jours 1 nuit',
            aiDur3d2n: '3 jours 2 nuits',
            aiDurVal1d: '1 jour',
            aiDurVal2d1n: '2 jours 1 nuit',
            aiDurVal3d2n: '3 jours 2 nuits',
            aiBudBudget: 'Budget : Économique',
            aiBudStandard: 'Budget : Standard',
            aiBudLuxury: 'Budget : Haut de gamme',
            aiBudValBudget: 'Économique',
            aiBudValStandard: 'Standard',
            aiBudValLuxury: 'Haut de gamme',
            aiStyleHeritage: 'Envies : Patrimoine & Artisanat',
            aiStyleFood: 'Envies : Gastronomie & Cafés',
            aiStyleEco: 'Envies : Écotourisme & Photo',
            aiStyleValHeritage: 'Patrimoine & Villages d\'artisanat',
            aiStyleValFood: 'Gastronomie locale & Cafés',
            aiStyleValEco: 'Écotourisme & Photographie',
            aiPlannerBtn: 'Créer l\'itinéraire détaillé',
            aiPlannerPrompt: '[ITINÉRAIRE APPROFONDI PREMIUM] Concevez un itinéraire détaillé à Huế pour {days}, avec un budget {budget}, axé sur « {style} ». Incluez une estimation des coûts par étape, les points QR HuePoints, les adresses culinaires locales authentiques et des conseils de mobilité douce.',
            aiLockedDesc: '<strong>L\'itinéraire IA approfondi selon budget et envies</strong> est réservé au forfait <strong>Premium</strong>.',
            aiUnlockBtn: 'Débloquer Premium →',
            aiPlusUnlimitedReq: 'Plus (questions IA illimitées)',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: 'Parcours de quêtes exclusifs (Food Explorer • Traditional Craft • Cultural Journey • Hidden Hue)',
            missionsUpgradeBtn: 'Passer à Premium pour débloquer',
            missionsBonusPts: '+{pts} pts bonus',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: 'Progression : {done}/{total} étapes',
            missionsDone: 'Terminé ✓',
            missionsOpen: 'Ouvert',
            missionsUnlockLink: 'Débloquer',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: 'Découvrez la cuisine impériale et de rue de Huế (Bún bò, Cơm hến, douceurs d\'allée).',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: 'Initiez-vous à des savoir-faire tricentenaires : fleurs en papier Thanh Tiên, chapeaux Tây Hồ et encens Thủy Xuân.',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: 'Explorez l\'architecture des Nguyễn : Cité impériale, tombeau de Khải Định, tombeau de Minh Mạng et palais An Định.',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: 'Admirez le coucher du soleil dans des lieux paisibles : lagune de Tam Giang, colline Vọng Cảnh et lac Thủy Tiên.',
            spotLockBadge: 'Forfait Plus / Premium',
            royalBadgeTitle: 'Badge exclusif : Essence de l\'ancienne capitale (Premium Royal Badge)',
            royalBadgeUnlocked: 'Avantages membres Premium débloqués !',
            royalBadgeNeedPts: 'Cumulez 80 HuePoints pour activer le badge exclusif.',
            royalBadgeLocked: 'Réservé aux détenteurs de HueLocal Pass Premium.',
            upgradeShortBtn: 'Améliorer',
            unlockPlusBtn: 'Débloquer en Plus',
            vipPerkTag: 'Avantage Premium',
            vipPerkTitle: 'Réservation prioritaire & Souvenir local offert chez nos partenaires à Huế',
            vipPerkBtn: 'Réserver en priorité',
            vipPerkBookingLabel: 'Réservation prioritaire & Souvenir local Premium',
            cmsTitle: 'Droits des forfaits dans le CMS :',
            cmsAiToday: 'Questions IA aujourd\'hui : <strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit} (Limite Free)',
            cmsUnlimited: '(Illimité)',
            cmsPlanFree: 'Forfait Free ($0)',
            cmsPlanPlus: 'Forfait Plus ($4.99)',
            cmsPlanPremium: 'Forfait Premium ($9.99)',
            cmsPlanSwitched: 'Passage au forfait {plan} réussi !'
        },
        de: {
            reqPlanNotice: 'Diese Funktion erfordert den {plan}-Tarif. Bitte upgraden Sie Ihren HueLocal Pass unten!',
            aiQuotaFree: 'Free: heute noch {left}/{limit} übrig',
            aiQuotaPlus: 'Plus • Unbegrenzte KI',
            aiQuotaPremium: 'Premium • KI-Detailroute',
            aiPlannerTitle: 'PREMIUM-VORTEIL: Detaillierte KI-Reiseplanung nach Budget & Interessen',
            aiPlannerActive: 'Aktiviert',
            aiDur1d: '1 Tag in Huế',
            aiDur2d1n: '2 Tage 1 Nacht',
            aiDur3d2n: '3 Tage 2 Nächte',
            aiDurVal1d: '1 Tag',
            aiDurVal2d1n: '2 Tage 1 Nacht',
            aiDurVal3d2n: '3 Tage 2 Nächte',
            aiBudBudget: 'Budget: Günstig',
            aiBudStandard: 'Budget: Standard',
            aiBudLuxury: 'Budget: Gehoben',
            aiBudValBudget: 'Günstig',
            aiBudValStandard: 'Standard',
            aiBudValLuxury: 'Gehoben',
            aiStyleHeritage: 'Interessen: Kulturerbe & Handwerk',
            aiStyleFood: 'Interessen: Küche & Cafés',
            aiStyleEco: 'Interessen: Öko-Reisen & Foto',
            aiStyleValHeritage: 'Kulturerbe & Handwerksdörfer',
            aiStyleValFood: 'Lokale Küche & Cafés',
            aiStyleValEco: 'Öko-Reisen & Fotografie',
            aiPlannerBtn: 'Detaillierte Route erstellen',
            aiPlannerPrompt: '[PREMIUM-DETAILROUTE] Erstelle einen detaillierten Reiseplan für Huế für {days} mit dem Budget "{budget}" und dem Schwerpunkt "{style}". Inklusive geschätzter Kostenaufteilung pro Tagesabschnitt, QR-Scan-Punkten für HuePoints, authentischen lokalen Restaurants und Tipps für umweltfreundliche Mobilität.',
            aiLockedDesc: '<strong>Detaillierte KI-Reiseplanung nach Budget & Interessen</strong> ist nur für <strong>Premium</strong> verfügbar.',
            aiUnlockBtn: 'Premium freischalten →',
            aiPlusUnlimitedReq: 'Plus (unbegrenzte KI-Fragen)',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: 'Exklusive Quest-Reihen (Food Explorer • Traditional Craft • Cultural Journey • Hidden Hue)',
            missionsUpgradeBtn: 'Auf Premium upgraden zum Freischalten',
            missionsBonusPts: '+{pts} Bonuspunkte',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: 'Fortschritt: {done}/{total} Stationen',
            missionsDone: 'Abgeschlossen ✓',
            missionsOpen: 'Offen',
            missionsUnlockLink: 'Freischalten',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: 'Entdecken Sie die Hof- und Straßenküche von Huế (Bún bò, Cơm hến, süße Chè-Spezialitäten).',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: '300 Jahre Handwerkskunst erleben: Thanh-Tiên-Papierblumen, Tây-Hô-Gedichthüte und Thủy-Xuân-Räucherstäbchen.',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: 'Nguyễn-Architektur entdecken: Kaiserstadt, Khải-Định-Grabmal, Minh-Mạng-Grabmal und An-Định-Palast.',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: 'Sonnenuntergänge an ruhigen Orten erleben: Tam-Giang-Lagune, Vọng-Cảnh-Hügel und Thủy-Tiên-See.',
            spotLockBadge: 'Plus / Premium Tarif',
            royalBadgeTitle: 'Exklusives Abzeichen: Essenz der alten Hauptstadt (Premium Royal Badge)',
            royalBadgeUnlocked: 'Premium-Mitgliedsvorteile freigeschaltet!',
            royalBadgeNeedPts: 'Sammeln Sie 80 HuePoints für das exklusive Abzeichen.',
            royalBadgeLocked: 'Nur für Inhaber von HueLocal Pass Premium.',
            upgradeShortBtn: 'Upgrade',
            unlockPlusBtn: 'In Plus freischalten',
            vipPerkTag: 'Premium-Vorteil',
            vipPerkTitle: 'Bevorzugte Buchung & Kostenloses lokales Souvenir bei Huế-Partnern',
            vipPerkBtn: 'Jetzt priorisiert buchen',
            vipPerkBookingLabel: 'Bevorzugte Buchung & Lokales Premium-Souvenir',
            cmsTitle: 'CMS-Tarifberechtigungen:',
            cmsAiToday: 'KI-Fragen heute: <strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit} (Free-Limit)',
            cmsUnlimited: '(Unbegrenzt)',
            cmsPlanFree: 'Free-Tarif ($0)',
            cmsPlanPlus: 'Plus-Tarif ($4.99)',
            cmsPlanPremium: 'Premium-Tarif ($9.99)',
            cmsPlanSwitched: 'Erfolgreich zum {plan}-Tarif gewechselt!'
        },
        zh: {
            reqPlanNotice: '此功能需要 {plan} 套餐，请在下方升级您的 HueLocal Pass！',
            aiQuotaFree: 'Free：今日剩余 {left}/{limit} 次',
            aiQuotaPlus: 'Plus • AI 不限次数',
            aiQuotaPremium: 'Premium • AI 深度行程',
            aiPlannerTitle: 'PREMIUM 专属特权：按预算与偏好生成深度 AI 行程',
            aiPlannerActive: '已激活',
            aiDur1d: '顺化 1 日游',
            aiDur2d1n: '2天1晚',
            aiDur3d2n: '3天2晚',
            aiDurVal1d: '1天',
            aiDurVal2d1n: '2天1晚',
            aiDurVal3d2n: '3天2晚',
            aiBudBudget: '预算：经济',
            aiBudStandard: '预算：标准',
            aiBudLuxury: '预算：高端',
            aiBudValBudget: '经济',
            aiBudValStandard: '标准',
            aiBudValLuxury: '高端',
            aiStyleHeritage: '偏好：文化遗产与手工艺村',
            aiStyleFood: '偏好：地道美食与咖啡',
            aiStyleEco: '偏好：绿色旅行与摄影',
            aiStyleValHeritage: '文化遗产与手工艺村',
            aiStyleValFood: '地道美食与咖啡',
            aiStyleValEco: '绿色旅行与摄影',
            aiPlannerBtn: '生成深度行程',
            aiPlannerPrompt: '【PREMIUM 深度行程】请为我定制一份顺化 {days} 详细旅行行程，预算等级：{budget}，主题聚焦“{style}”。请包含各时段预估费用分配、可扫码累积 HuePoints 的打卡点、地道本地美食推荐以及绿色出行建议。',
            aiLockedDesc: '<strong>按预算与偏好生成深度 AI 行程</strong>仅对 <strong>Premium</strong> 套餐开放。',
            aiUnlockBtn: '解锁 Premium →',
            aiPlusUnlimitedReq: 'Plus（AI 提问不限次数）',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: '专属任务路线（Food Explorer • Traditional Craft • Cultural Journey • Hidden Hue）',
            missionsUpgradeBtn: '升级 Premium 解锁',
            missionsBonusPts: '+{pts} 奖励积分',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: '进度：{done}/{total} 个站点',
            missionsDone: '已完成 ✓',
            missionsOpen: '进行中',
            missionsUnlockLink: '解锁',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: '探索顺化宫廷与街头美食精华（顺化牛肉粉、蚬子饭、巷弄甜汤）。',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: '体验300年传统手工艺：清仙纸花、西湖诗笠与水春制香。',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: '走进顺化皇城、启定皇陵、明命皇陵与安定宫，领略阮朝建筑之美。',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: '在静谧角落追逐日落：三江潟湖、望景丘与水天湖。',
            spotLockBadge: 'Plus / Premium 套餐',
            royalBadgeTitle: '专属徽章：古都精华（Premium Royal Badge）',
            royalBadgeUnlocked: '已解锁 Premium 会员专属特权！',
            royalBadgeNeedPts: '集满 80 HuePoints 即可激活专属徽章。',
            royalBadgeLocked: '仅限 HueLocal Pass Premium 持有者。',
            upgradeShortBtn: '升级',
            unlockPlusBtn: '在 Plus 中解锁',
            vipPerkTag: 'PREMIUM 专属特权',
            vipPerkTitle: '顺化合作商户优先留位与免费赠送本地纪念品',
            vipPerkBtn: '立即优先预订',
            vipPerkBookingLabel: '优先留位与 Premium 本地纪念品',
            cmsTitle: 'CMS 套餐权限管理：',
            cmsAiToday: '今日 AI 提问次数：<strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit}（Free 上限）',
            cmsUnlimited: '（不限次数）',
            cmsPlanFree: 'Free 套餐 ($0)',
            cmsPlanPlus: 'Plus 套餐 ($4.99)',
            cmsPlanPremium: 'Premium 套餐 ($9.99)',
            cmsPlanSwitched: '已成功切换至 {plan} 套餐！'
        },
        es: {
            reqPlanNotice: '¡Esta función requiere el plan {plan}. Mejora tu HueLocal Pass más abajo!',
            aiQuotaFree: 'Free: quedan {left}/{limit} hoy',
            aiQuotaPlus: 'Plus • IA ilimitada',
            aiQuotaPremium: 'Premium • Itinerario IA profundo',
            aiPlannerTitle: 'PRIVILEGIO PREMIUM: Itinerario profundo con IA según presupuesto e intereses',
            aiPlannerActive: 'Activado',
            aiDur1d: '1 día en Huế',
            aiDur2d1n: '2 días 1 noche',
            aiDur3d2n: '3 días 2 noches',
            aiDurVal1d: '1 día',
            aiDurVal2d1n: '2 días 1 noche',
            aiDurVal3d2n: '3 días 2 noches',
            aiBudBudget: 'Presupuesto: Económico',
            aiBudStandard: 'Presupuesto: Estándar',
            aiBudLuxury: 'Presupuesto: Lujo',
            aiBudValBudget: 'Económico',
            aiBudValStandard: 'Estándar',
            aiBudValLuxury: 'Lujo',
            aiStyleHeritage: 'Intereses: Patrimonio y Artesanía',
            aiStyleFood: 'Intereses: Gastronomía y Cafés',
            aiStyleEco: 'Intereses: Ecoturismo y Foto',
            aiStyleValHeritage: 'Patrimonio y Aldeas artesanales',
            aiStyleValFood: 'Gastronomía local y Cafés',
            aiStyleValEco: 'Ecoturismo y Fotografía',
            aiPlannerBtn: 'Crear itinerario profundo',
            aiPlannerPrompt: '[ITINERARIO PROFUNDO PREMIUM] Diseña un itinerario detallado por Huế de {days}, con presupuesto {budget} y enfocado en "{style}". Incluye desglose estimado de gastos por jornada, puntos de escaneo QR para ganar HuePoints, restaurantes locales auténticos y consejos de movilidad sostenible.',
            aiLockedDesc: '<strong>El itinerario profundo con IA según presupuesto e intereses</strong> solo está disponible en <strong>Premium</strong>.',
            aiUnlockBtn: 'Desbloquear Premium →',
            aiPlusUnlimitedReq: 'Plus (consultas de IA ilimitadas)',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: 'Misiones especiales (Food Explorer • Traditional Craft • Cultural Journey • Hidden Hue)',
            missionsUpgradeBtn: 'Mejora a Premium para desbloquear',
            missionsBonusPts: '+{pts} pts extra',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: 'Progreso: {done}/{total} estaciones',
            missionsDone: 'Completado ✓',
            missionsOpen: 'Abierto',
            missionsUnlockLink: 'Desbloquear',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: 'Descubre la esencia gastronómica cortesana y callejera de Huế (Bún bò, Cơm hến, Chè hẻm).',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: 'Vive oficios artesanales de 300 años: flores de papel Thanh Tiên, sombrero poético Tây Hồ e incienso Thủy Xuân.',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: 'Explora la arquitectura de la dinastía Nguyễn en la Ciudadela, tumba de Khải Định, tumba de Minh Mạng y palacio An Định.',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: 'Caza atardeceres en rincones serenos: laguna Tam Giang, colina Vọng Cảnh y lago Thủy Tiên.',
            spotLockBadge: 'Plan Plus / Premium',
            royalBadgeTitle: 'Insignia exclusiva: Esencia de la Antigua Capital (Premium Royal Badge)',
            royalBadgeUnlocked: '¡Privilegios de miembro Premium desbloqueados!',
            royalBadgeNeedPts: 'Reúne 80 HuePoints para activar la insignia exclusiva.',
            royalBadgeLocked: 'Exclusivo para titulares de HueLocal Pass Premium.',
            upgradeShortBtn: 'Mejorar',
            unlockPlusBtn: 'Abrir en Plus',
            vipPerkTag: 'PRIVILEGIO PREMIUM',
            vipPerkTitle: 'Reserva prioritaria y recuerdo local gratis en socios de Huế',
            vipPerkBtn: 'Reservar prioridad ahora',
            vipPerkBookingLabel: 'Reserva prioritaria y recuerdo local Premium',
            cmsTitle: 'Permisos de planes en CMS:',
            cmsAiToday: 'Consultas de IA hoy: <strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit} (Límite Free)',
            cmsUnlimited: '(Ilimitado)',
            cmsPlanFree: 'Plan Free ($0)',
            cmsPlanPlus: 'Plan Plus ($4.99)',
            cmsPlanPremium: 'Plan Premium ($9.99)',
            cmsPlanSwitched: '¡Cambiado al plan {plan} con éxito!'
        },
        th: {
            reqPlanNotice: 'ฟีเจอร์นี้ต้องใช้แพ็กเกจ {plan} กรุณาอัปเกรด HueLocal Pass ด้านล่าง!',
            aiQuotaFree: 'Free: เหลือ {left}/{limit} สิทธิ์วันนี้',
            aiQuotaPlus: 'Plus • AI ไม่จำกัด',
            aiQuotaPremium: 'Premium • AI ทริปเชิงลึก',
            aiPlannerTitle: 'สิทธิพิเศษ PREMIUM: วางแผนทริป AI เชิงลึกตามงบประมาณและความชอบ',
            aiPlannerActive: 'เปิดใช้งานแล้ว',
            aiDur1d: '1 วันในเมืองเว้',
            aiDur2d1n: '2 วัน 1 คืน',
            aiDur3d2n: '3 วัน 2 คืน',
            aiDurVal1d: '1 วัน',
            aiDurVal2d1n: '2 วัน 1 คืน',
            aiDurVal3d2n: '3 วัน 2 คืน',
            aiBudBudget: 'งบประมาณ: ประหยัด',
            aiBudStandard: 'งบประมาณ: มาตรฐาน',
            aiBudLuxury: 'งบประมาณ: พรีเมียม',
            aiBudValBudget: 'ประหยัด',
            aiBudValStandard: 'มาตรฐาน',
            aiBudValLuxury: 'พรีเมียม',
            aiStyleHeritage: 'ความชอบ: มรดก & หัตถกรรม',
            aiStyleFood: 'ความชอบ: อาหาร & คาเฟ่',
            aiStyleEco: 'ความชอบ: เที่ยวรักษ์โลก & ถ่ายรูป',
            aiStyleValHeritage: 'มรดก & หมู่บ้านหัตถกรรม',
            aiStyleValFood: 'อาหารท้องถิ่น & คาเฟ่',
            aiStyleValEco: 'เที่ยวรักษ์โลก & ถ่ายรูป',
            aiPlannerBtn: 'สร้างทริปเชิงลึก',
            aiPlannerPrompt: '[แผนการเดินทางเชิงลึก PREMIUM] ช่วยออกแบบแผนเที่ยวเมืองเว้แบบละเอียด {days} งบประมาณระดับ {budget} โดยเน้นธีม "{style}" พร้อมแบ่งงบประมาณโดยประมาณในแต่ละช่วง จุดสแกน QR สะสม HuePoints ร้านอาหารท้องถิ่นรสต้นตำรับ และเคล็ดลับการเดินทางรักษ์โลก',
            aiLockedDesc: '<strong>วางแผนทริป AI เชิงลึกตามงบประมาณและความชอบ</strong> เปิดให้เฉพาะแพ็กเกจ <strong>Premium</strong>',
            aiUnlockBtn: 'ปลดล็อก Premium →',
            aiPlusUnlimitedReq: 'Plus (ถาม AI ไม่จำกัดจำนวนครั้ง)',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: 'ชุดภารกิจพิเศษ (Food Explorer • Traditional Craft • Cultural Journey • Hidden Hue)',
            missionsUpgradeBtn: 'อัปเกรดเป็น Premium เพื่อปลดล็อก',
            missionsBonusPts: '+{pts} แต้มโบนัส',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: 'ความคืบหน้า: {done}/{total} จุด',
            missionsDone: 'สำเร็จแล้ว ✓',
            missionsOpen: 'เปิดอยู่',
            missionsUnlockLink: 'ปลดล็อก',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: 'สำรวจเสน่ห์อาหารชาววังและสตรีทฟู้ดเมืองเว้ (บุ๋นบ่อ เกิมเฮ้น ขนมหวานตรอกซอย)',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: 'สัมผัสมรดกงานฝีมือ 300 ปี: ดอกไม้กระดาษแทงเตียน หมวกบทกวีเตยโห่ และธูปหอมถวีซวน',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: 'ถอดรหัสสถาปัตยกรรมราชวงศ์เหงียนผ่านพระราชวังเว้ สุสานขายดิ่งห์ สุสานมิงห์หมั่ง และพระตำหนักอันดิ่งห์',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: 'ตามล่าพระอาทิตย์ตกในมุมสงบที่สุด: ทะเลสาบตามซาง เนินหว่องกั๋ญ และทะเลสาบถวีเตียน',
            spotLockBadge: 'แพ็กเกจ Plus / Premium',
            royalBadgeTitle: 'เหรียญตราสงวนสิทธิ์: จิตวิญญาณราชธานีเก่า (Premium Royal Badge)',
            royalBadgeUnlocked: 'ปลดล็อกสิทธิพิเศษสมาชิก Premium แล้ว!',
            royalBadgeNeedPts: 'สะสมให้ครบ 80 HuePoints เพื่อเปิดใช้เหรียญตราสงวนสิทธิ์',
            royalBadgeLocked: 'สำหรับผู้ถือ HueLocal Pass Premium เท่านั้น',
            upgradeShortBtn: 'อัปเกรด',
            unlockPlusBtn: 'ปลดล็อกใน Plus',
            vipPerkTag: 'สิทธิพิเศษ PREMIUM',
            vipPerkTitle: 'จองสิทธิ์ก่อนใคร & รับของที่ระลึกท้องถิ่นฟรีที่พาร์ทเนอร์เมืองเว้',
            vipPerkBtn: 'จองสิทธิ์ทันที',
            vipPerkBookingLabel: 'จองสิทธิ์ก่อนใคร & ของที่ระลึกท้องถิ่น Premium',
            cmsTitle: 'จัดการสิทธิ์แพ็กเกจใน CMS:',
            cmsAiToday: 'จำนวนครั้งถาม AI วันนี้: <strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit} (จำกัดของ Free)',
            cmsUnlimited: '(ไม่จำกัด)',
            cmsPlanFree: 'แพ็กเกจ Free ($0)',
            cmsPlanPlus: 'แพ็กเกจ Plus ($4.99)',
            cmsPlanPremium: 'แพ็กเกจ Premium ($9.99)',
            cmsPlanSwitched: 'เปลี่ยนเป็นแพ็กเกจ {plan} สำเร็จแล้ว!'
        },
        lo: {
            reqPlanNotice: 'ຄຸນສົມບັດນີ້ຕ້ອງໃຊ້ແພັກເກັດ {plan}. ກະລຸນາອັບເກຣດ HueLocal Pass ດ້ານລຸ່ມ!',
            aiQuotaFree: 'Free: ເຫຼືອ {left}/{limit} ຄັ້ງມື້ນີ້',
            aiQuotaPlus: 'Plus • AI ບໍ່ຈຳກັດ',
            aiQuotaPremium: 'Premium • AI ແຜນທຣິບເລິກ',
            aiPlannerTitle: 'ສິດທິພິເສດ PREMIUM: ວາງແຜນທຣິບ AI ແບບເລິກເຊິ່ງຕາມງົບປະມານ ແລະ ຄວາມມັກ',
            aiPlannerActive: 'ເປີດໃຊ້ງານແລ້ວ',
            aiDur1d: '1 ມື້ທີ່ເຫວ້',
            aiDur2d1n: '2 ມື້ 1 ຄືນ',
            aiDur3d2n: '3 ມື້ 2 ຄືນ',
            aiDurVal1d: '1 ມື້',
            aiDurVal2d1n: '2 ມື້ 1 ຄືນ',
            aiDurVal3d2n: '3 ມື້ 2 ຄືນ',
            aiBudBudget: 'ງົບປະມານ: ປະຢັດ',
            aiBudStandard: 'ງົບປະມານ: ມາດຕະຖານ',
            aiBudLuxury: 'ງົບປະມານ: ຫຼູຫຼາ',
            aiBudValBudget: 'ປະຢັດ',
            aiBudValStandard: 'ມາດຕະຖານ',
            aiBudValLuxury: 'ຫຼູຫຼາ',
            aiStyleHeritage: 'ຄວາມມັກ: ມໍລະດົກ & ຫັດຖະກຳ',
            aiStyleFood: 'ຄວາມມັກ: ອາຫານ & ຄາເຟ',
            aiStyleEco: 'ຄວາມມັກ: ທ່ຽວສີຂຽວ & ຖ່າຍຮູບ',
            aiStyleValHeritage: 'ມໍລະດົກ & ໝູ່ບ້ານຫັດຖະກຳ',
            aiStyleValFood: 'ອາຫານທ້ອງຖິ່ນ & ຄາເຟ',
            aiStyleValEco: 'ທ່ຽວສີຂຽວ & ຖ່າຍຮູບ',
            aiPlannerBtn: 'ສ້າງແຜນທຣິບເລິກ',
            aiPlannerPrompt: '[ແຜນການເດີນທາງເລິກເຊິ່ງ PREMIUM] ກະລຸນາອອກແບບແຜນທ່ອງທ່ຽວເຫວ້ແບບລະອຽດ {days}, ງົບປະມານ {budget}, ເນັ້ນໃສ່ຫົວຂໍ້ "{style}". ພ້ອມທັງແບ່ງຄ່າໃຊ້ຈ່າຍໂດຍປະມານແຕ່ລະຊ່ວງ, ຈຸດສະແກນ QR ສະສົມ HuePoints, ຮ້ານອາຫານທ້ອງຖິ່ນລົດຊາດດັ້ງເດີມ ແລະ ເຄັດລັບການເດີນທາງສີຂຽວ.',
            aiLockedDesc: '<strong>ວາງແຜນທຣິບ AI ແບບເລິກເຊິ່ງຕາມງົບປະມານ ແລະ ຄວາມມັກ</strong> ເປີດໃຫ້ສະເພາະ <strong>Premium</strong>.',
            aiUnlockBtn: 'ປົດລັອກ Premium →',
            aiPlusUnlimitedReq: 'Plus (ຖາມ AI ບໍ່ຈຳກັດຄັ້ງ)',
            missionsBadge: 'Exclusive Quest Track • Premium',
            missionsTitle: 'ຊຸດພາລະກິດພິເສດ (Food Explorer • Traditional Craft • Cultural Journey • Hidden Hue)',
            missionsUpgradeBtn: 'ອັບເກຣດເປັນ Premium ເພື່ອປົດລັອກ',
            missionsBonusPts: '+{pts} ຄະແນນໂບນັດ',
            missionsLockedTag: '🔒 Premium',
            missionsProgress: 'ຄວາມຄືບໜ້າ: {done}/{total} ຈຸດ',
            missionsDone: 'ສຳເລັດແລ້ວ ✓',
            missionsOpen: 'ກຳລັງເປີດ',
            missionsUnlockLink: 'ປົດລັອກ',
            missionFoodTitle: 'Food Explorer',
            missionFoodDesc: 'ສຳຫຼວດຄວາມເປັນເອກະລັກຂອງອາຫານຊາວວັງ ແລະ ອາຫານທ້ອງຖິ່ນເຫວ້ (ບຸ໋ນບໍ່, ເຂົ້າຫອຍ, ຂອງຫວານຕາມຊອຍ).',
            missionCraftTitle: 'Traditional Craft',
            missionCraftDesc: 'ສຳຜັດມໍລະດົກຫັດຖະກຳ 300 ປີ: ດອກໄມ້ເຈ້ຍແທງຕຽນ, ກຸບບົດກະວີເຕີຍໂຫ່ ແລະ ທູບຫອມທວີຊວນ.',
            missionCulturalTitle: 'Cultural Journey',
            missionCulturalDesc: 'ສຳຫຼວດສະຖາປັດຕະຍະກຳລາຊະວົງຫງວຽນຜ່ານພະລາຊະວັງເຫວ້, ສຸສານຂາຍດິ່ງ, ສຸສານມິງໝັ້ງ ແລະ ພະລາຊະວັງອານດິ່ງ.',
            missionHiddenTitle: 'Hidden Hue',
            missionHiddenDesc: 'ລ່າຕາເວັນຕົກດິນໃນຈຸດທີ່ງຽບສະຫງົບທີ່ສຸດ: ໜອງນ້ຳຕາມຢາງ, ໂນນຫວ່ອງກັ໋ງ ແລະ ໜອງທວີຕຽນ.',
            spotLockBadge: 'ແພັກເກັດ Plus / Premium',
            royalBadgeTitle: 'ຫຼຽນກາພິເສດ: ຈິດວິນຍານລາຊະທານີເກົ່າ (Premium Royal Badge)',
            royalBadgeUnlocked: 'ປົດລັອກສິດທິພິເສດສະມາຊິກ Premium ແລ້ວ!',
            royalBadgeNeedPts: 'ສະສົມໃຫ້ຄົບ 80 HuePoints ເພື່ອເປີດໃຊ້ຫຼຽນກາພິເສດ.',
            royalBadgeLocked: 'ສະເພາະຜູ້ຖື HueLocal Pass Premium ເທົ່ານັ້ນ.',
            upgradeShortBtn: 'ອັບເກຣດ',
            unlockPlusBtn: 'ປົດລັອກໃນ Plus',
            vipPerkTag: 'ສິດທິພິເສດ PREMIUM',
            vipPerkTitle: 'ຈອງສິດກ່ອນໃຜ & ຮັບຂອງທີ່ລະນຶກທ້ອງຖິ່ນຟຣີຢູ່ຄູ່ຮ່ວມງານເຫວ້',
            vipPerkBtn: 'ຈອງສິດດຽວນີ້',
            vipPerkBookingLabel: 'ຈອງສິດກ່ອນໃຜ & ຂອງທີ່ລະນຶກທ້ອງຖິ່ນ Premium',
            cmsTitle: 'ຈັດການສິດແພັກເກັດໃນ CMS:',
            cmsAiToday: 'ຈຳນວນຄັ້ງຖາມ AI ມື້ນີ້: <strong>{used}</strong> {limitText}',
            cmsFreeLimit: '/ {limit} (ຈຳກັດຂອງ Free)',
            cmsUnlimited: '(ບໍ່ຈຳກັດ)',
            cmsPlanFree: 'ແພັກເກັດ Free ($0)',
            cmsPlanPlus: 'ແພັກເກັດ Plus ($4.99)',
            cmsPlanPremium: 'ແພັກເກັດ Premium ($9.99)',
            cmsPlanSwitched: 'ປ່ຽນເປັນແພັກເກັດ {plan} ສຳເລັດແລ້ວ!'
        }
    };

    const PREMIUM_SPECIAL_MISSIONS = [
        {
            id: 'food_explorer',
            icon: '🍜',
            titleKey: 'missionFoodTitle',
            descKey: 'missionFoodDesc',
            bonusPts: 40,
            spots: ['colau', 'dainoi']
        },
        {
            id: 'traditional_craft',
            icon: '🪷',
            titleKey: 'missionCraftTitle',
            descKey: 'missionCraftDesc',
            bonusPts: 50,
            spots: ['hoagiay', 'nonla', 'huong']
        },
        {
            id: 'cultural_journey',
            icon: '🏯',
            titleKey: 'missionCulturalTitle',
            descKey: 'missionCulturalDesc',
            bonusPts: 50,
            spots: ['dainoi', 'khaidinh', 'minhmang', 'andinh']
        },
        {
            id: 'hidden_hue',
            icon: '🌅',
            titleKey: 'missionHiddenTitle',
            descKey: 'missionHiddenDesc',
            bonusPts: 45,
            spots: ['tamgiang', 'vongcanh', 'thuytien']
        }
    ];

    let activePlanCache = null;
    let isSyncing = false;
    let syncTimer = null;

    function normalizeLang(rawLang) {
        const val = String(rawLang || '').toLowerCase().trim();
        if (SUPPORTED_LANGS.includes(val)) return val;
        const base = val.split('-')[0];
        return SUPPORTED_LANGS.includes(base) ? base : null;
    }

    function getActiveLang() {
        const fromGlobal = typeof currentLang !== 'undefined' ? normalizeLang(currentLang) : null;
        if (fromGlobal) return fromGlobal;

        const fromWindow = normalizeLang(window.HUELOCAL_LANG || window.currentLang);
        if (fromWindow) return fromWindow;

        try {
            const fromQuery = normalizeLang(new URLSearchParams(window.location.search).get('lang'));
            if (fromQuery) return fromQuery;
        } catch (_) {}

        try {
            const fromStorage = normalizeLang(
                localStorage.getItem('huelocal_lang') || localStorage.getItem('lang')
            );
            if (fromStorage) return fromStorage;
        } catch (_) {}

        const fromHtml = normalizeLang(document.documentElement.getAttribute('lang'));
        if (fromHtml) return fromHtml;

        return 'vi';
    }

    function t(key, vars) {
        const lang = getActiveLang();
        const pack = ENTITLEMENT_I18N[lang] || ENTITLEMENT_I18N.vi;
        let str = Object.prototype.hasOwnProperty.call(pack, key)
            ? pack[key]
            : (ENTITLEMENT_I18N.vi[key] || key);

        if (vars && typeof vars === 'object') {
            Object.keys(vars).forEach((k) => {
                str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
            });
        }
        return str;
    }

    function normalizePlan(rawPlan) {
        const val = String(rawPlan || '').toLowerCase().trim();
        return VALID_PLANS.includes(val) ? val : null;
    }

    function readPassportStorage() {
        try {
            return JSON.parse(localStorage.getItem('huelocal_passport') || '{}') || {};
        } catch (_) {
            return {};
        }
    }

    function getCurrentPlan() {
        if (activePlanCache) return activePlanCache;
        const fromStorage = normalizePlan(readPassportStorage().plan);
        if (fromStorage) {
            activePlanCache = fromStorage;
            return activePlanCache;
        }
        if (typeof db !== 'undefined' && db && db.passport) {
            const fromDb = normalizePlan(db.passport.plan);
            if (fromDb) {
                activePlanCache = fromDb;
                return activePlanCache;
            }
        }
        activePlanCache = 'free';
        return activePlanCache;
    }

    function persistPlan(planId) {
        const nextPlan = normalizePlan(planId) || 'free';
        activePlanCache = nextPlan;

        const p = readPassportStorage();
        p.plan = nextPlan;
        try {
            localStorage.setItem('huelocal_passport', JSON.stringify(p));
        } catch (_) {}

        if (typeof db !== 'undefined' && db) {
            if (!db.passport) db.passport = {};
            db.passport.plan = nextPlan;
        }
        if (typeof saveDB === 'function') {
            try {
                saveDB();
            } catch (_) {}
        }
        return nextPlan;
    }

    function getTodayKey() {
        const d = new Date();
        return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    }

    function getAiUsageToday() {
        try {
            const raw = JSON.parse(localStorage.getItem('huelocal_ai_usage') || '{}');
            if (raw.date !== getTodayKey()) return 0;
            return Number(raw.count || 0);
        } catch (_) {
            return 0;
        }
    }

    function incrementAiUsage() {
        const count = getAiUsageToday() + 1;
        try {
            localStorage.setItem('huelocal_ai_usage', JSON.stringify({
                date: getTodayKey(),
                count
            }));
        } catch (_) {}
        updateAiQuotaBadge();
        renderCmsEntitlementStatus();
    }

    function scrollToPlans(requiredPlanLabel) {
        if (typeof showNotice === 'function') {
            showNotice(t('reqPlanNotice', { plan: requiredPlanLabel }));
        }
        const plansEl = document.getElementById('plans');
        if (plansEl) plansEl.scrollIntoView({ behavior: 'smooth' });
    }

    /* ================= 1. AI ĐỒNG HÀNH & LỊCH TRÌNH CHUYÊN SÂU ================= */
    function updateAiQuotaBadge() {
        const plan = getCurrentPlan();
        const pill = document.getElementById('ai-status-pill');
        if (!pill) return;

        if (plan === 'free') {
            const used = getAiUsageToday();
            const left = Math.max(0, FREE_DAILY_AI_LIMIT - used);
            pill.textContent = t('aiQuotaFree', { left, limit: FREE_DAILY_AI_LIMIT });
        } else if (plan === 'plus') {
            pill.textContent = t('aiQuotaPlus');
        } else {
            pill.textContent = t('aiQuotaPremium');
        }
    }

    function injectPremiumAiPlannerBar() {
        const chatBox = document.getElementById('ai-chat-messages');
        if (!chatBox || !chatBox.parentElement) return;
        if (document.getElementById('premium-ai-planner-box')) return;

        const box = document.createElement('div');
        box.id = 'premium-ai-planner-box';
        box.className = 'bg-white/10 border border-[#F3C68F]/40 rounded-2xl p-4 space-y-3';
        chatBox.parentElement.insertBefore(box, chatBox);
    }

    function renderPremiumAiPlannerBar() {
        injectPremiumAiPlannerBar();
        const box = document.getElementById('premium-ai-planner-box');
        if (!box) return;
        const plan = getCurrentPlan();

        if (plan === 'premium') {
            box.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-extrabold text-[#F3C68F] flex items-center gap-1.5">
                        <i class="fa-solid fa-crown"></i> ${t('aiPlannerTitle')}
                    </span>
                    <span class="text-[11px] bg-[#F3C68F] text-[#0D3322] font-bold px-2.5 py-0.5 rounded-full">${t('aiPlannerActive')}</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <select id="prem-days" class="bg-cream text-black rounded-xl px-3 py-2 text-xs font-semibold">
                        <option value="${t('aiDurVal1d')}">${t('aiDur1d')}</option>
                        <option value="${t('aiDurVal2d1n')}" selected>${t('aiDur2d1n')}</option>
                        <option value="${t('aiDurVal3d2n')}">${t('aiDur3d2n')}</option>
                    </select>
                    <select id="prem-budget" class="bg-cream text-black rounded-xl px-3 py-2 text-xs font-semibold">
                        <option value="${t('aiBudValBudget')}">${t('aiBudBudget')}</option>
                        <option value="${t('aiBudValStandard')}" selected>${t('aiBudStandard')}</option>
                        <option value="${t('aiBudValLuxury')}">${t('aiBudLuxury')}</option>
                    </select>
                    <select id="prem-style" class="bg-cream text-black rounded-xl px-3 py-2 text-xs font-semibold">
                        <option value="${t('aiStyleValHeritage')}">${t('aiStyleHeritage')}</option>
                        <option value="${t('aiStyleValFood')}">${t('aiStyleFood')}</option>
                        <option value="${t('aiStyleValEco')}">${t('aiStyleEco')}</option>
                    </select>
                    <button type="button" onclick="window.HL_runPremiumPlanner()" class="bg-[#F3C68F] text-[#0D3322] font-extrabold text-xs px-3 py-2 rounded-xl hover:opacity-95 transition">
                        <i class="fa-solid fa-wand-magic-sparkles mr-1"></i> ${t('aiPlannerBtn')}
                    </button>
                </div>
            `;
        } else {
            box.innerHTML = `
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div class="text-cream/90">
                        <i class="fa-solid fa-lock text-[#F3C68F] mr-1.5"></i>
                        ${t('aiLockedDesc')}
                    </div>
                    <button type="button" onclick="window.HL_scrollToPlans('Premium')" class="bg-[#F3C68F] text-[#0D3322] font-extrabold px-3 py-1.5 rounded-lg text-[11px] shrink-0">
                        ${t('aiUnlockBtn')}
                    </button>
                </div>
            `;
        }
    }

    window.HL_runPremiumPlanner = function () {
        if (getCurrentPlan() !== 'premium') return scrollToPlans('Premium');
        const days = document.getElementById('prem-days')?.value || t('aiDurVal2d1n');
        const budget = document.getElementById('prem-budget')?.value || t('aiBudValStandard');
        const style = document.getElementById('prem-style')?.value || t('aiStyleValHeritage');
        const input = document.getElementById('ai-chat-input');
        const form = document.getElementById('ai-chat-form');
        if (input && form) {
            input.value = t('aiPlannerPrompt', { days, budget, style });
            form.requestSubmit();
        }
    };

    /* ================= 2. BỘ NHIỆM VỤ ĐẶC BIỆT (CHỈ PREMIUM) ================= */
    function renderPremiumMissionsSection() {
        const exploreContainer = document.querySelector('#explore .container');
        if (!exploreContainer) return;

        let wrapper = document.getElementById('premium-special-missions-wrap');
        if (!wrapper) {
            wrapper = document.createElement('div');
            wrapper.id = 'premium-special-missions-wrap';
            wrapper.className = 'mt-12 pt-8 border-t border-white/15 space-y-4';
            exploreContainer.appendChild(wrapper);
        }

        const plan = getCurrentPlan();
        const isPremium = plan === 'premium';
        const completedSpots = (typeof db !== 'undefined' && db && db.passport && Array.isArray(db.passport.completedSpots))
            ? db.passport.completedSpots : [];

        wrapper.innerHTML = `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                    <span class="text-[11px] font-extrabold uppercase tracking-widest bg-[#F3C68F] text-[#0D3322] px-3 py-1 rounded-full">
                        <i class="fa-solid fa-crown mr-1"></i> ${t('missionsBadge')}
                    </span>
                    <h3 class="font-serif text-xl sm:text-2xl font-bold text-white mt-2">
                        ${t('missionsTitle')}
                    </h3>
                </div>
                ${!isPremium ? `<button type="button" onclick="window.HL_scrollToPlans('Premium')" class="bg-[#F3C68F] text-[#0D3322] px-4 py-2 rounded-xl text-xs font-extrabold shrink-0">${t('missionsUpgradeBtn')}</button>` : ''}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                ${PREMIUM_SPECIAL_MISSIONS.map(m => {
                    const doneCount = m.spots.filter(id => completedSpots.includes(id)).length;
                    const finished = doneCount >= m.spots.length;
                    return `
                        <div class="rounded-2xl p-4 border ${isPremium ? 'bg-white/10 border-[#F3C68F]/50' : 'bg-black/30 border-white/10 opacity-75'} flex flex-col justify-between gap-3">
                            <div class="space-y-1.5">
                                <div class="flex items-center justify-between">
                                    <span class="text-2xl">${m.icon}</span>
                                    <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${isPremium ? 'bg-[#F3C68F] text-[#0D3322]' : 'bg-white/15 text-cream'}">
                                        ${isPremium ? t('missionsBonusPts', { pts: m.bonusPts }) : t('missionsLockedTag')}
                                    </span>
                                </div>
                                <h4 class="font-bold text-white text-sm">${t(m.titleKey)}</h4>
                                <p class="text-[11px] text-cream/80 leading-relaxed">${t(m.descKey)}</p>
                            </div>
                            <div class="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                                <span class="text-[#F3C68F] font-bold">${t('missionsProgress', { done: doneCount, total: m.spots.length })}</span>
                                ${isPremium
                                    ? `<span class="font-bold ${finished ? 'text-emerald-400' : 'text-white'}">${finished ? t('missionsDone') : t('missionsOpen')}</span>`
                                    : `<button type="button" onclick="window.HL_scrollToPlans('Premium')" class="underline text-[#F3C68F] font-bold">${t('missionsUnlockLink')}</button>`
                                }
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    /* ================= 3. KHÓA / MỞ ĐIỂM QR QUEST THEO GÓI ================= */
    function applyExploreEntitlements() {
        const plan = getCurrentPlan();
        const isFree = plan === 'free';
        if (typeof spotsData === 'undefined' || !Array.isArray(spotsData)) return;

        const filteredSpots = spotsData.filter(spot =>
            typeof currentExploreFilter === 'undefined' || currentExploreFilter === 'all' || spot.category === currentExploreFilter
        );
        const cards = document.querySelectorAll('#explore-grid .explore-card');

        filteredSpots.forEach((spot, i) => {
            const card = cards[i];
            if (!card) return;

            card.classList.remove('opacity-75');
            card.querySelectorAll('.hl-lock-pill').forEach(el => el.remove());

            const lockedForFree = isFree && !FREE_ALLOWED_SPOTS.includes(spot.id);
            if (lockedForFree) {
                card.classList.add('opacity-75');
                const imgBox = card.querySelector('div > div');
                if (imgBox) {
                    imgBox.insertAdjacentHTML('beforeend', `
                        <span class="hl-lock-pill absolute inset-0 bg-black/55 flex items-center justify-center text-center p-3">
                            <span class="bg-[#F3C68F] text-[#0D3322] text-[11px] font-extrabold px-3 py-1.5 rounded-full shadow">
                                <i class="fa-solid fa-lock mr-1"></i> ${t('spotLockBadge')}
                            </span>
                        </span>
                    `);
                }
                card.onclick = (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    scrollToPlans('Plus');
                };
            } else {
                card.onclick = () => {
                    if (typeof window.openPlaceDetail === 'function') {
                        window.openPlaceDetail(spot.id);
                    }
                };
            }
        });
    }

    /* ================= 4. PHÂN QUYỀN HỘ CHIẾU SỐ & ĐỐI TÁC ================= */
    function applyPassportEntitlements() {
        const plan = getCurrentPlan();

        document.getElementById('prem-exclusive-badge')?.remove();
        document.getElementById('prem-vip-perk')?.remove();

        const bContainer = document.getElementById('badges-container');
        if (bContainer) {
            const isPrem = plan === 'premium';
            const pts = (typeof db !== 'undefined' && db && db.passport) ? Number(db.passport.points || 0) : 0;
            const unlocked = isPrem && pts >= 80;
            const subText = isPrem
                ? (unlocked ? t('royalBadgeUnlocked') : t('royalBadgeNeedPts'))
                : t('royalBadgeLocked');

            bContainer.insertAdjacentHTML('beforeend', `
                <div id="prem-exclusive-badge" class="col-span-2 sm:col-span-4 p-3 rounded-xl border ${isPrem ? 'bg-[#0D3322] text-cream border-[#F3C68F]' : 'bg-white/50 border-dashed border-[#0D3322]/30'} flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                        <span class="text-2xl">💎</span>
                        <div>
                            <div class="font-bold text-xs ${isPrem ? 'text-[#F3C68F]' : 'text-[#0D3322]'}">
                                ${t('royalBadgeTitle')}
                            </div>
                            <div class="text-[11px] ${isPrem ? 'text-cream/85' : 'text-black/70'}">
                                ${subText}
                            </div>
                        </div>
                    </div>
                    ${!isPrem ? `<button type="button" onclick="window.HL_scrollToPlans('Premium')" class="bg-[#0D3322] text-[#F3C68F] px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0">${t('upgradeShortBtn')}</button>` : ''}
                </div>
            `);
        }

        const rContainer = document.getElementById('rewards-container');
        if (rContainer) {
            if (plan === 'free') {
                rContainer.querySelectorAll('button').forEach(btn => {
                    if (btn.closest('#prem-vip-perk')) return;
                    btn.outerHTML = `<button type="button" onclick="window.HL_scrollToPlans('Plus')" class="bg-[#F3C68F] text-[#0D3322] px-3 py-1 rounded-lg text-[11px] font-extrabold"><i class="fa-solid fa-lock mr-1"></i> ${t('unlockPlusBtn')}</button>`;
                });
            }
            if (plan === 'premium') {
                const bookingLabel = t('vipPerkBookingLabel').replace(/'/g, "\\'");
                rContainer.insertAdjacentHTML('beforeend', `
                    <div id="prem-vip-perk" class="sm:col-span-2 p-3.5 rounded-xl border-2 border-[#0D3322] bg-[#0D3322] text-cream flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                            <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#F3C68F] text-[#0D3322]">${t('vipPerkTag')}</span>
                            <div class="font-bold text-white mt-1">${t('vipPerkTitle')}</div>
                        </div>
                        <button type="button" onclick="applyRewardToBooking('PREMIUM-VIP', '${bookingLabel}')" class="bg-[#F3C68F] text-[#0D3322] px-3.5 py-2 rounded-lg text-[11px] font-extrabold shrink-0">
                            ${t('vipPerkBtn')}
                        </button>
                    </div>
                `);
            }
        }
    }

    /* ================= 5. ĐỒNG BỘ TỨC THÌ TOÀN BỘ GIAO DIỆN ================= */
    function applyAllEntitlementsNow() {
        applyExploreEntitlements();
        applyPassportEntitlements();
        renderPremiumMissionsSection();
        updateAiQuotaBadge();
        renderPremiumAiPlannerBar();
        renderCmsEntitlementStatus();
    }

    function scheduleEntitlementSync() {
        if (syncTimer) clearTimeout(syncTimer);
        syncTimer = setTimeout(() => {
            if (isSyncing) return;
            isSyncing = true;
            try {
                applyAllEntitlementsNow();
            } finally {
                isSyncing = false;
            }
        }, 0);
    }

    function getPlanButtonLabel(planId) {
        if (planId === 'free') return t('cmsPlanFree');
        if (planId === 'plus') return t('cmsPlanPlus');
        return t('cmsPlanPremium');
    }

    function hookExistingFunctions() {
        const fnNames = [
            'setLanguage',
            'applyLanguage',
            'applyI18N',
            'applyManualTranslations',
            'openPlaceDetail',
            'handleAiChatSubmit',
            'renderExploreGrid',
            'renderPassport',
            'renderPlans',
            'choosePlan'
        ];

        fnNames.forEach(name => {
            const orig = window[name];
            if (typeof orig !== 'function' || orig._hlWrapped) return;

            const wrapped = function (...args) {
                if (name === 'openPlaceDetail') {
                    const spotId = args[0];
                    if (getCurrentPlan() === 'free' && !FREE_ALLOWED_SPOTS.includes(spotId)) {
                        scrollToPlans('Plus');
                        return;
                    }
                }
                if (name === 'handleAiChatSubmit' && args[0]) {
                    const e = args[0];
                    if (getCurrentPlan() === 'free') {
                        const used = getAiUsageToday();
                        if (used >= FREE_DAILY_AI_LIMIT) {
                            if (typeof e.preventDefault === 'function') e.preventDefault();
                            scrollToPlans(t('aiPlusUnlimitedReq'));
                            return;
                        }
                        const input = document.getElementById('ai-chat-input');
                        if (input && input.value.trim()) {
                            incrementAiUsage();
                        }
                    }
                }
                if (name === 'choosePlan' && args[0]) {
                    persistPlan(args[0]);
                }

                const res = orig.apply(this, args);
                scheduleEntitlementSync();
                return res;
            };
            wrapped._hlWrapped = true;
            window[name] = wrapped;
        });
    }

    /* ================= 6. 3 NÚT PHÂN QUYỀN GÓI TRONG CMS ================= */
    function renderCmsEntitlementStatus() {
        const bar = document.getElementById('cms-entitlement-bar');
        if (!bar) return;

        const plan = getCurrentPlan();
        const planUpper = plan.toUpperCase();
        const used = getAiUsageToday();
        const limitText = plan === 'free'
            ? t('cmsFreeLimit', { limit: FREE_DAILY_AI_LIMIT })
            : t('cmsUnlimited');

        const plans = [
            { id: 'free', label: t('cmsPlanFree') },
            { id: 'plus', label: t('cmsPlanPlus') },
            { id: 'premium', label: t('cmsPlanPremium') }
        ];

        bar.innerHTML = `
            <div class="bg-white p-5 rounded-3xl shadow-lg border border-[#0D3322]/15 space-y-4 text-xs">
                <div class="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <span class="font-extrabold text-[#0D3322] uppercase">${t('cmsTitle')}</span>
                        <span id="hl-cms-active-badge" class="ml-2 bg-[#0D3322] text-[#F3C68F] px-3 py-1 rounded-full font-black">${planUpper}</span>
                    </div>
                    <div class="text-black/75 font-semibold">
                        ${t('cmsAiToday', { used, limitText })}
                    </div>
                </div>

                <div class="flex flex-wrap gap-2">
                    ${plans.map(item => {
                        const active = plan === item.id;
                        return `
                            <button type="button" data-hl-plan-btn="${item.id}" onclick="window.HL_cmsSetPlan('${item.id}')"
                                class="px-4 py-2 rounded-xl font-extrabold transition ${
                                    active
                                        ? 'bg-[#0D3322] text-[#F3C68F] ring-2 ring-[#A3E635]'
                                        : 'bg-cream text-[#0D3322] border border-[#0D3322]/25 hover:bg-[#0D3322]/10'
                                }">
                                ${item.label} ${active ? '✓' : ''}
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    function updateCmsButtonsVisual(planId) {
        const activePlan = normalizePlan(planId) || getCurrentPlan();
        const badge = document.getElementById('hl-cms-active-badge');
        if (badge) badge.textContent = activePlan.toUpperCase();

        document.querySelectorAll('[data-hl-plan-btn]').forEach(btn => {
            const btnPlan = btn.getAttribute('data-hl-plan-btn');
            const isSelected = btnPlan === activePlan;
            const baseLabel = getPlanButtonLabel(btnPlan);

            btn.textContent = `${baseLabel} ${isSelected ? '✓' : ''}`.trim();
            btn.className = `px-4 py-2 rounded-xl font-extrabold transition ${
                isSelected
                    ? 'bg-[#0D3322] text-[#F3C68F] ring-2 ring-[#A3E635]'
                    : 'bg-cream text-[#0D3322] border border-[#0D3322]/25 hover:bg-[#0D3322]/10'
            }`;
        });
    }

    window.HL_cmsSetPlan = function (planId) {
        const nextPlan = persistPlan(planId);
        updateCmsButtonsVisual(nextPlan);
        applyAllEntitlementsNow();

        if (typeof showNotice === 'function') {
            showNotice(t('cmsPlanSwitched', { plan: nextPlan.toUpperCase() }));
        }
    };

    window.HL_scrollToPlans = scrollToPlans;
    window.HL_refreshEntitlementsI18n = applyAllEntitlementsNow;

    function watchLiveDomChanges() {
        if (typeof MutationObserver === 'undefined' || !document.body) return;
        const observer = new MutationObserver((mutations) => {
            if (isSyncing) return;
            for (const m of mutations) {
                if (m.type === 'attributes' && m.attributeName === 'lang') {
                    scheduleEntitlementSync();
                    return;
                }
                for (const node of m.addedNodes) {
                    if (node.nodeType !== 1) continue;
                    if (node.id === 'cms-entitlement-bar' || (node.querySelector && node.querySelector('#cms-entitlement-bar'))) {
                        renderCmsEntitlementStatus();
                        return;
                    }
                    if (node.id === 'ai-chat-messages' || (node.querySelector && node.querySelector('#ai-chat-messages'))) {
                        updateAiQuotaBadge();
                        renderPremiumAiPlannerBar();
                        return;
                    }
                }
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    window.addEventListener('storage', (ev) => {
        if (ev.key === 'huelocal_passport' || ev.key === 'huelocal_lang' || ev.key === 'lang') {
            activePlanCache = null;
            applyAllEntitlementsNow();
        }
    });

    function initEntitlements() {
        hookExistingFunctions();
        watchLiveDomChanges();
        applyAllEntitlementsNow();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEntitlements);
    } else {
        initEntitlements();
    }
})();
