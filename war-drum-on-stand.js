// Asset: war_drum_on_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Coopered war drum suspended on trunnions in a timber A-frame sled stand with tension ropes, brass tacks, war-crest decals, and optional mallet rack + pennant.

export const meta = {
  id: 'war_drum_on_stand',
  name: 'War Drum on Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_trigger', 'customizable_colorway', 'sound_emitter'],
  sceneTags: ['dungeon', 'war_drum', 'medieval', 'battlefield', 'prop', 'percussion', 'viking', 'castle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of drum barrel for stacking banners, lanterns, or status VFX',
    vfx_impact: 'Front drumhead center for strike shockwave and sonic ring VFX',
    slot_1: 'Right post holster mount for war mallets or side tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ironclad_oak',
      options: ['ironclad_oak', 'crimson_shogun', 'nordic_bronze']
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
      max: 0.54,
      step: 0.02
    },
    hasMalletRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ironclad Siege Drum',
      values: { colorway: 'ironclad_oak', accentColor: '', drumRadius: 0.44, hasMalletRack: true, tiltAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Camp Drum',
      values: { colorway: 'nordic_bronze', accentColor: '', drumRadius: 0.34, hasMalletRack: false, tiltAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Shogun Taiko Drum',
      values: { colorway: 'crimson_shogun', accentColor: '', drumRadius: 0.54, hasMalletRack: true, tiltAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Night Rally Drum',
      values: { colorway: 'ironclad_oak', accentColor: '#FF9E2C', drumRadius: 0.46, hasMalletRack: true, tiltAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tilted Ceremonial Drum',
      values: { colorway: 'crimson_shogun', accentColor: '#FF3B6B', drumRadius: 0.50, hasMalletRack: false, tiltAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'battlefield_war_horn',
    'iron_brazier_stand',
    'wooden_weapon_rack',
    'fortress_war_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ironclad_oak', 'crimson_shogun', 'nordic_bronze'], 'ironclad_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumRadius = clamp(options.drumRadius, 0.34, 0.54, 0.44);
  const hasMalletRack = options.hasMalletRack !== undefined ? Boolean(options.hasMalletRack) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumRadius, hasMalletRack, tiltAmount, nightMode, scale: scaleVal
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
    ironclad_oak:   { drumWood: '#8A5630', standWood: '#5E3B20', hide: '#E8D5B0', rope: '#C9AD7C', iron: '#3A414A', brass: '#D4A24C', banner: '#B8323E', rune: '#FF9E2C', crestInk: '#3A2314' },
    crimson_shogun: { drumWood: '#9E2B25', standWood: '#3B2822', hide: '#F2E3C6', rope: '#D8C298', iron: '#2D3138', brass: '#E2B448', banner: '#C93B4B', rune: '#FF3B6B', crestInk: '#7A1916' },
    nordic_bronze:  { drumWood: '#6E4A2E', standWood: '#4A3628', hide: '#DFC9A2', rope: '#B89E72', iron: '#444E58', brass: '#C78E42', banner: '#2E5E8A', rune: '#00E5FF', crestInk: '#243442' }
  };
  const pal = PALETTES[colorway] || PALETTES.ironclad_oak;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rDrum = drumRadius * S;
  const rHead = rDrum * 0.85;
  const drumLen = rDrum * 1.46;
  const drumHalfLen = drumLen * 0.5;
  const rSwing = Math.hypot(rHead + 0.032 * S, drumHalfLen + 0.025 * S);
  const sledH = 0.095 * S;
  const sledW = 0.115 * S;
  const sledHalfL = rDrum * 1.15 + 0.14 * S;
  const stretcherH = 0.082 * S;
  const stretcherY = sledH + stretcherH * 0.5 + 0.02 * S;
  const stretcherTopY = stretcherY + stretcherH * 0.5;
  const axleY = stretcherTopY + rSwing + 0.075 * S;
  const postW = 0.105 * S;
  const postD = 0.115 * S;
  const postX = rDrum + 0.028 * S + postW * 0.5 + 0.058 * S;
  const postTopY = axleY + 0.17 * S;
  const rAxle = 0.028 * S;
  const tiltRad = tiltAmount * 0.58;

  const L = strictLayout({
    S, rDrum, rHead, drumLen, drumHalfLen, rSwing,
    sledH, sledW, sledHalfL, stretcherH, stretcherY, stretcherTopY,
    axleY, postW, postD, postX, postTopY, rAxle, tiltRad,
    hasMalletRack
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matDrumWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.drumWood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.standWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matHide = makeMat('mat_drum_hide', 'organic_skin', {
    color: pal.hide, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_drum_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matBanner = makeMat('mat_drum_banner', 'cloth_accent', {
    color: pal.banner, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_drum_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ironclad_oak;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.drumWood);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
    if (matByName.mat_drum_hide) matByName.mat_drum_hide.color.set(p.hide);
    if (matByName.mat_drum_rope) matByName.mat_drum_rope.color.set(p.rope);
    if (matByName.mat_drum_banner) matByName.mat_drum_banner.color.set(p.banner);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_rune) {
      matByName.mat_drum_rune.color.set(gHex);
      setDayEmissive(matByName.mat_drum_rune, gHex, 0.20);
      setNightEmissive(matByName.mat_drum_rune, gHex, 1.45);
    }
  });

  // ---- 1. Timber Sled Stand & Joinery ----
  const sledPts = [
    [-L.sledHalfL, L.sledH * 0.45],
    [-L.sledHalfL * 0.84, 0],
    [L.sledHalfL * 0.84, 0],
    [L.sledHalfL, L.sledH * 0.45],
    [L.sledHalfL * 0.90, L.sledH * 1.18],
    [L.sledHalfL * 0.64, L.sledH],
    [-L.sledHalfL * 0.64, L.sledH],
    [-L.sledHalfL * 0.90, L.sledH * 1.18]
  ];
  const sledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sledPts, L.sledW, 0.014 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const postH = L.postTopY - L.sledH * 0.45;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.016 * S, 2, smoothVal, 0.92));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW + 0.018 * S, L.sledH * 0.72, 0.095 * S, 0.012 * S, 1, 2.8));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.055 * S, L.postD + 0.022 * S, 0.010 * S, 1, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.058 * S, 0],
    [0.064 * S, 0.022 * S],
    [0.044 * S, 0.042 * S],
    [0.052 * S, 0.072 * S],
    [0.028 * S, 0.105 * S],
    [0, 0.135 * S]
  ], 14));
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sled = markNamedPart(makeMesh(`stand_sled_${tag}`, sledGeo, matStandWood));
    sled.position.set(sx * L.postX, 0, 0);
    animGroup.add(sled);

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matStandWood));
    post.position.set(sx * L.postX, L.sledH * 0.45 + postH * 0.5, 0);
    animGroup.add(post);

    const finial = makeMesh(`stand_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(sx * L.postX, L.postTopY - 0.008 * S, 0);
    animGroup.add(finial);

    const topCollar = makeMesh(`stand_collar_top_${tag}`, collarGeo, matIron);
    topCollar.position.set(sx * L.postX, L.axleY, 0);
    animGroup.add(topCollar);

    const lowCollar = makeMesh(`stand_collar_low_${tag}`, collarGeo, matIron);
    lowCollar.position.set(sx * L.postX, L.stretcherY + 0.055 * S, 0);
    animGroup.add(lowCollar);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`stand_shoe_${tag}_${zTag}`, shoeGeo, matIron);
      shoe.position.set(sx * L.postX, L.sledH * 0.62, sz * (L.sledHalfL * 0.80));
      animGroup.add(shoe);

      makeStrutBetween(
        `stand_brace_${tag}_${zTag}`,
        [sx * L.postX, L.sledH * 0.72, sz * (L.sledHalfL * 0.62)],
        [sx * L.postX, L.axleY * 0.64, sz * (L.postD * 0.25)],
        [0.036 * S, 0.032 * S],
        matStandWood,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );

      const bolt = makeMesh(`stand_bolt_${tag}_${zTag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.postX + L.postW * 0.5 + 0.012 * S), L.axleY, sz * (L.postD * 0.34));
      animGroup.add(bolt);
    }

    const bearingCap = makeMesh(`stand_bearing_cap_${tag}`, bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.048 * S, 0.022 * S], [0.032 * S, 0.034 * S], [0, 0.036 * S]
    ], 12)), matBrass);
    bearingCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bearingCap.position.set(sx * (L.postX + L.postW * 0.5 + 0.008 * S), L.axleY, 0);
    animGroup.add(bearingCap);

    const trunnionGem = makeMesh(`stand_trunnion_rune_${tag}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matRune, false);
    trunnionGem.position.set(sx * (L.postX + L.postW * 0.5 + 0.044 * S), L.axleY, 0);
    animGroup.add(trunnionGem);
  }
  sledGeo.dispose(); postGeo.dispose(); shoeGeo.dispose(); collarGeo.dispose(); finialGeo.dispose(); boltGeo.dispose();

  const stretcherSpan = L.postX * 2 + L.postW + 0.11 * S;
  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(stretcherSpan, L.stretcherH, 0.072 * S, 0.012 * S, 2, smoothVal));
  const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.stretcherH * 1.45, 0.028 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const stretcher = markNamedPart(makeMesh(`stand_stretcher_${zTag}`, stretcherGeo, matStandWood));
    stretcher.position.set(0, L.stretcherY, sz * 0.145 * S);
    animGroup.add(stretcher);

    for (const sx of [-1, 1]) {
      const wedge = makeMesh(`stand_tenon_wedge_${sx > 0 ? 'l' : 'r'}_${zTag}`, wedgeGeo, matIron);
      wedge.position.set(sx * (L.postX + L.postW * 0.5 + 0.032 * S), L.stretcherY, sz * 0.145 * S);
      wedge.rotation.z = sx * -0.14;
      animGroup.add(wedge);
    }
  }
  stretcherGeo.dispose(); wedgeGeo.dispose();

  const centerBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.stretcherH * 0.65, 0.36 * S, 0.014 * S, 2, 2.6));
  const centerBridge = markNamedPart(makeMesh('stand_center_hearth', centerBridgeGeo, matIron));
  centerBridge.position.set(0, L.stretcherY + 0.012 * S, 0);
  animGroup.add(centerBridge);
  centerBridgeGeo.dispose();

  const hearthCore = makeMesh('stand_hearth_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))), matRune, false);
  hearthCore.scale.set(1.25, 0.55, 1.25);
  hearthCore.position.set(0, L.stretcherY + L.stretcherH * 0.42, 0);
  animGroup.add(hearthCore);

  // ---- 2. Articulated War Drum Assembly (Zeroed drum_pivot + Tilt Offset) ----
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.axleY, 0], {
    role: 'drum_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 25] },
    defaultOpenRatio: tiltAmount
  }));
  const drumOffset = makeOffsetGroup(drumPivot, 'drum_tilt_offset', { rot: [-L.tiltRad, 0, 0] });

  // Coopered bulging barrel shell (lathe along Y, rotated +90 deg X so +Y -> +Z)
  const barrelPairs = [
    [0, -L.drumHalfLen],
    [L.rHead * 0.96, -L.drumHalfLen],
    [L.rHead * 1.01, -L.drumHalfLen * 0.88],
    [L.rDrum * 0.96, -L.drumHalfLen * 0.54],
    [L.rDrum, 0],
    [L.rDrum * 0.96, L.drumHalfLen * 0.54],
    [L.rHead * 1.01, L.drumHalfLen * 0.88],
    [L.rHead * 0.96, L.drumHalfLen],
    [0, L.drumHalfLen]
  ];
  const barrelGeo = makeLatheProfile(barrelPairs, 24);
  const barrelMesh = markNamedPart(makeMesh('drum_barrel', barrelGeo, matDrumWood));
  barrelMesh.rotation.x = Math.PI * 0.5;
  drumOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Three forged iron hoops around barrel
  const makeHoopGeo = (rInner, rOuter, halfW) => bakeConvexEdgeHighlight(makeLatheProfile([
    [rInner, -halfW],
    [rOuter, -halfW * 0.88],
    [rOuter, halfW * 0.88],
    [rInner, halfW],
    [rInner, -halfW]
  ], 24));
  const endHoopGeo = makeHoopGeo(L.rHead * 0.96, L.rHead * 1.045, 0.036 * S);
  const midHoopGeo = makeHoopGeo(L.rDrum * 0.985, L.rDrum + 0.018 * S, 0.034 * S);
  for (const sz of [-1, 1]) {
    const hoop = makeMesh(`drum_hoop_${sz > 0 ? 'f' : 'b'}`, endHoopGeo, matIron);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, 0, sz * L.drumHalfLen * 0.84);
    drumOffset.add(hoop);
  }
  const midHoop = makeMesh('drum_hoop_mid', midHoopGeo, matIron);
  midHoop.rotation.x = Math.PI * 0.5;
  drumOffset.add(midHoop);
  endHoopGeo.dispose(); midHoopGeo.dispose();

  // Front and back taut hide drumheads
  const headGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rHead * 0.94, -0.010 * S],
    [L.rHead * 0.96, 0.008 * S],
    [L.rHead * 0.88, 0.012 * S],
    [0, 0.014 * S]
  ], 24);
  const headFront = markNamedPart(makeMesh('drum_head_front', headGeo, matHide));
  headFront.rotation.x = Math.PI * 0.5;
  headFront.position.set(0, 0, L.drumHalfLen);
  drumOffset.add(headFront);

  const headBack = markNamedPart(makeMesh('drum_head_back', headGeo, matHide));
  headBack.rotation.x = -Math.PI * 0.5;
  headBack.position.set(0, 0, -L.drumHalfLen);
  drumOffset.add(headBack);
  headGeo.dispose();

  // High-contrast circular war-crest decals on both drumheads
  const drawWarCrest = (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = Math.min(w, h) * 0.46;
    ctx2d.clearRect(0, 0, w, h);

    // Outer weathered ring
    ctx2d.strokeStyle = pal.crestInk;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    // Inner accent ring
    ctx2d.strokeStyle = pal.banner;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.74, 0, Math.PI * 2);
    ctx2d.stroke();

    // 8 radial war-sun spikes
    ctx2d.fillStyle = pal.crestInk;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -rMax * 0.72);
      ctx2d.lineTo(rMax * 0.09, -rMax * 0.32);
      ctx2d.lineTo(-rMax * 0.09, -rMax * 0.32);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    // Central triple-comma / war shield core
    ctx2d.fillStyle = pal.banner;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.30, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.hide;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  };

  const matCrestDecal = makeCanvasDecal('mat_drum_crest_decal', drawWarCrest, {
    width: 256, height: 256, clipCircle: true, roughness: 0.66, metalness: 0.04
  });
  const decalDia = L.rHead * 1.62;
  mountSurfaceDecal('drum_crest_front', headFront, matCrestDecal, [decalDia, decalDia], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: drumOffset
  });
  mountSurfaceDecal('drum_crest_back', headBack, matCrestDecal, [decalDia, decalDia], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: drumOffset
  });

  // Chunky 1.5x brass tacks + zig-zag rawhide tension ropes
  const tackGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const tackCount = 12;
  const rTackRing = L.rHead * 1.032;
  const zHoop = L.drumHalfLen * 0.84;
  const ropePtsF = [];
  const ropePtsB = [];

  for (let i = 0; i < tackCount; i++) {
    const ang = (i / tackCount) * Math.PI * 2;
    const cx = Math.cos(ang);
    const cy = Math.sin(ang);
    for (const sz of [-1, 1]) {
      const tack = makeMesh(`drum_tack_${sz > 0 ? 'f' : 'b'}_${i + 1}`, tackGeo, matBrass);
      tack.position.set(cx * rTackRing, cy * rTackRing, sz * zHoop);
      drumOffset.add(tack);
    }
    const rRopeAnchor = L.rHead * 1.038;
    ropePtsF.push([cx * rRopeAnchor, cy * rRopeAnchor, zHoop]);
    const angBack = ((i + 0.5) / tackCount) * Math.PI * 2;
    ropePtsB.push([Math.cos(angBack) * rRopeAnchor, Math.sin(angBack) * rRopeAnchor, -zHoop]);
  }
  tackGeo.dispose();

  for (let i = 0; i < tackCount; i++) {
    const pF = ropePtsF[i];
    const pB = ropePtsB[i];
    const pFNext = ropePtsF[(i + 1) % tackCount];
    makeStrutBetween(`drum_rope_a_${i + 1}`, pF, pB, 0.009 * S, matRope, { embed: 0.004 * S, radialSeg: 6, parent: drumOffset });
    makeStrutBetween(`drum_rope_b_${i + 1}`, pB, pFNext, 0.009 * S, matRope, { embed: 0.004 * S, radialSeg: 6, parent: drumOffset });
  }

  // Trunnion axles bridging drum barrel into stand uprights + side carry rings
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `drum_trunnion_axle_${tag}`,
      [sx * (L.rDrum - 0.03 * S), 0, 0],
      [sx * (L.postX + 0.015 * S), 0, 0],
      L.rAxle,
      matIron,
      { embed: 0.015 * S, radialSeg: 10, parent: drumOffset }
    );

    const bossPlate = makeMesh(`drum_trunnion_boss_${tag}`, bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.064 * S, 0.022 * S], [0.044 * S, 0.028 * S], [0, 0.028 * S]
    ], 12)), matBrass);
    bossPlate.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bossPlate.position.set(sx * (L.rDrum + 0.006 * S), 0, 0);
    drumOffset.add(bossPlate);

    const carryRing = makeMesh(`drum_carry_ring_${tag}`, ringGeo, matBrass);
    carryRing.rotation.y = Math.PI * 0.5;
    carryRing.position.set(sx * (L.rDrum * 0.72), L.rDrum * 0.72, 0);
    drumOffset.add(carryRing);
  }
  ringGeo.dispose();

  // ---- 3. Optional Structure: Asymmetric Mallet Holster + Pair of Mallets & Left War Pennant ----
  if (L.hasMalletRack) {
    const rackX = -L.postX - L.postW * 0.5 - 0.012 * S;
    const rackBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.042 * S, 0.16 * S, 0.008 * S, 1, 2.8));
    for (const [bIdx, by] of [[1, L.axleY - 0.10 * S], [2, L.axleY - 0.28 * S]]) {
      const bracket = makeMesh(`mallet_rack_bracket_${bIdx}`, rackBracketGeo, matIron);
      bracket.position.set(rackX - 0.022 * S, by, 0);
      animGroup.add(bracket);
    }
    rackBracketGeo.dispose();

    const shaftGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.012 * S],
      [0.013 * S, 0.035 * S],
      [0.014 * S, 0.28 * S],
      [0.016 * S, 0.36 * S],
      [0, 0.37 * S]
    ], 10);
    const malletHeadGeo = makeSmoothBlob(0.048 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.92, seed: 11
    });
    const pommelGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);

    for (const [mIdx, mz, tiltZ] of [[1, 0.044 * S, 0.06], [2, -0.044 * S, -0.04]]) {
      const mGroup = markNamedPart(K.makeGroup(`war_mallet_${mIdx}`));
      mGroup.position.set(rackX - 0.036 * S, L.axleY - 0.34 * S, mz);
      mGroup.rotation.set((rand() - 0.5) * 0.05, 0, tiltZ);

      const shaft = makeMesh(`mallet_shaft_${mIdx}`, shaftGeo, matDrumWood);
      mGroup.add(shaft);

      const head = makeMesh(`mallet_head_${mIdx}`, malletHeadGeo, matHide);
      head.position.set(0, 0.37 * S, 0);
      mGroup.add(head);

      const pommel = makeMesh(`mallet_pommel_${mIdx}`, pommelGeo, matBrass);
      pommel.position.set(0, 0.008 * S, 0);
      mGroup.add(pommel);

      animGroup.add(mGroup);
    }
    shaftGeo.dispose(); malletHeadGeo.dispose(); pommelGeo.dispose();

    // Asymmetric War Pennant hanging from Left Post (+X)
    const barY = L.postTopY - 0.065 * S;
    const barStartX = L.postX + L.postW * 0.5 - 0.01 * S;
    const barEndX = L.postX + L.postW * 0.5 + 0.22 * S;
    makeStrutBetween('banner_crossbar', [barStartX, barY, 0], [barEndX, barY, 0], 0.012 * S, matIron, {
      embed: 0.01 * S, radialSeg: 8, parent: animGroup
    });

    const barTip = makeMesh('banner_bar_tip', new THREE.SphereGeometry(0.018 * S, 8, 6), matBrass);
    barTip.position.set(barEndX + 0.006 * S, barY, 0);
    animGroup.add(barTip);

    const pennantGeo = makeSubdividedSheet(0.16 * S, 0.34 * S, 0.006 * S, {
      segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.65, curveZ: 0.025 * S, pleatAmp: 0.009 * S, pleatCount: 2, centered: false
    });
    const pennant = markNamedPart(makeMesh('war_banner_pennant', pennantGeo, matBanner));
    pennant.receiveShadow = false;
    pennant.position.set((barStartX + barEndX) * 0.5 + 0.01 * S, barY - 0.008 * S, 0);
    animGroup.add(pennant);
    pennantGeo.dispose();
  }

  // ---- 4. Sockets & Analytical Physics Collider ----
  addSocket('top_stack', drumOffset, [0, L.rDrum + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_impact', drumOffset, [0, 0, L.drumHalfLen + 0.022 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.postX - L.postW * 0.5 - 0.048 * S, L.axleY - 0.16 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'weapon_melee', 'prop_small']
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