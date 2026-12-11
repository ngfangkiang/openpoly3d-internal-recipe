// Asset: pocket_pliers | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Dual-pivoting vinyl-chibi pocket pliers with lap-joint fulcrum, serrated jaws,
// overmolded elastomer grips, optional fold-out driver, and pocket clip.

export const meta = {
  id: 'pocket_pliers',
  name: 'Compact Pocket Pliers',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'handheld_tool', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'tool', 'pliers', 'pocket', 'multitool', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Clamping zone between the serrated jaws for holding wire, bolts, or small pickups',
    top_stack: 'Fulcrum hub anchor for status signifiers or workshop hanging hooks',
    grip: 'Ergonomic handle grip anchor for equipping as a handheld utility tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_orange',
      options: ['ranger_orange', 'tactical_slate', 'heritage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawStyle: {
      type: 'select',
      group: 'structure',
      default: 'combination',
      options: ['combination', 'needle_nose', 'heavy_linesman']
    },
    hasFoldoutDriver: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.6,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Orange EDC',
      values: {
        colorway: 'ranger_orange',
        accentColor: '',
        jawStyle: 'combination',
        hasFoldoutDriver: true,
        openAmount: 0.25,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Mini Needle-Nose',
      values: {
        colorway: 'tactical_slate',
        accentColor: '',
        jawStyle: 'needle_nose',
        hasFoldoutDriver: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.7
      }
    },
    grand_max: {
      label: 'Heavy Linesman Pro',
      values: {
        colorway: 'heritage_brass',
        accentColor: '',
        jawStyle: 'heavy_linesman',
        hasFoldoutDriver: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.3
      }
    },
    night_or_state: {
      label: 'Night Ops Tritium',
      values: {
        colorway: 'tactical_slate',
        accentColor: '#00E5FF',
        jawStyle: 'combination',
        hasFoldoutDriver: false,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Precision Brass Nose',
      values: {
        colorway: 'heritage_brass',
        accentColor: '#FF9E2C',
        jawStyle: 'needle_nose',
        hasFoldoutDriver: true,
        openAmount: 0.70,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'folding_pocket_knife',
    'camp_lantern_brass',
    'canvas_tool_roll',
    'compact_compass_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_orange', 'tactical_slate', 'heritage_brass'], 'ranger_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawStyle = pick(options.jawStyle, ['combination', 'needle_nose', 'heavy_linesman'], 'combination');
  const hasFoldoutDriver = options.hasFoldoutDriver !== undefined ? Boolean(options.hasFoldoutDriver) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawStyle, hasFoldoutDriver, openAmount, nightMode, scale: scaleVal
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
    ranger_orange: {
      steel: '#BCC7D3',
      darkSteel: '#3B434E',
      brass: '#D8A64B',
      grip: '#D85A2A',
      gripAccent: '#2C323B',
      glow: '#FF9E2C'
    },
    tactical_slate: {
      steel: '#8D98A6',
      darkSteel: '#2B313A',
      brass: '#A8B3C0',
      grip: '#37424F',
      gripAccent: '#1F252D',
      glow: '#00E5FF'
    },
    heritage_brass: {
      steel: '#C4CCD4',
      darkSteel: '#443B34',
      brass: '#E2B454',
      grip: '#3B6E52',
      gripAccent: '#5A3A22',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const isNeedle = jawStyle === 'needle_nose';
  const isHeavy = jawStyle === 'heavy_linesman';

  const handleLen = 0.44 * S;
  const fulcrumY = handleLen + 0.025 * S;
  const jawLen = (isNeedle ? 0.34 : isHeavy ? 0.27 : 0.30) * S;
  const jawBaseW = (isHeavy ? 0.088 : isNeedle ? 0.068 : 0.078) * S;
  const jawTipW = (isNeedle ? 0.018 : isHeavy ? 0.044 : 0.028) * S;
  const jawThick = (isHeavy ? 0.048 : 0.040) * S;
  const cheekThick = jawThick * 0.46;
  const rHub = (isHeavy ? 0.064 : 0.056) * S;
  const rBolt = rHub * 0.56;
  const rNut = rHub * 0.52;
  const rRing = 0.032 * S;
  const handleSpreadX = 0.088 * S;
  const gripThick = 0.060 * S;
  const openRad = openAmount * 0.34;

  const L = strictLayout({
    S,
    handleLen,
    fulcrumY,
    jawLen,
    jawBaseW,
    jawTipW,
    jawThick,
    cheekThick,
    rHub,
    rBolt,
    rNut,
    rRing,
    handleSpreadX,
    gripThick,
    openRad
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const matSteel = makeMat('mat_pliers_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.22,
    weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_pliers_dark_steel', 'secondary_trim', {
    color: pal.darkSteel,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.28
  });
  const matBrass = makeMat('mat_pliers_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_pliers_grip', 'primary_surface', {
    color: pal.grip,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.36
  });
  const matGripAccent = makeMat('mat_pliers_grip_accent', 'cloth_accent', {
    color: pal.gripAccent,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.42
  });
  const matGlow = makeMat('mat_pliers_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pliers_steel) matByName.mat_pliers_steel.color.set(p.steel);
    if (matByName.mat_pliers_dark_steel) matByName.mat_pliers_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_pliers_brass) matByName.mat_pliers_brass.color.set(p.brass);
    if (matByName.mat_pliers_grip) matByName.mat_pliers_grip.color.set(p.grip);
    if (matByName.mat_pliers_grip_accent) matByName.mat_pliers_grip_accent.color.set(p.gripAccent);
    if (matByName.mat_pliers_glow) {
      matByName.mat_pliers_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pliers_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pliers_glow, gHex, 1.35);
    }
  });

  const matBadgeDecal = makeCanvasDecal('mat_pliers_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A64B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EDC-09', w * 0.5, h * 0.48, w - 44);
    ctx2d.fillStyle = '#D8A64B';
    ctx2d.fillRect(36, h - 28, w - 72, 6);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  // 1. Stationary Central Fulcrum Hub, Bolt, Hex Nut, Glow Rings & Internal Return Springs
  const hubHalfZ = L.jawThick * 0.5 + 0.008 * S;
  const hubLatheGeo = makeLatheProfile([
    [0, -hubHalfZ],
    [L.rHub * 0.78, -hubHalfZ],
    [L.rHub * 0.88, -hubHalfZ + 0.006 * S],
    [L.rHub * 0.88, hubHalfZ - 0.006 * S],
    [L.rHub * 0.78, hubHalfZ],
    [0, hubHalfZ]
  ], lodSeg(20, 12));
  const hubCore = markNamedPart(makeMesh('fulcrum_hub_core', hubLatheGeo, matDarkSteel));
  hubCore.rotation.x = Math.PI * 0.5;
  hubCore.position.set(0, L.fulcrumY, 0);
  animGroup.add(hubCore);
  hubLatheGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0],
    [L.rBolt, 0],
    [L.rBolt, 0.009 * S],
    [L.rBolt * 0.84, 0.015 * S],
    [0, 0.017 * S]
  ], lodSeg(18, 12));
  const frontBolt = markNamedPart(makeMesh('fulcrum_front_bolt', boltGeo, matBrass));
  frontBolt.rotation.x = Math.PI * 0.5;
  frontBolt.position.set(0, L.fulcrumY, hubHalfZ - 0.002 * S);
  animGroup.add(frontBolt);
  boltGeo.dispose();

  const slotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBolt * 1.48, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  const boltSlot = makeMesh('fulcrum_bolt_slot', slotGeo, matDarkSteel);
  boltSlot.position.set(0, L.fulcrumY, hubHalfZ + 0.013 * S);
  boltSlot.rotation.z = 0.35;
  animGroup.add(boltSlot);
  slotGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * L.rNut, Math.sin(a) * L.rNut]);
  }
  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(hexPts, 0.014 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.003 * S,
    bevelSegments: 1
  })));
  const rearNut = markNamedPart(makeMesh('fulcrum_rear_nut', nutGeo, matBrass));
  rearNut.position.set(0, L.fulcrumY, -(hubHalfZ + 0.006 * S));
  animGroup.add(rearNut);
  nutGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rBolt * 1.18, 0.0045 * S, 8, lodSeg(20, 12));
  for (const [rzTag, rzSign] of [['front', 1], ['rear', -1]]) {
    const gRing = makeMesh(`fulcrum_glow_ring_${rzTag}`, glowRingGeo, matGlow, false);
    gRing.position.set(0, L.fulcrumY, rzSign * (hubHalfZ + 0.002 * S));
    animGroup.add(gRing);
  }
  glowRingGeo.dispose();

  for (const [spTag, spSign] of [['l', 1], ['r', -1]]) {
    const spPts = [
      [spSign * 0.010 * S, L.fulcrumY - L.rHub * 0.72, 0],
      [spSign * 0.022 * S, L.fulcrumY - 0.11 * S, 0],
      [spSign * (0.044 + openAmount * 0.022) * S, L.fulcrumY - 0.19 * S, 0]
    ];
    const spGeo = makeTaperedTube(spPts, [0.006 * S, 0.005 * S, 0.004 * S], lodSeg(10, 6), 6, {
      profile: 'strap',
      widthHint: [0, 0, 1],
      aspect: 1.8
    });
    const spMesh = makeMesh(`return_spring_${spTag}`, spGeo, matDarkSteel);
    animGroup.add(spMesh);
    spGeo.dispose();
  }

  // 2. Helper to build each counter-pivoting Pliers Half (Lap Cheek + Jaw + Serrated Teeth + Ergonomic Handle)
  function buildPliersHalf(sideTag, jawSign, cheekZSign, pivotName, offsetName, rotSign) {
    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.fulcrumY, 0], {
      role: 'pliers_jaw_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: rotSign < 0 ? { z: [-22, 0] } : { z: [0, 22] },
      defaultOpenRatio: openAmount
    }));
    const offsetGrp = makeOffsetGroup(pivot, offsetName, { rot: [0, 0, rotSign * L.openRad] });

    const hSign = -jawSign; // Crossover: jaw on +X pairs with handle on -X
    const cheekZ = cheekZSign * (L.cheekThick * 0.5 + 0.0012 * S);

    // Lap-joint circular cheek plate (offset in Z so the two halves never clip at the fulcrum)
    const cheekPts = [];
    const segC = 14;
    for (let i = 0; i < segC; i++) {
      const a = (i / segC) * Math.PI * 2;
      cheekPts.push([Math.cos(a) * L.rHub, Math.sin(a) * L.rHub]);
    }
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.003 * S, {
      axis: 'z',
      bevelSegments: 2
    }));
    const cheekMesh = makeMesh(`pliers_cheek_${sideTag}`, cheekGeo, matSteel);
    cheekMesh.position.set(0, 0, cheekZ);
    offsetGrp.add(cheekMesh);
    cheekGeo.dispose();

    // Sculpted Jaw Profile (tapered outer shoulder + inner pipe-grip cutout + wire-cutter notch)
    const pipeArcX = (isNeedle ? 0.014 : isHeavy ? 0.032 : 0.025) * S;
    const rawJawPts = [
      [0.003 * S, L.rHub * 0.62],
      [0.014 * S, L.rHub * 0.88],
      [0.004 * S, L.jawLen * 0.30],
      [pipeArcX, L.jawLen * 0.42],
      [pipeArcX * 0.92, L.jawLen * 0.54],
      [0.003 * S, L.jawLen * 0.64],
      [0.003 * S, L.jawLen * 0.96],
      [L.jawTipW * 0.72, L.jawLen],
      [L.jawTipW, L.jawLen * 0.92],
      [L.jawBaseW * 0.78, L.jawLen * 0.48],
      [L.jawBaseW, L.rHub * 0.78],
      [L.rHub * 0.68, L.rHub * 0.42]
    ];
    const jawPts = jawSign > 0
      ? rawJawPts
      : rawJawPts.slice().reverse().map(([x, y]) => [-x, y]);

    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, L.jawThick, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.005 * S,
      bevelSegments: 2
    }), 0.14);
    const jawMesh = markNamedPart(makeMesh(`pliers_jaw_${sideTag}`, jawGeo, matSteel));
    offsetGrp.add(jawMesh);
    jawGeo.dispose();

    // Serrated Hardened-Steel Jaw Teeth Insert
    const teethPtsRaw = [
      [0.003 * S, L.jawLen * 0.65],
      [0.009 * S, L.jawLen * 0.70],
      [0.003 * S, L.jawLen * 0.74],
      [0.009 * S, L.jawLen * 0.79],
      [0.003 * S, L.jawLen * 0.83],
      [0.008 * S, L.jawLen * 0.88],
      [0.003 * S, L.jawLen * 0.92],
      [0.016 * S, L.jawLen * 0.90],
      [0.018 * S, L.jawLen * 0.66]
    ];
    const teethPts = jawSign > 0
      ? teethPtsRaw
      : teethPtsRaw.slice().reverse().map(([x, y]) => [-x, y]);
    const teethGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(teethPts, L.jawThick - 0.010 * S, 0.002 * S, {
      axis: 'z',
      bevelSegments: 1
    }));
    const teethMesh = makeMesh(`pliers_teeth_${sideTag}`, teethGeo, matDarkSteel);
    offsetGrp.add(teethMesh);
    teethGeo.dispose();

    // Carbide Wire-Cutter Anvil Insert near fulcrum
    const cutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, L.jawThick - 0.008 * S, 0.003 * S, 1, 2.5));
    const cutterMesh = makeMesh(`pliers_cutter_${sideTag}`, cutterGeo, matBrass);
    cutterMesh.position.set(jawSign * 0.018 * S, L.rHub * 0.98, 0);
    offsetGrp.add(cutterMesh);
    cutterGeo.dispose();

    // Extra Heavy Linesman Crimper Shoulder Collar
    if (isHeavy) {
      const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, L.jawThick + 0.008 * S, 0.005 * S, 2, smoothVal));
      const crimpMesh = makeMesh(`pliers_crimper_${sideTag}`, crimpGeo, matDarkSteel);
      crimpMesh.position.set(jawSign * (L.jawBaseW * 0.82), L.jawLen * 0.34, 0);
      crimpMesh.rotation.z = -jawSign * 0.18;
      offsetGrp.add(crimpMesh);
      crimpGeo.dispose();
    }

    // Steel Handle Tang (connecting cheek down to handle butt)
    const tangPts = [
      [hSign * 0.022 * S, -L.rHub * 0.55, 0],
      [hSign * (L.handleSpreadX * 0.72), -L.handleLen * 0.24, 0],
      [hSign * (L.handleSpreadX * 1.06), -L.handleLen * 0.62, 0],
      [hSign * (L.handleSpreadX * 0.92), -L.handleLen * 0.98, 0]
    ];
    const tangGeo = makeTaperedTube(tangPts, [0.020 * S, 0.021 * S, 0.019 * S, 0.016 * S], lodSeg(14, 8), lodSeg(10, 6), {
      profile: 'rect',
      aspect: 0.92,
      widthHint: [0, 0, 1]
    });
    const tangMesh = makeMesh(`pliers_tang_${sideTag}`, tangGeo, matSteel);
    offsetGrp.add(tangMesh);
    tangGeo.dispose();

    // Overmolded Ergonomic Rubber Grip Sleeve (chunky curved vinyl silhouette)
    const gripPts = [
      [hSign * (L.handleSpreadX * 0.62), -L.handleLen * 0.20, 0],
      [hSign * (L.handleSpreadX * 0.96), -L.handleLen * 0.42, 0],
      [hSign * (L.handleSpreadX * 1.08), -L.handleLen * 0.68, 0],
      [hSign * (L.handleSpreadX * 0.94), -L.handleLen * 0.94, 0]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.032 * S, 0.036 * S, 0.034 * S, 0.028 * S], lodSeg(16, 10), lodSeg(12, 8), {
      profile: 'round',
      aspect: 1.08,
      widthHint: [0, 0, 1]
    });
    const gripMesh = markNamedPart(makeMesh(`pliers_grip_${sideTag}`, gripGeo, matGrip));
    offsetGrp.add(gripMesh);
    gripGeo.dispose();

    // Flared Thumb-Guard Bolster Collar at top of rubber grip
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, L.gripThick + 0.008 * S, 0.014 * S, 2, smoothVal));
    const bolsterMesh = makeMesh(`pliers_bolster_${sideTag}`, bolsterGeo, matGripAccent);
    bolsterMesh.position.set(hSign * (L.handleSpreadX * 0.68), -L.handleLen * 0.21, 0);
    bolsterMesh.rotation.z = hSign * 0.28;
    offsetGrp.add(bolsterMesh);
    bolsterGeo.dispose();

    // 4 Tactile Knurled Grip Ribs stepping cleanly along the handle
    const ribGeo = makeRoundedBox(0.068 * S, 0.018 * S, L.gripThick + 0.005 * S, 0.006 * S, 1, 2.5);
    const ribFracs = [0.36, 0.50, 0.64, 0.78];
    for (const [ri, rf] of ribFracs.entries()) {
      const rx = hSign * L.handleSpreadX * (0.86 + Math.sin(rf * Math.PI) * 0.22);
      const ry = -L.handleLen * rf;
      const rib = makeMesh(`pliers_grip_rib_${sideTag}_${ri + 1}`, ribGeo, matGripAccent);
      rib.position.set(rx, ry, 0);
      rib.rotation.z = hSign * (0.14 - rf * 0.24);
      offsetGrp.add(rib);
    }
    ribGeo.dispose();

    // Front & Back Recessed Spec Plates (ensures both Front 3/4 and Back 3/4 polish)
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.11 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const plateX = hSign * (L.handleSpreadX * 1.02);
    const plateY = -L.handleLen * 0.56;
    const frontPlate = makeMesh(`pliers_side_plate_f_${sideTag}`, plateGeo, matDarkSteel);
    frontPlate.position.set(plateX, plateY, L.gripThick * 0.52);
    frontPlate.rotation.z = hSign * -0.06;
    offsetGrp.add(frontPlate);

    const rearPlate = makeMesh(`pliers_side_plate_b_${sideTag}`, plateGeo, matDarkSteel);
    rearPlate.position.set(plateX, plateY, -L.gripThick * 0.52);
    rearPlate.rotation.z = hSign * -0.06;
    offsetGrp.add(rearPlate);
    plateGeo.dispose();

    // Mount 256px Brand Spec Decal onto the Right Handle front plate
    if (sideTag === 'r') {
      mountSurfaceDecal('pliers_brand_badge', frontPlate, matBadgeDecal, [0.028 * S, 0.056 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        rollDeg: 90,
        parent: offsetGrp
      });
    }

    // Brass End-Cap Ferrule at handle butt
    const buttX = hSign * (L.handleSpreadX * 0.92);
    const buttY = -L.handleLen * 0.96;
    const ferruleGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.022 * S, -0.022 * S],
      [0.029 * S, -0.008 * S],
      [0.029 * S, 0.018 * S],
      [0, 0.018 * S]
    ], lodSeg(14, 10));
    const ferrule = makeMesh(`pliers_ferrule_${sideTag}`, ferruleGeo, matBrass);
    ferrule.position.set(buttX, buttY, 0);
    ferrule.rotation.z = hSign * -0.14;
    offsetGrp.add(ferrule);
    ferruleGeo.dispose();

    // Hero Asymmetry: Split Lanyard Key-Ring on Left Handle Butt
    if (sideTag === 'l') {
      const lanyardRing = makeMesh('pliers_lanyard_ring', new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, lodSeg(18, 12)), matSteel);
      lanyardRing.position.set(buttX + hSign * 0.014 * S, buttY - 0.030 * S, 0);
      lanyardRing.rotation.y = 0.42;
      offsetGrp.add(lanyardRing);
    }

    // Rear Deep-Carry Pocket Clip + Twin Domed Screws on Right Handle Back Face (-Z)
    if (sideTag === 'r' && hasFoldoutDriver) {
      const clipPts = [
        [0, 0.08 * S],
        [0.012 * S, 0.08 * S],
        [0.016 * S, 0.05 * S],
        [0.014 * S, -0.08 * S],
        [0.020 * S, -0.10 * S],
        [0.008 * S, -0.105 * S],
        [0.004 * S, -0.07 * S],
        [0.004 * S, 0.06 * S],
        [0, 0.06 * S]
      ];
      const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, 0.024 * S, 0.002 * S, {
        axis: 'x',
        bevelSegments: 1
      }));
      const clipMesh = markNamedPart(makeMesh('pliers_pocket_clip', clipGeo, matSteel));
      clipMesh.rotation.y = Math.PI;
      clipMesh.position.set(plateX, -L.handleLen * 0.48, -(L.gripThick * 0.52));
      offsetGrp.add(clipMesh);
      clipGeo.dispose();

      const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
      for (const [si, sy] of [[1, -L.handleLen * 0.41], [2, -L.handleLen * 0.45]]) {
        const scr = makeMesh(`pliers_clip_screw_${si}`, screwGeo, matBrass);
        scr.position.set(plateX, sy, -(L.gripThick * 0.56 + 0.010 * S));
        offsetGrp.add(scr);
      }
      screwGeo.dispose();
    }

    return { pivot, offsetGrp, buttPos: [buttX, buttY, 0] };
  }

  const rightHalf = buildPliersHalf('r', 1, 1, 'lever_pivot', 'lever_open_offset', -1);
  const leftHalf = buildPliersHalf('l', -1, -1, 'lever_l_pivot', 'lever_l_open_offset', 1);

  // 3. Optional Articulated Fold-Out Utility Driver Bit (lid_pivot on Left Handle Spine)
  let driverTipHost = animGroup;
  if (hasFoldoutDriver) {
    const driverAnchorX = L.handleSpreadX * 1.18;
    const driverAnchorY = -L.handleLen * 0.34;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', leftHalf.offsetGrp, [driverAnchorX, driverAnchorY, 0], {
      role: 'foldout_driver_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-125, 0] },
      defaultOpenRatio: openAmount
    }));
    const driverAngle = -(0.35 + openAmount * 1.15);
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, driverAngle] });
    driverTipHost = lidOffset;

    const bladePts = [
      [-0.014 * S, -0.012 * S],
      [0.014 * S, -0.012 * S],
      [0.016 * S, 0.14 * S],
      [0.009 * S, 0.185 * S],
      [-0.009 * S, 0.185 * S],
      [-0.014 * S, 0.13 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.014 * S, 0.0025 * S, {
      axis: 'z',
      cornerRadius: 0.0025 * S,
      bevelSegments: 1
    }), 0.16);
    const driverBlade = markNamedPart(makeMesh('foldout_driver_blade', bladeGeo, matSteel));
    lidOffset.add(driverBlade);
    bladeGeo.dispose();

    const nickGeo = makeRoundedBox(0.007 * S, 0.032 * S, 0.018 * S, 0.002 * S, 1, 2.4);
    const nailNick = makeMesh('foldout_driver_nick', nickGeo, matDarkSteel);
    nailNick.position.set(0.005 * S, 0.105 * S, 0);
    lidOffset.add(nailNick);
    nickGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const driverPin = makeMesh('foldout_driver_pin', pinGeo, matBrass);
    lidOffset.add(driverPin);
    pinGeo.dispose();
  }

  // 4. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.fulcrumY + L.jawLen * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', driverTipHost, hasFoldoutDriver ? [0, 0.185 * S, 0] : [0, L.fulcrumY + L.jawLen, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('grip', rightHalf.offsetGrp, [-L.handleSpreadX * 0.96, -L.handleLen * 0.52, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_pocket_pliers',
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