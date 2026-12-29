# 세라핌 12/29 GPT 감수 자료: 지시문 + 지면 글 + 통독 본문(app/bible.b64)
import json,re,sys,os
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
sys.path.insert(0,R+'/guide27/ax2'); import axlib
B=axlib.bible(); w=[x for x in json.load(open(R+'/app/site_src/season.json'))['sets'][0]['weeks'] if x['key']=='1229'][0]
def V(b,c,a=None,z=None):
    it=list(enumerate(B[{'사':22,'마':39,'눅':41,'계':65}[b]][c-1],1))
    return '\n'.join(f'{b} {c}:{k} {t}' for k,t in it if a is None or a<=int(k)<=z)
body=f'''[왼쪽 쪽]
머리: 12/29 화요일 · 세라핌 청년 기도회 · 송구영신 · {w['title']} · 작은 제목 "{w['sub']}"
(1) 오늘의 흐름
{w['flow']}
본문 구조(그림):
{w['struct']}
말뜻: {w['word']}
(2) 성경 읽기 (표시 네 개. "도구 이름 | 표시할 것")
{re.sub(r'^★ ?','',w['marks'],flags=re.M)}
마음에 남은 말씀: 말씀·장절 두 줄, 이유 두 줄

[오른쪽 쪽]
(3) 나의 묵상
1 본문 관찰: {w['obs']}
 찾기: {w['obs_find']}
 잇기: {w['obs_link']}
2 하나님의 성품: {w['god']} {w['god_q']}
3 적용: {w['ap_lead']} → {w['ap_fu']}
4 나의 기도: 오늘 마음에 남은 말씀과 내 응답을 하나님께

[지면에는 없고 인도자만 보는 글]
해설: {w['note']}
성경 전체로:
{w['whole']}'''.replace('**','')
ref='\n'.join([V('사',40,1,11),V('눅',4,16,21),V('마',2,11,11),V('마',21,4,5),V('계',2,17,17),V('계',21,23,23)])
print(open(os.path.dirname(os.path.abspath(__file__))+'/head.txt').read()+'\n\n===== 감수할 글 =====\n'+body+'\n\n===== 통독 본문 (개역개정) =====\n'+'\n'.join(V('사',c) for c in (60,61,62))+'\n\n===== 함께 볼 절 (개역개정) =====\n'+ref)
