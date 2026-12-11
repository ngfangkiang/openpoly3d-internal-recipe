// Asset: trackside_ad_banner | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Motorsport trackside hoarding with recessed frame, rear A-frame truss, floodlight gantry & optional tire barrier.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'trackside_ad_banner',
  name: 'Trackside Ad Banner',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'trackside_barrier', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'signage', 'billboard', 'banner', 'trackside', 'sponsor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left end alignment socket for chaining adjacent trackside banners',
    snap_right: 'Right end alignment socket for chaining adjacent trackside banners',
    top_stack: 'Top center rail mount for flags, cameras, or timing beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apex_red',
      options: ['apex_red', 'turbo_blue', 'gt_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.4,
      max: 4.8,
      step: 0.2
    },
    hasOverheadLamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTireBarrier: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Apex GP Hero Banner',
      values: { colorway: 'apex_red', accentColor: '', bannerWidth: 3.6, hasOverheadLamps: true, hasTireBarrier: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sprint Hoarding',
      values: { colorway: 'turbo_blue', accentColor: '', bannerWidth: 2.4, hasOverheadLamps: false, hasTireBarrier: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Endurance Barrier',
      values: { colorway: 'gt_emerald', accentColor: '', bannerWidth: 4.8, hasOverheadLamps: true, hasTireBarrier: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Circuit Floodlit',
      values: { colorway: 'apex_red', accentColor: '#00E5FF', bannerWidth: 3.8, hasOverheadLamps: true, hasTireBarrier: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Day Chicane Tire Wall',
      values: { colorway: 'turbo_blue', accentColor: '#FF9E2C', bannerWidth: 3.2, hasOverheadLamps: false, hasTireBarrier: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'trackside_start_gantry',
    'racing_tire_stack',
    'pit_lane_timing_board',
    'marshal_flag_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apex_red', 'turbo_blue', 'gt_emerald'], 'apex_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerWidth = clamp(options.bannerWidth, 2.4, 4.8, 3.6);
  const hasOverheadLamps = options.hasOverheadLamps !== undefined ? Boolean(options.hasOverheadLamps) : true;
  const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerWidth, hasOverheadLamps, hasTireBarrier, nightMode, scale: scaleVal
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
    apex_red: {
      frame: '#2C323B',
      trim: '#D9383A',
      steel: '#A6B2BF',
      concrete: '#8A9099',
      rubber: '#23272D',
      led: '#FF9E2C',
      adBg: '#161B22',
      adStripe: '#E63946',
      adHighlight: '#FFD166',
      brandTitle: 'APEX GP',
      brandSub: 'TURBO MOTORSPORT // R-SPEC'
    },
    turbo_blue: {
      frame: '#262E3A',
      trim: '#2B6CE6',
      steel: '#B2BECB',
      concrete: '#878E96',
      rubber: '#22262C',
      led: '#00E5FF',
      adBg: '#0E1A2B',
      adStripe: '#2F80ED',
      adHighlight: '#56CCF2',
      brandTitle: 'VELOCITY X',
      brandSub: 'AERO CIRCUIT // PRO SERIES'
    },
    gt_emerald: {
      frame: '#25302B',
      trim: '#2E9E5B',
      steel: '#ADB8B3',
      concrete: '#868D8A',
      rubber: '#222625',
      led: '#5CE68A',
      adBg: '#102119',
      adStripe: '#27AE60',
      adHighlight: '#F2C94C',
      brandTitle: 'GT VERDE',
      brandSub: 'ENDURANCE LAB // HYPERFUEL'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.apex_red;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = roleProfile.smoothness || 2.35;

  const S = scaleVal;
  const boardW = bannerWidth * S;
  const boardH = 1.24 * S;
  const boardD = 0.15 * S;
  const frameBorder = 0.068 * S;
  const recessD = 0.044 * S;
  const displayThick = 0.018 * S;
  const footingH = 0.14 * S;
  const footingW = 0.34 * S;
  const footingD = 0.42 * S;
  const boardBotY = 0.28 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const capH = 0.042 * S;
  const postW = 0.088 * S;
  const postD = 0.088 * S;
  const postZ = -boardD * 0.5 - postD * 0.46;
  const heelZ = postZ - 0.66 * S;
  const heelH = 0.11 * S;
  const postCount = bannerWidth >= 3.8 ? 3 : 2;
  const lampCount = bannerWidth >= 3.6 ? 3 : 2;
  const rBolt = 0.013 * S;
  const rTire = 0.24 * S;
  const tireH = 0.17 * S;
  const tireZ = boardD * 0.5 + rTire + 0.04 * S;
  const totalW = boardW + 0.12 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, frameBorder, recessD, displayThick,
    footingH, footingW, footingD, boardBotY, boardCenterY, boardTopY, capH,
    postW, postD, postZ, heelZ, heelH, postCount, lampCount,
    rBolt, rTire, tireH, tireZ, totalW
  });

  const matFrame = makeMat('mat_banner_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.40, metalness: 0.08, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_banner_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matConcrete = makeMat('mat_banner_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_banner_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_banner_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matAdDecal = makeCanvasDecal('mat_banner_ad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.adBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.adStripe;
    ctx2d.beginPath();
    ctx2d.moveTo(0, 0);
    ctx2d.lineTo(w * 0.28, 0);
    ctx2d.lineTo(w * 0.16, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.adHighlight;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, 0);
    ctx2d.lineTo(w * 0.335, 0);
    ctx2d.lineTo(w * 0.215, h);
    ctx2d.lineTo(w * 0.18, h);
    ctx2d.closePath();
    ctx2d.fill();

    const sq = 16;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < Math.ceil(w / sq); c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F4F6F9' : '#181C22';
        ctx2d.fillRect(c * sq, h - (2 - r) * sq, sq, sq);
      }
    }

    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.11, h * 0.44, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.adHighlight;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01', w * 0.11, h * 0.45, 56);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'italic 900 78px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brandTitle, w * 0.34, h * 0.40, w * 0.60);

    ctx2d.fillStyle = pal.adHighlight;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(pal.brandSub, w * 0.345, h * 0.68, w * 0.59);

    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, {
    width: 512,
    height: 256,
    roughness: 0.46,
    metalness: 0.04,
    transparent: false
  });

  const matHazardDecal = makeCanvasDecal('mat_banner_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2025';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1D2025';
    ctx2d.fillRect(14, h * 0.28, w - 28, h * 0.44);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('240V AC', w * 0.5, h * 0.51, w - 36);
  }, { width: 128, height: 64, roughness: 0.52, metalness: 0.06, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apex_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_banner_frame) matByName.mat_banner_frame.color.set(p.frame);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.trim);
    if (matByName.mat_banner_steel) matByName.mat_banner_steel.color.set(p.steel);
    if (matByName.mat_banner_led) {
      matByName.mat_banner_led.color.set(lHex);
      setDayEmissive(matByName.mat_banner_led, lHex, 0.18);
      setNightEmissive(matByName.mat_banner_led, lHex, 1.65);
    }
  });

  const mainColTargets = [];
  const braceColTargets = [];
  const tireColTargets = [];

  // 1. Main Signboard Frame + Recessed Display Backing + Ad Decal
  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessD, 0.016 * S, { face: '+z' })
  );
  const frameMesh = markNamedPart(makeMesh('banner_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(frameMesh);
  mainColTargets.push(frameMesh);
  frameGeo.dispose();

  const innerW = L.boardW - L.frameBorder * 2.04;
  const innerH = L.boardH - L.frameBorder * 2.04;
  const displayGeo = makeRoundedBox(innerW, innerH, L.displayThick, 0.004 * S, 1, 2.4);
  const displayMesh = markNamedPart(makeMesh('banner_display_board', displayGeo, matFrame));
  displayMesh.position.set(0, L.boardCenterY, L.boardD * 0.5 - L.recessD + L.displayThick * 0.5 + 0.004 * S);
  animGroup.add(displayMesh);
  displayGeo.dispose();

  mountSurfaceDecal('banner_front_ad_decal', displayMesh, matAdDecal, [innerW * 0.97, innerH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top rain-drip flashing cap & side protective rubber bumpers
  const capGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.boardW + 0.045 * S, L.capH, L.boardD + 0.036 * S, 0.010 * S, 2, smooth)
  );
  const capMesh = markNamedPart(makeMesh('banner_top_cap', capGeo, matTrim));
  capMesh.position.set(0, L.boardTopY + L.capH * 0.5 - 0.008 * S, 0);
  animGroup.add(capMesh);
  mainColTargets.push(capMesh);
  capGeo.dispose();

  const botTrimGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.boardW + 0.028 * S, 0.036 * S, L.boardD + 0.026 * S, 0.008 * S, 2, smooth)
  );
  const botTrim = makeMesh('banner_bottom_trim', botTrimGeo, matTrim);
  botTrim.position.set(0, L.boardBotY - 0.010 * S, 0);
  animGroup.add(botTrim);
  botTrimGeo.dispose();

  const bumperGeo = makeRoundedBox(0.058 * S, L.boardH + 0.02 * S, L.boardD + 0.032 * S, 0.018 * S, 2, smooth);
  const eyeRingGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14);
  for (const [sideIdx, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bumper = markNamedPart(makeMesh(`banner_bumper_${tag}`, bumperGeo, matRubber));
    bumper.position.set(sx * (L.boardW * 0.5 + 0.022 * S), L.boardCenterY, 0);
    animGroup.add(bumper);
    mainColTargets.push(bumper);

    const eyeRing = makeMesh(`banner_lift_eye_${tag}`, eyeRingGeo, matSteel);
    eyeRing.position.set(sx * (L.boardW * 0.44), L.boardTopY + L.capH + 0.016 * S, 0);
    animGroup.add(eyeRing);
    void sideIdx;
  }
  bumperGeo.dispose();
  eyeRingGeo.dispose();

  // Front perimeter tension clamp brackets (outside decal edges)
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.030 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const clampCount = L.postCount + 2;
  for (let i = 0; i < clampCount; i++) {
    const u = clampCount > 1 ? (i / (clampCount - 1)) * 2 - 1 : 0;
    const cx = u * (L.boardW * 0.42);
    const topClamp = makeMesh(`banner_clamp_top_${i + 1}`, clampGeo, matSteel);
    topClamp.position.set(cx, L.boardTopY - L.frameBorder * 0.48, L.boardD * 0.5 + 0.006 * S);
    animGroup.add(topClamp);

    const botClamp = makeMesh(`banner_clamp_bot_${i + 1}`, clampGeo, matSteel);
    botClamp.position.set(cx, L.boardBotY + L.frameBorder * 0.48, L.boardD * 0.5 + 0.006 * S);
    animGroup.add(botClamp);
  }
  clampGeo.dispose();

  // 2. Concrete Footings, Vertical Steel Stanchions & Rear A-Frame Bracing
  const postXs = [];
  const postSpanHalf = L.boardW * 0.38;
  for (let i = 0; i < L.postCount; i++) {
    const u = L.postCount > 1 ? (i / (L.postCount - 1)) * 2 - 1 : 0;
    postXs.push(u * postSpanHalf);
  }

  const footingGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.footingW, L.footingH, L.footingD, 0.018 * S, 2, smooth, 0.88)
  );
  const basePlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.postW * 2.15, 0.024 * S, L.postD * 2.15, 0.005 * S, 1, 2.6)
  );
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);
  const postH = L.boardTopY - L.footingH - 0.02 * S;
  const postGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.postW, postH, L.postD, 0.010 * S, 1, 2.8)
  );
  const heelGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.24 * S, L.heelH, 0.28 * S, 0.015 * S, 2, smooth, 0.90)
  );

  for (let i = 0; i < postXs.length; i++) {
    const px = postXs[i];
    const footing = markNamedPart(makeMesh(`banner_footing_${i + 1}`, footingGeo, matConcrete));
    footing.position.set(px, L.footingH * 0.5, L.postZ + 0.04 * S);
    animGroup.add(footing);
    mainColTargets.push(footing);

    const plate = makeMesh(`banner_base_plate_${i + 1}`, basePlateGeo, matSteel);
    plate.position.set(px, L.footingH + 0.010 * S, L.postZ);
    animGroup.add(plate);

    for (const bx of [-0.058 * S, 0.058 * S]) {
      for (const bz of [-0.058 * S, 0.058 * S]) {
        const bolt = makeMesh(`banner_bolt_${i + 1}_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
        bolt.position.set(px + bx, L.footingH + 0.028 * S, L.postZ + bz);
        animGroup.add(bolt);
      }
    }

    const post = markNamedPart(makeMesh(`banner_stanchion_${i + 1}`, postGeo, matSteel));
    post.position.set(px, L.footingH + postH * 0.5, L.postZ);
    animGroup.add(post);
    mainColTargets.push(post);

    const heel = makeMesh(`banner_rear_heel_${i + 1}`, heelGeo, matConcrete);
    heel.position.set(px, L.heelH * 0.5, L.heelZ);
    animGroup.add(heel);
    braceColTargets.push(heel);

    const diagStrut = makeStrutBetween(
      `banner_rear_brace_${i + 1}`,
      [px, L.boardTopY - 0.14 * S, L.postZ],
      [px, L.heelH * 0.72, L.heelZ],
      [0.026 * S, 0.030 * S],
      matSteel,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
    braceColTargets.push(diagStrut);

    const tieStrut = makeStrutBetween(
      `banner_ground_tie_${i + 1}`,
      [px, L.footingH * 0.65, L.postZ],
      [px, L.heelH * 0.65, L.heelZ],
      0.020 * S,
      matSteel,
      { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
    );
    braceColTargets.push(tieStrut);
  }
  footingGeo.dispose();
  basePlateGeo.dispose();
  boltGeo.dispose();
  postGeo.dispose();
  heelGeo.dispose();

  // Rear horizontal cross-rails & offset X-bracing (zero Z-fighting)
  const railSpan = postSpanHalf * 2 + L.postW * 0.8;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const upperRailY = L.boardTopY - 0.20 * S;
  const lowerRailY = L.boardBotY + 0.18 * S;
  const railZ = L.postZ - L.postD * 0.5 - 0.018 * S;

  const upperRail = makeMesh('banner_rear_rail_top', railGeo, matSteel);
  upperRail.position.set(0, upperRailY, railZ);
  animGroup.add(upperRail);

  const lowerRail = makeMesh('banner_rear_rail_bot', railGeo, matSteel);
  lowerRail.position.set(0, lowerRailY, railZ);
  animGroup.add(lowerRail);
  railGeo.dispose();

  for (let i = 0; i < postXs.length - 1; i++) {
    const xA = postXs[i];
    const xB = postXs[i + 1];
    makeStrutBetween(
      `banner_xbrace_a_${i + 1}`,
      [xA, lowerRailY, railZ - 0.012 * S],
      [xB, upperRailY, railZ - 0.012 * S],
      0.014 * S,
      matSteel,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      `banner_xbrace_b_${i + 1}`,
      [xA, upperRailY, railZ + 0.010 * S],
      [xB, lowerRailY, railZ + 0.010 * S],
      0.014 * S,
      matSteel,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Asymmetric rear power junction box + hazard decal + armored conduit (back_34 focal detail)
  const jboxX = postXs[0];
  const jboxY = L.boardBotY + 0.34 * S;
  const jboxZ = L.postZ - L.postD * 0.5 - 0.078 * S;
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.28 * S, 0.12 * S, 0.014 * S, 2, smooth));
  const jboxMesh = markNamedPart(makeMesh('banner_junction_box', jboxGeo, matFrame));
  jboxMesh.position.set(jboxX, jboxY, jboxZ);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  mountSurfaceDecal('banner_jbox_hazard', jboxMesh, matHazardDecal, [0.16 * S, 0.08 * S], {
    face: '-z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const statusLedGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const statusLed = makeMesh('banner_jbox_status_led', statusLedGeo, matLed, false);
  statusLed.position.set(jboxX + 0.062 * S, jboxY + 0.085 * S, jboxZ - 0.062 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const conduitGeo = makeTaperedTube(
    [
      [jboxX, jboxY + 0.13 * S, jboxZ + 0.01 * S],
      [jboxX, jboxY + 0.32 * S, jboxZ + 0.03 * S],
      [jboxX + 0.06 * S, L.boardTopY - 0.08 * S, L.postZ - 0.03 * S],
      [jboxX + 0.08 * S, L.boardTopY - 0.02 * S, -0.02 * S]
    ],
    0.014 * S,
    { tubularSeg: 14, radialSeg: 8 }
  );
  const conduitMesh = makeMesh('banner_power_conduit', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 3. Conditional Structure Knob 1: Overhead Floodlight Gantry & Night Accent Strip
  if (hasOverheadLamps) {
    const stripGeo = makeRoundedBox(L.boardW * 0.90, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const accentStrip = markNamedPart(makeMesh('banner_top_led_strip', stripGeo, matLed, false));
    accentStrip.position.set(0, L.boardTopY - 0.012 * S, L.boardD * 0.5 + 0.014 * S);
    animGroup.add(accentStrip);
    stripGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.085 * S, 0.16 * S, 0.016 * S, 2, smooth));
    const ledCoreGeo = makeRoundedBox(0.21 * S, 0.024 * S, 0.11 * S, 0.005 * S, 1, 2.2);
    const lensGeo = makeRoundedBox(0.22 * S, 0.012 * S, 0.12 * S, 0.003 * S, 1, 2.2);

    const lampSpanHalf = L.boardW * 0.33;
    for (let i = 0; i < L.lampCount; i++) {
      const u = L.lampCount > 1 ? (i / (L.lampCount - 1)) * 2 - 1 : 0;
      const lx = u * lampSpanHalf;
      const armGeo = makeTaperedTube(
        [
          [lx, L.boardTopY - 0.02 * S, -0.02 * S],
          [lx, L.boardTopY + 0.24 * S, 0.02 * S],
          [lx, L.boardTopY + 0.31 * S, 0.24 * S],
          [lx, L.boardTopY + 0.25 * S, 0.44 * S]
        ],
        [0.022 * S, 0.018 * S, 0.016 * S, 0.016 * S],
        { tubularSeg: 14, radialSeg: 8 }
      );
      const armMesh = markNamedPart(makeMesh(`banner_lamp_arm_${i + 1}`, armGeo, matSteel));
      animGroup.add(armMesh);
      mainColTargets.push(armMesh);
      armGeo.dispose();

      const lampGroupY = L.boardTopY + 0.23 * S;
      const lampGroupZ = 0.46 * S;
      const lampPitch = 0.42;

      const hood = markNamedPart(makeMesh(`banner_lamp_hood_${i + 1}`, hoodGeo, matFrame));
      hood.position.set(lx, lampGroupY, lampGroupZ);
      hood.rotation.x = lampPitch;
      animGroup.add(hood);

      const core = makeMesh(`banner_lamp_led_${i + 1}`, ledCoreGeo, matLed, false);
      core.position.set(lx, lampGroupY - 0.036 * S, lampGroupZ - 0.014 * S);
      core.rotation.x = lampPitch;
      animGroup.add(core);

      const lens = makeMesh(`banner_lamp_lens_${i + 1}`, lensGeo, matGlass, false);
      lens.position.set(lx, lampGroupY - 0.048 * S, lampGroupZ - 0.019 * S);
      lens.rotation.x = lampPitch;
      animGroup.add(lens);
    }
    hoodGeo.dispose();
    ledCoreGeo.dispose();
    lensGeo.dispose();
  }

  // 4. Conditional Structure Knob 2: Trackside Safety Tire Barrier
  if (hasTireBarrier) {
    const rOuter = L.rTire;
    const rRim = L.rTire * 0.46;
    const halfTh = L.tireH * 0.5;
    const tireGeo = makeLatheProfile([
      [0, -halfTh * 0.72],
      [rRim, -halfTh * 0.72],
      [rRim * 1.08, -halfTh],
      [rOuter * 0.88, -halfTh],
      [rOuter, -halfTh * 0.58],
      [rOuter, halfTh * 0.58],
      [rOuter * 0.88, halfTh],
      [rRim * 1.08, halfTh],
      [rRim, halfTh * 0.72],
      [0, halfTh * 0.72]
    ], 18);

    const stackCount = Math.max(2, Math.floor((L.boardW * 0.88) / (L.rTire * 2.15)));
    const stackSpacing = stackCount > 1 ? (L.boardW * 0.78) / (stackCount - 1) : 0;
    const stackStartX = -stackSpacing * (stackCount - 1) * 0.5;

    for (let i = 0; i < stackCount; i++) {
      const tx = stackStartX + i * stackSpacing;
      const tierCount = (i === 0 || i === stackCount - 1) ? 2 : 1;
      for (let t = 0; t < tierCount; t++) {
        const tire = markNamedPart(makeMesh(`banner_safety_tire_${i + 1}_${t + 1}`, tireGeo, matRubber));
        tire.position.set(tx, halfTh + t * (L.tireH - 0.008 * S), L.tireZ);
        animGroup.add(tire);
        tireColTargets.push(tire);
      }

      const strapGeo = makeTaperedTube([
        [tx - L.rTire * 0.92, L.tireH * 0.45, L.tireZ + L.rTire * 0.52],
        [tx, L.tireH * 0.45, L.tireZ + L.rTire * 1.04],
        [tx + L.rTire * 0.92, L.tireH * 0.45, L.tireZ + L.rTire * 0.52]
      ], 0.022 * S, { profile: 'strap', aspect: 1.8, tubularSeg: 10, radialSeg: 6 });
      const strap = makeMesh(`banner_tire_strap_${i + 1}`, strapGeo, matTrim);
      animGroup.add(strap);
      strapGeo.dispose();
    }
    tireGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-L.totalW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('snap_right', animGroup, [L.totalW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(mainColTargets, {
    name: 'col_banner_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(braceColTargets, {
    name: 'col_banner_braces',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasTireBarrier && tireColTargets.length > 0) {
    addAutoCollider(tireColTargets, {
      name: 'col_tire_barrier',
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