const rules={
  "a": "冠词与限定词：检查名词前的限定方式和后一个词的起始音。",
  "b": "并列结构：检查成对连词和并列成分的形式是否一致。",
  "c": "比较结构：检查比较级及其搭配，例如 more … than、the more … the more。",
  "d": "代词与指代：根据先行词和句中位置选择所有格或反身形式。",
  "e": "强调句：被强调成分为事物或时间时使用 It is / was … that …。",
  "f": "虚拟语气：建议、必要性从句用动词原形，假设条件要与时间一致。",
  "g": "动名词：此处动作充当主语、介词宾语或动词宾语，需要 -ing 形式。",
  "h": "完成时：have、has、had 或 would have 后用过去分词。",
  "i": "不定式：此处的 to 是不定式标记，后接动词原形。",
  "j": "形容词：检查修饰名词或作表语所需的形容词形式。",
  "l": "名词单复数：数量词或复数语境要求相应的名词形式。",
  "m": "助动词与动词形式：情态动词及 do 的变形后用原形，help 后也可接原形。",
  "n": "非谓语：动作与逻辑主语为主动关系，用现在分词补充说明。",
  "o": "名词：此处需要名词充当中心词或构成并列的名词成分。",
  "p": "介词与连接词：区分名词短语和完整从句，同时检查固定搭配。",
  "r": "副词：此处修饰动作、形容词或整个句子，注意副词形式。",
  "s": "主谓一致：先找出主语中心词，再检查谓语的单复数形式。",
  "t": "时态：由过去时间或上下文可知，应使用一般过去时的谓语形式。",
  "u": "代词：区分主格、宾格和独立指代形式。",
  "v": "被动与过去分词：主语或所修饰的名词承受动作，需使用过去分词。",
  "w": "从句：检查引导词在从句中的作用，间接问句要使用陈述语序。",
  "z": "倒装：否定或限制性成分前置以及省略 if 的虚拟条件句需注意助动词位置。"
}
const patterns=`
The [surfers/surfer/l] who [were/was/s] waiting offshore [had already checked/had already check/h] their boards before the storm [began/begun/t].|暴风雨开始前，在近海等候的冲浪者已经检查过冲浪板。
[Although/Despite/p] the waves were high, neither the coach [nor/or/b] the athletes [were/was/s] willing [to leave/to leaving/i].|尽管浪很高，教练和运动员都不愿离开。
A board [made/make/v] of carbon fiber [weighs/weigh/s] considerably [less/least/c] than [one/itself/d] made of wood.|碳纤维冲浪板比木板轻得多。
If the wind [had changed/had change/h] earlier, our team [would have/would has/m] [reached/reach/h] the beach [safely/safe manner/r].|如果风向早点改变，我们队本可以安全抵达海滩。
The number of fish [caught/catch/v] in these waters [has/have/s] [fallen/fell/h] sharply [since/for/p] 2010.|自2010年以来，这片水域的捕鱼量急剧下降。
Only [after/despite/p] the ban was [introduced/introduce/v] [did the stocks/the stocks did/z] begin [to recover/to recovering/i].|禁令实施后鱼群才开始恢复。
The coral [that/what/w] we examined [had/have/s] already [lost/lose/h] most of [its/it/d] color before the survey began.|调查开始前，我们检查的珊瑚已经褪去了大部分颜色。
Tourists [are/is/s] advised [to avoid/to avoiding/i] [touching/touch/g] the fragile reefs [during/while/p] their visit.|游客在参观时应避免触碰脆弱的珊瑚礁。
[Each/Every/a] of the two boats [carries/carry/s] a net [designed/design/v] [to release/to releasing/i] small fish.|两艘船各有一张能放走小鱼的网。
It is essential that every vessel [be/to be/f] [registered/register/v] before it [enters/enter/s] these territorial [waters/watering/l].|每艘船进入这片领海之前都必须登记。
The goods [that/what/w] merchants [brought/brung/t] back from distant ports [included/including/t] silk [and/as well than/b] spices.|商人从远方港口带回的货物包括丝绸和香料。
Many inventions [originally/original/r] [designed/design/v] for astronauts [have/has/s] since [become/became/h] ordinary household items.|许多原本为宇航员设计的发明后来成了普通家用品。
The more light a plant [receives/receive/s], the [faster/fastest/c] it can [grow/grows/m] under otherwise [identical/identically/j] conditions.|其他条件相同时，植物得到的光照越多，生长就越快。
English [is/are/s] [spoken/speak/v] by millions of people [whose/who/d] first language [is different/are different/s].|数以百万计母语各异的人使用英语。
[Despite/Although/p] their differences, the two languages [share/shares/s] several [features/feature/l] [that/what/w] make translation easier.|尽管存在差异，这两种语言仍有一些有助于翻译的共同特征。
Learning [another/an another/a] language [allows/allow/s] students [to gain/to gaining/i] access [to/at/p] new ideas.|学习另一种语言使学生能够接触新思想。
The speaker [asked/ask/t] [whether/whether did/w] the students [had/has/s] [understood/understand/h] the argument.|发言人问学生是否理解了这一论点。
A pedestrian [who/what/w] [crosses/cross/s] here must [wait/waits/m] [until/despite/p] the light turns green.|在此过街的行人必须等绿灯亮起。
[When/During/p] traffic density [exceeds/exceed/s] a critical value, a single vehicle can [cause/causes/m] the flow [to collapse/to collapsing/i].|当交通密度超过临界值时，一辆车就可能导致车流瘫痪。
Maps [drawn/draw/v] in successive years [show/shows/s] how [rapidly/rapid/r] the coastline [has changed/has change/h].|连续几年绘制的地图显示了海岸线变化有多快。
Drivers [should/should to/m] report hazards [as soon as/as sooner as/c] they [see/sees/s] [them/they/u].|驾驶员一看到危险就应立即报告。
The scientist [whose/who/d] work [led/lead/t] to the discovery [was/were/s] widely [acclaimed/acclaim/v] at the time.|当时，促成这一发现的科学家广受赞誉。
[By the time/By the time of/p] the service began, engineers [had/has/s] [launched/launch/h] several more [satellites/satellite/l].|服务启动时，工程师已经又发射了几颗卫星。
[Without/Unless/p] satellite signals, rescuers [would find/would finds/m] it much [harder/hardest/c] [to locate/to locating/i] missing hikers.|没有卫星信号，救援人员将更难定位失踪的徒步者。
The detective [tried/try/t] [to retrieve/to retrieving/i] the details [that/what/w] he had [written/wrote/h] down earlier.|侦探试图找回他先前记下的细节。
[What/Which that/w] the experiment [shows/show/s] [is/are/s] that memory can [improve/improves/m] with practice.|实验表明记忆力可以通过练习提高。
People [often/oftenly/r] retain information [better/more better/c] [when/during/p] they [associate/associates/s] it with familiar places.|人们把信息与熟悉的地方联系起来时，通常记得更牢。
The interviewer [wanted/want/t] [to know/to knowing/i] [why/why did/w] shoppers [preferred/preferring/t] actual stores.|采访者想知道购物者为何更喜欢实体店。
Several [factors/factor/l] [influence/influences/s] what a shopper [sees/see/s] when goods are [displayed/display/v].|商品陈列时，顾客所见的内容受到多种因素影响。
[Before/Before to/p] buying cereal, consumers [should/should to/m] [compare/compares/m] its nutritional value [with/than/p] that of other brands.|购买麦片前，消费者应将其营养价值与其他品牌对比。
The way [in which/in what/w] a question is [framed/frame/v] often [affects/affect/s] the answers people [give/gives/s].|问题的表述方式常会影响人们给出的答案。
The psychologist [asked/ask/t] participants [to describe/to describing/i] [what/what did/w] they had [seen/saw/h].|心理学家要求参与者描述他们看到的内容。
A witness [may/may to/m] remember details [incorrectly/incorrect/r] after [being/be/g] [exposed/expose/v] to misleading questions.|证人接触误导性问题后可能错误地记住细节。
Neither of these [assumptions/assumption/l] can [be/been/m] [accepted/accept/v] [without/unless/p] sufficient evidence.|没有充分证据，这两项假设都不能被接受。
The [meaning/meaningful/o] of punctuality [varies/vary/s] [from/at/p] one culture [to/than/p] another.|守时的含义因文化而异。
Not only [does he/he does/z] [arrive/arrives/m] early, [but/or/b] he also [finishes/finish/s] every task on time.|他不仅早到，还按时完成每项任务。
We [need/needs/s] to learn [how/how do/w] people [adapt/adapts/s] [to/at/p] unfamiliar customs.|我们需要了解人们如何适应陌生习俗。
[Faced/Face/v] with sudden change, some people [tend/tends/s] [to deny/to denying/i] [what/what does/w] has happened.|面对突然的变化，有些人倾向于否认已经发生的事情。
The order [in which/in that/w] these stages [occur/occurs/s] [depends/depend/s] [on/at/p] the individual.|这些阶段出现的顺序因人而异。
A therapist [who/what/w] [listens/listen/s] carefully can [help/helps/m] patients [manage/manages/m] stress.|认真倾听的治疗师能帮助患者管理压力。
The manager suggested that the team [hold/held to/f] [a/an/a] meeting [to discuss/to discussing/i] the [proposed/propose/v] changes.|经理建议团队开会讨论拟议的调整。
The director [has/have/s] decided [to replace/to replacing/i] the paper records [with/at/p] a more [efficient/efficiently/j] system.|主管决定用效率更高的系统取代纸质记录。
Access [to/at/p] sensitive files [is/are/s] strictly [restricted/restrict/v] to [authorized/authorize/v] personnel.|只有获授权的人员才能接触敏感文件。
[Had we/We had/z] known about the risk, we [would have/would has/m] [taken/took/h] action much [earlier/earliest/c].|如果早知道风险，我们就会更早采取行动。
The music [we/us/u] [listened/listens/s] to as children often [brings/bring/s] back vivid [memories/memorably/o].|我们小时候听过的音乐经常唤起鲜明的记忆。
People sometimes [continue/continues/s] [to invest/to investing/i] in projects [that/what/w] have already [failed/fail/h].|人们有时继续投资已经失败的项目。
An [outdated/outdate/j] system may [cost/costs/m] more [to maintain/to maintaining/i] [than/then/c] a new one.|旧系统的维护成本可能高于新系统。
The money [already/already to/r] [spent/spend/v] on a project [should not/should not to/m] [determine/determines/m] our next move.|已经投入项目的资金不应决定下一步行动。
[Born/Bear/v] into a family of scholars, the poet [began/begun/t] [writing/written/g] at [an/a/a] early age.|这位诗人出身书香门第，年少便开始写作。
[Despite/Although/p] his hardships, the young chef [never lost/never lose/t] [his/he/d] enthusiasm [for/at/p] life.|尽管历经磨难，年轻厨师始终没有失去对生活的热情。
The works [that/what/w] he left behind [continue/continues/s] [to inspire/to inspiring/i] readers [around/among of/p] the world.|他留下的作品继续激励着世界各地的读者。
Scientists [believe/believes/s] that [cooking/cook/g] food [made/make/t] it easier for humans [to digest/to digesting/i] it in prehistoric times.|科学家认为，史前人类将食物煮熟后更容易消化。
[Although/Despite/p] fire can [damage/damages/m] forests, it [also helps/also help/s] some plants [reproduce/reproduces/m].|火虽能破坏森林，也能帮助一些植物繁殖。
[By/By means for/p] [burning/burn/g] fossil fuels, factories [release/releases/s] gases [that/what/w] affect the climate.|工厂燃烧化石燃料，释放影响气候的气体。
The discovery of fire [enabled/enable/t] early humans [to cook/to cooking/i] their food [and/and it/b] [stay/stayed/b] warm.|火的发现使早期人类能够烹饪和取暖。
The leather [that/what/w] we bought yesterday [became/become/t] easier [to shape/to shaping/i] when [soaked/soak/v] in water.|我们昨天买的皮革浸水后更容易塑形。
[As/During/p] technology [advances/advance/s], people can [perform/performs/m] these tasks more [efficiently/efficient/r].|随着技术进步，人们能更高效地完成这些任务。
A fire [that/what/w] [breaks/break/s] out [during/while/p] a drought can [spread/spreads/m] rapidly.|干旱期间发生的火灾可能迅速蔓延。
Some trees [have/has/s] [developed/develop/h] thick bark [to protect/to protecting/i] [themselves/theirself/d] from heat.|一些树木演化出了厚树皮以抵御高温。
The plants [that/what/w] [benefit/benefits/s] from these fires [are/is/s] often the first [to return/to returning/i].|受益于这些火灾的物种通常最先回归。
This bakery [has/have/s] [supplied/supply/h] our hotel with bread [for/since/p] eight [years/year/l].|这家面包店已经为我们酒店供应了八年面包。
[As/During/p] machines replaced manual labor, the rate of production [rose/risen/t] more [rapidly/rapid/r] [than/then/c] expected.|随着机器取代人力，生产速度比预期增长得更快。
Solar panels [convert/converts/s] sunlight [into/at/p] electricity [without/unless/p] [burning/burn/g] fuel.|太阳能板无需燃烧燃料就可把阳光转化为电能。
The energy [generated/generate/v] by these turbines [is/are/s] sufficient [to power/to powering/i] several [villages/village/l].|这些涡轮机产生的能量足以为几个村庄供电。
Participants [were/was/s] [asked/ask/v] [to turn/to turning/i] the pegs [repeatedly/repeated/r] for an hour.|参与者被要求反复转动小钉一小时。
If our actions [were/would been/f] consistent [with/at/p] our beliefs, we would [feel/felt/m] [less/least/c] anxious than we do now.|如果行为与信念一致，我们会比现在更少焦虑。
[Instead of/Instead to/p] [questioning/question/g] their beliefs, some people [try/tries/s] [to justify/to justifying/i] their behavior.|有些人不质疑自己的信念，而是试图为行为辩解。
The team [argued/argue/t] yesterday that conflict could [be/been/m] [resolved/resolve/v] through [cooperation/cooperate/o].|该队昨天提出，冲突可以通过合作解决。
If both [parties/party/l] [agree/agrees/s] to cooperate, they will [be/been/m] able [to reach/to reaching/i] a settlement.|如果双方同意合作，就有望达成和解。
[What/What does/w] makes the situation difficult [is/are/s] that one side [has/have/s] more power [than/then/c] the other.|局面棘手之处在于一方比另一方更强势。
[Rather than/Rather then/c] wait, we [must/must to/m] [find/finds/m] ways [to solve/to solving/i] the problem.|我们必须主动寻找解决办法，不能只等。
The two sides [reached/reach/t] [an/a/a] agreement yesterday after [discussing/discuss/g] [their/they/d] differences.|昨天双方讨论分歧后达成了一致。
A worker [who/what/w] [is/are/s] [assigned/assign/v] two roles may [experience/experiences/m] conflict.|被赋予两种角色的员工可能遇到冲突。
The professor [asked/ask/t] us yesterday [to explain/to explaining/i] [how/how do/w] these roles [differ/differs/s].|教授昨天让我们解释这些角色有何区别。
The results [suggest/suggests/s] that many working [fathers/father/l] [face/faces/s] the same pressures [as/than/c] mothers.|结果表明，许多在职父亲承受着与母亲相同的压力。
The manager [expects/expect/s] every team member [to meet/to meeting/i] deadlines [without/unless/p] [sacrificing/sacrifice/g] quality.|经理希望每个成员按时完成工作且不牺牲质量。
[Despite/Although/p] a late start, [an/a/a] apprentice won [her/she/d] first prize for a chair [built/build/v] from scrap wood.|尽管起步较晚，这位学徒凭借用废木料制作的椅子首次获奖。
Last winter, the twins [cultivated/cultivate/t] herbs indoors, [sharing/shared/n] the harvest [with/at/p] neighbors and saving money by [growing/grow/g] basil.|去年冬天，双胞胎在室内种香草，与邻居分享收成，种罗勒也省了钱。
It [was/were/s] the sudden [arrival/arrive/o] of snow [that/what/e] turned the courtyard [into/at/p] a playground.|是突降的大雪把院子变成了游乐场。
[Both/Neither/b] glass and metal [can/can to/m] become [extremely/extreme/r] [hot/hotly/j] in direct sunlight.|玻璃和金属在阳光直射下都可能变得很热。
[After/Despite of/p] a brief delay, the ferry [is/are/s] ready and passengers [may/may to/m] [board/boarded/m] now.|短暂延误之后，渡轮已经就绪，乘客现在可以登船。
The editor asked [for/at/p] [an/a/a] example, but [we/us/u] had no room for another [illustration/illustrate/o].|编辑要求举例，但版面容不下另一幅插图。
Several [musicians/musician/l] [have/has/s] kept a [regular/regularly/j] schedule [despite/although/p] the noise outside.|尽管外面很吵，几位音乐家仍保持固定的作息。
The collection of rare [coins/coin/l] [is/are/s] expected [to attract/to attracting/i] a [large/largely/j] crowd.|这批珍稀硬币预计会吸引许多参观者。
[To identify/To identifying/i] the [damaged/damage/v] parcels, the clerk [began/begun/t] yesterday by [checking/check/g] every label.|为了识别受损包裹，职员昨天先检查了所有标签。
The art of [building/build/g] a kite by [cutting/cut/g] and [folding/fold/g] paper [requires/require/s] patience.|通过裁纸和折纸制作风筝需要耐心。
The easiest way [to prevent/to preventing/i] leaks [is/are/s] to check whether the seals used for [closing/close/g] the jars [remain/remains/s] intact.|防漏最简单的办法是检查封罐用的密封圈是否完好。
The new lamp [is/are/s] useful for [reading/read/g] labels and [spotting/spot/g] tiny cracks in [fragile/fragility/j] objects.|这盏新灯便于阅读标签和发现易碎物件上的细小裂痕。
Visitors can [scan/scans/m] a code [to hear/to hearing/i] the guide and [choose/chooses/m] between English [and/or/b] French.|访客可以扫码听导览，并在英语和法语之间选择。
The two [recipes/recipe/l] [are/is/s] [printed/print/v] on separate [cards/card/l] inside the box.|两份食谱印在盒内不同的卡片上。
The [more/most/c] flour you add, the [thicker/thickest/c] the sauce [becomes/become/s] and the harder it will [be/been/m] to stir.|面粉加得越多，酱汁就越稠，也就越难搅动。
The town library [was/were/s] [officially/official/r] [opened/open/v] [in/at/p] September last year.|镇图书馆于去年九月正式开放。
The total cost could [be/been/m] [reduced/reduce/v] by [sharing/share/g] two [vans/van/l] among the teams.|各队共用两辆面包车可以降低总成本。
[Simple/Simply/j] as it [looks/look/s], this lock does not [work/works/m] in places [where/which/w] the air is damp.|这把锁虽然看着简单，却不适合潮湿环境。
Our studio [attaches/attach/s] more importance [to/at/p] testing a model [than/then/c] to [polishing/polish/g] its surface.|我们的工作室更重视模型测试，而非表面抛光。
The three [exhibits/exhibit/l] [are/is/s] portable and can [travel/travels/m] [with/among of/p] the orchestra.|这三件展品便于携带，可以随乐团巡展。
Looking [at/for to/p] the two receipts [will help/will helps/m] us [to understand/to understanding/i] why the total [differs/differ/s] from our estimate.|查看两张收据有助于理解总价为何与估算不同。
When a trail is [blocked/block/v] by snow and the signs are [buried/bury/v], hikers should [check/checked/m] [their/they/d] maps.|当积雪封路且路标被埋时，徒步者应查看地图。
According [to/at/p] our records, three [trains/train/l] ran [daily/days/r] [from/since/p] May to July last year.|记录显示，去年五月至七月每天有三趟列车运行。
This symbol [refers/refer/s] to cloth [woven/weave/v] from fibers that [are/is/s] naturally [dyed/dye/v].|这个标志指用天然染色纤维织成的布料。
[Others/Others are/u] search [for/at for/p] a design that [uses/use/s] less [expensive/expensively/j] material.|另一些人寻找使用较便宜材料的设计。
[Only after/Only during/p] the rain [stopped/stop/t] [did we/we did/z] begin [to unload/to unloading/i] the truck.|雨停后我们才开始卸车。
[Had the chef/The chef had/z] [known/knew/h] about the delay, she [would have/would has/m] [saved/save/h] a portion for us.|如果厨师当时知道会延迟，她就会留一份给我们。
The curator [insists/insist/s] that each [item/items/l] [be/to be/f] [photographed/photograph/v] before shipment.|馆长坚持要求每件物品在装运前拍照。
[What/What does/w] [surprised/surprising/t] us yesterday [was/were/s] how [quickly/quick/r] the paint dried.|昨天令我们惊讶的是油漆干得如此之快。
`.trim().split("\n")
