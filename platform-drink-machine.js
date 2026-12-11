// Asset: platform_drink_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'platform_drink_machine',
  name: 'Platform Drink Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'dispense_beverage',
    'illuminated_display',
    'customizable_colorway'
  ],
  sceneTags: ['platform', 'metro', 'station', 'vending_machine', 'drink', 'beverage', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower dispensing pickup bay for dispensed beverage cans or bottles',
    top_stack: 'Top canopy roof deck for transit signage, crates, or ambient station props',
    slot_1: 'Right-flank recycling bin rim or side utility mount point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_red',
      options: ['metro_red', 'matcha_teal', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.86,
      max: 1.28,
      step: 0.06
    },
    hasSideBin: {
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
      label: 'Metro Red Platform Machine',
      values: { colorway: 'metro_red', accentColor: '', cabinetWidth: 1.04, hasSideBin: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Solo Unit',
      values: { colorway: 'retro_cream', accentColor: '', cabinetWidth: 0.86, hasSideBin: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Matcha Express Station',
      values: { colorway: 'matcha_teal', accentColor: '', cabinetWidth: 1.28, hasSideBin: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Illuminated Bay',
      values: { colorway: 'metro_red', accentColor: '#00E5FF', cabinetWidth: 1.04, hasSideBin: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Retro Cream (No Bin)',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', cabinetWidth: 1.16, hasSideBin: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'station_bench_wood',
    'platform_ticket_kiosk',
    'chilled_soda_can',
    'metro_route_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_red', 'matcha_teal', 'retro_cream'], 'metro_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.86, 1.28, 1.04);
  const hasSideBin = options.hasSideBin !== undefined ? Boolean(options.hasSideBin) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasSideBin, openAmount, nightMode, scale: scaleVal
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
    metro_red:   { body: '#C93B4B', trim: '#2E343D', steel: '#B8C4D0', accent: '#00E5FF', stripe: '#FFF6E5', bin: '#3A434E' },
    matcha_teal: { body: '#2F8A75', trim: '#273138', steel: '#C2CDD8', accent: '#FFD166', stripe: '#F4F1DE', bin: '#344945' },
    retro_cream: { body: '#E8DEC8', trim: '#3D352E', steel: '#B6BFC8', accent: '#FF6B4A', stripe: '#C93B4B', bin: '#4A433C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_red;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.66 * S;
  const footH = 0.075 * S;
  const plinthH = 0.12 * S;
  const pickupH = 0.34 * S;
  const midH = 0.42 * S;
  const showcaseH = 0.78 * S;
  const headerH = 0.14 * S;
  const cabH = plinthH + pickupH + midH + showcaseH + headerH;

  const plinthBotY = footH;
  const pickupBotY = plinthBotY + plinthH;
  const midBotY = pickupBotY + pickupH;
  const showcaseBotY = midBotY + midH;
  const headerBotY = showcaseBotY + showcaseH;
  const roofY = headerBotY + headerH;

  const frontZ = cabD * 0.5;
  const backZ = -cabD * 0.5;
  const showcaseRecessD = 0.18 * S;
  const pickupRecessD = 0.18 * S;
  const pickupW = cabW * 0.64;
  const pickupCenterX = -cabW * 0.12;
  const rightCheekW = cabW - pickupW - 0.012 * S;
  const rightCheekX = cabW * 0.5 - rightCheekW * 0.5;

  const binW = 0.34 * S;
  const binH = 0.86 * S;
  const binD = 0.42 * S;
  const binGap = 0.045 * S;
  const binX = -(cabW * 0.5 + binW * 0.5 + binGap);
  const binZ = 0.04 * S;

  const L = strictLayout({
    S, cabW, cabD, cabH, footH, plinthH, pickupH, midH, showcaseH, headerH,
    plinthBotY, pickupBotY, midBotY, showcaseBotY, headerBotY, roofY,
    frontZ, backZ, showcaseRecessD, pickupRecessD, pickupW, pickupCenterX,
    rightCheekW, rightCheekX, binW, binH, binD, binGap, binX, binZ,
    hasSideBin, openAmount
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_vending_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.16, hdrMetalness: 0.36,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_vending_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.10,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_vending_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_vending_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBin = makeMat('mat_recycle_bin', 'secondary_trim', {
    color: pal.bin, roughness: 0.48, metalness: 0.24, hdrMetalness: 0.50,
    microTexture: true, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_showcase_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_vending_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHotLed = makeMat('mat_hot_led', 'emissive_core', {
    color: '#FF5A36', roughness: 0.16, metalness: 0.08,
    emissive: '#FF5A36', emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: '#FF5A36', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FF5A36', nightEmissiveIntensity: 1.25
  });

  const matCanCola = makeMat('mat_can_cola', 'cloth_accent', { color: '#D93848', roughness: 0.24, metalness: 0.46, hdrMetalness: 0.78 });
  const matCanTea = makeMat('mat_can_tea', 'cloth_accent', { color: '#45A862', roughness: 0.24, metalness: 0.44, hdrMetalness: 0.76 });
  const matCanSoda = makeMat('mat_can_soda', 'cloth_accent', { color: '#2F88E5', roughness: 0.24, metalness: 0.46, hdrMetalness: 0.78 });
  const matCanCoffee = makeMat('mat_can_coffee', 'cloth_accent', { color: '#E09F3E', roughness: 0.26, metalness: 0.44, hdrMetalness: 0.76 });
  const canMats = [matCanCola, matCanTea, matCanSoda, matCanCoffee];

  const matBackboardDecal = makeCanvasDecal('mat_backboard_decal', (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#F5FAFF');
    grad.addColorStop(0.65, '#E4F0FA');
    grad.addColorStop(1, '#FFF1DF');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1E78D6';
    ctx.fillRect(16, h * 0.28, w - 32, 26);
    ctx.fillRect(16, h * 0.60, w - 32, 26);
    ctx.fillStyle = '#D94B38';
    ctx.fillRect(16, h * 0.90, w - 32, 26);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('COLD  140', w * 0.5, h * 0.28 + 13, w - 48);
    ctx.fillText('COLD  150', w * 0.5, h * 0.60 + 13, w - 48);
    ctx.fillText('HOT   130', w * 0.5, h * 0.90 + 13, w - 48);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.30, metalness: 0.04,
    emissive: '#DCEEFF', emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: '#DCEEFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#DCEEFF', nightEmissiveIntensity: 0.85
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx, w, h) => {
    ctx.fillStyle = '#1B2430';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00E5FF';
    ctx.fillRect(0, 0, w, 10);
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PLATFORM DRINKS 24H', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.24, metalness: 0.06,
    emissive: '#E6F8FF', emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#E6F8FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#E6F8FF', nightEmissiveIntensity: 1.15
  });

  const matLedDecal = makeCanvasDecal('mat_led_decal', (ctx, w, h) => {
    ctx.fillStyle = '#0B1218';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#384654';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 44px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('140', w * 0.5, h * 0.54, w - 24);
  }, {
    width: 128, height: 64, transparent: false, roughness: 0.20, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matIcDecal = makeCanvasDecal('mat_ic_decal', (ctx, w, h) => {
    ctx.fillStyle = '#1D3557';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#7BDFF2';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('IC TAP', w * 0.5, h * 0.52, w - 24);
  }, { width: 128, height: 128, transparent: false, roughness: 0.28, metalness: 0.10 });

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx, w, h) => {
    ctx.fillStyle = '#F2C12E';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1E2228';
    for (let i = -h; i < w + h; i += 28) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 14, 0);
      ctx.lineTo(i - 10, h);
      ctx.lineTo(i - 24, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#F2C12E';
    ctx.fillRect(14, 18, w - 28, h - 36);
    ctx.fillStyle = '#1E2228';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('240V SERVICE', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, transparent: false, roughness: 0.45, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_red;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_vending_body) matByName.mat_vending_body.color.set(p.body);
    if (matByName.mat_vending_trim) matByName.mat_vending_trim.color.set(p.trim);
    if (matByName.mat_vending_steel) matByName.mat_vending_steel.color.set(p.steel);
    if (matByName.mat_recycle_bin) matByName.mat_recycle_bin.color.set(p.bin);
    if (matByName.mat_vending_emissive) {
      matByName.mat_vending_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_vending_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_vending_emissive, gHex, 1.45);
    }
    if (matByName.mat_led_decal) {
      setDayEmissive(matByName.mat_led_decal, gHex, 0.32);
      setNightEmissive(matByName.mat_led_decal, gHex, 1.35);
    }
    if (matByName.mat_hot_led) {
      setDayEmissive(matByName.mat_hot_led, '#FF5A36', 0.25);
      setNightEmissive(matByName.mat_hot_led, '#FF5A36', 1.25);
    }
    if (matByName.mat_backboard_decal) {
      setDayEmissive(matByName.mat_backboard_decal, '#DCEEFF', 0.14);
      setNightEmissive(matByName.mat_backboard_decal, '#DCEEFF', 0.85);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#E6F8FF', 0.18);
      setNightEmissive(matByName.mat_marquee_decal, '#E6F8FF', 1.15);
    }
  });

  const machineGroup = animGroup;

  // 1. Leveling feet & recessed toe-kick plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.046 * S, 0.026 * S],
    [0.032 * S, 0.036 * S], [0.032 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`machine_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.095 * S), 0, sz * (L.cabD * 0.5 - 0.095 * S));
      machineGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.024 * S, L.plinthH, L.cabD - 0.024 * S, 0.014 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('cabinet_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
  machineGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower pickup band: rear chassis + hollow recessed pickup bay + right cooling vent cheek
  const pickupRearD = L.cabD - L.pickupRecessD;
  const pickupRearGeo = makeRoundedBox(L.cabW, L.pickupH, pickupRearD, 0.016 * S, 2, smooth);
  const pickupRearMesh = makeMesh('cabinet_lower_rear', pickupRearGeo, matBody);
  pickupRearMesh.position.set(0, L.pickupBotY + L.pickupH * 0.5, L.backZ + pickupRearD * 0.5);
  machineGroup.add(pickupRearMesh);
  pickupRearGeo.dispose();

  const pickupBayGeo = makeRecessedPanel(L.pickupW, L.pickupH, L.pickupRecessD, 0.034 * S, L.pickupRecessD * 0.84, 0.010 * S, { upAxis: '+z' });
  const pickupBayMesh = markNamedPart(makeMesh('pickup_bay_recess', pickupBayGeo, matTrim));
  pickupBayMesh.position.set(L.pickupCenterX, L.pickupBotY + L.pickupH * 0.5, L.frontZ - L.pickupRecessD * 0.5);
  machineGroup.add(pickupBayMesh);
  pickupBayGeo.dispose();

  const rightCheekGeo = makeRoundedBox(L.rightCheekW, L.pickupH - 0.008 * S, L.pickupRecessD - 0.006 * S, 0.012 * S, 2, smooth);
  const rightCheekMesh = makeMesh('pickup_right_cheek', rightCheekGeo, matBody);
  rightCheekMesh.position.set(L.rightCheekX, L.pickupBotY + L.pickupH * 0.5, L.frontZ - L.pickupRecessD * 0.5 - 0.003 * S);
  machineGroup.add(rightCheekMesh);
  rightCheekGeo.dispose();

  const leftEdgeW = (L.cabW * 0.5 + L.pickupCenterX) - L.pickupW * 0.5;
  if (leftEdgeW > 0.02 * S) {
    const leftCheekGeo = makeRoundedBox(leftEdgeW - 0.006 * S, L.pickupH - 0.008 * S, L.pickupRecessD - 0.006 * S, 0.010 * S, 2, smooth);
    const leftCheek = makeMesh('pickup_left_cheek', leftCheekGeo, matBody);
    leftCheek.position.set(-L.cabW * 0.5 + leftEdgeW * 0.5, L.pickupBotY + L.pickupH * 0.5, L.frontZ - L.pickupRecessD * 0.5 - 0.003 * S);
    machineGroup.add(leftCheek);
    leftCheekGeo.dispose();
  }

  // Lower right front intake louver slats
  const slatGeo = makeRoundedBox(L.rightCheekW * 0.72, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`front_intake_slat_${i + 1}`, slatGeo, matTrim);
    slat.position.set(L.rightCheekX, L.pickupBotY + 0.08 * S + i * 0.048 * S, L.frontZ + 0.002 * S);
    slat.rotation.x = 0.28;
    machineGroup.add(slat);
  }
  slatGeo.dispose();

  // Dispensed chilled drink can resting inside the hollow pickup bay
  const rCan = 0.032 * S;
  const canH = 0.118 * S;
  const canGeo = makeLatheProfile([
    [0, 0], [rCan * 0.86, 0], [rCan, 0.010 * S],
    [rCan, canH - 0.012 * S], [rCan * 0.86, canH], [0, canH]
  ], 10);
  const dispensedCan = markNamedPart(makeMesh('dispensed_drink_can', canGeo, matCanSoda));
  dispensedCan.rotation.z = Math.PI * 0.5;
  dispensedCan.rotation.y = 0.18;
  dispensedCan.position.set(L.pickupCenterX + 0.04 * S, L.pickupBotY + 0.034 * S + rCan - 0.002 * S, L.frontZ - L.pickupRecessD * 0.45);
  machineGroup.add(dispensedCan);

  // Hinged pickup bay hatch (door_l_pivot, Zeroed Rest Pose, opens outward -X)
  const flapHingeY = L.pickupBotY + L.pickupH - 0.036 * S;
  const flapHingeZ = L.frontZ - 0.010 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', machineGroup, [L.pickupCenterX, flapHingeY, flapHingeZ], {
    role: 'hatch_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const flapW = L.pickupW - 0.076 * S;
  const flapH = L.pickupH - 0.076 * S;
  const flapFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const flapTopBar = makeMesh('pickup_flap_hinge_bar', flapFrameGeo, matSteel);
  flapTopBar.position.set(0, -0.014 * S, 0);
  doorLOffset.add(flapTopBar);

  const flapBotHandle = makeMesh('pickup_flap_handle', flapFrameGeo, matSteel);
  flapBotHandle.position.set(0, -flapH + 0.014 * S, 0.008 * S);
  doorLOffset.add(flapBotHandle);
  flapFrameGeo.dispose();

  const flapGlassGeo = makeRoundedBox(flapW - 0.012 * S, flapH - 0.048 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const flapGlass = markNamedPart(makeMesh('pickup_flap_pane', flapGlassGeo, matGlass, false));
  flapGlass.position.set(0, -flapH * 0.5, 0);
  doorLOffset.add(flapGlass);
  flapGlassGeo.dispose();

  // 3. Mid control & payment console band
  const midGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.midH, L.cabD, 0.018 * S, 2, smooth));
  const midMesh = markNamedPart(makeMesh('cabinet_mid_console', midGeo, matBody));
  midMesh.position.set(0, L.midBotY + L.midH * 0.5, 0);
  machineGroup.add(midMesh);
  midGeo.dispose();

  // Mid horizontal metallic belt trim
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, 0.026 * S, L.cabD + 0.016 * S, 0.008 * S, 1, 2.8));
  const beltLower = makeMesh('console_belt_lower', beltGeo, matSteel);
  beltLower.position.set(0, L.midBotY, 0);
  machineGroup.add(beltLower);
  const beltUpper = makeMesh('console_belt_upper', beltGeo, matSteel);
  beltUpper.position.set(0, L.showcaseBotY, 0);
  machineGroup.add(beltUpper);
  beltGeo.dispose();

  // Payment module housing on right side of mid console
  const payW = L.cabW * 0.34;
  const payH = L.midH * 0.76;
  const payX = L.cabW * 0.25;
  const payY = L.midBotY + L.midH * 0.5;
  const payBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(payW, payH, 0.032 * S, 0.010 * S, 1, 2.6));
  const payBox = markNamedPart(makeMesh('payment_console_plate', payBoxGeo, matTrim));
  payBox.position.set(payX, payY, L.frontZ + 0.008 * S);
  machineGroup.add(payBox);
  payBoxGeo.dispose();

  const ledBoxGeo = makeRoundedBox(payW * 0.44, 0.064 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const ledBox = makeMesh('payment_led_bezel', ledBoxGeo, matSteel);
  ledBox.position.set(payX - payW * 0.22, payY + payH * 0.24, L.frontZ + 0.022 * S);
  machineGroup.add(ledBox);
  ledBoxGeo.dispose();
  mountSurfaceDecal('payment_led_decal', ledBox, matLedDecal, [payW * 0.40, 0.052 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: machineGroup
  });

  const icPadGeo = makeRoundedBox(payW * 0.38, payW * 0.38, 0.016 * S, 0.006 * S, 1, 2.4);
  const icPad = makeMesh('ic_card_pad', icPadGeo, matEmissive, false);
  icPad.position.set(payX + payW * 0.22, payY + payH * 0.16, L.frontZ + 0.022 * S);
  machineGroup.add(icPad);
  icPadGeo.dispose();
  mountSurfaceDecal('ic_card_decal', icPad, matIcDecal, [payW * 0.32, payW * 0.32], {
    face: '+z', surfaceOffset: 0.004 * S, parent: machineGroup
  });

  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const coinSlot = makeMesh('coin_slot_bezel', coinSlotGeo, matSteel);
  coinSlot.position.set(payX - payW * 0.22, payY - payH * 0.18, L.frontZ + 0.024 * S);
  machineGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const billSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const billSlot = makeMesh('bill_acceptor_bezel', billSlotGeo, matSteel);
  billSlot.position.set(payX + payW * 0.18, payY - payH * 0.22, L.frontZ + 0.024 * S);
  machineGroup.add(billSlot);
  billSlotGeo.dispose();

  // Left mid decorative glowing stripe & brand accent bar
  const midStripeGeo = makeRoundedBox(L.cabW * 0.44, 0.026 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  const midStripe = makeMesh('console_accent_bar', midStripeGeo, matEmissive, false);
  midStripe.position.set(-L.cabW * 0.18, payY + 0.05 * S, L.frontZ + 0.006 * S);
  machineGroup.add(midStripe);
  midStripeGeo.dispose();

  // 4. Upper showcase bay: rear housing + recessed showcase frame + backboard + 3 shelves + 12 cans + buttons + glass
  const showRearD = L.cabD - L.showcaseRecessD;
  const showRearGeo = makeRoundedBox(L.cabW, L.showcaseH, showRearD, 0.016 * S, 2, smooth);
  const showRearMesh = makeMesh('cabinet_upper_rear', showRearGeo, matBody);
  showRearMesh.position.set(0, L.showcaseBotY + L.showcaseH * 0.5, L.backZ + showRearD * 0.5);
  machineGroup.add(showRearMesh);
  showRearGeo.dispose();

  const showBorder = 0.055 * S;
  const showRecessDepth = L.showcaseRecessD * 0.84;
  const showBayGeo = makeRecessedPanel(L.cabW, L.showcaseH, L.showcaseRecessD, showBorder, showRecessDepth, 0.014 * S, { upAxis: '+z' });
  const showBayMesh = markNamedPart(makeMesh('showcase_bay_frame', showBayGeo, matBody));
  showBayMesh.position.set(0, L.showcaseBotY + L.showcaseH * 0.5, L.frontZ - L.showcaseRecessD * 0.5);
  machineGroup.add(showBayMesh);
  showBayGeo.dispose();

  const innerW = L.cabW - showBorder * 2 - 0.012 * S;
  const innerH = L.showcaseH - showBorder * 2 - 0.012 * S;
  const innerBackZ = L.frontZ - showRecessDepth + 0.010 * S;

  const backboardGeo = makeRoundedBox(innerW, innerH, 0.012 * S, 0.003 * S, 1, 2.2);
  const backboardMesh = makeMesh('showcase_backboard', backboardGeo, matTrim);
  backboardMesh.position.set(0, L.showcaseBotY + L.showcaseH * 0.5, innerBackZ);
  machineGroup.add(backboardMesh);
  backboardGeo.dispose();
  mountSurfaceDecal('showcase_backboard_decal', backboardMesh, matBackboardDecal, [innerW * 0.96, innerH * 0.96], {
    face: '+z', surfaceOffset: 0.004 * S, parent: machineGroup
  });

  // 3 shelves, 12 colorful display cans, and 12 tactile selection buttons
  const shelfGeo = makeRoundedBox(innerW - 0.008 * S, 0.016 * S, showRecessDepth * 0.68, 0.004 * S, 1, 2.4);
  const btnGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const cols = 4;
  const rows = 3;
  const rowSpan = innerH / rows;
  const colStep = (innerW - 0.08 * S) / cols;

  for (let r = 0; r < rows; r++) {
    const shelfY = L.showcaseBotY + showBorder + 0.026 * S + r * rowSpan;
    const shelf = makeMesh(`display_shelf_${r + 1}`, shelfGeo, matSteel);
    shelf.position.set(0, shelfY, innerBackZ + showRecessDepth * 0.36);
    machineGroup.add(shelf);

    for (let c = 0; c < cols; c++) {
      const cx = -((cols - 1) * 0.5) * colStep + c * colStep;
      const canMat = canMats[(r * cols + c) % canMats.length];
      const sampleCan = makeMesh(`display_can_${r + 1}_${c + 1}`, canGeo, canMat);
      sampleCan.position.set(cx, shelfY + 0.006 * S, innerBackZ + showRecessDepth * 0.34);
      machineGroup.add(sampleCan);

      const btn = makeMesh(`select_btn_${r + 1}_${c + 1}`, btnGeo, r === 0 ? matHotLed : matEmissive, false);
      btn.position.set(cx, shelfY - 0.002 * S, L.frontZ - 0.036 * S);
      machineGroup.add(btn);
    }
  }
  shelfGeo.dispose();
  btnGeo.dispose();
  canGeo.dispose();

  // Front showcase glass pane
  const glassGeo = makeRoundedBox(innerW + 0.008 * S, innerH + 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('showcase_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.showcaseBotY + L.showcaseH * 0.5, L.frontZ - 0.014 * S);
  machineGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Header marquee, weather canopy & rooftop compressor unit (top_down polish)
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.headerH, L.cabD, 0.016 * S, 2, smooth));
  const headerMesh = markNamedPart(makeMesh('cabinet_header_box', headerGeo, matTrim));
  headerMesh.position.set(0, L.headerBotY + L.headerH * 0.5, 0);
  machineGroup.add(headerMesh);
  headerGeo.dispose();

  const marqueeGeo = makeRoundedBox(L.cabW * 0.88, L.headerH * 0.72, 0.020 * S, 0.006 * S, 1, 2.4);
  const marqueeMesh = makeMesh('header_marquee_plate', marqueeGeo, matSteel);
  marqueeMesh.position.set(0, L.headerBotY + L.headerH * 0.5, L.frontZ + 0.008 * S);
  machineGroup.add(marqueeMesh);
  marqueeGeo.dispose();
  mountSurfaceDecal('header_marquee_decal', marqueeMesh, matMarqueeDecal, [L.cabW * 0.84, L.headerH * 0.64], {
    face: '+z', surfaceOffset: 0.004 * S, parent: machineGroup
  });

  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.05 * S, 0.042 * S, L.cabD + 0.11 * S, 0.012 * S, 2, smooth));
  const canopyMesh = markNamedPart(makeMesh('top_rain_canopy', canopyGeo, matBody));
  canopyMesh.position.set(0, L.roofY + 0.018 * S, 0.032 * S);
  machineGroup.add(canopyMesh);
  canopyGeo.dispose();

  const chillerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.52, 0.075 * S, L.cabD * 0.44, 0.012 * S, 1, 2.8));
  const chillerMesh = makeMesh('roof_chiller_unit', chillerGeo, matSteel);
  chillerMesh.position.set(-L.cabW * 0.12, L.roofY + 0.070 * S, -L.cabD * 0.14);
  machineGroup.add(chillerMesh);
  chillerGeo.dispose();

  const roofVentGeo = makeRoundedBox(L.cabW * 0.44, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.4);
  for (let vi = 0; vi < 3; vi++) {
    const rv = makeMesh(`roof_chiller_fin_${vi + 1}`, roofVentGeo, matTrim);
    rv.position.set(-L.cabW * 0.12, L.roofY + 0.112 * S, -L.cabD * 0.22 + vi * 0.068 * S);
    machineGroup.add(rv);
  }
  roofVentGeo.dispose();

  // 6. Back-3/4 industrial service detail: condenser grille, service hatch, hazard stencil & power conduit
  const rearGrilleGeo = makeRecessedPanel(L.cabW * 0.72, 0.44 * S, 0.042 * S, 0.028 * S, 0.030 * S, 0.008 * S, { upAxis: '-z' });
  const rearGrille = markNamedPart(makeMesh('rear_condenser_grille', rearGrilleGeo, matTrim));
  rearGrille.position.set(0, L.pickupBotY + 0.30 * S, L.backZ - 0.016 * S);
  machineGroup.add(rearGrille);
  rearGrilleGeo.dispose();

  const rearFinGeo = makeRoundedBox(L.cabW * 0.64, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let fi = 0; fi < 5; fi++) {
    const fin = makeMesh(`rear_grille_fin_${fi + 1}`, rearFinGeo, matSteel);
    fin.position.set(0, L.pickupBotY + 0.16 * S + fi * 0.068 * S, L.backZ - 0.024 * S);
    machineGroup.add(fin);
  }
  rearFinGeo.dispose();

  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.66, 0.38 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const rearHatch = makeMesh('rear_service_hatch', rearHatchGeo, matSteel);
  rearHatch.position.set(0, L.showcaseBotY + 0.28 * S, L.backZ - 0.008 * S);
  machineGroup.add(rearHatch);
  rearHatchGeo.dispose();
  mountSurfaceDecal('rear_hazard_stencil', rearHatch, matHazardDecal, [L.cabW * 0.44, 0.12 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: machineGroup
  });

  const cableGeo = makeTaperedTube([
    [L.cabW * 0.28, L.midBotY + 0.10 * S, L.backZ - 0.005 * S],
    [L.cabW * 0.32, L.pickupBotY + 0.22 * S, L.backZ - 0.055 * S],
    [L.cabW * 0.26, L.plinthBotY + 0.08 * S, L.backZ - 0.048 * S],
    [L.cabW * 0.18, L.plinthBotY + 0.05 * S, L.backZ + 0.010 * S]
  ], 0.014 * S, 14, 8);
  const powerCable = makeMesh('rear_power_conduit', cableGeo, matRubber);
  machineGroup.add(powerCable);
  cableGeo.dispose();

  // 7. Structure Knob: Adjacent Platform Recycling Bin (hasSideBin)
  const binNodes = [];
  if (hasSideBin) {
    const binFootGeo = makeRoundedBox(L.binW - 0.03 * S, 0.045 * S, L.binD - 0.03 * S, 0.010 * S, 1, 2.6);
    const binFoot = makeMesh('recycle_bin_base', binFootGeo, matRubber);
    binFoot.position.set(L.binX, 0.0225 * S, L.binZ);
    machineGroup.add(binFoot);
    binNodes.push(binFoot);
    binFootGeo.dispose();

    const binBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW, L.binH * 0.78, L.binD, 0.018 * S, 2, smooth));
    const binBody = markNamedPart(makeMesh('recycle_bin_body', binBodyGeo, matBin));
    binBody.position.set(L.binX, 0.042 * S + L.binH * 0.39, L.binZ);
    machineGroup.add(binBody);
    binNodes.push(binBody);
    binBodyGeo.dispose();

    const binHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.014 * S, L.binH * 0.24, L.binD + 0.014 * S, 0.020 * S, 2, smooth, 0.88));
    const binHood = makeMesh('recycle_bin_hood', binHoodGeo, matSteel);
    binHood.position.set(L.binX, 0.042 * S + L.binH * 0.86, L.binZ);
    machineGroup.add(binHood);
    binNodes.push(binHood);
    binHoodGeo.dispose();

    const rPort = 0.052 * S;
    const portRingGeo = new THREE.TorusGeometry(rPort, 0.011 * S, 8, 14);
    const portHoleGeo = new THREE.CylinderGeometry(rPort * 0.88, rPort * 0.88, 0.016 * S, 12);
    for (const [pIdx, pxOff] of [[1, -0.072 * S], [2, 0.072 * S]]) {
      const pRing = makeMesh(`recycle_port_ring_${pIdx}`, portRingGeo, matEmissive, false);
      pRing.position.set(L.binX + pxOff, 0.042 * S + L.binH * 0.84, L.binZ + L.binD * 0.5 + 0.008 * S);
      machineGroup.add(pRing);

      const pHole = makeMesh(`recycle_port_hole_${pIdx}`, portHoleGeo, matRubber);
      pHole.rotation.x = Math.PI * 0.5;
      pHole.position.set(L.binX + pxOff, 0.042 * S + L.binH * 0.84, L.binZ + L.binD * 0.5 + 0.002 * S);
      machineGroup.add(pHole);
    }
    portRingGeo.dispose();
    portHoleGeo.dispose();

    const matBinDecal = makeCanvasDecal('mat_bin_decal', (ctx, w, h) => {
      ctx.fillStyle = '#2F8A75';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#FFF6E5';
      ctx.lineWidth = 6;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#FFF6E5';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CANS & PET', w * 0.5, h * 0.52, w - 28);
    }, { width: 192, height: 96, transparent: false, roughness: 0.40, metalness: 0.06 });
    mountSurfaceDecal('recycle_bin_stencil', binBody, matBinDecal, [L.binW * 0.76, 0.12 * S], {
      face: '+z', offsetUV: [0, 0.10 * S], surfaceOffset: 0.0045 * S, parent: machineGroup
    });

    makeStrutBetween(
      'recycle_bin_tie_upper',
      [-L.cabW * 0.5, L.midBotY - 0.10 * S, L.binZ],
      [L.binX + L.binW * 0.5, L.midBotY - 0.10 * S, L.binZ],
      0.016 * S, matSteel, { embed: 0.018 * S, parent: machineGroup }
    );
    makeStrutBetween(
      'recycle_bin_tie_lower',
      [-L.cabW * 0.5, L.pickupBotY + 0.08 * S, L.binZ],
      [L.binX + L.binW * 0.5, L.pickupBotY + 0.08 * S, L.binZ],
      0.016 * S, matSteel, { embed: 0.018 * S, parent: machineGroup }
    );
  }

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', machineGroup, [L.pickupCenterX, L.pickupBotY + 0.04 * S, L.frontZ - L.pickupRecessD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', machineGroup, [L.cabW * 0.18, L.roofY + 0.040 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    machineGroup,
    hasSideBin ? [L.binX, 0.042 * S + L.binH + 0.01 * S, L.binZ] : [-L.cabW * 0.5 - 0.02 * S, L.midBotY + 0.12 * S, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider([plinthMesh, pickupRearMesh, midMesh, showBayMesh, canopyMesh], {
    name: 'col_vending_cabinet',
    type: 'box',
    parentNode: machineGroup,
    layer: 'prop'
  });
  if (hasSideBin && binNodes.length > 0) {
    addAutoCollider(binNodes, {
      name: 'col_recycle_bin',
      type: 'box',
      parentNode: machineGroup,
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