// Asset: sitdown_racing_arcade | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sit-Down Racing Arcade Cabinet with sliding bucket seat, steering wheel, gated shifter & illuminated marquee.
export const meta = {
  id: 'sitdown_racing_arcade',
  name: 'Sit-Down Racing Arcade',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_controls', 'seatable_cockpit', 'customizable_colorway'],
  sceneTags: ['arcade', 'racing', 'retro', 'tech', 'cabinet', 'simulator', 'cockpit', 'neon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Racing bucket seat anchor facing the steering wheel and CRT display (-Z)',
    top_stack: 'Flat upper cabinet hood for stacking trophies, plushies, or small props',
    cup_slot: 'Recessed left-hand dashboard cup holder for soda cans or energy drinks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'daytona_red',
      options: ['daytona_red', 'cyber_cobalt', 'turbo_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetLength: {
      type: 'number',
      group: 'proportion',
      default: 1.70,
      min: 1.45,
      max: 1.95,
      step: 0.05
    },
    hasOverheadMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRearSpoiler: {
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
      label: 'Daytona Red Deluxe',
      values: { colorway: 'daytona_red', accentColor: '', cabinetLength: 1.70, hasOverheadMarquee: true, hasRearSpoiler: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Home Cockpit',
      values: { colorway: 'cyber_cobalt', accentColor: '', cabinetLength: 1.45, hasOverheadMarquee: false, hasRearSpoiler: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tournament GT',
      values: { colorway: 'turbo_yellow', accentColor: '', cabinetLength: 1.95, hasOverheadMarquee: true, hasRearSpoiler: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Arcade',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', cabinetLength: 1.75, hasOverheadMarquee: true, hasRearSpoiler: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Back Marquee Racer',
      values: { colorway: 'turbo_yellow', accentColor: '#FF3B6B', cabinetLength: 1.60, hasOverheadMarquee: true, hasRearSpoiler: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'upright_arcade_cabinet',
    'arcade_token_changer',
    'neon_arcade_sign',
    'retro_crt_tv_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['daytona_red', 'cyber_cobalt', 'turbo_yellow'], 'daytona_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetLength = clamp(options.cabinetLength, 1.45, 1.95, 1.70);
  const hasOverheadMarquee = options.hasOverheadMarquee !== undefined ? Boolean(options.hasOverheadMarquee) : true;
  const hasRearSpoiler = options.hasRearSpoiler !== undefined ? Boolean(options.hasRearSpoiler) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetLength, hasOverheadMarquee, hasRearSpoiler, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    daytona_red:  { body: '#D6383E', trim: '#2E333B', seat: '#262B33', seatStripe: '#F4F6F8', metal: '#B8C4D0', darkMetal: '#3A414A', accent: '#FF9E2C', neon: '#FF3B6B' },
    cyber_cobalt: { body: '#2B62CC', trim: '#252B36', seat: '#1E2430', seatStripe: '#DCE8F5', metal: '#B4C2D1', darkMetal: '#343C48', accent: '#00E5FF', neon: '#00E5FF' },
    turbo_yellow: { body: '#E6B422', trim: '#2C3038', seat: '#24282E', seatStripe: '#FFF6E5', metal: '#BDC8D4', darkMetal: '#393E47', accent: '#FF4F38', neon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.daytona_red;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const totalL = cabinetLength * S;
  const halfL = totalL * 0.5;
  const bodyW = 0.92 * S;
  const footH = 0.032 * S;
  const deckH = 0.11 * S;
  const deckTopY = footH + deckH;
  const cabD = 0.68 * S;
  const cabCenterZ = -halfL + cabD * 0.5 + 0.04 * S;
  const cabFrontZ = cabCenterZ + cabD * 0.5;
  const cabRearZ = cabCenterZ - cabD * 0.5;
  const cabLowerH = 0.64 * S;
  const dashTopY = deckTopY + cabLowerH;
  const hoodH = 0.68 * S;
  const hoodTopY = dashTopY + hoodH;
  const seatZ = halfL - 0.36 * S;
  const seatCushionY = deckTopY + 0.28 * S;
  const rWheel = 0.165 * S;
  const rKnob = 0.028 * S;
  const rSpeaker = 0.068 * S;
  const rGauge = 0.046 * S;
  const rFoot = 0.042 * S;
  const L = strictLayout({
    S, totalL, halfL, bodyW, footH, deckH, deckTopY,
    cabD, cabCenterZ, cabFrontZ, cabRearZ, cabLowerH, dashTopY, hoodH, hoodTopY,
    seatZ, seatCushionY, rWheel, rKnob, rSpeaker, rGauge, rFoot,
    hasOverheadMarquee, hasRearSpoiler
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_arcade_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.22
  });
  const matTrim = makeMat('mat_arcade_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matSeat = makeMat('mat_arcade_seat', 'cloth_accent', {
    color: pal.seat, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matStripe = makeMat('mat_arcade_stripe', 'cloth_accent', {
    color: pal.seatStripe, roughness: 0.52, metalness: 0.04
  });
  const matRubber = makeMat('mat_arcade_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_arcade_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_arcade_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_arcade_glass', 'glass_clear', {
    color: '#9BE3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.26, depthWrite: false
  });
  const matNeon = makeMat('mat_arcade_neon', 'emissive_core', {
    color: neonHex, roughness: 0.18, metalness: 0.08,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_arcade_screen_decal', (ctx2d, w, h) => {
    const skyGrad = ctx2d.createLinearGradient(0, 0, 0, h * 0.48);
    skyGrad.addColorStop(0, '#0E2468');
    skyGrad.addColorStop(0.65, '#2E7DE9');
    skyGrad.addColorStop(1, '#9FE8FF');
    ctx2d.fillStyle = skyGrad;
    ctx2d.fillRect(0, 0, w, h * 0.48);

    ctx2d.fillStyle = '#3B9E4C';
    ctx2d.fillRect(0, h * 0.48, w, h * 0.52);

    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.44, h * 0.48);
    ctx2d.lineTo(w * 0.56, h * 0.48);
    ctx2d.lineTo(w * 0.92, h);
    ctx2d.lineTo(w * 0.08, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#FF3B3B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.44, h * 0.48);
    ctx2d.lineTo(w * 0.08, h);
    ctx2d.moveTo(w * 0.56, h * 0.48);
    ctx2d.lineTo(w * 0.92, h);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFD84D';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([18, 16]);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.49);
    ctx2d.lineTo(w * 0.50, h);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.24, h * 0.34, w * 0.52, 18);
    ctx2d.fillStyle = '#181C24';
    for (let i = 0; i < 10; i++) {
      if (i % 2 === 0) ctx2d.fillRect(w * 0.24 + i * (w * 0.052), h * 0.34, w * 0.052, 9);
      else ctx2d.fillRect(w * 0.24 + i * (w * 0.052), h * 0.34 + 9, w * 0.052, 9);
    }

    ctx2d.fillStyle = '#E63946';
    ctx2d.fillRect(w * 0.38, h * 0.76, w * 0.24, h * 0.14);
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(w * 0.41, h * 0.72, w * 0.18, h * 0.06);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.39, h * 0.82, 22, 10);
    ctx2d.fillRect(w * 0.61 - 22, h * 0.82, 22, 10);

    ctx2d.fillStyle = '#FFE047';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1ST  LAP 2/3', 24, 42, w * 0.48);
    ctx2d.textAlign = 'right';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('TIME 58', w - 24, 42, w * 0.36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('248 KM/H', w - 24, h - 22, w * 0.44);
  }, {
    width: 512, height: 384, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.30
  });

  const matMarqueeDecal = makeCanvasDecal('mat_arcade_marquee_decal', (ctx2d, w, h) => {
    const bg = ctx2d.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0, '#1B2030');
    bg.addColorStop(0.5, '#C9303E');
    bg.addColorStop(1, '#1B2030');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#FFFFFF';
    for (let i = 0; i < 16; i++) {
      if (i % 2 === 0) {
        ctx2d.fillRect(i * (w / 16), 0, w / 16, 16);
        ctx2d.fillRect(i * (w / 16), h - 16, w / 16, 16);
      }
    }
    ctx2d.fillStyle = '#FFD644';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TURBO APEX GP', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.06, transparent: false,
    dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFE8A3', nightEmissiveIntensity: 1.35
  });

  const matSideArtDecal = makeCanvasDecal('mat_arcade_side_art', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D222B';
    ctx2d.beginPath();
    ctx2d.moveTo(16, h * 0.18);
    ctx2d.lineTo(w - 16, h * 0.10);
    ctx2d.lineTo(w - 28, h * 0.86);
    ctx2d.lineTo(24, h * 0.92);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFD644';
    ctx2d.fillRect(28, h * 0.22, w - 60, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01', w * 0.5, h * 0.58, w - 64);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.05 });

  const matGaugeDecal = makeCanvasDecal('mat_arcade_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE6F2';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B4E';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.9, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.76, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RPM', w * 0.5, h * 0.76, w * 0.48);
  }, {
    width: 256, height: 256, roughness: 0.18, metalness: 0.08, clipCircle: true,
    dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFBE55', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.daytona_red;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_arcade_body) matByName.mat_arcade_body.color.set(p.body);
    if (matByName.mat_arcade_trim) matByName.mat_arcade_trim.color.set(p.trim);
    if (matByName.mat_arcade_seat) matByName.mat_arcade_seat.color.set(p.seat);
    if (matByName.mat_arcade_stripe) matByName.mat_arcade_stripe.color.set(p.seatStripe);
    if (matByName.mat_arcade_metal) matByName.mat_arcade_metal.color.set(p.metal);
    if (matByName.mat_arcade_dark_metal) matByName.mat_arcade_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_arcade_neon) {
      matByName.mat_arcade_neon.color.set(nHex);
      setDayEmissive(matByName.mat_arcade_neon, nHex, 0.28);
      setNightEmissive(matByName.mat_arcade_neon, nHex, 1.45);
    }
    if (matByName.mat_arcade_screen_decal) {
      setDayEmissive(matByName.mat_arcade_screen_decal, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_arcade_screen_decal, '#FFFFFF', 1.30);
    }
    if (matByName.mat_arcade_marquee_decal) {
      setDayEmissive(matByName.mat_arcade_marquee_decal, '#FFF2CC', 0.32);
      setNightEmissive(matByName.mat_arcade_marquee_decal, '#FFE8A3', 1.35);
    }
    if (matByName.mat_arcade_gauge_decal) {
      setDayEmissive(matByName.mat_arcade_gauge_decal, '#FFE4A8', 0.25);
      setNightEmissive(matByName.mat_arcade_gauge_decal, '#FFBE55', 1.15);
    }
  });

  // 1. Base Platform, Feet & Side Rocker Skirts
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.deckH, L.totalL, 0.022 * S, 2, smooth));
  const deckMesh = markNamedPart(makeMesh('arcade_base_deck', deckGeo, matTrim));
  deckMesh.position.set(0, L.footH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.55], [L.rFoot * 0.72, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const [sx, tx] of [[-1, 'r'], [1, 'l']]) {
    for (const [sz, tz] of [[-1, 'b'], [1, 'f']]) {
      const foot = makeMesh(`arcade_foot_${tz}${tx}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.11 * S), 0, sz * (L.halfL - 0.14 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const matGeo = makeRoundedBox(L.bodyW * 0.76, 0.016 * S, L.totalL - L.cabD - 0.18 * S, 0.006 * S, 1, 2.5);
  const footMat = makeMesh('arcade_foot_mat', matGeo, matRubber);
  footMat.position.set(0, L.deckTopY + 0.004 * S, L.cabFrontZ + (L.halfL - L.cabFrontZ) * 0.5 - 0.02 * S);
  animGroup.add(footMat);
  matGeo.dispose();

  const skirtPts = [
    [-L.halfL + 0.04 * S, 0],
    [L.halfL - 0.05 * S, 0],
    [L.halfL - 0.10 * S, 0.15 * S],
    [L.cabFrontZ + 0.08 * S, 0.17 * S],
    [L.cabFrontZ - 0.04 * S, 0.24 * S],
    [-L.halfL + 0.06 * S, 0.22 * S]
  ];
  const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtPts, 0.055 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const stripGeo = makeRoundedBox(0.016 * S, 0.020 * S, L.totalL * 0.78, 0.005 * S, 1, 2.6);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const skirt = makeMesh(`arcade_side_skirt_${tag}`, skirtGeo, matBody);
    skirt.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.footH + 0.02 * S, 0);
    animGroup.add(skirt);

    const strip = makeMesh(`arcade_neon_rail_${tag}`, stripGeo, matNeon, false);
    strip.position.set(sx * (L.bodyW * 0.5 + 0.036 * S), L.footH + 0.11 * S, 0.02 * S);
    animGroup.add(strip);
  }
  skirtGeo.dispose();
  stripGeo.dispose();

  // 2. Main Monitor Cabinet, Sculpted Hood & CRT Screen
  const cabGroup = makeGroup('cabinet_group');
  animGroup.add(cabGroup);

  const cabLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, L.cabLowerH, L.cabD, 0.024 * S, 2, smooth, 0.96));
  const cabLower = markNamedPart(makeMesh('cabinet_lower_body', cabLowerGeo, matBody));
  cabLower.position.set(0, L.deckTopY + L.cabLowerH * 0.5 - 0.01 * S, L.cabCenterZ);
  cabGroup.add(cabLower);
  cabLowerGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, L.hoodH, L.cabD * 0.90, 0.036 * S, 2, smooth, 0.93));
  const hoodMesh = markNamedPart(makeMesh('cabinet_monitor_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.dashTopY + L.hoodH * 0.5 - 0.02 * S, L.cabCenterZ - 0.02 * S);
  cabGroup.add(hoodMesh);
  hoodGeo.dispose();

  const screenBezelW = L.bodyW * 0.78;
  const screenBezelH = L.hoodH * 0.78;
  const screenBezelD = 0.10 * S;
  const screenBezelGeo = makeRecessedPanel(screenBezelW, screenBezelH, screenBezelD, 0.052 * S, 0.068 * S, 0.012 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('cabinet_screen_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(0, L.dashTopY + L.hoodH * 0.50, L.cabCenterZ + L.cabD * 0.44);
  screenBezel.rotation.x = -0.14;
  cabGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const screenPlaneGeo = makeRoundedBox(screenBezelW - 0.115 * S, screenBezelH - 0.115 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const screenBacking = makeMesh('cabinet_screen_backing', screenPlaneGeo, matTrim, false);
  screenBacking.position.set(0, 0, -0.014 * S);
  screenBezel.add(screenBacking);
  screenPlaneGeo.dispose();

  mountSurfaceDecal('arcade_screen_display', screenBacking, matScreenDecal, [screenBezelW - 0.125 * S, screenBezelH - 0.125 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: screenBezel
  });

  const glassGeo = makeRoundedBox(screenBezelW - 0.105 * S, screenBezelH - 0.105 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const screenGlass = makeMesh('arcade_screen_glass', glassGeo, matGlass, false);
  screenGlass.position.set(0, 0, 0.016 * S);
  screenBezel.add(screenGlass);
  glassGeo.dispose();

  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    mountSurfaceDecal(`cabinet_side_art_${tag}`, cabLower, matSideArtDecal, [0.34 * S, 0.34 * S], {
      face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: cabGroup
    });
  }

  // Coin Door & Lower Right Service Box
  const coinDoorGeo = makeRecessedPanel(0.22 * S, 0.28 * S, 0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  const coinDoor = markNamedPart(makeMesh('cabinet_coin_door', coinDoorGeo, matDarkMetal));
  coinDoor.position.set(-0.24 * S, L.deckTopY + 0.26 * S, L.cabFrontZ + 0.008 * S);
  cabGroup.add(coinDoor);
  coinDoorGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.038 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  const coinBtn = makeMesh('cabinet_coin_led', coinSlotGeo, matNeon, false);
  coinBtn.position.set(-0.24 * S, L.deckTopY + 0.31 * S, L.cabFrontZ + 0.022 * S);
  cabGroup.add(coinBtn);
  coinSlotGeo.dispose();

  // Rear Service Panel & Cooling Louvers (back_34 polish)
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.68, L.cabLowerH * 0.72, 0.042 * S, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('cabinet_rear_hatch', rearPanelGeo, matTrim);
  rearPanel.position.set(0, L.deckTopY + L.cabLowerH * 0.48, L.cabRearZ - 0.004 * S);
  cabGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.56, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.5);
  for (let vi = 0; vi < 4; vi++) {
    const louver = makeMesh(`cabinet_rear_vent_${vi + 1}`, louverGeo, matDarkMetal);
    louver.position.set(0, L.dashTopY + 0.14 * S + vi * 0.095 * S, L.cabRearZ - 0.012 * S);
    louver.rotation.x = 0.25;
    cabGroup.add(louver);
  }
  louverGeo.dispose();

  const handlePts = [[-0.08 * S, 0, 0], [-0.07 * S, 0, -0.045 * S], [0.07 * S, 0, -0.045 * S], [0.08 * S, 0, 0]];
  const rearHandleGeo = makeTaperedTube(handlePts, 0.011 * S, 10, 8);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const rHandle = makeMesh(`cabinet_rear_handle_${tag}`, rearHandleGeo, matMetal);
    rHandle.position.set(sx * (L.bodyW * 0.30), L.dashTopY - 0.06 * S, L.cabRearZ - 0.002 * S);
    cabGroup.add(rHandle);
  }
  rearHandleGeo.dispose();

  // 3. Dashboard, Gauges, Buttons, Pedals, Steering Wheel & Gated Shifter
  const dashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.14 * S, 0.32 * S, 0.028 * S, 2, smooth));
  const dashMesh = markNamedPart(makeMesh('arcade_dashboard', dashGeo, matTrim));
  dashMesh.position.set(0, L.dashTopY - 0.04 * S, L.cabFrontZ + 0.08 * S);
  animGroup.add(dashMesh);
  dashGeo.dispose();

  const binnacleGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.12, 0.036 * S], [L.rGauge * 0.94, 0.036 * S], [0, 0.032 * S]
  ], 14);
  for (const [gx, tag] of [[-0.09 * S, 'tach'], [0.09 * S, 'speed']]) {
    const bezel = makeMesh(`dash_gauge_${tag}`, binnacleGeo, matDarkMetal);
    bezel.rotation.x = Math.PI * 0.5 - 0.32;
    bezel.position.set(gx, L.dashTopY + 0.042 * S, L.cabFrontZ + 0.02 * S);
    animGroup.add(bezel);

    mountSurfaceDecal(`dash_dial_${tag}`, bezel, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
      face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: bezel
    });
  }
  binnacleGeo.dispose();

  const btnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.018 * S], [0, 0.020 * S]], 10);
  for (const [bi, bx, bMat] of [[1, 0.24 * S, matNeon], [2, 0.30 * S, matBody]]) {
    const btn = makeMesh(`dash_button_${bi}`, btnGeo, bMat, false);
    btn.position.set(bx, L.dashTopY + 0.022 * S, L.cabFrontZ + 0.14 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Left-side Dashboard Cup Holder
  const cupRingGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.052 * S, 0.044 * S], [0.042 * S, 0.044 * S], [0.038 * S, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const cupHolder = makeMesh('dash_cup_holder', cupRingGeo, matDarkMetal);
  cupHolder.position.set(0.35 * S, L.dashTopY + 0.018 * S, L.cabFrontZ + 0.15 * S);
  animGroup.add(cupHolder);
  cupRingGeo.dispose();

  // Steering Column & Interactive Steering Wheel Pivot
  const wheelY = L.dashTopY - 0.01 * S;
  const wheelZ = L.cabFrontZ + 0.33 * S;
  makeStrutBetween('steer_column_shaft', [0, L.dashTopY - 0.03 * S, L.cabFrontZ + 0.10 * S], [0, wheelY, wheelZ], 0.032 * S, matDarkMetal, {
    embed: 0.02 * S, radialSeg: 10, parent: animGroup
  });

  const steerWheelPivot = markNamedPart(mountPivotAtLocal('steer_wheel_pivot', animGroup, [0, wheelY, wheelZ], {
    role: 'steering_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const steerOffset = makeOffsetGroup(steerWheelPivot, 'steer_wheel_offset');

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.024 * S, 10, 22);
  const steerRim = markNamedPart(makeMesh('steer_wheel_rim', rimGeo, matRubber));
  steerOffset.add(steerRim);
  rimGeo.dispose();

  const topMarkerGeo = makeRoundedBox(0.028 * S, 0.050 * S, 0.050 * S, 0.006 * S, 1, 2.5);
  const topMarker = makeMesh('steer_top_stripe', topMarkerGeo, matBody);
  topMarker.position.set(0, L.rWheel, 0);
  steerOffset.add(topMarker);
  topMarkerGeo.dispose();

  const hubGeo = makeLatheProfile([[0, -0.024 * S], [0.056 * S, -0.024 * S], [0.052 * S, 0.024 * S], [0, 0.028 * S]], 14);
  const steerHub = makeMesh('steer_wheel_hub', hubGeo, matDarkMetal);
  steerHub.rotation.x = Math.PI * 0.5;
  steerOffset.add(steerHub);
  hubGeo.dispose();

  const spokeAngles = [-Math.PI * 0.12, Math.PI + Math.PI * 0.12, -Math.PI * 0.5];
  for (let si = 0; si < spokeAngles.length; si++) {
    const ang = spokeAngles[si];
    makeStrutBetween(
      `steer_spoke_${si + 1}`,
      [Math.cos(ang) * 0.03 * S, Math.sin(ang) * 0.03 * S, 0],
      [Math.cos(ang) * (L.rWheel - 0.012 * S), Math.sin(ang) * (L.rWheel - 0.012 * S), 0],
      0.015 * S, matMetal, { embed: 0.012 * S, radialSeg: 8, parent: steerOffset }
    );
  }

  // Right-side Gated Gear Shifter (Mandatory hinge_mechanism baseline joint: lever_pivot)
  const shifterX = -0.34 * S;
  const shifterY = L.dashTopY + 0.015 * S;
  const shifterZ = L.cabFrontZ + 0.14 * S;
  const gateGeo = makeRecessedPanel(0.11 * S, 0.065 * S, 0.15 * S, 0.016 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' });
  const gateMesh = makeMesh('shifter_gate_housing', gateGeo, matDarkMetal);
  gateMesh.position.set(shifterX, shifterY - 0.015 * S, shifterZ);
  animGroup.add(gateMesh);
  gateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [shifterX, shifterY, shifterZ], {
    role: 'shifter_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0.12, 0, 0] });

  const stalkGeo = makeLatheProfile([[0, -0.02 * S], [0.011 * S, -0.02 * S], [0.009 * S, 0.14 * S], [0, 0.14 * S]], 10);
  const stalkMesh = makeMesh('shifter_stalk', stalkGeo, matMetal);
  leverOffset.add(stalkMesh);
  stalkGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(L.rKnob, 12, 10);
  const knobMesh = markNamedPart(makeMesh('shifter_knob', knobGeo, matBody));
  knobMesh.position.set(0, 0.155 * S, 0);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  // Foot Pedals (Gas & Brake)
  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.145 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  for (const [px, tag] of [[-0.085 * S, 'gas'], [0.075 * S, 'brake']]) {
    const pedal = makeMesh(`arcade_pedal_${tag}`, pedalGeo, matMetal);
    pedal.position.set(px, L.deckTopY + 0.11 * S, L.cabFrontZ + 0.065 * S);
    pedal.rotation.x = -0.45;
    animGroup.add(pedal);
    makeStrutBetween(
      `pedal_arm_${tag}`,
      [px, L.deckTopY + 0.17 * S, L.cabFrontZ - 0.02 * S],
      [px, L.deckTopY + 0.12 * S, L.cabFrontZ + 0.055 * S],
      0.011 * S, matDarkMetal, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  pedalGeo.dispose();

  // 4. Sliding Racing Bucket Seat (Prismatic Slide Joint: drawer_seat_pivot)
  const railGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.56 * S, 0.005 * S, 1, 2.4);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const rail = makeMesh(`seat_slide_rail_${tag}`, railGeo, matMetal);
    rail.position.set(sx * 0.19 * S, L.deckTopY + 0.010 * S, L.seatZ - 0.02 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const seatPivot = markNamedPart(mountPivotAtLocal('drawer_seat_pivot', animGroup, [0, L.deckTopY + 0.018 * S, L.seatZ], {
    role: 'seat_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.12 * S, 0.12 * S] },
    defaultOpenRatio: 0
  }));
  const seatOffset = makeOffsetGroup(seatPivot, 'seat_slide_offset');

  const pedH = 0.22 * S;
  const seatPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, pedH, 0.44 * S, 0.026 * S, 2, smooth, 0.90));
  const seatPed = markNamedPart(makeMesh('seat_pedestal', seatPedGeo, matBody));
  seatPed.position.set(0, pedH * 0.5, 0);
  seatOffset.add(seatPed);
  seatPedGeo.dispose();

  const cushGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.10 * S, 0.48 * S, 0.028 * S, 2, smooth));
  const seatCush = markNamedPart(makeMesh('seat_cushion', cushGeo, matSeat));
  seatCush.position.set(0, pedH + 0.035 * S, -0.02 * S);
  seatOffset.add(seatCush);
  cushGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.11 * S, 0.46 * S, 0.022 * S, 2, smooth));
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const bolster = makeMesh(`seat_thigh_bolster_${tag}`, bolsterGeo, matSeat);
    bolster.position.set(sx * 0.23 * S, pedH + 0.065 * S, -0.02 * S);
    bolster.rotation.z = sx * -0.18;
    seatOffset.add(bolster);
  }
  bolsterGeo.dispose();

  const backGroup = makeGroup('seat_back_assembly');
  backGroup.position.set(0, pedH + 0.05 * S, 0.19 * S);
  backGroup.rotation.x = 0.18;
  seatOffset.add(backGroup);

  const backShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.68 * S, 0.10 * S, 0.030 * S, 2, smooth, 0.88));
  const backShell = markNamedPart(makeMesh('seat_back_shell', backShellGeo, matBody));
  backShell.position.set(0, 0.33 * S, 0.028 * S);
  backGroup.add(backShell);
  backShellGeo.dispose();

  const backPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.62 * S, 0.085 * S, 0.024 * S, 2, smooth, 0.90));
  const backPad = makeMesh('seat_back_pad', backPadGeo, matSeat);
  backPad.position.set(0, 0.33 * S, -0.015 * S);
  backGroup.add(backPad);
  backPadGeo.dispose();

  const stripeGeo = makeRoundedBox(0.046 * S, 0.56 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const stripe = makeMesh(`seat_racing_stripe_${tag}`, stripeGeo, matStripe);
    stripe.position.set(sx * 0.058 * S, 0.33 * S, -0.054 * S);
    backGroup.add(stripe);
  }
  stripeGeo.dispose();

  const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.44 * S, 0.16 * S, 0.024 * S, 2, smooth));
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const wing = makeMesh(`seat_side_wing_${tag}`, wingGeo, matSeat);
    wing.position.set(sx * 0.23 * S, 0.30 * S, -0.045 * S);
    wing.rotation.y = sx * 0.26;
    backGroup.add(wing);
  }
  wingGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.11 * S, 0.032 * S, 2, smooth));
  const headrest = makeMesh('seat_headrest', headGeo, matSeat);
  headrest.position.set(0, 0.72 * S, -0.005 * S);
  backGroup.add(headrest);
  headGeo.dispose();

  // Conditional Rear Aero Spoiler & Headrest Speakers
  if (L.hasRearSpoiler) {
    const podGeo = makeLatheProfile([
      [0, -0.04 * S], [L.rSpeaker * 0.78, -0.04 * S], [L.rSpeaker * 0.85, 0.02 * S], [L.rSpeaker * 0.74, 0.045 * S], [0, 0.045 * S]
    ], 12);
    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
      const pod = makeMesh(`seat_headrest_speaker_${tag}`, podGeo, matDarkMetal);
      pod.rotation.x = Math.PI * 0.5;
      pod.position.set(sx * 0.21 * S, 0.70 * S, -0.01 * S);
      backGroup.add(pod);
    }
    podGeo.dispose();

    const spoilerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.042 * S, 0.18 * S, 0.012 * S, 2, smooth));
    const spoilerWing = markNamedPart(makeMesh('seat_rear_spoiler', spoilerGeo, matBody));
    spoilerWing.position.set(0, 0.72 * S, 0.22 * S);
    spoilerWing.rotation.x = -0.18;
    backGroup.add(spoilerWing);
    spoilerGeo.dispose();

    const endplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.11 * S, 0.21 * S, 0.008 * S, 1, 2.5));
    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
      const plate = makeMesh(`spoiler_endplate_${tag}`, endplateGeo, matTrim);
      plate.position.set(sx * 0.38 * S, 0.72 * S, 0.22 * S);
      plate.rotation.x = -0.18;
      backGroup.add(plate);

      makeStrutBetween(
        `spoiler_strut_${tag}`,
        [sx * 0.17 * S, 0.56 * S, 0.07 * S],
        [sx * 0.19 * S, 0.71 * S, 0.21 * S],
        0.016 * S, matDarkMetal, { embed: 0.018 * S, radialSeg: 8, parent: backGroup }
      );
    }
    endplateGeo.dispose();
  }

  // 5. Conditional Overhead Illuminated Marquee Arch
  if (L.hasOverheadMarquee) {
    const marqueeY = L.hoodTopY + 0.24 * S;
    const marqueeZ = L.cabCenterZ + 0.04 * S;

    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
      const archPts = [
        [sx * (L.bodyW * 0.40), L.hoodTopY - 0.04 * S, L.cabCenterZ - 0.06 * S],
        [sx * (L.bodyW * 0.44), L.hoodTopY + 0.12 * S, L.cabCenterZ - 0.01 * S],
        [sx * (L.bodyW * 0.38), marqueeY, marqueeZ]
      ];
      const archGeo = makeTaperedTube(archPts, 0.022 * S, 12, 10);
      const archMesh = makeMesh(`marquee_arch_${tag}`, archGeo, matMetal);
      animGroup.add(archMesh);
      archGeo.dispose();
    }

    const mqBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, 0.24 * S, 0.20 * S, 0.026 * S, 2, smooth));
    const mqBox = markNamedPart(makeMesh('arcade_marquee_box', mqBoxGeo, matBody));
    mqBox.position.set(0, marqueeY, marqueeZ);
    animGroup.add(mqBox);
    mqBoxGeo.dispose();

    mountSurfaceDecal('arcade_marquee_banner', mqBox, matMarqueeDecal, [L.bodyW * 0.84, 0.175 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const spkGeo = makeLatheProfile([
      [0, -0.05 * S], [L.rSpeaker, -0.05 * S], [L.rSpeaker * 1.05, 0.03 * S], [L.rSpeaker * 0.88, 0.055 * S], [0, 0.055 * S]
    ], 14);
    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
      const spk = makeMesh(`marquee_speaker_${tag}`, spkGeo, matDarkMetal);
      spk.rotation.x = Math.PI * 0.5;
      spk.position.set(sx * (L.bodyW * 0.48), marqueeY - 0.01 * S, marqueeZ + 0.03 * S);
      animGroup.add(spk);
    }
    spkGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('seat_point', seatOffset, [0, pedH + 0.085 * S, -0.02 * S], [0, Math.PI, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('top_stack', animGroup, [0, L.hoodTopY - 0.015 * S, L.cabCenterZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', animGroup, [0.35 * S, L.dashTopY + 0.032 * S, L.cabFrontZ + 0.15 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(cabGroup, {
    name: 'col_arcade_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(seatOffset, {
    name: 'col_arcade_seat',
    type: 'box',
    parentNode: seatPivot,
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