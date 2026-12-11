// Asset: wall_intercom_panel | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted retro-industrial intercom panel with recessed speaker/display/keypad bay, hinged clear security cover, optional side handset, and top camera module.
export const meta = {
  id: 'wall_intercom_panel',
  name: 'Wall Intercom Panel',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_panel', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'intercom', 'wall', 'security', 'panel', 'keypad', 'comm'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed keypad and display bay for status VFX or keycard props',
    top_stack: 'Top housing rim for mounting warning beacons, signage, or small sensors',
    slot_1: 'Front cover latch area for status indicator VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_beige',
      options: ['retro_beige', 'industrial_slate', 'brass_apartment']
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
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasHandset: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCameraModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Lobby Intercom',
      values: { colorway: 'retro_beige', accentColor: '', panelHeight: 0.48, hasHandset: true, hasCameraModule: true, openAmount: 0.2, nightMode: false }
    },
    compact_min: {
      label: 'Compact Entry Buzzer',
      values: { colorway: 'industrial_slate', accentColor: '', panelHeight: 0.36, hasHandset: false, hasCameraModule: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Brass Concierge Unit',
      values: { colorway: 'brass_apartment', accentColor: '', panelHeight: 0.62, hasHandset: true, hasCameraModule: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Bunker Security Panel',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', panelHeight: 0.50, hasHandset: true, hasCameraModule: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Hands-Free Video Intercom',
      values: { colorway: 'retro_beige', accentColor: '#FF9E2C', panelHeight: 0.44, hasHandset: false, hasCameraModule: true, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_keycard_reader',
    'retro_payphone_booth',
    'industrial_breaker_box',
    'security_cctv_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_beige', 'industrial_slate', 'brass_apartment'], 'retro_beige');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelHeight = clamp(options.panelHeight, 0.36, 0.62, 0.48);
  const hasHandset = options.hasHandset !== undefined ? Boolean(options.hasHandset) : true;
  const hasCameraModule = options.hasCameraModule !== undefined ? Boolean(options.hasCameraModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, panelHeight, hasHandset, hasCameraModule, openAmount, nightMode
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
    retro_beige:      { body: '#E6DCC8', face: '#38404B', metal: '#B8C4D0', dark: '#2E333B', handset: '#DFD2B8', callBtn: '#E05A3A', keyCap: '#C8D0D8', led: '#00E5FF', screenBg: '#12262E', screenInk: '#5CEEFF' },
    industrial_slate: { body: '#5A6472', face: '#2B313A', metal: '#C8A24C', dark: '#22262E', handset: '#3E4652', callBtn: '#D93848', keyCap: '#9AA4B2', led: '#FF9E2C', screenBg: '#1C1B14', screenInk: '#FFB84D' },
    brass_apartment:  { body: '#C69749', face: '#3A2E28', metal: '#E0B862', dark: '#2A221E', handset: '#EFE5D2', callBtn: '#C93B4B', keyCap: '#DFD2B8', led: '#3FB950', screenBg: '#10241A', screenInk: '#62E884' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_beige;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = panelHeight / 0.48;
  const backPlateD = 0.018 * S;
  const bodyW = 0.30 * S;
  const bodyH = panelHeight;
  const bodyD = 0.095 * S;
  const bezelW = 0.028 * S;
  const recessD = 0.032 * S;
  const bodyCenterY = bodyH * 0.5;
  const bodyCenterZ = backPlateD + bodyD * 0.5;
  const frontZ = backPlateD + bodyD;
  const recessFloorZ = frontZ - recessD;
  const innerW = bodyW - bezelW * 2;
  const innerH = bodyH - bezelW * 2;
  const coverW = innerW + 0.016 * S;
  const coverH = innerH * 0.62;
  const coverCenterY = bodyCenterY - innerH * 0.16;
  const rLed = 0.011 * S;
  const rLens = 0.022 * S;
  const rCup = 0.032 * S;
  const rCord = 0.0055 * S;

  const L = strictLayout({
    S, backPlateD, bodyW, bodyH, bodyD, bezelW, recessD,
    bodyCenterY, bodyCenterZ, frontZ, recessFloorZ,
    innerW, innerH, coverW, coverH, coverCenterY,
    rLed, rLens, rCup, rCord
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_intercom_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
  });
  const matFace = makeMat('mat_intercom_face', 'secondary_trim', {
    color: pal.face, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_intercom_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_intercom_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHandset = makeMat('mat_intercom_handset', 'primary_surface', {
    color: pal.handset, roughness: 0.40, metalness: 0.06
  });
  const matCallBtn = makeMat('mat_intercom_call_btn', 'cloth_accent', {
    color: pal.callBtn, roughness: 0.42, metalness: 0.04
  });
  const matKeyCap = makeMat('mat_intercom_keycap', 'metal_hardware', {
    color: pal.keyCap, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.68
  });
  const matGlass = makeMat('mat_intercom_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_intercom_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_intercom_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.screenInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.screenInk;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('UNIT 04B', 28, 68, w - 56);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LINE READY', 28, 118, w - 56);
    for (let i = 0; i < 14; i++) {
      const bh = 18 + Math.round((Math.sin(i * 0.9) * 0.5 + 0.5) * 48);
      ctx2d.fillRect(28 + i * 32, h - 28 - bh, 20, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08,
    transparent: false,
    emissive: pal.screenInk, emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: pal.screenInk, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.screenInk, nightEmissiveIntensity: 0.95
  });

  const matLabelDecal = makeCanvasDecal('mat_intercom_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRESS CALL TO SPEAK', w * 0.5, h * 0.62, w - 28);
  }, { width: 512, height: 96, roughness: 0.46, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_beige;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_intercom_body) matByName.mat_intercom_body.color.set(p.body);
    if (matByName.mat_intercom_face) matByName.mat_intercom_face.color.set(p.face);
    if (matByName.mat_intercom_metal) matByName.mat_intercom_metal.color.set(p.metal);
    if (matByName.mat_intercom_rubber) matByName.mat_intercom_rubber.color.set(p.dark);
    if (matByName.mat_intercom_handset) matByName.mat_intercom_handset.color.set(p.handset);
    if (matByName.mat_intercom_call_btn) matByName.mat_intercom_call_btn.color.set(p.callBtn);
    if (matByName.mat_intercom_keycap) matByName.mat_intercom_keycap.color.set(p.keyCap);
    if (matByName.mat_intercom_led) {
      matByName.mat_intercom_led.color.set(lHex);
      setDayEmissive(matByName.mat_intercom_led, lHex, 0.24);
      setNightEmissive(matByName.mat_intercom_led, lHex, 1.45);
    }
    if (matByName.mat_intercom_screen_decal) {
      setDayEmissive(matByName.mat_intercom_screen_decal, p.screenInk, 0.14);
      setNightEmissive(matByName.mat_intercom_screen_decal, p.screenInk, 0.95);
    }
  });

  // 1. Wall Backplate, Gasket, Bolts & Conduit Glands (4-view & back_34 polish)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, L.bodyH + 0.036 * S, L.backPlateD, 0.012 * S, 2, smoothVal));
  const backPlate = markNamedPart(makeMesh('intercom_backplate', backPlateGeo, matDark));
  backPlate.position.set(0, L.bodyCenterY, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.012 * S, 6);
  for (const [bi, bx, by] of [
    [1, -L.bodyW * 0.5 - 0.006 * S, L.bodyCenterY + L.bodyH * 0.5 + 0.006 * S],
    [2,  L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY + L.bodyH * 0.5 + 0.006 * S],
    [3, -L.bodyW * 0.5 - 0.006 * S, L.bodyCenterY - L.bodyH * 0.5 - 0.006 * S],
    [4,  L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY - L.bodyH * 0.5 - 0.006 * S]
  ]) {
    const bolt = makeMesh(`back_bolt_${bi}`, boltGeo, matMetal);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, by, L.backPlateD + 0.002 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.014 * S, 0.018 * S],
    [0.014 * S, 0.034 * S], [0, 0.034 * S]
  ], 10);
  const conduitBot = makeMesh('conduit_gland_bot', glandGeo, matMetal);
  conduitBot.rotation.x = Math.PI;
  conduitBot.position.set(-0.045 * S, 0.006 * S, L.bodyCenterZ - 0.012 * S);
  animGroup.add(conduitBot);
  if (!hasCameraModule) {
    const conduitTop = makeMesh('conduit_gland_top', glandGeo, matMetal);
    conduitTop.position.set(-0.045 * S, L.bodyH - 0.006 * S, L.bodyCenterZ - 0.012 * S);
    animGroup.add(conduitTop);
  }
  glandGeo.dispose();

  // 2. Main Recessed Chassis Body
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.bezelW, L.recessD, 0.012 * S, { upAxis: '+z' });
  const chassis = markNamedPart(makeMesh('intercom_chassis', chassisGeo, matBody));
  chassis.position.set(0, L.bodyCenterY, L.bodyCenterZ);
  animGroup.add(chassis);
  chassisGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH * 0.78, L.bodyD * 0.72, 0.006 * S, 2, smoothVal));
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const cheek = makeMesh(`chassis_side_rib_${sideTag}`, cheekGeo, matMetal);
    cheek.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.bodyCenterY, L.bodyCenterZ - 0.004 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Recessed Dark Inner Faceplate Backing
  const facePlateGeo = makeRoundedBox(L.innerW - 0.004 * S, L.innerH - 0.004 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const facePlate = markNamedPart(makeMesh('intercom_faceplate', facePlateGeo, matFace));
  facePlate.position.set(0, L.bodyCenterY, L.recessFloorZ + 0.005 * S);
  animGroup.add(facePlate);
  facePlateGeo.dispose();

  // 3. Upper Speaker Grille & Acoustic Louvers
  const spkY = L.bodyCenterY + L.innerH * 0.31;
  const spkW = L.innerW * 0.84;
  const spkH = L.innerH * 0.24;
  const spkBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(spkW, spkH, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }));
  const spkBezel = markNamedPart(makeMesh('speaker_grille_bezel', spkBezelGeo, matMetal));
  spkBezel.position.set(0, spkY, L.recessFloorZ + 0.014 * S);
  animGroup.add(spkBezel);
  spkBezelGeo.dispose();

  const slatGeo = makeRoundedBox(spkW - 0.026 * S, 0.0065 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const t = (i - 2) / 2;
    const slat = makeMesh(`speaker_slat_${i + 1}`, slatGeo, matDark);
    slat.position.set(0, spkY + t * (spkH * 0.34), L.recessFloorZ + 0.018 * S);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Status LED Dome + Bezel Collar (top-right of faceplate)
  const ledX = L.innerW * 0.36;
  const ledY = L.bodyCenterY + L.innerH * 0.455;
  const ledCollarGeo = new THREE.CylinderGeometry(L.rLed * 1.38, L.rLed * 1.52, 0.012 * S, 12);
  const ledCollar = makeMesh('status_led_bezel', ledCollarGeo, matMetal);
  ledCollar.rotation.x = Math.PI * 0.5;
  ledCollar.position.set(ledX, ledY, L.recessFloorZ + 0.012 * S);
  animGroup.add(ledCollar);
  ledCollarGeo.dispose();

  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 12, 8);
  const ledDome = markNamedPart(makeMesh('status_led', ledDomeGeo, matLed, false));
  ledDome.scale.set(1, 1, 0.72);
  ledDome.position.set(ledX, ledY, L.recessFloorZ + 0.018 * S);
  animGroup.add(ledDome);
  ledDomeGeo.dispose();

  // 4. Center Status Display Screen
  const scrY = L.bodyCenterY + L.innerH * 0.06;
  const scrW = L.innerW * 0.84;
  const scrH = L.innerH * 0.19;
  const scrFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(scrW, scrH, 0.016 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }));
  const scrFrame = markNamedPart(makeMesh('display_bezel', scrFrameGeo, matDark));
  scrFrame.position.set(0, scrY, L.recessFloorZ + 0.013 * S);
  animGroup.add(scrFrame);
  scrFrameGeo.dispose();

  const scrBackGeo = makeRoundedBox(scrW - 0.018 * S, scrH - 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const scrBack = makeMesh('display_backing', scrBackGeo, matDark);
  scrBack.position.set(0, scrY, L.recessFloorZ + 0.014 * S);
  animGroup.add(scrBack);
  scrBackGeo.dispose();

  mountSurfaceDecal('display_screen_decal', scrBack, matScreenDecal, [scrW - 0.022 * S, scrH - 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 5. Tactile 3x3 Keypad Matrix + Oversized CALL Button
  const padY = L.bodyCenterY - L.innerH * 0.21;
  const padX = -L.innerW * 0.14;
  const keyW = 0.026 * S;
  const keyH = 0.022 * S;
  const keyD = 0.014 * S;
  const keyStepX = 0.036 * S;
  const keyStepY = 0.032 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.004 * S, 1, 2.4));
  let kIdx = 1;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const keyMesh = makeMesh(`keypad_btn_${kIdx++}`, keyGeo, matKeyCap);
      keyMesh.position.set(
        padX + (col - 1) * keyStepX,
        padY + (1 - row) * keyStepY,
        L.recessFloorZ + 0.015 * S
      );
      animGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  const callX = L.innerW * 0.27;
  const callCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.014 * S, 0.010 * S, 2, 2.4));
  const callCollar = makeMesh('call_btn_collar', callCollarGeo, matMetal);
  callCollar.position.set(callX, padY, L.recessFloorZ + 0.012 * S);
  animGroup.add(callCollar);
  callCollarGeo.dispose();

  const callCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.072 * S, 0.018 * S, 0.009 * S, 2, 2.3));
  const callCap = markNamedPart(makeMesh('call_button', callCapGeo, matCallBtn));
  callCap.position.set(callX, padY, L.recessFloorZ + 0.019 * S);
  animGroup.add(callCap);
  callCapGeo.dispose();

  // Bottom Instruction Nameplate
  const plateY = L.bodyCenterY - L.innerH * 0.42;
  const plateGeo = makeRoundedBox(L.innerW * 0.84, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const plateMesh = makeMesh('intercom_nameplate', plateGeo, matDark);
  plateMesh.position.set(0, plateY, L.recessFloorZ + 0.011 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  mountSurfaceDecal('intercom_label_decal', plateMesh, matLabelDecal, [L.innerW * 0.80, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Articulated Left-Hinged Clear Security Cover (door_l_pivot -> door_l_open_offset)
  const hingeX = -L.coverW * 0.5;
  const hingeZ = L.frontZ + 0.005 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.coverCenterY, hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));

  const knuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.028 * S, 10);
  for (const [ki, ky] of [[1, L.coverH * 0.30], [2, -L.coverH * 0.30]]) {
    const knuckle = makeMesh(`cover_hinge_knuckle_${ki}`, knuckleGeo, matMetal);
    knuckle.position.set(hingeX, L.coverCenterY + ky, hingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });
  const fThick = 0.014 * S;
  const fDepth = 0.016 * S;
  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW, fThick, fDepth, 0.004 * S, 1, 2.4));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(fThick, L.coverH - fThick * 1.6, fDepth, 0.004 * S, 1, 2.4));

  const frameTop = makeMesh('cover_frame_top', hBarGeo, matMetal);
  frameTop.position.set(L.coverW * 0.5, L.coverH * 0.5 - fThick * 0.5, fDepth * 0.5);
  doorLOffset.add(frameTop);

  const frameBot = makeMesh('cover_frame_bot', hBarGeo, matMetal);
  frameBot.position.set(L.coverW * 0.5, -L.coverH * 0.5 + fThick * 0.5, fDepth * 0.5);
  doorLOffset.add(frameBot);

  const frameL = makeMesh('cover_frame_l', vBarGeo, matMetal);
  frameL.position.set(fThick * 0.5, 0, fDepth * 0.5);
  doorLOffset.add(frameL);

  const frameR = makeMesh('cover_frame_r', vBarGeo, matMetal);
  frameR.position.set(L.coverW - fThick * 0.5, 0, fDepth * 0.5);
  doorLOffset.add(frameR);
  hBarGeo.dispose();
  vBarGeo.dispose();

  const glassGeo = makeRoundedBox(L.coverW - fThick * 1.8, L.coverH - fThick * 1.8, 0.005 * S, 0.002 * S, 1, 2.2);
  const coverGlass = markNamedPart(makeMesh('cover_glass_pane', glassGeo, matGlass, false));
  coverGlass.position.set(L.coverW * 0.5, 0, fDepth * 0.5);
  doorLOffset.add(coverGlass);
  glassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const latchTab = markNamedPart(makeMesh('cover_latch_tab', latchGeo, matMetal));
  latchTab.position.set(L.coverW + 0.004 * S, 0, fDepth * 0.65);
  doorLOffset.add(latchTab);
  latchGeo.dispose();

  // 7. Structure Knob 1: Optional Side-Mounted Retro Handset + Helical Coiled Cord (+X side)
  if (hasHandset) {
    const crX = L.bodyW * 0.5;
    const crZ = L.bodyCenterZ + 0.012 * S;
    const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.4));
    for (const [fi, fy] of [[1, L.bodyCenterY + 0.095 * S], [2, L.bodyCenterY - 0.095 * S]]) {
      const fork = makeMesh(`handset_cradle_fork_${fi}`, forkGeo, matMetal);
      fork.position.set(crX + 0.022 * S, fy, crZ);
      animGroup.add(fork);
    }
    forkGeo.dispose();

    const hx = crX + 0.058 * S;
    const spineGeo = makeTaperedTube([
      [hx - 0.008 * S, L.bodyCenterY - 0.125 * S, crZ],
      [hx + 0.012 * S, L.bodyCenterY - 0.055 * S, crZ + 0.008 * S],
      [hx + 0.014 * S, L.bodyCenterY + 0.055 * S, crZ + 0.008 * S],
      [hx - 0.008 * S, L.bodyCenterY + 0.125 * S, crZ]
    ], [0.017 * S, 0.015 * S, 0.015 * S, 0.017 * S], 14, 10, { profile: 'round' });
    const handsetSpine = markNamedPart(makeMesh('handset_grip', spineGeo, matHandset));
    animGroup.add(handsetSpine);
    spineGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, -0.024 * S], [0.018 * S, -0.024 * S], [0.024 * S, -0.008 * S],
      [L.rCup, 0.014 * S], [L.rCup * 0.92, 0.022 * S], [0, 0.022 * S]
    ], 14);
    for (const [tag, cy] of [['ear', L.bodyCenterY + 0.128 * S], ['mouth', L.bodyCenterY - 0.128 * S]]) {
      const cup = makeMesh(`handset_cup_${tag}`, cupGeo, matHandset);
      cup.rotation.z = Math.PI * 0.5;
      cup.position.set(hx - 0.016 * S, cy, crZ);
      animGroup.add(cup);

      const cap = makeMesh(`handset_cap_${tag}`, new THREE.CylinderGeometry(L.rCup * 0.72, L.rCup * 0.72, 0.008 * S, 12), matDark);
      cap.rotation.z = Math.PI * 0.5;
      cap.position.set(hx - 0.036 * S, cy, crZ);
      animGroup.add(cap);
    }
    cupGeo.dispose();

    // Helical coiled cord from bottom of handset into bottom-right chassis grommet
    const grommetGeo = new THREE.CylinderGeometry(0.012 * S, 0.015 * S, 0.018 * S, 10);
    const grommet = makeMesh('handset_cord_grommet', grommetGeo, matDark);
    grommet.position.set(L.bodyW * 0.30, 0.004 * S, crZ);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const cordPts = [];
    const cordSteps = 28;
    const pStartX = hx - 0.006 * S;
    const pStartY = L.bodyCenterY - 0.145 * S;
    const pEndX = L.bodyW * 0.30;
    const pEndY = 0.004 * S;
    for (let i = 0; i <= cordSteps; i++) {
      const t = i / cordSteps;
      const baseX = pStartX + (pEndX - pStartX) * t;
      const baseY = pStartY + (pEndY - pStartY) * t - Math.sin(t * Math.PI) * 0.075 * S;
      const coilEnv = Math.sin(t * Math.PI);
      const ang = t * Math.PI * 10;
      cordPts.push([
        baseX + Math.cos(ang) * 0.011 * S * coilEnv,
        baseY + Math.sin(ang) * 0.007 * S * coilEnv,
        crZ + Math.sin(ang) * 0.011 * S * coilEnv
      ]);
    }
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 36, 7, { profile: 'round' });
    const cordMesh = markNamedPart(makeMesh('handset_coiled_cord', cordGeo, matDark));
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // 8. Structure Knob 2: Optional Top Armored Camera & Rain Visor Hood
  if (hasCameraModule) {
    const camBaseY = L.bodyH - 0.006 * S;
    const camW = L.bodyW * 0.56;
    const camH = 0.076 * S;
    const camD = L.bodyD * 0.86;
    const camZ = L.backPlateD + camD * 0.5 + 0.004 * S;

    const camHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(camW, camH, camD, 0.014 * S, 2, smoothVal));
    const camHousing = markNamedPart(makeMesh('camera_module_housing', camHousingGeo, matBody));
    camHousing.position.set(0, camBaseY + camH * 0.5, camZ);
    animGroup.add(camHousing);
    camHousingGeo.dispose();

    const barrelGeo = makeLatheProfile([
      [0, 0], [L.rLens * 1.38, 0], [L.rLens * 1.38, 0.018 * S],
      [L.rLens * 1.15, 0.024 * S], [L.rLens * 0.92, 0.024 * S], [0, 0.020 * S]
    ], 14);
    const camBarrel = markNamedPart(makeMesh('camera_lens_barrel', barrelGeo, matDark));
    camBarrel.rotation.x = Math.PI * 0.5;
    camBarrel.position.set(0, camBaseY + camH * 0.5, camZ + camD * 0.5 - 0.004 * S);
    animGroup.add(camBarrel);
    barrelGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rLens * 0.86, 12, 8);
    const camLens = makeMesh('camera_lens_glass', lensGeo, matGlass, false);
    camLens.scale.set(1, 1, 0.45);
    camLens.position.set(0, camBaseY + camH * 0.5, camZ + camD * 0.5 + 0.014 * S);
    animGroup.add(camLens);
    lensGeo.dispose();

    const irRingGeo = new THREE.TorusGeometry(L.rLens * 1.18, 0.0035 * S, 8, 16);
    const irRing = makeMesh('camera_ir_ring', irRingGeo, matLed, false);
    irRing.position.set(0, camBaseY + camH * 0.5, camZ + camD * 0.5 + 0.016 * S);
    animGroup.add(irRing);
    irRingGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-camW * 0.56, 0], [-camW * 0.56, 0.028 * S], [0, 0.042 * S],
        [camW * 0.56, 0.028 * S], [camW * 0.56, 0], [camW * 0.46, 0],
        [camW * 0.46, 0.018 * S], [0, 0.028 * S], [-camW * 0.46, 0.018 * S], [-camW * 0.46, 0]
      ],
      camD + 0.036 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const rainHood = markNamedPart(makeMesh('camera_rain_hood', hoodGeo, matMetal));
    rainHood.position.set(0, camBaseY + camH - 0.014 * S, camZ + 0.016 * S);
    animGroup.add(rainHood);
    hoodGeo.dispose();
  }

  // 9. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, padY, L.recessFloorZ + 0.024 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasCameraModule ? L.bodyH + 0.105 * S : L.bodyH, L.bodyCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', doorLOffset, [L.coverW + 0.008 * S, 0, fDepth * 0.65], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_intercom_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_intercom_cover',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'mechanism'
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