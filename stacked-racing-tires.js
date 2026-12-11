// Asset: stacked_racing_tires | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Sculpted motorsport pit-lane tire stack with steel skid dolly, ratchet tie-downs, leaning alloy spare, and LED pit beacon.
export const meta = {
  id: 'stacked_racing_tires',
  name: 'Stacked Racing Tires',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'impact_barrier', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'tires', 'pit_lane', 'barrier', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of tire stack or beacon crown for cones, tools, or status markers',
    slot_1: 'Trackside pit-lane floor slot beside the skid base for impact wrenches or fuel cans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apex_slicks',
      options: ['apex_slicks', 'rally_barrier', 'pit_endurance']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackHeight: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasLeaningSpare: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPitBeacon: {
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
      label: 'Apex Pit Stack',
      values: { colorway: 'apex_slicks', accentColor: '', stackHeight: 4, hasLeaningSpare: true, hasPitBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Trackside Pair',
      values: { colorway: 'rally_barrier', accentColor: '', stackHeight: 2, hasLeaningSpare: false, hasPitBeacon: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Endurance Pit Tower',
      values: { colorway: 'pit_endurance', accentColor: '', stackHeight: 5, hasLeaningSpare: true, hasPitBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pit-Lane Beacon',
      values: { colorway: 'rally_barrier', accentColor: '#00E5FF', stackHeight: 4, hasLeaningSpare: true, hasPitBeacon: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Slicks Column',
      values: { colorway: 'apex_slicks', accentColor: '#FF9E2C', stackHeight: 3, hasLeaningSpare: false, hasPitBeacon: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'pit_lane_tool_chest',
    'motorsport_traffic_cone',
    'hydraulic_racing_jack',
    'trackside_safety_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apex_slicks', 'rally_barrier', 'pit_endurance'], 'apex_slicks');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackHeight = clampInt(options.stackHeight, 2, 5, 4);
  const hasLeaningSpare = options.hasLeaningSpare !== undefined ? Boolean(options.hasLeaningSpare) : true;
  const hasPitBeacon = options.hasPitBeacon !== undefined ? Boolean(options.hasPitBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackHeight, hasLeaningSpare, hasPitBeacon, nightMode, scale: scaleVal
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
    apex_slicks: {
      rubber: '#2B3038',
      barrier: '#D6333F',
      stripe: '#F2F4F8',
      skid: '#3A414A',
      alloy: '#C2CCD6',
      strap: '#D97724',
      compound: '#FFD230',
      beacon: '#FF9E2C',
      tagCode: 'SOFT // C4'
    },
    rally_barrier: {
      rubber: '#252A32',
      barrier: '#2563EB',
      stripe: '#EEF2F7',
      skid: '#343B46',
      alloy: '#9DA8B8',
      strap: '#EAB308',
      compound: '#00E5FF',
      beacon: '#00E5FF',
      tagCode: 'GRAVEL // R2'
    },
    pit_endurance: {
      rubber: '#2D2A29',
      barrier: '#2E7D4F',
      stripe: '#F5EFE0',
      skid: '#3B3F44',
      alloy: '#C89B54',
      strap: '#C93B4B',
      compound: '#FF3B6B',
      beacon: '#FF3B6B',
      tagCode: 'ENDURO // M3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apex_slicks;
  const compoundHex = resolveHex(accentColor, pal.compound);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rTireOuter = 0.34 * S;
  const rTireInner = 0.19 * S;
  const tireW = 0.24 * S;
  const tireEmbed = 0.008 * S;
  const tireStepY = tireW - tireEmbed;
  const footH = 0.026 * S;
  const skidH = 0.048 * S;
  const skidW = 0.76 * S;
  const skidD = 0.76 * S;
  const skidTopY = footH + skidH;
  const stackTopY = skidTopY + stackHeight * tireStepY + tireEmbed;
  const rSpindle = 0.052 * S;
  const rBeacon = 0.072 * S;
  const beaconH = 0.18 * S;
  const spareTilt = 0.24;
  const spareZ = 0.12 * S;
  const stackEdgeXAtSpareZ = Math.sqrt(Math.max(0.01 * S * S, rTireOuter * rTireOuter - spareZ * spareZ));
  const spareCenterY = rTireOuter * Math.cos(spareTilt) + (tireW * 0.5) * Math.sin(spareTilt);
  const spareCenterX = stackEdgeXAtSpareZ + rTireOuter * Math.sin(spareTilt) + (tireW * 0.5) * Math.cos(spareTilt) - 0.008 * S;

  const L = strictLayout({
    S, stackHeight, hasLeaningSpare, hasPitBeacon,
    rTireOuter, rTireInner, tireW, tireEmbed, tireStepY,
    footH, skidH, skidW, skidD, skidTopY, stackTopY,
    rSpindle, rBeacon, beaconH,
    spareTilt, spareZ, spareCenterX, spareCenterY
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBarrier = makeMat('mat_tire_barrier_paint', 'secondary_trim', {
    color: pal.barrier,
    roughness: 0.46,
    metalness: 0.05,
    weathering: 'subtle'
  });
  const matStripe = makeMat('mat_tire_stripe_white', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.44,
    metalness: 0.04
  });
  const matCompound = makeMat('mat_tire_compound_ring', 'secondary_trim', {
    color: compoundHex,
    roughness: 0.42,
    metalness: 0.06
  });
  const matSkid = makeMat('mat_pit_skid_steel', 'metal_hardware', {
    color: pal.skid,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matAlloy = makeMat('mat_wheel_alloy', 'metal_hardware', {
    color: pal.alloy,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matStrap = makeMat('mat_ratchet_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_pit_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apex_slicks;
    const cHex = rHex(applied.accentColor, p.compound);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_tire_barrier_paint) matByName.mat_tire_barrier_paint.color.set(p.barrier);
    if (matByName.mat_tire_stripe_white) matByName.mat_tire_stripe_white.color.set(p.stripe);
    if (matByName.mat_tire_compound_ring) matByName.mat_tire_compound_ring.color.set(cHex);
    if (matByName.mat_pit_skid_steel) matByName.mat_pit_skid_steel.color.set(p.skid);
    if (matByName.mat_wheel_alloy) matByName.mat_wheel_alloy.color.set(p.alloy);
    if (matByName.mat_ratchet_strap) matByName.mat_ratchet_strap.color.set(p.strap);
    if (matByName.mat_pit_beacon_core) {
      matByName.mat_pit_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_pit_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_pit_beacon_core, bHex, 1.55);
    }
  });

  // 1. Steel Pit-Lane Skid Base, Rubber Feet, Front Spec Placard & Rear Bumper Handle
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.014 * S, 2, smoothVal));
  const skidMesh = markNamedPart(makeMesh('pit_skid_base', skidGeo, matSkid));
  skidMesh.position.set(0, L.footH + L.skidH * 0.5, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.010 * S, 1, 2.6);
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`skid_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.skidW * 0.5 - 0.075 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.skidD * 0.5 - 0.075 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`skid_corner_bolt_${tag}`, boltGeo, matAlloy);
      bolt.position.set(sx * (L.skidW * 0.5 - 0.055 * S), L.skidTopY + 0.004 * S, sz * (L.skidD * 0.5 - 0.055 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.092 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const signPlate = markNamedPart(makeMesh('front_spec_placard', signPlateGeo, matSkid));
  signPlate.position.set(-0.08 * S, L.footH + L.skidH * 0.72, L.skidD * 0.5 + 0.008 * S);
  animGroup.add(signPlate);
  signPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_tire_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.barrier;
    for (let i = -2; i < 12; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 48, 0);
      ctx2d.lineTo(i * 48 + 24, 0);
      ctx2d.lineTo(i * 48 + 8, 28);
      ctx2d.lineTo(i * 48 - 16, 28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = compoundHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 34, w - 16, h - 44);
    ctx2d.fillStyle = '#F2F4F8';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.tagCode, w * 0.5, h * 0.52, w - 44);
    ctx2d.fillStyle = compoundHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('245/40 R18  //  PIT STACK', w * 0.5, h * 0.79, w - 44);
  }, { width: 512, height: 160, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('front_spec_decal', signPlate, matSpecDecal, [0.28 * S, 0.074 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearHandleGeo = makeTaperedTube([
    [-0.14 * S, L.footH + L.skidH * 0.55, -L.skidD * 0.5 + 0.01 * S],
    [-0.14 * S, L.footH + L.skidH * 0.55, -L.skidD * 0.5 - 0.045 * S],
    [0.14 * S, L.footH + L.skidH * 0.55, -L.skidD * 0.5 - 0.045 * S],
    [0.14 * S, L.footH + L.skidH * 0.55, -L.skidD * 0.5 + 0.01 * S]
  ], 0.013 * S, 14, 8, { profile: 'round' });
  const rearHandle = markNamedPart(makeMesh('rear_skid_handle', rearHandleGeo, matAlloy));
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const bumperGeo = makeRoundedBox(0.095 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`rear_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matBarrier);
    bumper.position.set(sx * 0.26 * S, L.footH + L.skidH * 0.52, -L.skidD * 0.5 - 0.010 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Shared Sculpted Racing Slick Tire Geometry & Sidewall Compound Ring
  const hw = L.tireW * 0.5;
  const rOut = L.rTireOuter;
  const rIn = L.rTireInner;
  const rSh = rOut - 0.032 * S;
  const rBead = rIn + 0.022 * S;
  const grooveD = 0.007 * S;
  const tireProfile = [
    [rIn, -hw + 0.020 * S],
    [rBead, -hw + 0.005 * S],
    [rOut - 0.075 * S, -hw],
    [rSh, -hw + 0.008 * S],
    [rOut - 0.005 * S, -hw + 0.034 * S],
    [rOut, -hw * 0.52],
    [rOut - grooveD, -hw * 0.44],
    [rOut, -hw * 0.36],
    [rOut, -hw * 0.06],
    [rOut - grooveD, 0],
    [rOut, hw * 0.06],
    [rOut, hw * 0.36],
    [rOut - grooveD, hw * 0.44],
    [rOut, hw * 0.52],
    [rOut - 0.005 * S, hw - 0.034 * S],
    [rSh, hw - 0.008 * S],
    [rOut - 0.075 * S, hw],
    [rBead, hw - 0.005 * S],
    [rIn, hw - 0.020 * S],
    [rIn, -hw + 0.020 * S]
  ];
  const tireSeg = lodSeg(28, 18);
  const tireGeo = makeLatheProfile(tireProfile, tireSeg, null, 28);

  const ringR1 = rOut - 0.095 * S;
  const ringR2 = rOut - 0.062 * S;
  const ringThick = 0.006 * S;
  const compoundRingProfile = [
    [ringR1, hw - 0.002 * S],
    [ringR1 + 0.004 * S, hw + ringThick],
    [ringR2 - 0.004 * S, hw + ringThick],
    [ringR2, hw - 0.002 * S],
    [ringR1, hw - 0.002 * S]
  ];
  const compoundRingGeo = makeLatheProfile(compoundRingProfile, tireSeg, null, 24);

  const outerStripeProfile = [
    [rOut - 0.002 * S, -hw * 0.24],
    [rOut + 0.005 * S, -hw * 0.20],
    [rOut + 0.005 * S, hw * 0.20],
    [rOut - 0.002 * S, hw * 0.24],
    [rOut - 0.002 * S, -hw * 0.24]
  ];
  const outerStripeGeo = makeLatheProfile(outerStripeProfile, tireSeg, null, 22);

  // 3. Build Vertical Racing Tire Stack with Organic Pit Micro-Offsets
  const stackOffsets = [];
  for (let i = 0; i < L.stackHeight; i++) {
    const jitterScale = i === 0 ? 0.0 : 0.012 * S;
    const ox = (rand() - 0.5) * 2 * jitterScale;
    const oz = (rand() - 0.5) * 2 * jitterScale;
    const yaw = (rand() - 0.5) * Math.PI * 1.4;
    const cy = L.skidTopY + i * L.tireStepY + hw;
    stackOffsets.push({ ox, oz, cy });

    const usePainted = colorway === 'rally_barrier' ? (i % 2 === 1) : (i === L.stackHeight - 1 && colorway === 'pit_endurance');
    const tireMesh = markNamedPart(makeMesh(`stacked_tire_${i + 1}`, tireGeo, usePainted ? matBarrier : matRubber));
    tireMesh.position.set(ox, cy, oz);
    tireMesh.rotation.y = yaw;
    animGroup.add(tireMesh);

    const ringMesh = makeMesh(`tire_compound_ring_${i + 1}`, compoundRingGeo, i % 2 === 0 ? matCompound : matStripe);
    ringMesh.position.set(ox, cy, oz);
    animGroup.add(ringMesh);

    if (i === 0 || i === L.stackHeight - 1) {
      const bandMesh = makeMesh(`tire_barrier_band_${i + 1}`, outerStripeGeo, i === 0 ? matStripe : matBarrier);
      bandMesh.position.set(ox, cy, oz);
      animGroup.add(bandMesh);
    }
  }

  // 4. Central Steel Retaining Spindle & Top Quick-Release Hub (Top-Down Focal Detail)
  const spindleH = L.stackTopY - L.skidTopY + 0.04 * S;
  const spindleProfile = [
    [0, 0],
    [L.rSpindle * 2.2, 0],
    [L.rSpindle * 2.0, 0.028 * S],
    [L.rSpindle, 0.045 * S],
    [L.rSpindle, spindleH - 0.025 * S],
    [L.rSpindle * 2.35, spindleH - 0.025 * S],
    [L.rSpindle * 2.35, spindleH],
    [0, spindleH]
  ];
  const spindleGeo = makeLatheProfile(spindleProfile, lodSeg(18, 12), null, 30);
  const spindleMesh = markNamedPart(makeMesh('center_retaining_spindle', spindleGeo, matSkid));
  spindleMesh.position.set(0, L.skidTopY - 0.01 * S, 0);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const hexNutPts = [];
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    hexNutPts.push([Math.cos(a) * 0.048 * S, Math.sin(a) * 0.048 * S]);
  }
  const lockNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexNutPts, 0.028 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));
  const lockNut = markNamedPart(makeMesh('spindle_center_lock', lockNutGeo, matAlloy));
  lockNut.position.set(0, L.stackTopY + 0.036 * S, 0);
  animGroup.add(lockNut);
  lockNutGeo.dispose();

  // 5. Twin Heavy-Duty Ratchet Tie-Down Straps (Front-3/4 & Back-3/4 Silhouette Detail)
  const strapClear = rOut + 0.016 * S;
  const topY = L.stackTopY + 0.008 * S;
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.092 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.034 * S, 0.006 * S, 1, 2.6));

  for (const [sideIdx, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx < 0 ? 'l' : 'r';
    const strapPts = [
      [sx * (L.skidW * 0.44), L.skidTopY - 0.006 * S, 0],
      [sx * strapClear, L.skidTopY + 0.06 * S, 0],
      [sx * strapClear, L.skidTopY + (topY - L.skidTopY) * 0.5, 0],
      [sx * strapClear, topY - 0.03 * S, 0],
      [sx * (rOut - 0.06 * S), topY + 0.012 * S, 0],
      [sx * (L.rSpindle * 1.9), topY + 0.018 * S, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 18, 6, {
      profile: 'strap',
      aspect: 0.32,
      normalHint: [sx, 0.25, 0]
    });
    const strapMesh = markNamedPart(makeMesh(`ratchet_strap_${tag}`, strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleY = L.skidTopY + (topY - L.skidTopY) * 0.34;
    const buckle = makeMesh(`ratchet_buckle_${tag}`, buckleGeo, matAlloy);
    buckle.position.set(sx * (strapClear + 0.010 * S), buckleY, 0);
    animGroup.add(buckle);

    const lever = makeMesh(`ratchet_lever_${tag}`, leverGeo, matBarrier);
    lever.position.set(sx * (strapClear + 0.024 * S), buckleY + 0.012 * S, 0);
    lever.rotation.z = sx * -0.18;
    animGroup.add(lever);
    void sideIdx;
  }
  buckleGeo.dispose();
  leverGeo.dispose();

  // 6. Optional Top-Mounted Motorsport Pit-Lane Warning Beacon
  if (L.hasPitBeacon) {
    const beaconBaseY = L.stackTopY + 0.024 * S;
    const collarProfile = [
      [0, 0],
      [L.rBeacon * 1.38, 0],
      [L.rBeacon * 1.32, 0.034 * S],
      [L.rBeacon * 1.12, 0.048 * S],
      [0, 0.048 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, lodSeg(20, 12), null, 28);
    const collarMesh = markNamedPart(makeMesh('pit_beacon_collar', collarGeo, matSkid));
    collarMesh.position.set(0, beaconBaseY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const ledCoreProfile = [
      [0, 0.038 * S],
      [L.rBeacon * 0.66, 0.038 * S],
      [L.rBeacon * 0.62, L.beaconH * 0.72],
      [L.rBeacon * 0.38, L.beaconH * 0.86],
      [0, L.beaconH * 0.88]
    ];
    const ledCoreGeo = makeLatheProfile(ledCoreProfile, lodSeg(16, 12), null, 24);
    const ledCore = markNamedPart(makeMesh('pit_beacon_led_core', ledCoreGeo, matBeacon, false));
    ledCore.position.set(0, beaconBaseY, 0);
    animGroup.add(ledCore);
    ledCoreGeo.dispose();

    const domeProfile = [
      [0, 0.042 * S],
      [L.rBeacon * 0.98, 0.042 * S],
      [L.rBeacon * 0.94, L.beaconH * 0.74],
      [L.rBeacon * 0.68, L.beaconH * 0.94],
      [0, L.beaconH]
    ];
    const domeGeo = makeLatheProfile(domeProfile, lodSeg(20, 14), null, 22);
    const domeMesh = markNamedPart(makeMesh('pit_beacon_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, beaconBaseY, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, L.beaconH - 0.012 * S],
      [L.rBeacon * 0.56, L.beaconH - 0.012 * S],
      [L.rBeacon * 0.48, L.beaconH + 0.014 * S],
      [0, L.beaconH + 0.018 * S]
    ], lodSeg(16, 10), null, 28);
    const capMesh = makeMesh('pit_beacon_top_cap', capGeo, matSkid);
    capMesh.position.set(0, beaconBaseY, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const rCage = L.rBeacon * 1.18;
    const cageH = L.beaconH + 0.010 * S;
    for (let cIdx = 0; cIdx < 2; cIdx++) {
      const ang = (cIdx * Math.PI) * 0.5 + Math.PI * 0.25;
      const cs = Math.cos(ang);
      const sn = Math.sin(ang);
      const cagePts = [
        [cs * rCage, beaconBaseY + 0.025 * S, sn * rCage],
        [cs * rCage, beaconBaseY + cageH * 0.76, sn * rCage],
        [cs * rCage * 0.48, beaconBaseY + cageH, sn * rCage * 0.48],
        [-cs * rCage * 0.48, beaconBaseY + cageH, -sn * rCage * 0.48],
        [-cs * rCage, beaconBaseY + cageH * 0.76, -sn * rCage],
        [-cs * rCage, beaconBaseY + 0.025 * S, -sn * rCage]
      ];
      const cageGeo = makeTaperedTube(cagePts, 0.0085 * S, 16, 6, { profile: 'round' });
      const cageMesh = makeMesh(`pit_beacon_cage_${cIdx + 1}`, cageGeo, matAlloy);
      animGroup.add(cageMesh);
      cageGeo.dispose();
    }
  }

  // 7. Optional Leaning Spare Racing Wheel with Forged 5-Spoke Alloy Rim
  if (L.hasLeaningSpare) {
    const spareGroup = markNamedPart(makeGroup('leaning_spare_wheel'));
    spareGroup.position.set(L.spareCenterX, L.spareCenterY, L.spareZ);
    spareGroup.rotation.z = L.spareTilt;
    animGroup.add(spareGroup);

    const spareTire = markNamedPart(makeMesh('spare_racing_tire', tireGeo, matRubber));
    spareTire.rotation.z = -Math.PI * 0.5;
    spareGroup.add(spareTire);

    const spareRing = makeMesh('spare_compound_ring', compoundRingGeo, matCompound);
    spareRing.rotation.z = -Math.PI * 0.5;
    spareGroup.add(spareRing);

    const rimBarrelProfile = [
      [rIn - 0.018 * S, -hw * 0.78],
      [rIn + 0.008 * S, -hw * 0.78],
      [rIn + 0.014 * S, hw * 0.78],
      [rIn - 0.016 * S, hw * 0.82],
      [rIn - 0.028 * S, hw * 0.68],
      [rIn - 0.028 * S, -hw * 0.68],
      [rIn - 0.018 * S, -hw * 0.78]
    ];
    const rimBarrelGeo = makeLatheProfile(rimBarrelProfile, lodSeg(24, 14), null, 28);
    const rimBarrel = markNamedPart(makeMesh('spare_alloy_barrel', rimBarrelGeo, matAlloy));
    rimBarrel.rotation.z = -Math.PI * 0.5;
    spareGroup.add(rimBarrel);
    rimBarrelGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, -hw * 0.35],
      [0.068 * S, -hw * 0.35],
      [0.072 * S, hw * 0.42],
      [0.052 * S, hw * 0.55],
      [0, hw * 0.55]
    ], lodSeg(16, 12), null, 26);
    const rimHub = makeMesh('spare_alloy_hub', hubGeo, matSkid);
    rimHub.rotation.z = -Math.PI * 0.5;
    spareGroup.add(rimHub);
    hubGeo.dispose();

    const spokeLen = rIn - 0.055 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, spokeLen, 0.034 * S, 0.006 * S, 1, 2.8));
    for (let sIdx = 0; sIdx < 5; sIdx++) {
      const ang = (sIdx / 5) * Math.PI * 2;
      const spoke = makeMesh(`spare_alloy_spoke_${sIdx + 1}`, spokeGeo, matAlloy);
      const rMid = 0.048 * S + spokeLen * 0.5;
      spoke.position.set(hw * 0.34, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
      spoke.rotation.x = ang;
      spareGroup.add(spoke);
    }
    spokeGeo.dispose();

    const nutPts = [];
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      nutPts.push([Math.cos(a) * 0.032 * S, Math.sin(a) * 0.032 * S]);
    }
    const centerLockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nutPts, 0.028 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
    const centerLock = makeMesh('spare_center_lock_nut', centerLockGeo, matBarrier);
    centerLock.position.set(hw * 0.58, 0, 0);
    spareGroup.add(centerLock);
    centerLockGeo.dispose();

    addCollider({
      name: 'col_leaning_spare',
      type: 'box',
      parentNode: animGroup,
      center: [L.spareCenterX, L.spareCenterY, L.spareZ],
      rot: [0, 0, L.spareTilt],
      halfExtents: [L.tireW * 0.52, L.rTireOuter, L.rTireOuter],
      layer: 'prop'
    });
  }

  tireGeo.dispose();
  compoundRingGeo.dispose();
  outerStripeGeo.dispose();

  // 8. Sockets & Primary Analytical Collider
  const topSocketY = L.stackTopY + (L.hasPitBeacon ? L.beaconH + 0.042 * S : 0.052 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.skidW * 0.5 - 0.16 * S, 0, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(skidMesh, {
    name: 'col_pit_skid_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_tire_stack_column',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.skidTopY + (L.stackTopY - L.skidTopY) * 0.5, 0],
    radius: L.rTireOuter + 0.015 * S,
    height: Math.max(0.1 * S, L.stackTopY - L.skidTopY),
    axis: 'y',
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