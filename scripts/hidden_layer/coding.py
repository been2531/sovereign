"""사람이 읽고 정한 부분. 숫자는 facts.py가 뽑은 값과 맞춰 쓴다.
상태는 확인 / 부분확인 / 미확인 셋뿐이다. 근거를 못 대면 미확인으로 둔다.
"""
SEC_UA = "https://www.sec.gov/Archives/edgar/data/"
U = dict(
    pltr_424b4=SEC_UA + "1321655/000119312520258493/d904406d424b4.htm",
    spcx_424b4=SEC_UA + "1181412/000162828026042639/spaceexplorationtechnologi.htm",
    joby_fy21=SEC_UA + "1819848/000095017022004706/joby-20211231.htm",
    hims_8k=SEC_UA + "1773751/000119312520260568/d74354dex991.htm",
    iqt_about="https://www.iqt.org/about",
    iqt_post="https://www.linkedin.com/posts/in-q-tel_iqtat25-activity-7221875718211727360-rIIc",
    iqt_anduril="https://www.iqt.org/portfolio-case-studies/anduril",
    sec_pltr_index="https://data.sec.gov/submissions/CIK0001321655.json",
    usa="https://www.usaspending.gov/award/",
)
USA = lambda piid, tail="_9700_-NONE-_-NONE-": U["usa"] + "CONT_AWD_" + piid + tail

