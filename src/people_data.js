/* ===== 사람·영향·네트워크 데이터 (v4) =====
 출처 규칙: report.md / data.js 엣지 라벨, palantir_links.json, 또는 아래 URL(2026-09 확인 시점의 공개 출처).
 URL이 없는 항목은 쓰지 않음. 근거가 없으면 화면에서 '미확인'. 위키백과는 2차 출처로 표기. */
const WP='https://en.wikipedia.org/wiki/';
const TC21='https://techcrunch.com/2021/03/02/atomic-which-only-funds-the-startups-it-launches-just-closed-its-newest-fund-with-260-million/';
/* 이끄는 사람: id -> [[이름, 역할, 그래프 허브 id|null, 출처 URL]] */
const LEADERS={
 spacex:[['Elon Musk','창업·CEO·CTO','musk',WP+'SpaceX'],['Gwynne Shotwell','사장·COO',null,WP+'SpaceX']],
 palantir:[['Alex Karp','CEO·공동창업','karp',WP+'Palantir'],['Peter Thiel','공동창업·회장','thiel',WP+'Palantir']],
 nvidia:[['Jensen Huang','공동창업·사장·CEO','huang',WP+'Nvidia']],
 anduril:[['Brian Schimpf','CEO·공동창업',null,'https://www.anduril.com/anduril-leadership'],['Palmer Luckey','공동창업','luckey','https://www.anduril.com/anduril-leadership'],['Trae Stephens','회장·공동창업 (FF 파트너)',null,'https://www.anduril.com/anduril-leadership']],
 samsung:[['이재용 (Lee Jae-yong)','회장',null,WP+'Samsung_Electronics'],['전영현 (Jun Young-hyun)','부회장·DS부문 CEO',null,WP+'Samsung_Electronics']],
 oracle:[['Larry Ellison','회장·CTO·공동창업',null,WP+'Oracle_Corporation'],['Clay Magouyrk · Mike Sicilia','공동 CEO',null,WP+'Oracle_Corporation']],
 tesla:[['Elon Musk','CEO','musk',WP+'Tesla,_Inc.'],['Robyn Denholm','이사회 의장',null,WP+'Tesla,_Inc.']],
 archer:[['Adam Goldstein','CEO·공동창업',null,WP+'Archer_Aviation'],['Brett Adcock','공동창업',null,WP+'Archer_Aviation']],
 skh:[['곽노정 (Kwak Noh-jung)','대표이사 사장(CEO)',null,'https://news.skhynix.co.kr/2026-new-year-message/']],
 anthropic:[['Dario Amodei','CEO·공동창업',null,WP+'Anthropic'],['Daniela Amodei','사장·공동창업',null,WP+'Anthropic']],
 hd:[['이상균 · 금석호','HD현대중공업 각자대표(부회장·사장)',null,'http://www.haesanews.com/news/articleView.html?idxno=146746'],['정기선','지주 HD한국조선해양 회장',null,'https://www.hd-ksoe.com/kr/investors/governance/directorate/board-directors/contents']],
 openai:[['Sam Altman','CEO',null,WP+'OpenAI'],['Greg Brockman','사장',null,WP+'OpenAI'],['Elon Musk','공동창업 (이후 소송)','musk',WP+'OpenAI']],
 ondas:[['Eric Brock','창업자·회장·CEO',null,'https://www.ondas.com/leadership']],
 veri:[['Ryan Steelberg','공동창업·CEO·이사회 의장',null,'https://investors.veritone.com/corporate-governance/board-of-directors']],
 pdyn:[['Ben Wolff','CEO·이사',null,'https://www.palladyneai.com/about-palladyne-ai/ben-wolff/']],
 coreweave:[['Michael Intrator','CEO·공동창업',null,WP+'CoreWeave']],
 nebius:[['Arkady Volozh','CEO',null,WP+'Nebius_Group']],
 intel:[['Lip-Bu Tan','CEO',null,WP+'Intel']],
 nokia:[['Justin Hotard','사장·CEO',null,WP+'Nokia']],
 naver:[['이해진 (Lee Hae-jin)','창업자·의장',null,WP+'Naver_Corporation'],['최수연 (Choi Soo-yeon)','CEO',null,WP+'Naver_Corporation']],
 lges:[['김동명','대표이사 사장',null,'https://www.newspim.com/news/view/20260320000273']],
 generalmatter:[['Scott Nolan','CEO·공동창업',null,WP+'General_Matter']],
 crusoe:[['Chase Lochmiller','CEO·공동창업',null,'https://www.globenewswire.com/news-release/2026/09/17/3364326/0/en/crusoe-raises-3-9-billion-series-f-for-its-vertically-integrated-ai-infrastructure-platform.html'],['Cully Cavness','사장·공동창업',null,'https://www.crusoe.ai/about/leadership']],
 scale:[['Francis deSouza','CEO (2026-07 임명, 위키백과 인용)',null,WP+'Scale_AI'],['Alexandr Wang','공동창업',null,WP+'Scale_AI']],
 neuralink:[['Elon Musk','공동창업·임원 (SEC Form D)','musk','https://www.sec.gov/Archives/edgar/data/1708503/000170850325000003/primary_doc.xml'],['Jared Birchall','임원·이사 (SEC Form D)',null,'https://www.sec.gov/Archives/edgar/data/1708503/000170850325000003/primary_doc.xml']],
 boring:[['Elon Musk','창업','musk','https://en.wikipedia.org/wiki/The_Boring_Company'],['Steve Davis','임원 (SEC Form D)',null,'https://www.sec.gov/Archives/edgar/data/1737630/000173763026000003/primary_doc.xml'],['Jared Birchall','임원·이사 (SEC Form D)',null,'https://www.sec.gov/Archives/edgar/data/1737630/000173763026000003/primary_doc.xml']],
 polymarket:[['Shayne Coplan','창업·CEO·이사 (SEC Form D)',null,'https://www.sec.gov/Archives/edgar/data/2041378/000204137825000003/primary_doc.xml']],
 paypal:[['Enrique Lores','사장·CEO',null,WP+'PayPal'],['Peter Thiel','공동창업 (Confinity)','thiel',WP+'PayPal'],['Elon Musk','공동창업 (X.com)','musk',WP+'PayPal']],
 figure:[['Brett Adcock','창업·CEO·이사 (SEC Form D)',null,'https://www.sec.gov/Archives/edgar/data/2014185/000149315224009735/primary_doc.xml'],['Colby Adcock','이사 (SEC Form D)',null,'https://www.sec.gov/Archives/edgar/data/2014185/000149315224009735/primary_doc.xml']],
 saronic:[['Dino Mavrookas','공동창업·CEO',null,'https://www.saronic.com/team']],
 armada:[['Dan Wright','공동창업·CEO',null,'https://www.armada.ai/blog/armada-230m-series-b-johnson-controls-galleon-edge-ai']],
 method:[['Sam Jones','공동창업·CEO',null,'https://www.prnewswire.com/news-releases/method-security-raises-26-million-to-build-autonomous-systems-for-american-cyber-resilience-302620469.html'],['Sean Hacker','공동창업·CTO',null,'https://www.prnewswire.com/news-releases/method-security-raises-26-million-to-build-autonomous-systems-for-american-cyber-resilience-302620469.html'],['Daniel Kelly','공동창업·President',null,'https://www.prnewswire.com/news-releases/method-security-raises-26-million-to-build-autonomous-systems-for-american-cyber-resilience-302620469.html']],
 nominal:[['Cameron McCord','공동창업·CEO',null,'https://finance.yahoo.com/news/nominal-valued-1b-founders-fund-150000425.html']],
 varda:[['Will Bruey','CEO·공동창업',null,WP+'Varda_Space_Industries'],['Delian Asparouhov','사장·공동창업',null,WP+'Varda_Space_Industries']],
 hadrian:[['Chris Power','창업·CEO',null,'https://www.hadrian.co/blog/series-c']],
 substrate:[['James Proud','창업·CEO',null,'https://substrate.com/news']],
 anello:[['Mario Paniccia','CEO·공동창업',null,'https://www.anellophotonics.com/anello-photonics-secures-series-b-funding']],
 openlight:[['Adam Carter','CEO',null,'https://openlightphotonics.com/newsroom/openlight-raises-34m-series-a-to-scale-next-gen-integrated-photonics-for-ai-data-centers']],
 erebor:[['Palmer Luckey','창업자·이사 (SEC Form D)','luckey','https://www.sec.gov/Archives/edgar/data/2134781/000213478126000001/primary_doc.xml'],['Owen Rapaport','CEO·이사 (SEC Form D)',null,'https://www.sec.gov/Archives/edgar/data/2134781/000213478126000001/primary_doc.xml'],['Jacob Hirshman','임원·이사 (SEC Form D)',null,'https://www.sec.gov/Archives/edgar/data/2134781/000213478126000001/primary_doc.xml'],['Joe Lonsdale','이사 (SEC Form D)',null,'https://www.sec.gov/Archives/edgar/data/2134781/000213478126000001/primary_doc.xml']],
 hyundai:[['정의선 (Chung Eui-sun)','회장',null,WP+'Hyundai_Motor_Group']],
 lgcns:[['현신균','대표 (2026-03 연임, 임기 2029-03)',null,'https://m.sedaily.com/article/20023203']],
 kt:[['박윤영','대표이사 (2026-03-31 취임)',null,'https://www.yna.co.kr/view/AKR20260331097901017']],
 twg:[['Mark Walter','CEO·공동회장·창업',null,WP+'TWG_Global'],['Thomas Tull','공동회장',null,WP+'TWG_Global']],
 hims:[['Andrew Dudum','CEO·공동창업 (Atomic 파트너)','dudum',WP+'Hims_%26_Hers_Health'],['Jack Abraham','Atomic 창업자·CEO · Hims를 Atomic에서 인큐베이팅',null,TC21]],
 rxrx:[['Chris Gibson','공동창업·CEO',null,WP+'Recursion_Pharmaceuticals']],
 tem:[['Eric Lefkofsky','창업·CEO · Class A 24.0% (SC 13G/A)',null,'https://investors.tempus.com/static-files/6c0c5609-d744-487f-b608-0aae0e281650']],
 ibrx:[['Patrick Soon-Shiong','창업·회장·CEO · 약 62.5~64.8% (DEF 14A·SC 13D/A)',null,'https://www.sec.gov/Archives/edgar/data/1326110/000132611026000050/def14a2026427.htm']],
 abcl:[['Carl Hansen','공동창업·CEO',null,WP+'AbCellera']],
 inkt:[['Jennifer Buell','CEO',null,'https://investor.minktherapeutics.com/corporate-governance/management']],
 bfly:[['Jonathan Rothberg','창업자',null,WP+'Butterfly_Network'],['Joseph DeVivo','사장·CEO',null,WP+'Butterfly_Network']],
 leu:[['Amir Vexler','사장·CEO',null,WP+'Centrus_Energy']],
 hii:[['Christopher Kastner','사장·CEO',null,WP+'Huntington_Ingalls_Industries']],
 voyager:[['Dylan Taylor','창업·회장·CEO',null,WP+'Voyager_Technologies']],
 rcat:[['Jeff Thompson','창업자·회장·CEO',null,'https://ir.redcatholdings.com/company-information/management-team']],
 xe:[['Clay Sell','CEO',null,WP+'X-energy'],['Kam Ghaffarian','창업자·회장',null,WP+'X-energy']],
 bbai:[['Kevin McAleenan','CEO (2025-01 임명)',null,'https://bigbear.ai/newsroom/kevin-mcaleenan-appointed-ceo-of-bigbear-ai/']],
 asts:[['Abel Avellan','창업·회장·CEO · Class A 20.8%·의결권 약 72% (SC 13D/A 발췌)',null,'https://www.stocktitan.net/sec-filings/ASTS/schedule-13d-a-ast-space-mobile-inc-amended-major-shareholder-report-ee3e7a406642.html']],
 rklb:[['Peter Beck','창업·CEO·CTO · 지분 7.51% (SC 13D/A 발췌)',null,'https://www.stocktitan.net/sec-filings/RKLB/schedule-13d-a-rocket-lab-corp-amended-major-shareholder-report-5ee0eaa2bf4f.html']],
 apld:[['Wes Cummins','공동창업·회장·CEO · 지분 7.6% (SC 13D/A 발췌, 일부 질권)',null,'https://www.stocktitan.net/sec-filings/APLD/schedule-13d-a-applied-digital-corp-amended-major-shareholder-report-57b8ac7d5c42.html']],
 amazon:[['Andy Jassy','사장·CEO',null,WP+'Amazon_(company)'],['Jeff Bezos','창업자·집행 의장',null,WP+'Amazon_(company)']],
 /* 허브(조직) · 드로어 인물 목록용 */
 ff:[['Peter Thiel','공동창업','thiel',WP+'Founders_Fund'],['Ken Howery · Luke Nosek','공동창업',null,WP+'Founders_Fund']],
 atomic:[['Jack Abraham','창업자·CEO·매니징 파트너',null,TC21],['Andrew Dudum','파트너','dudum',TC21]],
 rotem:[['이용배 (Lee Yong-bae)','대표이사·회장 (MarketScreener 2차 · DART 1차 미확인)',null,'https://www.marketscreener.com/quote/stock/HYUNDAI-ROTEM-COMPANY-15672034/company/']],
 cohr:[['Jim Anderson','CEO·이사 (2024-06-03~)',null,'https://www.coherent.com/news/press-releases/coherent-appoints-jim-anderson-as-chief-executive-officer']],
 lite:[['Michael Hurlston','사장·CEO·이사 (2025-02-07~)',null,'https://investor.lumentum.com/financial-news-releases/news-details/2025/Lumentum-Announces-Leadership-Transition/default.aspx']],
 satl:[['Emiliano Kargieman','공동창업·CEO (Class B 전량 보유)',null,'https://www.sec.gov/Archives/edgar/data/1874315/000187431526000013/satl-20251231.htm']],
 joby:[['JoeBen Bevirt','창업·CEO·최고설계자 · 지분 9.40% (DEF 14A)',null,'https://www.sec.gov/Archives/edgar/data/1819848/000181984826000313/joby-20260421.htm'],['Paul Sciarra','집행 의장·최초 외부 투자자 · 5.76% (DEF 14A)',null,'https://www.sec.gov/Archives/edgar/data/1819848/000181984826000313/joby-20260421.htm']],
 micron:[['Sanjay Mehrotra','의장·CEO (Micron 리더십)',null,'https://www.micron.com/about/company/leadership']],
 tmobile:[['Srini Gopalan','사장·CEO (2025-11-01~)',null,'https://www.t-mobile.com/our-story/executive-leadership-team/srini-gopalan']],
 united:[['Scott Kirby','CEO·이사 (2020~)',null,'https://www.sec.gov/Archives/edgar/data/100517/000110465926040467/tmb-20260519xdef14a.htm']]
};
const A16LIST='https://a16z.com/investment-list/',AD='https://a16z.com/american-dynamism/',NAUTP='https://www.sec.gov/Archives/edgar/data/1808805/000180880526000023/nautilusdef14a20260617a.htm',FORT='https://fortune.com/2026/08/17/andreessen-horowitz-boards-ai-trump-databricks-fivetran/',PCAST='https://www.whitehouse.gov/releases/2026/03/president-trump-announces-appointments-to-presidents-council-of-advisors-on-science-and-technology/',NARYA='https://techcrunch.com/2020/01/09/hillbilly-elegy-author-j-d-vance-has-raised-93-million-for-his-own-midwestern-venture-fund/';
/* 리포트 엣지 외에, 링크를 확인한 추가 영향 관계: 회사 id -> [[허브 인물 id, 유형, 설명, URL]] */
const INFL_EX={
 spacex:[['sacks','투자','엔젤 투자자 · 위키백과 Sacks 항목의 엔젤 투자 목록에 SpaceX 포함 (2차 출처)',WP+'David_O._Sacks']],
 palantir:[['sacks','투자','엔젤 투자자 · 위키백과 Sacks 항목의 엔젤 투자 목록에 Palantir 포함 (2차 출처)',WP+'David_O._Sacks']],
 anduril:[['vance','투자','개인 투자자 · 리포트 §4, Business Insider 2024-11 보도','https://www.businessinsider.com/startups-jd-vance-invested-in-venture-capital-narya-peter-thiel-2024-11'],['e8vc','투자','8vc.com/companies/anduril 포트폴리오','https://www.8vc.com/companies/anduril']],
 generalmatter:[['thiel','이사회','이사회 멤버 · 위키백과 General Matter 항목 infobox (2차 출처)',WP+'General_Matter']],
 erebor:[['ff','투자','Founders Fund·8VC 후원 · Business Insider 2025-07, Reuters(FT 인용)','https://www.businessinsider.com/palmer-luckey-erebor-bank-executives-list-2025-7'],['e8vc','투자','8VC 후원 · Business Insider 2025-07','https://www.businessinsider.com/palmer-luckey-erebor-bank-executives-list-2025-7']],
 hadrian:[['ff','투자','부분확인 · 회사 시리즈C 발표·2차 보도: 시드부터 투자, 2025-07 시리즈C 공동 리드', 'https://www.hadrian.co/blog/series-c']],
 substrate:[['ff','투자','General Catalyst 투자 스토리·Substrate News(2025-10) Founders Fund·GC','https://www.generalcatalyst.com/stories/our-investment-in-substrate']],
 anello:[['lmt','투자','Series B 공동 리드 · Lockheed Martin Ventures(회사 IR 2024-11-18)','https://www.anellophotonics.com/anello-photonics-secures-series-b-funding']],
 openlight:[['snps','계보','Synopsys 스핀아웃(회사 Series A IR 2025-08)','https://openlightphotonics.com/newsroom/openlight-raises-34m-series-a-to-scale-next-gen-integrated-photonics-for-ai-data-centers']],
 armada:[['ff','투자','Series A(2023-12, $5,500만+) 리드 · SpaceNews·BusinessWire. Series B(2026-05)는 기존 투자자(공동리드 아님, 회사 블로그·CNBC)','https://spacenews.com/startup-raises-55-million-for-portable-starlink-dedicated-data-centers/'],['e8vc','투자','Series A(2023-12) 참여 투자자로 열거 · SpaceNews','https://spacenews.com/startup-raises-55-million-for-portable-starlink-dedicated-data-centers/']],
 saronic:[['e8vc','투자','8vc.com/companies/saronic · Fund IV','https://www.8vc.com/companies/saronic']],
 method:[['a16z','투자','Seed 리드 · Seed+Series A 합산 $26M (2025-11 PR Newswire·Axios)','https://www.prnewswire.com/news-releases/method-security-raises-26-million-to-build-autonomous-systems-for-american-cyber-resilience-302620469.html']],
 nominal:[['ff','투자','Series B-2 $80M 리드 · 가치 $10억 (2026-03 GlobeNewswire)','https://finance.yahoo.com/news/nominal-valued-1b-founders-fund-150000425.html']]
};
/* 인물 ↔ 인물 (공개 출처 확인분) */
const PEOPLE_NET={
 marc:[['horowitz','a16z 공동창업 (1인 공동 GP)',WP+'Andreessen_Horowitz'],['thiel','Narya Capital(Vance 펀드)·Atomic 공동 초기 투자자',NARYA],['vance','Narya Capital 투자자',NARYA],['sacks','PCAST: Sacks 공동의장·Andreessen 위원',PCAST],['kratsios','PCAST 공동의장',PCAST],['huang','PCAST 위원(Huang·Andreessen 동시 임명)',PCAST],['krishnan','a16z GP였던 Krishnan → 백악관 (위키백과)',WP+'Sriram_Krishnan']],
 horowitz:[['marc','a16z 공동창업',WP+'Andreessen_Horowitz']],
 krishnan:[['sacks','백악관 AI 실행계획 공동 집필 (News18, 2차)','https://www.news18.com/tech/another-indian-origin-techie-to-get-the-big-job-google-openai-anthropic-ai-safety-body-ceo-could-be-sriram-krishnan-10352083.html'],['marc','전 a16z GP (2021~2024 말)',WP+'Sriram_Krishnan']],
 thiel:[['kratsios','Thiel Capital 수석·비서실장(2014–2017) 출신','https://www.commerce.senate.gov/wp-content/uploads/media/doc/Kratsios%20SQ%20Redacted.pdf'],['vance','Mithril 근무 → Narya Capital(2019) 공동창업 시 틸 등이 후원','https://www.axios.com/2020/01/09/jd-vance-venture-capital-fund-ohio-silicon-valley-peter-thiel'],['sacks','PayPal 초대 COO · 틸과 공저(The Diversity Myth, 1995)',WP+'David_O._Sacks'],['dudum','Atomic 파트너(틸은 Atomic 초기 투자자)',TC21]],
 musk:[['thiel','PayPal 공동창업 · X.com(머스크)·Confinity(틸) 2000 합병 (리포트)',WP+'PayPal'],['sacks','PayPal Mafia · 위키백과(NYT 인용): 머스크·틸의 오랜 동료',WP+'David_O._Sacks']],
 huang:[['karp','Palantir–NVIDIA 운영 AI 스택 제휴 (리포트)',null],['marc','PCAST 위원 (2026-03, 백악관)',PCAST]],
 karp:[['thiel','Palantir 공동창업자·회장',WP+'Palantir'],['huang','NVIDIA 제휴 (리포트)',null]],
 vance:[['thiel','Mithril 근무 · Narya Capital 후원','https://www.axios.com/2020/01/09/jd-vance-venture-capital-fund-ohio-silicon-valley-peter-thiel'],['sacks','2022 상원 후보 지원 행사에 함께 (위키백과)',WP+'David_O._Sacks']],
 sacks:[['thiel','PayPal 동료 · 공저(1995)',WP+'David_O._Sacks'],['musk','PayPal Mafia (위키백과)',WP+'David_O._Sacks'],['vance','2022 상원 후보 지원 행사 (위키백과)',WP+'David_O._Sacks']],
 kratsios:[['thiel','Thiel Capital 수석·비서실장(2014–2017)','https://www.commerce.senate.gov/wp-content/uploads/media/doc/Kratsios%20SQ%20Redacted.pdf']],
 dudum:[['thiel','Atomic 초기 투자자(TechCrunch)',TC21]]
};
PEOPLE_NET.thiel.push(['marc','Narya·Atomic 공동 초기 투자자 (a16z 공동창업)',NARYA]);PEOPLE_NET.vance.push(['marc','Narya Capital 투자자 (a16z 공동창업)',NARYA]);PEOPLE_NET.sacks.push(['marc','PCAST 공동의장 ↔ 위원 Andreessen',PCAST]);PEOPLE_NET.kratsios.push(['marc','PCAST 공동의장 ↔ 위원 Andreessen',PCAST]);
const NYT_THIEL='https://www.nytimes.com/2024/07/27/us/politics/peter-thiel-trump-jd-vance.html',HEG_NOM='https://www.congress.gov/nomination/119th-congress/11/7',HEG_VOTE='https://www.congress.gov/congressional-record/volume-171/issue-15',MERID='https://www.bloomberg.com/news/articles/2026-09-30/hegseth-picks-musk-luckey-gingrich-for-warfare-research-unit';
PEOPLE_NET.trump=[['vance','미국 부통령',WP+'JD_Vance'],['hegseth','국방장관 지명·상원 인준 2025-01-24 (51–50)',HEG_NOM],['thiel','2016 RNC 연설과 100만 달러+ 기부. 2024년 밴스 지명을 사적으로 권하고 본인 기부는 유보한다고 말함',NYT_THIEL]];
PEOPLE_NET.hegseth=[['trump','대통령 지명, 상원 인준',HEG_NOM],['vance','인준 표결에서 부통령이 가결표',HEG_VOTE],['musk','Project Meridian을 Musk·Luckey·Gingrich가 이끈다고 2026-09-30 발표 (Bloomberg, 단일 보도)',MERID]];
PEOPLE_NET.vance.push(['trump','부통령',WP+'JD_Vance'],['hegseth','국방장관 인준 가결표',HEG_VOTE]);
PEOPLE_NET.thiel.push(['trump','2016 지지 연설·기부, 2024 밴스 지명 권유(기부는 유보 보도)',NYT_THIEL]);
PEOPLE_NET.musk.push(['hegseth','Project Meridian (Bloomberg 2026-09-30, 단일 보도)',MERID]);
const LONSDALE_WP=WP+'Joe_Lonsdale',EREBOR_REUTERS='https://www.reuters.com/business/tech-billionaires-led-by-palmer-luckey-launch-new-bank-rival-svb-ft-reports-2025-07-02/',EREBOR_BI='https://www.businessinsider.com/palmer-luckey-erebor-bank-executives-list-2025-7',LONSDALE_8VC='https://www.8vc.com/team/joe-lonsdale';
PEOPLE_NET.lonsdale=[['thiel','Palantir 공동창업 · Clarium 초기 임원 (위키백과)',LONSDALE_WP],['karp','Palantir 공동창업 (위키백과)',LONSDALE_WP]];
PEOPLE_NET.thiel.push(['lonsdale','Palantir 공동창업 · Clarium 초기 임원 (위키백과)',LONSDALE_WP]);
PEOPLE_NET.karp.push(['lonsdale','Palantir 공동창업 (위키백과)',LONSDALE_WP]);
const LUCKEY_WP=WP+'Palmer_Luckey',ANDURIL_WP=WP+'Anduril_Industries',EREBOR_SEC='https://www.sec.gov/Archives/edgar/data/2134781/000213478126000001/primary_doc.xml',WIRED_EREBOR='https://www.wired.com/story/palmer-luckey-joe-lonsdale-bank-erebor/';
PEOPLE_NET.luckey=[['ff','Founders Fund는 Oculus 초기 투자자 · 2014 FF 리트릿에서 Trae Stephens를 만남 (위키백과)',ANDURIL_WP],['lonsdale','Erebor를 함께 추진 (WIRED·Reuters 2025-07)',WIRED_EREBOR],['hegseth','Project Meridian 지목 (Bloomberg 2026-09-30, 단일 보도)',MERID]];
PEOPLE_NET.lonsdale.push(['luckey','Erebor를 함께 추진 (WIRED·Reuters 2025-07)',WIRED_EREBOR]);
PEOPLE_NET.hegseth.push(['luckey','Project Meridian 지목 (Bloomberg 2026-09-30, 단일 보도)',MERID]);
/* 인물 프로필(공개 출처 확인분) */
const PROFILE={
 marc:{role:'a16z 공동창업·GP · Netscape 공동창업 · 2026-03 PCAST 위원 · Narya Capital(Vance)·Atomic 초기 투자 · Nautilus 지분 펀드 GP(관리 멤버)',src:[WP+'Marc_Andreessen',PCAST,NARYA,NAUTP]},
 horowitz:{role:'a16z 공동창업·GP · Databricks 이사 · Nautilus 지분 펀드 GP(관리 멤버) · 2024 트럼프 측 기부와 친해리스 슈퍼팩 250만 달러 기부(Fortune)',src:[FORT,NAUTP,WP+'Ben_Horowitz']},
 krishnan:{role:'a16z 제너럴 파트너(2021-02~2024 말) · 백악관 AI 수석 정책고문(2025-01~2026-06-30)',src:[WP+'Sriram_Krishnan','https://techcrunch.com/2024/12/22/sriram-krishnan-named-trumps-senior-policy-advisor-for-ai/']},
 vance:{role:'미국 부통령 · 전 Narya Capital 공동창업(2019, 틸 등 후원) · 전 Mithril 근무 · Anduril 개인 투자',src:['https://www.axios.com/2020/01/09/jd-vance-venture-capital-fund-ohio-silicon-valley-peter-thiel','https://www.businessinsider.com/startups-jd-vance-invested-in-venture-capital-narya-peter-thiel-2024-11']},
 sacks:{role:'PayPal 초대 COO(PayPal Mafia) · Craft Ventures 공동창업 · 엔젤: Facebook·Uber·SpaceX·Palantir · 백악관 AI·암호화폐 차르(2025-01~2026-03), 현 PCAST 공동의장',src:[WP+'David_O._Sacks']},
 kratsios:{role:'Thiel Capital 수석·비서실장(2014–2017) · 미 CTO(2019–21) · 2025-03 OSTP 국장 확정',src:['https://www.whitehouse.gov/releases/2025/03/ostp-press-release/','https://www.commerce.senate.gov/wp-content/uploads/media/doc/Kratsios%20SQ%20Redacted.pdf']},
 dudum:{role:'Hims & Hers CEO·공동창업 · Atomic 파트너 (Wharton 동기 Jack Abraham과 Atomic 창업 기반)',src:['https://techcrunch.com/2021/03/02/atomic-which-only-funds-the-startups-it-launches-just-closed-its-newest-fund-with-260-million/','https://fundraisingfox.com/people/jack-abraham']},
 trump:{role:'미국 대통령 · 2016 Thiel RNC 연설·기부 · 2024 Vance 지명 권유(기부 유보 보도) · Hegseth 국방장관 지명 · 2026-03 PCAST 임명',src:[NYT_THIEL,HEG_NOM,PCAST]},
 hegseth:{role:'국방장관 (상원 인준 2025-01-24, 51–50, Vance 가결표) · Project Meridian에 Musk·Luckey를 지목했다는 Bloomberg 2026-09-30 보도',src:[HEG_NOM,HEG_VOTE,MERID]},
 luckey:{role:'Anduril 공동창업(2017, 위키백과) · Erebor 창업자·이사(SEC Form D) · Oculus VR 창업(2012) → 2014-03 Facebook 20억 달러 인수 → 2017-03 Facebook 퇴사(위키백과) · Project Meridian 지목(Bloomberg 2026-09-30, 단일 보도)',src:[LUCKEY_WP,ANDURIL_WP,EREBOR_SEC,MERID]},
 lonsdale:{role:'Palantir 공동창업(위키백과 2004 · 8VC 바이오 2003) · 2009 퇴사 후 자문·지분은 위키백과 서술, 현재 지분율 미확인 · Clarium 초기 임원 · 8VC(2015) 공동창업·매니징 파트너 · Erebor 본인 투자(Reuters 2025-07-02). 8VC 포트폴리오 Anduril·Saronic은 8vc.com 확인',src:[LONSDALE_WP,LONSDALE_8VC,EREBOR_REUTERS,EREBOR_BI,'https://www.8vc.com/companies/anduril','https://www.8vc.com/companies/saronic']}
};
Object.assign(LEADERS,{
 naut:[['Sujal Patel','공동창업·CEO·이사 (전 Isilon CEO)',null,NAUTP],['Parag Mallick','공동창업·수석과학자·이사 (스탠퍼드 부교수)',null,NAUTP]],
 coinbase:[['Brian Armstrong','공동창업·의장·CEO',null,WP+'Coinbase'],['Fred Ehrsam','공동창업 (2026-03 PCAST 위원)',null,WP+'Coinbase']],
 a16z:[['Marc Andreessen','공동창업·GP','marc',WP+'Andreessen_Horowitz'],['Ben Horowitz','공동창업·GP','horowitz',WP+'Andreessen_Horowitz']],
 a16zad:[['Katherine Boyle','AD 출범(2022) 파트너',null,AD]],
 pcast:[['David Sacks','공동의장','sacks',PCAST],['Michael Kratsios','공동의장','kratsios',PCAST]],
 net:[['Matthew Prince','공동창업·CEO',null,WP+'Cloudflare']]
});
/* a16z 관계 근거(URL): 엣지 라벨과 동일 문구를 써서 중복 표시를 막음 */
Object.assign(INFL_EX,{
 naut:[['a16z','투자','지분 4.9% 보유 (13D/A 2026-09-11, 2026-04 DEF 14A 13.9%에서 감소)','https://www.sec.gov/Archives/edgar/data/1808805/000123191926001165/primary_doc.xml']],
 coinbase:[['a16z','투자','2013 $25M 투자 (위키백과)',WP+'Coinbase']],
 anduril:[...INFL_EX.anduril,['a16z','투자','시리즈H(2026-05) 공동 리드','https://www.anduril.com/news/anduril-announces-usd5b-series-h-raise']],
 spacex:[...INFL_EX.spacex,['a16z','투자','xAI 시리즈B·C 참여 (x.ai)','https://x.ai/news/series-b']],
 erebor:[...INFL_EX.erebor,['a16z','투자','투자 목록 등재 · 신규 라운드는 협의 중 보도','https://www.coindesk.com/business/2026/08/11/crypto-friendly-bank-erebor-in-talks-to-raise-usd1-5-billion-at-usd9-5-billion-valuation-ft']],
 hadrian:[...INFL_EX.hadrian,['a16zad','투자','AD 투자 목록 등재 (a16z.com)',A16LIST]],
 saronic:[...INFL_EX.saronic,['a16zad','투자','AD 투자 목록 등재 (a16z.com)',A16LIST]],
 openai:[['a16z','투자','투자 목록 등재 · Musk 소송 상대 → 하향',A16LIST]]
});
