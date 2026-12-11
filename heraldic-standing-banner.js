// Asset: heraldic_standing_banner | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama (flag_* hybrid-skinned cloth)
// Features: Stepped stone plinth, turned hardwood mast, gilded spearhead finial, skinned heraldic cloth & optional side lanterns

export const meta = {
  id: 'heraldic_standing_banner',
  name: 'Heraldic Standing Banner',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'directional_signifier', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['banner', 'flag', 'signage', 'heraldry', 'medieval', 'prop', 'standard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial apex for mounting a glowing crest orb, perch, or status VFX',
    slot_1: 'Front plinth ledge for placing a small lantern, offering, or prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'azure_knight', 'emerald_ranger']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    hasSideLanterns: {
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
      label: 'Royal Crimson Standard',
      values: { colorway: 'royal_crimson', accentColor: '', bannerHeight: 2.85, bannerWidth: 0.86, hasSideLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ranger Pennant',
      values: { colorway: 'emerald_ranger', accentColor: '', bannerHeight: 2.40, bannerWidth: 0.68, hasSideLanterns: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Azure Tournament Banner',
      values: { colorway: 'azure_knight', accentColor: '', bannerHeight: 3.60, bannerWidth: 1.10, hasSideLanterns: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Banner',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', bannerHeight: 3.00, bannerWidth: 0.92, hasSideLanterns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Narrow Citadel Banner',
      values: { colorway: 'azure_knight', accentColor: '#00E5FF', bannerHeight: 3.15, bannerWidth: 0.74, hasSideLanterns: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_heraldic_pennant',
    'wooden_town_signpost',
    'iron_brazier_stand',
    'tournament_pavilion_flag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'azure_knight', 'emerald_ranger'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.40, 3.60, 2.85);
  const bannerWidth = clamp(options.bannerWidth, 0.68, 1.10, 0.86);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerWidth, hasSideLanterns, nightMode, scale: scaleVal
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
    royal_crimson:  { cloth: '#B83242', trimCloth: '#E6BC5A', wood: '#7E502C', stone: '#7C8490', iron: '#3A414B', brass: '#D8A648', glow: '#FF9E2C' },
    azure_knight:   { cloth: '#2B62C4', trimCloth: '#F2E4C8', wood: '#664328', stone: '#76808C', iron: '#363E49', brass: '#D2A854', glow: '#00E5FF' },
    emerald_ranger: { cloth: '#2F7D4E', trimCloth: '#DFB658', wood: '#8C5B34', stone: '#787E84', iron: '#3D4248', brass: '#C99846', glow: '#FFAE3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const clothW = bannerWidth * S;
  const plinthW = Math.max(0.64 * S, clothW * 0.72);
  const plinthD = 0.56 * S;
  const plinthLowerH = 0.16 * S;
  const plinthUpperH = 0.13 * S;
  const plinthTopY = plinthLowerH + plinthUpperH - 0.012 * S;
  const rPole = 0.044 * S;
  const finialH = 0.34 * S;
  const poleH = totalH - finialH;
  const crossbarY = poleH - 0.22 * S;
  const rCrossbar = 0.032 * S;
  const crossbarLen = clothW + 0.28 * S;
  const crossbarZ = rPole + rCrossbar + 0.016 * S;
  const bannerTopY = crossbarY - rCrossbar - 0.036 * S;
  const clothH = Math.max(1.15 * S, bannerTopY - plinthTopY - 0.28 * S);
  const rRing = 0.044 * S;
  const rTassel = 0.026 * S;
  const rShield = 0.095 * S;
  const rLantern = 0.088 * S;
  const rFlame = 0.036 * S;
  const finialTopY = poleH + finialH - 0.025 * S;

  const L = strictLayout({
    S, totalH, clothW, clothH, plinthW, plinthD, plinthLowerH, plinthUpperH, plinthTopY,
    rPole, finialH, poleH, crossbarY, rCrossbar, crossbarLen, crossbarZ, bannerTopY,
    rRing, rTassel, rShield, rLantern, rFlame, finialTopY, hasSideLanterns
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matTrimCloth = makeMat('mat_banner_trim_cloth', 'cloth_accent', {
    color: pal.trimCloth, roughness: 0.76, metalness: 0.05, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_banner_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim_cloth) matByName.mat_banner_trim_cloth.color.set(p.trimCloth);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_emissive) {
      matByName.mat_banner_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_banner_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_banner_emissive, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Plinth & Wrought-Iron Hardware
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const plinthLower = markNamedPart(makeMesh('plinth_lower', plinthLowerGeo, matStone));
  plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.plinthUpperH, L.plinthD - 0.14 * S, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.90
  }));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH - 0.012 * S + L.plinthUpperH * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.135 * S, 0.032 * S],
    [0.095 * S, 0.068 * S],
    [0.072 * S, 0.155 * S],
    [0.082 * S, 0.175 * S],
    [0.066 * S, 0.195 * S],
    [0, 0.195 * S]
  ], 14);
  const plinthCollar = markNamedPart(makeMesh('plinth_collar', collarGeo, matIron));
  plinthCollar.position.set(0, L.plinthTopY - 0.014 * S, 0);
  animGroup.add(plinthCollar);
  collarGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthLowerH * 0.86, 0.068 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideX = sx > 0 ? 'l' : 'r';
      const sideZ = sz > 0 ? 'f' : 'b';
      const brk = makeMesh(`plinth_bracket_${sideX}_${sideZ}`, bracketGeo, matIron);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthLowerH * 0.44, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(brk);

      const riv = makeMesh(`plinth_rivet_${sideX}_${sideZ}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.plinthW * 0.5 - 0.030 * S), L.plinthLowerH * 0.72, sz * (L.plinthD * 0.5 + 0.008 * S));
      animGroup.add(riv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const nameplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.042 * S], [0.14 * S, 0.042 * S], [0.12 * S, -0.042 * S], [-0.12 * S, -0.042 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const plinthNameplate = markNamedPart(makeMesh('plinth_nameplate', nameplateGeo, matBrass));
  plinthNameplate.position.set(0, L.plinthLowerH * 0.50, L.plinthD * 0.5 + 0.008 * S);
  animGroup.add(plinthNameplate);
  nameplateGeo.dispose();

  const backBrace = makeStrutBetween('plinth_back_brace', [0, L.plinthTopY - 0.01 * S, -L.plinthD * 0.34], [0, L.plinthTopY + 0.42 * S, -L.rPole * 0.4], [0.022 * S, 0.018 * S], matIron, {
    embed: 0.02 * S, radialSeg: 8, parent: animGroup
  });
  markNamedPart(backBrace);

  // 2. Turned Hardwood Mast & Gilded Spearhead Finial
  const poleBaseY = L.plinthLowerH * 0.6;
  const poleLen = L.poleH - poleBaseY;
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.12, 0],
    [L.rPole * 1.06, poleLen * 0.14],
    [L.rPole * 0.96, poleLen * 0.52],
    [L.rPole * 0.88, poleLen * 0.88],
    [L.rPole * 0.96, poleLen * 0.94],
    [L.rPole * 0.82, poleLen],
    [0, poleLen]
  ], 14);
  const poleMesh = markNamedPart(makeMesh('banner_pole', poleGeo, matWood));
  poleMesh.position.set(0, poleBaseY, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.24, 0],
    [L.rPole * 1.32, 0.025 * S],
    [L.rPole * 1.18, 0.065 * S],
    [L.rPole * 1.32, 0.105 * S],
    [L.rPole * 1.22, 0.130 * S],
    [0, 0.130 * S]
  ], 14);
  const midCollar = makeMesh('pole_collar_mid', ferruleGeo, matBrass);
  midCollar.position.set(0, L.plinthTopY + poleLen * 0.42, 0);
  animGroup.add(midCollar);

  const topCollar = makeMesh('pole_collar_top', ferruleGeo, matBrass);
  topCollar.position.set(0, L.poleH - 0.08 * S, 0);
  animGroup.add(topCollar);
  ferruleGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.052 * S, 0.045 * S],
    [0.095 * S, 0.115 * S],
    [0.058 * S, 0.155 * S],
    [0.072 * S, 0.205 * S],
    [0, L.finialH],
    [-0.072 * S, 0.205 * S],
    [-0.058 * S, 0.155 * S],
    [-0.095 * S, 0.115 * S],
    [-0.052 * S, 0.045 * S]
  ], 0.036 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const finialSpear = markNamedPart(makeMesh('finial_spearhead', spearGeo, matBrass));
  finialSpear.position.set(0, L.poleH - 0.025 * S, 0);
  animGroup.add(finialSpear);
  spearGeo.dispose();

  const finialGem = markNamedPart(makeMesh(
    'finial_crest_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))),
    matEmissive,
    false
  ));
  finialGem.position.set(0, L.poleH + 0.115 * S, 0.024 * S);
  finialGem.scale.set(0.85, 1.25, 0.65);
  animGroup.add(finialGem);

  // Asymmetric macro accent: rolled heraldic scroll charm strapped to left mid-collar
  const scrollGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.018 * S],
    [0.024 * S, 0.035 * S],
    [0.024 * S, 0.195 * S],
    [0.032 * S, 0.212 * S],
    [0.028 * S, 0.230 * S],
    [0, 0.230 * S]
  ], 10);
  const sideScroll = makeMesh('side_scroll_charm', scrollGeo, matTrimCloth);
  sideScroll.position.set(L.rPole + 0.034 * S, L.plinthTopY + poleLen * 0.44, 0.012 * S);
  sideScroll.rotation.set(0.12, 0.18, -0.26);
  animGroup.add(sideScroll);
  scrollGeo.dispose();

  // 3. Horizontal Crossbar, Iron Braces, Endcaps & Crest Shield
  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarLen * 0.5],
    [L.rCrossbar * 0.88, -L.crossbarLen * 0.5],
    [L.rCrossbar, -L.crossbarLen * 0.36],
    [L.rCrossbar * 1.08, 0],
    [L.rCrossbar, L.crossbarLen * 0.36],
    [L.rCrossbar * 0.88, L.crossbarLen * 0.5],
    [0, L.crossbarLen * 0.5]
  ], 12);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbarMesh.rotation.z = Math.PI * 0.5;
  crossbarMesh.position.set(0, L.crossbarY, L.crossbarZ);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, L.crossbarZ + L.rPole * 2.1, 0.014 * S, 1, 2.5));
  const crossbarClamp = markNamedPart(makeMesh('crossbar_clamp', clampGeo, matIron));
  crossbarClamp.position.set(0, L.crossbarY, L.crossbarZ * 0.48);
  animGroup.add(crossbarClamp);
  clampGeo.dispose();

  const endcapGeo = makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.25, 0],
    [L.rCrossbar * 1.48, 0.032 * S],
    [L.rCrossbar * 0.92, 0.068 * S],
    [L.rCrossbar * 1.15, 0.105 * S],
    [L.rCrossbar * 0.42, 0.145 * S],
    [0, 0.165 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`crossbar_cap_${tag}`, endcapGeo, matBrass);
    cap.rotation.z = -sx * Math.PI * 0.5;
    cap.position.set(sx * (L.crossbarLen * 0.5 - 0.016 * S), L.crossbarY, L.crossbarZ);
    animGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${tag}`,
      [sx * L.rPole * 0.4, L.crossbarY - 0.24 * S, 0],
      [sx * (L.clothW * 0.34), L.crossbarY - 0.01 * S, L.crossbarZ],
      [0.015 * S, 0.014 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  endcapGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, 12);
  const ringCount = 5;
  for (let i = 0; i < ringCount; i++) {
    const u = ringCount > 1 ? i / (ringCount - 1) : 0.5;
    const rx = (u - 0.5) * (L.clothW * 0.86);
    const ring = makeMesh(`banner_ring_${i + 1}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.012 * S, L.crossbarZ);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  // Center Crossbar Heraldic Medallion + Circular Decal
  const shieldGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rShield, -0.016 * S],
    [L.rShield * 1.04, 0],
    [L.rShield * 0.94, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const crestShield = markNamedPart(makeMesh('crossbar_crest_shield', shieldGeo, matBrass));
  crestShield.rotation.x = Math.PI * 0.5;
  crestShield.position.set(0, L.crossbarY, L.crossbarZ + L.rCrossbar + 0.022 * S);
  animGroup.add(crestShield);
  shieldGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_banner_medallion_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.brass,
      accentColor: pal.trimCloth
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('crossbar_crest_decal', crestShield, matMedallionDecal, [L.rShield * 1.72, L.rShield * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Hybrid-Skinned Swaying Banner Cloth (flag_pivot -> flag_1..4_bone)
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.bannerTopY, L.crossbarZ], {
    role: 'cloth_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 28], z: [-10, 10] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.65 }
  }));

  const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW + 0.02 * S, 0.038 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  const headerBar = makeMesh('banner_header_trim', headerBarGeo, matTrimCloth);
  headerBar.position.set(0, -0.014 * S, 0);
  flagPivot.add(headerBar);
  headerBarGeo.dispose();

  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.016 * S, {
    segX: 8,
    segY: 12,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.92,
    curveZ: 0.042 * S,
    slopeZ: 0.022 * S,
    pleatAmp: 0.012 * S,
    pleatCount: 3,
    centered: false
  });
  const clothRig = bindAutoSkinByAxis('banner_cloth', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot
  });
  clothGeo.dispose();
  if (clothRig && clothRig.mesh) {
    clothRig.mesh.receiveShadow = false;
    markNamedPart(clothRig.mesh);
  }

  // Embroidered Heraldic Cloth Emblem Decal
  const matClothCrest = makeCanvasDecal('mat_banner_cloth_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trimCloth;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);

    const cx = w * 0.5;
    const cy = h * 0.46;
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 115);
    ctx2d.lineTo(cx + 88, cy - 68);
    ctx2d.lineTo(cx + 72, cy + 48);
    ctx2d.lineTo(cx, cy + 112);
    ctx2d.lineTo(cx - 72, cy + 48);
    ctx2d.lineTo(cx - 88, cy - 68);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.cloth;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 92);
    ctx2d.lineTo(cx + 68, cy - 52);
    ctx2d.lineTo(cx + 54, cy + 36);
    ctx2d.lineTo(cx, cy + 88);
    ctx2d.lineTo(cx - 54, cy + 36);
    ctx2d.lineTo(cx - 68, cy - 52);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.trimCloth;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 64);
    ctx2d.lineTo(cx + 22, cy - 14);
    ctx2d.lineTo(cx + 52, cy - 8);
    ctx2d.lineTo(cx + 24, cy + 16);
    ctx2d.lineTo(cx + 34, cy + 56);
    ctx2d.lineTo(cx, cy + 32);
    ctx2d.lineTo(cx - 34, cy + 56);
    ctx2d.lineTo(cx - 24, cy + 16);
    ctx2d.lineTo(cx - 52, cy - 8);
    ctx2d.lineTo(cx - 22, cy - 14);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.trimCloth;
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HONOR', cx, h * 0.82, w - 96);
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.08 });

  if (clothRig && clothRig.mesh) {
    mountSurfaceDecal('banner_front_heraldry', clothRig.mesh, matClothCrest, [L.clothW * 0.78, L.clothW * 0.78], {
      face: '+z',
      offsetUV: [0, L.clothH * 0.06],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: clothRig.bones[1] || flagPivot
    });
  }

  // Bottom Hem Gold Trim & Swaying Tassels on tipBone
  const tipHost = (clothRig && clothRig.tipBone) ? clothRig.tipBone : flagPivot;
  const hemOffsetY = (clothRig && clothRig.tipBone) ? 0 : -L.clothH;
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW * 0.92, 0.036 * S, 0.026 * S, 0.007 * S, 1, 2.4));
  const hemBar = makeMesh('banner_bottom_trim', hemBarGeo, matTrimCloth);
  hemBar.position.set(0, hemOffsetY + 0.010 * S, 0.012 * S);
  tipHost.add(hemBar);
  hemBarGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.14 * S],
    [L.rTassel * 1.15, -0.13 * S],
    [L.rTassel * 0.95, -0.045 * S],
    [L.rTassel * 0.55, -0.020 * S],
    [L.rTassel * 0.78, 0],
    [0, 0.016 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const tassel = makeMesh(`banner_tassel_${tag}`, tasselGeo, matBrass);
    tassel.position.set(sx * (L.clothW * 0.42), hemOffsetY - 0.006 * S, 0.012 * S);
    tassel.rotation.z = sx * (0.04 + rand() * 0.03);
    tipHost.add(tassel);
  }
  tasselGeo.dispose();

  // 5. Optional Side Lantern Arms & Illuminated Lanterns (Structure Knob)
  if (L.hasSideLanterns) {
    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.32, 0],
      [L.rLantern * 1.12, 0.038 * S],
      [L.rLantern * 0.48, 0.095 * S],
      [L.rLantern * 0.28, 0.125 * S],
      [0, 0.132 * S]
    ], 6);
    const lanternBaseGeo = makeLatheProfile([
      [0, -0.045 * S],
      [L.rLantern * 0.65, -0.032 * S],
      [L.rLantern * 1.16, 0],
      [L.rLantern * 1.05, 0.026 * S],
      [0, 0.026 * S]
    ], 6);
    const lanternGlassGeo = makeRoundedBox(L.rLantern * 1.55, 0.175 * S, L.rLantern * 1.55, 0.014 * S, 1, 2.2);
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rFlame, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armOutX = sx * (L.clothW * 0.5 + 0.23 * S);
      const armY = L.crossbarY - 0.12 * S;
      const armGeo = makeTaperedTube([
        [sx * (L.rPole * 0.5), armY - 0.18 * S, 0],
        [sx * (L.clothW * 0.26), armY - 0.05 * S, 0],
        [sx * (L.clothW * 0.5 + 0.10 * S), armY + 0.04 * S, 0],
        [armOutX, armY - 0.01 * S, 0]
      ], [0.018 * S, 0.015 * S, 0.013 * S, 0.012 * S], 14, 8);
      const armMesh = markNamedPart(makeMesh(`lantern_arm_${tag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      const lanternTopY = armY - 0.14 * S;
      makeStrutBetween(
        `lantern_chain_${tag}`,
        [armOutX, armY - 0.01 * S, 0],
        [armOutX, lanternTopY + 0.11 * S, 0],
        [0.009 * S, 0.009 * S],
        matIron,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );

      const capMesh = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
      capMesh.position.set(armOutX, lanternTopY, 0);
      animGroup.add(capMesh);

      const glassMesh = makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
      glassMesh.position.set(armOutX, lanternTopY - 0.088 * S, 0);
      animGroup.add(glassMesh);

      const baseMesh = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matBrass);
      baseMesh.position.set(armOutX, lanternTopY - 0.185 * S, 0);
      animGroup.add(baseMesh);

      const flameMesh = makeMesh(`lantern_flame_${tag}`, flameGeo, matEmissive, false);
      flameMesh.position.set(armOutX, lanternTopY - 0.092 * S, 0);
      flameMesh.scale.set(0.85, 1.45, 0.85);
      animGroup.add(flameMesh);
    }

    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    flameGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthLower, plinthUpper], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([poleMesh, crossbarMesh], {
    name: 'col_banner_frame',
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