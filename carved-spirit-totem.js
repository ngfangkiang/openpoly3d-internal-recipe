// Asset: carved_spirit_totem | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stacked carved vinyl-chibi spirit totem on a faceted stone plinth with optional thunderbird wings and glowing core.
// 4-view polished: carved faces + tribal plaques front, spine cleats + lashed bindings rear, stepped finial crown top.

export const meta = {
  id: 'carved_spirit_totem',
  name: 'Carved Spirit Totem',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'luminous_beacon', 'customizable_colorway'],
  sceneTags: ['totem', 'tribal', 'shrine', 'arcane', 'prop', 'trigger', 'carved', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crown mount above the spirit crystal for status effects or perched birds',
    slot_1: 'Front stone plinth altar ledge for placing ritual offerings, candles, or pickups',
    slot_2: 'Upper spirit core aura anchor for spell pulses or trigger VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_turquoise',
      options: ['cedar_turquoise', 'obsidian_gold', 'moss_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSpiritWings: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Spirit Totem',
      values: { colorway: 'cedar_turquoise', accentColor: '', tierCount: 3, hasSpiritWings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mossy Trail Marker',
      values: { colorway: 'moss_amber', accentColor: '', tierCount: 2, hasSpiritWings: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Monolith',
      values: { colorway: 'obsidian_gold', accentColor: '', tierCount: 4, hasSpiritWings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Totem',
      values: { colorway: 'cedar_turquoise', accentColor: '#00E5FF', tierCount: 3, hasSpiritWings: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Pillar Shrine',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', tierCount: 4, hasSpiritWings: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'carved_offering_brazier',
    'tribal_drum_stand',
    'runic_ward_stone',
    'feathered_war_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_turquoise', 'obsidian_gold', 'moss_amber'], 'cedar_turquoise');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasSpiritWings = options.hasSpiritWings !== undefined ? Boolean(options.hasSpiritWings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, hasSpiritWings, nightMode, scale: scaleVal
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
    cedar_turquoise: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      stone: '#7A828E',
      paint: '#2A9D8F',
      paintAlt: '#C93B4B',
      leather: '#5A3A22',
      trim: '#D4A24C',
      iron: '#3A414A',
      emissive: '#00E5FF'
    },
    obsidian_gold: {
      wood: '#4B4440',
      woodDark: '#302C2A',
      stone: '#525964',
      paint: '#C93B4B',
      paintAlt: '#2F6FD6',
      leather: '#3E2A1E',
      trim: '#E6B84C',
      iron: '#2E333B',
      emissive: '#FF9E2C'
    },
    moss_amber: {
      wood: '#7D5C3B',
      woodDark: '#553E28',
      stone: '#6D7A70',
      paint: '#3B8C5A',
      paintAlt: '#D9822B',
      leather: '#543A24',
      trim: '#C99746',
      iron: '#3E4644',
      emissive: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_turquoise;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const plinthBotH = 0.16 * S;
  const plinthTopH = 0.11 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const rPlinthBot = 0.62 * S;
  const rPlinthTop = 0.48 * S;
  const tierH = 0.56 * S;
  const collarH = 0.08 * S;
  const poleH = tierCount * tierH + 0.14 * S;
  const poleBaseY = plinthTopY - 0.03 * S;
  const poleTopY = poleBaseY + poleH;
  const rTrunkBot = 0.275 * S;
  const rTrunkTop = 0.235 * S;
  const capH = 0.14 * S;
  const corePivotY = poleTopY + capH + 0.11 * S;
  const rCrystal = 0.115 * S;
  const wingSpan = 0.92 * S;

  const L = strictLayout({
    S,
    tierCount,
    plinthBotH,
    plinthTopH,
    plinthTopY,
    rPlinthBot,
    rPlinthTop,
    tierH,
    collarH,
    poleH,
    poleBaseY,
    poleTopY,
    rTrunkBot,
    rTrunkTop,
    capH,
    corePivotY,
    rCrystal,
    wingSpan
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.6, 2.35);

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_totem_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_totem_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02
  });
  const matPaint = makeMat('mat_totem_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.46, metalness: 0.04
  });
  const matPaintAlt = makeMat('mat_totem_paint_alt', 'secondary_trim', {
    color: pal.paintAlt, roughness: 0.44, metalness: 0.05
  });
  const matLeather = makeMat('mat_totem_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matTrim = makeMat('mat_totem_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matEmissive = makeMat('mat_totem_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTribalDecal = makeCanvasDecal('mat_totem_tribal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.woodDark;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.paint;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    for (let i = 0; i < 5; i++) {
      const x0 = 26 + i * 44;
      ctx2d.moveTo(x0, h * 0.72);
      ctx2d.lineTo(x0 + 22, h * 0.28);
      ctx2d.lineTo(x0 + 44, h * 0.72);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = pal.paintAlt;
    for (let i = 0; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.arc(48 + i * 44, h * 0.55, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_turquoise;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
    if (matByName.mat_totem_wood_dark) matByName.mat_totem_wood_dark.color.set(p.woodDark);
    if (matByName.mat_totem_paint) matByName.mat_totem_paint.color.set(p.paint);
    if (matByName.mat_totem_paint_alt) matByName.mat_totem_paint_alt.color.set(p.paintAlt);
    if (matByName.mat_totem_leather) matByName.mat_totem_leather.color.set(p.leather);
    if (matByName.mat_totem_trim) matByName.mat_totem_trim.color.set(p.trim);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_emissive) {
      matByName.mat_totem_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_totem_emissive, gHex, 0.20);
      setNightEmissive(matByName.mat_totem_emissive, gHex, 1.45);
    }
  });

  // 1. Stepped Faceted Stone Plinth (Watertight Lathe)
  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.96, L.plinthBotH * 0.82],
    [L.rPlinthBot * 0.88, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8)));
  const plinthBotMesh = markNamedPart(makeMesh('totem_plinth_base', plinthBotGeo, matStone));
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop, 0],
    [L.rPlinthTop * 0.94, L.plinthTopH * 0.80],
    [L.rPlinthTop * 0.86, L.plinthTopH],
    [0, L.plinthTopH]
  ], 8)));
  const plinthTopMesh = markNamedPart(makeMesh('totem_plinth_upper', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthBotH - 0.012 * S, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.14 * S, 0.075 * S, 0.014 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI / 4) + i * (Math.PI / 2);
    const rAnchor = L.rTrunkBot + 0.015 * S;
    const anchor = makeMesh(`totem_base_clamp_${i + 1}`, clampGeo, matIron);
    anchor.position.set(Math.sin(ang) * rAnchor, L.plinthTopY + 0.04 * S, Math.cos(ang) * rAnchor);
    anchor.rotation.y = ang;
    animGroup.add(anchor);

    const rivet = makeMesh(`totem_base_rivet_${i + 1}`, rivetGeo, matTrim);
    rivet.position.set(Math.sin(ang) * (rAnchor + 0.036 * S), L.plinthTopY + 0.055 * S, Math.cos(ang) * (rAnchor + 0.036 * S));
    animGroup.add(rivet);
  }
  clampGeo.dispose();

  // Asymmetric ritual offering bowl & stacked cairn stones on front-right plinth ledge (-X, +Z)
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [0.082 * S, 0],
    [0.105 * S, 0.055 * S],
    [0.092 * S, 0.068 * S],
    [0.072 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const bowlMesh = markNamedPart(makeMesh('totem_offering_bowl', bowlGeo, matTrim));
  bowlMesh.position.set(-0.27 * S, L.plinthTopY - 0.018 * S, 0.25 * S);
  bowlMesh.rotation.y = 0.28;
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const offeringGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const offeringGem = makeMesh('totem_offering_gem', offeringGemGeo, matEmissive, false);
  offeringGem.position.set(-0.27 * S, L.plinthTopY + 0.032 * S, 0.25 * S);
  offeringGem.rotation.set(0.25, 0.5, 0.18);
  animGroup.add(offeringGem);
  offeringGemGeo.dispose();

  const cairnA = makeMesh('totem_cairn_stone_1', makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.0, seed: 11 }), matStone);
  cairnA.position.set(0.32 * S, L.plinthBotH + 0.028 * S, 0.24 * S);
  cairnA.rotation.y = 0.42;
  animGroup.add(cairnA);
  const cairnB = makeMesh('totem_cairn_stone_2', makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.75, scaleZ: 0.95, seed: 23 }), matStone);
  cairnB.position.set(0.33 * S, L.plinthBotH + 0.095 * S, 0.23 * S);
  cairnB.rotation.set(0.08, -0.35, 0.06);
  animGroup.add(cairnB);

  // 2. Main Carved Cedar Trunk (Watertight Lathe)
  const trunkGeo = makeLatheProfile([
    [0, 0],
    [L.rTrunkBot * 1.06, 0],
    [L.rTrunkBot, 0.08 * S],
    [L.rTrunkBot * 0.96, L.poleH * 0.35],
    [L.rTrunkTop * 1.02, L.poleH * 0.72],
    [L.rTrunkTop, L.poleH * 0.94],
    [L.rTrunkTop * 0.90, L.poleH],
    [0, L.poleH]
  ], 16);
  const trunkMesh = markNamedPart(makeMesh('totem_main_trunk', trunkGeo, matWood));
  trunkMesh.position.set(0, L.poleBaseY, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  // Rear carved spine cleats & lashed leather bindings (back_34 detail)
  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.042 * S, 0.010 * S, 2, smoothVal));
  const rearPlaque = markNamedPart(makeMesh('totem_rear_plaque', rearPlaqueGeo, matWoodDark));
  rearPlaque.position.set(0, L.poleBaseY + L.tierH * 0.55, -(L.rTrunkBot - 0.01 * S));
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  mountSurfaceDecal('totem_rear_motif_decal', rearPlaque, matTribalDecal, [0.19 * S, 0.10 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.065 * S, 0.055 * S, 0.012 * S, 2, smoothVal));
  const knotGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.85, scaleZ: 0.9, seed: 31 });

  // 3. Stacked Carved Spirit Face Tiers
  const evalTrunkR = (yVal) => {
    const t = clamp((yVal - L.poleBaseY) / L.poleH, 0, 1, 0.5);
    return L.rTrunkBot * (1 - t) + L.rTrunkTop * t;
  };

  for (let ti = 0; ti < L.tierCount; ti++) {
    const tierCenterY = L.poleBaseY + 0.08 * S + (ti + 0.5) * L.tierH;
    const rAtTier = evalTrunkR(tierCenterY);
    const tierMatPaint = ti % 2 === 0 ? matPaint : matPaintAlt;
    const microTiltZ = (rand() - 0.5) * 0.04;

    // Tier separator leather lash ring + brass trim collar
    if (ti > 0) {
      const ySeam = L.poleBaseY + 0.08 * S + ti * L.tierH;
      const rSeam = evalTrunkR(ySeam) + 0.014 * S;
      const ringPts = [];
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rSeam, ySeam, Math.sin(a) * rSeam]);
      }
      const lashGeo = makeTaperedTube(ringPts, 0.022 * S, 16, 8, { closed: true, profile: 'strap', aspect: 1.3 });
      const lashMesh = makeMesh(`totem_tier_lash_${ti}`, lashGeo, matLeather);
      animGroup.add(lashMesh);
      lashGeo.dispose();

      const knot = makeMesh(`totem_rear_knot_${ti}`, knotGeo, matLeather);
      knot.position.set(0, ySeam, -(rSeam + 0.016 * S));
      animGroup.add(knot);
    }

    // Rear spine cleat per tier
    const cleat = makeMesh(`totem_rear_cleat_${ti + 1}`, cleatGeo, matTrim);
    cleat.position.set(0, tierCenterY + 0.06 * S, -(rAtTier - 0.006 * S));
    animGroup.add(cleat);

    // Carved mask backing slab embedded cleanly into +Z trunk
    const maskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.tierH * 0.78, 0.14 * S, 0.032 * S, 2, smoothVal, 0.96));
    const maskMesh = markNamedPart(makeMesh(`totem_mask_tier_${ti + 1}`, maskGeo, matWoodDark));
    maskMesh.position.set(0, tierCenterY, rAtTier - 0.042 * S);
    maskMesh.rotation.z = microTiltZ;
    animGroup.add(maskMesh);
    maskGeo.dispose();

    // Heavy carved brow ridge
    const browPts = [
      [-0.19 * S, 0.03 * S], [-0.08 * S, 0.068 * S], [0, 0.038 * S],
      [0.08 * S, 0.068 * S], [0.19 * S, 0.03 * S], [0.16 * S, -0.026 * S],
      [0, -0.008 * S], [-0.16 * S, -0.026 * S]
    ];
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.075 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const browMesh = makeMesh(`totem_brow_tier_${ti + 1}`, browGeo, tierMatPaint);
    browMesh.position.set(0, tierCenterY + 0.115 * S, rAtTier + 0.026 * S);
    browMesh.rotation.z = microTiltZ;
    animGroup.add(browMesh);
    browGeo.dispose();

    // Glowing recessed eyes + brass eye rims
    const rEyeRim = 0.046 * S;
    const eyeRimGeo = new THREE.TorusGeometry(rEyeRim, 0.012 * S, 8, 12);
    const eyeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const ex = sx * 0.088 * S;
      const ey = tierCenterY + 0.048 * S;
      const ez = rAtTier + 0.028 * S;

      const rim = makeMesh(`totem_eye_rim_${ti + 1}_${side}`, eyeRimGeo, matTrim);
      rim.position.set(ex, ey, ez);
      rim.rotation.z = sx * (ti === 1 ? 0.22 : 0.08);
      animGroup.add(rim);

      const eyeCore = makeMesh(`totem_eye_glow_${ti + 1}_${side}`, eyeCoreGeo, matEmissive, false);
      eyeCore.position.set(ex, ey, ez + 0.006 * S);
      eyeCore.scale.set(1.0, 0.85, 0.55);
      animGroup.add(eyeCore);
    }
    eyeRimGeo.dispose();
    eyeCoreGeo.dispose();

    // Tier-specific sculpted snout / beak / horns
    if (ti === 0) {
      // Base Guardian Bear muzzle + fangs
      const muzzleGeo = makeRoundedBox(0.20 * S, 0.13 * S, 0.13 * S, 0.032 * S, 2, smoothVal);
      const muzzle = makeMesh('totem_bear_muzzle', muzzleGeo, matWood);
      muzzle.position.set(0, tierCenterY - 0.085 * S, rAtTier + 0.042 * S);
      animGroup.add(muzzle);
      muzzleGeo.dispose();

      const noseGeo = makeRoundedBox(0.085 * S, 0.052 * S, 0.048 * S, 0.016 * S, 2, smoothVal);
      const nose = makeMesh('totem_bear_nose', noseGeo, matIron);
      nose.position.set(0, tierCenterY - 0.045 * S, rAtTier + 0.105 * S);
      animGroup.add(nose);
      noseGeo.dispose();

      const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.018 * S, 0.052 * S, 6)));
      for (const sx of [-1, 1]) {
        const fang = makeMesh(`totem_bear_fang_${sx > 0 ? 'l' : 'r'}`, fangGeo, matTrim);
        fang.position.set(sx * 0.058 * S, tierCenterY - 0.145 * S, rAtTier + 0.075 * S);
        fang.rotation.x = Math.PI;
        animGroup.add(fang);
      }
      fangGeo.dispose();

      mountSurfaceDecal('totem_base_tribal_decal', maskMesh, matTribalDecal, [0.24 * S, 0.072 * S], {
        face: '+z',
        offsetUV: [0, -0.175 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    } else if (ti === 1) {
      // Forest Wolf/Fox snout + side ears
      const snoutGeo = makeRoundedBox(0.15 * S, 0.10 * S, 0.15 * S, 0.028 * S, 2, smoothVal, 0.78);
      const snout = makeMesh('totem_wolf_snout', snoutGeo, tierMatPaint);
      snout.position.set(0, tierCenterY - 0.082 * S, rAtTier + 0.055 * S);
      animGroup.add(snout);
      snoutGeo.dispose();

      const earPts = [[0, 0], [0.13 * S, 0.045 * S], [0.16 * S, 0.14 * S], [0.04 * S, 0.12 * S], [-0.02 * S, 0.04 * S]];
      const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.052 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
      for (const sx of [-1, 1]) {
        const ear = makeMesh(`totem_wolf_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matWoodDark);
        ear.position.set(sx * (rAtTier - 0.02 * S), tierCenterY + 0.095 * S, 0.02 * S);
        if (sx < 0) ear.rotation.y = Math.PI;
        animGroup.add(ear);
      }
      earGeo.dispose();
    } else if (ti === 2) {
      // Wise Eagle/Owl curved beak
      const beakGeo = makeTaperedTube(
        [[0, 0.03 * S, 0], [0, 0.015 * S, 0.09 * S], [0, -0.045 * S, 0.135 * S], [0, -0.095 * S, 0.115 * S]],
        [0.058 * S, 0.046 * S, 0.028 * S, 0.010 * S],
        12, 8, { profile: 'd_trim', aspect: 1.15 }
      );
      const beak = markNamedPart(makeMesh('totem_eagle_beak', beakGeo, matTrim));
      beak.position.set(0, tierCenterY - 0.042 * S, rAtTier + 0.018 * S);
      animGroup.add(beak);
      beakGeo.dispose();
    } else {
      // Grand 4th Tier Horned Spirit: sweeping horns + glowing third-eye crest
      for (const sx of [-1, 1]) {
        const hornPts = [
          [sx * (rAtTier - 0.03 * S), tierCenterY + 0.10 * S, 0.02 * S],
          [sx * (rAtTier + 0.16 * S), tierCenterY + 0.16 * S, 0.04 * S],
          [sx * (rAtTier + 0.28 * S), tierCenterY + 0.30 * S, 0.0],
          [sx * (rAtTier + 0.24 * S), tierCenterY + 0.42 * S, -0.04 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.052 * S, 0.038 * S, 0.024 * S, 0.009 * S], 12, 8);
        const horn = makeMesh(`totem_spirit_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matTrim);
        animGroup.add(horn);
        hornGeo.dispose();
      }
      const thirdEye = makeMesh('totem_third_eye_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matEmissive, false);
      thirdEye.position.set(0, tierCenterY + 0.135 * S, rAtTier + 0.068 * S);
      animGroup.add(thirdEye);
    }

    // Mouth plate accent
    const mouthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.042 * S, 0.010 * S, 2, smoothVal));
    const mouth = makeMesh(`totem_mouth_tier_${ti + 1}`, mouthGeo, ti === L.tierCount - 1 ? matEmissive : matPaintAlt, ti !== L.tierCount - 1);
    mouth.position.set(0, tierCenterY - 0.145 * S, rAtTier + 0.024 * S);
    animGroup.add(mouth);
    mouthGeo.dispose();
  }

  cleatGeo.dispose();
  knotGeo.dispose();

  // 4. Optional Outstretched Thunderbird Wings + Hanging Feather Charms
  if (hasSpiritWings) {
    const wingY = L.poleBaseY + 0.08 * S + (L.tierCount - 0.45) * L.tierH;
    const rWingHost = evalTrunkR(wingY);

    const wingPts = [
      [0, -0.10 * S],
      [L.wingSpan * 0.38, -0.07 * S],
      [L.wingSpan * 0.65, -0.13 * S],
      [L.wingSpan * 0.84, -0.05 * S],
      [L.wingSpan, 0.08 * S],
      [L.wingSpan * 0.88, 0.18 * S],
      [L.wingSpan * 0.56, 0.24 * S],
      [L.wingSpan * 0.22, 0.21 * S],
      [0, 0.14 * S]
    ];
    const wingBoardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.068 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));

    const tipPts = [
      [L.wingSpan * 0.46, -0.04 * S],
      [L.wingSpan * 0.94, 0.07 * S],
      [L.wingSpan * 0.84, 0.16 * S],
      [L.wingSpan * 0.42, 0.15 * S]
    ];
    const wingTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tipPts, 0.080 * S, 0.010 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, 0.095 * S, 0.014 * S, 2, smoothVal));
    const featherPts = [[0, 0], [0.036 * S, -0.05 * S], [0.026 * S, -0.19 * S], [0, -0.24 * S], [-0.026 * S, -0.19 * S], [-0.036 * S, -0.05 * S]];
    const featherGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(featherPts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const wingRootX = sx * (rWingHost - 0.035 * S);

      const wingBoard = markNamedPart(makeMesh(`totem_wing_${side}`, wingBoardGeo, matWood));
      wingBoard.position.set(wingRootX, wingY, -0.01 * S);
      wingBoard.rotation.set(0, sx < 0 ? Math.PI : 0, sx * 0.10);
      animGroup.add(wingBoard);

      const wingTrim = makeMesh(`totem_wing_trim_${side}`, wingTipGeo, matPaint);
      wingTrim.position.set(wingRootX, wingY, -0.01 * S);
      wingTrim.rotation.set(0, sx < 0 ? Math.PI : 0, sx * 0.10);
      animGroup.add(wingTrim);

      const bracket = makeMesh(`totem_wing_bracket_${side}`, bracketGeo, matTrim);
      bracket.position.set(sx * (rWingHost + 0.012 * S), wingY + 0.02 * S, -0.01 * S);
      animGroup.add(bracket);

      const rivetTop = makeMesh(`totem_wing_rivet_t_${side}`, rivetGeo, matIron);
      rivetTop.position.set(sx * (rWingHost + 0.018 * S), wingY + 0.095 * S, 0.044 * S);
      animGroup.add(rivetTop);

      // Hanging carved feather charm under outer wing
      const cordTop = [sx * (rWingHost + L.wingSpan * 0.62), wingY - 0.02 * S, -0.01 * S];
      const cordBot = [sx * (rWingHost + L.wingSpan * 0.62), wingY - 0.22 * S, -0.01 * S];
      makeStrutBetween(`totem_feather_cord_${side}`, cordTop, cordBot, 0.010 * S, matLeather, { embed: 0.02 * S, parent: animGroup });

      const charm = makeMesh(`totem_wing_feather_${side}`, featherGeo, sx > 0 ? matPaintAlt : matTrim);
      charm.position.set(cordBot[0], cordBot[1] + 0.015 * S, cordBot[2]);
      charm.rotation.set(0.05, sx * 0.18, (rand() - 0.5) * 0.08);
      animGroup.add(charm);
    }

    wingBoardGeo.dispose();
    wingTipGeo.dispose();
    bracketGeo.dispose();
    featherGeo.dispose();
  }
  rivetGeo.dispose();

  // 5. Stepped Crown Cap + Energy Core Crystal (`core_pivot`)
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rTrunkTop * 1.18, 0],
    [L.rTrunkTop * 1.24, L.capH * 0.35],
    [L.rTrunkTop * 0.92, L.capH * 0.72],
    [L.rTrunkTop * 0.68, L.capH],
    [0, L.capH]
  ], 12);
  const capMesh = markNamedPart(makeMesh('totem_crown_cap', capGeo, matWoodDark));
  capMesh.position.set(0, L.poleTopY - 0.02 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const bezelRingGeo = new THREE.TorusGeometry(0.115 * S, 0.020 * S, 8, 16);
  const bezelRing = makeMesh('totem_crown_bezel', bezelRingGeo, matTrim);
  bezelRing.rotation.x = Math.PI / 2;
  bezelRing.position.set(0, L.poleTopY + L.capH - 0.01 * S, 0);
  animGroup.add(bezelRing);
  bezelRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2) + Math.PI / 4;
    const pA = [Math.cos(a) * 0.11 * S, L.poleTopY + L.capH - 0.02 * S, Math.sin(a) * 0.11 * S];
    const pB = [Math.cos(a) * 0.068 * S, L.corePivotY + 0.02 * S, Math.sin(a) * 0.068 * S];
    makeStrutBetween(`totem_crown_prong_${i + 1}`, pA, pB, [0.016 * S, 0.010 * S], matTrim, { embed: 0.018 * S, parent: animGroup });
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.8 }
  }));

  const spireGeo = makeLatheProfile([
    [0, -0.10 * S],
    [0.028 * S, -0.09 * S],
    [0.022 * S, 0.0],
    [0, 0.01 * S]
  ], 8);
  const coreSpire = makeMesh('totem_core_spire', spireGeo, matTrim);
  corePivot.add(coreSpire);
  spireGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  const crystalMesh = markNamedPart(makeMesh('totem_spirit_crystal', crystalGeo, matEmissive, false));
  crystalMesh.scale.set(0.86, 1.38, 0.86);
  crystalMesh.position.set(0, 0.055 * S, 0);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', corePivot, [0, L.rCrystal * 1.45 + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.rPlinthTop * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', corePivot, [0, 0.055 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([plinthBotMesh, plinthTopMesh], {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([trunkMesh, capMesh], {
    name: 'col_totem_trunk',
    type: 'capsule',
    axis: 'y',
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