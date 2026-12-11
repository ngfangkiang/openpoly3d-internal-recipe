// Asset: retro_drum_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized tabletop drum machine with recessed deck, 16-step & 2x4 pads, OLED display, rotary knobs, faders, rear I/O, and hinged dust cover.

export const meta = {
  id: 'retro_drum_machine',
  name: 'Retro Drum Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'interactive_instrument', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'drum_machine', 'synthesizer', 'music', 'studio', 'beatmaker', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center pad bay anchor for status VFX or audio pulse indicators',
    top_stack: 'Top center of the hinged acrylic dust cover when closed',
    slot_1: 'Rear stereo audio output jack for studio cable or accessory attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_808',
      options: ['classic_808', 'studio_mpc', 'cyber_acid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasSideCheeks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      label: 'Classic 808 Beatmaker',
      values: { colorway: 'classic_808', accentColor: '', chassisWidth: 0.68, hasSideCheeks: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed MPC',
      values: { colorway: 'studio_mpc', accentColor: '', chassisWidth: 0.56, hasSideCheeks: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Studio Master Console',
      values: { colorway: 'classic_808', accentColor: '#FF9E2C', chassisWidth: 0.84, hasSideCheeks: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Acid Live Set',
      values: { colorway: 'cyber_acid', accentColor: '#00E5FF', chassisWidth: 0.72, hasSideCheeks: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Metal Sampler',
      values: { colorway: 'studio_mpc', accentColor: '#FF3B6B', chassisWidth: 0.76, hasSideCheeks: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_analog_synthesizer',
    'studio_monitor_speaker',
    'reel_to_reel_tape_deck',
    'retro_dj_turntable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_808', 'studio_mpc', 'cyber_acid'], 'classic_808');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.56, 0.84, 0.68);
  const hasSideCheeks = options.hasSideCheeks !== undefined ? Boolean(options.hasSideCheeks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasSideCheeks, openAmount, nightMode, scale: scaleVal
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
    classic_808: {
      body: '#2C313A',
      belly: '#1E2229',
      trim: '#B8C4D0',
      wood: '#8D5830',
      rubber: '#3C424D',
      padBase: '#4B525E',
      brass: '#D4A24C',
      accent: '#FF6B2B',
      ledWarm: '#FF9E2C',
      stepColors: ['#D9383A', '#EE7B24', '#F0C42E', '#F3ECD8'],
      screenBg: '#0E1C1A',
      screenFg: '#4DF7C6'
    },
    studio_mpc: {
      body: '#D8D4CA',
      belly: '#525864',
      trim: '#8C95A2',
      wood: '#6E4726',
      rubber: '#4A505C',
      padBase: '#646B78',
      brass: '#C49A48',
      accent: '#FF3B6B',
      ledWarm: '#FF5E4D',
      stepColors: ['#6E7582', '#6E7582', '#5A616E', '#5A616E'],
      screenBg: '#121C2E',
      screenFg: '#64D2FF'
    },
    cyber_acid: {
      body: '#222634',
      belly: '#151822',
      trim: '#7D8AA4',
      wood: '#3E4658',
      rubber: '#2E3446',
      padBase: '#3A4156',
      brass: '#A6B6CC',
      accent: '#00E5FF',
      ledWarm: '#FF3B6B',
      stepColors: ['#00D4FF', '#44E5B8', '#B85CFF', '#FF3B6B'],
      screenBg: '#0B1022',
      screenFg: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_808;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const deckW = chassisWidth * S;
  const deckD = 0.44 * S;
  const footH = 0.024 * S;
  const bellyH = 0.044 * S;
  const deckH = 0.072 * S;
  const deckBorder = 0.024 * S;
  const deckRecess = 0.016 * S;
  const deckBottomY = footH + bellyH;
  const deckTopY = deckBottomY + deckH;
  const deckFloorY = deckTopY - deckRecess;
  const cheekThick = 0.028 * S;
  const lidH = 0.068 * S;
  const lidWall = 0.014 * S;
  const lidHingeY = deckTopY + 0.004 * S;
  const lidHingeZ = -deckD * 0.5 + 0.006 * S;

  const L = strictLayout({
    S, deckW, deckD, footH, bellyH, deckH, deckBorder, deckRecess,
    deckBottomY, deckTopY, deckFloorY, cheekThick, lidH, lidWall, lidHingeY, lidHingeZ
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matBody = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBelly = makeMat('mat_drum_belly', 'secondary_trim', {
    color: pal.belly, roughness: 0.62, metalness: 0.12
  });
  const matMetal = makeMat('mat_drum_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matRubber = makeMat('mat_drum_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPadBase = makeMat('mat_drum_pad_base', 'secondary_trim', {
    color: pal.padBase, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matKnobGrip = makeMat('mat_drum_knob_grip', 'secondary_trim', {
    color: '#252932', roughness: 0.74, metalness: 0.06,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlassCover = makeMat('mat_drum_cover_glass', 'glass_clear', {
    color: '#A8C4D8', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matScreenGlass = makeMat('mat_drum_screen_glass', 'glass_clear', {
    color: '#CBE8F6', roughness: 0.08, metalness: 0.16,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });

  const stepMats = pal.stepColors.map((hex, idx) =>
    makeMat(`mat_step_pad_${idx}`, 'primary_surface', {
      color: hex, roughness: 0.48, metalness: 0.04,
      emissive: hex, emissiveIntensity: nightMode ? 0.22 : 0.0,
      dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
      nightEmissive: hex, nightEmissiveIntensity: 0.22
    })
  );

  const matLedAccent = makeMat('mat_drum_led_accent', 'emissive_core', {
    color: accentHex, roughness: 0.18, metalness: 0.08,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedWarm = makeMat('mat_drum_led_warm', 'emissive_core', {
    color: pal.ledWarm, roughness: 0.18, metalness: 0.08,
    emissive: pal.ledWarm, emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: pal.ledWarm, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.ledWarm, nightEmissiveIntensity: 1.35
  });
  const matBtnPlay = makeMat('mat_drum_btn_play', 'emissive_core', {
    color: '#3FB950', roughness: 0.36, metalness: 0.04,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 0.95 : 0.12,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.12,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 0.95
  });
  const matBtnRec = makeMat('mat_drum_btn_rec', 'emissive_core', {
    color: '#E03E48', roughness: 0.36, metalness: 0.04,
    emissive: '#E03E48', emissiveIntensity: nightMode ? 1.05 : 0.14,
    dayEmissive: '#E03E48', dayEmissiveIntensity: 0.14,
    nightEmissive: '#E03E48', nightEmissiveIntensity: 1.05
  });

  const matScreenDecal = makeCanvasDecal('mat_drum_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.screenFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.screenFg;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('BPM 128.0', 26, 64, 240);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PAT A-04  SWG 54%', 26, 102, w - 52);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(w - 154, 28, 126, 36);
    ctx2d.fillStyle = '#0E1418';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('PLAYING', w - 144, 54, 108);
    const barCount = 16;
    const barW = (w - 64) / barCount;
    const heights = [0.85, 0.35, 0.55, 0.25, 0.92, 0.40, 0.68, 0.30, 0.88, 0.45, 0.62, 0.78, 0.95, 0.38, 0.72, 0.50];
    for (let i = 0; i < barCount; i++) {
      const bh = Math.round(heights[i] * 92);
      ctx2d.fillStyle = i % 4 === 0 ? accentHex : pal.screenFg;
      ctx2d.fillRect(28 + i * barW, h - 26 - bh, barW - 6, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: pal.screenFg, emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: pal.screenFg, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.screenFg, nightEmissiveIntensity: 1.15
  });

  const matFrontBadge = makeCanvasDecal('mat_drum_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D9383A';
    ctx2d.fillRect(14, 14, 18, h - 28);
    ctx2d.fillStyle = '#EE7B24';
    ctx2d.fillRect(36, 14, 18, h - 28);
    ctx2d.fillStyle = '#F0C42E';
    ctx2d.fillRect(58, 14, 18, h - 28);
    ctx2d.fillStyle = '#F3ECD8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('RD-808 RHYTHM COMPOSER', 92, 46, w - 108);
    ctx2d.fillStyle = '#9BA6B6';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('ANALOG / DIGITAL STEP SEQUENCER', 92, 74, w - 108);
  }, { width: 512, height: 96, roughness: 0.34, metalness: 0.28, transparent: false });

  const matRearSpec = makeCanvasDecal('mat_drum_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A8698';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('AUDIO OUT L/R   MIDI   DC 9V', 22, 42, w - 44);
    ctx2d.fillStyle = '#98A4B4';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('MODEL RD-808  //  OPENPOLY AUDIO LAB', 22, 74, w - 44);
  }, { width: 512, height: 96, roughness: 0.38, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_808;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_belly) matByName.mat_drum_belly.color.set(p.belly);
    if (matByName.mat_drum_metal) matByName.mat_drum_metal.color.set(p.trim);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_drum_rubber) matByName.mat_drum_rubber.color.set(p.rubber);
    if (matByName.mat_drum_pad_base) matByName.mat_drum_pad_base.color.set(p.padBase);
    p.stepColors.forEach((hex, idx) => {
      const sm = matByName[`mat_step_pad_${idx}`];
      if (sm) {
        sm.color.set(hex);
        setDayEmissive(sm, '#000000', 0.0);
        setNightEmissive(sm, hex, 0.22);
      }
    });
    if (matByName.mat_drum_led_accent) {
      matByName.mat_drum_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_drum_led_accent, aHex, 0.24);
      setNightEmissive(matByName.mat_drum_led_accent, aHex, 1.45);
    }
    if (matByName.mat_drum_led_warm) {
      matByName.mat_drum_led_warm.color.set(p.ledWarm);
      setDayEmissive(matByName.mat_drum_led_warm, p.ledWarm, 0.20);
      setNightEmissive(matByName.mat_drum_led_warm, p.ledWarm, 1.35);
    }
    if (matByName.mat_drum_btn_play) {
      setDayEmissive(matByName.mat_drum_btn_play, '#3FB950', 0.12);
      setNightEmissive(matByName.mat_drum_btn_play, '#3FB950', 0.95);
    }
    if (matByName.mat_drum_btn_rec) {
      setDayEmissive(matByName.mat_drum_btn_rec, '#E03E48', 0.14);
      setNightEmissive(matByName.mat_drum_btn_rec, '#E03E48', 1.05);
    }
    if (matByName.mat_drum_oled_decal) {
      setDayEmissive(matByName.mat_drum_oled_decal, p.screenFg, 0.32);
      setNightEmissive(matByName.mat_drum_oled_decal, p.screenFg, 1.15);
    }
  });

  const baseGroup = makeGroup('chassis_group');
  animGroup.add(baseGroup);

  const rFoot = 0.030 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, L.footH * 0.35],
    [rFoot * 0.94, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.deckW * 0.5 - 0.068 * S), 0, sz * (L.deckD * 0.5 - 0.062 * S));
      baseGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bellyGeo = makeRoundedBox(L.deckW - 0.032 * S, L.bellyH + 0.014 * S, L.deckD - 0.032 * S, 0.012 * S, 2, smoothVal);
  const bellyMesh = markNamedPart(makeMesh('chassis_belly', bellyGeo, matBelly));
  bellyMesh.position.set(0, L.footH + L.bellyH * 0.5 + 0.005 * S, 0);
  baseGroup.add(bellyMesh);
  bellyGeo.dispose();

  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, L.deckBorder, L.deckRecess, 0.010 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('chassis_deck', deckGeo, matBody));
  deckMesh.position.set(0, L.deckBottomY + L.deckH * 0.5, 0);
  baseGroup.add(deckMesh);
  deckGeo.dispose();

  if (hasSideCheeks) {
    const cheekPts = [
      [-L.deckD * 0.5 - 0.010 * S, L.footH + 0.006 * S],
      [L.deckD * 0.5 + 0.010 * S, L.footH + 0.006 * S],
      [L.deckD * 0.5 + 0.010 * S, L.deckTopY + 0.004 * S],
      [-L.deckD * 0.5 - 0.010 * S, L.deckTopY + 0.016 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.006 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const rBolt = 0.009 * S;
    const boltGeo = makeLatheProfile([
      [0, 0], [rBolt, 0], [rBolt, 0.007 * S], [rBolt * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 8);
    for (const sx of [-1, 1]) {
      const cheek = markNamedPart(makeMesh(`side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.deckW * 0.5 + L.cheekThick * 0.5 - 0.006 * S), 0, 0);
      baseGroup.add(cheek);

      for (const [bi, bz, by] of [[1, -L.deckD * 0.34, L.deckTopY - 0.022 * S], [2, L.deckD * 0.34, L.deckTopY - 0.026 * S]]) {
        const bolt = makeMesh(`cheek_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, boltGeo, matBrass);
        bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bolt.position.set(sx * (L.deckW * 0.5 + L.cheekThick - 0.008 * S), by, bz);
        baseGroup.add(bolt);
      }
    }
    cheekGeo.dispose();
    boltGeo.dispose();
  }

  const innerW = L.deckW - L.deckBorder * 2.2;
  const innerD = L.deckD - L.deckBorder * 2.2;

  const stepCount = 8;
  const stepGap = 0.009 * S;
  const stepPadW = (innerW - stepGap * (stepCount + 1)) / stepCount;
  const stepPadD = 0.056 * S;
  const stepPadH = 0.018 * S;
  const stepZ = innerD * 0.5 - stepPadD * 0.5 - 0.012 * S;
  const stepPadGeo = makeRoundedBox(stepPadW, stepPadH, stepPadD, 0.005 * S, 2, smoothVal);
  const stepCollarGeo = makeRoundedBox(stepPadW + 0.006 * S, 0.008 * S, stepPadD + 0.006 * S, 0.004 * S, 1, 2.4);
  const rLed = 0.0055 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 8, 6);

  for (let i = 0; i < stepCount; i++) {
    const px = -innerW * 0.5 + stepGap + stepPadW * 0.5 + i * (stepPadW + stepGap);
    const bandIdx = Math.floor(i / 2) % 4;
    const collar = makeMesh(`step_collar_${i + 1}`, stepCollarGeo, matBelly);
    collar.position.set(px, L.deckFloorY + 0.001 * S, stepZ);
    baseGroup.add(collar);

    const pad = makeMesh(`step_pad_${i + 1}`, stepPadGeo, stepMats[bandIdx]);
    pad.position.set(px, L.deckFloorY + stepPadH * 0.5 - 0.003 * S, stepZ);
    baseGroup.add(pad);

    const ledMat = i === 0 || i === 4 ? matLedAccent : matLedWarm;
    const led = makeMesh(`step_led_${i + 1}`, ledGeo, ledMat, false);
    led.position.set(px, L.deckFloorY + 0.003 * S, stepZ - stepPadD * 0.5 - 0.014 * S);
    baseGroup.add(led);
  }
  stepPadGeo.dispose();
  stepCollarGeo.dispose();

  const padGridCols = 4;
  const padGridRows = 2;
  const gridLeftX = -innerW * 0.5 + 0.012 * S;
  const gridW = innerW * 0.46;
  const gridGap = 0.010 * S;
  const mpcPadW = (gridW - gridGap * (padGridCols - 1)) / padGridCols;
  const mpcPadD = 0.058 * S;
  const mpcPadH = 0.016 * S;
  const mpcPadGeo = makeRoundedBox(mpcPadW, mpcPadH, mpcPadD, 0.006 * S, 2, smoothVal);
  const mpcGridStartZ = stepZ - stepPadD * 0.5 - 0.056 * S;

  for (let row = 0; row < padGridRows; row++) {
    for (let col = 0; col < padGridCols; col++) {
      const mx = gridLeftX + mpcPadW * 0.5 + col * (mpcPadW + gridGap);
      const mz = mpcGridStartZ - row * (mpcPadD + gridGap);
      const pad = makeMesh(`drum_pad_${row}_${col}`, mpcPadGeo, matPadBase);
      pad.position.set(mx, L.deckFloorY + mpcPadH * 0.5 - 0.003 * S, mz);
      baseGroup.add(pad);
    }
  }
  mpcPadGeo.dispose();

  const screenW = innerW * 0.34;
  const screenD = 0.118 * S;
  const screenH = 0.018 * S;
  const screenX = innerW * 0.12;
  const screenZ = -innerD * 0.5 + screenD * 0.5 + 0.020 * S;
  const screenBezelGeo = makeRecessedPanel(screenW, screenH, screenD, 0.011 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const screenBezel = markNamedPart(makeMesh('oled_screen_bezel', screenBezelGeo, matBelly));
  screenBezel.position.set(screenX, L.deckFloorY + screenH * 0.5 - 0.004 * S, screenZ);
  baseGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const screenPlateW = screenW - 0.026 * S;
  const screenPlateD = screenD - 0.026 * S;
  const screenBackingGeo = makeRoundedBox(screenPlateW, 0.006 * S, screenPlateD, 0.002 * S, 1, 2.2);
  const screenBacking = makeMesh('oled_screen_backing', screenBackingGeo, matBelly, false);
  screenBacking.position.set(screenX, L.deckFloorY + 0.005 * S, screenZ);
  baseGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('oled_display_face', screenBacking, matScreenDecal, [screenPlateW * 0.94, screenPlateD * 0.92], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: baseGroup
  });

  const screenLensGeo = makeRoundedBox(screenPlateW, 0.004 * S, screenPlateD, 0.002 * S, 1, 2.2);
  const screenLens = makeMesh('oled_screen_glass', screenLensGeo, matScreenGlass, false);
  screenLens.position.set(screenX, L.deckFloorY + 0.013 * S, screenZ);
  baseGroup.add(screenLens);
  screenLensGeo.dispose();

  const rKnob = 0.016 * S;
  const knobH = 0.024 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.12, 0], [rKnob * 1.05, 0.005 * S],
    [rKnob * 0.92, 0.006 * S], [rKnob * 0.84, knobH * 0.92],
    [rKnob * 0.72, knobH], [0, knobH]
  ], 14);
  const knobCapGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.66, 0], [rKnob * 0.60, 0.004 * S], [0, 0.004 * S]
  ], 12);
  const knobTickGeo = makeRoundedBox(0.0032 * S, 0.005 * S, rKnob * 0.56, 0.001 * S, 1, 2.2);

  const knobCols = 4;
  const knobStartX = gridLeftX + 0.022 * S;
  const knobSpanX = gridW - 0.044 * S;
  const knobZ = -innerD * 0.5 + 0.048 * S;
  for (let k = 0; k < knobCols; k++) {
    const kx = knobStartX + (knobSpanX / (knobCols - 1)) * k;
    const knob = makeMesh(`rotary_knob_${k + 1}`, knobGeo, matKnobGrip);
    knob.position.set(kx, L.deckFloorY - 0.003 * S, knobZ);
    baseGroup.add(knob);

    const cap = makeMesh(`rotary_knob_cap_${k + 1}`, knobCapGeo, matMetal);
    cap.position.set(kx, L.deckFloorY + knobH - 0.004 * S, knobZ);
    baseGroup.add(cap);

    const tick = makeMesh(`rotary_knob_tick_${k + 1}`, knobTickGeo, matLedAccent, false);
    tick.position.set(kx, L.deckFloorY + knobH - 0.001 * S, knobZ - rKnob * 0.24);
    baseGroup.add(tick);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();
  knobTickGeo.dispose();

  const masterX = innerW * 0.40;
  const masterZ = -innerD * 0.5 + 0.064 * S;
  const knobMasterPivot = markNamedPart(mountPivotAtLocal('knob_master_pivot', baseGroup, [masterX, L.deckFloorY - 0.003 * S, masterZ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const rMaster = 0.028 * S;
  const masterH = 0.032 * S;
  const masterGeo = makeLatheProfile([
    [0, 0], [rMaster * 1.08, 0], [rMaster * 1.02, 0.006 * S],
    [rMaster * 0.94, masterH * 0.88], [rMaster * 0.82, masterH], [0, masterH]
  ], 18);
  const masterMesh = makeMesh('master_encoder_wheel', masterGeo, matMetal);
  knobMasterPivot.add(masterMesh);
  masterGeo.dispose();

  const masterNotchGeo = makeRoundedBox(0.005 * S, 0.006 * S, rMaster * 0.52, 0.0015 * S, 1, 2.2);
  const masterNotch = makeMesh('master_encoder_notch', masterNotchGeo, matLedAccent, false);
  masterNotch.position.set(0, masterH, -rMaster * 0.28);
  knobMasterPivot.add(masterNotch);
  masterNotchGeo.dispose();

  const transY = L.deckFloorY + 0.006 * S;
  const transZ = mpcGridStartZ - 0.034 * S;
  const transBtnGeo = makeRoundedBox(0.038 * S, 0.016 * S, 0.028 * S, 0.004 * S, 2, smoothVal);
  const transSpecs = [
    ['btn_play', screenX - 0.056 * S, matBtnPlay],
    ['btn_stop', screenX, matMetal],
    ['btn_rec', screenX + 0.056 * S, matBtnRec]
  ];
  for (const [bName, bx, bMat] of transSpecs) {
    const btn = markNamedPart(makeMesh(bName, transBtnGeo, bMat));
    btn.position.set(bx, transY, transZ);
    baseGroup.add(btn);
  }
  transBtnGeo.dispose();

  const faderX = masterX;
  const faderZ = mpcGridStartZ - 0.032 * S;
  const faderTrackGeo = makeRecessedPanel(0.032 * S, 0.012 * S, 0.118 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
  const faderTrack = makeMesh('fader_slot_track', faderTrackGeo, matBelly);
  faderTrack.position.set(faderX, L.deckFloorY + 0.002 * S, faderZ);
  baseGroup.add(faderTrack);
  faderTrackGeo.dispose();

  const faderPivot = markNamedPart(mountPivotAtLocal('fader_master_pivot', baseGroup, [faderX, L.deckFloorY + 0.004 * S, faderZ], {
    role: 'slider_fader',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.036 * S, 0.036 * S] }
  }));
  const faderStemGeo = makeRoundedBox(0.007 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const faderStem = makeMesh('fader_stem', faderStemGeo, matMetal);
  faderStem.position.set(0, 0.006 * S, 0);
  faderPivot.add(faderStem);
  faderStemGeo.dispose();

  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.015 * S, 0.022 * S, 0.004 * S, 2, smoothVal));
  const faderCap = makeMesh('fader_cap', faderCapGeo, matKnobGrip);
  faderCap.position.set(0, 0.018 * S, 0);
  faderPivot.add(faderCap);
  faderCapGeo.dispose();

  const faderLineGeo = makeRoundedBox(0.024 * S, 0.003 * S, 0.003 * S, 0.001 * S, 1, 2.0);
  const faderLine = makeMesh('fader_cap_stripe', faderLineGeo, matLedAccent, false);
  faderLine.position.set(0, 0.025 * S, 0);
  faderPivot.add(faderLine);
  faderLineGeo.dispose();

  mountSurfaceDecal('front_brand_plate', deckMesh, matFrontBadge, [L.deckW * 0.56, L.deckH * 0.54], {
    face: '+z',
    offsetUV: [-L.deckW * 0.12, 0],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const rJack = 0.011 * S;
  const jackRingGeo = makeLatheProfile([
    [0, 0], [rJack, 0], [rJack, 0.012 * S], [rJack * 0.72, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const jackBoreGeo = new THREE.CylinderGeometry(rJack * 0.45, rJack * 0.45, 0.016 * S, 10);
  const phonesJack = makeMesh('front_phones_jack', jackRingGeo, matBrass);
  phonesJack.rotation.x = Math.PI * 0.5;
  phonesJack.position.set(L.deckW * 0.36, L.deckBottomY + L.deckH * 0.5, L.deckD * 0.5 - 0.004 * S);
  baseGroup.add(phonesJack);

  const phonesBore = makeMesh('front_phones_bore', jackBoreGeo, matBelly, false);
  phonesBore.rotation.x = Math.PI * 0.5;
  phonesBore.position.set(L.deckW * 0.36, L.deckBottomY + L.deckH * 0.5, L.deckD * 0.5 + 0.004 * S);
  baseGroup.add(phonesBore);

  const rearBayW = L.deckW * 0.84;
  const rearBayH = L.deckH * 0.62;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_bay', rearBayGeo, matBelly));
  rearBay.position.set(0, L.deckBottomY + L.deckH * 0.48, -L.deckD * 0.5 - 0.002 * S);
  baseGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearJackPositions = [-0.20, -0.14, -0.06, 0.02];
  for (let j = 0; j < rearJackPositions.length; j++) {
    const jx = rearJackPositions[j] * L.deckW;
    const jRing = makeMesh(`rear_audio_jack_${j + 1}`, jackRingGeo, j < 2 ? matBrass : matMetal);
    jRing.rotation.x = -Math.PI * 0.5;
    jRing.position.set(jx, L.deckBottomY + L.deckH * 0.48, -L.deckD * 0.5 - 0.004 * S);
    baseGroup.add(jRing);

    const jBore = makeMesh(`rear_audio_bore_${j + 1}`, jackBoreGeo, matKnobGrip, false);
    jBore.rotation.x = -Math.PI * 0.5;
    jBore.position.set(jx, L.deckBottomY + L.deckH * 0.48, -L.deckD * 0.5 - 0.010 * S);
    baseGroup.add(jBore);
  }
  jackRingGeo.dispose();
  jackBoreGeo.dispose();

  const pwrSwitchGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.018 * S, 0.003 * S, 1, 2.2);
  const pwrSwitch = makeMesh('rear_power_switch', pwrSwitchGeo, matBtnRec);
  pwrSwitch.position.set(L.deckW * 0.30, L.deckBottomY + L.deckH * 0.48, -L.deckD * 0.5 - 0.010 * S);
  baseGroup.add(pwrSwitch);
  pwrSwitchGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', rearBay, matRearSpec, [L.deckW * 0.20, rearBayH * 0.62], {
    face: '-z',
    offsetUV: [L.deckW * 0.14, 0],
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * L.deckW * 0.34, L.lidHingeY - 0.004 * S, L.lidHingeZ);
    baseGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();
  ledGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const coverW = L.deckW - 0.008 * S;
  const coverD = L.deckD - 0.012 * S;
  const sideRailGeo = makeRoundedBox(L.lidWall, L.lidH, coverD, 0.004 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`dust_cover_side_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matGlassCover, false);
    rail.position.set(sx * (coverW * 0.5 - L.lidWall * 0.5), L.lidH * 0.5, coverD * 0.5);
    lidOffset.add(rail);
  }
  sideRailGeo.dispose();

  const fbRailGeo = makeRoundedBox(coverW - L.lidWall * 2.0 + 0.006 * S, L.lidH, L.lidWall, 0.004 * S, 2, smoothVal);
  const frontRail = makeMesh('dust_cover_front', fbRailGeo, matGlassCover, false);
  frontRail.position.set(0, L.lidH * 0.5, coverD - L.lidWall * 0.5);
  lidOffset.add(frontRail);

  const rearRail = makeMesh('dust_cover_rear', fbRailGeo, matGlassCover, false);
  rearRail.position.set(0, L.lidH * 0.5, L.lidWall * 0.5);
  lidOffset.add(rearRail);
  fbRailGeo.dispose();

  const topPaneGeo = makeRoundedBox(coverW, 0.010 * S, coverD, 0.004 * S, 2, smoothVal);
  const topPane = markNamedPart(makeMesh('dust_cover_top', topPaneGeo, matGlassCover, false));
  topPane.position.set(0, L.lidH + 0.003 * S, coverD * 0.5);
  lidOffset.add(topPane);
  topPaneGeo.dispose();

  const liftLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.012 * S, 0.018 * S, 0.004 * S, 2, smoothVal));
  const liftLip = makeMesh('dust_cover_lip', liftLipGeo, matMetal);
  liftLip.position.set(0, 0.014 * S, coverD + 0.006 * S);
  lidOffset.add(liftLip);
  liftLipGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.deckFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, coverD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.20 * L.deckW, L.deckBottomY + L.deckH * 0.48, -L.deckD * 0.5 - 0.014 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider(baseGroup, {
    name: 'col_drum_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_drum_cover',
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