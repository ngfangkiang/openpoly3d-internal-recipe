// Asset: speaker_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Retro Hi-Fi Speaker Box with recessed dual-driver baffle, top EQ/VU control bay, and hinged smoked-glass dust cover.
export const meta = {
  id: 'speaker_box',
  name: 'Retro Hi-Fi Speaker Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'audio_emitter', 'customizable_colorway'],
  sceneTags: ['retro', 'speaker', 'audio', 'hifi', 'music', 'studio', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top recessed EQ and VU-meter control bay for status VFX or small accessories',
    top_stack: 'Top center of closed dust cover for stacking vinyl sleeves, figurines, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_vintage',
      options: ['walnut_vintage', 'studio_obsidian', 'cream_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    hasSideHandles: {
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
      label: 'Walnut Hi-Fi Monitor',
      values: { colorway: 'walnut_vintage', accentColor: '', cabinetHeight: 0.78, hasSideHandles: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bookshelf Speaker',
      values: { colorway: 'cream_retro', accentColor: '', cabinetHeight: 0.56, hasSideHandles: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Studio Tower Cabinet',
      values: { colorway: 'studio_obsidian', accentColor: '', cabinetHeight: 1.04, hasSideHandles: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Session Monitor',
      values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', cabinetHeight: 0.84, hasSideHandles: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Century Cream Box',
      values: { colorway: 'cream_retro', accentColor: '#FF9E2C', cabinetHeight: 0.68, hasSideHandles: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_turntable',
    'retro_cassette_deck',
    'studio_mixing_console',
    'desktop_crt_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_vintage', 'studio_obsidian', 'cream_retro'], 'walnut_vintage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 0.56, 1.04, 0.78);
  const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasSideHandles, openAmount, nightMode, scale: scaleVal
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
    walnut_vintage:  { wood: '#8B5A34', baffle: '#2D3138', metal: '#D4A24C', iron: '#3A404A', led: '#FF9E2C', rubber: '#262A30' },
    studio_obsidian: { wood: '#353B44', baffle: '#23272E', metal: '#B8C4D0', iron: '#2A3038', led: '#00E5FF', rubber: '#1F2329' },
    cream_retro:     { wood: '#E8DBC5', baffle: '#3D352E', metal: '#D6A652', iron: '#4B433B', led: '#FF5A4E', rubber: '#322C26' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_vintage;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = 0.46 * S;
  const cabH = cabinetHeight * S;
  const cabD = 0.38 * S;
  const footH = 0.042 * S;
  const baffleBorder = 0.036 * S;
  const baffleRecess = 0.030 * S;
  const baffleFaceZ = cabD * 0.5 - baffleRecess;
  const bayW = cabW - 0.036 * S;
  const bayH = 0.068 * S;
  const bayD = cabD - 0.036 * S;
  const bayBaseY = footH + cabH - 0.006 * S;
  const lidH = 0.044 * S;
  const lidHingeY = bayBaseY + bayH;
  const lidHingeZ = -bayD * 0.5;
  const rWoofer = Math.min(cabW * 0.33, cabH * 0.215);
  const rTweeter = Math.min(cabW * 0.15, cabH * 0.102);
  const rPort = Math.min(cabW * 0.085, cabH * 0.055);
  const wooferY = footH + cabH * 0.39;
  const tweeterY = footH + cabH * 0.77;
  const portX = cabW * 0.24;
  const portY = footH + cabH * 0.135;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, baffleBorder, baffleRecess, baffleFaceZ,
    bayW, bayH, bayD, bayBaseY, lidH, lidHingeY, lidHingeZ,
    rWoofer, rTweeter, rPort, wooferY, tweeterY, portX, portY, smooth
  });

  const matWood = makeMat('mat_speaker_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matBaffle = makeMat('mat_speaker_baffle', 'primary_surface', {
    color: pal.baffle, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
  });
  const matRubber = makeMat('mat_speaker_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.62, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_speaker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_speaker_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matDustCap = makeMat('mat_speaker_dustcap', 'secondary_trim', {
    color: '#20242A', roughness: 0.22, metalness: 0.18
  });
  const matTerminalRed = makeMat('mat_speaker_term_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_speaker_glass', 'glass_clear', {
    color: '#B8D4E3', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_speaker_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matVuDecal = makeCanvasDecal('mat_speaker_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1B16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F5E4B8';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#3A3228';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.92, h * 0.62, Math.PI * 1.18, Math.PI * 1.66);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.92, h * 0.62, Math.PI * 1.66, Math.PI * 1.82);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#222222';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.90);
    ctx2d.lineTo(w * 0.64, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B241D';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VU -20   0   +3 dB', w * 0.5, h * 0.80, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.28, metalness: 0.08, transparent: false,
    dayEmissive: '#FFE2A8', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFB84D', nightEmissiveIntensity: 1.15
  });

  const matBadgeDecal = makeCanvasDecal('mat_speaker_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HI-FI MK.IV', w * 0.5, h * 0.64, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35, transparent: false });

  const matRearSpecDecal = makeCanvasDecal('mat_speaker_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8F9AA8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACOUSTIC MONITOR 8 OHM', w * 0.5, h * 0.42, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#A8B4C4';
    ctx2d.fillText('120W RMS · 42Hz-22kHz', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_vintage;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_speaker_wood) matByName.mat_speaker_wood.color.set(p.wood);
    if (matByName.mat_speaker_baffle) matByName.mat_speaker_baffle.color.set(p.baffle);
    if (matByName.mat_speaker_metal) matByName.mat_speaker_metal.color.set(p.metal);
    if (matByName.mat_speaker_iron) matByName.mat_speaker_iron.color.set(p.iron);
    if (matByName.mat_speaker_rubber) matByName.mat_speaker_rubber.color.set(p.rubber);
    if (matByName.mat_speaker_led) {
      matByName.mat_speaker_led.color.set(gHex);
      setDayEmissive(matByName.mat_speaker_led, gHex, 0.22);
      setNightEmissive(matByName.mat_speaker_led, gHex, 1.35);
    }
    if (matByName.mat_speaker_vu_decal) {
      setDayEmissive(matByName.mat_speaker_vu_decal, '#FFE2A8', 0.14);
      setNightEmissive(matByName.mat_speaker_vu_decal, '#FFB84D', 1.15);
    }
  });

  // 1. Main Acoustic Cabinet Shell with True Recessed Front Baffle
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.baffleBorder, L.baffleRecess, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('speaker_cabinet', cabGeo, matWood));
  cabMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const baffleBackingGeo = makeRoundedBox(
    L.cabW - L.baffleBorder * 2.04,
    L.cabH - L.baffleBorder * 2.04,
    0.014 * S,
    0.004 * S,
    1,
    L.smooth
  );
  const baffleBacking = markNamedPart(makeMesh('speaker_baffle_plate', baffleBackingGeo, matBaffle));
  baffleBacking.position.set(0, L.footH + L.cabH * 0.5, L.baffleFaceZ + 0.005 * S);
  animGroup.add(baffleBacking);
  baffleBackingGeo.dispose();

  const driverZ = L.baffleFaceZ + 0.012 * S;

  // 2. Four Damped Isolation Feet (Conical Brass + Rubber Base)
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.010 * S],
    [0.024 * S, 0.014 * S],
    [0.034 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.032 * S, 0.009 * S],
    [0, 0.009 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.068 * S);
      const fz = sz * (L.cabD * 0.5 - 0.064 * S);
      const foot = makeMesh(`speaker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const pad = makeMesh(`speaker_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);
    }
  }
  footGeo.dispose();
  footPadGeo.dispose();

  // 3. Hero Main Woofer Assembly (Trim Ring + Rubber Surround + Concave Cone + Dust Cap + Bolts)
  const segRadial = lodSeg(26, 16);
  const wooferRingGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rWoofer * 1.06, -0.010 * S],
    [L.rWoofer * 1.06, 0.008 * S],
    [L.rWoofer * 0.99, 0.014 * S],
    [L.rWoofer * 0.90, 0.012 * S],
    [L.rWoofer * 0.88, -0.004 * S],
    [0, -0.004 * S]
  ], segRadial);
  const wooferRing = markNamedPart(makeMesh('woofer_trim_ring', wooferRingGeo, matMetal));
  wooferRing.rotation.x = Math.PI * 0.5;
  wooferRing.position.set(0, L.wooferY, driverZ);
  animGroup.add(wooferRing);
  wooferRingGeo.dispose();

  const wooferSurroundGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rWoofer * 0.89, -0.006 * S],
    [L.rWoofer * 0.88, 0.012 * S],
    [L.rWoofer * 0.82, 0.019 * S],
    [L.rWoofer * 0.75, 0.011 * S],
    [L.rWoofer * 0.73, 0.004 * S],
    [0, -0.006 * S]
  ], segRadial);
  const wooferSurround = markNamedPart(makeMesh('woofer_surround', wooferSurroundGeo, matRubber));
  wooferSurround.rotation.x = Math.PI * 0.5;
  wooferSurround.position.set(0, L.wooferY, driverZ);
  animGroup.add(wooferSurround);
  wooferSurroundGeo.dispose();

  const wooferConeGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rWoofer * 0.75, 0.006 * S],
    [L.rWoofer * 0.52, -0.008 * S],
    [L.rWoofer * 0.28, -0.018 * S],
    [0, -0.018 * S]
  ], segRadial);
  const wooferCone = markNamedPart(makeMesh('woofer_cone', wooferConeGeo, matBaffle));
  wooferCone.rotation.x = Math.PI * 0.5;
  wooferCone.position.set(0, L.wooferY, driverZ + 0.004 * S);
  animGroup.add(wooferCone);
  wooferConeGeo.dispose();

  const dustCapGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rWoofer * 0.29, -0.014 * S],
    [L.rWoofer * 0.26, -0.001 * S],
    [L.rWoofer * 0.16, 0.010 * S],
    [0, 0.014 * S]
  ], lodSeg(18, 12));
  const dustCap = markNamedPart(makeMesh('woofer_dust_cap', dustCapGeo, matDustCap));
  dustCap.rotation.x = Math.PI * 0.5;
  dustCap.position.set(0, L.wooferY, driverZ + 0.006 * S);
  animGroup.add(dustCap);
  dustCapGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.008 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = makeMesh(`woofer_bolt_${i + 1}`, boltGeo, matIron);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(
      Math.cos(ang) * L.rWoofer * 0.97,
      L.wooferY + Math.sin(ang) * L.rWoofer * 0.97,
      driverZ + 0.012 * S
    );
    animGroup.add(bolt);
  }

  // 4. Upper Dome Tweeter + Waveguide Horn
  const tweeterRingGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rTweeter * 1.10, -0.008 * S],
    [L.rTweeter * 1.10, 0.008 * S],
    [L.rTweeter * 0.92, 0.013 * S],
    [L.rTweeter * 0.58, 0.002 * S],
    [0, -0.004 * S]
  ], lodSeg(22, 14));
  const tweeterRing = markNamedPart(makeMesh('tweeter_waveguide', tweeterRingGeo, matMetal));
  tweeterRing.rotation.x = Math.PI * 0.5;
  tweeterRing.position.set(0, L.tweeterY, driverZ);
  animGroup.add(tweeterRing);
  tweeterRingGeo.dispose();

  const tweeterDomeGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rTweeter * 0.54, -0.004 * S],
    [L.rTweeter * 0.44, 0.009 * S],
    [L.rTweeter * 0.24, 0.016 * S],
    [0, 0.018 * S]
  ], lodSeg(16, 10));
  const tweeterDome = markNamedPart(makeMesh('tweeter_dome', tweeterDomeGeo, matDustCap));
  tweeterDome.rotation.x = Math.PI * 0.5;
  tweeterDome.position.set(0, L.tweeterY, driverZ + 0.002 * S);
  animGroup.add(tweeterDome);
  tweeterDomeGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const tBolt = makeMesh(`tweeter_bolt_${i + 1}`, boltGeo, matIron);
    tBolt.rotation.x = Math.PI * 0.5;
    tBolt.position.set(
      Math.cos(ang) * L.rTweeter * 0.99,
      L.tweeterY + Math.sin(ang) * L.rTweeter * 0.99,
      driverZ + 0.011 * S
    );
    animGroup.add(tBolt);
  }
  boltGeo.dispose();

  // 5. Bass-Reflex Acoustic Port + Front Brand Badge + Power LED
  const portGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rPort * 1.12, -0.014 * S],
    [L.rPort * 1.12, 0.008 * S],
    [L.rPort * 0.92, 0.011 * S],
    [L.rPort * 0.72, -0.010 * S],
    [0, -0.010 * S]
  ], lodSeg(18, 12));
  const portMesh = markNamedPart(makeMesh('bass_reflex_port', portGeo, matIron));
  portMesh.rotation.x = Math.PI * 0.5;
  portMesh.position.set(L.portX, L.portY, driverZ);
  animGroup.add(portMesh);
  portGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, L.smooth));
  const badgePlate = markNamedPart(makeMesh('front_brand_badge', badgePlateGeo, matIron));
  badgePlate.position.set(-L.cabW * 0.16, L.portY, driverZ + 0.003 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('front_brand_decal', badgePlate, matBadgeDecal, [0.118 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const ledBezelGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.013 * S, -0.006 * S],
    [0.013 * S, 0.008 * S],
    [0.008 * S, 0.009 * S],
    [0, 0.005 * S]
  ], 12);
  const ledBezel = makeMesh('power_led_bezel', ledBezelGeo, matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.cabW * 0.28, L.tweeterY + L.rTweeter * 0.65, driverZ);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledDot = markNamedPart(makeMesh('power_led_lamp', new THREE.SphereGeometry(0.0085 * S, 10, 8), matLed, false));
  ledDot.position.set(L.cabW * 0.28, L.tweeterY + L.rTweeter * 0.65, driverZ + 0.009 * S);
  animGroup.add(ledDot);

  // 6. Optional Heavy Corner Protectors & Recessed Side Carry Handles (Structure Knob)
  if (hasSideHandles) {
    const handleWellGeo = makeRecessedPanel(0.024 * S, 0.115 * S, 0.165 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' });
    const handleWellGeoL = makeRecessedPanel(0.024 * S, 0.115 * S, 0.165 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' });
    const gripBarGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.115 * S, 10);
    for (const sx of [-1, 1]) {
      const well = markNamedPart(makeMesh(
        `side_handle_well_${sx > 0 ? 'l' : 'r'}`,
        sx > 0 ? handleWellGeo : handleWellGeoL,
        matIron
      ));
      well.position.set(sx * (L.cabW * 0.5 + 0.003 * S), L.footH + L.cabH * 0.56, 0);
      animGroup.add(well);

      const bar = makeMesh(`side_handle_bar_${sx > 0 ? 'l' : 'r'}`, gripBarGeo, matMetal);
      bar.rotation.x = Math.PI * 0.5;
      bar.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.footH + L.cabH * 0.56, 0);
      animGroup.add(bar);
    }
    handleWellGeo.dispose();
    handleWellGeoL.dispose();
    gripBarGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.012 * S, 1, L.smooth));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const capBot = makeMesh(`corner_guard_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
        capBot.position.set(sx * (L.cabW * 0.5 - 0.018 * S), L.footH + 0.022 * S, sz * (L.cabD * 0.5 - 0.018 * S));
        animGroup.add(capBot);

        const capTop = makeMesh(`corner_guard_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
        capTop.position.set(sx * (L.cabW * 0.5 - 0.018 * S), L.footH + L.cabH - 0.022 * S, sz * (L.cabD * 0.5 - 0.018 * S));
        animGroup.add(capTop);
      }
    }
    cornerGeo.dispose();
  }

  // 7. Rear Amplifier Panel, Heatsink Fins, Binding Posts & Serial Plate (Back-3/4 Polish)
  const ampW = L.cabW * 0.72;
  const ampH = L.cabH * 0.54;
  const ampY = L.footH + L.cabH * 0.48;
  const ampGeo = makeRecessedPanel(ampW, ampH, 0.024 * S, 0.018 * S, 0.011 * S, 0.005 * S, { upAxis: '-z' });
  const ampPlate = markNamedPart(makeMesh('rear_amp_plate', ampGeo, matIron));
  ampPlate.position.set(0, ampY, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(ampPlate);
  ampGeo.dispose();

  const finCount = 6;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, ampH * 0.42, 0.026 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < finCount; i++) {
    const fx = ((i / (finCount - 1)) - 0.5) * (ampW * 0.68);
    const fin = makeMesh(`rear_heatsink_fin_${i + 1}`, finGeo, matIron);
    fin.position.set(fx, ampY + ampH * 0.16, -L.cabD * 0.5 - 0.014 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.014 * S],
    [0.011 * S, 0.024 * S],
    [0.006 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  for (const [tag, px, matP] of [['pos', -0.055 * S, matTerminalRed], ['neg', 0.055 * S, matMetal]]) {
    const post = makeMesh(`rear_binding_post_${tag}`, postGeo, matP);
    post.rotation.x = -Math.PI * 0.5;
    post.position.set(px, ampY - ampH * 0.22, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(post);
  }
  postGeo.dispose();

  const specPlateGeo = makeRoundedBox(ampW * 0.72, 0.068 * S, 0.010 * S, 0.003 * S, 1, L.smooth);
  const specPlate = makeMesh('rear_spec_plate', specPlateGeo, matBaffle);
  specPlate.position.set(0, L.footH + L.cabH * 0.14, -L.cabD * 0.5 - 0.003 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', specPlate, matRearSpecDecal, [ampW * 0.66, 0.056 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 8. Top Recessed EQ & VU-Meter Control Bay
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.024 * S, L.bayH * 0.60, 0.009 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('top_control_bay', bayGeo, matWood));
  bayMesh.position.set(0, L.bayBaseY + L.bayH * 0.5, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayFloorY = L.bayBaseY + L.bayH * 0.40;
  const vuBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.58, 0.018 * S, L.bayD * 0.36, 0.004 * S, 1, L.smooth));
  const vuBlock = markNamedPart(makeMesh('vu_meter_housing', vuBlockGeo, matIron));
  vuBlock.position.set(0, bayFloorY + 0.009 * S, -L.bayD * 0.17);
  animGroup.add(vuBlock);
  vuBlockGeo.dispose();

  mountSurfaceDecal('vu_meter_face', vuBlock, matVuDecal, [L.bayW * 0.52, L.bayD * 0.30], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rKnob = 0.024 * S;
  const knobGeo = makeLatheProfile([
    [0, 0],
    [rKnob * 1.15, 0],
    [rKnob * 1.15, 0.006 * S],
    [rKnob, 0.008 * S],
    [rKnob * 0.94, 0.026 * S],
    [rKnob * 0.80, 0.030 * S],
    [0, 0.030 * S]
  ], 14);
  const tickGeo = makeRoundedBox(0.004 * S, 0.004 * S, rKnob * 0.72, 0.001 * S, 1, 2.6);
  const eqPositions = [
    ['bass', -L.bayW * 0.28],
    ['mid', 0],
    ['treble', L.bayW * 0.28]
  ];
  for (const [idx, [kName, kx]] of eqPositions.entries()) {
    const knob = markNamedPart(makeMesh(`eq_knob_${kName}`, knobGeo, matMetal));
    knob.position.set(kx, bayFloorY, L.bayD * 0.20);
    animGroup.add(knob);

    const tick = makeMesh(`eq_knob_tick_${kName}`, tickGeo, matIron);
    tick.position.set(kx, bayFloorY + 0.031 * S, L.bayD * 0.20);
    tick.rotation.y = (idx - 1) * 0.65;
    animGroup.add(tick);
  }
  knobGeo.dispose();
  tickGeo.dispose();

  // 9. Hinged Smoked-Glass Dust Cover (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const railT = 0.020 * S;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railT, L.lidH, L.bayD, 0.006 * S, 1, L.smooth));
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - railT * 2.04, L.lidH, railT, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const sRail = makeMesh(`lid_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetal);
    sRail.position.set(sx * (L.bayW * 0.5 - railT * 0.5), L.lidH * 0.5, L.bayD * 0.5);
    lidOffset.add(sRail);
  }
  for (const [tag, rz] of [['rear', railT * 0.5], ['front', L.bayD - railT * 0.5]]) {
    const fbRail = makeMesh(`lid_rail_${tag}`, fbRailGeo, matMetal);
    fbRail.position.set(0, L.lidH * 0.5, rz);
    lidOffset.add(fbRail);
  }
  sideRailGeo.dispose();
  fbRailGeo.dispose();

  const glassGeo = makeRoundedBox(L.bayW - railT * 1.9, 0.008 * S, L.bayD - railT * 1.9, 0.002 * S, 1, 2.5);
  const glassPane = markNamedPart(makeMesh('lid_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(0, L.lidH - 0.008 * S, L.bayD * 0.5);
  lidOffset.add(glassPane);
  glassGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, L.smooth));
  const liftTab = makeMesh('lid_lift_tab', liftTabGeo, matIron);
  liftTab.position.set(0, 0.014 * S, L.bayD + 0.009 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
    hinge.position.set(sx * (L.bayW * 0.30), 0.002 * S, -0.004 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_speaker_cabinet',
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