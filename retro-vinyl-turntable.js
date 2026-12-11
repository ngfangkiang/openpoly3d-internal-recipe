// Asset: retro_vinyl_turntable | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized Hi-Fi Vinyl Turntable with spinning platter, articulated S-tonearm,
// cue lever, sliding pitch fader, rear RCA/IEC bay, and hinged acrylic dust cover.

export const meta = {
  id: 'retro_vinyl_turntable',
  name: 'Retro Vinyl Turntable',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rotary_platter', 'audio_playback', 'customizable_colorway'],
  sceneTags: ['retro', 'turntable', 'vinyl', 'audio', 'music', 'hifi', 'dj', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center platter spindle anchor for swapping vinyl records or stabilizer pucks',
    top_stack: 'Top center of dust cover (or platter when open) for stacking sleeves or small props',
    slot_1: 'Front-right deck accessory slot for 45 RPM adapter or stylus brush'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_hifi',
      options: ['walnut_hifi', 'club_obsidian', 'studio_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.58,
      max: 0.84,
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
      step: 0.05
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Hi-Fi Deck',
      values: { colorway: 'walnut_hifi', accentColor: '', deckWidth: 0.68, hasDustCover: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open DJ Deck',
      values: { colorway: 'studio_silver', accentColor: '', deckWidth: 0.58, hasDustCover: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Club Reference Deck',
      values: { colorway: 'club_obsidian', accentColor: '', deckWidth: 0.84, hasDustCover: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Club Strobe Deck',
      values: { colorway: 'club_obsidian', accentColor: '#00E5FF', deckWidth: 0.72, hasDustCover: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Audiophile Open Walnut',
      values: { colorway: 'walnut_hifi', accentColor: '#FF9E2C', deckWidth: 0.76, hasDustCover: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_stereo_amplifier',
    'vinyl_record_crate',
    'studio_monitor_speaker',
    'retro_dj_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, attachCenteredSpinMesh,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_hifi', 'club_obsidian', 'studio_silver'], 'walnut_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.58, 0.84, 0.68);
  const hasDustCover = options.hasDustCover !== undefined ? Boolean(options.hasDustCover) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasDustCover, openAmount, nightMode, scale: scaleVal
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
    walnut_hifi: {
      plinth: '#8A5632',
      deck: '#2F343D',
      metal: '#C2CCD6',
      brass: '#D4A24C',
      rubber: '#252930',
      vinyl: '#171A20',
      label: '#D64933',
      accent: '#FF9E2C',
      glass: '#DDECF5'
    },
    club_obsidian: {
      plinth: '#2A2F38',
      deck: '#1E222A',
      metal: '#A6B2BF',
      brass: '#D4A24C',
      rubber: '#1A1D22',
      vinyl: '#14171C',
      label: '#2F6FD6',
      accent: '#00E5FF',
      glass: '#C9D9E8'
    },
    studio_silver: {
      plinth: '#9AA4B0',
      deck: '#B8C2CC',
      metal: '#D5DEE6',
      brass: '#C99846',
      rubber: '#282C33',
      vinyl: '#16191F',
      label: '#E07A2F',
      accent: '#3FB950',
      glass: '#E2F0FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_hifi;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const deckW = deckWidth * S;
  const deckD = deckW * 0.78;
  const footH = 0.040 * S;
  const rFoot = 0.044 * S;
  const plinthH = 0.108 * S;
  const deckPlateH = 0.012 * S;
  const deckTopY = footH + plinthH + deckPlateH;

  const rPlatter = Math.min(deckD * 0.40, deckW * 0.33);
  const platterH = 0.032 * S;
  const platterX = -deckW * 0.125;
  const platterZ = 0.008 * S;
  const rSlipmat = rPlatter * 0.92;
  const slipmatH = 0.006 * S;
  const rVinyl = rPlatter * 0.89;
  const vinylH = 0.005 * S;
  const rLabel = rVinyl * 0.36;
  const rClamp = 0.034 * S;
  const clampH = 0.024 * S;
  const rSpindle = 0.006 * S;

  const armBaseX = deckW * 0.345;
  const armBaseZ = -deckD * 0.23;
  const rGimbal = 0.056 * S;
  const gimbalH = 0.044 * S;
  const tonearmY = deckTopY + gimbalH + 0.020 * S;

  const faderX = deckW * 0.385;
  const faderZ = deckD * 0.16;
  const faderW = 0.052 * S;
  const faderD = 0.145 * S;
  const faderTravel = 0.042 * S;

  const coverW = deckW - 0.014 * S;
  const coverD = deckD - 0.014 * S;
  const coverH = 0.105 * S;
  const coverWallT = 0.009 * S;
  const lidHingeY = footH + plinthH;
  const lidHingeZ = -deckD * 0.5 + 0.008 * S;

  const L = strictLayout({
    S, deckW, deckD, footH, rFoot, plinthH, deckPlateH, deckTopY,
    rPlatter, platterH, platterX, platterZ, rSlipmat, slipmatH, rVinyl, vinylH,
    rLabel, rClamp, clampH, rSpindle,
    armBaseX, armBaseZ, rGimbal, gimbalH, tonearmY,
    faderX, faderZ, faderW, faderD, faderTravel,
    coverW, coverD, coverH, coverWallT, lidHingeY, lidHingeZ
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matPlinth = makeMat('mat_turntable_plinth', 'wood_natural', {
    color: pal.plinth,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: colorway === 'walnut_hifi' ? 'wood' : 'panel_lines'
  });
  const matDeck = makeMat('mat_turntable_deck', 'secondary_trim', {
    color: pal.deck,
    roughness: 0.44,
    metalness: 0.36,
    hdrMetalness: 0.72,
    microTexture: true,
    microKind: 'metal'
  });
  const matMetal = makeMat('mat_turntable_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_turntable_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_turntable_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matVinyl = makeMat('mat_turntable_vinyl', 'primary_surface', {
    color: pal.vinyl,
    roughness: 0.14,
    metalness: 0.12,
    clearcoat: 0.82,
    clearcoatRoughness: 0.14,
    aoAxis: 'radial_y'
  });
  const matRcaRed = makeMat('mat_turntable_rca_red', 'cloth_accent', {
    color: '#C93B4B',
    roughness: 0.42,
    metalness: 0.12
  });
  const matRcaWhite = makeMat('mat_turntable_rca_white', 'cloth_accent', {
    color: '#EEF2F6',
    roughness: 0.42,
    metalness: 0.10
  });
  const matAcrylic = makeMat('mat_turntable_acrylic', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matLedAccent = makeMat('mat_turntable_led_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStrobeWarm = makeMat('mat_turntable_strobe_warm', 'emissive_core', {
    color: '#FF9E2C',
    roughness: 0.16,
    metalness: 0.10,
    emissive: '#FF9E2C',
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF9E2C',
    nightEmissiveIntensity: 1.35
  });

  const matVinylLabel = makeCanvasDecal('mat_vinyl_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = pal.label;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(cx - r * 0.82, cy - 16, r * 1.64, 32);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HI-FI STEREO', cx, cy - r * 0.44, r * 1.15);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SIDE A · 33⅓ RPM', cx, cy + r * 0.46, r * 1.15);

    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('ANALOG GROOVE', cx, cy, r * 1.25);

    ctx2d.fillStyle = '#171A20';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.05 });

  const matFrontBadge = makeCanvasDecal('mat_front_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('QUARTZ DIRECT DRIVE', 16, h * 0.36, w - 32);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('MODEL MK-II · PRECISION AUDIO', 16, h * 0.72, w - 32);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });

  const matPitchScale = makeCanvasDecal('mat_pitch_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(20, 24, 30, 0.92)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CCD6';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 8; i++) {
      const y = 24 + (i / 8) * (h - 48);
      const tickW = i === 4 ? 26 : 16;
      ctx2d.beginPath();
      ctx2d.moveTo(10, y);
      ctx2d.lineTo(10 + tickW, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-8%', w - 12, 28, w * 0.48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('0', w - 12, h * 0.5, w * 0.35);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('+8%', w - 12, h - 28, w * 0.48);
  }, { width: 128, height: 256, roughness: 0.38, metalness: 0.12 });

  const matRearSpec = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA4B0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PHONO OUT  L / R  ·  GND', 16, h * 0.34, w - 32);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('AC 100-240V ~ 50/60Hz · 14W', 16, h * 0.68, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_hifi;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_turntable_plinth) matByName.mat_turntable_plinth.color.set(p.plinth);
    if (matByName.mat_turntable_deck) matByName.mat_turntable_deck.color.set(p.deck);
    if (matByName.mat_turntable_metal) matByName.mat_turntable_metal.color.set(p.metal);
    if (matByName.mat_turntable_brass) matByName.mat_turntable_brass.color.set(p.brass);
    if (matByName.mat_turntable_rubber) matByName.mat_turntable_rubber.color.set(p.rubber);
    if (matByName.mat_turntable_acrylic) matByName.mat_turntable_acrylic.color.set(p.glass);
    if (matByName.mat_turntable_led_accent) {
      matByName.mat_turntable_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_turntable_led_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_turntable_led_accent, aHex, 1.45);
    }
    if (matByName.mat_turntable_strobe_warm) {
      setDayEmissive(matByName.mat_turntable_strobe_warm, '#FF9E2C', 0.18);
      setNightEmissive(matByName.mat_turntable_strobe_warm, '#FF9E2C', 1.35);
    }
  });

  // 1. Isolation Feet (4x) seated firmly at y = 0 and embedded into plinth bottom
  const footRubberGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.86, 0],
    [L.rFoot, L.footH * 0.24],
    [L.rFoot * 0.94, L.footH * 0.68],
    [0, L.footH * 0.68]
  ], lodSeg(16, 10));
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.56],
    [L.rFoot * 0.88, L.footH * 0.56],
    [L.rFoot * 0.82, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], lodSeg(16, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.deckW * 0.5 - 0.068 * S);
      const fz = sz * (L.deckD * 0.5 - 0.064 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fRub = makeMesh(`isolation_foot_pad_${tag}`, footRubberGeo, matRubber);
      fRub.position.set(fx, 0, fz);
      animGroup.add(fRub);
      const fCol = makeMesh(`isolation_foot_collar_${tag}`, footCollarGeo, matMetal);
      fCol.position.set(fx, 0, fz);
      animGroup.add(fCol);
    }
  }
  footRubberGeo.dispose();
  footCollarGeo.dispose();

  // 2. Main Plinth & Brushed Top Deck Plate
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plinthH, L.deckD, 0.018 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('turntable_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.deckW - 0.036 * S, L.deckPlateH + 0.008 * S, L.deckD - 0.036 * S, 0.012 * S, 2, 2.4
  ));
  const deckPlateMesh = markNamedPart(makeMesh('turntable_deck_plate', deckPlateGeo, matDeck));
  deckPlateMesh.position.set(0, L.footH + L.plinthH + (L.deckPlateH - 0.008 * S) * 0.5, 0);
  animGroup.add(deckPlateMesh);
  deckPlateGeo.dispose();

  // Recessed platter well collar
  const wellCollarGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rPlatter + 0.016 * S, -0.006 * S],
    [L.rPlatter + 0.016 * S, 0.007 * S],
    [L.rPlatter + 0.006 * S, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(32, 20));
  const wellCollar = makeMesh('platter_well_collar', wellCollarGeo, matRubber);
  wellCollar.position.set(L.platterX, L.deckTopY, L.platterZ);
  animGroup.add(wellCollar);
  wellCollarGeo.dispose();

  // Front fascia badge & glowing LED indicator bar
  mountSurfaceDecal('front_brand_badge', plinthMesh, matFrontBadge, [0.22 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [-L.deckW * 0.16, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const vuBezelGeo = makeRecessedPanel(0.16 * S, 0.032 * S, 0.016 * S, 0.008 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const vuBezel = markNamedPart(makeMesh('front_vu_bezel', vuBezelGeo, matDeck));
  vuBezel.position.set(L.deckW * 0.22, L.footH + L.plinthH * 0.52, L.deckD * 0.5 + 0.002 * S);
  animGroup.add(vuBezel);
  vuBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.128 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const ledBar = makeMesh('front_vu_led_bar', ledBarGeo, matLedAccent, false);
  ledBar.position.set(L.deckW * 0.22, L.footH + L.plinthH * 0.52, L.deckD * 0.5 + 0.006 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // 3. Spinning Platter + Slipmat + Vinyl LP + Clamp (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.platterX, L.deckTopY, L.platterZ], {
    role: 'platter_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rPlatter, -0.006 * S],
    [L.rPlatter, L.platterH * 0.42],
    [L.rPlatter * 0.96, L.platterH],
    [0, L.platterH]
  ], lodSeg(36, 24));
  const platterMesh = markNamedPart(makeMesh('diecast_platter', platterGeo, matMetal));
  attachCenteredSpinMesh(rotorPivot, platterMesh, 'y', { autoRecenter: false });
  platterGeo.dispose();

  // Strobe dot band around outer platter slope
  const strobeBandGeo = makeLatheProfile([
    [L.rPlatter * 0.992, L.platterH * 0.14],
    [L.rPlatter * 1.006, L.platterH * 0.22],
    [L.rPlatter * 1.002, L.platterH * 0.42],
    [L.rPlatter * 0.985, L.platterH * 0.46]
  ], lodSeg(36, 24));
  const strobeBand = makeMesh('platter_strobe_band', strobeBandGeo, matRubber);
  rotorPivot.add(strobeBand);
  strobeBandGeo.dispose();

  const slipmatGeo = makeLatheProfile([
    [0, L.platterH - 0.002 * S],
    [L.rSlipmat, L.platterH - 0.002 * S],
    [L.rSlipmat * 0.99, L.platterH + L.slipmatH],
    [0, L.platterH + L.slipmatH]
  ], lodSeg(32, 20));
  const slipmatMesh = makeMesh('platter_slipmat', slipmatGeo, matRubber);
  rotorPivot.add(slipmatMesh);
  slipmatGeo.dispose();

  const vinylY0 = L.platterH + L.slipmatH - 0.001 * S;
  const vinylGeo = makeLatheProfile([
    [0, vinylY0],
    [L.rVinyl, vinylY0],
    [L.rVinyl, vinylY0 + L.vinylH],
    [L.rVinyl * 0.95, vinylY0 + L.vinylH + 0.0015 * S],
    [L.rLabel * 1.08, vinylY0 + L.vinylH + 0.0015 * S],
    [0, vinylY0 + L.vinylH + 0.0015 * S]
  ], lodSeg(36, 24));
  const vinylMesh = markNamedPart(makeMesh('vinyl_lp_record', vinylGeo, matVinyl));
  rotorPivot.add(vinylMesh);
  vinylGeo.dispose();

  mountSurfaceDecal('vinyl_center_label', vinylMesh, matVinylLabel, [L.rLabel * 2, L.rLabel * 2], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: rotorPivot
  });

  const clampY0 = vinylY0 + L.vinylH;
  const clampGeo = makeLatheProfile([
    [0, clampY0 - 0.003 * S],
    [L.rClamp, clampY0 - 0.003 * S],
    [L.rClamp, clampY0 + L.clampH * 0.55],
    [L.rClamp * 0.72, clampY0 + L.clampH],
    [0, clampY0 + L.clampH]
  ], lodSeg(20, 14));
  const clampMesh = markNamedPart(makeMesh('record_stabilizer_clamp', clampGeo, matBrass));
  rotorPivot.add(clampMesh);
  clampGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, clampY0 + L.clampH - 0.004 * S],
    [L.rSpindle, clampY0 + L.clampH - 0.004 * S],
    [L.rSpindle * 0.85, clampY0 + L.clampH + 0.016 * S],
    [0, clampY0 + L.clampH + 0.020 * S]
  ], lodSeg(12, 8));
  const spindleMesh = makeMesh('platter_center_spindle', spindleGeo, matMetal);
  rotorPivot.add(spindleMesh);
  spindleGeo.dispose();

  // 4. Tonearm Base, Cueing Lever (lever_pivot), and Articulated S-Tonearm (tonearm_pivot)
  const gimbalGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rGimbal, -0.006 * S],
    [L.rGimbal, L.gimbalH * 0.45],
    [L.rGimbal * 0.84, L.gimbalH * 0.72],
    [L.rGimbal * 0.62, L.gimbalH],
    [0, L.gimbalH]
  ], lodSeg(24, 16));
  const gimbalBase = markNamedPart(makeMesh('tonearm_gimbal_base', gimbalGeo, matDeck));
  gimbalBase.position.set(L.armBaseX, L.deckTopY, L.armBaseZ);
  animGroup.add(gimbalBase);
  gimbalGeo.dispose();

  const gimbalRingGeo = makeLatheProfile([
    [0, L.gimbalH * 0.44],
    [L.rGimbal * 0.90, L.gimbalH * 0.44],
    [L.rGimbal * 0.88, L.gimbalH * 0.66],
    [0, L.gimbalH * 0.66]
  ], lodSeg(24, 16));
  const gimbalRing = makeMesh('tonearm_height_ring', gimbalRingGeo, matMetal);
  gimbalRing.position.set(L.armBaseX, L.deckTopY, L.armBaseZ);
  animGroup.add(gimbalRing);
  gimbalRingGeo.dispose();

  const antiSkateGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.016 * S, -0.004 * S],
    [0.015 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));
  const antiSkateKnob = makeMesh('tonearm_antiskate_dial', antiSkateGeo, matBrass);
  antiSkateKnob.position.set(L.armBaseX + L.rGimbal * 0.62, L.deckTopY + L.gimbalH * 0.45, L.armBaseZ + L.rGimbal * 0.45);
  animGroup.add(antiSkateKnob);
  antiSkateGeo.dispose();

  // Cueing lever pivot (always active hinge_mechanism lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.armBaseX - L.rGimbal * 0.72,
    L.deckTopY + L.gimbalH * 0.62,
    L.armBaseZ + L.rGimbal * 0.36
  ], {
    role: 'cue_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 15] }
  }));
  const leverStemGeo = makeTaperedTube([[0, 0, 0], [-0.016 * S, 0.010 * S, 0.028 * S]], [0.004 * S, 0.0032 * S], 8, 8);
  const leverStem = makeMesh('cue_lever_stem', leverStemGeo, matMetal);
  leverPivot.add(leverStem);
  leverStemGeo.dispose();
  const leverTipGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.2);
  const leverTip = makeMesh('cue_lever_handle', leverTipGeo, matRubber);
  leverTip.position.set(-0.018 * S, 0.011 * S, 0.034 * S);
  leverPivot.add(leverTip);
  leverTipGeo.dispose();

  // Tonearm rest post on deck
  const restPostGeo = makeLatheProfile([
    [0, -0.006 * S],
    [0.010 * S, -0.006 * S],
    [0.007 * S, L.gimbalH + 0.016 * S],
    [0.013 * S, L.gimbalH + 0.020 * S],
    [0, L.gimbalH + 0.020 * S]
  ], lodSeg(12, 8));
  const restPost = makeMesh('tonearm_rest_post', restPostGeo, matRubber);
  restPost.position.set(L.armBaseX - 0.026 * S, L.deckTopY, L.armBaseZ + 0.135 * S);
  animGroup.add(restPost);
  restPostGeo.dispose();

  // Tonearm articulated pivot (Zeroed Rest Pose; preview angle in offset group)
  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [L.armBaseX, L.tonearmY, L.armBaseZ], {
    role: 'tonearm_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y', 'x'],
    limitsDeg: { y: [-34, 8], x: [-14, 6] }
  }));
  const tonearmYawPreview = -0.34;
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_pose_offset', { rot: [0, tonearmYawPreview, 0] });

  const gimbalYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.040 * S, 0.008 * S, 1, 2.4));
  const gimbalYoke = makeMesh('tonearm_gimbal_yoke', gimbalYokeGeo, matMetal);
  gimbalYoke.position.set(0, -0.004 * S, 0);
  tonearmOffset.add(gimbalYoke);
  gimbalYokeGeo.dispose();

  const cwGeo = makeLatheProfile([
    [0, -0.058 * S],
    [0.019 * S, -0.058 * S],
    [0.020 * S, -0.022 * S],
    [0, -0.022 * S]
  ], lodSeg(16, 12));
  const counterweight = markNamedPart(makeMesh('tonearm_counterweight', cwGeo, matBrass));
  counterweight.rotation.x = Math.PI * 0.5;
  tonearmOffset.add(counterweight);
  cwGeo.dispose();

  const armLen = Math.min(L.deckD * 0.56, 0.28 * S);
  const wandGeo = makeTaperedTube([
    [0, 0, -0.030 * S],
    [0, 0.002 * S, armLen * 0.36],
    [0.016 * S, 0.001 * S, armLen * 0.66],
    [-0.014 * S, -0.003 * S, armLen * 0.90],
    [-0.034 * S, -0.006 * S, armLen]
  ], [0.0065 * S, 0.0056 * S, 0.0052 * S, 0.0048 * S, 0.0046 * S], 18, 10);
  const wandMesh = markNamedPart(makeMesh('tonearm_s_wand', wandGeo, matMetal));
  tonearmOffset.add(wandMesh);
  wandGeo.dispose();

  const headshellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.046 * S, 0.004 * S, 1, 2.4));
  const headshell = markNamedPart(makeMesh('tonearm_headshell', headshellGeo, matDeck));
  headshell.position.set(-0.045 * S, -0.007 * S, armLen + 0.016 * S);
  headshell.rotation.y = -0.38;
  tonearmOffset.add(headshell);
  headshellGeo.dispose();

  const fingerLiftGeo = makeTaperedTube([
    [-0.034 * S, -0.004 * S, armLen + 0.018 * S],
    [-0.012 * S, 0.002 * S, armLen + 0.026 * S]
  ], [0.0028 * S, 0.0022 * S], 6, 6);
  const fingerLift = makeMesh('headshell_finger_lift', fingerLiftGeo, matMetal);
  tonearmOffset.add(fingerLift);
  fingerLiftGeo.dispose();

  const cartGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.026 * S, 0.003 * S, 1, 2.2);
  const cartridge = makeMesh('phono_cartridge', cartGeo, matBrass);
  cartridge.position.set(-0.047 * S, -0.017 * S, armLen + 0.020 * S);
  cartridge.rotation.y = -0.38;
  tonearmOffset.add(cartridge);
  cartGeo.dispose();

  const stylusLampGeo = makeRoundedBox(0.010 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  const stylusLamp = makeMesh('cartridge_stylus_tip', stylusLampGeo, matLedAccent, false);
  stylusLamp.position.set(-0.050 * S, -0.022 * S, armLen + 0.026 * S);
  tonearmOffset.add(stylusLamp);
  stylusLampGeo.dispose();

  // 5. Front-Left Controls (Start/Stop, 33/45 RPM, Power/Strobe Tower)
  const ctrlX = -L.deckW * 0.415;
  const startBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.048 * S, 0.005 * S, 1, 2.4));
  const startBtn = markNamedPart(makeMesh('btn_start_stop', startBtnGeo, matMetal));
  startBtn.position.set(ctrlX + 0.018 * S, L.deckTopY + 0.007 * S, L.deckD * 0.36);
  animGroup.add(startBtn);
  startBtnGeo.dispose();

  const rpmBtnGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.2);
  for (const [idx, bx] of [[33, ctrlX + 0.002 * S], [45, ctrlX + 0.034 * S]]) {
    const rBtn = makeMesh(`btn_rpm_${idx}`, rpmBtnGeo, matMetal);
    rBtn.position.set(bx, L.deckTopY + 0.005 * S, L.deckD * 0.275);
    animGroup.add(rBtn);
  }
  rpmBtnGeo.dispose();

  const pwrKnobGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.024 * S, -0.004 * S],
    [0.024 * S, 0.016 * S],
    [0.018 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(16, 12));
  const pwrKnob = markNamedPart(makeMesh('knob_power_strobe', pwrKnobGeo, matDeck));
  pwrKnob.position.set(ctrlX + 0.010 * S, L.deckTopY, L.deckD * 0.165);
  animGroup.add(pwrKnob);
  pwrKnobGeo.dispose();

  const strobeLedGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const strobeLed = makeMesh('strobe_illuminator_led', strobeLedGeo, matStrobeWarm, false);
  strobeLed.position.set(ctrlX + 0.028 * S, L.deckTopY + 0.020 * S, L.deckD * 0.155);
  strobeLed.rotation.y = 0.55;
  animGroup.add(strobeLed);
  strobeLedGeo.dispose();

  // 45 RPM Adapter puck parked in rear-left corner
  const adapterGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.026 * S, -0.004 * S],
    [0.025 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(16, 12));
  const adapterPuck = makeMesh('adapter_45rpm_puck', adapterGeo, matBrass);
  adapterPuck.position.set(-L.deckW * 0.405, L.deckTopY, -L.deckD * 0.36);
  animGroup.add(adapterPuck);
  adapterGeo.dispose();

  // 6. Right-Front Pitch Fader Bay & Prismatic Slider (pitch_fader_pivot)
  const faderBayGeo = makeRecessedPanel(L.faderW, 0.016 * S, L.faderD, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
  const faderBay = markNamedPart(makeMesh('pitch_fader_bay', faderBayGeo, matRubber));
  faderBay.position.set(L.faderX, L.deckTopY + 0.004 * S, L.faderZ);
  animGroup.add(faderBay);
  faderBayGeo.dispose();

  mountSurfaceDecal('pitch_fader_scale', deckPlateMesh, matPitchScale, [0.034 * S, L.faderD * 0.92], {
    face: '+y',
    offsetUV: [L.faderX - L.faderW * 0.85, -L.faderZ],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const pitchFaderPivot = markNamedPart(mountPivotAtLocal('pitch_fader_pivot', animGroup, [L.faderX, L.deckTopY + 0.012 * S, L.faderZ], {
    role: 'pitch_fader',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [-L.faderTravel, L.faderTravel] },
    defaultOpenRatio: 0.5
  }));
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.3));
  const faderCap = makeMesh('pitch_fader_cap', faderCapGeo, matMetal);
  faderCap.position.set(0, 0.006 * S, 0);
  pitchFaderPivot.add(faderCap);
  faderCapGeo.dispose();

  const faderLedGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.0);
  const faderLed = makeMesh('pitch_fader_center_led', faderLedGeo, matLedAccent, false);
  faderLed.position.set(0, 0.016 * S, 0);
  pitchFaderPivot.add(faderLed);
  faderLedGeo.dispose();

  // 7. Rear 3/4 Detail: Recessed RCA Phono Bay, GND Post, AC Socket & Spec Plate
  const rearBayW = 0.24 * S;
  const rearBayH = 0.058 * S;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.018 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_terminal_bay', rearBayGeo, matDeck));
  rearBay.position.set(L.deckW * 0.14, L.footH + L.plinthH * 0.50, -L.deckD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rJack = 0.011 * S;
  const rcaShellGeo = makeLatheProfile([
    [0, 0],
    [rJack, 0],
    [rJack, 0.018 * S],
    [rJack * 0.65, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(12, 8));
  const rcaPinGeo = makeLatheProfile([
    [0, 0.014 * S],
    [rJack * 0.52, 0.014 * S],
    [rJack * 0.46, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(10, 8));
  for (const [rTag, rx, rMat] of [
    ['l_white', L.deckW * 0.14 - 0.072 * S, matRcaWhite],
    ['r_red', L.deckW * 0.14 - 0.036 * S, matRcaRed]
  ]) {
    const rShell = makeMesh(`rear_rca_ring_${rTag}`, rcaShellGeo, rMat);
    rShell.rotation.x = -Math.PI * 0.5;
    rShell.position.set(rx, L.footH + L.plinthH * 0.50, -L.deckD * 0.5 + 0.002 * S);
    animGroup.add(rShell);

    const rPin = makeMesh(`rear_rca_pin_${rTag}`, rcaPinGeo, matBrass);
    rPin.rotation.x = -Math.PI * 0.5;
    rPin.position.set(rx, L.footH + L.plinthH * 0.50, -L.deckD * 0.5 + 0.002 * S);
    animGroup.add(rPin);
  }
  rcaShellGeo.dispose();
  rcaPinGeo.dispose();

  const gndGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0],
    [0.009 * S, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(10, 8));
  const gndPost = makeMesh('rear_gnd_thumbscrew', gndGeo, matBrass);
  gndPost.rotation.x = -Math.PI * 0.5;
  gndPost.position.set(L.deckW * 0.14 + 0.004 * S, L.footH + L.plinthH * 0.50, -L.deckD * 0.5 + 0.002 * S);
  animGroup.add(gndPost);
  gndGeo.dispose();

  const iecGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const iecSocket = makeMesh('rear_ac_iec_socket', iecGeo, matRubber);
  iecSocket.position.set(L.deckW * 0.14 + 0.064 * S, L.footH + L.plinthH * 0.50, -L.deckD * 0.5 - 0.003 * S);
  animGroup.add(iecSocket);
  iecGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', plinthMesh, matRearSpec, [0.20 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [L.deckW * 0.22, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Optional Hinged Acrylic Dust Cover (lid_pivot at upper-rear rim)
  let topStackHost = animGroup;
  let topStackPos = [L.platterX, L.deckTopY + L.platterH + L.slipmatH + L.vinylH + L.clampH + 0.020 * S, L.platterZ];

  if (hasDustCover) {
    const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.3));
    const hingePinGeo = makeLatheProfile([
      [0, -0.026 * S],
      [0.007 * S, -0.026 * S],
      [0.007 * S, 0.026 * S],
      [0, 0.026 * S]
    ], lodSeg(10, 8));
    for (const [hTag, hx] of [['l', -L.deckW * 0.32], ['r', L.deckW * 0.32]]) {
      const hBase = makeMesh(`rear_hinge_base_${hTag}`, hingeBaseGeo, matMetal);
      hBase.position.set(hx, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.006 * S);
      animGroup.add(hBase);

      const hPin = makeMesh(`rear_hinge_pin_${hTag}`, hingePinGeo, matBrass);
      hPin.rotation.z = Math.PI * 0.5;
      hPin.position.set(hx, L.lidHingeY + 0.004 * S, L.lidHingeZ - 0.006 * S);
      animGroup.add(hPin);
    }
    hingeBaseGeo.dispose();
    hingePinGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY + 0.004 * S, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-78, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

    const sideWallD = L.coverD - L.coverWallT * 2 - 0.004 * S;
    const wallH = L.coverH - L.coverWallT - 0.002 * S;
    const coverCenterZ = L.coverD * 0.5;

    const coverTopGeo = makeRoundedBox(L.coverW, L.coverWallT, L.coverD, 0.004 * S, 1, 2.2);
    const coverTop = markNamedPart(makeMesh('dust_cover_top', coverTopGeo, matAcrylic, false));
    coverTop.position.set(0, L.coverH - L.coverWallT * 0.5, coverCenterZ);
    lidOffset.add(coverTop);
    coverTopGeo.dispose();

    const fbWallGeo = makeRoundedBox(L.coverW - 0.004 * S, wallH, L.coverWallT, 0.003 * S, 1, 2.2);
    const coverFront = makeMesh('dust_cover_front', fbWallGeo, matAcrylic, false);
    coverFront.position.set(0, wallH * 0.5, L.coverD - L.coverWallT * 0.5);
    lidOffset.add(coverFront);
    const coverRear = makeMesh('dust_cover_rear', fbWallGeo, matAcrylic, false);
    coverRear.position.set(0, wallH * 0.5, L.coverWallT * 0.5);
    lidOffset.add(coverRear);
    fbWallGeo.dispose();

    const lrWallGeo = makeRoundedBox(L.coverWallT, wallH, sideWallD, 0.003 * S, 1, 2.2);
    for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
      const sWall = makeMesh(`dust_cover_side_${sTag}`, lrWallGeo, matAcrylic, false);
      sWall.position.set(sx * (L.coverW * 0.5 - L.coverWallT * 0.5), wallH * 0.5, coverCenterZ);
      lidOffset.add(sWall);
    }
    lrWallGeo.dispose();

    const liftLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.2));
    const liftLip = markNamedPart(makeMesh('dust_cover_lift_lip', liftLipGeo, matMetal));
    liftLip.position.set(0, 0.008 * S, L.coverD + 0.005 * S);
    lidOffset.add(liftLip);
    liftLipGeo.dispose();

    const bumperGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.0);
    for (const [bTag, bx] of [['l', -L.coverW * 0.42], ['r', L.coverW * 0.42]]) {
      const bumper = makeMesh(`dust_cover_bumper_${bTag}`, bumperGeo, matRubber);
      bumper.position.set(bx, 0.004 * S, L.coverD - L.coverWallT * 0.5);
      lidOffset.add(bumper);
    }
    bumperGeo.dispose();

    topStackHost = lidOffset;
    topStackPos = [0, L.coverH, coverCenterZ];
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', rotorPivot, [0, L.platterH + L.slipmatH + L.vinylH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.deckW * 0.25, L.deckTopY, L.deckD * 0.34], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_turntable_plinth',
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