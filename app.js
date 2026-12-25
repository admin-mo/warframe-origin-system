"use strict";
const nodesZh = { "Abaddon": "亚巴顿", "Acheron": "阿刻戎", "Adaro": "阿达罗", "Adrastea": "阿德拉斯忒亚", "Akkad": "阿卡德", "Amalthea": "阿玛尔忒亚", "Amarna": "阿玛尔纳", "Ananke": "阿南刻", "Anthe": "安忒", "Aphrodite": "阿芙洛狄忒", "Apollo": "阿波罗", "Ariel": "艾瑞尔", "Armaros": "阿尔玛罗斯", "Assur": "亚述", "Baal": "巴尔", "Berehynia": "贝雷希尼亚", "Bode": "博德", "Brugia": "布鲁吉亚", "Caelus": "凯路斯", "Caliban": "卡利班", "Callisto": "卡利斯托", "Calypso": "卡吕普索", "Cambria": "坎布里亚", "Cameria": "卡梅里亚", "Caracol": "卡拉科尔", "Carme": "卡尔墨", "Carpo": "卡尔波", "Cassini": "卡西尼", "Casta": "卡斯塔", "Cerberus": "刻耳柏洛斯", "Cervantes": "塞万提斯", "Charybdis": "卡律布狄斯", "Cholistan": "乔利斯坦", "Cinxia": "辛克西亚", "Circulus": "环形区", "Coba": "科巴", "Copernicus": "哥白尼", "Cressida": "克蕾西达", "Cypress": "塞浦路斯", "Cytherean": "基西拉", "Dakata": "达卡塔", "Desdemona": "苔丝狄蒙娜", "Despina": "德斯皮娜", "Dione": "狄俄涅", "Dirus": "迪鲁斯", "Draco": "天龙座", "E Gate": "E之门", "E Prime": "E主区", "Elara": "埃拉拉", "Enceladus": "恩克拉多斯", "Erpo": "埃尔波", "Eurasia": "欧亚大陆", "Everest": "珠穆朗玛峰", "Exequias": "埃克塞基亚斯", "Exta": "埃克斯塔", "Formido": "福尔米多", "Fossa": "福萨", "Gabii": "加比", "Gaia": "盖亚", "Galatea": "伽拉忒亚", "Galilea": "伽利莱亚", "Ganymede": "盖尼米德", "Garus": "加鲁斯", "Grimaldi": "格里马尔迪", "Gulliver": "格列佛", "Hades": "哈迪斯", "Helene": "海伦", "Hieracon": "希拉孔", "Horend": "霍伦德", "Hydra": "海德拉", "Hydron": "海德隆", "Hyf": "希夫", "Iliad": "伊利亚特", "Io": "伊娥", "Ishtar": "伊什塔尔", "Isos": "伊索斯", "Kala-Azar": "卡拉阿扎尔", "Kappa": "卡帕", "Keeler": "基勒", "Kelashin": "凯拉辛", "Kelpie": "凯尔皮", "Kepler": "开普勒", "Ker": "凯尔", "Kiliken": "基利肯", "Kiste": "基斯特", "Kokabiel": "科卡比尔", "Koro": "科罗", "Laomedeia": "拉俄墨狄亚", "Larissa": "拉里萨", "Larzac": "拉尔扎克", "Lex": "莱克斯", "Linea": "利尼亚", "Lith": "利斯", "Ludi": "卢迪", "M Prime": "M主区", "Magnacidium": "马格纳西迪姆", "Malva": "马尔瓦", "Mantle": "地幔", "Mariana": "马里亚纳", "Marid": "马里德", "Memphis": "孟菲斯", "Merrow": "梅罗", "Metis": "墨提斯", "Minthe": "明忒", "Monolith": "巨石碑", "Montes": "蒙特斯", "Morax": "莫拉克斯", "Naamah": "纳阿玛", "Nabuk": "纳布克", "Naeglar": "奈格拉", "Naga": "纳迦", "Nakki": "纳基", "Narcissus": "纳西索斯", "Nereid": "涅瑞伊得", "Neso": "奈索", "Nimus": "尼穆斯", "Numa": "努马", "Nuovo": "努沃", "Oceanum": "奥刻阿努姆", "Oestrus": "奥斯特鲁斯", "Ophelia": "奥菲莉亚", "Orias": "奥里亚斯", "Oro": "奥罗", "Ose": "欧塞", "Outer Terminus": "外环终点", "Pacific": "太平洋", "Pago": "帕戈", "Paimon": "派蒙", "Pallas": "帕拉斯", "Palus": "帕卢斯", "Pandora": "潘多拉", "Pavlov": "巴甫洛夫", "Phlegyas": "弗勒癸阿斯", "Piscinas": "皮西纳斯", "Plato": "柏拉图", "Proteus": "普罗透斯", "Psamathe": "普萨玛忒", "Puck": "帕克", "Regna": "雷格纳", "Rhea": "瑞亚", "Roche": "罗什", "Romula": "罗穆拉", "Rosalind": "罗莎琳德", "Rotuma": "罗图马", "Rusalka": "鲁萨尔卡", "Salacia": "萨拉基亚", "Sangeru": "桑格鲁", "Sao": "萨奥", "Saxis": "萨克西斯", "Sechura": "塞丘拉", "Seimeni": "塞梅尼", "Selkie": "塞尔基", "Sharpless": "沙普利斯", "Shklovsky": "什克洛夫斯基", "Sinai": "西奈", "Skyresh": "斯凯雷什", "Solium": "索利乌姆", "Sorath": "索拉斯", "Stephano": "斯蒂法诺", "Stickney": "斯蒂克尼", "Stöfler": "施特夫勒", "Sycorax": "西科拉克斯", "Tamu": "塔穆", "Taveuni": "塔韦乌尼", "Telesto": "忒勒斯托", "Terminus": "终点站", "Terrorem": "泰罗雷姆", "Tessera": "特塞拉", "Tethys": "忒提斯", "Thebe": "忒贝", "Themisto": "忒弥斯托", "Thon": "托恩", "Tikal": "蒂卡尔", "Titan": "泰坦", "Titania": "泰坦妮亚", "Triton": "特里同", "Tyana Pass": "提亚娜隘口", "Tycho": "第谷", "Umbriel": "乌姆布里尔", "Unda": "温达", "Ur": "乌尔", "V Prime": "V主区", "Valac": "瓦拉克", "Valefor": "瓦勒弗", "Venera": "维涅拉", "Vodyanoi": "沃佳诺伊", "Xini": "西尼", "Yam": "亚姆", "Yursa": "尤尔萨", "Yuvarium": "尤瓦里乌姆", "Zabala": "扎巴拉", "Zeipel": "蔡佩尔", "Zeugma": "泽乌格玛" };
const words = {
    Mantis: '螳螂登陆艇', Orofusexf: '阿耶檀识塑像', Omnipak: '全能补给包', Primm: '普里姆', 'Verd-Ie': '维尔德', Bladeswarm: '刃群', 'Power Carrier': '能量携带者', Scrambus: '扰敌员', 'Shadow Clone Master': '影分身大师', 'Protector Stalker': '守护追猎者', 'Shadow Stalker': '暗影追猎者', Supressor: '压制者', Ghoul: '尸鬼', Devourer: '吞噬者', 'Cannon Battery': '火炮阵地', Comba: '驱扰员', 'Eidolon Hydrolyst': '夜灵水力使', Drahk: '驯兽犬', Tamm: '塔姆兽', Sister: '姐妹', Pilot: '驾驶员', 'Ravenous Golden Maw': '贪食金喉兽',
    'Zealoid Prelate': '狂热主教', 'Temporal Archimedea': '时光科研', 'Gold Rewards': '黄金奖励', 'Silver Rewards': '白银奖励', Reinforced: '强化', Carrypod: '运输舱', Jackal: '豺狼', Tech: '技师', Ratel: '蜜獾', Vena: '维娜', 'Brood Mother': '育母', 'Storage Crate': '储物箱', Dusty: '积灰', Polished: '抛光', 'Storage Container': '储物容器', Leaper: '跳跃者', Sorties: '突击任务', Raknoid: '蛛形机', NecraLoid: '殁世械灵', Loid: '洛德', Clearance: '权限', 'Cephalon Simaris': '中枢瑟玛丽斯', Bailiff: '执行官', Vengeance: '复仇', Sampleantiqueupgrade: '古物升级样本', Entratifragmentbase: '英择谛碎片', Genericdojocolorpigment: '道场颜料', Plantitem: '植物材料', Dangerroomtile: '训练场景', Legendarymodfuser: '传说核心', Libraryscannerupgrade: '结合扫描器升级', Liset: '利塞特登陆艇', Shipfeatureitem: '飞船功能模块', Solarisminingtoolupgrade: '索拉里斯采矿工具升级', Tnwarchonitembase: '执刑官物品', Utilityunlocker: '特殊功能槽连接器', Photoboothtile: '拍照场景',
    'Dual Daggers': '双匕首', Polearms: '长柄武器', Claws: '爪', Archmelee: '曲翼近战', Glaives: '战刃', Nunchaku: '双截棍', Nikanas: '侍刃', Sparring: '搏击', Gunblade: '枪刃', Whips: '鞭子', 'Assault Saw': '突击锯', 'Dual Swords': '双剑', Thrown: '投掷', Daggers: '匕首', Hammers: '战锤', Staves: '长棍', Swords: '单手剑', Rapiers: '细剑', Machetes: '砍刀', Tome: '魔典', Kavat: '库娃', Fists: '拳套', 'Heavy Scythe': '重型镰刀', Tonfas: '拐刃', Bayonet: '刺刀', VULPAPHYLA: '狐帕菲拉', Kubrow: '库狛', 'Dual Nikanas': '双侍刃', Scythes: '镰刀', Warfans: '战扇', Helminth: '蠕虫', PREDASITE: '扑猎达赛', 'Two-Handed Nikana': '双手侍刃', 'K-Drive': '悬浮滑板',
    Narmer: '合一众', Thumper: '重击者', Bull: '公牛', Doma: '多玛', Ostron: '奥斯唐', Hok: '霍克', Surah: '挚友', Neutral: '中立', 'Exploiter Orb': '剥削者圆蛛', Exo: '外域', Eviscerator: '开膛者', Scrofa: '斯克罗法', Heavy: '重型', Light: '轻型', Trencher: '堑壕兵', Legionary: '军团兵', Provisor: '补给兵', Syzygy: '朔望', Terra: '大地', Manker: '巨炮兵', Overtaker: '突击兵', Officer: '军官', Roller: '滚子', Sentry: '哨兵', Raider: '掠夺者', Carver: '切割者', Carabus: '卡拉布斯', Nemes: '尼梅斯', Juggernaut: '巨兽', 'Old Man Suumbaat': '苏巴老人', Trophy: '奖杯', Erra: '埃拉', Natah: '娜塔', Tau: '桃源星系',
    'Affinity Spike': '经验激增', 'Amp Spike': '增幅器激增', 'Astral Cut': '星界斩击', 'Basilisk Gaze': '蛇怪凝视', 'Basilisk Scales': '蛇怪鳞甲', 'Blazing Dash': '烈焰冲刺', 'Boundless Energy': '无限能量', 'Brilliant Insight': '卓越洞察', 'Caustic Strike': '腐蚀打击', 'Chained Sling': '连锁弹射', 'Tauron Strike': '陶隆打击', 'Contamination Wave': '污染波', 'Crippling Dash': '致残冲刺', 'Deathless Currents': '不灭激流', 'Disarming Blast': '缴械爆破', 'Disarming Sling': '缴械弹射', 'Disorienting Blast': '迷乱爆破', 'Distilled Contamination': '浓缩污染', Downpour: '倾盆大雨', 'Enduring Tides': '持久潮汐', 'Energy Pulse': '能量脉冲', 'Eroding Rapids': '侵蚀急流', 'Eternal Gaze': '永恒凝视', 'Executing Dash': '处决冲刺', 'Far Sling': '远距弹射', 'Flame Blast': '烈焰爆破', 'Flowing Strikes': '流动打击', 'Great Quake': '强震', 'Guardian Blast': '守护爆破', 'Guardian Break': '守护破裂', 'Guardian Shell': '守护外壳', 'Hardened Wellspring': '强化能量源泉', 'Hungering Blades': '饥渴之刃', 'Inner Gaze': '内在凝视', 'Inner Might': '内在之力', "Killer's Rush": '杀戮冲锋', 'Last Gasp': '最后喘息', 'Lethal Levitation': '致命悬浮', 'Lightning Dash': '闪电冲刺', 'Magnetic Blast': '磁力爆破', 'Magnetic Boost': '磁力增幅', 'Magnetic Flare': '磁力耀斑', 'Mending Soul': '治愈之魂', 'Mending Unity': '团结治愈', 'Meteoric Dash': '流星冲刺', 'Mind Sprint': '心灵疾跑', 'Mind Step': '心灵步伐', 'No Quarter': '毫不留情', 'Opening Slam': '开场重击', 'Overwhelming Power': '压倒之力', 'Phoenix Spirit': '凤凰之魂', 'Phoenix Talons': '凤凰之爪', Poise: '沉着', 'Power Spike': '力量激增', 'Power Transfer': '力量转移', 'Prismatic Beam': '棱镜光束', 'Protective Sling': '保护弹射', 'Rain Of Arrows': '箭雨', 'Reinforced Return': '强化回归', 'Rejuvenating Tides': '复苏潮汐', 'Rift Waters': '裂隙之水', 'Rising Blast': '升腾爆破', 'Seismic Impact': '地震冲击', 'Sling Strength': '弹射强度', 'Sling Stun': '弹射眩晕', 'Sonic Dash': '音速冲刺', 'Spectral Blades': '幽灵之刃', 'Spectral Pages': '幽灵书页', 'Squad Regen': '小队回复', 'Static Purge': '静电清除', 'Stone Skin': '石肤', 'Sundered Bounty': '破碎赏金', 'Sundering Dash': '破甲冲刺', 'Surging Dash': '涌动冲刺', 'Surging Storm': '涌动风暴', 'Swelling Deluge': '澎湃洪流', 'Tempered Benison': '淬炼赐福', 'Temporal Drag': '时间拖曳', 'Temporal Shot': '时间射击', 'Unairu Wisp': '乌奈鲁灵体', Wellspring: '能量源泉',
    'Void Strike': '虚空打击', 'Void Flow': '虚空心流', 'Void Fuel': '虚空燃料', 'Void Hunter': '虚空猎手', 'Void Levitation': '虚空悬浮', 'Void Radiance': '虚空光辉', 'Void Regen': '虚空回复', 'Void Shadow': '虚空暗影', 'Void Singularity': '虚空奇点', 'Void Siphon': '虚空虹吸', 'Void Snare': '虚空陷阱', 'Void Spines': '虚空尖刺', 'Void Stalker': '虚空追猎者', 'Void Static': '虚空静电', 'Voltaic Blast': '电能爆破',
    'Echoes Of Umbra': '暗影回响', 'Umbra Forma': '暗影福马', 'Yuvan Peak Scene': '赤毒山巅场景', Orokincatalystblueprint: '奥罗金催化剂蓝图', Orokinreactorblueprint: '奥罗金反应堆蓝图', Scimitar: '弯刀登陆艇', Xiphos: '长剑登陆艇', Affinityboosterstoreitem: '经验加成', Moddropchanceboosterstoreitem: '模组掉落几率加成', Resourcedropchanceboosterstoreitem: '资源掉落几率加成',
    Warframes: '战甲', Warframe: '战甲', Necramech: '殁世机甲', Primary: '主武器', Secondary: '副武器', Melee: '近战', Mods: '模组', Mod: '模组', Arcanes: '赋能', Arcane: '赋能', Relics: '虚空遗物', Node: '星图节点', Resources: '资源', Resource: '资源', Misc: '其他物品', Quests: '任务', Quest: '任务', Archwing: '曲翼', Pets: '宠物', Sentinels: '守护', Sentinel: '守护', Railjack: '航道星舰', Components: '制作部件', Component: '部件', 'Arch-Gun': '重型武器', 'Arch-Melee': '曲翼近战', Archgun: '重型武器',
    Common: '常见', Uncommon: '罕见', Rare: '稀有', Legendary: '传说', Unique: '专属', Universal: '通用', madurai: '马杜莱', vazarin: '瓦扎林', naramon: '纳拉蒙', zenurik: '泽努里', unairu: '乌奈鲁', penjaga: '守护', umbra: '暗影', any: '通用', none: '无',
    Rifle: '步枪', Shotgun: '霰弹枪', Launcher: '发射器', Sniper: '狙击枪', Bow: '弓', Pistol: '手枪', Throwing: '投掷武器', 'Dual Pistols': '双持手枪', Companion: '同伴', ROBOTIC: '机械同伴', Hound: '猎犬', AURA: '光环', Stance: '架势', Riven: '裂罅', Operator: '指挥官', Weapon: '武器', Amp: '增幅器', Parazon: '灭骸之刃', Kitgun: '组合枪', Zaw: '自制近战', 'Focus Way': '专精技能', 'Mod Set Mod': '套装模组', Beast: '野兽', Posture: '姿态', Peculiar: '奇异', Plexus: '航道星舰矩阵', Transmutation: '转换',
    Mercury: '水星', Venus: '金星', Earth: '地球', Lua: '月球', Mars: '火星', Phobos: '火卫一', Deimos: '火卫二', Ceres: '谷神星', Jupiter: '木星', Europa: '欧罗巴', Saturn: '土星', Uranus: '天王星', Neptune: '海王星', Pluto: '冥王星', Sedna: '赛德娜', Eris: '阋神星', 'Eris Mortem': '死之阋神星', Void: '虚空', Zariman: '扎里曼号', 'Kuva Fortress': '赤毒要塞', Duviri: '双衍王境', 'Höllvania': '霍瓦尼亚', 'Veil Proxima': '面纱比邻星域', Fornax: '熔城', Perita: '佩里塔', 'Dark Refractory': '深溯池',
    Capture: '捕获', Caches: '资源储藏舱', Defense: '防御', Interception: '拦截', Spy: '间谍', Survival: '生存', Rescue: '救援', Disruption: '中断', Assassination: '刺杀', 'Mobile Defense': '移动防御', Excavation: '挖掘', Convoy: '护送', Alchemy: '炼金', Defection: '叛逃', 'Void Flood': '虚空洪流', Exterminate: '歼灭', Sabotage: '破坏', Rush: '突袭', Arena: '竞技场', 'Infested Salvage': 'Infested 回收', 'Void Armageddon': '虚空决战', Pursuit: '追击', 'Shrine Defense': '神殿防御', 'The Circuit': '回廊', 'Void Cascade': '虚空覆涌', 'Legacyte Harvest': '遗传样本收集', Mayhem: '混战', Racket: '骚乱', 'The Perita Rebellion': '佩里塔叛乱', "Follie's Hunt": '芙莉狩猎', Rotation: '轮次', Level: '等级', Bounty: '赏金任务', 'Orb Vallis': '奥布山谷', 'Cambion Drift': '魔胎之境', 'Plains of Eidolon': '夜灵平野', Cetus: '希图斯', Fortuna: '福尔图娜', Necralisk: '殁世幽都', Stage: '阶段', Final: '最终', Mission: '任务', Reward: '奖励', Cache: '储藏舱', Nightmare: '噩梦', Vault: '宝库', Normal: '普通',
    Blueprint: '蓝图', Systems: '系统', Chassis: '机体', Neuroptics: '神经光元', Barrel: '枪管', Receiver: '枪机', Stock: '枪托', Blade: '刀刃', Handle: '握柄', Grip: '握把', String: '弓弦', Link: '连接器', Pouch: '袋子', Gauntlet: '拳套', Ornament: '饰物', Guard: '护手', Hilt: '剑柄', Head: '锤头', Disc: '圆盘', Chain: '链条', Blades: '刀刃', Harness: '外甲', Wings: '机翼', Carapace: '外壳', Cerebrum: '头部', Avionics: '飞航系统', Engine: '引擎', Fuselage: '机身', 'Lower Limb': '下弓臂', 'Upper Limb': '上弓臂', Forma: '福马', Kuva: '赤毒', Relic: '遗物',
    'Steel Meridian': '钢铁防线', 'Red Veil': '血色面纱', 'New Loka': '新世间', 'Cephalon Suda': '中枢苏达', 'The Perrin Sequence': '佩兰数列', 'Arbiters of Hexis': '均衡仲裁者', 'Conclave': '武形秘仪', 'Flawless': '完美', Partner: '伙伴', General: '将军', Exalted: '崇高', Genius: '天才', Maxim: '格言', Champion: '勇士', Grineer: '克隆尼', Corpus: '科普斯', Infested: '感染者', Orokin: '奥罗金', Corrupted: '堕落', Eximus: '卓越者', Lancer: '枪兵', Trooper: '骑兵', Crewman: '船员', Butcher: '屠夫', Bombard: '轰击者', 'Heavy Gunner': '重型机枪手', Ancient: '远古', Charger: '冲锋者', Runner: '奔跳者', Crawler: '爬行者', Drone: '无人机', Elite: '精英', Frontier: '边境', Arid: '沙漠', Drekar: '深海', Tusk: '巨牙', KuvaGuardian: '赤毒守卫', Scorpion: '天蝎', Commander: '指挥官', Captain: '舰长', Seeker: '追踪者', Shield: '护盾', Osprey: '鱼鹰', Moa: '恐鸟', Juno: '朱诺', Glaxion: '冷冻光束步枪', Vapos: '空中', Boss: '首领',
    Gem: '宝石', Plant: '植物', 'Nightwave Challenge': '午夜电波挑战', 'Equipment Adapter': '装备连接器', Skin: '外观', 'Ship Segment': '飞船模块', Boosters: '加成', Captura: '场景', 'Conservation Tag': '保育标签', Simulacrum: '幻影装置', 'Fish Part': '鱼类部件', 'Exalted Weapon': '显赫武器', Alloy: '合金', Medallion: '勋章', 'Ayatan Star': '阿耶檀识之星', 'Ayatan Sculpture': '阿耶檀识塑像', 'Eidolon Shard': '夜灵碎片', 'Cut Gem': '切割宝石', 'Conservation Prey': '保育动物', Extractor: '采集器', 'Pet Resource': '宠物资源', 'Focus Lens': '专精晶体', 'Fish Bait': '鱼饵', Key: '钥匙', Orbiter: '轨道飞行器', 'Pet Collar': '宠物项圈', Currency: '货币', 'Pet Parts': '宠物部件', Turret: '炮塔', Array: '阵列', Reactor: '反应堆', Engines: '引擎', Plating: '装甲',
    'A trophy of a prized catch.': '由珍贵渔获制成的战利品。', 'A Necramech weapon-crafting component.': '用于制作殁世机甲武器的部件。'
};
const namesZh = new Map();
const hasHan = (s) => !!s && /[一-龥]/.test(s);
function prepareNames(items) {
    for (const x of items) {
        if (x.c === 'Node') {
            if (hasHan(x.h))
                nodesZh[x.n] = x.h;
            continue;
        }
        if (x.c === 'Components' || x.c === 'Relics')
            continue;
        const name = x.c === 'Warframes' && x.a ? x.a + (x.n.includes(' Prime') ? ' Prime' : x.n.endsWith(' Umbra') ? ' Umbra' : '') : x.h;
        if (name && hasHan(name))
            namesZh.set(x.n, name);
    }
}
const dict = new Map(Object.entries(words).map(([a, b]) => [a.toLowerCase(), b]));
const tokens = new RegExp('\\b(' + Object.keys(words).filter(s => !s.includes('.')).sort((a, b) => b.length - a.length).join('|') + ')\\b', 'gi');
function cn(s) {
    if (/setmod$/i.test(s))
        return s.slice(0, -6) + ' 套装模组';
    if (/fusionbundle|avionicsendo|^Railjackendo|^Cetustier.*endo|^Endojackpot/i.test(s))
        return '内融核心礼包';
    if (/dogtag/i.test(s))
        return '身份识别牌';
    if (/randommod$/i.test(s))
        return '随机模组';
    if (/^(Fass|Jahu|Khra|Lohk|Netra|Oull|Ris|Vome|Xata)$/.test(s))
        return '安魂模组 ' + s;
    return words[s] || namesZh.get(s.trim()) || s.replace(tokens, key => dict.get(key.toLowerCase()) || key);
}
function itemZh(s) {
    if (!s)
        return '';
    const exact = rewardsZh.get(s) || namesZh.get(s);
    if (exact)
        return exact;
    if (words[s])
        return words[s];
    const parts = s.split(' ');
    for (let i = parts.length - 1; i > 0; i--) {
        const base = namesZh.get(parts.slice(0, i).join(' '));
        if (base)
            return base + ' ' + cn(parts.slice(i).join(' '));
    }
    return cn(s);
}
const db = archiveData, main = document.querySelector('main'), modal = document.querySelector('dialog');
const labels = ['首页', '战甲图鉴', '武器库', 'MOD', '虚空遗物', '星图', '配卡模拟', '资源', '任务档案', '同伴与载具', '掉落查询', '我的收藏', '全局搜索', '数据与素材来源', '势力档案'];
const paths = ['', 'frames', 'weapons', 'mods', 'relics', 'map', 'build', 'resources', 'quests', 'companions', 'drops', 'saved', 'search', 'about', 'factions'];
const groups = ['', 'Warframes', 'Primary Secondary Melee Arch-Gun Arch-Melee', 'Mods Arcanes', 'Relics', 'Node', '', 'Resources Misc', 'Quests', 'Pets Sentinels Archwing Railjack'];
const icon = (d) => '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="' + d + '"/></svg>';
const arrow = icon('M3 12h17m-7-7 7 7-7 7'), bookmark = icon('M6 3h12v18l-6-4-6 4z');
const esc = (s) => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const get = (id) => document.getElementById(id);
const input = (id) => get(id);
const fav = JSON.parse(localStorage.favorites || '[]');
const heroes = [['Gauss', '高斯', '极速突进', '以速度主宰战场。持续移动为电池充能，释放动能与热能，突破极限。'], ['Wisp', '花甲', '虚空支援', '穿梭于不同维度之间，召唤储能池强化队友，以太阳之力瓦解敌人。'], ['Volt', '伏特', '电能掌控', '驾驭电流，提升小队移动速度，架起电盾阻挡迎面而来的火力。'], ['Mag', '磁力', '磁场控制', '操纵磁场，将敌人拉入攻击范围，撕裂护盾与护甲。']];
let page = 0, slide = 0;
function link(j) { return '<a class="' + (page === j ? 'active' : '') + '" href="#' + paths[j] + '">' + labels[j] + '</a>'; }
function home(j = slide) {
    slide = (j + heroes.length) % heroes.length;
    const [n, h, role, desc] = heroes[slide], id = db.findIndex(x => x.n === n);
    main.innerHTML = `<section class="hero"><div class="scene" style="background-image:url(https://www-static.warframe.com/images/warframes/splash/${n.toLowerCase()}.jpg)"></div><div class="stars"></div><article>
 <small><i></i> 始源星系　 /　 精选战甲</small>
 <h1>${n.toUpperCase()}</h1><h2>${h}<em></em><span>${role}</span></h2><p>${desc}</p>
 <button class="gold" onclick="detail(${id})">查看战甲档案 ${arrow}</button><a class="secondary" href="#frames">全部战甲</a></article>
 <div class="control"><button aria-label="上一位" onclick="home(slide-1)">‹</button><button aria-label="下一位" onclick="home(slide+1)">›</button>　0${slide + 1}<div class="line"><b style="width:${25 * (slide + 1)}%"></b></div>04</div>
 <div class="thumbs">${heroes.map(([name], k) => `<button title="${name}" class="${slide === k ? 'on' : ''}" onclick="home(${k})"><img onerror="this.replaceWith('暂无图像')" src="https://cdn.warframestat.us/img/${name}.png"></button>`).join('')}</div></section>
 <section class="portals"><div class="heading"><i></i>档案索引 <small>资料库</small><hr><a href="#search">浏览全部　↗</a></div><div class="grid">${['Excalibur.png', 'SomaPrime.png', 'RifleDamageAmountMod.jpg', 'RelicAxiA.png'].map((pic, k) => `<a class="portal p${k}" href="#${paths[k + 1]}"><img onerror="this.replaceWith('暂无图像')" src="https://cdn.warframestat.us/img/${pic}"><small>0${k + 1} / ${['战甲档案', '武器档案', '模组档案', '遗物档案'][k]}</small><h3>${['战甲图鉴', '武器库', 'MOD 模组', '虚空遗物'][k]}</h3>${arrow}</a>`).join('')}</div>
 <div class="links">${[6, 10, 5, 7, 8, 9, 14].map(link).join('')}</div></section>`;
    equipHud(db[id]);
}
const eras = { Lith: '古纪', Meso: '前纪', Neo: '中纪', Axi: '后纪', Requiem: '安魂', Vanguard: '先锋', Void: '其他' };
const grades = { Intact: '完整', Exceptional: '优良', Flawless: '无暇', Radiant: '光辉' };
function era(x) { return eras[x.n.split(' ')[0]] || '其他'; }
function grade(x) { return grades[x.n.split(' ').at(-1)] || ''; }
function displayName(x) {
    if (x.c === 'Node')
        return nodesZh[x.n] || x.n;
    if (x.c !== 'Relics')
        return itemZh(x.n);
    return x.n === 'Void Relic' ? '虚空遗物' : x.h?.includes('遗物') ? x.h : era(x) + ' ' + x.n.split(' ')[1] + ' 遗物';
}
function relicLabel(x) { return [displayName(x), grade(x)].filter(Boolean).join(' · '); }
const eraOrder = Object.values(eras);
const gradeOrder = Object.values(grades);
const framesZh = { Bonewidow: '骨寡妇', Voidrig: '虚空锐将', Brysko: '布里斯科', 'Cyte-09': '狙击甲', Dagath: '无脸骑士', Follie: '芙莉', Helminth: '蠕虫', Jade: '翡翠', Koumei: '神梦', Narin: '纳林', Nokko: '蘑菇甲', Oraxia: '蜘蛛甲', Orion: '猎户与天狼', Sirius: '天狼与猎户', Qorvex: '混凝土甲', Temple: '摇滚甲', Uriel: '乌列尔', Equinox: '阴阳双子', Atlas: '撼天刑者', Baruuk: '圣拳武僧', Caliban: '卡利班', Citrine: '晶核', Gara: '玻璃甲', Garuda: '血甲', Grendel: '暴食', Gyre: '电妹', Hildryn: '盾妈', Hydroid: '水男', Kullervo: '库勒沃', Lavos: '炼金术士', Nyx: '冥河夜神', Oberon: '龙王奥伯', Sevagoth: '幽冥暗影', Styanax: '斯巴达', Vauban: '工程师', Voruna: '狼甲', Xaku: '缝合甲', Yareli: '水妹' };
const rewardsZh = new Map([['Forma Blueprint', '福马蓝图'], ['2X Forma Blueprint', '福马蓝图 × 2'], ['1200X Kuva', '赤毒 × 1200'], ['Riven Sliver', '裂罅碎银'], ['Exilus Weapon Adapter Blueprint', '特殊功能槽连接器（武器）蓝图']]);
for (const x of db) {
    if (x.c === 'Warframes' && framesZh[x.n.split(' ')[0]])
        x.a = framesZh[x.n.split(' ')[0]];
    for (const [name, zh] of x.r || []) {
        const base = name.split(' Prime ')[0];
        const translated = framesZh[base] && zh?.startsWith(base + ' Prime ') ? framesZh[base] + zh.slice(base.length) : zh;
        if (translated && /[\u3400-\u9fff]/.test(translated))
            rewardsZh.set(name, translated);
    }
}
prepareNames(db);
function sourceZh(where) {
    const path = where.replace(/\/([^/()]+?)(?= \(|$)/g, (s, n) => nodesZh[n] ? '/' + nodesZh[n] + ' ' + n : s);
    return cn(path.replace(/\b(Lith|Meso|Neo|Axi|Requiem|Vanguard) ([\w-]+) Relic\b/g, (_, key, id) => eras[key] + ' ' + id + ' 遗物'));
}
function dropText(where, type) {
    return (type ? (itemZh(type)) + ' · ' : '') + sourceZh(where);
}
const textIndex = db.map(x => [x.c === 'Relics' ? [displayName(x).replace(/\s/g, ''), grade(x), x.n.replace(/\s/g, '')].join(' ') : '', x.n, displayName(x), x.h, x.a, x.s.区域, ...(x.r || []).flatMap(([n, h]) => [n, h, rewardsZh.get(n)]), ...x.l.flatMap(([w, , t]) => [w, t, dropText(w, t)])].join(' ').toLowerCase());
function pic(x) {
    if (x.c === 'Node')
        return `<div class="node-icon">${rings}<b>⌖</b><small>${esc(cn(String(x.s.任务类型 || x.s.区域 || '节点')))}</small></div>`;
    const local = x.c === 'Warframes' || ['SomaPrime.png', 'RifleDamageAmountMod.jpg', 'RelicAxiA.png'].includes(x.i || '');
    return x.i ? `<img loading="lazy" src="${local ? 'https://cdn.warframestat.us/img/' : 'https://cdn.warframestat.us/img/'}${encodeURIComponent(x.i)}" onerror="this.replaceWith('暂无图像')">` : '◇';
}
function title(x) { return esc(displayName(x) !== x.n ? x.n : cn(x.t || x.c)); }
let list = false;
function catalog() {
    const ids = db.map((_, i) => i).filter(i => page === 11 ? fav.includes(i) : page === 10 ? db[i].l.length || db[i].r : !groups[page] || groups[page].split(' ').includes(db[i].c));
    const filter = (x) => String(page === 5 ? x.s.区域 : page === 3 ? x.s.适用 || x.t : page === 4 ? era(x) : x.c);
    if (page === 4)
        ids.sort((a, b) => {
            const x = db[a], y = db[b];
            return eraOrder.indexOf(era(x)) - eraOrder.indexOf(era(y)) || displayName(x).localeCompare(displayName(y), 'zh', { numeric: true }) || gradeOrder.indexOf(grade(x)) - gradeOrder.indexOf(grade(y));
        });
    function select(id, name, arr) { return '<select id="' + id + '"><option value="">' + name + '</option>' + [...new Set(arr)].filter(Boolean).sort((a, b) => page === 4 ? eraOrder.indexOf(a) - eraOrder.indexOf(b) : a.localeCompare(b)).map(v => '<option value="' + esc(v) + '">' + esc(cn(v)) + '</option>').join('') + '</select>'; }
    get('body').innerHTML = `<div class="filters"><input type="search" id="q" placeholder="${page === 10 || page === 4 ? '输入部件、物品或节点' : '输入中文名或英文名'}">${select('category', page === 5 ? '所有星球' : page === 4 ? '全部纪元' : '全部类别', ids.map(i => filter(db[i])))}${page === 3 ? select('rare', '全部稀有度', ids.map(i => String(db[i].s.稀有度 || ''))) : ''}<select id="sort"><option>默认排序</option><option>英文名升序 ↑</option><option>英文名降序 ↓</option></select>${page === 4 ? select('grade', '全部精炼等级', gradeOrder) : '<label><input type="checkbox" id="prime"> Prime</label>'}<button id="layout">切换视图</button></div><p id="count"></p><div id="items"></div><div id="pager"></div>`;
    function show(offset = 0) {
        const q = input('q').value.toLowerCase().trim(), f = input('category').value, sort = input('sort').value;
        let matches = ids.filter(i => {
            const x = db[i];
            return (!f || filter(x) === f) && (page === 4 ? (!input('grade').value || input('grade').value === grade(x)) : !input('prime').checked || /prime/i.test(x.n)) && (!q || textIndex[i].includes(q) || (page === 3 && x.m?.at(-1)?.includes(q))) && (page !== 3 || !input('rare').value || x.s.稀有度 === input('rare').value);
        });
        if (sort.startsWith('英文名'))
            matches.sort((i, j) => db[i].n.localeCompare(db[j].n) * (sort.includes('升序') ? 1 : -1));
        else if (q)
            matches.sort((i, j) => Number(db[j].n.toLowerCase().includes(q) || db[j].h?.includes(q) || db[j].a?.includes(q) || false) - Number(db[i].n.toLowerCase().includes(q) || db[i].h?.includes(q) || db[i].a?.includes(q) || false));
        get('count').textContent = matches.length + ' 条记录　' + (matches.length ? '第 ' + (offset / 24 + 1) + ' / ' + Math.ceil(matches.length / 24) + ' 页' : '暂无匹配档案');
        get('items').className = list ? 'list' : 'grid';
        get('items').innerHTML = matches.slice(offset, offset + 24).map(i => {
            const x = db[i];
            return `<button onclick="detail(${i})"><div class="image">${pic(x)}</div><strong>${esc(displayName(x))}</strong><span>${x.c === 'Relics' ? grade(x) || '虚空遗物' : title(x) + ' · ' + esc(x.s.区域 || cn(x.c))} ${fav.includes(i) ? '★' : ''}</span></button>`;
        }).join('');
        get('pager').innerHTML = '<button id="prev" ' + (offset ? '' : 'disabled') + '>上一页</button> <button id="next" ' + (offset + 24 < matches.length ? '' : 'disabled') + '>下一页</button>';
        for (const key of ['prev', 'next'])
            get(key).onclick = () => { show(offset + (key === 'prev' ? -24 : 24)); scrollTo(0, 0); };
    }
    get('body').oninput = () => show();
    get('layout').onclick = () => { list = !list; get('items').className = list ? 'list' : 'grid'; };
    show();
    if (page === 12)
        input('q').focus();
}
function detail(id) {
    const x = db[id];
    const section = (name, html) => html ? '<h3>' + name + '</h3>' + html : '';
    const pair = (a, b) => '<div class="pair"><span>' + esc(a) + '</span><b>' + esc(b) + '</b></div>';
    modal.innerHTML = `<button class="close" onclick="modal.close()">×</button><small>${x.c === 'Relics' ? '虚空遗物 / ' + esc(x.n) : esc(cn(x.c)) + ' / ' + esc(cn(x.t || x.c))}</small><h2>${x.c === 'Relics' ? esc(relicLabel(x)) : esc(displayName(x)) + '　' + title(x)}</h2>
 <button id="save">${fav.includes(id) ? '★ 已收藏' : '☆ 收藏'}</button> ${[1, 2].some(j => groups[j].split(' ').includes(x.c)) ? `<a class="secondary" href="#build/${id}">开始配卡</a>` : ''}
 <div class="image">${pic(x)}</div>${x.d && !hasHan(x.d) && !words[x.d] ? '<details><summary>英文原文（暂无中文说明）</summary><p>' + esc(x.d) + '</p></details>' : '<p>' + esc(x.d ? words[x.d] || x.d : '') + '</p>'}
 ${Object.entries(x.s).map(([k, v]) => pair(k, typeof v === 'string' ? cn(v) : v)).join('')}
 ${section('被动技能', esc(x.p))}${section('技能', x.b?.map(([n, h, d]) => '<h4>' + esc(h) + '　' + esc(n) + '</h4>' + esc(d)).join(''))}
 ${section('升级效果', x.m?.map((m, i) => pair('等级 ' + i, m)).join(''))}
 ${section('遗物奖励', x.r?.map(([n, h, v]) => pair(rewardsZh.get(n) || itemZh(n), v + '%')).join(''))}
 ${section('制作需求', x.u?.map(([n, v]) => pair(itemZh(n), '× ' + v)).join(''))}
 ${section('获取途径 / 部件掉落', x.l.map(([n, v, t]) => pair(dropText(n, t), v == null ? '—' : v + '%')).join(''))}
 <p>WFCD · 1.1276.74　${x.w?.startsWith('https://') ? '<a target="_blank" rel="noopener" href="' + esc(x.w) + '">维基 ↗</a>' : ''}</p>`;
    if (x.c === 'Node') {
        const drops = db.flatMap(item => item.l.filter(([where]) => where?.toLowerCase().includes('/' + x.n.toLowerCase() + ' (')).map(([where, v, t]) => pair(dropText(where, item.c === 'Relics' ? relicLabel(item) : t || item.n), v + '%')));
        modal.insertAdjacentHTML('beforeend', section('节点掉落记录', drops.join('')));
    }
    get('save').onclick = () => { fav.includes(id) ? fav.splice(fav.indexOf(id), 1) : fav.push(id); localStorage.favorites = JSON.stringify(fav); get('save').textContent = fav.includes(id) ? '★ 已收藏' : '☆ 收藏'; if (page === 11)
        catalog(); };
    modal.showModal();
    modal.scrollTop = 0;
    scanDetail(x);
}
function builder() {
    const parts = location.hash.split('/').slice(1);
    const options = (check) => db.map((x, i) => check(x) ? '<option value="' + i + '">' + esc(displayName(x)) + ' · ' + title(x) + (x.m ? ' 等级 ' + (x.m.length - 1) : '') + '</option>' : '').join('');
    const equipment = options(x => [1, 2].some(k => groups[k].split(' ').includes(x.c)));
    const mods = options(x => x.c === 'Mods' && Number(x.s.基础消耗) >= 0 && !!x.m?.length);
    const start = Number(parts[0] || db.findIndex(x => x.n === 'Gauss'));
    get('body').innerHTML = `<p>普通槽容量估算 · 同极性减半向上取整，异极性增加 25% 四舍五入。可手动设置极性，兼容性、光环、架势及属性联动未模拟。</p>
 <div class="filters"><select id="gear">${equipment}</select>容量上限 <input type="number" min="0" max="100" id="cap" value="60"><strong id="total"></strong></div><div id="slots"></div><p><button id="store">保存到本机</button> <button id="load">读取配置</button> <button id="share">复制分享链接</button></p><input readonly id="url" placeholder="分享链接"></input>`;
    input('gear').value = String(start);
    if (!input('gear').value)
        input('gear').value = String(db.findIndex(x => x.n === 'Gauss'));
    input('cap').value = String(Number(parts[1]) || 60);
    const polarities = ['无', 'madurai', 'vazarin', 'naramon', 'zenurik', 'unairu', 'penjaga', 'umbra'];
    get('slots').insertAdjacentHTML('beforebegin', '<p><input type="search" id="modQuery" placeholder="按中英文名筛选槽位 MOD"></p>');
    const slots = Array.from({ length: 8 }, (_, i) => i);
    input('modQuery').oninput = () => {
        const q = input('modQuery').value.trim().toLowerCase();
        for (const i of slots) {
            const sel = get('m' + i);
            for (const opt of sel.options)
                opt.hidden = !!opt.value && !opt.selected && !opt.text.toLowerCase().includes(q);
        }
    };
    get('slots').innerHTML = slots.map(i => `<div draggable="true"><small>槽位 0${i + 1}</small><select id="m${i}"><option value="">选择 MOD</option>${mods}</select><select id="p${i}">${polarities.map(v => '<option value="' + v + '">' + cn(v) + '</option>').join('')}</select> <input type="number" min="0" id="v${i}" value="0"><p id="cost${i}"></p></div>`).join('');
    function reset() { slots.forEach(i => { input('p' + i).value = db[+input('gear').value].o?.[i] || '无'; }); }
    reset();
    let drag = 0;
    for (const i of slots) {
        const [m, p, v] = (parts[i + 2] || '').split(',');
        if (m)
            input('m' + i).value = m;
        if (p)
            input('p' + i).value = polarities[+p] || '无';
        input('v' + i).value = v || '0';
        const box = input('m' + i).parentElement;
        box.ondragstart = () => { drag = i; };
        box.ondragover = e => e.preventDefault();
        box.ondrop = e => { e.preventDefault(); for (const k of ['m', 'v']) {
            const a = input(k + i), b = input(k + drag);
            [a.value, b.value] = [b.value, a.value];
        } update(); };
    }
    function update() {
        let total = 0;
        const hash = ['#build', input('gear').value, input('cap').value];
        for (const i of slots) {
            const m = input('m' + i).value, p = input('p' + i).value, v = input('v' + i), x = db[+m];
            v.max = String(m ? x.m.length - 1 : 0);
            v.value = String(Math.max(0, Math.min(+v.max, Math.floor(+v.value))));
            const base = Number(x.s.基础消耗) + Number(v.value), pol = x.s.极性;
            const cost = !m ? 0 : !p || p === '无' ? base : p === pol ? Math.ceil(base / 2) : Math.round(base * 1.25);
            get('cost' + i).textContent = m ? cn(String(pol || '无')) + ' · ' + cost + ' 点　' + x.m[+v.value] : '空槽';
            total += cost;
            hash.push([m, polarities.indexOf(p), v.value].join(','));
        }
        get('total').textContent = total + ' / ' + input('cap').value + (total > +input('cap').value ? ' 超出容量' : '');
        input('url').value = location.href.split('#')[0] + hash.join('/');
    }
    input('gear').onchange = () => { reset(); update(); };
    get('body').oninput = update;
    get('store').onclick = () => { localStorage.build = input('url').value.split('#')[1]; get('store').textContent = '已保存'; };
    get('load').onclick = () => { if (localStorage.build) {
        location.hash = localStorage.build;
        builder();
    }
    else
        get('load').textContent = '暂无配置'; };
    get('share').onclick = async () => { input('url').select(); try {
        await navigator.clipboard.writeText(input('url').value);
        get('share').textContent = '已复制';
    }
    catch {
        get('share').textContent = '请手动复制';
    } };
    update();
}
function render() {
    modal.close();
    page = Math.max(0, paths.indexOf(location.hash.slice(1).split('/')[0]));
    document.querySelector('header').innerHTML = `<a href="#" class="brand"><svg viewBox="0 0 52 50" width="46" fill="none" stroke="currentColor" stroke-width="2"><path d="M26 2 39 20 26 45 13 20Z M2 10 26 34 50 10 41 30 26 45 11 30Z"/><path fill="currentColor" d="m26 14 4 7-4 6-4-6Z"/></svg><div>ORIGIN SYSTEM<small>天诺档案</small></div></a><nav>${[0, 1, 2, 3, 4, 5, 6].map(link).join('')}</nav><div class="actions"><a href="#search" aria-label="搜索">${icon('M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-2 6 6 6')} <kbd>/</kbd></a><a href="#saved" title="我的收藏">${bookmark}</a><details><summary aria-label="更多">${icon('M2 5h20M2 12h20M2 19h20')}</summary><aside>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 13].map(link).join('')}</aside></details></div>`;
    if (!page)
        home();
    else {
        main.innerHTML = '<section class="inner"><small>始源星系　 /　 ' + labels[page] + '</small><h2>' + labels[page] + '</h2><div id="body"></div></section>';
        if (page === 6)
            builder();
        else if (page === 13)
            get('body').innerHTML = `<p>非官方粉丝档案 · 静态快照 2026-12-25 · 未同步实时更新。中文名含玩家别称及非官方译名，星图音译仅供对照，部分字段缺失或含原始占位符。资料以游戏内为准。</p><p><a href="https://github.com/WFCD/warframe-items">WFCD / warframe-items 1.1276.74 ↗</a>　属性、翻译、掉落。图片来自 cdn.warframestat.us/img/，战甲场景来自 <a href="https://www.warframe.com/en/game/warframes/gauss">Warframe 官方战甲页 ↗</a>。版权归原权利人所有，图片由外部来源加载。</p><p><a href="https://www.warframe.com/en/updates">官方更新 ↗</a>　<a href="https://www.warframe.com/en/news/new-player-guide">新手指南 ↗</a>　<a href="https://www.warframe.com/droptables">官方掉落表 ↗</a></p>`;
        else if (page === 14)
            get('body').innerHTML = ['Tenno · 天诺｜在 Lotus 引导下驾驭战甲的战士。', 'Grineer · 克隆尼｜由双子女皇统治的克隆军团，常驻地球与土星。', 'Corpus · 科普斯｜崇尚利润的商业势力，广泛部署机器人与能量武器。', 'Infested · 感染者｜侵蚀有机体和机械的感染群体，在火卫二大量出现。', 'Orokin · 奥罗金｜古老帝国的遗迹与技术仍散布于始源星系。', 'Sentient · 灵煞｜适应性极强的机械生命，与远古之战密切相关。', 'Entrati · 英择谛｜生活在火卫二殁世幽都的奥罗金家族。'].map(s => '<h3>' + s.split('｜')[0] + '</h3><p>' + s.split('｜')[1] + '</p>').join('');
        else
            catalog();
    }
    scrollTo({ top: 0, behavior: 'instant' });
    mountTerminal();
}
window.onhashchange = render;
window.onkeydown = e => { if (e.key === '/' && !modal.open && !['INPUT', 'SELECT'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    location.hash = 'search';
} };
document.addEventListener('click', e => { if (e.target === modal)
    modal.close(); if (!e.target.closest('details'))
    document.querySelector('details').open = false; });
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const fine = matchMedia('(pointer:fine) and (min-width:941px)');
const root = document.documentElement;
document.body.insertAdjacentHTML('afterbegin', '<canvas id="space" aria-hidden="true"></canvas><div id="pointer"></div><div id="progress"></div><div id="wipe"></div>');
const space = get('space');
const ctx = space.getContext('2d');
const rings = `<svg aria-hidden="true" class="scope" viewBox="-305 -305 610 610" fill="none" stroke="currentColor">
 <circle r="266" stroke-opacity=".36"/><circle r="250" stroke-dasharray="1 7" stroke-width="5"/>
 <g class="orbit"><circle r="277" stroke-dasharray="130 12 20 33 4 40 60 135" stroke-width="2"/><circle r="289" stroke-dasharray="1 29" stroke-width="8"/></g>
 <g class="reverse" stroke="var(--g)"><circle r="261" stroke-width="4" stroke-dasharray="14 3 2 3 2 3 2 3 48 330"/><circle r="233" stroke-dasharray="54 312"/></g>
 ${[0, 90, 180, 270].map(r => `<path transform="rotate(${r})" d="M-7-292 0-282 7-292Z M0-274v38 M-15-245h30"/>`).join('')}</svg>`;
function equipHud(x) {
    const hero = main.querySelector('.hero');
    hero.classList.toggle('centered', slide !== 0);
    hero.insertAdjacentHTML('beforeend', `<div class="lattice"></div><div class="instrument" aria-hidden="true">${rings}<div class="sweep"></div><div class="reticle"></div></div>
 <div class="readout"><b>◆　目标锁定</b><br>WF — 0${slide + 1}　 //　${x.n.toUpperCase()}<br><span id="coords">X 0000　Y 0000</span></div>
 <div class="datum">始源星系　 /　 01　 ━━━━━　 军械库　 +</div>
 <div class="radar" aria-hidden="true"><b></b></div><div class="ruler"></div>`);
    hero.querySelector('article p').insertAdjacentHTML('afterend', `<div class="vitals">${['生命', '护盾', '护甲', '能量'].map((s, i) => `<div><small>${['HP', 'SHD', 'ARM', 'EN'][i]}　${s}</small><strong>${x.s[s]}</strong><div><b style="width:${Number(x.s[s]) / 5}%"></b></div></div>`).join('')}</div>`);
    const title = hero.querySelector('h1');
    const name = title.textContent;
    title.setAttribute('aria-label', name);
    title.innerHTML = [...name].map((c, k) => `<span aria-hidden="true" style="animation-delay:${k * 54}ms">${c}</span>`).join('');
    hero.querySelectorAll('.thumbs button').forEach((el, k) => el.setAttribute('aria-label', heroes[k][0]));
    hero.querySelector('.scene').append(space);
    scrollHud();
}
function scanDetail(x) {
    const image = modal.querySelector('.image');
    image.insertAdjacentHTML('beforeend', rings + '<div class="sweep"></div>');
    if (x.m?.length) {
        const levels = x.m;
        image.insertAdjacentHTML('afterend', '<div class="level"><label>MOD 等级 <output id="rank"></output><input type="range" id="slider" min="0" max="' + (levels.length - 1) + '" value="' + (levels.length - 1) + '"></label><p id="effect"></p></div>');
        const update = () => { const r = +input('slider').value; get('rank').textContent = String(r); get('effect').textContent = levels[r]; };
        input('slider').oninput = update;
        update();
    }
}
function chart() {
    const sel = get('category');
    const regions = ['水星', '金星', '地球', '月球', '火星', '火卫二', '谷神星', '木星', '土星', '天王星', '海王星', '冥王星'];
    const positions = [[10, 43], [18, 66], [26, 32], [33, 57], [40, 77], [47, 41], [54, 18], [61, 62], [70, 35], [78, 72], [86, 48], [94, 23]];
    const route = positions.map(([x, y]) => x + ',' + y).join(' ');
    get('body').insertAdjacentHTML('afterbegin', `<section class="chart"><small>星图索引　 /　 区域导航示意</small><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline fill="none" stroke="currentColor" stroke-width=".3" stroke-dasharray="1 1" points="${route}"/></svg>${regions.map((s, i) => `<button style="left:${positions[i][0]}%;top:${positions[i][1]}%;--hue:${[28, 46, 192, 218, 10, 8, 43, 30, 41, 184, 216, 39][i]};--size:${[16, 26, 34, 14, 27, 17, 18, 51, 44, 28, 31, 16][i]}px">${s}</button>`).join('')}</section>`);
    const buttons = document.querySelectorAll('.chart button');
    buttons.forEach(btn => btn.onclick = () => {
        sel.value = btn.textContent === sel.value ? '' : btn.textContent;
        sel.dispatchEvent(new Event('input', { bubbles: true }));
    });
    sel.addEventListener('input', () => buttons.forEach(b => b.classList.toggle('chosen', sel.value === b.textContent)));
}
function mountTerminal() {
    root.style.setProperty('--ice', ['#7ef5fa', '#81e6ef', '#ffb568', '#cdb1ff', '#ffdc92', '#79eaff', '#86f8cf'][page] || '#8dd6ff');
    document.body.dataset.mode = String(page);
    if (page)
        document.body.prepend(space);
    if (page === 5)
        chart();
    if (!reduced.matches)
        get('wipe').animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(100vh)' }], { duration: 520, easing: 'ease-out' });
    scrollHud();
    resizeSky();
}
function scrollHud() {
    const max = root.scrollHeight - innerHeight;
    get('progress').style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    if (!page && !reduced.matches)
        root.style.setProperty('--depth', String(Math.min(1, scrollY / innerHeight)));
}
addEventListener('scroll', scrollHud, { passive: true });
const sparks = Array.from({ length: 135 }, () => [Math.random(), Math.random(), Math.random()]);
let raf = 0, last = -100, px = 0, py = 0;
function resizeSky() {
    space.width = space.clientWidth;
    space.height = space.clientHeight;
    cancelAnimationFrame(raf);
    last = -100;
    paint(performance.now());
}
function paint(now) {
    if (document.hidden)
        return;
    const quiet = reduced.matches;
    if (!quiet)
        raf = requestAnimationFrame(paint);
    if (now - last < (fine.matches ? 32 : 65))
        return;
    last = now;
    const w = space.width, h = space.height, t = quiet ? 0 : now / 1000;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = getComputedStyle(root).getPropertyValue('--ice');
    for (const [x, y, z] of sparks.slice(0, fine.matches ? 135 : 43)) {
        const a = (x * w + t * (2 + z * 9) + px * z + 30) % w, b = (y * h + h - t * (3 + z * 7) % h + py * z + 30) % h;
        ctx.globalAlpha = .12 + .62 * z;
        ctx.fillRect(a, b, page === 2 ? z * 22 : z * 2 + .6, z * 1.7 + .5);
    }
    ctx.globalAlpha = .15;
    ctx.strokeStyle = ctx.fillStyle;
    if (page === 5 || page === 4) {
        for (let j = 1; j < 10; j++) {
            ctx.beginPath();
            ctx.ellipse(w * .63, h * .3, j * w * .09, j * h * .08, -.22 + t * .01, 0, Math.PI * 2);
            ctx.stroke();
        }
    }
    else if (page === 1 || page === 6) {
        for (let i = -16; i <= 16; i++) {
            ctx.beginPath();
            ctx.moveTo(w * .55 + i * 48, 0);
            ctx.lineTo(w * .45 + i * 150, h);
            ctx.stroke();
        }
        for (let i = 0; i < 18; i++) {
            const y = ((i + t * .35) % 18 / 18) ** 2 * h;
            ctx.fillRect(0, y, w, 1);
        }
    }
    else if (page !== 3) {
        for (let j = 0; j < 4; j++) {
            ctx.beginPath();
            for (let x = 0; x <= w; x += 12)
                ctx.lineTo(x, h * (.62 - j * .012) + Math.sin(x * .005 + t * .3 + j * .2) * 50 - x * .13);
            ctx.stroke();
        }
    }
}
addEventListener('resize', resizeSky);
document.addEventListener('visibilitychange', resizeSky);
reduced.onchange = () => { root.style.setProperty('--depth', '0'); resizeSky(); };
let target = null, trailTime = 0;
function clearTilt() {
    target?.style.removeProperty('transform');
    target = null;
}
document.addEventListener('pointermove', e => {
    if (!fine.matches || reduced.matches || e.pointerType === 'touch')
        return;
    const { clientX: x, clientY: y } = e;
    const el = e.target;
    const pointer = get('pointer');
    pointer.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    pointer.classList.toggle('hot', !!el.closest('button,a,summary'));
    pointer.hidden = modal.open;
    px = (x / innerWidth - .5) * 22;
    py = (y / innerHeight - .5) * 15;
    root.style.setProperty('--dx', px + 'px');
    root.style.setProperty('--dy', py + 'px');
    if (!page)
        get('coords').textContent = 'X ' + String(Math.round(x)).padStart(4, '0') + '　Y ' + String(Math.round(y)).padStart(4, '0');
    const card = el.closest('.portal,#items.grid button,.gold,dialog .image');
    if (target !== card)
        clearTilt();
    if (card) {
        target = card;
        const rect = card.getBoundingClientRect(), u = (x - rect.left) / rect.width, v = (y - rect.top) / rect.height;
        card.style.setProperty('--spot', u * 100 + '% ' + v * 100 + '%');
        card.style.transform = card.matches('.gold') ? 'translate(' + (u - .5) * 10 + 'px,' + (v - .5) * 8 + 'px)' : 'perspective(850px) rotateX(' + (0.5 - v) * 11 + 'deg) rotateY(' + (u - .5) * 14 + 'deg)';
    }
    if (!modal.open && performance.now() - trailTime > 46) {
        trailTime = performance.now();
        const dot = document.createElement('div');
        dot.className = 'echo';
        dot.style.left = x + 'px';
        dot.style.top = y + 'px';
        document.body.append(dot);
        dot.animate([{ opacity: .65 }, { opacity: 0, transform: 'scale(2.8)' }], 320).onfinish = () => dot.remove();
    }
});
document.documentElement.onpointerleave = () => { clearTilt(); get('pointer').hidden = true; };
render();
if (!location.hash && !reduced.matches && !sessionStorage.booted) {
    sessionStorage.booted = '1';
    const boot = document.createElement('button');
    boot.id = 'boot';
    boot.innerHTML = '<span>ORIGIN SYSTEM</span><b></b><small>跳过启动　[ ESC ]</small>';
    document.body.append(boot);
    const states = ['系统启动中', '天诺身份已确认', '检测到虚空能量', '军械库已就绪', '已连接始源星系'];
    let step = 0;
    boot.querySelector('b').textContent = states[step];
    const timer = setInterval(() => { if (++step >= states.length)
        finish();
    else
        boot.querySelector('b').textContent = states[step]; }, 300);
    function finish() { clearInterval(timer); boot.remove(); document.removeEventListener('keydown', finish); removeEventListener('hashchange', finish); if (!page)
        home(); }
    boot.onclick = finish;
    document.addEventListener('keydown', finish);
    addEventListener('hashchange', finish);
    boot.focus();
}
