// Asset: pedal_bin | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted hollow-drum domestic pedal bin with articulated rear-hinged lid, linked foot pedal, removable inner liner, rear carry loop, and optional clip-on spare bag caddy.

export const meta = {
  id: 'pedal_bin',
  name: 'Modern Pedal Bin',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'foot_pedal_mechanism', 'customizable_colorway'],
  sceneTags: ['interior', 'kitchen', 'bathroom', 'office', 'pedal_bin', 'trash_bin', 'household', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable liner bucket for waste items or liners',
    top_stack: 'Top center of closed lid for placing small household items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'sage_cream', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.78,
      step: 0.06
    },
    hasSideCaddy: {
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
      step: 0.2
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Pedal Bin',
      values: { colorway: 'brushed_steel', accentColor: '', binHeight: 0.62, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bathroom Bin',
      values: { colorway: 'sage_cream', accentColor: '', binHeight: 0.42, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Kitchen Bin Open',
      values: { colorway: 'matte_charcoal', accentColor: '', binHeight: 0.78, hasSideCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smart Sensor Night Bin',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', binHeight: 0.66, hasSideCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Minimalist Bin',
      values: { colorway: 'sage_cream', accentColor: '#3FB950', binHeight: 0.72, hasSideCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_counter_cabinet',
    'wooden_broom_dustpan',
    'ceramic_soap_dispenser',
    'rolling_laundry_hamper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'sage_cream', 'matte_charcoal'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.42, 0.78, 0.62);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, binHeight, hasSideCaddy, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brushed_steel:  { body: '#C4CDD6', chrome: '#DCE4EC', rubber: '#2B3038', liner: '#E8EEF2', caddy: '#9EAAB6', led: '#00E5FF', badge: '#3B8C5A' },
    sage_cream:     { body: '#9BB5A2', chrome: '#D4A24C', rubber: '#3A3D3B', liner: '#FFF6E5', caddy: '#E5DEC9', led: '#3FB950', badge: '#2E6F40' },
    matte_charcoal: { body: '#3C434E', chrome: '#B8C4D0', rubber: '#1F2329', liner: '#CED6DE', caddy: '#525B68', led: '#FF9E2C', badge: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const totalH = binHeight * S;
  const baseH = 0.068 * S;
  const lidCrownH = 0.062 * S;
  const bodyH = Math.max(0.28 * S, totalH - baseH - lidCrownH);
  const rBase = 0.172 * S;
  const rBodyBot = 0.164 * S;
  const rBodyTop = 0.174 * S;
  const rInnerTop = rBodyTop - 0.016 * S;
  const rInnerBot = rBodyBot - 0.018 * S;
  const rLid = rBodyTop + 0.008 * S;
  const lidHingeY = baseH + bodyH;
  const lidHingeZ = -(rBodyTop + 0.014 * S);
  const pedalHingeY = baseH * 0.64;
  const pedalHingeZ = rBase - 0.016 * S;

  const L = strictLayout({
    S, totalH, baseH, bodyH, lidCrownH,
    rBase, rBodyBot, rBodyTop, rInnerTop, rInnerBot, rLid,
    lidHingeY, lidHingeZ, pedalHingeY, pedalHingeZ, hasSideCaddy
  });

  const bodyMetalness = colorway === 'brushed_steel' ? 0.50 : 0.08;
  const bodyRoughness = colorway === 'brushed_steel' ? 0.32 : 0.44;

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body,
    roughness: bodyRoughness,
    metalness: bodyMetalness,
    hdrMetalness: colorway === 'brushed_steel' ? 0.86 : 0.14,
    weathering: roleProfile.weatheringPreset || 'none'
  });
  const matChrome = makeMat('mat_bin_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matCaddy = makeMat('mat_bin_caddy', 'primary_surface', {
    color: pal.caddy,
    roughness: 0.42,
    metalness: 0.18,
    hdrMetalness: 0.40
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const lHex = rHex(applied.accentColor, p.led);
    const isSteel = applied.colorway === 'brushed_steel';
    if (matByName.mat_bin_body) {
      matByName.mat_bin_body.color.set(p.body);
      setBasePbr(matByName.mat_bin_body, {
        roughness: isSteel ? 0.32 : 0.44,
        metalness: isSteel ? 0.50 : 0.08,
        hdrMetalness: isSteel ? 0.86 : 0.14
      });
    }
    if (matByName.mat_bin_chrome) matByName.mat_bin_chrome.color.set(p.chrome);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_caddy) matByName.mat_bin_caddy.color.set(p.caddy);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(lHex);
      setDayEmissive(matByName.mat_bin_led, lHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, lHex, 1.45);
    }
  });

  // 1. Weighted non-slip rubber base plinth + 4 molded floor feet
  const baseGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rBase - 0.008 * S, 0.008 * S],
    [L.rBase, 0.018 * S],
    [L.rBase, L.baseH - 0.010 * S],
    [L.rBodyBot + 0.004 * S, L.baseH + 0.006 * S],
    [0, L.baseH + 0.006 * S]
  ], 24);
  const baseMesh = markNamedPart(makeMesh('bin_base_plinth', baseGeo, matRubber));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.052 * S, 0.005 * S, 1, 2.5);
  for (const [fTag, ang] of [['fl', 0.78], ['fr', -0.78], ['bl', 2.36], ['br', -2.36]]) {
    const foot = makeMesh(`bin_foot_${fTag}`, footGeo, matRubber);
    foot.position.set(Math.sin(ang) * (L.rBase - 0.042 * S), 0.007 * S, Math.cos(ang) * (L.rBase - 0.042 * S));
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Sculpted hollow main drum body + stepped trim bands
  const drumGeo = makeLatheProfile([
    [0, 0],
    [L.rBodyBot, 0],
    [L.rBodyBot + 0.005 * S, 0.032 * S],
    [L.rBodyTop, L.bodyH - 0.016 * S],
    [L.rBodyTop + 0.006 * S, L.bodyH - 0.005 * S],
    [L.rBodyTop - 0.002 * S, L.bodyH],
    [L.rInnerTop, L.bodyH - 0.004 * S],
    [L.rInnerBot, 0.030 * S],
    [0, 0.030 * S]
  ], 28);
  const drumMesh = markNamedPart(makeMesh('bin_drum_body', drumGeo, matBody));
  drumMesh.position.set(0, L.baseH, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const lowerBandGeo = makeLatheProfile([
    [L.rBodyBot + 0.005 * S, 0],
    [L.rBodyBot + 0.011 * S, 0.006 * S],
    [L.rBodyBot + 0.011 * S, 0.022 * S],
    [L.rBodyBot + 0.005 * S, 0.028 * S]
  ], 28);
  const lowerBand = makeMesh('bin_lower_trim_band', lowerBandGeo, matChrome);
  lowerBand.position.set(0, L.baseH + 0.002 * S, 0);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const upperRimGeo = makeLatheProfile([
    [L.rBodyTop - 0.002 * S, -0.024 * S],
    [L.rBodyTop + 0.009 * S, -0.020 * S],
    [L.rBodyTop + 0.010 * S, -0.004 * S],
    [L.rBodyTop + 0.002 * S, 0.003 * S],
    [L.rInnerTop - 0.002 * S, 0.001 * S]
  ], 28);
  const upperRim = markNamedPart(makeMesh('bin_upper_trim_rim', upperRimGeo, matChrome));
  upperRim.position.set(0, L.lidHingeY, 0);
  animGroup.add(upperRim);
  upperRimGeo.dispose();

  // 3. Removable inner liner bucket + folded trash liner collar + twin wire bail handles
  const rBucketTop = L.rInnerTop - 0.008 * S;
  const rBucketBot = L.rInnerBot - 0.008 * S;
  const bucketH = L.bodyH - 0.044 * S;
  const innerBucketGeo = makeLatheProfile([
    [0, 0],
    [rBucketBot, 0],
    [rBucketTop, bucketH],
    [rBucketTop - 0.008 * S, bucketH],
    [rBucketBot - 0.008 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 20);
  const innerBucket = markNamedPart(makeMesh('bin_inner_liner', innerBucketGeo, matRubber));
  innerBucket.position.set(0, L.baseH + 0.032 * S, 0);
  animGroup.add(innerBucket);
  innerBucketGeo.dispose();

  const collarGeo = makeLatheProfile([
    [rBucketTop - 0.006 * S, -0.026 * S],
    [rBucketTop + 0.005 * S, -0.022 * S],
    [rBucketTop + 0.006 * S, 0.005 * S],
    [rBucketTop - 0.004 * S, 0.007 * S],
    [rBucketTop - 0.010 * S, -0.014 * S]
  ], 20);
  const linerCollar = makeMesh('bin_liner_bag_collar', collarGeo, matLiner);
  linerCollar.position.set(0, L.baseH + 0.032 * S + bucketH, 0);
  animGroup.add(linerCollar);
  collarGeo.dispose();

  const bailY = L.baseH + 0.032 * S + bucketH - 0.010 * S;
  for (const sgn of [-1, 1]) {
    const bailPts = [
      [sgn * (rBucketTop - 0.010 * S), bailY, -0.048 * S],
      [sgn * (rBucketTop - 0.030 * S), bailY + 0.010 * S, -0.026 * S],
      [sgn * (rBucketTop - 0.034 * S), bailY + 0.012 * S, 0.026 * S],
      [sgn * (rBucketTop - 0.010 * S), bailY, 0.048 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 10, 6);
    const bail = makeMesh(`bin_inner_bail_${sgn > 0 ? 'l' : 'r'}`, bailGeo, matChrome);
    animGroup.add(bail);
    bailGeo.dispose();
  }

  // 4. Front foot pedal housing + articulated pedal_pivot
  const pedalHousingGeo = makeRecessedPanel(0.148 * S, L.baseH * 0.84, 0.056 * S, 0.016 * S, 0.034 * S, 0.007 * S, { upAxis: '+z' });
  const pedalHousing = markNamedPart(makeMesh('bin_pedal_housing', pedalHousingGeo, matRubber));
  pedalHousing.position.set(0, L.baseH * 0.50, L.rBase - 0.012 * S);
  animGroup.add(pedalHousing);
  pedalHousingGeo.dispose();

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalHingeY, L.pedalHingeZ], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.34, 0, 0] });

  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.014 * S, 0.092 * S, 0.004 * S, 1, 2.5));
  const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matChrome);
  pedalArm.position.set(0, 0, 0.034 * S);
  pedalOffset.add(pedalArm);
  pedalArmGeo.dispose();

  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.018 * S, 0.054 * S, 0.007 * S, 2, 2.4));
  const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matRubber));
  pedalPad.position.set(0, 0.006 * S, 0.068 * S);
  pedalOffset.add(pedalPad);
  pedalPadGeo.dispose();

  const ribGeo = makeRoundedBox(0.094 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  for (const [ri, rz] of [[1, 0.056 * S], [2, 0.068 * S], [3, 0.080 * S]]) {
    const rib = makeMesh(`bin_pedal_rib_${ri}`, ribGeo, matChrome);
    rib.position.set(0, 0.016 * S, rz);
    pedalOffset.add(rib);
  }
  ribGeo.dispose();

  // 5. Front status LED bar + circular recycling emblem decal
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const ledBezel = makeMesh('bin_led_bezel', ledBezelGeo, matRubber);
  ledBezel.position.set(0, L.lidHingeY - 0.044 * S, L.rBodyTop + 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.042 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const ledBar = markNamedPart(makeMesh('bin_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.lidHingeY - 0.044 * S, L.rBodyTop + 0.010 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bin_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.badge;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const a0 = (i * Math.PI * 2) / 3 - Math.PI * 0.5 + 0.25;
      const a1 = ((i + 1) * Math.PI * 2) / 3 - Math.PI * 0.5 - 0.35;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy - 8, w * 0.19, a0, a1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SORT', cx, h * 0.78, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.12 });

  mountSurfaceDecal('bin_front_badge', drumMesh, matBadgeDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Back 3/4 mechanical spine, soft-close damper, hinge housing & rear carry handle
  const spineH = L.bodyH * 0.88;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, spineH, 0.034 * S, 0.010 * S, 2, 2.5));
  const rearSpine = markNamedPart(makeMesh('bin_rear_spine', spineGeo, matRubber));
  rearSpine.position.set(0, L.baseH + spineH * 0.5, -(L.rBodyBot + 0.008 * S));
  animGroup.add(rearSpine);
  spineGeo.dispose();

  makeStrutBetween('bin_damper_cyl', [0, L.baseH + 0.05 * S, -(L.rBodyBot + 0.024 * S)], [0, L.baseH + spineH * 0.54, -(L.rBodyTop + 0.018 * S)], 0.013 * S, matRubber, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('bin_damper_rod', [0, L.baseH + spineH * 0.52, -(L.rBodyTop + 0.018 * S)], [0, L.lidHingeY - 0.018 * S, -(L.rBodyTop + 0.016 * S)], 0.0075 * S, matChrome, { parent: animGroup, embed: 0.012 * S });

  const hingeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.044 * S, 0.046 * S, 0.010 * S, 2, 2.5));
  const hingeHousing = markNamedPart(makeMesh('bin_hinge_housing', hingeHousingGeo, matRubber));
  hingeHousing.position.set(0, L.lidHingeY - 0.016 * S, L.lidHingeZ + 0.004 * S);
  animGroup.add(hingeHousing);
  hingeHousingGeo.dispose();

  makeStrutBetween('bin_hinge_pin', [-0.054 * S, L.lidHingeY, L.lidHingeZ], [0.054 * S, L.lidHingeY, L.lidHingeZ], 0.0075 * S, matChrome, { parent: animGroup, embed: 0.004 * S });

  const handleY = L.lidHingeY - 0.072 * S;
  const handlePts = [
    [-0.062 * S, handleY, -(L.rBodyTop - 0.008 * S)],
    [-0.060 * S, handleY - 0.004 * S, -(L.rBodyTop + 0.048 * S)],
    [0, handleY - 0.006 * S, -(L.rBodyTop + 0.054 * S)],
    [0.060 * S, handleY - 0.004 * S, -(L.rBodyTop + 0.048 * S)],
    [0.062 * S, handleY, -(L.rBodyTop - 0.008 * S)]
  ];
  const rearHandleGeo = makeTaperedTube(handlePts, 0.009 * S, 14, 8);
  const rearHandle = markNamedPart(makeMesh('bin_rear_handle', rearHandleGeo, matChrome));
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  // 7. Articulated rear-hinged lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidDomeGeo = makeLatheProfile([
    [0, L.lidCrownH - 0.014 * S],
    [L.rLid * 0.65, L.lidCrownH - 0.018 * S],
    [L.rLid - 0.014 * S, 0.004 * S],
    [L.rLid - 0.008 * S, 0],
    [L.rLid, 0],
    [L.rLid + 0.003 * S, 0.016 * S],
    [L.rLid * 0.94, 0.036 * S],
    [L.rLid * 0.68, L.lidCrownH * 0.86],
    [L.rLid * 0.32, L.lidCrownH * 0.98],
    [0, L.lidCrownH]
  ], 28);
  const lidDome = markNamedPart(makeMesh('bin_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimGeo = makeLatheProfile([
    [L.rLid - 0.002 * S, 0],
    [L.rLid + 0.007 * S, 0.003 * S],
    [L.rLid + 0.007 * S, 0.017 * S],
    [L.rLid - 0.001 * S, 0.020 * S]
  ], 28);
  const lidRim = makeMesh('bin_lid_rim', lidRimGeo, matChrome);
  lidRim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rInnerTop - 0.004 * S, -0.006 * S],
    [L.rInnerTop + 0.008 * S, -0.006 * S],
    [L.rInnerTop + 0.008 * S, 0.006 * S],
    [L.rInnerTop - 0.004 * S, 0.006 * S]
  ], 24);
  const lidGasket = makeMesh('bin_lid_gasket', gasketGeo, matRubber);
  lidGasket.position.set(0, 0.002 * S, lidCenterZ);
  lidOffset.add(lidGasket);
  gasketGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.034 * S, 0.005 * S, 1, 2.5));
  const lidTab = markNamedPart(makeMesh('bin_lid_tab', lidTabGeo, matChrome));
  lidTab.position.set(0, 0.010 * S, lidCenterZ + L.rLid + 0.008 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  const lidArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.044 * S, 0.007 * S, 1, 2.5));
  const lidArm = makeMesh('bin_lid_hinge_arm', lidArmGeo, matChrome);
  lidArm.position.set(0, 0.010 * S, 0.018 * S);
  lidOffset.add(lidArm);
  lidArmGeo.dispose();

  // 8. Optional clip-on spare liner-roll side caddy (structure knob)
  if (L.hasSideCaddy) {
    const caddyY = L.baseH + L.bodyH * 0.60;
    const caddyX = L.rBodyTop + 0.032 * S;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.5));
    const caddyClip = makeMesh('bin_caddy_clip', clipGeo, matRubber);
    caddyClip.position.set(L.rBodyTop + 0.004 * S, caddyY + 0.034 * S, 0);
    animGroup.add(caddyClip);
    clipGeo.dispose();

    const cupGeo = makeRecessedPanel(0.066 * S, 0.128 * S, 0.078 * S, 0.010 * S, 0.106 * S, 0.008 * S, { upAxis: '+y' });
    const caddyCup = markNamedPart(makeMesh('bin_caddy_cup', cupGeo, matCaddy));
    caddyCup.position.set(caddyX, caddyY, 0);
    animGroup.add(caddyCup);
    cupGeo.dispose();

    const rollGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.023 * S, 0.095 * S],
      [0.010 * S, 0.098 * S],
      [0.010 * S, 0.078 * S],
      [0, 0.078 * S]
    ], 14);
    const spareRoll = makeMesh('bin_spare_roll', rollGeo, matLiner);
    spareRoll.position.set(caddyX, caddyY - 0.010 * S, 0);
    spareRoll.rotation.z = -0.06;
    animGroup.add(spareRoll);
    rollGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.086 * S, 0.006 * S, 1, 2.5));
    const sideGripR = makeMesh('bin_side_grip_r', gripGeo, matChrome);
    sideGripR.position.set(-(L.rBodyTop + 0.004 * S), L.lidHingeY - 0.052 * S, 0);
    animGroup.add(sideGripR);
    gripGeo.dispose();
  }

  // 9. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.baseH + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pedal_bin_body',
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