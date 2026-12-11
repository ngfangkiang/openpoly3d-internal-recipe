// Asset: janitor_mop_bucket | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Commercial wheeled janitor mop bucket with hollow basin, soapy water, articulated wringer lever, and optional cotton mop.

export const meta = {
  id: 'janitor_mop_bucket',
  name: 'Janitor Mop Bucket',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'hazard_signifier', 'customizable_colorway'],
  sceneTags: ['janitor', 'mop', 'bucket', 'cleaning', 'hazard', 'corridor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the bucket basin water surface for sponges, brushes, or splash VFX',
    top_stack: 'Top center of the wringer hopper for resting cleaning tools or mop heads',
    slot_1: 'Side rim clip mount for spray bottles or hanging wet-floor rags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'caution_yellow',
      options: ['caution_yellow', 'hospital_teal', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasMopAndSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverPress: {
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
      label: 'Caution Yellow Mop Cart',
      values: { colorway: 'caution_yellow', accentColor: '', bucketWidth: 0.48, hasMopAndSign: true, leverPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Utility Bucket',
      values: { colorway: 'industrial_slate', accentColor: '', bucketWidth: 0.38, hasMopAndSign: false, leverPress: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy-Duty Pressed Cart',
      values: { colorway: 'caution_yellow', accentColor: '#FF9E2C', bucketWidth: 0.62, hasMopAndSign: true, leverPress: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night-Shift Corridor Cart',
      values: { colorway: 'hospital_teal', accentColor: '#00E5FF', bucketWidth: 0.50, hasMopAndSign: true, leverPress: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Basin Bucket',
      values: { colorway: 'hospital_teal', accentColor: '', bucketWidth: 0.54, hasMopAndSign: false, leverPress: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wet_floor_a_frame_sign',
    'janitor_utility_cart',
    'industrial_push_broom',
    'wall_mounted_soap_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['caution_yellow', 'hospital_teal', 'industrial_slate'], 'caution_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketWidth = clamp(options.bucketWidth, 0.38, 0.62, 0.48);
  const hasMopAndSign = options.hasMopAndSign !== undefined ? Boolean(options.hasMopAndSign) : true;
  const leverPress = clamp(options.leverPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketWidth, hasMopAndSign, leverPress, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    caution_yellow:   { body: '#F0B62A', wringer: '#D99B1C', trim: '#2E343D', steel: '#B8C4D0', water: '#66C7E6', cotton: '#ECE5D5', wood: '#B07B4A', beacon: '#FF9E2C' },
    hospital_teal:    { body: '#2E9A96', wringer: '#237C79', trim: '#303945', steel: '#C2CED9', water: '#7ADAF0', cotton: '#F2F5F7', wood: '#A47852', beacon: '#00E5FF' },
    industrial_slate: { body: '#526070', wringer: '#3F4B59', trim: '#252A32', steel: '#AEB9C6', water: '#5DA6BF', cotton: '#DFD9C8', wood: '#8F623C', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.caution_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rWheel = 0.036 * S;
  const wheelW = 0.024 * S;
  const casterH = 0.088 * S;
  const bucketW = bucketWidth * S;
  const bucketD = 0.56 * S;
  const bucketH = 0.36 * S;
  const wallT = 0.032 * S;
  const rimY = casterH + bucketH;
  const waterY = casterH + bucketH * 0.62;
  const wringerW = bucketW * 0.86;
  const wringerH = 0.25 * S;
  const wringerD = bucketD * 0.44;
  const wringerZ = -bucketD * 0.24;
  const leverY = rimY + wringerH * 0.48;
  const leverX = -wringerW * 0.5 - 0.018 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, rWheel, wheelW, casterH, bucketW, bucketD, bucketH, wallT,
    rimY, waterY, wringerW, wringerH, wringerD, wringerZ, leverY, leverX, smooth,
    hasMopAndSign
  });

  const matBody = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matWringer = makeMat('mat_wringer_body', 'primary_surface', {
    color: pal.wringer, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_metal_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_mop_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matCotton = makeMat('mat_mop_cotton', 'cloth_accent', {
    color: pal.cotton, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWater = makeMat('mat_soapy_water', 'glass_clear', {
    color: pal.water, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  const matFoam = makeMat('mat_soap_foam', 'cloth_accent', {
    color: '#F4FAFF', roughness: 0.24, metalness: 0.02
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.caution_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bucket_body) matByName.mat_bucket_body.color.set(p.body);
    if (matByName.mat_wringer_body) matByName.mat_wringer_body.color.set(p.wringer);
    if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.trim);
    if (matByName.mat_metal_steel) matByName.mat_metal_steel.color.set(p.steel);
    if (matByName.mat_mop_wood) matByName.mat_mop_wood.color.set(p.wood);
    if (matByName.mat_mop_cotton) matByName.mat_mop_cotton.color.set(p.cotton);
    if (matByName.mat_soapy_water) matByName.mat_soapy_water.color.set(p.water);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_safety_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_safety_beacon, bHex, 1.35);
    }
  });

  // 1. Caster Chassis & Four Swivel Wheels (grounded strictly at y = 0)
  const wheelProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.82, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.82, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, 16);
  const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.44, L.rWheel * 0.44, L.wheelW + 0.008 * S, 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.018 * S, L.casterH - L.rWheel + 0.014 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const cornerMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.036 * S, 0.082 * S, 0.010 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.bucketW * 0.5 - 0.056 * S);
      const cz = sz * (L.bucketD * 0.5 - 0.056 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const mount = makeMesh(`caster_mount_${tag}`, cornerMountGeo, matTrim);
      mount.position.set(cx, L.casterH + 0.006 * S, cz);
      animGroup.add(mount);

      const fork = makeMesh(`caster_fork_${tag}`, forkGeo, matSteel);
      fork.position.set(cx, L.rWheel + (L.casterH - L.rWheel) * 0.5, cz - 0.006 * S);
      animGroup.add(fork);

      const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matTrim);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz - 0.008 * S);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz - 0.008 * S);
      animGroup.add(hub);
    }
  }
  wheelGeo.dispose();
  hubGeo.dispose();
  forkGeo.dispose();
  cornerMountGeo.dispose();

  // 2. Hollow Bucket Basin + Rolled Rim + Front Pour Spout + Rear Drain & Bumper
  const basinGeo = makeRecessedPanel(L.bucketW, L.bucketH, L.bucketD, L.wallT, L.bucketH * 0.78, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('bucket_basin', basinGeo, matBody));
  basinMesh.position.set(0, L.casterH + L.bucketH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Lower perimeter rubber rub-bumper skirt (inset/proud cleanly by 10mm)
  const skirtFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW + 0.022 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, L.smooth));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const rail = makeMesh(`bumper_rail_${tag}`, skirtFrontGeo, matTrim);
    rail.position.set(0, L.casterH + 0.028 * S, sz * (L.bucketD * 0.5 + 0.004 * S));
    animGroup.add(rail);
  }
  skirtFrontGeo.dispose();

  const skirtSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, L.bucketD - 0.024 * S, 0.008 * S, 2, L.smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`bumper_rail_${tag}`, skirtSideGeo, matTrim);
    rail.position.set(sx * (L.bucketW * 0.5 + 0.004 * S), L.casterH + 0.028 * S, 0);
    animGroup.add(rail);
  }
  skirtSideGeo.dispose();

  // Molded rolled top rim collar (4 proud non-coplanar lip rails)
  const rimH = 0.028 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW + 0.028 * S, rimH, 0.044 * S, 0.010 * S, 2, L.smooth));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const rim = makeMesh(`bucket_rim_${tag}`, rimFBGeo, matBody);
    rim.position.set(0, L.rimY - rimH * 0.32, sz * (L.bucketD * 0.5 - 0.006 * S));
    animGroup.add(rim);
  }
  rimFBGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, rimH, L.bucketD - 0.056 * S, 0.010 * S, 2, L.smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rim = makeMesh(`bucket_rim_${tag}`, rimSideGeo, matBody);
    rim.position.set(sx * (L.bucketW * 0.5 - 0.006 * S), L.rimY - rimH * 0.32, 0);
    animGroup.add(rim);
  }
  rimSideGeo.dispose();

  // Front molded pour spout lip (+Z)
  const spoutPts = [
    [-0.085 * S, 0],
    [0.085 * S, 0],
    [0.055 * S, 0.046 * S],
    [-0.055 * S, 0.046 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.022 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const spoutMesh = markNamedPart(makeMesh('bucket_pour_spout', spoutGeo, matBody));
  spoutMesh.position.set(0, L.rimY - 0.012 * S, L.bucketD * 0.5 + 0.008 * S);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Side volume graduation ribs (left & right)
  const ribGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.14 * S, 0.003 * S, 1, 2.4);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    for (let i = 0; i < 3; i++) {
      const rib = makeMesh(`volume_rib_${tag}_${i + 1}`, ribGeo, matWringer);
      rib.position.set(sx * (L.bucketW * 0.5 + 0.003 * S), L.casterH + (0.11 + i * 0.068) * S, 0.05 * S);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Back-3/4 details: rear pull-handle bar & lower brass/steel drain plug on -Z
  const rearGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW * 0.42, 0.026 * S, 0.036 * S, 0.009 * S, 2, L.smooth));
  const rearGrip = markNamedPart(makeMesh('bucket_rear_grip', rearGripGeo, matTrim));
  rearGrip.position.set(0, L.casterH + L.bucketH * 0.44, -L.bucketD * 0.5 - 0.018 * S);
  animGroup.add(rearGrip);
  rearGripGeo.dispose();

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `rear_grip_post_${tag}`,
      [sx * L.bucketW * 0.16, L.casterH + L.bucketH * 0.44, -L.bucketD * 0.5 + 0.010 * S],
      [sx * L.bucketW * 0.16, L.casterH + L.bucketH * 0.44, -L.bucketD * 0.5 - 0.016 * S],
      0.011 * S, matSteel, { parent: animGroup }
    );
  }

  const drainCapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const drainCap = makeMesh('bucket_drain_plug', drainCapGeo, matSteel);
  drainCap.rotation.x = -Math.PI * 0.5;
  drainCap.position.set(L.bucketW * 0.22, L.casterH + 0.072 * S, -L.bucketD * 0.5 - 0.002 * S);
  animGroup.add(drainCap);
  drainCapGeo.dispose();

  // 3. Interior Soapy Water, Wave Baffle & Suds Foam (top-down polish)
  const baffleGeo = makeRoundedBox(L.bucketW - L.wallT * 2.1, L.bucketH * 0.42, 0.018 * S, 0.005 * S, 1, 2.4);
  const baffle = makeMesh('bucket_wave_baffle', baffleGeo, matWringer);
  baffle.position.set(0, L.casterH + L.bucketH * 0.28, -0.02 * S);
  animGroup.add(baffle);
  baffleGeo.dispose();

  const waterGeo = makeRoundedBox(L.bucketW - L.wallT * 2.15, 0.024 * S, L.bucketD - L.wallT * 2.15, 0.008 * S, 1, 2.2);
  const waterMesh = markNamedPart(makeMesh('bucket_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const foamSpecs = [
    [-0.08, 0.11, 0.042, 1.25, 0.45, 0.95],
    [0.09, 0.13, 0.036, 1.10, 0.42, 1.15],
    [0.01, 0.05, 0.032, 1.20, 0.40, 0.85],
    [-0.05, 0.17, 0.026, 0.95, 0.48, 0.95]
  ];
  for (let i = 0; i < foamSpecs.length; i++) {
    const [fx, fz, fr, sx, sy, sz] = foamSpecs[i];
    const fGeo = makeSmoothBlob(fr * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + i * 7 });
    const foam = makeMesh(`soap_suds_${i + 1}`, fGeo, matFoam, false);
    foam.position.set(fx * S, L.waterY + 0.012 * S, fz * S);
    animGroup.add(foam);
    fGeo.dispose();
  }

  // 4. Front & Rear Caution Decals (with explicit maxWidth)
  const matCautionDecal = makeCanvasDecal('mat_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.fillStyle = '#1E2229';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 36);
    ctx2d.lineTo(w * 0.72, 128);
    ctx2d.lineTo(w * 0.28, 128);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, 96, w * 0.28);

    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CAUTION', w * 0.5, 168, w - 48);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('WET FLOOR', w * 0.5, 208, w - 48);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('bucket_front_caution_decal', basinMesh, matCautionDecal, [L.bucketW * 0.54, L.bucketH * 0.56], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B83A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('35 QT / 33 L', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.08 });

  mountSurfaceDecal('bucket_rear_spec_decal', basinMesh, matRearSpecDecal, [L.bucketW * 0.44, L.bucketH * 0.24], {
    face: '-z',
    offsetUV: [0, 0.078 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear-Mounted Hollow Wringer Hopper + Clamps + Safety Beacon Strip
  const wringerGeo = makeRecessedPanel(L.wringerW, L.wringerH, L.wringerD, 0.026 * S, L.wringerH * 0.74, 0.014 * S, { upAxis: '+y' });
  const wringerMesh = markNamedPart(makeMesh('wringer_hopper', wringerGeo, matWringer));
  wringerMesh.position.set(0, L.rimY + L.wringerH * 0.48, L.wringerZ);
  animGroup.add(wringerMesh);
  wringerGeo.dispose();

  // Internal press-plate jaw inside wringer hopper
  const pressJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wringerW - 0.072 * S, L.wringerH * 0.68, 0.022 * S, 0.006 * S, 1, 2.5));
  const pressJaw = makeMesh('wringer_press_jaw', pressJawGeo, matTrim);
  pressJaw.position.set(0, L.rimY + L.wringerH * 0.48, L.wringerZ + 0.015 * S - leverPress * 0.042 * S);
  animGroup.add(pressJaw);
  pressJawGeo.dispose();

  // Twin side mounting clamps + 1.5x domed steel rivets
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.078 * S, 0.095 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const clampMesh = makeMesh(`wringer_clamp_${tag}`, clampGeo, matTrim);
    clampMesh.position.set(sx * (L.wringerW * 0.5 + 0.004 * S), L.rimY + 0.012 * S, L.wringerZ);
    animGroup.add(clampMesh);

    for (const [rzTag, rz] of [['f', 0.026 * S], ['b', -0.026 * S]]) {
      const rivet = makeMesh(`wringer_rivet_${tag}_${rzTag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.wringerW * 0.5 + 0.022 * S), L.rimY + 0.018 * S, L.wringerZ + rz);
      animGroup.add(rivet);
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Localized safety reflector / LED indicator strip on wringer front (+Z, <= 10% accent rule)
  const beaconBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wringerW * 0.44, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const beaconBezel = makeMesh('wringer_beacon_bezel', beaconBezelGeo, matTrim);
  beaconBezel.position.set(0, L.rimY + L.wringerH * 0.72, L.wringerZ + L.wringerD * 0.5 + 0.005 * S);
  animGroup.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconStripGeo = makeRoundedBox(L.wringerW * 0.36, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const beaconStrip = markNamedPart(makeMesh('wringer_safety_beacon', beaconStripGeo, matBeacon, false));
  beaconStrip.position.set(0, L.rimY + L.wringerH * 0.72, L.wringerZ + L.wringerD * 0.5 + 0.012 * S);
  animGroup.add(beaconStrip);
  beaconStripGeo.dispose();

  // 6. Articulated Wringer Lever (hinge_mechanism primary pivot, strictly zeroed rest pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.wringerZ], {
    role: 'wringer_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-10, 75] },
    defaultOpenRatio: leverPress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [leverPress * 1.15, 0, 0] });

  const rHub = 0.034 * S;
  const hubCapGeo = makeLatheProfile([[0, -0.022 * S], [rHub, -0.022 * S], [rHub, 0.018 * S], [rHub * 0.72, 0.026 * S], [0, 0.026 * S]], 14);
  const hubCap = makeMesh('wringer_gear_hub', hubCapGeo, matSteel);
  hubCap.rotation.z = Math.PI * 0.5;
  leverOffset.add(hubCap);
  hubCapGeo.dispose();

  const armPts = [
    [-0.018 * S, 0, 0],
    [-0.042 * S, 0.14 * S, 0.02 * S],
    [-0.052 * S, 0.34 * S, 0.06 * S],
    [-0.052 * S, 0.44 * S, 0.08 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [0.015 * S, 0.013 * S, 0.012 * S, 0.012 * S], 14, 10);
  const armMesh = markNamedPart(makeMesh('wringer_lever_arm', armGeo, matSteel));
  leverOffset.add(armMesh);
  armGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.024 * S, 0.025 * S],
    [0.022 * S, 0.115 * S],
    [0.025 * S, 0.135 * S],
    [0, 0.142 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('wringer_lever_grip', gripGeo, matTrim));
  gripMesh.position.set(-0.052 * S, 0.425 * S, 0.078 * S);
  gripMesh.rotation.x = 0.22;
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const gripRingGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14);
  const gripRing = makeMesh('wringer_grip_ring', gripRingGeo, matBeacon, false);
  gripRing.rotation.x = Math.PI * 0.5 + 0.22;
  gripRing.position.set(-0.052 * S, 0.448 * S, 0.083 * S);
  leverOffset.add(gripRing);
  gripRingGeo.dispose();

  // 7. Articulated Front Bail Carry Handle (secondary zeroed hinge_mechanism pivot)
  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, L.rimY - 0.018 * S, 0.06 * S], {
    role: 'carry_bail',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 85] },
    defaultOpenRatio: 0.72
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_rest_offset', { rot: [1.18, 0, 0] });

  const bailHalfW = L.bucketW * 0.5 + 0.024 * S;
  const bailReach = 0.27 * S;
  const bailPts = [
    [-bailHalfW, 0, 0],
    [-bailHalfW - 0.006 * S, bailReach * 0.85, 0],
    [-bailHalfW * 0.72, bailReach, 0],
    [bailHalfW * 0.72, bailReach, 0],
    [bailHalfW + 0.006 * S, bailReach * 0.85, 0],
    [bailHalfW, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 20, 8);
  const bailWire = markNamedPart(makeMesh('bucket_bail_handle', bailGeo, matSteel));
  bailOffset.add(bailWire);
  bailGeo.dispose();

  const bailGripGeo = makeLatheProfile([[0, -0.068 * S], [0.016 * S, -0.064 * S], [0.018 * S, 0], [0.016 * S, 0.064 * S], [0, 0.068 * S]], 12);
  const bailGrip = makeMesh('bucket_bail_grip', bailGripGeo, matTrim);
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(0, bailReach, 0);
  bailOffset.add(bailGrip);
  bailGripGeo.dispose();

  // 8. Structure Toggle: Leaning Cotton Mop & Side Spray Caddy (hasMopAndSign)
  if (L.hasMopAndSign) {
    const mopBasePos = [0.03 * S, L.waterY + 0.045 * S, 0.08 * S];
    const mopTopPos = [0.16 * S, 1.32 * S, -0.10 * S];

    const mopHeadGeo = makeSmoothBlob(0.092 * S, {
      wSeg: 12, hSeg: 10, amp: 0.14, freq: 3.2, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.05, seed: 29
    });
    const mopHead = markNamedPart(makeMesh('mop_cotton_head', mopHeadGeo, matCotton));
    mopHead.position.set(mopBasePos[0], mopBasePos[1], mopBasePos[2]);
    animGroup.add(mopHead);
    mopHeadGeo.dispose();

    // 5 draped cotton mop strands radiating into the soapy water
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 + 0.25;
      const dx = Math.cos(ang) * 0.068 * S;
      const dz = Math.sin(ang) * 0.068 * S;
      const tiltJitter = (rand() - 0.5) * 0.018 * S;
      const strandPts = [
        [mopBasePos[0] + dx * 0.35, mopBasePos[1] + 0.03 * S, mopBasePos[2] + dz * 0.35],
        [mopBasePos[0] + dx * 0.95 + tiltJitter, mopBasePos[1] - 0.01 * S, mopBasePos[2] + dz * 0.95],
        [mopBasePos[0] + dx * 1.15, L.waterY - 0.008 * S, mopBasePos[2] + dz * 1.15]
      ];
      const sGeo = makeTaperedTube(strandPts, [0.018 * S, 0.022 * S, 0.014 * S], 10, 8);
      const strand = makeMesh(`mop_strand_${i + 1}`, sGeo, matCotton);
      animGroup.add(strand);
      sGeo.dispose();
    }

    // Steel mop clamp collar
    const clampYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.048 * S, 0.046 * S, 0.010 * S, 2, 2.6));
    const clampYoke = makeMesh('mop_clamp_yoke', clampYokeGeo, matSteel);
    clampYoke.position.set(mopBasePos[0] + 0.010 * S, mopBasePos[1] + 0.082 * S, mopBasePos[2] - 0.014 * S);
    clampYoke.rotation.set(-0.14, 0, -0.10);
    animGroup.add(clampYoke);
    clampYokeGeo.dispose();

    // Tall wooden mop handle pole
    const poleGeo = makeTaperedTube([
      [mopBasePos[0] + 0.008 * S, mopBasePos[1] + 0.07 * S, mopBasePos[2] - 0.012 * S],
      [mopTopPos[0], mopTopPos[1], mopTopPos[2]]
    ], [0.016 * S, 0.015 * S], 12, 10);
    const poleMesh = markNamedPart(makeMesh('mop_handle_pole', poleGeo, matWood));
    animGroup.add(poleMesh);
    poleGeo.dispose();

    // Top rubber cap & hanging loop
    const capGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.019 * S, 0.075 * S], [0.014 * S, 0.092 * S], [0, 0.095 * S]], 12);
    const capMesh = makeMesh('mop_handle_cap', capGeo, matTrim);
    capMesh.position.set(mopTopPos[0] - 0.004 * S, mopTopPos[1] - 0.018 * S, mopTopPos[2] + 0.005 * S);
    capMesh.rotation.set(-0.14, 0, -0.10);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Side-clipped spray bottle caddy on +X rim (asymmetric hero accent)
    const caddyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.095 * S, 0.14 * S, 0.11 * S, 0.012 * S, 0.10 * S, 0.008 * S, { upAxis: '+y' }));
    const caddy = markNamedPart(makeMesh('side_utility_caddy', caddyGeo, matTrim));
    caddy.position.set(L.bucketW * 0.5 + 0.044 * S, L.rimY - 0.072 * S, 0.06 * S);
    animGroup.add(caddy);
    caddyGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.034 * S, 0.095 * S],
      [0.016 * S, 0.145 * S],
      [0.016 * S, 0.168 * S],
      [0, 0.168 * S]
    ], 12);
    const bottle = makeMesh('caddy_spray_bottle', bottleGeo, matFoam);
    bottle.position.set(L.bucketW * 0.5 + 0.044 * S, L.rimY - 0.115 * S, 0.06 * S);
    animGroup.add(bottle);
    bottleGeo.dispose();

    const nozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.030 * S, 0.056 * S, 0.006 * S, 1, 2.4));
    const nozzle = makeMesh('caddy_spray_nozzle', nozzleGeo, matBody);
    nozzle.position.set(L.bucketW * 0.5 + 0.044 * S, L.rimY + 0.064 * S, 0.074 * S);
    animGroup.add(nozzle);
    nozzleGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.03 * S, L.bucketD * 0.14], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rimY + L.wringerH, L.wringerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.bucketW * 0.5 + 0.044 * S, L.rimY, 0.06 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bucket_body',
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