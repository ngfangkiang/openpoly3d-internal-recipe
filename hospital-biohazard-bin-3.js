// Asset: hospital_biohazard_bin | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated foot-pedal medical biohazard waste bin with hollow cavity, liner bag & rear linkage

export const meta = {
  id: 'hospital_biohazard_bin',
  name: 'Hospital Biohazard Bin',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'foot_pedal_actuated', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'biohazard', 'bin', 'waste', 'prop', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow biohazard bin cavity for medical waste bags or pickup props',
    top_stack: 'Top center of hinged lid for placing small clinical trays or hazard tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'biohazard_red',
      options: ['biohazard_red', 'clinical_yellow', 'stainless_clinic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.90,
      step: 0.04
    },
    hasWheelBase: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Red Clinical Biohazard Bin',
      values: { colorway: 'biohazard_red', accentColor: '', binHeight: 0.72, hasWheelBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Yellow Sharps Bin',
      values: { colorway: 'clinical_yellow', accentColor: '', binHeight: 0.56, hasWheelBase: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Large Rolling Biohazard Bin',
      values: { colorway: 'biohazard_red', accentColor: '', binHeight: 0.90, hasWheelBase: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Sensor Bin',
      values: { colorway: 'stainless_clinic', accentColor: '#FF3B6B', binHeight: 0.76, hasWheelBase: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stationary Infectious Bin',
      values: { colorway: 'clinical_yellow', accentColor: '#FF9E2C', binHeight: 0.68, hasWheelBase: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'hospital_medicine_cart',
    'hospital_sharps_container',
    'hospital_examination_bed'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['biohazard_red', 'clinical_yellow', 'stainless_clinic'], 'biohazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.56, 0.90, 0.72);
  const hasWheelBase = options.hasWheelBase !== undefined ? Boolean(options.hasWheelBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasWheelBase, openAmount, nightMode, scale: scaleVal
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
    biohazard_red: {
      body: '#C93B4B', lid: '#A82636', steel: '#B8C4D0', rubber: '#2B313B',
      liner: '#E04858', led: '#00E5FF', badgeBg: '#FFF6E5', badgeInk: '#1E232B'
    },
    clinical_yellow: {
      body: '#E2B13C', lid: '#C49022', steel: '#B8C4D0', rubber: '#2B313B',
      liner: '#F2C94C', led: '#FF3B6B', badgeBg: '#1E232B', badgeInk: '#F2C94C'
    },
    stainless_clinic: {
      body: '#D8E0E8', lid: '#C93B4B', steel: '#B8C4D0', rubber: '#2B313B',
      liner: '#D63D4D', led: '#00E5FF', badgeBg: '#FFF6E5', badgeInk: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.biohazard_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = (hasWheelBase ? 0.042 : 0.026) * S;
  const plinthH = 0.056 * S;
  const bodyW = 0.44 * S;
  const bodyD = 0.36 * S;
  const totalH = binHeight * S;
  const lidH = 0.068 * S;
  const lidArchH = 0.036 * S;
  const bodyH = Math.max(0.34 * S, totalH - footH - plinthH - lidH);
  const wallThick = 0.028 * S;
  const bodyBotY = footH + plinthH;
  const lidHingeY = bodyBotY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const rWheel = 0.046 * S;
  const rFoot = 0.026 * S;
  const pedalY = footH + plinthH * 0.46;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, footH, plinthH, bodyW, bodyD, totalH, lidH, lidArchH, bodyH,
    wallThick, bodyBotY, lidHingeY, lidHingeZ, rWheel, rFoot, pedalY, smoothVal
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, weathering: 'subtle'
  });
  const matLid = makeMat('mat_bin_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.46, metalness: 0.05, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.biohazard_red;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_lid) matByName.mat_bin_lid.color.set(p.lid);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.45);
    }
  });

  // 1. Base Plinth & Anti-Slip Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.028 * S, L.plinthH, L.bodyD + 0.036 * S, 0.014 * S, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [L.rFoot * 0.78, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 10);
  const footFrontZ = L.bodyD * 0.5 - 0.042 * S;
  const footBackZ = -L.bodyD * 0.5 + 0.042 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * (L.bodyW * 0.5 - 0.048 * S);
    const frontFoot = makeMesh(`bin_foot_f_${tag}`, footGeo, matRubber);
    frontFoot.position.set(fx, 0, footFrontZ);
    animGroup.add(frontFoot);
    if (!hasWheelBase) {
      const backFoot = makeMesh(`bin_foot_b_${tag}`, footGeo, matRubber);
      backFoot.position.set(fx, 0, footBackZ);
      animGroup.add(backFoot);
    }
  }
  footGeo.dispose();

  // 2. Main Hollow Biohazard Bin Body (True Upward Cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.bodyH * 0.84, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Top Molded Collar Rim & Structural Side Ribs
  const collarH = 0.032 * S;
  const collarFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, collarH, 0.034 * S, 0.008 * S, 2, L.smoothVal));
  const collarSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, collarH, L.bodyD - 0.022 * S, 0.008 * S, 2, L.smoothVal));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`bin_collar_${sz > 0 ? 'f' : 'b'}`, collarFrontGeo, matLid);
    rail.position.set(0, L.lidHingeY - collarH * 0.45, sz * (L.bodyD * 0.5 - 0.004 * S));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const rail = makeMesh(`bin_collar_${sTag}`, collarSideGeo, matLid);
    rail.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.lidHingeY - collarH * 0.45, 0);
    animGroup.add(rail);

    const sideRib = makeMesh(`bin_side_rib_${sTag}`, makeRoundedBox(0.018 * S, L.bodyH * 0.72, 0.056 * S, 0.006 * S, 1, 2.5), matBody);
    sideRib.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyBotY + L.bodyH * 0.48, 0);
    animGroup.add(sideRib);

    const gripBar = makeMesh(`bin_side_grip_${sTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.14 * S, 0.008 * S, 1, 2.6)), matSteel);
    gripBar.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), L.lidHingeY - 0.075 * S, 0);
    animGroup.add(gripBar);
  }
  collarFrontGeo.dispose();
  collarSideGeo.dispose();

  // Inner Folded Biohazard Liner Bag & Interior Retention Ring
  const linerGeo = makeRecessedPanel(L.bodyW - L.wallThick * 2 - 0.014 * S, L.bodyH * 0.78, L.bodyD - L.wallThick * 2 - 0.014 * S, 0.012 * S, L.bodyH * 0.70, 0.006 * S, { upAxis: '+y' });
  const linerMesh = markNamedPart(makeMesh('bin_bag_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.bodyBotY + L.bodyH * 0.56, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 3. Front Biohazard Emblem Plate, Decal & Clinical Sensor LED
  const frontPlateW = L.bodyW * 0.66;
  const frontPlateH = L.bodyH * 0.54;
  const frontPlate = markNamedPart(makeMesh('bin_front_plate', bakeConvexEdgeHighlight(makeRoundedBox(frontPlateW, frontPlateH, 0.016 * S, 0.006 * S, 1, 2.5)), matLid));
  frontPlate.position.set(0, L.bodyBotY + L.bodyH * 0.50, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontPlate);

  const matBioDecal = makeCanvasDecal('mat_bin_biohazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Top banner bar
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.fillRect(24, 24, w - 48, 56);
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIOHAZARD', w * 0.5, 54, w - 72);

    // Classic trefoil biohazard emblem
    const cx = w * 0.5;
    const cy = h * 0.51;
    const rOuter = 68;
    const rInner = 42;
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.fillStyle = pal.badgeInk;
    for (let i = 0; i < 3; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      const ox = cx + Math.cos(ang) * 44;
      const oy = cy + Math.sin(ang) * 44;
      ctx2d.beginPath();
      ctx2d.arc(ox, oy, rOuter, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.badgeBg;
    for (let i = 0; i < 3; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      const ix = cx + Math.cos(ang) * 60;
      const iy = cy + Math.sin(ang) * 60;
      ctx2d.beginPath();
      ctx2d.arc(ix, iy, rInner, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.badgeBg;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.fill();

    // Bottom safety label
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('INFECTIOUS WASTE', w * 0.5, h - 52, w - 64);
  }, { width: 384, height: 384, roughness: 0.36, metalness: 0.04 });

  mountSurfaceDecal('bin_front_biohazard_decal', frontPlate, matBioDecal, [frontPlateW * 0.90, frontPlateH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Localized Sensor / Fill-Level LED Strip on Upper Front Rim
  const sensorBezel = markNamedPart(makeMesh('bin_sensor_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matRubber));
  sensorBezel.position.set(0, L.lidHingeY - 0.056 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(sensorBezel);

  const sensorLed = makeMesh('bin_sensor_led', makeRoundedBox(0.068 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.4), matLed, false);
  sensorLed.position.set(0, L.lidHingeY - 0.056 * S, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(sensorLed);

  // 4. Articulated Foot Pedal Mechanism
  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalY, L.bodyD * 0.5 - 0.01 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 18] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.24, 0, 0] });

  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.088 * S, 0.005 * S, 1, 2.6));
  const pedalArm = markNamedPart(makeMesh('bin_foot_pedal', pedalArmGeo, matSteel));
  pedalArm.position.set(0, 0, 0.044 * S);
  pedalOffset.add(pedalArm);
  pedalArmGeo.dispose();

  const pedalTread = makeMesh('bin_pedal_tread', makeRoundedBox(0.135 * S, 0.010 * S, 0.052 * S, 0.004 * S, 1, 2.5), matRubber);
  pedalTread.position.set(0, 0.012 * S, 0.054 * S);
  pedalOffset.add(pedalTread);

  for (const sx of [-1, 1]) {
    const guard = makeMesh(`bin_pedal_guard_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, L.plinthH * 0.85, 0.068 * S, 0.006 * S, 1, 2.5), matRubber);
    guard.position.set(sx * 0.105 * S, L.pedalY, L.bodyD * 0.5 + 0.020 * S);
    animGroup.add(guard);
  }

  // 5. Rear Mechanical Linkage, Maintenance Plate & Optional Mobility/Caddy Kit
  const rearChannel = markNamedPart(makeMesh('bin_rear_linkage_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH * 0.86, 0.028 * S, 0.008 * S, 1, 2.5)), matRubber));
  rearChannel.position.set(0, L.bodyBotY + L.bodyH * 0.46, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(rearChannel);

  makeStrutBetween('bin_rear_linkage_rod', [0, L.pedalY, -L.bodyD * 0.5 - 0.024 * S], [0, L.lidHingeY - 0.012 * S, -L.bodyD * 0.5 - 0.024 * S], 0.008 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

  const matRearSpec = makeCanvasDecal('mat_bin_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CLASS B MEDICAL', 20, 40, w - 40);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('CAP: 45L  AUTOCLAVE', 20, 72, w - 40);
    ctx2d.fillText('UNIT: MED-BIO-04', 20, 98, w - 40);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.08 });

  mountSurfaceDecal('bin_rear_spec_decal', bodyMesh, matRearSpec, [0.16 * S, 0.08 * S], {
    face: '-z',
    offsetUV: [0.12 * S, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasWheelBase) {
    // Rear Axle & Twin Clinical Rubber-Tire Wheels
    const wheelZ = -L.bodyD * 0.5 - 0.006 * S;
    const wheelY = L.rWheel;
    const wheelX = L.bodyW * 0.5 + 0.026 * S;

    makeStrutBetween('bin_rear_axle', [-wheelX, wheelY, wheelZ], [wheelX, wheelY, wheelZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

    const tireGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rWheel * 0.85, -0.016 * S], [L.rWheel, -0.010 * S],
      [L.rWheel, 0.010 * S], [L.rWheel * 0.85, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const hubGeo = makeLatheProfile([
      [0, -0.019 * S], [L.rWheel * 0.48, -0.019 * S], [L.rWheel * 0.48, 0.019 * S], [0, 0.019 * S]
    ], 12);

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const wheelGrp = makeMesh(`bin_rear_wheel_${sTag}`, tireGeo, matRubber);
      wheelGrp.rotation.z = Math.PI * 0.5;
      wheelGrp.position.set(sx * wheelX, wheelY, wheelZ);
      const hub = makeMesh(`bin_rear_hub_${sTag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(sx * wheelX, wheelY, wheelZ);
      animGroup.add(wheelGrp, hub);

      makeStrutBetween(`bin_wheel_bracket_${sTag}`, [sx * (L.bodyW * 0.5 - 0.018 * S), L.footH + L.plinthH * 0.5, wheelZ + 0.016 * S], [sx * (wheelX - 0.014 * S), wheelY, wheelZ], 0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    }
    tireGeo.dispose();
    hubGeo.dispose();

    // Rear Push Handle Bar (Mounted well below lidHingeY so lid_pivot sweep never clips)
    const handleY = L.lidHingeY - 0.11 * S;
    const handleZ = -L.bodyD * 0.5 - 0.072 * S;
    const handleHalfW = L.bodyW * 0.36;
    makeStrutBetween('bin_rear_handle_bar', [-handleHalfW, handleY, handleZ], [handleHalfW, handleY, handleZ], 0.012 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
    for (const sx of [-1, 1]) {
      makeStrutBetween(`bin_rear_handle_arm_${sx > 0 ? 'l' : 'r'}`, [sx * handleHalfW, handleY - 0.028 * S, -L.bodyD * 0.5 + 0.008 * S], [sx * handleHalfW, handleY, handleZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    }

    // Asymmetric Side Clip-On Spare Liner Bag Caddy (+X side)
    const caddyW = 0.088 * S;
    const caddyH = 0.15 * S;
    const caddyD = 0.15 * S;
    const caddyX = L.bodyW * 0.5 + caddyW * 0.5 + 0.004 * S;
    const caddyY = L.bodyBotY + L.bodyH * 0.54;
    const caddyMesh = markNamedPart(makeMesh('bin_side_liner_caddy', makeRecessedPanel(caddyW, caddyH, caddyD, 0.012 * S, caddyH * 0.78, 0.006 * S, { upAxis: '+y' }), matSteel));
    caddyMesh.position.set(caddyX, caddyY, 0.02 * S);
    animGroup.add(caddyMesh);

    const rRoll = 0.022 * S;
    const rollGeo = makeLatheProfile([[0, 0], [rRoll, 0], [rRoll, 0.12 * S], [0, 0.12 * S]], 10);
    const spareRoll = makeMesh('bin_spare_liner_roll', rollGeo, matLiner);
    spareRoll.position.set(caddyX, caddyY - 0.015 * S, 0.02 * S);
    spareRoll.rotation.z = -0.06;
    animGroup.add(spareRoll);
    rollGeo.dispose();
  }

  // 6. Articulated Hinged Lid (Zeroed Rest Pose, Preview Angle in lid_open_offset)
  const hingeKnuckleGeo = makeLatheProfile([[0, -0.028 * S], [0.016 * S, -0.028 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 10);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`bin_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matSteel);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * L.bodyW * 0.30, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bodyW + 0.024 * S, L.bodyW + 0.004 * S, L.lidH, L.bodyD + 0.024 * S, L.bodyD + 0.004 * S, L.lidArchH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid_shell', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Front Finger-Lift Lip & Top Structural Ribs
  const lidLip = makeMesh('bin_lid_front_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, 0.018 * S, 0.036 * S, 0.006 * S, 1, 2.6)), matRubber);
  lidLip.position.set(0, 0.018 * S, L.bodyD + 0.018 * S);
  lidOffset.add(lidLip);

  const lidRibGeo = makeRoundedBox(0.018 * S, 0.012 * S, L.bodyD * 0.62, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`bin_lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matBody);
    rib.position.set(sx * L.bodyW * 0.34, L.lidH + L.lidArchH * 0.62, L.bodyD * 0.5);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  // Top-Down Warning Plaque & Decal
  const topBadgeW = L.bodyW * 0.44;
  const topBadgeD = L.bodyD * 0.38;
  const topBadge = markNamedPart(makeMesh('bin_lid_top_badge', bakeConvexEdgeHighlight(makeRoundedBox(topBadgeW, 0.012 * S, topBadgeD, 0.005 * S, 1, 2.5)), matRubber));
  topBadge.position.set(0, L.lidH + L.lidArchH * 0.96, L.bodyD * 0.5);
  lidOffset.add(topBadge);

  const matTopDecal = makeCanvasDecal('mat_bin_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STEP TO OPEN', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BIOHAZARD ONLY', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.04 });

  mountSurfaceDecal('bin_lid_top_decal', topBadge, matTopDecal, [topBadgeW * 0.90, topBadgeD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.bodyH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.008 * S, L.bodyD * 0.5], [0, 0, 0], {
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