// Asset: auto_grip_guitar_hanger | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted AGS auto-grip guitar hanger with beveled hardwood plaque, gusseted steel arm,
// swiveling yoke, gravity plunger, articulated twin locking gates, SFF rubber sleeves, and optional pick caddy.

export const meta = {
  id: 'auto_grip_guitar_hanger',
  name: 'Auto-Grip Guitar Hanger',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.18,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'instrument_hanger', 'auto_grip_mechanism', 'customizable_colorway'],
  sceneTags: ['guitar', 'hanger', 'music', 'studio', 'stage', 'wall_mount', 'wood', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Cushioned U-cradle seat for hanging guitar, bass, or ukulele headstocks',
    top_stack: 'Upper edge of wall plaque for small clip-on tuners or accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'ebony_stage', 'maple_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.145,
      min: 0.115,
      max: 0.190,
      step: 0.015
    },
    hasPickHolder: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio AGS',
      values: { colorway: 'walnut_brass', accentColor: '', armLength: 0.145, hasPickHolder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stage Mount',
      values: { colorway: 'ebony_stage', accentColor: '', armLength: 0.115, hasPickHolder: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Acoustic Open',
      values: { colorway: 'maple_studio', accentColor: '', armLength: 0.190, hasPickHolder: true, openAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backstage Amber Glow',
      values: { colorway: 'ebony_stage', accentColor: '#FF9E2C', armLength: 0.160, hasPickHolder: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Maple Long-Arm',
      values: { colorway: 'maple_studio', accentColor: '#00E5FF', armLength: 0.175, hasPickHolder: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'acoustic_guitar_stand',
    'studio_guitar_amplifier',
    'clip_on_chromatic_tuner',
    'wall_acoustic_diffuser_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'ebony_stage', 'maple_studio'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.115, 0.190, 0.145);
  const hasPickHolder = options.hasPickHolder !== undefined ? Boolean(options.hasPickHolder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasPickHolder, openAmount, nightMode, scale: S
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
    walnut_brass: { wood: '#7D4E2A', steel: '#343A44', brass: '#D4A24C', foam: '#252930', pickA: '#C93B4B', pickB: '#E2A83B', pickC: '#2F6FD6', glow: '#FF9E2C' },
    ebony_stage:  { wood: '#2F3238', steel: '#4A5260', brass: '#B8C4D0', foam: '#1D2026', pickA: '#00E5FF', pickB: '#FF3B6B', pickC: '#F2B83B', glow: '#00E5FF' },
    maple_studio: { wood: '#CFA778', steel: '#3B424D', brass: '#C89B46', foam: '#2B3038', pickA: '#3B8C5A', pickB: '#C93B4B', pickC: '#FFF6E5', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plaqueW = 0.128 * S;
  const plaqueH = 0.188 * S;
  const plaqueD = 0.026 * S;
  const backPadThick = 0.006 * S;
  const plaqueFrontZ = backPadThick + plaqueD;
  const armLen = armLength * S;
  const armY = -0.004 * S;
  const armTipZ = plaqueFrontZ + armLen;
  const yokeHalfW = 0.048 * S;
  const yokeTipZ = 0.104 * S;
  const gateLen = yokeHalfW - 0.0045 * S;
  const plungerStroke = 0.014 * S;
  const L = strictLayout({
    S, plaqueW, plaqueH, plaqueD, backPadThick, plaqueFrontZ,
    armLen, armY, armTipZ, yokeHalfW, yokeTipZ, gateLen, plungerStroke
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matWood = makeMat('mat_hanger_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_hanger_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_hanger_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFoam = makeMat('mat_hanger_foam', 'secondary_trim', {
    color: pal.foam, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPickA = makeMat('mat_hanger_pick_a', 'cloth_accent', { color: pal.pickA, roughness: 0.38, metalness: 0.04 });
  const matPickB = makeMat('mat_hanger_pick_b', 'primary_surface', { color: pal.pickB, roughness: 0.38, metalness: 0.04 });
  const matPickC = makeMat('mat_hanger_pick_c', 'cloth_accent', { color: pal.pickC, roughness: 0.38, metalness: 0.04 });
  const matGlow = makeMat('mat_hanger_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hanger_wood) matByName.mat_hanger_wood.color.set(p.wood);
    if (matByName.mat_hanger_steel) matByName.mat_hanger_steel.color.set(p.steel);
    if (matByName.mat_hanger_brass) matByName.mat_hanger_brass.color.set(p.brass);
    if (matByName.mat_hanger_foam) matByName.mat_hanger_foam.color.set(p.foam);
    if (matByName.mat_hanger_pick_a) matByName.mat_hanger_pick_a.color.set(p.pickA);
    if (matByName.mat_hanger_pick_b) matByName.mat_hanger_pick_b.color.set(p.pickB);
    if (matByName.mat_hanger_pick_c) matByName.mat_hanger_pick_c.color.set(p.pickC);
    if (matByName.mat_hanger_glow) {
      matByName.mat_hanger_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hanger_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_hanger_glow, gHex, 1.45);
    }
  });

  // --- Primary: Sculpted Hardwood Wall Plaque & Back Hardware ---
  const plaquePts = [
    [-L.plaqueW * 0.44, L.plaqueH * 0.50],
    [L.plaqueW * 0.44, L.plaqueH * 0.50],
    [L.plaqueW * 0.50, L.plaqueH * 0.16],
    [L.plaqueW * 0.45, -L.plaqueH * 0.46],
    [0, -L.plaqueH * 0.50],
    [-L.plaqueW * 0.45, -L.plaqueH * 0.46],
    [-L.plaqueW * 0.50, L.plaqueH * 0.16]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.plaqueD, 0.005 * S, {
    axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 4, bevelSegments: 2
  }));
  const plaqueMesh = markNamedPart(makeMesh('hanger_wall_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, 0, L.backPadThick + L.plaqueD * 0.5);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const backTrimGeo = makeRoundedBox(L.plaqueW * 0.80, L.plaqueH * 0.82, L.backPadThick + 0.004 * S, 0.004 * S, 1, smooth);
  const backTrim = makeMesh('hanger_plaque_trim_frame', backTrimGeo, matFoam);
  backTrim.position.set(0, 0, L.backPadThick * 0.5 + 0.001 * S);
  animGroup.add(backTrim);
  backTrimGeo.dispose();

  const keyholeGeo = makeRecessedPanel(0.036 * S, 0.056 * S, 0.009 * S, 0.006 * S, 0.005 * S, 0.002 * S, { upAxis: '-z' });
  const keyhole = makeMesh('hanger_keyhole_recess', keyholeGeo, matSteel);
  keyhole.position.set(0, 0.034 * S, 0.0045 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const padGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.004 * S, 0.003 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`hanger_back_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matFoam);
    pad.position.set(sx * 0.028 * S, -0.054 * S, 0.002 * S);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // --- Wall Mounting Screws, Washers & Brand Decal ---
  const rWasher = 0.0085 * S;
  const rScrew = 0.0052 * S;
  const washerGeo = makeLatheProfile([[0, 0], [rWasher, 0], [rWasher, 0.003 * S], [rScrew, 0.004 * S], [0, 0.004 * S]], 12);
  const screwGeo = makeLatheProfile([[0, 0], [rScrew, 0], [rScrew, 0.003 * S], [rScrew * 0.72, 0.0055 * S], [0, 0.006 * S]], 10);
  for (const [tag, sy] of [['top', 0.044 * S], ['bot', -0.075 * S]]) {
    const washer = makeMesh(`hanger_washer_${tag}`, washerGeo, matBrass);
    washer.rotation.x = Math.PI * 0.5;
    washer.position.set(0, sy, L.plaqueFrontZ + 0.001 * S);
    const screw = makeMesh(`hanger_screw_${tag}`, screwGeo, matSteel);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(0, sy, L.plaqueFrontZ + 0.003 * S);
    animGroup.add(washer, screw);
  }
  washerGeo.dispose(); screwGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_hanger_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AGS PRO', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 72, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('hanger_brand_decal', plaqueMesh, matBrandDecal, [0.072 * S, 0.020 * S], {
    face: '+z',
    offsetUV: [0, -0.052 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Optional Structure Knob: Integrated Upper Pick Holder Caddy ---
  if (hasPickHolder) {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, smooth));
    const pickRail = markNamedPart(makeMesh('hanger_pick_rail', railGeo, matFoam));
    pickRail.position.set(0, 0.070 * S, L.plaqueFrontZ + 0.006 * S);
    animGroup.add(pickRail);
    railGeo.dispose();

    const pickPts = [
      [0, 0.015 * S], [0.011 * S, 0.012 * S], [0.012 * S, 0.002 * S],
      [0, -0.014 * S], [-0.012 * S, 0.002 * S], [-0.011 * S, 0.012 * S]
    ];
    const pickGeo = makeBeveledExtrude(pickPts, 0.0024 * S, 0.0006 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const pickMats = [matPickA, matPickB, matPickC];
    for (const [idx, px] of [[-0.022 * S], [0], [0.022 * S]].map((v, i) => [i, v[0]])) {
      const pickMesh = makeMesh(`hanger_pick_${idx + 1}`, pickGeo, pickMats[idx]);
      pickMesh.position.set(px, 0.078 * S, L.plaqueFrontZ + 0.011 * S);
      pickMesh.rotation.set(-0.18, (idx - 1) * 0.14, (idx - 1) * -0.09 + (rand() - 0.5) * 0.06);
      animGroup.add(pickMesh);
    }
    pickGeo.dispose();
  }

  // --- Secondary: Stamped Steel Center Flange, Hex Bolts & Cantilevered Arm ---
  const flangeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.062 * S, 0.066 * S, 0.014 * S, 0.010 * S, 0.005 * S, 0.003 * S, { upAxis: '+z' }));
  const centerFlange = markNamedPart(makeMesh('hanger_center_flange', flangeGeo, matSteel));
  centerFlange.position.set(0, L.armY, L.plaqueFrontZ + 0.005 * S);
  animGroup.add(centerFlange);
  flangeGeo.dispose();

  const rBolt = 0.0048 * S;
  const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt, 0.0045 * S], [rBolt * 0.7, 0.0055 * S], [0, 0.0055 * S]], 6);
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`hanger_flange_bolt_${boltIdx++}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * 0.021 * S, L.armY + sy * 0.023 * S, L.plaqueFrontZ + 0.011 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, L.armLen + 0.012 * S, 0.006 * S, 2, 2.5));
  const mainArm = markNamedPart(makeMesh('hanger_main_arm', armGeo, matSteel));
  mainArm.position.set(0, L.armY, L.plaqueFrontZ + L.armLen * 0.5 + 0.002 * S);
  animGroup.add(mainArm);
  armGeo.dispose();

  makeStrutBetween(
    'hanger_arm_gusset',
    [0, L.armY - 0.023 * S, L.plaqueFrontZ + 0.007 * S],
    [0, L.armY - 0.004 * S, L.plaqueFrontZ + L.armLen * 0.58],
    [0.0085 * S, 0.0065 * S],
    matSteel,
    { parent: animGroup, embed: 0.006 * S, radialSeg: 10 }
  );

  const collarGeo = makeLatheProfile([
    [0, 0], [0.0145 * S, 0], [0.0165 * S, 0.004 * S], [0.0165 * S, 0.014 * S],
    [0.0145 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const armCollar = makeMesh('hanger_arm_collar', collarGeo, matBrass);
  armCollar.rotation.x = Math.PI * 0.5;
  armCollar.position.set(0, L.armY, L.plaqueFrontZ + L.armLen * 0.70);
  animGroup.add(armCollar);
  collarGeo.dispose();

  // --- Hero Articulation: Auto-Swivel Yoke Hub + Gravity Plunger + Twin Auto-Grip Gates ---
  const yokeSwivelPivot = markNamedPart(mountPivotAtLocal('yoke_swivel_pivot', animGroup, [0, L.armY, L.armTipZ], {
    role: 'yoke_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 22] }
  }));

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.054 * S, 0.042 * S, 0.012 * S, 2, 2.35));
  const yokeHub = markNamedPart(makeMesh('hanger_yoke_hub', hubGeo, matSteel));
  yokeHub.position.set(0, 0, 0.012 * S);
  yokeSwivelPivot.add(yokeHub);
  hubGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.017 * S, 0.0028 * S, 8, 20);
  const ledRing = makeMesh('hanger_led_ring', ledRingGeo, matGlow, false);
  ledRing.position.set(0, 0.002 * S, 0.0325 * S);
  yokeSwivelPivot.add(ledRing);
  ledRingGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.004 * S], [0.011 * S, 0.0065 * S], [0, 0.007 * S]
  ], 16);
  const hubCap = makeMesh('hanger_hub_cap_front', hubCapGeo, matBrass);
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, 0.002 * S, 0.031 * S);
  yokeSwivelPivot.add(hubCap);
  hubCapGeo.dispose();

  // Gravity-actuated vertical plunger carrier (prismatic_slide)
  const plungerPivot = markNamedPart(mountPivotAtLocal('drawer_plunger_pivot', yokeSwivelPivot, [0, 0.016 * S, 0.020 * S], {
    role: 'grip_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.plungerStroke, 0] },
    defaultOpenRatio: 1.0 - openAmount
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', {
    pos: [0, -(1.0 - openAmount) * L.plungerStroke * 0.85, 0]
  });

  const plungerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  const plungerBlock = makeMesh('hanger_plunger_block', plungerGeo, matSteel);
  plungerBlock.position.set(0, 0.008 * S, 0);
  plungerOffset.add(plungerBlock);
  plungerGeo.dispose();

  const cradlePadGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.020 * S, 0.006 * S, 2, 2.3);
  const cradlePad = makeMesh('hanger_cradle_pad_center', cradlePadGeo, matFoam);
  cradlePad.position.set(0, 0.014 * S, 0.016 * S);
  plungerOffset.add(cradlePad);
  cradlePadGeo.dispose();

  // Twin curved yoke arms + SFF foam sleeves + brass knuckles + articulated auto-grip gates
  const rKnuckle = 0.0105 * S;
  const knuckleGeo = makeLatheProfile([
    [0, -0.012 * S], [rKnuckle, -0.012 * S], [rKnuckle * 1.12, -0.008 * S],
    [rKnuckle * 1.12, 0.008 * S], [rKnuckle, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const gateBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateLen, 0.015 * S, 0.013 * S, 0.0045 * S, 2, 2.4));
  const gatePadGeo = makeRoundedBox(L.gateLen * 0.82, 0.012 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  const gateTipGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armCurve = [
      [sgn * 0.016 * S, -0.002 * S, 0.012 * S],
      [sgn * 0.038 * S, -0.004 * S, 0.032 * S],
      [sgn * L.yokeHalfW, -0.002 * S, 0.066 * S],
      [sgn * L.yokeHalfW, 0.002 * S, L.yokeTipZ]
    ];
    const yokeArmGeo = makeTaperedTube(armCurve, 0.0068 * S, 16, 10, { capEnds: true });
    const yokeArm = markNamedPart(makeMesh(`hanger_yoke_arm_${tag}`, yokeArmGeo, matSteel));
    yokeSwivelPivot.add(yokeArm);
    yokeArmGeo.dispose();

    const sleeveCurve = [
      [sgn * 0.032 * S, -0.0035 * S, 0.026 * S],
      [sgn * 0.044 * S, -0.003 * S, 0.046 * S],
      [sgn * L.yokeHalfW, -0.001 * S, 0.072 * S],
      [sgn * L.yokeHalfW, 0.001 * S, L.yokeTipZ - 0.011 * S]
    ];
    const sleeveGeo = makeTaperedTube(sleeveCurve, [0.0115 * S, 0.0130 * S, 0.0130 * S, 0.0115 * S], 14, 12, { capEnds: true });
    const sleeve = markNamedPart(makeMesh(`hanger_foam_sleeve_${tag}`, sleeveGeo, matFoam));
    yokeSwivelPivot.add(sleeve);
    sleeveGeo.dispose();

    const knuckle = makeMesh(`hanger_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.position.set(sgn * L.yokeHalfW, 0.002 * S, L.yokeTipZ);
    yokeSwivelPivot.add(knuckle);

    const gatePivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, yokeSwivelPivot, [sgn * L.yokeHalfW, 0.002 * S, L.yokeTipZ], {
      role: `grip_gate_${tag}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 95] } : { y: [-95, 0] },
      defaultOpenRatio: openAmount
    }));
    const gateOff = makeOffsetGroup(gatePivot, `gate_${tag}_open_offset`, {
      rot: [0, sgn * openAmount * 1.48, 0]
    });

    const gateArm = markNamedPart(makeMesh(`hanger_gate_arm_${tag}`, gateBodyGeo, matSteel));
    gateArm.position.set(-sgn * L.gateLen * 0.5, 0, 0);
    const gatePad = makeMesh(`hanger_gate_pad_${tag}`, gatePadGeo, matFoam);
    gatePad.position.set(-sgn * L.gateLen * 0.48, 0, -0.0055 * S);
    const gateTip = makeMesh(`hanger_gate_tip_${tag}`, gateTipGeo, matBrass);
    gateTip.position.set(-sgn * L.gateLen, 0, 0);
    gateOff.add(gateArm, gatePad, gateTip);
  }
  knuckleGeo.dispose(); gateBodyGeo.dispose(); gatePadGeo.dispose(); gateTipGeo.dispose();

  // --- Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', yokeSwivelPivot, [0, 0.004 * S, 0.068 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.plaqueH * 0.50, L.backPadThick + L.plaqueD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_guitar_hanger',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}