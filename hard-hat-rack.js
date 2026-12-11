// Asset: hard_hat_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Industrial freestanding PPE hard hat rack with curved J-hooks, sculpted hard hats, recessed gear tray, safety signage, and status beacon.
export const meta = {
  id: 'hard_hat_rack',
  name: 'Industrial Hard Hat Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equipment_rack', 'safety_signage', 'customizable_colorway'],
  sceneTags: ['construction', 'workshop', 'industrial', 'safety', 'ppe', 'hard_hat', 'rack', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Upper-left J-hook peg for hanging a hard hat or safety helmet',
    slot_2: 'Upper-center J-hook peg for hanging a hard hat or safety helmet',
    slot_3: 'Upper-right J-hook peg for hanging a hard hat or safety helmet',
    slot_4: 'Lower-left J-hook peg for hanging a hard hat or safety helmet',
    slot_5: 'Lower-center J-hook peg for hanging a hard hat or safety helmet',
    slot_6: 'Lower-right J-hook peg for hanging a hard hat or safety helmet',
    top_stack: 'Lower recessed PPE gear tray for safety vests, goggles, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'site_yellow',
      options: ['site_yellow', 'industrial_slate', 'fire_rescue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.55,
      step: 0.15
    },
    hatCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 1
    },
    hasSafetySign: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Site Safety Station',
      values: { colorway: 'site_yellow', accentColor: '', rackWidth: 1.25, hatCount: 4, hasSafetySign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Workshop Rack',
      values: { colorway: 'industrial_slate', accentColor: '', rackWidth: 0.95, hatCount: 2, hasSafetySign: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full Crew PPE Rack',
      values: { colorway: 'site_yellow', accentColor: '', rackWidth: 1.55, hatCount: 6, hasSafetySign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Beacon Rack',
      values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', rackWidth: 1.25, hatCount: 5, hasSafetySign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Rescue Frame',
      values: { colorway: 'fire_rescue', accentColor: '#FF3B6B', rackWidth: 1.40, hatCount: 0, hasSafetySign: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'safety_cone_stack',
    'industrial_tool_chest',
    'high_vis_vest_stand',
    'site_hazard_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeHelmetShell, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['site_yellow', 'industrial_slate', 'fire_rescue'], 'site_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.95, 1.55, 1.25);
  const hatCount = clampInt(options.hatCount, 0, 6, 4);
  const hasSafetySign = options.hasSafetySign !== undefined ? Boolean(options.hasSafetySign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hatCount, hasSafetySign, nightMode, scale: scaleVal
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
    site_yellow: {
      frame: '#3A414A',
      panel: '#4C5562',
      steel: '#B8C4D0',
      rubber: '#262A30',
      hatA: '#F2B824',
      hatB: '#E86A24',
      hatC: '#EEF3F7',
      vest: '#C8E62E',
      wood: '#9C6B3F',
      beacon: '#FF9E2C'
    },
    industrial_slate: {
      frame: '#2E3540',
      panel: '#424B58',
      steel: '#A8B6C4',
      rubber: '#1F2329',
      hatA: '#2F6FD6',
      hatB: '#F2B824',
      hatC: '#E5ECF2',
      vest: '#FF8C24',
      wood: '#855A35',
      beacon: '#00E5FF'
    },
    fire_rescue: {
      frame: '#A82E38',
      panel: '#3D444E',
      steel: '#C2CCD6',
      rubber: '#23272D',
      hatA: '#D93B3B',
      hatB: '#F5C42E',
      hatC: '#F0F4F8',
      vest: '#D9F02B',
      wood: '#8F6038',
      beacon: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.site_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackH = 1.58 * S;
  const footH = 0.026 * S;
  const skidH = 0.056 * S;
  const skidW = 0.088 * S;
  const skidD = 0.54 * S;
  const postW = 0.062 * S;
  const postD = 0.062 * S;
  const postX = rackW * 0.5 - postW * 0.5 - 0.012 * S;
  const postZ = -0.06 * S;
  const innerW = postX * 2 - postW;
  const baseTopY = footH + skidH;
  const topY = baseTopY + rackH;
  const trayY = baseTopY + 0.16 * S;
  const trayH = 0.078 * S;
  const trayD = 0.34 * S;
  const trayZ = 0.05 * S;
  const panelH = 0.88 * S;
  const panelD = 0.044 * S;
  const panelY = baseTopY + 0.96 * S;
  const barUpperY = baseTopY + 1.24 * S;
  const barLowerY = baseTopY + 0.74 * S;
  const barH = 0.054 * S;
  const barD = 0.042 * S;
  const barZ = postZ + postD * 0.5 + barD * 0.35;
  const hookSpanX = Math.max(0.24 * S, (innerW - 0.24 * S) * 0.5);
  const hatSize = 0.195 * S;
  const signW = rackW * 0.84;
  const signH = 0.26 * S;
  const signD = 0.048 * S;
  const signY = topY + 0.17 * S;

  const L = strictLayout({
    S, rackW, rackH, footH, skidH, skidW, skidD,
    postW, postD, postX, postZ, innerW, baseTopY, topY,
    trayY, trayH, trayD, trayZ, panelH, panelD, panelY,
    barUpperY, barLowerY, barH, barD, barZ, hookSpanX,
    hatSize, signW, signH, signD, signY
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPanel = makeMat('mat_rack_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.72,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHatA = makeMat('mat_hat_primary', 'primary_surface', {
    color: pal.hatA, roughness: 0.20, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.16
  });
  const matHatB = makeMat('mat_hat_secondary', 'secondary_trim', {
    color: pal.hatB, roughness: 0.22, metalness: 0.04, clearcoat: 0.50, clearcoatRoughness: 0.18
  });
  const matHatC = makeMat('mat_hat_supervisor', 'secondary_trim', {
    color: pal.hatC, roughness: 0.18, metalness: 0.04, clearcoat: 0.60, clearcoatRoughness: 0.14
  });
  const matVest = makeMat('mat_safety_vest', 'cloth_accent', {
    color: pal.vest, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_clipboard_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matGoggles = makeMat('mat_goggles_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matBeacon = makeMat('mat_beacon_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.site_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_panel) matByName.mat_rack_panel.color.set(p.panel);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_hat_primary) matByName.mat_hat_primary.color.set(p.hatA);
    if (matByName.mat_hat_secondary) matByName.mat_hat_secondary.color.set(p.hatB);
    if (matByName.mat_hat_supervisor) matByName.mat_hat_supervisor.color.set(p.hatC);
    if (matByName.mat_safety_vest) matByName.mat_safety_vest.color.set(p.vest);
    if (matByName.mat_clipboard_wood) matByName.mat_clipboard_wood.color.set(p.wood);
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_lens, bHex, 0.20);
      setNightEmissive(matByName.mat_beacon_lens, bHex, 1.55);
    }
  });

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, smoothVal));
  const footGeo = makeRoundedBox(L.skidW + 0.014 * S, L.footH + 0.006 * S, 0.095 * S, 0.008 * S, 1, 2.4);
  const bumperGeo = makeRoundedBox(L.skidW + 0.010 * S, L.skidH * 0.72, 0.028 * S, 0.007 * S, 1, 2.4);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rackH + 0.02 * S, L.postD, 0.012 * S, 2, smoothVal));
  const postCapGeo = makeRoundedBox(L.postW + 0.010 * S, 0.020 * S, L.postD + 0.010 * S, 0.006 * S, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(px, L.footH + L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`rack_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(px, (L.footH + 0.006 * S) * 0.5, sz * (L.skidD * 0.5 - 0.055 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`rack_bumper_${tag}_${fTag}`, bumperGeo, matRubber);
      bumper.position.set(px, L.footH + L.skidH * 0.5, sz * (L.skidD * 0.5 + 0.006 * S));
      animGroup.add(bumper);
    }

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.baseTopY + L.rackH * 0.5 - 0.008 * S, L.postZ);
    animGroup.add(post);

    const postCap = makeMesh(`rack_post_cap_${tag}`, postCapGeo, matRubber);
    postCap.position.set(px, L.topY + 0.006 * S, L.postZ);
    animGroup.add(postCap);

    makeStrutBetween(
      `rack_gusset_rear_${tag}`,
      [px, L.baseTopY - 0.006 * S, -L.skidD * 0.42],
      [px, L.baseTopY + 0.44 * S, L.postZ],
      0.018 * S,
      matFrame,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      `rack_gusset_front_${tag}`,
      [px, L.baseTopY - 0.006 * S, L.skidD * 0.40],
      [px, L.baseTopY + 0.28 * S, L.postZ],
      0.016 * S,
      matFrame,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }
  skidGeo.dispose(); footGeo.dispose(); bumperGeo.dispose(); postGeo.dispose(); postCapGeo.dispose();

  const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.03 * S, 0.044 * S, 0.044 * S, 0.009 * S, 1, smoothVal));
  const rearTie = makeMesh('rack_base_tie_rear', tieBarGeo, matFrame);
  rearTie.position.set(0, L.footH + L.skidH * 0.5, -L.skidD * 0.34);
  animGroup.add(rearTie);

  const topTie = markNamedPart(makeMesh('rack_top_crossbar', tieBarGeo, matFrame));
  topTie.position.set(0, L.topY - 0.032 * S, L.postZ);
  animGroup.add(topTie);
  tieBarGeo.dispose();

  const trayGeo = makeRecessedPanel(L.innerW + 0.02 * S, L.trayH, L.trayD, 0.026 * S, L.trayH * 0.64, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_gear_tray', trayGeo, matPanel));
  trayMesh.position.set(0, L.trayY, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hazard_kickplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2026';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x - 14, h);
      ctx2d.lineTo(x - 36, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1D2026';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(2, 2, w - 4, h - 4);
  }, { width: 512, height: 64, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('rack_tray_hazard_strip', trayMesh, matHazardDecal, [L.innerW * 0.90, L.trayH * 0.66], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const trayFloorY = L.trayY + L.trayH * 0.5 - L.trayH * 0.64;
  const vestGeo = makeRoundedBox(0.24 * S, 0.042 * S, 0.20 * S, 0.014 * S, 2, 2.2);
  const vestMesh = markNamedPart(makeMesh('tray_folded_vest', vestGeo, matVest));
  vestMesh.position.set(-L.innerW * 0.24, trayFloorY + 0.018 * S, L.trayZ + 0.01 * S);
  vestMesh.rotation.y = 0.09;
  animGroup.add(vestMesh);
  vestGeo.dispose();

  const stripeGeo = makeRoundedBox(0.246 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.4);
  const vestStripe = makeMesh('tray_vest_reflective_band', stripeGeo, matSteel);
  vestStripe.position.set(-L.innerW * 0.24, trayFloorY + 0.036 * S, L.trayZ + 0.01 * S);
  vestStripe.rotation.y = 0.09;
  animGroup.add(vestStripe);
  stripeGeo.dispose();

  const goggleFrameGeo = makeRoundedBox(0.155 * S, 0.056 * S, 0.068 * S, 0.016 * S, 2, 2.4);
  const goggleFrame = markNamedPart(makeMesh('tray_safety_goggles', goggleFrameGeo, matRubber));
  goggleFrame.position.set(L.innerW * 0.22, trayFloorY + 0.025 * S, L.trayZ + 0.02 * S);
  goggleFrame.rotation.y = -0.22;
  animGroup.add(goggleFrame);
  goggleFrameGeo.dispose();

  const goggleLensGeo = makeRoundedBox(0.132 * S, 0.038 * S, 0.016 * S, 0.008 * S, 1, 2.2);
  const goggleLens = makeMesh('tray_goggles_lens', goggleLensGeo, matGoggles, false);
  goggleLens.position.set(L.innerW * 0.22 - Math.sin(-0.22) * 0.032 * S, trayFloorY + 0.025 * S, L.trayZ + 0.02 * S + Math.cos(-0.22) * 0.032 * S);
  goggleLens.rotation.y = -0.22;
  animGroup.add(goggleLens);
  goggleLensGeo.dispose();

  const backPanelGeo = makeRecessedPanel(L.innerW + 0.016 * S, L.panelH, L.panelD, 0.038 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const backPanel = markNamedPart(makeMesh('rack_back_panel', backPanelGeo, matPanel));
  backPanel.position.set(0, L.panelY, L.postZ - 0.008 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.02 * S, 0.038 * S, 0.024 * S, 0.006 * S, 1, smoothVal));
  for (const [rIdx, ry] of [L.barLowerY, L.barUpperY].entries()) {
    const rib = makeMesh(`rack_rear_rib_${rIdx + 1}`, rearRibGeo, matFrame);
    rib.position.set(0, ry, L.postZ - L.panelD * 0.5 - 0.016 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const hookBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.028 * S, L.barH, L.barD, 0.009 * S, 2, smoothVal));
  const barUpper = markNamedPart(makeMesh('rack_hook_bar_upper', hookBarGeo, matFrame));
  barUpper.position.set(0, L.barUpperY, L.barZ);
  animGroup.add(barUpper);

  const barLower = markNamedPart(makeMesh('rack_hook_bar_lower', hookBarGeo, matFrame));
  barLower.position.set(0, L.barLowerY, L.barZ);
  animGroup.add(barLower);
  hookBarGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const hookCurvePts = [
    [0, 0, -0.008 * S],
    [0, -0.010 * S, 0.048 * S],
    [0, -0.004 * S, 0.105 * S],
    [0, 0.022 * S, 0.140 * S],
    [0, 0.056 * S, 0.146 * S]
  ];
  const hookGeo = makeTaperedTube(hookCurvePts, [0.010 * S, 0.009 * S, 0.0085 * S, 0.008 * S, 0.0075 * S], 12, 8, {
    profile: 'round', capEnds: true
  });
  const tipCapGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);

  const hatGeo = makeHelmetShell(L.hatSize, {
    style: 'hard_hat',
    expand: 0.028 * S,
    crownExpand: 0.036 * S,
    sideExpand: 0.024 * S,
    backExpand: 0.024 * S,
    wallThick: 0.011 * S,
    brimWidth: 0.036 * S,
    crownRidge: 0.020 * S,
    bottomCutRatio: -0.08,
    segA: 22,
    segR: 10
  });
  const hatBadgeGeo = makeRoundedBox(0.048 * S, 0.034 * S, 0.010 * S, 0.004 * S, 1, 2.4);

  const hookSlots = [
    { idx: 1, x: -L.hookSpanX, y: L.barUpperY, mat: matHatA },
    { idx: 2, x: 0, y: L.barUpperY, mat: matHatC },
    { idx: 3, x: L.hookSpanX, y: L.barUpperY, mat: matHatB },
    { idx: 4, x: -L.hookSpanX, y: L.barLowerY, mat: matHatB },
    { idx: 5, x: 0, y: L.barLowerY, mat: matHatA },
    { idx: 6, x: L.hookSpanX, y: L.barLowerY, mat: matHatC }
  ];

  const barFrontZ = L.barZ + L.barD * 0.5;
  for (const slot of hookSlots) {
    const plate = makeMesh(`hook_plate_${slot.idx}`, plateGeo, matSteel);
    plate.position.set(slot.x, slot.y, barFrontZ + 0.005 * S);
    animGroup.add(plate);

    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`hook_bolt_${slot.idx}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(slot.x, slot.y + sy * 0.028 * S, barFrontZ + 0.012 * S);
      animGroup.add(bolt);
    }

    const hook = markNamedPart(makeMesh(`hat_hook_${slot.idx}`, hookGeo, matSteel));
    hook.position.set(slot.x, slot.y - 0.006 * S, barFrontZ + 0.006 * S);
    animGroup.add(hook);

    const tipCap = makeMesh(`hook_tip_${slot.idx}`, tipCapGeo, matRubber);
    tipCap.position.set(slot.x, slot.y + 0.050 * S, barFrontZ + 0.152 * S);
    animGroup.add(tipCap);

    addSocket(`slot_${slot.idx}`, animGroup, [slot.x, slot.y + 0.052 * S, barFrontZ + 0.152 * S], [0.68, 0, 0], {
      accepts: ['hat', 'helmet']
    });

    if (slot.idx <= hatCount) {
      const yawJitter = (rand() - 0.5) * 0.10;
      const rollJitter = (rand() - 0.5) * 0.06;
      const hatMesh = markNamedPart(makeMesh(`hard_hat_${slot.idx}`, hatGeo, slot.mat));
      hatMesh.position.set(slot.x, slot.y - 0.008 * S, barFrontZ + 0.126 * S);
      hatMesh.rotation.set(0.74, yawJitter, rollJitter);
      animGroup.add(hatMesh);

      const badge = makeMesh(`hard_hat_badge_${slot.idx}`, hatBadgeGeo, matSteel);
      badge.position.set(slot.x, slot.y + 0.042 * S, barFrontZ + 0.214 * S);
      badge.rotation.set(0.74, yawJitter, rollJitter);
      animGroup.add(badge);
    }
  }
  plateGeo.dispose(); hookGeo.dispose(); tipCapGeo.dispose(); hatGeo.dispose(); hatBadgeGeo.dispose();

  const clipBoardGeo = makeRoundedBox(0.018 * S, 0.28 * S, 0.20 * S, 0.005 * S, 1, 2.4);
  const clipBoard = markNamedPart(makeMesh('side_inspection_clipboard', clipBoardGeo, matWood));
  clipBoard.position.set(-L.postX - L.postW * 0.5 - 0.014 * S, L.barLowerY + 0.18 * S, L.postZ);
  clipBoard.rotation.x = 0.04;
  animGroup.add(clipBoard);
  clipBoardGeo.dispose();

  const clipMetalGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.085 * S, 0.005 * S, 1, 2.4);
  const clipMetal = makeMesh('side_clipboard_clip', clipMetalGeo, matSteel);
  clipMetal.position.set(-L.postX - L.postW * 0.5 - 0.018 * S, L.barLowerY + 0.305 * S, L.postZ);
  animGroup.add(clipMetal);
  clipMetalGeo.dispose();

  const matChecklistDecal = makeCanvasDecal('mat_checklist_sheet', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A313C';
    ctx2d.fillRect(10, 14, w - 20, 20);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PPE CHECKLIST', w * 0.5, 29, w - 28);
    ctx2d.strokeStyle = '#526072';
    ctx2d.lineWidth = 3;
    for (let row = 0; row < 5; row++) {
      const ry = 54 + row * 28;
      ctx2d.strokeRect(16, ry, 14, 14);
      ctx2d.fillStyle = '#6E7B8C';
      ctx2d.fillRect(38, ry + 5, w - 56, 5);
    }
  }, { width: 160, height: 224, roughness: 0.78, metalness: 0.0 });

  mountSurfaceDecal('side_clipboard_paper', clipBoard, matChecklistDecal, [0.16 * S, 0.22 * S], {
    face: '-x',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  if (hasSafetySign) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.034 * S, 0.006 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const brk = makeMesh(`sign_bracket_${tag}`, bracketGeo, matSteel);
      brk.position.set(sx * L.signW * 0.36, L.topY + 0.036 * S, L.postZ);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const signGeo = makeRecessedPanel(L.signW, L.signH, L.signD, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
    const signMesh = markNamedPart(makeMesh('safety_header_sign', signGeo, matFrame));
    signMesh.position.set(0, L.signY, L.postZ);
    animGroup.add(signMesh);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_safety_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B824';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1B1F26';
      ctx2d.fillRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2B824';
      ctx2d.fillRect(18, 18, w - 36, 54);
      ctx2d.fillStyle = '#1B1F26';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('HARD HAT AREA', w * 0.5, 57, w - 56);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('PPE SAFETY HELMET REQUIRED', w * 0.5, 118, w - 56);
      ctx2d.fillStyle = '#F2B824';
      ctx2d.fillRect(18, h - 38, w - 36, 16);
    }, {
      width: 512, height: 192, roughness: 0.36, metalness: 0.08,
      dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
      nightEmissive: '#FFE4A0', nightEmissiveIntensity: 0.38
    });

    mountSurfaceDecal('safety_sign_face', signMesh, matSignDecal, [L.signW - 0.056 * S, L.signH - 0.056 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.014 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const beaconX = L.signW * 0.42;
    const beaconBaseY = L.signY + L.signH * 0.5 + 0.016 * S;
    const beaconBaseGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.036 * S, 12);
    const beaconBase = markNamedPart(makeMesh('safety_beacon_base', beaconBaseGeo, matRubber));
    beaconBase.position.set(beaconX, beaconBaseY, L.postZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.054 * S, 12);
    const beaconLens = markNamedPart(makeMesh('safety_beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(beaconX, beaconBaseY + 0.040 * S, L.postZ);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(0.026 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const beaconDome = makeMesh('safety_beacon_dome', beaconDomeGeo, matBeacon, false);
    beaconDome.position.set(beaconX, beaconBaseY + 0.067 * S, L.postZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();
  }

  boltGeo.dispose();

  addSocket('top_stack', animGroup, [0, trayFloorY + 0.010 * S, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_hard_hat_rack',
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