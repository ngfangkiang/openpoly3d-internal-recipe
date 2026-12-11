// Asset: cafe_bean_grinder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized commercial cafe espresso bean grinder with hinged glass hopper, micrometric grind dial,
// toggleable doser chamber + articulated dosing lever vs direct-grind OLED timer, and barista worklight.

export const meta = {
  id: 'cafe_bean_grinder',
  name: 'Cafe Bean Grinder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'grinder', 'espresso', 'barista', 'appliance', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Drip tray platform and portafilter fork beneath the grounds chute for cups or portafilters',
    interior_socket: 'Inside the glass bean hopper for roasted coffee beans or refill pickups',
    top_stack: 'Top center of the hinged hopper lid for stacking a tamper or small cafe prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_brass',
      options: ['espresso_brass', 'crimson_italian', 'matte_barista']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hopperHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.16,
      max: 0.34,
      step: 0.02
    },
    hasDoserChamber: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Brass Grinder',
      values: { colorway: 'espresso_brass', accentColor: '', hopperHeight: 0.24, hasDoserChamber: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Direct-Grind Mini',
      values: { colorway: 'matte_barista', accentColor: '', hopperHeight: 0.16, hasDoserChamber: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Italian Cafe Doser',
      values: { colorway: 'crimson_italian', accentColor: '', hopperHeight: 0.34, hasDoserChamber: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Barista Bar',
      values: { colorway: 'matte_barista', accentColor: '#FF9E2C', hopperHeight: 0.26, hasDoserChamber: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Digital Single-Dose',
      values: { colorway: 'crimson_italian', accentColor: '#00E5FF', hopperHeight: 0.20, hasDoserChamber: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'espresso_portafilter',
    'ceramic_latte_cup',
    'artisan_coffee_tamper',
    'retro_espresso_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_brass', 'crimson_italian', 'matte_barista'], 'espresso_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hopperHeight = clamp(options.hopperHeight, 0.16, 0.34, 0.24);
  const hasDoserChamber = options.hasDoserChamber !== undefined ? Boolean(options.hasDoserChamber) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hopperHeight, hasDoserChamber, openAmount, nightMode, scale: scaleVal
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
    espresso_brass:  { body: '#3B2820', trim: '#D4A24C', steel: '#BCC6D1', wood: '#8B5A32', rubber: '#262A30', beans: '#4A2B18', led: '#FF9E2C' },
    crimson_italian: { body: '#B8323A', trim: '#DCE2E8', steel: '#C8D2DC', wood: '#6E4726', rubber: '#24272D', beans: '#422414', led: '#FF9E2C' },
    matte_barista:   { body: '#2E343D', trim: '#C69546', steel: '#9AA5B2', wood: '#9C6B3F', rubber: '#1F2329', beans: '#4F2F1B', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_brass;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.018 * S;
  const rFoot = 0.022 * S;
  const baseW = 0.24 * S;
  const baseH = 0.056 * S;
  const baseD = 0.34 * S;
  const dripW = 0.19 * S;
  const dripH = 0.024 * S;
  const dripD = 0.13 * S;
  const dripZ = 0.088 * S;
  const dripTopY = footH + baseH + dripH * 0.5;
  const bodyW = 0.192 * S;
  const bodyH = 0.268 * S;
  const bodyD = 0.192 * S;
  const bodyZ = -0.048 * S;
  const bodyBaseY = footH + baseH - 0.010 * S;
  const bodyTopY = bodyBaseY + bodyH;
  const collarH = 0.046 * S;
  const rCollar = 0.094 * S;
  const collarTopY = bodyTopY + collarH;
  const hopperH = hopperHeight * S;
  const rHopperBot = 0.054 * S;
  const rHopperTop = 0.106 * S;
  const hopperBaseY = collarTopY - 0.008 * S;
  const hopperTopY = hopperBaseY + hopperH;
  const lidArchH = 0.028 * S;
  const lidHingeY = hopperTopY;
  const lidHingeZ = bodyZ - rHopperTop;
  const doserZ = bodyZ + bodyD * 0.5 + 0.056 * S;
  const rDoser = 0.062 * S;
  const doserH = 0.132 * S;
  const doserMidY = bodyBaseY + bodyH * 0.64;

  const L = strictLayout({
    S, footH, rFoot, baseW, baseH, baseD,
    dripW, dripH, dripD, dripZ, dripTopY,
    bodyW, bodyH, bodyD, bodyZ, bodyBaseY, bodyTopY,
    collarH, rCollar, collarTopY,
    hopperH, rHopperBot, rHopperTop, hopperBaseY, hopperTopY,
    lidArchH, lidHingeY, lidHingeZ,
    doserZ, rDoser, doserH, doserMidY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_grinder_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.12, clearcoat: 0.28, clearcoatRoughness: 0.24
  });
  const matTrim = makeMat('mat_grinder_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_grinder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_grinder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matRubber = makeMat('mat_grinder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBeans = makeMat('mat_coffee_beans', 'secondary_trim', {
    color: pal.beans, roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_hopper_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6
  });
  const matLed = makeMat('mat_grinder_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_brass;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_grinder_body) matByName.mat_grinder_body.color.set(p.body);
    if (matByName.mat_grinder_trim) matByName.mat_grinder_trim.color.set(p.trim);
    if (matByName.mat_grinder_steel) matByName.mat_grinder_steel.color.set(p.steel);
    if (matByName.mat_grinder_wood) matByName.mat_grinder_wood.color.set(p.wood);
    if (matByName.mat_grinder_rubber) matByName.mat_grinder_rubber.color.set(p.rubber);
    if (matByName.mat_coffee_beans) matByName.mat_coffee_beans.color.set(p.beans);
    if (matByName.mat_grinder_led) {
      matByName.mat_grinder_led.color.set(lHex);
      setDayEmissive(matByName.mat_grinder_led, lHex, 0.16);
      setNightEmissive(matByName.mat_grinder_led, lHex, 1.45);
    }
  });

  // 1. Rubber isolation feet & sculpted die-cast base plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.86, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`grinder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.040 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.96
  }));
  const baseMesh = markNamedPart(makeMesh('grinder_base_plinth', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5 - 0.002 * S, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Recessed drip tray + slatted grate bars
  const dripGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.dripW, L.dripH, L.dripD, 0.014 * S, L.dripH * 0.62, 0.004 * S, { upAxis: '+y' }
  ));
  const dripMesh = markNamedPart(makeMesh('grinder_drip_tray', dripGeo, matRubber));
  dripMesh.position.set(0, L.footH + L.baseH + L.dripH * 0.16, L.dripZ);
  animGroup.add(dripMesh);
  dripGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.006 * S, L.dripD - 0.032 * S, 0.002 * S, 1, 2.6));
  for (let i = -2; i <= 2; i++) {
    const bar = makeMesh(`grinder_drip_bar_${i + 3}`, barGeo, matSteel);
    bar.position.set(i * 0.032 * S, L.footH + L.baseH + L.dripH * 0.42, L.dripZ);
    animGroup.add(bar);
  }
  barGeo.dispose();

  // Rear power cord grommet + coiled cable stub (back-3/4 richness)
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const grommet = makeMesh('grinder_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0.048 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0.048 * S, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.012 * S],
    [0.056 * S, L.footH + 0.016 * S, -L.baseD * 0.5 - 0.048 * S],
    [0.024 * S, L.footH * 0.65, -L.baseD * 0.5 - 0.068 * S],
    [-0.016 * S, L.footH * 0.55, -L.baseD * 0.5 - 0.052 * S]
  ], 0.0065 * S, 12, 8);
  animGroup.add(makeMesh('grinder_power_cord', cordGeo, matRubber));
  cordGeo.dispose();

  // 2. Main die-cast motor column, cooling fins, rear nameplate & side rocker switch
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, {
    segments: 2, smoothness: 2.25, taper: 0.93
  }));
  const bodyMesh = markNamedPart(makeMesh('grinder_motor_housing', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, L.bodyZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.011 * S, L.bodyD * 0.58, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 5; i++) {
    const fin = makeMesh(`grinder_cooling_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(0, L.bodyBaseY + (0.068 + i * 0.034) * S, L.bodyZ - L.bodyD * 0.24);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Side power switch bezel + illuminated rocker (asymmetric focal detail on +X)
  const switchBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.018 * S, 0.052 * S, 0.036 * S, 0.005 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' }
  ));
  const switchBezel = markNamedPart(makeMesh('grinder_power_bezel', switchBezelGeo, matRubber));
  switchBezel.position.set(L.bodyW * 0.5 - 0.004 * S, L.bodyBaseY + 0.072 * S, L.bodyZ + 0.034 * S);
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.020 * S, 0.003 * S, 1, 2.8));
  const rocker = makeMesh('grinder_power_rocker', rockerGeo, matLed, false);
  rocker.position.set(L.bodyW * 0.5 + 0.005 * S, L.bodyBaseY + 0.072 * S, L.bodyZ + 0.034 * S);
  rocker.rotation.z = -0.18;
  animGroup.add(rocker);
  rockerGeo.dispose();

  // Brand crest decal on front lower body + technical spec plate on rear
  const matFrontBadge = makeCanvasDecal('mat_grinder_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241812';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E4C3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROAST & CO', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('MILANO · BURR 64', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('grinder_brand_badge', bodyMesh, matFrontBadge, [0.115 * S, 0.050 * S], {
    face: '+z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_grinder_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#BCC6D1';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('220V · 350W · 1400RPM', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('SER. NO. 04-882', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('grinder_rear_spec_plate', bodyMesh, matRearPlate, [0.105 * S, 0.042 * S], {
    face: '-z',
    offsetUV: [0, -0.088 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Stepped burr collar, cogged micrometric grind dial, circular dial decal & adjustment pin
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 1.02, 0], [L.rCollar * 1.02, L.collarH * 0.36],
    [L.rCollar * 0.90, L.collarH * 0.48], [L.rCollar * 0.90, L.collarH], [0, L.collarH]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('grinder_burr_collar', collarGeo, matSteel));
  collarMesh.position.set(0, L.bodyTopY - 0.006 * S, L.bodyZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const dialRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(24, L.rCollar * 1.06, L.rCollar * 0.95, 0.45),
    0.018 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const dialRing = markNamedPart(makeMesh('grinder_grind_dial', dialRingGeo, matTrim));
  dialRing.position.set(0, L.bodyTopY + L.collarH * 0.52, L.bodyZ);
  animGroup.add(dialRing);
  dialRingGeo.dispose();

  const matDialScale = makeCanvasDecal('mat_grind_dial_scale', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#22262C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      ctx2d.strokeStyle = i % 3 === 0 ? '#F5E4C3' : '#9AA5B2';
      ctx2d.lineWidth = i % 3 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.70, cy + Math.sin(ang) * rad * 0.70);
      ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.86, cy + Math.sin(ang) * rad * 0.86);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FINE  ·  COARSE', cx, cy + rad * 0.62, rad * 1.15);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('grinder_dial_scale', collarMesh, matDialScale, [L.rCollar * 1.62, L.rCollar * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Micrometric adjustment handle pin projecting left-front
  const pinGeo = makeTaperedTube([
    [0, 0, 0],
    [0.056 * S, 0.008 * S, 0.032 * S]
  ], [0.007 * S, 0.006 * S], 8, 8);
  const pinMesh = makeMesh('grinder_dial_pin', pinGeo, matSteel);
  pinMesh.position.set(L.rCollar * 0.84, L.bodyTopY + L.collarH * 0.66, L.bodyZ + L.rCollar * 0.32);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const pinKnobGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0.004 * S], [0.015 * S, 0.016 * S], [0.011 * S, 0.028 * S], [0, 0.030 * S]
  ], 12);
  const pinKnob = makeMesh('grinder_dial_knob', pinKnobGeo, matWood);
  pinKnob.position.set(L.rCollar * 0.84 + 0.054 * S, L.bodyTopY + L.collarH * 0.66 + 0.008 * S, L.bodyZ + L.rCollar * 0.32 + 0.031 * S);
  pinKnob.rotation.set(0.35, 0, -Math.PI * 0.42);
  animGroup.add(pinKnob);
  pinKnobGeo.dispose();

  // 4. Glass bean hopper, throat ring, shutoff gate tab & roasted coffee beans
  const throatGeo = makeLatheProfile([
    [0, 0], [L.rHopperBot * 1.24, 0], [L.rHopperBot * 1.24, 0.024 * S],
    [L.rHopperBot * 1.12, 0.032 * S], [0, 0.032 * S]
  ], 20);
  const throatMesh = makeMesh('grinder_hopper_throat', throatGeo, matTrim);
  throatMesh.position.set(0, L.hopperBaseY - 0.004 * S, L.bodyZ);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  // Bean shut-off slide gate pull tab (+X)
  const gateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.006 * S, 0.028 * S, 0.002 * S, 1, 2.6));
  const gateMesh = markNamedPart(makeMesh('grinder_shutoff_gate', gateGeo, matSteel));
  gateMesh.position.set(L.rHopperBot + 0.026 * S, L.hopperBaseY + 0.012 * S, L.bodyZ);
  animGroup.add(gateMesh);
  gateGeo.dispose();

  const gateTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, 0.034 * S, 0.003 * S, 1, 2.6));
  const gateTip = makeMesh('grinder_shutoff_tab', gateTipGeo, matRubber);
  gateTip.position.set(L.rHopperBot + 0.054 * S, L.hopperBaseY + 0.016 * S, L.bodyZ);
  animGroup.add(gateTip);
  gateTipGeo.dispose();

  // Roasted coffee bean mound + individual sculpted beans inside hopper
  const beanFillH = L.hopperH * 0.56;
  const beanFillR = L.rHopperBot + (L.rHopperTop - L.rHopperBot) * 0.54;
  const moundGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rHopperBot * 0.84, 0.018 * S],
    [beanFillR * 0.84, beanFillH * 0.82],
    [beanFillR * 0.62, beanFillH * 0.96],
    [0, beanFillH]
  ], 16);
  const moundMesh = markNamedPart(makeMesh('grinder_bean_mound', moundGeo, matBeans));
  moundMesh.position.set(0, L.hopperBaseY, L.bodyZ);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const beanGeo = makeSmoothBlob(0.011 * S, {
    wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 1.32, scaleY: 0.72, scaleZ: 0.92, seed: 19
  });
  for (let i = 0; i < 10; i++) {
    const ang = (i / 10) * Math.PI * 2 + rand() * 0.3;
    const dist = (0.18 + (i % 3) * 0.22) * beanFillR * 0.78;
    const bean = makeMesh(`grinder_bean_${i + 1}`, beanGeo, matBeans);
    bean.position.set(
      Math.cos(ang) * dist,
      L.hopperBaseY + beanFillH * (0.94 - (dist / (beanFillR + 0.001)) * 0.14),
      L.bodyZ + Math.sin(ang) * dist
    );
    bean.rotation.set((rand() - 0.5) * 0.7, rand() * Math.PI, (rand() - 0.5) * 0.7);
    animGroup.add(bean);
  }
  beanGeo.dispose();

  // Outer transparent flared glass hopper
  const hopperGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rHopperBot, 0.006 * S],
    [L.rHopperBot * 1.04, 0.026 * S],
    [L.rHopperTop * 0.88, L.hopperH * 0.42],
    [L.rHopperTop, L.hopperH * 0.92],
    [L.rHopperTop * 1.03, L.hopperH],
    [L.rHopperTop * 0.94, L.hopperH],
    [0, L.hopperH - 0.004 * S]
  ], 24);
  const hopperMesh = markNamedPart(makeMesh('grinder_glass_hopper', hopperGeo, matGlass, false));
  hopperMesh.position.set(0, L.hopperBaseY, L.bodyZ);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  // 5. Hinged hopper lid (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('grinder_lid_hinge_knuckle', hingeKnuckleGeo, matTrim);
  hingeKnuckle.position.set(0, L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.002 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rHopperTop * 0.91, -0.008 * S],
    [L.rHopperTop * 0.91, 0],
    [L.rHopperTop * 1.06, 0],
    [L.rHopperTop * 1.05, 0.010 * S],
    [L.rHopperTop * 0.72, L.lidArchH * 0.76],
    [L.rHopperTop * 0.28, L.lidArchH],
    [0, L.lidArchH]
  ], 24);
  const lidMesh = markNamedPart(makeMesh('grinder_hopper_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.rHopperTop);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.010 * S, 0.010 * S],
    [0.022 * S, 0.020 * S], [0.020 * S, 0.030 * S], [0, 0.032 * S]
  ], 14);
  const finial = markNamedPart(makeMesh('grinder_lid_knob', finialGeo, matWood));
  finial.position.set(0, L.lidArchH - 0.004 * S, L.rHopperTop);
  lidOffset.add(finial);
  finialGeo.dispose();

  // 6. Front delivery assembly: Classic Doser Chamber + Lever vs Modern Direct-Grind OLED
  if (hasDoserChamber) {
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.084 * S, 0.012 * S, 1, 2.5));
    const bridgeMesh = makeMesh('grinder_chute_bridge', bridgeGeo, matBody);
    bridgeMesh.position.set(0, L.doserMidY + 0.024 * S, L.bodyZ + L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const doserGeo = makeLatheProfile([
      [0, 0], [L.rDoser * 0.56, 0], [L.rDoser * 0.72, 0.022 * S],
      [L.rDoser, 0.038 * S], [L.rDoser, L.doserH - 0.012 * S],
      [L.rDoser * 1.05, L.doserH - 0.006 * S], [L.rDoser * 1.05, L.doserH],
      [0, L.doserH]
    ], 22);
    const doserMesh = markNamedPart(makeMesh('grinder_doser_chamber', doserGeo, matSteel));
    doserMesh.position.set(0, L.doserMidY - L.doserH * 0.52, L.doserZ);
    animGroup.add(doserMesh);
    doserGeo.dispose();

    const doserCapGeo = makeLatheProfile([
      [0, 0], [L.rDoser * 1.06, 0], [L.rDoser * 1.02, 0.014 * S],
      [L.rDoser * 0.45, 0.022 * S], [0, 0.024 * S]
    ], 20);
    const doserCap = markNamedPart(makeMesh('grinder_doser_lid', doserCapGeo, matTrim));
    doserCap.position.set(0, L.doserMidY + L.doserH * 0.46, L.doserZ);
    animGroup.add(doserCap);
    doserCapGeo.dispose();

    // Front integrated brass coffee tamper disc mounted on doser front
    const tamperGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.026 * S, 0.010 * S],
      [0.014 * S, 0.016 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const tamperMesh = markNamedPart(makeMesh('grinder_front_tamper', tamperGeo, matTrim));
    tamperMesh.rotation.x = Math.PI * 0.5;
    tamperMesh.position.set(0, L.doserMidY + 0.008 * S, L.doserZ + L.rDoser - 0.004 * S);
    animGroup.add(tamperMesh);
    tamperGeo.dispose();

    // Articulated side dosing lever (lever_pivot on -X side of doser)
    const leverPivot = markNamedPart(mountPivotAtLocal(
      'lever_pivot', animGroup,
      [-L.rDoser * 0.92, L.doserMidY - 0.018 * S, L.doserZ],
      {
        role: 'dosing_lever',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-48, 0] },
        defaultOpenRatio: openAmount
      }
    ));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [0, -openAmount * 0.72, 0] });

    const leverArmGeo = makeTaperedTube([
      [0.010 * S, 0, 0],
      [-0.044 * S, 0.004 * S, 0.012 * S],
      [-0.068 * S, 0.006 * S, 0.056 * S]
    ], [0.009 * S, 0.008 * S, 0.007 * S], 10, 8);
    leverOffset.add(makeMesh('grinder_doser_lever_arm', leverArmGeo, matSteel));
    leverArmGeo.dispose();

    const leverHandleGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.006 * S], [0.016 * S, 0.024 * S], [0.013 * S, 0.042 * S], [0, 0.046 * S]
    ], 12);
    const leverHandle = markNamedPart(makeMesh('grinder_doser_lever_knob', leverHandleGeo, matWood));
    leverHandle.position.set(-0.068 * S, 0.006 * S, 0.056 * S);
    leverHandle.rotation.set(Math.PI * 0.46, 0, 0.25);
    leverOffset.add(leverHandle);
    leverHandleGeo.dispose();
  } else {
    // Modern Direct-Grind angled stainless spout + recessed digital OLED timer
    const chuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.092 * S, 0.072 * S, 0.012 * S, 1, 2.4));
    const chuteMesh = markNamedPart(makeMesh('grinder_direct_chute', chuteGeo, matSteel));
    chuteMesh.position.set(0, L.doserMidY - 0.012 * S, L.bodyZ + L.bodyD * 0.5 + 0.024 * S);
    chuteMesh.rotation.x = 0.26;
    animGroup.add(chuteMesh);
    chuteGeo.dispose();

    const oledHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      0.106 * S, 0.064 * S, 0.028 * S, 0.009 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }
    ));
    const oledHousing = markNamedPart(makeMesh('grinder_oled_bezel', oledHousingGeo, matRubber));
    oledHousing.position.set(0, L.doserMidY + 0.048 * S, L.bodyZ + L.bodyD * 0.5 + 0.016 * S);
    oledHousing.rotation.x = -0.22;
    animGroup.add(oledHousing);
    oledHousingGeo.dispose();

    const matOled = makeCanvasDecal('mat_grinder_oled_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B1219';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 42px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('18.5g', w * 0.5, h * 0.42, w - 24);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('07.4s · DOUBLE', w * 0.5, h * 0.78, w - 24);
    }, {
      width: 256, height: 128, transparent: false, roughness: 0.14, metalness: 0.05,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('grinder_oled_display', oledHousing, matOled, [0.084 * S, 0.044 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.008 * S,
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.6));
    for (const [bIdx, bx] of [[1, -0.024 * S], [2, 0.024 * S]]) {
      const btn = makeMesh(`grinder_dose_btn_${bIdx}`, btnGeo, matTrim);
      btn.position.set(bx, L.doserMidY + 0.006 * S, L.bodyZ + L.bodyD * 0.5 + 0.028 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();
  }

  // Portafilter support fork + under-chute barista LED worklight
  const forkBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const forkBracket = makeMesh('grinder_fork_bracket', forkBracketGeo, matSteel);
  forkBracket.position.set(0, L.dripTopY + 0.056 * S, L.bodyZ + L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(forkBracket);
  forkBracketGeo.dispose();

  for (const sx of [-1, 1]) {
    const prongGeo = makeTaperedTube([
      [sx * 0.026 * S, L.dripTopY + 0.056 * S, L.bodyZ + L.bodyD * 0.5 + 0.010 * S],
      [sx * 0.036 * S, L.dripTopY + 0.052 * S, L.dripZ - 0.004 * S],
      [sx * 0.036 * S, L.dripTopY + 0.062 * S, L.dripZ + 0.036 * S]
    ], [0.007 * S, 0.0065 * S, 0.0055 * S], 10, 8);
    animGroup.add(makeMesh(`grinder_portafilter_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matSteel));
    prongGeo.dispose();
  }

  const ledBarGeo = makeRoundedBox(0.048 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.6);
  const ledBar = makeMesh('grinder_chute_worklight', ledBarGeo, matLed, false);
  ledBar.position.set(0, L.doserMidY - 0.068 * S, L.bodyZ + L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // 7. Standard sockets & analytical collider
  addSocket('cup_slot', animGroup, [0, L.dripTopY + 0.004 * S, L.dripZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hopperBaseY + L.hopperH * 0.45, L.bodyZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidArchH + 0.032 * S, L.rHopperTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_grinder_body',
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