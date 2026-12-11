// Asset: siege_battle_standard | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Freestanding medieval siege war standard with stone plinth, skinned cloth banner,
// optional hanging fire braziers, leaning heater shield, and defensive stakes.

export const meta = {
  id: 'siege_battle_standard',
  name: 'Siege Battle Standard',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'rally_beacon', 'light_source', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'banner', 'standard', 'flag', 'war', 'dungeon', 'brazier', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front rally point facing +Z in front of the standard plinth',
    top_stack: 'Finial crown mount at top of standard pole for status VFX or arcane beacon',
    slot_1: 'Base weapon and shield rack slot for leaning small props or equipment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_iron',
      options: ['crimson_iron', 'royal_cobalt', 'vanguard_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.90,
      min: 2.30,
      max: 3.60,
      step: 0.10
    },
    hasSideBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarShield: {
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
      label: 'Crimson Iron Siege Standard',
      values: { colorway: 'crimson_iron', accentColor: '', poleHeight: 2.90, hasSideBraziers: true, hasWarShield: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Outpost Field Pennant',
      values: { colorway: 'royal_cobalt', accentColor: '', poleHeight: 2.30, hasSideBraziers: false, hasWarShield: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel War Standard',
      values: { colorway: 'crimson_iron', accentColor: '#FF9E2C', poleHeight: 3.60, hasSideBraziers: true, hasWarShield: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Beacon Standard',
      values: { colorway: 'vanguard_emerald', accentColor: '#00E5FF', poleHeight: 3.00, hasSideBraziers: true, hasWarShield: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Shielded Vanguard Banner',
      values: { colorway: 'royal_cobalt', accentColor: '#FF3B6B', poleHeight: 2.70, hasSideBraziers: false, hasWarShield: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'iron_fire_brazier',
    'wooden_barricade_stakes',
    'medieval_war_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeBonePivot, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeDiamondBlade, makeSubdividedSheet, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, bindAutoSkinByAxis, registerJoint,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_iron', 'royal_cobalt', 'vanguard_emerald'], 'crimson_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.30, 3.60, 2.90);
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const hasWarShield = options.hasWarShield !== undefined ? Boolean(options.hasWarShield) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasSideBraziers, hasWarShield, nightMode, scale: scaleVal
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
    crimson_iron:     { cloth: '#B82E3D', clothDark: '#6B1A24', wood: '#6E4726', stone: '#737B86', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
    royal_cobalt:     { cloth: '#2B5EB8', clothDark: '#1A3870', wood: '#7D522D', stone: '#7A828E', iron: '#434C58', brass: '#E2B659', leather: '#4D331E', glow: '#FF9E2C' },
    vanguard_emerald: { cloth: '#2F7D4E', clothDark: '#1C4B2F', wood: '#634022', stone: '#6D767E', iron: '#363E46', brass: '#CFA049', leather: '#523620', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH1 = 0.16 * S;
  const plinthH2 = 0.18 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const rPlinthBot = 0.50 * S;
  const rPlinthTop = 0.44 * S;
  const rCollarBot = 0.30 * S;
  const rCollarTop = 0.23 * S;
  const rPoleBot = 0.062 * S;
  const rPoleTop = 0.044 * S;
  const poleTopY = poleHeight * S;
  const poleLen = poleTopY - (plinthTopY - 0.04 * S);
  const crossbarY = poleTopY - 0.36 * S;
  const crossbarW = 1.28 * S;
  const crossbarD = 0.072 * S;
  const bannerW = 0.88 * S;
  const bannerH = clamp(poleLen * 0.56, 1.05 * S, 1.78 * S, 1.38 * S);
  const bannerTopY = crossbarY - 0.068 * S;
  const bannerZ = 0.078 * S;
  const finialLen = 0.42 * S;
  const finialTopY = poleTopY + finialLen;
  const rBrazier = 0.115 * S;
  const brazierDropY = crossbarY - 0.36 * S;

  const L = strictLayout({
    S, plinthH1, plinthH2, plinthTopY, rPlinthBot, rPlinthTop,
    rCollarBot, rCollarTop, rPoleBot, rPoleTop, poleTopY, poleLen,
    crossbarY, crossbarW, crossbarD, bannerW, bannerH, bannerTopY,
    bannerZ, finialLen, finialTopY, rBrazier, brazierDropY,
    hasSideBraziers, hasWarShield
  });

  const matStone = makeMat('mat_std_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_std_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBanner = makeMat('mat_std_banner', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_std_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matIron = makeMat('mat_std_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_std_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEmissive = makeMat('mat_std_ember', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_std_stone) matByName.mat_std_stone.color.set(p.stone);
    if (matByName.mat_std_wood) matByName.mat_std_wood.color.set(p.wood);
    if (matByName.mat_std_banner) matByName.mat_std_banner.color.set(p.cloth);
    if (matByName.mat_std_leather) matByName.mat_std_leather.color.set(p.leather);
    if (matByName.mat_std_iron) matByName.mat_std_iron.color.set(p.iron);
    if (matByName.mat_std_brass) matByName.mat_std_brass.color.set(p.brass);
    if (matByName.mat_std_ember) {
      matByName.mat_std_ember.color.set(gHex);
      setDayEmissive(matByName.mat_std_ember, gHex, 0.32);
      setNightEmissive(matByName.mat_std_ember, gHex, 1.55);
    }
  });

  const baseGroup = makeGroup('standard_base_group');
  animGroup.add(baseGroup);

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH1 * 0.42],
    [L.rPlinthTop, L.plinthH1],
    [0, L.plinthH1]
  ], 8)));
  const plinthLower = markNamedPart(makeMesh('plinth_base_stone', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  baseGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH1 - 0.015 * S],
    [L.rCollarBot, L.plinthH1 - 0.015 * S],
    [L.rCollarBot * 0.96, L.plinthH1 + L.plinthH2 * 0.55],
    [L.rCollarTop, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthUpper = markNamedPart(makeMesh('plinth_socket_collar', plinthUpperGeo, matStone));
  plinthUpper.rotation.y = Math.PI / 8;
  baseGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const poleBootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.025 * S],
    [L.rPoleBot * 2.15, L.plinthTopY - 0.025 * S],
    [L.rPoleBot * 1.95, L.plinthTopY + 0.04 * S],
    [L.rPoleBot * 1.48, L.plinthTopY + 0.14 * S],
    [L.rPoleBot * 1.32, L.plinthTopY + 0.24 * S],
    [0, L.plinthTopY + 0.24 * S]
  ], 10));
  const poleBoot = markNamedPart(makeMesh('iron_pole_boot', poleBootGeo, matIron));
  baseGroup.add(poleBoot);
  poleBootGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.06 * S, 0],
    [0.36 * S, 0],
    [0.34 * S, 0.065 * S],
    [0.14 * S, 0.30 * S],
    [0.06 * S, 0.32 * S]
  ], 0.056 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bWrap = makeGroup(`base_buttress_wrap_${i + 1}`);
    bWrap.position.set(0, L.plinthH1 - 0.012 * S, 0);
    bWrap.rotation.y = ang;
    const bMesh = makeMesh(`base_buttress_${i + 1}`, buttressGeo, matIron);
    bWrap.add(bMesh);
    for (const [ri, rx, ry] of [[1, 0.27 * S, 0.062 * S], [2, 0.12 * S, 0.25 * S]]) {
      const rv = makeMesh(`base_rivet_${i + 1}_${ri}`, rivetGeo, matBrass);
      rv.position.set(rx, ry, 0.032 * S);
      bWrap.add(rv);
    }
    baseGroup.add(bWrap);
  }
  buttressGeo.dispose();

  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.036 * S, 0.008 * S, 2, 2.4));
  const plaqueHost = markNamedPart(makeMesh('plinth_front_plaque', plaqueHostGeo, matBrass));
  plaqueHost.position.set(0, L.plinthH1 + L.plinthH2 * 0.48, L.rCollarBot * 0.86);
  plaqueHost.rotation.x = -0.22;
  baseGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VANGUARD', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('plinth_plaque_inscription', plaqueHost, matPlaqueDecal, [0.21 * S, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const mastGroup = makeGroup('standard_mast_group');
  animGroup.add(mastGroup);

  const mastY0 = L.plinthTopY - 0.04 * S;
  const mastGeo = makeLatheProfile([
    [0, mastY0],
    [L.rPoleBot, mastY0],
    [L.rPoleBot * 0.94, mastY0 + L.poleLen * 0.35],
    [L.rPoleBot * 0.84, mastY0 + L.poleLen * 0.72],
    [L.rPoleTop, L.poleTopY],
    [0, L.poleTopY]
  ], 10);
  const mastMesh = markNamedPart(makeMesh('standard_mast_pole', mastGeo, matWood));
  mastGroup.add(mastMesh);
  mastGeo.dispose();

  for (const [bi, frac] of [[1, 0.24], [2, 0.52], [3, 0.76]]) {
    const by = mastY0 + L.poleLen * frac;
    const br = L.rPoleBot + (L.rPoleTop - L.rPoleBot) * frac + 0.010 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.036 * S],
      [br, -0.036 * S],
      [br + 0.006 * S, 0],
      [br, 0.036 * S],
      [0, 0.036 * S]
    ], 10));
    const band = makeMesh(`mast_iron_band_${bi}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    mastGroup.add(band);
    bandGeo.dispose();

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`mast_band_rivet_${bi}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(0, by, sz * (br + 0.005 * S));
      mastGroup.add(rv);
    }
  }

  makeStrutBetween(
    'rear_mast_brace_strut',
    [0, L.plinthH1 + 0.02 * S, -L.rPlinthTop * 0.80],
    [0, mastY0 + L.poleLen * 0.26, -L.rPoleBot * 0.72],
    [0.022 * S, 0.018 * S],
    matIron,
    { embed: 0.022 * S, radialSeg: 8, parent: mastGroup }
  );

  const crossbarGeo = makeRoundedBox(L.crossbarW, L.crossbarD, L.crossbarD, 0.016 * S, 2, 2.35);
  const crossbar = markNamedPart(makeMesh('standard_crossbar', crossbarGeo, matWood));
  crossbar.position.set(0, L.crossbarY, 0.018 * S);
  mastGroup.add(crossbar);
  crossbarGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.16 * S, 0.020 * S, 2, 2.4));
  const crossClamp = markNamedPart(makeMesh('crossbar_center_clamp', clampGeo, matIron));
  crossClamp.position.set(0, L.crossbarY, 0.006 * S);
  mastGroup.add(crossClamp);
  clampGeo.dispose();

  const rearClampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.13 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const rearClampPlate = makeMesh('crossbar_rear_plate', rearClampPlateGeo, matBrass);
  rearClampPlate.position.set(0, L.crossbarY, -0.076 * S);
  mastGroup.add(rearClampPlate);
  rearClampPlateGeo.dispose();

  const endcapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.054 * S, 0.036 * S],
    [0.034 * S, 0.078 * S],
    [0.014 * S, 0.135 * S],
    [0, 0.165 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_endcap_${sx > 0 ? 'l' : 'r'}`, endcapGeo, matBrass);
    cap.position.set(sx * (L.crossbarW * 0.5 - 0.012 * S), L.crossbarY, 0.018 * S);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    mastGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.032 * S, L.crossbarY - 0.28 * S, 0.008 * S],
      [sx * (L.crossbarW * 0.24), L.crossbarY - 0.012 * S, 0.018 * S],
      [0.016 * S, 0.016 * S],
      matIron,
      { embed: 0.020 * S, radialSeg: 8, parent: mastGroup }
    );
  }
  endcapGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.105 * S, 0.095 * S],
    [0.105 * S, 0.095 * S],
    [0.095 * S, -0.035 * S],
    [0, -0.115 * S],
    [-0.095 * S, -0.035 * S]
  ], 0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const escutcheon = markNamedPart(makeMesh('crossbar_crest_plate', escutcheonGeo, matBrass));
  escutcheon.position.set(0, L.crossbarY, 0.088 * S);
  mastGroup.add(escutcheon);
  escutcheonGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_crest_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.clothDark,
      primaryColor: pal.brass,
      accentColor: glowHex,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28, clipCircle: true });
  mountSurfaceDecal('crossbar_crest_emblem', escutcheon, matCrestDecal, [0.135 * S, 0.135 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: mastGroup
  });

  const crestGem = markNamedPart(makeMesh(
    'crossbar_rune_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))),
    matEmissive,
    false
  ));
  crestGem.position.set(0, L.crossbarY + 0.082 * S, 0.104 * S);
  mastGroup.add(crestGem);

  const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.48, 0],
    [L.rPoleTop * 1.65, 0.045 * S],
    [L.rPoleTop * 1.15, 0.105 * S],
    [0, 0.105 * S]
  ], 10));
  const finialCollar = markNamedPart(makeMesh('finial_collar', finialCollarGeo, matBrass));
  finialCollar.position.set(0, L.poleTopY - 0.02 * S, 0);
  mastGroup.add(finialCollar);
  finialCollarGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
    L.finialLen * 0.84, 0.042 * S, 0.092 * S, 0.036 * S, 0.28
  ));
  const spearHead = markNamedPart(makeMesh('finial_spearhead', spearGeo, matIron));
  spearHead.position.set(0, L.poleTopY + 0.065 * S, 0);
  mastGroup.add(spearHead);
  spearGeo.dispose();

  for (const sx of [-1, 1]) {
    const wingGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [sx * 0.025 * S, L.poleTopY + 0.045 * S, 0],
      [sx * 0.115 * S, L.poleTopY + 0.085 * S, 0],
      [sx * 0.155 * S, L.poleTopY + 0.185 * S, 0],
      [sx * 0.118 * S, L.poleTopY + 0.285 * S, 0]
    ], [0.020 * S, 0.024 * S, 0.018 * S, 0.007 * S], 12, 6, {
      profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1]
    }));
    const wing = makeMesh(`finial_crescent_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
    mastGroup.add(wing);
    wingGeo.dispose();
  }

  const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 12);
  for (let i = 0; i < 5; i++) {
    const rx = -L.bannerW * 0.44 + (L.bannerW * 0.88) * (i / 4);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.038 * S, L.bannerZ * 0.62);
    mastGroup.add(ring);
  }
  ringGeo.dispose();

  const topTrimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerW + 0.03 * S, 0.032 * S, 0.028 * S, 0.007 * S, 1, 2.5));
  const topTrimBar = makeMesh('banner_top_trim_bar', topTrimBarGeo, matBrass);
  topTrimBar.position.set(0, L.bannerTopY + 0.004 * S, L.bannerZ);
  mastGroup.add(topTrimBar);
  topTrimBarGeo.dispose();

  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.bannerTopY, L.bannerZ], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-12, 18], y: [-12, 12], z: [-10, 10] }
  }));

  const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.018 * S, {
    segX: 10,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.76,
    curveZ: 0.085 * S,
    slopeZ: 0.055 * S,
    wrapCurvX: 0.30,
    pleatAmp: 0.024 * S,
    pleatCount: 3,
    centered: false
  });
  const bannerRig = bindAutoSkinByAxis('banner_cloth', bannerGeo, matBanner, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot
  });
  markNamedPart(bannerRig.mesh);
  bannerGeo.dispose();

  for (const bone of bannerRig.bones) {
    registerJoint(bone, {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-18, 28], y: [-15, 15], z: [-12, 12] }
    });
  }

  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.034 * S, 0.055 * S],
    [0.016 * S, 0.115 * S],
    [0.022 * S, 0.145 * S],
    [0, 0.165 * S]
  ], 8));
  for (const sx of [-1, 1]) {
    const tx = sx * (L.bannerW * 0.5 + 0.032 * S);
    makeStrutBetween(
      `tassel_cord_${sx > 0 ? 'l' : 'r'}`,
      [tx, L.crossbarY - 0.015 * S, 0.028 * S],
      [tx, L.crossbarY - 0.24 * S, 0.035 * S],
      [0.008 * S, 0.008 * S],
      matBrass,
      { embed: 0.012 * S, radialSeg: 6, parent: mastGroup }
    );
    const tassel = makeMesh(`banner_tassel_${sx > 0 ? 'l' : 'r'}`, tasselGeo, matBrass);
    tassel.position.set(tx, L.crossbarY - 0.38 * S, 0.035 * S);
    mastGroup.add(tassel);
  }
  tasselGeo.dispose();

  if (L.hasSideBraziers) {
    const brazierBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.42, 0.015 * S],
      [L.rBrazier * 0.85, 0.075 * S],
      [L.rBrazier * 1.02, 0.155 * S],
      [L.rBrazier * 0.90, 0.165 * S],
      [L.rBrazier * 0.72, 0.085 * S],
      [0, 0.070 * S]
    ], 10));
    const brazierRimGeo = new THREE.TorusGeometry(L.rBrazier * 0.98, 0.014 * S, 8, 12);
    const ribGeo = makeRoundedBox(0.016 * S, 0.14 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.62, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 13
    })));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.crossbarW * 0.44);
      const bz = 0.018 * S;
      const bGroup = makeGroup(`brazier_assembly_${tag}`);
      bGroup.position.set(bx, L.brazierDropY, bz);
      mastGroup.add(bGroup);

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, brazierBowlGeo, matIron));
      bGroup.add(bowl);

      const rim = makeMesh(`brazier_rim_${tag}`, brazierRimGeo, matBrass);
      rim.rotation.x = Math.PI * 0.5;
      rim.position.set(0, 0.158 * S, 0);
      bGroup.add(rim);

      for (let ri = 0; ri < 4; ri++) {
        const a = ri * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`brazier_rib_${tag}_${ri + 1}`, ribGeo, matIron);
        rib.position.set(Math.cos(a) * L.rBrazier * 0.88, 0.105 * S, Math.sin(a) * L.rBrazier * 0.88);
        rib.rotation.y = -a;
        bGroup.add(rib);
      }

      const ember = markNamedPart(makeMesh(`brazier_ember_${tag}`, emberGeo, matEmissive, false));
      ember.position.set(0, 0.155 * S, 0);
      bGroup.add(ember);

      for (const [ci, czOff] of [[1, 0.072 * S], [2, -0.072 * S]]) {
        makeStrutBetween(
          `brazier_chain_${tag}_${ci}`,
          [bx, L.crossbarY - 0.015 * S, bz],
          [bx, L.brazierDropY + 0.155 * S, bz + czOff],
          [0.010 * S, 0.010 * S],
          matIron,
          { embed: 0.015 * S, radialSeg: 6, parent: mastGroup }
        );
      }
    }
    brazierBowlGeo.dispose();
    brazierRimGeo.dispose();
    ribGeo.dispose();
    emberGeo.dispose();
  }

  if (L.hasWarShield) {
    const shieldW = 0.48 * S;
    const shieldH = 0.68 * S;
    const shieldGroup = makeGroup('war_shield_group');
    shieldGroup.position.set(0.24 * S, L.plinthH1 + shieldH * 0.47, 0.24 * S);
    shieldGroup.rotation.set(-0.20, 0.44, 0.06);
    baseGroup.add(shieldGroup);

    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-shieldW * 0.50, shieldH * 0.46],
      [0, shieldH * 0.50],
      [shieldW * 0.50, shieldH * 0.46],
      [shieldW * 0.46, -shieldH * 0.05],
      [shieldW * 0.26, -shieldH * 0.34],
      [0, -shieldH * 0.50],
      [-shieldW * 0.26, -shieldH * 0.34],
      [-shieldW * 0.46, -shieldH * 0.05]
    ], 0.044 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
    const shieldMesh = markNamedPart(makeMesh('leaning_war_shield', shieldGeo, matIron));
    shieldGroup.add(shieldMesh);
    shieldGeo.dispose();

    const shieldFaceGeo = makeBeveledExtrude([
      [-shieldW * 0.41, shieldH * 0.38],
      [0, shieldH * 0.42],
      [shieldW * 0.41, shieldH * 0.38],
      [shieldW * 0.37, -shieldH * 0.04],
      [shieldW * 0.20, -shieldH * 0.28],
      [0, -shieldH * 0.41],
      [-shieldW * 0.20, -shieldH * 0.28],
      [-shieldW * 0.37, -shieldH * 0.04]
    ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 });
    const shieldFace = makeMesh('war_shield_face', shieldFaceGeo, matWood);
    shieldFace.position.set(0, 0, 0.022 * S);
    shieldGroup.add(shieldFace);
    shieldFaceGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_shield_heraldry_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.cloth,
        primaryColor: pal.brass,
        accentColor: pal.clothDark,
        transparentBg: false
      });
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('war_shield_emblem', shieldFace, matShieldDecal, [0.24 * S, 0.24 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, 0.04 * S],
      surfaceOffset: 0.005 * S,
      parent: shieldGroup
    });

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.060 * S, 0.018 * S],
      [0.036 * S, 0.042 * S],
      [0, 0.056 * S]
    ], 10));
    const shieldBoss = makeMesh('war_shield_boss', bossGeo, matBrass);
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, 0.04 * S, 0.028 * S);
    shieldGroup.add(shieldBoss);
    bossGeo.dispose();

    const gripStrapGeo = makeRoundedBox(0.18 * S, 0.042 * S, 0.026 * S, 0.006 * S, 1, 2.2);
    const gripStrap = makeMesh('war_shield_back_strap', gripStrapGeo, matLeather);
    gripStrap.position.set(0, 0.02 * S, -0.026 * S);
    shieldGroup.add(gripStrap);
    gripStrapGeo.dispose();

    const stakeGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.028 * S, 0.52 * S],
      [0.016 * S, 0.64 * S],
      [0, 0.68 * S]
    ], 8);
    const stakeTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.48 * S],
      [0.032 * S, 0.48 * S],
      [0.024 * S, 0.60 * S],
      [0, 0.72 * S]
    ], 6));
    const stakeSpecs = [
      { id: 1, x: -0.32 * S, z: 0.22 * S, yaw: -0.78, tilt: 0.42 },
      { id: 2, x: -0.30 * S, z: -0.26 * S, yaw: -2.35, tilt: 0.46 },
      { id: 3, x: 0.30 * S, z: -0.26 * S, yaw: 2.35, tilt: 0.44 }
    ];
    for (const st of stakeSpecs) {
      const sWrap = makeGroup(`defensive_stake_wrap_${st.id}`);
      sWrap.position.set(st.x, L.plinthH1 * 0.55, st.z);
      sWrap.rotation.set(0, st.yaw + (rand() - 0.5) * 0.08, 0);
      const sTilt = makeGroup(`defensive_stake_tilt_${st.id}`);
      sTilt.rotation.x = st.tilt + (rand() - 0.5) * 0.05;
      sWrap.add(sTilt);
      sTilt.add(makeMesh(`defensive_stake_${st.id}`, stakeGeo, matWood));
      sTilt.add(makeMesh(`defensive_stake_tip_${st.id}`, stakeTipGeo, matIron));
      baseGroup.add(sWrap);
    }
    stakeGeo.dispose();
    stakeTipGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [L.rPlinthBot * 0.72, L.plinthH1, L.rPlinthBot * 0.45], [0, 0.4, 0], {
    accepts: ['weapon_melee', 'shield', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_standard_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastGroup, bannerRig.mesh], {
    name: 'col_standard_mast',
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