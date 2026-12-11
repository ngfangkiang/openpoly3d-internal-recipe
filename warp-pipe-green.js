// Asset: warp_pipe_green | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Iconic glossy green warp pipe with hollow bore, riveted collar, stone plinth, and side service rig.
export const meta = {
  id: 'warp_pipe_green',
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
  affordances: ['placeable_floor', 'warp_portal', 'level_trigger', 'customizable_colorway'],
  sceneTags: ['warp_pipe', 'pipe', 'platformer', 'trigger', 'portal', 'arcade', 'green'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    entry_port: 'Top center of hollow pipe opening for character warp entry or exit',
    interior_socket: 'Recessed upper pipe bore for glowing warp vortex or item spawns',
    top_stack: 'Outer top rim level for stacking companion props or signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_emerald',
      options: ['classic_emerald', 'mossy_pipe', 'royal_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.0,
      max: 2.2,
      step: 0.1
    },
    hasStonePlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasServiceRig: {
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
      label: 'Classic Emerald Pipe',
      values: { colorway: 'classic_emerald', accentColor: '', pipeHeight: 1.45, hasStonePlinth: true, hasServiceRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Short Pipe',
      values: { colorway: 'classic_emerald', accentColor: '', pipeHeight: 1.0, hasStonePlinth: false, hasServiceRig: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Mossy Overworld Pipe',
      values: { colorway: 'mossy_pipe', accentColor: '', pipeHeight: 2.2, hasStonePlinth: true, hasServiceRig: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Active Night Warp Pipe',
      values: { colorway: 'royal_jade', accentColor: '#00E5FF', pipeHeight: 1.55, hasStonePlinth: true, hasServiceRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Industrial Bypass Pipe',
      values: { colorway: 'mossy_pipe', accentColor: '#FF9E2C', pipeHeight: 1.75, hasStonePlinth: false, hasServiceRig: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'question_block_gold',
    'checkpoint_flagpole',
    'spring_bounce_pad',
    'brick_platform_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_emerald', 'mossy_pipe', 'royal_jade'], 'classic_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeHeight = clamp(options.pipeHeight, 1.0, 2.2, 1.45);
  const hasStonePlinth = options.hasStonePlinth !== undefined ? Boolean(options.hasStonePlinth) : true;
  const hasServiceRig = options.hasServiceRig !== undefined ? Boolean(options.hasServiceRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pipeHeight, hasStonePlinth, hasServiceRig, nightMode, scale: scaleVal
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
    classic_emerald: {
      pipe: '#2E9E47',
      collar: '#3BB856',
      interior: '#112416',
      plinth: '#7A828E',
      metal: '#D4A24C',
      iron: '#3A414A',
      valve: '#C93B4B',
      glow: '#56FF7A'
    },
    mossy_pipe: {
      pipe: '#3B8C5A',
      collar: '#4FA46D',
      interior: '#16261B',
      plinth: '#8A8175',
      metal: '#C49245',
      iron: '#3E434A',
      valve: '#D4763B',
      glow: '#FF9E2C'
    },
    royal_jade: {
      pipe: '#1E8A72',
      collar: '#2DB395',
      interior: '#0E2420',
      plinth: '#5B6470',
      metal: '#B8C4D0',
      iron: '#2E3540',
      valve: '#2F6FD6',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_emerald;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = pipeHeight * S;
  const plinthH = hasStonePlinth ? 0.14 * S : 0.0;
  const flangeH = 0.075 * S;
  const collarH = 0.34 * S;
  const rShaft = 0.40 * S;
  const rCollar = 0.49 * S;
  const rBore = 0.32 * S;
  const rFlange = 0.48 * S;
  const rPlinth = 0.59 * S;
  const yShaftBot = plinthH;
  const yCollarBot = totalH - collarH;
  const yBoreFloor = yShaftBot + Math.max(0.14 * S, (totalH - plinthH) * 0.28);
  const yMidBand = yShaftBot + (yCollarBot - yShaftBot) * 0.48;
  const rGauge = 0.095 * S;
  const rValve = 0.115 * S;
  const rRivet = 0.017 * S;
  const rPortal = rBore - 0.035 * S;

  const L = strictLayout({
    S, totalH, plinthH, flangeH, collarH,
    rShaft, rCollar, rBore, rFlange, rPlinth,
    yShaftBot, yCollarBot, yBoreFloor, yMidBand,
    rGauge, rValve, rRivet, rPortal,
    hasStonePlinth, hasServiceRig
  });

  const matPipe = makeMat('mat_pipe_body', 'primary_surface', {
    color: pal.pipe,
    roughness: 0.34,
    metalness: 0.14,
    hdrClearcoat: 0.55,
    hdrClearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matCollar = makeMat('mat_pipe_collar', 'secondary_trim', {
    color: pal.collar,
    roughness: 0.30,
    metalness: 0.16,
    hdrClearcoat: 0.65,
    hdrClearcoatRoughness: 0.18
  });
  const matInterior = makeMat('mat_pipe_interior', 'secondary_trim', {
    color: pal.interior,
    roughness: 0.88,
    metalness: 0.04
  });
  const matPlinth = makeMat('mat_pipe_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matMetal = makeMat('mat_pipe_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pipe_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matValve = makeMat('mat_pipe_valve', 'cloth_accent', {
    color: pal.valve,
    roughness: 0.36,
    metalness: 0.18,
    hdrClearcoat: 0.45
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matGlow = makeMat('mat_warp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_emerald;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pipe_body) matByName.mat_pipe_body.color.set(p.pipe);
    if (matByName.mat_pipe_collar) matByName.mat_pipe_collar.color.set(p.collar);
    if (matByName.mat_pipe_interior) matByName.mat_pipe_interior.color.set(p.interior);
    if (matByName.mat_pipe_plinth) matByName.mat_pipe_plinth.color.set(p.plinth);
    if (matByName.mat_pipe_metal) matByName.mat_pipe_metal.color.set(p.metal);
    if (matByName.mat_pipe_iron) matByName.mat_pipe_iron.color.set(p.iron);
    if (matByName.mat_pipe_valve) matByName.mat_pipe_valve.color.set(p.valve);
    if (matByName.mat_warp_glow) {
      matByName.mat_warp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_warp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_warp_glow, gHex, 1.45);
    }
  });

  if (L.hasStonePlinth) {
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      octPts, L.plinthH, 0.018 * S, { axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2 }
    ));
    const plinthMesh = markNamedPart(makeMesh('pipe_stone_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.plinthH * 0.72, 0.14 * S, 0.018 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const dist = L.rPlinth - 0.03 * S;
      const block = makeMesh(`pipe_plinth_block_${i + 1}`, blockGeo, matPlinth);
      block.position.set(Math.cos(a) * dist, L.plinthH * 0.36, Math.sin(a) * dist);
      block.rotation.set((rand() - 0.5) * 0.04, -a + Math.PI / 2, (rand() - 0.5) * 0.04);
      animGroup.add(block);
    }
    blockGeo.dispose();
  }

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.72],
    [L.rFlange - 0.018 * S, L.flangeH],
    [L.rShaft - 0.01 * S, L.flangeH],
    [0, L.flangeH]
  ], 24, null, 38));
  const flangeMesh = markNamedPart(makeMesh('pipe_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.yShaftBot, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.032 * S, 6));
  const rBoltRing = (L.rShaft + L.rFlange) * 0.52;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`pipe_flange_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(a) * rBoltRing, L.yShaftBot + L.flangeH + 0.010 * S, Math.sin(a) * rBoltRing);
    bolt.rotation.y = a;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const shaftTopY = L.yCollarBot + 0.025 * S;
  const shaftGeo = makeLatheProfile([
    [0, L.yShaftBot + 0.01 * S],
    [L.rShaft, L.yShaftBot + 0.01 * S],
    [L.rShaft + 0.008 * S, L.yShaftBot + (shaftTopY - L.yShaftBot) * 0.5],
    [L.rShaft, shaftTopY],
    [L.rBore, shaftTopY],
    [L.rBore, L.yBoreFloor],
    [0, L.yBoreFloor]
  ], 28, null, 45);
  const shaftMesh = markNamedPart(makeMesh('pipe_shaft_body', shaftGeo, matPipe));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaft - 0.012 * S, L.yCollarBot],
    [L.rCollar - 0.028 * S, L.yCollarBot],
    [L.rCollar, L.yCollarBot + 0.028 * S],
    [L.rCollar + 0.006 * S, L.yCollarBot + L.collarH * 0.5],
    [L.rCollar, L.totalH - 0.032 * S],
    [L.rCollar - 0.032 * S, L.totalH],
    [L.rBore + 0.028 * S, L.totalH],
    [L.rBore - 0.006 * S, L.totalH - 0.030 * S],
    [L.rBore - 0.006 * S, L.yCollarBot + 0.012 * S],
    [L.rShaft - 0.012 * S, L.yCollarBot]
  ], 32, null, 40));
  const collarMesh = markNamedPart(makeMesh('pipe_upper_collar', collarGeo, matCollar));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boreLinerGeo = makeLatheProfile([
    [0, L.yBoreFloor + 0.006 * S],
    [L.rBore - 0.010 * S, L.yBoreFloor + 0.006 * S],
    [L.rBore - 0.010 * S, L.yCollarBot + 0.022 * S],
    [L.rBore - 0.018 * S, L.yCollarBot + 0.022 * S],
    [L.rBore - 0.018 * S, L.yBoreFloor + 0.016 * S],
    [0, L.yBoreFloor + 0.016 * S]
  ], 24, null, 45);
  const boreLiner = markNamedPart(makeMesh('pipe_bore_liner', boreLinerGeo, matInterior, false));
  animGroup.add(boreLiner);
  boreLinerGeo.dispose();

  const clampBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShaft - 0.008 * S, -0.042 * S],
    [L.rShaft + 0.024 * S, -0.042 * S],
    [L.rShaft + 0.032 * S, -0.026 * S],
    [L.rShaft + 0.032 * S, 0.026 * S],
    [L.rShaft + 0.024 * S, 0.042 * S],
    [L.rShaft - 0.008 * S, 0.042 * S]
  ], 28, null, 36));
  const clampBand = markNamedPart(makeMesh('pipe_mid_clamp_band', clampBandGeo, matIron));
  clampBand.position.set(0, L.yMidBand, 0);
  animGroup.add(clampBand);
  clampBandGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.068 * S, 0.095 * S, 0.010 * S, 1, 2.8));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`pipe_clamp_lug_${side}`, lugGeo, matIron);
    lug.position.set(sx * (L.rShaft + 0.034 * S), L.yMidBand, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rRivetRing = L.rCollar - 0.006 * S;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rivet = makeMesh(`pipe_collar_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(Math.cos(a) * rRivetRing, L.yCollarBot + 0.055 * S, Math.sin(a) * rRivetRing);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.042 * S, 0.012 * S, 2, 2.6));
  const frontPlate = markNamedPart(makeMesh('pipe_front_plate', frontPlateGeo, matIron));
  frontPlate.position.set(0, L.yCollarBot + L.collarH * 0.52, L.rCollar - 0.002 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_pipe_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#56FF7A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20, h * 0.34);
    ctx2d.lineTo(w * 0.36, h * 0.34);
    ctx2d.lineTo(w * 0.28, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('W-01', w * 0.42, h * 0.52, w * 0.48);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('pipe_front_stencil', frontPlate, matFrontStencil, [0.20 * S, 0.10 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const badgeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const badgeGem = makeMesh('pipe_badge_gem', badgeGemGeo, matGlow, false);
  badgeGem.position.set(0, L.yCollarBot + L.collarH * 0.52 + 0.082 * S, L.rCollar + 0.008 * S);
  animGroup.add(badgeGem);
  badgeGemGeo.dispose();

  const portalRingGeo = new THREE.TorusGeometry(L.rPortal, 0.022 * S, 10, 28);
  const portalRing = markNamedPart(makeMesh('warp_portal_ring', portalRingGeo, matGlow, false));
  portalRing.rotation.x = Math.PI / 2;
  portalRing.position.set(0, L.totalH - 0.14 * S, 0);
  animGroup.add(portalRing);
  portalRingGeo.dispose();

  const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const moteCoords = [
    [-0.14, -0.05, 0.10],
    [0.13, -0.02, -0.11],
    [0.09, -0.08, 0.14],
    [-0.11, -0.06, -0.12]
  ];
  for (let i = 0; i < moteCoords.length; i++) {
    const [mx, my, mz] = moteCoords[i];
    const mote = makeMesh(`warp_mote_${i + 1}`, moteGeo, matGlow, false);
    mote.position.set(mx * S, L.totalH + my * S, mz * S);
    mote.rotation.set(0.4 * i, 0.9 * i, 0.2 * i);
    mote.userData.allowFloat = true;
    animGroup.add(mote);
  }
  moteGeo.dispose();

  if (L.hasServiceRig) {
    const yGaugeBase = L.yMidBand + 0.12 * S;
    const gaugeNeckGeo = makeTaperedTube([
      [L.rShaft - 0.025 * S, yGaugeBase, 0.04 * S],
      [L.rShaft + 0.085 * S, yGaugeBase + 0.01 * S, 0.05 * S],
      [L.rShaft + 0.125 * S, yGaugeBase + 0.09 * S, 0.05 * S]
    ], [0.030 * S, 0.024 * S, 0.024 * S], 12, 10);
    const gaugeNeck = markNamedPart(makeMesh('pipe_gauge_neck', gaugeNeckGeo, matMetal));
    animGroup.add(gaugeNeck);
    gaugeNeckGeo.dispose();

    const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.036 * S],
      [L.rGauge, -0.036 * S],
      [L.rGauge + 0.008 * S, -0.012 * S],
      [L.rGauge + 0.008 * S, 0.024 * S],
      [L.rGauge - 0.010 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 22, null, 38));
    const gaugeBody = markNamedPart(makeMesh('pipe_gauge_body', gaugeBodyGeo, matMetal));
    gaugeBody.rotation.x = Math.PI / 2;
    gaugeBody.position.set(L.rShaft + 0.125 * S, yGaugeBase + 0.16 * S, 0.05 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_pipe_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.45;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2E9E47';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.8, Math.PI * 1.9);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.9, Math.PI * 2.25);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#242A32';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.44);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#242A32';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + rad * 0.48, rad * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.08 });
    mountSurfaceDecal('pipe_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.68, L.rGauge * 1.68], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.008 * S, 20);
    const gaugeLens = makeMesh('pipe_gauge_lens', lensGeo, matGlass, false);
    gaugeLens.rotation.x = Math.PI / 2;
    gaugeLens.position.set(L.rShaft + 0.125 * S, yGaugeBase + 0.16 * S, 0.05 * S + 0.044 * S);
    animGroup.add(gaugeLens);
    lensGeo.dispose();

    const yValve = L.yMidBand;
    const valveBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.062 * S, 0],
      [0.054 * S, 0.075 * S],
      [0.024 * S, 0.082 * S],
      [0.024 * S, 0.145 * S],
      [0, 0.145 * S]
    ], 16, null, 38));
    const valveBoss = markNamedPart(makeMesh('pipe_valve_stem', valveBossGeo, matMetal));
    valveBoss.rotation.z = Math.PI / 2;
    valveBoss.position.set(-(L.rShaft - 0.015 * S), yValve, 0);
    animGroup.add(valveBoss);
    valveBossGeo.dispose();

    const valveX = -(L.rShaft + 0.12 * S);
    const wheelGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 10, 22);
    const valveWheel = markNamedPart(makeMesh('pipe_valve_wheel', wheelGeo, matValve));
    valveWheel.rotation.y = Math.PI / 2;
    valveWheel.position.set(valveX, yValve, 0);
    animGroup.add(valveWheel);
    wheelGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      makeStrutBetween(
        `pipe_valve_spoke_${i + 1}`,
        [valveX, yValve, 0],
        [valveX, yValve + Math.sin(a) * L.rValve, Math.cos(a) * L.rValve],
        0.012 * S,
        matValve,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
    const valveCapGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.028 * S, 12));
    const valveCap = makeMesh('pipe_valve_cap', valveCapGeo, matMetal);
    valveCap.rotation.z = Math.PI / 2;
    valveCap.position.set(valveX - 0.012 * S, yValve, 0);
    animGroup.add(valveCap);
    valveCapGeo.dispose();

    const backConduitGeo = makeTaperedTube([
      [0.09 * S, L.yShaftBot + L.flangeH * 0.7, -(L.rShaft - 0.02 * S)],
      [0.09 * S, L.yShaftBot + L.flangeH + 0.06 * S, -(L.rShaft + 0.065 * S)],
      [0.09 * S, L.yCollarBot - 0.06 * S, -(L.rShaft + 0.065 * S)],
      [0.09 * S, L.yCollarBot + 0.03 * S, -(L.rShaft - 0.01 * S)]
    ], 0.030 * S, 18, 10);
    const backConduit = markNamedPart(makeMesh('pipe_back_conduit', backConduitGeo, matIron));
    animGroup.add(backConduit);
    backConduitGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.095 * S, 0.008 * S, 1, 2.6));
    for (const [bIdx, by] of [[1, L.yMidBand - 0.16 * S], [2, L.yMidBand + 0.18 * S]]) {
      const br = makeMesh(`pipe_back_bracket_${bIdx}`, bracketGeo, matMetal);
      br.position.set(0.09 * S, by, -(L.rShaft + 0.038 * S));
      animGroup.add(br);
    }
    bracketGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, 0.036 * S, 0.010 * S, 1, 2.6));
    const backPlate = markNamedPart(makeMesh('pipe_back_plate', backPlateGeo, matIron));
    backPlate.position.set(-0.08 * S, L.yCollarBot + L.collarH * 0.50, -(L.rCollar - 0.002 * S));
    animGroup.add(backPlate);
    backPlateGeo.dispose();
  }

  addSocket('entry_port', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['character_rider', 'pickup', 'vfx_status', 'pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('interior_socket', animGroup, [0, L.totalH - 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_warp_pipe_body',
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