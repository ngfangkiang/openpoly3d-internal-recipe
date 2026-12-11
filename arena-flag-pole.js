// Asset: arena_flag_pole | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized octagonal stone-and-iron arena flagpole with skinned heraldic banner, brass rigging, glowing finial core, and optional flanking braziers.

export const meta = {
  id: 'arena_flag_pole',
  name: 'Arena Flag Pole',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_beacon', 'team_signifier', 'customizable_colorway'],
  sceneTags: ['arena', 'flag', 'flagpole', 'banner', 'tournament', 'stadium', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Finial crown mount at the top of the flag pole for beacons or status VFX',
    wall_mount: 'Front plinth emblem mount facing +Z for arena plaques or shields',
    slot_1: 'Left plinth side mount for small arena props, braziers, or status flames'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_champion',
      options: ['crimson_champion', 'azure_vanguard', 'emerald_warden', 'obsidian_gladiator']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    bannerStyle: {
      type: 'select',
      group: 'structure',
      default: 'pennant_crest',
      options: ['pennant_crest', 'twin_standard', 'war_gonfalon']
    },
    hasArenaBraziers: {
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
      label: 'Crimson Champion Standard',
      values: { colorway: 'crimson_champion', accentColor: '', poleHeight: 3.6, bannerStyle: 'pennant_crest', hasArenaBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vanguard Pole',
      values: { colorway: 'azure_vanguard', accentColor: '', poleHeight: 2.6, bannerStyle: 'pennant_crest', hasArenaBraziers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Gladiator Twin Banner',
      values: { colorway: 'obsidian_gladiator', accentColor: '#FF9E2C', poleHeight: 4.4, bannerStyle: 'twin_standard', hasArenaBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Tournament Gonfalon',
      values: { colorway: 'azure_vanguard', accentColor: '#00E5FF', poleHeight: 3.8, bannerStyle: 'war_gonfalon', hasArenaBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Emerald Twin Standard',
      values: { colorway: 'emerald_warden', accentColor: '#FF9E2C', poleHeight: 3.4, bannerStyle: 'twin_standard', hasArenaBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_wooden_barricade',
    'tournament_weapon_rack',
    'stadium_scoreboard_sign',
    'champion_trophy_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_champion', 'azure_vanguard', 'emerald_warden', 'obsidian_gladiator'], 'crimson_champion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.4, 3.6);
  const bannerStyle = pick(options.bannerStyle, ['pennant_crest', 'twin_standard', 'war_gonfalon'], 'pennant_crest');
  const hasArenaBraziers = options.hasArenaBraziers !== undefined ? Boolean(options.hasArenaBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, bannerStyle, hasArenaBraziers, nightMode, scale: scaleVal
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
    crimson_champion:   { stone: '#7C828C', stoneDark: '#555C68', iron: '#383F48', brass: '#D6A44B', banner: '#C4323F', bannerTrim: '#F2C96B', glow: '#FF9E2C', crestBg: '#5C1820' },
    azure_vanguard:     { stone: '#7B8594', stoneDark: '#4D5868', iron: '#353E4B', brass: '#C9B37E', banner: '#2A62C9', bannerTrim: '#E8F0FA', glow: '#00E5FF', crestBg: '#163570' },
    emerald_warden:     { stone: '#7A837E', stoneDark: '#4E5853', iron: '#363E3B', brass: '#CFA049', banner: '#2F8254', bannerTrim: '#F0D58C', glow: '#4ADE80', crestBg: '#194A30' },
    obsidian_gladiator: { stone: '#545963', stoneDark: '#363B44', iron: '#2A2F38', brass: '#E0A842', banner: '#3B2848', bannerTrim: '#E6B24C', glow: '#FF4D6D', crestBg: '#24162E' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_champion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const poleH = poleHeight * S;
  const stepH = 0.14 * S;
  const drumH = 0.34 * S;
  const capH = 0.09 * S;
  const plinthTopY = stepH + drumH + capH;
  const drumMidY = stepH + drumH * 0.5;
  const rStep = 0.50 * S;
  const rDrum = 0.37 * S;
  const rCap = 0.42 * S;
  const rPoleBot = 0.068 * S;
  const rPoleTop = 0.044 * S;
  const crossbarY = poleH - 0.34 * S;
  const crossbarHalfW = (bannerStyle === 'twin_standard' ? 0.68 : (bannerStyle === 'war_gonfalon' ? 0.52 : 0.46)) * S;
  const flagZ = rPoleTop + 0.036 * S;
  const bannerH = Math.min(1.52 * S, (crossbarY - plinthTopY) * 0.62);
  const finialBaseY = poleH;
  const finialGemY = poleH + 0.19 * S;
  const finialTipY = poleH + 0.42 * S;
  const brazierX = rStep + 0.16 * S;
  const brazierY = plinthTopY + 0.24 * S;
  const brazierRimY = brazierY + 0.10 * S;

  const L = strictLayout({
    S, poleH, stepH, drumH, capH, plinthTopY, drumMidY,
    rStep, rDrum, rCap, rPoleBot, rPoleTop,
    crossbarY, crossbarHalfW, flagZ, bannerH,
    finialBaseY, finialGemY, finialTipY,
    brazierX, brazierY, brazierRimY
  });

  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_arena_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
    color: pal.banner, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matBannerTrim = makeMat('mat_arena_banner_trim', 'cloth_accent', {
    color: pal.bannerTrim, roughness: 0.78, metalness: 0.05, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matRope = makeMat('mat_arena_rope', 'wood_natural', {
    color: '#C7A97B', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matCore = makeMat('mat_arena_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.bannerTrim;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.72, h * 0.48);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.28, h * 0.48);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.88, w - 36);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_champion;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_stone_dark) matByName.mat_arena_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(p.banner);
    if (matByName.mat_arena_banner_trim) matByName.mat_arena_banner_trim.color.set(p.bannerTrim);
    if (matByName.mat_arena_core) {
      matByName.mat_arena_core.color.set(gHex);
      setDayEmissive(matByName.mat_arena_core, gHex, 0.22);
      setNightEmissive(matByName.mat_arena_core, gHex, 1.45);
    }
  });

  const stepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rStep, 0], [L.rStep, L.stepH * 0.78], [L.rStep * 0.94, L.stepH], [0, L.stepH]
  ], 8)));
  const stepMesh = markNamedPart(makeMesh('plinth_step_lower', stepGeo, matStoneDark));
  stepMesh.rotation.y = Math.PI / 8;
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const drumGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.stepH - 0.01 * S], [L.rDrum * 1.03, L.stepH - 0.01 * S],
    [L.rDrum, L.stepH + L.drumH * 0.14], [L.rDrum * 0.96, L.stepH + L.drumH], [0, L.stepH + L.drumH]
  ], 8)));
  const drumMesh = markNamedPart(makeMesh('plinth_drum', drumGeo, matStone));
  drumMesh.rotation.y = Math.PI / 8;
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.stepH + L.drumH - 0.01 * S], [L.rCap, L.stepH + L.drumH - 0.01 * S],
    [L.rCap, L.plinthTopY - 0.025 * S], [L.rCap * 0.88, L.plinthTopY], [0, L.plinthTopY]
  ], 8)));
  const capMesh = markNamedPart(makeMesh('plinth_cap', capGeo, matStoneDark));
  capMesh.rotation.y = Math.PI / 8;
  animGroup.add(capMesh);
  capGeo.dispose();

  const runeRingGeo = new THREE.TorusGeometry(L.rDrum * 0.965, 0.013 * S, 8, 8);
  const runeRing = makeMesh('plinth_rune_ring', runeRingGeo, matCore, false);
  runeRing.rotation.set(Math.PI / 2, 0, Math.PI / 8);
  runeRing.position.set(0, L.stepH + L.drumH - 0.026 * S, 0);
  animGroup.add(runeRing);
  runeRingGeo.dispose();

  const plaquePts = [
    [-0.12 * S, 0.11 * S], [0.12 * S, 0.11 * S],
    [0.105 * S, -0.055 * S], [0, -0.12 * S], [-0.105 * S, -0.055 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.026 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const plaqueZ = L.rDrum * Math.cos(Math.PI / 8) + 0.004 * S;
  const frontPlaque = markNamedPart(makeMesh('plinth_plaque_front', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.drumMidY, plaqueZ);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('plinth_plaque_back', plaqueGeo, matBrass);
  backPlaque.position.set(0, L.drumMidY, -plaqueZ);
  backPlaque.rotation.y = Math.PI;
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('plinth_decal_front', frontPlaque, matPlaqueDecal, [0.16 * S, 0.16 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('plinth_decal_back', backPlaque, matPlaqueDecal, [0.16 * S, 0.16 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const collarBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.015 * S], [L.rPoleBot * 2.2, L.plinthTopY - 0.015 * S],
    [L.rPoleBot * 1.9, L.plinthTopY + 0.06 * S], [L.rPoleBot * 1.38, L.plinthTopY + 0.16 * S],
    [0, L.plinthTopY + 0.16 * S]
  ], 12));
  const collarBase = markNamedPart(makeMesh('pole_collar_base', collarBaseGeo, matIron));
  animGroup.add(collarBase);
  collarBaseGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const pBot = [Math.cos(ang) * (L.rCap * 0.78), L.plinthTopY - 0.01 * S, Math.sin(ang) * (L.rCap * 0.78)];
    const pTop = [Math.cos(ang) * (L.rPoleBot * 1.05), L.plinthTopY + 0.44 * S, Math.sin(ang) * (L.rPoleBot * 1.05)];
    makeStrutBetween(`buttress_strut_${i + 1}`, pBot, pTop, [0.022 * S, 0.016 * S], matIron, {
      embed: 0.022 * S, radialSeg: 8, parent: animGroup
    });
  }

  const poleGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.05 * S],
    [L.rPoleBot, L.plinthTopY - 0.05 * S],
    [L.rPoleBot * 0.92, L.plinthTopY + (L.poleH - L.plinthTopY) * 0.35],
    [L.rPoleTop * 1.12, L.crossbarY],
    [L.rPoleTop, L.poleH + 0.02 * S],
    [0, L.poleH + 0.02 * S]
  ], 12);
  const poleMesh = markNamedPart(makeMesh('pole_shaft', poleGeo, matIron));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const ringHeights = [L.plinthTopY + 0.46 * S, L.plinthTopY + (L.crossbarY - L.plinthTopY) * 0.52, L.crossbarY];
  const ringRadii = [L.rPoleBot * 1.16, (L.rPoleBot + L.rPoleTop) * 0.58, L.rPoleTop * 1.28];
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < ringHeights.length; i++) {
    const rGeo = new THREE.TorusGeometry(ringRadii[i], 0.016 * S, 8, 16);
    const rMesh = makeMesh(`pole_ring_${i + 1}`, rGeo, matBrass);
    rMesh.rotation.x = Math.PI / 2;
    rMesh.position.set(0, ringHeights[i], 0);
    animGroup.add(rMesh);
    rGeo.dispose();

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`pole_rivet_${i + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(0, ringHeights[i], sz * (ringRadii[i] + 0.012 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const cleatY = L.plinthTopY + 0.72 * S;
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.09 * S], [0.026 * S, -0.06 * S], [0.026 * S, 0.06 * S], [-0.018 * S, 0.09 * S], [-0.042 * S, 0.025 * S], [-0.042 * S, -0.025 * S]],
    0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const cleatMesh = markNamedPart(makeMesh('halyard_cleat', cleatGeo, matBrass));
  cleatMesh.position.set(-(L.rPoleBot + 0.016 * S), cleatY, 0);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const pulleyGeo = new THREE.TorusGeometry(0.026 * S, 0.009 * S, 8, 12);
  const pulleyMesh = makeMesh('pole_pulley', pulleyGeo, matBrass);
  pulleyMesh.position.set(-(L.rPoleTop + 0.024 * S), L.crossbarY + 0.06 * S, 0);
  animGroup.add(pulleyMesh);
  pulleyGeo.dispose();

  const ropeGeo = makeTaperedTube([
    [-(L.rPoleBot + 0.022 * S), cleatY, 0.014 * S],
    [-(L.rPoleBot + 0.036 * S), cleatY + (L.crossbarY - cleatY) * 0.35, 0.022 * S],
    [-(L.rPoleTop + 0.032 * S), cleatY + (L.crossbarY - cleatY) * 0.72, 0.016 * S],
    [-(L.rPoleTop + 0.024 * S), L.crossbarY + 0.06 * S, 0.004 * S]
  ], 0.009 * S, 14, 8);
  const ropeMesh = makeMesh('halyard_rope', ropeGeo, matRope);
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW], [0.024 * S, -L.crossbarHalfW],
    [0.028 * S, 0], [0.024 * S, L.crossbarHalfW], [0, L.crossbarHalfW]
  ], 10);
  const crossbarMesh = markNamedPart(makeMesh('flag_crossbar', crossbarGeo, matBrass));
  crossbarMesh.rotation.z = -Math.PI / 2;
  crossbarMesh.position.set(0, L.crossbarY, L.flagZ * 0.65);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0.015 * S], [0.044 * S, 0.055 * S], [0.018 * S, 0.11 * S], [0, 0.135 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    cap.position.set(sx * (L.crossbarHalfW - 0.01 * S), L.crossbarY, L.flagZ * 0.65);
    animGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${sx > 0 ? 'l' : 'r'}`,
      [0, L.crossbarY - 0.24 * S, 0],
      [sx * (L.crossbarHalfW * 0.56), L.crossbarY, L.flagZ * 0.65],
      0.013 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  endCapGeo.dispose();

  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0.075 * S], [0.08 * S, 0.075 * S], [0.068 * S, -0.035 * S], [0, -0.09 * S], [-0.068 * S, -0.035 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const medMesh = markNamedPart(makeMesh('crossbar_medallion', medGeo, matBrass));
  medMesh.position.set(0, L.crossbarY, L.flagZ + 0.016 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  mountSurfaceDecal('crossbar_crest_decal', medMesh, matPlaqueDecal, [0.11 * S, 0.11 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.crossbarY - 0.016 * S, L.flagZ], {
    role: 'flag_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-25, 25], y: [-20, 20] }
  }));

  const grommetGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 10);
  if (bannerStyle === 'twin_standard') {
    const subW = L.crossbarHalfW * 0.70;
    const subH = L.bannerH * 0.92;
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * (L.crossbarHalfW * 0.50);
      const sheetGeo = makeSubdividedSheet(subW, subH, 0.015 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.64,
        curveZ: 0.065 * S, pleatAmp: 0.015 * S, pleatCount: 2, centered: false
      });
      sheetGeo.translate(bx, 0, 0);
      const rig = bindAutoSkinByAxis(`flag_${tag}`, sheetGeo, matBanner, {
        boneCount: 3, bonePrefix: `flag_${tag}`, axis: 'y', invert: true, pinRoot: true, parent: flagPivot
      });
      rig.mesh.receiveShadow = false;

      for (const gx of [-subW * 0.34, subW * 0.34]) {
        const gr = makeMesh(`flag_grommet_${tag}_${gx > 0 ? 'a' : 'b'}`, grommetGeo, matBrass);
        gr.rotation.y = Math.PI / 2;
        gr.position.set(bx + gx, 0.012 * S, -0.012 * S);
        flagPivot.add(gr);
      }
    }
  } else {
    const mainW = bannerStyle === 'war_gonfalon' ? L.crossbarHalfW * 1.56 : L.crossbarHalfW * 1.48;
    const botRatio = bannerStyle === 'war_gonfalon' ? 0.86 : 0.56;
    const sheetGeo = makeSubdividedSheet(mainW, L.bannerH, 0.016 * S, {
      segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: botRatio,
      curveZ: 0.08 * S, pleatAmp: 0.018 * S, pleatCount: 3, centered: false
    });
    const rig = bindAutoSkinByAxis('flag_main', sheetGeo, matBanner, {
      boneCount: 4, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
    });
    rig.mesh.receiveShadow = false;

    for (const [gi, gx] of [[1, -mainW * 0.38], [2, 0], [3, mainW * 0.38]]) {
      const gr = makeMesh(`flag_grommet_${gi}`, grommetGeo, matBrass);
      gr.rotation.y = Math.PI / 2;
      gr.position.set(gx, 0.012 * S, -0.012 * S);
      flagPivot.add(gr);
    }

    if (bannerStyle === 'war_gonfalon') {
      for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const cordGeo = makeTaperedTube([
          [sx * (L.crossbarHalfW * 0.84), 0.01 * S, -0.01 * S],
          [sx * (L.crossbarHalfW * 0.87), -0.26 * S, 0.02 * S],
          [sx * (L.crossbarHalfW * 0.83), -0.52 * S, 0.01 * S]
        ], [0.010 * S, 0.010 * S, 0.022 * S], 10, 8);
        const cordMesh = makeMesh(`gonfalon_tassel_${tag}`, cordGeo, matBannerTrim);
        flagPivot.add(cordMesh);
        cordGeo.dispose();
      }
    } else {
      const streamerGeo = makeTaperedTube([
        [0, L.crossbarY + 0.14 * S, 0],
        [0.24 * S, L.crossbarY + 0.11 * S, -0.06 * S],
        [0.52 * S, L.crossbarY + 0.02 * S, -0.14 * S],
        [0.72 * S, L.crossbarY - 0.08 * S, -0.18 * S]
      ], [0.036 * S, 0.030 * S, 0.018 * S, 0.004 * S], 12, 6, {
        profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1]
      });
      const streamerMesh = makeMesh('upper_pennant_streamer', streamerGeo, matBannerTrim);
      animGroup.add(streamerMesh);
      streamerGeo.dispose();
    }
  }
  grommetGeo.dispose();

  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.finialBaseY - 0.01 * S], [L.rPoleTop * 1.48, L.finialBaseY - 0.01 * S],
    [L.rPoleTop * 1.62, L.finialBaseY + 0.045 * S], [L.rPoleTop * 1.15, L.finialBaseY + 0.105 * S],
    [0, L.finialBaseY + 0.105 * S]
  ], 10));
  const finialBase = markNamedPart(makeMesh('finial_base', finialBaseGeo, matBrass));
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const prongGeo = makeTaperedTube([
      [sx * 0.036 * S, L.finialBaseY + 0.085 * S, 0],
      [sx * 0.072 * S, L.finialGemY, 0],
      [sx * 0.024 * S, L.finialTipY - 0.11 * S, 0]
    ], [0.014 * S, 0.012 * S, 0.009 * S], 10, 6);
    const prong = makeMesh(`finial_prong_${tag}`, prongGeo, matBrass);
    animGroup.add(prong);
    prongGeo.dispose();
  }

  const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.finialTipY - 0.13 * S], [0.034 * S, L.finialTipY - 0.10 * S],
    [0.018 * S, L.finialTipY - 0.03 * S], [0, L.finialTipY]
  ], 6)));
  const spireMesh = markNamedPart(makeMesh('finial_spire', spireGeo, matBrass));
  animGroup.add(spireMesh);
  spireGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.finialGemY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.9 }
  }));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('finial_core_gem', gemGeo, matCore, false));
  gemMesh.scale.set(0.85, 1.32, 0.85);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  if (hasArenaBraziers) {
    const bowlGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.055 * S, 0.01 * S], [0.115 * S, 0.055 * S],
      [0.135 * S, 0.105 * S], [0.11 * S, 0.105 * S], [0.08 * S, 0.055 * S], [0, 0.045 * S]
    ], 8)));
    const emberGeo = makeSmoothBlob(0.082 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 19
    });

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const armGeo = makeTaperedTube([
        [sx * (L.rDrum * 0.82), L.drumMidY + 0.06 * S, 0],
        [sx * (L.brazierX * 0.84), L.plinthTopY + 0.04 * S, 0],
        [sx * L.brazierX, L.brazierY + 0.02 * S, 0]
      ], [0.026 * S, 0.022 * S, 0.020 * S], 10, 8);
      const armMesh = makeMesh(`brazier_arm_${tag}`, armGeo, matIron);
      animGroup.add(armMesh);
      armGeo.dispose();

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(sx * L.brazierX, L.brazierY, 0);
      animGroup.add(bowl);

      const embers = makeMesh(`brazier_embers_${tag}`, emberGeo, matCore, false);
      embers.position.set(sx * L.brazierX, L.brazierY + 0.082 * S, 0);
      animGroup.add(embers);

      for (let ri = 0; ri < 3; ri++) {
        const rAng = (ri * Math.PI * 2) / 3;
        makeStrutBetween(
          `brazier_rib_${tag}_${ri + 1}`,
          [sx * L.brazierX + Math.cos(rAng) * 0.075 * S, L.brazierY + 0.02 * S, Math.sin(rAng) * 0.075 * S],
          [sx * L.brazierX + Math.cos(rAng) * 0.132 * S, L.brazierRimY + 0.015 * S, Math.sin(rAng) * 0.132 * S],
          0.010 * S,
          matBrass,
          { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    bowlGeo.dispose();
    emberGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.finialTipY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.drumMidY, plaqueZ + 0.022 * S], [0, 0, 0], {
    accepts: ['shield', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.brazierX, L.brazierRimY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthTopY * 0.5, 0],
    halfExtents: [hasArenaBraziers ? L.brazierX + 0.14 * S : L.rStep, L.plinthTopY * 0.5, L.rStep],
    layer: 'prop'
  });
  addCollider({
    name: 'col_flag_mast',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.plinthTopY + (L.finialTipY - L.plinthTopY) * 0.5, 0],
    radius: L.rPoleBot * 1.4,
    height: L.finialTipY - L.plinthTopY,
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_crossbar_banner',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.crossbarY - L.bannerH * 0.45, L.flagZ],
    halfExtents: [L.crossbarHalfW + 0.08 * S, L.bannerH * 0.52, 0.12 * S],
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