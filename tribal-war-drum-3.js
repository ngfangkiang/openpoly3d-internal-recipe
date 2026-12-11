// Asset: tribal_war_drum | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted tribal war drum on timber X-cradle with laced rawhide head, war-mask rune, and articulated striker mallets.

export const meta = {
  id: 'tribal_war_drum',
  name: 'Tribal War Drum',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_trigger', 'rally_buff_source', 'customizable_colorway'],
  sceneTags: ['tribal', 'drum', 'war', 'percussion', 'trigger', 'ritual', 'camp', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of taut drumhead for impact shockwave VFX or ritual offerings',
    interior_socket: 'Center of resonant drum chamber for status aura or sonic pulse VFX',
    slot_1: 'Right striker mallet beater head for impact spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_warband',
      options: ['crimson_warband', 'jade_jungle', 'obsidian_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    hasTotemHorns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    strikeAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warband Chieftain Drum',
      values: { colorway: 'crimson_warband', accentColor: '', drumDiameter: 0.78, hasTotemHorns: true, strikeAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Scout Camp Drum',
      values: { colorway: 'jade_jungle', accentColor: '', drumDiameter: 0.58, hasTotemHorns: false, strikeAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Titan Siege War Drum',
      values: { colorway: 'obsidian_ash', accentColor: '', drumDiameter: 1.04, hasTotemHorns: true, strikeAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ritual Blood-Moon Drum',
      values: { colorway: 'obsidian_ash', accentColor: '#FF3B6B', drumDiameter: 0.84, hasTotemHorns: true, strikeAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Ceremonial Open-Frame Drum',
      values: { colorway: 'jade_jungle', accentColor: '#FF9E2C', drumDiameter: 0.92, hasTotemHorns: false, strikeAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tribal_war_banner',
    'carved_totem_brazier',
    'bone_warhorn_rack',
    'wooden_palisade_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeSubdividedSheet, makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_warband', 'jade_jungle', 'obsidian_ash'], 'crimson_warband');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumDiameter = clamp(options.drumDiameter, 0.58, 1.04, 0.78);
  const hasTotemHorns = options.hasTotemHorns !== undefined ? Boolean(options.hasTotemHorns) : true;
  const strikeAmount = clamp(options.strikeAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumDiameter, hasTotemHorns, strikeAmount, nightMode, scale: scaleVal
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
    crimson_warband: {
      wood: '#7A4B2A',
      woodDark: '#4F2E1A',
      hide: '#E6CFA8',
      rope: '#A97848',
      cloth: '#B8323A',
      bone: '#EFE4CE',
      iron: '#3A4048',
      brass: '#D4A24C',
      rune: '#FF9E2C'
    },
    jade_jungle: {
      wood: '#6B4E31',
      woodDark: '#3F2D1D',
      hide: '#E0C89E',
      rope: '#946C42',
      cloth: '#2E7D5B',
      bone: '#ECE3CE',
      iron: '#3D4744',
      brass: '#D6AC52',
      rune: '#00E5FF'
    },
    obsidian_ash: {
      wood: '#4E3B33',
      woodDark: '#2E231F',
      hide: '#D8C4A6',
      rope: '#7E5E42',
      cloth: '#7A2936',
      bone: '#E4DAC8',
      iron: '#2C313A',
      brass: '#C98F42',
      rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_warband;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rDrum = drumDiameter * 0.5 * S;
  const rBelly = rDrum * 1.09;
  const rRim = rDrum * 0.95;
  const drumH = Math.max(0.50 * S, drumDiameter * 0.78 * S);
  const runnerH = 0.088 * S;
  const runnerW = 0.105 * S;
  const runnerD = rBelly * 2.38;
  const standHalfW = rBelly * 0.94;
  const drumTiltRad = 0.22;
  const drumCenterY = runnerH + drumH * 0.64;
  const postTopY = drumCenterY + drumH * 0.42;
  const postTopZ = -rBelly * 0.36;
  const strikerPivotX = standHalfW + 0.035 * S;
  const strikerPivotY = postTopY + 0.04 * S;
  const strikerPivotZ = postTopZ - 0.02 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rDrum, rBelly, rRim, drumH,
    runnerH, runnerW, runnerD, standHalfW,
    drumTiltRad, drumCenterY, postTopY, postTopZ,
    strikerPivotX, strikerPivotY, strikerPivotZ, smooth
  });

  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_drum_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'bark', aoMode: 'warm'
  });
  const matHide = makeMat('mat_drum_hide', 'organic_skin', {
    color: pal.hide, roughness: 0.64, metalness: 0.02, microTexture: true, microKind: 'leather', aoMode: 'warm'
  });
  const matRope = makeMat('mat_drum_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.80, metalness: 0.0, microTexture: true, microKind: 'woven_basket', aoMode: 'warm'
  });
  const matCloth = makeMat('mat_drum_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matBone = makeMat('mat_drum_bone', 'stone_mineral', {
    color: pal.bone, roughness: 0.46, metalness: 0.02, microTexture: true, microKind: 'horn_bone', aoMode: 'warm'
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_drum_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_warband;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_drum_wood_dark) matByName.mat_drum_wood_dark.color.set(p.woodDark);
    if (matByName.mat_drum_hide) matByName.mat_drum_hide.color.set(p.hide);
    if (matByName.mat_drum_rope) matByName.mat_drum_rope.color.set(p.rope);
    if (matByName.mat_drum_cloth) matByName.mat_drum_cloth.color.set(p.cloth);
    if (matByName.mat_drum_bone) matByName.mat_drum_bone.color.set(p.bone);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_rune) {
      matByName.mat_drum_rune.color.set(rColor);
      setDayEmissive(matByName.mat_drum_rune, rColor, 0.20);
      setNightEmissive(matByName.mat_drum_rune, rColor, 1.45);
    }
    if (matByName.mat_drum_head_decal) {
      setDayEmissive(matByName.mat_drum_head_decal, rColor, 0.04);
      setNightEmissive(matByName.mat_drum_head_decal, rColor, 0.55);
    }
  });

  // ---- 1. Ground Timber Cradle & X-Frame Support ----
  const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.runnerD, 0.018 * S, 2, L.smooth, 0.92);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW + 0.018 * S, L.runnerH * 0.74, 0.13 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const runner = markNamedPart(makeMesh(`cradle_runner_${tag}`, runnerGeo, matWoodDark));
    runner.position.set(sx * L.standHalfW, L.runnerH * 0.5, 0);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`cradle_shoe_${tag}_${fTag}`, footShoeGeo, matIron);
      shoe.position.set(sx * L.standHalfW, L.runnerH * 0.42, sz * (L.runnerD * 0.5 - 0.065 * S));
      animGroup.add(shoe);

      const rv = makeMesh(`cradle_shoe_rivet_${tag}_${fTag}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.standHalfW + L.runnerW * 0.5 + 0.009 * S), L.runnerH * 0.48, sz * (L.runnerD * 0.5 - 0.065 * S));
      animGroup.add(rv);
    }

    // Front & rear angled A-frame uprights converging into upper cradle post
    const postTop = [sx * L.standHalfW, L.postTopY, L.postTopZ];
    const legFront = makeStrutBetween(
      `cradle_leg_f_${tag}`,
      [sx * L.standHalfW, L.runnerH * 0.65, L.runnerD * 0.34],
      postTop,
      [0.046 * S, 0.040 * S],
      matWoodDark,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    legFront.rotation.y += (rand() - 0.5) * 0.03;

    makeStrutBetween(
      `cradle_leg_b_${tag}`,
      [sx * L.standHalfW, L.runnerH * 0.65, -L.runnerD * 0.38],
      postTop,
      [0.048 * S, 0.042 * S],
      matWoodDark,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    // Sculpted cradle bolster gripping drum flank
    const bolsterGeo = makeRoundedBox(0.088 * S, 0.14 * S, 0.24 * S, 0.020 * S, 2, L.smooth);
    const bolster = makeMesh(`cradle_bolster_${tag}`, bolsterGeo, matWood);
    bolster.position.set(sx * (L.standHalfW - 0.022 * S), L.drumCenterY - 0.04 * S, 0.02 * S);
    bolster.rotation.x = L.drumTiltRad;
    animGroup.add(bolster);
    bolsterGeo.dispose();

    // Forged iron yoke clamp wrapping post top
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.095 * S, 0.115 * S, 0.014 * S, 1, 2.8));
    const yoke = markNamedPart(makeMesh(`cradle_yoke_${tag}`, yokeGeo, matIron));
    yoke.position.set(sx * L.standHalfW, L.postTopY, L.postTopZ);
    animGroup.add(yoke);
    yokeGeo.dispose();
  }
  runnerGeo.dispose();
  footShoeGeo.dispose();

  // Horizontal front & rear timber cross-beams + diagonal bracing
  const beamW = L.standHalfW * 2 + L.runnerW * 0.4;
  const beamGeo = makeRoundedBox(beamW, 0.072 * S, 0.082 * S, 0.014 * S, 2, L.smooth);
  const frontBeam = markNamedPart(makeMesh('cradle_beam_front', beamGeo, matWood));
  frontBeam.position.set(0, L.runnerH + 0.022 * S, L.runnerD * 0.30);
  animGroup.add(frontBeam);

  const rearBeam = markNamedPart(makeMesh('cradle_beam_rear', beamGeo, matWood));
  rearBeam.position.set(0, L.runnerH + 0.022 * S, -L.runnerD * 0.32);
  animGroup.add(rearBeam);
  beamGeo.dispose();

  // Rear upper cross-brace for back_34 structural polish
  makeStrutBetween(
    'cradle_rear_brace',
    [-L.standHalfW, L.postTopY - 0.16 * S, L.postTopZ - 0.05 * S],
    [L.standHalfW, L.postTopY - 0.16 * S, L.postTopZ - 0.05 * S],
    [0.030 * S, 0.030 * S],
    matWoodDark,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );

  // ---- 2. Tilted Carved War Drum Barrel, Rawhide Heads & Tension Lacing ----
  const drumGroup = makeGroup('drum_assembly');
  drumGroup.position.set(0, L.drumCenterY, 0.02 * S);
  drumGroup.rotation.x = L.drumTiltRad;
  animGroup.add(drumGroup);

  const halfH = L.drumH * 0.5;
  const latheSegs = lodSeg(24, 16);

  // Watertight carved wooden barrel shell
  const barrelProfile = [
    [0, -halfH],
    [L.rRim * 0.94, -halfH],
    [L.rRim, -halfH + 0.025 * S],
    [L.rDrum * 1.03, -halfH * 0.62],
    [L.rBelly, -halfH * 0.16],
    [L.rBelly * 1.01, 0],
    [L.rBelly, halfH * 0.16],
    [L.rDrum * 1.03, halfH * 0.62],
    [L.rRim, halfH - 0.025 * S],
    [L.rRim * 0.94, halfH],
    [0, halfH]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, latheSegs, null, 38);
  const barrelMesh = markNamedPart(makeMesh('drum_barrel', barrelGeo, matWood));
  drumGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Top & bottom taut rawhide drumheads (stepped proudly above barrel rim by 0.014*S)
  const headCapThick = 0.024 * S;
  const topHeadProfile = [
    [0, halfH - 0.010 * S],
    [L.rRim * 1.02, halfH - 0.010 * S],
    [L.rRim * 1.03, halfH + headCapThick * 0.55],
    [L.rRim * 0.96, halfH + headCapThick],
    [0, halfH + headCapThick + 0.005 * S]
  ];
  const topHeadGeo = makeLatheProfile(topHeadProfile, latheSegs, null, 40);
  const topHeadMesh = markNamedPart(makeMesh('drum_head_top', topHeadGeo, matHide));
  drumGroup.add(topHeadMesh);
  topHeadGeo.dispose();

  const botHeadProfile = [
    [0, -halfH - headCapThick - 0.004 * S],
    [L.rRim * 0.96, -halfH - headCapThick],
    [L.rRim * 1.03, -halfH - headCapThick * 0.55],
    [L.rRim * 1.02, -halfH + 0.010 * S],
    [0, -halfH + 0.010 * S]
  ];
  const botHeadGeo = makeLatheProfile(botHeadProfile, latheSegs, null, 40);
  const botHeadMesh = makeMesh('drum_head_bot', botHeadGeo, matHide);
  drumGroup.add(botHeadMesh);
  botHeadGeo.dispose();

  // Painted tribal war-sun & ritual glyph decal on top drumhead
  const matHeadDecal = makeCanvasDecal('mat_drum_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    ctx2d.clearRect(0, 0, w, h);

    // Outer war-paint ring
    ctx2d.strokeStyle = '#3B1E12';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    // Serrated tribal sun triangles
    const rays = 12;
    ctx2d.fillStyle = '#8F2424';
    for (let i = 0; i < rays; i++) {
      const a0 = (i / rays) * Math.PI * 2;
      const a1 = ((i + 0.42) / rays) * Math.PI * 2;
      const aMid = ((i + 0.21) / rays) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.52, cy + Math.sin(a0) * rMax * 0.52);
      ctx2d.lineTo(cx + Math.cos(aMid) * rMax * 0.82, cy + Math.sin(aMid) * rMax * 0.82);
      ctx2d.lineTo(cx + Math.cos(a1) * rMax * 0.52, cy + Math.sin(a1) * rMax * 0.52);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Inner dark ring
    ctx2d.strokeStyle = '#2B1810';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.48, 0, Math.PI * 2);
    ctx2d.stroke();

    // Central ritual war-sigil diamond & concentric eye
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rMax * 0.34);
    ctx2d.lineTo(cx + rMax * 0.26, cy);
    ctx2d.lineTo(cx, cy + rMax * 0.34);
    ctx2d.lineTo(cx - rMax * 0.26, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#2B1810';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.13, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF4D6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.055, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.62,
    metalness: 0.04,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 0.55 : 0.04,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const decalDiam = L.rRim * 1.72;
  mountSurfaceDecal('drum_head_tribal_decal', topHeadMesh, matHeadDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: drumGroup
  });

  // Top & bottom rawhide clamping hoops + twin forged iron barrel bands
  const hoopGeo = new THREE.TorusGeometry(L.rRim * 1.03, 0.026 * S, 10, latheSegs);
  for (const [hTag, hy] of [['top', halfH - 0.004 * S], ['bot', -halfH + 0.004 * S]]) {
    const hoop = markNamedPart(makeMesh(`drum_clamp_hoop_${hTag}`, hoopGeo, matRope));
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, hy, 0);
    drumGroup.add(hoop);
  }
  hoopGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBelly * 0.995, 0.018 * S, 8, latheSegs));
  for (const [bTag, by] of [['upper', halfH * 0.34], ['lower', -halfH * 0.34]]) {
    const band = markNamedPart(makeMesh(`drum_iron_band_${bTag}`, bandGeo, matIron));
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, by, 0);
    drumGroup.add(band);

    // 8 oversized brass studs around each iron band
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const stud = makeMesh(`drum_band_stud_${bTag}_${i}`, rivetGeo, matBrass);
      stud.position.set(Math.sin(ang) * (L.rBelly + 0.012 * S), by, Math.cos(ang) * (L.rBelly + 0.012 * S));
      drumGroup.add(stud);
    }
  }
  bandGeo.dispose();

  // Zig-zag rawhide tension lacing ropes + hardwood tuning wedges
  const lacePairs = 10;
  const rLaceTop = L.rRim * 1.045;
  const rLaceBot = L.rRim * 1.045;
  const wedgeGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.032 * S, 0.006 * S, 1, 2.6, 0.72);
  for (let i = 0; i < lacePairs; i++) {
    const a0 = (i / lacePairs) * Math.PI * 2;
    const aMid = ((i + 0.5) / lacePairs) * Math.PI * 2;
    const a1 = ((i + 1.0) / lacePairs) * Math.PI * 2;

    const pTopA = [Math.sin(a0) * rLaceTop, halfH - 0.012 * S, Math.cos(a0) * rLaceTop];
    const pBotM = [Math.sin(aMid) * rLaceBot, -halfH + 0.012 * S, Math.cos(aMid) * rLaceBot];
    const pTopB = [Math.sin(a1) * rLaceTop, halfH - 0.012 * S, Math.cos(a1) * rLaceTop];

    makeStrutBetween(`drum_lace_a_${i}`, pTopA, pBotM, [0.0085 * S, 0.0085 * S], matRope, { embed: 0.012 * S, radialSeg: 6, parent: drumGroup });
    makeStrutBetween(`drum_lace_b_${i}`, pBotM, pTopB, [0.0085 * S, 0.0085 * S], matRope, { embed: 0.012 * S, radialSeg: 6, parent: drumGroup });

    if (i % 2 === 0) {
      const wedge = makeMesh(`drum_tuning_wedge_${i}`, wedgeGeo, matWoodDark);
      wedge.position.set(Math.sin(aMid) * (L.rBelly * 0.99), -halfH * 0.54, Math.cos(aMid) * (L.rBelly * 0.99));
      wedge.rotation.set((rand() - 0.5) * 0.06, aMid, (rand() - 0.5) * 0.06);
      drumGroup.add(wedge);
    }
  }
  wedgeGeo.dispose();

  // Front carved tribal war-mask escutcheon + glowing ritual war-gem
  const maskPts = [
    [-0.085 * S, 0.10 * S],
    [0.085 * S, 0.10 * S],
    [0.105 * S, 0.02 * S],
    [0.068 * S, -0.09 * S],
    [0, -0.125 * S],
    [-0.068 * S, -0.09 * S],
    [-0.105 * S, 0.02 * S]
  ];
  const maskGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(maskPts, 0.032 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const maskMesh = markNamedPart(makeMesh('drum_front_mask', maskGeo, matIron));
  maskMesh.position.set(0, 0, L.rBelly + 0.006 * S);
  drumGroup.add(maskMesh);
  maskGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const frontGem = markNamedPart(makeMesh('drum_war_gem', gemGeo, matRune, false));
  frontGem.position.set(0, 0.012 * S, L.rBelly + 0.036 * S);
  frontGem.scale.set(0.95, 1.35, 0.72);
  drumGroup.add(frontGem);
  gemGeo.dispose();

  // Rear iron carrying ring + riveted plate for back_34 polish
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const rearPlate = makeMesh('drum_rear_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, 0, -(L.rBelly + 0.004 * S));
  drumGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const carryRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
  const carryRing = makeMesh('drum_rear_ring', carryRingGeo, matBrass);
  carryRing.position.set(0, -0.022 * S, -(L.rBelly + 0.024 * S));
  carryRing.rotation.x = 0.28;
  drumGroup.add(carryRing);
  carryRingGeo.dispose();

  // ---- 3. Optional Structural Kit: Totem Horns, Bone Fang Garland & Asymmetric War Plume ----
  if (hasTotemHorns) {
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.054 * S, 0],
      [0.050 * S, 0.055 * S],
      [0.040 * S, 0.070 * S],
      [0, 0.070 * S]
    ], 12));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sock = makeMesh(`horn_socket_${tag}`, socketGeo, matBrass);
      sock.position.set(sx * L.standHalfW, L.postTopY + 0.035 * S, L.postTopZ);
      animGroup.add(sock);

      const hornPts = [
        [sx * L.standHalfW, L.postTopY + 0.055 * S, L.postTopZ],
        [sx * (L.standHalfW + 0.06 * S), L.postTopY + 0.17 * S, L.postTopZ - 0.03 * S],
        [sx * (L.standHalfW + 0.14 * S), L.postTopY + 0.28 * S, L.postTopZ + 0.01 * S],
        [sx * (L.standHalfW + 0.18 * S), L.postTopY + 0.40 * S, L.postTopZ + 0.07 * S],
        [sx * (L.standHalfW + 0.13 * S), L.postTopY + 0.49 * S, L.postTopZ + 0.11 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.044 * S, 0.036 * S, 0.028 * S, 0.017 * S, 0.005 * S], 14, 10, { capEnds: true });
      const hornMesh = markNamedPart(makeMesh(`totem_horn_${tag}`, hornGeo, matBone));
      animGroup.add(hornMesh);
      hornGeo.dispose();
    }
    socketGeo.dispose();

    // Macro asymmetric focal accent: Left-side hanging war pennant + 3 feathers
    const bannerX = L.standHalfW + 0.13 * S;
    const bannerTopY = L.postTopY + 0.25 * S;
    const bannerZ = L.postTopZ + 0.01 * S;
    const pennantGeo = makeSubdividedSheet(0.11 * S, 0.28 * S, 0.010 * S, {
      segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.52,
      curveZ: 0.035 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });
    const pennant = markNamedPart(makeMesh('war_pennant_l', pennantGeo, matCloth));
    pennant.position.set(bannerX, bannerTopY, bannerZ);
    pennant.rotation.y = 0.25;
    animGroup.add(pennant);
    pennantGeo.dispose();

    for (let f = 0; f < 3; f++) {
      const fGeo = makeFeatherGeo(0.14 * S, 0.034 * S, 0.008 * S, {
        side: 'l', droop: 0.18, curveX: 0.08 * (f - 1), style: 'avian_organic'
      });
      const feather = makeMesh(`war_plume_feather_${f}`, fGeo, f === 1 ? matBone : matCloth);
      feather.position.set(bannerX, bannerTopY + 0.01 * S, bannerZ + 0.01 * S);
      feather.rotation.set(1.25 + f * 0.14, 0.35 + (f - 1) * 0.28, -0.35);
      animGroup.add(feather);
      fGeo.dispose();
    }

    // Draped front bone-fang garland on front cross-beam
    const cordPts = [
      [-L.standHalfW * 0.72, L.runnerH + 0.04 * S, L.runnerD * 0.34],
      [-L.standHalfW * 0.35, L.runnerH - 0.01 * S, L.runnerD * 0.36],
      [0, L.runnerH - 0.025 * S, L.runnerD * 0.37],
      [L.standHalfW * 0.35, L.runnerH - 0.01 * S, L.runnerD * 0.36],
      [L.standHalfW * 0.72, L.runnerH + 0.04 * S, L.runnerD * 0.34]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.009 * S, 12, 6, { capEnds: true });
    animGroup.add(makeMesh('front_fang_cord', cordGeo, matRope));
    cordGeo.dispose();

    for (const [fi, fx] of [[0, -0.11 * S], [1, 0], [2, 0.11 * S]]) {
      const fangLen = (fi === 1 ? 0.095 : 0.075) * S;
      const fangGeo = makeTaperedTube(
        [[0, 0, 0], [0, -fangLen * 0.55, 0.012 * S], [0, -fangLen, 0.004 * S]],
        [0.016 * S, 0.011 * S, 0.003 * S], 8, 6, { capEnds: true }
      );
      const fang = makeMesh(`front_garland_fang_${fi}`, fangGeo, matBone);
      fang.position.set(fx, L.runnerH + 0.012 * S, L.runnerD * 0.365);
      fang.rotation.z = fx * 0.6;
      animGroup.add(fang);
      fangGeo.dispose();
    }
  }

  // ---- 4. Articulated Striker Mallet Pivots (Zeroed Rest Pose) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.strikerPivotX, L.strikerPivotY, L.strikerPivotZ], {
    role: 'striker_mallet_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 12] },
    defaultOpenRatio: strikeAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_strike_offset', { rot: [-strikeAmount * 0.68, 0, 0] });

  const malletLPivot = markNamedPart(mountPivotAtLocal('mallet_l_pivot', animGroup, [L.strikerPivotX, L.strikerPivotY, L.strikerPivotZ], {
    role: 'striker_mallet_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 12] },
    defaultOpenRatio: strikeAmount
  }));
  const malletLOffset = makeOffsetGroup(malletLPivot, 'mallet_l_strike_offset', { rot: [-strikeAmount * 0.45, 0, 0] });

  const malletLenZ = L.rBelly * 0.76;
  const malletReachX = L.strikerPivotX - L.rDrum * 0.32;
  const malletDropY = (L.drumCenterY + (L.drumH * 0.5 + 0.075 * S) * Math.cos(L.drumTiltRad)) - L.strikerPivotY;

  const knuckleGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.052 * S, 10));
  const beaterGeo = makeSmoothBlob(0.052 * S, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 11
  });
  const collarGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 12);

  for (const [mTag, sx, host] of [['r', -1, leverOffset], ['l', 1, malletLOffset]]) {
    const knuckle = makeMesh(`mallet_hinge_${mTag}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    host.add(knuckle);

    const tipPos = [-sx * malletReachX, malletDropY, malletLenZ];
    const shaftGeo = makeTaperedTube(
      [[0, 0, -0.05 * S], [0, 0, 0], [-sx * malletReachX * 0.52, malletDropY * 0.35 + 0.03 * S, malletLenZ * 0.54], tipPos],
      [0.018 * S, 0.020 * S, 0.016 * S, 0.014 * S],
      12, 8, { capEnds: true }
    );
    host.add(markNamedPart(makeMesh(`mallet_shaft_${mTag}`, shaftGeo, matWood)));
    shaftGeo.dispose();

    const gripWrap = makeMesh(`mallet_grip_${mTag}`, collarGeo, matCloth);
    gripWrap.position.set(0, 0, -0.022 * S);
    host.add(gripWrap);

    const beater = markNamedPart(makeMesh(`mallet_beater_${mTag}`, beaterGeo, matHide));
    beater.position.set(tipPos[0], tipPos[1], tipPos[2]);
    host.add(beater);

    const ferrule = makeMesh(`mallet_ferrule_${mTag}`, collarGeo, matBrass);
    ferrule.position.set(tipPos[0] * 0.86, tipPos[1] * 0.86 + 0.005 * S, tipPos[2] * 0.86);
    host.add(ferrule);
  }
  knuckleGeo.dispose();
  beaterGeo.dispose();
  collarGeo.dispose();
  rivetGeo.dispose();

  // ---- 5. Sockets & Analytical Physics Collider ----
  const topSurfaceY = L.drumCenterY + (L.drumH * 0.5 + 0.030 * S) * Math.cos(L.drumTiltRad);
  const topSurfaceZ = 0.02 * S + (L.drumH * 0.5 + 0.030 * S) * Math.sin(L.drumTiltRad);

  addSocket('top_stack', animGroup, [0, topSurfaceY, topSurfaceZ], [L.drumTiltRad, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.drumCenterY, 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', leverOffset, [malletReachX, malletDropY, malletLenZ], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_war_drum_body',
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