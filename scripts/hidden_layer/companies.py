"""대시보드 id, 티커, SEC CIK. SEC에 10-K를 내는 곳만 적었다."""
CO = {
 'palantir':('PLTR',1321655),'nvidia':('NVDA',1045810),'tesla':('TSLA',1318605),'amazon':('AMZN',1018724),
 'hii':('HII',1501585),'avgo':('AVGO',1730168),'amat':('AMAT',6951),'lrcx':('LRCX',707549),
 'wdc':('WDC',106040),'stx':('STX',1137789),'vrt':('VRT',1674101),'lmt':('LMT',936468),
 'rtx':('RTX',101829),'gd':('GD',40533),'micron':('MU',723125),'lite':('LITE',1633978),
 'cohr':('COHR',820318),'snps':('SNPS',883241),'intel':('INTC',50863),'oracle':('ORCL',1341439),
 'net':('NET',1477333),'coinbase':('COIN',1679788),'rklb':('RKLB',1819994),'asts':('ASTS',1780312),
 'satl':('SATL',1874315),'joby':('JOBY',1819848),'archer':('ACHR',1824502),'leu':('LEU',1065059),
 'apld':('APLD',1144879),'hims':('HIMS',1773751),'paypal':('PYPL',1633917),'sndk':('SNDK',2023554),
 'gev':('GEV',1996810),'coreweave':('CRWV',1769628),'spacex':('SPCX',1181412),'voyager':('VOYG',1788060),
 'nebius':('NBIS',1513845),'tem':('TEM',1717115),'inkt':('INKT',1840229),
 'tsmc':('TSM',1046179),'asml':('ASML',937966),'nokia':('NOK',924613),
}
# 금융 회사는 고객 돈이 섞여 있어 현금흐름으로 계산하지 않는다
FINANCIAL = {'coinbase','paypal'}
# 분사 등으로 과거 매출이 지금 회사와 같은 기준이 아닌 곳
STRUCTURAL = {'wdc': '분사로 과거 매출을 같은 기준으로 비교할 수 없음'}

# 숨은 층 표를 만드는 회사: 4년 전 연차보고서와 최근 연차보고서를 둘 다 비교할 수 있는 곳
HL_SET = ['palantir','nvidia','tesla','amazon','hii','avgo','amat','lrcx','wdc','stx','vrt','lmt','rtx','gd','micron',
          'lite','cohr','snps','intel','oracle','net','coinbase','rklb','asts','satl','joby','archer','inkt','leu',
          'apld','hims','paypal','tsmc','asml','nokia']
# 사람이 읽고 고른 새 층 낱말. 목록에 없는 회사는 글 신호를 보지 않았다(미확인).
TERMS = {
 'apld': ['hpc', 'hyperscaler', 'crypto'],
 'snps': ['ansys', 'simulation', 'openlight'],
 'coinbase': ['onchain', 'stablecoin', 'deribit'],
 'joby': ['blade', 'operator'],
 'tesla': ['robotaxi', 'optimus'],
 'oracle': ['multicloud'],
 'micron': ['hbm', 'data center'],
 'rklb': ['geost', 'solar'],
 'palantir': ['aip', 'ontology'],
 'nvidia': ['cuda', 'robotics', 'omniverse'],
}
