// Asset: arena_spawn_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted octagonal arena spawn shrine with stepped dais, floating faceted crystal core,
// gyroscopic rune ring, configurable obelisk pillars, and optional overhead sanctuary halo arch.

export const meta = {
  id: 'arena_spawn_shrine',
  name: 'Arena Spawn Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'spawn_beacon', 'checkpoint_shrine', 'customizable_colorway'],
  sceneTags: ['arena', 'spawn', 'shrine', 'checkpoint', 'trigger', 'fantasy', 'crystal', 'beacon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial stair threshold facing +Z for player spawn alignment',
    interior_socket: 'Front upper dais deck for offering relics or spawn pad VFX',
    top_stack: 'Apex above the floating spawn crystal for status halo or team crest VFX',
    slot_1: 'Side dais offering pad for powerup pickups or secondary props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_aether',
      options: ['obsidian_aether', 'sanctuary_marble', 'molten_colosseum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.3,
      min: 1.8,
      max: 3.0,
      step: 0.1
    },
    pillarCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasHaloArch: {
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
      label: 'Obsidian Aether Shrine',
      values: { colorway: 'obsidian_aether', accentColor: '', shrineHeight: 2.3, pillarCount: 4, hasHaloArch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marble Waystone',
      values: { colorway: 'sanctuary_marble', accentColor: '', shrineHeight: 1.8, pillarCount: 2, hasHaloArch: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Colosseum Beacon',
      values: { colorway: 'molten_colosseum', accentColor: '', shrineHeight: 3.0, pillarCount: 4, hasHaloArch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Respawn',
      values: { colorway: 'obsidian_aether', accentColor: '#00E5FF', shrineHeight: 2.4, pillarCount: 4, hasHaloArch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Triad Sanctuary Altar',
      values: { colorway: 'sanctuary_marble', accentColor: '#FF9E2C', shrineHeight: 2.6, pillarCount: 3, hasHaloArch: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_healing_fountain',
    'arena_capture_obelisk',
    'arena_jump_pad',
    'arena_weapon_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_aether', 'sanctuary_marble', 'molten_colosseum'], 'obsidian_aether');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.8, 3.0, 2.3);
  const pillarCount = clampInt(options.pillarCount, 2, 4, 4);
  const hasHaloArch = options.hasHaloArch !== undefined ? Boolean(options.hasHaloArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, pillarCount, hasHaloArch, nightMode, scale: scaleVal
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
    obsidian_aether:  { stone: '#464D5B', trimStone: '#677182', iron: '#2F3640', brass: '#D4A24C', cloth: '#2F6FD6', core: '#00E5FF' },
    sanctuary_marble: { stone: '#C9CFD6', trimStone: '#9EA8B5', iron: '#4B5461', brass: '#DFB158', cloth: '#C93B4B', core: '#3FB950' },
    molten_colosseum: { stone: '#574E4A', trimStone: '#7E7068', iron: '#352F2E', brass: '#E09F3E', cloth: '#B5382B', core: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_aether;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const rPlinthBase = 1.12 * S;
  const rPlinthTop = 0.86 * S;
  const hPlinth1 = 0.16 * S;
  const hPlinth2 = 0.14 * S;
  const daisTopY = hPlinth1 + hPlinth2;
  const altarH = Math.max(0.56 * S, totalH * 0.28);
  const rAltarBase = 0.34 * S;
  const rAltarTop = 0.28 * S;
  const altarTopY = daisTopY + altarH;
  const coreH = Math.max(0.46 * S, totalH * 0.24);
  const rCore = Math.max(0.14 * S, coreH * 0.31);
  const coreCenterY = altarTopY + coreH * 0.68 + 0.12 * S;
  const rRing = rCore * 1.95;
  const rPillarRing = 0.72 * S;
  const pillarH = Math.max(0.76 * S, totalH * 0.44);
  const rArch = 0.74 * S;
  const archBaseY = daisTopY + 0.02 * S;
  const archApexY = Math.max(coreCenterY + coreH * 0.82, totalH - 0.12 * S);
  const stairFrontZ = rPlinthBase + 0.16 * S;

  const L = strictLayout({
    S, totalH, rPlinthBase, rPlinthTop, hPlinth1, hPlinth2, daisTopY,
    altarH, rAltarBase, rAltarTop, altarTopY,
    coreH, rCore, coreCenterY, rRing,
    rPillarRing, pillarH, rArch, archBaseY, archApexY, stairFrontZ,
    pillarCount, hasHaloArch
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrimStone = makeMat('mat_shrine_trim_stone', 'primary_surface', {
    color: pal.trimStone,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.DoubleSide,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_shrine_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_shrine_halo', 'glass_clear', {
    color: coreHex,
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.85 : 0.18,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matRuneFloorDecal = makeCanvasDecal('mat_shrine_rune_floor', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1E242E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = i * (Math.PI / 4);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.52, cy + Math.sin(a) * r * 0.52);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
      ctx2d.stroke();
      const ma = a + Math.PI / 8;
      ctx2d.fillStyle = coreHex;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(ma) * r * 0.64, cy + Math.sin(ma) * r * 0.64, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPAWN', cx, cy + r * 0.83, r * 0.65);
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.22,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.95 : 0.20,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_shrine_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 36);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 36);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.20,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_aether;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_trim_stone) matByName.mat_shrine_trim_stone.color.set(p.trimStone);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
    if (matByName.mat_shrine_core) {
      matByName.mat_shrine_core.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_core, cHex, 0.32);
      setNightEmissive(matByName.mat_shrine_core, cHex, 1.65);
    }
    if (matByName.mat_shrine_halo) {
      matByName.mat_shrine_halo.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_halo, cHex, 0.18);
      setNightEmissive(matByName.mat_shrine_halo, cHex, 0.85);
    }
    if (matByName.mat_shrine_rune_floor) {
      setDayEmissive(matByName.mat_shrine_rune_floor, cHex, 0.20);
      setNightEmissive(matByName.mat_shrine_rune_floor, cHex, 0.95);
    }
    if (matByName.mat_shrine_plaque_decal) {
      setDayEmissive(matByName.mat_shrine_plaque_decal, cHex, 0.16);
      setNightEmissive(matByName.mat_shrine_plaque_decal, cHex, 0.85);
    }
  });

  // 1. Primary Stepped Octagonal Dais & Ceremonial Front Steps
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBase), L.hPlinth1, 0.022 * S,
    { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }
  ));
  const plinthBase = markNamedPart(makeMesh('shrine_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.hPlinth1 * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.hPlinth2, 0.018 * S,
    { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const plinthUpper = markNamedPart(makeMesh('shrine_plinth_upper', plinthUpperGeo, matTrimStone));
  plinthUpper.position.set(0, L.hPlinth1 + L.hPlinth2 * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop * 0.80, 0],
    [L.rPlinthTop * 0.80, 0.020 * S],
    [L.rPlinthTop * 0.74, 0.024 * S],
    [L.rPlinthTop * 0.71, 0.014 * S],
    [0, 0.014 * S]
  ], 24));
  const runeDeckMesh = markNamedPart(makeMesh('shrine_rune_deck', bezelGeo, matBrass));
  runeDeckMesh.position.set(0, L.daisTopY - 0.004 * S, 0);
  animGroup.add(runeDeckMesh);
  bezelGeo.dispose();

  const runeDiameter = L.rPlinthTop * 0.70 * 2 * 0.90;
  mountSurfaceDecal('shrine_floor_sigil', runeDeckMesh, matRuneFloorDecal, [runeDiameter, runeDiameter], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const stepLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.hPlinth1 * 0.86, 0.26 * S, 0.016 * S, 2, 2.4));
  const stepLower = markNamedPart(makeMesh('shrine_step_lower', stepLowerGeo, matTrimStone));
  stepLower.position.set(0, L.hPlinth1 * 0.43, L.rPlinthBase + 0.04 * S);
  animGroup.add(stepLower);
  stepLowerGeo.dispose();

  const stepUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.hPlinth2 * 0.92, 0.24 * S, 0.014 * S, 2, 2.4));
  const stepUpper = markNamedPart(makeMesh('shrine_step_upper', stepUpperGeo, matStone));
  stepUpper.position.set(0, L.hPlinth1 + L.hPlinth2 * 0.46, L.rPlinthTop + 0.06 * S);
  animGroup.add(stepUpper);
  stepUpperGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, L.daisTopY + 0.06 * S, 0.44 * S, 0.014 * S, 2, 2.4, 0.88));
  for (const sx of [-1, 1]) {
    const curb = makeMesh(`shrine_stair_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matStone);
    curb.position.set(sx * 0.36 * S, (L.daisTopY + 0.06 * S) * 0.5, L.rPlinthTop + 0.14 * S);
    animGroup.add(curb);
  }
  curbGeo.dispose();

  // Asymmetric focal accent: Left stair-cheek offering brazier vs Right rune bollard
  const brazierBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.056 * S, 0.08 * S], [0.082 * S, 0.14 * S], [0.062 * S, 0.16 * S], [0, 0.16 * S]
  ], 12));
  const brazierMesh = markNamedPart(makeMesh('shrine_side_brazier', brazierBaseGeo, matIron));
  brazierMesh.position.set(0.36 * S, L.daisTopY + 0.045 * S, L.rPlinthTop + 0.18 * S);
  animGroup.add(brazierMesh);
  brazierBaseGeo.dispose();

  const brazierFlameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  const brazierFlame = makeMesh('shrine_brazier_ember', brazierFlameGeo, matCore, false);
  brazierFlame.scale.set(0.85, 1.35, 0.85);
  brazierFlame.position.set(0.36 * S, L.daisTopY + 0.22 * S, L.rPlinthTop + 0.18 * S);
  animGroup.add(brazierFlame);
  brazierFlameGeo.dispose();

  const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.14 * S, 0.085 * S, 0.012 * S, 2, 2.3, 0.78));
  const bollard = makeMesh('shrine_side_bollard', bollardGeo, matBrass);
  bollard.position.set(-0.36 * S, L.daisTopY + 0.11 * S, L.rPlinthTop + 0.18 * S);
  animGroup.add(bollard);
  bollardGeo.dispose();

  // 2. Central Altar Pedestal & Containment Cradle
  const altarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAltarBase, 0],
    [L.rAltarBase * 0.96, L.altarH * 0.14],
    [L.rAltarBase * 0.72, L.altarH * 0.24],
    [L.rAltarBase * 0.58, L.altarH * 0.58],
    [L.rAltarBase * 0.76, L.altarH * 0.82],
    [L.rAltarTop, L.altarH * 0.92],
    [L.rAltarTop * 0.92, L.altarH],
    [0, L.altarH]
  ], 8));
  const altarMesh = markNamedPart(makeMesh('shrine_altar_pedestal', altarGeo, matStone));
  altarMesh.position.set(0, L.daisTopY - 0.01 * S, 0);
  animGroup.add(altarMesh);
  altarGeo.dispose();

  const altarCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rAltarBase * 0.76, 0], [L.rAltarBase * 0.78, 0.055 * S], [L.rAltarBase * 0.72, 0.072 * S], [0, 0.072 * S]
  ], 8));
  const altarCollar = makeMesh('shrine_altar_collar', altarCollarGeo, matBrass);
  altarCollar.position.set(0, L.daisTopY + L.altarH * 0.78, 0);
  animGroup.add(altarCollar);
  altarCollarGeo.dispose();

  // Front & Rear decorative relief plaques on the central altar
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  const frontPlaque = makeMesh('shrine_altar_plaque_front', plaqueGeo, matIron);
  frontPlaque.position.set(0, L.daisTopY + L.altarH * 0.48, L.rAltarBase * 0.62);
  animGroup.add(frontPlaque);
  mountSurfaceDecal('shrine_front_rune_decal', frontPlaque, matPlaqueDecal, [0.14 * S, 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlaque = makeMesh('shrine_altar_plaque_rear', plaqueGeo, matIron);
  rearPlaque.position.set(0, L.daisTopY + L.altarH * 0.48, -L.rAltarBase * 0.62);
  animGroup.add(rearPlaque);
  mountSurfaceDecal('shrine_rear_rune_decal', rearPlaque, matPlaqueDecal, [0.14 * S, 0.19 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  plaqueGeo.dispose();

  // Containment bowl + 4 curved claw prongs cradling the floating crystal
  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAltarTop * 0.76, 0],
    [L.rAltarTop * 0.90, 0.065 * S],
    [L.rAltarTop * 0.78, 0.11 * S],
    [L.rAltarTop * 0.56, 0.045 * S],
    [0, 0.045 * S]
  ], 16));
  const cradleBowl = markNamedPart(makeMesh('shrine_cradle_bowl', cradleGeo, matIron));
  cradleBowl.position.set(0, L.altarTopY - 0.015 * S, 0);
  animGroup.add(cradleBowl);
  cradleGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i + 0.5) * (Math.PI / 2);
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const prongPts = [
      [ca * L.rAltarTop * 0.66, L.altarTopY + 0.01 * S, sa * L.rAltarTop * 0.66],
      [ca * L.rAltarTop * 1.04, L.altarTopY + 0.14 * S, sa * L.rAltarTop * 1.04],
      [ca * L.rAltarTop * 0.84, L.altarTopY + 0.28 * S, sa * L.rAltarTop * 0.84]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.026 * S, 0.020 * S, 0.010 * S], 8, 6, {
      profile: 'd_trim', capEnds: true
    }));
    const prong = makeMesh(`shrine_cradle_prong_${i + 1}`, prongGeo, matBrass);
    animGroup.add(prong);
    prongGeo.dispose();
  }

  // 3. Floating Energy Core & Gyroscopic Rune Ring (Zeroed Pivot Hierarchy)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055 * S, bobHz: 0.65 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.coreH * 0.52],
    [L.rCore * 0.78, -L.coreH * 0.18],
    [L.rCore, L.coreH * 0.06],
    [L.rCore * 0.72, L.coreH * 0.28],
    [0, L.coreH * 0.56]
  ], 6)));
  const crystalMesh = markNamedPart(makeMesh('shrine_core_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);

  const haloMesh = makeMesh('shrine_core_halo', crystalGeo, matHalo, false);
  haloMesh.scale.set(1.24, 1.14, 1.24);
  haloMesh.userData.allowFloat = true;
  corePivot.add(haloMesh);
  crystalGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.28, 0)));
  for (const [idx, sx, sy, sz] of [[1, 1, 0.12, 0.35], [2, -1, -0.10, -0.35]]) {
    const shard = makeMesh(`shrine_core_shard_${idx}`, shardGeo, matCore, false);
    shard.scale.set(0.65, 1.6, 0.65);
    shard.position.set(sx * L.rCore * 1.48, sy * L.coreH, sz * L.rCore * 1.2);
    shard.rotation.set(0.25 * idx, 0.6 * idx, -0.3 * sx);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', corePivot, [0, 0, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ringOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.32, 0, -0.18] });

  const ringPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
  }
  const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.022 * S, 24, 8, {
    closed: true, profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
  }));
  const ringMesh = markNamedPart(makeMesh('shrine_orbital_ring', ringGeo, matBrass, false));
  ringMesh.userData.allowFloat = true;
  ringOffset.add(ringMesh);
  ringGeo.dispose();

  const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2);
    const node = makeMesh(`shrine_ring_node_${i + 1}`, nodeGeo, matCore, false);
    node.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
    node.userData.allowFloat = true;
    ringOffset.add(node);
  }
  nodeGeo.dispose();

  // 4. Configurable Peripheral Rune Obelisk Pillars (2, 3, or 4)
  const pillarAngles = L.pillarCount === 2
    ? [Math.PI * 0.5, -Math.PI * 0.5]
    : L.pillarCount === 3
      ? [2.05, -2.05, Math.PI]
      : [0.92, -0.92, 2.28, -2.28];

  const pBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.22 * S, 0.016 * S, 2, 2.3, 0.88));
  const pShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.pillarH, 0.15 * S, 0.015 * S, 2, 2.4, 0.76));
  const pCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.055 * S, 0.175 * S, 0.010 * S, 1, 2.5));
  const pCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.095 * S, 0.045 * S], [0.04 * S, 0.11 * S], [0, 0.14 * S]
  ], 4));
  const pGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));

  for (let i = 0; i < pillarAngles.length; i++) {
    const ang = pillarAngles[i];
    const px = Math.sin(ang) * L.rPillarRing;
    const pz = Math.cos(ang) * L.rPillarRing;
    const microTiltX = (rand() - 0.5) * 0.035;
    const microTiltZ = (rand() - 0.5) * 0.035;

    const pBase = makeMesh(`shrine_pillar_base_${i + 1}`, pBaseGeo, matStone);
    pBase.position.set(px, L.daisTopY + 0.06 * S, pz);
    pBase.rotation.y = ang;
    animGroup.add(pBase);

    const pShaft = markNamedPart(makeMesh(`shrine_pillar_shaft_${i + 1}`, pShaftGeo, matTrimStone));
    pShaft.position.set(px, L.daisTopY + 0.11 * S + L.pillarH * 0.5, pz);
    pShaft.rotation.set(microTiltX, ang, microTiltZ);
    animGroup.add(pShaft);

    const pCollar = makeMesh(`shrine_pillar_collar_${i + 1}`, pCollarGeo, matBrass);
    pCollar.position.set(px, L.daisTopY + 0.11 * S + L.pillarH * 0.78, pz);
    pCollar.rotation.set(microTiltX, ang, microTiltZ);
    animGroup.add(pCollar);

    const pCap = makeMesh(`shrine_pillar_cap_${i + 1}`, pCapGeo, matIron);
    pCap.position.set(px, L.daisTopY + 0.10 * S + L.pillarH, pz);
    pCap.rotation.y = ang + Math.PI / 4;
    animGroup.add(pCap);

    const pGem = makeMesh(`shrine_pillar_gem_${i + 1}`, pGemGeo, matCore, false);
    pGem.position.set(px, L.daisTopY + 0.26 * S + L.pillarH, pz);
    animGroup.add(pGem);

    // Forged bronze conduit strut anchoring each pillar into the central altar base
    makeStrutBetween(
      `shrine_conduit_${i + 1}`,
      [px * 0.88, L.daisTopY + 0.05 * S, pz * 0.88],
      [Math.sin(ang) * L.rAltarBase * 0.82, L.daisTopY + 0.05 * S, Math.cos(ang) * L.rAltarBase * 0.82],
      0.018 * S,
      matBrass,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  pBaseGeo.dispose(); pShaftGeo.dispose(); pCollarGeo.dispose(); pCapGeo.dispose(); pGemGeo.dispose();

  // 5. Optional Overhead Sanctuary Halo Arch + Skinned Ceremonial Banner (Structure Knob)
  if (L.hasHaloArch) {
    const archZ = -0.18 * S;
    const archSpanH = L.archApexY - L.archBaseY;
    const archPts = [];
    const archSteps = 16;
    for (let i = 0; i <= archSteps; i++) {
      const t = i / archSteps;
      const theta = Math.PI * (1 - t);
      const ax = Math.cos(theta) * L.rArch;
      const ay = L.archBaseY + Math.sin(theta) * archSpanH;
      archPts.push([ax, ay, archZ]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      archPts,
      [0.085 * S, 0.072 * S, 0.068 * S, 0.088 * S, 0.068 * S, 0.072 * S, 0.085 * S],
      28, 8,
      { profile: 'd_trim', aspect: 0.72, capEnds: true, normalHint: [0, 0, 1] }
    ));
    const archMesh = markNamedPart(makeMesh('shrine_halo_arch', archGeo, matStone));
    animGroup.add(archMesh);
    archGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.26 * S, 0.018 * S, 2, 2.3, 0.85));
    for (const sx of [-1, 1]) {
      const buttress = makeMesh(`shrine_arch_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matIron);
      buttress.position.set(sx * L.rArch, L.daisTopY + 0.12 * S, archZ);
      animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.13 * S, 0.14 * S], [0.13 * S, 0.14 * S], [0.09 * S, -0.12 * S], [0, -0.18 * S], [-0.09 * S, -0.12 * S]],
      0.13 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ));
    const keystone = markNamedPart(makeMesh('shrine_arch_keystone', keystoneGeo, matBrass));
    keystone.position.set(0, L.archApexY, archZ);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const apexGem = makeMesh('shrine_apex_gem', apexGemGeo, matCore, false);
    apexGem.position.set(0, L.archApexY + 0.01 * S, archZ + 0.072 * S);
    animGroup.add(apexGem);
    apexGemGeo.dispose();

    // Skinned ceremonial heraldic banner draped from the left arch shoulder (+X)
    const bannerTopY = L.archBaseY + archSpanH * 0.68;
    const bannerX = L.rArch * 0.78;
    const bannerH = Math.min(0.88 * S, archSpanH * 0.48);
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5));
    const bannerBar = makeMesh('shrine_banner_bar', barGeo, matBrass);
    bannerBar.position.set(bannerX, bannerTopY, archZ + 0.05 * S);
    animGroup.add(bannerBar);
    barGeo.dispose();

    const bannerGeo = makeSubdividedSheet(0.19 * S, bannerH, 0.012 * S, {
      segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
      curveZ: 0.04 * S, pleatAmp: 0.010 * S, pleatCount: 2, centered: false
    });
    const bannerRig = bindAutoSkinByAxis('shrine_banner', bannerGeo, matCloth, {
      boneCount: 3,
      bonePrefix: 'flag',
      axis: 'y',
      invert: true,
      pinRoot: true,
      parent: animGroup
    });
    bannerRig.group.position.set(bannerX, bannerTopY - 0.01 * S, archZ + 0.05 * S);
    bannerRig.mesh.receiveShadow = false;
    bannerGeo.dispose();
  }

  // 6. Standard Gameplay Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.stairFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.daisTopY + 0.02 * S, 0.42 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', corePivot, [0, L.coreH * 0.65, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rPlinthTop * 0.56, L.daisTopY, L.rPlinthTop * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthBase, plinthUpper], {
    name: 'col_shrine_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([altarMesh, cradleBowl], {
    name: 'col_shrine_altar',
    type: 'capsule',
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