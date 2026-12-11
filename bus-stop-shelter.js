// Asset: bus_stop_shelter | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Modern Civic Vinyl-Chibi Bus Stop Shelter with Cantilever Canopy, Route Map, Bench, Ad Lightbox & Bus Pole
export const meta = {
  id: 'bus_stop_shelter',
  name: 'Bus Stop Shelter',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminaire_signage', 'night_illuminated', 'seating_shelter', 'customizable_colorway'],
  sceneTags: ['city', 'bus_stop', 'shelter', 'transit', 'signage', 'street_prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Left bench seating anchor facing +Z street side',
    seat_point_2: 'Right bench seating anchor facing +Z street side',
    interior_socket: 'Covered sidewalk waiting area under canopy',
    top_stack: 'Center top of shelter canopy for rooftop signage or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_slate',
      options: ['metro_slate', 'transit_crimson', 'eco_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shelterWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.8,
      max: 4.2,
      step: 0.2
    },
    hasAdLightbox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSignPostAndBin: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Slate Stop',
      values: { colorway: 'metro_slate', accentColor: '', shelterWidth: 3.4, hasAdLightbox: true, hasSignPostAndBin: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Shelter',
      values: { colorway: 'metro_slate', accentColor: '', shelterWidth: 2.8, hasAdLightbox: false, hasSignPostAndBin: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Transit Hub',
      values: { colorway: 'transit_crimson', accentColor: '', shelterWidth: 4.2, hasAdLightbox: true, hasSignPostAndBin: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Commuter Stop',
      values: { colorway: 'metro_slate', accentColor: '#00E5FF', shelterWidth: 3.6, hasAdLightbox: true, hasSignPostAndBin: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Eco Park Side Stop',
      values: { colorway: 'eco_emerald', accentColor: '#FF9E2C', shelterWidth: 3.2, hasAdLightbox: false, hasSignPostAndBin: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'city_vending_machine',
    'pedestrian_crosswalk_signal',
    'modular_sidewalk_curb'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_slate', 'transit_crimson', 'eco_emerald'], 'metro_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelterWidth = clamp(options.shelterWidth, 2.8, 4.2, 3.4);
  const hasAdLightbox = options.hasAdLightbox !== undefined ? Boolean(options.hasAdLightbox) : true;
  const hasSignPostAndBin = options.hasSignPostAndBin !== undefined ? Boolean(options.hasSignPostAndBin) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, shelterWidth, hasAdLightbox, hasSignPostAndBin, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_slate: {
      frame: '#3A4452', roof: '#4D5C6E', concrete: '#A8B0BA', wood: '#9C6B3F',
      tactile: '#E6B83A', bin: '#2F6FD6', glow: '#FFF2CC', posterBg: '#1D3557', posterAccent: '#00E5FF'
    },
    transit_crimson: {
      frame: '#383C44', roof: '#A8323E', concrete: '#B0AAA2', wood: '#8A5B36',
      tactile: '#E8B938', bin: '#C93B4B', glow: '#FFE5B4', posterBg: '#4A1822', posterAccent: '#FF9E2C'
    },
    eco_emerald: {
      frame: '#324A42', roof: '#2E6F52', concrete: '#A9B2AC', wood: '#A47546',
      tactile: '#E4BC42', bin: '#3B8C5A', glow: '#E8FFE8', posterBg: '#1C4438', posterAccent: '#56D888'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const shelterW = shelterWidth * S;
  const extraRight = hasSignPostAndBin ? 0.92 * S : 0.30 * S;
  const extraLeft = hasAdLightbox ? 0.36 * S : 0.30 * S;
  const plinthW = shelterW + extraLeft + extraRight;
  const plinthOffsetX = (extraRight - extraLeft) * 0.5;

  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.35,
    shelterW,
    halfW: shelterW * 0.5,
    plinthW,
    plinthH: 0.14 * S,
    plinthD: 1.96 * S,
    plinthOffsetX,
    rearZ: -0.68 * S,
    postH: 2.36 * S,
    postSize: 0.11 * S,
    roofW: shelterW + 0.34 * S,
    roofY: 2.48 * S,
    roofThick: 0.14 * S,
    benchW: shelterW * 0.58,
    benchH: 0.45 * S,
    benchD: 0.44 * S,
    benchZ: -0.32 * S,
    rPost: 0.042 * S,
    rSign: 0.23 * S,
    rBin: 0.19 * S,
    rPipe: 0.026 * S,
    hasAdLightbox,
    hasSignPostAndBin
  });

  const matConcrete = makeMat('mat_shelter_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02
  });
  const matFrame = makeMat('mat_shelter_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRoof = makeMat('mat_shelter_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.42, metalness: 0.16, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_shelter_chrome', 'metal_hardware', {
    color: '#C4CDD6', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_shelter_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matTactile = makeMat('mat_shelter_tactile', 'secondary_trim', {
    color: pal.tactile, roughness: 0.68, metalness: 0.04
  });
  const matBin = makeMat('mat_shelter_bin', 'primary_surface', {
    color: pal.bin, roughness: 0.38, metalness: 0.22
  });
  const matGlass = makeMat('mat_shelter_glass', 'glass_clear', {
    color: '#9AD8F2', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_shelter_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHeaderDecal = makeCanvasDecal('mat_shelter_header_decal', (ctx, w, h) => {
    ctx.fillStyle = '#1E2530';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = pal.tactile;
    ctx.fillRect(14, 14, 72, h - 28);
    ctx.fillStyle = '#1E2530';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('04', 50, h * 0.52, 64);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 40px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('CENTRAL TRANSIT STOP', 106, h * 0.52, w - 126);
  }, {
    width: 512, height: 96, roughness: 0.24, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });

  const matRouteDecal = makeCanvasDecal('mat_shelter_route_decal', (ctx, w, h) => {
    ctx.fillStyle = '#F5F7FA';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1E2836';
    ctx.fillRect(0, 0, w, 74);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('METRO ROUTE MAP', 24, 38, w - 48);
    const lines = [
      { c: '#2F6FD6', y: 150, pts: [[48, 150], [180, 150], [260, 220], [456, 220]] },
      { c: '#C93B4B', y: 280, pts: [[48, 310], [200, 310], [260, 220], [440, 130]] },
      { c: '#3B8C5A', y: 380, pts: [[70, 410], [230, 340], [370, 340], [456, 400]] }
    ];
    for (const ln of lines) {
      ctx.strokeStyle = ln.c;
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ln.pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.stroke();
      for (const [px, py] of ln.pts) {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E2836';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#2A3340';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('NEXT BUS: 3 MIN  |  EVERY 10 MIN', 24, h - 32, w - 48);
  }, {
    width: 512, height: 512, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.72
  });

  const matAdDecal = makeCanvasDecal('mat_shelter_ad_decal', (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.posterBg);
    grad.addColorStop(1, '#111924');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = pal.posterAccent;
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, w - 40, h - 40);
    ctx.fillStyle = pal.posterAccent;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.40, 96, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.40, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 44px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CITY EXPRESS', w * 0.5, h * 0.72, w - 72);
    ctx.fillStyle = pal.posterAccent;
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('ZERO EMISSION PASS', w * 0.5, h * 0.82, w - 72);
  }, {
    width: 512, height: 768, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matBusSignDecal = makeCanvasDecal('mat_shelter_bus_sign_decal', (ctx, w, h) => {
    ctx.fillStyle = '#2458B8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(w * 0.28, h * 0.26, w * 0.44, h * 0.34);
    ctx.fillStyle = '#2458B8';
    ctx.fillRect(w * 0.33, h * 0.31, w * 0.34, h * 0.14);
    ctx.fillStyle = '#E6B83A';
    ctx.beginPath();
    ctx.arc(w * 0.36, h * 0.53, 14, 0, Math.PI * 2);
    ctx.arc(w * 0.64, h * 0.53, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 56px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('BUS', w * 0.5, h * 0.75, w * 0.55);
  }, {
    width: 256, height: 256, roughness: 0.28, metalness: 0.10, clipCircle: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shelter_concrete) matByName.mat_shelter_concrete.color.set(p.concrete);
    if (matByName.mat_shelter_frame) matByName.mat_shelter_frame.color.set(p.frame);
    if (matByName.mat_shelter_roof) matByName.mat_shelter_roof.color.set(p.roof);
    if (matByName.mat_shelter_wood) matByName.mat_shelter_wood.color.set(p.wood);
    if (matByName.mat_shelter_tactile) matByName.mat_shelter_tactile.color.set(p.tactile);
    if (matByName.mat_shelter_bin) matByName.mat_shelter_bin.color.set(p.bin);
    if (matByName.mat_shelter_glow) {
      matByName.mat_shelter_glow.color.set(gHex);
      setDayEmissive(matByName.mat_shelter_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_shelter_glow, gHex, 1.45);
    }
    if (matByName.mat_shelter_header_decal) {
      setDayEmissive(matByName.mat_shelter_header_decal, '#FFFFFF', 0.12);
      setNightEmissive(matByName.mat_shelter_header_decal, gHex, 0.95);
    }
    if (matByName.mat_shelter_route_decal) {
      setDayEmissive(matByName.mat_shelter_route_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_shelter_route_decal, '#FFF6E5', 0.72);
    }
    if (matByName.mat_shelter_ad_decal) {
      setDayEmissive(matByName.mat_shelter_ad_decal, '#FFFFFF', 0.10);
      setNightEmissive(matByName.mat_shelter_ad_decal, '#FFFFFF', 0.85);
    }
  });

  // 1. Sidewalk Plinth, Curb Edge & Yellow Tactile Warning Strip
  const plinthMesh = markNamedPart(makeMesh(
    'shelter_sidewalk_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smooth),
    matConcrete
  ));
  plinthMesh.position.set(L.plinthOffsetX, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const curbLip = makeMesh(
    'shelter_curb_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.02 * S, 0.048 * S, 0.16 * S, 0.016 * S, 2, 2.5)),
    matConcrete
  );
  curbLip.position.set(L.plinthOffsetX, L.plinthH - 0.016 * S, L.plinthD * 0.5 - 0.07 * S);
  animGroup.add(curbLip);

  const tileCount = Math.max(4, Math.round(L.plinthW / (0.62 * S)));
  const tileStep = (L.plinthW - 0.36 * S) / tileCount;
  const tactileGeo = makeRoundedBox(tileStep * 0.84, 0.016 * S, 0.22 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < tileCount; i++) {
    const tx = L.plinthOffsetX - (L.plinthW - 0.36 * S) * 0.5 + (i + 0.5) * tileStep;
    const tTile = makeMesh(`tactile_strip_${i + 1}`, tactileGeo, matTactile);
    tTile.position.set(tx, L.plinthH + 0.006 * S, L.plinthD * 0.5 - 0.28 * S);
    animGroup.add(tTile);
  }
  tactileGeo.dispose();

  // 2. Main Rear Columns, Base Shoes & Transom Frame
  const postXs = [-L.halfW + 0.08 * S, 0, L.halfW - 0.08 * S];
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, L.postH, L.postSize, 0.024 * S, 2, 2.4));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.09 * S, 0.09 * S, L.postSize + 0.09 * S, 0.018 * S, 2, 2.5));
  const postBaseY = L.plinthH - 0.015 * S;

  postXs.forEach((px, idx) => {
    const post = markNamedPart(makeMesh(`shelter_rear_post_${idx + 1}`, postGeo, matFrame));
    post.position.set(px, postBaseY + L.postH * 0.5, L.rearZ);
    animGroup.add(post);

    const shoe = makeMesh(`shelter_post_shoe_${idx + 1}`, shoeGeo, matChrome);
    shoe.position.set(px, L.plinthH + 0.032 * S, L.rearZ);
    animGroup.add(shoe);

    // Cantilever roof support arm extending from each rear column forward
    makeStrutBetween(
      `roof_cantilever_arm_${idx + 1}`,
      [px, postBaseY + L.postH - 0.10 * S, L.rearZ],
      [px, L.roofY - 0.03 * S, 0.62 * S],
      [0.042 * S, 0.032 * S],
      matFrame,
      { parent: animGroup, embed: 0.03 * S }
    );
    makeStrutBetween(
      `roof_knee_brace_${idx + 1}`,
      [px, postBaseY + L.postH - 0.54 * S, L.rearZ + 0.03 * S],
      [px, L.roofY - 0.06 * S, L.rearZ + 0.44 * S],
      0.024 * S,
      matChrome,
      { parent: animGroup, embed: 0.025 * S }
    );
  });
  postGeo.dispose();
  shoeGeo.dispose();

  const topRail = makeMesh(
    'shelter_rear_top_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW - 0.08 * S, 0.085 * S, 0.085 * S, 0.018 * S, 2, 2.5)),
    matFrame
  );
  topRail.position.set(0, postBaseY + L.postH - 0.14 * S, L.rearZ);
  animGroup.add(topRail);

  const botRail = makeMesh(
    'shelter_rear_bot_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW - 0.08 * S, 0.075 * S, 0.085 * S, 0.016 * S, 2, 2.5)),
    matFrame
  );
  botRail.position.set(0, L.plinthH + 0.18 * S, L.rearZ);
  animGroup.add(botRail);

  // Rear windbreak glass bays + stainless spider clamps
  const bayW = (L.shelterW - 0.16 * S) * 0.5 - L.postSize * 0.9;
  const glassH = L.postH - 0.42 * S;
  const glassCenterY = L.plinthH + 0.22 * S + glassH * 0.5;
  const rearGlassGeo = makeRoundedBox(bayW - 0.04 * S, glassH - 0.04 * S, 0.022 * S, 0.008 * S, 1, 2.6);
  const clampGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.046 * S, 8);
  clampGeo.rotateX(Math.PI * 0.5);

  for (const [bi, bx] of [[1, -L.halfW * 0.5 + 0.04 * S], [2, L.halfW * 0.5 - 0.04 * S]]) {
    const gPane = makeMesh(`rear_glass_bay_${bi}`, rearGlassGeo, matGlass, false);
    gPane.position.set(bx, glassCenterY, L.rearZ);
    animGroup.add(gPane);

    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const cl = makeMesh(`glass_clamp_${bi}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clampGeo, matChrome);
        cl.position.set(bx + sx * (bayW * 0.44), glassCenterY + sy * (glassH * 0.40), L.rearZ);
        animGroup.add(cl);
      }
    }
  }
  rearGlassGeo.dispose();
  clampGeo.dispose();

  // Rear rainwater downspout pipe & bracket on back-left post (back_34 detail)
  const downX = -L.halfW + 0.08 * S;
  const downZ = L.rearZ - 0.095 * S;
  const pipeProfile = [
    [0, 0], [L.rPipe, 0], [L.rPipe, L.postH - 0.04 * S], [0, L.postH - 0.04 * S]
  ];
  const downPipe = makeMesh('rear_downspout_pipe', makeLatheProfile(pipeProfile, 10), matChrome);
  downPipe.position.set(downX, L.plinthH - 0.01 * S, downZ);
  animGroup.add(downPipe);
  for (const by of [L.plinthH + 0.65 * S, L.plinthH + 1.65 * S]) {
    makeStrutBetween(
      `downspout_collar_${by > L.plinthH + 1.0 * S ? 'top' : 'bot'}`,
      [downX, by, L.rearZ],
      [downX, by, downZ],
      0.018 * S,
      matFrame,
      { parent: animGroup, embed: 0.015 * S }
    );
  }

  // 3. Recessed Route Map & Timetable Display on Rear Center-Right Bay
  const mapX = L.halfW * 0.5 - 0.04 * S;
  const mapY = L.plinthH + 1.38 * S;
  const mapFrame = markNamedPart(makeMesh(
    'shelter_route_map_frame',
    makeRecessedPanel(0.84 * S, 0.96 * S, 0.11 * S, 0.055 * S, 0.045 * S, 0.014 * S, { face: '+z' }),
    matFrame
  ));
  mapFrame.position.set(mapX, mapY, L.rearZ + 0.055 * S);
  animGroup.add(mapFrame);
  mountSurfaceDecal('shelter_route_map_screen', mapFrame, matRouteDecal, [0.71 * S, 0.83 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 4. Swept Curved Cantilever Canopy Roof + Header Sign + Skylights + Night LED Strip
  const roofPts = [
    [-0.92 * S, 0.02 * S],
    [-0.92 * S, 0.11 * S],
    [-0.18 * S, 0.21 * S],
    [0.52 * S, 0.19 * S],
    [0.98 * S, 0.09 * S],
    [0.98 * S, -0.02 * S],
    [0.46 * S, 0.07 * S],
    [-0.22 * S, 0.09 * S]
  ];
  const roofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(roofPts, L.roofW, 0.026 * S, {
    axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const roofMesh = markNamedPart(makeMesh('shelter_canopy_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.roofY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  // Rear rain gutter trough along canopy back edge
  const gutterMesh = makeMesh(
    'shelter_rain_gutter',
    makeRoundedBox(L.roofW + 0.04 * S, 0.075 * S, 0.11 * S, 0.018 * S, 2, 2.5),
    matFrame
  );
  gutterMesh.position.set(0, L.roofY + 0.02 * S, -0.94 * S);
  animGroup.add(gutterMesh);

  // Top-down ribbed solar / skylight modules on roof crown
  const skylightGeo = makeRoundedBox(L.roofW * 0.28, 0.036 * S, 0.68 * S, 0.012 * S, 1, 2.5);
  for (const [si, sx] of [[1, -L.roofW * 0.28], [2, 0], [3, L.roofW * 0.28]]) {
    const sk = makeMesh(`roof_skylight_${si}`, skylightGeo, matFrame);
    sk.position.set(sx, L.roofY + 0.205 * S, 0.08 * S);
    animGroup.add(sk);
  }
  skylightGeo.dispose();

  // Front fascia transit header box with backlit sign decal
  const headerBox = markNamedPart(makeMesh(
    'shelter_header_sign_box',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shelterW * 0.66, 0.24 * S, 0.10 * S, 0.02 * S, 2, 2.5)),
    matFrame
  ));
  headerBox.position.set(0, L.roofY + 0.08 * S, 0.99 * S);
  animGroup.add(headerBox);
  mountSurfaceDecal('shelter_header_sign_face', headerBox, matHeaderDecal, [L.shelterW * 0.60, 0.18 * S], {
    face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Under-canopy recessed LED luminaire strip (localized night glow <= 10%)
  const ledHousing = makeMesh(
    'shelter_ceiling_led_housing',
    makeRoundedBox(L.shelterW * 0.72, 0.042 * S, 0.14 * S, 0.012 * S, 1, 2.5),
    matFrame
  );
  ledHousing.position.set(0, L.roofY + 0.068 * S, 0.14 * S);
  animGroup.add(ledHousing);

  const ledDiffuser = markNamedPart(makeMesh(
    'shelter_ceiling_led_strip',
    makeRoundedBox(L.shelterW * 0.66, 0.024 * S, 0.085 * S, 0.008 * S, 1, 2.6),
    matGlow,
    false
  ));
  ledDiffuser.position.set(0, L.roofY + 0.046 * S, 0.14 * S);
  animGroup.add(ledDiffuser);

  // 5. Stylized Wooden-Slat Transit Bench with Armrest Divider
  const benchCenterX = -L.halfW * 0.12;
  const slatGeo = makeRoundedBox(L.benchW, 0.048 * S, 0.12 * S, 0.014 * S, 2, 2.4);
  for (const [si, dz] of [[1, -0.14 * S], [2, 0], [3, 0.14 * S]]) {
    const slat = markNamedPart(makeMesh(`bench_seat_slat_${si}`, slatGeo, matWood));
    slat.position.set(benchCenterX, L.plinthH + L.benchH, L.benchZ + dz);
    animGroup.add(slat);
  }
  const backSlat = makeMesh('bench_backrest_slat', slatGeo, matWood);
  backSlat.position.set(benchCenterX, L.plinthH + L.benchH + 0.24 * S, L.benchZ - 0.22 * S);
  backSlat.rotation.x = Math.PI * 0.42;
  animGroup.add(backSlat);
  slatGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.benchH, 0.36 * S, 0.016 * S, 2, 2.5));
  for (const [li, lx] of [[1, benchCenterX - L.benchW * 0.38], [2, benchCenterX + L.benchW * 0.38]]) {
    const leg = makeMesh(`bench_support_leg_${li}`, legGeo, matFrame);
    leg.position.set(lx, L.plinthH + L.benchH * 0.5 - 0.01 * S, L.benchZ);
    animGroup.add(leg);
  }
  legGeo.dispose();

  const armDivider = makeMesh(
    'bench_center_armrest',
    bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.16 * S, 0.38 * S, 0.018 * S, 2, 2.4)),
    matChrome
  );
  armDivider.position.set(benchCenterX, L.plinthH + L.benchH + 0.09 * S, L.benchZ);
  animGroup.add(armDivider);

  // 6. Left Side Wall: Illuminated Ad Lightbox (Structure Knob 1) vs Minimal Glass Windbreak
  const sideX = -L.halfW + 0.08 * S;
  if (L.hasAdLightbox) {
    const boxW = 0.22 * S;
    const boxH = 2.04 * S;
    const boxD = 1.24 * S;
    const boxZ = 0.08 * S;
    const adBox = markNamedPart(makeMesh(
      'shelter_ad_lightbox',
      bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.028 * S, 2, 2.45)),
      matFrame
    ));
    adBox.position.set(sideX, L.plinthH + boxH * 0.5 + 0.14 * S, boxZ);
    animGroup.add(adBox);

    const adFoot = makeMesh(
      'ad_lightbox_pedestal',
      makeRoundedBox(boxW - 0.04 * S, 0.16 * S, boxD * 0.72, 0.016 * S, 1, 2.5),
      matChrome
    );
    adFoot.position.set(sideX, L.plinthH + 0.075 * S, boxZ);
    animGroup.add(adFoot);

    // Mount inner (+x) and outer (-x) backlit posters so front_34 & back_34 both shine
    mountSurfaceDecal('ad_poster_inner', adBox, matAdDecal, [boxD * 0.86, boxH * 0.86], {
      face: '+x', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('ad_poster_outer', adBox, matAdDecal, [boxD * 0.86, boxH * 0.86], {
      face: '-x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Bridge top of lightbox cleanly to canopy roof
    for (const dz of [-0.42 * S, 0.42 * S]) {
      makeStrutBetween(
        `ad_roof_tie_${dz > 0 ? 'f' : 'b'}`,
        [sideX, L.plinthH + boxH + 0.12 * S, boxZ + dz],
        [sideX, L.roofY + 0.06 * S, boxZ + dz],
        0.028 * S,
        matFrame,
        { parent: animGroup, embed: 0.025 * S }
      );
    }

    // Electrical junction box on lower rear edge of lightbox
    const jBox = makeMesh(
      'ad_electrical_box',
      makeRoundedBox(0.14 * S, 0.24 * S, 0.16 * S, 0.016 * S, 1, 2.5),
      matChrome
    );
    jBox.position.set(sideX, L.plinthH + 0.34 * S, L.rearZ + 0.08 * S);
    animGroup.add(jBox);
  } else {
    const sidePost = makeMesh(
      'side_windbreak_post',
      makeRoundedBox(0.085 * S, L.postH - 0.08 * S, 0.085 * S, 0.018 * S, 2, 2.5),
      matFrame
    );
    sidePost.position.set(sideX, postBaseY + (L.postH - 0.08 * S) * 0.5, 0.58 * S);
    animGroup.add(sidePost);

    const sideGlass = makeMesh(
      'side_windbreak_glass',
      makeRoundedBox(0.022 * S, glassH - 0.08 * S, 1.12 * S, 0.008 * S, 1, 2.6),
      matGlass,
      false
    );
    sideGlass.position.set(sideX, glassCenterY, -0.05 * S);
    animGroup.add(sideGlass);
  }

  // 7. Right Side: Freestanding Bus Stop Flag Pole & Street Trash Bin (Structure Knob 2)
  if (L.hasSignPostAndBin) {
    const poleX = L.halfW + 0.38 * S;
    const poleZ = 0.36 * S;
    const poleH = 2.68 * S;
    const poleProfile = [
      [0, 0], [L.rPost * 2.1, 0], [L.rPost * 2.1, 0.05 * S], [L.rPost * 1.3, 0.09 * S],
      [L.rPost, 0.14 * S], [L.rPost, poleH - 0.06 * S], [L.rPost * 1.25, poleH - 0.03 * S], [0, poleH]
    ];
    const busPole = markNamedPart(makeMesh('bus_stop_flag_pole', makeLatheProfile(poleProfile, 14), matChrome));
    busPole.position.set(poleX, L.plinthH - 0.01 * S, poleZ);
    animGroup.add(busPole);

    const signDiscGeo = new THREE.CylinderGeometry(L.rSign, L.rSign, 0.065 * S, 20);
    signDiscGeo.rotateX(Math.PI * 0.5);
    const signDisc = markNamedPart(makeMesh('bus_stop_round_sign', signDiscGeo, matFrame));
    signDisc.position.set(poleX, L.plinthH + poleH - 0.24 * S, poleZ);
    animGroup.add(signDisc);
    signDiscGeo.dispose();

    const signDecalSize = L.rSign * 2 * 0.88;
    mountSurfaceDecal('bus_sign_front', signDisc, matBusSignDecal, [signDecalSize, signDecalSize], {
      face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('bus_sign_back', signDisc, matBusSignDecal, [signDecalSize, signDecalSize], {
      face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const schedBox = makeMesh(
      'pole_schedule_plaque',
      makeRoundedBox(0.24 * S, 0.44 * S, 0.075 * S, 0.014 * S, 1, 2.5),
      matFrame
    );
    schedBox.position.set(poleX, L.plinthH + 1.38 * S, poleZ + 0.04 * S);
    animGroup.add(schedBox);

    // Urban Street Trash Bin placed with sum-of-radii clearance from pole
    const binX = L.halfW + 0.42 * S;
    const binZ = -0.34 * S;
    const binH = 0.84 * S;
    const binProfile = [
      [0, 0], [L.rBin * 0.88, 0], [L.rBin, 0.08 * S], [L.rBin * 1.04, binH * 0.72],
      [L.rBin * 0.96, binH * 0.78], [0, binH * 0.78]
    ];
    const binBody = markNamedPart(makeMesh('street_trash_bin', makeLatheProfile(binProfile, 16), matBin));
    binBody.position.set(binX, L.plinthH - 0.01 * S, binZ);
    animGroup.add(binBody);

    const binHood = makeMesh(
      'trash_bin_hood',
      makeRoundedBox(L.rBin * 2.05, 0.24 * S, L.rBin * 2.05, 0.06 * S, 2, 2.4),
      matFrame
    );
    binHood.position.set(binX, L.plinthH + binH * 0.86, binZ);
    animGroup.add(binHood);

    const binBand = makeMesh(
      'trash_bin_accent_band',
      makeRoundedBox(L.rBin * 2.12, 0.06 * S, L.rBin * 2.12, 0.02 * S, 1, 2.5),
      matTactile
    );
    binBand.position.set(binX, L.plinthH + binH * 0.52, binZ);
    animGroup.add(binBand);
  }

  // 8. Sockets & Analytical Colliders
  const seatY = L.plinthH + L.benchH + 0.028 * S;
  addSocket('seat_point_1', animGroup, [benchCenterX - L.benchW * 0.24, seatY, L.benchZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('seat_point_2', animGroup, [benchCenterX + L.benchW * 0.24, seatY, L.benchZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH, 0.34 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.roofY + 0.23 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, { name: 'col_shelter_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
  addAutoCollider(roofMesh, { name: 'col_shelter_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(animGroup, { name: 'col_shelter_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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