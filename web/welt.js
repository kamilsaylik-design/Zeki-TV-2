"use strict";
// Zeki TV – feste Senderliste: Adressen der Sender selbst, getrennt in „ohne Werbung“ und „mit Werbung“.
// Läuft im Browser (auch ohne Zeki-Server) und in Node (Tests). Stand: 30.12.2026
//
// LISTE (ohne Werbung) – aufgenommen wird nur, was werbefrei sein muss oder als werbefrei gilt:
//  Fernsehen DE  § 38 Abs. 2 Medienstaatsvertrag: keine Werbung außer im Ersten und im ZDF-Hauptprogramm
//                (deshalb fehlen Das Erste und ZDF)
//  Radio DE      Deutschlandradio (Staatsvertrag § 2: keine Werbung), NDR (Staatsvertrag: Werbung nur in einem
//                Programm = NDR 2), Kulturwellen der ARD. Nicht dabei: Wellen mit Werbung (z. B. 1LIVE, WDR 2, Bayern 1
//                und 3, BR24, SWR3, hr3, NDR 2, MDR JUMP, radioeins) und solche, bei denen es unklar ist
//                (hr-iNFO, SWR Aktuell, MDR AKTUELL, Inforadio, DASDING, SPUTNIK, Bremen NEXT)
//  Radio AT      Ö1 (§ 14 Abs. 4 ORF-Gesetz: ein österreichweites Programm bleibt werbefrei)
//  Radio CH      SRG-Radios (Werbeverbot im Radio- und Fernsehgesetz). Radio Swiss Pop fehlt: geht am 5.1.2027 an CH Media
//  Türkei        TRT fehlt, weil TRT Werbung sendet. Parlament und Diyanet-Radios: keine Werbung bekannt,
//                aber kein amtlicher Beleg gefunden → letzte Spalte true, wird in der Liste angezeigt
// Nicht mehr aufnehmen: ONE, ARD alpha, NDR Blue, NDR Schlager (enden am 31.12.2026)

