// Asset: war_drum | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy siege war drum on braced timber A-frame trestle with tension-laced barrel, painted clan drumheads, optional twin skinned war banners, lantern, and side-holstered mallets.

export const meta = {
  id: 'war_drum',
  name: 'Battle War Drum',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_instrument', 'rally_trigger', 'customizable_colorway'],
  sceneTags: ['war_drum', 'drum', 'dungeon', 'medieval', 'battle', 'prop', 'rally', 'music'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the drum barrel for attaching a signal lantern, trophy, or VFX rally aura',
    mallet_slot_l: 'Left side holster for a war drum mallet or striker tool',
    mallet_slot_r: 'Right side holster for a war drum mallet or striker tool',
    vfx_emitter: 'Front drumhead strike center for shockwave or sonic pulse VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_clan',
      options: ['crimson_clan', 'iron_vanguard', 'gilded_shogun']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasWarBanner: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMalletRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Clan War Drum',
      values: { colorway: 'crimson_clan', accentColor: '', drumRadius: 0.42, scale: 1.0, hasWarBanner: true, hasMalletRack: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Field Drum',
      values: { colorway: 'iron_vanguard', accentColor: '', drumRadius: 0.32, scale: 0.75, hasWarBanner: false, hasMalletRack: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Shogun Siege Drum',
      values: { colorway: 'gilded_shogun', accentColor: '', drumRadius: 0.54, scale: 1.30, hasWarBanner: true, hasMalletRack: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Rally Drum',
      values: { colorway: 'iron_vanguard', accentColor: '#FF9E2C', drumRadius: 0.44, scale: 1.0, hasWarBanner: true, hasMalletRack: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Striker Battledrum',
      values: { colorway: 'gilded_shogun', accentColor: '#00E5FF', drumRadius: 0.48, scale: 1.05, hasWarBanner: false, hasMalletRack: true, nightMode: false }
    }
  },
  relatedAssets: [
    'war_banner_standard',
    'iron_signal_brazier',
    'medieval_weapon_rack',
    'wooden_barricade_spikes'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_clan', 'iron_vanguard', 'gilded_shogun'], 'crimson_clan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumRadius = clamp(options.drumRadius, 0.32, 0.54, 0.42);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasWarBanner = options.hasWarBanner !== undefined ? Boolean(options.hasWarBanner) : true;
  const hasMalletRack = options.hasMalletRack !== undefined ? Boolean(options.hasMalletRack) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, drumRadius, scale: scaleVal, hasWarBanner, hasMalletRack, nightMode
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
    crimson_clan:  { wood: '#8B3E2F', woodDark: '#4D2B1F', hide: '#E9D6B5', rope: '#C5A26E', cloth: '#B82E3D', iron: '#3A404A', brass: '#D4A24C', rune: '#FF9E2C' },
    iron_vanguard: { wood: '#6A4E38', woodDark: '#3E332B', hide: '#DFD2BC', rope: '#A69072', cloth: '#2D5A9E', iron: '#343B46', brass: '#B6C0CC', rune: '#00E5FF' },
    gilded_shogun: { wood: '#7A2622', woodDark: '#3A211B', hide: '#EFE0C4', rope: '#D4AF5A', cloth: '#C93B4B', iron: '#2D3038', brass: '#E6B84C', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_clan;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rDrum = drumRadius * S;
  const rBelly = rDrum * 1.15;
  const drumLen = rDrum * 1.46;
  const halfLen = drumLen * 0.5;
  const skidH = 0.088 * S;
  const skidW = 0.112 * S;
  const skidLen = drumLen * 1.62;
  const postW = 0.092 * S;
  const postD = 0.102 * S;
  const postX = rBelly + 0.082 * S;
  const drumCenterY = rBelly + 0.24 * S;
  const postTopY = drumCenterY + 0.17 * S;
  const crossZ = skidLen * 0.34;
  const bannerPoleH = postTopY + 0.54 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rDrum, rBelly, drumLen, halfLen,
    skidH, skidW, skidLen, postW, postD, postX,
    drumCenterY, postTopY, crossZ, bannerPoleH, smoothK
  });

  const matWoodMain = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matHide = makeMat('mat_drum_hide', 'organic_skin', {
    color: pal.hide, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_drum_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_war_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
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
    const p = PALETTES[applied.colorway] || PALETTES.crimson_clan;
    const eHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.woodDark);
    if (matByName.mat_drum_hide) matByName.mat_drum_hide.color.set(p.hide);
    if (matByName.mat_drum_rope) matByName.mat_drum_rope.color.set(p.rope);
    if (matByName.mat_war_cloth) matByName.mat_war_cloth.color.set(p.cloth);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_rune) {
      matByName.mat_drum_rune.color.set(eHex);
      setDayEmissive(matByName.mat_drum_rune, eHex, 0.20);
      setNightEmissive(matByName.mat_drum_rune, eHex, 1.45);
    }
  });

  // ---- 1. Heavy Timber A-Frame Trestle Stand ----
  const standGroup = markNamedPart(makeGroup('trestle_stand'));
  animGroup.add(standGroup);

  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.016 * S, 2, L.smoothK, 0.94);
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH + 0.014 * S, 0.072 * S, 0.012 * S, 1, 3.0));
  const skidTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.045 * S, 0], [0.055 * S, 0], [0.088 * S, L.skidH * 0.72], [0.045 * S, L.skidH * 1.18], [-0.045 * S, L.skidH]],
    L.skidW * 0.88, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const postH = L.postTopY - L.skidH * 0.5;
  const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.015 * S, 2, L.smoothK, 0.92);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.095 * S, L.postD + 0.028 * S, 0.014 * S, 2, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.018 * S], [0.024 * S, 0.042 * S],
    [0.034 * S, 0.068 * S], [0.018 * S, 0.098 * S], [0, 0.118 * S]
  ], lodSeg(14, 10)));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, lodSeg(8, 6), lodSeg(6, 5));
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.054 * S, 0.016 * S], [0.032 * S, 0.028 * S], [0, 0.032 * S]
  ], lodSeg(14, 10)));
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(px, L.skidH * 0.5, 0);
    standGroup.add(skid);

    for (const sz of [-1, 1]) {
      const ftag = sz > 0 ? 'f' : 'b';
      const cap = makeMesh(`stand_skid_cap_${tag}_${ftag}`, skidCapGeo, matIron);
      cap.position.set(px, L.skidH * 0.5 + 0.004 * S, sz * (L.skidLen * 0.5 - 0.038 * S));
      standGroup.add(cap);

      const tip = makeMesh(`stand_skid_tip_${tag}_${ftag}`, skidTipGeo, matWoodDark);
      tip.position.set(px, 0.004 * S, sz * (L.skidLen * 0.5 - 0.015 * S));
      if (sz < 0) tip.rotation.y = Math.PI;
      standGroup.add(tip);

      const rvt = makeMesh(`stand_skid_rivet_${tag}_${ftag}`, rivetGeo, matBrass);
      rvt.position.set(px + sx * (L.skidW * 0.5 + 0.008 * S), L.skidH * 0.56, sz * (L.skidLen * 0.5 - 0.038 * S));
      standGroup.add(rvt);

      // Diagonal timber A-frame brace struts
      makeStrutBetween(
        `stand_brace_${tag}_${ftag}`,
        [px, L.skidH * 0.65, sz * L.crossZ],
        [px, L.drumCenterY - 0.10 * S, sz * (L.postD * 0.22)],
        [0.034 * S, 0.030 * S],
        matWoodDark,
        { embed: 0.024 * S, radialSeg: lodSeg(8, 6), parent: standGroup }
      );
    }

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWoodDark));
    post.position.set(px, L.skidH * 0.5 + postH * 0.5, 0);
    standGroup.add(post);

    const yoke = makeMesh(`stand_yoke_${tag}`, yokeGeo, matIron);
    yoke.position.set(px, L.drumCenterY, 0);
    standGroup.add(yoke);

    const finial = makeMesh(`stand_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.postTopY - 0.008 * S, 0);
    standGroup.add(finial);

    const boss = makeMesh(`stand_boss_${tag}`, bossGeo, matBrass);
    boss.position.set(px + sx * (L.postW * 0.5 + 0.006 * S), L.drumCenterY, 0);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    standGroup.add(boss);

    const runeGem = makeMesh(`stand_rune_${tag}`, runeGemGeo, matRune, false);
    runeGem.position.set(px + sx * (L.postW * 0.5 + 0.036 * S), L.drumCenterY, 0);
    standGroup.add(runeGem);
  }
  skidGeo.dispose(); skidCapGeo.dispose(); skidTipGeo.dispose(); postGeo.dispose();
  yokeGeo.dispose(); finialGeo.dispose(); bossGeo.dispose();

  // Cross-beams & central floor stretcher
  const beamSpan = L.postX * 2 + L.skidW * 0.72;
  const crossBeamGeo = makeRoundedBox(beamSpan, 0.072 * S, 0.078 * S, 0.012 * S, 2, L.smoothK);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.094 * S, 0.010 * S, 1, 3.0));
  for (const sz of [-1, 1]) {
    const ftag = sz > 0 ? 'f' : 'b';
    const beam = markNamedPart(makeMesh(`stand_crossbeam_${ftag}`, crossBeamGeo, matWoodDark));
    beam.position.set(0, L.skidH + 0.022 * S, sz * L.crossZ);
    standGroup.add(beam);

    for (const sx of [-1, 1]) {
      const collar = makeMesh(`stand_collar_${sx > 0 ? 'l' : 'r'}_${ftag}`, collarGeo, matIron);
      collar.position.set(sx * (L.postX - L.skidW * 0.65), L.skidH + 0.022 * S, sz * L.crossZ);
      standGroup.add(collar);
    }
  }
  crossBeamGeo.dispose(); collarGeo.dispose();

  const centerBraceGeo = makeRoundedBox(0.084 * S, 0.058 * S, L.crossZ * 2 + 0.04 * S, 0.010 * S, 2, L.smoothK);
  const centerBrace = makeMesh('stand_center_brace', centerBraceGeo, matWoodDark);
  centerBrace.position.set(0, L.skidH + 0.014 * S, 0);
  standGroup.add(centerBrace);
  centerBraceGeo.dispose();

  const centerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.14 * S, 0.008 * S, 1, 3.0));
  const centerPlate = makeMesh('stand_center_plate', centerPlateGeo, matIron);
  centerPlate.position.set(0, L.skidH + 0.046 * S, 0);
  standGroup.add(centerPlate);
  centerPlateGeo.dispose();

  // ---- 2. Articulated War Drum Barrel (Zeroed Rest Pose) ----
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumCenterY, 0], {
    role: 'drum_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] }
  }));
  const drumOffset = makeOffsetGroup(drumPivot, 'drum_tilt_offset', { rot: [0, 0, 0] });

  // Watertight barrel shell (revolved around Y, rotated +90 deg X so axis runs along Z)
  const barrelPairs = [
    [0, -L.halfLen],
    [L.rDrum * 0.94, -L.halfLen],
    [L.rDrum * 1.00, -L.halfLen * 0.94],
    [L.rBelly * 0.94, -L.halfLen * 0.62],
    [L.rBelly * 0.99, -L.halfLen * 0.28],
    [L.rBelly, 0],
    [L.rBelly * 0.99, L.halfLen * 0.28],
    [L.rBelly * 0.94, L.halfLen * 0.62],
    [L.rDrum * 1.00, L.halfLen * 0.94],
    [L.rDrum * 0.94, L.halfLen],
    [0, L.halfLen]
  ];
  const barrelGeo = makeLatheProfile(barrelPairs, lodSeg(26, 18), null, 38);
  const barrelMesh = markNamedPart(makeMesh('drum_barrel', barrelGeo, matWoodMain));
  barrelMesh.rotation.x = Math.PI * 0.5;
  drumOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Stretched rawhide front & back drumheads (slightly proud & softly domed)
  const rHead = L.rDrum * 0.95;
  const headPairs = [
    [0, 0],
    [rHead * 0.96, 0],
    [rHead, 0.012 * S],
    [rHead * 0.92, 0.022 * S],
    [rHead * 0.52, 0.026 * S],
    [0, 0.028 * S]
  ];
  const headGeo = makeLatheProfile(headPairs, lodSeg(24, 16), null, 45);
  const headFront = markNamedPart(makeMesh('drum_head_front', headGeo, matHide));
  headFront.rotation.x = Math.PI * 0.5;
  headFront.position.set(0, 0, L.halfLen - 0.008 * S);
  drumOffset.add(headFront);

  const headBack = markNamedPart(makeMesh('drum_head_back', headGeo, matHide));
  headBack.rotation.x = -Math.PI * 0.5;
  headBack.position.set(0, 0, -(L.halfLen - 0.008 * S));
  drumOffset.add(headBack);
  headGeo.dispose();

  // Circular Clan War-Crest Drumhead Decal (512px, clipCircle + shape: 'circle')
  const matDrumCrest = makeCanvasDecal('mat_drum_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);

    // Subtle weathered border wash
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.15, cx, cy, rad);
    grad.addColorStop(0, 'rgba(130, 82, 42, 0.04)');
    grad.addColorStop(0.76, 'rgba(92, 52, 24, 0.16)');
    grad.addColorStop(1, 'rgba(54, 28, 12, 0.36)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer double ring
    ctx2d.strokeStyle = '#3B1E14';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.cloth;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    // 8 radiating war-sun spikes
    ctx2d.fillStyle = '#3B1E14';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -rad * 0.68);
      ctx2d.lineTo(rad * 0.11, -rad * 0.34);
      ctx2d.lineTo(-rad * 0.11, -rad * 0.34);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    // Inner crimson war-crest ring & 3 curved tomoe/clan crescents
    ctx2d.fillStyle = pal.cloth;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F5E7CC';
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rad * 0.14, cy + Math.sin(a) * rad * 0.14, rad * 0.085, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.54, metalness: 0.06 });

  const decalDia = rHead * 1.76;
  mountSurfaceDecal('drum_crest_front', headFront, matDrumCrest, [decalDia, decalDia], {
    face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: drumOffset
  });
  mountSurfaceDecal('drum_crest_back', headBack, matDrumCrest, [decalDia, decalDia], {
    face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: drumOffset
  });

  // Forged Iron Compression Hoops & Central Belly Band
  const outerHoopGeo = new THREE.TorusGeometry(L.rDrum * 1.015, 0.022 * S, lodSeg(10, 8), lodSeg(26, 18));
  const bellyBandGeo = new THREE.TorusGeometry(L.rBelly + 0.008 * S, 0.018 * S, lodSeg(10, 8), lodSeg(26, 18));
  for (const sz of [-1, 1]) {
    const hoop = markNamedPart(makeMesh(`drum_hoop_${sz > 0 ? 'f' : 'b'}`, outerHoopGeo, matIron));
    hoop.position.set(0, 0, sz * L.halfLen * 0.88);
    drumOffset.add(hoop);
  }
  const bellyBand = markNamedPart(makeMesh('drum_belly_band', bellyBandGeo, matIron));
  drumOffset.add(bellyBand);
  outerHoopGeo.dispose(); bellyBandGeo.dispose();

  // Chunky 1.5x Brass Rim Studs & Zig-Zag Tension Rope Lacing
  const studCount = 12;
  const ropeZ = L.halfLen * 0.84;
  const rRopeEnd = L.rDrum * 1.035;
  const rRopeMid = L.rBelly + 0.024 * S;

  for (let i = 0; i < studCount; i++) {
    const ang = (i / studCount) * Math.PI * 2;
    const angNext = ((i + 0.5) / studCount) * Math.PI * 2;
    const angMid = (ang + angNext) * 0.5;

    for (const sz of [-1, 1]) {
      const stud = makeMesh(`drum_stud_${sz > 0 ? 'f' : 'b'}_${i}`, rivetGeo, matBrass);
      stud.position.set(Math.cos(ang) * (L.rDrum * 1.03), Math.sin(ang) * (L.rDrum * 1.03), sz * L.halfLen * 0.90);
      drumOffset.add(stud);
    }

    // Zig-zag braided rope curving smoothly over the barrel belly (zero clipping)
    const pStart = [Math.cos(ang) * rRopeEnd, Math.sin(ang) * rRopeEnd, ropeZ];
    const pMid = [Math.cos(angMid) * rRopeMid, Math.sin(angMid) * rRopeMid, 0];
    const pEnd = [Math.cos(angNext) * rRopeEnd, Math.sin(angNext) * rRopeEnd, -ropeZ];
    const ropeGeo = makeTaperedTube([pStart, pMid, pEnd], 0.011 * S, lodSeg(8, 6), lodSeg(6, 5));
    const ropeMesh = makeMesh(`drum_rope_a_${i}`, ropeGeo, matRope);
    drumOffset.add(ropeMesh);
    ropeGeo.dispose();

    const angBack = ((i + 1.0) / studCount) * Math.PI * 2;
    const angMidB = (angNext + angBack) * 0.5;
    const pStartB = [Math.cos(angNext) * rRopeEnd, Math.sin(angNext) * rRopeEnd, -ropeZ];
    const pMidB = [Math.cos(angMidB) * rRopeMid, Math.sin(angMidB) * rRopeMid, 0];
    const pEndB = [Math.cos(angBack) * rRopeEnd, Math.sin(angBack) * rRopeEnd, ropeZ];
    const ropeGeoB = makeTaperedTube([pStartB, pMidB, pEndB], 0.011 * S, lodSeg(8, 6), lodSeg(6, 5));
    const ropeMeshB = makeMesh(`drum_rope_b_${i}`, ropeGeoB, matRope);
    drumOffset.add(ropeMeshB);
    ropeGeoB.dispose();
  }

  // Twin Trunnion Axles bridging drum barrel directly into the A-frame yokes
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `drum_trunnion_${tag}`,
      [sx * (L.rBelly * 0.86), 0, 0],
      [sx * L.postX, 0, 0],
      0.028 * S,
      matIron,
      { embed: 0.025 * S, radialSeg: lodSeg(10, 8), parent: drumOffset }
    );
  }

  // Top Belly Saddle Crest, Carrying Ring & Glowing Rune Gem (Top-Down Hero Accent)
  const topCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.8));
  const topCrest = markNamedPart(makeMesh('drum_top_crest', topCrestGeo, matIron));
  topCrest.position.set(0, L.rBelly + 0.010 * S, 0);
  drumOffset.add(topCrest);
  topCrestGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(0.044 * S, 0.011 * S, lodSeg(8, 6), lodSeg(16, 12));
  const topRing = makeMesh('drum_top_ring', topRingGeo, matBrass);
  topRing.position.set(0, L.rBelly + 0.056 * S, 0);
  drumOffset.add(topRing);
  topRingGeo.dispose();

  const topGem = makeMesh('drum_top_rune', runeGemGeo, matRune, false);
  topGem.position.set(0, L.rBelly + 0.028 * S, 0.052 * S);
  drumOffset.add(topGem);
  runeGemGeo.dispose();
  rivetGeo.dispose();

  // ---- 3. Structure Knob: Twin War Banners & Signal Lantern ----
  if (hasWarBanner) {
    const bannerZ = -0.115 * S;
    const spearGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.026 * S, 0.022 * S], [0.014 * S, 0.042 * S],
      [0.032 * S, 0.088 * S], [0.016 * S, 0.155 * S], [0, 0.21 * S]
    ], lodSeg(10, 8)));
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.068 * S, 0.010 * S, 1, 2.8));

    const matBannerDecal = makeCanvasDecal('mat_banner_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.22);
      ctx2d.lineTo(w * 0.72, h * 0.50);
      ctx2d.lineTo(w * 0.5, h * 0.78);
      ctx2d.lineTo(w * 0.28, h * 0.50);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 128, height: 256, roughness: 0.78, metalness: 0.08 });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const poleX = sx * (L.postX + 0.022 * S);

      const sock = makeMesh(`banner_socket_${tag}`, socketGeo, matIron);
      sock.position.set(poleX, L.skidH + 0.038 * S, bannerZ);
      standGroup.add(sock);

      makeStrutBetween(
        `banner_pole_${tag}`,
        [poleX, L.skidH * 0.6, bannerZ],
        [poleX, L.bannerPoleH, bannerZ],
        [0.019 * S, 0.015 * S],
        matWoodDark,
        { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: standGroup }
      );

      // Tie bracket linking pole cleanly to the upright post
      makeStrutBetween(
        `banner_tie_${tag}`,
        [sx * L.postX, L.postTopY - 0.06 * S, 0],
        [poleX, L.postTopY - 0.06 * S, bannerZ],
        0.016 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: lodSeg(6, 5), parent: standGroup }
      );

      const spear = makeMesh(`banner_finial_${tag}`, spearGeo, matBrass);
      spear.position.set(poleX, L.bannerPoleH - 0.012 * S, bannerZ);
      standGroup.add(spear);

      // Outward horizontal crossbar + skinned pennant cloth
      const barY = L.bannerPoleH - 0.065 * S;
      const barOutX = poleX + sx * 0.24 * S;
      makeStrutBetween(
        `banner_bar_${tag}`,
        [poleX, barY, bannerZ],
        [barOutX, barY, bannerZ],
        0.013 * S,
        matIron,
        { embed: 0.014 * S, radialSeg: lodSeg(6, 5), parent: standGroup }
      );

      const penW = 0.20 * S;
      const penH = 0.44 * S;
      const penGeo = makeSubdividedSheet(penW, penH, 0.007 * S, {
        segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
        curveZ: -0.028 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
      });
      const penPivot = markNamedPart(mountPivotAtLocal(`banner_${tag}_pivot`, standGroup, [poleX + sx * 0.12 * S, barY - 0.008 * S, bannerZ], {
        role: 'cloth_chain',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-15, 15] }
      }));
      const penRig = bindAutoSkinByAxis(`banner_cloth_${tag}`, penGeo, matCloth, {
        boneCount: 3, bonePrefix: `banner_${tag}`, axis: 'y', invert: true, pinRoot: true, parent: penPivot
      });
      if (penRig && penRig.mesh) penRig.mesh.receiveShadow = false;
      penGeo.dispose();

      // Asymmetric hanging iron war lantern on left pole (+X)
      if (sx > 0) {
        const lanX = barOutX - 0.02 * S;
        const lanTopY = barY - 0.065 * S;
        makeStrutBetween(
          'lantern_chain',
          [lanX, barY, bannerZ],
          [lanX, lanTopY, bannerZ],
          0.008 * S,
          matIron,
          { embed: 0.012 * S, radialSeg: 6, parent: standGroup }
        );
        const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
          [0, 0], [0.056 * S, 0], [0.044 * S, 0.024 * S], [0.016 * S, 0.045 * S], [0, 0.052 * S]
        ], lodSeg(10, 8)));
        const lanCap = makeMesh('lantern_cap', lanCapGeo, matIron);
        lanCap.position.set(lanX, lanTopY - 0.044 * S, bannerZ);
        standGroup.add(lanCap);
        lanCapGeo.dispose();

        const lanCoreGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.068 * S, 0.014 * S, 1, 2.4);
        const lanCore = markNamedPart(makeMesh('lantern_core', lanCoreGeo, matRune, false));
        lanCore.position.set(lanX, lanTopY - 0.088 * S, bannerZ);
        standGroup.add(lanCore);
        lanCoreGeo.dispose();

        const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.082 * S, 0.006 * S, 1, 3.0));
        const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lanX, lanTopY - 0.142 * S, bannerZ);
        standGroup.add(lanBase);
        lanBaseGeo.dispose();
      }
    }
    spearGeo.dispose(); socketGeo.dispose();
    if (matBannerDecal && matBannerDecal.dispose) matBannerDecal.dispose();
  }

  // ---- 4. Structure Knob: Side-Holstered War Mallets & Front Bumper Spikes ----
  if (hasMalletRack) {
    const malletHeadGeo = makeLatheProfile([
      [0, -0.052 * S], [0.032 * S, -0.048 * S], [0.052 * S, -0.022 * S],
      [0.056 * S, 0], [0.052 * S, 0.022 * S], [0.032 * S, 0.048 * S], [0, 0.052 * S]
    ], lodSeg(14, 10));
    const malletShaftGeo = makeLatheProfile([
      [0, -0.22 * S], [0.016 * S, -0.215 * S], [0.013 * S, -0.14 * S],
      [0.014 * S, 0.04 * S], [0.018 * S, 0.16 * S], [0.014 * S, 0.18 * S], [0, 0.185 * S]
    ], lodSeg(10, 8));
    const malletGripGeo = makeLatheProfile([
      [0, -0.19 * S], [0.018 * S, -0.185 * S], [0.018 * S, -0.05 * S], [0, -0.045 * S]
    ], lodSeg(10, 8));
    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.008 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const hx = sx * (L.postX + L.postW * 0.5 + 0.024 * S);
      const hy = L.drumCenterY - 0.14 * S;
      const hz = 0.055 * S;

      const hook = makeMesh(`mallet_hook_${tag}`, hookGeo, matIron);
      hook.position.set(hx - sx * 0.012 * S, hy, hz);
      standGroup.add(hook);

      const malletGroup = markNamedPart(makeGroup(`war_mallet_${tag}`));
      malletGroup.position.set(hx + sx * 0.010 * S, hy + 0.04 * S, hz);
      malletGroup.rotation.set(0.14 + (rand() - 0.5) * 0.06, 0, sx * -0.08);
      standGroup.add(malletGroup);

      const shaft = makeMesh(`mallet_shaft_${tag}`, malletShaftGeo, matWoodMain);
      malletGroup.add(shaft);

      const grip = makeMesh(`mallet_grip_${tag}`, malletGripGeo, matHide);
      malletGroup.add(grip);

      const head = makeMesh(`mallet_head_${tag}`, malletHeadGeo, matCloth);
      head.position.set(0, 0.195 * S, 0);
      malletGroup.add(head);

      const pommel = makeMesh(`mallet_pommel_${tag}`, new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12), matBrass);
      pommel.position.set(0, -0.228 * S, 0);
      malletGroup.add(pommel);
    }
    malletHeadGeo.dispose(); malletShaftGeo.dispose(); malletGripGeo.dispose(); hookGeo.dispose();

    // Front iron defensive bumper bar with 3 faceted iron spikes
    const guardZ = L.skidLen * 0.46;
    const guardBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.04 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 3.0));
    const guardBar = markNamedPart(makeMesh('front_guard_bar', guardBarGeo, matIron));
    guardBar.position.set(0, L.skidH * 0.58, guardZ);
    standGroup.add(guardBar);
    guardBarGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.088 * S, 4)));
    for (const [si, gx] of [[1, -L.postX * 0.55], [2, 0], [3, L.postX * 0.55]]) {
      const spike = makeMesh(`front_guard_spike_${si}`, spikeGeo, matIron);
      spike.rotation.x = Math.PI * 0.5;
      spike.position.set(gx, L.skidH * 0.58, guardZ + 0.048 * S);
      standGroup.add(spike);
    }
    spikeGeo.dispose();
  }

  // ---- 5. Standard Sockets & Colliders ----
  addSocket('top_stack', drumOffset, [0, L.rBelly + 0.065 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('mallet_slot_l', animGroup, [L.postX + L.postW * 0.5 + 0.038 * S, L.drumCenterY - 0.10 * S, 0.055 * S], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('mallet_slot_r', animGroup, [-(L.postX + L.postW * 0.5 + 0.038 * S), L.drumCenterY - 0.10 * S, 0.055 * S], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('vfx_emitter', drumOffset, [0, 0, L.halfLen + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(standGroup, {
    name: 'col_war_drum_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drumOffset, {
    name: 'col_war_drum_barrel',
    type: 'capsule',
    axis: 'z',
    parentNode: drumOffset,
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