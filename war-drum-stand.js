// Asset: war_drum_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing medieval war drum on timber & iron trunnion cradle with articulated tilt and striker lever
// Supports 3 structural stand styles (fortress_aframe, imperial_arch, raider_tusk) and optional mallet rack

export const meta = {
  id: 'war_drum_stand',
  name: 'War Drum Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'sound_beacon', 'customizable_colorway'],
  sceneTags: ['dungeon', 'war_drum', 'medieval', 'battle', 'fortress', 'percussion', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front drumhead strike center for impact VFX or shockwave ripples',
    top_stack: 'Top crown of drum barrel for status VFX or small war banners',
    slot_1: 'Lower base plinth center for battle offerings, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_crimson',
      options: ['iron_crimson', 'imperial_gold', 'nordic_ash']
    },
    drumDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.86,
      step: 0.02
    },
    standStyle: {
      type: 'select',
      group: 'structure',
      default: 'fortress_aframe',
      options: ['fortress_aframe', 'imperial_arch', 'raider_tusk']
    },
    hasMalletRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    drumTilt: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: -1.0,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fortress War Drum',
      values: { colorway: 'iron_crimson', drumDiameter: 0.72, standStyle: 'fortress_aframe', hasMalletRack: true, drumTilt: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Drum',
      values: { colorway: 'nordic_ash', drumDiameter: 0.56, standStyle: 'fortress_aframe', hasMalletRack: false, drumTilt: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Imperial Banner Drum',
      values: { colorway: 'imperial_gold', drumDiameter: 0.86, standStyle: 'imperial_arch', hasMalletRack: true, drumTilt: 0.25, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Siege Beacon Drum',
      values: { colorway: 'iron_crimson', drumDiameter: 0.74, standStyle: 'imperial_arch', hasMalletRack: true, drumTilt: -0.25, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Raider Tusk War Drum',
      values: { colorway: 'nordic_ash', drumDiameter: 0.78, standStyle: 'raider_tusk', hasMalletRack: true, drumTilt: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'fortress_war_banner',
    'iron_siege_brazier',
    'wooden_weapon_rack',
    'battle_horn_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_crimson', 'imperial_gold', 'nordic_ash'], 'iron_crimson');
  const drumDiameter = clamp(options.drumDiameter, 0.56, 0.86, 0.72);
  const standStyle = pick(options.standStyle, ['fortress_aframe', 'imperial_arch', 'raider_tusk'], 'fortress_aframe');
  const hasMalletRack = options.hasMalletRack !== undefined ? Boolean(options.hasMalletRack) : true;
  const drumTilt = clamp(options.drumTilt, -1.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, drumDiameter, standStyle, hasMalletRack, drumTilt, nightMode, scale: scaleVal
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
    iron_crimson:  { wood: '#6E452B', darkWood: '#4A2E1D', skin: '#E5CFA6', iron: '#3A414C', brass: '#D4A24C', cloth: '#B8323E', rope: '#C9B38C', horn: '#EAE0C8', glow: '#FF8C2A' },
    imperial_gold: { wood: '#7D3228', darkWood: '#521E18', skin: '#F0DEC0', iron: '#353A44', brass: '#E8B94B', cloth: '#C93B4B', rope: '#DFC99B', horn: '#F2E7CF', glow: '#FFB838' },
    nordic_ash:    { wood: '#6B5C4E', darkWood: '#463C33', skin: '#DDD0B8', iron: '#343D48', brass: '#B89B62', cloth: '#2D5E8C', rope: '#BFA988', horn: '#E2D8C3', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_crimson;

  const S = scaleVal;
  const rDrum = drumDiameter * 0.5 * S;
  const rBelly = rDrum * 1.08;
  const rHead = rDrum * 0.93;
  const drumDepth = drumDiameter * 0.74 * S;
  const halfD = drumDepth * 0.5;
  const rSwing = Math.hypot(rBelly + 0.025 * S, halfD + 0.02 * S);

  const sledH = 0.092 * S;
  const sledW = 0.115 * S;
  const sledLen = Math.max(0.76 * S, drumDepth * 1.28);
  const postW = 0.095 * S;
  const postD = 0.112 * S;
  const postX = rBelly + 0.115 * S;
  const axleY = sledH + rSwing + 0.13 * S;
  const postTopY = standStyle === 'imperial_arch'
    ? axleY + rSwing + 0.22 * S
    : axleY + 0.17 * S;
  const stretcherZ = sledLen * 0.30;
  const tiltRad = -drumTilt * 0.48;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rDrum, rBelly, rHead, drumDepth, halfD, rSwing,
    sledH, sledW, sledLen, postW, postD, postX,
    axleY, postTopY, stretcherZ, tiltRad, smoothness
  });

  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matDarkWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02
  });
  const matSkin = makeMat('mat_drum_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_drum_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_drum_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matHorn = makeMat('mat_drum_horn', 'organic_skin', {
    color: pal.horn, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
  });
  const matRune = makeMat('mat_drum_rune', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });

  const matEmblem = makeCanvasDecal('mat_drum_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;

    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.skin;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.darkWood;
    ctx2d.lineWidth = w * 0.032;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.cloth;
    ctx2d.lineWidth = w * 0.022;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.cloth;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -rad * 0.68);
      ctx2d.lineTo(w * 0.042, -rad * 0.42);
      ctx2d.lineTo(-w * 0.042, -rad * 0.42);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = w * 0.024;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.darkWood;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.glow;
    ctx2d.lineWidth = w * 0.020;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.74,
    metalness: 0.05,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 0.32
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.darkWood);
    if (matByName.mat_drum_skin) matByName.mat_drum_skin.color.set(p.skin);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_cloth) matByName.mat_drum_cloth.color.set(p.cloth);
    if (matByName.mat_drum_rope) matByName.mat_drum_rope.color.set(p.rope);
    if (matByName.mat_drum_horn) matByName.mat_drum_horn.color.set(p.horn);
    if (matByName.mat_drum_rune) {
      matByName.mat_drum_rune.color.set(p.glow);
      setDayEmissive(matByName.mat_drum_rune, p.glow, 0.16);
      setNightEmissive(matByName.mat_drum_rune, p.glow, 1.45);
    }
    if (matByName.mat_drum_emblem) {
      setDayEmissive(matByName.mat_drum_emblem, '#000000', 0.0);
      setNightEmissive(matByName.mat_drum_emblem, p.glow, 0.32);
    }
  });

  // ---- 1. Stand Base Sleds, Stretchers & Central Plinth ----
  const sledGeo = makeRoundedBox(L.sledW, L.sledH, L.sledLen, 0.016 * S, { segments: 2, smoothness: L.smoothness, taper: 0.92 });
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW + 0.016 * S, L.sledH * 0.92, 0.095 * S, 0.014 * S, { segments: 2, smoothness: 2.5 }));
  const postH = L.postTopY - L.sledH * 0.55;
  const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.015 * S, { segments: 2, smoothness: L.smoothness, taper: 0.92 });
  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.14 * S, L.postD + 0.022 * S, 0.012 * S, { segments: 2, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sled = markNamedPart(makeMesh(`stand_sled_${tag}`, sledGeo, matDarkWood));
    sled.position.set(sx * L.postX, L.sledH * 0.5, 0);
    animGroup.add(sled);

    for (const sz of [-1, 1]) {
      const ftag = sz > 0 ? 'f' : 'b';
      const cap = makeMesh(`stand_foot_cap_${tag}_${ftag}`, footCapGeo, matIron);
      cap.position.set(sx * L.postX, L.sledH * 0.46, sz * (L.sledLen * 0.5 - 0.038 * S));
      animGroup.add(cap);

      makeStrutBetween(
        `stand_buttress_${tag}_${ftag}`,
        [sx * L.postX, L.sledH * 0.72, sz * (L.sledLen * 0.37)],
        [sx * L.postX, L.axleY - 0.08 * S, sz * (L.postD * 0.22)],
        [0.032 * S, 0.026 * S],
        matDarkWood,
        { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matDarkWood));
    post.position.set(sx * L.postX, L.sledH * 0.55 + postH * 0.5, 0);
    animGroup.add(post);

    const trunnion = makeMesh(`stand_trunnion_${tag}`, trunnionGeo, matIron);
    trunnion.position.set(sx * L.postX, L.axleY, 0);
    animGroup.add(trunnion);

    for (const rz of [-0.038 * S, 0.038 * S]) {
      const riv = makeMesh(`trunnion_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.postX + L.postW * 0.5 + 0.011 * S), L.axleY + 0.032 * S, rz);
      animGroup.add(riv);
    }
  }
  sledGeo.dispose(); footCapGeo.dispose(); postGeo.dispose(); trunnionGeo.dispose();

  const stretcherGeo = makeRoundedBox(L.postX * 2.0 + 0.04 * S, 0.068 * S, 0.082 * S, 0.012 * S, { segments: 2, smoothness: L.smoothness });
  for (const sz of [-1, 1]) {
    const beam = markNamedPart(makeMesh(`stand_stretcher_${sz > 0 ? 'f' : 'b'}`, stretcherGeo, matDarkWood));
    beam.position.set(0, L.sledH * 0.62, sz * L.stretcherZ);
    animGroup.add(beam);
  }
  stretcherGeo.dispose();

  const plinthGeo = makeRoundedBox(L.postX * 1.12, 0.056 * S, L.stretcherZ * 2.0 + 0.06 * S, 0.012 * S, { segments: 2, smoothness: L.smoothness, taper: 0.94 });
  const plinth = markNamedPart(makeMesh('stand_center_plinth', plinthGeo, matWood));
  plinth.position.set(0, L.sledH * 0.52, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  // ---- 2. Structure Variant Details (fortress_aframe / imperial_arch / raider_tusk) ----
  const finialGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.060 * S, 0.025 * S], [0.042 * S, 0.055 * S],
    [0.054 * S, 0.095 * S], [0.036 * S, 0.135 * S], [0.010 * S, 0.165 * S], [0, 0.175 * S]
  ], 14);

  if (standStyle === 'fortress_aframe') {
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.07 * S, 0], [0.07 * S, 0], [0.045 * S, 0.12 * S], [-0.045 * S, 0.12 * S]],
      0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const ringGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const fin = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
      fin.position.set(sx * L.postX, L.postTopY - 0.012 * S, 0);
      animGroup.add(fin);

      const gusset = makeMesh(`post_gusset_${tag}`, gussetGeo, matIron);
      gusset.position.set(sx * L.postX, L.sledH * 0.85, L.postD * 0.5 + 0.004 * S);
      animGroup.add(gusset);

      const ring = makeMesh(`stand_carry_ring_${tag}`, ringGeo, matIron);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(sx * (L.postX + L.postW * 0.5 + 0.016 * S), L.axleY - 0.18 * S, 0);
      animGroup.add(ring);
    }
    gussetGeo.dispose(); ringGeo.dispose();
  } else if (standStyle === 'imperial_arch') {
    const beamOverhang = L.postX + 0.26 * S;
    const archPts = [
      [-beamOverhang, L.postTopY + 0.05 * S, 0],
      [-L.postX * 0.65, L.postTopY - 0.01 * S, 0],
      [0, L.postTopY - 0.02 * S, 0],
      [L.postX * 0.65, L.postTopY - 0.01 * S, 0],
      [beamOverhang, L.postTopY + 0.05 * S, 0]
    ];
    const archGeo = makeTaperedTube(archPts, [0.036 * S, 0.052 * S, 0.056 * S, 0.052 * S, 0.036 * S], 20, 10, { profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0] });
    const archMesh = markNamedPart(makeMesh('imperial_top_beam', archGeo, matWood));
    animGroup.add(archMesh);
    archGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.14 * S, -0.05 * S], [0.14 * S, -0.05 * S], [0.11 * S, 0.07 * S], [0, 0.13 * S], [-0.11 * S, 0.07 * S]],
      0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 2 }
    ));
    const crest = markNamedPart(makeMesh('imperial_crest', crestGeo, matBrass));
    crest.position.set(0, L.postTopY + 0.04 * S, 0);
    animGroup.add(crest);
    crestGeo.dispose();

    const crestGem = makeMesh('imperial_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matRune, false);
    crestGem.position.set(0, L.postTopY + 0.055 * S, 0.024 * S);
    animGroup.add(crestGem);

    const bannerGeo = makeBeveledExtrude(
      [[-0.068 * S, 0], [0.068 * S, 0], [0.056 * S, -0.26 * S], [0, -0.34 * S], [-0.056 * S, -0.26 * S]],
      0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    );
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.056 * S, 0.024 * S], [0.024 * S, 0.052 * S], [0, 0.056 * S]
    ], 10);
    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.postX + 0.18 * S);
      const banner = makeMesh(`imperial_banner_${tag}`, bannerGeo, matCloth);
      banner.position.set(bx, L.postTopY - 0.01 * S, 0);
      animGroup.add(banner);

      const cap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
      cap.position.set(sx * (beamOverhang - 0.03 * S), L.postTopY - 0.02 * S, 0);
      animGroup.add(cap);

      const core = makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matRune, false);
      core.position.set(sx * (beamOverhang - 0.03 * S), L.postTopY - 0.065 * S, 0);
      animGroup.add(core);
    }
    bannerGeo.dispose(); lanternCapGeo.dispose(); lanternCoreGeo.dispose();
  } else if (standStyle === 'raider_tusk') {
    const collarGeo = makeLatheProfile([
      [0, 0], [0.062 * S, 0], [0.066 * S, 0.045 * S], [0.054 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    const spikeGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.018 * S, 0.045 * S], [0, 0.088 * S]
    ], 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const collar = makeMesh(`tusk_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(sx * L.postX, L.postTopY - 0.015 * S, 0);
      animGroup.add(collar);

      const tuskPts = [
        [sx * L.postX, L.postTopY + 0.015 * S, 0],
        [sx * (L.postX + 0.09 * S), L.postTopY + 0.14 * S, 0.04 * S],
        [sx * (L.postX + 0.14 * S), L.postTopY + 0.31 * S, 0.09 * S],
        [sx * (L.postX + 0.06 * S), L.postTopY + 0.44 * S, 0.11 * S]
      ];
      const tuskGeo = makeTaperedTube(tuskPts, [0.044 * S, 0.036 * S, 0.022 * S, 0.005 * S], 14, 10);
      const tusk = markNamedPart(makeMesh(`raider_war_tusk_${tag}`, tuskGeo, matHorn));
      animGroup.add(tusk);
      tuskGeo.dispose();

      const spike = makeMesh(`raider_foot_spike_${tag}`, spikeGeo, matIron);
      spike.rotation.x = Math.PI * 0.5;
      spike.position.set(sx * L.postX, L.sledH * 0.48, L.sledLen * 0.5 + 0.002 * S);
      animGroup.add(spike);
    }
    collarGeo.dispose(); spikeGeo.dispose();

    const shieldBossGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.095 * S, 0.018 * S], [0.055 * S, 0.038 * S], [0, 0.048 * S]
    ], 14);
    const boss = makeMesh('raider_stretcher_boss', shieldBossGeo, matIron);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(0, L.sledH * 0.62, L.stretcherZ + 0.038 * S);
    animGroup.add(boss);
    shieldBossGeo.dispose();
  }
  finialGeo.dispose();

  // ---- 3. Articulated War Drum Barrel (`drum_pivot` -> `drum_tilt_offset`) ----
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.axleY, 0], {
    role: 'drum_trunnion',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] }
  }));
  const drumTiltOffset = makeOffsetGroup(drumPivot, 'drum_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const barrelProfile = [
    [0, -L.halfD * 0.88],
    [L.rHead, -L.halfD * 0.88],
    [L.rDrum, -L.halfD * 0.96],
    [L.rDrum * 1.03, -L.halfD * 0.65],
    [L.rBelly, 0],
    [L.rDrum * 1.03, L.halfD * 0.65],
    [L.rDrum, L.halfD * 0.96],
    [L.rHead, L.halfD * 0.88],
    [0, L.halfD * 0.88]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 28);
  const barrelMesh = markNamedPart(makeMesh('war_drum_barrel', barrelGeo, matWood));
  barrelMesh.rotation.x = Math.PI * 0.5;
  drumTiltOffset.add(barrelMesh);
  barrelGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, 0], [L.rHead * 0.99, 0], [L.rHead * 0.99, 0.016 * S], [L.rHead * 0.55, 0.022 * S], [0, 0.024 * S]
  ], 24);
  const headFront = markNamedPart(makeMesh('war_drum_head_f', headGeo, matSkin));
  headFront.rotation.x = Math.PI * 0.5;
  headFront.position.set(0, 0, L.halfD * 0.87);
  drumTiltOffset.add(headFront);

  const headBack = markNamedPart(makeMesh('war_drum_head_b', headGeo, matSkin));
  headBack.rotation.x = -Math.PI * 0.5;
  headBack.position.set(0, 0, -L.halfD * 0.87);
  drumTiltOffset.add(headBack);
  headGeo.dispose();

  const emblemDiam = L.rHead * 1.72;
  mountSurfaceDecal('drum_emblem_front', headFront, matEmblem, [emblemDiam, emblemDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: drumTiltOffset
  });
  mountSurfaceDecal('drum_emblem_back', headBack, matEmblem, [emblemDiam, emblemDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: drumTiltOffset
  });

  const rimHoopGeo = new THREE.TorusGeometry(L.rDrum * 1.015, 0.022 * S, 10, 28);
  const midHoopGeo = new THREE.TorusGeometry(L.rBelly * 1.006, 0.018 * S, 10, 28);
  for (const sz of [-1, 1]) {
    const hoop = makeMesh(`drum_rim_hoop_${sz > 0 ? 'f' : 'b'}`, rimHoopGeo, matIron);
    hoop.position.set(0, 0, sz * L.halfD * 0.78);
    drumTiltOffset.add(hoop);
  }
  const midHoop = makeMesh('drum_center_hoop', midHoopGeo, matBrass);
  drumTiltOffset.add(midHoop);
  rimHoopGeo.dispose(); midHoopGeo.dispose();

  // Chunky brass rim tacks + zig-zag tension ropes around perimeter
  const tackCount = 12;
  for (let i = 0; i < tackCount; i++) {
    const ang = (i / tackCount) * Math.PI * 2;
    const nextAng = ((i + 0.5) / tackCount) * Math.PI * 2;
    const tx = Math.cos(ang) * (L.rDrum * 1.028);
    const ty = Math.sin(ang) * (L.rDrum * 1.028);

    for (const sz of [-1, 1]) {
      const tack = makeMesh(`drum_tack_${i}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      tack.position.set(tx, ty, sz * L.halfD * 0.78);
      drumTiltOffset.add(tack);
    }

    const rRope = L.rBelly * 1.012;
    makeStrutBetween(
      `drum_rope_a_${i}`,
      [Math.cos(ang) * (L.rDrum * 1.02), Math.sin(ang) * (L.rDrum * 1.02), L.halfD * 0.76],
      [Math.cos(nextAng) * rRope, Math.sin(nextAng) * rRope, -L.halfD * 0.76],
      0.0085 * S,
      matRope,
      { embed: 0.008 * S, radialSeg: 6, parent: drumTiltOffset }
    );
  }
  rivetGeo.dispose();

  // Trunnion axle pins bridging drum belly into stand uprights (zero floating gap)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `drum_trunnion_pin_${tag}`,
      [sx * (L.rBelly - 0.03 * S), 0, 0],
      [sx * (L.postX + 0.015 * S), 0, 0],
      [0.034 * S, 0.028 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 10, parent: drumTiltOffset }
    );
  }

  // ---- 4. Articulated Tilt-Lock / Striker Lever (`lever_pivot`) ----
  const leverX = -(L.postX + L.postW * 0.5 + 0.016 * S);
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, L.axleY, 0], {
    role: 'tilt_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 35] },
    defaultOpenRatio: (drumTilt + 1.0) * 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [L.tiltRad * 0.9, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.032 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverHub.position.set(0.012 * S, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween(
    'lever_arm',
    [-0.015 * S, 0, 0],
    [-0.038 * S, 0.24 * S, 0.08 * S],
    [0.016 * S, 0.013 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: leverOffset }
  );

  const leverKnobGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.25, seed: 11 });
  const leverKnob = markNamedPart(makeMesh('lever_grip_pommel', leverKnobGeo, matCloth));
  leverKnob.position.set(-0.038 * S, 0.255 * S, 0.085 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const leverRune = makeMesh('lever_rune_cap', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matRune, false);
  leverRune.position.set(-0.038 * S, 0.295 * S, 0.095 * S);
  leverOffset.add(leverRune);

  // ---- 5. Optional Side Mallet Rack & Crossed War Mallets (`hasMalletRack`) ----
  if (hasMalletRack) {
    const rackX = L.postX + L.postW * 0.5 + 0.022 * S;
    const rackY = L.axleY - 0.14 * S;

    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.12 * S, 0.11 * S, 0.012 * S, { segments: 2, smoothness: 2.4 }));
    const holster = markNamedPart(makeMesh('mallet_holster', holsterGeo, matIron));
    holster.position.set(rackX, rackY, 0);
    animGroup.add(holster);
    holsterGeo.dispose();

    const shaftGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.018 * S, 0.08 * S], [0.013 * S, 0.34 * S], [0.016 * S, 0.38 * S], [0, 0.38 * S]
    ], 10);
    const beaterGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 1.15, seed: 19 });
    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.020 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);

    for (const [mIdx, mz, tiltZ, tiltX] of [[1, 0.026 * S, -0.14, 0.12], [2, -0.026 * S, -0.06, -0.14]]) {
      const mGroup = markNamedPart(makeOffsetGroup(animGroup, `war_mallet_${mIdx}`, {
        pos: [rackX + 0.012 * S, rackY - 0.04 * S, mz],
        rot: [tiltX, 0, tiltZ]
      }));
      const shaft = makeMesh(`mallet_shaft_${mIdx}`, shaftGeo, matWood);
      mGroup.add(shaft);

      const ferrule = makeMesh(`mallet_ferrule_${mIdx}`, ferruleGeo, matBrass);
      ferrule.position.set(0, 0.345 * S, 0);
      mGroup.add(ferrule);

      const beater = makeMesh(`mallet_head_${mIdx}`, beaterGeo, matCloth);
      beater.position.set(0, 0.405 * S, 0);
      mGroup.add(beater);
    }
    shaftGeo.dispose(); beaterGeo.dispose(); ferruleGeo.dispose();
  }

  // ---- 6. Sockets & Colliders ----
  addSocket('interior_socket', drumTiltOffset, [0, 0, L.halfD * 0.92 + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', drumTiltOffset, [0, L.rBelly + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.sledH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_war_drum_stand',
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