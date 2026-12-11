// Asset: wall_guitar_hook | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Wall-mounted auto-grip guitar hanger with hardwood plaque, brushed metal collar, padded yoke, and optional pick shelf.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Pivot: wall-back | Align: wall-back

export const meta = {
  id: 'wall_guitar_hook',
  name: 'Wall-Mounted Guitar Hook',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_fixture', 'instrument_holder', 'auto_grip_yoke', 'customizable_colorway'],
  sceneTags: ['music', 'guitar', 'hook', 'hanger', 'studio', 'stage', 'wall_mount', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Cradle center inside the padded U-yoke for hanging a guitar headstock and neck',
    top_stack: 'Upper plaque ledge or pick shelf for storing picks, a clip-on tuner, or a capo'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'maple_chrome', 'ebony_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.10,
      max: 0.20,
      step: 0.02
    },
    hasPickShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Studio Hook',
      values: { colorway: 'walnut_brass', accentColor: '', armReach: 0.14, hasPickShelf: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Maple Hanger',
      values: { colorway: 'maple_chrome', accentColor: '', armReach: 0.10, hasPickShelf: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Stage Yoke (Open)',
      values: { colorway: 'ebony_stage', accentColor: '', armReach: 0.20, hasPickShelf: true, openAmount: 1.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Backlit Gallery Mount',
      values: { colorway: 'ebony_stage', accentColor: '#00E5FF', armReach: 0.16, hasPickShelf: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Deep-Body Acoustic Hook',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', armReach: 0.18, hasPickShelf: false, openAmount: 0.8, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'acoustic_guitar_stand',
    'studio_amplifier_cab',
    'pedalboard_fx_rack',
    'condenser_mic_boom'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'maple_chrome', 'ebony_stage'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.10, 0.20, 0.14);
  const hasPickShelf = options.hasPickShelf !== undefined ? Boolean(options.hasPickShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, hasPickShelf, openAmount, nightMode, scale: S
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
    walnut_brass: { wood: '#7C4F2B', metal: '#363C46', brass: '#D4A24C', rubber: '#282C33', pick: '#C93B4B', glow: '#FF9E2C' },
    maple_chrome: { wood: '#D7B584', metal: '#4B5360', brass: '#C2CDD8', rubber: '#323741', pick: '#2F6FD6', glow: '#FFF2A6' },
    ebony_stage:  { wood: '#343038', metal: '#242830', brass: '#E2B44F', rubber: '#1F2228', pick: '#3B8C5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plaqueW = 0.136 * S;
  const plaqueH = 0.228 * S;
  const plaqueD = 0.028 * S;
  const backPadD = 0.004 * S;
  const zFront = backPadD + plaqueD;
  const reach = armReach * S;
  const yokeY = 0.010 * S;
  const zHub = zFront + reach;
  const yokeHalfW = 0.039 * S;
  const yokeLen = 0.088 * S;
  const zTip = zHub + yokeLen;
  const tipLiftY = 0.022 * S;
  const gateLen = 0.032 * S;
  const shelfY = plaqueH * 0.41;
  const shelfD = 0.052 * S;

  const L = strictLayout({
    S, plaqueW, plaqueH, plaqueD, backPadD, zFront,
    reach, yokeY, zHub, yokeHalfW, yokeLen, zTip, tipLiftY,
    gateLen, shelfY, shelfD, hasPickShelf, openAmount
  });

  const matWood = makeMat('mat_hook_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_hook_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_hook_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_hook_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPick = makeMat('mat_hook_pick', 'cloth_accent', {
    color: pal.pick,
    roughness: 0.36,
    metalness: 0.06
  });
  const matGlow = makeMat('mat_hook_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hook_wood) matByName.mat_hook_wood.color.set(p.wood);
    if (matByName.mat_hook_metal) matByName.mat_hook_metal.color.set(p.metal);
    if (matByName.mat_hook_brass) matByName.mat_hook_brass.color.set(p.brass);
    if (matByName.mat_hook_rubber) matByName.mat_hook_rubber.color.set(p.rubber);
    if (matByName.mat_hook_pick) matByName.mat_hook_pick.color.set(p.pick);
    if (matByName.mat_hook_glow) {
      matByName.mat_hook_glow.color.set(g);
      setDayEmissive(matByName.mat_hook_glow, g, 0.15);
      setNightEmissive(matByName.mat_hook_glow, g, 1.45);
    }
  });

  const plaquePts = [
    [-L.plaqueW * 0.48,  L.plaqueH * 0.45],
    [0,                  L.plaqueH * 0.50],
    [ L.plaqueW * 0.48,  L.plaqueH * 0.45],
    [ L.plaqueW * 0.44, -L.plaqueH * 0.22],
    [ L.plaqueW * 0.28, -L.plaqueH * 0.46],
    [0,                 -L.plaqueH * 0.50],
    [-L.plaqueW * 0.28, -L.plaqueH * 0.46],
    [-L.plaqueW * 0.44, -L.plaqueH * 0.22]
  ];
  const plaqueGeo = makeBeveledExtrude(plaquePts, L.plaqueD, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.016 * S,
    cornerSegments: 4,
    bevelSegments: 2,
    smoothBevel: true
  });
  const plaqueMesh = markNamedPart(makeMesh('guitar_hook_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, 0, L.backPadD + L.plaqueD * 0.5);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(L.plaqueW * 0.54, L.plaqueH * 0.58, 0.008 * S, 0.010 * S, 0.004 * S, 0.002 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('rear_mount_plate', rearPlateGeo, matMetal));
  rearPlate.position.set(0, 0, L.backPadD + 0.001 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const keyholeGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.004 * S], [0.007 * S, 0.005 * S], [0, 0.005 * S]], 10);
  for (const [kTag, ky] of [['top', L.plaqueH * 0.20], ['bot', -L.plaqueH * 0.20]]) {
    const kh = makeMesh(`rear_keyhole_${kTag}`, keyholeGeo, matBrass);
    kh.rotation.x = -Math.PI * 0.5;
    kh.position.set(0, ky, L.backPadD + 0.001 * S);
    animGroup.add(kh);
  }
  keyholeGeo.dispose();

  const bumperGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bump = makeMesh(`rear_bumper_${tag}`, bumperGeo, matRubber);
      bump.position.set(sx * L.plaqueW * 0.34, sy * L.plaqueH * 0.34, 0.003 * S);
      animGroup.add(bump);
    }
  }
  bumperGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.094 * S, 0.012 * S, 0.010 * S, 2, 2.5));
  const flangeMesh = markNamedPart(makeMesh('front_flange_plate', flangeGeo, matMetal));
  flangeMesh.position.set(0, L.yokeY, L.zFront + 0.004 * S);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.004 * S], [0.0055 * S, 0.007 * S], [0, 0.0075 * S]
  ], 8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bolt = makeMesh(`flange_bolt_${tag}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * 0.024 * S, L.yokeY + sy * 0.034 * S, L.zFront + 0.009 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const haloMesh = makeMesh('stem_led_halo', new THREE.TorusGeometry(0.023 * S, 0.0032 * S, 8, 20), matGlow, false);
  haloMesh.position.set(0, L.yokeY, L.zFront + 0.011 * S);
  animGroup.add(haloMesh);

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.008 * S],
    [0.017 * S, 0.013 * S],
    [0.017 * S, 0.026 * S],
    [0.014 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 14));
  const collarMesh = markNamedPart(makeMesh('stem_mount_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.yokeY, L.zFront + 0.006 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const matCrest = makeCanvasDecal('mat_hook_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO', w * 0.5, h * 0.46, w * 0.58);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SERIES', w * 0.5, h * 0.64, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25, clipCircle: true });

  mountSurfaceDecal('plaque_crest_decal', plaqueMesh, matCrest, [0.038 * S, 0.038 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.062 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const stemLen = L.reach - 0.014 * S;
  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.010 * S, stemLen * 0.82],
    [0.012 * S, stemLen],
    [0, stemLen]
  ], 12);
  const stemMesh = markNamedPart(makeMesh('stem_extension_bar', stemGeo, matMetal));
  stemMesh.rotation.x = Math.PI * 0.5;
  stemMesh.position.set(0, L.yokeY, L.zFront + 0.022 * S);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.044 * S, 0.010 * S, 2, 2.4));
  const hubMesh = markNamedPart(makeMesh('yoke_swivel_hub', hubGeo, matMetal));
  hubMesh.position.set(0, L.yokeY, L.zHub);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.006 * S], [0.012 * S, 0.010 * S], [0, 0.010 * S]
  ], 12));
  const hubTopCap = makeMesh('yoke_hub_top_cap', hubCapGeo, matBrass);
  hubTopCap.position.set(0, L.yokeY + 0.017 * S, L.zHub);
  const hubBotNut = makeMesh('yoke_hub_bot_nut', hubCapGeo, matBrass);
  hubBotNut.rotation.x = Math.PI;
  hubBotNut.position.set(0, L.yokeY - 0.017 * S, L.zHub);
  animGroup.add(hubTopCap, hubBotNut);
  hubCapGeo.dispose();

  const saddleGeo = makeRoundedBox(0.046 * S, 0.024 * S, 0.020 * S, 0.007 * S, 2, 2.3);
  const saddleMesh = markNamedPart(makeMesh('yoke_neck_saddle', saddleGeo, matRubber));
  saddleMesh.position.set(0, L.yokeY + 0.002 * S, L.zHub + 0.022 * S);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const yokeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.009 * S], [0.009 * S, 0.011 * S], [0, 0.011 * S]
  ], 10));
  const tipCapGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const knuckleGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.018 * S, 10);

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const corePts = [
      [sgn * 0.016 * S, L.yokeY, L.zHub],
      [sgn * L.yokeHalfW, L.yokeY, L.zHub + 0.014 * S],
      [sgn * L.yokeHalfW, L.yokeY + 0.002 * S, L.zHub + L.yokeLen * 0.62],
      [sgn * L.yokeHalfW, L.yokeY + L.tipLiftY, L.zTip]
    ];
    const coreGeo = makeTaperedTube(corePts, [0.0065 * S, 0.0062 * S, 0.0058 * S, 0.0055 * S], 14, 10, { capEnds: true });
    const coreMesh = makeMesh(`yoke_core_${tag}`, coreGeo, matMetal);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const sleevePts = [
      [sgn * L.yokeHalfW, L.yokeY, L.zHub + 0.018 * S],
      [sgn * L.yokeHalfW, L.yokeY + 0.002 * S, L.zHub + L.yokeLen * 0.62],
      [sgn * L.yokeHalfW, L.yokeY + L.tipLiftY, L.zTip - 0.004 * S]
    ];
    const sleeveGeo = makeTaperedTube(sleevePts, [0.0115 * S, 0.0120 * S, 0.0110 * S], 14, 12, { capEnds: true });
    const sleeveMesh = markNamedPart(makeMesh(`yoke_sleeve_${tag}`, sleeveGeo, matRubber));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const yCol = makeMesh(`yoke_collar_${tag}`, yokeCollarGeo, matBrass);
    yCol.rotation.x = Math.PI * 0.5;
    yCol.position.set(sgn * L.yokeHalfW, L.yokeY, L.zHub + 0.012 * S);
    animGroup.add(yCol);

    const tipCap = makeMesh(`yoke_tip_cap_${tag}`, tipCapGeo, matBrass);
    tipCap.position.set(sgn * L.yokeHalfW, L.yokeY + L.tipLiftY, L.zTip);
    animGroup.add(tipCap);

    const gatePivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.yokeHalfW, L.yokeY + L.tipLiftY, L.zTip - 0.002 * S], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 85] } : { y: [-85, 0] },
      defaultOpenRatio: openAmount
    }));

    const gateOpenRad = (sgn > 0 ? 1 : -1) * openAmount * 1.35;
    const gateOffset = makeOffsetGroup(gatePivot, `door_${tag}_offset`, { rot: [0, gateOpenRad, 0] });

    const knuckle = makeMesh(`gate_knuckle_${tag}`, knuckleGeo, matBrass);
    gateOffset.add(knuckle);

    const gateArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateLen, 0.011 * S, 0.009 * S, 0.003 * S, 1, 2.5));
    const gateArm = makeMesh(`gate_arm_${tag}`, gateArmGeo, matMetal);
    gateArm.position.set(-sgn * L.gateLen * 0.5, 0, 0);
    gateOffset.add(gateArm);
    gateArmGeo.dispose();

    const gatePadGeo = makeRoundedBox(L.gateLen * 0.72, 0.014 * S, 0.013 * S, 0.004 * S, 1, 2.3);
    const gatePad = makeMesh(`gate_pad_${tag}`, gatePadGeo, matRubber);
    gatePad.position.set(-sgn * L.gateLen * 0.62, 0, 0);
    gateOffset.add(gatePad);
    gatePadGeo.dispose();
  }
  yokeCollarGeo.dispose();
  tipCapGeo.dispose();
  knuckleGeo.dispose();

  if (L.hasPickShelf) {
    const shelfGeo = makeRecessedPanel(L.plaqueW * 0.86, 0.020 * S, L.shelfD, 0.009 * S, 0.009 * S, 0.003 * S, { upAxis: '+y' });
    const shelfMesh = markNamedPart(makeMesh('pick_shelf_ledge', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, L.zFront + L.shelfD * 0.5 - 0.004 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.plaqueW * 0.64, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const ledStrip = makeMesh('shelf_under_led', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, L.shelfY - 0.011 * S, L.zFront + 0.010 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `shelf_corbel_${sTag}`,
        [sx * L.plaqueW * 0.32, L.shelfY - 0.028 * S, L.zFront - 0.002 * S],
        [sx * L.plaqueW * 0.32, L.shelfY - 0.008 * S, L.zFront + L.shelfD * 0.68],
        0.0045 * S,
        matBrass,
        { parent: animGroup, embed: 0.004 * S }
      );
    }

    const pickPts = [
      [0, -0.014 * S],
      [0.011 * S, 0.004 * S],
      [0.008 * S, 0.013 * S],
      [0, 0.015 * S],
      [-0.008 * S, 0.013 * S],
      [-0.011 * S, 0.004 * S]
    ];
    const pickGeo = makeBeveledExtrude(pickPts, 0.0026 * S, 0.0008 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const pickSlots = [
      { id: 1, x: -0.028 * S, z: L.zFront + 0.020 * S, mat: matPick },
      { id: 2, x:  0.000 * S, z: L.zFront + 0.024 * S, mat: matBrass },
      { id: 3, x:  0.028 * S, z: L.zFront + 0.020 * S, mat: matPick }
    ];
    for (const ps of pickSlots) {
      const pMesh = makeMesh(`guitar_pick_${ps.id}`, pickGeo, ps.mat);
      pMesh.position.set(ps.x, L.shelfY + 0.013 * S, ps.z);
      pMesh.rotation.set(-0.22 + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.08);
      animGroup.add(pMesh);
    }
    pickGeo.dispose();

    const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.009 * S, 0],
      [0.006 * S, 0.014 * S],
      [0.010 * S, 0.022 * S],
      [0.008 * S, 0.026 * S],
      [0, 0.027 * S]
    ], 10));
    const pegMesh = markNamedPart(makeMesh('lower_cable_peg', pegGeo, matBrass));
    pegMesh.rotation.x = Math.PI * 0.5;
    pegMesh.position.set(0, -L.plaqueH * 0.37, L.zFront - 0.004 * S);
    animGroup.add(pegMesh);
    pegGeo.dispose();
  }

  addSocket('slot_1', animGroup, [0, L.yokeY + 0.008 * S, L.zHub + L.yokeLen * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket(
    'top_stack',
    animGroup,
    [0, L.hasPickShelf ? L.shelfY + 0.010 * S : L.plaqueH * 0.50, L.hasPickShelf ? L.zFront + L.shelfD * 0.50 : L.backPadD + L.plaqueD * 0.5],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_guitar_hook',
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