// Asset: oversized_paperclip | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Hero 3D Oversized Paperclip sculpture on weighted desk plinth with clamped memo card and orbital accent ring.

export const meta = {
  id: 'oversized_paperclip',
  name: 'Oversized Paperclip',
  pack: 'ui_3d_icons',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'orbital_icon', 'customizable_colorway'],
  sceneTags: ['ui', 'icon', 'paperclip', 'attachment', 'office', 'showcase', 'saas'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the upper paperclip arch for floating UI badges, file counts, or status labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chrome_studio',
      options: ['chrome_studio', 'brass_executive', 'pastel_pop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wireGauge: {
      type: 'number',
      group: 'proportion',
      default: 0.032,
      min: 0.024,
      max: 0.042,
      step: 0.002
    },
    hasMemoCard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOrbitRing: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chrome Studio Paperclip',
      values: { colorway: 'chrome_studio', accentColor: '', wireGauge: 0.032, hasMemoCard: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Minimal Wire Clip',
      values: { colorway: 'pastel_pop', accentColor: '', wireGauge: 0.024, hasMemoCard: false, hasOrbitRing: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Executive Clip',
      values: { colorway: 'brass_executive', accentColor: '', wireGauge: 0.042, hasMemoCard: true, hasOrbitRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Attachment',
      values: { colorway: 'chrome_studio', accentColor: '#00E5FF', wireGauge: 0.034, hasMemoCard: true, hasOrbitRing: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Orbital Brass Sculpture',
      values: { colorway: 'brass_executive', accentColor: '#FF9E2C', wireGauge: 0.036, hasMemoCard: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ui_sticky_note_stack',
    'ui_folder_badge_3d',
    'ui_pushpin_marker',
    'ui_cloud_upload_icon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chrome_studio', 'brass_executive', 'pastel_pop'], 'chrome_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wireGauge = clamp(options.wireGauge, 0.024, 0.042, 0.032);
  const hasMemoCard = options.hasMemoCard !== undefined ? Boolean(options.hasMemoCard) : true;
  const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, wireGauge, hasMemoCard, hasOrbitRing, nightMode, scale: S
  });

  const PALETTES = {
    chrome_studio:   { wire: '#C8D3DF', collar: '#2F6FD6', plinth: '#262B35', card: '#F4F6FA', trim: '#8E9BAA', glow: '#00E5FF' },
    brass_executive: { wire: '#D8A84E', collar: '#B83B48', plinth: '#2C2520', card: '#FFF6E5', trim: '#56473C', glow: '#FF9E2C' },
    pastel_pop:      { wire: '#E4ECF5', collar: '#3B8C5A', plinth: '#313946', card: '#FFF2CC', trim: '#5E6C7E', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.chrome_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rWire = wireGauge * S;
  const footH = 0.024 * S;
  const plinthW = 0.72 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.48 * S;
  const plinthTopY = footH + plinthH;
  const cradleW = 0.44 * S;
  const cradleH = 0.095 * S;
  const cradleD = 0.18 * S;
  const clipBotY = plinthTopY + 0.038 * S;
  const xOuterL = -0.24 * S;
  const xOuterR = 0.24 * S;
  const xInnerL = -0.105 * S;
  const xInnerR = 0.105 * S;
  const xCenterBot = (xInnerL + xOuterR) * 0.5;
  const rBot = (xOuterR - xInnerL) * 0.5;
  const rTopOuter = 0.24 * S;
  const rTopInner = 0.105 * S;
  const yArcBot = clipBotY + rBot;
  const yArcTopOuter = clipBotY + 0.86 * S;
  const yArcTopInner = clipBotY + 0.68 * S;
  const yStartInnerR = clipBotY + 0.28 * S;
  const yEndOuterL = clipBotY + 0.24 * S;
  const zLayer = rWire + 0.008 * S;
  const cardW = 0.34 * S;
  const cardH = 0.44 * S;
  const cardD = 0.022 * S;
  const cardCenterY = clipBotY + 0.56 * S;
  const clipTopY = yArcTopOuter + rTopOuter + rWire;
  const rRing = 0.40 * S;

  const L = strictLayout({
    S, rWire, footH, plinthW, plinthH, plinthD, plinthTopY,
    cradleW, cradleH, cradleD, clipBotY,
    xOuterL, xOuterR, xInnerL, xInnerR, xCenterBot,
    rBot, rTopOuter, rTopInner, yArcBot, yArcTopOuter, yArcTopInner,
    yStartInnerR, yEndOuterL, zLayer,
    cardW, cardH, cardD, cardCenterY, clipTopY, rRing
  });

  const matWire = makeMat('mat_clip_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
  });
  const matCollar = makeMat('mat_clip_collar', 'cloth_accent', {
    color: pal.collar, roughness: 0.44, metalness: 0.06
  });
  const matPlinth = makeMat('mat_clip_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_clip_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
  });
  const matCard = makeMat('mat_clip_card', 'primary_surface', {
    color: pal.card, roughness: 0.72, metalness: 0.02
  });
  const matGlow = makeMat('mat_clip_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chrome_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clip_wire) matByName.mat_clip_wire.color.set(p.wire);
    if (matByName.mat_clip_collar) matByName.mat_clip_collar.color.set(p.collar);
    if (matByName.mat_clip_plinth) matByName.mat_clip_plinth.color.set(p.plinth);
    if (matByName.mat_clip_trim) matByName.mat_clip_trim.color.set(p.trim);
    if (matByName.mat_clip_card) matByName.mat_clip_card.color.set(p.card);
    if (matByName.mat_clip_glow) {
      matByName.mat_clip_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clip_glow, gHex, 0.30);
      setNightEmissive(matByName.mat_clip_glow, gHex, 1.45);
    }
  });

  // 1. Weighted Desk Plinth & Hardware
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6);
  const plinth = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const recessGeo = makeRecessedPanel(L.plinthW * 0.84, 0.032 * S, L.plinthD * 0.78, 0.038 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' });
  const plinthRecess = makeMesh('showcase_plinth_recess', recessGeo, matTrim);
  plinthRecess.position.set(0, L.plinthTopY - 0.008 * S, 0);
  animGroup.add(plinthRecess);
  recessGeo.dispose();

  const ledGeo = makeRoundedBox(L.plinthW * 0.62, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4);
  const ledStrip = makeMesh('showcase_led_strip', ledGeo, matGlow, false);
  ledStrip.position.set(0, L.plinthTopY + 0.004 * S, L.plinthD * 0.34);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.010 * S, 0.10 * S, 0.012 * S, 2, roleProfile.smoothness);
  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.013 * S, 0.018 * S], [0, 0.018 * S]],
    10
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.plinthW * 0.39), (L.footH + 0.010 * S) * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);

      const stud = makeMesh(`showcase_plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matWire);
      stud.position.set(sx * (L.plinthW * 0.41), L.plinthTopY - 0.004 * S, sz * (L.plinthD * 0.37));
      animGroup.add(stud);
    }
    const bumperGeo = makeRoundedBox(0.034 * S, L.plinthH * 0.56, L.plinthD * 0.56, 0.012 * S, 2, roleProfile.smoothness);
    const bumper = makeMesh(`showcase_plinth_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matCollar);
    bumper.position.set(sx * (L.plinthW * 0.5 + 0.008 * S), L.footH + L.plinthH * 0.5, 0);
    animGroup.add(bumper);
    bumperGeo.dispose();
  }
  footGeo.dispose();
  studGeo.dispose();

  // Front UI Spec Plaque & Rear Counterweight Badge
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6));
  const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueGeo, matTrim));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaque = makeCanvasDecal('mat_clip_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 36, 18, h - 72);
    ctx2d.fillStyle = '#F2F6FC';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.fillText('ATTACH.DOC', 66, 78, w - 100);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('CLIP // 2.4 MB', 66, 122, w - 100);
  }, {
    width: 512, height: 160, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPlateGeo = makeRecessedPanel(0.36 * S, 0.078 * S, 0.032 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearPlate = makeMesh('showcase_rear_plate', rearPlateGeo, matTrim);
  mountOnBounds(rearPlate, plinth, '-z', 0.010 * S, [0, 0, 0], animGroup);
  rearPlateGeo.dispose();

  // 2. Slotted Clamp Cradle holding the paperclip's bottom U-turn
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.022 * S, 2, 2.5));
  const cradleBase = markNamedPart(makeMesh('clip_cradle_base', cradleGeo, matTrim));
  cradleBase.position.set(L.xCenterBot, L.plinthTopY + L.cradleH * 0.5 - 0.012 * S, 0);
  animGroup.add(cradleBase);
  cradleGeo.dispose();

  const jawGeo = makeRoundedBox(L.cradleW * 0.86, 0.048 * S, 0.036 * S, 0.010 * S, 2, 2.4);
  for (const [jTag, jz] of [['f', L.rWire + 0.024 * S], ['b', -(L.rWire + 0.024 * S)]]) {
    const jaw = makeMesh(`clip_cradle_jaw_${jTag}`, jawGeo, matCollar);
    jaw.position.set(L.xCenterBot, L.plinthTopY + L.cradleH - 0.006 * S, jz);
    animGroup.add(jaw);
  }
  jawGeo.dispose();

  // 3. Continuous 3D Gem-Style Paperclip Wire Path
  const clipPts = [];
  // Segment 1: Inner right straight leg (UP at +zLayer)
  for (let i = 0; i <= 3; i++) {
    const t = i / 3;
    clipPts.push([L.xInnerR, L.yStartInnerR + (L.yArcTopInner - L.yStartInnerR) * t, L.zLayer]);
  }
  // Segment 2: Inner top 180-deg arch (0 -> PI at +zLayer)
  for (let i = 1; i <= 10; i++) {
    const a = (i / 10) * Math.PI;
    clipPts.push([L.rTopInner * Math.cos(a), L.yArcTopInner + L.rTopInner * Math.sin(a), L.zLayer]);
  }
  // Segment 3: Inner left straight leg (DOWN, +zLayer -> 0)
  for (let i = 1; i <= 5; i++) {
    const t = i / 5;
    clipPts.push([L.xInnerL, L.yArcTopInner + (L.yArcBot - L.yArcTopInner) * t, L.zLayer * (1 - t)]);
  }
  // Segment 4: Outer bottom 180-deg arch (PI -> 2*PI at z = 0)
  for (let i = 1; i <= 12; i++) {
    const a = Math.PI + (i / 12) * Math.PI;
    clipPts.push([L.xCenterBot + L.rBot * Math.cos(a), L.yArcBot + L.rBot * Math.sin(a), 0]);
  }
  // Segment 5: Outer right straight leg (UP, 0 -> -zLayer)
  for (let i = 1; i <= 6; i++) {
    const t = i / 6;
    clipPts.push([L.xOuterR, L.yArcBot + (L.yArcTopOuter - L.yArcBot) * t, -L.zLayer * t]);
  }
  // Segment 6: Outer top 180-deg arch (0 -> PI at -zLayer)
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI;
    clipPts.push([L.rTopOuter * Math.cos(a), L.yArcTopOuter + L.rTopOuter * Math.sin(a), -L.zLayer]);
  }
  // Segment 7: Outer left straight leg (DOWN at -zLayer)
  for (let i = 1; i <= 5; i++) {
    const t = i / 5;
    clipPts.push([L.xOuterL, L.yArcTopOuter + (L.yEndOuterL - L.yArcTopOuter) * t, -L.zLayer]);
  }

  const wireGeo = makeTaperedTube(clipPts, L.rWire, 76, 14, { capEnds: true });
  const wireMesh = markNamedPart(makeMesh('paperclip_wire_body', wireGeo, matWire));
  animGroup.add(wireMesh);
  wireGeo.dispose();

  // Rounded End-Cap Ferrules at both wire tips
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [
      [0, -0.022 * S],
      [L.rWire * 0.82, -0.020 * S],
      [L.rWire * 1.16, -0.008 * S],
      [L.rWire * 1.18, 0.020 * S],
      [L.rWire * 1.04, 0.028 * S],
      [0, 0.028 * S]
    ],
    14
  ));
  const tipInner = markNamedPart(makeMesh('paperclip_tip_inner', capGeo, matCollar));
  tipInner.position.set(L.xInnerR, L.yStartInnerR, L.zLayer);
  const tipOuter = markNamedPart(makeMesh('paperclip_tip_outer', capGeo, matCollar));
  tipOuter.position.set(L.xOuterL, L.yEndOuterL, -L.zLayer);
  animGroup.add(tipInner, tipOuter);
  capGeo.dispose();

  // Machined Grip Collars along the straight wire legs
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [
      [0, -0.036 * S],
      [L.rWire * 1.24, -0.034 * S],
      [L.rWire * 1.28, -0.018 * S],
      [L.rWire * 1.18, 0],
      [L.rWire * 1.28, 0.018 * S],
      [L.rWire * 1.24, 0.034 * S],
      [0, 0.036 * S]
    ],
    14
  ));
  const collarPlacements = [
    ['1', L.xOuterL, L.clipBotY + 0.56 * S, -L.zLayer],
    ['2', L.xOuterR, L.clipBotY + 0.62 * S, -L.zLayer * 0.65],
    ['3', L.xInnerL, L.clipBotY + 0.44 * S, L.zLayer * 0.52]
  ];
  for (const [cid, cx, cy, cz] of collarPlacements) {
    const collar = makeMesh(`paperclip_collar_${cid}`, collarGeo, matCollar);
    collar.position.set(cx, cy, cz);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 4. Floating Notification Core Gem (core_pivot with idleMotion)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.xOuterR * 0.46, L.yArcTopOuter + 0.06 * S, L.zLayer + 0.04 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const coreGem = markNamedPart(makeMesh('showcase_core_gem', coreGeo, matGlow, false));
  corePivot.add(coreGem);
  coreGeo.dispose();

  // 5. Optional Clamped Stylized Memo Card (hasMemoCard structure knob)
  if (hasMemoCard) {
    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.010 * S, 2, 2.4);
    const memoCard = markNamedPart(makeMesh('memo_card_body', cardGeo, matCard));
    memoCard.position.set(0, L.cardCenterY, 0);
    animGroup.add(memoCard);
    cardGeo.dispose();

    const tabGeo = makeRoundedBox(0.11 * S, 0.036 * S, L.cardD * 1.15, 0.006 * S, 2, 2.4);
    const memoTab = makeMesh('memo_card_tab', tabGeo, matCollar);
    memoTab.position.set(-L.cardW * 0.24, L.cardCenterY + L.cardH * 0.5 + 0.010 * S, 0);
    animGroup.add(memoTab);
    tabGeo.dispose();

    const foldGeo = makeRoundedBox(0.056 * S, 0.056 * S, L.cardD * 1.18, 0.006 * S, 1, 2.4);
    const memoFold = makeMesh('memo_card_fold', foldGeo, matTrim);
    memoFold.position.set(L.cardW * 0.5 - 0.028 * S, L.cardCenterY + L.cardH * 0.5 - 0.028 * S, 0);
    animGroup.add(memoFold);
    foldGeo.dispose();

    const matCardFront = makeCanvasDecal('mat_memo_card_front', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.collar;
      ctx2d.fillRect(0, 0, w, 64);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('NOTE #01', 24, 44, w - 48);
      ctx2d.fillStyle = '#334155';
      for (let row = 0; row < 5; row++) {
        const y = 104 + row * 48;
        ctx2d.fillRect(24, y, row === 4 ? w * 0.45 : w - 48, 14);
      }
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(24, h - 54, w * 0.52, 20);
    }, { width: 256, height: 384, roughness: 0.65, metalness: 0.02 });
    mountSurfaceDecal('memo_card_front_decal', memoCard, matCardFront, [0.11 * S, 0.24 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matCardRear = makeCanvasDecal('mat_memo_card_rear', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#CBD5E1';
      ctx2d.lineWidth = 4;
      for (let row = 1; row <= 7; row++) {
        const y = row * (h / 8);
        ctx2d.beginPath();
        ctx2d.moveTo(20, y);
        ctx2d.lineTo(w - 20, y);
        ctx2d.stroke();
      }
    }, { width: 256, height: 384, roughness: 0.70, metalness: 0.02 });
    mountSurfaceDecal('memo_card_rear_decal', memoCard, matCardRear, [0.22 * S, 0.28 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 6. Optional Orbiting Accent Ring (hasOrbitRing structure knob)
  if (hasOrbitRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cardCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.016 * S, 8, 28);
    const ringMesh = markNamedPart(makeMesh('showcase_orbit_ring', ringGeo, matWire));
    ringMesh.rotation.set(1.22, 0.18, 0.28);
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.030 * S, 10, 8);
    for (const [bIdx, bSign] of [[1, 1], [2, -1]]) {
      const bead = makeMesh(`showcase_orbit_node_${bIdx}`, beadGeo, matGlow, false);
      bead.position.set(bSign * L.rRing * 0.94, bSign * 0.12 * S, bSign * 0.06 * S);
      ringPivot.add(bead);
    }
    beadGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.clipTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_oversized_paperclip',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}