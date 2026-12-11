// Asset: fuel_bladder_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Plump TPU pillow fuel bladder with containment berm, rotary gate valve manifold, pressure gauge & transfer hose kit.

export const meta = {
  id: 'fuel_bladder_tank',
  name: 'Industrial Fuel Bladder Tank',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'fuel_storage', 'customizable_colorway'],
  sceneTags: ['fuel', 'bladder', 'tank', 'industrial', 'factory', 'machinery', 'storage', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Front-left flanged camlock fill port for fuel supply transfer hoses',
    port_b: 'Front-right flanged camlock discharge port for fuel dispensing lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'hazard_amber', 'arctic_depot']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillLevel: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.35,
      max: 1.0,
      step: 0.05
    },
    hasContainmentBerm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTransferHoseKit: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Depot Bladder',
      values: {
        colorway: 'olive_tactical',
        accentColor: '',
        fillLevel: 0.85,
        hasContainmentBerm: true,
        hasTransferHoseKit: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Field Skid Low-Fill Bladder',
      values: {
        colorway: 'hazard_amber',
        accentColor: '',
        fillLevel: 0.45,
        hasContainmentBerm: false,
        hasTransferHoseKit: false,
        nightMode: false,
        scale: 0.82
      }
    },
    grand_max: {
      label: 'Full-Capacity Arctic Depot',
      values: {
        colorway: 'arctic_depot',
        accentColor: '',
        fillLevel: 1.0,
        hasContainmentBerm: true,
        hasTransferHoseKit: true,
        nightMode: false,
        scale: 1.22
      }
    },
    night_or_state: {
      label: 'Night Active Fuel Depot',
      values: {
        colorway: 'olive_tactical',
        accentColor: '#FF9E2C',
        fillLevel: 0.80,
        hasContainmentBerm: true,
        hasTransferHoseKit: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Hazard Bund Bulk Bladder',
      values: {
        colorway: 'hazard_amber',
        accentColor: '#00E5FF',
        fillLevel: 0.65,
        hasContainmentBerm: true,
        hasTransferHoseKit: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'fuel_transfer_pump_unit',
    'industrial_hose_reel_cart',
    'portable_spill_containment_pallet',
    'hazmat_grounding_drum_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'hazard_amber', 'arctic_depot'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillLevel = clamp(options.fillLevel, 0.35, 1.0, 0.85);
  const hasContainmentBerm = options.hasContainmentBerm !== undefined ? Boolean(options.hasContainmentBerm) : true;
  const hasTransferHoseKit = options.hasTransferHoseKit !== undefined ? Boolean(options.hasTransferHoseKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillLevel, hasContainmentBerm, hasTransferHoseKit, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    olive_tactical: {
      bladder: '#4E5D46',
      berm: '#383E46',
      pad: '#262A30',
      strap: '#2B2F36',
      steel: '#8D99A6',
      brass: '#D4A24C',
      valve: '#C93B4B',
      hose: '#24272D',
      glow: '#FF9E2C'
    },
    hazard_amber: {
      bladder: '#C98A2C',
      berm: '#3B4048',
      pad: '#252930',
      strap: '#262A30',
      steel: '#A2AEB9',
      brass: '#E2B454',
      valve: '#D6453A',
      hose: '#22262C',
      glow: '#FF9E2C'
    },
    arctic_depot: {
      bladder: '#C8D3DC',
      berm: '#4B5B6B',
      pad: '#2C323A',
      strap: '#2F4858',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      valve: '#2F6FD6',
      hose: '#252B33',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const glowHex = resolveHex(accentColor, pal.glow);

  const padW = (hasContainmentBerm ? 2.42 : 2.18) * S;
  const padD = (hasContainmentBerm ? 1.98 : 1.72) * S;
  const padH = 0.048 * S;
  const bermW = 2.26 * S;
  const bermD = 1.82 * S;
  const bermH = 0.30 * S;
  const bermWallT = 0.075 * S;
  const basinFloorY = hasContainmentBerm ? (padH + bermH * 0.16) : padH;

  const bladW = 1.74 * S;
  const bladD = 1.32 * S;
  const bladH = (0.34 + 0.36 * fillLevel) * S;
  const bladCenterY = basinFloorY + bladH * 0.5 - 0.012 * S;
  const bladTopY = bladCenterY + bladH * 0.5;
  const seamY = basinFloorY + bladH * 0.44;

  const manifoldZ = hasContainmentBerm ? (bermD * 0.5 + 0.16 * S) : (bladD * 0.5 + 0.24 * S);
  const manifoldY = padH + 0.34 * S;
  const valveY = manifoldY + 0.24 * S;
  const rValve = 0.135 * S;
  const rHatch = 0.165 * S;
  const rFlange = 0.082 * S;
  const rGauge = 0.072 * S;
  const rHoseLoop = 0.175 * S;
  const rBeacon = 0.052 * S;

  const L = strictLayout({
    S, padW, padD, padH, bermW, bermD, bermH, bermWallT, basinFloorY,
    bladW, bladD, bladH, bladCenterY, bladTopY, seamY,
    manifoldZ, manifoldY, valveY, rValve, rHatch, rFlange, rGauge, rHoseLoop, rBeacon,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matPad = makeMat('mat_ground_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.90, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
  });
  const matBladder = makeMat('mat_bladder_body', 'primary_surface', {
    color: pal.bladder, roughness: 0.54, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
  });
  const matBerm = makeMat('mat_berm_wall', 'secondary_trim', {
    color: pal.berm, roughness: 0.46, metalness: 0.24, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matStrap = makeMat('mat_tie_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSteel = makeMat('mat_steel_frame', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_fitting', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matValveWheel = makeMat('mat_valve_wheel', 'metal_hardware', {
    color: pal.valve, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.80, aoAxis: 'radial_y'
  });
  const matHose = makeMat('mat_transfer_hose', 'secondary_trim', {
    color: pal.hose, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_telemetry_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bladder_body) matByName.mat_bladder_body.color.set(p.bladder);
    if (matByName.mat_berm_wall) matByName.mat_berm_wall.color.set(p.berm);
    if (matByName.mat_ground_pad) matByName.mat_ground_pad.color.set(p.pad);
    if (matByName.mat_tie_strap) matByName.mat_tie_strap.color.set(p.strap);
    if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.steel);
    if (matByName.mat_brass_fitting) matByName.mat_brass_fitting.color.set(p.brass);
    if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.valve);
    if (matByName.mat_telemetry_beacon) {
      matByName.mat_telemetry_beacon.color.set(g);
      setDayEmissive(matByName.mat_telemetry_beacon, g, 0.24);
      setNightEmissive(matByName.mat_telemetry_beacon, g, 1.55);
    }
  });

  // 1. Ground Protective Skid Pad
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.018 * S, 2, 2.5);
  const padMesh = markNamedPart(makeMesh('tank_ground_pad', padGeo, matPad));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const anchorBoltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.028 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pad_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
      bolt.position.set(sx * (L.padW * 0.5 - 0.065 * S), L.padH + 0.008 * S, sz * (L.padD * 0.5 - 0.065 * S));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Secondary Containment Berm (Hollow Recessed Basin + Structural Ribs)
  let decalHostMesh = null;
  if (hasContainmentBerm) {
    const bermGeo = makeRecessedPanel(L.bermW, L.bermH, L.bermD, L.bermWallT, L.bermH * 0.84, 0.016 * S, { upAxis: '+y' });
    const bermMesh = markNamedPart(makeMesh('containment_berm_basin', bermGeo, matBerm));
    bermMesh.position.set(0, L.padH + L.bermH * 0.5 - 0.008 * S, 0);
    animGroup.add(bermMesh);
    bermGeo.dispose();
    decalHostMesh = bermMesh;

    const cornerBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.bermH + 0.024 * S, 0.095 * S, 0.014 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const brace = makeMesh(`berm_corner_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBraceGeo, matSteel);
        brace.position.set(sx * (L.bermW * 0.5 - 0.028 * S), L.padH + L.bermH * 0.5 + 0.002 * S, sz * (L.bermD * 0.5 - 0.028 * S));
        animGroup.add(brace);
      }
    }
    cornerBraceGeo.dispose();

    const ribGeoZ = makeRoundedBox(0.054 * S, L.bermH * 0.86, 0.044 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
      for (const rx of [-0.72 * S, 0.72 * S]) {
        const rib = makeMesh(`berm_rib_z_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? 'l' : 'r'}`, ribGeoZ, matSteel);
        rib.position.set(rx, L.padH + L.bermH * 0.45, sz * (L.bermD * 0.5 + 0.014 * S));
        animGroup.add(rib);
      }
    }
    ribGeoZ.dispose();

    const ribGeoX = makeRoundedBox(0.044 * S, L.bermH * 0.86, 0.054 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const rz of [-0.46 * S, 0.46 * S]) {
        const rib = makeMesh(`berm_rib_x_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, ribGeoX, matSteel);
        rib.position.set(sx * (L.bermW * 0.5 + 0.014 * S), L.padH + L.bermH * 0.45, rz);
        animGroup.add(rib);
      }
    }
    ribGeoX.dispose();
  } else {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, 2.6));
    const plateMesh = markNamedPart(makeMesh('skid_spec_plate', plateGeo, matBerm));
    plateMesh.position.set(-0.56 * S, L.padH + 0.14 * S, L.bladD * 0.5 + 0.08 * S);
    animGroup.add(plateMesh);
    plateGeo.dispose();
    makeStrutBetween('skid_plate_post_l', [-0.74 * S, L.padH - 0.01 * S, L.bladD * 0.5 + 0.08 * S], [-0.74 * S, L.padH + 0.22 * S, L.bladD * 0.5 + 0.08 * S], 0.016 * S, matSteel, { parent: animGroup });
    makeStrutBetween('skid_plate_post_r', [-0.38 * S, L.padH - 0.01 * S, L.bladD * 0.5 + 0.08 * S], [-0.38 * S, L.padH + 0.22 * S, L.bladD * 0.5 + 0.08 * S], 0.016 * S, matSteel, { parent: animGroup });
    decalHostMesh = plateMesh;
  }

  // 3. Primary Hero Silhouette: Plump Collapsible Fuel Bladder + Heat-Welded Seam Flange
  const bladRadius = Math.min(L.bladH * 0.44, 0.25 * S);
  const bladderGeo = makeRoundedBox(L.bladW, L.bladH, L.bladD, bladRadius, 4, 2.25, 0.94);
  const bladderMesh = markNamedPart(makeMesh('fuel_bladder_body', bladderGeo, matBladder));
  bladderMesh.position.set(0, L.bladCenterY, 0);
  animGroup.add(bladderMesh);
  bladderGeo.dispose();

  const seamFlangeGeo = makeRoundedBox(L.bladW + 0.14 * S, 0.034 * S, L.bladD + 0.14 * S, 0.016 * S, 2, 2.4);
  const seamFlange = markNamedPart(makeMesh('bladder_weld_seam', seamFlangeGeo, matBladder));
  seamFlange.position.set(0, L.seamY, 0);
  animGroup.add(seamFlange);
  seamFlangeGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.044 * S], [0, 0.044 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const grom = makeMesh(`seam_grommet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
      grom.position.set(sx * (L.bladW * 0.5 + 0.032 * S), L.seamY - 0.022 * S, sz * (L.bladD * 0.5 + 0.032 * S));
      animGroup.add(grom);
    }
  }
  grommetGeo.dispose();

  // Top Weld Ridge
  const ridgePts = [
    [-L.bladW * 0.38, L.bladTopY - 0.018 * S, 0],
    [-L.bladW * 0.18, L.bladTopY + 0.004 * S, 0],
    [0, L.bladTopY + 0.008 * S, 0],
    [L.bladW * 0.18, L.bladTopY + 0.004 * S, 0],
    [L.bladW * 0.38, L.bladTopY - 0.018 * S, 0]
  ];
  const ridgeGeo = makeTaperedTube(ridgePts, 0.022 * S, 14, 6, { profile: 'strap', aspect: 0.38, normalHint: [0, 1, 0] });
  animGroup.add(makeMesh('bladder_top_weld_ridge', ridgeGeo, matBladder));
  ridgeGeo.dispose();

  // 4. Heavy-Duty Webbing Tie-Down Straps + Anchor Cleats
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.068 * S, 0.010 * S, 1, 2.6));
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.084 * S, 0.008 * S, 1, 2.6));
  for (const [si, sx] of [-0.46 * S, 0.46 * S].entries()) {
    const tag = si === 0 ? 'l' : 'r';
    const anchorZ = L.bladD * 0.5 + 0.095 * S;
    const strapPts = [
      [sx, L.basinFloorY + 0.015 * S, -anchorZ],
      [sx, L.seamY + 0.02 * S, -L.bladD * 0.5 - 0.022 * S],
      [sx, L.bladTopY - 0.01 * S, -L.bladD * 0.34],
      [sx, L.bladTopY + 0.014 * S, 0],
      [sx, L.bladTopY - 0.01 * S, L.bladD * 0.34],
      [sx, L.seamY + 0.02 * S, L.bladD * 0.5 + 0.022 * S],
      [sx, L.basinFloorY + 0.015 * S, anchorZ]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.040 * S, 24, 6, { profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh(`bladder_tie_strap_${tag}`, strapGeo, matStrap)));
    strapGeo.dispose();

    const buckle = makeMesh(`strap_ratchet_buckle_${tag}`, buckleGeo, matSteel);
    buckle.position.set(sx, L.seamY + 0.075 * S, L.bladD * 0.5 + 0.018 * S);
    buckle.rotation.x = 0.48;
    animGroup.add(buckle);

    for (const sz of [-1, 1]) {
      const cleat = makeMesh(`strap_cleat_${tag}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matSteel);
      cleat.position.set(sx, L.basinFloorY + 0.016 * S, sz * anchorZ);
      animGroup.add(cleat);
    }
  }
  cleatGeo.dispose();
  buckleGeo.dispose();

  // 5. Top Inspection Hatch & Pressure Relief Valve Assembly
  const hatchBaseGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rHatch, -0.025 * S],
    [L.rHatch, 0.032 * S],
    [L.rHatch * 0.82, 0.042 * S],
    [L.rHatch * 0.78, 0.082 * S],
    [0, 0.088 * S]
  ], 18);
  const hatchMesh = markNamedPart(makeMesh('top_inspection_hatch', hatchBaseGeo, matSteel));
  hatchMesh.position.set(0, L.bladTopY - 0.010 * S, -0.04 * S);
  animGroup.add(hatchMesh);
  hatchBaseGeo.dispose();

  const hatchBoltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const hBolt = makeMesh(`hatch_bolt_${i + 1}`, hatchBoltGeo, matBrass);
    hBolt.position.set(Math.cos(a) * L.rHatch * 0.86, L.bladTopY + 0.022 * S, -0.04 * S + Math.sin(a) * L.rHatch * 0.86);
    animGroup.add(hBolt);
  }
  hatchBoltGeo.dispose();

  const reliefGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.042 * S, 0.048 * S],
    [0.062 * S, 0.056 * S],
    [0.068 * S, 0.088 * S],
    [0.046 * S, 0.106 * S],
    [0, 0.112 * S]
  ], 14);
  const reliefMesh = markNamedPart(makeMesh('pressure_relief_vent', reliefGeo, matBrass));
  reliefMesh.position.set(0, L.bladTopY + 0.072 * S, -0.04 * S);
  animGroup.add(reliefMesh);
  reliefGeo.dispose();

  // 6. Front Fill & Discharge Manifold Assembly (+Z Hero Face)
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.5));
  const manifoldMesh = markNamedPart(makeMesh('front_valve_manifold', manifoldGeo, matSteel));
  manifoldMesh.position.set(0, L.manifoldY, L.manifoldZ);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  // Twin Stanchions supporting the front manifold down to the ground pad
  for (const sx of [-0.22 * S, 0.22 * S]) {
    makeStrutBetween(
      `manifold_leg_${sx > 0 ? 'l' : 'r'}`,
      [sx, L.padH - 0.012 * S, L.manifoldZ],
      [sx, L.manifoldY - 0.06 * S, L.manifoldZ],
      0.026 * S, matBerm, { parent: animGroup }
    );
  }

  // Main feeder pipe bridging bladder bulkhead into front manifold
  makeStrutBetween(
    'manifold_feed_pipe',
    [0, L.manifoldY, L.bladD * 0.5 - 0.08 * S],
    [0, L.manifoldY, L.manifoldZ - 0.06 * S],
    0.056 * S, matSteel, { parent: animGroup }
  );

  const bulkheadGeo = makeLatheProfile([
    [0, 0], [0.125 * S, 0], [0.125 * S, 0.036 * S], [0.078 * S, 0.048 * S], [0.078 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  bulkheadGeo.rotateX(Math.PI * 0.5);
  const frontBulkhead = makeMesh('bladder_front_bulkhead', bulkheadGeo, matBrass);
  frontBulkhead.position.set(0, L.manifoldY, L.bladD * 0.5 - 0.045 * S);
  animGroup.add(frontBulkhead);
  bulkheadGeo.dispose();

  // Twin Flanged Camlock Ports (port_a & port_b)
  const portFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.030 * S],
    [L.rFlange * 0.68, 0.034 * S],
    [L.rFlange * 0.68, 0.125 * S],
    [L.rFlange * 0.82, 0.132 * S],
    [L.rFlange * 0.82, 0.158 * S],
    [0, 0.164 * S]
  ], 14);
  portFlangeGeo.rotateX(Math.PI * 0.5);
  const camEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.056 * S, 0.024 * S, 0.006 * S, 1, 2.5));

  for (const [pIdx, px] of [-0.21 * S, 0.21 * S].entries()) {
    const tag = pIdx === 0 ? 'a' : 'b';
    const portMesh = markNamedPart(makeMesh(`manifold_camlock_port_${tag}`, portFlangeGeo, matBrass));
    portMesh.position.set(px, L.manifoldY, L.manifoldZ + 0.08 * S);
    animGroup.add(portMesh);

    for (const sgn of [-1, 1]) {
      const ear = makeMesh(`camlock_ear_${tag}_${sgn > 0 ? 'l' : 'r'}`, camEarGeo, matSteel);
      ear.position.set(px + sgn * (L.rFlange * 0.88), L.manifoldY, L.manifoldZ + 0.195 * S);
      animGroup.add(ear);
    }
  }
  portFlangeGeo.dispose();
  camEarGeo.dispose();

  // 7. Rotary Handwheel Gate Valve (rotor_pivot, Y-axis spin, radial_y AO)
  const stemGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.048 * S], [0.032 * S, 0.054 * S], [0.032 * S, 0.175 * S], [0, 0.175 * S]
  ], 12);
  const valveStem = makeMesh('valve_bonnet_stem', stemGeo, matBrass);
  valveStem.position.set(0, L.manifoldY + 0.07 * S, L.manifoldZ);
  animGroup.add(valveStem);
  stemGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, L.manifoldZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 10, 20);
  wheelRimGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('valve_handwheel_rim', wheelRimGeo, matValveWheel)));
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  const spoke1 = makeMesh('valve_handwheel_spoke_1', spokeGeo, matValveWheel);
  const spoke2 = makeMesh('valve_handwheel_spoke_2', spokeGeo, matValveWheel);
  spoke2.rotation.y = Math.PI * 0.5;
  rotorPivot.add(spoke1, spoke2);
  spokeGeo.dispose();

  const hubNutGeo = makeLatheProfile([[0, -0.024 * S], [0.038 * S, -0.024 * S], [0.038 * S, 0.032 * S], [0, 0.036 * S]], 6);
  rotorPivot.add(makeMesh('valve_handwheel_nut', hubNutGeo, matBrass));
  hubNutGeo.dispose();

  // 8. Analog Pressure Gauge (Circular Dial with clipCircle: true)
  const gaugePos = [-0.30 * S, L.manifoldY + 0.19 * S, L.manifoldZ + 0.02 * S];
  makeStrutBetween(
    'pressure_gauge_stem',
    [-0.26 * S, L.manifoldY + 0.06 * S, L.manifoldZ],
    [gaugePos[0], gaugePos[1] - L.rGauge * 0.72, gaugePos[2]],
    0.015 * S, matBrass, { parent: animGroup }
  );

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.034 * S],
    [L.rGauge, -0.034 * S],
    [L.rGauge, 0.028 * S],
    [L.rGauge * 0.88, 0.032 * S],
    [0, 0.032 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('manifold_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const needleAngle = -Math.PI * 0.75 + fillLevel * Math.PI * 1.45;
  const matGaugeDial = makeCanvasDecal('mat_pressure_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F4F1E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.75, Math.PI * 1.65);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.65, Math.PI * 1.98);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.98, Math.PI * 2.25);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.48, w * 0.55);

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAngle) * rad * 0.68, cy + Math.sin(needleAngle) * rad * 0.68);
    ctx2d.stroke();

    ctx2d.fillStyle = '#252932';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.16,
    metalness: 0.08,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55
  });

  mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 9. Back-3/4 Detail: Rear Drain Port & Static Grounding Assembly (-Z Face)
  const rearFlangeGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.068 * S, 0.038 * S], [0.068 * S, 0.095 * S], [0, 0.10 * S]
  ], 14);
  rearFlangeGeo.rotateX(-Math.PI * 0.5);
  const rearDrain = markNamedPart(makeMesh('rear_drain_port', rearFlangeGeo, matSteel));
  rearDrain.position.set(0.18 * S, L.basinFloorY + 0.15 * S, -L.bladD * 0.5 + 0.03 * S);
  animGroup.add(rearDrain);
  rearFlangeGeo.dispose();

  const groundPostX = -0.58 * S;
  const groundPostZ = -(hasContainmentBerm ? L.bermD * 0.5 + 0.04 * S : L.bladD * 0.5 + 0.12 * S);
  makeStrutBetween(
    'grounding_rod_stake',
    [groundPostX, L.padH - 0.01 * S, groundPostZ],
    [groundPostX, L.padH + 0.34 * S, groundPostZ],
    0.018 * S, matBrass, { parent: animGroup }
  );
  const wirePts = [
    [groundPostX, L.padH + 0.28 * S, groundPostZ],
    [groundPostX + 0.16 * S, L.padH + 0.22 * S, groundPostZ - 0.05 * S],
    [groundPostX + 0.36 * S, L.basinFloorY + 0.15 * S, -L.bladD * 0.5 - 0.04 * S],
    [0.18 * S, L.basinFloorY + 0.15 * S, -L.bladD * 0.5 - 0.04 * S]
  ];
  const wireGeo = makeTaperedTube(wirePts, 0.010 * S, 16, 6, { profile: 'round' });
  animGroup.add(makeMesh('static_grounding_cable', wireGeo, matBrass));
  wireGeo.dispose();

  // 10. Optional Asymmetric Side Kit: Transfer Hose Rack + Telemetry Status Beacon (+X Side)
  if (hasTransferHoseKit) {
    const rackX = hasContainmentBerm ? (L.bermW * 0.5 + 0.08 * S) : (L.bladW * 0.5 + 0.18 * S);
    const rackZ = 0.08 * S;

    const rackPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.36 * S, 0.34 * S, 0.010 * S, 1, 2.5));
    const rackPlate = markNamedPart(makeMesh('hose_rack_mount', rackPlateGeo, matSteel));
    rackPlate.position.set(rackX, L.padH + 0.24 * S, rackZ);
    animGroup.add(rackPlate);
    rackPlateGeo.dispose();

    makeStrutBetween(
      'hose_rack_post',
      [rackX, L.padH - 0.01 * S, rackZ],
      [rackX, L.padH + 0.40 * S, rackZ],
      0.024 * S, matBerm, { parent: animGroup }
    );

    const coilGeo = new THREE.TorusGeometry(L.rHoseLoop, 0.028 * S, 10, 22);
    coilGeo.rotateY(Math.PI * 0.5);
    const coil1 = markNamedPart(makeMesh('transfer_hose_coil_1', coilGeo, matHose));
    coil1.position.set(rackX + 0.055 * S, L.padH + 0.24 * S, rackZ);
    const coil2 = makeMesh('transfer_hose_coil_2', coilGeo, matHose);
    coil2.position.set(rackX + 0.105 * S, L.padH + 0.24 * S, rackZ);
    animGroup.add(coil1, coil2);
    coilGeo.dispose();

    const nozzleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.03 * S, -0.07 * S], [0.03 * S, -0.07 * S], [0.04 * S, 0.04 * S], [0.11 * S, 0.08 * S], [0.10 * S, 0.11 * S], [-0.03 * S, 0.07 * S]],
      0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const nozzle = markNamedPart(makeMesh('fuel_dispense_nozzle', nozzleGeo, matBrass));
    nozzle.position.set(rackX + 0.06 * S, L.padH + 0.44 * S, rackZ + 0.02 * S);
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    // Corner Telemetry Mast + Night-Responsive Status Beacon
    const mastX = hasContainmentBerm ? (L.bermW * 0.5 - 0.03 * S) : (L.bladW * 0.5 + 0.14 * S);
    const mastZ = hasContainmentBerm ? (-L.bermD * 0.5 + 0.03 * S) : (-L.bladD * 0.5 - 0.04 * S);
    const mastTopY = L.bladTopY + 0.22 * S;
    makeStrutBetween(
      'telemetry_beacon_mast',
      [mastX, L.padH - 0.01 * S, mastZ],
      [mastX, mastTopY, mastZ],
      0.024 * S, matSteel, { parent: animGroup }
    );
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.038 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 12);
    const beaconBase = makeMesh('telemetry_beacon_base', beaconBaseGeo, matBerm);
    beaconBase.position.set(mastX, mastTopY - 0.01 * S, mastZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('telemetry_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
    beaconDome.position.set(mastX, mastTopY + 0.062 * S, mastZ);
    animGroup.add(beaconDome);
  }

  // 11. Stencil Decals (Front Hazard Placard + Top Capacity Stencil)
  const matHazardDecal = makeCanvasDecal('mat_fuel_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 34, 24);
      ctx2d.lineTo(x + 16, 24);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 24);
      ctx2d.lineTo(x + 18, h - 24);
      ctx2d.lineTo(x + 34, h);
      ctx2d.lineTo(x + 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#F4F1E8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLAMMABLE', w * 0.5, h * 0.48, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('JP-8 FUEL · 10,000L', w * 0.5, h * 0.74, w - 44);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

  if (decalHostMesh) {
    mountSurfaceDecal(
      'front_hazard_placard',
      decalHostMesh,
      matHazardDecal,
      hasContainmentBerm ? [0.54 * S, 0.22 * S] : [0.48 * S, 0.20 * S],
      {
        face: '+z',
        offsetUV: hasContainmentBerm ? [-0.56 * S, 0] : [0, 0],
        surfaceOffset: 0.005 * S,
        parent: animGroup
      }
    );
  }

  const matTopStencil = makeCanvasDecal('mat_bladder_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(244, 241, 232, 0.88)';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = 'rgba(244, 241, 232, 0.92)';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO SMOKING · MAX 10,000L', w * 0.5, h * 0.62, w - 48);
  }, { width: 512, height: 128, roughness: 0.58, metalness: 0.02 });

  mountSurfaceDecal('bladder_top_stencil', bladderMesh, matTopStencil, [0.84 * S, 0.20 * S], {
    face: '+y',
    offsetUV: [0, -0.34 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 12. Standard Machinery Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-0.21 * S, L.manifoldY, L.manifoldZ + 0.25 * S], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0.21 * S, L.manifoldY, L.manifoldZ + 0.25 * S], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_fuel_bladder_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}