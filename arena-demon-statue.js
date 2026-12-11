// Asset: arena_demon_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Monumental stylized arena demon statue with stepped rune plinth, grounded greatsword, optional wings & braziers.

export const meta = {
  id: 'arena_demon_statue',
  name: 'Arena Demon Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_focal', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['arena', 'demon', 'statue', 'dungeon', 'boss', 'shrine', 'obsidian', 'magma'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front altar offering point at the base of the stepped plinth',
    top_stack: 'Crown apex mount for arena status effects or floating sigils',
    slot_1: 'Left plinth wing anchor for braziers, offerings, or arena relics',
    slot_2: 'Right plinth wing anchor for braziers, offerings, or arena relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_magma',
      options: ['obsidian_magma', 'weathered_basalt', 'gilded_bloodstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    hasWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBraziers: {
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
      label: 'Obsidian Arena Demon',
      values: { colorway: 'obsidian_magma', accentColor: '', statueHeight: 3.4, hasWings: true, hasBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Basalt Idol',
      values: { colorway: 'weathered_basalt', accentColor: '', statueHeight: 2.6, hasWings: false, hasBraziers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Colossal Bloodstone Sovereign',
      values: { colorway: 'gilded_bloodstone', accentColor: '', statueHeight: 4.2, hasWings: true, hasBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Magma Shrine',
      values: { colorway: 'obsidian_magma', accentColor: '#FF5A1F', statueHeight: 3.6, hasWings: true, hasBraziers: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wingless Brazier Guardian',
      values: { colorway: 'gilded_bloodstone', accentColor: '#00E5FF', statueHeight: 3.2, hasWings: false, hasBraziers: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_iron_brazier',
    'dungeon_spike_trap',
    'obsidian_rune_obelisk',
    'gladiator_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeDiamondBlade, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_magma', 'weathered_basalt', 'gilded_bloodstone'], 'obsidian_magma');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 2.6, 4.2, 3.4);
  const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
  const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, statueHeight, hasWings, hasBraziers, nightMode, scale: scaleVal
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
    obsidian_magma: {
      stone: '#3D424C',
      plinth: '#2E323A',
      horn: '#6C645E',
      iron: '#343A44',
      brass: '#C99642',
      core: '#FF5A1F',
      decalBg: '#23262E'
    },
    weathered_basalt: {
      stone: '#6B737E',
      plinth: '#505762',
      horn: '#8D867B',
      iron: '#3E4550',
      brass: '#B89B5E',
      core: '#00E5FF',
      decalBg: '#373D47'
    },
    gilded_bloodstone: {
      stone: '#523A3E',
      plinth: '#3B282C',
      horn: '#8A7566',
      iron: '#38343C',
      brass: '#E0AE48',
      core: '#FF3B6B',
      decalBg: '#2A1B1E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const hRatio = statueHeight / 3.4;
  const H = statueHeight * S;

  const baseW = 1.92 * S;
  const baseD = 1.66 * S;
  const baseH = 0.24 * S * hRatio;
  const midW = 1.38 * S;
  const midD = 1.18 * S;
  const midH = 0.42 * S * hRatio;
  const capW = 1.48 * S;
  const capD = 1.28 * S;
  const capH = 0.12 * S * hRatio;
  const plinthTopY = baseH + midH + capH;

  const legH = 0.68 * S * hRatio;
  const pelvisH = 0.26 * S * hRatio;
  const torsoH = 0.78 * S * hRatio;
  const torsoW = 0.74 * S;
  const torsoD = 0.46 * S;
  const pelvisY = plinthTopY + legH;
  const torsoY = pelvisY + pelvisH * 0.5 + torsoH * 0.46;
  const shoulderY = torsoY + torsoH * 0.36;
  const neckY = torsoY + torsoH * 0.50;
  const headH = 0.46 * S * hRatio;
  const headY = neckY + 0.14 * S * hRatio + headH * 0.44;
  const legSpreadX = 0.24 * S;
  const shoulderX = torsoW * 0.54;
  const brazierX = baseW * 0.40;
  const brazierZ = baseD * 0.24;

  const L = strictLayout({
    S, hRatio, H,
    baseW, baseD, baseH,
    midW, midD, midH,
    capW, capD, capH, plinthTopY,
    legH, pelvisH, torsoH, torsoW, torsoD,
    pelvisY, torsoY, shoulderY, neckY, headH, headY,
    legSpreadX, shoulderX, brazierX, brazierZ,
    hasWings, hasBraziers
  });

  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_statue_plinth', 'primary_surface', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matHorn = makeMat('mat_statue_horn', 'secondary_trim', {
    color: pal.horn, roughness: 0.62, metalness: 0.06,
    microTexture: true, microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_statue_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_statue_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCore = makeMat('mat_statue_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_plinth) matByName.mat_statue_plinth.color.set(p.plinth);
    if (matByName.mat_statue_horn) matByName.mat_statue_horn.color.set(p.horn);
    if (matByName.mat_statue_iron) matByName.mat_statue_iron.color.set(p.iron);
    if (matByName.mat_statue_brass) matByName.mat_statue_brass.color.set(p.brass);
    if (matByName.mat_statue_core) {
      matByName.mat_statue_core.color.set(cHex);
      setDayEmissive(matByName.mat_statue_core, cHex, 0.22);
      setNightEmissive(matByName.mat_statue_core, cHex, 1.45);
    }
  });

  // ---- 1. Stepped Arena Plinth ----
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, { segments: 2, smoothness: 2.45, taper: 0.96 }));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matPlinth));
  plinthBase.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.midW, L.midH + 0.02 * S, L.midD, 0.028 * S, { segments: 2, smoothness: 2.45, taper: 0.94 }));
  const plinthMid = markNamedPart(makeMesh('plinth_mid', plinthMidGeo, matPlinth));
  plinthMid.position.set(0, L.baseH + L.midH * 0.5 - 0.01 * S, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH + 0.016 * S, L.capD, 0.024 * S, { segments: 2, smoothness: 2.4, taper: 1.04 }));
  const plinthCap = markNamedPart(makeMesh('plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(0, L.baseH + L.midH + L.capH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.midH + 0.04 * S, 0.14 * S, 0.016 * S, { segments: 1, smoothness: 2.6, taper: 0.88 }));
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const b = makeMesh(`plinth_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matIron);
      b.position.set(sx * (L.midW * 0.5 - 0.02 * S), L.baseH + L.midH * 0.5, sz * (L.midD * 0.5 - 0.02 * S));
      animGroup.add(b);

      const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.midW * 0.5 + 0.03 * S), L.baseH + L.midH * 0.78, sz * (L.midD * 0.5 + 0.03 * S));
      animGroup.add(rv);
    }
  }
  buttressGeo.dispose();
  rivetGeo.dispose();

  const frontRecessGeo = makeRecessedPanel(0.56 * S, L.midH * 0.74, 0.065 * S, 0.048 * S, 0.028 * S, 0.010 * S, { upAxis: '+z' });
  const frontRecess = markNamedPart(makeMesh('plinth_front_tablet', frontRecessGeo, matIron));
  frontRecess.position.set(0, L.baseH + L.midH * 0.5, L.midD * 0.5 + 0.018 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const backRecessGeo = makeRecessedPanel(0.54 * S, L.midH * 0.70, 0.060 * S, 0.046 * S, 0.026 * S, 0.010 * S, { upAxis: '-z' });
  const backRecess = markNamedPart(makeMesh('plinth_back_tablet', backRecessGeo, matIron));
  backRecess.position.set(0, L.baseH + L.midH * 0.5, -L.midD * 0.5 - 0.016 * S);
  animGroup.add(backRecess);
  backRecessGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.76, h * 0.52);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.lineTo(w * 0.24, h * 0.52);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARENA', w * 0.5, h - 54, w - 64);
  }, {
    width: 256, height: 256, roughness: 0.38, metalness: 0.20,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('plinth_rune_sigil', frontRecess, matRuneDecal, [0.42 * S, L.midH * 0.56], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    insideRecess: true,
    recessDepth: 0.026 * S,
    parent: animGroup
  });

  const shackleGeo = new THREE.TorusGeometry(0.065 * S, 0.016 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const shackle = makeMesh(`plinth_back_shackle_${sx > 0 ? 'l' : 'r'}`, shackleGeo, matBrass);
    shackle.position.set(sx * 0.36 * S, L.baseH + L.midH * 0.52, -L.midD * 0.5 - 0.028 * S);
    animGroup.add(shackle);
  }
  shackleGeo.dispose();

  // ---- 2. Demon Legs, Armored Feet & Pelvis ----
  const legProfile = [
    [0, 0],
    [0.145 * S, 0],
    [0.155 * S, L.legH * 0.22],
    [0.125 * S, L.legH * 0.52],
    [0.165 * S, L.legH * 0.85],
    [0.145 * S, L.legH + 0.04 * S],
    [0, L.legH + 0.04 * S]
  ];
  const legGeo = bakeConvexEdgeHighlight(makeLatheProfile(legProfile, 12, [1.0, 1.0, 1.12]));
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.34 * S, 0.024 * S, { segments: 2, smoothness: 2.35, taper: 0.88 }));
  const kneePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0.07 * S], [0.08 * S, 0.07 * S], [0.06 * S, -0.06 * S], [0, -0.095 * S], [-0.06 * S, -0.06 * S]],
    0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0], [0.022 * S, 0], [0, 0.095 * S]],
    0.045 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const leg = markNamedPart(makeMesh(`demon_leg_${tag}`, legGeo, matStone));
    leg.position.set(sx * L.legSpreadX, L.plinthTopY - 0.02 * S, -0.04 * S);
    leg.rotation.z = sx * 0.05;
    animGroup.add(leg);

    const foot = makeMesh(`demon_foot_${tag}`, footGeo, matStone);
    foot.position.set(sx * (L.legSpreadX + 0.02 * S), L.plinthTopY + 0.055 * S, 0.04 * S);
    foot.rotation.y = sx * 0.16;
    animGroup.add(foot);

    for (const cIdx of [-1, 0, 1]) {
      const claw = makeMesh(`demon_claw_${tag}_${cIdx + 2}`, clawGeo, matHorn);
      claw.position.set(sx * (L.legSpreadX + 0.02 * S) + cIdx * 0.065 * S, L.plinthTopY + 0.03 * S, 0.19 * S);
      claw.rotation.x = Math.PI * 0.5;
      claw.rotation.z = -sx * 0.16;
      animGroup.add(claw);
    }

    const knee = makeMesh(`demon_knee_${tag}`, kneePlateGeo, matIron);
    knee.position.set(sx * L.legSpreadX, L.plinthTopY + L.legH * 0.54, 0.12 * S);
    animGroup.add(knee);
  }
  legGeo.dispose();
  footGeo.dispose();
  kneePlateGeo.dispose();
  clawGeo.dispose();

  const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, L.pelvisH, 0.42 * S, 0.042 * S, { segments: 2, smoothness: 2.35, taper: 0.92 }));
  const pelvis = markNamedPart(makeMesh('demon_pelvis', pelvisGeo, matStone));
  pelvis.position.set(0, L.pelvisY, -0.03 * S);
  animGroup.add(pelvis);
  pelvisGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.12 * S, 0.48 * S, 0.024 * S, { segments: 2, smoothness: 2.4 }));
  const belt = markNamedPart(makeMesh('demon_war_belt', beltGeo, matIron));
  belt.position.set(0, L.pelvisY + L.pelvisH * 0.34, -0.03 * S);
  animGroup.add(belt);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, 0.075 * S], [0.095 * S, 0.075 * S], [0.075 * S, -0.075 * S], [0, -0.105 * S], [-0.075 * S, -0.075 * S]],
    0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const buckle = makeMesh('demon_belt_buckle', buckleGeo, matBrass);
  buckle.position.set(0, L.pelvisY + L.pelvisH * 0.32, 0.215 * S);
  animGroup.add(buckle);
  buckleGeo.dispose();

  const tassetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.02 * S], [0.14 * S, 0.02 * S], [0.10 * S, -0.34 * S], [0, -0.42 * S], [-0.10 * S, -0.34 * S]],
    0.042 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const frontTasset = makeMesh('demon_tasset_front', tassetGeo, matIron);
  frontTasset.position.set(0, L.pelvisY + 0.02 * S, 0.19 * S);
  frontTasset.rotation.x = -0.12;
  animGroup.add(frontTasset);

  const backTasset = makeMesh('demon_tasset_back', tassetGeo, matIron);
  backTasset.position.set(0, L.pelvisY + 0.02 * S, -0.24 * S);
  backTasset.rotation.x = 0.14;
  animGroup.add(backTasset);
  tassetGeo.dispose();

  // ---- 3. Demon Torso, Chest Rune Core & Back Spines ----
  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.068 * S, { segments: 2, smoothness: 2.35, taper: 1.24 }));
  const torso = markNamedPart(makeMesh('demon_torso', torsoGeo, matStone));
  torso.position.set(0, L.torsoY, -0.03 * S);
  animGroup.add(torso);
  torsoGeo.dispose();

  const pecGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.12 * S, 0.036 * S, { segments: 2, smoothness: 2.3 }));
  for (const sx of [-1, 1]) {
    const pec = makeMesh(`demon_pec_${sx > 0 ? 'l' : 'r'}`, pecGeo, matStone);
    pec.position.set(sx * 0.17 * S, L.torsoY + L.torsoH * 0.14, 0.19 * S);
    pec.rotation.y = -sx * 0.18;
    animGroup.add(pec);
  }
  pecGeo.dispose();

  const coreBezel = makeMesh('demon_core_bezel', new THREE.TorusGeometry(0.115 * S, 0.024 * S, 8, 16), matBrass);
  coreBezel.position.set(0, L.torsoY + L.torsoH * 0.08, 0.235 * S);
  animGroup.add(coreBezel);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.torsoY + L.torsoH * 0.08, 0.245 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('demon_heart_core', coreGeo, matCore, false));
  coreMesh.scale.set(0.85, 1.35, 0.68);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0], [0.036 * S, 0], [0, 0.14 * S]],
    0.052 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const sp = makeMesh(`demon_dorsal_spine_${i + 1}`, spineGeo, matHorn);
    const ty = L.torsoY - L.torsoH * 0.22 + i * (L.torsoH * 0.18);
    sp.position.set(0, ty, -L.torsoD * 0.5 - 0.01 * S - i * 0.012 * S);
    sp.rotation.x = -Math.PI * 0.42;
    animGroup.add(sp);
  }
  spineGeo.dispose();

  // ---- 4. Pauldrons, Muscular Arms, Hands & Grounded Arena Greatsword ----
  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.38 * S, 0.32 * S, 0.048 * S, 2.2 / S, 1.6 / S, { segX: 8, segY: 6, oval: 0.65 }));
  const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.036 * S, 0], [0.018 * S, 0.06 * S], [0, 0.13 * S]], 8));
  const handGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.18 * S, 0.032 * S, { segments: 2, smoothness: 2.3 }));

  const swordZ = 0.42 * S;
  const gripCenterY = L.pelvisY + L.pelvisH * 0.85;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pauldron = markNamedPart(makeMesh(`demon_pauldron_${tag}`, pauldronGeo, matIron));
    pauldron.position.set(sx * (L.shoulderX + 0.06 * S), L.shoulderY + 0.05 * S, -0.02 * S);
    pauldron.rotation.set(0.08, sx * Math.PI * 0.48, -sx * 0.36);
    animGroup.add(pauldron);

    const pSpike = makeMesh(`demon_pauldron_spike_${tag}`, spikeGeo, matBrass);
    pSpike.position.set(sx * (L.shoulderX + 0.14 * S), L.shoulderY + 0.16 * S, -0.02 * S);
    pSpike.rotation.z = -sx * 0.52;
    animGroup.add(pSpike);

    const pShoulder = [sx * L.shoulderX, L.shoulderY, -0.02 * S];
    const pElbow = [sx * (L.shoulderX + 0.18 * S), L.torsoY - 0.08 * S, 0.14 * S];
    const pWrist = [sx * 0.075 * S, gripCenterY + (sx > 0 ? 0.075 * S : -0.075 * S), swordZ - 0.02 * S];

    const armGeo = makeTaperedTube([pShoulder, pElbow, pWrist], [0.135 * S, 0.115 * S, 0.095 * S], 14, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`demon_arm_${tag}`, armGeo, matStone));
    animGroup.add(armMesh);
    armGeo.dispose();

    const bracerGeo = makeTaperedTube([pElbow, pWrist], [0.128 * S, 0.108 * S], 8, 10, { capEnds: true });
    const bracerMesh = makeMesh(`demon_bracer_${tag}`, bracerGeo, matIron);
    animGroup.add(bracerMesh);
    bracerGeo.dispose();

    const hand = makeMesh(`demon_hand_${tag}`, handGeo, matStone);
    hand.position.set(sx * 0.055 * S, gripCenterY + (sx > 0 ? 0.075 * S : -0.075 * S), swordZ);
    hand.rotation.y = -sx * 0.22;
    animGroup.add(hand);
  }
  pauldronGeo.dispose();
  spikeGeo.dispose();
  handGeo.dispose();

  // Asymmetric warrior chain sash across chest & back
  const frontChainGeo = makeTaperedTube([
    [L.shoulderX * 0.72, L.shoulderY + 0.04 * S, 0.14 * S],
    [0.08 * S, L.torsoY + 0.02 * S, 0.24 * S],
    [-L.torsoW * 0.44, L.pelvisY + 0.10 * S, 0.18 * S]
  ], [0.032 * S, 0.032 * S, 0.032 * S], 12, 8, { profile: 'strap', aspect: 1.5, capEnds: true });
  animGroup.add(markNamedPart(makeMesh('demon_chain_sash_front', frontChainGeo, matBrass)));
  frontChainGeo.dispose();

  const backChainGeo = makeTaperedTube([
    [L.shoulderX * 0.72, L.shoulderY + 0.04 * S, -0.18 * S],
    [0.04 * S, L.torsoY - 0.02 * S, -0.26 * S],
    [-L.torsoW * 0.44, L.pelvisY + 0.10 * S, -0.22 * S]
  ], [0.032 * S, 0.032 * S, 0.032 * S], 12, 8, { profile: 'strap', aspect: 1.5, capEnds: true });
  animGroup.add(makeMesh('demon_chain_sash_back', backChainGeo, matBrass));
  backChainGeo.dispose();

  // Grounded Arena Demon Greatsword
  const bladeLen = (gripCenterY - 0.16 * S - L.plinthTopY) + 0.05 * S;
  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.18 * S, 0.22 * S, 0.055 * S, 0.22));
  const swordBlade = markNamedPart(makeMesh('demon_sword_blade', bladeGeo, matIron));
  swordBlade.position.set(0, gripCenterY - 0.16 * S, swordZ);
  swordBlade.rotation.x = Math.PI;
  animGroup.add(swordBlade);
  bladeGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.36 * S, 0.06 * S], [-0.14 * S, 0.02 * S], [0, 0.08 * S], [0.14 * S, 0.02 * S], [0.36 * S, 0.06 * S],
     [0.26 * S, -0.07 * S], [0, -0.09 * S], [-0.26 * S, -0.07 * S]],
    0.095 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const swordGuard = markNamedPart(makeMesh('demon_sword_guard', guardGeo, matBrass));
  swordGuard.position.set(0, gripCenterY - 0.15 * S, swordZ);
  animGroup.add(swordGuard);
  guardGeo.dispose();

  const gripGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.038 * S, 0.34 * S], [0.046 * S, 0.38 * S], [0, 0.38 * S]], 10);
  const swordGrip = makeMesh('demon_sword_grip', gripGeo, matHorn);
  swordGrip.position.set(0, gripCenterY - 0.14 * S, swordZ);
  animGroup.add(swordGrip);
  gripGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.075 * S, 0)));
  const swordPommel = makeMesh('demon_sword_pommel', pommelGeo, matBrass);
  swordPommel.position.set(0, gripCenterY + 0.26 * S, swordZ);
  animGroup.add(swordPommel);
  pommelGeo.dispose();

  // ---- 5. Horned Demon Head, Glowing Eyes & Crown ----
  const neckGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.18 * S, 0.18 * S], [0.16 * S, 0.26 * S], [0, 0.26 * S]
  ], 12);
  const neck = makeMesh('demon_neck', neckGeo, matStone);
  neck.position.set(0, L.neckY - 0.04 * S, -0.02 * S);
  animGroup.add(neck);
  neckGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.21 * S, 0.042 * S, 8, 16);
  const collar = makeMesh('demon_collar', collarGeo, matIron);
  collar.rotation.x = Math.PI * 0.5 + 0.14;
  collar.position.set(0, L.neckY + 0.06 * S, 0.01 * S);
  animGroup.add(collar);
  collarGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.headH * 0.50, {
    wSeg: 12, hSeg: 10, amp: 0.055, freq: 2.6, scaleX: 0.94, scaleY: 1.08, scaleZ: 1.05, seed: 19
  })));
  const head = markNamedPart(makeMesh('demon_head', headGeo, matStone));
  head.position.set(0, L.headY, 0.02 * S);
  animGroup.add(head);
  headGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.095 * S, 0.16 * S, 0.020 * S, { segments: 1, smoothness: 2.5 }));
  const brow = makeMesh('demon_brow_ridge', browGeo, matStone);
  brow.position.set(0, L.headY + L.headH * 0.12, 0.18 * S);
  brow.rotation.x = 0.24;
  animGroup.add(brow);
  browGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, 0.22 * S, 0.024 * S, { segments: 1, smoothness: 2.4, taper: 0.85 }));
  const jaw = makeMesh('demon_jaw', jawGeo, matStone);
  jaw.position.set(0, L.headY - L.headH * 0.28, 0.12 * S);
  animGroup.add(jaw);
  jawGeo.dispose();

  const mouthGlowGeo = makeRoundedBox(0.14 * S, 0.045 * S, 0.06 * S, 0.010 * S, { segments: 1, smoothness: 2.4 });
  const mouthGlow = makeMesh('demon_mouth_ember', mouthGlowGeo, matCore, false);
  mouthGlow.position.set(0, L.headY - L.headH * 0.18, 0.21 * S);
  animGroup.add(mouthGlow);
  mouthGlowGeo.dispose();

  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const tuskGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.024 * S, 0], [0.014 * S, 0.055 * S], [0, 0.11 * S]], 8));
  const hornRingGeo = new THREE.TorusGeometry(0.062 * S, 0.015 * S, 8, 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eye = makeMesh(`demon_eye_${tag}`, eyeGeo, matCore, false);
    eye.scale.set(1.25, 0.68, 0.8);
    eye.position.set(sx * 0.095 * S, L.headY + L.headH * 0.01, 0.22 * S);
    eye.rotation.z = -sx * 0.28;
    animGroup.add(eye);

    const tusk = makeMesh(`demon_tusk_${tag}`, tuskGeo, matHorn);
    tusk.position.set(sx * 0.085 * S, L.headY - L.headH * 0.26, 0.215 * S);
    tusk.rotation.set(0.28, 0, -sx * 0.18);
    animGroup.add(tusk);

    const hornPts = [
      [sx * 0.14 * S, L.headY + L.headH * 0.20, 0.02 * S],
      [sx * 0.34 * S, L.headY + L.headH * 0.34, -0.06 * S],
      [sx * 0.46 * S, L.headY + L.headH * 0.62, -0.04 * S],
      [sx * 0.38 * S, L.headY + L.headH * 0.96, 0.10 * S],
      [sx * 0.28 * S, L.headY + L.headH * 1.18, 0.18 * S]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.075 * S, 0.062 * S, 0.048 * S, 0.028 * S, 0.008 * S], 16, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh(`demon_horn_${tag}`, hornGeo, matHorn)));
    hornGeo.dispose();

    const ring = makeMesh(`demon_horn_ring_${tag}`, hornRingGeo, matBrass);
    ring.position.set(sx * 0.32 * S, L.headY + L.headH * 0.34, -0.06 * S);
    ring.rotation.set(0.2, sx * 0.5, sx * 0.9);
    animGroup.add(ring);
  }
  eyeGeo.dispose();
  tuskGeo.dispose();
  hornRingGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.18 * S, 0], [0.18 * S, 0], [0.15 * S, 0.16 * S], [0.07 * S, 0.09 * S], [0, 0.22 * S], [-0.07 * S, 0.09 * S], [-0.15 * S, 0.16 * S]],
    0.055 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const crown = markNamedPart(makeMesh('demon_arena_crown', crownGeo, matBrass));
  crown.position.set(0, L.headY + L.headH * 0.38, 0.09 * S);
  crown.rotation.x = -0.18;
  animGroup.add(crown);
  crownGeo.dispose();

  // ---- 6. Optional Sculpted Stone Demon Wings ----
  if (L.hasWings) {
    const wingPanelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.05 * S], [0.76 * S, 0.62 * S], [0.98 * S, 0.22 * S], [0.72 * S, -0.02 * S], [0.58 * S, -0.34 * S], [0.34 * S, -0.18 * S], [0.14 * S, -0.44 * S], [0, -0.22 * S]],
      0.068 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1 }
    ));
    const wingSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.16 * S, 0.028 * S, { segments: 1, smoothness: 2.4 }));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const wSocket = makeMesh(`demon_wing_mount_${tag}`, wingSocketGeo, matIron);
      wSocket.position.set(sx * 0.20 * S, L.shoulderY - 0.06 * S, -L.torsoD * 0.5 - 0.03 * S);
      animGroup.add(wSocket);

      const panel = markNamedPart(makeMesh(`demon_wing_panel_${tag}`, wingPanelGeo, matStone));
      panel.position.set(sx * 0.22 * S, L.shoulderY - 0.06 * S, -L.torsoD * 0.5 - 0.05 * S);
      if (sx < 0) {
        panel.rotation.set(0.10, Math.PI + 0.44, -0.14);
      } else {
        panel.rotation.set(0.10, -0.44, 0.14);
      }
      animGroup.add(panel);

      const sparGeo = makeTaperedTube([
        [sx * 0.18 * S, L.shoulderY - 0.02 * S, -L.torsoD * 0.5 - 0.02 * S],
        [sx * 0.58 * S, L.shoulderY + 0.34 * S, -L.torsoD * 0.5 - 0.28 * S],
        [sx * 0.92 * S, L.shoulderY + 0.52 * S, -L.torsoD * 0.5 - 0.44 * S]
      ], [0.068 * S, 0.052 * S, 0.022 * S], 12, 8, { capEnds: true });
      animGroup.add(makeMesh(`demon_wing_spar_${tag}`, sparGeo, matHorn));
      sparGeo.dispose();
    }
    wingPanelGeo.dispose();
    wingSocketGeo.dispose();
  }

  // ---- 7. Optional Flanking Arena Fire Braziers ----
  if (L.hasBraziers) {
    const bowlProfile = [
      [0, 0],
      [0.14 * S, 0],
      [0.10 * S, 0.10 * S],
      [0.075 * S, 0.26 * S],
      [0.21 * S, 0.42 * S],
      [0.23 * S, 0.48 * S],
      [0.17 * S, 0.48 * S],
      [0.14 * S, 0.36 * S],
      [0, 0.36 * S]
    ];
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 12));
    const emberGeo = makeFaceted(makeSmoothBlob(0.145 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 31
    }));
    const flameGeo = makeFaceted(makeLatheProfile([
      [0, 0], [0.09 * S, 0.04 * S], [0.065 * S, 0.16 * S], [0.028 * S, 0.28 * S], [0, 0.36 * S]
    ], 8));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.brazierX;
      const bz = L.brazierZ;
      const by = L.baseH - 0.015 * S;

      const bowl = markNamedPart(makeMesh(`arena_brazier_${tag}`, brazierGeo, matIron));
      bowl.position.set(bx, by, bz);
      animGroup.add(bowl);

      const ember = makeMesh(`arena_brazier_embers_${tag}`, emberGeo, matCore, false);
      ember.position.set(bx, by + 0.44 * S, bz);
      animGroup.add(ember);

      const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matCore, false);
      flame.position.set(bx, by + 0.46 * S, bz);
      flame.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(flame);

      makeStrutBetween(
        `arena_brazier_chain_${tag}`,
        [bx - sx * 0.16 * S, by + 0.42 * S, bz - 0.04 * S],
        [sx * (L.midW * 0.5 - 0.02 * S), L.baseH + L.midH * 0.72, bz - 0.06 * S],
        0.018 * S, matBrass, { embed: 0.02 * S, parent: animGroup }
      );
    }
    brazierGeo.dispose();
    emberGeo.dispose();
    flameGeo.dispose();
  }

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headY + L.headH * 0.62, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.brazierX, L.baseH, L.brazierZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.brazierX, L.baseH, L.brazierZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthBase, plinthMid, plinthCap], {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([torso, head, swordBlade], {
    name: 'col_statue_body',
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