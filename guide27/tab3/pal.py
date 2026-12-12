# 팔레트: duo(책과 같은 초록+흑백 2색) / color(재료 색)
class Pal: pass
P=Pal()
PALS={
 'duo':dict(gold='#a9cfb7',pgold='#8fc3a3',brz='#b3aea6',silv='#ecedee',wood='#dcd8cf',linen='#fbfbf8',yarn='#5e9b78',yarn2='#3f7a58',
            goat='#d6d2c9',ram='#a8a29a',seal='#77736e',fire='#2E7D4F',fire2='#bfe0cb',bread='#f1eee6',stone='#cfcfcf',ink='#3b3b3b',
            ground='#f3f3f0',water='#dfe9e4',smoke='#9aa8a0',cloth='#e9efe9',dark='#55524d',skin='#9aa3a8',green='#2E7D4F',greenL='#E6F2EA',label='#333'),
 'color':dict(gold='#e3bf58',pgold='#efd67c',brz='#bf8452',silv='#d5dade',wood='#b68d58',linen='#f7f3e8',yarn='#5a5fa6',yarn2='#8a3f6b',
            goat='#8f8676',ram='#a2493c',seal='#586472',fire='#e2762b',fire2='#f6c35a',bread='#e9cd96',stone='#bdb9b0',ink='#5a4a34',
            ground='#f3efe4',water='#cfe1ea',smoke='#a8a8a8',cloth='#efe6d6',dark='#5b4a3a',skin='#9aa3a8',green='#2E7D4F',greenL='#E6F2EA',label='#333'),
}
def set_pal(name):
    for k,v in PALS[name].items(): setattr(P,k,v)
    P.name=name
set_pal('duo')
