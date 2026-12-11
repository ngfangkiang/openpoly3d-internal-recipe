// Asset: glockenspiel | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert Glockenspiel on ergonomic trestle stand with hinged hollow resonance case, 22-bar chromatic deck, mallets, and optional resonator tubes + damper pedal.

export const meta = {
  id: 'glockenspiel',
  name: 'Concert Glockenspiel',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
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
  affordances: ['musical_instrument', 'openable_case', 'stage_equipment', 'customizable_colorway'],
  sceneTags: ['glockenspiel', 'percussion', 'music', 'stage', 'orchestra', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Playing deck center at ergonomic percussion height',
    interior_socket: 'Inside open tone-bar tray for mallets, sheet cards, or stage VFX cues',
    top_stack: 'Top center of closed travel lid for stacking small stage props or music folders'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concert_walnut',
      options: ['concert_walnut', 'studio_ebony', 'orchestra_maple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.74,
      max: 1.12,
      step: 0.06
    },
    hasResonatorTubes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Concert Walnut Glockenspiel',
      values: { colorway: 'concert_walnut', accentColor: '', widthSpan: 0.92, hasResonatorTubes: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Case',
      values: { colorway: 'orchestra_maple', accentColor: '', widthSpan: 0.74, hasResonatorTubes: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Stage Concert Rig',
      values: { colorway: 'studio_ebony', accentColor: '', widthSpan: 1.12, hasResonatorTubes: true, openAmount: 1.0, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Stage Night Performance',
      values: { colorway: 'studio_ebony', accentColor: '#00E5FF', widthSpan: 0.98, hasResonatorTubes: true, openAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Maple Practice Stand',
      values: { colorway: 'orchestra_maple', accentColor: '#FF9E2C', widthSpan: 0.86, hasResonatorTubes: false, openAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orchestra_music_stand',
    'stage_percussion_stool',
    'concert_snare_drum',
    'acoustic_grand_piano'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concert_walnut', 'studio_ebony', 'orchestra_maple'], 'concert_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.74, 1.12, 0.92);
  const hasResonatorTubes = options.hasResonatorTubes !== undefined ? Boolean(options.hasResonatorTubes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasResonatorTubes, openAmount, nightMode, scale: S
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
    concert_walnut: {
      wood: '#724628',
      felt: '#9E2B38',
      frame: '#2C323C',
      steel: '#DCE5F0',
      brass: '#D8A64A',
      rubber: '#24282E',
      mallet: '#F2C14E',
      glow: '#FF9E2C'
    },
    studio_ebony: {
      wood: '#2D313A',
      felt: '#234C82',
      frame: '#1F232B',
      steel: '#D4DFEC',
      brass: '#C6D1DE',
      rubber: '#1C1F24',
      mallet: '#FF5E5B',
      glow: '#00E5FF'
    },
    orchestra_maple: {
      wood: '#C89B65',
      felt: '#2D6648',
      frame: '#3B424E',
      steel: '#E3ECF5',
      brass: '#DFAF52',
      rubber: '#2B2F36',
      mallet: '#3FB950',
      glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.concert_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const caseW = widthSpan * S;
  const caseD = 0.50 * S;
  const caseH = 0.124 * S;
  const wallT = 0.034 * S;
  const deckY = 0.78 * S;
  const caseBotY = deckY - caseH;
  const lidH = 0.068 * S;
  const lidHingeY = deckY;
  const lidHingeZ = -caseD * 0.5 + 0.012 * S;
  const legInsetX = 0.088 * S;
  const legInsetZ = 0.078 * S;
  const legH = caseBotY + 0.016 * S;
  const stretcherY = 0.16 * S;
  const cavityFloorY = caseBotY + caseH * 0.34;
  const innerW = caseW - wallT * 2.2;
  const innerD = caseD - wallT * 2.2;

  const L = strictLayout({
    S,
    caseW,
    caseD,
    caseH,
    wallT,
    deckY,
    caseBotY,
    lidH,
    lidHingeY,
    lidHingeZ,
    legInsetX,
    legInsetZ,
    legH,
    stretcherY,
    cavityFloorY,
    innerW,
    innerD,
    smoothness: roleProfile.smoothness || 2.45,
    hasResonatorTubes
  });

  const matWood = makeMat('mat_glock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.70,
    metalness: 0.03
  });
  const matFelt = makeMat('mat_glock_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_glock_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.40,
    metalness: 0.44,
    hdrMetalness: 0.76
  });
  const matSteel = makeMat('mat_glock_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_glock_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_glock_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMalletHead = makeMat('mat_glock_mallet_head', 'primary_surface', {
    color: pal.mallet,
    roughness: 0.14,
    metalness: 0.12
  });
  const matGlow = makeMat('mat_glock_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concert_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_glock_wood) matByName.mat_glock_wood.color.set(p.wood);
    if (matByName.mat_glock_felt) matByName.mat_glock_felt.color.set(p.felt);
    if (matByName.mat_glock_frame) matByName.mat_glock_frame.color.set(p.frame);
    if (matByName.mat_glock_steel) matByName.mat_glock_steel.color.set(p.steel);
    if (matByName.mat_glock_brass) matByName.mat_glock_brass.color.set(p.brass);
    if (matByName.mat_glock_rubber) matByName.mat_glock_rubber.color.set(p.rubber);
    if (matByName.mat_glock_mallet_head) matByName.mat_glock_mallet_head.color.set(p.mallet);
    if (matByName.mat_glock_glow) {
      matByName.mat_glock_glow.color.set(g);
      setDayEmissive(matByName.mat_glock_glow, g, 0.18);
      setNightEmissive(matByName.mat_glock_glow, g, 1.45);
    }
  });

  // 1. Hollow Upward-Opening Concert Case Base
  const caseBaseGeo = makeRecessedPanel(L.caseW, L.caseH, L.caseD, L.wallT, L.caseH * 0.68, 0.012 * S, { upAxis: '+y' });
  const caseBase = markNamedPart(makeMesh('glock_case_base', caseBaseGeo, matWood));
  caseBase.position.set(0, L.caseBotY + L.caseH * 0.5, 0);
  animGroup.add(caseBase);
  caseBaseGeo.dispose();

  const feltBedGeo = makeRoundedBox(L.innerW, 0.014 * S, L.innerD, 0.004 * S, 1, 2.5);
  const feltBed = markNamedPart(makeMesh('glock_felt_bed', feltBedGeo, matFelt));
  feltBed.position.set(0, L.cavityFloorY + 0.007 * S, 0);
  animGroup.add(feltBed);
  feltBedGeo.dispose();

  // Case Hardware: Corner Protectors, Front Draw-Latches, Rear Hinges, Side Handles
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.caseH + 0.008 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`glock_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.caseW * 0.5 - 0.010 * S), L.caseBotY + L.caseH * 0.5, sz * (L.caseD * 0.5 - 0.010 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`glock_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.caseW * 0.5 - 0.012 * S), L.caseBotY + L.caseH * 0.78, sz * (L.caseD * 0.5 + 0.009 * S));
      animGroup.add(rivet);
    }

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const latch = markNamedPart(makeMesh(`glock_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matBrass));
    latch.position.set(sx * (L.caseW * 0.30), L.deckY - 0.030 * S, L.caseD * 0.5 + 0.007 * S);
    animGroup.add(latch);
    latchGeo.dispose();

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.6));
    const hinge = makeMesh(`glock_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hinge.position.set(sx * (L.caseW * 0.31), L.deckY - 0.006 * S, -L.caseD * 0.5 - 0.006 * S);
    animGroup.add(hinge);
    hingeGeo.dispose();

    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.14 * S, 0.004 * S, 1, 2.6));
    const handlePlate = makeMesh(`glock_handle_plate_${sx > 0 ? 'l' : 'r'}`, handlePlateGeo, matBrass);
    handlePlate.position.set(sx * (L.caseW * 0.5 + 0.005 * S), L.caseBotY + L.caseH * 0.50, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const bailPts = [
      [sx * (L.caseW * 0.5 + 0.008 * S), L.caseBotY + L.caseH * 0.52, -0.052 * S],
      [sx * (L.caseW * 0.5 + 0.034 * S), L.caseBotY + L.caseH * 0.44, -0.046 * S],
      [sx * (L.caseW * 0.5 + 0.034 * S), L.caseBotY + L.caseH * 0.44, 0.046 * S],
      [sx * (L.caseW * 0.5 + 0.008 * S), L.caseBotY + L.caseH * 0.52, 0.052 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, 14, 6);
    const bail = makeMesh(`glock_handle_bail_${sx > 0 ? 'l' : 'r'}`, bailGeo, matFrame);
    animGroup.add(bail);
    bailGeo.dispose();
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front Brass Nameplate + Decal (+Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const plaque = markNamedPart(makeMesh('glock_front_plaque', plaqueGeo, matBrass));
  mountOnBounds(plaque, caseBase, '+z', 0.002 * S, [0, -0.006 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_glock_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5D576';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONCERT GLOCKENSPIEL', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#C9A44C';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('C5 - A6  ·  442 Hz', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('glock_front_plaque_decal', plaque, matPlaqueDecal, [0.22 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Acoustic Vent Panel (-Z back_34 polish)
  const rearVentFrameGeo = makeRecessedPanel(L.caseW * 0.44, L.caseH * 0.54, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearVentFrame = markNamedPart(makeMesh('glock_rear_vent_panel', rearVentFrameGeo, matFrame));
  rearVentFrame.position.set(0, L.caseBotY + L.caseH * 0.48, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(rearVentFrame);
  rearVentFrameGeo.dispose();

  const louverGeo = makeRoundedBox(L.caseW * 0.39, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`glock_rear_louver_${li + 1}`, louverGeo, matBrass);
    louver.position.set(0, L.caseBotY + L.caseH * (0.36 + li * 0.12), -L.caseD * 0.5 - 0.008 * S);
    louver.rotation.x = 0.35;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 2. Trapezoidal Felt Damping Rails & 2-Row Chromatic Steel Tone Bars
  const barSpanX = L.innerW * 0.88;
  const natCount = 13;
  const barStepX = barSpanX / natCount;
  const barWidth = barStepX * 0.76;
  const barThick = 0.011 * S;
  const natZCenter = 0.072 * S;
  const accZCenter = -0.092 * S;
  const natBaseY = L.cavityFloorY + 0.040 * S;
  const accBaseY = natBaseY + 0.016 * S;
  const bassLen = L.innerD * 0.48;
  const trebLen = L.innerD * 0.25;

  // Angled trapezoidal wooden + felt support rails (2 under diatonic, 2 under accidentals)
  const railConfigs = [
    { name: 'nat_f', y: natBaseY - 0.013 * S, zBass: natZCenter + bassLen * 0.28, zTreb: natZCenter + trebLen * 0.28 },
    { name: 'nat_b', y: natBaseY - 0.013 * S, zBass: natZCenter - bassLen * 0.28, zTreb: natZCenter - trebLen * 0.28 },
    { name: 'acc_f', y: accBaseY - 0.013 * S, zBass: accZCenter + bassLen * 0.24, zTreb: accZCenter + trebLen * 0.24 },
    { name: 'acc_b', y: accBaseY - 0.013 * S, zBass: accZCenter - bassLen * 0.24, zTreb: accZCenter - trebLen * 0.24 }
  ];
  for (const rc of railConfigs) {
    const x0 = -barSpanX * 0.48;
    const x1 = barSpanX * 0.48;
    makeStrutBetween(`glock_rail_wood_${rc.name}`, [x0, rc.y - 0.011 * S, rc.zBass], [x1, rc.y - 0.011 * S, rc.zTreb], 0.012 * S, matWood, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween(`glock_rail_felt_${rc.name}`, [x0, rc.y, rc.zBass], [x1, rc.y, rc.zTreb], 0.0075 * S, matFelt, { parent: animGroup, embed: 0.006 * S });
  }

  // Front note-label bolster bar (+Z inner rim)
  const bolsterGeo = makeRoundedBox(L.innerW * 0.92, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.5);
  const bolster = markNamedPart(makeMesh('glock_note_bolster', bolsterGeo, matWood));
  bolster.position.set(0, L.cavityFloorY + 0.022 * S, L.innerD * 0.5 - 0.024 * S);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const matNoteStrip = makeCanvasDecal('mat_glock_note_strip', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2016';
    ctx2d.fillRect(0, 0, w, h);
    const notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'A'];
    ctx2d.fillStyle = '#F5D882';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const cellW = w / notes.length;
    for (let i = 0; i < notes.length; i++) {
      ctx2d.fillText(notes[i], cellW * (i + 0.5), h * 0.52, cellW - 6);
    }
  }, { width: 512, height: 48, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('glock_note_strip_decal', bolster, matNoteStrip, [barSpanX, 0.028 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Diatonic Front Row (13 bars, C5 -> A6)
  const pinGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.018 * S, 6);
  for (let i = 0; i < natCount; i++) {
    const t = i / (natCount - 1);
    const bx = -barSpanX * 0.5 + barStepX * (i + 0.5);
    const bLen = bassLen * (1 - t) + trebLen * t;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barWidth, barThick, bLen, 0.0035 * S, 1, 2.6));
    const barMesh = makeMesh(`glock_bar_nat_${i + 1}`, barGeo, matSteel);
    barMesh.position.set(bx, natBaseY, natZCenter);
    animGroup.add(barMesh);
    barGeo.dispose();

    for (const pz of [-1, 1]) {
      const pin = makeMesh(`glock_pin_nat_${i + 1}_${pz > 0 ? 'f' : 'b'}`, pinGeo, matBrass);
      pin.position.set(bx, natBaseY + 0.002 * S, natZCenter + pz * bLen * 0.28);
      animGroup.add(pin);
    }
  }

  // Chromatic Rear Row (9 sharp/flat bars in piano 2-3-2-2 grouping)
  const accSlots = [0, 1, 3, 4, 5, 7, 8, 10, 11];
  for (let ai = 0; ai < accSlots.length; ai++) {
    const slot = accSlots[ai];
    const t = (slot + 0.5) / (natCount - 1);
    const bx = -barSpanX * 0.5 + barStepX * (slot + 1.0);
    const bLen = (bassLen * (1 - t) + trebLen * t) * 0.86;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barWidth * 0.90, barThick, bLen, 0.0035 * S, 1, 2.6));
    const barMesh = makeMesh(`glock_bar_acc_${ai + 1}`, barGeo, matSteel);
    barMesh.position.set(bx, accBaseY, accZCenter);
    animGroup.add(barMesh);
    barGeo.dispose();

    const pin = makeMesh(`glock_pin_acc_${ai + 1}`, pinGeo, matBrass);
    pin.position.set(bx, accBaseY + 0.002 * S, accZCenter - bLen * 0.24);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // Pair of Concert Mallets resting inside the front-right tray clearance
  const malletShaftLen = 0.24 * S;
  const malletShaftGeo = makeLatheProfile([
    [0, 0],
    [0.0042 * S, 0.004 * S],
    [0.0048 * S, malletShaftLen * 0.45],
    [0.0036 * S, malletShaftLen],
    [0, malletShaftLen]
  ], 8);
  const malletHeadGeo = new THREE.SphereGeometry(0.013 * S, 12, 10);
  const malletCollarGeo = new THREE.CylinderGeometry(0.0056 * S, 0.0056 * S, 0.010 * S, 8);
  for (const [mi, mx, mz, ry] of [[1, L.innerW * 0.24, L.innerD * 0.36, 1.48], [2, L.innerW * 0.21, L.innerD * 0.29, 1.62]]) {
    const mGroup = new THREE.Group();
    mGroup.name = `glock_mallet_${mi}`;
    mGroup.position.set(mx, natBaseY + 0.016 * S, mz);
    mGroup.rotation.set(0, ry, -Math.PI * 0.5);
    const shaft = makeMesh(`glock_mallet_shaft_${mi}`, malletShaftGeo, matWood);
    const head = makeMesh(`glock_mallet_head_${mi}`, malletHeadGeo, matMalletHead);
    head.position.set(0, malletShaftLen + 0.008 * S, 0);
    const collar = makeMesh(`glock_mallet_collar_${mi}`, malletCollarGeo, matBrass);
    collar.position.set(0, malletShaftLen - 0.004 * S, 0);
    mGroup.add(shaft, head, collar);
    animGroup.add(mGroup);
  }
  malletShaftGeo.dispose();
  malletHeadGeo.dispose();
  malletCollarGeo.dispose();

  // 3. Hinged Hollow Concert Case Lid (lid_pivot stays strictly zeroed)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidCenterZ = L.caseD * 0.5 - 0.012 * S;
  const lidShellGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH * 0.72, 0.012 * S, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('glock_case_lid', lidShellGeo, matWood));
  lidShell.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidLiningGeo = makeRoundedBox(L.innerW * 0.96, 0.010 * S, L.innerD * 0.94, 0.003 * S, 1, 2.5);
  const lidLining = makeMesh('glock_lid_lining', lidLiningGeo, matFelt);
  lidLining.position.set(0, L.lidH - 0.022 * S, lidCenterZ);
  lidOffset.add(lidLining);
  lidLiningGeo.dispose();

  const lidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.88, 0.008 * S, L.caseD * 0.80, 0.003 * S, 1, 2.6));
  const lidTrim = makeMesh('glock_lid_top_inlay', lidTrimGeo, matBrass);
  lidTrim.position.set(0, L.lidH + 0.003 * S, lidCenterZ);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  // Stage Cue LED Light Bar mounted inside upper lid lip (glows in nightMode)
  const ledHousingGeo = makeRoundedBox(L.innerW * 0.76, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  const ledHousing = makeMesh('glock_lid_led_housing', ledHousingGeo, matFrame);
  ledHousing.position.set(0, L.lidH * 0.42, L.caseD - 0.056 * S);
  const ledStripGeo = makeRoundedBox(L.innerW * 0.70, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('glock_lid_led_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.lidH * 0.40, L.caseD - 0.064 * S);
  lidOffset.add(ledHousing, ledStrip);
  ledHousingGeo.dispose();
  ledStripGeo.dispose();

  // Lid Latch Catches & Lid Corner Caps
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.lidH + 0.006 * S, 0.036 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lc = makeMesh(`glock_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lc.position.set(sx * (L.caseW * 0.5 - 0.010 * S), L.lidH * 0.5, lidCenterZ + sz * (L.caseD * 0.5 - 0.010 * S));
      lidOffset.add(lc);
    }
    const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const lCatch = makeMesh(`glock_lid_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matBrass);
    lCatch.position.set(sx * (L.caseW * 0.30), 0.016 * S, L.caseD - 0.005 * S);
    lidOffset.add(lCatch);
    catchGeo.dispose();
  }
  lidCornerGeo.dispose();

  // 4. Concert Trestle Stand (4 Turned Legs + Continuous Under-Case Apron + H-Frame Stretchers)
  const underRailY = L.caseBotY - 0.014 * S;
  for (const sx of [-1, 1]) {
    const lx = sx * (L.caseW * 0.5 - L.legInsetX);
    makeStrutBetween(`glock_upper_apron_side_${sx > 0 ? 'l' : 'r'}`, [lx, underRailY, -L.caseD * 0.5 + L.legInsetZ], [lx, underRailY, L.caseD * 0.5 - L.legInsetZ], 0.016 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween(`glock_lower_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [lx, L.stretcherY, -L.caseD * 0.5 + L.legInsetZ], [lx, L.stretcherY, L.caseD * 0.5 - L.legInsetZ], 0.014 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
  }
  for (const sz of [-1, 1]) {
    const lz = sz * (L.caseD * 0.5 - L.legInsetZ);
    makeStrutBetween(`glock_upper_apron_cross_${sz > 0 ? 'f' : 'b'}`, [-L.caseW * 0.5 + L.legInsetX, underRailY, lz], [L.caseW * 0.5 - L.legInsetX, underRailY, lz], 0.016 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
  }
  makeStrutBetween('glock_center_tie_bar', [-L.caseW * 0.5 + L.legInsetX, L.stretcherY, 0], [L.caseW * 0.5 - L.legInsetX, L.stretcherY, 0], 0.015 * S, matFrame, { parent: animGroup, embed: 0.014 * S });

  const legGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.020 * S, 0.032 * S],
    [0.016 * S, 0.040 * S],
    [0.023 * S, L.legH * 0.55],
    [0.027 * S, L.legH],
    [0, L.legH]
  ], 10);
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.028 * S],
    [0.018 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, 0.032 * S],
    [0.020 * S, 0.032 * S],
    [0.020 * S, 0.070 * S],
    [0, 0.070 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * (L.caseW * 0.5 - L.legInsetX);
      const lz = sz * (L.caseD * 0.5 - L.legInsetZ);
      const leg = markNamedPart(makeMesh(`glock_stand_leg_${tag}`, legGeo, matFrame));
      leg.position.set(lx, 0, lz);
      const foot = makeMesh(`glock_stand_foot_${tag}`, footGeo, matRubber);
      foot.position.set(lx, 0, lz);
      const collar = makeMesh(`glock_stand_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(lx, 0, lz);
      animGroup.add(leg, foot, collar);
    }
  }
  legGeo.dispose();
  footGeo.dispose();
  collarGeo.dispose();

  // 5. Optional Graded Acoustic Resonator Tubes & Sustain Damper Pedal
  if (L.hasResonatorTubes) {
    const tubeCount = 9;
    const tubeSpanX = L.caseW * 0.70;
    const tubeStepX = tubeSpanX / tubeCount;
    const rTube = Math.min(0.019 * S, tubeStepX * 0.36);
    const tubeTopY = L.caseBotY + 0.008 * S;
    const maxTubeLen = 0.27 * S;
    const minTubeLen = 0.11 * S;

    for (let ti = 0; ti < tubeCount; ti++) {
      const t = ti / (tubeCount - 1);
      const tx = -tubeSpanX * 0.5 + tubeStepX * (ti + 0.5);
      const tLen = maxTubeLen * (1 - t) + minTubeLen * t;
      const tubeGeo = makeLatheProfile([
        [0, 0],
        [rTube * 0.84, 0.006 * S],
        [rTube, 0.022 * S],
        [rTube, tLen],
        [0, tLen]
      ], 10);
      const tube = makeMesh(`glock_resonator_${ti + 1}`, tubeGeo, matBrass);
      tube.position.set(tx, tubeTopY - tLen, 0.02 * S);
      animGroup.add(tube);
      tubeGeo.dispose();
    }

    // Diagonal resonator stabilizer bar
    makeStrutBetween(
      'glock_resonator_brace',
      [-tubeSpanX * 0.48, tubeTopY - maxTubeLen * 0.72, 0.02 * S],
      [tubeSpanX * 0.48, tubeTopY - minTubeLen * 0.72, 0.02 * S],
      0.008 * S,
      matFrame,
      { parent: animGroup, embed: 0.012 * S }
    );

    // Sustain Damper Pedal + Vertical Brass Linkage Rod
    const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.stretcherY, 0], {
      role: 'damper_pedal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 18] }
    }));
    const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.16 * S, 0.005 * S, 1, 2.6));
    const pedalArm = markNamedPart(makeMesh('glock_damper_pedal', pedalArmGeo, matBrass));
    pedalArm.position.set(0, -0.010 * S, 0.08 * S);
    const pedalPadGeo = makeRoundedBox(0.062 * S, 0.010 * S, 0.068 * S, 0.004 * S, 1, 2.4);
    const pedalPad = makeMesh('glock_damper_pedal_pad', pedalPadGeo, matRubber);
    pedalPad.position.set(0, 0.002 * S, 0.128 * S);
    pedalPivot.add(pedalArm, pedalPad);
    pedalArmGeo.dispose();
    pedalPadGeo.dispose();

    makeStrutBetween('glock_damper_rod', [0, L.stretcherY, -0.008 * S], [0, L.caseBotY + 0.012 * S, -0.008 * S], 0.006 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, natBaseY + 0.020 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_glockenspiel_main',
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