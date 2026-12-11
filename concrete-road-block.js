// Asset: concrete_road_block | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Precast concrete Jersey barrier with steel interlock couplers, hazard chevron signage, and optional barricade rail & solar strobe beacon.
export const meta = {
  id: 'concrete_road_block',
  name: 'Concrete Road Block',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_barrier', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['roadblock', 'concrete', 'barrier', 'jersey_barrier', 'construction', 'urban', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left interlock coupler end (+X) for chaining adjacent road blocks',
    snap_right: 'Right interlock receiver end (-X) for chaining adjacent road blocks',
    top_stack: 'Top center deck for mounting traffic cones, warning lamps, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_yellow',
      options: ['highway_yellow', 'construction_orange', 'tactical_gray']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockLength: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.4,
      max: 2.8,
      step: 0.2
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBarricadeRail: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Highway Jersey Barrier',
      values: { colorway: 'highway_yellow', accentColor: '', blockLength: 2.0, hasWarningBeacon: true, hasBarricadeRail: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Concrete Block',
      values: { colorway: 'tactical_gray', accentColor: '', blockLength: 1.4, hasWarningBeacon: false, hasBarricadeRail: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Construction Barricade',
      values: { colorway: 'construction_orange', accentColor: '', blockLength: 2.8, hasWarningBeacon: true, hasBarricadeRail: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Roadwork Strobe Block',
      values: { colorway: 'construction_orange', accentColor: '#FF9E2C', blockLength: 2.2, hasWarningBeacon: true, hasBarricadeRail: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tactical Checkpoint Barrier',
      values: { colorway: 'tactical_gray', accentColor: '#00E5FF', blockLength: 2.4, hasWarningBeacon: true, hasBarricadeRail: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'steel_road_barricade',
    'portable_work_floodlight',
    'construction_hazard_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeRecessedPanel, makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_yellow', 'construction_orange', 'tactical_gray'], 'highway_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockLength = clamp(options.blockLength, 1.4, 2.8, 2.0);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const hasBarricadeRail = options.hasBarricadeRail !== undefined ? Boolean(options.hasBarricadeRail) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockLength, hasWarningBeacon, hasBarricadeRail, nightMode, scale: scaleVal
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
    highway_yellow:      { concrete: '#969BA2', paint: '#E8B923', stripeBg: '#23272E', iron: '#3A414A', steel: '#9CA6B2', rubber: '#2B3038', glow: '#FF9E2C', lens: '#FFB74D' },
    construction_orange: { concrete: '#A3A7AE', paint: '#E66A24', stripeBg: '#F4F6F8', iron: '#3E454E', steel: '#ABB5C0', rubber: '#2E333B', glow: '#FF6D00', lens: '#FF8A50' },
    tactical_gray:       { concrete: '#727882', paint: '#5C695A', stripeBg: '#242930', iron: '#2C313A', steel: '#848E9B', rubber: '#23272E', glow: '#00E5FF', lens: '#66EFFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padH = 0.028 * S;
  const blockLen = blockLength * S;
  const blockH = 0.86 * S;
  const halfBaseD = 0.31 * S;
  const midD = 0.19 * S;
  const topHalfD = 0.115 * S;
  const toeH = 0.13 * S;
  const midH = 0.34 * S;
  const shoulderH = 0.64 * S;
  const bodyBevel = 0.018 * S;
  const topDeckY = padH + blockH;

  const plateW = blockLen * 0.68;
  const plateH = (blockH - shoulderH) * 0.78;
  const plateY = padH + shoulderH + (blockH - shoulderH) * 0.5;

  const postH = 0.34 * S;
  const postX = blockLen * 0.32;
  const railW = blockLen * 0.86;
  const railH = 0.16 * S;
  const railCenterY = topDeckY + postH - railH * 0.45;
  const railTopY = railCenterY + railH * 0.5;

  const beaconX = hasBarricadeRail ? postX : blockLen * 0.24;
  const beaconBaseY = hasBarricadeRail ? railTopY : topDeckY;
  const smoothK = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, padH, blockLen, blockH, halfBaseD, midD, topHalfD,
    toeH, midH, shoulderH, bodyBevel, topDeckY,
    plateW, plateH, plateY,
    postH, postX, railW, railH, railCenterY, railTopY,
    beaconX, beaconBaseY, smoothK
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.89, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPaint = makeMat('mat_barrier_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.46, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_barrier_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matLens = makeMat('mat_beacon_lens', 'glass_clear', {
    color: pal.lens, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_barrier_reflector', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_paint) matByName.mat_barrier_paint.color.set(p.paint);
    if (matByName.mat_barrier_iron) matByName.mat_barrier_iron.color.set(p.iron);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_beacon_lens) matByName.mat_beacon_lens.color.set(p.lens);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.65);
    }
    if (matByName.mat_barrier_reflector) {
      matByName.mat_barrier_reflector.color.set(gHex);
      setDayEmissive(matByName.mat_barrier_reflector, gHex, 0.12);
      setNightEmissive(matByName.mat_barrier_reflector, gHex, 1.15);
    }
  });

  // 1. Primary Concrete Jersey Barrier Body (F-Shape Profile with Vertical Upper Band)
  const jerseyProfile = [
    [-L.halfBaseD, 0],
    [L.halfBaseD, 0],
    [L.halfBaseD, L.toeH],
    [L.midD, L.midH],
    [L.topHalfD, L.shoulderH],
    [L.topHalfD, L.blockH],
    [-L.topHalfD, L.blockH],
    [-L.topHalfD, L.shoulderH],
    [-L.midD, L.midH],
    [-L.halfBaseD, L.toeH]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jerseyProfile, L.blockLen, L.bodyBevel, {
    axis: 'x', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const bodyMesh = markNamedPart(makeMesh('concrete_barrier_body', bodyGeo, matConcrete));
  bodyMesh.position.set(0, L.padH, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Heavy Rubber Anti-Slip Base Pads (Left & Right)
  const padGeo = makeRoundedBox(L.blockLen * 0.24, L.padH + 0.012 * S, L.halfBaseD * 1.94, 0.008 * S, 2, L.smoothK);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const pad = makeMesh(`base_rubber_pad_${tag}`, padGeo, matRubber);
    pad.position.set(sx * L.blockLen * 0.34, L.padH * 0.5 + 0.004 * S, 0);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 3. Recessed Steel-Lined Forklift / Drainage Pockets on Front & Back Toe
  const drainW = 0.26 * S;
  const drainH = L.toeH * 0.76;
  const drainD = 0.036 * S;
  const drainGeoF = makeRecessedPanel(drainW, drainH, drainD, 0.020 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' });
  const drainGeoB = makeRecessedPanel(drainW, drainH, drainD, 0.020 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' });
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    const dx = sx * L.blockLen * 0.24;
    const dy = L.padH + L.toeH * 0.46;
    const pocketF = makeMesh(`drain_pocket_f_${xTag}`, drainGeoF, matIron);
    pocketF.position.set(dx, dy, L.halfBaseD + 0.010 * S);
    animGroup.add(pocketF);

    const pocketB = makeMesh(`drain_pocket_b_${xTag}`, drainGeoB, matIron);
    pocketB.position.set(dx, dy, -(L.halfBaseD + 0.010 * S));
    animGroup.add(pocketB);
  }
  drainGeoF.dispose();
  drainGeoB.dispose();

  // 4. Steel End-Cap Plates, Asymmetric Interlock Couplers & Hex Bolts
  const endPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.blockH * 0.72, L.topHalfD * 2.15, 0.008 * S, 2, L.smoothK));
  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.024 * S, 6);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const ex = sx * (L.blockLen * 0.5 + 0.002 * S);
    const endPlate = markNamedPart(makeMesh(`end_plate_${tag}`, endPlateGeo, matIron));
    endPlate.position.set(ex, L.padH + L.blockH * 0.50, 0);
    animGroup.add(endPlate);

    for (const [bi, by] of [[1, 0.76], [2, 0.28]]) {
      const bolt = makeMesh(`end_bolt_${tag}_${bi}`, boltGeo, matSteel);
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(sx * (L.blockLen * 0.5 + 0.018 * S), L.padH + L.blockH * by, 0);
      animGroup.add(bolt);
    }
  }
  endPlateGeo.dispose();

  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.blockH * 0.34, 0.058 * S, 0.009 * S, 2, L.smoothK));
  const interlockL = markNamedPart(makeMesh('interlock_tongue_l', tongueGeo, matSteel));
  interlockL.position.set(L.blockLen * 0.5 + 0.032 * S, L.padH + L.blockH * 0.50, 0);
  animGroup.add(interlockL);
  tongueGeo.dispose();

  const receiverGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.056 * S, L.blockH * 0.38, 0.11 * S, 0.018 * S, 0.032 * S, 0.006 * S, { upAxis: '-x' }));
  const interlockR = markNamedPart(makeMesh('interlock_receiver_r', receiverGeo, matSteel));
  interlockR.position.set(-(L.blockLen * 0.5 + 0.024 * S), L.padH + L.blockH * 0.50, 0);
  animGroup.add(interlockR);
  receiverGeo.dispose();

  // 5. Top Deck Recessed Lifting Pockets & Rebar Lifting Loops (Top-Down Detail)
  const liftPlateGeo = makeRecessedPanel(0.14 * S, 0.026 * S, 0.12 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
  const rHook = 0.012 * S;
  const hookPts = [
    [-0.038 * S, -0.012 * S, 0],
    [-0.038 * S, 0.032 * S, 0],
    [0, 0.052 * S, 0],
    [0.038 * S, 0.032 * S, 0],
    [0.038 * S, -0.012 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, rHook, 12, 8, { profile: 'round' });
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const lx = sx * L.blockLen * 0.18;
    const liftPlate = makeMesh(`lift_pocket_${tag}`, liftPlateGeo, matIron);
    liftPlate.position.set(lx, L.topDeckY + 0.006 * S, 0);
    animGroup.add(liftPlate);

    const hook = makeMesh(`lift_hook_${tag}`, hookGeo, matSteel);
    hook.position.set(lx, L.topDeckY + 0.004 * S, 0);
    animGroup.add(hook);
  }
  liftPlateGeo.dispose();
  hookGeo.dispose();

  // 6. Front & Back Upper Hazard Chevron Plates + High-Contrast Stencil Decals
  const matHazardDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.paint;
    const stripeW = 44;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.72, 0);
      ctx2d.lineTo(x + h * 0.72, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = 'rgba(20, 24, 30, 0.88)';
    ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.strokeStyle = pal.paint;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROAD CLOSED', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });

  const hazPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, 0.022 * S, 0.006 * S, 2, L.smoothK));
  for (const [fTag, sz, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const plate = markNamedPart(makeMesh(`hazard_plate_${fTag}`, hazPlateGeo, matIron));
    plate.position.set(0, L.plateY, sz * (L.topHalfD + 0.006 * S));
    animGroup.add(plate);

    mountSurfaceDecal(`hazard_decal_${fTag}`, plate, matHazardDecal, [L.plateW * 0.94, L.plateH * 0.84], {
      face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  hazPlateGeo.dispose();

  // 7. Localized Reflective Cat's-Eye Shoulder Studs (Front & Back)
  const studHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const studLensGeo = makeRoundedBox(0.050 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
    for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
      const studX = sx * (L.plateW * 0.5 + 0.09 * S);
      const studHousing = makeMesh(`reflector_housing_${fTag}_${xTag}`, studHousingGeo, matIron);
      studHousing.position.set(studX, L.plateY, sz * (L.topHalfD + 0.005 * S));
      animGroup.add(studHousing);

      const studLens = makeMesh(`reflector_stud_${fTag}_${xTag}`, studLensGeo, matReflector, false);
      studLens.position.set(studX, L.plateY, sz * (L.topHalfD + 0.014 * S));
      animGroup.add(studLens);
    }
  }
  studHousingGeo.dispose();
  studLensGeo.dispose();

  // 8. Optional Elevated Steel Barricade Rail Assembly
  let railGroup = null;
  if (hasBarricadeRail) {
    railGroup = makeGroup('barrier_rail_assembly');
    animGroup.add(railGroup);

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.006 * S, 1, 2.8));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.postH + 0.02 * S, 0.044 * S, 0.008 * S, 2, L.smoothK));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const flange = makeMesh(`rail_flange_${tag}`, flangeGeo, matIron);
      flange.position.set(sx * L.postX, L.topDeckY + 0.006 * S, 0);
      railGroup.add(flange);

      const post = markNamedPart(makeMesh(`rail_post_${tag}`, postGeo, matSteel));
      post.position.set(sx * L.postX, L.topDeckY + L.postH * 0.5 - 0.005 * S, 0);
      railGroup.add(post);
    }
    flangeGeo.dispose();
    postGeo.dispose();

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, 0.056 * S, 0.010 * S, 2, L.smoothK));
    const railBeam = markNamedPart(makeMesh('barrier_rail_beam', beamGeo, matPaint));
    railBeam.position.set(0, L.railCenterY, 0);
    railGroup.add(railBeam);
    beamGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.railH + 0.014 * S, 0.068 * S, 0.007 * S, 1, 2.8));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`rail_end_cap_${tag}`, capGeo, matIron);
      cap.position.set(sx * (L.railW * 0.5 + 0.004 * S), L.railCenterY, 0);
      railGroup.add(cap);
    }
    capGeo.dispose();

    const matRailDecal = makeCanvasDecal('mat_barricade_rail_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.stripeBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.paint;
      const step = 48;
      for (let x = -h; x < w + h; x += step * 2) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, h);
        ctx2d.lineTo(x + step, h);
        ctx2d.lineTo(x + step - h * 0.65, 0);
        ctx2d.lineTo(x - h * 0.65, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }, { width: 512, height: 96, roughness: 0.38, metalness: 0.10 });

    for (const [fTag, face] of [['front', '+z'], ['back', '-z']]) {
      mountSurfaceDecal(`rail_stripe_${fTag}`, railBeam, matRailDecal, [L.railW * 0.94, L.railH * 0.78], {
        face,
        surfaceOffset: 0.0045 * S,
        parent: railGroup
      });
    }
  }

  // 9. Optional Solar Strobe Warning Beacon (Asymmetric Focal Accent)
  if (hasWarningBeacon) {
    const beaconGroup = makeGroup('warning_beacon_assembly');
    beaconGroup.position.set(L.beaconX, L.beaconBaseY, 0);
    animGroup.add(beaconGroup);

    const pedH = 0.026 * S;
    const boxH = 0.082 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, pedH, 0.12 * S, 0.006 * S, 1, 2.8));
    const ped = makeMesh('beacon_pedestal', pedGeo, matIron);
    ped.position.set(0, pedH * 0.5 - 0.004 * S, 0);
    beaconGroup.add(ped);
    pedGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, boxH, 0.095 * S, 0.012 * S, 2, L.smoothK));
    const housing = markNamedPart(makeMesh('beacon_housing', housingGeo, matPaint));
    housing.position.set(0, pedH + boxH * 0.5 - 0.006 * S, 0);
    beaconGroup.add(housing);
    housingGeo.dispose();

    const collarY = pedH + boxH - 0.008 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.022 * S, 0.096 * S, 0.008 * S, 1, 2.6));
    const collar = makeMesh('beacon_lens_collar', collarGeo, matIron);
    collar.position.set(0, collarY + 0.008 * S, 0);
    beaconGroup.add(collar);
    collarGeo.dispose();

    const rLens = 0.044 * S;
    const lensH = 0.092 * S;
    const lensGeo = makeLatheProfile([
      [0, 0], [rLens, 0], [rLens, lensH * 0.56],
      [rLens * 0.88, lensH * 0.84], [rLens * 0.50, lensH * 0.98], [0, lensH]
    ], 16);
    const lens = markNamedPart(makeMesh('beacon_dome_lens', lensGeo, matLens, false));
    lens.position.set(0, collarY + 0.016 * S, 0);
    beaconGroup.add(lens);
    lensGeo.dispose();

    const rCore = 0.024 * S;
    const coreH = 0.058 * S;
    const coreGeo = makeLatheProfile([
      [0, 0], [rCore, 0], [rCore, coreH * 0.66], [rCore * 0.58, coreH * 0.94], [0, coreH]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(0, collarY + 0.020 * S, 0);
    beaconGroup.add(beaconCore);
    coreGeo.dispose();

    const rCage = 0.0055 * S;
    const cageR = rLens + 0.011 * S;
    const cageH = lensH + 0.014 * S;
    const cagePts = [
      [-cageR, -0.006 * S, 0],
      [-cageR, cageH * 0.64, 0],
      [-cageR * 0.55, cageH, 0],
      [0, cageH + 0.008 * S, 0],
      [cageR * 0.55, cageH, 0],
      [cageR, cageH * 0.64, 0],
      [cageR, -0.006 * S, 0]
    ];
    const cageGeo = makeTaperedTube(cagePts, rCage, 14, 6, { profile: 'round' });
    for (const [ci, rotY] of [[1, 0], [2, Math.PI / 2]]) {
      const guard = makeMesh(`beacon_wire_guard_${ci}`, cageGeo, matSteel);
      guard.position.set(0, collarY + 0.014 * S, 0);
      guard.rotation.y = rotY;
      beaconGroup.add(guard);
    }
    cageGeo.dispose();
  }
  boltGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [L.blockLen * 0.5 + 0.032 * S, 0, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-(L.blockLen * 0.5 + 0.032 * S), 0, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasBarricadeRail ? L.railTopY : L.topDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_barrier_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (railGroup) {
    addAutoCollider(railGroup, {
      name: 'col_barricade_rail',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}