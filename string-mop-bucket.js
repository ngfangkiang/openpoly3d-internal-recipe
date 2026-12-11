// Asset: string_mop_bucket | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Commercial rolling string mop bucket with down-press wringer lever, casters, caution decal, and optional cotton string mop.

export const meta = {
  id: 'string_mop_bucket',
  name: 'String Mop Bucket',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'interactive_lever', 'janitorial_prop', 'customizable_colorway'],
  sceneTags: ['janitor', 'cleaning', 'mop', 'bucket', 'school', 'campus', 'utility', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside soapy water basin for mop immersion or suds VFX',
    slot_1: 'Side rim clip bracket for attaching a mop pole or cleaning tool',
    top_stack: 'Upper wringer hopper rim for small bottles or sponge caddies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'clinical_blue', 'utility_red']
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
      max: 0.52,
      step: 0.02
    },
    hasStringMop: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Safety Yellow Mop Bucket',
      values: { colorway: 'safety_yellow', accentColor: '', bucketWidth: 0.42, hasStringMop: true, wringerPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinical Bucket',
      values: { colorway: 'clinical_blue', accentColor: '', bucketWidth: 0.34, hasStringMop: false, wringerPress: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy-Duty Hallway Rig',
      values: { colorway: 'safety_yellow', accentColor: '', bucketWidth: 0.52, hasStringMop: true, wringerPress: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Utility Bucket',
      values: { colorway: 'utility_red', accentColor: '#FF9E2C', bucketWidth: 0.44, hasStringMop: true, wringerPress: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Wringer Cart',
      values: { colorway: 'clinical_blue', accentColor: '#00E5FF', bucketWidth: 0.48, hasStringMop: false, wringerPress: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wet_floor_caution_sign',
    'janitor_utility_cart',
    'push_broom_stand',
    'wall_supply_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'clinical_blue', 'utility_red'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketWidth = clamp(options.bucketWidth, 0.34, 0.52, 0.42);
  const hasStringMop = options.hasStringMop !== undefined ? Boolean(options.hasStringMop) : true;
  const wringerPress = clamp(options.wringerPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketWidth, hasStringMop, wringerPress, nightMode, scale: scaleVal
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
      body: '#E8B724',
      wringer: '#D6A118',
      trim: '#353C45',
      rubber: '#262B31',
      steel: '#B8C4D0',
      water: '#68B8CC',
      wood: '#A67546',
      yarn: '#EDE5D4',
      accent: '#FF6B2B'
    },
    clinical_blue: {
      body: '#2F6FD6',
      wringer: '#245AB5',
      trim: '#38414D',
      rubber: '#252B33',
      steel: '#C2CDD8',
      water: '#78C7D9',
      wood: '#B08556',
      yarn: '#F2EFE8',
      accent: '#00E5FF'
    },
    utility_red: {
      body: '#C93B4B',
      wringer: '#A82E3C',
      trim: '#363C44',
      rubber: '#24292F',
      steel: '#B6C2CE',
      water: '#6EB4C4',
      wood: '#9C6B3F',
      yarn: '#EBE3D2',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rCaster = 0.032 * S;
  const casterForkH = 0.044 * S;
  const baseBotY = rCaster + casterForkH;
  const skirtH = 0.052 * S;
  const tubW = bucketWidth * S;
  const tubD = Math.max(0.46, bucketWidth * 1.24) * S;
  const tubH = 0.36 * S;
  const wallThick = 0.032 * S;
  const tubCenterY = baseBotY + skirtH * 0.65 + tubH * 0.5;
  const tubTopY = tubCenterY + tubH * 0.5;
  const waterY = tubCenterY + tubH * 0.14;

  const wringerW = tubW * 0.78;
  const wringerD = tubD * 0.42;
  const wringerH = 0.27 * S;
  const wringerZ = -tubD * 0.5 + wringerD * 0.5 + 0.012 * S;
  const wringerBaseY = tubTopY - 0.024 * S;
  const wringerCenterY = wringerBaseY + wringerH * 0.5;
  const wringerTopY = wringerBaseY + wringerH;

  const leverPivotX = wringerW * 0.5 + 0.014 * S;
  const leverPivotY = wringerBaseY + wringerH * 0.48;
  const leverPivotZ = wringerZ + wringerD * 0.06;

  const casterX = tubW * 0.5 - 0.062 * S;
  const casterZ = tubD * 0.5 - 0.068 * S;
  const rPole = 0.015 * S;
  const mopLen = 1.24 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rCaster, casterForkH, baseBotY, skirtH,
    tubW, tubD, tubH, wallThick, tubCenterY, tubTopY, waterY,
    wringerW, wringerD, wringerH, wringerZ, wringerBaseY, wringerCenterY, wringerTopY,
    leverPivotX, leverPivotY, leverPivotZ,
    casterX, casterZ, rPole, mopLen, smooth, hasStringMop
  });

  const matBody = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matWringer = makeMat('mat_bucket_wringer', 'primary_surface', {
    color: pal.wringer, roughness: 0.45, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bucket_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.06
  });
  const matRubber = makeMat('mat_bucket_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_bucket_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_bucket_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14
  });
  const matSuds = makeMat('mat_bucket_suds', 'cloth_accent', {
    color: '#F5FAFC', roughness: 0.68, metalness: 0.0
  });
  const matWood = makeMat('mat_mop_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matYarn = makeMat('mat_mop_yarn', 'cloth_accent', {
    color: pal.yarn, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_bucket_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.14,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bucket_body) matByName.mat_bucket_body.color.set(p.body);
    if (matByName.mat_bucket_wringer) matByName.mat_bucket_wringer.color.set(p.wringer);
    if (matByName.mat_bucket_trim) matByName.mat_bucket_trim.color.set(p.trim);
    if (matByName.mat_bucket_rubber) matByName.mat_bucket_rubber.color.set(p.rubber);
    if (matByName.mat_bucket_steel) matByName.mat_bucket_steel.color.set(p.steel);
    if (matByName.mat_bucket_water) matByName.mat_bucket_water.color.set(p.water);
    if (matByName.mat_mop_wood) matByName.mat_mop_wood.color.set(p.wood);
    if (matByName.mat_mop_yarn) matByName.mat_mop_yarn.color.set(p.yarn);
    if (matByName.mat_bucket_beacon) {
      matByName.mat_bucket_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bucket_beacon, bHex, 0.14);
      setNightEmissive(matByName.mat_bucket_beacon, bHex, 1.35);
    }
  });

  // 1. Undercarriage Skirt & 4 Swivel Casters
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubW * 0.94, L.skirtH, L.tubD * 0.94, 0.016 * S, 2, L.smooth, 1.04));
  const skirtMesh = markNamedPart(makeMesh('bucket_chassis_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.baseBotY + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const wheelProf = [
    [0, -0.012 * S], [L.rCaster * 0.85, -0.012 * S], [L.rCaster, -0.008 * S],
    [L.rCaster, 0.008 * S], [L.rCaster * 0.85, 0.012 * S], [0, 0.012 * S]
  ];
  const casterTireGeo = makeLatheProfile(wheelProf, lodSeg(14, 10));
  const hubProf = [
    [0, -0.014 * S], [L.rCaster * 0.48, -0.014 * S], [L.rCaster * 0.48, 0.014 * S], [0, 0.014 * S]
  ];
  const casterHubGeo = makeLatheProfile(hubProf, lodSeg(10, 8));
  const forkTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  const forkCheekGeo = makeRoundedBox(0.007 * S, L.casterForkH + 0.014 * S, 0.028 * S, 0.002 * S, 1, 2.5);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.056 * S, 0.014 * S, 2, 2.2));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * L.casterX;
      const cz = sz * L.casterZ;

      const tire = markNamedPart(makeMesh(`caster_wheel_${tag}`, casterTireGeo, matRubber));
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(cx, L.rCaster, cz);
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, casterHubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rCaster, cz);
      animGroup.add(hub);

      const forkTop = makeMesh(`caster_plate_${tag}`, forkTopGeo, matSteel);
      forkTop.position.set(cx, L.baseBotY + 0.004 * S, cz);
      animGroup.add(forkTop);

      for (const side of [-1, 1]) {
        const cheek = makeMesh(`caster_fork_${tag}_${side > 0 ? 'o' : 'i'}`, forkCheekGeo, matSteel);
        cheek.position.set(cx + side * 0.016 * S, L.rCaster + L.casterForkH * 0.52, cz);
        animGroup.add(cheek);
      }

      const bumper = makeMesh(`corner_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.tubW * 0.47), L.baseBotY + L.skirtH * 0.52, sz * (L.tubD * 0.47));
      animGroup.add(bumper);
    }
  }
  casterTireGeo.dispose(); casterHubGeo.dispose(); forkTopGeo.dispose(); forkCheekGeo.dispose(); bumperGeo.dispose();

  // 2. Main Hollow Tapered Bucket Tub & Molded Rim
  const tubGeo = makeRecessedPanel(L.tubW, L.tubH, L.tubD, L.wallThick, L.tubH * 0.78, 0.018 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('bucket_tub_body', tubGeo, matBody));
  tubMesh.position.set(0, L.tubCenterY, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubW + 0.028 * S, 0.032 * S, 0.044 * S, 0.010 * S, 2, L.smooth));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.028 * S, L.tubD - 0.046 * S, 0.009 * S, 2, L.smooth));
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`bucket_rim_${sz > 0 ? 'front' : 'back'}`, rimFBGeo, matBody);
    rimFB.position.set(0, L.tubTopY + 0.004 * S, sz * (L.tubD * 0.5 - 0.014 * S));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimLR = makeMesh(`bucket_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matBody);
    rimLR.position.set(sx * (L.tubW * 0.5 - 0.014 * S), L.tubTopY + 0.002 * S, 0);
    animGroup.add(rimLR);
  }
  rimFBGeo.dispose(); rimLRGeo.dispose();

  // Front Pouring Spout Beak (+Z)
  const spoutPts = [
    [-0.075 * S, 0], [0.075 * S, 0], [0.042 * S, 0.048 * S], [-0.042 * S, 0.048 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const spoutMesh = markNamedPart(makeMesh('bucket_pour_spout', spoutGeo, matBody));
  spoutMesh.rotation.y = Math.PI;
  spoutMesh.position.set(0, L.tubTopY + 0.006 * S, L.tubD * 0.5 + 0.004 * S);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Side Reinforcing Ribs & Bail Handle
  const ribGeo = makeRoundedBox(0.018 * S, L.tubH * 0.72, 0.024 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const [ri, rz] of [[-L.tubD * 0.24], [0], [L.tubD * 0.24]].map((v, i) => [i, v[0]])) {
      const rib = makeMesh(`bucket_side_rib_${sx > 0 ? 'l' : 'r'}_${ri}`, ribGeo, matWringer);
      rib.position.set(sx * (L.tubW * 0.5 + 0.002 * S), L.tubCenterY - 0.01 * S, rz);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const bossGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`bail_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matTrim);
    boss.position.set(sx * (L.tubW * 0.5 + 0.008 * S), L.tubTopY - 0.036 * S, 0.02 * S);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const bailPts = [
    [-L.tubW * 0.5 - 0.014 * S, L.tubTopY - 0.036 * S, 0.02 * S],
    [-L.tubW * 0.5 - 0.022 * S, L.tubTopY - 0.095 * S, L.tubD * 0.28],
    [-L.tubW * 0.36, L.tubTopY - 0.145 * S, L.tubD * 0.5 + 0.028 * S],
    [0, L.tubTopY - 0.155 * S, L.tubD * 0.5 + 0.036 * S],
    [L.tubW * 0.36, L.tubTopY - 0.145 * S, L.tubD * 0.5 + 0.028 * S],
    [L.tubW * 0.5 + 0.022 * S, L.tubTopY - 0.095 * S, L.tubD * 0.28],
    [L.tubW * 0.5 + 0.014 * S, L.tubTopY - 0.036 * S, 0.02 * S]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, lodSeg(20, 12), lodSeg(8, 6));
  const bailMesh = markNamedPart(makeMesh('bucket_bail_handle', bailGeo, matSteel));
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const bailGripGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.009 * S, 2, 2.2);
  const bailGrip = makeMesh('bucket_bail_grip', bailGripGeo, matRubber);
  bailGrip.position.set(0, L.tubTopY - 0.155 * S, L.tubD * 0.5 + 0.036 * S);
  animGroup.add(bailGrip);
  bailGripGeo.dispose();

  // Rear Service Panel, Drain Valve & Bottle Caddy (-Z Back-3/4 Polish)
  const rearCaddyGeo = makeRecessedPanel(L.tubW * 0.56, 0.12 * S, 0.056 * S, 0.014 * S, 0.08 * S, 0.008 * S, { upAxis: '+y' });
  const rearCaddy = markNamedPart(makeMesh('bucket_rear_caddy', rearCaddyGeo, matTrim));
  rearCaddy.position.set(0, L.tubCenterY + 0.035 * S, -L.tubD * 0.5 - 0.022 * S);
  animGroup.add(rearCaddy);
  rearCaddyGeo.dispose();

  const drainProf = [
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
  ];
  const drainGeo = makeLatheProfile(drainProf, lodSeg(12, 8));
  const drainPlug = markNamedPart(makeMesh('bucket_rear_drain_plug', drainGeo, matRubber));
  drainPlug.rotation.x = -Math.PI * 0.5;
  drainPlug.position.set(-L.tubW * 0.24, L.baseBotY + L.skirtH + 0.048 * S, -L.tubD * 0.5 + 0.004 * S);
  animGroup.add(drainPlug);
  drainGeo.dispose();

  // 3. Soapy Water Basin & Foam Suds
  const waterGeo = makeRoundedBox(L.tubW - L.wallThick * 2 - 0.010 * S, 0.036 * S, L.tubD - L.wallThick * 2 - 0.010 * S, 0.008 * S, 1, 2.2);
  const waterMesh = markNamedPart(makeMesh('bucket_soapy_water', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const sudSpecs = [
    [-0.08, 0.08, 0.036], [0.09, 0.11, 0.032], [0.01, 0.14, 0.040],
    [-0.10, -0.02, 0.028], [0.08, 0.02, 0.030]
  ];
  for (const [si, [sx, sz, sr]] of sudSpecs.entries()) {
    const sGeo = makeSmoothBlob(sr * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.15, seed: 11 + si * 7 });
    const sud = makeMesh(`soap_suds_${si + 1}`, sGeo, matSuds, false);
    sud.position.set(sx * S, L.waterY + 0.016 * S, sz * S);
    animGroup.add(sud);
    sGeo.dispose();
  }

  // 4. Down-Press Wringer Hopper (Mounted on Rear Rim)
  const wringerGeo = makeRecessedPanel(L.wringerW, L.wringerH, L.wringerD, 0.024 * S, L.wringerH * 0.78, 0.014 * S, { upAxis: '+y' });
  const wringerMesh = markNamedPart(makeMesh('wringer_hopper_body', wringerGeo, matWringer));
  wringerMesh.position.set(0, L.wringerCenterY, L.wringerZ);
  animGroup.add(wringerMesh);
  wringerGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.056 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const clampBracket = makeMesh(`wringer_rim_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matTrim);
    clampBracket.position.set(sx * (L.wringerW * 0.5 - 0.004 * S), L.tubTopY - 0.002 * S, L.wringerZ);
    animGroup.add(clampBracket);
  }
  clampGeo.dispose();

  // Front Drain Louvers on Wringer Hopper
  const louverGeo = makeRoundedBox(L.wringerW * 0.62, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`wringer_drain_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.wringerBaseY + 0.055 * S + li * 0.036 * S, L.wringerZ + L.wringerD * 0.5 + 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Localized Safety Beacon Strip on Rear Wringer Crest (<= 10% accent rule)
  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wringerW * 0.42, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const beaconHousing = makeMesh('wringer_beacon_housing', beaconHousingGeo, matTrim);
  beaconHousing.position.set(0, L.wringerTopY - 0.032 * S, L.wringerZ - L.wringerD * 0.5 - 0.008 * S);
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconStripGeo = makeRoundedBox(L.wringerW * 0.34, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const beaconStrip = markNamedPart(makeMesh('wringer_safety_beacon', beaconStripGeo, matBeacon, false));
  beaconStrip.position.set(0, L.wringerTopY - 0.032 * S, L.wringerZ - L.wringerD * 0.5 - 0.018 * S);
  animGroup.add(beaconStrip);
  beaconStripGeo.dispose();

  // Side Mop Pole Clip Bracket (+X rim)
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.4));
  const sideClip = markNamedPart(makeMesh('mop_handle_clip', clipGeo, matTrim));
  sideClip.position.set(L.wringerW * 0.5 + 0.012 * S, L.wringerTopY - 0.045 * S, L.wringerZ + L.wringerD * 0.32);
  animGroup.add(sideClip);
  clipGeo.dispose();

  // 5. Articulated Wringer Lever & Internal Squeeze Jaw (hinge_mechanism)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'wringer_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: wringerPress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [wringerPress * 1.15, 0, 0] });

  // Horizontal Trunnion Axle across Wringer Hopper
  makeStrutBetween('wringer_axle_shaft', [-L.wringerW - 0.028 * S, 0, 0], [0.018 * S, 0, 0], 0.011 * S, matSteel, {
    embed: 0.004 * S, radialSeg: lodSeg(10, 6), parent: leverOffset
  });

  // Pivot Collar Boss
  const collarGeo = makeRoundedBox(0.026 * S, 0.048 * S, 0.048 * S, 0.010 * S, 1, 2.4);
  const pivotCollar = makeMesh('wringer_lever_collar', collarGeo, matTrim);
  pivotCollar.position.set(0.008 * S, 0, 0);
  leverOffset.add(pivotCollar);
  collarGeo.dispose();

  // Swept Tubular Steel Lever Arm
  const leverArmPts = [
    [0.014 * S, 0, 0],
    [0.026 * S, 0.14 * S, -0.025 * S],
    [0.030 * S, 0.30 * S, -0.055 * S],
    [0.026 * S, 0.42 * S, -0.082 * S]
  ];
  const leverArmGeo = makeTaperedTube(leverArmPts, 0.0125 * S, lodSeg(14, 10), lodSeg(10, 6));
  const leverArmMesh = markNamedPart(makeMesh('wringer_lever_arm', leverArmGeo, matSteel));
  leverOffset.add(leverArmMesh);
  leverArmGeo.dispose();

  // Chunky Ergonomic Vinyl/Rubber Lever Grip (High-Contrast Affordance)
  const gripProf = [
    [0, 0], [0.017 * S, 0.006 * S], [0.022 * S, 0.025 * S],
    [0.020 * S, 0.075 * S], [0.023 * S, 0.115 * S], [0.018 * S, 0.135 * S], [0, 0.142 * S]
  ];
  const gripGeo = makeLatheProfile(gripProf, lodSeg(14, 10));
  const leverGrip = markNamedPart(makeMesh('wringer_lever_grip', gripGeo, matRubber));
  leverGrip.position.set(0.026 * S, 0.405 * S, -0.078 * S);
  leverGrip.rotation.x = -0.22;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const gripCapGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.036 * S, 0.006 * S, 1, 2.2);
  const gripCap = makeMesh('wringer_grip_accent_cap', gripCapGeo, matBeacon, false);
  gripCap.position.set(0.026 * S, 0.542 * S, -0.108 * S);
  gripCap.rotation.x = -0.22;
  leverOffset.add(gripCap);
  gripCapGeo.dispose();

  // Internal Wringer Press Jaw Paddle (moves inside hopper cavity)
  const jawW = L.wringerW - 0.068 * S;
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(jawW, L.wringerH * 0.56, 0.024 * S, 0.006 * S, 1, 2.5));
  const jawMesh = markNamedPart(makeMesh('wringer_press_jaw', jawGeo, matTrim));
  jawMesh.position.set(-L.leverPivotX, 0.028 * S, -L.wringerD * 0.18);
  jawMesh.rotation.x = 0.16;
  leverOffset.add(jawMesh);
  jawGeo.dispose();

  // 6. Optional Standing String Mop (Structure Knob)
  if (L.hasStringMop) {
    const mopGroup = makeGroup('string_mop_assembly');
    mopGroup.position.set(0.02 * S, L.waterY - 0.012 * S, L.tubD * 0.16);
    mopGroup.rotation.set(-0.14, 0.08, -0.11);
    animGroup.add(mopGroup);

    const poleProf = [
      [0, 0], [L.rPole, 0], [L.rPole * 0.96, L.mopLen * 0.65],
      [L.rPole * 0.92, L.mopLen], [0, L.mopLen]
    ];
    const poleGeo = makeLatheProfile(poleProf, lodSeg(12, 8));
    const poleMesh = markNamedPart(makeMesh('mop_wooden_pole', poleGeo, matWood));
    poleMesh.position.set(0, 0.045 * S, 0);
    mopGroup.add(poleMesh);
    poleGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.036 * S, 0.012 * S, 2, 2.2));
    const endCap = makeMesh('mop_handle_endcap', endCapGeo, matBody);
    endCap.position.set(0, L.mopLen + 0.042 * S, 0);
    mopGroup.add(endCap);
    endCapGeo.dispose();

    const hangRing = makeMesh('mop_hang_loop', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12), matTrim);
    hangRing.position.set(0, L.mopLen + 0.084 * S, 0);
    mopGroup.add(hangRing);

    const clampHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.056 * S, 0.044 * S, 0.010 * S, 2, 2.4));
    const clampHead = markNamedPart(makeMesh('mop_jaw_clamp', clampHeadGeo, matTrim));
    clampHead.position.set(0, 0.048 * S, 0);
    mopGroup.add(clampHead);
    clampHeadGeo.dispose();

    const collarRingGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.044 * S, 0.008 * S, 1, 2.4);
    const collarRing = makeMesh('mop_ferrule_collar', collarRingGeo, matSteel);
    collarRing.position.set(0, 0.086 * S, 0);
    mopGroup.add(collarRing);
    collarRingGeo.dispose();

    // Multi-strand Cotton String Mop Yarn Tassels
    const strandCount = 12;
    for (let i = 0; i < strandCount; i++) {
      const ang = (i / strandCount) * Math.PI * 2 + (rand() - 0.5) * 0.18;
      const spreadR = (0.042 + (i % 3) * 0.016) * S;
      const dropY = -(0.052 + (i % 2) * 0.016) * S;
      const pts = [
        [Math.cos(ang) * 0.014 * S, 0.032 * S, Math.sin(ang) * 0.010 * S],
        [Math.cos(ang) * spreadR * 0.65, -0.012 * S, Math.sin(ang) * spreadR * 0.65],
        [Math.cos(ang) * spreadR, dropY, Math.sin(ang) * spreadR]
      ];
      const rStrand = (0.0105 + (i % 2) * 0.002) * S;
      const strandGeo = makeTaperedTube(pts, [rStrand * 0.85, rStrand, rStrand * 0.72], lodSeg(8, 6), lodSeg(7, 5));
      const strand = makeMesh(`mop_cotton_strand_${i + 1}`, strandGeo, matYarn);
      mopGroup.add(strand);
      strandGeo.dispose();
    }
  }

  // 7. Caution Wet Floor Front Stencil Decal & Side Capacity Decal
  const matCautionDecal = makeCanvasDecal('mat_bucket_caution_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 10;

    // Warning triangle icon
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.78, h * 0.60);
    ctx2d.lineTo(w * 0.22, h * 0.60);
    ctx2d.closePath();
    ctx2d.stroke();

    // Exclamation mark inside triangle
    ctx2d.fillRect(w * 0.475, 58, w * 0.05, 58);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 134, 8, 0, Math.PI * 2);
    ctx2d.fill();

    // Bold stencil banner text
    ctx2d.fillRect(24, h * 0.67, w - 48, 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.67 + 19, w - 64);

    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('WET FLOOR', w * 0.5, h * 0.89, w - 48);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.05 });

  mountSurfaceDecal('bucket_front_caution_decal', tubMesh, matCautionDecal, [L.tubW * 0.56, L.tubH * 0.56], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.02 * S, L.tubD * 0.14], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.wringerW * 0.5 + 0.026 * S, L.wringerTopY - 0.045 * S, L.wringerZ + L.wringerD * 0.32], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.wringerTopY, L.wringerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bucket_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_wringer_lever',
    type: 'box',
    parentNode: leverOffset,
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