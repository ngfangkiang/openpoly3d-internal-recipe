// Asset: twenty_foot_container | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// 20ft ISO intermodal shipping container (6.06m x 2.44m x 2.59m) with hollow interior,
// articulated double cargo doors, locking bars, corner castings, stencil decals, and cargo load.

export const meta = {
  id: 'twenty_foot_container',
  name: 'Twenty-Foot ISO Shipping Container',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 3.4,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_cargo', 'customizable_colorway'],
  sceneTags: ['container', 'shipping', 'cargo', 'industrial', 'port', 'warehouse', 'intermodal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow container floor deck for cargo pallets, crates, or equipment',
    top_stack: 'Roof center aligned with ISO corner castings for stacking containers or roof props',
    slot_1: 'Forward interior cargo bay slot',
    slot_2: 'Rear interior cargo bay slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'maritime_red',
      options: ['maritime_red', 'ocean_blue', 'harbor_green', 'industrial_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.59,
      min: 2.45,
      max: 2.90,
      step: 0.05
    },
    hasCargoLoad: {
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
      min: 0.6,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard 20ft Maritime Red',
      values: { colorway: 'maritime_red', accentColor: '', containerHeight: 2.59, hasCargoLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Yard Blue Unit',
      values: { colorway: 'ocean_blue', accentColor: '', containerHeight: 2.45, hasCargoLoad: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'High-Cube Open Loaded',
      values: { colorway: 'harbor_green', accentColor: '', containerHeight: 2.90, hasCargoLoad: true, openAmount: 0.7, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Dock Ochre Bay',
      values: { colorway: 'industrial_ochre', accentColor: '#FF9E2C', containerHeight: 2.65, hasCargoLoad: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'High-Cube Empty Inspection',
      values: { colorway: 'ocean_blue', accentColor: '#00E5FF', containerHeight: 2.90, hasCargoLoad: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_cargo_pallet_stack',
    'industrial_hazard_drum_cluster',
    'port_container_twistlock_chock',
    'warehouse_warning_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['maritime_red', 'ocean_blue', 'harbor_green', 'industrial_ochre'], 'maritime_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerHeight = clamp(options.containerHeight, 2.45, 2.90, 2.59);
  const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, containerHeight, hasCargoLoad, openAmount, nightMode, scale: scaleVal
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
    maritime_red:     { paint: '#A8322E', trim: '#78211E', cast: '#333A42', galv: '#C2CCD6', rubber: '#22262C', wood: '#9E7447', crate: '#C29A63', drum: '#2C5E8A', glow: '#FF9E2C' },
    ocean_blue:       { paint: '#26598C', trim: '#1B3F66', cast: '#2F3640', galv: '#C4CFD9', rubber: '#20242A', wood: '#997045', crate: '#BD945C', drum: '#B84232', glow: '#00E5FF' },
    harbor_green:     { paint: '#2D6B4F', trim: '#1F4D38', cast: '#323941', galv: '#BFCAD4', rubber: '#22262C', wood: '#9C7246', crate: '#C49C66', drum: '#C98A2B', glow: '#3FB950' },
    industrial_ochre: { paint: '#C48426', trim: '#8F5E17', cast: '#343A42', galv: '#C6D0DA', rubber: '#22252A', wood: '#946B40', crate: '#B88F58', drum: '#385C7A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.maritime_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const lenZ = 6.06 * S;
  const widX = 2.44 * S;
  const hgtY = containerHeight * S;
  const halfL = lenZ * 0.5;
  const halfW = widX * 0.5;
  const castSize = 0.20 * S;
  const railH = 0.16 * S;
  const topRailH = 0.14 * S;
  const postW = 0.16 * S;
  const wallThick = 0.055 * S;
  const floorTopY = railH;
  const innerH = hgtY - railH - topRailH;
  const innerW = widX - postW * 2;
  const doorH = innerH - 0.02 * S;
  const doorLeafW = innerW * 0.5 - 0.012 * S;
  const doorThick = 0.065 * S;
  const doorHingeZ = halfL - 0.03 * S;
  const smooth = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, lenZ, widX, hgtY, halfL, halfW, castSize, railH, topRailH, postW,
    wallThick, floorTopY, innerH, innerW, doorH, doorLeafW, doorThick, doorHingeZ,
    hasCargoLoad
  });

  const matPaint = makeMat('mat_cont_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.54, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cont_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.18, weathering: 'subtle'
  });
  const matCast = makeMat('mat_cont_cast', 'metal_hardware', {
    color: pal.cast, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGalv = makeMat('mat_cont_galv', 'metal_hardware', {
    color: pal.galv, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cont_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFloor = makeMat('mat_cont_floor', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02
  });
  const matCrate = makeMat('mat_cont_crate', 'wood_natural', {
    color: pal.crate, roughness: 0.74, metalness: 0.02
  });
  const matDrum = makeMat('mat_cont_drum', 'primary_surface', {
    color: pal.drum, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.68
  });
  const matBeacon = makeMat('mat_cont_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.maritime_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cont_paint) matByName.mat_cont_paint.color.set(p.paint);
    if (matByName.mat_cont_trim) matByName.mat_cont_trim.color.set(p.trim);
    if (matByName.mat_cont_cast) matByName.mat_cont_cast.color.set(p.cast);
    if (matByName.mat_cont_galv) matByName.mat_cont_galv.color.set(p.galv);
    if (matByName.mat_cont_drum) matByName.mat_cont_drum.color.set(p.drum);
    if (matByName.mat_cont_beacon) {
      matByName.mat_cont_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_cont_beacon, gHex, 0.22);
      setNightEmissive(matByName.mat_cont_beacon, gHex, 1.55);
    }
  });

  // 1. Structural Base Frame, Plywood Floor Deck & Forklift Pockets
  const floorDeck = markNamedPart(makeMesh(
    'container_floor_deck',
    makeRoundedBox(L.widX - 0.14 * S, 0.055 * S, L.lenZ - 0.16 * S, 0.008 * S, 1, smooth),
    matFloor
  ));
  floorDeck.position.set(0, L.floorTopY - 0.028 * S, 0);
  floorDeck.userData.aoOccluder = false;
  animGroup.add(floorDeck);

  const sideRailBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.railH, L.lenZ - L.castSize * 1.8, 0.014 * S, 1, smooth));
  const sideRailTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.topRailH, L.lenZ - L.castSize * 1.8, 0.014 * S, 1, smooth));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.innerH + 0.02 * S, L.postW, 0.016 * S, 1, smooth));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bRail = markNamedPart(makeMesh(`container_bot_rail_${sideTag}`, sideRailBotGeo, matTrim));
    bRail.position.set(sx * (L.halfW - 0.07 * S), L.railH * 0.5, 0);
    animGroup.add(bRail);

    const tRail = markNamedPart(makeMesh(`container_top_rail_${sideTag}`, sideRailTopGeo, matTrim));
    tRail.position.set(sx * (L.halfW - 0.07 * S), L.hgtY - L.topRailH * 0.5, 0);
    animGroup.add(tRail);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const post = makeMesh(`container_post_${sideTag}_${endTag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.halfW - L.postW * 0.5), L.floorTopY + L.innerH * 0.5, sz * (L.halfL - L.postW * 0.5));
      animGroup.add(post);
    }
  }
  sideRailBotGeo.dispose();
  sideRailTopGeo.dispose();
  cornerPostGeo.dispose();

  // End Headers & Threshold Sills
  const endBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.widX - L.castSize * 1.8, L.railH, 0.14 * S, 0.012 * S, 1, smooth));
  const endTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.widX - L.castSize * 1.8, L.topRailH, 0.14 * S, 0.012 * S, 1, smooth));
  let frontHeaderMesh = null;
  for (const sz of [-1, 1]) {
    const endTag = sz > 0 ? 'f' : 'b';
    const eBot = makeMesh(`container_end_sill_${endTag}`, endBotGeo, matTrim);
    eBot.position.set(0, L.railH * 0.5, sz * (L.halfL - 0.07 * S));
    animGroup.add(eBot);

    const eTop = makeMesh(`container_end_header_${endTag}`, endTopGeo, matTrim);
    eTop.position.set(0, L.hgtY - L.topRailH * 0.5, sz * (L.halfL - 0.07 * S));
    animGroup.add(eTop);
    if (sz > 0) frontHeaderMesh = eTop;
  }
  endBotGeo.dispose();
  endTopGeo.dispose();

  // Underfloor Transverse Crossbeams & Forklift Pockets
  const crossBeamGeo = makeRoundedBox(L.widX - 0.28 * S, 0.08 * S, 0.09 * S, 0.008 * S, 1, smooth);
  for (let i = 0; i < 6; i++) {
    const cz = -L.halfL + 0.68 * S + i * ((L.lenZ - 1.36 * S) / 5);
    const beam = makeMesh(`container_under_beam_${i + 1}`, crossBeamGeo, matCast);
    beam.position.set(0, 0.055 * S, cz);
    animGroup.add(beam);
  }
  crossBeamGeo.dispose();

  const forkPocketGeo = makeRecessedPanel(0.05 * S, 0.11 * S, 0.34 * S, 0.018 * S, 0.036 * S, 0.006 * S, { upAxis: '+x' });
  const forkPocketGeoR = makeRecessedPanel(0.05 * S, 0.11 * S, 0.34 * S, 0.018 * S, 0.036 * S, 0.006 * S, { upAxis: '-x' });
  for (const fz of [-0.95 * S, 0.95 * S]) {
    const tagZ = fz > 0 ? 'f' : 'b';
    const fpL = makeMesh(`container_fork_pocket_l_${tagZ}`, forkPocketGeo, matCast);
    fpL.position.set(L.halfW - 0.018 * S, 0.072 * S, fz);
    animGroup.add(fpL);
    const fpR = makeMesh(`container_fork_pocket_r_${tagZ}`, forkPocketGeoR, matCast);
    fpR.position.set(-L.halfW + 0.018 * S, 0.072 * S, fz);
    animGroup.add(fpR);
  }
  forkPocketGeo.dispose();
  forkPocketGeoR.dispose();

  // 2. 8 ISO Corner Castings with Twist-Lock Recesses
  const castGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.castSize + 0.024 * S, L.castSize, L.castSize + 0.024 * S, 0.018 * S, 1, 2.8));
  const holeSlotGeo = makeRoundedBox(0.03 * S, 0.075 * S, 0.055 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`;
        const cy = sy > 0 ? L.hgtY - L.castSize * 0.5 + 0.006 * S : L.castSize * 0.5;
        const cx = sx * (L.halfW - L.castSize * 0.5 + 0.006 * S);
        const cz = sz * (L.halfL - L.castSize * 0.5 + 0.006 * S);
        const cast = makeMesh(`iso_corner_cast_${tag}`, castGeo, matCast);
        cast.position.set(cx, cy, cz);
        animGroup.add(cast);

        const slot = makeMesh(`iso_cast_slot_${tag}`, holeSlotGeo, matRubber, false);
        slot.position.set(sx * (L.halfW + 0.008 * S), cy, cz);
        animGroup.add(slot);
      }
    }
  }
  castGeo.dispose();
  holeSlotGeo.dispose();

  // 3. Hollow 3-Wall Steel Shell + Roof Panel + Corrugation Ribs
  const sideWallGeo = makeRoundedBox(L.wallThick, L.innerH + 0.02 * S, L.lenZ - L.postW * 1.9, 0.008 * S, 1, smooth);
  const sideWallL = markNamedPart(makeMesh('container_wall_l', sideWallGeo, matPaint));
  sideWallL.position.set(L.halfW - 0.068 * S, L.floorTopY + L.innerH * 0.5, 0);
  sideWallL.userData.aoOccluder = false;
  animGroup.add(sideWallL);

  const sideWallR = markNamedPart(makeMesh('container_wall_r', sideWallGeo, matPaint));
  sideWallR.position.set(-L.halfW + 0.068 * S, L.floorTopY + L.innerH * 0.5, 0);
  sideWallR.userData.aoOccluder = false;
  animGroup.add(sideWallR);
  sideWallGeo.dispose();

  const rearWallGeo = makeRoundedBox(L.widX - L.postW * 1.9, L.innerH + 0.02 * S, L.wallThick, 0.008 * S, 1, smooth);
  const rearWall = markNamedPart(makeMesh('container_wall_rear', rearWallGeo, matPaint));
  rearWall.position.set(0, L.floorTopY + L.innerH * 0.5, -L.halfL + 0.068 * S);
  rearWall.userData.aoOccluder = false;
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const roofSheet = markNamedPart(makeMesh(
    'container_roof_sheet',
    makeRoundedBox(L.widX - 0.16 * S, 0.055 * S, L.lenZ - 0.16 * S, 0.008 * S, 1, smooth),
    matPaint
  ));
  roofSheet.position.set(0, L.hgtY - 0.068 * S, 0);
  roofSheet.userData.aoOccluder = false;
  animGroup.add(roofSheet);

  // Side Wall Corrugation Ribs (12 per side)
  const sideRibCount = 12;
  const sideRibSpan = L.lenZ - 0.72 * S;
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.innerH - 0.04 * S, 0.17 * S, 0.012 * S, 1, 2.6));
  for (let i = 0; i < sideRibCount; i++) {
    const rz = -sideRibSpan * 0.5 + (i / (sideRibCount - 1)) * sideRibSpan;
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`container_side_rib_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sideRibGeo, matPaint);
      rib.position.set(sx * (L.halfW - 0.032 * S), L.floorTopY + L.innerH * 0.5, rz);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // Rear Wall Corrugation Ribs (6 vertical ribs for back_34 richness)
  const rearRibCount = 6;
  const rearRibSpan = L.widX - 0.62 * S;
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.innerH - 0.04 * S, 0.042 * S, 0.012 * S, 1, 2.6));
  for (let i = 0; i < rearRibCount; i++) {
    const rx = -rearRibSpan * 0.5 + (i / (rearRibCount - 1)) * rearRibSpan;
    const rRib = makeMesh(`container_rear_rib_${i + 1}`, rearRibGeo, matPaint);
    rRib.position.set(rx, L.floorTopY + L.innerH * 0.5, -L.halfL + 0.032 * S);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  // Roof Corrugation Ribs (10 transverse ribs for top_down richness)
  const roofRibCount = 10;
  const roofRibSpan = L.lenZ - 0.84 * S;
  const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.widX - 0.34 * S, 0.038 * S, 0.22 * S, 0.010 * S, 1, 2.6));
  for (let i = 0; i < roofRibCount; i++) {
    const rz = -roofRibSpan * 0.5 + (i / (roofRibCount - 1)) * roofRibSpan;
    const tRib = makeMesh(`container_roof_rib_${i + 1}`, roofRibGeo, matPaint);
    tRib.position.set(0, L.hgtY - 0.034 * S, rz);
    animGroup.add(tRib);
  }
  roofRibGeo.dispose();

  // Side Ventilation Louver Boxes
  const ventGeo = makeRecessedPanel(0.036 * S, 0.20 * S, 0.14 * S, 0.022 * S, 0.020 * S, 0.005 * S, { upAxis: '+x' });
  const ventGeoR = makeRecessedPanel(0.036 * S, 0.20 * S, 0.14 * S, 0.022 * S, 0.020 * S, 0.005 * S, { upAxis: '-x' });
  for (const vz of [-1.65 * S, 1.65 * S]) {
    const vTag = vz > 0 ? 'f' : 'b';
    const vL = makeMesh(`container_vent_l_${vTag}`, ventGeo, matCast);
    vL.position.set(L.halfW - 0.012 * S, L.hgtY - 0.34 * S, vz);
    animGroup.add(vL);
    const vR = makeMesh(`container_vent_r_${vTag}`, ventGeoR, matCast);
    vR.position.set(-L.halfW + 0.012 * S, L.hgtY - 0.34 * S, vz);
    animGroup.add(vR);
  }
  ventGeo.dispose();
  ventGeoR.dispose();

  // Raised Side Stencil Plates & Crisp 512px Branding / ISO ID Decals
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.62 * S, 2.10 * S, 0.006 * S, 1, 2.6));
  const sidePlateL = markNamedPart(makeMesh('container_stencil_plate_l', plateGeo, matPaint));
  sidePlateL.position.set(L.halfW - 0.006 * S, L.floorTopY + L.innerH * 0.60, 0.35 * S);
  animGroup.add(sidePlateL);

  const sidePlateR = markNamedPart(makeMesh('container_stencil_plate_r', plateGeo, matPaint));
  sidePlateR.position.set(-L.halfW + 0.006 * S, L.floorTopY + L.innerH * 0.60, -0.35 * S);
  animGroup.add(sidePlateR);
  plateGeo.dispose();

  const matSideDecal = makeCanvasDecal('mat_cont_side_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2F5F8';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY CARGO', 32, h * 0.36, w - 64);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillStyle = '#FFE082';
    ctx2d.fillText('OP3D 204819 [4]  22G1', 32, h * 0.74, w - 64);
  }, { width: 512, height: 160, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('container_side_decal_l', sidePlateL, matSideDecal, [1.96 * S, 0.54 * S], {
    face: '+x', surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('container_side_decal_r', sidePlateR, matSideDecal, [1.96 * S, 0.54 * S], {
    face: '-x', surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Asymmetric Right-Side Customs Manifest Tube & Hazmat Placard Frame
  const manifestTube = markNamedPart(makeMesh(
    'container_manifest_box',
    bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.30 * S, 0.22 * S, 0.008 * S, 1, 2.6)),
    matCast
  ));
  manifestTube.position.set(-L.halfW + 0.008 * S, L.floorTopY + 0.58 * S, 2.15 * S);
  animGroup.add(manifestTube);

  const hazmatFrame = makeMesh(
    'container_hazmat_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.28 * S, 0.28 * S, 0.006 * S, 1, 2.6)),
    matGalv
  );
  hazmatFrame.position.set(-L.halfW + 0.002 * S, L.floorTopY + 1.02 * S, 2.15 * S);
  hazmatFrame.rotation.x = Math.PI * 0.25;
  animGroup.add(hazmatFrame);

  // Front Header Hazard Chevron Decal
  const matHeaderHazard = makeCanvasDecal('mat_cont_header_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B422';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(w * 0.26, 8, w * 0.48, h - 16);
    ctx2d.fillStyle = '#FFE066';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('20FT ISO CARGO', w * 0.5, h * 0.5, w * 0.44);
  }, { width: 512, height: 64, roughness: 0.46, metalness: 0.08 });

  if (frontHeaderMesh) {
    mountSurfaceDecal('container_front_hazard_strip', frontHeaderMesh, matHeaderHazard, [L.innerW * 0.92, L.topRailH * 0.72], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
  }

  // 4. Articulated Double Cargo Doors (door_l_pivot & door_r_pivot, Zeroed Rest Pose)
  const rBar = 0.017 * S;
  const barGeo = new THREE.CylinderGeometry(rBar, rBar, L.doorH - 0.14 * S, 8);
  const camGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.085 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const doorRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW - 0.22 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.6));

  const matDoorSpecs = makeCanvasDecal('mat_cont_door_specs', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(20, 24, 30, 0.85)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('OP3D 204819 [4]', 20, 22, w - 40);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#FFE082';
    ctx2d.fillText('MAX GROSS 30,480 KG', 20, 68, w - 40);
    ctx2d.fillText('TARE       2,250 KG', 20, 98, w - 40);
    ctx2d.fillText('PAYLOAD   28,230 KG', 20, 128, w - 40);
    ctx2d.fillText('CU. CAP.   33.2 CUM', 20, 158, w - 40);
  }, { width: 256, height: 200, roughness: 0.44, metalness: 0.06 });

  const buildDoorLeaf = (side) => {
    const isLeft = side === 'l';
    const sgn = isLeft ? 1 : -1;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const pivotX = sgn * (L.innerW * 0.5);
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, L.floorTopY, L.doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: isLeft ? [0, 135] : [-135, 0] },
      defaultOpenRatio: openAmount
    }));

    const openAngle = isLeft ? openAmount * 2.15 : -openAmount * 2.15;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openAngle, 0] });

    const leafCenterX = -sgn * (L.doorLeafW * 0.5 + 0.006 * S);
    const leafCenterY = L.doorH * 0.5 + 0.01 * S;

    const panel = markNamedPart(makeMesh(
      `container_door_panel_${side}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorH, L.doorThick, 0.012 * S, 1, smooth)),
      matPaint
    ));
    panel.position.set(leafCenterX, leafCenterY, 0);
    doorOffset.add(panel);

    const gasket = makeMesh(
      `container_door_gasket_${side}`,
      makeRoundedBox(L.doorLeafW + 0.016 * S, L.doorH + 0.016 * S, L.doorThick * 0.45, 0.006 * S, 1, 2.4),
      matRubber
    );
    gasket.position.set(leafCenterX, leafCenterY, -L.doorThick * 0.34);
    doorOffset.add(gasket);

    // 4 Horizontal Door Stiffener Ribs
    for (let r = 0; r < 4; r++) {
      const ry = 0.34 * S + r * ((L.doorH - 0.68 * S) / 3);
      const dRib = makeMesh(`container_door_rib_${side}_${r + 1}`, doorRibGeo, matPaint);
      dRib.position.set(leafCenterX, ry, L.doorThick * 0.48);
      doorOffset.add(dRib);
    }

    // 3 Forged Hinge Knuckles along the hinge edge
    for (const [hi, hyFrac] of [[1, 0.14], [2, 0.50], [3, 0.86]]) {
      const hMesh = makeMesh(`container_door_hinge_${side}_${hi}`, hingeGeo, matCast);
      hMesh.position.set(-sgn * 0.032 * S, L.doorH * hyFrac, L.doorThick * 0.45);
      doorOffset.add(hMesh);
    }

    // Twin Vertical Galvanized Locking Bars + Cam Keepers + Handles
    for (const [bi, xFrac] of [[1, 0.28], [2, 0.72]]) {
      const bx = -sgn * (L.doorLeafW * xFrac);
      const bar = makeMesh(`container_lock_bar_${side}_${bi}`, barGeo, matGalv);
      bar.position.set(bx, leafCenterY, L.doorThick * 0.78);
      doorOffset.add(bar);

      const camTop = makeMesh(`container_lock_cam_top_${side}_${bi}`, camGeo, matCast);
      camTop.position.set(bx, L.doorH - 0.06 * S, L.doorThick * 0.76);
      doorOffset.add(camTop);

      const camBot = makeMesh(`container_lock_cam_bot_${side}_${bi}`, camGeo, matCast);
      camBot.position.set(bx, 0.08 * S, L.doorThick * 0.76);
      doorOffset.add(camBot);

      const handle = makeMesh(`container_lock_handle_${side}_${bi}`, handleGeo, matGalv);
      handle.position.set(bx - sgn * 0.09 * S, 1.05 * S, L.doorThick * 0.96);
      doorOffset.add(handle);
    }

    if (!isLeft) {
      mountSurfaceDecal('container_door_spec_decal', panel, matDoorSpecs, [0.46 * S, 0.36 * S], {
        face: '+z', offsetUV: [0, 0.42 * S], surfaceOffset: 0.022 * S, parent: doorOffset
      });
    }
  };

  buildDoorLeaf('l');
  buildDoorLeaf('r');
  barGeo.dispose();
  camGeo.dispose();
  hingeGeo.dispose();
  handleGeo.dispose();
  doorRibGeo.dispose();

  // 5. Interior Ceiling LED Light Bar (Always present, lights interior cleanly in nightMode)
  const lightHousing = markNamedPart(makeMesh(
    'container_interior_light_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.06 * S, 1.85 * S, 0.010 * S, 1, 2.5)),
    matCast
  ));
  lightHousing.position.set(0, L.hgtY - L.topRailH - 0.01 * S, 0.55 * S);
  animGroup.add(lightHousing);

  const lightLens = makeMesh(
    'container_interior_light_lens',
    makeRoundedBox(0.18 * S, 0.032 * S, 1.72 * S, 0.008 * S, 1, 2.4),
    matBeacon,
    false
  );
  lightLens.position.set(0, L.hgtY - L.topRailH - 0.036 * S, 0.55 * S);
  animGroup.add(lightLens);

  // 6. Optional Cargo Load & Asymmetric Roof Telemetry Beacon Pod (Structure Knob)
  if (L.hasCargoLoad) {
    // Roof Asymmetric GPS/Telemetry Solar Beacon Pod (front-left roof corner)
    const podBase = markNamedPart(makeMesh(
      'container_telemetry_pod',
      bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.62 * S, 0.018 * S, 1, 2.6)),
      matCast
    ));
    podBase.position.set(L.halfW - 0.48 * S, L.hgtY + 0.045 * S, L.halfL - 0.72 * S);
    animGroup.add(podBase);

    const podBeacon = makeMesh(
      'container_telemetry_led',
      new THREE.SphereGeometry(0.055 * S, 10, 8),
      matBeacon,
      false
    );
    podBeacon.position.set(L.halfW - 0.48 * S, L.hgtY + 0.135 * S, L.halfL - 0.55 * S);
    animGroup.add(podBeacon);

    // Interior Cargo: 2 Seated Timber Euro Pallets + Crates + Industrial Steel Drums
    const palletGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.14 * S, 1.02 * S, 0.010 * S, 1, 2.6));
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.76 * S, 0.88 * S, 0.014 * S, 1, 2.6));
    const strapGeo = makeRoundedBox(0.99 * S, 0.79 * S, 0.045 * S, 0.005 * S, 1, 2.4);

    for (const [pi, px, pz] of [[1, -0.34 * S, 1.15 * S], [2, 0.30 * S, -0.85 * S]]) {
      const pallet = markNamedPart(makeMesh(`cargo_pallet_${pi}`, palletGeo, matFloor));
      pallet.position.set(px, L.floorTopY + 0.066 * S, pz);
      animGroup.add(pallet);

      const crate = markNamedPart(makeMesh(`cargo_crate_${pi}`, crateGeo, matCrate));
      crate.position.set(px, L.floorTopY + 0.132 * S + 0.38 * S, pz);
      animGroup.add(crate);

      const strap = makeMesh(`cargo_crate_strap_${pi}`, strapGeo, matCast);
      strap.position.set(px, L.floorTopY + 0.132 * S + 0.38 * S, pz);
      animGroup.add(strap);
    }
    palletGeo.dispose();
    crateGeo.dispose();
    strapGeo.dispose();

    // Two Ribbed Steel Cargo Drums seated beside the forward pallet (strict sum-of-radii spacing)
    const rDrum = 0.28 * S;
    const drumH = 0.88 * S;
    const drumGeo = makeLatheProfile([
      [0, 0], [rDrum, 0], [rDrum, drumH * 0.28], [rDrum * 1.05, drumH * 0.32], [rDrum, drumH * 0.36],
      [rDrum, drumH * 0.64], [rDrum * 1.05, drumH * 0.68], [rDrum, drumH * 0.72],
      [rDrum, drumH], [0, drumH]
    ], 16, null, 45);
    for (const [di, dx, dz] of [[1, 0.62 * S, 1.48 * S], [2, 0.62 * S, 0.84 * S]]) {
      const drum = markNamedPart(makeMesh(`cargo_drum_${di}`, drumGeo, matDrum));
      drum.position.set(dx, L.floorTopY - 0.004 * S, dz);
      animGroup.add(drum);
    }
    drumGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Box Collider
  addSocket('interior_socket', animGroup, [0, L.floorTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.floorTopY, 1.45 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.floorTopY, -1.45 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hgtY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_container_body',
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