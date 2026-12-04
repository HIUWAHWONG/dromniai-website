"""Generate product detail pages from one template.  python3 _build/products.py"""
import os, json, html
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V='20261204-10'
ORDER=['dr800','dr450','dr400','drf400','dr240','du1350','du450']
CARD={  # name, category, thumb, url  (for cross-sell)
 'dr800':('DR800','Heavy-lift UAV · 300 kg','/images/2026/g/dr800-1.webp','/dr800/'),
 'dr450':('DR450','Transport UAV · 220 kg','/images/2026/g/dr450-1.jpg','/dr450/'),
 'dr400':('DR 400','Multi-function UAV · 400 lb','/images/2026/g/dr400-1.webp','/dr400/'),
 'drf400':('DRF400','Firefighting UAV · 400 lb','/images/2026/g/drf400-1.webp','/drf400/'),
 'dr240':('DR240','Agricultural UAV · 100 kg','/images/2026/g/dr240-1.jpg','/dr240/'),
 'du1350':('DU1350','Autonomous UGV · 6×6','/images/2026/g/du1350-1.webp','/du1350/'),
 'du450':('DU450','Spraying UGV · 100 L','/images/2026/g/du450-1.webp','/du450/'),
}
e=html.escape
def stats(items): return '<div class="stats">'+''.join(f'<div class="stat"><strong>{a}</strong><span>{b}</span></div>' for a,b in items)+'</div>'
def table(title,rows): return f'<div class="table-wrap"><table class="spec-table"><thead><tr><th colspan="2">{title}</th></tr></thead><tbody>'+''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a,b in rows)+'</tbody></table></div>'
def mods(items): return '<div class="mods">'+''.join(f'<article class="mod"><img src="{img}" alt="{e(alt)}" loading="lazy"><div><h3>{h}</h3><p>{p}</p></div></article>' for img,alt,h,p in items)+'</div>'
def feats(items): return '<div class="pfeat">'+''.join(f'<article class="pf"><p class="eyebrow">{a}</p><h3>{b}</h3><ul>'+''.join(f'<li>{x}</li>' for x in c)+'</ul></article>' for a,b,c in items)+'</div>'
def section(eyebrow,h2,body,alt=False,intro=''):
    return f'''        <section class="section{' section-alt' if alt else ''}">
            <div class="container">
                <div class="section-heading">
                    <p class="eyebrow">{eyebrow}</p>
                    <h2>{h2}</h2>{f"<p>{intro}</p>" if intro else ""}
                </div>
                {body}
            </div>
        </section>
'''
ADV='''        <section class="section section-alt">
            <div class="container">
                <div class="section-heading">
                    <p class="eyebrow">Why Dromni</p>
                    <h2>More than a machine</h2>
                </div>
                <div class="adv">
                    <a class="adv-card" href="/technology/"><span class="adv-ic"><svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9.5 9.5h5v5h-5zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg></span><h3>OMAC autonomy on board</h3><p>Real-time control, mission replanning and AI models, with DDOP checking every flight rule before take-off.</p><span class="adv-more">Explore the technology →</span></a>
                    <a class="adv-card" href="/manufacturing/"><span class="adv-ic"><svg viewBox="0 0 24 24"><path d="M3 21V9l6 4V9l6 4V5h6v16zM3 21h18"/></svg></span><h3>Built and supported in the U.S.</h3><p>Assembly, testing, certification, spare parts and training from our Manufacturing Center in New Jersey.</p><span class="adv-more">About the Manufacturing Center →</span></a>
                    <a class="adv-card" href="/downloads/{pid}-spec-sheet.pdf" download><span class="adv-ic"><svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7zM14 3v5h5M12 11v6m0 0-3-3m3 3 3-3"/></svg></span><h3>{name} spec sheet</h3><p>Every key specification on one page, ready to share with your team.</p><span class="adv-more">Download PDF →</span></a>
                </div>
            </div>
        </section>
'''
def others(pid):
    i=ORDER.index(pid); pick=[ORDER[(i+k)%len(ORDER)] for k in (1,2,3)]
    cards=''.join(f'<a class="xp" href="{CARD[k][3]}"><img src="{CARD[k][2]}" alt="{CARD[k][0]}" loading="lazy"><div><b>{CARD[k][0]}</b><span>{CARD[k][1]}</span></div></a>' for k in pick)
    return f'''        <section class="section">
            <div class="container">
                <div class="section-heading xp-head">
                    <p class="eyebrow">More Platforms</p>
                    <h2>Explore the lineup</h2>
                    <a class="xp-all" href="/platforms/">All platforms →</a>
                </div>
                <div class="xps">{cards}</div>
            </div>
        </section>
'''
def page(p):
    pid=p['id']; name=p['name']
    ld={"@context":"https://schema.org","@type":"Product","name":name,"brand":{"@type":"Brand","name":"Dromni"},"category":p['eyebrow'],"description":p['desc'],"image":"https://dromniai.com"+p['hero'].split('?')[0],"url":f"https://dromniai.com/{pid}/","manufacturer":{"@type":"Organization","name":"Dromni Intelligence Technology"}}
    gal=''.join(f'<img src="{s}" alt="{e(a)}"{"" if k==0 else " loading=\"lazy\""}>' for k,(s,a) in enumerate(p['gallery']))
    body=''.join(section(*s) for s in p['sections'])
    title=f"{name} | Dromni"
    return f'''<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{title}</title>
    <meta name="description" content="{e(p['desc'])}">
    <link rel="canonical" href="https://dromniai.com/{pid}/">
    <meta property="og:type" content="product">
    <meta property="og:site_name" content="Dromni">
    <meta property="og:title" content="{title}">
    <meta property="og:description" content="{e(p['desc'])}">
    <meta property="og:url" content="https://dromniai.com/{pid}/">
    <meta property="og:image" content="https://dromniai.com/images/og/{pid}.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:locale" content="en_US">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="stylesheet" href="/site.css?v={V}">
    <script src="/site.js?v={V}" defer></script>
    <script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
</head>
<body data-page="platforms">
    <div data-site-header></div>

    <main id="main-content">
        <header class="page-hero page-hero-img prod-hero" style="--hero-img:url({p['hero']})">
            <div class="container">
                <p class="eyebrow">{p['eyebrow']}</p>
                <h1>{name}</h1>
                <p>{p['lead']}</p>
                <div class="cta-actions prod-cta">
                    <a class="button" href="/contact/?topic=quote&amp;platform={e(name)}">Request a Quote</a>
                    <a class="button button-ghost" href="/downloads/{pid}-spec-sheet.pdf" download>Spec sheet (PDF)</a>
                </div>
            </div>
        </header>

        <section class="section">
            <div class="container split">
                <div>
                    <p class="eyebrow">Product Overview</p>
                    <h2>{p['h2']}</h2>
                    <p>{p['intro']}</p>
                    <ul class="feature-list">{''.join(f"<li><strong>{a}</strong> {b}</li>" for a,b in p['bullets'])}</ul>
                </div>
                <div class="gal gal-tall" data-gal>{gal}</div>
            </div>
            <div class="container">{stats(p['stats'])}</div>
        </section>

{body}{ADV.replace('{pid}',pid).replace('{name}',name)}{others(pid)}
        <section class="section cta-band">
            <div class="container">
                <div class="section-heading centered">
                    <p class="eyebrow">Talk to Our Team</p>
                    <h2>{p['cta']}</h2>
                    <p>Share your payload, distance and site. Our engineers will recommend the right configuration and set up a demo.</p>
                </div>
                <div class="cta-actions">
                    <a class="button" href="/contact/?topic=quote&amp;platform={e(name)}">Request a Quote</a>
                    <a class="button button-ghost" href="tel:+19179335655">Call (917) 933-5655</a>
                </div>
            </div>
        </section>
    </main>

    <div class="prod-bar" data-prod-bar><div class="container"><b>{name}</b><span>{p['bar']}</span><a class="button button-ghost" href="/downloads/{pid}-spec-sheet.pdf" download>Spec sheet</a><a class="button" href="/contact/?topic=quote&amp;platform={e(name)}">Request a Quote</a></div></div>
    <div id="contact" data-site-footer></div>
</body>
</html>
'''
NOTE='<p class="note">Actual performance varies with payload, altitude, temperature and weather. Specifications are subject to change without notice.</p>'
P=[]
P.append(dict(id='dr800',name='DR800',hero='/images/2026/scene-dr800.webp',eyebrow='DR Series UAV · 300 kg-Class Heavy-Lift',
 lead='Our flagship heavy-lifter. Carries up to 300 kg and works on 3,000 m plateaus, for construction, mountain and power-grid jobs.',
 desc='Dromni DR800 heavy-lift UAV: 300 kg max payload, 1.5 t total thrust, 400 V platform with 14.4 kWh and 60 kW charging, operation on 3,000 m plateaus.',
 h2='Heavy lifting, <span class="grad">no road required</span>',
 intro='The DR800 brings Dromni’s 400 V high-voltage platform and flat-wire motors to the 300 kg class. Eight motors on a coaxial four-arm frame deliver up to 1.5 t of total thrust, with redundancy in propulsion, power and links so the aircraft keeps flying when something fails.',
 bullets=[('Construction and mountain sites.','Materials and equipment fly straight to the work face.'),('Power-grid work.','Tower parts and insulator strings lifted to mountain towers.'),('Forestry and remote logistics.','Heavy loads moved where trucks cannot go.')],
 gallery=[('/images/2026/g/dr800-1.webp','DR800 heavy-lift UAV'),('/images/2026/g/dr800-2.webp','DR800 in flight'),('/images/2026/g/dr800-3.webp','DR800 lifting a load'),('/images/2026/dr800-lift-links.jpg','DR800 lifting cargo over snowy mountains')],
 stats=[('300 kg','Max payload'),('1.5 t','Max total thrust'),('3,000 m','Plateau operation'),('400 V','High-voltage platform'),('14.4 kWh','Battery energy'),('7–8 min','Recharge at 60 kW')],
 bar='300 kg heavy-lift UAV',cta='Put the DR800 to work on your site',
 sections=[
  ('Core Hardware','What makes the DR800 <span class="grad">lift more, safely</span>',feats([
   ('Propulsion','Redundant by design',['14.5 kW rated power per motor','Lands safely at full load with one motor stopped','85" carbon three-blade props; lose one blade, two still fly','Upper and lower props tuned together to cut vibration']),
   ('Energy','Safe high-voltage power',['Insulation monitoring; will not power on if current leaks','Two batteries back each other up; lands on one at full load','Automotive-grade circuit breakers','12C continuous discharge for full-load climbs']),
   ('Airframe','Lighter and foldable',['T700 aerospace-grade carbon fiber replaces aluminum','Four-arm coaxial layout, carbon box-beam structure','Folds to 870 mm × 1.7 m; fits on a three-wheeler']),
   ('Links','Dual-redundant 2 × 4G + P2P',['Two carrier networks in parallel','Enhanced P2P video with no public network','Multi-path fusion picks the best link in milliseconds']),
   ('Avionics','More compute on board',['Four-camera vision fused with radar on board','RTK centimeter-level positioning','8-inch 1920 × 1200 remote controller screen','Dual-controller relay between work sites']),
   ('Perception & Lifting Safety','Three layers of perception',['Four-camera 3D surround view','Lidar, 360° mmWave, downward radar and stereo cameras','Real-time load weighing and active anti-sway','Remote and emergency hook release, plus parachute'])]),False),
  ('Technical Parameters','DR800 technical data','<div class="cards cards-2">'+table('Performance',[('Maximum payload','300 kg'),('Maximum total thrust','1.5 t (375 kg per axis)'),('Plateau operation','Up to 3,000 m'),('Motors','8 flat-wire motors, 14.5 kW rated each'),('Peak lift per motor','230 kg'),('Motor efficiency','94%'),('Propellers','85" carbon three-blade')])+table('Power & Systems',[('High-voltage platform','400 V'),('Battery','2 × 7.2 kWh (14.4 kWh), 96S'),('Charging','60 kW, 7–8 min recharge'),('Discharge rate','12C continuous'),('Communication','2 × 4G + P2P, multi-path fusion'),('Positioning','RTK, centimeter-level'),('Folded size','870 mm × 1.7 m')])+'</div>'+NOTE,True)]))
