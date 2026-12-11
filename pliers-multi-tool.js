// Asset: pliers_multi_tool | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted folding stainless-steel pliers multi-tool with articulated needle-nose jaws,
// dual knurled handles, ruler decal, and fold-out utility blades (hinge_mechanism).

export const meta = {
  id: 'pliers_multi_tool',
  name: 'Pliers Multi-Tool',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_tool', 'deployable_blades', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'pliers', 'multitool', 'tool', 'survival', 'edc', 'metal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    grip: 'Ergonomic handle center for character hand or display mounting',
    top_stack: 'Upper plier jaw pinch point for holding small props or status VFX',
    slot_1: 'Bottom lanyard ring for paracord, carabiner, or charm attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'tactical_black', 'ranger_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawLength: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.10,
      max: 0.18,
      step: 0.01
    },
    hasSideTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel EDC',
      values: { colorway: 'brushed_steel', accentColor: '', jawLength: 0.14, hasSideTools: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tactical Closed',
      values: { colorway: 'tactical_black', accentColor: '', jawLength: 0.11, hasSideTools: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Ranger Full Deploy',
      values: { colorway: 'ranger_olive', accentColor: '', jawLength: 0.18, hasSideTools: true, openAmount: 0.9, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Ops Tritium',
      values: { colorway: 'tactical_black', accentColor: '#00E5FF', jawLength: 0.15, hasSideTools: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heavy Needle-Nose',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', jawLength: 0.16, hasSideTools: false, openAmount: 0.25, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'folding_pocket_knife',
    'camp_brass_lantern',
    'survival_compass',
    'rugged_tool_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'tactical_black', 'ranger_olive'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawLength = clamp(options.jawLength, 0.10, 0.18, 0.14);
  const hasSideTools = options.hasSideTools !== undefined ? Boolean(options.hasSideTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawLength, hasSideTools, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_steel:  { steel: '#BDC8D4', darkSteel: '#3D4550', grip: '#396885', rubber: '#282E36', brass: '#D4A24C', accent: '#FF9E2C' },
    tactical_black: { steel: '#5B636E', darkSteel: '#2B3038', grip: '#353C46', rubber: '#1F2329', brass: '#C89B46', accent: '#00E5FF' },
    ranger_olive:   { steel: '#ABB6C2', darkSteel: '#3A424B', grip: '#496B48', rubber: '#2B312B', brass: '#D9A84E', accent: '#FF8A3D' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const handleLen = 0.245 * S;
  const handleW = 0.048 * S;
  const handleD = 0.044 * S;
  const splayRad = 15.5 * (Math.PI / 180);
  const jawLen = jawLength * 1.48 * S;
  const jawDepth = 0.026 * S;
  const knuckleX = 0.036 * S;
  const heelH = 0.018 * S;
  const hubY = handleLen * Math.cos(splayRad) + heelH + 0.026 * S;
  const knuckleY = hubY - 0.028 * S;
  const rHub = 0.027 * S;
  const rBolt = 0.014 * S;
  const rPin = 0.011 * S;
  const rRing = 0.019 * S;
  const bladeLen = 0.165 * S;
  const sawLen = 0.155 * S;
  const driverLen = 0.115 * S;

  const L = strictLayout({
    S, handleLen, handleW, handleD, splayRad, jawLen, jawDepth,
    knuckleX, heelH, hubY, knuckleY, rHub, rBolt, rPin, rRing,
    bladeLen, sawLen, driverLen, hasSideTools
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matSteel = makeMat('mat_mt_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_mt_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matGrip = makeMat('mat_mt_grip', 'primary_surface', {
    color: pal.grip, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_mt_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_mt_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_mt_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.15,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_mt_steel) matByName.mat_mt_steel.color.set(p.steel);
    if (matByName.mat_mt_dark_steel) matByName.mat_mt_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_mt_grip) matByName.mat_mt_grip.color.set(p.grip);
    if (matByName.mat_mt_rubber) matByName.mat_mt_rubber.color.set(p.rubber);
    if (matByName.mat_mt_brass) matByName.mat_mt_brass.color.set(p.brass);
    if (matByName.mat_mt_accent) {
      matByName.mat_mt_accent.color.set(aHex);
      setDayEmissive(matByName.mat_mt_accent, aHex, 0.18);
      setNightEmissive(matByName.mat_mt_accent, aHex, 1.45);
    }
  });

  // ---- 1. Central Pivot Yoke & Torx Hub ----
  const yokePts = [
    [-L.knuckleX - 0.018 * S, -0.040 * S],
    [L.knuckleX + 0.018 * S, -0.040 * S],
    [L.knuckleX + 0.022 * S, -0.012 * S],
    [0.032 * S, 0.022 * S],
    [-0.032 * S, 0.022 * S],
    [-L.knuckleX - 0.022 * S, -0.012 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, L.handleD * 0.78, 0.005 * S, {
    axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2
  }));
  const yokeMesh = markNamedPart(makeMesh('plier_yoke_bridge', yokeGeo, matDarkSteel));
  yokeMesh.position.set(0, L.hubY, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const hubHalfD = L.handleD * 0.56;
  const hubGeo = makeLatheProfile([
    [0, -hubHalfD],
    [L.rHub * 0.84, -hubHalfD],
    [L.rHub, -hubHalfD + 0.005 * S],
    [L.rHub, hubHalfD - 0.005 * S],
    [L.rHub * 0.84, hubHalfD],
    [0, hubHalfD]
  ], 20);
  const hubMesh = markNamedPart(makeMesh('plier_center_hub', hubGeo, matSteel));
  hubMesh.rotation.x = Math.PI / 2;
  hubMesh.position.set(0, L.hubY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const washerGeo = makeLatheProfile([
    [0, -0.003 * S], [L.rHub * 0.72, -0.003 * S], [L.rHub * 0.72, 0.003 * S], [0, 0.003 * S]
  ], 18);
  const torxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(6, L.rBolt, L.rBolt * 0.76, 0.45), 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const vialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));

  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const washer = makeMesh(`hub_washer_${tag}`, washerGeo, matBrass);
    washer.rotation.x = Math.PI / 2;
    washer.position.set(0, L.hubY, sz * (hubHalfD + 0.002 * S));
    animGroup.add(washer);

    const bolt = makeMesh(`hub_torx_bolt_${tag}`, torxGeo, matDarkSteel);
    bolt.position.set(0, L.hubY, sz * (hubHalfD + 0.006 * S));
    animGroup.add(bolt);

    const vial = makeMesh(`hub_tritium_vial_${tag}`, vialGeo, matAccent, false);
    vial.position.set(0, L.hubY, sz * (hubHalfD + 0.011 * S));
    animGroup.add(vial);
  }
  washerGeo.dispose(); torxGeo.dispose(); vialGeo.dispose();

  const springGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, smooth);
  const springTab = makeMesh('plier_return_spring', springGeo, matBrass);
  springTab.position.set(0, L.hubY - 0.042 * S, 0);
  animGroup.add(springTab);
  springGeo.dispose();

  // ---- 2. Articulated Needle-Nose Plier Jaws ----
  const buildJawSide = (sx) => {
    const side = sx > 0 ? 'l' : 'r';
    const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${side}_pivot`, animGroup, [0, L.hubY, 0], {
      role: 'plier_jaw_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: sx > 0 ? [0, 26] : [-26, 0] },
      defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, `jaw_${side}_open_offset`, {
      rot: [0, 0, sx * openAmount * 0.34]
    });

    const jL = L.jawLen;
    const rawPts = [
      [0.001 * S, -0.022 * S],
      [0.028 * S, -0.012 * S],
      [0.036 * S, jL * 0.24],
      [0.027 * S, jL * 0.56],
      [0.014 * S, jL * 0.94],
      [0.004 * S, jL],
      [0.0015 * S, jL * 0.62],
      [0.012 * S, jL * 0.44],
      [0.012 * S, jL * 0.30],
      [0.002 * S, jL * 0.16]
    ];
    const pts = sx > 0 ? rawPts : rawPts.map(([px, py]) => [-px, py]).reverse();
    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.jawDepth, 0.0038 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
    }));
    const jawMesh = markNamedPart(makeMesh(`plier_jaw_${side}`, jawGeo, matSteel));
    jawOffset.add(jawMesh);
    jawGeo.dispose();

    const cutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, jL * 0.17, L.jawDepth + 0.006 * S, 0.003 * S, 1, 2.8));
    const cutter = makeMesh(`wire_cutter_${side}`, cutterGeo, matDarkSteel);
    cutter.position.set(sx * 0.011 * S, jL * 0.19, 0);
    jawOffset.add(cutter);
    cutterGeo.dispose();

    const cScrewGeo = makeLatheProfile([[0, -0.003 * S], [0.0045 * S, -0.003 * S], [0.0045 * S, 0.003 * S], [0, 0.003 * S]], 10);
    const cScrew = makeMesh(`wire_cutter_screw_${side}`, cScrewGeo, matBrass);
    cScrew.rotation.x = Math.PI / 2;
    cScrew.position.set(sx * 0.013 * S, jL * 0.19, L.jawDepth * 0.5 + 0.004 * S);
    jawOffset.add(cScrew);
    cScrewGeo.dispose();

    const toothGeo = makeRoundedBox(0.005 * S, 0.006 * S, L.jawDepth * 0.84, 0.0015 * S, 1, 2.5);
    for (let ti = 0; ti < 4; ti++) {
      const ty = jL * (0.62 + ti * 0.085);
      const tooth = makeMesh(`jaw_serration_${side}_${ti + 1}`, toothGeo, matDarkSteel);
      tooth.position.set(sx * 0.0032 * S, ty, 0);
      jawOffset.add(tooth);
    }
    toothGeo.dispose();
  };

  buildJawSide(1);
  buildJawSide(-1);

  // ---- 3. Twin Sculpted U-Channel Handles & Ruler Decal ----
  const matRulerDecal = makeCanvasDecal('mat_mt_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A323C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E252D';
    for (let i = 0; i <= 16; i++) {
      const yTick = 26 + i * ((h - 52) / 16);
      const tickW = i % 4 === 0 ? 44 : (i % 2 === 0 ? 28 : 16);
      ctx2d.fillRect(10, yTick - 2, tickW, 4);
    }
    ctx2d.save();
    ctx2d.translate(w * 0.68, h * 0.5);
    ctx2d.rotate(-Math.PI / 2);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D PRO-90', 0, 0, h - 48);
    ctx2d.restore();
  }, { width: 128, height: 512, roughness: 0.30, metalness: 0.35, transparent: false });

  const handleGroups = {};
  const knucklePinGeo = makeLatheProfile([
    [0, -L.handleD * 0.58], [L.rPin, -L.handleD * 0.58],
    [L.rPin, L.handleD * 0.58], [0, L.handleD * 0.58]
  ], 14);
  const knuckleCapGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rPin * 1.15, -0.004 * S], [L.rPin * 0.9, 0.004 * S], [0, 0.004 * S]
  ], 14);
  const heelGeo = makeRoundedBox(L.handleW * 1.06, L.heelH, L.handleD * 1.06, 0.006 * S, 2, smooth);
  const lockTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, L.handleD * 0.72, 0.004 * S, 1, 2.8));
  const ribGeo = makeRoundedBox(L.handleW * 0.52, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.6);

  for (const sx of [1, -1]) {
    const side = sx > 0 ? 'l' : 'r';
    const hGroup = makeGroup(`handle_${side}_group`);
    hGroup.position.set(sx * L.knuckleX, L.knuckleY, 0);
    hGroup.rotation.z = sx * L.splayRad;
    animGroup.add(hGroup);
    handleGroups[side] = hGroup;

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.handleW, L.handleLen, L.handleD, 0.009 * S, { segments: 2, smoothness: smooth, taper: 0.94 }
    ));
    const frameMesh = markNamedPart(makeMesh(`handle_frame_${side}`, frameGeo, matSteel));
    frameMesh.position.set(0, -L.handleLen * 0.5, 0);
    hGroup.add(frameMesh);
    frameGeo.dispose();

    const scalePts = [
      [-L.handleW * 0.36, -L.handleLen * 0.42],
      [L.handleW * 0.36, -L.handleLen * 0.42],
      [L.handleW * 0.40, L.handleLen * 0.38],
      [-L.handleW * 0.40, L.handleLen * 0.38]
    ];
    const scaleGeo = makeBeveledExtrude(scalePts, 0.010 * S, 0.0035 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    });
    for (const sz of [1, -1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const scaleMesh = makeMesh(`handle_scale_${side}_${fTag}`, scaleGeo, matGrip);
      scaleMesh.position.set(0, -L.handleLen * 0.52, sz * (L.handleD * 0.5 + 0.003 * S));
      hGroup.add(scaleMesh);

      for (let ri = 0; ri < 4; ri++) {
        const rib = makeMesh(`handle_grip_rib_${side}_${fTag}_${ri + 1}`, ribGeo, matRubber);
        rib.position.set(0, -L.handleLen * (0.30 + ri * 0.14), sz * (L.handleD * 0.5 + 0.009 * S));
        hGroup.add(rib);
      }
    }
    scaleGeo.dispose();

    const pin = makeMesh(`handle_knuckle_pin_${side}`, knucklePinGeo, matDarkSteel);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(0, -0.008 * S, 0);
    hGroup.add(pin);

    for (const sz of [1, -1]) {
      const cap = makeMesh(`handle_knuckle_cap_${side}_${sz > 0 ? 'f' : 'b'}`, knuckleCapGeo, matBrass);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(0, -0.008 * S, sz * (L.handleD * 0.58 + 0.002 * S));
      hGroup.add(cap);
    }

    const heel = makeMesh(`handle_heel_bumper_${side}`, heelGeo, matRubber);
    heel.position.set(0, -L.handleLen - L.heelH * 0.35, 0);
    hGroup.add(heel);

    const lockTab = makeMesh(`handle_lock_tab_${side}`, lockTabGeo, matBrass);
    lockTab.position.set(sx * (L.handleW * 0.46), -L.handleLen * 0.86, 0);
    hGroup.add(lockTab);

    if (sx > 0) {
      mountSurfaceDecal('handle_ruler_decal', frameMesh, matRulerDecal, [L.handleW * 0.68, L.handleLen * 0.72], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, -0.005 * S],
        parent: hGroup
      });

      const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0042 * S, 8, 16);
      const lanyardRing = markNamedPart(makeMesh('lanyard_ring_l', ringGeo, matBrass));
      lanyardRing.position.set(L.handleW * 0.18, -L.handleLen - L.heelH * 0.72, 0);
      hGroup.add(lanyardRing);
      ringGeo.dispose();
    }
  }
  knucklePinGeo.dispose(); knuckleCapGeo.dispose(); heelGeo.dispose(); lockTabGeo.dispose(); ribGeo.dispose();

  // ---- 4. Articulated Fold-Out Main Knife Blade (lever_pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', handleGroups.r, [-L.handleW * 0.42, -0.024 * S, 0], {
    role: 'blade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [0, 0, -openAmount * 1.65]
  });

  const bL = L.bladeLen;
  const bladePts = [
    [0.010 * S, 0.012 * S],
    [-0.010 * S, 0.012 * S],
    [-0.016 * S, -bL * 0.35],
    [-0.014 * S, -bL * 0.72],
    [0.002 * S, -bL],
    [0.013 * S, -bL * 0.74],
    [0.012 * S, -bL * 0.18]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.009 * S, 0.0022 * S, {
    axis: 'z', cornerRadius: 0.0025 * S, bevelSegments: 1
  }));
  const bladeMesh = markNamedPart(makeMesh('foldout_utility_blade', bladeGeo, matSteel));
  leverOffset.add(bladeMesh);
  bladeGeo.dispose();

  const studGeo = makeLatheProfile([[0, -0.009 * S], [0.006 * S, -0.009 * S], [0.006 * S, 0.009 * S], [0, 0.009 * S]], 12);
  const thumbStud = makeMesh('blade_thumb_stud', studGeo, matBrass);
  thumbStud.rotation.x = Math.PI / 2;
  thumbStud.position.set(-0.004 * S, -bL * 0.24, 0);
  leverOffset.add(thumbStud);
  studGeo.dispose();

  const studGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0045 * S, 0)));
  const studGlow = makeMesh('blade_stud_locator', studGlowGeo, matAccent, false);
  studGlow.position.set(-0.004 * S, -bL * 0.24, 0.010 * S);
  leverOffset.add(studGlow);
  studGlowGeo.dispose();

  // ---- 5. Optional Fold-Out Saw, Bottle Opener & Deep-Carry Pocket Clip ----
  if (L.hasSideTools) {
    const sawPivot = markNamedPart(mountPivotAtLocal('saw_pivot', handleGroups.l, [L.handleW * 0.42, -0.024 * S, 0.006 * S], {
      role: 'saw_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 115] },
      defaultOpenRatio: openAmount
    }));
    const sawOffset = makeOffsetGroup(sawPivot, 'saw_open_offset', {
      rot: [0, 0, openAmount * 1.62]
    });

    const sL = L.sawLen;
    const sawPts = [
      [-0.009 * S, 0.010 * S],
      [0.010 * S, 0.010 * S]
    ];
    const teethCount = 6;
    for (let i = 0; i < teethCount; i++) {
      const yA = -sL * (0.14 + i * 0.12);
      const yB = yA - sL * 0.06;
      sawPts.push([0.017 * S, yA]);
      sawPts.push([0.008 * S, yB]);
    }
    sawPts.push([0.006 * S, -sL]);
    sawPts.push([-0.009 * S, -sL * 0.94]);
    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, 0.007 * S, 0.0014 * S, {
      axis: 'z', cornerRadius: 0, bevelSegments: 1
    }));
    const sawMesh = markNamedPart(makeMesh('foldout_wood_saw', sawGeo, matDarkSteel));
    sawOffset.add(sawMesh);
    sawGeo.dispose();

    const driverPivot = markNamedPart(mountPivotAtLocal('driver_pivot', handleGroups.l, [L.handleW * 0.42, -0.042 * S, -0.008 * S], {
      role: 'driver_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 95] },
      defaultOpenRatio: openAmount
    }));
    const driverOffset = makeOffsetGroup(driverPivot, 'driver_open_offset', {
      rot: [0, 0, openAmount * 1.08]
    });

    const dL = L.driverLen;
    const driverPts = [
      [-0.008 * S, 0.008 * S],
      [0.009 * S, 0.008 * S],
      [0.014 * S, -dL * 0.42],
      [0.005 * S, -dL * 0.56],
      [0.015 * S, -dL * 0.72],
      [0.008 * S, -dL],
      [-0.007 * S, -dL],
      [-0.009 * S, -dL * 0.25]
    ];
    const driverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(driverPts, 0.0075 * S, 0.0018 * S, {
      axis: 'z', cornerRadius: 0.0018 * S, bevelSegments: 1
    }));
    const driverMesh = markNamedPart(makeMesh('foldout_bottle_opener', driverGeo, matSteel));
    driverOffset.add(driverMesh);
    driverGeo.dispose();

    const clipPts = [
      [-0.009 * S, 0.012 * S],
      [0.009 * S, 0.012 * S],
      [0.006 * S, -L.handleLen * 0.56],
      [0, -L.handleLen * 0.62],
      [-0.006 * S, -L.handleLen * 0.56]
    ];
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, 0.006 * S, 0.0018 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const pocketClip = markNamedPart(makeMesh('rear_pocket_clip', clipGeo, matDarkSteel));
    pocketClip.position.set(0, -0.048 * S, -L.handleD * 0.5 - 0.012 * S);
    handleGroups.r.add(pocketClip);
    clipGeo.dispose();

    const clipScrewGeo = makeLatheProfile([[0, -0.004 * S], [0.0038 * S, -0.004 * S], [0.0038 * S, 0.004 * S], [0, 0.004 * S]], 10);
    for (const [ci, cx] of [[1, -0.0045 * S], [2, 0.0045 * S]]) {
      const cs = makeMesh(`pocket_clip_screw_${ci}`, clipScrewGeo, matBrass);
      cs.rotation.x = Math.PI / 2;
      cs.position.set(cx, -0.044 * S, -L.handleD * 0.5 - 0.014 * S);
      handleGroups.r.add(cs);
    }
    clipScrewGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('grip', animGroup, [0, L.hubY * 0.48, 0], [0, 0, 0], {
    provides: 'tool',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hubY + L.jawLen * 0.88, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', handleGroups.l, [L.handleW * 0.18, -L.handleLen - L.heelH * 0.85, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_multitool_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}