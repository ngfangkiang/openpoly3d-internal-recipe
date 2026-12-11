// Asset: overlock_serger_machine | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// 4-thread tabletop overlock serger with hinged looper cover, recessed looper bay, telescoping thread tree, and corded foot pedal.

export const meta = {
  id: 'overlock_serger_machine',
  name: 'Overlock Serger Machine',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'sewing', 'serger', 'overlock', 'tailoring', 'atelier', 'machine', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed looper cavity for thread guides or maintenance tools',
    top_stack: 'Top deck of the serger housing for pincushions or spool accessories',
    slot_1: 'Needle plate work deck for fabric swatches or seam guides'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_ivory',
      options: ['atelier_ivory', 'mint_retro', 'studio_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasFootPedalAndTrimBin: {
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
      label: 'Atelier Ivory 4-Thread Serger',
      values: { colorway: 'atelier_ivory', accentColor: '', spoolCount: 4, hasFootPedalAndTrimBin: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint 2-Thread Overlocker',
      values: { colorway: 'mint_retro', accentColor: '', spoolCount: 2, hasFootPedalAndTrimBin: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Pro Graphite Open-Bay Serger',
      values: { colorway: 'studio_graphite', accentColor: '', spoolCount: 4, hasFootPedalAndTrimBin: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Atelier Lit Serger',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', spoolCount: 3, hasFootPedalAndTrimBin: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Mint 3-Thread Bench Unit',
      values: { colorway: 'mint_retro', accentColor: '#FF9E2C', spoolCount: 3, hasFootPedalAndTrimBin: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tailor_cutting_mat',
    'wooden_thread_rack',
    'vintage_dressmaker_shears',
    'artisan_steam_iron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, attachCenteredSpinMesh,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_ivory', 'mint_retro', 'studio_graphite'], 'atelier_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolCount = clampInt(options.spoolCount, 2, 4, 4);
  const hasFootPedalAndTrimBin = options.hasFootPedalAndTrimBin !== undefined ? Boolean(options.hasFootPedalAndTrimBin) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoolCount, hasFootPedalAndTrimBin, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    atelier_ivory: {
      body: '#F2EDE2',
      bodyAlt: '#E2DACB',
      trim: '#3D444E',
      rubber: '#2A2F36',
      chrome: '#C4CFD9',
      brass: '#D4A24C',
      bin: '#9AD4F2',
      led: '#FFF2CC',
      lcdBg: '#1C2E3A',
      lcdFg: '#64E9FF',
      threads: ['#D94A5A', '#E5A93B', '#3E8EDE', '#41A878']
    },
    mint_retro: {
      body: '#8CC9B8',
      bodyAlt: '#F5EFE2',
      trim: '#364A47',
      rubber: '#283032',
      chrome: '#C8D2DA',
      brass: '#DBA94F',
      bin: '#B5E4D8',
      led: '#FFE59E',
      lcdBg: '#1F3633',
      lcdFg: '#96FFE0',
      threads: ['#E05A47', '#F2C14E', '#3A7CA5', '#D96B98']
    },
    studio_graphite: {
      body: '#48505C',
      bodyAlt: '#383F49',
      trim: '#252A32',
      rubber: '#1E2228',
      chrome: '#BCC7D2',
      brass: '#D8A24A',
      bin: '#7CC4E8',
      led: '#00E5FF',
      lcdBg: '#141B24',
      lcdFg: '#00E5FF',
      threads: ['#FF5C6C', '#FFB830', '#38B6FF', '#5CE1A6']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_ivory;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.024 * S;
  const baseW = 0.56 * S;
  const baseH = 0.105 * S;
  const baseD = 0.30 * S;
  const baseTopY = footH + baseH;

  const colW = 0.33 * S;
  const colH = 0.248 * S;
  const colD = 0.285 * S;
  const colX = -0.105 * S;
  const colZ = -0.008 * S;
  const colTopY = baseTopY + colH;

  const headW = 0.245 * S;
  const headH = 0.145 * S;
  const headD = 0.215 * S;
  const headX = 0.145 * S;
  const headY = baseTopY + 0.175 * S;
  const headZ = 0.015 * S;

  const bayW = 0.295 * S;
  const bayH = 0.145 * S;
  const bayD = 0.095 * S;
  const bayX = colX + 0.008 * S;
  const bayY = footH + 0.092 * S;
  const bayFrontZ = baseD * 0.5 + 0.008 * S;

  const shelfW = 0.48 * S;
  const shelfH = 0.050 * S;
  const shelfD = 0.145 * S;
  const shelfX = -0.015 * S;
  const shelfZ = -baseD * 0.5 - shelfD * 0.34;
  const shelfTopY = footH + shelfH;

  const mastX = -0.015 * S;
  const mastZ = shelfZ - shelfD * 0.30;
  const mastTopY = 0.64 * S;

  const rWheel = 0.056 * S;
  const wheelX = colX - colW * 0.5 - 0.032 * S;
  const wheelY = baseTopY + 0.105 * S;
  const wheelZ = colZ + 0.01 * S;

  const pedalX = -baseW * 0.5 - 0.165 * S;
  const pedalZ = 0.09 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY,
    colW, colH, colD, colX, colZ, colTopY,
    headW, headH, headD, headX, headY, headZ,
    bayW, bayH, bayD, bayX, bayY, bayFrontZ,
    shelfW, shelfH, shelfD, shelfX, shelfZ, shelfTopY,
    mastX, mastZ, mastTopY,
    rWheel, wheelX, wheelY, wheelZ,
    pedalX, pedalZ,
    spoolCount
  });

  const smoothVal = Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4));

  const matBody = makeMat('mat_serger_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25,
    weathering: 'none'
  });
  const matBodyAlt = makeMat('mat_serger_body_alt', 'secondary_trim', {
    color: pal.bodyAlt, roughness: 0.48, metalness: 0.03,
    weathering: 'none'
  });
  const matTrim = makeMat('mat_serger_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
  });
  const matRubber = makeMat('mat_serger_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.30
  });
  const matChrome = makeMat('mat_serger_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_serger_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matBin = makeMat('mat_serger_bin', 'glass_clear', {
    color: pal.bin, roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_serger_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_serger_power_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.16, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  const threadMats = [];
  for (let i = 0; i < 4; i++) {
    threadMats.push(makeMat(`mat_serger_thread_${i + 1}`, 'cloth_accent', {
      color: pal.threads[i], roughness: 0.88, metalness: 0.02,
      microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
    }));
  }

  const matLcdDecal = makeCanvasDecal('mat_serger_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.lcdFg;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OVERLOCK 4T-PRO', 24, 50, w - 48);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DIFF 1.0  LEN 3.0', 24, 92, w - 48);
    ctx2d.strokeStyle = pal.lcdFg;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let sx = 24; sx < w - 28; sx += 18) {
      ctx2d.moveTo(sx, 118);
      ctx2d.lineTo(sx + 9, 138);
      ctx2d.lineTo(sx + 18, 118);
    }
    ctx2d.stroke();
  }, {
    width: 256, height: 160, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: pal.lcdFg, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.lcdFg, nightEmissiveIntensity: 0.85
  });

  const matThreadChart = makeCanvasDecal('mat_serger_thread_chart', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3D444E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#252A32';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOOPER GUIDE', w * 0.5, 34, w - 24);
    const cols = ['#D94A5A', '#E5A93B', '#3E8EDE', '#41A878'];
    for (let i = 0; i < 4; i++) {
      const yRow = 58 + i * 24;
      ctx2d.strokeStyle = cols[i];
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(24, yRow);
      ctx2d.bezierCurveTo(w * 0.35, yRow - 12, w * 0.65, yRow + 12, w - 24, yRow);
      ctx2d.stroke();
      ctx2d.fillStyle = cols[i];
      ctx2d.beginPath();
      ctx2d.arc(w - 24, yRow, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 160, roughness: 0.45, metalness: 0.04, transparent: false });

  const matRearPlate = makeCanvasDecal('mat_serger_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#282E36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5ECF2';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL OL-4000', w * 0.5, 48, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('240V ~ 110W  1300 SPM', w * 0.5, 84, w - 32);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.32, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_ivory;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_serger_body) matByName.mat_serger_body.color.set(p.body);
    if (matByName.mat_serger_body_alt) matByName.mat_serger_body_alt.color.set(p.bodyAlt);
    if (matByName.mat_serger_trim) matByName.mat_serger_trim.color.set(p.trim);
    if (matByName.mat_serger_rubber) matByName.mat_serger_rubber.color.set(p.rubber);
    if (matByName.mat_serger_chrome) matByName.mat_serger_chrome.color.set(p.chrome);
    if (matByName.mat_serger_brass) matByName.mat_serger_brass.color.set(p.brass);
    if (matByName.mat_serger_bin) matByName.mat_serger_bin.color.set(p.bin);
    for (let i = 0; i < 4; i++) {
      const tm = matByName[`mat_serger_thread_${i + 1}`];
      if (tm) tm.color.set(p.threads[i]);
    }
    if (matByName.mat_serger_led) {
      matByName.mat_serger_led.color.set(lHex);
      setDayEmissive(matByName.mat_serger_led, lHex, 0.20);
      setNightEmissive(matByName.mat_serger_led, lHex, 1.45);
    }
    if (matByName.mat_serger_power_led) {
      setDayEmissive(matByName.mat_serger_power_led, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_serger_power_led, '#3FB950', 1.25);
    }
    if (matByName.mat_serger_lcd_decal) {
      setDayEmissive(matByName.mat_serger_lcd_decal, p.lcdFg, 0.14);
      setNightEmissive(matByName.mat_serger_lcd_decal, p.lcdFg, 0.85);
    }
  });

  // 1. Suction Feet & Main Base Bed
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.92, L.footH * 0.45],
    [rFoot * 0.68, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  for (const [fx, fz, fTag] of [
    [-L.baseW * 0.41, L.baseD * 0.36, 'rf'],
    [L.baseW * 0.41, L.baseD * 0.36, 'lf'],
    [-L.baseW * 0.41, -L.baseD * 0.36, 'rb'],
    [L.baseW * 0.41, -L.baseD * 0.36, 'lb']
  ]) {
    const foot = makeMesh(`serger_foot_${fTag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, smoothVal, 0.97));
  const basePlinth = markNamedPart(makeMesh('serger_base_bed', basePlinthGeo, matBodyAlt));
  basePlinth.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  // Left Free-Arm Work Deck & Brushed Steel Needle Plate
  const needlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.215 * S, 0.014 * S, 0.215 * S, 0.006 * S, 1, 3.0));
  const needlePlate = markNamedPart(makeMesh('serger_needle_plate', needlePlateGeo, matChrome));
  needlePlate.position.set(0.155 * S, L.baseTopY + 0.005 * S, 0.018 * S);
  animGroup.add(needlePlate);
  needlePlateGeo.dispose();

  // Feed Dog Slot & Seam Guide Grooves on Needle Plate
  const feedDogGeo = makeRoundedBox(0.052 * S, 0.008 * S, 0.022 * S, 0.002 * S, 1, 3.0);
  const feedDog = makeMesh('serger_feed_dog', feedDogGeo, matTrim);
  feedDog.position.set(0.165 * S, L.baseTopY + 0.012 * S, 0.028 * S);
  animGroup.add(feedDog);
  feedDogGeo.dispose();

  // 2. Main Right Motor Column & Upper Sewing Head Overhang
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.028 * S, 2, smoothVal, 0.95));
  const colMesh = markNamedPart(makeMesh('serger_motor_column', colGeo, matBody));
  colMesh.position.set(L.colX, L.baseTopY + L.colH * 0.5 - 0.012 * S, L.colZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  // Upper Overhang Neck Bridge & Sewing Head
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.024 * S, 2, smoothVal, 0.96));
  const headMesh = markNamedPart(makeMesh('serger_sewing_head', headGeo, matBody));
  headMesh.position.set(L.headX, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Left End Face Cap on Sewing Head (sculpted accent plate)
  const headCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.headH * 0.84, L.headD * 0.84, 0.010 * S, 1, 2.8));
  const headCap = makeMesh('serger_head_cap', headCapGeo, matBodyAlt);
  headCap.position.set(L.headX + L.headW * 0.5 + 0.004 * S, L.headY, L.headZ);
  animGroup.add(headCap);
  headCapGeo.dispose();

  // 3. Recessed Hollow Looper Bay (Front Lower Column) + Internal Loopers
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.020 * S, L.bayD * 0.72, 0.008 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('serger_looper_bay', bayGeo, matTrim));
  bayMesh.position.set(L.bayX, L.bayY, L.bayFrontZ - L.bayD * 0.5);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Internal Looper Drive Shaft, Upper & Lower Loopers
  const looperShaft = makeStrutBetween(
    'serger_looper_shaft',
    [L.bayX - L.bayW * 0.38, L.bayY - 0.018 * S, L.bayFrontZ - 0.042 * S],
    [L.bayX + L.bayW * 0.36, L.bayY - 0.018 * S, L.bayFrontZ - 0.042 * S],
    0.009 * S, matChrome, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  looperShaft.castShadow = false;

  const upperLooperPts = [
    [L.bayX - 0.055 * S, L.bayY - 0.022 * S, L.bayFrontZ - 0.036 * S],
    [L.bayX + 0.015 * S, L.bayY + 0.016 * S, L.bayFrontZ - 0.026 * S],
    [L.bayX + 0.088 * S, L.bayY + 0.038 * S, L.bayFrontZ - 0.024 * S]
  ];
  const upperLooperGeo = makeTaperedTube(upperLooperPts, [0.008 * S, 0.006 * S, 0.003 * S], 10, 6);
  const upperLooper = makeMesh('serger_upper_looper', upperLooperGeo, matChrome, false);
  animGroup.add(upperLooper);
  upperLooperGeo.dispose();

  const lowerLooperPts = [
    [L.bayX - 0.080 * S, L.bayY - 0.032 * S, L.bayFrontZ - 0.032 * S],
    [L.bayX + 0.010 * S, L.bayY - 0.018 * S, L.bayFrontZ - 0.022 * S],
    [L.bayX + 0.095 * S, L.bayY + 0.005 * S, L.bayFrontZ - 0.022 * S]
  ];
  const lowerLooperGeo = makeTaperedTube(lowerLooperPts, [0.008 * S, 0.0055 * S, 0.003 * S], 10, 6);
  const lowerLooper = makeMesh('serger_lower_looper', lowerLooperGeo, matBrass, false);
  animGroup.add(lowerLooper);
  lowerLooperGeo.dispose();

  // Color-coded Threading Guide Chart inside Looper Bay back wall
  const chartPlateGeo = makeRoundedBox(L.bayW * 0.72, L.bayH * 0.56, 0.006 * S, 0.002 * S, 1, 2.5);
  const chartPlate = makeMesh('serger_chart_backing', chartPlateGeo, matBodyAlt, false);
  chartPlate.position.set(L.bayX - 0.01 * S, L.bayY + 0.016 * S, L.bayFrontZ - L.bayD * 0.68);
  animGroup.add(chartPlate);
  chartPlateGeo.dispose();

  mountSurfaceDecal('serger_threading_chart_decal', chartPlate, matThreadChart, [L.bayW * 0.66, L.bayH * 0.50], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 4. Hinged Front Looper Cover Door (door_r_pivot, opens outward around -Y)
  const doorHingeX = L.bayX - L.bayW * 0.5;
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, L.bayY, L.bayFrontZ + 0.006 * S], {
    role: 'looper_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.016 * S, L.bayH + 0.012 * S, 0.022 * S, 0.009 * S, 2, smoothVal));
  const doorMesh = markNamedPart(makeMesh('serger_looper_door', doorGeo, matBody));
  doorMesh.position.set(L.bayW * 0.5, 0, 0.008 * S);
  doorROffset.add(doorMesh);
  doorGeo.dispose();

  // Door Finger-Grip Ridge & Hinge Knuckles
  const doorGripGeo = makeRoundedBox(0.016 * S, L.bayH * 0.52, 0.012 * S, 0.004 * S, 1, 2.8);
  const doorGrip = makeMesh('serger_door_grip', doorGripGeo, matTrim);
  doorGrip.position.set(L.bayW - 0.016 * S, 0, 0.018 * S);
  doorROffset.add(doorGrip);
  doorGripGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.028 * S, 8);
  for (const [hIdx, hy] of [[1, -L.bayH * 0.30], [2, L.bayH * 0.30]]) {
    const knuckle = makeMesh(`serger_door_hinge_${hIdx}`, hingeKnuckleGeo, matChrome);
    knuckle.position.set(0, hy, 0);
    doorROffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 5. Needle Bar, Twin Needles, Presser Foot, Upper Knife & LED Work Light
  const needleX = 0.172 * S;
  const needleZ = 0.030 * S;
  makeStrutBetween(
    'serger_needle_bar',
    [needleX, L.headY - L.headH * 0.35, needleZ],
    [needleX, L.baseTopY + 0.056 * S, needleZ],
    0.009 * S, matChrome, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const needleClamp = makeMesh('serger_needle_clamp', clampGeo, matTrim);
  needleClamp.position.set(needleX, L.baseTopY + 0.056 * S, needleZ);
  animGroup.add(needleClamp);
  clampGeo.dispose();

  for (const [nIdx, nxOff] of [[1, -0.004 * S], [2, 0.004 * S]]) {
    makeStrutBetween(
      `serger_needle_${nIdx}`,
      [needleX + nxOff, L.baseTopY + 0.052 * S, needleZ],
      [needleX + nxOff, L.baseTopY + 0.018 * S, needleZ],
      [0.0022 * S, 0.0012 * S], matChrome, { embedA: 0.006 * S, embedB: 0.002 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Presser Foot Shank & Foot
  makeStrutBetween(
    'serger_presser_shank',
    [needleX + 0.024 * S, L.headY - L.headH * 0.35, needleZ - 0.018 * S],
    [needleX + 0.024 * S, L.baseTopY + 0.022 * S, needleZ - 0.018 * S],
    0.007 * S, matChrome, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  const footPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.036 * S], [0.018 * S, -0.036 * S], [0.016 * S, 0.034 * S], [0, 0.044 * S], [-0.016 * S, 0.034 * S]],
    0.008 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const presserFoot = markNamedPart(makeMesh('serger_presser_foot', footPlateGeo, matChrome));
  presserFoot.position.set(needleX + 0.008 * S, L.baseTopY + 0.018 * S, needleZ + 0.006 * S);
  animGroup.add(presserFoot);
  footPlateGeo.dispose();

  // Upper Trimming Knife Blade beside Presser Foot
  const knifeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.034 * S, 0.018 * S, 0.002 * S, 1, 2.8));
  const upperKnife = makeMesh('serger_upper_knife', knifeGeo, matChrome);
  upperKnife.position.set(needleX - 0.024 * S, L.baseTopY + 0.032 * S, needleZ + 0.022 * S);
  animGroup.add(upperKnife);
  knifeGeo.dispose();

  // Recessed LED Work Light Strip under Sewing Head Overhang
  const ledHousingGeo = makeRoundedBox(0.072 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.6);
  const ledHousing = makeMesh('serger_led_housing', ledHousingGeo, matTrim);
  ledHousing.position.set(L.headX - 0.018 * S, L.headY - L.headH * 0.5 - 0.002 * S, L.headZ + 0.028 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.058 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  const ledLens = markNamedPart(makeMesh('serger_work_light', ledLensGeo, matLed, false));
  ledLens.position.set(L.headX - 0.018 * S, L.headY - L.headH * 0.5 - 0.008 * S, L.headZ + 0.028 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Presser Foot Lifter Lever (lever_pivot on rear of sewing head)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.headX + 0.02 * S, L.headY - 0.025 * S, L.headZ - L.headD * 0.5], {
    role: 'presser_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 0] }
  }));
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  const leverArm = makeMesh('serger_presser_lever', leverArmGeo, matTrim);
  leverArm.position.set(0, 0, -0.024 * S);
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  // 6. Front Upper Control Deck: Color-Coded Tension Dials & Stitch LCD Screen
  const rTension = 0.019 * S;
  const dialSlotGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const dialWheelGeo = makeLatheProfile([
    [0, -0.008 * S], [rTension, -0.008 * S], [rTension, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(14, 10));
  const dialRingGeo = new THREE.TorusGeometry(rTension * 0.88, 0.0038 * S, 6, 14);

  const dialSpan = (L.spoolCount - 1) * 0.048 * S;
  const dialCenterX = L.colX + 0.032 * S;
  const dialY = L.colTopY - 0.068 * S;
  const dialZ = L.colZ + L.colD * 0.5;

  for (let i = 0; i < L.spoolCount; i++) {
    const dx = dialCenterX - dialSpan * 0.5 + i * 0.048 * S;
    const slot = makeMesh(`serger_tension_slot_${i + 1}`, dialSlotGeo, matTrim);
    slot.position.set(dx, dialY, dialZ + 0.002 * S);
    animGroup.add(slot);

    const wheel = makeMesh(`serger_tension_dial_${i + 1}`, dialWheelGeo, matBodyAlt);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(dx, dialY, dialZ + 0.010 * S);
    animGroup.add(wheel);

    const ring = makeMesh(`serger_tension_ring_${i + 1}`, dialRingGeo, threadMats[i]);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(dx + 0.009 * S, dialY, dialZ + 0.010 * S);
    animGroup.add(ring);
  }
  dialSlotGeo.dispose();
  dialWheelGeo.dispose();
  dialRingGeo.dispose();

  // LCD Stitch Readout Panel on Front Sewing Head
  const lcdBezelGeo = makeRoundedBox(0.118 * S, 0.072 * S, 0.014 * S, 0.005 * S, 1, 2.8);
  const lcdBezel = markNamedPart(makeMesh('serger_lcd_bezel', lcdBezelGeo, matTrim));
  lcdBezel.position.set(L.headX - 0.015 * S, L.headY + 0.012 * S, L.headZ + L.headD * 0.5 + 0.003 * S);
  animGroup.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('serger_lcd_screen', lcdBezel, matLcdDecal, [0.102 * S, 0.058 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Right-Side Handwheel (handwheel_pivot), Stitch Dials & Power Switch (-X face)
  const colRightX = L.colX - L.colW * 0.5;
  makeStrutBetween(
    'serger_handwheel_axle',
    [colRightX + 0.025 * S, L.wheelY, L.wheelZ],
    [L.wheelX, L.wheelY, L.wheelZ],
    0.016 * S, matChrome, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );

  const handwheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [L.wheelX, L.wheelY, L.wheelZ], {
    role: 'handwheel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const wheelGroup = makeGroup('serger_handwheel_group');
  const wheelGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rWheel * 0.86, -0.022 * S],
    [L.rWheel, -0.014 * S],
    [L.rWheel, 0.014 * S],
    [L.rWheel * 0.88, 0.022 * S],
    [L.rWheel * 0.42, 0.022 * S],
    [L.rWheel * 0.36, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(20, 14));
  const wheelMesh = makeMesh('serger_handwheel', wheelGeo, matBodyAlt);
  wheelMesh.rotation.z = Math.PI * 0.5;
  wheelGroup.add(wheelMesh);
  wheelGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel * 0.96, 0.006 * S, 8, 18);
  const wheelRim = makeMesh('serger_handwheel_grip', wheelRimGeo, matRubber);
  wheelRim.rotation.y = Math.PI * 0.5;
  wheelGroup.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHubGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.014 * S, 10);
  const wheelHub = makeMesh('serger_handwheel_hub', wheelHubGeo, matChrome);
  wheelHub.rotation.z = Math.PI * 0.5;
  wheelHub.position.set(-0.018 * S, 0, 0);
  wheelGroup.add(wheelHub);
  wheelHubGeo.dispose();

  attachCenteredSpinMesh(handwheelPivot, wheelGroup, 'x');

  // Differential Feed & Stitch Length Side Dials (-X face)
  const rSideDial = 0.021 * S;
  const sideDialGeo = makeLatheProfile([
    [0, 0], [rSideDial, 0], [rSideDial * 0.92, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10));
  for (const [dIdx, dy, dz] of [
    [1, L.baseTopY + 0.055 * S, L.colZ + 0.075 * S],
    [2, L.baseTopY + 0.055 * S, L.colZ - 0.068 * S]
  ]) {
    const sDial = makeMesh(`serger_side_dial_${dIdx}`, sideDialGeo, matTrim);
    sDial.rotation.z = Math.PI * 0.5;
    sDial.position.set(colRightX + 0.004 * S, dy, dz);
    animGroup.add(sDial);
  }
  sideDialGeo.dispose();

  // Power Rocker Switch & Glowing Power LED (-X lower rear)
  const switchBezelGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.028 * S, 0.004 * S, 1, 2.6);
  const switchBezel = makeMesh('serger_power_switch', switchBezelGeo, matRubber);
  switchBezel.position.set(colRightX - 0.002 * S, L.footH + 0.058 * S, L.colZ - 0.088 * S);
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const powerLedGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const powerLed = makeMesh('serger_power_led', powerLedGeo, matPowerLed, false);
  powerLed.position.set(colRightX - 0.008 * S, L.footH + 0.088 * S, L.colZ - 0.088 * S);
  animGroup.add(powerLed);
  powerLedGeo.dispose();

  // 8. Top Carry Handle & Top Thread Guide Bar (Top-Down Polish)
  const handlePts = [
    [L.colX - 0.085 * S, L.colTopY - 0.018 * S, L.colZ - 0.025 * S],
    [L.colX - 0.080 * S, L.colTopY + 0.036 * S, L.colZ - 0.025 * S],
    [L.colX + 0.095 * S, L.colTopY + 0.036 * S, L.colZ - 0.025 * S],
    [L.colX + 0.100 * S, L.colTopY - 0.018 * S, L.colZ - 0.025 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 8);
  const carryHandle = markNamedPart(makeMesh('serger_carry_handle', handleGeo, matTrim));
  animGroup.add(carryHandle);
  handleGeo.dispose();

  // Top Chrome Thread Guide Bar
  makeStrutBetween(
    'serger_top_guide_bar',
    [L.colX - 0.10 * S, L.colTopY + 0.010 * S, L.colZ + 0.068 * S],
    [L.colX + 0.13 * S, L.colTopY + 0.010 * S, L.colZ + 0.068 * S],
    0.005 * S, matChrome, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );
  for (const gx of [L.colX - 0.095 * S, L.colX + 0.125 * S]) {
    makeStrutBetween(
      `serger_top_guide_post_${gx > 0 ? 'l' : 'r'}`,
      [gx, L.colTopY - 0.018 * S, L.colZ + 0.068 * S],
      [gx, L.colTopY + 0.012 * S, L.colZ + 0.068 * S],
      0.005 * S, matChrome, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 9. Rear Spool Tray, 2-4 Overlock Thread Cones & Telescoping Thread Tree (Back-3/4 Polish)
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.014 * S, 2, smoothVal));
  const spoolShelf = markNamedPart(makeMesh('serger_spool_tray', shelfGeo, matBodyAlt));
  spoolShelf.position.set(L.shelfX, L.footH + L.shelfH * 0.5, L.shelfZ);
  animGroup.add(spoolShelf);
  shelfGeo.dispose();

  // Rear Motor Vent Recess & Spec Plate on Column Back (-Z)
  const ventGeo = makeRecessedPanel(0.18 * S, 0.095 * S, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const ventPanel = makeMesh('serger_rear_vents', ventGeo, matTrim);
  ventPanel.position.set(L.colX - 0.015 * S, L.baseTopY + 0.135 * S, L.colZ - L.colD * 0.5 - 0.004 * S);
  animGroup.add(ventPanel);
  ventGeo.dispose();

  const rearBadgeGeo = makeRoundedBox(0.115 * S, 0.052 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const rearBadge = makeMesh('serger_rear_spec_plate', rearBadgeGeo, matTrim);
  rearBadge.position.set(L.headX - 0.025 * S, L.headY + 0.005 * S, L.headZ - L.headD * 0.5 - 0.003 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  mountSurfaceDecal('serger_rear_plate_decal', rearBadge, matRearPlate, [0.104 * S, 0.044 * S], {
    face: '-z',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // Telescoping Chrome Thread-Tree Mast
  const mastBaseGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.018 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const mastBase = makeMesh('serger_mast_collar', mastBaseGeo, matTrim);
  mastBase.position.set(L.mastX, L.shelfTopY - 0.006 * S, L.mastZ);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  makeStrutBetween(
    'serger_thread_mast_lower',
    [L.mastX, L.shelfTopY - 0.010 * S, L.mastZ],
    [L.mastX, L.mastTopY * 0.62, L.mastZ],
    0.009 * S, matChrome, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );
  makeStrutBetween(
    'serger_thread_mast_upper',
    [L.mastX, L.mastTopY * 0.60, L.mastZ],
    [L.mastX, L.mastTopY, L.mastZ],
    0.0065 * S, matChrome, { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );

  // Thread-Tree Top Horizontal Guide Bar
  const treeBarW = 0.10 * S + (L.spoolCount - 1) * 0.102 * S;
  const treeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(treeBarW, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const treeBar = markNamedPart(makeMesh('serger_thread_tree_bar', treeBarGeo, matBodyAlt));
  treeBar.position.set(L.mastX, L.mastTopY, L.mastZ + 0.018 * S);
  animGroup.add(treeBar);
  treeBarGeo.dispose();

  // Overlock Thread Cones (2-4) + Cushion Pads + Chrome Eyelets + Fine Thread Lines
  const rConeBot = 0.036 * S;
  const rConeTop = 0.019 * S;
  const coneH = 0.142 * S;
  const coneGeo = makeLatheProfile([
    [0, 0],
    [rConeBot, 0],
    [rConeBot * 0.98, 0.012 * S],
    [rConeTop, coneH - 0.008 * S],
    [rConeTop * 0.72, coneH],
    [0, coneH]
  ], lodSeg(16, 12));
  const coreTipGeo = makeLatheProfile([
    [0, 0], [rConeTop * 0.52, 0], [rConeTop * 0.44, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const padGeo = new THREE.CylinderGeometry(rConeBot * 1.08, rConeBot * 1.12, 0.008 * S, 12);
  const eyeletGeo = new THREE.TorusGeometry(0.011 * S, 0.0028 * S, 6, 12);

  const coneSpacing = 0.102 * S;
  const coneSpan = (L.spoolCount - 1) * coneSpacing;

  for (let i = 0; i < L.spoolCount; i++) {
    const cx = L.shelfX - coneSpan * 0.5 + i * coneSpacing;
    const cz = L.shelfZ + 0.006 * S;

    const pad = makeMesh(`serger_spool_pad_${i + 1}`, padGeo, matRubber);
    pad.position.set(cx, L.shelfTopY + 0.002 * S, cz);
    animGroup.add(pad);

    const cone = markNamedPart(makeMesh(`serger_thread_cone_${i + 1}`, coneGeo, threadMats[i]));
    cone.position.set(cx, L.shelfTopY + 0.004 * S, cz);
    animGroup.add(cone);

    const tip = makeMesh(`serger_cone_tip_${i + 1}`, coreTipGeo, matBodyAlt);
    tip.position.set(cx, L.shelfTopY + 0.004 * S + coneH - 0.002 * S, cz);
    animGroup.add(tip);

    const eyelet = makeMesh(`serger_tree_eyelet_${i + 1}`, eyeletGeo, matChrome);
    eyelet.position.set(cx, L.mastTopY - 0.002 * S, L.mastZ + 0.038 * S);
    animGroup.add(eyelet);

    // Fine taut thread filament from cone top -> eyelet -> top guide bar
    const targetGuideX = dialCenterX - dialSpan * 0.5 + i * 0.048 * S;
    const threadPts = [
      [cx, L.shelfTopY + coneH + 0.014 * S, cz],
      [cx, L.mastTopY - 0.002 * S, L.mastZ + 0.038 * S],
      [targetGuideX, L.colTopY + 0.012 * S, L.colZ + 0.068 * S],
      [targetGuideX, dialY + 0.018 * S, dialZ + 0.008 * S]
    ];
    const threadGeo = makeTaperedTube(threadPts, 0.0022 * S, 18, 5);
    const threadLine = makeMesh(`serger_thread_line_${i + 1}`, threadGeo, threadMats[i], false);
    animGroup.add(threadLine);
    threadGeo.dispose();
  }
  coneGeo.dispose();
  coreTipGeo.dispose();
  padGeo.dispose();
  eyeletGeo.dispose();

  // 10. Optional Clip-On Fabric Trim Catcher Bin & Corded Foot Pedal
  if (hasFootPedalAndTrimBin) {
    const binW = 0.215 * S;
    const binH = 0.112 * S;
    const binD = 0.115 * S;
    const binGeo = makeRecessedPanel(binW, binH, binD, 0.014 * S, binH * 0.80, 0.006 * S, { upAxis: '+y' });
    const trimBin = markNamedPart(makeMesh('serger_trim_bin', binGeo, matBin));
    trimBin.position.set(0.155 * S, L.footH + binH * 0.5, L.baseD * 0.5 + binD * 0.5 - 0.012 * S);
    animGroup.add(trimBin);
    binGeo.dispose();

    // Corded Foot Controller Pedal resting cleanly on y = 0 to the viewer-right (-X)
    const pedalGroup = makeGroup('serger_foot_pedal_group');
    pedalGroup.position.set(L.pedalX, 0, L.pedalZ);
    animGroup.add(pedalGroup);

    const pedalBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.024 * S, 0.185 * S, 0.008 * S, 1, 2.8));
    const pedalBase = markNamedPart(makeMesh('serger_foot_pedal_base', pedalBaseGeo, matRubber));
    pedalBase.position.set(0, 0.012 * S, 0);
    pedalGroup.add(pedalBase);
    pedalBaseGeo.dispose();

    const treadleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.082 * S, 0], [0.082 * S, 0], [0.082 * S, 0.014 * S], [-0.072 * S, 0.044 * S], [-0.082 * S, 0.036 * S]],
      0.106 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const treadle = makeMesh('serger_foot_pedal_treadle', treadleGeo, matTrim);
    treadle.position.set(0, 0.018 * S, 0);
    pedalGroup.add(treadle);
    treadleGeo.dispose();

    // Sloped Rib Bars on Foot Pedal Treadle
    const ribGeo = makeRoundedBox(0.088 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (let r = 0; r < 4; r++) {
      const rz = -0.045 * S + r * 0.030 * S;
      const ry = 0.052 * S - r * 0.006 * S;
      const rib = makeMesh(`serger_pedal_rib_${r + 1}`, ribGeo, matBodyAlt);
      rib.position.set(0, ry, rz);
      rib.rotation.x = 0.18;
      pedalGroup.add(rib);
    }
    ribGeo.dispose();

    // Power Cord linking Foot Pedal Rear to Serger Right-Rear Socket
    const cordPts = [
      [L.pedalX, 0.016 * S, L.pedalZ - 0.088 * S],
      [L.pedalX - 0.025 * S, 0.010 * S, -0.08 * S],
      [colRightX - 0.055 * S, 0.012 * S, -0.14 * S],
      [colRightX + 0.008 * S, L.footH + 0.034 * S, L.colZ - 0.088 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 20, 8);
    const powerCord = makeMesh('serger_power_cord', cordGeo, matRubber);
    animGroup.add(powerCord);
    cordGeo.dispose();

    addAutoCollider(pedalGroup, {
      name: 'col_foot_pedal',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // 11. Sockets & Colliders
  addSocket('interior_socket', animGroup, [L.bayX, L.bayY, L.bayFrontZ - 0.035 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.colX, L.colTopY, L.colZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.155 * S, L.baseTopY + 0.014 * S, 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([basePlinth, colMesh, headMesh, spoolShelf, treeBar], {
    name: 'col_serger_body',
    type: 'box',
    parentNode: animGroup,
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