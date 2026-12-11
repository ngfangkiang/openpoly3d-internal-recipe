// Asset: debris_trash_chute | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Grounded modular construction debris chute with hollow intake hopper, hinged safety lid, twin suspension chains, and catch skip.

export const meta = {
  id: 'debris_trash_chute',
  name: 'Debris Trash Chute',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'hazard_prop', 'customizable_colorway'],
  sceneTags: ['construction', 'debris', 'chute', 'trash', 'industrial', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper intake hopper cavity for tossing debris or spawning drop VFX',
    top_stack: 'Top surface of hinged hopper safety flap for small props or warning tags',
    slot_1: 'Bottom discharge zone inside catch skip or deflector apron for rubble impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'hi_vis_orange', 'hazard_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sectionCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCatchSkip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Safety Yellow Site Chute',
      values: { colorway: 'safety_yellow', accentColor: '', sectionCount: 3, hasCatchSkip: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Chute',
      values: { colorway: 'hi_vis_orange', accentColor: '', sectionCount: 2, hasCatchSkip: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy 4-Tier Demolition Chute',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', sectionCount: 4, hasCatchSkip: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Beacon Chute',
      values: { colorway: 'hazard_teal', accentColor: '#00E5FF', sectionCount: 3, hasCatchSkip: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Open-Discharge Chute',
      values: { colorway: 'hi_vis_orange', accentColor: '#FF3B6B', sectionCount: 4, hasCatchSkip: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'steel_rubble_skip',
    'construction_hazard_barrier',
    'stacked_concrete_debris',
    'site_floodlight_tripod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'hi_vis_orange', 'hazard_teal'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sectionCount = clampInt(options.sectionCount, 2, 4, 3);
  const hasCatchSkip = options.hasCatchSkip !== undefined ? Boolean(options.hasCatchSkip) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sectionCount, hasCatchSkip, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    safety_yellow: { hdpe: '#E5A922', skip: '#3D5266', steel: '#9AA6B4', iron: '#3A414A', beacon: '#FF9E2C', stripe: '#262A30' },
    hi_vis_orange: { hdpe: '#E26224', skip: '#454C56', steel: '#A4B0BD', iron: '#363C45', beacon: '#FF3B6B', stripe: '#22262C' },
    hazard_teal:   { hdpe: '#2B8E8A', skip: '#3E4854', steel: '#98A7B5', iron: '#333A44', beacon: '#00E5FF', stripe: '#242A32' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const segH = 0.54 * S;
  const segOverlap = 0.08 * S;
  const segPitch = segH - segOverlap;
  const rChuteTop = 0.34 * S;
  const rChuteBot = 0.26 * S;
  const wallT = 0.026 * S;
  const dischargeY = 0.58 * S;
  const stackTopY = dischargeY + (sectionCount - 1) * segPitch + segH;
  const hopperW = 0.90 * S;
  const hopperD = 0.80 * S;
  const hopperH = 0.44 * S;
  const hopperBotY = stackTopY - 0.05 * S;
  const hopperTopY = hopperBotY + hopperH;
  const lidThick = 0.044 * S;
  const frameHalfW = 0.60 * S;
  const frameFrontZ = 0.34 * S;
  const frameRearZ = -0.50 * S;
  const basePlateH = 0.042 * S;
  const rPost = 0.030 * S;
  const rChain = 0.014 * S;
  const rRivet = 0.012 * S;
  const skipSkidH = 0.052 * S;
  const skipW = 1.02 * S;
  const skipH = 0.46 * S;
  const skipD = 0.86 * S;
  const smoothness = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, sectionCount, hasCatchSkip, segH, segOverlap, segPitch,
    rChuteTop, rChuteBot, wallT, dischargeY, stackTopY,
    hopperW, hopperD, hopperH, hopperBotY, hopperTopY, lidThick,
    frameHalfW, frameFrontZ, frameRearZ, basePlateH, rPost, rChain, rRivet,
    skipSkidH, skipW, skipH, skipD, smoothness
  });

  const matHdpe = makeMat('mat_chute_hdpe', 'primary_surface', {
    color: pal.hdpe, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_chute_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_chute_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matSkip = makeMat('mat_chute_skip', 'secondary_trim', {
    color: pal.skip, roughness: 0.50, metalness: 0.26, hdrMetalness: 0.48,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_chute_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matRubble = makeMat('mat_chute_rubble', 'stone_mineral', {
    color: '#7E858F', roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_chute_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.76, metalness: 0.02
  });
  const matBeacon = makeMat('mat_chute_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_chute_hdpe) matByName.mat_chute_hdpe.color.set(p.hdpe);
    if (matByName.mat_chute_skip) matByName.mat_chute_skip.color.set(p.skip);
    if (matByName.mat_chute_steel) matByName.mat_chute_steel.color.set(p.steel);
    if (matByName.mat_chute_iron) matByName.mat_chute_iron.color.set(p.iron);
    if (matByName.mat_chute_beacon) {
      matByName.mat_chute_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_chute_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_chute_beacon, bHex, 1.55);
    }
  });

  // 1. Grounded Steel Scaffold Support Frame & Baseplates
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.basePlateH, 0.18 * S, 0.012 * S, 1, L.smoothness));
  const collarGeo = new THREE.CylinderGeometry(L.rPost * 1.48, L.rPost * 1.58, 0.055 * S, lodSeg(12, 8));
  const boltGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.018 * S, 6);

  const postTopY = L.hopperBotY + 0.12 * S;
  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const px = sx * L.frameHalfW;
    for (const [tagZ, pz] of [['f', L.frameFrontZ], ['b', L.frameRearZ]]) {
      const plate = makeMesh(`scaffold_baseplate_${tagX}_${tagZ}`, basePlateGeo, matIron);
      plate.position.set(px, L.basePlateH * 0.5, pz);
      animGroup.add(plate);

      for (const bx of [-0.062 * S, 0.062 * S]) {
        const bolt = makeMesh(`base_bolt_${tagX}_${tagZ}_${bx > 0 ? 'o' : 'i'}`, boltGeo, matSteel);
        bolt.position.set(px + bx, L.basePlateH + 0.008 * S, pz + (tagZ === 'f' ? 0.055 * S : -0.055 * S));
        animGroup.add(bolt);
      }

      const footCollar = makeMesh(`post_collar_${tagX}_${tagZ}`, collarGeo, matIron);
      footCollar.position.set(px, L.basePlateH + 0.025 * S, pz);
      animGroup.add(footCollar);

      const topH = tagZ === 'b' ? L.hopperTopY - 0.02 * S : postTopY;
      const post = markNamedPart(makeStrutBetween(
        `scaffold_post_${tagX}_${tagZ}`,
        [px, L.basePlateH * 0.6, pz],
        [px, topH, pz],
        L.rPost, matSteel, { embed: 0.015 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
      ));
      if (tagZ === 'b') {
        const cap = makeMesh(`post_cap_${tagX}_${tagZ}`, collarGeo, matRubber);
        cap.position.set(px, topH, pz);
        animGroup.add(cap);
      }
      void post;
    }

    // Side horizontal rails & diagonal brace
    makeStrutBetween(`side_rail_bot_${tagX}`, [px, 0.24 * S, L.frameRearZ], [px, 0.24 * S, L.frameFrontZ], L.rPost * 0.72, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`side_rail_top_${tagX}`, [px, postTopY - 0.04 * S, L.frameRearZ], [px, postTopY - 0.04 * S, L.frameFrontZ], L.rPost * 0.82, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`side_diag_${tagX}`, [px, 0.28 * S, L.frameFrontZ], [px, postTopY - 0.08 * S, L.frameRearZ], L.rPost * 0.56, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

    // Hopper support cradle arm clamping into hopper side
    makeStrutBetween(`hopper_cradle_arm_${tagX}`, [px, L.hopperBotY + 0.06 * S, 0], [sx * (L.hopperW * 0.5 - 0.02 * S), L.hopperBotY + 0.06 * S, 0], L.rPost * 0.85, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  }

  // Rear horizontal crossbars & offset X-brace (offset in Z by 0.018*S to prevent coplanar crossing Z-fighting)
  makeStrutBetween('rear_crossbar_bot', [-L.frameHalfW, 0.24 * S, L.frameRearZ], [L.frameHalfW, 0.24 * S, L.frameRearZ], L.rPost * 0.78, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rear_crossbar_mid', [-L.frameHalfW, L.dischargeY + L.segPitch, L.frameRearZ], [L.frameHalfW, L.dischargeY + L.segPitch, L.frameRearZ], L.rPost * 0.74, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rear_crossbar_top', [-L.frameHalfW, L.hopperBotY + 0.04 * S, L.frameRearZ], [L.frameHalfW, L.hopperBotY + 0.04 * S, L.frameRearZ], L.rPost * 0.86, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rear_xbrace_a', [-L.frameHalfW, 0.26 * S, L.frameRearZ - 0.010 * S], [L.frameHalfW, L.hopperBotY, L.frameRearZ - 0.010 * S], L.rPost * 0.48, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rear_xbrace_b', [L.frameHalfW, 0.26 * S, L.frameRearZ + 0.010 * S], [-L.frameHalfW, L.hopperBotY, L.frameRearZ + 0.010 * S], L.rPost * 0.48, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  basePlateGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

  // 2. Stacked Tapered Ribbed HDPE Chute Segments (Watertight Double-Walled Lathe Shells)
  const rTopOut = L.rChuteTop;
  const rBotOut = L.rChuteBot;
  const rTopIn = rTopOut - L.wallT;
  const rBotIn = rBotOut - L.wallT;
  const chuteProfile = [
    [rBotIn, 0],
    [rBotOut, 0],
    [rBotOut + 0.014 * S, 0.03 * S],
    [rBotOut + 0.010 * S, 0.07 * S],
    [rBotOut + (rTopOut - rBotOut) * 0.34, L.segH * 0.34],
    [rBotOut + (rTopOut - rBotOut) * 0.36 + 0.022 * S, L.segH * 0.38],
    [rBotOut + (rTopOut - rBotOut) * 0.42 + 0.022 * S, L.segH * 0.43],
    [rBotOut + (rTopOut - rBotOut) * 0.46, L.segH * 0.47],
    [rBotOut + (rTopOut - rBotOut) * 0.72, L.segH * 0.72],
    [rBotOut + (rTopOut - rBotOut) * 0.75 + 0.024 * S, L.segH * 0.76],
    [rBotOut + (rTopOut - rBotOut) * 0.81 + 0.024 * S, L.segH * 0.81],
    [rTopOut + 0.016 * S, L.segH * 0.90],
    [rTopOut + 0.032 * S, L.segH * 0.96],
    [rTopOut + 0.024 * S, L.segH],
    [rTopIn, L.segH],
    [rBotIn, 0]
  ];
  const chuteGeo = makeLatheProfile(chuteProfile, lodSeg(20, 14), null, 38);
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, -0.028 * S], [0.056 * S, -0.024 * S], [0.056 * S, 0.024 * S], [-0.032 * S, 0.028 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const chainLinkGeo = new THREE.TorusGeometry(0.026 * S, 0.0075 * S, 6, 10);

  for (let i = 0; i < L.sectionCount; i++) {
    const ySeg = L.dischargeY + i * L.segPitch;
    const segMesh = markNamedPart(makeMesh(`chute_section_${i + 1}`, chuteGeo, matHdpe));
    segMesh.position.set(0, ySeg, 0);
    animGroup.add(segMesh);

    const lugY = ySeg + L.segH * 0.86;
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`chute_lug_${i + 1}_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
      lug.position.set(sx * (rTopOut + 0.028 * S), lugY, 0);
      if (sx < 0) lug.rotation.y = Math.PI;
      animGroup.add(lug);

      const shackle = makeMesh(`chain_shackle_${i + 1}_${sx > 0 ? 'l' : 'r'}`, chainLinkGeo, matSteel);
      shackle.position.set(sx * (rTopOut + 0.068 * S), lugY, 0);
      shackle.rotation.y = Math.PI * 0.5;
      animGroup.add(shackle);
    }

    // Rear stabilizer brace tying every other chute segment to the rear frame
    if (i === 0 || i === L.sectionCount - 1) {
      makeStrutBetween(
        `chute_rear_tie_${i + 1}`,
        [0, ySeg + L.segH * 0.45, -rTopOut * 0.82],
        [0, ySeg + L.segH * 0.45, L.frameRearZ],
        L.rPost * 0.58, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // Twin Continuous Vertical Suspension Chains along +X and -X
  const chainTopY = L.hopperBotY + 0.10 * S;
  const chainBotY = L.dischargeY + L.segH * 0.84;
  for (const sx of [-1, 1]) {
    const cx = sx * (rTopOut + 0.068 * S);
    makeStrutBetween(`suspension_chain_${sx > 0 ? 'l' : 'r'}`, [cx, chainBotY, 0], [cx, chainTopY, 0], L.rChain, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    // Anchor upper chain into hopper winch bracket
    makeStrutBetween(`chain_top_arm_${sx > 0 ? 'l' : 'r'}`, [cx, chainTopY, 0], [sx * (L.hopperW * 0.5 - 0.02 * S), chainTopY, 0], L.rChain * 1.35, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  }
  chuteGeo.dispose(); lugGeo.dispose(); chainLinkGeo.dispose();

  // 3. Top Hollow Intake Hopper + Throat Collar + Front Guard Lip
  const hopperGeo = makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, 0.064 * S, L.hopperH * 0.76, 0.018 * S, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('intake_hopper', hopperGeo, matHdpe));
  hopperMesh.position.set(0, L.hopperBotY + L.hopperH * 0.5, 0);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const throatGeo = makeLatheProfile([
    [rTopIn * 0.92, 0],
    [rTopOut * 1.06, 0],
    [rTopOut * 1.18, 0.14 * S],
    [rTopIn * 1.04, 0.14 * S],
    [rTopIn * 0.92, 0]
  ], lodSeg(18, 12), null, 36);
  const throatMesh = makeMesh('hopper_throat_collar', throatGeo, matRubber);
  throatMesh.position.set(0, L.hopperBotY - 0.02 * S, 0);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  // Steel reinforcing rim around hopper top perimeter
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, L.hopperD + 0.028 * S, 0.008 * S, 1, L.smoothness));
  const rimFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW + 0.036 * S, 0.052 * S, 0.046 * S, 0.008 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    const sideRim = makeMesh(`hopper_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matIron);
    sideRim.position.set(sx * (L.hopperW * 0.5 + 0.004 * S), L.hopperTopY - 0.020 * S, 0);
    animGroup.add(sideRim);
  }
  const frontRim = makeMesh('hopper_rim_front', rimFrontGeo, matIron);
  frontRim.position.set(0, L.hopperTopY - 0.020 * S, L.hopperD * 0.5 + 0.006 * S);
  animGroup.add(frontRim);
  rimSideGeo.dispose(); rimFrontGeo.dispose();

  // 4. Hinged Intake Safety Lid (Zeroed lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hopperTopY, -L.hopperD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW + 0.04 * S, L.lidThick, L.hopperD + 0.04 * S, 0.012 * S, 2, L.smoothness));
  const lidSlab = markNamedPart(makeMesh('hopper_safety_lid', lidSlabGeo, matSteel));
  lidSlab.position.set(0, L.lidThick * 0.5, L.hopperD * 0.5);
  lidOffset.add(lidSlab);
  lidSlabGeo.dispose();

  // Sculpted reinforcing ribs + strap hinges + high-contrast front pull handle on lid
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, L.hopperD * 0.84, 0.006 * S, 1, L.smoothness));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.11 * S, lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matIron);
    rib.position.set(sx * L.hopperW * 0.30, L.lidThick + 0.008 * S, L.hopperD * 0.5);
    lidOffset.add(rib);

    const hinge = makeMesh(`lid_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matIron);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * L.hopperW * 0.30, 0.004 * S, 0);
    lidOffset.add(hinge);
  }
  lidRibGeo.dispose(); hingeBarrelGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.028 * S, 0.032 * S, 0.010 * S, 1, L.smoothness));
  const handlePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.028 * S, 0.006 * S, 1, L.smoothness));
  const lidHandle = markNamedPart(makeMesh('lid_pull_handle', handleBarGeo, matBeacon, false));
  lidHandle.position.set(0, L.lidThick + 0.044 * S, L.hopperD - 0.06 * S);
  lidOffset.add(lidHandle);
  for (const sx of [-1, 1]) {
    const hp = makeMesh(`lid_handle_post_${sx > 0 ? 'l' : 'r'}`, handlePostGeo, matIron);
    hp.position.set(sx * 0.11 * S, L.lidThick + 0.022 * S, L.hopperD - 0.06 * S);
    lidOffset.add(hp);
  }
  handleBarGeo.dispose(); handlePostGeo.dispose();

  // 5. Secondary Kinetic Joint: Bottom Discharge Deflector Baffle Gate
  const gatePivot = markNamedPart(mountPivotAtLocal('gate_pivot', animGroup, [0, L.dischargeY + 0.04 * S, -L.rChuteBot], {
    role: 'discharge_baffle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 45] },
    defaultOpenRatio: openAmount
  }));
  const gateOffset = makeOffsetGroup(gatePivot, 'gate_open_offset', { rot: [openAmount * 0.45, 0, 0] });
  const gateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rChuteBot * 1.9, 0.032 * S, L.rChuteBot * 1.7, 0.008 * S, 1, L.smoothness));
  const gateMesh = markNamedPart(makeMesh('discharge_baffle_gate', gateGeo, matRubber));
  gateMesh.position.set(0, -0.022 * S, L.rChuteBot * 0.85);
  gateOffset.add(gateMesh);
  gateGeo.dispose();

  // 6. Asymmetric Focal Accent: Upper-Left Safety Strobe Beacon & Manual Winch Crank
  const winchHostX = L.frameHalfW;
  const winchY = L.hopperBotY + 0.04 * S;
  const winchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.16 * S, 0.014 * S, 1, L.smoothness));
  const winchBox = markNamedPart(makeMesh('side_winch_housing', winchBoxGeo, matIron));
  winchBox.position.set(winchHostX + 0.045 * S, winchY, L.frameRearZ + 0.08 * S);
  animGroup.add(winchBox);
  winchBoxGeo.dispose();

  const crankShaftGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.11 * S, 8);
  const crankShaft = makeMesh('winch_crank_shaft', crankShaftGeo, matSteel);
  crankShaft.rotation.z = Math.PI * 0.5;
  crankShaft.position.set(winchHostX + 0.14 * S, winchY, L.frameRearZ + 0.08 * S);
  animGroup.add(crankShaft);
  crankShaftGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.18 * S, 0.032 * S, 0.006 * S, 1, L.smoothness));
  const crankArm = makeMesh('winch_crank_arm', crankArmGeo, matSteel);
  crankArm.position.set(winchHostX + 0.185 * S, winchY - 0.065 * S, L.frameRearZ + 0.08 * S);
  animGroup.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.085 * S, 8);
  const crankGrip = makeMesh('winch_crank_grip', crankGripGeo, matRubber);
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(winchHostX + 0.23 * S, winchY - 0.135 * S, L.frameRearZ + 0.08 * S);
  animGroup.add(crankGrip);
  crankGripGeo.dispose();

  // Safety Strobe Beacon perched atop left rear upright
  const beaconBaseY = L.hopperTopY + 0.01 * S;
  const beaconPedGeo = new THREE.CylinderGeometry(0.056 * S, 0.068 * S, 0.055 * S, lodSeg(14, 10));
  const beaconPed = makeMesh('beacon_pedestal', beaconPedGeo, matIron);
  beaconPed.position.set(winchHostX, beaconBaseY + 0.025 * S, L.frameRearZ);
  animGroup.add(beaconPed);
  beaconPedGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.050 * S, 0.065 * S],
    [0.036 * S, 0.105 * S],
    [0, 0.118 * S]
  ], lodSeg(14, 10), null, 45);
  const beaconDome = markNamedPart(makeMesh('safety_strobe_beacon', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(winchHostX, beaconBaseY + 0.050 * S, L.frameRearZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // 7. Grounded Debris Catch Skip + Rubble Pile (when hasCatchSkip) OR Steel Deflector Apron
  const matHazardDecal = makeCanvasDecal('mat_chute_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -h; x < w + h; x += 64) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 32, 0);
      ctx2d.lineTo(x - 12, 42);
      ctx2d.lineTo(x - 44, 42);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 42);
      ctx2d.lineTo(x + 32, h - 42);
      ctx2d.lineTo(x - 12, h);
      ctx2d.lineTo(x - 44, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(16, 48, w - 32, h - 96);
    ctx2d.strokeStyle = '#E5A922';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 56, w - 48, h - 112);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.42, w - 72);
    ctx2d.fillStyle = '#E5A922';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('DEBRIS CHUTE', w * 0.5, h * 0.64, w - 72);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

  if (L.hasCatchSkip) {
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.skipSkidH, L.skipD * 0.94, 0.010 * S, 1, L.smoothness));
    for (const sx of [-1, 1]) {
      const skid = makeMesh(`skip_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron);
      skid.position.set(sx * (L.skipW * 0.36), L.skipSkidH * 0.5, 0);
      animGroup.add(skid);
    }
    skidGeo.dispose();

    const skipGeo = makeRecessedPanel(L.skipW, L.skipH, L.skipD, 0.056 * S, L.skipH * 0.80, 0.014 * S, { upAxis: '+y' });
    const skipMesh = markNamedPart(makeMesh('debris_catch_skip', skipGeo, matSkip));
    skipMesh.position.set(0, L.skipSkidH + L.skipH * 0.5, 0);
    animGroup.add(skipMesh);
    skipGeo.dispose();

    const skipRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.skipH * 0.86, 0.032 * S, 0.006 * S, 1, L.smoothness));
    for (const sx of [-1, 1]) {
      for (const rz of [-0.22 * S, 0.22 * S]) {
        const rib = makeMesh(`skip_side_rib_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, skipRibGeo, matIron);
        rib.position.set(sx * (L.skipW * 0.5 + 0.008 * S), L.skipSkidH + L.skipH * 0.5, rz);
        animGroup.add(rib);
      }
    }
    skipRibGeo.dispose();

    mountSurfaceDecal('skip_hazard_stencil', skipMesh, matHazardDecal, [0.56 * S, 0.28 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Rubble mound + broken concrete chunks + scrap timber inside hollow skip
    const rubbleBaseGeo = makeFaceted(makeSmoothBlob(0.28 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.38, scaleY: 0.46, scaleZ: 1.12, seed: 19
    }));
    const rubbleMound = markNamedPart(makeMesh('rubble_mound_base', rubbleBaseGeo, matRubble));
    rubbleMound.position.set(0, L.skipSkidH + L.skipH * 0.42, 0);
    animGroup.add(rubbleMound);
    rubbleBaseGeo.dispose();

    const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085 * S, 0)));
    const chunkCoords = [
      [-0.20, 0.06, 0.12], [0.18, 0.08, 0.08], [0.02, 0.11, -0.06], [-0.12, 0.09, -0.14], [0.16, 0.05, -0.14]
    ];
    for (let ci = 0; ci < chunkCoords.length; ci++) {
      const [cx, cy, cz] = chunkCoords[ci];
      const chunk = makeMesh(`rubble_chunk_${ci + 1}`, chunkGeo, matRubble);
      chunk.position.set(cx * S, L.skipSkidH + L.skipH * 0.50 + cy * S, cz * S);
      chunk.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.1);
      animGroup.add(chunk);
    }
    chunkGeo.dispose();

    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.032 * S, 0.095 * S, 0.006 * S, 1, 2.2));
    const plank = makeMesh('rubble_scrap_plank', plankGeo, matWood);
    plank.position.set(-0.08 * S, L.skipSkidH + L.skipH * 0.68, 0.06 * S);
    plank.rotation.set(0.18, 0.42, -0.24);
    animGroup.add(plank);
    plankGeo.dispose();
  } else {
    // Compact steel discharge deflector apron & front hazard sign plate
    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 1.88, 0.048 * S, 0.64 * S, 0.010 * S, 1, L.smoothness));
    const apronMesh = markNamedPart(makeMesh('discharge_apron_plate', apronGeo, matIron));
    apronMesh.position.set(0, 0.024 * S, -0.04 * S);
    animGroup.add(apronMesh);
    apronGeo.dispose();

    mountSurfaceDecal('hopper_hazard_stencil', hopperMesh, matHazardDecal, [0.46 * S, 0.23 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.hopperBotY + L.hopperH * 0.46, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.012 * S, L.hopperD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hasCatchSkip ? L.skipSkidH + L.skipH * 0.72 : 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_debris_chute_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hopper_lid',
    type: 'box',
    parentNode: lidOffset,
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