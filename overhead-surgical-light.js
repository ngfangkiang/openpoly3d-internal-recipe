// Asset: overhead_surgical_light | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Dual-Arm Ceiling-Mounted LED Scialytic Surgical Lamp | Archetype: ergonomic_furniture | Rig: hinge_mechanism
// Features articulated nested suspension arms, collimated multi-pod LED optics, sterile handles & OLED telemetry.

export const meta = {
  id: 'overhead_surgical_light',
  name: 'Overhead Surgical Light',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['articulated_lamp', 'operating_room_fixture', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['hospital', 'clinic', 'surgical', 'medical', 'operating_room', 'light', 'lamp', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Ceiling structural mounting flange and electrical conduit port',
    monitor_slot: 'Central hub accessory port for surgical HD display boom',
    slot_1: 'Primary lamp center sterile bayonet port for surgical camera or focusing handle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_mint', 'titanium_or']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    domeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.84,
      step: 0.04
    },
    hasSatelliteArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armSpread: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Dual-Dome OR Suite',
      values: { colorway: 'clinical_white', accentColor: '', domeDiameter: 0.68, hasSatelliteArm: true, armSpread: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Exam Lamp',
      values: { colorway: 'surgical_mint', accentColor: '', domeDiameter: 0.52, hasSatelliteArm: false, armSpread: 0.2, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Dual Titanium Rig',
      values: { colorway: 'titanium_or', accentColor: '', domeDiameter: 0.84, hasSatelliteArm: true, armSpread: 0.9, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Surgery Beam',
      values: { colorway: 'clinical_white', accentColor: '#FFF6E5', domeDiameter: 0.72, hasSatelliteArm: true, armSpread: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single Wide Procedure Lamp',
      values: { colorway: 'titanium_or', accentColor: '#00E5FF', domeDiameter: 0.76, hasSatelliteArm: false, armSpread: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hydraulic_operating_table',
    'mobile_vital_signs_monitor',
    'stainless_surgical_instrument_cart',
    'medical_anesthesia_workstation'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'titanium_or'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const domeDiameter = clamp(options.domeDiameter, 0.52, 0.84, 0.68);
  const hasSatelliteArm = options.hasSatelliteArm !== undefined ? Boolean(options.hasSatelliteArm) : true;
  const armSpread = clamp(options.armSpread, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, domeDiameter, hasSatelliteArm, armSpread, nightMode, scale: scaleVal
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
    clinical_white: { shell: '#EEF3F7', trim: '#C6D2DC', steel: '#B8C4D0', dark: '#39424E', grip: '#2FA69A', beam: '#FFF9EC', status: '#00E5FF' },
    surgical_mint:  { shell: '#DCECE8', trim: '#A9C8C0', steel: '#B2C0CC', dark: '#344447', grip: '#247BA0', beam: '#F2FAFF', status: '#3FB950' },
    titanium_or:    { shell: '#CBD3DC', trim: '#8F9AA6', steel: '#C2CDD8', dark: '#2A3038', grip: '#D48A3B', beam: '#FFF6E5', status: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const beamHex = resolveHex(accentColor, pal.beam);
  const statusHex = pal.status;

  const S = scaleVal;
  const rDome = domeDiameter * 0.5 * S;
  const rSatDome = rDome * 0.74;
  const L = strictLayout({
    S,
    rDome,
    rSatDome,
    domeH: 0.115 * S,
    satDomeH: 0.095 * S,
    mountY: 1.48 * S,
    rFlange: 0.19 * S,
    flangeH: 0.042 * S,
    rCol: 0.046 * S,
    colBotY: 0.98 * S,
    mainHubY: 1.15 * S,
    satHubY: 1.03 * S,
    mainBoomLen: 0.54 * S,
    mainSpringLen: 0.52 * S,
    satBoomLen: 0.44 * S,
    satSpringLen: 0.44 * S,
    yokeDrop: 0.13 * S,
    satYokeDrop: 0.11 * S,
    handleLen: 0.15 * S,
    smooth: roleProfile.smoothness || 2.5
  });

  const matShell = makeMat('mat_surg_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.18
  });
  const matTrim = makeMat('mat_surg_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.14
  });
  const matSteel = makeMat('mat_surg_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_surg_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80
  });
  const matGrip = makeMat('mat_surg_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_surg_lens', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matBeam = makeMat('mat_surg_beam', 'emissive_core', {
    color: beamHex, roughness: 0.14, metalness: 0.06,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.85 : 0.32,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.32,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_surg_status', 'emissive_core', {
    color: statusHex, roughness: 0.16, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.35,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.45
  });

  const matControlDecal = makeCanvasDecal('mat_surg_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2FA69A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('160 kLUX', 26, 72, w - 180);
    ctx2d.fillStyle = '#E8F4FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('4300K  CRI 98', 26, 124, w - 52);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#00E5FF' : '#263646';
      ctx2d.fillRect(26 + i * 44, 152, 34, 22);
    }
    ctx2d.fillStyle = '#3FB950';
    ctx2d.beginPath();
    ctx2d.arc(w - 56, 56, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#9BB2C4';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ENDO', w - 26, 172, 110);
  }, {
    width: 384, height: 192, roughness: 0.22, metalness: 0.12, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const bHex = rHex(applied.accentColor, p.beam);
    if (matByName.mat_surg_shell) matByName.mat_surg_shell.color.set(p.shell);
    if (matByName.mat_surg_trim) matByName.mat_surg_trim.color.set(p.trim);
    if (matByName.mat_surg_steel) matByName.mat_surg_steel.color.set(p.steel);
    if (matByName.mat_surg_dark) matByName.mat_surg_dark.color.set(p.dark);
    if (matByName.mat_surg_grip) matByName.mat_surg_grip.color.set(p.grip);
    if (matByName.mat_surg_beam) {
      matByName.mat_surg_beam.color.set(bHex);
      setDayEmissive(matByName.mat_surg_beam, bHex, 0.32);
      setNightEmissive(matByName.mat_surg_beam, bHex, 1.85);
    }
    if (matByName.mat_surg_status) {
      matByName.mat_surg_status.color.set(p.status);
      setDayEmissive(matByName.mat_surg_status, p.status, 0.35);
      setNightEmissive(matByName.mat_surg_status, p.status, 1.45);
    }
    if (matByName.mat_surg_oled_decal) {
      setDayEmissive(matByName.mat_surg_oled_decal, '#00E5FF', 0.22);
      setNightEmissive(matByName.mat_surg_oled_decal, '#00E5FF', 0.85);
    }
  });

  // 1. Ceiling Mount Flange, Shroud & Central Suspension Column
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, -0.016 * S],
    [L.rFlange * 0.90, -L.flangeH], [L.rFlange * 0.56, -L.flangeH - 0.045 * S],
    [L.rCol * 1.42, -L.flangeH - 0.075 * S], [0, -L.flangeH - 0.075 * S]
  ], lodSeg(24, 14));
  const ceilingFlange = markNamedPart(makeMesh('ceiling_mount_flange', flangeGeo, matShell));
  ceilingFlange.position.set(0, L.mountY, 0);
  animGroup.add(ceilingFlange);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const bolt = makeMesh(`ceiling_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.78, L.mountY - L.flangeH - 0.002 * S, Math.sin(ang) * L.rFlange * 0.78);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const conduitBox = makeMesh('ceiling_conduit_gland', makeRoundedBox(0.08 * S, 0.048 * S, 0.075 * S, 0.010 * S, 2, L.smooth), matDark);
  conduitBox.position.set(0, L.mountY - 0.042 * S, -L.rFlange * 0.82);
  animGroup.add(conduitBox);

  const colH = L.mountY - L.flangeH - 0.05 * S - L.colBotY;
  const colGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.15, 0], [L.rCol * 1.15, 0.032 * S],
    [L.rCol, 0.042 * S], [L.rCol, colH], [0, colH]
  ], lodSeg(18, 12));
  const centerCol = markNamedPart(makeMesh('central_suspension_column', colGeo, matSteel));
  centerCol.position.set(0, L.colBotY, 0);
  animGroup.add(centerCol);
  colGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rCol * 0.92, -0.020 * S], [L.rCol * 1.16, 0], [L.rCol * 1.16, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(16, 10));
  const colEndCap = makeMesh('column_bottom_cap', endCapGeo, matDark);
  colEndCap.position.set(0, L.colBotY, 0);
  animGroup.add(colEndCap);
  endCapGeo.dispose();

  // Helper inside buildAsset to sculpt a complete surgical lamp assembly (primary or satellite)
  function buildSurgicalLampAssembly(cfg) {
    const {
      prefix, hubY, boomLen, springLen, rHead, headH, yokeDrop, podCount, finCount,
      yawAngle, armPitch, headTiltX, headRollZ, isPrimary
    } = cfg;

    const yawPivot = markNamedPart(mountPivotAtLocal(`${prefix}_yaw_pivot`, animGroup, [0, hubY, 0], {
      role: 'boom_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-170, 170] }
    }));
    const yawOff = makeOffsetGroup(yawPivot, `${prefix}_yaw_offset`, { rot: [0, yawAngle, 0] });

    const hubGeo = makeLatheProfile([
      [0, -0.044 * S], [L.rCol * 1.56, -0.044 * S], [L.rCol * 1.62, -0.030 * S],
      [L.rCol * 1.62, 0.030 * S], [L.rCol * 1.56, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(18, 12));
    const hubMesh = markNamedPart(makeMesh(`${prefix}_rotary_hub`, hubGeo, matShell));
    yawOff.add(hubMesh);
    hubGeo.dispose();

    const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, boomLen, 0.016 * S, 2, L.smooth));
    const boomMesh = markNamedPart(makeMesh(`${prefix}_boom_arm`, boomGeo, matShell));
    boomMesh.position.set(0, 0, boomLen * 0.5);
    yawOff.add(boomMesh);
    boomGeo.dispose();

    const cableRail = makeMesh(`${prefix}_boom_cable_strip`, makeRoundedBox(0.024 * S, 0.012 * S, boomLen * 0.78, 0.004 * S, 1, 2.6), matDark);
    cableRail.position.set(0, 0.033 * S, boomLen * 0.5);
    yawOff.add(cableRail);

    const elbowGeo = makeLatheProfile([
      [0, -0.048 * S], [0.042 * S, -0.048 * S], [0.046 * S, -0.032 * S],
      [0.046 * S, 0.036 * S], [0.038 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(16, 10));
    const elbowMesh = makeMesh(`${prefix}_elbow_knuckle`, elbowGeo, matTrim);
    elbowMesh.position.set(0, -0.008 * S, boomLen);
    yawOff.add(elbowMesh);
    elbowGeo.dispose();

    const springPivot = markNamedPart(mountPivotAtLocal(`${prefix}_spring_arm_pivot`, yawOff, [0, -0.022 * S, boomLen], {
      role: 'spring_arm_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 48] }
    }));
    const springOff = makeOffsetGroup(springPivot, `${prefix}_spring_arm_offset`, { rot: [armPitch, 0, 0] });

    const armTubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, springLen, 0.015 * S, 2, L.smooth));
    const armTube = markNamedPart(makeMesh(`${prefix}_spring_arm_body`, armTubeGeo, matShell));
    armTube.position.set(0, 0, springLen * 0.5);
    springOff.add(armTube);
    armTubeGeo.dispose();

    makeStrutBetween(`${prefix}_damper_rod`, [0, -0.036 * S, 0.04 * S], [0, -0.036 * S, springLen - 0.04 * S], 0.011 * S, matSteel, { parent: springOff, embed: 0.016 * S });

    const knobGeo = makeLatheProfile([
      [0, -0.018 * S], [0.022 * S, -0.018 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const tensionKnob = makeMesh(`${prefix}_tension_knob`, knobGeo, matDark);
    tensionKnob.rotation.z = Math.PI * 0.5;
    tensionKnob.position.set(0.032 * S, 0, 0.10 * S);
    springOff.add(tensionKnob);
    knobGeo.dispose();

    const wristGeo = makeLatheProfile([
      [0, -0.042 * S], [0.036 * S, -0.042 * S], [0.038 * S, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(14, 10));
    const wristKnuckle = makeMesh(`${prefix}_wrist_knuckle`, wristGeo, matTrim);
    wristKnuckle.position.set(0, 0, springLen);
    springOff.add(wristKnuckle);
    wristGeo.dispose();

    const headPivot = markNamedPart(mountPivotAtLocal(`${prefix}_head_pivot`, springOff, [0, 0, springLen], {
      role: 'lamp_head_gimbal', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'],
      limitsDeg: { x: [-55, 55], z: [-45, 45] }
    }));
    const headOff = makeOffsetGroup(headPivot, `${prefix}_head_offset`, { rot: [-armPitch + headTiltX, 0, headRollZ] });

    const domeLocalY = -yokeDrop - 0.085 * S;
    makeStrutBetween(`${prefix}_wrist_spindle`, [0, 0.012 * S, 0], [0, -yokeDrop, 0], 0.018 * S, matSteel, { parent: headOff, embed: 0.015 * S });

    // Sculpted C-Yoke curving from wrist spindle around the rear to left/right trunnions
    const rYoke = rHead + 0.034 * S;
    const yokeStemY = -yokeDrop;
    const yokeMidY = domeLocalY + headH * 0.35;
    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const yokePts = [
        [0, yokeStemY, 0],
        [sgn * rYoke * 0.48, yokeStemY - 0.01 * S, -rYoke * 0.42],
        [sgn * rYoke * 0.94, yokeMidY + 0.04 * S, -rYoke * 0.46],
        [sgn * rYoke, yokeMidY, 0]
      ];
      const yokeGeo = makeTaperedTube(yokePts, [0.019 * S, 0.017 * S, 0.016 * S, 0.018 * S], lodSeg(12, 8), 8, { profile: 'rect', aspect: 1.35, capEnds: true });
      const yokeArm = markNamedPart(makeMesh(`${prefix}_yoke_arm_${sideTag}`, yokeGeo, matSteel));
      headOff.add(yokeArm);
      yokeGeo.dispose();

      makeStrutBetween(
        `${prefix}_trunnion_${sideTag}`,
        [sgn * rYoke, yokeMidY, 0],
        [sgn * (rHead - 0.025 * S), yokeMidY, 0],
        0.015 * S, matDark, { parent: headOff, embed: 0.014 * S }
      );
    }

    // Main Lamp Dome Shell (watertight closed LatheProfile)
    const domeGeo = makeLatheProfile([
      [0, 0],
      [rHead * 0.88, 0],
      [rHead, 0.018 * S],
      [rHead, 0.044 * S],
      [rHead * 0.86, headH * 0.72],
      [rHead * 0.48, headH * 0.96],
      [0, headH]
    ], lodSeg(26, 16));
    const domeMesh = markNamedPart(makeMesh(`${prefix}_lamp_dome`, domeGeo, matShell));
    domeMesh.position.set(0, domeLocalY, 0);
    headOff.add(domeMesh);
    domeGeo.dispose();

    // Top Brushed Aluminum Heatsink Crown + Radial Cooling Fins (Top-Down & Back-3/4 Polish)
    const rCrown = rHead * 0.44;
    const crownGeo = makeLatheProfile([
      [0, 0], [rCrown, 0], [rCrown * 0.94, 0.020 * S], [rCrown * 0.72, 0.026 * S], [0, 0.028 * S]
    ], lodSeg(18, 12));
    const crownMesh = makeMesh(`${prefix}_heatsink_crown`, crownGeo, matDark);
    crownMesh.position.set(0, domeLocalY + headH - 0.006 * S, 0);
    headOff.add(crownMesh);
    crownGeo.dispose();

    const finGeo = makeRoundedBox(0.012 * S, 0.018 * S, rHead * 0.34, 0.004 * S, 1, 2.6);
    for (let f = 0; f < finCount; f++) {
      const fAng = (f / finCount) * Math.PI * 2;
      const fin = makeMesh(`${prefix}_cooling_fin_${f + 1}`, finGeo, matTrim);
      fin.position.set(Math.sin(fAng) * rHead * 0.56, domeLocalY + headH * 0.78, Math.cos(fAng) * rHead * 0.56);
      fin.rotation.y = fAng;
      headOff.add(fin);
    }
    finGeo.dispose();

    // Perimeter Rubber Bumper Ring
    const bumperGeo = new THREE.TorusGeometry(rHead - 0.002 * S, 0.013 * S, 8, lodSeg(28, 18));
    const bumper = makeMesh(`${prefix}_bumper_ring`, bumperGeo, matGrip);
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(0, domeLocalY + 0.024 * S, 0);
    headOff.add(bumper);
    bumperGeo.dispose();

    // Wrap-Around Sterile Stainless Grab Rail + 4 Standoff Brackets
    const rRail = rHead + 0.032 * S;
    const railGeo = new THREE.TorusGeometry(rRail, 0.009 * S, 8, lodSeg(28, 18));
    const grabRail = markNamedPart(makeMesh(`${prefix}_grab_rail`, railGeo, matSteel));
    grabRail.rotation.x = Math.PI * 0.5;
    grabRail.position.set(0, domeLocalY + 0.016 * S, 0);
    headOff.add(grabRail);
    railGeo.dispose();

    for (let b = 0; b < 4; b++) {
      const bAng = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
      makeStrutBetween(
        `${prefix}_rail_bracket_${b + 1}`,
        [Math.cos(bAng) * (rHead - 0.018 * S), domeLocalY + 0.024 * S, Math.sin(bAng) * (rHead - 0.018 * S)],
        [Math.cos(bAng) * rRail, domeLocalY + 0.016 * S, Math.sin(bAng) * rRail],
        0.008 * S, matSteel, { parent: headOff, embed: 0.008 * S }
      );
    }

    // Integrated Digital Control Pod & OLED Telemetry Decal on Top-Rear Slope
    const podMesh = markNamedPart(makeMesh(`${prefix}_control_pod`, makeRoundedBox(0.13 * S, 0.032 * S, 0.072 * S, 0.008 * S, 2, L.smooth), matDark));
    podMesh.position.set(0, domeLocalY + headH * 0.72, -rHead * 0.62);
    podMesh.rotation.x = -0.38;
    headOff.add(podMesh);

    if (isPrimary) {
      mountSurfaceDecal(`${prefix}_oled_screen`, podMesh, matControlDecal, [0.105 * S, 0.052 * S], {
        face: '+y', surfaceOffset: 0.003 * S, parent: headOff
      });
    }

    const statusLedGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const led = makeMesh(`${prefix}_status_led_${sx > 0 ? 'l' : 'r'}`, statusLedGeo, matStatus, false);
      led.position.set(sx * 0.048 * S, domeLocalY + headH * 0.76, -rHead * 0.74);
      headOff.add(led);
    }
    statusLedGeo.dispose();

    // Underside Optical Baffle & Multi-Pod Collimated LED Lens Array
    const baffleGeo = makeLatheProfile([
      [0, -0.006 * S], [rHead * 0.84, -0.006 * S], [rHead * 0.86, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(24, 14));
    const baffle = makeMesh(`${prefix}_optical_baffle`, baffleGeo, matDark);
    baffle.position.set(0, domeLocalY, 0);
    headOff.add(baffle);
    baffleGeo.dispose();

    const rPod = rHead * (podCount >= 6 ? 0.19 : 0.21);
    const rPodRing = rHead * 0.56;
    const podBezelGeo = makeLatheProfile([
      [0, -0.012 * S], [rPod, -0.012 * S], [rPod * 1.06, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const podCoreGeo = new THREE.CylinderGeometry(rPod * 0.72, rPod * 0.62, 0.010 * S, 12);
    const podLensGeo = new THREE.SphereGeometry(rPod * 0.84, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    podLensGeo.scale(1, 0.34, 1);

    for (let p = 0; p < podCount; p++) {
      const pAng = (p / podCount) * Math.PI * 2;
      const px = Math.cos(pAng) * rPodRing;
      const pz = Math.sin(pAng) * rPodRing;

      const bezel = makeMesh(`${prefix}_led_bezel_${p + 1}`, podBezelGeo, matSteel);
      bezel.position.set(px, domeLocalY - 0.004 * S, pz);
      const core = makeMesh(`${prefix}_led_core_${p + 1}`, podCoreGeo, matBeam, false);
      core.position.set(px, domeLocalY - 0.014 * S, pz);
      const lens = makeMesh(`${prefix}_led_lens_${p + 1}`, podLensGeo, matGlass, false);
      lens.rotation.x = Math.PI;
      lens.position.set(px, domeLocalY - 0.015 * S, pz);
      headOff.add(bezel, core, lens);
    }
    podBezelGeo.dispose(); podCoreGeo.dispose(); podLensGeo.dispose();

    // Central Detachable Sterile Focusing Handle
    const collarGeo = makeLatheProfile([
      [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.044 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const handleCollar = makeMesh(`${prefix}_handle_collar`, collarGeo, matSteel);
    handleCollar.position.set(0, domeLocalY - 0.004 * S, 0);
    headOff.add(handleCollar);
    collarGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, -L.handleLen],
      [0.016 * S, -L.handleLen],
      [0.024 * S, -L.handleLen + 0.022 * S],
      [0.020 * S, -L.handleLen * 0.55],
      [0.025 * S, -L.handleLen * 0.25],
      [0.021 * S, 0],
      [0, 0]
    ], 14);
    const sterileHandle = markNamedPart(makeMesh(`${prefix}_sterile_handle`, handleGeo, matGrip));
    sterileHandle.position.set(0, domeLocalY - 0.022 * S, 0);
    headOff.add(sterileHandle);
    handleGeo.dispose();

    return { yawOff, headOff, domeLocalY };
  }

  // 2. Primary Surgical Lamp Arm
  const mainYawRad = -0.22 + armSpread * 0.36;
  const mainArmPitch = 0.44 - armSpread * 0.24;
  const mainLamp = buildSurgicalLampAssembly({
    prefix: 'main',
    hubY: L.mainHubY,
    boomLen: L.mainBoomLen,
    springLen: L.mainSpringLen,
    rHead: L.rDome,
    headH: L.domeH,
    yokeDrop: L.yokeDrop,
    podCount: 6,
    finCount: 8,
    yawAngle: mainYawRad,
    armPitch: mainArmPitch,
    headTiltX: 0.14 - armSpread * 0.10,
    headRollZ: 0.06,
    isPrimary: true
  });

  // 3. Optional Satellite Surgical Lamp Arm (Structure Knob)
  let satLamp = null;
  if (hasSatelliteArm) {
    const satYawRad = Math.PI * 0.72 + armSpread * 0.28;
    const satArmPitch = 0.50 - armSpread * 0.22;
    satLamp = buildSurgicalLampAssembly({
      prefix: 'satellite',
      hubY: L.satHubY,
      boomLen: L.satBoomLen,
      springLen: L.satSpringLen,
      rHead: L.rSatDome,
      headH: L.satDomeH,
      yokeDrop: L.satYokeDrop,
      podCount: 5,
      finCount: 6,
      yawAngle: satYawRad,
      armPitch: satArmPitch,
      headTiltX: 0.18 - armSpread * 0.08,
      headRollZ: -0.08,
      isPrimary: false
    });
  }

  // 4. Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.mountY, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('monitor_slot', mainLamp.yawOff, [0, 0, -L.rCol * 1.75], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', mainLamp.headOff, [0, mainLamp.domeLocalY - L.handleLen - 0.025 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider(ceilingFlange, { name: 'col_ceiling_mount', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(mainLamp.headOff, { name: 'col_main_lamp_head', type: 'box', parentNode: mainLamp.headOff, layer: 'prop' });
  if (satLamp) {
    addAutoCollider(satLamp.headOff, { name: 'col_satellite_lamp_head', type: 'box', parentNode: satLamp.headOff, layer: 'prop' });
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