P.append(dict(id='dr450',name='DR450',hero='/images/2026/200-series-hero.webp',eyebrow='DR Series UAV · 200 kg-Class Transport',
 lead='The 200 kg-class workhorse. Choose All-Electric for maximum payload or Range-Extended for up to 45 minutes of full-load hover.',
 desc='Dromni DR450 transport UAV in All-Electric (220 kg payload) and Range-Extended (45 min full-load hover, 19 km one-way) versions, with 8 extra payload options.',
 h2='One airframe, <span class="grad">two ways to power it</span>',
 intro='<strong>All-Electric</strong> carries the most: up to 220 kg on short hauls. <strong>Range-Extended</strong> adds a hybrid gas-electric generator that charges the batteries in flight, so it hovers 45 minutes at full load and needs no charging station on site. Both share one airframe, spare parts and maintenance.',
 bullets=[('Mountain lifting.','Tower parts, sand, gravel and supplies fly over the terrain.'),('Island resupply.','Point-to-point flights across the water.'),('Power-line lifting.','Insulator strings delivered to the tower.')],
 gallery=[('/images/2026/g/dr450-1.jpg','DR450 heavy-lift drone'),('/images/2026/g/dr450-2.webp','DR450 in flight'),('/images/2026/g/dr450-3.webp','DR450 lifting a load'),('/images/2026/g/dr450-4.webp','DR450 at work'),('/images/2026/g/dr450-5.webp','DR450 transport mission')],
 stats=[('220 kg','Max payload, All-Electric'),('45 min','Full-load hover, Range-Extended'),('19 km','One-way at full load'),('35 km','Maximum range'),('12 kW','In-flight charging'),('8','Extra payload options')],
 bar='200 kg-class transport UAV',cta='Find the right DR450 for your route',
 sections=[
  ('Two Versions','All-Electric or Range-Extended','<div class="table-wrap"><table class="spec-table"><thead><tr><th>Specification</th><th>All-Electric</th><th>Range-Extended</th></tr></thead><tbody><tr><td>Max payload</td><td>220 kg</td><td>150 kg</td></tr><tr><td>Empty weight (incl. batteries / range extender)</td><td>185 kg</td><td>217 kg</td></tr><tr><td>One-way range, full load</td><td>5 km</td><td>19 km</td></tr><tr><td>Maximum range</td><td>—</td><td>35 km</td></tr><tr><td>Hover time, full load</td><td>9.6 min</td><td>45 min</td></tr><tr><td>Productive operating time per hour</td><td>30 min</td><td>50 min</td></tr><tr><td>Battery cycle life</td><td>250 h</td><td>500 h</td></tr><tr><td>Operating time over a 1,000 h lifecycle</td><td>500 h</td><td>830 h</td></tr></tbody></table></div>'+stats([('~4×','Operating radius, Range-Extended'),('4.7×','Hover time, Range-Extended'),('12 kW','In-flight charging at full payload'),('0','Ground chargers needed on site')]),False),
  ('Applications','Where customers use the DR450',mods([('/images/2026/200-mountain.webp','DR450 lifting cargo in the mountains','No roads required','Tower parts, sand, gravel and supplies fly straight over the terrain instead of relying on porters and mules. All-Electric handles short hauls within 2 km at full load; Range-Extended links several work sites in one sortie.'),('/images/2026/200-island.webp','DR450 flying cargo to an island','A direct air route','Point-to-point flights across the water, independent of piers and ferry schedules. Response in minutes makes it a second channel for both emergency and routine resupply.'),('/images/2026/200-powerline.webp','DR450 lifting insulators to a transmission tower','Delivered to the tower','Full insulator strings and bundled tower parts are lifted in one load and set down precisely at mountain tower sites. A 45-minute full-load hover covers several towers in a row with no on-site charging.')]),True),
  ('Payloads & Propulsion','Built on the DR heavy-lift core',feats([('Propulsion','Flat-wire power',['73" propellers','50 kg rated flat-wire motors','Shared propulsion and energy system across the DR series']),('Payloads','Eight extra payloads',['150 L spraying system','200 L spreading system','Lifting hook with real-time weighing']),('Operations','Ready for remote sites',['Range-Extended charges in flight','No charging station needed on site','One airframe, shared spare parts and maintenance'])]),False)]))
