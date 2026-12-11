// Asset: shattered_picture_frame | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tabletop shattered wooden picture frame with fractured corner, jagged glass shards, rear hinged clue door & optional floor debris.

export const meta = {
  id: 'shattered_picture_frame',
  name: 'Shattered Picture Frame',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_compartment', 'story_prop', 'customizable_colorway'],
  sceneTags: ['debris', 'shattered', 'frame', 'picture', 'glass', 'mystery', 'ruin', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside rear recessed backing compartment for hidden notes, keys, or glowing clues',
    top_stack: 'Top center of upper frame molding for small cobwebs, tags, or perched props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_walnut',
      options: ['vintage_walnut', 'gilded_manor', 'charred_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.78,
      step: 0.02
    },
    hasFloorShards: {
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
      label: 'Vintage Shattered Frame',
      values: { colorway: 'vintage_walnut', accentColor: '', frameWidth: 0.58, hasFloorShards: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Charred Frame',
      values: { colorway: 'charred_ruin', accentColor: '', frameWidth: 0.44, hasFloorShards: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Portrait',
      values: { colorway: 'gilded_manor', accentColor: '', frameWidth: 0.78, hasFloorShards: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Spectral Clue Reveal',
      values: { colorway: 'charred_ruin', accentColor: '#00E5FF', frameWidth: 0.60, hasFloorShards: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean-Floor Frame',
      values: { colorway: 'gilded_manor', accentColor: '#FF9E2C', frameWidth: 0.72, hasFloorShards: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'broken_wall_mirror',
    'dusty_clue_dossier',
    'cracked_glass_lantern',
    'splintered_wooden_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_walnut', 'gilded_manor', 'charred_ruin'], 'vintage_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.44, 0.78, 0.58);
  const hasFloorShards = options.hasFloorShards !== undefined ? Boolean(options.hasFloorShards) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasFloorShards, openAmount, nightMode, scale: scaleVal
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
    vintage_walnut: { wood: '#7C4F2C', woodDark: '#52321A', matboard: '#E6D9C2', brass: '#D4A24C', iron: '#3A414A', glass: '#A9DCF2', glow: '#FF9E2C' },
    gilded_manor:   { wood: '#6B3624', woodDark: '#472115', matboard: '#EFE4CE', brass: '#E6B84C', iron: '#4A3A2E', glass: '#B8E5F8', glow: '#FF3B6B' },
    charred_ruin:   { wood: '#3E3632', woodDark: '#26211F', matboard: '#B8AEA0', brass: '#8E99A8', iron: '#2B3038', glass: '#92C7DC', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = frameWidth * S;
  const frameH = frameW * 1.24;
  const railW = 0.068 * S;
  const railD = 0.056 * S;
  const plinthW = frameW + 0.084 * S;
  const plinthH = 0.044 * S;
  const plinthD = 0.165 * S;
  const frameBotY = plinthH - 0.008 * S;
  const frameCenterY = frameBotY + frameH * 0.5;
  const innerW = frameW - railW * 2;
  const innerH = frameH - railW * 2;
  const backBoxW = innerW + 0.024 * S;
  const backBoxH = innerH + 0.024 * S;
  const backBoxD = railD * 0.72;
  const backBoxZ = -0.006 * S;
  const backFaceZ = backBoxZ - backBoxD * 0.5;
  const frontFaceZ = backBoxZ + backBoxD * 0.5;
  const doorW = innerW - 0.016 * S;
  const doorH = innerH - 0.016 * S;
  const doorThick = 0.012 * S;
  const shardZ = frontFaceZ + 0.009 * S;
  const rRivet = 0.009 * S;
  const rHinge = 0.007 * S;
  const rWire = 0.0032 * S;
  const rSeal = 0.021 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, frameW, frameH, railW, railD,
    plinthW, plinthH, plinthD, frameBotY, frameCenterY,
    innerW, innerH, backBoxW, backBoxH, backBoxD,
    backBoxZ, backFaceZ, frontFaceZ,
    doorW, doorH, doorThick, shardZ,
    rRivet, rHinge, rWire, rSeal, smooth
  });

  const matWood = makeMat('mat_frame_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_frame_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matMatboard = makeMat('mat_frame_matboard', 'secondary_trim', {
    color: pal.matboard, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_frame_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_frame_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_frame_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_clue_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
    if (matByName.mat_frame_wood_dark) matByName.mat_frame_wood_dark.color.set(p.woodDark);
    if (matByName.mat_frame_matboard) matByName.mat_frame_matboard.color.set(p.matboard);
    if (matByName.mat_frame_brass) matByName.mat_frame_brass.color.set(p.brass);
    if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.iron);
    if (matByName.mat_frame_glass) matByName.mat_frame_glass.color.set(p.glass);
    if (matByName.mat_clue_glow) {
      matByName.mat_clue_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clue_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_clue_glow, gHex, 1.35);
    }
  });

  // 1. Plinth base resting flat on y = 0
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.011 * S, 2, L.smooth, 0.94);
  const plinthMesh = markNamedPart(makeMesh('frame_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, -0.012 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.94, 0.010 * S, L.plinthD * 0.94, 0.003 * S, 1, 2.8));
  const plinthTrim = makeMesh('frame_plinth_trim', plinthTrimGeo, matBrass);
  plinthTrim.position.set(0, L.plinthH * 0.52, -0.012 * S);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  // 2. Sculpted outer frame rails (upper-right corner fractured & slightly jarred)
  const botRailGeo = makeRoundedBox(L.frameW, L.railW, L.railD, 0.010 * S, 2, L.smooth);
  const botRail = markNamedPart(makeMesh('frame_rail_bottom', botRailGeo, matWood));
  botRail.position.set(0, L.frameBotY + L.railW * 0.5, 0);
  animGroup.add(botRail);
  botRailGeo.dispose();

  const leftRailGeo = makeRoundedBox(L.railW, L.frameH - L.railW * 1.4, L.railD, 0.010 * S, 2, L.smooth);
  const leftRail = markNamedPart(makeMesh('frame_rail_left', leftRailGeo, matWood));
  leftRail.position.set(-L.frameW * 0.5 + L.railW * 0.5, L.frameCenterY, 0);
  animGroup.add(leftRail);
  leftRailGeo.dispose();

  const topMainW = L.frameW * 0.68;
  const topMainGeo = makeRoundedBox(topMainW, L.railW, L.railD, 0.010 * S, 2, L.smooth);
  const topMain = markNamedPart(makeMesh('frame_rail_top_main', topMainGeo, matWood));
  topMain.position.set(-L.frameW * 0.5 + topMainW * 0.5, L.frameBotY + L.frameH - L.railW * 0.5, 0);
  animGroup.add(topMain);
  topMainGeo.dispose();

  const topBreakW = L.frameW * 0.34;
  const topBreakGeo = bakeConvexEdgeHighlight(makeRoundedBox(topBreakW, L.railW * 0.96, L.railD * 0.96, 0.008 * S, 1, 2.6));
  const topBreak = markNamedPart(makeMesh('frame_rail_top_fractured', topBreakGeo, matWood));
  topBreak.position.set(L.frameW * 0.5 - topBreakW * 0.48, L.frameBotY + L.frameH - L.railW * 0.44, 0.004 * S);
  topBreak.rotation.set(0.03, -0.04, -0.075);
  animGroup.add(topBreak);
  topBreakGeo.dispose();

  const rightLowerH = (L.frameH - L.railW * 1.4) * 0.66;
  const rightLowerGeo = makeRoundedBox(L.railW, rightLowerH, L.railD, 0.010 * S, 2, L.smooth);
  const rightLower = markNamedPart(makeMesh('frame_rail_right_lower', rightLowerGeo, matWood));
  rightLower.position.set(L.frameW * 0.5 - L.railW * 0.5, L.frameBotY + L.railW * 0.7 + rightLowerH * 0.5, 0);
  animGroup.add(rightLower);
  rightLowerGeo.dispose();

  const rightUpperH = (L.frameH - L.railW * 1.4) * 0.36;
  const rightUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.96, rightUpperH, L.railD * 0.96, 0.008 * S, 1, 2.6));
  const rightUpper = markNamedPart(makeMesh('frame_rail_right_fractured', rightUpperGeo, matWood));
  rightUpper.position.set(L.frameW * 0.5 - L.railW * 0.44, L.frameBotY + L.frameH - L.railW * 0.72 - rightUpperH * 0.46, 0.004 * S);
  rightUpper.rotation.set(0.02, -0.03, -0.065);
  animGroup.add(rightUpper);
  rightUpperGeo.dispose();

  // Inner brass fillet strips (stepped cleanly in Z from rails)
  const filletT = 0.013 * S;
  const filletD = 0.016 * S;
  const filletZ = L.railD * 0.5 - 0.012 * S;
  const filletHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + filletT * 2, filletT, filletD, 0.003 * S, 1, 2.8));
  const filletVGeo = bakeConvexEdgeHighlight(makeRoundedBox(filletT, L.innerH, filletD, 0.003 * S, 1, 2.8));
  for (const [tag, fy] of [['bot', L.frameBotY + L.railW - filletT * 0.3], ['top', L.frameBotY + L.frameH - L.railW + filletT * 0.3]]) {
    const f = makeMesh(`frame_fillet_${tag}`, filletHGeo, matBrass);
    f.position.set(0, fy, filletZ);
    animGroup.add(f);
  }
  for (const [tag, fx] of [['left', -L.innerW * 0.5 - filletT * 0.3], ['right', L.innerW * 0.5 + filletT * 0.3]]) {
    const f = makeMesh(`frame_fillet_${tag}`, filletVGeo, matBrass);
    f.position.set(fx, L.frameCenterY, filletZ);
    animGroup.add(f);
  }
  filletHGeo.dispose();
  filletVGeo.dispose();

  // 3. Chunky brass L-corner brackets + domed rivets
  const bracketPts = [
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S],
    [0.032 * S, 0.032 * S], [0.032 * S, 0.095 * S], [0, 0.095 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.014 * S, 0.0035 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const corners = [
    ['bl', -L.frameW * 0.5 - 0.004 * S, L.frameBotY - 0.004 * S, 0, 0],
    ['br',  L.frameW * 0.5 + 0.004 * S, L.frameBotY - 0.004 * S, Math.PI * 0.5, 0],
    ['tl', -L.frameW * 0.5 - 0.004 * S, L.frameBotY + L.frameH + 0.004 * S, -Math.PI * 0.5, 0],
    ['tr',  L.frameW * 0.5 + 0.010 * S, L.frameBotY + L.frameH + 0.008 * S, Math.PI, -0.09]
  ];
  for (const [cTag, cx, cy, rotZ, jarZ] of corners) {
    const brk = makeMesh(`frame_corner_bracket_${cTag}`, bracketGeo, matBrass);
    brk.position.set(cx, cy, L.railD * 0.5 + 0.001 * S);
    brk.rotation.z = rotZ + jarZ;
    animGroup.add(brk);

    const sx = cx < 0 ? 1 : -1;
    const sy = cy < L.frameCenterY ? 1 : -1;
    const riv = makeMesh(`frame_corner_rivet_${cTag}`, rivetGeo, matIron);
    riv.position.set(cx + sx * 0.022 * S, cy + sy * 0.022 * S, L.railD * 0.5 + 0.014 * S);
    animGroup.add(riv);
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 4. Recessed backing housing (hollow cavity on -Z rear) + front portrait decal
  const backBoxGeo = makeRecessedPanel(L.backBoxW, L.backBoxH, L.backBoxD, 0.028 * S, L.backBoxD * 0.62, 0.005 * S, { upAxis: '-z' });
  const backBox = markNamedPart(makeMesh('frame_backing_housing', backBoxGeo, matWoodDark));
  backBox.position.set(0, L.frameCenterY, L.backBoxZ);
  animGroup.add(backBox);
  backBoxGeo.dispose();

  const matboardGeo = makeRoundedBox(L.innerW + 0.008 * S, L.innerH + 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const matboard = markNamedPart(makeMesh('frame_matboard', matboardGeo, matMatboard));
  matboard.position.set(0, L.frameCenterY, L.frontFaceZ + 0.004 * S);
  animGroup.add(matboard);
  matboardGeo.dispose();

  const matPortraitDecal = makeCanvasDecal('mat_portrait_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#2B354B');
    grad.addColorStop(0.55, '#5E687D');
    grad.addColorStop(1, '#3D3734');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    // Stylized manor silhouette & moon
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, h * 0.24, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#252A36';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.58, w * 0.55, h * 0.70);
    ctx2d.quadraticCurveTo(w * 0.80, h * 0.62, w, h * 0.72);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    // Stylized silhouette portrait bust in foreground
    ctx2d.fillStyle = '#191D26';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.44, h * 0.48, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.44, h * 0.80, w * 0.28, h * 0.22, 0, Math.PI, Math.PI * 2);
    ctx2d.fill();

    // Torn scratch & impact spiderweb fractures
    ctx2d.strokeStyle = '#E6D9C2';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.62, h * 0.34);
    ctx2d.lineTo(w * 0.34, h * 0.68);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(220, 240, 255, 0.75)';
    ctx2d.lineWidth = 3;
    const ix = w * 0.58;
    const iy = h * 0.42;
    for (const [tx, ty] of [[0.10, 0.18], [0.92, 0.14], [0.96, 0.64], [0.74, 0.95], [0.18, 0.88], [0.05, 0.52]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ix, iy);
      ctx2d.lineTo(w * tx, h * ty);
      ctx2d.stroke();
    }

    // Subtle vintage plaque border
    ctx2d.strokeStyle = '#C9A258';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E6D9C2';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EST. 1894', w * 0.5, h - 30, w - 64);
  }, { width: 512, height: 512, roughness: 0.76, metalness: 0.02, transparent: false });

  mountSurfaceDecal('portrait_canvas_decal', matboard, matPortraitDecal, [L.innerW * 0.86, L.innerH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Six jagged beveled glass shards wedged firmly into inner frame rebate
  const hw = L.innerW * 0.5;
  const hh = L.innerH * 0.5;
  const shardSpecs = [
    { name: 'glass_shard_top_l', pts: [[-hw - 0.014 * S, hh + 0.014 * S], [-hw * 0.08, hh + 0.014 * S], [-hw * 0.34, hh * 0.28], [-hw - 0.014 * S, hh * 0.12]], rx: 0.04, ry: -0.05 },
    { name: 'glass_shard_top_r', pts: [[hw * 0.12, hh + 0.014 * S], [hw + 0.014 * S, hh + 0.014 * S], [hw + 0.014 * S, hh * 0.30], [hw * 0.32, hh * 0.44]], rx: -0.05, ry: 0.06 },
    { name: 'glass_shard_mid_l', pts: [[-hw - 0.014 * S, -hh * 0.04], [-hw * 0.38, -hh * 0.24], [-hw * 0.54, -hh * 0.62], [-hw - 0.014 * S, -hh * 0.78]], rx: 0.03, ry: -0.04 },
    { name: 'glass_shard_mid_r', pts: [[hw + 0.014 * S, hh * 0.08], [hw * 0.42, -hh * 0.16], [hw * 0.58, -hh * 0.54], [hw + 0.014 * S, -hh * 0.66]], rx: -0.04, ry: 0.05 },
    { name: 'glass_shard_bot_l', pts: [[-hw - 0.014 * S, -hh - 0.014 * S], [-hw * 0.06, -hh - 0.014 * S], [-hw * 0.28, -hh * 0.42], [-hw - 0.014 * S, -hh * 0.64]], rx: -0.03, ry: 0.03 },
    { name: 'glass_shard_bot_r', pts: [[hw * 0.14, -hh - 0.014 * S], [hw + 0.014 * S, -hh - 0.014 * S], [hw + 0.014 * S, -hh * 0.52], [hw * 0.28, -hh * 0.48]], rx: 0.05, ry: -0.04 }
  ];
  for (const sh of shardSpecs) {
    const sGeo = makeBeveledExtrude(sh.pts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    const sMesh = markNamedPart(makeMesh(sh.name, sGeo, matGlass, false));
    sMesh.position.set(0, L.frameCenterY, L.shardZ);
    sMesh.rotation.set(sh.rx, sh.ry, 0);
    animGroup.add(sMesh);
    sGeo.dispose();
  }

  // Wood splinter wedged at upper-right fracture gap
  const splinterPts = [[0, 0], [0.058 * S, 0.010 * S], [0.046 * S, 0.024 * S], [-0.006 * S, 0.018 * S]];
  const splinterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(splinterPts, 0.018 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }));
  const splinterMesh = makeMesh('frame_fracture_splinter', splinterGeo, matWoodDark);
  splinterMesh.position.set(L.frameW * 0.14, L.frameBotY + L.frameH - L.railW * 0.62, L.railD * 0.22);
  splinterMesh.rotation.set(0.08, -0.18, -0.34);
  animGroup.add(splinterMesh);
  splinterGeo.dispose();

  // 6. Hidden clue envelope & glowing wax seal inside rear recessed compartment
  const noteGeo = makeRoundedBox(L.doorW * 0.64, L.doorH * 0.46, 0.008 * S, 0.002 * S, 1, 2.4);
  const noteMesh = markNamedPart(makeMesh('hidden_clue_envelope', noteGeo, matMatboard));
  noteMesh.position.set(0, L.frameCenterY - 0.018 * S, L.backFaceZ + L.backBoxD * 0.50);
  noteMesh.rotation.z = 0.06;
  animGroup.add(noteMesh);
  noteGeo.dispose();

  const matClueDecal = makeCanvasDecal('mat_clue_note_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE3C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7C4F2C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B281A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CASE #04', w * 0.5, 64, w - 44);
    ctx2d.fillStyle = '#5C4432';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(32, 92 + i * 28, w - 64 - (i === 3 ? 48 : 0), 8);
    }
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

  mountSurfaceDecal('clue_note_script', noteMesh, matClueDecal, [L.doorW * 0.56, L.doorH * 0.38], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSeal, 0)));
  const sealMesh = markNamedPart(makeMesh('hidden_clue_wax_seal', sealGeo, matGlow, false));
  sealMesh.scale.set(1.0, 1.0, 0.42);
  sealMesh.position.set(0, L.frameCenterY - 0.018 * S, L.backFaceZ + L.backBoxD * 0.42);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  // 7. Hinged rear backing door (door_l_pivot, zeroed rest pose, opens outward -Z)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorW * 0.5, L.frameCenterY, L.backFaceZ - 0.003 * S], {
    role: 'rear_access_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorPanelGeo = makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.003 * S, 1, 2.6);
  const doorPanel = markNamedPart(makeMesh('rear_backing_door', doorPanelGeo, matWoodDark));
  doorPanel.position.set(-L.doorW * 0.5, 0, -L.doorThick * 0.5);
  doorLOffset.add(doorPanel);
  doorPanelGeo.dispose();

  // Turn-button brass latch + glowing clue stud on swinging door edge
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  const latchMesh = makeMesh('rear_door_latch', latchGeo, matBrass);
  latchMesh.position.set(-L.doorW + 0.028 * S, 0, -L.doorThick - 0.004 * S);
  doorLOffset.add(latchMesh);
  latchGeo.dispose();

  const latchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const latchGem = makeMesh('rear_door_latch_gem', latchGemGeo, matGlow, false);
  latchGem.position.set(-L.doorW + 0.028 * S, 0, -L.doorThick - 0.012 * S);
  doorLOffset.add(latchGem);
  latchGemGeo.dispose();

  // Twin brass barrel hinges along door_l_pivot axis
  const hingeGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rHinge, -0.022 * S], [L.rHinge * 1.15, -0.016 * S],
    [L.rHinge, 0], [L.rHinge * 1.15, 0.016 * S], [L.rHinge, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const [hTag, hy] of [['top', L.doorH * 0.28], ['bot', -L.doorH * 0.28]]) {
    const hMesh = makeMesh(`rear_door_hinge_${hTag}`, hingeGeo, matBrass);
    hMesh.position.set(L.doorW * 0.5, L.frameCenterY + hy, L.backFaceZ - 0.005 * S);
    animGroup.add(hMesh);
  }
  hingeGeo.dispose();

  // 8. Rear easel buttress struts (strictly outside rear door swing width) & hanging wire
  const strutX = L.frameW * 0.5 - L.railW * 0.5;
  for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
    makeStrutBetween(
      `rear_easel_strut_${sideTag}`,
      [sgn * strutX, L.plinthH * 0.62, -L.plinthD * 0.44],
      [sgn * strutX, L.frameBotY + L.frameH * 0.46, -L.railD * 0.40],
      [0.014 * S, 0.011 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const wireAnchorY = L.frameBotY + L.frameH * 0.78;
  const wireZ = -L.railD * 0.5 - 0.008 * S;
  const wirePts = [
    [-strutX, wireAnchorY, wireZ],
    [-strutX * 0.45, wireAnchorY + 0.036 * S, wireZ - 0.004 * S],
    [0, wireAnchorY + 0.052 * S, wireZ - 0.006 * S],
    [strutX * 0.45, wireAnchorY + 0.034 * S, wireZ - 0.004 * S],
    [strutX, wireAnchorY - 0.008 * S, wireZ]
  ];
  const wireGeo = makeTaperedTube(wirePts, L.rWire, 14, 6, { capEnds: true });
  const wireMesh = makeMesh('rear_hanging_wire', wireGeo, matIron);
  animGroup.add(wireMesh);
  wireGeo.dispose();

  // 9. Optional scattered floor debris (glass shards, wood chips, brass tack)
  if (hasFloorShards) {
    const floorShards = [
      { name: 'floor_glass_shard_1', pts: [[0, 0], [0.095 * S, 0.018 * S], [0.042 * S, 0.072 * S]], x: -0.14 * S, z: L.plinthD * 0.5 + 0.075 * S, ry: 0.35 },
      { name: 'floor_glass_shard_2', pts: [[0, 0], [0.082 * S, -0.012 * S], [0.054 * S, 0.068 * S], [-0.010 * S, 0.044 * S]], x: 0.05 * S, z: L.plinthD * 0.5 + 0.115 * S, ry: -0.42 },
      { name: 'floor_glass_shard_3', pts: [[0, 0], [0.068 * S, 0.012 * S], [0.022 * S, 0.052 * S]], x: 0.21 * S, z: L.plinthD * 0.5 + 0.068 * S, ry: 1.15 },
      { name: 'floor_glass_shard_4', pts: [[0, 0], [0.056 * S, 0.008 * S], [0.032 * S, 0.046 * S]], x: -0.05 * S, z: L.plinthD * 0.5 + 0.048 * S, ry: 2.20 },
      { name: 'floor_glass_shard_5', pts: [[0, 0], [0.062 * S, -0.008 * S], [0.028 * S, 0.048 * S]], x: 0.14 * S, z: L.plinthD * 0.5 + 0.155 * S, ry: -1.05 }
    ];
    for (const fs of floorShards) {
      const fGeo = makeBeveledExtrude(fs.pts, 0.007 * S, 0.0018 * S, { axis: 'y', bevelSegments: 1 });
      const fMesh = makeMesh(fs.name, fGeo, matGlass, false);
      fMesh.position.set(fs.x, 0.004 * S, fs.z);
      fMesh.rotation.y = fs.ry;
      animGroup.add(fMesh);
      fGeo.dispose();
    }

    const chipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.072 * S, 0.006 * S], [0.058 * S, 0.022 * S], [-0.008 * S, 0.016 * S]],
      0.011 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const chip1 = makeMesh('floor_wood_splinter_1', chipGeo, matWood);
    chip1.position.set(0.24 * S, 0.006 * S, L.plinthD * 0.5 + 0.022 * S);
    chip1.rotation.y = 0.55;
    animGroup.add(chip1);

    const chip2 = makeMesh('floor_wood_splinter_2', chipGeo, matWoodDark);
    chip2.scale.set(0.75, 0.85, 0.80);
    chip2.position.set(-0.22 * S, 0.005 * S, L.plinthD * 0.5 + 0.036 * S);
    chip2.rotation.y = -0.82;
    animGroup.add(chip2);
    chipGeo.dispose();

    const tackGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0], [0.010 * S, 0.004 * S],
      [0.003 * S, 0.004 * S], [0.0015 * S, 0.016 * S], [0, 0.018 * S]
    ], 8);
    const tackMesh = makeMesh('floor_brass_tack', tackGeo, matBrass);
    tackMesh.position.set(0.11 * S, 0.009 * S, L.plinthD * 0.5 + 0.044 * S);
    tackMesh.rotation.set(Math.PI * 0.48, 0.6, 0.25);
    animGroup.add(tackMesh);
    tackGeo.dispose();
  }

  // 10. Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.frameCenterY, L.backFaceZ + L.backBoxD * 0.42], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.frameBotY + L.frameH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_frame_body',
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