// [Art, Land, Name, Thema, Adresse, letzter Tag (danach ausgeblendet), ohne amtlichen Beleg]
const LISTE = [
  ["tv", "DE", "3sat", "Kultur", "https://zdf-hls-18.akamaized.net/hls/live/2016501/dach/veryhigh/master.m3u8"],
  ["tv", "DE", "ARTE", "Kultur", "https://artesimulcast.akamaized.net/hls/live/2030993/artelive_de/index.m3u8"],
  ["tv", "DE", "KiKA", "Kinder", "https://kikageohls.akamaized.net/hls/live/2022693/livetvkika_de/master.m3u8"],
  ["tv", "DE", "phoenix", "Politik", "https://zdf-hls-19.akamaized.net/hls/live/2016502/de/veryhigh/master.m3u8"],
  ["tv", "DE", "tagesschau24", "Nachrichten", "https://tagesschau.akamaized.net/hls/live/2020115/tagesschau/tagesschau_1/master.m3u8"],
  ["tv", "DE", "info (bisher ZDFinfo)", "Doku", "https://zdf-hls-17.akamaized.net/hls/live/2016500/de/veryhigh/master.m3u8"],
  ["tv", "DE", "neo (bisher ZDFneo)", "Serien und Filme", "https://zdf-hls-16.akamaized.net/hls/live/2016499/de/veryhigh/master.m3u8"],
  ["tv", "DE", "Bundestag", "Parlament, nur bei Sitzungen", "https://cldf-hlsgw.r53.cdn.tv1.eu/1000153copo/hk1.m3u8"],
  ["tv", "DE", "BR Fernsehen Nord", "Bayern", "https://mcdn.br.de/br/fs/bfs_nord/hls/de/master.m3u8"],
  ["tv", "DE", "BR Fernsehen Süd", "Bayern", "https://mcdn.br.de/br/fs/bfs_sued/hls/de/master.m3u8"],
  ["tv", "DE", "hr-fernsehen", "Hessen", "https://hrhlsde.akamaized.net/hls/live/2024526/hrhlsde/master.m3u8"],
  ["tv", "DE", "MDR Sachsen", "Sachsen", "https://mdrtvsnhls.akamaized.net/hls/live/2016928/mdrtvsn/master.m3u8"],
  ["tv", "DE", "MDR Sachsen-Anhalt", "Sachsen-Anhalt", "https://mdrtvsahls.akamaized.net/hls/live/2016879/mdrtvsa/master.m3u8"],
  ["tv", "DE", "MDR Thüringen", "Thüringen", "https://mdrtvthhls.akamaized.net/hls/live/2016880/mdrtvth/master.m3u8"],
  ["tv", "DE", "NDR Hamburg", "Hamburg", "https://mcdn.ndr.de/ndr/hls/ndr_fs/ndr_hh/master.m3u8"],
  ["tv", "DE", "NDR Mecklenburg-Vorpommern", "Mecklenburg-Vorpommern", "https://mcdn.ndr.de/ndr/hls/ndr_fs/ndr_mv/master.m3u8"],
  ["tv", "DE", "NDR Niedersachsen", "Niedersachsen", "https://mcdn.ndr.de/ndr/hls/ndr_fs/ndr_nds/master.m3u8"],
  ["tv", "DE", "NDR Schleswig-Holstein", "Schleswig-Holstein", "https://mcdn.ndr.de/ndr/hls/ndr_fs/ndr_sh/master.m3u8"],
  ["tv", "DE", "Radio Bremen TV", "Bremen", "https://rbhlslive.akamaized.net/hls/live/2020435/rbfs/master.m3u8"],
  ["tv", "DE", "rbb Berlin", "Berlin", "https://rbb-hls-berlin.akamaized.net/hls/live/2017824/rbb_berlin/master.m3u8"],
  ["tv", "DE", "rbb Brandenburg", "Brandenburg", "https://rbb-hls-brandenburg.akamaized.net/hls/live/2017825/rbb_brandenburg/master.m3u8"],
  ["tv", "DE", "SR Fernsehen", "Saarland", "https://srfs.akamaized.net/hls/live/689649/srfsgeo/index.m3u8"],
  ["tv", "DE", "SWR Baden-Württemberg", "Baden-Württemberg", "https://swrbwd-hls.akamaized.net/hls/live/2018672/swrbwd/master.m3u8"],
  ["tv", "DE", "SWR Rheinland-Pfalz", "Rheinland-Pfalz", "https://swrrpd-hls.akamaized.net/hls/live/2018676/swrrpd/master.m3u8"],
  ["tv", "DE", "WDR Fernsehen", "Nordrhein-Westfalen", "https://wdrfs247.akamaized.net/hls/live/681509/wdr_msl4_fs247/index.m3u8"],
  ["tv", "TR", "TBMM TV", "Parlament", "https://meclistv-live.ercdn.net/meclistv/meclistv.m3u8", null, true],
  ["radio", "DE", "Deutschlandfunk", "Nachrichten", "https://st01.sslstream.dlf.de/dlf/01/128/mp3/stream.mp3"],
  ["radio", "DE", "Deutschlandfunk Kultur", "Kultur", "https://st02.sslstream.dlf.de/dlf/02/128/mp3/stream.mp3"],
  ["radio", "DE", "Deutschlandfunk Nova", "Junges Wissen", "https://st03.sslstream.dlf.de/dlf/03/128/mp3/stream.mp3"],
  ["radio", "DE", "Bayern 2", "Kultur", "https://dispatcher.rndfnk.com/br/br2/live/mp3/mid"],
  ["radio", "DE", "BR-Klassik", "Klassik", "https://dispatcher.rndfnk.com/br/brklassik/live/mp3/high"],
  ["radio", "DE", "Bremen Zwei", "Kultur", "https://icecast.radiobremen.de/rb/bremenzwei/live/mp3/128/stream.mp3"],
  ["radio", "DE", "COSMO", "Musik der Welt", "https://wdr-cosmo-live.icecastssl.wdr.de/wdr/cosmo/live/mp3/128/stream.mp3", "2027-03-31"],
  ["radio", "DE", "Die Maus", "Kinder", "https://wdr-diemaus-live.icecastssl.wdr.de/wdr/diemaus/live/mp3/128/stream.mp3"],
  ["radio", "DE", "hr2-kultur", "Kultur", "https://dispatcher.rndfnk.com/hr/hr2/live/mp3/high"],
  ["radio", "DE", "MDR KULTUR", "Kultur", "https://radio-hls.mdr.de/hls/live/2112903/mdr-284310-0-hls/index.m3u8"],
  ["radio", "DE", "N-JOY", "Junge Musik", "https://icecast.ndr.de/ndr/njoy/live/mp3/128/stream.mp3"],
  ["radio", "DE", "NDR 1 Niedersachsen", "Region und Musik", "https://icecast.ndr.de/ndr/ndr1niedersachsen/hannover/mp3/128/stream.mp3"],
  ["radio", "DE", "NDR 1 Radio MV", "Region und Musik", "https://icecast.ndr.de/ndr/ndr1radiomv/schwerin/mp3/128/stream.mp3"],
  ["radio", "DE", "NDR 1 Welle Nord", "Region und Musik", "https://icecast.ndr.de/ndr/ndr1wellenord/kiel/mp3/128/stream.mp3"],
  ["radio", "DE", "NDR 90,3", "Region und Musik", "https://icecast.ndr.de/ndr/ndr903/hamburg/mp3/128/stream.mp3"],
  ["radio", "DE", "NDR Info", "Nachrichten", "https://icecast.ndr.de/ndr/ndrinfo/hamburg/mp3/128/stream.mp3"],
  ["radio", "DE", "NDR Kultur", "Kultur", "https://icecast.ndr.de/ndr/ndrkultur/live/mp3/128/stream.mp3"],
  ["radio", "DE", "radio3", "Kultur", "https://dispatcher.rndfnk.com/rbb/rbbkultur/live/mp3/mid"],
  ["radio", "DE", "SR kultur", "Kultur", "https://liveradio.sr.de/sr/sr2/mp3/256/stream.mp3"],
  ["radio", "DE", "SWR Kultur", "Kultur", "https://liveradio.swr.de/sw282p3/swr2/play.mp3"],
  ["radio", "DE", "WDR 3", "Kultur", "https://wdr-wdr3-live.icecastssl.wdr.de/wdr/wdr3/live/mp3/256/stream.mp3"],
  ["radio", "DE", "WDR 5", "Wissen", "https://wdr-wdr5-live.icecastssl.wdr.de/wdr/wdr5/live/mp3/128/stream.mp3"],
  ["radio", "AT", "Ö1", "Kultur", "https://orf-live.ors-shoutcast.at/oe1-q1a"],
  ["radio", "CH", "Radio SRF 1", "Information und Musik", "https://stream.srg-ssr.ch/srgssr/srf1/mp3/128"],
  ["radio", "CH", "Radio SRF 2 Kultur", "Kultur", "https://stream.srg-ssr.ch/srgssr/srf2/mp3/128"],
  ["radio", "CH", "Radio SRF 3", "Pop und Rock", "https://stream.srg-ssr.ch/srgssr/srf3/mp3/128"],
  ["radio", "CH", "Radio SRF 4 News", "Nachrichten", "https://stream.srg-ssr.ch/srgssr/srf4news/mp3/128"],
  ["radio", "CH", "Radio Swiss Classic", "Klassik", "https://stream.srg-ssr.ch/srgssr/rsc_de/mp3/128", "2027-06-30"],
  ["radio", "CH", "Radio Swiss Jazz", "Jazz", "https://stream.srg-ssr.ch/srgssr/rsj/mp3/128", "2027-06-30"],
  ["radio", "TR", "Diyanet Kur'an Radyo", "Koran", "https://eustr73.mediatriple.net/videoonlylive/mtikoimxnztxlive/broadcast_5e3c14192aa92.smil/playlist.m3u8", null, true],
  ["radio", "TR", "Diyanet Radyo", "Religion und Kultur", "https://eustr73.mediatriple.net/videoonlylive/mtikoimxnztxlive/broadcast_5e3c1171d7d2a.smil/playlist.m3u8", null, true],
  ["radio", "TR", "Diyanet Risalet Radyo", "Leben des Propheten", "https://eustr73.mediatriple.net/videoonlylive/mtikoimxnztxlive/broadcast_5e3c1520b2626.smil/playlist.m3u8", null, true],
];

