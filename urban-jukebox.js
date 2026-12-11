// Asset: urban_jukebox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Urban Neon Jukebox — Stylized retro-urban standing jukebox with hinged glass display door,
// spinning vinyl turntable, sliding coin tray, Art-Deco neon arch, and optional side bass pods.

export const meta = {
  id: 'urban_jukebox',
  name: 'Urban Neon Jukebox',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'openable_container', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['urban', 'jukebox', 'retro', 'music', 'neon', 'diner', 'arcade', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside turntable bay above vinyl platter for glowing music VFX or collectible records',
    top_stack: 'Top crown crest for small neon toppers, trophies, or urban props',
    slot_1: 'Front selector deck shelf for tokens, coins, or small handheld props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cherry_chrome',
      options: ['cherry_chrome', 'midnight_cyber', 'rustbelt_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.66,
      max: 0.96,
      step: 0.04
    },
    hasSideSpeakers: {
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
      label: 'Cherry Chrome Classic',
      values: { colorway: 'cherry_chrome', accentColor: '', cabinetWidth: 0.78, hasSideSpeakers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rustbelt Unit',
      values: { colorway: 'rustbelt_gold', accentColor: '', cabinetWidth: 0.66, hasSideSpeakers: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Street Soundbox',
      values: { colorway: 'cherry_chrome', accentColor: '#FF9E2C', cabinetWidth: 0.96, hasSideSpeakers: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'midnight_cyber', accentColor: '#00E5FF', cabinetWidth: 0.82, hasSideSpeakers: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Open Maintenance',
      values: { colorway: 'midnight_cyber', accentColor: '#FF3B6B', cabinetWidth: 0.88, hasSideSpeakers: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_arcade_cabinet',
    'neon_diner_sign',
    'vinyl_record_crate',
    'street_boombox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cherry_chrome', 'midnight_cyber', 'rustbelt_gold'], 'cherry_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.66, 0.96, 0.78);
  const hasSideSpeakers = options.hasSideSpeakers !== undefined ? Boolean(options.hasSideSpeakers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasSideSpeakers, openAmount, nightMode, scale: scaleVal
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
    cherry_chrome: {
      body: '#B8323E',
      wood: '#5E3824',
      chrome: '#C8D3DE',
      iron: '#343B44',
      cloth: '#8F2D28',
      neon: '#FF9E2C',
      warm: '#FFD07A',
      buttonA: '#FFF6E5',
      buttonB: '#FF3B6B'
    },
    midnight_cyber: {
      body: '#263859',
      wood: '#1F2533',
      chrome: '#B8C4D0',
      iron: '#242A34',
      cloth: '#2C425E',
      neon: '#00E5FF',
      warm: '#FF3B6B',
      buttonA: '#DCEEFF',
      buttonB: '#00E5FF'
    },
    rustbelt_gold: {
      body: '#8E5A30',
      wood: '#4E321C',
      chrome: '#D4A24C',
      iron: '#3A3E44',
      cloth: '#6B4226',
      neon: '#FF9E2C',
      warm: '#FFE08A',
      buttonA: '#FFF2D6',
      buttonB: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cherry_chrome;
  const neonHex = resolveHex(accentColor, pal.neon);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.56 * S;
  const footH = 0.048 * S;
  const plinthH = 0.078 * S;
  const lowerH = 0.62 * S;
  const midH = 0.46 * S;
  const crownH = 0.34 * S;
  const plinthY = footH + plinthH * 0.5;
  const lowerBotY = footH + plinthH;
  const lowerCenterY = lowerBotY + lowerH * 0.5;
  const midBotY = lowerBotY + lowerH;
  const midCenterY = midBotY + midH * 0.5;
  const crownBaseY = midBotY + midH;
  const totalTopY = crownBaseY + crownH;
  const winW = cabW * 0.72;
  const winH = midH * 0.74;
  const frontZ = cabD * 0.5;
  const rVinyl = Math.min(cabW * 0.25, 0.175 * S);
  const rFoot = 0.036 * S;
  const rPod = 0.115 * S;
  const rTube = 0.020 * S;
  const rCaster = 0.034 * S;
  const rKnob = 0.016 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, lowerH, midH, crownH,
    plinthY, lowerBotY, lowerCenterY, midBotY, midCenterY,
    crownBaseY, totalTopY, winW, winH, frontZ,
    rVinyl, rFoot, rPod, rTube, rCaster, rKnob, smooth
  });

  const matBody = makeMat('mat_jukebox_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, clearcoat: 0.28, clearcoatRoughness: 0.32
  });
  const matWood = makeMat('mat_jukebox_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matChrome = makeMat('mat_jukebox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_jukebox_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCloth = makeMat('mat_jukebox_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matVinyl = makeMat('mat_jukebox_vinyl', 'secondary_trim', {
    color: '#1A1D22', roughness: 0.20, metalness: 0.08
  });
  const matRubber = makeMat('mat_jukebox_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBtnA = makeMat('mat_jukebox_btn_a', 'secondary_trim', {
    color: pal.buttonA, roughness: 0.38, metalness: 0.04
  });
  const matBtnB = makeMat('mat_jukebox_btn_b', 'secondary_trim', {
    color: pal.buttonB, roughness: 0.34, metalness: 0.06
  });
  const matGlass = makeMat('mat_jukebox_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matNeon = makeMat('mat_jukebox_neon', 'emissive_core', {
    color: neonHex, roughness: 0.16, metalness: 0.06,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.32,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matWarmGlow = makeMat('mat_jukebox_warm', 'emissive_core', {
    color: pal.warm, roughness: 0.18, metalness: 0.05,
    emissive: pal.warm, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.warm, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.warm, nightEmissiveIntensity: 1.25
  });

  const matMarqueeDecal = makeCanvasDecal('mat_jukebox_marquee', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1B1F2E');
    grad.addColorStop(1, '#312338');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HI-FI JUKEBOX', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('URBAN STEREO · 45 RPM', w * 0.5, h * 0.78, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.08, transparent: false,
    dayEmissive: '#FFE4B5', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFD07A', nightEmissiveIntensity: 0.95
  });

  const matTrackDecal = makeCanvasDecal('mat_jukebox_tracks', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#343B44';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const cols = 3;
    const colW = (w - 28) / cols;
    const titles = [
      ['A1 NEON DRIVE', 'A2 METRO SOUL'],
      ['B1 ALLEY FUNK', 'B2 NIGHT TRAIN'],
      ['C1 VINYL ECHO', 'C2 ROOFTOP JAM']
    ];
    for (let c = 0; c < cols; c++) {
      const cx = 14 + c * colW;
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(cx + 4, 14, colW - 8, 22);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`SELECT ${c + 1}`, cx + colW * 0.5, 25, colW - 14);
      ctx2d.fillStyle = '#22262E';
      ctx2d.font = 'bold 15px sans-serif';
      ctx2d.fillText(titles[c][0], cx + colW * 0.5, 62, colW - 14);
      ctx2d.fillText(titles[c][1], cx + colW * 0.5, 96, colW - 14);
      ctx2d.strokeStyle = '#C4A882';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(cx + 4, 14, colW - 8, h - 28);
    }
  }, {
    width: 512, height: 128, roughness: 0.30, metalness: 0.04, transparent: false,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFE4A8', nightEmissiveIntensity: 0.78
  });

  const matVinylLabel = makeCanvasDecal('mat_jukebox_vinyl_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#D93B4A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIDE A', cx, cy - 34, w * 0.58);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('METRO GROOVE', cx, cy + 38, w * 0.62);
    ctx2d.fillStyle = '#1A1D22';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.05, clipCircle: true });

  const matSpecPlate = makeCanvasDecal('mat_jukebox_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL UJ-88 · 110V', w * 0.5, h * 0.34, w - 36);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CAUTION: HIGH VOLTAGE', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.30, transparent: false });

  const matStickerDecal = makeCanvasDecal('mat_jukebox_sticker', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 24, w - 28, h - 48, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('25¢ PLAY', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cherry_chrome;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_jukebox_body) matByName.mat_jukebox_body.color.set(p.body);
    if (matByName.mat_jukebox_wood) matByName.mat_jukebox_wood.color.set(p.wood);
    if (matByName.mat_jukebox_chrome) matByName.mat_jukebox_chrome.color.set(p.chrome);
    if (matByName.mat_jukebox_iron) matByName.mat_jukebox_iron.color.set(p.iron);
    if (matByName.mat_jukebox_cloth) matByName.mat_jukebox_cloth.color.set(p.cloth);
    if (matByName.mat_jukebox_btn_a) matByName.mat_jukebox_btn_a.color.set(p.buttonA);
    if (matByName.mat_jukebox_btn_b) matByName.mat_jukebox_btn_b.color.set(p.buttonB);
    if (matByName.mat_jukebox_neon) {
      matByName.mat_jukebox_neon.color.set(nHex);
      setDayEmissive(matByName.mat_jukebox_neon, nHex, 0.32);
      setNightEmissive(matByName.mat_jukebox_neon, nHex, 1.55);
    }
    if (matByName.mat_jukebox_warm) {
      matByName.mat_jukebox_warm.color.set(p.warm);
      setDayEmissive(matByName.mat_jukebox_warm, p.warm, 0.22);
      setNightEmissive(matByName.mat_jukebox_warm, p.warm, 1.25);
    }
    if (matByName.mat_jukebox_marquee) {
      setDayEmissive(matByName.mat_jukebox_marquee, '#FFE4B5', 0.16);
      setNightEmissive(matByName.mat_jukebox_marquee, '#FFD07A', 0.95);
    }
    if (matByName.mat_jukebox_tracks) {
      setDayEmissive(matByName.mat_jukebox_tracks, '#FFF4DC', 0.14);
      setNightEmissive(matByName.mat_jukebox_tracks, '#FFE4A8', 0.78);
    }
  });

  // 1. Plinth Base & 4 Rubber-Capped Feet + Rear Casters
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.plinthH, L.cabD + 0.032 * S, 0.016 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('jukebox_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.05, L.footH * 0.45],
    [L.rFoot * 0.86, L.footH * 0.92], [L.rFoot * 0.92, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`jukebox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.055 * S), 0, sz * (L.cabD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const casterGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rCaster, -0.016 * S], [L.rCaster, 0.016 * S], [0, 0.016 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const caster = makeMesh(`jukebox_rear_caster_${sx > 0 ? 'l' : 'r'}`, casterGeo, matRubber);
    caster.rotation.z = Math.PI * 0.5;
    caster.position.set(sx * (L.cabW * 0.34), L.rCaster + 0.016 * S, -L.cabD * 0.5 - 0.014 * S);
    animGroup.add(caster);
    makeStrutBetween(
      `jukebox_caster_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cabW * 0.34), L.plinthY, -L.cabD * 0.5],
      [sx * (L.cabW * 0.34), L.rCaster + 0.016 * S, -L.cabD * 0.5 - 0.014 * S],
      0.014 * S, matIron, { embed: 0.012 * S, parent: animGroup }
    );
  }
  casterGeo.dispose();

  // 2. Lower Speaker Cabinet, Recessed Art-Deco Grille & Sliding Coin Drawer
  const lowerGeo = makeRoundedBox(L.cabW, L.lowerH, L.cabD, 0.024 * S, 2, L.smooth, 0.985);
  const lowerMesh = markNamedPart(makeMesh('jukebox_lower_cabinet', lowerGeo, matWood));
  lowerMesh.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const grilleW = L.cabW * 0.72;
  const grilleH = L.lowerH * 0.62;
  const grilleY = L.lowerCenterY + 0.045 * S;
  const grilleRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    grilleW, grilleH, 0.046 * S, 0.028 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }
  ));
  const grilleFrame = markNamedPart(makeMesh('jukebox_speaker_grille', grilleRecessGeo, matChrome));
  grilleFrame.position.set(0, grilleY, L.frontZ + 0.008 * S);
  animGroup.add(grilleFrame);
  grilleRecessGeo.dispose();

  const clothGeo = makeRoundedBox(grilleW - 0.056 * S, grilleH - 0.056 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const clothMesh = makeMesh('jukebox_speaker_cloth', clothGeo, matCloth);
  clothMesh.position.set(0, grilleY, L.frontZ + 0.004 * S);
  animGroup.add(clothMesh);
  clothGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, grilleH - 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  for (let i = -2; i <= 2; i++) {
    const rib = makeMesh(`jukebox_grille_rib_${i + 3}`, ribGeo, matChrome);
    rib.position.set(i * (grilleW * 0.16), grilleY, L.frontZ + 0.024 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.012 * S], [0.052 * S, 0.024 * S], [0, 0.026 * S]
  ], 16));
  const medMesh = makeMesh('jukebox_speaker_medallion', medGeo, matChrome);
  medMesh.rotation.x = Math.PI * 0.5;
  medMesh.position.set(0, grilleY, L.frontZ + 0.020 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const bumperPts = [
    [-L.cabW * 0.5 - 0.012 * S, L.lowerBotY + 0.048 * S, L.frontZ * 0.45],
    [-L.cabW * 0.5 - 0.012 * S, L.lowerBotY + 0.048 * S, L.frontZ + 0.018 * S],
    [L.cabW * 0.5 + 0.012 * S, L.lowerBotY + 0.048 * S, L.frontZ + 0.018 * S],
    [L.cabW * 0.5 + 0.012 * S, L.lowerBotY + 0.048 * S, L.frontZ * 0.45]
  ];
  const bumperGeo = makeTaperedTube(bumperPts, 0.016 * S, 24, 10, { profile: 'd_trim' });
  const bumperMesh = markNamedPart(makeMesh('jukebox_front_bumper', bumperGeo, matChrome));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Sliding Coin Collection Drawer (prismatic_slide)
  const drawerW = L.cabW * 0.34;
  const drawerH = 0.095 * S;
  const drawerD = 0.18 * S;
  const drawerY = L.lowerBotY + 0.105 * S;
  const coinDrawerPivot = markNamedPart(mountPivotAtLocal('coin_drawer_pivot', animGroup, [0, drawerY, L.frontZ - drawerD * 0.42], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.14 * S] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const coinDrawerOffset = makeOffsetGroup(coinDrawerPivot, 'coin_drawer_offset', { pos: [0, 0, openAmount * 0.07 * S] });

  const drawerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW, drawerH, drawerD, 0.008 * S, 1, 2.8));
  const drawerBody = makeMesh('jukebox_coin_drawer', drawerBodyGeo, matIron);
  coinDrawerOffset.add(drawerBody);
  drawerBodyGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.014 * S, drawerH + 0.010 * S, 0.018 * S, 0.007 * S, 1, 2.8));
  const drawerFace = makeMesh('jukebox_coin_drawer_face', drawerFaceGeo, matChrome);
  drawerFace.position.set(0, 0, drawerD * 0.5 + 0.005 * S);
  coinDrawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = makeTaperedTube([
    [-drawerW * 0.24, 0, drawerD * 0.5 + 0.010 * S],
    [-drawerW * 0.22, 0, drawerD * 0.5 + 0.036 * S],
    [drawerW * 0.22, 0, drawerD * 0.5 + 0.036 * S],
    [drawerW * 0.24, 0, drawerD * 0.5 + 0.010 * S]
  ], 0.008 * S, 14, 8);
  const drawerPull = makeMesh('jukebox_coin_pull', drawerPullGeo, matChrome);
  coinDrawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // 3. Control Selector Apron & Retro Push-Buttons
  const apronH = 0.088 * S;
  const apronD = 0.115 * S;
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.86, apronH, apronD, 0.014 * S, 2, L.smooth));
  const apronMesh = markNamedPart(makeMesh('jukebox_control_apron', apronGeo, matBody));
  apronMesh.position.set(0, L.midBotY - 0.008 * S, L.frontZ + 0.032 * S);
  apronMesh.rotation.x = 0.26;
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const btnGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.6);
  const btnSpan = L.cabW * 0.58;
  for (let b = 0; b < 8; b++) {
    const bx = -btnSpan * 0.5 + (b / 7) * btnSpan;
    const btn = makeMesh(`jukebox_selector_btn_${b + 1}`, btnGeo, b % 2 === 0 ? matBtnA : matBtnB);
    btn.position.set(bx, L.midBotY + 0.026 * S, L.frontZ + 0.052 * S);
    btn.rotation.x = 0.26;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const coinSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const coinSlot = makeMesh('jukebox_coin_slot', coinSlotGeo, matChrome);
  coinSlot.position.set(L.cabW * 0.37, L.midBotY + 0.014 * S, L.frontZ + 0.064 * S);
  coinSlot.rotation.x = 0.26;
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const volKnobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob, 0.018 * S], [L.rKnob * 0.82, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const volKnob = makeMesh('jukebox_volume_knob', volKnobGeo, matChrome);
  volKnob.rotation.x = Math.PI * 0.5 + 0.26;
  volKnob.position.set(-L.cabW * 0.37, L.midBotY + 0.014 * S, L.frontZ + 0.068 * S);
  animGroup.add(volKnob);
  volKnobGeo.dispose();

  // 4. Mid Recessed Turntable Bay (True Hollow Aperture via makeRecessedPanel)
  const bayBorder = (L.cabW - L.winW) * 0.5;
  const bayRecess = L.cabD * 0.64;
  const midBayGeo = makeRecessedPanel(L.cabW, L.midH, L.cabD, Math.max(bayBorder, 0.055 * S), bayRecess, 0.018 * S, { upAxis: '+z' });
  const midBayMesh = markNamedPart(makeMesh('jukebox_mid_cabinet', midBayGeo, matBody));
  midBayMesh.position.set(0, L.midCenterY, 0);
  animGroup.add(midBayMesh);
  midBayGeo.dispose();

  const deckY = L.midBotY + 0.095 * S;
  const deckGeo = makeRoundedBox(L.winW - 0.020 * S, 0.036 * S, bayRecess - 0.040 * S, 0.008 * S, 1, 2.6);
  const deckMesh = makeMesh('jukebox_turntable_deck', deckGeo, matIron);
  deckMesh.position.set(0, deckY, L.frontZ - bayRecess * 0.5 + 0.010 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Spinning Vinyl Turntable Pivot
  const turntableZ = L.frontZ - bayRecess * 0.52;
  const turntablePivot = markNamedPart(mountPivotAtLocal('turntable_pivot', animGroup, [-0.025 * S, deckY + 0.022 * S, turntableZ], {
    role: 'vinyl_platter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, 0], [L.rVinyl * 1.04, 0], [L.rVinyl * 1.06, 0.012 * S], [L.rVinyl * 1.02, 0.018 * S], [0, 0.018 * S]
  ], 20);
  const platterMesh = makeMesh('jukebox_platter', platterGeo, matChrome);
  turntablePivot.add(platterMesh);
  platterGeo.dispose();

  const vinylGeo = makeLatheProfile([
    [0, 0.018 * S], [L.rVinyl, 0.018 * S], [L.rVinyl, 0.024 * S], [0, 0.024 * S]
  ], 24);
  const vinylMesh = markNamedPart(makeMesh('jukebox_vinyl_record', vinylGeo, matVinyl));
  turntablePivot.add(vinylMesh);
  vinylGeo.dispose();

  mountSurfaceDecal('jukebox_vinyl_center_label', vinylMesh, matVinylLabel, [L.rVinyl * 0.74, L.rVinyl * 0.74], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: turntablePivot
  });

  const spindleGeo = makeLatheProfile([
    [0, 0.022 * S], [0.008 * S, 0.022 * S], [0.006 * S, 0.052 * S], [0, 0.056 * S]
  ], 8);
  const spindleMesh = makeMesh('jukebox_spindle', spindleGeo, matChrome);
  turntablePivot.add(spindleMesh);
  spindleGeo.dispose();

  // Tonearm & Interior Backlit Track Strip
  const armBaseX = L.winW * 0.34;
  const armBaseZ = turntableZ - L.rVinyl * 0.58;
  const armBaseGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.024 * S, 0.044 * S], [0.018 * S, 0.054 * S], [0, 0.054 * S]
  ], 10);
  const armBase = makeMesh('jukebox_tonearm_base', armBaseGeo, matChrome);
  armBase.position.set(armBaseX, deckY + 0.018 * S, armBaseZ);
  animGroup.add(armBase);
  armBaseGeo.dispose();

  const tonearmGeo = makeTaperedTube([
    [armBaseX, deckY + 0.062 * S, armBaseZ],
    [armBaseX - 0.015 * S, deckY + 0.066 * S, turntableZ + 0.025 * S],
    [armBaseX - 0.088 * S, deckY + 0.056 * S, turntableZ + 0.072 * S]
  ], [0.006 * S, 0.005 * S, 0.0045 * S], 14, 8);
  const tonearm = markNamedPart(makeMesh('jukebox_tonearm', tonearmGeo, matChrome));
  animGroup.add(tonearm);
  tonearmGeo.dispose();

  const trackBoardGeo = makeRoundedBox(L.winW - 0.060 * S, 0.115 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const trackBoard = makeMesh('jukebox_track_board', trackBoardGeo, matIron);
  trackBoard.position.set(0, L.midCenterY + 0.095 * S, L.frontZ - bayRecess + 0.026 * S);
  animGroup.add(trackBoard);
  trackBoardGeo.dispose();

  mountSurfaceDecal('jukebox_track_list', trackBoard, matTrackDecal, [L.winW - 0.084 * S, 0.096 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bayLightGeo = makeRoundedBox(L.winW - 0.080 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const bayLight = makeMesh('jukebox_bay_lamp', bayLightGeo, matWarmGlow, false);
  bayLight.position.set(0, L.midBotY + L.midH - 0.062 * S, L.frontZ - 0.055 * S);
  animGroup.add(bayLight);
  bayLightGeo.dispose();

  // Hinged Front Glass Service Door (door_l_pivot at viewer-left edge, opens outward via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.winW * 0.5, L.midCenterY, L.frontZ + 0.008 * S], {
    role: 'display_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.42, 0] });

  const frameT = 0.024 * S;
  const frameD = 0.024 * S;
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW, frameT, frameD, 0.006 * S, 1, 2.8));
  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameT, L.winH - frameT * 2 + 0.008 * S, frameD, 0.006 * S, 1, 2.8));

  const doorTop = makeMesh('jukebox_door_rail_top', railHGeo, matChrome);
  doorTop.position.set(L.winW * 0.5, L.winH * 0.5 - frameT * 0.5, frameD * 0.5);
  doorOffset.add(doorTop);

  const doorBot = makeMesh('jukebox_door_rail_bot', railHGeo, matChrome);
  doorBot.position.set(L.winW * 0.5, -L.winH * 0.5 + frameT * 0.5, frameD * 0.5);
  doorOffset.add(doorBot);

  const doorLeft = makeMesh('jukebox_door_rail_l', railVGeo, matChrome);
  doorLeft.position.set(frameT * 0.5, 0, frameD * 0.5);
  doorOffset.add(doorLeft);

  const doorRight = makeMesh('jukebox_door_rail_r', railVGeo, matChrome);
  doorRight.position.set(L.winW - frameT * 0.5, 0, frameD * 0.5);
  doorOffset.add(doorRight);
  railHGeo.dispose(); railVGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.winW - frameT * 1.8, L.winH - frameT * 1.8, 0.008 * S, 0.003 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('jukebox_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(L.winW * 0.5, 0, frameD * 0.5);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorHandleGeo = makeTaperedTube([
    [L.winW - frameT * 0.5, 0.055 * S, frameD],
    [L.winW - frameT * 0.5, 0.052 * S, frameD + 0.028 * S],
    [L.winW - frameT * 0.5, -0.052 * S, frameD + 0.028 * S],
    [L.winW - frameT * 0.5, -0.055 * S, frameD]
  ], 0.0075 * S, 14, 8);
  const doorHandle = makeMesh('jukebox_door_handle', doorHandleGeo, matChrome);
  doorOffset.add(doorHandle);
  doorHandleGeo.dispose();

  // 5. Arched Cathedral Crown, Marquee & Continuous Neon Arch Tube
  const archPts = [];
  const archSegs = 14;
  const archHalfW = L.cabW * 0.49;
  for (let i = 0; i <= archSegs; i++) {
    const a = (i / archSegs) * Math.PI;
    archPts.push([Math.cos(a) * archHalfW, Math.sin(a) * L.crownH]);
  }
  const crownGeo = makeBeveledExtrude(archPts, L.cabD - 0.016 * S, 0.020 * S, {
    axis: 'z', bevelSegments: 2, cornerRadius: 0.012 * S
  });
  const crownMesh = markNamedPart(makeMesh('jukebox_arch_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.crownBaseY - 0.008 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const marqueeW = L.cabW * 0.62;
  const marqueeH = L.crownH * 0.42;
  const marqueeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.036 * S, 0.010 * S, 1, 2.6));
  const marqueeBox = markNamedPart(makeMesh('jukebox_marquee_box', marqueeBoxGeo, matChrome));
  marqueeBox.position.set(0, L.crownBaseY + L.crownH * 0.34, L.frontZ - 0.004 * S);
  animGroup.add(marqueeBox);
  marqueeBoxGeo.dispose();

  mountSurfaceDecal('jukebox_marquee_sign', marqueeBox, matMarqueeDecal, [marqueeW - 0.032 * S, marqueeH - 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Continuous U-shaped Neon Arch Tube framing pilasters + cathedral crown
  const neonPts = [];
  const pilasterX = L.cabW * 0.5 + 0.008 * S;
  const pilasterZ = L.frontZ + 0.008 * S;
  neonPts.push([-pilasterX, L.lowerBotY + 0.095 * S, pilasterZ]);
  neonPts.push([-pilasterX, L.midBotY, pilasterZ]);
  neonPts.push([-pilasterX, L.crownBaseY, pilasterZ]);
  for (let i = 1; i < 11; i++) {
    const a = Math.PI - (i / 11) * Math.PI;
    neonPts.push([Math.cos(a) * pilasterX, L.crownBaseY + Math.sin(a) * (L.crownH + 0.014 * S), pilasterZ - 0.004 * S]);
  }
  neonPts.push([pilasterX, L.crownBaseY, pilasterZ]);
  neonPts.push([pilasterX, L.midBotY, pilasterZ]);
  neonPts.push([pilasterX, L.lowerBotY + 0.095 * S, pilasterZ]);

  const neonArchGeo = makeTaperedTube(neonPts, L.rTube, 44, 10);
  const neonArch = markNamedPart(makeMesh('jukebox_neon_arch', neonArchGeo, matNeon, false));
  animGroup.add(neonArch);
  neonArchGeo.dispose();

  // Chrome Pilaster Clamps & Crown Keystone Fin
  const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [L.rTube * 1.45, -0.016 * S], [L.rTube * 1.55, 0], [L.rTube * 1.45, 0.016 * S], [0, 0.016 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const [ci, cy] of [[1, L.lowerBotY + 0.14 * S], [2, L.midBotY], [3, L.crownBaseY - 0.01 * S]]) {
      const clampRing = makeMesh(`jukebox_tube_clamp_${sx > 0 ? 'l' : 'r'}_${ci}`, clampGeo, matChrome);
      clampRing.position.set(sx * pilasterX, cy, pilasterZ);
      animGroup.add(clampRing);
    }
  }
  clampGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, L.cabD * 0.76, 0.014 * S, 2, 2.8));
  const keystone = markNamedPart(makeMesh('jukebox_crown_keystone', keystoneGeo, matChrome));
  keystone.position.set(0, L.totalTopY + 0.008 * S, -0.01 * S);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  // 6. Structural Toggle: Street-Custom Side Bass Pods & Top Equalizer Bridge
  if (hasSideSpeakers) {
    const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.10 * S], [L.rPod * 0.72, -0.10 * S], [L.rPod * 0.96, -0.055 * S],
      [L.rPod, 0.045 * S], [L.rPod * 0.92, 0.088 * S], [L.rPod * 0.68, 0.088 * S],
      [L.rPod * 0.56, 0.055 * S], [0, 0.055 * S]
    ], 16));
    const podRingGeo = makeLatheProfile([
      [0, 0], [L.rPod * 0.52, 0], [L.rPod * 0.56, 0.016 * S], [0, 0.022 * S]
    ], 12);

    for (const sx of [-1, 1]) {
      const podX = sx * (L.cabW * 0.5 + 0.108 * S);
      const podY = L.midCenterY + 0.025 * S;
      const podMesh = markNamedPart(makeMesh(`jukebox_side_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matIron));
      podMesh.rotation.x = Math.PI * 0.5;
      podMesh.position.set(podX, podY, 0.015 * S);
      animGroup.add(podMesh);

      const podDust = makeMesh(`jukebox_pod_cone_${sx > 0 ? 'l' : 'r'}`, podRingGeo, matNeon, false);
      podDust.rotation.x = Math.PI * 0.5;
      podDust.position.set(podX, podY, 0.072 * S);
      animGroup.add(podDust);

      makeStrutBetween(
        `jukebox_pod_arm_top_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.cabW * 0.5 - 0.015 * S), podY + 0.058 * S, 0.015 * S],
        [podX, podY + 0.058 * S, 0.015 * S],
        0.016 * S, matChrome, { embed: 0.014 * S, parent: animGroup }
      );
      makeStrutBetween(
        `jukebox_pod_arm_bot_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.cabW * 0.5 - 0.015 * S), podY - 0.058 * S, 0.015 * S],
        [podX, podY - 0.058 * S, 0.015 * S],
        0.016 * S, matChrome, { embed: 0.014 * S, parent: animGroup }
      );
    }
    podGeo.dispose(); podRingGeo.dispose();

    const eqBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.095 * S, 0.008 * S, 1, 2.6));
    const eqBase = markNamedPart(makeMesh('jukebox_top_eq_bridge', eqBaseGeo, matIron));
    eqBase.position.set(0, L.totalTopY + 0.048 * S, 0.04 * S);
    animGroup.add(eqBase);
    eqBaseGeo.dispose();

    const eqHeights = [0.048, 0.078, 0.098, 0.068, 0.052];
    for (let e = 0; e < 5; e++) {
      const barH = eqHeights[e] * S;
      const barGeo = makeRoundedBox(0.024 * S, barH, 0.024 * S, 0.005 * S, 1, 2.4);
      const bar = makeMesh(`jukebox_eq_bar_${e + 1}`, barGeo, e % 2 === 0 ? matNeon : matWarmGlow, false);
      bar.position.set((-0.08 + e * 0.04) * S, L.totalTopY + 0.062 * S + barH * 0.5, 0.04 * S);
      animGroup.add(bar);
      barGeo.dispose();
    }
  }

  // 7. Urban Asymmetric Flank Accents & Detailed Rear Service Panel
  mountSurfaceDecal('jukebox_side_sticker', lowerMesh, matStickerDecal, [0.22 * S, 0.11 * S], {
    face: '+x',
    offsetUV: [0.06 * S, 0.12 * S],
    surfaceOffset: 0.0045 * S,
    rollDeg: -8,
    parent: animGroup
  });

  const hookGeo = makeTaperedTube([
    [-L.cabW * 0.5 + 0.008 * S, L.lowerCenterY + 0.16 * S, 0.08 * S],
    [-L.cabW * 0.5 - 0.042 * S, L.lowerCenterY + 0.15 * S, 0.08 * S],
    [-L.cabW * 0.5 - 0.048 * S, L.lowerCenterY + 0.19 * S, 0.08 * S]
  ], 0.008 * S, 12, 8);
  const sideHook = makeMesh('jukebox_headphone_hook', hookGeo, matChrome);
  animGroup.add(sideHook);
  hookGeo.dispose();

  const rearPanelW = L.cabW * 0.74;
  const rearPanelH = (L.lowerH + L.midH) * 0.72;
  const rearPanelY = L.lowerBotY + (L.lowerH + L.midH) * 0.52;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.032 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('jukebox_rear_service_panel', rearPanelGeo, matIron));
  rearPanel.position.set(0, rearPanelY, -L.frontZ - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const ventGeo = makeRoundedBox(rearPanelW * 0.76, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`jukebox_rear_vent_${v + 1}`, ventGeo, matChrome);
    vent.position.set(0, rearPanelY + (0.20 - v * 0.055) * S, -L.frontZ - 0.014 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('jukebox_rear_spec_plate', rearPanel, matSpecPlate, [0.24 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const grabBarGeo = makeTaperedTube([
    [-L.cabW * 0.28, L.crownBaseY - 0.02 * S, -L.frontZ + 0.008 * S],
    [-L.cabW * 0.26, L.crownBaseY - 0.02 * S, -L.frontZ - 0.052 * S],
    [L.cabW * 0.26, L.crownBaseY - 0.02 * S, -L.frontZ - 0.052 * S],
    [L.cabW * 0.28, L.crownBaseY - 0.02 * S, -L.frontZ + 0.008 * S]
  ], 0.011 * S, 18, 8);
  const grabBar = markNamedPart(makeMesh('jukebox_rear_grab_bar', grabBarGeo, matChrome));
  animGroup.add(grabBar);
  grabBarGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.cabW * 0.24, L.lowerBotY + 0.18 * S, -L.frontZ - 0.004 * S],
    [L.cabW * 0.26, L.lowerBotY + 0.09 * S, -L.frontZ - 0.032 * S],
    [L.cabW * 0.16, L.lowerBotY + 0.05 * S, -L.frontZ - 0.036 * S],
    [L.cabW * 0.14, L.lowerBotY + 0.15 * S, -L.frontZ - 0.024 * S],
    [L.cabW * 0.22, L.lowerBotY + 0.17 * S, -L.frontZ - 0.016 * S]
  ], 0.008 * S, 20, 8);
  const powerCord = makeMesh('jukebox_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 8. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [-0.025 * S, deckY + 0.085 * S, turntableZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalTopY + (hasSideSpeakers ? 0.165 * S : 0.044 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.midBotY + 0.045 * S, L.frontZ + 0.052 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_jukebox_body',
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