// Asset: harbor_cargo_container | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized ISO 20ft harbor shipping container with corrugated steel shell, hollow deck, double cam-lock doors, and optional palletized freight.

export const meta = {
  id: 'harbor_cargo_container',
  name: 'Harbor Cargo Container',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.6,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['harbor', 'port', 'cargo', 'container', 'shipping', 'industrial', 'freight', 'logistics'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior timber deck for freight, crates, or loot pickups',
    top_stack: 'Top center of container roof for stacking another container or dockyard props',
    slot_1: 'Rear-left interior deck cargo slot',
    slot_2: 'Front-right interior deck cargo slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maritime_red',
      options: ['maritime_red', 'harbor_blue', 'freight_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerLength: {
      type: 'number',
      group: 'proportion',
      default: 4.4,
      min: 3.2,
      max: 5.4,
      step: 0.2
    },
    hasInteriorCargo: {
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
      min: 0.7,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Maritime Red 20ft',
      values: { colorway: 'maritime_red', accentColor: '', containerLength: 4.4, hasInteriorCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty 10ft',
      values: { colorway: 'harbor_blue', accentColor: '', containerLength: 3.2, hasInteriorCargo: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Long Freight Loaded',
      values: { colorway: 'freight_amber', accentColor: '', containerLength: 5.4, hasInteriorCargo: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Dockyard Active',
      values: { colorway: 'harbor_blue', accentColor: '#00E5FF', containerLength: 4.6, hasInteriorCargo: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Open Empty Bay',
      values: { colorway: 'maritime_red', accentColor: '#FF9E2C', containerLength: 3.8, hasInteriorCargo: false, openAmount: 0.9, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'harbor_wooden_cargo_pallet',
    'dockyard_bollard_cleat',
    'industrial_hazard_drum_cluster',
    'port_gantry_beacon_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maritime_red', 'harbor_blue', 'freight_amber'], 'maritime_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerLength = clamp(options.containerLength, 3.2, 5.4, 4.4);
  const hasInteriorCargo = options.hasInteriorCargo !== undefined ? Boolean(options.hasInteriorCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, containerLength, hasInteriorCargo, openAmount, nightMode, scale: scaleVal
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
    maritime_red:  { hull: '#B83A32', trim: '#383F48', steel: '#B8C4D0', brass: '#D4A24C', drum: '#2F6FD6', beacon: '#FF9E2C', labelBg: '#232830', labelInk: '#FFF6E5', stripe: '#F2B83B' },
    harbor_blue:   { hull: '#2A5B8C', trim: '#343B44', steel: '#C2CDD8', brass: '#D4A24C', drum: '#C93B4B', beacon: '#00E5FF', labelBg: '#1F2630', labelInk: '#EEF5FB', stripe: '#FF9E2C' },
    freight_amber: { hull: '#C97B24', trim: '#3A3E44', steel: '#B5C0CC', brass: '#E2B44F', drum: '#3B8C5A', beacon: '#FF9E2C', labelBg: '#262422', labelInk: '#FFF6E5', stripe: '#2B3038' }
  };
  const pal = PALETTES[colorway] || PALETTES.maritime_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bodyW = 2.28 * S;
  const bodyH = 2.38 * S;
  const bodyD = containerLength * S;
  const skidH = 0.14 * S;
  const wallT = 0.11 * S;
  const cornerSize = 0.19 * S;
  const doorGap = 0.016 * S;
  const doorOpeningW = bodyW - wallT * 2;
  const doorOpeningH = bodyH - wallT * 2;
  const doorW = (doorOpeningW - doorGap) * 0.5;
  const doorH = doorOpeningH - 0.02 * S;
  const doorT = 0.068 * S;
  const doorCenterY = skidH + bodyH * 0.5;
  const frontFaceZ = bodyD * 0.5;
  const deckTopY = skidH + wallT + 0.032 * S;
  const sideRibCount = Math.max(6, Math.min(12, Math.round(containerLength * 2.1)));
  const smooth = roleProfile ? roleProfile.smoothness : 2.55;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, skidH, wallT, cornerSize,
    doorGap, doorOpeningW, doorOpeningH, doorW, doorH, doorT,
    doorCenterY, frontFaceZ, deckTopY, sideRibCount, smooth
  });

  const matHull = makeMat('mat_container_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.48,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_container_iron', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.84,
    microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_container_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_container_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_container_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWoodDeck = makeMat('mat_container_deck', 'wood_natural', {
    color: '#8C6239', roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matWoodCrate = makeMat('mat_container_crate', 'wood_natural', {
    color: '#A6784B', roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matDrum = makeMat('mat_container_drum', 'cloth_accent', {
    color: pal.drum, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.62
  });
  const matBeacon = makeMat('mat_container_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maritime_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_container_hull) matByName.mat_container_hull.color.set(p.hull);
    if (matByName.mat_container_iron) matByName.mat_container_iron.color.set(p.trim);
    if (matByName.mat_container_steel) matByName.mat_container_steel.color.set(p.steel);
    if (matByName.mat_container_brass) matByName.mat_container_brass.color.set(p.brass);
    if (matByName.mat_container_drum) matByName.mat_container_drum.color.set(p.drum);
    if (matByName.mat_container_beacon) {
      matByName.mat_container_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_container_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_container_beacon, bHex, 1.45);
    }
  });

  const shellGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.bodyD - 0.14 * S, 0.018 * S, { upAxis: '+z' });
  const shellMesh = markNamedPart(makeMesh('container_hull_shell', shellGeo, matHull));
  shellMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const deckGeo = makeRoundedBox(L.doorOpeningW - 0.03 * S, 0.032 * S, L.bodyD - 0.22 * S, 0.008 * S, 1, 2.8);
  const deckMesh = markNamedPart(makeMesh('container_timber_deck', deckGeo, matWoodDeck));
  deckMesh.position.set(0, L.skidH + L.wallT + 0.016 * S, -0.04 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.skidH, L.bodyD - L.cornerSize * 1.4, 0.014 * S, 1, 2.8));
  const forkPocketGeo = makeRecessedPanel(0.06 * S, L.skidH * 0.72, 0.34 * S, 0.022 * S, 0.042 * S, 0.008 * S, { upAxis: '+x' });
  const forkPocketGeoNeg = makeRecessedPanel(0.06 * S, L.skidH * 0.72, 0.34 * S, 0.022 * S, 0.042 * S, 0.008 * S, { upAxis: '-x' });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`container_skid_rail_${tag}`, skidRailGeo, matIron));
    rail.position.set(sx * (L.bodyW * 0.5 - 0.095 * S), L.skidH * 0.5, 0);
    animGroup.add(rail);

    for (const [pi, pz] of [[1, -0.62 * S], [2, 0.62 * S]]) {
      const fp = makeMesh(`forklift_pocket_${tag}_${pi}`, sx > 0 ? forkPocketGeo : forkPocketGeoNeg, matIron);
      fp.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.skidH * 0.52, pz);
      animGroup.add(fp);
    }
  }
  skidRailGeo.dispose(); forkPocketGeo.dispose(); forkPocketGeoNeg.dispose();

  const crossSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - L.cornerSize * 1.5, L.skidH * 0.88, 0.14 * S, 0.012 * S, 1, 2.8));
  for (const [si, sz] of [['front', L.frontFaceZ - 0.08 * S], ['rear', -L.frontFaceZ + 0.08 * S]]) {
    const sill = makeMesh(`container_sill_${si}`, crossSillGeo, matIron);
    sill.position.set(0, L.skidH * 0.5, sz);
    animGroup.add(sill);
  }
  crossSillGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, L.cornerSize, L.cornerSize, 0.022 * S, 2, L.smooth));
  const twistRingGeo = new THREE.TorusGeometry(0.042 * S, 0.012 * S, 6, 12);
  const postH = L.bodyH + L.skidH - L.cornerSize * 1.85;
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, postH, 0.145 * S, 0.016 * S, 1, L.smooth));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - L.cornerSize * 0.42);
      const cz = sz * (L.bodyD * 0.5 - L.cornerSize * 0.42);

      const botCorner = makeMesh(`corner_casting_bot_${cTag}`, cornerGeo, matIron);
      botCorner.position.set(cx, L.cornerSize * 0.5, cz);
      animGroup.add(botCorner);

      const topCorner = markNamedPart(makeMesh(`corner_casting_top_${cTag}`, cornerGeo, matIron));
      topCorner.position.set(cx, L.skidH + L.bodyH - L.cornerSize * 0.42, cz);
      animGroup.add(topCorner);

      const twistLock = makeMesh(`twist_lock_eye_${cTag}`, twistRingGeo, matSteel);
      twistLock.rotation.x = Math.PI * 0.5;
      twistLock.position.set(cx, L.skidH + L.bodyH + L.cornerSize * 0.08, cz);
      animGroup.add(twistLock);

      const post = makeMesh(`corner_post_${cTag}`, cornerPostGeo, matHull);
      post.position.set(cx, L.cornerSize * 0.92 + postH * 0.5, cz);
      animGroup.add(post);
    }
  }
  cornerGeo.dispose(); twistRingGeo.dispose(); cornerPostGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.11 * S, L.bodyD - L.cornerSize * 1.6, 0.014 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const tRail = makeMesh(`top_side_rail_${sx > 0 ? 'l' : 'r'}`, topRailGeo, matIron);
    tRail.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), L.skidH + L.bodyH - 0.045 * S, 0);
    animGroup.add(tRail);
  }
  topRailGeo.dispose();

  const headerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - L.cornerSize * 1.6, 0.12 * S, 0.12 * S, 0.014 * S, 1, L.smooth));
  for (const [hi, hz] of [['front', L.frontFaceZ - 0.055 * S], ['rear', -L.frontFaceZ + 0.055 * S]]) {
    const hBeam = makeMesh(`header_beam_${hi}`, headerBeamGeo, matIron);
    hBeam.position.set(0, L.skidH + L.bodyH - 0.045 * S, hz);
    animGroup.add(hBeam);
  }
  headerBeamGeo.dispose();

  const ribSpanZ = L.bodyD - L.cornerSize * 2.4;
  const sideRibGeo = makeRoundedBox(0.052 * S, L.bodyH - 0.28 * S, 0.14 * S, 0.014 * S, 1, L.smooth);
  const roofRibGeo = makeRoundedBox(L.bodyW - 0.34 * S, 0.048 * S, 0.16 * S, 0.014 * S, 1, L.smooth);

  for (let i = 0; i < L.sideRibCount; i++) {
    const t = L.sideRibCount > 1 ? i / (L.sideRibCount - 1) - 0.5 : 0;
    const rz = t * ribSpanZ;

    for (const sx of [-1, 1]) {
      const sRib = makeMesh(`side_rib_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sideRibGeo, matHull);
      sRib.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.skidH + L.bodyH * 0.5, rz);
      animGroup.add(sRib);
    }

    const rRib = makeMesh(`roof_rib_${i + 1}`, roofRibGeo, matHull);
    rRib.position.set(0, L.skidH + L.bodyH + 0.010 * S, rz);
    animGroup.add(rRib);
  }
  sideRibGeo.dispose(); roofRibGeo.dispose();

  const rearRibGeo = makeRoundedBox(0.14 * S, L.bodyH - 0.32 * S, 0.052 * S, 0.014 * S, 1, L.smooth);
  for (let i = 0; i < 5; i++) {
    const rx = (i / 4 - 0.5) * (L.bodyW - 0.62 * S);
    const rr = makeMesh(`rear_rib_${i + 1}`, rearRibGeo, matHull);
    rr.position.set(rx, L.skidH + L.bodyH * 0.5, -L.frontFaceZ - 0.010 * S);
    animGroup.add(rr);
  }
  rearRibGeo.dispose();

  const rearVentGeo = makeRecessedPanel(0.56 * S, 0.38 * S, 0.09 * S, 0.045 * S, 0.055 * S, 0.010 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_vent_housing', rearVentGeo, matIron));
  rearVent.position.set(-0.46 * S, L.skidH + L.bodyH * 0.72, -L.frontFaceZ - 0.036 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(0.42 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const lv = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matSteel);
    lv.position.set(-0.46 * S, L.skidH + L.bodyH * 0.72 + (li - 1.5) * 0.068 * S, -L.frontFaceZ - 0.058 * S);
    lv.rotation.x = 0.32;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const placardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.68 * S, 1.48 * S, 0.010 * S, 1, 2.8));
  const matSideStencil = makeCanvasDecal('mat_container_side_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(24, h - 54, w - 48, 28);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARBOR LINE', w * 0.5, h * 0.36, w - 64);
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('OP3D 742088  22G1', w * 0.5, h * 0.64, w - 64);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`side_placard_plate_${tag}`, placardPlateGeo, matIron));
    plate.position.set(sx * (L.bodyW * 0.5 + 0.036 * S), L.skidH + L.bodyH * 0.62, 0.12 * S);
    animGroup.add(plate);

    mountSurfaceDecal(`side_shipping_stencil_${tag}`, plate, matSideStencil, [1.36 * S, 0.58 * S], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  placardPlateGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_container_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX GROSS 30480 KG', w * 0.5, h * 0.38, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.fillText('CSC SAFETY APPROVED', w * 0.5, h * 0.70, w - 40);
  }, { width: 512, height: 192, roughness: 0.40, metalness: 0.15 });

  const rearSignPlate = makeMesh('rear_spec_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.26 * S, 0.036 * S, 0.008 * S, 1, 2.8)), matIron);
  rearSignPlate.position.set(0.36 * S, L.skidH + L.bodyH * 0.68, -L.frontFaceZ - 0.034 * S);
  animGroup.add(rearSignPlate);
  mountSurfaceDecal('rear_spec_decal', rearSignPlate, matRearPlate, [0.58 * S, 0.20 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const manifestTube = makeMesh('side_manifest_tube', makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.28 * S], [0.048 * S, 0.29 * S], [0.048 * S, 0.34 * S], [0, 0.34 * S]
  ], 12), matBrass);
  manifestTube.position.set(L.bodyW * 0.5 + 0.046 * S, L.skidH + 0.64 * S, L.frontFaceZ - 0.34 * S);
  animGroup.add(manifestTube);

  const manifestBracket = makeMesh('side_manifest_bracket', makeRoundedBox(0.06 * S, 0.08 * S, 0.10 * S, 0.008 * S, 1, 2.6), matIron);
  manifestBracket.position.set(L.bodyW * 0.5 + 0.016 * S, L.skidH + 0.80 * S, L.frontFaceZ - 0.34 * S);
  animGroup.add(manifestBracket);

  const beaconBaseY = L.skidH + L.bodyH + 0.02 * S;
  const beaconX = L.bodyW * 0.5 - 0.26 * S;
  const beaconZ = L.frontFaceZ - 0.28 * S;
  const beaconBase = markNamedPart(makeMesh('roof_beacon_base', makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.105 * S, 0.055 * S], [0.082 * S, 0.075 * S], [0, 0.075 * S]
  ], 14), matIron));
  beaconBase.position.set(beaconX, beaconBaseY, beaconZ);
  animGroup.add(beaconBase);

  const rBeacon = 0.068 * S;
  const beaconDome = markNamedPart(makeMesh('roof_beacon_dome', makeLatheProfile([
    [0, 0], [rBeacon, 0], [rBeacon, 0.08 * S], [rBeacon * 0.72, 0.125 * S], [0, 0.14 * S]
  ], 14), matBeacon, false));
  beaconDome.position.set(beaconX, beaconBaseY + 0.068 * S, beaconZ);
  animGroup.add(beaconDome);

  const beaconCageRing = makeMesh('roof_beacon_cage_ring', new THREE.TorusGeometry(0.086 * S, 0.011 * S, 6, 14), matBrass);
  beaconCageRing.rotation.x = Math.PI * 0.5;
  beaconCageRing.position.set(beaconX, beaconBaseY + 0.145 * S, beaconZ);
  animGroup.add(beaconCageRing);

  const conduit = makeStrutBetween(
    'roof_beacon_conduit',
    [beaconX, beaconBaseY + 0.03 * S, beaconZ],
    [beaconX, beaconBaseY + 0.03 * S, beaconZ - 0.68 * S],
    0.018 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  if (conduit) animGroup.add(conduit);

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bodyW * 0.5 - L.wallT, L.doorCenterY, L.frontFaceZ - 0.02 * S], {
    role: 'door_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 130] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 2.15, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.bodyW * 0.5 + L.wallT, L.doorCenterY, L.frontFaceZ - 0.02 * S], {
    role: 'door_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-130, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * 2.15, 0] });

  const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.014 * S, 2, L.smooth));
  const doorRibGeo = makeRoundedBox(L.doorW - 0.18 * S, 0.11 * S, 0.036 * S, 0.010 * S, 1, L.smooth);
  const doorSealGeo = makeRoundedBox(0.024 * S, L.doorH - 0.02 * S, L.doorT + 0.012 * S, 0.006 * S, 1, 2.5);
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.068 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.8));

  const matDoorCode = makeCanvasDecal('mat_container_door_code', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAY 04-A', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('TARE 2250 KG', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.15 });

  const buildDoorLeaf = (sideTag, dirX, hostOffset) => {
    const cx = dirX * (L.doorW * 0.5);
    const leaf = markNamedPart(makeMesh(`cargo_door_leaf_${sideTag}`, doorLeafGeo, matHull));
    leaf.position.set(cx, 0, 0);
    hostOffset.add(leaf);

    const seal = makeMesh(`cargo_door_seal_${sideTag}`, doorSealGeo, matRubber);
    seal.position.set(dirX * (L.doorW - 0.006 * S), 0, 0);
    hostOffset.add(seal);

    for (const [ri, ry] of [[1, -0.66 * S], [2, -0.18 * S], [3, 0.30 * S]]) {
      const rib = makeMesh(`door_rib_${sideTag}_${ri}`, doorRibGeo, matHull);
      rib.position.set(cx, ry, L.doorT * 0.5 + 0.008 * S);
      hostOffset.add(rib);
    }

    for (const [hi, hy] of [[1, -L.doorH * 0.36], [2, 0], [3, L.doorH * 0.36]]) {
      const knuckle = makeMesh(`door_hinge_${sideTag}_${hi}`, hingeKnuckleGeo, matIron);
      knuckle.position.set(dirX * 0.015 * S, hy, L.doorT * 0.42);
      hostOffset.add(knuckle);
    }

    for (const [bi, bxFrac] of [[1, 0.34], [2, 0.74]]) {
      const bx = dirX * (L.doorW * bxFrac);
      const barZ = L.doorT * 0.5 + 0.044 * S;
      makeStrutBetween(
        `door_lock_bar_${sideTag}_${bi}`,
        [bx, -L.doorH * 0.46, barZ],
        [bx, L.doorH * 0.46, barZ],
        0.017 * S, matSteel, { embed: 0.01 * S, radialSeg: 8, parent: hostOffset }
      );

      for (const [ki, ky] of [['bot', -L.doorH * 0.44], ['top', L.doorH * 0.44]]) {
        const keeper = makeMesh(`door_keeper_${sideTag}_${bi}_${ki}`, keeperGeo, matIron);
        keeper.position.set(bx, ky, L.doorT * 0.5 + 0.022 * S);
        hostOffset.add(keeper);
      }

      const handle = makeMesh(`door_handle_${sideTag}_${bi}`, handleGeo, matBrass);
      handle.position.set(bx - dirX * 0.055 * S, -0.34 * S, barZ + 0.018 * S);
      hostOffset.add(handle);
    }

    if (sideTag === 'r') {
      const codePlate = makeMesh('door_r_code_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matIron);
      codePlate.position.set(cx, L.doorH * 0.34, L.doorT * 0.5 + 0.012 * S);
      hostOffset.add(codePlate);
      mountSurfaceDecal('door_r_code_decal', codePlate, matDoorCode, [0.32 * S, 0.14 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: hostOffset
      });
    }
  };

  buildDoorLeaf('l', -1, doorLOffset);
  buildDoorLeaf('r', 1, doorROffset);

  doorLeafGeo.dispose(); doorRibGeo.dispose(); doorSealGeo.dispose();
  hingeKnuckleGeo.dispose(); keeperGeo.dispose(); handleGeo.dispose();

  if (hasInteriorCargo) {
    const palletW = 1.04 * S;
    const palletD = 0.96 * S;
    const palletH = 0.12 * S;
    const palletX = 0.30 * S;
    const palletZ = -0.38 * S;

    const runnerGeo = makeRoundedBox(0.09 * S, palletH * 0.72, palletD, 0.008 * S, 1, 2.6);
    for (const [ri, rx] of [[1, -0.44 * S], [2, 0], [3, 0.44 * S]]) {
      const runner = makeMesh(`cargo_pallet_runner_${ri}`, runnerGeo, matWoodDeck);
      runner.position.set(palletX + rx, L.deckTopY + palletH * 0.36 - 0.006 * S, palletZ);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatGeo = makeRoundedBox(palletW, 0.032 * S, 0.15 * S, 0.006 * S, 1, 2.6);
    for (let si = 0; si < 5; si++) {
      const sz = (si / 4 - 0.5) * (palletD - 0.16 * S);
      const slat = makeMesh(`cargo_pallet_slat_${si + 1}`, slatGeo, matWoodDeck);
      slat.position.set(palletX, L.deckTopY + palletH - 0.018 * S, palletZ + sz);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const crate1W = 0.86 * S;
    const crate1H = 0.68 * S;
    const crate1D = 0.78 * S;
    const crate1 = markNamedPart(makeMesh('interior_cargo_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(crate1W, crate1H, crate1D, 0.022 * S, 2, 2.5)), matWoodCrate));
    crate1.position.set(palletX, L.deckTopY + palletH + crate1H * 0.5 - 0.008 * S, palletZ);
    animGroup.add(crate1);

    const crate2W = 0.58 * S;
    const crate2H = 0.46 * S;
    const crate2D = 0.56 * S;
    const crate2 = markNamedPart(makeMesh('interior_cargo_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(crate2W, crate2H, crate2D, 0.018 * S, 2, 2.5)), matWoodCrate));
    crate2.position.set(palletX - 0.06 * S, L.deckTopY + palletH + crate1H + crate2H * 0.5 - 0.014 * S, palletZ - 0.04 * S);
    crate2.rotation.y = 0.14;
    animGroup.add(crate2);

    const rDrum = 0.28 * S;
    const drumH = 0.88 * S;
    const drumGeo = makeLatheProfile([
      [0, 0], [rDrum, 0], [rDrum, 0.04 * S], [rDrum * 0.96, 0.06 * S],
      [rDrum * 0.96, 0.28 * S], [rDrum * 1.03, 0.30 * S], [rDrum * 1.03, 0.34 * S], [rDrum * 0.96, 0.36 * S],
      [rDrum * 0.96, 0.54 * S], [rDrum * 1.03, 0.56 * S], [rDrum * 1.03, 0.60 * S], [rDrum * 0.96, 0.62 * S],
      [rDrum * 0.96, drumH - 0.05 * S], [rDrum, drumH - 0.03 * S], [rDrum, drumH], [0, drumH]
    ], 18);
    const drumX = -0.56 * S;
    const drumZ = 0.36 * S;
    const drumMesh = markNamedPart(makeMesh('interior_cargo_drum', drumGeo, matDrum));
    drumMesh.position.set(drumX, L.deckTopY - 0.008 * S, drumZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const drumCap = makeMesh('interior_drum_cap', makeRoundedBox(0.08 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.6), matBrass);
    drumCap.position.set(drumX + 0.10 * S, L.deckTopY + drumH + 0.006 * S, drumZ + 0.06 * S);
    animGroup.add(drumCap);
  }

  addSocket('interior_socket', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.skidH + L.bodyH + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.42 * S, L.deckTopY, -0.55 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-0.42 * S, L.deckTopY, 0.45 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(shellMesh, {
    name: 'col_container_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_container_door_l',
    type: 'box',
    parentNode: doorLPivot,
    layer: 'prop'
  });
  addAutoCollider(doorROffset, {
    name: 'col_container_door_r',
    type: 'box',
    parentNode: doorRPivot,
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