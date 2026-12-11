// Asset: retro_cassette_tape_deck | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_cassette_tape_deck',
  name: 'Retro Cassette Tape Deck',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_audio', 'customizable_colorway'],
  sceneTags: ['retro', 'cassette', 'tape', 'audio', 'hifi', 'studio', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cassette door cradle for swapping mixtapes or retro media cartridges',
    top_stack: 'Top deck surface for stacking an amplifier, equalizer, or cassette storage box',
    slot_1: 'Rear RCA stereo jack cluster for audio patch cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_hifi',
      options: ['silver_hifi', 'midnight_studio', 'walnut_vintage']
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
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasCassetteTape: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Hi-Fi Deck',
      values: { colorway: 'silver_hifi', accentColor: '', deckWidth: 0.56, hasCassetteTape: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Deck',
      values: { colorway: 'midnight_studio', accentColor: '', deckWidth: 0.44, hasCassetteTape: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Walnut Master Deck',
      values: { colorway: 'walnut_vintage', accentColor: '', deckWidth: 0.68, hasCassetteTape: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Mastering Glow',
      values: { colorway: 'midnight_studio', accentColor: '#00E5FF', deckWidth: 0.60, hasCassetteTape: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Empty Vintage Deck',
      values: { colorway: 'walnut_vintage', accentColor: '#FF9E2C', deckWidth: 0.52, hasCassetteTape: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_mixtape_cassette',
    'vintage_stereo_amplifier',
    'studio_monitor_speaker',
    'retro_vinyl_turntable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_hifi', 'midnight_studio', 'walnut_vintage'], 'silver_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.44, 0.68, 0.56);
  const hasCassetteTape = options.hasCassetteTape !== undefined ? Boolean(options.hasCassetteTape) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasCassetteTape, openAmount, nightMode, scale: scaleVal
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
    silver_hifi: {
      body: '#4A515C',
      face: '#C6CED8',
      wood: '#8D5832',
      trim: '#2F353F',
      brass: '#D8A84E',
      cassette: '#2B3038',
      led: '#FF9E2C',
      vuGlow: '#FFB84D'
    },
    midnight_studio: {
      body: '#2A2F38',
      face: '#3C434F',
      wood: '#453429',
      trim: '#1E2229',
      brass: '#C99B45',
      cassette: '#E8E0D2',
      led: '#00E5FF',
      vuGlow: '#5CEEFF'
    },
    walnut_vintage: {
      body: '#3D3834',
      face: '#D7CBB8',
      wood: '#7A4624',
      trim: '#2C2724',
      brass: '#E2B454',
      cassette: '#362D28',
      led: '#FF9E2C',
      vuGlow: '#FFAA3B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_hifi;
  const ledHex = resolveHex(accentColor, pal.led);
  const vuGlowHex = resolveHex(accentColor, pal.vuGlow);

  const S = scaleVal;
  const totalW = deckWidth * S;
  const cheekT = 0.024 * S;
  const chassisW = totalW - cheekT * 2;
  const footH = 0.024 * S;
  const chassisH = 0.215 * S;
  const totalD = 0.31 * S;
  const bayD = 0.044 * S;
  const mainBodyD = totalD - bayD;
  const mainBodyZ = -bayD * 0.5;
  const frontPlaneZ = totalD * 0.5;
  const chassisFrontZ = mainBodyZ + mainBodyD * 0.5;
  const baseY = footH;
  const totalH = footH + chassisH;
  const wellW = chassisW * 0.44;
  const wellH = chassisH * 0.62;
  const wellCenterX = -chassisW * 0.255;
  const wellCenterY = baseY + chassisH * 0.58;
  const wellBotY = wellCenterY - wellH * 0.5;
  const rightCenterX = chassisW * 0.245;
  const rightSectionW = chassisW * 0.45;
  const vuW = rightSectionW * 0.90;
  const vuH = chassisH * 0.34;
  const vuCenterY = baseY + chassisH * 0.72;
  const rFoot = 0.028 * S;
  const rKnob = 0.024 * S;
  const rSpindle = 0.015 * S;
  const rRca = 0.009 * S;
  const rJack = 0.011 * S;
  const rLed = 0.006 * S;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, totalW, cheekT, chassisW, footH, chassisH, totalD, bayD, mainBodyD, mainBodyZ,
    frontPlaneZ, chassisFrontZ, baseY, totalH, wellW, wellH, wellCenterX, wellCenterY,
    wellBotY, rightCenterX, rightSectionW, vuW, vuH, vuCenterY,
    rFoot, rKnob, rSpindle, rRca, rJack, rLed, smoothness
  });

  const matBody = makeMat('mat_deck_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.72,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFace = makeMat('mat_deck_face', 'metal_hardware', {
    color: pal.face, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_deck_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matDarkTrim = makeMat('mat_deck_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.14
  });
  const matRubber = makeMat('mat_deck_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_deck_knob', 'metal_hardware', {
    color: pal.face, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
    microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_deck_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCassette = makeMat('mat_deck_cassette', 'secondary_trim', {
    color: pal.cassette, roughness: 0.44, metalness: 0.04
  });
  const matReelWhite = makeMat('mat_deck_reel_white', 'secondary_trim', {
    color: '#F2ECE1', roughness: 0.42, metalness: 0.02
  });
  const matRedCap = makeMat('mat_deck_red_cap', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.40, metalness: 0.05
  });
  const matGlass = makeMat('mat_deck_glass', 'glass_clear', {
    color: '#A7D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_deck_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPeakRed = makeMat('mat_deck_peak_red', 'emissive_core', {
    color: '#FF3B4E', roughness: 0.14, metalness: 0.10,
    emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.30 : 0.18,
    dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.30
  });

  const matVuDecal = makeCanvasDecal('mat_deck_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A14';
    ctx2d.fillRect(0, 0, w, h);
    const pad = 16;
    const meterW = (w - pad * 3) * 0.5;
    const meterH = h - pad * 2;
    for (let i = 0; i < 2; i++) {
      const mx = pad + i * (meterW + pad);
      const my = pad;
      const grad = ctx2d.createLinearGradient(mx, my, mx, my + meterH);
      grad.addColorStop(0, '#FFF1C9');
      grad.addColorStop(1, '#F2C36B');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(mx, my, meterW, meterH);
      ctx2d.strokeStyle = '#3B2F22';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(mx + 2, my + 2, meterW - 4, meterH - 4);

      const cx = mx + meterW * 0.5;
      const cy = my + meterH * 1.12;
      const rad = meterH * 0.86;
      ctx2d.beginPath();
      ctx2d.strokeStyle = '#2B241E';
      ctx2d.lineWidth = 5;
      ctx2d.arc(cx, cy, rad, Math.PI * 1.22, Math.PI * 1.62);
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.arc(cx, cy, rad, Math.PI * 1.62, Math.PI * 1.78);
      ctx2d.stroke();

      ctx2d.fillStyle = '#2B241E';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(i === 0 ? 'VU  L' : 'VU  R', cx, my + meterH * 0.66, meterW - 24);
      ctx2d.font = 'bold 14px monospace';
      ctx2d.fillText('-20  -10  -5   0  +3', cx, my + 28, meterW - 18);

      const needleAng = i === 0 ? Math.PI * 1.48 : Math.PI * 1.56;
      ctx2d.beginPath();
      ctx2d.strokeStyle = '#181818';
      ctx2d.lineWidth = 4;
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(needleAng) * (rad + 6), cy + Math.sin(needleAng) * (rad + 6));
      ctx2d.stroke();

      ctx2d.fillStyle = '#2B241E';
      ctx2d.beginPath();
      ctx2d.arc(cx, my + meterH - 4, 14, Math.PI, 0);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 224, roughness: 0.24, metalness: 0.08, transparent: false,
    emissive: vuGlowHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: vuGlowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: vuGlowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matCassetteLabel = makeCanvasDecal('mat_cassette_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D95338';
    ctx2d.fillRect(0, 0, w, 42);
    ctx2d.fillStyle = '#E89D3C';
    ctx2d.fillRect(0, 42, w, 18);
    ctx2d.fillStyle = '#2E6F78';
    ctx2d.fillRect(0, 60, w, 14);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SIDE A  ·  C-90 CHROME', 22, 30, w - 44);
    ctx2d.fillStyle = '#2A2520';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYNTHWAVE MIX 86', w * 0.5, 118, w - 44);
    ctx2d.strokeStyle = '#B8A992';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 134);
    ctx2d.lineTo(w - 28, 134);
    ctx2d.stroke();
    ctx2d.fillStyle = '#524940';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HIGH BIAS 70us EQ', w * 0.5, h - 18, w - 44);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.02, transparent: false });

  const matBadgeDecal = makeCanvasDecal('mat_deck_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2ECE1';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STEREO CASSETTE DECK OP-90', w * 0.5, h * 0.64, w - 36);
  }, { width: 512, height: 96, roughness: 0.34, metalness: 0.30, transparent: false });

  const matSerialDecal = makeCanvasDecal('mat_deck_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4B0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E4E9F0';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL OP-90 HI-FI DECK', 22, 42, w - 44);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('AC 240V 50Hz  28W  CLASS II', 22, 76, w - 44);
    ctx2d.fillText('LINE IN / OUT  RCA STEREO', 22, 108, w - 44);
  }, { width: 384, height: 144, roughness: 0.45, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_hifi;
    const lHex = rHex(applied.accentColor, p.led);
    const vHex = rHex(applied.accentColor, p.vuGlow);
    if (matByName.mat_deck_body) matByName.mat_deck_body.color.set(p.body);
    if (matByName.mat_deck_face) matByName.mat_deck_face.color.set(p.face);
    if (matByName.mat_deck_knob) matByName.mat_deck_knob.color.set(p.face);
    if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
    if (matByName.mat_deck_trim) matByName.mat_deck_trim.color.set(p.trim);
    if (matByName.mat_deck_brass) matByName.mat_deck_brass.color.set(p.brass);
    if (matByName.mat_deck_cassette) matByName.mat_deck_cassette.color.set(p.cassette);
    if (matByName.mat_deck_led) {
      matByName.mat_deck_led.color.set(lHex);
      setDayEmissive(matByName.mat_deck_led, lHex, 0.24);
      setNightEmissive(matByName.mat_deck_led, lHex, 1.45);
    }
    if (matByName.mat_deck_peak_red) {
      setDayEmissive(matByName.mat_deck_peak_red, '#FF3B4E', 0.18);
      setNightEmissive(matByName.mat_deck_peak_red, '#FF3B4E', 1.30);
    }
    if (matByName.mat_deck_vu_decal) {
      setDayEmissive(matByName.mat_deck_vu_decal, vHex, 0.14);
      setNightEmissive(matByName.mat_deck_vu_decal, vHex, 1.15);
    }
  });

  // 1. Main Rear Chassis & Chunky Side Wood Cheeks
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.mainBodyD, 0.012 * S, 2, L.smoothness));
  const chassisMesh = markNamedPart(makeMesh('deck_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.baseY + L.chassisH * 0.5, L.mainBodyZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekT, L.chassisH + 0.008 * S, L.totalD + 0.006 * S, 0.009 * S, 2, L.smoothness));
  const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 6);
  boltGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`deck_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.chassisW * 0.5 + L.cheekT * 0.48), L.baseY + L.chassisH * 0.5, 0);
    animGroup.add(cheek);

    for (const [bi, by, bz] of [[1, 0.24, 0.34], [2, 0.76, 0.34], [3, 0.24, -0.34], [4, 0.76, -0.34]]) {
      const bolt = makeMesh(`deck_cheek_bolt_${tag}_${bi}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.totalW * 0.5 + 0.001 * S), L.baseY + L.chassisH * by, bz * L.totalD);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose();
  boltGeo.dispose();

  // 2. Four Vibration-Damping Isolation Feet (Watertight Lathe Profile)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.25],
    [L.rFoot * 0.96, L.footH * 0.72],
    [L.rFoot * 0.84, L.footH * 0.78],
    [L.rFoot * 0.84, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 14);
  const footRingGeo = new THREE.TorusGeometry(L.rFoot * 0.96, 0.0032 * S, 6, 16);
  footRingGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.chassisW * 0.5 - 0.048 * S);
      const fz = sz * (L.totalD * 0.5 - 0.048 * S);
      const foot = makeMesh(`deck_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const fRing = makeMesh(`deck_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matBrass);
      fRing.position.set(fx, L.footH * 0.52, fz);
      animGroup.add(fRing);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 3. Front Faceplate Assembly (Stepped Sections for True Recessed Cassette Bay + VU Meter Bay)
  const lowerLipH = L.chassisH * 0.24;
  const upperBrowH = L.chassisH * 0.14;
  const faceLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.004 * S, lowerLipH, L.bayD, 0.006 * S, 1, 2.4));
  const faceLip = markNamedPart(makeMesh('deck_front_lower_panel', faceLipGeo, matFace));
  faceLip.position.set(0, L.baseY + lowerLipH * 0.5, L.chassisFrontZ + L.bayD * 0.5);
  animGroup.add(faceLip);
  faceLipGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.004 * S, upperBrowH, L.bayD, 0.006 * S, 1, 2.4));
  const browMesh = makeMesh('deck_front_top_brow', browGeo, matFace);
  browMesh.position.set(0, L.totalH - upperBrowH * 0.5, L.chassisFrontZ + L.bayD * 0.5);
  animGroup.add(browMesh);
  browGeo.dispose();

  const rightFaceH = L.chassisH - lowerLipH - upperBrowH + 0.004 * S;
  const rightFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rightSectionW + 0.022 * S, rightFaceH, L.bayD * 0.72, 0.005 * S, 1, 2.4));
  const rightFace = markNamedPart(makeMesh('deck_right_control_face', rightFaceGeo, matFace));
  rightFace.position.set(L.rightCenterX, L.baseY + lowerLipH + rightFaceH * 0.5, L.chassisFrontZ + L.bayD * 0.36);
  animGroup.add(rightFace);
  rightFaceGeo.dispose();

  // 4. Front-Left Recessed Cassette Well (True Hollow Bay)
  const wellGeo = makeRecessedPanel(L.wellW, L.wellH, L.bayD + 0.004 * S, 0.014 * S, L.bayD * 0.78, 0.005 * S, { face: '+z' });
  const wellMesh = markNamedPart(makeMesh('cassette_well', wellGeo, matDarkTrim));
  wellMesh.position.set(L.wellCenterX, L.wellCenterY, L.chassisFrontZ + L.bayD * 0.5);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const wellBackZ = L.chassisFrontZ + L.bayD * 0.26;
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle, 0],
    [L.rSpindle, 0.010 * S],
    [L.rSpindle * 0.58, 0.012 * S],
    [L.rSpindle * 0.58, 0.020 * S],
    [0, 0.020 * S]
  ], 12);
  spindleGeo.rotateX(Math.PI / 2);

  const toothGeo = makeRoundedBox(0.0036 * S, 0.011 * S, 0.012 * S, 0.001 * S, 1, 2.2);
  const spindleOffsetX = L.wellW * 0.21;
  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${tag}_pivot`, animGroup, [
      L.wellCenterX + sx * spindleOffsetX,
      L.wellCenterY + 0.008 * S,
      wellBackZ + 0.004 * S
    ], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'z' }
    }));
    const hub = makeMesh(`spindle_hub_${tag}`, spindleGeo, matKnob);
    reelPivot.add(hub);
    for (let ti = 0; ti < 3; ti++) {
      const ang = (ti * Math.PI * 2) / 3;
      const tooth = makeMesh(`spindle_tooth_${tag}_${ti}`, toothGeo, matBrass);
      tooth.position.set(Math.cos(ang) * L.rSpindle * 0.45, Math.sin(ang) * L.rSpindle * 0.45, 0.013 * S);
      tooth.rotation.z = ang;
      reelPivot.add(tooth);
    }
  }
  spindleGeo.dispose();
  toothGeo.dispose();

  // Magnetic tape head block + pinch roller inside cassette bay bottom
  const headBlockGeo = makeRoundedBox(L.wellW * 0.48, 0.018 * S, 0.018 * S, 0.003 * S, 1, 2.2);
  const headBlock = makeMesh('tape_head_block', headBlockGeo, matKnob);
  headBlock.position.set(L.wellCenterX, L.wellBotY + 0.022 * S, wellBackZ + 0.010 * S);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  const rollerGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 10);
  rollerGeo.rotateX(Math.PI / 2);
  const pinchRoller = makeMesh('tape_pinch_roller', rollerGeo, matRubber);
  pinchRoller.position.set(L.wellCenterX + L.wellW * 0.28, L.wellBotY + 0.022 * S, wellBackZ + 0.012 * S);
  animGroup.add(pinchRoller);
  rollerGeo.dispose();

  // 5. Hinged Front Cassette Door (`door_l_pivot` -> `door_open_offset`)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    L.wellCenterX,
    L.wellBotY + 0.006 * S,
    L.frontPlaneZ + 0.002 * S
  ], {
    role: 'cassette_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [openAmount * 0.78, 0, 0] });

  const doorW = L.wellW - 0.008 * S;
  const doorH = L.wellH - 0.008 * S;
  const frameT = 0.014 * S;
  const doorThick = 0.012 * S;
  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameT, doorThick, 0.003 * S, 1, 2.4));
  const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameT, doorH - frameT * 2 + 0.002 * S, doorThick, 0.003 * S, 1, 2.4));

  const doorTop = markNamedPart(makeMesh('cassette_door_top', topBarGeo, matFace));
  doorTop.position.set(0, doorH - frameT * 0.5, doorThick * 0.5);
  doorOffset.add(doorTop);

  const doorBot = makeMesh('cassette_door_bot', topBarGeo, matFace);
  doorBot.position.set(0, frameT * 0.5, doorThick * 0.5);
  doorOffset.add(doorBot);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const sBar = makeMesh(`cassette_door_side_${sideTag}`, sideBarGeo, matFace);
    sBar.position.set(sx * (doorW * 0.5 - frameT * 0.5), doorH * 0.5, doorThick * 0.5);
    doorOffset.add(sBar);
  }
  topBarGeo.dispose();
  sideBarGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - frameT * 1.8, doorH - frameT * 1.8, 0.003 * S, 0.001 * S, 1, 2.0);
  const doorGlass = makeMesh('cassette_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(0, doorH * 0.5, doorThick * 0.55);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.66, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2));
  const doorLip = makeMesh('cassette_door_trim_lip', doorLipGeo, matBrass);
  doorLip.position.set(0, doorH - frameT * 0.5, doorThick + 0.003 * S);
  doorOffset.add(doorLip);
  doorLipGeo.dispose();

  // Optional Removable Cassette Tape Mounted Inside Door Cradle
  if (hasCassetteTape) {
    const tapeW = doorW * 0.78;
    const tapeH = doorH * 0.74;
    const tapeD = 0.015 * S;
    const tapeZ = -tapeD * 0.5 - 0.004 * S;
    const tapeY = doorH * 0.50;

    const tapeShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, tapeH, tapeD, 0.004 * S, 1, 2.2));
    const tapeShell = markNamedPart(makeMesh('cassette_tape_shell', tapeShellGeo, matCassette));
    tapeShell.position.set(0, tapeY, tapeZ);
    doorOffset.add(tapeShell);
    tapeShellGeo.dispose();

    const bridgeGeo = makeBeveledExtrude([
      [-tapeW * 0.36, 0],
      [tapeW * 0.36, 0],
      [tapeW * 0.30, 0.016 * S],
      [-tapeW * 0.30, 0.016 * S]
    ], tapeD + 0.004 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 });
    const tapeBridge = makeMesh('cassette_tape_bridge', bridgeGeo, matDarkTrim);
    tapeBridge.position.set(0, tapeY - tapeH * 0.5, tapeZ);
    doorOffset.add(tapeBridge);
    bridgeGeo.dispose();

    mountSurfaceDecal('cassette_label_front', tapeShell, matCassetteLabel, [tapeW * 0.86, tapeH * 0.58], {
      face: '+z',
      offsetUV: [0, 0.008 * S],
      surfaceOffset: 0.003 * S,
      parent: doorOffset
    });

    const reelRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0032 * S, 6, 14);
    for (const [rTag, sx] of [['l', -1], ['r', 1]]) {
      const reelRing = makeMesh(`cassette_spool_${rTag}`, reelRingGeo, matReelWhite);
      reelRing.position.set(sx * tapeW * 0.23, tapeY + 0.002 * S, tapeZ + tapeD * 0.5 + 0.0035 * S);
      doorOffset.add(reelRing);
    }
    reelRingGeo.dispose();
  }

  // 6. Five Tactile Piano-Key Transport Buttons Below Cassette Well
  const keyCount = 5;
  const keySpanW = L.wellW * 0.94;
  const keyGap = 0.005 * S;
  const keyW = (keySpanW - keyGap * (keyCount - 1)) / keyCount;
  const keyH = 0.024 * S;
  const keyD = 0.022 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.003 * S, 1, 2.4));
  const recDotGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);
  const keyNames = ['rec', 'play', 'rew', 'ff', 'stop_eject'];
  for (let i = 0; i < keyCount; i++) {
    const kx = L.wellCenterX - keySpanW * 0.5 + keyW * 0.5 + i * (keyW + keyGap);
    const ky = L.baseY + lowerLipH * 0.52;
    const kz = L.frontPlaneZ + keyD * 0.36;
    const keyMesh = makeMesh(`transport_key_${keyNames[i]}`, keyGeo, i === 0 ? matDarkTrim : matKnob);
    keyMesh.position.set(kx, ky, kz);
    keyMesh.rotation.x = i === 1 ? 0.14 : 0.0;
    animGroup.add(keyMesh);
    if (i === 0) {
      const recDot = makeMesh('transport_rec_dot', recDotGeo, matRedCap);
      recDot.position.set(kx, ky, kz + keyD * 0.5 + 0.001 * S);
      animGroup.add(recDot);
    }
  }
  keyGeo.dispose();
  recDotGeo.dispose();

  // 7. Front-Right Recessed Dual Analog VU Meter Bay + Glass
  const vuBayGeo = makeRecessedPanel(L.vuW, L.vuH, 0.022 * S, 0.009 * S, 0.015 * S, 0.004 * S, { face: '+z' });
  const vuBay = markNamedPart(makeMesh('vu_meter_bay', vuBayGeo, matDarkTrim));
  vuBay.position.set(L.rightCenterX, L.vuCenterY, L.chassisFrontZ + L.bayD * 0.72 + 0.006 * S);
  animGroup.add(vuBay);
  vuBayGeo.dispose();

  mountSurfaceDecal('vu_meter_display', vuBay, matVuDecal, [L.vuW - 0.022 * S, L.vuH - 0.022 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.013 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const vuGlassGeo = makeRoundedBox(L.vuW - 0.018 * S, L.vuH - 0.018 * S, 0.003 * S, 0.001 * S, 1, 2.0);
  const vuGlass = makeMesh('vu_meter_glass', vuGlassGeo, matGlass, false);
  vuGlass.position.set(L.rightCenterX, L.vuCenterY, L.chassisFrontZ + L.bayD * 0.72 + 0.015 * S);
  animGroup.add(vuGlass);
  vuGlassGeo.dispose();

  // 8. Knurled Rotary Level Knobs, Peak LEDs, Headphone Jack & Articulated Power Lever
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob, 0],
    [L.rKnob, 0.016 * S],
    [L.rKnob * 0.90, 0.022 * S],
    [L.rKnob * 0.86, 0.024 * S],
    [0, 0.024 * S]
  ], 16);
  knobGeo.rotateX(Math.PI / 2);
  const knobPointerGeo = makeRoundedBox(0.0035 * S, L.rKnob * 0.65, 0.004 * S, 0.001 * S, 1, 2.0);
  const knobY = L.baseY + L.chassisH * 0.36;
  const knobZ = L.chassisFrontZ + L.bayD * 0.72;
  for (const [kTag, ox, ang] of [['input_l', -L.rightSectionW * 0.24, -0.45], ['input_r', L.rightSectionW * 0.06, 0.35]]) {
    const knob = markNamedPart(makeMesh(`level_knob_${kTag}`, knobGeo, matKnob));
    knob.position.set(L.rightCenterX + ox, knobY, knobZ);
    animGroup.add(knob);
    const ptr = makeMesh(`level_knob_ptr_${kTag}`, knobPointerGeo, matDarkTrim);
    ptr.position.set(L.rightCenterX + ox + Math.sin(ang) * L.rKnob * 0.32, knobY + Math.cos(ang) * L.rKnob * 0.32, knobZ + 0.024 * S);
    ptr.rotation.z = -ang;
    animGroup.add(ptr);
  }
  knobGeo.dispose();
  knobPointerGeo.dispose();

  // Power Toggle Lever (`lever_pivot`)
  const leverBaseGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.008 * S, 10);
  leverBaseGeo.rotateX(Math.PI / 2);
  const leverX = L.rightCenterX + L.rightSectionW * 0.34;
  const leverBase = makeMesh('power_toggle_collar', leverBaseGeo, matBrass);
  leverBase.position.set(leverX, knobY, knobZ + 0.004 * S);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, knobY, knobZ + 0.006 * S], {
    role: 'power_toggle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [nightMode ? -0.36 : 0.26, 0, 0] });
  const leverStemGeo = makeLatheProfile([
    [0, 0],
    [0.0038 * S, 0],
    [0.0052 * S, 0.022 * S],
    [0.0072 * S, 0.026 * S],
    [0, 0.028 * S]
  ], 10);
  leverStemGeo.rotateX(Math.PI / 2);
  const leverStem = makeMesh('power_toggle_bat', leverStemGeo, matKnob);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  // Localized LED Status & Peak Indicators
  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledSpecs = [
    ['power', leverX, knobY + 0.028 * S, matLed],
    ['peak_1', L.rightCenterX - L.vuW * 0.22, L.vuCenterY - L.vuH * 0.5 - 0.016 * S, matLed],
    ['peak_2', L.rightCenterX, L.vuCenterY - L.vuH * 0.5 - 0.016 * S, matLed],
    ['peak_3', L.rightCenterX + L.vuW * 0.22, L.vuCenterY - L.vuH * 0.5 - 0.016 * S, matPeakRed]
  ];
  for (const [lTag, lx, ly, lMat] of ledSpecs) {
    const led = makeMesh(`status_led_${lTag}`, ledGeo, lMat, false);
    led.position.set(lx, ly, knobZ + 0.004 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Front 1/4-inch Headphone Jack (`PHONES`)
  const jackRingGeo = makeLatheProfile([
    [0, 0],
    [L.rJack, 0],
    [L.rJack, 0.008 * S],
    [L.rJack * 0.55, 0.008 * S],
    [L.rJack * 0.55, 0.002 * S],
    [0, 0.002 * S]
  ], 12);
  jackRingGeo.rotateX(Math.PI / 2);
  const jackMesh = makeMesh('headphone_jack_phones', jackRingGeo, matBrass);
  jackMesh.position.set(L.rightCenterX + L.rightSectionW * 0.34, L.baseY + lowerLipH * 0.52, L.frontPlaneZ);
  animGroup.add(jackMesh);
  jackRingGeo.dispose();

  // 9. Top-Down Detail: Cooling Louver Vents & Brand Badge Plate
  const ventCount = 6;
  const ventGeo = makeRoundedBox(L.chassisW * 0.38, 0.005 * S, 0.010 * S, 0.0015 * S, 1, 2.0);
  for (let vi = 0; vi < ventCount; vi++) {
    const vz = L.mainBodyZ - L.mainBodyD * 0.24 + vi * 0.022 * S;
    const vent = makeMesh(`top_cooling_vent_${vi + 1}`, ventGeo, matDarkTrim);
    vent.position.set(L.chassisW * 0.22, L.totalH + 0.002 * S, vz);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('top_brand_badge', chassisMesh, matBadgeDecal, [L.chassisW * 0.42, 0.042 * S], {
    face: '+y',
    offsetUV: [-L.chassisW * 0.20, -L.mainBodyD * 0.16],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 10. Back-3/4 Detail: Rear Heatsink Fins, Stereo RCA Jacks, Power Cable Stub & Serial Plate
  const rearZ = -L.totalD * 0.5;
  const finGeo = makeRoundedBox(0.007 * S, L.chassisH * 0.58, 0.016 * S, 0.0015 * S, 1, 2.0);
  for (let fi = 0; fi < 7; fi++) {
    const fx = -L.chassisW * 0.34 + fi * 0.018 * S;
    const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matDarkTrim);
    fin.position.set(fx, L.baseY + L.chassisH * 0.50, rearZ - 0.006 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rcaPanelGeo = makeRoundedBox(0.11 * S, 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.0);
  const rcaPanel = makeMesh('rear_rca_panel', rcaPanelGeo, matDarkTrim);
  rcaPanel.position.set(L.chassisW * 0.24, L.baseY + L.chassisH * 0.62, rearZ - 0.003 * S);
  animGroup.add(rcaPanel);
  rcaPanelGeo.dispose();

  const rcaJackGeo = makeLatheProfile([
    [0, 0],
    [L.rRca, 0],
    [L.rRca, 0.014 * S],
    [L.rRca * 0.55, 0.014 * S],
    [L.rRca * 0.55, 0.004 * S],
    [0, 0.004 * S]
  ], 10);
  rcaJackGeo.rotateX(-Math.PI / 2);
  const rcaCoords = [
    ['in_l', -0.032, 0.012, matReelWhite],
    ['in_r', -0.032, -0.012, matRedCap],
    ['out_l', 0.032, 0.012, matReelWhite],
    ['out_r', 0.032, -0.012, matRedCap]
  ];
  for (const [rTag, rx, ry, rMat] of rcaCoords) {
    const rca = makeMesh(`rear_rca_${rTag}`, rcaJackGeo, rMat);
    rca.position.set(L.chassisW * 0.24 + rx * S, L.baseY + L.chassisH * 0.62 + ry * S, rearZ - 0.006 * S);
    animGroup.add(rca);
  }
  rcaJackGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.chassisW * 0.34, L.baseY + L.chassisH * 0.24, rearZ + 0.006 * S],
    [L.chassisW * 0.34, L.baseY + L.chassisH * 0.22, rearZ - 0.028 * S],
    [L.chassisW * 0.28, L.baseY + L.chassisH * 0.14, rearZ - 0.038 * S],
    [L.chassisW * 0.22, L.baseY + L.chassisH * 0.08, rearZ - 0.022 * S]
  ], [0.007 * S, 0.0055 * S, 0.005 * S, 0.0048 * S], 12, 8);
  const cordMesh = makeMesh('rear_power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  mountSurfaceDecal('rear_serial_plate', chassisMesh, matSerialDecal, [0.14 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [0.01 * S, -0.032 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 11. Sockets & Analytical Physics Collider
  addSocket('interior_socket', doorOffset, [0, doorH * 0.5, -0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.chassisW * 0.24, L.baseY + L.chassisH * 0.62, rearZ - 0.014 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_deck_body',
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