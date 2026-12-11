// Asset: finish_line_banner | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Standalone stylized motorsport finish line gantry arch with double-sided signage,
// optional 5-pod start/finish lightbar, and skinned fluttering side pennants.

export const meta = {
  id: 'finish_line_banner',
  name: 'Finish Line Banner',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'race_finish_gate', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['racing', 'finish_line', 'banner', 'gantry', 'signage', 'motorsport', 'arch'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Center floor pass-through under the finish line arch (+Z forward)',
    top_stack: 'Top center crest of the overhead gantry truss for trophies, cameras, or VFX beacons',
    slot_1: 'Left pylon top shoulder mount for sponsor flags or floodlight pods',
    slot_2: 'Right pylon top shoulder mount for sponsor flags or floodlight pods'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_prix_red',
      options: ['grand_prix_red', 'arcade_cobalt', 'midnight_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archSpan: {
      type: 'number',
      group: 'proportion',
      default: 4.4,
      min: 3.6,
      max: 5.4,
      step: 0.2
    },
    hasSideFlags: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStartLights: {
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
      label: 'Grand Prix Finish Arch',
      values: { colorway: 'grand_prix_red', accentColor: '', archSpan: 4.4, hasSideFlags: true, hasStartLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Kart Track Gate',
      values: { colorway: 'arcade_cobalt', accentColor: '', archSpan: 3.6, hasSideFlags: false, hasStartLights: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Championship Super Gantry',
      values: { colorway: 'grand_prix_red', accentColor: '#FFCA3A', archSpan: 5.4, hasSideFlags: true, hasStartLights: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Circuit Neon Gate',
      values: { colorway: 'midnight_neon', accentColor: '#00E5FF', archSpan: 4.6, hasSideFlags: true, hasStartLights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rally Lightbar Arch',
      values: { colorway: 'arcade_cobalt', accentColor: '#FF9E2C', archSpan: 4.8, hasSideFlags: false, hasStartLights: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'racing_tire_barrier',
    'motorsport_podium_stand',
    'trackside_digital_scoreboard',
    'starting_grid_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_prix_red', 'arcade_cobalt', 'midnight_neon'], 'grand_prix_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archSpan = clamp(options.archSpan, 3.6, 5.4, 4.4);
  const hasSideFlags = options.hasSideFlags !== undefined ? Boolean(options.hasSideFlags) : true;
  const hasStartLights = options.hasStartLights !== undefined ? Boolean(options.hasStartLights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, archSpan, hasSideFlags, hasStartLights, nightMode, scale: scaleVal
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
    grand_prix_red: {
      primary: '#C93B4B',
      steel: '#B8C4D0',
      darkMetal: '#343B44',
      concrete: '#828A96',
      rubber: '#2B3038',
      flag: '#D94352',
      glow: '#FFF2C6',
      signal: '#FF3B4E',
      bannerBg: '#1E232B',
      bannerStripe: '#C93B4B'
    },
    arcade_cobalt: {
      primary: '#2F6FD6',
      steel: '#C4D0DC',
      darkMetal: '#2D3542',
      concrete: '#8A929E',
      rubber: '#2A2F37',
      flag: '#3A82F6',
      glow: '#E6F7FF',
      signal: '#FF9E2C',
      bannerBg: '#1A2438',
      bannerStripe: '#2F6FD6'
    },
    midnight_neon: {
      primary: '#353C4A',
      steel: '#94A3B8',
      darkMetal: '#232832',
      concrete: '#69717D',
      rubber: '#22262E',
      flag: '#FF3B6B',
      glow: '#00E5FF',
      signal: '#FF3B6B',
      bannerBg: '#141923',
      bannerStripe: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_prix_red;
  const glowHex = resolveHex(accentColor, pal.glow);
  const signalHex = resolveHex(accentColor, pal.signal);

  const S = scaleVal;
  const halfSpan = archSpan * 0.5 * S;
  const plinthW = 0.62 * S;
  const plinthH = 0.34 * S;
  const plinthD = 0.78 * S;
  const collarH = 0.14 * S;
  const pylonBaseY = plinthH + collarH;
  const pylonH = 2.62 * S;
  const pylonTopY = pylonBaseY + pylonH;
  const pylonHalfD = 0.20 * S;
  const rCol = 0.068 * S;
  const rBrace = 0.028 * S;
  const capitalW = 0.44 * S;
  const capitalH = 0.28 * S;
  const capitalD = 0.60 * S;
  const beamSpan = archSpan * S;
  const bannerW = (archSpan - 0.52) * S;
  const bannerH = 0.86 * S;
  const bannerFrameD = 0.16 * S;
  const beamCenterY = pylonTopY + capitalH * 0.5 + 0.16 * S;
  const beamTopY = beamCenterY + bannerH * 0.5;
  const beamBotY = beamCenterY - bannerH * 0.5;
  const trussHalfD = 0.14 * S;
  const crestW = 1.24 * S;
  const crestH = 0.30 * S;
  const crestTopY = beamTopY + crestH + 0.02 * S;
  const lightBarW = 1.64 * S;
  const lightBarH = 0.24 * S;
  const lightBarD = 0.18 * S;
  const lightBarY = beamBotY - 0.26 * S;
  const rLens = 0.062 * S;
  const rPole = 0.022 * S;
  const rFinial = 0.044 * S;

  const L = strictLayout({
    S, halfSpan, plinthW, plinthH, plinthD, collarH,
    pylonBaseY, pylonH, pylonTopY, pylonHalfD, rCol, rBrace,
    capitalW, capitalH, capitalD, beamSpan, bannerW, bannerH, bannerFrameD,
    beamCenterY, beamTopY, beamBotY, trussHalfD,
    crestW, crestH, crestTopY,
    lightBarW, lightBarH, lightBarD, lightBarY, rLens, rPole, rFinial
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matConcrete = makeMat('mat_banner_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_banner_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPrimary = makeMat('mat_banner_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.08, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_banner_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matDarkMetal = makeMat('mat_banner_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matFlag = makeMat('mat_banner_flag', 'cloth_accent', {
    color: pal.flag, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matGlow = makeMat('mat_banner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSignal = makeMat('mat_banner_signal', 'emissive_core', {
    color: signalHex, roughness: 0.12, metalness: 0.14,
    emissive: signalHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
    dayEmissive: signalHex, dayEmissiveIntensity: 0.34,
    nightEmissive: signalHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const drawBannerFace = (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);

    const checkSize = Math.floor(h * 0.16);
    const cols = Math.ceil(w / checkSize);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F4F7FA' : '#181C22';
        ctx2d.fillRect(c * checkSize, r * checkSize, checkSize, checkSize);
        ctx2d.fillRect(c * checkSize, h - (r + 1) * checkSize, checkSize, checkSize);
      }
    }

    ctx2d.fillStyle = pal.bannerStripe;
    ctx2d.fillRect(0, checkSize * 2, w, Math.floor(h * 0.045));
    ctx2d.fillRect(0, h - checkSize * 2 - Math.floor(h * 0.045), w, Math.floor(h * 0.045));

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = `900 ${Math.floor(h * 0.42)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FINISH', w * 0.5, h * 0.52, w * 0.80);

    ctx2d.fillStyle = pal.bannerStripe;
    for (const sx of [-1, 1]) {
      const cx = w * 0.5 + sx * w * 0.39;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 16, h * 0.36);
      ctx2d.lineTo(cx + 6, h * 0.36);
      ctx2d.lineTo(cx + 16, h * 0.66);
      ctx2d.lineTo(cx - 6, h * 0.66);
      ctx2d.closePath();
      ctx2d.fill();
    }
  };

  const matBannerDecalFront = makeCanvasDecal('mat_banner_decal_front', drawBannerFace, {
    width: 512, height: 192, roughness: 0.34, metalness: 0.06,
    transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF5E0', nightEmissiveIntensity: 0.42
  });
  const matBannerDecalBack = makeCanvasDecal('mat_banner_decal_back', drawBannerFace, {
    width: 512, height: 192, roughness: 0.34, metalness: 0.06,
    transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF5E0', nightEmissiveIntensity: 0.42
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_prix_red;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.signal);
    if (matByName.mat_banner_concrete) matByName.mat_banner_concrete.color.set(p.concrete);
    if (matByName.mat_banner_rubber) matByName.mat_banner_rubber.color.set(p.rubber);
    if (matByName.mat_banner_primary) matByName.mat_banner_primary.color.set(p.primary);
    if (matByName.mat_banner_steel) matByName.mat_banner_steel.color.set(p.steel);
    if (matByName.mat_banner_dark_metal) matByName.mat_banner_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_banner_flag) matByName.mat_banner_flag.color.set(p.flag);
    if (matByName.mat_banner_glow) {
      matByName.mat_banner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_banner_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_banner_glow, gHex, 1.45);
    }
    if (matByName.mat_banner_signal) {
      matByName.mat_banner_signal.color.set(sHex);
      setDayEmissive(matByName.mat_banner_signal, sHex, 0.34);
      setNightEmissive(matByName.mat_banner_signal, sHex, 1.55);
    }
    if (matByName.mat_banner_decal_front) {
      setDayEmissive(matByName.mat_banner_decal_front, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_banner_decal_front, '#FFF5E0', 0.42);
    }
    if (matByName.mat_banner_decal_back) {
      setDayEmissive(matByName.mat_banner_decal_back, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_banner_decal_back, '#FFF5E0', 0.42);
    }
  });

  // --- 1. Twin Weighted Plinths & Truss Pylons ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, { segments: 2, smoothness: smoothVal, taper: 0.88 }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.78, L.collarH + 0.02 * S, L.plinthD * 0.78, 0.022 * S, { segments: 2, smoothness: smoothVal, taper: 0.92 }));
  const bumperGeo = makeRoundedBox(L.plinthW * 0.74, L.plinthH * 0.48, 0.065 * S, 0.018 * S, { segments: 2, smoothness: smoothVal });
  const boltGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, 0.036 * S, 6);
  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, L.pylonHalfD * 2 + 0.22 * S, 0.028 * S, { segments: 2, smoothness: smoothVal }));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capitalW, L.capitalH, L.capitalD, 0.032 * S, { segments: 2, smoothness: smoothVal }));
  const finPts = [
    [0, -0.58 * S],
    [0.24 * S, -0.34 * S],
    [0.26 * S, 0.38 * S],
    [0.08 * S, 0.56 * S],
    [0, 0.56 * S]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.075 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.halfSpan;

    const plinth = markNamedPart(makeMesh(`pylon_plinth_${tag}`, plinthGeo, matConcrete));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = makeMesh(`pylon_collar_${tag}`, collarGeo, matDarkMetal);
    collar.position.set(px, L.plinthH + L.collarH * 0.5 - 0.01 * S, 0);
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`pylon_bumper_${tag}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(px, L.plinthH * 0.48, sz * (L.plinthD * 0.5 - 0.008 * S));
      animGroup.add(bumper);

      for (const bx of [-1, 1]) {
        const bolt = makeMesh(`pylon_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
        bolt.position.set(px + bx * L.plinthW * 0.31, L.plinthH + 0.012 * S, sz * L.plinthD * 0.31);
        animGroup.add(bolt);
      }

      const col = makeStrutBetween(
        `pylon_col_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.pylonBaseY - 0.03 * S, sz * L.pylonHalfD],
        [px, L.pylonTopY + 0.06 * S, sz * L.pylonHalfD],
        L.rCol, matSteel, { radialSeg: lodSeg(10, 6), parent: animGroup }
      );
      if (sz > 0 && sideIdx === 0) markNamedPart(col);
    }

    const braceCount = 4;
    const stepY = (L.pylonH - 0.16 * S) / braceCount;
    for (let bi = 0; bi < braceCount; bi++) {
      const y0 = L.pylonBaseY + 0.08 * S + bi * stepY;
      const y1 = y0 + stepY;
      const zA = (bi % 2 === 0 ? 1 : -1) * L.pylonHalfD;
      const zB = -zA;
      makeStrutBetween(
        `pylon_brace_${tag}_${bi + 1}`,
        [px, y0, zA], [px, y1, zB],
        L.rBrace, matDarkMetal, { embed: 0.025 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
      );
    }

    const sleeve = markNamedPart(makeMesh(`pylon_sleeve_${tag}`, sleeveGeo, matPrimary));
    sleeve.position.set(px, L.pylonBaseY + L.pylonH * 0.46, 0);
    animGroup.add(sleeve);

    const fin = makeMesh(`pylon_winglet_${tag}`, finGeo, matPrimary);
    fin.position.set(px + sx * 0.11 * S, L.pylonBaseY + L.pylonH * 0.66, 0);
    if (sx < 0) fin.rotation.y = Math.PI;
    animGroup.add(fin);

    const capital = markNamedPart(makeMesh(`pylon_capital_${tag}`, capitalGeo, matDarkMetal));
    capital.position.set(px, L.pylonTopY + L.capitalH * 0.5, 0);
    animGroup.add(capital);
  }
  plinthGeo.dispose(); collarGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose();
  sleeveGeo.dispose(); capitalGeo.dispose(); finGeo.dispose();

  // --- 2. Overhead Bridge Truss Spine ---
  for (const [ri, ry] of [L.beamBotY + 0.07 * S, L.beamTopY - 0.07 * S].entries()) {
    for (const sz of [-1, 1]) {
      const rail = makeStrutBetween(
        `gantry_rail_${ri === 0 ? 'bot' : 'top'}_${sz > 0 ? 'f' : 'b'}`,
        [-L.halfSpan + 0.04 * S, ry, sz * L.trussHalfD],
        [L.halfSpan - 0.04 * S, ry, sz * L.trussHalfD],
        0.044 * S, matSteel, { embed: 0.04 * S, radialSeg: lodSeg(10, 6), parent: animGroup }
      );
      if (ri === 1 && sz > 0) markNamedPart(rail);
    }
  }

  const trussBays = 6;
  const bayW = (L.beamSpan - 0.44 * S) / trussBays;
  for (let ti = 0; ti < trussBays; ti++) {
    const x0 = -L.halfSpan + 0.22 * S + ti * bayW;
    const x1 = x0 + bayW;
    const yA = ti % 2 === 0 ? L.beamBotY + 0.07 * S : L.beamTopY - 0.07 * S;
    const yB = ti % 2 === 0 ? L.beamTopY - 0.07 * S : L.beamBotY + 0.07 * S;
    makeStrutBetween(
      `gantry_web_${ti + 1}`,
      [x0, yA, 0], [x1, yB, 0],
      0.024 * S, matDarkMetal, { embed: 0.025 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
    makeStrutBetween(
      `gantry_top_tie_${ti + 1}`,
      [x0, L.beamTopY - 0.07 * S, -L.trussHalfD],
      [x0, L.beamTopY - 0.07 * S, L.trussHalfD],
      0.022 * S, matSteel, { embed: 0.02 * S, radialSeg: lodSeg(6, 6), parent: animGroup }
    );
  }

  // --- 3. Double-Sided Recessed Banner Signboard (Front +Z & Back -Z) ---
  const frameFrontGeo = makeRecessedPanel(L.bannerW, L.bannerH, L.bannerFrameD, 0.068 * S, 0.048 * S, 0.018 * S, { upAxis: '+z' });
  const frameBackGeo = makeRecessedPanel(L.bannerW, L.bannerH, L.bannerFrameD, 0.068 * S, 0.048 * S, 0.018 * S, { upAxis: '-z' });
  const signSlabGeo = makeRoundedBox(L.bannerW - 0.145 * S, L.bannerH - 0.145 * S, 0.026 * S, 0.008 * S, { segments: 1, smoothness: 2.2 });

  const bannerFrameFront = markNamedPart(makeMesh('banner_frame_front', frameFrontGeo, matPrimary));
  bannerFrameFront.position.set(0, L.beamCenterY, L.trussHalfD + L.bannerFrameD * 0.35);
  animGroup.add(bannerFrameFront);

  const bannerFrameBack = markNamedPart(makeMesh('banner_frame_back', frameBackGeo, matPrimary));
  bannerFrameBack.position.set(0, L.beamCenterY, -(L.trussHalfD + L.bannerFrameD * 0.35));
  animGroup.add(bannerFrameBack);

  const signSlabFront = makeMesh('banner_slab_front', signSlabGeo, matDarkMetal);
  signSlabFront.position.set(0, L.beamCenterY, L.trussHalfD + L.bannerFrameD * 0.56);
  animGroup.add(signSlabFront);

  const signSlabBack = makeMesh('banner_slab_back', signSlabGeo, matDarkMetal);
  signSlabBack.position.set(0, L.beamCenterY, -(L.trussHalfD + L.bannerFrameD * 0.56));
  animGroup.add(signSlabBack);

  mountSurfaceDecal('banner_decal_front', signSlabFront, matBannerDecalFront, [L.bannerW - 0.18 * S, L.bannerH - 0.18 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('banner_decal_back', signSlabBack, matBannerDecalBack, [L.bannerW - 0.18 * S, L.bannerH - 0.18 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  frameFrontGeo.dispose(); frameBackGeo.dispose(); signSlabGeo.dispose();

  // --- 4. Top Crest Crown & Twin Overhead Floodlights ---
  const crestPts = [
    [-L.crestW * 0.5, 0],
    [L.crestW * 0.5, 0],
    [L.crestW * 0.36, L.crestH],
    [-L.crestW * 0.36, L.crestH]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.28 * S, 0.020 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2 }));
  const crestMesh = markNamedPart(makeMesh('gantry_top_crest', crestGeo, matDarkMetal));
  crestMesh.position.set(0, L.beamTopY - 0.02 * S, 0);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const crestBarGeo = makeRoundedBox(L.crestW * 0.62, 0.068 * S, 0.305 * S, 0.014 * S, { segments: 1, smoothness: 2.2 });
  const crestBar = makeMesh('gantry_crest_glow_bar', crestBarGeo, matGlow, false);
  crestBar.position.set(0, L.beamTopY + L.crestH * 0.52, 0);
  animGroup.add(crestBar);
  crestBarGeo.dispose();

  const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.16 * S, 0.020 * S, { segments: 2, smoothness: smoothVal }));
  const lampLensGeo = makeRoundedBox(0.19 * S, 0.065 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.0 });
  for (const sx of [-1, 1]) {
    const lx = sx * L.bannerW * 0.32;
    for (const sz of [-1, 1]) {
      const armEnd = [lx, L.beamTopY + 0.18 * S, sz * (L.trussHalfD + 0.38 * S)];
      makeStrutBetween(
        `floodlight_arm_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [lx, L.beamTopY - 0.04 * S, sz * L.trussHalfD],
        armEnd,
        0.020 * S, matSteel, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
      );

      const housing = makeMesh(`floodlight_head_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lampHousingGeo, matDarkMetal);
      housing.position.set(armEnd[0], armEnd[1], armEnd[2]);
      housing.rotation.x = sz * 0.58;
      animGroup.add(housing);

      const lens = makeMesh(`floodlight_lens_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lampLensGeo, matGlow, false);
      lens.position.set(armEnd[0], armEnd[1] - 0.036 * S, armEnd[2] - sz * 0.038 * S);
      lens.rotation.x = sz * 0.58;
      animGroup.add(lens);
    }
  }
  lampHousingGeo.dispose(); lampLensGeo.dispose();

  // --- 5. Optional 5-Pod Start/Finish Lightbar (hasStartLights) ---
  if (hasStartLights) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `lightbar_hanger_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.lightBarW * 0.34, L.beamBotY + 0.04 * S, 0],
        [sx * L.lightBarW * 0.34, L.lightBarY + L.lightBarH * 0.42, 0],
        0.024 * S, matSteel, { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightBarW, L.lightBarH, L.lightBarD, 0.030 * S, { segments: 2, smoothness: smoothVal }));
    const lightBar = markNamedPart(makeMesh('start_lightbar_housing', barGeo, matDarkMetal));
    lightBar.position.set(0, L.lightBarY, 0);
    animGroup.add(lightBar);
    barGeo.dispose();

    const podHoodGeo = makeRoundedBox(0.18 * S, 0.17 * S, 0.08 * S, 0.022 * S, { segments: 1, smoothness: 2.2 });
    const podLensGeo = new THREE.CylinderGeometry(L.rLens, L.rLens, 0.032 * S, lodSeg(12, 8));
    podLensGeo.rotateX(Math.PI * 0.5);

    const podCount = 5;
    const podSpan = L.lightBarW * 0.78;
    for (let pi = 0; pi < podCount; pi++) {
      const px = -podSpan * 0.5 + (pi / (podCount - 1)) * podSpan;
      for (const sz of [-1, 1]) {
        const hood = makeMesh(`signal_hood_${pi + 1}_${sz > 0 ? 'f' : 'b'}`, podHoodGeo, matRubber);
        hood.position.set(px, L.lightBarY + 0.012 * S, sz * (L.lightBarD * 0.5 + 0.014 * S));
        animGroup.add(hood);

        const lens = makeMesh(`signal_lens_${pi + 1}_${sz > 0 ? 'f' : 'b'}`, podLensGeo, matSignal, false);
        lens.position.set(px, L.lightBarY - 0.004 * S, sz * (L.lightBarD * 0.5 + 0.044 * S));
        animGroup.add(lens);
      }
    }
    podHoodGeo.dispose(); podLensGeo.dispose();
  }

  // --- 6. Optional Skinned Fluttering Side Pennants (hasSideFlags) ---
  if (hasSideFlags) {
    const finialGeo = new THREE.SphereGeometry(L.rFinial, 10, 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const basePt = [sx * (L.halfSpan + 0.14 * S), L.pylonTopY + L.capitalH * 0.65, 0];
      const tipPt = [sx * (L.halfSpan + 0.52 * S), L.pylonTopY + L.capitalH + 0.78 * S, 0];

      makeStrutBetween(
        `flag_pole_${tag}`, basePt, tipPt,
        L.rPole, matSteel, { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
      );

      const finial = makeMesh(`flag_finial_${tag}`, finialGeo, matPrimary);
      finial.position.set(tipPt[0], tipPt[1], tipPt[2]);
      animGroup.add(finial);

      const flagPivot = markNamedPart(mountPivotAtLocal(`flag_${tag}_pivot`, animGroup, [
        sx * (L.halfSpan + 0.44 * S),
        L.pylonTopY + L.capitalH + 0.60 * S,
        0
      ], {
        role: 'flag_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-28, 28], z: [-14, 14] },
        idleMotion: { swayAmpDeg: 10, swayHz: 1.4 }
      }));

      const flagGeo = makeSubdividedSheet(0.68 * S, 0.36 * S, 0.010 * S, {
        segX: 8, segY: 4,
        topWidthRatio: 1.0, bottomWidthRatio: 0.72,
        curveZ: 0.055 * S, pleatAmp: 0.022 * S, pleatCount: 2.5,
        centered: false
      });
      flagGeo.rotateZ(sx > 0 ? -0.18 : Math.PI + 0.18);
      if (sx < 0) flagGeo.rotateX(Math.PI);

      const flagRig = bindAutoSkinByAxis(`flag_${tag}_cloth`, flagGeo, matFlag, {
        boneCount: 3,
        bonePrefix: `flag_${tag}`,
        axis: 'x',
        invert: sx < 0,
        pinRoot: true,
        parent: flagPivot,
        shadow: true
      });
      flagRig.mesh.receiveShadow = false;
      flagGeo.dispose();
    }
    finialGeo.dispose();
  }

  // --- 7. Sockets & Drive-Through Analytical Colliders ---
  addSocket('front_entry', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crestTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfSpan, L.pylonTopY + L.capitalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.halfSpan, L.pylonTopY + L.capitalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  const pylonColH = L.pylonTopY + L.capitalH;
  addCollider({
    name: 'col_pylon_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, pylonColH * 0.5, 0],
    halfExtents: [L.plinthW * 0.52, pylonColH * 0.5, L.plinthD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_pylon_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, pylonColH * 0.5, 0],
    halfExtents: [L.plinthW * 0.52, pylonColH * 0.5, L.plinthD * 0.52],
    layer: 'prop'
  });
  const overheadBotY = hasStartLights ? (L.lightBarY - L.lightBarH * 0.5) : L.beamBotY;
  const overheadH = L.crestTopY - overheadBotY;
  addCollider({
    name: 'col_overhead_gantry',
    type: 'box',
    parentNode: animGroup,
    center: [0, overheadBotY + overheadH * 0.5, 0],
    halfExtents: [L.halfSpan + L.capitalW * 0.5, overheadH * 0.5, L.trussHalfD + L.bannerFrameD * 0.8],
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}