P.append(dict(id='dr400',name='DR 400',hero='/images/2026/g/dr400-1.webp',eyebrow='DR Series UAV · Multi-Function Heavy-Lift',
 lead='One heavy-lift platform for lifting, spraying, firefighting and rescue. Swap the mission system to match the job.',
 desc='Dromni DR 400 multi-function heavy-lift UAV: 400 lb payload, 150 L spray tank with 13 m spray width, 360° obstacle avoidance, terrain-following radar and LiDAR.',
 h2='One platform, <span class="grad">every heavy job</span>',
 intro='The DR 400 combines heavy lifting, surveying, firefighting, spraying, seeding and delivery on one airframe. Omnidirectional radar, terrain following and obstacle detection keep it safe in complex environments, while intelligent lifting makes heavy loads simple to handle.',
 bullets=[('Lifting and logistics.','Up to 400 lb with real-time weighing and anti-swing.'),('Agriculture.','150 L tank, four centrifugal nozzles, 13 m spray width.'),('Firefighting and rescue.','Transport, airdrop and rescue modules for emergencies.')],
 gallery=[('/images/2026/g/dr400-1.webp','DR 400 multi-function drone'),('/images/2026/g/dr400-2.jpg','DR 400 airframe'),('/images/2026/g/dr400-3.jpg','DR 400 lifting near power lines'),('/images/2026/g/dr400-4.webp','DR 400 spraying crops')],
 stats=[('400 lb','Max payload'),('150 L','Spray tank'),('13 m','Max spray width'),('40 L/min','Max spray flow'),('360°','Obstacle avoidance'),('2 km','Video transmission')],
 bar='Multi-function heavy-lift UAV',cta='Configure the DR 400 for your mission',
 sections=[
  ('Mission Configurations','Three jobs, <span class="grad">one aircraft</span>',mods([('/images/2026/g/dr400-3.jpg','DR 400 lifting configuration','Lifting','400 lb intelligent lifting with emergency load release, real-time weighing for simple settlement and intelligent anti-swing for stable lifting.'),('/images/2026/g/dr400-4.webp','DR 400 agricultural configuration','Agriculture','A 150 L spray tank with four rear centrifugal nozzles, up to 40 L/min flow and a 13 m spray width for large-scale operations.'),('/images/2026/g/drf400-1.webp','Firefighting and rescue configuration','Firefighting & Rescue','Carrier and tethered modules for building fires, flexible delivery of agents and supplies for forest fires, and sensing and lighting for disaster rescue.')]),False),
  ('Comprehensive Upgrades','Engineered for safe, continuous work',feats([('Power','Strong and stable',['210 lb max thrust per motor','70" carbon-fiber propellers']),('Energy','Sustained operation',['38 Ah high-capacity battery','Lattice battery with over 700% more heat-dissipation area','12 kW three-phase charger']),('Perception','Complete peace of mind',['360° omnidirectional obstacle-avoidance radar','Terrain-following radar and LiDAR','Effective detection range over 60 m']),('Links','No signal worries',['2 km video transmission','4G enhanced video transmission','Dual remote control for collaboration'])]),True),
  ('Technical Parameters','DR 400 technical data','<div class="cards cards-2">'+table('Airframe',[('Dimensions (folded)','1380 × 1230 × 1071 mm'),('Dimensions (unfolded)','3863 × 3964 × 1071 mm'),('Max lifting take-off weight','300 kg'),('Max spraying take-off weight','280 kg'),('Empty weight, lifting configuration','120 kg'),('Empty weight, spraying configuration','130 kg')])+table('Systems',[('Spray tank','150 L'),('Nozzles','4 centrifugal'),('Max spray width','13 m'),('FPV field of view','Horizontal 90°, vertical 170°'),('Remote controller display','8 inches'),('Remote controller battery life','≥7 h')])+'</div>'+NOTE,False)]))
