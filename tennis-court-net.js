// Asset: tennis_court_net | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Court Net with Catenary Dip & Tension Winch

export const meta = {
  id: 'tennis_court_net',
  name: 'Tennis Court Net',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'court_barrier', 'sports_equipment', 'customizable_colorway'],
  sceneTags: ['tennis', 'net', 'sports', 'court', 'minigame', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    court_center: 'Top center of the net headband for match indicators or floating VFX status',
    post_l_top: 'Left post finial mount for court camera, lamp, or score indicator',
    post_r_top: 'Right post finial mount for court camera, lamp, or score indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wimbledon_green',
      options: ['wimbledon_green', 'us_open_blue', 'roland_clay']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netWidth: {
      type: 'number',
      group: 'proportion',
      default: 4.4,
      min: 3.0,
      max: 6.2,
      step: 0.2
    },
    hasSinglesSticks: {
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
      label: 'Championship Grass Court',
      values: { colorway: 'wimbledon_green', accentColor: '', netWidth: 4.4, hasSinglesSticks: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clay Practice Net',
      values: { colorway: 'roland_clay', accentColor: '', netWidth: 3.0, hasSinglesSticks: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Stadium Doubles Net',
      values: { colorway: 'us_open_blue', accentColor: '', netWidth: 6.2, hasSinglesSticks: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Session LED Court',
      values: { colorway: 'us_open_blue', accentColor: '#00E5FF', netWidth: 4.6, hasSinglesSticks: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Clay Net',
      values: { colorway: 'roland_clay', accentColor: '#FF9E2C', netWidth: 5.2, hasSinglesSticks: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tennis_racket_pro',
    'tennis_umpire_chair',
    'tennis_ball_hopper',
    'court_scoreboard_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wimbledon_green', 'us_open_blue', 'roland_clay'], 'wimbledon_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netWidth = clamp(options.netWidth, 3.0, 6.2, 4.4);
  const hasSinglesSticks = options.hasSinglesSticks !== undefined ? Boolean(options.hasSinglesSticks) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, netWidth, hasSinglesSticks, nightMode, scale: scaleVal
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
    wimbledon_green: { post: '#245B3A', trim: '#2E343D', metal: '#C2CCD6', brass: '#D4A24C', canvas: '#F5F2EA', cord: '#242930', wood: '#C49256', glow: '#38E58C' },
    us_open_blue:    { post: '#2555A1', trim: '#2A303B', metal: '#C8D2DC', brass: '#D8AB54', canvas: '#F6F7FA', cord: '#22272F', wood: '#B9874E', glow: '#00E5FF' },
    roland_clay:     { post: '#9F472D', trim: '#32363E', metal: '#BFC7D0', brass: '#D4A24C', canvas: '#F6EFE4', cord: '#26292E', wood: '#B57F47', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.wimbledon_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spanW = netWidth * S;
  const halfSpan = spanW * 0.5;
  const postH = 1.12 * S;
  const rPost = 0.052 * S;
  const basePadW = 0.24 * S;
  const basePadH = 0.044 * S;
  const basePadD = 0.24 * S;
  const netTopPostY = 1.045 * S;
  const netTopMidY = 0.915 * S;
  const netBotY = 0.055 * S;
  const headbandH = 0.088 * S;
  const headbandT = 0.030 * S;
  const netInnerHalfW = halfSpan - rPost - 0.032 * S;
  const rCable = 0.0075 * S;
  const rCord = 0.0055 * S;
  const winchY = 0.85 * S;
  const stickX = halfSpan * 0.72;
  const rStick = 0.020 * S;
  const rBall = 0.034 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const vCordCount = clamp(Math.round(netWidth * 4.5), 15, 25, 19);

  const L = strictLayout({
    S, spanW, halfSpan, postH, rPost,
    basePadW, basePadH, basePadD,
    netTopPostY, netTopMidY, netBotY,
    headbandH, headbandT, netInnerHalfW,
    rCable, rCord, winchY, stickX, rStick, rBall, smooth, vCordCount
  });

  const evalCatenaryY = (x) => {
    const u = Math.min(1, Math.abs(x) / Math.max(0.001, L.netInnerHalfW));
    return L.netTopMidY + (L.netTopPostY - L.netTopMidY) * (u * u);
  };

  const matPost = makeMat('mat_net_post', 'primary_surface', {
    color: pal.post, roughness: 0.42, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_net_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_net_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_net_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCanvas = makeMat('mat_net_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.78, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCord = makeMat('mat_net_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.86, metalness: 0.02
  });
  const matWood = makeMat('mat_net_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matBall = makeMat('mat_tennis_ball', 'cloth_accent', {
    color: '#D9F238', roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matGlow = makeMat('mat_net_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wimbledon_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_net_post) matByName.mat_net_post.color.set(p.post);
    if (matByName.mat_net_trim) matByName.mat_net_trim.color.set(p.trim);
    if (matByName.mat_net_metal) matByName.mat_net_metal.color.set(p.metal);
    if (matByName.mat_net_brass) matByName.mat_net_brass.color.set(p.brass);
    if (matByName.mat_net_canvas) matByName.mat_net_canvas.color.set(p.canvas);
    if (matByName.mat_net_cord) matByName.mat_net_cord.color.set(p.cord);
    if (matByName.mat_net_wood) matByName.mat_net_wood.color.set(p.wood);
    if (matByName.mat_net_glow) {
      matByName.mat_net_glow.color.set(gHex);
      setDayEmissive(matByName.mat_net_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_net_glow, gHex, 1.45);
    }
  });

  // 1. Left & Right Court Posts (Base Plinth, Collars, Column, Finial Cap, Pulley & Lacing Rod)
  const basePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePadW, L.basePadH, L.basePadD, 0.012 * S, 2, L.smooth));
  const boltGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.008 * S, 0.018 * S], [0, 0.019 * S]
  ], 6);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.48, 0], [L.rPost * 1.42, 0.036 * S], [L.rPost * 1.18, 0.072 * S], [0, 0.072 * S]
  ], lodSeg(14, 10));
  const postColGeo = makeLatheProfile([
    [0, 0], [L.rPost, 0], [L.rPost, L.postH - 0.075 * S], [L.rPost * 0.96, L.postH - 0.065 * S], [0, L.postH - 0.065 * S]
  ], lodSeg(16, 10));
  const capGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.16, 0], [L.rPost * 1.18, 0.022 * S], [L.rPost * 0.98, 0.056 * S], [L.rPost * 0.45, 0.074 * S], [0, 0.078 * S]
  ], lodSeg(16, 10));
  const glowRingGeo = new THREE.TorusGeometry(L.rPost * 1.09, 0.0085 * S, 8, lodSeg(18, 12));
  const sheaveGeo = makeLatheProfile([
    [0, -0.015 * S], [0.028 * S, -0.015 * S], [0.028 * S, -0.009 * S], [0.019 * S, 0],
    [0.028 * S, 0.009 * S], [0.028 * S, 0.015 * S], [0, 0.015 * S]
  ], lodSeg(14, 10));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.8));

  const postMeshes = {};
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.halfSpan;
    const pad = markNamedPart(makeMesh(`post_base_${side}`, basePadGeo, matTrim));
    pad.position.set(px, L.basePadH * 0.5, 0);
    animGroup.add(pad);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`post_bolt_${side}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matMetal);
        bolt.position.set(px + bx * (L.basePadW * 0.34), L.basePadH - 0.004 * S, bz * (L.basePadD * 0.34));
        animGroup.add(bolt);
      }
    }

    const collar = makeMesh(`post_collar_${side}`, collarGeo, matTrim);
    collar.position.set(px, L.basePadH - 0.008 * S, 0);
    animGroup.add(collar);

    const col = markNamedPart(makeMesh(`post_column_${side}`, postColGeo, matPost));
    col.position.set(px, L.basePadH * 0.5, 0);
    animGroup.add(col);
    postMeshes[side] = col;

    const cap = makeMesh(`post_cap_${side}`, capGeo, matTrim);
    cap.position.set(px, L.postH - 0.068 * S, 0);
    animGroup.add(cap);

    const glowRing = makeMesh(`post_led_ring_${side}`, glowRingGeo, matGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(px, L.postH - 0.066 * S, 0);
    animGroup.add(glowRing);

    // Top pulley sheave on inner post face
    const sheave = makeMesh(`post_sheave_${side}`, sheaveGeo, matBrass);
    sheave.rotation.x = Math.PI * 0.5;
    sheave.position.set(px - sx * (L.rPost * 0.92), L.netTopPostY + 0.006 * S, 0);
    animGroup.add(sheave);

    // Lacing rod & 4 retention clamps along inner post edge
    const rodX = px - sx * (L.rPost + 0.022 * S);
    const laceRod = makeStrutBetween(`post_lacing_rod_${side}`, [rodX, L.netBotY - 0.01 * S, 0], [rodX, L.netTopPostY - 0.01 * S, 0], 0.0075 * S, matMetal, { embed: 0.0, radialSeg: 8, parent: animGroup });
    void laceRod;
    for (let ci = 0; ci < 4; ci++) {
      const cy = L.netBotY + 0.04 * S + (ci / 3) * (L.netTopPostY - L.netBotY - 0.10 * S);
      const cl = makeMesh(`post_clamp_${side}_${ci + 1}`, clampGeo, matMetal);
      cl.position.set(px - sx * (L.rPost + 0.008 * S), cy, 0);
      animGroup.add(cl);
    }
  }
  basePadGeo.dispose(); boltGeo.dispose(); collarGeo.dispose(); postColGeo.dispose();
  capGeo.dispose(); glowRingGeo.dispose(); sheaveGeo.dispose(); clampGeo.dispose();

  // Branded court plaque decals mounted on front of both post base plinths
  const matPlaqueDecal = makeCanvasDecal('mat_court_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5F2EA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COURT 01', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.20 });

  const plaquePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const plaque = makeMesh(`post_plaque_${side}`, plaquePlateGeo, matTrim);
    plaque.position.set(sx * L.halfSpan, L.basePadH * 0.52, L.basePadD * 0.5 + 0.002 * S);
    animGroup.add(plaque);
    mountSurfaceDecal(`post_plaque_decal_${side}`, plaque, matPlaqueDecal, [0.125 * S, 0.028 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }
  plaquePlateGeo.dispose();

  // 2. Right-Post Tensioning Winch & Articulated Crank Handle (Hero Asymmetry)
  const winchX = -L.halfSpan - L.rPost - 0.026 * S;
  const winchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.092 * S, 0.012 * S, 2, L.smooth));
  const winchBox = markNamedPart(makeMesh('winch_housing', winchBoxGeo, matTrim));
  winchBox.position.set(winchX, L.winchY, 0);
  animGroup.add(winchBox);
  winchBoxGeo.dispose();

  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.044 * S, 0.032 * S, 0.48), 0.018 * S, 0.004 * S,
    { axis: 'z', bevelSegments: 1 }
  ));
  const gearMesh = markNamedPart(makeMesh('winch_ratchet_gear', gearGeo, matBrass));
  gearMesh.position.set(winchX, L.winchY, 0.052 * S);
  animGroup.add(gearMesh);
  gearGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [winchX - 0.046 * S, L.winchY, 0], {
    role: 'winch_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_rest_offset', { rot: [0.42, 0, 0] });

  const crankHubGeo = makeLatheProfile([[0, -0.018 * S], [0.022 * S, -0.018 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]], 12);
  const crankHub = makeMesh('crank_hub', crankHubGeo, matMetal);
  crankHub.rotation.z = Math.PI * 0.5;
  crankOffset.add(crankHub);
  crankHubGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.135 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  const crankArm = makeMesh('crank_arm', crankArmGeo, matMetal);
  crankArm.position.set(-0.016 * S, -0.058 * S, 0);
  crankOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.018 * S, 0.02 * S], [0.016 * S, 0.075 * S], [0.019 * S, 0.095 * S], [0, 0.098 * S]
  ], 12);
  const crankGrip = makeMesh('crank_handle_grip', crankGripGeo, matTrim);
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-0.020 * S, -0.112 * S, 0);
  crankOffset.add(crankGrip);
  crankGripGeo.dispose();

  // Tension cable drop from right top sheave into winch drum
  makeStrutBetween('winch_cable_drop', [-L.halfSpan - L.rPost * 0.1, L.netTopPostY + 0.01 * S, 0], [winchX + 0.015 * S, L.winchY + 0.04 * S, 0], L.rCable, matMetal, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });

  // 3. Sculpted Catenary Headband, Top Steel Cable, Side/Bottom Tapes & 3D Braided Net Grid
  const catPts = [];
  const cablePts = [];
  const botPts = [];
  const sampleN = 14;
  for (let i = 0; i <= sampleN; i++) {
    const t = i / sampleN;
    const x = -L.netInnerHalfW + t * (L.netInnerHalfW * 2);
    const yTop = evalCatenaryY(x);
    catPts.push([x, yTop - L.headbandH * 0.45, 0]);
    cablePts.push([x, yTop + 0.004 * S, 0]);
    botPts.push([x, L.netBotY, 0]);
  }

  const headbandGeo = makeTaperedTube(catPts, L.headbandT * 0.52, lodSeg(24, 14), 8, {
    profile: 'rect', aspect: L.headbandH / L.headbandT, normalHint: [0, 1, 0], capEnds: true
  });
  const headbandMesh = markNamedPart(makeMesh('net_headband', headbandGeo, matCanvas));
  animGroup.add(headbandMesh);
  headbandGeo.dispose();

  // Steel tension cable running across top of headband into both post pulleys
  const fullCablePts = [[-L.halfSpan + L.rPost * 0.65, L.netTopPostY + 0.008 * S, 0], ...cablePts, [L.halfSpan - L.rPost * 0.65, L.netTopPostY + 0.008 * S, 0]];
  const cableGeo = makeTaperedTube(fullCablePts, L.rCable, lodSeg(24, 14), 6, { capEnds: true });
  const cableMesh = markNamedPart(makeMesh('net_top_cable', cableGeo, matMetal));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // Bottom weighted vinyl binding tape
  const botTapeGeo = makeTaperedTube(botPts, 0.012 * S, lodSeg(16, 10), 6, {
    profile: 'rect', aspect: 1.8, normalHint: [0, 1, 0], capEnds: true
  });
  const botTapeMesh = markNamedPart(makeMesh('net_bottom_tape', botTapeGeo, matTrim));
  animGroup.add(botTapeMesh);
  botTapeGeo.dispose();

  // Left & Right vertical side binding tapes
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const xEdge = sx * L.netInnerHalfW;
    const sideTapeGeo = makeTaperedTube(
      [[xEdge, L.netBotY - 0.006 * S, 0], [xEdge, L.netTopPostY - L.headbandH * 0.35, 0]],
      0.011 * S, 4, 6, { profile: 'rect', aspect: 2.2, normalHint: [1, 0, 0], capEnds: true }
    );
    const sideTape = makeMesh(`net_side_tape_${side}`, sideTapeGeo, matTrim);
    animGroup.add(sideTape);
    sideTapeGeo.dispose();
  }

  // Horizontal catenary braided cords (6 rows)
  const hCordRows = 6;
  for (let r = 1; r <= hCordRows; r++) {
    const frac = r / (hCordRows + 1);
    const rowPts = [];
    for (let i = 0; i <= sampleN; i++) {
      const t = i / sampleN;
      const x = -L.netInnerHalfW + t * (L.netInnerHalfW * 2);
      const yTop = evalCatenaryY(x) - L.headbandH * 0.85;
      const yRow = L.netBotY + frac * (yTop - L.netBotY);
      rowPts.push([x, yRow, 0]);
    }
    const hCordGeo = makeTaperedTube(rowPts, L.rCord, lodSeg(16, 10), 5, { capEnds: false });
    const hCord = makeMesh(`net_cord_h_${r}`, hCordGeo, matCord);
    animGroup.add(hCord);
    hCordGeo.dispose();
  }

  // Vertical braided cords trimmed cleanly to catenary headband
  for (let c = 1; c <= L.vCordCount; c++) {
    const frac = c / (L.vCordCount + 1);
    const x = -L.netInnerHalfW + frac * (L.netInnerHalfW * 2);
    const yTop = evalCatenaryY(x) - L.headbandH * 0.65;
    const vCordGeo = makeTaperedTube(
      [[x, L.netBotY, 0], [x, yTop, 0]],
      L.rCord, 2, 5, { capEnds: false }
    );
    const vCord = makeMesh(`net_cord_v_${c}`, vCordGeo, matCord);
    animGroup.add(vCord);
    vCordGeo.dispose();
  }

  // 4. Center Tension Strap, Metal Buckle & Court Floor Anchor Plate
  const anchorPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.8));
  const anchorPad = markNamedPart(makeMesh('center_anchor_plate', anchorPadGeo, matTrim));
  anchorPad.position.set(0, 0.011 * S, 0);
  animGroup.add(anchorPad);
  anchorPadGeo.dispose();

  const anchorRing = makeMesh('center_anchor_ring', new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 6, 12), matMetal);
  anchorRing.position.set(0, 0.028 * S, 0);
  animGroup.add(anchorRing);

  const strapGeo = makeTaperedTube(
    [[0, 0.028 * S, 0], [0, L.netTopMidY + 0.012 * S, 0]],
    0.014 * S, 6, 6, { profile: 'strap', aspect: 2.4, normalHint: [0, 0, 1], capEnds: true }
  );
  const strapMesh = markNamedPart(makeMesh('center_tension_strap', strapGeo, matCanvas));
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.048 * S, 0.040 * S, 0.008 * S, 1, 2.8));
  const buckle = makeMesh('center_strap_buckle', buckleGeo, matBrass);
  buckle.position.set(0, L.netTopMidY * 0.44, 0);
  animGroup.add(buckle);
  buckleGeo.dispose();

  // Localized LED net-cord sensor indicator at center top
  const sensorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.6));
  const sensor = makeMesh('center_let_sensor', sensorGeo, matGlow, false);
  sensor.position.set(0, L.netTopMidY + 0.008 * S, 0);
  animGroup.add(sensor);
  sensorGeo.dispose();

  // 5. Optional Singles Sticks & Left-Post Ball Holder (hasSinglesSticks structure knob)
  if (hasSinglesSticks) {
    const stickFootGeo = makeLatheProfile([
      [0, 0], [L.rStick * 1.45, 0], [L.rStick * 1.35, 0.032 * S], [L.rStick * 1.05, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const stickYTop = evalCatenaryY(L.stickX) + 0.006 * S;
    const stickShaftGeo = makeLatheProfile([
      [0, 0.02 * S], [L.rStick, 0.02 * S], [L.rStick * 0.88, stickYTop - 0.035 * S], [0, stickYTop - 0.035 * S]
    ], 10);
    const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.6));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const xS = sx * L.stickX;
      const foot = makeMesh(`singles_stick_foot_${side}`, stickFootGeo, matTrim);
      foot.position.set(xS, 0, 0);
      animGroup.add(foot);

      const shaft = markNamedPart(makeMesh(`singles_stick_${side}`, stickShaftGeo, matWood));
      shaft.position.set(xS, 0, 0);
      animGroup.add(shaft);

      const fork = makeMesh(`singles_stick_cap_${side}`, forkGeo, matBrass);
      fork.position.set(xS, stickYTop - 0.022 * S, 0);
      animGroup.add(fork);
    }
    stickFootGeo.dispose(); stickShaftGeo.dispose(); forkGeo.dispose();

    // Asymmetric court-side twin tennis ball cradle mounted on left post
    const trayX = L.halfSpan + L.rPost + 0.068 * S;
    const trayY = 0.72 * S;
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.8));
    const tray = markNamedPart(makeMesh('post_ball_tray', trayGeo, matTrim));
    tray.position.set(trayX, trayY, 0);
    animGroup.add(tray);
    trayGeo.dispose();

    makeStrutBetween('post_ball_tray_arm', [L.halfSpan + L.rPost * 0.5, trayY - 0.04 * S, 0], [trayX, trayY, 0], 0.012 * S, matMetal, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 12, hSeg: 8, amp: 0.01, freq: 2.0, seed: 11 });
    const seamGeo = new THREE.TorusGeometry(L.rBall * 0.99, 0.0032 * S, 6, 16);
    for (const [bi, bz] of [[1, -0.038 * S], [2, 0.038 * S]]) {
      const b = makeMesh(`court_tennis_ball_${bi}`, ballGeo, matBall);
      b.position.set(trayX, trayY + 0.010 * S + L.rBall * 0.92, bz);
      animGroup.add(b);
      const seam = makeMesh(`court_tennis_ball_seam_${bi}`, seamGeo, matCanvas, false);
      seam.position.copy(b.position);
      seam.rotation.set(0.55 * bi, 0.8 * bi, 0.3);
      animGroup.add(seam);
    }
    ballGeo.dispose(); seamGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('court_center', animGroup, [0, L.netTopMidY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('post_l_top', animGroup, [L.halfSpan, L.postH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('post_r_top', animGroup, [-L.halfSpan, L.postH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([headbandMesh, botTapeMesh, strapMesh], {
    name: 'col_net_barrier',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMeshes.l], {
    name: 'col_post_l',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider([postMeshes.r], {
    name: 'col_post_r',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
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