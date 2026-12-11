// Asset: downtown_bus_shelter | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Downtown civic transit bus shelter with cantilevered canopy, cedar bench, backlit Mupi lightbox, and route pole.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'downtown_bus_shelter',
  name: 'Downtown Bus Shelter',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.4,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'seating_shelter', 'customizable_colorway'],
  sceneTags: ['city', 'downtown', 'bus_shelter', 'transit', 'signage', 'billboard', 'street_furniture', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left transit bench seating position for waiting passengers or bags',
    slot_2: 'Right transit bench seating position for waiting passengers or bags',
    top_stack: 'Top center of the cantilevered canopy roof for solar units, beacons, or rooftop signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_charcoal',
      options: ['metro_charcoal', 'civic_cobalt', 'heritage_bronze']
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
      max: 4.4,
      step: 0.2
    },
    hasLightboxAndPole: {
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
      label: 'Metro Charcoal Shelter',
      values: { colorway: 'metro_charcoal', accentColor: '', shelterWidth: 3.8, hasLightboxAndPole: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Canopy',
      values: { colorway: 'civic_cobalt', accentColor: '', shelterWidth: 3.2, hasLightboxAndPole: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Boulevard Hub',
      values: { colorway: 'heritage_bronze', accentColor: '', shelterWidth: 4.4, hasLightboxAndPole: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Commuter Beacon',
      values: { colorway: 'metro_charcoal', accentColor: '#00E5FF', shelterWidth: 4.0, hasLightboxAndPole: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Civic Glass Pavilion',
      values: { colorway: 'civic_cobalt', accentColor: '#FF9E2C', shelterWidth: 3.6, hasLightboxAndPole: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'downtown_street_lamp',
    'metro_ticket_kiosk',
    'city_crosswalk_signal',
    'urban_trash_recycling_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_charcoal', 'civic_cobalt', 'heritage_bronze'], 'metro_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelterWidth = clamp(options.shelterWidth, 3.2, 4.4, 3.8);
  const hasLightboxAndPole = options.hasLightboxAndPole !== undefined ? Boolean(options.hasLightboxAndPole) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, shelterWidth, hasLightboxAndPole, nightMode, scale: S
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
    metro_charcoal:  { frame: '#343B46', trim: '#B8C4D0', dark: '#232830', stone: '#7C8490', wood: '#9C6B3F', posterBg: '#1D3557', posterAccent: '#00E5FF', glow: '#00E5FF' },
    civic_cobalt:    { frame: '#2957A4', trim: '#DCE4EE', dark: '#1E2D45', stone: '#848B94', wood: '#A87444', posterBg: '#1B4332', posterAccent: '#FF9E2C', glow: '#FF9E2C' },
    heritage_bronze: { frame: '#4D3D34', trim: '#D4A24C', dark: '#2E2520', stone: '#8C857A', wood: '#86542D', posterBg: '#4A1F2B', posterAccent: '#FFBE42', glow: '#FFBE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_charcoal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.16 * S;
  const postH = 2.38 * S;
  const bayHalfW = (shelterWidth * 0.5 - 0.34) * S;
  const L = strictLayout({
    S,
    smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.40),
    plinthW: (shelterWidth + (hasLightboxAndPole ? 1.24 : 0.72)) * S,
    plinthH,
    plinthD: 2.08 * S,
    rearZ: -0.60 * S,
    frontZ: 0.86 * S,
    postW: 0.13 * S,
    postD: 0.15 * S,
    postH,
    bayHalfW,
    roofW: (shelterWidth + (hasLightboxAndPole ? 0.62 : 0.42)) * S,
    roofY: plinthH + postH - 0.04 * S,
    benchW: (shelterWidth * 0.56) * S,
    benchY: plinthH + 0.46 * S,
    lightboxX: bayHalfW + 0.36 * S,
    lightboxW: 0.24 * S,
    lightboxH: postH - 0.08 * S,
    lightboxD: 1.26 * S,
    poleX: -(bayHalfW + 0.38 * S),
    rPole: 0.042 * S,
    rBolt: 0.012 * S,
    rBeacon: 0.055 * S
  });

  const matStone = makeMat('mat_bus_plinth', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matTactile = makeMat('mat_bus_tactile', 'secondary_trim', { color: '#E2B43B', roughness: 0.78, metalness: 0.02 });
  const matFrame = makeMat('mat_bus_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_bus_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_bus_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_bus_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matGlass = makeMat('mat_bus_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bus_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matAdDecal = makeCanvasDecal('mat_bus_ad_poster', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.posterBg);
    grad.addColorStop(1, '#101824');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.posterAccent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    ctx2d.fillStyle = pal.posterAccent;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, w * 0.26, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(w * 0.22, h * 0.42, w * 0.14, h * 0.16);
    ctx2d.fillRect(w * 0.40, h * 0.32, w * 0.18, h * 0.26);
    ctx2d.fillRect(w * 0.62, h * 0.38, w * 0.15, h * 0.20);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO EXPRESS', w * 0.5, h * 0.72, w - 72);
    ctx2d.fillStyle = pal.posterAccent;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('DOWNTOWN LOOP · 24/7', w * 0.5, h * 0.80, w - 72);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('ZERO EMISSION TRANSIT', w * 0.5, h * 0.88, w - 72);
  }, {
    width: 512, height: 768, transparent: false, roughness: 0.22, metalness: 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.95
  });

  const matMapDecal = makeCanvasDecal('mat_bus_route_map', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.frame;
    ctx2d.fillRect(0, 0, w, 78);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LINE 42 · CIVIC CENTER', 26, 52, w - 52);

    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(46, 170);
    ctx2d.lineTo(185, 170);
    ctx2d.lineTo(255, 245);
    ctx2d.lineTo(466, 245);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(46, 285);
    ctx2d.lineTo(255, 245);
    ctx2d.lineTo(360, 150);
    ctx2d.lineTo(466, 150);
    ctx2d.stroke();

    for (const [sx, sy] of [[46, 170], [185, 170], [255, 245], [360, 150], [466, 245]]) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 13, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#202630';
      ctx2d.lineWidth = 5;
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('MON-SUN  05:30 - 23:45  EVERY 8 MIN', 26, 352, w - 52);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.24, metalness: 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#EAF6FF', nightEmissiveIntensity: 0.72
  });

  const matRouteSignDecal = makeCanvasDecal('mat_bus_stop_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C4E9C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFBE42';
    ctx2d.fillRect(28, 30, w - 56, 54);
    ctx2d.fillStyle = '#182230';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BUS STOP', w * 0.5, 69, w - 72);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.fillText('42', w * 0.5, 184, w - 64);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DOWNTOWN', w * 0.5, 228, w - 64);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.28, metalness: 0.06,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#E6F4FF', nightEmissiveIntensity: 0.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_charcoal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bus_frame) matByName.mat_bus_frame.color.set(p.frame);
    if (matByName.mat_bus_trim) matByName.mat_bus_trim.color.set(p.trim);
    if (matByName.mat_bus_dark) matByName.mat_bus_dark.color.set(p.dark);
    if (matByName.mat_bus_plinth) matByName.mat_bus_plinth.color.set(p.stone);
    if (matByName.mat_bus_wood) matByName.mat_bus_wood.color.set(p.wood);
    if (matByName.mat_bus_glow) {
      matByName.mat_bus_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bus_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_bus_glow, gHex, 1.55);
    }
    if (matByName.mat_bus_ad_poster) {
      setDayEmissive(matByName.mat_bus_ad_poster, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_bus_ad_poster, '#FFF6E5', 0.95);
    }
    if (matByName.mat_bus_route_map) {
      setDayEmissive(matByName.mat_bus_route_map, '#FFFFFF', 0.12);
      setNightEmissive(matByName.mat_bus_route_map, '#EAF6FF', 0.72);
    }
    if (matByName.mat_bus_stop_badge) {
      setDayEmissive(matByName.mat_bus_stop_badge, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_bus_stop_badge, '#E6F4FF', 0.55);
    }
  });

  // 1. Primary Sidewalk Plinth + Tactile Curb Strip
  const plinth = markNamedPart(makeMesh('shelter_sidewalk_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, L.smooth), matStone));
  plinth.position.set(0, L.plinthH * 0.5, 0.08 * S);
  animGroup.add(plinth);

  const curbLip = makeMesh('shelter_curb_lip', makeRoundedBox(L.plinthW - 0.10 * S, 0.032 * S, 0.14 * S, 0.010 * S, 1, L.smooth), matDark);
  curbLip.position.set(0, L.plinthH + 0.008 * S, 0.08 * S + L.plinthD * 0.5 - 0.10 * S);
  animGroup.add(curbLip);

  const tactileStrip = markNamedPart(makeMesh('shelter_tactile_paving', makeRoundedBox(L.plinthW - 0.26 * S, 0.018 * S, 0.22 * S, 0.006 * S, 1, 2.5), matTactile));
  tactileStrip.position.set(0, L.plinthH + 0.009 * S, 0.08 * S + L.plinthD * 0.5 - 0.30 * S);
  animGroup.add(tactileStrip);

  // 2. Three Primary Rear Structural Columns + Baseplates + Anchor Bolts + Capitals
  const colXs = [-L.bayHalfW, 0, L.bayHalfW];
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.024 * S, 2, L.smooth));
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.13 * S, 0.044 * S, L.postD + 0.13 * S, 0.012 * S, 1, L.smooth));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05 * S, 0.08 * S, L.postD + 0.05 * S, 0.016 * S, 1, L.smooth));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);

  for (const [idx, cx] of colXs.entries()) {
    const col = markNamedPart(makeMesh(`shelter_post_${idx + 1}`, postGeo, matFrame));
    col.position.set(cx, L.plinthH + L.postH * 0.5 - 0.01 * S, L.rearZ);
    animGroup.add(col);

    const bp = makeMesh(`shelter_post_base_${idx + 1}`, basePlateGeo, matDark);
    bp.position.set(cx, L.plinthH + 0.018 * S, L.rearZ);
    animGroup.add(bp);

    const cap = makeMesh(`shelter_post_cap_${idx + 1}`, capitalGeo, matTrim);
    cap.position.set(cx, L.plinthH + L.postH - 0.06 * S, L.rearZ);
    animGroup.add(cap);

    for (const bx of [-0.085 * S, 0.085 * S]) {
      for (const bz of [-0.09 * S, 0.09 * S]) {
        const bolt = makeMesh(`shelter_bolt_${idx + 1}_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
        bolt.position.set(cx + bx, L.plinthH + 0.042 * S, L.rearZ + bz);
        animGroup.add(bolt);
      }
    }
  }
  postGeo.dispose(); basePlateGeo.dispose(); capitalGeo.dispose(); boltGeo.dispose();

  // 3. Rear Horizontal Transoms & Tempered Glass Windbreak Bays
  const baySpan = L.bayHalfW - L.postW + 0.02 * S;
  const railGeo = makeRoundedBox(baySpan, 0.065 * S, 0.075 * S, 0.014 * S, 1, L.smooth);
  const glassRearGeo = makeRoundedBox(baySpan - 0.06 * S, L.postH - 0.44 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.058 * S, 0.010 * S, 1, 2.5));
  const stripeGeo = makeRoundedBox(baySpan - 0.08 * S, 0.042 * S, 0.032 * S, 0.004 * S, 1, 2.5);

  for (const [bIdx, bCenterX] of [[-L.bayHalfW * 0.5], [L.bayHalfW * 0.5]].map((v, i) => [i, v[0]])) {
    const botRail = makeMesh(`shelter_rail_bot_${bIdx + 1}`, railGeo, matFrame);
    botRail.position.set(bCenterX, L.plinthH + 0.22 * S, L.rearZ);
    const topRail = makeMesh(`shelter_rail_top_${bIdx + 1}`, railGeo, matFrame);
    topRail.position.set(bCenterX, L.plinthH + L.postH - 0.16 * S, L.rearZ);
    animGroup.add(botRail, topRail);

    const glassPane = markNamedPart(makeMesh(`shelter_rear_glass_${bIdx + 1}`, glassRearGeo, matGlass, false));
    glassPane.position.set(bCenterX, L.plinthH + 0.22 * S + (L.postH - 0.38 * S) * 0.5, L.rearZ);
    animGroup.add(glassPane);

    const safetyStripe = makeMesh(`shelter_glass_stripe_${bIdx + 1}`, stripeGeo, matTrim, false);
    safetyStripe.position.set(bCenterX, L.plinthH + 1.18 * S, L.rearZ);
    animGroup.add(safetyStripe);

    for (const sx of [-1, 1]) {
      for (const cy of [L.plinthH + 0.58 * S, L.plinthH + 1.82 * S]) {
        const cl = makeMesh(`shelter_spider_clamp_${bIdx + 1}_${sx > 0 ? 'l' : 'r'}_${cy > 1.2 * S ? 't' : 'b'}`, clampGeo, matTrim);
        cl.position.set(bCenterX + sx * (baySpan * 0.5 - 0.025 * S), cy, L.rearZ);
        animGroup.add(cl);
      }
    }
  }
  railGeo.dispose(); glassRearGeo.dispose(); clampGeo.dispose(); stripeGeo.dispose();

  // 4. Curved Cantilevered Aerodynamic Roof + Outrigger Ribs + Rooftop Solar/Drainage + Ceiling LED
  const roofPts = [
    [L.rearZ - 0.26 * S, 0.02 * S],
    [L.rearZ - 0.26 * S, 0.12 * S],
    [0.08 * S, 0.21 * S],
    [L.frontZ + 0.06 * S, 0.17 * S],
    [L.frontZ + 0.10 * S, 0.10 * S],
    [L.frontZ + 0.04 * S, 0.06 * S],
    [0.08 * S, 0.09 * S],
    [L.rearZ - 0.20 * S, -0.02 * S]
  ];
  const roofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(roofPts, L.roofW, 0.024 * S, {
    axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const roofMesh = markNamedPart(makeMesh('shelter_cantilever_roof', roofGeo, matFrame));
  roofMesh.position.set(0, L.roofY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const fasciaTrim = makeMesh('shelter_roof_fascia_trim', makeRoundedBox(L.roofW + 0.03 * S, 0.042 * S, 0.048 * S, 0.010 * S, 1, L.smooth), matTrim);
  fasciaTrim.position.set(0, L.roofY + 0.12 * S, L.frontZ + 0.09 * S);
  animGroup.add(fasciaTrim);

  const ceilingSoffit = makeMesh('shelter_ceiling_soffit', makeRoundedBox(L.roofW - 0.36 * S, 0.036 * S, 0.42 * S, 0.010 * S, 1, 2.5), matDark);
  ceilingSoffit.position.set(0, L.roofY + 0.055 * S, 0.12 * S);
  animGroup.add(ceilingSoffit);

  const ledStrip = markNamedPart(makeMesh('shelter_ceiling_led', makeRoundedBox(L.roofW - 0.56 * S, 0.028 * S, 0.12 * S, 0.008 * S, 1, 2.5), matGlow, false));
  ledStrip.position.set(0, L.roofY + 0.034 * S, 0.12 * S);
  animGroup.add(ledStrip);

  for (const [idx, cx] of colXs.entries()) {
    makeStrutBetween(`shelter_roof_outrigger_${idx + 1}`, [cx, L.roofY + 0.02 * S, L.rearZ], [cx, L.roofY + 0.09 * S, L.frontZ - 0.08 * S], [0.044 * S, 0.030 * S], matTrim, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween(`shelter_roof_gusset_${idx + 1}`, [cx, L.roofY - 0.34 * S, L.rearZ + 0.04 * S], [cx, L.roofY + 0.06 * S, L.rearZ + 0.44 * S], 0.028 * S, matDark, { parent: animGroup, embed: 0.03 * S });
  }

  // Rooftop top-down & back-3/4 detail: solar telemetry panel + rear rainwater gutter & downspout
  const solarFrame = markNamedPart(makeMesh('shelter_rooftop_solar', makeRecessedPanel(1.36 * S, 0.068 * S, 0.64 * S, 0.055 * S, 0.032 * S, 0.012 * S, { upAxis: '+y' }), matDark));
  solarFrame.position.set(-0.22 * S, L.roofY + 0.215 * S, 0.08 * S);
  animGroup.add(solarFrame);

  const gutter = makeMesh('shelter_rear_gutter', makeRoundedBox(L.roofW - 0.12 * S, 0.065 * S, 0.085 * S, 0.014 * S, 1, 2.5), matDark);
  gutter.position.set(0, L.roofY - 0.02 * S, L.rearZ - 0.22 * S);
  animGroup.add(gutter);

  makeStrutBetween('shelter_downspout_pipe', [-L.bayHalfW, L.roofY - 0.04 * S, L.rearZ - 0.18 * S], [-L.bayHalfW, L.plinthH - 0.02 * S, L.rearZ - 0.14 * S], 0.026 * S, matDark, { parent: animGroup, embed: 0.02 * S });

  // 5. Ergonomic Slatted Cedar Transit Bench
  const benchCenterX = -0.18 * S;
  const benchZ = L.rearZ + 0.36 * S;
  const slatGeo = makeRoundedBox(L.benchW, 0.042 * S, 0.095 * S, 0.014 * S, 1, L.smooth);
  for (let si = 0; si < 4; si++) {
    const slat = markNamedPart(makeMesh(`shelter_bench_slat_${si + 1}`, slatGeo, matWood));
    slat.position.set(benchCenterX, L.benchY, benchZ - 0.165 * S + si * 0.112 * S);
    animGroup.add(slat);
  }
  for (let bi = 0; bi < 2; bi++) {
    const backSlat = makeMesh(`shelter_bench_back_${bi + 1}`, slatGeo, matWood);
    backSlat.position.set(benchCenterX, L.benchY + 0.18 * S + bi * 0.12 * S, benchZ - 0.21 * S);
    backSlat.rotation.x = -0.18;
    animGroup.add(backSlat);
  }
  slatGeo.dispose();

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.benchY - L.plinthH, 0.085 * S, 0.014 * S, 1, L.smooth));
  const armGeo = makeRoundedBox(0.048 * S, 0.036 * S, 0.42 * S, 0.012 * S, 1, L.smooth);
  for (const [li, lx] of [benchCenterX - L.benchW * 0.40, benchCenterX, benchCenterX + L.benchW * 0.40].entries()) {
    const leg = makeMesh(`shelter_bench_leg_${li + 1}`, legGeo, matDark);
    leg.position.set(lx, L.plinthH + (L.benchY - L.plinthH) * 0.5 - 0.01 * S, benchZ);
    animGroup.add(leg);

    makeStrutBetween(`shelter_bench_frame_${li + 1}`, [lx, L.benchY - 0.03 * S, benchZ - 0.21 * S], [lx, L.benchY - 0.03 * S, benchZ + 0.20 * S], 0.024 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween(`shelter_bench_back_post_${li + 1}`, [lx, L.benchY - 0.02 * S, benchZ - 0.20 * S], [lx, L.benchY + 0.34 * S, benchZ - 0.24 * S], 0.022 * S, matTrim, { parent: animGroup, embed: 0.02 * S });

    const arm = makeMesh(`shelter_bench_armrest_${li + 1}`, armGeo, matTrim);
    arm.position.set(lx, L.benchY + 0.16 * S, benchZ + 0.01 * S);
    animGroup.add(arm);
    makeStrutBetween(`shelter_arm_riser_${li + 1}`, [lx, L.benchY - 0.01 * S, benchZ + 0.16 * S], [lx, L.benchY + 0.15 * S, benchZ + 0.16 * S], 0.016 * S, matTrim, { parent: animGroup, embed: 0.015 * S });
  }
  legGeo.dispose(); armGeo.dispose();

  // 6. Recessed Route Map & Live Arrival Ticker Display (Back Wall Right Bay)
  const mapX = L.bayHalfW * 0.5;
  const mapBox = markNamedPart(makeMesh('shelter_timetable_box', makeRecessedPanel(0.92 * S, 0.72 * S, 0.11 * S, 0.055 * S, 0.045 * S, 0.014 * S, { face: '+z' }), matDark));
  mapBox.position.set(mapX, L.plinthH + 1.38 * S, L.rearZ + 0.065 * S);
  animGroup.add(mapBox);

  mountSurfaceDecal('shelter_timetable_decal', mapBox, matMapDecal, [0.78 * S, 0.58 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  const tickerBar = makeMesh('shelter_arrival_ticker', makeRoundedBox(0.78 * S, 0.075 * S, 0.055 * S, 0.010 * S, 1, 2.5), matGlow, false);
  tickerBar.position.set(mapX, L.plinthH + 1.82 * S, L.rearZ + 0.065 * S);
  animGroup.add(tickerBar);

  // 7. Structure Knob Branch: Illuminated Ad Lightbox (Mupi) + Transit Pole + Trash Bin vs. Open Glass Return
  if (hasLightboxAndPole) {
    const lbBase = makeMesh('shelter_lightbox_plinth', makeRoundedBox(L.lightboxW + 0.08 * S, 0.14 * S, L.lightboxD + 0.08 * S, 0.018 * S, 1, L.smooth), matDark);
    lbBase.position.set(L.lightboxX, L.plinthH + 0.06 * S, 0.06 * S);
    animGroup.add(lbBase);

    const lbCabinet = markNamedPart(makeMesh('shelter_ad_lightbox', makeRecessedPanel(L.lightboxW, L.lightboxH - 0.14 * S, L.lightboxD, 0.085 * S, 0.042 * S, 0.022 * S, { upAxis: '+x' }), matFrame));
    lbCabinet.position.set(L.lightboxX, L.plinthH + 0.12 * S + (L.lightboxH - 0.14 * S) * 0.5, 0.06 * S);
    animGroup.add(lbCabinet);

    mountSurfaceDecal('shelter_ad_poster_outer', lbCabinet, matAdDecal, [L.lightboxD - 0.22 * S, L.lightboxH - 0.36 * S], {
      face: '+x', insideRecess: true, recessDepth: 0.042 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('shelter_ad_poster_inner', lbCabinet, matAdDecal, [L.lightboxD - 0.22 * S, L.lightboxH - 0.36 * S], {
      face: '-x', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const lbGlowTop = makeMesh('shelter_lightbox_glow_bar', makeRoundedBox(L.lightboxW + 0.03 * S, 0.045 * S, L.lightboxD - 0.16 * S, 0.008 * S, 1, 2.5), matGlow, false);
    lbGlowTop.position.set(L.lightboxX, L.plinthH + L.lightboxH - 0.04 * S, 0.06 * S);
    animGroup.add(lbGlowTop);

    makeStrutBetween('shelter_lightbox_bridge_top', [L.bayHalfW, L.roofY - 0.04 * S, L.rearZ], [L.lightboxX, L.roofY - 0.04 * S, L.rearZ + 0.10 * S], 0.036 * S, matTrim, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('shelter_lightbox_bridge_bot', [L.bayHalfW, L.plinthH + 0.22 * S, L.rearZ], [L.lightboxX, L.plinthH + 0.22 * S, L.rearZ + 0.10 * S], 0.032 * S, matTrim, { parent: animGroup, embed: 0.03 * S });

    // Left-End Bus Stop Transit Pole + Double-Sided Route Sign + Solar Cap Beacon
    const poleH = 2.86 * S;
    const poleZ = 0.44 * S;
    const poleBase = makeMesh('shelter_pole_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.014 * S, 1, L.smooth), matDark);
    poleBase.position.set(L.poleX, L.plinthH + 0.025 * S, poleZ);
    animGroup.add(poleBase);

    const transitPole = markNamedPart(makeMesh('shelter_transit_pole', new THREE.CylinderGeometry(L.rPole, L.rPole * 1.15, poleH, 10), matTrim));
    transitPole.position.set(L.poleX, L.plinthH + poleH * 0.5 - 0.01 * S, poleZ);
    animGroup.add(transitPole);

    const signPlate = markNamedPart(makeMesh('shelter_route_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.52 * S, 0.065 * S, 0.024 * S, 2, L.smooth)), matFrame));
    signPlate.position.set(L.poleX, L.plinthH + poleH - 0.34 * S, poleZ);
    animGroup.add(signPlate);

    mountSurfaceDecal('shelter_route_badge_front', signPlate, matRouteSignDecal, [0.44 * S, 0.44 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('shelter_route_badge_back', signPlate, matRouteSignDecal, [0.44 * S, 0.44 * S], {
      face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const poleBeacon = makeMesh('shelter_pole_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false);
    poleBeacon.position.set(L.poleX, L.plinthH + poleH + 0.03 * S, poleZ);
    animGroup.add(poleBeacon);

    // Compact Street Trash Bin seated on plinth beside left post
    const binZ = L.rearZ + 0.40 * S;
    const binBody = markNamedPart(makeMesh('shelter_trash_bin', makeRecessedPanel(0.36 * S, 0.72 * S, 0.36 * S, 0.055 * S, 0.14 * S, 0.016 * S, { face: '+z' }), matDark));
    binBody.position.set(L.poleX, L.plinthH + 0.35 * S, binZ);
    animGroup.add(binBody);

    const binHood = makeMesh('shelter_trash_bin_hood', makeRoundedBox(0.40 * S, 0.09 * S, 0.40 * S, 0.022 * S, 1, L.smooth), matTrim);
    binHood.position.set(L.poleX, L.plinthH + 0.74 * S, binZ);
    animGroup.add(binHood);
  } else {
    // Minimalist Left-End Glass Windbreak Return Panel + Wall Route Flag
    const retPost = makeMesh('shelter_return_post', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.postH - 0.04 * S, 0.095 * S, 0.018 * S, 1, L.smooth)), matFrame);
    retPost.position.set(-L.bayHalfW, L.plinthH + (L.postH - 0.04 * S) * 0.5 - 0.01 * S, 0.36 * S);
    animGroup.add(retPost);

    const retGlass = makeMesh('shelter_return_glass', makeRoundedBox(0.022 * S, L.postH - 0.48 * S, 0.84 * S, 0.005 * S, 1, 2.5), matGlass, false);
    retGlass.position.set(-L.bayHalfW, L.plinthH + 0.22 * S + (L.postH - 0.42 * S) * 0.5, -0.12 * S);
    animGroup.add(retGlass);

    makeStrutBetween('shelter_return_rail_top', [-L.bayHalfW, L.plinthH + L.postH - 0.16 * S, L.rearZ], [-L.bayHalfW, L.plinthH + L.postH - 0.16 * S, 0.36 * S], 0.028 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('shelter_return_rail_bot', [-L.bayHalfW, L.plinthH + 0.22 * S, L.rearZ], [-L.bayHalfW, L.plinthH + 0.22 * S, 0.36 * S], 0.028 * S, matTrim, { parent: animGroup, embed: 0.02 * S });

    const flagSign = markNamedPart(makeMesh('shelter_flag_route_sign', makeRoundedBox(0.42 * S, 0.42 * S, 0.055 * S, 0.018 * S, 1, L.smooth), matFrame));
    flagSign.position.set(L.bayHalfW + 0.26 * S, L.plinthH + 2.02 * S, L.rearZ);
    animGroup.add(flagSign);
    mountSurfaceDecal('shelter_flag_badge_front', flagSign, matRouteSignDecal, [0.35 * S, 0.35 * S], {
      face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [benchCenterX - L.benchW * 0.24, L.benchY + 0.022 * S, benchZ + 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('slot_2', animGroup, [benchCenterX + L.benchW * 0.24, L.benchY + 0.022 * S, benchZ + 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.roofY + 0.22 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinth, { name: 'col_shelter_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(roofMesh, { name: 'col_shelter_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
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