# ---- 6번째 신호: 초기 후원 (정부 연결 자금, Founders Fund·Thiel 인맥 자본) ----
# items: [종류, 누구, 언제, 상태, 한 문장, 출처]
# early: 돈이 들어온 때가 매출·정부 계약보다 앞이었나. v = 예 / 아니오 / 모름
ORIGIN = {
 'palantir': dict(
   items=[
    ['정부 초기 자금', 'In-Q-Tel', '2005', '확인', 'CIA가 만든 투자 조직 In-Q-Tel이 2005년에 처음 투자했다고 In-Q-Tel 공식 계정이 밝혔다. 금액은 1차 자료에 없다.', U['iqt_post']],
    ['인맥 자본', 'Peter Thiel, Founders Fund', '2003~', '확인', 'Thiel이 공동창업자이고 2003년부터 회장이다. Founders Fund 계열이 5% 넘게 보유한다고 상장 서류에 있다.', U['pltr_424b4']],
   ],
   early=dict(v='예', st='확인', t='In-Q-Tel 첫 투자는 2005년이다. 연방 계약 기록(USAspending)의 첫 건은 2008-07, 약 14만 달러다.', src=USA('N0024408C0025'))),
 'anduril': dict(
   items=[
    ['정부 초기 자금', 'In-Q-Tel', '2017-08-30', '확인', 'In-Q-Tel 사례 페이지에 첫 투자일이 2017-08-30으로 적혀 있다.', U['iqt_anduril']],
    ['인맥 자본', 'Founders Fund', '2017-08', '부분확인', '창업 직후 시드 라운드를 Founders Fund가 이끌었다는 정리 자료가 있다. 회사나 SEC 서류로는 확인하지 못했다.', 'https://seedlist.com/startups/anduril'],
   ],
   early=dict(v='예', st='확인', t='연방 계약 기록의 첫 건은 2019-03, 5만 달러다. 두 투자가 그보다 약 1년 반 앞선다.', src=USA('FA875119PA027'))),
 'joby': dict(
   items=[
    ['정부 초기 자금', 'In-Q-Tel', '2021-03-19', '확인', '2021년 3월 In-Q-Tel과 정부 지원 계약을 맺고 주식 인수권을 줬다고 연차보고서에 적었다.', U['joby_fy21']],
   ],
   early=dict(v='예', st='확인', t='2021년과 2022년 연간 매출은 0이다(SEC 재무 자료). 국방부 첫 계약은 2019-08, 약 5만 달러다.', src=USA('FA864919PA307'))),
 'spacex': dict(
   items=[
    ['인맥 자본', 'Founders Fund', '2008-07~', '확인', 'Founders Fund 공동창업자 Luke Nosek이 2008-07부터 이사회에 있다고 상장 서류에 적혀 있다.', U['spcx_424b4']],
    ['인맥 자본', 'Founders Fund', '2008', '부분확인', '2008년 시리즈C를 이끌었다는 내용은 언론 보도 수준이다. 대시보드 연결선의 출처와 같다.', 'https://www.reuters.com/technology/space/former-spacex-engineer-seeks-help-end-us-dearth-special-uranium-fuel-2024-12-09/'],
   ],
   early=dict(v='아니오', st='확인', t='2008년 이전에 이미 해군연구소(2003, 350만 달러)와 국방부(2008-02, 400만 달러) 계약이 있었다. 매출이 없던 때의 돈이 아니다.', src=USA('N0017303C6021'))),
 'hims': dict(
   items=[
    ['인맥 자본', 'Founders Fund', '2020년 이전', '확인', '2020년 상장 합병 서류가 Founders Fund를 기존 주요 투자자로 적었다. 투자 시기는 서류에 없다.', U['hims_8k']],
   ],
   early=dict(v='모름', st='미확인', t='투자 시기와 매출 전이었는지는 이 서류로 알 수 없다.', src=U['hims_8k'])),
 'varda': dict(
   items=[
    ['정부 초기 자금', '미국 공군 SBIR', '2021-08', '확인', '공군 SBIR 계약 약 44만 달러가 연방 계약 기록에 있다.', USA('FA820421C0010')],
    ['인맥 자본', 'Founders Fund', '2020-12', '부분확인', 'Founders Fund 안에서 만들어져 시드를 공동으로 이끌었다는 언론 보도가 있다.', 'https://techcrunch.com/2020/12/08/space-manufacturing-startup-varda-incubated-at-founders-fund-emerges-with-9-million-in-funding/'],
   ],
   early=dict(v='예', st='부분확인', t='시드(2020-12)가 공군 계약(2021-08)보다 앞선다. 매출 시점은 확인하지 못했다.', src='https://techcrunch.com/2020/12/08/space-manufacturing-startup-varda-incubated-at-founders-fund-emerges-with-9-million-in-funding/')),
 'armada': dict(
   items=[
    ['인맥 자본', 'Founders Fund', '2023-12', '확인', '회사 보도자료에 Founders Fund가 주도한 5천5백만 달러 이상 모금이라고 적혀 있다. Trae Stephens가 이사회에 들어왔다.', 'https://www.businesswire.com/news/home/20231211233103/en/Armada-Raises-More-Than-%2455M-to-Bridge-the-Digital-Divide'],
   ],
   early=dict(v='예', st='부분확인', t='Forbes는 이 시점에 시험 고객만 있고 매출은 0이라고 썼다.', src='https://www.forbes.com/sites/alexkonrad/2023/12/11/armada-edge-computing-ai-spacex-starlink/')),
 'generalmatter': dict(
   items=[
    ['인맥 자본', 'Founders Fund', '2024~2025', '부분확인', 'Founders Fund 안에서 1년간 키웠다는 회사 글이 기사에 인용됐다. 2025-04 시리즈A 주도는 2차 자료다.', 'https://world-nuclear-news.org/articles/us-uranium-enrichment-startup-emerges-from-stealth'],
   ],
   early=dict(v='모름', st='미확인', t='2024년 설립이다. 매출 기록은 찾지 못했다.', src='')),
 'crusoe': dict(
   items=[
    ['인맥 자본', 'Founders Fund', '2024-12', '확인', '2024-12 시리즈D 6억 달러를 Founders Fund가 이끌었다고 회사와 Reuters가 밝혔다.', 'https://www.reuters.com/technology/crusoe-secures-600-million-series-d-round-led-by-founders-fund-2024-12-12/'],
   ],
   early=dict(v='아니오', st='부분확인', t='네 번째 라운드라서 초기 자금이 아니다.', src='https://www.crusoe.ai/resources/newsroom/crusoe-closes-series-d-funding')),
}
# 이번에 출처를 확보하지 못해 넣지 않은 연결선: neuralink, boring, scale, polymarket, hadrian, erebor, nominal (FF 연결선은 대시보드에 있음)

# ---- Palantir 2003~2010 재시험: 같은 6개 신호를 당시 1차 자료로만 ----
RETEST = dict(
  company='palantir', window='2003~2010',
  rows=[
   ['글', '미확인', '2020년 이전에는 SEC 연차보고서가 없다. 첫 공식 제출은 2020-07이다.', U['sec_pltr_index']],
   ['공시 구조', '미확인', '같은 이유로 볼 서류가 없다.', U['sec_pltr_index']],
   ['선투자', '미확인', '재무제표가 공개되지 않았다.', U['sec_pltr_index']],
   ['인접 인수', '미확인', '당시 인수 기록을 1차 자료로 찾지 못했다.', ''],
   ['잠금', '부분확인', '연방 계약이 2008-07 국방부에서 시작해 2009~2010년에 법무부와 보건복지부로 넓어졌다. 고객이 묶였다는 증거는 아니다.', USA('H9222209F0093', '_9700_GS35F0086U_4730')],
   ['초기 후원', '확인', 'In-Q-Tel 첫 투자 2005년(공식 계정), Thiel 공동창업과 Founders Fund 지분(상장 서류).', U['iqt_post']],
  ],
  note='6개 중 확인 1, 부분확인 1, 미확인 4. 같은 시기 창업 회사 중 몇 곳이 같은 후원을 받았는지 기준선을 구하지 못했다. In-Q-Tel 투자처 목록이 자동으로 읽히지 않았다. 그래서 이 신호가 앞으로의 성과를 가려내는지는 모른다.',
  sec_note='SEC 상장 서류(2020)에는 In-Q-Tel 이름이 없다. In-Q-Tel 확인은 그 조직 공식 계정의 글이다.')

