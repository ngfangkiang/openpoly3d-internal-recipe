// Asset: gym_volleyball_net | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Stylized pro-court gym volleyball net with padded telescoping posts, tension winch,
// 3D braided cord mesh, boundary antennas, court ball cradle, and optional referee stand + LED scoreboard.

export const meta = {
  id: 'gym_volleyball_net',
  name: 'Gym Volleyball Net',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'court_divider', 'sports_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'volleyball', 'net', 'sports', 'court', 'fitness', 'arena', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    net_center_top: 'Top center of the volleyball headband for court signage or status VFX',
    court_floor_center: 'Floor anchor on the front side of the net for placing a volleyball or court marker',
    referee_stand: 'Standing deck on the elevated referee platform facing across the net'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olympic_blue',
      options: ['olympic_blue', 'varsity_crimson', 'carbon_lime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 3.40,
      min: 2.60,
      max: 4.20,
      step: 0.20
    },
    netHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.75,
      max: 2.45,
      step: 0.10
    },
    hasRefereeRig: {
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
      label: 'Olympic Blue Pro Court',
      values: { colorway: 'olympic_blue', accentColor: '', widthSpan: 3.40, netHeight: 2.15, hasRefereeRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Training Net',
      values: { colorway: 'carbon_lime', accentColor: '', widthSpan: 2.60, netHeight: 1.85, hasRefereeRig: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Championship Arena Net',
      values: { colorway: 'varsity_crimson', accentColor: '', widthSpan: 4.20, netHeight: 2.45, hasRefereeRig: true, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Tournament Court',
      values: { colorway: 'olympic_blue', accentColor: '#00E5FF', widthSpan: 3.40, netHeight: 2.25, hasRefereeRig: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Practice Span',
      values: { colorway: 'varsity_crimson', accentColor: '#FF9E2C', widthSpan: 3.80, netHeight: 2.05, hasRefereeRig: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_basketball_hoop',
    'gym_bleacher_bench',
    'gym_ball_storage_cart',
    'gym_digital_scoreboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olympic_blue', 'varsity_crimson', 'carbon_lime'], 'olympic_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 2.60, 4.20, 3.40);
  const netHeight = clamp(options.netHeight, 1.75, 2.45, 2.15);
  const hasRefereeRig = options.hasRefereeRig !== undefined ? Boolean(options.hasRefereeRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, netHeight, hasRefereeRig, nightMode, scale: scaleVal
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
    olympic_blue:    { pad: '#2458B8', trim: '#F2C14E', steel: '#B8C4D0', frame: '#323944', cord: '#262C36', led: '#00E5FF', ballA: '#2458B8', ballB: '#F2C14E' },
    varsity_crimson: { pad: '#B8293A', trim: '#E6B84C', steel: '#C2CBD6', frame: '#2E333C', cord: '#232830', led: '#FF9E2C', ballA: '#C93B4B', ballB: '#FFF6E5' },
    carbon_lime:     { pad: '#38414E', trim: '#7ED321', steel: '#A8B5C4', frame: '#222730', cord: '#1D222A', led: '#7ED321', ballA: '#3B8C5A', ballB: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.olympic_blue;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const halfSpan = (widthSpan * 0.5) * S;
  const netTopY = netHeight * S;
  const netBandH = 0.88 * S;
  const netBotY = Math.max(0.76 * S, netTopY - netBandH);
  const actualNetH = netTopY - netBotY;
  const postTopY = netTopY + 0.16 * S;
  const baseW = 0.44 * S;
  const baseD = 0.64 * S;
  const rubberFootH = 0.024 * S;
  const baseH = 0.085 * S;
  const baseTopY = rubberFootH + baseH;
  const outerPostH = Math.min(1.48 * S, netTopY - 0.42 * S);
  const rOuterPost = 0.044 * S;
  const rInnerPost = 0.032 * S;
  const padW = 0.165 * S;
  const padD = 0.165 * S;
  const padBotY = baseTopY + 0.05 * S;
  const padTopY = Math.max(padBotY + 0.45 * S, Math.min(outerPostH + 0.04 * S, netBotY + 0.14 * S));
  const padH = padTopY - padBotY;
  const headbandH = 0.072 * S;
  const botTapeH = 0.052 * S;
  const sideTapeW = 0.055 * S;
  const netW = (halfSpan - 0.14 * S) * 2;
  const antennaH = 0.58 * S;
  const refDeckW = 0.54 * S;
  const refDeckD = 0.56 * S;
  const refDeckY = 0.84 * S;
  const refX = -halfSpan - 0.46 * S;
  const refRailTopY = refDeckY + 0.82 * S;

  const L = strictLayout({
    S, halfSpan, netTopY, netBotY, actualNetH, postTopY,
    baseW, baseD, rubberFootH, baseH, baseTopY,
    outerPostH, rOuterPost, rInnerPost,
    padW, padD, padBotY, padTopY, padH,
    headbandH, botTapeH, sideTapeW, netW, antennaH,
    refDeckW, refDeckD, refDeckY, refX, refRailTopY
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matPad = makeMat('mat_vb_pad', 'primary_surface', {
    color: pal.pad, roughness: 0.56, metalness: 0.04, microKind: 'leather'
  });
  const matSteel = makeMat('mat_vb_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matFrame = makeMat('mat_vb_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_vb_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_vb_rubber', 'secondary_trim', {
    color: '#252A32', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matHeadband = makeMat('mat_vb_headband', 'cloth_accent', {
    color: '#F4F7FA', roughness: 0.72, metalness: 0.02, microKind: 'cloth'
  });
  const matCord = makeMat('mat_vb_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matAntRed = makeMat('mat_vb_antenna_red', 'secondary_trim', {
    color: '#D93848', roughness: 0.34, metalness: 0.06
  });
  const matBallA = makeMat('mat_vb_ball_a', 'primary_surface', {
    color: pal.ballA, roughness: 0.44, metalness: 0.04, microKind: 'leather'
  });
  const matBallB = makeMat('mat_vb_ball_b', 'secondary_trim', {
    color: pal.ballB, roughness: 0.46, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_vb_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.24, depthWrite: false
  });
  const matLed = makeMat('mat_vb_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPadDecal = makeCanvasDecal('mat_vb_pad_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 26, 38, 0.88)';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO COURT', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('VOLLEYBALL', w * 0.5, h * 0.70, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  const matScoreDecal = makeCanvasDecal('mat_vb_score_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#9FB4CC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOME', w * 0.24, 48, 160);
    ctx2d.fillText('SET 3', w * 0.50, 48, 120);
    ctx2d.fillText('GUEST', w * 0.76, 48, 160);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.fillText('24', w * 0.24, 156, 170);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('22', w * 0.76, 156, 170);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText(':', w * 0.50, 146, 50);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w * 0.14, 198, w * 0.20, 16);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(w * 0.66, 198, w * 0.20, 16);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olympic_blue;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_vb_pad) matByName.mat_vb_pad.color.set(p.pad);
    if (matByName.mat_vb_brass) matByName.mat_vb_brass.color.set(p.trim);
    if (matByName.mat_vb_steel) matByName.mat_vb_steel.color.set(p.steel);
    if (matByName.mat_vb_frame) matByName.mat_vb_frame.color.set(p.frame);
    if (matByName.mat_vb_cord) matByName.mat_vb_cord.color.set(p.cord);
    if (matByName.mat_vb_ball_a) matByName.mat_vb_ball_a.color.set(p.ballA);
    if (matByName.mat_vb_ball_b) matByName.mat_vb_ball_b.color.set(p.ballB);
    if (matByName.mat_vb_led) {
      matByName.mat_vb_led.color.set(lHex);
      setDayEmissive(matByName.mat_vb_led, lHex, 0.20);
      setNightEmissive(matByName.mat_vb_led, lHex, 1.45);
    }
    if (matByName.mat_vb_score_decal) {
      setDayEmissive(matByName.mat_vb_score_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_vb_score_decal, '#FFFFFF', 1.15);
    }
  });

  // --- 1. Left (+X) & Right (-X) Weighted Bases, Telescoping Posts, Safety Pads & Pulleys ---
  const basePlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.045 * S, 0.036 * S, 0.012 * S, { upAxis: '+y' }));
  const footPadGeo = makeRoundedBox(0.095 * S, L.rubberFootH, 0.095 * S, 0.008 * S, 1, 2.6);
  const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.044 * S, 0.14 * S, 0.008 * S, 1, 2.6));
  const socketCollarGeo = makeLatheProfile([
    [0, 0], [0.092 * S, 0], [0.092 * S, 0.022 * S], [0.064 * S, 0.048 * S],
    [0.056 * S, 0.12 * S], [0, 0.12 * S]
  ], 12);
  const outerPostGeo = makeLatheProfile([
    [0, 0], [L.rOuterPost, 0], [L.rOuterPost, L.outerPostH], [0, L.outerPostH]
  ], 12);
  const lockCollarGeo = makeLatheProfile([
    [0, 0], [L.rOuterPost + 0.014 * S, 0], [L.rOuterPost + 0.014 * S, 0.058 * S],
    [L.rInnerPost + 0.010 * S, 0.072 * S], [0, 0.072 * S]
  ], 12);
  const innerPostLen = L.postTopY - L.outerPostH + 0.06 * S;
  const innerPostGeo = makeLatheProfile([
    [0, 0], [L.rInnerPost, 0], [L.rInnerPost, innerPostLen], [0, innerPostLen]
  ], 12);
  const pulleyWheelGeo = makeLatheProfile([
    [0, -0.014 * S], [0.036 * S, -0.014 * S], [0.026 * S, 0], [0.036 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const casterWheelGeo = makeLatheProfile([
    [0, -0.018 * S], [0.042 * S, -0.018 * S], [0.046 * S, 0], [0.042 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.034 * S, 2, smoothVal);
  const strapGeo = makeRoundedBox(L.padW + 0.014 * S, 0.032 * S, L.padD + 0.014 * S, 0.008 * S, 1, 2.5);
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.075 * S, 0.115 * S, 0.016 * S, 2, 2.5));
  const ledRingGeo = new THREE.TorusGeometry(0.046 * S, 0.009 * S, 8, 16);

  for (const sgn of [1, -1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.halfSpan;

    const baseMesh = markNamedPart(makeMesh(`post_base_${side}`, basePlateGeo, matFrame));
    baseMesh.position.set(px, L.rubberFootH + L.baseH * 0.5, 0);
    animGroup.add(baseMesh);

    for (const fx of [-1, 1]) {
      for (const fz of [-1, 1]) {
        const foot = makeMesh(`base_foot_${side}_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
        foot.position.set(px + fx * (L.baseW * 0.5 - 0.055 * S), L.rubberFootH * 0.5, fz * (L.baseD * 0.5 - 0.065 * S));
        animGroup.add(foot);
      }
    }

    for (const [bi, bz] of [[1, -0.17 * S], [2, 0.17 * S]]) {
      const ballast = makeMesh(`base_ballast_${side}_${bi}`, ballastGeo, matSteel);
      ballast.position.set(px, L.baseTopY - 0.014 * S, bz);
      animGroup.add(ballast);
    }

    // Rear (-Z) transport casters
    for (const [ci, cx] of [[1, -0.13 * S], [2, 0.13 * S]]) {
      const wheel = makeMesh(`base_caster_${side}_${ci}`, casterWheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(px + cx, 0.056 * S, -L.baseD * 0.5 - 0.022 * S);
      animGroup.add(wheel);
      makeStrutBetween(
        `base_caster_arm_${side}_${ci}`,
        [px + cx, L.rubberFootH + L.baseH * 0.55, -L.baseD * 0.5 + 0.02 * S],
        [px + cx, 0.056 * S, -L.baseD * 0.5 - 0.022 * S],
        0.012 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
      );
    }

    const collar = makeMesh(`post_socket_collar_${side}`, socketCollarGeo, matSteel);
    collar.position.set(px, L.baseTopY - 0.010 * S, 0);
    animGroup.add(collar);

    for (const [ri, rx, rz] of [[1, 0.068, 0.068], [2, -0.068, 0.068], [3, 0.068, -0.068], [4, -0.068, -0.068]]) {
      const bolt = makeMesh(`post_collar_bolt_${side}_${ri}`, rivetGeo, matBrass);
      bolt.position.set(px + rx * S, L.baseTopY + 0.016 * S, rz * S);
      animGroup.add(bolt);
    }

    const outerPost = markNamedPart(makeMesh(`post_outer_${side}`, outerPostGeo, matSteel));
    outerPost.position.set(px, L.baseTopY, 0);
    animGroup.add(outerPost);

    const lockCollar = makeMesh(`post_lock_collar_${side}`, lockCollarGeo, matBrass);
    lockCollar.position.set(px, L.baseTopY + L.outerPostH - 0.032 * S, 0);
    animGroup.add(lockCollar);

    // Rear height-lock T-pin
    makeStrutBetween(
      `post_lock_pin_${side}`,
      [px, L.baseTopY + L.outerPostH, -L.rOuterPost],
      [px, L.baseTopY + L.outerPostH, -L.rOuterPost - 0.048 * S],
      0.008 * S, matFrame, { parent: animGroup, embed: 0.008 * S }
    );
    const pinHandle = makeMesh(`post_lock_knob_${side}`, makeRoundedBox(0.052 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.4), matRubber);
    pinHandle.position.set(px, L.baseTopY + L.outerPostH, -L.rOuterPost - 0.052 * S);
    animGroup.add(pinHandle);

    const innerPost = markNamedPart(makeMesh(`post_inner_${side}`, innerPostGeo, matSteel));
    innerPost.position.set(px, L.baseTopY + L.outerPostH - 0.04 * S, 0);
    animGroup.add(innerPost);

    // Top pulley housing + brass sheave + localized LED court indicator ring
    const topCap = markNamedPart(makeMesh(`post_top_cap_${side}`, topCapGeo, matFrame));
    topCap.position.set(px, L.postTopY, 0);
    animGroup.add(topCap);

    const ledRing = makeMesh(`post_top_led_${side}`, ledRingGeo, matLed, false);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(px, L.postTopY - 0.042 * S, 0);
    animGroup.add(ledRing);

    const pulley = makeMesh(`post_pulley_${side}`, pulleyWheelGeo, matBrass);
    pulley.rotation.x = Math.PI * 0.5;
    pulley.position.set(px - sgn * 0.055 * S, L.netTopY + 0.018 * S, 0);
    animGroup.add(pulley);

    // Chunky vinyl safety pad + 3 cinch straps + front decal
    const padMesh = markNamedPart(makeMesh(`post_pad_${side}`, padGeo, matPad));
    padMesh.position.set(px, L.padBotY + L.padH * 0.5, 0);
    animGroup.add(padMesh);

    for (const [si, frac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
      const sy = L.padBotY + L.padH * frac;
      const strap = makeMesh(`post_pad_strap_${side}_${si}`, strapGeo, matFrame);
      strap.position.set(px, sy, 0);
      animGroup.add(strap);
      const buckle = makeMesh(`post_pad_buckle_${side}_${si}`, makeRoundedBox(0.042 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
      buckle.position.set(px, sy, -(L.padD * 0.5 + 0.012 * S));
      animGroup.add(buckle);
    }

    mountSurfaceDecal(`post_pad_badge_${side}`, padMesh, matPadDecal, [L.padW * 0.82, L.padW * 0.42], {
      face: '+z',
      offsetUV: [0, L.padH * 0.16],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  basePlateGeo.dispose(); footPadGeo.dispose(); ballastGeo.dispose(); socketCollarGeo.dispose();
  outerPostGeo.dispose(); lockCollarGeo.dispose(); innerPostGeo.dispose();
  pulleyWheelGeo.dispose(); casterWheelGeo.dispose(); padGeo.dispose();
  strapGeo.dispose(); rivetGeo.dispose(); topCapGeo.dispose(); ledRingGeo.dispose();

  // --- 2. Hand-Crank Tension Winch (Left +X Post, Outer Side) ---
  const winchY = L.padTopY + 0.14 * S;
  const winchX = L.halfSpan + L.rInnerPost + 0.075 * S;
  const winchBox = markNamedPart(makeMesh('winch_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.095 * S, 0.012 * S, 2, 2.5)), matFrame));
  winchBox.position.set(winchX, winchY, 0);
  animGroup.add(winchBox);

  makeStrutBetween('winch_mount_upper', [L.halfSpan, winchY + 0.035 * S, 0], [winchX, winchY + 0.035 * S, 0], 0.016 * S, matSteel, { parent: animGroup });
  makeStrutBetween('winch_mount_lower', [L.halfSpan, winchY - 0.035 * S, 0], [winchX, winchY - 0.035 * S, 0], 0.016 * S, matSteel, { parent: animGroup });

  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.052 * S, 0.036 * S, 0.46), 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const winchGear = makeMesh('winch_ratchet_gear', gearGeo, matBrass);
  winchGear.position.set(winchX, winchY, 0.056 * S);
  animGroup.add(winchGear);
  gearGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('winch_crank_pivot', animGroup, [winchX, winchY, 0.072 * S], {
    role: 'hand_crank', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
  }));
  makeStrutBetween('winch_crank_arm', [0, 0, 0], [0.115 * S, 0.055 * S, 0.014 * S], 0.011 * S, matSteel, { parent: crankPivot });
  const crankHandle = makeMesh('winch_crank_grip', makeLatheProfile([[0, 0], [0.015 * S, 0], [0.017 * S, 0.075 * S], [0, 0.075 * S]], 10), matRubber);
  crankHandle.rotation.x = Math.PI * 0.5;
  crankHandle.position.set(0.115 * S, 0.055 * S, 0.014 * S);
  crankPivot.add(crankHandle);

  // Diagonal tension cable from winch up to left post pulley
  makeStrutBetween('winch_tension_cable', [winchX - 0.02 * S, winchY + 0.04 * S, 0], [L.halfSpan + 0.01 * S, L.netTopY + 0.02 * S, 0], 0.0055 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

  // --- 3. Volleyball Net Assembly (Headband, Bottom Tape, Side Tapes, 3D Cord Grid, Antennas) ---
  const headbandMesh = markNamedPart(makeMesh('net_headband', makeRoundedBox(L.netW, L.headbandH, 0.028 * S, 0.008 * S, 2, 2.4), matHeadband));
  headbandMesh.position.set(0, L.netTopY - L.headbandH * 0.5, 0);
  animGroup.add(headbandMesh);

  const botTapeMesh = markNamedPart(makeMesh('net_bottom_tape', makeRoundedBox(L.netW, L.botTapeH, 0.024 * S, 0.007 * S, 2, 2.4), matHeadband));
  botTapeMesh.position.set(0, L.netBotY + L.botTapeH * 0.5, 0);
  animGroup.add(botTapeMesh);

  const sideTapeH = L.actualNetH - L.headbandH - L.botTapeH + 0.016 * S;
  const sideTapeGeo = makeRoundedBox(L.sideTapeW, sideTapeH, 0.022 * S, 0.006 * S, 1, 2.4);
  const grommetGeo = new THREE.TorusGeometry(0.013 * S, 0.004 * S, 6, 10);

  for (const sgn of [1, -1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.netW * 0.5 - L.sideTapeW * 0.5);
    const sideTape = markNamedPart(makeMesh(`net_side_tape_${side}`, sideTapeGeo, matHeadband));
    sideTape.position.set(sx, L.netBotY + L.actualNetH * 0.5, 0);
    animGroup.add(sideTape);

    // Top & bottom tension cables + mid tie straps connecting net to posts
    makeStrutBetween(`net_top_cable_${side}`, [sgn * (L.netW * 0.5 - 0.01 * S), L.netTopY - 0.016 * S, 0], [sgn * L.halfSpan, L.netTopY + 0.016 * S, 0], 0.006 * S, matSteel, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween(`net_bot_cable_${side}`, [sgn * (L.netW * 0.5 - 0.01 * S), L.netBotY + 0.022 * S, 0], [sgn * L.halfSpan, L.netBotY + 0.022 * S, 0], 0.0055 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween(`net_mid_strap_${side}`, [sgn * (L.netW * 0.5 - 0.01 * S), L.netBotY + L.actualNetH * 0.5, 0], [sgn * L.halfSpan, L.netBotY + L.actualNetH * 0.5, 0], 0.006 * S, matFrame, { parent: animGroup, embed: 0.014 * S });

    for (const [gi, frac] of [[1, 0.16], [2, 0.50], [3, 0.84]]) {
      const grom = makeMesh(`net_grommet_${side}_${gi}`, grommetGeo, matBrass);
      grom.position.set(sx + sgn * 0.008 * S, L.netBotY + L.actualNetH * frac, 0);
      animGroup.add(grom);
    }

    // Red-and-white striped fiberglass boundary antennas
    const antX = sgn * (L.netW * 0.5 - L.sideTapeW * 0.5);
    const segCount = 6;
    const totalAntH = L.actualNetH + L.antennaH;
    const segH = totalAntH / segCount;
    const rAnt = 0.009 * S;
    for (let k = 0; k < segCount; k++) {
      const segGeo = makeLatheProfile([[0, 0], [rAnt, 0], [rAnt, segH + 0.002 * S], [0, segH + 0.002 * S]], 8);
      const segMat = k % 2 === 0 ? matHeadband : matAntRed;
      const segMesh = makeMesh(`net_antenna_${side}_${k + 1}`, segGeo, segMat);
      segMesh.position.set(antX, L.netBotY + k * segH, 0.019 * S);
      animGroup.add(segMesh);
      segGeo.dispose();
    }
  }
  sideTapeGeo.dispose(); grommetGeo.dispose();

  // 3D Braided Net Cord Grid (offset vertical vs horizontal by 9mm to eliminate Z-fighting)
  const rCord = 0.0045 * S;
  const innerNetW = L.netW - L.sideTapeW * 2 + 0.02 * S;
  const innerNetH = L.actualNetH - L.headbandH - L.botTapeH + 0.02 * S;
  const vCount = 15;
  const hCount = 5;
  const vCordGeo = new THREE.CylinderGeometry(rCord, rCord, innerNetH, 6);
  const hCordGeo = new THREE.CylinderGeometry(rCord, rCord, innerNetW, 6);
  hCordGeo.rotateZ(Math.PI * 0.5);

  for (let i = 0; i < vCount; i++) {
    const u = (i + 1) / (vCount + 1);
    const vx = -innerNetW * 0.5 + u * innerNetW;
    const vc = makeMesh(`net_cord_v_${i + 1}`, vCordGeo, matCord, false);
    vc.position.set(vx, L.netBotY + L.botTapeH + innerNetH * 0.5 - 0.01 * S, 0.0045 * S);
    animGroup.add(vc);
  }
  for (let j = 0; j < hCount; j++) {
    const v = (j + 1) / (hCount + 1);
    const hy = L.netBotY + L.botTapeH + v * innerNetH - 0.01 * S;
    const hc = makeMesh(`net_cord_h_${j + 1}`, hCordGeo, matCord, false);
    hc.position.set(0, hy, -0.0045 * S);
    animGroup.add(hc);
  }
  vCordGeo.dispose(); hCordGeo.dispose();

  // --- 4. Court-Side Volleyball & Floor Cradle (Asymmetric Left-Front Accent) ---
  const ballX = L.halfSpan - 0.42 * S;
  const ballZ = 0.44 * S;
  const rBall = 0.115 * S;
  const cradleMesh = makeMesh('court_ball_cradle', new THREE.TorusGeometry(0.082 * S, 0.018 * S, 8, 16), matRubber);
  cradleMesh.rotation.x = Math.PI * 0.5;
  cradleMesh.position.set(ballX, 0.018 * S, ballZ);
  animGroup.add(cradleMesh);

  const ballMesh = markNamedPart(makeMesh('court_volleyball', new THREE.SphereGeometry(rBall, 16, 12), matHeadband));
  ballMesh.position.set(ballX, rBall + 0.014 * S, ballZ);
  animGroup.add(ballMesh);

  const seamBandGeo = new THREE.TorusGeometry(rBall + 0.002 * S, 0.010 * S, 6, 20);
  const seam1 = makeMesh('volleyball_stripe_1', seamBandGeo, matBallA, false);
  seam1.position.copy(ballMesh.position);
  seam1.rotation.set(0.35, 0.4, 0.2);
  const seam2 = makeMesh('volleyball_stripe_2', seamBandGeo, matBallB, false);
  seam2.position.copy(ballMesh.position);
  seam2.rotation.set(Math.PI * 0.5 + 0.25, 0.1, 0.4);
  animGroup.add(seam1, seam2);
  seamBandGeo.dispose();

  // --- 5. Optional Asymmetric Hero Module: Referee Stand, Rear Steps & Digital LED Scoreboard ---
  if (hasRefereeRig) {
    const rLeftX = L.refX + L.refDeckW * 0.5;
    const rRightX = L.refX - L.refDeckW * 0.5;
    const rFrontZ = L.refDeckD * 0.5;
    const rBackZ = -L.refDeckD * 0.5;

    // 4 solid floor-grounded steel legs + non-slip rubber feet
    const refFootGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.4);
    for (const [lx, tagX] of [[rLeftX, 'in'], [rRightX, 'out']]) {
      for (const [lz, tagZ] of [[rFrontZ, 'f'], [rBackZ, 'b']]) {
        const legTopY = tagX === 'in' ? L.refRailTopY : L.refDeckY;
        makeStrutBetween(`ref_leg_${tagX}_${tagZ}`, [lx, 0.018 * S, lz], [lx, legTopY, lz], 0.020 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
        const rf = makeMesh(`ref_foot_${tagX}_${tagZ}`, refFootGeo, matRubber);
        rf.position.set(lx, 0.011 * S, lz);
        animGroup.add(rf);
      }
    }
    refFootGeo.dispose();

    // Cross-braces connecting referee stand rigidly to the right (-X) post
    makeStrutBetween('ref_post_brace_low', [rLeftX, 0.34 * S, 0], [-L.halfSpan, 0.34 * S, 0], 0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('ref_post_brace_high', [rLeftX, L.refDeckY, 0], [-L.halfSpan, L.refDeckY, 0], 0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S });

    // Elevated standing deck + rubber anti-slip mat
    const refDeck = markNamedPart(makeMesh('referee_platform_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.refDeckW + 0.06 * S, 0.048 * S, L.refDeckD + 0.06 * S, 0.012 * S, 2, 2.5)), matFrame));
    refDeck.position.set(L.refX, L.refDeckY, 0);
    const refTread = makeMesh('referee_deck_tread', makeRoundedBox(L.refDeckW - 0.04 * S, 0.012 * S, L.refDeckD - 0.04 * S, 0.005 * S, 1, 2.5), matRubber);
    refTread.position.set(L.refX, L.refDeckY + 0.030 * S, 0);
    animGroup.add(refDeck, refTread);

    // Rear (-Z) ladder steps (gives rich back_34 detail)
    const stepGeo = makeRoundedBox(L.refDeckW - 0.04 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.4);
    for (const [si, sy, sz] of [[1, 0.28 * S, rBackZ - 0.06 * S], [2, 0.56 * S, rBackZ - 0.02 * S]]) {
      const step = makeMesh(`ref_ladder_step_${si}`, stepGeo, matSteel);
      step.position.set(L.refX, sy, sz);
      animGroup.add(step);
    }
    stepGeo.dispose();

    // U-shaped waist safety handrail + front padded guard
    const railPts = [
      [rLeftX, L.refRailTopY, rBackZ],
      [rLeftX, L.refRailTopY, rFrontZ],
      [rRightX, L.refRailTopY, rFrontZ],
      [rRightX, L.refDeckY, rFrontZ]
    ];
    const railMesh = markNamedPart(makeMesh('referee_handrail', makeTaperedTube(railPts, 0.018 * S, 16, 8), matSteel));
    animGroup.add(railMesh);

    const railPad = makeMesh('referee_rail_pad', makeRoundedBox(0.062 * S, 0.062 * S, L.refDeckD * 0.78, 0.016 * S, 2, 2.4), matPad);
    railPad.position.set(rLeftX, L.refRailTopY, 0);
    animGroup.add(railPad);

    // Front (+Z) Digital LED Scoreboard Console mounted on referee handrail
    const sbW = 0.54 * S;
    const sbH = 0.28 * S;
    const sbD = 0.075 * S;
    const sbY = L.refRailTopY - 0.06 * S;
    const sbZ = rFrontZ + 0.045 * S;
    const sbHousing = markNamedPart(makeMesh('referee_scoreboard_housing', makeRecessedPanel(sbW, sbH, sbD, 0.026 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' }), matFrame));
    sbHousing.position.set(L.refX, sbY, sbZ);
    animGroup.add(sbHousing);

    mountSurfaceDecal('referee_scoreboard_screen', sbHousing, matScoreDecal, [sbW - 0.064 * S, sbH - 0.064 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.020 * S,
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const sbGlass = makeMesh('referee_scoreboard_glass', makeRoundedBox(sbW - 0.056 * S, sbH - 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlass, false);
    sbGlass.position.set(L.refX, sbY, sbZ + sbD * 0.5 - 0.006 * S);
    animGroup.add(sbGlass);
  }

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('net_center_top', animGroup, [0, L.netTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('court_floor_center', animGroup, [0, 0, 0.45 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  if (hasRefereeRig) {
    addSocket('referee_stand', animGroup, [L.refX, L.refDeckY + 0.036 * S, 0], [0, Math.PI * 0.5, 0], {
      accepts: ['character_rider']
    });
  }

  addCollider({
    name: 'col_post_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, L.postTopY * 0.5, 0],
    halfExtents: [L.baseW * 0.5, L.postTopY * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_post_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, L.postTopY * 0.5, 0],
    halfExtents: [L.baseW * 0.5, L.postTopY * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_net_barrier',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.netBotY + L.actualNetH * 0.5, 0],
    halfExtents: [L.netW * 0.5, L.actualNetH * 0.5, 0.04 * S],
    layer: 'prop'
  });
  if (hasRefereeRig) {
    addCollider({
      name: 'col_referee_stand',
      type: 'box',
      parentNode: animGroup,
      center: [L.refX, L.refRailTopY * 0.5, 0],
      halfExtents: [L.refDeckW * 0.55, L.refRailTopY * 0.5, L.refDeckD * 0.55],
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