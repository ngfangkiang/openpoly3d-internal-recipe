// Asset: shrine_of_blood | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Gothic Blood Altar
export const meta = {
  id: 'shrine_of_blood',
  name: 'Shrine of Blood',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'interactable_shrine', 'arcane_buff_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shrine', 'altar', 'blood', 'gothic', 'ritual', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the crimson blood basin for offerings or hovering relics',
    top_stack: 'Crown apex above the shrine for floating sigils or status VFX',
    slot_1: 'Front ritual step for placing chalices, scrolls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'ashen_cathedral', 'gilded_sanguine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 1.75,
      max: 2.75,
      step: 0.05
    },
    hasArchCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTwinBraziers: {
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
      label: 'Obsidian Blood Shrine',
      values: { colorway: 'obsidian_crimson', accentColor: '', shrineHeight: 2.25, hasArchCanopy: true, hasTwinBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Altar',
      values: { colorway: 'ashen_cathedral', accentColor: '', shrineHeight: 1.75, hasArchCanopy: false, hasTwinBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanguine Sanctum',
      values: { colorway: 'gilded_sanguine', accentColor: '', shrineHeight: 2.70, hasArchCanopy: true, hasTwinBraziers: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Awakened Blood Ritual',
      values: { colorway: 'obsidian_crimson', accentColor: '#FF2A55', shrineHeight: 2.35, hasArchCanopy: true, hasTwinBraziers: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Air Brazier Altar',
      values: { colorway: 'ashen_cathedral', accentColor: '#FF9E2C', shrineHeight: 2.05, hasArchCanopy: false, hasTwinBraziers: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'blood_chalice_relic',
    'dungeon_stone_brazier',
    'ritual_candle_cluster',
    'gothic_iron_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'ashen_cathedral', 'gilded_sanguine'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.75, 2.75, 2.25);
  const hasArchCanopy = options.hasArchCanopy !== undefined ? Boolean(options.hasArchCanopy) : true;
  const hasTwinBraziers = options.hasTwinBraziers !== undefined ? Boolean(options.hasTwinBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, hasArchCanopy, hasTwinBraziers, nightMode, scale: scaleVal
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
    obsidian_crimson: { stone: '#3F4450', trim: '#636B7A', iron: '#2D323C', brass: '#C99642', wax: '#EFE5D1', blood: '#A80F28', core: '#FF2A55', flame: '#FF7A2F' },
    ashen_cathedral:  { stone: '#686E78', trim: '#8B93A0', iron: '#3A404A', brass: '#B89A68', wax: '#F2EAD9', blood: '#99182E', core: '#E63956', flame: '#FF9E2C' },
    gilded_sanguine:  { stone: '#4B3C46', trim: '#7A6470', iron: '#382E36', brass: '#E0AE4C', wax: '#FFF4DF', blood: '#B8142C', core: '#FF3B6B', flame: '#FFAD33' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const hRatio = shrineHeight / 2.25;
  const rPlinthBot = 0.86 * S;
  const plinthBotH = 0.14 * S;
  const rPlinthTop = 0.68 * S;
  const plinthTopH = 0.12 * S;
  const plinthY = plinthBotH + plinthTopH;
  const stepW = 0.68 * S;
  const stepH = 0.11 * S;
  const stepD = 0.28 * S;
  const stepCenterZ = rPlinthBot * 0.92 + stepD * 0.32;
  const pedW = 0.56 * S;
  const pedD = 0.50 * S;
  const pedH = 0.54 * S * (0.85 + 0.15 * hRatio);
  const pedBaseY = plinthY - 0.015 * S;
  const pedTopY = pedBaseY + pedH;
  const basinH = 0.30 * S;
  const rBasinOuter = 0.35 * S;
  const rBasinInner = 0.27 * S;
  const basinBaseY = pedTopY - 0.02 * S;
  const basinTopY = basinBaseY + basinH;
  const crystalY = basinTopY + 0.34 * S * (0.9 + 0.1 * hRatio);
  const rCrystal = 0.13 * S;
  const pillarX = 0.54 * S;
  const pillarZ = 0.36 * S;
  const pillarW = 0.18 * S;
  const pillarH = 1.18 * S * hRatio;
  const pillarBaseY = plinthY - 0.02 * S;
  const pillarTopY = pillarBaseY + pillarH;
  const archApexY = pillarTopY + 0.62 * S * hRatio;
  const brazierX = 0.74 * S;
  const brazierZ = 0.34 * S;
  const brazierH = 0.62 * S;

  const L = strictLayout({
    S, hRatio, rPlinthBot, plinthBotH, rPlinthTop, plinthTopH, plinthY,
    stepW, stepH, stepD, stepCenterZ,
    pedW, pedD, pedH, pedBaseY, pedTopY,
    basinH, rBasinOuter, rBasinInner, basinBaseY, basinTopY,
    crystalY, rCrystal,
    pillarX, pillarZ, pillarW, pillarH, pillarBaseY, pillarTopY, archApexY,
    brazierX, brazierZ, brazierH
  });

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_shrine_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_shrine_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matBlood = makeMat('mat_shrine_blood', 'emissive_core', {
    color: pal.blood, roughness: 0.08, metalness: 0.14,
    emissive: pal.blood, emissiveIntensity: nightMode ? 1.05 : 0.20,
    dayEmissive: pal.blood, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.blood, nightEmissiveIntensity: 1.05
  });
  const matCrystal = makeMat('mat_shrine_crystal', 'emissive_core', {
    color: coreHex, roughness: 0.10, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_shrine_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.42,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.45
  });

  const matRuneDecal = makeCanvasDecal('mat_shrine_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#FF2A55';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF2A55';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.bezierCurveTo(w * 0.68, h * 0.52, w * 0.66, h * 0.72, w * 0.5, h * 0.76);
    ctx2d.bezierCurveTo(w * 0.34, h * 0.72, w * 0.32, h * 0.52, w * 0.5, h * 0.24);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2D28B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.12);
    ctx2d.lineTo(w * 0.5, h * 0.20);
    ctx2d.moveTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.5, h * 0.88);
    ctx2d.moveTo(w * 0.14, h * 0.5);
    ctx2d.lineTo(w * 0.24, h * 0.5);
    ctx2d.moveTo(w * 0.76, h * 0.5);
    ctx2d.lineTo(w * 0.86, h * 0.5);
    ctx2d.stroke();
  }, {
    size: 256, roughness: 0.36, metalness: 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_trim) matByName.mat_shrine_trim.color.set(p.trim);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_wax) matByName.mat_shrine_wax.color.set(p.wax);
    if (matByName.mat_shrine_blood) {
      matByName.mat_shrine_blood.color.set(p.blood);
      setDayEmissive(matByName.mat_shrine_blood, p.blood, 0.20);
      setNightEmissive(matByName.mat_shrine_blood, p.blood, 1.05);
    }
    if (matByName.mat_shrine_crystal) {
      matByName.mat_shrine_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_crystal, cHex, 0.35);
      setNightEmissive(matByName.mat_shrine_crystal, cHex, 1.55);
    }
    if (matByName.mat_shrine_flame) {
      matByName.mat_shrine_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_shrine_flame, p.flame, 0.42);
      setNightEmissive(matByName.mat_shrine_flame, p.flame, 1.45);
    }
    if (matByName.mat_shrine_rune_decal) {
      setDayEmissive(matByName.mat_shrine_rune_decal, cHex, 0.18);
      setNightEmissive(matByName.mat_shrine_rune_decal, cHex, 1.25);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Primary Massing: Stepped Octagonal Stone Plinth & Front Ritual Step
  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot), L.plinthBotH, 0.016 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const plinthBot = markNamedPart(makeMesh('shrine_plinth_lower', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthTopH, 0.014 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const plinthTop = markNamedPart(makeMesh('shrine_plinth_upper', plinthTopGeo, matTrim));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.018 * S, 2, 2.35));
  const frontStep = markNamedPart(makeMesh('shrine_front_step', stepGeo, matTrim));
  frontStep.position.set(0, L.stepH * 0.5, L.stepCenterZ);
  animGroup.add(frontStep);
  stepGeo.dispose();

  // 2. Sculpted Pedestal Altar, Buttresses & Recessed Rune Decals
  const pedCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.08 * S, 0.075 * S, L.pedD + 0.08 * S, 0.016 * S, 2, 2.4));
  const pedCollar = makeMesh('shrine_pedestal_collar', pedCollarGeo, matTrim);
  pedCollar.position.set(0, L.pedBaseY + 0.036 * S, 0);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, { segments: 2, smoothness: 2.35, taper: 0.90 }));
  const pedestal = markNamedPart(makeMesh('shrine_pedestal', pedGeo, matStone));
  pedestal.position.set(0, L.pedBaseY + L.pedH * 0.5, 0);
  animGroup.add(pedestal);
  pedGeo.dispose();

  const pedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.09 * S, 0.07 * S, L.pedD + 0.09 * S, 0.016 * S, 2, 2.35));
  const pedCap = makeMesh('shrine_pedestal_cap', pedCapGeo, matTrim);
  pedCap.position.set(0, L.pedTopY - 0.025 * S, 0);
  animGroup.add(pedCap);
  pedCapGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.pedH * 0.86, 0.085 * S, 0.014 * S, { segments: 2, smoothness: 2.5, taper: 0.78 }));
  const ironStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.042 * S, 0.105 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.pedW * 0.48);
      const bz = sz * (L.pedD * 0.48);
      const buttress = makeMesh(`shrine_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
      buttress.position.set(bx, L.pedBaseY + L.pedH * 0.44, bz);
      animGroup.add(buttress);

      const strap = makeMesh(`shrine_ped_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ironStrapGeo, matIron);
      strap.position.set(bx, L.pedBaseY + L.pedH * 0.68, bz);
      animGroup.add(strap);
    }
  }
  buttressGeo.dispose();
  ironStrapGeo.dispose();

  mountSurfaceDecal('shrine_front_rune_decal', pedestal, matRuneDecal, [0.28 * S, 0.28 * S], {
    face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('shrine_back_rune_decal', pedestal, matRuneDecal, [0.26 * S, 0.26 * S], {
    face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });

  // 3. Watertight Lathed Blood Basin & Glossy Crimson Pool
  const basinProfile = [
    [0, 0],
    [0.16 * S, 0],
    [0.18 * S, 0.05 * S],
    [0.14 * S, 0.11 * S],
    [0.24 * S, 0.17 * S],
    [L.rBasinOuter, 0.25 * S],
    [L.rBasinOuter * 1.04, L.basinH],
    [L.rBasinInner, L.basinH],
    [L.rBasinInner * 0.82, 0.19 * S],
    [0, 0.17 * S]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, 20, null, 38));
  const basinMesh = markNamedPart(makeMesh('shrine_blood_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinBaseY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const basinRimGeo = new THREE.TorusGeometry(L.rBasinOuter * 0.99, 0.018 * S, 8, 22);
  const basinRim = makeMesh('shrine_basin_brass_rim', basinRimGeo, matBrass);
  basinRim.rotation.x = Math.PI * 0.5;
  basinRim.position.set(0, L.basinTopY - 0.006 * S, 0);
  animGroup.add(basinRim);
  basinRimGeo.dispose();

  const bloodGeo = makeSmoothBlob(L.rBasinInner * 0.98, {
    wSeg: 14, hSeg: 8, amp: 0.04, freq: 3.5, scaleX: 1.0, scaleY: 0.12, scaleZ: 1.0, seed: 11
  });
  const bloodPool = markNamedPart(makeMesh('shrine_blood_pool', bloodGeo, matBlood, false));
  bloodPool.position.set(0, L.basinTopY - 0.045 * S, 0);
  animGroup.add(bloodPool);
  bloodGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, -0.04 * S], [0.028 * S, -0.04 * S], [0.020 * S, 0.08 * S], [0, 0.13 * S], [-0.020 * S, 0.08 * S]],
    0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
    const claw = makeMesh(`shrine_basin_claw_${i + 1}`, clawGeo, matIron);
    claw.position.set(Math.cos(ang) * (L.rBasinOuter * 0.96), L.basinTopY - 0.03 * S, Math.sin(ang) * (L.rBasinOuter * 0.96));
    claw.rotation.y = -ang + Math.PI * 0.5;
    claw.rotation.x = -0.22;
    animGroup.add(claw);
  }
  clawGeo.dispose();

  // 4. Floating Blood Crystal Energy Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crystalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.7 }
  }));

  const crystalRaw = new THREE.OctahedronGeometry(L.rCrystal, 0);
  crystalRaw.scale(0.76, 1.85, 0.76);
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw));
  const crystalMesh = markNamedPart(makeMesh('shrine_blood_crystal', crystalGeo, matCrystal, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const haloRingGeo = new THREE.TorusGeometry(L.rCrystal * 1.68, 0.015 * S, 8, 24);
  const haloRing = markNamedPart(makeMesh('shrine_astrolabe_ring', haloRingGeo, matBrass, false));
  haloRing.rotation.set(0.45, 0.25, 0.35);
  haloRing.userData.allowFloat = true;
  corePivot.add(haloRing);
  haloRingGeo.dispose();

  const shardRaw = new THREE.OctahedronGeometry(0.032 * S, 0);
  shardRaw.scale(0.7, 1.5, 0.7);
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const shard = makeMesh(`shrine_blood_shard_${i + 1}`, shardGeo, matCrystal, false);
    shard.position.set(Math.cos(a) * L.rCrystal * 1.85, (i - 1) * 0.06 * S, Math.sin(a) * L.rCrystal * 1.85);
    shard.rotation.set(0.3 * i, a, 0.25);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  // 5. Asymmetric Wax Candles (Tertiary Hero Asymmetry)
  const candleSpecs = [
    { name: 'shrine_candle_1', x: -0.24 * S, y: L.stepH - 0.008 * S, z: L.stepCenterZ + 0.02 * S, r: 0.034 * S, h: 0.16 * S },
    { name: 'shrine_candle_2', x: -0.17 * S, y: L.stepH - 0.008 * S, z: L.stepCenterZ - 0.03 * S, r: 0.028 * S, h: 0.11 * S },
    { name: 'shrine_candle_3', x: 0.22 * S,  y: L.pedTopY - 0.008 * S, z: 0.18 * S,                r: 0.026 * S, h: 0.13 * S }
  ];
  const flameRaw = new THREE.OctahedronGeometry(0.018 * S, 0);
  flameRaw.scale(0.75, 1.65, 0.75);
  const flameGeo = makeFaceted(flameRaw);
  for (const c of candleSpecs) {
    const cProf = [
      [0, 0],
      [c.r * 1.18, 0],
      [c.r * 1.05, c.h * 0.18],
      [c.r * 0.96, c.h * 0.85],
      [c.r * 1.02, c.h],
      [0, c.h * 0.92]
    ];
    const cGeo = makeLatheProfile(cProf, 10);
    const cMesh = makeMesh(c.name, cGeo, matWax);
    cMesh.position.set(c.x, c.y, c.z);
    cMesh.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
    animGroup.add(cMesh);
    cGeo.dispose();

    const fl = makeMesh(`${c.name}_flame`, flameGeo, matFlame, false);
    fl.position.set(c.x, c.y + c.h + 0.022 * S, c.z);
    animGroup.add(fl);
  }
  flameGeo.dispose();

  // 6. Optional Structure: Twin Flanking Ritual Braziers
  if (hasTwinBraziers) {
    const bPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.016 * S, 2, 2.4));
    const bBowlProf = [
      [0, 0],
      [0.06 * S, 0],
      [0.045 * S, 0.28 * S],
      [0.14 * S, 0.36 * S],
      [0.18 * S, 0.48 * S],
      [0.14 * S, 0.48 * S],
      [0.10 * S, 0.38 * S],
      [0, 0.36 * S]
    ];
    const bBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bBowlProf, 14, null, 38));
    const emberGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 23 });
    const bFlameRaw = new THREE.OctahedronGeometry(0.068 * S, 0);
    bFlameRaw.scale(0.85, 1.85, 0.85);
    const bFlameGeo = bakeConvexEdgeHighlight(makeFaceted(bFlameRaw));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;
      const bz = L.brazierZ;
      const bPed = makeMesh(`shrine_brazier_ped_${side}`, bPedGeo, matStone);
      bPed.position.set(bx, L.plinthBotH + 0.05 * S, bz);
      animGroup.add(bPed);

      const bBowl = markNamedPart(makeMesh(`shrine_brazier_bowl_${side}`, bBowlGeo, matIron));
      bBowl.position.set(bx, L.plinthBotH + 0.095 * S, bz);
      animGroup.add(bBowl);

      const ember = makeMesh(`shrine_brazier_ember_${side}`, emberGeo, matBlood, false);
      ember.position.set(bx, L.plinthBotH + 0.52 * S, bz);
      animGroup.add(ember);

      const bFlame = makeMesh(`shrine_brazier_flame_${side}`, bFlameGeo, matFlame, false);
      bFlame.position.set(bx, L.plinthBotH + 0.62 * S, bz);
      bFlame.rotation.y = sx * 0.45;
      animGroup.add(bFlame);
    }
    bPedGeo.dispose();
    bBowlGeo.dispose();
    emberGeo.dispose();
    bFlameGeo.dispose();
  }

  // 7. Optional Structure: Gothic Arch Canopy, Pillars, Back Tracery & Chains
  const archNodes = [];
  if (hasArchCanopy) {
    const pilBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.08 * S, 0.14 * S, L.pillarW + 0.08 * S, 0.016 * S, 2, 2.4));
    const pilShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarW, 0.022 * S, { segments: 2, smoothness: 2.4, taper: 0.92 }));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.09 * S, 0.11 * S, L.pillarW + 0.09 * S, 0.016 * S, 2, 2.35));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.036 * S, 0.052 * S, L.pillarW + 0.036 * S, 0.008 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const px = sx * L.pillarX;
      const pz = -L.pillarZ;

      const pBase = makeMesh(`shrine_pillar_base_${side}`, pilBaseGeo, matTrim);
      pBase.position.set(px, L.pillarBaseY + 0.07 * S, pz);
      animGroup.add(pBase);
      archNodes.push(pBase);

      const pShaft = markNamedPart(makeMesh(`shrine_pillar_${side}`, pilShaftGeo, matStone));
      pShaft.position.set(px, L.pillarBaseY + L.pillarH * 0.5, pz);
      animGroup.add(pShaft);
      archNodes.push(pShaft);

      const pCap = makeMesh(`shrine_pillar_cap_${side}`, pilCapGeo, matTrim);
      pCap.position.set(px, L.pillarTopY - 0.03 * S, pz);
      animGroup.add(pCap);
      archNodes.push(pCap);

      for (const [bIdx, frac] of [[1, 0.34], [2, 0.72]]) {
        const by = L.pillarBaseY + L.pillarH * frac;
        const band = makeMesh(`shrine_pillar_band_${side}_${bIdx}`, bandGeo, matIron);
        band.position.set(px, by, pz);
        animGroup.add(band);

        const riv = makeMesh(`shrine_pillar_rivet_${side}_${bIdx}`, rivetGeo, matBrass);
        riv.position.set(px, by, pz + L.pillarW * 0.5 + 0.022 * S);
        animGroup.add(riv);
      }

      const archPts = [
        [px, L.pillarTopY - 0.04 * S, pz],
        [px * 0.92, L.pillarTopY + 0.24 * S * L.hRatio, pz],
        [px * 0.54, L.pillarTopY + 0.48 * S * L.hRatio, pz],
        [0, L.archApexY, pz]
      ];
      const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.088 * S, 0.082 * S, 0.072 * S, 0.064 * S], 14, 8, {
        profile: 'rect', squareness: 0.72, capEnds: true
      }));
      const rib = markNamedPart(makeMesh(`shrine_arch_rib_${side}`, ribGeo, matStone));
      animGroup.add(rib);
      archNodes.push(rib);
      ribGeo.dispose();

      // Tension iron chain bridging pillar to altar pedestal
      makeStrutBetween(
        `shrine_chain_${side}`,
        [px * 0.88, L.pillarBaseY + L.pillarH * 0.68, pz + 0.04 * S],
        [sx * L.pedW * 0.44, L.pedBaseY + L.pedH * 0.68, -L.pedD * 0.36],
        0.015 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
      );
    }
    pilBaseGeo.dispose();
    pilShaftGeo.dispose();
    pilCapGeo.dispose();
    bandGeo.dispose();
    rivetGeo.dispose();

    // Apex Gothic Keystone & Back Rose Tracery Ring
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.11 * S, -0.10 * S], [0.11 * S, -0.10 * S], [0.14 * S, 0.08 * S], [0, 0.24 * S], [-0.14 * S, 0.08 * S]],
      0.16 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('shrine_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.archApexY + 0.02 * S, -L.pillarZ);
    animGroup.add(keystone);
    archNodes.push(keystone);
    keystoneGeo.dispose();

    const keyGemRaw = new THREE.OctahedronGeometry(0.042 * S, 0);
    keyGemRaw.scale(0.8, 1.35, 0.65);
    const keyGemGeo = bakeConvexEdgeHighlight(makeFaceted(keyGemRaw));
    const keyGem = makeMesh('shrine_keystone_gem', keyGemGeo, matCrystal, false);
    keyGem.position.set(0, L.archApexY + 0.03 * S, -L.pillarZ + 0.085 * S);
    animGroup.add(keyGem);
    keyGemGeo.dispose();

    // Back-3/4 Gothic Rose Ring & Cross Struts spanning between pillars
    const roseY = L.pillarTopY - 0.14 * S;
    const roseRingGeo = new THREE.TorusGeometry(0.24 * S, 0.024 * S, 8, 20);
    const roseRing = markNamedPart(makeMesh('shrine_back_rose_ring', roseRingGeo, matIron));
    roseRing.position.set(0, roseY, -L.pillarZ);
    animGroup.add(roseRing);
    roseRingGeo.dispose();

    makeStrutBetween('shrine_rose_bar_h', [-L.pillarX + 0.04 * S, roseY, -L.pillarZ], [L.pillarX - 0.04 * S, roseY, -L.pillarZ], 0.018 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('shrine_rose_bar_v', [0, roseY - 0.24 * S, -L.pillarZ], [0, L.archApexY - 0.02 * S, -L.pillarZ], 0.018 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: animGroup });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.basinTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasArchCanopy ? L.archApexY + 0.26 * S : L.crystalY + L.rCrystal * 2.1, hasArchCanopy ? -L.pillarZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.stepH, L.stepCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBot, plinthTop, pedestal, basinMesh], {
    name: 'col_shrine_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasArchCanopy && archNodes.length > 0) {
    addAutoCollider(archNodes, {
      name: 'col_shrine_arch',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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