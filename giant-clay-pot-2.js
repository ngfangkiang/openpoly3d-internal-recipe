// Asset: giant_clay_pot | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hollow terracotta storage urn with hinged timber lid, rope collar & relic hoard

export const meta = {
  id: 'giant_clay_pot',
  name: 'Giant Clay Pot',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'pot', 'clay', 'terracotta', 'urn', 'prop', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside giant clay pot cavity for hidden loot, potions, or glowing relics',
    top_stack: 'Top center of the pot lid for stacking candles, small props, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_hearth',
      options: ['terracotta_hearth', 'glazed_jade', 'obsidian_kiln']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    hasRopeAndHoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.75,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Storage Urn',
      values: { colorway: 'terracotta_hearth', accentColor: '', bellyScale: 1.0, hasRopeAndHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slender Empty Amphora',
      values: { colorway: 'glazed_jade', accentColor: '', bellyScale: 0.85, hasRopeAndHoard: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Colossal Royal Vat',
      values: { colorway: 'terracotta_hearth', accentColor: '#FF9E2C', bellyScale: 1.25, hasRopeAndHoard: true, openAmount: 0.5, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Arcane Kiln Vessel',
      values: { colorway: 'obsidian_kiln', accentColor: '#00E5FF', bellyScale: 1.05, hasRopeAndHoard: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bare Kiln Jar',
      values: { colorway: 'glazed_jade', accentColor: '#FF3B6B', bellyScale: 1.2, hasRopeAndHoard: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cracked_clay_amphora',
    'woven_grain_basket',
    'dungeon_wooden_barrel',
    'glowing_mana_vial'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_hearth', 'glazed_jade', 'obsidian_kiln'], 'terracotta_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyScale = clamp(options.bellyScale, 0.85, 1.25, 1.0);
  const hasRopeAndHoard = options.hasRopeAndHoard !== undefined ? Boolean(options.hasRopeAndHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyScale, hasRopeAndHoard, openAmount, nightMode, scale: scaleVal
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
    terracotta_hearth: {
      clay: '#B85A3A', glaze: '#DDA064', wood: '#8A5A36', rope: '#C9A66B',
      brass: '#D4A24C', iron: '#3B424C', relic: '#FF9E2C', motifBg: '#9B482C'
    },
    glazed_jade: {
      clay: '#3F7D6E', glaze: '#7CC0A8', wood: '#7C5434', rope: '#D4BA86',
      brass: '#E2B857', iron: '#344149', relic: '#00E5FF', motifBg: '#2E6154'
    },
    obsidian_kiln: {
      clay: '#444854', glaze: '#6E5D7E', wood: '#574032', rope: '#9F8C72',
      brass: '#A5B2C2', iron: '#2A2F38', relic: '#FF3B6B', motifBg: '#323540'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_hearth;
  const relicHex = resolveHex(accentColor, pal.relic);

  const S = scaleVal;
  const potH = 1.04 * S;
  const innerFloorY = 0.18 * S;
  const rFoot = 0.25 * S;
  const rBelly = 0.43 * bellyScale * S;
  const rShoulder = 0.36 * bellyScale * S;
  const rNeck = 0.255 * S;
  const rRim = 0.305 * S;
  const rInnerRim = 0.205 * S;
  const rInnerBelly = 0.345 * bellyScale * S;
  const hoopY = 0.54 * S;
  const hoopR = rBelly * 0.985;
  const lidH = 0.095 * S;
  const lidHingeY = potH;
  const lidHingeZ = -(rRim - 0.012 * S);
  const lidCenterZ = rRim - 0.012 * S;
  const rLid = rRim * 0.96;
  const lidTopY = lidH + 0.068 * S;
  const L = strictLayout({
    S, potH, innerFloorY, rFoot, rBelly, rShoulder, rNeck, rRim,
    rInnerRim, rInnerBelly, hoopY, hoopR, lidH, lidHingeY, lidHingeZ,
    lidCenterZ, rLid, lidTopY, hasRopeAndHoard
  });

  const matClay = makeMat('mat_clay_body', 'stone_mineral', {
    color: pal.clay, roughness: 0.86, metalness: 0.02,
    aoMode: 'warm', microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matGlaze = makeMat('mat_clay_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    aoMode: 'warm', microTexture: true, microKind: 'wood'
  });
  const matRope = makeMat('mat_pot_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    aoMode: 'warm', microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pot_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRelic = makeMat('mat_pot_relic', 'emissive_core', {
    color: relicHex, roughness: 0.12, metalness: 0.15,
    emissive: relicHex, emissiveIntensity: nightMode ? 1.4 : 0.20,
    dayEmissive: relicHex, dayEmissiveIntensity: 0.20,
    nightEmissive: relicHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_hearth;
    const gHex = rHex(applied.accentColor, p.relic);
    if (matByName.mat_clay_body) matByName.mat_clay_body.color.set(p.clay);
    if (matByName.mat_clay_glaze) matByName.mat_clay_glaze.color.set(p.glaze);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_rope) matByName.mat_pot_rope.color.set(p.rope);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_pot_relic) {
      matByName.mat_pot_relic.color.set(gHex);
      setDayEmissive(matByName.mat_pot_relic, gHex, 0.20);
      setNightEmissive(matByName.mat_pot_relic, gHex, 1.4);
    }
  });

  const segLathe = lodSeg(28, 18);

  const potProfile = [
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, 0.032 * S],
    [L.rFoot * 0.95, 0.068 * S],
    [L.rFoot * 1.18, 0.145 * S],
    [L.rBelly * 0.87, 0.29 * S],
    [L.rBelly, 0.45 * S],
    [L.rBelly * 0.985, L.hoopY],
    [L.rBelly * 0.93, 0.64 * S],
    [L.rShoulder, 0.76 * S],
    [L.rNeck, 0.88 * S],
    [L.rRim * 0.97, 0.945 * S],
    [L.rRim, 0.99 * S],
    [L.rRim * 0.94, L.potH],
    [L.rInnerRim * 1.04, L.potH],
    [L.rInnerRim, 0.96 * S],
    [L.rInnerRim * 0.94, 0.86 * S],
    [L.rInnerBelly, 0.48 * S],
    [L.rFoot * 0.70, L.innerFloorY + 0.024 * S],
    [0, L.innerFloorY]
  ];
  const potGeo = makeLatheProfile(potProfile, segLathe, null, 38);
  const potMesh = markNamedPart(makeMesh('clay_pot_body', potGeo, matClay));
  animGroup.add(potMesh);
  potGeo.dispose();

  const glazeBandProfile = [
    [L.rBelly * 0.88, 0.64 * S],
    [L.rBelly * 0.945, 0.645 * S],
    [L.rBelly * 0.935, 0.675 * S],
    [L.rShoulder + 0.012 * S, 0.745 * S],
    [L.rShoulder + 0.004 * S, 0.772 * S],
    [L.rShoulder * 0.92, 0.765 * S],
    [L.rBelly * 0.88, 0.64 * S]
  ];
  const glazeBandGeo = makeLatheProfile(glazeBandProfile, segLathe, null, 35);
  const glazeBand = markNamedPart(makeMesh('pot_glaze_band', glazeBandGeo, matGlaze));
  animGroup.add(glazeBand);
  glazeBandGeo.dispose();

  const hoopProfile = [
    [L.hoopR - 0.025 * S, L.hoopY - 0.028 * S],
    [L.hoopR + 0.014 * S, L.hoopY - 0.024 * S],
    [L.hoopR + 0.018 * S, L.hoopY - 0.012 * S],
    [L.hoopR + 0.018 * S, L.hoopY + 0.012 * S],
    [L.hoopR + 0.014 * S, L.hoopY + 0.024 * S],
    [L.hoopR - 0.025 * S, L.hoopY + 0.028 * S],
    [L.hoopR - 0.025 * S, L.hoopY - 0.028 * S]
  ];
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopProfile, segLathe, null, 32));
  const hoopMesh = markNamedPart(makeMesh('pot_iron_hoop', hoopGeo, matIron));
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`pot_hoop_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(ang) * (L.hoopR + 0.017 * S), L.hoopY, Math.cos(ang) * (L.hoopR + 0.017 * S));
    animGroup.add(rv);
  }

  const lugGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.05, seed: 11 });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBot = sx * (L.hoopR - 0.025 * S);
    const xMid = sx * (L.rBelly + 0.095 * S);
    const xTop = sx * (L.rShoulder * 0.90);
    const handlePts = [
      [xBot, 0.59 * S, 0],
      [sx * (L.rBelly + 0.068 * S), 0.64 * S, 0],
      [xMid, 0.73 * S, 0],
      [sx * (L.rShoulder + 0.072 * S), 0.82 * S, 0],
      [xTop, 0.81 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.032 * S, 0.027 * S, 0.025 * S, 0.027 * S, 0.032 * S], lodSeg(16, 10), 10, {
      profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1]
    });
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${tag}`, handleGeo, matClay));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const lugBot = makeMesh(`pot_handle_lug_${tag}_bot`, lugGeo, matGlaze);
    lugBot.position.set(sx * (L.hoopR - 0.008 * S), 0.595 * S, 0);
    animGroup.add(lugBot);

    const lugTop = makeMesh(`pot_handle_lug_${tag}_top`, lugGeo, matGlaze);
    lugTop.position.set(sx * (L.rShoulder * 0.95), 0.805 * S, 0);
    animGroup.add(lugTop);
  }
  lugGeo.dispose();

  const rMedallion = 0.118 * S;
  const medallionGeo = makeLatheProfile([
    [0, -0.028 * S],
    [rMedallion * 1.06, -0.028 * S],
    [rMedallion * 1.08, 0.008 * S],
    [rMedallion, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(22, 14), null, 35);
  medallionGeo.rotateX(Math.PI / 2);
  const medallionMesh = markNamedPart(makeMesh('pot_front_medallion', medallionGeo, matGlaze));
  medallionMesh.position.set(0, 0.39 * S, L.rBelly * 0.96);
  animGroup.add(medallionMesh);
  medallionGeo.dispose();

  const matMotifDecal = makeCanvasDecal('mat_pot_motif_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.motifBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#F5DFB0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    ctx2d.strokeStyle = '#E8B858';
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * h * 0.18);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.35, cy + Math.sin(a) * h * 0.35);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('pot_front_motif', medallionMesh, matMotifDecal, [rMedallion * 1.76, rMedallion * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.042 * S], [0.048 * S, 0.042 * S], [0.038 * S, -0.042 * S], [0, -0.064 * S], [-0.038 * S, -0.042 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('pot_front_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, 0.945 * S, L.rRim * 0.96);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const frontGem = markNamedPart(makeMesh(
    'pot_front_rune_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))),
    matRelic,
    false
  ));
  frontGem.position.set(0, 0.942 * S, L.rRim + 0.014 * S);
  animGroup.add(frontGem);

  const backStampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.026 * S, 0.012 * S, 1, 2.8));
  const backStamp = makeMesh('pot_back_stamp', backStampGeo, matGlaze);
  backStamp.position.set(0, 0.40 * S, -(L.rBelly * 0.965));
  backStamp.rotation.z = Math.PI / 4;
  animGroup.add(backStamp);
  backStampGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.095 * S, 0.042 * S, 0.008 * S, 1, 3.0));
  const hingeBase = markNamedPart(makeMesh('pot_hinge_base', hingeBaseGeo, matIron));
  hingeBase.position.set(0, L.potH - 0.042 * S, -(L.rRim - 0.004 * S));
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.135 * S, 10);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('pot_hinge_pin', hingePinGeo, matBrass);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  if (L.hasRopeAndHoard) {
    const buildRopeRing = (yCenter, rLoop, tiltX, tiltZ) => {
      const pts = [];
      const steps = 20;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const wobble = Math.sin(a * 6) * 0.004 * S;
        pts.push([
          Math.cos(a) * (rLoop + wobble),
          yCenter + Math.sin(a) * tiltZ + Math.cos(a) * tiltX,
          Math.sin(a) * (rLoop + wobble)
        ]);
      }
      return makeTaperedTube(pts, 0.022 * S, lodSeg(24, 16), 8, { closed: true, profile: 'round' });
    };

    const rope1Geo = buildRopeRing(0.865 * S, L.rNeck + 0.018 * S, 0.006 * S, -0.008 * S);
    const rope1 = markNamedPart(makeMesh('pot_rope_wrap_1', rope1Geo, matRope));
    animGroup.add(rope1);
    rope1Geo.dispose();

    const rope2Geo = buildRopeRing(0.898 * S, L.rNeck + 0.022 * S, -0.005 * S, 0.007 * S);
    const rope2 = makeMesh('pot_rope_wrap_2', rope2Geo, matRope);
    animGroup.add(rope2);
    rope2Geo.dispose();

    const knotAng = -0.52;
    const knotX = Math.sin(knotAng) * (L.rNeck + 0.032 * S);
    const knotZ = Math.cos(knotAng) * (L.rNeck + 0.032 * S);
    const knotGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.1, scaleY: 0.92, scaleZ: 0.95, seed: 19 });
    const knotMesh = markNamedPart(makeMesh('pot_rope_knot', knotGeo, matRope));
    knotMesh.position.set(knotX, 0.878 * S, knotZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const dropPts = [
      [knotX, 0.865 * S, knotZ],
      [Math.sin(knotAng) * (L.rShoulder + 0.012 * S), 0.77 * S, Math.cos(knotAng) * (L.rShoulder + 0.012 * S)],
      [Math.sin(knotAng) * (L.rBelly * 0.955), 0.67 * S, Math.cos(knotAng) * (L.rBelly * 0.955)]
    ];
    const dropGeo = makeTaperedTube(dropPts, [0.016 * S, 0.014 * S, 0.012 * S], 10, 8, { profile: 'round' });
    const dropMesh = makeMesh('pot_rope_drop', dropGeo, matRope);
    animGroup.add(dropMesh);
    dropGeo.dispose();

    const sealPts = [];
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
      sealPts.push([Math.cos(a) * 0.044 * S, Math.sin(a) * 0.044 * S]);
    }
    const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sealPts, 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const sealMesh = markNamedPart(makeMesh('pot_seal_charm', sealGeo, matBrass));
    sealMesh.position.set(dropPts[2][0], dropPts[2][1] - 0.012 * S, dropPts[2][2] + 0.008 * S);
    sealMesh.rotation.set(-0.22, knotAng, 0.08 + (rand() - 0.5) * 0.08);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const sealGem = makeMesh('pot_seal_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))), matRelic, false);
    sealGem.position.set(0, 0, 0.014 * S);
    sealMesh.add(sealGem);

    const moundGeo = makeSmoothBlob(L.rInnerRim * 0.86, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.05, scaleY: 0.48, scaleZ: 1.05, seed: 23
    });
    const mound = markNamedPart(makeMesh('pot_interior_mound', moundGeo, matBrass));
    mound.position.set(0, L.innerFloorY + 0.055 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
    for (const [ci, cx, cy, cz, sc] of [
      [1, -0.055, 0.105, 0.042, 1.0],
      [2, 0.062, 0.098, -0.036, 0.88],
      [3, 0.005, 0.132, 0.010, 1.15]
    ]) {
      const cry = makeMesh(`pot_relic_crystal_${ci}`, crystalGeo, matRelic, false);
      cry.position.set(cx * S, L.innerFloorY + cy * S, cz * S);
      cry.scale.set(0.75 * sc, 1.35 * sc, 0.75 * sc);
      cry.rotation.set(0.22 * ci, 0.85 * ci, -0.18 * ci);
      animGroup.add(cry);
    }
    crystalGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidProfile = [
    [0, -0.022 * S],
    [L.rInnerRim - 0.016 * S, -0.022 * S],
    [L.rInnerRim - 0.012 * S, 0.0],
    [L.rLid, 0.0],
    [L.rLid, 0.034 * S],
    [L.rLid * 0.88, 0.068 * S],
    [L.rLid * 0.56, L.lidH * 0.94],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, segLathe, null, 36);
  const lidMesh = markNamedPart(makeMesh('pot_lid_disc', lidGeo, matWood));
  lidMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandProfile = [
    [L.rLid - 0.018 * S, 0.002 * S],
    [L.rLid + 0.010 * S, 0.004 * S],
    [L.rLid + 0.012 * S, 0.032 * S],
    [L.rLid - 0.018 * S, 0.034 * S],
    [L.rLid - 0.018 * S, 0.002 * S]
  ];
  const lidBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidBandProfile, segLathe, null, 32));
  const lidBand = markNamedPart(makeMesh('pot_lid_rim_band', lidBandGeo, matBrass));
  lidBand.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidBand);
  lidBandGeo.dispose();

  const strapXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLid * 1.72, 0.020 * S, 0.044 * S, 0.006 * S, 1, 3.0));
  const strapX = makeMesh('pot_lid_strap_x', strapXGeo, matIron);
  strapX.position.set(0, L.lidH * 0.78, L.lidCenterZ);
  lidOffset.add(strapX);
  strapXGeo.dispose();

  const strapZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, L.rLid * 1.72, 0.006 * S, 1, 3.0));
  const strapZ = makeMesh('pot_lid_strap_z', strapZGeo, matIron);
  strapZ.position.set(0, L.lidH * 0.84, L.lidCenterZ);
  lidOffset.add(strapZ);
  strapZGeo.dispose();

  const lidHingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.026 * S, 0.145 * S, 0.006 * S, 1, 3.0));
  const lidHingeStrap = makeMesh('pot_lid_hinge_strap', lidHingeStrapGeo, matIron);
  lidHingeStrap.position.set(0, 0.028 * S, 0.068 * S);
  lidOffset.add(lidHingeStrap);
  lidHingeStrapGeo.dispose();

  for (const [ri, rx, rz] of [[1, -0.17, 0], [2, 0.17, 0], [3, 0, -0.17], [4, 0, 0.17]]) {
    const lrv = makeMesh(`pot_lid_rivet_${ri}`, rivetGeo, matBrass);
    lrv.position.set(rx * S, L.lidH * 0.90, L.lidCenterZ + rz * S);
    lidOffset.add(lrv);
  }
  rivetGeo.dispose();

  const knobProfile = [
    [0, 0],
    [0.056 * S, 0],
    [0.048 * S, 0.020 * S],
    [0.028 * S, 0.036 * S],
    [0.046 * S, 0.056 * S],
    [0.032 * S, 0.072 * S],
    [0, 0.078 * S]
  ];
  const knobGeo = makeLatheProfile(knobProfile, lodSeg(18, 12), null, 32);
  const knobMesh = markNamedPart(makeMesh('pot_lid_knob', knobGeo, matBrass));
  knobMesh.position.set(0, L.lidH - 0.008 * S, L.lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const ringPullGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  const ringPull = makeMesh('pot_lid_ring', ringPullGeo, matBrass);
  ringPull.position.set(0, L.lidH + 0.038 * S, L.lidCenterZ + 0.036 * S);
  ringPull.rotation.x = 0.42;
  lidOffset.add(ringPull);
  ringPullGeo.dispose();

  const lidClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.078 * S, 0.022 * S, 0.006 * S, 1, 3.0));
  const lidClasp = makeMesh('pot_lid_clasp', lidClaspGeo, matBrass);
  lidClasp.position.set(0, -0.012 * S, L.lidCenterZ + L.rLid + 0.008 * S);
  lidOffset.add(lidClasp);
  lidClaspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_clay_pot_body',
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