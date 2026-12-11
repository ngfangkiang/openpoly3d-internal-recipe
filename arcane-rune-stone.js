// Asset: arcane_rune_stone | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing chiseled rune monolith with stepped octagonal plinth, glowing front/back rune tablets, iron binding bands & optional hovering arcane core

export const meta = {
  id: 'arcane_rune_stone',
  name: 'Arcane Rune Stone',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'interactive_shrine', 'waypoint_beacon', 'night_glow', 'customizable_colorway'],
  sceneTags: ['dungeon', 'rune', 'stone', 'monolith', 'arcane', 'shrine', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex crest mount above the rune monolith for floating VFX or crown relic',
    slot_1: 'Front offering altar ledge for placing quest relics, potions, or candles',
    slot_2: 'Arcane aura emitter at the rune stone core for pulsing status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_granite',
      options: ['nordic_granite', 'obsidian_crypt', 'mossy_druid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.5,
      max: 3.0,
      step: 0.1
    },
    ringCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasFloatingCore: {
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
      label: 'Nordic Waystone',
      values: { colorway: 'nordic_granite', accentColor: '', stoneHeight: 2.2, ringCount: 2, hasFloatingCore: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Druid Marker',
      values: { colorway: 'mossy_druid', accentColor: '', stoneHeight: 1.5, ringCount: 0, hasFloatingCore: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Obelisk',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF3B6B', stoneHeight: 3.0, ringCount: 3, hasFloatingCore: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Shrine',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', stoneHeight: 2.4, ringCount: 2, hasFloatingCore: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Amber Hearth Stone',
      values: { colorway: 'mossy_druid', accentColor: '#FF9E2C', stoneHeight: 1.9, ringCount: 1, hasFloatingCore: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ancient_stone_altar',
    'dungeon_brazier_stand',
    'arcane_crystal_cluster',
    'mossy_waystone_marker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_granite', 'obsidian_crypt', 'mossy_druid'], 'nordic_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneHeight = clamp(options.stoneHeight, 1.5, 3.0, 2.2);
  const ringCount = clampInt(options.ringCount, 0, 3, 2);
  const hasFloatingCore = options.hasFloatingCore !== undefined ? Boolean(options.hasFloatingCore) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneHeight, ringCount, hasFloatingCore, nightMode, scale: scaleVal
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
    nordic_granite: { stone: '#7C8591', stoneDark: '#525A66', moss: '#4C7A47', iron: '#3A414A', brass: '#D4A24C', rune: '#00E5FF' },
    obsidian_crypt: { stone: '#464C58', stoneDark: '#2E333E', moss: '#3B5C5A', iron: '#2A3038', brass: '#C99642', rune: '#FF3B6B' },
    mossy_druid:    { stone: '#7B8275', stoneDark: '#565D51', moss: '#56A846', iron: '#4A463E', brass: '#C9A255', rune: '#52FF9A' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rBase = 0.68 * S;
  const plinthLowerH = 0.15 * S;
  const rUpper = 0.52 * S;
  const plinthUpperH = 0.13 * S;
  const plinthTopY = plinthLowerH + plinthUpperH - 0.008 * S;

  const stoneH = (stoneHeight - 0.32) * S;
  const stoneW = 0.68 * S;
  const stoneD = 0.34 * S;
  const monolithBaseY = plinthTopY - 0.025 * S;
  const monolithTopY = monolithBaseY + stoneH;

  const tabletW = stoneW * 0.52;
  const tabletH = stoneH * 0.56;
  const tabletD = 0.042 * S;
  const tabletY = monolithBaseY + stoneH * 0.46;

  const altarW = 0.44 * S;
  const altarH = 0.22 * S;
  const altarD = 0.28 * S;
  const altarZ = rUpper * 0.88 + altarD * 0.32;
  const altarTopY = altarH;

  const rCore = 0.105 * S;
  const coreH = 0.36 * S;
  const coreY = monolithTopY + 0.34 * S;
  const rHalo = 0.24 * S;

  const L = strictLayout({
    S, rBase, plinthLowerH, rUpper, plinthUpperH, plinthTopY,
    stoneH, stoneW, stoneD, monolithBaseY, monolithTopY,
    tabletW, tabletH, tabletD, tabletY,
    altarW, altarH, altarD, altarZ, altarTopY,
    rCore, coreH, coreY, rHalo,
    ringCount, hasFloatingCore: hasFloatingCore ? 1 : 0
  });

  const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_rune_plinth', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matMoss = makeMat('mat_rune_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark'
  });
  const matIron = makeMat('mat_rune_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGem = makeMat('mat_rune_gem', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const drawRunePanel = (isFront) => (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);

    const cx = w * 0.5;
    if (isFront) {
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.27, w * 0.23, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.12);
      ctx2d.lineTo(cx, h * 0.86);
      ctx2d.moveTo(cx, h * 0.17);
      ctx2d.lineTo(cx + w * 0.17, h * 0.27);
      ctx2d.lineTo(cx, h * 0.37);
      ctx2d.lineTo(cx - w * 0.17, h * 0.27);
      ctx2d.closePath();
      ctx2d.stroke();

      const glyphs = [
        [[cx - 38, h * 0.46], [cx, h * 0.53], [cx + 38, h * 0.46]],
        [[cx - 42, h * 0.59], [cx + 42, h * 0.59]],
        [[cx, h * 0.62], [cx + 36, h * 0.70], [cx, h * 0.78]],
        [[cx - 34, h * 0.74], [cx, h * 0.66]],
        [[cx - 28, h * 0.84], [cx, h * 0.88], [cx + 28, h * 0.84]]
      ];
      ctx2d.lineWidth = 9;
      for (const poly of glyphs) {
        ctx2d.beginPath();
        ctx2d.moveTo(poly[0][0], poly[0][1]);
        for (let i = 1; i < poly.length; i++) ctx2d.lineTo(poly[i][0], poly[i][1]);
        ctx2d.stroke();
      }

      for (const [dx, dy] of [[cx, h * 0.27], [cx - 56, h * 0.43], [cx + 56, h * 0.43], [cx - 56, h * 0.80], [cx + 56, h * 0.80]]) {
        ctx2d.beginPath();
        ctx2d.arc(dx, dy, 6, 0, Math.PI * 2);
        ctx2d.fill();
      }
    } else {
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.36, w * 0.20, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.16);
      ctx2d.lineTo(cx, h * 0.82);
      ctx2d.moveTo(cx - 42, h * 0.36);
      ctx2d.lineTo(cx + 42, h * 0.36);
      ctx2d.moveTo(cx - 34, h * 0.58);
      ctx2d.lineTo(cx, h * 0.50);
      ctx2d.lineTo(cx + 34, h * 0.58);
      ctx2d.moveTo(cx - 34, h * 0.72);
      ctx2d.lineTo(cx, h * 0.64);
      ctx2d.lineTo(cx + 34, h * 0.72);
      ctx2d.stroke();
    }
  };

  const matRuneFront = makeCanvasDecal('mat_rune_decal_front', drawRunePanel(true), {
    width: 256,
    height: 512,
    tint: runeHex,
    roughness: 0.25,
    metalness: 0.1,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matRuneBack = makeCanvasDecal('mat_rune_decal_back', drawRunePanel(false), {
    width: 256,
    height: 512,
    tint: runeHex,
    roughness: 0.28,
    metalness: 0.1,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_granite;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
    if (matByName.mat_rune_plinth) matByName.mat_rune_plinth.color.set(p.stoneDark);
    if (matByName.mat_rune_moss) matByName.mat_rune_moss.color.set(p.moss);
    if (matByName.mat_rune_iron) matByName.mat_rune_iron.color.set(p.iron);
    if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
    if (matByName.mat_rune_gem) {
      matByName.mat_rune_gem.color.set(rCol);
      setDayEmissive(matByName.mat_rune_gem, rCol, 0.28);
      setNightEmissive(matByName.mat_rune_gem, rCol, 1.55);
    }
    if (matByName.mat_rune_decal_front) {
      matByName.mat_rune_decal_front.color.set(rCol);
      setDayEmissive(matByName.mat_rune_decal_front, rCol, 0.32);
      setNightEmissive(matByName.mat_rune_decal_front, rCol, 1.65);
    }
    if (matByName.mat_rune_decal_back) {
      matByName.mat_rune_decal_back.color.set(rCol);
      setDayEmissive(matByName.mat_rune_decal_back, rCol, 0.22);
      setNightEmissive(matByName.mat_rune_decal_back, rCol, 1.25);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rBase), L.plinthLowerH, 0.018 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const plinthLower = markNamedPart(makeMesh('plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rUpper), L.plinthUpperH, 0.016 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.stoneW + 0.095 * S, 0.056 * S, L.stoneD + 0.095 * S, 0.014 * S, 2, 2.5
  ));
  const plinthCollar = markNamedPart(makeMesh('plinth_trim_ring', collarGeo, matIron));
  plinthCollar.position.set(0, L.plinthTopY + 0.022 * S, 0);
  animGroup.add(plinthCollar);
  collarGeo.dispose();

  const altarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.altarW, L.altarH, L.altarD, 0.022 * S, 2, 2.4, 0.92
  ));
  const altarStep = markNamedPart(makeMesh('altar_step_front', altarGeo, matStoneDark));
  altarStep.position.set(0, L.altarH * 0.5, L.altarZ);
  animGroup.add(altarStep);
  altarGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const stud = makeMesh(`plinth_corner_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(ang) * (L.rUpper * 0.86), L.plinthTopY + 0.006 * S, Math.sin(ang) * (L.rUpper * 0.86));
    animGroup.add(stud);
  }
  studGeo.dispose();

  const boulderSpecs = [
    { x: -0.58, z: 0.34, r: 0.14, sy: 0.68, seed: 11 },
    { x: 0.56, z: 0.38, r: 0.12, sy: 0.62, seed: 19 },
    { x: -0.52, z: -0.44, r: 0.16, sy: 0.74, seed: 27 },
    { x: 0.54, z: -0.38, r: 0.13, sy: 0.65, seed: 35 }
  ];
  for (let i = 0; i < boulderSpecs.length; i++) {
    const b = boulderSpecs[i];
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: b.sy, scaleZ: 0.95, seed: b.seed
    })));
    const bMesh = makeMesh(`plinth_boulder_${i + 1}`, bGeo, i % 2 === 0 ? matStoneDark : matStone);
    bMesh.position.set(b.x * S, b.r * b.sy * 0.68 * S, b.z * S);
    bMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const hw = L.stoneW * 0.5;
  const monolithPts = [
    [-hw * 1.04, 0],
    [hw * 1.04, 0],
    [hw * 0.96, L.stoneH * 0.34],
    [hw * 0.86, L.stoneH * 0.74],
    [hw * 0.56, L.stoneH * 0.91],
    [hw * 0.06, L.stoneH],
    [-hw * 0.44, L.stoneH * 0.93],
    [-hw * 0.78, L.stoneH * 0.78],
    [-hw * 0.98, L.stoneH * 0.42]
  ];
  const monolithGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    monolithPts, L.stoneD, 0.042 * S, { axis: 'z', cornerRadius: 0.035 * S, bevelSegments: 2 }
  ));
  const monolith = markNamedPart(makeMesh('rune_monolith', monolithGeo, matStone));
  monolith.position.set(0, L.monolithBaseY, 0);
  animGroup.add(monolith);
  monolithGeo.dispose();

  const buttressLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.stoneH * 0.36, L.stoneD * 0.78, 0.024 * S, 2, 2.4, 0.72));
  const buttressL = markNamedPart(makeMesh('monolith_buttress_l', buttressLGeo, matStoneDark));
  buttressL.position.set(-hw * 0.98, L.plinthTopY + L.stoneH * 0.165, 0.01 * S);
  buttressL.rotation.z = -0.09;
  animGroup.add(buttressL);
  buttressLGeo.dispose();

  const buttressRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.stoneH * 0.27, L.stoneD * 0.72, 0.022 * S, 2, 2.4, 0.76));
  const buttressR = markNamedPart(makeMesh('monolith_buttress_r', buttressRGeo, matStoneDark));
  buttressR.position.set(hw * 0.96, L.plinthTopY + L.stoneH * 0.125, -0.015 * S);
  buttressR.rotation.z = 0.08;
  animGroup.add(buttressR);
  buttressRGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, L.stoneD * 0.68, 0.016 * S, 2, 2.5, 0.85));
  const crownCap = markNamedPart(makeMesh('monolith_crown_cap', crownGeo, matIron));
  crownCap.position.set(hw * 0.04, L.monolithTopY - 0.032 * S, 0);
  animGroup.add(crownCap);
  crownGeo.dispose();

  const frontTabletGeo = makeRecessedPanel(L.tabletW, L.tabletH, L.tabletD, 0.038 * S, 0.016 * S, 0.008 * S, { face: '+z' });
  const frontTablet = markNamedPart(makeMesh('rune_tablet_front', frontTabletGeo, matStoneDark));
  frontTablet.position.set(0, L.tabletY, L.stoneD * 0.5 + L.tabletD * 0.36);
  animGroup.add(frontTablet);
  frontTabletGeo.dispose();

  const backTabletGeo = makeRecessedPanel(L.tabletW * 0.86, L.tabletH * 0.82, L.tabletD, 0.036 * S, 0.014 * S, 0.008 * S, { face: '-z' });
  const backTablet = markNamedPart(makeMesh('rune_tablet_back', backTabletGeo, matStoneDark));
  backTablet.position.set(0, L.tabletY, -(L.stoneD * 0.5 + L.tabletD * 0.36));
  animGroup.add(backTablet);
  backTabletGeo.dispose();

  mountSurfaceDecal('rune_decal_front', frontTablet, matRuneFront, [L.tabletW * 0.78, L.tabletH * 0.86], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('rune_decal_back', backTablet, matRuneBack, [L.tabletW * 0.66, L.tabletH * 0.70], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const keystoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const keystoneF = markNamedPart(makeMesh('rune_keystone_f', keystoneGeo, matGem, false));
  keystoneF.scale.set(0.85, 1.35, 0.55);
  keystoneF.position.set(0, L.tabletY + L.tabletH * 0.5 + 0.055 * S, L.stoneD * 0.5 + 0.022 * S);
  animGroup.add(keystoneF);

  const keystoneB = makeMesh('rune_keystone_b', keystoneGeo, matGem, false);
  keystoneB.scale.set(0.75, 1.15, 0.50);
  keystoneB.position.set(0, L.tabletY + L.tabletH * 0.41 + 0.048 * S, -(L.stoneD * 0.5 + 0.020 * S));
  animGroup.add(keystoneB);
  keystoneGeo.dispose();

  const mossSpecs = [
    { x: -0.34, y: L.plinthTopY + 0.012 * S, z: 0.24, r: 0.095, sx: 1.4, sy: 0.42, sz: 1.1, seed: 41 },
    { x: 0.36, y: L.plinthLowerH + 0.008 * S, z: -0.28, r: 0.11, sx: 1.3, sy: 0.38, sz: 1.2, seed: 53 },
    { x: -hw * 0.86, y: L.plinthTopY + L.stoneH * 0.33, z: 0.04 * S, r: 0.075, sx: 1.1, sy: 0.52, sz: 1.25, seed: 67 },
    { x: hw * 0.64, y: L.monolithBaseY + L.stoneH * 0.75, z: -0.02 * S, r: 0.070, sx: 1.2, sy: 0.48, sz: 1.1, seed: 79 }
  ];
  for (let i = 0; i < mossSpecs.length; i++) {
    const m = mossSpecs[i];
    const mGeo = makeSmoothBlob(m.r * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: m.seed
    });
    const mMesh = makeMesh(`moss_tuft_${i + 1}`, mGeo, matMoss);
    mMesh.position.set(m.x, m.y, m.z);
    mMesh.rotation.y = rand() * Math.PI * 2;
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  if (ringCount > 0) {
    const bandFracs = ringCount === 1 ? [0.22] : ringCount === 2 ? [0.16, 0.82] : [0.14, 0.48, 0.82];
    const bandRivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048 * S, 0.042 * S], [0.048 * S, 0.042 * S], [0.036 * S, -0.046 * S], [0, -0.062 * S], [-0.036 * S, -0.046 * S]],
      0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));

    for (let i = 0; i < bandFracs.length; i++) {
      const frac = bandFracs[i];
      const yBand = L.monolithBaseY + L.stoneH * frac;
      const wScale = frac < 0.35 ? 1.02 : frac < 0.65 ? 0.94 : 0.78;
      const bandW = L.stoneW * wScale + 0.068 * S;
      const bandD = L.stoneD + 0.088 * S;

      const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.056 * S, bandD, 0.012 * S, 2, 2.6));
      const bandMesh = markNamedPart(makeMesh(`iron_band_${i + 1}`, bandGeo, matIron));
      bandMesh.position.set(0, yBand, 0);
      animGroup.add(bandMesh);
      bandGeo.dispose();

      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const rv = makeMesh(`band_${i + 1}_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bandRivetGeo, matBrass);
          rv.position.set(sx * (bandW * 0.5 - 0.012 * S), yBand, sz * (bandD * 0.5 + 0.004 * S));
          animGroup.add(rv);
        }
      }

      if (i === 0 || i === bandFracs.length - 1) {
        const claspF = makeMesh(`band_${i + 1}_clasp_f`, claspGeo, matBrass);
        claspF.position.set(0, yBand, bandD * 0.5 + 0.006 * S);
        animGroup.add(claspF);
        const claspB = makeMesh(`band_${i + 1}_clasp_b`, claspGeo, matBrass);
        claspB.position.set(0, yBand, -(bandD * 0.5 + 0.006 * S));
        animGroup.add(claspB);
      }

      if (i === 0) {
        const ringGeo = new THREE.TorusGeometry(0.058 * S, 0.012 * S, 8, 14);
        for (const sx of [-1, 1]) {
          const ring = makeMesh(`band_mooring_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
          ring.rotation.y = Math.PI * 0.5;
          ring.position.set(sx * (bandW * 0.5 + 0.022 * S), yBand - 0.028 * S, 0);
          animGroup.add(ring);
        }
        ringGeo.dispose();
      }
    }
    bandRivetGeo.dispose();
    claspGeo.dispose();
  }

  let corePivot = null;
  if (hasFloatingCore) {
    corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.8 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -L.coreH * 0.5],
      [L.rCore * 0.82, -L.coreH * 0.16],
      [L.rCore, L.coreH * 0.08],
      [L.rCore * 0.68, L.coreH * 0.30],
      [0, L.coreH * 0.5]
    ], 6)));
    const coreMesh = markNamedPart(makeMesh('arcane_core_crystal', crystalGeo, matGem, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    crystalGeo.dispose();

    const haloOffset = makeOffsetGroup(corePivot, 'halo_tilt_offset', { rot: [0.36, 0, -0.24] });
    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.015 * S, 8, 24);
    const haloMesh = markNamedPart(makeMesh('arcane_halo_ring', haloGeo, matBrass, false));
    haloMesh.userData.allowFloat = true;
    haloOffset.add(haloMesh);
    haloGeo.dispose();

    const haloStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const hStud = makeMesh(`halo_stud_${i + 1}`, haloStudGeo, matGem, false);
      hStud.position.set(Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0);
      hStud.userData.allowFloat = true;
      haloOffset.add(hStud);
    }
    haloStudGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.065 * S], [0.032 * S, -0.01 * S], [0.026 * S, 0.03 * S], [0, 0.075 * S]
    ], 5)));
    for (const [idx, sx, sy, sz, rz] of [[1, -0.26, 0.08, 0.09, 0.25], [2, 0.25, -0.06, -0.08, -0.22]]) {
      const sh = makeMesh(`floating_shard_${idx}`, shardGeo, matGem, false);
      sh.position.set(sx * S, sy * S, sz * S);
      sh.rotation.z = rz;
      sh.userData.allowFloat = true;
      corePivot.add(sh);
    }
    shardGeo.dispose();

    const clusterShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.052 * S, 0.03 * S], [0.048 * S, 0.16 * S], [0, 0.25 * S]
    ], 5)));
    const clusterDefs = [
      { x: -0.44, z: 0.24, s: 1.0, rx: 0.18, rz: 0.28 },
      { x: -0.49, z: 0.17, s: 0.72, rx: -0.10, rz: 0.46 },
      { x: 0.45, z: -0.22, s: 0.92, rx: -0.22, rz: -0.26 },
      { x: 0.49, z: -0.14, s: 0.68, rx: 0.14, rz: -0.44 }
    ];
    for (let i = 0; i < clusterDefs.length; i++) {
      const c = clusterDefs[i];
      const cs = makeMesh(`crystal_cluster_${i + 1}`, clusterShardGeo, matGem, false);
      cs.position.set(c.x * S, L.plinthLowerH - 0.02 * S, c.z * S);
      cs.scale.setScalar(c.s);
      cs.rotation.set(c.rx, i * 1.1, c.rz);
      animGroup.add(cs);
    }
    clusterShardGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.082 * S, 0.028 * S],
      [0.135 * S, 0.088 * S],
      [0.120 * S, 0.096 * S],
      [0.072 * S, 0.048 * S],
      [0, 0.044 * S]
    ], 12);
    const brazierBowl = markNamedPart(makeMesh('offering_brazier', bowlGeo, matIron));
    brazierBowl.position.set(-0.11 * S, L.altarTopY - 0.006 * S, L.altarZ + 0.015 * S);
    animGroup.add(brazierBowl);
    bowlGeo.dispose();

    const emberGeo = makeSmoothBlob(0.064 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 91
    });
    const ember = makeMesh('brazier_ember_core', emberGeo, matGem, false);
    ember.position.set(-0.11 * S, L.altarTopY + 0.056 * S, L.altarZ + 0.015 * S);
    animGroup.add(ember);
    emberGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + 0.3;
      const bx = -0.11 * S;
      const bz = L.altarZ + 0.015 * S;
      makeStrutBetween(
        `brazier_leg_${k + 1}`,
        [bx + Math.cos(a) * 0.095 * S, L.altarTopY - 0.008 * S, bz + Math.sin(a) * 0.095 * S],
        [bx + Math.cos(a) * 0.065 * S, L.altarTopY + 0.062 * S, bz + Math.sin(a) * 0.065 * S],
        [0.012 * S, 0.010 * S],
        matBrass,
        { embed: 0.008 * S, parent: animGroup }
      );
    }
  }

  addSocket('top_stack', animGroup, [0, hasFloatingCore ? L.coreY + L.coreH * 0.65 : L.monolithTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [hasFloatingCore ? 0.09 * S : 0, L.altarTopY, L.altarZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket(
    'slot_2',
    corePivot || animGroup,
    corePivot ? [0, 0, 0] : [0, L.tabletY, L.stoneD * 0.5 + 0.06 * S],
    [0, 0, 0],
    { accepts: ['vfx_status', 'vfx_trail'] }
  );

  addAutoCollider([plinthLower, plinthUpper, altarStep], {
    name: 'col_rune_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([monolith, buttressL, buttressR], {
    name: 'col_rune_monolith',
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