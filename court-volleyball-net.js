// Asset: court_volleyball_net | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'court_volleyball_net',
  name: 'Court Volleyball Net',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.6,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sports_court_divider', 'referee_station', 'customizable_colorway'],
  sceneTags: ['volleyball', 'net', 'court', 'sports', 'gym', 'fitness', 'school', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center top of the net headband for ball impact VFX or court signage',
    slot_1: 'Court floor spot beside the right post for a spare volleyball or gear bag',
    snap_left: 'Outer left base anchor for court boundary lines or adjoining sidelines',
    snap_right: 'Outer right base anchor for court boundary lines or adjoining sidelines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olympic_court',
      options: ['olympic_court', 'school_gym', 'beach_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netSpan: {
      type: 'number',
      group: 'proportion',
      default: 4.60,
      min: 3.40,
      max: 5.80,
      step: 0.20
    },
    hasRefereeStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAntennasAndPads: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olympic Indoor Court',
      values: { colorway: 'olympic_court', accentColor: '', netSpan: 4.60, hasRefereeStand: true, hasAntennasAndPads: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Net',
      values: { colorway: 'school_gym', accentColor: '', netSpan: 3.40, hasRefereeStand: false, hasAntennasAndPads: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Championship Arena Net',
      values: { colorway: 'olympic_court', accentColor: '#FF9E2C', netSpan: 5.80, hasRefereeStand: true, hasAntennasAndPads: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Match Arena',
      values: { colorway: 'beach_pro', accentColor: '#00E5FF', netSpan: 4.80, hasRefereeStand: true, hasAntennasAndPads: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Padded Training Net',
      values: { colorway: 'school_gym', accentColor: '#FF3B6B', netSpan: 4.20, hasRefereeStand: false, hasAntennasAndPads: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'court_ball_cart',
    'gym_bleacher_bench',
    'digital_court_scoreboard',
    'indoor_basketball_hoop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeSubdividedSheet, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olympic_court', 'school_gym', 'beach_pro'], 'olympic_court');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netSpan = clamp(options.netSpan, 3.40, 5.80, 4.60);
  const hasRefereeStand = options.hasRefereeStand !== undefined ? Boolean(options.hasRefereeStand) : true;
  const hasAntennasAndPads = options.hasAntennasAndPads !== undefined ? Boolean(options.hasAntennasAndPads) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, netSpan, hasRefereeStand, hasAntennasAndPads, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    olympic_court: { post: '#2F6FD6', pad: '#1E4E9E', accent: '#E53935', strap: '#2A3038', glow: '#00E5FF', ballA: '#F5C542', ballB: '#2F6FD6' },
    school_gym:    { post: '#3A414A', pad: '#C93B4B', accent: '#F2B83B', strap: '#262B32', glow: '#FF9E2C', ballA: '#F4F6F8', ballB: '#C93B4B' },
    beach_pro:     { post: '#2D8A7B', pad: '#F2A922', accent: '#E64A33', strap: '#2C333D', glow: '#00E5FF', ballA: '#FFF6E5', ballB: '#2D8A7B' }
  };
  const pal = PALETTES[colorway] || PALETTES.olympic_court;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = netSpan * 0.5 * S;
  const postTopY = 2.48 * S;
  const netTopY = 2.34 * S;
  const netH = 0.96 * S;
  const netBotY = netTopY - netH;
  const netMidY = (netTopY + netBotY) * 0.5;
  const netInnerHalfW = halfSpan - 0.22 * S;
  const rPostOuter = 0.052 * S;
  const rPostInner = 0.038 * S;
  const rPad = 0.094 * S;
  const rAntenna = 0.011 * S;
  const rBall = 0.115 * S;
  const basePlateH = 0.032 * S;
  const outriggerHalfZ = 0.42 * S;
  const refX = halfSpan + 0.50 * S;
  const refPlatY = 1.22 * S;
  const refRailY = 2.06 * S;

  const L = strictLayout({
    S, halfSpan, postTopY, netTopY, netH, netBotY, netMidY, netInnerHalfW,
    rPostOuter, rPostInner, rPad, rAntenna, rBall, basePlateH, outriggerHalfZ,
    refX, refPlatY, refRailY
  });

  const matPost = makeMat('mat_net_post', 'primary_surface', {
    color: pal.post, roughness: 0.40, metalness: 0.34, hdrMetalness: 0.72, weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_net_chrome', 'metal_hardware', {
    color: '#C6D0DA', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkSteel = makeMat('mat_net_dark_steel', 'metal_hardware', {
    color: '#343B44', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_net_rubber', 'secondary_trim', {
    color: '#252A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPad = makeMat('mat_net_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.50, metalness: 0.02, microKind: 'leather'
  });
  const matBand = makeMat('mat_net_band', 'cloth_accent', {
    color: '#F4F7FA', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_net_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.44, metalness: 0.04
  });
  const matStrap = makeMat('mat_net_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBallA = makeMat('mat_net_ball_a', 'secondary_trim', {
    color: pal.ballA, roughness: 0.48, metalness: 0.02, microKind: 'leather'
  });
  const matBallB = makeMat('mat_net_ball_b', 'cloth_accent', {
    color: pal.ballB, roughness: 0.48, metalness: 0.02, microKind: 'leather'
  });
  const matGlow = makeMat('mat_net_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matNetMesh = makeCanvasDecal('mat_net_mesh_grid', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 4;
    const cols = 32;
    const rows = 8;
    for (let i = 0; i <= cols; i++) {
      const x = (i / cols) * w;
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let j = 0; j <= rows; j++) {
      const y = (j / rows) * h;
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E343D';
    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        ctx2d.fillRect((i / cols) * w - 2.5, (j / rows) * h - 2.5, 5, 5);
      }
    }
  }, { width: 512, height: 128, roughness: 0.86, metalness: 0.02, alphaTest: 0.45, transparent: false, doubleSide: true });

  const matBandDecal = makeCanvasDecal('mat_net_band_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E4E9E';
    ctx2d.fillRect(10, 8, w - 20, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO COURT · VOLLEYBALL', w * 0.5, h * 0.5, w - 44);
  }, { width: 512, height: 64, roughness: 0.72, metalness: 0.02, transparent: false });

  const matPadDecal = makeCanvasDecal('mat_net_pad_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(10, 12, w - 20, h - 24);
    ctx2d.fillStyle = '#1A2433';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01', w * 0.5, h * 0.44, w - 32);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('COURT', w * 0.5, h * 0.76, w - 32);
  }, { width: 128, height: 128, roughness: 0.52, metalness: 0.02, alphaTest: 0.4 });

  const matScoreDecal = makeCanvasDecal('mat_net_score_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4556';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOME', w * 0.24, 52, w * 0.36);
    ctx2d.fillText('GUEST', w * 0.76, 52, w * 0.36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 84px monospace';
    ctx2d.fillText('24', w * 0.24, 148, w * 0.36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('22', w * 0.76, 148, w * 0.36);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText(':', w * 0.50, 140, 40);
    ctx2d.fillStyle = '#56A846';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SET 3 · MATCH POINT', w * 0.50, 214, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olympic_court;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_net_post) matByName.mat_net_post.color.set(p.post);
    if (matByName.mat_net_pad) matByName.mat_net_pad.color.set(p.pad);
    if (matByName.mat_net_accent) matByName.mat_net_accent.color.set(p.accent);
    if (matByName.mat_net_strap) matByName.mat_net_strap.color.set(p.strap);
    if (matByName.mat_net_ball_a) matByName.mat_net_ball_a.color.set(p.ballA);
    if (matByName.mat_net_ball_b) matByName.mat_net_ball_b.color.set(p.ballB);
    if (matByName.mat_net_glow) {
      matByName.mat_net_glow.color.set(gHex);
      setDayEmissive(matByName.mat_net_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_net_glow, gHex, 1.45);
    }
    if (matByName.mat_net_score_decal) {
      setDayEmissive(matByName.mat_net_score_decal, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_net_score_decal, '#FFFFFF', 0.92);
    }
  });

  const mainGroup = makeGroup('volleyball_net_assembly');
  animGroup.add(mainGroup);

  const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.basePlateH, L.outriggerHalfZ * 2, 0.010 * S, 2, 2.5));
  const footPadGeo = makeRoundedBox(0.22 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.6);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.025 * S], [0.072 * S, 0.075 * S], [0.062 * S, 0.085 * S], [0, 0.085 * S]
  ], 14);
  const lowerPostGeo = makeLatheProfile([
    [0, 0], [L.rPostOuter, 0], [L.rPostOuter, 1.66 * S], [L.rPostOuter + 0.010 * S, 1.68 * S],
    [L.rPostOuter + 0.010 * S, 1.74 * S], [L.rPostOuter, 1.75 * S], [0, 1.75 * S]
  ], 14);
  const upperPostGeo = makeLatheProfile([
    [0, 0], [L.rPostInner, 0], [L.rPostInner, L.postTopY - 1.66 * S], [0, L.postTopY - 1.66 * S]
  ], 14);
  const crownCapGeo = makeLatheProfile([
    [0, 0], [L.rPostInner + 0.012 * S, 0], [L.rPostInner + 0.014 * S, 0.045 * S],
    [L.rPostInner * 0.72, 0.072 * S], [0, 0.078 * S]
  ], 14);
  const pulleyGeo = makeLatheProfile([
    [0, -0.014 * S], [0.044 * S, -0.014 * S], [0.032 * S, 0], [0.044 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const beaconRingGeo = makeLatheProfile([
    [0, 0], [L.rPostInner + 0.015 * S, 0], [L.rPostInner + 0.015 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.halfSpan;

    const sled = markNamedPart(makeMesh(`post_base_sled_${tag}`, outriggerGeo, matDarkSteel));
    sled.position.set(px, L.basePlateH * 0.5 + 0.014 * S, 0);
    mainGroup.add(sled);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`post_rubber_foot_${tag}_${fTag}`, footPadGeo, matRubber);
      foot.position.set(px, 0.009 * S, sz * (L.outriggerHalfZ - 0.07 * S));
      mainGroup.add(foot);

      const bolt = makeMesh(`post_base_bolt_${tag}_${fTag}`, boltGeo, matChrome);
      bolt.position.set(px, L.basePlateH + 0.015 * S, sz * (L.outriggerHalfZ - 0.08 * S));
      mainGroup.add(bolt);

      makeStrutBetween(
        `post_gusset_${tag}_${fTag}`,
        [px, L.basePlateH + 0.012 * S, sz * (L.outriggerHalfZ - 0.11 * S)],
        [px, 0.36 * S, sz * (L.rPostOuter * 0.65)],
        0.018 * S, matDarkSteel, { parent: mainGroup, embed: 0.016 * S }
      );
    }

    const collar = makeMesh(`post_base_collar_${tag}`, collarGeo, matDarkSteel);
    collar.position.set(px, L.basePlateH + 0.012 * S, 0);
    mainGroup.add(collar);

    const lowPost = markNamedPart(makeMesh(`post_lower_${tag}`, lowerPostGeo, matPost));
    lowPost.position.set(px, L.basePlateH + 0.02 * S, 0);
    mainGroup.add(lowPost);

    const upPost = markNamedPart(makeMesh(`post_upper_${tag}`, upperPostGeo, matChrome));
    upPost.position.set(px, 1.66 * S, 0);
    mainGroup.add(upPost);

    const cap = makeMesh(`post_crown_cap_${tag}`, crownCapGeo, matDarkSteel);
    cap.position.set(px, L.postTopY - 0.01 * S, 0);
    mainGroup.add(cap);

    const beacon = makeMesh(`post_beacon_${tag}`, beaconRingGeo, matGlow, false);
    beacon.position.set(px, L.postTopY - 0.026 * S, 0);
    mainGroup.add(beacon);

    const pulley = makeMesh(`post_pulley_${tag}`, pulleyGeo, matChrome);
    pulley.rotation.x = Math.PI * 0.5;
    pulley.position.set(px - sgn * (L.rPostInner + 0.020 * S), L.netTopY, 0);
    mainGroup.add(pulley);

    const lockPin = makeMesh(`post_height_pin_${tag}`, makeRoundedBox(0.055 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.6), matAccent);
    lockPin.position.set(px + sgn * (L.rPostOuter + 0.022 * S), 1.71 * S, 0);
    mainGroup.add(lockPin);
  }
  outriggerGeo.dispose(); footPadGeo.dispose(); collarGeo.dispose();
  lowerPostGeo.dispose(); upperPostGeo.dispose(); crownCapGeo.dispose();
  pulleyGeo.dispose(); beaconRingGeo.dispose(); boltGeo.dispose();

  // Ratchet Tension Winch on right (-X) upright
  const winchX = -L.halfSpan - L.rPostOuter - 0.042 * S;
  const winchY = 1.18 * S;
  const winchHousing = markNamedPart(makeMesh('winch_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.12 * S, 0.014 * S, 2, 2.5)), matDarkSteel));
  winchHousing.position.set(winchX, winchY, 0);
  mainGroup.add(winchHousing);

  const spoolGeo = makeLatheProfile([[0, -0.045 * S], [0.036 * S, -0.045 * S], [0.026 * S, 0], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 12);
  const winchSpool = makeMesh('winch_spool', spoolGeo, matChrome);
  winchSpool.rotation.x = Math.PI * 0.5;
  winchSpool.position.set(winchX - 0.015 * S, winchY, 0);
  mainGroup.add(winchSpool);
  spoolGeo.dispose();

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.052 * S, 0.038 * S, 0.45), 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const winchCog = makeMesh('winch_ratchet_cog', cogGeo, matChrome);
  winchCog.position.set(winchX - 0.015 * S, winchY, 0.058 * S);
  mainGroup.add(winchCog);
  cogGeo.dispose();

  const winchPivot = markNamedPart(mountPivotAtLocal('winch_crank_pivot', mainGroup, [winchX - 0.015 * S, winchY, 0.072 * S], {
    role: 'winch_crank', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
  }));
  makeStrutBetween('winch_crank_arm', [0, 0, 0], [-0.095 * S, 0.085 * S, 0.012 * S], 0.011 * S, matChrome, { parent: winchPivot, embed: 0.010 * S });
  const gripGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.006 * S], [0.018 * S, 0.075 * S], [0.014 * S, 0.085 * S], [0, 0.085 * S]], 10);
  const winchGrip = makeMesh('winch_crank_grip', gripGeo, matRubber);
  winchGrip.rotation.x = Math.PI * 0.5;
  winchGrip.position.set(-0.095 * S, 0.085 * S, 0.012 * S);
  winchPivot.add(winchGrip);
  gripGeo.dispose();

  const cableGeo = makeTaperedTube([
    [winchX, winchY + 0.06 * S, 0],
    [-L.halfSpan - L.rPostOuter * 0.7, 1.88 * S, 0],
    [-L.halfSpan, L.postTopY - 0.06 * S, 0],
    [-L.halfSpan + L.rPostInner + 0.02 * S, L.netTopY, 0]
  ], 0.0065 * S, 16, 6);
  const winchCable = makeMesh('winch_tension_cable', cableGeo, matChrome);
  mainGroup.add(winchCable);
  cableGeo.dispose();

  // Net Assembly: Headband, Bottom Band, Side Bands, Lashing Cords, 3D Cables & Woven Mesh Sheet
  const netBandW = L.netInnerHalfW * 2;
  const netTopBand = markNamedPart(makeMesh('net_top_headband', makeRoundedBox(netBandW, 0.076 * S, 0.028 * S, 0.008 * S, 2, 2.5), matBand));
  netTopBand.position.set(0, L.netTopY, 0);
  mainGroup.add(netTopBand);

  const netBotBand = markNamedPart(makeMesh('net_bottom_band', makeRoundedBox(netBandW, 0.052 * S, 0.024 * S, 0.006 * S, 2, 2.5), matBand));
  netBotBand.position.set(0, L.netBotY, 0);
  mainGroup.add(netBotBand);

  mountSurfaceDecal('net_headband_decal_front', netTopBand, matBandDecal, [Math.min(1.65 * S, netBandW * 0.52), 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: mainGroup
  });
  mountSurfaceDecal('net_headband_decal_back', netTopBand, matBandDecal, [Math.min(1.65 * S, netBandW * 0.52), 0.056 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: mainGroup
  });

  const sideBandGeo = makeRoundedBox(0.056 * S, L.netH + 0.012 * S, 0.032 * S, 0.007 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sb = makeMesh(`net_side_band_${tag}`, sideBandGeo, matBand);
    sb.position.set(sgn * (L.netInnerHalfW - 0.028 * S), L.netMidY, 0);
    mainGroup.add(sb);

    // Lashing tension straps bridging net bands to uprights (zero floating gap)
    makeStrutBetween(`net_lash_top_${tag}`, [sgn * (L.netInnerHalfW - 0.02 * S), L.netTopY, 0], [sgn * L.halfSpan, L.netTopY, 0], 0.009 * S, matDarkSteel, { parent: mainGroup, embed: 0.015 * S });
    makeStrutBetween(`net_lash_mid_${tag}`, [sgn * (L.netInnerHalfW - 0.02 * S), L.netMidY, 0], [sgn * L.halfSpan, L.netMidY, 0], 0.008 * S, matStrap, { parent: mainGroup, embed: 0.015 * S });
    makeStrutBetween(`net_lash_bot_${tag}`, [sgn * (L.netInnerHalfW - 0.02 * S), L.netBotY, 0], [sgn * L.halfSpan, L.netBotY, 0], 0.009 * S, matDarkSteel, { parent: mainGroup, embed: 0.015 * S });
  }
  sideBandGeo.dispose();

  const sheetGeo = makeSubdividedSheet(netBandW - 0.06 * S, L.netH - 0.06 * S, 0.004 * S, { segX: 10, segY: 4, centered: true });
  const netSheet = markNamedPart(makeMesh('net_woven_mesh', sheetGeo, matNetMesh, false));
  netSheet.receiveShadow = false;
  netSheet.position.set(0, L.netMidY, 0);
  mainGroup.add(netSheet);
  sheetGeo.dispose();

  // Horizontal 3D structural guide cords inside the net for silhouette depth
  for (const [ci, cy] of [[1, L.netBotY + L.netH * 0.33], [2, L.netBotY + L.netH * 0.67]]) {
    makeStrutBetween(`net_guide_cord_${ci}`, [-L.netInnerHalfW + 0.02 * S, cy, 0], [L.netInnerHalfW - 0.02 * S, cy, 0], 0.005 * S, matRubber, { parent: mainGroup, embed: 0.012 * S });
  }

  // Optional Structure 1: Safety Post Pads, Striped Boundary Antennas & Court Volleyball
  if (hasAntennasAndPads) {
    const padH = 1.66 * S;
    const padGeo = makeLatheProfile([
      [0, 0], [L.rPad * 0.88, 0], [L.rPad, 0.035 * S], [L.rPad, padH - 0.035 * S], [L.rPad * 0.88, padH], [0, padH]
    ], 16);
    const padStrapGeo = makeLatheProfile([
      [0, 0], [L.rPad + 0.009 * S, 0], [L.rPad + 0.009 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * L.halfSpan;
      const padMesh = markNamedPart(makeMesh(`post_safety_pad_${tag}`, padGeo, matPad));
      padMesh.position.set(px, 0.09 * S, 0);
      mainGroup.add(padMesh);

      for (const [si, sy] of [[1, 0.30 * S], [2, 0.92 * S], [3, 1.54 * S]]) {
        const strap = makeMesh(`post_pad_strap_${tag}_${si}`, padStrapGeo, matStrap);
        strap.position.set(px, sy, 0);
        mainGroup.add(strap);
      }

      mountSurfaceDecal(`post_pad_badge_f_${tag}`, padMesh, matPadDecal, [0.13 * S, 0.13 * S], {
        face: '+z', offsetUV: [0, 0.28 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: mainGroup
      });
      mountSurfaceDecal(`post_pad_badge_b_${tag}`, padMesh, matPadDecal, [0.13 * S, 0.13 * S], {
        face: '-z', offsetUV: [0, 0.28 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: mainGroup
      });

      // Red & White Striped Boundary Antenna along outer edge of side band
      const antX = sgn * (L.netInnerHalfW - 0.028 * S);
      const antSegs = 8;
      const antStartY = L.netBotY + 0.02 * S;
      const antTotalH = L.netH + 0.76 * S;
      const segH = antTotalH / antSegs;
      const antSegGeo = makeLatheProfile([[0, 0], [L.rAntenna, 0], [L.rAntenna, segH + 0.004 * S], [0, segH + 0.004 * S]], 8);
      for (let a = 0; a < antSegs; a++) {
        const segMesh = makeMesh(`net_antenna_${tag}_${a + 1}`, antSegGeo, a % 2 === 0 ? matAccent : matBand);
        segMesh.position.set(antX, antStartY + a * segH, 0.022 * S);
        mainGroup.add(segMesh);
      }
      antSegGeo.dispose();
    }
    padGeo.dispose(); padStrapGeo.dispose();

    // Stylized Pro Volleyball resting on a floor rubber holder ring near the right post
    const bx = -L.halfSpan + 0.56 * S;
    const bz = 0.34 * S;
    const holderGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.088 * S, 0.022 * S], [0.068 * S, 0.026 * S], [0, 0.012 * S]], 14);
    const holder = makeMesh('court_ball_holder', holderGeo, matRubber);
    holder.position.set(bx, 0, bz);
    mainGroup.add(holder);
    holderGeo.dispose();

    const ballCore = markNamedPart(makeMesh('court_volleyball', makeSmoothBlob(L.rBall, { wSeg: 14, hSeg: 10, amp: 0.004, freq: 2.0, seed: 3 }), matBallA));
    ballCore.position.set(bx, L.rBall + 0.012 * S, bz);
    mainGroup.add(ballCore);

    const bandRingGeo = new THREE.TorusGeometry(L.rBall * 0.99, 0.014 * S, 6, 18);
    for (let bi = 0; bi < 2; bi++) {
      const bBand = makeMesh(`court_volleyball_panel_${bi + 1}`, bandRingGeo, matBallB);
      bBand.position.set(bx, L.rBall + 0.012 * S, bz);
      bBand.rotation.set(bi === 0 ? 0.55 : -0.55, bi * 1.15, 0.4);
      mainGroup.add(bBand);
    }
    bandRingGeo.dispose();
  }

  // Optional Structure 2: Asymmetric Referee Stand, Ladder & Dual-Sided LED Scoreboard (+X side)
  let refGroup = null;
  if (hasRefereeStand) {
    refGroup = makeGroup('referee_stand_assembly');
    mainGroup.add(refGroup);

    const refW = 0.52 * S;
    const refD = 0.54 * S;
    const rx0 = L.refX - refW * 0.5;
    const rx1 = L.refX + refW * 0.5;
    const rz0 = -refD * 0.5;
    const rz1 = refD * 0.5;

    // 4 Corner Steel Legs + Rubber Feet
    const rFootGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.024 * S], [0, 0.024 * S]], 10);
    for (const [lx, xTag] of [[rx0, 'in'], [rx1, 'out']]) {
      for (const [lz, zTag] of [[rz0, 'b'], [rz1, 'f']]) {
        const rf = makeMesh(`ref_foot_${xTag}_${zTag}`, rFootGeo, matRubber);
        rf.position.set(lx, 0, lz);
        refGroup.add(rf);
        const topH = xTag === 'in' ? L.refRailY : L.refPlatY + 0.04 * S;
        makeStrutBetween(`ref_leg_${xTag}_${zTag}`, [lx, 0.015 * S, lz], [lx, topH, lz], 0.019 * S, matDarkSteel, { parent: refGroup, embed: 0.014 * S });
      }
    }
    rFootGeo.dispose();

    // Twin Clamping Bridges tying Referee Stand rigidly to the +X Upright
    for (const [bi, by] of [[1, 0.45 * S], [2, L.refPlatY]]) {
      makeStrutBetween(`ref_post_clamp_${bi}`, [L.halfSpan, by, 0], [rx0, by, 0], 0.020 * S, matDarkSteel, { parent: refGroup, embed: 0.020 * S });
    }

    // Standing Platform Deck & Non-Slip Rubber Tread
    const platMesh = markNamedPart(makeMesh('ref_platform_deck', bakeConvexEdgeHighlight(makeRoundedBox(refW + 0.04 * S, 0.044 * S, refD + 0.04 * S, 0.010 * S, 2, 2.5)), matPost));
    platMesh.position.set(L.refX, L.refPlatY, 0);
    refGroup.add(platMesh);

    const treadMesh = makeMesh('ref_platform_tread', makeRoundedBox(refW - 0.04 * S, 0.012 * S, refD - 0.04 * S, 0.004 * S, 1, 2.6), matRubber);
    treadMesh.position.set(L.refX, L.refPlatY + 0.026 * S, 0);
    refGroup.add(treadMesh);

    // 3 Access Ladder Rungs on outer (+X) face
    for (const [ri, ry] of [[1, 0.34 * S], [2, 0.64 * S], [3, 0.94 * S]]) {
      makeStrutBetween(`ref_ladder_rung_${ri}`, [rx1, ry, rz0], [rx1, ry, rz1], 0.015 * S, matChrome, { parent: refGroup, embed: 0.015 * S });
    }
    // Lower side cross-braces for frame rigidity
    makeStrutBetween('ref_brace_front', [rx0, 0.42 * S, rz1], [rx1, 0.42 * S, rz1], 0.014 * S, matDarkSteel, { parent: refGroup, embed: 0.014 * S });
    makeStrutBetween('ref_brace_back', [rx0, 0.42 * S, rz0], [rx1, 0.42 * S, rz0], 0.014 * S, matDarkSteel, { parent: refGroup, embed: 0.014 * S });

    // Wrap-Around Safety Rail & Padded Chest Rest facing the court
    const railGeo = makeTaperedTube([
      [rx1 - 0.02 * S, L.refPlatY, rz1],
      [rx1 - 0.02 * S, L.refRailY, rz1],
      [rx0, L.refRailY, rz1],
      [rx0, L.refRailY, rz0],
      [rx1 - 0.02 * S, L.refRailY, rz0],
      [rx1 - 0.02 * S, L.refPlatY, rz0]
    ], 0.018 * S, 24, 8);
    const safetyRail = markNamedPart(makeMesh('ref_safety_rail', railGeo, matChrome));
    refGroup.add(safetyRail);
    railGeo.dispose();

    const chestPad = makeMesh('ref_chest_pad', makeRoundedBox(0.068 * S, 0.11 * S, refD - 0.08 * S, 0.022 * S, 2, 2.3), matPad);
    chestPad.position.set(rx0, L.refRailY, 0);
    refGroup.add(chestPad);

    // Dual-Sided Digital Court Scoreboard mounted on front (+Z) side of referee cage
    const sbW = 0.46 * S;
    const sbH = 0.25 * S;
    const sbD = 0.064 * S;
    const sbMesh = markNamedPart(makeMesh('ref_scoreboard_housing', makeRecessedPanel(sbW, sbH, sbD, 0.024 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }), matDarkSteel));
    sbMesh.position.set(L.refX, L.refRailY - 0.14 * S, rz1 + sbD * 0.5 + 0.014 * S);
    refGroup.add(sbMesh);

    mountSurfaceDecal('ref_scoreboard_screen_f', sbMesh, matScoreDecal, [sbW - 0.056 * S, sbH - 0.056 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.003 * S, parent: refGroup
    });
    mountSurfaceDecal('ref_scoreboard_screen_b', sbMesh, matScoreDecal, [sbW - 0.064 * S, sbH - 0.064 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: refGroup
    });
  }

  addSocket('tabletop_center', mainGroup, [0, L.netTopY + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addSocket('slot_1', mainGroup, [-L.halfSpan + 0.56 * S, 0, 0.34 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('snap_left', mainGroup, [L.halfSpan + 0.20 * S, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', mainGroup, [-L.halfSpan - 0.20 * S, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(mainGroup, {
    name: 'col_volleyball_net_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (refGroup) {
    addAutoCollider(refGroup, {
      name: 'col_referee_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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