// Asset: paparazzi_camera_tripod | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Paparazzi DSLR + Telephoto Lens + Speedlight Flash on Articulated 3-Stage Tripod
export const meta = {
  id: 'paparazzi_camera_tripod',
  name: 'Paparazzi Camera Tripod',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'pan_tilt_head', 'night_flash_emissive', 'customizable_colorway'],
  sceneTags: ['paparazzi', 'camera', 'tripod', 'press', 'photography', 'telephoto', 'flash', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Camera hot-shoe top mount for external mics, monitors, or auxiliary lights',
    interior_socket: 'Center column counterweight hook for hanging camera bags or ballast weights',
    slot_1: 'Front lens and flash muzzle anchor for camera flash burst VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'press_matte',
      options: ['press_matte', 'vintage_chrome', 'studio_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 1.90,
      step: 0.05
    },
    hasTelephotoAndFlash: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Press Telephoto Rig',
      values: { colorway: 'press_matte', accentColor: '', tripodHeight: 1.55, hasTelephotoAndFlash: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vintage Prime',
      values: { colorway: 'vintage_chrome', accentColor: '', tripodHeight: 1.15, hasTelephotoAndFlash: false, tiltAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Carbon Red-Carpet Rig',
      values: { colorway: 'studio_carbon', accentColor: '', tripodHeight: 1.90, hasTelephotoAndFlash: true, tiltAmount: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Flash Paparazzi',
      values: { colorway: 'press_matte', accentColor: '#FF3B6B', tripodHeight: 1.60, hasTelephotoAndFlash: true, tiltAmount: -0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Chrome Street Rig',
      values: { colorway: 'vintage_chrome', accentColor: '#00E5FF', tripodHeight: 1.40, hasTelephotoAndFlash: false, tiltAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'press_studio_softbox_lamp',
    'hard_shell_camera_case',
    'velvet_rope_stanchion',
    'retro_camcorder_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['press_matte', 'vintage_chrome', 'studio_carbon'], 'press_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 1.15, 1.90, 1.55);
  const hasTelephotoAndFlash = options.hasTelephotoAndFlash !== undefined ? Boolean(options.hasTelephotoAndFlash) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasTelephotoAndFlash, tiltAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    press_matte:    { body: '#2C313A', leg: '#3B424E', trim: '#B8C4D0', tele: '#EAEFF5', grip: '#1F2329', accent: '#E03C31', led: '#FF3B6B', flash: '#E8F7FF' },
    vintage_chrome: { body: '#C6CED8', leg: '#48505C', trim: '#D4A24C', tele: '#303640', grip: '#3A2A20', accent: '#D4A24C', led: '#FF9E2C', flash: '#FFF2D6' },
    studio_carbon:  { body: '#252A33', leg: '#2D3440', trim: '#8F9AA8', tele: '#3A414E', grip: '#1D2127', accent: '#2F6FD6', led: '#00E5FF', flash: '#D6F5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.press_matte;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = tripodHeight * S;
  const footH = 0.042 * S;
  const crownY = totalH - 0.34 * S;
  const spreaderY = crownY * 0.48;
  const footSpreadR = (0.34 + (tripodHeight - 1.15) * 0.16) * S;
  const crownR = 0.072 * S;
  const colTopY = crownY + 0.16 * S;
  const colBotY = spreaderY - 0.10 * S;
  const headBaseY = colTopY + 0.015 * S;
  const tiltPivotLocalY = 0.088 * S;
  const camW = 0.195 * S;
  const camH = 0.165 * S;
  const camD = 0.112 * S;
  const camCenterY = 0.036 * S + camH * 0.5;
  const lensZBase = camD * 0.5 - 0.008 * S;
  const teleLen = hasTelephotoAndFlash ? 0.36 * S : 0.105 * S;
  const rLegTop = 0.020 * S;
  const rLegMid = 0.015 * S;
  const rLegBot = 0.011 * S;
  const rCol = 0.021 * S;
  const rLensMount = 0.044 * S;
  const rTeleFront = hasTelephotoAndFlash ? 0.068 * S : 0.042 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, footH, crownY, spreaderY, footSpreadR, crownR,
    colTopY, colBotY, headBaseY, tiltPivotLocalY,
    camW, camH, camD, camCenterY, lensZBase, teleLen,
    rLegTop, rLegMid, rLegBot, rCol, rLensMount, rTeleFront,
    hasTelephotoAndFlash
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.14,
    microTexture: true, microKind: colorway === 'studio_carbon' ? 'carbon_weave' : 'panel_lines'
  });
  const matLeg = makeMat('mat_tripod_leg', 'metal_hardware', {
    color: pal.leg, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: colorway === 'studio_carbon' ? 'carbon_weave' : 'metal'
  });
  const matTrim = makeMat('mat_hardware_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTele = makeMat('mat_tele_barrel', 'secondary_trim', {
    color: pal.tele, roughness: 0.42, metalness: 0.08
  });
  const matGrip = makeMat('mat_rubber_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_accent_ring', 'secondary_trim', {
    color: accentHex, roughness: 0.34, metalness: 0.22
  });
  const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
    color: '#1A3A5C', roughness: 0.08, metalness: 0.35,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  const matOpticCore = makeMat('mat_optic_core', 'metal_hardware', {
    color: '#0E1C2E', roughness: 0.12, metalness: 0.48, hdrMetalness: 0.85
  });
  const matTallyLed = makeMat('mat_tally_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlashTube = makeMat('mat_flash_tube', 'emissive_core', {
    color: pal.flash, roughness: 0.14, metalness: 0.08,
    emissive: pal.flash, emissiveIntensity: nightMode ? 1.80 : 0.12,
    dayEmissive: pal.flash, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.flash, nightEmissiveIntensity: 1.80
  });
  const matPressLanyard = makeMat('mat_press_lanyard', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });

  const matLcdDecal = makeCanvasDecal('mat_cam_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(w / 3, 18); ctx2d.lineTo(w / 3, h - 18);
    ctx2d.moveTo((w * 2) / 3, 18); ctx2d.lineTo((w * 2) / 3, h - 18);
    ctx2d.moveTo(18, h / 3); ctx2d.lineTo(w - 18, h / 3);
    ctx2d.moveTo(18, (h * 2) / 3); ctx2d.lineTo(w - 18, (h * 2) / 3);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#22C55E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.42, h * 0.38, w * 0.16, h * 0.24);
    ctx2d.fillStyle = '#EF4444';
    ctx2d.beginPath();
    ctx2d.arc(42, 38, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('REC', 62, 46, 80);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('1/2000  F2.8  ISO3200', 24, h - 28, w - 48);
  }, {
    width: 320, height: 224, roughness: 0.14, metalness: 0.08,
    transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.18,
    nightEmissive: '#7DD3FC', nightEmissiveIntensity: 0.85
  });

  const matTopLcdDecal = makeCanvasDecal('mat_top_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6EE7B7';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#A7F3D0';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('RAW [842]', 16, 46, w - 32);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('AF-C  BURST', 16, 84, w - 32);
  }, {
    width: 192, height: 112, roughness: 0.18, metalness: 0.06,
    transparent: false,
    dayEmissive: '#34D399', dayEmissiveIntensity: 0.10,
    nightEmissive: '#6EE7B7', nightEmissiveIntensity: 0.72
  });

  const matPressDecal = makeCanvasDecal('mat_press_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRESS', w * 0.5, 42, w - 24);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(28, 76, 68, 82);
    ctx2d.fillStyle = '#64748B';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('VIP PASS', 110, 108, w - 126);
    ctx2d.fillText('#047-A', 110, 142, w - 126);
    ctx2d.fillStyle = '#0F172A';
    for (let i = 0; i < 14; i++) {
      ctx2d.fillRect(28 + i * 14, 176, (i % 3 === 0 ? 8 : 4), 28);
    }
  }, { width: 256, height: 224, roughness: 0.42, metalness: 0.04, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.press_matte;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_tripod_leg) matByName.mat_tripod_leg.color.set(p.leg);
    if (matByName.mat_hardware_trim) matByName.mat_hardware_trim.color.set(p.trim);
    if (matByName.mat_tele_barrel) matByName.mat_tele_barrel.color.set(p.tele);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.grip);
    if (matByName.mat_accent_ring) matByName.mat_accent_ring.color.set(aHex);
    if (matByName.mat_tally_led) {
      matByName.mat_tally_led.color.set(lHex);
      setDayEmissive(matByName.mat_tally_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tally_led, lHex, 1.55);
    }
    if (matByName.mat_flash_tube) {
      matByName.mat_flash_tube.color.set(p.flash);
      setDayEmissive(matByName.mat_flash_tube, p.flash, 0.12);
      setNightEmissive(matByName.mat_flash_tube, p.flash, 1.80);
    }
    if (matByName.mat_cam_lcd_decal) {
      setDayEmissive(matByName.mat_cam_lcd_decal, '#38BDF8', 0.18);
      setNightEmissive(matByName.mat_cam_lcd_decal, '#7DD3FC', 0.85);
    }
    if (matByName.mat_top_lcd_decal) {
      setDayEmissive(matByName.mat_top_lcd_decal, '#34D399', 0.10);
      setNightEmissive(matByName.mat_top_lcd_decal, '#6EE7B7', 0.72);
    }
  });

  // ---- 1. TRIPOD SPIDER CROWN, CENTER COLUMN & 3 TELESCOPING LEGS ----
  const crownPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const lobe = 0.78 + 0.24 * Math.cos(3 * (a - Math.PI / 6));
    crownPts.push([Math.cos(a) * L.crownR * lobe, Math.sin(a) * L.crownR * lobe]);
  }
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.056 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const crownMesh = markNamedPart(makeMesh('tripod_spider_crown', crownGeo, matLeg));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, L.colBotY],
    [L.rCol * 0.75, L.colBotY],
    [L.rCol * 0.92, L.colBotY + 0.018 * S],
    [L.rCol, L.colBotY + 0.025 * S],
    [L.rCol, L.colTopY - 0.018 * S],
    [L.rCol * 1.38, L.colTopY - 0.012 * S],
    [L.rCol * 1.42, L.colTopY],
    [0, L.colTopY]
  ], 18);
  const colMesh = markNamedPart(makeMesh('tripod_center_column', colGeo, matLeg));
  animGroup.add(colMesh);
  colGeo.dispose();

  const colCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCol * 1.48, 0], [L.rCol * 1.56, 0.012 * S],
    [L.rCol * 1.56, 0.036 * S], [L.rCol * 1.35, 0.044 * S], [0, 0.044 * S]
  ], 16));
  const colCollar = makeMesh('tripod_column_collar', colCollarGeo, matGrip);
  colCollar.position.set(0, L.crownY + 0.028 * S, 0);
  animGroup.add(colCollar);
  colCollarGeo.dispose();

  const hookGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 14, Math.PI * 1.45);
  const hookMesh = makeMesh('tripod_ballast_hook', hookGeo, matTrim);
  hookMesh.position.set(0, L.colBotY - 0.016 * S, 0);
  hookMesh.rotation.z = Math.PI * 0.78;
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const spreaderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCol * 1.55, 0], [L.rCol * 1.70, 0.014 * S],
    [L.rCol * 1.70, 0.042 * S], [L.rCol * 1.48, 0.052 * S], [0, 0.052 * S]
  ], 18));
  const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderGeo, matLeg));
  spreaderHub.position.set(0, L.spreaderY - 0.026 * S, 0);
  animGroup.add(spreaderHub);
  spreaderGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, 0.012 * S],
    [0.022 * S, 0.026 * S],
    [L.rLegBot * 1.25, L.footH],
    [0, L.footH]
  ], 14);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.044 * S, 0.008 * S, 2, smooth));
  const flipLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.044 * S, 0.008 * S, 1, 2.4));
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.046 * S, 8);

  const legAngles = [Math.PI / 3, -Math.PI / 3, Math.PI];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const dirX = Math.sin(ang);
    const dirZ = Math.cos(ang);
    const pTop = [dirX * L.crownR * 0.88, L.crownY, dirZ * L.crownR * 0.88];
    const pBot = [dirX * L.footSpreadR, L.footH * 0.65, dirZ * L.footSpreadR];

    const lerpPt = (t) => [
      pTop[0] + (pBot[0] - pTop[0]) * t,
      pTop[1] + (pBot[1] - pTop[1]) * t,
      pTop[2] + (pBot[2] - pTop[2]) * t
    ];
    const pStage1 = lerpPt(0.42);
    const pStage2 = lerpPt(0.74);
    const pSpread = lerpPt(0.52);

    const knuckle = makeMesh(`tripod_leg_knuckle_${i + 1}`, knuckleGeo, matLeg);
    knuckle.position.set(pTop[0], pTop[1], pTop[2]);
    knuckle.rotation.y = ang;
    animGroup.add(knuckle);

    const bolt = makeMesh(`tripod_leg_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(pTop[0], pTop[1], pTop[2]);
    bolt.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(bolt);

    makeStrutBetween(`tripod_leg_upper_${i + 1}`, pTop, pStage1, [L.rLegTop, L.rLegTop * 0.94], matLeg, {
      embed: 0.018 * S, radialSeg: 12, parent: animGroup
    });
    makeStrutBetween(`tripod_leg_mid_${i + 1}`, pStage1, pStage2, [L.rLegMid, L.rLegMid * 0.94], matLeg, {
      embed: 0.018 * S, radialSeg: 12, parent: animGroup
    });
    makeStrutBetween(`tripod_leg_lower_${i + 1}`, pStage2, pBot, [L.rLegBot, L.rLegBot * 0.94], matTrim, {
      embed: 0.018 * S, radialSeg: 10, parent: animGroup
    });

    for (const [cIdx, pt] of [[1, pStage1], [2, pStage2]]) {
      const clampMesh = makeMesh(`tripod_leg_clamp_${i + 1}_${cIdx}`, clampGeo, matGrip);
      clampMesh.position.set(pt[0], pt[1], pt[2]);
      clampMesh.rotation.y = ang;
      animGroup.add(clampMesh);

      const lever = makeMesh(`tripod_leg_flip_${i + 1}_${cIdx}`, flipLeverGeo, matAccent);
      lever.position.set(pt[0] + dirX * 0.022 * S, pt[1], pt[2] + dirZ * 0.022 * S);
      lever.rotation.y = ang;
      animGroup.add(lever);
    }

    makeStrutBetween(`tripod_spreader_arm_${i + 1}`, [dirX * L.rCol * 1.35, L.spreaderY, dirZ * L.rCol * 1.35], pSpread, 0.0085 * S, matTrim, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });

    const footPad = makeMesh(`tripod_foot_pad_${i + 1}`, footPadGeo, matGrip);
    footPad.position.set(dirX * L.footSpreadR, 0, dirZ * L.footSpreadR);
    animGroup.add(footPad);
  }
  footPadGeo.dispose(); clampGeo.dispose(); flipLeverGeo.dispose(); knuckleGeo.dispose(); boltGeo.dispose();

  // ---- 2. ARTICULATED PAN-TILT FLUID HEAD ----
  const headPanPivot = markNamedPart(mountPivotAtLocal('head_pan_pivot', animGroup, [0, L.headBaseY, 0], {
    role: 'pan_turntable',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const panBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.015 * S],
    [0.046 * S, -0.015 * S],
    [0.052 * S, 0.004 * S],
    [0.052 * S, 0.044 * S],
    [0.044 * S, 0.054 * S],
    [0, 0.054 * S]
  ], 20));
  const panBase = markNamedPart(makeMesh('tripod_pan_base', panBaseGeo, matLeg));
  headPanPivot.add(panBase);
  panBaseGeo.dispose();

  const panKnobGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, 0.018 * S], [0.013 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const panKnob = makeMesh('tripod_pan_lock_knob', panKnobGeo, matTrim);
  panKnob.rotation.z = -Math.PI * 0.5;
  panKnob.position.set(0.042 * S, 0.024 * S, 0);
  headPanPivot.add(panKnob);
  panKnobGeo.dispose();

  const yokeCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.064 * S, 0.005 * S, 1, 2.5));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`tripod_yoke_cheek_${sTag}`, yokeCheekGeo, matLeg);
    cheek.position.set(sx * 0.044 * S, 0.072 * S, 0);
    headPanPivot.add(cheek);
  }
  yokeCheekGeo.dispose();

  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, L.tiltPivotLocalY, 0], {
    role: 'tilt_cradle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: tiltAmount
  }));
  const tiltRad = -tiltAmount * 0.48;
  const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [tiltRad, 0, 0] });

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.042 * S, 0.088 * S, 0.008 * S, 2, smooth));
  const cradleMesh = markNamedPart(makeMesh('tripod_tilt_cradle', cradleGeo, matBody));
  cradleMesh.position.set(0, 0.004 * S, 0);
  headTiltOffset.add(cradleMesh);
  cradleGeo.dispose();

  const qrPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.022 * S, 0.104 * S, 0.005 * S, 1, 2.5));
  const qrPlate = markNamedPart(makeMesh('tripod_qr_plate', qrPlateGeo, matTrim));
  qrPlate.position.set(0, 0.032 * S, 0.006 * S);
  headTiltOffset.add(qrPlate);
  qrPlateGeo.dispose();

  const qrLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.4));
  const qrLock = makeMesh('tripod_qr_safety_tab', qrLockGeo, matAccent);
  qrLock.position.set(0.058 * S, 0.032 * S, 0.012 * S);
  headTiltOffset.add(qrLock);
  qrLockGeo.dispose();

  // ---- 3. PAN-TILT CONTROL LEVER (hinge_mechanism compliant lever_pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', headTiltOffset, [-0.056 * S, 0.004 * S, -0.024 * S], {
    role: 'pan_tilt_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [tiltAmount * 0.22, 0, 0] });

  const armPts = [
    [0, 0, 0],
    [-0.022 * S, -0.026 * S, -0.085 * S],
    [-0.036 * S, -0.072 * S, -0.195 * S],
    [-0.042 * S, -0.105 * S, -0.285 * S]
  ];
  const armGeo = makeTaperedTube(armPts, [0.011 * S, 0.009 * S, 0.009 * S, 0.012 * S], 14, 10);
  const armMesh = markNamedPart(makeMesh('tripod_pan_arm', armGeo, matTrim));
  leverOffset.add(armMesh);
  armGeo.dispose();

  const handlePts = [
    [-0.038 * S, -0.078 * S, -0.205 * S],
    [-0.045 * S, -0.118 * S, -0.325 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.016 * S, 0.018 * S], 8, 12);
  const handleMesh = makeMesh('tripod_pan_handle_grip', handleGeo, matGrip);
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  // ---- 4. HERO PAPARAZZI DSLR CAMERA BODY ----
  const camBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camD, 0.020 * S, 2, smooth, 0.96));
  const camBody = markNamedPart(makeMesh('camera_main_body', camBodyGeo, matBody));
  camBody.position.set(0, L.camCenterY, 0);
  headTiltOffset.add(camBody);
  camBodyGeo.dispose();

  const gripGeo = makeRoundedBox(0.054 * S, L.camH * 0.92, 0.074 * S, 0.018 * S, 2, 2.2);
  const camGrip = markNamedPart(makeMesh('camera_hand_grip', gripGeo, matGrip));
  camGrip.position.set(-L.camW * 0.42, L.camCenterY - 0.004 * S, 0.032 * S);
  headTiltOffset.add(camGrip);
  gripGeo.dispose();

  const battGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.camW * 0.96, 0.042 * S, L.camD * 0.94, 0.012 * S, 2, smooth));
  const battGrip = makeMesh('camera_battery_grip', battGripGeo, matGrip);
  battGrip.position.set(0, 0.056 * S, -0.002 * S);
  headTiltOffset.add(battGrip);
  battGripGeo.dispose();

  const prismPts = [
    [-0.056 * S, 0], [0.056 * S, 0],
    [0.038 * S, 0.058 * S], [-0.038 * S, 0.058 * S]
  ];
  const prismGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prismPts, 0.092 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const prismMesh = markNamedPart(makeMesh('camera_pentaprism_hump', prismGeo, matBody));
  prismMesh.position.set(0, L.camCenterY + L.camH * 0.48, 0.006 * S);
  headTiltOffset.add(prismMesh);
  prismGeo.dispose();

  const hotShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.044 * S, 0.003 * S, 1, 2.6));
  const hotShoe = makeMesh('camera_hot_shoe', hotShoeGeo, matTrim);
  hotShoe.position.set(0, L.camCenterY + L.camH * 0.48 + 0.062 * S, 0.006 * S);
  headTiltOffset.add(hotShoe);
  hotShoeGeo.dispose();

  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.023 * S, 0.018 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
  ], 16));
  const modeDial = makeMesh('camera_mode_dial', dialGeo, matTrim);
  modeDial.position.set(0.066 * S, L.camCenterY + L.camH * 0.48, -0.006 * S);
  headTiltOffset.add(modeDial);
  dialGeo.dispose();

  const shutterGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.008 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const shutterBtn = makeMesh('camera_shutter_button', shutterGeo, matAccent);
  shutterBtn.position.set(-L.camW * 0.40, L.camCenterY + L.camH * 0.44, 0.044 * S);
  shutterBtn.rotation.x = 0.25;
  headTiltOffset.add(shutterBtn);
  shutterGeo.dispose();

  mountSurfaceDecal('camera_top_lcd_panel', camBody, matTopLcdDecal, [0.056 * S, 0.032 * S], {
    face: '+y',
    offsetUV: [-0.056 * S, -0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: headTiltOffset
  });

  // ---- BACK-3/4 DETAIL: RECESSED REAR LCD, EYECUP, D-PAD & TALLY LED ----
  const lcdBezelGeo = makeRecessedPanel(0.106 * S, 0.076 * S, 0.018 * S, 0.010 * S, 0.008 * S, 0.004 * S, { face: '-z' });
  const lcdBezel = markNamedPart(makeMesh('camera_rear_lcd_bezel', lcdBezelGeo, matGrip));
  lcdBezel.position.set(0.018 * S, L.camCenterY - 0.010 * S, -L.camD * 0.5 - 0.004 * S);
  headTiltOffset.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('camera_rear_lcd_screen', lcdBezel, matLcdDecal, [0.084 * S, 0.054 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.003 * S,
    parent: headTiltOffset
  });

  const eyecupGeo = makeRecessedPanel(0.044 * S, 0.034 * S, 0.022 * S, 0.009 * S, 0.012 * S, 0.005 * S, { face: '-z' });
  const eyecup = makeMesh('camera_viewfinder_eyecup', eyecupGeo, matGrip);
  eyecup.position.set(0, L.camCenterY + L.camH * 0.48 + 0.028 * S, -0.046 * S);
  headTiltOffset.add(eyecup);
  eyecupGeo.dispose();

  const dpadGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.021 * S, 0.008 * S], [0.016 * S, 0.011 * S], [0, 0.011 * S]
  ], 14);
  const dpad = makeMesh('camera_rear_dpad', dpadGeo, matTrim);
  dpad.rotation.x = -Math.PI * 0.5;
  dpad.position.set(-0.064 * S, L.camCenterY - 0.012 * S, -L.camD * 0.5 - 0.005 * S);
  headTiltOffset.add(dpad);
  dpadGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const tallyLedBack = makeMesh('camera_rec_tally_rear', ledGeo, matTallyLed, false);
  tallyLedBack.position.set(-0.068 * S, L.camCenterY + 0.048 * S, -L.camD * 0.5 - 0.004 * S);
  headTiltOffset.add(tallyLedBack);

  const tallyLedFront = makeMesh('camera_rec_tally_front', ledGeo, matTallyLed, false);
  tallyLedFront.position.set(-0.054 * S, L.camCenterY + 0.048 * S, L.camD * 0.5 + 0.004 * S);
  headTiltOffset.add(tallyLedFront);
  ledGeo.dispose();

  // ---- ASYMMETRIC STORYTELLING ACCENT: HANGING PRESS PASS BADGE ON LEFT LUG (+X) ----
  const lugGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 12);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`camera_strap_lug_${sTag}`, lugGeo, matTrim);
    lug.position.set(sx * (L.camW * 0.5 + 0.004 * S), L.camCenterY + 0.042 * S, 0.008 * S);
    lug.rotation.y = Math.PI * 0.5;
    headTiltOffset.add(lug);
  }
  lugGeo.dispose();

  const lanyardPts = [
    [L.camW * 0.5 + 0.008 * S, L.camCenterY + 0.040 * S, 0.008 * S],
    [L.camW * 0.5 + 0.026 * S, L.camCenterY - 0.015 * S, 0.014 * S],
    [L.camW * 0.5 + 0.032 * S, L.camCenterY - 0.088 * S, 0.018 * S]
  ];
  const lanyardGeo = makeTaperedTube(lanyardPts, 0.006 * S, 10, 8, { profile: 'strap', aspect: 0.35 });
  const lanyardMesh = makeMesh('camera_press_lanyard', lanyardGeo, matPressLanyard);
  headTiltOffset.add(lanyardMesh);
  lanyardGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.084 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const badgeMesh = markNamedPart(makeMesh('camera_press_badge', badgeGeo, matTrim));
  badgeMesh.position.set(L.camW * 0.5 + 0.032 * S, L.camCenterY - 0.128 * S, 0.018 * S);
  badgeMesh.rotation.set(0.05, 0.32, 0.06);
  headTiltOffset.add(badgeMesh);
  badgeGeo.dispose();

  mountSurfaceDecal('camera_press_badge_front', badgeMesh, matPressDecal, [0.060 * S, 0.074 * S], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: headTiltOffset
  });

  // ---- 5. LENS ASSEMBLY (BRANCHED BY hasTelephotoAndFlash) ----
  const lensY = L.camCenterY - 0.006 * S;
  const mountRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rLensMount * 1.12, 0], [L.rLensMount * 1.12, 0.018 * S],
    [L.rLensMount, 0.024 * S], [0, 0.024 * S]
  ], 22));
  const mountRing = makeMesh('camera_lens_mount_ring', mountRingGeo, matTrim);
  mountRing.rotation.x = Math.PI * 0.5;
  mountRing.position.set(0, lensY, L.lensZBase);
  headTiltOffset.add(mountRing);
  mountRingGeo.dispose();

  if (L.hasTelephotoAndFlash) {
    // 400mm Pro Telephoto Barrel
    const teleGeo = makeLatheProfile([
      [0, 0],
      [L.rLensMount * 0.96, 0],
      [L.rLensMount * 1.04, 0.045 * S],
      [L.rTeleFront * 0.84, 0.115 * S],
      [L.rTeleFront * 0.92, 0.210 * S],
      [L.rTeleFront * 0.98, 0.275 * S],
      [L.rTeleFront * 1.04, L.teleLen - 0.018 * S],
      [L.rTeleFront * 0.90, L.teleLen],
      [0, L.teleLen]
    ], 24);
    const teleBarrel = markNamedPart(makeMesh('camera_telephoto_barrel', teleGeo, matTele));
    teleBarrel.rotation.x = Math.PI * 0.5;
    teleBarrel.position.set(0, lensY, L.lensZBase + 0.016 * S);
    headTiltOffset.add(teleBarrel);
    teleGeo.dispose();

    const zoomRingGeo = makeLatheProfile([
      [0, 0], [L.rTeleFront * 0.96, 0], [L.rTeleFront * 1.00, 0.008 * S],
      [L.rTeleFront * 1.00, 0.064 * S], [L.rTeleFront * 0.96, 0.072 * S], [0, 0.072 * S]
    ], 24);
    const zoomRing = makeMesh('camera_tele_focus_ring', zoomRingGeo, matGrip);
    zoomRing.rotation.x = Math.PI * 0.5;
    zoomRing.position.set(0, lensY, L.lensZBase + 0.145 * S);
    headTiltOffset.add(zoomRing);
    zoomRingGeo.dispose();

    const accentRingGeo = makeLatheProfile([
      [0, 0], [L.rTeleFront * 1.03, 0], [L.rTeleFront * 1.05, 0.008 * S],
      [L.rTeleFront * 1.05, 0.018 * S], [L.rTeleFront * 1.02, 0.022 * S], [0, 0.022 * S]
    ], 24);
    const accentRing = makeMesh('camera_tele_accent_ring', accentRingGeo, matAccent);
    accentRing.rotation.x = Math.PI * 0.5;
    accentRing.position.set(0, lensY, L.lensZBase + 0.258 * S);
    headTiltOffset.add(accentRing);
    accentRingGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rTeleFront * 1.05, 0],
      [L.rTeleFront * 1.14, 0.088 * S],
      [L.rTeleFront * 1.02, 0.092 * S],
      [L.rTeleFront * 0.92, 0.018 * S],
      [0, 0.018 * S]
    ], 24));
    const lensHood = markNamedPart(makeMesh('camera_tele_lens_hood', hoodGeo, matGrip));
    lensHood.rotation.x = Math.PI * 0.5;
    lensHood.position.set(0, lensY, L.lensZBase + L.teleLen - 0.012 * S);
    headTiltOffset.add(lensHood);
    hoodGeo.dispose();

    // Lens Collar Support Strut to Quick-Release Plate
    makeStrutBetween(
      'camera_tele_support_strut',
      [0, 0.034 * S, 0.044 * S],
      [0, lensY - L.rTeleFront * 0.72, L.lensZBase + 0.125 * S],
      0.012 * S,
      matLeg,
      { embed: 0.014 * S, radialSeg: 10, parent: headTiltOffset }
    );

    // Hot-Shoe Speedlight Flashgun (Articulated Bounce Head)
    const flashPivot = markNamedPart(mountPivotAtLocal('flash_pivot', headTiltOffset, [0, L.camCenterY + L.camH * 0.48 + 0.068 * S, 0.006 * S], {
      role: 'flash_bounce_head',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 10] }
    }));

    const flashStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.098 * S, 0.056 * S, 0.010 * S, 2, smooth));
    const flashStem = markNamedPart(makeMesh('camera_flash_body', flashStemGeo, matBody));
    flashStem.position.set(0, 0.046 * S, 0);
    flashPivot.add(flashStem);
    flashStemGeo.dispose();

    const flashHeadGeo = makeRecessedPanel(0.088 * S, 0.054 * S, 0.088 * S, 0.010 * S, 0.016 * S, 0.008 * S, { face: '+z' });
    const flashHead = markNamedPart(makeMesh('camera_flash_emitter_head', flashHeadGeo, matBody));
    flashHead.position.set(0, 0.106 * S, 0.022 * S);
    flashPivot.add(flashHead);
    flashHeadGeo.dispose();

    const flashTubeGeo = makeRoundedBox(0.066 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const flashTube = markNamedPart(makeMesh('camera_flash_xenon_tube', flashTubeGeo, matFlashTube, false));
    flashTube.position.set(0, 0.106 * S, 0.056 * S);
    flashPivot.add(flashTube);
    flashTubeGeo.dispose();

    const flashLensGeo = makeRoundedBox(0.068 * S, 0.034 * S, 0.006 * S, 0.003 * S, 1, 2.2);
    const flashLens = makeMesh('camera_flash_fresnel_glass', flashLensGeo, matGlass, false);
    flashLens.position.set(0, 0.106 * S, 0.065 * S);
    flashPivot.add(flashLens);
    flashLensGeo.dispose();

    // Coiled Sync Cord connecting Flash to Camera Side Port
    const cordPts = [
      [0.030 * S, L.camCenterY + L.camH * 0.48 + 0.105 * S, 0.008 * S],
      [0.072 * S, L.camCenterY + L.camH * 0.48 + 0.082 * S, 0.016 * S],
      [0.102 * S, L.camCenterY + L.camH * 0.48 + 0.035 * S, 0.024 * S],
      [L.camW * 0.48, L.camCenterY + 0.024 * S, 0.018 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 16, 8);
    const syncCord = makeMesh('camera_flash_sync_cord', cordGeo, matGrip);
    headTiltOffset.add(syncCord);
    cordGeo.dispose();
  } else {
    // Compact Street Prime Lens
    const primeGeo = makeLatheProfile([
      [0, 0],
      [L.rLensMount * 0.96, 0],
      [L.rTeleFront * 1.04, 0.022 * S],
      [L.rTeleFront * 1.04, L.teleLen - 0.016 * S],
      [L.rTeleFront * 0.92, L.teleLen],
      [0, L.teleLen]
    ], 22);
    const primeBarrel = markNamedPart(makeMesh('camera_prime_lens', primeGeo, matTele));
    primeBarrel.rotation.x = Math.PI * 0.5;
    primeBarrel.position.set(0, lensY, L.lensZBase + 0.016 * S);
    headTiltOffset.add(primeBarrel);
    primeGeo.dispose();

    const primeRingGeo = makeLatheProfile([
      [0, 0], [L.rTeleFront * 1.08, 0], [L.rTeleFront * 1.08, 0.028 * S], [0, 0.028 * S]
    ], 22);
    const primeRing = makeMesh('camera_prime_focus_ring', primeRingGeo, matGrip);
    primeRing.rotation.x = Math.PI * 0.5;
    primeRing.position.set(0, lensY, L.lensZBase + 0.048 * S);
    headTiltOffset.add(primeRing);
    primeRingGeo.dispose();
  }

  // Glossy Front Objective Optic Glass + Dark Inner Aperture
  const opticZ = L.lensZBase + L.teleLen + 0.014 * S;
  const apertureGeo = makeLatheProfile([
    [0, 0], [L.rTeleFront * 0.78, 0], [L.rTeleFront * 0.78, 0.008 * S], [0, 0.008 * S]
  ], 20);
  const apertureMesh = makeMesh('camera_lens_inner_optic', apertureGeo, matOpticCore);
  apertureMesh.rotation.x = Math.PI * 0.5;
  apertureMesh.position.set(0, lensY, opticZ - 0.006 * S);
  headTiltOffset.add(apertureMesh);
  apertureGeo.dispose();

  const frontGlassGeo = new THREE.SphereGeometry(L.rTeleFront * 0.76, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const frontGlass = markNamedPart(makeMesh('camera_lens_front_glass', frontGlassGeo, matGlass, false));
  frontGlass.rotation.x = Math.PI * 0.5;
  frontGlass.scale.set(1, 0.42, 1);
  frontGlass.position.set(0, lensY, opticZ - 0.002 * S);
  headTiltOffset.add(frontGlass);
  frontGlassGeo.dispose();

  // ---- 6. SOCKETS & ANALYTICAL COLLIDERS ----
  addSocket('top_stack', headTiltOffset, [0, L.camCenterY + L.camH * 0.48 + (L.hasTelephotoAndFlash ? 0.215 : 0.072) * S, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.colBotY - 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', headTiltOffset, [0, lensY, opticZ + (L.hasTelephotoAndFlash ? 0.095 : 0.025) * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider([crownMesh, colMesh, spreaderHub], {
    name: 'col_tripod_stand',
    type: 'capsule',
    parentNode: animGroup,
    pad: 0.06 * S,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(headTiltOffset, {
    name: 'col_camera_head',
    type: 'box',
    parentNode: headTiltOffset,
    pad: 0.015 * S,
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