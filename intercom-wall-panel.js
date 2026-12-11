// Asset: intercom_wall_panel | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted retro-industrial intercom panel with hinged weather cover, tactile keypad, CRT status display, optional camera hood, and corded side handset.

export const meta = {
  id: 'intercom_wall_panel',
  name: 'Intercom Wall Panel',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_panel', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['intercom', 'wall_panel', 'retro_tech', 'security', 'doorbell', 'keypad', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed keypad bay for status or interaction VFX',
    top_stack: 'Top crown of the intercom housing for auxiliary beacons or sensors',
    wall_mount: 'Rear wall-contact junction port for conduit or surface mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'retro_cream', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.02
    },
    hasHandset: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCameraHood: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Intercom',
      values: { colorway: 'brushed_steel', accentColor: '', panelHeight: 0.48, hasHandset: true, hasCameraHood: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Entry Buzzer',
      values: { colorway: 'retro_cream', accentColor: '', panelHeight: 0.38, hasHandset: false, hasCameraHood: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Deluxe Security Station',
      values: { colorway: 'industrial_hazard', accentColor: '', panelHeight: 0.62, hasHandset: true, hasCameraHood: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Active',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', panelHeight: 0.50, hasHandset: true, hasCameraHood: true, openAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Hands-Free Video Panel',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', panelHeight: 0.44, hasHandset: false, hasCameraHood: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_keycard_reader',
    'retro_cctv_camera',
    'emergency_pull_station',
    'industrial_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'retro_cream', 'industrial_hazard'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelHeight = clamp(options.panelHeight, 0.38, 0.62, 0.48);
  const hasHandset = options.hasHandset !== undefined ? Boolean(options.hasHandset) : true;
  const hasCameraHood = options.hasCameraHood !== undefined ? Boolean(options.hasCameraHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, panelHeight, hasHandset, hasCameraHood, openAmount, nightMode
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
    brushed_steel:     { chassis: '#5A6470', metal: '#B8C4D0', brass: '#D4A24C', dark: '#2E343D', rubber: '#262B32', handset: '#3A414A', glow: '#00E5FF', screenBg: '#0E242D', screenInk: '#58F3FF' },
    retro_cream:       { chassis: '#D8CEB8', metal: '#B8B2A4', brass: '#C8923E', dark: '#4A433A', rubber: '#332E29', handset: '#C4533A', glow: '#FF9E2C', screenBg: '#1D291C', screenInk: '#7DFF7A' },
    industrial_hazard: { chassis: '#D49A2A', metal: '#929CA8', brass: '#C28D38', dark: '#2A2E35', rubber: '#20242B', handset: '#2B3038', glow: '#FF5238', screenBg: '#261812', screenInk: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = panelHeight / 0.48;
  const panelH = panelHeight;
  const panelW = 0.29 * S;
  const backPlateD = 0.018 * S;
  const bodyD = 0.088 * S;
  const bodyCenterZ = backPlateD + bodyD * 0.5;
  const frontZ = backPlateD + bodyD;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const speakerY = panelH * 0.285;
  const speakerW = panelW * 0.72;
  const speakerH = panelH * 0.19;

  const screenY = panelH * 0.055;
  const screenW = panelW * 0.72;
  const screenH = panelH * 0.185;

  const keypadY = -panelH * 0.245;
  const keypadW = panelW * 0.74;
  const keypadH = panelH * 0.31;
  const keypadTopY = keypadY + keypadH * 0.5 + 0.008 * S;

  const coverW = keypadW + 0.022 * S;
  const coverH = keypadH + 0.024 * S;
  const coverD = 0.032 * S;
  const rBolt = 0.009 * S;
  const rDial = 0.018 * S;
  const rLens = 0.024 * S;
  const rCallBtn = 0.022 * S;

  const L = strictLayout({
    S, panelW, panelH, backPlateD, bodyD, bodyCenterZ, frontZ, smoothness,
    speakerY, speakerW, speakerH,
    screenY, screenW, screenH,
    keypadY, keypadW, keypadH, keypadTopY,
    coverW, coverH, coverD,
    rBolt, rDial, rLens, rCallBtn,
    hasHandset: hasHandset ? 1 : 0,
    hasCameraHood: hasCameraHood ? 1 : 0
  });

  const matChassis = makeMat('mat_intercom_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_intercom_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_intercom_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_intercom_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.52,
    metalness: 0.34,
    hdrMetalness: 0.64
  });
  const matRubber = makeMat('mat_intercom_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHandset = makeMat('mat_intercom_handset', 'primary_surface', {
    color: pal.handset,
    roughness: 0.40,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_intercom_glass', 'glass_clear', {
    color: '#A8DDF5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matEmissive = makeMat('mat_intercom_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_intercom_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.screenInk;
    ctx2d.globalAlpha = 0.22;
    ctx2d.lineWidth = 2;
    for (let y = 24; y < h; y += 24) {
      ctx2d.beginPath();
      ctx2d.moveTo(14, y);
      ctx2d.lineTo(w - 14, y);
      ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;

    ctx2d.strokeStyle = pal.screenInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = pal.screenInk;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('UNIT 4B · READY', 28, 66, w - 56);

    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('AUDIO LINK: STANDBY', 28, 108, w - 56);

    ctx2d.beginPath();
    ctx2d.lineWidth = 5;
    for (let i = 0; i <= 24; i++) {
      const x = 32 + (i / 24) * (w - 150);
      const amp = Math.sin(i * 0.9) * Math.sin((i / 24) * Math.PI) * 26;
      const y = 178 + amp;
      if (i === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    for (let b = 0; b < 4; b++) {
      const bh = 14 + b * 12;
      ctx2d.fillRect(w - 98 + b * 18, 210 - bh, 12, bh);
    }
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.22,
    metalness: 0.08,
    emissive: pal.screenInk,
    emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: pal.screenInk,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.screenInk,
    nightEmissiveIntensity: 0.95
  });

  const matBadgeDecal = makeCanvasDecal('mat_intercom_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2E7CF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COMMS · MK-IV', w * 0.5, h * 0.65, w - 28);
  }, { width: 256, height: 64, transparent: false, roughness: 0.34, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_intercom_chassis) matByName.mat_intercom_chassis.color.set(p.chassis);
    if (matByName.mat_intercom_metal) matByName.mat_intercom_metal.color.set(p.metal);
    if (matByName.mat_intercom_brass) matByName.mat_intercom_brass.color.set(p.brass);
    if (matByName.mat_intercom_dark) matByName.mat_intercom_dark.color.set(p.dark);
    if (matByName.mat_intercom_rubber) matByName.mat_intercom_rubber.color.set(p.rubber);
    if (matByName.mat_intercom_handset) matByName.mat_intercom_handset.color.set(p.handset);
    if (matByName.mat_intercom_emissive) {
      matByName.mat_intercom_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_intercom_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_intercom_emissive, gHex, 1.45);
    }
    if (matByName.mat_intercom_screen) {
      setDayEmissive(matByName.mat_intercom_screen, p.screenInk, 0.16);
      setNightEmissive(matByName.mat_intercom_screen, p.screenInk, 0.95);
    }
  });

  // 1. Primary Rear Wall Mounting Plate & Conduit Backing (Back-3/4 Polish)
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.036 * S, L.panelH + 0.032 * S, L.backPlateD, 0.012 * S, 2, 2.5));
  const wallPlate = markNamedPart(makeMesh('panel_wall_plate', wallPlateGeo, matRubber));
  wallPlate.position.set(0, 0, L.backPlateD * 0.5);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW * 0.52, L.panelH * 0.32, 0.014 * S, 0.006 * S, 1, 2.5));
  const rearJunction = makeMesh('panel_rear_junction', rearJunctionGeo, matDark);
  rearJunction.position.set(0, 0, 0.009 * S);
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  const mountBoltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`panel_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, mountBoltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.panelW * 0.5 + 0.007 * S), sy * (L.panelH * 0.5 + 0.005 * S), L.backPlateD + 0.003 * S);
      animGroup.add(bolt);
    }
  }
  mountBoltGeo.dispose();

  // 2. Primary Sculpted Intercom Chassis
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, L.panelH, L.bodyD, 0.020 * S, 2, L.smoothness));
  const chassisMesh = markNamedPart(makeMesh('panel_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, 0, L.bodyCenterZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Brushed Metal Front Faceplate Frame (Stepped cleanly proud of chassis)
  const faceTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW - 0.024 * S, L.panelH - 0.026 * S, 0.014 * S, 0.012 * S, 2, 2.5));
  const faceTrim = markNamedPart(makeMesh('panel_face_trim', faceTrimGeo, matMetal));
  faceTrim.position.set(0, 0, L.frontZ + 0.002 * S);
  animGroup.add(faceTrim);
  faceTrimGeo.dispose();

  const faceScrewGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`panel_face_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, faceScrewGeo, matBrass);
      screw.position.set(sx * (L.panelW * 0.5 - 0.026 * S), sy * (L.panelH * 0.5 - 0.028 * S), L.frontZ + 0.009 * S);
      animGroup.add(screw);
    }
  }
  faceScrewGeo.dispose();

  // 3. Speaker Grille Bay (Upper Front)
  const speakerBayD = 0.020 * S;
  const speakerBayGeo = makeRecessedPanel(L.speakerW, L.speakerH, speakerBayD, 0.014 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  const speakerBay = markNamedPart(makeMesh('panel_speaker_bay', speakerBayGeo, matDark));
  speakerBay.position.set(0, L.speakerY, L.frontZ + 0.004 * S);
  animGroup.add(speakerBay);
  speakerBayGeo.dispose();

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.speakerW - 0.032 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < 5; i++) {
    const t = (i / 4) - 0.5;
    const slat = makeMesh(`panel_grille_slat_${i + 1}`, slatGeo, matMetal);
    slat.position.set(0, L.speakerY + t * (L.speakerH - 0.034 * S), L.frontZ + 0.012 * S);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 4. CRT / LCD Status Display Bay (Mid Front)
  const screenBayD = 0.022 * S;
  const screenBayGeo = makeRecessedPanel(L.screenW, L.screenH, screenBayD, 0.014 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  const screenBay = markNamedPart(makeMesh('panel_screen_bay', screenBayGeo, matDark));
  screenBay.position.set(0, L.screenY, L.frontZ + 0.005 * S);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  const screenBackingGeo = makeRoundedBox(L.screenW - 0.030 * S, L.screenH - 0.028 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const screenBacking = makeMesh('panel_screen_backing', screenBackingGeo, matDark);
  screenBacking.position.set(0, L.screenY, L.frontZ + 0.006 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('panel_screen_decal', screenBacking, matScreenDecal, [L.screenW - 0.032 * S, L.screenH - 0.030 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenW - 0.026 * S, L.screenH - 0.024 * S, 0.005 * S, 0.002 * S, 1, 2.2);
  const screenGlass = makeMesh('panel_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenY, L.frontZ + 0.016 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Brand Nameplate Badge between Screen & Keypad
  mountSurfaceDecal('panel_brand_badge', faceTrim, matBadgeDecal, [L.panelW * 0.44, 0.024 * S], {
    face: '+z',
    offsetUV: [0, -panelH * 0.056],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Recessed Keypad Bay + Tactile Buttons + Hero Call Button
  const keypadBayD = 0.020 * S;
  const keypadBayGeo = makeRecessedPanel(L.keypadW, L.keypadH, keypadBayD, 0.014 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  const keypadBay = markNamedPart(makeMesh('panel_keypad_bay', keypadBayGeo, matDark));
  keypadBay.position.set(0, L.keypadY, L.frontZ + 0.004 * S);
  animGroup.add(keypadBay);
  keypadBayGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const keypadStartX = -0.056 * S;
  const keypadStepX = 0.034 * S;
  const keypadStepY = 0.030 * S;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const btn = makeMesh(`panel_key_${row * 3 + col + 1}`, btnGeo, matRubber);
      btn.position.set(
        keypadStartX + col * keypadStepX,
        L.keypadY + (1 - row) * keypadStepY,
        L.frontZ + 0.013 * S
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // Oversized Focal CALL Push Button + Glowing Halo Ring
  const callX = 0.058 * S;
  const callY = L.keypadY - 0.012 * S;
  const callBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rCallBtn * 1.18, 0],
    [L.rCallBtn * 1.18, 0.011 * S],
    [L.rCallBtn * 0.96, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  const callBezel = makeMesh('panel_call_bezel', callBezelGeo, matBrass);
  callBezel.rotation.x = Math.PI * 0.5;
  callBezel.position.set(callX, callY, L.frontZ + 0.005 * S);
  animGroup.add(callBezel);
  callBezelGeo.dispose();

  const callRingGeo = new THREE.TorusGeometry(L.rCallBtn * 0.94, 0.0038 * S, 8, 20);
  const callRing = markNamedPart(makeMesh('panel_call_ring', callRingGeo, matEmissive, false));
  callRing.position.set(callX, callY, L.frontZ + 0.017 * S);
  animGroup.add(callRing);
  callRingGeo.dispose();

  const callCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCallBtn * 0.78, 0],
    [L.rCallBtn * 0.74, 0.012 * S],
    [L.rCallBtn * 0.45, 0.015 * S],
    [0, 0.016 * S]
  ], 16);
  const callCap = markNamedPart(makeMesh('panel_call_btn', callCapGeo, matChassis));
  callCap.rotation.x = Math.PI * 0.5;
  callCap.position.set(callX, callY, L.frontZ + 0.012 * S);
  animGroup.add(callCap);
  callCapGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const statusLed = makeMesh('panel_status_led', statusLedGeo, matEmissive, false);
  statusLed.position.set(callX, L.keypadY + 0.036 * S, L.frontZ + 0.014 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // 6. Hinged Protective Weather/Keypad Cover (Zeroed Rest Pose + Hinge Sweep Safe)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.keypadTopY, L.frontZ + 0.014 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.028 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`cover_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.coverW * 0.34), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const coverFrameGeo = makeRecessedPanel(L.coverW, L.coverH, L.coverD, 0.016 * S, L.coverD * 0.72, 0.005 * S, { face: '-z' });
  const coverFrame = markNamedPart(makeMesh('keypad_cover_frame', coverFrameGeo, matMetal));
  coverFrame.position.set(0, -L.coverH * 0.5, L.coverD * 0.5);
  lidOffset.add(coverFrame);
  coverFrameGeo.dispose();

  const coverWindowGeo = makeRoundedBox(L.coverW - 0.028 * S, L.coverH - 0.028 * S, 0.006 * S, 0.003 * S, 1, 2.2);
  const coverWindow = makeMesh('keypad_cover_glass', coverWindowGeo, matGlass, false);
  coverWindow.position.set(0, -L.coverH * 0.5, L.coverD - 0.004 * S);
  lidOffset.add(coverWindow);
  coverWindowGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const liftTab = makeMesh('keypad_cover_tab', liftTabGeo, matBrass);
  liftTab.position.set(0, -L.coverH - 0.003 * S, L.coverD * 0.58);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // 7. Side Hardware: Volume Rotary Dial (+X) & Bottom Conduit Gland
  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.016 * S],
    [L.rDial * 0.86, 0.020 * S],
    [0, 0.020 * S]
  ], 14);
  const volDial = markNamedPart(makeMesh('panel_volume_dial', dialGeo, matDark));
  volDial.rotation.z = -Math.PI * 0.5;
  volDial.position.set(L.panelW * 0.5 - 0.004 * S, L.screenY - 0.02 * S, L.bodyCenterZ + 0.006 * S);
  animGroup.add(volDial);
  dialGeo.dispose();

  const dialCapGeo = new THREE.CylinderGeometry(L.rDial * 0.56, L.rDial * 0.56, 0.006 * S, 12);
  const dialCap = makeMesh('panel_volume_dial_cap', dialCapGeo, matBrass);
  dialCap.rotation.z = -Math.PI * 0.5;
  dialCap.position.set(L.panelW * 0.5 + 0.017 * S, L.screenY - 0.02 * S, L.bodyCenterZ + 0.006 * S);
  animGroup.add(dialCap);
  dialCapGeo.dispose();

  const conduitGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.020 * S, 0.018 * S],
    [0.014 * S, 0.022 * S],
    [0.014 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12);
  const bottomConduit = markNamedPart(makeMesh('panel_bottom_conduit', conduitGeo, matBrass));
  bottomConduit.rotation.x = Math.PI;
  bottomConduit.position.set(0.04 * S, -L.panelH * 0.5 + 0.008 * S, L.bodyCenterZ);
  animGroup.add(bottomConduit);
  conduitGeo.dispose();

  // 8. Optional Top Camera Rain Hood & Wide-Angle Lens (Structure Knob)
  if (hasCameraHood) {
    const hoodW = L.panelW * 0.62;
    const hoodH = 0.068 * S;
    const hoodD = L.bodyD + 0.036 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, hoodH, hoodD, 0.014 * S, 2, 2.5));
    const hoodMesh = markNamedPart(makeMesh('panel_camera_hood', hoodGeo, matChassis));
    hoodMesh.position.set(0, L.panelH * 0.5 + hoodH * 0.36, L.bodyCenterZ + 0.014 * S);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const lensBarrelGeo = makeLatheProfile([
      [0, 0],
      [L.rLens * 1.18, 0],
      [L.rLens * 1.18, 0.018 * S],
      [L.rLens * 0.98, 0.028 * S],
      [0, 0.028 * S]
    ], 16);
    const lensBarrel = markNamedPart(makeMesh('panel_camera_barrel', lensBarrelGeo, matDark));
    lensBarrel.rotation.x = Math.PI * 0.5;
    lensBarrel.position.set(0, L.panelH * 0.5 + hoodH * 0.36, L.frontZ + 0.008 * S);
    animGroup.add(lensBarrel);
    lensBarrelGeo.dispose();

    const lensOpticGeo = new THREE.SphereGeometry(L.rLens * 0.80, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const lensOptic = makeMesh('panel_camera_optic', lensOpticGeo, matGlass, false);
    lensOptic.rotation.x = Math.PI * 0.5;
    lensOptic.position.set(0, L.panelH * 0.5 + hoodH * 0.36, L.frontZ + 0.030 * S);
    animGroup.add(lensOptic);
    lensOpticGeo.dispose();

    const irRingGeo = new THREE.TorusGeometry(L.rLens * 0.86, 0.0032 * S, 8, 18);
    const irRing = makeMesh('panel_camera_ir_ring', irRingGeo, matEmissive, false);
    irRing.position.set(0, L.panelH * 0.5 + hoodH * 0.36, L.frontZ + 0.034 * S);
    animGroup.add(irRing);
    irRingGeo.dispose();
  }

  // 9. Optional Side-Mounted Corded Retro Handset (-X Asymmetric Focal Accent)
  if (hasHandset) {
    const cradleX = -L.panelW * 0.5 - 0.022 * S;
    const handsetX = -L.panelW * 0.5 - 0.056 * S;
    const handsetZ = L.bodyCenterZ + 0.014 * S;
    const handsetHalfH = L.panelH * 0.30;

    for (const [tag, cy] of [['top', handsetHalfH * 0.58], ['bot', -handsetHalfH * 0.58]]) {
      makeStrutBetween(`handset_cradle_${tag}`, [-L.panelW * 0.5 + 0.010 * S, cy, handsetZ], [handsetX + 0.006 * S, cy, handsetZ], 0.011 * S, matMetal, {
        embed: 0.006 * S,
        radialSeg: 10,
        parent: animGroup
      });
      const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.4));
      const hook = makeMesh(`handset_hook_${tag}`, hookGeo, matBrass);
      hook.position.set(cradleX - 0.012 * S, cy, handsetZ);
      animGroup.add(hook);
      hookGeo.dispose();
    }

    const gripPts = [
      [handsetX, -handsetHalfH, handsetZ],
      [handsetX - 0.014 * S, -handsetHalfH * 0.45, handsetZ + 0.006 * S],
      [handsetX - 0.018 * S, 0, handsetZ + 0.008 * S],
      [handsetX - 0.014 * S, handsetHalfH * 0.45, handsetZ + 0.006 * S],
      [handsetX, handsetHalfH, handsetZ]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.021 * S, 0.016 * S, 0.015 * S, 0.016 * S, 0.021 * S], 18, 12, {
      profile: 'round',
      capEnds: true
    });
    const handsetGrip = markNamedPart(makeMesh('handset_grip', gripGeo, matHandset));
    animGroup.add(handsetGrip);
    gripGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.019 * S, 0],
      [0.026 * S, 0.016 * S],
      [0.030 * S, 0.032 * S],
      [0.026 * S, 0.038 * S],
      [0, 0.038 * S]
    ], 14);
    for (const [tag, cy] of [['ear', handsetHalfH], ['mic', -handsetHalfH]]) {
      const cup = markNamedPart(makeMesh(`handset_${tag}_cup`, cupGeo, matHandset));
      cup.rotation.z = -Math.PI * 0.5;
      cup.position.set(handsetX - 0.008 * S, cy, handsetZ);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const cordPts = [];
    const cordSteps = 28;
    const cordStart = [handsetX, -handsetHalfH - 0.016 * S, handsetZ];
    const cordEnd = [-L.panelW * 0.28, -L.panelH * 0.5 + 0.006 * S, L.bodyCenterZ];
    for (let i = 0; i <= cordSteps; i++) {
      const t = i / cordSteps;
      const archY = -Math.sin(t * Math.PI) * 0.088 * S;
      const coilEnv = Math.sin(t * Math.PI);
      const coilAng = t * Math.PI * 12;
      const cx = cordStart[0] + (cordEnd[0] - cordStart[0]) * t + Math.cos(coilAng) * 0.009 * S * coilEnv;
      const cy = cordStart[1] + (cordEnd[1] - cordStart[1]) * t + archY;
      const cz = cordStart[2] + (cordEnd[2] - cordStart[2]) * t + Math.sin(coilAng) * 0.009 * S * coilEnv;
      cordPts.push([cx, cy, cz]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0052 * S, 36, 8, { profile: 'round', capEnds: true });
    const handsetCord = markNamedPart(makeMesh('handset_coiled_cord', cordGeo, matRubber));
    animGroup.add(handsetCord);
    cordGeo.dispose();
  }

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.keypadY, L.frontZ + 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.panelH * 0.5 + (hasCameraHood ? 0.068 * S : 0), L.bodyCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_intercom_panel',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}