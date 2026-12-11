// Asset: foot_pedal_bin | Pack: interior | OpenPoly3D V1.0 Recipe
// Stylized pedal-operated waste bin with articulated hinge lid, coupled foot pedal, hollow inner liner, and 4-view hardware detail.

export const meta = {
  id: 'foot_pedal_bin',
  name: 'Pedal Foot Bin',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'foot_pedal_trigger', 'customizable_colorway'],
  sceneTags: ['bin', 'trash', 'pedal', 'foot_bin', 'interior', 'kitchen', 'office', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity for trash bag liners or small discarded props',
    top_stack: 'Top center of the domed lid when resting closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'retro_cream', 'matte_sage', 'studio_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.38,
      max: 0.76,
      step: 0.04
    },
    hasInnerLiner: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHandles: {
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
      label: 'Brushed Steel Pedal Bin',
      values: { colorway: 'brushed_steel', accentColor: '', binHeight: 0.56, hasInnerLiner: true, hasSideHandles: true, openAmount: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bath Bin',
      values: { colorway: 'retro_cream', accentColor: '', binHeight: 0.38, hasInnerLiner: false, hasSideHandles: false, openAmount: 0.0, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Kitchen Bin Open',
      values: { colorway: 'matte_sage', accentColor: '', binHeight: 0.76, hasInnerLiner: true, hasSideHandles: true, openAmount: 0.8, scale: 1.20 }
    },
    night_or_state: {
      label: 'Charcoal Sensor Bin Open',
      values: { colorway: 'studio_charcoal', accentColor: '#00E5FF', binHeight: 0.60, hasInnerLiner: true, hasSideHandles: false, openAmount: 0.7, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Cream Studio Bin',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', binHeight: 0.48, hasInnerLiner: false, hasSideHandles: true, openAmount: 0.3, scale: 1.05 }
    }
  },
  relatedAssets: [
    'kitchen_counter_island',
    'modern_soap_dispenser',
    'under_sink_caddy',
    'minimalist_coat_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'retro_cream', 'matte_sage', 'studio_charcoal'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.38, 0.76, 0.56);
  const hasInnerLiner = options.hasInnerLiner !== undefined ? Boolean(options.hasInnerLiner) : true;
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, binHeight, hasInnerLiner, hasSideHandles, openAmount, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_steel:   { body: '#BAC5D0', bodyRough: 0.28, bodyMetal: 0.54, trim: '#CFD8E2', rubber: '#2C313A', inner: '#343A44', bag: '#DCE3EA', led: '#3FB950' },
    retro_cream:     { body: '#F3E9D7', bodyRough: 0.42, bodyMetal: 0.08, trim: '#D4A24C', rubber: '#3B342E', inner: '#4A433D', bag: '#EAE3D6', led: '#FF9E2C' },
    matte_sage:      { body: '#7E9A87', bodyRough: 0.46, bodyMetal: 0.06, trim: '#C6CFD6', rubber: '#2D3430', inner: '#363E39', bag: '#E2E7E3', led: '#00E5FF' },
    studio_charcoal: { body: '#3C424C', bodyRough: 0.44, bodyMetal: 0.14, trim: '#B8C4D0', rubber: '#22262C', inner: '#2A2F37', bag: '#C8D0D8', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const baseH = 0.048 * S;
  const totalBodyH = binHeight * S;
  const bodyTopY = baseH + totalBodyH;
  const rBase = 0.172 * S;
  const rBodyBot = 0.158 * S;
  const rBodyTop = 0.168 * S;
  const wallThick = 0.014 * S;
  const innerFloorY = baseH + 0.016 * S;
  const lidDomeH = 0.056 * S;
  const lidHingeY = bodyTopY + 0.012 * S;
  const lidHingeZ = -(rBodyTop + 0.014 * S);
  const pedalPivotY = 0.044 * S;
  const pedalPivotZ = rBase - 0.016 * S;
  const pedalLen = 0.084 * S;

  const L = strictLayout({
    S, baseH, totalBodyH, bodyTopY, rBase, rBodyBot, rBodyTop, wallThick,
    innerFloorY, lidDomeH, lidHingeY, lidHingeZ, pedalPivotY, pedalPivotZ, pedalLen
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyMetal > 0.3 ? 0.88 : 0.22,
    microKind: pal.bodyMetal > 0.3 ? 'metal' : 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'none'
  });
  const matHardware = makeMat('mat_bin_hardware', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matInner = makeMat('mat_bin_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.64, metalness: 0.04
  });
  const matBag = makeMat('mat_bin_liner_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.78, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) {
      matByName.mat_bin_body.color.set(p.body);
      setBasePbr(matByName.mat_bin_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: p.bodyMetal > 0.3 ? 0.88 : 0.22
      });
    }
    if (matByName.mat_bin_hardware) matByName.mat_bin_hardware.color.set(p.trim);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_inner) matByName.mat_bin_inner.color.set(p.inner);
    if (matByName.mat_bin_liner_bag) matByName.mat_bin_liner_bag.color.set(p.bag);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.40);
    }
  });

  const rSeg = lodSeg(28, 16);

  // 1. Non-slip base plinth & 4 rubber feet
  const baseGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rBase - 0.006 * S, 0.006 * S],
    [L.rBase, 0.012 * S],
    [L.rBase, L.baseH - 0.010 * S],
    [L.rBodyBot + 0.006 * S, L.baseH],
    [0, L.baseH]
  ], rSeg);
  const basePlinth = markNamedPart(makeMesh('bin_base_plinth', baseGeo, matRubber));
  animGroup.add(basePlinth);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, 0.008 * S],
    [0.020 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const fx = Math.cos(ang) * (L.rBase - 0.036 * S);
    const fz = Math.sin(ang) * (L.rBase - 0.036 * S);
    const foot = makeMesh(`bin_foot_pad_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front pedal housing shroud
  const pedalShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.5));
  const pedalShroud = markNamedPart(makeMesh('bin_pedal_housing', pedalShroudGeo, matRubber));
  pedalShroud.position.set(0, 0.034 * S, L.rBase - 0.022 * S);
  animGroup.add(pedalShroud);
  pedalShroudGeo.dispose();

  // 2. Hollow double-walled outer barrel shell
  const rMid = (L.rBodyBot + L.rBodyTop) * 0.5 + 0.004 * S;
  const bodyGeo = makeLatheProfile([
    [0, L.baseH - 0.008 * S],
    [L.rBodyBot, L.baseH - 0.008 * S],
    [L.rBodyBot + 0.002 * S, L.baseH + L.totalBodyH * 0.14],
    [rMid, L.baseH + L.totalBodyH * 0.52],
    [L.rBodyTop, L.bodyTopY - 0.012 * S],
    [L.rBodyTop + 0.004 * S, L.bodyTopY],
    [L.rBodyTop - L.wallThick * 0.45, L.bodyTopY + 0.008 * S],
    [L.rBodyTop - L.wallThick, L.bodyTopY - 0.004 * S],
    [L.rBodyBot - L.wallThick, L.innerFloorY + 0.012 * S],
    [L.rBodyBot - L.wallThick - 0.008 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ], rSeg);
  const bodyMesh = markNamedPart(makeMesh('bin_outer_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Accent embossed horizontal bands
  const ribLowGeo = new THREE.TorusGeometry(L.rBodyBot + 0.004 * S, 0.0045 * S, 8, rSeg);
  const ribLow = makeMesh('bin_body_rib_low', ribLowGeo, matHardware);
  ribLow.rotation.x = Math.PI * 0.5;
  ribLow.position.set(0, L.baseH + L.totalBodyH * 0.16, 0);
  const ribHighGeo = new THREE.TorusGeometry(L.rBodyTop + 0.002 * S, 0.0045 * S, 8, rSeg);
  const ribHigh = makeMesh('bin_body_rib_high', ribHighGeo, matHardware);
  ribHigh.rotation.x = Math.PI * 0.5;
  ribHigh.position.set(0, L.bodyTopY - 0.042 * S, 0);
  animGroup.add(ribLow, ribHigh);
  ribLowGeo.dispose(); ribHighGeo.dispose();

  // Top rolled steel collar rim
  const collarGeo = makeLatheProfile([
    [L.rBodyTop - L.wallThick * 0.3, L.bodyTopY - 0.006 * S],
    [L.rBodyTop + 0.008 * S, L.bodyTopY - 0.004 * S],
    [L.rBodyTop + 0.009 * S, L.bodyTopY + 0.010 * S],
    [L.rBodyTop - L.wallThick * 0.35, L.bodyTopY + 0.012 * S],
    [L.rBodyTop - L.wallThick * 0.85, L.bodyTopY + 0.005 * S],
    [L.rBodyTop - L.wallThick * 0.3, L.bodyTopY - 0.006 * S]
  ], rSeg);
  const topCollar = markNamedPart(makeMesh('bin_top_collar', collarGeo, matHardware));
  animGroup.add(topCollar);
  collarGeo.dispose();

  // Localized front status LED pill on upper collar
  const statusBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const statusBezel = makeMesh('bin_status_bezel', statusBezelGeo, matRubber);
  statusBezel.position.set(0, L.bodyTopY - 0.018 * S, L.rBodyTop + 0.004 * S);
  const statusLedGeo = makeRoundedBox(0.024 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const statusLed = makeMesh('bin_status_led', statusLedGeo, matLed, false);
  statusLed.position.set(0, L.bodyTopY - 0.018 * S, L.rBodyTop + 0.010 * S);
  animGroup.add(statusBezel, statusLed);
  statusBezelGeo.dispose(); statusLedGeo.dispose();

  // Front raised badge plate + decal
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.056 * S, 0.012 * S, 0.005 * S, 2, 2.5));
  const badgePlate = markNamedPart(makeMesh('bin_front_badge', badgePlateGeo, matHardware));
  badgePlate.position.set(0, L.baseH + L.totalBodyH * 0.62, rMid + 0.003 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bin_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFD8E2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STEP BIN', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('bin_front_badge_decal', badgePlate, matBadgeDecal, [0.096 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Rear external linkage spine, hinge knuckles, wall bumper & carry bar (Back 3/4 detail)
  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.totalBodyH * 0.88, 0.028 * S, 0.008 * S, 2, 2.4));
  const rearSpine = markNamedPart(makeMesh('bin_rear_spine', rearSpineGeo, matRubber));
  rearSpine.position.set(0, L.baseH + L.totalBodyH * 0.48, -(rMid + 0.002 * S));
  animGroup.add(rearSpine);
  rearSpineGeo.dispose();

  makeStrutBetween(
    'bin_rear_linkage_rod',
    [0, L.baseH + 0.02 * S, -(L.rBodyBot + 0.018 * S)],
    [0, L.lidHingeY - 0.012 * S, -(L.rBodyTop + 0.018 * S)],
    0.0055 * S,
    matHardware,
    { parent: animGroup, embed: 0.008 * S }
  );

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.030 * S, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matHardware);
    knuckle.position.set(sgn * 0.024 * S, L.lidHingeY - 0.004 * S, L.lidHingeZ + 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.024 * S, 0.022 * S, 0.008 * S, 2, 2.4));
  const rearBumper = makeMesh('bin_rear_bumper', bumperGeo, matRubber);
  rearBumper.position.set(0, L.bodyTopY - 0.068 * S, -(L.rBodyTop + 0.010 * S));
  animGroup.add(rearBumper);
  bumperGeo.dispose();

  const rearGripGeo = makeTaperedTube([
    [-0.048 * S, L.bodyTopY - 0.125 * S, -(L.rBodyTop - 0.004 * S)],
    [-0.044 * S, L.bodyTopY - 0.125 * S, -(L.rBodyTop + 0.032 * S)],
    [0.044 * S, L.bodyTopY - 0.125 * S, -(L.rBodyTop + 0.032 * S)],
    [0.048 * S, L.bodyTopY - 0.125 * S, -(L.rBodyTop - 0.004 * S)]
  ], 0.007 * S, 14, 8);
  const rearGrip = markNamedPart(makeMesh('bin_rear_carry_grip', rearGripGeo, matHardware));
  animGroup.add(rearGrip);
  rearGripGeo.dispose();

  // 4. Optional removable inner bucket & liner cuff (structure knob)
  if (hasInnerLiner) {
    const rInnerOut = L.rBodyTop - L.wallThick - 0.012 * S;
    const rInnerBot = L.rBodyBot - L.wallThick - 0.012 * S;
    const innerTopY = L.bodyTopY - 0.012 * S;
    const innerPailGeo = makeLatheProfile([
      [0, L.innerFloorY + 0.006 * S],
      [rInnerBot, L.innerFloorY + 0.006 * S],
      [rInnerOut, innerTopY],
      [rInnerOut - 0.007 * S, innerTopY],
      [rInnerBot - 0.007 * S, L.innerFloorY + 0.014 * S],
      [0, L.innerFloorY + 0.014 * S]
    ], lodSeg(22, 14));
    const innerPail = markNamedPart(makeMesh('bin_inner_pail', innerPailGeo, matInner));
    animGroup.add(innerPail);
    innerPailGeo.dispose();

    const linerCuffGeo = makeLatheProfile([
      [rInnerOut - 0.009 * S, innerTopY - 0.022 * S],
      [rInnerOut + 0.003 * S, innerTopY - 0.016 * S],
      [rInnerOut + 0.004 * S, innerTopY + 0.005 * S],
      [rInnerOut - 0.008 * S, innerTopY + 0.006 * S],
      [rInnerOut - 0.011 * S, innerTopY - 0.022 * S],
      [rInnerOut - 0.009 * S, innerTopY - 0.022 * S]
    ], lodSeg(22, 14));
    const linerCuff = markNamedPart(makeMesh('bin_liner_cuff', linerCuffGeo, matBag));
    animGroup.add(linerCuff);
    linerCuffGeo.dispose();

    const bailPts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const a = Math.PI * t;
      bailPts.push([
        Math.cos(a) * (rInnerOut - 0.010 * S),
        innerTopY - 0.006 * S,
        Math.sin(a) * (rInnerOut - 0.014 * S)
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.004 * S, 16, 6);
    const bailHandle = makeMesh('bin_inner_bail', bailGeo, matHardware);
    animGroup.add(bailHandle);
    bailGeo.dispose();

    const lugGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
      const lug = makeMesh(`bin_bail_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matInner);
      lug.position.set(sgn * (rInnerOut - 0.004 * S), innerTopY - 0.008 * S, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  // 5. Optional side carry handles & rivets (structure knob)
  if (hasSideHandles) {
    const sideBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.096 * S, 0.005 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const handleY = L.baseH + L.totalBodyH * 0.68;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const brk = markNamedPart(makeMesh(`bin_side_bracket_${tag}`, sideBrkGeo, matHardware));
      brk.position.set(sgn * (rMid + 0.002 * S), handleY, 0);
      animGroup.add(brk);

      const gripGeo = makeTaperedTube([
        [sgn * (rMid + 0.004 * S), handleY, -0.032 * S],
        [sgn * (rMid + 0.034 * S), handleY - 0.006 * S, -0.026 * S],
        [sgn * (rMid + 0.034 * S), handleY - 0.006 * S, 0.026 * S],
        [sgn * (rMid + 0.004 * S), handleY, 0.032 * S]
      ], 0.0065 * S, 12, 8);
      const grip = markNamedPart(makeMesh(`bin_side_handle_${tag}`, gripGeo, matHardware));
      animGroup.add(grip);
      gripGeo.dispose();

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`bin_side_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
        riv.position.set(sgn * (rMid + 0.009 * S), handleY, sz * 0.034 * S);
        animGroup.add(riv);
      }
    }
    sideBrkGeo.dispose(); rivetGeo.dispose();
  }

  // 6. Articulated hinged lid (Zeroed Rest Pose + makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const rLid = L.rBodyTop + 0.011 * S;
  const lidDomeGeo = makeLatheProfile([
    [0, L.lidDomeH * 0.35],
    [rLid - 0.016 * S, L.lidDomeH * 0.24],
    [rLid - 0.012 * S, -0.004 * S],
    [rLid, -0.004 * S],
    [rLid + 0.002 * S, 0.010 * S],
    [rLid - 0.014 * S, L.lidDomeH * 0.56],
    [rLid * 0.58, L.lidDomeH * 0.88],
    [rLid * 0.22, L.lidDomeH * 0.98],
    [0, L.lidDomeH]
  ], rSeg);
  const lidDome = markNamedPart(makeMesh('bin_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRingGeo = new THREE.TorusGeometry(rLid * 0.56, 0.004 * S, 8, rSeg);
  const lidRing = makeMesh('bin_lid_trim_ring', lidRingGeo, matHardware);
  lidRing.rotation.x = Math.PI * 0.5;
  lidRing.position.set(0, L.lidDomeH * 0.88, lidCenterZ);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  const lidGasketGeo = new THREE.TorusGeometry(L.rBodyTop - 0.006 * S, 0.0055 * S, 8, rSeg);
  const lidGasket = makeMesh('bin_lid_gasket', lidGasketGeo, matRubber);
  lidGasket.rotation.x = Math.PI * 0.5;
  lidGasket.position.set(0, 0.002 * S, lidCenterZ);
  lidOffset.add(lidGasket);
  lidGasketGeo.dispose();

  const lidArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.5));
  const lidArm = makeMesh('bin_lid_hinge_arm', lidArmGeo, matHardware);
  lidArm.position.set(0, 0.004 * S, 0.018 * S);
  const lidPinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.068 * S, 8);
  const lidPin = makeMesh('bin_lid_hinge_pin', lidPinGeo, matHardware);
  lidPin.rotation.z = Math.PI * 0.5;
  lidPin.position.set(0, 0, 0);
  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.009 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const lidTab = makeMesh('bin_lid_lift_tab', lidTabGeo, matHardware);
  lidTab.position.set(0, 0.004 * S, lidCenterZ + rLid + 0.006 * S);
  lidOffset.add(lidArm, lidPin, lidTab);
  lidArmGeo.dispose(); lidPinGeo.dispose(); lidTabGeo.dispose();

  // 7. Articulated foot pedal (Zeroed Rest Pose + coupled press offset)
  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalPivotY, L.pedalPivotZ], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 20] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.32, 0, 0] });

  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, L.pedalLen * 0.85, 0.004 * S, 1, 2.5));
  const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matHardware);
  pedalArm.position.set(0, 0, L.pedalLen * 0.34);
  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.015 * S, 0.058 * S, 0.006 * S, 2, 2.4));
  const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matHardware));
  pedalPad.position.set(0, 0.002 * S, L.pedalLen * 0.72);
  pedalOffset.add(pedalArm, pedalPad);
  pedalArmGeo.dispose(); pedalPadGeo.dispose();

  const treadGeo = makeRoundedBox(0.088 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let i = -1; i <= 1; i++) {
    const tread = makeMesh(`bin_pedal_tread_${i + 2}`, treadGeo, matRubber);
    tread.position.set(0, 0.010 * S, L.pedalLen * 0.72 + i * 0.015 * S);
    pedalOffset.add(tread);
  }
  treadGeo.dispose();

  // 8. Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bin_body',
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