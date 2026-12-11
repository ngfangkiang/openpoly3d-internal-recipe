// Asset: stereo_receiver_amplifier | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'stereo_receiver_amplifier',
  name: 'Vintage Stereo Receiver Amplifier',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_surface',
    'stackable_top',
    'interactive_controls',
    'emissive_display',
    'customizable_colorway'
  ],
  sceneTags: ['retro', 'audio', 'hifi', 'stereo', 'receiver', 'amplifier', 'vintage', 'electronics'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top chassis deck for stacking turntables, cassette decks, or small speakers',
    slot_1: 'Front headphone jack port for audio plug or cable attachment',
    slot_2: 'Rear audio terminal bay for speaker or antenna cable attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_walnut',
      options: ['silver_walnut', 'champagne_teak', 'midnight_studio']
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
      min: 0.40,
      max: 0.58,
      step: 0.02
    },
    hasWoodCheeks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    eqSliders: {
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
      min: 0.75,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Walnut Hi-Fi',
      values: {
        colorway: 'silver_walnut',
        accentColor: '',
        chassisWidth: 0.48,
        hasWoodCheeks: true,
        eqSliders: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Studio Amp',
      values: {
        colorway: 'midnight_studio',
        accentColor: '',
        chassisWidth: 0.40,
        hasWoodCheeks: false,
        eqSliders: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Champagne Reference',
      values: {
        colorway: 'champagne_teak',
        accentColor: '',
        chassisWidth: 0.58,
        hasWoodCheeks: true,
        eqSliders: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Late Night Listening Glow',
      values: {
        colorway: 'silver_walnut',
        accentColor: '#00E5FF',
        chassisWidth: 0.50,
        hasWoodCheeks: true,
        eqSliders: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Rack-Mount Studio Black',
      values: {
        colorway: 'midnight_studio',
        accentColor: '#FF9E2C',
        chassisWidth: 0.52,
        hasWoodCheeks: false,
        eqSliders: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'vintage_vinyl_turntable',
    'retro_bookshelf_speaker',
    'cassette_tape_deck',
    'studio_over_ear_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_walnut', 'champagne_teak', 'midnight_studio'], 'silver_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.40, 0.58, 0.48);
  const hasWoodCheeks = options.hasWoodCheeks !== undefined ? Boolean(options.hasWoodCheeks) : true;
  const eqSliders = options.eqSliders !== undefined ? Boolean(options.eqSliders) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    chassisWidth,
    hasWoodCheeks,
    eqSliders,
    nightMode,
    scale: scaleVal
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
    silver_walnut: {
      faceplate: '#C8CFD6',
      knob: '#DCE2E8',
      chassis: '#343A42',
      wood: '#7A4B2A',
      bezel: '#22262C',
      brass: '#D4A24C',
      rubber: '#26292E',
      glow: '#FF9E2C',
      led: '#FF4B3E'
    },
    champagne_teak: {
      faceplate: '#D5C39E',
      knob: '#E5D5B2',
      chassis: '#3B3630',
      wood: '#945D33',
      bezel: '#25211D',
      brass: '#E2B454',
      rubber: '#2B2825',
      glow: '#FFD166',
      led: '#3FB950'
    },
    midnight_studio: {
      faceplate: '#3D444E',
      knob: '#646E7C',
      chassis: '#242930',
      wood: '#4E3524',
      bezel: '#171A1F',
      brass: '#C99A44',
      rubber: '#1E2126',
      glow: '#00E5FF',
      led: '#FF3B6B'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.silver_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.3, 2.65, 2.48);
  const footH = 0.024 * S;
  const rFoot = 0.026 * S;
  const bodyW = chassisWidth * S;
  const bodyH = 0.158 * S;
  const bodyD = 0.315 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const faceThick = 0.018 * S;
  const faceW = bodyW + 0.012 * S;
  const faceH = bodyH + 0.008 * S;
  const faceCenterZ = bodyD * 0.5 + faceThick * 0.5 - 0.004 * S;
  const faceFrontZ = faceCenterZ + faceThick * 0.5;
  const dialBayW = bodyW * 0.72;
  const dialBayH = bodyH * 0.36;
  const dialBayD = 0.018 * S;
  const dialBayY = bodyCenterY + bodyH * 0.24;
  const lowerRowY = bodyCenterY - bodyH * 0.24;
  const cheekThick = 0.022 * S;
  const rKnobBig = 0.022 * S;
  const rKnobSmall = 0.013 * S;
  const rJack = 0.009 * S;
  const rPost = 0.008 * S;
  const rAnt = 0.007 * S;

  const L = strictLayout({
    S,
    smooth,
    footH,
    rFoot,
    bodyW,
    bodyH,
    bodyD,
    bodyCenterY,
    faceThick,
    faceW,
    faceH,
    faceCenterZ,
    faceFrontZ,
    dialBayW,
    dialBayH,
    dialBayD,
    dialBayY,
    lowerRowY,
    cheekThick,
    rKnobBig,
    rKnobSmall,
    rJack,
    rPost,
    rAnt,
    hasWoodCheeks,
    eqSliders
  });

  const matFaceplate = makeMat('mat_amp_faceplate', 'metal_hardware', {
    color: pal.faceplate,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.24
  });
  const matKnob = makeMat('mat_amp_knob', 'metal_hardware', {
    color: pal.knob,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.35
  });
  const matChassis = makeMat('mat_amp_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.72,
    metalness: 0.12,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.25
  });
  const matWood = makeMat('mat_amp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.32
  });
  const matBezel = makeMat('mat_amp_bezel', 'secondary_trim', {
    color: pal.bezel,
    roughness: 0.62,
    metalness: 0.20
  });
  const matBrass = makeMat('mat_amp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_amp_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.28
  });
  const matGlass = makeMat('mat_amp_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_amp_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRcaRed = makeMat('mat_amp_rca_red', 'cloth_accent', {
    color: '#C93B4B',
    roughness: 0.44,
    metalness: 0.06
  });
  const matRcaWhite = makeMat('mat_amp_rca_white', 'cloth_accent', {
    color: '#EAECEF',
    roughness: 0.46,
    metalness: 0.06
  });

  const matDialDecal = makeCanvasDecal('mat_amp_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);

    // Subtle warm backlit band
    const grad = ctx2d.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#102432');
    grad.addColorStop(0.32, '#1A3446');
    grad.addColorStop(1, '#122838');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(10, 10, w - 20, h - 20);

    // Left Dual VU Meters
    const drawVuMeter = (x0, y0, mw, mh, label, needleFrac) => {
      ctx2d.fillStyle = '#FFF0C2';
      ctx2d.fillRect(x0, y0, mw, mh);
      ctx2d.strokeStyle = '#1C222A';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(x0, y0, mw, mh);

      const cx = x0 + mw * 0.5;
      const cy = y0 + mh * 1.15;
      const arcR = mh * 0.85;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, arcR, Math.PI * 1.18, Math.PI * 1.66);
      ctx2d.strokeStyle = '#222831';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.arc(cx, cy, arcR, Math.PI * 1.66, Math.PI * 1.82);
      ctx2d.strokeStyle = '#D93B3B';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();

      const nAng = Math.PI * (1.22 + needleFrac * 0.54);
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(nAng) * (arcR + 4), cy + Math.sin(nAng) * (arcR + 4));
      ctx2d.strokeStyle = '#D93B3B';
      ctx2d.lineWidth = 2.5;
      ctx2d.stroke();

      ctx2d.fillStyle = '#1D232A';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(label, cx, y0 + mh - 8, mw - 12);
    };

    drawVuMeter(20, 24, 72, 64, 'VU L', 0.62);
    drawVuMeter(100, 24, 72, 64, 'VU R', 0.71);

    // AM/FM Frequency Scale
    const sx0 = 192;
    const sx1 = w - 24;
    const scaleW = sx1 - sx0;

    ctx2d.strokeStyle = '#6CE6FF';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(sx0, 56);
    ctx2d.lineTo(sx1, 56);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFBE55';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(sx0, 104);
    ctx2d.lineTo(sx1, 104);
    ctx2d.stroke();

    const fmMarks = ['88', '92', '96', '100', '104', '108'];
    const amMarks = ['530', '700', '900', '1100', '1400', '1600'];
    ctx2d.textAlign = 'center';
    for (let i = 0; i < fmMarks.length; i++) {
      const tx = sx0 + (i / (fmMarks.length - 1)) * scaleW;
      ctx2d.strokeStyle = '#8CF0FF';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 46);
      ctx2d.lineTo(tx, 62);
      ctx2d.stroke();
      ctx2d.fillStyle = '#A8F5FF';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText(fmMarks[i], tx, 38, 44);

      ctx2d.strokeStyle = '#FFD07A';
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 96);
      ctx2d.lineTo(tx, 110);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFD07A';
      ctx2d.font = 'bold 13px sans-serif';
      ctx2d.fillText(amMarks[i], tx, 130, 44);
    }

    // Fine ticks
    ctx2d.strokeStyle = '#55B4C9';
    ctx2d.lineWidth = 1;
    for (let t = 0; t <= 25; t++) {
      const tx = sx0 + (t / 25) * scaleW;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 52);
      ctx2d.lineTo(tx, 58);
      ctx2d.stroke();
    }

    // Band Labels & STEREO Badge
    ctx2d.textAlign = 'left';
    ctx2d.fillStyle = '#8CF0FF';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('FM MHz', 20, 114, 72);
    ctx2d.fillStyle = '#FFD07A';
    ctx2d.fillText('AM kHz', 100, 114, 72);

    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.fillRect(20, 126, 76, 18);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FM STEREO', 58, 139, 70);

    // Illuminated Orange Tuning Needle
    const needleX = sx0 + scaleW * 0.56;
    ctx2d.fillStyle = '#FF5522';
    ctx2d.fillRect(needleX - 3, 18, 6, h - 36);
  }, {
    width: 512,
    height: 160,
    transparent: false,
    roughness: 0.22,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.10 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_amp_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2127';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A8594';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#DCE2E8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL SR-780 STEREO RECEIVER', 22, 38, w - 44);

    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('PHONO   AUX   TAPE IN   REC OUT', 22, 76, 260);
    ctx2d.fillText('SPEAKERS A / B (8 OHM)', 22, 118, 260);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('CAUTION: DO NOT OPEN CHASSIS', 22, 158, 280);
  }, {
    width: 512,
    height: 180,
    transparent: false,
    roughness: 0.64,
    metalness: 0.14
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_amp_faceplate) matByName.mat_amp_faceplate.color.set(p.faceplate);
    if (matByName.mat_amp_knob) matByName.mat_amp_knob.color.set(p.knob);
    if (matByName.mat_amp_chassis) matByName.mat_amp_chassis.color.set(p.chassis);
    if (matByName.mat_amp_wood) matByName.mat_amp_wood.color.set(p.wood);
    if (matByName.mat_amp_bezel) matByName.mat_amp_bezel.color.set(p.bezel);
    if (matByName.mat_amp_brass) matByName.mat_amp_brass.color.set(p.brass);
    if (matByName.mat_amp_rubber) matByName.mat_amp_rubber.color.set(p.rubber);
    if (matByName.mat_amp_led) {
      matByName.mat_amp_led.color.set(lHex);
      setDayEmissive(matByName.mat_amp_led, lHex, 0.32);
      setNightEmissive(matByName.mat_amp_led, lHex, 1.45);
    }
    if (matByName.mat_amp_dial_decal) {
      setDayEmissive(matByName.mat_amp_dial_decal, gHex, 0.26);
      setNightEmissive(matByName.mat_amp_dial_decal, gHex, 1.10);
    }
  });

  // 1. Isolation Rubber Feet + Brass Rings (y = 0 contact)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, L.footH * 0.22],
    [L.rFoot * 0.94, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], 16);
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.05, 0],
    [L.rFoot * 1.05, 0.006 * S],
    [0, 0.006 * S]
  ], 16);
  const footX = L.bodyW * 0.5 - 0.048 * S;
  const footZ = L.bodyD * 0.5 - 0.048 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`amp_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * footX, 0, sz * footZ);
      animGroup.add(foot);

      const ring = makeMesh(`amp_foot_ring_${tag}`, footRingGeo, matBrass);
      ring.position.set(sx * footX, L.footH * 0.42, sz * footZ);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Main Powder-Coated Chassis Body
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.010 * S, 2, L.smooth);
  const bodyMesh = markNamedPart(makeMesh('amp_chassis_body', bodyGeo, matChassis));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Front Brushed Aluminum Faceplate
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.faceH, L.faceThick, 0.007 * S, 2, L.smooth));
  const faceMesh = markNamedPart(makeMesh('amp_front_faceplate', faceGeo, matFaceplate));
  faceMesh.position.set(0, L.bodyCenterY, L.faceCenterZ);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // Subtle horizontal brushed groove trim separating upper dial bay & lower controls
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.faceW - 0.024 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const dividerMesh = makeMesh('amp_face_divider', dividerGeo, matBezel);
  dividerMesh.position.set(0, L.bodyCenterY - 0.004 * S, L.faceFrontZ + 0.001 * S);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  // 4. Recessed Upper Tuner Dial & Dual VU Meter Bay
  const dialFrameGeo = makeRecessedPanel(L.dialBayW, L.dialBayH, L.dialBayD, 0.011 * S, L.dialBayD * 0.65, 0.004 * S, {
    upAxis: '+z'
  });
  const dialFrame = markNamedPart(makeMesh('amp_dial_bezel', dialFrameGeo, matBezel));
  dialFrame.position.set(-L.bodyW * 0.04, L.dialBayY, L.faceFrontZ + L.dialBayD * 0.5 - 0.004 * S);
  animGroup.add(dialFrame);
  dialFrameGeo.dispose();

  // Inner dial display backing plate (strictly proud of recessed floor, zero Z-fighting)
  const dialPlateW = L.dialBayW - 0.026 * S;
  const dialPlateH = L.dialBayH - 0.024 * S;
  const dialPlateZ = L.faceFrontZ + 0.0035 * S;
  const dialPlateGeo = makeRoundedBox(dialPlateW, dialPlateH, 0.004 * S, 0.001 * S, 1, 2.5);
  const dialPlate = makeMesh('amp_dial_backplate', dialPlateGeo, matBezel, false);
  dialPlate.position.set(-L.bodyW * 0.04, L.dialBayY, dialPlateZ);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  mountSurfaceDecal('amp_tuner_dial_decal', dialPlate, matDialDecal, [dialPlateW * 0.96, dialPlateH * 0.94], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Protective Front Glass Pane
  const glassGeo = makeRoundedBox(dialPlateW, dialPlateH, 0.003 * S, 0.001 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('amp_dial_glass', glassGeo, matGlass, false));
  glassMesh.position.set(-L.bodyW * 0.04, L.dialBayY, L.faceFrontZ + L.dialBayD - 0.0055 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Power & Stereo Jewel LEDs on upper corners
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.007 * S], [0, 0.007 * S]
  ], 12);
  const ledJewelGeo = makeLatheProfile([
    [0, 0], [0.0052 * S, 0], [0.0048 * S, 0.007 * S], [0.0022 * S, 0.0095 * S], [0, 0.010 * S]
  ], 12);

  const ledX = -L.bodyW * 0.445;
  const ledBezel = makeMesh('amp_power_led_bezel', ledBezelGeo, matBrass);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(ledX, L.dialBayY + L.dialBayH * 0.22, L.faceFrontZ - 0.002 * S);
  animGroup.add(ledBezel);

  const ledJewel = markNamedPart(makeMesh('amp_power_led', ledJewelGeo, matLed, false));
  ledJewel.rotation.x = Math.PI / 2;
  ledJewel.position.set(ledX, L.dialBayY + L.dialBayH * 0.22, L.faceFrontZ + 0.002 * S);
  animGroup.add(ledJewel);

  ledBezelGeo.dispose();
  ledJewelGeo.dispose();

  // 5. Interactive Hero Knobs (Zeroed Pivots + Machined Lathe Knobs)
  const bigKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnobBig * 1.08, 0],
    [L.rKnobBig * 1.08, 0.006 * S],
    [L.rKnobBig, 0.008 * S],
    [L.rKnobBig * 0.96, 0.028 * S],
    [L.rKnobBig * 0.84, 0.032 * S],
    [0, 0.032 * S]
  ], 20);
  const smallKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnobSmall * 1.12, 0],
    [L.rKnobSmall * 1.12, 0.005 * S],
    [L.rKnobSmall, 0.007 * S],
    [L.rKnobSmall * 0.92, 0.022 * S],
    [L.rKnobSmall * 0.80, 0.025 * S],
    [0, 0.025 * S]
  ], 16);
  const tickBigGeo = makeRoundedBox(0.0032 * S, 0.011 * S, 0.004 * S, 0.0008 * S, 1, 2.5);
  const tickSmallGeo = makeRoundedBox(0.0024 * S, 0.007 * S, 0.003 * S, 0.0006 * S, 1, 2.5);

  // Large Flywheel Tuning Knob (Upper Right)
  const tuningPivot = markNamedPart(mountPivotAtLocal('tuning_knob_pivot', animGroup, [L.bodyW * 0.395, L.dialBayY, L.faceFrontZ - 0.003 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const tuningOffset = makeOffsetGroup(tuningPivot, 'tuning_knob_offset', { rot: [0, 0, -0.45] });
  const tuningMesh = makeMesh('amp_tuning_knob', bigKnobGeo, matKnob);
  tuningMesh.rotation.x = Math.PI / 2;
  tuningOffset.add(tuningMesh);
  const tuningTick = makeMesh('amp_tuning_tick', tickBigGeo, matBezel);
  tuningTick.position.set(0, L.rKnobBig * 0.56, 0.0315 * S);
  tuningOffset.add(tuningTick);

  // Large Master Volume Knob (Lower Right)
  const volumePivot = markNamedPart(mountPivotAtLocal('volume_knob_pivot', animGroup, [L.bodyW * 0.395, L.lowerRowY, L.faceFrontZ - 0.003 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 150] }
  }));
  const volumeOffset = makeOffsetGroup(volumePivot, 'volume_knob_offset', { rot: [0, 0, 0.52] });
  const volumeMesh = makeMesh('amp_volume_knob', bigKnobGeo, matKnob);
  volumeMesh.rotation.x = Math.PI / 2;
  volumeOffset.add(volumeMesh);
  const volumeTick = makeMesh('amp_volume_tick', tickBigGeo, matBezel);
  volumeTick.position.set(0, L.rKnobBig * 0.56, 0.0315 * S);
  volumeOffset.add(volumeTick);

  // Secondary Tone / Balance / Input Selector Knobs
  const smallKnobSpecs = [
    ['bass', -L.bodyW * 0.25, 0.28],
    ['treble', -L.bodyW * 0.145, -0.22],
    ['selector', L.bodyW * 0.265, 0.65]
  ];
  for (const [kName, kx, kRot] of smallKnobSpecs) {
    const kGroup = makeOffsetGroup(animGroup, `amp_knob_${kName}_grp`, {
      rot: [0, 0, kRot],
      pos: [kx, L.lowerRowY, L.faceFrontZ - 0.003 * S]
    });
    const kMesh = makeMesh(`amp_knob_${kName}`, smallKnobGeo, matKnob);
    kMesh.rotation.x = Math.PI / 2;
    kGroup.add(kMesh);
    const kTick = makeMesh(`amp_knob_${kName}_tick`, tickSmallGeo, matBezel);
    kTick.position.set(0, L.rKnobSmall * 0.55, 0.0245 * S);
    kGroup.add(kTick);
  }
  bigKnobGeo.dispose();
  smallKnobGeo.dispose();
  tickBigGeo.dispose();
  tickSmallGeo.dispose();

  // 6. Articulated Power Toggle Switch (Lower Far Left)
  const switchCollarGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.010 * S, 0.008 * S], [0, 0.008 * S]
  ], 10);
  const switchCollar = makeMesh('amp_power_collar', switchCollarGeo, matBrass);
  switchCollar.rotation.x = Math.PI / 2;
  switchCollar.position.set(-L.bodyW * 0.435, L.lowerRowY, L.faceFrontZ - 0.002 * S);
  animGroup.add(switchCollar);
  switchCollarGeo.dispose();

  const powerTogglePivot = markNamedPart(mountPivotAtLocal('power_toggle_pivot', animGroup, [-L.bodyW * 0.435, L.lowerRowY, L.faceFrontZ + 0.004 * S], {
    role: 'toggle_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const powerToggleOffset = makeOffsetGroup(powerTogglePivot, 'power_toggle_offset', {
    rot: [nightMode ? -0.34 : 0.24, 0, 0]
  });
  const batGeo = makeLatheProfile([
    [0, 0],
    [0.0032 * S, 0],
    [0.0042 * S, 0.016 * S],
    [0.0056 * S, 0.024 * S],
    [0.0038 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const batMesh = makeMesh('amp_power_bat', batGeo, matKnob);
  batMesh.rotation.x = Math.PI / 2;
  powerToggleOffset.add(batMesh);
  batGeo.dispose();

  // Headphone 1/4" TRS Jack
  const jackRingGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.008 * S], [L.rJack * 0.72, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const jackBoreGeo = makeLatheProfile([
    [0, 0], [L.rJack * 0.48, 0], [L.rJack * 0.48, 0.004 * S], [0, 0.004 * S]
  ], 10);
  const jackX = -L.bodyW * 0.355;
  const jackRing = makeMesh('amp_headphone_jack', jackRingGeo, matBrass);
  jackRing.rotation.x = Math.PI / 2;
  jackRing.position.set(jackX, L.lowerRowY, L.faceFrontZ - 0.002 * S);
  animGroup.add(jackRing);
  const jackBore = makeMesh('amp_headphone_bore', jackBoreGeo, matBezel);
  jackBore.rotation.x = Math.PI / 2;
  jackBore.position.set(jackX, L.lowerRowY, L.faceFrontZ + 0.0068 * S);
  animGroup.add(jackBore);
  jackRingGeo.dispose();
  jackBoreGeo.dispose();

  // 7. Structure Knob A: 5-Band Graphic EQ Sliders + Rack Handles vs Classic Push-Buttons
  if (L.eqSliders) {
    const eqW = L.bodyW * 0.29;
    const eqH = L.bodyH * 0.30;
    const eqCenterX = L.bodyW * 0.06;
    const eqPanelGeo = makeRecessedPanel(eqW, eqH, 0.010 * S, 0.006 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' });
    const eqPanel = markNamedPart(makeMesh('amp_eq_bay', eqPanelGeo, matBezel));
    eqPanel.position.set(eqCenterX, L.lowerRowY, L.faceFrontZ + 0.001 * S);
    animGroup.add(eqPanel);
    eqPanelGeo.dispose();

    const slotGeo = makeRoundedBox(0.003 * S, eqH * 0.72, 0.003 * S, 0.0008 * S, 1, 2.4);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.5));
    const eqCurve = [0.24, 0.08, -0.14, 0.12, 0.28];
    for (let i = 0; i < 5; i++) {
      const fx = eqCenterX + (i - 2) * (eqW * 0.175);
      const track = makeMesh(`amp_eq_track_${i + 1}`, slotGeo, matRubber);
      track.position.set(fx, L.lowerRowY, L.faceFrontZ + 0.003 * S);
      animGroup.add(track);

      const cap = makeMesh(`amp_eq_fader_${i + 1}`, capGeo, matKnob);
      cap.position.set(fx, L.lowerRowY + eqCurve[i] * eqH, L.faceFrontZ + 0.009 * S);
      animGroup.add(cap);
    }
    slotGeo.dispose();
    capGeo.dispose();

    // Twin Brushed Metal Rack-Mount Grab Handles on Faceplate Edges
    const hY = L.bodyH * 0.32;
    for (const sx of [-1, 1]) {
      const hx = sx * (L.faceW * 0.5 - 0.014 * S);
      const handlePts = [
        [hx, L.bodyCenterY - hY, L.faceFrontZ - 0.004 * S],
        [hx, L.bodyCenterY - hY, L.faceFrontZ + 0.026 * S],
        [hx, L.bodyCenterY + hY, L.faceFrontZ + 0.026 * S],
        [hx, L.bodyCenterY + hY, L.faceFrontZ - 0.004 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.0055 * S, 14, 8, { profile: 'rect', squareness: 0.7 });
      const handleMesh = markNamedPart(makeMesh(`amp_rack_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matKnob));
      animGroup.add(handleMesh);
      handleGeo.dispose();
    }
  } else {
    // Classic Minimalist Push-Button Row (Loudness / Mono / Tape Mon)
    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.011 * S, 0.014 * S, 0.002 * S, 1, 2.5));
    const btnBaseX = -L.bodyW * 0.02;
    for (let i = 0; i < 3; i++) {
      const btn = makeMesh(`amp_push_btn_${i + 1}`, btnGeo, matKnob);
      btn.position.set(btnBaseX + i * 0.036 * S, L.lowerRowY, L.faceFrontZ + 0.005 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();
  }

  // 8. Structure Knob B: Sculpted Wood Side Cheeks + Rear AM Ferrite Loopstick Antenna
  if (L.hasWoodCheeks) {
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick, L.bodyH + 0.010 * S, L.bodyD + 0.014 * S, 0.008 * S, 2, 2.35));
    const screwGeo = makeLatheProfile([
      [0, 0], [0.0055 * S, 0], [0.0050 * S, 0.003 * S], [0, 0.0035 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * (L.bodyW * 0.5 + L.cheekThick * 0.5 - 0.005 * S);
      const cheek = markNamedPart(makeMesh(`amp_wood_cheek_${sideTag}`, cheekGeo, matWood));
      cheek.position.set(cx, L.bodyCenterY, 0.002 * S);
      animGroup.add(cheek);

      const screwX = sx * (L.bodyW * 0.5 + L.cheekThick - 0.005 * S);
      for (const sz of [-1, 1]) {
        const screw = makeMesh(`amp_cheek_screw_${sideTag}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matBrass);
        screw.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
        screw.position.set(screwX, L.bodyCenterY, sz * (L.bodyD * 0.34));
        animGroup.add(screw);
      }
    }
    cheekGeo.dispose();
    screwGeo.dispose();

    // Asymmetric Rear AM Ferrite Bar Antenna (Adds unmistakable retro hi-fi silhouette in back_34 & top_down)
    const antBasePos = [-L.bodyW * 0.34, L.bodyCenterY + L.bodyH * 0.16, -L.bodyD * 0.5 + 0.005 * S];
    const antElbowPos = [-L.bodyW * 0.34, L.bodyCenterY + L.bodyH * 0.20, -L.bodyD * 0.5 - 0.036 * S];
    makeStrutBetween('amp_am_antenna_arm', antBasePos, antElbowPos, 0.006 * S, matRubber, {
      embedA: 0.010 * S,
      embedB: 0.006 * S,
      parent: animGroup
    });
    const antBarGeo = makeRoundedBox(0.115 * S, L.rAnt * 2.1, L.rAnt * 2.1, L.rAnt * 0.75, 2, 2.4);
    const antBar = markNamedPart(makeMesh('amp_am_ferrite_bar', antBarGeo, matRubber));
    antBar.position.set(antElbowPos[0] + 0.038 * S, antElbowPos[1], antElbowPos[2]);
    antBar.rotation.y = 0.14;
    animGroup.add(antBar);
    antBarGeo.dispose();
  }

  // 9. Top-Down Polish: Recessed Cooling Vent Bay + Louver Slats + Model Badge
  const ventW = L.bodyW * 0.74;
  const ventD = L.bodyD * 0.52;
  const topY = L.footH + L.bodyH;
  const ventFrameGeo = makeRecessedPanel(ventW, 0.010 * S, ventD, 0.012 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
  const ventFrame = markNamedPart(makeMesh('amp_top_vent_frame', ventFrameGeo, matBezel));
  ventFrame.position.set(0, topY + 0.002 * S, -L.bodyD * 0.06);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const slatCount = 7;
  const slatGeo = makeRoundedBox(ventW - 0.028 * S, 0.004 * S, 0.009 * S, 0.001 * S, 1, 2.4);
  for (let i = 0; i < slatCount; i++) {
    const sz = -L.bodyD * 0.06 + ((i / (slatCount - 1)) - 0.5) * (ventD - 0.038 * S);
    const slat = makeMesh(`amp_top_vent_slat_${i + 1}`, slatGeo, matChassis);
    slat.position.set(0, topY + 0.0055 * S, sz);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Off-center Top Spec Badge
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.004 * S, 0.022 * S, 0.001 * S, 1, 2.5));
  const badgeMesh = makeMesh('amp_top_badge', badgeGeo, matBrass);
  badgeMesh.position.set(L.bodyW * 0.28, topY + 0.0015 * S, L.bodyD * 0.34);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  // 10. Back-3/4 Polish: Rear Finned Heatsink + Terminal Plate + RCA Jacks + Speaker Binding Posts + AC Cord Stub
  const rearZ = -L.bodyD * 0.5;
  const hsW = L.bodyW * 0.34;
  const hsH = L.bodyH * 0.72;
  const hsBaseGeo = makeRoundedBox(hsW, hsH, 0.014 * S, 0.003 * S, 1, 2.5);
  const hsBase = markNamedPart(makeMesh('amp_rear_heatsink_base', hsBaseGeo, matBezel));
  hsBase.position.set(L.bodyW * 0.25, L.bodyCenterY, rearZ - 0.004 * S);
  animGroup.add(hsBase);
  hsBaseGeo.dispose();

  const finCount = 8;
  const finGeo = makeRoundedBox(0.005 * S, hsH - 0.006 * S, 0.026 * S, 0.001 * S, 1, 2.4);
  for (let i = 0; i < finCount; i++) {
    const fx = L.bodyW * 0.25 + ((i / (finCount - 1)) - 0.5) * (hsW - 0.016 * S);
    const fin = makeMesh(`amp_heatsink_fin_${i + 1}`, finGeo, matBezel);
    fin.position.set(fx, L.bodyCenterY, rearZ - 0.018 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Rear Terminal Silkscreen Plate
  const termW = L.bodyW * 0.50;
  const termH = L.bodyH * 0.72;
  const termPlateGeo = makeRoundedBox(termW, termH, 0.006 * S, 0.002 * S, 1, 2.5);
  const termPlate = makeMesh('amp_rear_terminal_plate', termPlateGeo, matBezel);
  termPlate.position.set(-L.bodyW * 0.18, L.bodyCenterY, rearZ - 0.002 * S);
  animGroup.add(termPlate);
  termPlateGeo.dispose();

  mountSurfaceDecal('amp_rear_legend_decal', termPlate, matRearDecal, [termW * 0.94, termH * 0.92], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 4 Pairs of Color-Coded RCA Phono/Aux Jacks
  const rcaRingGeo = makeLatheProfile([
    [0, 0], [0.0065 * S, 0], [0.0065 * S, 0.011 * S], [0.0048 * S, 0.013 * S], [0, 0.013 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const rx = -L.bodyW * 0.34 + i * 0.024 * S;
    const rcaTop = makeMesh(`amp_rca_l_${i + 1}`, rcaRingGeo, matRcaWhite);
    rcaTop.rotation.x = -Math.PI / 2;
    rcaTop.position.set(rx, L.bodyCenterY + 0.014 * S, rearZ - 0.004 * S);
    animGroup.add(rcaTop);

    const rcaBot = makeMesh(`amp_rca_r_${i + 1}`, rcaRingGeo, matRcaRed);
    rcaBot.rotation.x = -Math.PI / 2;
    rcaBot.position.set(rx, L.bodyCenterY - 0.004 * S, rearZ - 0.004 * S);
    animGroup.add(rcaBot);
  }
  rcaRingGeo.dispose();

  // 4 Brass Speaker Binding Posts
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost, 0], [L.rPost, 0.014 * S], [L.rPost * 0.72, 0.017 * S], [0, 0.017 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const px = -L.bodyW * 0.34 + i * 0.028 * S;
    const post = makeMesh(`amp_speaker_post_${i + 1}`, postGeo, i % 2 === 0 ? matBrass : matRubber);
    post.rotation.x = -Math.PI / 2;
    post.position.set(px, L.bodyCenterY - 0.028 * S, rearZ - 0.004 * S);
    animGroup.add(post);
  }
  postGeo.dispose();

  // Rear AC Power Grommet & Coiled Cord Stub
  const cordPts = [
    [-L.bodyW * 0.02, L.bodyCenterY - 0.026 * S, rearZ + 0.004 * S],
    [-L.bodyW * 0.02, L.bodyCenterY - 0.026 * S, rearZ - 0.026 * S],
    [0.018 * S, L.bodyCenterY - 0.036 * S, rearZ - 0.038 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, [0.008 * S, 0.0055 * S, 0.005 * S], 10, 8);
  const cordMesh = makeMesh('amp_power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 11. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, topY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [jackX, L.lowerRowY, L.faceFrontZ + 0.010 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.bodyW * 0.18, L.bodyCenterY - 0.012 * S, rearZ - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_amp_chassis',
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