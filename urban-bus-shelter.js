// Asset: urban_bus_shelter | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'urban_bus_shelter',
  name: 'Urban Bus Shelter',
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
  affordances: ['placeable_floor', 'night_signage', 'seating_shelter', 'customizable_colorway'],
  sceneTags: ['urban', 'bus_shelter', 'transit', 'signage', 'city', 'commuter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Curbside boarding zone centered in front of the shelter canopy',
    top_stack: 'Center top of canopy roof for extra rooftop beacons or signage',
    slot_1: 'Left seating position on the slatted transit bench',
    slot_2: 'Right seating position on the slatted transit bench'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_slate',
      options: ['metro_slate', 'civic_cobalt', 'eco_forest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shelterWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.8,
      max: 4.4,
      step: 0.4
    },
    hasAdLightbox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarAndTotem: {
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
      label: 'Metro Slate Shelter',
      values: { colorway: 'metro_slate', accentColor: '', shelterWidth: 3.6, hasAdLightbox: true, hasSolarAndTotem: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Curb Stop',
      values: { colorway: 'civic_cobalt', accentColor: '', shelterWidth: 2.8, hasAdLightbox: false, hasSolarAndTotem: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Express Hub',
      values: { colorway: 'civic_cobalt', accentColor: '', shelterWidth: 4.4, hasAdLightbox: true, hasSolarAndTotem: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Commuter Glow',
      values: { colorway: 'metro_slate', accentColor: '#00E5FF', shelterWidth: 3.6, hasAdLightbox: true, hasSolarAndTotem: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Eco Solar Canopy',
      values: { colorway: 'eco_forest', accentColor: '#FF9E2C', shelterWidth: 4.0, hasAdLightbox: false, hasSolarAndTotem: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'digital_transit_kiosk',
    'urban_street_lamp_post',
    'sidewalk_recycling_station',
    'city_parking_meter_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_slate', 'civic_cobalt', 'eco_forest'], 'metro_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelterWidth = clamp(options.shelterWidth, 2.8, 4.4, 3.6);
  const hasAdLightbox = options.hasAdLightbox !== undefined ? Boolean(options.hasAdLightbox) : true;
  const hasSolarAndTotem = options.hasSolarAndTotem !== undefined ? Boolean(options.hasSolarAndTotem) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, shelterWidth, hasAdLightbox, hasSolarAndTotem, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_slate:  { frame: '#363E48', steel: '#B4C0CC', accent: '#2F6FD6', wood: '#9C6B3F', concrete: '#838A94', tactile: '#E5B43C', glow: '#00E5FF', posterBg: '#19324D' },
    civic_cobalt: { frame: '#294875', steel: '#C2CDD8', accent: '#E07A2F', wood: '#8D5B34', concrete: '#8A8F98', tactile: '#E8B838', glow: '#FF9E2C', posterBg: '#1E3A5F' },
    eco_forest:   { frame: '#2F4D3E', steel: '#B8C4BC', accent: '#4CA65A', wood: '#A47544', concrete: '#878C86', tactile: '#E5B43C', glow: '#76FF9B', posterBg: '#1C4435' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totemExtraW = hasSolarAndTotem ? 0.92 : 0.24;
  const rightExtraW = hasAdLightbox ? 0.34 : 0.24;
  const plinthRawW = shelterWidth + totemExtraW + rightExtraW;
  const shelterCenterX = (rightExtraW - totemExtraW) * 0.5 * S;

  const L = strictLayout({
    S,
    hasAdLightbox,
    hasSolarAndTotem,
    shelterW: shelterWidth * S,
    shelterCenterX,
    plinthW: plinthRawW * S,
    plinthH: 0.14 * S,
    plinthD: 1.92 * S,
    postH: 2.28 * S,
    postW: 0.12 * S,
    backZ: -0.62 * S,
    roofW: (shelterWidth + 0.36) * S,
    roofY: 2.38 * S,
    roofTopY: 2.58 * S,
    roofRearZ: -0.82 * S,
    roofFrontZ: 0.86 * S,
    benchW: (shelterWidth - (hasAdLightbox ? 1.16 : 0.72)) * S,
    benchCenterX: shelterCenterX + (hasAdLightbox ? 0.22 : 0) * S,
    benchZ: -0.14 * S,
    benchSeatY: 0.58 * S,
    lightboxX: shelterCenterX - (shelterWidth * 0.5 - 0.16) * S,
    lightboxW: 0.22 * S,
    lightboxH: 2.12 * S,
    lightboxD: 1.18 * S,
    totemX: shelterCenterX + (shelterWidth * 0.5 + 0.44) * S,
    totemZ: 0.22 * S,
    binX: shelterCenterX + (shelterWidth * 0.5 + 0.44) * S,
    binZ: -0.44 * S
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matConcrete = makeMat('mat_shelter_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
  const matTactile = makeMat('mat_shelter_tactile', 'secondary_trim', { color: pal.tactile, roughness: 0.78, metalness: 0.04, microKind: 'rubber' });
  const matFrame = makeMat('mat_shelter_frame', 'metal_hardware', { color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matSteel = makeMat('mat_shelter_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matAccent = makeMat('mat_shelter_accent', 'primary_surface', { color: pal.accent, roughness: 0.42, metalness: 0.14 });
  const matWood = makeMat('mat_shelter_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matDarkTrim = makeMat('mat_shelter_dark_trim', 'secondary_trim', { color: '#272D35', roughness: 0.52, metalness: 0.22, microKind: 'panel_lines' });
  const matSolar = makeMat('mat_shelter_solar', 'secondary_trim', { color: '#1B2D48', roughness: 0.18, metalness: 0.42, microKind: 'panel_lines' });
  const matGlass = makeMat('mat_shelter_glass', 'glass_clear', {
    color: '#9AD8F0', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_shelter_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shelter_frame) matByName.mat_shelter_frame.color.set(p.frame);
    if (matByName.mat_shelter_steel) matByName.mat_shelter_steel.color.set(p.steel);
    if (matByName.mat_shelter_accent) matByName.mat_shelter_accent.color.set(p.accent);
    if (matByName.mat_shelter_wood) matByName.mat_shelter_wood.color.set(p.wood);
    if (matByName.mat_shelter_concrete) matByName.mat_shelter_concrete.color.set(p.concrete);
    if (matByName.mat_shelter_tactile) matByName.mat_shelter_tactile.color.set(p.tactile);
    if (matByName.mat_shelter_led) {
      matByName.mat_shelter_led.color.set(gHex);
      setDayEmissive(matByName.mat_shelter_led, gHex, 0.22);
      setNightEmissive(matByName.mat_shelter_led, gHex, 1.55);
    }
  });

  // 1. Sidewalk Plinth & Tactile Curb Strip
  const plinthMesh = markNamedPart(makeMesh('shelter_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, 2, smooth), matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const tactileStrip = makeMesh('curb_tactile_strip', makeRoundedBox(L.plinthW - 0.16 * S, 0.022 * S, 0.20 * S, 0.008 * S, 1, 2.6), matTactile);
  tactileStrip.position.set(0, L.plinthH + 0.004 * S, L.plinthD * 0.5 - 0.16 * S);
  animGroup.add(tactileStrip);

  // 2. Rear Structural Columns, Base Flanges & Service Box
  const postBaseY = L.plinthH - 0.015 * S;
  const colPositionsX = [
    L.shelterCenterX - L.shelterW * 0.5 + 0.08 * S,
    L.shelterCenterX,
    L.shelterCenterX + L.shelterW * 0.5 - 0.08 * S
  ];
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW * 1.15, 0.024 * S, 2, smooth));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.85, 0.055 * S, L.postW * 1.95, 0.012 * S, 1, 2.6));
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 6, 5);

  const backWallNodes = [];
  for (const [idx, px] of colPositionsX.entries()) {
    const post = markNamedPart(makeMesh(`shelter_post_${idx + 1}`, postGeo, matFrame));
    post.position.set(px, postBaseY + L.postH * 0.5, L.backZ);
    animGroup.add(post);
    backWallNodes.push(post);

    const flange = makeMesh(`post_flange_${idx + 1}`, flangeGeo, matSteel);
    flange.position.set(px, L.plinthH + 0.02 * S, L.backZ);
    animGroup.add(flange);

    for (const bx of [-0.068 * S, 0.068 * S]) {
      const bolt = makeMesh(`post_bolt_${idx + 1}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matDarkTrim);
      bolt.position.set(px + bx, L.plinthH + 0.048 * S, L.backZ + 0.072 * S);
      animGroup.add(bolt);
    }
  }
  postGeo.dispose(); flangeGeo.dispose(); boltGeo.dispose();

  const serviceBox = makeMesh('rear_service_box', makeRecessedPanel(0.32 * S, 0.44 * S, 0.14 * S, 0.03 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }), matDarkTrim);
  serviceBox.position.set(L.shelterCenterX, L.plinthH + 0.72 * S, L.backZ - L.postW * 0.58 - 0.05 * S);
  animGroup.add(serviceBox);

  // 3. Rear Tempered Glass Windscreen, Rails, Clamps & Route Map Board
  const railSpanW = L.shelterW - 0.18 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.065 * S, 0.072 * S, 0.014 * S, 1, 2.6));
  const botRailY = L.plinthH + 0.24 * S;
  const topRailY = L.plinthH + L.postH - 0.18 * S;
  for (const [rTag, ry] of [['bot', botRailY], ['top', topRailY]]) {
    const rail = makeMesh(`rear_rail_${rTag}`, railGeo, matSteel);
    rail.position.set(L.shelterCenterX, ry, L.backZ);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const bayW = (L.shelterW * 0.5) - 0.18 * S;
  const glassH = topRailY - botRailY - 0.04 * S;
  const glassCenterY = (botRailY + topRailY) * 0.5;
  const rearGlassGeo = makeRoundedBox(bayW, glassH, 0.024 * S, 0.006 * S, 1, 2.5);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.065 * S, 0.056 * S, 0.012 * S, 1, 2.6));

  for (const [bIdx, sgn] of [[-1, -1], [1, 1]].entries()) {
    const bx = L.shelterCenterX + sgn[0] * (L.shelterW * 0.25 - 0.04 * S);
    const glass = makeMesh(`rear_glass_${bIdx + 1}`, rearGlassGeo, matGlass, false);
    glass.position.set(bx, glassCenterY, L.backZ);
    animGroup.add(glass);
    backWallNodes.push(glass);

    for (const cy of [botRailY + 0.28 * S, topRailY - 0.28 * S]) {
      const clampM = makeMesh(`rear_glass_clamp_${bIdx + 1}_${cy > glassCenterY ? 't' : 'b'}`, clampGeo, matSteel);
      clampM.position.set(bx + sgn[0] * (bayW * 0.44), cy, L.backZ);
      animGroup.add(clampM);
    }
  }
  rearGlassGeo.dispose(); clampGeo.dispose();

  const mapFrame = markNamedPart(makeMesh('route_map_frame', makeRecessedPanel(0.76 * S, 0.94 * S, 0.08 * S, 0.045 * S, 0.028 * S, 0.012 * S), matFrame));
  mapFrame.position.set(L.shelterCenterX, glassCenterY + 0.12 * S, L.backZ + 0.048 * S);
  animGroup.add(mapFrame);

  const matRouteMap = makeCanvasDecal('mat_shelter_route_map', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(0, 0, w, 78);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('METRO TRANSIT MAP', 24, 52, w - 48);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(46, 150); ctx2d.lineTo(180, 150); ctx2d.lineTo(250, 260); ctx2d.lineTo(440, 260);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E04F5F';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 360); ctx2d.lineTo(210, 360); ctx2d.lineTo(290, 175); ctx2d.lineTo(455, 175);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#36A85A';
    ctx2d.beginPath();
    ctx2d.moveTo(110, 440); ctx2d.lineTo(110, 220); ctx2d.lineTo(390, 420);
    ctx2d.stroke();
    for (const [sx, sy] of [[110, 150], [250, 260], [290, 175], [390, 420], [180, 360]]) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath(); ctx2d.arc(sx, sy, 13, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.strokeStyle = '#222A35'; ctx2d.lineWidth = 5; ctx2d.stroke();
    }
    ctx2d.fillStyle = '#26303D';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('M14 EXPRESS · 05:30 - 23:45', 24, h - 28, w - 48);
  }, { width: 512, height: 512, roughness: 0.24, metalness: 0.04, transparent: false, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.05, nightEmissive: '#E6F4FF', nightEmissiveIntensity: 0.45 });
  mountSurfaceDecal('route_map_decal', mapFrame, matRouteMap, [0.64 * S, 0.82 * S], {
    face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 4. Left Side Windscreen Panel (+X side of shelter)
  const leftSideX = L.shelterCenterX + L.shelterW * 0.5 - 0.08 * S;
  const sideFrontPost = makeMesh('side_post_l_front', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.postH, 0.085 * S, 0.018 * S, 1, 2.6)), matFrame);
  sideFrontPost.position.set(leftSideX, postBaseY + L.postH * 0.5, 0.36 * S);
  animGroup.add(sideFrontPost);

  const sideFlange = makeMesh('side_flange_l_front', makeRoundedBox(0.16 * S, 0.048 * S, 0.16 * S, 0.010 * S, 1, 2.6), matSteel);
  sideFlange.position.set(leftSideX, L.plinthH + 0.018 * S, 0.36 * S);
  animGroup.add(sideFlange);

  const sideSpanD = 0.36 * S - L.backZ - 0.12 * S;
  const sideCenterZ = (0.36 * S + L.backZ) * 0.5;
  const sideGlass = makeMesh('side_glass_l', makeRoundedBox(0.024 * S, glassH, sideSpanD, 0.006 * S, 1, 2.5), matGlass, false);
  sideGlass.position.set(leftSideX, glassCenterY, sideCenterZ);
  animGroup.add(sideGlass);

  for (const [sTag, sy] of [['bot', botRailY], ['top', topRailY]]) {
    const sRail = makeMesh(`side_rail_l_${sTag}`, makeRoundedBox(0.062 * S, 0.062 * S, sideSpanD + 0.08 * S, 0.012 * S, 1, 2.6), matSteel);
    sRail.position.set(leftSideX, sy, sideCenterZ);
    animGroup.add(sRail);
  }

  // 5. Cantilevered Aerodynamic Roof Canopy, Ribs, Skylight & Underside LED Bar
  const roofProfilePts = [
    [L.roofRearZ, 0.02 * S],
    [L.roofRearZ + 0.12 * S, 0.14 * S],
    [-0.10 * S, 0.20 * S],
    [0.52 * S, 0.16 * S],
    [L.roofFrontZ, 0.08 * S],
    [L.roofFrontZ - 0.04 * S, -0.01 * S],
    [0.10 * S, 0.04 * S],
    [L.roofRearZ + 0.06 * S, -0.03 * S]
  ];
  const roofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(roofProfilePts, L.roofW, 0.026 * S, {
    axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const roofMesh = markNamedPart(makeMesh('shelter_canopy_deck', roofGeo, matFrame));
  roofMesh.position.set(L.shelterCenterX, L.roofY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const frontFascia = makeMesh('canopy_front_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.04 * S, 0.095 * S, 0.065 * S, 0.016 * S, 1, 2.6)), matAccent);
  frontFascia.position.set(L.shelterCenterX, L.roofY + 0.045 * S, L.roofFrontZ + 0.01 * S);
  animGroup.add(frontFascia);

  const skylightFrame = makeMesh('canopy_skylight_frame', makeRecessedPanel(L.roofW * 0.68, 0.07 * S, 0.72 * S, 0.06 * S, 0.035 * S, 0.012 * S, { upAxis: '+y' }), matSteel);
  skylightFrame.position.set(L.shelterCenterX, L.roofY + 0.175 * S, 0.04 * S);
  animGroup.add(skylightFrame);

  const skylightGlass = makeMesh('canopy_skylight_glass', makeRoundedBox(L.roofW * 0.62, 0.022 * S, 0.60 * S, 0.006 * S, 1, 2.5), matGlass, false);
  skylightGlass.position.set(L.shelterCenterX, L.roofY + 0.185 * S, 0.04 * S);
  animGroup.add(skylightGlass);

  const ribGeo = makeRoundedBox(0.068 * S, 0.095 * S, 1.48 * S, 0.016 * S, 1, 2.5);
  for (const [rIdx, rx] of colPositionsX.entries()) {
    const rib = makeMesh(`canopy_rib_${rIdx + 1}`, ribGeo, matSteel);
    rib.position.set(rx, L.roofY - 0.03 * S, 0.02 * S);
    animGroup.add(rib);
    makeStrutBetween(`canopy_brace_${rIdx + 1}`, [rx, L.roofY - 0.36 * S, L.backZ + 0.02 * S], [rx, L.roofY - 0.03 * S, 0.28 * S], 0.028 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
  }
  ribGeo.dispose();

  const ledHousing = makeMesh('canopy_led_housing', makeRoundedBox(L.roofW * 0.76, 0.042 * S, 0.14 * S, 0.010 * S, 1, 2.5), matDarkTrim);
  ledHousing.position.set(L.shelterCenterX, L.roofY - 0.01 * S, 0.16 * S);
  const ledStrip = markNamedPart(makeMesh('canopy_led_strip', makeRoundedBox(L.roofW * 0.72, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.5), matGlow, false));
  ledStrip.position.set(L.shelterCenterX, L.roofY - 0.032 * S, 0.16 * S);
  animGroup.add(ledHousing, ledStrip);

  // 6. Slatted Wooden Transit Bench with Cast-Steel Legs & Armrests
  const benchNodes = [];
  const benchLegX = L.benchW * 0.40;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.benchSeatY - L.plinthH + 0.02 * S, 0.44 * S, 0.018 * S, 1, 2.6));
  for (const [lIdx, sx] of [-1, 1].entries()) {
    const bLeg = makeMesh(`bench_leg_${lIdx + 1}`, legGeo, matFrame);
    bLeg.position.set(L.benchCenterX + sx * benchLegX, L.plinthH + (L.benchSeatY - L.plinthH) * 0.5 - 0.01 * S, L.benchZ);
    animGroup.add(bLeg);
    benchNodes.push(bLeg);
  }
  legGeo.dispose();

  const seatSlatGeo = makeRoundedBox(L.benchW, 0.048 * S, 0.125 * S, 0.014 * S, 1, 2.5);
  for (const [sIdx, dz] of [-0.145 * S, 0, 0.145 * S].entries()) {
    const slat = markNamedPart(makeMesh(`bench_seat_slat_${sIdx + 1}`, seatSlatGeo, matWood));
    slat.position.set(L.benchCenterX, L.benchSeatY, L.benchZ + dz);
    animGroup.add(slat);
    benchNodes.push(slat);
  }
  seatSlatGeo.dispose();

  const backSlatGeo = makeRoundedBox(L.benchW, 0.115 * S, 0.042 * S, 0.012 * S, 1, 2.5);
  for (const [bIdx, dy] of [0.22 * S, 0.37 * S].entries()) {
    const bSlat = makeMesh(`bench_back_slat_${bIdx + 1}`, backSlatGeo, matWood);
    bSlat.position.set(L.benchCenterX, L.benchSeatY + dy, L.benchZ - 0.22 * S);
    bSlat.rotation.x = -0.14;
    animGroup.add(bSlat);
    benchNodes.push(bSlat);
  }
  backSlatGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.18 * S, 0.38 * S, 0.014 * S, 1, 2.6));
  for (const [aIdx, ax] of [-L.benchW * 0.47, 0, L.benchW * 0.47].entries()) {
    const arm = makeMesh(`bench_armrest_${aIdx + 1}`, armGeo, matSteel);
    arm.position.set(L.benchCenterX + ax, L.benchSeatY + 0.11 * S, L.benchZ - 0.02 * S);
    animGroup.add(arm);
    benchNodes.push(arm);
  }
  armGeo.dispose();

  // 7. Optional Right-Side Illuminated Ad Lightbox Cabinet (hasAdLightbox)
  if (L.hasAdLightbox) {
    const lbCenterZ = -0.02 * S;
    const lbCenterY = L.plinthH + L.lightboxH * 0.5 + 0.12 * S;
    const lbBase = makeMesh('lightbox_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.lightboxW + 0.06 * S, 0.16 * S, L.lightboxD + 0.04 * S, 0.02 * S, 1, 2.6)), matDarkTrim);
    lbBase.position.set(L.lightboxX, L.plinthH + 0.065 * S, lbCenterZ);
    animGroup.add(lbBase);

    const lbCabinet = markNamedPart(makeMesh('ad_lightbox_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.lightboxW, L.lightboxH, L.lightboxD, 0.032 * S, 2, smooth)), matFrame));
    lbCabinet.position.set(L.lightboxX, lbCenterY, lbCenterZ);
    animGroup.add(lbCabinet);

    const lbAccentCap = makeMesh('ad_lightbox_cap', makeRoundedBox(L.lightboxW + 0.028 * S, 0.065 * S, L.lightboxD + 0.028 * S, 0.016 * S, 1, 2.6), matAccent);
    lbAccentCap.position.set(L.lightboxX, lbCenterY + L.lightboxH * 0.5 - 0.02 * S, lbCenterZ);
    animGroup.add(lbAccentCap);

    const matAdPoster = makeCanvasDecal('mat_shelter_ad_poster', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.posterBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.accent;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, 138, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.36, 86, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.posterBg;
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('GO', w * 0.5, h * 0.39, 150);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('METRO PASS', w * 0.5, h * 0.72, w - 56);
      ctx2d.fillStyle = '#E6F4FF';
      ctx2d.font = '26px sans-serif';
      ctx2d.fillText('TAP & RIDE CITYWIDE', w * 0.5, h * 0.81, w - 64);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
    }, {
      width: 512, height: 512, roughness: 0.16, metalness: 0.05, transparent: false,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    mountSurfaceDecal('ad_poster_outer', lbCabinet, matAdPoster, [L.lightboxD * 0.84, L.lightboxH * 0.82], {
      face: '-x', surfaceOffset: 0.008 * S, parent: animGroup
    });
    mountSurfaceDecal('ad_poster_inner', lbCabinet, matAdPoster, [L.lightboxD * 0.84, L.lightboxH * 0.82], {
      face: '+x', surfaceOffset: 0.008 * S, parent: animGroup
    });

    addAutoCollider([lbBase, lbCabinet], { name: 'col_shelter_lightbox', type: 'box', parentNode: animGroup, layer: 'prop' });
  }

  // 8. Optional Rooftop Solar Array, Bus Stop Route Totem & Street Waste Bin (hasSolarAndTotem)
  if (L.hasSolarAndTotem) {
    const solarPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW * 0.36, 0.052 * S, 0.58 * S, 0.012 * S, 1, 2.5));
    for (const [spIdx, sx] of [-L.roofW * 0.24, L.roofW * 0.24].entries()) {
      const sp = makeMesh(`roof_solar_panel_${spIdx + 1}`, solarPanelGeo, matSolar);
      sp.position.set(L.shelterCenterX + sx, L.roofY + 0.23 * S, -0.22 * S);
      sp.rotation.x = 0.16;
      animGroup.add(sp);
      makeStrutBetween(`solar_mount_${spIdx + 1}`, [L.shelterCenterX + sx, L.roofY + 0.14 * S, -0.22 * S], [L.shelterCenterX + sx, L.roofY + 0.22 * S, -0.22 * S], 0.028 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    }
    solarPanelGeo.dispose();

    const rPole = 0.044 * S;
    const poleH = 2.68 * S;
    const totemPole = markNamedPart(makeMesh('bus_totem_pole', new THREE.CylinderGeometry(rPole, rPole * 1.12, poleH, 12), matSteel));
    totemPole.position.set(L.totemX, L.plinthH + poleH * 0.5 - 0.015 * S, L.totemZ);
    animGroup.add(totemPole);

    const totemBase = makeMesh('bus_totem_base', makeRoundedBox(0.24 * S, 0.065 * S, 0.24 * S, 0.016 * S, 1, 2.6), matDarkTrim);
    totemBase.position.set(L.totemX, L.plinthH + 0.025 * S, L.totemZ);
    animGroup.add(totemBase);

    const signHead = markNamedPart(makeMesh('bus_stop_sign_head', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.46 * S, 0.095 * S, 0.08 * S, 2, smooth)), matAccent));
    signHead.position.set(L.totemX, L.plinthH + poleH - 0.04 * S, L.totemZ);
    animGroup.add(signHead);

    const matBusSign = makeCanvasDecal('mat_bus_stop_sign', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.accent;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(76, 62, 104, 82);
      ctx2d.fillStyle = pal.accent;
      ctx2d.fillRect(88, 74, 80, 38);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BUS', w * 0.5, 206, w - 48);
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.06, transparent: false, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55 });
    mountSurfaceDecal('bus_sign_front', signHead, matBusSign, [0.38 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });
    mountSurfaceDecal('bus_sign_back', signHead, matBusSign, [0.38 * S, 0.38 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: animGroup });

    const ledBox = markNamedPart(makeMesh('arrival_led_box', makeRecessedPanel(0.44 * S, 0.26 * S, 0.12 * S, 0.03 * S, 0.03 * S, 0.012 * S), matDarkTrim));
    ledBox.position.set(L.totemX, L.plinthH + 1.88 * S, L.totemZ + 0.03 * S);
    animGroup.add(ledBox);

    const matArrivalLed = makeCanvasDecal('mat_arrival_led_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B131E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#FFAE2B';
      ctx2d.font = 'bold 34px monospace';
      ctx2d.fillText('M14   2 MIN', 18, 54, w - 36);
      ctx2d.fillStyle = '#4CE8FF';
      ctx2d.fillText('X08   7 MIN', 18, 102, w - 36);
    }, { width: 256, height: 128, roughness: 0.16, metalness: 0.08, transparent: false, dayEmissive: '#FFAE2B', dayEmissiveIntensity: 0.55, nightEmissive: '#FFAE2B', nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('arrival_led_decal', ledBox, matArrivalLed, [0.36 * S, 0.18 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });

    const rBin = 0.20 * S;
    const binBodyGeo = makeLatheProfile([
      [0, 0], [rBin * 0.86, 0], [rBin, 0.06 * S], [rBin, 0.64 * S], [rBin * 0.92, 0.68 * S], [0, 0.68 * S]
    ], 14);
    const binBody = markNamedPart(makeMesh('street_waste_bin', binBodyGeo, matFrame));
    binBody.position.set(L.binX, L.plinthH - 0.01 * S, L.binZ);
    animGroup.add(binBody);
    binBodyGeo.dispose();

    const binHood = makeMesh('waste_bin_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.36 * S, 0.06 * S, 2, 2.4)), matAccent);
    binHood.position.set(L.binX, L.plinthH + 0.72 * S, L.binZ);
    animGroup.add(binHood);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [L.shelterCenterX, L.plinthH, L.plinthD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.shelterCenterX, L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.benchCenterX - L.benchW * 0.26, L.benchSeatY + 0.025 * S, L.benchZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.benchCenterX + L.benchW * 0.26, L.benchSeatY + 0.025 * S, L.benchZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, { name: 'col_shelter_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(roofMesh, { name: 'col_shelter_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(backWallNodes, { name: 'col_shelter_backwall', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(benchNodes, { name: 'col_shelter_bench', type: 'box', parentNode: animGroup, layer: 'prop' });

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