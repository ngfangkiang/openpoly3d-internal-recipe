// Asset: green_warp_pipe | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Iconic enameled green warp pipe with hollow throat, bolted stone plinth, side pressure manifold, and localized warp energy core.
export const meta = {
  id: 'green_warp_pipe',
  name: 'Green Warp Pipe',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'portal_trigger', 'warp_entry', 'customizable_colorway'],
  sceneTags: ['platformer', 'warp_pipe', 'portal', 'pipe', 'trigger', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    entry_port: 'Top open pipe throat for player warp entry, emerging creatures, or vertical VFX',
    top_stack: 'Top rim center for stacking powerups, indicators, or decorative props',
    pipe_port_side: 'Side manifold flange port for modular pipe chaining or pressure gauges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_emerald',
      options: ['classic_emerald', 'underground_teal', 'golden_bonus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.85,
      max: 2.00,
      step: 0.05
    },
    hasSideManifold: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarpGlow: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Emerald Warp Pipe',
      values: { colorway: 'classic_emerald', accentColor: '', pipeHeight: 1.35, hasSideManifold: true, hasWarpGlow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Compact Pipe',
      values: { colorway: 'classic_emerald', accentColor: '', pipeHeight: 0.85, hasSideManifold: false, hasWarpGlow: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Golden Bonus Pipe',
      values: { colorway: 'golden_bonus', accentColor: '', pipeHeight: 2.00, hasSideManifold: true, hasWarpGlow: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Underground Portal',
      values: { colorway: 'underground_teal', accentColor: '#00E5FF', pipeHeight: 1.45, hasSideManifold: true, hasWarpGlow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Industrial Pressure Pipe',
      values: { colorway: 'underground_teal', accentColor: '#FF9E2C', pipeHeight: 1.15, hasSideManifold: true, hasWarpGlow: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mystery_question_block',
    'gold_coin_stack',
    'spring_jump_pad',
    'checkpoint_flagpole'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_emerald', 'underground_teal', 'golden_bonus'], 'classic_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeHeight = clamp(options.pipeHeight, 0.85, 2.00, 1.35);
  const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
  const hasWarpGlow = options.hasWarpGlow !== undefined ? Boolean(options.hasWarpGlow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pipeHeight, hasSideManifold, hasWarpGlow, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_emerald:  { pipe: '#2EA844', trim: '#1D742E', stone: '#6E7682', iron: '#3A414A', brass: '#D4A24C', valve: '#C93B4B', glow: '#4BFF88' },
    underground_teal: { pipe: '#1F8A82', trim: '#135E59', stone: '#4E5663', iron: '#2F3540', brass: '#C79B4B', valve: '#E05A3A', glow: '#00E5FF' },
    golden_bonus:     { pipe: '#D9A02B', trim: '#A67218', stone: '#7C7468', iron: '#423934', brass: '#F2C14E', valve: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_emerald;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pipeH = pipeHeight * S;
  const plinthH = 0.11 * S;
  const flangeH = 0.056 * S;
  const lipH = 0.27 * S;
  const rShaft = 0.34 * S;
  const rCollar = 0.42 * S;
  const rInner = 0.265 * S;
  const rPlinth = 0.49 * S;
  const rFlange = 0.41 * S;
  const lipBotY = pipeH - lipH;
  const throatFloorY = plinthH + 0.16 * S;
  const weldBandY = plinthH + flangeH + (lipBotY - plinthH - flangeH) * 0.48;
  const manifoldY = plinthH + flangeH + (lipBotY - plinthH - flangeH) * 0.52;
  const valvePosX = rShaft + 0.23 * S;
  const rGauge = 0.072 * S;
  const rValve = 0.105 * S;

  const L = strictLayout({
    S, pipeH, plinthH, flangeH, lipH,
    rShaft, rCollar, rInner, rPlinth, rFlange,
    lipBotY, throatFloorY, weldBandY, manifoldY,
    valvePosX, rGauge, rValve
  });

  const matPipe = makeMat('mat_pipe_enamel', 'primary_surface', {
    color: pal.pipe, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.28,
    clearcoat: 0.32, clearcoatRoughness: 0.24, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_pipe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.34
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_pipe_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_pipe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_valve_red', 'cloth_accent', {
    color: pal.valve, roughness: 0.38, metalness: 0.12
  });
  const matVoid = makeMat('mat_throat_void', 'secondary_trim', {
    color: '#13191C', roughness: 0.92, metalness: 0.02
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_warp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_emerald;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pipe_enamel) matByName.mat_pipe_enamel.color.set(p.pipe);
    if (matByName.mat_pipe_trim) matByName.mat_pipe_trim.color.set(p.trim);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_pipe_iron) matByName.mat_pipe_iron.color.set(p.iron);
    if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
    if (matByName.mat_valve_red) matByName.mat_valve_red.color.set(p.valve);
    if (matByName.mat_warp_glow) {
      matByName.mat_warp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_warp_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_warp_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary Plinth & Bolted Iron Base Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.62],
    [L.rPlinth - 0.028 * S, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(16, 12)));
  const plinthMesh = markNamedPart(makeMesh('pipe_base_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.010 * S],
    [L.rFlange, L.plinthH - 0.010 * S],
    [L.rFlange, L.plinthH + L.flangeH * 0.72],
    [L.rFlange - 0.018 * S, L.plinthH + L.flangeH],
    [L.rShaft + 0.022 * S, L.plinthH + L.flangeH],
    [0, L.plinthH + L.flangeH]
  ], radialSeg));
  const flangeMesh = markNamedPart(makeMesh('pipe_base_flange', flangeGeo, matIron));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.020 * S, 0.022 * S],
    [0.015 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 6));
  const boltOrbitR = L.rShaft + 0.044 * S;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`pipe_flange_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * boltOrbitR, L.plinthH + L.flangeH - 0.008 * S, Math.sin(ang) * boltOrbitR);
    bolt.rotation.y = -ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Primary Hero Silhouette: Single Watertight Hollow Warp Pipe Shell
  const midShaftY = L.plinthH + L.flangeH + (L.lipBotY - L.plinthH - L.flangeH) * 0.5;
  const pipeShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [L.rShaft + 0.016 * S, L.plinthH - 0.012 * S],
    [L.rShaft + 0.016 * S, L.plinthH + L.flangeH + 0.012 * S],
    [L.rShaft, L.plinthH + L.flangeH + 0.036 * S],
    [L.rShaft + 0.007 * S, midShaftY],
    [L.rShaft - 0.006 * S, L.lipBotY - 0.012 * S],
    [L.rCollar - 0.018 * S, L.lipBotY],
    [L.rCollar, L.lipBotY + 0.024 * S],
    [L.rCollar, L.pipeH - 0.032 * S],
    [L.rCollar - 0.016 * S, L.pipeH - 0.008 * S],
    [L.rCollar - 0.048 * S, L.pipeH],
    [L.rInner + 0.034 * S, L.pipeH],
    [L.rInner + 0.008 * S, L.pipeH - 0.014 * S],
    [L.rInner, L.pipeH - 0.042 * S],
    [L.rInner, L.throatFloorY + 0.016 * S],
    [L.rInner - 0.014 * S, L.throatFloorY],
    [0, L.throatFloorY]
  ], radialSeg));
  const pipeMesh = markNamedPart(makeMesh('pipe_main_shell', pipeShellGeo, matPipe));
  animGroup.add(pipeMesh);
  pipeShellGeo.dispose();

  // Deep matte throat void liner (stepped inside inner wall to avoid coplanar Z-fighting)
  const voidGeo = makeLatheProfile([
    [0, L.throatFloorY + 0.008 * S],
    [L.rInner - 0.014 * S, L.throatFloorY + 0.008 * S],
    [L.rInner - 0.012 * S, L.lipBotY - 0.02 * S],
    [L.rInner - 0.022 * S, L.lipBotY - 0.02 * S],
    [L.rInner - 0.022 * S, L.throatFloorY + 0.018 * S],
    [0, L.throatFloorY + 0.018 * S]
  ], lodSeg(20, 12));
  const voidMesh = markNamedPart(makeMesh('pipe_throat_liner', voidGeo, matVoid, false));
  animGroup.add(voidMesh);
  voidGeo.dispose();

  // 3. Secondary Collar Shadow Rim & Mid-Shaft Structural Weld Band
  const lipTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaft - 0.004 * S, L.lipBotY - 0.028 * S],
    [L.rShaft + 0.028 * S, L.lipBotY - 0.024 * S],
    [L.rShaft + 0.034 * S, L.lipBotY - 0.006 * S],
    [L.rShaft + 0.018 * S, L.lipBotY + 0.006 * S],
    [L.rShaft - 0.004 * S, L.lipBotY + 0.006 * S]
  ], radialSeg));
  const lipTrimMesh = markNamedPart(makeMesh('pipe_lip_rim_trim', lipTrimGeo, matTrim));
  animGroup.add(lipTrimMesh);
  lipTrimGeo.dispose();

  const weldBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaft - 0.002 * S, L.weldBandY - 0.036 * S],
    [L.rShaft + 0.024 * S, L.weldBandY - 0.028 * S],
    [L.rShaft + 0.028 * S, L.weldBandY],
    [L.rShaft + 0.024 * S, L.weldBandY + 0.028 * S],
    [L.rShaft - 0.002 * S, L.weldBandY + 0.036 * S]
  ], radialSeg));
  const weldBandMesh = markNamedPart(makeMesh('pipe_mid_weld_band', weldBandGeo, matTrim));
  animGroup.add(weldBandMesh);
  weldBandGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.032 * S, 0.007 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const lug = makeMesh(`pipe_weld_lug_${i + 1}`, lugGeo, matBrass);
    lug.position.set(Math.cos(ang) * (L.rShaft + 0.018 * S), L.weldBandY, Math.sin(ang) * (L.rShaft + 0.018 * S));
    lug.rotation.y = -ang + Math.PI / 2;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 4. Front-3/4 Focal Affordance: Riveted Destination Nameplate (+Z on upper lip)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const plateMesh = markNamedPart(makeMesh('pipe_front_nameplate', plateGeo, matBrass));
  plateMesh.position.set(0, L.lipBotY + L.lipH * 0.50, L.rCollar + 0.004 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_warp_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#193824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WARP 1-2', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('pipe_nameplate_decal', plateMesh, matNameplateDecal, [0.205 * S, 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Back-3/4 Polish: Rear Service Hatch + Grounding Conduit Struts (-Z)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.036 * S, 0.010 * S, 1, 2.8));
  const hatchMesh = markNamedPart(makeMesh('pipe_rear_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, L.weldBandY, -(L.rShaft + 0.008 * S));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [ri, rx, ry] of [[1, -0.072, 0.078], [2, 0.072, 0.078], [3, -0.072, -0.078], [4, 0.072, -0.078]]) {
    const rv = makeMesh(`pipe_rear_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx * S, L.weldBandY + ry * S, -(L.rShaft + 0.024 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `pipe_rear_strut_${tag}`,
      [sx * 0.14 * S, L.weldBandY - 0.06 * S, -(L.rShaft - 0.01 * S)],
      [sx * 0.18 * S, L.plinthH * 0.65, -(L.rPlinth - 0.05 * S)],
      [0.018 * S, 0.024 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 6. Hero Asymmetry (Optional Structure): Side Pressure Manifold, Gauge & Valve Wheel (+X)
  if (hasSideManifold) {
    const branchGeo = makeTaperedTube(
      [
        [L.rShaft - 0.025 * S, L.manifoldY, 0],
        [L.rShaft + 0.09 * S, L.manifoldY, 0],
        [L.rShaft + 0.17 * S, L.manifoldY, 0]
      ],
      [0.078 * S, 0.068 * S, 0.072 * S],
      10, 14, { capEnds: true }
    );
    const branchMesh = markNamedPart(makeMesh('pipe_side_manifold', branchGeo, matTrim));
    animGroup.add(branchMesh);
    branchGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      collarPts.push([Math.cos(a) * 0.092 * S, Math.sin(a) * 0.092 * S]);
    }
    const sideFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.028 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    const sideFlange = makeMesh('pipe_side_flange', sideFlangeGeo, matIron);
    sideFlange.position.set(L.rShaft + 0.165 * S, L.manifoldY, 0);
    animGroup.add(sideFlange);
    sideFlangeGeo.dispose();

    // Vertical riser & circular pressure gauge facing +Z
    makeStrutBetween(
      'pipe_gauge_stem',
      [L.rShaft + 0.11 * S, L.manifoldY + 0.04 * S, 0],
      [L.rShaft + 0.11 * S, L.manifoldY + 0.17 * S, 0],
      0.022 * S,
      matBrass,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const gaugePts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      gaugePts.push([Math.cos(a) * L.rGauge, Math.sin(a) * L.rGauge]);
    }
    const gaugeCaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gaugePts, 0.044 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }));
    const gaugeCase = markNamedPart(makeMesh('pipe_pressure_gauge', gaugeCaseGeo, matBrass));
    gaugeCase.position.set(L.rShaft + 0.11 * S, L.manifoldY + 0.21 * S, 0);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.44;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#2EA844';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.76, Math.PI * 0.78, Math.PI * 1.65);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.76, Math.PI * 1.68, Math.PI * 2.22);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1E242B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.58, cy - r * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.08 });
    mountSurfaceDecal('pipe_gauge_dial', gaugeCase, matGaugeDial, [L.rGauge * 1.68, L.rGauge * 1.68], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.84, L.rGauge * 0.84, 0.008 * S, 16);
    const lensMesh = makeMesh('pipe_gauge_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI / 2;
    lensMesh.position.set(L.rShaft + 0.11 * S, L.manifoldY + 0.21 * S, 0.032 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Rotary Valve Handwheel on Zeroed Pivot
    const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [L.valvePosX, L.manifoldY, 0], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    makeStrutBetween('valve_stem', [-0.08 * S, 0, 0], [0.012 * S, 0, 0], 0.020 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: valvePivot
    });

    const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.016 * S, 10, 18);
    const wheelRim = makeMesh('valve_wheel_rim', wheelRimGeo, matValve);
    wheelRim.rotation.y = Math.PI / 2;
    valvePivot.add(wheelRim);
    wheelRimGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      makeStrutBetween(
        `valve_spoke_${i + 1}`,
        [0, 0, 0],
        [0, Math.cos(a) * L.rValve, Math.sin(a) * L.rValve],
        0.011 * S,
        matValve,
        { embed: 0.012 * S, radialSeg: 6, parent: valvePivot }
      );
    }

    const hubNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.014 * S], [0.024 * S, -0.014 * S], [0.024 * S, 0.018 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
    ], 6));
    const hubNut = makeMesh('valve_hub_nut', hubNutGeo, matBrass);
    hubNut.rotation.z = -Math.PI / 2;
    valvePivot.add(hubNut);
    hubNutGeo.dispose();
  }

  // 7. Localized Warp Energy Signifier (Optional Structure, <= 10% Accent Rule)
  if (hasWarpGlow) {
    const portalRingGeo = new THREE.TorusGeometry(L.rInner - 0.018 * S, 0.012 * S, 8, 22);
    const portalRing = markNamedPart(makeMesh('pipe_warp_ring', portalRingGeo, matGlow, false));
    portalRing.rotation.x = Math.PI / 2;
    portalRing.position.set(0, L.pipeH - L.lipH * 0.56, 0);
    animGroup.add(portalRing);
    portalRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pipeH - L.lipH * 0.36, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.85 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
    const coreMesh = makeMesh('pipe_warp_core_gem', coreGeo, matGlow, false);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (const [pi, sx] of [[1, 1], [2, -1]]) {
      const pip = makeMesh(`pipe_warp_pip_${pi}`, pipGeo, matGlow, false);
      pip.position.set(sx * 0.125 * S, 0.018 * S, 0);
      pip.userData.allowFloat = true;
      corePivot.add(pip);
    }
    pipGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('entry_port', animGroup, [0, L.pipeH - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['character_rider', 'vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.pipeH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('pipe_port_side', animGroup, [hasSideManifold ? L.valvePosX + 0.03 * S : L.rShaft + 0.02 * S, L.manifoldY, 0], [0, Math.PI / 2, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_warp_pipe_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pipeMesh, {
    name: 'col_warp_pipe_shaft',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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