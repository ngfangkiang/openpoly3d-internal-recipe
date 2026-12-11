// Asset: scaling_ladder_hooks | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized oak-and-iron siege scaling ladder with articulated battlement grapple hooks, ratchet lock lever, and optional signal lantern + rope coil.

export const meta = {
  id: 'scaling_ladder_hooks',
  name: 'Scaling Ladder with Hooks',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_prop', 'articulated_hooks', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'ladder', 'hooks', 'medieval', 'climbing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the iron yoke crossbeam for banners, torches, or small props',
    slot_1: 'Upper iron lantern bracket hook for hanging lanterns or pouches',
    slot_2: 'Mid-rail iron peg for hanging rope coils or climbing gear',
    slot_3: 'Base cross-brace anchor for ground wedges or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_oak',
      options: ['siege_oak', 'ironclad_bastion', 'gilded_raider']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.80,
      max: 3.00,
      step: 0.15
    },
    rungCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 4,
      max: 7,
      step: 1
    },
    hasLanternAndCoil: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Siege Oak Scaling Ladder',
      values: { colorway: 'siege_oak', accentColor: '', ladderHeight: 2.35, rungCount: 5, hasLanternAndCoil: true, openAmount: 1.0, nightMode: false }
    },
    compact_min: {
      label: 'Short Assault Ladder',
      values: { colorway: 'ironclad_bastion', accentColor: '', ladderHeight: 1.80, rungCount: 4, hasLanternAndCoil: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Bastion Scaling Ladder',
      values: { colorway: 'gilded_raider', accentColor: '', ladderHeight: 3.00, rungCount: 7, hasLanternAndCoil: true, openAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Raid Signal Ladder',
      values: { colorway: 'ironclad_bastion', accentColor: '#00E5FF', ladderHeight: 2.50, rungCount: 6, hasLanternAndCoil: true, openAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Stowed Siege Ladder',
      values: { colorway: 'gilded_raider', accentColor: '#FF9E2C', ladderHeight: 2.20, rungCount: 5, hasLanternAndCoil: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_siege_barricade',
    'iron_grappling_hook',
    'dungeon_brazier_stand',
    'fortress_wall_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_oak', 'ironclad_bastion', 'gilded_raider'], 'siege_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 1.80, 3.00, 2.35);
  const rungCount = clampInt(options.rungCount, 4, 7, 5);
  const hasLanternAndCoil = options.hasLanternAndCoil !== undefined ? Boolean(options.hasLanternAndCoil) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, rungCount, hasLanternAndCoil, openAmount, nightMode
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
    siege_oak:        { wood: '#8E5C34', iron: '#3A414A', brass: '#D4A24C', rope: '#C8AE7D', leather: '#5A3A22', grip: '#C93B4B', glow: '#FF9E2C' },
    ironclad_bastion: { wood: '#5A4738', iron: '#2F3640', brass: '#9AA5B4', rope: '#B0A48E', leather: '#3F2D21', grip: '#2F6FD6', glow: '#00E5FF' },
    gilded_raider:    { wood: '#6E3F24', iron: '#443832', brass: '#E6B84C', rope: '#D6BA82', leather: '#542E1B', grip: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const railHalfSpan = 0.28;
  const railW = 0.082;
  const railD = 0.105;
  const shoeH = 0.14;
  const yokeY = ladderHeight - 0.14;
  const yokeW = railHalfSpan * 2 + railW + 0.04;
  const yokeH = 0.115;
  const yokeD = railD + 0.028;
  const hookPivotY = ladderHeight + 0.02;
  const rungStartY = 0.34;
  const rungEndY = yokeY - 0.24;
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const L = strictLayout({
    ladderHeight,
    rungCount,
    hasLanternAndCoil,
    railHalfSpan,
    railW,
    railD,
    shoeH,
    yokeY,
    yokeW,
    yokeH,
    yokeD,
    hookPivotY,
    rungStartY,
    rungEndY,
    smoothVal
  });

  const matWood = makeMat('mat_ladder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_ladder_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_ladder_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matGrip = makeMat('mat_ladder_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_ladder_glass', 'glass_clear', {
    color: '#A9E2F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_ladder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ladder_wood) matByName.mat_ladder_wood.color.set(p.wood);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_rope) matByName.mat_ladder_rope.color.set(p.rope);
    if (matByName.mat_ladder_leather) matByName.mat_ladder_leather.color.set(p.leather);
    if (matByName.mat_ladder_grip) matByName.mat_ladder_grip.color.set(p.grip);
    if (matByName.mat_ladder_glow) {
      matByName.mat_ladder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ladder_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_ladder_glow, gHex, 1.45);
    }
  });

  const stileGeo = makeRoundedBox(L.railW, L.ladderHeight - 0.04, L.railD, 0.015, { segments: 2, smoothness: L.smoothVal, taper: 0.94 });
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.032, L.shoeH, L.railD + 0.036, 0.014, { segments: 2, smoothness: 2.5, taper: 0.90 }));
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022, 0], [0.022, 0], [0.014, 0.048], [0, 0.072], [-0.014, 0.048]],
    0.024, 0.005, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const spliceBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.022, 0.085, L.railD + 0.022, 0.010, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const clevisCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.13, 0.125, 0.007, 1, 2.6));
  const hingePinGeo = makeLatheProfile(
    [[0, -0.068], [0.024, -0.068], [0.024, -0.056], [0.017, -0.056], [0.017, 0.056], [0.024, 0.056], [0.024, 0.068], [0, 0.068]],
    12
  );

  const hookPts = [
    [0.034, -0.026],
    [0.034, 0.058],
    [0.014, 0.148],
    [-0.046, 0.228],
    [-0.142, 0.268],
    [-0.262, 0.246],
    [-0.344, 0.164],
    [-0.376, 0.034],
    [-0.354, -0.106],
    [-0.312, -0.164],
    [-0.272, -0.088],
    [-0.292, -0.016],
    [-0.280, 0.092],
    [-0.222, 0.158],
    [-0.132, 0.172],
    [-0.056, 0.118],
    [-0.032, 0.040],
    [-0.034, -0.026]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hookPts, 0.044, 0.008, {
    axis: 'x', cornerRadius: 0.008, bevelSegments: 2
  }));
  const hookSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.035, 0.195], [-0.142, 0.278], [-0.268, 0.256], [-0.352, 0.172], [-0.332, 0.148], [-0.254, 0.222], [-0.142, 0.242], [-0.052, 0.178]],
    0.058, 0.006, { axis: 'x', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const hookCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, 0.064, 0.078, 0.010, 1, 2.6));

  const hookFoldRad = (1.0 - openAmount) * 1.38;

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const xRail = sx * L.railHalfSpan;
    const stile = markNamedPart(makeMesh(`ladder_stile_${sideTag}`, stileGeo, matWood));
    stile.position.set(xRail, (L.ladderHeight - 0.04) * 0.5 + 0.03, 0);
    animGroup.add(stile);

    const shoe = markNamedPart(makeMesh(`ladder_iron_shoe_${sideTag}`, shoeGeo, matIron));
    shoe.position.set(xRail, L.shoeH * 0.5, 0);
    animGroup.add(shoe);

    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`shoe_cleat_${sideTag}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matBrass);
      cleat.position.set(xRail, 0.018, sz * (L.railD * 0.5 + 0.018));
      cleat.rotation.x = sz * 0.22;
      animGroup.add(cleat);
    }

    const midBand = makeMesh(`stile_splice_band_${sideTag}`, spliceBandGeo, matIron);
    midBand.position.set(xRail, L.ladderHeight * 0.5, 0);
    animGroup.add(midBand);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`splice_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(xRail, L.ladderHeight * 0.5, sz * (L.railD * 0.5 + 0.013));
      animGroup.add(riv);
    }

    for (const csx of [-1, 1]) {
      const cheek = makeMesh(`clevis_cheek_${sideTag}_${csx > 0 ? 'o' : 'i'}`, clevisCheekGeo, matIron);
      cheek.position.set(xRail + csx * 0.044, L.hookPivotY - 0.015, 0);
      animGroup.add(cheek);
    }

    const pin = makeMesh(`hook_hinge_pin_${sideTag}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(xRail, L.hookPivotY, 0);
    animGroup.add(pin);

    const hookPivot = markNamedPart(mountPivotAtLocal(`hook_${sideTag}_pivot`, animGroup, [xRail, L.hookPivotY, 0], {
      role: 'grapple_hook_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-8, 88] },
      defaultOpenRatio: openAmount
    }));
    const hookOffset = makeOffsetGroup(hookPivot, `hook_${sideTag}_offset`, { rot: [hookFoldRad, 0, 0] });

    const hookBlade = markNamedPart(makeMesh(`grapple_hook_${sideTag}`, hookGeo, matIron));
    hookOffset.add(hookBlade);

    const hookSpine = makeMesh(`grapple_hook_spine_${sideTag}`, hookSpineGeo, matBrass);
    hookOffset.add(hookSpine);

    const hookCollar = makeMesh(`grapple_hook_collar_${sideTag}`, hookCollarGeo, matIron);
    hookCollar.position.set(0, 0.01, 0);
    hookOffset.add(hookCollar);

    for (const rsz of [-1, 1]) {
      const hRiv = makeMesh(`hook_rivet_${sideTag}_${rsz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      hRiv.position.set(sx * 0.032, 0.015, rsz * 0.022);
      hookOffset.add(hRiv);
    }

    for (const [stIdx, stFrac] of [[1, 0.24], [2, 0.62]]) {
      const ySt = L.ladderHeight * stFrac;
      const bumperZ = -(L.railD * 0.5 + 0.14);
      makeStrutBetween(
        `standoff_upper_${sideTag}_${stIdx}`,
        [xRail, ySt + 0.075, -L.railD * 0.36],
        [xRail, ySt, bumperZ + 0.015],
        [0.014, 0.012],
        matIron,
        { embed: 0.014, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `standoff_lower_${sideTag}_${stIdx}`,
        [xRail, ySt - 0.095, -L.railD * 0.36],
        [xRail, ySt, bumperZ + 0.015],
        [0.014, 0.012],
        matIron,
        { embed: 0.014, radialSeg: 8, parent: animGroup }
      );
      const padGeo = makeRoundedBox(0.068, 0.088, 0.036, 0.010, 1, 2.4);
      const pad = makeMesh(`standoff_pad_${sideTag}_${stIdx}`, padGeo, matLeather);
      pad.position.set(xRail, ySt, bumperZ);
      animGroup.add(pad);
      padGeo.dispose();
    }
  }

  stileGeo.dispose();
  shoeGeo.dispose();
  cleatGeo.dispose();
  spliceBandGeo.dispose();
  clevisCheekGeo.dispose();
  hingePinGeo.dispose();
  hookGeo.dispose();
  hookSpineGeo.dispose();
  hookCollarGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.016, { segments: 2, smoothness: 2.5 }));
  const yokeMesh = markNamedPart(makeMesh('ladder_top_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, L.yokeY, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11, 0], [0, -0.13]],
    0.022, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const gusset = makeMesh(`yoke_gusset_${sideTag}`, gussetGeo, matBrass);
    gusset.position.set(sx * (L.railHalfSpan - L.railW * 0.5 + 0.006), L.yokeY - L.yokeH * 0.44, 0);
    if (sx > 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_ladder_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIEGE IV', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.32 });

  mountSurfaceDecal('yoke_front_plaque', yokeMesh, matPlaqueDecal, [0.24, 0.082], {
    face: '+z',
    offsetUV: [-0.075, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.145, L.yokeY, L.yokeD * 0.5 + 0.012], {
    role: 'hook_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 25] },
    defaultOpenRatio: openAmount
  }));

  const ratchetPts = makeCogPoints(10, 0.044, 0.032, 0.48);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.022, 0.004, {
    axis: 'x', bevelSegments: 1
  }));
  const ratchetMesh = markNamedPart(makeMesh('lever_ratchet_wheel', ratchetGeo, matBrass));
  ratchetMesh.position.set(0.145, L.yokeY, L.yokeD * 0.5 + 0.010);
  animGroup.add(ratchetMesh);
  ratchetGeo.dispose();

  const leverAngle = 0.32 - openAmount * 1.10;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [leverAngle, 0, 0] });
  makeStrutBetween('lever_arm', [0, 0, 0], [0, 0.145, 0.052], [0.011, 0.009], matIron, {
    embed: 0.010, radialSeg: 8, parent: leverOffset
  });
  const knobGeo = makeLatheProfile(
    [[0, -0.026], [0.018, -0.022], [0.026, 0], [0.022, 0.022], [0, 0.028]],
    12
  );
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', knobGeo, matGrip));
  leverKnob.position.set(0, 0.155, 0.056);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  const statusGem = makeMesh('lever_status_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018, 0))), matGlow, false);
  statusGem.position.set(0.145, L.yokeY + 0.068, L.yokeD * 0.5 + 0.004);
  animGroup.add(statusGem);

  const rungSpan = L.railHalfSpan * 2 - 0.01;
  const rungGeo = makeRoundedBox(rungSpan, 0.048, 0.062, 0.012, { segments: 2, smoothness: 2.2 });
  const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.072, 0.076, 0.005, 1, 2.6));
  const lashPts = [];
  for (let k = 0; k < 12; k++) {
    const ang = (k / 12) * Math.PI * 2;
    lashPts.push([0, Math.cos(ang) * 0.040, Math.sin(ang) * 0.048]);
  }
  const lashGeo = makeTaperedTube(lashPts, 0.012, { tubularSeg: 14, radialSeg: 7, closed: true, profile: 'round' });

  for (let i = 0; i < L.rungCount; i++) {
    const t = L.rungCount > 1 ? i / (L.rungCount - 1) : 0.5;
    const yRung = L.rungStartY + t * (L.rungEndY - L.rungStartY);
    const tiltZ = (rand() - 0.5) * 0.032;

    const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matWood);
    rung.position.set(0, yRung, 0);
    rung.rotation.z = tiltZ;
    animGroup.add(rung);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const lash = makeMesh(`rung_lashing_${i + 1}_${sideTag}`, lashGeo, matRope);
      lash.position.set(sx * (L.railHalfSpan - L.railW * 0.5 - 0.016), yRung, 0);
      animGroup.add(lash);

      const plate = makeMesh(`rung_tie_plate_${i + 1}_${sideTag}`, tiePlateGeo, matIron);
      plate.position.set(sx * (L.railHalfSpan + L.railW * 0.5 + 0.003), yRung, 0);
      animGroup.add(plate);

      const rRiv = makeMesh(`rung_rivet_${i + 1}_${sideTag}`, rivetGeo, matBrass);
      rRiv.position.set(sx * (L.railHalfSpan + L.railW * 0.5 + 0.012), yRung, 0);
      animGroup.add(rRiv);
    }
  }
  rungGeo.dispose();
  tiePlateGeo.dispose();
  lashGeo.dispose();

  makeStrutBetween(
    'base_cross_brace_a',
    [-L.railHalfSpan + 0.02, 0.14, -0.018],
    [L.railHalfSpan - 0.02, L.rungStartY - 0.02, -0.018],
    [0.011, 0.011],
    matIron,
    { embed: 0.014, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'base_cross_brace_b',
    [L.railHalfSpan - 0.02, 0.14, 0.018],
    [-L.railHalfSpan + 0.02, L.rungStartY - 0.02, 0.018],
    [0.011, 0.011],
    matIron,
    { embed: 0.014, radialSeg: 8, parent: animGroup }
  );

  const lanternY = L.yokeY - 0.30;
  const lanternX = L.railHalfSpan + L.railW * 0.5 + 0.15;
  const coilY = L.ladderHeight * 0.46;
  const coilX = -(L.railHalfSpan + L.railW * 0.5 + 0.085);

  if (L.hasLanternAndCoil) {
    makeStrutBetween(
      'lantern_crane_arm',
      [L.railHalfSpan + 0.01, lanternY + 0.12, 0],
      [lanternX, lanternY + 0.12, 0],
      [0.013, 0.010],
      matIron,
      { embed: 0.016, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_crane_brace',
      [L.railHalfSpan + 0.01, lanternY + 0.01, 0],
      [lanternX - 0.04, lanternY + 0.12, 0],
      [0.010, 0.009],
      matIron,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_hang_link',
      [lanternX, lanternY + 0.12, 0],
      [lanternX, lanternY + 0.055, 0],
      [0.007, 0.007],
      matBrass,
      { embed: 0.010, radialSeg: 6, parent: animGroup }
    );

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0.068], [0.020, 0.058], [0.058, 0.022], [0.072, 0.004], [0.064, -0.006], [0, -0.006]],
      6
    ));
    const lanCap = markNamedPart(makeMesh('signal_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanternX, lanternY, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, -0.145], [0.058, -0.145], [0.068, -0.126], [0.060, -0.114], [0, -0.114]],
      6
    ));
    const lanBase = makeMesh('signal_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanternX, lanternY, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.050, 0.046, 0.116, 6);
    const lanGlass = makeMesh('signal_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanternX, lanternY - 0.058, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028, 0)));
    const lanFlame = markNamedPart(makeMesh('signal_lantern_core', flameGeo, matGlow, false));
    lanFlame.scale.set(0.85, 1.35, 0.85);
    lanFlame.position.set(lanternX, lanternY - 0.062, 0);
    animGroup.add(lanFlame);
    flameGeo.dispose();

    for (let c = 0; c < 3; c++) {
      const ca = (c / 3) * Math.PI * 2 + 0.35;
      const cx = lanternX + Math.cos(ca) * 0.056;
      const cz = Math.sin(ca) * 0.056;
      makeStrutBetween(
        `lantern_cage_bar_${c + 1}`,
        [cx, lanternY, cz],
        [cx, lanternY - 0.122, cz],
        [0.006, 0.006],
        matIron,
        { embed: 0.008, radialSeg: 6, parent: animGroup }
      );
    }

    makeStrutBetween(
      'rope_coil_peg',
      [-L.railHalfSpan - 0.01, coilY + 0.08, 0],
      [coilX - 0.04, coilY + 0.10, 0],
      [0.014, 0.011],
      matIron,
      { embed: 0.016, radialSeg: 8, parent: animGroup }
    );

    const coilPts = [];
    for (let k = 0; k < 16; k++) {
      const ang = (k / 16) * Math.PI * 2;
      coilPts.push([0, Math.cos(ang) * 0.115, Math.sin(ang) * 0.078]);
    }
    const coilLoopGeo = makeTaperedTube(coilPts, 0.018, { tubularSeg: 20, radialSeg: 8, closed: true, profile: 'round' });
    for (let ci = 0; ci < 3; ci++) {
      const loop = makeMesh(`climbing_rope_loop_${ci + 1}`, coilLoopGeo, matRope);
      loop.position.set(coilX + (ci - 1) * 0.026, coilY - 0.015, 0);
      loop.rotation.y = (ci - 1) * 0.08;
      animGroup.add(loop);
    }
    coilLoopGeo.dispose();

    const cinchGeo = makeRoundedBox(0.088, 0.036, 0.044, 0.008, 1, 2.4);
    const cinch = markNamedPart(makeMesh('rope_coil_cinch', cinchGeo, matLeather));
    cinch.position.set(coilX, coilY + 0.088, 0);
    animGroup.add(cinch);
    cinchGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.yokeY + L.yokeH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [lanternX, lanternY + 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [coilX, coilY + 0.08, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [0, 0.18, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ladder_frame',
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