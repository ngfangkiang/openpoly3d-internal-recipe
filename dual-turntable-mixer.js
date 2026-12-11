// Asset: dual_turntable_mixer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Dual-deck vinyl DJ turntable mixer with spinning platters, articulated S-tonearms,
// central 2-channel OLED mixer bay, slide-out stylus drawer, and hinged smoked-acrylic dust cover.

export const meta = {
  id: 'dual_turntable_mixer',
  name: 'Dual Turntable Mixer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'interactive_dj_console', 'customizable_colorway'],
  sceneTags: ['dj', 'turntable', 'mixer', 'vinyl', 'audio', 'retro_tech', 'music', 'club'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside front slide-out stylus and adapter storage drawer',
    top_stack: 'Top center of dust cover or mixer deck for stacking headphones or small props',
    slot_1: 'Left spinning turntable platter spindle mount for custom vinyl discs',
    slot_2: 'Right spinning turntable platter spindle mount for custom vinyl discs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_club',
      options: ['classic_club', 'walnut_hi_fi', 'neon_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.86,
      max: 1.14,
      step: 0.04
    },
    hasDustCover: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Club Console',
      values: { colorway: 'classic_club', accentColor: '', consoleWidth: 0.98, hasDustCover: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Battle Deck',
      values: { colorway: 'classic_club', accentColor: '', consoleWidth: 0.86, hasDustCover: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Studio Master',
      values: { colorway: 'walnut_hi_fi', accentColor: '', consoleWidth: 1.14, hasDustCover: true, openAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Afterhours Neon Set',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', consoleWidth: 1.02, hasDustCover: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Walnut Turntables',
      values: { colorway: 'walnut_hi_fi', accentColor: '#FF9E2C', consoleWidth: 1.06, hasDustCover: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_monitor_speaker',
    'dj_headphones_stand',
    'vinyl_record_crate',
    'stage_strobe_light'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_club', 'walnut_hi_fi', 'neon_cyber'], 'classic_club');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 0.86, 1.14, 0.98);
  const hasDustCover = options.hasDustCover !== undefined ? Boolean(options.hasDustCover) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasDustCover, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_club: {
      chassis: '#343A44', deck: '#232830', cheek: '#464E5B', rubber: '#1D2128',
      vinyl: '#16181D', chrome: '#C4CFD9', knob: '#9AA6B4',
      ledA: '#00E5FF', ledB: '#FF9E2C', labelL: '#E04F5F', labelR: '#2F88FF'
    },
    walnut_hi_fi: {
      chassis: '#3D3834', deck: '#2A2724', cheek: '#82522C', rubber: '#1F1D1B',
      vinyl: '#171619', chrome: '#D4A24C', knob: '#C8A86B',
      ledA: '#FF9E2C', ledB: '#4CD97B', labelL: '#D4A24C', labelR: '#C9483B'
    },
    neon_cyber: {
      chassis: '#242736', deck: '#191C28', cheek: '#323850', rubber: '#151722',
      vinyl: '#13151E', chrome: '#B8C4D0', knob: '#7D88A8',
      ledA: '#00E5FF', ledB: '#FF3B6B', labelL: '#FF3B6B', labelR: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_club;
  const ledAHex = resolveHex(accentColor, pal.ledA);
  const ledBHex = pal.ledB;

  const S = scaleVal;
  const W = consoleWidth * S;
  const D = 0.44 * S;
  const footH = 0.024 * S;
  const baseH = 0.094 * S;
  const deckTopY = footH + baseH;
  const cheekW = 0.022 * S;
  const mixerW = 0.25 * S;
  const deckW = (W - cheekW * 2 - mixerW) * 0.5;
  const rPlatter = Math.min(deckW * 0.41, D * 0.355);
  const platterX = mixerW * 0.5 + deckW * 0.44;
  const platterZ = 0.018 * S;
  const gimbalX = mixerW * 0.5 + deckW * 0.84;
  const gimbalZ = -D * 0.33;
  const drawerW = 0.21 * S;
  const drawerH = 0.044 * S;
  const drawerD = 0.14 * S;
  const drawerStroke = 0.095 * S;
  const crossfaderHalfTravel = 0.046 * S;
  const coverH = 0.112 * S;
  const coverW = W - cheekW * 1.4;
  const coverD = D - 0.012 * S;
  const lidHingeZ = -D * 0.5 + 0.012 * S;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, W, D, footH, baseH, deckTopY, cheekW, mixerW, deckW,
    rPlatter, platterX, platterZ, gimbalX, gimbalZ,
    drawerW, drawerH, drawerD, drawerStroke, crossfaderHalfTravel,
    coverH, coverW, coverD, lidHingeZ, smooth
  });

  const matChassis = makeMat('mat_mixer_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.48,
    microKind: 'panel_lines'
  });
  const matDeck = makeMat('mat_mixer_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.56, metalness: 0.32, hdrMetalness: 0.60,
    microKind: 'metal'
  });
  const matCheek = makeMat('mat_mixer_cheek', 'wood_natural', {
    color: pal.cheek, roughness: 0.72, metalness: 0.04,
    microKind: colorway === 'walnut_hi_fi' ? 'wood' : 'rubber'
  });
  const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matVinyl = makeMat('mat_vinyl_disc', 'primary_surface', {
    color: pal.vinyl, roughness: 0.20, metalness: 0.08,
    clearcoat: 0.65, clearcoatRoughness: 0.16, surfaceFinish: 'glossy'
  });
  const matChrome = makeMat('mat_mixer_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKnob = makeMat('mat_mixer_knob', 'metal_hardware', {
    color: pal.knob, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_dust_cover_glass', 'glass_clear', {
    color: '#A9C4D8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
  });
  const matLedA = makeMat('mat_mixer_led_a', 'emissive_core', {
    color: ledAHex, roughness: 0.14, metalness: 0.08,
    emissive: ledAHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledAHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledAHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedB = makeMat('mat_mixer_led_b', 'emissive_core', {
    color: ledBHex, roughness: 0.14, metalness: 0.08,
    emissive: ledBHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: ledBHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledBHex, nightEmissiveIntensity: 1.25
  });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.08 });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', { color: '#EEF5FB', roughness: 0.42, metalness: 0.08 });

  const makeVinylLabelDecal = (name, bgHex, sideTag, bpmText) => makeCanvasDecal(name, (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
    ctx2d.fillStyle = bgHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#181B22';
    ctx2d.fillRect(cx - rad * 0.72, cy - 16, rad * 1.44, 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(sideTag, cx, cy - 38, rad * 1.2);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText(bpmText, cx, cy + 56, rad * 1.2);
    ctx2d.fillStyle = '#22262E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.04 });

  const matLabelL = makeVinylLabelDecal('mat_vinyl_label_l', pal.labelL, 'DECK A', '33 RPM · CLUB');
  const matLabelR = makeVinylLabelDecal('mat_vinyl_label_r', pal.labelR, 'DECK B', '33 RPM · DUB');

  const matOledDecal = makeCanvasDecal('mat_mixer_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#243448';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = ledAHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('128.0 BPM', 16, 34, w - 32);
    ctx2d.fillStyle = ledBHex;
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SYNC ON', w - 16, 32, 92);
    for (let i = 0; i < 24; i++) {
      const bx = 16 + i * 9.3;
      const hA = 10 + ((i * 7 + 3) % 19);
      const hB = 8 + ((i * 5 + 11) % 17);
      ctx2d.fillStyle = ledAHex;
      ctx2d.fillRect(bx, 74 - hA, 6, hA);
      ctx2d.fillStyle = ledBHex;
      ctx2d.fillRect(bx, 114 - hB, 6, hB);
    }
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.06,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matRearDecal = makeCanvasDecal('mat_mixer_rear_io_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#566070';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PHONO/LINE   MASTER XLR   USB-B   DC 12V', w * 0.5, h * 0.58, w - 20);
  }, { width: 256, height: 64, transparent: false, roughness: 0.48, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_club;
    const aHex = rHex(applied.accentColor, p.ledA);
    if (matByName.mat_mixer_chassis) matByName.mat_mixer_chassis.color.set(p.chassis);
    if (matByName.mat_mixer_deck) matByName.mat_mixer_deck.color.set(p.deck);
    if (matByName.mat_mixer_cheek) matByName.mat_mixer_cheek.color.set(p.cheek);
    if (matByName.mat_mixer_chrome) matByName.mat_mixer_chrome.color.set(p.chrome);
    if (matByName.mat_mixer_knob) matByName.mat_mixer_knob.color.set(p.knob);
    if (matByName.mat_mixer_led_a) {
      matByName.mat_mixer_led_a.color.set(aHex);
      setDayEmissive(matByName.mat_mixer_led_a, aHex, 0.24);
      setNightEmissive(matByName.mat_mixer_led_a, aHex, 1.45);
    }
    if (matByName.mat_mixer_led_b) {
      matByName.mat_mixer_led_b.color.set(p.ledB);
      setDayEmissive(matByName.mat_mixer_led_b, p.ledB, 0.20);
      setNightEmissive(matByName.mat_mixer_led_b, p.ledB, 1.25);
    }
    if (matByName.mat_mixer_oled_decal) {
      setDayEmissive(matByName.mat_mixer_oled_decal, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_mixer_oled_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Primary Chassis, Isolation Feet & Side Cheeks
  const chassisGeo = makeRoundedBox(L.W - L.cheekW * 2, L.baseH, L.D, 0.014 * S, 2, L.smooth);
  const chassisMesh = markNamedPart(makeMesh('mixer_chassis_base', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const deckPlateGeo = makeRecessedPanel(
    L.W - L.cheekW * 2 - 0.018 * S, 0.016 * S, L.D - 0.022 * S,
    0.016 * S, 0.006 * S, 0.004 * S, { upAxis: '+y' }
  );
  const deckPlate = markNamedPart(makeMesh('mixer_top_faceplate', deckPlateGeo, matDeck));
  deckPlate.position.set(0, L.deckTopY + 0.005 * S, 0);
  animGroup.add(deckPlate);
  deckPlateGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.030 * S, 0.008 * S],
    [0.028 * S, L.footH], [0.032 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.55], [0.031 * S, L.footH * 0.55], [0.031 * S, L.footH * 0.92], [0, L.footH * 0.92]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.W * 0.5 - 0.068 * S);
      const fz = sz * (L.D * 0.5 - 0.064 * S);
      const foot = makeMesh(`mixer_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const ring = makeMesh(`mixer_foot_ring_${tag}`, footRingGeo, matChrome);
      ring.position.set(fx, 0, fz);
      animGroup.add(foot, ring);
    }
  }
  footGeo.dispose(); footRingGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.006 * S, L.baseH + 0.012 * S, L.D + 0.010 * S, 0.008 * S, 2, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`mixer_side_cheek_${tag}`, cheekGeo, matCheek));
    cheek.position.set(sgn * (L.W * 0.5 - L.cheekW * 0.5), L.footH + L.baseH * 0.5 + 0.003 * S, 0);
    animGroup.add(cheek);

    const gripGeo = makeRecessedPanel(0.016 * S, 0.044 * S, 0.13 * S, 0.010 * S, 0.010 * S, 0.004 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const grip = makeMesh(`mixer_side_grip_${tag}`, gripGeo, matRubber);
    grip.position.set(sgn * (L.W * 0.5 + 0.002 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(grip);
    gripGeo.dispose();

    for (const sz of [-1, 1]) {
      const bmp = makeMesh(`mixer_corner_bumper_${tag}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matChrome);
      bmp.position.set(sgn * (L.W * 0.5 - 0.004 * S), L.footH + L.baseH * 0.52, sz * (L.D * 0.5 - 0.002 * S));
      animGroup.add(bmp);
    }
  }
  cheekGeo.dispose(); bumperGeo.dispose();

  // 2. Front Facade, Headphone Jack & Slide-Out Stylus Drawer (prismatic_slide)
  const drawerBayGeo = makeRecessedPanel(L.drawerW + 0.028 * S, L.drawerH + 0.016 * S, 0.022 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const drawerBay = makeMesh('mixer_front_drawer_bay', drawerBayGeo, matDeck);
  drawerBay.position.set(0, L.footH + L.baseH * 0.42, L.D * 0.5 + 0.002 * S);
  animGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cable_pivot', animGroup, [0, L.footH + L.baseH * 0.42, L.D * 0.5 + 0.004 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.72, 0.003 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('mixer_stylus_drawer_box', drawerBoxGeo, matDeck));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, L.drawerH + 0.006 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const drawerFace = makeMesh('mixer_stylus_drawer_face', drawerFaceGeo, matChassis);
  drawerFace.position.set(0, 0, 0.005 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  const drawerPull = makeMesh('mixer_stylus_drawer_pull', drawerPullGeo, matChrome);
  drawerPull.position.set(0, 0, 0.015 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);
  drawerBoxGeo.dispose(); drawerFaceGeo.dispose(); drawerPullGeo.dispose();

  const spareCartGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.044 * S, 0.003 * S, 1, 2.5);
  for (const [ci, cx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
    const cart = makeMesh(`mixer_spare_stylus_${ci}`, spareCartGeo, matChrome);
    cart.position.set(cx, -0.003 * S, -L.drawerD * 0.45);
    drawerOff.add(cart);
  }
  spareCartGeo.dispose();

  const rJack = 0.009 * S;
  const frontJackGeo = makeLatheProfile([[0, 0], [rJack, 0], [rJack, 0.012 * S], [0, 0.012 * S]], 10);
  for (const [ji, jx] of [[1, -L.W * 0.30], [2, -L.W * 0.25]]) {
    const jack = makeMesh(`mixer_front_phone_jack_${ji}`, frontJackGeo, matChrome);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(jx, L.footH + L.baseH * 0.48, L.D * 0.5 - 0.002 * S);
    animGroup.add(jack);
  }
  const cueMixKnob = makeMesh('mixer_front_cuemix_knob', makeLatheProfile([[0, 0], [0.013 * S, 0], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 10), matKnob);
  cueMixKnob.rotation.x = Math.PI * 0.5;
  cueMixKnob.position.set(L.W * 0.28, L.footH + L.baseH * 0.48, L.D * 0.5 - 0.002 * S);
  const pwrLed = makeMesh('mixer_front_power_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matLedA, false);
  pwrLed.position.set(L.W * 0.34, L.footH + L.baseH * 0.50, L.D * 0.5 + 0.004 * S);
  animGroup.add(cueMixKnob, pwrLed);
  frontJackGeo.dispose();

  // Asymmetric Macro Focal Accent: Left-front coiled TRS headphone cable loop + right-rear mini cue lamp
  const trsPlug = makeMesh('mixer_cue_trs_plug', makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.028 * S], [0, 0.028 * S]], 8), matChrome);
  trsPlug.rotation.x = Math.PI * 0.5;
  trsPlug.position.set(-L.W * 0.30, L.footH + L.baseH * 0.48, L.D * 0.5 + 0.004 * S);
  const cableLoopGeo = makeTaperedTube([
    [-L.W * 0.30, L.footH + L.baseH * 0.48, L.D * 0.5 + 0.028 * S],
    [-L.W * 0.35, L.footH + L.baseH * 0.34, L.D * 0.5 + 0.044 * S],
    [-L.W * 0.42, L.footH + L.baseH * 0.42, L.D * 0.5 + 0.026 * S],
    [-L.W * 0.46, L.footH + L.baseH * 0.56, L.D * 0.5 - 0.012 * S]
  ], 0.0045 * S, 14, 6);
  const cableLoop = makeMesh('mixer_cue_cable_loop', cableLoopGeo, matRubber);
  animGroup.add(trsPlug, cableLoop);
  cableLoopGeo.dispose();

  // 3. Rear I/O Service Panel (-Z, Back 3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.W * 0.72, L.baseH * 0.66, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('mixer_rear_io_bay', rearBayGeo, matDeck));
  rearBay.position.set(0, L.footH + L.baseH * 0.48, -L.D * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  mountSurfaceDecal('mixer_rear_io_legend', rearBay, matRearDecal, [L.W * 0.56, 0.022 * S], {
    face: '-z', offsetUV: [0, 0.018 * S], surfaceOffset: 0.003 * S, parent: animGroup
  });

  const rcaGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 8);
  const xlrGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0, 0.014 * S]], 10);
  for (let ri = 0; ri < 4; ri++) {
    const rca = makeMesh(`mixer_rear_rca_${ri + 1}`, rcaGeo, ri % 2 === 0 ? matRcaRed : matRcaWhite);
    rca.rotation.x = -Math.PI * 0.5;
    rca.position.set(-L.W * 0.24 + ri * 0.026 * S, L.footH + L.baseH * 0.40, -L.D * 0.5 - 0.004 * S);
    animGroup.add(rca);
  }
  for (const [xi, xx] of [[1, -0.025 * S], [2, 0.025 * S]]) {
    const xlr = makeMesh(`mixer_rear_xlr_${xi}`, xlrGeo, matChrome);
    xlr.rotation.x = -Math.PI * 0.5;
    xlr.position.set(xx, L.footH + L.baseH * 0.40, -L.D * 0.5 - 0.004 * S);
    animGroup.add(xlr);
  }
  const usbPort = makeMesh('mixer_rear_usb_port', makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.003 * S, 1, 2.5), matChrome);
  usbPort.position.set(L.W * 0.14, L.footH + L.baseH * 0.40, -L.D * 0.5 - 0.004 * S);
  const dcSocket = makeMesh('mixer_rear_dc_input', rcaGeo, matRubber);
  dcSocket.rotation.x = -Math.PI * 0.5;
  dcSocket.position.set(L.W * 0.23, L.footH + L.baseH * 0.40, -L.D * 0.5 - 0.004 * S);
  animGroup.add(usbPort, dcSocket);
  rcaGeo.dispose(); xlrGeo.dispose();

  // 4. Dual Spinning Turntable Platters & Articulated S-Tonearms
  const platterWellGeo = makeLatheProfile([
    [0, 0], [L.rPlatter + 0.012 * S, 0], [L.rPlatter + 0.010 * S, 0.009 * S], [0, 0.009 * S]
  ], 24);
  const platterGeo = makeLatheProfile([
    [0, 0], [L.rPlatter, 0], [L.rPlatter * 0.96, 0.015 * S], [L.rPlatter * 0.90, 0.018 * S], [0, 0.018 * S]
  ], 28);
  const vinylGeo = makeLatheProfile([
    [0, 0.018 * S], [L.rPlatter * 0.91, 0.018 * S], [L.rPlatter * 0.91, 0.023 * S], [0, 0.023 * S]
  ], 28);
  const spindleGeo = makeLatheProfile([
    [0, 0.022 * S], [0.011 * S, 0.022 * S], [0.006 * S, 0.027 * S], [0.005 * S, 0.044 * S], [0, 0.046 * S]
  ], 10);
  const strobeRingGeo = new THREE.TorusGeometry(L.rPlatter + 0.006 * S, 0.0032 * S, 8, 28);
  const gimbalBaseGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const counterWGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const cueBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.5));
  const pitchSlotGeo = makeRecessedPanel(0.020 * S, 0.010 * S, 0.115 * S, 0.005 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
  const pitchCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.018 * S, 0.003 * S, 1, 2.6));

  let platterLPivot = null;
  let platterRPivot = null;

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.platterX;

    const well = makeMesh(`turntable_well_${tag}`, platterWellGeo, matRubber);
    well.position.set(px, L.deckTopY + 0.006 * S, L.platterZ);
    const haloRing = makeMesh(`turntable_strobe_ring_${tag}`, strobeRingGeo, matLedA, false);
    haloRing.rotation.x = Math.PI * 0.5;
    haloRing.position.set(px, L.deckTopY + 0.014 * S, L.platterZ);
    animGroup.add(well, haloRing);

    const pPivot = markNamedPart(mountPivotAtLocal(`platter_${tag}_pivot`, animGroup, [px, L.deckTopY + 0.012 * S, L.platterZ], {
      role: 'turntable_platter',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
    }));
    if (sgn > 0) platterLPivot = pPivot; else platterRPivot = pPivot;

    const platterMesh = markNamedPart(makeMesh(`turntable_platter_${tag}`, platterGeo, matChrome));
    const vinylMesh = markNamedPart(makeMesh(`turntable_vinyl_${tag}`, vinylGeo, matVinyl));
    const spindleMesh = makeMesh(`turntable_spindle_${tag}`, spindleGeo, matChrome);
    pPivot.add(platterMesh, vinylMesh, spindleMesh);

    const labelDiam = L.rPlatter * 0.70;
    mountSurfaceDecal(`turntable_label_${tag}`, vinylMesh, sgn > 0 ? matLabelL : matLabelR, [labelDiam, labelDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0022 * S, parent: pPivot
    });

    // Articulated S-shaped Tonearm
    const gx = sgn * L.gimbalX;
    const gBase = makeMesh(`tonearm_base_${tag}`, gimbalBaseGeo, matChrome);
    gBase.position.set(gx, L.deckTopY + 0.008 * S, L.gimbalZ);
    animGroup.add(gBase);

    const tPivot = markNamedPart(mountPivotAtLocal(`tonearm_${tag}_pivot`, animGroup, [gx, L.deckTopY + 0.032 * S, L.gimbalZ], {
      role: 'tonearm_gimbal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sgn > 0 ? [-10, 30] : [-30, 10] }
    }));

    const armPts = [
      [0, 0, -0.026 * S],
      [0, 0.004 * S, 0.035 * S],
      [-sgn * 0.014 * S, 0.003 * S, 0.115 * S],
      [-sgn * 0.044 * S, -0.002 * S, 0.175 * S]
    ];
    const armTubeGeo = makeTaperedTube(armPts, [0.0042 * S, 0.0038 * S, 0.0034 * S, 0.0032 * S], 14, 8);
    const armTube = markNamedPart(makeMesh(`tonearm_tube_${tag}`, armTubeGeo, matChrome));
    const cw = makeMesh(`tonearm_counterweight_${tag}`, counterWGeo, matKnob);
    cw.rotation.x = Math.PI * 0.5;
    cw.position.set(0, 0, -0.036 * S);
    const headshell = makeMesh(`tonearm_headshell_${tag}`, makeRoundedBox(0.016 * S, 0.011 * S, 0.032 * S, 0.003 * S, 1, 2.4), matRubber);
    headshell.position.set(-sgn * 0.052 * S, -0.005 * S, 0.192 * S);
    headshell.rotation.y = -sgn * 0.36;
    const stylusLed = makeMesh(`tonearm_stylus_led_${tag}`, new THREE.BoxGeometry(0.008 * S, 0.005 * S, 0.008 * S), matLedB, false);
    stylusLed.position.set(-sgn * 0.054 * S, -0.010 * S, 0.196 * S);
    tPivot.add(armTube, cw, headshell, stylusLed);
    armTubeGeo.dispose();

    // Start/Stop Cue Button & Pitch Fader on outer deck rim
    const startBtn = makeMesh(`deck_start_btn_${tag}`, cueBtnGeo, matChrome);
    startBtn.position.set(sgn * (L.W * 0.5 - L.cheekW - 0.042 * S), L.deckTopY + 0.014 * S, L.D * 0.36);
    const startLed = makeMesh(`deck_start_led_${tag}`, new THREE.BoxGeometry(0.022 * S, 0.004 * S, 0.008 * S), matLedA, false);
    startLed.position.set(sgn * (L.W * 0.5 - L.cheekW - 0.042 * S), L.deckTopY + 0.022 * S, L.D * 0.36);
    const pitchSlot = makeMesh(`deck_pitch_slot_${tag}`, pitchSlotGeo, matRubber);
    pitchSlot.position.set(sgn * (L.W * 0.5 - L.cheekW - 0.032 * S), L.deckTopY + 0.010 * S, 0.02 * S);
    const pitchCap = makeMesh(`deck_pitch_cap_${tag}`, pitchCapGeo, matChrome);
    pitchCap.position.set(sgn * (L.W * 0.5 - L.cheekW - 0.032 * S), L.deckTopY + 0.020 * S, 0.02 * S + sgn * 0.016 * S);
    animGroup.add(startBtn, startLed, pitchSlot, pitchCap);
  }
  platterWellGeo.dispose(); platterGeo.dispose(); vinylGeo.dispose();
  spindleGeo.dispose(); strobeRingGeo.dispose(); gimbalBaseGeo.dispose();
  counterWGeo.dispose(); cueBtnGeo.dispose(); pitchSlotGeo.dispose(); pitchCapGeo.dispose();

  // 5. Central 2-Channel DJ Mixer Bay (OLED, VU Meters, EQ Knobs, Faders & Crossfader)
  const oledBezelGeo = makeRecessedPanel(0.145 * S, 0.016 * S, 0.072 * S, 0.009 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' });
  const oledBezel = markNamedPart(makeMesh('mixer_oled_bezel', oledBezelGeo, matRubber));
  oledBezel.position.set(0, L.deckTopY + 0.012 * S, -L.D * 0.33);
  animGroup.add(oledBezel);
  oledBezelGeo.dispose();

  mountSurfaceDecal('mixer_oled_screen', oledBezel, matOledDecal, [0.122 * S, 0.052 * S], {
    face: '+y', surfaceOffset: 0.002 * S, insideRecess: true, recessDepth: 0.004 * S, parent: animGroup
  });

  // Twin Stereo LED VU Meter Bars flanking center
  const vuSegGeo = new THREE.BoxGeometry(0.010 * S, 0.006 * S, 0.012 * S);
  for (const sgn of [-1, 1]) {
    for (let vi = 0; vi < 5; vi++) {
      const segMat = vi >= 3 ? matLedB : matLedA;
      const seg = makeMesh(`mixer_vu_${sgn > 0 ? 'l' : 'r'}_${vi + 1}`, vuSegGeo, segMat, false);
      seg.position.set(sgn * 0.012 * S, L.deckTopY + 0.012 * S, -0.055 * S + vi * 0.018 * S);
      animGroup.add(seg);
    }
  }
  vuSegGeo.dispose();

  // 8 Knurled EQ / Gain / Filter Rotary Knobs (2 channels x 4 rows)
  const knobGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.014 * S, 0.018 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const knobCapGeo = new THREE.BoxGeometry(0.003 * S, 0.003 * S, 0.010 * S);
  for (const sgn of [-1, 1]) {
    const cTag = sgn > 0 ? 'a' : 'b';
    for (let ki = 0; ki < 4; ki++) {
      const kx = sgn * 0.068 * S;
      const kz = -0.072 * S + ki * 0.036 * S;
      const knob = makeMesh(`mixer_eq_knob_${cTag}_${ki + 1}`, knobGeo, matKnob);
      knob.position.set(kx, L.deckTopY + 0.010 * S, kz);
      const cap = makeMesh(`mixer_eq_ind_${cTag}_${ki + 1}`, knobCapGeo, matLedA, false);
      cap.position.set(kx, L.deckTopY + 0.033 * S, kz - 0.003 * S);
      animGroup.add(knob, cap);
    }
  }
  knobGeo.dispose(); knobCapGeo.dispose();

  // 2 Channel Volume Faders + 4 Illuminated Cue Performance Pads
  const volSlotGeo = makeRecessedPanel(0.018 * S, 0.009 * S, 0.088 * S, 0.004 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
  const volCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const padGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const cTag = sgn > 0 ? 'a' : 'b';
    const fx = sgn * 0.056 * S;
    const vSlot = makeMesh(`mixer_vol_slot_${cTag}`, volSlotGeo, matRubber);
    vSlot.position.set(fx, L.deckTopY + 0.010 * S, 0.088 * S);
    const vCap = makeMesh(`mixer_vol_cap_${cTag}`, volCapGeo, matChrome);
    vCap.position.set(fx, L.deckTopY + 0.020 * S, 0.088 * S - sgn * 0.014 * S);
    animGroup.add(vSlot, vCap);

    for (let pi = 0; pi < 2; pi++) {
      const pad = makeMesh(`mixer_cue_pad_${cTag}_${pi + 1}`, padGeo, pi === 0 ? matLedA : matLedB, false);
      pad.position.set(sgn * (0.092 * S), L.deckTopY + 0.012 * S, 0.068 * S + pi * 0.032 * S);
      animGroup.add(pad);
    }
  }
  volSlotGeo.dispose(); volCapGeo.dispose(); padGeo.dispose();

  // Crossfader Track + Articulated Crossfader Pivot (prismatic_slide X)
  const cfSlotGeo = makeRecessedPanel(0.125 * S, 0.009 * S, 0.020 * S, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' });
  const cfSlot = makeMesh('mixer_crossfader_slot', cfSlotGeo, matRubber);
  cfSlot.position.set(0, L.deckTopY + 0.010 * S, L.D * 0.37);
  animGroup.add(cfSlot);
  cfSlotGeo.dispose();

  const cfPivot = markNamedPart(mountPivotAtLocal('crossfader_pivot', animGroup, [0, L.deckTopY + 0.018 * S, L.D * 0.37], {
    role: 'crossfader_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.crossfaderHalfTravel, L.crossfaderHalfTravel] }
  }));
  const cfStem = makeMesh('mixer_crossfader_stem', new THREE.BoxGeometry(0.006 * S, 0.014 * S, 0.006 * S), matChrome);
  const cfCap = markNamedPart(makeMesh('mixer_crossfader_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.026 * S, 0.003 * S, 1, 2.6)), matChrome));
  cfCap.position.set(0, 0.008 * S, 0);
  cfPivot.add(cfStem, cfCap);

  // 6. Optional Hinged Smoked-Acrylic Dust Cover (lid_pivot)
  let topStackHost = animGroup;
  let topStackPos = [0, L.deckTopY + 0.024 * S, -0.02 * S];
  let lidOffset = null;

  if (hasDustCover) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckTopY + 0.006 * S, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-80, 0] },
      defaultOpenRatio: openAmount
    }));
    lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const hBase = makeMesh(`cover_hinge_base_${tag}`, hingeGeo, matChrome);
      hBase.position.set(sgn * (L.coverW * 0.34), L.deckTopY - 0.002 * S, L.lidHingeZ - 0.006 * S);
      animGroup.add(hBase);

      makeStrutBetween(
        `cover_hinge_leaf_${tag}`,
        [sgn * (L.coverW * 0.34), 0, 0],
        [sgn * (L.coverW * 0.34), 0.026 * S, 0.010 * S],
        0.007 * S, matChrome, { parent: lidOffset, embed: 0.008 * S }
      );
    }
    hingeGeo.dispose();

    const gThick = 0.006 * S;
    const topGlass = markNamedPart(makeMesh('dust_cover_top', makeRoundedBox(L.coverW, gThick, L.coverD, 0.003 * S, 1, 2.5), matGlass, false));
    topGlass.position.set(0, L.coverH, L.coverD * 0.5);
    const frontGlass = makeMesh('dust_cover_front', makeRoundedBox(L.coverW - gThick * 2, L.coverH - gThick, gThick, 0.002 * S, 1, 2.5), matGlass, false);
    frontGlass.position.set(0, L.coverH * 0.5, L.coverD - gThick * 0.5);
    const backGlass = makeMesh('dust_cover_back', makeRoundedBox(L.coverW - gThick * 2, L.coverH - gThick, gThick, 0.002 * S, 1, 2.5), matGlass, false);
    backGlass.position.set(0, L.coverH * 0.5, gThick * 0.5);
    lidOffset.add(topGlass, frontGlass, backGlass);

    const sideGlassGeo = makeRoundedBox(gThick, L.coverH - gThick, L.coverD - gThick * 2, 0.002 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const sGlass = makeMesh(`dust_cover_side_${sgn > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
      sGlass.position.set(sgn * (L.coverW * 0.5 - gThick * 0.5), L.coverH * 0.5, L.coverD * 0.5);
      lidOffset.add(sGlass);
    }
    sideGlassGeo.dispose();

    const lipHandle = makeMesh('dust_cover_lip_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6)), matChrome);
    lipHandle.position.set(0, 0.012 * S, L.coverD + 0.006 * S);
    lidOffset.add(lipHandle);

    topStackHost = lidOffset;
    topStackPos = [0, L.coverH + gThick * 0.5, L.coverD * 0.5];
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', platterLPivot, [0, 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', platterRPivot, [0, 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_mixer_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (lidOffset) {
    addAutoCollider(lidOffset, {
      name: 'col_dust_cover',
      type: 'box',
      parentNode: lidOffset,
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