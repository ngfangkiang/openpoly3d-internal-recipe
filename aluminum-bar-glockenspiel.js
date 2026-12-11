// Asset: aluminum_bar_glockenspiel | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Concert 22-bar chromatic aluminum glockenspiel in a hollow hinged resonator case with optional stage stand.

export const meta = {
  id: 'aluminum_bar_glockenspiel',
  name: 'Aluminum Bar Glockenspiel',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_instrument', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'glockenspiel', 'percussion', 'instrument', 'aluminum', 'concert'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Playing deck center over the aluminum bar bed for sheet music clips or small accessories',
    interior_socket: 'Inside the resonator cavity beside the treble bars for storing spare mallets or tuning forks',
    top_stack: 'Top outer face of the carrying case lid when closed for stacking sheet music or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'concert_ebony',
      options: ['concert_ebony', 'walnut_studio', 'school_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.04,
      step: 0.06
    },
    hasConcertStand: {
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
      label: 'Concert Stage Glockenspiel',
      values: { colorway: 'concert_ebony', accentColor: '', caseWidth: 0.86, hasConcertStand: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Classroom Tabletop Kit',
      values: { colorway: 'school_cobalt', accentColor: '', caseWidth: 0.68, hasConcertStand: false, openAmount: 0.70, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Studio Orchestra',
      values: { colorway: 'walnut_studio', accentColor: '', caseWidth: 1.04, hasConcertStand: true, openAmount: 0.95, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Stage Spotlight Session',
      values: { colorway: 'concert_ebony', accentColor: '#00E5FF', caseWidth: 0.92, hasConcertStand: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Closed Walnut Travel Case',
      values: { colorway: 'walnut_studio', accentColor: '#FF9E2C', caseWidth: 0.80, hasConcertStand: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orchestra_music_stand',
    'acoustic_stage_metronome',
    'percussion_mallet_rack',
    'concert_snare_drum_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['concert_ebony', 'walnut_studio', 'school_cobalt'], 'concert_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.68, 1.04, 0.86);
  const hasConcertStand = options.hasConcertStand !== undefined ? Boolean(options.hasConcertStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasConcertStand, openAmount, nightMode, scale: scaleVal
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
    concert_ebony: {
      caseCol: '#2B3038', felt: '#8C2332', aluminum: '#DCE4EC',
      brass: '#D4A24C', stand: '#323842', beater: '#D93B4B', glow: '#FFF2C2'
    },
    walnut_studio: {
      caseCol: '#7B4F2C', felt: '#2E5B47', aluminum: '#E4EAF0',
      brass: '#DFB054', stand: '#2C313A', beater: '#E09A2B', glow: '#FF9E2C'
    },
    school_cobalt: {
      caseCol: '#2B5EA8', felt: '#263448', aluminum: '#D8E2EC',
      brass: '#C8B064', stand: '#3E4652', beater: '#F0C432', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.concert_ebony;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = 0.42 * S;
  const caseH = 0.088 * S;
  const lidH = 0.068 * S;
  const wallT = 0.024 * S;
  const footH = 0.018 * S;
  const deckBaseY = hasConcertStand ? 0.72 * S : footH;
  const lidHingeY = deckBaseY + caseH;
  const lidHingeZ = -caseD * 0.5;
  const innerW = caseW - wallT * 2;
  const innerD = caseD - wallT * 2;
  const cavityFloorY = deckBaseY + caseH * 0.26;
  const rPin = 0.0042 * S;
  const rShaft = 0.0048 * S;
  const rBeater = 0.0145 * S;
  const rCol = 0.020 * S;
  const rFoot = 0.022 * S;

  const L = strictLayout({
    S, caseW, caseD, caseH, lidH, wallT, footH, deckBaseY, lidHingeY, lidHingeZ,
    innerW, innerD, cavityFloorY, rPin, rShaft, rBeater, rCol, rFoot,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matCase = makeMat('mat_glock_case', 'wood_natural', {
    color: pal.caseCol, roughness: 0.68, metalness: 0.03,
    microKind: colorway === 'walnut_studio' ? 'wood' : 'leather'
  });
  const matFelt = makeMat('mat_glock_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_glock_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matAluminum = makeMat('mat_glock_aluminum', 'metal_hardware', {
    color: pal.aluminum, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matBrass = makeMat('mat_glock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStand = makeMat('mat_glock_stand', 'metal_hardware', {
    color: pal.stand, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBirch = makeMat('mat_glock_birch', 'wood_natural', {
    color: '#D8B788', roughness: 0.64, metalness: 0.02, microKind: 'wood'
  });
  const matBeater = makeMat('mat_glock_beater', 'secondary_trim', {
    color: pal.beater, roughness: 0.14, metalness: 0.12
  });
  const matGlow = makeMat('mat_glock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.concert_ebony;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_glock_case) matByName.mat_glock_case.color.set(p.caseCol);
    if (matByName.mat_glock_felt) matByName.mat_glock_felt.color.set(p.felt);
    if (matByName.mat_glock_aluminum) matByName.mat_glock_aluminum.color.set(p.aluminum);
    if (matByName.mat_glock_brass) matByName.mat_glock_brass.color.set(p.brass);
    if (matByName.mat_glock_stand) matByName.mat_glock_stand.color.set(p.stand);
    if (matByName.mat_glock_beater) matByName.mat_glock_beater.color.set(p.beater);
    if (matByName.mat_glock_glow) {
      matByName.mat_glock_glow.color.set(gHex);
      setDayEmissive(matByName.mat_glock_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_glock_glow, gHex, 1.45);
    }
  });

  // 1. Hollow Resonator Case Base
  const baseGeo = makeRecessedPanel(L.caseW, L.caseH, L.caseD, L.wallT, L.caseH * 0.74, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('glock_case_base', baseGeo, matCase));
  baseMesh.position.set(0, L.deckBaseY + L.caseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Acoustic felt liner inside cavity
  const linerGeo = makeRoundedBox(L.innerW - 0.008 * S, 0.008 * S, L.innerD - 0.008 * S, 0.003 * S, 1, 2.5);
  const linerMesh = markNamedPart(makeMesh('glock_felt_liner', linerGeo, matFelt));
  linerMesh.position.set(0, L.cavityFloorY + 0.004 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 4 Corner Metal Bumpers & Tabletop Rubber Feet
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.caseH + 0.006 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const caseFootGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.88, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`glock_corner_bumper_${tag}`, bumperGeo, matBrass);
      bumper.position.set(sx * (L.caseW * 0.5 - 0.010 * S), L.deckBaseY + L.caseH * 0.5, sz * (L.caseD * 0.5 - 0.010 * S));
      animGroup.add(bumper);

      const cFoot = makeMesh(`glock_case_foot_${tag}`, caseFootGeo, matRubber);
      cFoot.position.set(sx * (L.caseW * 0.5 - 0.055 * S), L.deckBaseY - L.footH + 0.002 * S, sz * (L.caseD * 0.5 - 0.055 * S));
      animGroup.add(cFoot);
    }
  }
  bumperGeo.dispose();
  caseFootGeo.dispose();

  // Front Carrying Handle & Twin Brass Toggle Latches (+Z)
  const handlePts = [
    [-0.075 * S, 0, 0],
    [-0.068 * S, 0, 0.036 * S],
    [0, 0, 0.042 * S],
    [0.068 * S, 0, 0.036 * S],
    [0.075 * S, 0, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 14, 8, { profile: 'strap', aspect: 0.72, normalHint: [0, 1, 0] });
  const handleMesh = markNamedPart(makeMesh('glock_front_handle', handleGeo, matRubber));
  handleMesh.position.set(0, L.deckBaseY + L.caseH * 0.48, L.caseD * 0.5 - 0.004 * S);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const latch = makeMesh(`glock_front_latch_${tag}`, latchGeo, matBrass);
    latch.position.set(sgn * (L.caseW * 0.30), L.deckBaseY + L.caseH * 0.66, L.caseD * 0.5 + 0.006 * S);
    animGroup.add(latch);

    const hinge = makeMesh(`glock_rear_hinge_${tag}`, hingeGeo, matBrass);
    hinge.position.set(sgn * (L.caseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(hinge);
  }
  latchGeo.dispose();
  hingeGeo.dispose();

  // Rear Acoustic Vent & Brass Serial Badge (-Z detail for Back 3/4)
  const rearVentGeo = makeRecessedPanel(L.caseW * 0.34, L.caseH * 0.52, 0.016 * S, 0.009 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('glock_rear_serial_bezel', rearVentGeo, matStand));
  rearVent.position.set(0, L.deckBaseY + L.caseH * 0.48, -L.caseD * 0.5 - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const matRearBadge = makeCanvasDecal('mat_glock_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24201A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONCERT GLOCKENSPIEL', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('A=442Hz · AL-7075 SERIES', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.42 });
  mountSurfaceDecal('glock_rear_badge_decal', rearVent, matRearBadge, [L.caseW * 0.28, L.caseH * 0.34], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Trapezoidal Felt Mounting Rails & Double-Row Chromatic Aluminum Tone Bars
  const natCount = 13;
  const barSpanW = L.innerW - 0.068 * S;
  const natStepX = barSpanW / natCount;
  const natBarW = natStepX * 0.76;
  const barThick = 0.011 * S;
  const natStartX = -barSpanW * 0.5 + natStepX * 0.5;
  const natCenterZ = 0.062 * S;
  const accCenterZ = -0.088 * S;

  // Tapered support rails under natural and accidental rows
  const railSpan = barSpanW + 0.014 * S;
  const railBaseY = L.cavityFloorY + 0.014 * S;
  const railNatFront = makeStrutBetween('glock_rail_nat_f',
    [-railSpan * 0.5, railBaseY, natCenterZ + 0.056 * S],
    [railSpan * 0.5, railBaseY, natCenterZ + 0.026 * S],
    0.0085 * S, matFelt, { parent: animGroup, embed: 0.004 * S });
  const railNatBack = makeStrutBetween('glock_rail_nat_b',
    [-railSpan * 0.5, railBaseY, natCenterZ - 0.056 * S],
    [railSpan * 0.5, railBaseY, natCenterZ - 0.026 * S],
    0.0085 * S, matFelt, { parent: animGroup, embed: 0.004 * S });
  const railAccFront = makeStrutBetween('glock_rail_acc_f',
    [-railSpan * 0.46, railBaseY + 0.015 * S, accCenterZ + 0.044 * S],
    [railSpan * 0.46, railBaseY + 0.015 * S, accCenterZ + 0.020 * S],
    0.008 * S, matFelt, { parent: animGroup, embed: 0.004 * S });
  const railAccBack = makeStrutBetween('glock_rail_acc_b',
    [-railSpan * 0.46, railBaseY + 0.015 * S, accCenterZ - 0.044 * S],
    [railSpan * 0.46, railBaseY + 0.015 * S, accCenterZ - 0.020 * S],
    0.008 * S, matFelt, { parent: animGroup, embed: 0.004 * S });
  markNamedPart(railNatFront);
  markNamedPart(railNatBack);
  markNamedPart(railAccFront);
  markNamedPart(railAccBack);

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin * 1.15, 0.012 * S, 6);
  const grommetGeo = new THREE.CylinderGeometry(L.rPin * 1.75, L.rPin * 1.75, 0.005 * S, 6);
  const natBarY = railBaseY + 0.0085 * S + barThick * 0.5;
  const accBarY = railBaseY + 0.0235 * S + barThick * 0.5;

  // Lower Row: 13 Natural Aluminum Bars (C5 -> A6)
  for (let i = 0; i < natCount; i++) {
    const t = i / (natCount - 1);
    const bx = natStartX + i * natStepX;
    const bLen = (0.175 - t * 0.078) * S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(natBarW, barThick, bLen, 0.0032 * S, 1, 2.4));
    const bar = makeMesh(`glock_bar_nat_${i + 1}`, barGeo, matAluminum);
    if (i === 0 || i === natCount - 1) markNamedPart(bar);
    bar.position.set(bx, natBarY, natCenterZ);
    animGroup.add(bar);
    barGeo.dispose();

    const pinOffZ = bLen * 0.30;
    for (const pzSgn of [-1, 1]) {
      const pin = makeMesh(`glock_pin_nat_${i + 1}_${pzSgn > 0 ? 'f' : 'b'}`, pinGeo, matBrass, false);
      pin.position.set(bx, natBarY + barThick * 0.38, natCenterZ + pzSgn * pinOffZ);
      const grom = makeMesh(`glock_grom_nat_${i + 1}_${pzSgn > 0 ? 'f' : 'b'}`, grommetGeo, matRubber, false);
      grom.position.set(bx, natBarY - barThick * 0.45, natCenterZ + pzSgn * pinOffZ);
      animGroup.add(pin, grom);
    }
  }

  // Upper Row: 9 Chromatic Accidental Aluminum Bars (2-3-2-2 keyboard grouping)
  const accIndices = [0, 1, 3, 4, 5, 7, 8, 10, 11];
  const accBarW = natBarW * 0.90;
  for (let idx = 0; idx < accIndices.length; idx++) {
    const slot = accIndices[idx];
    const t = slot / (natCount - 1);
    const bx = natStartX + (slot + 0.5) * natStepX;
    const bLen = (0.142 - t * 0.060) * S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(accBarW, barThick, bLen, 0.0030 * S, 1, 2.4));
    const bar = makeMesh(`glock_bar_acc_${idx + 1}`, barGeo, matAluminum);
    if (idx === 0) markNamedPart(bar);
    bar.position.set(bx, accBarY, accCenterZ);
    animGroup.add(bar);
    barGeo.dispose();

    const pinOffZ = bLen * 0.28;
    for (const pzSgn of [-1, 1]) {
      const pin = makeMesh(`glock_pin_acc_${idx + 1}_${pzSgn > 0 ? 'f' : 'b'}`, pinGeo, matBrass, false);
      pin.position.set(bx, accBarY + barThick * 0.38, accCenterZ + pzSgn * pinOffZ);
      animGroup.add(pin);
    }
  }
  pinGeo.dispose();
  grommetGeo.dispose();

  // Engraved Note-Label Strip along Front Inner Lip
  const noteRailGeo = makeRoundedBox(barSpanW, 0.008 * S, 0.022 * S, 0.002 * S, 1, 2.5);
  const noteRail = markNamedPart(makeMesh('glock_note_strip_rail', noteRailGeo, matStand));
  noteRail.position.set(0, L.cavityFloorY + 0.014 * S, L.innerD * 0.5 - 0.016 * S);
  animGroup.add(noteRail);
  noteRailGeo.dispose();

  const matNoteStrip = makeCanvasDecal('mat_glock_note_strip', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    const notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'A'];
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const step = w / notes.length;
    for (let i = 0; i < notes.length; i++) {
      ctx2d.fillText(notes[i], step * (i + 0.5), h * 0.54, step * 0.85);
    }
  }, { width: 512, height: 48, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('glock_note_strip_decal', noteRail, matNoteStrip, [barSpanW * 0.96, 0.018 * S], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 3. Twin Sculpted Percussion Mallets resting neatly on Front-Right Felt Tray
  const malletLen = Math.min(0.24 * S, L.innerW * 0.36);
  const shaftGeo = makeLatheProfile([[0, 0], [L.rShaft * 0.85, 0], [L.rShaft, malletLen * 0.88], [L.rShaft * 0.72, malletLen], [0, malletLen]], 8);
  const beaterGeo = new THREE.SphereGeometry(L.rBeater, 12, 10);
  const malletBaseY = L.cavityFloorY + 0.022 * S;
  const malletBaseZ = L.innerD * 0.5 - 0.044 * S;

  for (const [mIdx, mzOff, rotY] of [[1, 0, -0.05], [2, -0.024 * S, 0.04]]) {
    const mGroup = makeOffsetGroup(animGroup, `glock_mallet_${mIdx}_grp`, {
      pos: [L.innerW * 0.24, malletBaseY, malletBaseZ + mzOff],
      rot: [0, rotY, 0]
    });
    const shaft = makeMesh(`glock_mallet_shaft_${mIdx}`, shaftGeo, matBirch);
    shaft.rotation.z = -Math.PI * 0.5;
    shaft.position.set(-malletLen * 0.5, 0, 0);
    const head = makeMesh(`glock_mallet_head_${mIdx}`, beaterGeo, matBeater);
    head.position.set(malletLen * 0.5, 0, 0);
    if (mIdx === 1) markNamedPart(head);
    mGroup.add(shaft, head);
  }
  shaftGeo.dispose();
  beaterGeo.dispose();

  // 4. Optional Concert Stage Stand (hasConcertStand structure knob)
  if (hasConcertStand) {
    const colTopY = L.deckBaseY + 0.012 * S;
    const hubY = 0.24 * S;
    const colGeo = makeLatheProfile([
      [0, hubY - 0.02 * S],
      [L.rCol * 1.15, hubY - 0.02 * S],
      [L.rCol * 1.15, 0.48 * S],
      [L.rCol * 0.86, 0.48 * S],
      [L.rCol * 0.86, colTopY],
      [0, colTopY]
    ], 12);
    const colMesh = markNamedPart(makeMesh('glock_stand_column', colGeo, matStand));
    animGroup.add(colMesh);
    colGeo.dispose();

    const collarGeo = makeLatheProfile([
      [L.rCol * 0.90, 0], [L.rCol * 1.55, 0.008 * S], [L.rCol * 1.55, 0.042 * S], [L.rCol * 0.90, 0.050 * S]
    ], 12);
    const collar = makeMesh('glock_stand_lock_collar', collarGeo, matBrass);
    collar.position.set(0, 0.455 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    // Upper Cradle Beam + 2 Longitudinal Support Rails embedded into case underside
    const cradleW = L.caseW * 0.62;
    const cradleY = L.deckBaseY - 0.014 * S;
    const cradleBar = markNamedPart(makeMesh('glock_stand_cradle_beam',
      bakeConvexEdgeHighlight(makeRoundedBox(cradleW, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.6)), matStand));
    cradleBar.position.set(0, cradleY, 0);
    animGroup.add(cradleBar);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, L.caseD * 0.78, 0.005 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const sRail = makeMesh(`glock_stand_rail_${sgn > 0 ? 'r' : 'l'}`, railGeo, matStand);
      sRail.position.set(sgn * (cradleW * 0.46), L.deckBaseY - 0.006 * S, 0);
      animGroup.add(sRail);
    }
    railGeo.dispose();

    // 4 Splayed Steel Legs + Rubberized Stage Feet contacting y = 0
    const legFootGeo = makeLatheProfile([[0, 0], [L.rFoot * 1.15, 0], [L.rFoot * 0.92, 0.026 * S], [0, 0.026 * S]], 10);
    const footSpreadX = L.caseW * 0.34;
    const footSpreadZ = L.caseD * 0.56;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
        const fx = sx * footSpreadX;
        const fz = sz * footSpreadZ;
        makeStrutBetween(`glock_stand_leg_${tag}`,
          [0, hubY, 0], [fx, 0.016 * S, fz],
          0.013 * S, matStand, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`glock_stand_brace_${tag}`,
          [0, 0.38 * S, 0], [fx * 0.56, 0.14 * S, fz * 0.56],
          0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        const foot = makeMesh(`glock_stand_foot_${tag}`, legFootGeo, matRubber);
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
      }
    }
    legFootGeo.dispose();
  }

  // 5. Hinged Protective Carrying Case Lid (Zeroed lid_pivot + offset sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.60, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH * 0.72, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('glock_case_lid', lidGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Inner Acoustic Foam Lining
  const lidPadGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.010 * S, L.innerD - 0.014 * S, 0.004 * S, 1, 2.5);
  const lidPad = makeMesh('glock_lid_foam_pad', lidPadGeo, matFelt);
  lidPad.position.set(0, L.lidH * 0.78, L.caseD * 0.5);
  lidOffset.add(lidPad);
  lidPadGeo.dispose();

  // Integrated Stage LED Light Bar inside Front Rim of Lid (localized <= 10% emissive)
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.62, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5));
  const ledHousing = markNamedPart(makeMesh('glock_lid_led_housing', ledHousingGeo, matStand));
  ledHousing.position.set(0, L.lidH * 0.42, L.caseD - L.wallT - 0.018 * S);
  const ledStripGeo = makeRoundedBox(L.innerW * 0.56, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  const ledStrip = makeMesh('glock_lid_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.lidH * 0.34, L.caseD - L.wallT - 0.018 * S);
  lidOffset.add(ledHousing, ledStrip);
  ledHousingGeo.dispose();
  ledStripGeo.dispose();

  // Lid Corner Bumpers & Strike Plates
  const lidBumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.lidH + 0.004 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [0, 1]) {
      const lb = makeMesh(`glock_lid_bumper_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, lidBumpGeo, matBrass);
      lb.position.set(sx * (L.caseW * 0.5 - 0.010 * S), L.lidH * 0.5, sz > 0 ? L.caseD - 0.010 * S : 0.010 * S);
      lidOffset.add(lb);
    }
  }
  lidBumpGeo.dispose();

  // Outer Lid Top Emblem Decal (+Y face of lid)
  const matLidCrest = makeCanvasDecal('mat_glock_lid_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E4EAF0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SYMPHONY PRO', w * 0.5, h * 0.40, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('22-BAR ALUMINUM GLOCKENSPIEL', w * 0.5, h * 0.72, w - 44);
  }, { width: 384, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('glock_lid_crest_decal', lidMesh, matLidCrest, [L.caseW * 0.42, L.caseD * 0.28], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckBaseY + L.caseH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.innerW * 0.24, L.cavityFloorY + 0.03 * S, L.innerD * 0.32], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_glock_case',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasConcertStand) {
    addAutoCollider(animGroup, {
      name: 'col_glock_full_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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