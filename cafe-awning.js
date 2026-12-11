// Asset: cafe_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Retractable Parisian bistro cafe awning with scalloped striped canopy, telescoping arms, crank & festoon lights.

export const meta = {
  id: 'cafe_awning',
  name: 'Parisian Cafe Awning',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'retractable_canopy', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['cafe', 'awning', 'bistro', 'storefront', 'signage', 'canopy', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the protective wall cornice hood for mounting rooftop signage or planter boxes',
    interior_socket: 'Under-canopy shade anchor for hanging cafe menu boards or warm lanterns',
    slot_1: 'Front-left tension bar hook for hanging flower baskets or seasonal bunting',
    slot_2: 'Front-right tension bar hook for hanging flower baskets or seasonal bunting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parisian_crimson',
      options: ['parisian_crimson', 'matcha_bistro', 'riviera_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    awningWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 1.80,
      max: 3.40,
      step: 0.20
    },
    hasStringLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCurtains: {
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
      label: 'Parisian Bistro Awning',
      values: {
        colorway: 'parisian_crimson',
        accentColor: '',
        awningWidth: 2.60,
        hasStringLights: true,
        hasSideCurtains: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Espresso Canopy',
      values: {
        colorway: 'matcha_bistro',
        accentColor: '',
        awningWidth: 1.80,
        hasStringLights: false,
        hasSideCurtains: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Patisserie Awning',
      values: {
        colorway: 'parisian_crimson',
        accentColor: '#FF9E2C',
        awningWidth: 3.40,
        hasStringLights: true,
        hasSideCurtains: true,
        openAmount: 0.3,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: {
        colorway: 'riviera_cobalt',
        accentColor: '#FF9E2C',
        awningWidth: 2.60,
        hasStringLights: true,
        hasSideCurtains: false,
        openAmount: 0.2,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Raised Riviera Shade',
      values: {
        colorway: 'riviera_cobalt',
        accentColor: '#FFE082',
        awningWidth: 2.20,
        hasStringLights: false,
        hasSideCurtains: true,
        openAmount: 0.8,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'bistro_chalkboard_easel',
    'cafe_terrace_bistro_table',
    'wall_mounted_cafe_lantern',
    'storefront_flower_window_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, buildTelescopingPiston,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parisian_crimson', 'matcha_bistro', 'riviera_cobalt'], 'parisian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.80, 3.40, 2.60);
  const hasStringLights = options.hasStringLights !== undefined ? Boolean(options.hasStringLights) : true;
  const hasSideCurtains = options.hasSideCurtains !== undefined ? Boolean(options.hasSideCurtains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, awningWidth, hasStringLights, hasSideCurtains, openAmount, nightMode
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
    parisian_crimson: {
      stripeA: '#B8333E',
      stripeB: '#FFF5E4',
      wood: '#7A4C2A',
      iron: '#323842',
      brass: '#D4A24C',
      lamp: '#FFAA3B',
      bannerBg: '#5C1B22'
    },
    matcha_bistro: {
      stripeA: '#326B4B',
      stripeB: '#FBF4E2',
      wood: '#8A5D38',
      iron: '#363C38',
      brass: '#D6A854',
      lamp: '#FFB347',
      bannerBg: '#1F4430'
    },
    riviera_cobalt: {
      stripeA: '#2B5EA8',
      stripeB: '#F7F8FA',
      wood: '#6B4830',
      iron: '#2E3440',
      brass: '#C9B37E',
      lamp: '#FFD166',
      bannerBg: '#1C3C6E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.parisian_crimson;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const W = awningWidth;
  const projD = 1.18;
  const dropH = 0.48;
  const slopeLen = Math.hypot(projD, dropH);
  const slopeAngle = Math.atan2(dropH, projD);
  const ledgerW = W + 0.18;
  const ledgerH = 0.22;
  const ledgerD = 0.056;
  const rollerY = 0.92;
  const rollerZ = ledgerD + 0.062;
  const rRoller = 0.044;
  const rFrontBar = 0.026;
  const canopyThick = 0.024;
  const valanceH = 0.22;
  const corniceY = rollerY + ledgerH * 0.5 + 0.036;
  const corniceD = rollerZ + 0.015;
  const rawStripes = Math.max(5, Math.round(W / 0.28));
  const stripeCount = rawStripes % 2 === 0 ? rawStripes + 1 : rawStripes;
  const stripeW = W / stripeCount;
  const bracketX = W * 0.5 + 0.032;
  const bracketBotY = 0.24;
  const openAngleRad = openAmount * 0.56;

  const L = strictLayout({
    W, projD, dropH, slopeLen, slopeAngle,
    ledgerW, ledgerH, ledgerD, rollerY, rollerZ,
    rRoller, rFrontBar, canopyThick, valanceH,
    corniceY, corniceD, stripeCount, stripeW,
    bracketX, bracketBotY, openAngleRad,
    hasStringLights, hasSideCurtains
  });

  const matPrimary = makeMat('mat_awning_primary', 'cloth_accent', {
    color: pal.stripeA,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_awning_stripe', 'primary_surface', {
    color: pal.stripeB,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_awning_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_awning_glass', 'glass_clear', {
    color: '#FFF9EC',
    roughness: 0.12,
    metalness: 0.08,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matBulb = makeMat('mat_awning_bulb', 'emissive_core', {
    color: lampHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: lampHex,
    emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: lampHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parisian_crimson;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_awning_primary) matByName.mat_awning_primary.color.set(p.stripeA);
    if (matByName.mat_awning_stripe) matByName.mat_awning_stripe.color.set(p.stripeB);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_awning_bulb) {
      matByName.mat_awning_bulb.color.set(lHex);
      setDayEmissive(matByName.mat_awning_bulb, lHex, 0.16);
      setNightEmissive(matByName.mat_awning_bulb, lHex, 1.65);
    }
  });

  // --- 1. Wall Ledger, Back Cleats & Protective Cornice Hood ---
  const ledgerGeo = makeRoundedBox(L.ledgerW, L.ledgerH, L.ledgerD, 0.014, 2, 2.4);
  const ledgerMesh = markNamedPart(makeMesh('awning_wall_ledger', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.rollerY, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const backCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.055, 0.014, 0.004, 1, 2.8));
  for (const [ci, cx] of [-L.ledgerW * 0.34, L.ledgerW * 0.34].entries()) {
    const cleat = makeMesh(`awning_back_cleat_${ci + 1}`, backCleatGeo, matIron);
    cleat.position.set(cx, L.rollerY, 0.004);
    animGroup.add(cleat);
  }
  backCleatGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgerW + 0.08, 0.052, L.corniceD, 0.012, 2, 2.5));
  const hoodMesh = markNamedPart(makeMesh('awning_cornice_hood', hoodGeo, matWood));
  hoodMesh.position.set(0, L.corniceY, L.corniceD * 0.5);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgerW + 0.12, 0.024, L.corniceD + 0.024, 0.008, 2, 2.6));
  const capMesh = makeMesh('awning_cornice_cap', capGeo, matIron);
  capMesh.position.set(0, L.corniceY + 0.036, (L.corniceD + 0.024) * 0.5);
  animGroup.add(capMesh);
  capGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.018, L.corniceD - 0.018, 0.005, 1, 2.6));
  for (let i = -2; i <= 2; i++) {
    const rib = makeMesh(`awning_cornice_rib_${i + 3}`, ribGeo, matBrass);
    rib.position.set(i * (L.W * 0.22), L.corniceY + 0.052, L.corniceD * 0.5);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // --- 2. Sculpted Wrought-Iron Wall Corbels, Bolts & Lower Tie Bar ---
  const corbelPts = [
    [0.0, 0.14],
    [0.105, 0.14],
    [0.125, 0.06],
    [0.092, -0.10],
    [0.072, -0.36],
    [0.088, -0.56],
    [0.058, -0.70],
    [0.0, -0.70]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.034, 0.006, {
    axis: 'x', cornerRadius: 0.012, bevelSegments: 2
  }));
  const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 6);
  boltGeo.rotateX(Math.PI / 2);
  const bearingGeo = makeLatheProfile([
    [0, -0.024], [0.048, -0.024], [0.052, -0.016], [0.052, 0.016], [0.048, 0.024], [0, 0.024]
  ], 14);
  bearingGeo.rotateZ(-Math.PI / 2);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const corbel = markNamedPart(makeMesh(`awning_bracket_${sideTag}`, corbelGeo, matIron));
    corbel.position.set(sx * L.bracketX, L.rollerY, L.ledgerD - 0.008);
    animGroup.add(corbel);

    const bearing = makeMesh(`awning_bearing_${sideTag}`, bearingGeo, matBrass);
    bearing.position.set(sx * (L.W * 0.5 + 0.024), L.rollerY, L.rollerZ);
    animGroup.add(bearing);

    for (const [bi, by] of [L.rollerY + 0.05, L.rollerY - 0.05, L.bracketBotY + 0.08].entries()) {
      const bolt = makeMesh(`awning_bolt_${sideTag}_${bi + 1}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.bracketX - 0.045), by, L.ledgerD + 0.004);
      animGroup.add(bolt);
    }
  }
  corbelGeo.dispose(); boltGeo.dispose(); bearingGeo.dispose();

  const tieBar = makeStrutBetween(
    'awning_wall_tie_bar',
    [-L.bracketX, L.bracketBotY + 0.09, L.ledgerD + 0.018],
    [L.bracketX, L.bracketBotY + 0.09, L.ledgerD + 0.018],
    0.014,
    matIron,
    { embed: 0.015, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(tieBar);

  const plaqueFrameGeo = makeRecessedPanel(0.32, 0.095, 0.026, 0.016, 0.010, 0.005, { upAxis: '+z' });
  const plaqueFrame = makeMesh('awning_maker_plaque', plaqueFrameGeo, matBrass);
  plaqueFrame.position.set(0, L.bracketBotY + 0.09, L.ledgerD + 0.024);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_awning_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EST. 1924 · PARIS', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('awning_plaque_text', plaqueFrame, matPlaqueDecal, [0.27, 0.062], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010,
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // --- 3. Manual Side Hand Crank (lever_pivot -> lever_offset) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.bracketX - 0.028, L.rollerY, L.rollerZ], {
    role: 'crank_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * Math.PI * 2, 0, 0] });

  const gearHubGeo = makeLatheProfile([
    [0, -0.02], [0.032, -0.02], [0.036, 0.0], [0.032, 0.022], [0.016, 0.026], [0, 0.026]
  ], 12);
  gearHubGeo.rotateZ(Math.PI / 2);
  const gearHub = makeMesh('awning_crank_hub', gearHubGeo, matBrass);
  leverOffset.add(gearHub);
  gearHubGeo.dispose();

  const crankArmGeo = makeTaperedTube([
    [-0.018, 0.0, 0.0],
    [-0.045, -0.08, 0.01],
    [-0.052, -0.22, 0.015],
    [-0.095, -0.24, 0.015]
  ], [0.011, 0.010, 0.010, 0.009], 14, 8);
  const crankArm = makeMesh('awning_crank_arm', crankArmGeo, matIron);
  leverOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = makeLatheProfile([
    [0, 0.0], [0.013, 0.005], [0.019, 0.025], [0.020, 0.065], [0.015, 0.095], [0, 0.102]
  ], 12);
  crankGripGeo.rotateZ(Math.PI / 2);
  const crankGrip = makeMesh('awning_crank_grip', crankGripGeo, matWood);
  crankGrip.position.set(-0.085, -0.24, 0.015);
  leverOffset.add(crankGrip);
  crankGripGeo.dispose();

  // --- 4. Articulating Canopy Assembly (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rollerY, L.rollerZ], {
    role: 'awning_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 12] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAngleRad, 0, 0] });

  const rollerGeo = makeLatheProfile([
    [0, -L.W * 0.5 - 0.012],
    [L.rRoller * 0.85, -L.W * 0.5 - 0.012],
    [L.rRoller, -L.W * 0.5 + 0.01],
    [L.rRoller, L.W * 0.5 - 0.01],
    [L.rRoller * 0.85, L.W * 0.5 + 0.012],
    [0, L.W * 0.5 + 0.012]
  ], 16);
  rollerGeo.rotateZ(-Math.PI / 2);
  const rollerMesh = markNamedPart(makeMesh('awning_roller_drum', rollerGeo, matPrimary));
  lidOffset.add(rollerMesh);
  rollerGeo.dispose();

  // Sloped striped canopy panels with stitched seam profile
  const stripePanelGeo = makeRoundedBox(L.stripeW - 0.003, L.canopyThick, L.slopeLen + 0.02, 0.009, 2, 2.3);
  const scallopPts = [
    [-L.stripeW * 0.49, 0.0],
    [L.stripeW * 0.49, 0.0],
    [L.stripeW * 0.49, -L.valanceH * 0.58],
    [L.stripeW * 0.36, -L.valanceH * 0.88],
    [L.stripeW * 0.16, -L.valanceH],
    [-L.stripeW * 0.16, -L.valanceH],
    [-L.stripeW * 0.36, -L.valanceH * 0.88],
    [-L.stripeW * 0.49, -L.valanceH * 0.58]
  ];
  const scallopGeo = makeBeveledExtrude(scallopPts, 0.018, 0.004, {
    axis: 'z', cornerRadius: 0.014, bevelSegments: 2
  });
  const trimPipingGeo = makeBeveledExtrude([
    [-L.stripeW * 0.48, -L.valanceH * 0.56],
    [-L.stripeW * 0.35, -L.valanceH * 0.86],
    [-L.stripeW * 0.15, -L.valanceH - 0.006],
    [L.stripeW * 0.15, -L.valanceH - 0.006],
    [L.stripeW * 0.35, -L.valanceH * 0.86],
    [L.stripeW * 0.48, -L.valanceH * 0.56],
    [L.stripeW * 0.48, -L.valanceH * 0.64],
    [L.stripeW * 0.37, -L.valanceH * 0.94],
    [L.stripeW * 0.17, -L.valanceH - 0.018],
    [-L.stripeW * 0.17, -L.valanceH - 0.018],
    [-L.stripeW * 0.37, -L.valanceH * 0.94],
    [-L.stripeW * 0.48, -L.valanceH * 0.64]
  ], 0.022, 0.003, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 });

  const canopyMidY = -L.dropH * 0.5 + 0.014;
  const canopyMidZ = L.projD * 0.5;
  for (let i = 0; i < L.stripeCount; i++) {
    const sx = -L.W * 0.5 + L.stripeW * (i + 0.5);
    const isPrimary = i % 2 === 0;
    const panelMat = isPrimary ? matPrimary : matStripe;

    const panel = makeMesh(`awning_canopy_stripe_${i + 1}`, stripePanelGeo, panelMat);
    panel.position.set(sx, canopyMidY, canopyMidZ);
    panel.rotation.x = L.slopeAngle;
    lidOffset.add(panel);

    const tab = makeMesh(`awning_valance_tab_${i + 1}`, scallopGeo, panelMat);
    tab.position.set(sx, -L.dropH, L.projD + 0.008);
    lidOffset.add(tab);

    const pipe = makeMesh(`awning_valance_pipe_${i + 1}`, trimPipingGeo, matBrass);
    pipe.position.set(sx, -L.dropH, L.projD + 0.009);
    lidOffset.add(pipe);
  }
  stripePanelGeo.dispose(); scallopGeo.dispose(); trimPipingGeo.dispose();

  // Center front fascia plaque + crisp 512px cafe signage decal
  const fasciaW = Math.min(L.W * 0.56, 1.32);
  const fasciaH = 0.135;
  const fasciaGeo = makeRoundedBox(fasciaW, fasciaH, 0.024, 0.006, 1, 2.6);
  const fasciaMesh = markNamedPart(makeMesh('awning_front_fascia', fasciaGeo, matPrimary));
  fasciaMesh.position.set(0, -L.dropH - fasciaH * 0.52, L.projD + 0.018);
  lidOffset.add(fasciaMesh);
  fasciaGeo.dispose();

  const matFasciaDecal = makeCanvasDecal('mat_awning_fascia_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C476';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFÉ · BISTRO', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('awning_fascia_sign', fasciaMesh, matFasciaDecal, [fasciaW - 0.03, fasciaH - 0.022], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  // Front horizontal tension bar + ornate brass finials
  const frontBarGeo = makeLatheProfile([
    [0, -L.W * 0.5 - 0.04],
    [L.rFrontBar, -L.W * 0.5 - 0.04],
    [L.rFrontBar, L.W * 0.5 + 0.04],
    [0, L.W * 0.5 + 0.04]
  ], 14);
  frontBarGeo.rotateZ(-Math.PI / 2);
  const frontBar = markNamedPart(makeMesh('awning_front_bar', frontBarGeo, matIron));
  frontBar.position.set(0, -L.dropH, L.projD);
  lidOffset.add(frontBar);
  frontBarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0.0],
    [0.032, 0.004],
    [0.036, 0.016],
    [0.022, 0.028],
    [0.030, 0.050],
    [0.018, 0.072],
    [0.008, 0.088],
    [0, 0.095]
  ], 12);
  for (const [fTag, sx] of [['l', 1], ['r', -1]]) {
    const finial = makeMesh(`awning_finial_${fTag}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    finial.position.set(sx * (L.W * 0.5 + 0.036), -L.dropH, L.projD);
    lidOffset.add(finial);
  }
  finialGeo.dispose();

  // Under-canopy structural rafters
  for (const [ri, rx] of [-L.W * 0.46, 0, L.W * 0.46].entries()) {
    makeStrutBetween(
      `awning_rafter_${ri + 1}`,
      [rx, -0.028, 0.01],
      [rx, -L.dropH - 0.004, L.projD - 0.008],
      0.014,
      matIron,
      { embed: 0.018, radialSeg: 8, parent: lidOffset }
    );
  }

  // Telescoping hydraulic/spring articulated support arms (coupled across openAmount)
  for (const [armTag, sx] of [['l', 1], ['r', -1]]) {
    buildTelescopingPiston(
      `awning_arm_${armTag}`,
      animGroup,
      [sx * (L.W * 0.46), L.bracketBotY + 0.12, L.ledgerD + 0.042],
      lidOffset,
      [sx * (L.W * 0.46), -L.dropH * 0.72 - 0.018, L.projD * 0.72],
      [0.018, 0.012],
      { cylinder: matIron, rod: matBrass },
      { embed: 0.018, maxStrokeRatio: 1.55 }
    );
  }

  // --- 5. Optional Side Curtains & Asymmetric Hanging Cafe Signboard ---
  if (L.hasSideCurtains) {
    const wingPts = [
      [0.02, -0.02],
      [L.projD - 0.02, -L.dropH - 0.01],
      [L.projD - 0.02, -L.dropH - L.valanceH * 0.85],
      [L.projD * 0.55, -L.dropH - L.valanceH * 0.55],
      [0.02, -L.dropH * 0.82]
    ];
    const wingGeo = makeBeveledExtrude(wingPts, 0.016, 0.004, {
      axis: 'x', cornerRadius: 0.012, bevelSegments: 1
    });
    for (const [wTag, sx] of [['l', 1], ['r', -1]]) {
      const wing = markNamedPart(makeMesh(`awning_side_curtain_${wTag}`, wingGeo, matPrimary));
      wing.position.set(sx * (L.W * 0.5 - 0.008), 0, 0);
      lidOffset.add(wing);
    }
    wingGeo.dispose();

    // Asymmetric hero wrought-iron hanging "CAFÉ" signboard on left wall bracket
    const signArmX = L.bracketX + 0.018;
    const signArmY = L.bracketBotY + 0.22;
    const signBracketGeo = makeTaperedTube([
      [signArmX, signArmY, L.ledgerD + 0.01],
      [signArmX, signArmY + 0.02, L.ledgerD + 0.16],
      [signArmX, signArmY + 0.01, L.ledgerD + 0.36],
      [signArmX, signArmY + 0.04, L.ledgerD + 0.42]
    ], [0.012, 0.011, 0.010, 0.008], 14, 8);
    const signBracket = markNamedPart(makeMesh('awning_sign_bracket', signBracketGeo, matIron));
    animGroup.add(signBracket);
    signBracketGeo.dispose();

    makeStrutBetween(
      'awning_sign_brace',
      [signArmX, signArmY - 0.14, L.ledgerD + 0.012],
      [signArmX, signArmY + 0.012, L.ledgerD + 0.24],
      0.008,
      matIron,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );

    const signBoardY = signArmY - 0.18;
    const signBoardZ = L.ledgerD + 0.24;
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.20, 0.28, 0.008, 2, 2.6));
    const signBoard = markNamedPart(makeMesh('awning_hanging_sign', signBoardGeo, matWood));
    signBoard.position.set(signArmX, signBoardY, signBoardZ);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    for (const [ci, cz] of [signBoardZ - 0.09, signBoardZ + 0.09].entries()) {
      makeStrutBetween(
        `awning_sign_chain_${ci + 1}`,
        [signArmX, signArmY + 0.012, cz],
        [signArmX, signBoardY + 0.092, cz],
        0.006,
        matBrass,
        { embed: 0.010, radialSeg: 6, parent: animGroup }
      );
    }

    const matSideSignDecal = makeCanvasDecal('mat_awning_side_sign', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2118';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF5E4';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OPEN', w * 0.5, h * 0.36, w - 40);
      ctx2d.fillStyle = '#E8C476';
      ctx2d.font = 'bold 30px Georgia, serif';
      ctx2d.fillText('ESPRESSO', w * 0.5, h * 0.68, w - 40);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.06 });

    mountSurfaceDecal('awning_sign_face_l', signBoard, matSideSignDecal, [0.24, 0.165], {
      face: '+x', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal('awning_sign_face_r', signBoard, matSideSignDecal, [0.24, 0.165], {
      face: '-x', surfaceOffset: 0.0045, parent: animGroup
    });
  }

  // --- 6. Optional Festoon String Lights & Brass Gooseneck Sconces ---
  if (L.hasStringLights) {
    const bulbCount = Math.max(5, Math.min(9, Math.round(L.W / 0.36)));
    const wirePts = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      const wx = -L.W * 0.46 + u * L.W * 0.92;
      const sag = Math.sin(u * Math.PI) * 0.095;
      wirePts.push([wx, -L.dropH - 0.025 - sag, L.projD - 0.035]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.006, 20, 6);
    const wireMesh = markNamedPart(makeMesh('awning_festoon_wire', wireGeo, matIron));
    lidOffset.add(wireMesh);
    wireGeo.dispose();

    const socketGeo = makeLatheProfile([
      [0, 0.012], [0.012, 0.012], [0.014, -0.010], [0.010, -0.014], [0, -0.014]
    ], 10);
    const bulbGeo = makeLatheProfile([
      [0, 0.0], [0.011, -0.004], [0.024, -0.026], [0.023, -0.044], [0.012, -0.056], [0, -0.060]
    ], 12);

    for (let i = 0; i < bulbCount; i++) {
      const u = (i + 0.5) / bulbCount;
      const bx = -L.W * 0.44 + u * L.W * 0.88;
      const sag = Math.sin(u * Math.PI) * 0.095;
      const by = -L.dropH - 0.028 - sag;
      const bz = L.projD - 0.035;

      const sock = makeMesh(`awning_bulb_socket_${i + 1}`, socketGeo, matBrass);
      sock.position.set(bx, by, bz);
      lidOffset.add(sock);

      const bulb = makeMesh(`awning_festoon_bulb_${i + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by - 0.012, bz);
      lidOffset.add(bulb);
    }
    socketGeo.dispose(); bulbGeo.dispose();

    // Twin overhead vintage brass gooseneck sconce lamps above the cornice
    const shadeGeo = makeLatheProfile([
      [0, 0.048], [0.026, 0.048], [0.042, 0.032], [0.095, 0.0], [0.098, -0.008], [0.086, -0.008], [0.034, 0.026], [0, 0.036]
    ], 16);
    const globeGeo = new THREE.SphereGeometry(0.036, 12, 10);
    const coreGeo = new THREE.SphereGeometry(0.022, 10, 8);

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const gx = sx * (L.W * 0.30);
      const neckGeo = makeTaperedTube([
        [gx, L.corniceY + 0.042, L.ledgerD * 0.6],
        [gx, L.corniceY + 0.24, L.ledgerD + 0.04],
        [gx, L.corniceY + 0.28, L.ledgerD + 0.24],
        [gx, L.corniceY + 0.20, L.ledgerD + 0.34]
      ], [0.014, 0.012, 0.011, 0.011], 16, 8);
      const neck = markNamedPart(makeMesh(`awning_sconce_arm_${sTag}`, neckGeo, matIron));
      animGroup.add(neck);
      neckGeo.dispose();

      const lampPos = [gx, L.corniceY + 0.16, L.ledgerD + 0.34];
      const shade = makeMesh(`awning_sconce_shade_${sTag}`, shadeGeo, matBrass);
      shade.position.set(lampPos[0], lampPos[1], lampPos[2]);
      animGroup.add(shade);

      const core = makeMesh(`awning_sconce_core_${sTag}`, coreGeo, matBulb, false);
      core.position.set(lampPos[0], lampPos[1] - 0.012, lampPos[2]);
      animGroup.add(core);

      const globe = makeMesh(`awning_sconce_globe_${sTag}`, globeGeo, matGlass, false);
      globe.position.set(lampPos[0], lampPos[1] - 0.014, lampPos[2]);
      animGroup.add(globe);
    }
    shadeGeo.dispose(); globeGeo.dispose(); coreGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.corniceY + 0.056, L.corniceD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.rollerY - 0.42, L.projD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', lidOffset, [L.W * 0.46, -L.dropH - 0.03, L.projD], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', lidOffset, [-L.W * 0.46, -L.dropH - 0.03, L.projD], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([ledgerMesh, hoodMesh], {
    name: 'col_awning_wall_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addCollider({
    name: 'col_awning_canopy',
    type: 'box',
    parentNode: lidOffset,
    center: [0, canopyMidY, canopyMidZ],
    rot: [L.slopeAngle, 0, 0],
    halfExtents: [L.W * 0.5 + 0.02, 0.06, L.slopeLen * 0.5 + 0.02],
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}