// Asset: toilet_bowl_brush | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized ceramic caddy with pull-out drip tray, rear airflow louvers, and liftable ergonomic bowl brush.

export const meta = {
  id: 'toilet_bowl_brush',
  name: 'Stylized Bowl Brush & Caddy',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.14,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_drawer', 'bathroom_fixture', 'customizable_colorway'],
  sceneTags: ['bathroom', 'brush', 'toilet_brush', 'caddy', 'cleaning', 'interior', 'ceramic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow ceramic caddy cavity above the drainage grate',
    top_stack: 'Top handle pommel anchor moving with the liftable bowl brush'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_matte',
      options: ['ceramic_matte', 'nordic_slate', 'spa_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brushHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.50,
      step: 0.02
    },
    hasRimScrubber: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.80,
      max: 1.50,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic Matte Caddy',
      values: { colorway: 'ceramic_matte', accentColor: '', brushHeight: 0.42, hasRimScrubber: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Brush',
      values: { colorway: 'nordic_slate', accentColor: '', brushHeight: 0.34, hasRimScrubber: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Lifted Spa Sage Brush',
      values: { colorway: 'spa_sage', accentColor: '', brushHeight: 0.50, hasRimScrubber: true, openAmount: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'UV Hygiene Mode',
      values: { colorway: 'nordic_slate', accentColor: '#00E5FF', brushHeight: 0.44, hasRimScrubber: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Open Inspect',
      values: { colorway: 'ceramic_matte', accentColor: '#FF9E2C', brushHeight: 0.40, hasRimScrubber: false, openAmount: 0.7, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'bathroom_plunger_caddy',
    'pedestal_trash_bin',
    'bamboo_towel_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_matte', 'nordic_slate', 'spa_sage'], 'ceramic_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brushHeight = clamp(options.brushHeight, 0.34, 0.50, 0.42);
  const hasRimScrubber = options.hasRimScrubber !== undefined ? Boolean(options.hasRimScrubber) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.50, 1.0);

  setAppliedOptions({
    colorway, accentColor, brushHeight, hasRimScrubber, openAmount, nightMode, scale: scaleVal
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
    ceramic_matte: {
      ceramic: '#F2ECE1',
      rubber: '#3C424A',
      wood: '#B98752',
      metal: '#D4A24C',
      bristle: '#2F353E',
      silicone: '#7A9BAE',
      led: '#00E5FF'
    },
    nordic_slate: {
      ceramic: '#49525E',
      rubber: '#262B32',
      wood: '#D8BC94',
      metal: '#C0CBD6',
      bristle: '#22272F',
      silicone: '#3B7DD8',
      led: '#00E5FF'
    },
    spa_sage: {
      ceramic: '#8FA695',
      rubber: '#3A443E',
      wood: '#7E5434',
      metal: '#DFB668',
      bristle: '#E6DFD2',
      silicone: '#5C7A67',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_matte;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = brushHeight * S;
  const rCaddyBase = 0.068 * S;
  const rCaddyBelly = 0.074 * S;
  const rCaddyTop = 0.064 * S;
  const rCaddyInner = 0.052 * S;
  const basePadH = 0.010 * S;
  const plinthH = 0.044 * S;
  const cavityFloorY = basePadH + plinthH + 0.004 * S;
  const caddyH = Math.min(0.185 * S, totalH * 0.44);
  const trayW = 0.072 * S;
  const trayH = 0.026 * S;
  const trayD = 0.084 * S;
  const trayStroke = 0.064 * S;
  const brushRestY = cavityFloorY + 0.014 * S;
  const liftStroke = caddyH + 0.036 * S;
  const headCenterY = 0.040 * S;
  const rBristleCore = 0.016 * S;
  const bristleLen = 0.025 * S;
  const rShaft = 0.0075 * S;
  const handleLen = Math.min(0.138 * S, totalH * 0.34);
  const rHandle = 0.0155 * S;
  const splashLidY = caddyH - brushRestY + 0.002 * S;
  const shaftTopY = totalH - brushRestY - handleLen;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, totalH, rCaddyBase, rCaddyBelly, rCaddyTop, rCaddyInner,
    basePadH, plinthH, cavityFloorY, caddyH,
    trayW, trayH, trayD, trayStroke,
    brushRestY, liftStroke, headCenterY, rBristleCore, bristleLen,
    rShaft, handleLen, rHandle, splashLidY, shaftTopY, smoothVal
  });

  const matCeramic = makeMat('mat_caddy_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.28,
    clearcoatRoughness: 0.22,
    hdrClearcoat: 0.48,
    hdrClearcoatRoughness: 0.16,
    weathering: roleProfile.weatheringPreset || 'none'
  });
  const matRubber = makeMat('mat_rubber_base', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_metal_shaft', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBristle = makeMat('mat_bristle_nylon', 'cloth_accent', {
    color: pal.bristle,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSilicone = makeMat('mat_rim_silicone', 'secondary_trim', {
    color: pal.silicone,
    roughness: 0.60,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_caddy_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313A';
    ctx2d.beginPath();
    ctx2d.roundRect(6, 6, w - 12, h - 12, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#7ED6F4';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 28);
    ctx2d.bezierCurveTo(64, 54, 66, 78, 46, 92);
    ctx2d.bezierCurveTo(26, 78, 28, 54, 46, 28);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2ECE1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE', 78, h * 0.52, w - 96);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_matte;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_caddy_ceramic) matByName.mat_caddy_ceramic.color.set(p.ceramic);
    if (matByName.mat_rubber_base) matByName.mat_rubber_base.color.set(p.rubber);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.wood);
    if (matByName.mat_metal_shaft) matByName.mat_metal_shaft.color.set(p.metal);
    if (matByName.mat_bristle_nylon) matByName.mat_bristle_nylon.color.set(p.bristle);
    if (matByName.mat_rim_silicone) matByName.mat_rim_silicone.color.set(p.silicone);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.16);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  const segMain = lodSeg(24, 14);
  const segSmall = lodSeg(14, 8);

  // 1. Weighted ceramic caddy with true hollow interior and anti-slip rubber foot
  const basePadGeo = makeLatheProfile([
    [0, 0],
    [L.rCaddyBase * 0.96, 0],
    [L.rCaddyBase * 1.01, L.basePadH * 0.45],
    [L.rCaddyBase * 0.98, L.basePadH],
    [0, L.basePadH]
  ], segMain);
  const basePad = markNamedPart(makeMesh('caddy_base_pad', basePadGeo, matRubber));
  animGroup.add(basePad);
  basePadGeo.dispose();

  const caddyGeo = makeLatheProfile([
    [0, L.basePadH],
    [L.rCaddyBase * 0.98, L.basePadH],
    [L.rCaddyBase, L.basePadH + L.plinthH * 0.85],
    [L.rCaddyBase * 0.97, L.basePadH + L.plinthH],
    [L.rCaddyBelly, L.basePadH + L.plinthH + (L.caddyH - L.basePadH - L.plinthH) * 0.36],
    [L.rCaddyBelly * 0.98, L.caddyH - 0.036 * S],
    [L.rCaddyTop, L.caddyH - 0.008 * S],
    [L.rCaddyTop - 0.005 * S, L.caddyH],
    [L.rCaddyInner + 0.004 * S, L.caddyH],
    [L.rCaddyInner, L.caddyH - 0.008 * S],
    [L.rCaddyInner, L.cavityFloorY + 0.006 * S],
    [L.rCaddyInner - 0.006 * S, L.cavityFloorY],
    [0, L.cavityFloorY]
  ], segMain);
  const caddyMesh = markNamedPart(makeMesh('caddy_vessel', caddyGeo, matCeramic));
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  // Internal drainage grate ribs inside hollow cavity
  const grateHubGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.012 * S, 0.011 * S],
    [0, 0.011 * S]
  ], segSmall);
  const grateHub = makeMesh('caddy_drain_hub', grateHubGeo, matRubber);
  grateHub.position.set(0, L.cavityFloorY, 0);
  animGroup.add(grateHub);
  grateHubGeo.dispose();

  const ribGeo = makeRoundedBox(L.rCaddyInner * 1.72, 0.010 * S, 0.008 * S, 0.003 * S, 1, L.smoothVal);
  for (let i = 0; i < 4; i++) {
    const rib = makeMesh(`caddy_drain_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(0, L.cavityFloorY + 0.005 * S, 0);
    rib.rotation.y = (i * Math.PI) / 4;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Brushed metal collar bezel + UV hygiene LED accent ring
  const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCaddyInner + 0.002 * S, L.caddyH - 0.003 * S],
    [L.rCaddyTop + 0.003 * S, L.caddyH - 0.003 * S],
    [L.rCaddyTop + 0.004 * S, L.caddyH + 0.004 * S],
    [L.rCaddyInner + 0.003 * S, L.caddyH + 0.004 * S],
    [L.rCaddyInner + 0.002 * S, L.caddyH - 0.003 * S]
  ], segMain));
  const rimCollar = markNamedPart(makeMesh('caddy_rim_collar', rimCollarGeo, matMetal));
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCaddyTop + 0.002 * S, 0.0028 * S, 8, segMain);
  const ledRing = markNamedPart(makeMesh('caddy_status_led_ring', ledRingGeo, matLed, false));
  ledRing.rotation.x = Math.PI / 2;
  ledRing.position.set(0, L.caddyH - 0.011 * S, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // Front brand medallion + canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.009 * S, 0.004 * S, 2, L.smoothVal));
  const frontPlaque = markNamedPart(makeMesh('caddy_front_plaque', plaqueGeo, matMetal));
  frontPlaque.position.set(0, L.basePadH + L.plinthH + (L.caddyH - L.basePadH - L.plinthH) * 0.45, L.rCaddyBelly - 0.001 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('caddy_brand_decal', frontPlaque, matBadgeDecal, [0.048 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back 3/4 detail: recessed ventilation louver bay + airflow slats + rear bumpers
  const ventBayGeo = makeRecessedPanel(0.052 * S, 0.072 * S, 0.014 * S, 0.007 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' });
  const ventBay = markNamedPart(makeMesh('caddy_rear_vent_bay', ventBayGeo, matRubber));
  const ventY = L.basePadH + L.plinthH + (L.caddyH - L.basePadH - L.plinthH) * 0.48;
  ventBay.position.set(0, ventY, -(L.rCaddyBelly - 0.002 * S));
  animGroup.add(ventBay);
  ventBayGeo.dispose();

  const slatGeo = makeRoundedBox(0.036 * S, 0.0055 * S, 0.008 * S, 0.002 * S, 1, L.smoothVal);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`caddy_vent_slat_${i + 1}`, slatGeo, matMetal);
    slat.position.set(0, ventY - 0.021 * S + i * 0.014 * S, -(L.rCaddyBelly + 0.002 * S));
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const bumperGeo = makeRoundedBox(0.014 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, L.smoothVal);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bumper = makeMesh(`caddy_rear_bumper_${tag}`, bumperGeo, matRubber);
    bumper.position.set(sgn * 0.036 * S, L.basePadH + L.plinthH * 0.55, -(L.rCaddyBase - 0.004 * S));
    bumper.rotation.y = sgn * -0.46;
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Subtle side drain bolt accent on -X
  const drainPlugGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
  const drainPlug = makeMesh('caddy_side_drain_plug', drainPlugGeo, matMetal);
  drainPlug.rotation.z = Math.PI / 2;
  drainPlug.position.set(-(L.rCaddyBase + 0.001 * S), L.basePadH + L.plinthH * 0.52, 0);
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  // Optional asymmetric side clip loop on +X when rim scrubber kit is active
  if (hasRimScrubber) {
    const hookPts = [
      [L.rCaddyBelly - 0.008 * S, L.caddyH - 0.024 * S, 0],
      [L.rCaddyBelly + 0.010 * S, L.caddyH - 0.026 * S, 0],
      [L.rCaddyBelly + 0.014 * S, L.caddyH - 0.046 * S, 0],
      [L.rCaddyBelly + 0.006 * S, L.caddyH - 0.062 * S, 0],
      [L.rCaddyBelly - 0.006 * S, L.caddyH - 0.056 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0045 * S, 14, 8, { profile: 'round' });
    const sideHook = markNamedPart(makeMesh('caddy_side_utility_hook', hookGeo, matMetal));
    animGroup.add(sideHook);
    hookGeo.dispose();
  }

  // 2. Pull-out drip tray drawer (prismatic_slide along +Z)
  const trayBayGeo = makeRecessedPanel(L.trayW + 0.014 * S, L.trayH + 0.012 * S, 0.016 * S, 0.006 * S, 0.011 * S, 0.003 * S, { upAxis: '+z' });
  const trayBay = markNamedPart(makeMesh('caddy_drip_bay_frame', trayBayGeo, matRubber));
  trayBay.position.set(0, L.basePadH + L.plinthH * 0.50, L.rCaddyBase - 0.002 * S);
  animGroup.add(trayBay);
  trayBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_drip_pivot', animGroup, [0, L.basePadH + L.plinthH * 0.50, L.rCaddyBase + 0.004 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_drip_offset', { pos: [0, 0, openAmount * L.trayStroke * 0.72] });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.007 * S, L.trayH * 0.72, 0.003 * S, { upAxis: '+y' });
  const trayBox = markNamedPart(makeMesh('drip_tray_box', trayBoxGeo, matSilicone));
  trayBox.position.set(0, 0, -L.trayD * 0.5);
  drawerOff.add(trayBox);
  trayBoxGeo.dispose();

  const trayFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.006 * S, L.trayH + 0.004 * S, 0.010 * S, 0.004 * S, 2, L.smoothVal));
  const trayFace = markNamedPart(makeMesh('drip_tray_face', trayFaceGeo, matCeramic));
  trayFace.position.set(0, 0, 0.003 * S);
  drawerOff.add(trayFace);
  trayFaceGeo.dispose();

  const trayPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.007 * S, 0.010 * S, 0.003 * S, 1, L.smoothVal));
  const trayPull = markNamedPart(makeMesh('drip_tray_pull', trayPullGeo, matMetal));
  trayPull.position.set(0, 0, 0.011 * S);
  drawerOff.add(trayPull);
  trayPullGeo.dispose();

  // 3. Liftable ergonomic bowl brush (prismatic_slide along +Y)
  const brushPivot = markNamedPart(mountPivotAtLocal('brush_lift_pivot', animGroup, [0, L.brushRestY, 0], {
    role: 'brush_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.liftStroke] },
    defaultOpenRatio: openAmount
  }));
  const brushOff = makeOffsetGroup(brushPivot, 'brush_lift_offset', { pos: [0, openAmount * L.liftStroke, 0] });

  // Central stainless steel shaft
  const shaftGeo = makeLatheProfile([
    [0, L.headCenterY],
    [L.rShaft * 1.25, L.headCenterY],
    [L.rShaft, L.headCenterY + 0.018 * S],
    [L.rShaft, L.shaftTopY + 0.010 * S],
    [0, L.shaftTopY + 0.010 * S]
  ], segSmall);
  const shaftMesh = markNamedPart(makeMesh('brush_metal_shaft', shaftGeo, matMetal));
  brushOff.add(shaftMesh);
  shaftGeo.dispose();

  // Domed splash-guard lid + silicone underside gasket (seats cleanly on caddy rim when docked)
  const splashGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.splashLidY],
    [L.rCaddyTop + 0.005 * S, L.splashLidY],
    [L.rCaddyTop + 0.004 * S, L.splashLidY + 0.006 * S],
    [L.rCaddyTop * 0.72, L.splashLidY + 0.018 * S],
    [L.rShaft * 2.1, L.splashLidY + 0.026 * S],
    [L.rShaft * 1.7, L.splashLidY + 0.032 * S],
    [0, L.splashLidY + 0.032 * S]
  ], segMain));
  const splashLid = markNamedPart(makeMesh('brush_splash_lid', splashGeo, matCeramic));
  brushOff.add(splashLid);
  splashGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rCaddyInner + 0.002 * S, 0.004 * S, 8, segMain);
  const gasketMesh = makeMesh('brush_splash_gasket', gasketGeo, matSilicone);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.splashLidY - 0.001 * S, 0);
  brushOff.add(gasketMesh);
  gasketGeo.dispose();

  // Ergonomic wooden handle + metal ferrule + grip rings + top hanging loop
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shaftTopY - 0.006 * S],
    [L.rShaft * 1.45, L.shaftTopY - 0.006 * S],
    [L.rHandle * 0.92, L.shaftTopY + 0.014 * S],
    [0, L.shaftTopY + 0.014 * S]
  ], segSmall));
  const ferrule = markNamedPart(makeMesh('brush_handle_ferrule', ferruleGeo, matMetal));
  brushOff.add(ferrule);
  ferruleGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, L.shaftTopY + 0.012 * S],
    [L.rHandle * 0.90, L.shaftTopY + 0.012 * S],
    [L.rHandle * 1.06, L.shaftTopY + L.handleLen * 0.36],
    [L.rHandle * 1.12, L.shaftTopY + L.handleLen * 0.68],
    [L.rHandle * 0.94, L.shaftTopY + L.handleLen - 0.014 * S],
    [0, L.shaftTopY + L.handleLen - 0.014 * S]
  ], segMain);
  const handleMesh = markNamedPart(makeMesh('brush_handle_grip', handleGeo, matWood));
  brushOff.add(handleMesh);
  handleGeo.dispose();

  const gripBandGeo = new THREE.TorusGeometry(L.rHandle * 0.99, 0.0024 * S, 6, segSmall);
  for (let i = 0; i < 3; i++) {
    const band = makeMesh(`brush_grip_band_${i + 1}`, gripBandGeo, matRubber);
    band.rotation.x = Math.PI / 2;
    band.position.set(0, L.shaftTopY + 0.024 * S + i * 0.011 * S, 0);
    brushOff.add(band);
  }
  gripBandGeo.dispose();

  const pommelY = L.shaftTopY + L.handleLen - 0.016 * S;
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, pommelY],
    [L.rHandle * 0.96, pommelY],
    [L.rHandle * 0.90, pommelY + 0.010 * S],
    [L.rHandle * 0.56, pommelY + 0.016 * S],
    [0, pommelY + 0.016 * S]
  ], segSmall));
  const pommel = markNamedPart(makeMesh('brush_handle_pommel', pommelGeo, matMetal));
  brushOff.add(pommel);
  pommelGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(0.012 * S, 0.0028 * S, 8, segSmall);
  const hangLoop = markNamedPart(makeMesh('brush_hang_loop', loopGeo, matMetal));
  hangLoop.position.set(0, pommelY + 0.024 * S, 0);
  brushOff.add(hangLoop);
  loopGeo.dispose();

  // Sculpted bristle head core + soft bristle dome + 3 staggered radial tuft tiers
  const coreGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rBristleCore * 0.85, 0.016 * S],
    [L.rBristleCore * 1.15, L.headCenterY],
    [L.rBristleCore * 0.92, L.headCenterY + 0.030 * S],
    [L.rShaft * 1.4, L.headCenterY + 0.044 * S],
    [0, L.headCenterY + 0.044 * S]
  ], segSmall);
  const headCore = markNamedPart(makeMesh('brush_head_core', coreGeo, matRubber));
  brushOff.add(headCore);
  coreGeo.dispose();

  const domeGeo = makeSmoothBlob(L.rBristleCore + L.bristleLen * 0.62, {
    wSeg: 12, hSeg: 9, amp: 0.07, freq: 5.0, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 19
  });
  const bristleDome = markNamedPart(makeMesh('brush_bristle_dome', domeGeo, matBristle));
  bristleDome.position.set(0, L.headCenterY, 0);
  brushOff.add(bristleDome);
  domeGeo.dispose();

  const tuftGeo = makeLatheProfile([
    [0, 0],
    [0.0052 * S, 0],
    [0.0064 * S, L.bristleLen * 0.65],
    [0.0038 * S, L.bristleLen],
    [0, L.bristleLen + 0.002 * S]
  ], 6);
  const tuftTiers = [
    { name: 'low', y: L.headCenterY - 0.016 * S, count: 6, tilt: 2.02, rad: L.rBristleCore * 0.86 },
    { name: 'mid', y: L.headCenterY + 0.002 * S, count: 8, tilt: 1.56, rad: L.rBristleCore * 1.02 },
    { name: 'top', y: L.headCenterY + 0.020 * S, count: 6, tilt: 1.12, rad: L.rBristleCore * 0.88 }
  ];
  for (const tier of tuftTiers) {
    for (let i = 0; i < tier.count; i++) {
      const ang = (i / tier.count) * Math.PI * 2 + (tier.name === 'mid' ? 0.22 : 0);
      const tuft = makeMesh(`brush_tuft_${tier.name}_${i + 1}`, tuftGeo, matBristle, false);
      tuft.position.set(Math.cos(ang) * tier.rad, tier.y, Math.sin(ang) * tier.rad);
      tuft.rotation.set(0, -ang + Math.PI * 0.5, 0);
      tuft.rotateX(tier.tilt);
      brushOff.add(tuft);
    }
  }
  const bottomTuft = makeMesh('brush_tuft_tip', tuftGeo, matBristle, false);
  bottomTuft.position.set(0, 0.016 * S, 0);
  bottomTuft.rotation.x = Math.PI;
  brushOff.add(bottomTuft);
  tuftGeo.dispose();

  // Structural option: curved under-rim lip scrubber arm + silicone scrubbing fin
  if (hasRimScrubber) {
    const rimPts = [
      [L.rShaft * 0.9, L.headCenterY + 0.036 * S, 0],
      [0.026 * S, L.headCenterY + 0.044 * S, 0],
      [0.038 * S, L.headCenterY + 0.056 * S, 0],
      [0.040 * S, L.headCenterY + 0.072 * S, 0]
    ];
    const rimArmGeo = makeTaperedTube(rimPts, [0.0055 * S, 0.0048 * S, 0.0044 * S, 0.0040 * S], 10, 6, { profile: 'round' });
    const rimArm = markNamedPart(makeMesh('brush_rim_scrubber_arm', rimArmGeo, matRubber));
    brushOff.add(rimArm);
    rimArmGeo.dispose();

    const finGeo = makeRoundedBox(0.010 * S, 0.024 * S, 0.022 * S, 0.003 * S, 1, L.smoothVal);
    const rimFin = markNamedPart(makeMesh('brush_rim_scrubber_fin', finGeo, matSilicone));
    rimFin.position.set(0.041 * S, L.headCenterY + 0.068 * S, 0);
    rimFin.rotation.z = -0.14;
    brushOff.add(rimFin);
    finGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', brushOff, [0, pommelY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([basePad, caddyMesh, trayBay], {
    name: 'col_caddy_base',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, handleMesh, splashLid], {
    name: 'col_brush_handle',
    type: 'capsule',
    axis: 'y',
    parentNode: brushOff,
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