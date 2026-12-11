// Asset: card_clock_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright vintage punch-card time clock cabinet with hinged glass door, interior clockwork,
// front timecard punch apron, articulated punch lever, and optional side timecard rack.

export const meta = {
  id: 'card_clock_case',
  name: 'Card Clock Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'clock', 'timecard', 'office', 'factory', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper clock cabinet behind the hinged glass door for keys or maintenance tools',
    top_stack: 'Top center of the crown cap for small props, bells, or desk lamps',
    slot_1: 'Front timecard insertion throat for punch cards or badge pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_oak',
      options: ['vintage_oak', 'factory_slate', 'brass_deco']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.42,
      max: 0.60,
      step: 0.03
    },
    hasCardRack: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Oak Recorder',
      values: { colorway: 'vintage_oak', accentColor: '', caseWidth: 0.48, hasCardRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Unit',
      values: { colorway: 'factory_slate', accentColor: '', caseWidth: 0.42, hasCardRack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Master Clock',
      values: { colorway: 'brass_deco', accentColor: '', caseWidth: 0.60, hasCardRack: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Clock',
      values: { colorway: 'factory_slate', accentColor: '#00E5FF', caseWidth: 0.51, hasCardRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Deco Cabinet',
      values: { colorway: 'brass_deco', accentColor: '#FF9E2C', caseWidth: 0.54, hasCardRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_timecard_rack',
    'brass_desk_bell',
    'retro_punch_terminal',
    'factory_shift_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_oak', 'factory_slate', 'brass_deco'], 'vintage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.42, 0.60, 0.48);
  const hasCardRack = options.hasCardRack !== undefined ? Boolean(options.hasCardRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasCardRack, openAmount, nightMode, scale: scaleVal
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
    vintage_oak:   { wood: '#8D5B34', trim: '#5B3920', brass: '#D4A24C', iron: '#3A414A', knob: '#C93B4B', card: '#F4ECD8', glow: '#FF9E2C' },
    factory_slate: { wood: '#4C5663', trim: '#2E343D', brass: '#B8C4D0', iron: '#2A3038', knob: '#E07A2E', card: '#EEF3F7', glow: '#00E5FF' },
    brass_deco:    { wood: '#6B3E26', trim: '#3D2518', brass: '#E2B44F', iron: '#3F3A36', knob: '#2F6FD6', card: '#FFF6E5', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = 0.24 * S;
  const footH = 0.028 * S;
  const plinthH = 0.048 * S;
  const plinthW = caseW + 0.048 * S;
  const plinthD = caseD + 0.042 * S;
  const plinthTopY = footH + plinthH;
  const apronH = 0.175 * S;
  const apronW = caseW + 0.016 * S;
  const apronD = caseD + 0.014 * S;
  const apronTopY = plinthTopY + apronH;
  const upperH = 0.485 * S;
  const upperCenterY = apronTopY + upperH * 0.5;
  const upperTopY = apronTopY + upperH;
  const crownH = 0.056 * S;
  const crownW = caseW + 0.044 * S;
  const crownD = caseD + 0.038 * S;
  const crownTopY = upperTopY + crownH;
  const crownCapH = 0.022 * S;
  const doorW = caseW - 0.012 * S;
  const doorH = upperH - 0.012 * S;
  const doorThick = 0.026 * S;
  const frameW = 0.038 * S;
  const rDial = Math.min(caseW * 0.30, upperH * 0.27);
  const rGear = 0.042 * S;
  const rFoot = 0.024 * S;
  const rKnob = 0.026 * S;
  const rBell = 0.044 * S;
  const rHinge = 0.010 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, caseW, caseD, footH, plinthH, plinthW, plinthD, plinthTopY,
    apronH, apronW, apronD, apronTopY, upperH, upperCenterY, upperTopY,
    crownH, crownW, crownD, crownTopY, crownCapH,
    doorW, doorH, doorThick, frameW,
    rDial, rGear, rFoot, rKnob, rBell, rHinge, smoothness, hasCardRack
  });

  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_mech', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCard = makeMat('mat_card_paper', 'cloth_accent', {
    color: pal.card, roughness: 0.86, metalness: 0.0
  });
  const matKnob = makeMat('mat_lever_knob', 'primary_surface', {
    color: pal.knob, roughness: 0.38, metalness: 0.06
  });
  const matGlass = makeMat('mat_door_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_status_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matClockDial = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A2E24';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = isHour ? r * 0.72 : r * 0.80;
      const r1 = r * 0.86;
      ctx2d.strokeStyle = isHour ? '#251E18' : '#7A6B5C';
      ctx2d.lineWidth = isHour ? 7 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#241C16';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const numerals = ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'];
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.fillText(numerals[i], cx + Math.cos(ang) * r * 0.58, cy + Math.sin(ang) * r * 0.58, 56);
    }
    ctx2d.fillStyle = '#6E5233';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CHRONO', cx, cy - r * 0.24, r * 0.9);
    ctx2d.fillText('CARD RECORDER', cx, cy + r * 0.28, r * 1.1);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.04,
    dayEmissive: '#FFF5DC', dayEmissiveIntensity: 0.04,
    nightEmissive: '#FFE4A8', nightEmissiveIntensity: 0.52
  });

  const matTimecardDecal = makeCanvasDecal('mat_timecard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4856';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#B8363B';
    ctx2d.fillRect(18, 18, w - 36, 40);
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TIME CARD', w * 0.5, 38, w - 48);
    ctx2d.strokeStyle = '#6D7A88';
    ctx2d.lineWidth = 3;
    for (let row = 0; row < 5; row++) {
      const ry = 82 + row * 32;
      ctx2d.beginPath();
      ctx2d.moveTo(22, ry);
      ctx2d.lineTo(w - 22, ry);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#253240';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('IN  08:00', 28, 98, w - 56);
    ctx2d.fillText('OUT 17:02', 28, 130, w - 56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('STAMP OK', 28, 162, w - 56);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0 });

  const matNameplateDecal = makeCanvasDecal('mat_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2C231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TIME RECORDER', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D9B675';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MODEL NO. 04', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.32 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_iron_mech) matByName.mat_iron_mech.color.set(p.iron);
    if (matByName.mat_lever_knob) matByName.mat_lever_knob.color.set(p.knob);
    if (matByName.mat_card_paper) matByName.mat_card_paper.color.set(p.card);
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(gHex);
      setDayEmissive(matByName.mat_status_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_status_glow, gHex, 1.35);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#FFF5DC', 0.04);
      setNightEmissive(matByName.mat_clock_dial_decal, '#FFE4A8', 0.52);
    }
  });

  // 1. Feet & Stepped Base Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.72, 0],
    [L.rFoot, L.footH * 0.42],
    [L.rFoot * 0.84, L.footH * 0.85],
    [L.rFoot * 0.68, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), 0, sz * (L.plinthD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('case_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Punch Apron & Upper Hollow Clock Cabinet
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH + 0.008 * S, L.apronD, 0.012 * S, 2, L.smoothness));
  const apronMesh = markNamedPart(makeMesh('clock_punch_apron', apronGeo, matWood));
  apronMesh.position.set(0, L.plinthTopY + L.apronH * 0.5 - 0.004 * S, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const upperGeo = makeRecessedPanel(L.caseW, L.upperH, L.caseD, 0.036 * S, L.caseD * 0.74, 0.012 * S, { upAxis: '+z' });
  const upperMesh = markNamedPart(makeMesh('clock_case_body', upperGeo, matWood));
  upperMesh.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Corner brass trim strips on upper cabinet
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.upperH - 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strip = makeMesh(`case_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      strip.position.set(sx * (L.caseW * 0.5 - 0.006 * S), L.upperCenterY, sz * (L.caseD * 0.5 - 0.006 * S));
      animGroup.add(strip);
    }
  }
  cornerTrimGeo.dispose();

  // 3. Stepped Crown Molding, Top Cap & Brass Bell Dome
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH + 0.008 * S, L.crownD, 0.014 * S, 2, L.smoothness, 1.04));
  const crownMesh = markNamedPart(makeMesh('case_crown_molding', crownGeo, matTrim));
  crownMesh.position.set(0, L.upperTopY + L.crownH * 0.5 - 0.004 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW - 0.036 * S, L.crownCapH + 0.006 * S, L.crownD - 0.032 * S, 0.008 * S, 2, L.smoothness));
  const crownCapMesh = makeMesh('case_crown_cap', crownCapGeo, matWood);
  crownCapMesh.position.set(0, L.crownTopY + L.crownCapH * 0.5 - 0.003 * S, 0);
  animGroup.add(crownCapMesh);
  crownCapGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBell * 0.32, -0.008 * S],
    [L.rBell * 0.36, 0.010 * S],
    [L.rBell, 0.014 * S],
    [L.rBell * 0.94, 0.036 * S],
    [L.rBell * 0.62, 0.056 * S],
    [L.rBell * 0.18, 0.066 * S],
    [L.rBell * 0.22, 0.078 * S],
    [0, 0.084 * S]
  ], 16);
  const topBell = markNamedPart(makeMesh('case_top_bell', bellGeo, matBrass));
  topBell.position.set(0, L.crownTopY + L.crownCapH, 0);
  animGroup.add(topBell);
  bellGeo.dispose();

  mountSurfaceDecal('crown_nameplate_decal', crownMesh, matNameplateDecal, [L.caseW * 0.48, L.crownH * 0.64], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interior Clock Dial, 3D Hands, Escapement Gears & Pendulum
  const dialCenterY = L.upperCenterY + L.upperH * 0.14;
  const dialBackZ = L.caseD * 0.5 - 0.072 * S;

  const dialBackGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rDial, -0.012 * S],
    [L.rDial, 0.010 * S],
    [0, 0.010 * S]
  ], 24);
  dialBackGeo.rotateX(Math.PI * 0.5);
  const dialBackMesh = markNamedPart(makeMesh('clock_dial_disc', dialBackGeo, matCard));
  dialBackMesh.position.set(0, dialCenterY, dialBackZ);
  animGroup.add(dialBackMesh);
  dialBackGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [L.rDial * 0.96, -0.012 * S],
    [L.rDial + 0.018 * S, -0.012 * S],
    [L.rDial + 0.020 * S, 0.012 * S],
    [L.rDial + 0.008 * S, 0.022 * S],
    [L.rDial * 0.96, 0.018 * S],
    [L.rDial * 0.96, -0.012 * S]
  ], 24);
  bezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = markNamedPart(makeMesh('clock_dial_bezel', bezelGeo, matBrass));
  dialBezel.position.set(0, dialCenterY, dialBackZ);
  animGroup.add(dialBezel);
  bezelGeo.dispose();

  mountSurfaceDecal('clock_dial_face', dialBackMesh, matClockDial, [L.rDial * 1.84, L.rDial * 1.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const handHourGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.008 * S, -0.012 * S], [0.008 * S, -0.012 * S], [0.005 * S, L.rDial * 0.50], [0, L.rDial * 0.58], [-0.005 * S, L.rDial * 0.50]],
    0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const handHour = makeMesh('clock_hand_hour', handHourGeo, matIron);
  handHour.position.set(0, dialCenterY, dialBackZ + 0.018 * S);
  handHour.rotation.z = -0.78;
  animGroup.add(handHour);
  handHourGeo.dispose();

  const handMinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.006 * S, -0.014 * S], [0.006 * S, -0.014 * S], [0.004 * S, L.rDial * 0.72], [0, L.rDial * 0.80], [-0.004 * S, L.rDial * 0.72]],
    0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const handMin = makeMesh('clock_hand_minute', handMinGeo, matIron);
  handMin.position.set(0, dialCenterY, dialBackZ + 0.024 * S);
  handMin.rotation.z = 0.52;
  animGroup.add(handMin);
  handMinGeo.dispose();

  const centerNut = makeMesh('clock_hand_cap', new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass);
  centerNut.position.set(0, dialCenterY, dialBackZ + 0.027 * S);
  animGroup.add(centerNut);

  // Interior clockwork gears & pendulum below dial
  const gearPts1 = makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45);
  const gearGeo1 = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts1, 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const gear1 = markNamedPart(makeMesh('clock_gear_main', gearGeo1, matBrass));
  gear1.position.set(-L.caseW * 0.16, L.upperCenterY - L.upperH * 0.22, dialBackZ - 0.018 * S);
  animGroup.add(gear1);
  gearGeo1.dispose();

  const gearPts2 = makeCogPoints(9, L.rGear * 0.72, L.rGear * 0.54, 0.45);
  const gearGeo2 = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts2, 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const gear2 = makeMesh('clock_gear_aux', gearGeo2, matIron);
  gear2.position.set(L.caseW * 0.14, L.upperCenterY - L.upperH * 0.20, dialBackZ - 0.012 * S);
  gear2.rotation.z = 0.35;
  animGroup.add(gear2);
  gearGeo2.dispose();

  const pendTopY = dialCenterY - L.rDial * 0.82;
  const pendBotY = L.apronTopY + 0.068 * S;
  const pendRod = makeStrutBetween('clock_pendulum_rod', [0, pendTopY, dialBackZ - 0.020 * S], [0.018 * S, pendBotY, dialBackZ - 0.020 * S], 0.005 * S, matBrass, {
    embed: 0.008 * S, parent: animGroup
  });
  const pendBobGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.032 * S, -0.004 * S],
    [0.036 * S, 0],
    [0.032 * S, 0.004 * S],
    [0, 0.012 * S]
  ], 16);
  pendBobGeo.rotateX(Math.PI * 0.5);
  const pendBob = markNamedPart(makeMesh('clock_pendulum_bob', pendBobGeo, matBrass));
  pendBob.position.set(0.018 * S, pendBotY, dialBackZ - 0.020 * S);
  animGroup.add(pendBob);
  pendBobGeo.dispose();
  if (!pendRod) throw new Error('Pendulum rod construction failed');

  // 5. Lower Front Card-Insertion Throat, Inserted Timecard & Punch Lever
  const throatW = L.caseW * 0.42;
  const throatH = 0.044 * S;
  const throatD = 0.036 * S;
  const throatX = -L.caseW * 0.12;
  const throatY = L.plinthTopY + L.apronH * 0.56;
  const throatZ = L.apronD * 0.5 + throatD * 0.5 - 0.008 * S;

  const throatGeo = makeRecessedPanel(throatW, throatH, throatD, 0.011 * S, throatD * 0.72, 0.005 * S, { upAxis: '+y' });
  const throatMesh = markNamedPart(makeMesh('card_slot_throat', throatGeo, matBrass));
  throatMesh.position.set(throatX, throatY, throatZ);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const cardW = throatW * 0.74;
  const cardH = 0.115 * S;
  const cardThick = 0.005 * S;
  const cardGeo = makeRoundedBox(cardW, cardH, cardThick, 0.0015 * S, 1, 2.2);
  const insertedCard = markNamedPart(makeMesh('inserted_timecard', cardGeo, matCard));
  insertedCard.position.set(throatX, throatY + cardH * 0.42, throatZ);
  insertedCard.rotation.set(-0.08, 0.0, 0.02);
  animGroup.add(insertedCard);
  cardGeo.dispose();

  mountSurfaceDecal('inserted_timecard_print', insertedCard, matTimecardDecal, [cardW * 0.90, cardH * 0.88], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.003 * S,
    parent: insertedCard
  });

  // Articulated Punch Lever on lower-right front apron
  const leverBossX = L.caseW * 0.27;
  const leverBossY = L.plinthTopY + L.apronH * 0.54;
  const leverBossZ = L.apronD * 0.5 + 0.006 * S;

  const bossGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.028 * S, -0.012 * S],
    [0.026 * S, 0.014 * S],
    [0.018 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  bossGeo.rotateX(Math.PI * 0.5);
  const leverBoss = makeMesh('punch_lever_boss', bossGeo, matIron);
  leverBoss.position.set(leverBossX, leverBossY, leverBossZ);
  animGroup.add(leverBoss);
  bossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBossX, leverBossY, leverBossZ + 0.012 * S], {
    role: 'punch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 62] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [-0.24, 0, 0] });

  makeStrutBetween('punch_lever_arm', [0, 0, -0.008 * S], [0, 0.042 * S, 0.095 * S], [0.009 * S, 0.007 * S], matBrass, {
    embed: 0.006 * S, parent: leverOffset
  });
  const knobGeo = makeLatheProfile([
    [0, -L.rKnob],
    [L.rKnob * 0.72, -L.rKnob * 0.72],
    [L.rKnob, 0],
    [L.rKnob * 0.76, L.rKnob * 0.74],
    [0, L.rKnob]
  ], 14);
  const leverKnob = markNamedPart(makeMesh('punch_lever_knob', knobGeo, matKnob));
  leverKnob.position.set(0, 0.046 * S, 0.102 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 6. Hinged Front Glass Door (door_l_pivot at -X edge, swings outward +Z via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.doorW * 0.5,
    L.upperCenterY,
    L.caseD * 0.5 + 0.006 * S
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.doorH, L.doorThick, 0.006 * S, 2, L.smoothness));
  const railW = L.doorW - L.frameW * 2 + 0.006 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.frameW, L.doorThick - 0.006 * S, 0.005 * S, 2, L.smoothness));

  const stileL = markNamedPart(makeMesh('door_stile_l', stileGeo, matTrim));
  stileL.position.set(L.frameW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileL);

  const stileR = makeMesh('door_stile_r', stileGeo, matTrim);
  stileR.position.set(L.doorW - L.frameW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileR);

  const railTop = makeMesh('door_rail_top', railGeo, matTrim);
  railTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.frameW * 0.5, L.doorThick * 0.5);
  doorOffset.add(railTop);

  const railBot = makeMesh('door_rail_bot', railGeo, matTrim);
  railBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.frameW * 0.5, L.doorThick * 0.5);
  doorOffset.add(railBot);
  stileGeo.dispose(); railGeo.dispose();

  // Horizontal brass divider bar inside door frame
  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const doorMullion = makeMesh('door_brass_mullion', mullionGeo, matBrass);
  doorMullion.position.set(L.doorW * 0.5, -L.doorH * 0.14, L.doorThick * 0.5 + 0.002 * S);
  doorOffset.add(doorMullion);
  mullionGeo.dispose();

  // Clear protective glass pane
  const glassGeo = makeRoundedBox(L.doorW - L.frameW * 2 + 0.014 * S, L.doorH - L.frameW * 2 + 0.014 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('door_glass_pane', glassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5 + 0.004 * S);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  // Door latch plate + glowing status indicator jewel (focal affordance)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const doorLatch = markNamedPart(makeMesh('door_brass_latch', latchGeo, matBrass));
  doorLatch.position.set(L.doorW - L.frameW * 0.45, -0.02 * S, L.doorThick + 0.005 * S);
  doorOffset.add(doorLatch);
  latchGeo.dispose();

  const statusGem = markNamedPart(makeMesh('door_status_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))), matGlow, false));
  statusGem.position.set(L.doorW - L.frameW * 0.45, -0.002 * S, L.doorThick + 0.015 * S);
  doorOffset.add(statusGem);

  // Twin brass barrel hinges bridging cabinet and door along -X edge
  const hingeGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rHinge, -0.024 * S],
    [L.rHinge, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  for (const [hIdx, hy] of [[1, L.upperH * 0.30], [2, -L.upperH * 0.30]]) {
    const hinge = makeMesh(`door_hinge_${hIdx}`, hingeGeo, matBrass);
    hinge.position.set(-L.doorW * 0.5 - 0.004 * S, L.upperCenterY + hy, L.caseD * 0.5 + 0.004 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 7. Back-3/4 Polish: Rear Service Plate, Wall-Mount Brackets & Ventilation Louvers
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.72, L.upperH * 0.62, 0.014 * S, 0.005 * S, 1, 2.5));
  const rearPanel = makeMesh('rear_service_plate', rearPanelGeo, matIron);
  rearPanel.position.set(0, L.upperCenterY, -L.caseD * 0.5 - 0.005 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.caseW * 0.52, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.upperCenterY - 0.075 * S + i * 0.048 * S, -L.caseD * 0.5 - 0.013 * S);
    louver.rotation.x = 0.35;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, -0.036 * S], [0.024 * S, -0.036 * S], [0.018 * S, 0.036 * S], [-0.018 * S, 0.036 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const bracket = makeMesh(`rear_wall_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
    bracket.position.set(sx * (L.caseW * 0.34), L.upperTopY - 0.065 * S, -L.caseD * 0.5 - 0.004 * S);
    animGroup.add(bracket);
  }
  bracketGeo.dispose();

  // 8. Optional Side Timecard Rack (structure knob: hasCardRack)
  const rackNodes = [];
  if (L.hasCardRack) {
    const rackW = 0.072 * S;
    const rackH = 0.42 * S;
    const rackD = 0.14 * S;
    const rackX = L.caseW * 0.5 + rackW * 0.5 + 0.020 * S;
    const rackY = L.apronTopY + rackH * 0.48;

    const rackBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, rackH, rackD, 0.008 * S, 2, L.smoothness));
    const rackBack = markNamedPart(makeMesh('side_card_rack', rackBackGeo, matTrim));
    rackBack.position.set(rackX, rackY, 0);
    animGroup.add(rackBack);
    rackNodes.push(rackBack);
    rackBackGeo.dispose();

    for (const [bIdx, by] of [[1, rackY + rackH * 0.30], [2, rackY - rackH * 0.30]]) {
      const br = makeStrutBetween(`rack_mount_bracket_${bIdx}`, [L.caseW * 0.5 - 0.012 * S, by, 0], [rackX - rackW * 0.42, by, 0], 0.010 * S, matBrass, {
        embed: 0.008 * S, parent: animGroup
      });
      rackNodes.push(br);
    }

    const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.056 * S, rackD + 0.012 * S, 0.004 * S, 1, 2.4));
    const rackCardGeo = makeRoundedBox(0.005 * S, 0.088 * S, rackD * 0.72, 0.0015 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
      const py = rackY - rackH * 0.34 + i * (rackH * 0.22);
      const pocket = makeMesh(`rack_pocket_${i + 1}`, pocketGeo, matBrass);
      pocket.position.set(rackX + rackW * 0.48, py, 0);
      animGroup.add(pocket);
      rackNodes.push(pocket);

      const rCard = makeMesh(`rack_timecard_${i + 1}`, rackCardGeo, matCard);
      rCard.position.set(rackX + rackW * 0.42, py + 0.038 * S, (rand() - 0.5) * 0.010 * S);
      rCard.rotation.set((rand() - 0.5) * 0.06, 0, -0.10 + (rand() - 0.5) * 0.04);
      animGroup.add(rCard);
      rackNodes.push(rCard);
    }
    pocketGeo.dispose();
    rackCardGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.upperCenterY - L.upperH * 0.20, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + L.crownCapH + 0.084 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [throatX, throatY + throatH * 0.5, throatZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, apronMesh, upperMesh, crownMesh, topBell], {
    name: 'col_clock_case_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasCardRack && rackNodes.length > 0) {
    addAutoCollider(rackNodes, {
      name: 'col_card_rack',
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