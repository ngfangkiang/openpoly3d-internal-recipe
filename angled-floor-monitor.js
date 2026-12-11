// Asset: angled_floor_monitor | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Pro-audio angled stage floor monitor wedge with coax/horn drivers, recessed I/O amp bay & optional steel grille.
export const meta = {
  id: 'angled_floor_monitor',
  name: 'Angled Floor Monitor',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'stage_audio_monitor', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'speaker', 'monitor', 'wedge', 'audio', 'concert', 'pro_audio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top deck behind the angled baffle for setlists, wireless receivers, or small stage props',
    cable_port: 'Rear XLR/Speakon input bay for stage snake or monitor feed cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_obsidian',
      options: ['tour_obsidian', 'studio_cobalt', 'vintage_tweed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.76,
      step: 0.04
    },
    wedgeAngleDeg: {
      type: 'number',
      group: 'proportion',
      default: 42,
      min: 32,
      max: 52,
      step: 5
    },
    hasProtectiveGrille: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tour Obsidian Wedge',
      values: { colorway: 'tour_obsidian', accentColor: '', cabinetWidth: 0.62, wedgeAngleDeg: 42, hasProtectiveGrille: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Driver Wedge',
      values: { colorway: 'studio_cobalt', accentColor: '', cabinetWidth: 0.48, wedgeAngleDeg: 35, hasProtectiveGrille: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Arena 15-Inch Stage Wedge',
      values: { colorway: 'tour_obsidian', accentColor: '#FF9E2C', cabinetWidth: 0.76, wedgeAngleDeg: 48, hasProtectiveGrille: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Concert Powered Wedge',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', cabinetWidth: 0.62, wedgeAngleDeg: 45, hasProtectiveGrille: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Tweed Open Baffle',
      values: { colorway: 'vintage_tweed', accentColor: '#FF9E2C', cabinetWidth: 0.68, wedgeAngleDeg: 38, hasProtectiveGrille: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_truss_spotlight',
    'pro_vocal_mic_stand',
    'live_audio_mixing_console',
    'stage_subwoofer_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_obsidian', 'studio_cobalt', 'vintage_tweed'], 'tour_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.48, 0.76, 0.62);
  const wedgeAngleDeg = clamp(options.wedgeAngleDeg, 32, 52, 42);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, wedgeAngleDeg, hasProtectiveGrille, nightMode, scale: S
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
    tour_obsidian: {
      cabinet: '#2C313A',
      rubber: '#1E2229',
      metal: '#6A7482',
      accentMetal: '#D4A24C',
      cone: '#3A414E',
      grille: '#242932',
      led: '#00E5FF'
    },
    studio_cobalt: {
      cabinet: '#2B3E58',
      rubber: '#1F2530',
      metal: '#B8C4D0',
      accentMetal: '#2F6FD6',
      cone: '#333D4D',
      grille: '#283242',
      led: '#00E5FF'
    },
    vintage_tweed: {
      cabinet: '#B68F5E',
      rubber: '#3D2B1F',
      metal: '#8A847C',
      accentMetal: '#D4A24C',
      cone: '#4B4036',
      grille: '#6E553A',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const theta = wedgeAngleDeg * Math.PI / 180;
  const cabW = cabinetWidth * S;
  const halfW = cabW * 0.5;
  const footH = 0.022 * S;
  const yBase = footH;
  const frontLipH = 0.068 * S;
  const yFrontLip = yBase + frontLipH;
  const baffleLen = 0.34 * S;
  const zFront = 0.215 * S;
  const zBaffleTop = zFront - baffleLen * Math.cos(theta);
  const yBaffleTop = yFrontLip + baffleLen * Math.sin(theta);
  const topDeckD = 0.092 * S;
  const zRearTop = zBaffleTop - topDeckD;
  const zRear = Math.min(-0.215 * S, zRearTop - 0.068 * S);
  const yRearMid = yBase + (yBaffleTop - yBase) * 0.44;
  const zRearBot = zRear + 0.028 * S;
  const baffleMidY = (yFrontLip + yBaffleTop) * 0.5;
  const baffleMidZ = (zFront + zBaffleTop) * 0.5;
  const baffleRotX = -(Math.PI * 0.5 - theta);
  const rearSlopeDy = yBaffleTop - yRearMid;
  const rearSlopeDz = zRearTop - zRear;
  const rearSlopeLen = Math.hypot(rearSlopeDy, rearSlopeDz);
  const rearMidY = (yBaffleTop + yRearMid) * 0.5;
  const rearMidZ = (zRearTop + zRear) * 0.5;
  const rearSlopeAngle = Math.atan2(rearSlopeDz, rearSlopeDy);

  const L = strictLayout({
    S, theta, cabW, halfW, footH, yBase, frontLipH, yFrontLip,
    baffleLen, zFront, zBaffleTop, yBaffleTop, topDeckD,
    zRearTop, zRear, yRearMid, zRearBot,
    baffleMidY, baffleMidZ, baffleRotX,
    rearSlopeLen, rearMidY, rearMidZ, rearSlopeAngle,
    rWoofer: Math.min(cabW * 0.22, baffleLen * 0.35),
    rPort: 0.024 * S,
    rFoot: 0.028 * S,
    rJack: 0.015 * S,
    rKnob: 0.013 * S,
    rRivet: 0.0065 * S
  });

  const matCabinet = makeMat('mat_monitor_cabinet', 'primary_surface', {
    color: pal.cabinet,
    roughness: colorway === 'vintage_tweed' ? 0.84 : 0.76,
    metalness: 0.03,
    microKind: colorway === 'vintage_tweed' ? 'cloth_fold' : 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_monitor_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_monitor_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matAccentMetal = makeMat('mat_monitor_accent_metal', 'metal_hardware', {
    color: pal.accentMetal,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCone = makeMat('mat_monitor_cone', 'cloth_accent', {
    color: pal.cone,
    roughness: 0.66,
    metalness: 0.06,
    microKind: 'carbon_weave'
  });
  const matDustCap = makeMat('mat_monitor_dustcap', 'primary_surface', {
    color: '#1A1E26',
    roughness: 0.16,
    metalness: 0.14
  });
  const matDarkCavity = makeMat('mat_monitor_cavity', 'secondary_trim', {
    color: '#12151B',
    roughness: 0.90,
    metalness: 0.02
  });
  const matGrilleFrame = makeMat('mat_monitor_grille_frame', 'metal_hardware', {
    color: pal.grille,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matLed = makeMat('mat_monitor_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.05,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGrilleDecal = makeCanvasDecal('mat_monitor_grille_mesh', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#0D1016';
    const stepX = 16;
    const stepY = 14;
    for (let row = 0; row < h / stepY + 1; row++) {
      const offX = (row % 2) * (stepX * 0.5);
      for (let col = 0; col < w / stepX + 1; col++) {
        ctx2d.beginPath();
        ctx2d.arc(col * stepX + offX, row * stepY, 5.2, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.48, transparent: false });

  const matBadgeDecal = makeCanvasDecal('mat_monitor_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGEPRO 12M', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35, transparent: false });

  const matDspScreen = makeCanvasDecal('mat_monitor_dsp_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F3A52';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MON-12 DSP  -3.5dB', 18, 38, w - 36);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(20, 102);
    ctx2d.quadraticCurveTo(96, 56, 172, 86);
    ctx2d.quadraticCurveTo(240, 112, 300, 68);
    ctx2d.stroke();
    const bars = [0.45, 0.72, 0.88, 0.64, 0.92, 0.54, 0.38];
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillStyle = i >= 5 ? '#FF9E2C' : '#3FB950';
      const bh = bars[i] * 58;
      ctx2d.fillRect(326 + i * 24, 118 - bh, 16, bh);
    }
    ctx2d.fillStyle = '#9BB4C8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('HPF 80Hz   LIMIT: OK', 18, 146, w - 36);
  }, {
    width: 512, height: 168, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_obsidian;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_monitor_cabinet) matByName.mat_monitor_cabinet.color.set(p.cabinet);
    if (matByName.mat_monitor_rubber) matByName.mat_monitor_rubber.color.set(p.rubber);
    if (matByName.mat_monitor_metal) matByName.mat_monitor_metal.color.set(p.metal);
    if (matByName.mat_monitor_accent_metal) matByName.mat_monitor_accent_metal.color.set(p.accentMetal);
    if (matByName.mat_monitor_cone) matByName.mat_monitor_cone.color.set(p.cone);
    if (matByName.mat_monitor_grille_frame) matByName.mat_monitor_grille_frame.color.set(p.grille);
    if (matByName.mat_monitor_led) {
      matByName.mat_monitor_led.color.set(gHex);
      setDayEmissive(matByName.mat_monitor_led, gHex, 0.24);
      setNightEmissive(matByName.mat_monitor_led, gHex, 1.55);
    }
    if (matByName.mat_monitor_dsp_screen) {
      setDayEmissive(matByName.mat_monitor_dsp_screen, gHex, 0.22);
      setNightEmissive(matByName.mat_monitor_dsp_screen, gHex, 1.15);
    }
  });

  // 1. Primary Wedge Cabinet Enclosure (Watertight beveled extrusion along X)
  const wedgeProfile = [
    [L.zFront, L.yBase],
    [L.zFront, L.yFrontLip],
    [L.zBaffleTop, L.yBaffleTop],
    [L.zRearTop, L.yBaffleTop],
    [L.zRear, L.yRearMid],
    [L.zRearBot, L.yBase]
  ];
  const cabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    wedgeProfile,
    L.cabW,
    0.014 * S,
    { axis: 'x', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true }
  ));
  const cabinetMesh = markNamedPart(makeMesh('monitor_cabinet_body', cabGeo, matCabinet));
  animGroup.add(cabinetMesh);
  cabGeo.dispose();

  // 2. Four Heavy-Duty Isolator Rubber Feet (Grounded strictly at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.92, L.footH * 0.65],
    [L.rFoot * 0.78, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const [fzTag, fz] of [['f', L.zFront - 0.055 * S], ['b', L.zRearBot + 0.055 * S]]) {
      const foot = makeMesh(`monitor_foot_${sx > 0 ? 'l' : 'r'}_${fzTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - 0.068 * S), 0, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Protective Corner Guards & Front Toe-Kick Bumper
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.052 * S, 0.012 * S, 2, 2.4));
  const guardCoords = [
    ['fl_bot', L.halfW - 0.014 * S, L.yBase + 0.022 * S, L.zFront - 0.014 * S],
    ['fr_bot', -(L.halfW - 0.014 * S), L.yBase + 0.022 * S, L.zFront - 0.014 * S],
    ['bl_bot', L.halfW - 0.014 * S, L.yBase + 0.022 * S, L.zRearBot + 0.014 * S],
    ['br_bot', -(L.halfW - 0.014 * S), L.yBase + 0.022 * S, L.zRearBot + 0.014 * S],
    ['tl_top', L.halfW - 0.014 * S, L.yBaffleTop - 0.016 * S, L.zBaffleTop - 0.012 * S],
    ['tr_top', -(L.halfW - 0.014 * S), L.yBaffleTop - 0.016 * S, L.zBaffleTop - 0.012 * S]
  ];
  for (const [tag, gx, gy, gz] of guardCoords) {
    const guard = makeMesh(`monitor_corner_guard_${tag}`, cornerGuardGeo, matRubber);
    guard.position.set(gx, gy, gz);
    animGroup.add(guard);
  }
  cornerGuardGeo.dispose();

  const toeBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.08 * S, 0.028 * S, 0.022 * S, 0.008 * S, 2, 2.5));
  const toeBumper = markNamedPart(makeMesh('monitor_front_bumper', toeBumperGeo, matRubber));
  toeBumper.position.set(0, L.yBase + L.frontLipH * 0.48, L.zFront + 0.006 * S);
  animGroup.add(toeBumper);
  toeBumperGeo.dispose();

  // 4. Recessed Side Carry Handles (Left +X and Right -X)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handleFace = sgn > 0 ? '+x' : '-x';
    const handleWellGeo = makeRecessedPanel(0.026 * S, 0.088 * S, 0.135 * S, 0.016 * S, 0.018 * S, 0.005 * S, { upAxis: handleFace });
    const handleWell = markNamedPart(makeMesh(`monitor_handle_well_${tag}`, handleWellGeo, matRubber));
    const hx = sgn * (L.halfW + 0.004 * S);
    const hy = L.yBase + (L.yBaffleTop - L.yBase) * 0.42;
    const hz = (L.zFront + L.zRear) * 0.42 - 0.02 * S;
    handleWell.position.set(hx, hy, hz);
    animGroup.add(handleWell);
    handleWellGeo.dispose();

    const barX = sgn * (L.halfW + 0.008 * S);
    makeStrutBetween(
      `monitor_handle_bar_${tag}`,
      [barX, hy, hz - 0.048 * S],
      [barX, hy, hz + 0.048 * S],
      0.010 * S,
      matMetal,
      { parent: animGroup, embed: 0.012 * S }
    );
  }

  // 5. Angled Acoustic Baffle Group (Local +Z = outward baffle normal, Local +Y = up baffle)
  const baffleGroup = makeGroup('monitor_baffle_assembly');
  baffleGroup.position.set(0, L.baffleMidY, L.baffleMidZ);
  baffleGroup.rotation.x = L.baffleRotX;
  animGroup.add(baffleGroup);

  const baffleInnerW = L.cabW - 0.068 * S;
  const baffleInnerH = L.baffleLen - 0.042 * S;
  const baffleFrameGeo = makeRecessedPanel(baffleInnerW, baffleInnerH, 0.022 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const baffleFrame = markNamedPart(makeMesh('monitor_baffle_frame', baffleFrameGeo, matRubber));
  baffleFrame.position.set(0, 0, 0.003 * S);
  baffleGroup.add(baffleFrame);
  baffleFrameGeo.dispose();

  // 5A. Primary 12-Inch Woofer Driver (Left-Center on Baffle)
  const wooferX = -baffleInnerW * 0.16;
  const wooferY = 0.004 * S;
  const wooferBasketGeo = makeLatheProfile([
    [0, 0],
    [L.rWoofer * 1.06, 0],
    [L.rWoofer * 1.06, 0.012 * S],
    [L.rWoofer * 0.94, 0.014 * S],
    [L.rWoofer * 0.92, 0.006 * S],
    [0, 0.006 * S]
  ], 20);
  const wooferBasket = markNamedPart(makeMesh('monitor_woofer_basket', wooferBasketGeo, matMetal));
  wooferBasket.rotation.x = Math.PI * 0.5;
  wooferBasket.position.set(wooferX, wooferY, 0.003 * S);
  baffleGroup.add(wooferBasket);
  wooferBasketGeo.dispose();

  const surroundGeo = makeLatheProfile([
    [0, 0],
    [L.rWoofer * 0.93, 0],
    [L.rWoofer * 0.90, 0.014 * S],
    [L.rWoofer * 0.82, 0.018 * S],
    [L.rWoofer * 0.75, 0.008 * S],
    [0, 0.008 * S]
  ], 20);
  const wooferSurround = makeMesh('monitor_woofer_surround', surroundGeo, matRubber);
  wooferSurround.rotation.x = Math.PI * 0.5;
  wooferSurround.position.set(wooferX, wooferY, 0.005 * S);
  baffleGroup.add(wooferSurround);
  surroundGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rWoofer * 0.28, -0.020 * S],
    [L.rWoofer * 0.76, 0.008 * S],
    [L.rWoofer * 0.76, 0.002 * S],
    [0, -0.026 * S]
  ], 20);
  const wooferCone = markNamedPart(makeMesh('monitor_woofer_cone', coneGeo, matCone));
  wooferCone.rotation.x = Math.PI * 0.5;
  wooferCone.position.set(wooferX, wooferY, 0.006 * S);
  baffleGroup.add(wooferCone);
  coneGeo.dispose();

  const dustCapGeo = makeLatheProfile([
    [0, 0],
    [L.rWoofer * 0.29, 0],
    [L.rWoofer * 0.25, 0.012 * S],
    [L.rWoofer * 0.14, 0.020 * S],
    [0, 0.023 * S]
  ], 16);
  const dustCap = makeMesh('monitor_woofer_dustcap', dustCapGeo, matDustCap);
  dustCap.rotation.x = Math.PI * 0.5;
  dustCap.position.set(wooferX, wooferY, -0.014 * S);
  baffleGroup.add(dustCap);
  dustCapGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.008 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`monitor_woofer_bolt_${i + 1}`, boltGeo, matAccentMetal);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(
      wooferX + Math.cos(ang) * L.rWoofer * 1.0,
      wooferY + Math.sin(ang) * L.rWoofer * 1.0,
      0.015 * S
    );
    baffleGroup.add(bolt);
  }
  boltGeo.dispose();

  // 5B. High-Frequency Compression Horn Tweeter (Right-Upper on Baffle)
  const hornX = baffleInnerW * 0.27;
  const hornY = baffleInnerH * 0.14;
  const hornW = Math.min(baffleInnerW * 0.30, 0.155 * S);
  const hornH = Math.min(baffleInnerH * 0.38, 0.115 * S);
  const hornHousingGeo = makeRecessedPanel(hornW, hornH, 0.024 * S, 0.016 * S, 0.018 * S, 0.004 * S, { upAxis: '+z' });
  const hornHousing = markNamedPart(makeMesh('monitor_hf_horn_waveguide', hornHousingGeo, matRubber));
  hornHousing.position.set(hornX, hornY, 0.006 * S);
  baffleGroup.add(hornHousing);
  hornHousingGeo.dispose();

  const phasePlugGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.018 * S, 0.010 * S],
    [0.007 * S, 0.015 * S],
    [0, 0.016 * S]
  ], 12);
  const phasePlug = makeMesh('monitor_hf_phase_plug', phasePlugGeo, matAccentMetal);
  phasePlug.rotation.x = Math.PI * 0.5;
  phasePlug.position.set(hornX, hornY, 0.002 * S);
  baffleGroup.add(phasePlug);
  phasePlugGeo.dispose();

  // 5C. Dual Bass-Reflex Tuned Acoustic Ports (Right-Lower on Baffle)
  const portRingGeo = makeLatheProfile([
    [0, 0],
    [L.rPort * 1.25, 0],
    [L.rPort * 1.25, 0.010 * S],
    [L.rPort * 0.92, 0.012 * S],
    [L.rPort * 0.85, 0.003 * S],
    [0, 0.003 * S]
  ], 14);
  const portCavityGeo = new THREE.CylinderGeometry(L.rPort * 0.82, L.rPort * 0.82, 0.006 * S, 12);
  for (const [pIdx, pxOff] of [[1, -0.036 * S], [2, 0.036 * S]]) {
    const portRing = makeMesh(`monitor_bass_port_${pIdx}`, portRingGeo, matMetal);
    portRing.rotation.x = Math.PI * 0.5;
    portRing.position.set(hornX + pxOff, -baffleInnerH * 0.24, 0.004 * S);
    const portCav = makeMesh(`monitor_bass_port_cav_${pIdx}`, portCavityGeo, matDarkCavity);
    portCav.rotation.x = Math.PI * 0.5;
    portCav.position.set(hornX + pxOff, -baffleInnerH * 0.24, 0.007 * S);
    baffleGroup.add(portRing, portCav);
  }
  portRingGeo.dispose();
  portCavityGeo.dispose();

  // 5D. Front Signal/Limit LED Status Bar (Lower-Right Baffle Bezel)
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const ledBezel = makeMesh('monitor_front_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(baffleInnerW * 0.34, -baffleInnerH * 0.44, 0.012 * S);
  const ledBarGeo = makeRoundedBox(0.048 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('monitor_front_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(baffleInnerW * 0.34, -baffleInnerH * 0.44, 0.017 * S);
  baffleGroup.add(ledBezel, ledBar);
  ledBezelGeo.dispose();
  ledBarGeo.dispose();

  // 5E. Optional Protective Contoured Steel Grille + Center Brand Badge
  if (hasProtectiveGrille) {
    const grilleW = baffleInnerW - 0.016 * S;
    const grilleH = baffleInnerH - 0.016 * S;
    const grillePanelGeo = makeCurvedPatch(grilleW, grilleH, 0.007 * S, 0.08, 0.04, { segX: 12, segY: 8 });
    const grillePanel = markNamedPart(makeMesh('monitor_steel_grille', grillePanelGeo, matGrilleFrame));
    grillePanel.position.set(0, 0, 0.024 * S);
    baffleGroup.add(grillePanel);
    grillePanelGeo.dispose();

    mountSurfaceDecal('monitor_grille_perforation', grillePanel, matGrilleDecal, [grilleW * 0.94, grilleH * 0.90], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: baffleGroup
    });

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const clip = makeMesh(`monitor_grille_clip_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clipGeo, matAccentMetal);
        clip.position.set(sx * (grilleW * 0.46), sy * (grilleH * 0.45), 0.020 * S);
        baffleGroup.add(clip);
      }
    }
    clipGeo.dispose();

    const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5));
    const badgeFrame = markNamedPart(makeMesh('monitor_brand_badge', badgeFrameGeo, matAccentMetal));
    badgeFrame.position.set(0, -grilleH * 0.38, 0.029 * S);
    baffleGroup.add(badgeFrame);
    badgeFrameGeo.dispose();

    mountSurfaceDecal('monitor_brand_badge_face', badgeFrame, matBadgeDecal, [0.104 * S, 0.024 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: baffleGroup
    });
  }

  // 6. Top Deck Polish (Top-Down View Detail: Acoustic Spec Plate + Edge Trim)
  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.10 * S, 0.014 * S, L.topDeckD * 0.56, 0.005 * S, 2, 2.5));
  const topTrim = markNamedPart(makeMesh('monitor_top_deck_pad', topTrimGeo, matRubber));
  topTrim.position.set(0, L.yBaffleTop + 0.004 * S, (L.zBaffleTop + L.zRearTop) * 0.5);
  animGroup.add(topTrim);
  topTrimGeo.dispose();

  // 7. Rear Sloped Class-D Amplifier & I/O Panel (Back 3/4 View Detail)
  const rearGroup = makeGroup('monitor_rear_amp_assembly');
  rearGroup.position.set(0, L.rearMidY, L.rearMidZ);
  rearGroup.rotation.set(-L.rearSlopeAngle, Math.PI, 0);
  animGroup.add(rearGroup);

  const ampW = Math.min(L.cabW * 0.62, 0.36 * S);
  const ampH = Math.min(L.rearSlopeLen * 0.78, 0.145 * S);
  const ampPlateGeo = makeRecessedPanel(ampW, ampH, 0.020 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const ampPlate = markNamedPart(makeMesh('monitor_rear_amp_plate', ampPlateGeo, matMetal));
  ampPlate.position.set(0, 0, 0.003 * S);
  rearGroup.add(ampPlate);
  ampPlateGeo.dispose();

  // Cooling Heatsink Fins (Left side of rear amp plate)
  const finGeo = makeRoundedBox(0.007 * S, ampH * 0.68, 0.014 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const fin = makeMesh(`monitor_amp_heatsink_${i + 1}`, finGeo, matGrilleFrame);
    fin.position.set(-ampW * 0.36 + i * 0.016 * S, 0, 0.006 * S);
    rearGroup.add(fin);
  }
  finGeo.dispose();

  // OLED DSP Telemetry Display (Center-Upper of rear amp plate)
  const screenBezelGeo = makeRoundedBox(ampW * 0.34, ampH * 0.34, 0.010 * S, 0.003 * S, 1, 2.5);
  const screenBezel = markNamedPart(makeMesh('monitor_dsp_screen_bezel', screenBezelGeo, matRubber));
  screenBezel.position.set(ampW * 0.06, ampH * 0.18, 0.005 * S);
  rearGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('monitor_dsp_screen_face', screenBezel, matDspScreen, [ampW * 0.30, ampH * 0.28], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: rearGroup
  });

  // Dual XLR / Speakon Input & Link-Thru Jacks (Center-Lower)
  const jackCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rJack, 0],
    [L.rJack, 0.010 * S],
    [L.rJack * 0.72, 0.010 * S],
    [L.rJack * 0.72, 0.003 * S],
    [0, 0.003 * S]
  ], 12);
  const jackHoleGeo = new THREE.CylinderGeometry(L.rJack * 0.66, L.rJack * 0.66, 0.006 * S, 10);
  for (const [jIdx, jx] of [[1, 0.005 * S], [2, 0.048 * S]]) {
    const collar = makeMesh(`monitor_xlr_jack_${jIdx}`, jackCollarGeo, matRubber);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(jx, -ampH * 0.20, 0.004 * S);
    const hole = makeMesh(`monitor_xlr_cavity_${jIdx}`, jackHoleGeo, matDarkCavity);
    hole.rotation.x = Math.PI * 0.5;
    hole.position.set(jx, -ampH * 0.20, 0.007 * S);
    rearGroup.add(collar, hole);
  }
  jackCollarGeo.dispose();
  jackHoleGeo.dispose();

  // Rotary Gain & EQ Knobs + Power LED (Right side of rear amp plate)
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob, 0],
    [L.rKnob * 0.92, 0.015 * S],
    [L.rKnob * 0.78, 0.017 * S],
    [0, 0.017 * S]
  ], 12);
  for (const [kIdx, ky] of [[1, ampH * 0.16], [2, -ampH * 0.18]]) {
    const knob = makeMesh(`monitor_gain_knob_${kIdx}`, knobGeo, matAccentMetal);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(ampW * 0.34, ky, 0.004 * S);
    rearGroup.add(knob);
  }
  knobGeo.dispose();

  const rearLed = makeMesh('monitor_rear_power_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matLed, false);
  rearLed.position.set(ampW * 0.25, ampH * 0.26, 0.008 * S);
  rearGroup.add(rearLed);

  // Rear Tubular Steel Bumper / Cable-Guard Bar (Protects XLR plugs on stage)
  const guardSpanX = ampW * 0.56;
  const guardOutZ = L.zRear - 0.026 * S;
  const guardY = L.yRearMid - 0.020 * S;
  makeStrutBetween('monitor_rear_guard_bar', [-guardSpanX, guardY, guardOutZ], [guardSpanX, guardY, guardOutZ], 0.010 * S, matMetal, { parent: animGroup, embed: 0.004 * S });
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `monitor_rear_guard_post_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * guardSpanX, guardY, L.zRear + 0.024 * S],
      [sgn * guardSpanX, guardY, guardOutZ],
      0.010 * S,
      matMetal,
      { parent: animGroup, embed: 0.008 * S }
    );
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.yBaffleTop + 0.011 * S, (L.zBaffleTop + L.zRearTop) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cable_port', animGroup, [0, L.rearMidY - 0.02 * S, L.zRear - 0.01 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_monitor_body',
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