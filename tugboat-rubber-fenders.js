// Asset: tugboat_rubber_fenders | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty marine tugboat cylindrical rubber fender assembly on steel backing bulkhead with chains, shackles, optional D-wing bumpers & harbor beacon.
// Archetype: interactive_prop | Rig: static_diorama | Align: bottom-only

export const meta = {
  id: 'tugboat_rubber_fenders',
  name: 'Tugboat Rubber Fenders',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'impact_bumper', 'maritime_fixture', 'customizable_colorway'],
  sceneTags: ['tugboat', 'fender', 'rubber', 'harbor', 'dock', 'maritime', 'port', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of steel header beam for mounting harbor lights, ropes, or small dock props',
    front_entry: 'Front center of rubber impact face for contact VFX or dockside alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_industrial',
      options: ['harbor_industrial', 'maritime_safety', 'weathered_port']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fenderLength: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.10,
      step: 0.05
    },
    fenderRows: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSideBumpers: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Tug Fender Rig',
      values: { colorway: 'harbor_industrial', accentColor: '', fenderLength: 1.55, fenderRows: 2, hasSideBumpers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Compact Fender',
      values: { colorway: 'weathered_port', accentColor: '', fenderLength: 1.15, fenderRows: 1, hasSideBumpers: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Triple Heavy Barge Bumper',
      values: { colorway: 'maritime_safety', accentColor: '', fenderLength: 2.10, fenderRows: 3, hasSideBumpers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pier Beacon Fender',
      values: { colorway: 'maritime_safety', accentColor: '#00E5FF', fenderLength: 1.60, fenderRows: 2, hasSideBumpers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-End Cylinder Rig',
      values: { colorway: 'weathered_port', accentColor: '#FF9E2C', fenderLength: 1.90, fenderRows: 1, hasSideBumpers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cast_iron_mooring_bollard',
    'coiled_harbor_hawser_rope',
    'wooden_pier_piling_cluster',
    'maritime_lifebuoy_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_industrial', 'maritime_safety', 'weathered_port'], 'harbor_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fenderLength = clamp(options.fenderLength, 1.15, 2.10, 1.55);
  const fenderRows = clampInt(options.fenderRows, 1, 3, 2);
  const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, fenderLength, fenderRows, hasSideBumpers, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway,
    roleHint: 'industrial_heavy_hazard'
  });

  const PALETTES = {
    harbor_industrial: { rubber: '#2C3038', rib: '#1F2329', steel: '#B83B3B', metal: '#8E99A8', iron: '#38404A', hazard: '#F2A922', beacon: '#FF9E2C' },
    maritime_safety:   { rubber: '#313640', rib: '#22262E', steel: '#E0A324', metal: '#B4C0CC', iron: '#353C45', hazard: '#E8533F', beacon: '#00E5FF' },
    weathered_port:    { rubber: '#3C3F46', rib: '#2A2D33', steel: '#2F5C7A', metal: '#C6994B', iron: '#443B34', hazard: '#E29E38', beacon: '#FFB03B' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_industrial;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const spanW = fenderLength * S;
  const skidH = 0.068 * S;
  const skidW = 0.125 * S;
  const baseD = 0.58 * S;
  const deckH = 0.072 * S;
  const deckD = 0.42 * S;
  const backD = 0.13 * S;
  const backZ = -0.14 * S;
  const backFrontZ = backZ + backD * 0.5;
  const rFender = 0.155 * S;
  const rBore = 0.044 * S;
  const rShackle = 0.036 * S;
  const rChain = 0.013 * S;
  const rBolt = 0.014 * S;
  const rBeacon = 0.052 * S;
  const rowPitch = rFender * 2.12;
  const firstRowY = skidH + deckH + rFender + 0.025 * S;
  const topRowY = firstRowY + (fenderRows - 1) * rowPitch;
  const headerH = 0.145 * S;
  const frameBotY = skidH + deckH - 0.014 * S;
  const frameH = (topRowY + rFender + 0.045 * S) - frameBotY;
  const frameTopY = frameBotY + frameH;
  const headerY = frameTopY + headerH * 0.5 - 0.008 * S;
  const topCapY = frameTopY + headerH - 0.004 * S;
  const cylLen = spanW - (hasSideBumpers ? 0.34 * S : 0.14 * S);
  const fenderZ = backFrontZ + rFender - 0.014 * S;
  const sideWingX = spanW * 0.5 - 0.072 * S;
  const wingW = 0.115 * S;
  const wingD = 0.135 * S;

  const L = strictLayout({
    S, spanW, skidH, skidW, baseD, deckH, deckD, backD, backZ, backFrontZ,
    rFender, rBore, rShackle, rChain, rBolt, rBeacon,
    rowPitch, firstRowY, topRowY, headerH, frameBotY, frameH, frameTopY,
    headerY, topCapY, cylLen, fenderZ, sideWingX, wingW, wingD
  });

  const matRubber = makeMat('mat_fender_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.80, metalness: 0.03,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matRubberRib = makeMat('mat_fender_rubber_rib', 'secondary_trim', {
    color: pal.rib, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_hull_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.64,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matGalv = makeMat('mat_galvanized_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHazard = makeMat('mat_hazard_trim', 'secondary_trim', {
    color: pal.hazard, roughness: 0.46, metalness: 0.12
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D6F2FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.15, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_industrial;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_fender_rubber) matByName.mat_fender_rubber.color.set(p.rubber);
    if (matByName.mat_fender_rubber_rib) matByName.mat_fender_rubber_rib.color.set(p.rib);
    if (matByName.mat_hull_steel) matByName.mat_hull_steel.color.set(p.steel);
    if (matByName.mat_galvanized_steel) matByName.mat_galvanized_steel.color.set(p.metal);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.hazard);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  const radSeg = lodSeg(18, 12);
  const hwSeg = lodSeg(10, 6);

  // 1. Base Steel Skids, Deck Sill & Bracing Gussets
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.baseD, 0.014 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron));
    skid.position.set(sx * (L.spanW * 0.36), L.skidH * 0.5, 0.02 * S);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.04 * S, L.deckH, L.deckD, 0.016 * S, 2, 2.5));
  const deckMesh = markNamedPart(makeMesh('base_deck_sill', deckGeo, matSteel));
  deckMesh.position.set(0, L.skidH + L.deckH * 0.5 - 0.012 * S, -0.02 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const gussetPts = [
    [-0.18 * S, 0],
    [0.14 * S, 0],
    [0.14 * S, 0.04 * S],
    [-0.04 * S, 0.24 * S],
    [-0.18 * S, 0.24 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const gFront = makeMesh(`gusset_front_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matIron);
    gFront.position.set(sx * (L.spanW * 0.36), L.skidH + L.deckH - 0.02 * S, L.backFrontZ + 0.06 * S);
    animGroup.add(gFront);

    const gRear = makeMesh(`gusset_rear_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matIron);
    gRear.rotation.y = Math.PI;
    gRear.position.set(sx * (L.spanW * 0.36), L.skidH + L.deckH - 0.02 * S, L.backZ - L.backD * 0.5 - 0.04 * S);
    animGroup.add(gRear);
  }
  gussetGeo.dispose();

  // 2. Vertical Steel Backing Bulkhead + Rear Structural Ribs
  const bulkheadGeo = makeRecessedPanel(L.spanW, L.frameH, L.backD, 0.062 * S, 0.038 * S, 0.014 * S, { upAxis: '+z' });
  const bulkheadMesh = markNamedPart(makeMesh('steel_bulkhead_frame', bulkheadGeo, matSteel));
  bulkheadMesh.position.set(0, L.frameBotY + L.frameH * 0.5, L.backZ);
  animGroup.add(bulkheadMesh);
  bulkheadGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.frameH * 0.94, 0.072 * S, 0.010 * S, 1, 2.6));
  for (const [ri, rx] of [-L.spanW * 0.36, 0, L.spanW * 0.36].entries()) {
    const rib = makeMesh(`rear_vertical_rib_${ri + 1}`, rearRibGeo, matIron);
    rib.position.set(rx, L.frameBotY + L.frameH * 0.5, L.backZ - L.backD * 0.5 - 0.022 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const rearBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW * 0.92, 0.064 * S, 0.048 * S, 0.010 * S, 1, 2.6));
  const rearBeam = markNamedPart(makeMesh('rear_cross_beam', rearBeamGeo, matGalv));
  rearBeam.position.set(0, L.frameBotY + L.frameH * 0.52, L.backZ - L.backD * 0.5 - 0.018 * S);
  animGroup.add(rearBeam);
  rearBeamGeo.dispose();

  // 3. Top Header Beam, Cap Rail, Pad-Eyes & Asymmetric Marine Beacon
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.024 * S, L.headerH, L.backD + 0.036 * S, 0.016 * S, 2, 2.5));
  const headerMesh = markNamedPart(makeMesh('top_header_beam', headerGeo, matSteel));
  headerMesh.position.set(0, L.headerY, L.backZ + 0.012 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.056 * S, 0.032 * S, L.backD + 0.064 * S, 0.010 * S, 1, 2.6));
  const topCapMesh = makeMesh('top_cap_rail', topCapGeo, matIron);
  topCapMesh.position.set(0, L.topCapY + 0.014 * S, L.backZ + 0.012 * S);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  const padEyeGeo = new THREE.TorusGeometry(0.042 * S, 0.013 * S, hwSeg, 14);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`top_lifting_eye_${sx > 0 ? 'l' : 'r'}`, padEyeGeo, matGalv);
    eye.position.set(sx * (L.spanW * 0.34), L.topCapY + 0.052 * S, L.backZ + 0.012 * S);
    animGroup.add(eye);
  }
  padEyeGeo.dispose();

  // Asymmetric Marine Harbor Beacon on upper-right stanchion
  const beaconX = L.spanW * 0.43;
  const beaconBaseY = L.topCapY + 0.028 * S;
  const beaconZ = L.backZ + 0.018 * S;
  const beaconPedGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, 0.028 * S], [0.052 * S, 0.042 * S], [0, 0.042 * S]
  ], radSeg);
  const beaconPed = markNamedPart(makeMesh('beacon_pedestal', beaconPedGeo, matIron));
  beaconPed.position.set(beaconX, beaconBaseY, beaconZ);
  animGroup.add(beaconPed);
  beaconPedGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.62, 0], [L.rBeacon * 0.62, 0.065 * S], [L.rBeacon * 0.42, 0.088 * S], [0, 0.095 * S]
  ], radSeg);
  const beaconCore = markNamedPart(makeMesh('beacon_emitter_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(beaconX, beaconBaseY + 0.036 * S, beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.078 * S], [L.rBeacon * 0.72, 0.115 * S], [0, 0.125 * S]
  ], radSeg);
  const beaconGlass = makeMesh('beacon_glass_dome', beaconGlassGeo, matGlass, false);
  beaconGlass.position.set(beaconX, beaconBaseY + 0.034 * S, beaconZ);
  animGroup.add(beaconGlass);
  beaconGlassGeo.dispose();

  const cageRingGeo = new THREE.TorusGeometry(L.rBeacon + 0.012 * S, 0.007 * S, 6, 14);
  const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matGalv);
  cageRing.rotation.x = Math.PI * 0.5;
  cageRing.position.set(beaconX, beaconBaseY + 0.128 * S, beaconZ);
  animGroup.add(cageRing);
  cageRingGeo.dispose();

  for (let ci = 0; ci < 4; ci++) {
    const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
    const cx = beaconX + Math.cos(ang) * (L.rBeacon + 0.012 * S);
    const cz = beaconZ + Math.sin(ang) * (L.rBeacon + 0.012 * S);
    makeStrutBetween(
      `beacon_cage_strut_${ci + 1}`,
      [cx, beaconBaseY + 0.025 * S, cz],
      [cx, beaconBaseY + 0.128 * S, cz],
      0.0065 * S,
      matGalv,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Front Header Stencil Decal
  const matStencil = makeCanvasDecal('mat_fender_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2A922';
    const stripeW = 28;
    for (let sx = -h; sx < 105; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + stripeW, h);
      ctx2d.lineTo(sx + stripeW + h * 0.6, 0);
      ctx2d.lineTo(sx + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    for (let sx = w - 110; sx < w + h; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + stripeW, h);
      ctx2d.lineTo(sx + stripeW + h * 0.6, 0);
      ctx2d.lineTo(sx + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D6DCE3';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TUG FENDER // 80T', w * 0.5, h * 0.52, w - 230);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('header_hazard_stencil', headerMesh, matStencil, [Math.min(L.spanW * 0.62, 0.92 * S), L.headerH * 0.72], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Primary Hero Mass: Sculpted Cylindrical Rubber Fender Rollers (1..3 Rows)
  const halfCyl = L.cylLen * 0.5;
  const fenderProfile = [
    [0, -halfCyl],
    [L.rBore * 1.15, -halfCyl],
    [L.rFender * 0.86, -halfCyl],
    [L.rFender, -halfCyl + 0.032 * S],
    [L.rFender, -halfCyl * 0.54],
    [L.rFender * 0.91, -halfCyl * 0.50],
    [L.rFender, -halfCyl * 0.46],
    [L.rFender, -halfCyl * 0.04],
    [L.rFender * 0.91, 0],
    [L.rFender, halfCyl * 0.04],
    [L.rFender, halfCyl * 0.46],
    [L.rFender * 0.91, halfCyl * 0.50],
    [L.rFender, halfCyl * 0.54],
    [L.rFender, halfCyl - 0.032 * S],
    [L.rFender * 0.86, halfCyl],
    [L.rBore * 1.15, halfCyl],
    [0, halfCyl]
  ];
  const fenderGeo = makeLatheProfile(fenderProfile, radSeg);

  const ribRingGeo = new THREE.TorusGeometry(L.rFender * 0.985, 0.018 * S, hwSeg, radSeg);
  const axleGeo = makeLatheProfile([
    [0, -halfCyl - 0.055 * S],
    [L.rBore, -halfCyl - 0.055 * S],
    [L.rBore, halfCyl + 0.055 * S],
    [0, halfCyl + 0.055 * S]
  ], hwSeg);
  const washerGeo = makeLatheProfile([
    [0, 0], [L.rBore * 1.65, 0], [L.rBore * 1.65, 0.018 * S], [L.rBore * 1.15, 0.032 * S], [0, 0.032 * S]
  ], hwSeg);
  const shackleGeo = new THREE.TorusGeometry(L.rShackle, 0.011 * S, hwSeg, 12);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.074 * S, 0.010 * S, 1, 2.5));

  for (let row = 0; row < fenderRows; row++) {
    const ry = L.firstRowY + row * L.rowPitch;
    const cylMesh = markNamedPart(makeMesh(`rubber_fender_row_${row + 1}`, fenderGeo, matRubber));
    cylMesh.rotation.z = -Math.PI * 0.5;
    cylMesh.position.set(0, ry, L.fenderZ);
    animGroup.add(cylMesh);

    for (const [bi, bx] of [-halfCyl * 0.72, 0, halfCyl * 0.72].entries()) {
      const band = makeMesh(`fender_rib_r${row + 1}_${bi + 1}`, ribRingGeo, matRubberRib);
      band.rotation.y = Math.PI * 0.5;
      band.position.set(bx, ry, L.fenderZ);
      animGroup.add(band);
    }

    const axle = makeMesh(`fender_axle_r${row + 1}`, axleGeo, matGalv);
    axle.rotation.z = -Math.PI * 0.5;
    axle.position.set(0, ry, L.fenderZ);
    animGroup.add(axle);

    for (const sx of [-1, 1]) {
      const endX = sx * (halfCyl + 0.012 * S);
      const washer = makeMesh(`fender_washer_r${row + 1}_${sx > 0 ? 'l' : 'r'}`, washerGeo, matIron);
      washer.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      washer.position.set(endX, ry, L.fenderZ);
      animGroup.add(washer);

      const shackleX = sx * (halfCyl + 0.044 * S);
      const shackle = makeMesh(`fender_shackle_r${row + 1}_${sx > 0 ? 'l' : 'r'}`, shackleGeo, matGalv);
      shackle.rotation.y = Math.PI * 0.5;
      shackle.position.set(shackleX, ry, L.fenderZ);
      animGroup.add(shackle);

      const anchorX = sx * Math.min(halfCyl + 0.048 * S, L.spanW * 0.44);
      const anchorY = ry + 0.045 * S;
      const anchorZ = L.backFrontZ + 0.016 * S;
      const brk = makeMesh(`chain_anchor_r${row + 1}_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
      brk.position.set(anchorX, anchorY, anchorZ);
      animGroup.add(brk);

      makeStrutBetween(
        `tension_chain_r${row + 1}_${sx > 0 ? 'l' : 'r'}`,
        [shackleX, ry, L.fenderZ - 0.015 * S],
        [anchorX, anchorY, anchorZ + 0.012 * S],
        L.rChain,
        matGalv,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  fenderGeo.dispose(); ribRingGeo.dispose(); axleGeo.dispose();
  washerGeo.dispose(); shackleGeo.dispose(); bracketGeo.dispose();

  // Upper suspension chains from top row to header beam
  for (const sx of [-1, 1]) {
    const chainX = sx * (halfCyl * 0.62);
    makeStrutBetween(
      `top_hang_chain_${sx > 0 ? 'l' : 'r'}`,
      [chainX, L.topRowY + L.rFender * 0.72, L.fenderZ - 0.03 * S],
      [chainX, L.headerY - L.headerH * 0.35, L.backFrontZ + 0.02 * S],
      L.rChain * 1.05,
      matGalv,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 5. Optional Flanking Vertical D-Section Wing Bumpers (Structure Knob)
  if (hasSideBumpers) {
    const wingH = L.frameH * 0.88;
    const wingPts = [
      [-L.wingW * 0.5, 0],
      [L.wingW * 0.5, 0],
      [L.wingW * 0.48, L.wingD * 0.62],
      [L.wingW * 0.24, L.wingD],
      [-L.wingW * 0.24, L.wingD],
      [-L.wingW * 0.48, L.wingD * 0.62]
    ];
    const wingGeo = makeBeveledExtrude(wingPts, wingH, 0.014 * S, {
      axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
    });
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW + 0.024 * S, 0.044 * S, L.wingD + 0.022 * S, 0.008 * S, 1, 2.5));
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

    for (const sx of [-1, 1]) {
      const wing = markNamedPart(makeMesh(`side_wing_bumper_${sx > 0 ? 'l' : 'r'}`, wingGeo, matRubber));
      wing.position.set(sx * L.sideWingX, L.frameBotY + L.frameH * 0.5, L.backFrontZ - 0.006 * S);
      animGroup.add(wing);

      for (const [si, yFrac] of [0.22, 0.78].entries()) {
        const sy = L.frameBotY + L.frameH * yFrac;
        const strap = makeMesh(`wing_strap_${sx > 0 ? 'l' : 'r'}_${si + 1}`, strapGeo, matHazard);
        strap.position.set(sx * L.sideWingX, sy, L.backFrontZ + L.wingD * 0.5 - 0.006 * S);
        animGroup.add(strap);

        const bolt = makeMesh(`wing_bolt_${sx > 0 ? 'l' : 'r'}_${si + 1}`, boltGeo, matGalv);
        bolt.position.set(sx * L.sideWingX, sy, L.backFrontZ + L.wingD + 0.010 * S);
        animGroup.add(bolt);
      }
    }
    wingGeo.dispose(); strapGeo.dispose(); boltGeo.dispose();
  }

  // 6. Tertiary Rivets on Front Deck Sill & Rear Cross Beam
  const rivetGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  for (const [ri, rx] of [-L.spanW * 0.42, -L.spanW * 0.14, L.spanW * 0.14, L.spanW * 0.42].entries()) {
    const fRivet = makeMesh(`deck_rivet_f_${ri + 1}`, rivetGeo, matGalv);
    fRivet.position.set(rx, L.skidH + L.deckH * 0.5 - 0.012 * S, L.deckD * 0.5 - 0.015 * S);
    animGroup.add(fRivet);

    const rRivet = makeMesh(`rear_beam_rivet_${ri + 1}`, rivetGeo, matIron);
    rRivet.position.set(rx, L.frameBotY + L.frameH * 0.52, L.backZ - L.backD * 0.5 - 0.044 * S);
    animGroup.add(rRivet);
  }
  rivetGeo.dispose();

  // 7. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topCapY + 0.032 * S, L.backZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.firstRowY, L.fenderZ + L.rFender], [0, 0, 0], {
    accepts: ['vfx_impact', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_tugboat_fenders',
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