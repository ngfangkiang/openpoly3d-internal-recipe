// Asset: tribal_war_drum | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Ceremonial tribal war drum with carved timber barrel, taut rawhide head, zigzag rope lacing,
// lashed timber cradle, optional horned totem uprights + skinned war banner, and articulated war mallets.

export const meta = {
  id: 'tribal_war_drum',
  name: 'Tribal War Drum',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'audio_percussion', 'customizable_colorway'],
  sceneTags: ['tribal', 'war', 'drum', 'dungeon', 'ritual', 'camp', 'prop', 'totem'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of taut rawhide drumhead for placing ritual offerings or status VFX',
    front_entry: 'Ground-level drummer stand position in front of the war drum',
    slot_1: 'Left upper cradle mount for hanging a war mallet or tribal charm',
    slot_2: 'Right upper cradle mount for hanging a war mallet or tribal charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'savanna_ochre',
      options: ['savanna_ochre', 'obsidian_ash', 'jade_jungle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasTotemHorns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarMallets: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Savanna War Drum',
      values: { colorway: 'savanna_ochre', accentColor: '', drumRadius: 0.44, hasTotemHorns: true, hasWarMallets: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Scout Drum',
      values: { colorway: 'obsidian_ash', accentColor: '', drumRadius: 0.34, hasTotemHorns: false, hasWarMallets: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Chieftain Great Drum',
      values: { colorway: 'jade_jungle', accentColor: '', drumRadius: 0.56, hasTotemHorns: true, hasWarMallets: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ritual Ember Drum',
      values: { colorway: 'obsidian_ash', accentColor: '#FF9E2C', drumRadius: 0.46, hasTotemHorns: true, hasWarMallets: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Ceremonial Drum',
      values: { colorway: 'jade_jungle', accentColor: '#00E5FF', drumRadius: 0.50, hasTotemHorns: false, hasWarMallets: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tribal_bone_totem',
    'war_banner_standard',
    'ritual_fire_brazier',
    'wooden_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['savanna_ochre', 'obsidian_ash', 'jade_jungle'], 'savanna_ochre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumRadius = clamp(options.drumRadius, 0.34, 0.56, 0.44);
  const hasTotemHorns = options.hasTotemHorns !== undefined ? Boolean(options.hasTotemHorns) : true;
  const hasWarMallets = options.hasWarMallets !== undefined ? Boolean(options.hasWarMallets) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumRadius, hasTotemHorns, hasWarMallets, nightMode, scale: scaleVal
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
    savanna_ochre: {
      wood: '#8E532E', standWood: '#5E3820', hide: '#E3C89A', rope: '#C8A772',
      cloth: '#B8342A', bone: '#EFE5D0', brass: '#D4A24C', iron: '#3A414A',
      paint: '#9E2A22', rune: '#FF9E2C'
    },
    obsidian_ash: {
      wood: '#4B3A33', standWood: '#322926', hide: '#D2C2A8', rope: '#9C8A73',
      cloth: '#8F2938', bone: '#E4DAC8', brass: '#B89048', iron: '#2C313A',
      paint: '#3A2322', rune: '#FF5A2C'
    },
    jade_jungle: {
      wood: '#6D4B2C', standWood: '#46331F', hide: '#E0CFA8', rope: '#BCA16F',
      cloth: '#2B7A5B', bone: '#EDE7D5', brass: '#D8B052', iron: '#35403D',
      paint: '#1F5C44', rune: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.savanna_ochre;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rDrum = drumRadius * S;
  const drumH = 0.72 * S;
  const footH = 0.044 * S;
  const drumBotY = 0.22 * S;
  const drumTopY = drumBotY + drumH;
  const rBot = rDrum * 0.78;
  const rBelly = rDrum * 1.06;
  const rTop = rDrum * 0.96;
  const rHeadFlat = rTop * 0.92;
  const rFootRing = rBelly + 0.14 * S;
  const stretchY = 0.145 * S;
  const upperHoopY = drumTopY - 0.082 * S;
  const lowerHoopY = drumBotY + 0.105 * S;
  const medallionY = drumBotY + drumH * 0.50;
  const totemPostX = rBelly + 0.088 * S;
  const totemTopY = drumTopY + 0.28 * S;
  const bannerTopY = drumBotY + 0.08 * S;
  const bannerZ = rBelly + 0.045 * S;
  const malletPivotY = drumTopY - 0.04 * S;
  const malletPivotX = rTop + 0.085 * S;

  const L = strictLayout({
    S, rDrum, drumH, footH, drumBotY, drumTopY,
    rBot, rBelly, rTop, rHeadFlat, rFootRing,
    stretchY, upperHoopY, lowerHoopY, medallionY,
    totemPostX, totemTopY, bannerTopY, bannerZ,
    malletPivotY, malletPivotX, hasTotemHorns, hasWarMallets
  });

  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.standWood, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matHide = makeMat('mat_drum_hide', 'organic_skin', {
    color: pal.hide, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_rope_lacing', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_war_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matBone = makeMat('mat_carved_bone', 'stone_mineral', {
    color: pal.bone, roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matBrass = makeMat('mat_tribal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRune = makeMat('mat_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.savanna_ochre;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
    if (matByName.mat_drum_hide) matByName.mat_drum_hide.color.set(p.hide);
    if (matByName.mat_rope_lacing) matByName.mat_rope_lacing.color.set(p.rope);
    if (matByName.mat_war_cloth) matByName.mat_war_cloth.color.set(p.cloth);
    if (matByName.mat_carved_bone) matByName.mat_carved_bone.color.set(p.bone);
    if (matByName.mat_tribal_brass) matByName.mat_tribal_brass.color.set(p.brass);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(rCol);
      setDayEmissive(matByName.mat_rune_glow, rCol, 0.18);
      setNightEmissive(matByName.mat_rune_glow, rCol, 1.45);
    }
  });

  // 1. Sculpted Wooden Drum Barrel (Watertight Lathe)
  const barrelH = L.drumH - 0.016 * S;
  const barrelProfile = [
    [0, 0],
    [L.rBot * 0.94, 0],
    [L.rBot, 0.025 * S],
    [L.rBot * 1.06, barrelH * 0.14],
    [L.rBelly * 0.98, barrelH * 0.34],
    [L.rBelly, barrelH * 0.52],
    [L.rBelly * 0.97, barrelH * 0.72],
    [L.rTop * 0.98, barrelH * 0.88],
    [L.rTop * 1.02, barrelH * 0.95],
    [L.rTop * 0.96, barrelH],
    [0, barrelH]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 28, null, 38);
  const barrelMesh = markNamedPart(makeMesh('drum_barrel_body', barrelGeo, matWood));
  barrelMesh.position.set(0, L.drumBotY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 2. Taut Rawhide Drumhead Cap + Painted Tribal Sun Decal
  const headCapH = 0.068 * S;
  const headProfile = [
    [0, 0],
    [L.rTop * 0.98, 0],
    [L.rTop + 0.020 * S, 0.010 * S],
    [L.rTop + 0.022 * S, headCapH * 0.55],
    [L.rTop + 0.010 * S, headCapH * 0.88],
    [L.rHeadFlat, headCapH],
    [0, headCapH]
  ];
  const headGeo = makeLatheProfile(headProfile, 28, null, 36);
  const headMesh = markNamedPart(makeMesh('drum_rawhide_head', headGeo, matHide));
  headMesh.position.set(0, L.drumTopY - headCapH, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_drumhead_tribal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.47;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.paint;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3B2314';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.paint;
    const rays = 12;
    for (let i = 0; i < rays; i++) {
      const a0 = (i / rays) * Math.PI * 2;
      const a1 = a0 + (Math.PI / rays) * 0.72;
      const a2 = a0 - (Math.PI / rays) * 0.72;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.74, cy + Math.sin(a0) * rMax * 0.74);
      ctx2d.lineTo(cx + Math.cos(a1) * rMax * 0.42, cy + Math.sin(a1) * rMax * 0.42);
      ctx2d.lineTo(cx + Math.cos(a2) * rMax * 0.42, cy + Math.sin(a2) * rMax * 0.42);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#3B2314';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.bone;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.22, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.paint;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.74, metalness: 0.02, clipCircle: true });

  const decalDiam = L.rHeadFlat * 1.76;
  mountSurfaceDecal('drum_head_tribal_decal', headMesh, matHeadDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Bronze Hoops, Studs, Bone Tuning Pegs & Zigzag Rope Lacing
  const upperHoopGeo = new THREE.TorusGeometry(L.rTop + 0.022 * S, 0.017 * S, 10, 28);
  const upperHoop = markNamedPart(makeMesh('drum_upper_hoop', upperHoopGeo, matBrass));
  upperHoop.rotation.x = Math.PI / 2;
  upperHoop.position.set(0, L.upperHoopY, 0);
  animGroup.add(upperHoop);
  upperHoopGeo.dispose();

  const lowerHoopGeo = new THREE.TorusGeometry(L.rBot * 1.05 + 0.016 * S, 0.016 * S, 10, 28);
  const lowerHoop = markNamedPart(makeMesh('drum_lower_hoop', lowerHoopGeo, matBrass));
  lowerHoop.rotation.x = Math.PI / 2;
  lowerHoop.position.set(0, L.lowerHoopY, 0);
  animGroup.add(lowerHoop);
  lowerHoopGeo.dispose();

  const waistBeltPts = [];
  const beltSegs = 20;
  const rBelt = L.rBelly + 0.020 * S;
  for (let i = 0; i < beltSegs; i++) {
    const a = (i / beltSegs) * Math.PI * 2;
    waistBeltPts.push([Math.cos(a) * rBelt, L.drumBotY + L.drumH * 0.44, Math.sin(a) * rBelt]);
  }
  const waistBeltGeo = makeTaperedTube(waistBeltPts, 0.014 * S, { closed: true, profile: 'strap', aspect: 1.4, radialSeg: 8 });
  const waistBelt = markNamedPart(makeMesh('drum_waist_rope_belt', waistBeltGeo, matRope));
  animGroup.add(waistBelt);
  waistBeltGeo.dispose();

  const pegGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.015 * S, 0.04 * S], [0.019 * S, 0.075 * S], [0.011 * S, 0.095 * S], [0, 0.10 * S]
  ], 10);
  const studGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const laceCount = 12;
  for (let i = 0; i < laceCount; i++) {
    const a0 = (i / laceCount) * Math.PI * 2;
    const aMid = ((i + 0.5) / laceCount) * Math.PI * 2;
    const aNext = ((i + 1) / laceCount) * Math.PI * 2;

    const rUp = L.rTop + 0.024 * S;
    const rLo = L.rBot * 1.05 + 0.020 * S;
    const pTop = [Math.cos(a0) * rUp, L.upperHoopY, Math.sin(a0) * rUp];
    const pBotMid = [Math.cos(aMid) * rLo, L.lowerHoopY, Math.sin(aMid) * rLo];
    const pTopNext = [Math.cos(aNext) * rUp, L.upperHoopY, Math.sin(aNext) * rUp];

    makeStrutBetween(`drum_lace_a_${i}`, pTop, pBotMid, 0.0085 * S, matRope, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`drum_lace_b_${i}`, pBotMid, pTopNext, 0.0085 * S, matRope, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });

    const peg = makeMesh(`drum_tuning_peg_${i}`, pegGeo, matBone);
    peg.position.set(Math.cos(a0) * (L.rTop + 0.006 * S), L.upperHoopY + 0.010 * S, Math.sin(a0) * (L.rTop + 0.006 * S));
    peg.rotation.set(0, -a0 + Math.PI / 2, -0.58 + (rand() - 0.5) * 0.06);
    animGroup.add(peg);

    const stud = makeMesh(`drum_brass_stud_${i}`, studGeo, matBrass);
    stud.position.set(Math.cos(aMid) * (L.rTop + 0.021 * S), L.drumTopY - 0.036 * S, Math.sin(aMid) * (L.rTop + 0.021 * S));
    animGroup.add(stud);
  }
  pegGeo.dispose();
  studGeo.dispose();

  // 4. Heavy Lashed Timber Cradle Stand (4 Legs + Foot Pads + Cross-Stretchers + Center Plinth)
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH, 0.13 * S, 0.014 * S, 2, 2.4));
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBot * 0.85, L.drumBotY - L.stretchY + 0.055 * S, L.rBot * 0.85, 0.018 * S, 2, 2.4));
  const centerPlinth = markNamedPart(makeMesh('stand_center_plinth', plinthGeo, matStandWood));
  centerPlinth.position.set(0, L.stretchY + (L.drumBotY - L.stretchY + 0.03 * S) * 0.5, 0);
  animGroup.add(centerPlinth);
  plinthGeo.dispose();

  const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  const legTags = ['fl', 'fr', 'br', 'bl'];
  const footPositions = [];
  const kneePositions = [];
  const lashGeo = new THREE.TorusGeometry(0.044 * S, 0.013 * S, 8, 14);

  for (let i = 0; i < 4; i++) {
    const ang = legAngles[i];
    const fx = Math.cos(ang) * L.rFootRing;
    const fz = Math.sin(ang) * L.rFootRing;
    const tx = Math.cos(ang) * (L.rBelly - 0.022 * S);
    const tz = Math.sin(ang) * (L.rBelly - 0.022 * S);
    const kx = fx * 0.72 + tx * 0.28;
    const kz = fz * 0.72 + tz * 0.28;

    footPositions.push([fx, L.footH * 0.5, fz]);
    kneePositions.push([kx, L.stretchY, kz]);

    const footPad = makeMesh(`stand_foot_${legTags[i]}`, footPadGeo, matStandWood);
    footPad.position.set(fx, L.footH * 0.5, fz);
    footPad.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(footPad);

    const legPts = [
      [fx, L.footH * 0.6, fz],
      [kx, L.stretchY + 0.04 * S, kz],
      [tx, L.drumBotY + L.drumH * 0.58, tz]
    ];
    const legGeo = makeTaperedTube(legPts, [0.042 * S, 0.038 * S, 0.034 * S], 12, 8);
    const legMesh = markNamedPart(makeMesh(`stand_leg_${legTags[i]}`, legGeo, matStandWood));
    animGroup.add(legMesh);
    legGeo.dispose();

    const lash = makeMesh(`stand_lash_${legTags[i]}`, lashGeo, matRope);
    lash.position.set(kx, L.stretchY + 0.01 * S, kz);
    lash.rotation.set(Math.PI / 2 + (rand() - 0.5) * 0.14, 0, (rand() - 0.5) * 0.14);
    animGroup.add(lash);
  }
  footPadGeo.dispose();
  lashGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const pA = kneePositions[i];
    const pB = kneePositions[(i + 1) % 4];
    makeStrutBetween(`stand_stretcher_${i}`, pA, pB, 0.028 * S, matStandWood, { embed: 0.028 * S, radialSeg: 8, parent: animGroup });
  }
  makeStrutBetween('stand_diag_brace_1', kneePositions[0], kneePositions[2], 0.026 * S, matStandWood, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('stand_diag_brace_2', kneePositions[1], kneePositions[3], 0.026 * S, matStandWood, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });

  // 5. Front (+Z) War-Totem Medallion & Glowing Energy Core (`core_pivot`)
  const shieldPts = [
    [-0.105 * S, 0.115 * S], [0.105 * S, 0.115 * S], [0.125 * S, 0.015 * S],
    [0.075 * S, -0.105 * S], [0, -0.145 * S], [-0.075 * S, -0.105 * S], [-0.125 * S, 0.015 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.028 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const frontShield = markNamedPart(makeMesh('drum_front_totem_shield', shieldGeo, matBrass));
  frontShield.position.set(0, L.medallionY, L.rBelly + 0.008 * S);
  animGroup.add(frontShield);
  shieldGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.medallionY, L.rBelly + 0.030 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const runeCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const runeCrystal = markNamedPart(makeMesh('drum_war_rune_core', runeCrystalGeo, matRune, false));
  runeCrystal.scale.set(0.85, 1.35, 0.60);
  corePivot.add(runeCrystal);
  runeCrystalGeo.dispose();

  // 6. Back (-Z) Ceremonial Carry Ring & Carved Backplate (Back-3/4 Polish)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.028 * S, 0.014 * S, 2, 2.4));
  const backPlate = markNamedPart(makeMesh('drum_rear_plate', backPlateGeo, matIron));
  backPlate.position.set(0, L.medallionY, -(L.rBelly + 0.006 * S));
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.068 * S, 0.015 * S, 10, 18);
  const rearRing = markNamedPart(makeMesh('drum_rear_carry_ring', rearRingGeo, matBrass));
  rearRing.position.set(0, L.medallionY - 0.035 * S, -(L.rBelly + 0.030 * S));
  rearRing.rotation.x = 0.22;
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  // 7. Hero Asymmetry: Left Bone Fetish Charm (+X) & Right Bronze War Bell (-X)
  const charmAnchorX = L.rTop + 0.032 * S;
  const charmTopY = L.upperHoopY - 0.01 * S;
  makeStrutBetween('drum_charm_cord_l', [charmAnchorX, charmTopY, 0.06 * S], [charmAnchorX + 0.03 * S, charmTopY - 0.14 * S, 0.08 * S], 0.006 * S, matRope, { embed: 0.006 * S, radialSeg: 6, parent: animGroup });
  const fetishGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 0.75, scaleY: 1.45, scaleZ: 0.75, seed: 11 });
  const fetishMesh = markNamedPart(makeMesh('drum_bone_fetish_l', fetishGeo, matBone));
  fetishMesh.position.set(charmAnchorX + 0.032 * S, charmTopY - 0.155 * S, 0.082 * S);
  fetishMesh.rotation.z = 0.18;
  animGroup.add(fetishMesh);
  fetishGeo.dispose();

  const bellGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.034 * S, 0.035 * S], [0.026 * S, 0.072 * S], [0.014 * S, 0.088 * S], [0, 0.092 * S]
  ], 14);
  const warBell = markNamedPart(makeMesh('drum_war_bell_r', bellGeo, matBrass));
  warBell.position.set(-(L.rTop + 0.046 * S), L.upperHoopY - 0.115 * S, 0.055 * S);
  warBell.rotation.z = -0.14;
  animGroup.add(warBell);
  bellGeo.dispose();
  makeStrutBetween('drum_bell_cord_r', [-(L.rTop + 0.022 * S), L.upperHoopY, 0.045 * S], [-(L.rTop + 0.046 * S), L.upperHoopY - 0.030 * S, 0.055 * S], 0.007 * S, matRope, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });

  // 8. Optional Structure #1: Horned Totem Uprights, Plumes & Skinned Front War Banner
  if (L.hasTotemHorns) {
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.055 * S, 0.095 * S, 0.012 * S, 2, 2.5));
    const runeRingGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 16);
    const featherGeoL = makeFeatherGeo(0.20 * S, 0.055 * S, 0.012 * S, { side: 'l', droop: 0.025 * S, style: 'plume_phoenix' });
    const featherGeoR = makeFeatherGeo(0.20 * S, 0.055 * S, 0.012 * S, { side: 'r', droop: 0.025 * S, style: 'plume_phoenix' });

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const postX = sx * L.totemPostX;
      const postPts = [
        [sx * (L.rFootRing * 0.78), L.stretchY, 0],
        [postX * 1.03, L.drumBotY + L.drumH * 0.50, -0.02 * S],
        [postX, L.totemTopY, -0.04 * S]
      ];
      const postGeo = makeTaperedTube(postPts, [0.042 * S, 0.038 * S, 0.032 * S], 12, 8);
      const postMesh = markNamedPart(makeMesh(`totem_post_${sideTag}`, postGeo, matStandWood));
      animGroup.add(postMesh);
      postGeo.dispose();

      makeStrutBetween(`totem_brace_up_${sideTag}`, [sx * (L.rTop - 0.015 * S), L.upperHoopY, -0.02 * S], [postX, L.upperHoopY + 0.02 * S, -0.03 * S], 0.018 * S, matIron, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });
      makeStrutBetween(`totem_brace_lo_${sideTag}`, [sx * (L.rBelly - 0.02 * S), L.lowerHoopY + 0.08 * S, -0.01 * S], [postX, L.lowerHoopY + 0.06 * S, -0.015 * S], 0.018 * S, matIron, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });

      const cap = makeMesh(`totem_cap_${sideTag}`, collarGeo, matBrass);
      cap.position.set(postX, L.totemTopY, -0.04 * S);
      animGroup.add(cap);

      const runeRing = makeMesh(`totem_rune_ring_${sideTag}`, runeRingGeo, matRune, false);
      runeRing.rotation.x = Math.PI / 2;
      runeRing.position.set(postX, L.totemTopY - 0.042 * S, -0.04 * S);
      animGroup.add(runeRing);

      const hornPts = [
        [postX, L.totemTopY + 0.01 * S, -0.04 * S],
        [postX + sx * 0.10 * S, L.totemTopY + 0.09 * S, -0.02 * S],
        [postX + sx * 0.16 * S, L.totemTopY + 0.22 * S, 0.03 * S],
        [postX + sx * 0.11 * S, L.totemTopY + 0.34 * S, 0.08 * S]
      ];
      const hornGeo = makeTaperedTube(hornPts, [0.034 * S, 0.026 * S, 0.016 * S, 0.005 * S], 14, 10);
      const hornMesh = markNamedPart(makeMesh(`totem_horn_${sideTag}`, hornGeo, matBone));
      animGroup.add(hornMesh);
      hornGeo.dispose();

      const plume = makeMesh(`totem_plume_${sideTag}`, sx > 0 ? featherGeoL : featherGeoR, matCloth);
      plume.position.set(postX + sx * 0.032 * S, L.totemTopY - 0.015 * S, -0.02 * S);
      plume.rotation.set(0.85, sx * 0.55, sx * 0.35);
      animGroup.add(plume);
    }
    collarGeo.dispose();
    runeRingGeo.dispose();
    featherGeoL.dispose();
    featherGeoR.dispose();

    // Front Skinned Tribal War Banner
    const barHalfW = L.rDrum * 0.42;
    makeStrutBetween('banner_crossbar', [-barHalfW, L.bannerTopY, L.bannerZ], [barHalfW, L.bannerTopY, L.bannerZ], 0.014 * S, matStandWood, { embed: 0.01 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('banner_mount_l', [-barHalfW * 0.72, L.bannerTopY + 0.02 * S, L.rBot + 0.02 * S], [-barHalfW * 0.72, L.bannerTopY, L.bannerZ], 0.010 * S, matRope, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('banner_mount_r', [barHalfW * 0.72, L.bannerTopY + 0.02 * S, L.rBot + 0.02 * S], [barHalfW * 0.72, L.bannerTopY, L.bannerZ], 0.010 * S, matRope, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });

    const bannerW = barHalfW * 1.55;
    const bannerH = L.bannerTopY - 0.045 * S;
    const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.008 * S, {
      segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
      curveZ: 0.025 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });
    const bannerRig = bindAutoSkinByAxis('tribal_war_banner', bannerGeo, matCloth, {
      boneCount: 3, bonePrefix: 'flag_', axis: 'y', invert: true, pinRoot: true, parent: animGroup
    });
    bannerRig.group.position.set(0, L.bannerTopY, L.bannerZ);
    bannerRig.mesh.receiveShadow = false;
    markNamedPart(bannerRig.mesh);
    bannerGeo.dispose();
  }

  // 9. Optional Structure #2: Articulated Bone-and-Leather War Mallets
  if (L.hasWarMallets) {
    const malletHeadGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.8, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 23
    });
    const pommelGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.048 * S, 0.068 * S, 0.010 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cradle = makeMesh(`mallet_cradle_${sideTag}`, cradleGeo, matIron);
      cradle.position.set(sx * (L.rTop + 0.036 * S), L.malletPivotY - 0.025 * S, 0.14 * S);
      animGroup.add(cradle);

      const malletPivot = markNamedPart(mountPivotAtLocal(`mallet_${sideTag}_pivot`, animGroup, [sx * L.malletPivotX, L.malletPivotY, 0.14 * S], {
        role: 'striker_arm',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-40, 30], z: [-35, 35] }
      }));

      const malletOffset = makeOffsetGroup(malletPivot, `mallet_${sideTag}_offset`, {
        rot: [0.18, sx * -0.45, sx * 0.56]
      });

      const shaftLen = 0.44 * S;
      const shaftGeo = makeTaperedTube([[0, -0.10 * S, 0], [0, shaftLen * 0.45, 0], [0, shaftLen, 0]], [0.014 * S, 0.016 * S, 0.019 * S], 10, 8);
      const shaftMesh = markNamedPart(makeMesh(`mallet_shaft_${sideTag}`, shaftGeo, matWood));
      malletOffset.add(shaftMesh);
      shaftGeo.dispose();

      const gripGeo = makeTaperedTube([[0, -0.07 * S, 0], [0, 0.09 * S, 0]], [0.019 * S, 0.019 * S], 6, 8);
      const gripMesh = makeMesh(`mallet_grip_${sideTag}`, gripGeo, matCloth);
      malletOffset.add(gripMesh);
      gripGeo.dispose();

      const pommel = makeMesh(`mallet_pommel_${sideTag}`, pommelGeo, matBone);
      pommel.position.set(0, -0.105 * S, 0);
      malletOffset.add(pommel);

      const head = markNamedPart(makeMesh(`mallet_head_${sideTag}`, malletHeadGeo, matHide));
      head.position.set(0, shaftLen + 0.025 * S, 0);
      malletOffset.add(head);

      const headWrap = makeMesh(`mallet_head_wrap_${sideTag}`, new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 14), matRope);
      headWrap.rotation.x = Math.PI / 2;
      headWrap.position.set(0, shaftLen - 0.018 * S, 0);
      malletOffset.add(headWrap);
    }
    malletHeadGeo.dispose();
    pommelGeo.dispose();
    cradleGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.drumTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rFootRing + 0.16 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.malletPivotX, L.malletPivotY, 0.14 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.malletPivotX, L.malletPivotY, 0.14 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tribal_war_drum',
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