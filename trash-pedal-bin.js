// Asset: trash_pedal_bin | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (lid_pivot + pedal_pivot)
// Blueprint: Vinyl-chibi tapered pedal bin with hollow drum, damped rear linkage, and removable liner

export const meta = {
  id: 'trash_pedal_bin',
  name: 'Trash Pedal Bin',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'pedal_actuated', 'customizable_colorway'],
  sceneTags: ['interior', 'kitchen', 'office', 'trash_bin', 'pedal_bin', 'appliance', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable bin liner cavity for trash bags or discarded small props',
    top_stack: 'Top center of closed lid for placing lightweight objects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'matte_cream', 'sage_studio', 'charcoal_pro']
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
      step: 0.04
    },
    hasTrashBagLiner: {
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
      label: 'Brushed Steel Pedal Bin',
      values: { colorway: 'brushed_steel', accentColor: '', binHeight: 0.62, hasTrashBagLiner: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Desk Bin',
      values: { colorway: 'matte_cream', accentColor: '', binHeight: 0.42, hasTrashBagLiner: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Charcoal Open Bin',
      values: { colorway: 'charcoal_pro', accentColor: '', binHeight: 0.78, hasTrashBagLiner: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Sensor Night Studio Bin',
      values: { colorway: 'charcoal_pro', accentColor: '#00E5FF', binHeight: 0.66, hasTrashBagLiner: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sage Unlined Pedal Bin',
      values: { colorway: 'sage_studio', accentColor: '#FF9E2C', binHeight: 0.54, hasTrashBagLiner: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_island_cart',
    'modern_coffee_maker',
    'modular_storage_shelf',
    'cleaning_mop_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'matte_cream', 'sage_studio', 'charcoal_pro'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.42, 0.78, 0.62);
  const hasTrashBagLiner = options.hasTrashBagLiner !== undefined ? Boolean(options.hasTrashBagLiner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasTrashBagLiner, openAmount, nightMode, scale: scaleVal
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
    brushed_steel: { body: '#C4CDD6', lid: '#B8C4D0', trim: '#D6DEE6', rubber: '#2B3038', liner: '#36414F', bag: '#DCE4EC', led: '#00E5FF', bodyRough: 0.28, bodyMetal: 0.54 },
    matte_cream:   { body: '#F2E8D8', lid: '#E8DAC4', trim: '#D4A24C', rubber: '#3A3530', liner: '#4A433D', bag: '#F6F2E9', led: '#FF9E2C', bodyRough: 0.48, bodyMetal: 0.06 },
    sage_studio:   { body: '#7C9A86', lid: '#6B8875', trim: '#C8D2DC', rubber: '#2C3330', liner: '#38443E', bag: '#E2EBE5', led: '#3FB950', bodyRough: 0.50, bodyMetal: 0.06 },
    charcoal_pro:  { body: '#3B424D', lid: '#313742', trim: '#B8C4D0', rubber: '#20242B', liner: '#2A303A', bag: '#8C97A6', led: '#00E5FF', bodyRough: 0.44, bodyMetal: 0.14 }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = binHeight * S;
  const plinthH = 0.044 * S;
  const lidDomeH = 0.052 * S;
  const bodyH = Math.max(0.28 * S, totalH - plinthH - lidDomeH);
  const rBase = 0.172 * S;
  const rBelly = 0.184 * S;
  const rTop = 0.178 * S;
  const wallT = 0.014 * S;
  const rInnerTop = rTop - wallT - 0.008 * S;
  const rInnerBot = rBase - wallT - 0.014 * S;
  const innerFloorY = plinthH + 0.022 * S;
  const topRimY = plinthH + bodyH;
  const lidHingeY = topRimY + 0.006 * S;
  const lidHingeZ = -(rTop + 0.014 * S);
  const pedalPivotY = 0.032 * S;
  const pedalPivotZ = rBase - 0.012 * S;

  const L = strictLayout({
    S, totalH, plinthH, lidDomeH, bodyH,
    rBase, rBelly, rTop, wallT, rInnerTop, rInnerBot,
    innerFloorY, topRimY, lidHingeY, lidHingeZ,
    pedalPivotY, pedalPivotZ
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: colorway === 'brushed_steel' ? 0.88 : 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_bin_lid', 'primary_surface', {
    color: pal.lid,
    roughness: Math.max(0.24, pal.bodyRough - 0.04),
    metalness: pal.bodyMetal,
    hdrMetalness: colorway === 'brushed_steel' ? 0.90 : 0.26
  });
  const matChrome = makeMat('mat_bin_chrome', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.72,
    metalness: 0.04
  });
  const matBag = makeMat('mat_bin_bag', 'cloth_accent', {
    color: pal.bag,
    roughness: 0.44,
    metalness: 0.04,
    microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_bin_paper', 'cloth_accent', {
    color: '#F5EFE2',
    roughness: 0.86,
    metalness: 0.0
  });
  const matCan = makeMat('mat_bin_can', 'metal_hardware', {
    color: '#C93B4B',
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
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
        hdrMetalness: applied.colorway === 'brushed_steel' ? 0.88 : 0.22
      });
    }
    if (matByName.mat_bin_lid) {
      matByName.mat_bin_lid.color.set(p.lid);
      setBasePbr(matByName.mat_bin_lid, {
        roughness: Math.max(0.24, p.bodyRough - 0.04),
        metalness: p.bodyMetal,
        hdrMetalness: applied.colorway === 'brushed_steel' ? 0.90 : 0.26
      });
    }
    if (matByName.mat_bin_chrome) matByName.mat_bin_chrome.color.set(p.trim);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_bag) matByName.mat_bin_bag.color.set(p.bag);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.18);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.45);
    }
  });

  const radSeg = lodSeg(24, 16);

  const plinthGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rBase + 0.008 * S, 0.004 * S],
    [L.rBase + 0.012 * S, 0.014 * S],
    [L.rBase + 0.010 * S, L.plinthH - 0.006 * S],
    [L.rBase + 0.002 * S, L.plinthH + 0.006 * S],
    [0, L.plinthH + 0.006 * S]
  ], radSeg);
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matRubber));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const padGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.056 * S, 0.004 * S, 1, 2.6);
  for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
    const pad = makeMesh(`bin_foot_pad_${idx + 1}`, padGeo, matRubber);
    pad.position.set(Math.cos(ang) * (L.rBase - 0.036 * S), 0.005 * S, Math.sin(ang) * (L.rBase - 0.036 * S));
    pad.rotation.y = -ang;
    animGroup.add(pad);
  }
  padGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, L.plinthH],
    [L.rBase, L.plinthH],
    [L.rBelly, L.plinthH + L.bodyH * 0.42],
    [L.rBelly * 0.992, L.plinthH + L.bodyH * 0.78],
    [L.rTop, L.topRimY - 0.008 * S],
    [L.rTop - 0.004 * S, L.topRimY],
    [L.rTop - L.wallT, L.topRimY],
    [L.rTop - L.wallT, L.topRimY - 0.018 * S],
    [L.rBase - L.wallT, L.innerFloorY],
    [0, L.innerFloorY]
  ], radSeg);
  const drumMesh = markNamedPart(makeMesh('bin_outer_shell', drumGeo, matBody));
  drumMesh.userData.aoOccluder = false;
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rTop - L.wallT - 0.002 * S, L.topRimY - 0.006 * S],
    [L.rTop - L.wallT - 0.002 * S, L.topRimY + 0.007 * S],
    [L.rTop + 0.005 * S, L.topRimY + 0.007 * S],
    [L.rTop + 0.008 * S, L.topRimY - 0.004 * S],
    [L.rTop + 0.005 * S, L.topRimY - 0.022 * S],
    [L.rTop - 0.002 * S, L.topRimY - 0.022 * S]
  ], radSeg);
  const collarMesh = markNamedPart(makeMesh('bin_rim_collar', collarGeo, matChrome));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const beadLow = makeMesh('bin_bead_ring_low', new THREE.TorusGeometry(L.rBase + 0.004 * S, 0.005 * S, 8, radSeg), matChrome);
  beadLow.rotation.x = Math.PI * 0.5;
  beadLow.position.set(0, L.plinthH + 0.024 * S, 0);
  const beadHigh = makeMesh('bin_bead_ring_high', new THREE.TorusGeometry(L.rBelly + 0.001 * S, 0.0045 * S, 8, radSeg), matChrome);
  beadHigh.rotation.x = Math.PI * 0.5;
  beadHigh.position.set(0, L.plinthH + L.bodyH * 0.78, 0);
  animGroup.add(beadLow, beadHigh);

  const ledBezel = markNamedPart(makeMesh(
    'bin_status_led_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.4)),
    matRubber
  ));
  ledBezel.position.set(0, L.topRimY - 0.044 * S, L.rTop + 0.003 * S);
  const ledCore = makeMesh(
    'bin_status_led_core',
    makeRoundedBox(0.042 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.2),
    matLed,
    false
  );
  ledCore.position.set(0, L.topRimY - 0.044 * S, L.rTop + 0.010 * S);
  animGroup.add(ledBezel, ledCore);

  const matBadgeDecal = makeCanvasDecal('mat_bin_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B323C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const a0 = -Math.PI * 0.5 + (i * Math.PI * 2) / 3 + 0.18;
      const a1 = a0 + 1.35;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, w * 0.19, a0, a1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F6F8FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SORT', w * 0.5, h * 0.77, w * 0.56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.15 });
  mountSurfaceDecal('bin_front_badge', drumMesh, matBadgeDecal, [0.115 * S, 0.115 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.088 * S, 0.005 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const plate = makeMesh(`side_handle_plate_${tag}`, handlePlateGeo, matRubber);
    plate.position.set(sgn * (L.rBelly - 0.002 * S), L.topRimY - 0.088 * S, 0);
    animGroup.add(plate);

    const gripPts = [
      [sgn * (L.rBelly - 0.004 * S), L.topRimY - 0.088 * S, -0.032 * S],
      [sgn * (L.rBelly + 0.022 * S), L.topRimY - 0.092 * S, -0.024 * S],
      [sgn * (L.rBelly + 0.026 * S), L.topRimY - 0.096 * S, 0],
      [sgn * (L.rBelly + 0.022 * S), L.topRimY - 0.092 * S, 0.024 * S],
      [sgn * (L.rBelly - 0.004 * S), L.topRimY - 0.088 * S, 0.032 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.009 * S, 10, 8, { profile: 'strap', aspect: 0.72, normalHint: [sgn, 0, 0] });
    const grip = markNamedPart(makeMesh(`side_handle_${tag}`, gripGeo, matChrome));
    animGroup.add(grip);
    gripGeo.dispose();
  }
  handlePlateGeo.dispose();

  const pedalHousing = markNamedPart(makeMesh(
    'pedal_housing_recess',
    bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.056 * S, 0.044 * S, 0.010 * S, 2, 2.4)),
    matRubber
  ));
  pedalHousing.position.set(0, 0.030 * S, L.rBase + 0.002 * S);
  animGroup.add(pedalHousing);

  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalPivotY, L.pedalPivotZ], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.30, 0, 0] });

  const pedalArm = makeMesh(
    'pedal_arm',
    bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, 0.072 * S, 0.004 * S, 1, 2.5)),
    matChrome
  );
  pedalArm.position.set(0, -0.004 * S, 0.034 * S);
  const pedalPad = markNamedPart(makeMesh(
    'pedal_pad',
    bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.018 * S, 0.054 * S, 0.007 * S, 2, 2.3)),
    matRubber
  ));
  pedalPad.position.set(0, -0.002 * S, 0.068 * S);
  pedalOffset.add(pedalArm, pedalPad);

  const ribGeo = makeRoundedBox(0.082 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (const [rIdx, rz] of [-0.014, 0, 0.014].entries()) {
    const rib = makeMesh(`pedal_grip_rib_${rIdx + 1}`, ribGeo, matChrome);
    rib.position.set(0, 0.008 * S, 0.068 * S + rz * S);
    pedalOffset.add(rib);
  }
  ribGeo.dispose();

  const rearHingeBox = markNamedPart(makeMesh(
    'rear_hinge_box',
    bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.058 * S, 0.036 * S, 0.009 * S, 2, 2.4)),
    matRubber
  ));
  rearHingeBox.position.set(0, L.topRimY - 0.022 * S, -(L.rTop + 0.008 * S));
  const rearLowerBox = makeMesh(
    'rear_lower_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.044 * S, 0.034 * S, 0.008 * S, 2, 2.4)),
    matRubber
  );
  rearLowerBox.position.set(0, L.plinthH + 0.022 * S, -(L.rBase + 0.008 * S));
  animGroup.add(rearHingeBox, rearLowerBox);

  makeStrutBetween(
    'rear_linkage_rod',
    [0, L.plinthH + 0.022 * S, -(L.rBase + 0.018 * S)],
    [0, L.topRimY - 0.022 * S, -(L.rTop + 0.018 * S)],
    0.0075 * S,
    matChrome,
    { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
  );

  const clipGeo = makeRoundedBox(0.034 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (const [cIdx, cy] of [0.35, 0.65].entries()) {
    const clip = makeMesh(`rear_rod_clip_${cIdx + 1}`, clipGeo, matRubber);
    clip.position.set(0, L.plinthH + L.bodyH * cy, -(L.rBelly + 0.006 * S));
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const rearCarryPts = [
    [-0.038 * S, L.topRimY - 0.022 * S, -(L.rTop + 0.012 * S)],
    [-0.032 * S, L.topRimY - 0.022 * S, -(L.rTop + 0.042 * S)],
    [0,          L.topRimY - 0.022 * S, -(L.rTop + 0.046 * S)],
    [0.032 * S,  L.topRimY - 0.022 * S, -(L.rTop + 0.042 * S)],
    [0.038 * S,  L.topRimY - 0.022 * S, -(L.rTop + 0.012 * S)]
  ];
  const rearCarryGeo = makeTaperedTube(rearCarryPts, 0.007 * S, 10, 8, { profile: 'round' });
  const rearCarry = markNamedPart(makeMesh('rear_carry_handle', rearCarryGeo, matChrome));
  animGroup.add(rearCarry);
  rearCarryGeo.dispose();

  if (hasTrashBagLiner) {
    const bucketTopY = L.topRimY - 0.014 * S;
    const bucketGeo = makeLatheProfile([
      [0, L.innerFloorY + 0.006 * S],
      [L.rInnerBot, L.innerFloorY + 0.006 * S],
      [L.rInnerTop, bucketTopY],
      [L.rInnerTop - 0.008 * S, bucketTopY],
      [L.rInnerBot - 0.008 * S, L.innerFloorY + 0.016 * S],
      [0, L.innerFloorY + 0.016 * S]
    ], lodSeg(20, 14));
    const bucketMesh = markNamedPart(makeMesh('inner_bucket_shell', bucketGeo, matLiner));
    bucketMesh.userData.aoOccluder = false;
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const cuffPts = [];
    const cuffSteps = 16;
    for (let i = 0; i < cuffSteps; i++) {
      const a = (i / cuffSteps) * Math.PI * 2;
      const rWave = L.rInnerTop - 0.002 * S + Math.sin(a * 5) * 0.004 * S;
      const yWave = bucketTopY + 0.002 * S + Math.cos(a * 4) * 0.005 * S;
      cuffPts.push([Math.cos(a) * rWave, yWave, Math.sin(a) * rWave]);
    }
    const bagCuffGeo = makeTaperedTube(cuffPts, 0.011 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.65 });
    const bagCuff = markNamedPart(makeMesh('trash_bag_cuff', bagCuffGeo, matBag));
    animGroup.add(bagCuff);
    bagCuffGeo.dispose();

    const bailPts = [];
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.1 + (i / 10) * Math.PI * 0.8;
      bailPts.push([Math.cos(a) * (L.rInnerTop - 0.012 * S), bucketTopY - 0.012 * S, Math.sin(a) * (L.rInnerTop - 0.012 * S)]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 12, 6, { profile: 'round' });
    const bailMesh = makeMesh('inner_bucket_bail', bailGeo, matChrome);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    const paper1Geo = makeFaceted(makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.4, seed: 11 }));
    const paper1 = makeMesh('trash_paper_1', paper1Geo, matPaper);
    paper1.position.set(-0.042 * S, L.innerFloorY + 0.056 * S, 0.028 * S);
    paper1.rotation.set(0.4, 0.7, 0.2);

    const paper2Geo = makeFaceted(makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.26, freq: 3.8, seed: 23 }));
    const paper2 = makeMesh('trash_paper_2', paper2Geo, matPaper);
    paper2.position.set(0.046 * S, L.innerFloorY + 0.052 * S, -0.022 * S);
    paper2.rotation.set(-0.3, 1.1, 0.5);

    const canGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.028 * S, 0.008 * S],
      [0.028 * S, 0.088 * S],
      [0.023 * S, 0.098 * S],
      [0, 0.098 * S]
    ], 12);
    const sodaCan = makeMesh('trash_can_1', canGeo, matCan);
    sodaCan.position.set(0.012 * S, L.innerFloorY + 0.054 * S, 0.016 * S);
    sodaCan.rotation.set(0.55, 0.3, -0.45);
    animGroup.add(paper1, paper2, sodaCan);
    paper1Geo.dispose(); paper2Geo.dispose(); canGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.014 * S],
    [L.rTop - 0.014 * S, 0.008 * S],
    [L.rTop - 0.004 * S, 0.002 * S],
    [L.rTop + 0.008 * S, 0.002 * S],
    [L.rTop + 0.008 * S, 0.014 * S],
    [L.rTop * 0.86, L.lidDomeH * 0.72],
    [L.rTop * 0.48, L.lidDomeH * 0.96],
    [0, L.lidDomeH]
  ], radSeg);
  const lidMesh = markNamedPart(makeMesh('bin_lid_dome', lidGeo, matLid));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidMesh.userData.aoOccluder = false;
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidSeal = makeMesh('bin_lid_seal', new THREE.TorusGeometry(L.rTop - 0.002 * S, 0.0055 * S, 8, radSeg), matRubber);
  lidSeal.rotation.x = Math.PI * 0.5;
  lidSeal.position.set(0, 0.002 * S, lidCenterZ);

  const lidKnuckle = makeMesh(
    'bin_lid_knuckle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.4)),
    matChrome
  );
  lidKnuckle.position.set(0, 0.006 * S, 0.012 * S);

  const lidTab = markNamedPart(makeMesh(
    'bin_lid_tab',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.4)),
    matChrome
  ));
  lidTab.position.set(0, 0.009 * S, lidCenterZ + L.rTop + 0.009 * S);
  lidOffset.add(lidSeal, lidKnuckle, lidTab);

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + L.bodyH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH, lidCenterZ], [0, 0, 0], {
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