P.append(dict(id='dr240',name='DR240',hero='/images/2026/g/dr240-1.jpg',eyebrow='DR Series UAV · High-Capacity Agriculture',
 lead='Built for the field. A 100 L spray tank and a 130 L spreading tank get more done on every takeoff.',
 desc='Dromni DR240 agricultural UAV: 100 kg max payload, 100 L spray tank and 130 L spreading tank, with heavy-lift propulsion and energy from the DR series.',
 h2='One takeoff, <span class="grad">double the work</span>',
 intro='The DR240 carries Dromni’s heavy-lift propulsion and energy system into agriculture. A 100 kg payload means fewer refills and battery swaps, so one crew covers more ground in a day of spraying, spreading or moving farm supplies.',
 bullets=[('Crop protection.','Large-tank spraying for row crops, rice and orchards.'),('Spreading.','Seed, fertilizer and granules from a 130 L tank.'),('Farm supplies.','Move inputs across the farm by air.')],
 gallery=[('/images/2026/g/dr240-1.jpg','DR240 agricultural drone'),('/images/2026/dr240.jpg','DR240 in flight')],
 stats=[('100 kg','Max payload'),('100 L','Spray tank'),('130 L','Spreading tank'),('DR','Heavy-lift propulsion')],
 bar='100 kg agricultural UAV',cta='Bring the DR240 to your farm',
 sections=[
  ('Applications','Made for high-capacity farming',mods([('/images/2026/scene-rice.webp','Drone spraying a rice field','Crop protection','A 100 L tank covers more hectares per sortie, cutting the time spent landing to refill.'),('/images/2026/scene-field.webp','Drone working over a field','Spreading','The 130 L spreading tank handles seed, fertilizer and granular inputs in fewer flights.'),('/images/2026/dr240.jpg','DR240 carrying farm supplies','Farm transport','The same airframe moves supplies across the farm when the season calls for it.')]),False),
  ('Technical Parameters','DR240 technical data','<div class="cards cards-2">'+table('Capacity',[('Maximum payload','100 kg'),('Spray tank','100 L'),('Spreading tank','130 L')])+table('Platform',[('Series','DR heavy-lift UAV'),('Propulsion and energy','Shared with the DR heavy-lift series'),('Full specifications','Available on request')])+'</div>'+NOTE,True)]))
