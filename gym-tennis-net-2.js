// Asset: gym_tennis_net | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Portable indoor gym tennis net with weighted T-bases, catenary headband, tension winch crank, and court scoreboard caddy.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gym_tennis_net',
  name: 'Gym Tennis Net',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'court_divider', 'tension_winch', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'tennis', 'net', 'court', 'sports', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the side-mounted tennis ball hopper basket for pickups or extra balls',
    top_stack: 'Top cap of the right tension post for small court accessories or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'club_forest',
      options: ['club_forest', 'pro_cobalt', 'arena_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 3.20,
      min: 2.40,
      max: 4.20,
      step: 0.20
    },
    hasCourtAccessories: {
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
      step: 0.2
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Club Forest Court Net',
      values: { colorway: 'club_forest', accentColor: '', widthSpan: 3.20, hasCourtAccessories: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Training Net',
      values: { colorway: 'pro_cobalt', accentColor: '', widthSpan: 2.40, hasCourtAccessories: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Championship Arena Net',
      values: { colorway: 'arena_crimson', accentColor: '', widthSpan: 4.20, hasCourtAccessories: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Indoor Match',
      values: { colorway: 'pro_cobalt', accentColor: '#00E5FF', widthSpan: 3.40, hasCourtAccessories: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Practice Span',
      values: { colorway: 'club_forest', accentColor: '#FF9E2C', widthSpan: 3.60, hasCourtAccessories: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_tennis_racket_rack',
    'gym_umpire_chair',
    'gym_ball_hopper_cart',
    'gym_court_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['club_forest', 'pro_cobalt', 'arena_crimson'], 'club_forest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 2.40, 4.20, 3.20);
  const hasCourtAccessories = options.hasCourtAccessories !== undefined ? Boolean(options.hasCourtAccessories) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasCourtAccessories, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    club_forest:   { post: '#2D6342', base: '#343B45', brass: '#D4A24C', steel: '#B8C4D0', glow: '#39E68B', ball: '#D8F03A' },
    pro_cobalt:    { post: '#2B5EA8', base: '#2F3640', brass: '#D4A24C', steel: '#C2CDD8', glow: '#00E5FF', ball: '#E0F542' },
    arena_crimson: { post: '#B03442', base: '#2C313A', brass: '#E0AC48', steel: '#BCC8D4', glow: '#FF9E2C', ball: '#DDF23C' }
  };
  const pal = PALETTES[colorway] || PALETTES.club_forest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = widthSpan * 0.5 * S;
  const postW = 0.095 * S;
  const postH = 1.07 * S;
  const basePadH = 0.018 * S;
  const skidH = 0.052 * S;
  const skidW = 0.13 * S;
  const skidD = 0.74 * S;
  const railY = basePadH + skidH * 0.52;
  const netTopEdgeY = 1.02 * S;
  const netCenterY = 0.914 * S;
  const netBotY = 0.075 * S;
  const netSpanW = Math.max(1.2 * S, widthSpan * S - postW - 0.10 * S);
  const winchY = 0.72 * S;
  const rWheel = 0.044 * S;
  const rSpool = 0.036 * S;
  const rCable = 0.008 * S;
  const rBall = 0.036 * S;

  const L = strictLayout({
    S, halfSpan, postW, postH, basePadH, skidH, skidW, skidD,
    railY, netTopEdgeY, netCenterY, netBotY, netSpanW, winchY,
    rWheel, rSpool, rCable, rBall,
    smooth: roleProfile.smoothness || 2.55
  });

  const matPost = makeMat('mat_net_post', 'primary_surface', {
    color: pal.post, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72, weathering: 'subtle'
  });
  const matBase = makeMat('mat_net_base', 'secondary_trim', {
    color: pal.base, roughness: 0.50, metalness: 0.44, hdrMetalness: 0.76, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_net_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_net_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_net_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTape = makeMat('mat_net_tape', 'cloth_accent', {
    color: '#F2F5F8', roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBall = makeMat('mat_tennis_ball', 'cloth_accent', {
    color: pal.ball, roughness: 0.86, metalness: 0.0
  });
  const matGlow = makeMat('mat_net_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const catenaryYAtU = (u) => {
    const t = (u - 0.5) * 2.0;
    return L.netCenterY + (L.netTopEdgeY - L.netCenterY) * (t * t);
  };

  const matNetMesh = makeCanvasDecal('mat_tennis_net_grid', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cols = 48;
    const rows = 14;
    const cellW = w / cols;
    const cellH = h / rows;
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(0, h);
    for (let i = 0; i <= 48; i++) {
      const u = i / 48;
      const yWorld = catenaryYAtU(u);
      const yFrac = (L.netTopEdgeY - yWorld) / (L.netTopEdgeY - L.netBotY);
      ctx2d.lineTo(u * w, Math.max(0, yFrac * h));
    }
    ctx2d.lineTo(w, h);
    ctx2d.closePath();
    ctx2d.clip();

    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 4.2;
    for (let c = 0; c <= cols; c++) {
      const x = c * cellW;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const y = r * cellH;
      ctx2d.lineWidth = r <= 4 ? 5.0 : 3.8;
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.fillRect(0, 0, 14, h);
    ctx2d.fillRect(w - 14, 0, 14, h);
    ctx2d.fillRect(0, h - 14, w, 14);
    ctx2d.restore();
  }, {
    width: 512, height: 256, roughness: 0.84, metalness: 0.04,
    alphaTest: 0.35, transparent: false, doubleSide: true, polygonOffset: false
  });

  const matScoreDecal = makeCanvasDecal('mat_net_score_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#171C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4656';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#242D3B';
    ctx2d.fillRect(20, 20, w * 0.42, h - 40);
    ctx2d.fillRect(w * 0.58 - 20, 20, w * 0.42, h - 40);
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOME', w * 0.25, 50, w * 0.38);
    ctx2d.fillText('GUEST', w * 0.75, 50, w * 0.38);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 92px monospace';
    ctx2d.fillText('40', w * 0.25, 146, w * 0.36);
    ctx2d.fillText('30', w * 0.75, 146, w * 0.36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SET 1', w * 0.5, 198, w * 0.30);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.12,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_net_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COURT 01', w * 0.5, h * 0.46, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('GYM PRO SERIES', w * 0.5, h * 0.78, w - 32);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.32, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.club_forest;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_net_post) matByName.mat_net_post.color.set(p.post);
    if (matByName.mat_net_base) matByName.mat_net_base.color.set(p.base);
    if (matByName.mat_net_brass) matByName.mat_net_brass.color.set(p.brass);
    if (matByName.mat_net_steel) matByName.mat_net_steel.color.set(p.steel);
    if (matByName.mat_tennis_ball) matByName.mat_tennis_ball.color.set(p.ball);
    if (matByName.mat_net_glow) {
      matByName.mat_net_glow.color.set(g);
      setDayEmissive(matByName.mat_net_glow, g, 0.20);
      setNightEmissive(matByName.mat_net_glow, g, 1.45);
    }
    if (matByName.mat_net_score_decal) {
      setDayEmissive(matByName.mat_net_score_decal, g, 0.16);
      setNightEmissive(matByName.mat_net_score_decal, g, 0.95);
    }
  });

  // --- Primary Massing: Twin Portable T-Base Skids, Posts, Wheels & Floor Stabilizer ---
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - L.basePadH - L.skidH * 0.4, L.postW, 0.016 * S, 2, L.smooth));
  const collarGeo = makeLatheProfile([
    [0, 0], [L.postW * 0.78, 0], [L.postW * 0.74, 0.042 * S], [L.postW * 0.62, 0.082 * S], [0, 0.082 * S]
  ], 12);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.036 * S, L.postW + 0.024 * S, 0.012 * S, 2, 2.35));
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, L.smooth));
  const padGeo = makeRoundedBox(L.skidW + 0.012 * S, L.basePadH, 0.14 * S, 0.006 * S, 1, 2.6);
  const weightBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.036 * S, 0.056 * S, 0.16 * S, 0.012 * S, 2, 2.6));
  const wheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel, -0.016 * S], [L.rWheel, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 6);

  const postMeshes = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.halfSpan;
    const postGroup = markNamedPart(makeMesh(`net_post_${tag}`, postGeo, matPost));
    postGroup.position.set(px, L.basePadH + L.skidH * 0.4 + (L.postH - L.basePadH - L.skidH * 0.4) * 0.5, 0);
    animGroup.add(postGroup);
    postMeshes[tag] = postGroup;

    const collar = makeMesh(`net_post_collar_${tag}`, collarGeo, matBase);
    collar.position.set(px, L.basePadH + L.skidH - 0.008 * S, 0);
    const cap = makeMesh(`net_post_cap_${tag}`, capGeo, matBase);
    cap.position.set(px, L.postH + 0.008 * S, 0);
    const skid = markNamedPart(makeMesh(`net_base_skid_${tag}`, skidGeo, matBase));
    skid.position.set(px, L.basePadH + L.skidH * 0.5, 0);
    animGroup.add(collar, cap, skid);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`net_floor_pad_${tag}_${zTag}`, padGeo, matRubber);
      pad.position.set(px, L.basePadH * 0.5, sz * (L.skidD * 0.5 - 0.075 * S));
      const wBlock = makeMesh(`net_counterweight_${tag}_${zTag}`, weightBlockGeo, matBase);
      wBlock.position.set(px, L.basePadH + L.skidH + 0.024 * S, sz * (L.skidD * 0.5 - 0.13 * S));
      const bolt = makeMesh(`net_weight_bolt_${tag}_${zTag}`, boltGeo, matSteel);
      bolt.position.set(px, L.basePadH + L.skidH + 0.056 * S, sz * (L.skidD * 0.5 - 0.13 * S));
      animGroup.add(pad, wBlock, bolt);

      makeStrutBetween(
        `net_gusset_${tag}_${zTag}`,
        [px, L.basePadH + L.skidH * 0.7, sz * (L.skidD * 0.5 - 0.19 * S)],
        [px, 0.34 * S, sz * (L.postW * 0.35)],
        0.017 * S, matPost, { parent: animGroup, embed: 0.018 * S }
      );
    }

    // Outer transport caster wheel mounted on rear-outer bracket
    const wheelX = px + sgn * (L.skidW * 0.5 + 0.032 * S);
    const wheelZ = -L.skidD * 0.36;
    const wheel = makeMesh(`net_caster_wheel_${tag}`, wheelGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(wheelX, L.rWheel + 0.002 * S, wheelZ);
    animGroup.add(wheel);
    makeStrutBetween(`net_caster_axle_${tag}`, [px + sgn * (L.skidW * 0.3), L.rWheel + 0.004 * S, wheelZ], [wheelX, L.rWheel + 0.004 * S, wheelZ], 0.012 * S, matSteel, { parent: animGroup, embed: 0.010 * S });

    // Inner vertical net lacing bar + top/bottom standoffs
    const rodX = px - sgn * (L.postW * 0.5 + 0.024 * S);
    makeStrutBetween(`net_lacing_rod_${tag}`, [rodX, L.netBotY + 0.02 * S, 0], [rodX, L.netTopEdgeY - 0.02 * S, 0], 0.007 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    for (const ry of [L.netBotY + 0.05 * S, L.netTopEdgeY - 0.06 * S]) {
      makeStrutBetween(`net_lacing_pin_${tag}_${ry > 0.5 * S ? 't' : 'b'}`, [px, ry, 0], [rodX, ry, 0], 0.008 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
    }
  }
  postGeo.dispose(); collarGeo.dispose(); capGeo.dispose(); skidGeo.dispose();
  padGeo.dispose(); weightBlockGeo.dispose(); wheelGeo.dispose(); boltGeo.dispose();

  // Continuous low-profile floor stabilizer rail linking both T-bases
  const floorRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpan * 2 - L.skidW * 0.5, 0.032 * S, 0.056 * S, 0.008 * S, 2, 2.6));
  const floorRail = markNamedPart(makeMesh('net_floor_stabilizer_rail', floorRailGeo, matBase));
  floorRail.position.set(0, L.railY, 0);
  animGroup.add(floorRail);
  floorRailGeo.dispose();

  const centerAnchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.14 * S, 0.008 * S, 2, 2.6));
  const centerAnchor = markNamedPart(makeMesh('net_center_anchor_plate', centerAnchorGeo, matSteel));
  centerAnchor.position.set(0, L.railY + 0.018 * S, 0);
  animGroup.add(centerAnchor);
  centerAnchorGeo.dispose();

  // --- Net Mesh, Catenary White Headband, Tension Cable & Center Strap ---
  const netH = L.netTopEdgeY - L.netBotY;
  const netSheetGeo = makeSubdividedSheet(L.netSpanW, netH, 0.004 * S, { segX: 16, segY: 6, centered: true });
  const netSheet = markNamedPart(makeMesh('tennis_net_mesh', netSheetGeo, matNetMesh, false));
  netSheet.position.set(0, L.netBotY + netH * 0.5, 0);
  animGroup.add(netSheet);
  netSheetGeo.dispose();

  const bandPts = [];
  const cablePts = [];
  const bandSteps = 18;
  for (let i = 0; i <= bandSteps; i++) {
    const u = i / bandSteps;
    const x = -L.netSpanW * 0.5 + u * L.netSpanW;
    const y = catenaryYAtU(u);
    bandPts.push([x, y, 0]);
    cablePts.push([x, y + 0.006 * S, 0]);
  }
  const headbandGeo = makeTaperedTube(bandPts, 0.028 * S, 20, 8, {
    profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
  });
  const headband = markNamedPart(makeMesh('net_top_headband', headbandGeo, matTape));
  animGroup.add(headband);
  headbandGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.halfSpan, L.netTopEdgeY + 0.012 * S, 0],
    ...cablePts,
    [L.halfSpan, L.netTopEdgeY + 0.012 * S, 0]
  ], L.rCable, 24, 6);
  const tensionCable = makeMesh('net_tension_cable', cableGeo, matSteel);
  animGroup.add(tensionCable);
  cableGeo.dispose();

  const botTapeGeo = makeRoundedBox(L.netSpanW + 0.01 * S, 0.030 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const botTape = makeMesh('net_bottom_binding', botTapeGeo, matBase);
  botTape.position.set(0, L.netBotY, 0);
  animGroup.add(botTape);
  botTapeGeo.dispose();

  // Iconic white center strap + brass buckle
  const strapH = L.netCenterY - (L.railY + 0.022 * S) + 0.02 * S;
  const centerStrapGeo = makeRoundedBox(0.056 * S, strapH, 0.022 * S, 0.006 * S, 1, 2.5);
  const centerStrap = markNamedPart(makeMesh('net_center_strap', centerStrapGeo, matTape));
  centerStrap.position.set(0, L.railY + 0.022 * S + strapH * 0.5, 0);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.054 * S, 0.032 * S, 0.008 * S, 2, 2.6));
  const centerBuckle = markNamedPart(makeMesh('net_center_buckle', buckleGeo, matBrass));
  centerBuckle.position.set(0, L.netCenterY * 0.56, 0);
  animGroup.add(centerStrap, centerBuckle);
  centerStrapGeo.dispose(); buckleGeo.dispose();

  // --- Secondary Massing: Right-Post Tension Ratchet Winch & Articulated Crank Lever ---
  const winchX = -L.halfSpan - L.postW * 0.5 - 0.032 * S;
  const winchBoxGeo = makeRecessedPanel(0.068 * S, 0.16 * S, 0.11 * S, 0.014 * S, 0.018 * S, 0.008 * S, { upAxis: '-x' });
  const winchBox = markNamedPart(makeMesh('net_winch_housing', winchBoxGeo, matBase));
  winchBox.position.set(winchX, L.winchY, 0);
  animGroup.add(winchBox);
  winchBoxGeo.dispose();

  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.044 * S, 0.032 * S, 0.5), 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetGear = markNamedPart(makeMesh('net_winch_ratchet_gear', gearGeo, matBrass));
  ratchetGear.position.set(winchX - 0.026 * S, L.winchY, 0);
  animGroup.add(ratchetGear);
  gearGeo.dispose();

  const spoolGeo = makeLatheProfile([
    [0, -0.028 * S], [L.rSpool, -0.028 * S], [L.rSpool * 0.68, -0.020 * S],
    [L.rSpool * 0.68, 0.020 * S], [L.rSpool, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const winchSpool = makeMesh('net_winch_spool', spoolGeo, matSteel);
  winchSpool.rotation.z = Math.PI * 0.5;
  winchSpool.position.set(winchX, L.winchY, 0);
  animGroup.add(winchSpool);
  spoolGeo.dispose();

  // Cable descending from top roller into winch spool
  makeStrutBetween('net_winch_drop_cable', [-L.halfSpan, L.netTopEdgeY + 0.012 * S, 0], [winchX, L.winchY + 0.02 * S, 0], L.rCable * 0.9, matSteel, { parent: animGroup, embed: 0.010 * S });

  // Zeroed-Rest Articulated Crank Lever (hinge_mechanism)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [winchX - 0.042 * S, L.winchY, 0], {
    role: 'tension_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-180, 180] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_crank_offset', { rot: [openAmount * Math.PI * 1.5, 0, 0] });

  const crankHubGeo = makeLatheProfile([[0, -0.018 * S], [0.022 * S, -0.018 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const crankHub = makeMesh('winch_crank_hub', crankHubGeo, matSteel);
  crankHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(crankHub);
  crankHubGeo.dispose();

  makeStrutBetween('winch_crank_arm', [-0.008 * S, 0, 0], [-0.012 * S, 0.145 * S, 0], 0.011 * S, matSteel, { parent: leverOffset, embed: 0.010 * S });
  const gripGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.006 * S], [0.018 * S, 0.088 * S], [0.014 * S, 0.098 * S], [0, 0.098 * S]
  ], 10);
  const crankGrip = markNamedPart(makeMesh('winch_crank_grip', gripGeo, matRubber));
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-0.012 * S, 0.145 * S, 0);
  leverOffset.add(crankGrip);
  gripGeo.dispose();

  // Right-post front court plaque + localized night status beacon
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const plaqueFrame = makeMesh('net_court_plaque', plaqueFrameGeo, matBase);
  mountOnBounds(plaqueFrame, postMeshes.r, '+z', 0.004 * S, [0, 0.24 * S, 0], animGroup);
  mountSurfaceDecal('net_court_plaque_face', plaqueFrame, matPlaqueDecal, [0.070 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });
  plaqueFrameGeo.dispose();

  const beaconGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.042 * S, 0.005 * S, 1, 2.4);
  const beaconR = makeMesh('net_post_beacon_r', beaconGeo, matGlow, false);
  beaconR.position.set(-L.halfSpan, L.postH + 0.028 * S, 0);
  animGroup.add(beaconR);
  beaconGeo.dispose();

  // --- Structure Knob: Court-Side LED Scoreboard & Tennis Ball Hopper Caddy ---
  let basketSocketPos = [L.halfSpan + L.postW * 0.5 + 0.16 * S, 0.58 * S, 0];
  if (hasCourtAccessories) {
    const sbX = L.halfSpan;
    const sbY = L.postH + 0.21 * S;
    makeStrutBetween('scoreboard_neck_strut', [sbX, L.postH, 0], [sbX, sbY - 0.10 * S, 0], 0.018 * S, matSteel, { parent: animGroup, embed: 0.018 * S });

    const sbBodyGeo = makeRecessedPanel(0.42 * S, 0.23 * S, 0.056 * S, 0.022 * S, 0.014 * S, 0.010 * S, { upAxis: '+z' });
    const sbBody = markNamedPart(makeMesh('court_scoreboard_body', sbBodyGeo, matBase));
    sbBody.position.set(sbX, sbY, 0);
    animGroup.add(sbBody);
    sbBodyGeo.dispose();

    mountSurfaceDecal('court_scoreboard_screen', sbBody, matScoreDecal, [0.36 * S, 0.17 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.003 * S, parent: animGroup
    });

    // Rear service plate on scoreboard so back_34 view has crisp detail
    const sbRearGeo = makeRecessedPanel(0.28 * S, 0.14 * S, 0.018 * S, 0.018 * S, 0.008 * S, 0.005 * S, { upAxis: '-z' });
    const sbRear = makeMesh('court_scoreboard_rear_panel', sbRearGeo, matPost);
    sbRear.position.set(sbX, sbY, -0.032 * S);
    animGroup.add(sbRear);
    sbRearGeo.dispose();

    const sbLedBar = makeMesh('court_scoreboard_led_bar', makeRoundedBox(0.24 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
    sbLedBar.position.set(sbX, sbY + 0.118 * S, 0.014 * S);
    animGroup.add(sbLedBar);

    // Side-mounted Tennis Ball Hopper Basket on Left Post (+X)
    const basketX = L.halfSpan + L.postW * 0.5 + 0.15 * S;
    const basketY = 0.58 * S;
    basketSocketPos = [basketX, basketY + 0.02 * S, 0];

    makeStrutBetween('ball_basket_bracket_top', [L.halfSpan, basketY + 0.05 * S, 0], [basketX - 0.09 * S, basketY + 0.05 * S, 0], 0.014 * S, matSteel, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('ball_basket_bracket_bot', [L.halfSpan, basketY - 0.06 * S, 0], [basketX - 0.09 * S, basketY - 0.04 * S, 0], 0.014 * S, matSteel, { parent: animGroup, embed: 0.016 * S });

    const basketGeo = makeRecessedPanel(0.24 * S, 0.15 * S, 0.22 * S, 0.022 * S, 0.12 * S, 0.008 * S, { upAxis: '+y' });
    const basket = markNamedPart(makeMesh('court_ball_basket', basketGeo, matPost));
    basket.position.set(basketX, basketY, 0);
    animGroup.add(basket);
    basketGeo.dispose();

    // 3 Stylized Optic-Yellow Tennis Balls resting inside the hopper
    const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
    const ballOffsets = [
      [-0.042 * S, -0.012 * S, 0.032 * S],
      [0.044 * S, -0.012 * S, -0.028 * S],
      [0.004 * S, 0.038 * S, 0.006 * S]
    ];
    for (const [idx, [bx, by, bz]] of ballOffsets.entries()) {
      const ball = makeMesh(`court_tennis_ball_${idx + 1}`, ballGeo, matBall);
      ball.position.set(basketX + bx, basketY + by, bz);
      animGroup.add(ball);
    }
    ballGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, basketSocketPos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [-L.halfSpan, L.postH + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([headband, netSheet, floorRail], {
    name: 'col_net_barrier', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(postMeshes.l, {
    name: 'col_post_l', type: 'box', parentNode: animGroup, pad: 0.04 * S, layer: 'prop'
  });
  addAutoCollider(postMeshes.r, {
    name: 'col_post_r', type: 'box', parentNode: animGroup, pad: 0.04 * S, layer: 'prop'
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