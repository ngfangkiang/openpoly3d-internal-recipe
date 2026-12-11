// Asset: radiation_geiger_counter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center (+Z front)
// Features: Recessed analog radiation meter + 3D needle, rotary selector, toggle lever, hinged rear calibration bay, side GM probe wand + coiled cable

export const meta = {
  id: 'radiation_geiger_counter',
  name: 'Radiation Geiger Counter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_instrument', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'geiger_counter', 'radiation', 'hazard', 'instrument', 'survival', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside rear calibration and battery chamber for isotope cells or status VFX',
    top_stack: 'Top center of rear armored lid for stacking dosimeters, tags, or small props',
    slot_1: 'Right-side spring cradle for detachable Geiger-Mueller wand or sensor module'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civil_defense',
      options: ['civil_defense', 'lab_olive', 'reactor_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.34,
      max: 0.48,
      step: 0.02
    },
    hasProbeWand: {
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
      label: 'Civil Defense Survey Meter',
      values: { colorway: 'civil_defense', accentColor: '', bodyWidth: 0.40, hasProbeWand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Dosimeter',
      values: { colorway: 'lab_olive', accentColor: '', bodyWidth: 0.34, hasProbeWand: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Reactor Survey Kit',
      values: { colorway: 'reactor_cobalt', accentColor: '', bodyWidth: 0.48, hasProbeWand: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Hot-Zone Alert',
      values: { colorway: 'civil_defense', accentColor: '#39FF14', bodyWidth: 0.42, hasProbeWand: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Benchtop Calibration Unit',
      values: { colorway: 'lab_olive', accentColor: '#FF9E2C', bodyWidth: 0.46, hasProbeWand: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dosimeter_pen_kit',
    'hazmat_sample_canister',
    'retro_oscilloscope_unit',
    'emergency_radiation_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civil_defense', 'lab_olive', 'reactor_cobalt'], 'civil_defense');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.34, 0.48, 0.40);
  const hasProbeWand = options.hasProbeWand !== undefined ? Boolean(options.hasProbeWand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasProbeWand, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    civil_defense:  { body: '#E6B428', trim: '#323842', rubber: '#262B32', steel: '#B8C4D0', brass: '#D4A24C', alert: '#39FF14', needle: '#D93434' },
    lab_olive:      { body: '#5E6F4F', trim: '#2E343B', rubber: '#24292E', steel: '#AEB9C4', brass: '#C99842', alert: '#FF9E2C', needle: '#E63946' },
    reactor_cobalt: { body: '#3B6496', trim: '#29303B', rubber: '#21262E', steel: '#C2CDD8', brass: '#D69C4A', alert: '#00E5FF', needle: '#FF4D4D' }
  };
  const pal = PALETTES[colorway] || PALETTES.civil_defense;
  const alertHex = resolveHex(accentColor, pal.alert);

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const baseH = 0.20 * S;
  const baseD = 0.46 * S;
  const footH = 0.022 * S;
  const topY = footH + baseH;

  const meterW = baseW * 0.76;
  const meterH = 0.044 * S;
  const meterD = baseD * 0.40;
  const meterCenterZ = baseD * 0.21;
  const meterFloorY = topY + meterH - 0.008 * S - 0.026 * S;

  const bayW = baseW * 0.76;
  const bayH = 0.050 * S;
  const bayD = baseD * 0.36;
  const bayCenterZ = -baseD * 0.23;
  const bayTopY = topY + bayH - 0.008 * S;
  const lidHingeY = bayTopY;
  const lidHingeZ = bayCenterZ - bayD * 0.5;
  const lidH = 0.024 * S;
  const lidArchH = 0.016 * S;

  const rRivet = 0.0075 * S;
  const rKnob = 0.032 * S;
  const rLed = 0.013 * S;
  const rHandle = 0.013 * S;
  const rWand = 0.024 * S;
  const rCable = 0.0055 * S;
  const rBattery = 0.017 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, topY,
    meterW, meterH, meterD, meterCenterZ, meterFloorY,
    bayW, bayH, bayD, bayCenterZ, bayTopY, lidHingeY, lidHingeZ, lidH, lidArchH,
    rRivet, rKnob, rLed, rHandle, rWand, rCable, rBattery,
    hasProbeWand
  });

  const matBody = makeMat('mat_geiger_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.12,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_geiger_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.24,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_geiger_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_geiger_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_geiger_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matNeedle = makeMat('mat_geiger_needle', 'cloth_accent', {
    color: pal.needle,
    roughness: 0.36,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_geiger_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_geiger_emissive', 'emissive_core', {
    color: alertHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: alertHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: alertHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: alertHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMeterDecal = makeCanvasDecal('mat_geiger_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F0DA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const cx = w * 0.5;
    const cy = h * 0.88;
    const arcR = h * 0.66;

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, arcR, Math.PI * 1.15, Math.PI * 1.62);
    ctx2d.strokeStyle = '#222830';
    ctx2d.lineWidth = 7;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, arcR, Math.PI * 1.62, Math.PI * 1.85);
    ctx2d.strokeStyle = '#D92B2B';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * (1.15 + 0.70 * (i / 10));
      const inner = i % 2 === 0 ? arcR - 22 : arcR - 13;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx2d.lineTo(cx + Math.cos(a) * (arcR + 4), cy + Math.sin(a) * (arcR + 4));
      ctx2d.strokeStyle = i >= 7 ? '#D92B2B' : '#222830';
      ctx2d.lineWidth = i % 2 === 0 ? 4 : 2.5;
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1F242B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0   5   10   25   50', cx, h * 0.44, w - 48);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('mR/hr  ·  CPM x100', cx, h * 0.62, w - 56);

    ctx2d.fillStyle = '#D92B2B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DANGER', cx + w * 0.24, h * 0.26, w * 0.30);

    const tx = cx - w * 0.30;
    const ty = h * 0.72;
    ctx2d.fillStyle = '#E6B428';
    ctx2d.beginPath();
    ctx2d.arc(tx, ty, 20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2228';
    for (let k = 0; k < 3; k++) {
      const a0 = k * ((Math.PI * 2) / 3) - Math.PI / 6;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, ty);
      ctx2d.arc(tx, ty, 16, a0, a0 + Math.PI / 3);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E6B428';
    ctx2d.beginPath();
    ctx2d.arc(tx, ty, 5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.arc(tx, ty, 3, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.32,
    metalness: 0.04,
    dayEmissive: '#FFF6D6',
    dayEmissiveIntensity: 0.06,
    nightEmissive: alertHex,
    nightEmissiveIntensity: 0.62,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_geiger_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B428';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    const tx = 44;
    const ty = h * 0.5;
    ctx2d.fillStyle = '#E6B428';
    ctx2d.beginPath();
    ctx2d.arc(tx, ty, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2228';
    for (let k = 0; k < 3; k++) {
      const a0 = k * ((Math.PI * 2) / 3) - Math.PI / 6;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, ty);
      ctx2d.arc(tx, ty, 18, a0, a0 + Math.PI / 3);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E6B428';
    ctx2d.beginPath();
    ctx2d.arc(tx, ty, 6, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.arc(tx, ty, 3.5, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#F6E8B1';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('RAD-700', 78, h * 0.44, w - 92);
    ctx2d.fillStyle = '#E6B428';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('SURVEY METER', 78, h * 0.74, w - 92);
  }, { width: 256, height: 96, roughness: 0.40, metalness: 0.14 });

  const matSerialDecal = makeCanvasDecal('mat_geiger_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CIVIL DEFENSE', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('SN 04-86-GM · CAL OK', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.34 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civil_defense;
    const aHex = rHex(applied.accentColor, p.alert);
    if (matByName.mat_geiger_body) matByName.mat_geiger_body.color.set(p.body);
    if (matByName.mat_geiger_trim) matByName.mat_geiger_trim.color.set(p.trim);
    if (matByName.mat_geiger_rubber) matByName.mat_geiger_rubber.color.set(p.rubber);
    if (matByName.mat_geiger_steel) matByName.mat_geiger_steel.color.set(p.steel);
    if (matByName.mat_geiger_brass) matByName.mat_geiger_brass.color.set(p.brass);
    if (matByName.mat_geiger_needle) matByName.mat_geiger_needle.color.set(p.needle);
    if (matByName.mat_geiger_emissive) {
      matByName.mat_geiger_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_geiger_emissive, aHex, 0.24);
      setNightEmissive(matByName.mat_geiger_emissive, aHex, 1.45);
    }
    if (matByName.mat_geiger_meter_decal) {
      setDayEmissive(matByName.mat_geiger_meter_decal, '#FFF6D6', 0.06);
      setNightEmissive(matByName.mat_geiger_meter_decal, aHex, 0.62);
    }
  });

  // 1. Primary Chassis + Rubber Feet + Protective Corner Bumpers + Waist Seam
  const chassisGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, 2.55, 0.96);
  const chassisMesh = markNamedPart(makeMesh('geiger_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.014 * S, 0.022 * S, L.baseD + 0.014 * S, 0.006 * S, 1, 2.8));
  const seamMesh = markNamedPart(makeMesh('geiger_waist_seam', seamGeo, matTrim));
  seamMesh.position.set(0, L.footH + L.baseH * 0.30, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH * 0.90, 0.044 * S, 0.012 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`geiger_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.054 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`geiger_corner_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.010 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`geiger_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.86, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 2. Front-Top Recessed Analog Radiation Meter + 3D Needle + Glass Lens
  const meterBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.meterW, L.meterH, L.meterD, 0.024 * S, 0.026 * S, 0.009 * S, { upAxis: '+y' }
  ));
  const meterBezel = markNamedPart(makeMesh('geiger_meter_bezel', meterBezelGeo, matTrim));
  meterBezel.position.set(0, L.topY + L.meterH * 0.5 - 0.008 * S, L.meterCenterZ);
  animGroup.add(meterBezel);
  meterBezelGeo.dispose();

  const plateW = L.meterW - 0.056 * S;
  const plateD = L.meterD - 0.056 * S;
  const meterPlateGeo = makeRoundedBox(plateW, 0.008 * S, plateD, 0.002 * S, 1, 2.6);
  const meterPlate = markNamedPart(makeMesh('geiger_meter_plate', meterPlateGeo, matTrim));
  meterPlate.position.set(0, L.meterFloorY + 0.004 * S, L.meterCenterZ);
  animGroup.add(meterPlate);
  meterPlateGeo.dispose();

  mountSurfaceDecal('geiger_meter_dial_decal', meterPlate, matMeterDecal, [plateW - 0.006 * S, plateD - 0.006 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const needlePivot = markNamedPart(mountPivotAtLocal(
    'needle_pivot',
    animGroup,
    [0, L.meterFloorY + 0.015 * S, L.meterCenterZ + plateD * 0.34],
    {
      role: 'meter_needle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-58, 58] },
      defaultOpenRatio: openAmount
    }
  ));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_reading_offset', {
    rot: [0, 0.52 - openAmount * 1.15 - (nightMode ? 0.30 : 0), 0]
  });

  const needleCapGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.008 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 10);
  const needleCap = makeMesh('geiger_needle_cap', needleCapGeo, matBrass);
  needleCap.position.set(0, -0.003 * S, 0);
  needleOffset.add(needleCap);
  needleCapGeo.dispose();

  const needleLen = plateD * 0.68;
  const needleGeo = makeBeveledExtrude(
    [[-0.0038 * S, 0], [0.0038 * S, 0], [0.0012 * S, needleLen], [-0.0012 * S, needleLen]],
    0.003 * S, 0.0008 * S, { axis: 'y', bevelSegments: 1 }
  );
  const needleMesh = markNamedPart(makeMesh('geiger_meter_needle', needleGeo, matNeedle));
  needleMesh.rotation.x = -Math.PI * 0.5;
  needleMesh.position.set(0, 0.002 * S, 0);
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  const glassGeo = makeRoundedBox(plateW + 0.006 * S, 0.005 * S, plateD + 0.006 * S, 0.0015 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('geiger_meter_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.topY + L.meterH - 0.014 * S, L.meterCenterZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 3. Front Control Face (+Z): Speaker Grille, Rotary Selector Dial, Toggle Lever, Alert LED & Hazard Stencil
  const speakerW = L.baseW * 0.28;
  const speakerH = 0.072 * S;
  const speakerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    speakerW, speakerH, 0.020 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }
  ));
  const speakerMesh = markNamedPart(makeMesh('geiger_speaker_grille', speakerGeo, matTrim));
  speakerMesh.position.set(-L.baseW * 0.24, L.footH + L.baseH * 0.68, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(speakerMesh);
  speakerGeo.dispose();

  const louverGeo = makeRoundedBox(speakerW - 0.024 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`geiger_speaker_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(-L.baseW * 0.24, L.footH + L.baseH * 0.68 + (i - 1.5) * 0.013 * S, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal(
    'dial_pivot',
    animGroup,
    [L.baseW * 0.23, L.footH + L.baseH * 0.66, L.baseD * 0.5 + 0.004 * S],
    {
      role: 'range_selector',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-135, 135] }
    }
  ));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_detent_offset', { rot: [0, 0, -0.45 - openAmount * 0.85] });

  const knobSkirtGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.15, 0],
    [L.rKnob * 1.05, 0.010 * S],
    [L.rKnob * 0.86, 0.014 * S],
    [L.rKnob * 0.80, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const knobSkirt = markNamedPart(makeMesh('geiger_range_knob', knobSkirtGeo, matTrim));
  knobSkirt.rotation.x = Math.PI * 0.5;
  dialOffset.add(knobSkirt);
  knobSkirtGeo.dispose();

  const knobFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.rKnob * 1.65, 0.018 * S, 0.004 * S, 1, 2.6));
  const knobFin = makeMesh('geiger_range_knob_fin', knobFinGeo, matBrass);
  knobFin.position.set(0, 0.004 * S, 0.028 * S);
  dialOffset.add(knobFin);
  knobFinGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [0, L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.002 * S],
    {
      role: 'power_toggle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-35, 35] }
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [nightMode ? -0.42 : 0.32, 0, 0] });

  const switchNutGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.012 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 6);
  const switchNut = makeMesh('geiger_switch_nut', switchNutGeo, matBrass);
  switchNut.rotation.x = Math.PI * 0.5;
  switchNut.position.set(0, L.footH + L.baseH * 0.72, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(switchNut);
  switchNutGeo.dispose();

  const switchBatGeo = makeLatheProfile([
    [0, 0],
    [0.0045 * S, 0],
    [0.0075 * S, 0.028 * S],
    [0.0055 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 10);
  const switchBat = markNamedPart(makeMesh('geiger_toggle_lever', switchBatGeo, matSteel));
  switchBat.rotation.x = Math.PI * 0.5;
  leverOffset.add(switchBat);
  switchBatGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal(
    'core_pivot',
    animGroup,
    [0, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.006 * S],
    {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-180, 180] }
    }
  ));
  const ledCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 1.45, 0],
    [L.rLed * 1.25, 0.010 * S],
    [0, 0.010 * S]
  ], 12);
  const ledCollar = makeMesh('geiger_led_collar', ledCollarGeo, matSteel);
  ledCollar.rotation.x = Math.PI * 0.5;
  ledCollar.position.set(0, 0, -0.004 * S);
  corePivot.add(ledCollar);
  ledCollarGeo.dispose();

  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 12, 8);
  const ledDome = markNamedPart(makeMesh('geiger_alert_led', ledDomeGeo, matEmissive, false));
  ledDome.position.set(0, 0, 0.006 * S);
  corePivot.add(ledDome);
  ledDomeGeo.dispose();

  mountSurfaceDecal('geiger_front_hazard_decal', chassisMesh, matHazardDecal, [L.baseW * 0.44, 0.056 * S], {
    face: '+z',
    offsetUV: [0, -0.068 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Rear-Top Recessed Calibration & Battery Bay + Hinged Armored Lid (lid_pivot at Z <= 0)
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bayW, L.bayH, L.bayD, 0.020 * S, L.bayH * 0.72, 0.008 * S, { upAxis: '+y' }
  ));
  const bayMesh = markNamedPart(makeMesh('geiger_calibration_bay', bayGeo, matTrim));
  bayMesh.position.set(0, L.topY + L.bayH * 0.5 - 0.008 * S, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayFloorY = L.bayTopY - L.bayH * 0.72;
  const batteryLen = L.bayD - 0.054 * S;
  const batteryGeo = makeLatheProfile([
    [0, 0],
    [L.rBattery, 0],
    [L.rBattery, batteryLen * 0.88],
    [L.rBattery * 0.45, batteryLen * 0.90],
    [L.rBattery * 0.45, batteryLen],
    [0, batteryLen]
  ], 12);
  for (const [bIdx, bx] of [[1, -L.bayW * 0.22], [2, -L.bayW * 0.04]]) {
    const cell = makeMesh(`geiger_battery_cell_${bIdx}`, batteryGeo, bIdx === 1 ? matBrass : matSteel);
    cell.rotation.x = Math.PI * 0.5;
    cell.position.set(bx, bayFloorY + L.rBattery, L.bayCenterZ - batteryLen * 0.5);
    animGroup.add(cell);
  }
  batteryGeo.dispose();

  const vialGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, batteryLen * 0.78],
    [0, batteryLen * 0.78]
  ], 10);
  const calVial = markNamedPart(makeMesh('geiger_check_source_vial', vialGeo, matEmissive, false));
  calVial.rotation.x = Math.PI * 0.5;
  calVial.position.set(L.bayW * 0.22, bayFloorY + 0.015 * S, L.bayCenterZ - batteryLen * 0.39);
  animGroup.add(calVial);
  vialGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot',
    animGroup,
    [0, L.lidHingeY, L.lidHingeZ],
    {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bayW, L.bayW * 0.95, L.lidH, L.bayD, L.bayD * 0.95, L.lidArchH, {
    hollow: true,
    wallThickness: 0.012 * S
  });
  const lidMesh = markNamedPart(makeMesh('geiger_bay_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10);
  for (const [hIdx, hx] of [[1, -L.bayW * 0.30], [2, L.bayW * 0.30]]) {
    const knuckle = makeMesh(`geiger_lid_hinge_${hIdx}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx + 0.018 * S, 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const latchMesh = markNamedPart(makeMesh('geiger_lid_latch', latchGeo, matBrass));
  latchMesh.position.set(0, 0.006 * S, L.bayD + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 5. Left-Side (-X) Rugged Carry Handle + Rear Heatsink & Serial Plate
  const handleZSpan = L.baseD * 0.28;
  const handleOutX = -L.baseW * 0.5 - 0.056 * S;
  const handleY = L.footH + L.baseH * 0.56;
  const handlePts = [
    [-L.baseW * 0.5 + 0.012 * S, handleY, -handleZSpan],
    [handleOutX, handleY, -handleZSpan * 0.88],
    [handleOutX, handleY, handleZSpan * 0.88],
    [-L.baseW * 0.5 + 0.012 * S, handleY, handleZSpan]
  ];
  const handleBarGeo = makeTaperedTube(handlePts, L.rHandle * 0.72, 18, 10, { capEnds: true });
  const handleBar = markNamedPart(makeMesh('geiger_carry_handle', handleBarGeo, matSteel));
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const handleGripGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 1.18, 0],
    [L.rHandle * 1.24, handleZSpan * 1.24],
    [0, handleZSpan * 1.24]
  ], 12);
  const handleGrip = markNamedPart(makeMesh('geiger_handle_grip', handleGripGeo, matRubber));
  handleGrip.rotation.x = Math.PI * 0.5;
  handleGrip.position.set(handleOutX, handleY, -handleZSpan * 0.62);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const [lIdx, lz] of [[1, -handleZSpan], [2, handleZSpan]]) {
    const lug = makeMesh(`geiger_handle_lug_${lIdx}`, lugGeo, matTrim);
    lug.position.set(-L.baseW * 0.5 - 0.004 * S, handleY, lz);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.baseW * 0.58, 0.095 * S, 0.020 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }
  ));
  const rearPlate = markNamedPart(makeMesh('geiger_rear_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.footH + L.baseH * 0.62, -L.baseD * 0.5 + 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const finGeo = makeRoundedBox(0.008 * S, 0.068 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let fi = 0; fi < 5; fi++) {
    const fin = makeMesh(`geiger_rear_fin_${fi + 1}`, finGeo, matSteel);
    fin.position.set((fi - 2) * 0.028 * S, L.footH + L.baseH * 0.62, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('geiger_rear_serial_decal', chassisMesh, matSerialDecal, [L.baseW * 0.44, 0.046 * S], {
    face: '-z',
    offsetUV: [0, -0.068 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Right-Side (+X) Detachable Geiger-Mueller Probe Wand & Coiled Cable (Structure Knob)
  const wandX = L.baseW * 0.5 + 0.042 * S;
  const wandY = L.footH + L.baseH * 0.58;

  if (hasProbeWand) {
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.6));
    for (const [cIdx, cz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
      const clip = makeMesh(`geiger_probe_clip_${cIdx}`, clipGeo, matSteel);
      clip.position.set(L.baseW * 0.5 + 0.016 * S, wandY - L.rWand * 0.72, cz);
      animGroup.add(clip);

      makeStrutBetween(
        `geiger_probe_brace_${cIdx}`,
        [L.baseW * 0.5 - 0.008 * S, wandY, cz],
        [wandX, wandY, cz],
        0.007 * S,
        matTrim,
        { embed: 0.006 * S, parent: animGroup }
      );
    }
    clipGeo.dispose();

    const wandLen = L.baseD * 0.78;
    const wandGeo = makeLatheProfile([
      [0, 0],
      [L.rWand * 0.52, 0],
      [L.rWand * 0.58, wandLen * 0.08],
      [L.rWand * 0.92, wandLen * 0.14],
      [L.rWand * 0.96, wandLen * 0.44],
      [L.rWand * 1.12, wandLen * 0.47],
      [L.rWand * 1.06, wandLen * 0.88],
      [L.rWand * 0.86, wandLen * 0.96],
      [L.rWand * 0.45, wandLen],
      [0, wandLen]
    ], 16);
    const wandMesh = markNamedPart(makeMesh('geiger_probe_wand', wandGeo, matSteel));
    wandMesh.rotation.x = Math.PI * 0.5;
    wandMesh.position.set(wandX, wandY, -wandLen * 0.48);
    animGroup.add(wandMesh);
    wandGeo.dispose();

    const wandGripGeo = makeLatheProfile([
      [0, 0],
      [L.rWand * 1.04, 0],
      [L.rWand * 1.04, wandLen * 0.28],
      [0, wandLen * 0.28]
    ], 14);
    const wandGrip = makeMesh('geiger_probe_grip', wandGripGeo, matRubber);
    wandGrip.rotation.x = Math.PI * 0.5;
    wandGrip.position.set(wandX, wandY, -wandLen * 0.34);
    animGroup.add(wandGrip);
    wandGripGeo.dispose();

    const wandGlowGeo = makeRoundedBox(0.010 * S, 0.014 * S, wandLen * 0.24, 0.003 * S, 1, 2.4);
    const wandGlow = makeMesh('geiger_probe_window', wandGlowGeo, matEmissive, false);
    wandGlow.position.set(wandX + L.rWand * 0.92, wandY, wandLen * 0.18);
    animGroup.add(wandGlow);
    wandGlowGeo.dispose();

    const bncGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.012 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 12);
    const bncPlug = markNamedPart(makeMesh('geiger_bnc_port', bncGeo, matBrass));
    bncPlug.rotation.z = -Math.PI * 0.5;
    bncPlug.position.set(L.baseW * 0.5 - 0.006 * S, wandY - 0.024 * S, -L.baseD * 0.36);
    animGroup.add(bncPlug);
    bncGeo.dispose();

    const cablePts = [];
    const coilSteps = 28;
    const pStart = [L.baseW * 0.5 + 0.012 * S, wandY - 0.024 * S, -L.baseD * 0.36];
    const pEnd = [wandX, wandY, -wandLen * 0.46];
    for (let i = 0; i <= coilSteps; i++) {
      const t = i / coilSteps;
      const env = Math.sin(t * Math.PI);
      const ang = t * Math.PI * 8;
      const cx = pStart[0] + (pEnd[0] - pStart[0]) * t + env * (0.024 * S + Math.cos(ang) * 0.011 * S);
      const cy = pStart[1] + (pEnd[1] - pStart[1]) * t - env * 0.018 * S + env * Math.sin(ang) * 0.011 * S;
      const cz = pStart[2] + (pEnd[2] - pStart[2]) * t - env * 0.036 * S;
      cablePts.push([cx, cy, cz]);
    }
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 36, 8, { capEnds: true });
    const cableMesh = markNamedPart(makeMesh('geiger_coiled_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.018 * S, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [wandX, wandY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_geiger_body',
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