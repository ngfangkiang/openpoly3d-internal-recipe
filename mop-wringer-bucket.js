// Asset: mop_wringer_bucket | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Commercial rolling mop wringer bucket with articulated side-press lever, hollow basin, casters & optional side caddy.

export const meta = {
  id: 'mop_wringer_bucket',
  name: 'Mop Wringer Bucket',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'water_container', 'customizable_colorway'],
  sceneTags: ['janitorial', 'wringer', 'bucket', 'mop', 'cleaning', 'caution', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside front mop basin for mop head, sponge, or water splash VFX',
    top_stack: 'Top opening of the rear wringer hopper for resting a mop handle or brush',
    slot_1: 'Side utility caddy slot for spray bottles or detergent pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'hospital_blue', 'industrial_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    hasSideCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Safety Yellow Janitor Bucket',
      values: { colorway: 'safety_yellow', accentColor: '', bucketWidth: 0.42, hasSideCaddy: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Bucket',
      values: { colorway: 'hospital_blue', accentColor: '', bucketWidth: 0.34, hasSideCaddy: false, pressAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy-Duty Pressed Bucket',
      values: { colorway: 'industrial_red', accentColor: '', bucketWidth: 0.54, hasSideCaddy: true, pressAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Caution Bucket',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', bucketWidth: 0.44, hasSideCaddy: true, pressAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cleanroom Bucket',
      values: { colorway: 'hospital_blue', accentColor: '#00E5FF', bucketWidth: 0.48, hasSideCaddy: false, pressAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wet_floor_caution_sign',
    'industrial_string_mop',
    'janitor_utility_cart',
    'cleaning_spray_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'hospital_blue', 'industrial_red'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketWidth = clamp(options.bucketWidth, 0.34, 0.54, 0.42);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketWidth, hasSideCaddy, pressAmount, nightMode, scale: scaleVal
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
    safety_yellow:  { body: '#E8B624', wringer: '#D69E18', trim: '#2E333B', rubber: '#1F2329', water: '#78C8E8', bottle: '#EEF5FB', nozzle: '#C93B4B', beacon: '#FF9E2C' },
    hospital_blue:  { body: '#2F6FD6', wringer: '#2458B0', trim: '#38414E', rubber: '#22272F', water: '#8FD3F4', bottle: '#F2F7FA', nozzle: '#3B8C5A', beacon: '#00E5FF' },
    industrial_red: { body: '#C93B4B', wringer: '#A62D3B', trim: '#2B3038', rubber: '#1C2026', water: '#82B9D6', bottle: '#FFF6E5', nozzle: '#E8B624', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smoothK = roleProfile.smoothness || 2.45;
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const S = scaleVal;
  const bucketW = bucketWidth * S;
  const bucketD = 0.54 * S;
  const bucketH = 0.36 * S;
  const rCaster = 0.032 * S;
  const casterH = 0.084 * S;
  const rimY = casterH + bucketH;
  const wringerW = bucketW * 0.80;
  const wringerD = bucketD * 0.44;
  const wringerH = 0.24 * S;
  const wringerZ = -bucketD * 0.5 + wringerD * 0.5 + 0.018 * S;
  const wringerCenterY = rimY + wringerH * 0.5 - 0.032 * S;
  const leverHubX = -wringerW * 0.5 - 0.016 * S;
  const leverHubY = rimY + wringerH * 0.44;
  const leverLen = 0.34 * S;
  const rHub = 0.032 * S;
  const rLever = 0.011 * S;
  const rBail = 0.008 * S;
  const caddyW = 0.11 * S;
  const caddyH = 0.15 * S;
  const caddyD = 0.22 * S;

  const L = strictLayout({
    S, bucketW, bucketD, bucketH, rCaster, casterH, rimY,
    wringerW, wringerD, wringerH, wringerZ, wringerCenterY,
    leverHubX, leverHubY, leverLen, rHub, rLever, rBail,
    caddyW, caddyH, caddyD
  });

  const matBody = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: wPreset
  });
  const matWringer = makeMat('mat_wringer_body', 'primary_surface', {
    color: pal.wringer, roughness: 0.46, metalness: 0.04, weathering: wPreset
  });
  const matTrim = makeMat('mat_bucket_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber', weathering: wPreset
  });
  const matRubber = makeMat('mat_bucket_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_bucket_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_bucket_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matFoam = makeMat('mat_bucket_foam', 'cloth_accent', {
    color: '#EEF5FB', roughness: 0.36, metalness: 0.02
  });
  const matBottle = makeMat('mat_caddy_bottle', 'cloth_accent', {
    color: pal.bottle, roughness: 0.42, metalness: 0.04
  });
  const matNozzle = makeMat('mat_caddy_nozzle', 'secondary_trim', {
    color: pal.nozzle, roughness: 0.52, metalness: 0.04
  });
  const matBeacon = makeMat('mat_bucket_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.12,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bucket_body) matByName.mat_bucket_body.color.set(p.body);
    if (matByName.mat_wringer_body) matByName.mat_wringer_body.color.set(p.wringer);
    if (matByName.mat_bucket_trim) matByName.mat_bucket_trim.color.set(p.trim);
    if (matByName.mat_bucket_rubber) matByName.mat_bucket_rubber.color.set(p.rubber);
    if (matByName.mat_bucket_water) matByName.mat_bucket_water.color.set(p.water);
    if (matByName.mat_caddy_bottle) matByName.mat_caddy_bottle.color.set(p.bottle);
    if (matByName.mat_caddy_nozzle) matByName.mat_caddy_nozzle.color.set(p.nozzle);
    if (matByName.mat_bucket_beacon) {
      matByName.mat_bucket_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bucket_beacon, bHex, 0.12);
      setNightEmissive(matByName.mat_bucket_beacon, bHex, 1.35);
    }
  });

  // --- Primary: Hollow Bucket Tank & Protective Bumper ---
  const tankGeo = makeRecessedPanel(L.bucketW, L.bucketH, L.bucketD, 0.028 * S, L.bucketH * 0.82, 0.018 * S, { upAxis: '+y' });
  const bucketTank = markNamedPart(makeMesh('bucket_tank', tankGeo, matBody));
  bucketTank.position.set(0, L.casterH + L.bucketH * 0.5, 0);
  animGroup.add(bucketTank);
  tankGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW + 0.030 * S, 0.056 * S, L.bucketD + 0.030 * S, 0.016 * S, { segments: 2, smoothness: smoothK }));
  const bumper = markNamedPart(makeMesh('bucket_lower_bumper', bumperGeo, matTrim));
  bumper.position.set(0, L.casterH + 0.026 * S, 0);
  animGroup.add(bumper);
  bumperGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.072 * S, 0.058 * S, 0.014 * S, { segments: 2, smoothness: smoothK }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const guard = makeMesh(`bumper_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matRubber);
      guard.position.set(sx * (L.bucketW * 0.5 + 0.004 * S), L.casterH + 0.030 * S, sz * (L.bucketD * 0.5 + 0.004 * S));
      animGroup.add(guard);
    }
  }
  cornerGuardGeo.dispose();

  // Rolled top rim rails + front pour lip
  const sideRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, L.bucketD + 0.026 * S, 0.009 * S, { segments: 2, smoothness: smoothK }));
  for (const sx of [-1, 1]) {
    const sideRim = makeMesh(`bucket_rim_${sx > 0 ? 'l' : 'r'}`, sideRimGeo, matBody);
    sideRim.position.set(sx * (L.bucketW * 0.5 - 0.004 * S), L.rimY - 0.004 * S, 0);
    animGroup.add(sideRim);
  }
  sideRimGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW + 0.018 * S, 0.026 * S, 0.044 * S, 0.010 * S, { segments: 2, smoothness: smoothK }));
  const frontLip = markNamedPart(makeMesh('bucket_pour_lip', frontLipGeo, matBody));
  frontLip.position.set(0, L.rimY - 0.004 * S, L.bucketD * 0.5 + 0.006 * S);
  frontLip.rotation.x = 0.14;
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const rearRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW + 0.018 * S, 0.026 * S, 0.034 * S, 0.009 * S, { segments: 2, smoothness: smoothK }));
  const rearRim = makeMesh('bucket_rim_back', rearRimGeo, matBody);
  rearRim.position.set(0, L.rimY - 0.004 * S, -L.bucketD * 0.5 + 0.002 * S);
  animGroup.add(rearRim);
  rearRimGeo.dispose();

  // Front safety reflective/LED beacon bar
  const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW * 0.42, 0.020 * S, 0.016 * S, 0.006 * S, { segments: 2, smoothness: 2.2 }));
  const frontBeacon = markNamedPart(makeMesh('bumper_safety_beacon', beaconGeo, matBeacon, false));
  frontBeacon.position.set(0, L.casterH + 0.028 * S, L.bucketD * 0.5 + 0.018 * S);
  animGroup.add(frontBeacon);
  beaconGeo.dispose();

  // --- Secondary: 4 Swivel Casters (resting cleanly at y = 0) ---
  const wheelW = 0.024 * S;
  const wheelGeo = makeLatheProfile([
    [0, -wheelW * 0.5],
    [L.rCaster * 0.82, -wheelW * 0.5],
    [L.rCaster, -wheelW * 0.34],
    [L.rCaster, wheelW * 0.34],
    [L.rCaster * 0.82, wheelW * 0.5],
    [0, wheelW * 0.5]
  ], 16, null, 38);
  const hubCapGeo = makeLatheProfile([
    [0, -wheelW * 0.58],
    [L.rCaster * 0.46, -wheelW * 0.58],
    [L.rCaster * 0.52, -wheelW * 0.44],
    [L.rCaster * 0.52, wheelW * 0.44],
    [L.rCaster * 0.46, wheelW * 0.58],
    [0, wheelW * 0.58]
  ], 12, null, 35);
  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.016 * S],
    [0.016 * S, 0.020 * S],
    [0.016 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12, null, 35);

  const casterOffX = L.bucketW * 0.5 - 0.056 * S;
  const casterOffZ = L.bucketD * 0.5 - 0.062 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterOffX;
      const cz = sz * casterOffZ;

      const stem = makeMesh(`caster_stem_${tag}`, stemGeo, matSteel);
      stem.position.set(cx, L.casterH - 0.022 * S, cz);
      animGroup.add(stem);

      const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rCaster, cz - 0.010 * S);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${tag}`, hubCapGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rCaster, cz - 0.010 * S);
      animGroup.add(hub);

      makeStrutBetween(`caster_fork_l_${tag}`, [cx + 0.014 * S, L.casterH - 0.014 * S, cz], [cx + 0.016 * S, L.rCaster, cz - 0.010 * S], 0.006 * S, matSteel, { embed: 0.008 * S, parent: animGroup });
      makeStrutBetween(`caster_fork_r_${tag}`, [cx - 0.014 * S, L.casterH - 0.014 * S, cz], [cx - 0.016 * S, L.rCaster, cz - 0.010 * S], 0.006 * S, matSteel, { embed: 0.008 * S, parent: animGroup });
    }
  }
  wheelGeo.dispose(); hubCapGeo.dispose(); stemGeo.dispose();

  // --- Interior: Wave-Breaker Baffle, Soapy Water & Suds ---
  const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW - 0.064 * S, L.bucketH * 0.42, 0.018 * S, 0.005 * S, { segments: 1, smoothness: 2.2 }));
  const waveBaffle = makeMesh('bucket_wave_baffle', baffleGeo, matBody);
  waveBaffle.position.set(0, L.casterH + L.bucketH * 0.34, -0.02 * S);
  animGroup.add(waveBaffle);
  baffleGeo.dispose();

  const waterGeo = makeRoundedBox(L.bucketW - 0.066 * S, 0.024 * S, L.bucketD - 0.066 * S, 0.006 * S, { segments: 1, smoothness: 2.0 });
  const waterSurf = markNamedPart(makeMesh('bucket_water_surface', waterGeo, matWater, false));
  waterSurf.position.set(0, L.casterH + L.bucketH * 0.60, 0);
  animGroup.add(waterSurf);
  waterGeo.dispose();

  const foamSpecs = [
    [1, -0.08, 0.12, 0.044],
    [2,  0.07, 0.15, 0.038],
    [3,  0.01, 0.08, 0.050],
    [4, -0.05, 0.19, 0.032]
  ];
  for (const [fi, fx, fz, rFoam] of foamSpecs) {
    const fGeo = makeSmoothBlob(rFoam * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.10, seed: fi * 13 });
    const foam = makeMesh(`bucket_foam_${fi}`, fGeo, matFoam, false);
    foam.position.set(fx * S, L.casterH + L.bucketH * 0.635, fz * S);
    animGroup.add(foam);
    fGeo.dispose();
  }

  // --- Primary/Secondary: Rear Side-Press Wringer Hopper ---
  const wringerGeo = makeRecessedPanel(L.wringerW, L.wringerH, L.wringerD, 0.024 * S, L.wringerH * 0.78, 0.014 * S, { upAxis: '+y' });
  const wringerHopper = markNamedPart(makeMesh('wringer_hopper', wringerGeo, matWringer));
  wringerHopper.position.set(0, L.wringerCenterY, L.wringerZ);
  animGroup.add(wringerHopper);
  wringerGeo.dispose();

  // Over-rim saddle clamps locking wringer hopper to bucket
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.085 * S, 0.056 * S, 0.010 * S, { segments: 2, smoothness: smoothK }));
  for (const sx of [-1, 1]) {
    const clampMesh = makeMesh(`wringer_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matTrim);
    clampMesh.position.set(sx * (L.wringerW * 0.5 - 0.010 * S), L.rimY - 0.012 * S, L.wringerZ);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // Front drainage ribs & rear spine ribs (back_34 & top_down polish)
  const drainRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wringerW * 0.72, 0.014 * S, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.2 }));
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`wringer_drain_rib_${i + 1}`, drainRibGeo, matTrim);
    rib.position.set(0, L.rimY + 0.038 * S + i * 0.044 * S, L.wringerZ + L.wringerD * 0.5 + 0.004 * S);
    animGroup.add(rib);
  }
  drainRibGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.wringerH * 0.76, 0.018 * S, 0.005 * S, { segments: 1, smoothness: 2.2 }));
  for (const sx of [-1, 1]) {
    const bRib = makeMesh(`wringer_back_rib_${sx > 0 ? 'l' : 'r'}`, backRibGeo, matWringer);
    bRib.position.set(sx * (L.wringerW * 0.32), L.wringerCenterY, L.wringerZ - L.wringerD * 0.5 - 0.006 * S);
    animGroup.add(bRib);
  }
  backRibGeo.dispose();

  // Rear lower lift handle for emptying bucket (back_34 detail)
  const rearGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW * 0.34, 0.026 * S, 0.028 * S, 0.008 * S, { segments: 2, smoothness: smoothK }));
  const rearGrip = markNamedPart(makeMesh('bucket_rear_lift_grip', rearGripGeo, matTrim));
  rearGrip.position.set(0, L.casterH + 0.088 * S, -L.bucketD * 0.5 - 0.008 * S);
  animGroup.add(rearGrip);
  rearGripGeo.dispose();

  // --- Articulated Joint 1: Wringer Press Lever (`lever_pivot`) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverHubX, L.leverHubY, L.wringerZ], {
    role: 'wringer_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 68] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [pressAmount * 1.12, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rHub, -0.024 * S],
    [L.rHub, 0.016 * S],
    [L.rHub * 0.78, 0.026 * S],
    [0, 0.026 * S]
  ], 16, null, 35);
  const leverHub = markNamedPart(makeMesh('wringer_lever_hub', hubGeo, matTrim));
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  hubGeo.dispose();

  const springGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rHub * 0.56, -0.018 * S],
    [L.rHub * 0.56, 0.032 * S],
    [0, 0.032 * S]
  ], 12, null, 30);
  const leverSpring = makeMesh('wringer_lever_spring', springGeo, matSteel);
  leverSpring.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverSpring);
  springGeo.dispose();

  const armPts = [
    [-0.010 * S, 0, 0],
    [-0.018 * S, L.leverLen * 0.35, -0.012 * S],
    [-0.022 * S, L.leverLen * 0.78, -0.024 * S],
    [-0.022 * S, L.leverLen, -0.026 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [L.rLever * 1.15, L.rLever, L.rLever, L.rLever * 0.95], 12, 10);
  const leverArm = markNamedPart(makeMesh('wringer_lever_arm', armGeo, matSteel));
  leverOffset.add(leverArm);
  armGeo.dispose();

  const gripLen = 0.115 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0.006 * S],
    [0.022 * S, gripLen * 0.22],
    [0.020 * S, gripLen * 0.55],
    [0.023 * S, gripLen * 0.86],
    [0.019 * S, gripLen],
    [0, gripLen]
  ], 14, null, 36);
  const leverGrip = markNamedPart(makeMesh('wringer_lever_grip', gripGeo, matRubber));
  leverGrip.position.set(-0.022 * S, L.leverLen - 0.020 * S, -0.026 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const tipGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.019 * S, 0.014 * S],
    [0.013 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 12, null, 32);
  const leverTip = makeMesh('lever_tip_beacon', tipGeo, matBeacon, false);
  leverTip.position.set(-0.022 * S, L.leverLen - 0.020 * S + gripLen - 0.002 * S, -0.026 * S);
  leverOffset.add(leverTip);
  tipGeo.dispose();

  // --- Articulated Joint 2: Internal Squeeze Plate (`press_plate_pivot`) ---
  const pressPivot = markNamedPart(mountPivotAtLocal('press_plate_pivot', animGroup, [0, L.rimY + 0.012 * S, L.wringerZ - L.wringerD * 0.26], {
    role: 'wringer_press_plate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 34] },
    defaultOpenRatio: pressAmount
  }));
  const pressOffset = makeOffsetGroup(pressPivot, 'press_plate_offset', { rot: [pressAmount * 0.54, 0, 0] });

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wringerW - 0.068 * S, L.wringerH * 0.68, 0.020 * S, 0.006 * S, { segments: 1, smoothness: 2.2 }));
  const pressPlate = markNamedPart(makeMesh('wringer_press_plate', plateGeo, matTrim));
  pressPlate.position.set(0, L.wringerH * 0.36, 0.012 * S);
  pressOffset.add(pressPlate);
  plateGeo.dispose();

  const axlePinGeo = makeLatheProfile([
    [0, -(L.wringerW * 0.5 + 0.018 * S)],
    [0.008 * S, -(L.wringerW * 0.5 + 0.018 * S)],
    [0.008 * S, L.wringerW * 0.5 + 0.008 * S],
    [0, L.wringerW * 0.5 + 0.008 * S]
  ], 10, null, 30);
  const crossAxle = makeMesh('wringer_cross_axle', axlePinGeo, matSteel);
  crossAxle.rotation.z = Math.PI * 0.5;
  crossAxle.position.set(0, L.leverHubY, L.wringerZ);
  animGroup.add(crossAxle);
  axlePinGeo.dispose();

  // --- Articulated Joint 3: Folding Wire Bail Handle (`bail_pivot`) ---
  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, L.rimY - 0.010 * S, 0.04 * S], {
    role: 'carry_bail',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] },
    defaultOpenRatio: 0.75
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_rest_offset', { rot: [1.18, 0, 0] });

  const bailHalfW = L.bucketW * 0.5 + 0.020 * S;
  const bailReach = L.bucketD * 0.5 + 0.024 * S;
  const bailPts = [
    [-bailHalfW, 0, 0],
    [-bailHalfW, bailReach * 0.68, 0],
    [-bailHalfW * 0.80, bailReach, 0],
    [0, bailReach + 0.010 * S, 0],
    [bailHalfW * 0.80, bailReach, 0],
    [bailHalfW, bailReach * 0.68, 0],
    [bailHalfW, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, L.rBail, 20, 8);
  const bailWire = markNamedPart(makeMesh('bucket_bail_wire', bailGeo, matSteel));
  bailOffset.add(bailWire);
  bailGeo.dispose();

  const bailSleeveGeo = makeLatheProfile([
    [0, -0.052 * S],
    [0.015 * S, -0.048 * S],
    [0.017 * S, 0],
    [0.015 * S, 0.048 * S],
    [0, 0.052 * S]
  ], 12, null, 34);
  const bailSleeve = makeMesh('bucket_bail_grip', bailSleeveGeo, matRubber);
  bailSleeve.rotation.z = Math.PI * 0.5;
  bailSleeve.position.set(0, bailReach + 0.010 * S, 0);
  bailOffset.add(bailSleeve);
  bailSleeveGeo.dispose();

  // Bail pivot ears on bucket sides
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.036 * S, 0.008 * S, { segments: 1, smoothness: 2.2 }));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`bail_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matTrim);
    ear.position.set(sx * (L.bucketW * 0.5 + 0.006 * S), L.rimY - 0.010 * S, 0.04 * S);
    animGroup.add(ear);
  }
  earGeo.dispose();

  // --- Structure Knob: Optional Clip-On Side Organizer Caddy (+X Asymmetric Accent) ---
  if (hasSideCaddy) {
    const caddyX = L.bucketW * 0.5 + L.caddyW * 0.5 + 0.008 * S;
    const caddyY = L.rimY - L.caddyH * 0.5 - 0.010 * S;
    const caddyZ = 0.05 * S;

    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.012 * S, L.caddyH * 0.80, 0.008 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('side_caddy_tray', caddyGeo, matTrim));
    caddyMesh.position.set(caddyX, caddyY, caddyZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.006 * S, { segments: 1, smoothness: 2.2 }));
    for (const sz of [-1, 1]) {
      const hook = makeMesh(`caddy_hook_${sz > 0 ? 'f' : 'b'}`, hookGeo, matTrim);
      hook.position.set(L.bucketW * 0.5 + 0.006 * S, L.rimY + 0.006 * S, caddyZ + sz * (L.caddyD * 0.30));
      animGroup.add(hook);
    }
    hookGeo.dispose();

    // Disinfectant spray bottle inside caddy
    const bottleH = 0.19 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.034 * S, bottleH * 0.55],
      [0.022 * S, bottleH * 0.78],
      [0.014 * S, bottleH * 0.90],
      [0.016 * S, bottleH],
      [0, bottleH]
    ], 14, null, 36);
    const sprayBottle = markNamedPart(makeMesh('caddy_spray_bottle', bottleGeo, matBottle));
    sprayBottle.position.set(caddyX, caddyY - L.caddyH * 0.32, caddyZ + 0.038 * S);
    animGroup.add(sprayBottle);
    bottleGeo.dispose();

    const triggerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.068 * S, 0.007 * S, { segments: 1, smoothness: 2.2 }));
    const triggerHead = makeMesh('caddy_spray_nozzle', triggerHeadGeo, matNozzle);
    triggerHead.position.set(caddyX, caddyY - L.caddyH * 0.32 + bottleH + 0.012 * S, caddyZ + 0.052 * S);
    animGroup.add(triggerHead);
    triggerHeadGeo.dispose();

    // Rolled microfiber cloth tucked behind spray bottle
    const clothGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 0.92, scaleY: 1.45, scaleZ: 0.96, seed: 29 });
    const clothMesh = makeMesh('caddy_microfiber_cloth', clothGeo, matFoam);
    clothMesh.position.set(caddyX, caddyY + 0.016 * S, caddyZ - 0.048 * S);
    clothMesh.rotation.z = -0.14;
    animGroup.add(clothMesh);
    clothGeo.dispose();
  }

  // --- Tertiary: Crisp 512px Caution & Service Decals ---
  const matCautionDecal = makeCanvasDecal('mat_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F5C42F';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Warning triangle
    ctx2d.fillStyle = '#F5C42F';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.20);
    ctx2d.lineTo(w * 0.39, h * 0.78);
    ctx2d.lineTo(w * 0.09, h * 0.78);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(w * 0.228, h * 0.38, w * 0.024, h * 0.20);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.24, h * 0.67, w * 0.016, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#F5C42F';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.68, h * 0.38, w * 0.50);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('WET FLOOR', w * 0.68, h * 0.68, w * 0.50);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('bucket_caution_decal', bucketTank, matCautionDecal, [L.bucketW * 0.74, L.bucketH * 0.44], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSpecDecal = makeCanvasDecal('mat_wringer_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F5C42F';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillRect(0, h - 24, w, 24);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('35 QT / 33 L', w * 0.5, h * 0.42, w * 0.84);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SIDE-PRESS WRINGER', w * 0.5, h * 0.68, w * 0.84);
  }, { width: 384, height: 192, roughness: 0.45, metalness: 0.08 });

  mountSurfaceDecal('wringer_back_spec_decal', wringerHopper, matSpecDecal, [L.wringerW * 0.52, L.wringerH * 0.44], {
    face: '-z',
    offsetUV: [0, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.casterH + L.bucketH * 0.62, L.bucketD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rimY + L.wringerH * 0.84, L.wringerZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bucketW * 0.5 + L.caddyW * 0.5 + 0.008 * S, L.rimY - 0.02 * S, 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(bucketTank, {
    name: 'col_bucket_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wringerHopper, {
    name: 'col_wringer_hopper',
    type: 'box',
    parentNode: animGroup,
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