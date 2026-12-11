// Asset: mobile_wooden_mantlet | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wheeled medieval timber siege shield with twin hinged embrasure shutters, slanted arrow-deflecting brow, and asymmetric hanging siege lantern.

export const meta = {
  id: 'mobile_wooden_mantlet',
  name: 'Mobile Wooden Mantlet',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mobile_cover', 'openable_shutter', 'customizable_colorway'],
  sceneTags: ['medieval', 'siege', 'mantlet', 'barricade', 'shield', 'wood', 'dungeon', 'cover'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear timber shelf behind the shield wall for crossbows, bolts, or supply crates',
    top_stack: 'Upper brow crest mount for heraldic pennants or signal markers',
    slot_1: 'Left rear push-handle grip point for siege crew',
    slot_2: 'Right rear push-handle grip point for siege crew'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironbound_oak',
      options: ['ironbound_oak', 'royal_crusade', 'charred_siege']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.08,
      max: 1.68,
      step: 0.06
    },
    hasSpikeApron: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Ironbound Siege Mantlet',
      values: { colorway: 'ironbound_oak', accentColor: '', shieldWidth: 1.36, hasSpikeApron: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Skirmish Shield',
      values: { colorway: 'charred_siege', accentColor: '', shieldWidth: 1.08, hasSpikeApron: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crusade Pavilion',
      values: { colorway: 'royal_crusade', accentColor: '', shieldWidth: 1.68, hasSpikeApron: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Barricade',
      values: { colorway: 'charred_siege', accentColor: '#FF9E2C', shieldWidth: 1.44, hasSpikeApron: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Armored Bastion',
      values: { colorway: 'royal_crusade', accentColor: '#00E5FF', shieldWidth: 1.56, hasSpikeApron: false, openAmount: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_battering_ram',
    'wooden_siege_ladder',
    'iron_arrow_quiver',
    'castle_torch_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironbound_oak', 'royal_crusade', 'charred_siege'], 'ironbound_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 1.08, 1.68, 1.36);
  const hasSpikeApron = options.hasSpikeApron !== undefined ? Boolean(options.hasSpikeApron) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasSpikeApron, openAmount, nightMode, scale: scaleVal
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
    ironbound_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      crestBg: '#3E2B14',
      crestPrimary: '#C93B4B',
      flame: '#FF9E2C'
    },
    royal_crusade: {
      wood: '#A67846',
      darkWood: '#664325',
      iron: '#4A5462',
      brass: '#E0B24C',
      leather: '#4B2E1B',
      crestBg: '#233B6E',
      crestPrimary: '#F2C14E',
      flame: '#FFAE42'
    },
    charred_siege: {
      wood: '#6A4D38',
      darkWood: '#423025',
      iron: '#2E333B',
      brass: '#B88944',
      leather: '#3B281C',
      crestBg: '#2B2420',
      crestPrimary: '#D95338',
      flame: '#FF7A26'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const wallW = shieldWidth * S;
  const wallH = 1.66 * S;
  const wallD = 0.095 * S;
  const shieldTilt = 0.22;
  const rWheel = 0.34 * S;
  const wheelThick = 0.088 * S;
  const axleZ = 0.08 * S;
  const chassisY = rWheel;
  const chassisRailHalfX = wallW * 0.34;
  const wheelTrackHalfX = wallW * 0.5 + 0.075 * S;
  const chassisFrontZ = 0.34 * S;
  const chassisRearZ = -0.86 * S;
  const shieldBaseY = rWheel - 0.06 * S;
  const shieldBaseZ = 0.24 * S;
  const embW = Math.min(wallW * 0.40, 0.54 * S);
  const embH = 0.28 * S;
  const embCenterY = 1.10 * S;
  const browDepth = 0.44 * S;
  const shelfY = rWheel + 0.32 * S;
  const shelfZ = -0.34 * S;
  const rHub = 0.085 * S;
  const rRivet = 0.015 * S;
  const rLantern = 0.068 * S;
  const smooth = Math.min(2.55, Math.max(2.25, roleProfile.smoothness || 2.38));

  const L = strictLayout({
    S, wallW, wallH, wallD, shieldTilt,
    rWheel, wheelThick, axleZ, chassisY, chassisRailHalfX, wheelTrackHalfX,
    chassisFrontZ, chassisRearZ, shieldBaseY, shieldBaseZ,
    embW, embH, embCenterY, browDepth, shelfY, shelfZ,
    rHub, rRivet, rLantern, smooth, hasSpikeApron
  });

  const matWood = makeMat('mat_mantlet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_mantlet_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.04, weathering: 'subtle'
  });
  const matIron = makeMat('mat_mantlet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_mantlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_mantlet_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_mantlet_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matFlame = makeMat('mat_mantlet_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_mantlet_wood) matByName.mat_mantlet_wood.color.set(p.wood);
    if (matByName.mat_mantlet_dark_wood) matByName.mat_mantlet_dark_wood.color.set(p.darkWood);
    if (matByName.mat_mantlet_iron) matByName.mat_mantlet_iron.color.set(p.iron);
    if (matByName.mat_mantlet_brass) matByName.mat_mantlet_brass.color.set(p.brass);
    if (matByName.mat_mantlet_leather) matByName.mat_mantlet_leather.color.set(p.leather);
    if (matByName.mat_mantlet_flame) {
      matByName.mat_mantlet_flame.color.set(fHex);
      setDayEmissive(matByName.mat_mantlet_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_mantlet_flame, fHex, 1.45);
    }
  });

  // ---- 1. Wheeled Undercarriage & Rear Support Frame ----
  const chassisGroup = makeGroup('mantlet_chassis_group');
  animGroup.add(chassisGroup);

  const railLen = L.chassisFrontZ - L.chassisRearZ;
  const railCenterZ = (L.chassisFrontZ + L.chassisRearZ) * 0.5;
  const railGeo = makeRoundedBox(0.095 * S, 0.105 * S, railLen, 0.016 * S, 2, L.smooth);
  const footLegLen = L.chassisY + 0.02 * S;
  const footLegGeo = makeRoundedBox(0.082 * S, footLegLen, 0.092 * S, 0.014 * S, 2, L.smooth);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.048 * S, 0.118 * S, 0.010 * S, 1, 2.8));
  const gripProfile = [
    [0, 0], [0.024 * S, 0], [0.032 * S, 0.03 * S], [0.028 * S, 0.14 * S],
    [0.034 * S, 0.26 * S], [0.038 * S, 0.30 * S], [0.022 * S, 0.33 * S], [0, 0.33 * S]
  ];
  const handleGeo = makeLatheProfile(gripProfile, 12);
  const handleWrapGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.15 * S, 0.022 * S, 2, 2.2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`chassis_rail_${tag}`, railGeo, matDarkWood));
    rail.position.set(sx * L.chassisRailHalfX, L.chassisY, railCenterZ);
    chassisGroup.add(rail);

    const leg = makeMesh(`rear_support_leg_${tag}`, footLegGeo, matDarkWood);
    leg.position.set(sx * L.chassisRailHalfX, footLegLen * 0.5, L.chassisRearZ + 0.12 * S);
    chassisGroup.add(leg);

    const shoe = makeMesh(`rear_iron_shoe_${tag}`, footShoeGeo, matIron);
    shoe.position.set(sx * L.chassisRailHalfX, 0.024 * S, L.chassisRearZ + 0.12 * S);
    chassisGroup.add(shoe);

    const handle = markNamedPart(makeMesh(`push_handle_${tag}`, handleGeo, matWood));
    handle.rotation.x = -Math.PI * 0.5;
    handle.position.set(sx * L.chassisRailHalfX, L.chassisY, L.chassisRearZ + 0.02 * S);
    chassisGroup.add(handle);

    const wrap = makeMesh(`handle_wrap_${tag}`, handleWrapGeo, matLeather);
    wrap.position.set(sx * L.chassisRailHalfX, L.chassisY, L.chassisRearZ - 0.15 * S);
    chassisGroup.add(wrap);
  }
  railGeo.dispose(); footLegGeo.dispose(); footShoeGeo.dispose(); handleGeo.dispose(); handleWrapGeo.dispose();

  const axleBeamGeo = makeRoundedBox(L.wheelTrackHalfX * 1.92, 0.11 * S, 0.11 * S, 0.018 * S, 2, L.smooth);
  const axleBeam = markNamedPart(makeMesh('mantlet_axle_beam', axleBeamGeo, matDarkWood));
  axleBeam.position.set(0, L.chassisY, L.axleZ);
  chassisGroup.add(axleBeam);
  axleBeamGeo.dispose();

  makeStrutBetween('mantlet_axle_shaft', [-L.wheelTrackHalfX - 0.04 * S, L.chassisY, L.axleZ], [L.wheelTrackHalfX + 0.04 * S, L.chassisY, L.axleZ], 0.036 * S, matIron, {
    radialSeg: 10, parent: chassisGroup
  });

  const rearCrossGeo = makeRoundedBox(L.chassisRailHalfX * 2.0 + 0.06 * S, 0.085 * S, 0.095 * S, 0.014 * S, 2, L.smooth);
  const rearCross = makeMesh('rear_cross_beam', rearCrossGeo, matDarkWood);
  rearCross.position.set(0, L.chassisY, L.chassisRearZ + 0.12 * S);
  chassisGroup.add(rearCross);
  rearCrossGeo.dispose();

  const frontSillGeo = makeRoundedBox(L.wallW + 0.04 * S, 0.095 * S, 0.12 * S, 0.016 * S, 2, L.smooth);
  const frontSill = markNamedPart(makeMesh('front_sill_beam', frontSillGeo, matDarkWood));
  frontSill.position.set(0, L.chassisY, L.shieldBaseZ + 0.02 * S);
  chassisGroup.add(frontSill);
  frontSillGeo.dispose();

  // ---- 2. Articulated Spoked Wooden Siege Wheels ----
  const wheelMatWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.74, metalness: 0.03, aoAxis: 'radial_x'
  });
  const wheelMatIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
  });

  const tireBandGeo = new THREE.TorusGeometry(L.rWheel - 0.022 * S, 0.022 * S, 10, 24);
  tireBandGeo.rotateY(Math.PI * 0.5);
  const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.056 * S, 0.034 * S, 10, 24);
  felloeGeo.rotateY(Math.PI * 0.5);
  const hubProfile = [
    [0, -0.068 * S], [L.rHub * 0.72, -0.068 * S], [L.rHub, -0.042 * S],
    [L.rHub, 0.042 * S], [L.rHub * 0.72, 0.068 * S], [0, 0.068 * S]
  ];
  const hubGeo = makeLatheProfile(hubProfile, 12);
  hubGeo.rotateZ(-Math.PI * 0.5);
  const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [L.rHub * 0.55, -0.016 * S], [L.rHub * 0.45, 0.022 * S], [0, 0.028 * S]
  ], 10));
  hubCapGeo.rotateZ(-Math.PI * 0.5);
  const spokeLen = (L.rWheel - 0.06 * S) * 1.92;
  const spokeGeo = makeRoundedBox(0.038 * S, spokeLen, 0.042 * S, 0.008 * S, 1, 2.4);
  const rimBoltGeo = new THREE.SphereGeometry(0.012 * S, 7, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelTrackHalfX, L.rWheel, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tireMesh = makeMesh(`wheel_${tag}_tire`, tireBandGeo, wheelMatIron);
    wheelPivot.add(tireMesh);

    const felloeMesh = makeMesh(`wheel_${tag}_felloe`, felloeGeo, wheelMatWood);
    wheelPivot.add(felloeMesh);

    const hubMesh = makeMesh(`wheel_${tag}_hub`, hubGeo, wheelMatWood);
    wheelPivot.add(hubMesh);

    const capMesh = makeMesh(`wheel_${tag}_hubcap`, hubCapGeo, matBrass);
    capMesh.position.set(sx * 0.064 * S, 0, 0);
    if (sx < 0) capMesh.rotation.y = Math.PI;
    wheelPivot.add(capMesh);

    for (let si = 0; si < 3; si++) {
      const spoke = makeMesh(`wheel_${tag}_spoke_${si + 1}`, spokeGeo, matWood);
      spoke.rotation.x = (si * Math.PI) / 3;
      wheelPivot.add(spoke);
    }

    for (let bi = 0; bi < 6; bi++) {
      const ang = (bi * Math.PI) / 3;
      const bolt = makeMesh(`wheel_${tag}_bolt_${bi + 1}`, rimBoltGeo, matBrass);
      bolt.position.set(sx * 0.032 * S, Math.sin(ang) * (L.rWheel - 0.055 * S), Math.cos(ang) * (L.rWheel - 0.055 * S));
      wheelPivot.add(bolt);
    }
  }
  tireBandGeo.dispose(); felloeGeo.dispose(); hubGeo.dispose(); hubCapGeo.dispose(); spokeGeo.dispose(); rimBoltGeo.dispose();

  // ---- 3. Slanted Heavy Timber Shield Wall & Open Firing Embrasure ----
  const shieldFrame = makeGroup('shield_frame_group');
  shieldFrame.position.set(0, L.shieldBaseY, L.shieldBaseZ);
  shieldFrame.rotation.x = -L.shieldTilt;
  animGroup.add(shieldFrame);

  const embBotY = L.embCenterY - L.embH * 0.5;
  const embTopY = L.embCenterY + L.embH * 0.5;
  const lowerPlankCount = 5;
  const lowerPlankH = embBotY / lowerPlankCount;

  let crestHostMesh = null;
  for (let pi = 0; pi < lowerPlankCount; pi++) {
    const pDepth = L.wallD + (pi === 2 ? 0.004 * S : (rand() - 0.5) * 0.006 * S);
    const pGeo = makeRoundedBox(L.wallW, lowerPlankH - 0.006 * S, pDepth, 0.012 * S, 2, L.smooth);
    const plank = makeMesh(`shield_lower_plank_${pi + 1}`, pGeo, matWood);
    plank.position.set(0, (pi + 0.5) * lowerPlankH, 0);
    if (pi !== 2) plank.rotation.z = (rand() - 0.5) * 0.014;
    shieldFrame.add(plank);
    if (pi === 2) crestHostMesh = markNamedPart(plank);
    pGeo.dispose();
  }

  const sidePierW = (L.wallW - L.embW) * 0.5;
  const sidePierGeo = makeRoundedBox(sidePierW, L.embH, L.wallD, 0.012 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pier = markNamedPart(makeMesh(`shield_emb_pier_${tag}`, sidePierGeo, matWood));
    pier.position.set(sx * (L.embW * 0.5 + sidePierW * 0.5), L.embCenterY, 0);
    shieldFrame.add(pier);
  }
  sidePierGeo.dispose();

  const upperH = L.wallH - embTopY;
  const upperPlankCount = 2;
  const upperPlankH = upperH / upperPlankCount;
  for (let ui = 0; ui < upperPlankCount; ui++) {
    const uGeo = makeRoundedBox(L.wallW, upperPlankH - 0.006 * S, L.wallD, 0.012 * S, 2, L.smooth);
    const uPlank = makeMesh(`shield_upper_plank_${ui + 1}`, uGeo, matWood);
    uPlank.position.set(0, embTopY + (ui + 0.5) * upperPlankH, 0);
    shieldFrame.add(uPlank);
    uGeo.dispose();
  }

  // Iron Embrasure Frame (Non-coplanar stepped collar around firing window)
  const frameBarHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.embW + 0.09 * S, 0.044 * S, L.wallD + 0.026 * S, 0.008 * S, 1, 2.6));
  const frameBarVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.embH + 0.012 * S, L.wallD + 0.022 * S, 0.008 * S, 1, 2.6));
  for (const [fTag, fy] of [['bot', embBotY - 0.016 * S], ['top', embTopY + 0.016 * S]]) {
    const fBar = makeMesh(`embrasure_iron_${fTag}`, frameBarHGeo, matIron);
    fBar.position.set(0, fy, 0);
    shieldFrame.add(fBar);
  }
  for (const sx of [-1, 1]) {
    const vBar = makeMesh(`embrasure_iron_${sx > 0 ? 'l' : 'r'}`, frameBarVGeo, matIron);
    vBar.position.set(sx * (L.embW * 0.5 + 0.018 * S), L.embCenterY, 0);
    shieldFrame.add(vBar);
  }
  frameBarHGeo.dispose(); frameBarVGeo.dispose();

  // Horizontal Forged Iron Straps & Chunky Rivets
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.028 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const strapYs = [0.20 * S, embBotY - 0.14 * S, L.wallH - 0.11 * S];
  const rivetCount = 5;

  for (const [si, sy] of strapYs.entries()) {
    const strap = makeMesh(`shield_iron_strap_${si + 1}`, strapGeo, matIron);
    strap.position.set(0, sy, L.wallD * 0.5 + 0.009 * S);
    shieldFrame.add(strap);

    for (let ri = 0; ri < rivetCount; ri++) {
      const rx = ((ri / (rivetCount - 1)) - 0.5) * (L.wallW - 0.14 * S);
      const rivet = makeMesh(`shield_rivet_${si + 1}_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(rx, sy, L.wallD * 0.5 + 0.022 * S);
      shieldFrame.add(rivet);
    }
  }
  strapGeo.dispose();

  // Vertical Timber Edge Battens (Front & Rear Backing Posts)
  const edgeGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.wallH + 0.02 * S, L.wallD + 0.024 * S, 0.010 * S, 1, 2.6));
  const backStileGeo = makeRoundedBox(0.088 * S, L.wallH - 0.08 * S, 0.082 * S, 0.014 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const edgeGuard = makeMesh(`shield_edge_guard_${tag}`, edgeGuardGeo, matIron);
    edgeGuard.position.set(sx * (L.wallW * 0.5 + 0.012 * S), L.wallH * 0.5, 0);
    shieldFrame.add(edgeGuard);

    const stile = makeMesh(`shield_back_stile_${tag}`, backStileGeo, matDarkWood);
    stile.position.set(sx * L.chassisRailHalfX, L.wallH * 0.5, -L.wallD * 0.5 - 0.036 * S);
    shieldFrame.add(stile);
  }
  edgeGuardGeo.dispose(); backStileGeo.dispose();

  // Heraldic Medieval Crest Decal on Lower Front Shield
  const matHeraldry = makeCanvasDecal('mat_mantlet_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.crestPrimary,
      accentColor: pal.brass
    });
    ctx2d.strokeStyle = pal.iron;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.16 });

  if (crestHostMesh) {
    mountSurfaceDecal('shield_heraldic_crest', crestHostMesh, matHeraldry, [0.34 * S, 0.34 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      parent: shieldFrame
    });
  }

  // ---- 4. Twin Articulated Hinged Firing Shutters (door_l_pivot / door_r_pivot) ----
  const leafW = L.embW * 0.485;
  const leafH = L.embH - 0.016 * S;
  const leafD = 0.036 * S;
  const shutterLeafGeo = makeRoundedBox(leafW, leafH, leafD, 0.008 * S, 2, L.smooth);
  const shutterBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW + 0.012 * S, 0.038 * S, leafD + 0.012 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.068 * S, 8);
  const openAngRad = openAmount * 1.72;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pivotX = sx * (L.embW * 0.5 + 0.006 * S);
    const pivotZ = L.wallD * 0.5 + 0.018 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, shieldFrame, [pivotX, L.embCenterY, pivotZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sx > 0 ? { y: [0, 115] } : { y: [-115, 0] },
      defaultOpenRatio: openAmount
    }));

    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, {
      rot: [0, sx > 0 ? openAngRad : -openAngRad, 0]
    });

    const leafMesh = markNamedPart(makeMesh(`shutter_leaf_${tag}`, shutterLeafGeo, matDarkWood));
    leafMesh.position.set(-sx * (leafW * 0.5 + 0.004 * S), 0, leafD * 0.5);
    doorOffset.add(leafMesh);

    const bandMesh = makeMesh(`shutter_band_${tag}`, shutterBandGeo, matIron);
    bandMesh.position.set(-sx * (leafW * 0.5 + 0.004 * S), 0, leafD * 0.5 + 0.004 * S);
    doorOffset.add(bandMesh);

    const latchRivet = makeMesh(`shutter_latch_${tag}`, rivetGeo, matBrass);
    latchRivet.position.set(-sx * (leafW - 0.032 * S), 0, leafD + 0.010 * S);
    doorOffset.add(latchRivet);

    for (const ky of [-leafH * 0.30, leafH * 0.30]) {
      const knuckle = makeMesh(`shutter_hinge_${tag}_${ky > 0 ? 't' : 'b'}`, hingeKnuckleGeo, matIron);
      knuckle.position.set(0, ky, 0.004 * S);
      doorPivot.add(knuckle);
    }
  }
  shutterLeafGeo.dispose(); shutterBandGeo.dispose(); hingeKnuckleGeo.dispose(); rivetGeo.dispose();

  // ---- 5. Slanted Overhead Arrow-Deflecting Brow Hood ----
  const browGroup = makeGroup('mantlet_brow_group');
  browGroup.position.set(0, L.wallH - 0.02 * S, 0);
  browGroup.rotation.x = 0.52;
  shieldFrame.add(browGroup);

  const browBoardGeo = makeRoundedBox(L.wallW + 0.08 * S, 0.068 * S, L.browDepth, 0.014 * S, 2, L.smooth);
  const browMesh = markNamedPart(makeMesh('mantlet_brow_hood', browBoardGeo, matWood));
  browMesh.position.set(0, 0.025 * S, L.browDepth * 0.36);
  browGroup.add(browMesh);
  browBoardGeo.dispose();

  const browRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.11 * S, 0.044 * S, 0.068 * S, 0.009 * S, 1, 2.8));
  const browRidge = makeMesh('mantlet_brow_ridge', browRidgeGeo, matIron);
  browRidge.position.set(0, 0.056 * S, L.browDepth * 0.78);
  browGroup.add(browRidge);
  browRidgeGeo.dispose();

  const corbelPts = [
    [-0.02 * S, 0], [0.24 * S, 0], [0.24 * S, -0.05 * S], [0.04 * S, -0.22 * S], [-0.02 * S, -0.22 * S]
  ];
  const corbelGeo = makeBeveledExtrude(corbelPts, 0.058 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  });
  for (const sx of [-1, 1]) {
    const corbel = makeMesh(`brow_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matDarkWood);
    corbel.position.set(sx * L.chassisRailHalfX, -0.01 * S, 0.04 * S);
    browGroup.add(corbel);
  }
  corbelGeo.dispose();

  // ---- 6. Rear A-Frame Struts & Archer Supply Shelf ----
  const topAnchorY = L.shieldBaseY + (L.wallH * 0.72) * Math.cos(L.shieldTilt);
  const topAnchorZ = L.shieldBaseZ - (L.wallH * 0.72) * Math.sin(L.shieldTilt) - L.wallD * 0.5;
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.11 * S, 0.010 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.chassisRailHalfX;
    makeStrutBetween(`rear_aframe_strut_${tag}`, [xPos, topAnchorY, topAnchorZ], [xPos, L.chassisY + 0.02 * S, L.chassisRearZ + 0.14 * S], 0.044 * S, matDarkWood, {
      embed: 0.03 * S, radialSeg: 8, parent: animGroup
    });

    const gusset = makeMesh(`aframe_gusset_${tag}`, gussetGeo, matIron);
    gusset.position.set(xPos, L.chassisY + 0.045 * S, L.chassisRearZ + 0.14 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const shelfW = L.chassisRailHalfX * 2.0 + 0.04 * S;
  const shelfGeo = makeRoundedBox(shelfW, 0.052 * S, 0.28 * S, 0.012 * S, 2, L.smooth);
  const shelfMesh = markNamedPart(makeMesh('rear_archer_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, L.shelfY, L.shelfZ);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`shelf_support_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.chassisRailHalfX, L.chassisY + 0.02 * S, L.shelfZ],
      [sx * L.chassisRailHalfX, L.shelfY, L.shelfZ],
      0.032 * S, matDarkWood, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // ---- 7. Toggleable Structure: Front Anti-Cavalry Spike Apron vs Armored Bash Plate ----
  if (hasSpikeApron) {
    const spikeCount = 5;
    const spikeShaftLen = 0.34 * S;
    const spikeShaftGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.026 * S, spikeShaftLen * 0.78], [0.016 * S, spikeShaftLen], [0, spikeShaftLen]
    ], 8);
    spikeShaftGeo.rotateX(Math.PI * 0.5);
    const spikeTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.026 * S, 0.115 * S, 4)));
    spikeTipGeo.rotateX(Math.PI * 0.5);

    for (let ki = 0; ki < spikeCount; ki++) {
      const kx = ((ki / (spikeCount - 1)) - 0.5) * (L.wallW - 0.24 * S);
      const shaft = makeMesh(`apron_spike_shaft_${ki + 1}`, spikeShaftGeo, matDarkWood);
      shaft.position.set(kx, L.chassisY + 0.01 * S, L.shieldBaseZ + 0.04 * S);
      shaft.rotation.x = -0.14;
      animGroup.add(shaft);

      const tip = makeMesh(`apron_spike_tip_${ki + 1}`, spikeTipGeo, matIron);
      tip.position.set(kx, L.chassisY + 0.01 * S + Math.sin(0.14) * spikeShaftLen, L.shieldBaseZ + 0.04 * S + Math.cos(0.14) * spikeShaftLen);
      tip.rotation.x = -0.14;
      animGroup.add(tip);
    }
    spikeShaftGeo.dispose(); spikeTipGeo.dispose();

    // Rear Crossbow Bolt Bundle resting on the archer shelf
    const boltBundleGroup = makeGroup('rear_bolt_bundle');
    boltBundleGroup.position.set(-L.chassisRailHalfX * 0.45, L.shelfY + 0.068 * S, L.shelfZ);
    animGroup.add(boltBundleGroup);

    const boltGeo = makeLatheProfile([
      [0, -0.20 * S], [0.014 * S, -0.20 * S], [0.014 * S, 0.16 * S], [0.020 * S, 0.18 * S], [0, 0.23 * S]
    ], 7);
    boltGeo.rotateZ(-Math.PI * 0.5);
    for (const [bi, by, bz] of [[1, 0, -0.022 * S], [2, 0, 0.022 * S], [3, 0.032 * S, 0]]) {
      const bolt = makeMesh(`siege_bolt_${bi}`, boltGeo, matWood);
      bolt.position.set(0, by, bz);
      boltBundleGroup.add(bolt);
    }
    boltGeo.dispose();

    const bundleStrapGeo = makeRoundedBox(0.038 * S, 0.082 * S, 0.095 * S, 0.012 * S, 1, 2.4);
    for (const bx of [-0.08 * S, 0.08 * S]) {
      const bStrap = makeMesh(`bolt_strap_${bx > 0 ? 'l' : 'r'}`, bundleStrapGeo, matLeather);
      bStrap.position.set(bx, 0.014 * S, 0);
      boltBundleGroup.add(bStrap);
    }
    bundleStrapGeo.dispose();
  } else {
    const bashPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.06 * S, 0.16 * S, 0.034 * S, 0.010 * S, 1, 2.8));
    const bashPlate = markNamedPart(makeMesh('lower_iron_bash_plate', bashPlateGeo, matIron));
    bashPlate.position.set(0, L.chassisY + 0.03 * S, L.shieldBaseZ + 0.085 * S);
    animGroup.add(bashPlate);
    bashPlateGeo.dispose();
  }

  // ---- 8. Hero Asymmetry: Left Rear Hanging Siege Lantern + Right Side Grappling Hook ----
  const postX = L.chassisRailHalfX;
  const bracketBaseY = topAnchorY + 0.06 * S;
  const bracketBaseZ = topAnchorZ - 0.02 * S;
  const hookPts = [
    [postX, bracketBaseY, bracketBaseZ + 0.04 * S],
    [postX + 0.09 * S, bracketBaseY + 0.10 * S, bracketBaseZ - 0.10 * S],
    [postX + 0.16 * S, bracketBaseY + 0.08 * S, bracketBaseZ - 0.22 * S],
    [postX + 0.16 * S, bracketBaseY + 0.01 * S, bracketBaseZ - 0.24 * S]
  ];
  const bracketGeo = makeTaperedTube(hookPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S], 12, 8);
  const lanternBracket = markNamedPart(makeMesh('siege_lantern_bracket', bracketGeo, matIron));
  animGroup.add(lanternBracket);
  bracketGeo.dispose();

  const lanternAnchorPos = [postX + 0.16 * S, bracketBaseY - 0.13 * S, bracketBaseZ - 0.24 * S];
  makeStrutBetween('lantern_chain_link', [postX + 0.16 * S, bracketBaseY + 0.02 * S, bracketBaseZ - 0.24 * S], [lanternAnchorPos[0], lanternAnchorPos[1] + 0.095 * S, lanternAnchorPos[2]], 0.010 * S, matIron, {
    radialSeg: 6, parent: animGroup
  });

  const lanternGroup = makeGroup('siege_lantern_group');
  lanternGroup.position.set(lanternAnchorPos[0], lanternAnchorPos[1], lanternAnchorPos[2]);
  animGroup.add(lanternGroup);

  const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.02 * S], [L.rLantern * 1.18, -0.02 * S], [L.rLantern * 0.92, 0.03 * S], [0.025 * S, 0.075 * S], [0, 0.095 * S]
  ], 8));
  const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(0, 0.068 * S, 0);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.035 * S], [L.rLantern * 0.85, -0.035 * S], [L.rLantern * 1.05, 0.015 * S], [0, 0.015 * S]
  ], 8));
  const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(0, -0.082 * S, 0);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.86, L.rLantern * 0.78, 0.135 * S, 8);
  const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0));
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  flameMesh.scale.set(0.85, 1.35, 0.85);
  lanternGroup.add(flameMesh);
  flameGeo.dispose();

  // Asymmetric Right-Side Leather Tool Pouch on Rear Stile
  const pouchGeo = makeRoundedBox(0.14 * S, 0.17 * S, 0.085 * S, 0.022 * S, 2, 2.3);
  const pouch = markNamedPart(makeMesh('side_repair_pouch', pouchGeo, matLeather));
  pouch.position.set(-L.chassisRailHalfX - 0.08 * S, L.shelfY + 0.16 * S, L.shelfZ + 0.24 * S);
  pouch.rotation.y = -0.18;
  animGroup.add(pouch);
  pouchGeo.dispose();

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.shelfY + 0.03 * S, L.shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'weapon_ranged', 'ammo_quiver']
  });
  addSocket('top_stack', shieldFrame, [0, L.wallH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.chassisRailHalfX, L.chassisY, L.chassisRearZ - 0.16 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.chassisRailHalfX, L.chassisY, L.chassisRearZ - 0.16 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(shieldFrame, {
    name: 'col_mantlet_shield',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chassisGroup, {
    name: 'col_mantlet_chassis',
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