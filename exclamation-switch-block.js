// Asset: exclamation_switch_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'exclamation_switch_block',
  name: 'Exclamation Switch Block',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'pressable_switch', 'customizable_colorway'],
  sceneTags: ['switch', 'block', 'exclamation', 'trigger', 'platformer', 'arcade', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the pressable exclamation switch cap for stacking props, pickups, or status VFX',
    interior_socket: 'Spring chamber core socket beneath the switch block for trigger energy VFX',
    slot_1: 'Front-left plinth accessory mount for indicator beacons or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_gold',
      options: ['arcade_gold', 'emerald_power', 'crimson_alert']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockSize: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Golden Exclamation Block',
      values: { colorway: 'arcade_gold', accentColor: '', blockSize: 0.86, hasCornerBumpers: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Switch',
      values: { colorway: 'emerald_power', accentColor: '', blockSize: 0.68, hasCornerBumpers: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Pressed Boss Switch',
      values: { colorway: 'crimson_alert', accentColor: '', blockSize: 1.08, hasCornerBumpers: true, pressAmount: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Night Trigger Block',
      values: { colorway: 'emerald_power', accentColor: '#00E5FF', blockSize: 0.90, hasCornerBumpers: true, pressAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Classic Arcade Block',
      values: { colorway: 'arcade_gold', accentColor: '#FF9E2C', blockSize: 1.04, hasCornerBumpers: false, pressAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'wall_toggle_lever',
    'spring_bounce_pad',
    'checkpoint_beacon_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_gold', 'emerald_power', 'crimson_alert'], 'arcade_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockSize = clamp(options.blockSize, 0.68, 1.08, 0.86);
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockSize, hasCornerBumpers, pressAmount, nightMode, scale: scaleVal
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
    arcade_gold:   { primary: '#F2B632', trim: '#D4A24C', iron: '#3A414A', steel: '#B8C4D0', rubber: '#262B33', symbol: '#FFF6E5', glow: '#FF9E2C' },
    emerald_power: { primary: '#2F9E5B', trim: '#C9D3DC', iron: '#323A45', steel: '#B8C4D0', rubber: '#232830', symbol: '#F4FFF7', glow: '#00E5FF' },
    crimson_alert: { primary: '#D43F4D', trim: '#D4A24C', iron: '#353B44', steel: '#AEB9C6', rubber: '#252930', symbol: '#FFF5F0', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);
  const bW = blockSize * S;
  const bH = blockSize * 0.84 * S;
  const bD = blockSize * S;
  const bR = Math.min(bW, bH) * 0.13;
  const footH = 0.036 * S;
  const plinthH = 0.135 * S;
  const plinthW = bW * 1.14;
  const plinthD = bD * 1.14;
  const plinthBottomY = footH * 0.62;
  const plinthTopY = plinthBottomY + plinthH;
  const collarH = 0.068 * S;
  const collarW = bW * 0.92;
  const collarD = bD * 0.92;
  const collarTopY = plinthTopY + collarH - 0.012 * S;
  const collarFloorY = collarTopY - collarH * 0.68;
  const pressTravel = 0.115 * S;
  const restGap = pressTravel + 0.026 * S;
  const blockRestY = collarTopY + restGap + bH * 0.5;
  const bezelW = bW * 0.72;
  const bezelH = bH * 0.72;
  const bezelD = 0.044 * S;
  const bezelRecess = 0.018 * S;
  const rSpringCoil = bW * 0.19;
  const rSpringWire = 0.020 * S;
  const rGuideRod = 0.018 * S;
  const rRivet = 0.016 * S;
  const rCore = 0.068 * S;
  const rLeverKnob = 0.046 * S;

  const L = strictLayout({
    S, smoothVal, bW, bH, bD, bR,
    footH, plinthH, plinthW, plinthD, plinthBottomY, plinthTopY,
    collarH, collarW, collarD, collarTopY, collarFloorY,
    pressTravel, restGap, blockRestY,
    bezelW, bezelH, bezelD, bezelRecess,
    rSpringCoil, rSpringWire, rGuideRod, rRivet, rCore, rLeverKnob,
    hasCornerBumpers
  });

  const matPrimary = makeMat('mat_switch_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.06,
    clearcoat: 0.32,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_switch_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_switch_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_switch_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_switch_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSymbol = makeMat('mat_switch_symbol', 'secondary_trim', {
    color: pal.symbol,
    roughness: 0.18,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.55 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matGlow = makeMat('mat_switch_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_switch_primary) matByName.mat_switch_primary.color.set(p.primary);
    if (matByName.mat_switch_trim) matByName.mat_switch_trim.color.set(p.trim);
    if (matByName.mat_switch_iron) matByName.mat_switch_iron.color.set(p.iron);
    if (matByName.mat_switch_steel) matByName.mat_switch_steel.color.set(p.steel);
    if (matByName.mat_switch_rubber) matByName.mat_switch_rubber.color.set(p.rubber);
    if (matByName.mat_switch_symbol) {
      matByName.mat_switch_symbol.color.set(p.symbol);
      setDayEmissive(matByName.mat_switch_symbol, '#000000', 0.0);
      setNightEmissive(matByName.mat_switch_symbol, gHex, 0.55);
    }
    if (matByName.mat_switch_glow) {
      matByName.mat_switch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_switch_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_switch_glow, gHex, 1.45);
    }
  });

  const footGeo = makeRoundedBox(0.16 * S, L.footH, 0.16 * S, 0.014 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('switch_plinth_base', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthBottomY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.collarW, L.collarH, L.collarD, 0.065 * S, L.collarH * 0.68, 0.014 * S, { upAxis: '+y' }));
  const collarMesh = markNamedPart(makeMesh('switch_plinth_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.plinthTopY - 0.012 * S + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.54, L.plinthH * 0.66, 0.026 * S, 0.008 * S, 1, 2.6));
  const frontPlaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.plinthBottomY + L.plinthH * 0.50, L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(frontPlaque);

  const rearPlaque = makeMesh('plinth_rear_panel', plaqueGeo, matTrim);
  rearPlaque.position.set(0, L.plinthBottomY + L.plinthH * 0.50, -L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_plinth_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B632';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - h * 0.45, h);
      ctx2d.lineTo(x - h * 0.45, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRIGGER !', w * 0.5, h * 0.52, w * 0.60);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('plinth_front_stencil', frontPlaque, matHazardDecal, [L.plinthW * 0.48, L.plinthH * 0.52], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearConduitGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.056 * S, 10);
  for (const [ci, cx] of [[1, -L.plinthW * 0.16], [2, L.plinthW * 0.16]]) {
    const cond = makeMesh(`plinth_rear_conduit_${ci}`, rearConduitGeo, matSteel);
    cond.rotation.x = Math.PI / 2;
    cond.position.set(cx, L.plinthBottomY + L.plinthH * 0.50, -L.plinthD * 0.5 - 0.012 * S);
    animGroup.add(cond);
  }
  rearConduitGeo.dispose();

  const springPts = [];
  const springY0 = L.collarFloorY - 0.010 * S;
  const springY1 = L.collarTopY + L.restGap + 0.058 * S;
  const coilTurns = 4.25;
  const coilSteps = 44;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = t * Math.PI * 2 * coilTurns;
    springPts.push([
      Math.cos(ang) * L.rSpringCoil,
      springY0 + (springY1 - springY0) * t,
      Math.sin(ang) * L.rSpringCoil
    ]);
  }
  const springGeo = makeTaperedTube(springPts, L.rSpringWire, 48, 8, { capEnds: true });
  const springMesh = markNamedPart(makeMesh('switch_coil_spring', springGeo, matSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  const rodOffset = L.collarW * 0.34;
  const rodTopY = L.collarTopY + L.restGap + 0.088 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `guide_rod_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * rodOffset, L.collarFloorY - 0.008 * S, sz * rodOffset],
        [sx * rodOffset, rodTopY, sz * rodOffset],
        L.rGuideRod,
        matSteel,
        { radialSeg: 8, parent: animGroup }
      );
    }
  }

  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.105 * S, 0.145 * S, 0.014 * S, 1, 2.6));
  const leverHousing = markNamedPart(makeMesh('reset_lever_housing', leverBaseGeo, matIron));
  leverHousing.position.set(L.plinthW * 0.5 + 0.018 * S, L.plinthBottomY + L.plinthH * 0.54, 0);
  animGroup.add(leverHousing);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.plinthW * 0.5 + 0.044 * S, L.plinthBottomY + L.plinthH * 0.58, 0], {
    role: 'reset_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(0.48 - pressAmount * 0.96), 0, 0] });
  makeStrutBetween('reset_lever_arm', [0, 0, 0], [0.022 * S, 0.22 * S, 0], [0.014 * S, 0.011 * S], matSteel, { embed: 0.012 * S, radialSeg: 8, parent: leverOffset });
  const leverKnobGeo = new THREE.SphereGeometry(L.rLeverKnob, 12, 10);
  const leverKnob = markNamedPart(makeMesh('reset_lever_knob', leverKnobGeo, matGlow, false));
  leverKnob.position.set(0.022 * S, 0.232 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarFloorY + (L.restGap + L.collarH) * 0.44, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 1.1 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('switch_energy_core', coreGeo, matGlow, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const switchPivot = markNamedPart(mountPivotAtLocal('drawer_switch_pivot', animGroup, [0, L.blockRestY, 0], {
    role: 'switch_plunger',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const switchOffset = makeOffsetGroup(switchPivot, 'switch_press_offset', { rot: [0, 0, 0], pos: [0, -pressAmount * L.pressTravel, 0] });

  const blockGeo = makeRoundedBox(L.bW, L.bH, L.bD, L.bR, 2, L.smoothVal, 0.96);
  const blockMesh = markNamedPart(makeMesh('switch_block_body', blockGeo, matPrimary));
  switchOffset.add(blockMesh);
  blockGeo.dispose();

  const underPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bW * 0.84, 0.036 * S, L.bD * 0.84, 0.010 * S, 1, 2.5));
  const underPlate = makeMesh('switch_underside_plate', underPlateGeo, matIron);
  underPlate.position.set(0, -L.bH * 0.5 - 0.008 * S, 0);
  switchOffset.add(underPlate);
  underPlateGeo.dispose();

  const topPadW = L.bW - 0.11 * S;
  const topPadD = L.bD - 0.11 * S;
  const topPadH = 0.044 * S;
  const topPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(topPadW, topPadH, topPadD, 0.016 * S, 2, 2.35, 0.94));
  const topPad = markNamedPart(makeMesh('switch_top_cap', topPadGeo, matTrim));
  topPad.position.set(0, L.bH * 0.5 + 0.012 * S, 0);
  switchOffset.add(topPad);
  topPadGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_switch_top_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#242933';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 12, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2B632';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 22, cy - 70);
    ctx2d.lineTo(cx + 22, cy - 70);
    ctx2d.lineTo(cx + 15, cy + 16);
    ctx2d.lineTo(cx - 15, cy + 16);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 52, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.14 });
  const topDecalDiam = Math.min(topPadW, topPadD) * 0.72;
  mountSurfaceDecal('switch_top_reticle', topPad, matTopDecal, [topDecalDiam, topDecalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: switchOffset
  });

  const barH = L.bezelH * 0.46;
  const barTopHalfW = L.bezelW * 0.115;
  const barBotHalfW = L.bezelW * 0.078;
  const symDepth = 0.030 * S;
  const exclBarGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-barTopHalfW, barH * 0.5], [barTopHalfW, barH * 0.5], [barBotHalfW, -barH * 0.5], [-barBotHalfW, -barH * 0.5]],
    symDepth, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const exclDotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bezelW * 0.18, L.bezelH * 0.18, symDepth + 0.006 * S, 0.018 * S, 2, 2.2));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const ledGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

  const bezelGeoZ = bakeConvexEdgeHighlight(makeRecessedPanel(L.bezelW, L.bezelH, L.bezelD, 0.044 * S, L.bezelRecess, 0.008 * S, { upAxis: '+z' }));
  const bezelGeoX = bakeConvexEdgeHighlight(makeRecessedPanel(L.bezelD, L.bezelH, L.bezelW, 0.044 * S, L.bezelRecess, 0.008 * S, { upAxis: '+x' }));

  const faceConfigs = [
    { tag: 'front', axis: 'z', sign: 1, rotY: 0 },
    { tag: 'back',  axis: 'z', sign: -1, rotY: Math.PI },
    { tag: 'left',  axis: 'x', sign: 1, rotY: Math.PI / 2 },
    { tag: 'right', axis: 'x', sign: -1, rotY: -Math.PI / 2 }
  ];

  for (const fc of faceConfigs) {
    const faceDist = (fc.axis === 'z' ? L.bD : L.bW) * 0.5;
    const bezelCenter = faceDist + L.bezelD * 0.5 - 0.014 * S;
    const symCenter = faceDist + 0.022 * S;

    const bezel = makeMesh(`switch_bezel_${fc.tag}`, fc.axis === 'z' ? bezelGeoZ : bezelGeoX, matTrim);
    if (fc.axis === 'z') {
      bezel.position.set(0, 0, fc.sign * bezelCenter);
      if (fc.sign < 0) bezel.rotation.y = Math.PI;
    } else {
      bezel.position.set(fc.sign * bezelCenter, 0, 0);
      if (fc.sign < 0) bezel.rotation.y = Math.PI;
    }
    switchOffset.add(bezel);

    const bar = markNamedPart(makeMesh(`exclamation_bar_${fc.tag}`, exclBarGeoZ, matSymbol));
    const dot = makeMesh(`exclamation_dot_${fc.tag}`, exclDotGeo, matSymbol);
    bar.rotation.y = fc.rotY;
    dot.rotation.y = fc.rotY;
    if (fc.axis === 'z') {
      bar.position.set(0, L.bezelH * 0.12, fc.sign * symCenter);
      dot.position.set(0, -L.bezelH * 0.25, fc.sign * symCenter);
    } else {
      bar.position.set(fc.sign * symCenter, L.bezelH * 0.12, 0);
      dot.position.set(fc.sign * symCenter, -L.bezelH * 0.25, 0);
    }
    switchOffset.add(bar);
    switchOffset.add(dot);

    const led = makeMesh(`switch_status_led_${fc.tag}`, ledGeo, matGlow, false);
    const ledOut = faceDist + 0.030 * S;
    if (fc.axis === 'z') {
      led.position.set(0, L.bezelH * 0.45, fc.sign * ledOut);
    } else {
      led.position.set(fc.sign * ledOut, L.bezelH * 0.45, 0);
    }
    switchOffset.add(led);

    for (const rsx of [-1, 1]) {
      for (const rsy of [-1, 1]) {
        const riv = makeMesh(`bezel_rivet_${fc.tag}_${rsx > 0 ? 'a' : 'b'}_${rsy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
        const rOff = L.bezelW * 0.42;
        const rY = rsy * L.bezelH * 0.42;
        const rOut = faceDist + 0.032 * S;
        if (fc.axis === 'z') {
          riv.position.set(rsx * rOff, rY, fc.sign * rOut);
        } else {
          riv.position.set(fc.sign * rOut, rY, rsx * rOff);
        }
        switchOffset.add(riv);
      }
    }
  }
  bezelGeoZ.dispose();
  bezelGeoX.dispose();
  exclBarGeoZ.dispose();
  exclDotGeo.dispose();
  rivetGeo.dispose();
  ledGeo.dispose();

  if (L.hasCornerBumpers) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.bH * 0.88, 0.115 * S, 0.022 * S, 2, 2.35));
    const capBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bumper = markNamedPart(makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matIron));
        bumper.position.set(sx * (L.bW * 0.5 - 0.024 * S), 0, sz * (L.bD * 0.5 - 0.024 * S));
        switchOffset.add(bumper);

        const capBolt = makeMesh(`bumper_cap_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capBoltGeo, matTrim);
        capBolt.position.set(sx * (L.bW * 0.5 - 0.024 * S), L.bH * 0.44 + 0.008 * S, sz * (L.bD * 0.5 - 0.024 * S));
        switchOffset.add(capBolt);

        makeStrutBetween(
          `plinth_corner_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthBottomY + L.plinthH * 0.35, sz * (L.plinthD * 0.5 - 0.036 * S)],
          [sx * (L.collarW * 0.5 - 0.018 * S), L.collarTopY - 0.012 * S, sz * (L.collarD * 0.5 - 0.018 * S)],
          [0.022 * S, 0.016 * S],
          matIron,
          { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    bumperGeo.dispose();
    capBoltGeo.dispose();
  }

  addSocket('top_stack', switchOffset, [0, L.bH * 0.5 + 0.034 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.collarFloorY + (L.restGap + L.collarH) * 0.44, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.38, L.plinthTopY, L.plinthD * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_switch_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(switchOffset, {
    name: 'col_switch_block',
    type: 'box',
    parentNode: switchOffset,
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