// Asset: cyberpunk_terminal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lid_pivot + drawer_deck_pivot)
// Features: Recessed CRT/Holo HUD, sliding cyberdeck tray, hollow data bay, optional holo-marquee

export const meta = {
  id: 'cyberpunk_terminal',
  name: 'Cyberpunk Hacking Terminal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_terminal', 'hinge_mechanism', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'terminal', 'scifi', 'kiosk', 'hacking', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cyberdeck bay for data shard, holo-drive, or keycard pickups',
    top_stack: 'Top crown deck for stacking security drones, signal relays, or small props',
    slot_1: 'Right-side auxiliary data jack port for diagnostic tools or cable couplers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_tokyo_cyan',
      options: ['neo_tokyo_cyan', 'arasaka_crimson', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.04,
      step: 0.04
    },
    hasHoloMarquee: {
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
      label: 'Neo-Tokyo Net Terminal',
      values: { colorway: 'neo_tokyo_cyan', accentColor: '', terminalWidth: 0.78, hasHoloMarquee: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hazard Kiosk',
      values: { colorway: 'hazard_amber', accentColor: '', terminalWidth: 0.62, hasHoloMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Mainframe',
      values: { colorway: 'arasaka_crimson', accentColor: '', terminalWidth: 1.04, hasHoloMarquee: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Breach Active',
      values: { colorway: 'neo_tokyo_cyan', accentColor: '#FF3B6B', terminalWidth: 0.82, hasHoloMarquee: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Console',
      values: { colorway: 'arasaka_crimson', accentColor: '#FF9E2C', terminalWidth: 0.94, hasHoloMarquee: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cyber_data_shard',
    'neon_street_kiosk_sign',
    'tactical_cyberdeck',
    'armored_server_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_tokyo_cyan', 'arasaka_crimson', 'hazard_amber'], 'neo_tokyo_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalWidth = clamp(options.terminalWidth, 0.62, 1.04, 0.78);
  const hasHoloMarquee = options.hasHoloMarquee !== undefined ? Boolean(options.hasHoloMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, terminalWidth, hasHoloMarquee, openAmount, nightMode, scale: scaleVal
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
    neo_tokyo_cyan: {
      chassis: '#2E3440', armor: '#4C566A', hardware: '#B8C4D0',
      brass: '#D4A24C', rubber: '#22262E', neon: '#00E5FF', subNeon: '#FF3B6B'
    },
    arasaka_crimson: {
      chassis: '#26272E', armor: '#8F2938', hardware: '#C4CDD8',
      brass: '#E2B354', rubber: '#1C1E24', neon: '#FF3B6B', subNeon: '#FF9E2C'
    },
    hazard_amber: {
      chassis: '#323740', armor: '#C98E28', hardware: '#9FAAB8',
      brass: '#D4A24C', rubber: '#21242A', neon: '#FF9E2C', subNeon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_tokyo_cyan;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const baseW = terminalWidth * S;
  const baseD = 0.56 * S;
  const footH = 0.032 * S;
  const plinthH = 0.105 * S;
  const pedW = baseW * 0.90;
  const pedH = 0.72 * S;
  const pedD = baseD * 0.86;
  const pedBaseY = footH + plinthH;
  const deskY = pedBaseY + pedH;
  const deskW = baseW * 0.98;
  const deskH = 0.16 * S;
  const deskD = baseD * 1.04;
  const deskCenterZ = 0.04 * S;
  const upperY = deskY + deskH;
  const upperW = baseW * 0.94;
  const upperH = 0.58 * S;
  const upperD = 0.42 * S;
  const upperCenterZ = -0.05 * S;
  const crownY = upperY + upperH;
  const lidH = 0.075 * S;
  const lidArchH = 0.055 * S;
  const lidHingeZ = upperCenterZ - upperD * 0.5;
  const drawerSlideMax = 0.22 * S;
  const rRivet = 0.0095 * S;
  const rCable = 0.017 * S;
  const rTrackball = 0.024 * S;
  const rAntenna = 0.009 * S;

  const L = strictLayout({
    S, smoothVal, baseW, baseD, footH, plinthH,
    pedW, pedH, pedD, pedBaseY,
    deskY, deskW, deskH, deskD, deskCenterZ,
    upperY, upperW, upperH, upperD, upperCenterZ,
    crownY, lidH, lidArchH, lidHingeZ, drawerSlideMax,
    rRivet, rCable, rTrackball, rAntenna
  });

  const matChassis = makeMat('mat_term_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.66, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matArmor = makeMat('mat_term_armor', 'secondary_trim', {
    color: pal.armor, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.80,
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_term_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_term_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_term_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_term_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_term_neon', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.35,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSubNeon = makeMat('mat_term_sub_neon', 'emissive_core', {
    color: pal.subNeon, roughness: 0.18, metalness: 0.10,
    emissive: pal.subNeon, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.subNeon, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.subNeon, nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_term_screen_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: '#0A131E', primaryColor: '#12384C', accentColor: neonHex
    });
    ctx2d.fillStyle = 'rgba(8, 16, 26, 0.72)';
    ctx2d.fillRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = neonHex;
    ctx2d.fillRect(36, 36, w - 72, 42);
    ctx2d.fillStyle = '#09111A';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('NET_RUNNER // NODE-09', 48, 65, w - 96);

    ctx2d.fillStyle = '#C8F6FF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('> ICE_BREACH: [ACTIVE]', 44, 118, w - 88);
    ctx2d.fillText('> UPLINK: 94.8 TB/S', 44, 150, w - 88);
    ctx2d.fillText('> KERNEL: OPENPOLY_OS', 44, 182, w - 88);

    for (let i = 0; i < 6; i++) {
      const barH = 26 + ((i * 29) % 72);
      ctx2d.fillStyle = i % 2 === 0 ? neonHex : pal.subNeon;
      ctx2d.fillRect(46 + i * 34, h - 46 - barH, 22, barH);
    }

    ctx2d.strokeStyle = pal.subNeon;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w - 110, h - 98, 44, 0, Math.PI * 1.6);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.subNeon;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('OK', w - 124, h - 91, 48);

    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.08)';
    for (let y = 26; y < h - 26; y += 8) {
      ctx2d.fillRect(26, y, w - 52, 2);
    }
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.45,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matHazardDecal = makeCanvasDecal('mat_term_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 20, 0);
      ctx2d.lineTo(x + 20 - h, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14171D';
    ctx2d.fillRect(w * 0.26, h * 0.18, w * 0.48, h * 0.64);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.26, h * 0.18, w * 0.48, h * 0.64);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HV-440V', w * 0.5, h * 0.62, w * 0.42);
  }, { width: 256, height: 64, roughness: 0.44, metalness: 0.12 });

  const matRearPlateDecal = makeCanvasDecal('mat_term_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('UNIT: CP-09X', 20, 44, w - 40);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('CAUTION: HOT VENT', 20, 76, w - 40);
    ctx2d.fillStyle = '#8FA0B5';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('SER# 2099-MY-884', 20, 106, w - 40);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.22 });

  const matMarqueeDecal = makeCanvasDecal('mat_term_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0C121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = neonHex;
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NET-LINK 09', w * 0.5, h * 0.66, w - 44);
  }, {
    width: 384, height: 96, roughness: 0.20, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.40,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.40,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_cyan;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_term_chassis) matByName.mat_term_chassis.color.set(p.chassis);
    if (matByName.mat_term_armor) matByName.mat_term_armor.color.set(p.armor);
    if (matByName.mat_term_hardware) matByName.mat_term_hardware.color.set(p.hardware);
    if (matByName.mat_term_brass) matByName.mat_term_brass.color.set(p.brass);
    if (matByName.mat_term_rubber) matByName.mat_term_rubber.color.set(p.rubber);
    if (matByName.mat_term_neon) {
      matByName.mat_term_neon.color.set(nHex);
      setDayEmissive(matByName.mat_term_neon, nHex, 0.35);
      setNightEmissive(matByName.mat_term_neon, nHex, 1.45);
    }
    if (matByName.mat_term_sub_neon) {
      matByName.mat_term_sub_neon.color.set(p.subNeon);
      setDayEmissive(matByName.mat_term_sub_neon, p.subNeon, 0.22);
      setNightEmissive(matByName.mat_term_sub_neon, p.subNeon, 1.25);
    }
    if (matByName.mat_term_screen_decal) {
      setDayEmissive(matByName.mat_term_screen_decal, '#FFFFFF', 0.45);
      setNightEmissive(matByName.mat_term_screen_decal, '#FFFFFF', 1.15);
    }
    if (matByName.mat_term_marquee_decal) {
      setDayEmissive(matByName.mat_term_marquee_decal, '#FFFFFF', 0.40);
      setNightEmissive(matByName.mat_term_marquee_decal, '#FFFFFF', 1.25);
    }
  });

  // 1. Base Plinth & 4 Rubber Leveling Feet
  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, L.smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`term_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.020 * S, 2, L.smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('term_plinth', plinthGeo, matArmor));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  mountSurfaceDecal('term_plinth_hazard', plinthMesh, matHazardDecal, [L.baseW * 0.62, L.plinthH * 0.54], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Lower Server Pedestal + Front Blade Bay + Side Cooling Fins + Rear Exhaust Fan
  const pedGeo = makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, 2, L.smoothVal, 0.96);
  const pedMesh = markNamedPart(makeMesh('term_pedestal', pedGeo, matChassis));
  pedMesh.position.set(0, L.pedBaseY + L.pedH * 0.5 - 0.010 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const bayW = L.pedW * 0.72;
  const bayH = L.pedH * 0.62;
  const bayD = 0.08 * S;
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayW, bayH, bayD, 0.036 * S, 0.048 * S, 0.010 * S, { upAxis: '+z' }));
  const bayMesh = markNamedPart(makeMesh('term_server_bay', bayGeo, matArmor));
  bayMesh.position.set(0, L.pedBaseY + L.pedH * 0.48, L.pedD * 0.5 + 0.016 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bayW - 0.095 * S, 0.072 * S, 0.045 * S, 0.008 * S, 1, 2.6));
  const ledGeo = new THREE.BoxGeometry(0.036 * S, 0.012 * S, 0.010 * S);
  for (let i = 0; i < 3; i++) {
    const by = L.pedBaseY + L.pedH * (0.31 + i * 0.165);
    const blade = makeMesh(`term_server_blade_${i + 1}`, bladeGeo, matHardware);
    blade.position.set(0, by, L.pedD * 0.5 + 0.018 * S);
    animGroup.add(blade);

    const led = makeMesh(`term_blade_led_${i + 1}`, ledGeo, i === 1 ? matSubNeon : matNeon, false);
    led.position.set(bayW * 0.30, by, L.pedD * 0.5 + 0.042 * S);
    animGroup.add(led);
  }
  bladeGeo.dispose();
  ledGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, L.pedD * 0.64, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (let f = 0; f < 4; f++) {
      const fin = makeMesh(`term_side_fin_${sx > 0 ? 'l' : 'r'}_${f + 1}`, finGeo, matHardware);
      fin.position.set(sx * (L.pedW * 0.5 + 0.006 * S), L.pedBaseY + L.pedH * (0.24 + f * 0.16), -0.02 * S);
      animGroup.add(fin);
    }
  }
  finGeo.dispose();

  // Asymmetric Side Hardware: Right Data-Jack Port (-X) & Left Override Lever (+X)
  const portBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, 0.14 * S, 0.012 * S, 2, 2.5));
  const portBox = markNamedPart(makeMesh('term_data_port_box', portBoxGeo, matArmor));
  portBox.position.set(-L.pedW * 0.5 - 0.024 * S, L.pedBaseY + L.pedH * 0.72, 0.08 * S);
  animGroup.add(portBox);
  portBoxGeo.dispose();

  const jackRingGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.026 * S, lodSeg(10, 8));
  jackRingGeo.rotateZ(Math.PI * 0.5);
  const jackRing = makeMesh('term_data_jack_ring', jackRingGeo, matBrass);
  jackRing.position.set(-L.pedW * 0.5 - 0.056 * S, L.pedBaseY + L.pedH * 0.72, 0.08 * S);
  animGroup.add(jackRing);
  jackRingGeo.dispose();

  const cablePts = [
    [-L.pedW * 0.5 - 0.032 * S, L.pedBaseY + L.pedH * 0.80, 0.04 * S],
    [-L.pedW * 0.5 - 0.078 * S, L.deskY + L.deskH * 0.45, -0.01 * S],
    [-L.upperW * 0.5 - 0.052 * S, L.upperY + L.upperH * 0.28, L.upperCenterZ - 0.04 * S],
    [-L.upperW * 0.5 + 0.012 * S, L.upperY + L.upperH * 0.36, L.upperCenterZ - 0.04 * S]
  ];
  const sideCableGeo = makeTaperedTube(cablePts, L.rCable, lodSeg(14, 10), lodSeg(8, 6));
  const sideCable = markNamedPart(makeMesh('term_side_conduit', sideCableGeo, matRubber));
  animGroup.add(sideCable);
  sideCableGeo.dispose();

  const switchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.14 * S, 0.11 * S, 0.010 * S, 1, 2.5));
  const switchBox = makeMesh('term_override_box', switchBoxGeo, matArmor);
  switchBox.position.set(L.pedW * 0.5 + 0.018 * S, L.pedBaseY + L.pedH * 0.72, 0.08 * S);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const switchBtnGeo = makeRoundedBox(0.026 * S, 0.046 * S, 0.046 * S, 0.008 * S, 1, 2.4);
  const switchBtn = makeMesh('term_override_btn', switchBtnGeo, matSubNeon, false);
  switchBtn.position.set(L.pedW * 0.5 + 0.042 * S, L.pedBaseY + L.pedH * 0.72, 0.08 * S);
  animGroup.add(switchBtn);
  switchBtnGeo.dispose();

  // Rear Back-3/4 Polish: Exhaust Fan Shroud, Grille, Twin Conduits & ID Plaque
  const fanShroudGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.pedW * 0.58, L.pedH * 0.40, 0.072 * S, 0.032 * S, 0.044 * S, 0.009 * S, { upAxis: '-z' }));
  const fanShroud = markNamedPart(makeMesh('term_rear_fan_shroud', fanShroudGeo, matArmor));
  fanShroud.position.set(0, L.pedBaseY + L.pedH * 0.38, -L.pedD * 0.5 - 0.014 * S);
  animGroup.add(fanShroud);
  fanShroudGeo.dispose();

  const fanHubGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.024 * S, lodSeg(10, 8));
  fanHubGeo.rotateX(Math.PI * 0.5);
  const fanHub = makeMesh('term_rear_fan_hub', fanHubGeo, matBrass);
  fanHub.position.set(0, L.pedBaseY + L.pedH * 0.38, -L.pedD * 0.5 - 0.012 * S);
  animGroup.add(fanHub);
  fanHubGeo.dispose();

  for (let g = -1; g <= 1; g++) {
    const gy = L.pedBaseY + L.pedH * 0.38 + g * 0.065 * S;
    makeStrutBetween(
      `term_rear_grille_${g + 2}`,
      [-L.pedW * 0.25, gy, -L.pedD * 0.5 - 0.044 * S],
      [L.pedW * 0.25, gy, -L.pedD * 0.5 - 0.044 * S],
      0.0075 * S, matHardware, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
  }

  for (const sx of [-1, 1]) {
    const rx = sx * (L.pedW * 0.36);
    const rearPipePts = [
      [rx, L.footH + L.plinthH * 0.5, -L.pedD * 0.5 - 0.020 * S],
      [rx, L.pedBaseY + L.pedH * 0.65, -L.pedD * 0.5 - 0.026 * S],
      [rx, L.upperY + L.upperH * 0.22, L.upperCenterZ - L.upperD * 0.5 - 0.022 * S],
      [rx, L.upperY + L.upperH * 0.32, L.upperCenterZ - L.upperD * 0.5 + 0.016 * S]
    ];
    const rearPipeGeo = makeTaperedTube(rearPipePts, L.rCable * 0.92, lodSeg(12, 8), lodSeg(8, 6));
    const rearPipe = makeMesh(`term_rear_pipe_${sx > 0 ? 'l' : 'r'}`, rearPipeGeo, matHardware);
    animGroup.add(rearPipe);
    rearPipeGeo.dispose();
  }

  mountSurfaceDecal('term_rear_id_plaque', pedMesh, matRearPlateDecal, [L.pedW * 0.44, 0.14 * S], {
    face: '-z', offsetUV: [0, L.pedH * 0.26], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Console Waist (Hollow Data-Shard Cavity) & Sliding Cyberdeck Keyboard Drawer
  const deskGeo = makeRecessedPanel(L.deskW, L.deskH, L.deskD, 0.056 * S, L.deskH * 0.68, 0.015 * S, { upAxis: '+y' });
  const deskMesh = markNamedPart(makeMesh('term_console_waist', deskGeo, matArmor));
  deskMesh.position.set(0, L.deskY + L.deskH * 0.5 - 0.012 * S, L.deskCenterZ);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  // Glowing Data Shard seated inside hollow cyberdeck cavity
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const shardMesh = markNamedPart(makeMesh('term_data_shard', shardGeo, matNeon, false));
  shardMesh.scale.set(1.35, 0.55, 0.72);
  shardMesh.position.set(0, L.deskY + L.deskH * 0.46, L.deskCenterZ + 0.06 * S);
  animGroup.add(shardMesh);
  shardGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_deck_pivot', animGroup, [0, L.deskY + L.deskH * 0.42, L.deskCenterZ + L.deskD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_deck_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const trayW = L.deskW * 0.86;
  const trayD = 0.24 * S;
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.044 * S, trayD, 0.010 * S, 2, L.smoothVal));
  const trayMesh = markNamedPart(makeMesh('term_cyberdeck_tray', trayGeo, matChassis));
  trayMesh.position.set(0, 0, -trayD * 0.34);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const wristGeo = makeRoundedBox(trayW * 0.90, 0.022 * S, 0.048 * S, 0.008 * S, 2, L.smoothVal);
  const wristMesh = makeMesh('term_wrist_rest', wristGeo, matRubber);
  wristMesh.position.set(0, 0.022 * S, trayD * 0.05);
  drawerOffset.add(wristMesh);
  wristGeo.dispose();

  const keyBankGeo = makeRoundedBox(trayW * 0.54, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  for (let k = 0; k < 3; k++) {
    const keyRow = makeMesh(`term_key_row_${k + 1}`, keyBankGeo, matHardware);
    keyRow.position.set(-trayW * 0.14, 0.026 * S, -trayD * 0.14 - k * 0.036 * S);
    drawerOffset.add(keyRow);
  }
  keyBankGeo.dispose();

  const trackballGeo = new THREE.SphereGeometry(L.rTrackball, lodSeg(12, 8), lodSeg(10, 6));
  const trackball = makeMesh('term_trackball', trackballGeo, matSubNeon, false);
  trackball.position.set(trayW * 0.28, 0.028 * S, -trayD * 0.24);
  drawerOffset.add(trackball);
  trackballGeo.dispose();

  const drawerStripGeo = makeRoundedBox(trayW * 0.50, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const drawerStrip = makeMesh('term_drawer_led', drawerStripGeo, matNeon, false);
  drawerStrip.position.set(0, 0, trayD * 0.16 + 0.004 * S);
  drawerOffset.add(drawerStrip);
  drawerStripGeo.dispose();

  // 4. Upper Monitor Head + Recessed CRT/Holo Display + Front Glass + Rear CRT Hump
  const monitorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.upperW, L.upperH, L.upperD, 0.068 * S, 0.072 * S, 0.018 * S, { upAxis: '+z' }));
  const monitorMesh = markNamedPart(makeMesh('term_monitor_head', monitorGeo, matChassis));
  monitorMesh.position.set(0, L.upperY + L.upperH * 0.5 - 0.014 * S, L.upperCenterZ);
  animGroup.add(monitorMesh);
  monitorGeo.dispose();

  const screenW = L.upperW - 0.155 * S;
  const screenH = L.upperH - 0.155 * S;
  mountSurfaceDecal('term_hud_screen', monitorMesh, matScreenDecal, [screenW, screenH], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.064 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW * 1.02, screenH * 1.02, 0.010 * S, 0.004 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('term_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.upperY + L.upperH * 0.5 - 0.014 * S, L.upperCenterZ + L.upperD * 0.5 - 0.032 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Side Armor Cheeks + Localized Neon Edge Strips on Monitor Head
  const cheekPts = [
    [-L.upperD * 0.42, -L.upperH * 0.42],
    [L.upperD * 0.44, -L.upperH * 0.42],
    [L.upperD * 0.44, L.upperH * 0.36],
    [L.upperD * 0.24, L.upperH * 0.46],
    [-L.upperD * 0.42, L.upperH * 0.46]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.034 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const sideNeonGeo = makeRoundedBox(0.014 * S, L.upperH * 0.52, 0.018 * S, 0.004 * S, 1, 2.4);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`term_monitor_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
    cheek.position.set(sx * (L.upperW * 0.5 + 0.008 * S), L.upperY + L.upperH * 0.5 - 0.014 * S, L.upperCenterZ);
    animGroup.add(cheek);

    const sNeon = makeMesh(`term_monitor_neon_${sx > 0 ? 'l' : 'r'}`, sideNeonGeo, matNeon, false);
    sNeon.position.set(sx * (L.upperW * 0.5 + 0.024 * S), L.upperY + L.upperH * 0.52, L.upperCenterZ + L.upperD * 0.34);
    animGroup.add(sNeon);

    for (const ry of [L.upperY + L.upperH * 0.22, L.upperY + L.upperH * 0.78]) {
      const rv = makeMesh(`term_cheek_rivet_${sx > 0 ? 'l' : 'r'}_${ry > L.upperY + L.upperH * 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.upperW * 0.5 + 0.025 * S), ry, L.upperCenterZ - L.upperD * 0.22);
      animGroup.add(rv);
    }
  }
  cheekGeo.dispose();
  sideNeonGeo.dispose();
  rivetGeo.dispose();

  // Rear CRT Cooling Hump (Back-3/4 + Top-Down Silhouette)
  const humpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW * 0.70, L.upperH * 0.66, 0.14 * S, 0.024 * S, 2, L.smoothVal, 0.86));
  const humpMesh = markNamedPart(makeMesh('term_rear_crt_hump', humpGeo, matArmor));
  humpMesh.position.set(0, L.upperY + L.upperH * 0.50, L.upperCenterZ - L.upperD * 0.5 - 0.055 * S);
  animGroup.add(humpMesh);
  humpGeo.dispose();

  // 5. Hinged Top Maintenance Hood / Glare Visor (`lid_pivot` at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.crownY - 0.014 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidW = L.upperW * 1.02;
  const lidD = L.upperD + 0.08 * S;
  const lidGeo = makeVaultedChestBox(lidW, lidW * 0.94, L.lidH, lidD, lidD * 0.94, L.lidArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('term_top_hood', lidGeo, matArmor));
  lidMesh.position.set(0, L.lidH * 0.5, lidD * 0.5 - 0.012 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.052 * S, 0.050 * S, L.lidH + 0.012 * S, lidD + 0.018 * S, lidD + 0.012 * S, L.lidArchH + 0.012 * S, {
    hollow: true, wallThickness: 0.020 * S
  }));
  for (const [rIdx, rx] of [[1, -lidW * 0.30], [2, lidW * 0.30]]) {
    const rib = makeMesh(`term_hood_rib_${rIdx}`, ribGeo, matHardware);
    rib.position.set(rx, L.lidH * 0.5, lidD * 0.5 - 0.012 * S);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.072 * S, lodSeg(10, 8));
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`term_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(sx * (lidW * 0.30), 0, 0);
    lidPivot.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  let topStackY = L.lidH + L.lidArchH;

  // 6. Optional Structure Knob: Overhead Holo-Marquee & Asymmetric Signal Antennas
  if (hasHoloMarquee) {
    const mqW = L.upperW * 0.86;
    const mqH = 0.20 * S;
    const mqD = 0.10 * S;
    const mqY = L.lidH + L.lidArchH + 0.14 * S;
    const mqZ = lidD * 0.48;

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `term_marquee_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * (mqW * 0.38), L.lidH + L.lidArchH * 0.65, mqZ],
        [sx * (mqW * 0.38), mqY - mqH * 0.35, mqZ],
        0.022 * S, matHardware, { embed: 0.018 * S, radialSeg: 8, parent: lidOffset }
      );
    }

    const mqGeo = bakeConvexEdgeHighlight(makeRecessedPanel(mqW, mqH, mqD, 0.026 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }));
    const mqMesh = markNamedPart(makeMesh('term_holo_marquee', mqGeo, matChassis));
    mqMesh.position.set(0, mqY, mqZ);
    lidOffset.add(mqMesh);
    mqGeo.dispose();

    mountSurfaceDecal('term_marquee_sign', mqMesh, matMarqueeDecal, [mqW - 0.062 * S, mqH - 0.062 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.020 * S,
      surfaceOffset: 0.004 * S,
      parent: lidOffset
    });

    // Asymmetric Twin Signal Antennas on Left Crown
    const antBaseGeo = new THREE.CylinderGeometry(0.020 * S, 0.026 * S, 0.040 * S, lodSeg(10, 8));
    const antBase = makeMesh('term_antenna_base', antBaseGeo, matBrass);
    antBase.position.set(mqW * 0.34, mqY + mqH * 0.5 + 0.014 * S, mqZ - 0.01 * S);
    lidOffset.add(antBase);
    antBaseGeo.dispose();

    makeStrutBetween(
      'term_antenna_mast_tall',
      [mqW * 0.34, mqY + mqH * 0.5 + 0.020 * S, mqZ - 0.01 * S],
      [mqW * 0.36, mqY + mqH * 0.5 + 0.34 * S, mqZ - 0.025 * S],
      [L.rAntenna, L.rAntenna * 0.45], matHardware, { embed: 0.012 * S, radialSeg: 6, parent: lidOffset }
    );
    makeStrutBetween(
      'term_antenna_mast_short',
      [mqW * 0.24, mqY + mqH * 0.5 + 0.004 * S, mqZ - 0.01 * S],
      [mqW * 0.25, mqY + mqH * 0.5 + 0.20 * S, mqZ - 0.018 * S],
      [L.rAntenna * 0.85, L.rAntenna * 0.45], matHardware, { embed: 0.012 * S, radialSeg: 6, parent: lidOffset }
    );

    const tipGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const tipMesh = makeMesh('term_antenna_beacon', tipGeo, matSubNeon, false);
    tipMesh.position.set(mqW * 0.36, mqY + mqH * 0.5 + 0.345 * S, mqZ - 0.025 * S);
    lidOffset.add(tipMesh);
    tipGeo.dispose();

    topStackY = mqY + mqH * 0.5;
  }

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deskY + L.deskH * 0.55, L.deskCenterZ + 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, topStackY, lidD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.pedW * 0.5 - 0.068 * S, L.pedBaseY + L.pedH * 0.72, 0.08 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_terminal_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_terminal_hood',
    type: 'box',
    parentNode: lidOffset,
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