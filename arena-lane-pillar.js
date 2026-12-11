// Asset: arena_lane_pillar | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi arena lane pillar with stepped plinth, recessed lane crest bays,
// modular armor bands, optional chained heraldic banner, and articulated beacon core.

export const meta = {
  id: 'arena_lane_pillar',
  name: 'Arena Lane Pillar',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lane_marker', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['arena', 'pillar', 'lane', 'monolith', 'beacon', 'gameplay', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown capital deck above the energy cup for optional VFX or ornaments',
    vfx_beacon: 'Center of the rotating energy core crystal for aura or pulse VFX',
    wall_mount: 'Front shaft emblem mount facing +Z for lane indicators or status crests'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_marble',
      options: ['cobalt_marble', 'crimson_obsidian', 'jade_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSideBanner: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Arena Pillar',
      values: { colorway: 'cobalt_marble', accentColor: '', pillarHeight: 3.4, bandCount: 2, hasSideBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lane Marker',
      values: { colorway: 'jade_citadel', accentColor: '', pillarHeight: 2.6, bandCount: 1, hasSideBanner: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Obelisk',
      values: { colorway: 'crimson_obsidian', accentColor: '', pillarHeight: 4.2, bandCount: 3, hasSideBanner: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Beacon Pillar',
      values: { colorway: 'cobalt_marble', accentColor: '#00E5FF', pillarHeight: 3.6, bandCount: 2, hasSideBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Armored Bare Monolith',
      values: { colorway: 'crimson_obsidian', accentColor: '#FF9E2C', pillarHeight: 3.2, bandCount: 3, hasSideBanner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_lane_brazier',
    'arena_spawn_pedestal',
    'arena_barrier_gate',
    'arena_rune_turret'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_marble', 'crimson_obsidian', 'jade_citadel'], 'cobalt_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 2.6, 4.2, 3.4);
  const bandCount = clampInt(options.bandCount, 1, 3, 2);
  const hasSideBanner = options.hasSideBanner !== undefined ? Boolean(options.hasSideBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, bandCount, hasSideBanner, nightMode, scale: scaleVal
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
    cobalt_marble:    { stone: '#CBD2DC', trimStone: '#6E7785', iron: '#3A424E', brass: '#D4A24C', cloth: '#2F6FD6', glow: '#00E5FF', decalBg: '#23334C' },
    crimson_obsidian: { stone: '#4B505B', trimStone: '#32363F', iron: '#2A2E37', brass: '#DFAA4E', cloth: '#C93B4B', glow: '#FF5E3A', decalBg: '#3D1E24' },
    jade_citadel:     { stone: '#B9C7BE', trimStone: '#5B6D65', iron: '#36413D', brass: '#D8B058', cloth: '#2E7D5B', glow: '#39F0A8', decalBg: '#1E3B30' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_marble;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = pillarHeight * S;
  const plinthW = 1.18 * S;
  const plinthH = 0.22 * S;
  const plinthMidW = 0.98 * S;
  const plinthMidH = 0.20 * S;
  const plinthCollarW = 0.84 * S;
  const plinthCollarH = 0.08 * S;
  const shaftBaseY = plinthH + plinthMidH + plinthCollarH - 0.04 * S;
  const capNeckH = 0.14 * S;
  const capCorniceH = 0.18 * S;
  const capCupH = 0.09 * S;
  const crownClearH = 0.72 * S;
  const shaftH = Math.max(1.25 * S, totalH - shaftBaseY - capNeckH - capCorniceH - crownClearH);
  const shaftW = 0.72 * S;
  const shaftTaper = 0.88;
  const shaftTopY = shaftBaseY + shaftH;
  const capNeckW = shaftW * shaftTaper + 0.08 * S;
  const capW = 0.94 * S;
  const capTopY = shaftTopY + capNeckH + capCorniceH - 0.04 * S;
  const emblemY = shaftBaseY + shaftH * 0.56;
  const coreY = capTopY + 0.36 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, totalH,
    plinthW, plinthH, plinthMidW, plinthMidH, plinthCollarW, plinthCollarH,
    shaftBaseY, shaftH, shaftW, shaftTaper, shaftTopY,
    capNeckW, capNeckH, capW, capCorniceH, capCupH, capTopY,
    emblemY, coreY, smooth, bandCount, hasSideBanner
  });

  const evalShaftHalfW = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
    return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t);
  };

  const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matTrimStone = makeMat('mat_pillar_trim_stone', 'secondary_trim', {
    color: pal.trimStone, roughness: 0.82, metalness: 0.04, weathering: 'subtle'
  });
  const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_pillar_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_pillar_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matEmblemDecal = makeCanvasDecal('mat_lane_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.80, h * 0.42);
    ctx2d.lineTo(w * 0.68, h * 0.42);
    ctx2d.lineTo(w * 0.5, h * 0.25);
    ctx2d.lineTo(w * 0.32, h * 0.42);
    ctx2d.lineTo(w * 0.20, h * 0.42);
    ctx2d.closePath();
    ctx2d.fillStyle = glowHex;
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, h * 0.54);
    ctx2d.lineTo(w * 0.74, h * 0.54);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LANE I', w * 0.5, h * 0.73, w - 96);
  }, {
    width: 256, height: 320, roughness: 0.36, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_marble;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
    if (matByName.mat_pillar_trim_stone) matByName.mat_pillar_trim_stone.color.set(p.trimStone);
    if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
    if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
    if (matByName.mat_pillar_cloth) matByName.mat_pillar_cloth.color.set(p.cloth);
    if (matByName.mat_pillar_core) {
      matByName.mat_pillar_core.color.set(gHex);
      setDayEmissive(matByName.mat_pillar_core, gHex, 0.22);
      setNightEmissive(matByName.mat_pillar_core, gHex, 1.45);
    }
    if (matByName.mat_lane_emblem_decal) {
      setDayEmissive(matByName.mat_lane_emblem_decal, gHex, 0.10);
      setNightEmissive(matByName.mat_lane_emblem_decal, gHex, 0.55);
    }
  });

  // 1. Stepped Plinth Base & Corner Buttresses
  const plinthLowGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.036 * S, 2, L.smooth);
  const plinthLow = markNamedPart(makeMesh('pillar_plinth_low', plinthLowGeo, matTrimStone));
  plinthLow.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthMidGeo = makeRoundedBox(L.plinthMidW, L.plinthMidH, L.plinthMidW, 0.030 * S, 2, L.smooth, 0.94);
  const plinthMid = markNamedPart(makeMesh('pillar_plinth_mid', plinthMidGeo, matStone));
  plinthMid.position.set(0, L.plinthH - 0.012 * S + L.plinthMidH * 0.5, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCollarW, L.plinthCollarH, L.plinthCollarW, 0.018 * S, 2, 2.6));
  const plinthCollar = markNamedPart(makeMesh('pillar_plinth_collar', plinthCollarGeo, matIron));
  plinthCollar.position.set(0, L.plinthH + L.plinthMidH - 0.024 * S + L.plinthCollarH * 0.5, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0.22 * S, 0.14 * S], [0.07 * S, 0.36 * S], [0, 0.36 * S]],
    0.15 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  for (const [bIdx, bYaw] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, -Math.PI * 0.5]]) {
    const buttress = makeMesh(`pillar_buttress_${bIdx}`, buttressGeo, matTrimStone);
    const offsetR = L.shaftW * 0.44;
    buttress.position.set(Math.sin(bYaw) * offsetR, L.plinthH - 0.015 * S, Math.cos(bYaw) * offsetR);
    buttress.rotation.y = bYaw;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // 2. Main Tapered Monolith Shaft & Conformal Corner Armor Pilasters
  const shaftGeo = makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.044 * S, 2, L.smooth, L.shaftTaper);
  const shaftMesh = markNamedPart(makeMesh('pillar_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const rBotCorner = L.shaftW * 0.5 - 0.018 * S;
  const rTopCorner = L.shaftW * 0.5 * L.shaftTaper - 0.018 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilasterGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
          [sx * rBotCorner, L.shaftBaseY + 0.03 * S, sz * rBotCorner],
          [sx * rTopCorner, L.shaftTopY - 0.02 * S, sz * rTopCorner]
        ],
        [
          { t: 0, profile: 'rect', scaleX: 0.092 * S, scaleY: 0.092 * S },
          { t: 1, profile: 'rect', scaleX: 0.082 * S, scaleY: 0.082 * S }
        ],
        { tubularSeg: 4, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
      ));
      const pilaster = makeMesh(`pillar_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matIron);
      animGroup.add(pilaster);
      pilasterGeo.dispose();
    }
  }

  // 3. Modular Forged Armor Bands & Brass Rivets (bandCount: 1..3)
  const bandFracsMap = {
    1: [0.24],
    2: [0.22, 0.84],
    3: [0.16, 0.34, 0.85]
  };
  const bandFracs = bandFracsMap[L.bandCount] || bandFracsMap[2];
  const rRivet = 0.022 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [bIdx, frac] of bandFracs.entries()) {
    const yBand = L.shaftBaseY + L.shaftH * frac;
    const bandHalfW = evalShaftHalfW(yBand) + 0.032 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandHalfW * 2, 0.092 * S, bandHalfW * 2, 0.016 * S, 1, 2.8));
    const bandMesh = markNamedPart(makeMesh(`pillar_armor_band_${bIdx + 1}`, bandGeo, matIron));
    bandMesh.position.set(0, yBand, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const trimHalfW = bandHalfW + 0.012 * S;
    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(trimHalfW * 2, 0.026 * S, trimHalfW * 2, 0.008 * S, 1, 2.8));
    const trimMesh = makeMesh(`pillar_band_trim_${bIdx + 1}`, trimGeo, matBrass);
    trimMesh.position.set(0, yBand, 0);
    animGroup.add(trimMesh);
    trimGeo.dispose();

    for (const [rIdx, rx, rz] of [
      [1, -bandHalfW * 0.55, bandHalfW + 0.004 * S],
      [2, bandHalfW * 0.55, bandHalfW + 0.004 * S],
      [3, -bandHalfW * 0.55, -(bandHalfW + 0.004 * S)],
      [4, bandHalfW * 0.55, -(bandHalfW + 0.004 * S)],
      [5, bandHalfW + 0.004 * S, 0],
      [6, -(bandHalfW + 0.004 * S), 0]
    ]) {
      const rv = makeMesh(`pillar_band_${bIdx + 1}_rivet_${rIdx}`, rivetGeo, matBrass);
      rv.position.set(rx, yBand, rz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 4. Front & Rear Recessed Lane Emblem Bays + 512px Crest Decals
  const bayW = 0.44 * S;
  const bayH = 0.52 * S;
  const bayD = 0.11 * S;
  const bayRecess = 0.048 * S;
  const zShaftAtBayBot = evalShaftHalfW(L.emblemY - bayH * 0.5);
  const bayCenterZ = zShaftAtBayBot + 0.022 * S;

  const frontBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.056 * S, bayRecess, 0.014 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('pillar_emblem_bay_front', frontBayGeo, matBrass));
  frontBay.position.set(0, L.emblemY, bayCenterZ);
  animGroup.add(frontBay);
  frontBayGeo.dispose();

  mountSurfaceDecal('pillar_emblem_decal_front', frontBay, matEmblemDecal, [0.30 * S, 0.38 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: bayRecess,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const backBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.056 * S, bayRecess, 0.014 * S, { upAxis: '-z' });
  const backBay = markNamedPart(makeMesh('pillar_emblem_bay_back', backBayGeo, matBrass));
  backBay.position.set(0, L.emblemY, -bayCenterZ);
  animGroup.add(backBay);
  backBayGeo.dispose();

  mountSurfaceDecal('pillar_emblem_decal_back', backBay, matEmblemDecal, [0.30 * S, 0.38 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: bayRecess,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Stepped Crown Capital, Recessed Emitter Cup & 4 Brass Prongs
  const capNeckGeo = makeRoundedBox(L.capNeckW, L.capNeckH, L.capNeckW, 0.024 * S, 2, L.smooth, 1.16);
  const capNeck = markNamedPart(makeMesh('pillar_capital_neck', capNeckGeo, matTrimStone));
  capNeck.position.set(0, L.shaftTopY - 0.02 * S + L.capNeckH * 0.5, 0);
  animGroup.add(capNeck);
  capNeckGeo.dispose();

  const capCorniceGeo = makeRoundedBox(L.capW, L.capCorniceH, L.capW, 0.030 * S, 2, L.smooth);
  const capCornice = markNamedPart(makeMesh('pillar_capital_cornice', capCorniceGeo, matStone));
  capCornice.position.set(0, L.shaftTopY + L.capNeckH - 0.04 * S + L.capCorniceH * 0.5, 0);
  animGroup.add(capCornice);
  capCorniceGeo.dispose();

  const cupGeo = makeRecessedPanel(0.58 * S, L.capCupH, 0.58 * S, 0.075 * S, 0.052 * S, 0.014 * S, { upAxis: '+y' });
  const cupMesh = markNamedPart(makeMesh('pillar_emitter_cup', cupGeo, matIron));
  cupMesh.position.set(0, L.capTopY + L.capCupH * 0.5 - 0.015 * S, 0);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const emitterPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.024 * S, 0.36 * S, 0.008 * S, 1, 2.8));
  const emitterPad = makeMesh('pillar_emitter_pad', emitterPadGeo, matCore, false);
  emitterPad.position.set(0, L.capTopY + 0.026 * S, 0);
  animGroup.add(emitterPad);
  emitterPadGeo.dispose();

  const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0], [0.075 * S, 0], [0.055 * S, 0.14 * S], [0, 0.22 * S], [-0.055 * S, 0.14 * S]],
    0.095 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const horn = makeMesh(`pillar_crown_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hornGeo, matBrass);
      horn.position.set(sx * (L.capW * 0.42), L.capTopY - 0.02 * S, sz * (L.capW * 0.42));
      horn.rotation.y = Math.atan2(sx, sz);
      animGroup.add(horn);

      const prongGeo = makeTaperedTube(
        [
          [sx * 0.22 * S, L.capTopY - 0.01 * S, sz * 0.22 * S],
          [sx * 0.28 * S, L.capTopY + 0.24 * S, sz * 0.28 * S],
          [sx * 0.19 * S, L.capTopY + 0.44 * S, sz * 0.19 * S]
        ],
        [0.036 * S, 0.028 * S, 0.014 * S],
        10, 8, { profile: 'round', capEnds: true }
      );
      const prong = makeMesh(`pillar_crown_prong_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, prongGeo, matBrass);
      animGroup.add(prong);
      prongGeo.dispose();
    }
  }
  hornGeo.dispose();

  // 6. Articulated Energy Core Beacon (`core_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.7 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.185 * S, 0)));
  crystalGeo.scale(0.84, 1.48, 0.84);
  const crystalMesh = markNamedPart(makeMesh('pillar_beacon_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const gyroRingGeo = new THREE.TorusGeometry(0.245 * S, 0.020 * S, 8, 22);
  const gyroRing = markNamedPart(makeMesh('pillar_beacon_ring', gyroRingGeo, matBrass));
  gyroRing.rotation.x = Math.PI * 0.42;
  gyroRing.userData.allowFloat = true;
  corePivot.add(gyroRing);
  gyroRingGeo.dispose();

  // 7. Hero Asymmetric Accent: Side Heraldic Lane Banner + Counterbalance Rune Conduit
  const conduitX = -(evalShaftHalfW(L.shaftBaseY + 0.35 * S) + 0.025 * S);
  const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.56 * S, 0.14 * S, 0.016 * S, 1, 2.8));
  const conduitBox = markNamedPart(makeMesh('pillar_side_conduit', conduitGeo, matIron));
  conduitBox.position.set(conduitX, L.shaftBaseY + 0.30 * S, 0);
  animGroup.add(conduitBox);
  conduitGeo.dispose();

  const conduitGlowGeo = makeRoundedBox(0.032 * S, 0.34 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  const conduitGlow = makeMesh('pillar_conduit_strip', conduitGlowGeo, matCore, false);
  conduitGlow.position.set(conduitX - 0.042 * S, L.shaftBaseY + 0.30 * S, 0);
  animGroup.add(conduitGlow);
  conduitGlowGeo.dispose();

  if (L.hasSideBanner) {
    const armY = L.shaftTopY - 0.18 * S;
    const xWallArm = evalShaftHalfW(armY);
    const armEndX = xWallArm + 0.58 * S;

    makeStrutBetween('banner_bracket_arm', [xWallArm - 0.03 * S, armY, 0], [armEndX, armY, 0], 0.028 * S, matIron, {
      parent: animGroup, embed: 0.02 * S
    });
    makeStrutBetween('banner_bracket_brace', [evalShaftHalfW(armY - 0.34 * S) - 0.03 * S, armY - 0.34 * S, 0], [armEndX - 0.16 * S, armY, 0], 0.022 * S, matIron, {
      parent: animGroup, embed: 0.025 * S
    });

    const finialGeo = makeLatheProfile(
      [[0, 0], [0.036 * S, 0.02 * S], [0.046 * S, 0.055 * S], [0.022 * S, 0.11 * S], [0, 0.16 * S]],
      10
    );
    const finialMesh = makeMesh('banner_arm_finial', finialGeo, matBrass);
    finialMesh.rotation.z = -Math.PI * 0.5;
    finialMesh.position.set(armEndX - 0.01 * S, armY, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const barCenterX = xWallArm + 0.31 * S;
    const barY = armY - 0.14 * S;
    for (const dx of [-0.14 * S, 0.14 * S]) {
      makeStrutBetween(`banner_chain_${dx > 0 ? 'outer' : 'inner'}`, [barCenterX + dx, armY, 0], [barCenterX + dx, barY, 0], 0.011 * S, matBrass, {
        parent: animGroup, embed: 0.015 * S
      });
    }

    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.042 * S, 0.048 * S, 0.010 * S, 1, 2.8));
    const crossBar = markNamedPart(makeMesh('banner_crossbar', crossBarGeo, matBrass));
    crossBar.position.set(barCenterX, barY, 0);
    animGroup.add(crossBar);
    crossBarGeo.dispose();

    const bannerH = Math.min(0.86 * S, L.shaftH * 0.44);
    const bannerGeo = makeSubdividedSheet(0.38 * S, bannerH, 0.022 * S, {
      segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
      pleatAmp: 0.014 * S, pleatCount: 3, centered: false
    });
    const bannerMesh = markNamedPart(makeMesh('pillar_lane_banner', bannerGeo, matCloth));
    bannerMesh.position.set(barCenterX, barY - 0.01 * S, 0);
    animGroup.add(bannerMesh);
    bannerGeo.dispose();

    const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.036 * S, 0.040 * S, 0.008 * S, 1, 2.8));
    const hemBar = makeMesh('banner_hem_weight', hemBarGeo, matBrass);
    hemBar.position.set(barCenterX, barY - bannerH - 0.005 * S, 0);
    animGroup.add(hemBar);
    hemBarGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_beacon', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('wall_mount', animGroup, [0, L.emblemY, bayCenterZ + bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthLow, plinthMid, plinthCollar], {
    name: 'col_pillar_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([shaftMesh, capNeck, capCornice, cupMesh], {
    name: 'col_pillar_shaft',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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