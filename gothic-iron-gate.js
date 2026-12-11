// Asset: gothic_iron_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m Gothic wrought-iron double gate with ashlar stone piers, ogive arch & lanterns
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | alignMode: locked (2.000m grid)

export const meta = {
  id: 'gothic_iron_gate',
  name: 'Gothic Iron Gate',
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
  affordances: ['modular_2m_snap', 'openable_gate', 'boundary_barrier', 'customizable_colorway'],
  sceneTags: ['gothic', 'iron', 'gate', 'fence', 'modular', 'cemetery', 'manor', 'victorian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular boundary fence or wall mating connector',
    snap_right: 'Right 2m modular boundary fence or wall mating connector'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_manor',
      options: ['obsidian_manor', 'verdigris_crypt', 'gilded_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.0,
      max: 2.8,
      step: 0.2
    },
    picketCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLanterns: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Manor Gate',
      values: { colorway: 'obsidian_manor', accentColor: '', gateHeight: 2.4, picketCount: 4, hasLanterns: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Crypt Barrier',
      values: { colorway: 'verdigris_crypt', accentColor: '', gateHeight: 2.0, picketCount: 3, hasLanterns: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Cathedral Entrance',
      values: { colorway: 'gilded_cathedral', accentColor: '', gateHeight: 2.8, picketCount: 5, hasLanterns: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Lantern Gate',
      values: { colorway: 'obsidian_manor', accentColor: '#FF9E2C', gateHeight: 2.4, picketCount: 5, hasLanterns: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Verdigris Open Estate',
      values: { colorway: 'verdigris_crypt', accentColor: '#00E5FF', gateHeight: 2.6, picketCount: 4, hasLanterns: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'gothic_iron_fence_panel',
    'gothic_stone_corner_pillar',
    'wrought_iron_street_lamp',
    'cemetery_grave_marker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_manor', 'verdigris_crypt', 'gilded_cathedral'], 'obsidian_manor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 2.0, 2.8, 2.4);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, gateHeight, picketCount, hasLanterns, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    obsidian_manor:   { stone: '#686F7A', trim: '#4A505B', iron: '#2A3038', brass: '#C99A46', glass: '#A7D8F0', flame: '#FF9E2C' },
    verdigris_crypt:  { stone: '#5F6B66', trim: '#434D49', iron: '#324442', brass: '#8AA899', glass: '#9CE3E8', flame: '#00E5FF' },
    gilded_cathedral: { stone: '#8B857C', trim: '#635E56', iron: '#2C313A', brass: '#E2B44F', glass: '#FFE7B3', flame: '#FFAE38' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_manor;
  const flameHex = resolveHex(accentColor, pal.flame);

  const totalW = 2.0;
  const pierW = 0.28;
  const pierD = 0.32;
  const pierCenterX = totalW * 0.5 - pierW * 0.5;
  const gateOpenW = totalW - pierW * 2;
  const plinthH = 0.30;
  const capH = 0.14;
  const pierH = gateHeight;
  const shaftH = pierH - plinthH - capH;
  const threshH = 0.048;
  const hingeX = gateOpenW * 0.5 - 0.015;
  const leafW = hingeX - 0.014;
  const leafOuterH = gateHeight * 0.72;
  const leafInnerH = gateHeight * 0.84;
  const transomY = pierH - capH - 0.05;
  const archTopY = pierH + 0.46;
  const rScroll = 0.052;
  const rHandle = 0.044;

  const L = strictLayout({
    totalW, pierW, pierD, pierCenterX, gateOpenW,
    plinthH, capH, pierH, shaftH, threshH,
    hingeX, leafW, leafOuterH, leafInnerH,
    transomY, archTopY, rScroll, rHandle,
    picketCount, hasLanterns
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.archTopY], weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_gate_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.archTopY], weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matFlame = makeMat('mat_gate_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_manor;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_flame) {
      matByName.mat_gate_flame.color.set(fHex);
      setDayEmissive(matByName.mat_gate_flame, fHex, 0.25);
      setNightEmissive(matByName.mat_gate_flame, fHex, 1.65);
    }
  });

  // 1. Stone Threshold & Twin Modular 2.000m Boundary Piers (flat mating faces at x = +-1.000)
  const threshMesh = markNamedPart(makeMesh(
    'gate_threshold',
    makeRoundedBox(L.gateOpenW, L.threshH, L.pierD - 0.04, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
    matTrim
  ));
  threshMesh.position.set(0, L.threshH * 0.5, 0);
  animGroup.add(threshMesh);

  const plinthGeo = makeRoundedBox(L.pierW, L.plinthH, L.pierD + 0.04, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const shaftGeo = makeRoundedBox(L.pierW, L.shaftH, L.pierD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const capW = L.pierW - 0.008;
  const capXAbs = L.totalW * 0.5 - 0.004 - capW * 0.5;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, L.capH, L.pierD + 0.06, 0.014, 1, 2.6));
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.07, 0.065, L.pierD - 0.04, 0.010, 1, 2.6));
  const bandGeo = makeRoundedBox(capW - 0.004, 0.055, L.pierD + 0.028, 0.008, 1, 2.5);
  const ashlarGeo = makeRoundedBox(0.14, 0.11, 0.022, 0.006, 1, 2.5);

  const pierColliders = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const plinth = markNamedPart(makeMesh(`pier_plinth_${tag}`, plinthGeo, matTrim));
    plinth.position.set(sgn * L.pierCenterX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const shaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, shaftGeo, matStone));
    shaft.position.set(sgn * L.pierCenterX, L.plinthH + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const band = makeMesh(`pier_collar_band_${tag}`, bandGeo, matTrim);
    band.position.set(sgn * capXAbs, L.plinthH + L.shaftH * 0.62, 0);
    animGroup.add(band);

    const cap = markNamedPart(makeMesh(`pier_cap_${tag}`, capGeo, matTrim));
    cap.position.set(sgn * capXAbs, L.pierH - L.capH * 0.5, 0);
    animGroup.add(cap);

    const crown = makeMesh(`pier_crown_${tag}`, crownGeo, matStone);
    crown.position.set(sgn * capXAbs, L.pierH + 0.032, 0);
    animGroup.add(crown);

    for (const [ai, ay, az] of [[1, 0.72, 1], [2, 1.38, -1]]) {
      const ashlar = makeMesh(`pier_ashlar_${tag}_${ai}`, ashlarGeo, matTrim);
      ashlar.position.set(sgn * (L.pierCenterX - 0.03), ay, az * (L.pierD * 0.5 + 0.006));
      animGroup.add(ashlar);
    }

    if (hasLanterns) {
      const lBaseY = L.pierH + 0.062;
      const lx = sgn * capXAbs;
      const stem = makeMesh(`lantern_stem_${tag}`, makeRoundedBox(0.056, 0.095, 0.056, 0.008, 1, 2.6), matIron);
      stem.position.set(lx, lBaseY + 0.045, 0);
      animGroup.add(stem);

      const tray = makeMesh(`lantern_tray_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.028, 0.145, 0.006, 1, 2.6)), matIron);
      tray.position.set(lx, lBaseY + 0.098, 0);
      animGroup.add(tray);

      const glassY = lBaseY + 0.21;
      const glassPane = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.105, 0.19, 0.105, 0.008, 1, 2.4), matGlass, false);
      glassPane.position.set(lx, glassY, 0);
      animGroup.add(glassPane);

      const flame = markNamedPart(makeMesh(`lantern_flame_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false));
      flame.position.set(lx, glassY - 0.01, 0);
      animGroup.add(flame);

      for (const [ci, cx, cz] of [[1, -0.058, -0.058], [2, 0.058, -0.058], [3, -0.058, 0.058], [4, 0.058, 0.058]]) {
        makeStrutBetween(
          `lantern_strut_${tag}_${ci}`,
          [lx + cx, lBaseY + 0.105, cz],
          [lx + cx * 1.15, lBaseY + 0.315, cz * 1.15],
          0.008, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
        );
      }

      const roof = makeMesh(`lantern_roof_${tag}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.115, 0.11, 4))), matIron);
      roof.rotation.y = Math.PI * 0.25;
      roof.position.set(lx, lBaseY + 0.365, 0);
      animGroup.add(roof);

      const finial = makeMesh(`lantern_finial_${tag}`, new THREE.SphereGeometry(0.020, 8, 6), matBrass);
      finial.position.set(lx, lBaseY + 0.425, 0);
      animGroup.add(finial);
    } else {
      const spire = makeMesh(`pier_spire_${tag}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.088, 0.24, 4))), matTrim);
      spire.rotation.y = Math.PI * 0.25;
      spire.position.set(sgn * capXAbs, L.pierH + 0.18, 0);
      animGroup.add(spire);
    }

    pierColliders.push({ tag, nodes: [plinth, shaft, cap] });
  }
  plinthGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); crownGeo.dispose(); bandGeo.dispose(); ashlarGeo.dispose();

  // 2. Overhead Wrought-Iron Gothic Ogive Arch & Crest Medallion
  const transomBar = markNamedPart(makeMesh('gate_arch_transom', bakeConvexEdgeHighlight(makeRoundedBox(L.gateOpenW + 0.04, 0.052, 0.056, 0.008, 1, 2.8)), matIron));
  transomBar.position.set(0, L.transomY, 0);
  animGroup.add(transomBar);

  const archSpanX = L.gateOpenW * 0.5 + 0.02;
  const archLeftPts = [
    [-archSpanX, L.transomY, 0],
    [-archSpanX * 0.72, L.transomY + 0.22, 0],
    [-archSpanX * 0.34, L.transomY + 0.41, 0],
    [0, L.archTopY, 0]
  ];
  const archRightPts = [
    [archSpanX, L.transomY, 0],
    [archSpanX * 0.72, L.transomY + 0.22, 0],
    [archSpanX * 0.34, L.transomY + 0.41, 0],
    [0, L.archTopY, 0]
  ];
  const archRibL = markNamedPart(makeMesh('gate_arch_rib_l', makeTaperedTube(archLeftPts, 0.024, 14, 8, { profile: 'rect', squareness: 0.7 }), matIron));
  const archRibR = markNamedPart(makeMesh('gate_arch_rib_r', makeTaperedTube(archRightPts, 0.024, 14, 8, { profile: 'rect', squareness: 0.7 }), matIron));
  animGroup.add(archRibL, archRibR);

  const archRingGeo = new THREE.TorusGeometry(0.075, 0.013, 6, 14);
  for (const [ri, rx, ry] of [[1, -0.36, L.transomY + 0.14], [2, 0.36, L.transomY + 0.14]]) {
    const ring = makeMesh(`gate_arch_scroll_${ri}`, archRingGeo, matIron);
    ring.position.set(rx, ry, 0);
    animGroup.add(ring);
  }
  archRingGeo.dispose();

  const crestMedallion = markNamedPart(makeMesh('gate_arch_crest', bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.135, 0.135, 0.044, 16)), matIron));
  crestMedallion.rotation.x = Math.PI * 0.5;
  crestMedallion.position.set(0, L.transomY + 0.21, 0);
  animGroup.add(crestMedallion);

  const crestRim = makeMesh('gate_arch_crest_rim', new THREE.TorusGeometry(0.135, 0.014, 8, 18), matBrass);
  crestRim.position.set(0, L.transomY + 0.21, 0);
  animGroup.add(crestRim);

  const apexFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.24], [0.048, 0.08], [0.022, 0.04], [0.056, -0.02], [0.020, -0.06], [-0.020, -0.06], [-0.056, -0.02], [-0.022, 0.04], [-0.048, 0.08]],
    0.024, 0.005, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const apexFinial = markNamedPart(makeMesh('gate_arch_finial', apexFinialGeo, matBrass));
  apexFinial.position.set(0, L.archTopY + 0.05, 0);
  animGroup.add(apexFinial);
  apexFinialGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_gate_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B44F';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.64, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.36, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 48px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('G', w * 0.5, h * 0.52, w * 0.48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.40 });

  mountSurfaceDecal('gate_crest_front', crestMedallion, matCrestDecal, [0.22, 0.22], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
  });
  mountSurfaceDecal('gate_crest_back', crestMedallion, matCrestDecal, [0.22, 0.22], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
  });

  // 3. Articulated Double Wrought-Iron Gate Leaves (door_l_pivot & door_r_pivot)
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.15], [0.026, 0.04], [0.014, 0.015], [0.030, -0.015], [0.012, -0.045], [-0.012, -0.045], [-0.030, -0.015], [-0.014, 0.015], [-0.026, 0.04]],
    0.016, 0.004, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }
  ));
  const scrollRingGeo = new THREE.TorusGeometry(L.rScroll, 0.010, 6, 12);
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.009, 6, 12);
  const rivetGeo = new THREE.SphereGeometry(0.010, 6, 6);
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.056, 0.052, 0.008, 1, 2.6));

  const doorHosts = [];
  for (const side of ['l', 'r']) {
    const isLeft = side === 'l';
    const dir = isLeft ? 1 : -1;
    const pivotX = isLeft ? -L.hingeX : L.hingeX;
    const openAngleY = isLeft ? -openAmount * 1.45 : openAmount * 1.45;

    for (const [hi, hy] of [[1, L.threshH + 0.24], [2, L.threshH + L.leafOuterH - 0.24]]) {
      const knuckle = makeMesh(`gate_hinge_${side}_${hi}`, hingeKnuckleGeo, matBrass);
      knuckle.position.set(pivotX - dir * 0.022, hy, 0);
      animGroup.add(knuckle);
    }

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [pivotX, L.threshH, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 105] },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openAngleY, 0] });

    const stileOuter = markNamedPart(makeMesh(`gate_stile_outer_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.042, L.leafOuterH, 0.042, 0.008, 1, 2.6)), matIron));
    stileOuter.position.set(dir * 0.021, L.leafOuterH * 0.5, 0);
    doorOff.add(stileOuter);

    const stileInner = markNamedPart(makeMesh(`gate_stile_inner_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.042, L.leafInnerH, 0.042, 0.008, 1, 2.6)), matIron));
    stileInner.position.set(dir * (L.leafW - 0.021), L.leafInnerH * 0.5, 0);
    doorOff.add(stileInner);

    const railBot = makeMesh(`gate_rail_bot_${side}`, makeRoundedBox(L.leafW, 0.046, 0.044, 0.007, 1, 2.6), matIron);
    railBot.position.set(dir * L.leafW * 0.5, 0.028, 0);
    doorOff.add(railBot);

    const kickH = 0.36;
    const kickPlate = makeMesh(`gate_kickplate_${side}`, makeRoundedBox(L.leafW - 0.06, kickH, 0.024, 0.005, 1, 2.4), matIron);
    kickPlate.position.set(dir * L.leafW * 0.5, 0.046 + kickH * 0.5, 0);
    doorOff.add(kickPlate);

    const railMidY = 0.046 + kickH + 0.024;
    const railMid = makeMesh(`gate_rail_mid_${side}`, makeRoundedBox(L.leafW, 0.044, 0.046, 0.007, 1, 2.6), matIron);
    railMid.position.set(dir * L.leafW * 0.5, railMidY, 0);
    doorOff.add(railMid);

    const railLockY = L.leafOuterH * 0.62;
    const railLock = makeMesh(`gate_rail_lock_${side}`, makeRoundedBox(L.leafW, 0.038, 0.044, 0.006, 1, 2.6), matIron);
    railLock.position.set(dir * L.leafW * 0.5, railLockY, 0);
    doorOff.add(railLock);

    makeStrutBetween(
      `gate_rail_top_${side}`,
      [dir * 0.021, L.leafOuterH - 0.02, 0],
      [dir * (L.leafW - 0.021), L.leafInnerH - 0.02, 0],
      0.022, matIron, { embed: 0.012, radialSeg: 8, parent: doorOff }
    );

    const innerSpan = L.leafW - 0.12;
    for (let pi = 0; pi < picketCount; pi++) {
      const frac = (pi + 1) / (picketCount + 1);
      const px = dir * (0.06 + frac * innerSpan);
      const topY = L.leafOuterH + (L.leafInnerH - L.leafOuterH) * frac;
      const picketH = topY - railMidY + 0.06;
      const picket = makeMesh(`gate_picket_${side}_${pi + 1}`, makeRoundedBox(0.020, picketH, 0.020, 0.004, 1, 2.6), matIron);
      picket.position.set(px, railMidY + picketH * 0.5 - 0.01, 0);
      doorOff.add(picket);

      const spear = makeMesh(`gate_spear_${side}_${pi + 1}`, spearGeo, matBrass);
      spear.position.set(px, topY + 0.075, 0);
      doorOff.add(spear);

      if (pi < picketCount - 1) {
        const nextFrac = (pi + 2) / (picketCount + 1);
        const midX = dir * (0.06 + (frac + nextFrac) * 0.5 * innerSpan);
        const scroll = makeMesh(`gate_scroll_${side}_${pi + 1}`, scrollRingGeo, matIron);
        scroll.position.set(midX, railLockY + 0.078, 0);
        doorOff.add(scroll);
      }
    }

    const lockX = dir * (L.leafW - 0.062);
    const lockPlate = makeMesh(`gate_lock_plate_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.16, 0.054, 0.008, 1, 2.8)), matBrass);
    lockPlate.position.set(lockX, railLockY, 0);
    doorOff.add(lockPlate);

    for (const sz of [-1, 1]) {
      const hRing = makeMesh(`gate_handle_${side}_${sz > 0 ? 'f' : 'b'}`, handleRingGeo, matBrass);
      hRing.position.set(lockX, railLockY - 0.032, sz * 0.034);
      doorOff.add(hRing);

      const rivet = makeMesh(`gate_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(dir * L.leafW * 0.5, railMidY, sz * 0.026);
      doorOff.add(rivet);
    }

    doorHosts.push({ side, host: doorOff });
  }
  spearGeo.dispose(); scrollRingGeo.dispose(); handleRingGeo.dispose(); rivetGeo.dispose(); hingeKnuckleGeo.dispose();

  // 4. Modular 2.000m Snap Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

  for (const p of pierColliders) {
    addAutoCollider(p.nodes, { name: `col_pier_${p.tag}`, type: 'box', parentNode: animGroup, layer: 'architecture' });
  }
  addAutoCollider([transomBar, archRibL, archRibR], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
  for (const d of doorHosts) {
    addAutoCollider(d.host, { name: `col_door_${d.side}`, type: 'box', parentNode: d.host, layer: 'mechanism' });
  }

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