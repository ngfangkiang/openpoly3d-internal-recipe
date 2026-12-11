// Asset: wooden_pantograph_arm | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Articulated hardwood scissor pantograph linkage with brass thumbnuts, bench plinth & gimbal head

export const meta = {
  id: 'wooden_pantograph_arm',
  name: 'Wooden Pantograph Arm',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_linkage', 'workbench_tool', 'customizable_colorway'],
  sceneTags: ['workshop', 'pantograph', 'wood', 'drafting', 'artisan', 'mechanism', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed front workbench tool tray for drafting nibs, chalk, or small pickups',
    slot_1: 'Front brass gimbal tool chuck for interchangeable stylus, lantern, or status VFX',
    top_stack: 'Top of the front gimbal housing for stacking small gauges or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'walnut_brass', 'ebony_clockwork']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bayCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasLampHead: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      label: 'Artisan Oak Pantograph Lamp',
      values: { colorway: 'artisan_oak', accentColor: '', bayCount: 2, hasLampHead: true, extendAmount: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Bay Scriber',
      values: { colorway: 'walnut_brass', accentColor: '', bayCount: 1, hasLampHead: false, extendAmount: 0.1, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand 3-Bay Workshop Arm',
      values: { colorway: 'artisan_oak', accentColor: '', bayCount: 3, hasLampHead: true, extendAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Clockwork Night Drafting Arm',
      values: { colorway: 'ebony_clockwork', accentColor: '#FF9E2C', bayCount: 3, hasLampHead: true, extendAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Walnut Drafting Stylus Arm',
      values: { colorway: 'walnut_brass', accentColor: '#00E5FF', bayCount: 2, hasLampHead: false, extendAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artisan_drafting_table',
    'brass_caliper_set',
    'workshop_tool_caddy',
    'wooden_bench_vise'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'walnut_brass', 'ebony_clockwork'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bayCount = clampInt(options.bayCount, 1, 3, 2);
  const hasLampHead = options.hasLampHead !== undefined ? Boolean(options.hasLampHead) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bayCount, hasLampHead, extendAmount, nightMode, scale: scaleVal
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
    artisan_oak:     { wood: '#9C6B3F', woodDark: '#6E4726', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    walnut_brass:    { wood: '#754B2B', woodDark: '#4D2F19', leather: '#472D1C', iron: '#353B45', brass: '#E0B25A', glow: '#FFB84D' },
    ebony_clockwork: { wood: '#4A3C35', woodDark: '#2F2622', leather: '#3B2820', iron: '#2A3038', brass: '#C99642', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.42 * S;
  const baseH = 0.095 * S;
  const baseD = 0.46 * S;
  const footH = 0.024 * S;
  const plinthTopY = footH + baseH;
  const anchorZ = -baseD * 0.24;
  const turretH = 0.14 * S;
  const turretY = plinthTopY + turretH;

  const barLen = 0.36 * S;
  const barWidth = 0.044 * S;
  const barThick = 0.018 * S;
  const xPlaneOffset = barThick * 0.5 + 0.005 * S;
  const theta = 0.42 + extendAmount * 0.74;
  const bayZ = barLen * Math.sin(theta);
  const halfY = 0.5 * barLen * Math.cos(theta);
  const railHalfH = 0.5 * barLen * Math.cos(0.40) + 0.036 * S;
  const railOffsetZ = 0.045 * S;
  const armMidY = turretY + railHalfH + 0.028 * S;
  const tipZ = bayCount * bayZ;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plinthTopY, anchorZ, turretH, turretY,
    barLen, barWidth, barThick, xPlaneOffset, theta, bayZ, halfY, railHalfH,
    railOffsetZ, armMidY, tipZ, bayCount
  });

  const matWood = makeMat('mat_wood_primary', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_leather_pad', 'secondary_trim', {
    color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather'
  });
  const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_filament_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wood_primary) matByName.mat_wood_primary.color.set(p.wood);
    if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.woodDark);
    if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
    if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_filament_core) {
      matByName.mat_filament_core.color.set(gHex);
      setDayEmissive(matByName.mat_filament_core, gHex, 0.22);
      setNightEmissive(matByName.mat_filament_core, gHex, 1.45);
    }
  });

  // 1. Weighted Artisan Bench Plinth & Recessed Tool Tray
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.94 });
  const plinthMesh = markNamedPart(makeMesh('pantograph_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, L.footH * 0.55], [0.028 * S, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], lodSeg(12, 8)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trayW = L.baseW * 0.72;
  const trayH = 0.028 * S;
  const trayD = L.baseD * 0.34;
  const trayZ = L.baseD * 0.24;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('bench_tool_tray', trayGeo, matWoodDark));
  trayMesh.position.set(0, L.plinthTopY + trayH * 0.35, trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const leatherPadGeo = makeRoundedBox(trayW - 0.052 * S, 0.008 * S, trayD - 0.052 * S, 0.003 * S, 1, 2.4);
  const leatherPad = makeMesh('tray_leather_mat', leatherPadGeo, matLeather);
  leatherPad.position.set(0, L.plinthTopY + 0.006 * S, trayZ);
  animGroup.add(leatherPad);
  leatherPadGeo.dispose();

  // Rear counterweight & cast-iron clamp block (back_34 detail)
  const clampBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.baseH * 0.82, 0.075 * S, 0.010 * S, 1, 2.5));
  const clampBlock = markNamedPart(makeMesh('rear_clamp_housing', clampBlockGeo, matIron));
  clampBlock.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.022 * S);
  animGroup.add(clampBlock);
  clampBlockGeo.dispose();

  const clampScrewGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.048 * S], [0.028 * S, 0.052 * S], [0.030 * S, 0.072 * S], [0.024 * S, 0.076 * S], [0, 0.076 * S]
  ], lodSeg(12, 8));
  const clampScrew = makeMesh('rear_clamp_thumbscrew', clampScrewGeo, matBrass);
  clampScrew.rotation.x = -Math.PI * 0.5;
  clampScrew.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.050 * S);
  animGroup.add(clampScrew);
  clampScrewGeo.dispose();

  // Front brass calibration nameplate decal
  const matPlaqueDecal = makeCanvasDecal('mat_pantograph_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B25A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D38E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RATIO 1:4 · NO.08', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('plinth_ratio_plaque', plinthMesh, matPlaqueDecal, [0.18 * S, 0.045 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side Locking Tension Lever (lever_pivot - Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.baseW * 0.5 - 0.012 * S, L.footH + L.baseH * 0.52, L.anchorZ], {
    role: 'clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [-0.28, 0, 0] });
  const leverHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [0.026 * S, -0.012 * S], [0.026 * S, 0.024 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]
  ], lodSeg(12, 8)));
  const leverHub = makeMesh('lever_brass_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverStemGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.011 * S, 0.11 * S], [0.022 * S, 0.135 * S], [0.022 * S, 0.175 * S], [0.012 * S, 0.190 * S], [0, 0.192 * S]
  ], lodSeg(12, 8));
  const leverStem = makeMesh('lever_wood_handle', leverStemGeo, matWoodDark);
  leverStem.position.set(0.022 * S, 0, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  // 2. Brass Anchor Column & Turret Yaw Pivot
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [0.095 * S, -0.010 * S], [0.092 * S, 0.018 * S], [0.068 * S, 0.032 * S],
    [0.052 * S, L.turretH * 0.65], [0.062 * S, L.turretH * 0.85], [0.056 * S, L.turretH + 0.008 * S], [0, L.turretH + 0.008 * S]
  ], lodSeg(16, 10)));
  const turretBase = markNamedPart(makeMesh('anchor_turret_pedestal', flangeGeo, matIron));
  turretBase.position.set(0, L.plinthTopY, L.anchorZ);
  animGroup.add(turretBase);
  flangeGeo.dispose();

  const flangeBoltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const bolt = makeMesh(`flange_bolt_${i + 1}`, flangeBoltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * 0.078 * S, L.plinthTopY + 0.020 * S, L.anchorZ + Math.sin(ang) * 0.078 * S);
    animGroup.add(bolt);
  }
  flangeBoltGeo.dispose();

  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, L.anchorZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 85] }
  }));

  const turretCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [0.064 * S, -0.012 * S], [0.064 * S, 0.024 * S], [0.054 * S, 0.034 * S], [0, 0.034 * S]
  ], lodSeg(16, 10)));
  const turretCap = makeMesh('turret_swivel_cap', turretCapGeo, matBrass);
  turretYawPivot.add(turretCap);
  turretCapGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_turret_protractor', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B2218';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0B25A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.25, metalness: 0.30 });
  mountSurfaceDecal('turret_protractor_dial', turretCap, matDialDecal, [0.088 * S, 0.088 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: turretYawPivot
  });

  // 3. Articulated Pantograph Scissor Linkage (arm_hinge_pivot)
  const armHingePivot = markNamedPart(mountPivotAtLocal('arm_hinge_pivot', turretYawPivot, [0, L.armMidY - L.turretY, L.railOffsetZ], {
    role: 'arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const armOffset = makeOffsetGroup(armHingePivot, 'arm_linkage_offset', { rot: [0, 0, 0] });

  // Rear Vertical Guide Rail & Twin Bridge Struts into Turret
  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.railHalfH * 2 + 0.032 * S, 0.032 * S, 0.007 * S, 1, 2.6));
  const rearRail = markNamedPart(makeMesh('rear_guide_rail', rearRailGeo, matIron));
  rearRail.position.set(0, 0, 0);
  armOffset.add(rearRail);
  rearRailGeo.dispose();

  makeStrutBetween('turret_rail_brace_l', [0.024 * S, -(L.armMidY - L.turretY) + 0.006 * S, -L.railOffsetZ + 0.010 * S], [0.012 * S, -L.railHalfH + 0.025 * S, 0], 0.014 * S, matBrass, { embed: 0.014 * S, parent: armOffset });
  makeStrutBetween('turret_rail_brace_r', [-0.024 * S, -(L.armMidY - L.turretY) + 0.006 * S, -L.railOffsetZ + 0.010 * S], [-0.012 * S, -L.railHalfH + 0.025 * S, 0], 0.014 * S, matBrass, { embed: 0.014 * S, parent: armOffset });

  // Rear sliding & fixed brass collars
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.046 * S, 0.008 * S, 1, 2.5));
  const rearCollarBot = makeMesh('rear_clevis_bot', collarGeo, matBrass);
  rearCollarBot.position.set(0, -L.halfY, 0);
  armOffset.add(rearCollarBot);
  const rearCollarTop = makeMesh('rear_clevis_top', collarGeo, matBrass);
  rearCollarTop.position.set(0, L.halfY, 0);
  armOffset.add(rearCollarTop);

  // Scissor Wooden Slats & Knurled Brass Pivot Bolts
  const slatTotalLen = L.barLen + L.barWidth * 0.92;
  const slatHalfL = slatTotalLen * 0.5;
  const slatHalfW = L.barWidth * 0.5;
  const slatPts = [
    [-slatHalfL + slatHalfW, slatHalfW],
    [slatHalfL - slatHalfW, slatHalfW],
    [slatHalfL, slatHalfW * 0.45],
    [slatHalfL, -slatHalfW * 0.45],
    [slatHalfL - slatHalfW, -slatHalfW],
    [-slatHalfL + slatHalfW, -slatHalfW],
    [-slatHalfL, -slatHalfW * 0.45],
    [-slatHalfL, slatHalfW * 0.45]
  ];
  const slatGeo = makeBeveledExtrude(slatPts, L.barThick, 0.0038 * S, {
    axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 3, bevelSegments: 2
  });

  const pinSpanHalf = L.xPlaneOffset + L.barThick * 0.5 + 0.014 * S;
  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -pinSpanHalf], [0.016 * S, -pinSpanHalf], [0.018 * S, -pinSpanHalf + 0.008 * S],
    [0.010 * S, -pinSpanHalf + 0.012 * S], [0.010 * S, pinSpanHalf - 0.012 * S],
    [0.018 * S, pinSpanHalf - 0.008 * S], [0.016 * S, pinSpanHalf], [0, pinSpanHalf]
  ], lodSeg(12, 8)));

  const washerGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.008 * S, 10);
  const slatPitchAng = Math.atan2(2 * L.halfY, L.bayZ);

  for (let i = 0; i < L.bayCount; i++) {
    const zStart = i * L.bayZ;
    const zMid = zStart + L.bayZ * 0.5;

    // Bar A (+X plane): bottom-rear to top-front
    const barA = makeMesh(`pantograph_slat_${i + 1}_a`, slatGeo, matWood);
    barA.position.set(L.xPlaneOffset, 0, zMid);
    barA.rotation.x = -slatPitchAng;
    armOffset.add(barA);

    // Bar B (-X plane): top-rear to bottom-front
    const barB = makeMesh(`pantograph_slat_${i + 1}_b`, slatGeo, matWoodDark);
    barB.position.set(-L.xPlaneOffset, 0, zMid);
    barB.rotation.x = slatPitchAng;
    armOffset.add(barB);

    // Center X-intersection brass pivot bolt + spacer washer
    const midPin = makeMesh(`pantograph_mid_pin_${i + 1}`, pinGeo, matBrass);
    midPin.rotation.z = -Math.PI * 0.5;
    midPin.position.set(0, 0, zMid);
    armOffset.add(midPin);

    const midWasher = makeMesh(`pantograph_mid_washer_${i + 1}`, washerGeo, matIron);
    midWasher.rotation.z = Math.PI * 0.5;
    midWasher.position.set(0, 0, zMid);
    armOffset.add(midWasher);

    // Vertex pins at start (rear) and between bays
    const topPin = makeMesh(`pantograph_top_pin_${i + 1}`, pinGeo, matBrass);
    topPin.rotation.z = -Math.PI * 0.5;
    topPin.position.set(0, L.halfY, zStart);
    armOffset.add(topPin);

    const botPin = makeMesh(`pantograph_bot_pin_${i + 1}`, pinGeo, matBrass);
    botPin.rotation.z = -Math.PI * 0.5;
    botPin.position.set(0, -L.halfY, zStart);
    armOffset.add(botPin);
  }

  // Final front-tip vertex pins
  const tipTopPin = makeMesh('pantograph_tip_pin_top', pinGeo, matBrass);
  tipTopPin.rotation.z = -Math.PI * 0.5;
  tipTopPin.position.set(0, L.halfY, L.tipZ);
  armOffset.add(tipTopPin);

  const tipBotPin = makeMesh('pantograph_tip_pin_bot', pinGeo, matBrass);
  tipBotPin.rotation.z = -Math.PI * 0.5;
  tipBotPin.position.set(0, -L.halfY, L.tipZ);
  armOffset.add(tipBotPin);

  slatGeo.dispose();
  pinGeo.dispose();
  washerGeo.dispose();

  // Front Vertical Yoke Rail connecting front top & bottom pins
  const frontRailH = Math.max(2 * L.halfY + 0.055 * S, 0.14 * S);
  const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, frontRailH, 0.030 * S, 0.006 * S, 1, 2.5));
  const frontRail = markNamedPart(makeMesh('front_yoke_rail', frontRailGeo, matIron));
  frontRail.position.set(0, 0, L.tipZ);
  armOffset.add(frontRail);
  frontRailGeo.dispose();

  const frontCollarBot = makeMesh('front_clevis_bot', collarGeo, matBrass);
  frontCollarBot.position.set(0, -L.halfY, L.tipZ);
  armOffset.add(frontCollarBot);
  const frontCollarTop = makeMesh('front_clevis_top', collarGeo, matBrass);
  frontCollarTop.position.set(0, L.halfY, L.tipZ);
  armOffset.add(frontCollarTop);
  collarGeo.dispose();

  // 4. Articulated Front Gimbal Head (head_pivot - Zeroed Rest Pose)
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', armOffset, [0, 0, L.tipZ + 0.022 * S], {
    role: 'tool_head_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 45] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_gimbal_offset', { rot: [0.18, 0, 0] });

  const gimbalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.042 * S, 0.088 * S, 0.008 * S, 1, 2.5));
  const gimbalArm = markNamedPart(makeMesh('head_gimbal_yoke', gimbalArmGeo, matBrass));
  gimbalArm.position.set(0, 0, 0.038 * S);
  headOffset.add(gimbalArm);
  gimbalArmGeo.dispose();

  if (hasLampHead) {
    // Artisan Brass Inspection Lamp / Magnifier Head
    const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.095 * S], [0.032 * S, 0.095 * S], [0.044 * S, 0.068 * S], [0.088 * S, 0.018 * S],
      [0.098 * S, 0], [0.086 * S, 0], [0.076 * S, 0.016 * S], [0.036 * S, 0.062 * S], [0, 0.066 * S]
    ], lodSeg(18, 12)));
    const lampShade = markNamedPart(makeMesh('artisan_lamp_shade', shadeGeo, matIron));
    lampShade.position.set(0, -0.028 * S, 0.082 * S);
    headOffset.add(lampShade);
    shadeGeo.dispose();

    const brassRimGeo = new THREE.TorusGeometry(0.092 * S, 0.008 * S, 8, lodSeg(18, 12));
    const brassRim = makeMesh('lamp_brass_bezel', brassRimGeo, matBrass);
    brassRim.rotation.x = Math.PI * 0.5;
    brassRim.position.set(0, -0.028 * S, 0.082 * S);
    headOffset.add(brassRim);
    brassRimGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.032 * S, 12, 10);
    const bulbCore = markNamedPart(makeMesh('lamp_filament_bulb', bulbGeo, matGlow, false));
    bulbCore.position.set(0, 0.006 * S, 0.082 * S);
    headOffset.add(bulbCore);
    bulbGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.078 * S, 14, 10);
    lensGeo.scale(1, 0.24, 1);
    const lensMesh = makeMesh('lamp_magnifier_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, -0.024 * S, 0.082 * S);
    headOffset.add(lensMesh);
    lensGeo.dispose();

    const topFinialGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.016 * S, 0.024 * S], [0.020 * S, 0.036 * S], [0, 0.044 * S]
    ], lodSeg(12, 8));
    const topFinial = makeMesh('lamp_top_finial', topFinialGeo, matBrass);
    topFinial.position.set(0, 0.065 * S, 0.082 * S);
    headOffset.add(topFinial);
    topFinialGeo.dispose();
  } else {
    // Precision Brass Drafting Stylus & Compass Scriber Chuck
    const chuckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.115 * S], [0.005 * S, -0.085 * S], [0.018 * S, -0.045 * S],
      [0.026 * S, -0.020 * S], [0.026 * S, 0.062 * S], [0.018 * S, 0.074 * S], [0, 0.074 * S]
    ], lodSeg(14, 10)));
    const stylusChuck = markNamedPart(makeMesh('drafting_stylus_chuck', chuckGeo, matBrass));
    stylusChuck.position.set(0, -0.012 * S, 0.076 * S);
    headOffset.add(stylusChuck);
    chuckGeo.dispose();

    const gripSleeveGeo = makeRoundedBox(0.040 * S, 0.068 * S, 0.040 * S, 0.014 * S, 1, 2.4);
    const gripSleeve = makeMesh('stylus_wood_grip', gripSleeveGeo, matWood);
    gripSleeve.position.set(0, 0.018 * S, 0.076 * S);
    headOffset.add(gripSleeve);
    gripSleeveGeo.dispose();

    const nibGlowGeo = new THREE.OctahedronGeometry(0.014 * S, 0);
    const nibGlow = makeMesh('stylus_indicator_gem', nibGlowGeo, matGlow, false);
    nibGlow.position.set(0, 0.072 * S, 0.076 * S);
    headOffset.add(nibGlow);
    nibGlowGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.014 * S, trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', headOffset, [0, hasLampHead ? -0.036 * S : -0.125 * S, 0.082 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', headOffset, [0, hasLampHead ? 0.112 * S : 0.088 * S, 0.082 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, turretBase, clampBlock], {
    name: 'col_pantograph_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(armOffset, {
    name: 'col_pantograph_arm',
    type: 'box',
    parentNode: armOffset,
    layer: 'mechanism'
  });
  addAutoCollider(headOffset, {
    name: 'col_pantograph_head',
    type: 'box',
    parentNode: headOffset,
    layer: 'mechanism'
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