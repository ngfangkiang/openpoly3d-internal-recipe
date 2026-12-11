// Asset: wrought_iron_garden_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular wrought iron estate garden gate with dual hinged leaves, stone piers, scrollwork arch & lanterns.

export const meta = {
  id: 'wrought_iron_garden_gate',
  name: 'Wrought Iron Garden Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'garden_entry', 'customizable_colorway'],
  sceneTags: ['garden', 'gate', 'wrought_iron', 'fence', 'boundary', 'estate', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular fence mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular fence mating anchor at x = +1.0m',
    top_stack: 'Top center apex anchor for optional garden signage or wreath'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'estate_obsidian',
      options: ['estate_obsidian', 'verdigris_manor', 'gilded_botanical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.8,
      max: 2.6,
      step: 0.2
    },
    picketPerLeaf: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasArchAndLanterns: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Estate Obsidian Gate',
      values: { colorway: 'estate_obsidian', accentColor: '', gateHeight: 2.2, picketPerLeaf: 4, hasArchAndLanterns: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Garden Entry',
      values: { colorway: 'estate_obsidian', accentColor: '', gateHeight: 1.8, picketPerLeaf: 3, hasArchAndLanterns: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Gilded Arch Gate',
      values: { colorway: 'gilded_botanical', accentColor: '', gateHeight: 2.6, picketPerLeaf: 5, hasArchAndLanterns: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Lit Verdigris Manor',
      values: { colorway: 'verdigris_manor', accentColor: '#FF9E2C', gateHeight: 2.4, picketPerLeaf: 4, hasArchAndLanterns: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Courtyard Gate',
      values: { colorway: 'verdigris_manor', accentColor: '#00E5FF', gateHeight: 2.0, picketPerLeaf: 5, hasArchAndLanterns: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'wrought_iron_fence_panel',
    'stone_garden_pillar_corner',
    'wrought_iron_garden_arch',
    'ornate_pillar_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['estate_obsidian', 'verdigris_manor', 'gilded_botanical'], 'estate_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.8, 2.6, 2.2);
  const picketPerLeaf = clampInt(options.picketPerLeaf, 3, 5, 4);
  const hasArchAndLanterns = options.hasArchAndLanterns !== undefined ? Boolean(options.hasArchAndLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, picketPerLeaf, hasArchAndLanterns, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'modular_2m_kit',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    estate_obsidian:  { stone: '#8E8A82', stoneTrim: '#69655E', iron: '#2E333B', brass: '#D4A24C', ivy: '#3B8C5A', glass: '#9AD8F5', glow: '#FF9E2C' },
    verdigris_manor:  { stone: '#767E78', stoneTrim: '#525B56', iron: '#36524E', brass: '#C29248', ivy: '#2E6F40', glass: '#A2E0D8', glow: '#FF9E2C' },
    gilded_botanical: { stone: '#C9BCA6', stoneTrim: '#9C8B72', iron: '#2A2F38', brass: '#E6B84C', ivy: '#469A54', glass: '#B5E4F7', glow: '#FFD27D' }
  };
  const pal = PALETTES[colorway] || PALETTES.estate_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalW = 2.0;
  const pierW = 0.28;
  const pierD = 0.30;
  const pierX = totalW * 0.5 - pierW * 0.5;
  const pierH = gateHeight;
  const plinthH = 0.26;
  const capH = 0.11;
  const clearHalfW = totalW * 0.5 - pierW;
  const hingeX = clearHalfW - 0.04;
  const leafW = hingeX - 0.016;
  const leafBotY = 0.095;
  const leafOuterTopY = gateHeight - 0.34;
  const leafCenterTopY = gateHeight - 0.10;
  const archApexY = pierH + 0.52;
  const topAnchorY = hasArchAndLanterns ? archApexY + 0.14 : pierH + 0.22;

  const L = strictLayout({
    totalW, pierW, pierD, pierX, pierH, plinthH, capH,
    clearHalfW, hingeX, leafW, leafBotY, leafOuterTopY, leafCenterTopY,
    archApexY, topAnchorY,
    rPicket: 0.013, rScroll: 0.009, rArch: 0.018, rRing: 0.046
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.pierH], microKind: 'stone'
  });
  const matStoneTrim = makeMat('mat_gate_stone_trim', 'stone_mineral', {
    color: pal.stoneTrim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.pierH], microKind: 'stone'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matIvy = makeMat('mat_gate_ivy', 'cloth_accent', {
    color: pal.ivy, roughness: 0.72, metalness: 0.02, microKind: 'bark'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
  });
  const matGlow = makeMat('mat_gate_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.estate_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_stone_trim) matByName.mat_gate_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_ivy) matByName.mat_gate_ivy.color.set(p.ivy);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_lantern_glow) {
      matByName.mat_gate_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gate_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gate_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Flanking Stone Piers (strictly flat at x = ±1.000m, decorative collars inset to |x| <= 0.996m)
  const pierGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.292, L.plinthH, L.pierD + 0.06, 0.014, 1, smoothVal));
  const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.292, 0.075, L.pierD + 0.04, 0.010, 1, smoothVal));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.292, L.capH, L.pierD + 0.07, 0.014, 1, smoothVal));
  const ashlarGeo = makeRoundedBox(0.16, 0.11, 0.022, 0.008, 1, 2.4);

  const pierMeshes = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const pier = markNamedPart(makeMesh(`stone_pier_${tag}`, pierGeo, matStone));
    pier.position.set(sgn * L.pierX, L.pierH * 0.5, 0);
    animGroup.add(pier);
    pierMeshes[tag] = pier;

    const collarX = sgn * 0.850;
    const plinth = makeMesh(`pier_plinth_${tag}`, plinthGeo, matStoneTrim);
    plinth.position.set(collarX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const midBand = makeMesh(`pier_midband_${tag}`, midBandGeo, matStoneTrim);
    midBand.position.set(collarX, L.pierH * 0.52, 0);
    animGroup.add(midBand);

    const cap = markNamedPart(makeMesh(`pier_cap_${tag}`, capGeo, matStoneTrim));
    cap.position.set(collarX, L.pierH - L.capH * 0.5, 0);
    animGroup.add(cap);

    const blocks = [
      [sgn * 0.84, L.plinthH + 0.28, L.pierD * 0.5 + 0.008],
      [sgn * 0.87, L.pierH * 0.72, L.pierD * 0.5 + 0.008],
      [sgn * 0.85, L.plinthH + 0.42, -(L.pierD * 0.5 + 0.008)],
      [sgn * 0.84, L.pierH * 0.76, -(L.pierD * 0.5 + 0.008)]
    ];
    for (let bi = 0; bi < blocks.length; bi++) {
      const blk = makeMesh(`pier_ashlar_${tag}_${bi + 1}`, ashlarGeo, matStoneTrim);
      blk.position.set(blocks[bi][0], blocks[bi][1], blocks[bi][2]);
      animGroup.add(blk);
    }
  }
  pierGeo.dispose(); plinthGeo.dispose(); midBandGeo.dispose(); capGeo.dispose(); ashlarGeo.dispose();

  // Estate plaque decal on left pier front face
  const matPlaque = makeCanvasDecal('mat_estate_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6C275';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GARDEN', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('pier_estate_plaque', pierMeshes.l, matPlaque, [0.18, 0.09], {
    face: '+z',
    offsetUV: [0, L.pierH * 0.14],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // Low stone threshold curb & brass center stop pin
  const curbGeo = makeRoundedBox(L.clearHalfW * 2.0 + 0.02, 0.056, 0.24, 0.012, 1, smoothVal);
  const curbMesh = markNamedPart(makeMesh('gate_threshold_curb', curbGeo, matStoneTrim));
  curbMesh.position.set(0, 0.028, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const stopGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.032, 0.022], [0.018, 0.036], [0, 0.040]], 10);
  const stopPin = makeMesh('gate_center_stop', stopGeo, matBrass);
  stopPin.position.set(0, 0.050, 0);
  animGroup.add(stopPin);
  stopGeo.dispose();

  // Asymmetric climbing ivy vine on left pier for garden silhouette warmth
  const vinePts = [
    [-0.73, 0.22, 0.14],
    [-0.71, L.pierH * 0.36, 0.16],
    [-0.75, L.pierH * 0.56, 0.165],
    [-0.72, L.pierH * 0.78, 0.155],
    [-0.78, L.pierH - 0.14, 0.14]
  ];
  const vineGeo = makeTaperedTube(vinePts, [0.014, 0.012, 0.011, 0.009, 0.007], 14, 6);
  const vineMesh = markNamedPart(makeMesh('pier_ivy_vine', vineGeo, matIvy));
  animGroup.add(vineMesh);
  vineGeo.dispose();

  const leafPts = [
    [-0.71, L.pierH * 0.32, 0.17, 0.068],
    [-0.74, L.pierH * 0.52, 0.175, 0.076],
    [-0.71, L.pierH * 0.70, 0.165, 0.064],
    [-0.77, L.pierH * 0.86, 0.155, 0.072]
  ];
  for (let li = 0; li < leafPts.length; li++) {
    const [lx, ly, lz, lr] = leafPts[li];
    const lGeo = makeSmoothBlob(lr, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: 1.1, scaleY: 0.85, scaleZ: 0.65, seed: 21 + li * 7 });
    const leafCluster = makeMesh(`pier_ivy_cluster_${li + 1}`, lGeo, matIvy);
    leafCluster.position.set(lx, ly, lz);
    leafCluster.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.14);
    animGroup.add(leafCluster);
    lGeo.dispose();
  }

  // 2. Overhead Wrought Iron Archway & Twin Carriage Lanterns (or sculpted stone finials)
  if (hasArchAndLanterns) {
    const archSamples = 15;
    const outerArchPts = [];
    const innerArchPts = [];
    const archSpanX = L.pierX - 0.08;
    const archRise = L.archApexY - L.pierH;
    for (let i = 0; i <= archSamples; i++) {
      const t = i / archSamples;
      const ang = Math.PI * (1 - t);
      const ax = Math.cos(ang) * archSpanX;
      const ayOuter = L.pierH - 0.04 + Math.sin(ang) * (archRise + 0.04);
      const ayInner = L.pierH - 0.04 + Math.sin(ang) * (archRise - 0.11);
      outerArchPts.push([ax, ayOuter, 0]);
      innerArchPts.push([ax, ayInner, 0]);
    }
    const outerArchGeo = makeTaperedTube(outerArchPts, L.rArch, 22, 8);
    const innerArchGeo = makeTaperedTube(innerArchPts, L.rArch * 0.78, 22, 8);
    animGroup.add(markNamedPart(makeMesh('gate_arch_outer', outerArchGeo, matIron)));
    animGroup.add(makeMesh('gate_arch_inner', innerArchGeo, matIron));
    outerArchGeo.dispose();
    innerArchGeo.dispose();

    const strutAngles = [0.22, 0.36, 0.50, 0.64, 0.78];
    for (let si = 0; si < strutAngles.length; si++) {
      const ang = Math.PI * (1 - strutAngles[si]);
      const pA = [Math.cos(ang) * archSpanX, L.pierH - 0.04 + Math.sin(ang) * (archRise - 0.11), 0];
      const pB = [Math.cos(ang) * archSpanX, L.pierH - 0.04 + Math.sin(ang) * (archRise + 0.04), 0];
      makeStrutBetween(`gate_arch_strut_${si + 1}`, pA, pB, 0.010, matBrass, { embed: 0.012, radialSeg: 6, parent: animGroup });
    }

    const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022], [0.068, -0.022], [0.078, 0], [0.068, 0.022], [0, 0.022]
    ], 12));
    const rosette = markNamedPart(makeMesh('gate_arch_rosette', rosetteGeo, matBrass));
    rosette.rotation.x = Math.PI * 0.5;
    rosette.position.set(0, L.archApexY - 0.075, 0);
    animGroup.add(rosette);
    rosetteGeo.dispose();

    const apexFinialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052, 0)));
    const apexFinial = makeMesh('gate_arch_finial', apexFinialGeo, matBrass);
    apexFinial.scale.set(0.68, 1.85, 0.68);
    apexFinial.position.set(0, L.archApexY + 0.075, 0);
    animGroup.add(apexFinial);
    apexFinialGeo.dispose();

    // Twin pillar carriage lanterns
    const lanBaseGeo = makeRoundedBox(0.17, 0.055, 0.17, 0.010, 1, smoothVal);
    const lanGlassGeo = new THREE.CylinderGeometry(0.062, 0.048, 0.16, 6);
    const lanGlowGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
    const lanRoofGeo = makeLatheProfile([
      [0, 0], [0.105, 0], [0.088, 0.032], [0.034, 0.088], [0.016, 0.115], [0, 0.145]
    ], 6);

    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const lx = sgn * L.pierX;
      const ly = L.pierH;

      const lBase = markNamedPart(makeMesh(`lantern_base_${tag}`, lanBaseGeo, matIron));
      lBase.position.set(lx, ly + 0.022, 0);
      animGroup.add(lBase);

      const lGlass = makeMesh(`lantern_glass_${tag}`, lanGlassGeo, matGlass, false);
      lGlass.position.set(lx, ly + 0.125, 0);
      animGroup.add(lGlass);

      const lGlow = makeMesh(`lantern_core_${tag}`, lanGlowGeo, matGlow, false);
      lGlow.scale.set(0.85, 1.35, 0.85);
      lGlow.position.set(lx, ly + 0.125, 0);
      animGroup.add(lGlow);

      const lRoof = makeMesh(`lantern_roof_${tag}`, lanRoofGeo, matIron);
      lRoof.position.set(lx, ly + 0.20, 0);
      animGroup.add(lRoof);

      for (const [cx, cz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        makeStrutBetween(
          `lantern_post_${tag}_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`,
          [lx + cx * 0.056, ly + 0.042, cz * 0.056],
          [lx + cx * 0.068, ly + 0.208, cz * 0.068],
          0.008, matBrass, { embed: 0.010, radialSeg: 6, parent: animGroup }
        );
      }
    }
    lanBaseGeo.dispose(); lanGlassGeo.dispose(); lanGlowGeo.dispose(); lanRoofGeo.dispose();
  } else {
    // Sculpted stone finial pedestals & brass orbs when arch/lanterns are disabled
    const pedGeo = makeRoundedBox(0.20, 0.075, 0.20, 0.012, 1, smoothVal);
    const orbGeo = makeLatheProfile([
      [0, 0], [0.052, 0], [0.036, 0.032], [0.066, 0.088], [0.054, 0.132], [0.014, 0.156], [0, 0.172]
    ], 12);
    for (const sgn of [-1, 1]) {
      const tag = sgn < 0 ? 'l' : 'r';
      const ped = makeMesh(`pier_finial_base_${tag}`, pedGeo, matStoneTrim);
      ped.position.set(sgn * L.pierX, L.pierH + 0.032, 0);
      animGroup.add(ped);

      const orb = markNamedPart(makeMesh(`pier_finial_orb_${tag}`, orbGeo, matBrass));
      orb.position.set(sgn * L.pierX, L.pierH + 0.065, 0);
      animGroup.add(orb);
    }
    pedGeo.dispose(); orbGeo.dispose();
  }

  // 3. Articulated Double Wrought Iron Gate Leaves (Zeroed Rest Pose + Offset Preview)
  const hingeBarrelGeo = makeLatheProfile([[0, -0.048], [0.022, -0.048], [0.022, 0.048], [0, 0.048]], 10);
  const spearGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.009, 6, 14);
  const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.15, 0.056, 0.008, 1, smoothVal));

  const leafOffsets = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const dir = -sgn; // Left leaf extends +X from -hingeX; right leaf extends -X from +hingeX
    const pivotPos = [sgn * L.hingeX, 0, 0];
    const openRad = sgn < 0 ? -openAmount * 1.35 : openAmount * 1.35;
    const limitsY = sgn < 0 ? [-105, 0] : [0, 105];

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, pivotPos, {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRad, 0] });
    leafOffsets[tag] = doorOff;

    // Static hinge straps bridging pier to pivot axis
    const hingeYs = [L.leafBotY + 0.24, L.leafOuterTopY - 0.20];
    for (let hi = 0; hi < hingeYs.length; hi++) {
      const hy = hingeYs[hi];
      makeStrutBetween(
        `gate_hinge_strap_${tag}_${hi + 1}`,
        [sgn * (L.clearHalfW + 0.03), hy, 0],
        [sgn * L.hingeX, hy, 0],
        0.015, matIron, { embed: 0.015, radialSeg: 8, parent: animGroup }
      );
      const barrel = makeMesh(`gate_hinge_barrel_${tag}_${hi + 1}`, hingeBarrelGeo, matBrass);
      barrel.position.set(0, hy, 0);
      doorOff.add(barrel);
    }

    // Outer & inner vertical stiles
    const outerStileH = L.leafOuterTopY - L.leafBotY;
    const innerStileH = L.leafCenterTopY - L.leafBotY;
    const outerStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, outerStileH, 0.042, 0.008, 1, smoothVal));
    const innerStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, innerStileH, 0.044, 0.008, 1, smoothVal));

    const outerStile = markNamedPart(makeMesh(`gate_outer_stile_${tag}`, outerStileGeo, matIron));
    outerStile.position.set(dir * 0.022, L.leafBotY + outerStileH * 0.5, 0);
    doorOff.add(outerStile);

    const innerStile = markNamedPart(makeMesh(`gate_inner_stile_${tag}`, innerStileGeo, matIron));
    innerStile.position.set(dir * (L.leafW - 0.022), L.leafBotY + innerStileH * 0.5, 0);
    doorOff.add(innerStile);
    outerStileGeo.dispose(); innerStileGeo.dispose();

    // Horizontal bottom, lower-scroll, and mid lock rails
    const railSpanW = L.leafW - 0.024;
    const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.056, 0.046, 0.008, 1, smoothVal));
    const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.036, 0.038, 0.007, 1, smoothVal));

    const botRail = makeMesh(`gate_bot_rail_${tag}`, botRailGeo, matIron);
    botRail.position.set(dir * L.leafW * 0.5, L.leafBotY + 0.028, 0);
    doorOff.add(botRail);

    const lowRailY = L.leafBotY + 0.34;
    const lowRail = makeMesh(`gate_low_rail_${tag}`, midRailGeo, matIron);
    lowRail.position.set(dir * L.leafW * 0.5, lowRailY, 0);
    doorOff.add(lowRail);

    const midRailY = L.leafBotY + outerStileH * 0.56;
    const midRail = makeMesh(`gate_mid_rail_${tag}`, midRailGeo, matIron);
    midRail.position.set(dir * L.leafW * 0.5, midRailY, 0);
    doorOff.add(midRail);
    botRailGeo.dispose(); midRailGeo.dispose();

    // Sweeping arched top rail rising gracefully toward center meeting stile
    const evalTopY = (u) => L.leafOuterTopY + (L.leafCenterTopY - L.leafOuterTopY) * Math.sin(u * Math.PI * 0.5);
    const topPts = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      topPts.push([dir * (0.018 + u * (L.leafW - 0.036)), evalTopY(u), 0]);
    }
    const topRailGeo = makeTaperedTube(topPts, 0.019, 14, 8);
    doorOff.add(markNamedPart(makeMesh(`gate_top_rail_${tag}`, topRailGeo, matIron)));
    topRailGeo.dispose();

    // Vertical wrought iron pickets with gilded spearhead finials
    for (let pi = 0; pi < picketPerLeaf; pi++) {
      const u = (pi + 1) / (picketPerLeaf + 1);
      const px = dir * (0.035 + u * (L.leafW - 0.070));
      const topY = evalTopY(u);
      makeStrutBetween(
        `gate_picket_${tag}_${pi + 1}`,
        [px, L.leafBotY + 0.03, 0],
        [px, topY + 0.095, 0],
        L.rPicket, matIron, { embed: 0.012, radialSeg: 6, parent: doorOff }
      );
      const spear = makeMesh(`gate_spear_${tag}_${pi + 1}`, spearGeo, matBrass);
      spear.scale.set(0.62, 1.85, 0.62);
      spear.position.set(px, topY + 0.135, 0);
      doorOff.add(spear);
    }

    // Ornate S-scroll filigree in lower & upper bays
    const scrollLowerPts = [
      [dir * (L.leafW * 0.16), L.leafBotY + 0.09, 0],
      [dir * (L.leafW * 0.34), L.leafBotY + 0.28, 0],
      [dir * (L.leafW * 0.52), L.leafBotY + 0.12, 0],
      [dir * (L.leafW * 0.72), L.leafBotY + 0.29, 0],
      [dir * (L.leafW * 0.84), L.leafBotY + 0.16, 0]
    ];
    const scrollLowerGeo = makeTaperedTube(scrollLowerPts, L.rScroll, 14, 6);
    doorOff.add(makeMesh(`gate_scroll_low_${tag}`, scrollLowerGeo, matBrass));
    scrollLowerGeo.dispose();

    const upperBaseY = midRailY + 0.10;
    const upperPeakY = evalTopY(0.5) - 0.12;
    const scrollUpperPts = [
      [dir * (L.leafW * 0.22), upperBaseY, 0],
      [dir * (L.leafW * 0.36), upperPeakY, 0],
      [dir * (L.leafW * 0.56), (upperBaseY + upperPeakY) * 0.52, 0],
      [dir * (L.leafW * 0.78), upperPeakY + 0.04, 0]
    ];
    const scrollUpperGeo = makeTaperedTube(scrollUpperPts, L.rScroll * 1.05, 14, 6);
    doorOff.add(makeMesh(`gate_scroll_hi_${tag}`, scrollUpperGeo, matBrass));
    scrollUpperGeo.dispose();

    // Lock plate & front/back ring pull handles on meeting stile
    const lockBox = makeMesh(`gate_lock_box_${tag}`, lockBoxGeo, matBrass);
    lockBox.position.set(dir * (L.leafW - 0.052), midRailY, 0);
    doorOff.add(lockBox);

    for (const fz of [-1, 1]) {
      const ring = makeMesh(`gate_handle_${tag}_${fz > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
      ring.position.set(dir * (L.leafW - 0.075), midRailY - 0.025, fz * 0.034);
      doorOff.add(ring);
    }
  }
  hingeBarrelGeo.dispose(); spearGeo.dispose(); ringGeo.dispose(); lockBoxGeo.dispose();

  // 4. Modular 2.0m Snap Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(leafOffsets.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: leafOffsets.l, layer: 'mechanism' });
  addAutoCollider(leafOffsets.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: leafOffsets.r, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}