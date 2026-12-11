// Asset: urban_tire_stack | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Role: industrial_heavy_hazard
// Sculpted rubber tire stack with leaning alloy wheel, ratchet strap, traffic cone, and hazard beacon.

export const meta = {
  id: 'urban_tire_stack',
  name: 'Urban Tire Stack',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_cover', 'urban_barrier', 'customizable_colorway'],
  sceneTags: ['urban', 'tire', 'stack', 'barrier', 'debris', 'industrial', 'street', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the highest tire for stacking cones, crates, or warning beacons',
    interior_socket: 'Hollow inner well of the top tire for stashing small pickups or loot',
    front_entry: 'Ground-level front clearance point for street alignment or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_asphalt',
      options: ['street_asphalt', 'track_barrier', 'industrial_yard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasLeaningTire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyGear: {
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
      label: 'Street Barrier Stack',
      values: { colorway: 'street_asphalt', accentColor: '', stackCount: 4, hasLeaningTire: true, hasSafetyGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Alley Pair',
      values: { colorway: 'industrial_yard', accentColor: '', stackCount: 2, hasLeaningTire: false, hasSafetyGear: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Circuit Wall',
      values: { colorway: 'track_barrier', accentColor: '', stackCount: 5, hasLeaningTire: true, hasSafetyGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Roadblock Beacon',
      values: { colorway: 'street_asphalt', accentColor: '#00E5FF', stackCount: 4, hasLeaningTire: true, hasSafetyGear: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Pit Lane Spare Stack',
      values: { colorway: 'track_barrier', accentColor: '#FF9E2C', stackCount: 3, hasLeaningTire: true, hasSafetyGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'industrial_oil_drum_cluster',
    'street_traffic_cone_set',
    'weathered_wooden_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_asphalt', 'track_barrier', 'industrial_yard'], 'street_asphalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackCount = clampInt(options.stackCount, 2, 5, 4);
  const hasLeaningTire = options.hasLeaningTire !== undefined ? Boolean(options.hasLeaningTire) : true;
  const hasSafetyGear = options.hasSafetyGear !== undefined ? Boolean(options.hasSafetyGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackCount, hasLeaningTire, hasSafetyGear, nightMode, scale: scaleVal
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
    street_asphalt:  { rubber: '#2C3037', tread: '#23272D', stripe: '#E8ECF0', rim: '#A8B3C0', iron: '#3A414A', strap: '#E09F24', cone: '#EA5822', glow: '#FF9E2C' },
    track_barrier:   { rubber: '#262A30', tread: '#1F2329', stripe: '#D63E3E', rim: '#C4CDD6', iron: '#353C46', strap: '#2F6FD6', cone: '#F26419', glow: '#FF3B6B' },
    industrial_yard: { rubber: '#33363B', tread: '#282B30', stripe: '#D8A63C', rim: '#8C96A2', iron: '#434A54', strap: '#D97724', cone: '#E69F1C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.street_asphalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rTire = 0.36 * S;
  const rInner = 0.195 * S;
  const rBead = 0.225 * S;
  const rHub = 0.068 * S;
  const rLug = 0.012 * S;
  const tireW = 0.23 * S;
  const stackStepY = tireW * 0.965;
  const stackTopY = (stackCount - 1) * stackStepY + tireW;
  const leanTilt = stackCount <= 2 ? 0.42 : 0.30;
  const leanYaw = 0.66;
  const leanCenterY = rTire * Math.cos(leanTilt) + (tireW * 0.5) * Math.sin(leanTilt);
  const contactY = Math.min(stackTopY - tireW * 0.28, leanCenterY + rTire * Math.cos(leanTilt) * 0.78);
  const leanDist = rTire + (tireW * 0.5) * Math.cos(leanTilt) + Math.max(0.04 * S, (contactY - leanCenterY) * Math.tan(leanTilt) + rTire * Math.sin(leanTilt) * 0.45) - 0.008 * S;
  const coneBaseW = 0.28 * S;
  const coneH = 0.44 * S;
  const rConeTop = 0.028 * S;
  const rConeBot = 0.112 * S;
  const coneDist = rTire + coneBaseW * 0.72 + 0.035 * S;
  const coneX = -coneDist * Math.sin(0.62);
  const coneZ = coneDist * Math.cos(0.62);
  const rBeacon = 0.034 * S;
  const smoothness = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, stackCount, hasLeaningTire, hasSafetyGear,
    rTire, rInner, rBead, rHub, rLug, tireW, stackStepY, stackTopY,
    leanTilt, leanYaw, leanCenterY, contactY, leanDist,
    coneBaseW, coneH, rConeTop, rConeBot, coneDist, coneX, coneZ, rBeacon, smoothness
  });

  const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.55,
    weathering: 'subtle',
    aoAxis: 'radial_y'
  });
  const matTread = makeMat('mat_tire_tread', 'secondary_trim', {
    color: pal.tread,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.65,
    weathering: 'subtle'
  });
  const matStripe = makeMat('mat_tire_stripe', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.56,
    metalness: 0.04
  });
  const matRim = makeMat('mat_tire_rim', 'metal_hardware', {
    color: pal.rim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: 'subtle',
    aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_tire_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matStrap = makeMat('mat_tire_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCone = makeMat('mat_tire_cone', 'secondary_trim', {
    color: pal.cone,
    roughness: 0.44,
    metalness: 0.04
  });
  const matReflective = makeMat('mat_tire_reflective', 'decal_ui', {
    color: '#F2F6FA',
    roughness: 0.24,
    metalness: 0.18
  });
  const matBeaconGlow = makeMat('mat_tire_beacon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_asphalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_tire_tread) matByName.mat_tire_tread.color.set(p.tread);
    if (matByName.mat_tire_stripe) matByName.mat_tire_stripe.color.set(p.stripe);
    if (matByName.mat_tire_rim) matByName.mat_tire_rim.color.set(p.rim);
    if (matByName.mat_tire_iron) matByName.mat_tire_iron.color.set(p.iron);
    if (matByName.mat_tire_strap) matByName.mat_tire_strap.color.set(p.strap);
    if (matByName.mat_tire_cone) matByName.mat_tire_cone.color.set(p.cone);
    if (matByName.mat_tire_beacon_glow) {
      matByName.mat_tire_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tire_beacon_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_tire_beacon_glow, gHex, 1.45);
    }
  });

  const halfW = L.tireW * 0.5;
  const radialSeg = lodSeg(22, 12);
  const tireGeo = makeLatheProfile([
    [L.rInner, -halfW * 0.84],
    [L.rBead, -halfW * 0.96],
    [L.rTire - 0.032 * S, -halfW],
    [L.rTire - 0.008 * S, -halfW * 0.82],
    [L.rTire + 0.008 * S, -halfW * 0.42],
    [L.rTire + 0.008 * S, halfW * 0.42],
    [L.rTire - 0.008 * S, halfW * 0.82],
    [L.rTire - 0.032 * S, halfW],
    [L.rBead, halfW * 0.96],
    [L.rInner, halfW * 0.84],
    [L.rInner + 0.012 * S, halfW * 0.45],
    [L.rInner + 0.014 * S, 0],
    [L.rInner + 0.012 * S, -halfW * 0.45],
    [L.rInner, -halfW * 0.84]
  ], radialSeg, null, 38);

  const stripeR0 = L.rBead + 0.026 * S;
  const stripeR1 = L.rTire - 0.056 * S;
  const stripeGeo = makeLatheProfile([
    [stripeR0, halfW - 0.002 * S],
    [stripeR1, halfW - 0.002 * S],
    [stripeR1, halfW + 0.005 * S],
    [stripeR0, halfW + 0.005 * S],
    [stripeR0, halfW - 0.002 * S]
  ], radialSeg, null, 35);

  const treadGeo = makeRoundedBox(0.064 * S, L.tireW * 0.72, 0.028 * S, 0.007 * S, 1, L.smoothness);

  const rimDishGeo = makeLatheProfile([
    [0, -halfW * 0.42],
    [L.rInner + 0.008 * S, -halfW * 0.42],
    [L.rInner + 0.008 * S, halfW * 0.36],
    [L.rInner - 0.022 * S, halfW * 0.36],
    [L.rInner - 0.030 * S, -halfW * 0.14],
    [L.rHub, -halfW * 0.14],
    [L.rHub, halfW * 0.18],
    [0, halfW * 0.18]
  ], lodSeg(18, 10), null, 35);
  const spokeLen = (L.rInner - 0.014 * S) - L.rHub * 0.65;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, spokeLen, 0.006 * S, 1, L.smoothness));
  const lugGeo = new THREE.CylinderGeometry(L.rLug, L.rLug, 0.022 * S, 6);

  const stackGroup = markNamedPart(makeGroup('tire_stack_column'));
  animGroup.add(stackGroup);

  const treadPerTire = 8;
  for (let i = 0; i < L.stackCount; i++) {
    const tierGrp = makeGroup(`tire_tier_${i + 1}`);
    const jitterX = i === 0 ? 0 : (rand() - 0.5) * 0.038 * S;
    const jitterZ = i === 0 ? 0 : (rand() - 0.5) * 0.038 * S;
    const yaw = rand() * Math.PI * 2;
    tierGrp.position.set(jitterX, halfW + i * L.stackStepY, jitterZ);
    tierGrp.rotation.y = yaw;
    stackGroup.add(tierGrp);

    const bodyMesh = makeMesh(`tire_body_${i + 1}`, tireGeo, matRubber);
    if (i === 0 || i === L.stackCount - 1) markNamedPart(bodyMesh);
    tierGrp.add(bodyMesh);

    if (i === L.stackCount - 1 || i % 2 === 1) {
      const stripeMesh = makeMesh(`tire_stripe_${i + 1}`, stripeGeo, matStripe);
      tierGrp.add(stripeMesh);
    }

    for (let t = 0; t < treadPerTire; t++) {
      const ang = (t / treadPerTire) * Math.PI * 2;
      const lug = makeMesh(`tire_tread_${i + 1}_${t + 1}`, treadGeo, matTread);
      lug.position.set(Math.sin(ang) * (L.rTire + 0.002 * S), 0, Math.cos(ang) * (L.rTire + 0.002 * S));
      lug.rotation.y = ang;
      lug.rotation.z = (t % 2 === 0 ? 0.14 : -0.14);
      tierGrp.add(lug);
    }

    if (i === L.stackCount - 1) {
      const topRim = markNamedPart(makeMesh('top_tire_rim_dish', rimDishGeo, matRim));
      tierGrp.add(topRim);
      for (let sp = 0; sp < 5; sp++) {
        const sAng = (sp / 5) * Math.PI * 2;
        const spoke = makeMesh(`top_rim_spoke_${sp + 1}`, spokeGeo, matRim);
        const midR = L.rHub * 0.65 + spokeLen * 0.5;
        spoke.position.set(Math.sin(sAng) * midR, halfW * 0.04, Math.cos(sAng) * midR);
        spoke.rotation.y = sAng;
        tierGrp.add(spoke);

        const lugNut = makeMesh(`top_rim_lug_${sp + 1}`, lugGeo, matIron);
        lugNut.position.set(Math.sin(sAng) * (L.rHub * 0.58), halfW * 0.20, Math.cos(sAng) * (L.rHub * 0.58));
        tierGrp.add(lugNut);
      }
    }
  }

  let leanGroup = null;
  if (L.hasLeaningTire) {
    leanGroup = markNamedPart(makeGroup('leaning_tire_group'));
    leanGroup.rotation.y = L.leanYaw;
    animGroup.add(leanGroup);

    const leanBody = makeGroup('leaning_tire_body');
    leanBody.position.set(0, L.leanCenterY, L.leanDist);
    leanBody.rotation.x = Math.PI * 0.5 - L.leanTilt;
    leanGroup.add(leanBody);

    const leanTireMesh = markNamedPart(makeMesh('leaning_tire_rubber', tireGeo, matRubber));
    leanBody.add(leanTireMesh);
    const leanStripe = makeMesh('leaning_tire_stripe', stripeGeo, matStripe);
    leanBody.add(leanStripe);

    for (let t = 0; t < 10; t++) {
      const ang = (t / 10) * Math.PI * 2;
      const lug = makeMesh(`leaning_tire_tread_${t + 1}`, treadGeo, matTread);
      lug.position.set(Math.sin(ang) * (L.rTire + 0.002 * S), 0, Math.cos(ang) * (L.rTire + 0.002 * S));
      lug.rotation.y = ang;
      lug.rotation.z = (t % 2 === 0 ? 0.14 : -0.14);
      leanBody.add(lug);
    }

    const leanRim = markNamedPart(makeMesh('leaning_tire_rim', rimDishGeo, matRim));
    leanBody.add(leanRim);
    for (let sp = 0; sp < 5; sp++) {
      const sAng = (sp / 5) * Math.PI * 2;
      const spoke = makeMesh(`leaning_rim_spoke_${sp + 1}`, spokeGeo, matRim);
      const midR = L.rHub * 0.65 + spokeLen * 0.5;
      spoke.position.set(Math.sin(sAng) * midR, halfW * 0.04, Math.cos(sAng) * midR);
      spoke.rotation.y = sAng;
      leanBody.add(spoke);

      const lugNut = makeMesh(`leaning_rim_lug_${sp + 1}`, lugGeo, matIron);
      lugNut.position.set(Math.sin(sAng) * (L.rHub * 0.58), halfW * 0.20, Math.cos(sAng) * (L.rHub * 0.58));
      leanBody.add(lugNut);
    }
  }

  let coneGroup = null;
  if (L.hasSafetyGear) {
    const strapGroup = markNamedPart(makeGroup('ratchet_strap_assembly'));
    strapGroup.rotation.y = -0.42;
    animGroup.add(strapGroup);

    const strapR = L.rTire + 0.022 * S;
    const strapTop = L.stackTopY + 0.012 * S;
    const strapBot = 0.014 * S;
    const strapPts = [
      [0, strapBot, -strapR],
      [0, strapBot, 0],
      [0, strapBot, strapR],
      [0, strapTop * 0.35, strapR + 0.006 * S],
      [0, strapTop * 0.72, strapR + 0.006 * S],
      [0, strapTop, strapR],
      [0, strapTop, 0],
      [0, strapTop, -strapR],
      [0, strapTop * 0.72, -strapR - 0.006 * S],
      [0, strapTop * 0.35, -strapR - 0.006 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 24, 6, {
      closed: true,
      profile: 'strap',
      aspect: 3.4,
      normalHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh('ratchet_strap_band', strapGeo, matStrap));
    strapGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.036 * S, 0.008 * S, 1, L.smoothness));
    const buckleMesh = markNamedPart(makeMesh('ratchet_buckle_front', buckleGeo, matIron));
    buckleMesh.position.set(0, L.stackTopY * 0.52, strapR + 0.012 * S);
    strapGroup.add(buckleMesh);

    const cleatMesh = makeMesh('ratchet_cleat_rear', buckleGeo, matIron);
    cleatMesh.scale.set(0.85, 0.75, 0.75);
    cleatMesh.position.set(0, L.stackTopY * 0.48, -strapR - 0.008 * S);
    strapGroup.add(cleatMesh);
    buckleGeo.dispose();

    const hazardMount = markNamedPart(makeGroup('hazard_placard_mount'));
    hazardMount.position.set(-0.14 * S, L.stackTopY, L.rTire * 0.64);
    hazardMount.rotation.y = -0.32;
    animGroup.add(hazardMount);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, 0.052 * S, 0.008 * S, 1, L.smoothness));
    const clampMesh = makeMesh('hazard_mount_clamp', clampGeo, matIron);
    clampMesh.position.set(0, 0.012 * S, 0);
    hazardMount.add(clampMesh);
    clampGeo.dispose();

    const plateW = 0.28 * S;
    const plateH = 0.145 * S;
    const plateD = 0.022 * S;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.008 * S, 1, L.smoothness));
    const plateMesh = markNamedPart(makeMesh('hazard_sign_plate', plateGeo, matIron));
    plateMesh.position.set(0, 0.034 * S + plateH * 0.5, 0.016 * S);
    hazardMount.add(plateMesh);
    plateGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_tire_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B824';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1D2127';
      const stripeW = 36;
      for (let sx = -h; sx < w + h; sx += stripeW * 2) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + stripeW, 0);
        ctx2d.lineTo(sx + stripeW - 44, 44);
        ctx2d.lineTo(sx - 44, 44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(sx, h - 44);
        ctx2d.lineTo(sx + stripeW, h - 44);
        ctx2d.lineTo(sx + stripeW - 44, h);
        ctx2d.lineTo(sx - 44, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1D2127';
      ctx2d.fillRect(16, 48, w - 32, h - 96);
      ctx2d.fillStyle = '#F2B824';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION', w * 0.5, h * 0.43, w - 56);
      ctx2d.fillStyle = '#EEF2F6';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('TIRE BARRIER', w * 0.5, h * 0.67, w - 56);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

    mountSurfaceDecal('hazard_sign_decal', plateMesh, matHazardDecal, [plateW * 0.90, plateH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: hazardMount
    });

    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.15, 0],
      [L.rBeacon * 1.15, 0.022 * S],
      [L.rBeacon * 0.96, 0.028 * S],
      [0, 0.028 * S]
    ], lodSeg(14, 8));
    const beaconBase = makeMesh('hazard_beacon_base', beaconBaseGeo, matIron);
    beaconBase.position.set(0, 0.034 * S + plateH - 0.004 * S, 0.016 * S);
    hazardMount.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.94, 0],
      [L.rBeacon * 0.96, 0.048 * S],
      [L.rBeacon * 0.72, 0.068 * S],
      [0, 0.074 * S]
    ], lodSeg(14, 8));
    const beaconLens = markNamedPart(makeMesh('hazard_beacon_lens', beaconLensGeo, matBeaconGlow, false));
    beaconLens.position.set(0, 0.034 * S + plateH + 0.020 * S, 0.016 * S);
    hazardMount.add(beaconLens);
    beaconLensGeo.dispose();

    coneGroup = markNamedPart(makeGroup('safety_traffic_cone'));
    coneGroup.position.set(L.coneX, 0, L.coneZ);
    coneGroup.rotation.y = 0.35;
    animGroup.add(coneGroup);

    const coneBaseH = 0.034 * S;
    const coneBaseGeo = makeRoundedBox(L.coneBaseW, coneBaseH, L.coneBaseW, 0.012 * S, 1, L.smoothness);
    const coneBaseMesh = makeMesh('traffic_cone_base', coneBaseGeo, matTread);
    coneBaseMesh.position.set(0, coneBaseH * 0.5, 0);
    coneGroup.add(coneBaseMesh);
    coneBaseGeo.dispose();

    const coneBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rConeBot, 0],
      [L.rConeBot * 0.96, 0.04 * S],
      [L.rConeTop * 1.15, L.coneH - 0.024 * S],
      [L.rConeTop, L.coneH],
      [0, L.coneH]
    ], lodSeg(16, 10));
    const coneBodyMesh = markNamedPart(makeMesh('traffic_cone_body', coneBodyGeo, matCone));
    coneBodyMesh.position.set(0, coneBaseH - 0.008 * S, 0);
    coneGroup.add(coneBodyMesh);
    coneBodyGeo.dispose();

    for (const [bandIdx, yFrac, bandH] of [[1, 0.44, 0.062], [2, 0.68, 0.054]]) {
      const y0 = yFrac * L.coneH;
      const y1 = y0 + bandH * S;
      const r0 = L.rConeBot + (L.rConeTop - L.rConeBot) * (y0 / L.coneH) + 0.004 * S;
      const r1 = L.rConeBot + (L.rConeTop - L.rConeBot) * (y1 / L.coneH) + 0.004 * S;
      const bandGeo = makeLatheProfile([
        [r0 - 0.006 * S, y0],
        [r0, y0],
        [r1, y1],
        [r1 - 0.006 * S, y1],
        [r0 - 0.006 * S, y0]
      ], lodSeg(16, 10));
      const bandMesh = makeMesh(`traffic_cone_band_${bandIdx}`, bandGeo, matReflective);
      bandMesh.position.set(0, coneBaseH - 0.008 * S, 0);
      coneGroup.add(bandMesh);
      bandGeo.dispose();
    }
  }

  tireGeo.dispose();
  stripeGeo.dispose();
  treadGeo.dispose();
  rimDishGeo.dispose();
  spokeGeo.dispose();
  lugGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.stackTopY - L.tireW * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rTire + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(stackGroup, {
    name: 'col_tire_stack',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (leanGroup) {
    addAutoCollider(leanGroup, {
      name: 'col_leaning_tire',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (coneGroup) {
    addAutoCollider(coneGroup, {
      name: 'col_traffic_cone',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}