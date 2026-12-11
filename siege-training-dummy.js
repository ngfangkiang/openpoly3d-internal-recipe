// Asset: siege_training_dummy | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Iron-bound timber X-base with ground stakes & lantern -> spring-hinged recoil post (lever_pivot) -> burlap/straw torso with bullseye target -> spinning quintain crossbar (quintain_arm_pivot) with buckler & counterweight flail (flail_pivot).

export const meta = {
  id: 'siege_training_dummy',
  name: 'Siege Training Dummy',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_target', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['siege', 'training', 'dummy', 'quintain', 'medieval', 'dungeon', 'combat', 'target', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of dummy head or kettle helm for mounting hats, helmets, or status sigils',
    slot_1: 'Front chest bullseye target center for impact VFX or mounted bucklers',
    slot_2: 'Timber base plinth rest for small courtyard props or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'castle_oak',
      options: ['castle_oak', 'iron_vanguard', 'royal_tourney']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.25,
      step: 0.05
    },
    hasArmorAndFlail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    impactRecoil: {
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
      label: 'Castle Oak Quintain',
      values: { colorway: 'castle_oak', accentColor: '', dummyHeight: 1.85, hasArmorAndFlail: true, impactRecoil: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Recruit Straw Dummy',
      values: { colorway: 'castle_oak', accentColor: '', dummyHeight: 1.45, hasArmorAndFlail: false, impactRecoil: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Iron Vanguard Siege Dummy',
      values: { colorway: 'iron_vanguard', accentColor: '', dummyHeight: 2.25, hasArmorAndFlail: true, impactRecoil: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Recoil',
      values: { colorway: 'iron_vanguard', accentColor: '#FF9E2C', dummyHeight: 1.90, hasArmorAndFlail: true, impactRecoil: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Royal Tourney Practice',
      values: { colorway: 'royal_tourney', accentColor: '#00E5FF', dummyHeight: 1.70, hasArmorAndFlail: false, impactRecoil: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'archery_bullseye_target',
    'medieval_weapon_rack',
    'courtyard_iron_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['castle_oak', 'iron_vanguard', 'royal_tourney'], 'castle_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.45, 2.25, 1.85);
  const hasArmorAndFlail = options.hasArmorAndFlail !== undefined ? Boolean(options.hasArmorAndFlail) : true;
  const impactRecoil = clamp(options.impactRecoil, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasArmorAndFlail, impactRecoil, nightMode, scale: scaleVal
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
    castle_oak:    { wood: '#8D5B34', woodDark: '#5E3B20', burlap: '#CBB28A', straw: '#DFBD6B', leather: '#5A3A22', iron: '#3E4550', brass: '#D4A24C', paint: '#C93B4B', glow: '#FF9E2C' },
    iron_vanguard: { wood: '#5E4535', woodDark: '#3E2E24', burlap: '#A89B87', straw: '#C8A85B', leather: '#3B2B22', iron: '#2F3640', brass: '#B8934A', paint: '#3B8C5A', glow: '#FF6B2B' },
    royal_tourney: { wood: '#9C6B3F', woodDark: '#6A4424', burlap: '#D8C7A6', straw: '#E5C675', leather: '#5E3824', iron: '#4B5563', brass: '#E2B34B', paint: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.castle_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = dummyHeight * S;
  const hScale = dummyHeight / 1.85;
  const baseSpan = 1.04 * S;
  const beamW = 0.13 * S;
  const beamH = 0.085 * S;
  const plinthH = 0.15 * S;
  const rPost = 0.068 * S;
  const hingeY = 0.56 * hScale * S;
  const torsoBotLocalY = 0.16 * hScale * S;
  const torsoH = 0.62 * hScale * S;
  const rTorso = 0.23 * S;
  const shoulderLocalY = torsoBotLocalY + torsoH * 0.80;
  const armSpan = (hasArmorAndFlail ? 1.18 : 0.96) * S;
  const headCenterLocalY = torsoBotLocalY + torsoH + 0.19 * S;
  const rHead = 0.155 * S;
  const rTarget = 0.195 * S;
  const rFlail = 0.105 * S;
  const L = strictLayout({
    S, totalH, hScale, baseSpan, beamW, beamH, plinthH, rPost,
    hingeY, torsoBotLocalY, torsoH, rTorso, shoulderLocalY,
    armSpan, headCenterLocalY, rHead, rTarget, rFlail
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matWood = makeMat('mat_dummy_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
  const matWoodDark = makeMat('mat_dummy_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
  const matBurlap = makeMat('mat_dummy_burlap', 'cloth_accent', { color: pal.burlap, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth_fold' });
  const matStraw = makeMat('mat_dummy_straw', 'organic_skin', { color: pal.straw, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'woven_basket' });
  const matLeather = makeMat('mat_dummy_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microTexture: true, microKind: 'leather' });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matPaint = makeMat('mat_dummy_paint', 'primary_surface', { color: pal.paint, roughness: 0.44, metalness: 0.05 });
  const matGlass = makeMat('mat_dummy_glass', 'glass_clear', { color: '#DCEEF8', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false });
  const matGlow = makeMat('mat_dummy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.castle_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_wood_dark) matByName.mat_dummy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dummy_burlap) matByName.mat_dummy_burlap.color.set(p.burlap);
    if (matByName.mat_dummy_straw) matByName.mat_dummy_straw.color.set(p.straw);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_paint) matByName.mat_dummy_paint.color.set(p.paint);
    if (matByName.mat_dummy_glow) {
      matByName.mat_dummy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_dummy_glow, gHex, 1.45);
    }
  });

  const beamXGeo = makeRoundedBox(L.baseSpan, L.beamH, L.beamW, 0.014 * S, 2, smoothVal, 0.96);
  const beamX = markNamedPart(makeMesh('base_beam_x', beamXGeo, matWoodDark));
  beamX.position.set(0, L.beamH * 0.5, 0);
  animGroup.add(beamX);
  beamXGeo.dispose();

  const beamZGeo = makeRoundedBox(L.beamW, L.beamH - 0.010 * S, L.baseSpan, 0.014 * S, 2, smoothVal, 0.96);
  const beamZ = markNamedPart(makeMesh('base_beam_z', beamZGeo, matWood));
  beamZ.position.set(0, (L.beamH - 0.010 * S) * 0.5, 0);
  animGroup.add(beamZ);
  beamZGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.23 * S, 0.03 * S], [0.19 * S, L.plinthH - 0.02 * S], [0.15 * S, L.plinthH], [0, L.plinthH]
  ], 10);
  const plinthMesh = markNamedPart(makeMesh('base_center_plinth', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBandGeo = makeLatheProfile([
    [0, 0.055 * S], [0.214 * S, 0.055 * S], [0.218 * S, 0.095 * S], [0.205 * S, 0.105 * S], [0, 0.105 * S]
  ], 10);
  const plinthBand = makeMesh('base_plinth_iron_band', plinthBandGeo, matIron);
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  const stakeGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.030 * S, 0.14 * S], [0.036 * S, 0.16 * S], [0.024 * S, 0.185 * S], [0, 0.185 * S]
  ], 8);
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const armDirs = [
    ['l', 1, 0], ['r', -1, 0], ['f', 0, 1], ['b', 0, -1]
  ];
  for (const [tag, dx, dz] of armDirs) {
    const endX = dx * (L.baseSpan * 0.43);
    const endZ = dz * (L.baseSpan * 0.43);
    const stake = makeMesh(`base_stake_${tag}`, stakeGeo, matIron);
    stake.position.set(endX, 0.008 * S, endZ);
    stake.rotation.set((rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
    animGroup.add(stake);

    makeStrutBetween(
      `base_brace_${tag}`,
      [dx * (L.baseSpan * 0.34), L.beamH * 0.65, dz * (L.baseSpan * 0.34)],
      [dx * (L.rPost * 0.72), L.hingeY - 0.11 * S, dz * (L.rPost * 0.72)],
      [0.032 * S, 0.026 * S],
      matWoodDark,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(dx * 0.214 * S, 0.08 * S, dz * 0.214 * S);
    animGroup.add(rivet);
  }
  stakeGeo.dispose();

  const lowerPostGeo = makeLatheProfile([
    [0, L.plinthH - 0.02 * S], [L.rPost * 1.15, L.plinthH - 0.02 * S],
    [L.rPost * 1.02, L.hingeY - 0.04 * S], [L.rPost * 1.08, L.hingeY], [0, L.hingeY]
  ], 10);
  const lowerPost = markNamedPart(makeMesh('lower_anchor_post', lowerPostGeo, matWood));
  animGroup.add(lowerPost);
  lowerPostGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.6, 0.10 * S, L.rPost * 2.5, 0.014 * S, 2, 2.8));
  const hingeCollar = markNamedPart(makeMesh('recoil_hinge_housing', collarGeo, matIron));
  hingeCollar.position.set(0, L.hingeY - 0.02 * S, 0);
  animGroup.add(hingeCollar);
  collarGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, L.rPost * 3.1, 10);
  pinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('recoil_hinge_pin', pinGeo, matBrass);
  hingePin.position.set(0, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const lanternX = -L.baseSpan * 0.31;
  const lanternZ = -L.baseSpan * 0.14;
  makeStrutBetween(
    'lantern_post_arm',
    [lanternX, L.beamH * 0.7, 0],
    [lanternX, 0.42 * S, lanternZ],
    [0.016 * S, 0.013 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.056 * S, 0.045 * S], [0.022 * S, 0.075 * S], [0, 0.08 * S]
  ], 8);
  const lanternCap = makeMesh('base_lantern_cap', lanternCapGeo, matIron);
  lanternCap.position.set(lanternX, 0.37 * S, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.046 * S, 0.042 * S, 0.095 * S, 8);
  const lanternGlass = makeMesh('base_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, 0.325 * S, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lanternCore = makeMesh('base_lantern_core', lanternCoreGeo, matGlow, false);
  lanternCore.position.set(lanternX, 0.325 * S, lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.058 * S, 0.024 * S], [0, 0.024 * S]
  ], 8);
  const lanternBase = makeMesh('base_lantern_dish', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, 0.258 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'recoil_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 18] },
    defaultOpenRatio: impactRecoil
  }));
  const dummyRecoilOffset = makeOffsetGroup(leverPivot, 'dummy_recoil_offset', {
    rot: [-impactRecoil * 0.42, 0, 0]
  });

  const spineTopY = L.headCenterLocalY + L.rHead * 0.45;
  const upperPostGeo = makeLatheProfile([
    [0, -0.025 * S], [L.rPost * 0.92, -0.025 * S], [L.rPost * 0.84, L.torsoBotLocalY + 0.05 * S],
    [L.rPost * 0.70, spineTopY], [0, spineTopY]
  ], 10);
  const upperPost = markNamedPart(makeMesh('dummy_spine_post', upperPostGeo, matWood));
  dummyRecoilOffset.add(upperPost);
  upperPostGeo.dispose();

  const torsoGeo = makeLatheProfile([
    [0, L.torsoBotLocalY],
    [L.rTorso * 0.72, L.torsoBotLocalY],
    [L.rTorso * 0.88, L.torsoBotLocalY + L.torsoH * 0.18],
    [L.rTorso * 1.04, L.torsoBotLocalY + L.torsoH * 0.55],
    [L.rTorso * 0.96, L.torsoBotLocalY + L.torsoH * 0.88],
    [L.rTorso * 0.58, L.torsoBotLocalY + L.torsoH],
    [0, L.torsoBotLocalY + L.torsoH]
  ], 16, [1.06, 1.0, 0.90]);
  const torsoMesh = markNamedPart(makeMesh('dummy_burlap_torso', torsoGeo, matBurlap));
  dummyRecoilOffset.add(torsoMesh);
  torsoGeo.dispose();

  const strawSkirtGeo = makeLatheProfile([
    [0, L.torsoBotLocalY - 0.095 * S],
    [L.rTorso * 0.84, L.torsoBotLocalY - 0.095 * S],
    [L.rTorso * 0.78, L.torsoBotLocalY - 0.03 * S],
    [L.rTorso * 0.68, L.torsoBotLocalY + 0.02 * S],
    [0, L.torsoBotLocalY + 0.02 * S]
  ], 12);
  const strawSkirt = makeMesh('dummy_straw_skirt', strawSkirtGeo, matStraw);
  dummyRecoilOffset.add(strawSkirt);
  strawSkirtGeo.dispose();

  const tuftGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 0.75, scaleY: 1.55, scaleZ: 0.65, seed: 11 });
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.25;
    const tuft = makeMesh(`dummy_straw_tuft_${i + 1}`, tuftGeo, matStraw);
    tuft.position.set(Math.sin(ang) * L.rTorso * 0.72, L.torsoBotLocalY - 0.045 * S, Math.cos(ang) * L.rTorso * 0.64);
    tuft.rotation.set(Math.cos(ang) * 0.28 + (rand() - 0.5) * 0.1, ang, -Math.sin(ang) * 0.28);
    dummyRecoilOffset.add(tuft);
  }
  tuftGeo.dispose();

  for (const [bIdx, bFrac] of [[1, 0.18], [2, 0.52]]) {
    const by = L.torsoBotLocalY + L.torsoH * bFrac;
    const rx = L.rTorso * (bIdx === 1 ? 0.96 : 1.12);
    const rz = L.rTorso * (bIdx === 1 ? 0.82 : 0.96);
    const beltPts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      beltPts.push([Math.sin(a) * rx, by, Math.cos(a) * rz]);
    }
    const beltGeo = makeTaperedTube(beltPts, 0.024 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.8 });
    const beltMesh = makeMesh(`dummy_leather_belt_${bIdx}`, beltGeo, matLeather);
    dummyRecoilOffset.add(beltMesh);
    beltGeo.dispose();
  }

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 3.0));
  const frontBuckle = makeMesh('dummy_waist_buckle_front', buckleGeo, matBrass);
  frontBuckle.position.set(0, L.torsoBotLocalY + L.torsoH * 0.18, L.rTorso * 0.84);
  dummyRecoilOffset.add(frontBuckle);

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.torsoH * 0.56, 0.032 * S, 0.010 * S, 2, 2.8));
  const backPlate = markNamedPart(makeMesh('dummy_back_spine_plate', backPlateGeo, matIron));
  backPlate.position.set(0, L.torsoBotLocalY + L.torsoH * 0.50, -L.rTorso * 0.90);
  dummyRecoilOffset.add(backPlate);
  backPlateGeo.dispose();
  buckleGeo.dispose();

  const targetPlateGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rTarget * 0.92, -0.026 * S], [L.rTarget, -0.010 * S],
    [L.rTarget, 0.016 * S], [L.rTarget * 0.94, 0.024 * S], [0, 0.024 * S]
  ], 18);
  targetPlateGeo.rotateX(Math.PI / 2);
  const targetPlate = markNamedPart(makeMesh('dummy_chest_target', targetPlateGeo, matWoodDark));
  targetPlate.position.set(0, L.torsoBotLocalY + L.torsoH * 0.56, L.rTorso * 0.93);
  dummyRecoilOffset.add(targetPlate);
  targetPlateGeo.dispose();

  const targetRimGeo = new THREE.TorusGeometry(L.rTarget * 0.98, 0.016 * S, 8, 20);
  const targetRim = makeMesh('dummy_target_iron_rim', targetRimGeo, matIron);
  targetRim.position.set(0, L.torsoBotLocalY + L.torsoH * 0.56, L.rTorso * 0.94);
  dummyRecoilOffset.add(targetRim);
  targetRimGeo.dispose();

  const matBullseyeDecal = makeCanvasDecal('mat_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    const rings = [
      [1.0, '#FFF4E0'],
      [0.78, '#C93B4B'],
      [0.56, '#FFF4E0'],
      [0.36, '#C93B4B'],
      [0.18, '#E6B84C']
    ];
    for (const [frac, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(45, 30, 18, 0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax * 0.55, cy - rMax * 0.35);
    ctx2d.lineTo(cx + rMax * 0.42, cy + rMax * 0.28);
    ctx2d.moveTo(cx + rMax * 0.35, cy - rMax * 0.45);
    ctx2d.lineTo(cx - rMax * 0.20, cy + rMax * 0.15);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.06 });

  mountSurfaceDecal('dummy_target_bullseye', targetPlate, matBullseyeDecal, [L.rTarget * 1.72, L.rTarget * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: dummyRecoilOffset
  });

  const targetCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const targetCore = makeMesh('dummy_target_rune_core', targetCoreGeo, matGlow, false);
  targetCore.position.set(0, L.torsoBotLocalY + L.torsoH * 0.56, L.rTorso * 0.93 + 0.032 * S);
  targetCore.scale.set(1, 1, 0.55);
  dummyRecoilOffset.add(targetCore);
  targetCoreGeo.dispose();

  const quintainArmPivot = markNamedPart(mountPivotAtLocal('quintain_arm_pivot', dummyRecoilOffset, [0, L.shoulderLocalY, 0], {
    role: 'rotary_arm',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const armSpinOffset = makeOffsetGroup(quintainArmPivot, 'quintain_arm_offset', {
    rot: [0, impactRecoil * 0.55, 0]
  });

  const crossBarGeo = makeRoundedBox(L.armSpan, 0.088 * S, 0.088 * S, 0.015 * S, 2, smoothVal);
  const crossBar = markNamedPart(makeMesh('quintain_crossbar', crossBarGeo, matWood));
  armSpinOffset.add(crossBar);
  crossBarGeo.dispose();

  const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.104 * S, 0.104 * S, 0.012 * S, 1, 2.8));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`crossbar_cap_${side}`, armCapGeo, matIron);
    cap.position.set(sx * (L.armSpan * 0.5 - 0.012 * S), 0, 0);
    armSpinOffset.add(cap);
  }
  armCapGeo.dispose();

  if (hasArmorAndFlail) {
    const shieldPts = [
      [-0.17 * S, 0.22 * S], [0.17 * S, 0.22 * S], [0.18 * S, -0.02 * S],
      [0.10 * S, -0.20 * S], [0, -0.27 * S], [-0.10 * S, -0.20 * S], [-0.18 * S, -0.02 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.044 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }));
    const shieldMesh = markNamedPart(makeMesh('dummy_siege_buckler', shieldGeo, matPaint));
    shieldMesh.position.set(L.armSpan * 0.48, -0.03 * S, 0.068 * S);
    armSpinOffset.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
    bossGeo.scale(1, 1, 0.55);
    const shieldBoss = makeMesh('dummy_buckler_boss', bossGeo, matBrass);
    shieldBoss.position.set(L.armSpan * 0.48, -0.01 * S, 0.095 * S);
    armSpinOffset.add(shieldBoss);
    bossGeo.dispose();

    const pauldronGeo = makeCurvedPatch(0.24 * S, 0.20 * S, 0.026 * S, 0.42, 0.25, { segX: 10, segY: 8, oval: 0.65 });
    const pauldron = markNamedPart(makeMesh('dummy_shoulder_pauldron_l', pauldronGeo, matIron));
    pauldron.position.set(L.rTorso * 0.96, 0.05 * S, 0);
    pauldron.rotation.set(0, Math.PI / 2, -0.35);
    armSpinOffset.add(pauldron);
    pauldronGeo.dispose();

    const flailPivot = markNamedPart(mountPivotAtLocal('flail_pivot', armSpinOffset, [-L.armSpan * 0.46, -0.042 * S, 0], {
      role: 'pendulum_weight',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const flailSwingOffset = makeOffsetGroup(flailPivot, 'flail_swing_offset', {
      rot: [impactRecoil * 0.35, 0, -impactRecoil * 0.40]
    });

    const chainLen = 0.26 * S;
    makeStrutBetween('flail_chain_bar', [0, 0.012 * S, 0], [0, -chainLen, 0], [0.015 * S, 0.015 * S], matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: flailSwingOffset
    });
    const linkGeo = new THREE.TorusGeometry(0.028 * S, 0.009 * S, 6, 12);
    for (let li = 0; li < 3; li++) {
      const link = makeMesh(`flail_chain_link_${li + 1}`, linkGeo, matIron);
      link.position.set(0, -(0.045 + li * 0.075) * S, 0);
      link.rotation.y = (li % 2) * (Math.PI / 2);
      flailSwingOffset.add(link);
    }
    linkGeo.dispose();

    const bagGeo = makeSmoothBlob(L.rFlail, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.6, scaleX: 1.0, scaleY: 1.28, scaleZ: 1.0, seed: 23 });
    const bagMesh = markNamedPart(makeMesh('dummy_counterweight_bag', bagGeo, matLeather));
    bagMesh.position.set(0, -chainLen - L.rFlail * 1.05, 0);
    flailSwingOffset.add(bagMesh);
    bagGeo.dispose();

    const bagCollar = makeMesh('flail_bag_collar', new THREE.TorusGeometry(0.044 * S, 0.014 * S, 8, 12), matBrass);
    bagCollar.rotation.x = Math.PI / 2;
    bagCollar.position.set(0, -chainLen - 0.02 * S, 0);
    flailSwingOffset.add(bagCollar);
  } else {
    const padGeo = makeLatheProfile([
      [0, -0.10 * S], [0.082 * S, -0.10 * S], [0.095 * S, 0], [0.082 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    padGeo.rotateZ(Math.PI / 2);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const pad = makeMesh(`practice_straw_pad_${side}`, padGeo, matStraw);
      pad.position.set(sx * (L.armSpan * 0.44), 0, 0);
      armSpinOffset.add(pad);
    }
    padGeo.dispose();
  }

  const headGeo = makeSmoothBlob(L.rHead, { wSeg: 14, hSeg: 12, amp: 0.05, freq: 2.4, scaleX: 0.96, scaleY: 1.10, scaleZ: 0.96, seed: 5 });
  const headMesh = markNamedPart(makeMesh('dummy_burlap_head', headGeo, matBurlap));
  headMesh.position.set(0, L.headCenterLocalY, 0);
  dummyRecoilOffset.add(headMesh);
  headGeo.dispose();

  const neckRope = makeMesh('dummy_neck_rope', new THREE.TorusGeometry(L.rPost * 1.18, 0.022 * S, 8, 16), matLeather);
  neckRope.rotation.x = Math.PI / 2;
  neckRope.position.set(0, L.headCenterLocalY - L.rHead * 0.92, 0);
  dummyRecoilOffset.add(neckRope);

  const stitchGeo = makeRoundedBox(0.046 * S, 0.013 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [eTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [sIdx, rz] of [[1, 0.78], [2, -0.78]]) {
      const st = makeMesh(`dummy_eye_stitch_${eTag}_${sIdx}`, stitchGeo, matLeather);
      st.position.set(sx * 0.052 * S, L.headCenterLocalY + 0.018 * S, L.rHead * 0.91);
      st.rotation.set(0, sx * 0.24, rz);
      dummyRecoilOffset.add(st);
    }
  }
  stitchGeo.dispose();

  if (hasArmorAndFlail) {
    const helmGeo = makeLatheProfile([
      [0, 0.01 * S], [L.rHead * 1.48, 0.01 * S], [L.rHead * 1.52, 0.036 * S],
      [L.rHead * 1.14, 0.068 * S], [L.rHead * 1.08, 0.165 * S],
      [L.rHead * 0.72, 0.225 * S], [0.028 * S, 0.245 * S], [0, 0.245 * S]
    ], 16);
    const helmMesh = markNamedPart(makeMesh('dummy_kettle_helm', helmGeo, matIron));
    helmMesh.position.set(0, L.headCenterLocalY + 0.018 * S, 0);
    helmMesh.rotation.set(-0.08, 0, 0.07);
    dummyRecoilOffset.add(helmMesh);
    helmGeo.dispose();

    const plumeGeo = makeTaperedTube([
      [0, 0, 0], [0, 0.09 * S, -0.02 * S], [0, 0.14 * S, -0.11 * S], [0, 0.08 * S, -0.21 * S]
    ], [0.020 * S, 0.042 * S, 0.036 * S, 0.012 * S], 12, 8, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0] });
    const plume = makeMesh('dummy_helm_plume', plumeGeo, matPaint);
    plume.position.set(0, L.headCenterLocalY + 0.245 * S, -0.01 * S);
    dummyRecoilOffset.add(plume);
    plumeGeo.dispose();
  }

  for (const [rIdx, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]]) {
    const rv = makeMesh(`target_rim_rivet_${rIdx}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(ang) * L.rTarget * 0.98, L.torsoBotLocalY + L.torsoH * 0.56 + Math.cos(ang) * L.rTarget * 0.98, L.rTorso * 0.955);
    dummyRecoilOffset.add(rv);
  }
  rivetGeo.dispose();

  addSocket('top_stack', dummyRecoilOffset, [0, L.headCenterLocalY + (hasArmorAndFlail ? 0.26 : 0.18) * S, 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small', 'pickup']
  });
  addSocket('slot_1', dummyRecoilOffset, [0, L.torsoBotLocalY + L.torsoH * 0.56, L.rTorso * 0.98], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'shield']
  });
  addSocket('slot_2', animGroup, [L.baseSpan * 0.26, L.beamH, L.beamW * 0.2], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([beamX, beamZ, plinthMesh, lowerPost], {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([torsoMesh, crossBar, headMesh], {
    name: 'col_dummy_torso',
    type: 'box',
    parentNode: dummyRecoilOffset,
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