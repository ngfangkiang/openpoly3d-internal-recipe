// Asset: iron_anvil_drop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy arcade anvil-drop trap with timber-iron portal gantry, sliding anvil hoist, pulley sheave & release lever.

export const meta = {
  id: 'iron_anvil_drop',
  name: 'Iron Anvil Drop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_hazard', 'customizable_colorway'],
  sceneTags: ['arcade', 'minigame', 'trap', 'anvil', 'hazard', 'obstacle', 'iron'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the floor impact target pad for bait items or hazard VFX',
    top_stack: 'Polished top face of the suspended iron anvil for stacking small props or bonus pickups',
    slot_1: 'Top crossbeam mount for additional signage or arena flags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_arcade',
      options: ['classic_arcade', 'forge_iron', 'caution_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.05
    },
    hasWarningRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dropProgress: {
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
      label: 'Classic Arcade Anvil Drop',
      values: { colorway: 'classic_arcade', accentColor: '', frameHeight: 1.85, hasWarningRig: true, dropProgress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Forge Drop',
      values: { colorway: 'forge_iron', accentColor: '', frameHeight: 1.45, hasWarningRig: false, dropProgress: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Towering Caution Drop',
      values: { colorway: 'caution_hazard', accentColor: '', frameHeight: 2.35, hasWarningRig: true, dropProgress: 0.3, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Arena Triggered',
      values: { colorway: 'caution_hazard', accentColor: '#FF9E2C', frameHeight: 1.95, hasWarningRig: true, dropProgress: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Sprung Trap',
      values: { colorway: 'forge_iron', accentColor: '#00E5FF', frameHeight: 1.65, hasWarningRig: false, dropProgress: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spring_boxing_glove_wall',
    'spinning_bumper_post',
    'wooden_floor_pressure_plate',
    'cartoon_dynamite_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_arcade', 'forge_iron', 'caution_hazard'], 'classic_arcade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 1.45, 2.35, 1.85);
  const hasWarningRig = options.hasWarningRig !== undefined ? Boolean(options.hasWarningRig) : true;
  const dropProgress = clamp(options.dropProgress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasWarningRig, dropProgress, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_arcade: { timber: '#8D5B34', iron: '#353C46', steel: '#B4C0CE', brass: '#D4A24C', accent: '#D63B48', rope: '#C8A878', glow: '#FF9E2C' },
    forge_iron:     { timber: '#5B4333', iron: '#2C313A', steel: '#9AA6B4', brass: '#B98A42', accent: '#E06B2E', rope: '#A68B64', glow: '#00E5FF' },
    caution_hazard: { timber: '#4B525E', iron: '#2A2E36', steel: '#C2CDD8', brass: '#E8B838', accent: '#F2B705', rope: '#D1B382', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_arcade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const baseW = 1.36 * S;
  const baseD = 0.88 * S;
  const baseH = 0.14 * S;
  const padH = 0.024 * S;
  const padTopY = baseH + padH - 0.004 * S;
  const rPad = 0.34 * S;
  const postW = 0.12 * S;
  const postD = 0.14 * S;
  const frameHalfW = baseW * 0.5 - postW * 0.5 - 0.04 * S;
  const beamW = baseW + 0.12 * S;
  const beamH = 0.14 * S;
  const beamD = 0.18 * S;
  const beamCenterY = frameHeight * S - beamH * 0.5;
  const beamBottomY = frameHeight * S - beamH;
  const rPulley = 0.095 * S;
  const pulleyCenterY = beamBottomY - 0.095 * S;
  const pulleyBotY = pulleyCenterY - rPulley;
  const anvilH = 0.37 * S;
  const eyeTopOffset = anvilH + 0.072 * S;
  const anvilRestBotY = Math.max(padTopY + 0.24 * S, pulleyBotY - eyeTopOffset - 0.13 * S);
  const dropTravel = Math.max(0.24 * S, anvilRestBotY - padTopY);
  const anvilCurBotY = anvilRestBotY - dropProgress * dropTravel;
  const leverY = baseH + Math.min(0.86 * S, (beamBottomY - baseH) * 0.52);

  const L = strictLayout({
    S, smoothness, hasWarningRig, dropProgress,
    baseW, baseD, baseH, padH, padTopY, rPad,
    postW, postD, frameHalfW, beamW, beamH, beamD, beamCenterY, beamBottomY,
    rPulley, pulleyCenterY, pulleyBotY, anvilH, eyeTopOffset,
    anvilRestBotY, dropTravel, anvilCurBotY, leverY
  });

  const matTimber = makeMat('mat_gantry_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_anvil_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_anvil_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_anvil_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_hazard_accent', 'primary_surface', {
    color: pal.accent, roughness: 0.40, metalness: 0.06
  });
  const matRope = makeMat('mat_hoist_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_arcade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gantry_timber) matByName.mat_gantry_timber.color.set(p.timber);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_steel) matByName.mat_anvil_steel.color.set(p.steel);
    if (matByName.mat_anvil_brass) matByName.mat_anvil_brass.color.set(p.brass);
    if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(p.accent);
    if (matByName.mat_hoist_rope) matByName.mat_hoist_rope.color.set(p.rope);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.65);
    }
  });

  // 1. Impact Target Plinth & Floor Target Decal
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, L.smoothness, 0.96));
  const baseMesh = markNamedPart(makeMesh('trap_plinth', baseGeo, matIron));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const padGeo = makeLatheProfile(
    [[0, 0], [L.rPad, 0], [L.rPad, L.padH * 0.65], [L.rPad * 0.93, L.padH], [0, L.padH]],
    24
  );
  const padMesh = markNamedPart(makeMesh('impact_target_pad', padGeo, matSteel));
  padMesh.position.set(0, L.baseH - 0.004 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const matTargetDecal = makeCanvasDecal('mat_target_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D63B48';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.84, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.56, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D63B48';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2A2E36';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A2E36';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DROP', cx, cy - rMax * 0.68, w * 0.52);
    ctx2d.fillText('ZONE', cx, cy + rMax * 0.68, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.06, clipCircle: true });
  mountSurfaceDecal('target_pad_decal', padMesh, matTargetDecal, [L.rPad * 1.80, L.rPad * 1.80], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.14 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matAccent);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.10 * S), L.baseH + 0.016 * S, sz * (L.baseD * 0.5 - 0.10 * S));
      bumper.rotation.y = (rand() - 0.5) * 0.06;
      animGroup.add(bumper);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.10 * S), L.baseH + 0.039 * S, sz * (L.baseD * 0.5 - 0.10 * S));
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose();

  // 2. Portal Gantry Uprights, Braces & Crossbeam
  const postH = L.beamBottomY - L.baseH + 0.03 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.016 * S, 2, L.smoothness));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.045 * S, 0.095 * S, L.postD + 0.045 * S, 0.014 * S, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.042 * S, L.beamH + 0.036 * S, L.beamD + 0.032 * S, 0.014 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const postX = sx * L.frameHalfW;
    const post = markNamedPart(makeMesh(`gantry_post_${tag}`, postGeo, matTimber));
    post.position.set(postX, L.baseH + postH * 0.5 - 0.015 * S, 0);
    animGroup.add(post);

    const shoe = makeMesh(`gantry_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(postX, L.baseH + 0.042 * S, 0);
    animGroup.add(shoe);

    const bracket = makeMesh(`gantry_top_bracket_${tag}`, bracketGeo, matIron);
    bracket.position.set(postX, L.beamCenterY, 0);
    animGroup.add(bracket);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `gantry_gusset_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [postX, L.baseH + 0.02 * S, sz * (L.baseD * 0.5 - 0.13 * S)],
        [postX, L.baseH + 0.34 * S, sz * (L.postD * 0.36)],
        0.024 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const bRivet = makeMesh(`bracket_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bRivet.position.set(postX, L.beamCenterY, sz * (L.beamD * 0.5 + 0.018 * S));
      animGroup.add(bRivet);
    }

    makeStrutBetween(
      `gantry_knee_brace_${tag}`,
      [postX - sx * (L.postW * 0.38), L.beamBottomY - 0.24 * S, 0],
      [postX - sx * 0.24 * S, L.beamBottomY + 0.01 * S, 0],
      0.028 * S,
      matTimber,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  shoeGeo.dispose();
  bracketGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.018 * S, 2, L.smoothness));
  const beamMesh = markNamedPart(makeMesh('gantry_crossbeam', beamGeo, matTimber));
  beamMesh.position.set(0, L.beamCenterY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  // 3. Overhead Pulley Housing & Articulated Pulley Wheel
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const cheek = makeMesh(`pulley_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matIron);
    cheek.position.set(0, L.beamBottomY - 0.065 * S, sz * 0.036 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const pulleyPivot = markNamedPart(mountPivotAtLocal('pulley_wheel_pivot', animGroup, [0, L.pulleyCenterY, 0], {
    role: 'pulley_sheave',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const pulleyOffset = makeOffsetGroup(pulleyPivot, 'pulley_spin_offset', { rot: [0, 0, L.dropProgress * Math.PI * 2.5] });

  const sheaveGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rPulley, -0.024 * S], [L.rPulley, -0.015 * S],
    [L.rPulley * 0.78, 0],
    [L.rPulley, 0.015 * S], [L.rPulley, 0.024 * S], [0, 0.024 * S]
  ], 20);
  const sheaveMesh = makeMesh('pulley_wheel', sheaveGeo, matBrass);
  sheaveMesh.rotation.x = Math.PI * 0.5;
  pulleyOffset.add(sheaveMesh);
  sheaveGeo.dispose();

  const axleMesh = makeMesh('pulley_axle', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.108 * S, 10), matSteel);
  axleMesh.rotation.x = Math.PI * 0.5;
  pulleyOffset.add(axleMesh);

  // 4. Side Release Lever Box & Articulated Trigger Lever (+X Post)
  const leverBoxX = L.frameHalfW + L.postW * 0.5 + 0.034 * S;
  const leverBoxGeo = makeRecessedPanel(0.088 * S, 0.24 * S, 0.15 * S, 0.018 * S, 0.036 * S, 0.008 * S, { upAxis: '+x' });
  const leverBox = markNamedPart(makeMesh('release_lever_box', leverBoxGeo, matIron));
  leverBox.position.set(leverBoxX, L.leverY, 0);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const statusLed = makeMesh('lever_status_led', new THREE.SphereGeometry(0.018 * S, 10, 8), matBeaconCore, false);
  statusLed.position.set(leverBoxX + 0.044 * S, L.leverY + 0.085 * S, 0);
  animGroup.add(statusLed);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBoxX + 0.028 * S, L.leverY - 0.015 * S, 0], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: L.dropProgress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [(-0.55 + L.dropProgress * 1.1) * 0.72, 0, 0] });

  makeStrutBetween('lever_arm', [0, 0, 0], [0.095 * S, 0.145 * S, 0], 0.013 * S, matSteel, {
    embed: 0.012 * S, radialSeg: 8, parent: leverOffset
  });
  const leverKnob = markNamedPart(makeMesh('lever_knob', new THREE.SphereGeometry(0.034 * S, 12, 10), matAccent));
  leverKnob.position.set(0.10 * S, 0.155 * S, 0);
  leverOffset.add(leverKnob);

  // 5. Articulated Sliding Iron Anvil (Prismatic Drop Pivot)
  const anvilDropPivot = markNamedPart(mountPivotAtLocal('anvil_drop_pivot', animGroup, [0, L.anvilRestBotY, 0], {
    role: 'anvil_drop_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.dropTravel, 0] },
    defaultOpenRatio: L.dropProgress
  }));
  const anvilOffset = makeOffsetGroup(anvilDropPivot, 'anvil_drop_offset', {
    rot: [0, 0, 0],
    pos: [0, -L.dropProgress * L.dropTravel, 0]
  });

  const anvilFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.095 * S, 0.28 * S, 0.016 * S, 2, 2.5, 0.86));
  const anvilFoot = markNamedPart(makeMesh('anvil_foot', anvilFootGeo, matIron));
  anvilFoot.position.set(0, 0.0475 * S, 0);
  anvilOffset.add(anvilFoot);
  anvilFootGeo.dispose();

  const anvilWaistGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.145 * S, 0.20 * S, 0.018 * S, 2, 2.4, 0.94));
  const anvilWaist = markNamedPart(makeMesh('anvil_waist', anvilWaistGeo, matIron));
  anvilWaist.position.set(0, 0.155 * S, 0);
  anvilOffset.add(anvilWaist);
  anvilWaistGeo.dispose();

  const anvilTableGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.135 * S, 0.24 * S, 0.016 * S, 2, 2.6, 1.04));
  const anvilTable = markNamedPart(makeMesh('anvil_table', anvilTableGeo, matIron));
  anvilTable.position.set(0, 0.285 * S, 0);
  anvilOffset.add(anvilTable);
  anvilTableGeo.dispose();

  const anvilTopPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.024 * S, 0.224 * S, 0.008 * S, 1, 3.0));
  const anvilTopPlate = makeMesh('anvil_face_plate', anvilTopPlateGeo, matSteel);
  anvilTopPlate.position.set(0, 0.358 * S, 0);
  anvilOffset.add(anvilTopPlate);
  anvilTopPlateGeo.dispose();

  const hornGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, 0.04 * S], [0.042 * S, 0.14 * S], [0.018 * S, 0.21 * S], [0, 0.225 * S]
  ], 16);
  const anvilHorn = markNamedPart(makeMesh('anvil_horn', hornGeo, matIron));
  anvilHorn.rotation.z = -Math.PI * 0.5;
  anvilHorn.position.set(0.185 * S, 0.295 * S, 0);
  anvilOffset.add(anvilHorn);
  hornGeo.dispose();

  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.062 * S], [0.145 * S, -0.022 * S], [0.145 * S, 0.060 * S], [0, 0.065 * S]],
    0.20 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const anvilHeel = markNamedPart(makeMesh('anvil_heel', heelGeo, matIron));
  anvilHeel.rotation.y = Math.PI;
  anvilHeel.position.set(-0.185 * S, 0.288 * S, 0);
  anvilOffset.add(anvilHeel);
  heelGeo.dispose();

  const hardyRimGeo = makeRecessedPanel(0.052 * S, 0.022 * S, 0.052 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
  const hardyHole = makeMesh('anvil_hardy_hole', hardyRimGeo, matSteel);
  hardyHole.position.set(-0.23 * S, 0.354 * S, 0);
  anvilOffset.add(hardyHole);
  hardyRimGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.048 * S, 0.072 * S, 0.010 * S, 1, 2.8));
  const clevis = makeMesh('anvil_shackle_clevis', clevisGeo, matBrass);
  clevis.position.set(0, 0.378 * S, 0);
  anvilOffset.add(clevis);
  clevisGeo.dispose();

  const shackleRing = makeMesh('anvil_shackle_ring', new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 16), matSteel);
  shackleRing.position.set(0, 0.415 * S, 0);
  anvilOffset.add(shackleRing);

  const matWeightDecal = makeCanvasDecal('mat_anvil_weight_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#242830';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E8B838';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('10T', w * 0.5, h * 0.54, w * 0.76);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.14 });
  mountSurfaceDecal('anvil_weight_front', anvilWaist, matWeightDecal, [0.20 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: anvilOffset
  });
  mountSurfaceDecal('anvil_weight_back', anvilWaist, matWeightDecal, [0.20 * S, 0.095 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: anvilOffset
  });

  // 6. Hoist Rope Span (Pulley -> Anvil & Pulley -> Left Post Tie-Off)
  makeStrutBetween(
    'hoist_rope_vertical',
    [0, L.pulleyCenterY, 0],
    [0, L.anvilCurBotY + 0.415 * S, 0],
    0.016 * S,
    matRope,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  const guideX = -L.frameHalfW + L.postW * 0.5 + 0.018 * S;
  const guideY = L.beamBottomY - 0.045 * S;
  makeStrutBetween(
    'hoist_rope_upper_span',
    [-L.rPulley * 0.82, L.pulleyCenterY + 0.012 * S, 0],
    [guideX, guideY, 0],
    0.014 * S,
    matRope,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'hoist_rope_side_run',
    [guideX, guideY, 0],
    [guideX, L.baseH + 0.58 * S, 0],
    0.014 * S,
    matRope,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  const guideRoller = makeMesh('rope_guide_roller', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.055 * S, 10), matBrass);
  guideRoller.rotation.x = Math.PI * 0.5;
  guideRoller.position.set(guideX, guideY, 0);
  animGroup.add(guideRoller);

  // 7. Structure Toggle: Warning Beacon Cage, Caution Signboard & Rope Cleat Coil
  if (L.hasWarningRig) {
    const beaconBaseY = L.beamCenterY + L.beamH * 0.5;
    const beaconPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.16 * S, 0.010 * S, 1, 2.8));
    const beaconPlinth = markNamedPart(makeMesh('warning_beacon_base', beaconPlinthGeo, matIron));
    beaconPlinth.position.set(0, beaconBaseY + 0.020 * S, 0);
    animGroup.add(beaconPlinth);
    beaconPlinthGeo.dispose();

    const beaconCoreGeo = new THREE.CylinderGeometry(0.036 * S, 0.044 * S, 0.088 * S, 12);
    const beaconCore = makeMesh('warning_beacon_core', beaconCoreGeo, matBeaconCore, false);
    beaconCore.position.set(0, beaconBaseY + 0.082 * S, 0);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [0.062 * S, 0], [0.062 * S, 0.075 * S], [0.048 * S, 0.118 * S], [0.022 * S, 0.136 * S], [0, 0.142 * S]
    ], 16);
    const beaconDome = makeMesh('warning_beacon_dome', beaconDomeGeo, matBeaconGlass, false);
    beaconDome.position.set(0, beaconBaseY + 0.036 * S, 0);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const cageRing = makeMesh('warning_beacon_cage', new THREE.TorusGeometry(0.068 * S, 0.008 * S, 6, 16), matBrass);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, beaconBaseY + 0.095 * S, 0);
    animGroup.add(cageRing);

    const signW = 0.52 * S;
    const signH = 0.16 * S;
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.032 * S, 0.008 * S, 1, 2.8));
    const signBoard = markNamedPart(makeMesh('caution_signboard', signBoardGeo, matAccent));
    signBoard.position.set(0, L.beamCenterY, -(L.beamD * 0.5 + 0.014 * S));
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    const matCautionDecal = makeCanvasDecal('mat_caution_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B705';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1F242B';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1F242B';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION', w * 0.5, h * 0.54, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('caution_sign_back_decal', signBoard, matCautionDecal, [signW * 0.90, signH * 0.84], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const cleatX = -L.frameHalfW + L.postW * 0.5 + 0.018 * S;
    const cleatY = L.baseH + 0.58 * S;
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.11 * S, 0.036 * S, 0.008 * S, 1, 2.8));
    const cleat = makeMesh('rope_cleat', cleatGeo, matBrass);
    cleat.position.set(cleatX, cleatY, 0);
    animGroup.add(cleat);
    cleatGeo.dispose();

    const coilPts = [];
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 4;
      coilPts.push([
        cleatX + 0.012 * S + Math.cos(a) * 0.016 * S,
        cleatY - 0.04 * S + (i / 24) * 0.08 * S,
        Math.sin(a) * 0.032 * S
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.011 * S, 24, 6);
    const ropeCoil = makeMesh('rope_cleat_coil', coilGeo, matRope);
    animGroup.add(ropeCoil);
    coilGeo.dispose();
  }
  rivetGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.padTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', anvilOffset, [0, L.anvilH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.beamCenterY + L.beamH * 0.5 + (L.hasWarningRig ? 0.18 * S : 0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_trap_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([anvilFoot, anvilTable, anvilHorn, anvilHeel], {
    name: 'col_iron_anvil',
    type: 'box',
    parentNode: anvilOffset,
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