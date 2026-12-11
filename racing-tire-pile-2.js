// Asset: racing_tire_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Trackside stacked racing slick tire barrier with bolted safety apron, alloy rim detail & warning beacon

export const meta = {
  id: 'racing_tire_pile',
  name: 'Racing Tire Pile',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'impact_barrier', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'tire', 'barrier', 'trackside', 'pit_lane', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the primary tire stack for placing racing cones, flags, or small props',
    slot_1: 'Front-left perimeter ground mount for warning cones or timing sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gp_red_white',
      options: ['gp_red_white', 'rally_hazard', 'endurance_rubber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackHeight: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    hasSafetyWall: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLeaningTires: {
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
      label: 'GP Trackside Barrier',
      values: { colorway: 'gp_red_white', accentColor: '', stackHeight: 3, hasSafetyWall: true, hasLeaningTires: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pit Stack',
      values: { colorway: 'endurance_rubber', accentColor: '', stackHeight: 2, hasSafetyWall: false, hasLeaningTires: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Apex High Wall',
      values: { colorway: 'rally_hazard', accentColor: '', stackHeight: 5, hasSafetyWall: true, hasLeaningTires: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Circuit Barrier',
      values: { colorway: 'gp_red_white', accentColor: '#FF9E2C', stackHeight: 4, hasSafetyWall: true, hasLeaningTires: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loose Paddock Pile',
      values: { colorway: 'rally_hazard', accentColor: '#00E5FF', stackHeight: 3, hasSafetyWall: false, hasLeaningTires: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'racing_traffic_cone_set',
    'pit_lane_fuel_drum',
    'checkered_start_gantry',
    'motorsport_curb_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gp_red_white', 'rally_hazard', 'endurance_rubber'], 'gp_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackHeight = clampInt(options.stackHeight, 2, 5, 3);
  const hasSafetyWall = options.hasSafetyWall !== undefined ? Boolean(options.hasSafetyWall) : true;
  const hasLeaningTires = options.hasLeaningTires !== undefined ? Boolean(options.hasLeaningTires) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackHeight, hasSafetyWall, hasLeaningTires, nightMode, scale: scaleVal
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
    gp_red_white: {
      tireA: '#C93B4B',
      tireB: '#E9ECF0',
      rubber: '#2A2E35',
      apron: '#363C45',
      steel: '#A6B2BF',
      rim: '#D8DFE8',
      chock: '#E69F24',
      beacon: '#FF9E2C',
      signBg: '#C93B4B',
      signStripe: '#F4F6F9',
      signText: '#1D2229'
    },
    rally_hazard: {
      tireA: '#2D323A',
      tireB: '#E2A829',
      rubber: '#262A31',
      apron: '#3A3E46',
      steel: '#94A0AD',
      rim: '#C8CFD8',
      chock: '#C93B4B',
      beacon: '#FF9E2C',
      signBg: '#E2A829',
      signStripe: '#22262C',
      signText: '#1D2229'
    },
    endurance_rubber: {
      tireA: '#2C3138',
      tireB: '#3D434D',
      rubber: '#24282E',
      apron: '#353B44',
      steel: '#8E9AA8',
      rim: '#C9D2DC',
      chock: '#3B8C5A',
      beacon: '#00E5FF',
      signBg: '#2F6FD6',
      signStripe: '#F2F5F8',
      signText: '#1A2028'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gp_red_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rTire = 0.34 * S;
  const rBead = 0.175 * S;
  const tireW = 0.245 * S;
  const tireStepY = tireW - 0.007 * S;
  const stackGap = 0.018 * S;
  const stackDist = rTire * 2 + stackGap;

  const lX = -stackDist * 0.5;
  const lZ = stackDist * 0.28;
  const rX = stackDist * 0.5;
  const rZ = stackDist * 0.28;
  const cX = 0;
  const cZ = lZ - stackDist * 0.866;

  const countC = stackHeight;
  const countL = stackHeight;
  const countR = Math.max(2, stackHeight - 1);

  const cTopY = tireW + (countC - 1) * tireStepY;
  const lTopY = tireW + (countL - 1) * tireStepY;
  const rTopY = tireW + (countR - 1) * tireStepY;

  const rPost = 0.032 * S;
  const postH = Math.max(cTopY + 0.38 * S, 1.18 * S);
  const postX = lX - rTire * 0.62;
  const postZ = cZ - rTire * 0.52;
  const rBeacon = 0.068 * S;
  const rRim = rBead + 0.016 * S;

  const L = strictLayout({
    S, rTire, rBead, tireW, tireStepY, stackGap, stackDist,
    lX, lZ, rX, rZ, cX, cZ,
    countC, countL, countR,
    cTopY, lTopY, rTopY,
    rPost, postH, postX, postZ, rBeacon, rRim,
    hasSafetyWall, hasLeaningTires
  });

  const matTireA = makeMat('mat_tire_primary', 'primary_surface', {
    color: pal.tireA, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matTireB = makeMat('mat_tire_alt', 'secondary_trim', {
    color: pal.tireB, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matApron = makeMat('mat_safety_apron', 'secondary_trim', {
    color: pal.apron, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matRim = makeMat('mat_rim_alloy', 'metal_hardware', {
    color: pal.rim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matChock = makeMat('mat_chock_accent', 'secondary_trim', {
    color: pal.chock, roughness: 0.46, metalness: 0.08
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gp_red_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tire_primary) matByName.mat_tire_primary.color.set(p.tireA);
    if (matByName.mat_tire_alt) matByName.mat_tire_alt.color.set(p.tireB);
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_safety_apron) matByName.mat_safety_apron.color.set(p.apron);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_rim_alloy) matByName.mat_rim_alloy.color.set(p.rim);
    if (matByName.mat_chock_accent) matByName.mat_chock_accent.color.set(p.chock);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // Closed manifold racing slick tire profile (axis along Y, wide tread + sculpted shoulders + inner bead)
  const hw = L.tireW * 0.5;
  const rMidWall = L.rBead + (L.rTire - L.rBead) * 0.58;
  const rShoulder = L.rTire - 0.022 * S;
  const rInnerRim = L.rBead + 0.024 * S;
  const tireProfile = [
    [L.rBead, -hw * 0.74],
    [rInnerRim, -hw * 0.88],
    [rMidWall, -hw],
    [rShoulder, -hw * 0.94],
    [L.rTire, -hw * 0.72],
    [L.rTire + 0.005 * S, 0],
    [L.rTire, hw * 0.72],
    [rShoulder, hw * 0.94],
    [rMidWall, hw],
    [rInnerRim, hw * 0.88],
    [L.rBead, hw * 0.74],
    [L.rBead - 0.008 * S, 0],
    [L.rBead, -hw * 0.74]
  ];
  const tireGeo = makeLatheProfile(tireProfile, lodSeg(22, 16), null, 42);

  // Build 3 primary vertical stacks (Rear-Center, Front-Left, Front-Right)
  const stacks = [
    { tag: 'c', x: L.cX, z: L.cZ, count: L.countC, flipAlt: false },
    { tag: 'l', x: L.lX, z: L.lZ, count: L.countL, flipAlt: true },
    { tag: 'r', x: L.rX, z: L.rZ, count: L.countR, flipAlt: false }
  ];

  let topTireC = null;
  let topTireL = null;
  let topTireR = null;

  for (const st of stacks) {
    for (let i = 0; i < st.count; i++) {
      const useAlt = ((i + (st.flipAlt ? 1 : 0)) % 2) === 1;
      const mat = useAlt ? matTireB : matTireA;
      const jx = i === 0 ? 0 : (rand() - 0.5) * 0.011 * S;
      const jz = i === 0 ? 0 : (rand() - 0.5) * 0.011 * S;
      const ty = L.tireW * 0.5 + i * L.tireStepY;
      const tMesh = makeMesh(`tire_stack_${st.tag}_${i}`, tireGeo, mat);
      tMesh.position.set(st.x + jx, ty, st.z + jz);
      tMesh.rotation.y = rand() * Math.PI * 2;
      if (i === st.count - 1) {
        markNamedPart(tMesh);
        if (st.tag === 'c') topTireC = tMesh;
        if (st.tag === 'l') topTireL = tMesh;
        if (st.tag === 'r') topTireR = tMesh;
      }
      animGroup.add(tMesh);
    }
  }

  // Sidewall circular stencil decals on top-most C and L tires
  const matSidewallDecal = makeCanvasDecal('mat_tire_sidewall_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = 'rgba(248, 250, 252, 0.88)';
    ctx2d.lineWidth = 10;
    ctx2d.setLineDash([44, 34]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#FFE066';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX GP', cx, cy - w * 0.37, 130);
    ctx2d.fillText('SLICK 01', cx, cy + w * 0.37, 130);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.04 });

  const decalDia = L.rTire * 1.72;
  if (topTireC) {
    mountSurfaceDecal('tire_sidewall_decal_c', topTireC, matSidewallDecal, [decalDia, decalDia], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  if (topTireL) {
    mountSurfaceDecal('tire_sidewall_decal_l', topTireL, matSidewallDecal, [decalDia, decalDia], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // Secondary Detail: Mounted 5-spoke alloy racing wheel rim seated inside top-right tire
  if (topTireR) {
    const rimY = topTireR.position.y;
    const rimBarrelGeo = makeLatheProfile([
      [L.rRim * 0.78, -L.tireW * 0.34],
      [L.rRim, -L.tireW * 0.34],
      [L.rRim, L.tireW * 0.34],
      [L.rRim * 0.84, L.tireW * 0.34],
      [L.rRim * 0.82, L.tireW * 0.14],
      [L.rRim * 0.78, -L.tireW * 0.34]
    ], lodSeg(18, 12), null, 35);
    const rimBarrel = markNamedPart(makeMesh('racing_rim_barrel', rimBarrelGeo, matRim));
    rimBarrel.position.set(topTireR.position.x, rimY, topTireR.position.z);
    animGroup.add(rimBarrel);
    rimBarrelGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, -0.025 * S],
      [0.056 * S, -0.025 * S],
      [0.052 * S, 0.032 * S],
      [0.028 * S, 0.052 * S],
      [0, 0.052 * S]
    ], 12, null, 35);
    const rimHub = makeMesh('racing_rim_hub', hubGeo, matChock);
    rimHub.position.set(topTireR.position.x, rimY + 0.015 * S, topTireR.position.z);
    animGroup.add(rimHub);
    hubGeo.dispose();

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, L.rRim * 0.82, 0.005 * S, 1, 2.8));
    for (let sIdx = 0; sIdx < 5; sIdx++) {
      const ang = (sIdx / 5) * Math.PI * 2;
      const sp = makeMesh(`racing_rim_spoke_${sIdx + 1}`, spokeGeo, matRim);
      sp.position.set(
        topTireR.position.x + Math.sin(ang) * L.rRim * 0.44,
        rimY + 0.022 * S,
        topTireR.position.z + Math.cos(ang) * L.rRim * 0.44
      );
      sp.rotation.y = ang;
      animGroup.add(sp);
    }
    spokeGeo.dispose();
  }

  // Secondary Detail: Inter-stack heavy steel tie-plates & structural tie-bolts
  const tiePairs = [
    { tag: 'cl', ax: L.cX, az: L.cZ, bx: L.lX, bz: L.lZ, y: L.tireW * 1.15 },
    { tag: 'cr', ax: L.cX, az: L.cZ, bx: L.rX, bz: L.rZ, y: L.tireW * 1.15 },
    { tag: 'lr', ax: L.lX, az: L.lZ, bx: L.rX, bz: L.rZ, y: L.tireW * 0.85 }
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.055 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const tp of tiePairs) {
    const mx = (tp.ax + tp.bx) * 0.5;
    const mz = (tp.az + tp.bz) * 0.5;
    const yaw = Math.atan2(tp.bx - tp.ax, tp.bz - tp.az);
    makeStrutBetween(
      `tie_bolt_${tp.tag}`,
      [tp.ax, tp.y, tp.az],
      [tp.bx, tp.y, tp.bz],
      0.016 * S, matSteel, { embed: 0.0, radialSeg: 8, parent: animGroup }
    );
    const plate = makeMesh(`tie_clamp_${tp.tag}`, plateGeo, matSteel);
    plate.position.set(mx, tp.y, mz);
    plate.rotation.y = yaw;
    animGroup.add(plate);
  }
  plateGeo.dispose();

  // Tertiary Detail: 3 Wheel Chock Wedges anchoring the perimeter base at y = 0
  const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.13 * S, 0], [0.025 * S, 0.095 * S], [0, 0.095 * S]],
    0.11 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const chockSpecs = [
    { tag: 'fl', x: L.lX - L.rTire * 0.72, z: L.lZ + L.rTire * 0.68, yaw: -2.35 },
    { tag: 'fr', x: L.rX + L.rTire * 0.72, z: L.rZ + L.rTire * 0.68, yaw: -0.78 },
    { tag: 'rc', x: L.cX, z: L.cZ - L.rTire * 0.96, yaw: Math.PI * 0.5 }
  ];
  for (const ch of chockSpecs) {
    const chMesh = makeMesh(`base_chock_${ch.tag}`, chockGeo, matChock);
    chMesh.position.set(ch.x, 0, ch.z);
    chMesh.rotation.y = ch.yaw;
    animGroup.add(chMesh);
  }
  chockGeo.dispose();

  // Structure Knob 1: Bolted Conveyor-Belt Safety Apron, Steel Stanchion, Hazard Sign & Warning Beacon
  if (L.hasSafetyWall) {
    const apronY = Math.min(L.lTopY, L.rTopY) * 0.56;
    const apronH = Math.min(L.rTopY * 0.78, 0.44 * S);
    const apronZ = L.lZ + L.rTire + 0.022 * S;
    const apronPts = [
      [L.lX - L.rTire * 0.84, apronY, L.lZ + L.rTire * 0.54],
      [L.lX - L.rTire * 0.25, apronY, apronZ],
      [0, apronY, apronZ + 0.022 * S],
      [L.rX + L.rTire * 0.25, apronY, apronZ],
      [L.rX + L.rTire * 0.84, apronY, L.rZ + L.rTire * 0.54]
    ];
    const apronGeo = makeTaperedTube(apronPts, apronH * 0.5, {
      tubularSeg: 18, radialSeg: 8, profile: 'strap', aspect: 0.14, normalHint: [0, 0, 1]
    });
    const apronMesh = markNamedPart(makeMesh('safety_impact_apron', apronGeo, matApron));
    animGroup.add(apronMesh);
    apronGeo.dispose();

    // Heavy steel U-bolt tie-backs anchoring apron to front stacks
    const boltAnchors = [
      { tag: 'l1', a: [L.lX - L.rTire * 0.65, apronY + apronH * 0.25, L.lZ + L.rTire * 0.62], b: [L.lX, apronY + apronH * 0.25, L.lZ] },
      { tag: 'l2', a: [L.lX - L.rTire * 0.65, apronY - apronH * 0.25, L.lZ + L.rTire * 0.62], b: [L.lX, apronY - apronH * 0.25, L.lZ] },
      { tag: 'r1', a: [L.rX + L.rTire * 0.65, apronY + apronH * 0.25, L.rZ + L.rTire * 0.62], b: [L.rX, apronY + apronH * 0.25, L.rZ] },
      { tag: 'r2', a: [L.rX + L.rTire * 0.65, apronY - apronH * 0.25, L.rZ + L.rTire * 0.62], b: [L.rX, apronY - apronH * 0.25, L.rZ] }
    ];
    for (const ba of boltAnchors) {
      makeStrutBetween(`apron_anchor_${ba.tag}`, ba.a, ba.b, 0.014 * S, matSteel, {
        embed: 0.012 * S, radialSeg: 8, parent: animGroup
      });
    }

    // Front hazard / motorsport chevron plate mounted cleanly proud of apron
    const signW = 0.58 * S;
    const signH = 0.24 * S;
    const signD = 0.026 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.008 * S, 1, 2.8));
    const signMesh = markNamedPart(makeMesh('barrier_hazard_sign', signGeo, matSteel));
    signMesh.position.set(0, apronY, apronZ + 0.044 * S);
    animGroup.add(signMesh);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_barrier_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.signStripe;
      for (let sx = -h; sx < w + h; sx += 72) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, h);
        ctx2d.lineTo(sx + 34, h);
        ctx2d.lineTo(sx + 74, 0);
        ctx2d.lineTo(sx + 40, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = 'rgba(24, 28, 34, 0.90)';
      ctx2d.fillRect(28, h * 0.30, w - 56, h * 0.40);
      ctx2d.strokeStyle = pal.signStripe;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(28, h * 0.30, w - 56, h * 0.40);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SECTOR 3 · APEX', w * 0.5, h * 0.51, w - 84);
    }, { width: 512, height: 224, roughness: 0.36, metalness: 0.14 });

    mountSurfaceDecal('barrier_sign_graphic', signMesh, matSignDecal, [signW * 0.92, signH * 0.88], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear-left Marshal Warning Beacon Stanchion (asymmetric hero silhouette + back_34 polish)
    const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.18 * S, 0.008 * S, 1, 2.8));
    const postBase = makeMesh('beacon_post_base', postBaseGeo, matSteel);
    postBase.position.set(L.postX, 0.016 * S, L.postZ);
    animGroup.add(postBase);
    postBaseGeo.dispose();

    const postGeo = makeLatheProfile([
      [0, 0],
      [L.rPost * 1.45, 0],
      [L.rPost * 1.35, 0.06 * S],
      [L.rPost, 0.08 * S],
      [L.rPost * 0.92, L.postH - 0.04 * S],
      [L.rPost * 1.55, L.postH - 0.03 * S],
      [L.rPost * 1.55, L.postH],
      [0, L.postH]
    ], 12, null, 35);
    const postMesh = markNamedPart(makeMesh('beacon_stanchion_post', postGeo, matSteel));
    postMesh.position.set(L.postX, 0.02 * S, L.postZ);
    animGroup.add(postMesh);
    postGeo.dispose();

    // Diagonal brace locking stanchion into rear-center stack
    makeStrutBetween(
      'beacon_post_brace',
      [L.postX, L.cTopY * 0.62, L.postZ],
      [L.cX, L.cTopY * 0.54, L.cZ],
      0.018 * S, matSteel, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeacon * 2.2, 0.042 * S, L.rBeacon * 2.2, 0.010 * S, 1, 2.8));
    const beaconCollar = makeMesh('beacon_housing_base', collarGeo, matApron);
    beaconCollar.position.set(L.postX, L.postH + 0.035 * S, L.postZ);
    animGroup.add(beaconCollar);
    collarGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.58, 0],
      [L.rBeacon * 0.52, 0.095 * S],
      [L.rBeacon * 0.34, 0.125 * S],
      [0, 0.132 * S]
    ], 12, null, 35);
    const beaconCore = markNamedPart(makeMesh('beacon_led_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(L.postX, L.postH + 0.052 * S, L.postZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, 0.095 * S],
      [L.rBeacon * 0.72, 0.145 * S],
      [0, 0.165 * S]
    ], 14, null, 35);
    const beaconDome = makeMesh('beacon_lens_dome', domeGeo, matBeaconGlass, false);
    beaconDome.position.set(L.postX, L.postH + 0.052 * S, L.postZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.86, 0],
      [L.rBeacon * 0.72, 0.024 * S],
      [0, 0.028 * S]
    ], 12, null, 35);
    const beaconCap = makeMesh('beacon_top_cap', capGeo, matSteel);
    beaconCap.position.set(L.postX, L.postH + 0.205 * S, L.postZ);
    animGroup.add(beaconCap);
    capGeo.dispose();
  }

  // Structure Knob 2: Asymmetric Leaning Spare Racing Slicks (exact zero-floor-lift trigonometry)
  if (L.hasLeaningTires) {
    const leanAng = 0.34;
    const leanDropY = L.rTire * Math.cos(leanAng) + (L.tireW * 0.5) * Math.sin(leanAng);
    const leanDist = L.rTire + (L.tireW * 0.5) * Math.cos(leanAng) + L.rTire * Math.sin(leanAng) * 0.72 - 0.012 * S;

    const leaningSpecs = [
      { tag: 'fr', hx: L.rX, hz: L.rZ, az: 0.62, mat: matRubber },
      { tag: 'bl', hx: L.cX, hz: L.cZ, az: -2.42, mat: matTireA }
    ];
    for (const ls of leaningSpecs) {
      const dx = Math.sin(ls.az);
      const dz = Math.cos(ls.az);
      const leanTire = markNamedPart(makeMesh(`leaning_spare_tire_${ls.tag}`, tireGeo, ls.mat));
      leanTire.position.set(ls.hx + dx * leanDist, leanDropY, ls.hz + dz * leanDist);
      leanTire.rotation.order = 'YXZ';
      leanTire.rotation.y = ls.az;
      leanTire.rotation.x = Math.PI * 0.5 - leanAng;
      animGroup.add(leanTire);
    }
  }

  tireGeo.dispose();

  // Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [L.cX, L.cTopY, L.cZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.lX - L.rTire * 0.85, 0, L.lZ + L.rTire * 0.85], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tire_pile_main',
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