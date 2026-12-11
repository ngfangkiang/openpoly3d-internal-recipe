// Asset: retro_disc_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Top-loading retro hi-fi compact disc player with hollow optical bay, spinning disc, hinged acrylic lid, and optional flanking speakers.

export const meta = {
  id: 'retro_disc_player',
  name: 'Retro Disc Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'media_player', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'disc', 'cd', 'player', 'audio', 'hifi', 'music', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center spindle hub inside the recessed optical disc bay',
    top_stack: 'Top center of the hinged acrylic lid for stacking disc cases or small props',
    slot_1: 'Side auxiliary output zone for headphones or audio accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'midnight_hi_fi', 'cyber_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.64,
      step: 0.02
    },
    hasSideSpeakers: {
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
      step: 0.05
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Hi-Fi Deck',
      values: { colorway: 'classic_silver', accentColor: '', chassisWidth: 0.48, hasSideSpeakers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Deck',
      values: { colorway: 'cyber_cream', accentColor: '', chassisWidth: 0.38, hasSideSpeakers: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Studio Reference System',
      values: { colorway: 'midnight_hi_fi', accentColor: '#FF9E2C', chassisWidth: 0.64, hasSideSpeakers: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Listening Session',
      values: { colorway: 'midnight_hi_fi', accentColor: '#00E5FF', chassisWidth: 0.52, hasSideSpeakers: true, openAmount: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Cream Transport',
      values: { colorway: 'cyber_cream', accentColor: '#FF3B6B', chassisWidth: 0.58, hasSideSpeakers: false, openAmount: 0.30, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_cassette_boombox',
    'studio_monitor_headphones',
    'vintage_vinyl_crate',
    'desktop_equalizer_amp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'midnight_hi_fi', 'cyber_cream'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.38, 0.64, 0.48);
  const hasSideSpeakers = options.hasSideSpeakers !== undefined ? Boolean(options.hasSideSpeakers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasSideSpeakers, openAmount, nightMode, scale: scaleVal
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
    classic_silver: { chassis: '#C6CED8', trim: '#2E343D', metal: '#B8C4D0', accentMetal: '#D4A24C', cloth: '#39414C', disc: '#DCE8F5', led: '#00E5FF' },
    midnight_hi_fi: { chassis: '#3A414C', trim: '#1E232B', metal: '#98A4B3', accentMetal: '#E09F3E', cloth: '#252B33', disc: '#CFE2F7', led: '#FF9E2C' },
    cyber_cream:    { chassis: '#EAE2D2', trim: '#46413C', metal: '#BCC4CC', accentMetal: '#C95B48', cloth: '#59524B', disc: '#E4EDF7', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.026 * S;
  const rFoot = 0.028 * S;
  const deckW = chassisWidth * S;
  const deckH = 0.125 * S;
  const deckD = 0.38 * S;
  const borderW = 0.042 * S;
  const recessD = 0.048 * S;
  const deckTopY = footH + deckH;
  const bayFloorY = deckTopY - recessD;
  const innerW = deckW - 2 * borderW;
  const innerD = deckD - 2 * borderW;
  const rDisc = Math.min(innerW, innerD) * 0.42;
  const rSpindle = 0.022 * S;
  const discY = bayFloorY + 0.018 * S;
  const lidH = 0.026 * S;
  const lidW = deckW - 0.012 * S;
  const lidD = deckD - 0.012 * S;
  const lidRailW = 0.036 * S;
  const lidRailD = 0.036 * S;
  const lidHingeY = deckTopY;
  const lidHingeZ = -deckD * 0.5 + 0.008 * S;
  const spkW = 0.145 * S;
  const spkH = 0.185 * S;
  const spkD = 0.22 * S;
  const spkGap = 0.024 * S;
  const spkCenterX = deckW * 0.5 + spkGap + spkW * 0.5;
  const rWoofer = spkW * 0.34;
  const rTweeter = spkW * 0.16;
  const rKnob = 0.024 * S;
  const rJack = 0.011 * S;

  const L = strictLayout({
    S, footH, rFoot, deckW, deckH, deckD, borderW, recessD, deckTopY, bayFloorY,
    innerW, innerD, rDisc, rSpindle, discY, lidH, lidW, lidD, lidRailW, lidRailD,
    lidHingeY, lidHingeZ, spkW, spkH, spkD, spkGap, spkCenterX, rWoofer, rTweeter,
    rKnob, rJack, hasSideSpeakers
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const matChassis = makeMat('mat_player_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_player_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_player_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_player_accent', 'metal_hardware', {
    color: pal.accentMetal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_speaker_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matDisc = makeMat('mat_optical_disc', 'metal_hardware', {
    color: pal.disc, roughness: 0.14, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_lid_acrylic', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_player_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_player_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0C161F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D3A4C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#4FF2FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('TRK 04  03:42', 24, 68, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('HI-FI STEREO  24-BIT', 26, 102, w - 52);
    const bars = 18;
    for (let i = 0; i < bars; i++) {
      const bh = 16 + ((i * 19 + 7) % 34);
      ctx2d.fillStyle = i > 13 ? '#FF5E5B' : '#3CE8D5';
      ctx2d.fillRect(24 + i * 25, h - 22 - bh, 17, bh);
    }
  }, {
    width: 512, height: 192, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: '#3CE8D5', dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matDiscLabelDecal = makeCanvasDecal('mat_disc_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C849E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A3E59';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E09F3E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, -0.35, 1.35);
    ctx2d.lineTo(cx, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F5F0E6';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DIGITAL AUDIO', cx, cy - 36, w * 0.56);
    ctx2d.fillText('VOL. 01', cx, cy + 54, w * 0.46);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.35, clipCircle: true });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#98A4B3';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MODEL DP-9000', 22, 42, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('AC 120-240V  50/60Hz', 22, 72, w - 44);
    ctx2d.fillText('CLASS 1 LASER PRODUCT', 22, 100, w - 44);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.12, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_player_chassis) matByName.mat_player_chassis.color.set(p.chassis);
    if (matByName.mat_player_trim) matByName.mat_player_trim.color.set(p.trim);
    if (matByName.mat_player_metal) matByName.mat_player_metal.color.set(p.metal);
    if (matByName.mat_player_accent) matByName.mat_player_accent.color.set(p.accentMetal);
    if (matByName.mat_speaker_cloth) matByName.mat_speaker_cloth.color.set(p.cloth);
    if (matByName.mat_optical_disc) matByName.mat_optical_disc.color.set(p.disc);
    if (matByName.mat_player_led) {
      matByName.mat_player_led.color.set(gHex);
      setDayEmissive(matByName.mat_player_led, gHex, 0.22);
      setNightEmissive(matByName.mat_player_led, gHex, 1.45);
    }
    if (matByName.mat_player_display_decal) {
      setDayEmissive(matByName.mat_player_display_decal, '#3CE8D5', 0.20);
      setNightEmissive(matByName.mat_player_display_decal, gHex, 1.05);
    }
  });

  // 1. Hollow Main Chassis Base (+Y recessed optical bay)
  const baseGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.deckW, L.deckH, L.deckD, L.borderW, L.recessD, 0.014 * S, { upAxis: '+y' }
  ));
  const baseMesh = markNamedPart(makeMesh('player_chassis_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.deckH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Isolation feet + brass trim rings
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.88, L.footH], [0, L.footH]
  ], 14);
  const footRingGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 1.04, 0], [L.rFoot * 1.04, L.footH * 0.28], [0, L.footH * 0.28]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.deckW * 0.5 - 0.048 * S);
      const fz = sz * (L.deckD * 0.5 - 0.048 * S);
      const foot = makeMesh(`isolation_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const ring = makeMesh(`foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matAccent);
      ring.position.set(fx, L.footH * 0.55, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Optical Bay Interior (Platter + Laser Sled + Spinning Disc Pivot)
  const platterGeo = makeLatheProfile([
    [0, 0], [L.rDisc * 1.08, 0], [L.rDisc * 1.08, 0.012 * S], [L.rDisc * 1.02, 0.016 * S], [0, 0.016 * S]
  ], 24);
  const platterMesh = markNamedPart(makeMesh('optical_bay_platter', platterGeo, matTrim));
  platterMesh.position.set(0, L.bayFloorY - 0.004 * S, 0);
  animGroup.add(platterMesh);
  platterGeo.dispose();

  const sledGeo = makeRoundedBox(0.028 * S, 0.010 * S, L.rDisc * 0.62, 0.004 * S, 1, 2.4);
  const sledMesh = makeMesh('laser_pickup_sled', sledGeo, matMetal);
  sledMesh.position.set(L.rDisc * 0.34, L.bayFloorY + 0.011 * S, L.rDisc * 0.34);
  sledMesh.rotation.y = Math.PI * 0.25;
  animGroup.add(sledMesh);
  sledGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(0.008 * S, 10, 8);
  const lensMesh = makeMesh('laser_pickup_lens', lensGeo, matLed, false);
  lensMesh.position.set(L.rDisc * 0.42, L.bayFloorY + 0.017 * S, L.rDisc * 0.42);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const discPivot = markNamedPart(mountPivotAtLocal('disc_pivot', animGroup, [0, L.discY, 0], {
    role: 'disc_spindle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 45, spinAxis: 'y' }
  }));

  const spindleGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rSpindle * 1.15, -0.014 * S], [L.rSpindle * 1.15, 0.006 * S],
    [L.rSpindle * 0.72, 0.010 * S], [L.rSpindle * 0.62, 0.022 * S], [0, 0.024 * S]
  ], 18);
  const spindleMesh = markNamedPart(makeMesh('spindle_clamp_hub', spindleGeo, matMetal));
  discPivot.add(spindleMesh);
  spindleGeo.dispose();

  const discGeo = makeLatheProfile([
    [0, -0.003 * S], [L.rDisc * 0.99, -0.003 * S], [L.rDisc, 0],
    [L.rDisc * 0.99, 0.0035 * S], [0, 0.0035 * S]
  ], 32);
  const discMesh = markNamedPart(makeMesh('compact_disc', discGeo, matDisc));
  discPivot.add(discMesh);
  discGeo.dispose();

  mountSurfaceDecal('disc_top_label', discMesh, matDiscLabelDecal, [L.rDisc * 1.72, L.rDisc * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0032 * S,
    parent: discPivot
  });

  // 3. Front Control Fascia (+Z)
  const frontZ = L.deckD * 0.5;
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.94, 0.022 * S, 0.022 * S, 0.006 * S, 2, smoothVal));
  const frontLip = makeMesh('front_lower_lip', frontLipGeo, matTrim);
  frontLip.position.set(0, L.footH + 0.016 * S, frontZ + 0.004 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const dispW = Math.min(L.deckW * 0.36, 0.185 * S);
  const dispH = 0.056 * S;
  const dispX = -L.deckW * 0.25;
  const dispY = L.footH + L.deckH * 0.58;
  const dispFrameGeo = makeRecessedPanel(dispW, dispH, 0.018 * S, 0.008 * S, 0.007 * S, 0.004 * S, { upAxis: '+z' });
  const dispFrame = markNamedPart(makeMesh('front_display_bezel', dispFrameGeo, matTrim));
  dispFrame.position.set(dispX, dispY, frontZ + 0.008 * S);
  animGroup.add(dispFrame);
  dispFrameGeo.dispose();

  mountSurfaceDecal('front_oled_display', dispFrame, matDisplayDecal, [dispW - 0.018 * S, dispH - 0.018 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.005 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const dispGlassGeo = makeRoundedBox(dispW - 0.014 * S, dispH - 0.014 * S, 0.004 * S, 0.002 * S, 1, 2.2);
  const dispGlass = makeMesh('front_display_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(dispX, dispY, frontZ + 0.018 * S);
  animGroup.add(dispGlass);
  dispGlassGeo.dispose();

  // Tactile transport buttons
  const btnW = 0.022 * S;
  const btnH = 0.018 * S;
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(btnW, btnH, 0.018 * S, 0.004 * S, 1, 2.6));
  const btnCount = 5;
  const btnStep = 0.028 * S;
  const btnStartX = 0.008 * S;
  for (let i = 0; i < btnCount; i++) {
    const bx = btnStartX + (i - 1.5) * btnStep;
    const isPlay = i === 1;
    const btn = makeMesh(`transport_btn_${i + 1}`, btnGeo, isPlay ? matAccent : matMetal);
    btn.position.set(bx, L.footH + L.deckH * 0.56, frontZ + 0.007 * S);
    animGroup.add(btn);
    if (isPlay) {
      const barGeo = makeRoundedBox(btnW * 0.72, 0.0045 * S, 0.006 * S, 0.0015 * S, 1, 2.0);
      const bar = makeMesh('play_status_led', barGeo, matLed, false);
      bar.position.set(bx, L.footH + L.deckH * 0.73, frontZ + 0.008 * S);
      animGroup.add(bar);
      barGeo.dispose();
    }
  }
  btnGeo.dispose();

  const pwrLedGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  const pwrLed = makeMesh('power_status_led', pwrLedGeo, matLed, false);
  pwrLed.position.set(-L.deckW * 0.44, L.footH + L.deckH * 0.72, frontZ + 0.005 * S);
  animGroup.add(pwrLed);
  pwrLedGeo.dispose();

  // Rotary volume knob pivot on front-right
  const knobX = L.deckW * 0.36;
  const knobY = L.footH + L.deckH * 0.56;
  const knobPivot = markNamedPart(mountPivotAtLocal('volume_knob_pivot', animGroup, [knobX, knobY, frontZ + 0.006 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-140, 140] }
  }));
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.08, 0], [L.rKnob * 1.08, 0.006 * S],
    [L.rKnob, 0.009 * S], [L.rKnob * 0.96, 0.024 * S], [L.rKnob * 0.84, 0.028 * S], [0, 0.028 * S]
  ], 20);
  const knobMesh = makeMesh('volume_knob_dial', knobGeo, matMetal);
  knobMesh.rotation.x = Math.PI * 0.5;
  knobPivot.add(knobMesh);
  knobGeo.dispose();

  const knobMarkerGeo = makeRoundedBox(0.004 * S, 0.011 * S, 0.005 * S, 0.0015 * S, 1, 2.0);
  const knobMarker = makeMesh('volume_knob_marker', knobMarkerGeo, matLed, false);
  knobMarker.position.set(0, L.rKnob * 0.52, 0.029 * S);
  knobPivot.add(knobMarker);
  knobMarkerGeo.dispose();

  // Headphone 6.35mm jack collar
  const jackGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.25, 0], [L.rJack * 1.25, 0.008 * S],
    [L.rJack * 0.75, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const jackMesh = makeMesh('headphone_jack_collar', jackGeo, matAccent);
  jackMesh.rotation.x = Math.PI * 0.5;
  jackMesh.position.set(L.deckW * 0.44, L.footH + L.deckH * 0.34, frontZ + 0.002 * S);
  animGroup.add(jackMesh);
  jackGeo.dispose();

  // 4. Rear Panel Details (-Z face for back_34 richness)
  const rearZ = -L.deckD * 0.5;
  const sinkBaseGeo = makeRoundedBox(0.11 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const sinkBase = makeMesh('rear_heatsink_base', sinkBaseGeo, matTrim);
  sinkBase.position.set(-L.deckW * 0.28, L.footH + L.deckH * 0.50, rearZ - 0.005 * S);
  animGroup.add(sinkBase);
  sinkBaseGeo.dispose();

  const finGeo = makeRoundedBox(0.008 * S, 0.064 * S, 0.018 * S, 0.002 * S, 1, 2.2);
  for (let f = 0; f < 5; f++) {
    const fin = makeMesh(`rear_heatsink_fin_${f + 1}`, finGeo, matTrim);
    fin.position.set(-L.deckW * 0.28 + (f - 2) * 0.022 * S, L.footH + L.deckH * 0.50, rearZ - 0.015 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rcaGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.016 * S], [0.006 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  for (const [idx, ox, matRca] of [[1, 0.10 * S, matAccent], [2, 0.132 * S, matMetal]]) {
    const rca = makeMesh(`rear_rca_out_${idx}`, rcaGeo, matRca);
    rca.rotation.x = -Math.PI * 0.5;
    rca.position.set(ox, L.footH + L.deckH * 0.52, rearZ + 0.004 * S);
    animGroup.add(rca);
  }
  rcaGeo.dispose();

  const acInletGeo = makeRecessedPanel(0.044 * S, 0.032 * S, 0.014 * S, 0.006 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const acInlet = makeMesh('rear_ac_inlet', acInletGeo, matTrim);
  acInlet.position.set(L.deckW * 0.36, L.footH + L.deckH * 0.48, rearZ - 0.005 * S);
  animGroup.add(acInlet);
  acInletGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', baseMesh, matRearPlateDecal, [0.115 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [0.01 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Hinged Top Acrylic Lid (hinge_mechanism contract: zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.position.set(sx * (L.lidW * 0.32), L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidRailD, 0.007 * S, 2, smoothVal));
  const lidRearRail = markNamedPart(makeMesh('lid_rail_rear', fbRailGeo, matChassis));
  lidRearRail.position.set(0, L.lidH * 0.5, L.lidRailD * 0.5);
  lidOffset.add(lidRearRail);

  const lidFrontRail = markNamedPart(makeMesh('lid_rail_front', fbRailGeo, matChassis));
  lidFrontRail.position.set(0, L.lidH * 0.5, L.lidD - L.lidRailD * 0.5);
  lidOffset.add(lidFrontRail);
  fbRailGeo.dispose();

  const sideRailLen = Math.max(0.04 * S, L.lidD - 2 * L.lidRailD);
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidRailW, L.lidH - 0.002 * S, sideRailLen, 0.006 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const sRail = makeMesh(`lid_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matChassis);
    sRail.position.set(sx * (L.lidW * 0.5 - L.lidRailW * 0.5), L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(sRail);
  }
  sideRailGeo.dispose();

  const winW = Math.max(0.06 * S, L.lidW - 2 * L.lidRailW + 0.008 * S);
  const winD = Math.max(0.06 * S, L.lidD - 2 * L.lidRailD + 0.008 * S);
  const winGeo = makeRoundedBox(winW, 0.008 * S, winD, 0.002 * S, 1, 2.2);
  const winMesh = markNamedPart(makeMesh('lid_viewing_window', winGeo, matGlass, false));
  winMesh.position.set(0, L.lidH * 0.62, L.lidD * 0.5);
  lidOffset.add(winMesh);
  winGeo.dispose();

  const trimStripGeo = makeRoundedBox(L.lidW * 0.68, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const trimStrip = makeMesh('lid_front_accent_strip', trimStripGeo, matAccent);
  trimStrip.position.set(0, L.lidH + 0.002 * S, L.lidD - L.lidRailD * 0.5);
  lidOffset.add(trimStrip);
  trimStripGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const lidTab = makeMesh('lid_lift_tab', tabGeo, matMetal);
  lidTab.position.set(0, L.lidH * 0.35, L.lidD + 0.008 * S);
  lidOffset.add(lidTab);
  tabGeo.dispose();

  // 6. Optional Flanking Stereo Speaker Pods (structure knob)
  if (L.hasSideSpeakers) {
    const spkBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.spkW, L.spkH, L.spkD, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.94 }
    ));
    const grilleGeo = makeRoundedBox(L.spkW * 0.80, L.spkH * 0.82, 0.014 * S, 0.006 * S, 2, 2.3);
    const wooferRingGeo = new THREE.TorusGeometry(L.rWoofer, 0.007 * S, 8, 20);
    const wooferConeGeo = makeLatheProfile([
      [0, 0], [L.rWoofer * 0.95, 0], [L.rWoofer * 0.88, 0.009 * S],
      [L.rWoofer * 0.32, 0.004 * S], [L.rWoofer * 0.24, 0.013 * S], [0, 0.015 * S]
    ], 18);
    const tweeterGeo = new THREE.TorusGeometry(L.rTweeter, 0.005 * S, 8, 16);
    const portGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.018 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const spkFootGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.018 * S, L.footH * 0.85], [0, L.footH * 0.85]
    ], 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * L.spkCenterX;
      const spkFootY = L.footH * 0.85;

      const spkBody = markNamedPart(makeMesh(`speaker_cabinet_${sideTag}`, spkBoxGeo, matChassis));
      spkBody.position.set(cx, spkFootY + L.spkH * 0.5, 0);
      animGroup.add(spkBody);

      for (const fx of [-1, 1]) {
        for (const fz of [-1, 1]) {
          const sf = makeMesh(`speaker_foot_${sideTag}_${fx > 0 ? 'o' : 'i'}_${fz > 0 ? 'f' : 'b'}`, spkFootGeo, matTrim);
          sf.position.set(cx + fx * (L.spkW * 0.30), 0, fz * (L.spkD * 0.30));
          animGroup.add(sf);
        }
      }

      const grille = makeMesh(`speaker_grille_${sideTag}`, grilleGeo, matCloth);
      grille.position.set(cx, spkFootY + L.spkH * 0.50, L.spkD * 0.5 + 0.003 * S);
      animGroup.add(grille);

      const wRing = makeMesh(`speaker_woofer_ring_${sideTag}`, wooferRingGeo, matAccent);
      wRing.position.set(cx, spkFootY + L.spkH * 0.36, L.spkD * 0.5 + 0.012 * S);
      animGroup.add(wRing);

      const wCone = makeMesh(`speaker_woofer_cone_${sideTag}`, wooferConeGeo, matTrim);
      wCone.rotation.x = Math.PI * 0.5;
      wCone.position.set(cx, spkFootY + L.spkH * 0.36, L.spkD * 0.5 + 0.006 * S);
      animGroup.add(wCone);

      const tw = makeMesh(`speaker_tweeter_${sideTag}`, tweeterGeo, matMetal);
      tw.position.set(cx, spkFootY + L.spkH * 0.74, L.spkD * 0.5 + 0.012 * S);
      animGroup.add(tw);

      const port = makeMesh(`speaker_bass_port_${sideTag}`, portGeo, matTrim);
      port.rotation.x = -Math.PI * 0.5;
      port.position.set(cx, spkFootY + L.spkH * 0.56, -L.spkD * 0.5 + 0.003 * S);
      animGroup.add(port);

      // Acoustic dock strut + braided rear cable bridging speaker to main deck
      makeStrutBetween(
        `speaker_dock_bridge_${sideTag}`,
        [sx * (L.deckW * 0.5 - 0.012 * S), L.footH + 0.032 * S, 0],
        [cx - sx * (L.spkW * 0.5 - 0.012 * S), L.footH + 0.032 * S, 0],
        0.010 * S,
        matTrim,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );

      const cablePts = [
        [sx * (L.deckW * 0.42), L.footH + 0.052 * S, -L.deckD * 0.48],
        [sx * (L.deckW * 0.50 + L.spkGap * 0.5), L.footH + 0.036 * S, -L.deckD * 0.56],
        [cx, L.footH + 0.048 * S, -L.spkD * 0.46]
      ];
      const cableGeo = makeTaperedTube(cablePts, 0.0055 * S, 12, 8);
      const cableMesh = makeMesh(`speaker_audio_cable_${sideTag}`, cableGeo, matTrim);
      animGroup.add(cableMesh);
      cableGeo.dispose();
    }

    spkBoxGeo.dispose();
    grilleGeo.dispose();
    wooferRingGeo.dispose();
    wooferConeGeo.dispose();
    tweeterGeo.dispose();
    portGeo.dispose();
    spkFootGeo.dispose();
  }

  // 7. Sockets & Collider
  addSocket('interior_socket', animGroup, [0, L.discY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.deckW * 0.5 + (L.hasSideSpeakers ? L.spkW + L.spkGap : 0) + 0.02 * S, L.footH + L.deckH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_disc_player_body',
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