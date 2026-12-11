// Asset: fox_save_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted Inari kitsune save-point shrine with tiered stone plinth, red sacred bib, levitating spirit orb, optional vermilion torii canopy & stone lanterns.
export const meta = {
  id: 'fox_save_shrine',
  name: 'Fox Save Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'save_checkpoint', 'interactive_trigger', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['shrine', 'fox', 'kitsune', 'save_point', 'checkpoint', 'trigger', 'inari', 'feudal_japan', 'fantasy'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front altar lotus offering dish for placing spirit charms, sake cups, or quest relics',
    vfx_core: 'Levitating kitsune spirit orb center for save-point activation particles and auras',
    top_stack: 'Crown anchor above the shrine roof ridge or fox statue for status icons or Spirit butterflies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'inari_moss',
      options: ['inari_moss', 'snow_kitsune', 'obsidian_eclipse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.92,
      step: 0.04
    },
    hasToriiCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideLanterns: {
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
      label: 'Inari Moss Save Shrine',
      values: { colorway: 'inari_moss', accentColor: '', plinthHeight: 0.64, hasToriiCanopy: true, hasSideLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Wayfarer Stone Fox',
      values: { colorway: 'inari_moss', accentColor: '', plinthHeight: 0.48, hasToriiCanopy: false, hasSideLanterns: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Kitsune Sanctuary',
      values: { colorway: 'snow_kitsune', accentColor: '#FF9E2C', plinthHeight: 0.92, hasToriiCanopy: true, hasSideLanterns: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Spirit Checkpoint',
      values: { colorway: 'obsidian_eclipse', accentColor: '#00E5FF', plinthHeight: 0.68, hasToriiCanopy: true, hasSideLanterns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Altar Fox Shrine',
      values: { colorway: 'snow_kitsune', accentColor: '#FF3B6B', plinthHeight: 0.76, hasToriiCanopy: false, hasSideLanterns: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stone_lantern_toro',
    'vermilion_torii_gate',
    'spirit_offering_bell',
    'wooden_ema_prayer_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeFlaredRoof, evalFlaredRoofY,
    makeCreatureHeadLoft, evalCreatureHeadPoint, makeSculptedPawOrHoof,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['inari_moss', 'snow_kitsune', 'obsidian_eclipse'], 'inari_moss');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.48, 0.92, 0.64);
  const hasToriiCanopy = options.hasToriiCanopy !== undefined ? Boolean(options.hasToriiCanopy) : true;
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasToriiCanopy, hasSideLanterns, nightMode, scale: scaleVal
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
    inari_moss: {
      stone: '#8B9198',
      stoneDark: '#5E646C',
      foxBody: '#DED9CE',
      wood: '#BD3B2E',
      roofDark: '#363E48',
      cloth: '#C93B4B',
      rope: '#CCB07A',
      brass: '#D4A24C',
      moss: '#4F7E46',
      paper: '#F7F0E2',
      eye: '#1D222A',
      glow: '#FF9E2C'
    },
    snow_kitsune: {
      stone: '#ADB5BE',
      stoneDark: '#727B87',
      foxBody: '#EEF3F7',
      wood: '#C84237',
      roofDark: '#465263',
      cloth: '#D6384B',
      rope: '#DAC38E',
      brass: '#E2B65A',
      moss: '#E6EFF8',
      paper: '#FFFBF2',
      eye: '#202836',
      glow: '#66D9FF'
    },
    obsidian_eclipse: {
      stone: '#484E59',
      stoneDark: '#2E333C',
      foxBody: '#5E6674',
      wood: '#7E292D',
      roofDark: '#222730',
      cloth: '#AD293E',
      rope: '#A98F5D',
      brass: '#C99B45',
      moss: '#355D4D',
      paper: '#EAE0CC',
      eye: '#141820',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.inari_moss;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const step1W = 1.26 * S;
  const step1H = 0.12 * S;
  const step1D = 1.08 * S;
  const step2W = 0.96 * S;
  const step2H = 0.10 * S;
  const step2D = 0.84 * S;
  const capW = 0.76 * S;
  const capH = 0.085 * S;
  const capD = 0.72 * S;
  const pedH = Math.max(0.22 * S, plinthHeight * S - step1H - step2H - capH + 0.024 * S);
  const pedW = 0.64 * S;
  const pedD = 0.58 * S;
  const step2BaseY = step1H - 0.008 * S;
  const pedBaseY = step2BaseY + step2H - 0.008 * S;
  const capBaseY = pedBaseY + pedH - 0.008 * S;
  const plinthTopY = capBaseY + capH;

  const foxBaseY = plinthTopY - 0.010 * S;
  const foxBodyH = 0.54 * S;
  const foxHeadY = foxBaseY + foxBodyH;
  const foxHeadZ = 0.055 * S;
  const orbY = plinthTopY + 0.21 * S;
  const orbZ = 0.27 * S;
  const rOrb = 0.072 * S;

  const colX = 0.50 * S;
  const colZ = -0.14 * S;
  const rCol = 0.052 * S;
  const canopyEaveY = plinthTopY + 1.18 * S;
  const roofW = 1.56 * S;
  const roofPitchH = 0.34 * S;
  const roofD = 0.98 * S;
  const roofSag = 0.16;

  const lanternX = 0.78 * S;
  const lanternZ = 0.22 * S;
  const rLantern = 0.13 * S;
  const lanternTotalH = 0.68 * S;

  const L = strictLayout({
    S,
    step1W, step1H, step1D,
    step2W, step2H, step2D,
    pedW, pedH, pedD,
    capW, capH, capD,
    step2BaseY, pedBaseY, capBaseY, plinthTopY,
    foxBaseY, foxBodyH, foxHeadY, foxHeadZ,
    orbY, orbZ, rOrb,
    colX, colZ, rCol, canopyEaveY, roofW, roofPitchH, roofD, roofSag,
    lanternX, lanternZ, rLantern, lanternTotalH
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.03, microTexture: true, microKind: 'stone'
  });
  const matFox = makeMat('mat_fox_statue', 'primary_surface', {
    color: pal.foxBody, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_shrine_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_shrine_roof', 'secondary_trim', {
    color: pal.roofDark, roughness: 0.78, metalness: 0.06, microTexture: true, microKind: 'roof_tiles'
  });
  const matCloth = makeMat('mat_fox_bib', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_shimenawa_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_shrine_moss', 'secondary_trim', {
    color: pal.moss, roughness: 0.90, metalness: 0.0
  });
  const matPaper = makeMat('mat_shrine_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matEye = makeMat('mat_fox_eye', 'glass_clear', {
    color: pal.eye, roughness: 0.12, metalness: 0.18, hdrClearcoat: 0.8
  });
  const matGlow = makeMat('mat_spirit_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matOrbHalo = makeMat('mat_spirit_halo', 'glass_clear', {
    color: glowHex, roughness: 0.10, metalness: 0.05,
    transparent: true, opacity: nightMode ? 0.34 : 0.20,
    depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.inari_moss;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_fox_statue) matByName.mat_fox_statue.color.set(p.foxBody);
    if (matByName.mat_shrine_wood) matByName.mat_shrine_wood.color.set(p.wood);
    if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roofDark);
    if (matByName.mat_fox_bib) matByName.mat_fox_bib.color.set(p.cloth);
    if (matByName.mat_shimenawa_rope) matByName.mat_shimenawa_rope.color.set(p.rope);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
    if (matByName.mat_shrine_paper) matByName.mat_shrine_paper.color.set(p.paper);
    if (matByName.mat_fox_eye) matByName.mat_fox_eye.color.set(p.eye);
    if (matByName.mat_spirit_glow) {
      matByName.mat_spirit_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spirit_glow, gHex, 0.42);
      setNightEmissive(matByName.mat_spirit_glow, gHex, 1.55);
    }
    if (matByName.mat_spirit_halo) {
      matByName.mat_spirit_halo.color.set(gHex);
      matByName.mat_spirit_halo.opacity = applied.nightMode ? 0.34 : 0.20;
      setDayEmissive(matByName.mat_spirit_halo, gHex, 0.22);
      setNightEmissive(matByName.mat_spirit_halo, gHex, 0.85);
    }
  });

  // ---- 1. Tiered Stone Plinth & Moss Accents ----
  const plinthGroup = makeGroup('shrine_plinth_group');
  animGroup.add(plinthGroup);

  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.step1W, L.step1H, L.step1D, 0.024 * S, 2, smooth, 0.96));
  const step1Mesh = markNamedPart(makeMesh('plinth_base_step', step1Geo, matStoneDark));
  step1Mesh.position.set(0, L.step1H * 0.5, 0);
  plinthGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.step2W, L.step2H, L.step2D, 0.020 * S, 2, smooth, 0.95));
  const step2Mesh = markNamedPart(makeMesh('plinth_mid_step', step2Geo, matStone));
  step2Mesh.position.set(0, L.step2BaseY + L.step2H * 0.5, 0);
  plinthGroup.add(step2Mesh);
  step2Geo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.022 * S, 2, smooth, 0.93));
  const pedMesh = markNamedPart(makeMesh('plinth_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.pedBaseY + L.pedH * 0.5, 0);
  plinthGroup.add(pedMesh);
  pedGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.020 * S, 2, smooth, 1.05));
  const capMesh = markNamedPart(makeMesh('plinth_altar_cap', capGeo, matStoneDark));
  capMesh.position.set(0, L.capBaseY + L.capH * 0.5, 0);
  plinthGroup.add(capMesh);
  capGeo.dispose();

  const tabletW = L.pedW * 0.62;
  const tabletH = Math.min(L.pedH * 0.72, 0.24 * S);
  const tabletD = 0.036 * S;
  const tabletGeo = bakeConvexEdgeHighlight(makeRecessedPanel(tabletW, tabletH, tabletD, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }));
  const tabletMesh = markNamedPart(makeMesh('plinth_front_tablet', tabletGeo, matStoneDark));
  tabletMesh.position.set(0, L.pedBaseY + L.pedH * 0.5, L.pedD * 0.5 + tabletD * 0.28);
  plinthGroup.add(tabletMesh);
  tabletGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_shrine_seal_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3A3E46',
      primaryColor: '#D4A24C',
      accentColor: '#C93B4B',
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('plinth_front_seal', tabletMesh, matCrestDecal, [tabletH * 0.68, tabletH * 0.68], {
    face: '+z',
    shape: 'circle',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  // Rear pedestal carved medallion (back-3/4 detail)
  const rearMedallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.46, Math.min(L.pedH * 0.56, 0.18 * S), 0.028 * S, 0.008 * S, 1, 2.5));
  const rearMedallion = makeMesh('plinth_rear_medallion', rearMedallionGeo, matStoneDark);
  rearMedallion.position.set(0, L.pedBaseY + L.pedH * 0.5, -L.pedD * 0.5 - 0.006 * S);
  plinthGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  // Asymmetric moss cushions nestled on stone steps
  const mossPlacements = [
    [1, -L.step1W * 0.38, L.step1H, L.step1D * 0.34, 0.085, 1.35, 0.42, 0.95],
    [2, L.step1W * 0.36, L.step1H, -L.step1D * 0.36, 0.092, 1.20, 0.45, 1.10],
    [3, -L.step2W * 0.35, L.step2BaseY + L.step2H, -L.step2D * 0.30, 0.068, 1.15, 0.38, 0.90]
  ];
  for (const [mi, mx, my, mz, mr, sx, sy, sz] of mossPlacements) {
    const mGeo = makeSmoothBlob(mr * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + mi * 7 });
    const mMesh = makeMesh(`plinth_moss_${mi}`, mGeo, matMoss);
    mMesh.position.set(mx, my + mr * sy * S * 0.25 - 0.012 * S, mz);
    mMesh.rotation.y = (rand() - 0.5) * 0.8;
    plinthGroup.add(mMesh);
    mGeo.dispose();
  }

  // ---- 2. Sculpted Seated Kitsune / Fox Statue ----
  const foxGroup = makeGroup('fox_statue_group');
  animGroup.add(foxGroup);

  const bodyPath = [
    [0, L.foxBaseY, -0.02 * S],
    [0, L.foxBaseY + L.foxBodyH * 0.28, -0.015 * S],
    [0, L.foxBaseY + L.foxBodyH * 0.62, 0.015 * S],
    [0, L.foxBaseY + L.foxBodyH * 0.90, 0.038 * S],
    [0, L.foxBaseY + L.foxBodyH * 1.06, 0.048 * S]
  ];
  const bodyStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.165 * S, scaleY: 0.180 * S },
    { t: 0.28, profile: 'circle', scaleX: 0.155 * S, scaleY: 0.165 * S },
    { t: 0.62, profile: 'circle', scaleX: 0.125 * S, scaleY: 0.132 * S },
    { t: 0.88, profile: 'circle', scaleX: 0.088 * S, scaleY: 0.092 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.074 * S }
  ];
  const foxTorsoGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const foxTorsoMesh = markNamedPart(makeMesh('fox_seated_torso', foxTorsoGeo, matFox));
  foxGroup.add(foxTorsoMesh);
  foxTorsoGeo.dispose();

  // Seated haunches (left & right)
  const haunchGeo = makeSmoothBlob(0.115 * S, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.25, seed: 23
  });
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const haunch = makeMesh(`fox_haunch_${side}`, haunchGeo, matFox);
    haunch.position.set(sgn * 0.125 * S, L.foxBaseY + 0.11 * S, -0.045 * S);
    haunch.rotation.set(0.12, sgn * 0.18, sgn * -0.10);
    foxGroup.add(haunch);

    const legPts = [
      [sgn * 0.095 * S, L.foxBaseY + L.foxBodyH * 0.64, 0.065 * S],
      [sgn * 0.090 * S, L.foxBaseY + L.foxBodyH * 0.34, 0.115 * S],
      [sgn * 0.086 * S, L.plinthTopY + 0.026 * S, 0.145 * S]
    ];
    const legGeo = makeTaperedTube(legPts, [0.052 * S, 0.044 * S, 0.036 * S], 12, 10, { capEnds: true });
    const legMesh = makeMesh(`fox_front_leg_${side}`, legGeo, matFox);
    foxGroup.add(legMesh);
    legGeo.dispose();

    const pawGroup = makeSculptedPawOrHoof(`fox_front_paw_${side}`, 'canine_paw', {
      primary: matFox, claw: matStoneDark, pad: matStoneDark
    }, { scale: 0.68 * S });
    pawGroup.position.set(sgn * 0.086 * S, L.plinthTopY, 0.155 * S);
    foxGroup.add(pawGroup);
  }
  haunchGeo.dispose();

  // Signature asymmetric upturned kitsune tail curling around +X side
  const tailPts = [
    [0.01 * S, L.foxBaseY + 0.08 * S, -0.13 * S],
    [0.14 * S, L.foxBaseY + 0.14 * S, -0.22 * S],
    [0.24 * S, L.foxBaseY + 0.30 * S, -0.17 * S],
    [0.22 * S, L.foxBaseY + 0.50 * S, -0.08 * S],
    [0.14 * S, L.foxBaseY + 0.66 * S, -0.10 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.068 * S, 0.115 * S, 0.132 * S, 0.096 * S, 0.024 * S], 20, 14, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('fox_kitsune_tail', tailGeo, matFox));
  foxGroup.add(tailMesh);
  tailGeo.dispose();

  // Sacred red cord tied around tail mid-section
  const tailBandGeo = new THREE.TorusGeometry(0.118 * S, 0.016 * S, 8, 16);
  const tailBand = makeMesh('fox_tail_cord', tailBandGeo, matCloth);
  tailBand.position.set(0.232 * S, L.foxBaseY + 0.36 * S, -0.142 * S);
  tailBand.rotation.set(Math.PI * 0.42, 0.35, 0.25);
  foxGroup.add(tailBand);
  tailBandGeo.dispose();

  // Red sacred bib (yodarekake) draped over chest + collar cord & rear knot
  const bibPts = [
    [-0.105 * S, 0.065 * S],
    [0.105 * S, 0.065 * S],
    [0.092 * S, -0.055 * S],
    [0, -0.135 * S],
    [-0.092 * S, -0.055 * S]
  ];
  const bibGeo = makeBeveledExtrude(bibPts, 0.022 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 });
  const bibMesh = markNamedPart(makeMesh('fox_red_bib', bibGeo, matCloth));
  bibMesh.position.set(0, L.foxBaseY + L.foxBodyH * 0.62, 0.135 * S);
  bibMesh.rotation.x = -0.18;
  foxGroup.add(bibMesh);
  bibGeo.dispose();

  const collarCordGeo = new THREE.TorusGeometry(0.095 * S, 0.018 * S, 8, 18);
  const collarCord = makeMesh('fox_collar_cord', collarCordGeo, matCloth);
  collarCord.position.set(0, L.foxBaseY + L.foxBodyH * 0.84, 0.042 * S);
  collarCord.rotation.x = Math.PI * 0.5 + 0.14;
  foxGroup.add(collarCord);
  collarCordGeo.dispose();

  // Rear bib bow knot (back-3/4 detail)
  const knotGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.034 * S, 0.010 * S, 1, 2.5);
  const knotMesh = makeMesh('fox_collar_knot', knotGeo, matCloth);
  knotMesh.position.set(0, L.foxBaseY + L.foxBodyH * 0.82, -0.058 * S);
  foxGroup.add(knotMesh);
  knotGeo.dispose();

  // Sculpted Kitsune Head
  const foxHeadSpec = {
    headProfile: 'canine_fox',
    headLen: 0.30 * S,
    craniumW: 0.21 * S,
    craniumH: 0.19 * S,
    snoutW: 0.095 * S,
    snoutH: 0.075 * S,
    snoutDrop: -0.022 * S,
    browRidge: 0.012 * S,
    cheekboneFlare: 0.018 * S
  };
  const foxHeadGroup = makeGroup('fox_head_group');
  foxHeadGroup.position.set(0, L.foxHeadY, L.foxHeadZ);
  foxHeadGroup.rotation.x = 0.06;
  foxGroup.add(foxHeadGroup);

  const headGeo = makeCreatureHeadLoft(foxHeadSpec);
  const headMesh = markNamedPart(makeMesh('fox_head', headGeo, matFox));
  foxHeadGroup.add(headMesh);
  headGeo.dispose();

  // Pointed tall kitsune ears + inner vermilion recesses + cheek tufts
  const earOuterPts = [
    [-0.046 * S, 0],
    [0.046 * S, 0],
    [0.028 * S, 0.14 * S],
    [0, 0.21 * S],
    [-0.028 * S, 0.14 * S]
  ];
  const earInnerPts = [
    [-0.026 * S, 0.015 * S],
    [0.026 * S, 0.015 * S],
    [0.014 * S, 0.115 * S],
    [0, 0.165 * S],
    [-0.014 * S, 0.115 * S]
  ];
  const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 });
  const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const eyeGeo = new THREE.SphereGeometry(0.022 * S, 12, 10);
  const cheekTuftGeo = makeBeveledExtrude(
    [[0, 0.024 * S], [0.068 * S, 0.008 * S], [0.045 * S, -0.022 * S], [-0.01 * S, -0.018 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );

  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const earAnchor = evalCreatureHeadPoint(foxHeadSpec, 0.26, sgn * 48, -0.012 * S);
    const earMount = makeGroup(`fox_ear_${side}_mount`);
    earMount.position.set(earAnchor[0], earAnchor[1], earAnchor[2]);
    earMount.rotation.set(-0.14, sgn * 0.26, sgn * -0.22);
    foxHeadGroup.add(earMount);

    const earOuter = markNamedPart(makeMesh(`fox_ear_${side}`, earOuterGeo, matFox));
    earMount.add(earOuter);

    const earInner = makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matWood);
    earInner.position.set(0, 0.006 * S, 0.018 * S);
    earMount.add(earInner);

    const eyePt = evalCreatureHeadPoint(foxHeadSpec, 0.56, sgn * 34, -0.005 * S);
    const eyeMesh = makeMesh(`fox_eye_${side}`, eyeGeo, matEye);
    eyeMesh.position.set(eyePt[0], eyePt[1], eyePt[2]);
    eyeMesh.scale.set(1.15, 0.72, 0.85);
    eyeMesh.rotation.set(0.08, sgn * 0.34, sgn * 0.22);
    foxHeadGroup.add(eyeMesh);

    const cheekPt = evalCreatureHeadPoint(foxHeadSpec, 0.36, sgn * 84, -0.010 * S);
    const tuft = makeMesh(`fox_cheek_tuft_${side}`, cheekTuftGeo, matFox);
    tuft.position.set(cheekPt[0], cheekPt[1] - 0.015 * S, cheekPt[2]);
    tuft.rotation.set(0.06, sgn > 0 ? -0.35 : Math.PI + 0.35, sgn * -0.14);
    foxHeadGroup.add(tuft);
  }
  earOuterGeo.dispose(); earInnerGeo.dispose(); eyeGeo.dispose(); cheekTuftGeo.dispose();

  const nosePt = evalCreatureHeadPoint(foxHeadSpec, 0.97, 0, -0.004 * S);
  const noseMesh = makeMesh('fox_nose', new THREE.SphereGeometry(0.020 * S, 10, 8), matEye);
  noseMesh.position.set(nosePt[0], nosePt[1], nosePt[2]);
  noseMesh.scale.set(1.15, 0.85, 0.95);
  foxHeadGroup.add(noseMesh);

  const browGemPt = evalCreatureHeadPoint(foxHeadSpec, 0.48, 0, 0.004 * S);
  const browGem = makeMesh('fox_forehead_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
  browGem.position.set(browGemPt[0], browGemPt[1] + 0.022 * S, browGemPt[2] + 0.006 * S);
  browGem.scale.set(0.85, 1.35, 0.65);
  foxHeadGroup.add(browGem);

  // ---- 3. Front Lotus Offering Dish & Levitating Spirit Save Orb (core_pivot) ----
  const dishPairs = [
    [0, 0],
    [0.068 * S, 0],
    [0.085 * S, 0.018 * S],
    [0.102 * S, 0.042 * S],
    [0.082 * S, 0.046 * S],
    [0.056 * S, 0.026 * S],
    [0, 0.022 * S]
  ];
  const dishGeo = makeLatheProfile(dishPairs, 16);
  const dishMesh = markNamedPart(makeMesh('altar_offering_dish', dishGeo, matBrass));
  dishMesh.position.set(0, L.plinthTopY - 0.004 * S, L.orbZ);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbY, L.orbZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.024, bobHz: 0.85 }
  }));

  const orbCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)));
  const orbCore = markNamedPart(makeMesh('spirit_save_orb', orbCoreGeo, matGlow, false));
  orbCore.scale.set(0.92, 1.18, 0.92);
  orbCore.userData.allowFloat = true;
  corePivot.add(orbCore);
  orbCoreGeo.dispose();

  const orbHaloGeo = new THREE.SphereGeometry(L.rOrb * 1.38, 16, 12);
  const orbHalo = makeMesh('spirit_save_halo', orbHaloGeo, matOrbHalo, false);
  orbHalo.scale.set(0.96, 1.16, 0.96);
  orbHalo.userData.allowFloat = true;
  corePivot.add(orbHalo);
  orbHaloGeo.dispose();

  const orbRingGeo = new THREE.TorusGeometry(L.rOrb * 1.56, 0.011 * S, 8, 24);
  const orbRing = makeMesh('spirit_orb_ring', orbRingGeo, matBrass, false);
  orbRing.rotation.set(Math.PI * 0.38, 0.24, 0.15);
  orbRing.userData.allowFloat = true;
  corePivot.add(orbRing);
  orbRingGeo.dispose();

  // ---- 4. Optional Vermilion Torii Canopy, Shimenawa Rope & Brass Suzu Bell ----
  let canopyGroup = null;
  let topAnchorY = L.foxHeadY + 0.32 * S;
  if (hasToriiCanopy) {
    canopyGroup = makeGroup('torii_canopy_group');
    animGroup.add(canopyGroup);

    const colTopY = L.canopyEaveY + 0.04 * S;
    const colPairs = [
      [0, 0],
      [L.rCol * 1.48, 0],
      [L.rCol * 1.42, 0.14 * S],
      [L.rCol * 1.06, 0.18 * S],
      [L.rCol * 0.96, colTopY - L.step1H + 0.02 * S],
      [L.rCol * 1.14, colTopY - L.step1H + 0.06 * S],
      [0, colTopY - L.step1H + 0.06 * S]
    ];
    const colGeo = makeLatheProfile(colPairs, 14);
    const shoeGeo = makeLatheProfile([
      [0, 0], [L.rCol * 1.56, 0], [L.rCol * 1.50, 0.15 * S], [L.rCol * 1.18, 0.17 * S], [0, 0.17 * S]
    ], 12);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const shoe = makeMesh(`canopy_pillar_shoe_${side}`, shoeGeo, matStoneDark);
      shoe.position.set(sgn * L.colX, L.step1H - 0.015 * S, L.colZ);
      canopyGroup.add(shoe);

      const pillar = markNamedPart(makeMesh(`canopy_pillar_${side}`, colGeo, matWood));
      pillar.position.set(sgn * L.colX, L.step1H - 0.015 * S, L.colZ);
      canopyGroup.add(pillar);

      // Rear-to-front eave bracket beam (hijiki)
      const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, 0.66 * S, 0.012 * S, 1, 2.5));
      const bracket = makeMesh(`canopy_eave_bracket_${side}`, bracketGeo, matWood);
      bracket.position.set(sgn * L.colX, L.canopyEaveY - 0.02 * S, L.colZ + 0.08 * S);
      canopyGroup.add(bracket);
      bracketGeo.dispose();
    }
    colGeo.dispose(); shoeGeo.dispose();

    // Cross tie-beam (nuki) & top lintel (kasagi)
    const nukiY = L.canopyEaveY - 0.18 * S;
    const nukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 + 0.36 * S, 0.072 * S, 0.068 * S, 0.012 * S, 1, 2.6));
    const nukiMesh = markNamedPart(makeMesh('canopy_nuki_beam', nukiGeo, matWood));
    nukiMesh.position.set(0, nukiY, L.colZ);
    canopyGroup.add(nukiMesh);
    nukiGeo.dispose();

    const kasagiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 + 0.44 * S, 0.086 * S, 0.105 * S, 0.014 * S, 1, 2.6));
    const kasagiMesh = makeMesh('canopy_kasagi_beam', kasagiGeo, matWood);
    kasagiMesh.position.set(0, L.canopyEaveY - 0.02 * S, L.colZ);
    canopyGroup.add(kasagiMesh);
    kasagiGeo.dispose();

    // Central shrine nameplate plaque (gakuzuka)
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.042 * S, 0.010 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('canopy_shrine_plaque', plaqueGeo, matStoneDark));
    plaqueMesh.position.set(0, nukiY + 0.095 * S, L.colZ + 0.045 * S);
    canopyGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_shrine_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#242830';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2C15A';
      ctx2d.font = 'bold 54px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('INARI', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.30, transparent: false });
    mountSurfaceDecal('canopy_plaque_face', plaqueMesh, matPlaqueDecal, [0.145 * S, 0.185 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: canopyGroup
    });

    // Flared East Asian shrine canopy roof + timber ridge beam + brass finials
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.056 * S, L.roofSag, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('canopy_flared_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.canopyEaveY + 0.01 * S, L.colZ + 0.08 * S);
    canopyGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeLocalY = evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
    const ridgeWorldY = L.canopyEaveY + 0.01 * S + ridgeLocalY + 0.032 * S;
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.92, 0.072 * S, 0.088 * S, 0.014 * S, 1, 2.5));
    const ridgeMesh = markNamedPart(makeMesh('canopy_ridge_beam', ridgeGeo, matWood));
    ridgeMesh.position.set(0, ridgeWorldY, L.colZ + 0.08 * S);
    canopyGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.105 * S, 0.014 * S, 1, 2.4));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const finial = makeMesh(`canopy_ridge_finial_${side}`, finialGeo, matBrass);
      finial.position.set(sgn * (L.roofW * 0.45), ridgeWorldY + 0.025 * S, L.colZ + 0.08 * S);
      finial.rotation.z = sgn * -0.14;
      canopyGroup.add(finial);
    }
    finialGeo.dispose();
    topAnchorY = ridgeWorldY + 0.065 * S;

    // Braided Shimenawa rope hanging across the front under the eave
    const ropeZ = L.colZ + 0.14 * S;
    const ropeY = nukiY - 0.02 * S;
    const ropePts = [
      [-L.colX, ropeY + 0.04 * S, L.colZ + 0.05 * S],
      [-L.colX * 0.48, ropeY - 0.035 * S, ropeZ],
      [0, ropeY - 0.062 * S, ropeZ + 0.025 * S],
      [L.colX * 0.48, ropeY - 0.035 * S, ropeZ],
      [L.colX, ropeY + 0.04 * S, L.colZ + 0.05 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, [0.020 * S, 0.038 * S, 0.048 * S, 0.038 * S, 0.020 * S], 18, 10, { capEnds: true });
    const ropeMesh = markNamedPart(makeMesh('canopy_shimenawa_rope', ropeGeo, matRope));
    canopyGroup.add(ropeMesh);
    ropeGeo.dispose();

    // Hanging paper Shide lightning zigzags
    const shidePts = [
      [-0.018 * S, 0], [0.018 * S, 0], [0.028 * S, -0.048 * S], [0.004 * S, -0.048 * S],
      [0.022 * S, -0.095 * S], [-0.016 * S, -0.132 * S], [-0.028 * S, -0.085 * S], [-0.004 * S, -0.085 * S]
    ];
    const shideGeo = makeBeveledExtrude(shidePts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    for (const [si, sx, sy] of [[1, -0.28 * S, ropeY - 0.028 * S], [2, 0.28 * S, ropeY - 0.028 * S]]) {
      const shide = makeMesh(`canopy_shide_${si}`, shideGeo, matPaper);
      shide.position.set(sx, sy, ropeZ + 0.018 * S);
      shide.rotation.y = (rand() - 0.5) * 0.25;
      canopyGroup.add(shide);
    }
    shideGeo.dispose();

    // Central brass Suzu shrine bell hanging from the shimenawa center
    const rBell = 0.064 * S;
    const bellPairs = [
      [0, -rBell],
      [rBell * 0.55, -rBell * 0.86],
      [rBell * 0.96, -rBell * 0.16],
      [rBell * 1.08, 0],
      [rBell * 0.96, rBell * 0.16],
      [rBell * 0.62, rBell * 0.84],
      [0, rBell]
    ];
    const bellGeo = makeLatheProfile(bellPairs, 16);
    const bellMesh = markNamedPart(makeMesh('canopy_suzu_bell', bellGeo, matBrass));
    bellMesh.position.set(0, ropeY - 0.125 * S, ropeZ + 0.025 * S);
    canopyGroup.add(bellMesh);
    bellGeo.dispose();

    const bellCordGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.085 * S, 8);
    const bellCord = makeMesh('canopy_bell_cord', bellCordGeo, matCloth);
    bellCord.position.set(0, ropeY - 0.075 * S, ropeZ + 0.025 * S);
    canopyGroup.add(bellCord);
    bellCordGeo.dispose();
  }

  // ---- 5. Optional Flanking Stone Toro Lanterns & Asymmetric Ofuda Stake ----
  if (hasSideLanterns) {
    const lBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern, 0], [L.rLantern * 0.92, 0.07 * S], [L.rLantern * 0.65, 0.11 * S], [0, 0.11 * S]
    ], 6);
    const lShaftGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.044 * S, 0.24 * S], [0.074 * S, 0.28 * S], [0, 0.28 * S]
    ], 8);
    const lPlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.048 * S, 0.22 * S, 0.010 * S, 1, 2.4));
    const lMullionGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.135 * S, 6);
    const lCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const lRoofGeo = makeLatheProfile([
      [0, 0], [0.165 * S, 0], [0.145 * S, 0.032 * S], [0.072 * S, 0.095 * S], [0.032 * S, 0.118 * S],
      [0.042 * S, 0.145 * S], [0.014 * S, 0.182 * S], [0, 0.190 * S]
    ], 6);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const lGrp = makeGroup(`stone_lantern_${side}_group`);
      lGrp.position.set(sgn * L.lanternX, 0, L.lanternZ);
      lGrp.rotation.y = sgn * -0.22 + (rand() - 0.5) * 0.08;
      animGroup.add(lGrp);

      const lBase = makeMesh(`lantern_${side}_base`, lBaseGeo, matStoneDark);
      lGrp.add(lBase);

      const lShaft = makeMesh(`lantern_${side}_shaft`, lShaftGeo, matStone);
      lShaft.position.y = 0.095 * S;
      lGrp.add(lShaft);

      const lPlat = makeMesh(`lantern_${side}_platform`, lPlatGeo, matStoneDark);
      lPlat.position.y = 0.385 * S;
      lGrp.add(lPlat);

      const fireY = 0.468 * S;
      for (const mx of [-0.068 * S, 0.068 * S]) {
        for (const mz of [-0.068 * S, 0.068 * S]) {
          const mul = makeMesh(`lantern_${side}_mullion_${mx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, lMullionGeo, matStone);
          mul.position.set(mx, fireY, mz);
          lGrp.add(mul);
        }
      }

      const lCore = markNamedPart(makeMesh(`lantern_${side}_spirit_core`, lCoreGeo, matGlow, false));
      lCore.position.y = fireY;
      lGrp.add(lCore);

      const lRoof = markNamedPart(makeMesh(`lantern_${side}_roof`, lRoofGeo, matStoneDark));
      lRoof.position.y = 0.525 * S;
      lGrp.add(lRoof);
    }
    lBaseGeo.dispose(); lShaftGeo.dispose(); lPlatGeo.dispose();
    lMullionGeo.dispose(); lCoreGeo.dispose(); lRoofGeo.dispose();

    // Asymmetric wooden Ofuda talisman stake near right-front step corner
    const stakeGrp = makeGroup('ofuda_talisman_stake_group');
    stakeGrp.position.set(-0.56 * S, 0, 0.46 * S);
    stakeGrp.rotation.set(0.05, 0.32, 0.06);
    animGroup.add(stakeGrp);

    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.34 * S, 0.026 * S, 0.006 * S, 1, 2.5));
    const stakeMesh = markNamedPart(makeMesh('ofuda_wood_stake', stakeGeo, matWood));
    stakeMesh.position.y = 0.165 * S;
    stakeGrp.add(stakeMesh);
    stakeGeo.dispose();

    const matOfudaDecal = makeCanvasDecal('mat_ofuda_talisman_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F0E2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.24, 14, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#232830';
      for (let i = 0; i < 4; i++) {
        ctx2d.fillRect(w * 0.30, h * (0.40 + i * 0.13), w * 0.40, 8);
      }
    }, { width: 128, height: 256, roughness: 0.78, metalness: 0.0, transparent: false });
    mountSurfaceDecal('ofuda_talisman_strip', stakeMesh, matOfudaDecal, [0.042 * S, 0.18 * S], {
      face: '+z',
      offsetUV: [0, 0.03 * S],
      surfaceOffset: 0.0045 * S,
      parent: stakeGrp
    });
  }

  // ---- 6. Sockets & Colliders ----
  addSocket('slot_1', animGroup, [0, L.plinthTopY + 0.036 * S, L.orbZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, topAnchorY, hasToriiCanopy ? L.colZ + 0.08 * S : L.foxHeadZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_shrine_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(foxGroup, {
    name: 'col_shrine_fox',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyGroup) {
    addAutoCollider(canopyGroup, {
      name: 'col_shrine_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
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