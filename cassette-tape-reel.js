// Asset: cassette_tape_reel | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hero stylized retro audio cassette with twin articulated spoked tape reels,
// dual-sided 512px vinyl labels, recessed hollow tape bay, and optional desktop cradle.

export const meta = {
  id: 'cassette_tape_reel',
  name: 'Cassette Tape Reel',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'spinning_reels', 'customizable_colorway'],
  sceneTags: ['retro', 'cassette', 'tape', 'reel', 'audio', 'music', 'analog', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center rim of cassette shell for stacking small props or indicators',
    slot_1: 'Left supply reel spindle hub center for drive pins or status VFX',
    slot_2: 'Right take-up reel spindle hub center for drive pins or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_amber',
      options: ['studio_amber', 'cyber_teal', 'midnight_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cassetteWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.16,
      step: 0.04
    },
    tapeBalance: {
      type: 'number',
      group: 'structure',
      default: 0.35,
      min: 0.15,
      max: 0.85,
      step: 0.05
    },
    hasDisplayStand: {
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
      min: 0.65,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio C-90 Mixtape',
      values: {
        colorway: 'studio_amber',
        accentColor: '',
        cassetteWidth: 0.96,
        tapeBalance: 0.35,
        hasDisplayStand: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Pocket Bare Cassette',
      values: {
        colorway: 'midnight_chrome',
        accentColor: '',
        cassetteWidth: 0.80,
        tapeBalance: 0.50,
        hasDisplayStand: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Master Studio Reel',
      values: {
        colorway: 'studio_amber',
        accentColor: '#FF9E2C',
        cassetteWidth: 1.12,
        tapeBalance: 0.75,
        hasDisplayStand: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Neon Synthwave Tape',
      values: {
        colorway: 'cyber_teal',
        accentColor: '#00E5FF',
        cassetteWidth: 0.96,
        tapeBalance: 0.65,
        hasDisplayStand: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Standalone Chrome',
      values: {
        colorway: 'midnight_chrome',
        accentColor: '#FF3B6B',
        cassetteWidth: 1.08,
        tapeBalance: 0.25,
        hasDisplayStand: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'retro_boombox_deck',
    'portable_cassette_player',
    'vintage_studio_headphones',
    'analog_vu_meter_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_amber', 'cyber_teal', 'midnight_chrome'], 'studio_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cassetteWidth = clamp(options.cassetteWidth, 0.76, 1.16, 0.96);
  const tapeBalance = clamp(options.tapeBalance, 0.15, 0.85, 0.35);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.65, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cassetteWidth, tapeBalance, hasDisplayStand, nightMode, scale: scaleVal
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
    studio_amber: {
      shell: '#353B45',
      trim: '#252A32',
      tape: '#42281A',
      hub: '#F7F1E3',
      metal: '#C4CDD8',
      stand: '#464E5B',
      led: '#FF9E2C',
      stripeA: '#E85D38',
      stripeB: '#F4A236',
      paper: '#FBF5E6'
    },
    cyber_teal: {
      shell: '#2B3544',
      trim: '#1C232E',
      tape: '#2B2330',
      hub: '#EAF6F8',
      metal: '#B4C4D4',
      stand: '#333F52',
      led: '#00E5FF',
      stripeA: '#00C4D4',
      stripeB: '#FF4B7D',
      paper: '#EFF7FA'
    },
    midnight_chrome: {
      shell: '#262A30',
      trim: '#181B20',
      tape: '#322420',
      hub: '#ECEFF4',
      metal: '#D4A24C',
      stand: '#2F343D',
      led: '#FF3B6B',
      stripeA: '#D4A24C',
      stripeB: '#C93B4B',
      paper: '#F4EFE4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_amber;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = cassetteWidth * S;
  const bodyH = bodyW * 0.645;
  const bodyD = bodyW * 0.165;
  const faceThick = bodyD * 0.24;
  const cavityD = bodyD - faceThick * 2;
  const standBaseH = hasDisplayStand ? 0.052 * S : 0;
  const shellBotY = hasDisplayStand ? standBaseH + 0.008 * S : 0;
  const shellCenterY = shellBotY + bodyH * 0.5;
  const winW = bodyW * 0.54;
  const winH = bodyH * 0.26;
  const winCenterY = shellCenterY + bodyH * 0.04;
  const reelSpanX = bodyW * 0.22;
  const reelY = winCenterY;
  const rHubOuter = bodyH * 0.135;
  const rHubInner = bodyH * 0.082;
  const rTapeMin = rHubOuter + 0.014 * S;
  const rTapeMax = bodyH * 0.285;
  const rTapeLeft = rTapeMin + (rTapeMax - rTapeMin) * (1.0 - tapeBalance);
  const rTapeRight = rTapeMin + (rTapeMax - rTapeMin) * tapeBalance;
  const bridgeW = bodyW * 0.64;
  const bridgeH = bodyH * 0.185;
  const bridgeProtrude = 0.024 * S;
  const rScrew = 0.015 * S;
  const rRoller = 0.022 * S;
  const L = strictLayout({
    S, bodyW, bodyH, bodyD, faceThick, cavityD, standBaseH, shellBotY, shellCenterY,
    winW, winH, winCenterY, reelSpanX, reelY, rHubOuter, rHubInner,
    rTapeMin, rTapeMax, rTapeLeft, rTapeRight, bridgeW, bridgeH, bridgeProtrude,
    rScrew, rRoller, smoothness: roleProfile.smoothness
  });

  const matShell = makeMat('mat_cassette_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cassette_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matTape = makeMat('mat_magnetic_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.28, metalness: 0.24
  });
  const matHub = makeMat('mat_reel_hub', 'primary_surface', {
    color: pal.hub, roughness: 0.42, metalness: 0.02
  });
  const matMetal = makeMat('mat_cassette_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStand = makeMat('mat_display_stand', 'metal_hardware', {
    color: pal.stand, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_window_glass', 'glass_clear', {
    color: '#CFE9F7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6
  });
  const matLed = makeMat('mat_cassette_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_amber;
    const aHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cassette_shell) matByName.mat_cassette_shell.color.set(p.shell);
    if (matByName.mat_cassette_trim) matByName.mat_cassette_trim.color.set(p.trim);
    if (matByName.mat_magnetic_tape) matByName.mat_magnetic_tape.color.set(p.tape);
    if (matByName.mat_reel_hub) matByName.mat_reel_hub.color.set(p.hub);
    if (matByName.mat_cassette_metal) matByName.mat_cassette_metal.color.set(p.metal);
    if (matByName.mat_display_stand) matByName.mat_display_stand.color.set(p.stand);
    if (matByName.mat_cassette_led) {
      matByName.mat_cassette_led.color.set(aHex);
      setDayEmissive(matByName.mat_cassette_led, aHex, 0.18);
      setNightEmissive(matByName.mat_cassette_led, aHex, 1.35);
    }
  });

  const makeCirclePts = (radius, segs, cw = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const hw = L.bodyW * 0.5;
  const hh = L.bodyH * 0.5;
  const outerRect = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
  const whw = L.winW * 0.5;
  const whh = L.winH * 0.5;
  const winYOff = L.winCenterY - L.shellCenterY;
  const winHole = [
    [-whw, winYOff + whh],
    [whw, winYOff + whh],
    [whw, winYOff - whh],
    [-whw, winYOff - whh]
  ];

  const shellFaceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRect, L.faceThick, 0.009 * S, {
    axis: 'z',
    cornerRadius: 0.028 * S,
    bevelSegments: 2,
    holes: [winHole]
  }));
  const shellFront = markNamedPart(makeMesh('cassette_shell_front', shellFaceGeo, matShell));
  shellFront.position.set(0, L.shellCenterY, L.bodyD * 0.5 - L.faceThick * 0.5);
  animGroup.add(shellFront);

  const shellBack = markNamedPart(makeMesh('cassette_shell_back', shellFaceGeo, matShell));
  shellBack.position.set(0, L.shellCenterY, -L.bodyD * 0.5 + L.faceThick * 0.5);
  animGroup.add(shellBack);
  shellFaceGeo.dispose();

  const rimD = L.cavityD + 0.012 * S;
  const rimThick = 0.036 * S;
  const topRimGeo = makeRoundedBox(L.bodyW - 0.022 * S, rimThick, rimD, 0.008 * S, 1, 2.4);
  const topRim = markNamedPart(makeMesh('cassette_rim_top', topRimGeo, matTrim));
  topRim.position.set(0, L.shellCenterY + L.bodyH * 0.5 - rimThick * 0.5 - 0.004 * S, 0);
  animGroup.add(topRim);

  const botRim = makeMesh('cassette_rim_bottom', topRimGeo, matTrim);
  botRim.position.set(0, L.shellCenterY - L.bodyH * 0.5 + rimThick * 0.5 + 0.004 * S, 0);
  animGroup.add(botRim);
  topRimGeo.dispose();

  const sideRimGeo = makeRoundedBox(rimThick, L.bodyH - rimThick * 2 - 0.012 * S, rimD, 0.008 * S, 1, 2.4);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const sRim = makeMesh(`cassette_rim_${sideTag}`, sideRimGeo, matTrim);
    sRim.position.set(sx * (L.bodyW * 0.5 - rimThick * 0.5 - 0.004 * S), L.shellCenterY, 0);
    animGroup.add(sRim);

    const gripGeo = makeRoundedBox(0.012 * S, L.bodyH * 0.42, L.bodyD * 0.54, 0.004 * S, 1, 2.4);
    const grip = makeMesh(`cassette_grip_${sideTag}`, gripGeo, matTrim);
    grip.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.shellCenterY + 0.02 * S, 0);
    animGroup.add(grip);
    gripGeo.dispose();

    const tabGeo = makeRoundedBox(0.068 * S, 0.018 * S, L.bodyD * 0.46, 0.004 * S, 1, 2.5);
    const tab = makeMesh(`write_protect_tab_${sideTag}`, tabGeo, matMetal);
    tab.position.set(sx * (L.bodyW * 0.34), L.shellCenterY + L.bodyH * 0.5 + 0.005 * S, 0);
    animGroup.add(tab);
    tabGeo.dispose();
  }
  sideRimGeo.dispose();

  const bridgePts = [
    [-L.bridgeW * 0.5, 0],
    [L.bridgeW * 0.5, 0],
    [L.bridgeW * 0.41, L.bridgeH],
    [-L.bridgeW * 0.41, L.bridgeH]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, L.bridgeProtrude, 0.007 * S, {
    axis: 'z',
    cornerRadius: 0.016 * S,
    bevelSegments: 2
  }));
  const bridgeFront = markNamedPart(makeMesh('head_bridge_front', bridgeGeo, matTrim));
  bridgeFront.position.set(0, L.shellBotY + 0.004 * S, L.bodyD * 0.5 + L.bridgeProtrude * 0.42);
  animGroup.add(bridgeFront);

  const bridgeBack = makeMesh('head_bridge_back', bridgeGeo, matTrim);
  bridgeBack.position.set(0, L.shellBotY + 0.004 * S, -L.bodyD * 0.5 - L.bridgeProtrude * 0.42);
  animGroup.add(bridgeBack);
  bridgeGeo.dispose();

  const capstanGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, L.bodyD + L.bridgeProtrude * 2.05, 14);
  capstanGeo.rotateX(Math.PI / 2);
  const guidePinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.bodyD + L.bridgeProtrude * 2.12, 10);
  guidePinGeo.rotateX(Math.PI / 2);
  const rollerGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, L.cavityD * 0.72, 14);
  rollerGeo.rotateX(Math.PI / 2);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const capstan = makeMesh(`capstan_bushing_${sideTag}`, capstanGeo, matMetal);
    capstan.position.set(sx * L.bridgeW * 0.28, L.shellBotY + L.bridgeH * 0.48, 0);
    animGroup.add(capstan);

    const pin = makeMesh(`align_pin_${sideTag}`, guidePinGeo, matShell);
    pin.position.set(sx * L.bridgeW * 0.14, L.shellBotY + L.bridgeH * 0.44, 0);
    animGroup.add(pin);

    const roller = makeMesh(`tape_roller_${sideTag}`, rollerGeo, matMetal);
    roller.position.set(sx * (L.bodyW * 0.36), L.shellBotY + L.bridgeH * 0.62, 0);
    animGroup.add(roller);
  }
  capstanGeo.dispose(); guidePinGeo.dispose(); rollerGeo.dispose();

  const padSpringGeo = makeRoundedBox(0.11 * S, 0.018 * S, L.cavityD * 0.65, 0.004 * S, 1, 2.5);
  const padSpring = markNamedPart(makeMesh('pressure_pad_spring', padSpringGeo, matMetal));
  padSpring.position.set(0, L.shellBotY + 0.032 * S, 0);
  animGroup.add(padSpring);
  padSpringGeo.dispose();

  const ribbonBridge = makeMesh(
    'tape_ribbon_bridge',
    makeRoundedBox(L.bodyW * 0.72, 0.008 * S, L.cavityD * 0.56, 0.002 * S, 1, 2.0),
    matTape
  );
  ribbonBridge.position.set(0, L.shellBotY + 0.056 * S, 0);
  animGroup.add(ribbonBridge);

  const bezelW = L.winW + 0.032 * S;
  const bezelH = L.winH + 0.032 * S;
  const bezelOuter = [
    [-bezelW * 0.5, -bezelH * 0.5],
    [bezelW * 0.5, -bezelH * 0.5],
    [bezelW * 0.5, bezelH * 0.5],
    [-bezelW * 0.5, bezelH * 0.5]
  ];
  const bezelHole = [
    [-whw, whh],
    [whw, whh],
    [whw, -whh],
    [-whw, -whh]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuter, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1, holes: [bezelHole]
  }));
  const bezelFront = markNamedPart(makeMesh('window_bezel_front', bezelGeo, matMetal));
  bezelFront.position.set(0, L.winCenterY, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(bezelFront);

  const bezelBack = makeMesh('window_bezel_back', bezelGeo, matMetal);
  bezelBack.position.set(0, L.winCenterY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(bezelBack);
  bezelGeo.dispose();

  const glassGeo = makeRoundedBox(L.winW - 0.008 * S, L.winH - 0.008 * S, 0.007 * S, 0.003 * S, 1, 2.2);
  const glassFront = markNamedPart(makeMesh('window_glass_front', glassGeo, matGlass, false));
  glassFront.position.set(0, L.winCenterY, L.bodyD * 0.5 - L.faceThick * 0.35);
  animGroup.add(glassFront);

  const glassBack = makeMesh('window_glass_back', glassGeo, matGlass, false);
  glassBack.position.set(0, L.winCenterY, -L.bodyD * 0.5 + L.faceThick * 0.35);
  animGroup.add(glassBack);
  glassGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.winW * 0.72, 0.011 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const ledBarFront = markNamedPart(makeMesh('window_led_bar_front', ledBarGeo, matLed, false));
  ledBarFront.position.set(0, L.winCenterY + L.winH * 0.5 + 0.012 * S, L.bodyD * 0.5 + 0.009 * S);
  animGroup.add(ledBarFront);

  const ledBarBack = makeMesh('window_led_bar_back', ledBarGeo, matLed, false);
  ledBarBack.position.set(0, L.winCenterY + L.winH * 0.5 + 0.012 * S, -L.bodyD * 0.5 - 0.009 * S);
  animGroup.add(ledBarBack);
  ledBarGeo.dispose();

  const labelW = L.bodyW * 0.84;
  const labelH = L.bodyH * 0.215;
  const labelY = L.shellCenterY + L.bodyH * 0.5 - labelH * 0.5 - 0.036 * S;
  const labelPlateGeo = makeRoundedBox(labelW, labelH, 0.010 * S, 0.005 * S, 1, 2.4);

  const labelPlateFront = markNamedPart(makeMesh('label_plate_front', labelPlateGeo, matHub));
  labelPlateFront.position.set(0, labelY, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(labelPlateFront);

  const labelPlateBack = markNamedPart(makeMesh('label_plate_back', labelPlateGeo, matHub));
  labelPlateBack.position.set(0, labelY, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(labelPlateBack);
  labelPlateGeo.dispose();

  const matLabelFront = makeCanvasDecal('mat_label_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeA;
    ctx2d.fillRect(0, h * 0.62, w, h * 0.16);
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, h * 0.78, w, h * 0.12);
    ctx2d.strokeStyle = '#252A32';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(22, 22, 74, 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('A', 59, 58, 64);
    ctx2d.fillStyle = '#252A32';
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('OPENPOLY C-90', 112, 46, w - 220);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#555E6B';
    ctx2d.fillText('HIGH BIAS · ANALOG STEREO', 112, 74, w - 220);
    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#252A32';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('90 MIN', w - 24, 52, 92);
  }, { width: 512, height: 144, roughness: 0.62, metalness: 0.02, transparent: false });

  mountSurfaceDecal('cassette_label_front', labelPlateFront, matLabelFront, [labelW * 0.96, labelH * 0.92], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const matLabelBack = makeCanvasDecal('mat_label_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, h * 0.64, w, h * 0.14);
    ctx2d.fillStyle = pal.stripeA;
    ctx2d.fillRect(0, h * 0.78, w, h * 0.12);
    ctx2d.strokeStyle = '#252A32';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(22, 22, 74, 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('B', 59, 58, 64);
    ctx2d.fillStyle = '#252A32';
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('STUDIO MIX · SIDE B', 112, 46, w - 210);
    ctx2d.strokeStyle = '#8B949E';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(112, 72);
    ctx2d.lineTo(w - 28, 72);
    ctx2d.stroke();
  }, { width: 512, height: 144, roughness: 0.62, metalness: 0.02, transparent: false });

  mountSurfaceDecal('cassette_label_back', labelPlateBack, matLabelBack, [labelW * 0.96, labelH * 0.92], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew * 0.85, 0.010 * S, 10);
  screwGeo.rotateX(Math.PI / 2);
  const screwCoords = [
    [-L.bodyW * 0.445, L.shellCenterY + L.bodyH * 0.435],
    [L.bodyW * 0.445, L.shellCenterY + L.bodyH * 0.435],
    [-L.bodyW * 0.445, L.shellCenterY - L.bodyH * 0.435],
    [L.bodyW * 0.445, L.shellCenterY - L.bodyH * 0.435],
    [0, L.shellBotY + L.bridgeH * 0.54]
  ];
  for (const [si, [sx, sy]] of screwCoords.entries()) {
    const zPush = si === 4 ? L.bodyD * 0.5 + L.bridgeProtrude * 0.88 : L.bodyD * 0.5 + 0.004 * S;
    const scF = makeMesh(`shell_screw_f_${si + 1}`, screwGeo, matMetal);
    scF.position.set(sx, sy, zPush);
    animGroup.add(scF);
    const scB = makeMesh(`shell_screw_b_${si + 1}`, screwGeo, matMetal);
    scB.position.set(sx, sy, -zPush);
    animGroup.add(scB);
  }
  screwGeo.dispose();

  const cogPts = makeCogPoints(6, L.rHubOuter, L.rHubInner, 0.46);
  const hubHolePts = makeCirclePts(L.rHubInner * 0.62, 16, true);
  const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, L.cavityD * 0.88, 0.005 * S, {
    axis: 'z', bevelSegments: 1, holes: [hubHolePts]
  }));
  const spokeGeo = makeRoundedBox(L.rHubOuter * 0.72, 0.014 * S, L.cavityD * 0.94, 0.003 * S, 1, 2.2);
  const collarRingPts = makeCirclePts(L.rHubInner * 0.78, 18, false);
  const collarHolePts = makeCirclePts(L.rHubInner * 0.56, 16, true);
  const collarGeo = makeBeveledExtrude(collarRingPts, L.cavityD * 0.96, 0.003 * S, {
    axis: 'z', bevelSegments: 1, holes: [collarHolePts]
  });

  const reelConfigs = [
    { side: 'l', x: -L.reelSpanX, rTape: L.rTapeLeft, previewAngle: tapeBalance * 2.2 },
    { side: 'r', x: L.reelSpanX, rTape: L.rTapeRight, previewAngle: -tapeBalance * 2.6 + 0.5 }
  ];
  const reelOffsets = {};

  for (const cfg of reelConfigs) {
    const pivot = markNamedPart(mountPivotAtLocal(`reel_${cfg.side}_pivot`, animGroup, [cfg.x, L.reelY, 0], {
      role: 'reel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'z' }
    }));
    const offset = makeOffsetGroup(pivot, `reel_${cfg.side}_offset`, { rot: [0, 0, cfg.previewAngle] });
    reelOffsets[cfg.side] = offset;

    const hubMesh = markNamedPart(makeMesh(`reel_hub_${cfg.side}`, hubGeo, matHub));
    offset.add(hubMesh);

    const collarMesh = makeMesh(`reel_collar_${cfg.side}`, collarGeo, matMetal);
    offset.add(collarMesh);

    const tapeOuterPts = makeCirclePts(cfg.rTape, 28, false);
    const tapeInnerPts = makeCirclePts(L.rHubOuter * 0.94, 20, true);
    const tapeGeo = makeBeveledExtrude(tapeOuterPts, L.cavityD * 0.74, 0.004 * S, {
      axis: 'z', bevelSegments: 1, holes: [tapeInnerPts]
    });
    const tapeMesh = markNamedPart(makeMesh(`tape_pancake_${cfg.side}`, tapeGeo, matTape));
    offset.add(tapeMesh);
    tapeGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const ang = (k / 3) * Math.PI * 2;
      const spoke = makeMesh(`reel_spoke_${cfg.side}_${k + 1}`, spokeGeo, matMetal);
      spoke.rotation.z = ang;
      spoke.position.set(Math.cos(ang) * L.rHubOuter * 0.52, Math.sin(ang) * L.rHubOuter * 0.52, 0);
      offset.add(spoke);
    }

    const rollerX = (cfg.side === 'l' ? -1 : 1) * L.bodyW * 0.36;
    const rollerY = L.shellBotY + L.bridgeH * 0.62;
    const tangentX = cfg.x + (cfg.side === 'l' ? -1 : 1) * cfg.rTape * 0.78;
    const tangentY = L.reelY - cfg.rTape * 0.45;
    makeStrutBetween(`tape_feed_${cfg.side}`, [tangentX, tangentY, 0], [rollerX, rollerY, 0], 0.009 * S, matTape, {
      embed: 0.006 * S, radialSeg: 8, parent: animGroup
    });
  }
  hubGeo.dispose(); spokeGeo.dispose(); collarGeo.dispose();

  if (hasDisplayStand) {
    const standW = L.bodyW * 1.06;
    const standD = L.bodyD * 1.95;
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW, L.standBaseH, standD, 0.014 * S, {
      segments: 2, smoothness: 2.4, taper: 0.94
    }));
    const standBase = markNamedPart(makeMesh('display_stand_base', baseGeo, matStand));
    standBase.position.set(0, L.standBaseH * 0.5 + 0.008 * S, 0);
    animGroup.add(standBase);
    baseGeo.dispose();

    const footGeo = makeRoundedBox(0.082 * S, 0.014 * S, 0.068 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (standW * 0.40), 0.007 * S, sz * (standD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const jawH = L.bodyH * 0.24;
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, jawH, L.bodyD + 0.044 * S, 0.010 * S, 1, 2.5));
    for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
      const jaw = markNamedPart(makeMesh(`stand_cradle_jaw_${sideTag}`, jawGeo, matStand));
      jaw.position.set(sx * (L.bodyW * 0.5 + 0.018 * S), L.standBaseH + jawH * 0.44, 0);
      animGroup.add(jaw);
    }
    jawGeo.dispose();

    const standLedGeo = makeRoundedBox(standW * 0.46, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const standLed = makeMesh('stand_led_accent', standLedGeo, matLed, false);
    standLed.position.set(0, L.standBaseH * 0.55 + 0.008 * S, standD * 0.5 - 0.003 * S);
    animGroup.add(standLed);
    standLedGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.shellCenterY + L.bodyH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', reelOffsets.l, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', reelOffsets.r, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_cassette_body',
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