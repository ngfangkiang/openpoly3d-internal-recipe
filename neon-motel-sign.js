// Asset: neon_motel_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Mid-century Googie roadside neon motel pylon sign with double-sided marquee, arrow, starburst & vacancy sub-sign.

export const meta = {
  id: 'neon_motel_sign',
  name: 'Neon Motel Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'landmark_signage', 'customizable_colorway'],
  sceneTags: ['motel', 'neon', 'sign', 'retro', 'roadside', 'signage', 'billboard', 'vintage', 'americana'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown mount above the main pylon finial for birds, antennas, or status beacons',
    slot_1: 'Front concrete plinth ledge for small roadside lanterns, planters, or signage props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'route66_turquoise',
      options: ['route66_turquoise', 'sunset_coral', 'midnight_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    hasArrowAndStarburst: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVacancyMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Route 66 Turquoise Motel',
      values: { colorway: 'route66_turquoise', accentColor: '', signHeight: 3.6, hasArrowAndStarburst: true, hasVacancyMarquee: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Roadside Sign',
      values: { colorway: 'midnight_chrome', accentColor: '', signHeight: 2.6, hasArrowAndStarburst: false, hasVacancyMarquee: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sunset Highway Pylon',
      values: { colorway: 'sunset_coral', accentColor: '', signHeight: 4.2, hasArrowAndStarburst: true, hasVacancyMarquee: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Vacancy',
      values: { colorway: 'route66_turquoise', accentColor: '#FF3B6B', signHeight: 3.8, hasArrowAndStarburst: true, hasVacancyMarquee: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Arrowless Marquee',
      values: { colorway: 'sunset_coral', accentColor: '#00E5FF', signHeight: 3.2, hasArrowAndStarburst: false, hasVacancyMarquee: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'roadside_diner_neon_arrow',
    'vintage_motel_payphone_booth',
    'retro_highway_streetlamp',
    'americana_diner_billboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['route66_turquoise', 'sunset_coral', 'midnight_chrome'], 'route66_turquoise');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.6, 4.2, 3.6);
  const hasArrowAndStarburst = options.hasArrowAndStarburst !== undefined ? Boolean(options.hasArrowAndStarburst) : true;
  const hasVacancyMarquee = options.hasVacancyMarquee !== undefined ? Boolean(options.hasVacancyMarquee) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasArrowAndStarburst, hasVacancyMarquee, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    route66_turquoise: {
      enamel: '#2A9D8F',
      enamelDark: '#1E5B5A',
      chrome: '#C8D3DC',
      iron: '#3A414A',
      brass: '#D4A24C',
      concrete: '#8A8D91',
      neonPrimary: '#FF3B6B',
      neonSecondary: '#00E5FF',
      arrowBody: '#E76F51',
      decalBg: '#174A4D'
    },
    sunset_coral: {
      enamel: '#D64933',
      enamelDark: '#7C2621',
      chrome: '#D2D8DE',
      iron: '#383C45',
      brass: '#E2AF4A',
      concrete: '#92887D',
      neonPrimary: '#FF9E2C',
      neonSecondary: '#00E5FF',
      arrowBody: '#F4A261',
      decalBg: '#5C1E1C'
    },
    midnight_chrome: {
      enamel: '#263859',
      enamelDark: '#17223B',
      chrome: '#B8C4D0',
      iron: '#2C313A',
      brass: '#D4A24C',
      concrete: '#777E88',
      neonPrimary: '#00E5FF',
      neonSecondary: '#FF3B6B',
      arrowBody: '#C93B4B',
      decalBg: '#121C33'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.route66_turquoise;
  const neonPrimaryHex = resolveHex(accentColor, pal.neonPrimary);
  const neonSecondaryHex = pal.neonSecondary;

  const S = scaleVal;
  const totalH = signHeight * S;
  const plinthW = 1.38 * S;
  const plinthH = 0.26 * S;
  const plinthD = 0.72 * S;
  const capH = 0.10 * S;
  const plinthTopY = plinthH + capH;

  const pylonLeftX = -0.38 * S;
  const pylonRightX = 0.34 * S;
  const rPylonMain = 0.082 * S;
  const rPylonSub = 0.052 * S;

  const cabW = 1.78 * S;
  const cabH = 0.84 * S;
  const cabD = 0.26 * S;
  const cabCenterX = 0.06 * S;
  const cabCenterY = totalH - (hasArrowAndStarburst ? 0.92 * S : 0.56 * S);

  const vacW = 1.12 * S;
  const vacH = 0.28 * S;
  const vacD = 0.18 * S;
  const vacCenterY = cabCenterY - cabH * 0.5 - 0.32 * S;

  const starburstY = totalH - 0.22 * S;
  const rNeonTube = 0.013 * S;
  const rBulb = 0.024 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD, capH, plinthTopY,
    pylonLeftX, pylonRightX, rPylonMain, rPylonSub,
    cabW, cabH, cabD, cabCenterX, cabCenterY,
    vacW, vacH, vacD, vacCenterY,
    starburstY, rNeonTube, rBulb, smooth
  });

  const matConcrete = makeMat('mat_motel_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matEnamel = makeMat('mat_motel_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.12, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.22
  });
  const matEnamelDark = makeMat('mat_motel_enamel_dark', 'secondary_trim', {
    color: pal.enamelDark, roughness: 0.48, metalness: 0.10
  });
  const matArrow = makeMat('mat_motel_arrow', 'secondary_trim', {
    color: pal.arrowBody, roughness: 0.38, metalness: 0.14
  });
  const matChrome = makeMat('mat_motel_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_motel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_motel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonPrimaryHex, roughness: 0.14, metalness: 0.08,
    emissive: neonPrimaryHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.24,
    nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonSecondaryHex, roughness: 0.14, metalness: 0.08,
    emissive: neonSecondaryHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: neonSecondaryHex, dayEmissiveIntensity: 0.20,
    nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 1.45
  });

  const matMotelDecal = makeCanvasDecal('mat_motel_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.chrome;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = neonSecondaryHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 104px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MOTEL', w * 0.5, h * 0.44, w - 96);

    ctx2d.fillStyle = neonPrimaryHex;
    ctx2d.fillRect(68, h * 0.67, w - 136, 7);

    ctx2d.fillStyle = '#E6F4F1';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('AIR COND  •  FREE TV  •  POOL', w * 0.5, h * 0.80, w - 96);
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.10, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
    nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 0.38
  });

  const matVacancyDecal = makeCanvasDecal('mat_vacancy_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = neonPrimaryHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 50px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VACANCY', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 256, height: 96, roughness: 0.32, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
    nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.route66_turquoise;
    const nPrim = rHex(applied.accentColor, p.neonPrimary);
    const nSec = p.neonSecondary;
    if (matByName.mat_motel_concrete) matByName.mat_motel_concrete.color.set(p.concrete);
    if (matByName.mat_motel_enamel) matByName.mat_motel_enamel.color.set(p.enamel);
    if (matByName.mat_motel_enamel_dark) matByName.mat_motel_enamel_dark.color.set(p.enamelDark);
    if (matByName.mat_motel_arrow) matByName.mat_motel_arrow.color.set(p.arrowBody);
    if (matByName.mat_motel_chrome) matByName.mat_motel_chrome.color.set(p.chrome);
    if (matByName.mat_motel_iron) matByName.mat_motel_iron.color.set(p.iron);
    if (matByName.mat_motel_brass) matByName.mat_motel_brass.color.set(p.brass);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nPrim);
      setDayEmissive(matByName.mat_neon_primary, nPrim, 0.24);
      setNightEmissive(matByName.mat_neon_primary, nPrim, 1.65);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(nSec);
      setDayEmissive(matByName.mat_neon_secondary, nSec, 0.20);
      setNightEmissive(matByName.mat_neon_secondary, nSec, 1.45);
    }
    if (matByName.mat_motel_face_decal) {
      setDayEmissive(matByName.mat_motel_face_decal, '#FFFFFF', 0.06);
      setNightEmissive(matByName.mat_motel_face_decal, nSec, 0.38);
    }
    if (matByName.mat_vacancy_face_decal) {
      setDayEmissive(matByName.mat_vacancy_face_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_vacancy_face_decal, nPrim, 0.55);
    }
  });

  // 1. Stepped Concrete Plinth & Base Anchors
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('motel_plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.capH, L.plinthD - 0.10 * S, 0.022 * S, 2, L.smooth, 0.96));
  const plinthCapMesh = markNamedPart(makeMesh('motel_plinth_cap', plinthCapGeo, matConcrete));
  plinthCapMesh.position.set(0, L.plinthH + L.capH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthCapMesh);
  plinthCapGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.125 * S, 0.07 * S],
    [L.rPylonMain * 1.15, 0.11 * S], [0, 0.11 * S]
  ], lodSeg(14, 8)));
  const flangeL = makeMesh('pylon_flange_l', flangeGeo, matIron);
  flangeL.position.set(L.pylonLeftX, L.plinthTopY - 0.02 * S, 0);
  animGroup.add(flangeL);

  const flangeR = makeMesh('pylon_flange_r', flangeGeo, matIron);
  flangeR.scale.set(0.75, 0.85, 0.75);
  flangeR.position.set(L.pylonRightX, L.plinthTopY - 0.02 * S, 0);
  animGroup.add(flangeR);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.032 * S, 6);
  for (const [bIdx, bx, bz] of [
    [1, L.pylonLeftX - 0.11 * S, 0.08 * S],
    [2, L.pylonLeftX + 0.11 * S, 0.08 * S],
    [3, L.pylonLeftX - 0.11 * S, -0.08 * S],
    [4, L.pylonLeftX + 0.11 * S, -0.08 * S]
  ]) {
    const bolt = makeMesh(`plinth_anchor_bolt_${bIdx}`, boltGeo, matChrome);
    bolt.position.set(bx, L.plinthTopY + 0.035 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main & Secondary Steel Support Pylons + Cross-Truss Bracing
  const mainPylonTopY = hasArrowAndStarburst ? L.starburstY - 0.06 * S : L.cabCenterY + L.cabH * 0.5 + 0.14 * S;
  const mainPylonH = mainPylonTopY - (L.plinthTopY - 0.03 * S);
  const mainPylonGeo = makeLatheProfile([
    [0, 0],
    [L.rPylonMain * 1.12, 0],
    [L.rPylonMain * 1.04, mainPylonH * 0.18],
    [L.rPylonMain, mainPylonH * 0.50],
    [L.rPylonMain * 0.92, mainPylonH * 0.88],
    [L.rPylonMain * 0.78, mainPylonH],
    [0, mainPylonH]
  ], lodSeg(14, 8));
  const mainPylonMesh = markNamedPart(makeMesh('motel_pylon_main', mainPylonGeo, matChrome));
  mainPylonMesh.position.set(L.pylonLeftX, L.plinthTopY - 0.03 * S, 0);
  animGroup.add(mainPylonMesh);
  mainPylonGeo.dispose();

  const subPylonTopY = L.cabCenterY - L.cabH * 0.34;
  const subPylonH = subPylonTopY - (L.plinthTopY - 0.03 * S);
  const subPylonGeo = makeLatheProfile([
    [0, 0],
    [L.rPylonSub * 1.15, 0],
    [L.rPylonSub, subPylonH * 0.6],
    [L.rPylonSub * 0.94, subPylonH],
    [0, subPylonH]
  ], lodSeg(12, 8));
  const subPylonMesh = markNamedPart(makeMesh('motel_pylon_sub', subPylonGeo, matChrome));
  subPylonMesh.position.set(L.pylonRightX, L.plinthTopY - 0.03 * S, 0);
  animGroup.add(subPylonMesh);
  subPylonGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPylonMain * 1.38, 0.012 * S], [L.rPylonMain * 1.38, 0.056 * S], [0, 0.068 * S]
  ], lodSeg(14, 8)));
  for (const [cIdx, cy] of [[1, L.plinthTopY + 0.55 * S], [2, L.plinthTopY + 1.25 * S]]) {
    if (cy < L.cabCenterY - L.cabH * 0.55) {
      const collar = makeMesh(`pylon_collar_${cIdx}`, collarGeo, matBrass);
      collar.position.set(L.pylonLeftX, cy, 0);
      animGroup.add(collar);
    }
  }
  collarGeo.dispose();

  const braceY1 = L.plinthTopY + 0.38 * S;
  const braceY2 = Math.min(subPylonTopY - 0.24 * S, L.plinthTopY + 1.08 * S);
  makeStrutBetween('pylon_cross_brace_bot', [L.pylonLeftX, braceY1, 0], [L.pylonRightX, braceY1 + 0.14 * S, 0], 0.022 * S, matIron, {
    embed: 0.025 * S, radialSeg: 8, parent: animGroup
  });
  if (braceY2 > braceY1 + 0.25 * S) {
    makeStrutBetween('pylon_cross_brace_mid', [L.pylonLeftX, braceY2, 0], [L.pylonRightX, braceY2 - 0.16 * S, 0], 0.022 * S, matIron, {
      embed: 0.025 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 3. Main Googie Trapezoid Sign Cabinet (Double-Sided)
  const hwTop = L.cabW * 0.52;
  const hwBot = L.cabW * 0.44;
  const hh = L.cabH * 0.5;
  const cabProfile = [
    [-hwBot, -hh],
    [hwBot, -hh + 0.04 * S],
    [hwTop, hh - 0.02 * S],
    [-hwTop, hh + 0.05 * S]
  ];
  const cabGeo = makeBeveledExtrude(cabProfile, L.cabD, 0.024 * S, {
    axis: 'z', cornerRadius: 0.065 * S, cornerSegments: 3, bevelSegments: 2
  });
  const cabMesh = markNamedPart(makeMesh('motel_main_cabinet', cabGeo, matEnamel));
  cabMesh.position.set(L.cabCenterX, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const bezelProfile = [
    [-hwBot - 0.036 * S, -hh - 0.032 * S],
    [hwBot + 0.036 * S, -hh + 0.008 * S],
    [hwTop + 0.036 * S, hh + 0.012 * S],
    [-hwTop - 0.036 * S, hh + 0.082 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelProfile, L.cabD - 0.055 * S, 0.018 * S, {
    axis: 'z', cornerRadius: 0.075 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const bezelMesh = markNamedPart(makeMesh('motel_chrome_bezel', bezelGeo, matChrome));
  bezelMesh.position.set(L.cabCenterX, L.cabCenterY, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.94, 0.056 * S, L.cabD + 0.075 * S, 0.016 * S, 2, L.smooth));
  const hoodMesh = markNamedPart(makeMesh('motel_rain_hood', hoodGeo, matEnamelDark));
  hoodMesh.position.set(L.cabCenterX, L.cabCenterY + hh + 0.058 * S, 0);
  hoodMesh.rotation.z = -0.036;
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Double-Sided "MOTEL" Canvas Decals (+Z front & -Z back)
  mountSurfaceDecal('motel_front_sign_decal', cabMesh, matMotelDecal, [L.cabW * 0.78, L.cabH * 0.74], {
    face: '+z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('motel_back_sign_decal', cabMesh, matMotelDecal, [L.cabW * 0.78, L.cabH * 0.74], {
    face: '-z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Sculpted 3D Neon Accent Tubes + Standoff Pins (Front & Back)
  const neonZ = L.cabD * 0.5 + 0.032 * S;
  const topTubePts = [
    [L.cabCenterX - hwTop * 0.86, L.cabCenterY + hh - 0.005 * S, neonZ],
    [L.cabCenterX, L.cabCenterY + hh - 0.025 * S, neonZ],
    [L.cabCenterX + hwTop * 0.86, L.cabCenterY + hh - 0.048 * S, neonZ]
  ];
  const botTubePts = [
    [L.cabCenterX - hwBot * 0.84, L.cabCenterY - hh + 0.035 * S, neonZ],
    [L.cabCenterX, L.cabCenterY - hh + 0.052 * S, neonZ],
    [L.cabCenterX + hwBot * 0.84, L.cabCenterY - hh + 0.072 * S, neonZ]
  ];
  const topTubeBackPts = topTubePts.map(([x, y]) => [x, y, -neonZ]);
  const botTubeBackPts = botTubePts.map(([x, y]) => [x, y, -neonZ]);

  const topTubeGeo = makeTaperedTube(topTubePts, L.rNeonTube, lodSeg(14, 8), lodSeg(8, 6), { profile: 'round', capEnds: true });
  const botTubeGeo = makeTaperedTube(botTubePts, L.rNeonTube, lodSeg(14, 8), lodSeg(8, 6), { profile: 'round', capEnds: true });
  const topTubeBackGeo = makeTaperedTube(topTubeBackPts, L.rNeonTube, lodSeg(14, 8), lodSeg(8, 6), { profile: 'round', capEnds: true });
  const botTubeBackGeo = makeTaperedTube(botTubeBackPts, L.rNeonTube, lodSeg(14, 8), lodSeg(8, 6), { profile: 'round', capEnds: true });

  animGroup.add(markNamedPart(makeMesh('neon_tube_top_front', topTubeGeo, matNeonPrimary, false)));
  animGroup.add(markNamedPart(makeMesh('neon_tube_bot_front', botTubeGeo, matNeonSecondary, false)));
  animGroup.add(makeMesh('neon_tube_top_back', topTubeBackGeo, matNeonPrimary, false));
  animGroup.add(makeMesh('neon_tube_bot_back', botTubeBackGeo, matNeonSecondary, false));
  topTubeGeo.dispose(); botTubeGeo.dispose(); topTubeBackGeo.dispose(); botTubeBackGeo.dispose();

  for (const [sIdx, [tx, ty, tz]] of [
    [1, topTubePts[0]], [2, topTubePts[2]], [3, botTubePts[0]], [4, botTubePts[2]],
    [5, topTubeBackPts[0]], [6, topTubeBackPts[2]], [7, botTubeBackPts[0]], [8, botTubeBackPts[2]]
  ]) {
    const zIn = tz > 0 ? L.cabD * 0.5 - 0.015 * S : -L.cabD * 0.5 + 0.015 * S;
    makeStrutBetween(`neon_standoff_${sIdx}`, [tx, ty, zIn], [tx, ty, tz], 0.008 * S, matIron, {
      embed: 0.008 * S, radialSeg: 6, parent: animGroup
    });
  }

  // Rear Electrical Transformer Box & Conduit (Back-3/4 Polish)
  const breakerY = L.plinthTopY + 0.68 * S;
  const breakerGeo = makeRecessedPanel(0.24 * S, 0.30 * S, 0.14 * S, 0.028 * S, 0.025 * S, 0.012 * S, { upAxis: '-z' });
  const breakerMesh = markNamedPart(makeMesh('motel_electrical_box', breakerGeo, matIron));
  breakerMesh.position.set(L.pylonLeftX, breakerY, -(L.rPylonMain + 0.055 * S));
  animGroup.add(breakerMesh);
  breakerGeo.dispose();

  const conduitPts = [
    [L.pylonLeftX, L.plinthTopY - 0.02 * S, -(L.rPylonMain + 0.04 * S)],
    [L.pylonLeftX, breakerY - 0.12 * S, -(L.rPylonMain + 0.04 * S)],
    [L.pylonLeftX, breakerY + 0.12 * S, -(L.rPylonMain + 0.04 * S)],
    [L.pylonLeftX, L.cabCenterY - L.cabH * 0.35, -(L.rPylonMain + 0.04 * S)]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.016 * S, lodSeg(12, 8), 6, { profile: 'round', capEnds: true });
  animGroup.add(makeMesh('motel_power_conduit', conduitGeo, matIron));
  conduitGeo.dispose();

  // 4. Cantilevered Retro Arrow & Googie Starburst Crown (Structure Knob 1)
  if (hasArrowAndStarburst) {
    const arrowProfile = [
      [-0.58 * S, -0.075 * S],
      [0.24 * S, -0.075 * S],
      [0.24 * S, -0.17 * S],
      [0.64 * S, 0],
      [0.24 * S, 0.17 * S],
      [0.24 * S, 0.075 * S],
      [-0.58 * S, 0.075 * S],
      [-0.46 * S, 0]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowProfile, 0.10 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 1
    }));
    const arrowMesh = markNamedPart(makeMesh('motel_neon_arrow', arrowGeo, matArrow));
    const arrowX = L.cabCenterX + L.cabW * 0.34;
    const arrowY = L.cabCenterY - L.cabH * 0.36;
    const arrowZ = L.cabD * 0.5 + 0.068 * S;
    arrowMesh.position.set(arrowX, arrowY, arrowZ);
    arrowMesh.rotation.z = -0.12;
    animGroup.add(arrowMesh);
    arrowGeo.dispose();

    makeStrutBetween('arrow_mount_strut_l', [arrowX - 0.24 * S, arrowY + 0.02 * S, L.cabD * 0.38], [arrowX - 0.24 * S, arrowY + 0.02 * S, arrowZ], 0.020 * S, matIron, {
      embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('arrow_mount_strut_r', [arrowX + 0.14 * S, arrowY - 0.02 * S, L.cabD * 0.38], [arrowX + 0.14 * S, arrowY - 0.02 * S, arrowZ], 0.020 * S, matIron, {
      embed: 0.02 * S, radialSeg: 8, parent: animGroup
    });

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
    for (let bi = 0; bi < 4; bi++) {
      const t = -0.34 * S + bi * 0.22 * S;
      const bulb = makeMesh(`arrow_chaser_bulb_${bi + 1}`, bulbGeo, matNeonPrimary, false);
      bulb.position.set(
        arrowX + t * Math.cos(-0.12),
        arrowY + t * Math.sin(-0.12),
        arrowZ + 0.056 * S
      );
      animGroup.add(bulb);
    }
    bulbGeo.dispose();

    // Googie Atomic Starburst Crown atop Main Pylon
    const hubGeo = new THREE.SphereGeometry(0.095 * S, lodSeg(12, 8), lodSeg(10, 8));
    const hubMesh = markNamedPart(makeMesh('motel_starburst_hub', hubGeo, matBrass));
    hubMesh.position.set(L.pylonLeftX, L.starburstY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const tipPearlGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
    const rayAngles = [0, 60, 120, 180, 240, 300];
    for (let ri = 0; ri < rayAngles.length; ri++) {
      const rad = (rayAngles[ri] * Math.PI) / 180;
      const rayLen = (ri % 2 === 0 ? 0.34 : 0.23) * S;
      const rx = L.pylonLeftX + Math.cos(rad) * rayLen;
      const ry = L.starburstY + Math.sin(rad) * rayLen;
      makeStrutBetween(`starburst_ray_${ri + 1}`, [L.pylonLeftX, L.starburstY, 0], [rx, ry, 0], [0.022 * S, 0.008 * S], matBrass, {
        embed: 0.02 * S, radialSeg: 6, parent: animGroup
      });
      const pearl = makeMesh(`starburst_tip_${ri + 1}`, tipPearlGeo, ri % 2 === 0 ? matNeonSecondary : matNeonPrimary, false);
      pearl.position.set(rx, ry, 0);
      animGroup.add(pearl);
    }
    tipPearlGeo.dispose();
  } else {
    const capFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPylonMain * 1.18, 0], [L.rPylonMain * 1.18, 0.04 * S],
      [L.rPylonMain * 0.72, 0.11 * S], [0, 0.14 * S]
    ], lodSeg(12, 8)));
    const capFinial = markNamedPart(makeMesh('motel_pylon_finial', capFinialGeo, matBrass));
    capFinial.position.set(L.pylonLeftX, mainPylonTopY - 0.02 * S, 0);
    animGroup.add(capFinial);
    capFinialGeo.dispose();
  }

  // 5. Suspended "VACANCY" Sub-Marquee + Twin Suspension Chains (Structure Knob 2)
  if (hasVacancyMarquee) {
    const vacGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vacW, L.vacH, L.vacD, 0.026 * S, 2, L.smooth));
    const vacMesh = markNamedPart(makeMesh('motel_vacancy_box', vacGeo, matEnamelDark));
    vacMesh.position.set(L.cabCenterX, L.vacCenterY, 0);
    animGroup.add(vacMesh);
    vacGeo.dispose();

    const vacTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vacW + 0.04 * S, L.vacH + 0.04 * S, L.vacD - 0.045 * S, 0.028 * S, 2, L.smooth));
    const vacTrimMesh = makeMesh('motel_vacancy_trim', vacTrimGeo, matChrome);
    vacTrimMesh.position.set(L.cabCenterX, L.vacCenterY, 0);
    animGroup.add(vacTrimMesh);
    vacTrimGeo.dispose();

    mountSurfaceDecal('vacancy_front_decal', vacMesh, matVacancyDecal, [L.vacW * 0.86, L.vacH * 0.74], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('vacancy_back_decal', vacMesh, matVacancyDecal, [L.vacW * 0.86, L.vacH * 0.74], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const chainTopY = L.cabCenterY - L.cabH * 0.5 + 0.02 * S;
    const chainBotY = L.vacCenterY + L.vacH * 0.5 - 0.01 * S;
    for (const [hIdx, hx] of [[1, L.cabCenterX - L.vacW * 0.34], [2, L.cabCenterX + L.vacW * 0.34]]) {
      makeStrutBetween(`vacancy_hanger_rod_${hIdx}`, [hx, chainTopY, 0], [hx, chainBotY, 0], 0.014 * S, matChrome, {
        embed: 0.022 * S, radialSeg: 8, parent: animGroup
      });
    }

    const vacNeonPts = [
      [L.cabCenterX - L.vacW * 0.42, L.vacCenterY - L.vacH * 0.5 - 0.028 * S, 0],
      [L.cabCenterX + L.vacW * 0.42, L.vacCenterY - L.vacH * 0.5 - 0.028 * S, 0]
    ];
    const vacNeonGeo = makeTaperedTube(vacNeonPts, L.rNeonTube * 0.9, 8, 6, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('vacancy_neon_bar', vacNeonGeo, matNeonPrimary, false)));
    vacNeonGeo.dispose();

    for (const [vsIdx, vx] of [[1, L.cabCenterX - L.vacW * 0.30], [2, L.cabCenterX + L.vacW * 0.30]]) {
      makeStrutBetween(`vacancy_neon_clip_${vsIdx}`, [vx, L.vacCenterY - L.vacH * 0.5 + 0.01 * S, 0], [vx, L.vacCenterY - L.vacH * 0.5 - 0.028 * S, 0], 0.008 * S, matIron, {
        embed: 0.008 * S, radialSeg: 6, parent: animGroup
      });
    }
  }

  // 6. Sockets & Analytical Colliders
  const topSocketY = hasArrowAndStarburst ? L.starburstY + 0.36 * S : mainPylonTopY + 0.13 * S;
  addSocket('top_stack', animGroup, [L.pylonLeftX, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.46 * S, L.plinthTopY - 0.01 * S, 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, plinthCapMesh], {
    name: 'col_motel_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mainPylonMesh, cabMesh, bezelMesh], {
    name: 'col_motel_sign_body',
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