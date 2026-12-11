// Asset: janitor_mop_bucket | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Vinyl-chibi commercial janitor mop bucket with articulated down-press wringer, swivel casters, and optional mop & caddy.
// Rig: hinge_mechanism (lever_pivot, press_plate_pivot) | Align: bottom-only | 4-view & night-beacon ready.

export const meta = {
  id: 'janitor_mop_bucket',
  name: 'Janitor Mop Bucket',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'utility_container', 'customizable_colorway'],
  sceneTags: ['janitor', 'mop', 'bucket', 'cleaning', 'wet_floor', 'caution', 'industrial', 'facility', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside front mop basin for placing tools, sponges, or water splash VFX',
    top_stack: 'Top rim of the wringer housing for stacking cleaning cloths or small props',
    slot_1: 'Side utility mount on the left rim for bottles or cleaning accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'hospital_teal', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.58,
      step: 0.02
    },
    accessoryKit: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['full_kit', 'mop_only', 'bucket_only']
    },
    wringerPress: {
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
      label: 'Classic Safety Yellow Kit',
      values: { colorway: 'safety_yellow', accentColor: '', bucketWidth: 0.46, accessoryKit: 'full_kit', wringerPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinical Bucket',
      values: { colorway: 'hospital_teal', accentColor: '', bucketWidth: 0.38, accessoryKit: 'bucket_only', wringerPress: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Crew Rig',
      values: { colorway: 'industrial_slate', accentColor: '', bucketWidth: 0.58, accessoryKit: 'full_kit', wringerPress: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Caution Mode',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', bucketWidth: 0.48, accessoryKit: 'mop_only', wringerPress: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Hospital Mop Unit',
      values: { colorway: 'hospital_teal', accentColor: '#00E5FF', bucketWidth: 0.52, accessoryKit: 'mop_only', wringerPress: 0.3, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wet_floor_caution_cone',
    'janitor_utility_cart',
    'industrial_push_broom',
    'wall_mounted_sanitizer_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'hospital_teal', 'industrial_slate'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketWidth = clamp(options.bucketWidth, 0.38, 0.58, 0.46);
  const accessoryKit = pick(options.accessoryKit, ['full_kit', 'mop_only', 'bucket_only'], 'full_kit');
  const wringerPress = clamp(options.wringerPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketWidth, accessoryKit, wringerPress, nightMode, scale: scaleVal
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
    safety_yellow: {
      bucket: '#F0B429',
      wringer: '#343A44',
      bumper: '#2A2F38',
      steel: '#BCC6D2',
      water: '#5BC6E6',
      accent: '#E0483E',
      beacon: '#FF9E2C',
      pole: '#9C6B3F',
      cotton: '#EFE6D5',
      bottle: '#2F80ED',
      sponge: '#F7D046'
    },
    hospital_teal: {
      bucket: '#2E9E9B',
      wringer: '#DCE4EC',
      bumper: '#3B4856',
      steel: '#C4CFD9',
      water: '#6CE5D8',
      accent: '#1F6FD6',
      beacon: '#00E5FF',
      pole: '#B8C4D0',
      cotton: '#F5F7FA',
      bottle: '#38B2AC',
      sponge: '#FFD166'
    },
    industrial_slate: {
      bucket: '#4A5B70',
      wringer: '#2C323B',
      bumper: '#22262E',
      steel: '#AEB8C4',
      water: '#4EA3B8',
      accent: '#E07A2E',
      beacon: '#FF9E2C',
      pole: '#6E4726',
      cotton: '#E5DCCB',
      bottle: '#D9534F',
      sponge: '#E8B931'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const accentHex = resolveHex(accentColor, pal.accent);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rWheel = 0.036 * S;
  const wheelW = 0.024 * S;
  const yDeckBot = rWheel * 2.0 + 0.012 * S;
  const bucketW = bucketWidth * S;
  const bucketD = 0.56 * S;
  const bucketH = 0.38 * S;
  const wallT = 0.034 * S;
  const yBucketBot = yDeckBot;
  const yBucketTop = yBucketBot + bucketH;
  const wringerW = bucketW * 0.86;
  const wringerD = bucketD * 0.44;
  const wringerH = 0.23 * S;
  const wringerZ = -bucketD * 0.24;
  const yWringerBot = yBucketTop - 0.036 * S;
  const yWringerTop = yWringerBot + wringerH;
  const hasMop = accessoryKit === 'full_kit' || accessoryKit === 'mop_only';
  const hasCaddy = accessoryKit === 'full_kit';

  const L = strictLayout({
    S, rWheel, wheelW, yDeckBot,
    bucketW, bucketD, bucketH, wallT, yBucketBot, yBucketTop,
    wringerW, wringerD, wringerH, wringerZ, yWringerBot, yWringerTop,
    hasMop, hasCaddy,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBucket = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.bucket, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matWringer = makeMat('mat_wringer_body', 'secondary_trim', {
    color: pal.wringer, roughness: 0.48, metalness: 0.06, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.78, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matBumper = makeMat('mat_skirt_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.76, metalness: 0.03, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_grip_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.52, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matWater = makeMat('mat_soapy_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12
  });
  const matFoam = makeMat('mat_soap_foam', 'primary_surface', {
    color: '#F6FAFD', roughness: 0.34, metalness: 0.02
  });
  const matPole = makeMat('mat_mop_pole', 'wood_natural', {
    color: pal.pole, roughness: 0.68, metalness: 0.03
  });
  const matCotton = makeMat('mat_mop_cotton', 'cloth_accent', {
    color: pal.cotton, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBottle = makeMat('mat_spray_bottle', 'primary_surface', {
    color: pal.bottle, roughness: 0.36, metalness: 0.04
  });
  const matSponge = makeMat('mat_cellulose_sponge', 'cloth_accent', {
    color: pal.sponge, roughness: 0.88, metalness: 0.01, microKind: 'cork'
  });
  const matBeacon = makeMat('mat_caution_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const aHex = rHex(applied.accentColor, p.accent);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bucket_body) matByName.mat_bucket_body.color.set(p.bucket);
    if (matByName.mat_wringer_body) matByName.mat_wringer_body.color.set(p.wringer);
    if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.bumper);
    if (matByName.mat_skirt_bumper) matByName.mat_skirt_bumper.color.set(p.bumper);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_soapy_water) matByName.mat_soapy_water.color.set(p.water);
    if (matByName.mat_grip_accent) matByName.mat_grip_accent.color.set(aHex);
    if (matByName.mat_mop_pole) matByName.mat_mop_pole.color.set(p.pole);
    if (matByName.mat_mop_cotton) matByName.mat_mop_cotton.color.set(p.cotton);
    if (matByName.mat_spray_bottle) matByName.mat_spray_bottle.color.set(p.bottle);
    if (matByName.mat_cellulose_sponge) matByName.mat_cellulose_sponge.color.set(p.sponge);
    if (matByName.mat_caution_beacon) {
      matByName.mat_caution_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_caution_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_caution_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Hollow Bucket Tub & Reinforced Bumper Skirt
  const bucketGeo = makeRecessedPanel(
    L.bucketW, L.bucketH, L.bucketD, L.wallT, L.bucketH * 0.82, 0.022 * S, { upAxis: '+y' }
  );
  const bucketMesh = markNamedPart(makeMesh('bucket_body', bucketGeo, matBucket));
  bucketMesh.position.set(0, L.yBucketBot + L.bucketH * 0.5, 0);
  animGroup.add(bucketMesh);
  bucketGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bucketW + 0.034 * S, 0.052 * S, L.bucketD + 0.034 * S, 0.020 * S, 2, L.smoothness
  ));
  const bumperMesh = markNamedPart(makeMesh('bucket_bumper_skirt', bumperGeo, matBumper));
  bumperMesh.position.set(0, L.yBucketBot + 0.022 * S, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Rolled top rim rails (stepped cleanly outside walls to avoid Z-fighting)
  const rimThick = 0.022 * S;
  const rimH = 0.026 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW + rimThick * 1.4, rimH, rimThick, 0.008 * S, 2, 2.3));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.bucketD - rimThick * 0.4, 0.008 * S, 2, 2.3));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const rail = makeMesh(`bucket_rim_${tag}`, rimFBGeo, matBucket);
    rail.position.set(0, L.yBucketTop - rimH * 0.32, sz * (L.bucketD * 0.5 + rimThick * 0.22));
    animGroup.add(rail);
  }
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`bucket_rim_${tag}`, rimLRGeo, matBucket);
    rail.position.set(sx * (L.bucketW * 0.5 + rimThick * 0.22), L.yBucketTop - rimH * 0.32, 0);
    animGroup.add(rail);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // Front pour spout lip (+Z)
  const spoutPts = [
    [-0.065 * S, 0], [0.065 * S, 0], [0.042 * S, 0.038 * S], [-0.042 * S, 0.038 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.020 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const spoutMesh = makeMesh('bucket_pour_spout', spoutGeo, matBucket);
  spoutMesh.position.set(0, L.yBucketTop - 0.010 * S, L.bucketD * 0.5 + 0.004 * S);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Front drain plug & LED caution beacon strip
  const rPlug = 0.020 * S;
  const plugGeo = makeLatheProfile([
    [0, 0], [rPlug * 1.15, 0], [rPlug * 1.15, 0.014 * S],
    [rPlug * 0.85, 0.018 * S], [rPlug * 0.85, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const plugMesh = makeMesh('bucket_drain_plug', plugGeo, matBumper);
  plugMesh.rotation.x = Math.PI * 0.5;
  plugMesh.position.set(-L.bucketW * 0.24, L.yBucketBot + 0.088 * S, L.bucketD * 0.5 - 0.010 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  const beaconBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW * 0.44, 0.026 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const beaconBezel = makeMesh('caution_beacon_bezel', beaconBezelGeo, matSteel);
  beaconBezel.position.set(0, L.yBucketBot + 0.022 * S, L.bucketD * 0.5 + 0.016 * S);
  animGroup.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconBarGeo = makeRoundedBox(L.bucketW * 0.38, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const beaconBar = markNamedPart(makeMesh('caution_beacon_strip', beaconBarGeo, matBeacon, false));
  beaconBar.position.set(0, L.yBucketBot + 0.022 * S, L.bucketD * 0.5 + 0.023 * S);
  animGroup.add(beaconBar);
  beaconBarGeo.dispose();

  // Rear lift handle bar on -Z face (for back_34 visual richness)
  const rearBarPts = [
    [-L.bucketW * 0.26, L.yBucketBot + 0.14 * S, -L.bucketD * 0.5 + 0.010 * S],
    [-L.bucketW * 0.26, L.yBucketBot + 0.14 * S, -L.bucketD * 0.5 - 0.036 * S],
    [L.bucketW * 0.26, L.yBucketBot + 0.14 * S, -L.bucketD * 0.5 - 0.036 * S],
    [L.bucketW * 0.26, L.yBucketBot + 0.14 * S, -L.bucketD * 0.5 + 0.010 * S]
  ];
  const rearBarGeo = makeTaperedTube(rearBarPts, 0.011 * S, 16, 8, { capEnds: true });
  const rearBar = makeMesh('bucket_rear_grab_bar', rearBarGeo, matSteel);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  // Side wire bail carry lugs (+/-X)
  const bossGeo = makeRoundedBox(0.022 * S, 0.034 * S, 0.044 * S, 0.007 * S, 1, 2.5);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const boss = makeMesh(`bucket_bail_boss_${tag}`, bossGeo, matBumper);
    boss.position.set(sx * (L.bucketW * 0.5 + 0.002 * S), L.yBucketTop - 0.068 * S, 0.04 * S);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // 2. Soapy Water & Foam Bubbles Inside Basin
  const innerW = L.bucketW - L.wallT * 2.0 - 0.008 * S;
  const innerD = L.bucketD - L.wallT * 2.0 - 0.008 * S;
  const yWater = L.yBucketBot + L.bucketH * 0.58;
  const waterGeo = makeRoundedBox(innerW, 0.022 * S, innerD, 0.006 * S, 1, 2.2);
  const waterMesh = markNamedPart(makeMesh('bucket_soapy_water', waterGeo, matWater, false));
  waterMesh.position.set(0, yWater, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const sudSpecs = [
    [1, -0.07, 0.11, 0.038],
    [2, 0.08, 0.08, 0.032],
    [3, -0.02, 0.16, 0.026],
    [4, 0.05, 0.15, 0.022]
  ];
  for (const [si, sx, sz, sr] of sudSpecs) {
    const sudGeo = makeSmoothBlob(sr * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.1, seed: si * 13
    });
    const sud = makeMesh(`water_soap_suds_${si}`, sudGeo, matFoam, false);
    sud.position.set(sx * S, yWater + 0.010 * S, sz * S);
    animGroup.add(sud);
    sudGeo.dispose();
  }

  // 3. Four Swivel Caster Wheel Assemblies (Grounded flat on y = 0)
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.86, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.86, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.58],
    [L.rWheel * 0.42, -L.wheelW * 0.58],
    [L.rWheel * 0.42, L.wheelW * 0.58],
    [0, L.wheelW * 0.58]
  ], 12);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.014 * S, 0.058 * S, 0.004 * S, 1, 2.6));

  const casterOffX = L.bucketW * 0.5 - 0.058 * S;
  const casterOffZ = L.bucketD * 0.5 - 0.068 * S;
  for (const [tx, sx] of [['l', 1], ['r', -1]]) {
    for (const [tz, sz] of [['f', 1], ['b', -1]]) {
      const cx = sx * casterOffX;
      const cz = sz * casterOffZ;
      const tag = `${tx}_${tz}`;

      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matSteel);
      plate.position.set(cx, L.yDeckBot + 0.004 * S, cz);
      animGroup.add(plate);

      const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);

      const forkHalf = L.wheelW * 0.5 + 0.007 * S;
      for (const [fsTag, fs] of [['i', -1], ['o', 1]]) {
        makeStrutBetween(
          `caster_fork_${tag}_${fsTag}`,
          [cx + fs * forkHalf, L.rWheel, cz],
          [cx + fs * (forkHalf * 0.72), L.yDeckBot + 0.008 * S, cz - sz * 0.008 * S],
          [0.007 * S, 0.008 * S],
          matSteel,
          { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
  }
  wheelGeo.dispose();
  hubGeo.dispose();
  plateGeo.dispose();

  // 4. High-Contrast "CAUTION WET FLOOR" Canvas Decals (Front + Both Sides)
  const matFrontCaution = makeCanvasDecal('mat_caution_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2229';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 8);
      ctx2d.lineTo(x + 14, 8);
      ctx2d.lineTo(x + 2, 24);
      ctx2d.lineTo(x - 12, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, 34);
    ctx2d.lineTo(w * 0.34, h - 22);
    ctx2d.lineTo(w * 0.10, h - 22);
    ctx2d.closePath();
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fill();
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.22, h * 0.65, 36);

    ctx2d.fillStyle = '#1E2229';
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('CAUTION', w * 0.39, h * 0.48, w * 0.54);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('WET FLOOR', w * 0.39, h * 0.74, w * 0.54);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.05 });

  mountSurfaceDecal('bucket_front_caution_decal', bucketMesh, matFrontCaution, [L.bucketW * 0.70, L.bucketH * 0.42], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSideGauge = makeCanvasDecal('mat_caution_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WET FLOOR', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('MAX 32L · CAUTION', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.04 });

  for (const [tag, face] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`bucket_side_decal_${tag}`, bucketMesh, matSideGauge, [L.bucketD * 0.56, L.bucketH * 0.36], {
      face,
      offsetUV: [0, -0.012 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Rear Down-Press Wringer Hopper & Mounting Clamps
  const wringerGeo = makeRecessedPanel(
    L.wringerW, L.wringerH, L.wringerD, 0.026 * S, L.wringerH * 0.80, 0.016 * S, { upAxis: '+y' }
  );
  const wringerMesh = markNamedPart(makeMesh('wringer_housing', wringerGeo, matWringer));
  wringerMesh.position.set(0, L.yWringerBot + L.wringerH * 0.5, L.wringerZ);
  animGroup.add(wringerMesh);
  wringerGeo.dispose();

  // Over-rim saddle clamps locking wringer onto bucket walls
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.095 * S, 0.008 * S, 1, 2.4));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const clampMesh = makeMesh(`wringer_rim_clamp_${tag}`, clampGeo, matBumper);
    clampMesh.position.set(sx * (L.bucketW * 0.5 + 0.002 * S), L.yBucketTop - 0.008 * S, L.wringerZ);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // Molded rear structural ribs on wringer back (-Z) for crisp back_34 silhouette
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.wringerH * 0.76, 0.020 * S, 0.005 * S, 1, 2.5));
  for (const [ri, rx] of [[1, -L.wringerW * 0.28], [2, 0], [3, L.wringerW * 0.28]]) {
    const rib = makeMesh(`wringer_rear_rib_${ri}`, ribGeo, matBumper);
    rib.position.set(rx, L.yWringerBot + L.wringerH * 0.48, L.wringerZ - L.wringerD * 0.5 - 0.006 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Front splash guard lip & molded mop-handle clip on wringer front rim
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  const mopClip = makeMesh('wringer_mop_clip', clipGeo, matAccent);
  mopClip.position.set(0.055 * S, L.yWringerTop - 0.010 * S, L.wringerZ + L.wringerD * 0.5 + 0.006 * S);
  animGroup.add(mopClip);
  clipGeo.dispose();

  // 6. Articulated Wringer Lever (lever_pivot — Zeroed Rest Pose, +X forward press)
  const leverPivotPos = [-L.wringerW * 0.5 - 0.020 * S, L.yWringerBot + L.wringerH * 0.56, L.wringerZ];
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, leverPivotPos, {
    role: 'wringer_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: wringerPress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [wringerPress * 1.15, 0, 0] });

  const rBoss = 0.026 * S;
  const leverBossGeo = makeLatheProfile([
    [0, -0.022 * S], [rBoss, -0.022 * S], [rBoss, 0.018 * S],
    [rBoss * 0.65, 0.022 * S], [rBoss * 0.65, 0.046 * S], [0, 0.046 * S]
  ], 14);
  const leverBoss = makeMesh('wringer_lever_boss', leverBossGeo, matSteel);
  leverBoss.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverBoss);
  leverBossGeo.dispose();

  const leverPts = [
    [-0.004 * S, 0, 0],
    [-0.026 * S, 0.055 * S, -0.012 * S],
    [-0.036 * S, 0.24 * S, -0.024 * S],
    [-0.036 * S, 0.34 * S, -0.024 * S]
  ];
  const leverShaftGeo = makeTaperedTube(leverPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.010 * S], 16, 10, { capEnds: true });
  const leverShaft = markNamedPart(makeMesh('wringer_lever_shaft', leverShaftGeo, matSteel));
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const rGrip = 0.019 * S;
  const gripGeo = makeLatheProfile([
    [0, 0], [rGrip * 0.85, 0], [rGrip, 0.016 * S],
    [rGrip * 1.06, 0.065 * S], [rGrip * 0.96, 0.115 * S],
    [rGrip * 0.72, 0.132 * S], [0, 0.136 * S]
  ], 14);
  const leverGrip = markNamedPart(makeMesh('wringer_lever_grip', gripGeo, matAccent));
  leverGrip.position.set(-0.036 * S, 0.315 * S, -0.024 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 7. Articulated Internal Wringer Press Plate (press_plate_pivot — Zeroed Rest Pose)
  const platePivotPos = [0, L.yWringerBot + L.wringerH * 0.34, L.wringerZ - L.wringerD * 0.26];
  const pressPlatePivot = markNamedPart(mountPivotAtLocal('press_plate_pivot', animGroup, platePivotPos, {
    role: 'wringer_press_plate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 36] },
    defaultOpenRatio: wringerPress
  }));
  const pressOffset = makeOffsetGroup(pressPlatePivot, 'press_plate_offset', { rot: [wringerPress * 0.52, 0, 0] });

  const plateW = L.wringerW - 0.068 * S;
  const plateH = L.wringerH * 0.62;
  const pressGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.018 * S, 0.006 * S, 1, 2.4));
  const pressMesh = markNamedPart(makeMesh('wringer_press_plate', pressGeo, matSteel));
  pressMesh.position.set(0, plateH * 0.44, 0.012 * S);
  pressOffset.add(pressMesh);
  pressGeo.dispose();

  // 8. Optional Standing String Mop (Nested cleanly inside wringer & leaning against clip)
  if (L.hasMop) {
    const mopGroup = makeGroup('janitor_mop_assembly');
    mopGroup.position.set(0.055 * S, L.yWringerBot + 0.052 * S, L.wringerZ + 0.035 * S);
    mopGroup.rotation.set(0.11, 0, -0.05);
    animGroup.add(mopGroup);

    const mopCoreGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 12, hSeg: 9, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.82, scaleZ: 0.96, seed: 29
    });
    const mopCore = markNamedPart(makeMesh('mop_cotton_core', mopCoreGeo, matCotton));
    mopCore.position.set(0, 0.052 * S, 0);
    mopGroup.add(mopCore);
    mopCoreGeo.dispose();

    for (let si = 0; si < 6; si++) {
      const ang = (si / 6) * Math.PI * 2.0 + 0.25;
      const sx = Math.cos(ang);
      const sz = Math.sin(ang);
      const strandPts = [
        [sx * 0.020 * S, 0.105 * S, sz * 0.020 * S],
        [sx * 0.066 * S, 0.064 * S, sz * 0.062 * S],
        [sx * 0.056 * S, 0.016 * S, sz * 0.052 * S],
        [sx * 0.018 * S, 0.008 * S, sz * 0.018 * S]
      ];
      const strandGeo = makeTaperedTube(strandPts, [0.014 * S, 0.018 * S, 0.016 * S, 0.012 * S], 10, 7, { capEnds: true });
      const strand = makeMesh(`mop_cotton_strand_${si + 1}`, strandGeo, matCotton);
      mopGroup.add(strand);
      strandGeo.dispose();
    }

    const clampHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.034 * S, 0.036 * S, 0.009 * S, 1, 2.4));
    const clampHead = markNamedPart(makeMesh('mop_jaw_clamp', clampHeadGeo, matAccent));
    clampHead.position.set(0, 0.118 * S, 0);
    mopGroup.add(clampHead);
    clampHeadGeo.dispose();

    const rPole = 0.0135 * S;
    const poleLen = 1.08 * S;
    const poleGeo = makeLatheProfile([
      [0, 0], [rPole * 1.35, 0], [rPole * 1.35, 0.038 * S],
      [rPole, 0.044 * S], [rPole, poleLen], [0, poleLen]
    ], 12);
    const poleMesh = markNamedPart(makeMesh('mop_handle_pole', poleGeo, matPole));
    poleMesh.position.set(0, 0.128 * S, 0);
    mopGroup.add(poleMesh);
    poleGeo.dispose();

    const rCap = 0.018 * S;
    const capGeo = makeLatheProfile([
      [0, 0], [rCap * 0.92, 0], [rCap, 0.018 * S],
      [rCap, 0.115 * S], [rCap * 0.78, 0.132 * S], [0, 0.136 * S]
    ], 12);
    const capMesh = makeMesh('mop_handle_cap', capGeo, matAccent);
    capMesh.position.set(0, 0.128 * S + poleLen - 0.020 * S, 0);
    mopGroup.add(capMesh);
    capGeo.dispose();

    const loopMesh = makeMesh('mop_hang_loop', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 12), matSteel);
    loopMesh.position.set(0, 0.128 * S + poleLen + 0.125 * S, 0);
    mopGroup.add(loopMesh);
  }

  // 9. Optional Clip-On Side Utility Caddy (Macro Asymmetry on +X Rim)
  if (L.hasCaddy) {
    const caddyW = 0.105 * S;
    const caddyH = 0.125 * S;
    const caddyD = 0.215 * S;
    const caddyX = L.bucketW * 0.5 + caddyW * 0.5 + 0.016 * S;
    const caddyY = L.yBucketTop - caddyH * 0.44;
    const caddyZ = 0.055 * S;

    const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.013 * S, caddyH * 0.80, 0.010 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('side_utility_caddy', caddyGeo, matWringer));
    caddyMesh.position.set(caddyX, caddyY, caddyZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.5));
    for (const [hi, hz] of [[1, caddyZ - 0.062 * S], [2, caddyZ + 0.062 * S]]) {
      const hook = makeMesh(`caddy_rim_hook_${hi}`, hookGeo, matBumper);
      hook.position.set(L.bucketW * 0.5 + 0.012 * S, L.yBucketTop + 0.006 * S, hz);
      animGroup.add(hook);
    }
    hookGeo.dispose();

    // Disinfectant trigger spray bottle inside caddy
    const rBottle = 0.032 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle, 0.115 * S],
      [rBottle * 0.55, 0.152 * S], [rBottle * 0.42, 0.175 * S], [0, 0.175 * S]
    ], 14);
    const bottleMesh = markNamedPart(makeMesh('caddy_spray_bottle', bottleGeo, matBottle));
    bottleMesh.position.set(caddyX, caddyY - caddyH * 0.30, caddyZ - 0.044 * S);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const headPts = [
      [-0.016 * S, 0], [0.036 * S, 0.008 * S], [0.038 * S, 0.028 * S],
      [-0.018 * S, 0.032 * S], [-0.024 * S, 0.014 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, 0.022 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const sprayHead = makeMesh('caddy_spray_nozzle', headGeo, matFoam);
    sprayHead.position.set(caddyX, caddyY - caddyH * 0.30 + 0.170 * S, caddyZ - 0.044 * S);
    animGroup.add(sprayHead);
    headGeo.dispose();

    // Cellulose yellow sponge tucked next to spray bottle with subtle organic tilt
    const spongeGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.068 * S, 0.012 * S, 2, 2.2);
    const spongeMesh = markNamedPart(makeMesh('caddy_sponge', spongeGeo, matSponge));
    spongeMesh.position.set(caddyX, caddyY - caddyH * 0.30 + 0.048 * S, caddyZ + 0.044 * S);
    spongeMesh.rotation.set((rand() - 0.5) * 0.06, 0.08, -0.05);
    animGroup.add(spongeMesh);
    spongeGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, yWater + 0.02 * S, L.bucketD * 0.18], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.yWringerTop, L.wringerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bucketW * 0.5 + 0.065 * S, L.yBucketTop - 0.02 * S, 0.055 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([bucketMesh, bumperMesh], {
    name: 'col_bucket_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wringerMesh, {
    name: 'col_wringer_unit',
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