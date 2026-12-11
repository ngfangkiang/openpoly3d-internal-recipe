// Asset: arena_armor_display | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted gladiator arena armor stand on stepped octagonal stone plinth with crested helm, cuirass, layered pauldrons, half-cape, optional weapon/shield rack, and twin ember braziers.

export const meta = {
  id: 'arena_armor_display',
  name: 'Arena Armor Display',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equipment_display', 'arena_landmark_prop', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'armor', 'display', 'dungeon', 'medieval', 'stand', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    helmet_slot: 'Top finial mount of the armor stand for swapping helmets or crowns',
    weapon_slot: 'Right-side forged iron rack for displaying melee weapons',
    shield_slot: 'Left-side angled easel bracket for mounting bucklers or shields',
    top_stack: 'Front stone plinth step for trophies, oil lamps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_champion',
      options: ['crimson_champion', 'gilded_praetorian', 'obsidian_gladiator']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.05
    },
    hasWeaponRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrazierSconces: {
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
      label: 'Crimson Champion Display',
      values: { colorway: 'crimson_champion', accentColor: '', standHeight: 1.0, hasWeaponRack: true, hasBrazierSconces: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Stand',
      values: { colorway: 'obsidian_gladiator', accentColor: '', standHeight: 0.85, hasWeaponRack: false, hasBrazierSconces: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Praetorian Trophy',
      values: { colorway: 'gilded_praetorian', accentColor: '', standHeight: 1.15, hasWeaponRack: true, hasBrazierSconces: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Braziers',
      values: { colorway: 'obsidian_gladiator', accentColor: '#FF9E2C', standHeight: 1.05, hasWeaponRack: true, hasBrazierSconces: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Armory Rack Only',
      values: { colorway: 'gilded_praetorian', accentColor: '#00E5FF', standHeight: 1.0, hasWeaponRack: true, hasBrazierSconces: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_iron_brazier',
    'arena_champion_banner',
    'stone_training_dummy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
    makeSubdividedSheet, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    createHumanoidTorsoSpec, makeConformedGarmentShell,
    makeHelmetShell, makeHelmetVisor,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_champion', 'gilded_praetorian', 'obsidian_gladiator'], 'crimson_champion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 1.18, 1.0);
  const hasWeaponRack = options.hasWeaponRack !== undefined ? Boolean(options.hasWeaponRack) : true;
  const hasBrazierSconces = options.hasBrazierSconces !== undefined ? Boolean(options.hasBrazierSconces) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasWeaponRack, hasBrazierSconces, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_champion:   { steel: '#A8B5C4', brass: '#D4A24C', iron: '#3A414A', stone: '#7C828C', wood: '#7E522E', leather: '#5A3A22', cloth: '#B8323F', ember: '#FF9E2C' },
    gilded_praetorian:  { steel: '#CFD8E3', brass: '#E6B84C', iron: '#434B56', stone: '#98948B', wood: '#8B5E38', leather: '#6A4124', cloth: '#2B5EA8', ember: '#FFD166' },
    obsidian_gladiator: { steel: '#525B68', brass: '#C48B3F', iron: '#2A3038', stone: '#5F6670', wood: '#5A3B26', leather: '#3F2B1D', cloth: '#9E2A3B', ember: '#FF5E3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_champion;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const H = standHeight;
  const plinthBotH = 0.13 * S;
  const plinthTopH = 0.085 * S;
  const plinthY = plinthBotH + plinthTopH;
  const rPlinthBot = 0.56 * S;
  const rPlinthTop = 0.44 * S;
  const torsoBaseY = plinthY + 0.56 * S * H;
  const torsoH = 0.56 * S * H;
  const shoulderY = torsoBaseY + torsoH * 0.84;
  const shoulderHalfW = 0.29 * S;
  const headH = 0.30 * S;
  const helmCenterY = torsoBaseY + torsoH + headH * 0.52;
  const rPost = 0.044 * S;
  const rShield = 0.28 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, H, plinthBotH, plinthTopH, plinthY, rPlinthBot, rPlinthTop,
    torsoBaseY, torsoH, shoulderY, shoulderHalfW, headH, helmCenterY,
    rPost, rShield, smooth,
    hasWeaponRack: hasWeaponRack ? 1 : 0,
    hasBrazierSconces: hasBrazierSconces ? 1 : 0
  });

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matLeather = makeMat('mat_armor_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matSteel = makeMat('mat_armor_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_armor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.12, metalness: 0.14,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_champion;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_armor_brass) matByName.mat_armor_brass.color.set(p.brass);
    if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.22);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  const makeOctagonPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Arena Stone Plinth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot), L.plinthBotH, 0.016 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const plinthBot = markNamedPart(makeMesh('plinth_base_tier', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthTopH, 0.012 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const plinthTop = markNamedPart(makeMesh('plinth_upper_tier', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.055 * S, 0.12 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang) * (L.rPlinthBot * 0.84);
    const cz = Math.sin(ang) * (L.rPlinthBot * 0.84);
    const brk = makeMesh(`plinth_clamp_${i + 1}`, clampGeo, matIron);
    brk.position.set(cx, L.plinthBotH * 0.58, cz);
    brk.rotation.y = -ang + Math.PI / 2;
    animGroup.add(brk);

    const rv = makeMesh(`plinth_clamp_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * (L.rPlinthBot * 0.87), L.plinthBotH * 0.86, Math.sin(ang) * (L.rPlinthBot * 0.87));
    animGroup.add(rv);
  }
  clampGeo.dispose();

  // Front Brass Arena Nameplate + Surface Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.092 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const plaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
  plaque.position.set(0, L.plinthBotH * 0.54, L.rPlinthBot * 0.93);
  animGroup.add(plaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA CHAMPION', w * 0.5, h * 0.5, w - 34);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('plinth_plaque_text', plaque, matPlaqueDecal, [0.27 * S, 0.068 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear iron tether ring on plinth for back_34 richness
  const rearRingMount = makeMesh('plinth_rear_ring_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.08 * S, 0.026 * S, 0.008 * S, 1, 2.6)), matIron);
  rearRingMount.position.set(0, L.plinthBotH * 0.54, -L.rPlinthBot * 0.93);
  animGroup.add(rearRingMount);
  const rearRing = makeMesh('plinth_rear_ring', new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14), matBrass);
  rearRing.position.set(0, L.plinthBotH * 0.48, -L.rPlinthBot * 0.96);
  animGroup.add(rearRing);

  // 2. Central Turned Timber Post, Iron Collar & Crossbar Frame
  const postTopY = L.helmCenterY + L.headH * 0.14;
  const postGeo = makeLatheProfile([
    [0, L.plinthY - 0.02 * S],
    [L.rPost * 2.1, L.plinthY - 0.02 * S],
    [L.rPost * 1.9, L.plinthY + 0.05 * S],
    [L.rPost * 1.35, L.plinthY + 0.10 * S],
    [L.rPost * 1.05, L.plinthY + 0.22 * S],
    [L.rPost * 0.96, L.torsoBaseY],
    [L.rPost * 1.02, L.shoulderY],
    [L.rPost * 0.86, L.shoulderY + 0.08 * S],
    [L.rPost * 1.25, postTopY - 0.03 * S],
    [0, postTopY]
  ], 14);
  const postMesh = markNamedPart(makeMesh('stand_center_post', postGeo, matWood));
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rPost * 1.35, -0.024 * S], [L.rPost * 1.45, 0], [L.rPost * 1.35, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const [ci, cy] of [[1, L.plinthY + 0.11 * S], [2, L.torsoBaseY - 0.08 * S], [3, L.shoulderY + 0.05 * S]]) {
    const col = makeMesh(`stand_iron_collar_${ci}`, collarGeo, matIron);
    col.position.set(0, cy, 0);
    animGroup.add(col);
  }
  collarGeo.dispose();

  // Structural forged iron tripod buttresses from plinth to post
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const pA = [Math.cos(ang) * (L.rPlinthTop * 0.62), L.plinthY - 0.01 * S, Math.sin(ang) * (L.rPlinthTop * 0.62)];
    const pB = [Math.cos(ang) * (L.rPost * 0.8), L.plinthY + 0.34 * S * H, Math.sin(ang) * (L.rPost * 0.8)];
    makeStrutBetween(`stand_buttress_${i + 1}`, pA, pB, [0.020 * S, 0.016 * S], matIron, { embed: 0.018 * S, parent: animGroup });
  }

  // Shoulder Crossbar & Iron End Caps
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderHalfW * 2.18, 0.056 * S, 0.056 * S, 0.012 * S, 2, L.smooth));
  const crossbar = markNamedPart(makeMesh('stand_shoulder_crossbar', crossbarGeo, matWood));
  crossbar.position.set(0, L.shoulderY, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matIron);
    cap.position.set(sx * (L.shoulderHalfW * 1.08), L.shoulderY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 3. Mannequin Core & Sculpted Arena Cuirass
  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    buildWidth: 1.08,
    chestRx: 0.21 * S,
    chestRz: 0.145 * S,
    waistTuck: 0.74,
    hipFlare: 0.96
  });

  const dummyGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 18 });
  const dummyMesh = makeMesh('mannequin_inner_torso', dummyGeo, matLeather);
  dummyMesh.position.set(0, L.torsoBaseY, 0);
  animGroup.add(dummyMesh);
  dummyGeo.dispose();

  const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(
    torsoSpec, L.torsoH * 0.20, L.torsoH * 0.96,
    { segY: 12, segA: 20, clearance: 0.016 * S, thickness: 0.020 * S, hemFlare: 0.012 * S, isArmorPlate: true }
  ));
  const cuirassMesh = markNamedPart(makeMesh('arena_cuirass', cuirassGeo, matSteel));
  cuirassMesh.position.set(0, L.torsoBaseY, 0);
  animGroup.add(cuirassMesh);
  cuirassGeo.dispose();

  // Pectoral & Back Brass Trim Bands
  const chestBandGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(
    torsoSpec, L.torsoH * 0.74, L.torsoH * 0.84,
    { segY: 4, segA: 20, clearance: 0.010 * S, thickness: 0.012 * S, isTrimBand: true }
  ));
  const chestBand = makeMesh('cuirass_brass_trim', chestBandGeo, matBrass);
  chestBand.position.set(0, L.torsoBaseY, 0);
  animGroup.add(chestBand);
  chestBandGeo.dispose();

  // Circular Chest Medallion Emblem
  const chestFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0, 0.008 * S);
  const medGeo = makeLatheProfile([
    [0, -0.010 * S], [0.068 * S, -0.010 * S], [0.062 * S, 0.012 * S], [0, 0.016 * S]
  ], 16);
  const chestMedallion = markNamedPart(makeMesh('cuirass_chest_medallion', medGeo, matBrass));
  chestMedallion.rotation.x = Math.PI / 2;
  chestMedallion.position.set(0, L.torsoBaseY + chestFront[1], chestFront[2]);
  animGroup.add(chestMedallion);
  medGeo.dispose();

  const matCrestDisc = makeCanvasDecal('mat_arena_crest_disc', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382214';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.72, h * 0.68);
    ctx2d.lineTo(w * 0.28, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('cuirass_crest_decal', chestMedallion, matCrestDisc, [0.102 * S, 0.102 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Back Spine Ridge Plate for back_34 detail
  const backPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, Math.PI, 0.008 * S);
  const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.torsoH * 0.54, 0.032 * S, 0.010 * S, 1, 2.8));
  const spinePlate = makeMesh('cuirass_back_spine_plate', spinePlateGeo, matBrass);
  spinePlate.position.set(0, L.torsoBaseY + backPt[1], backPt[2] - 0.006 * S);
  animGroup.add(spinePlate);
  spinePlateGeo.dispose();

  // 4. Studded Waist Belt, Buckle & Articulated Tasset Skirt Plates
  const beltGeo = makeConformedGarmentShell(
    torsoSpec, L.torsoH * 0.12, L.torsoH * 0.26,
    { segY: 4, segA: 20, clearance: 0.010 * S, thickness: 0.016 * S, overOuterGarment: true }
  );
  const beltMesh = markNamedPart(makeMesh('armor_waist_belt', beltGeo, matLeather));
  beltMesh.position.set(0, L.torsoBaseY, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const beltFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.19, 0, 0.010 * S);
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.052 * S, 0.044 * S], [0.052 * S, 0.044 * S], [0.044 * S, -0.048 * S], [0, -0.064 * S], [-0.044 * S, -0.048 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const buckle = makeMesh('armor_belt_buckle', buckleGeo, matBrass);
  buckle.position.set(0, L.torsoBaseY + beltFront[1], beltFront[2]);
  animGroup.add(buckle);
  buckleGeo.dispose();

  const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.19 * S, 0.016 * S, 1.4, 0.5, { segX: 6, segY: 6, oval: 0.15 }));
  const tassetAngles = [-0.55, 0, 0.55, -2.55, 2.55];
  for (let ti = 0; ti < tassetAngles.length; ti++) {
    const ang = tassetAngles[ti];
    const pSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.10, ang, 0.012 * S);
    const tasset = makeMesh(`armor_tasset_${ti + 1}`, tassetGeo, ti === 1 ? matBrass : matSteel);
    tasset.position.set(pSurf[0], L.torsoBaseY + pSurf[1] - 0.075 * S, pSurf[2]);
    tasset.rotation.set(0.14 * Math.cos(ang), ang, -0.14 * Math.sin(ang));
    animGroup.add(tasset);
  }
  tassetGeo.dispose();

  // 5. Layered Arena Pauldrons + Hero Asymmetry (Left Gladiator Spike Guard + Right Arena Half-Cape)
  const pauldronOuterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.18 * S, 0.018 * S, 2.2, 1.6, { segX: 8, segY: 6, oval: 0.35 }));
  const pauldronLowerGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.19 * S, 0.11 * S, 0.015 * S, 2.0, 1.2, { segX: 8, segY: 5, oval: 0.25 }));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pTop = markNamedPart(makeMesh(`armor_pauldron_${tag}_upper`, pauldronOuterGeo, matSteel));
    pTop.position.set(sx * (L.shoulderHalfW * 0.90), L.shoulderY + 0.032 * S, 0);
    pTop.rotation.set(0, sx * Math.PI * 0.5, sx * 0.42);
    animGroup.add(pTop);

    const pBot = makeMesh(`armor_pauldron_${tag}_lower`, pauldronLowerGeo, matBrass);
    pBot.position.set(sx * (L.shoulderHalfW * 1.02), L.shoulderY - 0.056 * S, 0);
    pBot.rotation.set(0, sx * Math.PI * 0.5, sx * 0.24);
    animGroup.add(pBot);
  }
  pauldronOuterGeo.dispose(); pauldronLowerGeo.dispose();

  // Left Shoulder Asymmetry: Arena Gladiator Ridge Crest & Twin Brass Spikes
  const spikeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.008 * S, 0.068 * S], [0, 0.082 * S]], 8);
  for (const [si, sz] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const spike = makeMesh(`pauldron_l_spike_${si}`, spikeGeo, matBrass);
    spike.position.set(L.shoulderHalfW * 0.96, L.shoulderY + 0.085 * S, sz);
    spike.rotation.z = -0.38;
    animGroup.add(spike);
  }
  spikeGeo.dispose();

  // Right Shoulder Asymmetry: Draped Scarlet/Royal Arena Half-Cape & Brass Clasp
  const capeGeo = makeSubdividedSheet(0.32 * S, L.torsoH * 1.18, 0.012 * S, {
    segX: 8, segY: 10, topWidthRatio: 0.62, bottomWidthRatio: 1.18,
    curveZ: -0.10 * S, slopeZ: -0.08 * S, wrapCurvX: 1.15, pleatAmp: 0.018 * S, pleatCount: 3, centered: false
  });
  const halfCape = markNamedPart(makeMesh('arena_shoulder_cape', capeGeo, matCloth));
  halfCape.position.set(-L.shoulderHalfW * 0.56, L.shoulderY + 0.045 * S, -0.095 * S);
  halfCape.rotation.y = -0.22;
  animGroup.add(halfCape);
  capeGeo.dispose();

  const claspRing = makeMesh('cape_brass_clasp', new THREE.TorusGeometry(0.030 * S, 0.009 * S, 8, 12), matBrass);
  claspRing.position.set(-L.shoulderHalfW * 0.55, L.shoulderY + 0.032 * S, 0.118 * S);
  animGroup.add(claspRing);

  // 6. Crested Gladiator Helmet (makeHelmetShell + makeHelmetVisor + Arched Plume Crest)
  const helmCfg = {
    style: 'combat_helm',
    expand: 1.08,
    crownExpand: 1.12,
    sideExpand: 1.08,
    backExpand: 1.10,
    wallThick: 0.022 * S,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 28,
    faceBotElevDeg: -34,
    chinGuard: true,
    browOverhang: 0.024 * S,
    napeFlare: 0.022 * S
  };
  const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
  const helmMesh = markNamedPart(makeMesh('arena_gladiator_helmet', helmGeo, matSteel));
  helmMesh.position.set(0, L.helmCenterY, 0);
  animGroup.add(helmMesh);
  helmGeo.dispose();

  const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
    ...helmCfg,
    visorStyle: 'tactical_armored',
    domeBulge: 0.018 * S,
    keelRidge: 0.014 * S
  }));
  const visorMesh = markNamedPart(makeMesh('arena_helmet_visor', visorGeo, matBrass));
  visorMesh.position.set(0, L.helmCenterY, 0);
  animGroup.add(visorMesh);
  visorGeo.dispose();

  // Arched Brass Crest Holder & Sweeping Plume
  const crestHolderPts = [
    [0, L.helmCenterY + L.headH * 0.42, L.headH * 0.34],
    [0, L.helmCenterY + L.headH * 0.62, L.headH * 0.12],
    [0, L.helmCenterY + L.headH * 0.60, -L.headH * 0.20],
    [0, L.helmCenterY + L.headH * 0.34, -L.headH * 0.48]
  ];
  const crestHolderGeo = bakeConvexEdgeHighlight(makeTaperedTube(crestHolderPts, [0.014 * S, 0.020 * S, 0.018 * S, 0.012 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }));
  const crestHolder = makeMesh('helmet_crest_holder', crestHolderGeo, matBrass);
  animGroup.add(crestHolder);
  crestHolderGeo.dispose();

  const plumePts = [
    [0, L.helmCenterY + L.headH * 0.56, L.headH * 0.40],
    [0, L.helmCenterY + L.headH * 0.84, L.headH * 0.14],
    [0, L.helmCenterY + L.headH * 0.80, -L.headH * 0.24],
    [0, L.helmCenterY + L.headH * 0.44, -L.headH * 0.58],
    [0, L.helmCenterY + L.headH * 0.08, -L.headH * 0.66]
  ];
  const plumeGeo = makeTaperedTube(plumePts, [0.020 * S, 0.044 * S, 0.046 * S, 0.036 * S, 0.016 * S], 16, 8, {
    profile: 'ribbon', aspect: 1.85, normalHint: [0, 1, 0]
  });
  const plumeMesh = markNamedPart(makeMesh('helmet_plume_crest', plumeGeo, matCloth));
  animGroup.add(plumeMesh);
  plumeGeo.dispose();

  // 7. Structure Knob 1: Optional Side Weapon Rack (Right -X) & Shield Easel (Left +X)
  const swordX = -L.rPlinthTop * 0.68;
  const shieldX = L.rPlinthTop * 0.68;

  if (hasWeaponRack) {
    // Right Side (-X): Forged Iron Weapon Rack + Upright Arena Gladius
    const rackPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.64 * S * H, 0.042 * S, 0.008 * S, 1, 2.8));
    const rackPost = markNamedPart(makeMesh('weapon_rack_post', rackPostGeo, matIron));
    rackPost.position.set(swordX, L.plinthY + 0.30 * S * H, -0.04 * S);
    animGroup.add(rackPost);
    rackPostGeo.dispose();

    makeStrutBetween('weapon_rack_brace', [swordX, L.plinthY + 0.42 * S * H, -0.04 * S], [0, L.plinthY + 0.42 * S * H, 0], 0.014 * S, matIron, { embed: 0.016 * S, parent: animGroup });

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.8));
    const cradle = makeMesh('weapon_rack_cradle', cradleGeo, matBrass);
    cradle.position.set(swordX, L.plinthY + 0.56 * S * H, 0.02 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const swordGroup = K.makeGroup('display_gladius_group');
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matEmber }, { scale: S * 0.82, length: 0.17 * S, radius: 0.020 * S, wrapStyle: 'leather_spiral', name: 'gladius_grip' });
    swordGroup.add(gripRes.group);

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.030 * S, 0.044 * S, 0.008 * S, 1, 2.8));
    const guard = makeMesh('gladius_guard', guardGeo, matBrass);
    guard.position.set(0, gripRes.topY, 0);
    swordGroup.add(guard);
    guardGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matSteel, core: matBrass }, { scale: S * 0.85, length: 0.56 * S, widthBase: 0.068 * S, widthShoulder: 0.056 * S, thickX: 0.016 * S, hasFuller: true, name: 'gladius_blade' });
    bladeRes.group.position.set(0, gripRes.topY + 0.008 * S, 0);
    swordGroup.add(bladeRes.group);

    // Mount upright with tip resting cleanly on plinth socket block
    swordGroup.rotation.z = Math.PI;
    swordGroup.position.set(swordX, L.plinthY + 0.74 * S * H, 0.035 * S);
    animGroup.add(swordGroup);

    // Left Side (+X): Shield Easel + Domed Arena Round Shield
    makeStrutBetween('shield_easel_arm', [shieldX * 0.78, L.plinthY + 0.34 * S * H, -0.02 * S], [0, L.plinthY + 0.36 * S * H, 0], 0.016 * S, matIron, { embed: 0.018 * S, parent: animGroup });
    const easelFoot = makeMesh('shield_easel_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.06 * S, 0.14 * S, 0.010 * S, 1, 2.8)), matIron);
    easelFoot.position.set(shieldX, L.plinthY + 0.022 * S, 0.03 * S);
    animGroup.add(easelFoot);

    const shieldGeo = makeLatheProfile([
      [0, -0.018 * S], [L.rShield * 0.94, -0.012 * S], [L.rShield, 0.006 * S],
      [L.rShield * 0.92, 0.022 * S], [L.rShield * 0.42, 0.048 * S], [0, 0.060 * S]
    ], 20);
    const shieldMesh = markNamedPart(makeMesh('display_arena_shield', shieldGeo, matSteel));
    shieldMesh.rotation.set(Math.PI / 2 - 0.18, 0, -0.28);
    shieldMesh.position.set(shieldX, L.plinthY + L.rShield * 1.02, 0.04 * S);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldRim = makeMesh('display_shield_rim', new THREE.TorusGeometry(L.rShield * 0.96, 0.016 * S, 8, 22), matBrass);
    shieldRim.position.set(shieldX, L.plinthY + L.rShield * 1.02, 0.04 * S);
    shieldRim.rotation.set(-0.18, 0.28, 0);
    animGroup.add(shieldRim);

    const bossGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.048 * S, 0.032 * S], [0, 0.046 * S]], 12);
    const shieldBoss = makeMesh('display_shield_boss', bossGeo, matBrass);
    shieldBoss.rotation.set(Math.PI / 2 - 0.18, 0, -0.28);
    shieldBoss.position.set(shieldX + 0.018 * S, L.plinthY + L.rShield * 1.02 + 0.012 * S, 0.095 * S);
    animGroup.add(shieldBoss);
    bossGeo.dispose();
  }

  // 8. Structure Knob 2: Optional Twin Arena Ember Braziers
  if (hasBrazierSconces) {
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0.012 * S], [0.098 * S, 0.056 * S], [0.112 * S, 0.102 * S],
      [0.088 * S, 0.104 * S], [0.072 * S, 0.056 * S], [0, 0.042 * S]
    ], 14);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.rPlinthBot * 0.78);
      const bz = L.rPlinthBot * 0.42;
      const bowlY = L.plinthBotH + 0.24 * S * H;

      makeStrutBetween(`brazier_arm_${tag}`, [sx * (L.rPlinthTop * 0.76), L.plinthBotH + 0.04 * S, bz * 0.72], [bx, bowlY + 0.01 * S, bz], [0.018 * S, 0.015 * S], matIron, { embed: 0.016 * S, parent: animGroup });

      const bowl = markNamedPart(makeMesh(`arena_brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(bx, bowlY, bz);
      animGroup.add(bowl);

      const ember = makeMesh(`arena_brazier_ember_${tag}`, emberGeo, matEmber, false);
      ember.position.set(bx, bowlY + 0.096 * S, bz);
      ember.rotation.set(0.3 * sx, 0.5, 0.2);
      animGroup.add(ember);
    }
    bowlGeo.dispose(); emberGeo.dispose();
  }

  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('helmet_slot', animGroup, [0, L.helmCenterY, 0], [0, 0, 0], {
    accepts: ['helmet', 'hat']
  });
  addSocket('weapon_slot', animGroup, [swordX, L.plinthY + 0.58 * S * H, 0.04 * S], [0, 0, 0], {
    accepts: ['weapon_melee']
  });
  addSocket('shield_slot', animGroup, [shieldX, L.plinthY + L.rShield * 1.02, 0.05 * S], [0, 0, 0], {
    accepts: ['shield']
  });
  addSocket('top_stack', animGroup, [0, L.plinthY, L.rPlinthTop * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBot, plinthTop], {
    name: 'col_arena_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, cuirassMesh, helmMesh], {
    name: 'col_armor_stand',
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