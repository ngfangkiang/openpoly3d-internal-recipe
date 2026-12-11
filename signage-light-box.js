// Asset: signage_light_box | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding Illuminated Signage Light Box with dual recessed backlit displays,
// optional weather canopy + spotlights, asymmetric flyer rack, and day/night LED glow.

export const meta = {
  id: 'signage_light_box',
  name: 'Illuminated Signage Light Box',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['signage', 'lightbox', 'billboard', 'street', 'urban', 'lamp', 'display'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of cabinet or canopy for mounting antennas, mascots, or beacons',
    slot_1: 'Front plinth ledge for placing small planters, cones, or promo props',
    wall_mount: 'Rear cabinet center for attaching auxiliary sign brackets or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urban_aluminum',
      options: ['urban_aluminum', 'cafe_brass', 'cyber_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    hasCanopyAndSpotlights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideFlyerRack: {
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
      label: 'Urban Aluminum Light Box',
      values: {
        colorway: 'urban_aluminum',
        accentColor: '',
        boxWidth: 1.20,
        hasCanopyAndSpotlights: true,
        hasSideFlyerRack: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Cafe Menu Stand',
      values: {
        colorway: 'cafe_brass',
        accentColor: '',
        boxWidth: 0.95,
        hasCanopyAndSpotlights: false,
        hasSideFlyerRack: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Plaza Directory',
      values: {
        colorway: 'urban_aluminum',
        accentColor: '#FF9E2C',
        boxWidth: 1.55,
        hasCanopyAndSpotlights: true,
        hasSideFlyerRack: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Cyber Night Beacon Box',
      values: {
        colorway: 'cyber_magenta',
        accentColor: '#00E5FF',
        boxWidth: 1.25,
        hasCanopyAndSpotlights: true,
        hasSideFlyerRack: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Brass Gallery Sign',
      values: {
        colorway: 'cafe_brass',
        accentColor: '#FF9E2C',
        boxWidth: 1.35,
        hasCanopyAndSpotlights: true,
        hasSideFlyerRack: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'street_neon_signboard',
    'wooden_a_frame_menu_board',
    'modern_bus_stop_totem',
    'vintage_wall_marquee_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urban_aluminum', 'cafe_brass', 'cyber_magenta'], 'urban_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.95, 1.55, 1.20);
  const hasCanopyAndSpotlights = options.hasCanopyAndSpotlights !== undefined ? Boolean(options.hasCanopyAndSpotlights) : true;
  const hasSideFlyerRack = options.hasSideFlyerRack !== undefined ? Boolean(options.hasSideFlyerRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    boxWidth,
    hasCanopyAndSpotlights,
    hasSideFlyerRack,
    nightMode,
    scale: scaleVal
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
    urban_aluminum: {
      frame: '#B8C4D0',
      plinth: '#3A414A',
      trim: '#2F6FD6',
      hardware: '#D6DEE8',
      inlay: '#6B7482',
      glow: '#00E5FF',
      posterBg: '#FFF6E5',
      posterInk: '#253244',
      posterBadge: '#2F6FD6'
    },
    cafe_brass: {
      frame: '#3A414A',
      plinth: '#2E333B',
      trim: '#D4A24C',
      hardware: '#E0B25A',
      inlay: '#9C6B3F',
      glow: '#FF9E2C',
      posterBg: '#FFF6E5',
      posterInk: '#4A2E1B',
      posterBadge: '#C93B4B'
    },
    cyber_magenta: {
      frame: '#2E333B',
      plinth: '#20242B',
      trim: '#FF3B6B',
      hardware: '#B8C4D0',
      inlay: '#525964',
      glow: '#FF3B6B',
      posterBg: '#162238',
      posterInk: '#EEF5FB',
      posterBadge: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.urban_aluminum;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const plinthW = (boxWidth + 0.36) * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.54 * S;
  const collarH = 0.075 * S;
  const boxW = boxWidth * S;
  const boxH = 1.62 * S;
  const boxD = 0.22 * S;
  const legClearY = plinthH + collarH + 0.34 * S;
  const boxCenterY = legClearY + boxH * 0.5;
  const boxTopY = legClearY + boxH;
  const postX = (boxWidth * 0.5 + 0.088) * S;
  const postBaseY = plinthH + collarH - 0.018 * S;
  const postH = boxTopY - postBaseY + 0.055 * S;
  const rPost = 0.044 * S;
  const rBolt = 0.022 * S;
  const rLamp = 0.052 * S;
  const rConduit = 0.014 * S;
  const bezelW = boxW - 0.072 * S;
  const bezelH = boxH - 0.072 * S;
  const bezelD = 0.052 * S;
  const bezelBorder = 0.056 * S;
  const bezelRecess = 0.030 * S;
  const canopyH = 0.16 * S;

  const L = strictLayout({
    S, smooth, plinthW, plinthH, plinthD, collarH,
    boxW, boxH, boxD, legClearY, boxCenterY, boxTopY,
    postX, postBaseY, postH, rPost, rBolt, rLamp, rConduit,
    bezelW, bezelH, bezelD, bezelBorder, bezelRecess, canopyH
  });

  const matPlinth = makeMat('mat_lightbox_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_lightbox_frame', 'primary_surface', {
    color: pal.frame,
    roughness: 0.42,
    metalness: 0.12,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_lightbox_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.24
  });
  const matHardware = makeMat('mat_lightbox_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matInlay = makeMat('mat_lightbox_inlay', 'wood_natural', {
    color: pal.inlay,
    roughness: 0.72,
    metalness: 0.03
  });
  const matGlass = makeMat('mat_lightbox_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    renderOrder: 6
  });
  const matGlow = makeMat('mat_lightbox_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBrochure = makeMat('mat_lightbox_brochure', 'cloth_accent', {
    color: '#FFF6E5',
    roughness: 0.78,
    metalness: 0.02
  });

  const drawPosterArt = (ctx2d, w, h, isFront) => {
    ctx2d.fillStyle = pal.posterBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.posterBadge;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    ctx2d.fillStyle = pal.posterBadge;
    ctx2d.fillRect(46, 48, w - 92, 92);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(isFront ? 'OPEN · PLAZA' : 'DIRECTORY', w * 0.5, 96, w - 120);

    const cx = w * 0.5;
    const cy = h * 0.49;
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 86, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.posterBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.posterInk;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 22, cy + 18);
    ctx2d.lineTo(cx, cy - 28);
    ctx2d.lineTo(cx + 22, cy + 18);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = pal.posterInk;
    ctx2d.fillRect(58, h * 0.71, w - 116, 12);
    ctx2d.fillRect(96, h * 0.76, w - 192, 10);

    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText(isFront ? 'LEVEL 01 · DIGITAL HUB' : 'INFO & WAYFINDING', w * 0.5, h * 0.85, w - 120);
  };

  const matPosterFront = makeCanvasDecal('mat_lightbox_poster_f', (ctx2d, w, h) => drawPosterArt(ctx2d, w, h, true), {
    width: 512,
    height: 512,
    transparent: false,
    roughness: 0.28,
    metalness: 0.04,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.15
  });

  const matPosterBack = makeCanvasDecal('mat_lightbox_poster_b', (ctx2d, w, h) => drawPosterArt(ctx2d, w, h, false), {
    width: 512,
    height: 512,
    transparent: false,
    roughness: 0.28,
    metalness: 0.04,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urban_aluminum;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lightbox_plinth) matByName.mat_lightbox_plinth.color.set(p.plinth);
    if (matByName.mat_lightbox_frame) matByName.mat_lightbox_frame.color.set(p.frame);
    if (matByName.mat_lightbox_trim) matByName.mat_lightbox_trim.color.set(p.trim);
    if (matByName.mat_lightbox_hardware) matByName.mat_lightbox_hardware.color.set(p.hardware);
    if (matByName.mat_lightbox_inlay) matByName.mat_lightbox_inlay.color.set(p.inlay);
    if (matByName.mat_lightbox_glow) {
      matByName.mat_lightbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lightbox_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_lightbox_glow, gHex, 1.45);
    }
    if (matByName.mat_lightbox_poster_f) {
      setDayEmissive(matByName.mat_lightbox_poster_f, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_lightbox_poster_f, '#FFFFFF', 1.15);
    }
    if (matByName.mat_lightbox_poster_b) {
      setDayEmissive(matByName.mat_lightbox_poster_b, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_lightbox_poster_b, '#FFFFFF', 1.15);
    }
  });

  // 1. Weighted Stepped Plinth + Corner Anchor Bolts + Kick Plates
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.032 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 }
  ));
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW - 0.11 * S, L.collarH, L.plinthD - 0.13 * S, 0.020 * S, { segments: 2, smoothness: L.smooth, taper: 0.96 }
  ));
  const collarMesh = markNamedPart(makeMesh('plinth_collar', collarGeo, matInlay));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW - 0.24 * S, 0.056 * S, 0.022 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }
  ));
  for (const [kTag, kz] of [['f', L.plinthD * 0.5 + 0.004 * S], ['b', -(L.plinthD * 0.5 + 0.004 * S)]]) {
    const kick = makeMesh(`plinth_kick_${kTag}`, kickGeo, matTrim);
    kick.position.set(0, L.plinthH * 0.48, kz);
    animGroup.add(kick);
  }
  kickGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBolt * 1.45, 0],
    [L.rBolt * 1.45, 0.012 * S],
    [L.rBolt * 0.95, 0.015 * S],
    [L.rBolt * 0.95, 0.034 * S],
    [L.rBolt * 0.55, 0.042 * S],
    [0, 0.042 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.095 * S), L.plinthH - 0.008 * S, sz * (L.plinthD * 0.5 - 0.095 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Twin Sculpted Side Stanchions + Clamps + Lower Crossbar + Conduit
  const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.65, 0],
    [L.rPost * 1.65, 0.036 * S],
    [L.rPost * 1.25, 0.068 * S],
    [L.rPost, 0.090 * S],
    [L.rPost, L.postH - 0.060 * S],
    [L.rPost * 1.28, L.postH - 0.042 * S],
    [L.rPost * 1.28, L.postH - 0.018 * S],
    [L.rPost * 0.72, L.postH],
    [0, L.postH]
  ], 14));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.13 * S, 0.076 * S, 0.11 * S, 0.016 * S, { segments: 2, smoothness: L.smooth }
  ));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const post = markNamedPart(makeMesh(`stanchion_${sideTag}`, postGeo, matHardware));
    post.position.set(sx * L.postX, L.postBaseY, 0);
    animGroup.add(post);

    for (const [cTag, cy] of [['bot', L.legClearY + 0.24 * S], ['top', L.boxTopY - 0.24 * S]]) {
      const clampMesh = makeMesh(`stanchion_clamp_${sideTag}_${cTag}`, clampGeo, matTrim);
      clampMesh.position.set(sx * (L.boxW * 0.5 + 0.042 * S), cy, 0);
      animGroup.add(clampMesh);
    }
  }
  postGeo.dispose();
  clampGeo.dispose();

  const crossY = L.plinthH + L.collarH + 0.15 * S;
  const crossBar = markNamedPart(makeStrutBetween(
    'lower_crossbar',
    [-L.postX, crossY, 0],
    [L.postX, crossY, 0],
    [0.024 * S, 0.024 * S],
    matPlinth,
    { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
  ));
  crossBar.userData.partRole = 'structural_tie';

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.16 * S, 0.12 * S, 0.11 * S, 0.018 * S, { segments: 2, smoothness: L.smooth }
  ));
  const jBox = markNamedPart(makeMesh('power_junction_box', jBoxGeo, matPlinth));
  jBox.position.set(-L.boxW * 0.18, crossY, 0);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.boxW * 0.18, crossY + 0.04 * S, -0.02 * S],
    [-L.boxW * 0.18, crossY + 0.11 * S, -0.04 * S],
    [-L.boxW * 0.11, L.legClearY - 0.05 * S, -0.03 * S],
    [-L.boxW * 0.08, L.legClearY + 0.02 * S, 0]
  ], L.rConduit, 12, 8);
  const conduitMesh = makeMesh('power_conduit', conduitGeo, matHardware);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 3. Main Light Box Cabinet + Recessed Dual Bezels + Backlit Posters + Clear Glass
  const cabinetGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boxW, L.boxH, L.boxD, 0.028 * S, { segments: 2, smoothness: L.smooth }
  ));
  const cabinetMesh = markNamedPart(makeMesh('cabinet_body', cabinetGeo, matFrame));
  cabinetMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boxW + 0.034 * S, 0.054 * S, L.boxD + 0.028 * S, 0.014 * S, { segments: 2, smoothness: L.smooth }
  ));
  const capTop = markNamedPart(makeMesh('cabinet_cap_top', capRailGeo, matTrim));
  capTop.position.set(0, L.boxTopY + 0.010 * S, 0);
  animGroup.add(capTop);

  const capBot = markNamedPart(makeMesh('cabinet_cap_bot', capRailGeo, matTrim));
  capBot.position.set(0, L.legClearY - 0.010 * S, 0);
  animGroup.add(capBot);
  capRailGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.boxW - 0.14 * S, 0.020 * S, L.boxD + 0.042 * S, 0.006 * S, { segments: 1, smoothness: 2.2 });
  const ledTop = makeMesh('led_strip_top', ledStripGeo, matGlow, false);
  ledTop.position.set(0, L.boxTopY + 0.010 * S, 0);
  animGroup.add(ledTop);
  const ledBot = makeMesh('led_strip_bot', ledStripGeo, matGlow, false);
  ledBot.position.set(0, L.legClearY - 0.010 * S, 0);
  animGroup.add(ledBot);
  ledStripGeo.dispose();

  const diffuserW = L.bezelW - L.bezelBorder * 2 - 0.008 * S;
  const diffuserH = L.bezelH - L.bezelBorder * 2 - 0.008 * S;
  const diffuserGeo = makeRoundedBox(diffuserW, diffuserH, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const glassGeo = makeRoundedBox(diffuserW + 0.006 * S, diffuserH + 0.006 * S, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, 0.018 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));

  for (const [fTag, sz, faceName, posterMat] of [
    ['f', 1, '+z', matPosterFront],
    ['b', -1, '-z', matPosterBack]
  ]) {
    const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.bezelW, L.bezelH, L.bezelD, L.bezelBorder, L.bezelRecess, 0.010 * S, { face: faceName }
    ));
    const bezelMesh = markNamedPart(makeMesh(`display_bezel_${fTag}`, bezelGeo, matPlinth));
    bezelMesh.position.set(0, L.boxCenterY, sz * (L.boxD * 0.5 + 0.014 * S));
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const diffMesh = makeMesh(`display_diffuser_${fTag}`, diffuserGeo, matFrame, false);
    diffMesh.position.set(0, L.boxCenterY, sz * (L.boxD * 0.5 + 0.014 * S + (L.bezelD * 0.5 - L.bezelRecess) + 0.006 * S));
    animGroup.add(diffMesh);

    mountSurfaceDecal(`display_poster_${fTag}`, diffMesh, posterMat, [diffuserW - 0.014 * S, diffuserH - 0.014 * S], {
      face: faceName,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const glassMesh = makeMesh(`display_glass_${fTag}`, glassGeo, matGlass, false);
    glassMesh.receiveShadow = false;
    glassMesh.position.set(0, L.boxCenterY, sz * (L.boxD * 0.5 + 0.014 * S + L.bezelD * 0.5 - 0.006 * S));
    animGroup.add(glassMesh);

    for (const lx of [-1, 1]) {
      for (const ly of [-1, 1]) {
        const latch = makeMesh(`bezel_latch_${fTag}_${lx > 0 ? 'l' : 'r'}_${ly > 0 ? 't' : 'b'}`, latchGeo, matHardware);
        latch.position.set(
          lx * (L.bezelW * 0.5 - 0.028 * S),
          L.boxCenterY + ly * (L.bezelH * 0.5 - 0.028 * S),
          sz * (L.boxD * 0.5 + 0.014 * S + L.bezelD * 0.5 + 0.004 * S)
        );
        animGroup.add(latch);
      }
    }
  }
  diffuserGeo.dispose();
  glassGeo.dispose();
  latchGeo.dispose();

  // Side Cooling Louver Fins (left & right cabinet flanks)
  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, L.boxD * 0.56, 0.005 * S, { segments: 1, smoothness: 2.3 }));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    for (let vi = 0; vi < 4; vi++) {
      const vent = makeMesh(`cabinet_vent_${sTag}_${vi + 1}`, ventGeo, matPlinth);
      vent.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.boxCenterY - 0.12 * S + vi * 0.072 * S, 0);
      vent.rotation.z = sx * -0.18;
      animGroup.add(vent);
    }
  }
  ventGeo.dispose();

  // Top Inspection Service Plate (top_down polish)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.34, 0.024 * S, L.boxD * 0.58, 0.007 * S, { segments: 1, smoothness: 2.4 }));
  const hatchMesh = makeMesh('top_service_hatch', hatchGeo, matHardware);
  hatchMesh.position.set(0, L.boxTopY + 0.042 * S, 0);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  // 4. Optional Weather Canopy Hood & Twin Down-Spotlights
  let topSocketY = L.boxTopY + 0.056 * S;
  if (hasCanopyAndSpotlights) {
    const canopyW = L.boxW + 0.24 * S;
    const canopyHalfD = L.boxD * 0.5 + 0.20 * S;
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-canopyHalfD, 0],
      [canopyHalfD, 0],
      [canopyHalfD - 0.04 * S, 0.055 * S],
      [0, L.canopyH * 0.68],
      [-canopyHalfD + 0.04 * S, 0.055 * S]
    ], canopyW, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    const canopyMesh = markNamedPart(makeMesh('canopy_hood', canopyGeo, matPlinth));
    canopyMesh.position.set(0, L.boxTopY + 0.078 * S, 0);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.092 * S, L.boxD * 0.85, 0.010 * S, { segments: 1, smoothness: 2.3 }));
    for (const [gi, gx] of [[1, -L.boxW * 0.34], [2, 0], [3, L.boxW * 0.34]]) {
      const gusset = makeMesh(`canopy_gusset_${gi}`, gussetGeo, matHardware);
      gusset.position.set(gx, L.boxTopY + 0.055 * S, 0);
      animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const lampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLamp * 0.52, 0],
      [L.rLamp * 0.68, 0.032 * S],
      [L.rLamp, 0.088 * S],
      [L.rLamp * 0.90, 0.096 * S],
      [0, 0.096 * S]
    ], 12));
    const lensGeo = new THREE.CylinderGeometry(L.rLamp * 0.78, L.rLamp * 0.78, 0.014 * S, 12);

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const armX = sx * (L.boxW * 0.28);
      const armRootY = L.boxTopY + 0.082 * S;
      const lampPos = [armX, L.boxTopY + 0.068 * S, canopyHalfD + 0.075 * S];
      makeStrutBetween(
        `spotlight_arm_${sTag}`,
        [armX, armRootY, L.boxD * 0.35],
        [lampPos[0], lampPos[1] + 0.045 * S, lampPos[2] - 0.02 * S],
        [0.014 * S, 0.012 * S],
        matHardware,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const lampHead = markNamedPart(makeMesh(`spotlight_head_${sTag}`, lampGeo, matTrim));
      lampHead.position.set(lampPos[0], lampPos[1], lampPos[2]);
      lampHead.rotation.x = Math.PI * 0.78;
      animGroup.add(lampHead);

      const lens = makeMesh(`spotlight_lens_${sTag}`, lensGeo, matGlow, false);
      lens.position.set(lampPos[0], lampPos[1] - 0.066 * S, lampPos[2] - 0.048 * S);
      lens.rotation.x = Math.PI * 0.78;
      animGroup.add(lens);
    }
    lampGeo.dispose();
    lensGeo.dispose();

    topSocketY = L.boxTopY + 0.078 * S + L.canopyH * 0.68 + 0.014 * S;
  }

  // 5. Optional Asymmetric Side Flyer Rack (+X) & Status Pill (-X)
  if (hasSideFlyerRack) {
    const rackX = L.postX + L.rPost + 0.098 * S;
    const rackY = L.legClearY + 0.34 * S;
    const rackW = 0.14 * S;
    const rackH = 0.26 * S;
    const rackD = 0.22 * S;

    for (const [bTag, by] of [['bot', rackY - 0.06 * S], ['top', rackY + 0.06 * S]]) {
      makeStrutBetween(
        `flyer_rack_strut_${bTag}`,
        [L.postX, by, 0],
        [rackX - rackW * 0.42, by, 0],
        [0.014 * S, 0.014 * S],
        matHardware,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const rackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      rackW, rackH, rackD, 0.022 * S, rackH * 0.76, 0.010 * S, { upAxis: '+y' }
    ));
    const rackMesh = markNamedPart(makeMesh('side_flyer_rack', rackGeo, matTrim));
    rackMesh.position.set(rackX, rackY, 0);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    const cardGeo = makeRoundedBox(0.014 * S, 0.24 * S, 0.14 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
    for (const [ci, cxOff, czOff] of [[1, -0.018 * S, -0.012 * S], [2, 0.018 * S, 0.012 * S]]) {
      const card = makeMesh(`flyer_brochure_${ci}`, cardGeo, matBrochure);
      card.position.set(rackX + cxOff, rackY + 0.075 * S, czOff);
      card.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08, (ci === 1 ? 0.05 : -0.06));
      animGroup.add(card);
    }
    cardGeo.dispose();

    const pillX = -(L.postX + L.rPost + 0.042 * S);
    const pillY = L.boxTopY - 0.34 * S;
    makeStrutBetween(
      'status_pill_strut',
      [-L.postX, pillY, 0],
      [pillX + 0.02 * S, pillY, 0],
      [0.013 * S, 0.013 * S],
      matHardware,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    const pillCaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.14 * S, 0.064 * S, 0.018 * S, { segments: 2, smoothness: 2.4 }));
    const pillCase = makeMesh('status_beacon_case', pillCaseGeo, matPlinth);
    pillCase.position.set(pillX, pillY, 0);
    animGroup.add(pillCase);
    pillCaseGeo.dispose();

    const pillLensGeo = makeRoundedBox(0.036 * S, 0.092 * S, 0.074 * S, 0.010 * S, { segments: 1, smoothness: 2.2 });
    const pillLens = makeMesh('status_beacon_lens', pillLensGeo, matGlow, false);
    pillLens.position.set(pillX, pillY, 0);
    animGroup.add(pillLens);
    pillLensGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.plinthD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.boxCenterY, -(L.boxD * 0.5 + 0.042 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cabinetMesh, capTop, capBot], {
    name: 'col_lightbox_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}