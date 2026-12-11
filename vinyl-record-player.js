// Asset: vinyl_record_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'vinyl_record_player',
  name: 'Vinyl Record Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.46,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_audio', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'vinyl', 'turntable', 'record_player', 'audio', 'music', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center spindle on turntable platter for vinyl records or stabilizer weights',
    top_stack: 'Top center of closed dust cover for stacking album sleeves or small props',
    slot_1: 'Front-right deck corner for a 45 RPM adapter puck or stylus brush'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_hi_fi',
      options: ['walnut_hi_fi', 'studio_silver', 'midnight_club']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.68,
      step: 0.02
    },
    hasVinylRecord: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.4,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Hi-Fi Turntable',
      values: { colorway: 'walnut_hi_fi', accentColor: '', plinthWidth: 0.56, hasVinylRecord: true, openAmount: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Deck',
      values: { colorway: 'studio_silver', accentColor: '', plinthWidth: 0.48, hasVinylRecord: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Audiophile Console',
      values: { colorway: 'walnut_hi_fi', accentColor: '#FF9E2C', plinthWidth: 0.68, hasVinylRecord: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight DJ Club Deck',
      values: { colorway: 'midnight_club', accentColor: '#00E5FF', plinthWidth: 0.58, hasVinylRecord: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Studio Turntable',
      values: { colorway: 'studio_silver', accentColor: '#FF3B6B', plinthWidth: 0.64, hasVinylRecord: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vinyl_record_crate',
    'retro_bookshelf_speaker',
    'tube_preamp_unit',
    'vintage_headphones_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_hi_fi', 'studio_silver', 'midnight_club'], 'walnut_hi_fi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.48, 0.68, 0.56);
  const hasVinylRecord = options.hasVinylRecord !== undefined ? Boolean(options.hasVinylRecord) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasVinylRecord, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_hi_fi: {
      plinth: '#7E4E2D', deck: '#32363E', metal: '#D4A24C', darkMetal: '#3A414A',
      rubber: '#24272D', glass: '#D8ECFA', label: '#C93B4B', accent: '#FF9E2C'
    },
    studio_silver: {
      plinth: '#A8B2BE', deck: '#424954', metal: '#CFD8E2', darkMetal: '#343B44',
      rubber: '#252930', glass: '#CFE8F8', label: '#2F6FD6', accent: '#00E5FF'
    },
    midnight_club: {
      plinth: '#262B36', deck: '#1E232C', metal: '#B8C4D0', darkMetal: '#2F3642',
      rubber: '#1A1D24', glass: '#9FC8E8', label: '#FF3B6B', accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_hi_fi;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const footH = 0.028 * S;
  const plinthW = plinthWidth * S;
  const plinthD = 0.44 * S;
  const plinthH = 0.086 * S;
  const deckY = footH + plinthH;
  const deckPlateH = 0.014 * S;
  const deckTopY = deckY + deckPlateH;
  const platterX = -plinthW * 0.125;
  const platterZ = 0.012 * S;
  const rPlatter = 0.156 * S;
  const platterH = 0.022 * S;
  const rVinyl = 0.150 * S;
  const armBaseX = plinthW * 0.34;
  const armBaseZ = -plinthD * 0.25;
  const lidW = plinthW - 0.016 * S;
  const lidD = plinthD - 0.016 * S;
  const lidH = 0.092 * S;
  const lidWall = 0.008 * S;
  const lidHingeY = deckY + 0.010 * S;
  const lidHingeZ = -plinthD * 0.5 + 0.008 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthD, plinthH, deckY, deckPlateH, deckTopY,
    platterX, platterZ, rPlatter, platterH, rVinyl, armBaseX, armBaseZ,
    lidW, lidD, lidH, lidWall, lidHingeY, lidHingeZ
  });

  const matPlinth = makeMat('mat_turntable_plinth', colorway === 'walnut_hi_fi' ? 'wood_natural' : 'primary_surface', {
    color: pal.plinth,
    roughness: colorway === 'walnut_hi_fi' ? 0.72 : 0.44,
    metalness: colorway === 'walnut_hi_fi' ? 0.03 : 0.22,
    microTexture: true,
    microKind: colorway === 'walnut_hi_fi' ? 'wood' : 'panel_lines'
  });
  const matDeck = makeMat('mat_turntable_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.48, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_turntable_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_turntable_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_turntable_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matVinyl = makeMat('mat_vinyl_disc', 'primary_surface', {
    color: '#181A20', roughness: 0.14, metalness: 0.12,
    clearcoat: 0.85, clearcoatRoughness: 0.12
  });
  const matGlass = makeMat('mat_dust_cover_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.06
  });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', {
    color: '#EEF5FB', roughness: 0.42, metalness: 0.06
  });
  const matGlow = makeMat('mat_turntable_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_hi_fi;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_turntable_plinth) matByName.mat_turntable_plinth.color.set(p.plinth);
    if (matByName.mat_turntable_deck) matByName.mat_turntable_deck.color.set(p.deck);
    if (matByName.mat_turntable_metal) matByName.mat_turntable_metal.color.set(p.metal);
    if (matByName.mat_turntable_dark_metal) matByName.mat_turntable_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_turntable_rubber) matByName.mat_turntable_rubber.color.set(p.rubber);
    if (matByName.mat_dust_cover_glass) matByName.mat_dust_cover_glass.color.set(p.glass);
    if (matByName.mat_turntable_glow) {
      matByName.mat_turntable_glow.color.set(gHex);
      setDayEmissive(matByName.mat_turntable_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_turntable_glow, gHex, 1.45);
    }
  });

  // 1. Plinth, Recessed Top Deck & Vibration-Isolation Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, roleProfile.smoothness || 2.35, 0.97
  ));
  const plinthMesh = markNamedPart(makeMesh('turntable_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRecessedPanel(
    L.plinthW - 0.036 * S, L.deckPlateH, L.plinthD - 0.036 * S,
    0.018 * S, 0.005 * S, 0.004 * S, { upAxis: '+y' }
  );
  const deckMesh = markNamedPart(makeMesh('turntable_deck_plate', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY + L.deckPlateH * 0.5 - 0.003 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.006 * S], [0.029 * S, L.footH * 0.62],
    [0.034 * S, L.footH * 0.68], [0.034 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 18);
  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.62], [0.035 * S, L.footH * 0.62], [0.035 * S, L.footH * 0.92], [0, L.footH * 0.92]
  ], 18);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.062 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.058 * S);
      const foot = makeMesh(`isolation_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`foot_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matMetal);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // Front fascia trim + badge decal
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const fasciaMesh = makeMesh('front_fascia_trim', fasciaGeo, matMetal);
  fasciaMesh.position.set(0, L.footH + L.plinthH * 0.24, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_turntable_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HI-FI DIRECT DRIVE', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('front_brand_badge', plinthMesh, matBadgeDecal, [0.16 * S, 0.036 * S], {
    face: '+z', offsetUV: [0, 0.016 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Back-3/4 Detail: Rear RCA Panel, Jacks, Ground Post, AC Port & Hinge Mounts
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const rearPlate = markNamedPart(makeMesh('rear_io_plate', rearPlateGeo, matDarkMetal));
  rearPlate.position.set(-L.plinthW * 0.14, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0.006 * S, 0.012 * S],
    [0.006 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  for (const [jIdx, jx, jMat] of [[1, -0.056 * S, matRcaRed], [2, -0.026 * S, matRcaWhite], [3, 0.006 * S, matMetal]]) {
    const jack = makeMesh(`rear_rca_jack_${jIdx}`, jackGeo, jMat);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(-L.plinthW * 0.14 + jx, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const acPortGeo = makeRecessedPanel(0.036 * S, 0.024 * S, 0.016 * S, 0.005 * S, 0.008 * S, 0.002 * S, { upAxis: '-z' });
  const acPort = makeMesh('rear_ac_port', acPortGeo, matRubber);
  acPort.position.set(-L.plinthW * 0.14 + 0.056 * S, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(acPort);
  acPortGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hBase = makeMesh(`rear_hinge_base_${sx > 0 ? 'l' : 'r'}`, hingeBaseGeo, matDarkMetal);
    hBase.position.set(sx * (L.lidW * 0.34), L.lidHingeY - 0.006 * S, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(hBase);
  }
  hingeBaseGeo.dispose();

  // 2. Spinning Platter, Slipmat & Optional 12" Vinyl LP
  const platterPivot = markNamedPart(mountPivotAtLocal('platter_pivot', animGroup, [L.platterX, L.deckTopY - 0.004 * S, L.platterZ], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, 0], [L.rPlatter, 0], [L.rPlatter, L.platterH * 0.35],
    [L.rPlatter * 0.96, L.platterH], [0, L.platterH]
  ], 36);
  const platterMesh = markNamedPart(makeMesh('turntable_platter', platterGeo, matMetal));
  platterPivot.add(platterMesh);
  platterGeo.dispose();

  const strobeBandGeo = makeLatheProfile([
    [0, L.platterH * 0.14], [L.rPlatter + 0.0025 * S, L.platterH * 0.14],
    [L.rPlatter + 0.0015 * S, L.platterH * 0.56], [0, L.platterH * 0.56]
  ], 36);
  const strobeBand = makeMesh('platter_strobe_band', strobeBandGeo, matDarkMetal);
  platterPivot.add(strobeBand);
  strobeBandGeo.dispose();

  const slipmatH = 0.006 * S;
  const slipmatGeo = makeLatheProfile([
    [0, L.platterH - 0.001 * S], [L.rPlatter * 0.92, L.platterH - 0.001 * S],
    [L.rPlatter * 0.91, L.platterH + slipmatH], [0, L.platterH + slipmatH]
  ], 32);
  const slipmatMesh = makeMesh('platter_slipmat', slipmatGeo, matRubber);
  platterPivot.add(slipmatMesh);
  slipmatGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, L.platterH], [0.0055 * S, L.platterH], [0.0055 * S, L.platterH + 0.026 * S],
    [0.003 * S, L.platterH + 0.032 * S], [0, L.platterH + 0.032 * S]
  ], 14);
  const spindleMesh = markNamedPart(makeMesh('center_spindle', spindleGeo, matMetal));
  platterPivot.add(spindleMesh);
  spindleGeo.dispose();

  if (hasVinylRecord) {
    const vinylBaseY = L.platterH + slipmatH + 0.001 * S;
    const vinylH = 0.0055 * S;
    const vinylGeo = makeLatheProfile([
      [0, vinylBaseY], [L.rVinyl, vinylBaseY], [L.rVinyl, vinylBaseY + vinylH],
      [L.rVinyl * 0.96, vinylBaseY + vinylH + 0.0012 * S],
      [L.rVinyl * 0.36, vinylBaseY + vinylH],
      [L.rVinyl * 0.34, vinylBaseY + vinylH + 0.0015 * S],
      [0, vinylBaseY + vinylH + 0.0015 * S]
    ], 40);
    const vinylMesh = markNamedPart(makeMesh('vinyl_record_disc', vinylGeo, matVinyl));
    platterPivot.add(vinylMesh);
    vinylGeo.dispose();

    const matVinylLabel = makeCanvasDecal('mat_vinyl_label_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = pal.label;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SIDE A', cx, cy - 44, w * 0.55);
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('33 1/3 RPM', cx, cy + 48, w * 0.58);
      ctx2d.fillStyle = '#181A20';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.62, metalness: 0.04 });

    mountSurfaceDecal('vinyl_center_label', vinylMesh, matVinylLabel, [L.rVinyl * 0.60, L.rVinyl * 0.60], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: platterPivot
    });

    const puckGeo = makeLatheProfile([
      [0, vinylBaseY + vinylH], [0.024 * S, vinylBaseY + vinylH],
      [0.024 * S, vinylBaseY + vinylH + 0.012 * S],
      [0.020 * S, vinylBaseY + vinylH + 0.016 * S],
      [0.022 * S, vinylBaseY + vinylH + 0.024 * S],
      [0.016 * S, vinylBaseY + vinylH + 0.027 * S],
      [0, vinylBaseY + vinylH + 0.027 * S]
    ], 22);
    const puckMesh = markNamedPart(makeMesh('record_stabilizer_puck', puckGeo, matMetal));
    platterPivot.add(puckMesh);
    puckGeo.dispose();
  }

  // 3. Articulated S-Shaped Tonearm Assembly
  const armBaseGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.042 * S, 0.014 * S],
    [0.034 * S, 0.022 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]
  ], 22);
  const armBaseMesh = markNamedPart(makeMesh('tonearm_gimbal_base', armBaseGeo, matDarkMetal));
  armBaseMesh.position.set(L.armBaseX, L.deckTopY - 0.004 * S, L.armBaseZ);
  animGroup.add(armBaseMesh);
  armBaseGeo.dispose();

  const antiSkateGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const antiSkate = makeMesh('anti_skate_dial', antiSkateGeo, matMetal);
  antiSkate.position.set(L.armBaseX + 0.038 * S, L.deckTopY - 0.002 * S, L.armBaseZ + 0.020 * S);
  animGroup.add(antiSkate);
  antiSkateGeo.dispose();

  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [L.armBaseX, L.deckTopY + 0.036 * S, L.armBaseZ], {
    role: 'tonearm_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-34, 6] }
  }));
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_play_offset', {
    rot: [0, hasVinylRecord ? -0.34 : 0.0, 0]
  });

  const gimbalRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, 0.036 * S, 0.007 * S, 1, 2.6));
  const gimbalRing = makeMesh('tonearm_gimbal_yoke', gimbalRingGeo, matMetal);
  tonearmOffset.add(gimbalRing);
  gimbalRingGeo.dispose();

  const cwGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.004 * S], [0.016 * S, 0.026 * S],
    [0.014 * S, 0.030 * S], [0, 0.030 * S]
  ], 18);
  const counterweight = makeMesh('tonearm_counterweight', cwGeo, matMetal);
  counterweight.rotation.x = -Math.PI * 0.5;
  counterweight.position.set(0, 0.002 * S, -0.026 * S);
  tonearmOffset.add(counterweight);
  cwGeo.dispose();

  const armPts = [
    [0, 0.002 * S, -0.056 * S],
    [0, 0.002 * S, 0.024 * S],
    [0.016 * S, 0.001 * S, 0.095 * S],
    [0.004 * S, -0.002 * S, 0.165 * S],
    [-0.024 * S, -0.004 * S, 0.215 * S]
  ];
  const armTubeGeo = makeTaperedTube(armPts, [0.0055 * S, 0.0055 * S, 0.005 * S, 0.0046 * S, 0.0044 * S], 24, 10, { capEnds: true });
  const armTube = markNamedPart(makeMesh('tonearm_s_tube', armTubeGeo, matMetal));
  tonearmOffset.add(armTube);
  armTubeGeo.dispose();

  const headshellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.010 * S, -0.024 * S], [0.010 * S, -0.024 * S], [0.013 * S, 0.018 * S], [-0.013 * S, 0.018 * S]],
    0.011 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const headshell = markNamedPart(makeMesh('tonearm_headshell', headshellGeo, matDarkMetal));
  headshell.position.set(-0.032 * S, -0.005 * S, 0.232 * S);
  headshell.rotation.y = -0.38;
  tonearmOffset.add(headshell);
  headshellGeo.dispose();

  const stylusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.006 * S, 0)));
  const stylus = makeMesh('cartridge_stylus', stylusGeo, matGlow, false);
  stylus.position.set(-0.036 * S, -0.014 * S, 0.240 * S);
  tonearmOffset.add(stylus);
  stylusGeo.dispose();

  // Tonearm rest post on deck
  makeStrutBetween(
    'tonearm_rest_post',
    [L.armBaseX + 0.008 * S, L.deckTopY - 0.004 * S, L.armBaseZ + 0.115 * S],
    [L.armBaseX + 0.008 * S, L.deckTopY + 0.030 * S, L.armBaseZ + 0.115 * S],
    0.0055 * S, matDarkMetal, { parent: animGroup, embed: 0.006 * S }
  );

  // 4. Deck Controls: Strobe Tower, Start/Stop, Pitch Fader, Rotary Knobs & Illuminated Gauge
  const strobeTowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5));
  const strobeTower = markNamedPart(makeMesh('strobe_illuminator', strobeTowerGeo, matDarkMetal));
  strobeTower.position.set(-L.plinthW * 0.39, L.deckTopY + 0.009 * S, L.plinthD * 0.29);
  strobeTower.rotation.y = 0.55;
  animGroup.add(strobeTower);
  strobeTowerGeo.dispose();

  const strobeLedGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const strobeLed = makeMesh('strobe_led_lens', strobeLedGeo, matGlow, false);
  strobeLed.position.set(-L.plinthW * 0.376, L.deckTopY + 0.011 * S, L.plinthD * 0.272);
  strobeLed.rotation.y = 0.55;
  animGroup.add(strobeLed);
  strobeLedGeo.dispose();

  const startBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  const startBtn = markNamedPart(makeMesh('start_stop_button', startBtnGeo, matMetal));
  startBtn.position.set(-L.plinthW * 0.36, L.deckTopY + 0.003 * S, L.plinthD * 0.38);
  animGroup.add(startBtn);
  startBtnGeo.dispose();

  const rpmBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  for (const [idx, bx] of [[33, -L.plinthW * 0.26], [45, -L.plinthW * 0.20]]) {
    const btn = makeMesh(`rpm_button_${idx}`, rpmBtnGeo, matDarkMetal);
    btn.position.set(bx, L.deckTopY + 0.002 * S, L.plinthD * 0.40);
    animGroup.add(btn);
  }
  rpmBtnGeo.dispose();

  // Pitch fader channel + slider cap on right edge
  const faderSlotGeo = makeRecessedPanel(0.034 * S, 0.012 * S, 0.140 * S, 0.009 * S, 0.007 * S, 0.002 * S, { upAxis: '+y' });
  const faderSlot = markNamedPart(makeMesh('pitch_fader_channel', faderSlotGeo, matDarkMetal));
  faderSlot.position.set(L.plinthW * 0.41, L.deckTopY + 0.001 * S, 0.045 * S);
  animGroup.add(faderSlot);
  faderSlotGeo.dispose();

  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const faderCap = makeMesh('pitch_fader_cap', faderCapGeo, matMetal);
  faderCap.position.set(L.plinthW * 0.41, L.deckTopY + 0.010 * S, 0.032 * S);
  animGroup.add(faderCap);
  faderCapGeo.dispose();

  // Rotary speed/volume knob + VU dial gauge
  const rKnob = 0.020 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.15, 0], [rKnob * 1.15, 0.004 * S],
    [rKnob, 0.006 * S], [rKnob * 0.92, 0.022 * S], [rKnob * 0.78, 0.024 * S], [0, 0.024 * S]
  ], 20);
  const volKnob = markNamedPart(makeMesh('volume_rotary_knob', knobGeo, matMetal));
  volKnob.position.set(L.plinthW * 0.25, L.deckTopY - 0.002 * S, L.plinthD * 0.36);
  animGroup.add(volKnob);
  knobGeo.dispose();

  const rGauge = 0.026 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge, 0.010 * S], [rGauge * 0.86, 0.012 * S], [0, 0.012 * S]
  ], 24);
  const gaugeBezel = markNamedPart(makeMesh('vu_dial_gauge', gaugeBezelGeo, matDarkMetal));
  gaugeBezel.position.set(L.plinthW * 0.14, L.deckTopY - 0.002 * S, L.plinthD * 0.36);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_vu_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.68, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 20);
    ctx2d.lineTo(cx + 38, cy - 42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VU', cx, cy + 44, w * 0.5);
  }, {
    size: 192, clipCircle: true, roughness: 0.18, metalness: 0.08,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
  });
  mountSurfaceDecal('vu_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.62, rGauge * 1.62], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Hinged Hollow Acrylic Dust Cover (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.25, 0, 0]
  });

  const lidTopGeo = makeRoundedBox(L.lidW, L.lidWall, L.lidD, 0.003 * S, 1, 2.4);
  const lidTop = markNamedPart(makeMesh('dust_cover_top', lidTopGeo, matGlass, false));
  lidTop.position.set(0, L.lidH - L.lidWall * 0.5, L.lidD * 0.5);
  lidOffset.add(lidTop);
  lidTopGeo.dispose();

  const lidFrontBackGeo = makeRoundedBox(L.lidW - L.lidWall * 2.2, L.lidH - L.lidWall * 1.2, L.lidWall, 0.002 * S, 1, 2.4);
  const lidFront = makeMesh('dust_cover_front', lidFrontBackGeo, matGlass, false);
  lidFront.position.set(0, (L.lidH - L.lidWall) * 0.5, L.lidD - L.lidWall * 0.5);
  lidOffset.add(lidFront);
  const lidBack = makeMesh('dust_cover_back', lidFrontBackGeo, matGlass, false);
  lidBack.position.set(0, (L.lidH - L.lidWall) * 0.5, L.lidWall * 0.5);
  lidOffset.add(lidBack);
  lidFrontBackGeo.dispose();

  const lidSideGeo = makeRoundedBox(L.lidWall, L.lidH - L.lidWall * 1.2, L.lidD - L.lidWall * 2.2, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const lidSide = makeMesh(`dust_cover_side_${sx > 0 ? 'l' : 'r'}`, lidSideGeo, matGlass, false);
    lidSide.position.set(sx * (L.lidW * 0.5 - L.lidWall * 0.5), (L.lidH - L.lidWall) * 0.5, L.lidD * 0.5);
    lidOffset.add(lidSide);
  }
  lidSideGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const leaf = makeMesh(`lid_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matMetal);
    leaf.position.set(sx * (L.lidW * 0.34), 0.014 * S, 0.002 * S);
    lidOffset.add(leaf);
  }
  hingeLeafGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  const liftTab = makeMesh('lid_front_lift_tab', liftTabGeo, matMetal);
  liftTab.position.set(0, 0.008 * S, L.lidD + 0.004 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', platterPivot, [0, L.platterH + slipmatH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.37, L.deckTopY, L.plinthD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_turntable_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidTop, {
    name: 'col_turntable_dust_cover',
    type: 'box',
    parentNode: lidOffset,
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