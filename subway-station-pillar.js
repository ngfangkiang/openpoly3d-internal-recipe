// Asset: subway_station_pillar | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Freestanding metro platform column with terrazzo plinth, glazed tile shaft,
// recessed backlit route map, cantilevered dual-sided wayfinding lightbox, and intercom unit.

export const meta = {
  id: 'subway_station_pillar',
  name: 'Subway Station Pillar',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['subway', 'metro', 'station', 'pillar', 'column', 'signage', 'transit', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Front column face anchor for transit posters, card readers, or status signs',
    top_stack: 'Top structural flange anchor for ceiling beams, overhead conduit, or hanging lamps',
    slot_1: 'Side bracket mount for auxiliary platform signage or security camera'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_ceramic',
      options: ['metro_ceramic', 'steel_industrial', 'cyber_transit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.8,
      max: 4.0,
      step: 0.2
    },
    hasWayfindingSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIntercomUnit: {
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
      label: 'Classic Ceramic Metro Pillar',
      values: { colorway: 'metro_ceramic', accentColor: '', pillarHeight: 3.4, hasWayfindingSign: true, hasIntercomUnit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Bare Platform Column',
      values: { colorway: 'metro_ceramic', accentColor: '', pillarHeight: 2.8, hasWayfindingSign: false, hasIntercomUnit: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Industrial Concourse Pillar',
      values: { colorway: 'steel_industrial', accentColor: '', pillarHeight: 4.0, hasWayfindingSign: true, hasIntercomUnit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Cyber Transit Pillar',
      values: { colorway: 'cyber_transit', accentColor: '#00E5FF', pillarHeight: 3.6, hasWayfindingSign: true, hasIntercomUnit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wayfinding Express Column',
      values: { colorway: 'steel_industrial', accentColor: '#FF9E2C', pillarHeight: 3.2, hasWayfindingSign: true, hasIntercomUnit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'subway_ticket_gate',
    'metro_platform_bench',
    'overhead_transit_signboard',
    'subway_route_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_ceramic', 'steel_industrial', 'cyber_transit'], 'metro_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 2.8, 4.0, 3.4);
  const hasWayfindingSign = options.hasWayfindingSign !== undefined ? Boolean(options.hasWayfindingSign) : true;
  const hasIntercomUnit = options.hasIntercomUnit !== undefined ? Boolean(options.hasIntercomUnit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, hasWayfindingSign, hasIntercomUnit, nightMode, scale: scaleVal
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
    metro_ceramic: {
      ceramic: '#E8ECEF',
      concrete: '#767E8A',
      steel: '#B8C4D0',
      iron: '#363E48',
      band: '#2F6FD6',
      emissive: '#FF9E2C',
      lineCode: 'M1',
      stationName: 'CENTRAL'
    },
    steel_industrial: {
      ceramic: '#8D98A6',
      concrete: '#5C646E',
      steel: '#C4CFD9',
      iron: '#2E343D',
      band: '#D97B29',
      emissive: '#FF9E2C',
      lineCode: 'M4',
      stationName: 'FOUNDRY'
    },
    cyber_transit: {
      ceramic: '#3E4756',
      concrete: '#2D3440',
      steel: '#9AA8B8',
      iron: '#232933',
      band: '#1FA2C4',
      emissive: '#00E5FF',
      lineCode: 'C9',
      stationName: 'NEXUS'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_ceramic;
  const accentHex = resolveHex(accentColor, pal.emissive);
  const bandHex = resolveHex(accentColor, pal.band);

  const S = scaleVal;
  const pillarH = pillarHeight * S;
  const footH = 0.08 * S;
  const plinthBodyH = 0.34 * S;
  const plinthH = footH + plinthBodyH;
  const plinthW = 0.72 * S;
  const shaftW = 0.54 * S;
  const neckH = 0.08 * S;
  const ledH = 0.036 * S;
  const capH = 0.24 * S;
  const flangeH = 0.07 * S;
  const crownTotalH = neckH + ledH + capH + flangeH;
  const shaftTopY = pillarH - crownTotalH;
  const shaftH = shaftTopY - plinthH;
  const capW = 0.68 * S;
  const mapW = 0.40 * S;
  const mapH = 0.66 * S;
  const mapY = plinthH + shaftH * 0.44;
  const bandH = 0.14 * S;
  const bandY = shaftTopY - 0.34 * S;
  const signW = 0.66 * S;
  const signH = 0.30 * S;
  const signD = 0.11 * S;
  const signY = shaftTopY - 0.24 * S;
  const signGapX = 0.10 * S;
  const intercomW = 0.28 * S;
  const intercomH = 0.42 * S;
  const intercomY = plinthH + shaftH * 0.42;

  const L = strictLayout({
    S, pillarH, footH, plinthBodyH, plinthH, plinthW, shaftW,
    neckH, ledH, capH, flangeH, crownTotalH, shaftTopY, shaftH, capW,
    mapW, mapH, mapY, bandH, bandY,
    signW, signH, signD, signY, signGapX,
    intercomW, intercomH, intercomY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const weather = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matCeramic = makeMat('mat_pillar_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: weather,
    aoYRange: [0, L.pillarH]
  });
  const matConcrete = makeMat('mat_pillar_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weather,
    aoYRange: [0, L.pillarH]
  });
  const matSteel = makeMat('mat_pillar_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: weather
  });
  const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    weathering: weather
  });
  const matBand = makeMat('mat_pillar_band', 'secondary_trim', {
    color: bandHex, roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_pillar_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matEmissive = makeMat('mat_pillar_emissive', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.05,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMapDecal = makeCanvasDecal('mat_pillar_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2A38';
    ctx2d.fillRect(0, 0, w, 92);
    ctx2d.fillStyle = bandHex;
    ctx2d.fillRect(0, 92, w, 14);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(`${pal.lineCode}  ${pal.stationName}`, 28, 58, w - 56);

    ctx2d.strokeStyle = '#D5DEE8';
    ctx2d.lineWidth = 2;
    for (let gx = 48; gx < w; gx += 64) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 118); ctx2d.lineTo(gx, h - 110); ctx2d.stroke();
    }
    for (let gy = 148; gy < h - 110; gy += 64) {
      ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
    }

    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.strokeStyle = bandHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(56, 330); ctx2d.lineTo(180, 230); ctx2d.lineTo(340, 230); ctx2d.lineTo(456, 165);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D9434E';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(90, 155); ctx2d.lineTo(256, 230); ctx2d.lineTo(256, 365);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 250); ctx2d.lineTo(180, 320); ctx2d.lineTo(432, 320);
    ctx2d.stroke();

    const stops = [[56, 330], [180, 230], [256, 230], [340, 230], [456, 165], [256, 365], [432, 320]];
    for (const [sx, sy] of stops) {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.strokeStyle = '#1E2A38';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath(); ctx2d.arc(sx, sy, 10, 0, Math.PI * 2); ctx2d.fill(); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(24, h - 94, w - 48, 70);
    ctx2d.fillStyle = '#1E2A38';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('METRO NETWORK MAP  •  YOU ARE HERE', 40, h - 52, w - 80);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.24, metalness: 0.05,
    emissive: '#DDEEFF', emissiveIntensity: nightMode ? 0.78 : 0.14,
    dayEmissive: '#DDEEFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#DDEEFF', nightEmissiveIntensity: 0.78
  });

  const matPlaqueDecal = makeCanvasDecal('mat_pillar_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2733';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = bandHex;
    ctx2d.fillRect(0, 0, 24, h);
    ctx2d.fillRect(w - 24, 0, 24, h);
    ctx2d.strokeStyle = '#D8E0E8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 14, w - 64, h - 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(`${pal.stationName}  •  ${pal.lineCode}`, w * 0.5, h * 0.62, w - 96);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.30, metalness: 0.08
  });

  const matWayfindDecal = makeCanvasDecal('mat_pillar_wayfind_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = bandHex;
    ctx2d.fillRect(0, 0, w, 26);

    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.arc(72, 108, 36, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1B2430';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.lineCode, 72, 120, 62);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PLATFORM 1  →', 128, 102, w - 152);

    ctx2d.fillStyle = '#C9D6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('NORTHBOUND  •  EXIT A', 128, 148, w - 152);

    ctx2d.fillStyle = '#2B3748';
    ctx2d.fillRect(24, h - 62, w - 48, 40);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NEXT TRAIN  2 MIN', 42, h - 34, w - 84);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: '#FFF2DA', emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: '#FFF2DA', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFF2DA', nightEmissiveIntensity: 0.85
  });

  const matIntercomDecal = makeCanvasDecal('mat_pillar_intercom_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262E38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D9434E';
    ctx2d.fillRect(14, 14, w - 28, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HELP / SOS', w * 0.5, 52, w - 40);

    ctx2d.fillStyle = '#161B22';
    for (let row = 0; row < 6; row++) {
      ctx2d.fillRect(42, 92 + row * 16, w - 84, 7);
    }
    ctx2d.fillStyle = '#C9D4E0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PRESS FOR INFO', w * 0.5, h - 30, w - 36);
  }, {
    width: 256, height: 320, transparent: false, roughness: 0.34, metalness: 0.10
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_ceramic;
    const eHex = rHex(applied.accentColor, p.emissive);
    const bHex = rHex(applied.accentColor, p.band);
    if (matByName.mat_pillar_ceramic) matByName.mat_pillar_ceramic.color.set(p.ceramic);
    if (matByName.mat_pillar_concrete) matByName.mat_pillar_concrete.color.set(p.concrete);
    if (matByName.mat_pillar_steel) matByName.mat_pillar_steel.color.set(p.steel);
    if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
    if (matByName.mat_pillar_band) matByName.mat_pillar_band.color.set(bHex);
    if (matByName.mat_pillar_emissive) {
      matByName.mat_pillar_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_pillar_emissive, eHex, 0.28);
      setNightEmissive(matByName.mat_pillar_emissive, eHex, 1.45);
    }
    if (matByName.mat_pillar_map_decal) {
      setDayEmissive(matByName.mat_pillar_map_decal, '#DDEEFF', 0.14);
      setNightEmissive(matByName.mat_pillar_map_decal, '#DDEEFF', 0.78);
    }
    if (matByName.mat_pillar_wayfind_decal) {
      setDayEmissive(matByName.mat_pillar_wayfind_decal, '#FFF2DA', 0.16);
      setNightEmissive(matByName.mat_pillar_wayfind_decal, '#FFF2DA', 0.85);
    }
  });

  // --- Primary Tier 1: Terrazzo / Concrete Base Plinth ---
  const plinthFoot = markNamedPart(makeMesh(
    'pillar_plinth_foot',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.footH, L.plinthW, 0.018 * S, 2, smooth)),
    matConcrete
  ));
  plinthFoot.position.set(0, L.footH * 0.5, 0);
  animGroup.add(plinthFoot);

  const plinthBody = markNamedPart(makeMesh(
    'pillar_plinth_body',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.045 * S, L.plinthBodyH + 0.02 * S, L.plinthW - 0.045 * S, 0.024 * S, 2, smooth, 0.92)),
    matConcrete
  ));
  plinthBody.position.set(0, L.footH + L.plinthBodyH * 0.5 - 0.01 * S, 0);
  animGroup.add(plinthBody);

  const kickCollar = markNamedPart(makeMesh(
    'pillar_kick_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.056 * S, 0.068 * S, L.shaftW + 0.056 * S, 0.014 * S, 2, 2.5)),
    matSteel
  ));
  kickCollar.position.set(0, L.plinthH + 0.026 * S, 0);
  animGroup.add(kickCollar);

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.plinthBodyH * 0.72, 0.064 * S, 0.012 * S, 1, 2.5));
  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`plinth_bumper_${tag}`, bumperGeo, matIron);
      bumper.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.footH + L.plinthBodyH * 0.44, sz * (L.plinthW * 0.5 - 0.042 * S));
      animGroup.add(bumper);

      const baseBolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matSteel);
      baseBolt.position.set(sx * (L.plinthW * 0.5 - 0.046 * S), L.footH + 0.008 * S, sz * (L.plinthW * 0.5 - 0.046 * S));
      animGroup.add(baseBolt);
    }
  }
  bumperGeo.dispose();

  // --- Primary Tier 2: Ceramic / Cladded Column Shaft & Steel Guards ---
  const shaftCore = markNamedPart(makeMesh(
    'pillar_shaft_core',
    makeRoundedBox(L.shaftW, L.shaftH + 0.04 * S, L.shaftW, 0.042 * S, 2, smooth),
    matCeramic
  ));
  shaftCore.position.set(0, L.plinthH + L.shaftH * 0.5, 0);
  animGroup.add(shaftCore);

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.shaftH - 0.09 * S, 0.052 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`shaft_corner_guard_${tag}`, guardGeo, matSteel);
      guard.position.set(sx * (L.shaftW * 0.5 - 0.016 * S), L.plinthH + L.shaftH * 0.5, sz * (L.shaftW * 0.5 - 0.016 * S));
      animGroup.add(guard);
    }
  }
  guardGeo.dispose();

  const lineBand = markNamedPart(makeMesh(
    'pillar_line_band',
    makeRoundedBox(L.shaftW + 0.028 * S, L.bandH, L.shaftW + 0.028 * S, 0.012 * S, 2, 2.5),
    matBand
  ));
  lineBand.position.set(0, L.bandY, 0);
  animGroup.add(lineBand);

  const trimBandGeo = makeRoundedBox(L.shaftW + 0.042 * S, 0.026 * S, L.shaftW + 0.042 * S, 0.008 * S, 1, 2.6);
  for (const [ti, ty] of [[1, L.bandY - L.bandH * 0.5 - 0.010 * S], [2, L.bandY + L.bandH * 0.5 + 0.010 * S]]) {
    const trimBand = makeMesh(`pillar_band_trim_${ti}`, trimBandGeo, matSteel);
    trimBand.position.set(0, ty, 0);
    animGroup.add(trimBand);
  }
  trimBandGeo.dispose();

  // --- Front (+Z) Recessed Illuminated Metro Map Lightbox ---
  const mapFrame = markNamedPart(makeMesh(
    'pillar_map_frame',
    bakeConvexEdgeHighlight(makeRecessedPanel(L.mapW, L.mapH, 0.064 * S, 0.032 * S, 0.034 * S, 0.009 * S, { upAxis: '+z' })),
    matIron
  ));
  mapFrame.position.set(0, L.mapY, L.shaftW * 0.5 + 0.018 * S);
  animGroup.add(mapFrame);

  mountSurfaceDecal('pillar_map_decal', mapFrame, matMapDecal, [L.mapW - 0.072 * S, L.mapH - 0.072 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.034 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const mapGlass = markNamedPart(makeMesh(
    'pillar_map_glass',
    makeRoundedBox(L.mapW - 0.070 * S, L.mapH - 0.070 * S, 0.008 * S, 0.003 * S, 1, 2.5),
    matGlass,
    false
  ));
  mapGlass.position.set(0, L.mapY, L.shaftW * 0.5 + 0.042 * S);
  animGroup.add(mapGlass);

  // --- Back (-Z) Station Plaque & Asymmetric Electrical Conduit ---
  const backPlaque = markNamedPart(makeMesh(
    'pillar_back_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.74, 0.21 * S, 0.026 * S, 0.008 * S, 1, 2.6)),
    matIron
  ));
  backPlaque.position.set(0, L.bandY, -(L.shaftW * 0.5 + 0.012 * S));
  animGroup.add(backPlaque);

  mountSurfaceDecal('pillar_back_plaque_decal', backPlaque, matPlaqueDecal, [L.shaftW * 0.68, 0.17 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitX = -L.shaftW * 0.24;
  const conduitZ = -(L.shaftW * 0.5 + 0.028 * S);
  const rConduit = 0.017 * S;
  const conduitPts = [
    [conduitX, L.plinthH + 0.02 * S, conduitZ + 0.024 * S],
    [conduitX, L.plinthH + 0.08 * S, conduitZ],
    [conduitX, L.shaftTopY - 0.04 * S, conduitZ],
    [conduitX, L.shaftTopY + 0.03 * S, conduitZ + 0.028 * S]
  ];
  const conduitMesh = markNamedPart(makeMesh(
    'pillar_back_conduit',
    makeTaperedTube(conduitPts, rConduit, 18, 8),
    matSteel
  ));
  animGroup.add(conduitMesh);

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.028 * S, 0.052 * S, 0.006 * S, 1, 2.5));
  for (const [ci, frac] of [[1, 0.24], [2, 0.56], [3, 0.84]]) {
    const cMesh = makeMesh(`pillar_conduit_clamp_${ci}`, clampGeo, matIron);
    cMesh.position.set(conduitX, L.plinthH + L.shaftH * frac, -(L.shaftW * 0.5 + 0.018 * S));
    animGroup.add(cMesh);
  }
  clampGeo.dispose();

  const junctionBox = markNamedPart(makeMesh(
    'pillar_junction_box',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.058 * S, 0.010 * S, 1, 2.5)),
    matIron
  ));
  junctionBox.position.set(conduitX, L.plinthH + 0.28 * S, -(L.shaftW * 0.5 + 0.022 * S));
  animGroup.add(junctionBox);

  // --- Structure Knob 1: Cantilevered Dual-Sided Wayfinding Lightbox (+X) ---
  let wayfindBox = null;
  if (hasWayfindingSign) {
    const signCenterX = L.shaftW * 0.5 + L.signGapX + L.signW * 0.5;
    wayfindBox = markNamedPart(makeMesh(
      'pillar_wayfind_box',
      bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.016 * S, 2, 2.5)),
      matIron
    ));
    wayfindBox.position.set(signCenterX, L.signY, 0);
    animGroup.add(wayfindBox);

    const signCap = makeMesh(
      'pillar_wayfind_cap',
      bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.024 * S, 0.028 * S, L.signD + 0.022 * S, 0.008 * S, 1, 2.6)),
      matSteel
    );
    signCap.position.set(signCenterX, L.signY + L.signH * 0.5 + 0.008 * S, 0);
    animGroup.add(signCap);

    const mountPlate = makeMesh(
      'pillar_wayfind_flange',
      bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.signH * 0.88, 0.14 * S, 0.008 * S, 1, 2.6)),
      matSteel
    );
    mountPlate.position.set(L.shaftW * 0.5 + 0.008 * S, L.signY, 0);
    animGroup.add(mountPlate);

    for (const [si, dy] of [[1, L.signH * 0.30], [2, -L.signH * 0.30]]) {
      const strut = makeStrutBetween(
        `pillar_wayfind_strut_${si}`,
        [L.shaftW * 0.5 - 0.015 * S, L.signY + dy, 0],
        [L.shaftW * 0.5 + L.signGapX + 0.020 * S, L.signY + dy, 0],
        0.018 * S,
        matSteel,
        { radialSeg: 8 }
      );
      animGroup.add(strut);
    }

    mountSurfaceDecal('pillar_wayfind_decal_front', wayfindBox, matWayfindDecal, [L.signW - 0.052 * S, L.signH - 0.052 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('pillar_wayfind_decal_back', wayfindBox, matWayfindDecal, [L.signW - 0.052 * S, L.signH - 0.052 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- Structure Knob 2: Emergency Intercom & Beacon Unit (-X) ---
  if (hasIntercomUnit) {
    const intercomHousing = markNamedPart(makeMesh(
      'pillar_intercom_housing',
      bakeConvexEdgeHighlight(makeRecessedPanel(0.068 * S, L.intercomH, L.intercomW, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' })),
      matIron
    ));
    intercomHousing.position.set(-(L.shaftW * 0.5 + 0.020 * S), L.intercomY, 0);
    animGroup.add(intercomHousing);

    mountSurfaceDecal('pillar_intercom_decal', intercomHousing, matIntercomDecal, [L.intercomW - 0.060 * S, L.intercomH - 0.060 * S], {
      face: '-x',
      insideRecess: true,
      recessDepth: 0.028 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const rButton = 0.022 * S;
    const callBtn = makeMesh('pillar_intercom_button', new THREE.CylinderGeometry(rButton, rButton * 1.08, 0.026 * S, 10), matBand);
    callBtn.rotation.z = Math.PI * 0.5;
    callBtn.position.set(-(L.shaftW * 0.5 + 0.044 * S), L.intercomY - 0.075 * S, 0);
    animGroup.add(callBtn);

    const rBeacon = 0.030 * S;
    const beaconBase = makeMesh('pillar_intercom_beacon_base', new THREE.CylinderGeometry(rBeacon * 1.15, rBeacon * 1.25, 0.024 * S, 10), matSteel);
    beaconBase.position.set(-(L.shaftW * 0.5 + 0.024 * S), L.intercomY + L.intercomH * 0.5 + 0.010 * S, 0);
    animGroup.add(beaconBase);

    const beaconDome = markNamedPart(makeMesh('pillar_intercom_beacon', new THREE.SphereGeometry(rBeacon, 12, 8), matEmissive, false));
    beaconDome.position.set(-(L.shaftW * 0.5 + 0.024 * S), L.intercomY + L.intercomH * 0.5 + 0.032 * S, 0);
    animGroup.add(beaconDome);
  }

  // --- Primary Tier 3: Illuminated Capital, Gussets & Ceiling Crown Flange ---
  const capNeck = markNamedPart(makeMesh(
    'pillar_capital_neck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.072 * S, L.neckH, L.shaftW + 0.072 * S, 0.014 * S, 2, 2.5)),
    matIron
  ));
  capNeck.position.set(0, L.shaftTopY + L.neckH * 0.5, 0);
  animGroup.add(capNeck);

  const ledCollar = markNamedPart(makeMesh(
    'pillar_led_collar',
    makeRoundedBox(L.shaftW + 0.048 * S, L.ledH, L.shaftW + 0.048 * S, 0.008 * S, 1, 2.6),
    matEmissive,
    false
  ));
  ledCollar.position.set(0, L.shaftTopY + L.neckH + L.ledH * 0.5, 0);
  animGroup.add(ledCollar);

  const capFlare = markNamedPart(makeMesh(
    'pillar_capital_flare',
    bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.88, L.capH, L.capW * 0.88, 0.020 * S, 2, smooth, 1.18)),
    matConcrete
  ));
  capFlare.position.set(0, L.shaftTopY + L.neckH + L.ledH + L.capH * 0.5, 0);
  animGroup.add(capFlare);

  const crownFlange = markNamedPart(makeMesh(
    'pillar_crown_flange',
    bakeConvexEdgeHighlight(makeRoundedBox(L.capW + 0.07 * S, L.flangeH, L.capW + 0.07 * S, 0.014 * S, 1, 2.6)),
    matSteel
  ));
  crownFlange.position.set(0, L.pillarH - L.flangeH * 0.5, 0);
  animGroup.add(crownFlange);

  const crownBoss = makeMesh(
    'pillar_crown_boss',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.62, 0.032 * S, L.shaftW * 0.62, 0.010 * S, 1, 2.6)),
    matIron
  );
  crownBoss.position.set(0, L.pillarH - 0.004 * S, 0);
  animGroup.add(crownBoss);

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11 * S, 0], [0, -0.15 * S]],
    0.034 * S,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const gussetConfigs = [
    ['r', -L.shaftW * 0.5 + 0.01 * S, 0, Math.PI],
    ['l', L.shaftW * 0.5 - 0.01 * S, 0, 0],
    ['f', 0, L.shaftW * 0.5 - 0.01 * S, -Math.PI * 0.5],
    ['b', 0, -L.shaftW * 0.5 + 0.01 * S, Math.PI * 0.5]
  ];
  for (const [gtag, gx, gz, rotY] of gussetConfigs) {
    const gusset = makeMesh(`pillar_capital_gusset_${gtag}`, gussetGeo, matIron);
    gusset.position.set(gx, L.pillarH - L.flangeH - 0.012 * S, gz);
    gusset.rotation.y = rotY;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const topBolt = makeMesh(`crown_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      topBolt.position.set(sx * (L.capW * 0.5 - 0.032 * S), L.pillarH + 0.004 * S, sz * (L.capW * 0.5 - 0.032 * S));
      animGroup.add(topBolt);
    }
  }
  boltGeo.dispose();

  // --- Standard Sockets & Colliders ---
  addSocket('wall_mount', animGroup, [0, L.mapY, L.shaftW * 0.5 + 0.052 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.pillarH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.shaftW * 0.5 + 0.02 * S, L.signY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthFoot, shaftCore, crownFlange], {
    name: 'col_pillar_column',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (wayfindBox) {
    addAutoCollider(wayfindBox, {
      name: 'col_wayfind_sign',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }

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