P.append(dict(id='du1350',name='DU1350',hero='/images/2026/g/du1350-1.webp',eyebrow='DU Series UGV · Autonomous Ground Platform',
 lead='A 6×6 autonomous ground vehicle that navigates to the centimeter, even without GPS, for orchards, greenhouses and job sites.',
 desc='Dromni DU1350 autonomous ground vehicle: 6×6 all-wheel drive, centimeter-level localization without GNSS, AI stereo obstacle detection, 14 L/min spraying with 2,000 m³/h air flow.',
 h2='Autonomy that keeps working <span class="grad">when GPS drops</span>',
 intro='The DU1350 is a heavy-duty 6×6 platform for work on the ground. Centimeter-level localization runs without GNSS, so it navigates under orchard canopies and inside greenhouses, while AI stereo vision detects obstacles and redundant sensors and power keep it running.',
 bullets=[('Orchards and greenhouses.','Air-assisted spraying between rows.'),('Construction sites.','Autonomous material moves on rough ground.'),('Logistics.','Repeatable routes without a driver.')],
 gallery=[('/images/2026/g/du1350-1.webp','DU1350 autonomous ground vehicle'),('/images/2026/g/du1350-2.webp','DU1350 with spraying system')],
 stats=[('6×6','All-wheel drive'),('4 × 1,200 W','Drive motors'),('cm','Localization, no GNSS needed'),('14 L/min','Spray flow'),('2,000 m³/h','Air flow')],
 bar='6×6 autonomous ground vehicle',cta='See the DU1350 on your ground',
 sections=[
  ('Key Systems','Built for real ground work',feats([('Drive','6×6 all-wheel drive',['Four 1,200 W drive motors','Six wheels for traction on rough and soft ground']),('Navigation','Centimeter-level, without GNSS',['Localization that works under canopy and indoors','Repeatable routes for orchards, greenhouses and sites']),('Perception','AI stereo obstacle detection',['Stereo cameras with AI detection','Stops or reroutes around people and obstacles']),('Spraying','Air-assisted application',['14 L/min spray flow','2,000 m³/h air flow for canopy penetration']),('Reliability','Redundant by design',['Redundant IMU','Redundant GNSS','Redundant power'])]),False),
  ('Technical Parameters','DU1350 technical data','<div class="cards cards-2">'+table('Platform',[('Drive','6×6 all-wheel drive'),('Drive motors','4 × 1,200 W'),('Localization','Centimeter-level, works without GNSS'),('Obstacle detection','AI stereo vision')])+table('Work systems',[('Spray flow','14 L/min'),('Air flow','2,000 m³/h'),('Redundancy','IMU, GNSS and power'),('Full specifications','Available on request')])+'</div>'+NOTE,True)]))
for p in P:
    d=os.path.join(R,p['id']); os.makedirs(d,exist_ok=True)
    open(os.path.join(d,'index.html'),'w').write(page(p))
print('ok',[p['id'] for p in P])
