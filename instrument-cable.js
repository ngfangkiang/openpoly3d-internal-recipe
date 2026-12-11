// Asset: instrument_cable | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Coiled 1/4" TS studio & stage instrument cable with straight/right-angle metal plugs, strain-relief boots, silent-switch LED collars, and Velcro tie wrap.

export const meta = {
  id: 'instrument_cable',
  name: 'Stage Instrument Cable',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'studio', 'guitar', 'cable', 'audio', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the coiled cable loop for resting picks, tuners, or small studio accessories',
    plug_l: 'Tip of the left 1/4-inch TS straight instrument plug',
    plug_r: 'Tip of the right 1/4-inch TS instrument plug (straight or 90-degree right-angle)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_tweed',
      options: ['vintage_tweed', 'studio_black', 'stage_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasRightAnglePlug: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVelcroStrap: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Tweed Stage Cable',
      values: { colorway: 'vintage_tweed', accentColor: '', coilDiameter: 0.30, hasRightAnglePlug: true, hasVelcroStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Patch',
      values: { colorway: 'studio_black', accentColor: '', coilDiameter: 0.24, hasRightAnglePlug: false, hasVelcroStrap: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Touring Crimson Coil',
      values: { colorway: 'stage_crimson', accentColor: '', coilDiameter: 0.38, hasRightAnglePlug: true, hasVelcroStrap: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Dark Stage Silent-Plug',
      values: { colorway: 'studio_black', accentColor: '#00E5FF', coilDiameter: 0.32, hasRightAnglePlug: true, hasVelcroStrap: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dual-Straight Tweed Lead',
      values: { colorway: 'vintage_tweed', accentColor: '#FF9E2C', coilDiameter: 0.34, hasRightAnglePlug: false, hasVelcroStrap: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'guitar_amp_combo',
    'effects_pedalboard',
    'stage_mic_stand',
    'studio_monitor_speaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_tweed', 'studio_black', 'stage_crimson'], 'vintage_tweed');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilDiameter = clamp(options.coilDiameter, 0.24, 0.38, 0.30);
  const hasRightAnglePlug = options.hasRightAnglePlug !== undefined ? Boolean(options.hasRightAnglePlug) : true;
  const hasVelcroStrap = options.hasVelcroStrap !== undefined ? Boolean(options.hasVelcroStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilDiameter, hasRightAnglePlug, hasVelcroStrap, nightMode, scale: S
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
    vintage_tweed: {
      jacket: '#C89B54', boot: '#2E3138', barrel: '#454C58',
      contact: '#E2B44B', strap: '#3E2F24', buckle: '#262A30', led: '#FF9E2C'
    },
    studio_black: {
      jacket: '#2B3038', boot: '#1D2026', barrel: '#5C6674',
      contact: '#D8E0E8', strap: '#2F6FD6', buckle: '#1E2228', led: '#00E5FF'
    },
    stage_crimson: {
      jacket: '#B83444', boot: '#262930', barrel: '#3B424E',
      contact: '#E6B84C', strap: '#2A2E36', buckle: '#D4A24C', led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_tweed;
  const ledHex = resolveHex(accentColor, pal.led);

  const rCoil = coilDiameter * 0.5 * S;
  const rCable = 0.012 * S;
  const plugY = 0.018 * S;
  const rBarrel = 0.0155 * S;
  const rBoot = 0.0145 * S;
  const rSleeve = 0.0068 * S;
  const rTip = 0.0074 * S;
  const coilTopY = rCable * 2.0 + 0.022 * S;

  const L = strictLayout({
    S,
    rCoil,
    rCable,
    plugY,
    rBarrel,
    rBoot,
    rSleeve,
    rTip,
    coilTopY,
    hasRightAnglePlug,
    hasVelcroStrap
  });

  const jacketMicro = colorway === 'studio_black' ? 'rubber' : 'cloth_fold';
  const matJacket = makeMat('mat_cable_jacket', 'primary_surface', {
    color: pal.jacket,
    roughness: colorway === 'studio_black' ? 0.80 : 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: jacketMicro,
    weathering: roleProfile.weatheringPreset
  });
  const matBoot = makeMat('mat_cable_boot', 'secondary_trim', {
    color: pal.boot,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBarrel = makeMat('mat_plug_barrel', 'metal_hardware', {
    color: pal.barrel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matContact = makeMat('mat_plug_contact', 'metal_hardware', {
    color: pal.contact,
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matInsulator = makeMat('mat_plug_insulator', 'secondary_trim', {
    color: '#191C22',
    roughness: 0.62,
    metalness: 0.04
  });
  const matStrap = makeMat('mat_velcro_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBuckle = makeMat('mat_strap_buckle', 'metal_hardware', {
    color: pal.buckle,
    roughness: 0.34,
    metalness: 0.48,
    hdrMetalness: 0.80
  });
  const matLed = makeMat('mat_plug_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_tweed;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cable_jacket) matByName.mat_cable_jacket.color.set(p.jacket);
    if (matByName.mat_cable_boot) matByName.mat_cable_boot.color.set(p.boot);
    if (matByName.mat_plug_barrel) matByName.mat_plug_barrel.color.set(p.barrel);
    if (matByName.mat_plug_contact) matByName.mat_plug_contact.color.set(p.contact);
    if (matByName.mat_velcro_strap) matByName.mat_velcro_strap.color.set(p.strap);
    if (matByName.mat_strap_buckle) matByName.mat_strap_buckle.color.set(p.buckle);
    if (matByName.mat_plug_led) {
      matByName.mat_plug_led.color.set(lHex);
      setDayEmissive(matByName.mat_plug_led, lHex, 0.22);
      setNightEmissive(matByName.mat_plug_led, lHex, 1.45);
    }
  });

  // 1. Primary coiled cable bundle (3 bottom side-by-side loops + 1 nestled upper saddle loop)
  const loopSpecs = [
    { name: 'cable_loop_outer', rad: L.rCoil + 0.022 * S, yBase: L.rCable, wave: 0.0020 * S, phase: 0.0 },
    { name: 'cable_loop_mid', rad: L.rCoil, yBase: L.rCable + 0.0015 * S, wave: 0.0020 * S, phase: 1.4 },
    { name: 'cable_loop_inner', rad: L.rCoil - 0.022 * S, yBase: L.rCable, wave: 0.0018 * S, phase: 2.8 },
    { name: 'cable_loop_upper', rad: L.rCoil + 0.011 * S, yBase: L.rCable + 0.019 * S, wave: 0.0022 * S, phase: 0.7 }
  ];

  const loopPtsCount = lodSeg(32, 20);
  const tubeRadSeg = lodSeg(10, 8);
  for (const spec of loopSpecs) {
    const pts = [];
    for (let i = 0; i < loopPtsCount; i++) {
      const ang = (i / loopPtsCount) * Math.PI * 2;
      const rMod = spec.rad + Math.sin(ang * 2 + spec.phase) * spec.wave;
      const yMod = spec.yBase + Math.cos(ang * 3 + spec.phase) * (0.0012 * S);
      pts.push([Math.sin(ang) * rMod, yMod, Math.cos(ang) * rMod]);
    }
    const loopGeo = makeTaperedTube(pts, L.rCable, lodSeg(44, 28), tubeRadSeg, { closed: true });
    const loopMesh = markNamedPart(makeMesh(spec.name, loopGeo, matJacket));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  // 2. Left & right exit leads sweeping smoothly from the coil to the front hero plugs
  const yawL = 0.42;
  const yawR = -0.42;
  const plugEndL = [L.rCoil * 0.52 + 0.03 * S, L.plugY, L.rCoil + 0.068 * S];
  const plugEndR = [-(L.rCoil * 0.52 + 0.03 * S), L.plugY, L.rCoil + 0.068 * S];

  const leadPtsL = [
    [L.rCoil * 0.78, L.rCable + 0.019 * S, L.rCoil * 0.64],
    [L.rCoil * 0.70, L.rCable + 0.014 * S, L.rCoil * 0.88],
    [plugEndL[0] - Math.sin(yawL) * 0.055 * S, L.plugY + 0.002 * S, plugEndL[2] - Math.cos(yawL) * 0.055 * S],
    [plugEndL[0] - Math.sin(yawL) * 0.015 * S, L.plugY, plugEndL[2] - Math.cos(yawL) * 0.015 * S],
    plugEndL
  ];
  const leadGeoL = makeTaperedTube(leadPtsL, L.rCable, lodSeg(20, 14), tubeRadSeg, { capEnds: true });
  const leadMeshL = markNamedPart(makeMesh('cable_lead_l', leadGeoL, matJacket));
  animGroup.add(leadMeshL);
  leadGeoL.dispose();

  const leadPtsR = [
    [-L.rCoil * 0.78, L.rCable + 0.019 * S, L.rCoil * 0.64],
    [-L.rCoil * 0.70, L.rCable + 0.014 * S, L.rCoil * 0.88],
    [plugEndR[0] - Math.sin(yawR) * 0.055 * S, L.plugY + 0.002 * S, plugEndR[2] - Math.cos(yawR) * 0.055 * S],
    [plugEndR[0] - Math.sin(yawR) * 0.015 * S, L.plugY, plugEndR[2] - Math.cos(yawR) * 0.015 * S],
    plugEndR
  ];
  const leadGeoR = makeTaperedTube(leadPtsR, L.rCable, lodSeg(20, 14), tubeRadSeg, { capEnds: true });
  const leadMeshR = markNamedPart(makeMesh('cable_lead_r', leadGeoR, matJacket));
  animGroup.add(leadMeshR);
  leadGeoR.dispose();

  // Shared precision lathe geometries for 1/4" TS plugs (built along +Y, rotated +PI/2 around X to point +Z)
  const latheSeg = lodSeg(14, 10);
  const bootGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rCable * 1.12, -0.014 * S],
    [L.rCable * 1.18, -0.006 * S],
    [L.rCable * 1.10, -0.002 * S],
    [L.rCable * 1.24, 0.004 * S],
    [L.rCable * 1.16, 0.009 * S],
    [L.rBoot, 0.016 * S],
    [L.rBoot, 0.026 * S],
    [0, 0.026 * S]
  ], latheSeg);

  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.022 * S],
    [L.rBarrel * 0.96, 0.022 * S],
    [L.rBarrel, 0.028 * S],
    [L.rBarrel, 0.072 * S],
    [L.rBarrel * 0.94, 0.078 * S],
    [L.rBarrel * 0.86, 0.084 * S],
    [0, 0.084 * S]
  ], latheSeg));

  const gripRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.07, 0.001 * S],
    [L.rBarrel * 1.07, 0.006 * S],
    [0, 0.007 * S]
  ], latheSeg);

  const ledRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBarrel * 1.05, 0.001 * S],
    [L.rBarrel * 1.05, 0.007 * S],
    [0, 0.008 * S]
  ], latheSeg);

  const hexNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBarrel * 0.78, 0],
    [L.rBarrel * 0.78, 0.010 * S],
    [L.rBarrel * 0.62, 0.013 * S],
    [0, 0.013 * S]
  ], 6));

  const sleeveGeo = makeLatheProfile([
    [0, 0],
    [L.rSleeve, 0],
    [L.rSleeve, 0.036 * S],
    [0, 0.036 * S]
  ], latheSeg);

  const insulGeo = makeLatheProfile([
    [0, 0],
    [L.rSleeve * 1.02, 0],
    [L.rSleeve * 1.02, 0.0045 * S],
    [0, 0.0045 * S]
  ], latheSeg);

  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rSleeve * 0.72, 0],
    [L.rSleeve * 0.72, 0.003 * S],
    [L.rTip, 0.007 * S],
    [L.rTip * 0.85, 0.011 * S],
    [L.rTip * 0.35, 0.0145 * S],
    [0, 0.016 * S]
  ], latheSeg);

  const buildStraightPlug = (sideTag, rootPos, yawRad) => {
    const grp = makeGroup(`plug_${sideTag}_group`);
    grp.position.set(rootPos[0], rootPos[1], rootPos[2]);
    grp.rotation.y = yawRad;
    animGroup.add(grp);

    const addZLathe = (partName, geo, mat, zOff, shadow = true, named = false) => {
      const m = makeMesh(partName, geo, mat, shadow);
      m.rotation.x = Math.PI * 0.5;
      m.position.set(0, 0, zOff);
      grp.add(named ? markNamedPart(m) : m);
      return m;
    };

    addZLathe(`plug_${sideTag}_boot`, bootGeo, matBoot, 0, true, true);
    addZLathe(`plug_${sideTag}_barrel`, barrelGeo, matBarrel, 0, true, true);
    addZLathe(`plug_${sideTag}_grip_a`, gripRingGeo, matBoot, 0.036 * S);
    addZLathe(`plug_${sideTag}_grip_b`, gripRingGeo, matBoot, 0.048 * S);
    addZLathe(`plug_${sideTag}_led_ring`, ledRingGeo, matLed, 0.062 * S, false, true);
    addZLathe(`plug_${sideTag}_hex_nut`, hexNutGeo, matContact, 0.080 * S);
    addZLathe(`plug_${sideTag}_sleeve`, sleeveGeo, matContact, 0.090 * S, true, true);
    addZLathe(`plug_${sideTag}_insulator`, insulGeo, matInsulator, 0.1255 * S);
    addZLathe(`plug_${sideTag}_tip`, tipGeo, matContact, 0.1295 * S, true, true);

    return { group: grp, tipLocal: [0, 0, 0.145 * S], tipRot: [0, 0, 0] };
  };

  // Left plug is always a straight 1/4" TS studio plug
  const plugLRes = buildStraightPlug('l', plugEndL, yawL);

  // Right plug: 90-degree cast pancake right-angle plug OR straight plug
  let plugRRes;
  if (L.hasRightAnglePlug) {
    const grpR = makeGroup('plug_r_group');
    grpR.position.set(plugEndR[0], plugEndR[1], plugEndR[2]);
    grpR.rotation.y = yawR;
    animGroup.add(grpR);

    const bootR = markNamedPart(makeMesh('plug_r_boot', bootGeo, matBoot));
    bootR.rotation.x = Math.PI * 0.5;
    grpR.add(bootR);

    const colletR = makeMesh('plug_r_collet', gripRingGeo, matBarrel);
    colletR.rotation.x = Math.PI * 0.5;
    colletR.position.set(0, 0, 0.022 * S);
    grpR.add(colletR);

    // 90-degree cast metal pancake housing
    const panW = 0.044 * S;
    const panH = 0.026 * S;
    const panD = 0.052 * S;
    const panGeo = bakeConvexEdgeHighlight(makeRoundedBox(panW, panH, panD, 0.008 * S, 2, 2.5));
    const panMesh = markNamedPart(makeMesh('plug_r_pancake_body', panGeo, matBarrel));
    panMesh.position.set(0.004 * S, 0, 0.046 * S);
    grpR.add(panMesh);
    panGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(panW * 0.84, 0.006 * S, panD * 0.84, 0.003 * S, 1, 2.6));
    const capMesh = makeMesh('plug_r_pancake_cap', capGeo, matBuckle);
    capMesh.position.set(0.004 * S, panH * 0.5 + 0.002 * S, 0.046 * S);
    grpR.add(capMesh);
    capGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.004 * S, 6);
    for (const [idx, sz] of [[1, 0.030 * S], [2, 0.062 * S]]) {
      const scr = makeMesh(`plug_r_screw_${idx}`, screwGeo, matContact);
      scr.position.set(-0.009 * S, panH * 0.5 + 0.005 * S, sz);
      grpR.add(scr);
    }
    screwGeo.dispose();

    const ledDotGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, 0.004 * S, 10);
    const ledDot = markNamedPart(makeMesh('plug_r_led_dot', ledDotGeo, matLed, false));
    ledDot.position.set(0.015 * S, panH * 0.5 + 0.005 * S, 0.046 * S);
    grpR.add(ledDot);
    ledDotGeo.dispose();

    // 1/4" TS contact shaft exiting at 90 degrees (+X local)
    const addXLathe = (partName, geo, mat, xOff, named = false) => {
      const m = makeMesh(partName, geo, mat);
      m.rotation.z = -Math.PI * 0.5;
      m.position.set(xOff, 0, 0.052 * S);
      grpR.add(named ? markNamedPart(m) : m);
      return m;
    };

    addXLathe('plug_r_hex_nut', hexNutGeo, matContact, 0.023 * S);
    addXLathe('plug_r_sleeve', sleeveGeo, matContact, 0.032 * S, true);
    addXLathe('plug_r_insulator', insulGeo, matInsulator, 0.0675 * S);
    addXLathe('plug_r_tip', tipGeo, matContact, 0.0715 * S, true);

    const matBadgeDecal = makeCanvasDecal('mat_plug_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E222A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F2E8D5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TS 6.35', w * 0.5, h * 0.5, w - 28);
    }, { width: 128, height: 64, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('plug_r_badge_decal', capMesh, matBadgeDecal, [0.024 * S, 0.014 * S], {
      face: '+y',
      surfaceOffset: 0.0022 * S,
      parent: grpR
    });

    plugRRes = { group: grpR, tipLocal: [0.087 * S, 0, 0.052 * S], tipRot: [0, Math.PI * 0.5, 0] };
  } else {
    plugRRes = buildStraightPlug('r', plugEndR, yawR);
  }

  bootGeo.dispose();
  barrelGeo.dispose();
  gripRingGeo.dispose();
  ledRingGeo.dispose();
  hexNutGeo.dispose();
  sleeveGeo.dispose();
  insulGeo.dispose();
  tipGeo.dispose();

  // 3. Optional woven Velcro cable tie strap + buckle + printed label (back-3/4 & top-down focal detail)
  if (L.hasVelcroStrap) {
    const strapZ = -L.rCoil - 0.002 * S;
    const strapY = 0.022 * S;
    const halfD = 0.036 * S;
    const halfH = 0.024 * S;
    const strapPts = [];
    const strapCount = 20;
    for (let i = 0; i < strapCount; i++) {
      const a = (i / strapCount) * Math.PI * 2;
      const cz = Math.cos(a);
      const sy = Math.sin(a);
      const sqZ = Math.sign(cz) * Math.pow(Math.abs(cz), 0.72) * halfD;
      const sqY = Math.sign(sy) * Math.pow(Math.abs(sy), 0.72) * halfH;
      strapPts.push([0, Math.max(0.003 * S, strapY + sqY), strapZ + sqZ]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, lodSeg(24, 16), 8, {
      closed: true,
      profile: 'strap',
      aspect: 0.26,
      normalHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh('cable_velcro_strap', strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.6));
    const buckleMesh = markNamedPart(makeMesh('cable_strap_buckle', buckleGeo, matBuckle));
    buckleMesh.position.set(0, strapY + halfH + 0.002 * S, strapZ - 0.016 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const tabGeo = makeRoundedBox(0.028 * S, 0.006 * S, 0.046 * S, 0.0025 * S, 1, 2.4);
    const tabMesh = markNamedPart(makeMesh('cable_strap_tab', tabGeo, matStrap));
    tabMesh.position.set(0, strapY + halfH + 0.0025 * S, strapZ + 0.014 * S);
    animGroup.add(tabMesh);
    tabGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_strap_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#22262E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PRO AUDIO', w * 0.5, h * 0.38, w - 28);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('20FT SHIELD', w * 0.5, h * 0.68, w - 28);
    }, { width: 128, height: 128, roughness: 0.58, metalness: 0.05 });
    mountSurfaceDecal('cable_strap_label', tabMesh, matTagDecal, [0.022 * S, 0.036 * S], {
      face: '+y',
      surfaceOffset: 0.0022 * S,
      parent: animGroup
    });
  }

  // 4. Secondary heat-shrink identification sleeves near coil transitions for silhouette balance
  const collarGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rCable * 1.16, -0.014 * S],
    [L.rCable * 1.16, 0.014 * S],
    [0, 0.014 * S]
  ], 10);
  const collarL = makeMesh('cable_id_sleeve_l', collarGeo, matBoot);
  collarL.position.set(L.rCoil * 0.74, L.rCable + 0.017 * S, L.rCoil * 0.76);
  collarL.rotation.set(Math.PI * 0.5, 0, -0.45);
  const collarR = makeMesh('cable_id_sleeve_r', collarGeo, matBoot);
  collarR.position.set(-L.rCoil * 0.74, L.rCable + 0.017 * S, L.rCoil * 0.76);
  collarR.rotation.set(Math.PI * 0.5, 0, 0.45);
  animGroup.add(collarL, collarR);
  collarGeo.dispose();

  // 5. Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.coilTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('plug_l', plugLRes.group, plugLRes.tipLocal, plugLRes.tipRot, {
    provides: 'pipe_port',
    accepts: ['vfx_status']
  });
  addSocket('plug_r', plugRRes.group, plugRRes.tipLocal, plugRRes.tipRot, {
    provides: 'pipe_port',
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_instrument_cable',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}