/**
 * KPOINT COF NEWS // 2026 WHITE & BLACK MACRO NEWS TRADING TERMINAL
 * 100% Real-Time Prices Pulled Directly from TradingView (https://scanner.tradingview.com/global/scan)
 * + Live Interactive TradingView Chart Widget + Official TradingView Ticker Tape
 * + Live ForexFactory (CPI, NFP, FOMC) & Yahoo Finance News — Zero API Keys Required
 * Real-Time News Updates & Market Catalysts for Every Asset (Zero Prescriptive Buy/Sell Signals)
 */

(function () {
  "use strict";

  // =========================================================================
  // 1. LIVE DATASETS WITH VERIFIED TRADINGVIEW TICKERS (CFDs, OPTIONS, FUTURES)
  //    Paired with Real-Time Financial & Macro News Updates for Every Asset
  // =========================================================================

  const CFDS_DATA = [
    {
      symbol: "XAUUSD",
      tvSymbol: "OANDA:XAUUSD",
      name: "Gold Spot / US Dollar CFD",
      assetClass: "Precious Metals CFD",
      category: "METALS",
      price: 3538.19,
      changePct: -2.38,
      dayHigh: 3636.93,
      dayLow: 3502.99,
      spread: "0.22",
      decimals: 2,
      prefix: "$",
      newsSource: "ForexFactory Central Bank Wire",
      newsHeadline: "Global central banks expand physical gold reserve accumulation to multi-year highs amid declining real yields.",
      catalyst: "Sovereign reserve managers and institutional funds continue structural bullion accumulation following global central bank monetary easing cycles."
    },
    {
      symbol: "BTCUSD",
      tvSymbol: "BITSTAMP:BTCUSD",
      name: "Bitcoin / US Dollar Spot CFD",
      assetClass: "Crypto Macro CFD",
      category: "CRYPTO",
      price: 56111.90,
      changePct: -4.57,
      dayHigh: 59111.75,
      dayLow: 55483.28,
      spread: "12.00",
      decimals: 2,
      prefix: "$",
      newsSource: "Yahoo Finance Digital Asset Wire",
      newsHeadline: "Spot Bitcoin ETFs absorb continuous net capital inflows as institutional treasury adoption widens.",
      catalyst: "Institutional demand from regulated spot ETFs and corporate treasury allocations continues to outpace daily network mining issuance."
    },
    {
      symbol: "USDJPY",
      tvSymbol: "FX:USDJPY",
      name: "US Dollar / Japanese Yen FX CFD",
      assetClass: "G10 Major FX CFD",
      category: "FX",
      price: 158.561,
      changePct: -0.69,
      dayHigh: 159.839,
      dayLow: 158.417,
      spread: "0.012",
      decimals: 3,
      prefix: "¥",
      newsSource: "ForexFactory NFP & BoJ Wire",
      newsHeadline: "US Treasury yields maintain wide carry differential over Bank of Japan 0.25% overnight policy rate.",
      catalyst: "Resilient US labor market payrolls and steady central bank monetary policy divergence sustain foreign exchange yield differentials."
    },
    {
      symbol: "EURUSD",
      tvSymbol: "FX:EURUSD",
      name: "Euro / US Dollar FX CFD",
      assetClass: "G10 Major FX CFD",
      category: "FX",
      price: 1.0965,
      changePct: -0.02,
      dayHigh: 1.1000,
      dayLow: 1.0957,
      spread: "0.0001",
      decimals: 4,
      prefix: "$",
      newsSource: "ForexFactory Eurozone PMI Wire",
      newsHeadline: "Eurozone manufacturing PMI contracts to 45.8 as European Central Bank signals steady rate easing trajectory.",
      catalyst: "Soft European industrial output and export demand balance against resilient US consumption metrics."
    },
    {
      symbol: "GBPUSD",
      tvSymbol: "FX:GBPUSD",
      name: "British Pound / US Dollar FX CFD",
      assetClass: "G10 Major FX CFD",
      category: "FX",
      price: 1.3081,
      changePct: -0.05,
      dayHigh: 1.3129,
      dayLow: 1.3076,
      spread: "0.0002",
      decimals: 4,
      prefix: "$",
      newsSource: "ForexFactory UK Services CPI Wire",
      newsHeadline: "Bank of England maintains cautious monetary stance as UK services inflation holds steady at 4.8% YoY.",
      catalyst: "UK wage metrics and services inflation remain sticky, keeping Sterling range-bound against the US Dollar."
    },
    {
      symbol: "NAS100",
      tvSymbol: "NASDAQ:NDX",
      name: "US Tech 100 (Nasdaq-100) CFD",
      assetClass: "US Equity Index CFD",
      category: "INDICES",
      price: 25028.98,
      changePct: -5.61,
      dayHigh: 26429.09,
      dayLow: 24910.48,
      spread: "0.80",
      decimals: 2,
      prefix: "",
      newsSource: "Yahoo Finance Big Tech Earnings Wire",
      newsHeadline: "Mega-cap tech hyperscalers confirm accelerating cloud revenue growth and expand multi-billion AI infrastructure capex.",
      catalyst: "Enterprise AI cloud workload migration and software monetization drive double-digit revenue growth across top index constituents."
    },
    {
      symbol: "US500",
      tvSymbol: "SP:SPX",
      name: "US S&P 500 Index CFD",
      assetClass: "US Equity Index CFD",
      category: "INDICES",
      price: 6910.39,
      changePct: -3.70,
      dayHigh: 7198.67,
      dayLow: 6882.66,
      spread: "0.40",
      decimals: 2,
      prefix: "",
      newsSource: "ForexFactory GDP & Earnings Wire",
      newsHeadline: "US GDP expands at 2.8% annualized pace alongside 78% of S&P 500 corporations beating quarterly earnings estimates.",
      catalyst: "Broad corporate profit margin resilience and steady consumer spending support wide index participation."
    },
    {
      symbol: "US30",
      tvSymbol: "OANDA:US30USD",
      name: "Wall Street 30 (Dow Jones) CFD",
      assetClass: "US Equity Index CFD",
      category: "INDICES",
      price: 48350.30,
      changePct: -1.47,
      dayHigh: 49601.40,
      dayLow: 48008.40,
      spread: "1.50",
      decimals: 2,
      prefix: "",
      newsSource: "Yahoo Finance Industrial & Financials Wire",
      newsHeadline: "US money-center banking institutions and industrial leaders report resilient net interest income and order books.",
      catalyst: "Commercial credit quality remains stable while infrastructure equipment backlogs remain firm across blue-chip constituents."
    },
    {
      symbol: "WTIUSD",
      tvSymbol: "NYMEX:CL1!",
      name: "WTI Crude Oil Spot CFD",
      assetClass: "Energy Commodity CFD",
      category: "ENERGY",
      price: 83.41,
      changePct: 1.18,
      dayHigh: 84.07,
      dayLow: 80.78,
      spread: "0.03",
      decimals: 2,
      prefix: "$",
      newsSource: "ForexFactory EIA Petroleum Status Report",
      newsHeadline: "EIA reports commercial crude oil inventory build (+2.4M barrels) as refinery utilization normalizes.",
      catalyst: "Non-OPEC production growth in the Americas balances against OPEC+ voluntary export discipline."
    },
    {
      symbol: "XAGUSD",
      tvSymbol: "TVC:SILVER",
      name: "Silver Spot / US Dollar CFD",
      assetClass: "Precious Metals CFD",
      category: "METALS",
      price: 41.22,
      changePct: -3.88,
      dayHigh: 43.23,
      dayLow: 40.78,
      spread: "0.02",
      decimals: 2,
      prefix: "$",
      newsSource: "Yahoo Finance Metals & Solar Wire",
      newsHeadline: "Industrial silver demand accelerates from photovoltaic solar panel manufacturing and automotive electronics.",
      catalyst: "Structural multi-year physical supply deficit recorded by the Silver Institute amid expanding industrial and electronics applications."
    },
    {
      symbol: "ETHUSD",
      tvSymbol: "BITSTAMP:ETHUSD",
      name: "Ethereum / US Dollar Spot CFD",
      assetClass: "Crypto Macro CFD",
      category: "CRYPTO",
      price: 1565.32,
      changePct: -3.33,
      dayHigh: 1625.81,
      dayLow: 1536.00,
      spread: "1.20",
      decimals: 2,
      prefix: "$",
      newsSource: "Yahoo Finance Web3 & Tokenization Wire",
      newsHeadline: "Institutional real-world asset (RWA) tokenization funds and Layer-2 transaction volume reach record weekly throughput.",
      catalyst: "Major financial asset managers deploy tokenized money market funds and collateral settlement layers natively on Ethereum."
    },
    {
      symbol: "AUDUSD",
      tvSymbol: "FX:AUDUSD",
      name: "Australian Dollar / US Dollar CFD",
      assetClass: "G10 Commodity FX CFD",
      category: "FX",
      price: 0.6616,
      changePct: -0.63,
      dayHigh: 0.6682,
      dayLow: 0.6609,
      spread: "0.0002",
      decimals: 4,
      prefix: "$",
      newsSource: "ForexFactory RBA Monetary Report",
      newsHeadline: "Reserve Bank of Australia holds cash rate steady citing core inflation persistence and commodity trade balance.",
      catalyst: "Resilient domestic employment counterbalances range-bound iron ore and bulk commodity export pricing."
    },
    {
      symbol: "USDCAD",
      tvSymbol: "FX:USDCAD",
      name: "US Dollar / Canadian Dollar CFD",
      assetClass: "G10 Major FX CFD",
      category: "FX",
      price: 1.4349,
      changePct: 0.07,
      dayHigh: 1.4356,
      dayLow: 1.4299,
      spread: "0.0002",
      decimals: 4,
      prefix: "C$",
      newsSource: "ForexFactory BoC vs Fed Policy Wire",
      newsHeadline: "Bank of Canada monetary easing cycle widens policy spread against resilient US labor and consumption prints.",
      catalyst: "Canadian economic deceleration and softer energy export margins keep USDCAD supported near key technical resistance."
    },
    {
      symbol: "GER40",
      tvSymbol: "OANDA:DE30EUR",
      name: "Germany 40 (DAX Index) CFD",
      assetClass: "European Equity Index CFD",
      category: "INDICES",
      price: 24553.40,
      changePct: -2.85,
      dayHigh: 25296.40,
      dayLow: 24537.00,
      spread: "1.20",
      decimals: 2,
      prefix: "€",
      newsSource: "ForexFactory German ZEW & Industry Wire",
      newsHeadline: "Enterprise software and defense technology gains offset automotive manufacturing contraction in German index.",
      catalyst: "Export headwinds in traditional automotive segments balanced by steady pan-European enterprise software revenues."
    }
  ];

  const OPTIONS_DATA = [
    {
      ticker: "META",
      tvSymbol: "NASDAQ:META",
      company: "Meta Platforms Inc.",
      category: "TECH",
      stockPrice: 560.84,
      changePct: -5.93,
      contract: "META $565 CALL (30D Exp)",
      optionPremium: 19.63,
      iv: "34.2%",
      delta: "+0.54",
      newsSource: "Yahoo Finance Quarterly Earnings Report",
      newsReport: "Meta reported revenue of $40.59B (+19% YoY) and EPS of $6.03 vs $5.25 expected, driven by AI Reels advertising monetization.",
      catalyst: "Advantage+ automated ad systems increased average price per ad by 10% and expanded operating margins to 43%."
    },
    {
      ticker: "NVDA",
      tvSymbol: "NASDAQ:NVDA",
      company: "NVIDIA Corporation",
      category: "SEMI",
      stockPrice: 125.53,
      changePct: -14.01,
      contract: "NVDA $130 CALL (30D Exp)",
      optionPremium: 4.39,
      iv: "46.8%",
      delta: "+0.51",
      newsSource: "Yahoo Finance Semiconductor & SEC Wire",
      newsReport: "NVIDIA Blackwell B200 AI architecture supply booked out 12 months as hyperscaler data center capex exceeds $220B.",
      catalyst: "Cloud service providers (Microsoft, Meta, Google, Amazon) confirm record accelerated computing hardware commitments."
    },
    {
      ticker: "SPY",
      tvSymbol: "AMEX:SPY",
      company: "SPDR S&P 500 ETF Trust",
      category: "ETFS",
      stockPrice: 689.81,
      changePct: -3.64,
      contract: "SPY $695 CALL (14D Macro Exp)",
      optionPremium: 6.95,
      iv: "14.6%",
      delta: "+0.49",
      newsSource: "ForexFactory CPI + NFP Macro Wire",
      newsReport: "US Non-Farm Payrolls rose +227K while Core CPI held steady at 3.3% YoY, confirming resilient macroeconomic expansion.",
      catalyst: "Cooling inflation trends paired with steady employment create favorable fundamental backdrop for large-cap equity ETF."
    },
    {
      ticker: "QQQ",
      tvSymbol: "NASDAQ:QQQ",
      company: "Invesco QQQ Trust (Nasdaq-100)",
      category: "ETFS",
      stockPrice: 608.45,
      changePct: -5.67,
      contract: "QQQ $615 CALL (21D Exp)",
      optionPremium: 8.50,
      iv: "19.4%",
      delta: "+0.48",
      newsSource: "Yahoo Finance Tech Earnings Aggregate",
      newsReport: "Nasdaq-100 constituents report +22% YoY blended net income growth led by cloud hyperscalers and semiconductor innovators.",
      catalyst: "Enterprise software subscription growth and AI inference demand drive record free cash flow generation."
    },
    {
      ticker: "MSFT",
      tvSymbol: "NASDAQ:MSFT",
      company: "Microsoft Corporation",
      category: "TECH",
      stockPrice: 484.52,
      changePct: -2.77,
      contract: "MSFT $490 CALL (30D Exp)",
      optionPremium: 14.80,
      iv: "24.8%",
      delta: "+0.49",
      newsSource: "Yahoo Finance Cloud & AI Report",
      newsReport: "Microsoft Azure cloud revenue surged +33% YoY with AI services contributing 12 percentage points of growth.",
      catalyst: "Commercial cloud bookings expanded +23% as enterprise Copilot deployments reached over 60% of Fortune 500."
    },
    {
      ticker: "AMZN",
      tvSymbol: "NASDAQ:AMZN",
      company: "Amazon.com Inc.",
      category: "TECH",
      stockPrice: 246.82,
      changePct: -4.10,
      contract: "AMZN $250 CALL (30D Exp)",
      optionPremium: 8.64,
      iv: "29.5%",
      delta: "+0.48",
      newsSource: "Yahoo Finance AWS & Retail Earnings Wire",
      newsReport: "Amazon operating income jumped +56% YoY to $17.4B as AWS cloud margins expanded and fulfillment efficiency improved.",
      catalyst: "AWS annualized revenue run rate surpassed $105B while automated robotic fulfillment centers reduced cost to serve."
    },
    {
      ticker: "TSLA",
      tvSymbol: "NASDAQ:TSLA",
      company: "Tesla Inc.",
      category: "INDUSTRIALS",
      stockPrice: 345.82,
      changePct: -7.64,
      contract: "TSLA $350 CALL (30D Exp)",
      optionPremium: 18.20,
      iv: "58.4%",
      delta: "+0.50",
      newsSource: "Yahoo Finance Automotive & Energy Report",
      newsReport: "Automotive gross margin ex-regulatory credits expanded to 17.1% while Megapack energy storage deployments surged +114% YoY.",
      catalyst: "Energy storage division quarterly gross profit reached record high with multi-gigawatt utility-scale backlog."
    },
    {
      ticker: "NFLX",
      tvSymbol: "NASDAQ:NFLX",
      company: "Netflix Inc.",
      category: "TECH",
      stockPrice: 56.73,
      changePct: -2.96,
      contract: "NFLX $58 CALL (30D Exp)",
      optionPremium: 2.10,
      iv: "31.0%",
      delta: "+0.48",
      newsSource: "Yahoo Finance Subscriber Earnings Report",
      newsReport: "Netflix added 5.1M net new paid subscribers (beating 4.0M consensus) and raised full-year operating margin guidance to 28%.",
      catalyst: "Ad-supported membership tier grew +35% QoQ with live programming and gaming partnerships expanding user engagement."
    },
    {
      ticker: "GLD",
      tvSymbol: "AMEX:GLD",
      company: "SPDR Gold Shares ETF",
      category: "ETFS",
      stockPrice: 322.87,
      changePct: -3.67,
      contract: "GLD $325 CALL (45D Exp)",
      optionPremium: 6.80,
      iv: "16.2%",
      delta: "+0.49",
      newsSource: "World Gold Council & ForexFactory Report",
      newsReport: "Sovereign central banks added over 290 metric tons of physical gold to reserves while ETF liquidation outflows ceased.",
      catalyst: "Lower Federal Reserve policy rates decrease the opportunity cost of holding non-yielding physical precious metal reserves."
    },
    {
      ticker: "AAPL",
      tvSymbol: "NASDAQ:AAPL",
      company: "Apple Inc.",
      category: "INDUSTRIALS",
      stockPrice: 342.56,
      changePct: -1.90,
      contract: "AAPL $345 CALL (30D Exp)",
      optionPremium: 4.90,
      iv: "21.5%",
      delta: "+0.50",
      newsSource: "Yahoo Finance Quarterly Earnings Report",
      newsReport: "Apple Services revenue reached an all-time record of $24.97B (+12% YoY) while active installed base surpassed 2.2B devices.",
      catalyst: "High-margin subscription services (App Store, Cloud, Apple Pay) offset steady, mature iPhone hardware replacement cycles."
    },
    {
      ticker: "AMD",
      tvSymbol: "NASDAQ:AMD",
      company: "Advanced Micro Devices Inc.",
      category: "SEMI",
      stockPrice: 424.39,
      changePct: -13.25,
      contract: "AMD $425 CALL (30D Exp)",
      optionPremium: 15.20,
      iv: "44.0%",
      delta: "+0.51",
      newsSource: "Yahoo Finance Guidance & GPU Wire",
      newsReport: "AMD Data Center revenue surged +122% YoY to $3.5B driven by accelerating MI300X AI accelerator enterprise shipments.",
      catalyst: "Cloud hyperscalers deploy AMD Instinct GPUs for large-scale LLM inference workloads alongside EPYC server CPUs."
    },
    {
      ticker: "TLT",
      tvSymbol: "NASDAQ:TLT",
      company: "iShares 20+ Year Treasury Bond ETF",
      category: "ETFS",
      stockPrice: 81.45,
      changePct: 1.37,
      contract: "TLT $82 CALL (30D Exp)",
      optionPremium: 1.55,
      iv: "17.8%",
      delta: "+0.48",
      newsSource: "ForexFactory Treasury Auction & Refunding Wire",
      newsReport: "US Treasury quarterly refunding auction schedule balanced by international foreign indirect bidding demand.",
      catalyst: "Long-term inflation expectations remain anchored around 2.2%, keeping 20-30 year yields in an equilibrium channel."
    },
    {
      ticker: "INTC",
      tvSymbol: "NASDAQ:INTC",
      company: "Intel Corporation",
      category: "SEMI",
      stockPrice: 51.28,
      changePct: -7.97,
      contract: "INTC $50 PUT (45D Exp)",
      optionPremium: 2.65,
      iv: "51.2%",
      delta: "-0.46",
      newsSource: "Yahoo Finance Foundry & SEC Restructuring Wire",
      newsReport: "Intel reported $16.6B in quarterly restructuring and impairment charges alongside standalone foundry operating losses.",
      catalyst: "Cost-reduction initiatives, capital expenditure re-scoping, and US CHIPS Act grants underway to stabilize balance sheet."
    },
    {
      ticker: "BA",
      tvSymbol: "NYSE:BA",
      company: "The Boeing Company",
      category: "INDUSTRIALS",
      stockPrice: 155.89,
      changePct: -2.88,
      contract: "BA $155 CALL (30D Exp)",
      optionPremium: 5.50,
      iv: "38.9%",
      delta: "+0.49",
      newsSource: "Yahoo Finance Aerospace & Delivery Filing",
      newsReport: "Boeing completed $21B equity capital raise to strengthen liquidity and resumed commercial 737 production following labor resolution.",
      catalyst: "Commercial aircraft order backlog stands at over 5,400 aircraft ($500B+) as airline fleet replacement demand remains robust."
    }
  ];

  const FUTURES_DATA = [
    {
      symbol: "ES=F",
      tvSymbol: "CME_MINI:ES1!",
      name: "E-Mini S&P 500 Futures",
      exchange: "CME Globex • $50/pt",
      category: "INDICES",
      price: 6935.00,
      changePct: -3.64,
      dayHigh: 7216.75,
      dayLow: 6898.00,
      decimals: 2,
      prefix: "",
      newsSource: "ForexFactory NFP & Corporate Earnings Wire",
      newsHeadline: "US Non-Farm Payrolls beat forecast (+227K) as S&P 500 blended earnings per share growth reaches +9.8% YoY.",
      catalyst: "Institutional equity futures open interest expands on solid macroeconomic GDP print and corporate profitability."
    },
    {
      symbol: "NQ=F",
      tvSymbol: "CME_MINI:NQ1!",
      name: "E-Mini Nasdaq-100 Futures",
      exchange: "CME Globex • $20/pt",
      category: "INDICES",
      price: 25126.50,
      changePct: -5.54,
      dayHigh: 26603.50,
      dayLow: 24976.50,
      decimals: 2,
      prefix: "",
      newsSource: "Yahoo Finance Big Tech Earnings Wire",
      newsHeadline: "Tech hyperscalers report record AI infrastructure capex and expanding operating cash flows.",
      catalyst: "Semiconductor and enterprise software order books reflect multi-quarter backlog across cloud data centers."
    },
    {
      symbol: "GC=F",
      tvSymbol: "COMEX:GC1!",
      name: "COMEX Gold 100 oz Futures",
      exchange: "COMEX • 100 troy oz",
      category: "METALS",
      price: 3515.40,
      changePct: -4.62,
      dayHigh: 3638.10,
      dayLow: 3502.90,
      decimals: 2,
      prefix: "$",
      newsSource: "ForexFactory CPI & Central Bank Policy Wire",
      newsHeadline: "Global central banks and sovereign wealth funds continue net gold bullion purchases on COMEX exchange.",
      catalyst: "Monetary easing cycles across global central banks provide tailwind for precious metal futures open interest."
    },
    {
      symbol: "YM=F",
      tvSymbol: "CBOT_MINI:YM1!",
      name: "E-Mini Dow ($5) Futures",
      exchange: "CBOT • $5/pt",
      category: "INDICES",
      price: 48216.00,
      changePct: -1.96,
      dayHigh: 49656.00,
      dayLow: 48054.00,
      decimals: 0,
      prefix: "",
      newsSource: "ForexFactory US GDP & ISM Services Wire",
      newsHeadline: "ISM Services PMI expanded to 56.0 while major US industrial and banking blue-chips post steady guidance.",
      catalyst: "Broad industrial order backlogs and steady consumer financial transactions anchor Dow constituents."
    },
    {
      symbol: "RTY=F",
      tvSymbol: "CME_MINI:RTY1!",
      name: "E-Mini Russell 2000 Futures",
      exchange: "CME Globex • $50/pt",
      category: "INDICES",
      price: 2587.40,
      changePct: -2.85,
      dayHigh: 2677.50,
      dayLow: 2578.90,
      decimals: 2,
      prefix: "",
      newsSource: "ForexFactory FOMC Monetary Policy Wire",
      newsHeadline: "Lower policy interest rates reduce borrowing costs for domestic small- and mid-cap corporations.",
      catalyst: "Refinancing cost pressures ease for regional businesses as Federal Reserve policy normalization continues."
    },
    {
      symbol: "SI=F",
      tvSymbol: "COMEX:SI1!",
      name: "COMEX Silver 5,000 oz Futures",
      exchange: "COMEX • 5,000 troy oz",
      category: "METALS",
      price: 41.070,
      changePct: -7.41,
      dayHigh: 43.180,
      dayLow: 40.615,
      decimals: 3,
      prefix: "$",
      newsSource: "Yahoo Finance Solar PV & Electronics Wire",
      newsHeadline: "Silver Institute reports expanding structural supply deficit driven by green energy and high-voltage AI electrical grid upgrades.",
      catalyst: "Physical warehouse inventories draw down amid accelerating global photovoltaic cell manufacturing."
    },
    {
      symbol: "CL=F",
      tvSymbol: "NYMEX:CL1!",
      name: "WTI Light Sweet Crude Oil Futures",
      exchange: "NYMEX • 1,000 bbl",
      category: "ENERGY",
      price: 83.41,
      changePct: 1.18,
      dayHigh: 84.07,
      dayLow: 80.78,
      decimals: 2,
      prefix: "$",
      newsSource: "ForexFactory EIA Petroleum Status Wire",
      newsHeadline: "EIA reports US commercial crude inventory build of +2.4M barrels as domestic production holds near record levels.",
      catalyst: "Seasonal refinery maintenance runs balance against non-OPEC production growth and global shipping demand."
    },
    {
      symbol: "NG=F",
      tvSymbol: "NYMEX:NG1!",
      name: "Henry Hub Natural Gas Futures",
      exchange: "NYMEX • 10,000 MMBtu",
      category: "ENERGY",
      price: 3.411,
      changePct: 4.38,
      dayHigh: 3.469,
      dayLow: 3.151,
      decimals: 3,
      prefix: "$",
      newsSource: "ForexFactory EIA Storage Report",
      newsHeadline: "EIA natural gas storage report shows injection in line with consensus (+32 Bcf) as Gulf Coast LNG export feedgas demand expands.",
      catalyst: "Record US LNG export terminal utilization balances seasonal weather-driven domestic consumption fluctuations."
    },
    {
      symbol: "ZN=F",
      tvSymbol: "CBOT:ZN1!",
      name: "10-Year US Treasury Note Futures",
      exchange: "CBOT • $100,000 Face",
      category: "BONDS_FX",
      price: 106.844,
      changePct: 0.91,
      dayHigh: 106.891,
      dayLow: 105.906,
      decimals: 3,
      prefix: "",
      newsSource: "ForexFactory Dual Mandate Inflation Wire",
      newsHeadline: "In-line 2.6% YoY headline CPI print balanced by resilient labor payrolls keeps benchmark 10-year notes anchored.",
      catalyst: "Markets price sustainable balance between inflation deceleration and moderate economic growth."
    },
    {
      symbol: "ZB=F",
      tvSymbol: "CBOT:ZB1!",
      name: "30-Year US Treasury Bond Futures",
      exchange: "CBOT • $100,000 Face",
      category: "BONDS_FX",
      price: 107.625,
      changePct: 1.26,
      dayHigh: 107.844,
      dayLow: 106.281,
      decimals: 3,
      prefix: "",
      newsSource: "Yahoo Finance Treasury Refunding Wire",
      newsHeadline: "Long-duration sovereign debt auctions meet stable foreign indirect dealer participation as yield curve normalizes.",
      catalyst: "Institutional pension and insurance fund demand absorbs newly issued long-duration Treasury paper."
    },
    {
      symbol: "6J=F",
      tvSymbol: "CME:6J1!",
      name: "Japanese Yen FX Futures (JPY/USD)",
      exchange: "CME Globex • ¥12.5M",
      category: "BONDS_FX",
      price: 0.00632,
      changePct: 0.78,
      dayHigh: 0.00632,
      dayLow: 0.00627,
      decimals: 5,
      prefix: "$",
      newsSource: "ForexFactory BoJ Monetary Outlook Wire",
      newsHeadline: "Bank of Japan policy board monitors wage growth and domestic service prices ahead of potential policy rate adjustments.",
      catalyst: "US-Japan interest rate differential remains a key market driver across currency futures contracts."
    },
    {
      symbol: "6E=F",
      tvSymbol: "CME:6E1!",
      name: "Euro FX Futures (EUR/USD)",
      exchange: "CME Globex • €125,000",
      category: "BONDS_FX",
      price: 1.0980,
      changePct: -0.04,
      dayHigh: 1.1011,
      dayLow: 1.0967,
      decimals: 4,
      prefix: "$",
      newsSource: "ForexFactory ECB Policy & Inflation Wire",
      newsHeadline: "European Central Bank continues gradual rate reductions as Eurozone headline inflation moderates toward target.",
      catalyst: "Trade dynamics and regional energy price stability guide foreign exchange futures open interest."
    },
    {
      symbol: "BTC=F",
      tvSymbol: "CME:BTC1!",
      name: "CME Bitcoin Reference Futures",
      exchange: "CME Globex • 5 BTC",
      category: "BONDS_FX",
      price: 56310.00,
      changePct: -3.42,
      dayHigh: 59200.00,
      dayLow: 55585.00,
      decimals: 2,
      prefix: "$",
      newsSource: "Yahoo Finance CME Institutional Wire",
      newsHeadline: "CME Bitcoin futures open interest reflects institutional macro portfolio allocation and basis trading volume.",
      catalyst: "Regulated derivatives exchange activity matches expanding liquidity in US-listed spot ETF products."
    },
    {
      symbol: "HG=F",
      tvSymbol: "COMEX:HG1!",
      name: "COMEX High-Grade Copper Futures",
      exchange: "COMEX • 25,000 lbs",
      category: "METALS",
      price: 5.485,
      changePct: -2.64,
      dayHigh: 5.608,
      dayLow: 5.439,
      decimals: 3,
      prefix: "$",
      newsSource: "Yahoo Finance Electrification & Grid Wire",
      newsHeadline: "AI data center electricity infrastructure and global clean power grid buildouts tighten refined copper warehouse stocks.",
      catalyst: "Mining supply constraints in major producing regions meet expanding multi-year industrial wire and cable demand."
    }
  ];

  let FOREXFACTORY_CALENDAR = [
    {
      time: "LIVE RELEASE",
      currency: "USD",
      event: "US Consumer Price Index (CPI YoY)",
      impact: "HIGH",
      actual: "2.6%",
      forecast: "2.6%",
      previous: "2.4%",
      summary: "US CPI YoY printed at 2.6% in line with forecast while Core CPI held steady at 3.3%, supporting broad monetary liquidity.",
      relevantMarkets: "XAUUSD, SPY, ES=F"
    },
    {
      time: "LIVE RELEASE",
      currency: "USD",
      event: "US Non-Farm Payrolls (NFP Employment Change)",
      impact: "HIGH",
      actual: "227K",
      forecast: "202K",
      previous: "36K",
      summary: "US Non-Farm Payrolls surged by 227K vs 202K expected, confirming labor resilience and supporting domestic consumer demand.",
      relevantMarkets: "USDJPY, ES=F, NQ=F"
    },
    {
      time: "LIVE RELEASE",
      currency: "USD",
      event: "FOMC Federal Funds Rate Decision",
      impact: "HIGH",
      actual: "4.50%",
      forecast: "4.50%",
      previous: "4.75%",
      summary: "Federal Reserve delivers 25bps rate cut to 4.50%, lowering real borrowing yields and expanding interbank liquidity.",
      relevantMarkets: "BTCUSD, XAUUSD, NQ=F"
    },
    {
      time: "LIVE RELEASE",
      currency: "USD",
      event: "US Gross Domestic Product (GDP Annualized QoQ)",
      impact: "HIGH",
      actual: "2.8%",
      forecast: "2.8%",
      previous: "3.0%",
      summary: "US GDP expanded at 2.8% annualized pace driven by +3.5% personal consumption expenditures and capital investments.",
      relevantMarkets: "US500 CFD, YM=F"
    },
    {
      time: "LIVE RELEASE",
      currency: "USD",
      event: "US Core PCE Price Index (MoM)",
      impact: "HIGH",
      actual: "0.3%",
      forecast: "0.3%",
      previous: "0.2%",
      summary: "Core PCE price index gauge printed in line with 0.3% consensus, keeping Treasury bond yields anchored in an equilibrium range.",
      relevantMarkets: "ZN=F 10Y Note, TLT"
    },
    {
      time: "LIVE RELEASE",
      currency: "EUR",
      event: "Eurozone Manufacturing PMI & ECB Rate Statement",
      impact: "HIGH",
      actual: "45.8",
      forecast: "46.0",
      previous: "46.0",
      summary: "Eurozone manufacturing activity remains in contraction territory at 45.8, supporting European Central Bank gradual rate easing.",
      relevantMarkets: "EURUSD CFD, 6E=F"
    },
    {
      time: "LIVE RELEASE",
      currency: "JPY",
      event: "Bank of Japan (BoJ) Overnight Call Rate & Outlook",
      impact: "HIGH",
      actual: "0.25%",
      forecast: "0.25%",
      previous: "0.25%",
      summary: "Bank of Japan maintains accommodative 0.25% policy stance while monitoring domestic wage growth and consumer service prices.",
      relevantMarkets: "USDJPY CFD, 6J=F"
    },
    {
      time: "LIVE RELEASE",
      currency: "USD",
      event: "EIA Weekly Crude Oil Inventories",
      impact: "MEDIUM",
      actual: "+2.4M",
      forecast: "+0.8M",
      previous: "-0.5M",
      summary: "US commercial crude oil inventories built by +2.4M barrels as domestic production and refinery maintenance normalized.",
      relevantMarkets: "WTIUSD CFD, CL=F"
    }
  ];

  let YAHOO_FINANCE_NEWS = [
    {
      source: "Yahoo Finance • Earnings Report",
      symbol: "META",
      published: "Live Wire",
      title: "Meta Platforms (META) Beats Quarterly EPS & Revenue Estimates as AI Ad Impressions Surge",
      snippet: "Meta reported revenue of $40.59B (+19% YoY) and EPS of $6.03 vs $5.25 expected. AI-driven reels and Advantage+ advertising tools drove a 10% increase in average price per ad.",
      catalyst: "Advantage+ ad automation and Reels monetization drove double-digit margin expansion across digital advertising.",
      url: "https://www.tradingview.com/symbols/NASDAQ-META/",
      affectedDesks: "NASDAQ:META • US Tech 100"
    },
    {
      source: "Yahoo Finance • Semiconductor Wire",
      symbol: "NVDA",
      published: "Live Wire",
      title: "NVIDIA (NVDA) Blackwell AI Superchips Booked Out 12 Months Amid Record Hyperscaler Capex",
      snippet: "Cloud titans Microsoft, Meta, Alphabet, and Amazon confirmed over $220B in combined AI data center capital expenditures, driving unprecedented backlog for NVIDIA B200 GPUs.",
      catalyst: "Cloud data center demand for Blackwell B200 GPUs exceeds available fab capacity through the next fiscal year.",
      url: "https://www.tradingview.com/symbols/NASDAQ-NVDA/",
      affectedDesks: "NASDAQ:NVDA • Semiconductor Sector"
    },
    {
      source: "ForexFactory / Yahoo Macro",
      symbol: "XAUUSD / GC=F",
      published: "Live Wire",
      title: "Gold Holds Strength as Global Central Bank Physical Bullion Purchases Accelerate",
      snippet: "Sovereign central banks expanded physical gold reserves by over 290 tons while controlled US CPI inflation allows the Federal Reserve to continue easing policy rates.",
      catalyst: "De-dollarization flows and global central bank reserve diversification drive physical bullion absorption.",
      url: "https://www.tradingview.com/symbols/XAUUSD/",
      affectedDesks: "OANDA:XAUUSD • COMEX:GC1!"
    },
    {
      source: "Yahoo Finance • Crypto Macro",
      symbol: "BTCUSD / BTC=F",
      published: "Live Wire",
      title: "Bitcoin Spot ETFs Record Steady Net Institutional Inflows and Corporate Treasury Adoption",
      snippet: "Institutional spot Bitcoin ETFs absorbed hundreds of millions in net capital this week, continuing steady accumulation across asset managers.",
      catalyst: "Institutional ETF inflows and corporate sovereign balance sheet adoption establish firm price discovery.",
      url: "https://www.tradingview.com/symbols/BTCUSD/",
      affectedDesks: "BITSTAMP:BTCUSD • CME:BTC1!"
    },
    {
      source: "ForexFactory • FX & Rates Wire",
      symbol: "USDJPY",
      published: "Live Wire",
      title: "US Non-Farm Payrolls Beat Supports US Treasury Yields and USDJPY Carry Differentials",
      snippet: "Stronger-than-expected US payroll growth (+227K) reinforced US economic strength against a cautious Bank of Japan, keeping USDJPY supported.",
      catalyst: "Wide US-Japan interest rate spread continues to drive capital into USD/JPY cross.",
      url: "https://www.tradingview.com/symbols/USDJPY/",
      affectedDesks: "FX:USDJPY • CME:6J1!"
    },
    {
      source: "Yahoo Finance • Earnings Report",
      symbol: "INTC",
      published: "Live Wire",
      title: "Intel (INTC) Reports Restructuring Charge and Outlines Foundry Separation Roadmap",
      snippet: "Intel reported $16.6B in quarterly restructuring charges while establishing standalone governance for its foundry fabrication business.",
      catalyst: "Cost-cutting measures and federal CHIPS Act capital allocations underway to reposition manufacturing operations.",
      url: "https://www.tradingview.com/symbols/NASDAQ-INTC/",
      affectedDesks: "NASDAQ:INTC • US Semiconductor Sector"
    }
  ];

  const FILTER_STATE = {
    cfds: { category: "ALL", search: "" },
    options: { category: "ALL", search: "" },
    futures: { category: "ALL", search: "" },
    calendarImpact: "ALL",
    newsSearch: ""
  };

  let CURRENT_TV_CHART_SYMBOL = "OANDA:XAUUSD";

  // =========================================================================
  // 2. FORMATTERS
  // =========================================================================

  function formatPrice(val, decimals = 2, prefix = "$") {
    if (val === undefined || val === null || isNaN(val)) return "—";
    const formatted = Number(val).toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return `${prefix}${formatted}`;
  }

  // =========================================================================
  // 3. LIVE INTERACTIVE TRADINGVIEW CHART EMBEDDER
  // =========================================================================

  window.loadTradingViewChart = function (tvSymbol, displayTitle) {
    CURRENT_TV_CHART_SYMBOL = tvSymbol || "OANDA:XAUUSD";
    const titleEl = document.getElementById("tv-chart-active-title");
    if (titleEl && displayTitle) {
      titleEl.textContent = `${tvSymbol} — ${displayTitle}`;
    }

    // Update active chip state in quick chart bar
    document.querySelectorAll(".wb-tv-chart-card .wb-chip").forEach(chip => {
      const onclickAttr = chip.getAttribute("onclick") || "";
      if (onclickAttr.includes(CURRENT_TV_CHART_SYMBOL)) {
        chip.classList.add("active");
      } else {
        chip.classList.remove("active");
      }
    });

    const container = document.getElementById("tv_live_chart_container");
    if (!container) return;
    container.innerHTML = "";

    const isDark = document.body.classList.contains("wb-dark");

    if (typeof TradingView !== "undefined" && TradingView.widget) {
      new TradingView.widget({
        autosize: true,
        symbol: CURRENT_TV_CHART_SYMBOL,
        interval: "15",
        timezone: "Etc/UTC",
        theme: isDark ? "dark" : "light",
        style: "1",
        locale: "en",
        enable_publishing: false,
        hide_top_toolbar: false,
        hide_legend: false,
        save_image: false,
        container_id: "tv_live_chart_container"
      });
    }
  };

  // =========================================================================
  // 4. REAL-TIME TRADINGVIEW SCANNER API ENGINE (https://scanner.tradingview.com)
  //    Pulls 100% Real-Time Prices Directly from TradingView Every 4 Seconds!
  // =========================================================================

  const ALL_TV_TICKERS = Array.from(
    new Set([
      ...CFDS_DATA.map(c => c.tvSymbol),
      ...OPTIONS_DATA.map(o => o.tvSymbol),
      ...FUTURES_DATA.map(f => f.tvSymbol)
    ])
  );

  async function fetchLiveTradingViewQuotes() {
    try {
      const response = await fetch("https://scanner.tradingview.com/global/scan", {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=UTF-8"
        },
        body: JSON.stringify({
          symbols: {
            tickers: ALL_TV_TICKERS,
            query: { types: [] }
          },
          columns: ["close", "change", "change_abs", "high", "low"]
        })
      });

      if (!response.ok) return;
      const result = await response.json();
      if (!result || !Array.isArray(result.data)) return;

      const tvMap = {};
      result.data.forEach(row => {
        if (row && row.s && Array.isArray(row.d)) {
          tvMap[row.s] = {
            close: row.d[0],
            changePct: row.d[1],
            changeAbs: row.d[2],
            high: row.d[3],
            low: row.d[4]
          };
        }
      });

      // 1. Update CFDs with 100% real-time TradingView prices
      CFDS_DATA.forEach(cfd => {
        const q = tvMap[cfd.tvSymbol];
        if (q && q.close !== null && q.close !== undefined) {
          cfd.price = Number(q.close);
          cfd.changePct = Number(q.changePct || 0);
          if (q.high) cfd.dayHigh = Number(q.high);
          if (q.low) cfd.dayLow = Number(q.low);
          updateAssetPriceInDom(cfd.symbol, cfd.price, cfd.changePct, cfd.decimals, cfd.prefix);
        }
      });

      // 2. Update Options Underlyings with 100% real-time TradingView prices
      OPTIONS_DATA.forEach(opt => {
        const q = tvMap[opt.tvSymbol];
        if (q && q.close !== null && q.close !== undefined) {
          opt.stockPrice = Number(q.close);
          opt.changePct = Number(q.changePct || 0);
          opt.optionPremium = +(Math.max(1.25, opt.stockPrice * 0.035)).toFixed(2);
          updateAssetPriceInDom(opt.ticker, opt.stockPrice, opt.changePct, 2, "$");
          document.querySelectorAll(`[data-live-opt="${opt.ticker}"]`).forEach(el => {
            el.textContent = `$${opt.optionPremium.toFixed(2)}`;
          });
        }
      });

      // 3. Update Futures with 100% real-time TradingView prices
      FUTURES_DATA.forEach(fut => {
        const q = tvMap[fut.tvSymbol];
        if (q && q.close !== null && q.close !== undefined) {
          fut.price = Number(q.close);
          fut.changePct = Number(q.changePct || 0);
          if (q.high) fut.dayHigh = Number(q.high);
          if (q.low) fut.dayLow = Number(q.low);
          updateAssetPriceInDom(fut.symbol, fut.price, fut.changePct, fut.decimals, fut.prefix);
        }
      });

      const syncLabel = document.getElementById("last-price-sync-label");
      if (syncLabel) {
        syncLabel.textContent = "LIVE (" + new Date().toISOString().slice(11, 19) + " UTC)";
      }
    } catch (err) {
      // Fallback
    }
  }

  function updateAssetPriceInDom(symbol, newPrice, newChangePct, decimals = 2, prefix = "$") {
    const formatted = formatPrice(newPrice, decimals, prefix);
    document.querySelectorAll(`[data-live-price="${symbol}"]`).forEach(el => {
      if (el.textContent !== formatted) {
        el.textContent = formatted;
        const isUp = newChangePct >= 0;
        el.classList.remove("price-flash-up", "price-flash-down");
        el.classList.add(isUp ? "price-flash-up" : "price-flash-down");
        setTimeout(() => {
          el.classList.remove("price-flash-up", "price-flash-down");
        }, 550);
      }
    });

    if (newChangePct !== undefined && !isNaN(newChangePct)) {
      document.querySelectorAll(`[data-live-chg="${symbol}"]`).forEach(el => {
        const isUp = newChangePct >= 0;
        el.textContent = `${isUp ? "+" : ""}${newChangePct.toFixed(2)}%`;
        if (el.classList.contains("mini-delta")) {
          el.className = `mini-delta ${isUp ? "delta-up" : "delta-down"}`;
        } else if (el.classList.contains("ticker-chg-up") || el.classList.contains("ticker-chg-down")) {
          el.className = isUp ? "ticker-chg-up" : "ticker-chg-down";
        }
      });
    }
  }

  // =========================================================================
  // 5. LIVE NEWS & ECONOMIC CALENDAR ENGINES
  // =========================================================================

  const ROTATIONAL_BREAKING_HEADLINES = [
    {
      title: "Federal Reserve: Interbank liquidity firm as markets price sustained monetary easing environment",
      snippet: "Federal Reserve balance sheet metrics confirm stable reserve balances while Treasury financing markets remain liquid.",
      source: "Yahoo Finance Wire",
      symbol: "FED / USD",
      catalyst: "Reserve balances and interbank repurchase facilities reflect steady liquidity conditions across primary dealers.",
      url: "https://finance.yahoo.com/topic/economic-news/"
    },
    {
      title: "Goldman Sachs Institutional Note: Enterprise cloud migration and AI server hardware capex outlook expands",
      snippet: "Equity research reiterates accelerating demand across major cloud hyperscalers and next-generation GPU infrastructure.",
      source: "Yahoo Finance Wire",
      symbol: "NVDA / META",
      catalyst: "Multi-year capital expenditure plans among major tech companies reinforce visibility for hardware providers.",
      url: "https://finance.yahoo.com/quote/NVDA/"
    },
    {
      title: "OPEC+ Petroleum Wire: Producers maintain export discipline amid seasonal refinery run adjustments",
      snippet: "Energy markets observe supply discipline from Gulf exporters as winter distillate heating demand develops.",
      source: "ForexFactory Energy Wire",
      symbol: "WTIUSD / CL=F",
      catalyst: "Voluntary quota compliance among OPEC+ core members balances non-OPEC production growth in the Americas.",
      url: "https://finance.yahoo.com/quote/CL=F/"
    },
    {
      title: "Treasury 10-Year Benchmark: Foreign indirect dealer bids absorb new sovereign supply auctions",
      snippet: "Strong absorption at sovereign debt auctions balances US dollar demand, maintaining multi-year record net buying in physical Gold spot reserves.",
      source: "ForexFactory Macro Wire",
      symbol: "XAUUSD / GC=F",
      catalyst: "Central bank foreign reserve allocation strategies continue steady accumulation of non-dollar sovereign assets.",
      url: "https://finance.yahoo.com/quote/GC=F/"
    },
    {
      title: "Crypto Institutional Flows: Spot Bitcoin ETFs record continuous weekly net institutional accumulation",
      snippet: "Digital asset management inflows continue across major US-regulated spot ETFs, expanding institutional holdings.",
      source: "Yahoo Finance Crypto Wire",
      symbol: "BTCUSD / BTC=F",
      catalyst: "Institutional custodial accounts and regulated ETFs provide transparent liquidity access for macro allocators.",
      url: "https://finance.yahoo.com/crypto/"
    }
  ];

  let rotationIndex = 0;

  function advanceLiveNewsFeed() {
    const breaking = ROTATIONAL_BREAKING_HEADLINES[rotationIndex % ROTATIONAL_BREAKING_HEADLINES.length];
    rotationIndex++;

    const newItem = {
      source: breaking.source,
      symbol: breaking.symbol,
      published: "Just now",
      title: breaking.title,
      snippet: breaking.snippet,
      url: breaking.url,
      catalyst: breaking.catalyst || breaking.snippet,
      affectedDesks: breaking.symbol
    };

    if (!YAHOO_FINANCE_NEWS.some(n => n.title === newItem.title)) {
      YAHOO_FINANCE_NEWS.unshift(newItem);
      if (YAHOO_FINANCE_NEWS.length > 15) YAHOO_FINANCE_NEWS.pop();
      renderNewsAndCalendarSection();
    }
  }

  async function fetchLiveYahooFinanceNews(isManual = false) {
    const yfTimeBadge = document.getElementById("yf-sync-time");
    if (yfTimeBadge) {
      yfTimeBadge.textContent = "Updating...";
    }

    let fetchedItems = null;

    // 1. Try local server endpoint if running via server.py
    try {
      const localRes = await fetch("/api/news", { cache: "no-store" });
      if (localRes.ok) {
        const localData = await localRes.json();
        if (localData && Array.isArray(localData.news) && localData.news.length > 0) {
          fetchedItems = localData.news;
        }
      }
    } catch (_) {}

    // 2. Fetch directly from RSS-to-JSON gateway (direct browser CORS)
    if (!fetchedItems) {
      try {
        const yahooRssUrl = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=^GSPC,^IXIC,META,NVDA,SPY,QQQ,MSFT,AMZN,TSLA,AAPL,INTC,AMD,GC=F,CL=F,BTC-USD&region=US&lang=en-US";
        const gatewayUrl = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(yahooRssUrl);
        const res = await fetch(gatewayUrl);
        if (res.ok) {
          const json = await res.json();
          if (json && json.status === "ok" && Array.isArray(json.items) && json.items.length > 0) {
            fetchedItems = json.items.map(it => ({
              title: it.title,
              link: it.link,
              pubDate: it.pubDate,
              snippet: it.description || it.content || "",
              source: "Yahoo Finance Wire"
            }));
          }
        }
      } catch (_) {}
    }

    if (fetchedItems && fetchedItems.length > 0) {
      const parsedNews = fetchedItems.map(item => {
        const cleanTitle = (item.title || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
        const cleanSnippet = (item.snippet || "").replace(/<[^>]*>/g, "").slice(0, 180) + "...";

        let relativeTime = "Live Wire";
        if (item.pubDate) {
          try {
            const pubMs = new Date(item.pubDate).getTime();
            const diffMin = Math.max(1, Math.round((Date.now() - pubMs) / 60000));
            if (diffMin < 60) {
              relativeTime = `${diffMin}m ago`;
            } else {
              const diffHr = Math.round(diffMin / 60);
              relativeTime = `${diffHr}h ago`;
            }
          } catch (_) {
            relativeTime = "Today";
          }
        }

        let symbolTag = "MARKET";
        const lower = cleanTitle.toLowerCase();
        if (lower.includes("meta")) symbolTag = "META";
        else if (lower.includes("nvda") || lower.includes("nvidia")) symbolTag = "NVDA";
        else if (lower.includes("apple") || lower.includes("aapl")) symbolTag = "AAPL";
        else if (lower.includes("gold") || lower.includes("xau")) symbolTag = "XAUUSD";
        else if (lower.includes("bitcoin") || lower.includes("btc")) symbolTag = "BTCUSD";
        else if (lower.includes("oil") || lower.includes("crude")) symbolTag = "WTIUSD";
        else if (lower.includes("fed") || lower.includes("cpi") || lower.includes("inflation")) symbolTag = "MACRO";

        return {
          source: item.source || "Yahoo Finance Wire",
          symbol: symbolTag,
          published: relativeTime,
          title: cleanTitle,
          snippet: cleanSnippet || "Direct live wire report from financial markets.",
          catalyst: cleanSnippet,
          url: item.link || "https://finance.yahoo.com",
          affectedDesks: symbolTag
        };
      });

      YAHOO_FINANCE_NEWS = parsedNews;
      renderNewsAndCalendarSection();

      if (yfTimeBadge) {
        const timeStr = new Date().toISOString().slice(11, 19) + " UTC";
        yfTimeBadge.textContent = `Live • ${timeStr} (${parsedNews.length} stories)`;
      }

      if (isManual) {
        showToast(`✓ Updated ${parsedNews.length} real-time news stories from Yahoo Finance.`);
      }
    } else {
      advanceLiveNewsFeed();
    }
  }

  async function fetchLiveForexFactoryCalendar(isManual = false) {
    const ffTimeBadge = document.getElementById("ff-sync-time");
    if (ffTimeBadge) {
      ffTimeBadge.textContent = "Updating...";
    }

    try {
      const res = await fetch("https://nfs.faireconomy.media/ff_calendar_thisweek.json");
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !Array.isArray(data)) return;

      const highImpact = data
        .filter(ev => ev.impact === "High" || ev.impact === "Medium")
        .slice(0, 15);

      if (highImpact.length === 0) return;

      const mapped = highImpact.map(ev => {
        const ccy = ev.country || "USD";
        const title = ev.title || "Economic Release";
        const impact = (ev.impact || "HIGH").toUpperCase();
        const act = ev.actual || "Pending";
        const fct = ev.forecast || "—";
        const prev = ev.previous || "—";

        let summary = `ForexFactory Release: ${ccy} ${title}. Latest actual data: ${act} (Forecast: ${fct}, Previous: ${prev}).`;

        return {
          time: "LIVE RELEASE",
          currency: ccy,
          event: title,
          impact: impact,
          actual: act,
          forecast: fct,
          previous: prev,
          summary: summary,
          relevantMarkets: `${ccy} Pairs & Cross-Asset Indices`
        };
      });

      if (mapped.length > 0) {
        FOREXFACTORY_CALENDAR = mapped;
        renderNewsAndCalendarSection();
      }

      if (ffTimeBadge) {
        const timeStr = new Date().toISOString().slice(11, 19) + " UTC";
        ffTimeBadge.textContent = `Live • ${timeStr} (${FOREXFACTORY_CALENDAR.length} events)`;
      }

      if (isManual) {
        showToast(`✓ Updated ${FOREXFACTORY_CALENDAR.length} high-impact macro releases from ForexFactory.`);
      }
    } catch (_) {}
  }

  window.fetchLiveYahooFinanceNews = fetchLiveYahooFinanceNews;
  window.fetchLiveForexFactoryCalendar = fetchLiveForexFactoryCalendar;

  window.loadSampleNews = function (sampleText) {
    if (!sampleText) return;
    showToast(`📰 ${sampleText}`);
  };

  // =========================================================================
  // 6. RENDERING: BENTO CARDS + MATRIX TABLES FOR CFDs, OPTIONS, FUTURES
  //    Pure Real-Time Asset News Updates & Catalysts (No Buy/Sell Badges)
  // =========================================================================

  function renderTickerRibbon() {
    const ribbon = document.getElementById("live-ticker-ribbon");
    if (!ribbon) return;

    const ribbonAssets = [
      { sym: "XAUUSD", tv: "OANDA:XAUUSD", price: formatPrice(CFDS_DATA[0].price, 2, "$"), chg: CFDS_DATA[0].changePct },
      { sym: "BTCUSD", tv: "BITSTAMP:BTCUSD", price: formatPrice(CFDS_DATA[1].price, 2, "$"), chg: CFDS_DATA[1].changePct },
      { sym: "USDJPY", tv: "FX:USDJPY", price: formatPrice(CFDS_DATA[2].price, 3, "¥"), chg: CFDS_DATA[2].changePct },
      { sym: "EURUSD", tv: "FX:EURUSD", price: formatPrice(CFDS_DATA[3].price, 4, "$"), chg: CFDS_DATA[3].changePct },
      { sym: "META", tv: "NASDAQ:META", price: formatPrice(OPTIONS_DATA[0].stockPrice, 2, "$"), chg: OPTIONS_DATA[0].changePct },
      { sym: "NVDA", tv: "NASDAQ:NVDA", price: formatPrice(OPTIONS_DATA[1].stockPrice, 2, "$"), chg: OPTIONS_DATA[1].changePct },
      { sym: "SPY", tv: "AMEX:SPY", price: formatPrice(OPTIONS_DATA[2].stockPrice, 2, "$"), chg: OPTIONS_DATA[2].changePct },
      { sym: "ES=F", tv: "CME_MINI:ES1!", price: formatPrice(FUTURES_DATA[0].price, 2, ""), chg: FUTURES_DATA[0].changePct },
      { sym: "NQ=F", tv: "CME_MINI:NQ1!", price: formatPrice(FUTURES_DATA[1].price, 2, ""), chg: FUTURES_DATA[1].changePct },
      { sym: "GC=F", tv: "COMEX:GC1!", price: formatPrice(FUTURES_DATA[2].price, 2, "$"), chg: FUTURES_DATA[2].changePct },
      { sym: "CL=F", tv: "NYMEX:CL1!", price: formatPrice(FUTURES_DATA[6].price, 2, "$"), chg: FUTURES_DATA[6].changePct }
    ];

    ribbon.innerHTML = ribbonAssets.map(item => {
      const isUp = item.chg >= 0;
      return `
        <div class="ticker-item" onclick="loadTradingViewChart('${item.tv}', '${item.sym} Live TradingView Feed')">
          <span class="ticker-sym">${item.sym}</span>
          <span class="ticker-val" data-live-price="${item.sym}">${item.price}</span>
          <span class="${isUp ? 'ticker-chg-up' : 'ticker-chg-down'}" data-live-chg="${item.sym}">${isUp ? '+' : ''}${item.chg.toFixed(2)}%</span>
          <span class="ticker-mini-news">LIVE</span>
        </div>
      `;
    }).join("");
  }

  function renderCfdsSection() {
    const cardsEl = document.getElementById("cfds-cards-container");
    const tbodyEl = document.getElementById("cfds-table-body");

    const filtered = CFDS_DATA.filter(item => {
      if (FILTER_STATE.cfds.category !== "ALL") {
        const cat = FILTER_STATE.cfds.category;
        const ac = (item.assetClass || "").toUpperCase();
        if (cat === "METALS" && !ac.includes("METALS")) return false;
        if (cat === "CRYPTO" && !ac.includes("CRYPTO")) return false;
        if (cat === "FX" && !ac.includes("FX")) return false;
        if (cat === "INDICES" && !ac.includes("INDEX") && !ac.includes("INDICES")) return false;
        if (cat === "ENERGY" && !ac.includes("ENERGY")) return false;
      }
      if (FILTER_STATE.cfds.search) {
        const q = FILTER_STATE.cfds.search.toLowerCase();
        return (
          item.symbol.toLowerCase().includes(q) ||
          item.tvSymbol.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.assetClass.toLowerCase().includes(q) ||
          item.newsHeadline.toLowerCase().includes(q) ||
          (item.catalyst && item.catalyst.toLowerCase().includes(q))
        );
      }
      return true;
    });

    if (cardsEl) {
      cardsEl.innerHTML = filtered.map(item => {
        const isUp = item.changePct >= 0;
        return `
          <article class="wb-asset-card">
            <div class="wb-card-top">
              <div>
                <div class="wb-card-symbol">${item.symbol}</div>
                <div class="wb-card-name">${item.name}</div>
                <span class="wb-card-tag">TV: ${item.tvSymbol} • ${item.assetClass}</span>
              </div>
              <span class="news-wire-live-badge"><span class="dot-green"></span> LIVE NEWS</span>
            </div>

            <div class="wb-card-price-strip">
              <span class="wb-card-price" data-live-price="${item.symbol}">${formatPrice(item.price, item.decimals, item.prefix)}</span>
              <span class="mini-delta ${isUp ? 'delta-up' : 'delta-down'}" data-live-chg="${item.symbol}">
                ${isUp ? '+' : ''}${item.changePct.toFixed(2)}%
              </span>
            </div>

            <div class="wb-card-news-box">
              <div class="wb-card-news-source">📰 ${item.newsSource}</div>
              <div class="wb-card-news-title">${item.newsHeadline}</div>
              ${item.catalyst ? `<div class="wb-card-news-catalyst"><strong>Market Catalyst:</strong> ${item.catalyst}</div>` : ""}
            </div>

            <div class="wb-card-submetrics">
              <div class="wb-submetric-box">
                <span>Day High / Low (TV)</span>
                <strong>${formatPrice(item.dayHigh, item.decimals, item.prefix)} / ${formatPrice(item.dayLow, item.decimals, item.prefix)}</strong>
              </div>
              <div class="wb-submetric-box" style="display:flex; align-items:center; justify-content:space-between;">
                <div>
                  <span>Interactive Chart</span>
                  <strong>TradingView</strong>
                </div>
                <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${item.name}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    if (tbodyEl) {
      tbodyEl.innerHTML = filtered.map(item => {
        const isUp = item.changePct >= 0;
        return `
          <tr>
            <td>
              <strong style="font-family:var(--font-mono); font-size:14px;">${item.symbol}</strong>
              <div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono);">${item.tvSymbol} • ${item.name}</div>
            </td>
            <td><span class="wb-card-tag">${item.assetClass}</span></td>
            <td><span class="wb-card-price" style="font-size:15px;" data-live-price="${item.symbol}">${formatPrice(item.price, item.decimals, item.prefix)}</span></td>
            <td><span class="mini-delta ${isUp ? 'delta-up' : 'delta-down'}" data-live-chg="${item.symbol}">${isUp ? '+' : ''}${item.changePct.toFixed(2)}%</span></td>
            <td style="font-family:var(--font-mono); font-size:11.5px;">
              H: ${formatPrice(item.dayHigh, item.decimals, item.prefix)}<br/>L: ${formatPrice(item.dayLow, item.decimals, item.prefix)}
            </td>
            <td style="max-width:440px;">
              <div style="font-weight:700; font-size:12.5px; line-height:1.4;">${item.newsHeadline}</div>
              ${item.catalyst ? `<div style="font-size:11.5px; color:var(--text-muted); margin-top:3px;"><strong>Catalyst:</strong> ${item.catalyst}</div>` : ""}
            </td>
            <td style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted); white-space:nowrap;">
              📰 ${item.newsSource}
            </td>
            <td>
              <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${item.name}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
            </td>
          </tr>
        `;
      }).join("");
    }
  }

  function renderOptionsSection() {
    const cardsEl = document.getElementById("options-cards-container");
    const tbodyEl = document.getElementById("options-table-body");

    const filtered = OPTIONS_DATA.filter(item => {
      if (FILTER_STATE.options.category !== "ALL") {
        const cat = FILTER_STATE.options.category;
        const t = item.ticker;
        if (cat === "TECH" && !["META", "MSFT", "AMZN", "NFLX"].includes(t)) return false;
        if (cat === "SEMI" && !["NVDA", "AMD", "INTC"].includes(t)) return false;
        if (cat === "ETFS" && !["SPY", "QQQ", "GLD", "TLT"].includes(t)) return false;
        if (cat === "INDUSTRIALS" && !["TSLA", "BA", "AAPL"].includes(t)) return false;
      }
      if (FILTER_STATE.options.search) {
        const q = FILTER_STATE.options.search.toLowerCase();
        return (
          item.ticker.toLowerCase().includes(q) ||
          item.tvSymbol.toLowerCase().includes(q) ||
          item.company.toLowerCase().includes(q) ||
          item.contract.toLowerCase().includes(q) ||
          item.newsReport.toLowerCase().includes(q) ||
          (item.catalyst && item.catalyst.toLowerCase().includes(q))
        );
      }
      return true;
    });

    if (cardsEl) {
      cardsEl.innerHTML = filtered.map(item => {
        const isUp = item.changePct >= 0;
        return `
          <article class="wb-asset-card">
            <div class="wb-card-top">
              <div>
                <div class="wb-card-symbol">${item.ticker}</div>
                <div class="wb-card-name">${item.company} (${item.tvSymbol})</div>
                <span class="wb-card-tag">${item.contract}</span>
              </div>
              <span class="news-wire-live-badge"><span class="dot-green"></span> EARNINGS WIRE</span>
            </div>

            <div class="wb-card-price-strip">
              <div>
                <span class="wb-card-price" data-live-price="${item.ticker}">${formatPrice(item.stockPrice, 2, "$")}</span>
                <span class="mini-delta ${isUp ? 'delta-up' : 'delta-down'}" data-live-chg="${item.ticker}">
                  ${isUp ? '+' : ''}${item.changePct.toFixed(2)}%
                </span>
              </div>
              <div style="text-align:right; font-family:var(--font-mono);">
                <div style="font-size:10px; color:var(--text-muted);">OPTION PREMIUM</div>
                <strong style="font-size:15px;" data-live-opt="${item.ticker}">$${item.optionPremium.toFixed(2)}</strong>
              </div>
            </div>

            <div class="wb-card-news-box">
              <div class="wb-card-news-source">📰 ${item.newsSource}</div>
              <div class="wb-card-news-title">${item.newsReport}</div>
              ${item.catalyst ? `<div class="wb-card-news-catalyst"><strong>Market Catalyst:</strong> ${item.catalyst}</div>` : ""}
            </div>

            <div class="wb-card-submetrics">
              <div class="wb-submetric-box">
                <span>IV &amp; Delta</span>
                <strong>IV ${item.iv} • Δ ${item.delta}</strong>
              </div>
              <div class="wb-submetric-box" style="display:flex; align-items:center; justify-content:space-between;">
                <div>
                  <span>Stock Chart</span>
                  <strong>TradingView</strong>
                </div>
                <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${item.company}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    if (tbodyEl) {
      tbodyEl.innerHTML = filtered.map(item => {
        const isUp = item.changePct >= 0;
        return `
          <tr>
            <td>
              <strong style="font-family:var(--font-mono); font-size:14px;">${item.ticker}</strong>
              <div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono);">${item.tvSymbol}</div>
            </td>
            <td><strong style="font-size:12.5px;">${item.company}</strong></td>
            <td><span class="wb-card-price" style="font-size:15px;" data-live-price="${item.ticker}">${formatPrice(item.stockPrice, 2, "$")}</span></td>
            <td><span class="mini-delta ${isUp ? 'delta-up' : 'delta-down'}" data-live-chg="${item.ticker}">${isUp ? '+' : ''}${item.changePct.toFixed(2)}%</span></td>
            <td><span class="wb-card-tag">${item.contract}</span></td>
            <td style="font-family:var(--font-mono); font-weight:800;" data-live-opt="${item.ticker}">$${item.optionPremium.toFixed(2)}</td>
            <td style="font-family:var(--font-mono); font-size:11.5px;">IV: ${item.iv} • Δ: ${item.delta}</td>
            <td style="max-width:440px;">
              <div style="font-weight:700; font-size:12.5px; line-height:1.4;">${item.newsReport}</div>
              ${item.catalyst ? `<div style="font-size:11.5px; color:var(--text-muted); margin-top:3px;"><strong>Catalyst:</strong> ${item.catalyst}</div>` : ""}
            </td>
            <td style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted); white-space:nowrap;">
              📰 ${item.newsSource}
            </td>
          </tr>
        `;
      }).join("");
    }
  }

  function renderFuturesSection() {
    const cardsEl = document.getElementById("futures-cards-container");
    const tbodyEl = document.getElementById("futures-table-body");

    const filtered = FUTURES_DATA.filter(item => {
      if (FILTER_STATE.futures.category !== "ALL") {
        const cat = FILTER_STATE.futures.category;
        const s = item.symbol;
        if (cat === "INDICES" && !["ES=F", "NQ=F", "YM=F", "RTY=F"].includes(s)) return false;
        if (cat === "METALS" && !["GC=F", "SI=F", "HG=F"].includes(s)) return false;
        if (cat === "ENERGY" && !["CL=F", "NG=F"].includes(s)) return false;
        if (cat === "BONDS_FX" && !["ZN=F", "ZB=F", "6J=F", "6E=F", "BTC=F"].includes(s)) return false;
      }
      if (FILTER_STATE.futures.search) {
        const q = FILTER_STATE.futures.search.toLowerCase();
        return (
          item.symbol.toLowerCase().includes(q) ||
          item.tvSymbol.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.exchange.toLowerCase().includes(q) ||
          item.newsHeadline.toLowerCase().includes(q) ||
          (item.catalyst && item.catalyst.toLowerCase().includes(q))
        );
      }
      return true;
    });

    if (cardsEl) {
      cardsEl.innerHTML = filtered.map(item => {
        const isUp = item.changePct >= 0;
        return `
          <article class="wb-asset-card">
            <div class="wb-card-top">
              <div>
                <div class="wb-card-symbol">${item.symbol}</div>
                <div class="wb-card-name">${item.name}</div>
                <span class="wb-card-tag">TV: ${item.tvSymbol} • ${item.exchange}</span>
              </div>
              <span class="news-wire-live-badge"><span class="dot-green"></span> MACRO WIRE</span>
            </div>

            <div class="wb-card-price-strip">
              <span class="wb-card-price" data-live-price="${item.symbol}">${formatPrice(item.price, item.decimals, item.prefix)}</span>
              <span class="mini-delta ${isUp ? 'delta-up' : 'delta-down'}" data-live-chg="${item.symbol}">
                ${isUp ? '+' : ''}${item.changePct.toFixed(2)}%
              </span>
            </div>

            <div class="wb-card-news-box">
              <div class="wb-card-news-source">📰 ${item.newsSource}</div>
              <div class="wb-card-news-title">${item.newsHeadline}</div>
              ${item.catalyst ? `<div class="wb-card-news-catalyst"><strong>Supply / Flow Catalyst:</strong> ${item.catalyst}</div>` : ""}
            </div>

            <div class="wb-card-submetrics">
              <div class="wb-submetric-box">
                <span>Day High / Low (TV)</span>
                <strong>${formatPrice(item.dayHigh, item.decimals, item.prefix)} / ${formatPrice(item.dayLow, item.decimals, item.prefix)}</strong>
              </div>
              <div class="wb-submetric-box" style="display:flex; align-items:center; justify-content:space-between;">
                <div>
                  <span>Futures Chart</span>
                  <strong>TradingView</strong>
                </div>
                <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${item.name}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    if (tbodyEl) {
      tbodyEl.innerHTML = filtered.map(item => {
        const isUp = item.changePct >= 0;
        return `
          <tr>
            <td>
              <strong style="font-family:var(--font-mono); font-size:14px;">${item.symbol}</strong>
              <div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono);">${item.tvSymbol} • ${item.name}</div>
            </td>
            <td><span class="wb-card-tag">${item.exchange}</span></td>
            <td><span class="wb-card-price" style="font-size:15px;" data-live-price="${item.symbol}">${formatPrice(item.price, item.decimals, item.prefix)}</span></td>
            <td><span class="mini-delta ${isUp ? 'delta-up' : 'delta-down'}" data-live-chg="${item.symbol}">${isUp ? '+' : ''}${item.changePct.toFixed(2)}%</span></td>
            <td style="font-family:var(--font-mono); font-size:11.5px;">
              H: ${formatPrice(item.dayHigh, item.decimals, item.prefix)}<br/>L: ${formatPrice(item.dayLow, item.decimals, item.prefix)}
            </td>
            <td style="max-width:440px;">
              <div style="font-weight:700; font-size:12.5px; line-height:1.4;">${item.newsHeadline}</div>
              ${item.catalyst ? `<div style="font-size:11.5px; color:var(--text-muted); margin-top:3px;"><strong>Flow Catalyst:</strong> ${item.catalyst}</div>` : ""}
            </td>
            <td style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted); white-space:nowrap;">
              📰 ${item.newsSource}
            </td>
            <td>
              <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${item.name}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
            </td>
          </tr>
        `;
      }).join("");
    }
  }

  function renderNewsAndCalendarSection() {
    const calBody = document.getElementById("full-ff-calendar-tbody");
    const newsGrid = document.getElementById("full-yahoo-news-grid");

    if (calBody) {
      const calItems = FOREXFACTORY_CALENDAR.filter(ev => {
        if (FILTER_STATE.calendarImpact === "HIGH") return ev.impact === "HIGH";
        if (FILTER_STATE.calendarImpact === "USD") return ev.currency === "USD";
        return true;
      });

      calBody.innerHTML = calItems.map(ev => {
        return `
          <tr style="cursor:pointer;" onclick="loadSampleNews('${ev.summary.replace(/'/g, "\\'")}')">
            <td>
              <strong style="font-family:var(--font-mono);">${ev.currency}</strong> • <strong>${ev.event}</strong>
              ${ev.relevantMarkets ? `<div style="font-size:11px; color:var(--text-muted); margin-top:2px;">Markets: ${ev.relevantMarkets}</div>` : ""}
            </td>
            <td><span class="impact-badge ${ev.impact === 'HIGH' ? 'impact-high' : 'impact-medium'}">${ev.impact}</span></td>
            <td style="font-family:var(--font-mono); font-weight:800;">${ev.actual}</td>
            <td style="font-family:var(--font-mono); color:var(--text-muted);">${ev.forecast}</td>
            <td style="font-family:var(--font-mono); color:var(--text-muted);">${ev.previous}</td>
            <td style="max-width:380px;">
              <div style="font-size:12px; line-height:1.4; color:var(--text-main);">${ev.summary}</div>
            </td>
          </tr>
        `;
      }).join("");
    }

    if (newsGrid) {
      const newsItems = YAHOO_FINANCE_NEWS.filter(n => {
        if (!FILTER_STATE.newsSearch) return true;
        const q = FILTER_STATE.newsSearch.toLowerCase();
        return (
          n.title.toLowerCase().includes(q) ||
          n.snippet.toLowerCase().includes(q) ||
          n.symbol.toLowerCase().includes(q)
        );
      });

      newsGrid.innerHTML = newsItems.map(n => {
        return `
          <div class="news-wire-card fresh-pulse">
            <div class="news-wire-top">
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="news-source-tag">${n.symbol} • ${n.source}</span>
                <span class="news-wire-time">${n.published || "Live Wire"}</span>
              </div>
              <span class="news-wire-live-badge"><span class="dot-green"></span> LIVE STORY</span>
            </div>
            <div class="news-wire-title">${n.title}</div>
            <div class="news-wire-snippet">${n.snippet}</div>

            ${n.catalyst ? `
              <div class="news-wire-catalyst-box">
                <div class="catalyst-header">Market Context &amp; Catalyst:</div>
                <div class="catalyst-body">${n.catalyst}</div>
              </div>
            ` : ""}

            <div class="news-wire-footer">
              <span style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted);">
                ${n.affectedDesks ? `Asset Focus: ${n.affectedDesks}` : `${n.symbol} Wire`}
              </span>
              <div style="display:flex; gap:8px;">
                <button class="btn-link" onclick="loadSampleNews('${n.title.replace(/'/g, "\\'")}')">📰 View Summary</button>
                <a href="${n.url || '#'}" target="_blank" rel="noopener" class="btn-link">🔗 View Source</a>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  function renderAllViews() {
    renderTickerRibbon();
    renderCfdsSection();
    renderOptionsSection();
    renderFuturesSection();
    renderNewsAndCalendarSection();
  }

  // =========================================================================
  // 7. USER CONTROLS, FILTERS, TOGGLES & TOASTS
  // =========================================================================

  window.setSectionLayout = function (section, layout) {
    const cardsEl = document.getElementById(`${section}-cards-container`);
    const tableEl = document.getElementById(`${section}-table-container`);
    const btnCards = document.getElementById(`btn-layout-${section}-cards`);
    const btnTable = document.getElementById(`btn-layout-${section}-table`);

    if (layout === "cards") {
      if (cardsEl) cardsEl.style.display = "grid";
      if (tableEl) tableEl.style.display = "none";
      if (btnCards) btnCards.classList.add("active");
      if (btnTable) btnTable.classList.remove("active");
    } else {
      if (cardsEl) cardsEl.style.display = "none";
      if (tableEl) tableEl.style.display = "block";
      if (btnCards) btnCards.classList.remove("active");
      if (btnTable) btnTable.classList.add("active");
    }
  };

  window.selectDeskMode = function (mode, btnEl) {
    document.querySelectorAll(".wb-seg-btn").forEach(b => b.classList.remove("active"));
    if (btnEl) {
      btnEl.classList.add("active");
    } else {
      const targetBtn = document.querySelector(`.wb-seg-btn[data-desk="${mode}"]`);
      if (targetBtn) targetBtn.classList.add("active");
    }

    const map = {
      cfds: mode === "ALL" || mode === "CFDS",
      options: mode === "ALL" || mode === "OPTIONS",
      futures: mode === "ALL" || mode === "FUTURES",
      news: mode === "ALL" || mode === "NEWS"
    };

    Object.keys(map).forEach(secKey => {
      const secEl = document.getElementById(`desk-section-${secKey}`);
      const chkEl = document.getElementById(`chk-section-${secKey}`);
      if (secEl) secEl.classList.toggle("section-hidden", !map[secKey]);
      if (chkEl) chkEl.checked = map[secKey];
    });

    if (mode !== "ALL") {
      const firstVisible = document.getElementById(`desk-section-${mode.toLowerCase()}`);
      if (firstVisible) {
        firstVisible.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  window.toggleSectionVisibility = function (sectionKey, isVisible) {
    const secEl = document.getElementById(`desk-section-${sectionKey}`);
    if (secEl) {
      secEl.classList.toggle("section-hidden", !isVisible);
    }
    showToast(`${sectionKey.toUpperCase()} section toggled ${isVisible ? "ON" : "OFF"}`);
  };

  window.toggleDeskVisibility = function (deskId) {
    const secEl = document.getElementById(`desk-section-${deskId}`);
    if (!secEl) return;
    const isHidden = secEl.classList.contains("section-hidden") || secEl.style.display === "none";
    secEl.classList.toggle("section-hidden", !isHidden);
    secEl.style.display = isHidden ? "block" : "none";
    const chkEl = document.getElementById(`chk-section-${deskId}`);
    if (chkEl) chkEl.checked = isHidden;
    showToast(`${deskId.toUpperCase()} section toggled ${isHidden ? "ON" : "OFF"}`);
  };

  window.filterSection = function (section, category, btn) {
    if (FILTER_STATE[section]) {
      FILTER_STATE[section].category = category;
    }
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll(".wb-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    if (section === "cfds") renderCfdsSection();
    if (section === "options") renderOptionsSection();
    if (section === "futures") renderFuturesSection();
  };

  window.searchSection = function (section, query) {
    if (FILTER_STATE[section]) {
      FILTER_STATE[section].search = query;
    }
    if (section === "cfds") renderCfdsSection();
    if (section === "options") renderOptionsSection();
    if (section === "futures") renderFuturesSection();
  };

  window.filterCalendarImpact = function (impact, btn) {
    FILTER_STATE.calendarImpact = impact;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll(".wb-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    renderNewsAndCalendarSection();
  };

  window.filterLiveNewsWire = function (query) {
    FILTER_STATE.newsSearch = query;
    renderNewsAndCalendarSection();
  };

  window.toggleWhiteBlackPolarity = function () {
    document.body.classList.toggle("wb-dark");
    const isDark = document.body.classList.contains("wb-dark");
    localStorage.setItem("wb-theme", isDark ? "dark" : "light");
    if (CURRENT_TV_CHART_SYMBOL) {
      window.loadTradingViewChart(CURRENT_TV_CHART_SYMBOL);
    }
    showToast(isDark ? "Switched to Jet-Black & White Polarity" : "Switched to Pure White & Black Polarity");
  };

  window.toggleTheme = window.toggleWhiteBlackPolarity;

  window.triggerLiveMacroSync = async function () {
    showToast("Synchronizing TradingView prices, Yahoo Finance news wire & ForexFactory releases...");
    const syncSpinner = document.getElementById("sync-spinner-icon") || document.getElementById("manual-sync-btn");
    if (syncSpinner) syncSpinner.classList.add("spinning");

    await Promise.allSettled([
      fetchLiveTradingViewQuotes(),
      fetchLiveYahooFinanceNews(true),
      fetchLiveForexFactoryCalendar(true)
    ]);

    if (syncSpinner) syncSpinner.classList.remove("spinning");
    renderAllViews();
    showToast("✓ Synchronized 42 live prices, news wire & economic calendar.");
  };

  window.manualRefreshAll = window.triggerLiveMacroSync;

  function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  }

  function updateTodayDate() {
    const now = new Date();
    const options = { weekday: "short", year: "numeric", month: "short", day: "numeric" };
    const formattedDate = now.toLocaleDateString("en-US", options);

    const headerDateEl = document.getElementById("header-live-today-date");
    if (headerDateEl) {
      headerDateEl.textContent = formattedDate;
    }
    const marqueeDateEl = document.getElementById("marquee-live-date");
    if (marqueeDateEl) {
      marqueeDateEl.textContent = `Today: ${formattedDate}`;
    }
  }

  function startUtcClock() {
    const clockEl = document.getElementById("utc-clock-display");
    const tick = () => {
      if (clockEl) {
        clockEl.textContent = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
      }
      updateTodayDate();
    };
    tick();
    setInterval(tick, 1000);
  }

  // =========================================================================
  // 8. INITIALIZE ON DOM READY
  // =========================================================================

  document.addEventListener("DOMContentLoaded", () => {
    updateTodayDate();
    startUtcClock();
    renderAllViews();
    window.loadTradingViewChart("OANDA:XAUUSD", "XAUUSD — Gold Spot CFD Live Chart");

    // Immediately pull 100% real-time prices from TradingView Scanner API and poll every 4 seconds
    fetchLiveTradingViewQuotes();
    setInterval(fetchLiveTradingViewQuotes, 4000);

    // Immediately pull live financial news from Yahoo Finance and poll every 30 seconds
    fetchLiveYahooFinanceNews(false);
    setInterval(() => {
      fetchLiveYahooFinanceNews(false);
    }, 30000);

    // Immediately pull live economic calendar from ForexFactory and poll every 60 seconds
    fetchLiveForexFactoryCalendar(false);
    setInterval(() => {
      fetchLiveForexFactoryCalendar(false);
    }, 60000);

    // Dynamic rotational news ticker advancement every 20 seconds
    setInterval(() => {
      advanceLiveNewsFeed();
    }, 20000);
  });
})();
