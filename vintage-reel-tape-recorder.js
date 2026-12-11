// Asset: vintage_reel_tape_recorder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Upright walnut-and-brushed-aluminum studio reel-to-reel deck with twin spinning NAB reels,
// magnetic tape path, twin backlit VU meters, hinged top splicing tray lid, transport lever, and optional mic kit.

export const meta = {
  id: 'vintage_reel_tape_recorder',
  name: 'Vintage Reel-to-Reel Tape Recorder',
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
  affordances: ['placeable_floor', 'openable_container', 'rotary_mechanism', 'customizable_colorway'],
  sceneTags: ['retro', 'audio', 'tape', 'recorder', 'studio', 'vintage', 'analog'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top recessed splicing and calibration accessory tray',
    top_stack: 'Top center of hinged walnut dust lid for stacking tapes or small studio props',
    slot_1: 'Front auxiliary audio input jack for external studio accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_walnut',
      options: ['studio_walnut', 'broadcast_slate', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.72,
      step: 0.02
    },
    hasStudioMicKit: {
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
      label: 'Studio Walnut Master Deck',
      values: { colorway: 'studio_walnut', accentColor: '', deckWidth: 0.56, hasStudioMicKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Broadcast Unit',
      values: { colorway: 'broadcast_slate', accentColor: '', deckWidth: 0.46, hasStudioMicKit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champagne Console',
      values: { colorway: 'champagne_gold', accentColor: '', deckWidth: 0.70, hasStudioMicKit: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Session Mode',
      values: { colorway: 'broadcast_slate', accentColor: '#00E5FF', deckWidth: 0.58, hasStudioMicKit: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Rack Deck (Open Tray)',
      values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', deckWidth: 0.64, hasStudioMicKit: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_studio_microphone',
    'analog_audio_mixer_console',
    'retro_vinyl_turntable',
    'magnetic_tape_reel_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_walnut', 'broadcast_slate', 'champagne_gold'], 'studio_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.46, 0.72, 0.56);
  const hasStudioMicKit = options.hasStudioMicKit !== undefined ? Boolean(options.hasStudioMicKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasStudioMicKit, openAmount, nightMode, scale: scaleVal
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
    studio_walnut:  { wood: '#8C5832', plate: '#C4CCD4', chassis: '#383E47', chrome: '#DCE4EC', reel: '#C9D2DC', tape: '#2D2622', accent: '#FF3B4E', vuGlow: '#FF9E2C' },
    broadcast_slate:{ wood: '#484E57', plate: '#5C6573', chassis: '#2A2F38', chrome: '#CBD4DF', reel: '#8B96A6', tape: '#242220', accent: '#00E5FF', vuGlow: '#FFB347' },
    champagne_gold: { wood: '#6E4628', plate: '#D4C29A', chassis: '#3B3632', chrome: '#E8DEC8', reel: '#D4A24C', tape: '#332820', accent: '#FF9E2C', vuGlow: '#FFAA33' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_walnut;
  const ledHex = resolveHex(accentColor, pal.accent);
  const vuGlowHex = resolveHex(accentColor, pal.vuGlow);

  const S = scaleVal;
  const deckW = deckWidth * S;
  const deckH = 0.54 * S;
  const deckD = 0.27 * S;
  const footH = 0.028 * S;
  const cheekW = 0.036 * S;
  const innerW = deckW - cheekW * 2;
  const trayH = 0.068 * S;
  const bodyH = deckH - trayH;
  const lidH = 0.030 * S;
  const lidHingeY = footH + deckH;
  const lidHingeZ = -deckD * 0.5;
  const frontZ = deckD * 0.5;
  const plateThick = 0.016 * S;
  const plateFrontZ = frontZ + plateThick;
  const rReel = Math.min(innerW * 0.232, deckH * 0.235);
  const reelSpacingX = innerW * 0.258;
  const reelY = footH + deckH * 0.65;
  const reelZ = plateFrontZ + 0.028 * S;
  const headY = footH + deckH * 0.43;
  const ctrlY = footH + deckH * 0.175;
  const vuW = innerW * 0.255;
  const vuH = deckH * 0.155;
  const rFoot = 0.026 * S;
  const rKnob = 0.022 * S;
  const rRoller = 0.016 * S;
  const rMic = 0.022 * S;

  const L = strictLayout({
    S, deckW, deckH, deckD, footH, cheekW, innerW, trayH, bodyH,
    lidH, lidHingeY, lidHingeZ, frontZ, plateThick, plateFrontZ,
    rReel, reelSpacingX, reelY, reelZ, headY, ctrlY, vuW, vuH,
    rFoot, rKnob, rRoller, rMic, hasStudioMicKit
  });

  const smoothVal = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matWood = makeMat('mat_cabinet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matPlate = makeMat('mat_faceplate_metal', 'metal_hardware', {
    color: pal.plate, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines'
  });
  const matChassis = makeMat('mat_chassis_dark', 'primary_surface', {
    color: pal.chassis, roughness: 0.64, metalness: 0.08, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_chrome_trim', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matReel = makeMat('mat_reel_flange', 'metal_hardware', {
    color: pal.reel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
    color: '#D8EEFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
  });
  const matPilotLed = makeMat('mat_pilot_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVuDecal = makeCanvasDecal('mat_vu_meter_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#FFF2CC');
    grad.addColorStop(1, '#E6C27A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#3A2E22';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    const cx = w * 0.5;
    const cy = h * 1.12;
    const arcR = h * 0.84;

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, arcR, Math.PI * 1.24, Math.PI * 1.62);
    ctx2d.strokeStyle = '#26221E';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, arcR, Math.PI * 1.62, Math.PI * 1.76);
    ctx2d.strokeStyle = '#D92B3A';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    const labels = ['-20', '-10', '-5', '0', '+3'];
    const angles = [1.26, 1.38, 1.50, 1.62, 1.74];
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i < labels.length; i++) {
      const a = Math.PI * angles[i];
      const tx = cx + Math.cos(a) * (arcR - 28);
      const ty = cy + Math.sin(a) * (arcR - 28);
      ctx2d.fillStyle = i >= 3 ? '#C92A38' : '#26221E';
      ctx2d.fillText(labels[i], tx, ty, 64);
    }

    ctx2d.fillStyle = '#26221E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('VU', cx, h * 0.72, 120);

    ctx2d.strokeStyle = '#18181A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 12);
    ctx2d.lineTo(cx + Math.cos(Math.PI * 1.56) * (arcR + 10), cy + Math.sin(Math.PI * 1.56) * (arcR + 10));
    ctx2d.stroke();
  }, {
    width: 512, height: 256, roughness: 0.34, metalness: 0.04, transparent: false,
    emissive: vuGlowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: vuGlowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: vuGlowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_brand_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2EDE0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('REEL-MASTER 770', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.30, transparent: false });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4B0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STEREO TAPE DECK · 240V 50Hz', w * 0.5, h * 0.42, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('LINE IN · LINE OUT · MIC · GND', w * 0.5, h * 0.74, w - 28);
  }, { width: 320, height: 96, roughness: 0.42, metalness: 0.20, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_walnut;
    const lHex = rHex(applied.accentColor, p.accent);
    const vHex = rHex(applied.accentColor, p.vuGlow);
    if (matByName.mat_cabinet_wood) matByName.mat_cabinet_wood.color.set(p.wood);
    if (matByName.mat_faceplate_metal) matByName.mat_faceplate_metal.color.set(p.plate);
    if (matByName.mat_chassis_dark) matByName.mat_chassis_dark.color.set(p.chassis);
    if (matByName.mat_chrome_trim) matByName.mat_chrome_trim.color.set(p.chrome);
    if (matByName.mat_reel_flange) matByName.mat_reel_flange.color.set(p.reel);
    if (matByName.mat_rubber_tape) matByName.mat_rubber_tape.color.set(p.tape);
    if (matByName.mat_pilot_led) {
      matByName.mat_pilot_led.color.set(lHex);
      setDayEmissive(matByName.mat_pilot_led, lHex, 0.24);
      setNightEmissive(matByName.mat_pilot_led, lHex, 1.45);
    }
    if (matByName.mat_vu_meter_decal) {
      setDayEmissive(matByName.mat_vu_meter_decal, vHex, 0.16);
      setNightEmissive(matByName.mat_vu_meter_decal, vHex, 1.15);
    }
  });

  // 1. Primary Cabinet Chassis, Recessed Top Accessory Tray, Wood Side Cheeks & Feet
  const mainBodyGeo = makeRoundedBox(L.innerW, L.bodyH, L.deckD, 0.012 * S, 2, smoothVal);
  const mainBody = markNamedPart(makeMesh('recorder_chassis', mainBodyGeo, matChassis));
  mainBody.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(mainBody);
  mainBodyGeo.dispose();

  const trayGeo = makeRecessedPanel(L.innerW - 0.008 * S, L.trayH, L.deckD - 0.012 * S, 0.024 * S, L.trayH * 0.72, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('recorder_top_tray', trayGeo, matChassis));
  trayMesh.position.set(0, L.footH + L.bodyH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.deckH + 0.010 * S, L.deckD + 0.018 * S, 0.014 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`cabinet_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.innerW * 0.5 + L.cheekW * 0.5), L.footH + L.deckH * 0.5 + 0.003 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.86, L.footH * 0.85], [L.rFoot * 0.82, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  const footTrimGeo = new THREE.CylinderGeometry(L.rFoot * 0.98, L.rFoot * 0.98, L.footH * 0.24, 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.deckW * 0.5 - L.rFoot * 1.45);
      const fz = sz * (L.deckD * 0.5 - L.rFoot * 1.45);
      const foot = makeMesh(`isolation_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footTrimGeo, matBrass);
      ring.position.set(fx, L.footH * 0.45, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footTrimGeo.dispose();

  // Interior accessories inside top tray (splicing tape roll + calibration screwdriver)
  const spliceRollGeo = new THREE.TorusGeometry(0.032 * S, 0.011 * S, 8, 16);
  const spliceRoll = makeMesh('tray_splicing_tape', spliceRollGeo, matBrass);
  spliceRoll.rotation.x = Math.PI * 0.5;
  spliceRoll.position.set(-L.innerW * 0.22, L.footH + L.bodyH + L.trayH * 0.42, 0.01 * S);
  animGroup.add(spliceRoll);
  spliceRollGeo.dispose();

  const driverHandleGeo = makeRoundedBox(0.085 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const driverHandle = makeMesh('tray_cal_tool', driverHandleGeo, matWood);
  driverHandle.position.set(L.innerW * 0.16, L.footH + L.bodyH + L.trayH * 0.38, -0.01 * S);
  driverHandle.rotation.y = 0.22;
  animGroup.add(driverHandle);
  driverHandleGeo.dispose();

  // 2. Hinged Top Dust Lid (hinge_mechanism contract: lid_pivot at upper-rear rim Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.006 * S, L.lidH, L.deckD - 0.006 * S, 0.009 * S, 2, smoothVal));
  const lidMesh = markNamedPart(makeMesh('recorder_top_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.deckD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.036 * S, 0.009 * S, L.deckD - 0.042 * S, 0.004 * S, 1, 2.4));
  const lidTrim = makeMesh('lid_top_inlay', lidTrimGeo, matPlate);
  lidTrim.position.set(0, L.lidH + 0.002 * S, L.deckD * 0.5);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const hingeGeo = makeLatheProfile([[0, -0.022 * S], [0.010 * S, -0.022 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]], 10);
  for (const sx of [-1, 1]) {
    const hMesh = makeMesh(`lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matChrome);
    hMesh.rotation.z = Math.PI * 0.5;
    hMesh.position.set(sx * L.innerW * 0.34, 0.002 * S, 0.008 * S);
    lidOffset.add(hMesh);
  }
  hingeGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const lidClasp = makeMesh('lid_front_clasp', claspGeo, matBrass);
  lidClasp.position.set(0, L.lidH * 0.45, L.deckD + 0.002 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  // 3. Front Upper Brushed Metal Transport Plate & Lower Control Panel
  const upperPlateH = L.bodyH * 0.62;
  const upperPlateY = L.footH + L.bodyH - upperPlateH * 0.5 - 0.008 * S;
  const upperPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.014 * S, upperPlateH, L.plateThick, 0.006 * S, 1, 2.5));
  const upperPlate = markNamedPart(makeMesh('transport_faceplate', upperPlateGeo, matPlate));
  upperPlate.position.set(0, upperPlateY, L.frontZ + L.plateThick * 0.5);
  animGroup.add(upperPlate);
  upperPlateGeo.dispose();

  const lowerPlateH = L.bodyH * 0.34;
  const lowerPlateY = L.footH + lowerPlateH * 0.5 + 0.010 * S;
  const lowerPlateGeo = makeRoundedBox(L.innerW - 0.014 * S, lowerPlateH, L.plateThick, 0.006 * S, 1, 2.5);
  const lowerPlate = markNamedPart(makeMesh('control_faceplate', lowerPlateGeo, matChassis));
  lowerPlate.position.set(0, lowerPlateY, L.frontZ + L.plateThick * 0.5);
  animGroup.add(lowerPlate);
  lowerPlateGeo.dispose();

  const divBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, 0.012 * S, L.plateThick + 0.008 * S, 0.003 * S, 1, 2.6));
  const divBar = makeMesh('faceplate_divider_bar', divBarGeo, matChrome);
  divBar.position.set(0, L.footH + lowerPlateH + 0.016 * S, L.frontZ + L.plateThick * 0.5 + 0.002 * S);
  animGroup.add(divBar);
  divBarGeo.dispose();

  // 4. Twin Spinning 3-Window Metallic NAB Tape Reels (reel_l_pivot & reel_r_pivot)
  const flangePts = [];
  const flangeSegs = 28;
  for (let i = 0; i < flangeSegs; i++) {
    const a = (i / flangeSegs) * Math.PI * 2;
    flangePts.push([Math.cos(a) * L.rReel, Math.sin(a) * L.rReel]);
  }
  const flangeHoles = [];
  for (let h = 0; h < 3; h++) {
    const a0 = (h * 2 * Math.PI) / 3 + 0.26;
    const a1 = a0 + 1.18;
    const rIn = L.rReel * 0.38;
    const rOut = L.rReel * 0.80;
    const hole = [];
    const steps = 6;
    for (let s = 0; s <= steps; s++) {
      const a = a0 + ((a1 - a0) * s) / steps;
      hole.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
    }
    for (let s = steps; s >= 0; s--) {
      const a = a0 + ((a1 - a0) * s) / steps;
      hole.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
    }
    flangeHoles.push(hole);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.004 * S, 0.0015 * S, {
    axis: 'z', bevelSegments: 1, holes: flangeHoles
  }));
  const spindleGeo = makeLatheProfile([
    [0, 0], [L.rReel * 0.24, 0], [L.rReel * 0.24, 0.012 * S],
    [L.rReel * 0.16, 0.016 * S], [L.rReel * 0.14, 0.032 * S], [0, 0.034 * S]
  ], 16);
  const nabCapGeo = makeLatheProfile([
    [0, 0], [L.rReel * 0.26, 0], [L.rReel * 0.26, 0.014 * S],
    [L.rReel * 0.18, 0.022 * S], [L.rReel * 0.12, 0.026 * S], [0, 0.026 * S]
  ], 16);

  const rTapeL = L.rReel * 0.78;
  const rTapeR = L.rReel * 0.56;
  const reelConfigs = [
    { tag: 'l', x: L.reelSpacingX, rTape: rTapeL, spinDir: 1 },
    { tag: 'r', x: -L.reelSpacingX, rTape: rTapeR, spinDir: 1 }
  ];

  for (const rc of reelConfigs) {
    const baseMount = makeMesh(`spindle_base_${rc.tag}`, spindleGeo, matChrome);
    baseMount.rotation.x = Math.PI * 0.5;
    baseMount.position.set(rc.x, L.reelY, L.plateFrontZ - 0.004 * S);
    animGroup.add(baseMount);

    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${rc.tag}_pivot`, animGroup, [rc.x, L.reelY, L.reelZ], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 24 * rc.spinDir, spinAxis: 'z' }
    }));

    const backFlange = makeMesh(`reel_${rc.tag}_back_flange`, flangeGeo, matReel);
    backFlange.position.set(0, 0, -0.008 * S);
    reelPivot.add(backFlange);

    const tapePackGeo = new THREE.CylinderGeometry(rc.rTape, rc.rTape, 0.011 * S, 24);
    const tapePack = makeMesh(`reel_${rc.tag}_tape_pack`, tapePackGeo, matRubber);
    tapePack.rotation.x = Math.PI * 0.5;
    tapePack.position.set(0, 0, 0);
    reelPivot.add(tapePack);
    tapePackGeo.dispose();

    const frontFlange = makeMesh(`reel_${rc.tag}_front_flange`, flangeGeo, matReel);
    frontFlange.position.set(0, 0, 0.008 * S);
    reelPivot.add(frontFlange);

    const nabCap = makeMesh(`reel_${rc.tag}_nab_hub`, nabCapGeo, matChrome);
    nabCap.rotation.x = Math.PI * 0.5;
    nabCap.position.set(0, 0, 0.006 * S);
    reelPivot.add(nabCap);
  }
  flangeGeo.dispose();
  spindleGeo.dispose();
  nabCapGeo.dispose();

  // 5. Magnetic Head Block, Tension Rollers, Capstan & Continuous Tape Ribbon
  const headCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.34, 0.072 * S, 0.044 * S, 0.010 * S, 2, 2.4));
  const headCover = markNamedPart(makeMesh('magnetic_head_block', headCoverGeo, matChrome));
  headCover.position.set(0, L.headY, L.plateFrontZ + 0.018 * S);
  animGroup.add(headCover);
  headCoverGeo.dispose();

  mountSurfaceDecal('head_brand_badge', headCover, matBrandDecal, [L.innerW * 0.28, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rollerGeo = makeLatheProfile([
    [0, 0], [L.rRoller * 1.15, 0], [L.rRoller * 1.15, 0.006 * S],
    [L.rRoller * 0.85, 0.008 * S], [L.rRoller * 0.85, 0.026 * S],
    [L.rRoller * 1.15, 0.028 * S], [L.rRoller * 1.15, 0.034 * S], [0, 0.034 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const roller = makeMesh(`tension_roller_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matChrome);
    roller.rotation.x = Math.PI * 0.5;
    roller.position.set(sx * L.reelSpacingX * 0.84, L.headY + 0.008 * S, L.plateFrontZ - 0.003 * S);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  const pinchGeo = new THREE.CylinderGeometry(L.rRoller * 1.05, L.rRoller * 1.05, 0.024 * S, 16);
  const pinchRoller = makeMesh('rubber_pinch_roller', pinchGeo, matRubber);
  pinchRoller.rotation.x = Math.PI * 0.5;
  pinchRoller.position.set(-L.innerW * 0.23, L.headY - 0.012 * S, L.plateFrontZ + 0.014 * S);
  animGroup.add(pinchRoller);
  pinchGeo.dispose();

  const capstanGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.034 * S, 10);
  const capstan = makeMesh('chrome_capstan_shaft', capstanGeo, matChrome);
  capstan.rotation.x = Math.PI * 0.5;
  capstan.position.set(-L.innerW * 0.20, L.headY + 0.006 * S, L.plateFrontZ + 0.014 * S);
  animGroup.add(capstan);
  capstanGeo.dispose();

  const tapePathPts = [
    [L.reelSpacingX + rTapeL * 0.88, L.reelY - rTapeL * 0.38, L.reelZ],
    [L.reelSpacingX * 0.84, L.headY + 0.008 * S, L.reelZ],
    [L.innerW * 0.16, L.headY - 0.028 * S, L.reelZ],
    [0, L.headY - 0.032 * S, L.reelZ],
    [-L.innerW * 0.16, L.headY - 0.028 * S, L.reelZ],
    [-L.reelSpacingX * 0.84, L.headY + 0.008 * S, L.reelZ],
    [-L.reelSpacingX - rTapeR * 0.88, L.reelY - rTapeR * 0.38, L.reelZ]
  ];
  const tapeRibbonGeo = makeTaperedTube(tapePathPts, 0.0055 * S, 24, 6, {
    profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
  });
  const tapeRibbon = makeMesh('magnetic_tape_ribbon', tapeRibbonGeo, matRubber);
  animGroup.add(tapeRibbon);
  tapeRibbonGeo.dispose();

  // 6. Twin Recessed Backlit VU Meters, Piano Keys, Articulated Lever, Knobs & Pilot LED
  const vuHousingGeo = makeRecessedPanel(L.vuW, L.vuH, 0.024 * S, 0.009 * S, 0.015 * S, 0.004 * S, { upAxis: '+z' });
  const vuGlassGeo = makeRoundedBox(L.vuW - 0.016 * S, L.vuH - 0.016 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const vx = sx * (L.vuW * 0.56);
    const vy = L.ctrlY + L.vuH * 0.30;
    const vuBox = markNamedPart(makeMesh(`vu_meter_${tag}`, vuHousingGeo, matChrome));
    vuBox.position.set(vx, vy, L.plateFrontZ + 0.008 * S);
    animGroup.add(vuBox);

    mountSurfaceDecal(`vu_dial_${tag}`, vuBox, matVuDecal, [L.vuW - 0.020 * S, L.vuH - 0.020 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.014 * S,
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const vuGlass = makeMesh(`vu_glass_${tag}`, vuGlassGeo, matGlass, false);
    vuGlass.position.set(vx, vy, L.plateFrontZ + 0.019 * S);
    animGroup.add(vuGlass);
  }
  vuHousingGeo.dispose();
  vuGlassGeo.dispose();

  // 5 Piano-Key Transport Buttons
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  for (let k = 0; k < 5; k++) {
    const kx = -L.innerW * 0.30 + k * 0.038 * S;
    const isRec = k === 4;
    const keyMesh = makeMesh(`transport_key_${k + 1}`, keyGeo, isRec ? matPilotLed : matPlate);
    keyMesh.position.set(kx, L.ctrlY - L.vuH * 0.52, L.plateFrontZ + 0.008 * S);
    keyMesh.rotation.x = 0.14;
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // Articulated Transport Speed/Mode Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.innerW * 0.37, L.ctrlY + 0.016 * S, L.plateFrontZ + 0.004 * S], {
    role: 'transport_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const leverCollarGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.013 * S, 0.012 * S], [0, 0.012 * S]], 12);
  const leverCollar = makeMesh('lever_collar', leverCollarGeo, matChrome);
  leverCollar.rotation.x = Math.PI * 0.5;
  leverCollar.position.set(0, 0, -0.004 * S);
  leverPivot.add(leverCollar);
  leverCollarGeo.dispose();

  const leverStemGeo = new THREE.CylinderGeometry(0.005 * S, 0.006 * S, 0.044 * S, 10);
  const leverStem = makeMesh('lever_stem', leverStemGeo, matChrome);
  leverStem.rotation.x = Math.PI * 0.5;
  leverStem.position.set(0, 0, 0.022 * S);
  leverPivot.add(leverStem);
  leverStemGeo.dispose();

  const leverTip = makeMesh('lever_tip_knob', new THREE.SphereGeometry(0.013 * S, 12, 10), matBrass);
  leverTip.position.set(0, 0, 0.044 * S);
  leverPivot.add(leverTip);

  // 3 Knurled Rotary Control Knobs
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.12, 0.008 * S],
    [L.rKnob * 0.88, 0.010 * S], [L.rKnob * 0.82, 0.026 * S], [0, 0.028 * S]
  ], 16);
  const ptrGeo = makeRoundedBox(0.004 * S, L.rKnob * 0.65, 0.005 * S, 0.001 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const kx = L.innerW * 0.06 + i * (L.rKnob * 2.85);
    const ky = L.ctrlY - L.vuH * 0.52;
    const knob = makeMesh(`rotary_knob_${i + 1}`, knobGeo, matChrome);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, ky, L.plateFrontZ - 0.003 * S);
    animGroup.add(knob);

    const ptr = makeMesh(`knob_pointer_${i + 1}`, ptrGeo, matRubber);
    ptr.position.set(kx, ky + L.rKnob * 0.25, L.plateFrontZ + 0.024 * S);
    animGroup.add(ptr);
  }
  knobGeo.dispose();
  ptrGeo.dispose();

  // Glowing REC Pilot Lamp Jewel
  const pilotBezelGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.011 * S, 0.010 * S], [0, 0.010 * S]], 12);
  const pilotBezel = makeMesh('rec_pilot_bezel', pilotBezelGeo, matChrome);
  pilotBezel.rotation.x = Math.PI * 0.5;
  pilotBezel.position.set(-L.innerW * 0.37, L.ctrlY + 0.016 * S, L.plateFrontZ - 0.002 * S);
  animGroup.add(pilotBezel);
  pilotBezelGeo.dispose();

  const pilotGem = makeMesh('rec_pilot_led', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 1))), matPilotLed, false);
  pilotGem.position.set(-L.innerW * 0.37, L.ctrlY + 0.016 * S, L.plateFrontZ + 0.010 * S);
  animGroup.add(pilotGem);

  // 7. Back-3/4 Polish: Recessed Rear Service Bay, Cooling Louvers, Audio Jacks & Spec Plate
  const rearBayGeo = makeRecessedPanel(L.innerW * 0.84, L.bodyH * 0.78, 0.026 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_service_bay', rearBayGeo, matChassis));
  rearBay.position.set(0, L.footH + L.bodyH * 0.50, -L.frontZ - 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.innerW * 0.68, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let lv = 0; lv < 5; lv++) {
    const louver = makeMesh(`rear_louver_${lv + 1}`, louverGeo, matPlate);
    louver.position.set(0, L.footH + L.bodyH * 0.74 - lv * 0.024 * S, -L.frontZ - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const jackGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]], 12);
  for (let j = 0; j < 4; j++) {
    const jx = -L.innerW * 0.24 + j * (L.innerW * 0.16);
    const jack = makeMesh(`rear_audio_jack_${j + 1}`, jackGeo, j < 2 ? matBrass : matChrome);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.footH + L.bodyH * 0.28, -L.frontZ - 0.004 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', rearBay, matRearPlateDecal, [L.innerW * 0.54, 0.068 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    insideRecess: true,
    recessDepth: 0.015 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 8. Optional Structure Knob: Side-Mounted Vintage Dynamic Microphone Kit & Chrome Carry Rail
  if (L.hasStudioMicKit) {
    const sideX = -(L.innerW * 0.5 + L.cheekW);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.036 * S, 0.006 * S, 1, 2.4));
    const micClip = makeMesh('side_mic_holster', clipGeo, matChrome);
    micClip.position.set(sideX - 0.008 * S, L.footH + L.bodyH * 0.56, 0.02 * S);
    animGroup.add(micClip);
    clipGeo.dispose();

    const micX = sideX - 0.034 * S;
    const micBaseY = L.footH + L.bodyH * 0.36;
    const micBodyGeo = makeLatheProfile([
      [0, 0], [L.rMic * 0.55, 0], [L.rMic * 0.65, 0.095 * S],
      [L.rMic * 0.92, 0.145 * S], [L.rMic * 1.15, 0.168 * S],
      [L.rMic * 1.12, 0.195 * S], [L.rMic * 0.72, 0.215 * S], [0, 0.220 * S]
    ], 16);
    const micBody = markNamedPart(makeMesh('vintage_studio_mic', micBodyGeo, matChrome));
    micBody.position.set(micX, micBaseY, 0.02 * S);
    animGroup.add(micBody);
    micBodyGeo.dispose();

    const micBandGeo = new THREE.CylinderGeometry(L.rMic * 1.18, L.rMic * 1.18, 0.014 * S, 16);
    const micBand = makeMesh('mic_grille_band', micBandGeo, matBrass);
    micBand.position.set(micX, micBaseY + 0.168 * S, 0.02 * S);
    animGroup.add(micBand);
    micBandGeo.dispose();

    const cablePts = [
      [micX, micBaseY + 0.006 * S, 0.02 * S],
      [micX - 0.012 * S, L.footH + 0.08 * S, 0.04 * S],
      [sideX - 0.010 * S, L.footH + 0.05 * S, L.frontZ + 0.022 * S],
      [-L.innerW * 0.37, L.ctrlY - L.vuH * 0.52, L.plateFrontZ + 0.032 * S],
      [-L.innerW * 0.37, L.ctrlY - L.vuH * 0.52, L.plateFrontZ - 0.002 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0065 * S, 20, 8, { profile: 'round' });
    const micCable = makeMesh('mic_audio_cable', cableGeo, matRubber);
    animGroup.add(micCable);
    cableGeo.dispose();

    const plugGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.026 * S, 10);
    const micPlug = makeMesh('mic_jack_plug', plugGeo, matBrass);
    micPlug.rotation.x = Math.PI * 0.5;
    micPlug.position.set(-L.innerW * 0.37, L.ctrlY - L.vuH * 0.52, L.plateFrontZ + 0.012 * S);
    animGroup.add(micPlug);
    plugGeo.dispose();

    // Right-side chrome carry handle rail for studio portability & balanced silhouette
    const railX = L.innerW * 0.5 + L.cheekW;
    const handleTopY = L.footH + L.bodyH * 0.72;
    const handleBotY = L.footH + L.bodyH * 0.34;
    makeStrutBetween('side_handle_post_top', [railX - 0.012 * S, handleTopY, 0], [railX + 0.032 * S, handleTopY, 0], 0.008 * S, matChrome, { parent: animGroup });
    makeStrutBetween('side_handle_post_bot', [railX - 0.012 * S, handleBotY, 0], [railX + 0.032 * S, handleBotY, 0], 0.008 * S, matChrome, { parent: animGroup });
    makeStrutBetween('side_handle_grip', [railX + 0.032 * S, handleBotY - 0.006 * S, 0], [railX + 0.032 * S, handleTopY + 0.006 * S, 0], 0.011 * S, matRubber, { parent: animGroup });
  }

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH + L.trayH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, L.deckD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.37, L.ctrlY - L.vuH * 0.52, L.plateFrontZ + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_recorder_body',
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