// Asset: urban_transit_shelter | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Civic Transit Shelter
// Features: Cantilevered canopy, tempered glass windbreaks, slatted bench, ad lightbox, solar array & totem pole

export const meta = {
  id: 'urban_transit_shelter',
  name: 'Urban Transit Shelter',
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
  affordances: ['placeable_floor', 'night_signage', 'seating_shelter', 'customizable_colorway'],
  sceneTags: ['urban', 'transit', 'shelter', 'bus_stop', 'signage', 'city', 'street_furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Roof center mount for status beacons, antennas, or rooftop signage',
    interior_socket: 'Under-canopy bench area for commuters, luggage, or street props',
    slot_1: 'Front-right curbside slot for smart kiosks, bike racks, or route flags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_slate',
      options: ['metro_slate', 'civic_cobalt', 'eco_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shelterWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.8,
      min: 3.2,
      max: 4.6,
      step: 0.2
    },
    hasAdLightbox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarRoofAndBin: {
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
      values: { colorway: 'metro_slate', accentColor: '', shelterWidth: 3.8, hasAdLightbox: true, hasSolarRoofAndBin: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Stop',
      values: { colorway: 'metro_slate', accentColor: '', shelterWidth: 3.2, hasAdLightbox: false, hasSolarRoofAndBin: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Civic Hub',
      values: { colorway: 'civic_cobalt', accentColor: '', shelterWidth: 4.6, hasAdLightbox: true, hasSolarRoofAndBin: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Commuter Stop',
      values: { colorway: 'civic_cobalt', accentColor: '#00E5FF', shelterWidth: 3.8, hasAdLightbox: true, hasSolarRoofAndBin: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Eco Solar Pavilion',
      values: { colorway: 'eco_timber', accentColor: '#FF9E2C', shelterWidth: 4.2, hasAdLightbox: false, hasSolarRoofAndBin: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'smart_transit_ticket_kiosk',
    'illuminated_street_lamp_post',
    'modular_city_sidewalk_bench',
    'digital_route_information_totem'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_slate', 'civic_cobalt', 'eco_timber'], 'metro_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelterWidth = clamp(options.shelterWidth, 3.2, 4.6, 3.8);
  const hasAdLightbox = options.hasAdLightbox !== undefined ? Boolean(options.hasAdLightbox) : true;
  const hasSolarRoofAndBin = options.hasSolarRoofAndBin !== undefined ? Boolean(options.hasSolarRoofAndBin) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, shelterWidth, hasAdLightbox, hasSolarRoofAndBin, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_slate:  { frame: '#3A424E', trim: '#8F9BA8', wood: '#9C6B3F', concrete: '#7D848E', tactile: '#E8B838', solar: '#1E3352', glow: '#00E5FF' },
    civic_cobalt: { frame: '#274C82', trim: '#B8C4D0', wood: '#8B5E38', concrete: '#777F8A', tactile: '#F2C14E', solar: '#1A2B48', glow: '#40E0FF' },
    eco_timber:   { frame: '#3E4A42', trim: '#B89B72', wood: '#A67243', concrete: '#85837B', tactile: '#E6A835', solar: '#1D3A4A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const shelterW = shelterWidth * S;
  const plinthW = shelterW + 1.15 * S;
  const plinthH = 0.14 * S;
  const plinthD = 2.05 * S;
  const colH = 2.40 * S;
  const backZ = -0.56 * S;
  const frameHalfW = (shelterWidth * 0.5 - 0.24) * S;
  const roofW = shelterW + 0.34 * S;
  const roofD = 1.82 * S;
  const roofY = plinthH + colH + 0.04 * S;
  const roofTilt = -0.055;

  const L = strictLayout({
    S, shelterW, plinthW, plinthH, plinthD, colH, backZ, frameHalfW,
    roofW, roofD, roofY, roofTilt, hasAdLightbox, hasSolarRoofAndBin
  });

  const matConcrete = makeMat('mat_shelter_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02
  });
  const matFrame = makeMat('mat_shelter_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_shelter_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_shelter_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matTactile = makeMat('mat_shelter_tactile', 'primary_surface', {
    color: pal.tactile, roughness: 0.62, metalness: 0.04
  });
  const matSolar = makeMat('mat_shelter_solar', 'primary_surface', {
    color: pal.solar, roughness: 0.18, metalness: 0.44, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_shelter_glass', 'glass_clear', {
    color: '#9AD8F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_shelter_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matRouteDecal = makeCanvasDecal('mat_shelter_route_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(22, 24, 96, h - 48);
    ctx2d.fillStyle = '#0F151D';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('M42', 70, h * 0.52, 84);
    ctx2d.fillStyle = '#F4F8FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CENTRAL STATION', 136, h * 0.38, 250);
    ctx2d.fillStyle = '#FFBE42';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('NEXT BUS  3 MIN', 136, h * 0.72, 250);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w - 46, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matMapDecal = makeCanvasDecal('mat_shelter_city_map', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3F6FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.frame;
    ctx2d.fillRect(0, 0, w, 86);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO TRANSIT MAP', w * 0.5, 44, w - 48);

    ctx2d.strokeStyle = '#DCE4EE';
    ctx2d.lineWidth = 4;
    for (let g = 110; g < h - 70; g += 56) {
      ctx2d.beginPath(); ctx2d.moveTo(28, g); ctx2d.lineTo(w - 28, g); ctx2d.stroke();
    }
    for (let gx = 48; gx < w - 28; gx += 68) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 100); ctx2d.lineTo(gx, h - 76); ctx2d.stroke();
    }

    const lines = [
      { col: '#2F6FD6', pts: [[56, 156], [190, 232], [330, 232], [456, 166]] },
      { col: '#E04848', pts: [[84, 408], [190, 232], [312, 336], [448, 382]] },
      { col: '#2FA36B', pts: [[64, 286], [250, 286], [330, 232], [412, 126]] }
    ];
    for (const ln of lines) {
      ctx2d.strokeStyle = ln.col;
      ctx2d.lineWidth = 14;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.beginPath();
      ln.pts.forEach((pt, idx) => (idx === 0 ? ctx2d.moveTo(pt[0], pt[1]) : ctx2d.lineTo(pt[0], pt[1])));
      ctx2d.stroke();
      for (const pt of ln.pts) {
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath(); ctx2d.arc(pt[0], pt[1], 11, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#1E2530';
        ctx2d.lineWidth = 4;
        ctx2d.stroke();
      }
    }

    ctx2d.fillStyle = '#1F2937';
    ctx2d.fillRect(24, h - 66, w - 48, 44);
    ctx2d.fillStyle = '#FFBE42';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ZONE A  •  YOU ARE HERE', w * 0.5, h - 44, w - 80);
  }, {
    width: 512, height: 512, roughness: 0.24, metalness: 0.04, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#E6F4FF', nightEmissiveIntensity: 0.92
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shelter_frame) matByName.mat_shelter_frame.color.set(p.frame);
    if (matByName.mat_shelter_trim) matByName.mat_shelter_trim.color.set(p.trim);
    if (matByName.mat_shelter_wood) matByName.mat_shelter_wood.color.set(p.wood);
    if (matByName.mat_shelter_concrete) matByName.mat_shelter_concrete.color.set(p.concrete);
    if (matByName.mat_shelter_tactile) matByName.mat_shelter_tactile.color.set(p.tactile);
    if (matByName.mat_shelter_solar) matByName.mat_shelter_solar.color.set(p.solar);
    if (matByName.mat_shelter_glow) {
      matByName.mat_shelter_glow.color.set(gHex);
      setDayEmissive(matByName.mat_shelter_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_shelter_glow, gHex, 1.55);
    }
    if (matByName.mat_shelter_route_display) {
      setDayEmissive(matByName.mat_shelter_route_display, gHex, 0.30);
      setNightEmissive(matByName.mat_shelter_route_display, gHex, 1.15);
    }
    if (matByName.mat_shelter_city_map) {
      setDayEmissive(matByName.mat_shelter_city_map, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_shelter_city_map, '#E6F4FF', 0.92);
    }
  });

  const smooth = roleProfile.smoothness || 2.45;
  const plinth = markNamedPart(makeMesh(
    'shelter_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, 2, smooth),
    matConcrete
  ));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const tactileW = L.plinthW - 0.30 * S;
  const tactileStrip = markNamedPart(makeMesh(
    'shelter_tactile_strip',
    makeRoundedBox(tactileW, 0.024 * S, 0.22 * S, 0.008 * S, 1, 2.5),
    matTactile
  ));
  tactileStrip.position.set(0, L.plinthH + 0.004 * S, L.plinthD * 0.5 - 0.18 * S);
  animGroup.add(tactileStrip);

  const ribGeo = makeRoundedBox(0.28 * S, 0.014 * S, 0.14 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const rx = -tactileW * 0.40 + (i / 5) * tactileW * 0.80;
    const rib = makeMesh(`tactile_rib_${i + 1}`, ribGeo, matTactile);
    rib.position.set(rx, L.plinthH + 0.016 * S, L.plinthD * 0.5 - 0.18 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rearCurb = makeMesh(
    'shelter_rear_drain_grate',
    makeRoundedBox(L.shelterW - 0.20 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.5),
    matTrim
  );
  rearCurb.position.set(0, L.plinthH + 0.004 * S, -L.plinthD * 0.5 + 0.15 * S);
  animGroup.add(rearCurb);

  const colXs = [-L.frameHalfW, 0, L.frameHalfW];
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.colH, 0.14 * S, 0.024 * S, 2, 2.5));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.08 * S, 0.23 * S, 0.018 * S, 1, 2.5));
  const rafterPts = [
    [-0.14 * S, -0.10 * S],
    [1.36 * S, 0.01 * S],
    [1.36 * S, 0.10 * S],
    [-0.14 * S, 0.12 * S]
  ];
  const rafterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rafterPts, 0.085 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 1
  }));

  for (const [ci, cx] of colXs.entries()) {
    const tag = ci === 0 ? 'r' : (ci === 1 ? 'mid' : 'l');
    const col = markNamedPart(makeMesh(`shelter_col_${tag}`, colGeo, matFrame));
    col.position.set(cx, L.plinthH + L.colH * 0.5 - 0.015 * S, L.backZ);
    animGroup.add(col);

    const flange = makeMesh(`shelter_col_flange_${tag}`, flangeGeo, matTrim);
    flange.position.set(cx, L.plinthH + 0.032 * S, L.backZ);
    animGroup.add(flange);

    const rafter = makeMesh(`shelter_rafter_${tag}`, rafterGeo, matFrame);
    rafter.position.set(cx, L.plinthH + L.colH - 0.08 * S, L.backZ);
    animGroup.add(rafter);

    makeStrutBetween(
      `shelter_gusset_${tag}`,
      [cx, L.plinthH + L.colH - 0.52 * S, L.backZ + 0.04 * S],
      [cx, L.plinthH + L.colH - 0.08 * S, L.backZ + 0.56 * S],
      0.026 * S, matTrim, { parent: animGroup, embed: 0.025 * S }
    );
  }
  colGeo.dispose(); flangeGeo.dispose(); rafterGeo.dispose();

  const railW = L.frameHalfW * 2 - 0.04 * S;
  const topRail = makeMesh('shelter_rear_top_rail', makeRoundedBox(railW, 0.08 * S, 0.085 * S, 0.016 * S, 1, 2.5), matFrame);
  topRail.position.set(0, L.plinthH + L.colH - 0.24 * S, L.backZ);
  const botRail = makeMesh('shelter_rear_bot_rail', makeRoundedBox(railW, 0.08 * S, 0.085 * S, 0.016 * S, 1, 2.5), matFrame);
  botRail.position.set(0, L.plinthH + 0.24 * S, L.backZ);
  animGroup.add(topRail, botRail);

  const bayW = L.frameHalfW - 0.14 * S;
  const glassH = L.colH - 0.54 * S;
  const backGlassGeo = makeRoundedBox(bayW, glassH, 0.024 * S, 0.006 * S, 1, 2.6);
  const stripeGeo = makeRoundedBox(bayW - 0.06 * S, 0.075 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const clampGeo = makeRoundedBox(0.06 * S, 0.07 * S, 0.065 * S, 0.010 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const gx = sgn * (L.frameHalfW * 0.5);
    const gPane = markNamedPart(makeMesh(`shelter_back_glass_${sgn > 0 ? 'l' : 'r'}`, backGlassGeo, matGlass, false));
    gPane.position.set(gx, L.plinthH + 0.24 * S + glassH * 0.5, L.backZ);
    animGroup.add(gPane);

    const stripe = makeMesh(`shelter_glass_stripe_${sgn > 0 ? 'l' : 'r'}`, stripeGeo, matTrim, false);
    stripe.position.set(gx, L.plinthH + 1.18 * S, L.backZ + 0.020 * S);
    animGroup.add(stripe);

    for (const cy of [L.plinthH + 0.56 * S, L.plinthH + L.colH - 0.56 * S]) {
      const c1 = makeMesh(`glass_clamp_${sgn > 0 ? 'l' : 'r'}_${cy > 1.2 * S ? 't' : 'b'}`, clampGeo, matTrim);
      c1.position.set(gx + sgn * (bayW * 0.5 - 0.02 * S), cy, L.backZ);
      animGroup.add(c1);
    }
  }
  backGlassGeo.dispose(); stripeGeo.dispose(); clampGeo.dispose();

  const sideFrontZ = 0.42 * S;
  const frontPostR = markNamedPart(makeMesh(
    'shelter_front_post_r',
    bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, L.colH - 0.04 * S, 0.10 * S, 0.020 * S, 2, 2.5)),
    matFrame
  ));
  frontPostR.position.set(-L.frameHalfW, L.plinthH + (L.colH - 0.04 * S) * 0.5 - 0.015 * S, sideFrontZ);
  animGroup.add(frontPostR);

  const sideSpanD = sideFrontZ - L.backZ - 0.10 * S;
  const sideMidZ = (sideFrontZ + L.backZ) * 0.5;
  const sideRailGeo = makeRoundedBox(0.068 * S, 0.072 * S, sideSpanD + 0.04 * S, 0.012 * S, 1, 2.5);
  const sideTopR = makeMesh('shelter_side_top_rail_r', sideRailGeo, matFrame);
  sideTopR.position.set(-L.frameHalfW, L.plinthH + L.colH - 0.24 * S, sideMidZ);
  const sideBotR = makeMesh('shelter_side_bot_rail_r', sideRailGeo, matFrame);
  sideBotR.position.set(-L.frameHalfW, L.plinthH + 0.24 * S, sideMidZ);
  animGroup.add(sideTopR, sideBotR);
  sideRailGeo.dispose();

  const sideGlassR = makeMesh(
    'shelter_side_glass_r',
    makeRoundedBox(0.024 * S, glassH, sideSpanD - 0.04 * S, 0.006 * S, 1, 2.6),
    matGlass, false
  );
  sideGlassR.position.set(-L.frameHalfW, L.plinthH + 0.24 * S + glassH * 0.5, sideMidZ);
  animGroup.add(sideGlassR);

  const canopyRoot = markNamedPart(makeMesh(
    'shelter_canopy_roof',
    bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, 0.14 * S, L.roofD, 0.042 * S, 2, 2.45)),
    matFrame
  ));
  canopyRoot.position.set(0, L.roofY, 0.08 * S);
  canopyRoot.rotation.x = L.roofTilt;
  animGroup.add(canopyRoot);

  const roofCap = makeMesh(
    'shelter_roof_cap',
    makeRoundedBox(L.roofW - 0.24 * S, 0.065 * S, L.roofD - 0.24 * S, 0.022 * S, 1, 2.5),
    matTrim
  );
  roofCap.position.set(0, L.roofY + 0.085 * S, 0.08 * S);
  roofCap.rotation.x = L.roofTilt;
  animGroup.add(roofCap);

  const rearGutter = makeMesh(
    'shelter_rear_gutter',
    makeRoundedBox(L.roofW - 0.08 * S, 0.085 * S, 0.11 * S, 0.020 * S, 1, 2.5),
    matTrim
  );
  rearGutter.position.set(0, L.roofY - 0.06 * S, 0.08 * S - L.roofD * 0.5 + 0.02 * S);
  animGroup.add(rearGutter);

  const rPipe = 0.030 * S;
  makeStrutBetween(
    'shelter_downpipe',
    [-L.frameHalfW, L.roofY - 0.06 * S, L.backZ - 0.10 * S],
    [-L.frameHalfW, L.plinthH - 0.01 * S, L.backZ - 0.10 * S],
    rPipe, matTrim, { parent: animGroup, embed: 0.02 * S }
  );

  const ceilingHousing = makeMesh(
    'shelter_ceiling_light_housing',
    makeRoundedBox(L.shelterW * 0.62, 0.055 * S, 0.22 * S, 0.014 * S, 1, 2.5),
    matTrim
  );
  ceilingHousing.position.set(0, L.roofY - 0.075 * S, 0.04 * S);
  ceilingHousing.rotation.x = L.roofTilt;
  animGroup.add(ceilingHousing);

  const ceilingLed = markNamedPart(makeMesh(
    'shelter_ceiling_led',
    makeRoundedBox(L.shelterW * 0.56, 0.028 * S, 0.14 * S, 0.008 * S, 1, 2.6),
    matGlow, false
  ));
  ceilingLed.position.set(0, L.roofY - 0.100 * S, 0.04 * S);
  ceilingLed.rotation.x = L.roofTilt;
  animGroup.add(ceilingLed);

  const displayHousing = markNamedPart(makeMesh(
    'shelter_route_display_housing',
    makeRecessedPanel(1.38 * S, 0.34 * S, 0.12 * S, 0.045 * S, 0.045 * S, 0.014 * S),
    matFrame
  ));
  displayHousing.position.set(0, L.roofY + 0.04 * S, 0.08 * S + L.roofD * 0.5 + 0.02 * S);
  animGroup.add(displayHousing);

  mountSurfaceDecal('shelter_route_screen', displayHousing, matRouteDecal, [1.22 * S, 0.24 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const benchW = L.hasAdLightbox ? L.shelterW * 0.54 : L.shelterW * 0.64;
  const benchCenterX = L.hasAdLightbox ? -0.26 * S : 0;
  const benchZ = -0.14 * S;
  const seatY = L.plinthH + 0.45 * S;

  const benchLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.46 * S, 0.42 * S, 0.016 * S, 1, 2.5));
  const benchArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.20 * S, 0.36 * S, 0.014 * S, 1, 2.5));
  for (const [li, lx] of [-benchW * 0.40, 0, benchW * 0.40].entries()) {
    const leg = makeMesh(`bench_leg_${li + 1}`, benchLegGeo, matFrame);
    leg.position.set(benchCenterX + lx, L.plinthH + 0.22 * S, benchZ);
    animGroup.add(leg);
    if (li !== 1) {
      const arm = makeMesh(`bench_arm_${li === 0 ? 'r' : 'l'}`, benchArmGeo, matTrim);
      arm.position.set(benchCenterX + lx, seatY + 0.11 * S, benchZ - 0.02 * S);
      animGroup.add(arm);
    }
  }
  benchLegGeo.dispose(); benchArmGeo.dispose();

  const seatSlatGeo = makeRoundedBox(benchW, 0.048 * S, 0.115 * S, 0.014 * S, 1, 2.5);
  for (let si = 0; si < 3; si++) {
    const slat = markNamedPart(makeMesh(`bench_seat_slat_${si + 1}`, seatSlatGeo, matWood));
    slat.position.set(benchCenterX, seatY, benchZ - 0.135 * S + si * 0.135 * S);
    animGroup.add(slat);
  }
  seatSlatGeo.dispose();

  const backSlatGeo = makeRoundedBox(benchW, 0.105 * S, 0.042 * S, 0.012 * S, 1, 2.5);
  for (let bi = 0; bi < 2; bi++) {
    const bSlat = makeMesh(`bench_back_slat_${bi + 1}`, backSlatGeo, matWood);
    bSlat.position.set(benchCenterX, seatY + 0.22 * S + bi * 0.155 * S, benchZ - 0.23 * S - bi * 0.022 * S);
    bSlat.rotation.x = -0.14;
    animGroup.add(bSlat);
  }
  backSlatGeo.dispose();

  for (const lx of [-benchW * 0.40, benchW * 0.40]) {
    makeStrutBetween(
      `bench_back_post_${lx > 0 ? 'l' : 'r'}`,
      [benchCenterX + lx, seatY - 0.02 * S, benchZ - 0.19 * S],
      [benchCenterX + lx, seatY + 0.42 * S, benchZ - 0.27 * S],
      0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S }
    );
  }

  if (L.hasAdLightbox) {
    const lbW = 0.22 * S;
    const lbH = L.colH - 0.16 * S;
    const lbD = 1.16 * S;
    const lbX = L.frameHalfW;
    const lbY = L.plinthH + lbH * 0.5 - 0.015 * S;
    const lbZ = 0.06 * S;

    const lbBody = markNamedPart(makeMesh(
      'shelter_ad_lightbox',
      bakeConvexEdgeHighlight(makeRoundedBox(lbW, lbH, lbD, 0.028 * S, 2, 2.5)),
      matFrame
    ));
    lbBody.position.set(lbX, lbY, lbZ);
    animGroup.add(lbBody);

    const lbTrimCap = makeMesh(
      'shelter_ad_lightbox_cap',
      makeRoundedBox(lbW + 0.04 * S, 0.07 * S, lbD + 0.04 * S, 0.018 * S, 1, 2.5),
      matTrim
    );
    lbTrimCap.position.set(lbX, L.plinthH + lbH - 0.02 * S, lbZ);
    animGroup.add(lbTrimCap);

    mountSurfaceDecal('shelter_map_outer', lbBody, matMapDecal, [lbD - 0.18 * S, lbH - 0.34 * S], {
      face: '+x', surfaceOffset: 0.006 * S, parent: animGroup
    });
    mountSurfaceDecal('shelter_map_inner', lbBody, matMapDecal, [lbD - 0.18 * S, lbH - 0.34 * S], {
      face: '-x', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const lbGlowStrip = makeMesh(
      'shelter_lightbox_accent_strip',
      makeRoundedBox(0.06 * S, lbH - 0.24 * S, 0.032 * S, 0.010 * S, 1, 2.6),
      matGlow, false
    );
    lbGlowStrip.position.set(lbX, lbY, lbZ + lbD * 0.5 + 0.010 * S);
    animGroup.add(lbGlowStrip);
  } else {
    const openRailL = makeMesh(
      'shelter_open_side_rail_l',
      makeRoundedBox(0.075 * S, 0.075 * S, 0.88 * S, 0.016 * S, 1, 2.5),
      matTrim
    );
    openRailL.position.set(L.frameHalfW, L.plinthH + 0.92 * S, -0.10 * S);
    const openPostL = makeMesh(
      'shelter_open_post_l',
      makeRoundedBox(0.085 * S, 0.96 * S, 0.085 * S, 0.018 * S, 1, 2.5),
      matFrame
    );
    openPostL.position.set(L.frameHalfW, L.plinthH + 0.47 * S, 0.32 * S);
    animGroup.add(openRailL, openPostL);
  }

  if (L.hasSolarRoofAndBin) {
    const solarW = (L.roofW - 0.65 * S) * 0.46;
    const solarD = 0.78 * S;
    const solarGeo = bakeConvexEdgeHighlight(makeRoundedBox(solarW, 0.055 * S, solarD, 0.014 * S, 1, 2.5));
    const solarBaseY = L.roofY + 0.16 * S;
    for (const sgn of [-1, 1]) {
      const sx = sgn * (solarW * 0.54);
      const panel = markNamedPart(makeMesh(`shelter_solar_panel_${sgn > 0 ? 'l' : 'r'}`, solarGeo, matSolar));
      panel.position.set(sx, solarBaseY + 0.08 * S, 0.06 * S);
      panel.rotation.x = 0.24;
      animGroup.add(panel);

      for (const ox of [-solarW * 0.32, solarW * 0.32]) {
        makeStrutBetween(
          `solar_strut_${sgn > 0 ? 'l' : 'r'}_${ox > 0 ? '1' : '2'}`,
          [sx + ox, L.roofY + 0.06 * S, -0.14 * S],
          [sx + ox, solarBaseY + 0.15 * S, -0.14 * S],
          0.020 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
        );
      }
    }
    solarGeo.dispose();

    const binX = -L.plinthW * 0.5 + 0.32 * S;
    const binZ = 0.12 * S;
    const binH = 0.76 * S;
    const binBody = markNamedPart(makeMesh(
      'shelter_recycling_bin',
      makeRoundedBox(0.40 * S, binH, 0.40 * S, 0.07 * S, 2, 2.4, 1.06),
      matFrame
    ));
    binBody.position.set(binX, L.plinthH + binH * 0.5 - 0.015 * S, binZ);
    animGroup.add(binBody);

    const binHood = makeMesh(
      'shelter_bin_hood',
      makeRecessedPanel(0.44 * S, 0.24 * S, 0.44 * S, 0.055 * S, 0.10 * S, 0.020 * S),
      matTrim
    );
    binHood.position.set(binX, L.plinthH + binH + 0.08 * S, binZ);
    animGroup.add(binHood);

    const totemX = -L.plinthW * 0.5 + 0.24 * S;
    const totemZ = 0.68 * S;
    const rPole = 0.042 * S;
    const totemH = 2.68 * S;

    const totemBase = makeMesh(
      'shelter_totem_base',
      makeRoundedBox(0.22 * S, 0.10 * S, 0.22 * S, 0.022 * S, 1, 2.5),
      matTrim
    );
    totemBase.position.set(totemX, L.plinthH + 0.04 * S, totemZ);
    animGroup.add(totemBase);

    makeStrutBetween(
      'shelter_totem_pole',
      [totemX, L.plinthH - 0.01 * S, totemZ],
      [totemX, L.plinthH + totemH, totemZ],
      rPole, matFrame, { parent: animGroup, embed: 0.02 * S }
    );

    const flagSign = markNamedPart(makeMesh(
      'shelter_bus_flag_sign',
      bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.54 * S, 0.085 * S, 0.022 * S, 2, 2.5)),
      matTactile
    ));
    flagSign.position.set(totemX, L.plinthH + totemH - 0.34 * S, totemZ);
    animGroup.add(flagSign);

    const matBusFlag = makeCanvasDecal('mat_shelter_bus_flag', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C3D7A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(58, 48, w - 116, 102);
      ctx2d.fillStyle = '#1C3D7A';
      ctx2d.fillRect(74, 66, w - 148, 48);
      ctx2d.fillStyle = '#FFBE42';
      ctx2d.beginPath(); ctx2d.arc(88, 134, 12, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.beginPath(); ctx2d.arc(w - 88, 134, 12, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BUS', w * 0.5, h - 54, w - 48);
    }, {
      width: 256, height: 256, roughness: 0.28, metalness: 0.08, transparent: false,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
      nightEmissive: '#DCEEFF', nightEmissiveIntensity: 0.72
    });
    mountSurfaceDecal('shelter_bus_flag_front', flagSign, matBusFlag, [0.38 * S, 0.44 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('shelter_bus_flag_back', flagSign, matBusFlag, [0.38 * S, 0.44 * S], {
      face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const totemBeacon = makeMesh(
      'shelter_totem_beacon',
      makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.030 * S, 1, 2.4),
      matGlow, false
    );
    totemBeacon.position.set(totemX, L.plinthH + totemH + 0.04 * S, totemZ);
    animGroup.add(totemBeacon);
  }

  addSocket('top_stack', animGroup, [0, L.roofY + 0.14 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [benchCenterX, seatY + 0.04 * S, benchZ + 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.5 + 0.24 * S, L.plinthH, 0.68 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinth, { name: 'col_shelter_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(canopyRoot, { name: 'col_shelter_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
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