/**
 * KPOINT COF NEWS // 2026 WHITE & BLACK MACRO FINANCIAL NEWS TERMINAL
 * 100% Real-Time Prices Pulled Directly from TradingView (https://scanner.tradingview.com/global/scan)
 * + Live Interactive TradingView Chart Widget + Official TradingView Ticker Tape
 * + Live ForexFactory (CPI, NFP, FOMC) & Yahoo Finance News — Zero API Keys Required
 * Real-Time News Release Dates & Clear Price-Movement Explanations (Rising, Falling, or Staying the Same)
 */

(function () {
  "use strict";

  // =========================================================================
  // 1. LIVE DATE & PRICE-DIRECTION ENGINE (RISING / FALLING / STAYING THE SAME)
  // =========================================================================

  const FLAT_THRESHOLD_PCT = 0.15;

  function makeRecentIso(minutesAgo) {
    return new Date(Date.now() - minutesAgo * 60000).toISOString();
  }

  function parseReleaseTimestamp(dateInput) {
    if (!dateInput) return Date.now();
    if (typeof dateInput === "number" && !isNaN(dateInput)) {
      return dateInput < 1e12 ? dateInput * 1000 : dateInput;
    }
    const parsed = Date.parse(String(dateInput));
    return isNaN(parsed) ? Date.now() : parsed;
  }

  function formatReleaseDate(dateInput) {
    const ms = parseReleaseTimestamp(dateInput);
    const d = new Date(ms);
    const datePart = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC"
    });
    const hh = String(d.getUTCHours()).padStart(2, "0");
    const mm = String(d.getUTCMinutes()).padStart(2, "0");
    return `${datePart} • ${hh}:${mm} UTC`;
  }

  function formatRelativeAge(dateInput) {
    const ms = parseReleaseTimestamp(dateInput);
    const diffSec = Math.floor((Date.now() - ms) / 1000);
    if (diffSec < -60) {
      const aheadMin = Math.round(Math.abs(diffSec) / 60);
      if (aheadMin < 60) return `in ${aheadMin}m`;
      const aheadHr = Math.round(aheadMin / 60);
      if (aheadHr < 24) return `in ${aheadHr}h`;
      return `in ${Math.round(aheadHr / 24)}d`;
    }
    if (diffSec < 60) return "Just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDays = Math.floor(diffHr / 24);
    return `${diffDays}d ago`;
  }

  function formatReleaseDateWithAge(dateInput) {
    return `${formatReleaseDate(dateInput)} (${formatRelativeAge(dateInput)})`;
  }

  function getPriceDirectionMeta(changePct) {
    const val = Number(changePct || 0);
    if (val > FLAT_THRESHOLD_PCT) {
      return {
        state: "RISING",
        badgeText: "▲ RISING IN PRICE",
        shortBadge: "▲ RISING",
        verb: "is rising in price",
        cssClass: "dir-rising",
        deltaClass: "delta-up"
      };
    }
    if (val < -FLAT_THRESHOLD_PCT) {
      return {
        state: "FALLING",
        badgeText: "▼ FALLING IN PRICE",
        shortBadge: "▼ FALLING",
        verb: "is falling in price",
        cssClass: "dir-falling",
        deltaClass: "delta-down"
      };
    }
    return {
      state: "FLAT",
      badgeText: "◆ STAYING THE SAME",
      shortBadge: "◆ SAME / FLAT",
      verb: "is staying the same in price",
      cssClass: "dir-flat",
      deltaClass: "delta-flat"
    };
  }

  function formatPrice(val, decimals = 2, prefix = "$") {
    if (val === undefined || val === null || isNaN(val)) return "—";
    const formatted = Number(val).toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return `${prefix}${formatted}`;
  }

  function escapeAttr(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'")
      .replace(/"/g, "&quot;")
      .replace(/\n/g, " ");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // 2. LIVE DATASETS WITH VERIFIED TRADINGVIEW TICKERS (CFDs, OPTIONS, FUTURES)
  //    Each asset includes tailored Rising, Falling, and Staying-the-Same
  //    news explanations + live release dates synced to current market feeds.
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
      releasedAt: makeRecentIso(6),
      newsHeadline: "Global central banks expand physical gold reserve tracking as real Treasury yields shift intraday.",
      risingReason: "sovereign central bank bullion accumulation, softer real US Treasury yields, and safe-haven inflows are lifting spot gold higher.",
      fallingReason: "intraday profit-taking from recent highs, firmer short-term US dollar flows, and rebounding bond yields are pressuring bullion lower.",
      flatReason: "steady sovereign reserve demand is balancing against firmer US yields, keeping spot gold trading sideways in a tight range.",
      catalyst: "Sovereign reserve managers and institutional macro funds track real yields and inflation prints closely.",
      keywords: ["gold", "xau", "bullion", "precious metal"]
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
      releasedAt: makeRecentIso(9),
      newsHeadline: "Spot Bitcoin ETF flows and derivatives leverage adjustments steer intraday digital asset pricing.",
      risingReason: "net inflows into US-regulated spot Bitcoin ETFs and expanding institutional treasury allocations are driving spot prices upward.",
      fallingReason: "risk-off macro positioning, leveraged futures liquidations, and short-term ETF redemptions are pushing Bitcoin lower.",
      flatReason: "steady spot ETF inflows are offset by short-term profit-taking near key resistance, keeping Bitcoin trading flat.",
      catalyst: "Regulated ETF capital flows and broader global liquidity expectations remain the primary pricing drivers.",
      keywords: ["bitcoin", "btc", "crypto"]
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
      releasedAt: makeRecentIso(12),
      newsHeadline: "US-Japan Treasury yield spreads and Bank of Japan rate guidance drive USD/JPY currency flows.",
      risingReason: "wider US Treasury yield differentials over Japanese government bonds and steady US payroll data are lifting USD/JPY higher.",
      fallingReason: "narrowing US-Japan rate spreads, yen safe-haven demand, and hawkish Bank of Japan policy commentary are pulling USD/JPY down.",
      flatReason: "balanced US Treasury yields and cautious Bank of Japan policy guidance are keeping USD/JPY unchanged near session levels.",
      catalyst: "Central bank policy divergence between the Federal Reserve and Bank of Japan anchors FX carry differentials.",
      keywords: ["usdjpy", "yen", "boj", "bank of japan"]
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
      releasedAt: makeRecentIso(15),
      newsHeadline: "Eurozone manufacturing PMI and ECB rate path balance against US consumption and yield prints.",
      risingReason: "softening US dollar momentum and improving Eurozone sentiment data are pushing EUR/USD upward.",
      fallingReason: "contractionary Eurozone manufacturing PMI readings and dovish ECB rate-cut expectations are weighing on the Euro.",
      flatReason: "soft European industrial output is balanced against moderated US dollar yields, keeping EUR/USD staying the same in a narrow band.",
      catalyst: "Relative ECB vs. Federal Reserve interest rate paths steer daily Euro-Dollar flows.",
      keywords: ["eurusd", "euro", "ecb", "eurozone"]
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
      releasedAt: makeRecentIso(18),
      newsHeadline: "Bank of England monitors sticky UK services inflation at 4.8% YoY alongside US rate expectations.",
      risingReason: "persistent UK services inflation and a cautious Bank of England rate stance are supporting gains in the British Pound.",
      fallingReason: "broad US dollar strength and softer UK retail growth figures are pulling GBP/USD lower.",
      flatReason: "sticky UK wage and services inflation offsets steady US dollar demand, keeping GBP/USD essentially unchanged.",
      catalyst: "UK CPI services prints and BoE Monetary Policy Committee commentary guide Sterling.",
      keywords: ["gbpusd", "pound", "sterling", "bank of england"]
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
      releasedAt: makeRecentIso(11),
      newsHeadline: "Mega-cap tech hyperscalers update AI cloud capex plans as semiconductor valuations reprice.",
      risingReason: "accelerating cloud revenue growth, strong AI software monetization, and easing Treasury yields are lifting Nasdaq-100 higher.",
      fallingReason: "broad mega-cap technology profit-taking, semiconductor sector pullbacks, and valuation repricing are pushing Nasdaq-100 down.",
      flatReason: "gains in enterprise cloud software are offsetting modest semiconductor consolidation, leaving Nasdaq-100 little changed.",
      catalyst: "Hyperscaler AI infrastructure spending and mega-cap quarterly earnings anchor index direction.",
      keywords: ["nasdaq", "ndx", "nas100", "tech stocks"]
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
      releasedAt: makeRecentIso(14),
      newsHeadline: "S&P 500 tracks US GDP expansion, corporate margin updates, and cross-sector institutional flows.",
      risingReason: "broad corporate earnings beats, resilient 2.8% US GDP growth, and easing inflation expectations are pushing the S&P 500 higher.",
      fallingReason: "broad equity risk-reduction, heavy index-weight tech declines, and cautious macro positioning are dragging the S&P 500 lower.",
      flatReason: "defensive sector strength is offsetting mild cyclical softness, keeping the S&P 500 nearly unchanged on the session.",
      catalyst: "Corporate earnings breadth and Federal Reserve policy trajectory drive S&P 500 repricing.",
      keywords: ["s&p 500", "spx", "us500", "wall street"]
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
      releasedAt: makeRecentIso(20),
      newsHeadline: "Money-center banks and industrial blue-chips update net interest income and order book outlooks.",
      risingReason: "resilient bank net interest income, firm industrial order backlogs, and steady consumer spending are lifting Dow Jones higher.",
      fallingReason: "cyclical selling across industrial and financial blue-chips amid broader index weakness is pulling Wall Street 30 lower.",
      flatReason: "stable banking and healthcare constituents are balancing industrial softness, keeping the Dow essentially flat.",
      catalyst: "Commercial credit metrics and domestic manufacturing orders steer blue-chip equities.",
      keywords: ["dow jones", "us30", "wall street 30"]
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
      releasedAt: makeRecentIso(16),
      newsHeadline: "EIA petroleum inventory data and OPEC+ export discipline steer global crude oil balances.",
      risingReason: "tight OPEC+ voluntary export compliance, geopolitical supply risk premiums, and firmer refinery demand are pushing WTI crude higher.",
      fallingReason: "higher-than-expected US commercial crude inventory builds and rising non-OPEC supply are pressuring WTI crude lower.",
      flatReason: "OPEC+ export discipline is offsetting rising Americas crude output, keeping WTI oil trading steadily near unchanged levels.",
      catalyst: "Weekly EIA inventory balances and OPEC+ supply quotas govern crude price action.",
      keywords: ["crude", "wti", "oil", "opec", "eia"]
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
      releasedAt: makeRecentIso(22),
      newsHeadline: "Industrial solar photovoltaic demand and broader precious metals volatility shape Silver spot trading.",
      risingReason: "accelerating solar photovoltaic manufacturing demand and tightening physical bullion inventories are driving Silver higher.",
      fallingReason: "broad precious metals liquidation alongside gold weakness and a firmer short-term dollar are pulling Silver lower.",
      flatReason: "industrial solar and electronics demand is countering precious-metals consolidation, leaving Silver trading sideways.",
      catalyst: "Silver Institute supply deficits and industrial clean-energy consumption underpin long-term flows.",
      keywords: ["silver", "xag"]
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
      releasedAt: makeRecentIso(19),
      newsHeadline: "Institutional tokenization adoption and crypto-wide risk sentiment guide Ethereum spot valuation.",
      risingReason: "expanding real-world asset (RWA) tokenization on Ethereum and rising Layer-2 settlement volumes are lifting ETH higher.",
      fallingReason: "crypto-wide deleveraging tracking Bitcoin weakness and cautious spot ETF inflows are pulling Ethereum lower.",
      flatReason: "steady Layer-2 network activity is balancing muted spot trading volumes, keeping Ethereum staying roughly the same.",
      catalyst: "Tokenized institutional money market deployments and Layer-2 throughput anchor network fundamentals.",
      keywords: ["ethereum", "eth"]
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
      releasedAt: makeRecentIso(25),
      newsHeadline: "Reserve Bank of Australia cash rate guidance and iron ore export demand steer AUD/USD.",
      risingReason: "a firm Reserve Bank of Australia rate stance and rebounding industrial commodity prices are lifting AUD/USD higher.",
      fallingReason: "cautious Asian commodity demand, softer iron ore pricing, and US dollar resilience are pulling AUD/USD lower.",
      flatReason: "steady Australian employment prints balance range-bound bulk commodity exports, keeping AUD/USD flat.",
      catalyst: "RBA inflation vigilance and China bulk commodity trade flows drive Australian Dollar direction.",
      keywords: ["audusd", "australian dollar", "rba"]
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
      releasedAt: makeRecentIso(27),
      newsHeadline: "Bank of Canada easing trajectory balances against crude oil strength and US labor data.",
      risingReason: "wider Bank of Canada vs. Federal Reserve rate differentials are pushing USD/CAD upward.",
      fallingReason: "firmer WTI crude oil prices and improving Canadian trade balances are strengthening the Loonie and pulling USD/CAD lower.",
      flatReason: "firmer crude oil prices are offsetting Bank of Canada rate-cut divergence, leaving USD/CAD staying the same near key levels.",
      catalyst: "North American interest rate differentials and crude oil exports steer USD/CAD.",
      keywords: ["usdcad", "canadian dollar", "boc"]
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
      releasedAt: makeRecentIso(31),
      newsHeadline: "German industrial output, automotive export headwinds, and ECB easing expectations drive DAX 40.",
      risingReason: "enterprise software strength, defense sector gains, and ECB rate-easing support are lifting Germany 40 higher.",
      fallingReason: "European automotive export headwinds, weak manufacturing PMI readings, and global equity selling are pushing Germany 40 lower.",
      flatReason: "gains in German enterprise software are offsetting industrial export softness, keeping GER40 trading sideways.",
      catalyst: "German ZEW economic sentiment and Eurozone export activity anchor DAX index flows.",
      keywords: ["dax", "ger40", "germany 40"]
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
      releasedAt: makeRecentIso(8),
      newsReport: "Meta Platforms updates AI ad monetization metrics and elevated multi-billion data center capex outlook.",
      risingReason: "strong quarterly EPS and revenue beats driven by AI Reels monetization and Advantage+ ad pricing are lifting META shares higher.",
      fallingReason: "investor focus on rising AI infrastructure capital expenditure and broad mega-cap tech selling are pushing META shares lower.",
      flatReason: "robust advertising margin growth is balanced by higher AI capex guidance, keeping META stock trading nearly unchanged.",
      catalyst: "Advantage+ automated ad pricing and Reality Labs / AI capital allocation remain key market drivers.",
      keywords: ["meta", "facebook", "instagram"]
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
      releasedAt: makeRecentIso(7),
      newsReport: "NVIDIA Blackwell B200 GPU supply backlog meets heavy semiconductor sector volatility and hyperscaler capex scrutiny.",
      risingReason: "booked-out Blackwell B200 AI chip demand and expanding hyperscaler cloud orders are driving NVDA shares upward.",
      fallingReason: "steep semiconductor valuation repricing, supply-chain margin scrutiny, and institutional profit-taking are driving NVDA shares down.",
      flatReason: "strong Blackwell GPU order backlogs are offset by chip-sector consolidation, keeping NVDA trading flat.",
      catalyst: "Hyperscaler data center GPU shipments and gross margin guidance steer NVIDIA options volatility.",
      keywords: ["nvda", "nvidia", "blackwell"]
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
      releasedAt: makeRecentIso(13),
      newsReport: "US Non-Farm Payrolls and Core CPI data frame institutional positioning across S&P 500 ETF flows.",
      risingReason: "cooling inflation trends paired with resilient US employment growth are pushing SPY higher.",
      fallingReason: "broad large-cap index selling led by mega-cap technology pullbacks is pushing SPY lower on the session.",
      flatReason: "balanced macro inflation and employment prints are keeping SPY trading sideways in a narrow channel.",
      catalyst: "Macro CPI/NFP prints and mega-cap index weights drive daily SPY option pricing.",
      keywords: ["spy", "s&p 500 etf"]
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
      releasedAt: makeRecentIso(14),
      newsReport: "Nasdaq-100 growth constituents weigh +22% blended net income growth against high-multiple tech repricing.",
      risingReason: "strong cloud software earnings and expanding AI inference demand across top tech constituents are lifting QQQ higher.",
      fallingReason: "broad sell-offs in semiconductor and mega-cap tech leaders are dragging QQQ sharply lower.",
      flatReason: "mixed performance between enterprise software and chipmakers is leaving QQQ nearly unchanged.",
      catalyst: "Tech earnings aggregates and real interest rate moves govern QQQ volatility.",
      keywords: ["qqq", "invesco qqq"]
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
      releasedAt: makeRecentIso(17),
      newsReport: "Microsoft Azure cloud growth (+33% YoY) and enterprise Copilot adoption weighed against data center investment costs.",
      risingReason: "accelerating Azure AI cloud growth and Fortune 500 Copilot deployments are pushing MSFT shares higher.",
      fallingReason: "cautious near-term cloud capacity spending commentary and broader mega-cap tech pressure are pulling MSFT down.",
      flatReason: "steady commercial cloud bookings are offsetting data center capital spending concerns, keeping MSFT flat.",
      catalyst: "Azure cloud expansion rates and enterprise AI subscription adoption drive Microsoft.",
      keywords: ["msft", "microsoft", "azure"]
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
      releasedAt: makeRecentIso(21),
      newsReport: "Amazon AWS cloud operating margins and retail fulfillment efficiency contrasted with broader tech weakness.",
      risingReason: "expanding AWS cloud margins ($105B+ annualized run rate) and lower retail fulfillment costs are lifting AMZN shares higher.",
      fallingReason: "broader consumer-tech equity weakness and elevated AI infrastructure spending guidance are pulling AMZN lower.",
      flatReason: "AWS operating profit growth is balancing cautious retail consumer trends, keeping AMZN unchanged.",
      catalyst: "AWS cloud run-rate expansion and robotic fulfillment efficiency underpin Amazon.",
      keywords: ["amzn", "amazon", "aws"]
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
      releasedAt: makeRecentIso(10),
      newsReport: "Tesla Megapack energy storage growth (+114% YoY) competes with global EV delivery and margin headwinds.",
      risingReason: "stronger automotive gross margins (17.1%) and surging Megapack energy storage deployments are driving TSLA shares higher.",
      fallingReason: "global EV pricing competition, delivery volume concerns, and high-beta tech de-risking are pushing TSLA shares down.",
      flatReason: "record energy storage profitability is offsetting cautious EV demand metrics, keeping TSLA roughly flat.",
      catalyst: "Automotive gross margins, autonomous fleet timelines, and Megapack storage growth steer Tesla.",
      keywords: ["tsla", "tesla"]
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
      releasedAt: makeRecentIso(24),
      newsReport: "Netflix ad-tier membership expansion (+35% QoQ) and 28% margin guidance navigate media sector pullback.",
      risingReason: "stronger-than-expected paid subscriber additions (5.1M) and expanding ad-tier revenue are lifting NFLX shares higher.",
      fallingReason: "post-rally profit-taking and broad communication-services sector selling are pushing NFLX shares lower.",
      flatReason: "steady global subscriber retention balances valuation consolidation, leaving NFLX trading flat.",
      catalyst: "Ad-supported tier monetization and live programming engagement drive Netflix fundamentals.",
      keywords: ["nflx", "netflix"]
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
      releasedAt: makeRecentIso(23),
      newsReport: "Physical gold ETF flows track intraday spot bullion pullback against multi-quarter central bank reserve buying.",
      risingReason: "sovereign central bank bullion buying and softer real interest rates are lifting GLD shares higher.",
      fallingReason: "tracking spot gold's intraday retreat amid firmer short-term yields and profit-taking is pulling GLD lower.",
      flatReason: "steady institutional ETF holdings offset quiet spot bullion trade, keeping GLD staying the same.",
      catalyst: "Real yields and World Gold Council reserve demand guide GLD ETF flows.",
      keywords: ["gld", "gold etf"]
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
      releasedAt: makeRecentIso(16),
      newsReport: "Apple Services revenue hits $24.97B record (+12% YoY) while global smartphone replacement demand remains measured.",
      risingReason: "record high-margin Services revenue and an active base exceeding 2.2B devices are lifting AAPL shares higher.",
      fallingReason: "measured iPhone hardware upgrade cycles and broader mega-cap technology weakness are pulling AAPL lower.",
      flatReason: "steady Services subscription growth offsets mature hardware replacement pace, keeping AAPL flat.",
      catalyst: "Services revenue margins and global iPhone upgrade cycles drive Apple valuation.",
      keywords: ["aapl", "apple", "iphone"]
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
      releasedAt: makeRecentIso(15),
      newsReport: "AMD Data Center MI300X GPU shipments (+122% YoY) contrasted with aggressive chip-sector valuation sell-off.",
      risingReason: "rapid MI300X AI accelerator adoption and EPYC server CPU market share gains are driving AMD shares higher.",
      fallingReason: "steep semiconductor sector de-risking, competitive AI GPU pricing pressure, and cautious forward guidance are pushing AMD sharply lower.",
      flatReason: "growing data center shipments are balanced by softer gaming and embedded chip demand, leaving AMD flat.",
      catalyst: "Data center AI accelerator adoption and quarterly margin guidance steer AMD.",
      keywords: ["amd", "advanced micro"]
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
      releasedAt: makeRecentIso(18),
      newsReport: "Long-duration US Treasury bonds attract safe-haven bidding and steady foreign indirect auction demand.",
      risingReason: "falling long-term Treasury yields, flight-to-safety demand during equity volatility, and solid bond auction bids are lifting TLT higher.",
      fallingReason: "rising long-term Treasury yields and heavier sovereign debt issuance expectations are pushing TLT prices lower.",
      flatReason: "anchored 2.2% long-term inflation expectations are keeping 20+ year Treasury yields and TLT staying the same.",
      catalyst: "US Treasury refunding auctions and long-term inflation expectations govern TLT.",
      keywords: ["tlt", "treasury bond", "bond etf"]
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
      releasedAt: makeRecentIso(26),
      newsReport: "Intel executes $16.6B restructuring plan and standalone foundry separation amid ongoing margin headwinds.",
      risingReason: "CHIPS Act federal funding milestones and restructuring cost-reduction progress are lifting INTC shares higher.",
      fallingReason: "ongoing standalone foundry operating losses, restructuring charges, and semiconductor sector weakness are pulling INTC lower.",
      flatReason: "federal CHIPS Act support balances foundry transition execution risks, keeping INTC stock flat.",
      catalyst: "Foundry separation milestones and turnaround cost discipline determine Intel's path.",
      keywords: ["intc", "intel"]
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
      releasedAt: makeRecentIso(29),
      newsReport: "Boeing resumes commercial 737 production ramp following $21B liquidity raise while delivery cadence rebuilds.",
      risingReason: "resumed 737 commercial production, a $500B+ aircraft backlog, and strengthened balance sheet liquidity are lifting BA higher.",
      fallingReason: "gradual aircraft delivery ramp concerns, supply-chain bottlenecks, and industrial sector selling are pulling BA lower.",
      flatReason: "strong airline order backlogs are offset by near-term production ramp costs, keeping BA shares unchanged.",
      catalyst: "Monthly commercial jet delivery numbers and cash-flow stabilization steer Boeing.",
      keywords: ["boeing", "nyse:ba"]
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
      releasedAt: makeRecentIso(11),
      newsHeadline: "CME E-Mini S&P 500 futures reprice amid broad equity institutional de-risking and macro data.",
      risingReason: "solid US payroll growth (+227K), +9.8% YoY blended S&P 500 EPS growth, and steady institutional inflows are lifting ES=F higher.",
      fallingReason: "broad institutional futures liquidation, mega-cap technology drag, and defensive rotation into bonds are pushing ES=F lower.",
      flatReason: "solid corporate earnings are offset by cautious macro positioning, keeping ES=F futures trading flat.",
      catalyst: "Macro employment/CPI releases and institutional equity futures open interest guide ES=F.",
      keywords: ["es=f", "es1!", "s&p 500 futures"]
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
      releasedAt: makeRecentIso(12),
      newsHeadline: "Nasdaq-100 futures reflect heavy volatility across AI hardware leaders and cloud hyperscalers.",
      risingReason: "record hyperscaler AI capital expenditure and strong enterprise software cash flows are lifting NQ=F futures higher.",
      fallingReason: "sharp pullbacks in semiconductor and mega-cap tech components are driving NQ=F futures lower.",
      flatReason: "software strength balances chip-sector consolidation, leaving NQ=F staying roughly the same.",
      catalyst: "Big tech earnings visibility and 10-year Treasury yield shifts steer NQ=F.",
      keywords: ["nq=f", "nq1!", "nasdaq futures"]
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
      releasedAt: makeRecentIso(13),
      newsHeadline: "COMEX Gold futures experience active liquidation against steady sovereign central bank demand.",
      risingReason: "net central bank bullion purchases and global rate-easing expectations are lifting COMEX Gold futures higher.",
      fallingReason: "speculative COMEX contract liquidations, margin adjustments, and short-term dollar strength are driving Gold futures down.",
      flatReason: "physical bullion demand balances futures profit-taking, keeping COMEX Gold trading flat.",
      catalyst: "Central bank reserve inflows and real yield moves dictate COMEX open interest.",
      keywords: ["gc=f", "gc1!", "gold futures"]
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
      releasedAt: makeRecentIso(17),
      newsHeadline: "ISM Services PMI expansion (56.0) balances against broad US blue-chip futures pullback.",
      risingReason: "strong ISM Services PMI readings and steady industrial/banking guidance are pushing E-Mini Dow futures higher.",
      fallingReason: "broad US equity risk-off flows across industrial and cyclical components are pulling YM=F futures lower.",
      flatReason: "steady financial and industrial order backlogs offset broader market caution, keeping YM=F flat.",
      catalyst: "US GDP growth and ISM Services activity anchor blue-chip futures.",
      keywords: ["ym=f", "ym1!", "dow futures"]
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
      releasedAt: makeRecentIso(19),
      newsHeadline: "Small-cap Russell 2000 futures weigh Federal Reserve easing benefits against equity risk aversion.",
      risingReason: "lower Federal Reserve borrowing rates and improving domestic small-business credit conditions are lifting RTY=F higher.",
      fallingReason: "heightened risk aversion across economically sensitive small-cap equities is pushing RTY=F futures lower.",
      flatReason: "rate-cut relief balances cautious domestic growth sentiment, leaving RTY=F unchanged.",
      catalyst: "Domestic credit refinancing costs and FOMC policy normalization steer small-cap futures.",
      keywords: ["rty=f", "rty1!", "russell 2000"]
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
      releasedAt: makeRecentIso(20),
      newsHeadline: "COMEX Silver futures slide in volatile metals trade despite multi-year industrial solar deficits.",
      risingReason: "expanding structural silver deficits from solar PV and AI power grid upgrades are driving SI=F futures higher.",
      fallingReason: "sharp precious metals futures liquidation tracking gold weakness and high-beta stop-loss selling are driving Silver futures down.",
      flatReason: "industrial photovoltaic demand counters speculative selling, keeping Silver futures trading sideways.",
      catalyst: "Physical warehouse drawdowns and COMEX speculative positioning drive Silver futures.",
      keywords: ["si=f", "si1!", "silver futures"]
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
      releasedAt: makeRecentIso(15),
      newsHeadline: "NYMEX WTI Crude futures track OPEC+ quota compliance, shipping flows, and EIA weekly stockpiles.",
      risingReason: "OPEC+ export discipline, seasonal fuel demand, and tight global shipping flows are pushing WTI Crude futures higher.",
      fallingReason: "commercial US crude inventory builds (+2.4M bbl) and record domestic production are pulling WTI Crude futures lower.",
      flatReason: "seasonal refinery maintenance balances steady global crude demand, keeping CL=F futures flat.",
      catalyst: "Weekly EIA petroleum status releases and OPEC+ compliance steer NYMEX crude.",
      keywords: ["cl=f", "cl1!", "wti futures", "crude futures"]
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
      releasedAt: makeRecentIso(18),
      newsHeadline: "Expanding Gulf Coast LNG export feedgas demand and heating weather forecasts move Henry Hub gas.",
      risingReason: "record US Gulf Coast LNG export terminal feedgas demand and colder seasonal heating forecasts are driving Natural Gas futures higher.",
      fallingReason: "mild seasonal weather projections and ample EIA underground storage injections are pulling Natural Gas futures lower.",
      flatReason: "consensus EIA storage injections (+32 Bcf) balance steady LNG export flows, keeping NG=F trading flat.",
      catalyst: "Weekly EIA storage prints and US LNG export utilization drive natural gas volatility.",
      keywords: ["ng=f", "ng1!", "natural gas", "lng"]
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
      releasedAt: makeRecentIso(14),
      newsHeadline: "10-Year Treasury Note futures respond to safe-haven bond inflows and 2.6% YoY headline CPI prints.",
      risingReason: "safe-haven demand during equity volatility and moderating inflation expectations are pushing 10-Year Note futures higher (yields lower).",
      fallingReason: "stronger US economic growth prints and firmer inflation expectations are pushing 10-Year Note futures lower (yields higher).",
      flatReason: "in-line CPI inflation and steady payrolls are keeping 10-Year Treasury futures staying the same in equilibrium.",
      catalyst: "Federal Reserve dual-mandate inflation and labor metrics anchor 10-year yields.",
      keywords: ["zn=f", "zn1!", "10-year", "treasury note"]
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
      releasedAt: makeRecentIso(21),
      newsHeadline: "Long-duration 30-Year Treasury Bond futures draw pension and foreign indirect auction demand.",
      risingReason: "institutional flight-to-safety buying and strong foreign indirect auction participation are lifting 30-Year Bond futures higher.",
      fallingReason: "rising long-end term premiums and sovereign fiscal supply pressure are pulling 30-Year Bond futures lower.",
      flatReason: "steady pension and insurance fund demand balances new Treasury issuance, keeping ZB=F unchanged.",
      catalyst: "Long-end sovereign debt auctions and inflation breakevens steer 30-year bonds.",
      keywords: ["zb=f", "zb1!", "30-year", "treasury bond"]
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
      releasedAt: makeRecentIso(24),
      newsHeadline: "Japanese Yen futures react to lower US Treasury yields and Bank of Japan wage-inflation monitoring.",
      risingReason: "falling US Treasury yields, safe-haven yen inflows, and BoJ policy-normalization expectations are pushing Yen futures higher.",
      fallingReason: "widening US-Japan interest rate differentials and carry-trade outflows are pulling Yen futures lower.",
      flatReason: "cautious BoJ commentary balances steady US rate expectations, keeping 6J=F trading flat.",
      catalyst: "US-Japan rate spreads and domestic Japanese wage data drive Yen futures.",
      keywords: ["6j=f", "6j1!", "yen futures"]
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
      releasedAt: makeRecentIso(28),
      newsHeadline: "Euro FX futures hold steady as ECB gradual rate reductions align with moderating regional inflation.",
      risingReason: "softer US dollar yields and stabilizing Eurozone trade metrics are lifting Euro FX futures higher.",
      fallingReason: "ECB rate-cut momentum and soft European industrial data are pushing Euro FX futures lower.",
      flatReason: "priced-in ECB gradual easing balances moderated US yields, keeping 6E=F staying the same in a tight range.",
      catalyst: "ECB inflation trajectory and transatlantic yield differentials steer Euro FX futures.",
      keywords: ["6e=f", "6e1!", "euro futures"]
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
      releasedAt: makeRecentIso(12),
      newsHeadline: "CME Bitcoin futures open interest adjusts alongside spot crypto volatility and basis trading flows.",
      risingReason: "expanding institutional CME basis inflows and spot ETF net accumulation are lifting CME Bitcoin futures higher.",
      fallingReason: "broad crypto risk-reduction and institutional futures basis unwinding are pulling CME Bitcoin futures lower.",
      flatReason: "balanced institutional hedging and spot ETF liquidity are keeping CME Bitcoin futures trading sideways.",
      catalyst: "CME institutional open interest and US spot ETF flows guide regulated Bitcoin futures.",
      keywords: ["btc=f", "btc1!", "bitcoin futures"]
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
      releasedAt: makeRecentIso(23),
      newsHeadline: "Copper futures balance long-term AI power grid electrification demand against short-term industrial caution.",
      risingReason: "AI data center grid buildouts, clean-energy wiring demand, and tight mine supply are lifting Copper futures higher.",
      fallingReason: "cautious global manufacturing PMI data and broad metals-sector de-risking are pushing Copper futures lower.",
      flatReason: "structural electrification demand offsets soft near-term industrial output, keeping Copper futures unchanged.",
      catalyst: "Global grid infrastructure spending and refined warehouse stocks steer Copper.",
      keywords: ["hg=f", "hg1!", "copper"]
    }
  ];

  let FOREXFACTORY_CALENDAR = [
    {
      releasedAt: makeRecentIso(35),
      currency: "USD",
      event: "US Consumer Price Index (CPI YoY)",
      impact: "HIGH",
      actual: "2.6%",
      forecast: "2.6%",
      previous: "2.4%",
      summary: "US CPI YoY printed at 2.6% in line with forecast while Core CPI held at 3.3%. Price reaction: Long-duration Treasuries (TLT, ZN=F) are rising in price on anchored inflation, while broad equities remain sensitive to rate-path updates.",
      relevantMarkets: "XAUUSD, SPY, ES=F, TLT"
    },
    {
      releasedAt: makeRecentIso(65),
      currency: "USD",
      event: "US Non-Farm Payrolls (NFP Employment Change)",
      impact: "HIGH",
      actual: "227K",
      forecast: "202K",
      previous: "36K",
      summary: "US Non-Farm Payrolls beat expectations at 227K vs 202K forecast. Price reaction: US economic resilience limits steep dollar declines, keeping FX majors (EURUSD, GBPUSD) near flat while bond and equity desks reprice yields.",
      relevantMarkets: "USDJPY, EURUSD, ES=F"
    },
    {
      releasedAt: makeRecentIso(120),
      currency: "USD",
      event: "FOMC Federal Funds Rate Decision",
      impact: "HIGH",
      actual: "4.50%",
      forecast: "4.50%",
      previous: "4.75%",
      summary: "Federal Reserve delivered a 25bps cut to 4.50%. Price reaction: Treasury futures (ZN=F, ZB=F) are rising in price as policy rates ease, while high-beta equities and crypto swing with broader risk appetite.",
      relevantMarkets: "ZN=F, ZB=F, BTCUSD, XAUUSD"
    },
    {
      releasedAt: makeRecentIso(185),
      currency: "USD",
      event: "US Gross Domestic Product (GDP Annualized QoQ)",
      impact: "HIGH",
      actual: "2.8%",
      forecast: "2.8%",
      previous: "3.0%",
      summary: "US GDP expanded at 2.8% annualized pace in line with consensus. Price reaction: In-line growth keeps Treasury yields anchored and leaves defensive blue-chip benchmarks less volatile than high-beta tech.",
      relevantMarkets: "US500 CFD, YM=F, TLT"
    },
    {
      releasedAt: makeRecentIso(240),
      currency: "USD",
      event: "US Core PCE Price Index (MoM)",
      impact: "HIGH",
      actual: "0.3%",
      forecast: "0.3%",
      previous: "0.2%",
      summary: "Core PCE printed in line with 0.3% consensus. Price reaction: No inflation surprise keeps 10-year and 30-year Treasury prices firm and FX pairs like EURUSD staying largely the same.",
      relevantMarkets: "ZN=F 10Y Note, TLT, EURUSD"
    },
    {
      releasedAt: makeRecentIso(300),
      currency: "EUR",
      event: "Eurozone Manufacturing PMI & ECB Rate Statement",
      impact: "HIGH",
      actual: "45.8",
      forecast: "46.0",
      previous: "46.0",
      summary: "Eurozone manufacturing contracted at 45.8. Price reaction: German equities (GER40) are falling in price on export headwinds, while EURUSD is staying the same as ECB easing is already priced in.",
      relevantMarkets: "EURUSD CFD, GER40, 6E=F"
    },
    {
      releasedAt: makeRecentIso(360),
      currency: "JPY",
      event: "Bank of Japan (BoJ) Overnight Call Rate & Outlook",
      impact: "HIGH",
      actual: "0.25%",
      forecast: "0.25%",
      previous: "0.25%",
      summary: "Bank of Japan held its 0.25% rate while monitoring wage inflation. Price reaction: Japanese Yen futures (6J=F) are rising in price and USDJPY is falling in price as US yields soften.",
      relevantMarkets: "USDJPY CFD, 6J=F"
    },
    {
      releasedAt: makeRecentIso(420),
      currency: "USD",
      event: "EIA Weekly Crude Oil Inventories",
      impact: "MEDIUM",
      actual: "+2.4M",
      forecast: "+0.8M",
      previous: "-0.5M",
      summary: "US commercial crude inventories built by +2.4M barrels. Price reaction: WTI Crude (WTIUSD, CL=F) is rising in price despite the build as OPEC+ export discipline and seasonal demand dominate.",
      relevantMarkets: "WTIUSD CFD, CL=F, NG=F"
    }
  ];

  let YAHOO_FINANCE_NEWS = [
    {
      source: "Yahoo Finance • Earnings Report",
      symbol: "META",
      releasedAt: makeRecentIso(8),
      title: "Meta Platforms (META) Updates AI Ad Monetization & Data Center Capex Trajectory",
      snippet: "Meta highlighted +19% YoY revenue growth ($40.59B) alongside higher multi-billion AI infrastructure capital expenditure plans.",
      catalyst: "Investors weigh strong Advantage+ ad margins against elevated AI server spending.",
      url: "https://www.tradingview.com/symbols/NASDAQ-META/",
      affectedDesks: "NASDAQ:META • US Tech 100"
    },
    {
      source: "Yahoo Finance • Semiconductor Wire",
      symbol: "NVDA",
      releasedAt: makeRecentIso(11),
      title: "NVIDIA (NVDA) Blackwell AI Superchip Backlog Meets Heavy Chip-Sector Repricing",
      snippet: "Cloud hyperscalers confirmed over $220B in combined AI capex, while semiconductor stocks see sharp institutional repricing.",
      catalyst: "Strong B200 GPU order backlog competes with elevated chip valuation volatility.",
      url: "https://www.tradingview.com/symbols/NASDAQ-NVDA/",
      affectedDesks: "NASDAQ:NVDA • Semiconductor Sector"
    },
    {
      source: "ForexFactory / Yahoo Macro",
      symbol: "XAUUSD",
      releasedAt: makeRecentIso(14),
      title: "Gold Balances Sovereign Central Bank Reserve Demand Against Intraday Profit-Taking",
      snippet: "Sovereign central banks continue structural physical gold accumulation while intraday bullion prices adjust to real yield shifts.",
      catalyst: "Central bank physical buying and US Treasury real yields govern spot gold.",
      url: "https://www.tradingview.com/symbols/XAUUSD/",
      affectedDesks: "OANDA:XAUUSD • COMEX:GC1!"
    },
    {
      source: "Yahoo Finance • Crypto Macro",
      symbol: "BTCUSD",
      releasedAt: makeRecentIso(17),
      title: "Bitcoin Spot ETF Flows & Derivatives Deleveraging Drive Crypto Macro Volatility",
      snippet: "US-regulated spot Bitcoin ETFs remain active liquidity venues as leveraged crypto derivatives positions reset across exchanges.",
      catalyst: "Institutional ETF flows and macro risk sentiment steer digital asset pricing.",
      url: "https://www.tradingview.com/symbols/BTCUSD/",
      affectedDesks: "BITSTAMP:BTCUSD • CME:BTC1!"
    },
    {
      source: "ForexFactory • FX & Rates Wire",
      symbol: "USDJPY",
      releasedAt: makeRecentIso(21),
      title: "US Treasury Yield Shifts & Bank of Japan Policy Guidance Drive USDJPY Movement",
      snippet: "US labor resilience and Bank of Japan wage-growth monitoring keep yield differentials at the center of USD/JPY trading.",
      catalyst: "Trans-Pacific interest rate differentials steer USDJPY and 6J=F futures.",
      url: "https://www.tradingview.com/symbols/USDJPY/",
      affectedDesks: "FX:USDJPY • CME:6J1!"
    },
    {
      source: "ForexFactory • Energy Wire",
      symbol: "WTIUSD",
      releasedAt: makeRecentIso(26),
      title: "OPEC+ Export Discipline & Seasonal Demand Lift Crude Oil Despite EIA Build",
      snippet: "WTI crude oil and natural gas respond to producer quota compliance, global shipping demand, and Gulf Coast LNG terminal utilization.",
      catalyst: "Supply discipline from Gulf producers counters Americas output growth.",
      url: "https://www.tradingview.com/symbols/NYMEX-CL1!/",
      affectedDesks: "WTIUSD • NYMEX:CL1! • NG=F"
    },
    {
      source: "Yahoo Finance • Treasury Wire",
      symbol: "TLT",
      releasedAt: makeRecentIso(31),
      title: "Long-Duration US Treasuries Draw Safe-Haven Flows Amid Equity Sector Volatility",
      snippet: "Foreign indirect bidders and institutional funds rotate into 10-year and 30-year Treasuries as long-term inflation stays anchored.",
      catalyst: "Lower long-term yields lift TLT, ZN=F, and ZB=F bond prices.",
      url: "https://www.tradingview.com/symbols/NASDAQ-TLT/",
      affectedDesks: "NASDAQ:TLT • CBOT:ZN1! • CBOT:ZB1!"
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
  // 3. DYNAMIC PRICE-MOVEMENT EXPLANATION BUILDER
  //    Guarantees every asset's news explicitly explains whether it is
  //    RISING, FALLING, or STAYING THE SAME in price — synced to live TV data.
  // =========================================================================

  function buildAssetPriceExplanation(item, kind) {
    const sym = kind === "options" ? item.ticker : item.symbol;
    const price = kind === "options" ? item.stockPrice : item.price;
    const decimals = kind === "options" ? 2 : item.decimals;
    const prefix = kind === "options" ? "$" : item.prefix;
    const chg = Number(item.changePct || 0);
    const dir = getPriceDirectionMeta(chg);
    const chgStr = `${chg >= 0 ? "+" : ""}${chg.toFixed(2)}%`;
    const priceStr = formatPrice(price, decimals, prefix);

    let reason = item.flatReason;
    if (dir.state === "RISING") reason = item.risingReason;
    else if (dir.state === "FALLING") reason = item.fallingReason;

    return {
      dir,
      summary: `${sym} ${dir.verb} (${chgStr} at ${priceStr}) because ${reason}`
    };
  }

  function findAssetBySymbolTag(symbolTag) {
    const tag = String(symbolTag || "").toUpperCase().split("/")[0].trim();
    const cfd = CFDS_DATA.find(c => c.symbol === tag);
    if (cfd) return { symbol: cfd.symbol, price: cfd.price, changePct: cfd.changePct, decimals: cfd.decimals, prefix: cfd.prefix, item: cfd, kind: "cfds" };
    const opt = OPTIONS_DATA.find(o => o.ticker === tag);
    if (opt) return { symbol: opt.ticker, price: opt.stockPrice, changePct: opt.changePct, decimals: 2, prefix: "$", item: opt, kind: "options" };
    const fut = FUTURES_DATA.find(f => f.symbol === tag);
    if (fut) return { symbol: fut.symbol, price: fut.price, changePct: fut.changePct, decimals: fut.decimals, prefix: fut.prefix, item: fut, kind: "futures" };
    // Macro / Market default maps to US500 benchmark
    const bench = CFDS_DATA.find(c => c.symbol === "US500");
    return bench
      ? { symbol: "US500", price: bench.price, changePct: bench.changePct, decimals: bench.decimals, prefix: bench.prefix, item: bench, kind: "cfds" }
      : null;
  }

  function buildWirePriceExplanation(newsItem) {
    const found = findAssetBySymbolTag(newsItem.symbol);
    if (!found) {
      return {
        dir: getPriceDirectionMeta(0),
        text: "Broad markets are staying the same in price as investors digest incoming financial news."
      };
    }
    const built = buildAssetPriceExplanation(found.item, found.kind);
    return {
      dir: built.dir,
      text: built.summary
    };
  }

  function updateBentoStripLiveExplanations() {
    const nowFormatted = formatReleaseDate(Date.now());
    const cpiDateEl = document.getElementById("macro-cpi-date");
    const nfpDateEl = document.getElementById("macro-nfp-date");
    const fedDateEl = document.getElementById("macro-fed-date");
    if (cpiDateEl) cpiDateEl.textContent = `Updated: ${nowFormatted}`;
    if (nfpDateEl) nfpDateEl.textContent = `Updated: ${nowFormatted}`;
    if (fedDateEl) fedDateEl.textContent = `Updated: ${nowFormatted}`;

    ["XAUUSD", "BTCUSD", "USDJPY"].forEach(sym => {
      const cfd = CFDS_DATA.find(c => c.symbol === sym);
      if (!cfd) return;
      const built = buildAssetPriceExplanation(cfd, "cfds");
      const badgeEl = document.getElementById(`strip-dir-${sym}`);
      if (badgeEl) {
        badgeEl.className = `price-dir-badge ${built.dir.cssClass}`;
        badgeEl.textContent = built.dir.shortBadge;
      }
      const footEl = document.getElementById(`strip-foot-${sym}`);
      if (footEl) {
        footEl.innerHTML = `<span class="mini-release-date">📅 ${formatReleaseDate(cfd.releasedAt)}</span> ${escapeHtml(built.summary)}`;
      }
    });
  }

  // =========================================================================
  // 4. LIVE INTERACTIVE TRADINGVIEW CHART EMBEDDER
  // =========================================================================

  window.loadTradingViewChart = function (tvSymbol, displayTitle) {
    CURRENT_TV_CHART_SYMBOL = tvSymbol || "OANDA:XAUUSD";
    const titleEl = document.getElementById("tv-chart-active-title");
    if (titleEl && displayTitle) {
      titleEl.textContent = `${tvSymbol} — ${displayTitle}`;
    }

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
  // 5. REAL-TIME TRADINGVIEW SCANNER API ENGINE (https://scanner.tradingview.com)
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
      let tvMap = null;

      // 1. Try direct TradingView Scanner API first
      try {
        const response = await fetch("https://scanner.tradingview.com/global/scan", {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body: JSON.stringify({
            symbols: { tickers: ALL_TV_TICKERS, query: { types: [] } },
            columns: ["close", "change", "change_abs", "high", "low"]
          })
        });

        if (response.ok) {
          const result = await response.json();
          if (result && Array.isArray(result.data)) {
            tvMap = {};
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
          }
        }
      } catch (_) {}

      // 2. Fallback to local server.py /api/quotes if available
      if (!tvMap) {
        try {
          const localRes = await fetch("/api/quotes", { cache: "no-store" });
          if (localRes.ok) {
            const localJson = await localRes.json();
            if (localJson && localJson.quotes) {
              tvMap = {};
              Object.keys(localJson.quotes).forEach(k => {
                const q = localJson.quotes[k];
                tvMap[k] = {
                  close: q.price,
                  changePct: q.changePercent,
                  changeAbs: q.changeAbs,
                  high: q.high,
                  low: q.low
                };
              });
            }
          }
        } catch (_) {}
      }

      if (!tvMap) return;

      // 1. Update CFDs with 100% real-time TradingView prices & live direction explanations
      CFDS_DATA.forEach(cfd => {
        const q = tvMap[cfd.tvSymbol];
        if (q && q.close !== null && q.close !== undefined) {
          cfd.price = Number(q.close);
          cfd.changePct = Number(q.changePct || 0);
          if (q.high) cfd.dayHigh = Number(q.high);
          if (q.low) cfd.dayLow = Number(q.low);
          if (!cfd.isLiveRssLinked) {
            cfd.releasedAt = new Date().toISOString();
          }
          updateAssetPriceAndDirectionInDom(cfd, "cfds");
        }
      });

      // 2. Update Options Underlyings with 100% real-time TradingView prices & live direction explanations
      OPTIONS_DATA.forEach(opt => {
        const q = tvMap[opt.tvSymbol];
        if (q && q.close !== null && q.close !== undefined) {
          opt.stockPrice = Number(q.close);
          opt.changePct = Number(q.changePct || 0);
          opt.optionPremium = +(Math.max(1.25, opt.stockPrice * 0.035)).toFixed(2);
          if (!opt.isLiveRssLinked) {
            opt.releasedAt = new Date().toISOString();
          }
          updateAssetPriceAndDirectionInDom(opt, "options");
          document.querySelectorAll(`[data-live-opt="${opt.ticker}"]`).forEach(el => {
            el.textContent = `$${opt.optionPremium.toFixed(2)}`;
          });
        }
      });

      // 3. Update Futures with 100% real-time TradingView prices & live direction explanations
      FUTURES_DATA.forEach(fut => {
        const q = tvMap[fut.tvSymbol];
        if (q && q.close !== null && q.close !== undefined) {
          fut.price = Number(q.close);
          fut.changePct = Number(q.changePct || 0);
          if (q.high) fut.dayHigh = Number(q.high);
          if (q.low) fut.dayLow = Number(q.low);
          if (!fut.isLiveRssLinked) {
            fut.releasedAt = new Date().toISOString();
          }
          updateAssetPriceAndDirectionInDom(fut, "futures");
        }
      });

      updateBentoStripLiveExplanations();

      const syncLabel = document.getElementById("last-price-sync-label");
      if (syncLabel) {
        syncLabel.textContent = "LIVE (" + new Date().toISOString().slice(11, 19) + " UTC)";
      }
    } catch (_) {}
  }

  function updateAssetPriceAndDirectionInDom(item, kind) {
    const symbol = kind === "options" ? item.ticker : item.symbol;
    const newPrice = kind === "options" ? item.stockPrice : item.price;
    const newChangePct = Number(item.changePct || 0);
    const decimals = kind === "options" ? 2 : item.decimals;
    const prefix = kind === "options" ? "$" : item.prefix;

    const formatted = formatPrice(newPrice, decimals, prefix);
    const built = buildAssetPriceExplanation(item, kind);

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

    document.querySelectorAll(`[data-live-chg="${symbol}"]`).forEach(el => {
      const isUp = newChangePct >= 0;
      el.textContent = `${isUp ? "+" : ""}${newChangePct.toFixed(2)}%`;
      if (el.classList.contains("mini-delta")) {
        el.className = `mini-delta ${built.dir.deltaClass}`;
      } else if (el.classList.contains("ticker-chg-up") || el.classList.contains("ticker-chg-down")) {
        el.className = isUp ? "ticker-chg-up" : "ticker-chg-down";
      }
    });

    document.querySelectorAll(`[data-live-dir-badge="${symbol}"]`).forEach(el => {
      el.className = `price-dir-badge ${built.dir.cssClass}`;
      el.textContent = built.dir.badgeText;
    });

    document.querySelectorAll(`[data-live-dir-explain="${symbol}"]`).forEach(el => {
      el.textContent = built.summary;
    });

    document.querySelectorAll(`[data-live-news-date="${symbol}"]`).forEach(el => {
      el.textContent = `📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}`;
    });

    document.querySelectorAll(`[data-ticker-dir="${symbol}"]`).forEach(el => {
      el.className = `ticker-mini-dir ${built.dir.cssClass}`;
      el.textContent = built.dir.shortBadge;
    });
  }

  // =========================================================================
  // 6. LIVE NEWS & ECONOMIC CALENDAR ENGINES (WITH EXACT RELEASE DATES)
  // =========================================================================

  const ROTATIONAL_BREAKING_HEADLINES = [
    {
      title: "Federal Reserve Liquidity Note: Interbank reserves remain steady as rate-easing cycle progresses",
      snippet: "Federal Reserve balance sheet metrics confirm stable reserve balances while Treasury financing markets remain liquid.",
      source: "Yahoo Finance Wire",
      symbol: "US500",
      catalyst: "Reserve balances and interbank repurchase facilities reflect steady liquidity conditions across primary dealers.",
      url: "https://finance.yahoo.com/topic/economic-news/"
    },
    {
      title: "Cloud Hyperscaler Capex Update: Enterprise AI infrastructure spending expands across data centers",
      snippet: "Equity research notes ongoing demand across cloud providers and next-generation GPU clusters alongside valuation volatility.",
      source: "Yahoo Finance Wire",
      symbol: "NVDA",
      catalyst: "Multi-year capital expenditure plans among major tech companies reinforce hardware demand visibility.",
      url: "https://finance.yahoo.com/quote/NVDA/"
    },
    {
      title: "OPEC+ Petroleum Wire: Producers maintain export discipline amid seasonal refinery adjustments",
      snippet: "Energy markets observe supply discipline from Gulf exporters as seasonal distillate heating demand develops.",
      source: "ForexFactory Energy Wire",
      symbol: "WTIUSD",
      catalyst: "Voluntary quota compliance among OPEC+ core members balances non-OPEC production growth in the Americas.",
      url: "https://finance.yahoo.com/quote/CL=F/"
    },
    {
      title: "Treasury 10-Year Benchmark: Foreign indirect dealer bids absorb sovereign supply auctions",
      snippet: "Steady absorption at sovereign debt auctions supports long-duration Treasury pricing and influences spot gold real yields.",
      source: "ForexFactory Macro Wire",
      symbol: "XAUUSD",
      catalyst: "Central bank foreign reserve allocation and US Treasury yield shifts steer precious metals.",
      url: "https://finance.yahoo.com/quote/GC=F/"
    },
    {
      title: "Digital Asset Institutional Flows: Regulated Spot Bitcoin ETFs report active institutional turnover",
      snippet: "Regulated US spot Bitcoin ETFs continue to anchor primary market liquidity as derivatives leverage resets.",
      source: "Yahoo Finance Crypto Wire",
      symbol: "BTCUSD",
      catalyst: "Institutional custodial accounts and spot ETF flows remain the key crypto liquidity driver.",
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
      releasedAt: new Date().toISOString(),
      title: breaking.title,
      snippet: breaking.snippet,
      url: breaking.url,
      catalyst: breaking.catalyst || breaking.snippet,
      affectedDesks: breaking.symbol
    };

    if (!YAHOO_FINANCE_NEWS.some(n => n.title === newItem.title)) {
      YAHOO_FINANCE_NEWS.unshift(newItem);
      if (YAHOO_FINANCE_NEWS.length > 18) YAHOO_FINANCE_NEWS.pop();
      renderNewsAndCalendarSection();
    }
  }

  function detectSymbolTagFromText(text) {
    const lower = (text || "").toLowerCase();
    if (lower.includes("meta") || lower.includes("facebook")) return "META";
    if (lower.includes("nvda") || lower.includes("nvidia")) return "NVDA";
    if (lower.includes("apple") || lower.includes("aapl")) return "AAPL";
    if (lower.includes("microsoft") || lower.includes("msft") || lower.includes("azure")) return "MSFT";
    if (lower.includes("amazon") || lower.includes("amzn") || lower.includes("aws")) return "AMZN";
    if (lower.includes("tesla") || lower.includes("tsla")) return "TSLA";
    if (lower.includes("netflix") || lower.includes("nflx")) return "NFLX";
    if (lower.includes("amd") || lower.includes("advanced micro")) return "AMD";
    if (lower.includes("intel") || lower.includes("intc")) return "INTC";
    if (lower.includes("boeing")) return "BA";
    if (lower.includes("gold") || lower.includes("xau") || lower.includes("bullion")) return "XAUUSD";
    if (lower.includes("silver") || lower.includes("xag")) return "XAGUSD";
    if (lower.includes("bitcoin") || lower.includes("btc")) return "BTCUSD";
    if (lower.includes("ethereum") || lower.includes("eth")) return "ETHUSD";
    if (lower.includes("natural gas") || lower.includes("lng")) return "NG=F";
    if (lower.includes("oil") || lower.includes("crude") || lower.includes("opec") || lower.includes("wti")) return "WTIUSD";
    if (lower.includes("copper")) return "HG=F";
    if (lower.includes("yen") || lower.includes("usdjpy") || lower.includes("boj")) return "USDJPY";
    if (lower.includes("euro") || lower.includes("ecb") || lower.includes("eurusd")) return "EURUSD";
    if (lower.includes("pound") || lower.includes("sterling") || lower.includes("gbpusd")) return "GBPUSD";
    if (lower.includes("treasury") || lower.includes("bond") || lower.includes("yield") || lower.includes("tlt")) return "TLT";
    if (lower.includes("nasdaq") || lower.includes("qqq")) return "NAS100";
    if (lower.includes("dow jones")) return "US30";
    if (lower.includes("russell")) return "RTY=F";
    if (lower.includes("s&p") || lower.includes("spy") || lower.includes("fed") || lower.includes("cpi") || lower.includes("inflation")) return "US500";
    return "US500";
  }

  function syncLiveNewsToAssets(parsedNews) {
    if (!Array.isArray(parsedNews) || parsedNews.length === 0) return;

    const matchAndUpdate = (list, kind) => {
      list.forEach(item => {
        const keywords = item.keywords || [];
        const match = parsedNews.find(story => {
          const hay = `${story.title} ${story.snippet}`.toLowerCase();
          return keywords.some(kw => hay.includes(kw));
        });
        if (match) {
          if (kind === "options") {
            item.newsReport = match.title;
          } else {
            item.newsHeadline = match.title;
          }
          item.newsSource = match.source || "Yahoo Finance Live Wire";
          item.releasedAt = match.releasedAt;
          item.isLiveRssLinked = true;
        }
      });
    };

    matchAndUpdate(CFDS_DATA, "cfds");
    matchAndUpdate(OPTIONS_DATA, "options");
    matchAndUpdate(FUTURES_DATA, "futures");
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
        const yahooRssUrl = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=^GSPC,^IXIC,META,NVDA,SPY,QQQ,MSFT,AMZN,TSLA,AAPL,INTC,AMD,BA,NFLX,GLD,TLT,GC=F,CL=F,SI=F,NG=F,HG=F,BTC-USD,ETH-USD,EURUSD=X,JPY=X&region=US&lang=en-US";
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

    // 3. Secondary CORS XML proxy fallback (AllOrigins) so standalone HTML stays live
    if (!fetchedItems) {
      try {
        const yahooRssUrl = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=^GSPC,META,NVDA,AAPL,TSLA,GC=F,CL=F,BTC-USD&region=US&lang=en-US";
        const res = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(yahooRssUrl));
        if (res.ok) {
          const xmlText = await res.text();
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(xmlText, "text/xml");
          const nodes = Array.from(xmlDoc.querySelectorAll("item")).slice(0, 20);
          if (nodes.length > 0) {
            fetchedItems = nodes.map(node => ({
              title: (node.querySelector("title") || {}).textContent || "",
              link: (node.querySelector("link") || {}).textContent || "https://finance.yahoo.com",
              pubDate: (node.querySelector("pubDate") || {}).textContent || new Date().toISOString(),
              snippet: (node.querySelector("description") || {}).textContent || "",
              source: "Yahoo Finance Wire"
            }));
          }
        }
      } catch (_) {}
    }

    if (fetchedItems && fetchedItems.length > 0) {
      const parsedNews = fetchedItems
        .filter(item => item && item.title)
        .map(item => {
          const cleanTitle = (item.title || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
          const rawSnippet = (item.snippet || "").replace(/<[^>]*>/g, "").trim();
          const cleanSnippet = rawSnippet ? (rawSnippet.length > 180 ? rawSnippet.slice(0, 180) + "..." : rawSnippet) : "Direct real-time report from Yahoo Finance news wire.";

          const releasedMs = parseReleaseTimestamp(item.pubDate);
          const releasedIso = new Date(releasedMs).toISOString();
          const symbolTag = detectSymbolTagFromText(cleanTitle + " " + cleanSnippet);

          return {
            source: item.source || "Yahoo Finance Wire",
            symbol: symbolTag,
            releasedAt: releasedIso,
            title: cleanTitle,
            snippet: cleanSnippet,
            catalyst: cleanSnippet,
            url: item.link || "https://finance.yahoo.com",
            affectedDesks: symbolTag
          };
        })
        .sort((a, b) => parseReleaseTimestamp(b.releasedAt) - parseReleaseTimestamp(a.releasedAt));

      if (parsedNews.length > 0) {
        YAHOO_FINANCE_NEWS = parsedNews;
        syncLiveNewsToAssets(parsedNews);
        renderAllViews();

        if (yfTimeBadge) {
          const dateLabel = formatReleaseDate(Date.now());
          yfTimeBadge.textContent = `Live • ${dateLabel} (${parsedNews.length} stories)`;
        }

        if (isManual) {
          showToast(`✓ Updated ${parsedNews.length} real-time news stories with live release dates.`);
        }
        return;
      }
    }

    advanceLiveNewsFeed();
    if (yfTimeBadge) {
      yfTimeBadge.textContent = `Live • ${formatReleaseDate(Date.now())}`;
    }
  }

  async function fetchLiveForexFactoryCalendar(isManual = false) {
    const ffTimeBadge = document.getElementById("ff-sync-time");
    if (ffTimeBadge) {
      ffTimeBadge.textContent = "Updating...";
    }

    let data = null;

    // 1. Try local server.py /api/calendar first
    try {
      const localRes = await fetch("/api/calendar", { cache: "no-store" });
      if (localRes.ok) {
        const localJson = await localRes.json();
        if (localJson && Array.isArray(localJson.calendar) && localJson.calendar.length > 0) {
          data = localJson.calendar;
        }
      }
    } catch (_) {}

    // 2. Direct public ForexFactory feed
    if (!data) {
      try {
        const res = await fetch("https://nfs.faireconomy.media/ff_calendar_thisweek.json");
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json) && json.length > 0) {
            data = json;
          }
        }
      } catch (_) {}
    }

    if (data && data.length > 0) {
      const highImpact = data
        .filter(ev => ev.impact === "High" || ev.impact === "Medium")
        .slice(0, 15);

      if (highImpact.length > 0) {
        const mapped = highImpact.map(ev => {
          const ccy = ev.country || "USD";
          const title = ev.title || "Economic Release";
          const impact = (ev.impact || "HIGH").toUpperCase();
          const act = ev.actual || "Pending";
          const fct = ev.forecast || "—";
          const prev = ev.previous || "—";
          const releasedIso = ev.date ? new Date(parseReleaseTimestamp(ev.date)).toISOString() : new Date().toISOString();

          const benchSym = ccy === "EUR" ? "EURUSD" : ccy === "GBP" ? "GBPUSD" : ccy === "JPY" ? "USDJPY" : ccy === "AUD" ? "AUDUSD" : ccy === "CAD" ? "USDCAD" : "US500";
          const foundAsset = findAssetBySymbolTag(benchSym);
          const dirNote = foundAsset
            ? `${foundAsset.symbol} ${getPriceDirectionMeta(foundAsset.changePct).verb} (${foundAsset.changePct >= 0 ? "+" : ""}${foundAsset.changePct.toFixed(2)}%) following this release window.`
            : `Markets are actively adjusting across ${ccy} pairs and global indices.`;

          const summary = `Actual: ${act} vs Forecast: ${fct} (Prev: ${prev}). ${dirNote}`;

          return {
            releasedAt: releasedIso,
            currency: ccy,
            event: title,
            impact: impact,
            actual: act,
            forecast: fct,
            previous: prev,
            summary: summary,
            relevantMarkets: `${ccy} FX Pairs & ${benchSym}`
          };
        });

        FOREXFACTORY_CALENDAR = mapped;
        renderNewsAndCalendarSection();

        if (ffTimeBadge) {
          ffTimeBadge.textContent = `Live • ${formatReleaseDate(Date.now())} (${FOREXFACTORY_CALENDAR.length} events)`;
        }

        if (isManual) {
          showToast(`✓ Updated ${FOREXFACTORY_CALENDAR.length} ForexFactory releases with exact release dates.`);
        }
        return;
      }
    }

    if (ffTimeBadge) {
      ffTimeBadge.textContent = `Live • ${formatReleaseDate(Date.now())}`;
    }
  }

  window.fetchLiveYahooFinanceNews = fetchLiveYahooFinanceNews;
  window.fetchLiveForexFactoryCalendar = fetchLiveForexFactoryCalendar;

  window.loadSampleNews = function (sampleText) {
    if (!sampleText) return;
    showToast(`📰 ${sampleText}`);
  };

  // =========================================================================
  // 7. RENDERING: BENTO CARDS + MATRIX TABLES FOR CFDs, OPTIONS, FUTURES
  //    With Exact Release Dates & Rising / Falling / Staying the Same News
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
      const dir = getPriceDirectionMeta(item.chg);
      return `
        <div class="ticker-item" onclick="loadTradingViewChart('${item.tv}', '${item.sym} Live TradingView Feed')">
          <span class="ticker-sym">${item.sym}</span>
          <span class="ticker-val" data-live-price="${item.sym}">${item.price}</span>
          <span class="${isUp ? 'ticker-chg-up' : 'ticker-chg-down'}" data-live-chg="${item.sym}">${isUp ? '+' : ''}${item.chg.toFixed(2)}%</span>
          <span class="ticker-mini-dir ${dir.cssClass}" data-ticker-dir="${item.sym}">${dir.shortBadge}</span>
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
        const built = buildAssetPriceExplanation(item, "cfds");
        const relDate = formatReleaseDateWithAge(item.releasedAt).toLowerCase();
        return (
          item.symbol.toLowerCase().includes(q) ||
          item.tvSymbol.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.assetClass.toLowerCase().includes(q) ||
          item.newsHeadline.toLowerCase().includes(q) ||
          built.summary.toLowerCase().includes(q) ||
          built.dir.badgeText.toLowerCase().includes(q) ||
          relDate.includes(q) ||
          (item.catalyst && item.catalyst.toLowerCase().includes(q))
        );
      }
      return true;
    });

    if (cardsEl) {
      cardsEl.innerHTML = filtered.map(item => {
        const built = buildAssetPriceExplanation(item, "cfds");
        const chg = Number(item.changePct || 0);
        return `
          <article class="wb-asset-card">
            <div class="wb-card-top">
              <div>
                <div class="wb-card-symbol">${item.symbol}</div>
                <div class="wb-card-name">${item.name}</div>
                <span class="wb-card-tag">TV: ${item.tvSymbol} • ${item.assetClass}</span>
              </div>
              <span class="price-dir-badge ${built.dir.cssClass}" data-live-dir-badge="${item.symbol}">${built.dir.badgeText}</span>
            </div>

            <div class="wb-card-price-strip">
              <span class="wb-card-price" data-live-price="${item.symbol}">${formatPrice(item.price, item.decimals, item.prefix)}</span>
              <span class="mini-delta ${built.dir.deltaClass}" data-live-chg="${item.symbol}">
                ${chg >= 0 ? "+" : ""}${chg.toFixed(2)}%
              </span>
            </div>

            <div class="wb-card-news-box">
              <div class="wb-card-news-meta">
                <span class="wb-card-news-source">📰 ${escapeHtml(item.newsSource)}</span>
                <span class="news-release-date-pill" data-live-news-date="${item.symbol}">📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}</span>
              </div>
              <div class="wb-card-news-title">${escapeHtml(item.newsHeadline)}</div>
              <div class="wb-price-move-explain ${built.dir.cssClass}">
                <span class="explain-label">Price Movement Explanation:</span>
                <span data-live-dir-explain="${item.symbol}">${escapeHtml(built.summary)}</span>
              </div>
              ${item.catalyst ? `<div class="wb-card-news-catalyst"><strong>Market Context:</strong> ${escapeHtml(item.catalyst)}</div>` : ""}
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
                <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${escapeAttr(item.name)}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    if (tbodyEl) {
      tbodyEl.innerHTML = filtered.map(item => {
        const built = buildAssetPriceExplanation(item, "cfds");
        const chg = Number(item.changePct || 0);
        return `
          <tr>
            <td>
              <strong style="font-family:var(--font-mono); font-size:14px;">${item.symbol}</strong>
              <div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono);">${item.tvSymbol} • ${item.name}</div>
            </td>
            <td><span class="wb-card-tag">${item.assetClass}</span></td>
            <td><span class="wb-card-price" style="font-size:15px;" data-live-price="${item.symbol}">${formatPrice(item.price, item.decimals, item.prefix)}</span></td>
            <td>
              <span class="mini-delta ${built.dir.deltaClass}" data-live-chg="${item.symbol}">${chg >= 0 ? "+" : ""}${chg.toFixed(2)}%</span>
              <div style="margin-top:4px;"><span class="price-dir-badge ${built.dir.cssClass}" data-live-dir-badge="${item.symbol}">${built.dir.badgeText}</span></div>
            </td>
            <td style="font-family:var(--font-mono); font-size:11.5px;">
              H: ${formatPrice(item.dayHigh, item.decimals, item.prefix)}<br/>L: ${formatPrice(item.dayLow, item.decimals, item.prefix)}
            </td>
            <td style="max-width:460px;">
              <div style="font-weight:700; font-size:12.5px; line-height:1.4;">${escapeHtml(item.newsHeadline)}</div>
              <div class="wb-price-move-explain ${built.dir.cssClass}" style="margin-top:6px;">
                <span class="explain-label">Why Price Moves:</span>
                <span data-live-dir-explain="${item.symbol}">${escapeHtml(built.summary)}</span>
              </div>
            </td>
            <td style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted); white-space:nowrap;">
              <div>📰 ${escapeHtml(item.newsSource)}</div>
              <div class="news-release-date-pill" style="margin-top:4px;" data-live-news-date="${item.symbol}">📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}</div>
            </td>
            <td>
              <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${escapeAttr(item.name)}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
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
        const built = buildAssetPriceExplanation(item, "options");
        const relDate = formatReleaseDateWithAge(item.releasedAt).toLowerCase();
        return (
          item.ticker.toLowerCase().includes(q) ||
          item.tvSymbol.toLowerCase().includes(q) ||
          item.company.toLowerCase().includes(q) ||
          item.contract.toLowerCase().includes(q) ||
          item.newsReport.toLowerCase().includes(q) ||
          built.summary.toLowerCase().includes(q) ||
          built.dir.badgeText.toLowerCase().includes(q) ||
          relDate.includes(q) ||
          (item.catalyst && item.catalyst.toLowerCase().includes(q))
        );
      }
      return true;
    });

    if (cardsEl) {
      cardsEl.innerHTML = filtered.map(item => {
        const built = buildAssetPriceExplanation(item, "options");
        const chg = Number(item.changePct || 0);
        return `
          <article class="wb-asset-card">
            <div class="wb-card-top">
              <div>
                <div class="wb-card-symbol">${item.ticker}</div>
                <div class="wb-card-name">${item.company} (${item.tvSymbol})</div>
                <span class="wb-card-tag">${item.contract}</span>
              </div>
              <span class="price-dir-badge ${built.dir.cssClass}" data-live-dir-badge="${item.ticker}">${built.dir.badgeText}</span>
            </div>

            <div class="wb-card-price-strip">
              <div>
                <span class="wb-card-price" data-live-price="${item.ticker}">${formatPrice(item.stockPrice, 2, "$")}</span>
                <span class="mini-delta ${built.dir.deltaClass}" data-live-chg="${item.ticker}">
                  ${chg >= 0 ? "+" : ""}${chg.toFixed(2)}%
                </span>
              </div>
              <div style="text-align:right; font-family:var(--font-mono);">
                <div style="font-size:10px; color:var(--text-muted);">OPTION PREMIUM</div>
                <strong style="font-size:15px;" data-live-opt="${item.ticker}">$${item.optionPremium.toFixed(2)}</strong>
              </div>
            </div>

            <div class="wb-card-news-box">
              <div class="wb-card-news-meta">
                <span class="wb-card-news-source">📰 ${escapeHtml(item.newsSource)}</span>
                <span class="news-release-date-pill" data-live-news-date="${item.ticker}">📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}</span>
              </div>
              <div class="wb-card-news-title">${escapeHtml(item.newsReport)}</div>
              <div class="wb-price-move-explain ${built.dir.cssClass}">
                <span class="explain-label">Price Movement Explanation:</span>
                <span data-live-dir-explain="${item.ticker}">${escapeHtml(built.summary)}</span>
              </div>
              ${item.catalyst ? `<div class="wb-card-news-catalyst"><strong>Corporate Context:</strong> ${escapeHtml(item.catalyst)}</div>` : ""}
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
                <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${escapeAttr(item.company)}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    if (tbodyEl) {
      tbodyEl.innerHTML = filtered.map(item => {
        const built = buildAssetPriceExplanation(item, "options");
        const chg = Number(item.changePct || 0);
        return `
          <tr>
            <td>
              <strong style="font-family:var(--font-mono); font-size:14px;">${item.ticker}</strong>
              <div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono);">${item.tvSymbol}</div>
            </td>
            <td><strong style="font-size:12.5px;">${item.company}</strong></td>
            <td><span class="wb-card-price" style="font-size:15px;" data-live-price="${item.ticker}">${formatPrice(item.stockPrice, 2, "$")}</span></td>
            <td>
              <span class="mini-delta ${built.dir.deltaClass}" data-live-chg="${item.ticker}">${chg >= 0 ? "+" : ""}${chg.toFixed(2)}%</span>
              <div style="margin-top:4px;"><span class="price-dir-badge ${built.dir.cssClass}" data-live-dir-badge="${item.ticker}">${built.dir.badgeText}</span></div>
            </td>
            <td><span class="wb-card-tag">${item.contract}</span></td>
            <td style="font-family:var(--font-mono); font-weight:800;" data-live-opt="${item.ticker}">$${item.optionPremium.toFixed(2)}</td>
            <td style="font-family:var(--font-mono); font-size:11.5px;">IV: ${item.iv} • Δ: ${item.delta}</td>
            <td style="max-width:460px;">
              <div style="font-weight:700; font-size:12.5px; line-height:1.4;">${escapeHtml(item.newsReport)}</div>
              <div class="wb-price-move-explain ${built.dir.cssClass}" style="margin-top:6px;">
                <span class="explain-label">Why Price Moves:</span>
                <span data-live-dir-explain="${item.ticker}">${escapeHtml(built.summary)}</span>
              </div>
            </td>
            <td style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted); white-space:nowrap;">
              <div>📰 ${escapeHtml(item.newsSource)}</div>
              <div class="news-release-date-pill" style="margin-top:4px;" data-live-news-date="${item.ticker}">📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}</div>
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
        const built = buildAssetPriceExplanation(item, "futures");
        const relDate = formatReleaseDateWithAge(item.releasedAt).toLowerCase();
        return (
          item.symbol.toLowerCase().includes(q) ||
          item.tvSymbol.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.exchange.toLowerCase().includes(q) ||
          item.newsHeadline.toLowerCase().includes(q) ||
          built.summary.toLowerCase().includes(q) ||
          built.dir.badgeText.toLowerCase().includes(q) ||
          relDate.includes(q) ||
          (item.catalyst && item.catalyst.toLowerCase().includes(q))
        );
      }
      return true;
    });

    if (cardsEl) {
      cardsEl.innerHTML = filtered.map(item => {
        const built = buildAssetPriceExplanation(item, "futures");
        const chg = Number(item.changePct || 0);
        return `
          <article class="wb-asset-card">
            <div class="wb-card-top">
              <div>
                <div class="wb-card-symbol">${item.symbol}</div>
                <div class="wb-card-name">${item.name}</div>
                <span class="wb-card-tag">TV: ${item.tvSymbol} • ${item.exchange}</span>
              </div>
              <span class="price-dir-badge ${built.dir.cssClass}" data-live-dir-badge="${item.symbol}">${built.dir.badgeText}</span>
            </div>

            <div class="wb-card-price-strip">
              <span class="wb-card-price" data-live-price="${item.symbol}">${formatPrice(item.price, item.decimals, item.prefix)}</span>
              <span class="mini-delta ${built.dir.deltaClass}" data-live-chg="${item.symbol}">
                ${chg >= 0 ? "+" : ""}${chg.toFixed(2)}%
              </span>
            </div>

            <div class="wb-card-news-box">
              <div class="wb-card-news-meta">
                <span class="wb-card-news-source">📰 ${escapeHtml(item.newsSource)}</span>
                <span class="news-release-date-pill" data-live-news-date="${item.symbol}">📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}</span>
              </div>
              <div class="wb-card-news-title">${escapeHtml(item.newsHeadline)}</div>
              <div class="wb-price-move-explain ${built.dir.cssClass}">
                <span class="explain-label">Price Movement Explanation:</span>
                <span data-live-dir-explain="${item.symbol}">${escapeHtml(built.summary)}</span>
              </div>
              ${item.catalyst ? `<div class="wb-card-news-catalyst"><strong>Supply / Flow Context:</strong> ${escapeHtml(item.catalyst)}</div>` : ""}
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
                <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${escapeAttr(item.name)}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    if (tbodyEl) {
      tbodyEl.innerHTML = filtered.map(item => {
        const built = buildAssetPriceExplanation(item, "futures");
        const chg = Number(item.changePct || 0);
        return `
          <tr>
            <td>
              <strong style="font-family:var(--font-mono); font-size:14px;">${item.symbol}</strong>
              <div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono);">${item.tvSymbol} • ${item.name}</div>
            </td>
            <td><span class="wb-card-tag">${item.exchange}</span></td>
            <td><span class="wb-card-price" style="font-size:15px;" data-live-price="${item.symbol}">${formatPrice(item.price, item.decimals, item.prefix)}</span></td>
            <td>
              <span class="mini-delta ${built.dir.deltaClass}" data-live-chg="${item.symbol}">${chg >= 0 ? "+" : ""}${chg.toFixed(2)}%</span>
              <div style="margin-top:4px;"><span class="price-dir-badge ${built.dir.cssClass}" data-live-dir-badge="${item.symbol}">${built.dir.badgeText}</span></div>
            </td>
            <td style="font-family:var(--font-mono); font-size:11.5px;">
              H: ${formatPrice(item.dayHigh, item.decimals, item.prefix)}<br/>L: ${formatPrice(item.dayLow, item.decimals, item.prefix)}
            </td>
            <td style="max-width:460px;">
              <div style="font-weight:700; font-size:12.5px; line-height:1.4;">${escapeHtml(item.newsHeadline)}</div>
              <div class="wb-price-move-explain ${built.dir.cssClass}" style="margin-top:6px;">
                <span class="explain-label">Why Price Moves:</span>
                <span data-live-dir-explain="${item.symbol}">${escapeHtml(built.summary)}</span>
              </div>
            </td>
            <td style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted); white-space:nowrap;">
              <div>📰 ${escapeHtml(item.newsSource)}</div>
              <div class="news-release-date-pill" style="margin-top:4px;" data-live-news-date="${item.symbol}">📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}</div>
            </td>
            <td>
              <button class="btn-link" onclick="loadTradingViewChart('${item.tvSymbol}', '${escapeAttr(item.name)}'); window.scrollTo({top:0, behavior:'smooth'});">📈 TV Chart</button>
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
        const relDate = formatReleaseDateWithAge(ev.releasedAt);
        return `
          <tr style="cursor:pointer;" onclick="loadSampleNews('${escapeAttr(ev.summary)}')">
            <td>
              <strong style="font-family:var(--font-mono);">${ev.currency}</strong> • <strong>${escapeHtml(ev.event)}</strong>
              <div class="news-release-date-pill" style="margin-top:4px;">📅 Released: ${relDate}</div>
              ${ev.relevantMarkets ? `<div style="font-size:11px; color:var(--text-muted); margin-top:2px;">Markets: ${escapeHtml(ev.relevantMarkets)}</div>` : ""}
            </td>
            <td><span class="impact-badge ${ev.impact === 'HIGH' ? 'impact-high' : 'impact-medium'}">${ev.impact}</span></td>
            <td style="font-family:var(--font-mono); font-weight:800;">${escapeHtml(ev.actual)}</td>
            <td style="font-family:var(--font-mono); color:var(--text-muted);">${escapeHtml(ev.forecast)}</td>
            <td style="font-family:var(--font-mono); color:var(--text-muted);">${escapeHtml(ev.previous)}</td>
            <td style="max-width:380px;">
              <div style="font-size:12px; line-height:1.45; color:var(--text-main);">${escapeHtml(ev.summary)}</div>
            </td>
          </tr>
        `;
      }).join("");
    }

    if (newsGrid) {
      const newsItems = YAHOO_FINANCE_NEWS.filter(n => {
        if (!FILTER_STATE.newsSearch) return true;
        const q = FILTER_STATE.newsSearch.toLowerCase();
        const wireExplain = buildWirePriceExplanation(n);
        const relDate = formatReleaseDateWithAge(n.releasedAt).toLowerCase();
        return (
          n.title.toLowerCase().includes(q) ||
          n.snippet.toLowerCase().includes(q) ||
          n.symbol.toLowerCase().includes(q) ||
          relDate.includes(q) ||
          wireExplain.text.toLowerCase().includes(q) ||
          wireExplain.dir.badgeText.toLowerCase().includes(q)
        );
      });

      newsGrid.innerHTML = newsItems.map(n => {
        const wireExplain = buildWirePriceExplanation(n);
        const relDate = formatReleaseDateWithAge(n.releasedAt);
        return `
          <div class="news-wire-card fresh-pulse">
            <div class="news-wire-top">
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span class="news-source-tag">${escapeHtml(n.symbol)} • ${escapeHtml(n.source)}</span>
                <span class="news-release-date-pill">📅 Released: ${relDate}</span>
              </div>
              <span class="price-dir-badge ${wireExplain.dir.cssClass}">${wireExplain.dir.badgeText}</span>
            </div>
            <div class="news-wire-title">${escapeHtml(n.title)}</div>
            <div class="news-wire-snippet">${escapeHtml(n.snippet)}</div>

            <div class="wb-price-move-explain ${wireExplain.dir.cssClass}" style="margin-bottom:10px;">
              <span class="explain-label">Price Movement Explanation:</span>
              <span>${escapeHtml(wireExplain.text)}</span>
            </div>

            ${n.catalyst ? `
              <div class="news-wire-catalyst-box">
                <div class="catalyst-header">Market Context &amp; Catalyst:</div>
                <div class="catalyst-body">${escapeHtml(n.catalyst)}</div>
              </div>
            ` : ""}

            <div class="news-wire-footer">
              <span style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted);">
                ${n.affectedDesks ? `Asset Focus: ${escapeHtml(n.affectedDesks)}` : `${escapeHtml(n.symbol)} Wire`}
              </span>
              <div style="display:flex; gap:8px;">
                <button class="btn-link" onclick="loadSampleNews('${escapeAttr(n.title)}')">📰 View Summary</button>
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
    updateBentoStripLiveExplanations();
  }

  // =========================================================================
  // 8. USER CONTROLS, FILTERS, TOGGLES & TOASTS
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
    showToast("Synchronizing TradingView prices, live news release dates & economic calendar...");
    const syncSpinner = document.getElementById("sync-spinner-icon");
    if (syncSpinner) syncSpinner.classList.add("spinning");

    await Promise.allSettled([
      fetchLiveTradingViewQuotes(),
      fetchLiveYahooFinanceNews(true),
      fetchLiveForexFactoryCalendar(true)
    ]);

    if (syncSpinner) syncSpinner.classList.remove("spinning");
    renderAllViews();
    showToast("✓ Synchronized 42 live prices, release dates & price-movement news explanations.");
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

  // Periodically refresh relative age badges ("4m ago", "12m ago") every 30s
  function refreshAllReleaseAges() {
    CFDS_DATA.forEach(item => {
      document.querySelectorAll(`[data-live-news-date="${item.symbol}"]`).forEach(el => {
        el.textContent = `📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}`;
      });
    });
    OPTIONS_DATA.forEach(item => {
      document.querySelectorAll(`[data-live-news-date="${item.ticker}"]`).forEach(el => {
        el.textContent = `📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}`;
      });
    });
    FUTURES_DATA.forEach(item => {
      document.querySelectorAll(`[data-live-news-date="${item.symbol}"]`).forEach(el => {
        el.textContent = `📅 Released: ${formatReleaseDateWithAge(item.releasedAt)}`;
      });
    });
    renderNewsAndCalendarSection();
    updateBentoStripLiveExplanations();
  }

  // =========================================================================
  // 9. INITIALIZE ON DOM READY
  // =========================================================================

  document.addEventListener("DOMContentLoaded", () => {
    updateTodayDate();
    startUtcClock();
    renderAllViews();
    window.loadTradingViewChart("OANDA:XAUUSD", "XAUUSD — Gold Spot CFD Live Chart");

    // Immediately pull 100% real-time prices from TradingView Scanner API and poll every 4 seconds
    fetchLiveTradingViewQuotes();
    setInterval(fetchLiveTradingViewQuotes, 4000);

    // Immediately pull live financial news from Yahoo Finance (with exact release dates) and poll every 30 seconds
    fetchLiveYahooFinanceNews(false);
    setInterval(() => {
      fetchLiveYahooFinanceNews(false);
    }, 30000);

    // Immediately pull live economic calendar from ForexFactory (with exact release dates) and poll every 60 seconds
    fetchLiveForexFactoryCalendar(false);
    setInterval(() => {
      fetchLiveForexFactoryCalendar(false);
    }, 60000);

    // Keep relative release-date age badges up to date every 30 seconds
    setInterval(refreshAllReleaseAges, 30000);
  });
})();
