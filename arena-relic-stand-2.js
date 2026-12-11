// Asset: arena_relic_stand | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Ceremonial arena relic pedestal with fluted stone column, gilded cradle prongs, optional flanking braziers, and levitating core_pivot relic.

export const meta = {
  id: 'arena_relic_stand',
  name: 'Arena Relic Stand',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'objective_stand', 'relic_pedestal', 'glowing_core', 'customizable_colorway'],
  sceneTags: ['arena', 'relic', 'stand', 'pedestal', 'shrine', 'objective', 'trigger', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Relic cradle center at top of stand for mounting custom arena relics, orbs, or trophies',
    slot_1: 'Front plinth offering ledge for secondary arena buffs or small ritual props',
    slot_2: 'Upper arcane crown point for capture beams or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_marble',
      options: ['gilded_marble', 'obsidian_forge', 'jade_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasRelicOrb: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideBraziers: {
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
      label: 'Gilded Arena Relic Stand',
      values: { colorway: 'gilded_marble', accentColor: '', standHeight: 1.28, hasRelicOrb: true, hasSideBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Obsidian Plinth',
      values: { colorway: 'obsidian_forge', accentColor: '', standHeight: 0.95, hasRelicOrb: false, hasSideBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Shrine',
      values: { colorway: 'gilded_marble', accentColor: '#FF9E2C', standHeight: 1.65, hasRelicOrb: true, hasSideBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Relic',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', standHeight: 1.35, hasRelicOrb: true, hasSideBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Jade Sanctum Pedestal',
      values: { colorway: 'jade_sanctum', accentColor: '#FF3B6B', standHeight: 1.15, hasRelicOrb: true, hasSideBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_capture_banner',
    'arcane_rune_brazier',
    'champion_relic_orb',
    'colosseum_barrier_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_marble', 'obsidian_forge', 'jade_sanctum'], 'gilded_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.95, 1.65, 1.28);
  const hasRelicOrb = options.hasRelicOrb !== undefined ? Boolean(options.hasRelicOrb) : true;
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasRelicOrb, hasSideBraziers, nightMode, scale: scaleVal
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
    gilded_marble:  { stone: '#CFC8BC', stoneDark: '#6A717D', metal: '#D4A24C', iron: '#3A414A', cloth: '#B83242', core: '#00E5FF' },
    obsidian_forge: { stone: '#4B525E', stoneDark: '#2C313A', metal: '#C98A42', iron: '#232830', cloth: '#7A283B', core: '#FF9E2C' },
    jade_sanctum:   { stone: '#7C968B', stoneDark: '#475D56', metal: '#DFB45A', iron: '#313E3B', cloth: '#2F6FD6', core: '#38F2B2' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_marble;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthH1 = 0.11 * S;
  const plinthH2 = 0.085 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const cradleH = 0.19 * S;
  const cradleBaseY = Math.max(plinthTopY + 0.34 * S, totalH - cradleH - (hasRelicOrb ? 0.24 * S : 0.04 * S));
  const colH = cradleBaseY - plinthTopY;
  const cradleTopY = cradleBaseY + cradleH;
  const cradleSeatY = cradleTopY - 0.025 * S;
  const relicCenterY = cradleTopY + 0.155 * S;
  const rPlinthBase = 0.48 * S;
  const rPlinthMid = 0.37 * S;
  const rColBase = 0.24 * S;
  const rColWaist = 0.165 * S;
  const rColTop = 0.23 * S;
  const rCradleTop = 0.285 * S;
  const rRelic = 0.115 * S;
  const frontLedgeZ = rPlinthBase * 0.86;
  const brazierX = 0.44 * S;
  const brazierY = cradleBaseY - 0.02 * S;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY, cradleH, cradleBaseY, colH,
    cradleTopY, cradleSeatY, relicCenterY,
    rPlinthBase, rPlinthMid, rColBase, rColWaist, rColTop, rCradleTop, rRelic,
    frontLedgeZ, brazierX, brazierY,
    hasRelicOrb, hasSideBraziers
  });

  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.84, roleProfile.roughnessLadder.primary),
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_stand_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.88,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCloth = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_relic_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_relic_aura_glass', 'glass_clear', {
    color: coreHex,
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_marble;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_stone_dark) matByName.mat_stand_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.metal);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.cloth);
    if (matByName.mat_relic_aura_glass) matByName.mat_relic_aura_glass.color.set(cHex);
    if (matByName.mat_relic_core) {
      matByName.mat_relic_core.color.set(cHex);
      setDayEmissive(matByName.mat_relic_core, cHex, 0.26);
      setNightEmissive(matByName.mat_relic_core, cHex, 1.45);
    }
  });

  const makeOctPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // Tier 1: Octagonal stepped plinth base
  const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinthBase), L.plinthH1, 0.014 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  const plinth1Mesh = markNamedPart(makeMesh('stand_plinth_base', plinth1Geo, matStone));
  plinth1Mesh.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinthMid), L.plinthH2 + 0.01 * S, 0.012 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const plinth2Mesh = markNamedPart(makeMesh('stand_plinth_tier', plinth2Geo, matStoneDark));
  plinth2Mesh.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.005 * S, 0);
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  const frontLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.plinthH1 * 0.78, 0.14 * S, 0.014 * S, 2, 2.4));
  const frontLedge = markNamedPart(makeMesh('stand_front_ledge', frontLedgeGeo, matStoneDark));
  frontLedge.position.set(0, L.plinthH1 * 0.39, L.frontLedgeZ);
  animGroup.add(frontLedge);
  frontLedgeGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.plinthH1 * 0.92, 0.11 * S, 0.012 * S, 1, 2.6));
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI / 2);
    const cx = Math.cos(ang) * (L.rPlinthBase * 0.88);
    const cz = Math.sin(ang) * (L.rPlinthBase * 0.88);
    const cl = makeMesh(`plinth_clamp_${i + 1}`, clampGeo, matIron);
    cl.position.set(cx, L.plinthH1 * 0.50, cz);
    cl.rotation.y = -ang + Math.PI / 2;
    animGroup.add(cl);

    const bolt = makeMesh(`plinth_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * (L.rPlinthBase * 0.92), L.plinthH1 * 0.96, Math.sin(ang) * (L.rPlinthBase * 0.92));
    animGroup.add(bolt);
  }
  clampGeo.dispose();

  // Tier 2: Sculpted column pedestal + ribs + rune tablets + front/back emblems
  const colProfile = [
    [0, 0],
    [L.rColBase * 1.12, 0],
    [L.rColBase * 1.10, 0.045 * S],
    [L.rColBase * 0.92, 0.095 * S],
    [L.rColWaist * 1.06, L.colH * 0.28],
    [L.rColWaist, L.colH * 0.52],
    [L.rColWaist * 1.08, L.colH * 0.76],
    [L.rColTop * 0.96, L.colH * 0.90],
    [L.rColTop * 1.08, L.colH],
    [0, L.colH]
  ];
  const colGeo = makeLatheProfile(colProfile, lodSeg(16, 10));
  const colMesh = markNamedPart(makeMesh('stand_column_body', colGeo, matStone));
  colMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const ribR = 0.022 * S;
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI / 2) + Math.PI / 4;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const ribPts = [
      [cosA * (L.rColBase * 1.04), L.plinthTopY + 0.01 * S, sinA * (L.rColBase * 1.04)],
      [cosA * (L.rColWaist * 1.03), L.plinthTopY + L.colH * 0.34, sinA * (L.rColWaist * 1.03)],
      [cosA * (L.rColWaist * 0.98), L.plinthTopY + L.colH * 0.56, sinA * (L.rColWaist * 0.98)],
      [cosA * (L.rColTop * 1.01), L.cradleBaseY - 0.01 * S, sinA * (L.rColTop * 1.01)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [ribR * 1.15, ribR * 0.92, ribR * 0.92, ribR * 1.18], 10, 6, {
      profile: 'd_trim', normalHint: [cosA, 0, sinA]
    });
    animGroup.add(makeMesh(`column_brass_rib_${i + 1}`, ribGeo, matMetal));
    ribGeo.dispose();
  }

  const tabletW = 0.145 * S;
  const tabletH = Math.min(0.26 * S, L.colH * 0.50);
  const tabletD = 0.042 * S;
  const runeCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const tabletDirs = [
    ['front', 0, 0, L.rColWaist + 0.014 * S, 0],
    ['back', 0, 0, -(L.rColWaist + 0.014 * S), Math.PI],
    ['left', L.rColWaist + 0.014 * S, 0, 0, Math.PI / 2],
    ['right', -(L.rColWaist + 0.014 * S), 0, 0, -Math.PI / 2]
  ];
  const tabletY = L.plinthTopY + L.colH * 0.52;
  for (const [dirTag, tx, , tz, ry] of tabletDirs) {
    const tabGeo = makeRecessedPanel(tabletW, tabletH, tabletD, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
    const tabMesh = makeMesh(`column_rune_tablet_${dirTag}`, tabGeo, matStoneDark);
    tabMesh.position.set(tx, tabletY, tz);
    tabMesh.rotation.y = ry;
    animGroup.add(tabMesh);
    tabGeo.dispose();

    const runeMesh = makeMesh(`column_rune_gem_${dirTag}`, runeCrystalGeo, matCore, false);
    const outX = Math.sin(ry) * (tabletD * 0.35);
    const outZ = Math.cos(ry) * (tabletD * 0.35);
    runeMesh.position.set(tx + outX, tabletY, tz + outZ);
    runeMesh.scale.set(0.72, 1.55, 0.55);
    runeMesh.rotation.y = ry;
    animGroup.add(runeMesh);
  }
  runeCrystalGeo.dispose();

  // Front circular brass medallion boss + 256px circular crest decal
  const rBoss = 0.088 * S;
  const bossProfile = [
    [0, 0],
    [rBoss * 1.06, 0],
    [rBoss * 1.02, 0.018 * S],
    [rBoss * 0.92, 0.028 * S],
    [0, 0.028 * S]
  ];
  const bossGeo = makeLatheProfile(bossProfile, 16);
  const frontBoss = markNamedPart(makeMesh('stand_front_medallion', bossGeo, matMetal));
  frontBoss.rotation.x = Math.PI / 2;
  frontBoss.position.set(0, L.plinthTopY + L.colH * 0.19, L.rColBase * 0.92);
  animGroup.add(frontBoss);

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#2B2418';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F7D97E';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.58);
    ctx2d.lineTo(cx + rad * 0.42, cy + rad * 0.10);
    ctx2d.lineTo(cx, cy + rad * 0.56);
    ctx2d.lineTo(cx - rad * 0.42, cy + rad * 0.10);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE8A3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', cx, cy + 2, rad * 1.25);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('stand_front_crest_decal', frontBoss, matCrestDecal, [rBoss * 1.56, rBoss * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back seal plate so back_34 has crisp hardware detailing
  const backSeal = makeMesh('stand_back_seal', bossGeo, matIron);
  backSeal.rotation.x = -Math.PI / 2;
  backSeal.position.set(0, L.plinthTopY + L.colH * 0.19, -(L.rColBase * 0.92));
  animGroup.add(backSeal);
  bossGeo.dispose();

  // Tier 3: Crown capital bowl, velvet cushion, brass collar & 4 retention prongs
  const cradleProfile = [
    [0, 0],
    [L.rColTop * 0.96, 0],
    [L.rCradleTop * 0.88, L.cradleH * 0.32],
    [L.rCradleTop * 1.04, L.cradleH * 0.68],
    [L.rCradleTop, L.cradleH],
    [L.rCradleTop * 0.76, L.cradleH],
    [L.rCradleTop * 0.64, L.cradleH * 0.64],
    [0, L.cradleH * 0.58]
  ];
  const cradleGeo = makeLatheProfile(cradleProfile, lodSeg(16, 10));
  const cradleMesh = markNamedPart(makeMesh('stand_cradle_bowl', cradleGeo, matStone));
  cradleMesh.position.set(0, L.cradleBaseY - 0.015 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(L.rCradleTop * 1.02, 0.022 * S, 8, lodSeg(24, 14));
  const crownRing = markNamedPart(makeMesh('stand_crown_collar', crownRingGeo, matMetal));
  crownRing.rotation.x = Math.PI / 2;
  crownRing.position.set(0, L.cradleBaseY + L.cradleH * 0.66, 0);
  animGroup.add(crownRing);
  crownRingGeo.dispose();

  const cushionGeo = makeSmoothBlob(L.rCradleTop * 0.62, {
    wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.5, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const cushionMesh = markNamedPart(makeMesh('stand_velvet_cushion', cushionGeo, matCloth));
  cushionMesh.position.set(0, L.cradleBaseY + L.cradleH * 0.68, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const prongTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI / 2) + Math.PI / 4;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const prongPts = [
      [c * (L.rCradleTop * 0.84), L.cradleBaseY + L.cradleH * 0.58, s * (L.rCradleTop * 0.84)],
      [c * (L.rCradleTop * 1.12), L.cradleTopY + 0.055 * S, s * (L.rCradleTop * 1.12)],
      [c * (L.rCradleTop * 0.98), L.cradleTopY + 0.16 * S, s * (L.rCradleTop * 0.98)],
      [c * (L.rCradleTop * 0.72), L.cradleTopY + 0.22 * S, s * (L.rCradleTop * 0.72)]
    ];
    const prongGeo = makeTaperedTube(prongPts, [0.024 * S, 0.020 * S, 0.015 * S, 0.010 * S], 10, 6);
    animGroup.add(makeMesh(`stand_cradle_prong_${i + 1}`, prongGeo, matMetal));
    prongGeo.dispose();

    const tip = makeMesh(`stand_prong_tip_${i + 1}`, prongTipGeo, matMetal);
    tip.position.set(c * (L.rCradleTop * 0.72), L.cradleTopY + 0.22 * S, s * (L.rCradleTop * 0.72));
    animGroup.add(tip);

    const rimBolt = makeMesh(`crown_rivet_${i + 1}`, boltGeo, matMetal);
    rimBolt.position.set(c * (L.rCradleTop * 1.04), L.cradleBaseY + L.cradleH * 0.66, s * (L.rCradleTop * 1.04));
    animGroup.add(rimBolt);
  }
  prongTipGeo.dispose();
  boltGeo.dispose();

  // Tier 4: Optional flanking arena braziers (hasSideBraziers)
  if (L.hasSideBraziers) {
    const rBowl = 0.105 * S;
    const bowlH = 0.095 * S;
    const bowlProfile = [
      [0, -0.035 * S],
      [0.022 * S, 0],
      [rBowl * 0.82, bowlH * 0.45],
      [rBowl, bowlH],
      [rBowl * 0.80, bowlH],
      [rBowl * 0.56, bowlH * 0.42],
      [0, bowlH * 0.38]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, 12);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const armPts = [
        [sx * (L.rColTop * 0.75), L.brazierY - 0.16 * S, 0],
        [sx * (L.brazierX * 0.78), L.brazierY - 0.10 * S, 0],
        [sx * L.brazierX, L.brazierY, 0]
      ];
      const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.019 * S, 0.016 * S], 10, 6);
      animGroup.add(makeMesh(`brazier_arm_${sideTag}`, armGeo, matIron));
      armGeo.dispose();

      makeStrutBetween(
        `brazier_brace_${sideTag}`,
        [sx * (L.rColWaist * 0.82), L.brazierY - 0.28 * S, 0],
        [sx * (L.brazierX * 0.88), L.brazierY - 0.02 * S, 0],
        [0.014 * S, 0.012 * S],
        matMetal,
        { embed: 0.02 * S, parent: animGroup }
      );

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${sideTag}`, bowlGeo, matIron));
      bowl.position.set(sx * L.brazierX, L.brazierY, 0);
      animGroup.add(bowl);

      const ember = makeMesh(`brazier_ember_${sideTag}`, emberGeo, matCore, false);
      ember.position.set(sx * L.brazierX, L.brazierY + bowlH * 0.88, 0);
      ember.scale.set(0.85, 1.35, 0.85);
      ember.rotation.y = sx * 0.4;
      animGroup.add(ember);
    }
    bowlGeo.dispose();
    emberGeo.dispose();
  }

  // Tier 5: Optional levitating arena relic & orbiting astrolabe rings (hasRelicOrb)
  if (L.hasRelicOrb) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.relicCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.8 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rRelic, 0)));
    const coreMesh = markNamedPart(makeMesh('relic_core_crystal', coreGeo, matCore, false));
    coreMesh.scale.set(0.86, 1.28, 0.86);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const auraGeo = new THREE.OctahedronGeometry(L.rRelic * 1.18, 1);
    const auraMesh = makeMesh('relic_core_aura', auraGeo, matGlass, false);
    auraMesh.scale.set(0.92, 1.26, 0.92);
    auraMesh.userData.allowFloat = true;
    corePivot.add(auraMesh);
    auraGeo.dispose();

    const rRing = L.rRelic * 1.48;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.012 * S, 8, lodSeg(24, 14));
    const ringA = markNamedPart(makeMesh('relic_gimbal_ring_a', ringGeo, matMetal));
    ringA.rotation.set(0.52, 0.35, 0);
    ringA.userData.allowFloat = true;
    corePivot.add(ringA);

    const ringB = markNamedPart(makeMesh('relic_gimbal_ring_b', ringGeo, matMetal));
    ringB.rotation.set(-0.52, -0.35, Math.PI / 2);
    ringB.userData.allowFloat = true;
    corePivot.add(ringB);
    ringGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = i * (Math.PI / 2);
      const stud = makeMesh(`relic_ring_stud_${i + 1}`, studGeo, matCore, false);
      stud.position.set(Math.cos(a) * rRing, 0, Math.sin(a) * rRing);
      stud.userData.allowFloat = true;
      ringA.add(stud);
    }
    studGeo.dispose();
  }

  // Standard sockets & analytical physics collider
  addSocket('top_stack', animGroup, [0, L.cradleSeatY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH1 * 0.78, L.frontLedgeZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.relicCenterY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_relic_stand',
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