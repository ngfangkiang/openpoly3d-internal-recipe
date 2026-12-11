// Asset: paper_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Traditional cantilevered timber & brass courtyard paper lantern with ribbed shade, glowing gallery core, calligraphic medallions, and skinned silk tassel.
export const meta = {
  id: 'paper_lantern',
  name: 'Paper Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_glow', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'paper_lantern', 'festival', 'courtyard', 'lighting', 'cozy'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the lantern shade for warm ember or firefly status VFX',
    top_stack: 'Post finial crest for perched birds or small decorative status VFX',
    slot_1: 'Front stone plinth ledge for offerings, incense, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_festival',
      options: ['crimson_festival', 'jade_courtyard', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.85,
      max: 3.10,
      step: 0.05
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasWishingPlaque: {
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
      label: 'Crimson Festival Lantern',
      values: { colorway: 'crimson_festival', accentColor: '', lanternHeight: 2.45, ribCount: 6, hasWishingPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Garden Lantern',
      values: { colorway: 'jade_courtyard', accentColor: '', lanternHeight: 1.85, ribCount: 4, hasWishingPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Post Lantern',
      values: { colorway: 'imperial_gold', accentColor: '', lanternHeight: 3.10, ribCount: 8, hasWishingPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Festival Glow',
      values: { colorway: 'crimson_festival', accentColor: '#FF9E2C', lanternHeight: 2.50, ribCount: 6, hasWishingPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Jade Courtyard Minimal',
      values: { colorway: 'jade_courtyard', accentColor: '#00E5FF', lanternHeight: 2.20, ribCount: 5, hasWishingPlaque: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stone_garden_lantern',
    'bamboo_wind_chime',
    'wooden_festival_stall',
    'hanging_silk_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    makeSkinnedTube, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_festival', 'jade_courtyard', 'imperial_gold'], 'crimson_festival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 1.85, 3.10, 2.45);
  const ribCount = clampInt(options.ribCount, 4, 8, 6);
  const hasWishingPlaque = options.hasWishingPlaque !== undefined ? Boolean(options.hasWishingPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, ribCount, hasWishingPlaque, nightMode, scale: scaleVal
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
    crimson_festival: {
      paper: '#D93B3B', paperGlow: '#FF6A2B', wood: '#6E4726', woodLight: '#9C6B3F',
      stone: '#7A828E', brass: '#D4A24C', iron: '#3A414A', tassel: '#C93B4B',
      bead: '#3B8C5A', glow: '#FF9E2C', plaque: '#E2C285'
    },
    jade_courtyard: {
      paper: '#F4ECDC', paperGlow: '#FFE0A3', wood: '#5A3A22', woodLight: '#8C6239',
      stone: '#6D7682', brass: '#CFA052', iron: '#343B44', tassel: '#2E7D5B',
      bead: '#48B58A', glow: '#FFAE42', plaque: '#D9B97E'
    },
    imperial_gold: {
      paper: '#E89B35', paperGlow: '#FFC857', wood: '#522E1E', woodLight: '#874D2E',
      stone: '#737985', brass: '#E6B84C', iron: '#363942', tassel: '#B82E3A',
      bead: '#D4A24C', glow: '#FFB833', plaque: '#EED49B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_festival;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const plinthW = 0.66 * S;
  const plinthD = 0.74 * S;
  const plinthLowerH = 0.11 * S;
  const plinthUpperH = 0.08 * S;
  const plinthTopY = plinthLowerH + plinthUpperH - 0.012 * S;
  const postZ = -0.18 * S;
  const postW = 0.125 * S;
  const postH = totalH - plinthTopY - 0.12 * S;
  const postTopY = plinthTopY + postH;
  const armY = postTopY - 0.15 * S;
  const armH = 0.092 * S;
  const armW = 0.095 * S;
  const armRearZ = postZ - 0.22 * S;
  const hangZ = 0.28 * S;
  const armFrontZ = hangZ + 0.11 * S;
  const armLen = armFrontZ - armRearZ;
  const armCenterZ = (armFrontZ + armRearZ) * 0.5;
  const chainLen = 0.13 * S;
  const galleryH = 0.068 * S;
  const bodyH = 0.50 * S;
  const rBody = 0.255 * S;
  const rCollar = 0.125 * S;
  const topCapY = -chainLen;
  const bodyTopY = topCapY - 0.055 * S - galleryH;
  const bodyBotY = bodyTopY - bodyH;
  const botCapY = bodyBotY - galleryH - 0.045 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthD, plinthLowerH, plinthUpperH, plinthTopY,
    postZ, postW, postH, postTopY, armY, armH, armW, armRearZ, hangZ, armFrontZ, armLen, armCenterZ,
    chainLen, galleryH, bodyH, rBody, rCollar, topCapY, bodyTopY, bodyBotY, botCapY,
    ribCount, hasWishingPlaque
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matPlaque = makeMat('mat_lantern_plaque', 'wood_natural', {
    color: pal.plaque, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matPaper = makeMat('mat_lantern_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.01, microTexture: true, microKind: 'cloth_fold',
    emissive: pal.paperGlow, emissiveIntensity: nightMode ? 0.38 : 0.04,
    dayEmissive: pal.paperGlow, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.paperGlow, nightEmissiveIntensity: 0.38,
    nightUseAccent: false
  });
  const matTassel = makeMat('mat_lantern_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBead = makeMat('mat_lantern_bead', 'secondary_trim', {
    color: pal.bead, roughness: 0.14, metalness: 0.12
  });
  const matCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_festival;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_plaque) matByName.mat_lantern_plaque.color.set(p.plaque);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_tassel) matByName.mat_lantern_tassel.color.set(p.tassel);
    if (matByName.mat_lantern_bead) matByName.mat_lantern_bead.color.set(p.bead);
    if (matByName.mat_lantern_paper) {
      matByName.mat_lantern_paper.color.set(p.paper);
      setDayEmissive(matByName.mat_lantern_paper, p.paperGlow, 0.04);
      setNightEmissive(matByName.mat_lantern_paper, p.paperGlow, 0.38);
    }
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Stepped Stone Plinth & Corner Hardware
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.018 * S, 2, smooth, 0.94));
  const plinthLower = markNamedPart(makeMesh('lantern_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.12 * S, L.plinthUpperH, L.plinthD - 0.12 * S, 0.016 * S, 2, smooth, 0.92));
  const plinthUpper = markNamedPart(makeMesh('lantern_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthLowerH * 0.72, 0.068 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), L.plinthLowerH * 0.42, sz * (L.plinthD * 0.5 - 0.032 * S));
      animGroup.add(brk);

      const riv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.plinthLowerH * 0.55, sz * (L.plinthD * 0.5 - 0.012 * S));
      animGroup.add(riv);
    }
  }
  bracketGeo.dispose();

  // 2. Timber Post, Collars, Finial, Crossarm & Knee Brace
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.025 * S, L.postW, 0.018 * S, 2, smooth, 0.88);
  const postMesh = markNamedPart(makeMesh('lantern_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthTopY + L.postH * 0.5 - 0.010 * S, L.postZ);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.030 * S, 0.058 * S, L.postW + 0.030 * S, 0.010 * S, 1, 2.8));
  const collarYs = [L.plinthTopY + 0.038 * S, L.plinthTopY + L.postH * 0.45, L.armY];
  for (const [ci, cy] of collarYs.entries()) {
    const col = makeMesh(`post_collar_${ci + 1}`, collarGeo, ci === 1 ? matBrass : matIron);
    col.position.set(0, cy, L.postZ);
    animGroup.add(col);
  }
  collarGeo.dispose();

  const postFinialGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.088 * S, 0.022 * S], [0.068 * S, 0.042 * S],
    [0.050 * S, 0.056 * S], [0.062 * S, 0.088 * S], [0.034 * S, 0.125 * S], [0, 0.145 * S]
  ], 16);
  const postFinial = markNamedPart(makeMesh('post_top_finial', postFinialGeo, matBrass));
  postFinial.position.set(0, L.postTopY - 0.008 * S, L.postZ);
  animGroup.add(postFinial);
  postFinialGeo.dispose();

  const armGeo = makeRoundedBox(L.armW, L.armH, L.armLen, 0.016 * S, 2, smooth);
  const armMesh = markNamedPart(makeMesh('lantern_crossarm', armGeo, matWood));
  armMesh.position.set(0, L.armY, L.armCenterZ);
  animGroup.add(armMesh);
  armGeo.dispose();

  const capEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.022 * S, L.armH + 0.022 * S, 0.052 * S, 0.012 * S, 1, 2.8));
  const capFront = makeMesh('arm_cap_front', capEndGeo, matBrass);
  capFront.position.set(0, L.armY, L.armFrontZ - 0.012 * S);
  animGroup.add(capFront);
  const capRear = makeMesh('arm_cap_rear', capEndGeo, matIron);
  capRear.position.set(0, L.armY, L.armRearZ + 0.012 * S);
  animGroup.add(capRear);
  capEndGeo.dispose();

  const braceMesh = makeStrutBetween(
    'lantern_knee_brace',
    [0, L.armY - 0.38 * S, L.postZ + 0.02 * S],
    [0, L.armY - 0.01 * S, L.postZ + 0.34 * S],
    [0.032 * S, 0.028 * S],
    matWood,
    { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(braceMesh);

  const eyeBolt = makeMesh('arm_hook_eye', new THREE.TorusGeometry(0.026 * S, 0.0085 * S, 8, 14), matBrass);
  eyeBolt.position.set(0, L.armY - L.armH * 0.5 - 0.012 * S, L.hangZ);
  animGroup.add(eyeBolt);

  // 3. Suspended Paper Lantern Assembly (Zeroed Sway Pivot)
  const lanternSwayPivot = markNamedPart(mountPivotAtLocal('lantern_sway_pivot', animGroup, [0, L.armY - L.armH * 0.5 - 0.020 * S, L.hangZ], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.0, swayHz: 0.45 }
  }));

  makeStrutBetween('lantern_chain_rod', [0, 0.010 * S, 0], [0, L.topCapY - 0.010 * S, 0], [0.009 * S, 0.009 * S], matIron, {
    embed: 0.010 * S, radialSeg: 8, parent: lanternSwayPivot
  });
  const linkGeo = new THREE.TorusGeometry(0.020 * S, 0.0065 * S, 6, 12);
  for (const [li, ly] of [[1, -0.038 * S], [2, -0.084 * S]]) {
    const lnk = makeMesh(`lantern_chain_link_${li}`, linkGeo, matBrass);
    lnk.position.set(0, ly, 0);
    lnk.rotation.y = li === 1 ? 0 : Math.PI * 0.5;
    lanternSwayPivot.add(lnk);
  }
  linkGeo.dispose();

  // Top Crown Cap & Gallery Collar
  const topCapGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rCollar * 1.12, -0.055 * S], [L.rCollar * 1.18, -0.032 * S],
    [L.rCollar * 0.92, -0.008 * S], [0.048 * S, 0.014 * S], [0.026 * S, 0.032 * S], [0, 0.036 * S]
  ], 20);
  const topCap = markNamedPart(makeMesh('lantern_top_cap', topCapGeo, matWood));
  topCap.position.set(0, L.topCapY, 0);
  lanternSwayPivot.add(topCap);
  topCapGeo.dispose();

  const collarRingGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rCollar * 1.06, -0.024 * S], [L.rCollar * 1.14, -0.010 * S],
    [L.rCollar * 1.14, 0.010 * S], [L.rCollar * 1.06, 0.024 * S], [0, 0.024 * S]
  ], 20);
  const topCollar = markNamedPart(makeMesh('lantern_top_collar', collarRingGeo, matBrass));
  topCollar.position.set(0, L.bodyTopY + 0.012 * S, 0);
  lanternSwayPivot.add(topCollar);

  const botCollar = markNamedPart(makeMesh('lantern_bot_collar', collarRingGeo, matBrass));
  botCollar.position.set(0, L.bodyBotY - 0.012 * S, 0);
  lanternSwayPivot.add(botCollar);
  collarRingGeo.dispose();

  const botCapGeo = makeLatheProfile([
    [0, -0.038 * S], [0.042 * S, -0.028 * S], [L.rCollar * 0.94, -0.006 * S],
    [L.rCollar * 1.12, 0.018 * S], [L.rCollar * 1.04, 0.036 * S], [0, 0.036 * S]
  ], 20);
  const botCap = markNamedPart(makeMesh('lantern_bot_cap', botCapGeo, matWood));
  botCap.position.set(0, L.botCapY, 0);
  lanternSwayPivot.add(botCap);
  botCapGeo.dispose();

  // Pierced Brass Galleries (Top & Bottom)
  const rGallery = L.rCollar * 0.92;
  for (let gi = 0; gi < 6; gi++) {
    const ang = (gi / 6) * Math.PI * 2 + Math.PI / 6;
    const gx = Math.cos(ang) * rGallery;
    const gz = Math.sin(ang) * rGallery;
    makeStrutBetween(`top_gallery_strut_${gi + 1}`, [gx, L.topCapY - 0.045 * S, gz], [gx, L.bodyTopY + 0.015 * S, gz], [0.008 * S, 0.008 * S], matBrass, {
      embed: 0.014 * S, radialSeg: 6, parent: lanternSwayPivot
    });
    makeStrutBetween(`bot_gallery_strut_${gi + 1}`, [gx, L.bodyBotY - 0.015 * S, gz], [gx, L.botCapY + 0.025 * S, gz], [0.008 * S, 0.008 * S], matBrass, {
      embed: 0.014 * S, radialSeg: 6, parent: lanternSwayPivot
    });
  }

  // Glowing Inner Energy Core (Visible through Pierced Brass Galleries)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternSwayPivot, [0, (L.bodyTopY + L.bodyBotY) * 0.5, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.006, bobHz: 1.2 }
  }));
  const coreBandGeo = makeLatheProfile([
    [0, -L.galleryH * 0.44], [L.rCollar * 0.72, -L.galleryH * 0.44],
    [L.rCollar * 0.78, 0], [L.rCollar * 0.72, L.galleryH * 0.44], [0, L.galleryH * 0.44]
  ], 16);
  const coreUpper = markNamedPart(makeMesh('lantern_core_upper', coreBandGeo, matCore, false));
  coreUpper.position.set(0, L.bodyH * 0.5 + L.galleryH * 0.52, 0);
  corePivot.add(coreUpper);
  const coreLower = markNamedPart(makeMesh('lantern_core_lower', coreBandGeo, matCore, false));
  coreLower.position.set(0, -L.bodyH * 0.5 - L.galleryH * 0.52, 0);
  corePivot.add(coreLower);
  coreBandGeo.dispose();

  // Bulbous Ribbed Paper Shade
  const evalLanternRadius = (u) => {
    const bulge = Math.sin(u * Math.PI);
    return L.rCollar * 0.96 + (L.rBody - L.rCollar * 0.96) * Math.pow(Math.max(0, bulge), 0.62);
  };
  const shadePairs = [[0, -L.bodyH * 0.5]];
  const shadeSteps = 18;
  for (let i = 0; i <= shadeSteps; i++) {
    const u = i / shadeSteps;
    const py = -L.bodyH * 0.5 + u * L.bodyH;
    const pr = evalLanternRadius(u);
    shadePairs.push([pr, py]);
  }
  shadePairs.push([0, L.bodyH * 0.5]);

  const shadeGeo = makeLatheProfile(shadePairs, 24);
  const shadeMesh = markNamedPart(makeMesh('lantern_paper_shade', shadeGeo, matPaper));
  shadeMesh.position.set(0, (L.bodyTopY + L.bodyBotY) * 0.5, 0);
  lanternSwayPivot.add(shadeMesh);
  shadeGeo.dispose();

  // Structural Bamboo Ribs (Controlled by ribCount)
  for (let ri = 1; ri <= L.ribCount; ri++) {
    const u = ri / (L.ribCount + 1);
    const ry = L.bodyBotY + u * L.bodyH;
    const rRing = evalLanternRadius(u) + 0.002 * S;
    const ribGeo = new THREE.TorusGeometry(rRing, 0.0075 * S, 6, 22);
    const rib = makeMesh(`lantern_bamboo_rib_${ri}`, ribGeo, matWood);
    rib.rotation.x = Math.PI * 0.5;
    rib.position.set(0, ry, 0);
    lanternSwayPivot.add(rib);
    ribGeo.dispose();
  }

  // 4 Vertical Brass Filigree Staves at Diagonals (Leaving +Z / -Z Clear for Medallions)
  for (const [si, deg] of [45, 135, 225, 315].entries()) {
    const rad = (deg * Math.PI) / 180;
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const u = k / 10;
      const py = L.bodyBotY + u * L.bodyH;
      const pr = evalLanternRadius(u) + 0.004 * S;
      pts.push([Math.cos(rad) * pr, py, Math.sin(rad) * pr]);
    }
    const staveGeo = makeTaperedTube(pts, 0.0085 * S, 12, 6, { profile: 'd_trim', capEnds: true });
    const stave = makeMesh(`lantern_brass_stave_${si + 1}`, staveGeo, matBrass);
    lanternSwayPivot.add(stave);
    staveGeo.dispose();
  }

  // Front & Back Calligraphic Festival Medallion Decals
  const matMedallion = makeCanvasDecal('mat_lantern_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.45;
    ctx2d.fillStyle = '#3B1816';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = w * 0.022;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE4A8';
    ctx2d.font = `bold ${Math.round(w * 0.42)}px serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('福', cx, cy + w * 0.02, w * 0.56);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18,
    emissive: '#FFAE42', emissiveIntensity: nightMode ? 0.45 : 0.0,
    dayEmissive: '#FFAE42', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFAE42', nightEmissiveIntensity: 0.45
  });

  mountSurfaceDecal('lantern_medallion_front', shadeMesh, matMedallion, [0.22 * S, 0.22 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: lanternSwayPivot
  });
  mountSurfaceDecal('lantern_medallion_back', shadeMesh, matMedallion, [0.22 * S, 0.22 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: lanternSwayPivot
  });

  // Jade Spacer Bead, Brass Tassel Bell & Skinned Silk Tassel
  const beadGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
  const jadeBead = markNamedPart(makeMesh('lantern_jade_bead', beadGeo, matBead));
  jadeBead.position.set(0, L.botCapY - 0.052 * S, 0);
  lanternSwayPivot.add(jadeBead);
  beadGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, -0.036 * S], [0.032 * S, -0.036 * S], [0.026 * S, -0.010 * S], [0.016 * S, 0.012 * S], [0, 0.014 * S]
  ], 14);
  const tasselBell = makeMesh('lantern_tassel_bell', bellGeo, matBrass);
  tasselBell.position.set(0, L.botCapY - 0.088 * S, 0);
  lanternSwayPivot.add(tasselBell);
  bellGeo.dispose();

  const tasselTopY = L.botCapY - 0.114 * S;
  const tasselRig = makeSkinnedTube(
    'lantern_silk_tassel',
    [
      [0, tasselTopY, 0],
      [0.004 * S, tasselTopY - 0.085 * S, -0.008 * S],
      [0.008 * S, tasselTopY - 0.175 * S, -0.018 * S],
      [0.006 * S, tasselTopY - 0.260 * S, -0.026 * S]
    ],
    [0.022 * S, 0.034 * S, 0.038 * S, 0.024 * S],
    matTassel,
    { boneCount: 3, bonePrefix: 'tassel', parent: lanternSwayPivot, pinRoot: true, tubularSeg: 12, radialSeg: 10 }
  );
  markNamedPart(tasselRig.mesh);

  // 4. Optional Wishing Plaque & Plinth Moss Stones (hasWishingPlaque)
  if (L.hasWishingPlaque) {
    const pegZ = L.armRearZ + 0.065 * S;
    const plaqueY = L.armY - 0.26 * S;
    makeStrutBetween('plaque_cord', [0, L.armY - L.armH * 0.4, pegZ], [0, plaqueY + 0.085 * S, pegZ], [0.006 * S, 0.006 * S], matBrass, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });

    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.085 * S, -0.075 * S], [0.085 * S, -0.075 * S],
      [0.085 * S, 0.045 * S], [0, 0.095 * S], [-0.085 * S, 0.045 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const plaqueMesh = markNamedPart(makeMesh('lantern_wishing_plaque', plaqueGeo, matPlaque));
    plaqueMesh.position.set(0, plaqueY, pegZ);
    plaqueMesh.rotation.set(0, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#D9B675';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#3B2314';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('平安', w * 0.5, h * 0.54, w * 0.72);
    }, { width: 128, height: 128, roughness: 0.68, metalness: 0.02 });
    mountSurfaceDecal('plaque_face_l', plaqueMesh, matPlaqueDecal, [0.11 * S, 0.09 * S], {
      face: '+x', surfaceOffset: 0.004 * S, parent: plaqueMesh
    });
    mountSurfaceDecal('plaque_face_r', plaqueMesh, matPlaqueDecal, [0.11 * S, 0.09 * S], {
      face: '-x', surfaceOffset: 0.004 * S, parent: plaqueMesh
    });

    const stoneGeo1 = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05, seed: 11 });
    const stone1 = makeMesh('plinth_accent_stone_1', stoneGeo1, matStone);
    stone1.position.set(-0.20 * S, L.plinthLowerH + 0.022 * S, 0.22 * S);
    stone1.rotation.y = 0.4;
    animGroup.add(stone1);
    stoneGeo1.dispose();

    const stoneGeo2 = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.1, scaleX: 1.15, scaleY: 0.62, scaleZ: 0.95, seed: 23 });
    const stone2 = makeMesh('plinth_accent_stone_2', stoneGeo2, matStone);
    stone2.position.set(-0.11 * S, L.plinthLowerH + 0.016 * S, 0.27 * S);
    stone2.rotation.y = 1.1;
    animGroup.add(stone2);
    stoneGeo2.dispose();
  }

  rivetGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.postTopY + 0.14 * S, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.18 * S, L.plinthTopY, 0.20 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shadeMesh, {
    name: 'col_lantern_shade',
    type: 'capsule',
    parentNode: lanternSwayPivot,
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