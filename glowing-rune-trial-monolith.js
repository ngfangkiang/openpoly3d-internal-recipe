// Asset: glowing_rune_trial_monolith | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'glowing_rune_trial_monolith',
  name: 'Glowing Rune Trial Monolith',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'trial_trigger', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['dungeon', 'rune', 'monolith', 'trial', 'trigger', 'arcane', 'obelisk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front activation threshold where players trigger the rune trial',
    interior_socket: 'Central carved chamber for swapping levitating arcane trial cores',
    top_stack: 'Monolith apex point for crowning quest signifiers or trial beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_slate',
      options: ['ancient_slate', 'obsidian_ember', 'mossy_granite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    monolithHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.2,
      max: 3.6,
      step: 0.1
    },
    hasRuneRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAltarPedestal: {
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
      label: 'Ancient Slate Trial',
      values: { colorway: 'ancient_slate', accentColor: '', monolithHeight: 2.85, hasRuneRing: true, hasAltarPedestal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Waystone',
      values: { colorway: 'mossy_granite', accentColor: '', monolithHeight: 2.2, hasRuneRing: false, hasAltarPedestal: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Spire',
      values: { colorway: 'obsidian_ember', accentColor: '', monolithHeight: 3.6, hasRuneRing: true, hasAltarPedestal: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Midnight Trial',
      values: { colorway: 'ancient_slate', accentColor: '#00E5FF', monolithHeight: 3.0, hasRuneRing: true, hasAltarPedestal: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ringless Altar Obelisk',
      values: { colorway: 'mossy_granite', accentColor: '#FF9E2C', monolithHeight: 2.6, hasRuneRing: false, hasAltarPedestal: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rune_pressure_plate',
    'arcane_brazier_pedestal',
    'ancient_trial_gate_arch',
    'floating_ward_crystal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_slate', 'obsidian_ember', 'mossy_granite'], 'ancient_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const monolithHeight = clamp(options.monolithHeight, 2.2, 3.6, 2.85);
  const hasRuneRing = options.hasRuneRing !== undefined ? Boolean(options.hasRuneRing) : true;
  const hasAltarPedestal = options.hasAltarPedestal !== undefined ? Boolean(options.hasAltarPedestal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, monolithHeight, hasRuneRing, hasAltarPedestal, nightMode, scale: scaleVal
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
    ancient_slate:  { stone: '#68717F', darkStone: '#434A56', bronze: '#C79B4B', iron: '#343B46', moss: '#4C7A52', rune: '#00E5FF', glass: '#7CE8FF' },
    obsidian_ember: { stone: '#363942', darkStone: '#23262E', bronze: '#D48A3B', iron: '#1E2128', moss: '#5C4438', rune: '#FF7A29', glass: '#FFB36B' },
    mossy_granite:  { stone: '#7C847E', darkStone: '#4F5752', bronze: '#B89A58', iron: '#3B423E', moss: '#4E8C4A', rune: '#4DF2A6', glass: '#9AF7CC' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_slate;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = monolithHeight * S;
  const rPlinthBot = 0.76 * S;
  const plinthBotH = 0.14 * S;
  const rPlinthMid = 0.58 * S;
  const plinthMidH = 0.13 * S;
  const rCollar = 0.46 * S;
  const collarH = 0.085 * S;
  const plinthTopY = plinthBotH + plinthMidH + collarH;

  const shaftW = 0.68 * S;
  const shaftD = 0.50 * S;
  const capH = 0.42 * S;
  const bodySpanH = Math.max(1.25 * S, totalH - plinthTopY - capH);
  const lowerShaftH = bodySpanH * 0.40;
  const chamberH = bodySpanH * 0.36;
  const upperShaftH = bodySpanH * 0.24;

  const chamberBotY = plinthTopY + lowerShaftH;
  const chamberTopY = chamberBotY + chamberH;
  const chamberCenterY = chamberBotY + chamberH * 0.5;
  const crownBaseY = chamberTopY + upperShaftH;

  const pillarW = shaftW * 0.24;
  const pillarD = shaftD * 0.76;
  const pillarOffsetX = shaftW * 0.34;

  const rCore = 0.115 * S;
  const coreH = chamberH * 0.64;
  const rRing = shaftW * 0.84;

  const altarW = 0.46 * S;
  const altarH = 0.66 * S;
  const altarD = 0.38 * S;
  const altarZ = rPlinthBot * 0.94 + altarD * 0.34;
  const brazierX = rPlinthBot * 0.78;
  const brazierZ = rPlinthBot * 0.58;
  const rBrazier = 0.125 * S;

  const L = strictLayout({
    S, totalH, rPlinthBot, plinthBotH, rPlinthMid, plinthMidH, rCollar, collarH, plinthTopY,
    shaftW, shaftD, capH, bodySpanH, lowerShaftH, chamberH, upperShaftH,
    chamberBotY, chamberTopY, chamberCenterY, crownBaseY,
    pillarW, pillarD, pillarOffsetX,
    rCore, coreH, rRing,
    altarW, altarH, altarD, altarZ, brazierX, brazierZ, rBrazier,
    hasRuneRing, hasAltarPedestal
  });

  const matStone = makeMat('mat_monolith_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matDarkStone = makeMat('mat_monolith_dark_stone', 'secondary_trim', {
    color: pal.darkStone, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_monolith_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_monolith_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matMoss = makeMat('mat_monolith_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'stone'
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.42,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  registerMaterialEffect(matRuneCore, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

  const matCrystalAura = makeMat('mat_rune_crystal_aura', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  const matRuneSteleDecal = makeCanvasDecal('mat_rune_stele_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 48);
    ctx2d.lineTo(w * 0.5, h - 48);
    ctx2d.stroke();

    ctx2d.lineWidth = 11;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.74, h * 0.38);
    ctx2d.lineTo(w * 0.5, h * 0.58);
    ctx2d.lineTo(w * 0.26, h * 0.38);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.38, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();

    for (const cy of [0.68, 0.78, 0.87]) {
      ctx2d.lineWidth = 9;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.26, h * (cy - 0.04));
      ctx2d.lineTo(w * 0.5, h * cy);
      ctx2d.lineTo(w * 0.74, h * (cy - 0.04));
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 512, tint: runeHex, roughness: 0.22, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.36,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.36,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matRuneSealDecal = makeCanvasDecal('mat_rune_seal_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.42;
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';

    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.74, cy + Math.sin(a) * rad * 0.74);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.98, cy + Math.sin(a) * rad * 0.98);
      ctx2d.stroke();
    }

    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.56);
    ctx2d.lineTo(cx + rad * 0.46, cy);
    ctx2d.lineTo(cx, cy + rad * 0.56);
    ctx2d.lineTo(cx - rad * 0.46, cy);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, tint: runeHex, roughness: 0.22, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.40,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.40,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_slate;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_monolith_stone) matByName.mat_monolith_stone.color.set(p.stone);
    if (matByName.mat_monolith_dark_stone) matByName.mat_monolith_dark_stone.color.set(p.darkStone);
    if (matByName.mat_monolith_bronze) matByName.mat_monolith_bronze.color.set(p.bronze);
    if (matByName.mat_monolith_iron) matByName.mat_monolith_iron.color.set(p.iron);
    if (matByName.mat_monolith_moss) matByName.mat_monolith_moss.color.set(p.moss);
    if (matByName.mat_rune_crystal_aura) matByName.mat_rune_crystal_aura.color.set(p.glass);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_rune_core, gHex, 0.42);
      setNightEmissive(matByName.mat_rune_core, gHex, 1.50);
    }
    if (matByName.mat_rune_stele_decal) {
      matByName.mat_rune_stele_decal.color.set(gHex);
      setDayEmissive(matByName.mat_rune_stele_decal, gHex, 0.36);
      setNightEmissive(matByName.mat_rune_stele_decal, gHex, 1.35);
    }
    if (matByName.mat_rune_seal_decal) {
      matByName.mat_rune_seal_decal.color.set(gHex);
      setDayEmissive(matByName.mat_rune_seal_decal, gHex, 0.40);
      setNightEmissive(matByName.mat_rune_seal_decal, gHex, 1.40);
    }
  });

  const makeOctagonPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Stone Plinth (flush at y = 0)
  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinthBot), L.plinthBotH, 0.018 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const plinthBotMesh = markNamedPart(makeMesh('monolith_plinth_base', plinthBotGeo, matDarkStone));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinthMid), L.plinthMidH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.026 * S, bevelSegments: 2
  }));
  const plinthMidMesh = markNamedPart(makeMesh('monolith_plinth_mid', plinthMidGeo, matStone));
  plinthMidMesh.position.set(0, L.plinthBotH + L.plinthMidH * 0.5, 0);
  animGroup.add(plinthMidMesh);
  plinthMidGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rCollar), L.collarH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 1
  }));
  const collarMesh = markNamedPart(makeMesh('monolith_plinth_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthBotH + L.plinthMidH + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.22 * S, 0.018 * S, {
    segments: 2, smoothness: 2.5, taper: 0.76
  }));
  const clampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.14 * S, 0.045 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bx = Math.cos(ang) * (L.rPlinthMid * 0.92);
    const bz = Math.sin(ang) * (L.rPlinthMid * 0.92);
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matStone);
    buttress.position.set(bx, L.plinthBotH + 0.10 * S, bz);
    buttress.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(buttress);

    const clamp = makeMesh(`plinth_clamp_${i + 1}`, clampPlateGeo, matBronze);
    clamp.position.set(Math.cos(ang) * (L.rPlinthBot * 0.93), L.plinthBotH * 0.55, Math.sin(ang) * (L.rPlinthBot * 0.93));
    clamp.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(clamp);

    const riv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matIron);
    riv.position.set(Math.cos(ang) * (L.rPlinthBot * 0.96), L.plinthBotH * 0.62, Math.sin(ang) * (L.rPlinthBot * 0.96));
    animGroup.add(riv);

    makeStrutBetween(
      `plinth_conduit_${i + 1}`,
      [bx * 0.92, L.plinthBotH + 0.18 * S, bz * 0.92],
      [Math.cos(ang) * (L.shaftW * 0.44), L.plinthTopY + L.lowerShaftH * 0.58, Math.sin(ang) * (L.shaftD * 0.44)],
      [0.022 * S, 0.016 * S],
      matBronze,
      { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
    );
  }
  buttressGeo.dispose(); clampPlateGeo.dispose();

  // Asymmetric mossy boulders embedded into plinth edges (y >= 0 safe)
  const mossRockSpecs = [
    { x: -L.rPlinthBot * 0.78, z: -L.rPlinthBot * 0.32, rad: 0.13 * S, seed: 11 },
    { x: L.rPlinthBot * 0.64, z: -L.rPlinthBot * 0.62, rad: 0.10 * S, seed: 23 }
  ];
  for (const [idx, sp] of mossRockSpecs.entries()) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(sp.rad, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1, seed: sp.seed
    })));
    const rock = makeMesh(`plinth_moss_rock_${idx + 1}`, rGeo, matMoss);
    rock.position.set(sp.x, sp.rad * 0.76, sp.z);
    rock.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(rock);
    rGeo.dispose();
  }

  // 2. Lower Carved Monolith Shaft + Front/Back Glowing Rune Stele Decals
  const lowerShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.lowerShaftH + 0.02 * S, L.shaftD, 0.032 * S, {
    segments: 2, smoothness: 2.4, taper: 0.92
  }));
  const lowerShaftMesh = markNamedPart(makeMesh('monolith_lower_shaft', lowerShaftGeo, matStone));
  lowerShaftMesh.position.set(0, L.plinthTopY + L.lowerShaftH * 0.5 - 0.01 * S, 0);
  animGroup.add(lowerShaftMesh);
  lowerShaftGeo.dispose();

  mountSurfaceDecal('monolith_rune_front', lowerShaftMesh, matRuneSteleDecal, [L.shaftW * 0.54, L.lowerShaftH * 0.76], {
    face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('monolith_rune_back', lowerShaftMesh, matRuneSteleDecal, [L.shaftW * 0.54, L.lowerShaftH * 0.76], {
    face: '-z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
  });

  // Lower & Upper Bronze Containment Collars
  const lowerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.04, 0.075 * S, L.shaftD * 1.04, 0.014 * S, 2, 2.5));
  const lowerBand = markNamedPart(makeMesh('monolith_chamber_lower_band', lowerBandGeo, matBronze));
  lowerBand.position.set(0, L.chamberBotY, 0);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const upperBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.96, 0.072 * S, L.shaftD * 0.96, 0.014 * S, 2, 2.5));
  const upperBand = markNamedPart(makeMesh('monolith_chamber_upper_band', upperBandGeo, matBronze));
  upperBand.position.set(0, L.chamberTopY, 0);
  animGroup.add(upperBand);
  upperBandGeo.dispose();

  // 3. Twin Split Stone Pillars Framing the Open Trial Core Chamber
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.chamberH + 0.04 * S, L.pillarD, 0.022 * S, {
    segments: 2, smoothness: 2.4, taper: 0.92
  }));
  const pillarSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.chamberH * 0.86, 0.056 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pillar = markNamedPart(makeMesh(`monolith_pillar_${tag}`, pillarGeo, matStone));
    pillar.position.set(sx * L.pillarOffsetX, L.chamberCenterY, 0);
    animGroup.add(pillar);

    const spine = makeMesh(`monolith_pillar_spine_${tag}`, pillarSpineGeo, matIron);
    spine.position.set(sx * (L.pillarOffsetX + L.pillarW * 0.48), L.chamberCenterY, 0);
    animGroup.add(spine);

    const emitterCap = makeMesh(`monolith_emitter_cap_${tag}`, rivetGeo, matRuneCore, false);
    emitterCap.position.set(sx * (L.pillarOffsetX - L.pillarW * 0.46), L.chamberCenterY, 0);
    emitterCap.scale.set(1.2, 1.8, 1.2);
    animGroup.add(emitterCap);
  }
  pillarGeo.dispose(); pillarSpineGeo.dispose(); rivetGeo.dispose();

  // 4. Upper Tapered Lintel + Faceted Obelisk Pyramidion Crown
  const upperShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.88, L.upperShaftH + 0.02 * S, L.shaftD * 0.88, 0.028 * S, {
    segments: 2, smoothness: 2.4, taper: 0.78
  }));
  const upperShaftMesh = markNamedPart(makeMesh('monolith_upper_shaft', upperShaftGeo, matStone));
  upperShaftMesh.position.set(0, L.chamberTopY + L.upperShaftH * 0.5, 0);
  animGroup.add(upperShaftMesh);
  upperShaftGeo.dispose();

  // Asymmetric bronze repair strap on upper-left shoulder (+X)
  const repairStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, L.shaftD * 0.86, 0.010 * S, 1, 2.8));
  const repairStrap = makeMesh('monolith_asymmetric_clasp', repairStrapGeo, matBronze);
  repairStrap.position.set(L.shaftW * 0.34, L.chamberTopY + L.upperShaftH * 0.58, 0);
  repairStrap.rotation.z = -0.18;
  animGroup.add(repairStrap);
  repairStrapGeo.dispose();

  const crownSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.shaftW * 0.48, 0],
    [L.shaftW * 0.36, L.capH * 0.34],
    [L.shaftW * 0.14, L.capH * 0.78],
    [0, L.capH]
  ], 4, [1.0, 1.0, L.shaftD / L.shaftW])));
  const crownSpire = markNamedPart(makeMesh('monolith_crown_spire', crownSpireGeo, matDarkStone));
  crownSpire.position.set(0, L.crownBaseY - 0.015 * S, 0);
  crownSpire.rotation.y = Math.PI * 0.25;
  animGroup.add(crownSpire);
  crownSpireGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.045 * S, 0.045 * S],
    [0.022 * S, 0.14 * S],
    [0, 0.20 * S]
  ], 8));
  const finial = markNamedPart(makeMesh('monolith_apex_finial', finialGeo, matBronze));
  finial.position.set(0, L.crownBaseY + L.capH - 0.05 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const apexGem = makeMesh('monolith_apex_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matRuneCore, false);
  apexGem.position.set(0, L.crownBaseY + L.capH + 0.05 * S, 0);
  animGroup.add(apexGem);

  // 5. Levitating Trial Crystal Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.75 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.coreH * 0.5],
    [L.rCore * 0.76, -L.coreH * 0.16],
    [L.rCore, L.coreH * 0.06],
    [L.rCore * 0.62, L.coreH * 0.30],
    [0, L.coreH * 0.5]
  ], 6)));
  const coreCrystal = markNamedPart(makeMesh('trial_core_crystal', coreCrystalGeo, matRuneCore, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);

  const coreAura = makeMesh('trial_core_aura', coreCrystalGeo, matCrystalAura, false);
  coreAura.scale.set(1.22, 1.14, 1.22);
  coreAura.userData.allowFloat = true;
  corePivot.add(coreAura);
  coreCrystalGeo.dispose();

  const coreCageGeo = new THREE.TorusGeometry(L.rCore * 1.36, 0.014 * S, 8, 16);
  const coreCageA = makeMesh('trial_core_gimbal_a', coreCageGeo, matBronze, false);
  coreCageA.rotation.x = Math.PI * 0.35;
  coreCageA.userData.allowFloat = true;
  corePivot.add(coreCageA);

  const coreCageB = makeMesh('trial_core_gimbal_b', coreCageGeo, matBronze, false);
  coreCageB.rotation.set(Math.PI * 0.35, Math.PI * 0.5, 0);
  coreCageB.userData.allowFloat = true;
  corePivot.add(coreCageB);
  coreCageGeo.dispose();

  // 6. Optional Orbiting Rune Halo Ring (hasRuneRing)
  if (L.hasRuneRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.chamberCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.55 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.16, 0, -0.10] });

    const ringPts = [];
    const ringSegs = 24;
    for (let i = 0; i < ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.024 * S, {
      closed: true, tubularSeg: 32, radialSeg: 8, profile: 'd_trim', aspect: 1.5
    }));
    const ringMesh = markNamedPart(makeMesh('trial_rune_halo_ring', ringGeo, matBronze, false));
    ringMesh.userData.allowFloat = true;
    ringOffset.add(ringMesh);
    ringGeo.dispose();

    const wardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.085 * S, 0.145 * S, 0.048 * S, 0.010 * S, 1, 2.8)));
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const wx = Math.cos(a) * (L.rRing + 0.015 * S);
      const wz = Math.sin(a) * (L.rRing + 0.015 * S);
      const ward = makeMesh(`rune_ring_ward_${i + 1}`, wardGeo, matDarkStone, false);
      ward.position.set(wx, 0, wz);
      ward.rotation.y = -a + Math.PI * 0.5;
      ward.userData.allowFloat = true;
      ringOffset.add(ward);

      const pip = makeMesh(`rune_ring_pip_${i + 1}`, pipGeo, matRuneCore, false);
      pip.position.set(Math.cos(a) * (L.rRing + 0.042 * S), 0, Math.sin(a) * (L.rRing + 0.042 * S));
      pip.userData.allowFloat = true;
      ringOffset.add(pip);
    }
    wardGeo.dispose(); pipGeo.dispose();
  }

  // 7. Optional Front Trial Activation Altar & Flanking Braziers (hasAltarPedestal)
  const altarNodes = [];
  if (L.hasAltarPedestal) {
    const altarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.altarW, L.altarH, L.altarD, 0.022 * S, {
      segments: 2, smoothness: 2.5, taper: 0.86
    }));
    const altarBase = markNamedPart(makeMesh('trial_altar_pedestal', altarBaseGeo, matStone));
    altarBase.position.set(0, L.altarH * 0.5, L.altarZ);
    animGroup.add(altarBase);
    altarNodes.push(altarBase);
    altarBaseGeo.dispose();

    const altarTopGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.altarW * 0.96, 0.09 * S, L.altarD * 0.96, 0.042 * S, 0.028 * S, 0.012 * S, { upAxis: '+y' }));
    const altarTop = markNamedPart(makeMesh('trial_altar_basin', altarTopGeo, matDarkStone));
    altarTop.position.set(0, L.altarH + 0.045 * S, L.altarZ);
    animGroup.add(altarTop);
    altarNodes.push(altarTop);
    altarTopGeo.dispose();

    mountSurfaceDecal('trial_altar_rune_seal', altarTop, matRuneSealDecal, [L.altarD * 0.62, L.altarD * 0.62], {
      face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.026 * S, parent: animGroup
    });

    const altarTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.altarW * 0.86, 0.045 * S, 0.032 * S, 0.008 * S, 1, 2.8));
    const altarTrim = makeMesh('trial_altar_front_trim', altarTrimGeo, matBronze);
    altarTrim.position.set(0, L.altarH * 0.72, L.altarZ + L.altarD * 0.48);
    animGroup.add(altarTrim);
    altarTrimGeo.dispose();

    const brazierStandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 1.05, 0],
      [L.rBrazier * 0.72, 0.10 * S],
      [L.rBrazier * 0.58, 0.34 * S],
      [L.rBrazier * 1.12, 0.42 * S],
      [L.rBrazier * 0.96, 0.48 * S],
      [0, 0.44 * S]
    ], 8));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.64, {
      wSeg: 8, hSeg: 6, amp: 0.15, freq: 2.8, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 31
    })));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const stand = markNamedPart(makeMesh(`trial_brazier_${tag}`, brazierStandGeo, matIron));
      stand.position.set(sx * L.brazierX, 0, L.brazierZ);
      animGroup.add(stand);

      const ember = makeMesh(`trial_brazier_ember_${tag}`, emberGeo, matRuneCore, false);
      ember.position.set(sx * L.brazierX, 0.46 * S, L.brazierZ);
      animGroup.add(ember);
    }
    brazierStandGeo.dispose(); emberGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  const entryZ = L.hasAltarPedestal ? L.altarZ + L.altarD * 0.5 + 0.18 * S : L.rPlinthBot + 0.18 * S;
  addSocket('front_entry', animGroup, [0, 0, entryZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownBaseY + L.capH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthBotMesh, lowerShaftMesh, upperShaftMesh, crownSpire], {
    name: 'col_monolith_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasAltarPedestal && altarNodes.length > 0) {
    addAutoCollider(altarNodes, {
      name: 'col_trial_altar',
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