// Asset: dungeon_mana_crystal | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center
// Stylized arcane dungeon mana crystal shrine with faceted spire, stone plinth, iron claws & rune ring.

export const meta = {
  id: 'dungeon_mana_crystal',
  name: 'Dungeon Mana Crystal',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_shrine', 'mana_source', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crystal', 'mana', 'arcane', 'shrine', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    crystal_apex: 'Top apex of the central mana spire for arcane VFX or quest signifiers',
    offering_tray: 'Front rune plinth ledge for placing potions, keys, or ritual props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_azure',
      options: ['arcane_azure', 'amethyst_void', 'emerald_leyline']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crystalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.80,
      max: 1.55,
      step: 0.05
    },
    hasRuneRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clusterTier: {
      type: 'select',
      group: 'structure',
      default: 'full',
      options: ['spire', 'cluster', 'full']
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
      label: 'Arcane Azure Shrine',
      values: { colorway: 'arcane_azure', accentColor: '', crystalHeight: 1.15, hasRuneRing: true, clusterTier: 'full', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Leyline Spire',
      values: { colorway: 'emerald_leyline', accentColor: '', crystalHeight: 0.80, hasRuneRing: false, clusterTier: 'spire', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Void Obelisk',
      values: { colorway: 'amethyst_void', accentColor: '', crystalHeight: 1.55, hasRuneRing: true, clusterTier: 'full', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Mana Surge',
      values: { colorway: 'arcane_azure', accentColor: '#00E5FF', crystalHeight: 1.25, hasRuneRing: true, clusterTier: 'cluster', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unbound Amethyst Cluster',
      values: { colorway: 'amethyst_void', accentColor: '#FF3B6B', crystalHeight: 1.00, hasRuneRing: false, clusterTier: 'cluster', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_rune_pedestal',
    'arcane_mana_potion',
    'dungeon_brazier_stand',
    'ironbound_spell_tome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_azure', 'amethyst_void', 'emerald_leyline'], 'arcane_azure');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crystalHeight = clamp(options.crystalHeight, 0.80, 1.55, 1.15);
  const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
  const clusterTier = pick(options.clusterTier, ['spire', 'cluster', 'full'], 'full');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crystalHeight, hasRuneRing, clusterTier, nightMode, scale: scaleVal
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
    arcane_azure: {
      stone: '#5E6673',
      stoneTrim: '#7A8391',
      iron: '#363D47',
      brass: '#D4A24C',
      crystal: '#2E86DE',
      core: '#00E5FF'
    },
    amethyst_void: {
      stone: '#524D5E',
      stoneTrim: '#706880',
      iron: '#312E3B',
      brass: '#C99B4E',
      crystal: '#8E44AD',
      core: '#FF3B6B'
    },
    emerald_leyline: {
      stone: '#59635D',
      stoneTrim: '#76827B',
      iron: '#333C38',
      brass: '#D4A24C',
      crystal: '#27AE60',
      core: '#5CFF9D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_azure;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthBotH = 0.16 * S;
  const plinthTopH = 0.20 * S;
  const plinthTopY = plinthBotH + plinthTopH - 0.014 * S;
  const rPlinthBot = 0.46 * S;
  const rPlinthTop = 0.36 * S;
  const rCradle = 0.25 * S;
  const spireH = crystalHeight * S;
  const rSpire = 0.18 * S;
  const collarY = 0.16 * S;
  const rCollar = rSpire * 1.12;
  const ringY = plinthTopY + spireH * 0.56;
  const rRing = Math.max(rSpire * 1.95, 0.34 * S);
  const ledgeW = 0.28 * S;
  const ledgeH = 0.12 * S;
  const ledgeD = 0.18 * S;
  const ledgeZ = rPlinthBot * 0.82;
  const ledgeTopY = ledgeH + 0.012 * S;

  const L = strictLayout({
    S, plinthBotH, plinthTopH, plinthTopY,
    rPlinthBot, rPlinthTop, rCradle,
    spireH, rSpire, collarY, rCollar,
    ringY, rRing, ledgeW, ledgeH, ledgeD, ledgeZ, ledgeTopY
  });

  const matStone = makeMat('mat_stone_base', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_rune', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matCrystal = makeMat('mat_crystal_body', 'primary_surface', {
    color: pal.crystal,
    roughness: 0.14,
    metalness: 0.20,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    emissive: pal.crystal,
    emissiveIntensity: nightMode ? 0.22 : 0.05,
    dayEmissive: pal.crystal,
    dayEmissiveIntensity: 0.05,
    nightEmissive: pal.crystal,
    nightEmissiveIntensity: 0.22
  });
  const matCore = makeMat('mat_crystal_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.10,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx + r * 0.42, cy);
    ctx2d.lineTo(cx, cy + r * 0.62);
    ctx2d.lineTo(cx - r * 0.42, cy);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.20,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_azure;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_stone_base) matByName.mat_stone_base.color.set(p.stone);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_brass_rune) matByName.mat_brass_rune.color.set(p.brass);
    if (matByName.mat_crystal_body) {
      matByName.mat_crystal_body.color.set(p.crystal);
      setDayEmissive(matByName.mat_crystal_body, p.crystal, 0.05);
      setNightEmissive(matByName.mat_crystal_body, p.crystal, 0.22);
    }
    if (matByName.mat_crystal_core) {
      matByName.mat_crystal_core.color.set(cHex);
      setDayEmissive(matByName.mat_crystal_core, cHex, 0.28);
      setNightEmissive(matByName.mat_crystal_core, cHex, 1.45);
    }
    if (matByName.mat_rune_medallion) {
      setDayEmissive(matByName.mat_rune_medallion, cHex, 0.18);
      setNightEmissive(matByName.mat_rune_medallion, cHex, 1.25);
    }
  });

  const plinthGroup = makeGroup('plinth_assembly');
  animGroup.add(plinthGroup);

  const lowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthBotH * 0.72],
    [L.rPlinthBot * 0.90, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8)));
  const lowerMesh = markNamedPart(makeMesh('plinth_lower_tier', lowerGeo, matStone));
  lowerMesh.rotation.y = Math.PI / 8;
  plinthGroup.add(lowerMesh);
  lowerGeo.dispose();

  const upperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop, 0],
    [L.rPlinthTop * 0.96, L.plinthTopH * 0.76],
    [L.rPlinthTop * 0.84, L.plinthTopH],
    [0, L.plinthTopH]
  ], 8)));
  const upperMesh = markNamedPart(makeMesh('plinth_upper_tier', upperGeo, matStoneTrim));
  upperMesh.position.set(0, L.plinthBotH - 0.014 * S, 0);
  upperMesh.rotation.y = Math.PI / 8;
  plinthGroup.add(upperMesh);
  upperGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rCradle, 0],
    [L.rCradle * 1.06, 0.045 * S],
    [L.rCradle * 0.92, 0.072 * S],
    [0, 0.072 * S]
  ], 8)));
  const cradleMesh = markNamedPart(makeMesh('plinth_cradle_rim', cradleGeo, matStone));
  cradleMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  cradleMesh.rotation.y = Math.PI / 8;
  plinthGroup.add(cradleMesh);
  cradleGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.25 * S, 0.14 * S, 0.014 * S, {
    segments: 2, smoothness: 2.4, taper: 0.76
  }));
  const buttressAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (const [idx, ang] of buttressAngles.entries()) {
    const bMesh = makeMesh(`plinth_buttress_${idx + 1}`, buttressGeo, matStoneTrim);
    const rDist = L.rPlinthTop * 0.92;
    bMesh.position.set(Math.sin(ang) * rDist, 0.125 * S, Math.cos(ang) * rDist);
    bMesh.rotation.y = ang;
    plinthGroup.add(bMesh);
  }
  buttressGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, L.ledgeH, L.ledgeD, 0.014 * S, {
    segments: 2, smoothness: 2.35, taper: 0.92
  }));
  const ledgeMesh = markNamedPart(makeMesh('plinth_offering_ledge', ledgeGeo, matStoneTrim));
  ledgeMesh.position.set(0, L.ledgeH * 0.5 + 0.008 * S, L.ledgeZ);
  plinthGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.042 * S, 0.012 * S, {
    segments: 2, smoothness: 2.4
  }));
  const frontBoss = markNamedPart(makeMesh('plinth_front_boss', bossGeo, matStone));
  frontBoss.position.set(0, L.plinthBotH + L.plinthTopH * 0.44, L.rPlinthTop * 0.91);
  plinthGroup.add(frontBoss);
  bossGeo.dispose();

  mountSurfaceDecal('plinth_front_medallion', frontBoss, matRuneDecal, [0.125 * S, 0.125 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  const backPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0.075 * S], [0.08 * S, 0.075 * S], [0.062 * S, -0.065 * S], [0, -0.095 * S], [-0.062 * S, -0.065 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const backPlate = markNamedPart(makeMesh('plinth_back_plate', backPlateGeo, matIron));
  backPlate.position.set(0, L.plinthBotH + L.plinthTopH * 0.42, -(L.rPlinthTop * 0.91));
  plinthGroup.add(backPlate);
  backPlateGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [bIdx, bx] of [-0.045 * S, 0.045 * S].entries()) {
    const bolt = makeMesh(`plinth_back_bolt_${bIdx + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, L.plinthBotH + L.plinthTopH * 0.56, -(L.rPlinthTop * 0.95));
    plinthGroup.add(bolt);
  }
  boltGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthTopY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.02 * S],
    [L.rSpire * 0.78, -0.02 * S],
    [L.rSpire * 1.04, L.spireH * 0.24],
    [L.rSpire * 0.92, L.spireH * 0.68],
    [L.rSpire * 0.46, L.spireH * 0.88],
    [0, L.spireH]
  ], 6)));
  const spireMesh = markNamedPart(makeMesh('crystal_hero_spire', spireGeo, matCrystal));
  spireMesh.rotation.y = Math.PI / 6;
  corePivot.add(spireMesh);
  spireGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.02, 0],
    [L.rCollar * 1.08, 0.036 * S],
    [L.rCollar * 1.04, 0.088 * S],
    [L.rCollar * 0.96, 0.112 * S],
    [0, 0.112 * S]
  ], 6)));
  const collarMesh = markNamedPart(makeMesh('crystal_brass_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.collarY, 0);
  collarMesh.rotation.y = Math.PI / 6;
  corePivot.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const gemNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const rPos = L.rCollar * 0.94;
    const rivet = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matIron);
    rivet.position.set(Math.sin(a) * rPos, L.collarY + 0.056 * S, Math.cos(a) * rPos);
    corePivot.add(rivet);

    if (i % 2 === 0) {
      const gem = makeMesh(`collar_mana_gem_${i / 2 + 1}`, gemNodeGeo, matCore, false);
      const aMid = a + Math.PI / 6;
      gem.position.set(Math.sin(aMid) * (L.rCollar * 1.02), L.collarY + 0.056 * S, Math.cos(aMid) * (L.rCollar * 1.02));
      gem.rotation.y = aMid;
      corePivot.add(gem);
    }
  }
  rivetGeo.dispose();
  gemNodeGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.038 * S, 0.08 * S],
    [0.032 * S, 0.20 * S],
    [0, 0.28 * S]
  ], 4)));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const inlay = makeMesh(`crystal_heart_inlay_${tag}`, inlayGeo, matCore, false);
    inlay.position.set(0, L.spireH * 0.34, sz * (L.rSpire * 0.88));
    inlay.scale.set(1.0, 1.0, 0.45);
    corePivot.add(inlay);
  }
  inlayGeo.dispose();

  if (clusterTier === 'cluster' || clusterTier === 'full') {
    const shardSpecs = [
      { ang: 0.42, h: L.spireH * 0.56, r: L.rSpire * 0.56, tilt: 0.28, dist: L.rSpire * 0.96 },
      { ang: 2.05, h: L.spireH * 0.48, r: L.rSpire * 0.50, tilt: 0.34, dist: L.rSpire * 0.94 },
      { ang: 3.68, h: L.spireH * 0.52, r: L.rSpire * 0.54, tilt: 0.30, dist: L.rSpire * 0.95 },
      { ang: 5.20, h: L.spireH * 0.42, r: L.rSpire * 0.46, tilt: 0.38, dist: L.rSpire * 0.92 }
    ];
    for (const [sIdx, sp] of shardSpecs.entries()) {
      const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.04 * S],
        [sp.r * 0.82, -0.04 * S],
        [sp.r * 1.0, sp.h * 0.30],
        [sp.r * 0.78, sp.h * 0.76],
        [0, sp.h]
      ], 6)));
      const sMesh = makeMesh(`crystal_cluster_shard_${sIdx + 1}`, sGeo, matCrystal);
      const jitter = (rand() - 0.5) * 0.06;
      sMesh.position.set(Math.sin(sp.ang) * sp.dist, -0.015 * S, Math.cos(sp.ang) * sp.dist);
      sMesh.rotation.set(Math.cos(sp.ang) * (sp.tilt + jitter), sp.ang, -Math.sin(sp.ang) * (sp.tilt + jitter));
      corePivot.add(sMesh);
      sGeo.dispose();
    }
  }

  if (clusterTier === 'full') {
    const splinterSpecs = [
      { ang: 1.18, h: L.spireH * 0.30, r: L.rSpire * 0.34, tilt: 0.46, dist: L.rSpire * 1.12 },
      { ang: 2.86, h: L.spireH * 0.27, r: L.rSpire * 0.32, tilt: 0.48, dist: L.rSpire * 1.10 },
      { ang: 4.55, h: L.spireH * 0.32, r: L.rSpire * 0.35, tilt: 0.44, dist: L.rSpire * 1.12 }
    ];
    for (const [pIdx, sp] of splinterSpecs.entries()) {
      const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.03 * S],
        [sp.r * 0.85, -0.03 * S],
        [sp.r * 0.92, sp.h * 0.62],
        [0, sp.h]
      ], 6)));
      const pMesh = makeMesh(`crystal_splinter_${pIdx + 1}`, pGeo, matCrystal);
      pMesh.position.set(Math.sin(sp.ang) * sp.dist, -0.01 * S, Math.cos(sp.ang) * sp.dist);
      pMesh.rotation.set(Math.cos(sp.ang) * sp.tilt, sp.ang, -Math.sin(sp.ang) * sp.tilt);
      corePivot.add(pMesh);
      pGeo.dispose();
    }

    for (const [cIdx, ang] of buttressAngles.entries()) {
      const sx = Math.sin(ang);
      const cz = Math.cos(ang);
      const rBot = L.rPlinthTop * 0.88;
      const rMid = L.rPlinthTop * 0.78;
      const rTop = L.rCollar * 0.98;
      const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [sx * rBot, L.plinthTopY - 0.14 * S, cz * rBot],
        [sx * rMid, L.plinthTopY + 0.04 * S, cz * rMid],
        [sx * (rTop + 0.04 * S), L.plinthTopY + L.collarY + 0.03 * S, cz * (rTop + 0.04 * S)],
        [sx * (rTop - 0.015 * S), L.plinthTopY + L.collarY + 0.075 * S, cz * (rTop - 0.015 * S)]
      ], [0.022 * S, 0.019 * S, 0.015 * S, 0.010 * S], 10, 6, { profile: 'rect', capEnds: true }));
      const clawMesh = makeMesh(`iron_retaining_claw_${cIdx + 1}`, clawGeo, matIron);
      plinthGroup.add(clawMesh);
      clawGeo.dispose();
    }
  }

  if (hasRuneRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_pivot', animGroup, [0, L.ringY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.6 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.16, 0, -0.10] });

    const ringOuterPts = [];
    const ringInnerPts = [];
    const ringSegs = 12;
    const rOut = L.rRing + 0.032 * S;
    const rIn = L.rRing - 0.022 * S;
    for (let i = 0; i < ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      ringOuterPts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
      ringInnerPts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringOuterPts, 0.024 * S, 0.005 * S, {
      axis: 'y', bevelSegments: 1, holes: [ringInnerPts]
    }));
    const ringMesh = markNamedPart(makeMesh('arcane_rune_ring', ringGeo, matBrass));
    ringMesh.userData.allowFloat = true;
    ringOffset.add(ringMesh);
    ringGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const stud = makeMesh(`ring_rune_node_${i + 1}`, studGeo, matCore, false);
      stud.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
      stud.userData.allowFloat = true;
      ringOffset.add(stud);
    }
    studGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.055 * S],
      [0.028 * S, 0],
      [0, 0.075 * S]
    ], 5)));
    for (const [mIdx, ang, dy] of [[1, Math.PI * 0.25, 0.11 * S], [2, Math.PI * 1.25, -0.09 * S]]) {
      const mote = makeMesh(`floating_mana_mote_${mIdx}`, moteGeo, matCrystal);
      mote.position.set(Math.cos(ang) * (L.rRing * 1.06), dy, Math.sin(ang) * (L.rRing * 1.06));
      mote.rotation.set(0.18 * mIdx, ang, -0.14);
      mote.userData.allowFloat = true;
      ringOffset.add(mote);
    }
    moteGeo.dispose();
  }

  addSocket('crystal_apex', corePivot, [0, L.spireH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('offering_tray', animGroup, [0, L.ledgeTopY, L.ledgeZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_crystal_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(corePivot, {
    name: 'col_crystal_spire',
    type: 'capsule',
    parentNode: corePivot,
    axis: 'y',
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