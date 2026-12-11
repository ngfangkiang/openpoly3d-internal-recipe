// Asset: melodica_keyboard | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted 32-key stage melodica (pianica) with piano keybed, acoustic louvers,
// hinged rear sheet-music rest (lid_pivot), and toggleable flexible blow hose.

export const meta = {
  id: 'melodica_keyboard',
  name: 'Stage Melodica Keyboard',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'hinged_music_rest', 'customizable_colorway', 'tabletop_prop'],
  sceneTags: ['music', 'stage', 'melodica', 'keyboard', 'pianica', 'instrument', 'studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the hinged sheet-music rest for sheet music cards or clip-on tuners',
    interior_socket: 'Center above the keybed for musical note VFX or status signifiers',
    slot_1: 'Left-side air-intake collar for attaching alternate mouthpieces or blow tubes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pianica_sky',
      options: ['pianica_sky', 'concert_crimson', 'studio_noir', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.58,
      step: 0.05
    },
    hasFlexTube: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Sky Pianica',
      values: { colorway: 'pianica_sky', accentColor: '', bodyWidth: 0.48, hasFlexTube: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 25-Key Handheld',
      values: { colorway: 'retro_cream', accentColor: '', bodyWidth: 0.38, hasFlexTube: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 37-Key Concert',
      values: { colorway: 'concert_crimson', accentColor: '', bodyWidth: 0.58, hasFlexTube: true, openAmount: 0.85, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Stage Studio Noir',
      values: { colorway: 'studio_noir', accentColor: '#00E5FF', bodyWidth: 0.52, hasFlexTube: true, openAmount: 0.60, nightMode: true, scale: 1.10 }
    },
    alt_silhouette: {
      label: 'Cream Direct-Blow Upright',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', bodyWidth: 0.48, hasFlexTube: false, openAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_music_stand',
    'studio_condenser_mic',
    'acoustic_ukulele_stand',
    'retro_drum_metronome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pianica_sky', 'concert_crimson', 'studio_noir', 'retro_cream'], 'pianica_sky');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.38, 0.58, 0.48);
  const hasFlexTube = options.hasFlexTube !== undefined ? Boolean(options.hasFlexTube) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.40, 1.0);

  setAppliedOptions({ colorway, accentColor, bodyWidth, hasFlexTube, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    pianica_sky:     { body: '#4FA3D9', lower: '#EEF4FA', trim: '#C4D0DC', strap: '#2F4858', felt: '#C93B4B', hose: '#F2F6FA', led: '#00E5FF' },
    concert_crimson: { body: '#C43845', lower: '#2B2F38', trim: '#D4A24C', strap: '#4A2C22', felt: '#8E1F2A', hose: '#2E343E', led: '#FF9E2C' },
    studio_noir:     { body: '#2B313B', lower: '#1D2128', trim: '#B8C4D0', strap: '#3E4652', felt: '#C93B4B', hose: '#343B46', led: '#00E5FF' },
    retro_cream:     { body: '#EFE5CE', lower: '#6E4A2E', trim: '#D4A24C', strap: '#5A3A22', felt: '#B83A3A', hose: '#F7F1E1', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pianica_sky;
  const ledHex = resolveHex(accentColor, pal.led);

  const whiteCount = Math.max(15, Math.min(22, Math.round(bodyWidth / 0.025)));
  const bodyW = bodyWidth * S;
  const bodyD = 0.136 * S;
  const footH = 0.008 * S;
  const lowerH = 0.024 * S;
  const upperH = 0.028 * S;
  const deckD = 0.056 * S;
  const cheekW = 0.018 * S;
  const keybedD = bodyD - deckD - 0.010 * S;
  const keyBaseY = footH + lowerH;
  const deckTopY = footH + lowerH + upperH - 0.006 * S;
  const hingeY = deckTopY + 0.004 * S;
  const hingeZ = -bodyD * 0.5 + 0.014 * S;
  const restW = bodyW * 0.56;
  const restD = deckD * 0.72;
  const restThick = 0.006 * S;

  const L = strictLayout({
    S, whiteCount, bodyW, bodyD, footH, lowerH, upperH, deckD,
    cheekW, keybedD, keyBaseY, deckTopY, hingeY, hingeZ, restW, restD, restThick
  });

  const smoothVal = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_melodica_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.25
  });
  const matLower = makeMat('mat_melodica_lower', 'secondary_trim', {
    color: pal.lower, roughness: 0.52, metalness: 0.03
  });
  const matMetal = makeMat('mat_melodica_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWhiteKey = makeMat('mat_melodica_key_white', 'primary_surface', {
    color: '#FBF9F4', roughness: 0.16, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matBlackKey = makeMat('mat_melodica_key_black', 'secondary_trim', {
    color: '#22262E', roughness: 0.20, metalness: 0.05, clearcoat: 0.30, clearcoatRoughness: 0.22
  });
  const matFelt = makeMat('mat_melodica_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_melodica_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_melodica_rubber', 'secondary_trim', {
    color: '#2A2F38', roughness: 0.88, metalness: 0.01, microKind: 'rubber'
  });
  const matHose = makeMat('mat_melodica_hose', 'secondary_trim', {
    color: pal.hose, roughness: 0.62, metalness: 0.02, microKind: 'rubber'
  });
  const matLed = makeMat('mat_melodica_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pianica_sky;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_melodica_body) matByName.mat_melodica_body.color.set(p.body);
    if (matByName.mat_melodica_lower) matByName.mat_melodica_lower.color.set(p.lower);
    if (matByName.mat_melodica_metal) matByName.mat_melodica_metal.color.set(p.trim);
    if (matByName.mat_melodica_felt) matByName.mat_melodica_felt.color.set(p.felt);
    if (matByName.mat_melodica_strap) matByName.mat_melodica_strap.color.set(p.strap);
    if (matByName.mat_melodica_hose) matByName.mat_melodica_hose.color.set(p.hose);
    if (matByName.mat_melodica_led) {
      matByName.mat_melodica_led.color.set(gHex);
      setDayEmissive(matByName.mat_melodica_led, gHex, 0.22);
      setNightEmissive(matByName.mat_melodica_led, gHex, 1.55);
    }
  });

  // 1. Primary Chassis Hull & Rubber Anti-Slip Feet
  const lowerHullGeo = makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.008 * S, 2, smoothVal);
  const lowerHull = markNamedPart(makeMesh('melodica_lower_hull', lowerHullGeo, matLower));
  lowerHull.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerHull);
  lowerHullGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.012 * S, 0.004 * S],
    [0.010 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`melodica_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.032 * S), 0, sz * (L.bodyD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Upper Acoustic Deck, Side Cheek Guards & Red Felt Dust Strip
  const upperDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.008 * S, L.upperH, L.deckD, 0.008 * S, 2, smoothVal));
  const upperDeck = markNamedPart(makeMesh('melodica_upper_deck', upperDeckGeo, matBody));
  const deckZ = -L.bodyD * 0.5 + L.deckD * 0.5 + 0.004 * S;
  upperDeck.position.set(0, L.deckTopY - L.upperH * 0.5, deckZ);
  animGroup.add(upperDeck);
  upperDeckGeo.dispose();

  const cheekH = 0.020 * S;
  const cheekD = L.keybedD + 0.006 * S;
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, cheekH, cheekD, 0.005 * S, 2, smoothVal));
  const cheekZ = L.bodyD * 0.5 - cheekD * 0.5 - 0.004 * S;
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`melodica_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody));
    cheek.position.set(sx * (L.bodyW * 0.5 - L.cheekW * 0.5 - 0.004 * S), L.keyBaseY + cheekH * 0.5 - 0.003 * S, cheekZ);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const keySpanW = L.bodyW - 2 * L.cheekW - 0.016 * S;
  const feltZ = deckZ + L.deckD * 0.5 + 0.003 * S;
  const feltGeo = makeRoundedBox(keySpanW + 0.004 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const feltStrip = makeMesh('melodica_keybed_felt', feltGeo, matFelt);
  feltStrip.position.set(0, L.keyBaseY + 0.013 * S, feltZ);
  animGroup.add(feltStrip);
  feltGeo.dispose();

  // 3. Sculpted White & Black Piano Keys
  const whiteKeyPitch = keySpanW / L.whiteCount;
  const whiteKeyW = whiteKeyPitch - 0.0018 * S;
  const whiteKeyH = 0.013 * S;
  const whiteKeyD = L.keybedD - 0.006 * S;
  const whiteKeyZ = feltZ + whiteKeyD * 0.5 + 0.001 * S;
  const whiteKeyGeo = makeRoundedBox(whiteKeyW, whiteKeyH, whiteKeyD, 0.0024 * S, 1, 2.4);

  const blackKeyW = whiteKeyW * 0.60;
  const blackKeyH = 0.011 * S;
  const blackKeyD = whiteKeyD * 0.58;
  const blackKeyZ = feltZ + blackKeyD * 0.5 + 0.002 * S;
  const blackKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(blackKeyW, blackKeyH, blackKeyD, 0.0022 * S, 1, 2.6, 0.88));

  const BLACK_PATTERN = [true, true, false, true, true, true, false];
  const startX = -keySpanW * 0.5 + whiteKeyPitch * 0.5;

  for (let i = 0; i < L.whiteCount; i++) {
    const kx = startX + i * whiteKeyPitch;
    const wKey = makeMesh(`melodica_wkey_${i + 1}`, whiteKeyGeo, matWhiteKey);
    wKey.position.set(kx, L.keyBaseY + whiteKeyH * 0.5 - 0.002 * S, whiteKeyZ);
    animGroup.add(wKey);

    if (i < L.whiteCount - 1 && BLACK_PATTERN[i % 7]) {
      const bKey = makeMesh(`melodica_bkey_${i + 1}`, blackKeyGeo, matBlackKey);
      bKey.position.set(kx + whiteKeyPitch * 0.5, L.keyBaseY + whiteKeyH + blackKeyH * 0.5 - 0.004 * S, blackKeyZ);
      animGroup.add(bKey);
    }
  }
  whiteKeyGeo.dispose();
  blackKeyGeo.dispose();

  // 4. Recessed Acoustic Vent Bay, Louvers, Tuner LED & Top Brand Nameplate
  const ventW = L.bodyW * 0.34;
  const ventD = L.deckD * 0.52;
  const ventBayGeo = makeRecessedPanel(ventW, 0.008 * S, ventD, 0.006 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
  const ventBay = markNamedPart(makeMesh('melodica_vent_bay', ventBayGeo, matLower));
  const ventX = L.bodyW * 0.24;
  ventBay.position.set(ventX, L.deckTopY + 0.001 * S, deckZ + 0.002 * S);
  animGroup.add(ventBay);
  ventBayGeo.dispose();

  const louverGeo = makeRoundedBox(0.004 * S, 0.004 * S, ventD - 0.014 * S, 0.0012 * S, 1, 2.4);
  const louverCount = 7;
  for (let i = 0; i < louverCount; i++) {
    const t = louverCount > 1 ? (i / (louverCount - 1)) - 0.5 : 0;
    const lv = makeMesh(`melodica_louver_${i + 1}`, louverGeo, matMetal);
    lv.position.set(ventX + t * (ventW - 0.022 * S), L.deckTopY + 0.003 * S, deckZ + 0.002 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.044 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  const ledBezel = makeMesh('melodica_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(-L.bodyW * 0.34, L.deckTopY + 0.0015 * S, deckZ + 0.012 * S);
  const ledBarGeo = makeRoundedBox(0.034 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('melodica_breath_led', ledBarGeo, matLed, false));
  ledBar.position.set(-L.bodyW * 0.34, L.deckTopY + 0.0042 * S, deckZ + 0.012 * S);
  animGroup.add(ledBezel, ledBar);
  ledBezelGeo.dispose();
  ledBarGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_melodica_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7F4EA';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`MELODICA ${L.whiteCount}`, w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillText('STAGE SERIES · PRO REED', w * 0.5, h * 0.78, w - 56);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.22 });

  mountSurfaceDecal('melodica_brand_plate', upperDeck, matBrandDecal, [L.bodyW * 0.26, L.deckD * 0.34], {
    face: '+y',
    offsetUV: [-L.bodyW * 0.20, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Left-Side (-X) Air-Intake Collar & Flexible Blow Tube / Direct Mouthpiece
  const intakeY = L.footH + L.lowerH + 0.008 * S;
  const intakeZ = deckZ;
  const collarGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.011 * S, -0.010 * S],
    [0.013 * S, 0.004 * S],
    [0.011 * S, 0.014 * S],
    [0.0085 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  const intakeCollar = markNamedPart(makeMesh('melodica_intake_collar', collarGeo, matMetal));
  intakeCollar.rotation.z = Math.PI * 0.5;
  intakeCollar.position.set(-L.bodyW * 0.5 + 0.004 * S, intakeY, intakeZ);
  animGroup.add(intakeCollar);
  collarGeo.dispose();

  if (hasFlexTube) {
    const hosePts = [
      [-L.bodyW * 0.5 - 0.012 * S, intakeY, intakeZ],
      [-L.bodyW * 0.5 - 0.068 * S, intakeY + 0.004 * S, intakeZ + 0.018 * S],
      [-L.bodyW * 0.5 - 0.095 * S, 0.020 * S, intakeZ + 0.088 * S],
      [-L.bodyW * 0.5 - 0.032 * S, 0.016 * S, L.bodyD * 0.5 + 0.068 * S],
      [-L.bodyW * 0.22, 0.017 * S, L.bodyD * 0.5 + 0.082 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, [0.0085 * S, 0.0082 * S, 0.0080 * S, 0.0078 * S, 0.0075 * S], 28, 10, {
      capEnds: true
    });
    const flexHose = markNamedPart(makeMesh('melodica_flex_hose', hoseGeo, matHose));
    animGroup.add(flexHose);
    hoseGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0],
      [0.0082 * S, 0],
      [0.0095 * S, 0.014 * S],
      [0.0075 * S, 0.042 * S],
      [0.0052 * S, 0.056 * S],
      [0, 0.056 * S]
    ], 12, [1.0, 1.0, 0.58]);
    const hoseMouthpiece = markNamedPart(makeMesh('melodica_hose_mouthpiece', tipGeo, matWhiteKey));
    hoseMouthpiece.rotation.z = -Math.PI * 0.5;
    hoseMouthpiece.position.set(-L.bodyW * 0.22 - 0.004 * S, 0.017 * S, L.bodyD * 0.5 + 0.082 * S);
    animGroup.add(hoseMouthpiece);
    tipGeo.dispose();
  } else {
    const shortTipGeo = makeLatheProfile([
      [0, 0],
      [0.0085 * S, 0],
      [0.0105 * S, 0.012 * S],
      [0.0080 * S, 0.044 * S],
      [0.0055 * S, 0.060 * S],
      [0, 0.060 * S]
    ], 12, [1.0, 1.0, 0.55]);
    const directMouthpiece = markNamedPart(makeMesh('melodica_direct_mouthpiece', shortTipGeo, matWhiteKey));
    directMouthpiece.rotation.z = Math.PI * 0.5;
    directMouthpiece.position.set(-L.bodyW * 0.5 - 0.010 * S, intakeY, intakeZ);
    animGroup.add(directMouthpiece);
    shortTipGeo.dispose();
  }

  // 6. Right-Side (+X) Moisture Drain Valve Button & Rear (-Z) Ergonomic Hand Strap
  const drainGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.009 * S, -0.006 * S],
    [0.009 * S, 0.004 * S],
    [0.0065 * S, 0.008 * S],
    [0.0075 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 12);
  const drainBtn = markNamedPart(makeMesh('melodica_water_key', drainGeo, matMetal));
  drainBtn.rotation.z = -Math.PI * 0.5;
  drainBtn.position.set(L.bodyW * 0.5 - 0.002 * S, intakeY - 0.004 * S, deckZ);
  animGroup.add(drainBtn);
  drainGeo.dispose();

  const strapHalfW = L.bodyW * 0.24;
  const strapZ = -L.bodyD * 0.5;
  const strapY = L.footH + L.lowerH * 0.65;
  const strapPts = [
    [-strapHalfW, strapY, strapZ + 0.006 * S],
    [-strapHalfW * 0.62, strapY, strapZ - 0.018 * S],
    [0, strapY, strapZ - 0.024 * S],
    [strapHalfW * 0.62, strapY, strapZ - 0.018 * S],
    [strapHalfW, strapY, strapZ + 0.006 * S]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.0065 * S, 18, 8, {
    profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0], capEnds: true
  });
  const rearStrap = markNamedPart(makeMesh('melodica_rear_hand_strap', strapGeo, matStrap));
  animGroup.add(rearStrap);
  strapGeo.dispose();

  const dRingGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const dRing = makeMesh(`melodica_strap_anchor_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matMetal);
    dRing.position.set(sx * strapHalfW, strapY, strapZ - 0.002 * S);
    animGroup.add(dRing);
  }
  dRingGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_melodica_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A440 TUNED · FREE-REED', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('melodica_rear_badge', upperDeck, matRearSpec, [0.11 * S, 0.016 * S], {
    face: '-z',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Articulated Hinged Sheet-Music Rest (lid_pivot — Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.0048 * S, -0.014 * S],
    [0.0048 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`melodica_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.restW * 0.34, L.hingeY - 0.002 * S, L.hingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const restPanelGeo = makeRecessedPanel(L.restW, L.restThick, L.restD, 0.012 * S, 0.003 * S, 0.002 * S, { upAxis: '+y' });
  const restPanel = markNamedPart(makeMesh('melodica_music_rest', restPanelGeo, matLower));
  restPanel.position.set(0, L.restThick * 0.5 + 0.002 * S, L.restD * 0.5 + 0.002 * S);
  lidOffset.add(restPanel);
  restPanelGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.004 * S, 0.010 * S, 0.0015 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`melodica_page_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matMetal);
    clip.position.set(sx * L.restW * 0.32, L.restThick + 0.004 * S, L.restD * 0.85);
    lidOffset.add(clip);
  }
  clipGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.restThick + 0.003 * S, L.restD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.keyBaseY + 0.022 * S, 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.016 * S, intakeY, intakeZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_melodica_body',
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