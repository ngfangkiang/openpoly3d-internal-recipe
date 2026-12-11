// Asset: urban_street_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Urban Street Light with stepped cast-iron plinth, recessed service hatch,
// swept cantilevered arm(s), finned LED cobra luminaire, and optional hanging civic banner.

export const meta = {
  id: 'urban_street_light',
  name: 'Urban Street Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'light', 'lamp', 'luminaire', 'modern', 'municipal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lamp_fx_main: 'Primary LED luminaire underside emitter anchor for volumetric light cone or glow VFX',
    banner_mount: 'Mid-pole side bracket mount for civic banners, street signs, or hanging planters',
    base_socket: 'Lower pole utility access point for cables or sidewalk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_graphite',
      options: ['metro_graphite', 'heritage_bronze', 'civic_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    armLayout: {
      type: 'select',
      group: 'structure',
      default: 'single',
      options: ['single', 'double']
    },
    hasCivicBanner: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Single Boulevard',
      values: { colorway: 'metro_graphite', accentColor: '', poleHeight: 3.4, armLayout: 'single', hasCivicBanner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Post',
      values: { colorway: 'civic_silver', accentColor: '', poleHeight: 2.6, armLayout: 'single', hasCivicBanner: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Double Median',
      values: { colorway: 'heritage_bronze', accentColor: '', poleHeight: 4.2, armLayout: 'double', hasCivicBanner: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Amber Night Avenue',
      values: { colorway: 'metro_graphite', accentColor: '#FF9E2C', poleHeight: 3.6, armLayout: 'single', hasCivicBanner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Cyan Plaza Lamp',
      values: { colorway: 'heritage_bronze', accentColor: '#00E5FF', poleHeight: 3.2, armLayout: 'double', hasCivicBanner: false, nightMode: true, scale: 0.95 }
    }
  },
  relatedAssets: [
    'urban_park_bench',
    'city_traffic_signal',
    'sidewalk_trash_bin',
    'metro_bus_stop_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_graphite', 'heritage_bronze', 'civic_silver'], 'metro_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.6, 4.2, 3.4);
  const armLayout = pick(options.armLayout, ['single', 'double'], 'single');
  const hasCivicBanner = options.hasCivicBanner !== undefined ? Boolean(options.hasCivicBanner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, armLayout, hasCivicBanner, nightMode, scale: scaleVal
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
    metro_graphite:  { pole: '#3A414A', trim: '#525964', brass: '#D4A24C', stone: '#7A828E', banner: '#2F6FD6', led: '#FFF1D0', badge: '#FF9E2C' },
    heritage_bronze: { pole: '#4B3E34', trim: '#6B5542', brass: '#E0AE52', stone: '#86827A', banner: '#C93B4B', led: '#FFCA7A', badge: '#F2C14E' },
    civic_silver:    { pole: '#8C97A4', trim: '#5B6572', brass: '#C79B4B', stone: '#8E969E', banner: '#3B8C5A', led: '#E3F6FF', badge: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_graphite;
  const ledHex = resolveHex(accentColor, pal.led);
  const bannerHex = pal.banner;

  const S = scaleVal;
  const poleH = poleHeight * S;
  const padH = 0.09 * S;
  const plinthH = 0.82 * S;
  const rPad = 0.30 * S;
  const rFlange = 0.225 * S;
  const rBase = 0.162 * S;
  const rPoleBot = 0.082 * S;
  const rPoleTop = 0.052 * S;
  const armMountY = poleH - 0.34 * S;
  const armTipY = poleH + 0.08 * S;
  const armReach = 0.94 * S;
  const bannerCenterY = poleH * 0.56;
  const bannerW = 0.36 * S;
  const bannerH = 0.78 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, poleH, padH, plinthH,
    rPad, rFlange, rBase, rPoleBot, rPoleTop,
    armMountY, armTipY, armReach,
    bannerCenterY, bannerW, bannerH, smoothness
  });

  const matStone = makeMat('mat_sl_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matPole = makeMat('mat_sl_pole', 'primary_surface', {
    color: pal.pole, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_sl_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_sl_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBanner = makeMat('mat_sl_banner', 'cloth_accent', {
    color: bannerHex, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_sl_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_sl_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.10,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.10,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_sl_status', 'emissive_core', {
    color: '#00E5FF', roughness: 0.14, metalness: 0.08,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_graphite;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sl_stone) matByName.mat_sl_stone.color.set(p.stone);
    if (matByName.mat_sl_pole) matByName.mat_sl_pole.color.set(p.pole);
    if (matByName.mat_sl_trim) matByName.mat_sl_trim.color.set(p.trim);
    if (matByName.mat_sl_brass) matByName.mat_sl_brass.color.set(p.brass);
    if (matByName.mat_sl_banner) matByName.mat_sl_banner.color.set(p.banner);
    if (matByName.mat_sl_led) {
      matByName.mat_sl_led.color.set(lHex);
      setDayEmissive(matByName.mat_sl_led, lHex, 0.10);
      setNightEmissive(matByName.mat_sl_led, lHex, 1.65);
    }
    if (matByName.mat_sl_status) {
      setDayEmissive(matByName.mat_sl_status, '#00E5FF', 0.12);
      setNightEmissive(matByName.mat_sl_status, '#00E5FF', 1.15);
    }
  });

  // 1. Stepped Concrete Pad & Cast-Iron Plinth
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad, 0],
    [L.rPad, L.padH * 0.68],
    [L.rPad * 0.91, L.padH],
    [0, L.padH]
  ], 8, null, 35);
  const padMesh = markNamedPart(makeMesh('sl_concrete_pad', padGeo, matStone));
  animGroup.add(padMesh);
  padGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, L.padH - 0.012 * S],
    [L.rFlange, L.padH - 0.012 * S],
    [L.rFlange, L.padH + 0.032 * S],
    [L.rFlange * 0.90, L.padH + 0.056 * S],
    [0, L.padH + 0.056 * S]
  ], 16, null, 35);
  const flangeMesh = markNamedPart(makeMesh('sl_base_flange', flangeGeo, matTrim));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.036 * S, 6));
  const washerGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.010 * S, 8);
  for (const [bi, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const bx = Math.cos(ang) * (L.rFlange * 0.82);
    const bz = Math.sin(ang) * (L.rFlange * 0.82);
    const bolt = makeMesh(`sl_anchor_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, L.padH + 0.062 * S, bz);
    animGroup.add(bolt);
    const washer = makeMesh(`sl_anchor_washer_${bi + 1}`, washerGeo, matPole);
    washer.position.set(bx, L.padH + 0.048 * S, bz);
    animGroup.add(washer);
  }
  boltGeo.dispose();
  washerGeo.dispose();

  const pedestalGeo = makeLatheProfile([
    [0, L.padH + 0.035 * S],
    [L.rBase, L.padH + 0.035 * S],
    [L.rBase * 0.98, L.padH + 0.14 * S],
    [L.rBase * 0.86, L.plinthH * 0.62],
    [L.rBase * 0.74, L.plinthH - 0.08 * S],
    [L.rBase * 0.84, L.plinthH - 0.04 * S],
    [L.rBase * 0.78, L.plinthH],
    [0, L.plinthH]
  ], 16, null, 35);
  const pedestalMesh = markNamedPart(makeMesh('sl_base_pedestal', pedestalGeo, matPole));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.068 * S, 0], [0.020 * S, 0.19 * S], [0, 0.19 * S]],
    0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [gi, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
    const gusset = makeMesh(`sl_base_gusset_${gi + 1}`, gussetGeo, matTrim);
    gusset.position.set(Math.cos(ang) * (L.rBase * 0.84), L.padH + 0.045 * S, Math.sin(ang) * (L.rBase * 0.84));
    gusset.rotation.y = -ang;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Recessed Service Hatch (-X side) + Municipal ID Plaque (+Z front)
  const hatchFrameGeo = makeRecessedPanel(0.036 * S, 0.28 * S, 0.14 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
  const hatchFrame = markNamedPart(makeMesh('sl_service_hatch_frame', hatchFrameGeo, matTrim));
  hatchFrame.position.set(-0.128 * S, 0.46 * S, 0);
  animGroup.add(hatchFrame);
  hatchFrameGeo.dispose();

  const hatchDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.236 * S, 0.104 * S, 0.004 * S, 1, 2.4));
  const hatchDoor = markNamedPart(makeMesh('sl_service_hatch_door', hatchDoorGeo, matPole));
  hatchDoor.position.set(-0.140 * S, 0.46 * S, 0);
  animGroup.add(hatchDoor);
  hatchDoorGeo.dispose();

  const hatchLatchGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 8);
  const hatchLatch = makeMesh('sl_hatch_latch', hatchLatchGeo, matBrass);
  hatchLatch.rotation.z = Math.PI * 0.5;
  hatchLatch.position.set(-0.150 * S, 0.51 * S, 0.024 * S);
  animGroup.add(hatchLatch);
  hatchLatchGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_sl_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#22262C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#22262C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.16);
    ctx2d.lineTo(w * 0.34, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.52);
    ctx2d.lineTo(w * 0.44, h * 0.84);
    ctx2d.lineTo(w * 0.68, h * 0.46);
    ctx2d.lineTo(w * 0.52, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('sl_hatch_hazard_decal', hatchDoor, matHazardDecal, [0.068 * S, 0.068 * S], {
    face: '-x',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const idPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const idPlaque = makeMesh('sl_municipal_plaque', idPlaqueGeo, matBrass);
  idPlaque.position.set(0, 0.62 * S, 0.126 * S);
  animGroup.add(idPlaque);
  idPlaqueGeo.dispose();

  // 2. Tapered Pole Column, Collars & Top Finial
  const poleGeo = makeLatheProfile([
    [0, L.plinthH - 0.04 * S],
    [L.rPoleBot, L.plinthH - 0.04 * S],
    [L.rPoleBot * 0.88, L.plinthH + (L.poleH - L.plinthH) * 0.45],
    [L.rPoleTop, L.poleH],
    [0, L.poleH]
  ], 16, null, 35);
  const poleMesh = markNamedPart(makeMesh('sl_pole_column', poleGeo, matPole));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const collarSpecs = [
    ['sl_collar_lower', L.plinthH + 0.01 * S, L.rPoleBot * 1.34, 0.065 * S],
    ['sl_collar_mid', L.poleH * 0.46, L.rPoleBot * 1.12, 0.046 * S],
    ['sl_collar_top', L.poleH - 0.04 * S, L.rPoleTop * 1.38, 0.058 * S]
  ];
  for (const [cName, cY, cR, cH] of collarSpecs) {
    const cGeo = makeLatheProfile([
      [0, -cH * 0.5],
      [cR * 0.90, -cH * 0.5],
      [cR, 0],
      [cR * 0.90, cH * 0.5],
      [0, cH * 0.5]
    ], 16, null, 35);
    const cMesh = makeMesh(cName, cGeo, matTrim);
    cMesh.position.set(0, cY, 0);
    animGroup.add(cMesh);
    cGeo.dispose();
  }

  const finialGeo = makeLatheProfile([
    [0, L.poleH - 0.01 * S],
    [L.rPoleTop * 1.12, L.poleH - 0.01 * S],
    [L.rPoleTop * 0.95, L.poleH + 0.045 * S],
    [L.rPoleTop * 0.42, L.poleH + 0.095 * S],
    [0, L.poleH + 0.115 * S]
  ], 14, null, 35);
  const finialMesh = markNamedPart(makeMesh('sl_top_finial', finialGeo, matBrass));
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Cantilevered Arm(s) & Finned LED Cobra Luminaire(s)
  const armDirs = armLayout === 'double' ? [1, -1] : [1];
  const headPartsForCollider = [];

  for (const dirZ of armDirs) {
    const tag = dirZ > 0 ? 'fwd' : 'aft';

    const armClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.13 * S, 0.145 * S, 0.014 * S, 1, 2.4));
    const armClamp = makeMesh(`sl_arm_clamp_${tag}`, armClampGeo, matTrim);
    armClamp.position.set(0, L.armMountY, dirZ * 0.015 * S);
    animGroup.add(armClamp);
    armClampGeo.dispose();

    const clampBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.155 * S, 6);
    for (const [cbi, cyOff] of [-0.036 * S, 0.036 * S].entries()) {
      const cb = makeMesh(`sl_arm_clamp_bolt_${tag}_${cbi + 1}`, clampBoltGeo, matBrass);
      cb.rotation.z = Math.PI * 0.5;
      cb.position.set(0, L.armMountY + cyOff, dirZ * 0.052 * S);
      animGroup.add(cb);
    }
    clampBoltGeo.dispose();

    const armPts = [
      [0, L.armMountY, 0],
      [0, L.armMountY + 0.14 * S, dirZ * L.armReach * 0.28],
      [0, L.armMountY + 0.34 * S, dirZ * L.armReach * 0.62],
      [0, L.armTipY, dirZ * L.armReach]
    ];
    const armGeo = makeTaperedTube(armPts, [0.036 * S, 0.031 * S, 0.026 * S, 0.023 * S], 18, 12, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`sl_arm_tube_${tag}`, armGeo, matPole));
    animGroup.add(armMesh);
    armGeo.dispose();

    const braceMesh = makeStrutBetween(
      `sl_arm_brace_${tag}`,
      [0, L.armMountY - 0.30 * S, dirZ * 0.02 * S],
      [0, L.armMountY + 0.24 * S, dirZ * L.armReach * 0.45],
      [0.015 * S, 0.013 * S],
      matTrim,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    headPartsForCollider.push(braceMesh);

    const scrollPts = [
      [0, L.armMountY - 0.06 * S, dirZ * 0.05 * S],
      [0, L.armMountY - 0.02 * S, dirZ * L.armReach * 0.18],
      [0, L.armMountY + 0.10 * S, dirZ * L.armReach * 0.26]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.010 * S, 0.010 * S, 0.009 * S], 10, 8, { capEnds: true });
    const scrollMesh = makeMesh(`sl_arm_scroll_${tag}`, scrollGeo, matBrass);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const zHead = dirZ * (L.armReach + 0.18 * S);
    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.11 * S, 0.012 * S, 1, 2.3));
    const knuckle = makeMesh(`sl_head_knuckle_${tag}`, knuckleGeo, matTrim);
    knuckle.position.set(0, L.armTipY, dirZ * (L.armReach - 0.01 * S));
    animGroup.add(knuckle);
    knuckleGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.095 * S, 0.46 * S, 0.028 * S, 2, L.smoothness, 0.84));
    const hood = markNamedPart(makeMesh(`sl_luminaire_hood_${tag}`, hoodGeo, matPole));
    hood.position.set(0, L.armTipY + 0.022 * S, zHead);
    animGroup.add(hood);
    headPartsForCollider.push(hood);
    hoodGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.30 * S, 0.004 * S, 1, 2.2));
    for (const [fi, fx] of [-0.066 * S, -0.022 * S, 0.022 * S, 0.066 * S].entries()) {
      const fin = makeMesh(`sl_cooling_fin_${tag}_${fi + 1}`, finGeo, matTrim);
      fin.position.set(fx, L.armTipY + 0.072 * S, zHead - dirZ * 0.02 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const sensorGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.024 * S, 0.030 * S],
      [0.016 * S, 0.042 * S],
      [0, 0.044 * S]
    ], 10, null, 35);
    const sensor = makeMesh(`sl_photocell_${tag}`, sensorGeo, matBrass);
    sensor.position.set(0, L.armTipY + 0.062 * S, zHead - dirZ * 0.15 * S);
    animGroup.add(sensor);
    sensorGeo.dispose();

    const diodeGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const diode = makeMesh(`sl_status_diode_${tag}`, diodeGeo, matStatus, false);
    diode.position.set(0, L.armTipY + 0.104 * S, zHead - dirZ * 0.15 * S);
    animGroup.add(diode);
    diodeGeo.dispose();

    const bezelGeo = makeRecessedPanel(0.25 * S, 0.046 * S, 0.41 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '-y' });
    const bezel = markNamedPart(makeMesh(`sl_luminaire_bezel_${tag}`, bezelGeo, matTrim));
    bezel.position.set(0, L.armTipY - 0.036 * S, zHead);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const ledGeo = makeRoundedBox(0.185 * S, 0.014 * S, 0.34 * S, 0.004 * S, 1, 2.2);
    const ledCore = markNamedPart(makeMesh(`sl_led_emitter_${tag}`, ledGeo, matLed, false));
    ledCore.position.set(0, L.armTipY - 0.040 * S, zHead);
    animGroup.add(ledCore);
    ledGeo.dispose();

    const lensGeo = makeRoundedBox(0.192 * S, 0.010 * S, 0.346 * S, 0.004 * S, 1, 2.2);
    const lens = makeMesh(`sl_diffuser_lens_${tag}`, lensGeo, matGlass, false);
    lens.position.set(0, L.armTipY - 0.056 * S, zHead);
    animGroup.add(lens);
    lensGeo.dispose();
  }

  // 4. Optional Civic Street Banner (+X Asymmetric Accent)
  const xBannerStart = 0.115 * S;
  const xBannerCenter = xBannerStart + L.bannerW * 0.5;
  if (hasCivicBanner) {
    const yArmTop = L.bannerCenterY + L.bannerH * 0.5 + 0.034 * S;
    const yArmBot = L.bannerCenterY - L.bannerH * 0.5 - 0.034 * S;
    const xArmEnd = xBannerStart + L.bannerW + 0.045 * S;

    const bClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.056 * S, 0.16 * S, 0.010 * S, 1, 2.3));
    const bCapGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);

    for (const [bi, by] of [yArmTop, yArmBot].entries()) {
      const bTag = bi === 0 ? 'top' : 'bot';
      const bClamp = makeMesh(`sl_banner_clamp_${bTag}`, bClampGeo, matTrim);
      bClamp.position.set(0, by, 0);
      animGroup.add(bClamp);

      const bArmGeo = makeTaperedTube([[0, by, 0], [xArmEnd, by, 0]], [0.016 * S, 0.013 * S], 8, 8, { capEnds: true });
      const bArm = makeMesh(`sl_banner_arm_${bTag}`, bArmGeo, matPole);
      animGroup.add(bArm);
      bArmGeo.dispose();

      const bCap = makeMesh(`sl_banner_cap_${bTag}`, bCapGeo, matBrass);
      bCap.position.set(xArmEnd + 0.008 * S, by, 0);
      animGroup.add(bCap);

      for (const [ri, rx] of [xBannerCenter - L.bannerW * 0.30, xBannerCenter + L.bannerW * 0.30].entries()) {
        const ring = makeMesh(`sl_banner_ring_${bTag}_${ri + 1}`, ringGeo, matBrass);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(rx, bi === 0 ? by - 0.018 * S : by + 0.018 * S, 0);
        animGroup.add(ring);
      }
    }
    bClampGeo.dispose();
    bCapGeo.dispose();
    ringGeo.dispose();

    const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.014 * S, {
      segX: 8, segY: 12, curveZ: 0.018 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: true
    });
    const bannerMesh = markNamedPart(makeMesh('sl_civic_banner', bannerGeo, matBanner));
    bannerMesh.position.set(xBannerCenter, L.bannerCenterY, 0);
    animGroup.add(bannerMesh);
    bannerGeo.dispose();

    const matBannerDecal = makeCanvasDecal('mat_sl_banner_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = pal.badge;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, w * 0.24, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.22);
      ctx2d.lineTo(w * 0.62, h * 0.38);
      ctx2d.lineTo(w * 0.5, h * 0.48);
      ctx2d.lineTo(w * 0.38, h * 0.38);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('METRO', w * 0.5, h * 0.68, w - 56);
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('AVENUE', w * 0.5, h * 0.78, w - 56);
    }, { width: 256, height: 512, roughness: 0.72, metalness: 0.04 });

    mountSurfaceDecal('sl_banner_decal_front', bannerMesh, matBannerDecal, [L.bannerW * 0.88, L.bannerH * 0.88], {
      face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('sl_banner_decal_back', bannerMesh, matBannerDecal, [L.bannerW * 0.88, L.bannerH * 0.88], {
      face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });
  }

  // 5. Standard Sockets & Colliders
  addSocket('lamp_fx_main', animGroup, [0, L.armTipY - 0.068 * S, L.armReach + 0.18 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('banner_mount', animGroup, [xBannerCenter, L.bannerCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('base_socket', animGroup, [-0.155 * S, 0.46 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([padMesh, pedestalMesh, poleMesh], {
    name: 'col_sl_pole',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (headPartsForCollider.length > 0) {
    addAutoCollider(headPartsForCollider, {
      name: 'col_sl_luminaire',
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