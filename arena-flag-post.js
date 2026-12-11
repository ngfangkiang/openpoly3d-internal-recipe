// Asset: arena_flag_post | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_flag_post',
  name: 'Arena Flag Post',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'landmark_signifier', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['arena', 'flag', 'banner', 'post', 'tournament', 'signage', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Finial apex anchor for status beacons or arena rally VFX',
    slot_1: 'Front stone plinth ledge for small trophy props or pickups',
    slot_2: 'Beacon crystal anchor for ambient glow or faction status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_champion',
      options: ['crimson_champion', 'azure_sentinel', 'emerald_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.5,
      max: 4.0,
      step: 0.1
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSidePennant: {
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
      label: 'Crimson Champion Banner',
      values: { colorway: 'crimson_champion', accentColor: '', postHeight: 3.2, hasLantern: true, hasSidePennant: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sentinel Standard',
      values: { colorway: 'azure_sentinel', accentColor: '', postHeight: 2.5, hasLantern: false, hasSidePennant: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Colosseum Banner',
      values: { colorway: 'crimson_champion', accentColor: '#FF9E2C', postHeight: 4.0, hasLantern: true, hasSidePennant: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Arena Post',
      values: { colorway: 'azure_sentinel', accentColor: '#00E5FF', postHeight: 3.4, hasLantern: true, hasSidePennant: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vanguard Pennant Post',
      values: { colorway: 'emerald_vanguard', accentColor: '#FFCA3A', postHeight: 2.9, hasLantern: false, hasSidePennant: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_brazier_stand',
    'wooden_weapon_rack',
    'tournament_barrier_fence',
    'champion_trophy_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_champion', 'azure_sentinel', 'emerald_vanguard'], 'crimson_champion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.5, 4.0, 3.2);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const hasSidePennant = options.hasSidePennant !== undefined ? Boolean(options.hasSidePennant) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasLantern, hasSidePennant, nightMode, scale: scaleVal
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
    crimson_champion: { banner: '#C93B4B', trim: '#D4A24C', wood: '#8B5A32', stone: '#7A828E', iron: '#3A414A', glow: '#FF9E2C' },
    azure_sentinel:   { banner: '#2F6FD6', trim: '#C8D2DC', wood: '#6E4726', stone: '#6C7582', iron: '#323842', glow: '#00E5FF' },
    emerald_vanguard: { banner: '#3B8C5A', trim: '#D4A24C', wood: '#7E522E', stone: '#767E85', iron: '#3D4249', glow: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_champion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthBotW = 0.76 * S;
  const plinthBotH = 0.16 * S;
  const plinthTopW = 0.54 * S;
  const plinthTopH = 0.18 * S;
  const plinthH = plinthBotH + plinthTopH;
  const poleTopY = postHeight * S;
  const poleH = poleTopY - plinthH + 0.04 * S;
  const rPoleBase = 0.064 * S;
  const rPoleMid = 0.052 * S;
  const rPoleTop = 0.042 * S;
  const crossbarY = poleTopY - 0.34 * S;
  const crossbarZ = 0.135 * S;
  const bannerW = 0.92 * S;
  const bannerH = Math.min(poleH * 0.44, 1.42 * S);
  const bannerTopY = crossbarY - 0.048 * S;
  const shieldY = plinthH + 0.44 * S;
  const lanternArmY = crossbarY - 0.38 * S;
  const lanternX = -(bannerW * 0.5 + 0.25 * S);
  const finialBaseY = poleTopY;
  const finialTopY = poleTopY + 0.44 * S;
  const L = strictLayout({
    S, plinthBotW, plinthBotH, plinthTopW, plinthTopH, plinthH,
    poleTopY, poleH, rPoleBase, rPoleMid, rPoleTop,
    crossbarY, crossbarZ, bannerW, bannerH, bannerTopY,
    shieldY, lanternArmY, lanternX, finialBaseY, finialTopY,
    hasLantern, hasSidePennant
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;

  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatherVal
  });
  const matWood = makeMat('mat_arena_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: weatherVal
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, weathering: weatherVal
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
    color: pal.banner, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matRope = makeMat('mat_arena_rope', 'secondary_trim', {
    color: '#C7A97A', roughness: 0.84, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_arena_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_champion;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.trim);
    if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(p.banner);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arena_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_arena_glow, gHex, 1.65);
    }
  });

  const plinthGroup = markNamedPart(makeMesh(
    'arena_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotW, 0.024 * S, 2, smoothVal, 0.92)),
    matStone
  ));
  plinthGroup.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthGroup);

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH + 0.016 * S, L.plinthTopW, 0.022 * S, 2, smoothVal, 0.88));
  const plinthUpper = markNamedPart(makeMesh('arena_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0.14 * S, 0.06 * S], [0.045 * S, 0.22 * S], [0, 0.22 * S]],
    0.044 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matIron);
    buttress.position.set(Math.cos(ang) * (L.rPoleBase + 0.02 * S), L.plinthBotH - 0.005 * S, Math.sin(ang) * (L.rPoleBase + 0.02 * S));
    buttress.rotation.y = -ang;
    animGroup.add(buttress);

    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.plinthTopW * 0.42), L.plinthBotH + 0.075 * S, Math.sin(ang) * (L.plinthTopW * 0.42));
    animGroup.add(rivet);
  }
  buttressGeo.dispose();

  const socketCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPoleBase + 0.068 * S, 0], [L.rPoleBase + 0.056 * S, 0.05 * S],
    [L.rPoleBase + 0.032 * S, 0.14 * S], [L.rPoleBase + 0.024 * S, 0.22 * S], [0, 0.22 * S]
  ], 14));
  const socketCollar = markNamedPart(makeMesh('pole_base_collar', socketCollarGeo, matIron));
  socketCollar.position.set(0, L.plinthH - 0.015 * S, 0);
  animGroup.add(socketCollar);
  socketCollarGeo.dispose();

  const poleGeo = makeLatheProfile([
    [0, 0], [L.rPoleBase, 0], [L.rPoleBase * 0.96, L.poleH * 0.25],
    [L.rPoleMid, L.poleH * 0.55], [L.rPoleTop, L.poleH], [0, L.poleH]
  ], 16);
  const poleMesh = markNamedPart(makeMesh('flag_pole_shaft', poleGeo, matWood));
  poleMesh.position.set(0, L.plinthH - 0.02 * S, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const bandFracs = [0.22, 0.54, 0.84];
  for (const [bIdx, frac] of bandFracs.entries()) {
    const by = L.plinthH + L.poleH * frac;
    const rBand = THREE.MathUtils.lerp(L.rPoleBase, L.rPoleTop, frac) + 0.015 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rBand, 0], [rBand + 0.006 * S, 0.014 * S], [rBand + 0.006 * S, 0.056 * S], [rBand, 0.07 * S], [0, 0.07 * S]
    ], 14));
    const band = makeMesh(`pole_iron_band_${bIdx + 1}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);
    bandGeo.dispose();

    for (const rAng of [0, Math.PI]) {
      const bRiv = makeMesh(`pole_band_rivet_${bIdx + 1}_${rAng === 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bRiv.position.set(Math.sin(rAng) * (rBand + 0.006 * S), by + 0.035 * S, Math.cos(rAng) * (rBand + 0.006 * S));
      animGroup.add(bRiv);
    }
  }

  const ropeWrapGeo = wrapRibbonOnSurface(
    (y) => THREE.MathUtils.lerp(L.rPoleBase, L.rPoleTop, (y - L.plinthH) / L.poleH) + 0.004 * S,
    L.plinthH + 0.24 * S,
    L.plinthH + 0.36 * S,
    { turns: 3.5, samples: 40, thickness: 0.014 * S, width: 0.018 * S, embed: 0.003 * S, profile: 'round' }
  );
  const ropeWrap = makeMesh('halyard_rope_coil', ropeWrapGeo, matRope);
  animGroup.add(ropeWrap);
  ropeWrapGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.075 * S], [0.018 * S, -0.075 * S], [0.024 * S, 0], [0.018 * S, 0.075 * S], [-0.018 * S, 0.075 * S], [-0.024 * S, 0]],
    0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const cleat = makeMesh('halyard_cleat', cleatGeo, matBrass);
  cleat.position.set(0, L.plinthH + 0.30 * S, -(L.rPoleBase + 0.016 * S));
  animGroup.add(cleat);
  cleatGeo.dispose();

  makeStrutBetween('halyard_rope_line', [0, L.plinthH + 0.32 * S, -(L.rPoleBase + 0.022 * S)], [0, L.crossbarY - 0.04 * S, -(L.rPoleTop + 0.02 * S)], 0.009 * S, matRope, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

  const shieldPts = [
    [-0.145 * S, 0.16 * S], [0.145 * S, 0.16 * S], [0.145 * S, -0.02 * S],
    [0.095 * S, -0.12 * S], [0, -0.19 * S], [-0.095 * S, -0.12 * S], [-0.145 * S, -0.02 * S]
  ];
  const shieldRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const shieldRim = makeMesh('arena_shield_rim', shieldRimGeo, matBrass);
  shieldRim.position.set(0, L.shieldY, L.rPoleMid + 0.010 * S);
  animGroup.add(shieldRim);
  shieldRimGeo.dispose();

  const shieldInnerPts = shieldPts.map(([px, py]) => [px * 0.86, py * 0.86]);
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldInnerPts, 0.030 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const shieldMesh = markNamedPart(makeMesh('arena_crest_shield', shieldGeo, matIron));
  shieldMesh.position.set(0, L.shieldY, L.rPoleMid + 0.018 * S);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const shieldClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, L.rPoleMid * 2 + 0.038 * S, 0.010 * S, 1, smoothVal));
  const shieldClamp = makeMesh('arena_shield_clamp', shieldClampGeo, matIron);
  shieldClamp.position.set(0, L.shieldY, 0);
  animGroup.add(shieldClamp);
  shieldClampGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_arena_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B303A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.10, h * 0.08);
    ctx2d.lineTo(w * 0.90, h * 0.08);
    ctx2d.lineTo(w * 0.90, h * 0.56);
    ctx2d.lineTo(w * 0.50, h * 0.92);
    ctx2d.lineTo(w * 0.10, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.64);
    ctx2d.moveTo(w * 0.72, h * 0.24);
    ctx2d.lineTo(w * 0.28, h * 0.64);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.44, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.50, h * 0.76, w * 0.54);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('arena_shield_emblem', shieldMesh, matEmblemDecal, [0.21 * S, 0.24 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const crossbarCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.016 * S, 2, smoothVal));
  const crossbarCollar = markNamedPart(makeMesh('crossbar_collar', crossbarCollarGeo, matIron));
  crossbarCollar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbarCollar);
  crossbarCollarGeo.dispose();

  makeStrutBetween('crossbar_cantilever_arm', [0, L.crossbarY, 0], [0, L.crossbarY, L.crossbarZ], 0.024 * S, matIron, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('crossbar_diagonal_brace', [0, L.crossbarY - 0.24 * S, 0], [0, L.crossbarY, L.crossbarZ * 0.88], 0.018 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

  const crossbarHalfLen = L.bannerW * 0.5 + 0.14 * S;
  const crossbarGeo = makeLatheProfile([
    [0, -crossbarHalfLen], [0.024 * S, -crossbarHalfLen], [0.028 * S, 0], [0.024 * S, crossbarHalfLen], [0, crossbarHalfLen]
  ], 12);
  const crossbar = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matIron));
  crossbar.rotation.z = -Math.PI * 0.5;
  crossbar.position.set(0, L.crossbarY, L.crossbarZ);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const barFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0.015 * S], [0.044 * S, 0.045 * S], [0.022 * S, 0.095 * S], [0, 0.13 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const barFinial = makeMesh(`crossbar_finial_${sx > 0 ? 'l' : 'r'}`, barFinialGeo, matBrass);
    barFinial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    barFinial.position.set(sx * (crossbarHalfLen - 0.01 * S), L.crossbarY, L.crossbarZ);
    animGroup.add(barFinial);
  }
  barFinialGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 14);
  const ringXs = [-0.36, -0.12, 0.12, 0.36];
  for (const [rIdx, rxFrac] of ringXs.entries()) {
    const ring = makeMesh(`banner_ring_${rIdx + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rxFrac * L.bannerW, L.crossbarY - 0.022 * S, L.crossbarZ);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.bannerTopY, L.crossbarZ], {
    role: 'cloth_anchor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-28, 28], z: [-12, 12] }
  }));

  const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.016 * S, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.84,
    curveZ: 0.075 * S,
    pleatAmp: 0.022 * S,
    pleatCount: 2.5,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('flag_banner', bannerGeo, matBanner, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  bannerGeo.dispose();
  if (flagRig && flagRig.mesh) {
    flagRig.mesh.receiveShadow = false;
  }

  const topSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW * 1.01, 0.036 * S, 0.034 * S, 0.008 * S, 1, smoothVal));
  const topSleeve = makeMesh('banner_top_trim', topSleeveGeo, matBrass);
  topSleeve.position.set(0, -0.012 * S, 0);
  flagPivot.add(topSleeve);
  topSleeveGeo.dispose();

  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW * 0.82, 0.032 * S, 0.028 * S, 0.007 * S, 1, smoothVal));
  const hemBar = makeMesh('banner_hem_weight', hemBarGeo, matBrass);
  if (flagRig && flagRig.tipBone) {
    hemBar.position.set(0, 0, 0);
    flagRig.tipBone.add(hemBar);
  } else {
    hemBar.position.set(0, -L.bannerH, 0.075 * S);
    flagPivot.add(hemBar);
  }
  hemBarGeo.dispose();

  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPoleTop + 0.032 * S, 0], [L.rPoleTop + 0.044 * S, 0.045 * S], [L.rPoleTop + 0.022 * S, 0.10 * S], [0, 0.10 * S]
  ], 14));
  const finialCollar = markNamedPart(makeMesh('finial_collar', finialCollarGeo, matBrass));
  finialCollar.position.set(0, L.finialBaseY - 0.02 * S, 0);
  animGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialBaseY + 0.14 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));

  const beaconCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const beaconCrystal = markNamedPart(makeMesh('beacon_core', beaconCrystalGeo, matGlow, false));
  beaconCrystal.scale.set(0.85, 1.35, 0.85);
  corePivot.add(beaconCrystal);
  beaconCrystalGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.056 * S, 0.065 * S], [0.034 * S, 0.14 * S], [0, 0.25 * S], [-0.034 * S, 0.14 * S], [-0.056 * S, 0.065 * S]],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const spearFinial = markNamedPart(makeMesh('finial_spearhead', spearGeo, matBrass));
  spearFinial.position.set(0, L.finialBaseY + 0.20 * S, 0);
  animGroup.add(spearFinial);
  spearGeo.dispose();

  for (const sAng of [-Math.PI * 0.5, Math.PI * 0.5]) {
    makeStrutBetween(
      `finial_cage_prong_${sAng > 0 ? 'l' : 'r'}`,
      [Math.sin(sAng) * 0.048 * S, L.finialBaseY + 0.06 * S, 0],
      [Math.sin(sAng) * 0.036 * S, L.finialBaseY + 0.23 * S, 0],
      0.011 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  if (L.hasLantern) {
    const armPts = [
      [0, L.lanternArmY, 0],
      [L.lanternX * 0.42, L.lanternArmY + 0.04 * S, 0],
      [L.lanternX * 0.85, L.lanternArmY + 0.02 * S, 0],
      [L.lanternX, L.lanternArmY - 0.03 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.020 * S, 0.018 * S, 0.016 * S], 14, 10, { profile: 'rect', normalHint: [0, 1, 0] });
    const lanternArm = markNamedPart(makeMesh('lantern_scroll_arm', armGeo, matIron));
    animGroup.add(lanternArm);
    armGeo.dispose();

    makeStrutBetween('lantern_arm_brace', [0, L.lanternArmY - 0.24 * S, 0], [L.lanternX * 0.58, L.lanternArmY + 0.02 * S, 0], 0.015 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternArmY - 0.03 * S, 0], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 20], z: [-20, 20] }
    }));

    makeStrutBetween('lantern_chain', [0, 0.01 * S, 0], [0, -0.13 * S, 0], 0.010 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: lanternPivot });

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.115 * S, 0], [0.095 * S, 0.045 * S], [0.036 * S, 0.095 * S], [0, 0.11 * S]
    ], 8));
    const lanternCap = makeMesh('lantern_roof_cap', capGeo, matIron);
    lanternCap.position.set(0, -0.22 * S, 0);
    lanternPivot.add(lanternCap);
    capGeo.dispose();

    const baseLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.045 * S, 0.18 * S, 0.012 * S, 2, smoothVal, 0.85));
    const lanternBase = makeMesh('lantern_base_tray', baseLGeo, matIron);
    lanternBase.position.set(0, -0.45 * S, 0);
    lanternPivot.add(lanternBase);
    baseLGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0], [0.078 * S, 0], [0.088 * S, 0.19 * S], [0, 0.19 * S]
    ], 8);
    const lanternGlass = makeMesh('lantern_glass_housing', glassGeo, matGlass, false);
    lanternGlass.position.set(0, -0.43 * S, 0);
    lanternPivot.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
    const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    lanternFlame.scale.set(0.85, 1.55, 0.85);
    lanternFlame.position.set(0, -0.34 * S, 0);
    lanternPivot.add(lanternFlame);
    flameGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const cAng = (c * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(cAng) * 0.096 * S;
      const cz = Math.sin(cAng) * 0.096 * S;
      makeStrutBetween(`lantern_cage_bar_${c + 1}`, [cx * 0.92, -0.44 * S, cz * 0.92], [cx, -0.21 * S, cz], 0.009 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: lanternPivot });
    }
  }

  if (L.hasSidePennant) {
    const pennantY = L.poleTopY - 0.12 * S;
    const pennantPivot = markNamedPart(mountPivotAtLocal('pennant_pivot', animGroup, [L.rPoleTop, pennantY, 0], {
      role: 'wind_pennant',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-35, 35], z: [-15, 15] }
    }));

    makeStrutBetween('pennant_rod', [-0.02 * S, 0, 0], [0.56 * S, 0.03 * S, 0], 0.011 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: pennantPivot });

    const pennantGeo = makeSubdividedSheet(0.54 * S, 0.16 * S, 0.010 * S, {
      segX: 8,
      segY: 4,
      topWidthRatio: 1.0,
      bottomWidthRatio: 0.22,
      curveZ: 0.035 * S,
      pleatAmp: 0.012 * S,
      pleatCount: 2.0,
      centered: false
    });
    const pennantMesh = markNamedPart(makeMesh('upper_side_pennant', pennantGeo, matBanner));
    pennantMesh.receiveShadow = false;
    pennantMesh.position.set(0.28 * S, 0.01 * S, 0);
    pennantPivot.add(pennantMesh);
    pennantGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthBotH, L.plinthBotW * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthGroup, plinthUpper], {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([poleMesh, crossbar], {
    name: 'col_flag_pole',
    type: 'capsule',
    axis: 'y',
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