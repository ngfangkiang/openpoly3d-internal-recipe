// Asset: racing_arcade_sitdown | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Deluxe sit-down racing arcade cabinet with CRT monitor hood, steering wheel, H-gate shifter, sliding bucket seat, and optional marquee arch.
// Rig: hinge_mechanism (lever_pivot, steer_wheel_pivot, seat_slide_pivot) | Align: bottom-only | Forward: +Z

export const meta = {
  id: 'racing_arcade_sitdown',
  name: 'Racing Arcade Sitdown',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sittable', 'interactive_controls', 'customizable_colorway', 'illuminated_marquee'],
  sceneTags: ['arcade', 'racing', 'retro', 'cabinet', 'sitdown', 'gaming', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Driver anchor on the racing bucket seat facing the steering wheel and CRT display',
    top_stack: 'Top deck of the monitor cabinet for arcade trophies, signage, or props',
    slot_1: 'Right-side coin console tray slot for drink cups or token buckets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_turbo',
      options: ['crimson_turbo', 'cobalt_drift', 'cyber_outrun']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetLength: {
      type: 'number',
      group: 'proportion',
      default: 1.58,
      min: 1.35,
      max: 1.85,
      step: 0.05
    },
    hasOverheadMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    steerAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Crimson Turbo Deluxe',
      values: { colorway: 'crimson_turbo', accentColor: '', cabinetLength: 1.58, hasOverheadMarquee: true, steerAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Drift Cab',
      values: { colorway: 'cobalt_drift', accentColor: '', cabinetLength: 1.35, hasOverheadMarquee: false, steerAngle: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Championship Rig',
      values: { colorway: 'crimson_turbo', accentColor: '#FF9E2C', cabinetLength: 1.85, hasOverheadMarquee: true, steerAngle: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Outrun Night',
      values: { colorway: 'cyber_outrun', accentColor: '#00E5FF', cabinetLength: 1.60, hasOverheadMarquee: true, steerAngle: -0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Spoiler Cab',
      values: { colorway: 'cobalt_drift', accentColor: '#FF3B6B', cabinetLength: 1.50, hasOverheadMarquee: false, steerAngle: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'upright_arcade_cabinet',
    'arcade_token_changer',
    'retro_neon_arcade_sign',
    'arcade_stool_chrome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_turbo', 'cobalt_drift', 'cyber_outrun'], 'crimson_turbo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetLength = clamp(options.cabinetLength, 1.35, 1.85, 1.58);
  const hasOverheadMarquee = options.hasOverheadMarquee !== undefined ? Boolean(options.hasOverheadMarquee) : true;
  const steerAngle = clamp(options.steerAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetLength, hasOverheadMarquee, steerAngle, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_turbo: { body: '#C93B4B', dark: '#2E333B', seat: '#3A414A', seatStripe: '#FFF6E5', neon: '#FF9E2C', secondary: '#E6B84C' },
    cobalt_drift:  { body: '#2F6FD6', dark: '#2A3038', seat: '#363E4A', seatStripe: '#EEF5FB', neon: '#00E5FF', secondary: '#FF9E2C' },
    cyber_outrun:  { body: '#5D3FD3', dark: '#232630', seat: '#2D283E', seatStripe: '#00E5FF', neon: '#FF3B6B', secondary: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_turbo;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const cabLen = cabinetLength * S;
  const cabW = 0.88 * S;
  const footH = 0.028 * S;
  const deckH = 0.11 * S;
  const deckTopY = footH + deckH;
  const monD = 0.62 * S;
  const monW = cabW * 0.94;
  const monZ = -cabLen * 0.5 + monD * 0.5 + 0.03 * S;
  const monFrontZ = monZ + monD * 0.5;
  const monBackZ = monZ - monD * 0.5;
  const pedH = 0.64 * S;
  const dashY = deckTopY + pedH;
  const hoodH = 0.60 * S;
  const hoodD = 0.54 * S;
  const hoodTopY = dashY + hoodH;
  const seatZ = cabLen * 0.5 - 0.34 * S;
  const rWheel = 0.148 * S;
  const rGauge = 0.044 * S;
  const rKnob = 0.028 * S;
  const rBtn = 0.017 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, cabLen, cabW, footH, deckH, deckTopY,
    monD, monW, monZ, monFrontZ, monBackZ,
    pedH, dashY, hoodH, hoodD, hoodTopY, seatZ,
    rWheel, rGauge, rKnob, rBtn, smooth, hasOverheadMarquee
  });

  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.18
  });
  const matDark = makeMat('mat_cab_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
  });
  const matSeat = makeMat('mat_seat_fabric', 'cloth_accent', {
    color: pal.seat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_seat_stripe', 'cloth_accent', {
    color: pal.seatStripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matChrome = makeMat('mat_chrome_metal', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_trim_gold', 'metal_hardware', {
    color: pal.secondary, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_crt_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.26, depthWrite: false
  });
  const matNeon = makeMat('mat_neon_accent', 'emissive_core', {
    color: neonHex, roughness: 0.14, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.22,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBtnRed = makeMat('mat_btn_red', 'emissive_core', {
    color: '#FF3B5C', roughness: 0.22, metalness: 0.06,
    emissive: '#FF3B5C', emissiveIntensity: nightMode ? 1.05 : 0.14,
    dayEmissive: '#FF3B5C', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FF3B5C', nightEmissiveIntensity: 1.05
  });
  const matBtnBlue = makeMat('mat_btn_blue', 'emissive_core', {
    color: '#2F8CFF', roughness: 0.22, metalness: 0.06,
    emissive: '#2F8CFF', emissiveIntensity: nightMode ? 1.05 : 0.14,
    dayEmissive: '#2F8CFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#2F8CFF', nightEmissiveIntensity: 1.05
  });
  const matBtnAmber = makeMat('mat_btn_amber', 'emissive_core', {
    color: '#FFB830', roughness: 0.22, metalness: 0.06,
    emissive: '#FFB830', emissiveIntensity: nightMode ? 1.05 : 0.14,
    dayEmissive: '#FFB830', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFB830', nightEmissiveIntensity: 1.05
  });

  const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.48);
    sky.addColorStop(0, '#0B1026');
    sky.addColorStop(0.55, '#2A1B5E');
    sky.addColorStop(1, '#FF5E7E');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h * 0.48);

    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.44, h * 0.14, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = '#1B2434';
    ctx.fillRect(0, h * 0.48, w, h * 0.52);

    ctx.fillStyle = '#2E3646';
    ctx.beginPath();
    ctx.moveTo(w * 0.43, h * 0.48);
    ctx.lineTo(w * 0.57, h * 0.48);
    ctx.lineTo(w * 0.92, h);
    ctx.lineTo(w * 0.08, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#FF3B6B';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(w * 0.43, h * 0.48);
    ctx.lineTo(w * 0.08, h);
    ctx.moveTo(w * 0.57, h * 0.48);
    ctx.lineTo(w * 0.92, h);
    ctx.stroke();

    ctx.fillStyle = '#FFF6E5';
    for (let i = 0; i < 4; i++) {
      const y0 = h * (0.52 + i * 0.11);
      const dw = 6 + i * 4;
      ctx.fillRect(w * 0.5 - dw * 0.5, y0, dw, 16 + i * 6);
    }

    ctx.fillStyle = '#E63946';
    ctx.fillRect(w * 0.36, h * 0.72, w * 0.28, h * 0.14);
    ctx.fillStyle = '#1D222B';
    ctx.fillRect(w * 0.40, h * 0.66, w * 0.20, h * 0.07);
    ctx.fillStyle = '#FF9E2C';
    ctx.fillRect(w * 0.38, h * 0.77, 26, 12);
    ctx.fillRect(w * 0.62 - 26, h * 0.77, 26, 12);

    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 26px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('1ST  LAP 2/3', 24, 38, w * 0.45);
    ctx.fillStyle = '#FFD166';
    ctx.textAlign = 'right';
    ctx.fillText('TIME 48', w - 24, 38, w * 0.35);
    ctx.fillStyle = '#00E5FF';
    ctx.fillText('284 KM/H', w - 24, h - 22, w * 0.38);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0, '#141828');
    bg.addColorStop(0.5, '#2A1845');
    bg.addColorStop(1, '#141828');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const sq = 16;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < Math.ceil(w / sq); c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#FFF6E5' : '#1B1F29';
        ctx.fillRect(c * sq, r * sq, sq, sq);
        ctx.fillRect(c * sq, h - (r + 1) * sq, sq, sq);
      }
    }

    ctx.fillStyle = '#FF9E2C';
    ctx.font = 'italic bold 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TURBO GP', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.04, transparent: false,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 1.15
  });

  const matSideDecal = makeCanvasDecal('mat_side_decal', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFF6E5';
    ctx.beginPath();
    ctx.moveTo(20, h * 0.22);
    ctx.lineTo(w - 16, h * 0.22);
    ctx.lineTo(w - 36, h * 0.42);
    ctx.lineTo(8, h * 0.42);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FF9E2C';
    ctx.beginPath();
    ctx.moveTo(14, h * 0.48);
    ctx.lineTo(w - 32, h * 0.48);
    ctx.lineTo(w - 48, h * 0.62);
    ctx.lineTo(6, h * 0.62);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#141824';
    ctx.font = 'italic bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('GP-01', w * 0.5, h * 0.32, w - 64);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });

  const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx.fillStyle = '#141822';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.82, Math.PI * 0.78, Math.PI * 2.05);
    ctx.stroke();
    ctx.strokeStyle = '#FF3B6B';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.82, Math.PI * 2.05, Math.PI * 2.24);
    ctx.stroke();
    ctx.strokeStyle = '#FF9E2C';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * 0.58, cy - r * 0.42);
    ctx.stroke();
    ctx.fillStyle = '#EEF5FB';
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  }, {
    width: 128, height: 128, roughness: 0.20, metalness: 0.06, clipCircle: true,
    dayEmissive: '#B8ECFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#B8ECFF', nightEmissiveIntensity: 0.90
  });

  const matRearStencil = makeCanvasDecal('mat_rear_stencil', (ctx, w, h) => {
    ctx.fillStyle = '#1E232B';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#FFB830';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#FFB830';
    ctx.font = 'bold 26px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ARCADE SPEC', w * 0.5, h * 0.40, w - 32);
    ctx.fillStyle = '#EEF5FB';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('AC 240V · UNIT 01', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_turbo;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_dark) matByName.mat_cab_dark.color.set(p.dark);
    if (matByName.mat_seat_fabric) matByName.mat_seat_fabric.color.set(p.seat);
    if (matByName.mat_seat_stripe) matByName.mat_seat_stripe.color.set(p.seatStripe);
    if (matByName.mat_trim_gold) matByName.mat_trim_gold.color.set(p.secondary);
    if (matByName.mat_neon_accent) {
      matByName.mat_neon_accent.color.set(nHex);
      setDayEmissive(matByName.mat_neon_accent, nHex, 0.22);
      setNightEmissive(matByName.mat_neon_accent, nHex, 1.45);
    }
    if (matByName.mat_screen_decal) {
      setDayEmissive(matByName.mat_screen_decal, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_screen_decal, '#FFFFFF', 1.10);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFE8B8', 0.35);
      setNightEmissive(matByName.mat_marquee_decal, '#FFE8B8', 1.15);
    }
  });

  // 1. Floor Platform Base, Leveling Feet & Perimeter Trim
  const floorGroup = makeGroup('floor_platform_group');
  animGroup.add(floorGroup);

  const deckGeo = makeRoundedBox(L.cabW, L.deckH, L.cabLen, 0.022 * S, 2, L.smooth);
  const deckMesh = markNamedPart(makeMesh('cabinet_floor_deck', deckGeo, matDark));
  deckMesh.position.set(0, L.footH + L.deckH * 0.5, 0);
  floorGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.046 * S, L.footH * 0.5], [0.036 * S, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`leveling_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.cabW * 0.5 - 0.08 * S), 0, sz * (L.cabLen * 0.5 - 0.09 * S));
      floorGroup.add(foot);
    }
    const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, L.cabLen * 0.92, 0.008 * S, 1, 2.5));
    const sideTrim = makeMesh(`deck_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matBody);
    sideTrim.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.footH + L.deckH * 0.56, 0);
    floorGroup.add(sideTrim);
    sideTrimGeo.dispose();

    const neonStripGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.cabLen * 0.84, 0.004 * S, 1, 2.4);
    const neonStrip = makeMesh(`deck_neon_strip_${sx > 0 ? 'l' : 'r'}`, neonStripGeo, matNeon, false);
    neonStrip.position.set(sx * (L.cabW * 0.5 + 0.012 * S), L.footH + L.deckH * 0.30, 0);
    floorGroup.add(neonStrip);
    neonStripGeo.dispose();
  }
  footGeo.dispose();

  const treadGeo = makeRoundedBox(L.cabW * 0.72, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const tread = makeMesh(`deck_tread_rib_${i + 1}`, treadGeo, matIron);
    tread.position.set(0, L.deckTopY + 0.002 * S, L.monFrontZ + (0.08 + i * 0.075) * S);
    floorGroup.add(tread);
  }
  treadGeo.dispose();

  // 2. Front Monitor Pedestal, Recessed Coin Door & CRT Monitor Hood
  const monitorGroup = makeGroup('monitor_cabinet_group');
  animGroup.add(monitorGroup);

  const pedGeo = makeRoundedBox(L.monW, L.pedH, L.monD, 0.026 * S, 2, L.smooth, 0.96);
  const pedMesh = markNamedPart(makeMesh('monitor_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.deckTopY + L.pedH * 0.5 - 0.01 * S, L.monZ);
  monitorGroup.add(pedMesh);
  pedGeo.dispose();

  const hoodGeo = makeRecessedPanel(L.monW * 0.94, L.hoodH, L.hoodD, 0.068 * S, 0.14 * S, 0.022 * S, { upAxis: '+z' });
  const hoodMesh = markNamedPart(makeMesh('crt_monitor_hood', hoodGeo, matDark));
  hoodMesh.position.set(0, L.dashY + L.hoodH * 0.5 - 0.015 * S, L.monZ - 0.02 * S);
  monitorGroup.add(hoodMesh);
  hoodGeo.dispose();

  const screenW = L.monW * 0.94 - 0.145 * S;
  const screenH = L.hoodH - 0.145 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.026 * S, 0.008 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('crt_screen_display', screenBackGeo, matScreenDecal, false));
  screenBack.position.set(0, L.dashY + L.hoodH * 0.5 - 0.015 * S, L.monZ - 0.02 * S + L.hoodD * 0.5 - 0.125 * S);
  monitorGroup.add(screenBack);
  screenBackGeo.dispose();

  const crtGlassGeo = makeRoundedBox(screenW * 1.01, screenH * 1.01, 0.010 * S, 0.004 * S, 1, 2.4);
  const crtGlass = makeMesh('crt_screen_glass', crtGlassGeo, matGlass, false);
  crtGlass.position.set(0, L.dashY + L.hoodH * 0.5 - 0.015 * S, L.monZ - 0.02 * S + L.hoodD * 0.5 - 0.102 * S);
  monitorGroup.add(crtGlass);
  crtGlassGeo.dispose();

  // Aerodynamic side cheek fairings (sculpted arcade profile)
  const cheekPts = [
    [-L.monD * 0.50, 0],
    [L.monD * 0.52, 0],
    [L.monD * 0.56, L.pedH * 0.62],
    [L.monD * 0.34, L.pedH + L.hoodH * 0.25],
    [L.monD * 0.18, L.pedH + L.hoodH * 0.96],
    [-L.monD * 0.46, L.pedH + L.hoodH * 0.92],
    [-L.monD * 0.52, L.pedH * 0.45]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.048 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const cheekMeshes = [];
  for (const [idx, sx] of [-1, 1].entries()) {
    const cheek = markNamedPart(makeMesh(`cabinet_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody));
    cheek.position.set(sx * (L.monW * 0.5 + 0.004 * S), L.deckTopY - 0.01 * S, L.monZ);
    monitorGroup.add(cheek);
    cheekMeshes.push({ mesh: cheek, sx, idx });

    mountSurfaceDecal(`side_racing_decal_${sx > 0 ? 'l' : 'r'}`, cheek, matSideDecal, [0.44 * S, 0.20 * S], {
      face: sx > 0 ? '+x' : '-x',
      offsetUV: [0, -0.18 * S],
      surfaceOffset: 0.0045 * S,
      parent: monitorGroup
    });
  }
  cheekGeo.dispose();

  // Side Coin Door & Token Tray on +X flank (visible in hero 3/4 view)
  const coinDoorGeo = makeRecessedPanel(0.036 * S, 0.30 * S, 0.22 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' });
  const coinDoor = markNamedPart(makeMesh('coin_door_panel', coinDoorGeo, matIron));
  coinDoor.position.set(L.monW * 0.5 + 0.036 * S, L.deckTopY + 0.24 * S, L.monZ + 0.08 * S);
  monitorGroup.add(coinDoor);
  coinDoorGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.012 * S, 0.044 * S, 0.034 * S, 0.003 * S, 1, 2.4);
  for (const [ci, cz] of [[1, -0.038], [2, 0.038]]) {
    const slotGlow = makeMesh(`coin_slot_glow_${ci}`, coinSlotGeo, matNeon, false);
    slotGlow.position.set(L.monW * 0.5 + 0.048 * S, L.deckTopY + 0.28 * S, L.monZ + (0.08 + cz) * S);
    monitorGroup.add(slotGlow);
  }
  coinSlotGeo.dispose();

  // Rear Service Panel, Louvers & Power Cord (back_34 detail)
  const rearDoorGeo = makeRecessedPanel(L.monW * 0.66, L.pedH * 0.72, 0.032 * S, 0.032 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' });
  const rearDoor = makeMesh('rear_service_door', rearDoorGeo, matIron);
  rearDoor.position.set(0, L.deckTopY + L.pedH * 0.46, L.monBackZ - 0.004 * S);
  monitorGroup.add(rearDoor);
  rearDoorGeo.dispose();

  mountSurfaceDecal('rear_spec_stencil', rearDoor, matRearStencil, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: monitorGroup
  });

  const louverGeo = makeRoundedBox(L.monW * 0.60, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matDark);
    louver.position.set(0, L.dashY + (0.14 + i * 0.09) * S, L.monBackZ - 0.006 * S);
    louver.rotation.x = 0.28;
    monitorGroup.add(louver);
  }
  louverGeo.dispose();

  // 3. Sculpted Dashboard, Gauges, Arcade Buttons & Footwell Pedals
  const dashGeo = makeRoundedBox(L.monW * 0.90, 0.18 * S, 0.26 * S, 0.028 * S, 2, L.smooth, 0.94);
  const dashMesh = markNamedPart(makeMesh('racing_dashboard', dashGeo, matDark));
  dashMesh.position.set(0, L.dashY - 0.02 * S, L.monFrontZ + 0.10 * S);
  dashMesh.rotation.x = 0.18;
  monitorGroup.add(dashMesh);
  dashGeo.dispose();

  const dashTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.92, 0.032 * S, 0.24 * S, 0.010 * S, 1, 2.6));
  const dashTrim = makeMesh('dashboard_top_brow', dashTrimGeo, matBody);
  dashTrim.position.set(0, L.dashY + 0.068 * S, L.monFrontZ + 0.07 * S);
  dashTrim.rotation.x = 0.16;
  monitorGroup.add(dashTrim);
  dashTrimGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge * 1.04, 0.022 * S], [L.rGauge * 0.88, 0.030 * S], [0, 0.030 * S]
  ], 16);
  for (const [gi, gx] of [[1, -0.15], [2, 0.15]]) {
    const gauge = makeMesh(`dash_gauge_${gi}`, gaugeBezelGeo, matChrome);
    gauge.position.set(gx * S, L.dashY + 0.035 * S, L.monFrontZ + 0.19 * S);
    gauge.rotation.x = Math.PI * 0.5 - 0.24;
    monitorGroup.add(gauge);
    mountSurfaceDecal(`dash_gauge_face_${gi}`, gauge, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: gauge
    });
  }
  gaugeBezelGeo.dispose();

  const btnGeo = makeLatheProfile([[0, 0], [L.rBtn * 1.18, 0], [L.rBtn * 1.18, 0.012 * S], [L.rBtn, 0.014 * S], [L.rBtn * 0.92, 0.024 * S], [0, 0.024 * S]], 12);
  const btnMats = [matBtnRed, matBtnBlue, matBtnAmber];
  for (let i = 0; i < 3; i++) {
    const btn = makeMesh(`arcade_view_btn_${i + 1}`, btnGeo, btnMats[i], false);
    btn.position.set((-0.28 + i * 0.048) * S, L.dashY - 0.02 * S, L.monFrontZ + 0.22 * S);
    btn.rotation.x = Math.PI * 0.5 - 0.20;
    monitorGroup.add(btn);
  }
  btnGeo.dispose();

  // Footwell Gas & Brake Pedals
  const pedalBoxGeo = makeRoundedBox(0.38 * S, 0.11 * S, 0.14 * S, 0.016 * S, 1, 2.5);
  const pedalBox = makeMesh('pedal_base_housing', pedalBoxGeo, matIron);
  pedalBox.position.set(0, L.deckTopY + 0.05 * S, L.monFrontZ + 0.05 * S);
  monitorGroup.add(pedalBox);
  pedalBoxGeo.dispose();

  const gasGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.18 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const gasPedal = markNamedPart(makeMesh('pedal_gas', gasGeo, matChrome));
  gasPedal.position.set(0.095 * S, L.deckTopY + 0.14 * S, L.monFrontZ + 0.09 * S);
  gasPedal.rotation.x = -0.36;
  monitorGroup.add(gasPedal);
  gasGeo.dispose();

  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.13 * S, 0.022 * S, 0.007 * S, 1, 2.5));
  const brakePedal = markNamedPart(makeMesh('pedal_brake', brakeGeo, matDark));
  brakePedal.position.set(-0.075 * S, L.deckTopY + 0.13 * S, L.monFrontZ + 0.095 * S);
  brakePedal.rotation.x = -0.32;
  monitorGroup.add(brakePedal);
  brakeGeo.dispose();

  // 4. Articulated Steering Wheel (steer_wheel_pivot)
  const steerColBase = makeMesh('steer_column_housing', makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.064 * S, 0.10 * S], [0.044 * S, 0.16 * S], [0, 0.16 * S]
  ], 14), matIron);
  steerColBase.position.set(0, L.dashY - 0.015 * S, L.monFrontZ + 0.16 * S);
  steerColBase.rotation.x = Math.PI * 0.5 - 0.24;
  monitorGroup.add(steerColBase);

  const steerPivot = markNamedPart(mountPivotAtLocal('steer_wheel_pivot', animGroup, [0, L.dashY + 0.022 * S, L.monFrontZ + 0.30 * S], {
    role: 'steering_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: steerAngle
  }));
  const steerTiltOffset = makeOffsetGroup(steerPivot, 'steer_tilt_offset', { rot: [-0.24, 0, -steerAngle * 0.85] });

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 10, 24);
  const wheelRim = markNamedPart(makeMesh('steering_wheel_rim', wheelRimGeo, matDark));
  steerTiltOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const topMarkerGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, 8, 0.32);
  const topMarker = makeMesh('steering_top_marker', topMarkerGeo, matBody);
  topMarker.rotation.z = Math.PI * 0.5 - 0.16;
  steerTiltOffset.add(topMarker);
  topMarkerGeo.dispose();

  const hubGeo = makeLatheProfile([[0, -0.025 * S], [0.048 * S, -0.025 * S], [0.052 * S, 0.015 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]], 14);
  const wheelHub = makeMesh('steering_wheel_hub', hubGeo, matChrome);
  wheelHub.rotation.x = Math.PI * 0.5;
  steerTiltOffset.add(wheelHub);
  hubGeo.dispose();

  const spokeGeo = makeRoundedBox(0.028 * S, L.rWheel * 0.88, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const [si, ang] of [[1, -Math.PI * 0.5], [2, Math.PI * 0.5], [3, Math.PI]]) {
    const spoke = makeMesh(`steering_spoke_${si}`, spokeGeo, matChrome);
    spoke.rotation.z = ang;
    spoke.position.set(-Math.sin(ang) * L.rWheel * 0.48, Math.cos(ang) * L.rWheel * 0.48, -0.004 * S);
    steerTiltOffset.add(spoke);
  }
  spokeGeo.dispose();

  // 5. Articulated Right-Side Gear Shifter (lever_pivot - mandatory hinge_mechanism joint)
  const shifterPodGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.22 * S, 0.020 * S, 2, L.smooth);
  const shifterPod = markNamedPart(makeMesh('shifter_console_pod', shifterPodGeo, matBody));
  shifterPod.position.set(L.monW * 0.40, L.dashY - 0.08 * S, L.monFrontZ + 0.14 * S);
  monitorGroup.add(shifterPod);
  shifterPodGeo.dispose();

  const gatePlateGeo = makeRoundedBox(0.095 * S, 0.016 * S, 0.13 * S, 0.004 * S, 1, 2.5);
  const gatePlate = makeMesh('shifter_h_gate_plate', gatePlateGeo, matIron);
  gatePlate.position.set(L.monW * 0.40, L.dashY - 0.006 * S, L.monFrontZ + 0.14 * S);
  monitorGroup.add(gatePlate);
  gatePlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.monW * 0.40, L.dashY - 0.004 * S, L.monFrontZ + 0.14 * S], {
    role: 'gear_shifter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] },
    defaultOpenRatio: Math.abs(steerAngle)
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_shift_offset', { rot: [steerAngle * 0.32, 0, 0] });

  makeStrutBetween('shifter_shaft', [0, 0, 0], [0, 0.15 * S, 0], [0.010 * S, 0.008 * S], matChrome, { embed: 0.01 * S, parent: leverOffset });
  const knobGeo = new THREE.SphereGeometry(L.rKnob, 12, 10);
  const shiftKnob = markNamedPart(makeMesh('shifter_knob', knobGeo, matBtnRed));
  shiftKnob.position.set(0, 0.165 * S, 0);
  leverOffset.add(shiftKnob);
  knobGeo.dispose();

  // 6. Sliding Racing Bucket Seat (seat_slide_pivot - prismatic_slide)
  const railGeo = makeRoundedBox(0.036 * S, 0.034 * S, L.cabLen * 0.42, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`seat_slide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matChrome);
    rail.position.set(sx * 0.19 * S, L.deckTopY + 0.015 * S, L.seatZ - 0.04 * S);
    floorGroup.add(rail);
  }
  railGeo.dispose();

  const seatSlidePivot = markNamedPart(mountPivotAtLocal('seat_slide_pivot', animGroup, [0, L.deckTopY + 0.030 * S, L.seatZ], {
    role: 'seat_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.14 * S, 0.14 * S] },
    defaultOpenRatio: 0
  }));
  const seatOffset = makeOffsetGroup(seatSlidePivot, 'seat_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const seatPedGeo = makeRoundedBox(0.46 * S, 0.24 * S, 0.42 * S, 0.024 * S, 2, L.smooth, 0.94);
  const seatPed = makeMesh('seat_base_pedestal', seatPedGeo, matDark);
  seatPed.position.set(0, 0.12 * S, 0);
  seatOffset.add(seatPed);
  seatPedGeo.dispose();

  const seatCushionGeo = makeRoundedBox(0.48 * S, 0.10 * S, 0.46 * S, 0.032 * S, 2, 2.3);
  const seatCushion = markNamedPart(makeMesh('racing_seat_cushion', seatCushionGeo, matSeat));
  seatCushion.position.set(0, 0.28 * S, -0.02 * S);
  seatOffset.add(seatCushion);
  seatCushionGeo.dispose();

  const seatStripeGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.42 * S, 0.006 * S, 1, 2.4);
  const seatStripe = makeMesh('seat_center_stripe', seatStripeGeo, matStripe);
  seatStripe.position.set(0, 0.328 * S, -0.02 * S);
  seatOffset.add(seatStripe);
  seatStripeGeo.dispose();

  const bolsterGeo = makeRoundedBox(0.088 * S, 0.14 * S, 0.44 * S, 0.028 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const bolster = makeMesh(`seat_thigh_bolster_${sx > 0 ? 'l' : 'r'}`, bolsterGeo, matBody);
    bolster.position.set(sx * 0.235 * S, 0.33 * S, -0.01 * S);
    bolster.rotation.z = sx * -0.18;
    seatOffset.add(bolster);
  }
  bolsterGeo.dispose();

  const backShellGeo = makeRoundedBox(0.50 * S, 0.66 * S, 0.12 * S, 0.036 * S, 2, 2.3, 0.88);
  const backShell = markNamedPart(makeMesh('racing_seat_backrest', backShellGeo, matBody));
  backShell.position.set(0, 0.60 * S, 0.19 * S);
  backShell.rotation.x = 0.18;
  seatOffset.add(backShell);
  backShellGeo.dispose();

  const backPadGeo = makeRoundedBox(0.36 * S, 0.56 * S, 0.068 * S, 0.024 * S, 2, 2.3, 0.90);
  const backPad = makeMesh('racing_seat_backpad', backPadGeo, matSeat);
  backPad.position.set(0, 0.60 * S, 0.15 * S);
  backPad.rotation.x = 0.18;
  seatOffset.add(backPad);
  backPadGeo.dispose();

  const backWingGeo = makeRoundedBox(0.095 * S, 0.48 * S, 0.16 * S, 0.028 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const wing = makeMesh(`seat_shoulder_wing_${sx > 0 ? 'l' : 'r'}`, backWingGeo, matBody);
    wing.position.set(sx * 0.23 * S, 0.58 * S, 0.14 * S);
    wing.rotation.set(0.18, sx * -0.26, 0);
    seatOffset.add(wing);

    const spkGeo = makeRoundedBox(0.10 * S, 0.11 * S, 0.09 * S, 0.020 * S, 1, 2.4);
    const spk = makeMesh(`headrest_speaker_${sx > 0 ? 'l' : 'r'}`, spkGeo, matIron);
    spk.position.set(sx * 0.21 * S, 0.86 * S, 0.21 * S);
    spk.rotation.y = sx * -0.35;
    seatOffset.add(spk);
    spkGeo.dispose();
  }
  backWingGeo.dispose();

  const headrestGeo = makeRoundedBox(0.24 * S, 0.18 * S, 0.10 * S, 0.032 * S, 2, 2.3);
  const headrest = makeMesh('racing_seat_headrest', headrestGeo, matStripe);
  headrest.position.set(0, 0.94 * S, 0.23 * S);
  headrest.rotation.x = 0.10;
  seatOffset.add(headrest);
  headrestGeo.dispose();

  // 7. Structure Toggle: Overhead Marquee Arch vs Low-Profile Rear Spoiler
  if (hasOverheadMarquee) {
    const marqueeGroup = makeGroup('overhead_marquee_group');
    animGroup.add(marqueeGroup);

    const marqueeY = L.hoodTopY + 0.30 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `marquee_pillar_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.monW * 0.46), L.hoodTopY - 0.06 * S, L.monZ + 0.04 * S],
        [sx * (L.monW * 0.44), marqueeY, L.monZ + 0.10 * S],
        [0.030 * S, 0.026 * S],
        matChrome,
        { embed: 0.02 * S, parent: marqueeGroup }
      );
    }

    const marqueeBoxGeo = makeRecessedPanel(L.monW * 1.04, 0.24 * S, 0.18 * S, 0.026 * S, 0.032 * S, 0.014 * S, { upAxis: '+z' });
    const marqueeBox = markNamedPart(makeMesh('marquee_lightbox_frame', marqueeBoxGeo, matBody));
    marqueeBox.position.set(0, marqueeY + 0.04 * S, L.monZ + 0.11 * S);
    marqueeGroup.add(marqueeBox);
    marqueeBoxGeo.dispose();

    const bannerGeo = makeRoundedBox(L.monW * 0.96, 0.185 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const banner = makeMesh('marquee_banner_panel', bannerGeo, matMarqueeDecal, false);
    banner.position.set(0, marqueeY + 0.04 * S, L.monZ + 0.18 * S);
    marqueeGroup.add(banner);
    bannerGeo.dispose();

    const bannerGlassGeo = makeRoundedBox(L.monW * 0.97, 0.19 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const bannerGlass = makeMesh('marquee_banner_glass', bannerGlassGeo, matGlass, false);
    bannerGlass.position.set(0, marqueeY + 0.04 * S, L.monZ + 0.196 * S);
    marqueeGroup.add(bannerGlass);
    bannerGlassGeo.dispose();

    const beaconGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.048 * S], [0.022 * S, 0.064 * S], [0, 0.066 * S]], 12);
    for (const [bi, bx, bMat] of [[1, -0.24, matBtnRed], [2, 0.0, matBtnAmber], [3, 0.24, matNeon]]) {
      const beacon = makeMesh(`marquee_start_beacon_${bi}`, beaconGeo, bMat, false);
      beacon.position.set(bx * S, marqueeY + 0.155 * S, L.monZ + 0.11 * S);
      marqueeGroup.add(beacon);
    }
    beaconGeo.dispose();
  } else {
    const spoilerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW * 0.98, 0.034 * S, 0.16 * S, 0.010 * S, 1, 2.5));
    const spoiler = markNamedPart(makeMesh('hood_top_spoiler', spoilerGeo, matBody));
    spoiler.position.set(0, L.hoodTopY + 0.045 * S, L.monZ - 0.12 * S);
    spoiler.rotation.x = 0.14;
    monitorGroup.add(spoiler);
    spoilerGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `spoiler_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.monW * 0.34, L.hoodTopY - 0.02 * S, L.monZ - 0.10 * S],
        [sx * L.monW * 0.34, L.hoodTopY + 0.045 * S, L.monZ - 0.12 * S],
        0.016 * S,
        matIron,
        { embed: 0.012 * S, parent: monitorGroup }
      );
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('seat_point', seatOffset, [0, 0.34 * S, -0.02 * S], [0, Math.PI, 0], {
    accepts: ['character_driver']
  });
  addSocket('top_stack', animGroup, [0, L.hoodTopY, L.monZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.monW * 0.40, L.dashY - 0.01 * S, L.monFrontZ + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(monitorGroup, {
    name: 'col_monitor_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([floorGroup, seatOffset], {
    name: 'col_seat_deck',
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