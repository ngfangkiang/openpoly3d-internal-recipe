// Asset: arena_capture_totem | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted stepped-dais arena capture monolith with radial buttresses, charge gauges, and levitating core.
// Rig: static_diorama + autonomous float_pivot / core_pivot / ring_outer_pivot (zeroed rest pose).

export const meta = {
  id: 'arena_capture_totem',
  name: 'Arena Capture Totem',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'capture_objective', 'state_indicator', 'customizable_colorway'],
  sceneTags: ['arena', 'totem', 'capture', 'objective', 'gameplay_trigger', 'pylon', 'rune'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of levitating capture crystal for team capture beams or pulse auras',
    top_stack: 'Crown apex above the capture crystal for floating overhead status icons',
    slot_1: 'Front dais offering ledge for pickup drops or rune keys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'sunstone_valor', 'frost_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.80,
      max: 3.20,
      step: 0.10
    },
    pillarCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCaptureRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    captureProgress: {
      type: 'number',
      group: 'state',
      default: 0.5,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Arcane Arena Totem',
      values: {
        colorway: 'obsidian_arcane',
        accentColor: '',
        totemHeight: 2.45,
        pillarCount: 3,
        hasCaptureRing: true,
        captureProgress: 0.5,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Outpost Skirmish Marker',
      values: {
        colorway: 'frost_citadel',
        accentColor: '',
        totemHeight: 1.80,
        pillarCount: 2,
        hasCaptureRing: false,
        captureProgress: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Colosseum Monolith',
      values: {
        colorway: 'sunstone_valor',
        accentColor: '#FF9E2C',
        totemHeight: 3.10,
        pillarCount: 4,
        hasCaptureRing: true,
        captureProgress: 1.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Contested Night Beacon',
      values: {
        colorway: 'obsidian_arcane',
        accentColor: '#FF3B6B',
        totemHeight: 2.55,
        pillarCount: 3,
        hasCaptureRing: true,
        captureProgress: 0.85,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Four-Pillar Siege Totem',
      values: {
        colorway: 'sunstone_valor',
        accentColor: '#00E5FF',
        totemHeight: 2.20,
        pillarCount: 4,
        hasCaptureRing: false,
        captureProgress: 0.35,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'arena_spawn_pad',
    'arena_energy_barrier',
    'arena_health_shrine',
    'arena_team_banner_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'sunstone_valor', 'frost_citadel'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.80, 3.20, 2.45);
  const pillarCount = clampInt(options.pillarCount, 2, 4, 3);
  const hasCaptureRing = options.hasCaptureRing !== undefined ? Boolean(options.hasCaptureRing) : true;
  const captureProgress = clamp(options.captureProgress, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, totemHeight, pillarCount, hasCaptureRing, captureProgress, nightMode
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
    obsidian_arcane: {
      stone: '#525966',
      trimStone: '#6E7787',
      metal: '#D4A24C',
      iron: '#363C47',
      cloth: '#2F5FA8',
      core: '#00E5FF'
    },
    sunstone_valor: {
      stone: '#9C8A70',
      trimStone: '#B8A68B',
      metal: '#E0AE48',
      iron: '#4A3E36',
      cloth: '#C93B4B',
      core: '#FF9E2C'
    },
    frost_citadel: {
      stone: '#7C8B99',
      trimStone: '#9EB0C0',
      metal: '#B8C6D4',
      iron: '#3C4754',
      cloth: '#346D9E',
      core: '#4DE8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = totemHeight / 2.45;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.13 * S;
  const daisTopY = plinthH1 + plinthH2;
  const rDaisBot = 0.88 * S;
  const rDaisMid = 0.72 * S;
  const rDaisTop = 0.64 * S;
  const shaftW = 0.48 * S;
  const shaftD = 0.44 * S;
  const shaftH = 1.24 * S;
  const shaftBotY = daisTopY - 0.03 * S;
  const shaftTopY = shaftBotY + shaftH;
  const crownH = 0.14 * S;
  const coreBaseY = shaftTopY + crownH + 0.34 * S;
  const coreLift = captureProgress * 0.14 * S;
  const coreH = 0.48 * S;
  const rCore = 0.145 * S;
  const rRing = 0.44 * S;
  const ringY = coreBaseY + 0.06 * S;
  const rPillarOrbit = 0.66 * S;
  const pillarH = 0.76 * S;

  const L = strictLayout({
    S,
    totemHeight,
    pillarCount,
    hasCaptureRing,
    captureProgress,
    plinthH1,
    plinthH2,
    daisTopY,
    rDaisBot,
    rDaisMid,
    rDaisTop,
    shaftW,
    shaftD,
    shaftH,
    shaftBotY,
    shaftTopY,
    crownH,
    coreBaseY,
    coreLift,
    coreH,
    rCore,
    rRing,
    ringY,
    rPillarOrbit,
    pillarH
  });

  const dayCoreIntensity = 0.28 + 0.42 * captureProgress;
  const nightCoreIntensity = 1.15 + 0.55 * captureProgress;

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrimStone = makeMat('mat_totem_trim_stone', 'secondary_trim', {
    color: pal.trimStone,
    roughness: 0.80,
    metalness: 0.05,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_totem_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_totem_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matCrystal = makeMat('mat_totem_crystal', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? nightCoreIntensity : dayCoreIntensity,
    dayEmissive: coreHex,
    dayEmissiveIntensity: dayCoreIntensity,
    nightEmissive: coreHex,
    nightEmissiveIntensity: nightCoreIntensity,
    nightUseAccent: true
  });
  registerMaterialEffect(matCrystal, {
    pulseHz: 1.25,
    pulseAmpRange: [0.82, 1.25]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const cHex = rHex(applied.accentColor, p.core);
    const prog = clamp(applied.captureProgress, 0.0, 1.0, 0.5);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_trim_stone) matByName.mat_totem_trim_stone.color.set(p.trimStone);
    if (matByName.mat_totem_metal) matByName.mat_totem_metal.color.set(p.metal);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_cloth) matByName.mat_totem_cloth.color.set(p.cloth);
    if (matByName.mat_totem_crystal) {
      matByName.mat_totem_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_totem_crystal, cHex, 0.28 + 0.42 * prog);
      setNightEmissive(matByName.mat_totem_crystal, cHex, 1.15 + 0.55 * prog);
    }
  });

  // 1. Stepped Octagonal Dais
  const daisGroup = markNamedPart(makeGroup('totem_dais_group'));
  animGroup.add(daisGroup);

  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rDaisBot, 0],
    [L.rDaisBot, L.plinthH1 * 0.72],
    [L.rDaisBot - 0.045 * S, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinth1 = markNamedPart(makeMesh('totem_plinth_lower', plinth1Geo, matStone));
  plinth1.rotation.y = Math.PI / 8;
  daisGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.014 * S],
    [L.rDaisMid, L.plinthH1 - 0.014 * S],
    [L.rDaisMid, L.daisTopY - 0.032 * S],
    [L.rDaisTop, L.daisTopY],
    [0, L.daisTopY]
  ], 8)));
  const plinth2 = markNamedPart(makeMesh('totem_plinth_upper', plinth2Geo, matTrimStone));
  plinth2.rotation.y = Math.PI / 8;
  daisGroup.add(plinth2);
  plinth2Geo.dispose();

  const daisRimGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [L.rDaisMid - 0.018 * S, L.plinthH1 + 0.02 * S],
    [L.rDaisMid + 0.022 * S, L.plinthH1 + 0.028 * S],
    [L.rDaisMid + 0.022 * S, L.plinthH1 + 0.072 * S],
    [L.rDaisMid - 0.018 * S, L.plinthH1 + 0.080 * S]
  ], 8)));
  const daisRim = makeMesh('totem_dais_metal_rim', daisRimGeo, matMetal);
  daisRim.rotation.y = Math.PI / 8;
  daisGroup.add(daisRim);
  daisRimGeo.dispose();

  const matDaisRuneDecal = makeCanvasDecal('mat_totem_dais_rune', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B303A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * w * 0.22);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * w * 0.41);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  mountSurfaceDecal('totem_dais_rune_plate', plinth2, matDaisRuneDecal, [L.rDaisTop * 1.62, L.rDaisTop * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: daisGroup
  });

  // 2. Central Carved Monolith Shaft
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shaftW, L.shaftH, L.shaftD, 0.042 * S,
    { segments: 2, smoothness: 2.35, taper: 0.76, taperAnchor: 'bottom' }
  ));
  const shaftMesh = markNamedPart(makeMesh('totem_monolith_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Clamping iron collar bands + chunky rivets
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const bandSpecs = [
    { id: 'lower', yFrac: 0.16, h: 0.075 * S },
    { id: 'upper', yFrac: 0.78, h: 0.068 * S }
  ];
  for (const b of bandSpecs) {
    const tScale = 1.0 - (1.0 - 0.76) * b.yFrac;
    const bw = L.shaftW * tScale + 0.036 * S;
    const bd = L.shaftD * tScale + 0.036 * S;
    const by = L.shaftBotY + L.shaftH * b.yFrac;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, b.h, bd, 0.014 * S, 1, 2.8));
    const band = makeMesh(`totem_shaft_band_${b.id}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rv = makeMesh(`totem_rivet_${b.id}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
        rv.position.set(sx * (bw * 0.46), by, sz * (bd * 0.46));
        animGroup.add(rv);
      }
    }
  }
  rivetGeo.dispose();

  // Front (+Z) and Back (-Z) Recessed Charge Conduits (strictly proud of tapered face)
  const gaugeY = L.shaftBotY + L.shaftH * 0.50;
  const gaugeH = 0.54 * S;
  const gaugeW = 0.15 * S;
  const gaugeD = 0.052 * S;
  const shaftMidZ = L.shaftD * 0.5 * (1.0 - (1.0 - 0.76) * 0.50);
  const fillH = Math.max(0.08 * S, gaugeH * (0.24 + 0.66 * captureProgress));

  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const housingGeo = makeRecessedPanel(gaugeW, gaugeH, gaugeD, 0.028 * S, 0.024 * S, 0.008 * S, {
      upAxis: sz > 0 ? '+z' : '-z'
    });
    const housing = markNamedPart(makeMesh(`totem_gauge_frame_${sideTag}`, housingGeo, matMetal));
    housing.position.set(0, gaugeY, sz * (shaftMidZ + gaugeD * 0.36));
    animGroup.add(housing);
    housingGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(gaugeW * 0.44, fillH, 0.022 * S, 0.007 * S, 1, 2.5));
    const bar = makeMesh(`totem_gauge_core_${sideTag}`, barGeo, matCrystal, false);
    const barBotY = gaugeY - gaugeH * 0.42 + fillH * 0.5;
    bar.position.set(0, barBotY, sz * (shaftMidZ + gaugeD * 0.52));
    animGroup.add(bar);
    barGeo.dispose();
  }

  // Front & Back Arena Crest Decals below the charge gauge
  const matCrestDecal = makeCanvasDecal('mat_totem_arena_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A303C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.74, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.26, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZONE', w * 0.5, h * 0.50, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('totem_crest_front', shaftMesh, matCrestDecal, [0.22 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.34 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('totem_crest_back', shaftMesh, matCrestDecal, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.34 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Sculpted Bronze Crown & 4 Splayed Crystal Cradle Prongs
  const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.shaftTopY - 0.02 * S],
    [L.shaftW * 0.44, L.shaftTopY - 0.02 * S],
    [L.shaftW * 0.56, L.shaftTopY + L.crownH * 0.65],
    [L.shaftW * 0.48, L.shaftTopY + L.crownH],
    [0, L.shaftTopY + L.crownH]
  ], 8)));
  const crown = markNamedPart(makeMesh('totem_crown_collar', crownGeo, matMetal));
  crown.rotation.y = Math.PI / 8;
  animGroup.add(crown);
  crownGeo.dispose();

  const prongPts = [
    [-0.032 * S, 0],
    [0.032 * S, 0],
    [0.044 * S, 0.14 * S],
    [0.016 * S, 0.32 * S],
    [-0.022 * S, 0.28 * S],
    [-0.038 * S, 0.12 * S]
  ];
  const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.044 * S, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const prongHolder = makeGroup(`totem_prong_holder_${i + 1}`);
    prongHolder.position.set(Math.cos(ang) * 0.16 * S, L.shaftTopY + L.crownH * 0.62, Math.sin(ang) * 0.16 * S);
    prongHolder.rotation.y = -ang + Math.PI * 0.5;
    const prong = makeMesh(`totem_crown_prong_${i + 1}`, prongGeo, matMetal);
    prong.rotation.x = 0.32;
    prongHolder.add(prong);
    animGroup.add(prongHolder);
  }
  prongGeo.dispose();

  // 4. Hero Asymmetry: Side Arena Pennant Mast (-X) & Forged Signal Lamp (+X)
  const mastBase = [-L.shaftW * 0.40, L.shaftBotY + L.shaftH * 0.68, -0.02 * S];
  const mastTip = [-L.shaftW * 0.72, L.shaftTopY + 0.18 * S, -0.04 * S];
  makeStrutBetween('totem_pennant_mast', mastBase, mastTip, [0.022 * S, 0.014 * S], matIron, {
    embed: 0.028 * S,
    parent: animGroup
  });
  const crossbarStart = [mastTip[0] - 0.02 * S, mastTip[1] - 0.04 * S, mastTip[2]];
  const crossbarEnd = [mastTip[0] - 0.22 * S, mastTip[1] - 0.06 * S, mastTip[2]];
  makeStrutBetween('totem_pennant_crossbar', crossbarStart, crossbarEnd, [0.013 * S, 0.011 * S], matMetal, {
    embed: 0.018 * S,
    parent: animGroup
  });
  const pennantGeo = makeSubdividedSheet(0.18 * S, 0.42 * S, 0.012 * S, {
    segX: 4,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.35,
    curveZ: 0.028 * S,
    pleatAmp: 0.008 * S,
    pleatCount: 2,
    centered: false
  });
  const pennant = markNamedPart(makeMesh('totem_arena_pennant', pennantGeo, matCloth));
  pennant.position.set((crossbarStart[0] + crossbarEnd[0]) * 0.5, crossbarStart[1] - 0.01 * S, crossbarStart[2]);
  pennant.rotation.z = 0.08;
  animGroup.add(pennant);
  pennantGeo.dispose();

  // Asymmetric forged iron bracket + warm side beacon on +X
  const bracketA = [L.shaftW * 0.39, L.shaftBotY + L.shaftH * 0.72, 0.03 * S];
  const bracketB = [L.shaftW * 0.66, L.shaftBotY + L.shaftH * 0.76, 0.03 * S];
  makeStrutBetween('totem_side_bracket', bracketA, bracketB, [0.018 * S, 0.015 * S], matIron, {
    embed: 0.026 * S,
    parent: animGroup
  });
  const sideCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.055 * S, 0],
    [0.068 * S, 0.04 * S],
    [0.032 * S, 0.09 * S],
    [0, 0.10 * S]
  ], 6)));
  const sideLantern = makeMesh('totem_side_lantern_cap', sideCapGeo, matMetal);
  sideLantern.position.set(bracketB[0], bracketB[1] - 0.02 * S, bracketB[2]);
  animGroup.add(sideLantern);
  sideCapGeo.dispose();

  const sideOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const sideOrb = makeMesh('totem_side_lantern_orb', sideOrbGeo, matCrystal, false);
  sideOrb.position.set(bracketB[0], bracketB[1] - 0.055 * S, bracketB[2]);
  animGroup.add(sideOrb);
  sideOrbGeo.dispose();

  // 5. Radial Buttress Pillars (structure knob: 2, 3, or 4)
  const pillarAngles =
    L.pillarCount === 2 ? [0, Math.PI] :
    L.pillarCount === 3 ? [-Math.PI / 6, Math.PI / 2 + Math.PI, Math.PI + Math.PI / 6] :
    [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];

  const pillarBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.17 * S, L.pillarH, 0.17 * S, 0.022 * S,
    { segments: 2, smoothness: 2.4, taper: 0.74, taperAnchor: 'bottom' }
  ));
  const pillarCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.102 * S, 0.042 * S],
    [0.072 * S, 0.075 * S],
    [0, 0.075 * S]
  ], 6)));
  const miniGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));

  for (let i = 0; i < pillarAngles.length; i++) {
    const ang = pillarAngles[i];
    const px = Math.cos(ang) * L.rPillarOrbit;
    const pz = Math.sin(ang) * L.rPillarOrbit;
    const microTilt = (rand() - 0.5) * 0.035;

    const pBody = markNamedPart(makeMesh(`totem_buttress_pillar_${i + 1}`, pillarBodyGeo, matTrimStone));
    pBody.position.set(px, L.daisTopY - 0.025 * S + L.pillarH * 0.5, pz);
    pBody.rotation.set(microTilt, -ang, -microTilt);
    animGroup.add(pBody);

    const capY = L.daisTopY - 0.025 * S + L.pillarH;
    const pCap = makeMesh(`totem_pillar_cap_${i + 1}`, pillarCapGeo, matMetal);
    pCap.position.set(px, capY - 0.012 * S, pz);
    animGroup.add(pCap);

    const pGem = makeMesh(`totem_pillar_gem_${i + 1}`, miniGemGeo, matCrystal, false);
    pGem.position.set(px, capY + 0.095 * S, pz);
    pGem.rotation.y = ang;
    animGroup.add(pGem);

    const strutOuter = [px, L.daisTopY + L.pillarH * 0.62, pz];
    const strutInner = [Math.cos(ang) * L.shaftW * 0.38, L.shaftBotY + L.shaftH * 0.56, Math.sin(ang) * L.shaftD * 0.38];
    makeStrutBetween(`totem_buttress_strut_${i + 1}`, strutOuter, strutInner, [0.026 * S, 0.022 * S], matIron, {
      embed: 0.032 * S,
      parent: animGroup
    });
  }
  pillarBodyGeo.dispose();
  pillarCapGeo.dispose();
  miniGemGeo.dispose();

  // 6. Floating Capture Crystal Rig (float_pivot -> float_offset -> core_pivot)
  const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreBaseY, 0], {
    role: 'float_bob',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.08 * S, 0.08 * S] },
    idleMotion: { bobAmpMeters: 0.055 * S, bobHz: 0.75 }
  }));
  const floatOffset = makeOffsetGroup(floatPivot, 'float_progress_offset', { pos: [0, L.coreLift, 0] });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatOffset, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'y' }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.coreH * 0.5],
    [L.rCore * 0.72, -L.coreH * 0.18],
    [L.rCore, 0.03 * S],
    [L.rCore * 0.68, L.coreH * 0.24],
    [0, L.coreH * 0.5]
  ], 6)));
  const crystalMesh = markNamedPart(makeMesh('totem_capture_crystal', crystalGeo, matCrystal, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const waistBandGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.015 * S, 8, 18);
  const waistBand = makeMesh('totem_crystal_filigree_band', waistBandGeo, matMetal);
  waistBand.rotation.x = Math.PI * 0.5;
  waistBand.position.y = 0.02 * S;
  waistBand.userData.allowFloat = true;
  corePivot.add(waistBand);
  waistBandGeo.dispose();

  // 7. Rotating Orbital Capture Ring (structure knob: hasCaptureRing)
  if (L.hasCaptureRing) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY + L.coreLift * 0.5, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.6 }
    }));
    const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.20, 0, -0.14] });

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.026 * S, 10, 28);
    const ringMesh = markNamedPart(makeMesh('totem_capture_ring', ringGeo, matMetal));
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.userData.allowFloat = true;
    ringTiltOffset.add(ringMesh);
    ringGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.056 * S, 0.068 * S, 0.010 * S, 1, 2.8));
    const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.075 * S],
      [0.032 * S, -0.01 * S],
      [0.026 * S, 0.04 * S],
      [0, 0.095 * S]
    ], 5)));

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const clasp = makeMesh(`totem_ring_clasp_${i + 1}`, claspGeo, matIron);
      clasp.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
      clasp.rotation.y = -a;
      clasp.userData.allowFloat = true;
      ringTiltOffset.add(clasp);

      const nGem = makeMesh(`totem_ring_gem_${i + 1}`, nodeGemGeo, matCrystal, false);
      nGem.position.set(Math.cos(a) * (L.rRing + 0.036 * S), 0, Math.sin(a) * (L.rRing + 0.036 * S));
      nGem.userData.allowFloat = true;
      ringTiltOffset.add(nGem);

      const sa = a + Math.PI / 4;
      const shard = makeMesh(`totem_orbital_shard_${i + 1}`, shardGeo, matTrimStone);
      shard.position.set(Math.cos(sa) * (L.rRing * 1.18), 0.04 * S, Math.sin(sa) * (L.rRing * 1.18));
      shard.rotation.set(0.18, -sa, 0.12);
      shard.userData.allowFloat = true;
      ringOuterPivot.add(shard);
    }
    claspGeo.dispose();
    nodeGemGeo.dispose();
    shardGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.coreBaseY + L.coreLift + L.coreH * 0.56, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.daisTopY, L.rDaisTop * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(daisGroup, {
    name: 'col_totem_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shaftMesh, {
    name: 'col_totem_shaft',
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