// Asset: betamax_vcr_deck | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Top-loading 1970s/1980s consumer Betamax VCR deck with hinged cassette bay, piano-key transport, VFD counter, and analog VU pod.
// Rig: hinge_mechanism (lid_pivot at upper-rear bay rim, -X opening, zeroed rest pose)

export const meta = {
  id: 'betamax_vcr_deck',
  name: 'Retro Betamax VCR Deck',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_electronics', 'customizable_colorway'],
  sceneTags: ['retro', 'betamax', 'vcr', 'electronics', 'vintage', 'cassette', 'media', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top-loading cassette bay for videocassette pickups or status effects',
    top_stack: 'Top center of hinged cassette lid for stacking lightweight retro props',
    slot_1: 'Right-hand upper deck surface for stacking spare cassettes or remote controllers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_classic',
      options: ['walnut_classic', 'studio_black', 'cream_retro']
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.68,
      step: 0.04
    },
    hasCassette: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAnalogMeters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Walnut Betamax',
      values: { colorway: 'walnut_classic', deckWidth: 0.56, hasCassette: true, hasAnalogMeters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Deck',
      values: { colorway: 'cream_retro', deckWidth: 0.46, hasCassette: false, hasAnalogMeters: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Studio Pro Open Deck',
      values: { colorway: 'studio_black', deckWidth: 0.68, hasCassette: true, hasAnalogMeters: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Recording',
      values: { colorway: 'studio_black', deckWidth: 0.60, hasCassette: true, hasAnalogMeters: false, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cream Meter Deck Open',
      values: { colorway: 'cream_retro', deckWidth: 0.52, hasCassette: false, hasAnalogMeters: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'betamax_videocassette_case',
    'retro_crt_television_set',
    'vintage_wired_vcr_remote',
    'wooden_cassette_storage_rack'
  ],
  trademarkNotice: 'Original stylized retro videocassette recorder design inspired by 1970s/1980s top-loading consumer decks.'
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_classic', 'studio_black', 'cream_retro'], 'walnut_classic');
  const deckWidth = clamp(options.deckWidth, 0.46, 0.68, 0.56);
  const hasCassette = options.hasCassette !== undefined ? Boolean(options.hasCassette) : true;
  const hasAnalogMeters = options.hasAnalogMeters !== undefined ? Boolean(options.hasAnalogMeters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, deckWidth, hasCassette, hasAnalogMeters, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });
  const smoothK = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const weatherMode = roleProfile.weatheringPreset === 'none' ? 'none' : 'subtle';

  const PALETTES = {
    walnut_classic: {
      cabinet: '#7A4B2A',
      chassis: '#343A42',
      faceplate: '#C4CCD4',
      chrome: '#DCE4EC',
      keyDark: '#2A2F36',
      accentRec: '#E03C31',
      vfdGlow: '#39FF9E',
      meterGlow: '#FFB84D',
      cassetteBody: '#2B3038',
      cassetteAccent: '#D9534F'
    },
    studio_black: {
      cabinet: '#262B33',
      chassis: '#1D2128',
      faceplate: '#444C58',
      chrome: '#B8C4D0',
      keyDark: '#1A1E24',
      accentRec: '#FF3B4E',
      vfdGlow: '#00E5FF',
      meterGlow: '#52D1FF',
      cassetteBody: '#232830',
      cassetteAccent: '#2F6FD6'
    },
    cream_retro: {
      cabinet: '#B68A56',
      chassis: '#D8CEBC',
      faceplate: '#EFE7D6',
      chrome: '#D4A24C',
      keyDark: '#4B433B',
      accentRec: '#D94B38',
      vfdGlow: '#FF9E2C',
      meterGlow: '#FFD166',
      cassetteBody: '#3A3530',
      cassetteAccent: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_classic;

  const S = scaleVal;
  const bodyW = deckWidth * S;
  const bodyH = 0.188 * S;
  const bodyD = 0.395 * S;
  const footH = 0.024 * S;
  const cheekW = 0.022 * S;
  const lowerH = bodyH * 0.52;
  const upperH = bodyH - lowerH;
  const deckTopY = footH + bodyH;
  const faceThick = 0.014 * S;
  const faceZ = bodyD * 0.5 + faceThick * 0.45;
  const backZ = -bodyD * 0.5 - 0.006 * S;

  const innerW = bodyW - 0.024 * S;
  const bayW = innerW * 0.49;
  const bayD = bodyD - 0.024 * S;
  const bayCenterX = -innerW * 0.5 + bayW * 0.5;
  const rightW = innerW - bayW - 0.012 * S;
  const rightCenterX = innerW * 0.5 - rightW * 0.5;
  const bayFloorY = footH + lowerH + upperH * 0.18;
  const lidThick = 0.016 * S;
  const lidHingeY = deckTopY + 0.006 * S;
  const lidHingeZ = -bayD * 0.5 + 0.008 * S;

  const rFoot = 0.024 * S;
  const rDial = 0.024 * S;
  const rSpindle = 0.014 * S;
  const rDrum = 0.036 * S;
  const rJack = 0.008 * S;
  const rReel = 0.022 * S;
  const rLed = 0.0055 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, cheekW, lowerH, upperH, deckTopY,
    faceThick, faceZ, backZ, innerW, bayW, bayD, bayCenterX,
    rightW, rightCenterX, bayFloorY, lidThick, lidHingeY, lidHingeZ,
    rFoot, rDial, rSpindle, rDrum, rJack, rReel, rLed
  });

  const matCabinet = makeMat('mat_betamax_cabinet', 'wood_natural', {
    color: pal.cabinet, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: weatherMode
  });
  const matChassis = makeMat('mat_betamax_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: weatherMode
  });
  const matFaceplate = makeMat('mat_betamax_faceplate', 'metal_hardware', {
    color: pal.faceplate, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: weatherMode
  });
  const matChrome = makeMat('mat_betamax_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matKeyDark = makeMat('mat_betamax_keys', 'secondary_trim', {
    color: pal.keyDark, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matRecKey = makeMat('mat_betamax_rec_key', 'cloth_accent', {
    color: pal.accentRec, roughness: 0.42, metalness: 0.06
  });
  const matGlass = makeMat('mat_betamax_glass', 'glass_clear', {
    color: '#9ED6EC', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLedRec = makeMat('mat_betamax_led_rec', 'emissive_core', {
    color: pal.accentRec, roughness: 0.14, metalness: 0.08,
    emissive: pal.accentRec, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: pal.accentRec, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.accentRec, nightEmissiveIntensity: 1.45
  });
  const matLedPlay = makeMat('mat_betamax_led_play', 'emissive_core', {
    color: pal.vfdGlow, roughness: 0.14, metalness: 0.08,
    emissive: pal.vfdGlow, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: pal.vfdGlow, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.vfdGlow, nightEmissiveIntensity: 1.45
  });
  const matCassette = makeMat('mat_betamax_cassette', 'secondary_trim', {
    color: pal.cassetteBody, roughness: 0.52, metalness: 0.05,
    microTexture: true, microKind: 'panel_lines'
  });
  const matCassetteReel = makeMat('mat_betamax_reel', 'cloth_accent', {
    color: '#F2ECE1', roughness: 0.44, metalness: 0.04
  });
  const matRcaYellow = makeMat('mat_betamax_rca_yellow', 'cloth_accent', { color: '#E6B83A', roughness: 0.36, metalness: 0.08 });
  const matRcaWhite = makeMat('mat_betamax_rca_white', 'cloth_accent', { color: '#EEF2F6', roughness: 0.36, metalness: 0.08 });
  const matRcaRed = makeMat('mat_betamax_rca_red', 'cloth_accent', { color: '#D93B3B', roughness: 0.36, metalness: 0.08 });

  const matVfdDecal = makeCanvasDecal('mat_betamax_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1214';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3338';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.vfdGlow;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('04:28', 22, h * 0.56, w * 0.52);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('BETA II', w - 22, h * 0.34, w * 0.36);
    ctx2d.fillStyle = pal.accentRec;
    ctx2d.fillText('REC', w - 22, h * 0.72, w * 0.28);
  }, {
    width: 384, height: 128, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: pal.vfdGlow, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.vfdGlow, nightEmissiveIntensity: 1.25
  });

  const matBadgeDecal = makeCanvasDecal('mat_betamax_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BETAMAX', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35, transparent: false });

  const matVuDecal = makeCanvasDecal('mat_betamax_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C1A16';
    ctx2d.fillRect(0, 0, w, h);
    for (const [idx, ox] of [[0, 14], [1, w * 0.5 + 6]]) {
      const mw = w * 0.5 - 20;
      const mh = h - 24;
      ctx2d.fillStyle = '#F4E3B2';
      ctx2d.fillRect(ox, 12, mw, mh);
      ctx2d.strokeStyle = '#3A3228';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(ox + mw * 0.5, 12 + mh * 0.92, mh * 0.68, Math.PI * 1.18, Math.PI * 1.82);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D93B3B';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(ox + mw * 0.5, 12 + mh * 0.92, mh * 0.68, Math.PI * 1.62, Math.PI * 1.82);
      ctx2d.stroke();
      const needleAng = idx === 0 ? Math.PI * 1.44 : Math.PI * 1.58;
      ctx2d.strokeStyle = '#181818';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(ox + mw * 0.5, 12 + mh * 0.92);
      ctx2d.lineTo(ox + mw * 0.5 + Math.cos(needleAng) * mh * 0.64, 12 + mh * 0.92 + Math.sin(needleAng) * mh * 0.64);
      ctx2d.stroke();
      ctx2d.fillStyle = '#222222';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(idx === 0 ? 'TRACKING' : 'AUDIO VU', ox + mw * 0.5, 12 + mh * 0.82, mw - 12);
    }
  }, {
    width: 384, height: 128, roughness: 0.22, metalness: 0.04, transparent: false,
    dayEmissive: pal.meterGlow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.meterGlow, nightEmissiveIntensity: 0.95
  });

  const matTapeLabelDecal = makeCanvasDecal('mat_betamax_tape_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.cassetteAccent;
    ctx2d.fillRect(0, 0, w, h * 0.34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('L-500 BETA', 16, h * 0.18, w - 32);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('HOME VIDEO 1983', 16, h * 0.66, w - 32);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02, transparent: false });

  const matRearSpecDecal = makeCanvasDecal('mat_betamax_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL SL-7200X', 18, 38, w - 36);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('AC 120V ~ 50/60Hz 48W', 18, 72, w - 36);
    ctx2d.fillText('VHF/UHF RF + RCA A/V', 18, 102, w - 36);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.20, transparent: false });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_classic;
    if (matByName.mat_betamax_cabinet) matByName.mat_betamax_cabinet.color.set(p.cabinet);
    if (matByName.mat_betamax_chassis) matByName.mat_betamax_chassis.color.set(p.chassis);
    if (matByName.mat_betamax_faceplate) matByName.mat_betamax_faceplate.color.set(p.faceplate);
    if (matByName.mat_betamax_chrome) matByName.mat_betamax_chrome.color.set(p.chrome);
    if (matByName.mat_betamax_keys) matByName.mat_betamax_keys.color.set(p.keyDark);
    if (matByName.mat_betamax_rec_key) matByName.mat_betamax_rec_key.color.set(p.accentRec);
    if (matByName.mat_betamax_cassette) matByName.mat_betamax_cassette.color.set(p.cassetteBody);
    if (matByName.mat_betamax_led_rec) {
      matByName.mat_betamax_led_rec.color.set(p.accentRec);
      setDayEmissive(matByName.mat_betamax_led_rec, p.accentRec, 0.25);
      setNightEmissive(matByName.mat_betamax_led_rec, p.accentRec, 1.45);
    }
    if (matByName.mat_betamax_led_play) {
      matByName.mat_betamax_led_play.color.set(p.vfdGlow);
      setDayEmissive(matByName.mat_betamax_led_play, p.vfdGlow, 0.28);
      setNightEmissive(matByName.mat_betamax_led_play, p.vfdGlow, 1.45);
    }
    if (matByName.mat_betamax_vfd_decal) {
      setDayEmissive(matByName.mat_betamax_vfd_decal, p.vfdGlow, 0.28);
      setNightEmissive(matByName.mat_betamax_vfd_decal, p.vfdGlow, 1.25);
    }
    if (matByName.mat_betamax_vu_decal) {
      setDayEmissive(matByName.mat_betamax_vu_decal, p.meterGlow, 0.16);
      setNightEmissive(matByName.mat_betamax_vu_decal, p.meterGlow, 0.95);
    }
  });

  // ---- 1. Isolation Feet & Split Cabinet Chassis (True Hollow Bay) ----
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.88, L.footH * 0.72],
    [L.rFoot * 0.96, L.footH],
    [0, L.footH]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`betamax_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matKeyDark);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerPlinthGeo = makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.012 * S, 2, smoothK);
  const lowerPlinth = markNamedPart(makeMesh('betamax_lower_chassis', lowerPlinthGeo, matChassis));
  lowerPlinth.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerPlinth);
  lowerPlinthGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bayW, L.upperH, L.bayD, 0.022 * S, L.upperH * 0.82, 0.008 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('betamax_cassette_bay', bayGeo, matChassis));
  bayMesh.position.set(L.bayCenterX, L.footH + L.lowerH + L.upperH * 0.5, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const rightDeckGeo = makeRoundedBox(L.rightW, L.upperH, L.bayD, 0.010 * S, 2, smoothK);
  const rightDeck = markNamedPart(makeMesh('betamax_upper_deck', rightDeckGeo, matChassis));
  rightDeck.position.set(L.rightCenterX, L.footH + L.lowerH + L.upperH * 0.5, 0);
  animGroup.add(rightDeck);
  rightDeckGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.bodyH + 0.006 * S, L.bodyD + 0.010 * S, 0.008 * S, 2, smoothK));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`betamax_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCabinet));
    cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.35), L.footH + L.bodyH * 0.5, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.006 * S, L.bodyH - 0.010 * S, L.faceThick, 0.006 * S, 2, smoothK));
  const faceMesh = markNamedPart(makeMesh('betamax_front_faceplate', faceGeo, matFaceplate));
  faceMesh.position.set(0, L.footH + L.bodyH * 0.5, L.faceZ);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  const backGeo = makeRoundedBox(L.bodyW - 0.012 * S, L.bodyH - 0.014 * S, 0.012 * S, 0.005 * S, 1, smoothK);
  const backMesh = markNamedPart(makeMesh('betamax_rear_plate', backGeo, matChassis));
  backMesh.position.set(0, L.footH + L.bodyH * 0.5, L.backZ);
  animGroup.add(backMesh);
  backGeo.dispose();

  // ---- 2. Cassette Bay Interior Mechanism & Optional Beta Cassette ----
  const drumGeo = makeLatheProfile([
    [0, 0],
    [L.rDrum * 0.92, 0],
    [L.rDrum, 0.006 * S],
    [L.rDrum, 0.024 * S],
    [L.rDrum * 0.88, 0.028 * S],
    [L.rDrum * 0.36, 0.028 * S],
    [L.rDrum * 0.32, 0.033 * S],
    [0, 0.033 * S]
  ], lodSeg(18, 12));
  const headDrum = markNamedPart(makeMesh('betamax_video_head_drum', drumGeo, matChrome));
  headDrum.position.set(L.bayCenterX + 0.015 * S, L.bayFloorY - 0.004 * S, -L.bayD * 0.24);
  headDrum.rotation.z = 0.10;
  animGroup.add(headDrum);
  drumGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle, 0],
    [L.rSpindle, 0.008 * S],
    [L.rSpindle * 0.55, 0.010 * S],
    [L.rSpindle * 0.55, 0.024 * S],
    [L.rSpindle * 0.32, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(12, 8));
  for (const [idx, sx] of [[1, -0.044 * S], [2, 0.044 * S]]) {
    const spindle = makeMesh(`betamax_reel_spindle_${idx}`, spindleGeo, matChrome);
    spindle.position.set(L.bayCenterX + sx, L.bayFloorY - 0.004 * S, 0.036 * S);
    animGroup.add(spindle);
  }
  spindleGeo.dispose();

  const guideGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.026 * S, 8);
  for (const [idx, gx, gz] of [[1, -0.062 * S, -0.048 * S], [2, 0.068 * S, -0.042 * S]]) {
    const post = makeMesh(`betamax_tape_guide_${idx}`, guideGeo, matChrome);
    post.position.set(L.bayCenterX + gx, L.bayFloorY + 0.010 * S, gz);
    animGroup.add(post);
  }
  guideGeo.dispose();

  if (hasCassette) {
    const tapeW = Math.min(L.bayW - 0.064 * S, 0.168 * S);
    const tapeH = 0.028 * S;
    const tapeD = 0.104 * S;
    const tapeY = L.bayFloorY + tapeH * 0.5 + 0.006 * S;
    const tapeZ = 0.034 * S;

    const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, tapeH, tapeD, 0.004 * S, 1, 2.6));
    const tapeMesh = markNamedPart(makeMesh('betamax_cassette_shell', tapeGeo, matCassette));
    tapeMesh.position.set(L.bayCenterX, tapeY, tapeZ);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();

    const reelGeo = makeLatheProfile([
      [0, 0],
      [L.rReel, 0],
      [L.rReel, 0.008 * S],
      [L.rReel * 0.42, 0.008 * S],
      [L.rReel * 0.42, 0.011 * S],
      [0, 0.011 * S]
    ], lodSeg(14, 10));
    for (const [idx, rx] of [[1, -tapeW * 0.24], [2, tapeW * 0.24]]) {
      const reel = makeMesh(`betamax_cassette_reel_${idx}`, reelGeo, matCassetteReel);
      reel.position.set(L.bayCenterX + rx, tapeY + tapeH * 0.5 - 0.004 * S, tapeZ + tapeD * 0.08);
      animGroup.add(reel);
    }
    reelGeo.dispose();

    const winGeo = makeRoundedBox(tapeW * 0.72, 0.004 * S, tapeD * 0.42, 0.002 * S, 1, 2.2);
    const winMesh = makeMesh('betamax_cassette_window', winGeo, matGlass, false);
    winMesh.position.set(L.bayCenterX, tapeY + tapeH * 0.5 + 0.004 * S, tapeZ + tapeD * 0.08);
    animGroup.add(winMesh);
    winGeo.dispose();

    mountSurfaceDecal('betamax_cassette_label', tapeMesh, matTapeLabelDecal, [tapeW * 0.78, tapeD * 0.34], {
      face: '+y',
      offsetUV: [0, tapeD * 0.26],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // ---- 3. Hinged Top-Loading Cassette Lid (Zeroed lid_pivot at upper-rear rim) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-62, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.02, 0, 0] });

  const lidCenterZ = L.bayD * 0.5 - 0.008 * S;
  const lidFrameGeo = makeRecessedPanel(L.bayW + 0.008 * S, L.lidThick, L.bayD + 0.006 * S, 0.024 * S, L.lidThick * 0.58, 0.005 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('betamax_cassette_lid', lidFrameGeo, matFaceplate));
  lidFrame.position.set(0, L.lidThick * 0.5, lidCenterZ);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidGlassGeo = makeRoundedBox(L.bayW - 0.044 * S, 0.006 * S, L.bayD - 0.046 * S, 0.002 * S, 1, 2.2);
  const lidGlass = markNamedPart(makeMesh('betamax_lid_window', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, L.lidThick * 0.62, lidCenterZ);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.42, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const lidLip = makeMesh('betamax_lid_eject_lip', lidLipGeo, matChrome);
  lidLip.position.set(0, L.lidThick * 0.65, lidCenterZ + L.bayD * 0.5 + 0.004 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.026 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [idx, hx] of [[1, -L.bayW * 0.34], [2, L.bayW * 0.34]]) {
    const knuckle = makeMesh(`betamax_hinge_knuckle_${idx}`, knuckleGeo, matChrome);
    knuckle.position.set(hx, 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // ---- 4. Front Control Panel (+Z Face): Piano Keys, VFD Counter, Dials & Jacks ----
  const keyBankW = L.bodyW * 0.42;
  const keyBankH = 0.044 * S;
  const keyBankX = -L.bodyW * 0.5 + keyBankW * 0.5 + 0.028 * S;
  const keyBankY = L.footH + 0.046 * S;

  const keyRecessGeo = makeRecessedPanel(keyBankW, keyBankH, 0.018 * S, 0.008 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  const keyRecess = makeMesh('betamax_key_bank_bezel', keyRecessGeo, matChassis);
  keyRecess.position.set(keyBankX, keyBankY, L.faceZ + L.faceThick * 0.5 + 0.006 * S);
  animGroup.add(keyRecess);
  keyRecessGeo.dispose();

  const keyCount = 6;
  const keyPitch = (keyBankW - 0.024 * S) / keyCount;
  const keyW = keyPitch * 0.78;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, 0.024 * S, 0.028 * S, 0.004 * S, 1, 2.5));
  const keyNames = ['rec', 'play', 'rew', 'ff', 'stop', 'eject'];
  for (let i = 0; i < keyCount; i++) {
    const kx = keyBankX - (keyCount - 1) * 0.5 * keyPitch + i * keyPitch;
    const isRec = i === 0;
    const isEject = i === keyCount - 1;
    const kMesh = makeMesh(`betamax_key_${keyNames[i]}`, keyGeo, isRec ? matRecKey : (isEject ? matChrome : matKeyDark));
    kMesh.position.set(kx, keyBankY - (i === 1 ? 0.003 * S : 0), L.faceZ + L.faceThick * 0.5 + 0.014 * S);
    kMesh.rotation.x = i === 1 ? 0.14 : 0.04;
    animGroup.add(kMesh);
  }
  keyGeo.dispose();

  // Front Brand Badge above piano keys
  const badgePlateGeo = makeRoundedBox(0.115 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const badgePlate = makeMesh('betamax_brand_badge_plate', badgePlateGeo, matChrome);
  badgePlate.position.set(keyBankX - keyBankW * 0.22, L.footH + L.bodyH * 0.74, L.faceZ + L.faceThick * 0.5 + 0.004 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();
  mountSurfaceDecal('betamax_brand_badge', badgePlate, matBadgeDecal, [0.104 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Status LEDs (REC + PLAY/POWER)
  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledRec = makeMesh('betamax_led_rec', ledGeo, matLedRec, false);
  ledRec.position.set(keyBankX + keyBankW * 0.16, L.footH + L.bodyH * 0.74, L.faceZ + L.faceThick * 0.5 + 0.004 * S);
  animGroup.add(ledRec);

  const ledPlay = makeMesh('betamax_led_play', ledGeo, matLedPlay, false);
  ledPlay.position.set(keyBankX + keyBankW * 0.28, L.footH + L.bodyH * 0.74, L.faceZ + L.faceThick * 0.5 + 0.004 * S);
  animGroup.add(ledPlay);
  ledGeo.dispose();

  // Center-Right VFD Digital Clock & Tape Counter Window
  const vfdW = L.bodyW * 0.28;
  const vfdH = 0.054 * S;
  const vfdX = L.bodyW * 0.08;
  const vfdY = L.footH + L.bodyH * 0.62;
  const vfdBezelGeo = makeRecessedPanel(vfdW, vfdH, 0.016 * S, 0.008 * S, 0.010 * S, 0.004 * S, { face: '+z' });
  const vfdBezel = markNamedPart(makeMesh('betamax_vfd_bezel', vfdBezelGeo, matChassis));
  vfdBezel.position.set(vfdX, vfdY, L.faceZ + L.faceThick * 0.5 + 0.006 * S);
  animGroup.add(vfdBezel);
  vfdBezelGeo.dispose();

  const vfdBackGeo = makeRoundedBox(vfdW - 0.018 * S, vfdH - 0.018 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const vfdBack = makeMesh('betamax_vfd_screen_back', vfdBackGeo, matKeyDark, false);
  vfdBack.position.set(vfdX, vfdY, L.faceZ + L.faceThick * 0.5 + 0.005 * S);
  animGroup.add(vfdBack);
  vfdBackGeo.dispose();

  mountSurfaceDecal('betamax_vfd_readout', vfdBack, matVfdDecal, [vfdW - 0.022 * S, vfdH - 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(vfdW - 0.014 * S, vfdH - 0.014 * S, 0.004 * S, 0.001 * S, 1, 2.0);
  const vfdGlass = makeMesh('betamax_vfd_glass', vfdGlassGeo, matGlass, false);
  vfdGlass.position.set(vfdX, vfdY, L.faceZ + L.faceThick * 0.5 + 0.012 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // Power Rocker Switch & Mic/Headphone Jacks below VFD
  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const powerRocker = markNamedPart(makeMesh('betamax_power_switch', rockerGeo, matChrome));
  powerRocker.position.set(vfdX - vfdW * 0.34, L.footH + 0.044 * S, L.faceZ + L.faceThick * 0.5 + 0.008 * S);
  powerRocker.rotation.x = -0.14;
  animGroup.add(powerRocker);
  rockerGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0],
    [L.rJack, 0],
    [L.rJack, 0.010 * S],
    [L.rJack * 0.62, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(10, 8));
  jackGeo.rotateX(Math.PI * 0.5);
  for (const [idx, jx] of [[1, vfdX + 0.012 * S], [2, vfdX + 0.040 * S]]) {
    const jack = makeMesh(`betamax_front_jack_${idx}`, jackGeo, matChrome);
    jack.position.set(jx, L.footH + 0.044 * S, L.faceZ + L.faceThick * 0.5 + 0.002 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // Twin Rotary VHF/UHF Tuner Dials on Far Right
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.008 * S],
    [L.rDial * 0.90, 0.010 * S],
    [L.rDial * 0.86, 0.026 * S],
    [L.rDial * 0.78, 0.030 * S],
    [0, 0.030 * S]
  ], lodSeg(16, 12));
  dialGeo.rotateX(Math.PI * 0.5);
  const pipGeo = makeRoundedBox(0.005 * S, 0.012 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  const dialX = L.bodyW * 0.5 - 0.056 * S;
  for (const [idx, dy, rotZ] of [[1, L.footH + L.bodyH * 0.68, 0.45], [2, L.footH + L.bodyH * 0.30, -0.60]]) {
    const dial = markNamedPart(makeMesh(`betamax_tuner_dial_${idx}`, dialGeo, idx === 1 ? matChrome : matKeyDark));
    dial.position.set(dialX, dy, L.faceZ + L.faceThick * 0.5 + 0.002 * S);
    animGroup.add(dial);

    const pip = makeMesh(`betamax_dial_pip_${idx}`, pipGeo, matRecKey);
    pip.position.set(
      dialX - Math.sin(rotZ) * L.rDial * 0.52,
      dy + Math.cos(rotZ) * L.rDial * 0.52,
      L.faceZ + L.faceThick * 0.5 + 0.031 * S
    );
    pip.rotation.z = rotZ;
    animGroup.add(pip);
  }
  dialGeo.dispose();
  pipGeo.dispose();

  // ---- 5. Top-Right Ventilation Louvers & Optional Analog VU Meter Pod ----
  const louverW = L.rightW * 0.76;
  const louverGeo = makeRoundedBox(louverW, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const lz = -L.bayD * 0.32 + i * 0.028 * S;
    const louver = makeMesh(`betamax_top_louver_${i + 1}`, louverGeo, matKeyDark);
    louver.position.set(L.rightCenterX, L.deckTopY + 0.002 * S, lz);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  if (hasAnalogMeters) {
    const podW = L.rightW * 0.84;
    const podH = 0.068 * S;
    const podD = 0.115 * S;
    const podZ = L.bayD * 0.24;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.010 * S, 2, smoothK, 0.86));
    const podMesh = markNamedPart(makeMesh('betamax_vu_meter_pod', podGeo, matCabinet));
    podMesh.position.set(L.rightCenterX, L.deckTopY + podH * 0.5 - 0.006 * S, podZ);
    animGroup.add(podMesh);
    podGeo.dispose();

    const vuScreenGeo = makeRoundedBox(podW * 0.82, podH * 0.62, 0.006 * S, 0.002 * S, 1, 2.2);
    const vuScreen = makeMesh('betamax_vu_screen_back', vuScreenGeo, matKeyDark, false);
    vuScreen.position.set(L.rightCenterX, L.deckTopY + podH * 0.48 - 0.004 * S, podZ + podD * 0.48);
    animGroup.add(vuScreen);
    vuScreenGeo.dispose();

    mountSurfaceDecal('betamax_vu_meter_face', vuScreen, matVuDecal, [podW * 0.78, podH * 0.56], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const vuGlassGeo = makeRoundedBox(podW * 0.84, podH * 0.64, 0.004 * S, 0.002 * S, 1, 2.0);
    const vuGlass = makeMesh('betamax_vu_glass', vuGlassGeo, matGlass, false);
    vuGlass.position.set(L.rightCenterX, L.deckTopY + podH * 0.48 - 0.004 * S, podZ + podD * 0.52);
    animGroup.add(vuGlass);
    vuGlassGeo.dispose();

    const miniKnobGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.010 * S, 0.012 * S],
      [0.008 * S, 0.014 * S],
      [0, 0.014 * S]
    ], lodSeg(10, 8));
    for (const [idx, kx] of [[1, -podW * 0.24], [2, podW * 0.24]]) {
      const mk = makeMesh(`betamax_meter_trim_knob_${idx}`, miniKnobGeo, matChrome);
      mk.position.set(L.rightCenterX + kx, L.deckTopY + podH - 0.008 * S, podZ);
      animGroup.add(mk);
    }
    miniKnobGeo.dispose();
  }

  // ---- 6. Rear Panel (-Z Face): RCA A/V Jacks, RF Coax, Heatsink, Power Cord & Spec Plate ----
  const ioRecessGeo = makeRecessedPanel(L.bodyW * 0.34, 0.068 * S, 0.016 * S, 0.008 * S, 0.010 * S, 0.004 * S, { face: '-z' });
  const ioRecess = makeMesh('betamax_rear_io_bay', ioRecessGeo, matKeyDark);
  ioRecess.position.set(-L.bodyW * 0.24, L.footH + L.bodyH * 0.54, L.backZ - 0.006 * S);
  animGroup.add(ioRecess);
  ioRecessGeo.dispose();

  const rcaGeo = makeLatheProfile([
    [0, 0],
    [0.0085 * S, 0],
    [0.0085 * S, 0.012 * S],
    [0.006 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(10, 8));
  rcaGeo.rotateX(-Math.PI * 0.5);
  const rcaSpecs = [
    ['video_out', -L.bodyW * 0.34, matRcaYellow],
    ['audio_l', -L.bodyW * 0.28, matRcaWhite],
    ['audio_r', -L.bodyW * 0.22, matRcaRed]
  ];
  for (const [tag, rx, rMat] of rcaSpecs) {
    const rca = makeMesh(`betamax_rca_${tag}`, rcaGeo, rMat);
    rca.position.set(rx, L.footH + L.bodyH * 0.54, L.backZ - 0.008 * S);
    animGroup.add(rca);
  }
  rcaGeo.dispose();

  const rfGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.008 * S],
    [0.0075 * S, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(10, 8));
  rfGeo.rotateX(-Math.PI * 0.5);
  for (const [idx, rfx] of [[1, -L.bodyW * 0.14], [2, -L.bodyW * 0.09]]) {
    const rf = makeMesh(`betamax_rf_coax_${idx}`, rfGeo, matChrome);
    rf.position.set(rfx, L.footH + L.bodyH * 0.54, L.backZ - 0.008 * S);
    animGroup.add(rf);
  }
  rfGeo.dispose();

  // Rear Heatsink Fins on Back-Right
  const finGeo = makeRoundedBox(0.008 * S, L.bodyH * 0.56, 0.020 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`betamax_rear_heatsink_${i + 1}`, finGeo, matKeyDark);
    fin.position.set(L.bodyW * 0.26 + i * 0.022 * S, L.footH + L.bodyH * 0.52, L.backZ - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // AC Power Cord Strain Relief & Stub
  const cordGeo = makeTaperedTube([
    [L.bodyW * 0.40, L.footH + 0.042 * S, L.backZ + 0.004 * S],
    [L.bodyW * 0.40, L.footH + 0.040 * S, L.backZ - 0.028 * S],
    [L.bodyW * 0.36, L.footH + 0.020 * S, L.backZ - 0.056 * S],
    [L.bodyW * 0.28, L.footH + 0.012 * S, L.backZ - 0.052 * S]
  ], [0.011 * S, 0.0075 * S, 0.0065 * S, 0.0065 * S], 12, 8);
  const cordMesh = makeMesh('betamax_power_cord', cordGeo, matKeyDark);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  mountSurfaceDecal('betamax_rear_spec_plate', backMesh, matRearSpecDecal, [0.115 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [-0.045 * S, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [L.bayCenterX, L.bayFloorY + 0.024 * S, 0.020 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rightCenterX, L.deckTopY + (hasAnalogMeters ? 0.068 * S : 0.004 * S), hasAnalogMeters ? L.bayD * 0.24 : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerPlinth, bayMesh, rightDeck, faceMesh], {
    name: 'col_betamax_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidFrame, {
    name: 'col_betamax_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}