# ---- 5개 신호를 사람이 읽은 회사 (글, 공시 구조, 잠금, 일부 인수·선투자) ----
# 항목: (상태, 문장). 문장에 숫자를 쓸 때는 facts.py 결과와 맞춘다.
READ = {
 'apld': dict(
   s1=('확인', None), s2=('확인', '채굴 부문이 매각으로 없어지고 HPC 데이터센터 호스팅이 새 부문으로 생겼다.'),
   s3=('확인', None), s4=('미확인', '인접 층 회사 인수는 찾지 못했다.'),
   s5=('부분확인', '대형 클라우드 회사와 약 15년 임대 계약을 맺었다고 연차보고서에 있다.')),
 'snps': dict(
   s1=('확인', None), s2=('확인', '부문이 반도체·시스템 설계와 소프트웨어 무결성에서 디자인 자동화와 디자인 IP로 바뀌었다.'),
   s4=('확인', 'Ansys 인수로 영업권이 총자산의 41%에서 56%로 늘었다.'), s5=('미확인', '이번에 근거 문장을 확보하지 못했다.')),
 'coinbase': dict(
   s1=('확인', None), s2=('미확인', '부문 구분 변화는 확인하지 못했다.'),
   s4=('확인', 'Deribit 인수 등으로 영업권이 총자산의 3%에서 14%로 늘었다.'),
   s5=('부분확인', 'USDC 수익 배분과 자체 체인 Base를 연차보고서가 서술한다. 외부 사용 수치는 없다.')),
 'joby': dict(
   s1=('확인', None), s2=('미확인', '부문 구분 변화는 확인하지 못했다.'),
   s3=('미확인', '매출이 작아 비율을 계산하지 않았다.'), s4=('확인', 'Blade 사업 인수를 연차보고서에 적었다.'),
   s5=('확인', '두바이에서 6년 독점 운영권을 얻었다고 적었다.')),
 'tesla': dict(
   s1=('확인', None), s2=('확인', '공시 부문은 자동차와 에너지 두 개뿐이다. 로봇택시와 로봇 매출 줄은 없다.'),
   s4=('미확인', '인접 층 인수는 찾지 못했다.'), s5=('부분확인', '충전망을 다른 제조사에 연다고 서술한다. 사용 수치는 읽지 않았다.')),
 'oracle': dict(
   s1=('부분확인', None), s2=('확인', '사업 구분 이름이 클라우드·라이선스에서 클라우드·소프트웨어로 바뀌었다.'),
   s4=('미확인', 'Ampere 지분은 인수가 아니라 매각해 27억 달러 이익을 냈다고 적었다.'), s5=('미확인', '이번에 근거 문장을 확보하지 못했다.')),
 'micron': dict(
   s1=('확인', None), s2=('부분확인', '사업 단위가 시장 기준으로 다시 짜였다고 적었다.'),
   s4=('미확인', '인접 층 인수는 찾지 못했다.'), s5=('부분확인', '고객과 장기 계약을 맺되 가격과 물량은 주기적으로 다시 협상한다고 적었다.')),
 'rklb': dict(
   s1=('부분확인', None), s2=('미확인', '발사와 우주 시스템 두 부문이 이미 따로 공시된다.'),
   s4=('확인', 'GEOST 인수를 연차보고서에 적었고 영업권 비중이 올랐다.'), s5=('미확인', '이번에 근거 문장을 확보하지 못했다.')),
 'palantir': dict(
   s1=('확인', None), s2=('부분확인', '정부와 상업 두 구분 그대로이고 AIP 매출 줄은 따로 없다.'),
   s4=('미확인', '인접 층 인수는 찾지 못했다.'), s5=('미확인', '이번에 근거 문장을 확보하지 못했다.')),
 'nvidia': dict(
   s1=('미확인', None), s2=('미확인', '이번에 읽지 않았다.'), s5=('미확인', '이번에 읽지 않았다.')),
}
