// Asset: neon_open_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted red & blue storefront neon OPEN sign with sculpted 3D glass tubes,
// recessed dark metal housing, standoff supports, bottom transformer box, and optional hanging chains.

export const meta = {
  id: 'neon_open_sign',
  name: 'Red & Blue Neon Open Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'illuminated_signage', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['neon', 'sign', 'open', 'storefront', 'shop', 'lighting', 'retro', 'billboard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor flush at Z=0 for storefront facades or window frames',
    top_stack: 'Top center of sign bezel for attaching status badges or miniature awning accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_blue',
      options: ['classic_red_blue', 'cyber_magenta_cyan', 'retro_amber_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasHangingChain: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAccentArrows: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red & Blue Open',
      values: {
        colorway: 'classic_red_blue',
        accentColor: '',
        signWidth: 1.12,
        hasHangingChain: true,
        hasAccentArrows: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Flush Window Sign',
      values: {
        colorway: 'classic_red_blue',
        accentColor: '',
        signWidth: 0.85,
        hasHangingChain: false,
        hasAccentArrows: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Diner Storefront Sign',
      values: {
        colorway: 'classic_red_blue',
        accentColor: '',
        signWidth: 1.45,
        hasHangingChain: true,
        hasAccentArrows: true,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Late-Night Neon Glow',
      values: {
        colorway: 'classic_red_blue',
        accentColor: '',
        signWidth: 1.15,
        hasHangingChain: true,
        hasAccentArrows: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Cyber Flush Magenta-Cyan',
      values: {
        colorway: 'cyber_magenta_cyan',
        accentColor: '#FF2A6D',
        signWidth: 1.25,
        hasHangingChain: false,
        hasAccentArrows: true,
        nightMode: true,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'neon_coffee_cup_sign',
    'storefront_striped_awning',
    'retro_menu_chalkboard',
    'alleyway_wall_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red_blue', 'cyber_magenta_cyan', 'retro_amber_teal'], 'classic_red_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.85, 1.45, 1.12);
  const hasHangingChain = options.hasHangingChain !== undefined ? Boolean(options.hasHangingChain) : true;
  const hasAccentArrows = options.hasAccentArrows !== undefined ? Boolean(options.hasAccentArrows) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasHangingChain, hasAccentArrows, nightMode, scale: scaleVal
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
    classic_red_blue: {
      frame: '#262C36',
      backing: '#181C24',
      chrome: '#B8C4D0',
      brass: '#D4A24C',
      rubber: '#20242B',
      neonRed: '#FF2A3C',
      neonBlue: '#00B8FF',
      led: '#3FB950'
    },
    cyber_magenta_cyan: {
      frame: '#222436',
      backing: '#141524',
      chrome: '#AEBBD0',
      brass: '#C996E8',
      rubber: '#1C1E2A',
      neonRed: '#FF2A85',
      neonBlue: '#00F0FF',
      led: '#00E5FF'
    },
    retro_amber_teal: {
      frame: '#2E2A26',
      backing: '#1D1A17',
      chrome: '#C4C0B6',
      brass: '#E0A84B',
      rubber: '#24211E',
      neonRed: '#FF6B2B',
      neonBlue: '#00D4AA',
      led: '#FFCA3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_blue;
  const redHex = resolveHex(accentColor, pal.neonRed);

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = signW * 0.52;
  const backPlateD = 0.028 * S;
  const frameD = 0.082 * S;
  const borderW = 0.056 * S;
  const recessD = 0.044 * S;
  const frameCenterZ = backPlateD + frameD * 0.5 - 0.008 * S;
  const frameFrontZ = frameCenterZ + frameD * 0.5;
  const recessBackZ = frameFrontZ - recessD;
  const backplateThick = 0.012 * S;
  const backplateFrontZ = recessBackZ + backplateThick;
  const innerW = signW - borderW * 2;
  const innerH = signH - borderW * 2;
  const rTubeBlue = 0.0115 * S;
  const rTubeRed = 0.0135 * S;
  const blueTubeZ = backplateFrontZ + 0.028 * S;
  const redTubeZ = backplateFrontZ + 0.044 * S;
  const transW = Math.min(signW * 0.34, 0.36 * S);
  const transH = 0.115 * S;
  const transD = 0.074 * S;
  const transCenterY = -signH * 0.5 - transH * 0.5 + 0.014 * S;
  const chainH = 0.24 * S;
  const chainSpanX = signW * 0.34;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, signW, signH, backPlateD, frameD, borderW, recessD,
    frameCenterZ, frameFrontZ, recessBackZ, backplateThick, backplateFrontZ,
    innerW, innerH, rTubeBlue, rTubeRed, blueTubeZ, redTubeZ,
    transW, transH, transD, transCenterY, chainH, chainSpanX, smoothness
  });

  const matFrame = makeMat('mat_sign_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBacking = makeMat('mat_sign_backing', 'secondary_trim', {
    color: pal.backing, roughness: 0.86, metalness: 0.04
  });
  const matChrome = makeMat('mat_sign_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_sign_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matNeonRed = makeMat('mat_neon_red', 'emissive_core', {
    color: redHex, roughness: 0.12, metalness: 0.06,
    emissive: redHex, emissiveIntensity: nightMode ? 1.65 : 0.36,
    dayEmissive: redHex, dayEmissiveIntensity: 0.36,
    nightEmissive: redHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNeonBlue = makeMat('mat_neon_blue', 'emissive_core', {
    color: pal.neonBlue, roughness: 0.12, metalness: 0.06,
    emissive: pal.neonBlue, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: pal.neonBlue, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.neonBlue, nightEmissiveIntensity: 1.55
  });
  const matLed = makeMat('mat_power_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.08,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.4 : 0.28,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.4
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_blue;
    const rColor = rHex(applied.accentColor, p.neonRed);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_backing) matByName.mat_sign_backing.color.set(p.backing);
    if (matByName.mat_sign_chrome) matByName.mat_sign_chrome.color.set(p.chrome);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_rubber) matByName.mat_sign_rubber.color.set(p.rubber);
    if (matByName.mat_neon_red) {
      matByName.mat_neon_red.color.set(rColor);
      setDayEmissive(matByName.mat_neon_red, rColor, 0.36);
      setNightEmissive(matByName.mat_neon_red, rColor, 1.65);
    }
    if (matByName.mat_neon_blue) {
      matByName.mat_neon_blue.color.set(p.neonBlue);
      setDayEmissive(matByName.mat_neon_blue, p.neonBlue, 0.32);
      setNightEmissive(matByName.mat_neon_blue, p.neonBlue, 1.55);
    }
    if (matByName.mat_power_led) {
      matByName.mat_power_led.color.set(p.led);
      setDayEmissive(matByName.mat_power_led, p.led, 0.28);
      setNightEmissive(matByName.mat_power_led, p.led, 1.4);
    }
  });

  // 1. Primary Recessed Chassis & Inner Matte Backing
  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.signW, L.signH, L.frameD, L.borderW, L.recessD, 0.014 * S, { upAxis: '+z' })
  );
  const frameMesh = markNamedPart(makeMesh('sign_housing_frame', frameGeo, matFrame));
  frameMesh.position.set(0, 0, L.frameCenterZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const innerBackGeo = makeRoundedBox(
    L.innerW - 0.012 * S, L.innerH - 0.012 * S, L.backplateThick,
    0.008 * S, 1, L.smoothness
  );
  const innerBackMesh = markNamedPart(makeMesh('sign_inner_backplate', innerBackGeo, matBacking));
  innerBackMesh.position.set(0, 0, L.recessBackZ + L.backplateThick * 0.5);
  animGroup.add(innerBackMesh);
  innerBackGeo.dispose();

  // Rear mounting cleat plate & ventilation detail (back_34 polish)
  const backMountGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.signW * 0.76, L.signH * 0.62, L.backPlateD, 0.010 * S, 1, 2.5)
  );
  const backMountMesh = markNamedPart(makeMesh('sign_rear_mount_plate', backMountGeo, matFrame));
  backMountMesh.position.set(0, 0, L.backPlateD * 0.5);
  animGroup.add(backMountMesh);
  backMountGeo.dispose();

  const ventRibGeo = makeRoundedBox(L.signW * 0.44, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const vy = (vi - 1.5) * 0.044 * S;
    const rib = makeMesh(`rear_vent_rib_${vi + 1}`, ventRibGeo, matRubber);
    rib.position.set(0, vy, 0.007 * S);
    animGroup.add(rib);
  }
  ventRibGeo.dispose();

  const conduitBossGeo = makeRoundedBox(0.088 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.4);
  const conduitBoss = makeMesh('rear_conduit_boss', conduitBossGeo, matChrome);
  conduitBoss.position.set(-L.signW * 0.24, -L.signH * 0.14, 0.011 * S);
  animGroup.add(conduitBoss);
  conduitBossGeo.dispose();

  // 2. Corner Reinforcement Brackets & Brass Hex Rivets
  const bracketGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.082 * S, 0.082 * S, L.frameD + 0.012 * S, 0.010 * S, 1, 2.5)
  );
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
  boltGeo.rotateX(Math.PI / 2);

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cx = sx * (L.signW * 0.5 - 0.032 * S);
      const cy = sy * (L.signH * 0.5 - 0.032 * S);
      const bracket = makeMesh(`corner_bracket_${tag}`, bracketGeo, matChrome);
      bracket.position.set(cx, cy, L.frameCenterZ);
      animGroup.add(bracket);

      const bolt = makeMesh(`corner_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(cx, cy, L.frameFrontZ + 0.007 * S);
      animGroup.add(bolt);
    }
  }
  bracketGeo.dispose();
  boltGeo.dispose();

  // 3. Bottom Transformer Housing, Switch, Pull-Chain, Power Cord & Spec Decal
  const transGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.transW, L.transH, L.transD, 0.014 * S, 2, L.smoothness)
  );
  const transMesh = markNamedPart(makeMesh('transformer_box', transGeo, matFrame));
  transMesh.position.set(0, L.transCenterY, L.frameCenterZ - 0.004 * S);
  animGroup.add(transMesh);
  transGeo.dispose();

  const transDecalMat = makeCanvasDecal('mat_transformer_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEON 120V', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#00B8FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OPEN SIGN', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('transformer_spec_decal', transMesh, transDecalMat, [L.transW * 0.62, L.transH * 0.56], {
    face: '+z',
    offsetUV: [-0.02 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledBezelGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.012 * S, 10);
  ledBezelGeo.rotateX(Math.PI / 2);
  const ledBezel = makeMesh('power_led_bezel', ledBezelGeo, matChrome);
  ledBezel.position.set(L.transW * 0.36, L.transCenterY + 0.012 * S, L.frameCenterZ - 0.004 * S + L.transD * 0.5 + 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBulb = markNamedPart(makeMesh('power_status_led', new THREE.SphereGeometry(0.009 * S, 8, 8), matLed, false));
  ledBulb.position.set(L.transW * 0.36, L.transCenterY + 0.012 * S, L.frameCenterZ - 0.004 * S + L.transD * 0.5 + 0.010 * S);
  animGroup.add(ledBulb);

  // Pull-chain switch hanging on right side of transformer
  const pullX = L.transW * 0.42;
  const pullTopY = L.transCenterY - L.transH * 0.5 + 0.010 * S;
  const pullBotY = pullTopY - 0.105 * S;
  const pullZ = L.frameCenterZ;
  makeStrutBetween('pull_chain_cord', [pullX, pullTopY, pullZ], [pullX, pullBotY, pullZ], 0.0038 * S, matBrass, {
    embedA: 0.012 * S, embedB: 0.008 * S, radialSeg: 6, parent: animGroup
  });
  const pullFinialGeo = makeBeveledExtrude(
    [[-0.010 * S, 0.016 * S], [0.010 * S, 0.016 * S], [0.013 * S, -0.012 * S], [0, -0.022 * S], [-0.013 * S, -0.012 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const pullFinial = markNamedPart(makeMesh('pull_chain_finial', pullFinialGeo, matBrass));
  pullFinial.position.set(pullX, pullBotY - 0.010 * S, pullZ);
  animGroup.add(pullFinial);
  pullFinialGeo.dispose();

  // Power cord looping cleanly from transformer left side into rear conduit boss
  const cordPts = [
    [-L.transW * 0.48, L.transCenterY, L.frameCenterZ - 0.004 * S],
    [-L.transW * 0.64, L.transCenterY - 0.025 * S, L.frameCenterZ - 0.016 * S],
    [-L.signW * 0.30, -L.signH * 0.44, 0.028 * S],
    [-L.signW * 0.24, -L.signH * 0.14, 0.014 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0075 * S, 18, 8);
  const cordMesh = markNamedPart(makeMesh('power_cord_loop', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // Helper: mount a neon tube standoff post + rubber collar bridging to inner backplate
  const addTubeStandoff = (name, x, y, tubeZ, rTube) => {
    makeStrutBetween(
      name,
      [x, y, L.backplateFrontZ - 0.008 * S],
      [x, y, tubeZ - rTube * 0.35],
      0.0055 * S,
      matChrome,
      { embedA: 0.006 * S, embedB: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  };
  const addElectrodeBoot = (name, x, y, tubeZ) => {
    makeStrutBetween(
      name,
      [x, y, L.backplateFrontZ - 0.008 * S],
      [x, y, tubeZ + 0.004 * S],
      0.0095 * S,
      matRubber,
      { embedA: 0.006 * S, embedB: 0.004 * S, radialSeg: 8, parent: animGroup }
    );
  };

  // 4. Sculpted 3D Blue Neon Outer Stadium Border
  const borderRx = L.innerW * 0.455;
  const borderRy = L.innerH * 0.415;
  const cornerR = Math.min(borderRy * 0.62, borderRx * 0.28);
  const flatX = borderRx - cornerR;
  const flatY = borderRy - cornerR;
  const borderPts = [];
  const cornerCenters = [
    [flatX, flatY, 0, Math.PI * 0.5],
    [-flatX, flatY, Math.PI * 0.5, Math.PI],
    [-flatX, -flatY, Math.PI, Math.PI * 1.5],
    [flatX, -flatY, Math.PI * 1.5, Math.PI * 2]
  ];
  for (const [cx, cy, a0, a1] of cornerCenters) {
    for (let i = 0; i <= 5; i++) {
      const a = a0 + (a1 - a0) * (i / 5);
      borderPts.push([cx + Math.cos(a) * cornerR, cy + Math.sin(a) * cornerR, L.blueTubeZ]);
    }
  }
  const blueBorderGeo = makeTaperedTube(borderPts, L.rTubeBlue, 52, 10, { closed: true });
  const blueBorderMesh = markNamedPart(makeMesh('neon_border_blue', blueBorderGeo, matNeonBlue, false));
  animGroup.add(blueBorderMesh);
  blueBorderGeo.dispose();

  const borderSupports = [
    [0, borderRy], [0, -borderRy],
    [-flatX * 0.72, borderRy], [flatX * 0.72, borderRy],
    [-flatX * 0.72, -borderRy], [flatX * 0.72, -borderRy],
    [-borderRx, 0], [borderRx, 0]
  ];
  for (const [idx, [sx, sy]] of borderSupports.entries()) {
    addTubeStandoff(`border_standoff_${idx + 1}`, sx, sy, L.blueTubeZ, L.rTubeBlue);
  }
  addElectrodeBoot('border_boot_l', -0.06 * S, -borderRy, L.blueTubeZ);
  addElectrodeBoot('border_boot_r', 0.06 * S, -borderRy, L.blueTubeZ);

  // 5. Sculpted 3D Red Neon "O P E N" Letters
  const letterH = L.innerH * 0.46;
  const halfLH = letterH * 0.5;
  const stepX = (L.innerW * 0.78) / 4;
  const halfLW = Math.min(stepX * 0.36, halfLH * 0.72);

  // Letter O (closed smooth oval)
  const ox = -1.5 * stepX;
  const oPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    oPts.push([ox + Math.cos(a) * halfLW, Math.sin(a) * halfLH, L.redTubeZ]);
  }
  const oGeo = makeTaperedTube(oPts, L.rTubeRed, 28, 10, { closed: true });
  animGroup.add(markNamedPart(makeMesh('neon_letter_o', oGeo, matNeonRed, false)));
  oGeo.dispose();
  addTubeStandoff('letter_o_standoff_t', ox, halfLH, L.redTubeZ, L.rTubeRed);
  addElectrodeBoot('letter_o_boot_b', ox, -halfLH, L.redTubeZ);

  // Letter P (stem + rounded upper bowl)
  const px = -0.5 * stepX;
  const pBowlCy = halfLH * 0.44;
  const pBowlRy = halfLH * 0.56;
  const pPts = [
    [px - halfLW * 0.85, -halfLH, L.redTubeZ],
    [px - halfLW * 0.85, 0, L.redTubeZ],
    [px - halfLW * 0.85, halfLH, L.redTubeZ],
    [px + halfLW * 0.15, halfLH, L.redTubeZ],
    [px + halfLW * 0.85, pBowlCy + pBowlRy * 0.72, L.redTubeZ],
    [px + halfLW * 0.98, pBowlCy, L.redTubeZ],
    [px + halfLW * 0.85, pBowlCy - pBowlRy * 0.72, L.redTubeZ],
    [px + halfLW * 0.15, pBowlCy - pBowlRy, L.redTubeZ],
    [px - halfLW * 0.72, pBowlCy - pBowlRy, L.redTubeZ]
  ];
  const pGeo = makeTaperedTube(pPts, L.rTubeRed, 28, 10);
  animGroup.add(markNamedPart(makeMesh('neon_letter_p', pGeo, matNeonRed, false)));
  pGeo.dispose();
  addElectrodeBoot('letter_p_boot_b', px - halfLW * 0.85, -halfLH, L.redTubeZ);
  addTubeStandoff('letter_p_standoff_t', px + halfLW * 0.85, pBowlCy, L.redTubeZ, L.rTubeRed);

  // Letter E (outer spine + top/bottom bars + center bar)
  const ex = 0.5 * stepX;
  const eOuterPts = [
    [ex + halfLW * 0.88, halfLH, L.redTubeZ],
    [ex - halfLW * 0.72, halfLH, L.redTubeZ],
    [ex - halfLW * 0.85, halfLH * 0.76, L.redTubeZ],
    [ex - halfLW * 0.85, -halfLH * 0.76, L.redTubeZ],
    [ex - halfLW * 0.72, -halfLH, L.redTubeZ],
    [ex + halfLW * 0.92, -halfLH, L.redTubeZ]
  ];
  const eOuterGeo = makeTaperedTube(eOuterPts, L.rTubeRed, 24, 10);
  animGroup.add(markNamedPart(makeMesh('neon_letter_e', eOuterGeo, matNeonRed, false)));
  eOuterGeo.dispose();

  const eMidPts = [
    [ex - halfLW * 0.72, 0.005 * S, L.redTubeZ],
    [ex + halfLW * 0.65, 0.005 * S, L.redTubeZ]
  ];
  const eMidGeo = makeTaperedTube(eMidPts, L.rTubeRed * 0.96, 8, 10);
  animGroup.add(makeMesh('neon_letter_e_mid', eMidGeo, matNeonRed, false));
  eMidGeo.dispose();
  addElectrodeBoot('letter_e_boot_t', ex + halfLW * 0.88, halfLH, L.redTubeZ);
  addElectrodeBoot('letter_e_boot_b', ex + halfLW * 0.92, -halfLH, L.redTubeZ);
  addTubeStandoff('letter_e_standoff_m', ex - halfLW * 0.85, 0, L.redTubeZ, L.rTubeRed);

  // Letter N (continuous 3-stroke zig-zag)
  const nx = 1.5 * stepX;
  const nPts = [
    [nx - halfLW * 0.85, -halfLH, L.redTubeZ],
    [nx - halfLW * 0.85, halfLH * 0.82, L.redTubeZ],
    [nx - halfLW * 0.72, halfLH, L.redTubeZ],
    [nx + halfLW * 0.72, -halfLH, L.redTubeZ],
    [nx + halfLW * 0.85, -halfLH * 0.82, L.redTubeZ],
    [nx + halfLW * 0.85, halfLH, L.redTubeZ]
  ];
  const nGeo = makeTaperedTube(nPts, L.rTubeRed, 26, 10);
  animGroup.add(markNamedPart(makeMesh('neon_letter_n', nGeo, matNeonRed, false)));
  nGeo.dispose();
  addElectrodeBoot('letter_n_boot_l', nx - halfLW * 0.85, -halfLH, L.redTubeZ);
  addElectrodeBoot('letter_n_boot_r', nx + halfLW * 0.85, halfLH, L.redTubeZ);
  addTubeStandoff('letter_n_standoff_c', nx, 0, L.redTubeZ, L.rTubeRed);

  // 6. Structure Knob: Blue Neon Accent Underline/Overline Bars + Corner Pips
  if (hasAccentArrows) {
    const barHalfW = L.innerW * 0.30;
    const barY = borderRy * 0.76;
    for (const [bTag, sy] of [['top', 1], ['bot', -1]]) {
      const yPos = sy * barY;
      const barPts = [
        [-barHalfW, yPos, L.blueTubeZ],
        [0, yPos, L.blueTubeZ],
        [barHalfW, yPos, L.blueTubeZ]
      ];
      const barGeo = makeTaperedTube(barPts, L.rTubeBlue * 0.82, 12, 8);
      animGroup.add(markNamedPart(makeMesh(`neon_accent_bar_${bTag}`, barGeo, matNeonBlue, false)));
      barGeo.dispose();
      addTubeStandoff(`accent_bar_standoff_${bTag}_l`, -barHalfW * 0.72, yPos, L.blueTubeZ, L.rTubeBlue * 0.82);
      addTubeStandoff(`accent_bar_standoff_${bTag}_r`, barHalfW * 0.72, yPos, L.blueTubeZ, L.rTubeBlue * 0.82);
    }

    const pipGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    const pipCollarGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.012 * S, 10);
    pipCollarGeo.rotateX(Math.PI / 2);
    for (const sx of [-1, 1]) {
      const pxPos = sx * (barHalfW + 0.055 * S);
      for (const sy of [-1, 1]) {
        const pyPos = sy * barY;
        const pTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
        const collar = makeMesh(`accent_pip_collar_${pTag}`, pipCollarGeo, matBrass);
        collar.position.set(pxPos, pyPos, L.backplateFrontZ + 0.005 * S);
        animGroup.add(collar);
        const pip = makeMesh(`neon_accent_pip_${pTag}`, pipGeo, matNeonRed, false);
        pip.position.set(pxPos, pyPos, L.backplateFrontZ + 0.015 * S);
        animGroup.add(pip);
      }
    }
    pipGeo.dispose();
    pipCollarGeo.dispose();
  }

  // 7. Structure Knob: Hanging Chain Assembly vs. Flush Wall Standoffs
  if (hasHangingChain) {
    const topY = L.signH * 0.5;
    const barY = topY + L.chainH;
    const chainZ = L.frameCenterZ;
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
    const linkGeo = new THREE.TorusGeometry(0.013 * S, 0.0042 * S, 6, 10);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const hx = sx * L.chainSpanX;

      const eyeRing = makeMesh(`hang_eye_ring_${side}`, ringGeo, matChrome);
      eyeRing.position.set(hx, topY + 0.012 * S, chainZ);
      animGroup.add(eyeRing);

      makeStrutBetween(`hang_chain_core_${side}`, [hx, topY + 0.018 * S, chainZ], [hx, barY, chainZ], 0.0045 * S, matChrome, {
        embedA: 0.008 * S, embedB: 0.012 * S, radialSeg: 6, parent: animGroup
      });

      for (let li = 1; li <= 4; li++) {
        const ly = topY + 0.024 * S + (L.chainH - 0.036 * S) * (li / 5);
        const link = makeMesh(`hang_chain_link_${side}_${li}`, linkGeo, matChrome);
        link.position.set(hx, ly, chainZ);
        link.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
        animGroup.add(link);
      }

      // Bracket arm connecting top bar cleanly back to z = 0 wall plane
      makeStrutBetween(`hang_wall_arm_${side}`, [hx, barY, 0.008 * S], [hx, barY, chainZ], 0.012 * S, matFrame, {
        embedA: 0.008 * S, embedB: 0.010 * S, radialSeg: 8, parent: animGroup
      });
      const wallFootGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.4);
      const wallFoot = makeMesh(`hang_wall_foot_${side}`, wallFootGeo, matChrome);
      wallFoot.position.set(hx, barY, 0.009 * S);
      animGroup.add(wallFoot);
      wallFootGeo.dispose();
    }
    ringGeo.dispose();
    linkGeo.dispose();

    const topBarGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.chainSpanX * 2 + 0.09 * S, 0.028 * S, 0.028 * S, 0.007 * S, 1, 2.4)
    );
    const topBar = markNamedPart(makeMesh('wall_hang_crossbar', topBarGeo, matFrame));
    topBar.position.set(0, barY, chainZ);
    animGroup.add(topBar);
    topBarGeo.dispose();
  } else {
    const standoffGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, L.backPlateD + 0.008 * S, 10);
    standoffGeo.rotateX(Math.PI / 2);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
        const standoff = makeMesh(`flush_wall_standoff_${tag}`, standoffGeo, matChrome);
        standoff.position.set(
          sx * (L.signW * 0.44),
          sy * (L.signH * 0.38),
          (L.backPlateD + 0.008 * S) * 0.5
        );
        animGroup.add(standoff);
      }
    }
    standoffGeo.dispose();
  }

  // 8. Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.signH * 0.5, L.frameCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_neon_sign_body',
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