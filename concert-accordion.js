// Asset: concert_accordion | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Stylized Vinyl-Chibi Concert Piano Accordion with Articulated Prismatic Bellows & Stradella Bass

export const meta = {
  id: 'concert_accordion',
  name: 'Concert Piano Accordion',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'musical_instrument', 'expandable_bellows', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'accordion', 'instrument', 'concert', 'folk', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center top of accordion for sheet music clips or small stage props',
    top_stack: 'Top of treble casing for clip-on microphones or stage markers',
    interior_socket: 'Bass hand-strap grip zone for VFX status or small pickup attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_pearl',
      options: ['crimson_pearl', 'ivory_gold', 'midnight_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellowsFolds: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 11,
      step: 2
    },
    hasShoulderStraps: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Pearl Concert',
      values: { colorway: 'crimson_pearl', accentColor: '', bellowsFolds: 7, hasShoulderStraps: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Folk Student',
      values: { colorway: 'ivory_gold', accentColor: '', bellowsFolds: 5, hasShoulderStraps: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Symphony Expanded',
      values: { colorway: 'midnight_ebony', accentColor: '', bellowsFolds: 11, hasShoulderStraps: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Stage Spotlight Encore',
      values: { colorway: 'midnight_ebony', accentColor: '#00E5FF', bellowsFolds: 9, hasShoulderStraps: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Ivory Salon Parlor',
      values: { colorway: 'ivory_gold', accentColor: '#FF9E2C', bellowsFolds: 7, hasShoulderStraps: false, openAmount: 0.6, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'acoustic_stage_stool',
    'vintage_stage_microphone',
    'orchestra_music_stand',
    'wooden_upright_bass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_pearl', 'ivory_gold', 'midnight_ebony'], 'crimson_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellowsFolds = clampInt(options.bellowsFolds, 5, 11, 7);
  const hasShoulderStraps = options.hasShoulderStraps !== undefined ? Boolean(options.hasShoulderStraps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellowsFolds, hasShoulderStraps, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_pearl:  { body: '#A82436', bellows: '#E8DFCF', tape: '#8C1D2C', chrome: '#C6D0DA', brass: '#D4A24C', leather: '#5A3620', ivory: '#F7F1E3', ebony: '#23262C', glow: '#FF9E2C' },
    ivory_gold:     { body: '#E9DFC8', bellows: '#D8C7A8', tape: '#9E6B38', chrome: '#D0D6DC', brass: '#DFB04E', leather: '#6E4427', ivory: '#FFFBF0', ebony: '#282B32', glow: '#FF3B6B' },
    midnight_ebony: { body: '#262B36', bellows: '#C93B4B', tape: '#1B1F27', chrome: '#B8C4D0', brass: '#D4A24C', leather: '#3B281E', ivory: '#F5EFE2', ebony: '#181A20', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_pearl;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.024 * S;
  const bodyH = 0.44 * S;
  const bodyD = 0.22 * S;
  const trebleW = 0.14 * S;
  const bassW = 0.115 * S;
  const bellowsClosedW = 0.165 * S;
  const bellowsStroke = 0.13 * S;
  const bellowsCurW = bellowsClosedW + openAmount * bellowsStroke;
  const bodyCenterY = footH + bodyH * 0.5;
  const trebleCenterX = -(bellowsClosedW * 0.5 + trebleW * 0.5);
  const trebleInnerX = -bellowsClosedW * 0.5;
  const bassRestX = bellowsClosedW * 0.5 + bassW * 0.5;
  const bellowsH = bodyH * 0.88;
  const bellowsD = bodyD * 0.86;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, footH, bodyH, bodyD, trebleW, bassW,
    bellowsClosedW, bellowsStroke, bellowsCurW, bellowsFolds,
    bodyCenterY, trebleCenterX, trebleInnerX, bassRestX,
    bellowsH, bellowsD, smooth, hasShoulderStraps: hasShoulderStraps ? 1 : 0
  });

  const matBody = makeMat('mat_acc_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.12,
    clearcoat: 0.62, clearcoatRoughness: 0.18, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
  });
  const matBellows = makeMat('mat_acc_bellows', 'cloth_accent', {
    color: pal.bellows, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTape = makeMat('mat_acc_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.66, metalness: 0.04
  });
  const matChrome = makeMat('mat_acc_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_acc_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_acc_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
  });
  const matIvory = makeMat('mat_acc_ivory', 'secondary_trim', {
    color: pal.ivory, roughness: 0.34, metalness: 0.04
  });
  const matEbony = makeMat('mat_acc_ebony', 'secondary_trim', {
    color: pal.ebony, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_acc_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_pearl;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_acc_body) matByName.mat_acc_body.color.set(p.body);
    if (matByName.mat_acc_bellows) matByName.mat_acc_bellows.color.set(p.bellows);
    if (matByName.mat_acc_tape) matByName.mat_acc_tape.color.set(p.tape);
    if (matByName.mat_acc_chrome) matByName.mat_acc_chrome.color.set(p.chrome);
    if (matByName.mat_acc_brass) matByName.mat_acc_brass.color.set(p.brass);
    if (matByName.mat_acc_leather) matByName.mat_acc_leather.color.set(p.leather);
    if (matByName.mat_acc_ivory) matByName.mat_acc_ivory.color.set(p.ivory);
    if (matByName.mat_acc_ebony) matByName.mat_acc_ebony.color.set(p.ebony);
    if (matByName.mat_acc_glow) {
      matByName.mat_acc_glow.color.set(g);
      setDayEmissive(matByName.mat_acc_glow, g, 0.22);
      setNightEmissive(matByName.mat_acc_glow, g, 1.45);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.020 * S, L.footH * 0.65], [0.015 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);

  // ---- 1. Treble Casing (-X Side, Anchored on animGroup) ----
  const trebleBodyGeo = makeRoundedBox(L.trebleW, L.bodyH, L.bodyD, 0.024 * S, 2, L.smooth);
  const trebleBody = markNamedPart(makeMesh('acc_treble_body', trebleBodyGeo, matBody));
  trebleBody.position.set(L.trebleCenterX, L.bodyCenterY, 0);
  animGroup.add(trebleBody);
  trebleBodyGeo.dispose();

  const trebleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH * 0.94, L.bodyD * 0.94, 0.008 * S, 1, 2.6));
  const trebleCollar = makeMesh('acc_treble_collar', trebleCollarGeo, matChrome);
  trebleCollar.position.set(L.trebleInnerX - 0.004 * S, L.bodyCenterY, 0);
  animGroup.add(trebleCollar);
  trebleCollarGeo.dispose();

  for (const sz of [-1, 1]) {
    const f = makeMesh(`acc_treble_foot_${sz > 0 ? 'f' : 'b'}`, footGeo, matEbony);
    f.position.set(L.trebleCenterX, 0, sz * (L.bodyD * 0.34));
    animGroup.add(f);
  }

  // Front Treble Sound Grille & Art-Deco Chrome Louvers (+Z)
  const grilleW = L.trebleW * 0.72;
  const grilleH = L.bodyH * 0.76;
  const grilleBase = markNamedPart(makeMesh(
    'acc_treble_grille_recess',
    makeRecessedPanel(grilleW, grilleH, 0.028 * S, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
    matEbony
  ));
  grilleBase.position.set(L.trebleCenterX + 0.014 * S, L.bodyCenterY, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(grilleBase);

  const grilleShell = markNamedPart(makeMesh(
    'acc_treble_grille_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(grilleW + 0.012 * S, grilleH + 0.012 * S, 0.022 * S, 0.010 * S, 2, 2.5)),
    matChrome
  ));
  grilleShell.position.set(L.trebleCenterX + 0.014 * S, L.bodyCenterY, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(grilleShell);

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(grilleW * 0.82, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ly = L.bodyCenterY - grilleH * 0.34 + i * (grilleH * 0.68 / 5);
    const louver = makeMesh(`acc_grille_louver_${i + 1}`, louverGeo, matBrass);
    louver.position.set(L.trebleCenterX + 0.014 * S, ly, L.bodyD * 0.5 + 0.022 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Brand Nameplate Badge + Decal on Front Grille
  const badgePlate = markNamedPart(makeMesh(
    'acc_brand_badge',
    bakeConvexEdgeHighlight(makeRoundedBox(grilleW * 0.74, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.8)),
    matBody
  ));
  badgePlate.position.set(L.trebleCenterX + 0.014 * S, L.bodyCenterY + grilleH * 0.36, L.bodyD * 0.5 + 0.024 * S);
  animGroup.add(badgePlate);

  const matBadgeDecal = makeCanvasDecal('mat_acc_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7B4';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAESTRO', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('acc_brand_decal', badgePlate, matBadgeDecal, [grilleW * 0.68, 0.036 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Treble Register Coupler Switches + Localized Stage LEDs
  const regSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const ledGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (let i = 0; i < 5; i++) {
    const ry = L.bodyCenterY - 0.10 * S + i * 0.05 * S;
    const sw = makeMesh(`acc_reg_switch_${i + 1}`, regSwitchGeo, i === 2 ? matBrass : matIvory);
    sw.position.set(L.trebleCenterX - L.trebleW * 0.36, ry, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(sw);

    const pip = makeMesh(`acc_reg_led_${i + 1}`, ledGeo, matGlow, false);
    pip.position.set(L.trebleCenterX - L.trebleW * 0.36, ry + 0.012 * S, L.bodyD * 0.5 + 0.023 * S);
    animGroup.add(pip);
  }
  regSwitchGeo.dispose();
  ledGeo.dispose();

  // ---- 2. Piano Keyboard Assembly (Outer -X Edge) ----
  const kbBaseX = L.trebleCenterX - L.trebleW * 0.5 - 0.016 * S;
  const kbH = L.bodyH * 0.84;
  const kbBed = markNamedPart(makeMesh(
    'acc_keyboard_bed',
    makeRoundedBox(0.044 * S, kbH + 0.028 * S, 0.072 * S, 0.010 * S, 2, 2.4),
    matBody
  ));
  kbBed.position.set(kbBaseX, L.bodyCenterY, L.bodyD * 0.24);
  animGroup.add(kbBed);

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, -0.014 * S], [0.028 * S, -0.014 * S], [0.036 * S, 0.014 * S], [-0.022 * S, 0.014 * S]],
    0.020 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sy of [-1, 1]) {
    const cheek = makeMesh(`acc_kb_cheek_${sy > 0 ? 'top' : 'bot'}`, cheekGeo, matBody);
    cheek.position.set(kbBaseX - 0.008 * S, L.bodyCenterY + sy * (kbH * 0.5 + 0.008 * S), L.bodyD * 0.28);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const whiteKeyCount = 14;
  const keyPitchY = kbH / whiteKeyCount;
  const whiteKeyGeo = makeRoundedBox(0.036 * S, keyPitchY - 0.0028 * S, 0.056 * S, 0.0038 * S, 1, 2.6);
  const blackKeyGeo = makeRoundedBox(0.026 * S, keyPitchY * 0.62, 0.038 * S, 0.0032 * S, 1, 2.6);
  const sharpSlots = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12];

  for (let i = 0; i < whiteKeyCount; i++) {
    const ky = L.bodyCenterY - kbH * 0.5 + (i + 0.5) * keyPitchY;
    const wk = makeMesh(`acc_white_key_${i + 1}`, whiteKeyGeo, matIvory);
    wk.position.set(kbBaseX - 0.018 * S, ky, L.bodyD * 0.30);
    animGroup.add(wk);
  }
  for (const idx of sharpSlots) {
    const sy = L.bodyCenterY - kbH * 0.5 + (idx + 1.0) * keyPitchY;
    const bk = makeMesh(`acc_black_key_${idx + 1}`, blackKeyGeo, matEbony);
    bk.position.set(kbBaseX - 0.028 * S, sy, L.bodyD * 0.36);
    animGroup.add(bk);
  }
  whiteKeyGeo.dispose();
  blackKeyGeo.dispose();

  // Rear Treble Service Panel & Quilted Back Pad (-Z Polish)
  const rearPanel = markNamedPart(makeMesh(
    'acc_treble_rear_panel',
    makeRecessedPanel(L.trebleW * 0.74, L.bodyH * 0.72, 0.022 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
    matBody
  ));
  rearPanel.position.set(L.trebleCenterX, L.bodyCenterY, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);

  const backPad = makeMesh(
    'acc_treble_back_pad',
    makeRoundedBox(L.trebleW * 0.62, L.bodyH * 0.58, 0.018 * S, 0.008 * S, 2, 2.2),
    matLeather
  );
  backPad.position.set(L.trebleCenterX, L.bodyCenterY, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(backPad);

  // Brass Strap Brackets + Optional Twin Padded Leather Shoulder Straps
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  for (const sy of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const bx = L.trebleCenterX + sx * (L.trebleW * 0.26);
      const by = L.bodyCenterY + sy * (L.bodyH * 0.44);
      const br = makeMesh(`acc_strap_bracket_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
      br.position.set(bx, by, -L.bodyD * 0.5 - 0.008 * S);
      animGroup.add(br);
    }
  }
  bracketGeo.dispose();

  if (hasShoulderStraps) {
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = L.trebleCenterX + sx * (L.trebleW * 0.26);
      const strapPts = [
        [bx, L.bodyCenterY + L.bodyH * 0.43, -L.bodyD * 0.5 - 0.006 * S],
        [bx + sx * 0.022 * S, L.bodyCenterY + L.bodyH * 0.22, -L.bodyD * 0.5 - 0.068 * S],
        [bx + sx * 0.026 * S, L.bodyCenterY, -L.bodyD * 0.5 - 0.082 * S],
        [bx + sx * 0.018 * S, L.bodyCenterY - L.bodyH * 0.24, -L.bodyD * 0.5 - 0.060 * S],
        [bx, L.bodyCenterY - L.bodyH * 0.43, -L.bodyD * 0.5 - 0.006 * S]
      ];
      const strapGeo = makeTaperedTube(strapPts, [0.014 * S, 0.022 * S, 0.024 * S, 0.018 * S, 0.014 * S], 14, 8, {
        profile: 'strap', aspect: 0.36, normalHint: [0, 0, -1]
      });
      const strapMesh = markNamedPart(makeMesh(`acc_shoulder_strap_${tag}`, strapGeo, matLeather));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const buckle = makeMesh(`acc_strap_buckle_${tag}`, buckleGeo, matBrass);
      buckle.position.set(bx + sx * 0.020 * S, L.bodyCenterY - L.bodyH * 0.20, -L.bodyD * 0.5 - 0.066 * S);
      animGroup.add(buckle);
    }
    makeStrutBetween(
      'acc_chest_cross_strap',
      [L.trebleCenterX - L.trebleW * 0.26 - 0.024 * S, L.bodyCenterY + 0.04 * S, -L.bodyD * 0.5 - 0.078 * S],
      [L.trebleCenterX + L.trebleW * 0.26 + 0.024 * S, L.bodyCenterY + 0.04 * S, -L.bodyD * 0.5 - 0.078 * S],
      0.008 * S, matLeather, { parent: animGroup, embed: 0.008 * S }
    );
    buckleGeo.dispose();
  }

  // ---- 3. Pleated Bellows Core + Dynamic Rib Folds (Bridging Treble -> Bass) ----
  const bellowsCenterX = L.trebleInnerX + L.bellowsCurW * 0.5;
  const bellowsCoreGeo = makeRoundedBox(L.bellowsCurW + 0.024 * S, L.bellowsH * 0.86, L.bellowsD * 0.84, 0.012 * S, 1, 2.6);
  const bellowsCore = markNamedPart(makeMesh('acc_bellows_core', bellowsCoreGeo, matBellows));
  bellowsCore.position.set(bellowsCenterX, L.bodyCenterY, 0);
  animGroup.add(bellowsCore);
  bellowsCoreGeo.dispose();

  const pleatSpan = L.bellowsCurW / L.bellowsFolds;
  const ridgeW = Math.max(0.008 * S, pleatSpan * 0.56);
  const pleatRidgeGeo = makeRoundedBox(ridgeW, L.bellowsH, L.bellowsD, 0.006 * S, 1, 2.7);
  const tapeEdgeGeo = makeRoundedBox(ridgeW * 0.42, L.bellowsH + 0.006 * S, L.bellowsD + 0.006 * S, 0.004 * S, 1, 2.8);
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(ridgeW * 0.72, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.8));

  for (let i = 0; i < L.bellowsFolds; i++) {
    const px = L.trebleInnerX + (i + 0.5) * pleatSpan;
    const ridge = makeMesh(`acc_bellows_fold_${i + 1}`, pleatRidgeGeo, matBellows);
    ridge.position.set(px, L.bodyCenterY, 0);
    animGroup.add(ridge);

    const tape = makeMesh(`acc_bellows_tape_${i + 1}`, tapeEdgeGeo, matTape);
    tape.position.set(px, L.bodyCenterY, 0);
    animGroup.add(tape);

    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cg = makeMesh(`acc_bellows_corner_${i + 1}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matChrome);
        cg.position.set(px, L.bodyCenterY + sy * (L.bellowsH * 0.5 - 0.005 * S), sz * (L.bellowsD * 0.5 - 0.005 * S));
        animGroup.add(cg);
      }
    }
  }
  pleatRidgeGeo.dispose();
  tapeEdgeGeo.dispose();
  cornerGuardGeo.dispose();

  // Top & Bottom Bellows Snap-Lock Tabs
  const snapTabGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.6);
  const snapStudGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sy of [-1, 1]) {
    const tag = sy > 0 ? 'top' : 'bot';
    const tabY = L.bodyCenterY + sy * (L.bodyH * 0.5 + 0.003 * S);
    const tab = makeMesh(`acc_bellows_lock_${tag}`, snapTabGeo, matLeather);
    tab.position.set(L.trebleInnerX + 0.004 * S, tabY, L.bodyD * 0.20);
    const stud = makeMesh(`acc_bellows_stud_${tag}`, snapStudGeo, matBrass);
    stud.position.set(L.trebleInnerX - 0.012 * S, tabY + sy * 0.005 * S, L.bodyD * 0.20);
    animGroup.add(tab, stud);
  }
  snapTabGeo.dispose();
  snapStudGeo.dispose();

  // ---- 4. Articulated Bass Casing (+X Side, Prismatic Slide Pivot) ----
  const bassPivot = markNamedPart(mountPivotAtLocal('bellows_bass_pivot', animGroup, [L.bassRestX, L.bodyCenterY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, L.bellowsStroke] },
    defaultOpenRatio: openAmount
  }));
  const bassOffset = makeOffsetGroup(bassPivot, 'bellows_open_offset', { pos: [openAmount * L.bellowsStroke, 0, 0] });

  const bassBodyGeo = makeRoundedBox(L.bassW, L.bodyH * 0.96, L.bodyD * 0.94, 0.022 * S, 2, L.smooth);
  const bassBody = markNamedPart(makeMesh('acc_bass_body', bassBodyGeo, matBody));
  bassOffset.add(bassBody);
  bassBodyGeo.dispose();

  const bassCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bodyH * 0.92, L.bodyD * 0.90, 0.007 * S, 1, 2.6));
  const bassCollar = makeMesh('acc_bass_collar', bassCollarGeo, matChrome);
  bassCollar.position.set(-L.bassW * 0.5 + 0.004 * S, 0, 0);
  bassOffset.add(bassCollar);
  bassCollarGeo.dispose();

  for (const sz of [-1, 1]) {
    const bf = makeMesh(`acc_bass_foot_${sz > 0 ? 'f' : 'b'}`, footGeo, matEbony);
    bf.position.set(0, -L.bodyCenterY, sz * (L.bodyD * 0.32));
    bassOffset.add(bf);
  }
  footGeo.dispose();

  // Stradella Bass Button Board (+X Outer Face)
  const bassPlate = markNamedPart(makeMesh(
    'acc_bass_button_board',
    makeRecessedPanel(0.024 * S, L.bodyH * 0.66, L.bodyD * 0.54, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' }),
    matEbony
  ));
  bassPlate.position.set(L.bassW * 0.5 + 0.002 * S, -0.01 * S, L.bodyD * 0.14);
  bassOffset.add(bassPlate);

  const rButton = 0.0068 * S;
  const bassBtnGeo = new THREE.SphereGeometry(rButton, 8, 6);
  const rows = 6;
  const cols = 4;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const by = -0.105 * S + r * 0.040 * S;
      const bz = L.bodyD * 0.14 - 0.032 * S + c * 0.021 * S;
      const isHome = (c === 1 && (r === 1 || r === 3 || r === 5));
      const btn = makeMesh(`acc_bass_btn_${r + 1}_${c + 1}`, bassBtnGeo, isHome ? matBrass : matIvory);
      btn.position.set(L.bassW * 0.5 + 0.008 * S, by, bz);
      bassOffset.add(btn);
    }
  }
  bassBtnGeo.dispose();

  // Bass Air-Release Valve Button & Bass Register Bars
  const airValveGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S], [0.008 * S, 0.020 * S], [0, 0.020 * S]], 10);
  const airValve = makeMesh('acc_air_valve', airValveGeo, matChrome);
  airValve.rotation.z = -Math.PI * 0.5;
  airValve.position.set(L.bassW * 0.5 - 0.002 * S, L.bodyH * 0.36, L.bodyD * 0.16);
  bassOffset.add(airValve);
  airValveGeo.dispose();

  const bassRegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (const sy of [-1, 1]) {
    const br = makeMesh(`acc_bass_reg_${sy > 0 ? 'top' : 'bot'}`, bassRegGeo, matChrome);
    br.position.set(L.bassW * 0.32, sy * 0.055 * S, L.bodyD * 0.47 + 0.006 * S);
    bassOffset.add(br);
  }
  bassRegGeo.dispose();

  // Left-Hand Leather Bass Strap & Knurled Tension Wheel
  const bassStrapPts = [
    [L.bassW * 0.44, L.bodyH * 0.36, -L.bodyD * 0.18],
    [L.bassW * 0.5 + 0.036 * S, L.bodyH * 0.16, -L.bodyD * 0.20],
    [L.bassW * 0.5 + 0.042 * S, 0, -L.bodyD * 0.20],
    [L.bassW * 0.5 + 0.036 * S, -L.bodyH * 0.16, -L.bodyD * 0.20],
    [L.bassW * 0.44, -L.bodyH * 0.36, -L.bodyD * 0.18]
  ];
  const bassStrapGeo = makeTaperedTube(bassStrapPts, [0.018 * S, 0.028 * S, 0.030 * S, 0.028 * S, 0.018 * S], 12, 8, {
    profile: 'strap', aspect: 0.32, normalHint: [1, 0, 0]
  });
  const bassStrap = markNamedPart(makeMesh('acc_bass_hand_strap', bassStrapGeo, matLeather));
  bassOffset.add(bassStrap);
  bassStrapGeo.dispose();

  const wheelGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 12);
  const tensionWheel = makeMesh('acc_bass_tension_wheel', wheelGeo, matBrass);
  tensionWheel.rotation.x = Math.PI;
  tensionWheel.position.set(L.bassW * 0.22, -L.bodyH * 0.46, -L.bodyD * 0.18);
  bassOffset.add(tensionWheel);
  wheelGeo.dispose();

  // ---- 5. Sockets & Analytical Collider ----
  addSocket('tabletop_center', animGroup, [0, L.footH + L.bodyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.trebleCenterX, L.footH + L.bodyH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', bassOffset, [L.bassW * 0.5 + 0.02 * S, 0, -L.bodyD * 0.20], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_accordion_body',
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