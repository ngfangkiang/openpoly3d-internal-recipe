// Asset: copper_pipe | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'copper_pipe',
  name: 'Copper Pipe',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pipe_connector', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['copper', 'pipe', 'plumbing', 'industrial', 'steampunk', 'crafting', 'valve', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    entry_port: 'Left flanged pipe coupling (-X) for modular copper pipe daisy-chaining',
    exit_port: 'Right flanged pipe coupling (+X) for modular copper pipe daisy-chaining',
    top_stack: 'Top manifold mount for steam relief VFX or small industrial accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_copper',
      options: ['burnished_copper', 'verdigris_aged', 'boiler_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeLength: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.80,
      max: 1.60,
      step: 0.10
    },
    hasValveAssembly: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasElbowBypass: {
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
      label: 'Burnished Valve Pipe',
      values: { colorway: 'burnished_copper', accentColor: '', pipeLength: 1.20, hasValveAssembly: true, hasElbowBypass: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Straight Coupling',
      values: { colorway: 'verdigris_aged', accentColor: '', pipeLength: 0.80, hasValveAssembly: false, hasElbowBypass: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Boiler Manifold',
      values: { colorway: 'boiler_brass', accentColor: '', pipeLength: 1.60, hasValveAssembly: true, hasElbowBypass: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Pressurized Steam Line',
      values: { colorway: 'burnished_copper', accentColor: '#FF9E2C', pipeLength: 1.30, hasValveAssembly: true, hasElbowBypass: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bypass Loop Conduit',
      values: { colorway: 'verdigris_aged', accentColor: '#00E5FF', pipeLength: 1.10, hasValveAssembly: false, hasElbowBypass: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_pressure_gauge',
    'cast_iron_valve_wheel',
    'copper_boiler_tank',
    'industrial_pipe_elbow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_copper', 'verdigris_aged', 'boiler_brass'], 'burnished_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeLength = clamp(options.pipeLength, 0.80, 1.60, 1.20);
  const hasValveAssembly = options.hasValveAssembly !== undefined ? Boolean(options.hasValveAssembly) : true;
  const hasElbowBypass = options.hasElbowBypass !== undefined ? Boolean(options.hasElbowBypass) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pipeLength, hasValveAssembly, hasElbowBypass, nightMode, scale: scaleVal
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
    burnished_copper: { copper: '#C86D44', brass: '#D4A24C', iron: '#3A414A', plinth: '#6E7682', enamel: '#C93B4B', glow: '#FF9E2C' },
    verdigris_aged:   { copper: '#9F6B54', brass: '#5D9C8B', iron: '#343C46', plinth: '#666E78', enamel: '#2F6FD6', glow: '#00E5FF' },
    boiler_brass:     { copper: '#B8733C', brass: '#E2B34D', iron: '#2E333B', plinth: '#5C636E', enamel: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_copper;
  const enamelHex = resolveHex(accentColor, pal.enamel);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = pipeLength * S;
  const halfLen = len * 0.5;
  const rPipe = 0.105 * S;
  const rFlange = rPipe * 1.56;
  const flangeThick = 0.036 * S;
  const pipeCenterY = 0.30 * S;
  const plinthH = 0.048 * S;
  const plinthW = 0.175 * S;
  const plinthD = 0.34 * S;
  const saddleX = Math.max(0.24 * S, halfLen * 0.56);
  const rCollar = rPipe * 1.24;
  const collarW = 0.17 * S;
  const valveTopY = pipeCenterY + rPipe + 0.225 * S;
  const rWheel = 0.145 * S;
  const rGauge = 0.072 * S;
  const rBypass = 0.032 * S;

  const L = strictLayout({
    S, len, halfLen, rPipe, rFlange, flangeThick, pipeCenterY,
    plinthH, plinthW, plinthD, saddleX, rCollar, collarW,
    valveTopY, rWheel, rGauge, rBypass, hasValveAssembly, hasElbowBypass
  });

  const matCopper = makeMat('mat_copper_pipe', 'primary_surface', {
    color: pal.copper,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_pipe_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_pipe_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matPlinth = makeMat('mat_pipe_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matEnamel = makeMat('mat_valve_enamel', 'secondary_trim', {
    color: enamelHex,
    roughness: 0.42,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_pipe_glow', 'emissive_core', {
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

  const matStencilDecal = makeCanvasDecal('mat_pipe_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 24, 16, 0.82)';
    ctx2d.fillRect(6, 10, w - 12, h - 20);
    ctx2d.strokeStyle = '#E8C078';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 14, w - 20, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CU-04', 24, h * 0.52, w * 0.48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.62, h * 0.36);
    ctx2d.lineTo(w * 0.78, h * 0.36);
    ctx2d.lineTo(w * 0.78, h * 0.24);
    ctx2d.lineTo(w * 0.90, h * 0.50);
    ctx2d.lineTo(w * 0.78, h * 0.76);
    ctx2d.lineTo(w * 0.78, h * 0.64);
    ctx2d.lineTo(w * 0.62, h * 0.64);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });

  const matGaugeDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.15, Math.PI * 0.22);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2E333B';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.64, cy + Math.sin(ang) * rad * 0.64);
      ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + rad * 0.42, rad * 0.9);
    const nAng = -Math.PI * 0.28;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(nAng) * rad * 0.16, cy - Math.sin(nAng) * rad * 0.16);
    ctx2d.lineTo(cx + Math.cos(nAng) * rad * 0.68, cy + Math.sin(nAng) * rad * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.35,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.85 : 0.04,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_copper;
    const eHex = rHex(applied.accentColor, p.enamel);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_copper_pipe) matByName.mat_copper_pipe.color.set(p.copper);
    if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
    if (matByName.mat_pipe_iron) matByName.mat_pipe_iron.color.set(p.iron);
    if (matByName.mat_pipe_plinth) matByName.mat_pipe_plinth.color.set(p.plinth);
    if (matByName.mat_valve_enamel) matByName.mat_valve_enamel.color.set(eHex);
    if (matByName.mat_pipe_glow) {
      matByName.mat_pipe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pipe_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_pipe_glow, gHex, 1.35);
    }
    if (matByName.mat_gauge_dial_decal) {
      setDayEmissive(matByName.mat_gauge_dial_decal, gHex, 0.04);
      setNightEmissive(matByName.mat_gauge_dial_decal, gHex, 0.85);
    }
  });

  const radialSeg = lodSeg(24, 14);
  const boreR = L.rPipe * 0.72;
  const innerSpan = L.halfLen - L.flangeThick * 0.65;
  const barrelProfile = [
    [0, -L.halfLen + 0.022 * S],
    [boreR, -L.halfLen + 0.022 * S],
    [boreR, -L.halfLen],
    [L.rPipe * 1.06, -L.halfLen],
    [L.rPipe * 1.06, -innerSpan],
    [L.rPipe, -innerSpan + 0.015 * S],
    [L.rPipe, -L.collarW * 0.55],
    [L.rPipe * 1.04, -L.collarW * 0.50],
    [L.rPipe * 1.04, L.collarW * 0.50],
    [L.rPipe, L.collarW * 0.55],
    [L.rPipe, innerSpan - 0.015 * S],
    [L.rPipe * 1.06, innerSpan],
    [L.rPipe * 1.06, L.halfLen],
    [boreR, L.halfLen],
    [boreR, L.halfLen - 0.022 * S],
    [0, L.halfLen - 0.022 * S]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, radialSeg, null, 38);
  const barrelMesh = markNamedPart(makeMesh('copper_pipe_barrel', barrelGeo, matCopper));
  barrelMesh.rotation.z = -Math.PI * 0.5;
  barrelMesh.position.set(0, L.pipeCenterY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -L.collarW * 0.5],
    [L.rPipe * 0.96, -L.collarW * 0.5],
    [L.rCollar, -L.collarW * 0.44],
    [L.rCollar, -L.collarW * 0.30],
    [L.rCollar * 0.94, -L.collarW * 0.24],
    [L.rCollar * 0.94, L.collarW * 0.24],
    [L.rCollar, L.collarW * 0.30],
    [L.rCollar, L.collarW * 0.44],
    [L.rPipe * 0.96, L.collarW * 0.5],
    [0, L.collarW * 0.5]
  ], radialSeg, null, 35);
  const collarMesh = markNamedPart(makeMesh('pipe_center_collar', collarGeo, matBrass));
  collarMesh.rotation.z = -Math.PI * 0.5;
  collarMesh.position.set(0, L.pipeCenterY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -L.flangeThick * 0.5],
    [boreR * 1.04, -L.flangeThick * 0.5],
    [L.rFlange * 0.95, -L.flangeThick * 0.5],
    [L.rFlange, -L.flangeThick * 0.32],
    [L.rFlange, L.flangeThick * 0.32],
    [L.rFlange * 0.95, L.flangeThick * 0.5],
    [L.rPipe * 1.18, L.flangeThick * 0.5],
    [L.rPipe * 1.12, L.flangeThick * 0.78],
    [0, L.flangeThick * 0.78]
  ], radialSeg, null, 35);
  const hexBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.flangeThick + 0.022 * S, 6);
  const rBoltRing = (L.rPipe + L.rFlange) * 0.52;

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'l' : 'r';
    const fx = sx * (L.halfLen - L.flangeThick * 0.52);
    const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matBrass));
    flange.rotation.z = sx < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    flange.position.set(fx, L.pipeCenterY, 0);
    animGroup.add(flange);

    for (let bi = 0; bi < 6; bi++) {
      const ang = (bi / 6) * Math.PI * 2 + Math.PI / 6;
      const bolt = makeMesh(`flange_bolt_${tag}_${bi + 1}`, hexBoltGeo, matIron);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(fx, L.pipeCenterY + Math.sin(ang) * rBoltRing, Math.cos(ang) * rBoltRing);
      animGroup.add(bolt);
    }
    void sideIdx;
  }
  flangeGeo.dispose();
  hexBoltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, 2.5));
  const cradleTopY = L.pipeCenterY - L.rPipe * 0.58;
  const cradleH = cradleTopY - L.plinthH + 0.016 * S;
  const cradleProfile = [
    [-L.plinthD * 0.36, 0],
    [L.plinthD * 0.36, 0],
    [L.rPipe * 1.18, cradleH],
    [L.rPipe * 0.76, cradleH],
    [L.rPipe * 0.52, cradleH - 0.032 * S],
    [-L.rPipe * 0.52, cradleH - 0.032 * S],
    [-L.rPipe * 0.76, cradleH],
    [-L.rPipe * 1.18, cradleH]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradleProfile, 0.072 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const clampArcGeo = new THREE.TorusGeometry(L.rPipe + 0.012 * S, 0.015 * S, 8, lodSeg(18, 12), Math.PI);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  const anchorBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const px = sx * L.saddleX;

    const plinth = markNamedPart(makeMesh(`pipe_plinth_${tag}`, plinthGeo, matPlinth));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cradle = markNamedPart(makeMesh(`pipe_saddle_${tag}`, cradleGeo, matIron));
    cradle.position.set(px, L.plinthH - 0.008 * S, 0);
    animGroup.add(cradle);

    const clampArc = makeMesh(`pipe_clamp_${tag}`, clampArcGeo, matIron);
    clampArc.rotation.y = Math.PI * 0.5;
    clampArc.position.set(px, L.pipeCenterY, 0);
    animGroup.add(clampArc);

    for (const sz of [-1, 1]) {
      const lug = makeMesh(`pipe_clamp_lug_${tag}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matBrass);
      lug.position.set(px, L.pipeCenterY - 0.004 * S, sz * (L.rPipe + 0.026 * S));
      animGroup.add(lug);

      for (const bx of [-1, 1]) {
        const ab = makeMesh(`plinth_bolt_${tag}_${sz > 0 ? 'f' : 'b'}_${bx > 0 ? 'o' : 'i'}`, anchorBoltGeo, matIron);
        ab.position.set(px + bx * (L.plinthW * 0.34), L.plinthH + 0.004 * S, sz * (L.plinthD * 0.38));
        animGroup.add(ab);
      }
    }
  }
  plinthGeo.dispose();
  cradleGeo.dispose();
  clampArcGeo.dispose();
  lugGeo.dispose();
  anchorBoltGeo.dispose();

  mountSurfaceDecal('pipe_flow_stencil', barrelMesh, matStencilDecal, [0.18 * S, 0.09 * S], {
    face: '+z',
    offsetUV: [-L.saddleX * 0.45, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasValveAssembly) {
    const bonnetBaseY = L.pipeCenterY + L.rPipe * 0.84;
    const bonnetH = L.valveTopY - bonnetBaseY - 0.042 * S;
    const bonnetGeo = makeLatheProfile([
      [0, 0],
      [0.064 * S, 0],
      [0.068 * S, bonnetH * 0.22],
      [0.044 * S, bonnetH * 0.34],
      [0.040 * S, bonnetH * 0.72],
      [0.052 * S, bonnetH * 0.80],
      [0.052 * S, bonnetH * 0.94],
      [0.022 * S, bonnetH],
      [0, bonnetH]
    ], lodSeg(18, 12), null, 35);
    const bonnet = markNamedPart(makeMesh('valve_bonnet', bonnetGeo, matBrass));
    bonnet.position.set(0, bonnetBaseY, 0);
    animGroup.add(bonnet);
    bonnetGeo.dispose();

    const nutGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.032 * S, 6);
    const packNut = makeMesh('valve_packing_nut', nutGeo, matIron);
    packNut.position.set(0, bonnetBaseY + bonnetH * 0.84, 0);
    animGroup.add(packNut);
    nutGeo.dispose();

    const stemGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.075 * S, 10);
    const stem = makeMesh('valve_stem', stemGeo, matBrass);
    stem.position.set(0, L.valveTopY - 0.028 * S, 0);
    animGroup.add(stem);
    stemGeo.dispose();

    const wheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.valveTopY, 0], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 10, lodSeg(24, 16));
    const rimMesh = markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matEnamel));
    rimMesh.rotation.x = Math.PI * 0.5;
    wheelPivot.add(rimMesh);
    rimGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, -0.022 * S],
      [0.034 * S, -0.022 * S],
      [0.038 * S, 0.008 * S],
      [0.024 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 12, null, 35);
    const hubMesh = makeMesh('valve_wheel_hub', hubGeo, matBrass);
    wheelPivot.add(hubMesh);
    hubGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const ang = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
      makeStrutBetween(
        `valve_spoke_${si + 1}`,
        [Math.cos(ang) * 0.022 * S, 0, Math.sin(ang) * 0.022 * S],
        [Math.cos(ang) * (L.rWheel - 0.010 * S), 0, Math.sin(ang) * (L.rWheel - 0.010 * S)],
        [0.011 * S, 0.009 * S],
        matEnamel,
        { embed: 0.012 * S, radialSeg: 8, parent: wheelPivot }
      );
    }

    const gaugeX = 0.145 * S;
    const gaugeY = L.pipeCenterY + L.rPipe + 0.075 * S;
    const gaugeZ = L.rPipe * 0.96;
    const gaugeStemGeo = makeTaperedTube([
      [0.045 * S, L.pipeCenterY + L.rPipe * 0.55, L.rPipe * 0.45],
      [0.095 * S, L.pipeCenterY + L.rPipe * 0.85, gaugeZ * 0.82],
      [gaugeX, gaugeY - L.rGauge * 0.82, gaugeZ]
    ], [0.018 * S, 0.015 * S, 0.015 * S], 10, 10);
    const gaugeStem = makeMesh('gauge_elbow_stem', gaugeStemGeo, matBrass);
    animGroup.add(gaugeStem);
    gaugeStemGeo.dispose();

    const gaugeCaseGeo = makeLatheProfile([
      [0, -0.024 * S],
      [L.rGauge * 0.92, -0.024 * S],
      [L.rGauge, -0.016 * S],
      [L.rGauge, 0.018 * S],
      [L.rGauge * 1.06, 0.024 * S],
      [L.rGauge * 0.96, 0.030 * S],
      [L.rGauge * 0.86, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(20, 14), null, 35);
    const gaugeCase = markNamedPart(makeMesh('pressure_gauge_case', gaugeCaseGeo, matBrass));
    gaugeCase.rotation.x = Math.PI * 0.5;
    gaugeCase.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const dialSize = L.rGauge * 1.66;
    mountSurfaceDecal('pressure_gauge_dial', gaugeCase, matGaugeDecal, [dialSize, dialSize], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const lensGeo = makeLatheProfile([
      [0, 0.012 * S],
      [L.rGauge * 0.55, 0.009 * S],
      [L.rGauge * 0.88, 0.0],
      [0, 0.0]
    ], lodSeg(18, 12));
    const lensMesh = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(gaugeX, gaugeY, gaugeZ + 0.027 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();
  }

  if (L.hasElbowBypass) {
    const bpSpanX = L.saddleX * 0.56;
    const bpBackZ = -(L.rPipe + 0.115 * S);
    const bpTopY = L.pipeCenterY + L.rPipe * 0.72;
    const bpMidY = L.pipeCenterY + 0.035 * S;

    const bypassGeo = makeTaperedTube([
      [-bpSpanX, bpMidY, -L.rPipe * 0.65],
      [-bpSpanX, bpMidY, bpBackZ],
      [-bpSpanX * 0.72, bpTopY, bpBackZ],
      [bpSpanX * 0.72, bpTopY, bpBackZ],
      [bpSpanX, bpMidY, bpBackZ],
      [bpSpanX, bpMidY, -L.rPipe * 0.65]
    ], L.rBypass, 22, 10);
    const bypassMesh = markNamedPart(makeMesh('pipe_bypass_loop', bypassGeo, matCopper));
    animGroup.add(bypassMesh);
    bypassGeo.dispose();

    const unionNutGeo = new THREE.CylinderGeometry(L.rBypass * 1.48, L.rBypass * 1.48, 0.032 * S, 6);
    for (const sx of [-1, 1]) {
      const nut = makeMesh(`bypass_union_${sx < 0 ? 'l' : 'r'}`, unionNutGeo, matBrass);
      nut.rotation.x = Math.PI * 0.5;
      nut.position.set(sx * bpSpanX, bpMidY, -L.rPipe * 0.98);
      animGroup.add(nut);
    }
    unionNutGeo.dispose();

    const sightLen = bpSpanX * 0.72;
    const glowCoreGeo = new THREE.CylinderGeometry(L.rBypass * 0.76, L.rBypass * 0.76, sightLen, 10);
    const glowCore = markNamedPart(makeMesh('pipe_sight_fluid', glowCoreGeo, matGlow, false));
    glowCore.rotation.z = Math.PI * 0.5;
    glowCore.position.set(0, bpTopY, bpBackZ);
    animGroup.add(glowCore);
    glowCoreGeo.dispose();

    const sightGlassGeo = new THREE.CylinderGeometry(L.rBypass * 1.18, L.rBypass * 1.18, sightLen, 12);
    const sightGlass = makeMesh('pipe_sight_glass', sightGlassGeo, matGlass, false);
    sightGlass.rotation.z = Math.PI * 0.5;
    sightGlass.position.set(0, bpTopY, bpBackZ);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    const capGeo = new THREE.CylinderGeometry(L.rBypass * 1.38, L.rBypass * 1.38, 0.024 * S, 10);
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`sight_cap_${sx < 0 ? 'l' : 'r'}`, capGeo, matBrass);
      cap.rotation.z = Math.PI * 0.5;
      cap.position.set(sx * (sightLen * 0.5), bpTopY, bpBackZ);
      animGroup.add(cap);
    }
    capGeo.dispose();

    for (let ri = 0; ri < 3; ri++) {
      const ang = (ri / 3) * Math.PI * 2 + Math.PI / 6;
      const rGuard = L.rBypass * 1.34;
      makeStrutBetween(
        `sight_guard_${ri + 1}`,
        [-sightLen * 0.5, bpTopY + Math.sin(ang) * rGuard, bpBackZ + Math.cos(ang) * rGuard],
        [sightLen * 0.5, bpTopY + Math.sin(ang) * rGuard, bpBackZ + Math.cos(ang) * rGuard],
        0.0055 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const ventGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.026 * S, 0.036 * S],
      [0.034 * S, 0.044 * S],
      [0.028 * S, 0.056 * S],
      [0, 0.056 * S]
    ], 12, null, 35);
    const vent = makeMesh('pipe_relief_vent', ventGeo, matBrass);
    vent.position.set(-bpSpanX * 0.55, bpTopY + L.rBypass * 0.72, bpBackZ);
    animGroup.add(vent);
    ventGeo.dispose();
  }

  addSocket('entry_port', animGroup, [-L.halfLen, L.pipeCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('exit_port', animGroup, [L.halfLen, L.pipeCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('top_stack', animGroup, [0, L.hasValveAssembly ? L.valveTopY + 0.03 * S : L.pipeCenterY + L.rCollar, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_copper_pipe_body',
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