/*
 * Hyderabad Real Estate Chatbot for Asif — EXPANDED KB
 * Self-contained: injects HTML + CSS + JS into any page that includes this script.
 */
(function () {
  'use strict';

  // ============================================================
  // KNOWLEDGE BASE — Q&A pairs matched by keywords
  // ============================================================
  var KB = [

    // ============ PERSONAL / ABOUT YOU ============
    { k:['who am i','my profile','about me','my details','my family','profile'],
      a:'You: Asif, 30, married 2024, Infosys Hyderabad (Pocharam). Wife Samreen (29), daughter Safa (4 mo), father Sharfuddin (55, coolie), mother Rahima (50), brother Shafi (28, PwC IT).' },
    { k:['my age','how old','age'],
      a:'You are 30. Wife 29. Daughter 4 months. Brother 28. Parents 55 & 50.' },
    { k:['salary','income','ctc','in-hand','inhand','take home','pay','how much i earn'],
      a:'₹10 LPA + ₹1 LPA variable. In-hand ₹72,000/month. Variable ₹10–20K per quarter.' },
    { k:['brother salary','shafi salary','shafi income'],
      a:'Shafi works at PwC IT — assume ~₹8–12 LPA. Adds strong co-applicant power.' },
    { k:['wife working','samreen working','wife job'],
      a:'Samreen is not currently earning. If she works part-time (₹15–25K), it eases EMI significantly.' },
    { k:['father work','father job','sharfuddin'],
      a:'Father Sharfuddin (55) is a coolie — physical work. Health & retirement plan matters. Plan for his medical + no more manual labour after 60.' },
    { k:['savings','cash','down payment ready','how much saved'],
      a:'You have ~₹5 L cash. For a ₹60 L house you need ~₹18 L (down + registration). Gap = ₹13 L.' },
    { k:['my plots','madikonda','existing property','family property','warangal plots'],
      a:'Personal: 170 sq yd plot in Madikonda (~₹12 L). Family: 166 sq yd plot Madikonda (~₹28–30 L) + 96 sq yd house.' },
    { k:['sell plot','sell madikonda','use my plot'],
      a:'Selling your 170 sq yd Madikonda plot = ~₹12 L instant boost to down payment. Consider only if Hyderabad house is finalized.' },
    { k:['religion','muslim','my religion'],
      a:'You are Muslim from Telangana (Warangal roots). This drives community-fit priority in area selection.' },
    { k:['native','warangal','hometown'],
      a:'You are from Warangal (Madikonda). Family lives there. Warangal is 3 hr from Hyderabad via ORR + NH-163.' },

    // ============ RECOMMENDATION ============
    { k:['best area','top pick','recommendation','where should i buy','which area','final answer','final output','best option'],
      a:'🥇 Green City / New Green City / Waris Colony (Balapur belt) — 100 yd 3BHK at ₹55–60 L. 🥈 Bandlaguda Jagir main. 🥉 Parvatapur (only if co-applicant). See plan.html.' },
    { k:['what should i do','my next step','action plan','next steps'],
      a:'Save ₹40K/month for 8–12 months, target ₹15 L cash. Visit 3 areas. Hire lawyer. Get bank pre-approval. Then buy ₹55–60 L house.' },
    { k:['flat or house','flat vs house'],
      a:'For your family: independent house wins — parents comfort, no maintenance politics, future 1st floor for rental or Shafi.' },
    { k:['best for family','safe for kids','family friendly'],
      a:'Best family areas: Bandlaguda Jagir, Green City belt, Attapur, Malkajgiri, Nagole, Toli Chowki. Independent house preferred over flat.' },

    // ============ FINANCIAL — LOAN ============
    { k:['emi','monthly payment','monthly emi'],
      a:'₹65L @ 7.4% × 30yr = ₹45,000 EMI (62% of ₹72K = risky). ₹47L @ 7.4% × 30yr = ₹32,500 EMI (45% = safe).' },
    { k:['emi 50l','emi for 50 lakh','50 lakh emi'],
      a:'₹50L @ 7.4% × 30yr = ₹34,600 EMI (48% of in-hand — borderline safe).' },
    { k:['emi 40l','emi for 40 lakh','40 lakh emi'],
      a:'₹40L @ 7.4% × 30yr = ₹27,700 EMI (38% of in-hand — very safe).' },
    { k:['emi 60l','emi for 60 lakh','60 lakh emi'],
      a:'₹60L @ 7.4% × 30yr = ₹41,500 EMI (58% of in-hand — stretched).' },
    { k:['emi 65l','emi for 65 lakh','65 lakh emi'],
      a:'₹65L @ 7.4% × 30yr = ₹45,000 EMI (62% — risky, kills all savings).' },
    { k:['emi 70l','emi for 70 lakh','70 lakh emi'],
      a:'₹70L @ 7.4% × 30yr = ₹48,400 EMI (67% — DO NOT do it solo).' },
    { k:['loan rate','interest rate','bank rate','home loan rate'],
      a:'7.4% is aggressive; realistic 2026 rate is 8.4–8.6% for salaried Infosys. Confirm at branch. Best: SBI, HDFC, LIC HFL, BoB.' },
    { k:['best bank','which bank','loan bank'],
      a:'For Infosys corporate tie-up: SBI (lowest rate), HDFC (fast processing), LIC HFL (LRS plots ok), Bank of Baroda. Compare 3.' },
    { k:['loan eligibility','how much loan','max loan','loan amount'],
      a:'Rule of thumb: 60× monthly in-hand. You alone = ₹43 L. With brother Shafi as co-applicant = ~₹91 L.' },
    { k:['loan tenure','30 years','20 years','loan period'],
      a:'30 yr = lower EMI, huge interest (₹97L on ₹65L). 20 yr = higher EMI (₹52K on ₹65L) but ₹52L less interest. Take 30 yr + prepay.' },
    { k:['stamp duty','registration','hidden cost','extra cost'],
      a:'Telangana total = 7.5% of value (4% stamp + 0.5% reg + 1.5% transfer + fees). On ₹60L = ₹4.5 L cash needed.' },
    { k:['processing fee','loan processing'],
      a:'Loan processing fee = 0.25–0.50% of loan amount + GST. On ₹50L loan = ₹15–25 K. Negotiable — ask waiver.' },
    { k:['insurance','loan insurance','home insurance'],
      a:'Bank pushes term/property insurance premium bundled with loan. Not mandatory — buy separately cheaper (₹8–12K/yr).' },
    { k:['tax benefit','tax deduction','80c','section 24','income tax'],
      a:'Section 24(b): interest up to ₹2 L/year. Section 80C: principal up to ₹1.5 L/year. Joint applicants can each claim separately.' },
    { k:['pmay','subsidy','government scheme','housing scheme'],
      a:'PMAY subsidy up to ₹2.67 L available if annual income < ₹18 L and it is your first home. You qualify.' },
    { k:['budget','how much can i afford','safe price','affordable price'],
      a:'Safe: ₹50–55 L property (₹40 L loan, EMI ₹27K = 38%). Stretched: ₹60 L. Risky: ₹65–70 L.' },
    { k:['prepay','prepayment','reduce interest','part payment'],
      a:'Prepay ₹1 L/year from bonus → saves ₹35 L interest, loan closes in 20 years instead of 30. Prepay principal, not EMI.' },
    { k:['total interest','total cost','how much i pay'],
      a:'₹65L loan @ 7.4% × 30yr → total interest ₹97 L, total repayment ₹1.62 Cr (2.5× principal).' },
    { k:['balance transfer','loan transfer','switch loan'],
      a:'After 3–5 years, if a bank offers 0.5%+ lower rate, transfer. Saves lakhs. Check processing charges.' },
    { k:['emergency fund','buffer','safety cash'],
      a:'Keep 6 months EMI + expenses as emergency fund BEFORE buying. For you: ~₹3–4 L untouchable buffer.' },
    { k:['credit score','cibil','credit rating'],
      a:'Check CIBIL free at cibil.com (1x/year). Target 750+. If below 700, delay purchase 6 months and clean credit cards.' },

    // ============ RECOMMENDED AREAS DEEP ============
    { k:['green city','new green city','waris colony','balapur colony'],
      a:'🥇 Best value: 100 yd 3BHK at ₹55–60 L. Strong Muslim + Telangana. Verify HMDA/LRS + water backup + road width before token.' },
    { k:['balapur safe','balapur unsafe','balapur risk','is balapur safe'],
      a:'Old Balapur core = SKIP (safety + water). Newer colonies around (Green City, New Green City, Waris Colony) = safer Muslim family colonies with wider roads.' },
    { k:['lrs','layout regularization','approval','regularized'],
      a:'LRS = Layout Regularization Scheme. Some Balapur belt colonies were unauthorized then regularized. MUST verify LRS certificate + fee-paid receipt + 2 banks finance it.' },

    { k:['parvatapur','parvathapur','uppal house','pratap park'],
      a:'Parvatapur (Uppal): 100 yd 2BHK G+1 at ₹70 L. Close to Pocharam (10–15 min) BUT far from Nanakramguda (60+ min). EMI ₹47K = risky. Only with co-applicant.' },
    { k:['parvatapur vs balapur','parvatapur vs green city','which is better','compare'],
      a:'Balapur belt WINS: cheaper by ₹10–15L, 3BHK vs 2BHK, better community, safer EMI, closer to future Nanakramguda. Parvatapur only wins on current Pocharam commute.' },

    { k:['bandlaguda','bandlaguda jagir'],
      a:'Bandlaguda Jagir main = 🥈 backup. 100 yd 2–3BHK at ₹60–70 L. Strong Muslim + Telangana. Cleaner approvals than Green City. 25 min to Financial District via ORR.' },

    { k:['attapur','rajendranagar'],
      a:'Attapur/Rajendranagar: 2BHK flat ₹55–75 L. Mixed community with strong Muslim presence. PVNR direct to Financial District. Water reliable.' },
    { k:['toli chowki','tolichowki','mehdipatnam'],
      a:'Toli Chowki / Mehdipatnam: Very strong Muslim community, halal, masjids everywhere. 2BHK flat ₹55–80 L. Independent house rare in budget.' },
    { k:['malakpet','santoshnagar','chanchalguda','yakutpura'],
      a:'Malakpet / Santoshnagar: Muslim heartland. Cheapest independent house (₹40–60 L). Dense but community strong. Water reliable.' },
    { k:['malkajgiri','ecil','kushaiguda','sainikpuri'],
      a:'Malkajgiri: Telangana native + Muslim mix. Indep house 100 yd ₹50–75 L. Near Pocharam. Water good. Great for Telangana Muslim family.' },
    { k:['nagole','lb nagar','dilsukhnagar','kothapet'],
      a:'Nagole / LB Nagar: 2BHK flat ₹55–75 L. Metro Blue Line direct to Hitech. Mixed Telangana native. Water reliable.' },
    { k:['peerzadiguda','boduppal','uppal','habsiguda'],
      a:'Uppal / Boduppal / Peerzadiguda: Close to Pocharam (10–20 min). Peerzadiguda has Muslim community. Indep house ₹50–80 L.' },
    { k:['bachupally','nizampet','kukatpally','miyapur'],
      a:'Bachupally / Nizampet / Kukatpally / Miyapur: Andhra-dominant, weak community fit for Telangana Muslim family. SKIP as home; investment only.' },
    { k:['kondapur','gachibowli','madhapur','hitech city','hitec'],
      a:'Kondapur / Gachibowli / Madhapur: Premium IT corridor. 2BHK ₹85 L–1.5 Cr. Out of your budget. Rent here, buy elsewhere.' },
    { k:['tellapur','kokapet','narsingi','manikonda','financial district'],
      a:'Tellapur / Kokapet / Narsingi: Premium. ₹80L–1.6 Cr. Out of budget. Target as 3–5 year upgrade goal.' },
    { k:['adibatla','shamshabad','maheshwaram','pahadishareef'],
      a:'Adibatla / Shamshabad: Emerging IT + airport corridor. Rural feel, weak water, sparse community. Plot investment only, not live-in.' },
    { k:['kompally','suchitra','medchal','shamirpet'],
      a:'Kompally: Budget-friendly 2BHK ₹45–65 L. Water tight in summer (tanker ₹1000–2000). Community sparse. Far from IT.' },
    { k:['alwal','defence colony'],
      a:'Alwal / Sainikpuri: Defense colony area. Safe, mixed community. Indep house ₹55–85 L. Water good.' },
    { k:['old city','charminar','falaknuma','barkas','moghalpura'],
      a:'Old City / Barkas: Deep Muslim community. Indep house ₹30–70 L. Congested, older infra. Far from Hitech (60+ min).' },
    { k:['mailardevpally','mailar','pahadi shareef'],
      a:'Mailardevpally: Muslim community, indep house ₹40–65 L. Water moderate. Close to Rajendranagar. Emerging.' },
    { k:['shaheen nagar','chandrayangutta','kishanbagh'],
      a:'Shaheen Nagar / Chandrayangutta: Muslim area, indep house ₹35–55 L. Older infra, congested but affordable.' },
    { k:['serilingampally','chandanagar','lingampally'],
      a:'Serilingampally / Chandanagar: Mixed community. 2BHK flat ₹60–90 L. Near Kondapur but cheaper.' },
    { k:['ghatkesar','pocharam','narapally'],
      a:'Ghatkesar / Narapally: Near Pocharam. Emerging. Indep house/plot ₹35–70 L. Sparse community, weak water.' },
    { k:['patancheru','ameenpur','beeramguda'],
      a:'Patancheru / Ameenpur: Far west. Industrial belt. 2BHK ₹45–65 L. Skip for family.' },

    // ============ COMMUNITY ============
    { k:['muslim area','muslim community','masjid','halal','religion area','islamic'],
      a:'Best Muslim areas: Toli Chowki, Malakpet, Barkas, Old City, Bandlaguda Jagir, Green City belt, Attapur, Mailardevpally, Shaheen Nagar.' },
    { k:['telangana native','telugu','andhra','local community','culture'],
      a:'Telangana-native strong: Old City, Malakpet, Amberpet, Malkajgiri, ECIL, Nagole, LB Nagar, Uppal, Bandlaguda Jagir. Andhra-heavy: Bachupally, Nizampet, Kukatpally, Miyapur.' },
    { k:['school','islamic school','madrasa','best school'],
      a:'Islamic + English schools: Al-Ameen, Nasr, Little Flower, Owaisi, Deccan. Best clusters: Toli Chowki, Attapur, Bandlaguda Jagir, Malakpet.' },
    { k:['hospital','medical','clinic'],
      a:'Nearby hospitals: Owaisi (Old City), Care/Continental (Financial District), Yashoda (LB Nagar), KIMS. Bandlaguda/Attapur belt = Owaisi + Deccan medical zone.' },
    { k:['mosque','friday','jumma','namaz'],
      a:'Walk-to-masjid areas: any Muslim-majority area. Best density: Toli Chowki (masjid every 500m), Old City, Barkas, Malakpet, Bandlaguda Jagir.' },
    { k:['halal food','halal restaurant','biryani'],
      a:'Halal everywhere in Muslim areas. Toli Chowki, Old City, Barkas = best food streets. Paradise, Shadab, Shah Ghouse near many.' },

    // ============ WATER ============
    { k:['water','summer water','tanker','water supply'],
      a:'Reliable: Old City, Malakpet, Toli Chowki, Attapur, Nagole, Uppal. Moderate: Bandlaguda Jagir, Green City, Mailardevpally, Kompally. Poor: Adibatla, Medchal, Balapur old core.' },
    { k:['tanker cost','summer tanker','water tanker price'],
      a:'Summer tanker: ₹1000–1800 per 5000L tanker. Bad areas use 2–3/month = ₹4–5K/month extra summer cost.' },
    { k:['bore well','borewell','ground water'],
      a:'Borewell depth in Hyderabad now 500–800 ft. New borewell ₹1.5–3 L. Many areas dropped to dry in April–June.' },
    { k:['flooding','monsoon','waterlog','drainage'],
      a:'Flood-prone: LB Nagar, Uppal, parts of Kompally, low-lying Malkajgiri, Nagole. Visit during monsoon 8pm before buying.' },

    // ============ POPULATION / GROWTH ============
    { k:['population','density','crowded','how crowded'],
      a:'Densest: Old City (35K/km²), Malakpet (28K), Toli Chowki (25K). Fastest-growing: Bandlaguda Jagir, Peerzadiguda, Adibatla, Kokapet.' },
    { k:['future growth','10 years','2036','2031','appreciation','future'],
      a:'Highest 10-yr appreciation: Adibatla (2×), Kokapet, Tellapur, Bandlaguda Jagir. Stable: Malkajgiri, Alwal, Old City. Metro Phase-2 boosts LB Nagar–Airport + Raidurg–Kokapet.' },
    { k:['metro','metro extension','metro phase'],
      a:'Metro Phase-2 (approved 2024): LB Nagar–Airport, Nagole–Hayathnagar, Raidurg–Kokapet. Will boost prices along corridor by 20–40%.' },
    { k:['rrr','regional ring road','outer ring'],
      a:'RRR (Regional Ring Road) 340km around Hyderabad. Will boost Shamshabad, Adibatla, Medchal, Sangareddy plot prices.' },
    { k:['appreciation rate','price growth','how much appreciate'],
      a:'Hyderabad avg: 8–12% p.a. Emerging (Adibatla, Kokapet): 15–20%. Old areas (Old City, Malakpet): 5–7%. Bandlaguda: 10–14%.' },

    // ============ PLOT / HOUSE / FLAT ============
    { k:['plot vs house','plot vs flat','independent vs flat','apartment vs house'],
      a:'Independent house: privacy, no lift politics, future extension. Flat: security, amenities, easier resale. For you: independent house in Green City / Bandlaguda Jagir wins.' },
    { k:['first floor','1st floor','extension','add floor','second floor'],
      a:'Plan G+1 sanction upfront. Ground floor pillars strong for 2 floors above (15–20% extra cost, saves 40% later). Separate meters for rental.' },
    { k:['rental income','rent floor','rental yield'],
      a:'First-floor 2BHK rent in Balapur/Bandlaguda ≈ ₹10–14K/month. Recovers ₹12L construction in 8–10 years.' },
    { k:['construction cost','build cost','building cost','sqft cost'],
      a:'2026 Hyderabad: ₹1,800–2,400/sqft basic; ₹2,600–3,500/sqft good finish. 800 sqft 2BHK G+0 ≈ ₹18–28 L basic.' },
    { k:['plot cost','land cost','plot price','sq yard'],
      a:'100 sq yd plot: Bandlaguda Jagir ₹18–35L, Peerzadiguda ₹15–30L, Adibatla ₹8–20L, Ghatkesar ₹8–20L, Mailardevpally ₹10–25L.' },
    { k:['ready to move','under construction','rtm','uc'],
      a:'Ready-to-move: no GST, instant possession, negotiable 10–15%. Under-construction: 5% GST, wait 1–3 yr, cheaper 8–12%. For you: RTM safer.' },
    { k:['2bhk','3bhk','bhk','how many rooms'],
      a:'For 5 people (you+wife+daughter+parents): 3BHK independent house. Or 2BHK G+1 with 1BHK upstairs for parents.' },
    { k:['carpet area','built up','super built','sqft'],
      a:'Carpet (usable) < Built-up (walls) < Super built-up (common areas). Builders quote super = 30% padding. Ask carpet area.' },

    // ============ LEGAL / DOCUMENTS ============
    { k:['checklist','documents needed','papers','what papers'],
      a:'Must-haves: original sale deed + 30-yr EC + HMDA/GHMC sanction + LRS certificate + OC (flats) + RERA + property tax receipts + Dharani verification.' },
    { k:['lawyer','property lawyer','legal check','advocate'],
      a:'Hire a Hyderabad property lawyer ₹8–15K BEFORE any token. For Balapur belt: pick one experienced in Rajendranagar mandal.' },
    { k:['rera','rera check','rera number'],
      a:'Verify on rera.telangana.gov.in. Any under-construction project MUST have RERA registration. Cross-check builder track record.' },
    { k:['dharani','land record','patta','pattadar'],
      a:'Dharani portal (dharani.telangana.gov.in): verify survey number, owner name, extent must match sale deed exactly.' },
    { k:['ec','encumbrance certificate'],
      a:'EC = Encumbrance Certificate. Get from Sub-Registrar. Cover last 30 years. Shows any pending loan/dispute/mortgage.' },
    { k:['occupancy certificate','oc'],
      a:'OC issued by GHMC after construction complies with approved plan. NEVER buy a 3+ year lived flat without OC — it means violation.' },
    { k:['sale deed','registration deed'],
      a:'Sale deed = ownership proof. Register at Sub-Registrar. Draft it via YOUR lawyer, not seller\'s. Keep original safe.' },
    { k:['red flag','warning','avoid','scam','fraud'],
      a:'Walk away if: seller pushes fast token, cash-only demand, no OC on 3+ yr flat, dimension mismatch, only broker talks, LRS certificate photocopy only.' },
    { k:['go 111','ho 111','osmansagar','himayatsagar'],
      a:'GO 111 = restricted zone around Osmansagar/Himayatsagar lakes. NO construction allowed. Check if plot is in it — avoid.' },
    { k:['wakf','endowment','religious land'],
      a:'Wakf/endowment land = disputed, no clear title, banks won\'t finance. AVOID totally.' },
    { k:['ulc','urban land ceiling'],
      a:'ULC = Urban Land Ceiling. Old law, some plots still stuck in ULC dispute. Verify via lawyer.' },

    // ============ TIMING / DECISION ============
    { k:['when to buy','wait or buy','timing','best time'],
      a:'Wait 8–12 months. Save ₹40K/month. Get ₹15L cash. Then buy ₹55–60L house. Rushing now = ₹45K EMI (risky).' },
    { k:['buy now','urgent','immediate','right now'],
      a:'Not recommended. You have ₹5L, need ₹15L. Buying now forces max loan → EMI kills budget for 30 yrs.' },
    { k:['co-applicant','joint loan','shafi loan','add co-applicant'],
      a:'Add brother Shafi (PwC IT) as co-applicant → doubles eligibility, splits tax benefits. Ties his credit too — talk carefully.' },
    { k:['wife co-applicant','samreen loan'],
      a:'Wife as co-applicant works only if she has income. If not, adds paperwork without helping eligibility.' },
    { k:['negotiate','discount','bargain','reduce price'],
      a:'RTM negotiate 10–15%; UC 5–10%. Show cash-ready + loan pre-approval to gain leverage. Never accept first quote.' },
    { k:['visit property','site visit','how to visit'],
      a:'Visit 5 times: (1) Friday afternoon community (2) weekday 7pm traffic (3) weekend morning (4) monsoon evening drainage (5) night safety.' },
    { k:['broker','agent','rera broker'],
      a:'Use 2–3 RERA-registered brokers per area. Cross-check prices. Broker fee typically 1–2% (negotiable).' },

    // ============ SKIP / AVOID ============
    { k:['skip','avoid areas','not recommended','which to avoid'],
      a:'SKIP: Balapur old core (safety/water), Bachupally/Nizampet (community weak), Adibatla (rural), Kondapur/Kokapet/Tellapur (out of budget).' },
    { k:['worst area','danger area','unsafe'],
      a:'Avoid for family: Balapur old core, deep interior Old City lanes, Amberpet slum pockets, Chandrayangutta night hours.' },

    // ============ COMMUTE / OFFICE ============
    { k:['office','commute','pocharam','pocharam distance'],
      a:'Current Pocharam best: Peerzadiguda, Uppal, Boduppal (10–20 min). Green City: 45–60 min. Bandlaguda: 60–75 min.' },
    { k:['nanakramguda','financial district','future office'],
      a:'Nanakramguda / Financial District best: Attapur, Bandlaguda Jagir, Green City (20–35 min via ORR/PVNR). Uppal/Pocharam: 50–70 min.' },
    { k:['hitech','hitec city','madhapur'],
      a:'Hitech City best: Kondapur, Madhapur (premium), Serilingampally, Miyapur. From Bandlaguda: 30 min via ORR.' },
    { k:['ors','outer ring road','orr'],
      a:'ORR = Outer Ring Road, 158km loop. Any home near ORR gets 25% commute time saving. Both Green City & Bandlaguda are on ORR.' },
    { k:['metro station','near metro'],
      a:'On metro: LB Nagar, Nagole, Uppal, Habsiguda, Ameerpet, Miyapur, Kukatpally, Raidurg. Green City & Bandlaguda: no metro yet.' },
    { k:['airport distance','shamshabad airport'],
      a:'Airport (Shamshabad): Green City 25 min, Bandlaguda 25 min, Attapur 30 min, Uppal 45 min, Pocharam 60 min.' },

    // ============ FAMILY / LIFE ============
    { k:['parents','parents room','elderly'],
      a:'For parents: ground floor room, attached bathroom, natural light, close to kitchen. Independent house preferred over flat.' },
    { k:['daughter','safa','kids school'],
      a:'Safa is 4 mo. School decision 3 yrs away. Areas with good pre-schools: Toli Chowki, Attapur, Bandlaguda Jagir, Malkajgiri.' },
    { k:['second child','more kids','future kids'],
      a:'Plan 3BHK now. Second child in 2–3 years means you need dedicated kids room. G+1 extension covers it.' },
    { k:['aging parents','parents care'],
      a:'Father 55 (coolie), mother 50. In 10 years they need daily care. Ground floor + hospital proximity + Muslim community critical.' },
    { k:['work from home','wfh','office space'],
      a:'For WFH: 1 extra room OR G+1 with dedicated study. Bandwidth good in all urban areas (Airtel Xstream / ACT).' },

    // ============ INVESTMENT ============
    { k:['investment','plot investment','best investment'],
      a:'Best plot investment: Adibatla, Kokapet, Tellapur, RRR belt. 10-yr 2× possible. Live in Bandlaguda/Green City, invest in Adibatla plot.' },
    { k:['flipping','buy sell','resale'],
      a:'Not your play. You want home for 15+ years. Resale value best in Bandlaguda Jagir, Attapur, Malkajgiri.' },
    { k:['second home','holiday home','2nd house'],
      a:'Not for 10 yrs. First finish this loan + build G+1 + emergency fund. Then think.' },

    // ============ FINANCIAL PLANNING ============
    { k:['sip','mutual fund','invest savings'],
      a:'Down payment target: Liquid Fund / RD (safe, 6% return). Never invest down payment cash in equity — 12-month horizon.' },
    { k:['ppf','epf','provident fund'],
      a:'EPF (Infosys): keep. PPF ₹1.5L/yr = tax saving + 7.1% return. Do NOT withdraw EPF for down payment — retirement suffers.' },
    { k:['gold','gold loan','sona'],
      a:'Family gold value? Gold loan @ 8.5% cheaper than personal loan for last-mile down payment gap. Repay in 1 yr.' },
    { k:['personal loan','pl'],
      a:'Personal loan for down payment = bad idea. 14–18% rate. Kills your EMI safety. Delay purchase instead.' },

    // ============ SPECIFIC NUMBERS ============
    { k:['down payment','how much down'],
      a:'Bank finances 80% max. On ₹60L → down payment ₹12L + registration ₹4.5L + fees ₹1L = ₹17.5L cash needed.' },
    { k:['80%','ltv','loan to value'],
      a:'LTV = Loan-to-Value. Banks lend max 80% of property value for ₹30L–75L range. You put 20% + all costs.' },
    { k:['salary certificate','payslip'],
      a:'Need for loan: last 6 payslips + Form 16 + last 2 yrs ITR + 6 months bank statement + PAN/Aadhaar.' },

    // ============ QUICK MISC ============
    { k:['power','electricity','tsspdcl'],
      a:'TSSPDCL supply. Reliable in all urban areas. Rate: ₹2.5–8/unit (slab). Solar rooftop good for G+1 house.' },
    { k:['internet','broadband','wifi'],
      a:'ACT Fibernet + Airtel Xstream cover all urban Hyderabad. 200 Mbps ~ ₹800/month. No issue in Bandlaguda / Green City.' },
    { k:['safety','crime','police station'],
      a:'Safest: Alwal, Malkajgiri, Attapur, Bandlaguda Jagir main, Financial District belt. Extra caution: Old City interior, Balapur core.' },
    { k:['pollution','air quality'],
      a:'Cleaner: Bandlaguda Jagir, Kokapet, Adibatla, Alwal. Worst: Charminar, Kukatpally, Sanathnagar (industrial).' },

    // ============ HELP / META ============
    { k:['help','what can you do','commands','options','how to use'],
      a:'Ask me about: any area • EMI/loan/budget • Green City vs Parvatapur • water • community • checklist • timing. Tap a chip below.' },
    { k:['hi','hello','hey','salam','assalam','aoa'],
      a:'Hi Asif! Wa alaikum salam. Ask me anything — areas, loan, EMI, community, timing. Tap a chip below to start.' },
    { k:['thanks','thank you','shukriya','jazakallah'],
      a:'You\'re welcome! Take your time — this is a 20-year decision.' },
    { k:['bye','goodbye','khuda hafiz'],
      a:'Khuda hafiz. Come back anytime — the plan is here whenever you need it.' },
    { k:['who made this','who built','developer'],
      a:'This site + chatbot was built as personalized research for Asif — 13 pages + map + this bot.' },
    { k:['open pages','all pages','site pages'],
      a:'Pages: Home, Financial, West/North/East/South/Central areas, Community, Water, Population, Plots, Map, Plan. Use top nav.' }
  ];

  var SUGGESTIONS = [
    'Best area for me?',
    'EMI for 65L loan?',
    'Green City vs Parvatapur',
    'Water problem areas?',
    'Muslim community areas',
    'When to buy?',
    'Checklist',
    'Skip which areas?',
    'Down payment?',
    'PMAY subsidy?',
    'Metro plans',
    'Co-applicant?'
  ];

  var GREETING =
    '👋 <b>Salam Asif!</b> I know your profile + this whole site.<br/>' +
    'Ask about any area, EMI, loan, community, water, timing, checklist — anything.<br/>' +
    '<em>Try:</em> "Best area?", "EMI for 60L", "Toli Chowki", "Down payment", "Metro"';

  // ============================================================
  // Matching engine — simple keyword scoring
  // ============================================================
  function findAnswer(query) {
    var q = query.toLowerCase().trim();
    if (!q) return null;

    var bestScore = 0;
    var bestAnswer = null;

    KB.forEach(function (entry) {
      entry.k.forEach(function (keyword) {
        var kw = keyword.toLowerCase();
        if (q === kw) {
          if (100 > bestScore) { bestScore = 100; bestAnswer = entry.a; }
        } else if (q.indexOf(kw) !== -1) {
          var s = kw.length + 10;
          if (s > bestScore) { bestScore = s; bestAnswer = entry.a; }
        } else {
          var kwWords = kw.split(' ');
          var matches = 0;
          kwWords.forEach(function (w) {
            if (w.length >= 3 && q.indexOf(w) !== -1) matches++;
          });
          if (matches === kwWords.length && matches > 0) {
            var s2 = matches * 2;
            if (s2 > bestScore) { bestScore = s2; bestAnswer = entry.a; }
          }
        }
      });
    });

    if (bestAnswer) return bestAnswer;

    return 'I don\'t have a specific answer for that. Try keywords like: <b>best area</b>, <b>EMI</b>, <b>Green City</b>, ' +
           '<b>Parvatapur</b>, <b>water</b>, <b>community</b>, <b>checklist</b>, <b>timing</b>, <b>metro</b>, <b>PMAY</b>, ' +
           '<b>down payment</b>, or any Hyderabad area name.';
  }

  // ============================================================
  // Inject CSS
  // ============================================================
  var css =
    '#asif-bot-btn{position:fixed;bottom:22px;right:22px;width:60px;height:60px;border-radius:50%;' +
    'background:linear-gradient(135deg,#1e3a8a,#2563eb);color:#fff;border:none;box-shadow:0 6px 16px rgba(0,0,0,.25);' +
    'cursor:pointer;font-size:26px;z-index:99998;display:flex;align-items:center;justify-content:center;' +
    'transition:transform .2s}' +
    '#asif-bot-btn:hover{transform:scale(1.08)}' +
    '#asif-bot-btn .badge{position:absolute;top:-4px;right:-4px;background:#ef4444;color:#fff;font-size:10px;' +
    'width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:bold}' +
    '#asif-bot-box{position:fixed;bottom:92px;right:22px;width:380px;max-width:calc(100vw - 44px);' +
    'height:560px;max-height:calc(100vh - 120px);background:#fff;border-radius:14px;' +
    'box-shadow:0 12px 32px rgba(0,0,0,.28);z-index:99999;display:none;flex-direction:column;' +
    'overflow:hidden;font-family:"Segoe UI",Tahoma,sans-serif}' +
    '#asif-bot-box.open{display:flex}' +
    '#asif-bot-head{background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;padding:12px 16px;' +
    'display:flex;justify-content:space-between;align-items:center}' +
    '#asif-bot-head h4{margin:0;font-size:15px;font-weight:600}' +
    '#asif-bot-head span{font-size:11px;opacity:.8;display:block}' +
    '#asif-bot-close{background:none;border:none;color:#fff;font-size:22px;cursor:pointer;line-height:1}' +
    '#asif-bot-log{flex:1;overflow-y:auto;padding:14px;background:#f8fafc;font-size:13.5px;line-height:1.5}' +
    '.asif-msg{margin:6px 0;padding:8px 12px;border-radius:12px;max-width:88%;word-wrap:break-word}' +
    '.asif-msg.bot{background:#e0e7ff;color:#1e293b;border-bottom-left-radius:3px}' +
    '.asif-msg.user{background:#2563eb;color:#fff;margin-left:auto;border-bottom-right-radius:3px}' +
    '.asif-msg em{color:#475569}' +
    '.asif-msg b{color:#1e3a8a}' +
    '.asif-msg.user b{color:#fde68a}' +
    '#asif-bot-sugg{padding:8px 12px;background:#eef2ff;display:flex;flex-wrap:wrap;gap:6px;' +
    'border-top:1px solid #e2e8f0;max-height:110px;overflow-y:auto}' +
    '#asif-bot-sugg button{background:#fff;border:1px solid #cbd5e1;color:#1e3a8a;padding:5px 10px;' +
    'border-radius:14px;font-size:11.5px;cursor:pointer}' +
    '#asif-bot-sugg button:hover{background:#dbeafe}' +
    '#asif-bot-in{display:flex;padding:10px;background:#fff;border-top:1px solid #e2e8f0}' +
    '#asif-bot-in input{flex:1;padding:8px 12px;border:1px solid #cbd5e1;border-radius:18px;font-size:13.5px;' +
    'outline:none}' +
    '#asif-bot-in input:focus{border-color:#2563eb}' +
    '#asif-bot-in button{margin-left:6px;background:#2563eb;color:#fff;border:none;padding:0 16px;' +
    'border-radius:18px;cursor:pointer;font-size:13.5px}' +
    '#asif-bot-in button:hover{background:#1e40af}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // ============================================================
  // Inject HTML
  // ============================================================
  var btn = document.createElement('button');
  btn.id = 'asif-bot-btn';
  btn.title = 'Ask about your home plan';
  btn.innerHTML = '💬<span class="badge">?</span>';
  document.body.appendChild(btn);

  var box = document.createElement('div');
  box.id = 'asif-bot-box';
  box.innerHTML =
    '<div id="asif-bot-head">' +
      '<div><h4>🏠 Home Plan Assistant</h4><span>Trained on your profile + this site</span></div>' +
      '<button id="asif-bot-close" title="Close">×</button>' +
    '</div>' +
    '<div id="asif-bot-log"></div>' +
    '<div id="asif-bot-sugg"></div>' +
    '<div id="asif-bot-in">' +
      '<input type="text" id="asif-bot-input" placeholder="Ask about area, EMI, community..." autocomplete="off" />' +
      '<button id="asif-bot-send">Send</button>' +
    '</div>';
  document.body.appendChild(box);

  // ============================================================
  // Wire up UI
  // ============================================================
  var log     = document.getElementById('asif-bot-log');
  var input   = document.getElementById('asif-bot-input');
  var sendBtn = document.getElementById('asif-bot-send');
  var closeBt = document.getElementById('asif-bot-close');
  var suggBar = document.getElementById('asif-bot-sugg');

  function addMsg(text, who) {
    var div = document.createElement('div');
    div.className = 'asif-msg ' + who;
    div.innerHTML = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  function ask(query) {
    if (!query) return;
    addMsg(escapeHtml(query), 'user');
    input.value = '';
    setTimeout(function () {
      addMsg(findAnswer(query), 'bot');
    }, 200);
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
    });
  }

  function buildSuggestions() {
    suggBar.innerHTML = '';
    SUGGESTIONS.forEach(function (s) {
      var b = document.createElement('button');
      b.textContent = s;
      b.addEventListener('click', function () { ask(s); });
      suggBar.appendChild(b);
    });
  }

  btn.addEventListener('click', function () {
    box.classList.toggle('open');
    if (box.classList.contains('open') && log.children.length === 0) {
      addMsg(GREETING, 'bot');
      buildSuggestions();
    }
    if (box.classList.contains('open')) {
      setTimeout(function () { input.focus(); }, 100);
    }
  });

  closeBt.addEventListener('click', function () {
    box.classList.remove('open');
  });

  sendBtn.addEventListener('click', function () { ask(input.value); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); ask(input.value); }
  });

})();
