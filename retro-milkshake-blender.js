// Asset: retro_milkshake_blender | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Role: 1950s Diner Countertop Milkshake Blender Machine (Single/Twin Spindle + Frothy Malt Cup)
// Rig: hinge_mechanism (lever_pivot + autonomous rotor_pivot spinner, zeroed rest pose)

export const meta = {
  id: 'retro_milkshake_blender',
  name: 'Retro Milkshake Blender Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'toggle_switch', 'rotary_spindle', 'customizable_colorway'],
  sceneTags: ['retro', 'diner', 'milkshake', 'blender', 'appliance', 'kitchen', 'cafe', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary drip-tray cup bay for stainless malt cups or drinkware',
    slot_2: 'Secondary drip-tray cup bay active in twin-spindle diner configuration',
    top_stack: 'Crown cap anchor on top of the motor housing for small signage or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_diner',
      options: ['mint_diner', 'cherry_soda', 'sky_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spindleCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasMixingCup: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    isRunning: {
      type: 'boolean',
      group: 'state',
      default: false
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
      label: 'Retro Mint Mixer',
      values: { colorway: 'mint_diner', accentColor: '', spindleCount: 1, hasMixingCup: true, isRunning: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Exposed Spindle',
      values: { colorway: 'sky_chrome', accentColor: '', spindleCount: 1, hasMixingCup: false, isRunning: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Twin Diner Station',
      values: { colorway: 'cherry_soda', accentColor: '', spindleCount: 2, hasMixingCup: true, isRunning: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Neon Malt',
      values: { colorway: 'mint_diner', accentColor: '#00E5FF', spindleCount: 1, hasMixingCup: true, isRunning: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Twin Countertop Prep',
      values: { colorway: 'sky_chrome', accentColor: '#FF9E2C', spindleCount: 2, hasMixingCup: false, isRunning: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_diner_stool',
    'chrome_jukebox_mini',
    'diner_soda_fountain',
    'neon_milkshake_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_diner', 'cherry_soda', 'sky_chrome'], 'mint_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spindleCount = clampInt(options.spindleCount, 1, 2, 1);
  const hasMixingCup = options.hasMixingCup !== undefined ? Boolean(options.hasMixingCup) : true;
  const isRunning = Boolean(options.isRunning);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spindleCount, hasMixingCup, isRunning, nightMode, scale: scaleVal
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
    mint_diner: {
      enamel: '#7CC8B8',
      enamelDark: '#4D9688',
      cream: '#F6EFE0',
      chrome: '#CDD6E0',
      steel: '#B6C2CE',
      rubber: '#2C313A',
      shake: '#F5A3B7',
      whip: '#FFF7EC',
      cherry: '#D92638',
      strawStripe: '#E64B5F',
      pilot: '#FF4D6D'
    },
    cherry_soda: {
      enamel: '#C93B4B',
      enamelDark: '#8F2432',
      cream: '#FFF4E2',
      chrome: '#D2DAE2',
      steel: '#BCC7D2',
      rubber: '#2A2D35',
      shake: '#F3DFB8',
      whip: '#FFF9F0',
      cherry: '#C41E3A',
      strawStripe: '#2F6FD6',
      pilot: '#FF9E2C'
    },
    sky_chrome: {
      enamel: '#6DA9D9',
      enamelDark: '#4276A3',
      cream: '#EEF3F8',
      chrome: '#C8D3DF',
      steel: '#B2BFCB',
      rubber: '#282E38',
      shake: '#9E6B4B',
      whip: '#FFF6EA',
      cherry: '#D92B3E',
      strawStripe: '#3B8C5A',
      pilot: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_diner;
  const pilotHex = resolveHex(accentColor, pal.pilot);

  const S = scaleVal;
  const isTwin = spindleCount === 2;
  const footH = 0.022 * S;
  const rFoot = 0.026 * S;
  const baseW = (isTwin ? 0.48 : 0.25) * S;
  const baseH = 0.068 * S;
  const baseD = 0.30 * S;
  const baseY = footH + baseH * 0.5 - 0.004 * S;
  const baseTopY = baseY + baseH * 0.5;
  const spindleHalfSpan = isTwin ? 0.12 * S : 0;
  const spindleZ = 0.052 * S;
  const colRearZ = -0.088 * S;
  const rTray = 0.070 * S;
  const trayH = 0.016 * S;
  const trayTopY = baseTopY - 0.004 * S + trayH;
  const hoodY = 0.485 * S;
  const hoodH = 0.172 * S;
  const rHood = 0.072 * S;
  const hoodBotY = hoodY - hoodH * 0.5;
  const hoodTopY = hoodY + hoodH * 0.5;
  const spindleTopY = hoodBotY + 0.012 * S;
  const spindleLen = spindleTopY - (trayTopY + 0.048 * S);
  const cupH = 0.212 * S;
  const rCupBot = 0.042 * S;
  const rCupTop = 0.060 * S;
  const leverX = isTwin ? 0 : 0;
  const leverY = isTwin ? hoodY + 0.010 * S : hoodY + 0.020 * S;
  const leverZ = isTwin ? spindleZ + 0.044 * S : spindleZ + rHood + 0.006 * S;
  const smoothG2 = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, isTwin, footH, rFoot, baseW, baseH, baseD, baseY, baseTopY,
    spindleHalfSpan, spindleZ, colRearZ, rTray, trayH, trayTopY,
    hoodY, hoodH, rHood, hoodBotY, hoodTopY, spindleTopY, spindleLen,
    cupH, rCupBot, rCupTop, leverX, leverY, leverZ, smoothG2
  });

  const matEnamel = makeMat('mat_blender_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.28,
    metalness: 0.14,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    weathering: 'none'
  });
  const matEnamelDark = makeMat('mat_blender_enamel_dark', 'secondary_trim', {
    color: pal.enamelDark,
    roughness: 0.34,
    metalness: 0.12
  });
  const matCream = makeMat('mat_blender_cream', 'secondary_trim', {
    color: pal.cream,
    roughness: 0.38,
    metalness: 0.06
  });
  const matChrome = makeMat('mat_blender_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_blender_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_blender_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matShake = makeMat('mat_milkshake_foam', 'organic_skin', {
    color: pal.shake,
    roughness: 0.44,
    metalness: 0.02
  });
  const matWhip = makeMat('mat_whipped_cream', 'organic_skin', {
    color: pal.whip,
    roughness: 0.52,
    metalness: 0.01
  });
  const matCherry = makeMat('mat_cherry_gloss', 'cloth_accent', {
    color: pal.cherry,
    roughness: 0.14,
    metalness: 0.08
  });
  const matStraw = makeMat('mat_straw_stripe', 'cloth_accent', {
    color: pal.strawStripe,
    roughness: 0.62,
    metalness: 0.02
  });
  const matPilot = makeMat('mat_pilot_lamp', 'emissive_core', {
    color: pilotHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: pilotHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pilotHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pilotHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWorkLight = makeMat('mat_hood_worklight', 'emissive_core', {
    color: '#FFF4DC',
    roughness: 0.16,
    metalness: 0.08,
    emissive: '#FFE4B5',
    emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: '#FFE4B5',
    dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFE4B5',
    nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_diner;
    const pHex = rHex(applied.accentColor, p.pilot);
    if (matByName.mat_blender_enamel) matByName.mat_blender_enamel.color.set(p.enamel);
    if (matByName.mat_blender_enamel_dark) matByName.mat_blender_enamel_dark.color.set(p.enamelDark);
    if (matByName.mat_blender_cream) matByName.mat_blender_cream.color.set(p.cream);
    if (matByName.mat_blender_chrome) matByName.mat_blender_chrome.color.set(p.chrome);
    if (matByName.mat_blender_steel) matByName.mat_blender_steel.color.set(p.steel);
    if (matByName.mat_blender_rubber) matByName.mat_blender_rubber.color.set(p.rubber);
    if (matByName.mat_milkshake_foam) matByName.mat_milkshake_foam.color.set(p.shake);
    if (matByName.mat_whipped_cream) matByName.mat_whipped_cream.color.set(p.whip);
    if (matByName.mat_cherry_gloss) matByName.mat_cherry_gloss.color.set(p.cherry);
    if (matByName.mat_straw_stripe) matByName.mat_straw_stripe.color.set(p.strawStripe);
    if (matByName.mat_pilot_lamp) {
      matByName.mat_pilot_lamp.color.set(pHex);
      setDayEmissive(matByName.mat_pilot_lamp, pHex, 0.22);
      setNightEmissive(matByName.mat_pilot_lamp, pHex, 1.45);
    }
    if (matByName.mat_hood_worklight) {
      setDayEmissive(matByName.mat_hood_worklight, '#FFE4B5', 0.06);
      setNightEmissive(matByName.mat_hood_worklight, '#FFE4B5', 1.15);
    }
  });

  const spindleXs = L.isTwin ? [-L.spindleHalfSpan, L.spindleHalfSpan] : [0];

  // 1. Weighted Retro Base & 4 Rubber Suction Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, {
    segments: 2,
    smoothness: L.smoothG2,
    taper: 0.92,
    taperAnchor: 'bottom'
  }));
  const baseMesh = markNamedPart(makeMesh('blender_base', baseGeo, matEnamel));
  baseMesh.position.set(0, L.baseY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, 0.014 * S, L.baseD + 0.012 * S, 0.008 * S, {
    segments: 2,
    smoothness: 2.5
  }));
  const baseTrim = makeMesh('blender_base_trim', baseTrimGeo, matChrome);
  baseTrim.position.set(0, L.baseY - L.baseH * 0.18, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.35],
    [L.rFoot * 0.72, L.footH],
    [0, L.footH]
  ], 14);
  const footOffX = L.baseW * 0.5 - 0.044 * S;
  const footOffZ = L.baseD * 0.5 - 0.044 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`blender_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear power cord grommet & coiled cord stub (back_34 detail)
  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.020 * S],
    [0.010 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 12);
  const grommet = makeMesh('blender_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(L.baseW * 0.24, L.baseY, -L.baseD * 0.5 + 0.006 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [L.baseW * 0.24, L.baseY, -L.baseD * 0.5 - 0.012 * S],
    [L.baseW * 0.28, L.baseY - 0.012 * S, -L.baseD * 0.5 - 0.045 * S],
    [L.baseW * 0.18, 0.014 * S, -L.baseD * 0.5 - 0.068 * S],
    [L.baseW * 0.02, 0.010 * S, -L.baseD * 0.5 - 0.056 * S],
    [-L.baseW * 0.14, 0.010 * S, -L.baseD * 0.5 - 0.048 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, 18, 8, { capEnds: true });
  const cordMesh = makeMesh('blender_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Rear brushed-steel spec nameplate decal (back_34 detail)
  const matSpecPlate = makeCanvasDecal('mat_spec_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D0D8E0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MALT MASTER MODEL 55', w * 0.5, 48, w - 36);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#A8B6C6';
    ctx2d.fillText('115V AC · 60HZ · 18000 RPM', w * 0.5, 84, w - 36);
    ctx2d.fillText('HEAVY DUTY COMMERCIAL MIXER', w * 0.5, 110, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45 });
  mountSurfaceDecal('blender_rear_spec_plate', baseMesh, matSpecPlate, [0.13 * S, 0.046 * S], {
    face: '-z',
    offsetUV: [-0.02 * S, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Per-Spindle Assembly (Drip Tray, Swept Column, Motor Hood, Cup Fork, Rotor Pivot, Optional Cup)
  const trayGeo = makeLatheProfile([
    [0, 0],
    [L.rTray, 0],
    [L.rTray * 0.98, L.trayH * 0.85],
    [L.rTray * 0.88, L.trayH],
    [L.rTray * 0.78, L.trayH * 0.55],
    [0, L.trayH * 0.55]
  ], 24);
  const grateBarGeo = makeRoundedBox(L.rTray * 1.42, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.6);

  const hoodGeo = makeLatheProfile([
    [0, -L.hoodH * 0.5],
    [L.rHood * 0.78, -L.hoodH * 0.5],
    [L.rHood * 0.96, -L.hoodH * 0.34],
    [L.rHood, -L.hoodH * 0.10],
    [L.rHood * 0.96, L.hoodH * 0.20],
    [L.rHood * 0.78, L.hoodH * 0.39],
    [L.rHood * 0.44, L.hoodH * 0.48],
    [0, L.hoodH * 0.5]
  ], 24);
  const beltGeo = new THREE.TorusGeometry(L.rHood * 1.01, 0.009 * S, 10, 24);
  const crownCapGeo = makeLatheProfile([
    [0, 0],
    [L.rHood * 0.42, 0],
    [L.rHood * 0.36, 0.012 * S],
    [L.rHood * 0.18, 0.018 * S],
    [0, 0.020 * S]
  ], 18);
  const louverFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.012 * S, L.rHood * 0.42, 0.003 * S, 1, 2.5));
  const collarGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.024 * S, -0.022 * S],
    [0.032 * S, -0.008 * S],
    [0.044 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  const workRingGeo = new THREE.TorusGeometry(0.044 * S, 0.0055 * S, 8, 20);

  const shaftGeo = makeLatheProfile([
    [0, -L.spindleLen],
    [0.007 * S, -L.spindleLen],
    [0.007 * S, -0.012 * S],
    [0.012 * S, 0],
    [0, 0]
  ], 12);
  const discGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.014 * S, -0.004 * S],
    [0.022 * S, 0],
    [0.014 * S, 0.004 * S],
    [0, 0.004 * S]
  ], 14);

  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rCupBot, 0],
    [L.rCupBot * 1.03, 0.014 * S],
    [L.rCupBot * 1.06, L.cupH * 0.32],
    [L.rCupTop * 0.94, L.cupH * 0.88],
    [L.rCupTop * 1.04, L.cupH * 0.97],
    [L.rCupTop * 1.02, L.cupH],
    [L.rCupTop * 0.92, L.cupH],
    [L.rCupTop * 0.88, L.cupH * 0.90],
    [L.rCupBot * 0.86, 0.016 * S],
    [0, 0.016 * S]
  ], 24);

  const matBadgeDecal = makeCanvasDecal('mat_diner_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242D';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 18, w - 28, h - 36, 26);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6EEF5';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.roundRect(26, 28, w - 52, h - 56, 18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MALT', w * 0.5, 76, w - 80);
    ctx2d.fillStyle = '#FF6B7B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DELUXE 55', w * 0.5, 108, w - 80);
  }, { width: 256, height: 128, roughness: 0.26, metalness: 0.35 });

  let primaryHoodMesh = null;

  for (const [idx, sx] of spindleXs.entries()) {
    const tag = L.isTwin ? `_${idx + 1}` : '';

    // Drip tray + grate bars
    const tray = markNamedPart(makeMesh(`drip_tray${tag}`, trayGeo, matChrome));
    tray.position.set(sx, L.baseTopY - 0.004 * S, L.spindleZ);
    animGroup.add(tray);

    for (const gz of [-0.026 * S, 0, 0.026 * S]) {
      const bar = makeMesh(`tray_grate${tag}_${gz > 0 ? 'f' : gz < 0 ? 'b' : 'c'}`, grateBarGeo, matRubber);
      bar.position.set(sx, L.trayTopY - 0.002 * S, L.spindleZ + gz);
      animGroup.add(bar);
    }

    // Swept Art-Deco Spine Column
    const colPts = [
      [sx, L.baseTopY - 0.016 * S, L.colRearZ],
      [sx, L.baseTopY + 0.11 * S, L.colRearZ - 0.006 * S],
      [sx, L.baseTopY + 0.25 * S, L.colRearZ + 0.006 * S],
      [sx, L.hoodY - 0.025 * S, L.colRearZ + 0.048 * S],
      [sx, L.hoodY + 0.008 * S, L.spindleZ - 0.024 * S]
    ];
    const colGeo = makeTaperedTube(colPts, [0.044 * S, 0.038 * S, 0.034 * S, 0.036 * S, 0.042 * S], 20, 14, {
      profile: 'rect',
      squareness: 0.62,
      aspect: 1.18,
      normalHint: [0, 0, 1],
      capEnds: true
    });
    const colMesh = markNamedPart(makeMesh(`blender_column${tag}`, colGeo, matEnamel));
    animGroup.add(colMesh);
    colGeo.dispose();

    // Rear Art-Deco chrome speed fin along spine (back_34 detail)
    const finPts = [
      [sx, L.baseTopY + 0.02 * S, L.colRearZ - 0.034 * S],
      [sx, L.baseTopY + 0.16 * S, L.colRearZ - 0.042 * S],
      [sx, L.baseTopY + 0.30 * S, L.colRearZ - 0.024 * S],
      [sx, L.hoodY + 0.012 * S, L.colRearZ + 0.022 * S]
    ];
    const finGeo = makeTaperedTube(finPts, [0.012 * S, 0.014 * S, 0.012 * S, 0.008 * S], 14, 8, {
      profile: 'd_trim',
      aspect: 1.5,
      normalHint: [0, 0, -1],
      capEnds: true
    });
    const finMesh = makeMesh(`column_rear_fin${tag}`, finGeo, matChrome);
    animGroup.add(finMesh);
    finGeo.dispose();

    // Upper cup-guide catch & lower cup-rest fork
    const forkBaseY = L.trayTopY + L.cupH * 0.82;
    const forkPts = [
      [sx - 0.044 * S, forkBaseY, L.spindleZ + 0.020 * S],
      [sx - 0.036 * S, forkBaseY, L.colRearZ + 0.048 * S],
      [sx, forkBaseY, L.colRearZ + 0.018 * S],
      [sx + 0.036 * S, forkBaseY, L.colRearZ + 0.048 * S],
      [sx + 0.044 * S, forkBaseY, L.spindleZ + 0.020 * S]
    ];
    const forkGeo = makeTaperedTube(forkPts, 0.0075 * S, 16, 8, { capEnds: true });
    const forkMesh = makeMesh(`cup_rest_fork${tag}`, forkGeo, matChrome);
    animGroup.add(forkMesh);
    forkGeo.dispose();

    const forkMount = makeStrutBetween(`cup_fork_mount${tag}`, [sx, forkBaseY, L.colRearZ - 0.004 * S], [sx, forkBaseY, L.colRearZ + 0.026 * S], 0.014 * S, matEnamelDark, { embed: 0.010 * S, parent: animGroup });
    forkMount.name = `cup_fork_mount${tag}`;

    // Streamlined Bullet Motor Hood
    const hoodMesh = markNamedPart(makeMesh(`motor_hood${tag}`, hoodGeo, matEnamel));
    hoodMesh.position.set(sx, L.hoodY, L.spindleZ);
    animGroup.add(hoodMesh);
    if (idx === 0) primaryHoodMesh = hoodMesh;

    const belt = makeMesh(`hood_chrome_belt${tag}`, beltGeo, matChrome);
    belt.rotation.x = Math.PI * 0.5;
    belt.position.set(sx, L.hoodY - 0.014 * S, L.spindleZ);
    animGroup.add(belt);

    const crownCap = makeMesh(`hood_crown_cap${tag}`, crownCapGeo, matChrome);
    crownCap.position.set(sx, L.hoodTopY - 0.005 * S, L.spindleZ);
    animGroup.add(crownCap);

    // Radial cooling vent louvers on hood crown (top_down detail)
    for (let li = 0; li < 6; li++) {
      const ang = (li / 6) * Math.PI * 2 + Math.PI / 6;
      const fin = makeMesh(`hood_louver${tag}_${li + 1}`, louverFinGeo, matCream);
      fin.position.set(
        sx + Math.sin(ang) * L.rHood * 0.56,
        L.hoodTopY - 0.018 * S,
        L.spindleZ + Math.cos(ang) * L.rHood * 0.56
      );
      fin.rotation.y = ang;
      fin.rotation.x = 0.28;
      animGroup.add(fin);
    }

    // Lower spindle collar & under-hood work-light ring
    const collar = makeMesh(`spindle_collar${tag}`, collarGeo, matChrome);
    collar.position.set(sx, L.hoodBotY - 0.002 * S, L.spindleZ);
    animGroup.add(collar);

    const workRing = makeMesh(`hood_worklight${tag}`, workRingGeo, matWorkLight, false);
    workRing.rotation.x = Math.PI * 0.5;
    workRing.position.set(sx, L.hoodBotY - 0.004 * S, L.spindleZ);
    animGroup.add(workRing);

    // Front retro diner badge decal on motor hood
    mountSurfaceDecal(`hood_badge${tag}`, hoodMesh, matBadgeDecal, [0.088 * S, 0.044 * S], {
      face: '+z',
      offsetUV: [0, -0.022 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    // Rotary Agitator Spindle (rotor_pivot / rotor_2_pivot)
    const rotorName = idx === 0 ? 'rotor_pivot' : `rotor_${idx + 1}_pivot`;
    const rotorPivot = markNamedPart(mountPivotAtLocal(rotorName, animGroup, [sx, L.spindleTopY, L.spindleZ], {
      role: 'spindle_rotor',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: isRunning ? 320 : 0, spinAxis: 'y' }
    }));

    const shaft = makeMesh(`spindle_shaft${tag}`, shaftGeo, matSteel);
    rotorPivot.add(shaft);

    const discBot = makeMesh(`agitator_disc_bot${tag}`, discGeo, matChrome);
    discBot.position.set(0, -L.spindleLen + 0.012 * S, 0);
    rotorPivot.add(discBot);

    const discTop = makeMesh(`agitator_disc_top${tag}`, discGeo, matChrome);
    discTop.position.set(0, -L.spindleLen + 0.040 * S, 0);
    rotorPivot.add(discTop);

    // Optional Fluted Stainless Mixing Cup + Frothy Milkshake Swirl
    if (hasMixingCup) {
      const cup = markNamedPart(makeMesh(`mixing_cup${tag}`, cupGeo, matSteel));
      cup.position.set(sx, L.trayTopY - 0.002 * S, L.spindleZ);
      animGroup.add(cup);

      // Chunky chrome grip band around cup middle
      const cupBandGeo = new THREE.TorusGeometry((L.rCupBot + L.rCupTop) * 0.505, 0.0042 * S, 8, 22);
      const cupBand = makeMesh(`cup_grip_band${tag}`, cupBandGeo, matChrome);
      cupBand.rotation.x = Math.PI * 0.5;
      cupBand.position.set(sx, L.trayTopY + L.cupH * 0.54, L.spindleZ);
      animGroup.add(cupBand);
      cupBandGeo.dispose();

      // Frothy milkshake base dome inside cup
      const foamGeo = makeSmoothBlob(L.rCupTop * 0.84, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 11 + idx * 7
      });
      const foam = makeMesh(`milkshake_foam${tag}`, foamGeo, matShake);
      foam.position.set(sx, L.trayTopY + L.cupH * 0.88, L.spindleZ);
      animGroup.add(foam);
      foamGeo.dispose();

      // Whipped cream spiral ring around spindle (avoids center shaft)
      const swirlPts = [];
      for (let si = 0; si <= 12; si++) {
        const u = si / 12;
        const ang = u * Math.PI * 2.6 + idx * 0.9;
        const rad = (0.036 - u * 0.018) * S;
        swirlPts.push([
          sx + Math.cos(ang) * rad,
          L.trayTopY + L.cupH * 0.96 + u * 0.028 * S,
          L.spindleZ + Math.sin(ang) * rad
        ]);
      }
      const swirlGeo = makeTaperedTube(swirlPts, [0.014 * S, 0.012 * S, 0.008 * S, 0.004 * S], 18, 8, { capEnds: true });
      const swirl = makeMesh(`whipped_cream_swirl${tag}`, swirlGeo, matWhip);
      animGroup.add(swirl);
      swirlGeo.dispose();

      // Glossy maraschino cherry perched off-center on the whipped cream
      const cherryGeo = new THREE.SphereGeometry(0.013 * S, 12, 10);
      const cherry = makeMesh(`milkshake_cherry${tag}`, cherryGeo, matCherry);
      cherry.position.set(sx + 0.022 * S, L.trayTopY + L.cupH + 0.022 * S, L.spindleZ + 0.018 * S);
      animGroup.add(cherry);
      cherryGeo.dispose();

      // Angled retro striped straw tucked into opposite side of cup
      const strawPts = [
        [sx - 0.026 * S, L.trayTopY + L.cupH * 0.72, L.spindleZ + 0.010 * S],
        [sx - 0.036 * S, L.trayTopY + L.cupH + 0.045 * S, L.spindleZ + 0.022 * S],
        [sx - 0.056 * S, L.trayTopY + L.cupH + 0.058 * S, L.spindleZ + 0.034 * S]
      ];
      const strawGeo = makeTaperedTube(strawPts, 0.0042 * S, 12, 8, { capEnds: true });
      const straw = makeMesh(`milkshake_straw${tag}`, strawGeo, matStraw);
      animGroup.add(straw);
      strawGeo.dispose();
    }
  }

  trayGeo.dispose();
  grateBarGeo.dispose();
  hoodGeo.dispose();
  beltGeo.dispose();
  crownCapGeo.dispose();
  louverFinGeo.dispose();
  collarGeo.dispose();
  workRingGeo.dispose();
  shaftGeo.dispose();
  discGeo.dispose();
  cupGeo.dispose();

  // Twin-Spindle Bridge Console (when spindleCount === 2)
  let switchHostMesh = primaryHoodMesh;
  if (L.isTwin) {
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spindleHalfSpan * 2.0, 0.088 * S, 0.105 * S, 0.018 * S, {
      segments: 2,
      smoothness: L.smoothG2
    }));
    const bridge = markNamedPart(makeMesh('twin_header_bridge', bridgeGeo, matCream));
    bridge.position.set(0, L.hoodY + 0.006 * S, L.spindleZ - 0.010 * S);
    animGroup.add(bridge);
    bridgeGeo.dispose();
    switchHostMesh = bridge;

    const rearBar = makeStrutBetween('twin_rear_tiebar', [-L.spindleHalfSpan, L.baseTopY + 0.16 * S, L.colRearZ], [L.spindleHalfSpan, L.baseTopY + 0.16 * S, L.colRearZ], 0.018 * S, matChrome, { embed: 0.018 * S, parent: animGroup });
    rearBar.name = 'twin_rear_tiebar';
  }

  // 3. Recessed Switch Bezel, Circular Speed Dial & Articulated Toggle Lever (hinge_mechanism)
  const bezelW = 0.052 * S;
  const bezelH = 0.064 * S;
  const bezelD = 0.022 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, bezelD, 0.009 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('switch_bezel', bezelGeo, matChrome));
  bezelMesh.position.set(L.leverX, L.leverY, L.leverZ - 0.006 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'speed_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 38] },
    defaultOpenRatio: isRunning ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', {
    rot: [isRunning ? 0.50 : -0.40, 0, 0]
  });

  const leverStemGeo = makeLatheProfile([
    [0, 0],
    [0.007 * S, 0],
    [0.0055 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10);
  const leverStem = makeMesh('switch_lever_stem', leverStemGeo, matChrome);
  leverStem.rotation.x = Math.PI * 0.5;
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.0125 * S, 12, 10);
  const leverKnob = makeMesh('switch_lever_knob', leverKnobGeo, matCherry);
  leverKnob.position.set(0, 0, 0.038 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // Glowing Pilot Jewel Lamp & Chrome Collar (localized nightEmissive)
  const pilotY = L.isTwin ? L.hoodY - 0.026 * S : L.hoodY + 0.058 * S;
  const pilotZ = L.isTwin ? L.leverZ - 0.002 * S : L.spindleZ + L.rHood * 0.88;
  const pilotRimGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.013 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 14);
  const pilotRim = makeMesh('pilot_lamp_bezel', pilotRimGeo, matChrome);
  pilotRim.rotation.x = Math.PI * 0.5;
  pilotRim.position.set(L.leverX, pilotY, pilotZ - 0.006 * S);
  animGroup.add(pilotRim);
  pilotRimGeo.dispose();

  const pilotJewelGeo = new THREE.SphereGeometry(0.0105 * S, 12, 10);
  const pilotJewel = markNamedPart(makeMesh('pilot_lamp_jewel', pilotJewelGeo, matPilot, false));
  pilotJewel.position.set(L.leverX, pilotY, pilotZ + 0.004 * S);
  animGroup.add(pilotJewel);
  pilotJewelGeo.dispose();

  // Circular Speed Gauge Decal on side of primary hood (clipCircle: true + shape: 'circle')
  const matGaugeDecal = makeCanvasDecal('mat_rpm_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RPM', cx, cy - 18, w * 0.55);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('HI', cx, cy + 44, w * 0.5);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.55, cy - r * 0.35);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.15 });

  const gaugeBackingGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  const gaugeBacking = makeMesh('rpm_gauge_bezel', gaugeBackingGeo, matChrome);
  gaugeBacking.rotation.z = -Math.PI * 0.5;
  gaugeBacking.position.set(spindleXs[0] + L.rHood - 0.004 * S, L.hoodY + 0.004 * S, L.spindleZ);
  animGroup.add(gaugeBacking);
  gaugeBackingGeo.dispose();

  mountSurfaceDecal('rpm_gauge_face', gaugeBacking, matGaugeDecal, [0.042 * S, 0.042 * S], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 4. Strongly-Bound Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [spindleXs[0], L.trayTopY, L.spindleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  if (L.isTwin) {
    addSocket('slot_2', animGroup, [spindleXs[1], L.trayTopY, L.spindleZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'vfx_status']
    });
  }
  addSocket('top_stack', animGroup, [spindleXs[0], L.hoodTopY + 0.016 * S, L.spindleZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_blender_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (switchHostMesh) {
    switchHostMesh.userData.hasSwitchMounted = true;
  }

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