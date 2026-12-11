// Asset: ancient_runestone | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing carved arcane runestone monolith on stepped octagonal plinth with glowing rune tablets, offering altar & hovering core crystal.
// Archetype: interactive_prop | Rig: static_diorama (core_pivot energy_core) | Align: bottom-only

export const meta = {
  id: 'ancient_runestone',
  name: 'Ancient Runestone',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.90,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'waypoint_trigger', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['dungeon', 'runestone', 'monolith', 'arcane', 'rune', 'magic', 'shrine', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex crown anchor above the hovering crystal for beacon or status VFX',
    slot_1: 'Front stone offering ledge for quest relics, candles, or small pickups',
    slot_2: 'Left plinth terrace for decorative props or runic trinkets',
    slot_3: 'Right plinth terrace for decorative props or runic trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'obsidian_crypt', 'sandstone_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.75,
      max: 3.05,
      step: 0.10
    },
    hasRunicRing: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Granite Runestone',
      values: { colorway: 'mossy_granite', accentColor: '', stoneHeight: 2.35, hasRunicRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desert Waystone',
      values: { colorway: 'sandstone_relic', accentColor: '', stoneHeight: 1.75, hasRunicRing: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Obelisk',
      values: { colorway: 'obsidian_crypt', accentColor: '', stoneHeight: 3.05, hasRunicRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Monolith',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', stoneHeight: 2.45, hasRunicRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Weathered Stele',
      values: { colorway: 'mossy_granite', accentColor: '#FF9E2C', stoneHeight: 2.65, hasRunicRing: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_offering_brazier',
    'dungeon_teleport_pad',
    'carved_stone_lantern',
    'mossy_waystone_marker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_crypt', 'sandstone_relic'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneHeight = clamp(options.stoneHeight, 1.75, 3.05, 2.35);
  const hasRunicRing = options.hasRunicRing !== undefined ? Boolean(options.hasRunicRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneHeight, hasRunicRing, nightMode, scale: scaleVal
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
    mossy_granite:   { stone: '#76808C', stoneDark: '#505863', moss: '#4C8B48', iron: '#3A414A', brass: '#D4A24C', rune: '#00E5FF' },
    obsidian_crypt:  { stone: '#464C59', stoneDark: '#2E333E', moss: '#3B6E5C', iron: '#2C313A', brass: '#C89B54', rune: '#FF3B6B' },
    sandstone_relic: { stone: '#C8A97E', stoneDark: '#9A7C55', moss: '#738C45', iron: '#4B433B', brass: '#E0AC48', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rPlinth1 = 0.76 * S;
  const plinthH1 = 0.17 * S;
  const rPlinth2 = 0.54 * S;
  const plinthH2 = 0.15 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const monolithW = 0.68 * S;
  const monolithD = 0.34 * S;
  const monolithH = (stoneHeight - 0.56) * S;
  const monolithBaseY = plinthTopY - 0.02 * S;
  const monolithTopY = monolithBaseY + monolithH;
  const collarH = 0.16 * S;
  const rCore = 0.115 * S;
  const coreY = monolithTopY + rCore + 0.13 * S;
  const rHalo = 0.25 * S;
  const altarW = 0.38 * S;
  const altarH = 0.14 * S;
  const altarD = 0.28 * S;
  const altarZ = rPlinth2 * 0.72;
  const altarTopY = plinthTopY + altarH;
  const rBowl = 0.088 * S;

  const L = strictLayout({
    S,
    rPlinth1, plinthH1, rPlinth2, plinthH2, plinthTopY,
    monolithW, monolithD, monolithH, monolithBaseY, monolithTopY,
    collarH, rCore, coreY, rHalo,
    altarW, altarH, altarD, altarZ, altarTopY, rBowl,
    hasRunicRing: hasRunicRing ? 1 : 0
  });

  const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_rune_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matMoss = makeMat('mat_rune_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matIron = makeMat('mat_rune_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawRuneGlyph = (ctx2d, w, h, glyphHex, isFront) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(20, 24, 30, 0.55)';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = glyphHex;
    ctx2d.lineWidth = 11;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    const cx = w * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, h * 0.12);
    ctx2d.lineTo(cx, h * 0.88);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, h * 0.36, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    if (isFront) {
      ctx2d.moveTo(cx - w * 0.24, h * 0.22);
      ctx2d.lineTo(cx, h * 0.14);
      ctx2d.lineTo(cx + w * 0.24, h * 0.22);
      ctx2d.moveTo(cx - w * 0.22, h * 0.56);
      ctx2d.lineTo(cx, h * 0.44);
      ctx2d.lineTo(cx + w * 0.22, h * 0.56);
      ctx2d.moveTo(cx - w * 0.18, h * 0.74);
      ctx2d.lineTo(cx, h * 0.64);
      ctx2d.lineTo(cx + w * 0.18, h * 0.74);
    } else {
      ctx2d.moveTo(cx - w * 0.22, h * 0.28);
      ctx2d.lineTo(cx + w * 0.22, h * 0.44);
      ctx2d.moveTo(cx + w * 0.22, h * 0.28);
      ctx2d.lineTo(cx - w * 0.22, h * 0.44);
      ctx2d.moveTo(cx - w * 0.18, h * 0.68);
      ctx2d.lineTo(cx, h * 0.82);
      ctx2d.lineTo(cx + w * 0.18, h * 0.68);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    for (const py of [0.12, 0.36, 0.64, 0.88]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, h * py, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }
  };

  const matRuneDecalFront = makeCanvasDecal('mat_rune_decal_front', (ctx2d, w, h) => {
    drawRuneGlyph(ctx2d, w, h, runeHex, true);
  }, {
    width: 256,
    height: 512,
    roughness: 0.22,
    metalness: 0.10,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.26,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matRuneDecalBack = makeCanvasDecal('mat_rune_decal_back', (ctx2d, w, h) => {
    drawRuneGlyph(ctx2d, w, h, runeHex, false);
  }, {
    width: 256,
    height: 512,
    roughness: 0.22,
    metalness: 0.10,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
    if (matByName.mat_rune_stone_dark) matByName.mat_rune_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_rune_moss) matByName.mat_rune_moss.color.set(p.moss);
    if (matByName.mat_rune_iron) matByName.mat_rune_iron.color.set(p.iron);
    if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_rune_core, gHex, 0.28);
      setNightEmissive(matByName.mat_rune_core, gHex, 1.45);
    }
    if (matByName.mat_rune_decal_front) {
      setDayEmissive(matByName.mat_rune_decal_front, gHex, 0.26);
      setNightEmissive(matByName.mat_rune_decal_front, gHex, 1.35);
    }
    if (matByName.mat_rune_decal_back) {
      setDayEmissive(matByName.mat_rune_decal_back, gHex, 0.22);
      setNightEmissive(matByName.mat_rune_decal_back, gHex, 1.25);
    }
  });

  const makeOctagon = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagon(L.rPlinth1), L.plinthH1, 0.022 * S,
    { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2 }
  ), 0.10);
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinth1Geo, matStoneDark));
  plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthBase);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagon(L.rPlinth2), L.plinthH2 + 0.02 * S, 0.018 * S,
    { axis: 'y', cornerRadius: 0.032 * S, bevelSegments: 2 }
  ), 0.10);
  const plinthUpper = markNamedPart(makeMesh('plinth_upper', plinth2Geo, matStone));
  plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.01 * S, 0);
  animGroup.add(plinthUpper);
  plinth2Geo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.monolithW * 1.14, L.collarH, L.monolithD * 1.36, 0.028 * S,
    { segments: 2, smoothness: 2.35, taper: 0.88 }
  ), 0.10);
  const monolithCollar = markNamedPart(makeMesh('monolith_collar', collarGeo, matStoneDark));
  monolithCollar.position.set(0, L.plinthTopY + L.collarH * 0.5 - 0.018 * S, 0);
  animGroup.add(monolithCollar);
  collarGeo.dispose();

  const halfW = L.monolithW * 0.5;
  const stelePts = [
    [-halfW * 0.96, 0],
    [halfW * 0.96, 0],
    [halfW * 0.90, L.monolithH * 0.56],
    [halfW * 0.72, L.monolithH * 0.78],
    [halfW * 0.52, L.monolithH * 0.88],
    [halfW * 0.16, L.monolithH * 0.96],
    [-halfW * 0.08, L.monolithH],
    [-halfW * 0.44, L.monolithH * 0.92],
    [-halfW * 0.84, L.monolithH * 0.72],
    [-halfW * 0.94, L.monolithH * 0.36]
  ];
  const monolithGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    stelePts, L.monolithD, 0.042 * S,
    { axis: 'z', cornerRadius: 0.038 * S, bevelSegments: 2 }
  ), 0.12);
  const monolithMesh = markNamedPart(makeMesh('runestone_monolith', monolithGeo, matStone));
  monolithMesh.position.set(0, L.monolithBaseY, 0);
  animGroup.add(monolithMesh);
  monolithGeo.dispose();

  const tabletW = L.monolithW * 0.62;
  const tabletH = L.monolithH * 0.62;
  const tabletD = 0.036 * S;
  const tabletY = L.monolithBaseY + L.monolithH * 0.46;
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    tabletW, tabletH, tabletD, 0.010 * S,
    { segments: 1, smoothness: 2.6, flatZ: true }
  ), 0.08);

  const tabletFront = markNamedPart(makeMesh('rune_tablet_front', tabletGeo, matStoneDark));
  tabletFront.position.set(0, tabletY, L.monolithD * 0.5 + tabletD * 0.36);
  animGroup.add(tabletFront);

  const tabletBack = markNamedPart(makeMesh('rune_tablet_back', tabletGeo, matStoneDark));
  tabletBack.position.set(0, tabletY, -(L.monolithD * 0.5 + tabletD * 0.36));
  animGroup.add(tabletBack);
  tabletGeo.dispose();

  mountSurfaceDecal('rune_decal_front', tabletFront, matRuneDecalFront, [tabletW * 0.84, tabletH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('rune_decal_back', tabletBack, matRuneDecalBack, [tabletW * 0.84, tabletH * 0.88], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bandLowY = L.monolithBaseY + L.monolithH * 0.16;
  const bandHighY = L.monolithBaseY + L.monolithH * 0.72;
  const bandLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.monolithW * 1.02, 0.068 * S, L.monolithD * 1.12, 0.014 * S, 1, 2.8
  ), 0.10);
  const bandLow = markNamedPart(makeMesh('monolith_band_low', bandLowGeo, matIron));
  bandLow.position.set(0, bandLowY, 0);
  animGroup.add(bandLow);
  bandLowGeo.dispose();

  const bandHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.monolithW * 0.86, 0.058 * S, L.monolithD * 1.10, 0.012 * S, 1, 2.8
  ), 0.10);
  const bandHigh = markNamedPart(makeMesh('monolith_band_high', bandHighGeo, matIron));
  bandHigh.position.set(-0.02 * S, bandHighY, 0);
  bandHigh.rotation.z = 0.04;
  animGroup.add(bandHigh);
  bandHighGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const [ri, rx, ry, rz] of [
    [1, -L.monolithW * 0.38, bandLowY, L.monolithD * 0.56],
    [2, L.monolithW * 0.38, bandLowY, L.monolithD * 0.56],
    [3, -L.monolithW * 0.38, bandLowY, -L.monolithD * 0.56],
    [4, L.monolithW * 0.38, bandLowY, -L.monolithD * 0.56],
    [5, -L.monolithW * 0.30, bandHighY, L.monolithD * 0.55],
    [6, L.monolithW * 0.26, bandHighY, L.monolithD * 0.55],
    [7, -L.monolithW * 0.30, bandHighY, -L.monolithD * 0.55],
    [8, L.monolithW * 0.26, bandHighY, -L.monolithD * 0.55]
  ]) {
    const rivet = makeMesh(`band_rivet_${ri}`, rivetGeo, matBrass);
    rivet.position.set(rx, ry, rz);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0], [0.032 * S, 0], [0.022 * S, 0.16 * S], [-0.010 * S, 0.18 * S]],
    0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ), 0.10);
  for (const [ci, sx] of [[1, -1], [2, 1]]) {
    const claw = makeMesh(`crown_claw_${ci}`, clawGeo, matBrass);
    claw.position.set(sx * 0.14 * S, L.monolithTopY - 0.06 * S, 0);
    claw.rotation.z = -sx * 0.28;
    animGroup.add(claw);
  }
  clawGeo.dispose();

  const altarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.altarW, L.altarH, L.altarD, 0.018 * S,
    { segments: 2, smoothness: 2.35, taper: 1.08 }
  ), 0.10);
  const offeringAltar = markNamedPart(makeMesh('offering_altar', altarGeo, matStoneDark));
  offeringAltar.position.set(0, L.plinthTopY + L.altarH * 0.5 - 0.015 * S, L.altarZ);
  animGroup.add(offeringAltar);
  altarGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowl * 0.62, 0],
    [L.rBowl * 0.72, 0.018 * S],
    [L.rBowl * 0.55, 0.032 * S],
    [L.rBowl, 0.064 * S],
    [L.rBowl * 0.86, 0.074 * S],
    [L.rBowl * 0.62, 0.044 * S],
    [0, 0.042 * S]
  ], 14);
  const offeringBowl = markNamedPart(makeMesh('offering_bowl', bowlGeo, matBrass));
  offeringBowl.position.set(0, L.altarTopY - 0.012 * S, L.altarZ);
  animGroup.add(offeringBowl);
  bowlGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.12);
  const offeringEmber = makeMesh('offering_ember', emberGeo, matRuneCore, false);
  offeringEmber.position.set(0, L.altarTopY + 0.045 * S, L.altarZ);
  offeringEmber.rotation.set(0.35, 0.6, 0.2);
  animGroup.add(offeringEmber);
  emberGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.7 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
  coreGeo.scale(0.82, 1.48, 0.82);
  const coreCrystal = markNamedPart(makeMesh('arcane_core_crystal', coreGeo, matRuneCore, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.42, 0.012 * S, 8, 20);
  const coreRingA = makeMesh('core_gyro_ring_a', coreRingGeo, matBrass, false);
  coreRingA.rotation.set(Math.PI * 0.38, 0.25, 0);
  coreRingA.userData.allowFloat = true;
  corePivot.add(coreRingA);

  const coreRingB = makeMesh('core_gyro_ring_b', coreRingGeo, matIron, false);
  coreRingB.rotation.set(-Math.PI * 0.34, -0.45, 0.3);
  coreRingB.userData.allowFloat = true;
  corePivot.add(coreRingB);
  coreRingGeo.dispose();

  if (hasRunicRing) {
    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.018 * S, 8, 24);
    const haloRing = markNamedPart(makeMesh('rune_halo_ring', haloGeo, matBrass, false));
    haloRing.rotation.x = Math.PI * 0.44;
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);
    haloGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.12);
    for (let si = 0; si < 4; si++) {
      const ang = si * (Math.PI * 0.5) + Math.PI * 0.25;
      const shard = makeMesh(`halo_shard_${si + 1}`, shardGeo, matRuneCore, false);
      shard.position.set(Math.cos(ang) * L.rHalo, Math.sin(ang) * 0.03 * S, Math.sin(ang) * L.rHalo);
      shard.userData.allowFloat = true;
      corePivot.add(shard);
    }
    shardGeo.dispose();

    const pillarH = 0.48 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.13 * S, pillarH, 0.13 * S, 0.018 * S,
      { segments: 1, smoothness: 2.5, taper: 0.76 }
    ), 0.10);
    const capGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.12);

    for (let pi = 0; pi < 4; pi++) {
      const ang = pi * (Math.PI * 0.5) + Math.PI * 0.25;
      const dist = L.rPlinth1 * 0.78;
      const px = Math.cos(ang) * dist;
      const pz = Math.sin(ang) * dist;
      const tilt = (rand() - 0.5) * 0.06;

      const pillar = makeMesh(`side_pillar_${pi + 1}`, pillarGeo, matStone);
      pillar.position.set(px, L.plinthH1 + pillarH * 0.5 - 0.025 * S, pz);
      pillar.rotation.set(tilt, -ang, -tilt * 0.6);
      animGroup.add(pillar);

      const capGem = makeMesh(`pillar_cap_gem_${pi + 1}`, capGemGeo, matRuneCore, false);
      capGem.position.set(px, L.plinthH1 + pillarH - 0.01 * S, pz);
      animGroup.add(capGem);

      makeStrutBetween(
        `pillar_iron_strut_${pi + 1}`,
        [px, L.plinthH1 + pillarH * 0.66, pz],
        [Math.cos(ang) * (L.monolithW * 0.44), bandLowY, Math.sin(ang) * (L.monolithD * 0.46)],
        0.014 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );
    }
    pillarGeo.dispose();
    capGemGeo.dispose();
  }

  for (const [mi, mx, my, mz, mr, sx, sy, sz] of [
    [1, -L.monolithW * 0.38, L.plinthTopY + 0.01 * S, 0.18 * S, 0.11 * S, 1.35, 0.42, 1.05],
    [2, L.monolithW * 0.36, L.plinthTopY + 0.01 * S, -0.18 * S, 0.10 * S, 1.25, 0.38, 1.15],
    [3, -L.monolithW * 0.40, L.monolithBaseY + L.monolithH * 0.72, 0.02 * S, 0.075 * S, 0.85, 0.55, 1.25],
    [4, 0.14 * S, L.plinthH1 + 0.01 * S, -L.rPlinth2 * 0.92, 0.095 * S, 1.30, 0.40, 0.90]
  ]) {
    const mossGeo = makeSmoothBlob(mr, {
      wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 10 + mi
    });
    const moss = makeMesh(`moss_tuft_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    animGroup.add(moss);
    mossGeo.dispose();
  }

  for (const [bi, bx, bz, br] of [
    [1, -L.rPlinth1 * 0.84, 0.24 * S, 0.105 * S],
    [2, L.rPlinth1 * 0.80, -0.32 * S, 0.095 * S],
    [3, -0.26 * S, -L.rPlinth1 * 0.84, 0.085 * S]
  ]) {
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 30 + bi
    })), 0.10);
    const rock = makeMesh(`accent_boulder_${bi}`, rockGeo, matStoneDark);
    rock.position.set(bx, br * 0.48, bz);
    rock.rotation.y = bi * 1.1;
    animGroup.add(rock);
    rockGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.coreY + L.rCore * 1.6 + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.altarTopY + 0.05 * S, L.altarZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.rPlinth2 * 0.68, L.plinthTopY, 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_3', animGroup, [L.rPlinth2 * 0.68, L.plinthTopY, -0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBase, plinthUpper], {
    name: 'col_runestone_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(monolithMesh, {
    name: 'col_runestone_monolith',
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