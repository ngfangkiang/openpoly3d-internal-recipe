// Asset: urban_parking_bollard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Sculpted civic parking bollard with cast-iron anchor flange, retro-reflective bands, LED beacon collar, and signage plaque.

export const meta = {
  id: 'urban_parking_bollard',
  name: 'Urban Parking Bollard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'traffic_barrier', 'emissive_signifier', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'parking', 'bollard', 'traffic', 'safety', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown center for mounting a warning cone, sensor cap, or small street prop',
    chain_l: 'Left side eyelet lug for attaching safety chains or barrier ropes',
    chain_r: 'Right side eyelet lug for attaching safety chains or barrier ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'civic_charcoal', 'transit_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bollardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.70,
      max: 1.25,
      step: 0.05
    },
    stripeCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasChainLugs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCurbPlinth: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow Bollard',
      values: { colorway: 'safety_yellow', accentColor: '', bollardHeight: 0.95, stripeCount: 2, hasChainLugs: true, hasCurbPlinth: false, nightMode: false }
    },
    compact_min: {
      label: 'Compact Charcoal Post',
      values: { colorway: 'civic_charcoal', accentColor: '', bollardHeight: 0.70, stripeCount: 1, hasChainLugs: false, hasCurbPlinth: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Curbed Barrier Post',
      values: { colorway: 'safety_yellow', accentColor: '', bollardHeight: 1.25, stripeCount: 3, hasChainLugs: true, hasCurbPlinth: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night LED Civic Bollard',
      values: { colorway: 'civic_charcoal', accentColor: '#00E5FF', bollardHeight: 1.00, stripeCount: 2, hasChainLugs: true, hasCurbPlinth: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Transit Crimson Plinth Post',
      values: { colorway: 'transit_crimson', accentColor: '#FF9E2C', bollardHeight: 1.10, stripeCount: 3, hasChainLugs: false, hasCurbPlinth: true, nightMode: false }
    }
  },
  relatedAssets: [
    'urban_parking_meter',
    'street_traffic_cone',
    'sidewalk_fire_hydrant',
    'pedestrian_crossing_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'civic_charcoal', 'transit_crimson'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bollardHeight = clamp(options.bollardHeight, 0.70, 1.25, 0.95);
  const stripeCount = clampInt(options.stripeCount, 1, 3, 2);
  const hasChainLugs = options.hasChainLugs !== undefined ? Boolean(options.hasChainLugs) : true;
  const hasCurbPlinth = Boolean(options.hasCurbPlinth);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bollardHeight, stripeCount, hasChainLugs, hasCurbPlinth, nightMode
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
    safety_yellow:   { body: '#E5AE2C', base: '#343B44', stripe: '#F4F7FA', led: '#FF9E2C', badgeBg: '#1F252D' },
    civic_charcoal:  { body: '#3F4752', base: '#282E36', stripe: '#E8C547', led: '#00E5FF', badgeBg: '#1B222B' },
    transit_crimson: { body: '#C43846', base: '#30363F', stripe: '#FFF6E5', led: '#FF9E2C', badgeBg: '#241B1E' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const plinthH = hasCurbPlinth ? 0.11 : 0.0;
  const plinthW = 0.52;
  const plinthD = 0.52;
  const baseY = plinthH;
  const flangeH = 0.068;
  const rFlange = 0.195;
  const rBoltRing = 0.158;
  const rShaftBot = 0.104;
  const rShaftTop = 0.094;
  const rShaftMid = (rShaftBot + rShaftTop) * 0.5;
  const crownH = 0.088;
  const ledBandH = 0.064;
  const yLedTop = baseY + bollardHeight - crownH;
  const yLedBot = yLedTop - ledBandH;
  const yBumper = baseY + flangeH + 0.11;
  const plaqueW = 0.145;
  const plaqueH = 0.175;
  const plaqueD = 0.022;
  const plaqueY = baseY + Math.max(flangeH + 0.28, bollardHeight * 0.46);
  const rearW = 0.115;
  const rearH = 0.085;
  const rearD = 0.018;
  const rearY = baseY + Math.max(flangeH + 0.25, bollardHeight * 0.42);
  const lugY = baseY + Math.min(bollardHeight - crownH - ledBandH - 0.09, bollardHeight * 0.68);
  const topY = baseY + bollardHeight;

  const L = strictLayout({
    bollardHeight, stripeCount, hasChainLugs, hasCurbPlinth,
    plinthH, plinthW, plinthD, baseY, flangeH,
    rFlange, rBoltRing, rShaftBot, rShaftTop, rShaftMid,
    crownH, ledBandH, yLedTop, yLedBot, yBumper,
    plaqueW, plaqueH, plaqueD, plaqueY,
    rearW, rearH, rearD, rearY, lugY, topY
  });

  const matBody = makeMat('mat_bollard_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.42,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matBase = makeMat('mat_bollard_base', 'metal_hardware', {
    color: pal.base, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBolts = makeMat('mat_bollard_bolts', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bollard_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matConcrete = makeMat('mat_bollard_concrete', 'stone_mineral', {
    color: '#8B929B', roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStripe = makeMat('mat_bollard_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.36, metalness: 0.08,
    emissive: pal.stripe, emissiveIntensity: nightMode ? 0.40 : 0.04,
    dayEmissive: pal.stripe, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.stripe, nightEmissiveIntensity: 0.40
  });
  const matLed = makeMat('mat_bollard_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_bollard_lens', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bollard_body) matByName.mat_bollard_body.color.set(p.body);
    if (matByName.mat_bollard_base) matByName.mat_bollard_base.color.set(p.base);
    if (matByName.mat_bollard_stripe) {
      matByName.mat_bollard_stripe.color.set(p.stripe);
      setDayEmissive(matByName.mat_bollard_stripe, p.stripe, 0.04);
      setNightEmissive(matByName.mat_bollard_stripe, p.stripe, 0.40);
    }
    if (matByName.mat_bollard_led) {
      matByName.mat_bollard_led.color.set(lHex);
      setDayEmissive(matByName.mat_bollard_led, lHex, 0.20);
      setNightEmissive(matByName.mat_bollard_led, lHex, 1.45);
    }
  });

  const baseNodes = [];
  if (L.hasCurbPlinth) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020, 2, 2.35, 0.94));
    const plinthMesh = markNamedPart(makeMesh('bollard_curb_plinth', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    baseNodes.push(plinthMesh);
    plinthGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.72, 0.022, 0.026, 0.005, 1, 2.5));
    for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
      const guard = makeMesh(`bollard_curb_guard_${sideTag}`, guardGeo, matBase);
      guard.position.set(0, L.plinthH - 0.016, sz * (L.plinthD * 0.47));
      animGroup.add(guard);
    }
    guardGeo.dispose();
  }

  const flangeEmbed = L.hasCurbPlinth ? 0.008 : 0.0;
  const flangeProfile = [
    [0, -flangeEmbed],
    [L.rFlange, -flangeEmbed],
    [L.rFlange, 0.018],
    [L.rFlange - 0.012, 0.032],
    [0.138, 0.034],
    [0.132, L.flangeH],
    [0, L.flangeH]
  ];
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile(flangeProfile, 24, null, 38));
  const flangeMesh = markNamedPart(makeMesh('bollard_base_flange', flangeGeo, matBase));
  flangeMesh.position.set(0, L.baseY, 0);
  animGroup.add(flangeMesh);
  baseNodes.push(flangeMesh);
  flangeGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * 0.016, Math.sin(a) * 0.016]);
  }
  const boltHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.018, 0.003, { axis: 'y', cornerRadius: 0.002, bevelSegments: 1 }));
  const washerGeo = makeLatheProfile([[0, 0], [0.021, 0], [0.021, 0.005], [0.016, 0.007], [0, 0.007]], 12);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bx = Math.cos(ang) * L.rBoltRing;
    const bz = Math.sin(ang) * L.rBoltRing;
    const washer = makeMesh(`bollard_anchor_washer_${i + 1}`, washerGeo, matBase);
    washer.position.set(bx, L.baseY + 0.030, bz);
    animGroup.add(washer);

    const bolt = makeMesh(`bollard_anchor_bolt_${i + 1}`, boltHeadGeo, matBolts);
    bolt.position.set(bx, L.baseY + 0.038, bz);
    bolt.rotation.y = ang + (rand() - 0.5) * 0.25;
    animGroup.add(bolt);
  }
  boltHeadGeo.dispose();
  washerGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0],
    [0.136, 0],
    [0.136, 0.014],
    [0.124, 0.024],
    [0.106, 0.026],
    [0, 0.026]
  ], 24);
  const gasketMesh = markNamedPart(makeMesh('bollard_rubber_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.baseY + L.flangeH - 0.006, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const shaftStartY = L.baseY + L.flangeH * 0.45;
  const shaftProfile = [
    [0, shaftStartY],
    [L.rShaftBot, shaftStartY],
    [L.rShaftBot, L.yBumper - 0.03],
    [L.rShaftMid, L.yLedBot - 0.04],
    [L.rShaftTop + 0.008, L.yLedBot - 0.014],
    [L.rShaftTop + 0.008, L.yLedBot + 0.004],
    [L.rShaftTop * 0.72, L.yLedBot + 0.008],
    [0, L.yLedBot + 0.008]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, 24, null, 40);
  const shaftMesh = markNamedPart(makeMesh('bollard_shaft', shaftGeo, matBody));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, -0.026],
    [L.rShaftBot + 0.006, -0.026],
    [L.rShaftBot + 0.016, -0.016],
    [L.rShaftBot + 0.016, 0.016],
    [L.rShaftBot + 0.006, 0.026],
    [0, 0.026]
  ], 24);
  const bumperMesh = markNamedPart(makeMesh('bollard_lower_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.yBumper, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const stripeH = 0.044;
  const stripeGap = 0.026;
  const stripeTopAnchor = L.yLedBot - 0.055;
  for (let i = 0; i < L.stripeCount; i++) {
    const sy = stripeTopAnchor - i * (stripeH + stripeGap);
    const tFrac = clamp((sy - shaftStartY) / Math.max(0.1, L.yLedBot - shaftStartY), 0, 1, 0.5);
    const rLocal = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * tFrac;
    const bandGeo = makeLatheProfile([
      [0, -stripeH * 0.5],
      [rLocal + 0.004, -stripeH * 0.5],
      [rLocal + 0.009, -stripeH * 0.38],
      [rLocal + 0.009, stripeH * 0.38],
      [rLocal + 0.004, stripeH * 0.5],
      [0, stripeH * 0.5]
    ], 24);
    const bandMesh = markNamedPart(makeMesh(`bollard_stripe_${i + 1}`, bandGeo, matStripe));
    bandMesh.position.set(0, sy, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  const ledCoreGeo = makeLatheProfile([
    [0, L.yLedBot - 0.008],
    [L.rShaftTop * 0.88, L.yLedBot - 0.008],
    [L.rShaftTop * 0.88, L.yLedTop + 0.008],
    [0, L.yLedTop + 0.008]
  ], 20);
  const ledCoreMesh = markNamedPart(makeMesh('bollard_led_core', ledCoreGeo, matLed, false));
  animGroup.add(ledCoreMesh);
  ledCoreGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, L.yLedBot - 0.004],
    [L.rShaftTop * 1.01, L.yLedBot - 0.004],
    [L.rShaftTop * 1.03, L.yLedBot + L.ledBandH * 0.5],
    [L.rShaftTop * 1.01, L.yLedTop + 0.004],
    [0, L.yLedTop + 0.004]
  ], 24);
  const lensMesh = markNamedPart(makeMesh('bollard_led_lens', lensGeo, matLens, false));
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.ledBandH + 0.032, 0.022, 0.004, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rib = makeMesh(`bollard_cage_rib_${i + 1}`, ribGeo, matBase);
    rib.position.set(Math.cos(ang) * (L.rShaftTop + 0.004), L.yLedBot + L.ledBandH * 0.5, Math.sin(ang) * (L.rShaftTop + 0.004));
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const crownProfile = [
    [0, L.yLedTop - 0.008],
    [L.rShaftTop + 0.012, L.yLedTop - 0.008],
    [L.rShaftTop + 0.014, L.yLedTop + 0.018],
    [L.rShaftTop + 0.006, L.yLedTop + 0.036],
    [L.rShaftTop * 0.80, L.yLedTop + 0.064],
    [L.rShaftTop * 0.45, L.yLedTop + 0.082],
    [0, L.topY]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile(crownProfile, 24, null, 38));
  const crownMesh = markNamedPart(makeMesh('bollard_crown_cap', crownGeo, matBase));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const topPlugGeo = makeLatheProfile([
    [0, 0],
    [0.026, 0],
    [0.026, 0.008],
    [0.020, 0.012],
    [0, 0.012]
  ], 12);
  const topPlug = markNamedPart(makeMesh('bollard_top_key_plug', topPlugGeo, matBolts));
  topPlug.position.set(0, L.topY - 0.005, 0);
  animGroup.add(topPlug);
  topPlugGeo.dispose();

  const topRivetGeo = new THREE.SphereGeometry(0.008, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const tr = makeMesh(`bollard_top_rivet_${i + 1}`, topRivetGeo, matBolts);
    tr.position.set(Math.cos(ang) * (L.rShaftTop * 0.62), L.yLedTop + 0.068, Math.sin(ang) * (L.rShaftTop * 0.62));
    animGroup.add(tr);
  }
  topRivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.006, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('bollard_front_plaque', plaqueGeo, matBase));
  plaqueMesh.position.set(0, L.plaqueY, L.rShaftMid - 0.010 + L.plaqueD * 0.5);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const plaqueRivetGeo = new THREE.SphereGeometry(0.007, 8, 6);
  for (const [rIdx, ry] of [[1, L.plaqueH * 0.42], [2, -L.plaqueH * 0.42]]) {
    const pr = makeMesh(`bollard_plaque_rivet_${rIdx}`, plaqueRivetGeo, matBolts);
    pr.position.set(0, L.plaqueY + ry, L.rShaftMid - 0.010 + L.plaqueD + 0.002);
    animGroup.add(pr);
  }
  plaqueRivetGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_bollard_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5AE2C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.40, 52, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('P', w * 0.5, h * 0.42, 84);

    ctx2d.fillStyle = '#E5AE2C';
    ctx2d.fillRect(24, h * 0.67, w - 48, 42);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('RESERVED', w * 0.5, h * 0.755, w - 60);

    ctx2d.fillStyle = '#D5DEE8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ZONE A-04', w * 0.5, h * 0.89, w - 56);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.10 });

  mountSurfaceDecal('bollard_front_decal', plaqueMesh, matFrontDecal, [L.plaqueW * 0.88, L.plaqueH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearW, L.rearH, L.rearD, 0.005, 1, 2.5));
  const rearPlateMesh = markNamedPart(makeMesh('bollard_rear_plate', rearPlateGeo, matBase));
  rearPlateMesh.position.set(0, L.rearY, -(L.rShaftMid - 0.010 + L.rearD * 0.5));
  animGroup.add(rearPlateMesh);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_bollard_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5AE2C';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx - 6, 36);
      ctx2d.lineTo(sx - 24, 36);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CITY INFRA', w * 0.5, h * 0.52, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('UNIT B-042', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 192, roughness: 0.40, metalness: 0.14 });

  mountSurfaceDecal('bollard_rear_decal', rearPlateMesh, matRearDecal, [L.rearW * 0.88, L.rearH * 0.84], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const lockBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.056, 0.044, 0.006, 1, 2.4));
  const lockBoss = markNamedPart(makeMesh('bollard_side_lock', lockBossGeo, matBase));
  lockBoss.position.set(L.rShaftBot - 0.004, L.yBumper + 0.09, 0.015);
  animGroup.add(lockBoss);
  lockBossGeo.dispose();

  const lockCoreGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.012, 0.008], [0, 0.008]], 12);
  const lockCore = makeMesh('bollard_side_lock_core', lockCoreGeo, matBolts);
  lockCore.rotation.z = -Math.PI * 0.5;
  lockCore.position.set(L.rShaftBot + 0.010, L.yBumper + 0.09, 0.015);
  animGroup.add(lockCore);
  lockCoreGeo.dispose();

  if (L.hasChainLugs) {
    const lugBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.046, 0.042, 0.006, 1, 2.4));
    const lugRingGeo = new THREE.TorusGeometry(0.024, 0.0075, 8, 16);
    const shackleGeo = new THREE.TorusGeometry(0.022, 0.0065, 8, 14);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const boss = markNamedPart(makeMesh(`bollard_lug_boss_${tag}`, lugBossGeo, matBase));
      boss.position.set(sx * (L.rShaftMid - 0.002), L.lugY, 0);
      animGroup.add(boss);

      const ring = makeMesh(`bollard_lug_ring_${tag}`, lugRingGeo, matBolts);
      ring.position.set(sx * (L.rShaftMid + 0.026), L.lugY, 0);
      animGroup.add(ring);

      const shackle = makeMesh(`bollard_shackle_${tag}`, shackleGeo, matBase);
      shackle.rotation.y = Math.PI * 0.5;
      shackle.rotation.z = sx * (0.14 + (rand() - 0.5) * 0.06);
      shackle.position.set(sx * (L.rShaftMid + 0.042), L.lugY - 0.022, 0);
      animGroup.add(shackle);
    }
    lugBossGeo.dispose();
    lugRingGeo.dispose();
    shackleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('chain_l', animGroup, [L.rShaftMid + 0.048, L.lugY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('chain_r', animGroup, [-(L.rShaftMid + 0.048), L.lugY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([shaftMesh, crownMesh], {
    name: 'col_bollard_column',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(baseNodes, {
    name: 'col_bollard_base',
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