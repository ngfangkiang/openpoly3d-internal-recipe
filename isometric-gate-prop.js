// Asset: isometric_gate_prop | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized isometric courtyard gate with twin hinged wrought-iron & oak leaves, stone arch, and day/night lanterns.

export const meta = {
  id: 'isometric_gate_prop',
  name: 'Isometric Courtyard Gate Prop',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_gate', 'walkthrough_arch', 'night_lanterns', 'customizable_colorway'],
  sceneTags: ['isometric', 'gate', 'archway', 'courtyard', 'dungeon', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center threshold between gate pillars for runes, trigger plates, or floor props',
    top_stack: 'Top keystone plinth or arch crown for banners, finials, or small statues',
    slot_1: 'Left pillar front lantern bracket for hanging lamps or status VFX',
    slot_2: 'Right pillar front lantern bracket for hanging lamps or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_keep',
      options: ['mossy_keep', 'gilded_manor', 'obsidian_crypt']
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.40,
      max: 2.30,
      step: 0.10
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasArchway: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.20,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Keep Gate',
      values: { colorway: 'mossy_keep', gateWidth: 1.80, scale: 1.0, hasArchway: true, hasLanterns: true, openAmount: 0.20, nightMode: false }
    },
    compact_min: {
      label: 'Compact Open Pillars',
      values: { colorway: 'mossy_keep', gateWidth: 1.40, scale: 0.80, hasArchway: false, hasLanterns: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Manor Gate',
      values: { colorway: 'gilded_manor', gateWidth: 2.30, scale: 1.20, hasArchway: true, hasLanterns: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Crypt Gate',
      values: { colorway: 'obsidian_crypt', gateWidth: 1.90, scale: 1.0, hasArchway: true, hasLanterns: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Estate Entry',
      values: { colorway: 'gilded_manor', gateWidth: 2.00, scale: 1.05, hasArchway: false, hasLanterns: true, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'isometric_stone_wall_segment',
    'isometric_courtyard_lantern_post',
    'isometric_cobblestone_path_tile',
    'isometric_guard_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_keep', 'gilded_manor', 'obsidian_crypt'], 'mossy_keep');
  const gateWidth = clamp(options.gateWidth, 1.40, 2.30, 1.80);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);
  const hasArchway = options.hasArchway !== undefined ? Boolean(options.hasArchway) : true;
  const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.20);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, gateWidth, scale: scaleVal, hasArchway, hasLanterns, openAmount, nightMode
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
    mossy_keep: {
      stone: '#7E8691',
      stoneTrim: '#98A0AB',
      wood: '#8B5A32',
      iron: '#39404A',
      brass: '#D4A24C',
      moss: '#4D9444',
      glass: '#A8DCFA',
      glow: '#FF9E2C',
      crestBg: '#3D2B1F'
    },
    gilded_manor: {
      stone: '#B9B0A2',
      stoneTrim: '#D6CEC0',
      wood: '#6B3F22',
      iron: '#2E343D',
      brass: '#E2B44F',
      moss: '#5CA653',
      glass: '#BCE6FF',
      glow: '#FFB84D',
      crestBg: '#28385E'
    },
    obsidian_crypt: {
      stone: '#484E59',
      stoneTrim: '#636B78',
      wood: '#4A362C',
      iron: '#252A32',
      brass: '#9AA7B8',
      moss: '#366E59',
      glass: '#8FD3F4',
      glow: '#00E5FF',
      crestBg: '#231B36'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_keep;

  const S = scaleVal;
  const openW = gateWidth * S;
  const pillarW = 0.48 * S;
  const pillarD = 0.52 * S;
  const plinthH = 0.24 * S;
  const shaftH = 1.62 * S;
  const capH = 0.18 * S;
  const sillH = 0.085 * S;
  const pillarX = openW * 0.5 + pillarW * 0.5;
  const pillarTopY = plinthH + shaftH + capH;
  const archRise = 0.56 * S;
  const archThick = 0.24 * S;
  const archD = pillarD * 0.80;
  const archTopY = pillarTopY + archRise + archThick * 0.45;
  const hingeX = openW * 0.5 - 0.012 * S;
  const hingeZ = pillarD * 0.28;
  const leafGap = 0.018 * S;
  const leafW = hingeX - leafGap * 0.5;
  const leafH = plinthH + shaftH - sillH - 0.06 * S;
  const leafD = 0.088 * S;
  const doorBaseY = sillH + 0.018 * S;
  const lanternY = plinthH + shaftH * 0.72;
  const lanternZ = pillarD * 0.5 + 0.22 * S;

  const L = strictLayout({
    S, openW, pillarW, pillarD, plinthH, shaftH, capH, sillH,
    pillarX, pillarTopY, archRise, archThick, archD, archTopY,
    hingeX, hingeZ, leafGap, leafW, leafH, leafD, doorBaseY,
    lanternY, lanternZ, hasArchway, hasLanterns, openAmount
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_gate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matMoss = makeMat('mat_gate_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.01, microKind: 'bark'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_keep;
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_moss) matByName.mat_gate_moss.color.set(p.moss);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_glow) {
      matByName.mat_gate_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_gate_glow, p.glow, 0.24);
      setNightEmissive(matByName.mat_gate_glow, p.glow, 1.55);
    }
  });

  // 1. Threshold Sill & Stepped Cobblestone Apron
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openW + 0.08 * S, L.sillH, L.pillarD * 0.92, 0.018 * S, 2, smooth));
  const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', sillGeo, matStoneTrim));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const apronW = L.openW * 0.84;
  const apronH = L.sillH * 0.56;
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(apronW, apronH, 0.26 * S, 0.014 * S, 2, smooth));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const apron = makeMesh(`gate_step_apron_${tag}`, apronGeo, matStone);
    apron.position.set(0, apronH * 0.5, sz * (L.pillarD * 0.46 + 0.11 * S));
    animGroup.add(apron);
  }
  apronGeo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.18 * S, 0.012 * S, 1, 2.2));
  for (let i = 0; i < 4; i++) {
    const cx = (-0.36 + i * 0.24) * L.openW;
    const cob = makeMesh(`gate_cobble_step_${i + 1}`, cobbleGeo, i % 2 === 0 ? matStoneTrim : matStone);
    cob.position.set(cx, apronH + 0.014 * S, L.pillarD * 0.46 + 0.11 * S + (rand() - 0.5) * 0.02 * S);
    cob.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(cob);
  }
  cobbleGeo.dispose();

  // 2. Twin Stone Gate Pillars (Left +X, Right -X)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.14 * S, L.plinthH, L.pillarD + 0.14 * S, 0.024 * S, 2, smooth, 0.94));
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.shaftH, L.pillarD, 0.024 * S, 2, smooth, 0.96));
  const capLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.10 * S, L.capH * 0.45, L.pillarD + 0.10 * S, 0.018 * S, 2, smooth));
  const capUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.18 * S, L.capH * 0.58, L.pillarD + 0.18 * S, 0.020 * S, 2, smooth, 1.04));
  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.014 * S, 1, 2.5));
  const bandCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.045 * S, 0.065 * S, L.pillarD + 0.045 * S, 0.012 * S, 1, 2.8));
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.15 * S, 0.045 * S],
    [0.085 * S, 0.095 * S],
    [0.135 * S, 0.18 * S],
    [0.125 * S, 0.25 * S],
    [0.055 * S, 0.32 * S],
    [0, 0.36 * S]
  ], lodSeg(14, 10));
  const backReliefGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0.10 * S], [0.08 * S, 0.10 * S], [0.08 * S, -0.04 * S], [0, -0.11 * S], [-0.08 * S, -0.04 * S]],
    0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));

  const pillarGroups = {};
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const pGrp = makeGroup(`gate_pillar_${side}_grp`);
    pGrp.position.set(sx * L.pillarX, 0, 0);
    animGroup.add(pGrp);
    pillarGroups[side] = pGrp;

    const plinth = markNamedPart(makeMesh(`pillar_${side}_plinth`, plinthGeo, matStoneTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    pGrp.add(plinth);

    const shaft = markNamedPart(makeMesh(`pillar_${side}_shaft`, shaftGeo, matStone));
    shaft.position.set(0, L.plinthH + L.shaftH * 0.5, 0);
    pGrp.add(shaft);

    const collar = makeMesh(`pillar_${side}_iron_collar`, bandCollarGeo, matIron);
    collar.position.set(0, L.plinthH + L.shaftH * 0.16, 0);
    pGrp.add(collar);

    const capLow = makeMesh(`pillar_${side}_cap_lower`, capLowerGeo, matStoneTrim);
    capLow.position.set(0, L.plinthH + L.shaftH + L.capH * 0.22, 0);
    pGrp.add(capLow);

    const capTop = markNamedPart(makeMesh(`pillar_${side}_cap_upper`, capUpperGeo, matStoneTrim));
    capTop.position.set(0, L.plinthH + L.shaftH + L.capH * 0.72, 0);
    pGrp.add(capTop);

    // Outer recessed stone niche for silhouette depth on left/right elevations
    const nicheGeo = makeRecessedPanel(0.06 * S, L.shaftH * 0.56, L.pillarD * 0.52, 0.045 * S, 0.036 * S, 0.010 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const niche = makeMesh(`pillar_${side}_side_niche`, nicheGeo, matStoneTrim);
    niche.position.set(sx * (L.pillarW * 0.5 + 0.008 * S), L.plinthH + L.shaftH * 0.52, 0);
    pGrp.add(niche);
    nicheGeo.dispose();

    // Cornerstone quoins on front & back outer corners
    for (let q = 0; q < 3; q++) {
      const qy = L.plinthH + 0.36 * S + q * 0.44 * S;
      for (const sz of [-1, 1]) {
        const quoin = makeMesh(`pillar_${side}_quoin_${q}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneTrim);
        quoin.position.set(sx * (L.pillarW * 0.5 - 0.042 * S), qy, sz * (L.pillarD * 0.5 - 0.042 * S));
        pGrp.add(quoin);
      }
    }

    // Back-face decorative iron shield relief so back_34 view has intentional detail
    const backRelief = makeMesh(`pillar_${side}_back_relief`, backReliefGeo, matIron);
    backRelief.position.set(0, L.plinthH + L.shaftH * 0.62, -(L.pillarD * 0.5 + 0.008 * S));
    pGrp.add(backRelief);

    const backStud = makeMesh(`pillar_${side}_back_stud`, new THREE.SphereGeometry(0.022 * S, 8, 6), matBrass);
    backStud.position.set(0, L.plinthH + L.shaftH * 0.62, -(L.pillarD * 0.5 + 0.026 * S));
    pGrp.add(backStud);

    if (!L.hasArchway) {
      const finial = markNamedPart(makeMesh(`pillar_${side}_finial`, finialGeo, matBrass));
      finial.position.set(0, L.pillarTopY - 0.012 * S, 0);
      pGrp.add(finial);
    }

    // Hinge knuckles on inner pillar face (upper & lower)
    const knuckleGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.11 * S, 10);
    for (const [kIdx, ky] of [[1, L.doorBaseY + L.leafH * 0.22], [2, L.doorBaseY + L.leafH * 0.76]]) {
      const kn = makeMesh(`pillar_${side}_hinge_knuckle_${kIdx}`, knuckleGeo, matIron);
      kn.position.set(-sx * (L.pillarW * 0.5 + 0.010 * S), ky, L.hingeZ);
      pGrp.add(kn);
    }
    knuckleGeo.dispose();

    addAutoCollider(pGrp, {
      name: `col_pillar_${side}`,
      type: 'box',
      parentNode: pGrp,
      layer: 'architecture'
    });
  }
  plinthGeo.dispose(); shaftGeo.dispose(); capLowerGeo.dispose(); capUpperGeo.dispose();
  quoinGeo.dispose(); bandCollarGeo.dispose(); finialGeo.dispose(); backReliefGeo.dispose();

  // 3. Macro Asymmetric Diorama Accents (Left Mossy Bollard & Right Cornerstone Moss Cluster)
  const bollardGeo = makeLatheProfile([
    [0, 0],
    [0.13 * S, 0],
    [0.12 * S, 0.12 * S],
    [0.095 * S, 0.34 * S],
    [0.105 * S, 0.39 * S],
    [0.08 * S, 0.46 * S],
    [0, 0.49 * S]
  ], lodSeg(12, 8));
  const bollard = markNamedPart(makeMesh('gate_asymmetric_bollard_l', bollardGeo, matStoneTrim));
  bollard.position.set(L.pillarX + L.pillarW * 0.5 + 0.20 * S, 0, L.pillarD * 0.32);
  bollard.rotation.z = -0.03;
  animGroup.add(bollard);
  bollardGeo.dispose();

  const mossGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.4, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.05, seed: 19 });
  const mossLeft = makeMesh('gate_moss_tuft_l', mossGeo, matMoss);
  mossLeft.position.set(L.pillarX - L.pillarW * 0.18, L.plinthH + 0.015 * S, L.pillarD * 0.5 + 0.025 * S);
  mossLeft.rotation.set(0.05, 0.35, -0.04);
  animGroup.add(mossLeft);

  const mossRight = makeMesh('gate_moss_tuft_r', mossGeo, matMoss);
  mossRight.position.set(-L.pillarX - L.pillarW * 0.34, L.pillarTopY - 0.01 * S, -L.pillarD * 0.22);
  mossRight.scale.set(0.85, 0.80, 0.90);
  mossRight.rotation.set(-0.04, -0.6, 0.05);
  animGroup.add(mossRight);
  mossGeo.dispose();

  // 4. Overhead Stone Archway, Keystone & Dual-Sided Heraldic Crest (Structure Knob)
  if (L.hasArchway) {
    const archGrp = makeGroup('gate_archway_grp');
    animGroup.add(archGrp);

    const archSpanHalf = L.pillarX + L.pillarW * 0.30;
    const innerSpanHalf = L.openW * 0.5 + 0.03 * S;
    const archPts = [];
    const segs = 12;
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI - (i / segs) * Math.PI;
      archPts.push([Math.cos(a) * archSpanHalf, Math.sin(a) * (L.archRise + L.archThick * 0.45) * 0.92 + 0.08 * S]);
    }
    for (let i = segs; i >= 0; i--) {
      const a = Math.PI - (i / segs) * Math.PI;
      archPts.push([Math.cos(a) * innerSpanHalf, Math.sin(a) * (L.archRise * 0.62)]);
    }
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archD, 0.022 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const archMesh = markNamedPart(makeMesh('gate_stone_arch', archGeo, matStone));
    archMesh.position.set(0, L.pillarTopY - 0.04 * S, 0);
    archGrp.add(archMesh);
    archGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, L.archD + 0.065 * S, 0.022 * S, 2, smooth, 1.18));
    const keystone = markNamedPart(makeMesh('gate_arch_keystone', keystoneGeo, matStoneTrim));
    keystone.position.set(0, L.pillarTopY + L.archRise + 0.04 * S, 0);
    archGrp.add(keystone);
    keystoneGeo.dispose();

    const crestShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.12 * S, 0.13 * S], [0.12 * S, 0.13 * S], [0.11 * S, -0.05 * S], [0, -0.15 * S], [-0.11 * S, -0.05 * S]],
      0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const matCrestDecal = makeCanvasDecal('mat_gate_crest_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.crestBg,
        primaryColor: pal.brass,
        accentColor: pal.glow,
        transparentBg: false
      });
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25 });

    for (const [fTag, sz] of [['front', 1], ['back', -1]]) {
      const shield = makeMesh(`gate_crest_shield_${fTag}`, crestShieldGeo, matBrass);
      shield.position.set(0, L.pillarTopY + L.archRise + 0.03 * S, sz * (L.archD * 0.5 + 0.038 * S));
      archGrp.add(shield);

      mountSurfaceDecal(`gate_crest_decal_${fTag}`, shield, matCrestDecal, [0.16 * S, 0.17 * S], {
        face: sz > 0 ? '+z' : '-z',
        surfaceOffset: 0.005 * S,
        parent: archGrp
      });
    }
    crestShieldGeo.dispose();

    // Wrought-iron top crown rail & spire finial
    const rCrownSpire = 0.022 * S;
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rCrownSpire * 1.4, 0.24 * S, 6)));
    const centerSpire = makeMesh('gate_arch_center_spire', spireGeo, matIron);
    centerSpire.position.set(0, L.archTopY + 0.16 * S, 0);
    archGrp.add(centerSpire);

    const orbGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    const centerOrb = makeMesh('gate_arch_center_orb', orbGeo, matBrass);
    centerOrb.position.set(0, L.archTopY + 0.045 * S, 0);
    archGrp.add(centerOrb);

    for (const sx of [-1, 1]) {
      const scrollPts = [
        [sx * 0.16 * S, L.archTopY - 0.02 * S, 0],
        [sx * 0.42 * S, L.archTopY + 0.06 * S, 0],
        [sx * (L.pillarX * 0.72), L.pillarTopY + L.archRise * 0.62, 0],
        [sx * (L.pillarX - 0.06 * S), L.pillarTopY + 0.08 * S, 0]
      ];
      const scrollGeo = makeTaperedTube(scrollPts, [0.020 * S, 0.018 * S, 0.016 * S, 0.022 * S], 14, 8);
      const scroll = makeMesh(`gate_arch_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matIron);
      archGrp.add(scroll);
      scrollGeo.dispose();

      const sideOrb = makeMesh(`gate_arch_orb_${sx > 0 ? 'l' : 'r'}`, orbGeo, matBrass);
      sideOrb.position.set(sx * (L.pillarX - 0.02 * S), L.pillarTopY + 0.06 * S, 0);
      archGrp.add(sideOrb);
    }
    spireGeo.dispose(); orbGeo.dispose();

    addAutoCollider(archGrp, {
      name: 'col_arch_lintel',
      type: 'box',
      parentNode: archGrp,
      layer: 'architecture'
    });
  }

  // 5. Twin Hinged Gate Leaves (Zeroed Rest Pose + Outward +Z Swing Clearance)
  const openRad = L.openAmount * 1.48;
  const kickH = L.leafH * 0.44;
  const upperBarH = L.leafH - kickH - 0.08 * S;
  const picketCount = Math.max(3, Math.round(L.leafW / (0.21 * S)));
  const rPicket = 0.016 * S;
  const rRivet = 0.012 * S;

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, kickH, L.leafD, 0.014 * S, 2, smooth));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW + 0.012 * S, 0.072 * S, L.leafD + 0.022 * S, 0.010 * S, 1, 2.8));
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.leafH, L.leafD + 0.018 * S, 0.010 * S, 1, 2.8));
  const picketGeo = new THREE.CylinderGeometry(rPicket, rPicket * 1.08, upperBarH + 0.06 * S, 8);
  const spearGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rPicket * 1.75, 0.11 * S, 4)));
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const handleGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 14);
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const dirIn = -sx;
    const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sx * L.hingeX, L.doorBaseY, L.hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 100] } : { y: [-100, 0] },
      defaultOpenRatio: L.openAmount
    }));

    const offsetRotY = side === 'l' ? openRad : -openRad;
    const leafOffset = makeOffsetGroup(pivot, `door_${side}_open_offset`, { rot: [0, offsetRotY, 0] });

    const leafCenterX = dirIn * (L.leafW * 0.5);

    // Lower oak timber panel
    const kick = markNamedPart(makeMesh(`door_${side}_oak_panel`, kickGeo, matWood));
    kick.position.set(leafCenterX, kickH * 0.5, 0);
    leafOffset.add(kick);

    // Outer hinge stile & inner meeting stile
    const outerStile = makeMesh(`door_${side}_outer_stile`, stileGeo, matIron);
    outerStile.position.set(dirIn * 0.036 * S, L.leafH * 0.5, 0);
    leafOffset.add(outerStile);

    const innerStile = makeMesh(`door_${side}_inner_stile`, stileGeo, matIron);
    innerStile.position.set(dirIn * (L.leafW - 0.036 * S), L.leafH * 0.5, 0);
    leafOffset.add(innerStile);

    // Three horizontal iron rails (bottom, mid, top)
    for (const [rTag, ry] of [['bot', 0.042 * S], ['mid', kickH + 0.012 * S], ['top', L.leafH - 0.036 * S]]) {
      const rail = makeMesh(`door_${side}_rail_${rTag}`, railGeo, matIron);
      rail.position.set(leafCenterX, ry, 0);
      leafOffset.add(rail);
    }

    // Domed brass rivets on both front & back of mid rail
    for (const sz of [-1, 1]) {
      for (let rv = 0; rv < 3; rv++) {
        const rx = dirIn * (0.14 + rv * 0.34) * L.leafW;
        const rivet = makeMesh(`door_${side}_rivet_${sz > 0 ? 'f' : 'b'}_${rv}`, rivetGeo, matBrass);
        rivet.position.set(rx, kickH + 0.012 * S, sz * (L.leafD * 0.5 + 0.015 * S));
        leafOffset.add(rivet);
      }
    }

    // Upper wrought-iron portcullis pickets + spearhead finials
    for (let p = 0; p < picketCount; p++) {
      const frac = (p + 1) / (picketCount + 1);
      const px = dirIn * frac * L.leafW;
      const picket = makeMesh(`door_${side}_picket_${p + 1}`, picketGeo, matIron);
      picket.position.set(px, kickH + upperBarH * 0.5 + 0.02 * S, 0);
      leafOffset.add(picket);

      const spear = makeMesh(`door_${side}_spear_${p + 1}`, spearGeo, matBrass);
      spear.position.set(px, L.leafH + 0.045 * S, 0);
      leafOffset.add(spear);
    }

    // Front & back ring pull handles near meeting stile
    const handleX = dirIn * (L.leafW - 0.14 * S);
    for (const sz of [-1, 1]) {
      const handle = makeMesh(`door_${side}_ring_handle_${sz > 0 ? 'f' : 'b'}`, handleGeo, matBrass);
      handle.position.set(handleX, kickH + 0.012 * S, sz * (L.leafD * 0.5 + 0.032 * S));
      handle.rotation.x = sz * 0.25;
      leafOffset.add(handle);
    }

    // Central rune latch gem on left leaf meeting stile (focal interactive affordance)
    if (side === 'l') {
      const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.14 * S, 0.026 * S, 0.010 * S, 1, 2.8));
      const latchPlate = makeMesh('door_l_latch_plate', latchPlateGeo, matBrass);
      latchPlate.position.set(dirIn * (L.leafW - 0.025 * S), kickH + 0.012 * S, L.leafD * 0.5 + 0.016 * S);
      leafOffset.add(latchPlate);
      latchPlateGeo.dispose();

      const latchGem = makeMesh('door_l_latch_rune_gem', lockGemGeo, matGlow, false);
      latchGem.position.set(dirIn * (L.leafW - 0.025 * S), kickH + 0.012 * S, L.leafD * 0.5 + 0.036 * S);
      leafOffset.add(latchGem);
    }

    addAutoCollider(leafOffset, {
      name: `col_door_${side}`,
      type: 'box',
      parentNode: leafOffset,
      layer: 'mechanism'
    });
  }
  kickGeo.dispose(); railGeo.dispose(); stileGeo.dispose();
  picketGeo.dispose(); spearGeo.dispose(); rivetGeo.dispose();
  handleGeo.dispose(); lockGemGeo.dispose();

  // 6. Twin Hanging Forged-Iron Lanterns (Structure Knob + Day/Night Emissive)
  if (L.hasLanterns) {
    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.095 * S, 0.025 * S],
      [0.045 * S, 0.075 * S],
      [0.022 * S, 0.105 * S],
      [0, 0.115 * S]
    ], lodSeg(10, 8));
    const lanBaseGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.026 * S, -0.03 * S],
      [0.088 * S, 0],
      [0.092 * S, 0.024 * S],
      [0, 0.024 * S]
    ], lodSeg(10, 8));
    const lanGlassGeo = new THREE.CylinderGeometry(0.072 * S, 0.060 * S, 0.165 * S, 8);
    const rFlame = 0.034 * S;
    const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rFlame, 0)));
    const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.026 * S, 0.010 * S, 1, 2.8));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * L.pillarX;
      const wallZ = L.pillarD * 0.5;
      const brkY = L.lanternY + 0.22 * S;

      const plate = makeMesh(`lantern_${side}_wall_plate`, wallPlateGeo, matIron);
      plate.position.set(px, brkY - 0.04 * S, wallZ + 0.008 * S);
      animGroup.add(plate);

      const armGeo = makeTaperedTube([
        [px, brkY, wallZ - 0.01 * S],
        [px, brkY + 0.035 * S, wallZ + 0.12 * S],
        [px, brkY + 0.015 * S, L.lanternZ]
      ], [0.018 * S, 0.015 * S, 0.014 * S], 10, 8);
      const arm = makeMesh(`lantern_${side}_bracket_arm`, armGeo, matIron);
      animGroup.add(arm);
      armGeo.dispose();

      // Diagonal support strut + chain link down to lantern cap (zero floating)
      makeStrutBetween(
        `lantern_${side}_bracket_brace`,
        [px, brkY - 0.11 * S, wallZ + 0.01 * S],
        [px, brkY + 0.02 * S, wallZ + 0.13 * S],
        0.011 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `lantern_${side}_chain`,
        [px, brkY + 0.012 * S, L.lanternZ],
        [px, L.lanternY + 0.085 * S, L.lanternZ],
        0.009 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );

      const cap = markNamedPart(makeMesh(`lantern_${side}_cap`, lanCapGeo, matIron));
      cap.position.set(px, L.lanternY + 0.02 * S, L.lanternZ);
      animGroup.add(cap);

      const base = makeMesh(`lantern_${side}_base`, lanBaseGeo, matIron);
      base.position.set(px, L.lanternY - 0.165 * S, L.lanternZ);
      animGroup.add(base);

      const glass = makeMesh(`lantern_${side}_glass`, lanGlassGeo, matGlass, false);
      glass.position.set(px, L.lanternY - 0.062 * S, L.lanternZ);
      animGroup.add(glass);

      const core = markNamedPart(makeMesh(`lantern_${side}_glow_core`, lanCoreGeo, matGlow, false));
      core.position.set(px, L.lanternY - 0.062 * S, L.lanternZ);
      core.scale.set(0.95, 1.35, 0.95);
      animGroup.add(core);

      for (let m = 0; m < 4; m++) {
        const ang = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
        const mx = px + Math.cos(ang) * 0.078 * S;
        const mz = L.lanternZ + Math.sin(ang) * 0.078 * S;
        makeStrutBetween(
          `lantern_${side}_mullion_${m + 1}`,
          [mx, L.lanternY - 0.155 * S, mz],
          [mx, L.lanternY + 0.025 * S, mz],
          0.007 * S,
          matIron,
          { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
    lanCapGeo.dispose(); lanBaseGeo.dispose(); lanGlassGeo.dispose();
    lanCoreGeo.dispose(); wallPlateGeo.dispose();
  }

  // 7. Standard Sockets
  addSocket('interior_socket', animGroup, [0, L.sillH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasArchway ? L.archTopY + 0.05 * S : L.pillarTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.pillarX, L.lanternY - 0.06 * S, L.lanternZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.pillarX, L.lanternY - 0.06 * S, L.lanternZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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