// Öffentliche und staatliche Sender, die Werbung senden, senden dürfen oder bei denen es nicht geklärt ist.
// Sie erscheinen nur im Bereich „Mit Werbung“. Private Sender kommen hier nicht hinein.
const MIT_WERBUNG = [
  ["tv", "DE", "Das Erste", "Vollprogramm", "https://daserste-live.ard-mcdn.de/daserste/live/hls/de/master.m3u8"],
  ["tv", "DE", "ZDF", "Vollprogramm", "https://zdf-hls-15.akamaized.net/hls/live/2016498/de/veryhigh/master.m3u8"],
  ["tv", "AT", "ORF 1", "Vollprogramm", "https://orf1.mdn.ors.at/orf/orf1/qxa/manifest.m3u8"],
  ["tv", "AT", "ORF 2", "Vollprogramm", "https://orf2.mdn.ors.at/orf/orf2/qxa/manifest.m3u8"],
  ["tv", "AT", "ORF III", "Kultur und Information", "https://orf3.mdn.ors.at/orf/orf3/qxa/manifest.m3u8"],
  ["tv", "TR", "TRT 1", "Vollprogramm", "https://tv-trt1.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT 2", "Kultur", "https://tv-trt2.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Haber", "Nachrichten", "https://tv-trthaber.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Spor", "Sport", "https://tv-trtspor1.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Spor Yıldız", "Sport", "https://tv-trtspor2.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Belgesel", "Doku", "https://tv-trtbelgesel.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Çocuk", "Kinder", "https://tv-trtcocuk.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Diyanet Çocuk", "Kinder, Religion", "https://tv-trtdiyanetcocuk.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Genç", "Jugend", "https://tv-trtgenc.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Müzik", "Musik", "https://tv-trtmuzik.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Türk", "Türken im Ausland", "https://tv-trtturk.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Avaz", "Balkan und Zentralasien", "https://tv-trtavaz.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Kurdî", "Kurdisch", "https://tv-trtkurdi.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT World", "Nachrichten, Englisch", "https://tv-trtworld.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "TRT Arabi", "Arabisch", "https://tv-trtarabi.medya.trt.com.tr/master.m3u8"],
  ["tv", "TR", "Diyanet TV", "Religion", "https://eustr73.mediatriple.net/videoonlylive/mtikoimxnztxlive/broadcast_5e3bf95a47e07.smil/playlist.m3u8"],
  ["tv", "WW", "DW English", "Deutsche Welle, Englisch", "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/master.m3u8"],
  ["tv", "WW", "DW Arabia", "Deutsche Welle, Arabisch", "https://dwamdstream103.akamaized.net/hls/live/2015526/dwstream103/master.m3u8"],
  ["tv", "WW", "DW Español", "Deutsche Welle, Spanisch", "https://dwamdstream104.akamaized.net/hls/live/2015530/dwstream104/master.m3u8"],
  ["tv", "WW", "France 24 Français", "Frankreich, Französisch", "https://live.france24.com/hls/live/2037179-b/F24_FR_HI_HLS/master_5000.m3u8"],
  ["tv", "WW", "France 24 English", "Frankreich, Englisch", "https://live.france24.com/hls/live/2037218-b/F24_EN_HI_HLS/master_5000.m3u8"],
  ["tv", "WW", "France 24 Arabic", "Frankreich, Arabisch", "https://live.france24.com/hls/live/2037222-b/F24_AR_HI_HLS/master_5000.m3u8"],
  ["tv", "WW", "Al Jazeera English", "Katar, Englisch", "https://live-hls-apps-aje-fa.getaj.net/AJE/index.m3u8"],
  ["tv", "WW", "Al Jazeera Arabic", "Katar, Arabisch", "https://live-hls-apps-aja-fa.getaj.net/AJA/01.m3u8"],
  ["radio", "DE", "1LIVE", "Junge Musik", "https://wdr-1live-live.icecastssl.wdr.de/wdr/1live/live/mp3/128/stream.mp3"],
  ["radio", "DE", "WDR 2", "Pop und Information", "https://wdr-wdr2-rheinland.icecastssl.wdr.de/wdr/wdr2/rheinland/mp3/128/stream.mp3"],
  ["radio", "DE", "Bayern 1", "Oldies und Region", "https://dispatcher.rndfnk.com/br/br1/obb/mp3/mid"],
  ["radio", "DE", "Bayern 3", "Pop", "https://dispatcher.rndfnk.com/br/br3/live/mp3/mid"],
  ["radio", "DE", "BR24", "Nachrichten", "https://dispatcher.rndfnk.com/br/br24/live/mp3/mid"],
  ["radio", "DE", "SWR1 Baden-Württemberg", "Rock und Pop", "https://liveradio.swr.de/sw282p3/swr1bw/play.mp3"],
  ["radio", "DE", "SWR1 Rheinland-Pfalz", "Rock und Pop", "https://liveradio.swr.de/sw282p3/swr1rp/play.mp3"],
  ["radio", "DE", "SWR3", "Pop", "https://liveradio.swr.de/sw282p3/swr3/play.mp3"],
  ["radio", "DE", "SWR4", "Schlager und Region", "https://liveradio.swr.de/sw282p3/swr4bw/play.mp3"],
  ["radio", "DE", "SWR Aktuell", "Nachrichten", "https://liveradio.swr.de/sw282p3/swraktuell/play.mp3"],
  ["radio", "DE", "DASDING", "Junge Musik", "https://liveradio.swr.de/sw282p3/dasding/play.mp3"],
  ["radio", "DE", "hr1", "Rock und Pop", "https://dispatcher.rndfnk.com/hr/hr1/live/mp3/high"],
  ["radio", "DE", "hr3", "Pop", "https://dispatcher.rndfnk.com/hr/hr3/live/mp3/high"],
  ["radio", "DE", "hr4", "Schlager und Region", "https://dispatcher.rndfnk.com/hr/hr4/rheinmain/high"],
  ["radio", "DE", "YOU FM", "Junge Musik", "https://dispatcher.rndfnk.com/hr/youfm/live/mp3/high"],
  ["radio", "DE", "hr-iNFO", "Nachrichten", "https://dispatcher.rndfnk.com/hr/hrinfo/live/mp3/high"],
  ["radio", "DE", "NDR 2", "Pop", "https://icecast.ndr.de/ndr/ndr2/niedersachsen/mp3/128/stream.mp3"],
  ["radio", "DE", "MDR JUMP", "Pop", "https://radio-hls.mdr.de/hls/live/2112904/mdr-284320-0-hls/index.m3u8"],
  ["radio", "DE", "MDR AKTUELL", "Nachrichten", "https://radio-hls.mdr.de/hls/live/2112901/mdr-284340-0-hls/index.m3u8"],
  ["radio", "DE", "MDR SPUTNIK", "Junge Musik", "https://radio-hls.mdr.de/hls/live/2112905/mdr-284330-0-hls/index.m3u8"],
  ["radio", "DE", "MDR THÜRINGEN", "Region", "https://radio-hls.mdr.de/hls/live/2112898/mdr-284300-0-hls/index.m3u8"],
  ["radio", "DE", "MDR SACHSEN-ANHALT", "Region", "https://radio-hls.mdr.de/hls/live/2112893/mdr-284290-0-hls/index.m3u8"],
  ["radio", "DE", "MDR SACHSEN", "Region", "https://mdr-284280-1.sslcast.mdr.de/mdr/284280/1/mp3/high/stream.mp3"],
  ["radio", "DE", "radioeins", "Pop und Kultur", "https://dispatcher.rndfnk.com/rbb/radioeins/live/mp3/mid"],
  ["radio", "DE", "rbb 88.8", "Berlin", "https://dispatcher.rndfnk.com/rbb/rbb888/live/mp3/mid"],
  ["radio", "DE", "Antenne Brandenburg", "Brandenburg", "https://dispatcher.rndfnk.com/rbb/antennebrandenburg/live/mp3/mid"],
  ["radio", "DE", "Fritz", "Junge Musik", "https://dispatcher.rndfnk.com/rbb/fritz/live/mp3/mid"],
  ["radio", "DE", "rbb24 Inforadio", "Nachrichten", "https://dispatcher.rndfnk.com/rbb/inforadio/live/mp3/mid"],
  ["radio", "DE", "Bremen Eins", "Oldies", "https://icecast.radiobremen.de/rb/bremeneins/live/mp3/128/stream.mp3"],
  ["radio", "DE", "Bremen Vier", "Pop", "https://icecast.radiobremen.de/rb/bremenvier/live/mp3/128/stream.mp3"],
  ["radio", "DE", "Bremen NEXT", "Junge Musik", "https://icecast.radiobremen.de/rb/bremennext/live/mp3/128/stream.mp3"],
  ["radio", "DE", "SR 1", "Pop", "https://liveradio.sr.de/sr/sr1/mp3/128/stream.mp3"],
  ["radio", "DE", "SR 3", "Schlager und Region", "https://liveradio.sr.de/sr/sr3/mp3/128/stream.mp3"],
  ["radio", "AT", "Hitradio Ö3", "Pop", "https://orf-live.ors-shoutcast.at/oe3-q1a"],
  ["radio", "AT", "FM4", "Alternative", "https://orf-live.ors-shoutcast.at/fm4-q1a"],
  ["radio", "AT", "Radio Wien", "Region", "https://orf-live.ors-shoutcast.at/wie-q1a"],
  ["radio", "TR", "TRT Radyo 1", "Information und Kultur", "https://rd-trtradyo1.medya.trt.com.tr/master_128.m3u8"],
  ["radio", "TR", "TRT FM", "Türkischer Pop", "https://rd-trtfm.medya.trt.com.tr/master_128.m3u8"],
  ["radio", "TR", "TRT Radyo 3", "Klassik und Jazz", "https://rd-trtradyo3.medya.trt.com.tr/master_128.m3u8"],
  ["radio", "TR", "TRT Türkü", "Volksmusik", "https://rd-trtturku.medya.trt.com.tr/master_128.m3u8"],
  ["radio", "TR", "TRT Nağme", "Kunstmusik", "https://rd-trtnagme.medya.trt.com.tr/master_128.m3u8"],
  ["radio", "TR", "TRT Memleketim FM", "Türken im Ausland", "https://radio-trtmemleketimfm.medya.trt.com.tr/master.m3u8"],
  ["radio", "TR", "TRT Radyo Kurdî", "Kurdisch", "https://radio-trtradyo6.medya.trt.com.tr/master.m3u8"],
];

/** Alle Sender, die am Tag `heute` (JJJJ-MM-TT) noch gelten */
function alleSender(heute = new Date().toISOString().slice(0, 10)) {
  const lese = (liste, werbung) => liste.filter((z) => !z[5] || heute <= z[5]).map(([art, land, name, gruppe, url, , unbelegt]) =>
    ({ art, land, name, gruppe, url, hls: /\.m3u8($|\?)/i.test(url), unbelegt: !!unbelegt, werbung }));
  return [...lese(LISTE, false), ...lese(MIT_WERBUNG, true)];
}

/** Dieselbe Liste für VLC und andere Programme */
function alsM3u(sender) {
  return "#EXTM3U\n" + sender.map((s) => `#EXTINF:-1 group-title="${s.art === "tv" ? "Fernsehen" : "Radio"} ${s.werbung ? "mit" : "ohne"} Werbung",${s.name}\n${s.url}\n`).join("");
}

/** Gespeicherte Favoriten lesen; Unbrauchbares fällt weg, damit ein kaputter Eintrag die Seite nicht stört. */
function leseFavoriten(text) {
  let daten;
  try { daten = JSON.parse(text || "[]"); } catch { return []; }
  if (!Array.isArray(daten)) return [];
  const gesehen = new Set();
  return daten.filter((f) => {
    if (!f || typeof f.name !== "string" || !f.name || !/^https:\/\//i.test(f.url) || !["tv", "radio"].includes(f.art) || !/^[A-Z]{2}$/.test(f.land)) return false;
    const k = f.art + f.url;
    return !gesehen.has(k) && gesehen.add(k);
  }).map(({ art, land, name, url, gruppe, hls }) => ({ art, land, name, url, gruppe: String(gruppe || ""), hls: !!hls }));
}

const gleicherSender = (a, b) => a.art === b.art && a.url === b.url;

/** Favorit setzen oder wieder entfernen → neue Liste */
function schalteFavorit(favoriten, s) {
  if (favoriten.some((f) => gleicherSender(f, s))) return favoriten.filter((f) => !gleicherSender(f, s));
  const { art, land, name, url, gruppe, hls } = s;
  return [...favoriten, { art, land, name, url, gruppe, hls }];
}

/** Nur Favoriten, die noch in der geprüften Liste stehen, mit deren aktuellen Angaben (Adresse kann sich ändern) */
function gueltigeFavoriten(favoriten, sender) {
  const treffer = favoriten.map((f) => sender.find((s) => gleicherSender(s, f)) ||
    sender.find((s) => s.art === f.art && s.land === f.land && s.name === f.name));
  return treffer.filter((s, i) => s && treffer.indexOf(s) === i);
}

if (typeof module !== "undefined") module.exports = { alleSender, alsM3u, leseFavoriten, schalteFavorit, gueltigeFavoriten };
