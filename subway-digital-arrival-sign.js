// Asset: subway_digital_arrival_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Dual-sided freestanding metro platform LED arrival board with route map & arrival beacon.
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'subway_digital_arrival_sign',
  name: 'Subway Digital Arrival Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'emissive_signage', 'wayfinding_landmark', 'customizable_colorway'],
  sceneTags: ['subway', 'metro', 'transit', 'signage', 'digital', 'arrival', 'led', 'station', 'platform'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown center of the sign cabinet for rooftop cameras, antennas, or status beacons',
    front_entry: 'Platform floor standing point in front of the arrival display',
    slot_1: 'Upper-left stanchion accessory mount for speakers, clocks, or platform indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_midnight',
      options: ['metro_midnight', 'tokyo_silver', 'london_transit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.65,
      max: 2.65,
      step: 0.05
    },
    hasRouteMapBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCanopyBeacon: {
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
      label: 'Metro Midnight Arrival Board',
      values: {
        colorway: 'metro_midnight',
        accentColor: '',
        signWidth: 2.10,
        hasRouteMapBoard: true,
        hasCanopyBeacon: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Platform Indicator',
      values: {
        colorway: 'tokyo_silver',
        accentColor: '',
        signWidth: 1.65,
        hasRouteMapBoard: false,
        hasCanopyBeacon: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Interchange Concourse Sign',
      values: {
        colorway: 'london_transit',
        accentColor: '',
        signWidth: 2.65,
        hasRouteMapBoard: true,
        hasCanopyBeacon: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Late-Night Express Glow',
      values: {
        colorway: 'metro_midnight',
        accentColor: '#00E5FF',
        signWidth: 2.20,
        hasRouteMapBoard: true,
        hasCanopyBeacon: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Canopy Express Board',
      values: {
        colorway: 'tokyo_silver',
        accentColor: '#3FB950',
        signWidth: 2.40,
        hasRouteMapBoard: false,
        hasCanopyBeacon: true,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'subway_ticket_gate',
    'metro_platform_bench',
    'station_ticket_kiosk',
    'subway_route_light_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_midnight', 'tokyo_silver', 'london_transit'], 'metro_midnight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.65, 2.65, 2.10);
  const hasRouteMapBoard = options.hasRouteMapBoard !== undefined ? Boolean(options.hasRouteMapBoard) : true;
  const hasCanopyBeacon = options.hasCanopyBeacon !== undefined ? Boolean(options.hasCanopyBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasRouteMapBoard, hasCanopyBeacon, nightMode, scale: scaleVal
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
    metro_midnight: {
      housing: '#2E3540',
      post: '#B8C4D0',
      plinth: '#4B525E',
      darkMetal: '#232830',
      trim: '#8A96A4',
      led: '#FF9E2C',
      badge: '#2F6FD6',
      lineCode: 'M2',
      lineTitle: 'CENTRAL LINE'
    },
    tokyo_silver: {
      housing: '#C6D0DA',
      post: '#8E9AA8',
      plinth: '#6D7580',
      darkMetal: '#2D343E',
      trim: '#4A5564',
      led: '#00E5FF',
      badge: '#3B8C5A',
      lineCode: 'G4',
      lineTitle: 'METRO LOOP'
    },
    london_transit: {
      housing: '#24344D',
      post: '#CFD6DE',
      plinth: '#3E444E',
      darkMetal: '#1F2530',
      trim: '#D4A24C',
      led: '#FF9E2C',
      badge: '#C93B4B',
      lineCode: 'E1',
      lineTitle: 'EXPRESS LINE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_midnight;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const S = scaleVal;
  const cabW = signWidth * S;
  const cabH = 0.78 * S;
  const cabD = 0.24 * S;
  const plinthH = 0.14 * S;
  const plinthW = 0.34 * S;
  const plinthD = 0.42 * S;
  const postW = 0.125 * S;
  const postD = 0.125 * S;
  const postX = cabW * 0.5 - 0.28 * S;
  const cabBotY = 1.98 * S;
  const cabMidY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const postH = cabBotY + 0.08 * S - plinthH * 0.6;
  const frameW = cabW - 0.18 * S;
  const frameH = cabH - 0.16 * S;
  const frameD = 0.056 * S;
  const bezelW = 0.044 * S;
  const recessD = 0.032 * S;
  const screenW = frameW - bezelW * 2 - 0.012 * S;
  const screenH = frameH - bezelW * 2 - 0.012 * S;
  const mapBotY = 0.76 * S;
  const mapH = 0.72 * S;
  const mapMidY = mapBotY + mapH * 0.5;
  const mapW = Math.max(0.76 * S, postX * 2 - postW - 0.14 * S);
  const mapD = 0.092 * S;
  const canopyH = 0.095 * S;
  const beaconH = 0.14 * S;
  const topY = hasCanopyBeacon ? (cabTopY + canopyH + beaconH + 0.04 * S) : (cabTopY + 0.075 * S);
  const rBolt = 0.013 * S;
  const rBeacon = 0.068 * S;
  const rHorn = 0.078 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, plinthH, plinthW, plinthD, postW, postD, postX,
    cabBotY, cabMidY, cabTopY, postH, frameW, frameH, frameD, bezelW, recessD,
    screenW, screenH, mapBotY, mapH, mapMidY, mapW, mapD, canopyH, beaconH,
    topY, rBolt, rBeacon, rHorn, hasRouteMapBoard, hasCanopyBeacon
  });

  const matHousing = makeMat('mat_sign_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.42,
    metalness: 0.36,
    hdrMetalness: 0.68,
    microKind: 'panel_lines',
    microTexture: true,
    normalScale: 0.25,
    weathering: 'subtle'
  });
  const matPost = makeMat('mat_sign_post', 'metal_hardware', {
    color: pal.post,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal',
    microTexture: true,
    normalScale: 0.18
  });
  const matPlinth = makeMat('mat_sign_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    microTexture: true,
    normalScale: 0.32,
    weathering: 'subtle'
  });
  const matDarkMetal = makeMat('mat_sign_dark_metal', 'secondary_trim', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matTrim = makeMat('mat_sign_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBadge = makeMat('mat_sign_badge', 'cloth_accent', {
    color: pal.badge,
    roughness: 0.34,
    metalness: 0.14
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#A8D8F0',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    renderOrder: 6
  });
  const matBeaconGlow = makeMat('mat_sign_beacon_glow', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matScreenBacking = makeMat('mat_screen_backing', 'secondary_trim', {
    color: '#12161D',
    roughness: 0.52,
    metalness: 0.12
  });

  const matLedDecal = makeCanvasDecal('mat_sign_led_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B0E14';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#151B26';
    ctx2d.fillRect(10, 10, w - 20, 46);
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(16, 16, 62, 34);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.lineCode, 47, 34, 54);

    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(pal.lineTitle, 90, 34, 240);

    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('19:32', w - 22, 34, 96);

    ctx2d.strokeStyle = '#2A3342';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(14, 62);
    ctx2d.lineTo(w - 14, 62);
    ctx2d.stroke();

    const rows = [
      ['1', 'CENTRAL STATION', '2 min', '#FFCA3A'],
      ['2', 'HARBOR BAY EXP', '6 min', ledHex],
      ['3', 'AIRPORT TERM 2', '11 min', ledHex]
    ];
    for (let i = 0; i < rows.length; i++) {
      const ry = 92 + i * 44;
      ctx2d.fillStyle = i === 0 ? '#18202C' : '#10151E';
      ctx2d.fillRect(14, ry - 18, w - 28, 36);

      ctx2d.fillStyle = rows[i][3];
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(rows[i][0], 24, ry, 24);
      ctx2d.fillText(rows[i][1], 56, ry, 285);

      ctx2d.textAlign = 'right';
      ctx2d.fillText(rows[i][2], w - 24, ry, 110);
    }

    ctx2d.fillStyle = '#18202E';
    ctx2d.fillRect(10, h - 38, w - 20, 28);
    ctx2d.fillStyle = '#9FB4CC';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PLATFORM 2  •  STAND BEHIND SAFETY LINE', w * 0.5, h - 24, w - 36);

    ctx2d.fillStyle = 'rgba(0,0,0,0.22)';
    for (let sy = 64; sy < h - 40; sy += 4) {
      ctx2d.fillRect(10, sy, w - 20, 1);
    }
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.22,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.15 : 0.30,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matMapDecal = makeCanvasDecal('mat_sign_route_map', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F9';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1F2A3A';
    ctx2d.fillRect(0, 0, w, 40);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO NETWORK MAP  •  ZONE 1-3', 18, 20, w - 36);

    ctx2d.lineCap = 'round';
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.moveTo(42, 132);
    ctx2d.lineTo(220, 132);
    ctx2d.lineTo(310, 88);
    ctx2d.lineTo(468, 88);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.moveTo(78, 72);
    ctx2d.lineTo(188, 132);
    ctx2d.lineTo(334, 198);
    ctx2d.lineTo(458, 198);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.moveTo(118, 208);
    ctx2d.lineTo(220, 132);
    ctx2d.lineTo(298, 132);
    ctx2d.lineTo(410, 152);
    ctx2d.stroke();

    const stops = [
      [78, 72], [188, 132], [220, 132], [310, 88], [430, 88],
      [118, 208], [334, 198], [410, 152]
    ];
    for (let i = 0; i < stops.length; i++) {
      const [sx, sy] = stops[i];
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#1F2A3A';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(220, 132, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1F2A3A';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('YOU ARE HERE', 220, 162, 120);

    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.fillRect(14, h - 32, w - 28, 22);
    ctx2d.fillStyle = '#2B3544';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('EXIT A: CITY PLAZA   |   EXIT B: BUS TERMINAL', 24, h - 21, w - 48);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.28,
    metalness: 0.04,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.58 : 0.08,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.58
  });

  const matHazardDecal = makeCanvasDecal('mat_sign_hazard_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('240V LED', w * 0.5, h * 0.5, w - 16);
  }, { width: 128, height: 64, roughness: 0.45, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_midnight;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_post) matByName.mat_sign_post.color.set(p.post);
    if (matByName.mat_sign_plinth) matByName.mat_sign_plinth.color.set(p.plinth);
    if (matByName.mat_sign_dark_metal) matByName.mat_sign_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_badge) matByName.mat_sign_badge.color.set(p.badge);
    if (matByName.mat_sign_beacon_glow) {
      matByName.mat_sign_beacon_glow.color.set(lHex);
      setDayEmissive(matByName.mat_sign_beacon_glow, lHex, 0.24);
      setNightEmissive(matByName.mat_sign_beacon_glow, lHex, 1.45);
    }
    if (matByName.mat_sign_led_screen) {
      setDayEmissive(matByName.mat_sign_led_screen, lHex, 0.30);
      setNightEmissive(matByName.mat_sign_led_screen, lHex, 1.15);
    }
    if (matByName.mat_sign_route_map) {
      setDayEmissive(matByName.mat_sign_route_map, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_sign_route_map, '#FFFFFF', 0.58);
    }
  });

  // --- 1. Grounded Platform Plinths, Cable Curb & Stanchion Posts ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.90));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.095 * S, 0.032 * S, L.postD + 0.095 * S, 0.008 * S, 2, 2.5));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.022 * S, 2, smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.034 * S, 0.068 * S, L.postD + 0.034 * S, 0.010 * S, 2, 2.5));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.plinthW * 0.55, 0.068 * S, 0.16 * S, 0.014 * S, 2, smooth));
  const curbMesh = markNamedPart(makeMesh('platform_cable_curb', curbGeo, matPlinth));
  curbMesh.position.set(0, 0.034 * S, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const plinthNodes = [curbMesh];
  let rightPostMesh = null;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const plinth = markNamedPart(makeMesh(`stanchion_plinth_${tag}`, plinthGeo, matPlinth));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthNodes.push(plinth);

    const flange = makeMesh(`stanchion_flange_${tag}`, flangeGeo, matDarkMetal);
    flange.position.set(px, L.plinthH + 0.012 * S, 0);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`flange_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matTrim);
        bolt.position.set(px + bx * (L.postW * 0.5 + 0.026 * S), L.plinthH + 0.030 * S, bz * (L.postD * 0.5 + 0.026 * S));
        animGroup.add(bolt);
      }
    }

    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postGeo, matPost));
    post.position.set(px, L.plinthH * 0.6 + L.postH * 0.5, 0);
    animGroup.add(post);
    if (sx < 0) rightPostMesh = post;

    for (const [ci, cy] of [[1, L.plinthH + 0.075 * S], [2, L.cabBotY - 0.042 * S]]) {
      const collar = makeMesh(`post_collar_${tag}_${ci}`, collarGeo, matDarkMetal);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
    }
  }
  plinthGeo.dispose(); flangeGeo.dispose(); postGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

  if (rightPostMesh) {
    mountSurfaceDecal('stanchion_voltage_tag', rightPostMesh, matHazardDecal, [0.078 * S, 0.038 * S], {
      face: '+z',
      offsetUV: [0, -L.postH * 0.34],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- 2. Main Digital Arrival Cabinet (Dual-Sided Recessed LED Display) ---
  const cabCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.032 * S, 2, smooth));
  const cabCore = markNamedPart(makeMesh('sign_cabinet_core', cabCoreGeo, matHousing));
  cabCore.position.set(0, L.cabMidY, 0);
  animGroup.add(cabCore);
  cabCoreGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.04 * S, 0.044 * S, L.cabD + 0.022 * S, 0.012 * S, 2, 2.4));
  const topRail = markNamedPart(makeMesh('cabinet_rail_top', railGeo, matTrim));
  topRail.position.set(0, L.cabTopY - 0.010 * S, 0);
  animGroup.add(topRail);
  const botRail = makeMesh('cabinet_rail_bottom', railGeo, matTrim);
  botRail.position.set(0, L.cabBotY + 0.010 * S, 0);
  animGroup.add(botRail);
  railGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.cabH + 0.024 * S, L.cabD + 0.028 * S, 0.018 * S, 2, smooth));
  const louverGeo = makeRoundedBox(0.018 * S, 0.022 * S, L.cabD * 0.56, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`cabinet_endcap_${tag}`, endCapGeo, matDarkMetal));
    cap.position.set(sx * (L.cabW * 0.5 - 0.014 * S), L.cabMidY, 0);
    animGroup.add(cap);

    for (let li = 0; li < 4; li++) {
      const ly = L.cabMidY - 0.12 * S + li * 0.08 * S;
      const louver = makeMesh(`cabinet_louver_${tag}_${li + 1}`, louverGeo, matPost);
      louver.position.set(sx * (L.cabW * 0.5 + 0.020 * S), ly, 0);
      animGroup.add(louver);
    }
  }
  endCapGeo.dispose(); louverGeo.dispose();

  const backingGeo = makeRoundedBox(L.screenW, L.screenH, 0.014 * S, 0.003 * S, 1, 2.8);
  const glassGeo = makeRoundedBox(L.screenW + 0.016 * S, L.screenH + 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.8);
  const stripeGeo = makeRoundedBox(L.frameW - 0.08 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6);

  for (const sz of [1, -1]) {
    const sideTag = sz > 0 ? 'front' : 'back';
    const faceDir = sz > 0 ? '+z' : '-z';

    const bezelGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.bezelW, L.recessD, 0.008 * S, { upAxis: faceDir });
    const bezel = markNamedPart(makeMesh(`display_bezel_${sideTag}`, bezelGeo, matDarkMetal));
    bezel.position.set(0, L.cabMidY - 0.015 * S, sz * (L.cabD * 0.5 + L.frameD * 0.5 - 0.010 * S));
    animGroup.add(bezel);
    bezelGeo.dispose();

    const backingZ = sz * (L.cabD * 0.5 + L.frameD - 0.010 * S - L.recessD + 0.009 * S);
    const backing = makeMesh(`display_backing_${sideTag}`, backingGeo, matScreenBacking, false);
    backing.position.set(0, L.cabMidY - 0.015 * S, backingZ);
    animGroup.add(backing);

    mountSurfaceDecal(`display_led_decal_${sideTag}`, backing, matLedDecal, [L.screenW - 0.008 * S, L.screenH - 0.008 * S], {
      face: faceDir,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const glass = makeMesh(`display_glass_${sideTag}`, glassGeo, matGlass, false);
    glass.position.set(0, L.cabMidY - 0.015 * S, sz * (L.cabD * 0.5 + L.frameD - 0.016 * S));
    animGroup.add(glass);

    const stripe = makeMesh(`header_line_stripe_${sideTag}`, stripeGeo, matBadge, false);
    stripe.position.set(0, L.cabTopY - 0.056 * S, sz * (L.cabD * 0.5 + 0.008 * S));
    animGroup.add(stripe);
  }
  backingGeo.dispose(); glassGeo.dispose(); stripeGeo.dispose();

  // Top-down detail: armored power junction box + twin heat-sink ribs
  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.056 * S, 0.15 * S, 0.010 * S, 2, 2.5));
  const junctionBox = markNamedPart(makeMesh('cabinet_top_junction', junctionGeo, matDarkMetal));
  junctionBox.position.set(0, L.cabTopY + 0.032 * S, 0);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  const ribGeo = makeRoundedBox(L.cabW * 0.24, 0.022 * S, 0.14 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`cabinet_top_heatsink_${sx > 0 ? 'l' : 'r'}`, ribGeo, matPost);
    rib.position.set(sx * (L.cabW * 0.28), L.cabTopY + 0.016 * S, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // --- 3. Optional Structure: Lower Backlit Route Map Board & Emergency Intercom ---
  if (L.hasRouteMapBoard) {
    const mapFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mapW, L.mapH, L.mapD, 0.018 * S, 2, smooth));
    const mapFrame = markNamedPart(makeMesh('route_map_frame', mapFrameGeo, matHousing));
    mapFrame.position.set(0, L.mapMidY, 0);
    animGroup.add(mapFrame);
    mapFrameGeo.dispose();

    const mapBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.068 * S, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      for (const [bi, by] of [[1, L.mapBotY + 0.14 * S], [2, L.mapBotY + L.mapH - 0.14 * S]]) {
        const bracket = makeMesh(`map_bracket_${tag}_${bi}`, mapBracketGeo, matDarkMetal);
        bracket.position.set(sx * (L.mapW * 0.5 + 0.038 * S), by, 0);
        animGroup.add(bracket);
      }
    }
    mapBracketGeo.dispose();

    const mapTrimGeo = makeRoundedBox(L.mapW - 0.06 * S, L.mapH - 0.06 * S, L.mapD + 0.014 * S, 0.010 * S, 1, 2.6);
    const mapTrim = makeMesh('route_map_trim', mapTrimGeo, matTrim);
    mapTrim.position.set(0, L.mapMidY, 0);
    animGroup.add(mapTrim);
    mapTrimGeo.dispose();

    const mapGlassGeo = makeRoundedBox(L.mapW - 0.09 * S, L.mapH - 0.09 * S, 0.006 * S, 0.002 * S, 1, 2.8);
    for (const sz of [1, -1]) {
      const sideTag = sz > 0 ? 'front' : 'back';
      const faceDir = sz > 0 ? '+z' : '-z';
      mountSurfaceDecal(`route_map_decal_${sideTag}`, mapTrim, matMapDecal, [L.mapW - 0.11 * S, L.mapH - 0.11 * S], {
        face: faceDir,
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
      const mGlass = makeMesh(`route_map_glass_${sideTag}`, mapGlassGeo, matGlass, false);
      mGlass.position.set(0, L.mapMidY, sz * ((L.mapD + 0.014 * S) * 0.5 + 0.011 * S));
      animGroup.add(mGlass);
    }
    mapGlassGeo.dispose();

    // Asymmetric Emergency Help Intercom Pod on Right Stanchion (-X)
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.24 * S, 0.115 * S, 0.016 * S, 2, smooth));
    const pod = markNamedPart(makeMesh('emergency_intercom_pod', podGeo, matBadge));
    pod.position.set(-(L.postX + L.postW * 0.5 + 0.032 * S), 1.18 * S, 0);
    animGroup.add(pod);
    podGeo.dispose();

    const callBtnGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.018 * S, 12);
    const callBtn = makeMesh('intercom_call_button', callBtnGeo, matBeaconGlow, false);
    callBtn.rotation.x = Math.PI * 0.5;
    callBtn.position.set(-(L.postX + L.postW * 0.5 + 0.032 * S), 1.15 * S, 0.060 * S);
    animGroup.add(callBtn);
    callBtnGeo.dispose();
  }

  // --- 4. Optional Structure: Weather Canopy Visor, Arrival Strobe Beacon & Side PA Speaker ---
  if (L.hasCanopyBeacon) {
    const canopyPts = [
      [-L.cabD * 0.5 - 0.16 * S, -0.026 * S],
      [-L.cabD * 0.5 - 0.04 * S, 0.046 * S],
      [L.cabD * 0.5 + 0.04 * S, 0.046 * S],
      [L.cabD * 0.5 + 0.16 * S, -0.026 * S],
      [L.cabD * 0.5 + 0.14 * S, -0.044 * S],
      [L.cabD * 0.5 + 0.02 * S, 0.022 * S],
      [-L.cabD * 0.5 - 0.02 * S, 0.022 * S],
      [-L.cabD * 0.5 - 0.14 * S, -0.044 * S]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(canopyPts, L.cabW + 0.16 * S, 0.010 * S, {
      axis: 'x',
      cornerRadius: 0.008 * S,
      bevelSegments: 2
    }));
    const canopy = markNamedPart(makeMesh('sign_weather_canopy', canopyGeo, matHousing));
    canopy.position.set(0, L.cabTopY + L.canopyH * 0.72, 0);
    animGroup.add(canopy);
    canopyGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const gx = sx * (L.cabW * 0.42);
      makeStrutBetween(`canopy_strut_${tag}_f`, [gx, L.cabTopY - 0.01 * S, L.cabD * 0.36], [gx, L.cabTopY + L.canopyH * 0.84, L.cabD * 0.5 + 0.09 * S], 0.014 * S, matTrim, { parent: animGroup });
      makeStrutBetween(`canopy_strut_${tag}_b`, [gx, L.cabTopY - 0.01 * S, -L.cabD * 0.36], [gx, L.cabTopY + L.canopyH * 0.84, -(L.cabD * 0.5 + 0.09 * S)], 0.014 * S, matTrim, { parent: animGroup });
    }

    // Arrival Strobe Beacon Crown
    const beaconBaseY = L.cabTopY + L.canopyH + 0.018 * S;
    const beaconCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.24, 0],
      [L.rBeacon * 1.18, 0.036 * S],
      [L.rBeacon * 0.96, 0.046 * S],
      [0, 0.046 * S]
    ], 16);
    const beaconCollar = markNamedPart(makeMesh('arrival_beacon_base', beaconCollarGeo, matDarkMetal));
    beaconCollar.position.set(0, beaconBaseY, 0);
    animGroup.add(beaconCollar);
    beaconCollarGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.92, 0],
      [L.rBeacon * 0.96, 0.048 * S],
      [L.rBeacon * 0.74, 0.088 * S],
      [L.rBeacon * 0.36, 0.106 * S],
      [0, 0.112 * S]
    ], 16);
    const beaconLens = markNamedPart(makeMesh('arrival_beacon_lens', beaconLensGeo, matBeaconGlow, false));
    beaconLens.position.set(0, beaconBaseY + 0.036 * S, 0);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    // Asymmetric Platform PA Speaker Horn on Left Upper Stanchion (+X)
    const speakerX = L.postX + L.postW * 0.5 + 0.13 * S;
    const speakerY = L.cabBotY - 0.16 * S;
    makeStrutBetween('pa_speaker_arm', [L.postX + L.postW * 0.35, speakerY + 0.02 * S, 0], [speakerX, speakerY, 0.01 * S], 0.018 * S, matDarkMetal, { parent: animGroup });

    const hornGeo = makeLatheProfile([
      [0, -0.075 * S],
      [L.rHorn * 0.42, -0.075 * S],
      [L.rHorn * 0.54, -0.015 * S],
      [L.rHorn * 0.96, 0.055 * S],
      [L.rHorn, 0.072 * S],
      [L.rHorn * 0.84, 0.072 * S],
      [L.rHorn * 0.36, 0.010 * S],
      [0, 0.010 * S]
    ], 14);
    const horn = markNamedPart(makeMesh('platform_pa_speaker', hornGeo, matPost));
    horn.position.set(speakerX, speakerY, 0.022 * S);
    horn.rotation.set(Math.PI * 0.44, 0.22, 0);
    animGroup.add(horn);
    hornGeo.dispose();
  }

  // --- 5. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [L.postX + L.postW * 0.5 + 0.02 * S, L.cabMidY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthNodes, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_sign_body',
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