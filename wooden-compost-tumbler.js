// Asset: wooden_compost_tumbler | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (crafting_outdoor_station) | Rig: hinge_mechanism
// Features: A-frame timber stand, rotating stave drum, hinged hatch lid, slide-out harvest tray, lantern & gauge

export const meta = {
  id: 'wooden_compost_tumbler',
  name: 'Wooden Compost Tumbler',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'rotatable_drum',
    'crafting_station',
    'customizable_colorway'
  ],
  sceneTags: ['crafting', 'garden', 'compost', 'homestead', 'wood', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside rotating compost barrel cavity for organic scraps or fertilizer pickups',
    top_stack: 'Top center of closed barrel hatch lid for resting garden gloves or small props',
    slot_1: 'Side A-frame rail peg for hanging a garden trowel, bucket, or hand tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_homestead',
      options: ['cedar_homestead', 'weathered_oak', 'mossy_orchard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasHarvestTray: {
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
      label: 'Cedar Homestead Tumbler',
      values: {
        colorway: 'cedar_homestead',
        accentColor: '',
        drumWidth: 0.86,
        hasHarvestTray: true,
        openAmount: 0.2,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Oak Barrel',
      values: {
        colorway: 'weathered_oak',
        accentColor: '',
        drumWidth: 0.68,
        hasHarvestTray: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.78
      }
    },
    grand_max: {
      label: 'Grand Orchard Composter',
      values: {
        colorway: 'mossy_orchard',
        accentColor: '',
        drumWidth: 1.08,
        hasHarvestTray: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Evening Lantern Homestead',
      values: {
        colorway: 'cedar_homestead',
        accentColor: '#FF9E2C',
        drumWidth: 0.90,
        hasHarvestTray: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Open-Frame Tumbler',
      values: {
        colorway: 'weathered_oak',
        accentColor: '#00E5FF',
        drumWidth: 1.04,
        hasHarvestTray: false,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_garden_wheelbarrow',
    'raised_cedar_planter_bed',
    'rainwater_harvest_barrel',
    'potting_bench_workstation'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_homestead', 'weathered_oak', 'mossy_orchard'], 'cedar_homestead');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumWidth = clamp(options.drumWidth, 0.68, 1.08, 0.86);
  const hasHarvestTray = options.hasHarvestTray !== undefined ? Boolean(options.hasHarvestTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumWidth, hasHarvestTray, openAmount, nightMode, scale: scaleVal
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
    cedar_homestead: {
      wood: '#9C6B3F',
      frame: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      soil: '#4A3322',
      leaf: '#56A846',
      glow: '#FF9E2C'
    },
    weathered_oak: {
      wood: '#8A7259',
      frame: '#4C433C',
      iron: '#353C46',
      brass: '#C67B48',
      soil: '#3B2B1F',
      leaf: '#6E9460',
      glow: '#00E5FF'
    },
    mossy_orchard: {
      wood: '#B07D46',
      frame: '#5A402A',
      iron: '#3B443E',
      brass: '#CFA24B',
      soil: '#442E1E',
      leaf: '#4E9A42',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_homestead;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const drumLen = drumWidth * S;
  const drumHalfLen = drumLen * 0.5;
  const rDrum = 0.31 * S;
  const staveThick = 0.036 * S;
  const axleY = 0.74 * S;
  const rAxle = 0.026 * S;
  const frameX = drumHalfLen + 0.095 * S;
  const skidH = 0.068 * S;
  const skidW = 0.092 * S;
  const skidD = 0.92 * S;
  const legSpreadZ = 0.34 * S;
  const topSpreadZ = 0.055 * S;
  const legThick = 0.068 * S;
  const trayRailY = 0.21 * S;
  const trayW = drumLen - 0.06 * S;
  const trayH = 0.145 * S;
  const trayD = 0.52 * S;
  const hatchW = drumLen * 0.54;
  const hatchHingeY = rDrum * 0.94;
  const hatchHingeZ = -0.055 * S;
  const hatchArcDepth = 0.26 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, drumLen, drumHalfLen, rDrum, staveThick, axleY, rAxle,
    frameX, skidH, skidW, skidD, legSpreadZ, topSpreadZ, legThick,
    trayRailY, trayW, trayH, trayD, hatchW, hatchHingeY, hatchHingeZ,
    hatchArcDepth, smoothVal, hasHarvestTray
  });

  const matWood = makeMat('mat_tumbler_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_tumbler_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_tumbler_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_tumbler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_compost_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0
  });
  const matLeaf = makeMat('mat_compost_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.58, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.48, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_homestead;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tumbler_wood) matByName.mat_tumbler_wood.color.set(p.wood);
    if (matByName.mat_tumbler_frame) matByName.mat_tumbler_frame.color.set(p.frame);
    if (matByName.mat_tumbler_iron) matByName.mat_tumbler_iron.color.set(p.iron);
    if (matByName.mat_tumbler_brass) matByName.mat_tumbler_brass.color.set(p.brass);
    if (matByName.mat_compost_soil) matByName.mat_compost_soil.color.set(p.soil);
    if (matByName.mat_compost_leaf) matByName.mat_compost_leaf.color.set(p.leaf);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.4);
    }
  });

  // 1. Heavy Timber A-Frame Stand
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.014 * S, 2, L.smoothVal);
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.014 * S, L.skidH * 0.78, 0.068 * S, 0.010 * S, 1, 2.8));
  const dyLeg = L.axleY - L.skidH * 0.72;
  const dzLeg = L.legSpreadZ - L.topSpreadZ;
  const legLen = Math.hypot(dyLeg, dzLeg) + 0.03 * S;
  const legTilt = Math.atan2(dzLeg, dyLeg);
  const legGeo = makeRoundedBox(L.legThick, legLen, L.legThick, 0.012 * S, 2, L.smoothVal);
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick + 0.014 * S, 0.056 * S, L.legSpreadZ * 1.42, 0.010 * S, 1, 2.6));
  const bearingBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.195 * S, 0.014 * S, 2, 2.8));
  const bushingGeo = makeLatheProfile([
    [0, -0.052 * S], [0.044 * S, -0.052 * S], [0.048 * S, -0.032 * S],
    [0.048 * S, 0.032 * S], [0.044 * S, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.frameX;

    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(xPos, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`skid_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matIron);
      cap.position.set(xPos, L.skidH * 0.48, sz * (L.skidD * 0.5 - 0.038 * S));
      animGroup.add(cap);

      const leg = makeMesh(`stand_leg_${tag}_${sz > 0 ? 'f' : 'b'}`, legGeo, matFrame);
      leg.position.set(xPos, L.skidH * 0.72 + dyLeg * 0.5, sz * (L.legSpreadZ + L.topSpreadZ) * 0.5);
      leg.rotation.x = -sz * legTilt;
      animGroup.add(leg);

      const bolt = makeMesh(`stand_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(xPos + sx * (L.legThick * 0.5 + 0.004 * S), L.trayRailY, sz * (L.legSpreadZ * 0.72));
      animGroup.add(bolt);
    }

    const gusset = makeMesh(`stand_gusset_${tag}`, gussetGeo, matFrame);
    gusset.position.set(xPos, L.trayRailY, 0);
    animGroup.add(gusset);

    const bearing = markNamedPart(makeMesh(`axle_bearing_${tag}`, bearingBaseGeo, matIron));
    bearing.position.set(xPos, L.axleY + 0.005 * S, 0);
    animGroup.add(bearing);

    const bushing = makeMesh(`axle_bushing_${tag}`, bushingGeo, matBrass);
    bushing.rotation.z = Math.PI * 0.5;
    bushing.position.set(xPos, L.axleY, 0);
    animGroup.add(bushing);
  }
  skidGeo.dispose(); footCapGeo.dispose(); legGeo.dispose();
  gussetGeo.dispose(); bearingBaseGeo.dispose(); bushingGeo.dispose();

  // Longitudinal tie rails & rear structural brace
  const railSpanX = L.frameX * 2 + 0.02 * S;
  const railGeo = makeRoundedBox(railSpanX, 0.048 * S, 0.052 * S, 0.009 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`stand_tie_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matFrame);
    rail.position.set(0, L.trayRailY - 0.008 * S, sz * (L.trayD * 0.44));
    animGroup.add(rail);
  }
  const rearBeamGeo = makeRoundedBox(railSpanX - 0.02 * S, 0.058 * S, 0.054 * S, 0.010 * S, 1, 2.5);
  const rearBeam = makeMesh('stand_rear_beam', rearBeamGeo, matFrame);
  rearBeam.position.set(0, L.skidH + 0.042 * S, -L.legSpreadZ * 0.88);
  animGroup.add(rearBeam);
  railGeo.dispose(); rearBeamGeo.dispose();

  // 2. Hero Asymmetry: Left Side Hanging Brass Lantern & Side Tool Peg
  const hookPts = [
    [L.frameX + 0.02 * S, L.axleY - 0.14 * S, 0.10 * S],
    [L.frameX + 0.11 * S, L.axleY - 0.08 * S, 0.13 * S],
    [L.frameX + 0.16 * S, L.axleY - 0.03 * S, 0.14 * S],
    [L.frameX + 0.17 * S, L.axleY - 0.07 * S, 0.14 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 14, 8, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('side_lantern_bracket', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternX = L.frameX + 0.17 * S;
  const lanternY = L.axleY - 0.195 * S;
  const lanternZ = 0.14 * S;
  const lanCapGeo = makeLatheProfile([
    [0, 0.085 * S], [0.018 * S, 0.082 * S], [0.056 * S, 0.048 * S],
    [0.068 * S, 0.038 * S], [0.052 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
  lanCap.position.set(lanternX, lanternY + 0.032 * S, lanternZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = makeLatheProfile([
    [0, -0.072 * S], [0.058 * S, -0.072 * S], [0.064 * S, -0.052 * S],
    [0.052 * S, -0.042 * S], [0, -0.042 * S]
  ], 12);
  const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
  lanBase.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = makeLatheProfile([
    [0, -0.044 * S], [0.046 * S, -0.044 * S], [0.054 * S, 0.0],
    [0.046 * S, 0.062 * S], [0, 0.062 * S]
  ], 12);
  const lanGlass = markNamedPart(makeMesh('lantern_globe', lanGlassGeo, matGlass, false));
  lanGlass.position.set(lanternX, lanternY, lanternZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanCoreGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11 });
  const lanCore = makeMesh('lantern_flame_core', lanCoreGeo, matGlow, false);
  lanCore.position.set(lanternX, lanternY + 0.008 * S, lanternZ);
  animGroup.add(lanCore);
  lanCoreGeo.dispose();

  const pegGeo = makeRoundedBox(0.095 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4);
  const pegMesh = makeMesh('side_tool_peg', pegGeo, matFrame);
  pegMesh.position.set(L.frameX + 0.048 * S, L.trayRailY + 0.065 * S, -0.14 * S);
  animGroup.add(pegMesh);
  pegGeo.dispose();

  // Miniature hanging garden trowel on the side peg
  const trowelHandleGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0.008 * S], [0.018 * S, 0.055 * S], [0.012 * S, 0.11 * S], [0, 0.115 * S]
  ], 10);
  const trowelHandle = makeMesh('side_trowel_handle', trowelHandleGeo, matWood);
  trowelHandle.position.set(L.frameX + 0.075 * S, L.trayRailY + 0.055 * S, -0.14 * S);
  trowelHandle.rotation.z = Math.PI;
  animGroup.add(trowelHandle);
  trowelHandleGeo.dispose();

  const trowelBladeGeo = makeBeveledExtrude(
    [[-0.028 * S, 0], [0.028 * S, 0], [0.034 * S, -0.068 * S], [0, -0.125 * S], [-0.034 * S, -0.068 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const trowelBlade = makeMesh('side_trowel_blade', trowelBladeGeo, matIron);
  trowelBlade.position.set(L.frameX + 0.075 * S, L.trayRailY - 0.052 * S, -0.14 * S);
  trowelBlade.rotation.y = Math.PI * 0.5;
  animGroup.add(trowelBlade);
  trowelBladeGeo.dispose();

  // 3. Rotating Wooden Stave Compost Drum (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
    role: 'drum_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const drumOffset = makeOffsetGroup(rotorPivot, 'drum_spin_offset', { rot: [0, 0, 0] });

  // Horizontal steel through-axle
  const axleHalf = L.frameX + 0.075 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalf], [L.rAxle, -axleHalf], [L.rAxle, axleHalf], [0, axleHalf]
  ], 12);
  const axleMesh = markNamedPart(makeMesh('drum_axle_shaft', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  drumOffset.add(axleMesh);
  axleGeo.dispose();

  // Right-side Hand Crank Handle (turns with drum)
  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.21 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const crankArm = markNamedPart(makeMesh('drum_crank_arm', crankArmGeo, matIron));
  crankArm.position.set(-L.frameX - 0.068 * S, 0.085 * S, 0);
  drumOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.006 * S], [0.026 * S, 0.055 * S], [0.024 * S, 0.115 * S], [0.018 * S, 0.132 * S], [0, 0.136 * S]
  ], 12);
  const crankGrip = makeMesh('drum_crank_grip', crankGripGeo, matWood);
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-L.frameX - 0.078 * S, 0.17 * S, 0);
  drumOffset.add(crankGrip);
  crankGripGeo.dispose();

  // Left & Right Drum End Caps
  const capThick = 0.042 * S;
  const endCapGeo = makeLatheProfile([
    [0, -capThick * 0.5], [L.rDrum - 0.008 * S, -capThick * 0.5],
    [L.rDrum + 0.004 * S, -capThick * 0.25], [L.rDrum + 0.004 * S, capThick * 0.25],
    [L.rDrum - 0.008 * S, capThick * 0.5], [0, capThick * 0.5]
  ], 16);
  const battenGeo = makeRoundedBox(0.026 * S, L.rDrum * 1.56, 0.058 * S, 0.008 * S, 1, 2.4);
  let leftCapMesh = null;
  for (const sx of [-1, 1]) {
    const endCap = markNamedPart(makeMesh(`drum_end_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matFrame));
    endCap.rotation.z = -Math.PI * 0.5;
    endCap.position.set(sx * (L.drumHalfLen - capThick * 0.45), 0, 0);
    drumOffset.add(endCap);
    if (sx > 0) leftCapMesh = endCap;

    const batten = makeMesh(`drum_end_batten_${sx > 0 ? 'l' : 'r'}`, battenGeo, matWood);
    batten.position.set(sx * (L.drumHalfLen + 0.006 * S), 0, 0);
    drumOffset.add(batten);
  }
  endCapGeo.dispose(); battenGeo.dispose();

  // Circular Brass Compost Temperature Gauge on +X End Cap
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.076 * S, 0.018 * S], [0.068 * S, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const gaugeBezel = markNamedPart(makeMesh('compost_temp_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.z = -Math.PI * 0.5;
  gaugeBezel.position.set(L.drumHalfLen + 0.014 * S, 0.13 * S, 0.08 * S);
  drumOffset.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_temp_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.85, Math.PI * 1.45);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E07A2F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.45, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACTIVE', cx, cy + 44, w * 0.65);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });
  if (leftCapMesh) {
    mountSurfaceDecal('temp_gauge_face', gaugeBezel, matGaugeDial, [0.118 * S, 0.118 * S], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: drumOffset
    });
  }

  // 12 Individual Beveled Wooden Barrel Staves (leaving upper-front hatch opening)
  const staveCount = 12;
  const staveW = (2 * Math.PI * L.rDrum) / staveCount * 0.96;
  const fullStaveGeo = makeRoundedBox(L.drumLen, L.staveThick, staveW, 0.008 * S, 1, L.smoothVal);
  const sideStaveLen = (L.drumLen - L.hatchW) * 0.5;
  const shortStaveGeo = makeRoundedBox(sideStaveLen, L.staveThick, staveW, 0.008 * S, 1, L.smoothVal);
  let frontPlaqueHost = null;

  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const ny = Math.cos(ang);
    const nz = Math.sin(ang);
    const isHatchSlot = (i === 0 || i === 1);
    const microTilt = (rand() - 0.5) * 0.025;

    if (isHatchSlot) {
      for (const sx of [-1, 1]) {
        const st = makeMesh(`drum_stave_${i}_${sx > 0 ? 'l' : 'r'}`, shortStaveGeo, matWood);
        st.position.set(sx * (L.hatchW * 0.5 + sideStaveLen * 0.5), ny * L.rDrum, nz * L.rDrum);
        st.rotation.set(ang + microTilt, 0, 0);
        drumOffset.add(st);
      }
    } else {
      const st = makeMesh(`drum_stave_${i}`, fullStaveGeo, matWood);
      st.position.set(0, ny * L.rDrum, nz * L.rDrum);
      st.rotation.set(ang + microTilt, 0, 0);
      drumOffset.add(st);
      if (i === 3) frontPlaqueHost = st;
    }
  }
  fullStaveGeo.dispose(); shortStaveGeo.dispose();

  // Front Stencil Sign Plaque on Front Stave
  const matPlaqueDecal = makeCanvasDecal('mat_tumbler_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COMPOST', w * 0.5, h * 0.48, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ORGANIC TUMBLER', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  if (frontPlaqueHost) {
    mountSurfaceDecal('drum_front_plaque', frontPlaqueHost, matPlaqueDecal, [0.34 * S, 0.115 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: drumOffset
    });
  }

  // Twin Forged Iron Barrel Hoops + Chunky 1.5x Rivets + Rear Aeration Vents
  const hoopGeo = new THREE.TorusGeometry(L.rDrum + L.staveThick * 0.52, 0.015 * S, 8, 24);
  const ventGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.024 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const hoopX = sx * (L.hatchW * 0.5 + sideStaveLen * 0.5);
    const hoop = markNamedPart(makeMesh(`drum_iron_hoop_${sx > 0 ? 'l' : 'r'}`, hoopGeo, matIron));
    hoop.rotation.y = Math.PI * 0.5;
    hoop.position.set(hoopX, 0, 0);
    drumOffset.add(hoop);

    for (let r = 0; r < 8; r++) {
      const rAng = (r / 8) * Math.PI * 2 + 0.2;
      const riv = makeMesh(`drum_rivet_${sx > 0 ? 'l' : 'r'}_${r}`, boltGeo, matBrass);
      riv.position.set(
        hoopX,
        Math.cos(rAng) * (L.rDrum + L.staveThick * 0.72),
        Math.sin(rAng) * (L.rDrum + L.staveThick * 0.72)
      );
      drumOffset.add(riv);
    }

    // Rear aeration vents for rich back-3/4 detail
    const vent = makeMesh(`drum_vent_rear_${sx > 0 ? 'l' : 'r'}`, ventGeo, matBrass);
    vent.rotation.x = -Math.PI * 0.5;
    vent.position.set(sx * (L.drumHalfLen * 0.42), 0.02 * S, -(L.rDrum + L.staveThick * 0.42));
    drumOffset.add(vent);
  }
  hoopGeo.dispose(); ventGeo.dispose(); boltGeo.dispose();

  // Interior Compost Soil Bed & Organic Scraps inside the Barrel
  const innerSoilGeo = makeSmoothBlob(L.rDrum * 0.68, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.8,
    scaleX: (L.drumLen * 0.44) / (L.rDrum * 0.68),
    scaleY: 0.48,
    scaleZ: 0.84,
    seed: 19
  });
  const innerSoil = markNamedPart(makeMesh('drum_compost_bed', innerSoilGeo, matSoil));
  innerSoil.position.set(0, -0.05 * S, 0.01 * S);
  drumOffset.add(innerSoil);
  innerSoilGeo.dispose();

  const leafPuffGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.55, scaleZ: 0.9, seed: 23 });
  for (const [li, lx, ly, lz] of [[1, -0.10, 0.04, 0.05], [2, 0.09, 0.03, -0.02], [3, -0.01, 0.05, 0.08]]) {
    const lf = makeMesh(`compost_leaf_${li}`, leafPuffGeo, matLeaf);
    lf.position.set(lx * S, ly * S, lz * S);
    lf.rotation.set(0.3 * li, 0.8 * li, 0.2 * li);
    drumOffset.add(lf);
  }
  leafPuffGeo.dispose();

  // 4. Hinged Barrel Hatch Lid (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', drumOffset, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidPanelGeo = makeRoundedBox(L.hatchW - 0.012 * S, L.staveThick * 1.05, L.hatchArcDepth, 0.010 * S, 2, L.smoothVal);
  const lidPanel = markNamedPart(makeMesh('drum_hatch_lid', lidPanelGeo, matWood));
  lidPanel.position.set(0, -0.012 * S, L.hatchArcDepth * 0.5);
  lidPanel.rotation.x = 0.28;
  lidOffset.add(lidPanel);
  lidPanelGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, L.hatchArcDepth * 0.92, 0.005 * S, 1, 2.6));
  const knuckleGeo = makeLatheProfile([
    [0, -0.026 * S], [0.016 * S, -0.026 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`hatch_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * (L.hatchW * 0.32), 0.008 * S, L.hatchArcDepth * 0.48);
    strap.rotation.x = 0.28;
    lidOffset.add(strap);

    const kn = makeMesh(`hatch_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * (L.hatchW * 0.32), 0.012 * S, 0);
    lidOffset.add(kn);
  }
  strapGeo.dispose(); knuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const latchMesh = markNamedPart(makeMesh('hatch_brass_latch', latchGeo, matBrass));
  latchMesh.position.set(0, -0.026 * S, L.hatchArcDepth * 0.96);
  latchMesh.rotation.x = 0.28;
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 5. Optional Slide-Out Lower Compost Harvest & Sifter Tray (Structure Knob)
  if (L.hasHarvestTray) {
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayRailY + L.trayH * 0.5 + 0.018 * S, 0], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, 0.34 * S] },
      defaultOpenRatio: openAmount * 0.5
    }));
    const trayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', {
      rot: [0, 0, 0],
      pos: [0, 0, openAmount * 0.16 * S]
    });

    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.034 * S, L.trayH * 0.72, 0.010 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('harvest_sifter_tray', trayGeo, matFrame));
    trayOffset.add(trayMesh);
    trayGeo.dispose();

    const trayHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.6));
    const trayHandle = makeMesh('harvest_tray_handle', trayHandleGeo, matBrass);
    trayHandle.position.set(0, 0.01 * S, L.trayD * 0.5 + 0.014 * S);
    trayOffset.add(trayHandle);
    trayHandleGeo.dispose();

    const siftedSoilGeo = makeSmoothBlob(L.trayW * 0.32, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2,
      scaleX: 1.24, scaleY: 0.24, scaleZ: (L.trayD * 0.38) / (L.trayW * 0.32), seed: 31
    });
    const siftedSoil = makeMesh('harvest_sifted_compost', siftedSoilGeo, matSoil);
    siftedSoil.position.set(0, 0.008 * S, 0);
    trayOffset.add(siftedSoil);
    siftedSoilGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drumOffset, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.035 * S, L.hatchArcDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.frameX + 0.08 * S, L.trayRailY + 0.065 * S, -0.14 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tumbler_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_tumbler_drum',
    type: 'capsule',
    axis: 'x',
    parentNode: rotorPivot,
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