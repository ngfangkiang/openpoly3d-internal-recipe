// Asset: beach_umbrella | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Stylized coastal resort beach umbrella with weighted stone stand, tiltable 8-gore striped canopy,
// wooden ribs & stretcher struts, optional teak drink tray, and day/night hanging brass lantern.

export const meta = {
  id: 'beach_umbrella',
  name: 'Stylized Beach Umbrella',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.18,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tiltable_canopy', 'shade_cover', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['beach', 'umbrella', 'outdoor', 'summer', 'camping', 'coastal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Pole-mounted teak tray surface for drinks, sunscreen, or small coastal props',
    interior_socket: 'Under-canopy runner anchor for hanging lanterns or status VFX',
    top_stack: 'Top brass finial peak above the vented umbrella canopy'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_stripe',
      options: ['coral_stripe', 'cobalt_riviera', 'palm_cabana']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopyRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasSideTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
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
      label: 'Coral Riviera Umbrella',
      values: { colorway: 'coral_stripe', accentColor: '', canopyRadius: 1.05, hasSideTray: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Beach Shade',
      values: { colorway: 'cobalt_riviera', accentColor: '', canopyRadius: 0.85, hasSideTray: false, tiltAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cabana Canopy',
      values: { colorway: 'palm_cabana', accentColor: '', canopyRadius: 1.25, hasSideTray: true, tiltAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Lantern Shade',
      values: { colorway: 'cobalt_riviera', accentColor: '#FF9E2C', canopyRadius: 1.05, hasSideTray: true, tiltAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sun-Tilted Minimalist',
      values: { colorway: 'coral_stripe', accentColor: '#00E5FF', canopyRadius: 1.15, hasSideTray: false, tiltAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_beach_lounger',
    'striped_beach_cooler',
    'wooden_surfboard_rack',
    'coastal_picnic_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_stripe', 'cobalt_riviera', 'palm_cabana'], 'coral_stripe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopyRadius = clamp(options.canopyRadius, 0.85, 1.25, 1.05);
  const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canopyRadius, hasSideTray, tiltAmount, nightMode, scale: scaleVal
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
    coral_stripe:   { stripeA: '#DC5346', stripeB: '#FFF5E4', wood: '#A47143', stone: '#CFC5B4', brass: '#D4A24C', cup: '#2FA6B8', glow: '#FF9E2C' },
    cobalt_riviera: { stripeA: '#2F6FD6', stripeB: '#F8F9FA', wood: '#8E5E35', stone: '#B9C0C8', brass: '#D8AC58', cup: '#E86F51', glow: '#FFAA3B' },
    palm_cabana:    { stripeA: '#3B8C5A', stripeB: '#F6E8CC', wood: '#7C4F2B', stone: '#C4B39A', brass: '#C99642', cup: '#E6A83A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_stripe;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBase = 0.34 * S;
  const baseH = 0.14 * S;
  const rPole = 0.028 * S;
  const trayY = 0.84 * S;
  const rTray = 0.21 * S;
  const trayH = 0.032 * S;
  const leverY = 1.18 * S;
  const tiltY = 1.48 * S;
  const upperPoleH = 0.90 * S;
  const runnerY = 0.44 * S;
  const crownY = 0.84 * S;
  const rCanopy = canopyRadius * S;
  const canopyDrop = 0.34 * S;
  const eaveY = crownY - canopyDrop;
  const valanceH = 0.125 * S;
  const finialTopY = crownY + 0.155 * S;
  const L = strictLayout({
    S, rBase, baseH, rPole, trayY, rTray, trayH, leverY, tiltY,
    upperPoleH, runnerY, crownY, rCanopy, canopyDrop, eaveY, valanceH, finialTopY,
    hasSideTray
  });

  const matCanopyA = makeMat('mat_umbrella_stripe_a', 'primary_surface', {
    color: pal.stripeA, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCanopyB = makeMat('mat_umbrella_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_umbrella_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matStone = makeMat('mat_umbrella_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matBrass = makeMat('mat_umbrella_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCup = makeMat('mat_umbrella_cup', 'secondary_trim', {
    color: pal.cup, roughness: 0.42, metalness: 0.06
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_stripe;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_umbrella_stripe_a) matByName.mat_umbrella_stripe_a.color.set(p.stripeA);
    if (matByName.mat_umbrella_stripe_b) matByName.mat_umbrella_stripe_b.color.set(p.stripeB);
    if (matByName.mat_umbrella_wood) matByName.mat_umbrella_wood.color.set(p.wood);
    if (matByName.mat_umbrella_stone) matByName.mat_umbrella_stone.color.set(p.stone);
    if (matByName.mat_umbrella_brass) matByName.mat_umbrella_brass.color.set(p.brass);
    if (matByName.mat_umbrella_cup) matByName.mat_umbrella_cup.color.set(p.cup);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Weighted Coastal Stone Stand & Brass Pole Socket
  const baseGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.036 * S],
    [L.rBase * 0.94, 0.068 * S],
    [L.rBase * 0.72, 0.108 * S],
    [L.rBase * 0.34, L.baseH],
    [0, L.baseH]
  ], lodSeg(16, 10));
  const baseMesh = markNamedPart(makeMesh('umbrella_stone_base', baseGeo, matStone));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const ribFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.02 * S], [L.rBase * 0.88, 0.02 * S], [L.rBase * 0.80, 0.068 * S],
    [L.rBase * 0.32, L.baseH - 0.008 * S], [0, L.baseH - 0.008 * S]
  ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const boltGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const rib = makeMesh(`base_rib_${i + 1}`, ribFinGeo, matStone);
    rib.rotation.y = a;
    animGroup.add(rib);

    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.sin(a) * L.rBase * 0.82, 0.064 * S, Math.cos(a) * L.rBase * 0.82);
    animGroup.add(bolt);
  }
  ribFinGeo.dispose();
  boltGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.056 * S, 0.024 * S, 0.008 * S, 1, roleProfile.smoothness));
  const plaqueMesh = markNamedPart(makeMesh('base_resort_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, 0.054 * S, L.rBase * 0.88);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_resort_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A4A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B85B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF5E4';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOLAIRE', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('base_plaque_emblem', plaqueMesh, matPlaqueDecal, [0.118 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const baseSleeveGeo = makeLatheProfile([
    [0, L.baseH - 0.015 * S],
    [L.rPole * 2.15, L.baseH - 0.015 * S],
    [L.rPole * 1.95, L.baseH + 0.032 * S],
    [L.rPole * 1.52, L.baseH + 0.055 * S],
    [L.rPole * 1.48, L.baseH + 0.22 * S],
    [L.rPole * 1.66, L.baseH + 0.24 * S],
    [0, L.baseH + 0.24 * S]
  ], lodSeg(14, 10));
  const baseSleeve = markNamedPart(makeMesh('base_pole_sleeve', baseSleeveGeo, matBrass));
  animGroup.add(baseSleeve);
  baseSleeveGeo.dispose();

  const thumbStem = makeStrutBetween(
    'base_thumb_stem',
    [L.rPole * 1.25, L.baseH + 0.16 * S, 0],
    [L.rPole * 2.75, L.baseH + 0.16 * S, 0],
    0.009 * S, matBrass, { embed: 0.008 * S, parent: animGroup }
  );
  void thumbStem;
  const thumbKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.062 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  const thumbKnob = makeMesh('base_thumb_knob', thumbKnobGeo, matBrass);
  thumbKnob.position.set(L.rPole * 2.85, L.baseH + 0.16 * S, 0);
  animGroup.add(thumbKnob);
  thumbKnobGeo.dispose();

  // 2. Lower Teak Pole & Interactive Lever Collar
  const lowerPoleGeo = makeLatheProfile([
    [0, L.baseH + 0.10 * S],
    [L.rPole, L.baseH + 0.10 * S],
    [L.rPole * 0.98, L.tiltY - 0.04 * S],
    [L.rPole * 1.12, L.tiltY - 0.02 * S],
    [0, L.tiltY - 0.02 * S]
  ], lodSeg(12, 8));
  const lowerPole = markNamedPart(makeMesh('umbrella_lower_pole', lowerPoleGeo, matWood));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const leverCollarGeo = makeLatheProfile([
    [0, L.leverY - 0.045 * S],
    [L.rPole * 1.55, L.leverY - 0.045 * S],
    [L.rPole * 1.62, L.leverY],
    [L.rPole * 1.55, L.leverY + 0.045 * S],
    [0, L.leverY + 0.045 * S]
  ], lodSeg(12, 8));
  const leverCollar = markNamedPart(makeMesh('pole_crank_collar', leverCollarGeo, matBrass));
  animGroup.add(leverCollar);
  leverCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rPole * 1.48, L.leverY, 0], {
    role: 'tilt_crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-tiltAmount * 0.95, 0, 0] });
  makeStrutBetween('crank_lever_arm', [0, 0, 0], [0.025 * S, -0.075 * S, 0.045 * S], [0.010 * S, 0.008 * S], matBrass, {
    embed: 0.008 * S, parent: leverOffset
  });
  const leverKnobGeo = makeLatheProfile([
    [0, -0.022 * S], [0.015 * S, -0.018 * S], [0.017 * S, 0.018 * S], [0, 0.022 * S]
  ], lodSeg(10, 8));
  const leverKnob = makeMesh('crank_lever_knob', leverKnobGeo, matWood);
  leverKnob.position.set(0.032 * S, -0.082 * S, 0.052 * S);
  leverKnob.rotation.z = Math.PI / 2;
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 3. Optional Pole-Mounted Teak Beach Tray, Coaster, Tumbler & Towel Hooks
  if (L.hasSideTray) {
    const trayCollarGeo = makeLatheProfile([
      [0, L.trayY - 0.055 * S],
      [L.rPole * 1.58, L.trayY - 0.055 * S],
      [L.rPole * 1.58, L.trayY + 0.008 * S],
      [0, L.trayY + 0.008 * S]
    ], lodSeg(12, 8));
    const trayCollar = makeMesh('tray_brass_collar', trayCollarGeo, matBrass);
    animGroup.add(trayCollar);
    trayCollarGeo.dispose();

    const trayGeo = makeLatheProfile([
      [0, L.trayY - L.trayH * 0.55],
      [L.rTray * 0.72, L.trayY - L.trayH * 0.55],
      [L.rTray, L.trayY - L.trayH * 0.15],
      [L.rTray, L.trayY + L.trayH * 0.55],
      [L.rTray * 0.90, L.trayY + L.trayH * 0.55],
      [L.rTray * 0.88, L.trayY + 0.004 * S],
      [0, L.trayY + 0.004 * S]
    ], lodSeg(18, 12));
    const trayMesh = markNamedPart(makeMesh('pole_side_tray', trayGeo, matWood));
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const matCoasterDecal = makeCanvasDecal('mat_tray_coaster_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF5E4';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#DC5346';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 128, clipCircle: true, roughness: 0.65, metalness: 0.0 });
    mountSurfaceDecal('tray_coaster_decal', trayMesh, matCoasterDecal, [0.095 * S, 0.095 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0.098 * S, -0.042 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const cupBaseY = L.trayY - 0.004 * S;
    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.040 * S, 0.115 * S],
      [0.043 * S, 0.125 * S],
      [0.036 * S, 0.132 * S],
      [0, 0.132 * S]
    ], lodSeg(12, 8));
    const cupMesh = markNamedPart(makeMesh('tray_beach_tumbler', cupGeo, matCup));
    cupMesh.position.set(-0.098 * S, cupBaseY, 0.056 * S);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const strawGeo = makeTaperedTube([
      [-0.098 * S, cupBaseY + 0.115 * S, 0.056 * S],
      [-0.098 * S, cupBaseY + 0.168 * S, 0.056 * S],
      [-0.118 * S, cupBaseY + 0.184 * S, 0.072 * S]
    ], 0.0045 * S, 8, 6);
    const strawMesh = makeMesh('tumbler_straw', strawGeo, matCanopyB);
    animGroup.add(strawMesh);
    strawGeo.dispose();

    for (const sx of [-1, 1]) {
      const hookGeo = makeTaperedTube([
        [sx * L.rPole * 1.45, L.trayY - 0.038 * S, 0],
        [sx * (L.rPole * 1.45 + 0.048 * S), L.trayY - 0.056 * S, 0],
        [sx * (L.rPole * 1.45 + 0.058 * S), L.trayY - 0.092 * S, 0],
        [sx * (L.rPole * 1.45 + 0.076 * S), L.trayY - 0.084 * S, 0]
      ], 0.0065 * S, 8, 6);
      const hook = makeMesh(`towel_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matBrass);
      animGroup.add(hook);
      hookGeo.dispose();
    }
  }

  // 4. Machined Brass Tilt Knuckle & Zeroed Canopy Tilt Pivot
  const knuckleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.056 * S, 0.010 * S, 1, 2.6));
  const knuckleBase = markNamedPart(makeMesh('tilt_knuckle_lower', knuckleBaseGeo, matBrass));
  knuckleBase.position.set(0, L.tiltY - 0.018 * S, 0);
  animGroup.add(knuckleBase);
  knuckleBaseGeo.dispose();

  const hingePin = makeStrutBetween(
    'tilt_hinge_pin',
    [-0.044 * S, L.tiltY, 0],
    [0.044 * S, L.tiltY, 0],
    0.012 * S, matBrass, { embed: 0.004 * S, parent: animGroup }
  );
  void hingePin;

  const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', animGroup, [0, L.tiltY, 0], {
    role: 'canopy_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 38] },
    defaultOpenRatio: tiltAmount
  }));
  const canopyTiltOffset = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', { rot: [tiltAmount * 0.56, 0, 0] });

  // 5. Upper Teak Pole, Sliding Runner, Crown Hub & Finial
  const upperPoleGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rPole * 1.25, -0.012 * S],
    [L.rPole * 1.02, 0.036 * S],
    [L.rPole * 0.94, L.upperPoleH],
    [0, L.upperPoleH]
  ], lodSeg(12, 8));
  const upperPole = markNamedPart(makeMesh('umbrella_upper_pole', upperPoleGeo, matWood));
  canopyTiltOffset.add(upperPole);
  upperPoleGeo.dispose();

  const runnerGeo = makeLatheProfile([
    [0, L.runnerY - 0.055 * S],
    [L.rPole * 1.65, L.runnerY - 0.055 * S],
    [L.rPole * 1.95, L.runnerY - 0.015 * S],
    [L.rPole * 1.95, L.runnerY + 0.025 * S],
    [L.rPole * 1.48, L.runnerY + 0.055 * S],
    [0, L.runnerY + 0.055 * S]
  ], lodSeg(14, 10));
  const runnerMesh = markNamedPart(makeMesh('canopy_runner_hub', runnerGeo, matBrass));
  canopyTiltOffset.add(runnerMesh);
  runnerGeo.dispose();

  const crownHubGeo = makeLatheProfile([
    [0, L.crownY - 0.045 * S],
    [L.rPole * 2.15, L.crownY - 0.035 * S],
    [L.rPole * 2.25, L.crownY + 0.015 * S],
    [0, L.crownY + 0.025 * S]
  ], lodSeg(14, 10));
  const crownHub = makeMesh('canopy_crown_hub', crownHubGeo, matBrass);
  canopyTiltOffset.add(crownHub);
  crownHubGeo.dispose();

  // 6. 8 Alternating Striped Pillowed Fabric Gores, Scalloped Valances, Ribs, Struts & Tassels
  const panelCount = 8;
  const halfAng = Math.PI / panelCount;
  const tanHalf = Math.tan(halfAng);
  const rCorner = L.rCanopy / Math.cos(halfAng);
  const goreProfile = [
    [-1.0, -0.45],
    [-0.55, 0.48],
    [0.0, 0.72],
    [0.55, 0.48],
    [1.0, -0.45],
    [0.0, -0.62]
  ];
  const rStart = 0.048 * S;
  const gorePath = [];
  const goreStations = [];
  for (let s = 0; s <= 4; s++) {
    const u = s / 4;
    const rr = rStart + (L.rCanopy - rStart) * u;
    const yy = L.crownY - L.canopyDrop * Math.pow(u, 1.55);
    gorePath.push([0, yy, rr]);
    goreStations.push({
      t: u,
      profile: goreProfile,
      scaleX: rr * tanHalf * 1.018,
      scaleY: 0.015 * S
    });
  }
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: lodSeg(8, 5),
    radialSeg: 6,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });

  const halfEaveW = L.rCanopy * tanHalf * 0.985;
  const valanceGeo = makeBeveledExtrude([
    [-halfEaveW, 0.016 * S],
    [halfEaveW, 0.016 * S],
    [halfEaveW * 0.96, -L.valanceH * 0.62],
    [halfEaveW * 0.58, -L.valanceH],
    [0, -L.valanceH * 0.78],
    [-halfEaveW * 0.58, -L.valanceH],
    [-halfEaveW * 0.96, -L.valanceH * 0.62]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 });

  const ferruleGeo = makeLatheProfile([
    [0, -0.012 * S], [0.013 * S, -0.010 * S], [0.011 * S, 0.024 * S], [0, 0.028 * S]
  ], lodSeg(8, 6));
  const tasselGeo = makeLatheProfile([
    [0, 0], [0.008 * S, -0.008 * S], [0.016 * S, -0.032 * S], [0.019 * S, -0.056 * S], [0, -0.064 * S]
  ], lodSeg(8, 6));

  for (let i = 0; i < panelCount; i++) {
    const ang = (i * Math.PI * 2) / panelCount;
    const goreMat = i % 2 === 0 ? matCanopyA : matCanopyB;

    const gore = makeMesh(`canopy_gore_${i + 1}`, goreGeo, goreMat);
    gore.rotation.y = ang;
    if (i === 0) markNamedPart(gore);
    canopyTiltOffset.add(gore);

    const valance = makeMesh(`canopy_valance_${i + 1}`, valanceGeo, goreMat);
    valance.rotation.y = ang;
    valance.position.set(Math.sin(ang) * (L.rCanopy - 0.005 * S), L.eaveY, Math.cos(ang) * (L.rCanopy - 0.005 * S));
    canopyTiltOffset.add(valance);

    const ribAng = ang + halfAng;
    const sx = Math.sin(ribAng);
    const cz = Math.cos(ribAng);
    const ribPts = [];
    for (let k = 0; k <= 4; k++) {
      const u = k / 4;
      const rr = 0.032 * S + (rCorner - 0.032 * S) * u;
      const yy = L.crownY - 0.018 * S - L.canopyDrop * Math.pow(u, 1.55);
      ribPts.push([sx * rr, yy, cz * rr]);
    }
    const ribGeo = makeTaperedTube(ribPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], lodSeg(8, 5), 6);
    const ribMesh = makeMesh(`canopy_rib_${i + 1}`, ribGeo, matWood);
    canopyTiltOffset.add(ribMesh);
    ribGeo.dispose();

    const midR = rCorner * 0.48;
    const midY = L.crownY - 0.022 * S - L.canopyDrop * Math.pow(0.48, 1.55);
    makeStrutBetween(
      `canopy_strut_${i + 1}`,
      [sx * L.rPole * 1.55, L.runnerY + 0.006 * S, cz * L.rPole * 1.55],
      [sx * midR, midY, cz * midR],
      0.008 * S, matWood, { embed: 0.012 * S, parent: canopyTiltOffset }
    );

    const ferrule = makeMesh(`rib_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.position.set(sx * (rCorner + 0.008 * S), L.eaveY - 0.018 * S, cz * (rCorner + 0.008 * S));
    ferrule.rotation.y = ribAng;
    ferrule.rotation.x = Math.PI * 0.62;
    canopyTiltOffset.add(ferrule);

    const tassel = makeMesh(`canopy_tassel_${i + 1}`, tasselGeo, matCanopyB);
    tassel.position.set(sx * (rCorner - 0.008 * S), L.eaveY - 0.016 * S, cz * (rCorner - 0.008 * S));
    canopyTiltOffset.add(tassel);
  }
  goreGeo.dispose();
  valanceGeo.dispose();
  ferruleGeo.dispose();
  tasselGeo.dispose();

  // 7. Vented Top Wind-Cap & Turned Brass Finial
  const ventCapGeo = makeLatheProfile([
    [0, L.crownY + 0.020 * S],
    [L.rCanopy * 0.28, L.crownY - 0.008 * S],
    [L.rCanopy * 0.29, L.crownY + 0.008 * S],
    [L.rCanopy * 0.16, L.crownY + 0.056 * S],
    [0, L.crownY + 0.072 * S]
  ], lodSeg(16, 10));
  const ventCap = markNamedPart(makeMesh('canopy_wind_vent_cap', ventCapGeo, matCanopyA));
  canopyTiltOffset.add(ventCap);
  ventCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.crownY + 0.052 * S],
    [0.036 * S, L.crownY + 0.052 * S],
    [0.022 * S, L.crownY + 0.088 * S],
    [0.038 * S, L.crownY + 0.122 * S],
    [0.026 * S, L.crownY + 0.146 * S],
    [0, L.finialTopY]
  ], lodSeg(12, 8));
  const finial = markNamedPart(makeMesh('canopy_top_finial', finialGeo, matBrass));
  canopyTiltOffset.add(finial);
  finialGeo.dispose();

  // 8. Hanging Coastal Brass Lantern (Asymmetric Under-Canopy Focal + Day/Night Glow)
  const lantX = 0.125 * S;
  const lantZ = 0.085 * S;
  const lantTopY = L.runnerY - 0.055 * S;
  const lantH = 0.145 * S;
  const hangerGeo = makeTaperedTube([
    [L.rPole * 1.45, L.runnerY - 0.024 * S, L.rPole * 0.95],
    [lantX * 0.65, L.runnerY - 0.018 * S, lantZ * 0.65],
    [lantX, L.runnerY - 0.032 * S, lantZ],
    [lantX, lantTopY + 0.008 * S, lantZ]
  ], 0.0065 * S, 8, 6);
  const hangerMesh = makeMesh('lantern_hanger_arm', hangerGeo, matBrass);
  canopyTiltOffset.add(hangerMesh);
  hangerGeo.dispose();

  const lantCapGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.044 * S, 0.024 * S], [0.016 * S, 0.036 * S], [0, 0.042 * S]
  ], lodSeg(12, 8));
  const lantCap = markNamedPart(makeMesh('coastal_lantern_cap', lantCapGeo, matBrass));
  lantCap.position.set(lantX, lantTopY - 0.032 * S, lantZ);
  canopyTiltOffset.add(lantCap);
  lantCapGeo.dispose();

  const lantBaseGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.054 * S, 0.016 * S], [0.048 * S, 0.024 * S], [0, 0.024 * S]
  ], lodSeg(12, 8));
  const lantBase = makeMesh('coastal_lantern_base', lantBaseGeo, matBrass);
  lantBase.position.set(lantX, lantTopY - lantH, lantZ);
  canopyTiltOffset.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.042 * S, lantH * 0.34], [0.038 * S, lantH * 0.68], [0, lantH * 0.68]
  ], lodSeg(12, 8));
  const lantGlass = makeMesh('coastal_lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantX, lantTopY - lantH + 0.020 * S, lantZ);
  canopyTiltOffset.add(lantGlass);
  lantGlassGeo.dispose();

  const lantCoreGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.010 * S], [0.022 * S, 0.036 * S], [0.012 * S, 0.062 * S], [0, 0.070 * S]
  ], lodSeg(10, 8));
  const lantCore = makeMesh('coastal_lantern_core', lantCoreGeo, matGlow, false);
  lantCore.position.set(lantX, lantTopY - lantH + 0.032 * S, lantZ);
  canopyTiltOffset.add(lantCore);
  lantCoreGeo.dispose();

  for (let c = 0; c < 4; c++) {
    const ca = (c * Math.PI) / 2 + Math.PI / 4;
    const cx = lantX + Math.sin(ca) * 0.046 * S;
    const cz = lantZ + Math.cos(ca) * 0.046 * S;
    makeStrutBetween(
      `lantern_cage_bar_${c + 1}`,
      [cx, lantTopY - lantH + 0.018 * S, cz],
      [cx, lantTopY - 0.028 * S, cz],
      0.004 * S, matBrass, { embed: 0.006 * S, parent: canopyTiltOffset }
    );
  }

  // 9. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, L.hasSideTray ? [0.098 * S, L.trayY + 0.008 * S, 0.042 * S] : [0, L.leverY, L.rPole * 1.8], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', canopyTiltOffset, [0, L.runnerY - 0.065 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', canopyTiltOffset, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, lowerPole], {
    name: 'col_umbrella_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([canopyTiltOffset], {
    name: 'col_umbrella_canopy',
    type: 'box',
    parentNode: canopyTiltOffset,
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