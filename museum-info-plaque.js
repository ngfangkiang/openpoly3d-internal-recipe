// Asset: museum_info_plaque | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Blueprint: Wainscoted museum plinth + angled brass-framed interpretive plaque + optional reading lamp & audio guide

export const meta = {
  id: 'museum_info_plaque',
  name: 'Museum Info Plaque',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'readable_signage', 'illuminated_display', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'plaque', 'lectern', 'exhibit', 'signage', 'curator', 'royal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Visitor standing point in front of the interpretive plaque',
    top_stack: 'Small brochure or curator card resting point on the lower plaque lip'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'gallery_marble', 'obsidian_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasReadingLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAudioGuide: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Curator Stand',
      values: { colorway: 'royal_mahogany', accentColor: '', plaqueWidth: 0.62, hasReadingLamp: true, hasAudioGuide: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marble Lectern',
      values: { colorway: 'gallery_marble', accentColor: '', plaqueWidth: 0.48, hasReadingLamp: false, hasAudioGuide: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Exhibit Interpretive Stand',
      values: { colorway: 'royal_mahogany', accentColor: '', plaqueWidth: 0.80, hasReadingLamp: true, hasAudioGuide: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'After-Hours Illuminated Plaque',
      values: { colorway: 'obsidian_modern', accentColor: '#FF9E2C', plaqueWidth: 0.66, hasReadingLamp: true, hasAudioGuide: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Gallery Lighted Stand',
      values: { colorway: 'gallery_marble', accentColor: '#00E5FF', plaqueWidth: 0.72, hasReadingLamp: true, hasAudioGuide: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_display_vitrine',
    'gallery_velvet_stanchion',
    'museum_gallery_bench',
    'illuminated_art_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'gallery_marble', 'obsidian_modern'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueWidth = clamp(options.plaqueWidth, 0.48, 0.82, 0.62);
  const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
  const hasAudioGuide = options.hasAudioGuide !== undefined ? Boolean(options.hasAudioGuide) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plaqueWidth, hasReadingLamp, hasAudioGuide, nightMode, scaleVal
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
    royal_mahogany:  { wood: '#6B3B24', stone: '#D8CFC2', brass: '#D4A24C', darkMetal: '#363C45', velvet: '#7A2332', glow: '#FFAD42' },
    gallery_marble:  { wood: '#C9C2B6', stone: '#E6E1D8', brass: '#C89E52', darkMetal: '#48505C', velvet: '#2C4969', glow: '#FFF0B8' },
    obsidian_modern: { wood: '#323842', stone: '#49505C', brass: '#B8C4D0', darkMetal: '#23272E', velvet: '#2B5B50', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pW = plaqueWidth * S;
  const pH = Math.max(0.36 * S, pW * 0.66);
  const footH = 0.022 * S;
  const plinthW = Math.max(0.44 * S, pW * 0.72);
  const plinthD = 0.40 * S;
  const plinthH = 0.078 * S;
  const revealH = 0.018 * S;
  const upperTierH = 0.056 * S;
  const colW = Math.max(0.24 * S, pW * 0.42);
  const colD = 0.20 * S;
  const colH = 0.76 * S;
  const capH = 0.052 * S;
  const plinthTopY = footH + plinthH + revealH + upperTierH - 0.010 * S;
  const colTopY = plinthTopY + colH - 0.016 * S;
  const headCenterY = colTopY + capH + 0.072 * S;
  const headCenterZ = 0.024 * S;
  const tiltRad = 0.90;
  const boardD = 0.034 * S;
  const frameD = 0.026 * S;
  const frameBorder = 0.036 * S;
  const frameRecess = 0.014 * S;
  const innerW = pW - frameBorder * 1.85;
  const innerH = pH - frameBorder * 1.85;
  const audioY = plinthTopY + colH * 0.64;

  const L = strictLayout({
    S, pW, pH, footH, plinthW, plinthD, plinthH, revealH, upperTierH,
    colW, colD, colH, capH, plinthTopY, colTopY, headCenterY, headCenterZ,
    tiltRad, boardD, frameD, frameBorder, frameRecess, innerW, innerH, audioY,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matWood = makeMat('mat_plaque_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matStone = makeMat('mat_plaque_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_plaque_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_plaque_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_plaque_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_plaque_glass', 'glass_clear', {
    color: '#CFE8F7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matGlow = makeMat('mat_plaque_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_museum_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6EFE0';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#B88936';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#6B4E23';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#7A2332';
    ctx2d.fillRect(36, 36, 178, 30);
    ctx2d.fillStyle = '#F6EFE0';
    ctx2d.font = 'bold 15px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('GALLERY IV · NO. 042', 46, 56, 158);

    ctx2d.fillStyle = '#241C16';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('CELESTIAL ASTROLABE', 36, 108, w - 165);

    ctx2d.fillStyle = '#6E532E';
    ctx2d.font = 'italic 17px Georgia, serif';
    ctx2d.fillText('c. 1420  |  Gilded Brass & Lapis Lazuli', 36, 136, w - 165);

    ctx2d.strokeStyle = '#C9A255';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(36, 152);
    ctx2d.lineTo(w - 140, 152);
    ctx2d.stroke();

    ctx2d.fillStyle = '#383029';
    ctx2d.font = '15px Georgia, serif';
    ctx2d.fillText('Precision navigational instrument crafted for', 36, 184, w - 165);
    ctx2d.fillText('maritime astronomy and seasonal star charts.', 36, 208, w - 165);
    ctx2d.fillText('Engraved equatorial rings track solar altitude', 36, 232, w - 165);
    ctx2d.fillText('across twelve calibrated zodiacal houses.', 36, 256, w - 165);

    ctx2d.fillStyle = '#5A4A3A';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('AUDIO GUIDE #42  ·  PLEASE DO NOT TOUCH', 36, h - 44, w - 170);

    const cx = w - 82;
    const cy = 96;
    ctx2d.strokeStyle = '#B88936';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 36, cy);
    ctx2d.lineTo(cx + 36, cy);
    ctx2d.moveTo(cx, cy - 36);
    ctx2d.lineTo(cx, cy + 36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2C4969';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();

    const qrX = w - 116;
    const qrY = h - 116;
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(qrX, qrY, 72, 72);
    ctx2d.strokeStyle = '#383029';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(qrX, qrY, 72, 72);
    ctx2d.fillStyle = '#241C16';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if ((r + c * 2) % 2 === 0 || (r < 2 && c < 2) || (r < 2 && c > 2) || (r > 2 && c < 2)) {
          ctx2d.fillRect(qrX + 8 + c * 11, qrY + 8 + r * 11, 8, 8);
        }
      }
    }
  }, { width: 512, height: 340, roughness: 0.34, metalness: 0.06, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plaque_wood) matByName.mat_plaque_wood.color.set(p.wood);
    if (matByName.mat_plaque_stone) matByName.mat_plaque_stone.color.set(p.stone);
    if (matByName.mat_plaque_brass) matByName.mat_plaque_brass.color.set(p.brass);
    if (matByName.mat_plaque_dark_metal) matByName.mat_plaque_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_plaque_velvet) matByName.mat_plaque_velvet.color.set(p.velvet);
    if (matByName.mat_plaque_glow) {
      matByName.mat_plaque_glow.color.set(g);
      setDayEmissive(matByName.mat_plaque_glow, g, 0.22);
      setNightEmissive(matByName.mat_plaque_glow, g, 1.45);
    }
  });

  // 1. Stepped Plinth & Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.008 * S],
    [0.022 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${fTag}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), 0, sz * (L.plinthD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.smoothness, 0.94));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthGeo, matStone));
  plinthBase.position.set(0, L.footH + L.plinthH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthBase);
  plinthGeo.dispose();

  const revealGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.044 * S, L.revealH, L.plinthD - 0.044 * S, 0.006 * S, 1, 2.6));
  const plinthReveal = makeMesh('plinth_brass_reveal', revealGeo, matBrass);
  plinthReveal.position.set(0, L.footH + L.plinthH + L.revealH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthReveal);
  revealGeo.dispose();

  const upperTierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.088 * S, L.upperTierH, L.plinthD - 0.088 * S, 0.012 * S, 2, L.smoothness, 0.92));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper_tier', upperTierGeo, matWood));
  plinthUpper.position.set(0, L.footH + L.plinthH + L.revealH + L.upperTierH * 0.5 - 0.010 * S, 0);
  animGroup.add(plinthUpper);
  upperTierGeo.dispose();

  // 2. Tapered Wainscoted Pedestal Column, Fluted Pilasters & Rear Service Detail
  const colGeo = makeRoundedBox(L.colW, L.colH, L.colD, 0.018 * S, 2, L.smoothness, 0.92);
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matWood));
  colMesh.position.set(0, L.plinthTopY + L.colH * 0.5 - 0.014 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const panelW = L.colW * 0.66;
  const panelH = L.colH * 0.72;
  const panelD = 0.022 * S;
  const panelRecess = 0.010 * S;
  const frontWainscotGeo = makeRecessedPanel(panelW, panelH, panelD, 0.020 * S, panelRecess, 0.006 * S, { upAxis: '+z' });
  const frontWainscot = markNamedPart(makeMesh('pedestal_front_wainscot', frontWainscotGeo, matWood));
  frontWainscot.position.set(0, L.plinthTopY + L.colH * 0.5 - 0.014 * S, L.colD * 0.5 + 0.005 * S);
  animGroup.add(frontWainscot);

  const frontInlayGeo = makeRoundedBox(panelW - 0.052 * S, panelH - 0.052 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const frontInlay = makeMesh('pedestal_front_velvet_inlay', frontInlayGeo, matVelvet);
  frontInlay.position.set(0, L.plinthTopY + L.colH * 0.5 - 0.014 * S, L.colD * 0.5 + 0.008 * S);
  animGroup.add(frontInlay);
  frontInlayGeo.dispose();

  const rearPanel = markNamedPart(makeMesh('pedestal_rear_service_panel', frontWainscotGeo, matWood));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.plinthTopY + L.colH * 0.5 - 0.014 * S, -(L.colD * 0.5 + 0.005 * S));
  animGroup.add(rearPanel);
  frontWainscotGeo.dispose();

  const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.colH * 0.86, 0.022 * S, 0.008 * S, 1, 2.6));
  const rearConduit = makeMesh('pedestal_rear_conduit', conduitGeo, matDarkMetal);
  rearConduit.position.set(0, L.plinthTopY + L.colH * 0.45, -(L.colD * 0.5 + 0.018 * S));
  animGroup.add(rearConduit);
  conduitGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.030 * S, 0.004 * S, 1, 2.8));
  for (const [cIdx, cyFrac] of [[1, 0.25], [2, 0.68]]) {
    const clampMesh = makeMesh(`pedestal_rear_clamp_${cIdx}`, clampGeo, matBrass);
    clampMesh.position.set(0, L.plinthTopY + L.colH * cyFrac, -(L.colD * 0.5 + 0.018 * S));
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  const pilasterGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.032 * S],
    [0.017 * S, 0.048 * S],
    [0.016 * S, L.colH - 0.068 * S],
    [0.025 * S, L.colH - 0.044 * S],
    [0.025 * S, L.colH - 0.012 * S],
    [0, L.colH - 0.012 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const pil = markNamedPart(makeMesh(`pedestal_pilaster_${sgn > 0 ? 'l' : 'r'}`, pilasterGeo, matBrass));
    pil.position.set(sgn * (L.colW * 0.5 + 0.010 * S), L.plinthTopY - 0.010 * S, 0);
    animGroup.add(pil);
  }
  pilasterGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.068 * S, L.capH, L.colD + 0.052 * S, 0.012 * S, 2, L.smoothness, 1.06));
  const capMesh = markNamedPart(makeMesh('pedestal_capital', capGeo, matStone));
  capMesh.position.set(0, L.colTopY + L.capH * 0.5 - 0.012 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 0.62, 0.105 * S, 0.105 * S, 0.014 * S, 2, 2.5));
  const yokeMesh = markNamedPart(makeMesh('lectern_yoke_cradle', yokeGeo, matDarkMetal));
  yokeMesh.position.set(0, L.colTopY + L.capH + 0.022 * S, L.headCenterZ * 0.5);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  // 3. Angled Brass-Framed Museum Info Plaque Head
  const plaqueHeadGroup = makeGroup('plaque_head_group');
  plaqueHeadGroup.position.set(0, L.headCenterY, L.headCenterZ);
  plaqueHeadGroup.rotation.x = -L.tiltRad;
  animGroup.add(plaqueHeadGroup);

  const backingGeo = makeRoundedBox(L.pW + 0.016 * S, L.pH + 0.016 * S, L.boardD, 0.014 * S, 2, L.smoothness);
  const backingMesh = markNamedPart(makeMesh('plaque_backing_board', backingGeo, matWood));
  backingMesh.position.set(0, 0, 0);
  plaqueHeadGroup.add(backingMesh);
  backingGeo.dispose();

  const rearBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW * 0.72, L.pH * 0.44, 0.028 * S, 0.008 * S, 1, 2.6));
  const rearBrace = makeMesh('plaque_rear_brace', rearBraceGeo, matDarkMetal);
  rearBrace.position.set(0, -0.010 * S, -(L.boardD * 0.5 + 0.008 * S));
  plaqueHeadGroup.add(rearBrace);
  rearBraceGeo.dispose();

  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.pW + 0.026 * S, L.pH + 0.026 * S, L.frameD,
    L.frameBorder, L.frameRecess, 0.008 * S, { upAxis: '+z' }
  ));
  const frameZ = L.boardD * 0.5 + L.frameD * 0.5 - 0.004 * S;
  const frameMesh = markNamedPart(makeMesh('plaque_brass_frame', frameGeo, matBrass));
  frameMesh.position.set(0, 0, frameZ);
  plaqueHeadGroup.add(frameMesh);
  frameGeo.dispose();

  const recessFloorZ = frameZ + L.frameD * 0.5 - L.frameRecess;
  const plateThick = 0.008 * S;
  const plateGeo = makeRoundedBox(L.innerW, L.innerH, plateThick, 0.003 * S, 1, 2.4);
  const plateMesh = markNamedPart(makeMesh('plaque_plate_inset', plateGeo, matStone));
  plateMesh.position.set(0, 0, recessFloorZ + plateThick * 0.5 + 0.0015 * S);
  plaqueHeadGroup.add(plateMesh);
  plateGeo.dispose();

  mountSurfaceDecal('plaque_info_face', plateMesh, matPlaqueDecal, [L.innerW - 0.006 * S, L.innerH - 0.006 * S], {
    face: '+z',
    surfaceOffset: 0.0032 * S,
    parent: plaqueHeadGroup
  });

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pW + 0.036 * S, 0.024 * S, 0.046 * S, 0.007 * S, 2, 2.6));
  const bottomLip = markNamedPart(makeMesh('plaque_bottom_lip', lipGeo, matBrass));
  bottomLip.position.set(0, -(L.pH * 0.5 + 0.012 * S), L.boardD * 0.5 + 0.018 * S);
  plaqueHeadGroup.add(bottomLip);
  lipGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const catalogTag = makeMesh('plaque_catalog_tag', tagGeo, matDarkMetal);
  catalogTag.position.set(0, -(L.pH * 0.5 + 0.012 * S), L.boardD * 0.5 + 0.042 * S);
  plaqueHeadGroup.add(catalogTag);
  tagGeo.dispose();

  const rRosette = 0.011 * S;
  const rosetteGeo = new THREE.SphereGeometry(rRosette, 8, 6);
  const frameFrontZ = frameZ + L.frameD * 0.5 + 0.002 * S;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rTag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const ros = makeMesh(`plaque_rosette_${rTag}`, rosetteGeo, matBrass);
      ros.position.set(sx * (L.pW * 0.5 - 0.006 * S), sy * (L.pH * 0.5 - 0.006 * S), frameFrontZ);
      plaqueHeadGroup.add(ros);
    }
  }
  rosetteGeo.dispose();

  // 4. Optional Overhead Brass Reading Lamp
  if (hasReadingLamp) {
    const lampBossGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.024 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 10);
    const lampBoss = makeMesh('lamp_mount_boss', lampBossGeo, matBrass);
    lampBoss.rotation.x = Math.PI * 0.5;
    lampBoss.position.set(0, L.pH * 0.5 - 0.004 * S, L.boardD * 0.5 + 0.006 * S);
    plaqueHeadGroup.add(lampBoss);
    lampBossGeo.dispose();

    const armPts = [
      [0, L.pH * 0.5 - 0.004 * S, L.boardD * 0.5 + 0.012 * S],
      [0, L.pH * 0.5 + 0.055 * S, L.boardD * 0.5 + 0.055 * S],
      [0, L.pH * 0.5 + 0.072 * S, L.boardD * 0.5 + 0.135 * S],
      [0, L.pH * 0.5 + 0.025 * S, L.boardD * 0.5 + 0.185 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 14, 8, { capEnds: true });
    const lampArm = markNamedPart(makeMesh('lamp_gooseneck_arm', armGeo, matBrass));
    plaqueHeadGroup.add(lampArm);
    armGeo.dispose();

    const cowlW = Math.min(L.pW * 0.52, 0.34 * S);
    const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(cowlW, 0.036 * S, 0.052 * S, 0.012 * S, 2, 2.5));
    const lampCowl = markNamedPart(makeMesh('lamp_shade_cowl', cowlGeo, matBrass));
    lampCowl.position.set(0, L.pH * 0.5 + 0.018 * S, L.boardD * 0.5 + 0.188 * S);
    lampCowl.rotation.x = 0.28;
    plaqueHeadGroup.add(lampCowl);
    cowlGeo.dispose();

    const ledGeo = makeRoundedBox(cowlW - 0.032 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4);
    const ledBar = makeMesh('lamp_led_strip', ledGeo, matGlow, false);
    ledBar.position.set(0, L.pH * 0.5 + 0.001 * S, L.boardD * 0.5 + 0.184 * S);
    ledBar.rotation.x = 0.28;
    plaqueHeadGroup.add(ledBar);
    ledGeo.dispose();

    const lensGeo = makeRoundedBox(cowlW - 0.026 * S, 0.008 * S, 0.030 * S, 0.003 * S, 1, 2.4);
    const lampLens = makeMesh('lamp_diffuser_lens', lensGeo, matGlass, false);
    lampLens.position.set(0, L.pH * 0.5 - 0.006 * S, L.boardD * 0.5 + 0.182 * S);
    lampLens.rotation.x = 0.28;
    plaqueHeadGroup.add(lampLens);
    lensGeo.dispose();
  }

  // 5. Optional Asymmetric Side Audio-Guide Handset Module (+X Side)
  if (hasAudioGuide) {
    const modX = L.colW * 0.5 + 0.072 * S;
    makeStrutBetween(
      'audio_bracket_strut_top',
      [L.colW * 0.5 - 0.015 * S, L.audioY + 0.036 * S, 0.015 * S],
      [modX - 0.015 * S, L.audioY + 0.036 * S, 0.015 * S],
      0.011 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween(
      'audio_bracket_strut_bot',
      [L.colW * 0.5 - 0.015 * S, L.audioY - 0.036 * S, 0.015 * S],
      [modX - 0.015 * S, L.audioY - 0.036 * S, 0.015 * S],
      0.011 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
    );

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.145 * S, 0.072 * S, 0.012 * S, 2, 2.5));
    const cradleMesh = markNamedPart(makeMesh('audio_guide_cradle', cradleGeo, matDarkMetal));
    cradleMesh.position.set(modX, L.audioY, 0.015 * S);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const handsetPts = [
      [modX + 0.036 * S, L.audioY + 0.072 * S, 0.022 * S],
      [modX + 0.048 * S, L.audioY + 0.025 * S, 0.022 * S],
      [modX + 0.048 * S, L.audioY - 0.025 * S, 0.022 * S],
      [modX + 0.036 * S, L.audioY - 0.072 * S, 0.022 * S]
    ];
    const handsetGeo = makeTaperedTube(handsetPts, [0.016 * S, 0.013 * S, 0.013 * S, 0.016 * S], 12, 8, { capEnds: true });
    const handsetMesh = markNamedPart(makeMesh('audio_guide_handset', handsetGeo, matWood));
    animGroup.add(handsetMesh);
    handsetGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.022 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 10);
    for (const [cName, cyOff] of [['ear', 0.072 * S], ['mouth', -0.072 * S]]) {
      const cup = makeMesh(`audio_handset_${cName}_cup`, cupGeo, matBrass);
      cup.rotation.z = Math.PI * 0.5;
      cup.position.set(modX + 0.038 * S, L.audioY + cyOff, 0.022 * S);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const rBtn = 0.013 * S;
    const playBtn = makeMesh('audio_play_indicator', new THREE.SphereGeometry(rBtn, 8, 6), matGlow, false);
    playBtn.position.set(modX, L.audioY + 0.032 * S, 0.052 * S);
    animGroup.add(playBtn);

    const btnLens = makeMesh('audio_indicator_dome', new THREE.SphereGeometry(rBtn + 0.004 * S, 8, 6), matGlass, false);
    btnLens.position.set(modX, L.audioY + 0.032 * S, 0.052 * S);
    animGroup.add(btnLens);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.35 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', plaqueHeadGroup, [0, -(L.pH * 0.5), L.boardD * 0.5 + 0.024 * S], [L.tiltRad, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_museum_plaque_main',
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