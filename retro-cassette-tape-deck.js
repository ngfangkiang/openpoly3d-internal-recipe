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
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'audio', 'cassette', 'tape_deck', 'hifi', 'vintage', 'music'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed cassette transport bay for loading a cassette tape pickup',
    top_stack: 'Top center of the deck chassis for stacking an amplifier, turntable, or cassette case',
    slot_1: 'Front-right 6.35mm headphone jack port for audio plug or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_hifi',
      options: ['silver_hifi', 'midnight_studio', 'woodgrain_70s']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.02
    },
    hasWoodCheeks: {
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
      label: 'Silver Hi-Fi Deck',
      values: { colorway: 'silver_hifi', accentColor: '', deckWidth: 0.62, hasWoodCheeks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Rack',
      values: { colorway: 'midnight_studio', accentColor: '', deckWidth: 0.48, hasWoodCheeks: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide 70s Flagship Open',
      values: { colorway: 'woodgrain_70s', accentColor: '', deckWidth: 0.78, hasWoodCheeks: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Session Studio',
      values: { colorway: 'midnight_studio', accentColor: '#00E5FF', deckWidth: 0.66, hasWoodCheeks: false, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Warm Walnut Eject',
      values: { colorway: 'woodgrain_70s', accentColor: '#FF9E2C', deckWidth: 0.72, hasWoodCheeks: true, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_mixtape_cassette',
    'vintage_stereo_amplifier',
    'vinyl_turntable_deck',
    'studio_monitor_speaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_hifi', 'midnight_studio', 'woodgrain_70s'], 'silver_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.48, 0.78, 0.62);
  const hasWoodCheeks = options.hasWoodCheeks !== undefined ? Boolean(options.hasWoodCheeks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasWoodCheeks, openAmount, nightMode, scale: scaleVal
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
      chassis: '#3A414A',
      faceplate: '#C8D0D8',
      wood: '#8C5832',
      trim: '#2A3038',
      hardware: '#D4A24C',
      rubber: '#24282E',
      tapeShell: '#EDE3D0',
      recRed: '#C93B4B',
      glow: '#FF9E2C'
    },
    midnight_studio: {
      chassis: '#22262D',
      faceplate: '#363D48',
      wood: '#4E3728',
      trim: '#191D23',
      hardware: '#B8C4D0',
      rubber: '#1C2026',
      tapeShell: '#3E4652',
      recRed: '#D93B4B',
      glow: '#00E5FF'
    },
    woodgrain_70s: {
      chassis: '#463529',
      faceplate: '#D4C4A2',
      wood: '#6E3E22',
      trim: '#352B22',
      hardware: '#E0AE4E',
      rubber: '#28231F',
      tapeShell: '#C93B4B',
      recRed: '#C93B4B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_hifi;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = deckWidth * S;
  const bodyH = 0.215 * S;
  const bodyD = 0.34 * S;
  const footH = 0.026 * S;
  const rFoot = 0.030 * S;
  const bodyY = footH + bodyH * 0.5;
  const faceW = bodyW + 0.008 * S;
  const faceH = bodyH + 0.006 * S;
  const faceD = 0.022 * S;
  const faceFrontZ = bodyD * 0.5 + 0.014 * S;
  const faceCenterZ = faceFrontZ - faceD * 0.5;

  const bayW = Math.min(bodyW * 0.36, 0.215 * S);
  const bayH = bodyH * 0.56;
  const bayD = 0.036 * S;
  const bayRecess = 0.026 * S;
  const bayCenterX = -bodyW * 0.5 + bayW * 0.5 + 0.032 * S;
  const bayCenterY = footH + bodyH * 0.58;
  const bayBotY = bayCenterY - bayH * 0.5;
  const bayCenterZ = faceFrontZ + bayD * 0.5 - 0.004 * S;
  const bayFrontRimZ = bayCenterZ + bayD * 0.5;
  const bayBackInnerZ = bayFrontRimZ - bayRecess;

  const rightAreaStartX = bayCenterX + bayW * 0.5 + 0.026 * S;
  const rightAreaEndX = bodyW * 0.5 - 0.024 * S;
  const rightAreaW = Math.max(0.14 * S, rightAreaEndX - rightAreaStartX);
  const rightCenterX = (rightAreaStartX + rightAreaEndX) * 0.5;

  const vuW = rightAreaW * 0.88;
  const vuH = bodyH * 0.34;
  const vuD = 0.016 * S;
  const vuCenterY = footH + bodyH * 0.65;
  const vuCenterZ = faceFrontZ + vuD * 0.5 - 0.004 * S;

  const knobY = footH + bodyH * 0.25;
  const rKnob = 0.021 * S;
  const knobLen = 0.026 * S;
  const rReel = 0.020 * S;
  const reelOffsetX = bayW * 0.22;
  const phonesX = rightAreaEndX - 0.014 * S;
  const phonesY = knobY;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, rFoot, bodyY,
    faceW, faceH, faceD, faceFrontZ, faceCenterZ,
    bayW, bayH, bayD, bayRecess, bayCenterX, bayCenterY, bayBotY,
    bayCenterZ, bayFrontRimZ, bayBackInnerZ,
    rightAreaStartX, rightAreaEndX, rightAreaW, rightCenterX,
    vuW, vuH, vuD, vuCenterY, vuCenterZ,
    knobY, rKnob, knobLen, rReel, reelOffsetX, phonesX, phonesY
  });

  const matChassis = makeMat('mat_deck_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.56, metalness: 0.24, microKind: 'panel_lines'
  });
  const matFace = makeMat('mat_deck_faceplate', 'metal_hardware', {
    color: pal.faceplate, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_deck_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matTrim = makeMat('mat_deck_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.26
  });
  const matHardware = makeMat('mat_deck_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_deck_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.0, microKind: 'rubber'
  });
  const matTapeShell = makeMat('mat_cassette_shell', 'cloth_accent', {
    color: pal.tapeShell, roughness: 0.42, metalness: 0.04
  });
  const matRecBtn = makeMat('mat_rec_button', 'cloth_accent', {
    color: pal.recRed, roughness: 0.36, metalness: 0.06
  });
  const matGlass = makeMat('mat_deck_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_deck_led', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.38, metalness: 0.08
  });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', {
    color: '#EEF2F5', roughness: 0.38, metalness: 0.08
  });

  const matVuDecal = makeCanvasDecal('mat_vu_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6E8C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(w * 0.488, 0, w * 0.024, h);
    for (const sideIdx of [0, 1]) {
      const ox = sideIdx === 0 ? 0 : w * 0.512;
      const mw = w * 0.488;
      ctx2d.strokeStyle = '#3A3228';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(ox + 8, 8, mw - 16, h - 16);
      const cx = ox + mw * 0.5;
      const cy = h * 0.94;
      const rad = mw * 0.40;
      ctx2d.beginPath();
      ctx2d.strokeStyle = '#25221E';
      ctx2d.lineWidth = 5;
      ctx2d.arc(cx, cy, rad, Math.PI * 1.18, Math.PI * 1.66);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.arc(cx, cy, rad, Math.PI * 1.66, Math.PI * 1.84);
      ctx2d.stroke();
      for (let t = 0; t <= 8; t++) {
        const ang = Math.PI * (1.18 + (t / 8) * 0.66);
        const rIn = rad - 10;
        const rOut = rad + 6;
        ctx2d.beginPath();
        ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#25221E';
        ctx2d.lineWidth = 3;
        ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
        ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
        ctx2d.stroke();
      }
      const needleAng = sideIdx === 0 ? Math.PI * 1.56 : Math.PI * 1.62;
      ctx2d.beginPath();
      ctx2d.strokeStyle = '#D93B3B';
      ctx2d.lineWidth = 4;
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(needleAng) * (rad + 4), cy + Math.sin(needleAng) * (rad + 4));
      ctx2d.stroke();
      ctx2d.fillStyle = '#25221E';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(sideIdx === 0 ? 'VU  L' : 'VU  R', cx, h * 0.72, mw - 28);
    }
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.28, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_deck_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-80 STEREO DECK', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.15 });

  const matTapeLabel = makeCanvasDecal('mat_cassette_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E07A38';
    ctx2d.fillRect(0, 0, w, h * 0.32);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.fillRect(0, h * 0.32, w, h * 0.08);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SIDE A  C-90 HI-BIAS', w * 0.5, h * 0.23, w - 20);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(w * 0.24, h * 0.52, w * 0.52, h * 0.32);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.04 });

  const matRearPlate = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2127';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA4B0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DDE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL OP-80H', 18, 36, w - 36);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('AC 230V 50/60Hz 18W', 18, 68, w - 36);
    ctx2d.fillText('LINE IN / OUT  HI-FI', 18, 98, w - 36);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.15 });

  const matKnobRing = makeCanvasDecal('mat_knob_scale_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    for (let i = 0; i <= 10; i++) {
      const ang = Math.PI * (0.75 + (i / 10) * 1.5);
      ctx2d.beginPath();
      ctx2d.strokeStyle = i >= 8 ? '#C93B4B' : '#252A32';
      ctx2d.lineWidth = 5;
      ctx2d.moveTo(cx + Math.cos(ang) * (rad - 12), cy + Math.sin(ang) * (rad - 12));
      ctx2d.lineTo(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad);
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.40, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_hifi;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_deck_chassis) matByName.mat_deck_chassis.color.set(p.chassis);
    if (matByName.mat_deck_faceplate) matByName.mat_deck_faceplate.color.set(p.faceplate);
    if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
    if (matByName.mat_deck_trim) matByName.mat_deck_trim.color.set(p.trim);
    if (matByName.mat_deck_hardware) matByName.mat_deck_hardware.color.set(p.hardware);
    if (matByName.mat_deck_rubber) matByName.mat_deck_rubber.color.set(p.rubber);
    if (matByName.mat_cassette_shell) matByName.mat_cassette_shell.color.set(p.tapeShell);
    if (matByName.mat_rec_button) matByName.mat_rec_button.color.set(p.recRed);
    if (matByName.mat_deck_led) {
      matByName.mat_deck_led.color.set(gHex);
      setDayEmissive(matByName.mat_deck_led, gHex, 0.28);
      setNightEmissive(matByName.mat_deck_led, gHex, 1.45);
    }
    if (matByName.mat_vu_meter_decal) {
      setDayEmissive(matByName.mat_vu_meter_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_vu_meter_decal, gHex, 1.10);
    }
  });

  // 1. Main Chassis Body & Faceplate
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.014 * S, 2, roleProfile.smoothness || 2.4);
  const chassisMesh = markNamedPart(makeMesh('deck_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.faceH, L.faceD, 0.008 * S, 2, 2.5));
  const faceMesh = markNamedPart(makeMesh('deck_faceplate', faceGeo, matFace));
  faceMesh.position.set(0, L.bodyY, L.faceCenterZ);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // 2. Four Turned Rubber & Brass Isolation Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, 0.006 * S],
    [L.rFoot * 0.96, L.footH * 0.62],
    [L.rFoot * 0.84, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 14);
  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.35],
    [L.rFoot * 1.04, L.footH * 0.35],
    [L.rFoot * 1.04, L.footH * 0.56],
    [0, L.footH * 0.56]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.bodyW * 0.5 - 0.056 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.056 * S);
      const foot = makeMesh(`deck_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`deck_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matHardware);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 3. Structure Knob: Wood Side Cheeks vs Studio Rack Ears & Grab Handles
  if (hasWoodCheeks) {
    const cheekW = 0.024 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(cheekW, L.bodyH + 0.014 * S, L.bodyD + 0.012 * S, 0.008 * S, 2, 2.3));
    const boltGeo = makeLatheProfile([
      [0, 0],
      [0.0085 * S, 0],
      [0.0085 * S, 0.005 * S],
      [0.005 * S, 0.007 * S],
      [0, 0.007 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const cx = sx * (L.bodyW * 0.5 + cheekW * 0.5 - 0.006 * S);
      const cheek = markNamedPart(makeMesh(`wood_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
      cheek.position.set(cx, L.bodyY, 0.002 * S);
      animGroup.add(cheek);
      for (const [bi, by, bz] of [[1, 0.055, 0.10], [2, 0.055, -0.10], [3, -0.055, 0.10], [4, -0.055, -0.10]]) {
        const bolt = makeMesh(`cheek_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, boltGeo, matHardware);
        bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bolt.position.set(cx + sx * (cheekW * 0.5 - 0.002 * S), L.bodyY + by * S, bz * S);
        animGroup.add(bolt);
      }
    }
    cheekGeo.dispose();
    boltGeo.dispose();
  } else {
    const earW = 0.042 * S;
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(earW, L.faceH - 0.006 * S, 0.012 * S, 0.004 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const earX = sx * (L.faceW * 0.5 + earW * 0.5 - 0.008 * S);
      const ear = markNamedPart(makeMesh(`rack_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matTrim));
      ear.position.set(earX, L.bodyY, L.faceCenterZ + 0.002 * S);
      animGroup.add(ear);
      const hx = earX + sx * 0.004 * S;
      const handleGeo = makeTaperedTube([
        [hx, L.bodyY + 0.056 * S, L.faceFrontZ - 0.008 * S],
        [hx, L.bodyY + 0.056 * S, L.faceFrontZ + 0.036 * S],
        [hx, L.bodyY - 0.056 * S, L.faceFrontZ + 0.036 * S],
        [hx, L.bodyY - 0.056 * S, L.faceFrontZ - 0.008 * S]
      ], 0.0075 * S, 14, 10, { profile: 'round' });
      const handle = markNamedPart(makeMesh(`rack_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matHardware));
      animGroup.add(handle);
      handleGeo.dispose();
    }
    earGeo.dispose();
  }

  // 4. Top-Down Polish: Recessed Top Cooling Grille & Louvers
  const topVentW = L.bodyW * 0.68;
  const topVentD = L.bodyD * 0.44;
  const topVentGeo = makeRecessedPanel(topVentW, 0.014 * S, topVentD, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const topVent = markNamedPart(makeMesh('top_vent_bay', topVentGeo, matTrim));
  topVent.position.set(0, L.footH + L.bodyH + 0.004 * S, -0.02 * S);
  animGroup.add(topVent);
  topVentGeo.dispose();

  const louverGeo = makeRoundedBox(topVentW - 0.036 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const lz = -0.02 * S + (i - 2) * (topVentD * 0.16);
    const louver = makeMesh(`top_vent_louver_${i + 1}`, louverGeo, matChassis);
    louver.position.set(0, L.footH + L.bodyH + 0.006 * S, lz);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 5. Left Faceplate: Recessed Cassette Transport Bay, Spinning Reels & Loaded Tape
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.014 * S, L.bayRecess, 0.005 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('cassette_bay_housing', bayGeo, matTrim));
  bayMesh.position.set(L.bayCenterX, L.bayCenterY, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Magnetic Read/Write Head Block & Pinch Roller inside bottom of bay
  const headBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.28, 0.018 * S, 0.016 * S, 0.003 * S, 1, 2.8));
  const headBlock = makeMesh('tape_head_block', headBlockGeo, matFace);
  headBlock.position.set(L.bayCenterX, L.bayBotY + 0.022 * S, L.bayBackInnerZ + 0.009 * S);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  const pinchGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const pinchRoller = makeMesh('tape_pinch_roller', pinchGeo, matRubber);
  pinchRoller.rotation.x = Math.PI * 0.5;
  pinchRoller.position.set(L.bayCenterX + L.bayW * 0.24, L.bayBotY + 0.022 * S, L.bayBackInnerZ + 0.003 * S);
  animGroup.add(pinchRoller);
  pinchGeo.dispose();

  // Twin Spinning Tape Reels (Zeroed Rotary Pivots)
  const reelCogGeo = makeBeveledExtrude(makeCogPoints(6, L.rReel * 0.58, L.rReel * 0.36, 0.45), 0.008 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
  const reelSpoolGeo = makeLatheProfile([
    [0, 0], [L.rReel, 0], [L.rReel, 0.009 * S], [0, 0.009 * S]
  ], 14);
  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(
      `reel_${tag}_pivot`,
      animGroup,
      [L.bayCenterX + sx * L.reelOffsetX, L.bayCenterY + 0.008 * S, L.bayBackInnerZ + 0.004 * S],
      {
        role: 'tape_reel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z' }
      }
    ));
    const spool = makeMesh(`tape_reel_spool_${tag}`, reelSpoolGeo, matRubber);
    spool.rotation.x = Math.PI * 0.5;
    reelPivot.add(spool);
    const cog = makeMesh(`tape_reel_cog_${tag}`, reelCogGeo, matTapeShell);
    cog.position.set(0, 0, 0.008 * S);
    reelPivot.add(cog);
  }
  reelCogGeo.dispose();
  reelSpoolGeo.dispose();

  // Loaded Cassette Tape seated cleanly inside bay
  const tapeW = L.bayW * 0.78;
  const tapeH = L.bayH * 0.62;
  const tapeD = 0.012 * S;
  const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, tapeH, tapeD, 0.004 * S, 1, 2.8));
  const tapeMesh = markNamedPart(makeMesh('cassette_tape_shell', tapeGeo, matTapeShell));
  tapeMesh.position.set(L.bayCenterX, L.bayCenterY + 0.005 * S, L.bayBackInnerZ + 0.017 * S);
  animGroup.add(tapeMesh);
  tapeGeo.dispose();

  mountSurfaceDecal('cassette_tape_label', tapeMesh, matTapeLabel, [tapeW * 0.86, tapeH * 0.70], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 6. Hinged Cassette Door (Zeroed Rest Pose + Offset Sink for openAmount)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bayCenterX, L.bayBotY, L.bayFrontRimZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 52] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [openAmount * 0.84, 0, 0] });

  const doorW = L.bayW + 0.006 * S;
  const doorH = L.bayH + 0.006 * S;
  const doorThick = 0.012 * S;
  const doorFrameGeo = makeRecessedPanel(doorW, doorH, doorThick, 0.016 * S, doorThick * 0.82, 0.0035 * S, { face: '+z', omitBack: true });
  const doorFrame = markNamedPart(makeMesh('cassette_door_frame', doorFrameGeo, matFace));
  doorFrame.position.set(0, doorH * 0.5, doorThick * 0.5);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - 0.026 * S, doorH - 0.026 * S, 0.003 * S, 0.001 * S, 1, 2.5);
  const doorGlass = makeMesh('cassette_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(0, doorH * 0.5, doorThick * 0.55);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.72, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const doorLip = makeMesh('cassette_door_lip', doorLipGeo, matHardware);
  doorLip.position.set(0, doorH - 0.008 * S, doorThick + 0.003 * S);
  doorOffset.add(doorLip);
  doorLipGeo.dispose();

  // 7. Six Piano-Key Transport Buttons below Cassette Bay
  const keyCount = 6;
  const keySpan = L.bayW * 0.96;
  const keyStep = keySpan / keyCount;
  const keyW = keyStep * 0.78;
  const keyH = 0.022 * S;
  const keyD = 0.024 * S;
  const keyY = L.bayBotY - 0.028 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.004 * S, 1, 2.6, 0.92));
  for (let i = 0; i < keyCount; i++) {
    const kx = L.bayCenterX - keySpan * 0.5 + (i + 0.5) * keyStep;
    const isRec = i === 0;
    const keyMesh = makeMesh(`transport_key_${i + 1}`, keyGeo, isRec ? matRecBtn : matTrim);
    keyMesh.position.set(kx, keyY, L.faceFrontZ + keyD * 0.5 - 0.006 * S);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // 8. Right Faceplate: Illuminated Dual Analog VU Meter, LEDs, Knobs & Power Toggle
  const vuHousingGeo = makeRecessedPanel(L.vuW, L.vuH, L.vuD, 0.009 * S, 0.010 * S, 0.0035 * S, { face: '+z' });
  const vuHousing = markNamedPart(makeMesh('vu_meter_housing', vuHousingGeo, matTrim));
  vuHousing.position.set(L.rightCenterX, L.vuCenterY, L.vuCenterZ);
  animGroup.add(vuHousing);
  vuHousingGeo.dispose();

  mountSurfaceDecal('vu_meter_face', vuHousing, matVuDecal, [L.vuW - 0.020 * S, L.vuH - 0.020 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.009 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const vuGlassGeo = makeRoundedBox(L.vuW - 0.018 * S, L.vuH - 0.018 * S, 0.003 * S, 0.001 * S, 1, 2.5);
  const vuGlass = makeMesh('vu_meter_glass', vuGlassGeo, matGlass, false);
  vuGlass.position.set(L.rightCenterX, L.vuCenterY, L.vuCenterZ + L.vuD * 0.5 - 0.0025 * S);
  animGroup.add(vuGlass);
  vuGlassGeo.dispose();

  // Brand Plate above VU Meter
  mountSurfaceDecal('deck_brand_badge', faceMesh, matBrandDecal, [L.vuW * 0.68, 0.018 * S], {
    face: '+z',
    offsetUV: [L.rightCenterX, L.bodyH * 0.41],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Peak & Power Indicator LEDs
  const rLed = 0.0045 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);
  for (let i = 0; i < 3; i++) {
    const lx = L.rightAreaStartX + (0.018 + i * 0.018) * S;
    const led = makeMesh(`status_led_${i + 1}`, ledGeo, matLed, false);
    led.position.set(lx, L.vuCenterY - L.vuH * 0.5 - 0.016 * S, L.faceFrontZ + 0.002 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Power Toggle Switch
  const toggleNutGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.006 * S], [0, 0.006 * S]
  ], 6);
  const toggleBatGeo = makeLatheProfile([
    [0, 0], [0.003 * S, 0], [0.005 * S, 0.018 * S], [0.003 * S, 0.021 * S], [0, 0.021 * S]
  ], 10);
  const toggleX = L.rightAreaStartX + 0.022 * S;
  const toggleNut = makeMesh('power_toggle_nut', toggleNutGeo, matHardware);
  toggleNut.rotation.x = Math.PI * 0.5;
  toggleNut.position.set(toggleX, L.knobY, L.faceFrontZ - 0.001 * S);
  animGroup.add(toggleNut);
  const toggleBat = markNamedPart(makeMesh('power_toggle_bat', toggleBatGeo, matHardware));
  toggleBat.rotation.x = Math.PI * 0.5 - 0.28;
  toggleBat.position.set(toggleX, L.knobY, L.faceFrontZ + 0.003 * S);
  animGroup.add(toggleBat);
  toggleNutGeo.dispose();
  toggleBatGeo.dispose();

  // Twin Knurled Rotary Gain Knobs (Input & Output)
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.08, 0],
    [L.rKnob * 1.08, 0.005 * S],
    [L.rKnob, 0.007 * S],
    [L.rKnob * 0.96, L.knobLen - 0.003 * S],
    [L.rKnob * 0.84, L.knobLen],
    [0, L.knobLen]
  ], 16);
  const knobCapGeo = makeRoundedBox(0.003 * S, L.rKnob * 0.65, 0.003 * S, 0.001 * S, 1, 2.5);
  const knobXs = [L.rightCenterX - 0.012 * S, L.rightCenterX + 0.048 * S];
  for (const [kIdx, kx] of knobXs.entries()) {
    const knob = markNamedPart(makeMesh(`rotary_knob_${kIdx + 1}`, knobGeo, matHardware));
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, L.knobY, L.faceFrontZ - 0.003 * S);
    animGroup.add(knob);
    const pointer = makeMesh(`rotary_knob_pointer_${kIdx + 1}`, knobCapGeo, matTrim);
    pointer.position.set(kx, L.knobY + L.rKnob * 0.25, L.faceFrontZ + L.knobLen - 0.002 * S);
    animGroup.add(pointer);
    mountSurfaceDecal(`knob_scale_ring_${kIdx + 1}`, faceMesh, matKnobRing, [L.rKnob * 2.55, L.rKnob * 2.55], {
      face: '+z',
      shape: 'circle',
      offsetUV: [kx, L.knobY - L.bodyY],
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  // 6.35mm Front Headphone Jack Ring
  const rJack = 0.0085 * S;
  const jackGeo = makeLatheProfile([
    [0, 0], [rJack, 0], [rJack, 0.007 * S], [rJack * 0.52, 0.007 * S], [rJack * 0.52, 0.001 * S], [0, 0.001 * S]
  ], 12);
  const jackMesh = makeMesh('phones_jack_port', jackGeo, matHardware);
  jackMesh.rotation.x = Math.PI * 0.5;
  jackMesh.position.set(L.phonesX, L.phonesY, L.faceFrontZ - 0.001 * S);
  animGroup.add(jackMesh);
  jackGeo.dispose();

  // 9. Back-3/4 Polish: Rear I/O Terminal Bay, RCA Jacks, AC Power Cord & Spec Plate
  const rearBayW = L.bodyW * 0.72;
  const rearBayH = L.bodyH * 0.58;
  const rearBayD = 0.014 * S;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, rearBayD, 0.010 * S, 0.008 * S, 0.003 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_terminal_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.bodyY, -L.bodyD * 0.5 - rearBayD * 0.5 + 0.003 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rcaGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.010 * S], [0.0055 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const rearInnerZ = -L.bodyD * 0.5 - 0.002 * S;
  for (const [rIdx, rx, ry, isRed] of [
    [1, -0.11, 0.022, false], [2, -0.11, -0.022, true],
    [3, -0.06, 0.022, false], [4, -0.06, -0.022, true]
  ]) {
    const rca = makeMesh(`rear_rca_jack_${rIdx}`, rcaGeo, isRed ? matRcaRed : matRcaWhite);
    rca.rotation.x = -Math.PI * 0.5;
    rca.position.set(rx * S, L.bodyY + ry * S, rearInnerZ);
    animGroup.add(rca);
  }
  rcaGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', rearBay, matRearPlate, [0.13 * S, 0.064 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.007 * S,
    offsetUV: [-0.045 * S, 0],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const cordGeo = makeTaperedTube([
    [L.bodyW * 0.24, L.bodyY - 0.022 * S, -L.bodyD * 0.5 + 0.008 * S],
    [L.bodyW * 0.24, L.bodyY - 0.022 * S, -L.bodyD * 0.5 - 0.028 * S],
    [L.bodyW * 0.22, L.footH + 0.026 * S, -L.bodyD * 0.5 - 0.042 * S],
    [L.bodyW * 0.17, L.footH + 0.014 * S, -L.bodyD * 0.5 - 0.024 * S]
  ], 0.006 * S, 12, 8, { profile: 'round' });
  const cordMesh = makeMesh('rear_power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [L.bayCenterX, L.bayCenterY, L.bayBackInnerZ + 0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.footH + L.bodyH + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.phonesX, L.phonesY, L.faceFrontZ + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tape_deck_body',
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