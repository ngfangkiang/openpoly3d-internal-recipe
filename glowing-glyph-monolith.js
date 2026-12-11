// Asset: glowing_glyph_monolith | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'glowing_glyph_monolith',
  name: 'Glowing Glyph Monolith',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'arcane_waypoint', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['dungeon', 'monolith', 'obelisk', 'glyph', 'rune', 'arcane', 'shrine', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above the monolith cap or levitating crystal for status VFX or floating relics',
    slot_1: 'Front stepped plinth offering ledge for placing scrolls, relics, or potions',
    slot_2: 'Central energy core anchor for arcane pulse or aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'mossy_granite', 'sunbaked_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    monolithHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.00,
      max: 3.40,
      step: 0.10
    },
    hasCrownCrystal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sideSteleCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 4,
      step: 2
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
      label: 'Obsidian Arcane Monolith',
      values: { colorway: 'obsidian_arcane', accentColor: '', monolithHeight: 2.65, hasCrownCrystal: true, sideSteleCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Waystone',
      values: { colorway: 'mossy_granite', accentColor: '', monolithHeight: 2.00, hasCrownCrystal: false, sideSteleCount: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sunstone Obelisk',
      values: { colorway: 'sunbaked_sandstone', accentColor: '', monolithHeight: 3.40, hasCrownCrystal: true, sideSteleCount: 4, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Awakened Night Monolith',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', monolithHeight: 2.80, hasCrownCrystal: true, sideSteleCount: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Runic Circle Sanctuary',
      values: { colorway: 'mossy_granite', accentColor: '#FF9E2C', monolithHeight: 2.40, hasCrownCrystal: false, sideSteleCount: 4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_rune_pedestal',
    'ancient_brazier_stand',
    'runic_stone_archway',
    'floating_mana_crystal'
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
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'mossy_granite', 'sunbaked_sandstone'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const monolithHeight = clamp(options.monolithHeight, 2.00, 3.40, 2.65);
  const hasCrownCrystal = options.hasCrownCrystal !== undefined ? Boolean(options.hasCrownCrystal) : true;
  const rawStele = clampInt(options.sideSteleCount, 0, 4, 2);
  const sideSteleCount = rawStele >= 3 ? 4 : rawStele >= 1 ? 2 : 0;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, monolithHeight, hasCrownCrystal, sideSteleCount, nightMode, scale: scaleVal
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
    obsidian_arcane:    { stone: '#464E5B', trim: '#5B6474', bronze: '#C89B4B', iron: '#343B46', accentRock: '#3B424D', glow: '#00E5FF' },
    mossy_granite:      { stone: '#6E777E', trim: '#828C92', bronze: '#B89452', iron: '#414952', accentRock: '#4F7A48', glow: '#4CE88A' },
    sunbaked_sandstone: { stone: '#C49F6E', trim: '#D6B688', bronze: '#D4A24C', iron: '#574636', accentRock: '#9E784B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = monolithHeight * S;
  const plinthH1 = 0.16 * S;
  const plinthH2 = 0.14 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const collarH = 0.055 * S;
  const rPlinth1 = 0.86 * S;
  const rPlinth2 = 0.66 * S;
  const rCollar = 0.44 * S;
  const shaftW = 0.62 * S;
  const shaftD = 0.48 * S;
  const shaftTaper = 0.68;
  const capH = 0.34 * S;
  const crownGap = hasCrownCrystal ? 0.36 * S : 0;
  const shaftH = Math.max(1.10 * S, totalH - plinthTopY - capH - crownGap);
  const shaftBaseY = plinthTopY + 0.02 * S;
  const shaftTopY = shaftBaseY + shaftH;
  const capTopY = shaftTopY + capH;
  const rCrystal = 0.115 * S;
  const crystalH = 0.34 * S;
  const coreCenterY = capTopY + 0.24 * S;
  const coreTopY = coreCenterY + crystalH * 0.55;
  const rHalo = 0.23 * S;
  const rStele = 0.11 * S;
  const steleOrbitR = rPlinth1 * 0.82;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY, collarH,
    rPlinth1, rPlinth2, rCollar,
    shaftW, shaftD, shaftTaper, shaftH, shaftBaseY, shaftTopY,
    capH, capTopY,
    rCrystal, crystalH, coreCenterY, coreTopY, rHalo,
    rStele, steleOrbitR, hasCrownCrystal, sideSteleCount
  });

  const makeOctagonPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const matStone = makeMat('mat_monolith_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneTrim = makeMat('mat_monolith_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matAccentRock = makeMat('mat_monolith_accent_rock', 'primary_surface', {
    color: pal.accentRock,
    roughness: 0.90,
    metalness: 0.01,
    microTexture: true,
    microKind: 'stone'
  });
  const matBronze = makeMat('mat_monolith_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_monolith_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlyphCore = makeMat('mat_monolith_glyph_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlyphCore, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

  const drawGlyphPanel = (ctx2d, w, h, isSide) => {
    ctx2d.clearRect(0, 0, w, h);
    const padX = Math.round(w * 0.14);
    const padY = Math.round(h * 0.06);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = isSide ? 4 : 6;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    ctx2d.strokeRect(padX, padY, w - padX * 2, h - padY * 2);

    const cx = w * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, padY + 14);
    ctx2d.lineTo(cx, h - padY - 14);
    ctx2d.stroke();

    const tiers = isSide ? 4 : 5;
    for (let i = 0; i < tiers; i++) {
      const ty = padY + (h - padY * 2) * ((i + 0.5) / tiers);
      const r = isSide ? w * 0.20 : w * 0.22;
      ctx2d.beginPath();
      if (i % 2 === 0) {
        ctx2d.moveTo(cx, ty - r);
        ctx2d.lineTo(cx + r * 0.85, ty);
        ctx2d.lineTo(cx, ty + r);
        ctx2d.lineTo(cx - r * 0.85, ty);
        ctx2d.closePath();
      } else {
        ctx2d.arc(cx, ty, r * 0.72, 0, Math.PI * 2);
      }
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(cx, ty, isSide ? 4 : 6, 0, Math.PI * 2);
      ctx2d.fill();

      if (!isSide) {
        ctx2d.beginPath();
        ctx2d.moveTo(cx - r * 1.18, ty - r * 0.35);
        ctx2d.lineTo(cx - r * 0.88, ty);
        ctx2d.lineTo(cx - r * 1.18, ty + r * 0.35);
        ctx2d.moveTo(cx + r * 1.18, ty - r * 0.35);
        ctx2d.lineTo(cx + r * 0.88, ty);
        ctx2d.lineTo(cx + r * 1.18, ty + r * 0.35);
        ctx2d.stroke();
      }
    }
  };

  const matGlyphFrontDecal = makeCanvasDecal('mat_monolith_glyph_front', (ctx2d, w, h) => drawGlyphPanel(ctx2d, w, h, false), {
    width: 256,
    height: 512,
    tint: glowHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGlyphSideDecal = makeCanvasDecal('mat_monolith_glyph_side', (ctx2d, w, h) => drawGlyphPanel(ctx2d, w, h, true), {
    width: 128,
    height: 512,
    tint: glowHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_monolith_stone) matByName.mat_monolith_stone.color.set(p.stone);
    if (matByName.mat_monolith_trim) matByName.mat_monolith_trim.color.set(p.trim);
    if (matByName.mat_monolith_accent_rock) matByName.mat_monolith_accent_rock.color.set(p.accentRock);
    if (matByName.mat_monolith_bronze) matByName.mat_monolith_bronze.color.set(p.bronze);
    if (matByName.mat_monolith_iron) matByName.mat_monolith_iron.color.set(p.iron);
    if (matByName.mat_monolith_glyph_core) {
      matByName.mat_monolith_glyph_core.color.set(gHex);
      setDayEmissive(matByName.mat_monolith_glyph_core, gHex, 0.32);
      setNightEmissive(matByName.mat_monolith_glyph_core, gHex, 1.65);
    }
    if (matByName.mat_monolith_glyph_front) {
      matByName.mat_monolith_glyph_front.color.set(gHex);
      setDayEmissive(matByName.mat_monolith_glyph_front, gHex, 0.28);
      setNightEmissive(matByName.mat_monolith_glyph_front, gHex, 1.55);
    }
    if (matByName.mat_monolith_glyph_side) {
      matByName.mat_monolith_glyph_side.color.set(gHex);
      setDayEmissive(matByName.mat_monolith_glyph_side, gHex, 0.24);
      setNightEmissive(matByName.mat_monolith_glyph_side, gHex, 1.45);
    }
  });

  // 1. Stepped Octagonal Plinth & Grounding Accents
  const plinthNodes = [];
  const tier1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth1), L.plinthH1, 0.022 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const tier1Mesh = markNamedPart(makeMesh('plinth_tier_1', tier1Geo, matStone));
  tier1Mesh.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(tier1Mesh);
  plinthNodes.push(tier1Mesh);
  tier1Geo.dispose();

  const tier2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth2), L.plinthH2, 0.018 * S, {
    axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const tier2Mesh = markNamedPart(makeMesh('plinth_tier_2', tier2Geo, matStoneTrim));
  tier2Mesh.position.set(0, L.plinthH1 + L.plinthH2 * 0.5, 0);
  animGroup.add(tier2Mesh);
  plinthNodes.push(tier2Mesh);
  tier2Geo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rCollar), L.collarH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const collarMesh = markNamedPart(makeMesh('plinth_bronze_collar', collarGeo, matBronze));
  collarMesh.position.set(0, L.plinthTopY + L.collarH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH2 + 0.04 * S, 0.14 * S, 0.014 * S, { segments: 2, smoothness: 2.3 }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI * 0.5);
    const cx = Math.cos(ang) * (L.rPlinth2 - 0.02 * S);
    const cz = Math.sin(ang) * (L.rPlinth2 - 0.02 * S);
    const clampMesh = makeMesh(`plinth_clamp_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(cx, L.plinthH1 + L.plinthH2 * 0.5, cz);
    clampMesh.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(clampMesh);

    const rivetMesh = makeMesh(`plinth_clamp_rivet_${i + 1}`, rivetGeo, matBronze);
    rivetMesh.position.set(
      Math.cos(ang) * (L.rPlinth2 + 0.042 * S),
      L.plinthH1 + L.plinthH2 * 0.62,
      Math.sin(ang) * (L.rPlinth2 + 0.042 * S)
    );
    animGroup.add(rivetMesh);
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Asymmetric ground accent rocks nestled at plinth skirt
  const rockSpecs = [
    { x: -0.58 * S, z: 0.46 * S, r: 0.11 * S, sx: 1.25, sy: 0.65, sz: 0.95, seed: 11 },
    { x: 0.62 * S, z: -0.42 * S, r: 0.095 * S, sx: 1.10, sy: 0.72, sz: 1.15, seed: 23 },
    { x: -0.52 * S, z: -0.54 * S, r: 0.08 * S, sx: 1.20, sy: 0.60, sz: 0.90, seed: 37 }
  ];
  for (let i = 0; i < rockSpecs.length; i++) {
    const rs = rockSpecs[i];
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rs.r, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: rs.sx, scaleY: rs.sy, scaleZ: rs.sz, seed: rs.seed
    })));
    const rockMesh = makeMesh(`plinth_accent_rock_${i + 1}`, rockGeo, matAccentRock);
    rockMesh.position.set(rs.x, rs.r * rs.sy * 0.68, rs.z);
    rockMesh.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
    animGroup.add(rockMesh);
    rockGeo.dispose();
  }

  // 2. Tapered Monolith Obelisk Shaft, Buttresses, Bands & Pyramidion Cap
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.042 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: L.shaftTaper,
    taperAnchor: 'bottom'
  }));
  const shaftMesh = markNamedPart(makeMesh('monolith_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const evalShaftHalfW = (u) => (L.shaftW * 0.5) * (1 - (1 - L.shaftTaper) * u);
  const evalShaftHalfD = (u) => (L.shaftD * 0.5) * (1 - (1 - L.shaftTaper) * u);

  // Corner stone buttress fins anchoring shaft into plinth
  const finPts = [
    [-0.04 * S, 0],
    [0.24 * S, 0],
    [0.18 * S, 0.14 * S],
    [0.06 * S, 0.44 * S],
    [-0.04 * S, 0.48 * S]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.085 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const sx = i % 2 === 0 ? 1 : -1;
    const sz = i < 2 ? 1 : -1;
    const fin = makeMesh(`monolith_buttress_${i + 1}`, finGeo, matStoneTrim);
    fin.position.set(sx * (L.shaftW * 0.44), L.plinthTopY - 0.015 * S, sz * (L.shaftD * 0.42));
    fin.rotation.y = Math.atan2(-sz * L.shaftD, sx * L.shaftW);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Horizontal bronze & iron rune collar bands + 3D glowing inlay gems
  const bandFracs = [0.22, 0.56, 0.88];
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  for (let b = 0; b < bandFracs.length; b++) {
    const u = bandFracs[b];
    const by = L.shaftBaseY + L.shaftH * u;
    const bw = evalShaftHalfW(u) * 2 + 0.046 * S;
    const bd = evalShaftHalfD(u) * 2 + 0.046 * S;
    const bh = (b === 1 ? 0.082 : 0.064) * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, bh, bd, 0.016 * S, { segments: 2, smoothness: 2.3 }));
    const bandMesh = markNamedPart(makeMesh(`monolith_band_${b + 1}`, bandGeo, b === 1 ? matBronze : matIron));
    bandMesh.position.set(0, by, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (const sz of [1, -1]) {
      const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, bh + 0.032 * S, 0.032 * S, 0.010 * S, { segments: 1, smoothness: 2.4 }));
      const clasp = makeMesh(`monolith_clasp_${b + 1}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBronze);
      clasp.position.set(0, by, sz * (bd * 0.5 + 0.004 * S));
      animGroup.add(clasp);
      claspGeo.dispose();

      const gem = makeMesh(`monolith_inlay_gem_${b + 1}_${sz > 0 ? 'f' : 'b'}`, gemGeo, matGlyphCore, false);
      gem.position.set(0, by, sz * (bd * 0.5 + 0.022 * S));
      gem.scale.set(0.85, 1.35, 0.65);
      animGroup.add(gem);
    }
  }
  gemGeo.dispose();

  // Vertical angled bronze edge ribs on left & right flanks
  for (const sx of [-1, 1]) {
    const ribPts = [
      [sx * (evalShaftHalfW(0.06) + 0.012 * S), L.shaftBaseY + L.shaftH * 0.06, 0],
      [sx * (evalShaftHalfW(0.50) + 0.012 * S), L.shaftBaseY + L.shaftH * 0.50, 0],
      [sx * (evalShaftHalfW(0.94) + 0.012 * S), L.shaftBaseY + L.shaftH * 0.94, 0]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.026 * S, 0.022 * S, 0.018 * S], 12, 8, {
      profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1], capEnds: true
    });
    const ribMesh = makeMesh(`monolith_flank_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matIron);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Front, back, and side glowing glyph decals conformed to shaft
  const glyphH = L.shaftH * 0.74;
  const frontGlyphW = L.shaftW * 0.54;
  const sideGlyphW = L.shaftD * 0.44;
  mountSurfaceDecal('monolith_glyph_front', shaftMesh, matGlyphFrontDecal, [frontGlyphW, glyphH], {
    face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('monolith_glyph_back', shaftMesh, matGlyphFrontDecal, [frontGlyphW, glyphH], {
    face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('monolith_glyph_left', shaftMesh, matGlyphSideDecal, [sideGlyphW, glyphH * 0.86], {
    face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('monolith_glyph_right', shaftMesh, matGlyphSideDecal, [sideGlyphW, glyphH * 0.86], {
    face: '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });

  // Faceted pyramidion cap (watertight lathe profile)
  const capBaseR = Math.hypot(evalShaftHalfW(1.0), evalShaftHalfD(1.0)) * 0.94;
  const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [capBaseR, 0],
    [capBaseR * 0.96, L.capH * 0.18],
    [capBaseR * 0.52, L.capH * 0.72],
    [0, L.capH]
  ], 4)));
  const capMesh = markNamedPart(makeMesh('monolith_pyramidion_cap', capGeo, matStoneTrim));
  capMesh.position.set(0, L.shaftTopY - 0.015 * S, 0);
  capMesh.rotation.y = Math.PI * 0.25;
  animGroup.add(capMesh);
  capGeo.dispose();

  // Asymmetric carved rune banner-hook / ancient finial bracket on upper-right flank
  const hookPts = [
    [evalShaftHalfW(0.84) - 0.02 * S, L.shaftBaseY + L.shaftH * 0.84, 0.04 * S],
    [evalShaftHalfW(0.84) + 0.14 * S, L.shaftBaseY + L.shaftH * 0.88, 0.04 * S],
    [evalShaftHalfW(0.84) + 0.18 * S, L.shaftBaseY + L.shaftH * 0.81, 0.04 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, [0.020 * S, 0.016 * S, 0.010 * S], 10, 6, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('monolith_asymmetric_finial', hookGeo, matBronze));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const lanternCore = makeMesh('monolith_finial_charm', lanternCoreGeo, matGlyphCore, false);
  lanternCore.position.set(evalShaftHalfW(0.84) + 0.18 * S, L.shaftBaseY + L.shaftH * 0.77, 0.04 * S);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  // 3. Optional Levitating Crown Crystal & Orbiting Rune Halo (core_pivot)
  let corePivot = null;
  if (L.hasCrownCrystal) {
    // 4 curved bronze containment prongs rooted in cap
    for (let p = 0; p < 4; p++) {
      const ang = p * (Math.PI * 0.5) + Math.PI * 0.25;
      const r0 = capBaseR * 0.56;
      const r1 = L.rHalo * 0.92;
      const r2 = L.rHalo * 0.76;
      const prongPts = [
        [Math.cos(ang) * r0, L.shaftTopY + L.capH * 0.22, Math.sin(ang) * r0],
        [Math.cos(ang) * r1, L.capTopY + 0.05 * S, Math.sin(ang) * r1],
        [Math.cos(ang) * r2, L.coreCenterY + 0.06 * S, Math.sin(ang) * r2]
      ];
      const prongGeo = makeTaperedTube(prongPts, [0.024 * S, 0.018 * S, 0.011 * S], 12, 6, { capEnds: true });
      const prongMesh = makeMesh(`monolith_crown_prong_${p + 1}`, prongGeo, matBronze);
      animGroup.add(prongMesh);
      prongGeo.dispose();
    }

    corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.7 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -L.crystalH * 0.5],
      [L.rCrystal * 0.92, -L.crystalH * 0.14],
      [L.rCrystal, L.crystalH * 0.10],
      [0, L.crystalH * 0.5]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('crown_energy_crystal', crystalGeo, matGlyphCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const haloOffset = makeOffsetGroup(corePivot, 'crown_halo_offset', { rot: [0.30, 0, -0.18] });
    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.015 * S, 8, 24);
    const haloMesh = markNamedPart(makeMesh('crown_rune_halo', haloGeo, matBronze));
    haloMesh.rotation.x = Math.PI * 0.5;
    haloMesh.userData.allowFloat = true;
    haloOffset.add(haloMesh);
    haloGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (let s = 0; s < 4; s++) {
      const sa = s * (Math.PI * 0.5);
      const stud = makeMesh(`crown_halo_stud_${s + 1}`, studGeo, matGlyphCore, false);
      stud.position.set(Math.cos(sa) * L.rHalo, 0, Math.sin(sa) * L.rHalo);
      stud.userData.allowFloat = true;
      haloOffset.add(stud);
    }
    studGeo.dispose();
  }

  // 4. Optional Flanking Rune Mini-Steles & Anchor Chains (0, 2, or 4)
  if (L.sideSteleCount > 0) {
    const steleAngles = L.sideSteleCount === 2
      ? [0.18, Math.PI - 0.18]
      : [0.22, Math.PI - 0.22, Math.PI + 0.22, -0.22];
    const steleH = 0.68 * S;
    const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rStele * 1.9, steleH, L.rStele * 1.5, 0.018 * S, {
      segments: 2, smoothness: 2.3, taper: 0.72, taperAnchor: 'bottom'
    }));
    const steleBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rStele * 1.92, 0.045 * S, L.rStele * 1.52, 0.010 * S, { segments: 1, smoothness: 2.3 }));
    const steleTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));

    for (let i = 0; i < steleAngles.length; i++) {
      const ang = steleAngles[i];
      const sx = Math.cos(ang) * L.steleOrbitR;
      const sz = Math.sin(ang) * L.steleOrbitR;
      const steleBaseY = L.plinthH1 - 0.02 * S;

      const stele = makeMesh(`flank_stele_${i + 1}`, steleGeo, matStone);
      stele.position.set(sx, steleBaseY + steleH * 0.5, sz);
      stele.rotation.set((rand() - 0.5) * 0.05, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.05);
      animGroup.add(stele);

      const sBand = makeMesh(`flank_stele_band_${i + 1}`, steleBandGeo, matIron);
      sBand.position.set(sx, steleBaseY + steleH * 0.72, sz);
      sBand.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(sBand);

      const sTip = makeMesh(`flank_stele_gem_${i + 1}`, steleTipGeo, matGlyphCore, false);
      sTip.position.set(sx, steleBaseY + steleH + 0.024 * S, sz);
      sTip.scale.set(0.85, 1.3, 0.85);
      animGroup.add(sTip);

      // Structural iron anchor strut/chain linking stele to main monolith lower band
      const pStele = [sx, steleBaseY + steleH * 0.72, sz];
      const pShaft = [
        Math.cos(ang) * (evalShaftHalfW(0.22) * 0.92),
        L.shaftBaseY + L.shaftH * 0.22,
        Math.sin(ang) * (evalShaftHalfD(0.22) * 0.92)
      ];
      makeStrutBetween(`flank_stele_chain_${i + 1}`, pStele, pShaft, [0.016 * S, 0.014 * S], matIron, {
        embed: 0.02 * S, radialSeg: 6, parent: animGroup
      });
    }
    steleGeo.dispose();
    steleBandGeo.dispose();
    steleTipGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.hasCrownCrystal ? L.coreTopY + 0.06 * S : L.capTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.rPlinth2 * 0.85], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_2', corePivot || animGroup, corePivot ? [0, 0, 0] : [0, L.shaftBaseY + L.shaftH * 0.56, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(plinthNodes, {
    name: 'col_monolith_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, capMesh], {
    name: 'col_monolith_shaft',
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