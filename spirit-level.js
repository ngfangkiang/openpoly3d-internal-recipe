// Asset: spirit_level | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Box-Beam Spirit Level with 3 Optic Vials, Rotating 45° Angle Turret, Shock End-Caps & Laser Module

export const meta = {
  id: 'spirit_level',
  name: 'Precision Spirit Level',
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
    'interactive_mechanism',
    'precision_gauge',
    'customizable_colorway'
  ],
  sceneTags: ['tool', 'level', 'spirit_level', 'construction', 'workshop', 'crafting', 'gauge', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center bridge horizontal bubble vial chamber for status or calibration FX',
    top_stack: 'Top milled reference bridge for stacking small workshop tools or pickups',
    slot_1: 'Right-hand laser alignment emitter port for beam or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hi_vis_yellow',
      options: ['hi_vis_yellow', 'anodized_crimson', 'artisan_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasLaserAndHandles: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Contractor Box-Beam Level',
      values: {
        colorway: 'hi_vis_yellow',
        accentColor: '',
        beamLength: 0.88,
        hasLaserAndHandles: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Torpedo Pocket Level',
      values: {
        colorway: 'anodized_crimson',
        accentColor: '',
        beamLength: 0.68,
        hasLaserAndHandles: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Master Mason Laser Level',
      values: {
        colorway: 'artisan_brass',
        accentColor: '',
        beamLength: 1.12,
        hasLaserAndHandles: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Backlit Night Calibration',
      values: {
        colorway: 'anodized_crimson',
        accentColor: '#00E5FF',
        beamLength: 0.92,
        hasLaserAndHandles: true,
        openAmount: 0.5,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Clean Benchtop Beam',
      values: {
        colorway: 'artisan_brass',
        accentColor: '#FF9E2C',
        beamLength: 1.00,
        hasLaserAndHandles: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'carpenter_claw_hammer',
    'retractable_tape_measure',
    'heavy_steel_anvil',
    'wooden_workbench_vise'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hi_vis_yellow', 'anodized_crimson', 'artisan_brass'], 'hi_vis_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 0.68, 1.12, 0.88);
  const hasLaserAndHandles = options.hasLaserAndHandles !== undefined ? Boolean(options.hasLaserAndHandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    beamLength,
    hasLaserAndHandles,
    openAmount,
    nightMode,
    scale: scaleVal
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
    hi_vis_yellow: {
      body: '#E8B624',
      rubber: '#262B33',
      steel: '#B8C4D0',
      darkIron: '#3A414A',
      vialFluid: '#58E82C',
      laserGlow: '#FF3B6B'
    },
    anodized_crimson: {
      body: '#C93B4B',
      rubber: '#22262E',
      steel: '#C4D0DC',
      darkIron: '#333942',
      vialFluid: '#00E5FF',
      laserGlow: '#00E5FF'
    },
    artisan_brass: {
      body: '#7A4A28',
      rubber: '#2E251F',
      steel: '#D4A24C',
      darkIron: '#48382B',
      vialFluid: '#72F238',
      laserGlow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hi_vis_yellow;
  const vialHex = resolveHex(accentColor, pal.vialFluid);

  const S = scaleVal;
  const totalW = beamLength * S;
  const capW = 0.072 * S;
  const coreW = totalW - capW * 2;
  const beamH = 0.185 * S;
  const beamD = 0.088 * S;
  const soleH = 0.018 * S;
  const railH = 0.016 * S;
  const bodyCenterY = soleH + beamH * 0.5;
  const topY = soleH + beamH;
  const plumbX = -coreW * 0.30;
  const dialX = coreW * 0.30;
  const handleX = coreW * 0.145;
  const rVialTube = 0.022 * S;
  const rBubble = 0.013 * S;
  const rDialBezel = 0.052 * S;
  const bubbleMaxShift = 0.024 * S;

  const L = strictLayout({
    S,
    totalW,
    capW,
    coreW,
    beamH,
    beamD,
    soleH,
    railH,
    bodyCenterY,
    topY,
    plumbX,
    dialX,
    handleX,
    rVialTube,
    rBubble,
    rDialBezel,
    bubbleMaxShift,
    hasLaserAndHandles
  });

  const matBody = makeMat('mat_level_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'artisan_brass' ? 0.68 : 0.32,
    metalness: colorway === 'artisan_brass' ? 0.05 : 0.38,
    hdrMetalness: colorway === 'artisan_brass' ? 0.08 : 0.72,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_level_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_level_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_level_dark_iron', 'metal_hardware', {
    color: pal.darkIron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_level_glass', 'glass_clear', {
    color: '#E2F6FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matVialFluid = makeMat('mat_level_vial_fluid', 'emissive_core', {
    color: vialHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: vialHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: vialHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: vialHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_level_bubble', 'primary_surface', {
    color: '#FFFFFF',
    roughness: 0.10,
    metalness: 0.05,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.65 : 0.15,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.15,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hi_vis_yellow;
    const vHex = rHex(applied.accentColor, p.vialFluid);
    if (matByName.mat_level_body) matByName.mat_level_body.color.set(p.body);
    if (matByName.mat_level_rubber) matByName.mat_level_rubber.color.set(p.rubber);
    if (matByName.mat_level_steel) matByName.mat_level_steel.color.set(p.steel);
    if (matByName.mat_level_dark_iron) matByName.mat_level_dark_iron.color.set(p.darkIron);
    if (matByName.mat_level_vial_fluid) {
      matByName.mat_level_vial_fluid.color.set(vHex);
      setDayEmissive(matByName.mat_level_vial_fluid, vHex, 0.32);
      setNightEmissive(matByName.mat_level_vial_fluid, vHex, 1.45);
    }
  });

  // 1. Milled Precision Base Sole & Top Reference Rail (stepped widths to guarantee zero coplanar Z-fighting)
  const soleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW - 0.016 * S, L.soleH, L.beamD + 0.008 * S, 0.005 * S, 2, 2.5));
  const soleMesh = markNamedPart(makeMesh('level_milled_sole', soleGeo, matSteel));
  soleMesh.position.set(0, L.soleH * 0.5, 0);
  animGroup.add(soleMesh);
  soleGeo.dispose();

  // 2. Primary Box-Beam Extruded Chassis
  const beamGeo = makeRoundedBox(L.coreW, L.beamH, L.beamD, 0.016 * S, 3, roleProfile.smoothness);
  const beamMesh = markNamedPart(makeMesh('level_main_beam', beamGeo, matBody));
  beamMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  // 3. Top Milled Reference Rail (split left/right of the top center sight window)
  const sideRailW = L.coreW * 0.32;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideRailW, L.railH, L.beamD - 0.012 * S, 0.004 * S, 2, 2.5));
  for (const [sIdx, sx] of [[-1, -L.coreW * 0.31], [1, L.coreW * 0.31]]) {
    const rail = makeMesh(`level_top_rail_${sIdx < 0 ? 'l' : 'r'}`, sideRailGeo, matSteel);
    rail.position.set(sx, L.topY + L.railH * 0.5 - 0.003 * S, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  // 4. Shock-Absorbing Ribbed Rubber End-Caps (Left & Right) + Bottom Magnetic Inserts
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.beamH + L.soleH + 0.010 * S, L.beamD + 0.016 * S, 0.020 * S, 2, 2.4));
  const bumperRibGeo = makeRoundedBox(0.018 * S, L.beamH * 0.72, L.beamD + 0.026 * S, 0.006 * S, 2, 2.4);
  const magnetGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const capX = sx * (L.coreW * 0.5 + L.capW * 0.42);
    const capMesh = markNamedPart(makeMesh(`level_end_cap_${tag}`, endCapGeo, matRubber));
    capMesh.position.set(capX, (L.beamH + L.soleH) * 0.5 + 0.003 * S, 0);
    animGroup.add(capMesh);

    const ribMesh = makeMesh(`level_end_bumper_rib_${tag}`, bumperRibGeo, matDarkIron);
    ribMesh.position.set(capX + sx * (L.capW * 0.38), L.bodyCenterY, 0);
    animGroup.add(ribMesh);

    const magMesh = makeMesh(`level_base_magnet_${tag}`, magnetGeo, matDarkIron);
    magMesh.position.set(sx * (L.coreW * 0.36), 0.002 * S, 0);
    animGroup.add(magMesh);
  }
  endCapGeo.dispose();
  bumperRibGeo.dispose();
  magnetGeo.dispose();

  // 5. Center Bridge Recessed Cavity (Top + Front Sight Alcove) & Horizontal Spirit Vial
  const centerBridgeGeo = makeRecessedPanel(
    0.195 * S,
    0.072 * S,
    L.beamD + 0.012 * S,
    0.018 * S,
    0.032 * S,
    0.006 * S,
    { upAxis: '+y' }
  );
  const centerBridge = markNamedPart(makeMesh('level_center_vial_bridge', centerBridgeGeo, matDarkIron));
  centerBridge.position.set(0, L.topY - 0.024 * S, 0);
  animGroup.add(centerBridge);
  centerBridgeGeo.dispose();

  // Front & Back Sight Window Bezels for Center Horizontal Vial
  const sightFrameGeo = makeRecessedPanel(0.165 * S, 0.056 * S, 0.022 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const frontSightFrame = makeMesh('level_center_sight_front', sightFrameGeo, matSteel);
  frontSightFrame.position.set(0, L.topY - 0.032 * S, L.beamD * 0.5 + 0.004 * S);
  const backSightFrame = makeMesh('level_center_sight_back', sightFrameGeo, matSteel);
  backSightFrame.rotation.y = Math.PI;
  backSightFrame.position.set(0, L.topY - 0.032 * S, -L.beamD * 0.5 - 0.004 * S);
  animGroup.add(frontSightFrame, backSightFrame);
  sightFrameGeo.dispose();

  // Horizontal Spirit Vial (Opaque Emissive Inner Fluid Core + Outer Clear Acrylic Barrel + Calibration Rings)
  const hVialY = L.topY - 0.028 * S;
  const hFluidLen = 0.125 * S;
  const hFluidGeo = makeLatheProfile([
    [0, -hFluidLen * 0.5],
    [L.rVialTube * 0.78, -hFluidLen * 0.5],
    [L.rVialTube * 0.84, 0],
    [L.rVialTube * 0.78, hFluidLen * 0.5],
    [0, hFluidLen * 0.5]
  ], 16);
  const hFluidMesh = markNamedPart(makeMesh('level_horiz_vial_fluid', hFluidGeo, matVialFluid, false));
  hFluidMesh.rotation.z = -Math.PI * 0.5;
  hFluidMesh.position.set(0, hVialY, 0);
  animGroup.add(hFluidMesh);
  hFluidGeo.dispose();

  const hGlassGeo = makeLatheProfile([
    [0, -hFluidLen * 0.56],
    [L.rVialTube, -hFluidLen * 0.56],
    [L.rVialTube * 1.05, 0],
    [L.rVialTube, hFluidLen * 0.56],
    [0, hFluidLen * 0.56]
  ], 18);
  const hGlassMesh = makeMesh('level_horiz_vial_glass', hGlassGeo, matGlass, false);
  hGlassMesh.rotation.z = -Math.PI * 0.5;
  hGlassMesh.position.set(0, hVialY, 0);
  animGroup.add(hGlassMesh);
  hGlassGeo.dispose();

  // Calibration Hairline Rings on Horizontal Vial
  const calRingGeo = new THREE.TorusGeometry(L.rVialTube * 0.96, 0.0028 * S, 8, 16);
  for (const [rIdx, rx] of [[1, -0.022 * S], [2, 0.022 * S]]) {
    const calRing = makeMesh(`level_horiz_cal_ring_${rIdx}`, calRingGeo, matDarkIron);
    calRing.rotation.y = Math.PI * 0.5;
    calRing.position.set(rx, hVialY, 0);
    animGroup.add(calRing);
  }
  calRingGeo.dispose();

  // Prismatic Sliding Bubble inside Center Vial (`bubble_slide_pivot` — Zeroed Rest Pose)
  const bubblePivot = markNamedPart(mountPivotAtLocal('drawer_bubble_pivot', animGroup, [0, hVialY, 0], {
    role: 'bubble_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.bubbleMaxShift, L.bubbleMaxShift] },
    defaultOpenRatio: openAmount
  }));
  const bubbleOffset = makeOffsetGroup(bubblePivot, 'bubble_slide_offset', [0, 0, 0], [(openAmount - 0.5) * L.bubbleMaxShift * 1.2, 0, 0]);
  const bubbleGeo = makeRoundedBox(0.028 * S, L.rBubble * 1.65, L.rBubble * 1.65, L.rBubble * 0.72, 2, 2.8);
  const centerBubble = markNamedPart(makeMesh('level_horiz_bubble', bubbleGeo, matBubble, false));
  centerBubble.position.set(0, 0.004 * S, 0);
  bubbleOffset.add(centerBubble);

  // 6. Left Plumb (Vertical 90°) Vial Window & Recessed Bezel (Front + Back 4-View Symmetry)
  const plumbBezelGeo = makeRecessedPanel(0.078 * S, 0.118 * S, 0.022 * S, 0.014 * S, 0.015 * S, 0.005 * S, { upAxis: '+z' });
  const plumbBezelF = markNamedPart(makeMesh('level_plumb_bezel_front', plumbBezelGeo, matDarkIron));
  plumbBezelF.position.set(L.plumbX, L.bodyCenterY, L.beamD * 0.5 + 0.003 * S);
  const plumbBezelB = makeMesh('level_plumb_bezel_back', plumbBezelGeo, matDarkIron);
  plumbBezelB.rotation.y = Math.PI;
  plumbBezelB.position.set(L.plumbX, L.bodyCenterY, -L.beamD * 0.5 - 0.003 * S);
  animGroup.add(plumbBezelF, plumbBezelB);
  plumbBezelGeo.dispose();

  const vFluidLen = 0.076 * S;
  const vFluidGeo = makeLatheProfile([
    [0, -vFluidLen * 0.5],
    [L.rVialTube * 0.72, -vFluidLen * 0.5],
    [L.rVialTube * 0.78, 0],
    [L.rVialTube * 0.72, vFluidLen * 0.5],
    [0, vFluidLen * 0.5]
  ], 14);
  const plumbFluidF = makeMesh('level_plumb_vial_fluid', vFluidGeo, matVialFluid, false);
  plumbFluidF.position.set(L.plumbX, L.bodyCenterY, L.beamD * 0.5 + 0.002 * S);
  const plumbFluidB = makeMesh('level_plumb_vial_fluid_back', vFluidGeo, matVialFluid, false);
  plumbFluidB.position.set(L.plumbX, L.bodyCenterY, -L.beamD * 0.5 - 0.002 * S);
  animGroup.add(plumbFluidF, plumbFluidB);
  vFluidGeo.dispose();

  const plumbBubble = makeMesh('level_plumb_bubble', bubbleGeo, matBubble, false);
  plumbBubble.rotation.z = Math.PI * 0.5;
  plumbBubble.position.set(L.plumbX, L.bodyCenterY + 0.005 * S, L.beamD * 0.5 + 0.006 * S);
  animGroup.add(plumbBubble);

  // 7. Right Rotating 45° Angle Protractor Turret (`lid_pivot` / `lever_pivot` for hinge_mechanism contract)
  const dialBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDialBezel, 0],
    [L.rDialBezel, 0.016 * S],
    [L.rDialBezel * 0.82, 0.022 * S],
    [0, 0.022 * S]
  ], 20));
  const dialBezelF = markNamedPart(makeMesh('level_angle_turret_bezel_f', dialBezelGeo, matSteel));
  dialBezelF.rotation.x = Math.PI * 0.5;
  dialBezelF.position.set(L.dialX, L.bodyCenterY, L.beamD * 0.5 - 0.002 * S);
  const dialBezelB = makeMesh('level_angle_turret_bezel_b', dialBezelGeo, matSteel);
  dialBezelB.rotation.x = -Math.PI * 0.5;
  dialBezelB.position.set(L.dialX, L.bodyCenterY, -L.beamD * 0.5 + 0.002 * S);
  animGroup.add(dialBezelF, dialBezelB);
  dialBezelGeo.dispose();

  // Circular Protractor Degree Scale Decal on Turret Bezel (`clipCircle: true` + `shape: 'circle'`)
  const matDialDecal = makeCanvasDecal('mat_level_protractor_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.32, cy + Math.sin(a) * h * 0.32);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * h * 0.42);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('45°', cx, cy - w * 0.16, w * 0.5);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.20
  });
  mountSurfaceDecal(
    'level_protractor_scale_decal',
    dialBezelF,
    matDialDecal,
    [L.rDialBezel * 1.48, L.rDialBezel * 1.48],
    {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    }
  );

  // Articulated Turret Vial Carrier (`lever_pivot` — Zeroed Rest Pose, preview rotation in `lever_offset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.dialX, L.bodyCenterY, L.beamD * 0.5 + 0.022 * S], {
    role: 'turret_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 90] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_dial_offset', {
    rot: [0, 0, -Math.PI * 0.25 + openAmount * (Math.PI * 0.25)]
  });

  const turretCarrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.5));
  const turretCarrier = makeMesh('level_turret_vial_carrier', turretCarrierGeo, matDarkIron);
  turretCarrier.position.set(0, 0, 0.004 * S);
  leverOffset.add(turretCarrier);
  turretCarrierGeo.dispose();

  const diagVialGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.014 * S, 0.006 * S, 2, 2.6);
  const diagVial = makeMesh('level_turret_vial_fluid', diagVialGeo, matVialFluid, false);
  diagVial.position.set(0, 0, 0.010 * S);
  leverOffset.add(diagVial);
  diagVialGeo.dispose();
  bubbleGeo.dispose();

  // 8. Metric Ruler Scale & Spec Stencil Decal on Main Beam Front Face
  const matRulerDecal = makeCanvasDecal('mat_level_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 3;
    for (let i = 1; i < 16; i++) {
      const tx = (i / 16) * (w - 32) + 16;
      const tickH = i % 4 === 0 ? h * 0.42 : h * 0.24;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h - 8);
      ctx2d.lineTo(tx, h - 8 - tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO-LEVEL 0.5mm/m', w * 0.5, h * 0.42, w - 40);
  }, {
    width: 512,
    height: 96,
    roughness: 0.32,
    metalness: 0.18
  });

  mountSurfaceDecal(
    'level_front_ruler_decal',
    beamMesh,
    matRulerDecal,
    [0.24 * S, 0.038 * S],
    {
      face: '+z',
      offsetUV: [0, -L.beamH * 0.26],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    }
  );

  // 9. Domed Hex Fastener Studs (Front & Back 4-View Polish)
  const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [idx, sx] of [[1, -L.coreW * 0.43], [2, -L.coreW * 0.18], [3, L.coreW * 0.18], [4, L.coreW * 0.43]]) {
    const studF = makeMesh(`level_frame_rivet_f_${idx}`, studGeo, matSteel);
    studF.position.set(sx, L.soleH + L.beamH * 0.82, L.beamD * 0.5 + 0.003 * S);
    const studB = makeMesh(`level_frame_rivet_b_${idx}`, studGeo, matSteel);
    studB.position.set(sx, L.soleH + L.beamH * 0.82, -L.beamD * 0.5 - 0.003 * S);
    animGroup.add(studF, studB);
  }
  studGeo.dispose();

  // 10. Structure Knob (`hasLaserAndHandles`): Dual Ergonomic Grip Cutout Collars + Right-Side Laser Emitter Module
  if (L.hasLaserAndHandles) {
    const gripSlotGeo = makeRecessedPanel(
      0.115 * S,
      0.068 * S,
      0.024 * S,
      0.014 * S,
      0.016 * S,
      0.006 * S,
      { upAxis: '+z' }
    );
    for (const [gIdx, gx] of [[1, -L.handleX], [2, L.handleX]]) {
      const gripF = markNamedPart(makeMesh(`level_grip_recess_f_${gIdx}`, gripSlotGeo, matRubber));
      gripF.position.set(gx, L.bodyCenterY - 0.008 * S, L.beamD * 0.5 + 0.002 * S);
      const gripB = makeMesh(`level_grip_recess_b_${gIdx}`, gripSlotGeo, matRubber);
      gripB.rotation.y = Math.PI;
      gripB.position.set(gx, L.bodyCenterY - 0.008 * S, -L.beamD * 0.5 - 0.002 * S);
      animGroup.add(gripF, gripB);
    }
    gripSlotGeo.dispose();

    // Right-End Precision Laser Alignment Module & Emissive Aperture Lens
    const laserX = L.coreW * 0.5 + L.capW * 0.88;
    const laserBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.026 * S, 0.032 * S],
        [0.026 * S, 0.032 * S],
        [0.032 * S, 0],
        [0.026 * S, -0.032 * S],
        [-0.026 * S, -0.032 * S],
        [-0.032 * S, 0]
      ],
      0.028 * S,
      0.005 * S,
      { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }
    ));
    const laserHousing = markNamedPart(makeMesh('level_laser_emitter_housing', laserBezelGeo, matSteel));
    laserHousing.position.set(laserX, L.bodyCenterY, 0);
    animGroup.add(laserHousing);
    laserBezelGeo.dispose();

    const laserLensGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.014 * S, 0.014 * S],
      [0, 0.016 * S]
    ], 14);
    const laserLens = markNamedPart(makeMesh('level_laser_aperture_lens', laserLensGeo, matVialFluid, false));
    laserLens.rotation.z = -Math.PI * 0.5;
    laserLens.position.set(laserX + 0.012 * S, L.bodyCenterY, 0);
    animGroup.add(laserLens);
    laserLensGeo.dispose();

    const toggleSwitchGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    const toggleSwitch = makeMesh('level_laser_power_switch', toggleSwitchGeo, matBody);
    toggleSwitch.position.set(L.dialX, L.topY + 0.005 * S, 0);
    animGroup.add(toggleSwitch);
    toggleSwitchGeo.dispose();
  }

  // 11. Standard Hardware Interface Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, hVialY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topY + L.railH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.totalW * 0.5 + 0.024 * S, L.bodyCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_spirit_level_body',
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