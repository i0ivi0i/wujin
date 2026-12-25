/* ===== 《无尽公路》gpu 模块组：构建时按序拼接（build.py），共享同一IIFE作用域 ===== */
"use strict";
(() => {
	var i18nTableA = `蓝隼步枪|Blue Falcon
裂光霰枪|Scatterlight
蜂巢机炮|Hive
贯星磁轨|Star Rail
雷暴电枪|Storm
陨星重炮|Meteor
棱镜双铳|Prism Twins
群星脉冲|Starpulse
冰河光束|Glacier
突击兵|Striker
猎隼兵|Falcon Scout
救援兵|Medic
机械师|Engineer
重甲卫队|Heavy Guard
熔火弹|Ember
霜裂弹|Frost
电链弹|Arc
分裂弹|Splitter
相位弹|Phase
超载弹|Overload
浮游双炮|Twin Drones
熔岩肩炮|Magma
电磁线圈|Coil
霜环飞盘|Frost Disc
脉冲钻头|Pulse Drill
战术重甲|Heavy Plate
再生护盾|Regen Shield
迅捷甲|Swift Suit
蜂群装甲|Swarm Suit
反应装甲|Shock Plate
机械战犬|Hound
猎鹰武装机|Hawk
泰坦机甲|Titan
霜盾卫士|Frost Warden
焰翼飞龙|Fire Drake
星云机群|Nebula Wing
稳定连射|Steady fire
每枪扇形散射|Fan shots
密集高速连射|Rapid bursts
直线贯穿整列|Pierce a column
击中后弹射|Chain on hit
落点范围爆炸|Area blast
双束交叉扫射|Crossing beams
追踪移动目标|Track targets
穿透并冻结|Pierce and freeze
士兵射速 +25%|Squad rate +25%
集火精英目标|Focus elites
每两门自动补员|Reinforce every 2 gates
副武器冷却缩短|Shorter side cooldown
每次少损失至多 2 人|Save up to 2 troops per hit
点燃并溅射|Burn and splash
减速并易伤|Slow and weaken
触发连锁电击|Chain lightning
概率迸出碎片|Shards on hit
额外穿透敌人|Extra piercing
概率双倍暴击|Chance of double damage
双翼自动射击|Auto-fire on flanks
抛射熔岩球|Launch magma orbs
定时释放连锁|Chain attacks
横向冰刃扫荡|Frost sweep
贯穿高血目标|Pierce strong targets
获得两层护甲|Armor +2
每两门恢复 1 盾|Shield +1 every 2 gates
闪避时产生电击|Shock on dodge
受击召来援军|Call backup on hit
受击释放冲击波|Blast on hit
扑击前排目标|Leap at front line
空中扫射|Aerial attack
重拳震击|Slam shockwave
减速并补充护盾|Slow and shield
持续喷射火焰|Continuous flame
三架空中僚机|3 wingmen
子弹 +1|Shots +1
射速 +30%|Fire rate +30%
射程 +4|Range +4
威力 +45%|Power +45%
增援 8 人|Squad +8
士兵弹量 +1|Squad shots +1
士兵威力 +50%|Squad power +50%
全军升一阶|Rank up
召唤战犬|Call Hound
召唤飞龙|Call Drake
伙伴火力 +2|Ally power +2
伙伴出击加快|Ally haste
加装双炮|Twin drones
加装肩炮|Magma mount
副武火力 +2|Side power +2
副武开火加快|Side haste
穿上重甲|Heavy plate
装上再生盾|Regen shield
机甲威力 +2|Mech power +2
机甲加速|Mech haste
呼叫轰炸机|Call bomber
空袭威力 +2|Air power +2
轰炸机加速|Rapid sorties
支援就绪|Support ready
生命上限 +40|Max HP +40
急救 +70|Heal +70
护甲 +3|Armor +3
补给背包|Supply pack
孤胆超载|Lone ace
追光连击|Light chase
贯穿核心|Pierce core
集结号令|Rally
王牌军团|Ace squad
补员运输|Rescue convoy
震荡引擎|Shock engine
反应壁垒|Barrier
裂地重击|Ground slam
编队召唤|Air escort
同调契约|Pact
共鸣脉冲|Resonance
双翼齐射|Wing volley
高速回路|Fast circuit
聚能矩阵|Matrix
密集空袭|Carpet strike
超频续航|Long drive
空投护盾|Air shield
定星射线|Star ray
扇形脉冲|Fan pulse
交错棱镜|Prism cross
急停回击|Brake burst
余火印记|Cinders
决斗时刻|Duel
侧向追猎|Flank hunt
电弧跳弹|Arc shot
疾速节拍|Hot streak
楔阵突击|Spearhead
后备梯队|Reserves
精准征召|Recruit
全线齐射|Full volley
战地重组|Regroup
行军雷鼓|War drums
斥候标记|Scout mark
协同供能|Shared power
钢铁队列|Steel line
过载铁拳|Rush fist
碎甲反击|Armor riposte
装甲锻炉|Armor forge
磁力陷阱|Magnet trap
冲压引擎|Ram jet
冷却液|Coolant
急速散热|Rapid vent
地震余波|Aftershock
镇场巨像|Colossus
猎犬突袭|Hound rush
雏龙吐息|Drake breath
霜羽之巢|Frost nest
生命回响|Life echo
机械蜂巢|Mech hive
集结哨|Rally whistle
合围捕猎|Pack hunt
破冰利齿|Ice fang
涅槃火羽|Phoenix feather
回旋月刃|Lunar blade
分叉闪电|Forked bolt
交叉锁定|Cross lock
灼热信标|Heat beacon
能量回收|Recovery
螺旋凿击|Spiral
护航拦截|Interception
镜像接力|Mirror relay
极光飞轮|Polar wheel
同步轰炸|Sync strike
能量中继|Power relay
空中医疗|Air medic
巡航扫击|Flyby
脉冲封锁|Frost raid
快速返航|Quick return
援军信号|Reinforcement
雷暴云团|Storm cloud
应急调度|Emergency
巨人之心|Giant heart
急救储备|Med pack
生命汲取|Leech
钢筋铁骨|Iron body
细胞再生|Regenerate
荆棘血脉|Thorns
背水一战|Last stand
极限呼吸|Deep breath
自愈中枢|Recovery core
坚韧意志|Resilience
脉动之力|Pulse
完美修复|Perfect repair
三叉星芒|Trident
冰火双相|Ice and fire
折返弹道|Rebound
不灭军团|Lasting ranks
镜像列兵|Phantom squad
凯旋战旗|Victory flag
镜面壁垒|Mirror wall
火箭重拳|Rocket fist
黑洞装甲|Gravity armor
雏龙孵化|Hatchling
狼群印记|Wolf mark
不死鸟|Phoenix
月刃回旋|Moon arc
卫星拦截|Satellite
螺旋双钻|Twin drill
天基光柱|Sky beam
补给降落伞|Parachute
风暴编队|Storm wing
生命熔炉|Life forge
逆鳞之心|Dragon heart
溢出护盾|Overflow
折光游侠|Prism ranger
陨星猎手|Meteor hunter
疾风先锋|Gale vanguard
寒铁卫队|Frost guard
雷铸巨像|Thunder titan
引力重装|Gravity suit
焰翼龙群|Drake flock
追月狼群|Moon pack
环月卫星|Lunar orbit
猎隼阵列|Falcon array
星标指挥|Star command
风暴航队|Storm fleet
翠心守卫|Jade guard
赤心斗士|Crimson heart
每次开火多射一发。|One extra shot per volley
主枪开火更快。|Fire faster
能更早打到远处的敌人。|Engage enemies sooner
提高每颗主弹的伤害。|More power per shot
士兵跟随你自动射击，满编后转为训练。|New troops fire automatically. Excess troops train the squad
每名士兵每轮多射一发。|Each soldier fires one extra shot
所有士兵的子弹都更强。|More damage per squad shot
提升整队战斗力，补充 2 名士兵。|Promote all troops and add 2 soldiers
战犬扑向前排，撞伤附近的敌人。|A hound leaps at the front line
飞龙在身旁自动喷射火球。|A drake casts fireballs
所有伙伴的火力提高两级。|All allies gain 2 power
主要伙伴的攻击频率提高 25%。|Lead ally attacks 25% faster
身旁两门小炮自动追击敌人。|Twin drones track targets
自动发射熔岩球，炸开一片敌人。|Magma orbs deal area damage
所有副武器的火力提高两级。|All sidearms gain 2 power
主要副武器的攻击频率提高 25%。|Lead sidearm attacks 25% faster
机甲定时砸击敌人，立即获得 2 层护甲。|Periodic slams and 2 armor
获得机甲和 1 层护甲，每过两门再补 1 层。|Armor +1 now and every 2 gates
砸击威力提高两级。|Slam power +2
机甲砸击频率提高 25%。|Slam frequency +25%
轰炸机定时出击，自动轰炸前方。|Automatic air raids
自动轰炸威力提高两级。|Air raid power +2
自动轰炸频率加成 +25%，最短间隔 3.9 秒。|Raid frequency +25%, minimum 3.9s
手动支援立刻就绪，轰炸机自动出击。|Ready support now and call a bomber
最大生命和当前生命都增加 40。|Max and current HP +40
立即回复最多 70 点生命。|Restore up to 70 HP
获得 3 层护甲，抵挡普通伤害。|Block 3 ordinary hits
生命上限和当前生命 +20，再补 1 层护甲。|HP +20 and armor +1
队长每发威力额外提升 55%，不需要士兵。|Captain damage +55% even when solo
每三轮再发一组追踪弹。满 4 组后继续提高威力。|Homing volley every 3 rounds, up to 4 sets
主弹多穿透 1 个目标，队长对精英与首领额外增伤 35%。|Pierce +1 and deal 35% more to elites and bosses
增援 12 名士兵，立即获得 1 次全军晋阶。|Recruit 12 troops and rank up
士兵威力额外提升 45%，增援 7 人。|Squad damage +45%, troops +7
增援 5 人。每过两道门补充 2 名士兵。|Add 5 troops and 2 more every 2 gates
机甲冲击波额外增伤 65%，冲击范围扩大。|Mech blast damage +65% and larger radius
额外获得 2 盾。每个宝箱额外回复 1 盾。|Armor +2 now and +1 per chest
冲击波命中时追加一次区域打击，威力随等级提升。|Slams add a second shockwave
增加 1 架随行僚机。满 4 架后继续提升火力。|Add a wingman, up to 4, then gain power
伙伴攻击额外增伤 65%，出击间隔缩短。|Ally damage +65% and faster attacks
伙伴出手时，在目标处追加一次范围冲击。|Add area damage to allied attacks
每次副武器攻击再追加两束追踪弹，最多四对。|Add 2 homing shots per salvo, up to 4 pairs
副武器攻击频率提升 35%，最高三倍，此后继续增加威力。|Side rate +35% up to 3x, then power
副武器额外增伤 75%，主武器不受影响。|Sidearm damage +75%
加快自动空袭，最短间隔 3.9 秒。首次空袭提前。|Earlier, faster raids, minimum 3.9s
主动支援的超频延长 1 秒，支援充能速度提升。|Overdrive +1s and faster charging
主动支援额外补 1 盾，立刻获得 1 盾。|Armor +1 now and on calling support
每 4 轮向目标打出一道长直光痕。|Long ray every 4 volleys
每 6 轮向前方展开五道扇形弹流。|5 streams every 6 volleys
每 7 轮让两道光线在目标处交叉。|Cross beams every 7 volleys
快速横移后停步，向落点前方释放冰环。|Brake after a dash to freeze nearby enemies
每 5 轮在命中区域留下持续燃烧的火圈。|Fire pool every 5 volleys
主武器对首领和护盾核心额外增伤 45%。|Primary damage to bosses and cores +45%
每 8 轮从道路两侧分别追击敌人。|Flank fire every 8 volleys
每 9 轮在三个邻近目标间引发连锁放电。|Chain 3 targets every 9 volleys
每 20 次击破进入短暂超频。|Overdrive every 20 kills
每 4 秒从两翼向前排中线发起夹击。|Pincer attack every 4s
每个宝箱增援 5 名士兵，满编时计入训练。|Add 5 troops per chest, then train
精准过门额外招募 3 名士兵。|Perfect gate adds 3 troops
每 6 轮由士兵向前方发出三列光矢。|3 lanes of light every 6 volleys
首次损失时补回 4 名，每个宝箱重置。|Replace 4 lost troops once per chest
每次晋阶对前方敌人释放一道横向冲击。|Shockwave on rank up
每 5 秒冻结一群敌人，优先选择精英。|Freeze enemies every 5s, prioritizing elites
每次过门，随行人数越多，额外充能越多。|Squad size adds energy at gates
普通碰撞每次少损失 1 名士兵，至少损失 1 名。|Lose one fewer troop per hit, minimum 1
机甲每次震荡对中心目标追加单点打击。|Extra impact at the center of each slam
消耗护甲时前方产生扇形冲击。|Shockwave on armor loss
每精准通过 3 道门回复 1 层护甲。|Armor +1 every 3 perfect gates
每 4 秒展开一片持续减速的磁场。|Slow field every 4s
快速横移后停步，向前方冲出一道重锤波。|Brake after a dash to slam
冲击波会冻结附近目标，使其减速并易伤。|Shockwaves freeze and weaken nearby targets
提高机甲震荡频率，最短间隔 0.55 秒。|Faster slams, minimum 0.55s
每 3 次震荡沿战线留下三段裂地冲击。|3 fissures every 3 slams
首领登场后向核心释放一次大范围重击。|Blast cores when the boss arrives
每 4 秒追加一次沿地面追击的兽影。|Extra hound every 4s
伙伴每 5 次出击向扇形区域喷射火焰。|Flame fan every 5 attacks
伙伴每 4 次出击在目标身边留下冰域。|Frost zone every 4 attacks
每击破 80 个目标，队长回复 8 点生命。|HP +8 per 80 kills
僚机攻击间隔缩短，至少有一架护航。|At least 1 wingman and faster attacks
每次过门，伙伴立即再次出击并对前方放电。|Allies strike again at each gate
每 6 秒两只兽影交叉冲击最近的目标。|Pincer attack every 6s
所有攻击对冻结目标额外增伤 30%。|Damage to frozen targets +30%
每次主动支援后，伙伴召来两处火雨。|2 fire showers on calling support
副武器每 4 次开火生成一圈旋转月刃。|Blade ring every 4 salvos
副武器每 5 次开火向两翼释放电弧。|Flank arcs every 5 salvos
每 3 秒从道路两侧发出交叉追击光束。|Crossing beams every 3s
每 4 秒在前排布置持续灼烧的信标。|Fire beacon every 4s
每次副武器开火回复少量支援能量。|Sidearm attacks restore energy
副武器每 6 次开火纵向贯穿一列敌人。|Pierce a column every 6 salvos
每隔 5 秒拦截一颗来袭能量弹。|Intercept 1 incoming shot every 5s
每次精准过门，由两翼各发射一道穿透光束。|Twin beams on a perfect gate
每 6 秒放出一对冻结敌人的旋转光轮。|2 frost wheels every 6s
每次主动支援额外打击三处敌阵。|3 extra hits on calling support
每次精准过门额外充能 15%。|Energy +15% on a perfect gate
首次支援回复 14 点生命，每个宝箱重置。|Heal 14 on first support per chest
每 5 秒从左至右扫过敌方前排。|Sweep the front line every 5s
自动空袭会冻结轰炸范围内的敌人。|Air raids freeze their targets
手动支援每级缩短 2 秒冷却，最低 10 秒。|Manual cooldown −2s per level, minimum 10s
每击破 35 个目标，召来一次定点空袭。|Targeted raid every 35 kills
每 6 秒在敌阵上空制造持续放电区。|Storm field every 6s
每次护甲或生命受损时充能 24%。|Energy +24% on losing armor or HP
生命上限再加 45，并回复等量生命。|Max and current HP +45
额外回复 45 点生命，补 1 层护甲。|HP +45, armor +1
每击破 30 个目标回复 4 点生命。|HP +4 every 30 kills
受到的生命伤害减少 10%，可叠至 40%。|Take 10% less damage, up to 40%
每过两道门恢复 6 点生命。|HP +6 every 2 gates
生命受损时向前释放反击震荡。|Shockwave on taking damage
生命不足一半，主武器威力提高 40%。|Primary power +40% below half HP
擦身躲避攻击时回复 4 点生命。|HP +4 on a near miss
首次低于三成血自动回复 24 点，每个宝箱重置。|Heal 24 below 30% HP once per chest
每个宝箱额外回复 18 点生命。|HP +18 per chest
每 5 轮射出按生命上限增强的光束。|HP-powered beam every 5 volleys
精准过门额外回复 4 点生命。|HP +4 on perfect gates
主武器展开双翼，每 4 轮追加两束贯穿光。|2 piercing beams every 4 volleys
每 5 轮交替留下冰场或火池。|Ice and fire alternate every 5 volleys
横移后停步，两翼向落点前方交叉扫射。|Stop moving to trigger crossfire
受击时士兵损失减半，零头累计。|Lose half as many troops on hit
每 6 轮，两列士兵的幻影突向前方。|2 phantom ranks every 6 volleys
每次晋阶补 1 层护甲，震开前排。|Armor +1 and blast on rank up
消耗护甲时清空敌弹，向前反射冲击。|Clear incoming shots and reflect when armor breaks
每次机甲震荡向前打出一记贯穿重拳。|Piercing punch on every mech slam
每 6 秒产生一个黑洞，减速并碾压敌群。|Gravity field every 6s
伙伴每 6 次攻击，召来一轮龙焰。|Dragon flame every 6 attacks
每逢击破奖励，伙伴召来兽群夹击。|Wolf attack on a bounty
首次濒死复苏，回复 15% 生命，每个宝箱重置。|Revive with 15% HP once per chest
副武器每 5 次攻击掷出回旋刃。|Returning blade every 5 attacks
每 5 秒拦下 1 枚来弹并反击。|Intercept 1 shot and counter every 5s
副武器每 6 次攻击打出双轨螺旋。|Double spiral every 6 attacks
自动空袭落下时追加轨道光柱。|Add a beam to every air raid
每次主动支援恢复 12 生命。|Heal 12 on calling support
每 6 秒两架战机交叉扫射。|Crossing jets every 6s
每次击破奖励，生命上限与当前生命 +3。|Max and current HP +3 on a bounty
损失生命时按最大生命向两侧反击。|HP-powered counterattack on both flanks
每累计溢出 36 点治疗，转化为 1 层护甲。|Every 36 excess healing becomes 1 armor
肩部展开晶翼，三束折射光横切敌阵。|Crystal wings fire 3 crossing beams
背部升起熔核，连续标记两处落星。|Mark 2 meteor impacts
全队亮起青色翼旗，左右两路先锋斜线冲锋。|Charge from both flanks
前排换装冰蓝盾徽，沿路展开减速冰墙。|Ice wall slows advancing enemies
双肩树起导电角，落雷后向两侧分叉。|Lightning forks on impact
背部磁环旋转，目标脚下形成持续减速力场。|Gravity field under your target
召来一只火翼兽，周期喷吐三道扇形火焰。|Drake breath in 3 directions
青绿狼灵沿两条路线朝目标飞扑。|Two wolves attack in parallel
双侧装配环刃，向前投放一组持续旋切的月轮。|Spinning blades travel forward
两翼展开定向浮游炮，锁定精英交叉集火。|Twin drones focus elites
蓝色侦察机在上空巡航，依次轰击三处地标。|Scout marks 3 strikes
两艘绿色飞行器掠过，一道电幕横扫前排。|Twin aircraft sweep with lightning
双肩长出护翼，生命脉冲扩大并回复生命。|Wider healing pulse
脊背展开赤色晶刺，损失生命会强化反震。|Damage taken fuels shockwaves
手动支援冷却缩短至 12 秒。|Cooldown 12s
手动支援冷却缩短至 10 秒。|Cooldown 10s
改为每 3 轮，三束光交叉穿阵。|3 beams every 3 volleys
每 2 轮展开五束贯穿光，枪口长出晶冠。|5 beams every 2 volleys
每 4 轮同时落下冰场和火池。|Both fields every 4 volleys
每 3 轮冰火交叠，追加一道爆裂光柱。|Both fields and a blast every 3 volleys
交叉射线冻结目标，再扫一次。|Freeze and fire twice
停步打出三重交叉，追加贯穿中线。|Triple crossfire and a central beam
士兵损失仅剩四分之一，零头累计。|Lose 75% fewer troops
本局全军永不减员，惩罚门也不能带走士兵。|No more troop losses this run, even at penalty gates
每 5 轮，增至四列并抛出冰环。|4 ranks and ice every 5 volleys
每 4 轮，全线六列幻影突击，穿过敌阵。|6 ranks every 4 volleys
晋阶再补 10 生命，震荡扩大。|HP +10 and larger blast
晋阶再进入 2 秒超频，追加三列冲击。|Overdrive for 2s and 3 waves
反射两次，并回复 8 生命。|Reflect twice and heal 8
反射三次，每两次挡伤补 1 层护甲。|Reflect 3 times, gain armor every 2 blocks
双拳交替夹击，震裂目标身后。|Alternate fists and split the ground
双拳击穿战场，落点再引爆三次。|3 blasts on impact
间隔 5 秒，黑洞消失时爆破。|Explode every 5s
每 4 秒双黑洞对撞，贯通整条战线。|Twin fields collide every 4s
每 5 次攻击，双龙从两翼吐息。|Twin dragons every 5 attacks
每 4 次攻击，三片龙焰持续灼烧。|3 flame fields every 4 attacks
再出现两头追击兽，冻结前排。|2 hunters freeze the front line
狼群三连击，额外回复 15 生命。|Triple attack and heal 15
复苏回复 25%，展开火翼清弹。|Twin blades every 4 attacks
复苏回复 40%，并获得 3 层护甲。|Triple blades every 3 attacks
每 4 次攻击，左右双刃追击。|Intercept 2 and reflect every 4s
每 3 次攻击，三刃回旋后横扫敌阵。|Intercept 3 and add a storm every 3s
每 4 秒拦下 2 枚，反射电弧。|Pierce the center every 5 attacks
每 3 秒拦下 3 枚，追加一轮电暴。|Drills merge every 4 attacks
每 5 次攻击再穿透中心一列。|Add two more beams
每 4 次攻击，双钻会合并引爆。|3 beams form a wall of fire
左右各追加一道光柱。|Armor +1 and 20% energy
三道光柱连成一道灼烧火墙。|Double supplies and launch a raid
再补 1 层护甲和 20% 能量。|Freeze and sweep every 5s
双倍补给，并立刻触发一次空袭。|Clear shots every 4s
每 5 秒再补一道横扫，冻结前排。|+4 HP with a pulse
每 4 秒编队往返突击，清空敌弹。|+5 HP and heal 1% more
每次改为 +4，释放生命震荡。|Double counter, stronger at low HP
每次改为 +5，额外回复 1% 最大生命。|Triple counter and clear shots
每次再反击一轮，血量越低威力越强。|Only 24 excess needed
三轮反击，并清除身前的敌弹。|Only 16 needed, add a pulse
三相日轮|Prism Ray
分裂成三束折光，扫过敌阵。追加贯穿光。|3 beams + pierce
银翼突阵|Prism Ranks
分裂成三束折光，扫过敌阵。召来两翼突击。|3 beams + pincer
钻石外壳|Prism Armor
分裂成三束折光，扫过敌阵。近处再震荡。|3 beams + shockwave
霜牙分身|Prism Familiar
分裂成三束折光，扫过敌阵。附带冰域。|3 beams + ice field
双星折跃|Prism Blade
分裂成三束折光，扫过敌阵。双刃追击。|3 beams + twin blades
极昼航线|Prism Fleet
分裂成三束折光，扫过敌阵。补充支援能量。|3 beams + energy
光合作用|Prism Heart
分裂成三束折光，扫过敌阵。回复生命并反震。|3 beams + heal and counter
坍缩之眼|Gravity Ray
展开漩涡减速敌群，再向内爆破。追加贯穿光。|Gravity blast + pierce
重力围城|Gravity Ranks
展开漩涡减速敌群，再向内爆破。召来两翼突击。|Gravity blast + pincer
深渊磁极|Gravity Armor
展开漩涡减速敌群，再向内爆破。近处再震荡。|Gravity blast + shockwave
虚空蛛巢|Gravity Familiar
展开漩涡减速敌群，再向内爆破。附带冰域。|Gravity blast + ice field
漩涡飞轮|Gravity Blade
展开漩涡减速敌群，再向内爆破。双刃追击。|Gravity blast + twin blades
黑潮空投|Gravity Fleet
展开漩涡减速敌群，再向内爆破。补充支援能量。|Gravity blast + energy
引力虹吸|Gravity Heart
展开漩涡减速敌群，再向内爆破。回复生命并反震。|Gravity blast + heal and counter
天穹电轨|Thunder Ray
落下三列雷暴，向两翼放电。追加贯穿光。|Triple storm + pierce
雷矛哨兵|Thunder Ranks
落下三列雷暴，向两翼放电。召来两翼突击。|Triple storm + pincer
雷鸣之锤|Thunder Armor
落下三列雷暴，向两翼放电。近处再震荡。|Triple storm + shockwave
云端雷兽|Thunder Familiar
落下三列雷暴，向两翼放电。附带冰域。|Triple storm + ice field
九霄电环|Thunder Blade
落下三列雷暴，向两翼放电。双刃追击。|Triple storm + twin blades
暴雨中队|Thunder Fleet
落下三列雷暴，向两翼放电。补充支援能量。|Triple storm + energy
雷霆心跳|Thunder Heart
落下三列雷暴，向两翼放电。回复生命并反震。|Triple storm + heal and counter
极光十字|Ice Ray
竖起两道交错冰墙，冻结横队。追加贯穿光。|Ice walls + pierce
冰甲方阵|Ice Ranks
竖起两道交错冰墙，冻结横队。召来两翼突击。|Ice walls + pincer
冻原要塞|Ice Armor
竖起两道交错冰墙，冻结横队。近处再震荡。|Ice walls + shockwave
寒羽归巢|Ice Familiar
竖起两道交错冰墙，冻结横队。附带冰域。|Ice walls + ice field
冰海回轮|Ice Blade
竖起两道交错冰墙，冻结横队。双刃追击。|Ice walls + twin blades
白夜轰鸣|Ice Fleet
竖起两道交错冰墙，冻结横队。补充支援能量。|Ice walls + energy
霜愈之种|Ice Heart
竖起两道交错冰墙，冻结横队。回复生命并反震。|Ice walls + heal and counter
流火天幕|Meteor Ray
落下五颗燃烧的流星。追加贯穿光。|5 meteors + pierce
陨铁先锋|Meteor Ranks
落下五颗燃烧的流星。召来两翼突击。|5 meteors + pincer
焚星炉心|Meteor Armor
落下五颗燃烧的流星。近处再震荡。|5 meteors + shockwave
烈阳幼龙|Meteor Familiar
落下五颗燃烧的流星。附带冰域。|5 meteors + ice field
星落连弩|Meteor Blade
落下五颗燃烧的流星。双刃追击。|5 meteors + twin blades
晨星舰队|Meteor Fleet
落下五颗燃烧的流星。补充支援能量。|5 meteors + energy
余烬新生|Meteor Heart
落下五颗燃烧的流星。回复生命并反震。|5 meteors + heal and counter
穿山光弩|Pack Ray
左右兽影夹击后由中心突围。追加贯穿光。|Pack attack + pierce
暗影骑兵|Pack Ranks
左右兽影夹击后由中心突围。召来两翼突击。|Pack attack + pincer
断谷巨臂|Pack Armor
左右兽影夹击后由中心突围。近处再震荡。|Pack attack + shockwave
长牙兽王|Pack Familiar
左右兽影夹击后由中心突围。附带冰域。|Pack attack + ice field
追魂飞梭|Pack Blade
左右兽影夹击后由中心突围。双刃追击。|Pack attack + twin blades
低空掠影|Pack Fleet
左右兽影夹击后由中心突围。补充支援能量。|Pack attack + energy
血色潮汐|Pack Heart
左右兽影夹击后由中心突围。回复生命并反震。|Pack attack + heal and counter
日食之眼|Eclipse Ray
三片月刃持续切割，再放出光环。追加贯穿光。|3 blades + pierce
弧月战团|Eclipse Ranks
三片月刃持续切割，再放出光环。召来两翼突击。|3 blades + pincer
断月甲胄|Eclipse Armor
三片月刃持续切割，再放出光环。近处再震荡。|3 blades + shockwave
啸月之灵|Eclipse Familiar
三片月刃持续切割，再放出光环。附带冰域。|3 blades + ice field
星环潮汐|Eclipse Blade
三片月刃持续切割，再放出光环。双刃追击。|3 blades + twin blades
日冕飞阵|Eclipse Fleet
三片月刃持续切割，再放出光环。补充支援能量。|3 blades + energy
月相赐福|Eclipse Heart
三片月刃持续切割，再放出光环。回复生命并反震。|3 blades + heal and counter
谐振晶炮|Pulse Ray
三道波纹依次扫过近中远处。追加贯穿光。|3 waves + pierce
震荡前线|Pulse Ranks
三道波纹依次扫过近中远处。召来两翼突击。|3 waves + pincer
共鸣地核|Pulse Armor
三道波纹依次扫过近中远处。近处再震荡。|3 waves + shockwave
堵路巨犀|Pulse Familiar
三道波纹依次扫过近中远处。附带冰域。|3 waves + ice field
脉冲双环|Pulse Blade
三道波纹依次扫过近中远处。双刃追击。|3 waves + twin blades
破云音爆|Pulse Fleet
三道波纹依次扫过近中远处。补充支援能量。|3 waves + energy
动脉波动|Pulse Heart
三道波纹依次扫过近中远处。回复生命并反震。|3 waves + heal and counter
万象镜面|Mirror Ray
两翼射线反射成菱形包围圈。追加贯穿光。|Mirror cage + pierce
镜中铁骑|Mirror Ranks
两翼射线反射成菱形包围圈。召来两翼突击。|Mirror cage + pincer
反物质盾|Mirror Armor
两翼射线反射成菱形包围圈。近处再震荡。|Mirror cage + shockwave
双生灵兽|Mirror Familiar
两翼射线反射成菱形包围圈。附带冰域。|Mirror cage + ice field
四极影刃|Mirror Blade
两翼射线反射成菱形包围圈。双刃追击。|Mirror cage + twin blades
极光投影|Mirror Fleet
两翼射线反射成菱形包围圈。补充支援能量。|Mirror cage + energy
镜湖重生|Mirror Heart
两翼射线反射成菱形包围圈。回复生命并反震。|Mirror cage + heal and counter
超新星核|Nova Ray
中心光柱引爆两翼，再落下星雨。追加贯穿光。|Star shower + pierce
破晓军魂|Nova Ranks
中心光柱引爆两翼，再落下星雨。召来两翼突击。|Star shower + pincer
创世巨神|Nova Armor
中心光柱引爆两翼，再落下星雨。近处再震荡。|Star shower + shockwave
星界凤凰|Nova Familiar
中心光柱引爆两翼，再落下星雨。附带冰域。|Star shower + ice field
终焉之轮|Nova Blade
中心光柱引爆两翼，再落下星雨。双刃追击。|Star shower + twin blades
黎明天网|Nova Fleet
中心光柱引爆两翼，再落下星雨。补充支援能量。|Star shower + energy
世界之心|Nova Heart
中心光柱引爆两翼，再落下星雨。回复生命并反震。|Star shower + heal and counter
苍港高架|Harbor Run
赤岩矿区|Red Quarry
极地前哨|Polar Base
霓虹街区|Neon City
浮空群岛|Sky Isles
余烬熔炉|Foundry
沙海日落|Sunset Dunes
永夜冻原|Dark Tundra
风暴海堤|Storm Wall
天穹轨道|High Orbit
日冕天桥|Corona
陨火领主|Meteor Lord
暗羽猎手|Shade Hunter
环海机械蛇|Sea Serpent
裂谷装甲列车|Canyon Express
双生镜像|Mirror Twins
蜂群母舰|Hive Carrier
逐影猎兽|Shade Beast
极寒哨兵|Frost Sentry
天雷巨像|Thunder Titan
日蚀主脑|Eclipse Mind
沙漏先知|Time Keeper
赤潮舰长|Crimson Tide
碎星织女|Star Weaver
磁极卫士|Magnet Guard
黑曜主教|Obsidian
熔钟守望者|Molten Clock
岚翼祭司|Wind Priest
白夜幽灵|Pale Ghost
山岳巨匠|Mountain King
潮音鲸王|Whale King
烬羽女皇|Ember Queen
虚空摆渡者|Void Pilot
夜幕司令|Night Marshal
极光仲裁者|Aurora
终焉指挥官|Final Commander
熔星坠落|Starfall
暗箭穿廊|Dark arrows
蛇形绞杀|Serpent
双轨冲撞|Twin rails
镜像交锋|Mirror dash
蜂群俯冲|Drone dive
背袭突进|Ambush
霜环封路|Frost ring
落雷连锁|Lightning
日蚀扫线|Sun sweep
流沙回旋|Quicksand
潮汐对撞|Tide clash
星线穿梭|Stars
极性翻转|Reverse
棱镜折射|Prism
钟摆撞击|Pendulum
旋风卷袭|Gale
残影追猎|Specter
岩柱合围|Pillars
深海回响|Echo
燃羽交织|Feathers
裂隙换岸|Rift
暗幕追星|Night chase
虹桥断层|Sky gap
断空三奏|Triple strike
护送浮艇|Escort
封锁清剿|Siege
蓄能弹射|Launch
三点校准|Calibration
风眼穿梭|Eye of storm
折返猎杀|Flank hunt
核心运输|Courier
节拍脉冲|Pulse
环形封印|Seals
引力回收|Gravity
连斩突围|Combo
双向运载|Delivery
星火共振|Resonance
无人区|Outlands
极光追击|Aurora
陨火落点|Meteor|隕石|운석|Meteoro|Meteoro|Météore|Meteor|Meteor
山谷横风|Crosswind|横風|횡풍|Viento|Vento|Vent|Querwind|Angin
穿云箭雨|Arrow rain|矢の雨|화살비|Flechas|Flechas|Flèches|Pfeilhagel|Hujan panah
雷轨交错|Rail storm
冰面滑移|Ice drift
逆向磁暴|Reverse pull
熔岩潮汐|Lava tide
裂隙折返|Rift return
碎星追猎|Star chase
交替脉冲|Pulse
星门回响|Echo gate
点名齐射|Focus volley|集中射撃|집중 사격|Salva|Rajada|Salve|Salve|Tembakan
双拳合体|Twin fists|双拳合体|쌍권 합체|Puños dobles|Punhos duplos|Double poing|Doppelfaust|Tinju ganda
云鳐骑兵|Sky riders|空の騎兵|하늘 기병|Jinetes|Cavaleiros|Cavaliers|Himmelsreiter|Penunggang
先锋冲锋|Vanguard|先鋒突撃|선봉 돌격|Vanguardia|Vanguarda|Avant-garde|Vorhut|Pelopor
蜂群无人机|Drone swarm|ドローン群|드론 군단|Enjambre|Enxame|Essaim|Drohnen|Kawanan
空袭接力|Air relay|航空連携|공습 연계|Relevo aéreo|Revezamento|Relais aérien|Luftstaffel|Estafet udara
生命潮汐|Life tide|生命の波|생명의 파도|Marea vital|Maré vital|Marée vitale|Lebenswelle|Gelombang HP
对准敌人，移开后全队继续集火|Aim, then move. Your squad stays locked.|照準後も部隊が集中攻撃|조준 후 이동해도 집중 사격|El grupo mantiene el blanco|A tropa mantém a mira|Votre équipe garde la cible|Trupp behält das Ziel|Tim tetap mengunci target
移动后停稳，双拳自动夹击|Stop after moving to punch|移動後に停止で攻撃|이동 후 멈추면 공격|Frena para golpear|Pare para atacar|Arrêtez-vous pour frapper|Anhalten zum Schlagen|Berhenti untuk meninju
穿过中线，云鳐从侧翼俯冲|Cross center to dive|中央を越えて急降下|중앙 통과 시 급강하|Cruza el centro para atacar|Cruze o centro para atacar|Traversez le centre|Mitte überqueren|Lintasi tengah
先锋自动向前冲锋，撞穿敌阵|Vanguard charges automatically
无人机包抄并追击强敌|Drones flank strong enemies
自动轰炸两侧，支援后追加一轮|Flank raids repeat after support
周期回血并冲击近敌，满血补盾|Heal and blast. At full HP gain armor.
战斗操作|Controls|操作|조작|Controles|Controles|Commandes|Steuerung|Kontrol
战斗详情与成长记录|Run details|詳細|상세|Detalles|Detalhes|Détails|Details|Rincian
下一关|Next|次へ|다음|Siguiente|Próxima|Suite|Weiter|Berikut
结束本局并结算|End this run|終了して精算|종료 및 정산|Finalizar|Encerrar|Terminer|Beenden|Akhiri
保存并返回|Save & exit|保存して戻る|저장 후 뒤로|Guardar y salir|Salvar e sair|Sauver et quitter|Speichern|Simpan
当前分数|Score|現在の点数|현재 점수|Puntos|Pontos|Score|Punkte|Skor
战绩和试玩链接已复制|Score and link copied
已请求保存，手机也可长按图片存储|Saved. On mobile, hold the image to save it.
可长按保存|Hold image to save
正在生成高清战报…|Preparing image…
图片生成失败，仍可复制文字和链接。|Image unavailable. Copy your score instead.
挑战这项纪录|Beat this score
本局战斗分|Run score
个人最高战斗分|Best score
历史最高|Best
本局|Run
前方|Ahead
打开首领宝箱|Open chest
过门|Gate
初始|Initial
补员|Reinforce
增援|Reinforce
弹效升一级|Ammo +1
新增|New
新装备|New gear
即时|Instant
基础强化|Basic|基本|기본|Básica|Básica|Base|Basis|Dasar
进化路线|Evolution|進化|진화|Evolución|Evolução|Évolution|Entwicklung|Evolusi
专属技|Signature
满级|Max
连携|Combo
强化门|Gate
已有装备升至|Upgrade to
保留原有装备，叠加新效果|Stacks with existing gear
立即加入|Active now
满编后继续晋阶|Train when full
附加火力|Bonus power
逆转成功|Recovered
对准射击可逆转|Aim to reverse
弹药|Ammo
队员|Troops
生命上限和当前生命|Current & max HP
同款强化|Upgrade
军团增伤|Squad power
全部伙伴增伤|Ally power
机甲增伤并补盾|Power & shield
副武器全体增伤|Sidearm power
地面|Ground
阶段|Stage
等级|Level
战场起始分辨率|Initial resolution
优先保持流畅，负载降低后自动提高清晰度。|Resolution adapts to frame rate.
减少远景和粒子，降低设备负载。|Less detail for better performance.
优先保持角色和门牌清晰，持续高负载时自动调节。|Balanced detail and performance.
优先使用屏幕原生清晰度，设备负载更高。|Prioritize native resolution.
精细档优先保留细节与高刷新率，适合高性能设备。|High detail for faster devices.
流畅档减少远景、阴影和粒子，保留全部敌人及预警。|Less scenery. All enemies and warnings remain.
标准档在手机上以流畅为先，负载升高时自动降低渲染分辨率。|Adaptive resolution for smoother play.
听不到提示音时，请调高媒体音量。iPhone 可关闭静音模式后用 Safari 打开。|Check media volume and silent mode.
请先开启战斗音效或背景音乐。|Enable music or sound effects first.
精准过门、击破敌人和击败首领都能获得积分。积分也可用于换一批突破卡。|Perfect gates, kills and bosses earn credits. Spend them on upgrades or rerolls.
拾取首领宝箱时自动存档，选完卡也能从原处继续。|Progress is saved on collecting a chest and choosing a card.
宝箱存档与成绩|Checkpoints and scores
永久生效|Permanent
从下一局开始生效|From the next run
已结算|Completed
累计获得|Total
累计积分|Total credits
最高分|Best
战斗分|Score
首领纪录|Boss record
总榜|All time
本周|This week
局|runs
阶段奖励|Stage rewards
名士兵|troops
上限|Cap
回复|Heal
训练|Training
单人作战|Solo
发|shots
级|Lv.
阶|Tier
分钟|min
站位|Position
战场画质|Graphics
手动支援冷却|Support cooldown
手动冷却|Cooldown
自动空袭间隔|Auto raid
剩|Left
已获得的能力与连携|Skills and combos
已行进|Distance
入账|Earned
待入账|Pending
成长|Growth
选完沿原路继续前进　·　装备和战技全部保留|Keep moving with all upgrades.
同系满 3 点自动觉醒 · 宝箱卡 +2|3 points to awaken. Chest cards give 2.
本局专精|Specialty
本局唯一|Unique
专精满级|Max skill
专精不变|Skill kept
其他方向|Other
选卡后向右登车，守住电芯|Move right to board and save cells
下一战 · 接通道岔，牵引撞盾|Next, link the switches and ram the shields
觉醒技能保留|Skill retained
守住 4 枚 · 提防跳帮|Save 4 · Guard flanks|4個守る・両側注意|4개 수비 · 측면 주의|Salva 4 celdas|Salve 4 células|Sauvez 4 cellules|4 Zellen retten|Amankan 4 sel
多守一枚 · 撞击更强|More cells, stronger ram
拦截左翼精英|Intercept left
护送列车 · 消灭援军|Escort the train
击退守车首领|Defeat the boss
击退车顶首领|Defeat the boss
铁轨接通 · 清理前方|Linked. Clear the way.
停稳 · 拉紧牵引索|Hold to charge
撞掉一层 · 准备换边|Shield hit. Switch sides
列车撞击|Train impact
外壳破碎 · 集火首领|Exposed. Attack!
普通攻击无法破盾|Ram the shields
先过门强化，随后拆锁|Gate first
保持瞄准|Hold aim
已避开红区|Safe
守住位置|Hold
避开|Dodge
转入车顶|Boarding
前方有交错空袭，留一次支援应急|Keep support for air raids
红区|Danger
向右|Move right
向左|Move left
中路|Center
左内|Inner left
右内|Inner right
左外|Outer left
右外|Outer right
最左|Far left
最右|Far right
破甲重击|Heavy hit
破甲|Shatter
启动|Activate
能量|Energy
弹道|Volley
单发威力|Power
本局试玩|Practice
过载|Overload
自动冷却|Cooldown
双拳出击|Punch
穿过中线，骑兵出击|Cross center
锁定集火|Focus
瞄准|Aim
保留|Keep
触发|Activations
闪避|Dodge
命中 · 队员归位|Squad returns
横移迎击两翼|Defend both sides
优先击破重装|Focus heavies
双子猎手|Twin Hunters
蜂群突袭|Drone rush
装甲车队|Armored convoy
铁壁督军|Iron Marshal
裂巢母舰|Hive ship
遭遇|Encounter
道岔|Switch|分岐|분기|Desvío|Desvio|Aiguille|Weiche|Wesel
普通|Normal
修复|Repair
精英|Elite
同系|Same class
连击|Combo
连过|Chain
增伤|Power
火力全开|Full power
躲重装|Dodge heavies
点击右下角，请求火力支援|Tap the plane for support
按空格，请求火力支援|Space for support
开场贯穿|Pierce
自动射击|Auto-fire
保持|Hold
蓄力|Charge
弱点|Weak spot
拾取|Collect
保护中|Protected
撤退反击|Counter
横移|Move
蓄盾|Charge shield
躲避|Dodge
追击|Pursuit
换位|Switch sides
先引开，等锁定|Bait then dodge
已接星|Star collected
漏接金星|Star missed
接星|Collect star
下拍|Next
快速|Fast
额外|Bonus
回盾|Shield
削盾|Break shield
星核|Star core
引爆|Detonate
首次|First
已满|Full
战斗|Fight
前进|Advance
来袭|Incoming
突击|Rush
秒后|s
每|Every
充能|Charge
属性|Stats
立即|Now
设置中|Settings
阵亡|Defeated
共承受|Taken
伤害|Damage
获得积分|Credits
击破奖励|Bounty
漏敌|Escapes
失守|Lost
损失|Lost
本地试玩|Practice|練習|연습|Práctica|Treino|Entraînement|Übung|Latihan
战斗记录与存档|Saves
护甲抵挡|Blocked
钢翼督战官|Steel Marshal
合金卫城|Alloy Citadel
赤轨双锋|Twin Engines
侧翼扫荡|Flank sweep
双壁合围|Closing walls
折返扫射|Return sweep
标准弹|Standard
新兵|Recruit
斥候|Scout
先锋|Vanguard
雷卫|Storm Guard
星卫|Star Guard
霜骑|Ice Rider
天穹|Sky
当前|Current
上阵|Deploy
单人出发|Solo
战斗结束|Run over
行动中|In progress
记录|History
次|×
人|units
名|rank
队长|Captain
剩余|Left
未收集|Locked
已实战|Owned
实战中获得，拖动可预览|Drag to rotate
拖动旋转|Rotate
是否|Confirm
触碰两侧光印|Touch both beacons
跟随移动浮艇|Follow the ship
留在光圈中清怪|Fight inside the circle
原地充能，再冲向外圈|Charge, then dash out
依次停在三个标记|Hold on 3 markers
跟随变速风眼|Follow the eye
每击破 4 个换边|Switch after 4 kills
取芯后送到中线|Carry core to center
亮起时接住光点|Catch lit targets
先守中路，再向两翼展开|Center then flanks
追上移动的两枚磁核|Catch 2 moving cores
连续击破，不要断连|Keep the combo going
接货，横穿，再返回|Cross and return
清怪蓄能，停稳释放|Kill then hold
守住两条外侧通道|Hold both edges
在移动光圈中清怪|Fight in the moving circle
无尽|ENDLESS
公路|ROAD
无尽公路|Endless Road
无尽远征|Endless Run|無限遠征|무한 원정|Expedición|Expedição|Expédition|Endloslauf|Ekspedisi
无尽战线|Endless|無限戦線|무한 전선|Sin fin|Sem fim|Sans fin|Endlos|Tanpa akhir
从第一关开始，成长全程保留|Start from 1. Keep all upgrades.|第1区から強化を引き継いで進む|1구역부터 모든 강화 유지|Empieza en 1 y conserva tus mejoras|Comece no 1 e mantenha as melhorias|Départ au 1, bonus conservés|Ab 1 mit allen Upgrades weiterspielen|Mulai dari 1, simpan peningkatan
第五关 · 突破重装防线|Stage 5 · Break the armor|第5区・装甲突破|5구역 · 장갑 돌파|Fase 5 · Rompe la defensa|Fase 5 · Rompa a defesa|Zone 5 · Brisez la défense|Abschnitt 5 · Panzerwall|Area 5 · Tembus pertahanan
先破左侧护锁车，再靠右拆锁|Clear guards on the left, unlock on the right|左の護衛を倒し右の錠を壊す|왼쪽 호위차 격파 후 오른쪽 잠금 해제|Derrota a la escolta izquierda y abre a la derecha|Vença a escolta à esquerda e abra à direita|Éliminez la garde à gauche, ouvrez à droite|Links Eskorte besiegen, rechts entriegeln|Kalahkan penjaga kiri, buka kunci kanan
登上红色列车，守住至少四枚电芯|Board the red train. Save four cells.|赤い列車に乗り電池を4つ守る|열차에 올라 전지 4개 지키기|Sube al tren rojo y salva 4 baterías|Suba no trem e salve 4 baterias|Montez à bord et sauvez 4 cellules|Einsteigen und 4 Zellen retten|Naik kereta dan amankan 4 sel
接通三处道岔，再拉车撞盾|Link three switches, then ram the shields|分岐器3つをつなぎ盾に突撃|분기기 3개 연결 후 방패 돌파|Activa 3 desvíos y rompe los escudos|Ative 3 desvios e rompa os escudos|Activez 3 aiguillages puis brisez les boucliers|3 Weichen stellen, Schilde rammen|Aktifkan 3 wesel lalu tabrak perisai
进入无尽远征，继续向前|New contracts every sector|区間ごとに新しい任務|구역마다 새로운 임무|Misiones por sector|Missões por setor|Missions par zone|Neue Aufträge je Gebiet|Misi baru tiap area
左右移动，自动攻击，过门强化|Move sideways. Auto-fire. Pick a gate.|左右に移動・自動攻撃・ゲートで強化|좌우 이동 · 자동 공격 · 게이트 강화|Deslízate, ataca y elige un portal|Deslize e escolha um portal|Glissez et choisissez une porte|Ausweichen und Tore wählen|Geser dan pilih gerbang
01 完整开局　·　05–09 本地跳关试玩|01 Full run · 05+ Practice|01 最初から・05以降は練習|01 처음부터 · 05+ 연습|01 Inicio · 05+ Práctica|01 Início · 05+ Treino|01 Début · 05+ Entraînement|01 Start · 05+ Übung|01 Awal · 05+ Latihan
开始游戏|Play|スタート|게임 시작|Jugar|Jogar|Jouer|Spielen|Main
从第|Start at|開始|시작|Jugar|Iniciar|Départ|Start|Mulai
关出发| |区|구역| | | | |
玩法|Guide|遊び方|가이드|Guía|Guia|Guide|Hilfe|Panduan
试玩指南|Field guide|ガイド|플레이 안내|Guía|Guia|Guide|Anleitung|Panduan
玩法说明|How to play|遊び方|게임 방법|Cómo jugar|Como jogar|Règles|Spielregeln|Cara main
战斗记录|History|戦績|기록|Historial|Histórico|Historique|Verlauf|Riwayat
继续上局|Continue|再開|이어하기|Continuar|Continuar|Reprendre|Weiter|Lanjut
基地强化|Base|基地強化|기지 강화|Base|Base|Base|Basis|Markas
本地试玩 · 不计排名|Offline demo|ローカル体験版|로컬 체험판|Prueba local|Teste local|Démo locale|Lokale Demo|Demo lokal
设置|Settings|設定|설정|Ajustes|Ajustes|Options|Optionen|Setelan
作战设置|Settings|戦闘設定|전투 설정|Ajustes|Configuração|Paramètres|Optionen|Pengaturan
横移灵敏度|Sensitivity|操作感度|이동 감도|Sensibilidad|Sensibilidade|Sensibilité|Empfindlichkeit|Sensitivitas
镜头跟随|Camera tracking|カメラ追従|카메라 추적|Cámara|Câmera|Suivi caméra|Kamera|Kamera
特效与震动|Effects & shake|演出と振動|효과 및 진동|Efectos y vibración|Efeitos e vibração|Effets et vibrations|Effekte und Beben|Efek dan getar
画面质量|Graphics|画質|화질|Gráficos|Gráficos|Graphismes|Grafik|Grafik
自动|Auto|自動|자동|Auto|Auto|Auto|Auto|Otomatis
流畅|Fast|軽量|성능|Fluido|Rápido|Fluidité|Schnell|Lancar
标准|Normal|標準|표준|Normal|Normal|Normal|Normal|Normal
精细|High|高品質|고화질|Alto|Alta|Élevé|Hoch|Tinggi
自动瞄准辅助|Aim assist|照準補助|조준 보조|Ayuda de mira|Mira assistida|Aide à la visée|Zielhilfe|Bantuan bidik
战斗音效|Sound effects|効果音|효과음|Efectos de sonido|Efeitos sonoros|Effets sonores|Soundeffekte|Efek suara
背景音乐|Music|音楽|음악|Música|Música|Musique|Musik|Musik
声音测试|Audio test|試聴|소리 확인|Probar audio|Testar áudio|Test audio|Tontest|Uji suara
恢复并试听|Test audio|再生|재생|Escuchar|Ouvir|Écouter|Abspielen|Putar
声音|Sound|音声|소리|Sonido|Som|Son|Ton|Suara
开|On|オン|켜기|Sí|Sim|Oui|An|Aktif
关|Off|オフ|끄기|No|Não|Non|Aus|Mati
暂停|Pause|一時停止|일시정지|Pausa|Pausa|Pause|Pause|Jeda
作战暂停|Paused|一時停止|일시정지|En pausa|Pausado|En pause|Pause|Dijeda
继续战斗|Resume|再開|계속|Continuar|Continuar|Reprendre|Weiter|Lanjut
继续前进|Continue|続ける|계속|Continuar|Continuar|Continuer|Weiter|Lanjut
提前结算|End run|終了|종료|Finalizar|Encerrar|Terminer|Beenden|Akhiri
主动结算|Run ended|途中終了|직접 종료|Fin|Encerrado|Fin|Beendet|Selesai
本局结算|Results|リザルト|결과|Resultados|Resultados|Résultats|Ergebnis|Hasil
行动结束|Run over|戦闘終了|전투 종료|Fin de partida|Fim de jogo|Fin de partie|Lauf beendet|Selesai
本局成长|Upgrades|今回の強化|이번 성장|Mejoras|Melhorias|Bonus|Upgrades|Peningkatan
保存返回|Save & back|保存して戻る|저장 후 뒤로|Guardar|Salvar|Enregistrer|Speichern|Simpan
返回|Back|戻る|뒤로|Volver|Voltar|Retour|Zurück|Kembali
关闭|Close|閉じる|닫기|Cerrar|Fechar|Fermer|Schließen|Tutup
试玩首页|Home|ホーム|홈|Inicio|Início|Accueil|Start|Beranda
返回首页|Home|ホーム|홈|Inicio|Início|Accueil|Start|Beranda
再来一局|Retry|再挑戦|다시 도전|Otra vez|De novo|Rejouer|Nochmal|Ulangi
装备图鉴|Gear|装備図鑑|장비 도감|Equipo|Itens|Arsenal|Ausrüstung|Peralatan
本局战绩|Result|今回の戦績|전투 결과|Resultado|Resultado|Résultat|Ergebnis|Hasil
保存战绩图片 / 分享|Save or share|戦績を保存・共有|저장 및 공유|Guardar o compartir|Salvar / compartilhar|Sauver / partager|Speichern / Teilen|Simpan / bagikan
排行榜|Rankings|ランキング|순위|Clasificación|Ranking|Classement|Rangliste|Peringkat
本机排行|Scores|端末順位|기기 순위|Récords|Placar|Scores|Rekorde|Skor
全球排行榜|Global ranking|世界ランキング|전체 순위|Ranking mundial|Ranking global|Classement mondial|Weltrangliste|Peringkat global
本周排行榜|Weekly ranking|週間ランキング|주간 순위|Ranking semanal|Ranking semanal|Classement hebdo|Wochenrangliste|Peringkat mingguan
输入昵称|Enter name|名前を入力|닉네임 입력|Apodo|Apelido|Pseudo|Spielername|Nama
修改昵称|Edit name|名前を変更|닉네임 수정|Editar nombre|Editar nome|Modifier le nom|Name ändern|Ubah nama
玩家档案|Player|プロフィール|프로필|Jugador|Perfil|Profil|Profil|Pemain
保存|Save|保存|저장|Guardar|Salvar|Enregistrer|Speichern|Simpan
保存图片|Save image|画像を保存|이미지 저장|Guardar imagen|Salvar imagem|Enregistrer|Bild speichern|Simpan gambar
系统分享|Share|共有|공유|Compartir|Compartilhar|Partager|Teilen|Bagikan
复制战绩和链接|Copy score & link|戦績とリンクをコピー|점수와 링크 복사|Copiar enlace|Copiar link|Copier le lien|Link kopieren|Salin tautan
返回游戏|Back to game|ゲームに戻る|게임으로|Volver al juego|Voltar ao jogo|Retour au jeu|Zum Spiel|Kembali
访客战绩|Guest|ゲスト|게스트|Invitado|Visitante|Invité|Gast|Tamu
本局分数|Score|スコア|점수|Puntos|Pontos|Score|Punkte|Skor
最高战斗分|Best score|最高点|최고 점수|Récord|Recorde|Record|Rekord|Skor terbaik
刷新纪录|New best|新記録|신기록|Nuevo récord|Novo recorde|Record|Rekord|Rekor baru
精准过门|Perfect gates|正確な通過|정밀 통과|Portales perfectos|Portais perfeitos|Portes parfaites|Perfekte Tore|Gerbang sempurna
击破|Kills|撃破|처치|Bajas|Abates|K.-O.|Treffer|Kalahkan
首领|Boss|ボス|보스|Jefe|Chefe|Boss|Boss|Bos
最高连击|Best combo|最大コンボ|최고 콤보|Mejor combo|Maior combo|Meilleur combo|Beste Serie|Kombo terbaik
极限闪避|Close dodges|回避成功|아슬한 회피|Esquivas|Esquivas|Esquives|Ausweichen|Hindaran
积分|Credits|ポイント|포인트|Créditos|Créditos|Crédits|Credits|Kredit
升级|Upgrade|強化|강화|Mejorar|Melhorar|Améliorer|Verbessern|Tingkatkan
已满级|Max|最大|최대|Máx.|Máx.|Max|Max|Maks
起始弹量|Starting shots|初期弾数|시작 탄 수|Disparos iniciales|Tiros iniciais|Tirs initiaux|Startschüsse|Peluru awal
队长生命|Captain HP|隊長の体力|대장 체력|Vida inicial|Vida inicial|PV de départ|Start-LP|HP awal
基础火力|Base power|基礎威力|기본 위력|Potencia base|Poder base|Puissance|Basiskraft|Daya awal
初始装甲|Starting armor|初期装甲|시작 장갑|Armadura inicial|Armadura inicial|Armure initiale|Startpanzerung|Armor awal
支援储能|Support energy|支援エネルギー|지원 에너지|Energía|Energia|Énergie|Energie|Energi
主武器|Primary|主武器|주무기|Principal|Principal|Principale|Primär|Utama
主枪|Primary|主武器|주무기|Principal|Principal|Principale|Primär|Utama
副武器|Sidearm|副武器|보조 무기|Secundaria|Secundária|Secondaire|Sekundär|Sekunder
副武|Sidearm|副武器|보조 무기|Secundaria|Secundária|Secondaire|Sekundär|Sekunder
士兵|Squad|部隊|분대|Escuadrón|Tropa|Escouade|Trupp|Pasukan
机甲|Mech|メカ|기갑|Meca|Meca|Méca|Mech|Mecha
召唤物|Allies|召喚|소환|Aliados|Aliados|Alliés|Begleiter|Sekutu
召唤|Summon|召喚|소환|Invocar|Invocar|Invocation|Rufen|Panggil
空中支援|Air support|航空支援|공중 지원|Apoyo aéreo|Apoio aéreo|Appui aérien|Lufthilfe|Bantuan udara
火力支援|Support|支援|지원|Apoyo|Apoio|Appui|Hilfe|Bantuan
支援|Support|支援|지원|Apoyo|Apoio|Appui|Hilfe|Bantuan
生命|HP|体力|체력|Vida|Vida|PV|LP|HP
生命上限|Max HP|最大体力|최대 체력|Vida máx.|Vida máx.|PV max|Max. LP|HP maks
恢复生命|Heal|回復|회복|Curar|Curar|Soin|Heilen|Pulih
子弹|Shots|弾数|탄 수|Tiros|Tiros|Tirs|Schüsse|Peluru
威力|Power|威力|위력|Potencia|Poder|Force|Stärke|Daya
射速|Fire rate|連射速度|연사 속도|Cadencia|Cadência|Cadence|Feuerrate|Laju
射程|Range|射程|사거리|Alcance|Alcance|Portée|Reichweite|Jarak
弹射|Bounce|跳弾|도탄|Rebote|Ricochete|Rebond|Abprall|Pantul
护甲|Armor|装甲|장갑|Armadura|Armadura|Armure|Panzerung|Armor
装甲|Armor|装甲|장갑|Armadura|Armadura|Armure|Panzerung|Armor
军团威力|Squad power|部隊威力|분대 위력|Poder del grupo|Poder da tropa|Force équipe|Truppstärke|Daya pasukan
士兵弹量|Squad shots|部隊弾数|분대 탄 수|Tiros del grupo|Tiros da tropa|Tirs équipe|Truppschüsse|Peluru tim
全军晋阶|Rank up|昇格|승급|Ascenso|Promoção|Promotion|Aufstieg|Naik pangkat
强化|Boost|強化|강화|Mejora|Melhoria|Bonus|Bonus|Perkuat
装备|Gear|装備|장비|Equipo|Itens|Arme|Ausrüstung|Peralatan
护盾|Shield|シールド|보호막|Escudo|Escudo|Bouclier|Schild|Perisai
核心|Core|コア|코어|Núcleo|Núcleo|Noyau|Kern|Inti
补给|Supply|補給|보급|Suministro|Suprimento|Ravitaillement|Vorrat|Pasokan
就绪|Ready|準備完了|준비|Listo|Pronto|Prêt|Bereit|Siap
我|ME|自分|나|YO|EU|MOI|ICH|AKU
重装|Heavy|重装|중장|Pesado|Pesado|Lourd|Schwer|Berat
超频|Overdrive|加速|가속|Impulso|Impulso|Turbo|Turbo|Turbo
战技|Skill|スキル|기술|Técnica|Técnica|Technique|Fähigkeit|Skill
觉醒|Awaken|覚醒|각성|Despertar|Despertar|Éveil|Erwachen|Bangkit
同系满 3 点，自动觉醒|3 points to awaken|同系3点で覚醒|같은 계열 3점으로 각성|3 puntos para despertar|Desperte com 3 pontos|Éveil à 3 points|3 Punkte für Erwachen|3 poin untuk bangkit
强化门 +1　·　宝箱卡 +2　·　本局唯一|Gate +1 · Card +2 · One skill|門 +1・カード +2・一つ限定|문 +1 · 카드 +2 · 한 개|Portal +1 · Carta +2|Portal +1 · Carta +2|Porte +1 · Carte +2|Tor +1 · Karte +2|Gerbang +1 · Kartu +2
首领宝箱|Boss chest|ボスの宝箱|보스 상자|Cofre del jefe|Baú do chefe|Coffre du boss|Boss-Truhe|Peti bos
选择一项强化|Choose an upgrade|強化を1つ選択|강화 하나 선택|Elige una mejora|Escolha uma melhoria|Choisir un bonus|Upgrade wählen|Pilih satu
选择|Pick|選択|선택|Elegir|Escolher|Choisir|Wählen|Pilih
获得|Get|獲得|획득|Obtener|Obter|Obtenir|Holen|Ambil
进化|Evolve|進化|진화|Evolución|Evoluir|Évolution|Entwickeln|Evolusi
融合|Fusion|融合|융합|Fusión|Fusão|Fusion|Fusion|Gabung
定型|Equip|装備|장착|Equipar|Equipar|Équiper|Anlegen|Pakai
增幅|Amplify|増幅|증폭|Amplificar|Ampliar|Amplifier|Verstärken|Perkuat
升级卡|Upgrade|強化|강화|Mejora|Melhoria|Bonus|Bonus|Tingkatkan
换一批|Reroll|再抽選|다시 뽑기|Cambiar|Trocar|Relancer|Neu ziehen|Acak
刷新|Reroll|更新|갱신|Renovar|Trocar|Relancer|Neu|Acak
保存后返回|Save & exit|保存して戻る|저장 후 종료|Guardar y salir|Salvar e sair|Sauver et quitter|Speichern|Simpan
破阵|Breach|突破|돌파|Ruptura|Ruptura|Percée|Durchbruch|Terobos
同系连过 3 门 · 躲重装|3 gates in one line · Dodge heavies|同系の門を3回・重装を回避|같은 문 3개 · 중장 회피|3 del mismo tipo · Esquiva|3 do mesmo tipo · Desvie|3 mêmes portes · Esquivez|3 gleiche Tore · Ausweichen|3 jenis sama · Hindari
破阵满级 · 火力全开|Breach at max power|突破力最大|돌파 최대|Potencia máxima|Potência máxima|Force maximale|Maximale Kraft|Daya maksimal
车锁|Locks|錠|잠금|Cierres|Travas|Verrous|Riegel|Kunci
护锁车|Escort|護衛車|호위차|Escolta|Escolta|Garde|Wache|Penjaga
← 对准左侧护锁车|← Line up with escort|← 左の護衛に合わせる|← 호위차 조준|← Apunta a la escolta|← Mire na escolta|← Visez la garde|← Wache anvisieren|← Bidik penjaga
稳住破盾|Hold to break|停止して解除|멈춰서 해제|Mantén posición|Mantenha|Tenez|Halten|Tahan
集火护锁车|Focus the escort|護衛を倒せ|호위차 집중|Ataca la escolta|Ataque a escolta|Visez la garde|Wache besiegen|Serang penjaga
下一辆护锁车|Next escort
下辆护锁车|Escort in|次の護衛|다음 호위차|Escolta en|Escolta em|Garde à|Wache in|Penjaga
右移对准金锁 →|Shoot lock →|右の錠を狙え →|오른쪽 잠금 →|Cierre →|Trava →|Verrou →|Riegel →|Kunci →
先过门强化|Take a gate|門を通過|문 통과|Cruza el portal|Passe pelo portal|Passez la porte|Tor wählen|Pilih gerbang
保持右侧 · 正在拆锁|Hold right|右を維持|오른쪽 유지|Mantén derecha|Fique à direita|Restez à droite|Rechts halten|Tahan kanan
列车已接管|Captured|奪取成功|탈취 성공|Capturado|Capturado|Train pris|Erobert|Direbut
向右拖过接驳桥 →|Board on right →|右に乗り移る →|오른쪽 탑승 →|Sube a la derecha →|Embarque à direita →|Montez à droite →|Rechts einsteigen →|Naik di kanan →
登车|Board|乗車|탑승|Sube|Embarque|Montez|Einsteigen|Naik
登车中|Boarding|乗車中|탑승 중|Subiendo|Embarcando|En route|Einstieg|Naik
全队跟上 · 转入车顶|Move to roof|屋根へ|지붕으로|Al techo|Para o teto|Sur le toit|Zum Dach|Ke atap
向右移动登车，战斗才会开始|Move right to board|右に移動して開始|오른쪽으로 이동|Ve a la derecha|Vá à direita|Allez à droite|Nach rechts|Geser kanan
电芯|Cells|電池|전지|Celdas|Células|Cellules|Zellen|Sel
窃能者|Thief|強奪兵|도둑|Ladrón|Ladrão|Voleur|Dieb|Pencuri
右移保护电芯 →|Save right →|右を守る →|오른쪽 방어 →|Defiende →|Defenda →|Défendez →|Rechts sichern →|Jaga kanan →
← 左移保护电芯|← Save left|← 左を守る|← 왼쪽 방어|← Defiende|← Defenda|← Défendez|← Links sichern|← Jaga kiri
守住位置 · 击破窃能者|Hold on thief|強奪兵を倒せ|도둑 처치|Ataca al ladrón|Ataque o ladrão|Visez le voleur|Dieb besiegen|Hajar pencuri
下一站|Next|次|다음|Siguiente|Próximo|Suite|Nächste|Berikut
稳住接通道岔|Hold switch|停止して接続|멈춰 연결|Mantén|Mantenha|Tenez|Halten|Tahan
← 左侧接通|← Left switch|← 左へ|← 왼쪽|← Izquierda|← Esquerda|← Gauche|← Links|← Kiri
向右接通 →|Right switch →|右へ →|오른쪽 →|Derecha →|Direita →|Droite →|Rechts →|Kanan →
回中间接通|Hold center|中央で停止|중앙 유지|Al centro|Centro|Au centre|Mitte halten|Tahan tengah
撞盾|Ram|突撃|충돌|Choque|Choque|Impact|Rammen|Tabrak
拉紧|Pull|引く|당겨|Tira|Puxe|Tirez|Ziehen|Tarik
稳住|Hold|停止|유지|Mantén|Segure|Tenez|Halten|Tahan
冲到这里|Rush here|ここへ|여기로|Aquí|Aqui|Ici|Hierher|Ke sini
先停在左内圈|Hold inner left|左内側で停止|왼쪽 안쪽 유지|Izq. interior|Esq. interna|Intérieur gauche|Innen links|Kiri dalam
← 左侧拉紧|← Pull left|← 左へ|← 왼쪽|← Izquierda|← Esquerda|← Gauche|← Links|← Kiri
右侧拉紧 →|Pull right →|右へ →|오른쪽 →|Derecha →|Direita →|Droite →|Rechts →|Kanan →
中间稳住|Hold center|中央で停止|중앙 유지|Centro|Centro|Au centre|Mitte halten|Tahan tengah
← 冲向左边|← Dash left|← 左へ急げ|← 왼쪽 돌진|← Izquierda|← Esquerda|← Gauche|← Links|← Kiri
冲向右边 →|Dash right →|右へ急げ →|오른쪽 돌진 →|Derecha →|Direita →|Droite →|Rechts →|Kanan →
突围|Breakout|突破|돌파|Escapa|Ruptura|Percée|Ausbruch|Terobos
守住|Hold|防衛|방어|Resiste|Resista|Tenez|Halten|Tahan
清剿援军|Clear reinforcements|増援を倒す|지원군 격파|Elimina refuerzos|Derrote reforços|Détruisez les renforts|Verstärkung besiegen|Kalahkan bantuan
横风向右 →|Gust →|横風 →|횡풍 →|Viento →|Vento →|Vent →|Wind →|Angin →
← 横风向左|← Gust|← 横風|← 횡풍|← Viento|← Vento|← Vent|← Wind|← Angin
向右躲 →|Dodge →|右に回避 →|회피 →|Esquiva →|Desvie →|Esquive →|Ausweichen →|Hindari →
← 向左躲|← Dodge|← 左に回避|← 회피|← Esquiva|← Desvie|← Esquive|← Ausweichen|← Hindari
已避开|Safe|安全|안전|A salvo|Seguro|À l’abri|Sicher|Aman
来弹|Incoming|着弾|탄환|Alerta|Alerta|Alerte|Alarm|Awas
必杀|Lethal|必殺|즉사|Letal|Letal|Fatal|Tödlich|Fatal
左门|Left|左|왼쪽|Izq.|Esq.|Gauche|Links|Kiri
右门|Right|右|오른쪽|Der.|Dir.|Droite|Rechts|Kanan
分|pts|点|점|pts|pts|pts|Pkt.|poin
秒|s|秒|초|s|s|s|s|d
左|Left|左|왼쪽|Izq.|Esq.|Gauche|Links|Kiri
右|Right|右|오른쪽|Der.|Dir.|Droite|Rechts|Kanan
已锁定|Locked|ロック|고정|Fijado|Travado|Verrouillé|Erfasst|Terkunci
补给空投|Supply drop|空中補給|보급 투하|Suministros|Suprimentos|Parachutage|Abwurf|Bantuan
补给接力|Relay|補給リレー|보급 릴레이|Relevo|Revezamento|Relais|Staffel|Estafet
向右接取 →|Collect →|右へ →|획득 →|Recoge →|Pegue →|Prenez →|Nehmen →|Ambil →
← 向左接取|← Collect|← 左へ|← 획득|← Recoge|← Pegue|← Prenez|← Nehmen|← Ambil
保持站位|Hold|停止|유지|Mantén|Mantenha|Tenez|Halten|Tahan
← 左移破盾|← Break shield|← 盾を破る|← 방패 파괴|← Rompe|← Rompa|← Brisez|← Schildbruch|← Hancurkan
右移破盾 →|Break shield →|盾を破る →|방패 파괴 →|Rompe →|Rompa →|Brisez →|Schildbruch →|Hancurkan →
01 完整开局　·　05+ 本地跳关试玩|01 Full run · 05+ Practice|01 最初から・05以降は練習|01 처음부터 · 05+ 연습|01 Inicio · 05+ Práctica|01 Início · 05+ Treino|01 Début · 05+ Entraînement|01 Start · 05+ Übung|01 Awal · 05+ Latihan
左右移动选门　·　自动射击|Move to a gate · Auto-fire|左右で門を選ぶ・自動射撃|좌우로 문 선택 · 자동 공격|Elige un portal · Auto|Escolha o portal · Auto|Choisis une porte · Auto|Tor wählen · Autofeuer|Pilih gerbang · Otomatis
左路|Left|左|왼쪽|Izq.|Esq.|Gauche|Links|Kiri
右路|Right|右|오른쪽|Der.|Dir.|Droite|Rechts|Kanan
同系满 3 点自动觉醒　门 +1 / 卡 +2|Awaken at 3 points · Gate +1 / Card +2|3点で覚醒・門 +1 / カード +2|3점 각성 · 문 +1 / 카드 +2|Despierta con 3 puntos · Portal +1 / Carta +2|3 pontos · Portal +1 / Carta +2|Éveil à 3 points · Porte +1 / Carte +2|3 Punkte · Tor +1 / Karte +2|3 poin · Gerbang +1 / Kartu +2
连续三道门选择同系强化，叠加破阵。改选其他路线不会扣掉已获得的层数。|Take three matching gates in a row to gain a breach stack. Switching paths keeps completed stacks.|同系の門を3連続で通ると突破力が上がる。獲得済みの段階は残る。|같은 계열 문을 3번 연속 통과하면 돌파가 올라갑니다. 쌓은 단계는 유지됩니다.|Tres portales iguales seguidos mejoran la ruptura. Conservas los niveles al cambiar.|Três portais iguais seguidos dão ruptura. Os níveis ficam mesmo ao trocar.|Trois portes identiques de suite augmentent la percée. Les niveaux acquis restent.|Drei gleiche Tore in Folge stärken den Durchbruch. Erreichte Stufen bleiben.|Pilih 3 gerbang sejenis berturut-turut. Tingkat yang didapat tetap ada.
左移对准护锁车，破盾并击败精英，再靠右拆锁。全程六组。|Hold left to break the escort shield. Defeat it, then move right to open the lock. Repeat six times.|左で護衛の盾を破り、倒して右で解錠。全部で6回。|왼쪽에서 호위차의 방패를 깨고 처치한 뒤 오른쪽 잠금을 해제합니다. 총 6회.|Rompe el escudo de la izquierda y derrota al guardia. Abre a la derecha. Seis veces.|Vença a guarda à esquerda e abra a trava à direita. Repita 6 vezes.|Brisez le bouclier à gauche et battez la garde. Ouvrez à droite. Six fois.|Links den Schild und die Eskorte besiegen, dann rechts öffnen. Sechsmal.|Kalahkan pengawal di kiri lalu buka kunci kanan. Ulangi 6 kali.
向右过桥，守住六枚电芯中的四枚。错过可以追回。|Board on the right. Save four of six cells. Lost cells can be recovered.|右から乗車し、電池6個のうち4個を守る。取り戻しも可能。|오른쪽으로 탑승하고 전지 6개 중 4개를 지키세요. 회수도 가능합니다.|Sube por la derecha y salva 4 de 6 celdas. Puedes recuperarlas.|Suba pela direita e salve 4 de 6 células. Pode recuperá-las.|Montez à droite. Sauvez 4 cellules sur 6. Un rattrapage est possible.|Rechts aufsteigen, 4 von 6 Zellen retten. Verlorene Zellen sind zurückholbar.|Naik di kanan. Lindungi 4 dari 6 sel. Sel yang hilang bisa direbut kembali.
先接通左、右、中三个道岔。拉车撞盾三次，按光圈提示停稳或换边。|Link left, right, then center. Ram three shields. Stop at each glowing ring before crossing.|左、右、中央の順で接続。光る輪で止まり、3回突撃する。|왼쪽, 오른쪽, 중앙 순으로 연결하고 빛나는 원에서 멈춘 뒤 방패를 3번 들이받으세요.|Activa izquierda, derecha y centro. Para en los aros y embiste 3 veces.|Ative esquerda, direita e centro. Pare nos aros e ataque 3 vezes.|Activez gauche, droite et centre. Arrêtez-vous dans les cercles et foncez 3 fois.|Links, rechts, Mitte verbinden. Im Ring halten und dreimal rammen.|Hubungkan kiri, kanan, tengah. Berhenti di lingkaran lalu tabrak 3 kali.
完成任务和 19 道门后，还要守住 30 秒并击破 90 名援军。|Finish the mission and 19 gates. Survive 30 seconds and defeat 90 reinforcements.|任務と19の門の後、30秒守り90体撃破。|임무와 문 19개 후 30초 동안 버티고 90명 처치.|Tras 19 portales y la misión, resiste 30 s y derrota a 90.|Após a missão e 19 portais, resista 30 s e derrote 90.|Après la mission et 19 portes, tenez 30 s et éliminez 90 ennemis.|Nach Auftrag und 19 Toren noch 30 s halten und 90 Gegner besiegen.|Setelah misi dan 19 gerbang, bertahan 30 d dan kalahkan 90 musuh.
列车关同系满 3 点自动觉醒。门 +1，卡 +2，5 和 7 点强化，选卡后技能保留。|Train stages grant one skill at 3 points. Gates +1, cards +2. Upgrade at 5 and 7 points. The skill persists.|列車区間は同系3点で覚醒。門+1、カード+2、5点と7点で強化。|열차 구간은 같은 계열 3점에서 각성. 문 +1, 카드 +2. 5점과 7점에서 강화.|Tren: 3 puntos despiertan una habilidad. Portal +1, carta +2. Mejora a 5 y 7.|No trem, 3 pontos despertam a habilidade. Portal +1, carta +2. Melhora em 5 e 7.|Éveil à 3 points dans le train. Porte +1, carte +2. Bonus à 5 et 7.|Im Zug Fähigkeit ab 3 Punkten. Tor +1, Karte +2. Stärker bei 5 und 7.|Di kereta, 3 poin membuka skill. Gerbang +1, kartu +2. Naik di 5 dan 7.
从第 9 关起完成沿途悬赏，每三次额外获得星核和支援。跳关试玩成绩不入榜。|From stage 9, every 3 contracts grant a core and support. Practice runs are unranked.|第9区から任務3回でコアと支援。練習はランキング対象外。|9구역부터 임무 3회마다 코어와 지원. 연습은 순위 제외.|Desde la fase 9, cada 3 contratos dan núcleo y apoyo. La práctica no puntúa.|Da fase 9 em diante, 3 contratos dão núcleo e apoio. Treino sem ranking.|Dès la zone 9, 3 contrats donnent un noyau et un appui. Entraînement hors classement.|Ab 9 geben 3 Aufträge Kern und Hilfe. Übung zählt nicht.|Mulai area 9, 3 kontrak memberi inti dan bantuan. Latihan tidak masuk peringkat.
夺车|Hijack|列車奪取|열차 탈취|Asalto|Assalto|Assaut|Übernahme|Rebut
等待首次成绩|No scores yet|まだ記録なし|기록 없음|Sin resultados|Sem placar|Aucun score|Keine Punkte|Belum ada skor
分享|Share|共有|공유|Compartir|Compartilhar|Partager|Teilen|Bagikan
分享本局战绩|Share your run|戦績を共有|결과 공유|Compartir|Compartilhar|Partager|Teilen|Bagikan
巅峰冠军|Champion|優勝|우승|Campeón|Campeão|Champion|Sieger|Juara
荣耀亚军|Runner-up
勇毅季军|Third place
行进|Distance
击破首领|Bosses
专精|Mastery
触碰|Touch
夺取列车|Train heist
车顶攻防|Rooftop
破盾决战|Rail assault
空袭|Air raid
首次选定主枪，之后同款强化、异款融合|Same gear upgrades. Different gear combines.
红色路障，绕开或使用支援摧毁|Dodge the barrier or call support
自动觉醒|Awakening
连胜|Streak
三连射|Triple shot
双连射|Double shot
扇形散射|Fan
贯穿弹|Pierce
连锁电弧|Chain
范围爆炸|Blast
交叉双束|Crossfire
追踪弹|Homing
冰冻穿透|Frost pierce
追加|Extra
弹效|Ammo
弹药效果|Ammo
弹种|Ammo
弹|Ammo
兵种|Unit
小队|Squad
伙伴|Ally
烈焰|Fire
冰霜|Frost
电弧|Arc
伙伴火力|Ally power
双重悬赏|Double contract
组合任务|Combo mission
芯片|Chip
极限远征|Endurance
先碰金星|Touch star
保持蓄盾|Hold shield
自动瞄准|Aim assist
装甲车|Armored van
星轨|Star rail
方向|Lane
充满|Full
破盾|Break shield
道岔接通|Connected
已到位|Ready
落点|Impact
瞄准辅助|Aim assist
同系每过 3 门|Match 3 gates
连续同系 3 门|Match 3 gates
同系连过 3 门|Match 3 gates
本技基础威力|Base power
选一种进化，或拿另一项强化|Choose an evolution or upgrade
选强化 · 同时获得芯片|Choose an upgrade + chip
维持|Maintain
基础|Basic
加入|Join
载入|Load
调整|Adjust
重击|Smash
撞击|Ram
机甲冲击|Mech slam
医疗|Medic
兵力|Troops
空投|Supply
补满队伍，多余士兵计入训练|Fill the squad, train with extras
立即结束冷却，能量回满|Reset cooldown and refill energy
已有装备|Owned gear
秒后可用|s until ready
增援 5 人|Squad +5
登车成功|On board
沿途|Ahead
军阶|Rank
破甲解除|Armor restored
主动|Active
觉醒中|Awakening
警告|Warning
精准|Perfect
靠近自动拾取|Move close to collect
攻击|Attack
连锁|Chain
射击|Shoot
过关|Clear
移动|Move
信号|Signal
兑付|Redeem
首领击破|Boss down
控制|Control
补甲|Repair
复苏|Revive
回血|Heal
回左路|Back left
回右路|Back right
漏敌会积压|Enemies are slipping through
击破同侧敌人可减压|Clear enemies on the same side
单人|Solo
积分不足|Not enough credits
支援充满|Support ready
空袭预警|Air raid
左右移动|Move sideways
点击|Tap
关卡|Stage
无尽|Endless
阻挡|Block
冲锋|Charge
标记|Mark
支援冷却|Support cooldown
车头易主|Captured
下一战|Next
资料|Info
阵容|Squad
按空格|Space
额外获得|Bonus
冲刺|Sprint
横扫|Sweep
冰冻|Freezing
终阶|Final tier
召唤强化|Ally power
装备强化|Gear upgrade
支援物资|Support box
满编|Full
连续|Chain
第|No.
首领护盾解除中|Shield dropping
每 5 轮追加贯穿光束|Piercing ray every 5 volleys
拾取宝箱后增援 6 人，两翼定期冲锋|6 troops per chest plus wing charges
每次震荡向左右扩散冲击|Slams hit both flanks
伙伴出击附带连锁电弧|Allies fire chain lightning
副武器追加双向飞盘|Extra discs on both sides
局部轰炸拦截远处敌弹，载荷可强化破核伤害|Intercept shots and damage cores
生命脉冲回血并追加破核伤害，进化后闪避重击可恢复已损生命的 6%|Heal on pulse. Dodge heavy hits to restore 6% lost HP.
七曜棱镜|Solar Prism
恒星风暴|Solar Storm
千骑破阵|Rider Charge
永冻堡垒|Ice Citadel
天罚雷神|Storm Titan
双星引擎|Twin Star Engine
赤焰双生|Twin Flames
群狼夜行|Night Hunt
月蚀星环|Eclipse Ring
天网封锁|Sky Net
北斗天阵|Star Array
极光舰队|Aurora Fleet
常青之盾|Verdant Shield
不屈之心|Defiant Heart
聚光棱芯|Prism Core
贯日长虹|Solar Ray
多束会合，沿瞄准线持续贯穿|Sustained piercing beam
远征军旗|Banner
双翼军团|Twin Wings
左右先锋自主冲锋，向中路合击|Flanks rush the center
重装引擎|Steel Drive
撼地巨神|Titan
双拳震荡后在脚下叠出冲击环|Shock ring after punches
万兽之契|Beast Pact
吞星巨兽|Star Eater
伙伴合击，巨兽踏入敌阵并喷出火焰|Blazing joint strike
飞轮匣|Disc Case
月蚀列阵|Eclipse
双翼自瞄旋刃停留在目标处绞击|Homing blades
信标矩阵|Beacon
天幕舰队|Sky Fleet
两翼战机扫过敌阵，中心追加落星|Twin jets and falling stars
血潮之心|Life Core
不灭脉冲|Pulse
生命高于 68% 时震荡增强，每击破 24 人回血|Stronger above 68% HP, heal per 24 kills
弧闪|Arc
定星|Lock
跃迁|Jump
回天|Return
霜猎|Hunt
天火|Comet
回响|Echo
棱盾|Wall
星潮|Tide
跨越中线放出双刃|Cross center to cast blades
稳住 1 秒贯穿强敌|Hold 1s to pierce
精准过门引发震波|Perfect gate pulse
闪避重击反射雷电|Dodge to counter
击破精英冻结敌群|Freeze on elite kill
手动支援追加陨火|Support drops comets
收集物资引发涡流|Loot triggers a vortex
护甲挡伤反射光刃|Armor loss casts a wall
连击百次触发风暴|Combo calls a storm
跨越左右两侧时交叉斩击|Cross the lane for twin slashes
停稳瞄准约一秒，射出长束光矛|Hold still for a piercing ray
精准过门在前方释放两段冲击|Perfect gates send out shockwaves
躲开破甲重击后向强敌反击|Dodge heavy hits for lightning
击破精英或护盾核心，冻结前方敌群|Elite kills freeze and pierce
手动呼叫支援时，追加两轮陨火|Support adds two meteor waves
取得空投、补给箱或星核时牵制前方敌人|Supply drops and cores trigger a vortex
护甲消耗时产生反击光墙|Armor loss creates a counter wall
每达成 100 连击触发雷暴|Each 100-hit combo calls lightning
王牌芯片 · 首领弱点|Boss weak points
追光航线 · 追猎芯片|Hunt chips
首领残影 · 双芯连携|Echoes and combos
破译阵列 · 战场回收|Cipher and recovery
双影夹击 · 反应装甲|Twin echoes
折返突围 · 连击风暴|Combo storms
天顶共鸣 · 双重奥义|Double skill
回环 · 闪避返能|Dodge recharge
伴星 · 精英触发援护|Elite assist
星轨 · 三芯连携|Triple link
远征 · 完成悬赏刷新支援|Contract recharge
极昼 · 弱点回响|Faster weak points
极光 · 合击后再充能|Combo recharge
火雨将至，寻找绿色通道|Find the green lane|緑の通路へ|초록 통로로|Busca el paso verde|Ache a faixa verde|Voie verte|Grüne Spur suchen|Cari jalur hijau
步兵推进，后半段有快袭与重装|Fast enemies and armor ahead
正面壁盾减伤，横移至侧面集火|Flank shielded enemies
飞行编队横扫，能量弹交错落下|Dodge incoming air strikes
紫色裂巢倒下后放出两只幼体|Purple pods release two enemies
绿色修复机治疗同排敌人|Focus green repair drones|緑の修理機を狙う|초록 수리기 격파|Ataca al reparador|Ataque o reparador|Visez le réparateur|Reparaturdrohne treffen|Bidik drone hijau
远处的轰炸机会发射扇形弹幕|Bombers fire in a fan
黄色冲锋兽在中段突然加速|Yellow units accelerate
猎手追随横移，抵近后锁定方向|Hunters track your movement
壁盾与治疗协作，轰炸机从侧面切入|Flanking bombers and shielded units
中继机持续投放增援，优先击破|Destroy carriers to stop reinforcements
解锁|Unlock
已解锁|Unlocked
首次进化|Evolution
共鸣|Resonance
传说装备|Legendary gear
终极形态|Final form
神话技|Mythic skill
星核裂隙|Star rift
二次觉醒|Second awakening
超限|Overdrive
伙伴和装备能叠加，重复获得就升级|Duplicate gear upgrades. Allies stack.|仲間と装備は重ねて強化|장비와 동료 중첩 가능|El equipo se acumula|Equipamentos acumulam|Équipement cumulable|Ausrüstung stapelbar|Efek dapat ditumpuk
反攻时刻　超频 6 秒 · 支援已就绪|Counterattack · 6s overdrive
前方出现破甲重击　护甲只能减伤|Heavy hits pierce armor
交错重击　躲过第一处，再看下一处|Dodge the first strike, then the next
首领扫荡　横移进入绿色通道|Enter the green lane
对准红门持续射击，减号可变加号，除号可变乘号|Stay aligned to reverse a red gate
横移对准橙色护盾核心|Line up with orange cores
开场贯穿　射速提高|Piercing shots at high speed
超频中　射速提高|Overdrive · Faster fire
上限和当前生命|Max and current HP
对准射击|Aim
护甲格挡|Block
下一目标|Next goal
新纪录|New best
补给回收|Supply
附加|Bonus
每击破|Kills
个敌人，超频并获得 1 积分|for overdrive and 1 credit
路坚守|Hold
或清掉该侧|or clear this flank
名敌兵|enemies
路漏敌较多|Overrun
击破该侧敌人减压|Defend this side
战斗纪念|Run record
先碰|Collect
前方中段会出现破甲重击，记得躲开红区|Dodge the red lanes. Heavy strikes pierce armor.
前方有连续空袭和首领增援|Raids and reinforcements ahead
前方精英集结，留意连续预警|Elite wave. Watch for chained attacks.
反攻奖励　额外回复 16% 生命 · 支援充满 · 超频 6 秒|Heal 16%, full support and 6s overdrive
隐藏装备|Secret gear
门中精准通过 3 道|gates, 3 perfect
拆锁|Locks|錠|잠금|Cierres|Travas|Verrous|Riegel|Kunci
对准护锁车 →|Escort →|護衛へ →|호위차 →|Escolta →|Escolta →|Garde →|Wache →|Penjaga →
跳关试玩不计排名|Unranked practice|練習は順位対象外|연습은 순위 제외|Práctica sin ranking|Treino sem ranking|Entraînement non classé|Übung ohne Rang|Latihan tanpa peringkat
点|pts
层|×
下一|Next
免费|Free|無料|무료|Gratis|Grátis|Gratuit|Gratis|Gratis
追加月刃|Moon blade
万解锁|× 10k · Unlock
主力|Primary
军团失守|Squad lost
机械军团突破防线|Enemy breakthrough
左翼护锁车 · 对准破盾|Focus the escort on the left
干扰解除 · 右移拆锁|Go right and open the lock
列车到手 · 护送突围|Train captured. Escort it.
最后防线 · 清剿援军|Hold and clear the wave
清剿|Clear
占领|Capture
进度|Progress
阵线|Line
受到|Taken
改装|Mod
生命不足|Low HP
打击|Strike
护甲只能减伤|Armor only reduces damage
沿路|Road
能源|Energy
锁定|Lock
加速|Boost
弹量|Shots
受击|Hit
未离开红区|Caught in danger
蓄盾追击|Shield counter
漏星追击|Missed star
能量弹|Bolt
遭到敌方能量弹冲击|Hit by enemy bolt
撞上了红色路障|Hit a barrier
未逆转|Not reversed
红门逆转|Reversal
侧翼|Flank
闪避重击|Dodge
首次支援|First support
追加任务|Bonus task
其他|Other
瞄准后|After aiming
多一层|Armor +1
队员归位|Squad back
返航|Return
路障|Barrier
冲撞|Rush
星核反攻|Core
星核 · 免费刷新|Free reroll
个人最高|Personal best
拾取宝箱|Open chest
反攻|Counter
回复生命|Heal
开启|Enable
上场|Deploy
备用|Reserve
当前战力|Power
对重装增伤|Heavy damage
即时生效|Instant
冷却|Cooldown
持续|Duration
等待宝箱进化|Evolve at chest
过门与技能|Gate and skill
列车关|Train
装上|Equip
分数|Score
攻击力|Power`;
	var i18nTableB = `超频 +1积分|Boost +1 pt|加速 +1点|가속 +1점|Turbo +1 pt|Turbo +1 pt|Turbo +1 pt|Turbo +1 P.|Turbo +1
雁翼夹击|Wing pincer|雁行挟撃|쐐기 협공|Ataque en V|Ataque em V|Assaut en V|Keilangriff|Formasi V
阵形战技|Formation|陣形|진형|Formación|Formação|Formation|Formation|Formasi
横排展开为双翼，向同一目标交叉射击。|Fan out in a V and focus fire on one target.|V字に開いて一体に集中攻撃。|V자로 펼쳐 한 적을 집중 공격.|Forma una V y concentra el fuego.|Forme um V e foque um alvo.|Formez un V et visez la même cible.|Im Keil auf ein Ziel feuern.|Bentuk V dan fokus pada satu musuh.
横排 → 双翼　士兵伤害 +22%|V formation · Squad +22%|V字陣 · 部隊 +22%|V진형 · 분대 +22%|En V · Tropa +22%|Em V · Tropa +22%|En V · Troupe +22%|Keil · Trupp +22%|Pola V · Regu +22%
贯星齐射|Star volley|星貫射|별 일제사|Salva|Rajada|Salve|Sternsalve|Salvo
军团合围|Encircle|包囲陣|포위|Cerco|Cerco|Étau|Zange|Kepung
震地回响|Aftershock|地響き|여진|Réplica|Tremor|Séisme|Nachbeben|Gempa
协同狩猎|Pack hunt|群れ狩り|협동 사냥|Caza|Caçada|Meute|Treibjagd|Berburu
回旋交火|Crossfire|交差射撃|교차 사격|Cruce|Fogo duplo|Croisé|Kreuzfeuer|Silang
连续空投|Air relay|連続空爆|연속 공습|Relevo|Reforço|Relais|Luftstaffel|Serbuan
生机脉冲|Life pulse|生命波|생명 파동|Pulso|Pulso|Pouls|Lebenspuls|Denyut
支援空投造成震荡并充能。双修成型后，空袭留下由生命驱动的拦截带。|A supply pulse recharges energy. A focused pair adds an HP-powered barrier to airstrikes.
优先连携|Main combo|優先連携|주 연계|Combo|Combo|Combo|Hauptkombi|Kombo
蓄满齐射后，贯穿整列敌人|A charged volley pierces the entire column
步兵分两翼包围同一目标|Flank one target from both sides
移动蓄势，砸击追加地裂|Moving charges an extra quake on impact
伙伴追猎，扑向另一侧强敌|Allies leap across to hunt priority targets
交叉扫射后，飞刃沿原路返回|Blades double back after a crossfire burst
自动空袭后，另一侧追加轰炸|A second airstrike follows on the far side
健康时扩大震波，受伤后汲取生命|Wide pulse when healthy, healing when hurt
战地岔路|Fork ahead|分岐路|갈림길|Bifurcación|Bifurcação|Bifurcation|Abzweig|Persimpangan
← 增幅挑战　救援补给 →|← Boost trial · Resupply →|← 強化試練 · 補給 →|← 강화 도전 · 보급 →|← Potencia · Suministros →|← Potência · Suprimento →|← Défi · Secours →|← Angriff · Versorgung →|← Daya · Bantuan →
精准补给|Precision repair
回血补甲|Repair
累计强化|Total bonus
第六段起，专精士兵或主修副武器时，精准通过三道主副修强化门可回血补甲。|From stage six, focused squads and sidearm leads earn a repair for three centered matching gates.
强敌增伤|Elite DMG|強敵特効|강적 피해|Poder|Poder|Dégâts|Schaden|Serang
回复补盾|Recover|回復|회복|Curar|Curar|Soins|Heilen|Pulih
反制|Counter|反撃|반격|Contra|Contra|Riposte|Konter|Balas
触碰破甲|Touch to break|触れて破壊|닿아 파괴|Toca el sello|Toque o selo|Touchez|Berühren|Sentuh
停稳破甲|Hold to break|止まって破壊|멈춰 파괴|Mantén|Espere|Restez|Halten|Tahan
跟随破甲|Follow to break|追って破壊|따라가 파괴|Sigue|Siga|Suivez|Folgen|Ikuti
破甲 · 集火首领|Exposed · Focus fire|弱点露出 · 集中攻撃|노출 · 집중 공격|¡Al jefe!|Ataque o chefe|Feu ciblé|Feuer frei|Fokus bos
破甲 · 超频|Exposed · Boost
命中 · 拳套回收|Hit · Returning
猎标 · 本段对强敌 +25%|Marked · Elite damage +25%
补给 · 回血补甲，支援就绪|Repair · HP, armor & air ready
贯星靶场|Star range
对准靶心连续开火|Line up and keep firing
分翼夺旗|Two flags
左右夺旗，最后回中|Right, left, then center
蓄势震击|Quake charge
横移后在亮圈停稳|Stop in the bright ring
跃迁追捕|Blink hunt
追上巡游的机械兽|Follow the roaming beast
旋刃交接|Disc relay
跟随折返的飞刃|Track the returning blade
坐标引导|Target relay
依次点亮三处坐标|Light three beacons
脉冲回收|Pulse catch
接住向内收缩的光环|Catch both rings
救援护航|Escort
护送青色补给机|Escort the blue supply ship
遗失物资|Lost cargo
收回散落的物资|Collect the supplies
补给接力|Delivery
向另一侧转运补给|Carry supplies across
金色双箭头是主修，青色单箭头是副修|Gold chevrons lead · Cyan supports|金は主力、青は補助|금색 주력 · 청색 보조|Dorado principal · Azul secundario|Dourado principal · Azul secundário|Or principal · Cyan soutien|Gold Hauptpfad · Türkis Zusatz|Emas utama · Biru pendukung
专精加成|Mastery|熟練度|숙련도|Dominio|Maestria|Maîtrise|Meisterschaft|Keahlian
专精随同系投入增长。金色双箭头标出主修，青色单箭头标出副修。|Concentrate on one or two families. Gold chevrons mark your primary, cyan your secondary.
拾取雁翼夹击后才会变阵。人数不足时保持横排。|Only Wing pincer changes your formation. It takes at least two troops.
躲开首领招式后，按顺序接住青色光印。错过只会失去破甲机会。|After dodging, collect the teal seals to expose the boss. Missing a seal deals no damage.
精英|Elite
反制破甲|Break armor
重连中 · 操作暂存|Reconnecting · Saved
已连接 · 分段核验|Connected · Checking
刷新个人最高分|Personal best!
仅本机成绩 · 本局不上榜|Local score only|端末のみ|로컬 점수|Solo local|Só local|Local|Nur lokal|Lokal
维护中 · 操作暂存本机|Saved locally|端末に記録中|임시 저장|Guardado|Salvo|Enregistré|Gespeichert|Disimpan
镜像接力|Mirror relay
护送浮艇|Escort flight
封锁清剿|Blockade
蓄能弹射|Catapult
三点校准|Triangulate
风眼穿梭|Wind chase
折返猎杀|Bounce hunt
核心运输|Core haul
节拍脉冲|Sync pulse
环形封印|Seal ring
引力回收|Gravity well
连斩突围|Burst chain
双向运载|Round trip
星火共振|Starfire
无人区|Frontier
极光追击|Aurora
陨坑余火|Crater flare
燕尾穿心|Split tail
蛇环收束|Coil crush
双轨变道|Switchback
光镜反折|Reflection
蜂巢封口|Hive seal
猎影回身|Pursuit
冰川断面|Ice fault
雷索换极|Bolt shift
日轮逆行|Solar reversal
沙时回卷|Time sands
暗涌回潮|Undertow
织网倒刺|Barbed web
磁极过载|Overload
双棱分光|Split prism
钟摆回响|Pendulum
岚眼折跃|Eye of storm
幻影反扑|Phantom
碎岩通路|Rock corridor
声呐回波|Sonar
焰羽风切|Fire feather
裂隙合流|Rift merger
星隐残光|Starfall
虹桥重连|Rainbow bridge
破晓协奏|Dawn chorus
星阵|Star sigil
暗羽|Dusk
双轨|Rail
逐影|Shade
星丝|Star
岩壁|Rock
岚翼|Gale
赤潮|Tide
雷鸣|Volt
磁环|Flux
日蚀|Sol
棱光|Prism
烬羽|Ash
极冰|Ice
潮音|Echo
陨火|Fire
逆序|Reverse
追影|Hunt
使·|Agent ·
王·|Lord ·
主·|Prime ·
追影扑杀|Shadow leap
冰心圣域|Ice sanctuary
双极雷跃|Polar surge
逐日横扫|Solar sweep
逆时沙暴|Reverse storm
潮眼逆流|Undertow
星桥裂变|Star fracture
磁场倒置|Polarity shift
折光迷宫|Prism maze
三响摆锤|Three strikes
回旋风墙|Vortex wall
双重残像|Double echo
裂谷震波|Rift blast
深渊合鸣|Abyss echo
焚空折翼|Firestorm
渡界折返|Rift turn
星落无声|Silent star
极光折线|Polar zigzag
终焉四重奏|Final quartet
先引诱，锁定后撤离|Bait, then leave the lock
进中路，留在绿区蓄盾|Charge shield in the center
先左内，再右内|Inner left, then inner right
从左经中路移到右边|Left to center to right
诱导落沙，再撤至右侧|Bait sand, then move right
靠外，回中蓄盾，再散开|Edge, hold center, edge
右内起步，到左边接星再撤回右内|Right, catch left star, right
从最右横穿到最左|Right edge to left edge
双缝择一，转左内再回中|Gap, inner left, center
先中再左，回撤半格|Center, left edge, inner left
从右到左蓄盾，再转右内|Right, left shield, inner right
左侧引诱，锁定后转右内|Bait left, move inner right
中间起步，钻缝再靠右|Center, gap, right
右路蓄盾，回中蓄盾，再靠左|Hold right, hold center, left
左内穿到右侧，回中蓄盾|Inner left, right, hold center
先靠边，再左进右出|Edge, left, right
右内引诱，锁定后左侧蓄盾|Bait right, hold left
左侧蓄盾，向右推进再回撤|Hold left, push right, return
从左回中蓄盾，右进左退|Left, hold center, right, left
接星再撤|Get star then dodge
右移蓄盾|Hold right
左移蓄盾|Hold left
稳住|Hold
向左躲|Left
向右躲|Right
独行护甲|Solo
接触破甲|Break
已锁定|Locked
盾已满 · 保持|Stay here
引开追踪|Bait
穿双缝|Gap
两边择一|Either side`;
	var simplifiedToTraditional = "万萬与與专專丝絲两兩个個为為义義乐樂亚亞产產仅僅从從优優会會伞傘传傳伤傷体體侠俠侦偵侧側储儲兑兌关關兽獸内內写寫军軍冲沖决決冻凍净凈准準减減凤鳳凯凱击擊凿鑿则則创創别別务務动動励勵区區医醫协協单單卫衛却卻历歷压壓双雙发發变變叠疊台臺号號听聽启啟员員响響唤喚啸嘯喷噴团團围圍图圖场場坚堅坠墜垒壘墙墻声聲壳殼处處备備复復头頭夹夾夺奪奖獎奥奧宝寶实實宫宮对對寻尋导導将將尽盡层層属屬岚嵐岛島岩巖峡峽巅巔师師带帶帮幫应應开開异異弹彈强強归歸当當录錄态態总總悬懸惩懲戏戲战戰扑撲扩擴扫掃扰擾抛拋护護报報担擔拢攏拦攔择擇挡擋挥揮损損换換掷擲携攜摆擺敌敵数數斩斬断斷无無时時昼晝显顯晋晉晓曉暂暫术術机機杀殺条條来來极極枢樞枪槍标標树樹档檔桥橋横橫残殘毁毀汇匯没沒测測浏瀏涡渦渊淵湾灣溅濺滚滾满滿濒瀕灭滅灵靈炉爐点點炽熾烧燒烬燼热熱牵牽独獨猎獵环環现現电電画畫畅暢疗療盗盜盘盤着著矿礦础礎离離种種积積称稱稳穩窃竊竖豎简簡紧緊红紅约約级級纪紀纵縱纹紋线線练練组組细細织織终終经經结結绕繞给給绞絞统統继繼绩績绪緒续續维維绿綠编編缝縫缩縮网網罗羅罚罰联聯胆膽胜勝脉脈脑腦脚腳舰艦舱艙节節苍蒼苏蘇荆荊荡蕩荣榮药藥获獲蓝藍虚虛虫蟲蚀蝕补補袭襲装裝规規览覽觉覺触觸计計让讓训訓记記设設访訪译譯试試话話该該详詳诱誘说說请請调調谐諧负負败敗账賬货貨质質贯貫费費资資赏賞赐賜跃躍践踐踪蹤车車轨軌转轉轮輪轰轟载載较較辅輔辆輛辉輝输輸边邊达達迁遷过過运運还還这這进進远遠连連适適选選遗遺邻鄰释釋鉴鑒钟鐘钢鋼钳鉗钻鉆铁鐵铳銃银銀铸鑄链鏈锁鎖锋鋒错錯锤錘锻鍛镇鎮镜鏡长長门門闪閃闭閉间間队隊阳陽阴陰阵陣阶階陆陸陨隕随隨隐隱雏雛静靜韧韌页頁顶頂项項预預领領频頻颗顆额額风風飞飛驱驅驳駁骑騎鲸鯨鳐鰩鳞鱗鸟鳥鸣鳴鹰鷹黄黃齐齊齿齒龙龍";
	var i18nTableC = `作者|Author|作者|제작|Autor|Autor|Auteur|Autor|Pembuat
排行榜维护公告|Ranking maintenance|ランキング整備中|순위 점검|Mantenimiento|Manutenção|Maintenance|Wartung|Perawatan
请勿清除浏览器数据|Keep browser data|データを消さないでください|데이터 삭제 금지|No borres los datos|Não apague dados|Gardez les données|Daten behalten|Simpan data
维护期间，成绩暂存在本机。|Scores saved locally.|記録は端末に保存。|기기에 점수 저장.|Datos locales.|Salvo no aparelho.|Scores locaux.|Lokal gesichert.|Skor lokal.
明早 8 点后|After 08:00 tomorrow (UTC+8)|明朝8時以降 (UTC+8)|내일 08시 이후 (UTC+8)|Mañana 8:00 (UTC+8)|Amanhã 8h (UTC+8)|Demain 8h (UTC+8)|Morgen 8 Uhr (UTC+8)|Besok 08.00 (UTC+8)
今早 8 点后|After 08:00 today (UTC+8)
排行榜恢复后|Once rankings return
用原浏览器重新打开游戏，成绩会自动补传。|Reopen in this browser to sync.|同じブラウザで再度開くと同期。|같은 브라우저에서 다시 열면 동기화.|Abre aquí para sincronizar.|Reabra aqui para sincronizar.|Rouvrez ici pour synchroniser.|Hier erneut öffnen zum Abgleich.|Buka kembali di sini untuk sinkron.
完整榜单与我的排名|Full board & my rank|全順位と自分の順位|전체 순위와 내 순위|Tabla y mi puesto|Ranking e posição|Classement et mon rang|Rangliste und mein Platz|Peringkat saya
快照|Saved|記録|기록|Copia|Cópia|Copie|Stand|Salinan
计分维护中|Sync paused|整備中|점검 중|En pausa|Em pausa|En pause|Pausiert|Jeda
更新至|As of|更新|기준|Datos|Dados|Au|Stand|Pembaruan
排行榜快照|Saved rankings
实时计分维护中 · 可继续游戏|Sync paused. You can still play.
实时服务暂不可用|Offline
拖动或点按选门　·　自动射击|Drag or tap · Auto-fire|左右にスワイプ・自動射撃|드래그 또는 탭 · 자동 공격|Toca o arrastra · Auto|Toque ou arraste · Auto|Glisser ou toucher · Auto|Tippen oder ziehen · Auto|Ketuk atau geser · Otomatis
左右拖动或 A / D 横移　·　自动射击|Drag or A / D · Auto-fire|左右にドラッグ・A / D|좌우 이동 · A / D|Arrastra o A / D|Arraste ou A / D|Glisser ou A / D|Ziehen oder A / D|Geser atau A / D
取名上榜|Set name
连接中…|Connecting…
公开昵称|Public name
暂存昵称|Save locally
保存昵称|Save name
暂不填写|Skip
取消|Cancel
加入排行榜|Join ranking
确认上榜|Confirm
分享前十|Share top 10
我的排名|My rank
访客模式|Guest
个人最高分|My best
已核验最高分|Verified best
正在查询排名…|Checking…
个人最高分 · 同分并列 · 前 50 名|Personal bests · Ties share a rank · Top 50
北京时间周一重置 · 只计本周新开对局|Resets Monday (UTC+8) · New runs this week
1 至 12 个字符，可用中文、字母、数字、空格、点、横线和下划线。|1–12 characters. Letters, numbers, spaces, dots, dashes and underscores.
联网游玩可先打后取名，取名后公开已核验的最高分。|Set a name after playing to publish your verified best.
维护期间先暂存操作与昵称，恢复后自动核验。如已关页，请在 30 天内用原浏览器重新打开游戏。|Reopen in this browser within 30 days to sync after maintenance.
无法核验的成绩不上榜。昵称、最高分、里程、击破首领数和主力组合会公开。玩家身份保存在当前浏览器，改名保留最高分。清除网站数据或更换浏览器会丢失身份。|Verified scores only. Name, best score, distance, bosses and build are public. Identity stays in this browser. Renaming keeps your best. Clearing site data loses access.
操作暂存本机 · 恢复后分批核验|Saved locally · Verification resumes automatically
操作已暂存 · 服务恢复后自动核验，关页后请用原浏览器重开|Saved locally · Reopen in this browser to sync
本局仅保存在本机|Local only
维护中 · 操作暂存本机|Offline · Saved locally
仅本机成绩 · 本局不上榜|Local score only
已暂存 · 待核验|Saved · Pending verification
正在读取排名…|Loading…
重新保存|Retry
保存中…|Saving…
分享我的排名|Share my rank
登记|Register
暂存|Saved
历史最高分|Best`, i18nTableD = `熔核裂变|Core Fission|溶核分裂|핵 분열|Fisión|Fissão|Fission|Kernspaltung|Fisi Inti
剪翼回旋|Scissor Wings|交差翼|교차 날개|Alas cruzadas|Asas cruzadas|Ailes croisées|Kreuzflügel|Sayap Silang
双首突咬|Twin Fangs|双頭の牙|쌍두 송곳니|Doble mordida|Presa dupla|Double croc|Doppelbiss|Taring Kembar
重轨冲锋|Heavy Rail|重装突撃|중장 돌격|Carga férrea|Carga pesada|Charge lourde|Schwerer Zug|Rel Berat
棱镜换位|Prism Shift|鏡像転移|프리즘 전환|Prisma móvil|Prisma móvel|Prisme mobile|Prismawechsel|Prisma Geser
蜂群分击|Split Swarm|分散蜂群|분산 벌떼|Enjambre doble|Enxame duplo|Essaim divisé|Schwarmteilung|Kawanan Pecah
追影跃袭|Pursuit Leap|追影跳躍|추적 도약|Salto de caza|Salto de caça|Bond de chasse|Jagdsprung|Lompatan Buru
双核冰封|Twin Frost|双核氷結|쌍핵 빙결|Hielo doble|Gelo duplo|Gel double|Doppelfrost|Es Ganda
折线引雷|Arc Relay|雷撃連鎖|낙뢰 연쇄|Relé de arco|Relé de arco|Relais éclair|Blitzkette|Estafet Petir
日冕折返|Solar Return|日輪反転|태양 반전|Rayo de vuelta|Raio de volta|Retour solaire|Sonnenkehr|Sinar Balik
逆转沙漏|Time Reversal|砂時計反転|모래시계 역전|Reloj inverso|Tempo reverso|Sablier inversé|Zeitwende|Waktu Balik
漂流潮汐|Drifting Tide|漂流波|표류 파도|Marea errante|Maré à deriva|Marée dérivante|Treibflut|Pasang Hanyut
下招|Next|次|다음|Luego|A seguir|Puis|Danach|Lalu
轮刃|Disc|円刃|원반|Disco|Disco|Disque|Scheibe|Cakram
焰弹|Ember|火弾|화염탄|Brasa|Brasa|Braise|Glut|Bara
蜂机|Drone|蜂機|드론|Dron|Drone|Drone|Drohne|Drone
冰棱|Shard|氷柱|얼음|Hielo|Gelo|Glace|Eis|Es
已对准缺口|Gap aligned|隙間を確保|틈 확보|Hueco alineado|Brecha alinhada|Passage aligné|Lücke erreicht|Celah aman
避开副炮或击碎弹体|Dodge or shoot the side salvo|副砲を撃つか回避|보조탄 회피 또는 격추|Evita o derriba la salva|Desvie ou atire na salva|Évite ou brise la salve|Salve abwehren oder ausweichen|Hindari atau tembak salvo
光束折返 · 快速穿过|Cross both sweeps|往復光線を通過|왕복 광선 통과|Cruza ambos rayos|Cruze os dois feixes|Traverse les deux rayons|Beide Strahlen queren|Lintasi dua sapuan
先触碰金钟，再停稳|Touch gold, then stop|金の鐘に触れ停止|금종 터치 후 멈추기|Toca oro y para|Toque o sino e pare|Touche l'or puis stop|Glocke berühren, dann Stopp|Sentuh emas, lalu diam
依次拾取两枚暖芯|Collect both heat cells|熱源を順に2つ取る|열 코어 두 개 획득|Recoge ambos núcleos|Pegue ambos os núcleos|Prends les deux sources|Beide Wärmezellen holen|Ambil dua inti panas
打断双首或穿过缺口|Shoot heads or use gap|双頭を撃つか隙間へ|머리 사격 또는 틈 통과|Dispara o busca el hueco|Atire ou use a brecha|Vise les têtes ou passe|Köpfe treffen oder durch|Tembak atau lewati celah
追上漂流浮标|Catch the drifting buoy|漂う浮き輪を取る|움직이는 부표 획득|Atrapa la boya|Pegue a boia à deriva|Rejoins la bouée|Treibboje holen|Kejar pelampung
熔核陨石|Molten Meteor|溶岩隕石|용암 운석|Meteoro de lava|Meteoro de lava|Météore ardent|Glutmeteor|Meteor Lava
暗羽齐射|Razor Feathers|暗羽斉射|깃털 일제사격|Salva de plumas|Rajada de penas|Salve de plumes|Federhagel|Hujan Bulu
蛇首突咬|Serpent Bite|蛇の突進|뱀의 습격|Mordida|Mordida|Morsure|Schlangenbiss|Gigitan Ular
列车冲锋|Train Charge|列車突撃|열차 돌진|Carga del tren|Investida do trem|Train lancé|Zugramme|Serbuan Kereta
真假棱镜|Prism Decoys|幻影プリズム|환영 프리즘|Prisma ilusorio|Prismas falsos|Prismes leurres|Trugprisma|Prisma Semu
蜂群出舱|Hive Launch|群蜂発進|벌떼 출격|Enjambre|Enxame|Essaim|Schwarmstart|Kawanan Lebah
猎兽飞扑|Predator Leap|猛獣跳躍|맹수 도약|Salto salvaje|Salto selvagem|Bond féroce|Bestiensprung|Lompatan Buas
冰封脉冲|Frost Pulse|氷結波|빙결 파동|Pulso de hielo|Pulso de gelo|Onde de gel|Frostpuls|Denyut Es
雷塔过载|Arc Overload|雷塔過負荷|피뢰탑 과부하|Sobrecarga|Sobrecarga|Surcharge|Überladung|Beban Petir
日冕射线|Solar Beam|日輪光線|태양 광선|Rayo solar|Raio solar|Rayon solaire|Sonnenstrahl|Sinar Surya
沙漏时停|Time Stop|時の静止|시간 정지|Tiempo detenido|Tempo parado|Arrêt du temps|Zeitstopp|Waktu Beku
潮汐巨浪|Tidal Wave|大津波|해일|Maremoto|Maremoto|Raz-de-marée|Flutwelle|Gelombang Pasang
星丝织网|Star Web|星糸の網|별빛 그물|Red estelar|Teia estelar|Toile astrale|Sternennetz|Jaring Bintang
磁极牵引|Magnet Pull|磁力牽引|자력 견인|Tracción magnética|Tração magnética|Attraction|Magnetzug|Tarikan Magnet
折光飞刃|Prism Blades|屈折刃|굴절 칼날|Hojas prisma|Lâminas prisma|Lames prismes|Prismenklingen|Bilah Prisma
熔钟摆锤|Clock Hammer|振り子槌|진자 망치|Martillo péndulo|Martelo pendular|Marteau pendule|Pendelhammer|Palu Bandul
双翼龙卷|Twin Cyclones|双翼竜巻|쌍회오리|Ciclones gemelos|Ciclones duplos|Cyclones jumeaux|Doppelwirbel|Topan Kembar
幽影扑袭|Phantom Leap|幻影跳躍|환영 도약|Salto espectral|Salto fantasma|Bond spectral|Geistersprung|Lompatan Semu
碎岩崩落|Rockfall|落石|낙석|Derrumbe|Desabamento|Éboulement|Steinschlag|Batu Runtuh
深海声呐|Deep Sonar|深海ソナー|심해 소나|Sonar abisal|Sonar abissal|Sonar abyssal|Tiefensonar|Sonar Laut
烬羽回旋|Ember Plumes|残火の羽|잿불 깃털|Plumas de brasa|Penas de brasa|Plumes de braise|Glutfedern|Bulu Bara
裂隙星环|Rift Rings|裂け目の環|균열 고리|Anillos del portal|Anéis da fenda|Anneaux de faille|Rissringe|Cincin Celah
夜幕追星|Star Hunter|追星弾|별 추적탄|Cazaestrellas|Caça-estrelas|Chasse astrale|Sternjäger|Pemburu Bintang
极光共振|Aurora Relay|極光共鳴|오로라 공명|Relevo auroral|Relé aurora|Relais boréal|Polarlicht|Estafet Aurora
雷霆协奏|Thunder Duet|雷鳴二重奏|천둥 협주|Dúo de truenos|Dueto de trovões|Duo de foudre|Blitzduett|Duet Petir
残影追弹|Echo Seekers|残影追尾弾|잔상 유도탄|Misiles eco|Mísseis eco|Missiles écho|Echolenker|Peluru Gema
强袭|Surge|強襲|강습|Asalto|Assalto|Assaut|Sturm|Serbuan
反制成功|Countered|反撃成功|반격 성공|Contraataque|Contra-ataque|Contré|Gekontert|Ditangkis
集火碎岩或绕开|Shoot or dodge rocks|岩を撃つか避ける|바위를 쏘거나 피하기|Dispara o esquiva|Atire ou desvie|Tir ou esquive|Fels treffen oder ausweichen|Tembak atau hindari
穿过飞刃间隙|Slip between blades|刃の隙間へ|칼날 사이로|Pasa entre hojas|Entre as lâminas|Entre les lames|Durch die Lücken|Lewati celah bilah
打断亮节或躲开蛇首|Hit the gem or dodge|光部を撃つか頭を避ける|보석 사격 또는 회피|Gema o esquiva|Gema ou esquiva|Vise la gemme ou esquive|Juwel treffen oder ausweichen|Tembak kristal atau hindari
避开车头或打掉车钩|Dodge or shoot hitch|連結器を撃つか回避|연결기 사격 또는 회피|Esquiva o dispara al gancho|Desvie ou acerte o engate|Esquive ou vise le crochet|Ausweichen oder Haken treffen|Hindari atau tembak kait
打亮镜，忽略残像|Shoot glowing prism|光る鏡を撃つ|빛나는 거울 사격|Dispara al prisma brillante|Atire no prisma aceso|Vise le prisme vif|Leuchtprisma treffen|Tembak prisma terang
迎击蜂群或侧移|Shoot drones or sidestep|蜂を撃つか横へ|드론 사격 또는 이동|Dispara o apártate|Atire ou desvie|Tire ou décale-toi|Drohnen treffen oder weichen|Tembak drone atau geser
锁定后躲开飞扑|Dodge after lock|狙いが定まったら回避|조준 후 회피|Esquiva al fijar|Desvie após a mira|Esquive après ciblage|Nach Ortung ausweichen|Hindari usai dikunci
拾取暖芯抵御冰封|Grab the heat cell|熱源を取る|열 코어 획득|Recoge calor|Pegue o núcleo quente|Prends la source chaude|Wärmezelle holen|Ambil inti panas
靠近电塔导走雷电|Stay by the rod|避雷針のそばへ|피뢰탑 옆에 대기|Quédate junto al poste|Fique perto da torre|Reste près du mât|Am Mast bleiben|Dekati penangkal
穿过光束，切勿停留|Cross beam quickly|光線を素早く横切る|광선 빨리 통과|Cruza el rayo rápido|Cruze o raio rápido|Traverse vite le rayon|Strahl schnell queren|Cepat lintasi sinar
停稳，让沙漏翻转|Stop until it flips|砂時計が返るまで停止|뒤집힐 때까지 정지|Para hasta el giro|Pare até virar|Arrête-toi au sablier|Bis zur Wende anhalten|Diam hingga berbalik
拾取浮标越过浪头|Grab the buoy|浮き輪を取る|부표 획득|Recoge la boya|Pegue a boia|Prends la bouée|Boje holen|Ambil pelampung
击碎两端的线轴|Shoot both spools|両端の糸巻きを撃つ|양쪽 실패 사격|Rompe ambos carretes|Quebre os dois carretéis|Vise les deux bobines|Beide Spulen treffen|Tembak kedua gulungan
反向拉断磁链|Pull the tether apart|離れて鎖を切る|떨어져 사슬 끊기|Tira de la cadena|Estique a corrente|Tends la chaîne|Kette straffen|Tarik putus rantai
避开摆锤落点|Dodge the hammer|槌の着地点を避ける|망치 피하기|Esquiva el martillo|Desvie do martelo|Évite le marteau|Hammer ausweichen|Hindari palu
绕开龙卷风|Dodge the cyclones|竜巻を避ける|회오리 피하기|Esquiva ciclones|Desvie dos ciclones|Évite les cyclones|Wirbeln ausweichen|Hindari topan
声波到来时留在泡内|Stay in the bubble|音波が来たら泡の中へ|거품 안에서 대기|Quédate en la burbuja|Fique na bolha|Reste dans la bulle|In der Blase bleiben|Tetap dalam gelembung
避开出口的星环|Dodge the rings|出口の環を避ける|고리 피하기|Esquiva los anillos|Desvie dos anéis|Évite les anneaux|Ringen ausweichen|Hindari cincin
追星锁定后横移|Sidestep after lock|追尾停止後に横移動|조준 후 옆으로|Muévete al fijar|Mova após a mira|Bouge après ciblage|Nach Ortung wechseln|Geser usai dikunci
依次接取两枚光芯|Grab both cells in order|光核を順に取る|빛 코어 순서대로 획득|Toma ambos núcleos|Pegue ambos os núcleos|Prends les deux cellules|Beide Zellen holen|Ambil kedua inti
依次接通两座雷塔|Link both rods in order|両方の塔へ順に移動|두 탑 차례로 연결|Conecta ambas torres|Conecte as duas torres|Relie les deux mâts|Beide Masten verbinden|Hubungkan dua tiang
留在气泡内|Stay in bubble|泡の中で待つ|거품 안에서 대기|Sigue en la burbuja|Fique na bolha|Reste dans la bulle|In der Blase bleiben|Tetap di gelembung
保持静止|Stay still|そのまま停止|정지 유지|No te muevas|Não se mova|Ne bouge pas|Stillhalten|Tetap diam
避开兽爪|Dodge claws|爪を避ける|발톱 회피|Esquiva garras|Desvie das garras|Évite les griffes|Klauen ausweichen|Hindari cakar
第九关起，首领会用机体武器进攻。橙色箭头标出落点，横移对准金色准星可击碎目标。火力支援能中断当前攻击。|From stage 9, bosses attack with their own weapons. Orange tips mark impacts. Line up with gold sights to shoot targets. Support interrupts an attack.|第9ステージから専用武器が登場。橙の矢印が着弾点。金の照準に合わせて撃破。支援で攻撃を阻止。|9단계부터 보스 전용 무기를 사용합니다. 주황 표시를 피하고 금색 조준점에 맞추세요. 지원으로 공격 중단 가능.|Desde la fase 9, esquiva los impactos naranjas, apunta a las miras doradas o usa apoyo para interrumpir al jefe.|Desde a fase 9, evite marcas laranja e alinhe a mira dourada. Apoio interrompe o chefe.|Dès le niveau 9, évite les repères orange et vise les cibles dorées. Le soutien interrompt le boss.|Ab Stufe 9 zeigen orange Pfeile Einschläge. Goldene Ziele anvisieren oder mit Unterstützung unterbrechen.|Mulai tahap 9, hindari tanda jingga dan bidik penanda emas. Bantuan membatalkan serangan.
追影钉刺|Shadow Dart|追影の針|그림자 가시|Dardo umbrío|Dardo sombrio|Dard traqueur|Schattendorn|Duri Bayang
蛇潮移隙|Shifting Tide|蛇行の波|이동 파도|Marea móvil|Maré móvel|Vague mobile|Wanderflut|Gelombang Geser
断轨炮台|Rail Battery|軌道砲台|궤도 포대|Cañón de vía|Canhão de trilho|Batterie rail|Gleiskanone|Meriam Rel
镜面夹击|Mirror Pincer|鏡の挟撃|거울 협격|Pinza espejo|Pinça espelho|Étau miroir|Spiegelzange|Jepit Cermin
蜂巢合闸|Hive Shutters|蜂巣封鎖|벌집 봉쇄|Cierre colmena|Trava da colmeia|Écluse ruche|Schwarmtor|Gerbang Sarang
双极接力|Polar Relay|両極リレー|양극 릴레이|Relevo polar|Relé polar|Relais polaire|Polwechsel|Estafet Kutub
回溯雷区|Echo Mines|残響地雷|잔상 지뢰|Minas eco|Minas de eco|Mines écho|Echominen|Ranjau Gema
反扑|Reprisal|追撃|추격|Réplica|Revide|Riposte|Konter|Balasan
护幕已破 · 集火|Shield down · Fire|防壁解除・集中攻撃|방벽 해제 · 집중 사격|Sin escudo · Fuego|Sem escudo · Fogo|Bouclier brisé · Feu|Schild weg · Feuer|Perisai pecah · Tembak
护幕|Ward|防壁|방벽|Barrera|Barreira|Barrière|Barriere|Perisai
跟随缺口|Follow gap|隙間を追う|틈 따라 이동|Sigue el hueco|Siga a abertura|Suivre la brèche|Lücke folgen|Ikuti celah
对准绿标|Align green|緑に合わせる|초록 표식 조준|Apunta al verde|Mire no verde|Viser le vert|Grün anvisieren|Bidik hijau
拆炮|Disarm|砲台解除|포대 해제|Desarma|Desarmar|Désarmer|Entschärfen|Lumpuhkan
破幕|Break ward|防壁破壊|방벽 파괴|Rompe barrera|Romper barreira|Percer|Schildbruch|Hancurkan
炮台击破|Battery down|砲台撃破|포대 파괴|Cañón destruido|Canhão destruído|Batterie détruite|Kanone zerstört|Meriam hancur
主枪伤害 +22% · 自动贯穿|Main gun +22% · Auto pierce|主砲 +22% · 自動貫通|주무기 +22% · 자동 관통|Arma +22% · Perforación auto|Arma +22% · Perfuração auto|Arme +22% · Perforation auto|Waffe +22% · Auto-Durchschlag|Senjata +22% · Tembus otomatis
士兵伤害 +20% · 展翼时 +55% · 减员减半|Troops +20% · Wings +55% · Half losses|兵士 +20% · 展翼時 +55% · 損失半減|병사 +20% · 날개 +55% · 손실 절반|Tropa +20% · Alas +55% · Bajas ÷2|Tropa +20% · Asas +55% · Baixas ÷2|Troupes +20% · Ailes +55% · Pertes ÷2|Truppe +20% · Flügel +55% · Verluste ÷2|Pasukan +20% · Sayap +55% · Korban ÷2
纯粹主义者已失效|Purist lost|純粋主義が解除|순수주의 해제|Purista anulado|Purista perdido|Puriste perdu|Purist verloren|Puris berakhir
纯粹主义者|Purist|純粋主義者|순수주의자|Purista|Purista|Puriste|Purist|Puris
日冕贯星炮|Solar Lance|日輪貫星砲|태양 관통포|Lanza solar|Lança solar|Lance solaire|Sonnenlanze|Tombak Surya
天翼战阵|Skywing Legion|天翼陣|천익 진형|Legión alada|Legião alada|Légion ailée|Himmelsgarde|Legiun Langit
放弃纯粹|Lose Purist|純粋解除|순수 포기|Perder Purista|Perder Purista|Perdre Puriste|Purist aufgeben|Lepas Puris
音乐音量|Music volume|音楽の音量|음악 음량|Volumen de música|Volume da música|Volume musical|Musiklautstärke|Volume musik
试听配乐|Play music|音楽を試聴|음악 듣기|Oír música|Ouvir música|Écouter|Musik testen|Dengarkan musik
下一首|Next track|次の曲|다음 곡|Siguiente|Próxima|Suivante|Weiter|Berikutnya
主枪音量|Weapon volume|武器の音量|무기 음량|Arma|Arma|Arme|Waffenlautstärke|Suara senjata
命中与击破|Hits & kills|命中と撃破|명중과 처치|Impactos y bajas|Acertos e abates|Impacts et tirs|Treffer & Kills|Benturan
试听战斗|Preview combat|戦闘音を試す|전투음 듣기|Probar combate|Ouvir combate|Tester les sons|Kampf anhören|Coba suara
横屏视野|Wide view|横画面の視野|가로 시야|Vista amplia|Visão ampla|Vue large|Weitsicht|Tampilan luas
确认结束本局？|End this run?|今回のプレイを終了？|전투를 종료할까요?|¿Terminar la partida?|Encerrar partida?|Terminer la partie ?|Runde beenden?|Akhiri permainan?
本机存档|Local saves|端末のセーブ|기기 저장|Guardado local|Jogos salvos|Sauvegardes locales|Lokale Spielstände|Simpanan lokal
从暂停处继续|Resume here|中断地点から再開|이어서 하기|Reanudar|Continuar daqui|Reprendre ici|Hier fortsetzen|Lanjutkan
保存并返回首页|Save & return home|保存してホームへ|저장 후 홈으로|Guardar e ir al inicio|Salvar e voltar|Sauver et quitter|Speichern & zurück|Simpan & kembali
确认结算|End run|終了する|종료 확정|Terminar|Encerrar|Terminer|Beenden|Akhiri
结算后，本局存档将移除，无法继续这场战斗。|Ending deletes this run’s save. You cannot resume it.|終了するとセーブが消え、再開できません。|종료하면 저장 기록이 삭제되어 이어서 할 수 없습니다.|Se borrará esta partida. No podrás reanudarla.|Esta partida será apagada e não poderá ser retomada.|La sauvegarde sera supprimée. Impossible de reprendre la partie.|Der Spielstand wird gelöscht. Du kannst die Runde nicht fortsetzen.|Simpanan dihapus dan permainan ini tidak bisa dilanjutkan.
暂时无法读取，存档已保留。|Cannot load. Save kept.|読込失敗。データは保持されます。|불러오기 실패. 저장 기록은 유지됩니다.|No se pudo cargar. Datos conservados.|Falha ao carregar. Dados mantidos.|Échec du chargement. Sauvegarde conservée.|Laden fehlgeschlagen. Spielstand behalten.|Gagal memuat. Simpanan tetap ada.`;
	var supportedLangs = [
		"zh-CN",
		"zh-TW",
		"en",
		"ja",
		"ko",
		"es",
		"pt",
		"fr",
		"de",
		"id"
	], langStorageKey = "gatefront.lang.v1", hasDocument = typeof document < "u", currentLang = "zh-CN", langSetting = "auto", translationCache = new Map(), translationCache2 = new Map(), hanziRegex = /[\u3400-\u9fff]/, translationCache3 = new Map();
	var stageWords = [
		"第",
		"第",
		"Stage",
		"ステージ",
		"구역",
		"Fase",
		"Fase",
		"Zone",
		"Stufe",
		"Area"
	];
	function detectLanguage(i) {
		for (let e of i) {
			let t = e.toLowerCase().split("-")[0];
			if (t === "zh") return /tw|hk|mo|hant/i.test(e) ? "zh-TW" : "zh-CN";
			if (supportedLangs.includes(t)) return t;
		}
		return "en";
	}
	function setLanguage(i, e = false) {
		langSetting = supportedLangs.includes(i) ? i : "auto";
		let t = langSetting === "auto" ? detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]) : langSetting;
		if (e && hasDocument) try {
			__dyStore.setItem(langStorageKey, langSetting);
		} catch {}
		window.__erSetDocumentLanguage?.(t);
		if (t === currentLang || (currentLang = t, translationCache2.clear(), translationCache.clear(), translationCache3.clear(), t === "zh-CN")) return;
		if (t === "zh-TW") {
			for (let s = 0; s < simplifiedToTraditional.length; s += 2) translationCache.set(simplifiedToTraditional[s], simplifiedToTraditional[s + 1]);
			return;
		}
		let n = supportedLangs.indexOf(t) - 1;
		for (let s of (i18nTableA + `
` + i18nTableC + `
` + i18nTableB + `
` + i18nTableD).split(`
`)) {
			let r = s.split("|"), a = r[0];
			translationCache.set(a, r[n] || r[1]);
			let o = translationCache3.get(a[0]) || [];
			o.push(a);
			translationCache3.set(a[0], o);
		}
		for (let s of translationCache3.values()) s.sort((r, a) => a.length - r.length);
	}
	if (hasDocument) {
		let i = "auto";
		try {
			i = __dyStore.getItem(langStorageKey) || i;
		} catch {}
		setLanguage(i);
	}
	var stageLabel = (i) => currentLang === "zh-CN" ? "第 " + i + " 关" : currentLang === "zh-TW" ? "第 " + i + " 關" : stageWords[supportedLangs.indexOf(currentLang)] + " " + i;
	function translate(i) {
		if (currentLang === "zh-CN" || !i || !hanziRegex.test(i)) return i;
		let e = translationCache2.get(i);
		if (e !== undefined) return e;
		let t = i.trim(), n = "";
		if (currentLang === "zh-TW") n = i.replace(/[\u3400-\u9fff]/g, (s) => translationCache.get(s) || s).replace(/游戲/g, "遊戲").replace(/默認/g, "預設").replace(/質量/g, "品質").replace(/加載/g, "載入").replace(/後臺/g, "後台");
		else if (translationCache.has(t)) n = i.replace(t, () => translationCache.get(t));
		else {
			let s = i.replace(/(\d+)\s*分\s*(\d+)\s*秒/g, "$1m $2s").replace(/第\s*(\d+)\s*关/g, (r, a) => stageLabel(+a)).replace(/第\s*([\d,]+)\s*名/g, "#$1");
			for (let r = 0; r < s.length;) {
				let a = s[r], c = translationCache3.get(a)?.find((h) => s.startsWith(h, r));
				if (!c) {
					n += a;
					r++;
					continue;
				}
				let l = translationCache.get(c);
				/[0-9a-zA-Z]$/.test(n) && /^[0-9a-zA-Z]/.test(l) && (n += " ");
				n += l;
				r += c.length;
				/[a-zA-Z]$/.test(l) && /[0-9a-zA-Z]/.test(s[r] || "") && (n += " ");
			}
			n = n.replace(/[。]/g, ". ").replace(/[，]/g, ", ").replace(/[　]/g, " ").replace(/ {2,}/g, " ");
		}
		return translationCache2.size > 1500 && translationCache2.clear(), translationCache2.set(i, n), n;
	}
