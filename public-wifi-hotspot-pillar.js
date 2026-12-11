// Asset: public_wifi_hotspot_pillar | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Smart-city public Wi-Fi hotspot pillar with recessed digital kiosk display, glowing beacon crown,
// configurable MIMO antennas, optional cantilevered Qi/USB-C charging shelf, and optional solar visor canopy.

export const meta = {
  id: 'public_wifi_hotspot_pillar',
  name: 'Public Wi-Fi Hotspot Pillar',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'digital_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['city', 'wifi', 'hotspot', 'kiosk', 'pillar', 'signage', 'smart_city', 'telecom'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Pedestrian interaction zone in front of the Wi-Fi display and charging shelf',
    top_stack: 'Top crown anchor for auxiliary status signifiers or small sensor modules',
    slot_1: 'Charging shelf pad for resting a phone or small handheld prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_silver',
      options: ['civic_silver', 'smart_midnight', 'eco_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.40,
      step: 0.05
    },
    antennaCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasChargingShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarCanopy: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Civic Silver Wi-Fi Pillar',
      values: {
        colorway: 'civic_silver',
        accentColor: '',
        pillarHeight: 2.85,
        antennaCount: 2,
        hasChargingShelf: true,
        hasSolarCanopy: false,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Street Node',
      values: {
        colorway: 'smart_midnight',
        accentColor: '',
        pillarHeight: 2.40,
        antennaCount: 1,
        hasChargingShelf: false,
        hasSolarCanopy: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Solar 5G Flagship Hub',
      values: {
        colorway: 'eco_emerald',
        accentColor: '#00E5FF',
        pillarHeight: 3.40,
        antennaCount: 3,
        hasChargingShelf: true,
        hasSolarCanopy: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Beacon Hotspot',
      values: {
        colorway: 'smart_midnight',
        accentColor: '#00E5FF',
        pillarHeight: 2.95,
        antennaCount: 2,
        hasChargingShelf: true,
        hasSolarCanopy: false,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Solar Eco Totem',
      values: {
        colorway: 'eco_emerald',
        accentColor: '#FF9E2C',
        pillarHeight: 3.10,
        antennaCount: 2,
        hasChargingShelf: false,
        hasSolarCanopy: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'smart_city_bus_shelter',
    'ev_charging_station_kiosk',
    'digital_wayfinding_totem',
    'solar_street_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_silver', 'smart_midnight', 'eco_emerald'], 'civic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 2.40, 3.40, 2.85);
  const antennaCount = clampInt(options.antennaCount, 1, 3, 2);
  const hasChargingShelf = options.hasChargingShelf !== undefined ? Boolean(options.hasChargingShelf) : true;
  const hasSolarCanopy = Boolean(options.hasSolarCanopy);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, antennaCount, hasChargingShelf, hasSolarCanopy, nightMode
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
    civic_silver:   { body: '#D6DEE6', trim: '#39434F', stone: '#7A828E', metal: '#B8C4D0', accent: '#00E5FF', sos: '#E04B5A' },
    smart_midnight: { body: '#2F3845', trim: '#1F2630', stone: '#68717D', metal: '#9AA7B6', accent: '#00E5FF', sos: '#FF5252' },
    eco_emerald:    { body: '#E6EFEA', trim: '#255D4A', stone: '#7F8682', metal: '#C6B37C', accent: '#38E8A8', sos: '#FF7043' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_silver;
  const glowHex = resolveHex(accentColor, pal.accent);

  const smoothVal = roleProfile.smoothness || 2.35;
  const plinthH = 0.16;
  const plinthW = 0.74;
  const plinthD = 0.52;
  const collarH = 0.07;
  const collarW = 0.62;
  const collarD = 0.38;
  const crownH = 0.14;
  const beaconH = 0.11;
  const capTopH = 0.055;
  const bodyH = pillarHeight - plinthH - collarH - crownH - beaconH - capTopH;
  const bodyW = 0.54;
  const bodyD = 0.28;
  const bodyBaseY = plinthH + collarH;
  const bodyTopY = bodyBaseY + bodyH;
  const crownBaseY = bodyTopY;
  const beaconCenterY = crownBaseY + crownH + beaconH * 0.5;
  const crownTopY = crownBaseY + crownH + beaconH + capTopH;
  const screenW = 0.40;
  const screenH = Math.min(0.86, bodyH * 0.42);
  const screenCenterY = bodyBaseY + bodyH * 0.58;
  const shelfY = screenCenterY - screenH * 0.5 - 0.14;
  const shelfW = 0.44;
  const shelfD = 0.20;
  const shelfH = 0.042;
  const shelfZ = bodyD * 0.5 + shelfD * 0.5 - 0.015;
  const shelfTopY = shelfY + shelfH * 0.5;
  const rBeacon = 0.135;
  const rAntenna = 0.022;
  const rBolt = 0.022;
  const rPad = 0.056;

  const L = strictLayout({
    pillarHeight, antennaCount, hasChargingShelf, hasSolarCanopy,
    plinthH, plinthW, plinthD, collarH, collarW, collarD,
    crownH, beaconH, capTopH, bodyH, bodyW, bodyD,
    bodyBaseY, bodyTopY, crownBaseY, beaconCenterY, crownTopY,
    screenW, screenH, screenCenterY,
    shelfY, shelfW, shelfD, shelfH, shelfZ, shelfTopY,
    rBeacon, rAntenna, rBolt, rPad
  });

  const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBody = makeMat('mat_pillar_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pillar_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.24, hdrMetalness: 0.58
  });
  const matMetal = makeMat('mat_pillar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pillar_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pillar_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false
  });
  const matEmissive = makeMat('mat_wifi_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSos = makeMat('mat_pillar_sos', 'emissive_core', {
    color: pal.sos, roughness: 0.22, metalness: 0.10,
    emissive: pal.sos, emissiveIntensity: nightMode ? 1.05 : 0.16,
    dayEmissive: pal.sos, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.sos, nightEmissiveIntensity: 1.05
  });

  const matScreenDecal = makeCanvasDecal('mat_wifi_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);

    const grad = ctx2d.createLinearGradient(0, 0, 0, h * 0.34);
    grad.addColorStop(0, '#0F4C75');
    grad.addColorStop(1, '#12263A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(16, 16, w - 32, h * 0.30);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    for (const rad of [24, 46, 68]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, 118, rad, -Math.PI * 0.78, -Math.PI * 0.22);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 128, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FREE PUBLIC WI-FI', w * 0.5, 210, w - 56);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SSID: CITY_OPEN_5G', w * 0.5, 250, w - 56);

    ctx2d.fillStyle = '#162B40';
    ctx2d.fillRect(36, 276, w - 72, 110);
    ctx2d.strokeStyle = '#2B5B84';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(36, 276, w - 72, 110);

    for (let i = 0; i < 5; i++) {
      const bx = 64 + i * 32;
      const bh = 22 + i * 14;
      ctx2d.fillStyle = i < 4 ? '#38E8A8' : glowHex;
      ctx2d.fillRect(bx, 366 - bh, 20, bh);
    }
    ctx2d.fillStyle = '#CFE8F7';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('500 Mbps', 248, 326, 210);
    ctx2d.fillStyle = '#8FB6D4';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('SIGNAL: STRONG', 248, 360, 210);

    ctx2d.fillStyle = '#102235';
    ctx2d.fillRect(36, 404, w - 72, 74);
    ctx2d.fillStyle = '#E6F4FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP FOR CITY MAP & USB CHARGE', w * 0.5, 448, w - 88);
  }, {
    width: 512, height: 512, transparent: false, roughness: 0.24, metalness: 0.08,
    emissive: '#4FB8D9', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#4FB8D9', dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_wifi_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2733';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA7B6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SMART CITY NODE', w * 0.5, 52, w - 32);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ID: WIFI-HUB-04', w * 0.5, 92, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_silver;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
    if (matByName.mat_pillar_body) matByName.mat_pillar_body.color.set(p.body);
    if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
    if (matByName.mat_pillar_metal) matByName.mat_pillar_metal.color.set(p.metal);
    if (matByName.mat_wifi_emissive) {
      matByName.mat_wifi_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_wifi_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_wifi_emissive, gHex, 1.45);
    }
    if (matByName.mat_pillar_sos) {
      matByName.mat_pillar_sos.color.set(p.sos);
      setDayEmissive(matByName.mat_pillar_sos, p.sos, 0.16);
      setNightEmissive(matByName.mat_pillar_sos, p.sos, 1.05);
    }
    if (matByName.mat_wifi_screen_decal) {
      setDayEmissive(matByName.mat_wifi_screen_decal, '#4FB8D9', 0.22);
      setNightEmissive(matByName.mat_wifi_screen_decal, gHex, 0.85);
    }
  });

  // 1. Primary Base Plinth, Collar & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028, 2, smoothVal, 0.92));
  const plinthMesh = markNamedPart(makeMesh('pillar_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH + 0.014, L.collarD, 0.022, 2, smoothVal, 0.95));
  const collarMesh = markNamedPart(makeMesh('pillar_plinth_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.007, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.026, 6);
  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pillar_anchor_bolt_${boltIdx++}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.plinthW * 0.40), L.plinthH + 0.006, sz * (L.plinthD * 0.38));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Monolith Column & Side Anodized Channels
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH + 0.02, L.bodyD, 0.068, 2, smoothVal, 0.95);
  const bodyMesh = markNamedPart(makeMesh('pillar_main_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.bodyH - 0.14, 0.072, 0.010, 1, 2.5));
  const sideLedGeo = makeRoundedBox(0.016, L.bodyH - 0.36, 0.022, 0.005, 1, 2.2);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`pillar_side_rail_${sideTag}`, sideRailGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.49), L.bodyBaseY + L.bodyH * 0.5, 0);
    animGroup.add(rail);

    const led = makeMesh(`pillar_side_led_${sideTag}`, sideLedGeo, matEmissive, false);
    led.position.set(sx * (L.bodyW * 0.50 + 0.012), L.bodyBaseY + L.bodyH * 0.52, 0);
    animGroup.add(led);
  }
  sideRailGeo.dispose();
  sideLedGeo.dispose();

  // 3. Front Header Crest & Sculpted 3D Wi-Fi Arc Signifier
  const headerY = L.bodyTopY - 0.18;
  const headerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.24, 0.036, 0.012, 1, 2.6));
  const headerBand = markNamedPart(makeMesh('pillar_header_band', headerBandGeo, matTrim));
  headerBand.position.set(0, headerY, L.bodyD * 0.5 + 0.006);
  animGroup.add(headerBand);
  headerBandGeo.dispose();

  const wifiDot = makeMesh('pillar_wifi_dot', new THREE.SphereGeometry(0.018, 10, 8), matEmissive, false);
  wifiDot.position.set(0, headerY - 0.055, L.bodyD * 0.5 + 0.026);
  animGroup.add(wifiDot);

  for (const [arcIdx, rArc] of [[1, 0.048], [2, 0.084]]) {
    const pts = [];
    const segs = 10;
    const thick = 0.016;
    for (let i = 0; i <= segs; i++) {
      const a = Math.PI * 0.24 + (Math.PI * 0.52) * (i / segs);
      pts.push([Math.cos(a) * (rArc + thick), Math.sin(a) * (rArc + thick)]);
    }
    for (let i = segs; i >= 0; i--) {
      const a = Math.PI * 0.24 + (Math.PI * 0.52) * (i / segs);
      pts.push([Math.cos(a) * rArc, Math.sin(a) * rArc]);
    }
    const arcGeo = makeBeveledExtrude(pts, 0.018, 0.004, { axis: 'z', bevelSegments: 1 });
    const arcMesh = makeMesh(`pillar_wifi_arc_${arcIdx}`, arcGeo, matEmissive, false);
    arcMesh.position.set(0, headerY - 0.058, L.bodyD * 0.5 + 0.024);
    animGroup.add(arcMesh);
    arcGeo.dispose();
  }

  // 4. Front Recessed Digital Display Bay, Screen Decal & Protective Glass
  const bezelD = 0.048;
  const bezelRecess = 0.022;
  const bezelZ = L.bodyD * 0.5 + 0.016;
  const bezelGeo = makeRecessedPanel(L.screenW + 0.064, L.screenH + 0.064, bezelD, 0.032, bezelRecess, 0.010, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('pillar_screen_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.screenCenterY, bezelZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW, L.screenH, 0.012, 0.004, 1, 2.2);
  const screenBack = makeMesh('pillar_screen_back', screenBackGeo, matTrim, false);
  screenBack.position.set(0, L.screenCenterY, bezelZ + bezelD * 0.5 - bezelRecess + 0.006);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('pillar_screen_ui', screenBack, matScreenDecal, [L.screenW * 0.96, L.screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW + 0.012, L.screenH + 0.012, 0.006, 0.003, 1, 2.0);
  const glassMesh = markNamedPart(makeMesh('pillar_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.screenCenterY, bezelZ + bezelD * 0.5 - 0.004);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Lower Front SOS / Help Intercom Module
  const sosY = L.hasChargingShelf ? L.shelfY - 0.22 : L.screenCenterY - L.screenH * 0.5 - 0.18;
  const sosPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.14, 0.026, 0.008, 1, 2.5));
  const sosPlate = markNamedPart(makeMesh('pillar_sos_plate', sosPlateGeo, matMetal));
  sosPlate.position.set(0, sosY, L.bodyD * 0.5 + 0.010);
  animGroup.add(sosPlate);
  sosPlateGeo.dispose();

  const sosBtnGeo = new THREE.CylinderGeometry(0.026, 0.030, 0.020, 12);
  const sosBtn = makeMesh('pillar_sos_button', sosBtnGeo, matSos, false);
  sosBtn.rotation.x = Math.PI / 2;
  sosBtn.position.set(-0.048, sosY, L.bodyD * 0.5 + 0.026);
  animGroup.add(sosBtn);
  sosBtnGeo.dispose();

  const speakerGeo = makeRoundedBox(0.072, 0.068, 0.014, 0.004, 1, 2.2);
  const speakerMesh = makeMesh('pillar_intercom_grille', speakerGeo, matTrim);
  speakerMesh.position.set(0.045, sosY, L.bodyD * 0.5 + 0.022);
  animGroup.add(speakerMesh);
  speakerGeo.dispose();

  // 6. Optional Cantilevered Qi Wireless & USB-C Charging Shelf (Structure Knob)
  if (L.hasChargingShelf) {
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.014, 2, smoothVal));
    const shelfMesh = markNamedPart(makeMesh('pillar_charging_shelf', shelfGeo, matTrim));
    shelfMesh.position.set(0, L.shelfY, L.shelfZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `pillar_shelf_strut_${sTag}`,
        [sx * (L.shelfW * 0.34), L.shelfY - 0.13, L.bodyD * 0.5 - 0.01],
        [sx * (L.shelfW * 0.34), L.shelfY - 0.01, L.shelfZ + L.shelfD * 0.25],
        [0.014, 0.012],
        matMetal,
        { embed: 0.015, radialSeg: 8, parent: animGroup }
      );
    }

    const qiPadGeo = new THREE.CylinderGeometry(L.rPad, L.rPad * 1.04, 0.012, 18);
    const qiPadMesh = markNamedPart(makeMesh('pillar_qi_pad', qiPadGeo, matRubber));
    qiPadMesh.position.set(-0.075, L.shelfTopY + 0.005, L.shelfZ + 0.01);
    animGroup.add(qiPadMesh);
    qiPadGeo.dispose();

    const matQiDecal = makeCanvasDecal('mat_qi_pad_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 64px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('Qi', w * 0.5, h * 0.58, w * 0.6);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.55, metalness: 0.1 });

    mountSurfaceDecal('pillar_qi_decal', qiPadMesh, matQiDecal, [L.rPad * 1.75, L.rPad * 1.75], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0035,
      parent: animGroup
    });

    const usbBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.048, 0.030, 0.008, 1, 2.4));
    const usbBay = makeMesh('pillar_usb_bay', usbBayGeo, matMetal);
    usbBay.position.set(0.10, L.shelfTopY + 0.022, L.bodyD * 0.5 + 0.014);
    animGroup.add(usbBay);
    usbBayGeo.dispose();

    const portSlotGeo = makeRoundedBox(0.026, 0.010, 0.012, 0.003, 1, 2.0);
    for (const [pTag, px] of [['l', 0.075], ['r', 0.125]]) {
      const port = makeMesh(`pillar_usb_port_${pTag}`, portSlotGeo, matEmissive, false);
      port.position.set(px, L.shelfTopY + 0.022, L.bodyD * 0.5 + 0.028);
      animGroup.add(port);
    }
    portSlotGeo.dispose();
  }

  // 7. Rear (-Z) Service Access Hatch, Louver Vents & Civic Node Badge
  const hatchH = Math.min(0.82, L.bodyH * 0.40);
  const hatchY = L.bodyBaseY + hatchH * 0.5 + 0.18;
  const hatchD = 0.036;
  const hatchGeo = makeRecessedPanel(L.bodyW * 0.72, hatchH, hatchD, 0.030, 0.012, 0.008, { upAxis: '-z' });
  const hatchMesh = markNamedPart(makeMesh('pillar_rear_hatch', hatchGeo, matTrim));
  hatchMesh.position.set(0, hatchY, -L.bodyD * 0.5 - 0.012);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.056, 8);
  for (const [hIdx, hy] of [[1, hatchY + hatchH * 0.28], [2, hatchY - hatchH * 0.28]]) {
    const hinge = makeMesh(`pillar_rear_hinge_${hIdx}`, hingeGeo, matMetal);
    hinge.position.set(-L.bodyW * 0.36, hy, -L.bodyD * 0.5 - 0.028);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const rearLockGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.018, 8);
  const rearLock = makeMesh('pillar_rear_lock', rearLockGeo, matMetal);
  rearLock.rotation.x = Math.PI / 2;
  rearLock.position.set(L.bodyW * 0.28, hatchY, -L.bodyD * 0.5 - 0.030);
  animGroup.add(rearLock);
  rearLockGeo.dispose();

  const ventBaseY = L.bodyTopY - 0.44;
  const ventSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.66, 0.022, 0.024, 0.005, 1, 2.2));
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`pillar_rear_vent_${i + 1}`, ventSlatGeo, matTrim);
    slat.position.set(0, ventBaseY - i * 0.048, -L.bodyD * 0.5 - 0.008);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  mountSurfaceDecal('pillar_rear_badge', bodyMesh, matRearDecal, [0.34, 0.16], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.38],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 8. Top Crown Cap, Glowing Beacon Core (core_pivot) & MIMO Antennas
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.06, L.crownH + 0.016, L.bodyD + 0.06, 0.028, 2, smoothVal, 1.04));
  const crownMesh = markNamedPart(makeMesh('pillar_crown_cap', crownGeo, matTrim));
  crownMesh.position.set(0, L.crownBaseY + L.crownH * 0.5 - 0.006, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y' }
  }));

  const beaconGeo = makeLatheProfile([
    [0, -L.beaconH * 0.56],
    [L.rBeacon * 0.94, -L.beaconH * 0.56],
    [L.rBeacon, -L.beaconH * 0.35],
    [L.rBeacon, L.beaconH * 0.35],
    [L.rBeacon * 0.94, L.beaconH * 0.56],
    [0, L.beaconH * 0.56]
  ], 20);
  const beaconMesh = markNamedPart(makeMesh('pillar_beacon_ring', beaconGeo, matEmissive, false));
  corePivot.add(beaconMesh);
  beaconGeo.dispose();

  const topCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.12, 0],
    [L.rBeacon * 1.08, L.capTopH * 0.55],
    [L.rBeacon * 0.85, L.capTopH],
    [0, L.capTopH]
  ], 20);
  const topCapMesh = markNamedPart(makeMesh('pillar_beacon_cap', topCapGeo, matMetal));
  topCapMesh.position.set(0, L.beaconCenterY + L.beaconH * 0.5 - 0.008, 0);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  const antH = 0.34;
  const antGeo = makeLatheProfile([
    [0, 0],
    [L.rAntenna * 1.45, 0],
    [L.rAntenna * 1.35, 0.045],
    [L.rAntenna, 0.06],
    [L.rAntenna * 0.88, antH - 0.035],
    [L.rAntenna * 0.55, antH - 0.012],
    [0, antH]
  ], 12);
  const antCollarGeo = new THREE.CylinderGeometry(L.rAntenna * 1.65, L.rAntenna * 1.80, 0.036, 12);

  const antOffsets = L.antennaCount === 1
    ? [[0, 0]]
    : L.antennaCount === 2
      ? [[-0.19, 0], [0.19, 0]]
      : [[-0.20, -0.02], [0, 0.04], [0.20, -0.02]];

  for (let i = 0; i < antOffsets.length; i++) {
    const [ax, az] = antOffsets[i];
    const isCenter = Math.abs(ax) < 0.01;
    const baseY = isCenter ? L.crownTopY - 0.010 : L.crownBaseY + L.crownH - 0.010;

    const aCollar = makeMesh(`pillar_antenna_collar_${i + 1}`, antCollarGeo, matMetal);
    aCollar.position.set(ax, baseY + 0.016, az);
    animGroup.add(aCollar);

    const antMesh = markNamedPart(makeMesh(`pillar_antenna_${i + 1}`, antGeo, matBody));
    antMesh.position.set(ax, baseY + 0.024, az);
    animGroup.add(antMesh);
  }
  antGeo.dispose();
  antCollarGeo.dispose();

  // 9. Optional Angled Solar Visor Canopy (Structure Knob)
  if (L.hasSolarCanopy) {
    const canopyW = L.bodyW + 0.34;
    const canopyD = 0.56;
    const canopyY = L.crownTopY + 0.09;
    const canopyZ = 0.10;
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, 0.036, canopyD, 0.012, 2, smoothVal));
    const canopyMesh = markNamedPart(makeMesh('pillar_solar_canopy', canopyGeo, matTrim));
    canopyMesh.position.set(0, canopyY, canopyZ);
    canopyMesh.rotation.x = -0.14;
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_solar_panel_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0F2544';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5CA4D6';
      ctx2d.lineWidth = 4;
      for (let gx = 1; gx < 6; gx++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w / 6) * gx, 10);
        ctx2d.lineTo((w / 6) * gx, h - 10);
        ctx2d.stroke();
      }
      for (let gy = 1; gy < 4; gy++) {
        ctx2d.beginPath();
        ctx2d.moveTo(10, (h / 4) * gy);
        ctx2d.lineTo(w - 10, (h / 4) * gy);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#A8D0EC';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.32 });

    mountSurfaceDecal('pillar_solar_cells', canopyMesh, matSolarDecal, [canopyW * 0.88, canopyD * 0.84], {
      face: '+y',
      surfaceOffset: 0.004,
      parent: canopyMesh
    });

    for (const [cTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `pillar_canopy_strut_${cTag}`,
        [sx * (L.bodyW * 0.36), L.crownBaseY + L.crownH - 0.01, -0.02],
        [sx * (L.bodyW * 0.42), canopyY - 0.01, canopyZ - 0.04],
        [0.018, 0.016],
        matMetal,
        { embed: 0.016, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 10. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasSolarCanopy ? L.crownTopY + 0.14 : L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasChargingShelf ? [0, L.shelfTopY + 0.01, L.shelfZ] : [0, L.plinthH, L.plinthD * 0.42],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_pillar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bodyMesh, crownMesh], {
    name: 'col_pillar_column',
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