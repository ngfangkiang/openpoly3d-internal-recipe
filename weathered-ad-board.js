// Asset: weathered_ad_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized weathered street ad board with recessed poster bay, rear X-bracing, service catwalk, and night floodlights.

export const meta = {
  id: 'weathered_ad_board',
  name: 'Weathered Ad Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['signage', 'billboard', 'weathered', 'street', 'urban', 'ad_board', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of billboard rain canopy for rooftop props, birds, or status beacons',
    wall_mount: 'Front face of left support post for small street signs, flyers, or utility boxes',
    slot_1: 'Front service ledge or ground display zone for paint buckets, tools, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbaked_rust',
      options: ['sunbaked_rust', 'coastal_teal', 'neon_alley']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.20,
      step: 0.10
    },
    lampCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasServiceCatwalk: {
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
      label: 'Sunbaked Highway Board',
      values: { colorway: 'sunbaked_rust', accentColor: '', boardWidth: 2.40, lampCount: 2, hasServiceCatwalk: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unlit Roadside Sign',
      values: { colorway: 'coastal_teal', accentColor: '', boardWidth: 1.80, lampCount: 0, hasServiceCatwalk: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Triple-Lamp Billboard',
      values: { colorway: 'sunbaked_rust', accentColor: '#FF9E2C', boardWidth: 3.20, lampCount: 3, hasServiceCatwalk: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Alley Night Board',
      values: { colorway: 'neon_alley', accentColor: '#00E5FF', boardWidth: 2.60, lampCount: 3, hasServiceCatwalk: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Coastal Board (No Catwalk)',
      values: { colorway: 'coastal_teal', accentColor: '#FF6B4A', boardWidth: 2.90, lampCount: 2, hasServiceCatwalk: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'neon_street_sign',
    'rusted_traffic_cone',
    'vintage_bus_stop_shelter',
    'wooden_notice_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbaked_rust', 'coastal_teal', 'neon_alley'], 'sunbaked_rust');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.80, 3.20, 2.40);
  const lampCount = clampInt(options.lampCount, 0, 3, 2);
  const hasServiceCatwalk = options.hasServiceCatwalk !== undefined ? Boolean(options.hasServiceCatwalk) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, lampCount, hasServiceCatwalk, nightMode, scale: scaleVal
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
    sunbaked_rust: {
      frame: '#5A626A',
      rust: '#8C4E32',
      hardware: '#9AA6B2',
      concrete: '#8A8D8F',
      wood: '#8E6743',
      paper: '#EADCC2',
      posterBg: '#EBD9B7',
      posterStripe: '#C94B3B',
      posterInk: '#2E2926',
      bulb: '#FF9E2C'
    },
    coastal_teal: {
      frame: '#496E75',
      rust: '#7E543E',
      hardware: '#A8B6BE',
      concrete: '#929699',
      wood: '#7E6146',
      paper: '#F0E6D2',
      posterBg: '#DFECEA',
      posterStripe: '#2F6F7E',
      posterInk: '#233238',
      bulb: '#FFD166'
    },
    neon_alley: {
      frame: '#3B424E',
      rust: '#664944',
      hardware: '#8B98A8',
      concrete: '#6F757E',
      wood: '#69503B',
      paper: '#E2D8C8',
      posterBg: '#273142',
      posterStripe: '#FF3B6B',
      posterInk: '#F6EEDF',
      bulb: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbaked_rust;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.38 * S;
  const boardD = 0.16 * S;
  const frameBorder = 0.095 * S;
  const recessD = 0.068 * S;
  const backingD = 0.018 * S;
  const innerW = boardW - frameBorder * 2 - 0.014 * S;
  const innerH = boardH - frameBorder * 2 - 0.014 * S;
  const footingH = 0.24 * S;
  const footingW = 0.34 * S;
  const footingD = 0.38 * S;
  const postW = 0.13 * S;
  const postD = 0.13 * S;
  const boardBotY = 1.36 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const postH = boardTopY - footingH + 0.06 * S;
  const postX = boardW * 0.33;
  const postZ = -0.075 * S;
  const boardZ = postZ + postD * 0.5 + boardD * 0.5 - 0.015 * S;
  const backingZ = boardZ + boardD * 0.5 - recessD + backingD * 0.5 + 0.006 * S;
  const backingFrontZ = backingZ + backingD * 0.5;
  const canopyTopY = boardTopY + 0.075 * S;
  const catwalkY = boardBotY - 0.14 * S;
  const catwalkD = 0.34 * S;
  const catwalkZ = boardZ + boardD * 0.5 + catwalkD * 0.5 - 0.01 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, boardW, boardH, boardD, frameBorder, recessD, backingD, innerW, innerH,
    footingH, footingW, footingD, postW, postD, boardBotY, boardCenterY, boardTopY,
    postH, postX, postZ, boardZ, backingZ, backingFrontZ, canopyTopY,
    catwalkY, catwalkD, catwalkZ, smooth, lampCount, hasServiceCatwalk
  });

  const matConcrete = makeMat('mat_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_frame_metal', 'primary_surface', {
    color: pal.frame, roughness: 0.54, metalness: 0.40, hdrMetalness: 0.72,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRust = makeMat('mat_rust_trim', 'secondary_trim', {
    color: pal.rust, roughness: 0.72, metalness: 0.24, hdrMetalness: 0.48,
    microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_wood_plank', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microKind: 'wood', weathering: 'subtle'
  });
  const matPaper = makeMat('mat_paper_flyer', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0,
    microKind: 'cloth', side: THREE.DoubleSide
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.15,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPosterDecal = makeCanvasDecal('mat_ad_poster_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.posterBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.posterStripe;
    ctx2d.fillRect(0, 0, w, Math.round(h * 0.24));
    ctx2d.fillRect(0, Math.round(h * 0.82), w, Math.round(h * 0.18));

    ctx2d.strokeStyle = pal.posterInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO DAILY SPECIAL', w * 0.5, h * 0.125, w - 56);

    ctx2d.fillStyle = pal.posterInk;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('SUNNY SODA', w * 0.5, h * 0.45, w - 72);

    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ICE COLD · EST. 1984 · 50¢', w * 0.5, h * 0.67, w - 84);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EXIT 4B · OPEN 24 HOURS', w * 0.5, h * 0.91, w - 64);

    ctx2d.fillStyle = 'rgba(110, 72, 42, 0.20)';
    for (let i = 0; i < 9; i++) {
      const sx = 24 + i * 54;
      ctx2d.fillRect(sx, 0, 14, 34 + (i % 3) * 18);
    }
    ctx2d.fillStyle = 'rgba(130, 88, 52, 0.16)';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.14, h * 0.72, 42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.84, h * 0.34, 34, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(65, 58, 52, 0.30)';
    ctx2d.beginPath();
    ctx2d.moveTo(w - 92, 0);
    ctx2d.lineTo(w, 0);
    ctx2d.lineTo(w, 86);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 512, height: 256, roughness: 0.64, metalness: 0.02, transparent: false });

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#262A30';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#262A30';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('240V', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.72, w - 28);
  }, { width: 128, height: 128, roughness: 0.48, metalness: 0.06, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbaked_rust;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_concrete) matByName.mat_concrete.color.set(p.concrete);
    if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.frame);
    if (matByName.mat_rust_trim) matByName.mat_rust_trim.color.set(p.rust);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.hardware);
    if (matByName.mat_wood_plank) matByName.mat_wood_plank.color.set(p.wood);
    if (matByName.mat_paper_flyer) matByName.mat_paper_flyer.color.set(p.paper);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.15);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.55);
    }
  });

  // ---- Primary Massing: Concrete Footings, Steel Posts & Recessed Billboard Cabinet ----
  const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingD, 0.024 * S, 2, L.smooth, 0.86));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.85, 0.028 * S, L.postD * 1.85, 0.008 * S, 1, L.smooth));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.016 * S, 2, L.smooth));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, 0.036 * S, L.postD * 1.24, 0.009 * S, 1, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.32, 0.062 * S, L.postD * 1.32, 0.010 * S, 1, L.smooth));
  const rBolt = 0.014 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022 * S, 6);

  const postNodes = [];
  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx < 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const footing = markNamedPart(makeMesh(`concrete_footing_${tag}`, footingGeo, matConcrete));
    footing.position.set(px, L.footingH * 0.5, L.postZ);
    animGroup.add(footing);

    const flange = makeMesh(`base_flange_${tag}`, flangeGeo, matRust);
    flange.position.set(px, L.footingH + 0.012 * S, L.postZ);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`anchor_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
        bolt.position.set(px + bx * L.postW * 0.68, L.footingH + 0.030 * S, L.postZ + bz * L.postD * 0.68);
        animGroup.add(bolt);
      }
    }

    const post = markNamedPart(makeMesh(`support_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.footingH + L.postH * 0.5 - 0.012 * S, L.postZ);
    animGroup.add(post);
    postNodes.push([footing, post]);

    const cap = makeMesh(`post_cap_${tag}`, postCapGeo, matRust);
    cap.position.set(px, L.footingH + L.postH + 0.002 * S, L.postZ);
    animGroup.add(cap);

    const lowerCollar = makeMesh(`post_collar_low_${tag}`, collarGeo, matRust);
    lowerCollar.position.set(px, L.boardBotY + 0.14 * S, L.postZ);
    animGroup.add(lowerCollar);

    const upperCollar = makeMesh(`post_collar_high_${tag}`, collarGeo, matRust);
    upperCollar.position.set(px, L.boardTopY - 0.14 * S, L.postZ);
    animGroup.add(upperCollar);

    if (idx === 0) {
      const flyerGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.008 * S, 0.002 * S, 1, 2.2);
      const postFlyer = makeMesh('post_street_flyer', flyerGeo, matPaper);
      postFlyer.position.set(px + 0.008 * S, L.footingH + L.postH * 0.30, L.postZ + L.postD * 0.5 + 0.006 * S);
      postFlyer.rotation.z = (rand() - 0.5) * 0.14 + 0.06;
      animGroup.add(postFlyer);
      flyerGeo.dispose();
    }
  }
  footingGeo.dispose(); flangeGeo.dispose(); postGeo.dispose();
  postCapGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

  const boardGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessD, 0.016 * S, { upAxis: '+z' }
  ));
  const boardMesh = markNamedPart(makeMesh('ad_board_cabinet', boardGeo, matFrame));
  boardMesh.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const backingGeo = makeRoundedBox(L.innerW, L.innerH, L.backingD, 0.004 * S, 1, 2.2);
  const backingMesh = markNamedPart(makeMesh('ad_poster_backing', backingGeo, matWood));
  backingMesh.position.set(0, L.boardCenterY, L.backingZ);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  mountSurfaceDecal('ad_poster_front', backingMesh, matPosterDecal, [L.innerW * 0.96, L.innerH * 0.96], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // ---- Hero Asymmetry: Peeling Corner Paper Flap + Corner Hardware Brackets ----
  const peelGeo = makeSubdividedSheet(0.28 * S, 0.24 * S, 0.006 * S, {
    segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 0.78,
    curveZ: 0.048 * S, slopeZ: 0.022 * S, wrapCurvX: 1.1, centered: true
  });
  const peelMesh = markNamedPart(makeMesh('poster_peeling_corner', peelGeo, matPaper));
  peelMesh.position.set(L.innerW * 0.5 - 0.16 * S, L.boardCenterY + L.innerH * 0.5 - 0.14 * S, L.backingFrontZ + 0.014 * S);
  peelMesh.rotation.set(0.08, -0.18, -0.12);
  animGroup.add(peelMesh);
  peelGeo.dispose();

  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.022 * S, 0.010 * S, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cPlate = makeMesh(`frame_corner_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, cornerPlateGeo, matRust);
      cPlate.position.set(sx * (L.boardW * 0.5 - 0.042 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.042 * S), L.boardZ + L.boardD * 0.5 + 0.004 * S);
      animGroup.add(cPlate);

      const rivet = makeMesh(`frame_rivet_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.050 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.050 * S), L.boardZ + L.boardD * 0.5 + 0.018 * S);
      animGroup.add(rivet);
    }
  }
  cornerPlateGeo.dispose(); rivetGeo.dispose();

  // ---- Secondary Massing: Slanted Top Rain Canopy ----
  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.14 * S, 0.046 * S, L.boardD + 0.18 * S, 0.010 * S, 2, L.smooth));
  const canopyMesh = markNamedPart(makeMesh('top_rain_canopy', canopyGeo, matRust));
  canopyMesh.position.set(0, L.boardTopY + 0.036 * S, L.boardZ + 0.035 * S);
  canopyMesh.rotation.x = 0.09;
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  // ---- Back-3/4 Detail: Rear Purlins, Offset Diagonal X-Bracing, Junction Box & Conduit ----
  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.88, 0.068 * S, 0.052 * S, 0.008 * S, 1, L.smooth));
  for (const [rIdx, ry] of [L.boardBotY + 0.24 * S, L.boardTopY - 0.24 * S].entries()) {
    const rail = makeMesh(`rear_purlin_rail_${rIdx + 1}`, rearRailGeo, matFrame);
    rail.position.set(0, ry, L.postZ - L.postD * 0.5 - 0.018 * S);
    animGroup.add(rail);
  }
  rearRailGeo.dispose();

  const rBrace = 0.022 * S;
  const braceYLow = L.footingH + 0.22 * S;
  const braceYHigh = L.boardBotY - 0.04 * S;
  makeStrutBetween('rear_xbrace_1', [-L.postX, braceYLow, L.postZ - 0.012 * S], [L.postX, braceYHigh, L.postZ - 0.012 * S], rBrace, matRust, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rear_xbrace_2', [L.postX, braceYLow, L.postZ + 0.012 * S], [-L.postX, braceYHigh, L.postZ + 0.012 * S], rBrace, matRust, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });

  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.018 * S, 0.005 * S, 1, 2.2));
  const rearPatch = makeMesh('rear_weathered_patch', patchGeo, matRust);
  rearPatch.position.set(L.boardW * 0.24, L.boardBotY + 0.44 * S, L.boardZ - L.boardD * 0.5 - 0.008 * S);
  rearPatch.rotation.z = -0.04;
  animGroup.add(rearPatch);
  patchGeo.dispose();

  const pBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.32 * S, 0.14 * S, 0.014 * S, 2, L.smooth));
  const powerBox = markNamedPart(makeMesh('rear_power_box', pBoxGeo, matFrame));
  powerBox.position.set(-L.postX - L.postW * 0.5 - 0.10 * S, L.footingH + 0.72 * S, L.postZ - 0.02 * S);
  animGroup.add(powerBox);
  pBoxGeo.dispose();

  mountSurfaceDecal('power_box_hazard', powerBox, matHazardDecal, [0.14 * S, 0.14 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rConduit = 0.016 * S;
  const conduitGeo = makeTaperedTube([
    [-L.postX - L.postW * 0.5 - 0.08 * S, L.footingH + 0.86 * S, L.postZ - 0.02 * S],
    [-L.postX - L.postW * 0.5 - 0.03 * S, L.boardBotY + 0.12 * S, L.postZ - 0.04 * S],
    [-L.postX - L.postW * 0.5 - 0.02 * S, L.boardTopY - 0.12 * S, L.postZ - 0.04 * S],
    [-L.postX + 0.08 * S, L.boardTopY - 0.04 * S, L.boardZ - L.boardD * 0.5]
  ], rConduit, 16, 8);
  const conduitMesh = makeMesh('power_conduit_pipe', conduitGeo, matHardware);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // ---- Structure Knob 1: Optional Front Service Catwalk ----
  if (hasServiceCatwalk) {
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [L.catwalkD + 0.03 * S, 0], [0, -0.26 * S]],
      0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    for (const [gIdx, gx] of [-L.postX, L.postX].entries()) {
      const gusset = makeMesh(`catwalk_gusset_${gIdx + 1}`, gussetGeo, matRust);
      gusset.position.set(gx, L.catwalkY, L.boardZ + L.boardD * 0.5 - 0.012 * S);
      animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.90, 0.032 * S, 0.13 * S, 0.006 * S, 1, L.smooth));
    for (const [pIdx, dz] of [-0.078 * S, 0.078 * S].entries()) {
      const plank = markNamedPart(makeMesh(`catwalk_plank_${pIdx + 1}`, plankGeo, matWood));
      plank.position.set(0, L.catwalkY + 0.016 * S, L.catwalkZ + dz);
      plank.rotation.z = (rand() - 0.5) * 0.012;
      animGroup.add(plank);
    }
    plankGeo.dispose();

    const railH = 0.24 * S;
    const railFrontZ = L.catwalkZ + L.catwalkD * 0.5 - 0.02 * S;
    const rRail = 0.015 * S;
    for (const [spIdx, sx] of [-L.boardW * 0.43, 0, L.boardW * 0.43].entries()) {
      makeStrutBetween(
        `catwalk_stanchion_${spIdx + 1}`,
        [sx, L.catwalkY + 0.016 * S, railFrontZ],
        [sx, L.catwalkY + railH, railFrontZ],
        rRail, matHardware, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
    }
    makeStrutBetween(
      'catwalk_front_rail',
      [-L.boardW * 0.44, L.catwalkY + railH, railFrontZ],
      [L.boardW * 0.44, L.catwalkY + railH, railFrontZ],
      rRail, matHardware, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // ---- Structure Knob 2: Overhead Gooseneck Floodlights (0..3) ----
  if (lampCount > 0) {
    const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.095 * S],
      [0.034 * S, 0.092 * S],
      [0.050 * S, 0.070 * S],
      [0.118 * S, 0.008 * S],
      [0.124 * S, 0.0],
      [0.106 * S, 0.0],
      [0.042 * S, 0.056 * S],
      [0, 0.058 * S]
    ], 14));
    const rBulb = 0.036 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
    const rArm = 0.018 * S;

    const lampXs = lampCount === 1
      ? [0]
      : lampCount === 2
        ? [-L.boardW * 0.26, L.boardW * 0.26]
        : [-L.boardW * 0.34, 0, L.boardW * 0.34];

    for (const [lIdx, lx] of lampXs.entries()) {
      const armStartZ = L.boardZ + L.boardD * 0.5 - 0.02 * S;
      const armEndZ = armStartZ + 0.46 * S;
      const armBaseY = L.boardTopY - 0.02 * S;
      const armTipY = L.boardTopY + 0.14 * S;

      const armGeo = makeTaperedTube([
        [lx, armBaseY, armStartZ],
        [lx, armBaseY + 0.16 * S, armStartZ + 0.14 * S],
        [lx, armTipY + 0.07 * S, armStartZ + 0.36 * S],
        [lx, armTipY, armEndZ]
      ], rArm, 12, 8);
      const armMesh = makeMesh(`floodlight_arm_${lIdx + 1}`, armGeo, matHardware);
      animGroup.add(armMesh);
      armGeo.dispose();

      const shade = markNamedPart(makeMesh(`floodlight_shade_${lIdx + 1}`, shadeGeo, matRust));
      shade.position.set(lx, armTipY - 0.088 * S, armEndZ);
      shade.rotation.x = -0.34;
      animGroup.add(shade);

      const bulb = makeMesh(`floodlight_bulb_${lIdx + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(lx, armTipY - 0.048 * S, armEndZ - 0.010 * S);
      animGroup.add(bulb);
    }
    shadeGeo.dispose();
    bulbGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.canopyTopY, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [-L.postX, L.footingH + L.postH * 0.30, L.postZ + L.postD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasServiceCatwalk ? L.catwalkY + 0.032 * S : 0.0, L.boardZ + L.boardD * 0.5 + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(boardMesh, { name: 'col_board_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(postNodes[0], { name: 'col_post_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(postNodes[1], { name: 'col_post_r', type: 'box', parentNode: animGroup, layer: 'prop' });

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