// Asset: chemical_bottle_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Two-tier stylized lab chemical reagent bottle rack with borosilicate bottles,
// glowing reagent cores, hinged front retaining bar, and slide-out sample drawer.

export const meta = {
  id: 'chemical_bottle_rack',
  name: 'Chemical Bottle Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'placeable_table',
    'openable_container',
    'crafting_station',
    'customizable_colorway'
  ],
  sceneTags: ['lab', 'chemistry', 'chemical', 'bottle', 'rack', 'reagent', 'science', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower sample drawer or main spill deck for reagent vials and tools',
    slot_1: 'Left reagent bottle bay on primary shelf deck',
    slot_2: 'Center reagent bottle bay on primary shelf deck',
    slot_3: 'Right reagent bottle bay on primary shelf deck',
    top_stack: 'Top crown shelf surface for stacking small beakers, notes, or lab timers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_steel',
      options: ['clinical_steel', 'oak_apothecary', 'hazard_industrial']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.64,
      max: 1.04,
      step: 0.05
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasSampleDrawer: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Two-Tier Rack',
      values: { colorway: 'clinical_steel', rackWidth: 0.84, tierCount: 2, hasSampleDrawer: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apothecary Caddy',
      values: { colorway: 'oak_apothecary', rackWidth: 0.64, tierCount: 1, hasSampleDrawer: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Lab Reagent Station',
      values: { colorway: 'hazard_industrial', rackWidth: 1.04, tierCount: 2, hasSampleDrawer: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminescent Bio-Lab Rack',
      values: { colorway: 'clinical_steel', rackWidth: 0.90, tierCount: 2, hasSampleDrawer: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Single-Tier Bench Rack',
      values: { colorway: 'oak_apothecary', rackWidth: 1.00, tierCount: 1, hasSampleDrawer: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lab_microscope_set',
    'alchemical_distillation_still',
    'reagent_flask_cluster',
    'hazmat_storage_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_steel', 'oak_apothecary', 'hazard_industrial'], 'clinical_steel');
  const rackWidth = clamp(options.rackWidth, 0.64, 1.04, 0.84);
  const tierCount = clampInt(options.tierCount, 1, 2, 2);
  const hasSampleDrawer = options.hasSampleDrawer !== undefined ? Boolean(options.hasSampleDrawer) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, rackWidth, tierCount, hasSampleDrawer, openAmount, nightMode, scale: scaleVal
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
    clinical_steel: {
      frame: '#E4ECF2',
      frameRough: 0.42,
      frameMetal: 0.14,
      metal: '#B8C4D0',
      darkMetal: '#3E4754',
      rubber: '#2B313A',
      cork: '#B08556',
      liqA: '#00D4FF',
      liqB: '#FF9E2C',
      liqC: '#FF3B6B',
      led: '#00E5FF'
    },
    oak_apothecary: {
      frame: '#92623A',
      frameRough: 0.74,
      frameMetal: 0.03,
      metal: '#D4A24C',
      darkMetal: '#4C3B2B',
      rubber: '#342B24',
      cork: '#C29663',
      liqA: '#3AD48A',
      liqB: '#FFAE38',
      liqC: '#C84BFF',
      led: '#FF9E2C'
    },
    hazard_industrial: {
      frame: '#49525E',
      frameRough: 0.48,
      frameMetal: 0.28,
      metal: '#D9A438',
      darkMetal: '#2E343D',
      rubber: '#23272E',
      cork: '#545B66',
      liqA: '#4CE86B',
      liqB: '#FFB02E',
      liqC: '#FF435A',
      led: '#FFB02E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_steel;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.36 * S;
  const footH = 0.032 * S;
  const baseH = hasSampleDrawer ? 0.165 * S : 0.068 * S;
  const wallThick = 0.032 * S;
  const innerW = rackW - wallThick * 2;
  const tier1DeckH = 0.036 * S;
  const tier1Y = footH + baseH;
  const tier1FloorY = tier1Y + tier1DeckH * 0.45;
  const tierGapH = 0.34 * S;
  const tier2D = 0.25 * S;
  const tier2Z = -0.052 * S;
  const tier2Y = tier1Y + tierGapH;
  const tier2DeckH = 0.032 * S;
  const tier2FloorY = tier2Y + tier2DeckH * 0.45;
  const sideTotalH = tierCount === 2 ? tierGapH + 0.30 * S : 0.28 * S;
  const crownY = tier1Y + sideTotalH;
  const barPivotY = tier1Y + 0.115 * S;
  const barPivotZ = 0.095 * S;
  const barArmLen = rackD * 0.5 - barPivotZ + 0.012 * S;
  const drawerW = rackW - 0.072 * S;
  const drawerH = baseH - 0.056 * S;
  const drawerD = rackD * 0.68;
  const drawerSlideMax = rackD * 0.46;
  const bottleCount = rackWidth >= 0.78 ? 5 : 4;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, rackW, rackD, footH, baseH, wallThick, innerW,
    tier1DeckH, tier1Y, tier1FloorY, tierGapH,
    tier2D, tier2Z, tier2Y, tier2DeckH, tier2FloorY,
    sideTotalH, crownY, barPivotY, barPivotZ, barArmLen,
    drawerW, drawerH, drawerD, drawerSlideMax, bottleCount, smoothness
  });

  const matFrame = makeMat('mat_rack_frame', colorway === 'oak_apothecary' ? 'wood_natural' : 'primary_surface', {
    color: pal.frame,
    roughness: pal.frameRough,
    metalness: pal.frameMetal,
    microTexture: true,
    microKind: colorway === 'oak_apothecary' ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_rack_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCork = makeMat('mat_stopper_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matAmberGlass = makeMat('mat_bottle_amber', 'glass_clear', {
    color: '#C87828',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLiqA = makeMat('mat_liquid_cyan', 'emissive_core', {
    color: pal.liqA,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.liqA,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.liqA,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.liqA,
    nightEmissiveIntensity: 1.35
  });
  const matLiqB = makeMat('mat_liquid_amber', 'emissive_core', {
    color: pal.liqB,
    roughness: 0.16,
    metalness: 0.08,
    emissive: pal.liqB,
    emissiveIntensity: nightMode ? 1.20 : 0.14,
    dayEmissive: pal.liqB,
    dayEmissiveIntensity: 0.14,
    nightEmissive: pal.liqB,
    nightEmissiveIntensity: 1.20
  });
  const matLiqC = makeMat('mat_liquid_magenta', 'emissive_core', {
    color: pal.liqC,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.liqC,
    emissiveIntensity: nightMode ? 1.28 : 0.15,
    dayEmissive: pal.liqC,
    dayEmissiveIntensity: 0.15,
    nightEmissive: pal.liqC,
    nightEmissiveIntensity: 1.28
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: pal.led,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.led,
    emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: pal.led,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led,
    nightEmissiveIntensity: 1.50
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_steel;
    if (matByName.mat_rack_frame) {
      matByName.mat_rack_frame.color.set(p.frame);
      matByName.mat_rack_frame.roughness = p.frameRough;
      matByName.mat_rack_frame.metalness = p.frameMetal;
    }
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_dark_metal) matByName.mat_rack_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_stopper_cork) matByName.mat_stopper_cork.color.set(p.cork);
    if (matByName.mat_liquid_cyan) {
      matByName.mat_liquid_cyan.color.set(p.liqA);
      setDayEmissive(matByName.mat_liquid_cyan, p.liqA, 0.16);
      setNightEmissive(matByName.mat_liquid_cyan, p.liqA, 1.35);
    }
    if (matByName.mat_liquid_amber) {
      matByName.mat_liquid_amber.color.set(p.liqB);
      setDayEmissive(matByName.mat_liquid_amber, p.liqB, 0.14);
      setNightEmissive(matByName.mat_liquid_amber, p.liqB, 1.20);
    }
    if (matByName.mat_liquid_magenta) {
      matByName.mat_liquid_magenta.color.set(p.liqC);
      setDayEmissive(matByName.mat_liquid_magenta, p.liqC, 0.15);
      setNightEmissive(matByName.mat_liquid_magenta, p.liqC, 1.28);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(p.led);
      setDayEmissive(matByName.mat_status_led, p.led, 0.22);
      setNightEmissive(matByName.mat_status_led, p.led, 1.50);
    }
  });

  // --- 1. Rubber Leveling Feet & Base Cabinet / Spill Plinth ---
  const footGeo = makeLatheProfile(
    [[0, 0], [0.028 * S, 0], [0.032 * S, 0.008 * S], [0.025 * S, L.footH], [0, L.footH]],
    14
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.rackW * 0.5 - 0.052 * S), 0, sz * (L.rackD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = hasSampleDrawer
    ? makeRecessedPanel(L.rackW, L.baseH, L.rackD, 0.028 * S, L.rackD * 0.72, 0.012 * S, { upAxis: '+z' })
    : makeRecessedPanel(L.rackW, L.baseH, L.rackD, 0.028 * S, 0.020 * S, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('rack_base_plinth', baseGeo, matFrame));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // --- 2. Optional Slide-Out Sample Drawer (Prismatic Slide) ---
  let drawerOffset = null;
  if (hasSampleDrawer) {
    const drawerPivot = markNamedPart(mountPivotAtLocal(
      'drawer_sample_pivot',
      animGroup,
      [0, L.footH + L.baseH * 0.5, L.rackD * 0.5 - L.drawerD * 0.5 - 0.016 * S],
      {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerSlideMax] },
        defaultOpenRatio: openAmount
      }
    ));
    drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
      rot: [0, 0, 0],
      pos: [0, 0, openAmount * L.drawerSlideMax]
    });

    const dBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.68, 0.006 * S, { upAxis: '+y' });
    const dBox = markNamedPart(makeMesh('sample_drawer_box', dBoxGeo, matDarkMetal));
    drawerOffset.add(dBox);
    dBoxGeo.dispose();

    const dFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, L.smoothness));
    const dFace = markNamedPart(makeMesh('sample_drawer_front', dFaceGeo, matFrame));
    dFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
    drawerOffset.add(dFace);
    dFaceGeo.dispose();

    const handlePts = [
      [-0.075 * S, 0, L.drawerD * 0.5 + 0.014 * S],
      [-0.072 * S, 0, L.drawerD * 0.5 + 0.044 * S],
      [0, 0, L.drawerD * 0.5 + 0.046 * S],
      [0.072 * S, 0, L.drawerD * 0.5 + 0.044 * S],
      [0.075 * S, 0, L.drawerD * 0.5 + 0.014 * S]
    ];
    const dHandleGeo = makeTaperedTube(handlePts, 0.008 * S, 16, 8, { profile: 'round' });
    const dHandle = makeMesh('sample_drawer_handle', dHandleGeo, matMetal);
    drawerOffset.add(dHandle);
    dHandleGeo.dispose();

    const matDrawerTag = makeCanvasDecal('mat_drawer_tag', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2530';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D9A438';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SAMPLES // VIALS', w * 0.5, h * 0.5, w - 28);
    }, { width: 256, height: 64, roughness: 0.35, metalness: 0.15 });
    mountSurfaceDecal('drawer_label_decal', dFace, matDrawerTag, [0.16 * S, 0.038 * S], {
      face: '+z',
      offsetUV: [L.drawerW * 0.28, 0],
      surfaceOffset: 0.004 * S,
      parent: drawerOffset
    });

    const vialFoamGeo = makeRoundedBox(L.drawerW - 0.040 * S, 0.022 * S, L.drawerD - 0.042 * S, 0.004 * S, 1, 2.2);
    const vialFoam = makeMesh('sample_drawer_foam', vialFoamGeo, matRubber);
    vialFoam.position.set(0, -L.drawerH * 0.22, 0);
    drawerOffset.add(vialFoam);
    vialFoamGeo.dispose();

    const rVial = 0.013 * S;
    const vialLen = L.drawerD * 0.62;
    const vialBodyGeo = makeLatheProfile(
      [[0, 0], [rVial * 0.85, 0.004 * S], [rVial, 0.014 * S], [rVial, vialLen], [0, vialLen]],
      12
    );
    const vialCapGeo = makeLatheProfile(
      [[0, 0], [rVial * 1.08, 0], [rVial * 1.08, 0.018 * S], [0, 0.018 * S]],
      12
    );
    const vialLiqMats = [matLiqA, matLiqB, matLiqC, matLiqA, matLiqB];
    const vialCount = 5;
    for (let vi = 0; vi < vialCount; vi++) {
      const vx = ((vi / (vialCount - 1)) - 0.5) * (L.drawerW - 0.12 * S);
      const vialMesh = makeMesh(`drawer_vial_${vi + 1}`, vialBodyGeo, vialLiqMats[vi % vialLiqMats.length]);
      vialMesh.rotation.x = Math.PI * 0.5;
      vialMesh.position.set(vx, -L.drawerH * 0.05, -vialLen * 0.5);
      drawerOffset.add(vialMesh);

      const capMesh = makeMesh(`drawer_vial_cap_${vi + 1}`, vialCapGeo, matCork);
      capMesh.rotation.x = Math.PI * 0.5;
      capMesh.position.set(vx, -L.drawerH * 0.05, vialLen * 0.5 - 0.004 * S);
      drawerOffset.add(capMesh);
    }
    vialBodyGeo.dispose();
    vialCapGeo.dispose();
  }

  // --- 3. Tier 1 Main Spill Deck & Anti-Slip Rubber Mat ---
  const t1DeckGeo = makeRecessedPanel(L.rackW - 0.012 * S, L.tier1DeckH, L.rackD - 0.012 * S, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' });
  const t1Deck = markNamedPart(makeMesh('rack_tier1_deck', t1DeckGeo, matDarkMetal));
  t1Deck.position.set(0, L.tier1Y + L.tier1DeckH * 0.5 - 0.006 * S, 0);
  animGroup.add(t1Deck);
  t1DeckGeo.dispose();

  const t1MatGeo = makeRoundedBox(L.innerW - 0.024 * S, 0.008 * S, L.rackD - 0.068 * S, 0.003 * S, 1, 2.2);
  const t1Mat = makeMesh('rack_tier1_liner', t1MatGeo, matRubber);
  t1Mat.position.set(0, L.tier1FloorY + 0.003 * S, 0);
  animGroup.add(t1Mat);
  t1MatGeo.dispose();

  // --- 4. Sculpted Side Cheek Frames, Carry Handles & Rear X-Bracing ---
  const sidePts = tierCount === 2
    ? [
      [-L.rackD * 0.48, 0],
      [L.rackD * 0.48, 0],
      [L.rackD * 0.48, L.tierGapH * 0.46],
      [L.tier2Z + L.tier2D * 0.52, L.tierGapH + 0.02 * S],
      [L.tier2Z + L.tier2D * 0.48, L.sideTotalH],
      [-L.rackD * 0.48, L.sideTotalH]
    ]
    : [
      [-L.rackD * 0.48, 0],
      [L.rackD * 0.48, 0],
      [L.rackD * 0.44, L.sideTotalH * 0.72],
      [L.rackD * 0.24, L.sideTotalH],
      [-L.rackD * 0.48, L.sideTotalH]
    ];
  const sideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePts, L.wallThick, 0.007 * S, {
    axis: 'x',
    cornerRadius: 0.016 * S,
    bevelSegments: 2
  }));

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideX = sx * (L.rackW * 0.5 - L.wallThick * 0.5);
    const sidePanel = markNamedPart(makeMesh(`rack_side_frame_${tag}`, sideGeo, matFrame));
    sidePanel.position.set(sideX, L.tier1Y - 0.008 * S, 0);
    animGroup.add(sidePanel);

    const gripPts = [
      [sideX + sx * 0.012 * S, L.tier1Y + 0.18 * S, -0.065 * S],
      [sideX + sx * 0.044 * S, L.tier1Y + 0.18 * S, -0.058 * S],
      [sideX + sx * 0.046 * S, L.tier1Y + 0.18 * S, 0.058 * S],
      [sideX + sx * 0.012 * S, L.tier1Y + 0.18 * S, 0.065 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.0085 * S, 14, 8, { profile: 'round' });
    const gripMesh = makeMesh(`rack_side_handle_${tag}`, gripGeo, matMetal);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    for (const [rIdx, ry, rz] of [[1, 0.04, -0.13], [2, 0.04, 0.13], [3, L.sideTotalH / S - 0.05, -0.13]]) {
      const rv = makeMesh(`rack_rivet_${tag}_${rIdx}`, rivetGeo, matMetal);
      rv.position.set(sideX + sx * (L.wallThick * 0.5 + 0.003 * S), L.tier1Y + ry * S, rz * S);
      animGroup.add(rv);
    }
  }
  sideGeo.dispose();
  rivetGeo.dispose();

  // Rear Structural Spine, Cross-Bracing & Calibration Plaque (Back-3/4 Polish)
  const rearZ = -L.rackD * 0.48 + 0.016 * S;
  const topCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.010 * S, 0.058 * S, 0.046 * S, 0.010 * S, 2, L.smoothness));
  const topCrown = markNamedPart(makeMesh('rack_crown_header', topCrownGeo, matDarkMetal));
  topCrown.position.set(0, L.crownY - 0.026 * S, rearZ + 0.010 * S);
  animGroup.add(topCrown);
  topCrownGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.rackW * 0.24, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('rack_status_led', ledBarGeo, matLed, false));
  ledBar.position.set(L.rackW * 0.30, L.crownY - 0.026 * S, rearZ + 0.032 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const matHazardHeader = makeCanvasDecal('mat_hazard_header', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFB02E';
    ctx2d.fillRect(0, 0, w, 10);
    ctx2d.fillRect(0, h - 10, w, 10);
    // NFPA-style safety diamond on left
    const cx = 54;
    const cy = h * 0.5;
    const d = 22;
    const drawDiamond = (x, y, col) => {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.moveTo(x, y - d * 0.5);
      ctx2d.lineTo(x + d * 0.5, y);
      ctx2d.lineTo(x, y + d * 0.5);
      ctx2d.lineTo(x - d * 0.5, y);
      ctx2d.closePath();
      ctx2d.fill();
    };
    drawDiamond(cx, cy - d * 0.5, '#E53935');
    drawDiamond(cx - d * 0.5, cy, '#1E88E5');
    drawDiamond(cx + d * 0.5, cy, '#FDD835');
    drawDiamond(cx, cy + d * 0.5, '#ECEFF1');
    ctx2d.fillStyle = '#F5F9FC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REAGENT LAB // RACK-04', 96, h * 0.5, w - 112);
  }, { width: 512, height: 96, roughness: 0.32, metalness: 0.14 });
  mountSurfaceDecal('rack_header_placard', topCrown, matHazardHeader, [L.rackW * 0.46, 0.042 * S], {
    face: '+z',
    offsetUV: [-L.rackW * 0.12, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.62, 0.11 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const rearPlate = makeMesh('rack_rear_plate', rearPlateGeo, matDarkMetal);
  rearPlate.position.set(0, L.tier1Y + L.sideTotalH * 0.48, rearZ - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26303D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ISO-CHEM SAFE STORAGE', w * 0.5, 42, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#9FC4E0';
    ctx2d.fillText('MAX LOAD 25 KG // CLASS B', w * 0.5, 82, w - 32);
  }, { width: 320, height: 112, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('rack_rear_spec_decal', rearPlate, matRearSpec, [L.innerW * 0.54, 0.085 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const braceX = L.innerW * 0.46;
  const braceBotY = L.tier1Y + 0.035 * S;
  const braceTopY = L.crownY - 0.045 * S;
  animGroup.add(makeStrutBetween('rack_rear_brace_1', [-braceX, braceBotY, rearZ + 0.006 * S], [braceX, braceTopY, rearZ + 0.006 * S], 0.008 * S, matMetal, { embed: 0.015 * S }));
  animGroup.add(makeStrutBetween('rack_rear_brace_2', [braceX, braceBotY, rearZ + 0.006 * S], [-braceX, braceTopY, rearZ + 0.006 * S], 0.008 * S, matMetal, { embed: 0.015 * S }));

  // --- 5. Hinged Front Safety Retaining Bar (lever_pivot, Zeroed Rest Pose) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.barPivotY, L.barPivotZ], {
    role: 'safety_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'safety_bar_offset', {
    rot: [-openAmount * 1.38, 0, 0]
  });

  const barSpanX = L.rackW * 0.5 - L.wallThick * 0.5;
  const barPts = [
    [-barSpanX, 0, 0],
    [-barSpanX, 0, L.barArmLen],
    [barSpanX, 0, L.barArmLen],
    [barSpanX, 0, 0]
  ];
  const barGeo = makeTaperedTube(barPts, 0.0095 * S, 24, 10, { profile: 'round' });
  const barMesh = markNamedPart(makeMesh('safety_retaining_bar', barGeo, matMetal));
  leverOffset.add(barMesh);
  barGeo.dispose();

  const barGripGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.4);
  const barGrip = makeMesh('safety_bar_grip', barGripGeo, matRubber);
  barGrip.position.set(0, 0, L.barArmLen);
  leverOffset.add(barGrip);
  barGripGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.020 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`safety_bar_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matDarkMetal);
    pin.position.set(sx * (barSpanX + 0.010 * S), 0, 0);
    leverOffset.add(pin);
  }
  pinGeo.dispose();

  // --- 6. Sculpted Chemical Bottles & Flasks (Tier 1 Primary Deck) ---
  const liqPalette = [matLiqA, matLiqB, matLiqC, matLiqA, matLiqB];
  const buildReagentBottle = (prefix, kind, x, yBase, z, rBot, hScale, matLiquid, glassMat) => {
    const g = new THREE.Group();
    g.name = prefix;
    g.position.set(x, yBase, z);
    g.rotation.y = (rand() - 0.5) * 0.14;
    const h = hScale * S;

    let glassPts;
    let liqPts;
    let neckTopY;
    let rNeck;

    if (kind === 'erlenmeyer') {
      rNeck = rBot * 0.34;
      neckTopY = h * 0.96;
      glassPts = [
        [0, 0], [rBot * 0.94, 0], [rBot, h * 0.08],
        [rBot * 0.96, h * 0.18], [rNeck * 1.12, h * 0.68],
        [rNeck, h * 0.72], [rNeck, h * 0.92], [rNeck * 1.24, neckTopY],
        [0, neckTopY]
      ];
      liqPts = [
        [0, h * 0.03], [rBot * 0.84, h * 0.03], [rBot * 0.88, h * 0.12],
        [rBot * 0.56, h * 0.44], [0, h * 0.44]
      ];
    } else if (kind === 'round_flask') {
      rNeck = rBot * 0.32;
      neckTopY = h * 0.95;
      const ringGeo = new THREE.TorusGeometry(rBot * 0.56, 0.009 * S, 8, 16);
      ringGeo.rotateX(Math.PI * 0.5);
      const ring = makeMesh(`${prefix}_cradle`, ringGeo, matRubber);
      ring.position.set(0, 0.009 * S, 0);
      g.add(ring);
      ringGeo.dispose();

      glassPts = [
        [0, h * 0.04], [rBot * 0.52, h * 0.06], [rBot * 0.92, h * 0.22],
        [rBot, h * 0.38], [rBot * 0.88, h * 0.54], [rNeck * 1.08, h * 0.66],
        [rNeck, h * 0.70], [rNeck, h * 0.90], [rNeck * 1.22, neckTopY],
        [0, neckTopY]
      ];
      liqPts = [
        [0, h * 0.08], [rBot * 0.48, h * 0.10], [rBot * 0.86, h * 0.28],
        [rBot * 0.88, h * 0.40], [0, h * 0.40]
      ];
    } else {
      rNeck = rBot * 0.40;
      neckTopY = h * 0.94;
      glassPts = [
        [0, 0], [rBot * 0.92, 0], [rBot, h * 0.06],
        [rBot, h * 0.64], [rBot * 0.88, h * 0.74], [rNeck, h * 0.80],
        [rNeck, h * 0.90], [rNeck * 1.15, neckTopY], [0, neckTopY]
      ];
      liqPts = [
        [0, h * 0.04], [rBot * 0.87, h * 0.04], [rBot * 0.87, h * 0.54], [0, h * 0.54]
      ];
    }

    const liqGeo = makeLatheProfile(liqPts, 16);
    const liqMesh = makeMesh(`${prefix}_liquid`, liqGeo, matLiquid, false);
    g.add(liqMesh);
    liqGeo.dispose();

    const glassGeo = makeLatheProfile(glassPts, 18);
    const glassMesh = markNamedPart(makeMesh(`${prefix}_glass`, glassGeo, glassMat));
    g.add(glassMesh);
    glassGeo.dispose();

    const stopperMat = kind === 'reagent_amber' ? matRubber : matCork;
    const stopPts = [
      [0, neckTopY - 0.010 * S],
      [rNeck * 0.86, neckTopY - 0.010 * S],
      [rNeck * 1.12, neckTopY + 0.022 * S],
      [rNeck * 1.02, neckTopY + 0.028 * S],
      [0, neckTopY + 0.028 * S]
    ];
    const stopGeo = makeLatheProfile(stopPts, 14);
    const stopMesh = makeMesh(`${prefix}_stopper`, stopGeo, stopperMat);
    g.add(stopMesh);
    stopGeo.dispose();

    // Subtle paper collar band on cylindrical reagent bottles
    if (kind === 'reagent_clear' || kind === 'reagent_amber') {
      const bandGeo = new THREE.CylinderGeometry(rBot + 0.0025 * S, rBot + 0.0025 * S, h * 0.24, 16, 1, true);
      const bandMesh = makeMesh(`${prefix}_label_band`, bandGeo, matFrame, false);
      bandMesh.position.set(0, h * 0.36, 0);
      g.add(bandMesh);
      bandGeo.dispose();
    }

    animGroup.add(g);
  };

  const t1Kinds = ['reagent_clear', 'erlenmeyer', 'reagent_amber', 'round_flask', 'reagent_clear'];
  const t1Span = L.innerW - 0.14 * S;
  const rBottleBase = Math.min(0.056 * S, (t1Span / Math.max(L.bottleCount, 1)) * 0.39);
  const locatorRingGeo = new THREE.TorusGeometry(rBottleBase + 0.006 * S, 0.005 * S, 6, 16);
  locatorRingGeo.rotateX(Math.PI * 0.5);

  for (let i = 0; i < L.bottleCount; i++) {
    const bx = L.bottleCount > 1 ? ((i / (L.bottleCount - 1)) - 0.5) * t1Span : 0;
    const bz = 0.015 * S;
    const kind = t1Kinds[i % t1Kinds.length];
    const gMat = kind === 'reagent_amber' ? matAmberGlass : matGlass;
    const hVal = kind === 'erlenmeyer' ? 0.235 : kind === 'round_flask' ? 0.225 : 0.255;

    const ring = makeMesh(`tier1_ring_${i + 1}`, locatorRingGeo, matDarkMetal);
    ring.position.set(bx, L.tier1FloorY + 0.007 * S, bz);
    animGroup.add(ring);

    buildReagentBottle(`bottle_t1_${i + 1}`, kind, bx, L.tier1FloorY + 0.007 * S, bz, rBottleBase, hVal, liqPalette[i % liqPalette.length], gMat);
  }
  locatorRingGeo.dispose();

  // --- 7. Optional Tier 2 Upper Shelf & Secondary Reagent Vials ---
  if (tierCount === 2) {
    const t2DeckGeo = makeRecessedPanel(L.innerW + 0.012 * S, L.tier2DeckH, L.tier2D, 0.018 * S, 0.012 * S, 0.007 * S, { upAxis: '+y' });
    const t2Deck = markNamedPart(makeMesh('rack_tier2_deck', t2DeckGeo, matDarkMetal));
    t2Deck.position.set(0, L.tier2Y + L.tier2DeckH * 0.5, L.tier2Z);
    animGroup.add(t2Deck);
    t2DeckGeo.dispose();

    const t2MatGeo = makeRoundedBox(L.innerW - 0.028 * S, 0.007 * S, L.tier2D - 0.050 * S, 0.003 * S, 1, 2.2);
    const t2Mat = makeMesh('rack_tier2_liner', t2MatGeo, matRubber);
    t2Mat.position.set(0, L.tier2FloorY + 0.005 * S, L.tier2Z);
    animGroup.add(t2Mat);
    t2MatGeo.dispose();

    const t2RailZ = L.tier2Z + L.tier2D * 0.5 - 0.014 * S;
    const t2RailY = L.tier2Y + 0.068 * S;
    animGroup.add(makeStrutBetween('tier2_guard_rail', [-L.innerW * 0.5, t2RailY, t2RailZ], [L.innerW * 0.5, t2RailY, t2RailZ], 0.007 * S, matMetal, { embed: 0.012 * S }));
    animGroup.add(makeStrutBetween('tier2_guard_post_l', [-L.innerW * 0.22, L.tier2Y + 0.012 * S, t2RailZ], [-L.innerW * 0.22, t2RailY, t2RailZ], 0.006 * S, matMetal, { embed: 0.008 * S }));
    animGroup.add(makeStrutBetween('tier2_guard_post_r', [L.innerW * 0.22, L.tier2Y + 0.012 * S, t2RailZ], [L.innerW * 0.22, t2RailY, t2RailZ], 0.006 * S, matMetal, { embed: 0.008 * S }));

    const t2Count = L.bottleCount;
    const t2Span = L.innerW - 0.14 * S;
    const rBottleSmall = Math.min(0.042 * S, (t2Span / Math.max(t2Count, 1)) * 0.36);
    const t2Kinds = ['reagent_amber', 'round_flask', 'reagent_clear', 'erlenmeyer', 'reagent_amber'];

    for (let i = 0; i < t2Count; i++) {
      const bx = t2Count > 1 ? ((i / (t2Count - 1)) - 0.5) * t2Span : 0;
      const kind = t2Kinds[i % t2Kinds.length];
      const gMat = kind === 'reagent_amber' ? matAmberGlass : matGlass;
      const hVal = kind === 'erlenmeyer' ? 0.175 : 0.185;
      buildReagentBottle(`bottle_t2_${i + 1}`, kind, bx, L.tier2FloorY + 0.008 * S, L.tier2Z - 0.005 * S, rBottleSmall, hVal, liqPalette[(i + 1) % liqPalette.length], gMat);
    }
  }

  // --- 8. Standard Sockets & Analytical Colliders ---
  addSocket(
    'interior_socket',
    drawerOffset || animGroup,
    drawerOffset ? [0, 0.01 * S, 0] : [0, L.tier1FloorY + 0.02 * S, 0],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small', 'vfx_status'] }
  );
  addSocket('slot_1', animGroup, [-t1Span * 0.38, L.tier1FloorY + 0.01 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.tier1FloorY + 0.01 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [t1Span * 0.38, L.tier1FloorY + 0.01 * S, 0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.crownY, rearZ + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (drawerOffset) {
    addAutoCollider(drawerOffset, {
      name: 'col_sample_drawer',
      type: 'box',
      parentNode: drawerOffset,
      layer: 'mechanism'
    });
  }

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