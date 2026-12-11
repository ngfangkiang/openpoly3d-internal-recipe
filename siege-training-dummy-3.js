// Asset: siege_training_dummy | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Grounded bottom-only
// Spring-loaded medieval quintain training dummy with rotating shield/flail crossbar & optional siege armor

export const meta = {
  id: 'siege_training_dummy',
  name: 'Siege Training Dummy',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_target', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['siege', 'medieval', 'training', 'dummy', 'quintain', 'dungeon', 'combat', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front base training mat anchor for dropped weapons or melee practice props',
    top_stack: 'Crown of dummy head or kettle helm for mounting hats, helmets, or status VFX',
    slot_1: 'Front chest bullseye strike point for arrow impacts or hit VFX',
    slot_2: 'Left crossbar shield mount for swappable shields or impact sparks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_oak',
      options: ['siege_oak', 'iron_bastion', 'royal_tourney']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasSiegeArmor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    recoilAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Siege Courtyard Dummy',
      values: { colorway: 'siege_oak', accentColor: '', armSpan: 1.28, hasSiegeArmor: true, recoilAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Recruit Pell',
      values: { colorway: 'siege_oak', accentColor: '', armSpan: 0.95, hasSiegeArmor: false, recoilAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Bastion Quintain',
      values: { colorway: 'iron_bastion', accentColor: '', armSpan: 1.60, hasSiegeArmor: true, recoilAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Dummy',
      values: { colorway: 'iron_bastion', accentColor: '#FF9E2C', armSpan: 1.35, hasSiegeArmor: true, recoilAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Royal Tourney Quintain',
      values: { colorway: 'royal_tourney', accentColor: '#00E5FF', armSpan: 1.45, hasSiegeArmor: false, recoilAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'medieval_weapon_rack',
    'archery_straw_target',
    'iron_battering_ram',
    'wooden_siege_mantlet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeCurvedPatch, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_oak', 'iron_bastion', 'royal_tourney'], 'siege_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armSpan = clamp(options.armSpan, 0.95, 1.65, 1.28);
  const hasSiegeArmor = options.hasSiegeArmor !== undefined ? Boolean(options.hasSiegeArmor) : true;
  const recoilAmount = clamp(options.recoilAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armSpan, hasSiegeArmor, recoilAmount, nightMode, scale: scaleVal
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
    siege_oak: {
      wood: '#8C5B34', burlap: '#C8A978', straw: '#DFBD6D', leather: '#5A3620',
      iron: '#3E4550', brass: '#D4A24C', stone: '#767E8A', shield: '#B83644', glow: '#FF9E2C'
    },
    iron_bastion: {
      wood: '#5E4634', burlap: '#B39874', straw: '#CFAF66', leather: '#422B1E',
      iron: '#323842', brass: '#BFA054', stone: '#626A76', shield: '#3A4656', glow: '#FF6B2C'
    },
    royal_tourney: {
      wood: '#9A683B', burlap: '#D8C298', straw: '#E8C974', leather: '#663B24',
      iron: '#4C5563', brass: '#E3B448', stone: '#848C98', shield: '#2F6FD6', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.032 * S;
  const beamH = 0.108 * S;
  const beamW = 0.128 * S;
  const baseSpan = 0.96 * S;
  const hubW = 0.27 * S;
  const hubH = beamH + 0.048 * S;
  const socketCollarH = 0.17 * S;
  const leverHingeY = footH + hubH + socketCollarH + 0.025 * S;
  const mastH = 1.32 * S;
  const torsoBotY = 0.30 * S;
  const torsoTopY = 0.98 * S;
  const rTorsoChest = 0.248 * S;
  const rTorsoWaist = 0.188 * S;
  const crossbarY = 0.89 * S;
  const crossbarSpan = armSpan * S;
  const headBotY = 0.99 * S;
  const headTopY = 1.31 * S;
  const rHead = 0.142 * S;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH, beamH, beamW, baseSpan, hubW, hubH, socketCollarH,
    leverHingeY, mastH, torsoBotY, torsoTopY, rTorsoChest, rTorsoWaist,
    crossbarY, crossbarSpan, headBotY, headTopY, rHead, sm, hasSiegeArmor
  });

  const matWood = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBurlap = makeMat('mat_dummy_burlap', 'cloth_accent', {
    color: pal.burlap, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matStraw = makeMat('mat_dummy_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_dummy_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matShieldPaint = makeMat('mat_dummy_shield_paint', 'primary_surface', {
    color: pal.shield, roughness: 0.56, metalness: 0.06, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_dummy_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matGlass = makeMat('mat_dummy_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_dummy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_burlap) matByName.mat_dummy_burlap.color.set(p.burlap);
    if (matByName.mat_dummy_straw) matByName.mat_dummy_straw.color.set(p.straw);
    if (matByName.mat_dummy_leather) matByName.mat_dummy_leather.color.set(p.leather);
    if (matByName.mat_dummy_shield_paint) matByName.mat_dummy_shield_paint.color.set(p.shield);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_stone) matByName.mat_dummy_stone.color.set(p.stone);
    if (matByName.mat_dummy_glow) {
      matByName.mat_dummy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_dummy_glow, gHex, 1.45);
    }
  });

  // ---- 1. Grounded Heavy Timber Cross-Base ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, L.footH, 0.155 * S, 0.010 * S, 1, 2.8));
  const footCoords = [
    ['f', 0, L.baseSpan * 0.42],
    ['b', 0, -L.baseSpan * 0.42],
    ['l', L.baseSpan * 0.42, 0],
    ['r', -L.baseSpan * 0.42, 0]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const foot = makeMesh(`base_foot_${tag}`, footGeo, matIron);
    foot.position.set(fx, L.footH * 0.5, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const centerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW + 0.04 * S, L.footH, L.hubW + 0.04 * S, 0.010 * S, 1, 2.6));
  const centerPad = makeMesh('base_center_pad', centerPadGeo, matIron);
  centerPad.position.set(0, L.footH * 0.5, 0);
  animGroup.add(centerPad);
  centerPadGeo.dispose();

  const beamZGeo = makeRoundedBox(L.beamW, L.beamH, L.baseSpan, 0.014 * S, 2, L.sm, 0.96);
  const beamZ = markNamedPart(makeMesh('base_beam_z', beamZGeo, matWood));
  beamZ.position.set(0, L.footH + L.beamH * 0.5, 0);
  animGroup.add(beamZ);
  beamZGeo.dispose();

  const sideArmLen = (L.baseSpan - L.hubW) * 0.5 + 0.04 * S;
  const sideArmCenter = L.hubW * 0.5 + (L.baseSpan - L.hubW) * 0.25 - 0.02 * S;
  const beamXGeo = makeRoundedBox(sideArmLen, L.beamH - 0.012 * S, L.beamW - 0.012 * S, 0.014 * S, 2, L.sm);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const arm = makeMesh(`base_beam_x_${tag}`, beamXGeo, matWood);
    arm.position.set(sx * sideArmCenter, L.footH + L.beamH * 0.5, 0);
    animGroup.add(arm);
  }
  beamXGeo.dispose();

  const endCapZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.016 * S, L.beamH + 0.012 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  const endCapXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.beamH + 0.004 * S, L.beamW + 0.006 * S, 0.010 * S, 1, 2.8));
  for (const [tag, sgn] of [['f', 1], ['b', -1]]) {
    const cap = makeMesh(`base_cap_${tag}`, endCapZGeo, matIron);
    cap.position.set(0, L.footH + L.beamH * 0.5, sgn * (L.baseSpan * 0.5 - 0.018 * S));
    animGroup.add(cap);
  }
  for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`base_cap_${tag}`, endCapXGeo, matIron);
    cap.position.set(sgn * (L.baseSpan * 0.5 - 0.018 * S), L.footH + L.beamH * 0.5, 0);
    animGroup.add(cap);
  }
  endCapZGeo.dispose();
  endCapXGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubW, L.hubH, L.hubW, 0.018 * S, 2, 2.6, 0.92));
  const hubMesh = markNamedPart(makeMesh('base_iron_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.footH + L.hubH * 0.5, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.105 * S, 0.025 * S],
    [0.088 * S, 0.045 * S],
    [0.082 * S, L.socketCollarH - 0.02 * S],
    [0.096 * S, L.socketCollarH],
    [0, L.socketCollarH]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('base_socket_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.footH + L.hubH - 0.01 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const strutAnchors = [
    ['f', [0, L.footH + L.beamH * 0.72, L.baseSpan * 0.36], [0, L.footH + L.hubH + L.socketCollarH * 0.72, 0.068 * S]],
    ['b', [0, L.footH + L.beamH * 0.72, -L.baseSpan * 0.36], [0, L.footH + L.hubH + L.socketCollarH * 0.72, -0.068 * S]],
    ['l', [L.baseSpan * 0.36, L.footH + L.beamH * 0.72, 0], [0.068 * S, L.footH + L.hubH + L.socketCollarH * 0.72, 0]],
    ['r', [-L.baseSpan * 0.36, L.footH + L.beamH * 0.72, 0], [-0.068 * S, L.footH + L.hubH + L.socketCollarH * 0.72, 0]]
  ];
  for (const [tag, pA, pB] of strutAnchors) {
    makeStrutBetween(`base_brace_${tag}`, pA, pB, [0.032 * S, 0.026 * S], matWood, {
      embed: 0.022 * S, radialSeg: 8, parent: animGroup
    });
  }

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const riv = makeMesh(`hub_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.hubW * 0.36), L.footH + L.hubH + 0.004 * S, sz * (L.hubW * 0.36));
      animGroup.add(riv);
    }
  }

  // ---- 2. Spring-Loaded Recoil Pivot (`lever_pivot`) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverHingeY, 0], {
    role: 'recoil_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 12] },
    defaultOpenRatio: recoilAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_recoil_offset', {
    rot: [-recoilAmount * 0.52, 0, 0]
  });

  const hingePinGeo = makeLatheProfile([
    [0, -0.095 * S], [0.036 * S, -0.095 * S], [0.036 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const hingePin = makeMesh('recoil_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  leverOffset.add(hingePin);
  hingePinGeo.dispose();

  const springCoilGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
  for (const [idx, sy] of [[1, -0.022 * S], [2, 0.014 * S], [3, 0.050 * S]]) {
    const coil = makeMesh(`recoil_spring_${idx}`, springCoilGeo, matIron);
    coil.rotation.x = Math.PI * 0.5;
    coil.position.set(0, sy, 0);
    leverOffset.add(coil);
  }
  springCoilGeo.dispose();

  // Central wooden mast
  const mastGeo = makeLatheProfile([
    [0, -0.03 * S],
    [0.064 * S, -0.03 * S],
    [0.062 * S, 0.14 * S],
    [0.056 * S, 0.32 * S],
    [0.054 * S, 0.98 * S],
    [0.046 * S, L.mastH],
    [0, L.mastH]
  ], 12);
  const mastMesh = markNamedPart(makeMesh('dummy_mast', mastGeo, matWood));
  leverOffset.add(mastMesh);
  mastGeo.dispose();

  // ---- 3. Padded Burlap & Straw Torso ----
  const torsoGeo = makeLatheProfile([
    [0, L.torsoBotY],
    [0.14 * S, L.torsoBotY],
    [0.205 * S, L.torsoBotY + 0.06 * S],
    [L.rTorsoWaist, L.torsoBotY + 0.17 * S],
    [0.228 * S, L.torsoBotY + 0.34 * S],
    [L.rTorsoChest, L.torsoBotY + 0.48 * S],
    [0.232 * S, L.torsoTopY - 0.08 * S],
    [0.155 * S, L.torsoTopY - 0.02 * S],
    [0, L.torsoTopY]
  ], 18);
  const torsoMesh = markNamedPart(makeMesh('dummy_torso', torsoGeo, matBurlap));
  leverOffset.add(torsoMesh);
  torsoGeo.dispose();

  // Waist & upper-chest leather cinch belts + brass buckle
  const waistBeltGeo = new THREE.TorusGeometry(L.rTorsoWaist + 0.008 * S, 0.022 * S, 8, 20);
  const waistBelt = makeMesh('dummy_waist_belt', waistBeltGeo, matLeather);
  waistBelt.rotation.x = Math.PI * 0.5;
  waistBelt.position.set(0, L.torsoBotY + 0.17 * S, 0);
  leverOffset.add(waistBelt);
  waistBeltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const waistBuckle = makeMesh('dummy_waist_buckle', buckleGeo, matBrass);
  waistBuckle.position.set(0, L.torsoBotY + 0.17 * S, L.rTorsoWaist + 0.024 * S);
  leverOffset.add(waistBuckle);
  buckleGeo.dispose();

  // Asymmetric leather baldric strap wrapping torso front-to-back
  const baldricPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = -0.35 + t * Math.PI * 2;
    const y = L.torsoBotY + 0.22 * S + Math.sin(t * Math.PI) * 0.52 * S;
    const u = Math.max(0, Math.min(1, (y - L.torsoBotY) / (L.torsoTopY - L.torsoBotY)));
    const rLocal = (L.rTorsoWaist + (L.rTorsoChest - L.rTorsoWaist) * Math.sin(u * Math.PI * 0.85)) + 0.016 * S;
    baldricPts.push([Math.sin(ang) * rLocal, y, Math.cos(ang) * rLocal]);
  }
  const baldricGeo = makeTaperedTube(baldricPts, 0.024 * S, 18, 6, { profile: 'strap', aspect: 0.42, closed: true });
  const baldricMesh = makeMesh('dummy_baldric_strap', baldricGeo, matLeather);
  leverOffset.add(baldricMesh);
  baldricGeo.dispose();

  // Back-3/4 interest: iron spine brace plate & spare coiled rope on rear torso
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const backPlate = makeMesh('dummy_back_plate', backPlateGeo, matIron);
  backPlate.position.set(0, L.torsoBotY + 0.42 * S, -(L.rTorsoChest - 0.004 * S));
  leverOffset.add(backPlate);
  backPlateGeo.dispose();

  const ropeCoilGeo = new THREE.TorusGeometry(0.068 * S, 0.016 * S, 8, 16);
  const ropeCoil = makeMesh('dummy_back_rope_coil', ropeCoilGeo, matStraw);
  ropeCoil.position.set(-0.075 * S, L.torsoBotY + 0.26 * S, -(L.rTorsoWaist + 0.028 * S));
  ropeCoil.rotation.y = -0.25;
  leverOffset.add(ropeCoil);
  ropeCoilGeo.dispose();

  // Front chest bullseye target decal (circular, clipped, with glowing night rune center)
  const matTargetDecal = makeCanvasDecal('mat_dummy_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.46;
    const rings = [
      [1.0, '#F4EAD2'],
      [0.78, '#C93B4B'],
      [0.54, '#F4EAD2'],
      [0.32, '#C93B4B'],
      [0.14, '#E8B84B']
    ];
    for (const [frac, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#3B2818';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax * 0.82, cy);
    ctx2d.lineTo(cx + rMax * 0.82, cy);
    ctx2d.moveTo(cx, cy - rMax * 0.82);
    ctx2d.lineTo(cx, cy + rMax * 0.82);
    ctx2d.strokeStyle = 'rgba(59, 40, 24, 0.42)';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.04,
    dayEmissive: '#000000', dayEmissiveIntensity: 0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.25, nightUseAccent: true
  });
  mountSurfaceDecal('dummy_chest_target', torsoMesh, matTargetDecal, [0.33 * S, 0.33 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.07 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: leverOffset
  });

  // Protruding straw tufts at torso hem
  const tuftPts = [[0, 0, 0], [0.025 * S, -0.055 * S, 0.015 * S], [0.045 * S, -0.105 * S, 0.022 * S]];
  const tuftGeo = makeTaperedTube(tuftPts, [0.018 * S, 0.012 * S, 0.003 * S], 6, 5);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.3;
    const tuft = makeMesh(`torso_straw_tuft_${i + 1}`, tuftGeo, matStraw);
    tuft.position.set(Math.sin(ang) * 0.16 * S, L.torsoBotY + 0.025 * S, Math.cos(ang) * 0.16 * S);
    tuft.rotation.y = ang;
    leverOffset.add(tuft);
  }
  tuftGeo.dispose();

  // ---- 4. Rotating Quintain Crossbar (`crossbar_pivot`) ----
  const crossbarPivot = markNamedPart(mountPivotAtLocal('crossbar_pivot', leverOffset, [0, L.crossbarY, 0], {
    role: 'quintain_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const crossbarOffset = makeOffsetGroup(crossbarPivot, 'crossbar_spin_offset', {
    rot: [0, recoilAmount * 0.72, 0]
  });

  const swivelCollarGeo = makeLatheProfile([
    [0, -0.055 * S], [0.195 * S, -0.055 * S], [0.205 * S, -0.02 * S],
    [0.205 * S, 0.02 * S], [0.195 * S, 0.055 * S], [0, 0.055 * S]
  ], 16);
  const swivelCollar = makeMesh('crossbar_swivel_collar', swivelCollarGeo, matIron);
  crossbarOffset.add(swivelCollar);
  swivelCollarGeo.dispose();

  const barGeo = makeRoundedBox(L.crossbarSpan, 0.088 * S, 0.088 * S, 0.014 * S, 2, L.sm);
  const barMesh = markNamedPart(makeMesh('quintain_crossbar', barGeo, matWood));
  crossbarOffset.add(barMesh);
  barGeo.dispose();

  const barCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.102 * S, 0.102 * S, 0.010 * S, 1, 2.8));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`crossbar_cap_${tag}`, barCapGeo, matIron);
    cap.position.set(sx * (L.crossbarSpan * 0.5 - 0.022 * S), 0, 0);
    crossbarOffset.add(cap);
  }
  barCapGeo.dispose();

  // Left arm (+X): Reinforced wooden siege shield
  const shieldX = L.crossbarSpan * 0.44;
  const shieldGroup = makeGroup('quintain_shield_group');
  shieldGroup.position.set(shieldX, -0.04 * S, 0.072 * S);
  crossbarOffset.add(shieldGroup);

  const shieldPts = [
    [-0.175 * S, 0.21 * S],
    [0.175 * S, 0.21 * S],
    [0.195 * S, 0.03 * S],
    [0.135 * S, -0.14 * S],
    [0, -0.24 * S],
    [-0.135 * S, -0.14 * S],
    [-0.195 * S, 0.03 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.038 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const shieldMesh = markNamedPart(makeMesh('quintain_shield', shieldGeo, matShieldPaint));
  shieldGroup.add(shieldMesh);
  shieldGeo.dispose();

  const shieldRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    shieldPts.map(([px, py]) => [px * 1.06, py * 1.05]),
    0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 1 }
  ));
  const shieldRim = makeMesh('quintain_shield_rim', shieldRimGeo, matIron);
  shieldRim.position.set(0, 0, -0.012 * S);
  shieldGroup.add(shieldRim);
  shieldRimGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.056 * S, 0.018 * S], [0.028 * S, 0.042 * S], [0, 0.048 * S]
  ], 12);
  const shieldBoss = makeMesh('quintain_shield_boss', bossGeo, matBrass);
  shieldBoss.rotation.x = Math.PI * 0.5;
  shieldBoss.position.set(0, 0.02 * S, 0.018 * S);
  shieldGroup.add(shieldBoss);
  bossGeo.dispose();

  makeStrutBetween('shield_mount_top', [shieldX, 0.02 * S, 0], [shieldX, 0.04 * S, 0.065 * S], 0.022 * S, matIron, {
    embed: 0.018 * S, parent: crossbarOffset
  });
  makeStrutBetween('shield_mount_bot', [shieldX, -0.025 * S, 0], [shieldX, -0.10 * S, 0.065 * S], 0.020 * S, matIron, {
    embed: 0.018 * S, parent: crossbarOffset
  });

  const matShieldDecal = makeCanvasDecal('mat_dummy_shield_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.16);
    ctx2d.lineTo(w * 0.84, h * 0.84);
    ctx2d.moveTo(w * 0.84, h * 0.16);
    ctx2d.lineTo(w * 0.16, h * 0.84);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIEGE', w * 0.5, h * 0.24, w * 0.72);
  }, { width: 256, height: 256, roughness: 0.54, metalness: 0.12 });
  mountSurfaceDecal('quintain_shield_emblem', shieldMesh, matShieldDecal, [0.27 * S, 0.30 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: shieldGroup
  });

  // Right arm (-X): Hanging counterweight flail-sack
  const flailX = -L.crossbarSpan * 0.45;
  const flailRing = makeMesh('flail_mount_ring', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 12), matIron);
  flailRing.position.set(flailX, -0.056 * S, 0);
  crossbarOffset.add(flailRing);

  makeStrutBetween('flail_chain_stem', [flailX, -0.065 * S, 0], [flailX, -0.25 * S, 0], 0.015 * S, matIron, {
    embed: 0.016 * S, radialSeg: 8, parent: crossbarOffset
  });

  const sackGeo = makeSmoothBlob(0.115 * S, {
    wSeg: 12, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.92, seed: 19
  });
  const sackMesh = markNamedPart(makeMesh('quintain_counterweight_sack', sackGeo, matLeather));
  sackMesh.position.set(flailX, -0.345 * S, 0);
  crossbarOffset.add(sackMesh);
  sackGeo.dispose();

  const sackTie = makeMesh('flail_sack_tie', new THREE.TorusGeometry(0.052 * S, 0.014 * S, 8, 14), matStraw);
  sackTie.rotation.x = Math.PI * 0.5;
  sackTie.position.set(flailX, -0.245 * S, 0);
  crossbarOffset.add(sackTie);

  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const stud = makeMesh(`flail_stud_${i + 1}`, studGeo, matIron);
    stud.position.set(flailX + Math.sin(ang) * 0.10 * S, -0.355 * S, Math.cos(ang) * 0.10 * S);
    crossbarOffset.add(stud);
  }
  studGeo.dispose();

  // ---- 5. Burlap Sack Head & Stitched Face ----
  const headGeo = makeLatheProfile([
    [0, L.headBotY],
    [0.078 * S, L.headBotY],
    [0.125 * S, L.headBotY + 0.07 * S],
    [L.rHead, L.headBotY + 0.15 * S],
    [0.132 * S, L.headBotY + 0.24 * S],
    [0.072 * S, L.headTopY - 0.025 * S],
    [0.032 * S, L.headTopY],
    [0, L.headTopY + 0.015 * S]
  ], 16);
  const headMesh = markNamedPart(makeMesh('dummy_head', headGeo, matBurlap));
  leverOffset.add(headMesh);
  headGeo.dispose();

  const neckRope = makeMesh('dummy_neck_rope', new THREE.TorusGeometry(0.088 * S, 0.018 * S, 8, 16), matStraw);
  neckRope.rotation.x = Math.PI * 0.5;
  neckRope.position.set(0, L.headBotY + 0.018 * S, 0);
  leverOffset.add(neckRope);

  const matFaceDecal = makeCanvasDecal('mat_dummy_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A2316';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    for (const ex of [w * 0.32, w * 0.68]) {
      const ey = h * 0.42;
      ctx2d.beginPath();
      ctx2d.moveTo(ex - 20, ey - 20);
      ctx2d.lineTo(ex + 20, ey + 20);
      ctx2d.moveTo(ex + 20, ey - 20);
      ctx2d.lineTo(ex - 20, ey + 20);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.80, w * 0.72, h * 0.72);
    ctx2d.stroke();
    ctx2d.lineWidth = 8;
    for (const sx of [0.36, 0.45, 0.55, 0.64]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * sx, h * 0.68);
      ctx2d.lineTo(w * sx, h * 0.80);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('dummy_face_stitch', headMesh, matFaceDecal, [0.20 * S, 0.20 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.01 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: leverOffset
  });

  // ---- 6. Hanging Training Yard Lantern (Night Emissive Focal Accent) ----
  const hookPts = [
    [0, L.headBotY + 0.08 * S, -0.04 * S],
    [-0.09 * S, L.headBotY + 0.14 * S, -0.14 * S],
    [-0.20 * S, L.headBotY + 0.19 * S, -0.18 * S],
    [-0.24 * S, L.headBotY + 0.14 * S, -0.18 * S]
  ];
  const lanternHookGeo = makeTaperedTube(hookPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 12, 8);
  const lanternHook = makeMesh('lantern_bracket_hook', lanternHookGeo, matIron);
  leverOffset.add(lanternHook);
  lanternHookGeo.dispose();

  const lx = -0.24 * S;
  const ly = L.headBotY + 0.03 * S;
  const lz = -0.18 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.054 * S, 0.038 * S], [0.022 * S, 0.068 * S], [0, 0.075 * S]
  ], 10);
  const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lx, ly + 0.055 * S, lz);
  leverOffset.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.064 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lx, ly - 0.075 * S, lz);
  leverOffset.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, -0.052 * S], [0.048 * S, -0.052 * S], [0.054 * S, 0], [0.048 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lx, ly, lz);
  leverOffset.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameCore = makeMesh(
    'lantern_flame_core',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))),
    matGlow,
    false
  );
  flameCore.position.set(lx, ly, lz);
  leverOffset.add(flameCore);

  // ---- 7. Optional Siege Armor & Stone Ballast Kit (`hasSiegeArmor`) ----
  if (hasSiegeArmor) {
    // Tilted iron kettle helmet on head crown
    const helmGeo = makeLatheProfile([
      [0, 0.095 * S],
      [0.082 * S, 0.092 * S],
      [0.145 * S, 0.055 * S],
      [0.162 * S, 0.008 * S],
      [0.215 * S, -0.018 * S],
      [0.208 * S, -0.028 * S],
      [0.148 * S, 0.0],
      [0, 0.065 * S]
    ], 18);
    const helmMesh = markNamedPart(makeMesh('siege_kettle_helm', helmGeo, matIron));
    helmMesh.position.set(0.008 * S, L.headBotY + 0.215 * S, 0);
    helmMesh.rotation.set(-0.06, 0, -0.11);
    leverOffset.add(helmMesh);
    helmGeo.dispose();

    const helmBandGeo = new THREE.TorusGeometry(0.158 * S, 0.012 * S, 8, 18);
    const helmBand = makeMesh('siege_helm_band', helmBandGeo, matBrass);
    helmBand.rotation.set(Math.PI * 0.5 - 0.06, -0.11, 0);
    helmBand.position.set(0.006 * S, L.headBotY + 0.225 * S, 0);
    leverOffset.add(helmBand);
    helmBandGeo.dispose();

    // Heavy left iron shoulder pauldron (+X)
    const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.20 * S, 0.026 * S, 2.2, 1.4, {
      segX: 10, segY: 8, oval: 0.72
    }));
    const pauldronMesh = markNamedPart(makeMesh('siege_pauldron_l', pauldronGeo, matIron));
    pauldronMesh.position.set(0.245 * S, L.torsoTopY - 0.045 * S, 0);
    pauldronMesh.rotation.set(0, Math.PI * 0.5, -0.35);
    leverOffset.add(pauldronMesh);
    pauldronGeo.dispose();

    // Twin forged iron torso reinforcement ribs (below chest bullseye)
    const ribGeo = new THREE.TorusGeometry(L.rTorsoWaist + 0.022 * S, 0.013 * S, 8, 20);
    for (const [idx, ry] of [[1, L.torsoBotY + 0.095 * S], [2, L.torsoBotY + 0.255 * S]]) {
      const rib = makeMesh(`siege_torso_rib_${idx}`, ribGeo, matIron);
      rib.rotation.x = Math.PI * 0.5;
      rib.position.set(0, ry, 0);
      leverOffset.add(rib);
    }
    ribGeo.dispose();

    // Heavy stone ballast blocks strapped to front & rear base beams
    const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.115 * S, 0.18 * S, 0.016 * S, 1, 2.5, 0.90));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.174 * S, 0.128 * S, 0.032 * S, 0.006 * S, 1, 2.8));
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
      const bz = sz * (L.baseSpan * 0.34);
      const block = makeMesh(`base_stone_ballast_${tag}`, ballastGeo, matStone);
      block.position.set(0, L.footH + L.beamH + 0.052 * S, bz);
      animGroup.add(block);

      const strap = makeMesh(`base_ballast_strap_${tag}`, strapGeo, matIron);
      strap.position.set(0, L.footH + L.beamH + 0.052 * S, bz);
      animGroup.add(strap);
    }
    ballastGeo.dispose();
    strapGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 8. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.footH + L.beamH, L.baseSpan * 0.38], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, hasSiegeArmor ? L.headTopY + 0.02 * S : L.headTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0, L.torsoBotY + 0.44 * S, L.rTorsoChest + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'projectile']
  });
  addSocket('slot_2', crossbarOffset, [shieldX, -0.02 * S, 0.11 * S], [0, 0, 0], {
    accepts: ['shield', 'vfx_impact']
  });

  addAutoCollider([beamZ, hubMesh], {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([torsoMesh, headMesh], {
    name: 'col_dummy_body',
    type: 'capsule',
    parentNode: leverOffset,
    layer: 'prop'
  });
  addAutoCollider([barMesh, shieldMesh], {
    name: 'col_dummy_crossbar',
    type: 'box',
    parentNode: crossbarOffset,
    layer: 'mechanism'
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