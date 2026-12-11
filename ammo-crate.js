// Asset: ammo_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Persona: industrial_heavy_hazard

export const meta = {
  id: 'ammo_crate',
  name: 'Tactical Ammo Supply Crate',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['ammo', 'crate', 'supply', 'ordnance', 'military', 'tactical', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center interior rack slot for special ordnance or glowing power core pickups',
    slot_1: 'Left interior compartment slot for ammo magazines or grenades',
    slot_2: 'Right interior compartment slot for ammo magazines or medkits',
    top_stack: 'Top center of closed lid for stacking secondary ammo tins or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_ordnance',
      options: ['ranger_ordnance', 'hazard_desert', 'cyber_specops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasAmmoPayload: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCarryHandles: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Ordnance Crate',
      values: {
        colorway: 'ranger_ordnance',
        accentColor: '',
        crateWidth: 0.96,
        hasAmmoPayload: true,
        hasSideCarryHandles: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Field Box',
      values: {
        colorway: 'hazard_desert',
        accentColor: '',
        crateWidth: 0.76,
        hasAmmoPayload: false,
        hasSideCarryHandles: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Spec-Ops Armory Chest',
      values: {
        colorway: 'ranger_ordnance',
        accentColor: '',
        crateWidth: 1.24,
        hasAmmoPayload: true,
        hasSideCarryHandles: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Cyber Beacon Supply Drop',
      values: {
        colorway: 'cyber_specops',
        accentColor: '#00E5FF',
        crateWidth: 1.0,
        hasAmmoPayload: true,
        hasSideCarryHandles: true,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Desert Munitions Case',
      values: {
        colorway: 'hazard_desert',
        accentColor: '#FF9E2C',
        crateWidth: 1.12,
        hasAmmoPayload: true,
        hasSideCarryHandles: false,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'heavy_ordnance_shell_rack',
    'tactical_medkit_case',
    'explosive_hazard_barrel',
    'military_supply_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_ordnance', 'hazard_desert', 'cyber_specops'], 'ranger_ordnance');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.96);
  const hasAmmoPayload = options.hasAmmoPayload !== undefined ? Boolean(options.hasAmmoPayload) : true;
  const hasSideCarryHandles = options.hasSideCarryHandles !== undefined ? Boolean(options.hasSideCarryHandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    crateWidth,
    hasAmmoPayload,
    hasSideCarryHandles,
    openAmount,
    nightMode,
    scale: scaleVal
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
    ranger_ordnance: {
      body: '#3B8C5A',
      wood: '#6E4726',
      iron: '#3A414A',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      warhead: '#C93B4B',
      strap: '#5A3A22',
      glow: '#FF9E2C'
    },
    hazard_desert: {
      body: '#E2C285',
      wood: '#9C6B3F',
      iron: '#525964',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      warhead: '#C93B4B',
      strap: '#5A3A22',
      glow: '#FF3B6B'
    },
    cyber_specops: {
      body: '#525964',
      wood: '#2E333B',
      iron: '#3A414A',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      warhead: '#2F6FD6',
      strap: '#3A414A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_ordnance;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.38 * S;
  const baseD = 0.58 * S;
  const skidH = 0.044 * S;
  const wallBorder = 0.056 * S;
  const cavityDepth = baseH * 0.72;
  const cavityFloorY = skidH + (baseH - cavityDepth);
  const lidH = 0.11 * S;
  const archH = 0.045 * S;
  const lidWallThick = 0.035 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const ribOffsetX = baseW * 0.28;
  const cornerX = baseW * 0.5 - 0.022 * S;
  const cornerZ = baseD * 0.5 - 0.022 * S;
  const rShell = 0.044 * S;
  const shellH = 0.22 * S;
  const rRivet = 0.011 * S;

  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.55,
    baseW,
    baseH,
    baseD,
    skidH,
    wallBorder,
    cavityDepth,
    cavityFloorY,
    lidH,
    archH,
    lidWallThick,
    lidHingeY,
    lidHingeZ,
    ribOffsetX,
    cornerX,
    cornerZ,
    rShell,
    shellH,
    rRivet,
    hasAmmoPayload,
    hasSideCarryHandles
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.46,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWarhead = makeMat('mat_crate_warhead', 'cloth_accent', {
    color: pal.warhead,
    roughness: 0.38,
    metalness: 0.08
  });
  const matStrap = makeMat('mat_crate_strap', 'organic_skin', {
    color: pal.strap,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_ordnance;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_warhead) matByName.mat_crate_warhead.color.set(p.warhead);
    if (matByName.mat_crate_strap) matByName.mat_crate_strap.color.set(p.strap);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_crate_beacon, gHex, 0.22);
      setNightEmissive(matByName.mat_crate_beacon, gHex, 1.45);
    }
  });

  // 1. Primary Open-Top Armored Hull & Heavy Base Skids
  const hullGeo = makeRecessedPanel(
    L.baseW,
    L.baseH,
    L.baseD,
    L.wallBorder,
    L.cavityDepth,
    0.016 * S,
    { upAxis: '+y' }
  );
  const hullMesh = markNamedPart(makeMesh('crate_hull_base', hullGeo, matBody));
  hullMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.14 * S, L.skidH + 0.012 * S, L.baseD + 0.024 * S, 0.012 * S, {
      segments: 2,
      smoothness: L.smoothness
    })
  );
  for (const [sIdx, sx] of [[-1, -L.baseW * 0.34], [1, L.baseW * 0.34]]) {
    const tag = sIdx < 0 ? 'r' : 'l';
    const skid = markNamedPart(makeMesh(`crate_skid_${tag}`, skidGeo, matIron));
    skid.position.set(sx, (L.skidH + 0.012 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Corner Armor Bumpers, Vertical Ribs, Rear Hinge Knuckles & Domed Rivets
  const cornerPostGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.062 * S, L.baseH + 0.014 * S, 0.062 * S, 0.012 * S, {
      segments: 2,
      smoothness: L.smoothness
    })
  );
  const footBumperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.082 * S, L.skidH + 0.022 * S, 0.082 * S, 0.014 * S, {
      segments: 2,
      smoothness: L.smoothness
    })
  );
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const post = makeMesh(`crate_corner_post_${sideTag}_${fbTag}`, cornerPostGeo, matIron);
      post.position.set(sx * L.cornerX, L.skidH + L.baseH * 0.5, sz * L.cornerZ);
      animGroup.add(post);

      const bumper = makeMesh(`crate_corner_bumper_${sideTag}_${fbTag}`, footBumperGeo, matSteel);
      bumper.position.set(sx * (L.cornerX + 0.004 * S), (L.skidH + 0.022 * S) * 0.5, sz * (L.cornerZ + 0.004 * S));
      animGroup.add(bumper);

      const rivetTop = makeMesh(`crate_rivet_top_${sideTag}_${fbTag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * L.cornerX, L.skidH + L.baseH * 0.82, sz * (L.baseD * 0.5 + 0.011 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`crate_rivet_bot_${sideTag}_${fbTag}`, rivetGeo, matBrass);
      rivetBot.position.set(sx * L.cornerX, L.skidH + L.baseH * 0.22, sz * (L.baseD * 0.5 + 0.011 * S));
      animGroup.add(rivetBot);
    }
  }
  cornerPostGeo.dispose();
  footBumperGeo.dispose();
  rivetGeo.dispose();

  // Front & back vertical stiffening ribs + rear hinge knuckles
  const vertRibGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.048 * S, L.baseH - 0.024 * S, 0.024 * S, 0.007 * S, {
      segments: 2,
      smoothness: L.smoothness
    })
  );
  const knuckleGeo = makeLatheProfile(
    [
      [0, -0.036 * S],
      [0.024 * S, -0.036 * S],
      [0.024 * S, 0.036 * S],
      [0, 0.036 * S]
    ],
    12
  );
  for (const [rIdx, rx] of [[1, -L.ribOffsetX], [2, L.ribOffsetX]]) {
    const ribF = makeMesh(`crate_front_rib_${rIdx}`, vertRibGeo, matIron);
    ribF.position.set(rx, L.skidH + L.baseH * 0.5, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(ribF);

    const ribB = makeMesh(`crate_back_rib_${rIdx}`, vertRibGeo, matIron);
    ribB.position.set(rx, L.skidH + L.baseH * 0.5, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(ribB);

    const knuckle = makeMesh(`crate_hinge_knuckle_${rIdx}`, knuckleGeo, matSteel);
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(rx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  vertRibGeo.dispose();
  knuckleGeo.dispose();

  // 3. Front Tactical Lock Escutcheon, Toggle Clamps & Glowing Status Beacon
  const lockPlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.22 * S, 0.13 * S, 0.024 * S, 0.008 * S, {
      segments: 2,
      smoothness: L.smoothness
    })
  );
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const beaconFrameGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11 * S, 0.054 * S, 0.022 * S, 0.007 * S, {
      segments: 2,
      smoothness: L.smoothness
    })
  );
  const beaconFrame = makeMesh('crate_beacon_bezel', beaconFrameGeo, matSteel);
  beaconFrame.position.set(0, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(beaconFrame);
  beaconFrameGeo.dispose();

  const beaconCoreGeo = makeRoundedBox(0.078 * S, 0.028 * S, 0.018 * S, 0.005 * S, {
    segments: 2,
    smoothness: 2.3
  });
  const beaconCore = markNamedPart(makeMesh('crate_status_beacon', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.025 * S);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  // Front stencil decal & back serial plate decal
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);

    // Hazard diagonal stripes at top and bottom borders
    ctx2d.fillStyle = '#D4A24C';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 2, 16);
      ctx2d.lineTo(x - 12, 16);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 16);
      ctx2d.lineTo(x + 14, h - 16);
      ctx2d.lineTo(x + 2, h);
      ctx2d.lineTo(x - 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 20, w - 16, h - 40);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO · 7.62MM', w * 0.5, h * 0.44, w - 36);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LOT OP-3D // HIGH EXPLOSIVE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('crate_front_stencil', hullMesh, matFrontStencil, [0.34 * S, 0.14 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  mountSurfaceDecal('crate_back_stencil', hullMesh, matFrontStencil, [0.30 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Optional Heavy Side Carry Handles & Bolted Escutcheons
  if (L.hasSideCarryHandles) {
    const sideMountGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.026 * S, 0.095 * S, 0.24 * S, 0.008 * S, {
        segments: 2,
        smoothness: L.smoothness
      })
    );
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const mountPlate = markNamedPart(makeMesh(`crate_side_plate_${sideTag}`, sideMountGeo, matIron));
      mountPlate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.skidH + L.baseH * 0.54, 0);
      animGroup.add(mountPlate);

      const bailPts = [
        [sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.56, -0.075 * S],
        [sx * (L.baseW * 0.5 + 0.048 * S), L.skidH + L.baseH * 0.48, -0.068 * S],
        [sx * (L.baseW * 0.5 + 0.048 * S), L.skidH + L.baseH * 0.48, 0.068 * S],
        [sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.56, 0.075 * S]
      ];
      const bailGeo = makeTaperedTube(bailPts, 0.012 * S, 14, 8, { profile: 'round' });
      const bailMesh = makeMesh(`crate_carry_handle_${sideTag}`, bailGeo, matSteel);
      animGroup.add(bailMesh);
    }
    sideMountGeo.dispose();
  }

  // 5. Interior Timber Divider Rack & Brass Ordnance Payload
  const linerBoardGeo = makeRoundedBox(
    L.baseW - L.wallBorder * 2.15,
    0.022 * S,
    L.baseD - L.wallBorder * 2.15,
    0.006 * S,
    { segments: 1, smoothness: 2.2 }
  );
  const linerBoard = markNamedPart(makeMesh('crate_interior_liner', linerBoardGeo, matWood));
  linerBoard.position.set(0, L.cavityFloorY + 0.011 * S, 0);
  animGroup.add(linerBoard);
  linerBoardGeo.dispose();

  if (L.hasAmmoPayload) {
    const dividerGeo = makeRoundedBox(
      0.024 * S,
      L.cavityDepth * 0.66,
      L.baseD - L.wallBorder * 2.3,
      0.006 * S,
      { segments: 1, smoothness: 2.2 }
    );
    const dividerMesh = markNamedPart(makeMesh('crate_interior_divider', dividerGeo, matWood));
    dividerMesh.position.set(0, L.cavityFloorY + L.cavityDepth * 0.33 + 0.012 * S, 0);
    animGroup.add(dividerMesh);
    dividerGeo.dispose();

    // Left bay: 4 standing brass artillery/autocannon cartridges + red ballistic tips
    const casingGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rShell * 1.04, 0],
        [L.rShell * 1.04, 0.014 * S],
        [L.rShell * 0.96, 0.022 * S],
        [L.rShell * 0.94, L.shellH * 0.62],
        [L.rShell * 0.72, L.shellH * 0.76],
        [L.rShell * 0.70, L.shellH * 0.88],
        [0, L.shellH * 0.88]
      ],
      14
    );
    const warheadGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rShell * 0.68, 0],
        [L.rShell * 0.56, L.shellH * 0.16],
        [L.rShell * 0.28, L.shellH * 0.30],
        [0, L.shellH * 0.36]
      ],
      14
    );

    const shellSlots = [
      [-L.baseW * 0.26, -0.095 * S],
      [-L.baseW * 0.13, -0.095 * S],
      [-L.baseW * 0.26, 0.095 * S],
      [-L.baseW * 0.13, 0.095 * S]
    ];
    for (const [idx, [sx, sz]] of shellSlots.entries()) {
      const shellCasing = markNamedPart(makeMesh(`ammo_shell_casing_${idx + 1}`, casingGeo, matBrass));
      shellCasing.position.set(sx, L.cavityFloorY + 0.018 * S, sz);
      animGroup.add(shellCasing);

      const shellTip = makeMesh(`ammo_shell_warhead_${idx + 1}`, warheadGeo, matWarhead);
      shellTip.position.set(sx, L.cavityFloorY + 0.018 * S + L.shellH * 0.86, sz);
      animGroup.add(shellTip);
    }
    casingGeo.dispose();
    warheadGeo.dispose();

    // Right bay: 2 stacked heavy ammo magazines + leather retention strap
    const magBoxW = L.baseW * 0.28;
    const magBoxH = 0.088 * S;
    const magBoxD = L.baseD * 0.56;
    const magBoxGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(magBoxW, magBoxH, magBoxD, 0.012 * S, {
        segments: 2,
        smoothness: L.smoothness
      })
    );
    const magLower = markNamedPart(makeMesh('ammo_sub_box_lower', magBoxGeo, matIron));
    magLower.position.set(L.baseW * 0.20, L.cavityFloorY + 0.018 * S + magBoxH * 0.5, 0);
    animGroup.add(magLower);

    const magUpper = markNamedPart(makeMesh('ammo_sub_box_upper', magBoxGeo, matBody));
    magUpper.position.set(L.baseW * 0.20, L.cavityFloorY + 0.018 * S + magBoxH * 1.52, -0.012 * S);
    magUpper.rotation.y = 0.04;
    animGroup.add(magUpper);
    magBoxGeo.dispose();

    const strapW = magBoxW * 0.52;
    const strapTopY = L.cavityFloorY + 0.018 * S + magBoxH * 2.04;
    const strapBotY = L.cavityFloorY + 0.024 * S;
    const strapHalfD = magBoxD * 0.51;
    const strapPts = [
      [L.baseW * 0.20 - strapW, strapBotY, -strapHalfD],
      [L.baseW * 0.20 - strapW, strapTopY, -strapHalfD * 0.82],
      [L.baseW * 0.20, strapTopY + 0.008 * S, 0],
      [L.baseW * 0.20 + strapW, strapTopY, strapHalfD * 0.82],
      [L.baseW * 0.20 + strapW, strapBotY, strapHalfD]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.013 * S, 16, 8, {
      profile: 'strap',
      aspect: 2.2
    });
    const strapMesh = makeMesh('ammo_retention_strap', strapGeo, matStrap);
    animGroup.add(strapMesh);
  }

  // 6. Hinged Armored Vaulted Lid (Zeroed Rest Pose + Hollow Cavity Clearance)
  const lidPivot = markNamedPart(
    mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: openAmount
    })
  );
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.48, 0, 0]
  });

  const lidGeo = makeVaultedChestBox(
    L.baseW,
    L.baseW * 0.98,
    L.lidH,
    L.baseD,
    L.baseD * 0.98,
    L.archH,
    {
      hollow: true,
      wallThickness: L.lidWallThick
    }
  );
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow armored lid reinforcement ribs (also hollow so interior payload never clips)
  const lidRibGeo = bakeConvexEdgeHighlight(
    makeVaultedChestBox(
      0.068 * S,
      0.066 * S,
      L.lidH + 0.014 * S,
      L.baseD + 0.022 * S,
      L.baseD + 0.018 * S,
      L.archH + 0.012 * S,
      {
        hollow: true,
        wallThickness: 0.026 * S
      }
    )
  );
  const latchClaspGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, 0.105 * S, 0.026 * S, 0.008 * S, {
      segments: 2,
      smoothness: L.smoothness
    })
  );

  for (const [bIdx, bx] of [[1, -L.ribOffsetX], [2, L.ribOffsetX]]) {
    const lidRib = markNamedPart(makeMesh(`crate_lid_rib_${bIdx}`, lidRibGeo, matIron));
    lidRib.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(lidRib);

    const latch = markNamedPart(makeMesh(`crate_lid_latch_${bIdx}`, latchClaspGeo, matBrass));
    latch.position.set(bx, -0.014 * S, L.baseD + 0.016 * S);
    lidOffset.add(latch);
  }
  lidRibGeo.dispose();
  latchClaspGeo.dispose();

  // Top lid grab bar & top ordnance stencil
  const topHandleGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.24 * S, 0.028 * S, 0.065 * S, 0.008 * S, {
      segments: 2,
      smoothness: L.smoothness
    })
  );
  const topHandle = markNamedPart(makeMesh('crate_lid_top_bar', topHandleGeo, matSteel));
  topHandle.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(topHandle);
  topHandleGeo.dispose();

  // 7. Standard Hardware Interface Sockets & Physics Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.20, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.20, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.022 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ammo_crate_body',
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