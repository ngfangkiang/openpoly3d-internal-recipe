// Asset: alien_figure_statue | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi alien sentinel figure statue on a tiered xenolith plinth with glyph tablet, ceremonial star-staff, and optional astral halo & crystals.

export const meta = {
  id: 'alien_figure_statue',
  name: 'Alien Figure Statue',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'landmark_focal', 'night_glow', 'customizable_colorway'],
  sceneTags: ['alien', 'statue', 'monument', 'exoplanet', 'scifi', 'relic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    front_entry: 'Ground-level offering point directly in front of the statue plinth',
    roof_mount: 'Crown apex above the alien statue head for status VFX or floating beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_teal',
      options: ['obsidian_teal', 'sandstone_amber', 'amethyst_void']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.3,
      min: 1.8,
      max: 2.8,
      step: 0.1
    },
    hasHaloAndCrystals: {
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
      label: 'Obsidian Astral Sentinel',
      values: { colorway: 'obsidian_teal', accentColor: '', statueHeight: 2.3, hasHaloAndCrystals: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Desert Idol',
      values: { colorway: 'sandstone_amber', accentColor: '', statueHeight: 1.8, hasHaloAndCrystals: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Void Monolith',
      values: { colorway: 'amethyst_void', accentColor: '', statueHeight: 2.8, hasHaloAndCrystals: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Awakened Exoplanet Shrine',
      values: { colorway: 'obsidian_teal', accentColor: '#00E5FF', statueHeight: 2.4, hasHaloAndCrystals: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Sandstone Elder',
      values: { colorway: 'sandstone_amber', accentColor: '#FF9E2C', statueHeight: 2.5, hasHaloAndCrystals: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alien_crystal_cluster',
    'exoplanet_glyph_obelisk',
    'bioluminescent_alien_pod',
    'xenolith_altar_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_teal', 'sandstone_amber', 'amethyst_void'], 'obsidian_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 1.8, 2.8, 2.3);
  const hasHaloAndCrystals = options.hasHaloAndCrystals !== undefined ? Boolean(options.hasHaloAndCrystals) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, statueHeight, hasHaloAndCrystals, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_teal: {
      plinth: '#3B4352',
      trim: '#566F73',
      statue: '#6D7D8C',
      bronze: '#C89B54',
      eye: '#141B24',
      glow: '#00E5FF'
    },
    sandstone_amber: {
      plinth: '#8F6E4E',
      trim: '#694B36',
      statue: '#BCA488',
      bronze: '#D9A74A',
      eye: '#1B1816',
      glow: '#FF9E2C'
    },
    amethyst_void: {
      plinth: '#39334D',
      trim: '#64547D',
      statue: '#827A9E',
      bronze: '#B4C0D0',
      eye: '#151220',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const H = statueHeight * S;
  const plinthBaseH = 0.22 * S;
  const plinthMidH = 0.42 * S;
  const plinthCapH = 0.10 * S;
  const plinthTopY = plinthBaseH + plinthMidH + plinthCapH;
  const figureH = H - plinthTopY;

  const plinthW = 1.18 * S;
  const plinthD = 1.12 * S;
  const plinthMidW = 0.88 * S;
  const plinthMidD = 0.84 * S;
  const plinthCapW = 0.96 * S;
  const plinthCapD = 0.92 * S;

  const tabletW = 0.44 * S;
  const tabletH = 0.28 * S;
  const tabletD = 0.06 * S;
  const tabletRecess = 0.032 * S;

  const robeH = figureH * 0.44;
  const waistY = plinthTopY + robeH;
  const torsoH = figureH * 0.27;
  const shoulderY = waistY + torsoH;
  const neckH = figureH * 0.08;
  const headCenterY = shoulderY + neckH + figureH * 0.11;
  const headH = figureH * 0.24;
  const headTopY = headCenterY + headH * 0.56;

  const rRobeBot = 0.27 * S;
  const rRobeWaist = 0.135 * S;
  const shoulderHalfW = 0.255 * S;
  const rHalo = 0.34 * S;
  const rStaffOrb = 0.058 * S;

  const L = strictLayout({
    S, H,
    plinthBaseH, plinthMidH, plinthCapH, plinthTopY, figureH,
    plinthW, plinthD, plinthMidW, plinthMidD, plinthCapW, plinthCapD,
    tabletW, tabletH, tabletD, tabletRecess,
    robeH, waistY, torsoH, shoulderY, neckH, headCenterY, headH, headTopY,
    rRobeBot, rRobeWaist, shoulderHalfW, rHalo, rStaffOrb
  });

  const matPlinth = makeMat('mat_alien_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.03,
    microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_alien_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'stone'
  });
  const matStatue = makeMat('mat_alien_statue', 'primary_surface', {
    color: pal.statue, roughness: 0.68, metalness: 0.06,
    microKind: 'stone', aoMode: 'cool'
  });
  const matBronze = makeMat('mat_alien_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEye = makeMat('mat_alien_eye', 'glass_clear', {
    color: pal.eye, roughness: 0.10, metalness: 0.24, hdrClearcoat: 0.9
  });
  const matCoreGlow = makeMat('mat_alien_core_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matCoreGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_alien_plinth) matByName.mat_alien_plinth.color.set(p.plinth);
    if (matByName.mat_alien_trim) matByName.mat_alien_trim.color.set(p.trim);
    if (matByName.mat_alien_statue) matByName.mat_alien_statue.color.set(p.statue);
    if (matByName.mat_alien_bronze) matByName.mat_alien_bronze.color.set(p.bronze);
    if (matByName.mat_alien_eye) matByName.mat_alien_eye.color.set(p.eye);
    if (matByName.mat_alien_core_glow) {
      matByName.mat_alien_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_alien_core_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_alien_core_glow, gHex, 1.45);
    }
  });

  // ---- 1. Tiered Xenolith Plinth ----
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.045 * S, 2, 2.45, 0.94));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matPlinth));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMidW, L.plinthMidH + 0.016 * S, L.plinthMidD, 0.036 * S, 2, 2.5, 0.92));
  const plinthMid = markNamedPart(makeMesh('plinth_mid', plinthMidGeo, matPlinth));
  plinthMid.position.set(0, L.plinthBaseH + L.plinthMidH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCapW, L.plinthCapH + 0.014 * S, L.plinthCapD, 0.026 * S, 2, 2.55, 1.04));
  const plinthCap = markNamedPart(makeMesh('plinth_cap', plinthCapGeo, matTrim));
  plinthCap.position.set(0, L.plinthBaseH + L.plinthMidH + L.plinthCapH * 0.5 - 0.007 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const plinthBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMidW * 0.99 + 0.024 * S, 0.042 * S, L.plinthMidD * 0.99 + 0.024 * S, 0.012 * S, 1, 2.8));
  const plinthBand = makeMesh('plinth_bronze_band', plinthBandGeo, matBronze);
  plinthBand.position.set(0, L.plinthBaseH + 0.028 * S, 0);
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.plinthMidH * 0.88, 0.082 * S, 0.016 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cl = makeMesh(`plinth_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBronze);
      cl.position.set(sx * (L.plinthMidW * 0.45), L.plinthBaseH + L.plinthMidH * 0.48, sz * (L.plinthMidD * 0.45));
      animGroup.add(cl);
    }
  }
  clampGeo.dispose();

  const tabletCenterY = L.plinthBaseH + L.plinthMidH * 0.52;
  const frontWallZ = L.plinthMidD * 0.5 * (1 - 0.08 * 0.52);
  const frontTabletGeo = makeRecessedPanel(L.tabletW, L.tabletH, L.tabletD, 0.036 * S, L.tabletRecess, 0.010 * S);
  const frontTablet = markNamedPart(makeMesh('plinth_glyph_tablet', frontTabletGeo, matTrim));
  frontTablet.position.set(0, tabletCenterY, frontWallZ + L.tabletD * 0.5 - 0.012 * S);
  animGroup.add(frontTablet);

  const backTablet = markNamedPart(makeMesh('plinth_back_tablet', frontTabletGeo, matTrim));
  backTablet.rotation.y = Math.PI;
  backTablet.position.set(0, tabletCenterY, -(frontWallZ + L.tabletD * 0.5 - 0.012 * S));
  animGroup.add(backTablet);
  frontTabletGeo.dispose();

  const matGlyphDecal = makeCanvasDecal('mat_alien_glyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: '#1B222C',
      primaryColor: pal.bronze,
      accentColor: glowHex
    });
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.bronze;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.065, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 320, roughness: 0.34, metalness: 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  mountSurfaceDecal('plinth_front_glyph_decal', frontTablet, matGlyphDecal, [L.tabletW * 0.78, L.tabletH * 0.72], {
    face: '+z', insideRecess: true, recessDepth: L.tabletRecess, surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('plinth_back_glyph_decal', backTablet, matGlyphDecal, [L.tabletW * 0.78, L.tabletH * 0.72], {
    face: '-z', insideRecess: true, recessDepth: L.tabletRecess, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // ---- 2. Sculpted Alien Lower Robe & Feet ----
  const robePairs = [
    [0, 0],
    [L.rRobeBot * 0.96, 0],
    [L.rRobeBot, L.robeH * 0.07],
    [L.rRobeBot * 0.88, L.robeH * 0.28],
    [L.rRobeBot * 0.70, L.robeH * 0.58],
    [L.rRobeWaist * 1.14, L.robeH * 0.86],
    [L.rRobeWaist, L.robeH + 0.025 * S],
    [0, L.robeH + 0.025 * S]
  ];
  const robeGeo = makeLatheProfile(robePairs, lodSeg(18, 12), [1.0, 1.0, 0.86], 42);
  const robeMesh = markNamedPart(makeMesh('alien_lower_robe', robeGeo, matStatue));
  robeMesh.position.set(0, L.plinthTopY - 0.016 * S, 0);
  animGroup.add(robeMesh);
  robeGeo.dispose();

  const robeHemGeo = makeTaperedTube([
    [L.rRobeBot * 0.98, 0, 0],
    [0, 0, L.rRobeBot * 0.85],
    [-L.rRobeBot * 0.98, 0, 0],
    [0, 0, -L.rRobeBot * 0.85]
  ], 0.024 * S, lodSeg(24, 14), lodSeg(8, 6), { closed: true, profile: 'd_trim' });
  const robeHem = makeMesh('alien_robe_hem_trim', robeHemGeo, matBronze);
  robeHem.position.set(0, L.plinthTopY + 0.022 * S, 0);
  animGroup.add(robeHem);
  robeHemGeo.dispose();

  for (const [fi, angDeg] of [[1, -24], [2, 24], [3, 155], [4, -155]]) {
    const rad = (angDeg * Math.PI) / 180;
    const pleatPts = [
      [Math.sin(rad) * L.rRobeBot * 0.94, L.plinthTopY + 0.03 * S, Math.cos(rad) * L.rRobeBot * 0.81],
      [Math.sin(rad) * L.rRobeBot * 0.72, L.plinthTopY + L.robeH * 0.52, Math.cos(rad) * L.rRobeBot * 0.62],
      [Math.sin(rad) * L.rRobeWaist * 1.02, L.waistY - 0.01 * S, Math.cos(rad) * L.rRobeWaist * 0.88]
    ];
    const pleatGeo = makeTaperedTube(pleatPts, [0.026 * S, 0.022 * S, 0.014 * S], lodSeg(10, 6), lodSeg(7, 5));
    animGroup.add(makeMesh(`alien_robe_pleat_${fi}`, pleatGeo, matTrim));
    pleatGeo.dispose();
  }

  const footGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.82, scaleY: 0.52, scaleZ: 1.48, seed: 11 });
  for (const sx of [-1, 1]) {
    const foot = makeMesh(`alien_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matStatue);
    foot.position.set(sx * 0.115 * S, L.plinthTopY + 0.026 * S, L.rRobeBot * 0.72);
    foot.rotation.y = sx * 0.16;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // ---- 3. Sculpted Alien Torso, Belt, Collar & Back Crest ----
  const waistBeltGeo = makeTaperedTube([
    [L.rRobeWaist * 1.12, 0, 0],
    [0, 0, L.rRobeWaist * 0.98],
    [-L.rRobeWaist * 1.12, 0, 0],
    [0, 0, -L.rRobeWaist * 0.98]
  ], 0.026 * S, lodSeg(20, 12), lodSeg(8, 6), { closed: true, profile: 'strap', aspect: 1.55 });
  const waistBelt = markNamedPart(makeMesh('alien_waist_belt', waistBeltGeo, matBronze));
  waistBelt.position.set(0, L.waistY + 0.012 * S, 0);
  animGroup.add(waistBelt);
  waistBeltGeo.dispose();

  const torsoPath = [
    [0, L.waistY - 0.02 * S, 0],
    [0, L.waistY + L.torsoH * 0.35, 0.012 * S],
    [0, L.waistY + L.torsoH * 0.74, 0.016 * S],
    [0, L.shoulderY + 0.02 * S, 0.004 * S]
  ];
  const torsoStations = [
    { t: 0.0, profile: 'circle', scaleX: L.rRobeWaist * 1.02, scaleY: L.rRobeWaist * 0.86 },
    { t: 0.36, profile: 'circle', scaleX: L.rRobeWaist * 1.24, scaleY: L.rRobeWaist * 0.98 },
    { t: 0.76, profile: 'circle', scaleX: L.shoulderHalfW * 0.92, scaleY: L.rRobeWaist * 1.10 },
    { t: 1.0, profile: 'circle', scaleX: L.shoulderHalfW * 0.74, scaleY: L.rRobeWaist * 0.88 }
  ];
  const torsoGeo = makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(16, 10),
    normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const torsoMesh = markNamedPart(makeMesh('alien_torso', torsoGeo, matStatue));
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const collarGeo = makeTaperedTube([
    [L.shoulderHalfW * 0.76, L.shoulderY - 0.015 * S, 0],
    [0, L.shoulderY - 0.045 * S, L.rRobeWaist * 1.06],
    [-L.shoulderHalfW * 0.76, L.shoulderY - 0.015 * S, 0],
    [0, L.shoulderY - 0.010 * S, -L.rRobeWaist * 0.92]
  ], 0.028 * S, lodSeg(20, 12), lodSeg(8, 6), { closed: true, profile: 'd_trim' });
  const collarMesh = markNamedPart(makeMesh('alien_ceremonial_collar', collarGeo, matBronze));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const chestBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.072 * S], [0.056 * S, 0], [0, -0.088 * S], [-0.056 * S, 0]
  ], 0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const chestBezel = makeMesh('alien_chest_bezel', chestBezelGeo, matBronze);
  chestBezel.position.set(0, L.waistY + L.torsoH * 0.64, L.rRobeWaist * 1.04);
  animGroup.add(chestBezel);
  chestBezelGeo.dispose();

  const chestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const chestGem = markNamedPart(makeMesh('alien_chest_gem', chestGemGeo, matCoreGlow, false));
  chestGem.position.set(0, L.waistY + L.torsoH * 0.64, L.rRobeWaist * 1.04 + 0.022 * S);
  chestGem.scale.set(0.85, 1.35, 0.65);
  animGroup.add(chestGem);
  chestGemGeo.dispose();

  // Asymmetric left shoulder mantle + diagonal ceremonial sash
  const mantleGeo = makeCurvedPatch(0.22 * S, 0.16 * S, 0.028 * S, 0.16 * S, 0.10 * S, { segX: 8, segY: 6, oval: 0.65 });
  const mantleMesh = markNamedPart(makeMesh('alien_left_mantle', mantleGeo, matTrim));
  mantleMesh.position.set(L.shoulderHalfW * 0.86, L.shoulderY - 0.01 * S, 0.01 * S);
  mantleMesh.rotation.set(0.12, Math.PI * 0.42, -0.22);
  animGroup.add(mantleMesh);
  mantleGeo.dispose();

  const sashPts = [
    [L.shoulderHalfW * 0.56, L.shoulderY + 0.005 * S, 0.055 * S],
    [0.06 * S, L.waistY + L.torsoH * 0.54, L.rRobeWaist * 1.12],
    [-L.rRobeWaist * 1.02, L.waistY + 0.02 * S, 0.04 * S],
    [-L.rRobeWaist * 0.96, L.waistY + 0.04 * S, -0.08 * S],
    [0.05 * S, L.waistY + L.torsoH * 0.52, -L.rRobeWaist * 1.05],
    [L.shoulderHalfW * 0.52, L.shoulderY + 0.005 * S, -0.055 * S]
  ];
  const sashGeo = makeTaperedTube(sashPts, 0.024 * S, lodSeg(22, 12), lodSeg(7, 5), { closed: true, profile: 'strap', aspect: 1.8 });
  animGroup.add(makeMesh('alien_diagonal_sash', sashGeo, matTrim));
  sashGeo.dispose();

  // Back-3/4 dorsal spine crest plates
  const finPts = [[0, 0.045 * S], [0.065 * S, 0.015 * S], [0.052 * S, -0.045 * S], [0, -0.035 * S]];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S }));
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const fy = L.waistY + L.torsoH * (0.24 + t * 0.64);
    const fin = makeMesh(`alien_dorsal_fin_${i + 1}`, finGeo, i % 2 === 0 ? matTrim : matBronze);
    fin.position.set(0, fy, -(L.rRobeWaist * 0.94));
    fin.rotation.y = Math.PI;
    const sc = 0.72 + Math.sin(t * Math.PI) * 0.42;
    fin.scale.set(1.0, sc, sc);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // ---- 4. Slender Alien Neck & Iconic Bulbous Cranium ----
  const neckPairs = [
    [0, 0],
    [0.082 * S, 0],
    [0.068 * S, L.neckH * 0.45],
    [0.062 * S, L.neckH + 0.045 * S],
    [0, L.neckH + 0.045 * S]
  ];
  const neckGeo = makeLatheProfile(neckPairs, lodSeg(14, 10), [1.0, 1.0, 0.94], 40);
  const neckMesh = markNamedPart(makeMesh('alien_neck', neckGeo, matStatue));
  neckMesh.position.set(0, L.shoulderY - 0.02 * S, 0.006 * S);
  neckMesh.rotation.x = 0.08;
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const rCranium = L.headH * 0.42;
  const headGeo = makeImplicitBlob([
    { op: 'add', pos: [0, rCranium * 0.42, -rCranium * 0.10], rx: rCranium * 1.12, ry: rCranium * 1.04, rz: rCranium * 1.18 },
    { op: 'add', pos: [0, -rCranium * 0.44, rCranium * 0.20], rx: rCranium * 0.56, ry: rCranium * 0.68, rz: rCranium * 0.64 },
    { op: 'add', pos: [rCranium * 0.52, rCranium * 0.14, rCranium * 0.24], r: rCranium * 0.48 },
    { op: 'add', pos: [-rCranium * 0.52, rCranium * 0.14, rCranium * 0.24], r: rCranium * 0.48 },
    { op: 'add', pos: [0, rCranium * 0.18, -rCranium * 0.56], rx: rCranium * 0.78, ry: rCranium * 0.74, rz: rCranium * 0.64 }
  ], { resolution: lodSeg(22, 14), blend: 0.055 * S, noiseAmp: 0.004 * S, creaseAO: 0.16, seed: 42 });
  const headMesh = markNamedPart(makeMesh('alien_head', headGeo, matStatue));
  headMesh.position.set(0, L.headCenterY, 0.02 * S);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Iconic oversized glossy almond eyes + sculpted brow ridges
  const eyeGeo = makeSmoothBlob(rCranium * 0.34, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.24, scaleY: 0.78, scaleZ: 0.46, seed: 3 });
  const glintGeo = new THREE.SphereGeometry(rCranium * 0.065, 8, 6);
  for (const sx of [-1, 1]) {
    const eye = markNamedPart(makeMesh(`alien_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEye));
    eye.position.set(sx * rCranium * 0.44, L.headCenterY - rCranium * 0.02, 0.02 * S + rCranium * 0.72);
    eye.rotation.set(0.14, sx * 0.38, -sx * 0.36);
    animGroup.add(eye);

    const glint = makeMesh(`alien_eye_glint_${sx > 0 ? 'l' : 'r'}`, glintGeo, matCoreGlow, false);
    glint.position.set(sx * rCranium * 0.49, L.headCenterY + rCranium * 0.04, 0.02 * S + rCranium * 0.85);
    animGroup.add(glint);

    const browPts = [
      [sx * rCranium * 0.16, L.headCenterY + rCranium * 0.06, 0.02 * S + rCranium * 0.84],
      [sx * rCranium * 0.46, L.headCenterY + rCranium * 0.25, 0.02 * S + rCranium * 0.76],
      [sx * rCranium * 0.76, L.headCenterY + rCranium * 0.16, 0.02 * S + rCranium * 0.46]
    ];
    const browGeo = makeTaperedTube(browPts, [0.012 * S, 0.018 * S, 0.011 * S], lodSeg(10, 6), lodSeg(7, 5));
    animGroup.add(makeMesh(`alien_brow_ridge_${sx > 0 ? 'l' : 'r'}`, browGeo, matTrim));
    browGeo.dispose();
  }
  eyeGeo.dispose();
  glintGeo.dispose();

  // Cranial ridge crest + bronze forehead diadem & third-eye gem
  const crestPts = [
    [0, rCranium * 0.55],
    [rCranium * 0.65, rCranium * 1.16],
    [rCranium * 1.18, rCranium * 0.92],
    [rCranium * 1.05, rCranium * 0.22],
    [0, rCranium * 0.15]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.032 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S }));
  const crestMesh = markNamedPart(makeMesh('alien_cranial_crest', crestGeo, matBronze));
  crestMesh.position.set(0, L.headCenterY + rCranium * 0.18, 0.02 * S + rCranium * 0.15);
  crestMesh.rotation.y = Math.PI;
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const diademGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.028 * S, 0.010 * S, 1, 2.8));
  const diadem = makeMesh('alien_forehead_diadem', diademGeo, matBronze);
  diadem.position.set(0, L.headCenterY + rCranium * 0.46, 0.02 * S + rCranium * 0.88);
  diadem.rotation.x = -0.26;
  animGroup.add(diadem);
  diademGeo.dispose();

  const thirdEyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const thirdEye = makeMesh('alien_forehead_gem', thirdEyeGeo, matCoreGlow, false);
  thirdEye.position.set(0, L.headCenterY + rCranium * 0.46, 0.02 * S + rCranium * 0.95);
  thirdEye.scale.set(0.8, 1.25, 0.65);
  animGroup.add(thirdEye);
  thirdEyeGeo.dispose();

  // ---- 5. Sculpted Arms, Alien Hands & Ceremonial Star-Staff ----
  const armLPts = [
    [L.shoulderHalfW * 0.82, L.shoulderY - 0.04 * S, 0.01 * S],
    [L.shoulderHalfW + 0.09 * S, L.waistY + L.torsoH * 0.42, 0.04 * S],
    [L.shoulderHalfW + 0.05 * S, L.waistY + L.torsoH * 0.18, 0.19 * S]
  ];
  const armLGeo = makeTaperedTube(armLPts, [0.056 * S, 0.044 * S, 0.036 * S], lodSeg(14, 8), lodSeg(10, 6));
  const armL = markNamedPart(makeMesh('alien_arm_l', armLGeo, matStatue));
  animGroup.add(armL);
  armLGeo.dispose();

  const wristLPos = [L.shoulderHalfW + 0.05 * S, L.waistY + L.torsoH * 0.18, 0.19 * S];
  const cuffGeo = new THREE.TorusGeometry(0.042 * S, 0.012 * S, 8, 14);
  const cuffL = makeMesh('alien_wrist_cuff_l', cuffGeo, matBronze);
  cuffL.position.set(wristLPos[0], wristLPos[1], wristLPos[2] - 0.02 * S);
  animGroup.add(cuffL);

  const handLGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.9, scaleY: 1.05, scaleZ: 1.2, seed: 5 });
  const handL = makeMesh('alien_hand_l', handLGeo, matStatue);
  handL.position.set(wristLPos[0], wristLPos[1] - 0.005 * S, wristLPos[2] + 0.022 * S);
  animGroup.add(handL);
  handLGeo.dispose();

  // Ceremonial Alien Star-Staff anchored solidly from plinthTopY through left hand
  const staffX = wristLPos[0];
  const staffZ = wristLPos[2] + 0.03 * S;
  const staffTopY = L.headTopY - 0.04 * S;
  makeStrutBetween('alien_staff_shaft', [staffX, L.plinthTopY - 0.01 * S, staffZ], [staffX, staffTopY - 0.10 * S, staffZ], [0.022 * S, 0.018 * S], matBronze, {
    parent: animGroup, embed: 0.015 * S, radialSeg: lodSeg(10, 6)
  });

  const finialRingGeo = new THREE.TorusGeometry(0.095 * S, 0.016 * S, 8, 18);
  const finialRing = markNamedPart(makeMesh('alien_staff_finial', finialRingGeo, matBronze));
  finialRing.position.set(staffX, staffTopY, staffZ);
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [staffX, staffTopY, staffZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
  }));
  const staffOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rStaffOrb, 1)));
  const staffOrb = markNamedPart(makeMesh('alien_staff_orb', staffOrbGeo, matCoreGlow, false));
  corePivot.add(staffOrb);
  staffOrbGeo.dispose();

  // Right arm raised in cosmic salute / blessing pose with elongated 3-fingered hand
  const armRPts = [
    [-L.shoulderHalfW * 0.82, L.shoulderY - 0.04 * S, 0.01 * S],
    [-(L.shoulderHalfW + 0.11 * S), L.waistY + L.torsoH * 0.44, 0.04 * S],
    [-(L.shoulderHalfW + 0.06 * S), L.shoulderY - 0.02 * S, 0.17 * S]
  ];
  const armRGeo = makeTaperedTube(armRPts, [0.056 * S, 0.044 * S, 0.035 * S], lodSeg(14, 8), lodSeg(10, 6));
  const armR = markNamedPart(makeMesh('alien_arm_r', armRGeo, matStatue));
  animGroup.add(armR);
  armRGeo.dispose();

  const wristRPos = [-(L.shoulderHalfW + 0.06 * S), L.shoulderY - 0.02 * S, 0.17 * S];
  const cuffR = makeMesh('alien_wrist_cuff_r', cuffGeo, matBronze);
  cuffR.position.set(wristRPos[0], wristRPos[1] - 0.025 * S, wristRPos[2] - 0.01 * S);
  cuffR.rotation.x = Math.PI * 0.5;
  animGroup.add(cuffR);
  cuffGeo.dispose();

  const palmRGeo = makeRoundedBox(0.068 * S, 0.072 * S, 0.028 * S, 0.012 * S, 1, 2.4);
  const palmR = markNamedPart(makeMesh('alien_hand_r', palmRGeo, matStatue));
  palmR.position.set(wristRPos[0], wristRPos[1] + 0.032 * S, wristRPos[2] + 0.006 * S);
  palmR.rotation.set(0.14, 0.22, 0.12);
  animGroup.add(palmR);
  palmRGeo.dispose();

  for (const [fi, fx, fy, fLen] of [[1, -0.022, 0.065, 0.088], [2, 0.0, 0.072, 0.098], [3, 0.022, 0.062, 0.082]]) {
    const fPts = [
      [wristRPos[0] + fx * S, wristRPos[1] + fy * S, wristRPos[2] + 0.008 * S],
      [wristRPos[0] + fx * 1.18 * S, wristRPos[1] + (fy + fLen) * S, wristRPos[2] + 0.020 * S]
    ];
    const fGeo = makeTaperedTube(fPts, [0.012 * S, 0.007 * S], 6, 6);
    animGroup.add(makeMesh(`alien_finger_r_${fi}`, fGeo, matStatue));
    fGeo.dispose();
  }

  // ---- 6. Structure Toggle: Back Astral Halo Ring & Flanking Plinth Crystals ----
  if (hasHaloAndCrystals) {
    const haloCenterY = L.headCenterY + 0.02 * S;
    const haloZ = -0.14 * S;

    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.024 * S, 10, lodSeg(28, 16));
    const haloMesh = markNamedPart(makeMesh('alien_astral_halo', haloGeo, matBronze));
    haloMesh.position.set(0, haloCenterY, haloZ);
    animGroup.add(haloMesh);
    haloGeo.dispose();

    const innerHaloGeo = new THREE.TorusGeometry(L.rHalo * 0.80, 0.012 * S, 8, lodSeg(24, 14));
    const innerHalo = makeMesh('alien_astral_halo_inner', innerHaloGeo, matTrim);
    innerHalo.position.set(0, haloCenterY, haloZ);
    animGroup.add(innerHalo);
    innerHaloGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `alien_halo_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.shoulderHalfW * 0.42, L.shoulderY - 0.04 * S, -L.rRobeWaist * 0.72],
        [sx * L.rHalo * 0.62, haloCenterY - L.rHalo * 0.52, haloZ],
        0.016 * S, matBronze, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
      );
    }

    const rayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.022 * S, 0], [0.022 * S, 0], [0.008 * S, 0.11 * S], [-0.008 * S, 0.11 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }));
    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (const [ri, deg] of [[1, 90], [2, 42], [3, 138], [4, 0], [5, 180]]) {
      const rad = (deg * Math.PI) / 180;
      const rx = Math.cos(rad) * L.rHalo;
      const ry = haloCenterY + Math.sin(rad) * L.rHalo;
      const ray = makeMesh(`alien_halo_ray_${ri}`, rayGeo, matBronze);
      ray.position.set(rx, ry, haloZ);
      ray.rotation.z = rad - Math.PI * 0.5;
      animGroup.add(ray);

      if (ri <= 3) {
        const nd = makeMesh(`alien_halo_node_${ri}`, nodeGeo, matCoreGlow, false);
        nd.position.set(rx, ry, haloZ + 0.018 * S);
        animGroup.add(nd);
      }
    }
    rayGeo.dispose();
    nodeGeo.dispose();

    // Flanking exoplanet crystal clusters clamped strictly inside plinthBase corners
    const crysGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.048 * S, 0.01 * S], [0.036 * S, 0.22 * S], [0, 0.30 * S]
    ], 6)));
    const clusterOffsets = [
      [1, 0.44 * S, 0.36 * S, 1.0, 0.14, -0.18],
      [2, 0.38 * S, 0.42 * S, 0.68, 0.28, -0.06],
      [3, -0.44 * S, 0.36 * S, 0.94, 0.12, 0.20],
      [4, -0.38 * S, 0.41 * S, 0.64, 0.26, 0.08],
      [5, 0.42 * S, -0.38 * S, 0.78, -0.16, -0.14],
      [6, -0.42 * S, -0.38 * S, 0.74, -0.18, 0.16]
    ];
    for (const [ci, cx, cz, sc, rx, rz] of clusterOffsets) {
      const crys = makeMesh(`plinth_crystal_${ci}`, crysGeo, ci % 2 === 1 ? matCoreGlow : matTrim, ci % 2 === 0);
      crys.position.set(cx, L.plinthBaseH - 0.018 * S, cz);
      crys.rotation.set(rx, ci * 0.9, rz);
      crys.scale.setScalar(sc);
      animGroup.add(crys);
    }
    crysGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.headTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.plinthTopY * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_statue_figure',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthTopY + L.figureH * 0.5, 0],
    radius: L.shoulderHalfW * 1.15,
    height: L.figureH,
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