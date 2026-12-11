// Asset: holographic_crosswalk_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'holographic_crosswalk_sign',
  name: 'Holographic Crosswalk Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'holographic_display', 'customizable_colorway'],
  sceneTags: ['signage', 'crosswalk', 'holographic', 'cyberpunk', 'street', 'pedestrian', 'traffic', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Pedestrian touch-button interaction point on the front lower column',
    top_beacon: 'Top crown mount for surveillance domes, drones, or status beacons',
    holo_fx: 'Center of the holographic crosswalk display volume for overlay VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_metro',
      options: ['neo_metro', 'hazard_amber', 'civic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signalState: {
      type: 'select',
      group: 'state',
      default: 'walk',
      options: ['walk', 'stop', 'caution']
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.5,
      max: 3.8,
      step: 0.1
    },
    hasSideCantilever: {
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
      label: 'Neo Metro Walk Sign',
      values: { colorway: 'neo_metro', accentColor: '', signalState: 'walk', postHeight: 3.1, hasSideCantilever: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Civic Post',
      values: { colorway: 'civic_white', accentColor: '', signalState: 'walk', postHeight: 2.5, hasSideCantilever: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Hazard Gantry',
      values: { colorway: 'hazard_amber', accentColor: '', signalState: 'caution', postHeight: 3.8, hasSideCantilever: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Stop Holo Signal',
      values: { colorway: 'neo_metro', accentColor: '#FF3B6B', signalState: 'stop', postHeight: 3.2, hasSideCantilever: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Caution Beacon',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', signalState: 'caution', postHeight: 3.0, hasSideCantilever: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyber_street_lamppost',
    'holographic_bus_stop_kiosk',
    'smart_traffic_bollard',
    'neon_pedestrian_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_metro', 'hazard_amber', 'civic_white'], 'neo_metro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signalState = pick(options.signalState, ['walk', 'stop', 'caution'], 'walk');
  const postHeight = clamp(options.postHeight, 2.5, 3.8, 3.1);
  const hasSideCantilever = options.hasSideCantilever !== undefined ? Boolean(options.hasSideCantilever) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signalState, postHeight, hasSideCantilever, nightMode, scale: scaleVal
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
    neo_metro:    { body: '#3A4350', trim: '#8F9CAA', dark: '#232830', hardware: '#C8A352', hazard: '#E5A932' },
    hazard_amber: { body: '#464C54', trim: '#E0A42E', dark: '#25292F', hardware: '#B8C4D0', hazard: '#F2B83B' },
    civic_white:  { body: '#D9E0E8', trim: '#4F5C6B', dark: '#2E3540', hardware: '#C7A24C', hazard: '#2F6FD6' }
  };
  const STATE_COLORS = {
    walk: '#00E5FF',
    stop: '#FF3B6B',
    caution: '#FF9E2C'
  };

  const pal = PALETTES[colorway] || PALETTES.neo_metro;
  const holoHex = resolveHex(accentColor, STATE_COLORS[signalState] || '#00E5FF');
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const S = scaleVal;

  const totalH = postHeight * S;
  const plinthH = 0.12 * S;
  const rPlinth = 0.34 * S;
  const bumperH = 0.24 * S;
  const bumperW = 0.36 * S;
  const bumperD = 0.36 * S;
  const colW = 0.20 * S;
  const colD = 0.22 * S;
  const colBaseY = plinthH + bumperH * 0.78;
  const colTopY = totalH - 0.14 * S;
  const colH = colTopY - colBaseY;
  const kioskY = 1.12 * S;
  const kioskW = 0.24 * S;
  const kioskH = 0.36 * S;
  const kioskD = 0.11 * S;
  const kioskFrontZ = colD * 0.5 + kioskD - 0.015 * S;
  const bayH = 0.74 * S;
  const bayBotY = colTopY - bayH - 0.14 * S;
  const bayTopY = colTopY - 0.14 * S;
  const holoCenterY = (bayBotY + bayTopY) * 0.5;
  const holoW = 0.56 * S;
  const holoH = 0.56 * S;
  const holoZ = colD * 0.5 + 0.18 * S;
  const boomY = colTopY - 0.36 * S;
  const boomLen = 0.86 * S;
  const topCapY = totalH;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, bumperH, bumperW, bumperD,
    colW, colD, colBaseY, colTopY, colH,
    kioskY, kioskW, kioskH, kioskD, kioskFrontZ,
    bayH, bayBotY, bayTopY, holoCenterY, holoW, holoH, holoZ,
    boomY, boomLen, topCapY
  });

  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matDark = makeMat('mat_sign_dark', 'stone_mineral', {
    color: pal.dark, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLensGlass = makeMat('mat_sign_lens_glass', 'glass_clear', {
    color: '#A8E6FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false,
    renderOrder: 2
  });
  const matHoloPane = makeMat('mat_holo_pane', 'glass_clear', {
    color: holoHex, roughness: 0.12, metalness: 0.05,
    transparent: true, opacity: 0.20, depthWrite: false,
    emissive: holoHex, emissiveIntensity: nightMode ? 0.85 : 0.32,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.32,
    nightEmissive: holoHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true, renderOrder: 3
  });
  const matHoloBeam = makeMat('mat_holo_beam', 'emissive_core', {
    color: holoHex, roughness: 0.18, metalness: 0.0,
    transparent: true, opacity: 0.16, depthWrite: false,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.15 : 0.40,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.40,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true, renderOrder: 1
  });
  const matEmissive = makeMat('mat_sign_emissive', 'emissive_core', {
    color: holoHex, roughness: 0.14, metalness: 0.10,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.45 : 0.55,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.55,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matEmissive, { pulseHz: 0.9, pulseAmpRange: [0.82, 1.18] });

  const matHoloDecal = makeCanvasDecal('mat_holo_crosswalk_decal', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = holoHex;
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    ctx.lineWidth = 4;
    ctx.globalAlpha = 0.28;
    for (let y = 36; y < h - 36; y += 16) {
      ctx.beginPath();
      ctx.moveTo(32, y);
      ctx.lineTo(w - 32, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1.0;

    ctx.fillStyle = holoHex;
    if (signalState === 'walk') {
      ctx.beginPath();
      ctx.arc(w * 0.50, h * 0.26, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 28;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.50, h * 0.35);
      ctx.lineTo(w * 0.48, h * 0.56);
      ctx.moveTo(w * 0.49, h * 0.40);
      ctx.lineTo(w * 0.34, h * 0.50);
      ctx.moveTo(w * 0.49, h * 0.40);
      ctx.lineTo(w * 0.66, h * 0.48);
      ctx.moveTo(w * 0.48, h * 0.56);
      ctx.lineTo(w * 0.36, h * 0.74);
      ctx.moveTo(w * 0.48, h * 0.56);
      ctx.lineTo(w * 0.62, h * 0.74);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(w * (0.18 + i * 0.18), h * 0.79, w * 0.11, h * 0.045);
      }
      ctx.font = 'bold 46px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('WALK  18', w * 0.5, h * 0.92, w - 88);
    } else if (signalState === 'stop') {
      ctx.beginPath();
      ctx.roundRect(w * 0.34, h * 0.42, w * 0.32, h * 0.28, 22);
      ctx.fill();
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.roundRect(w * (0.35 + i * 0.08), h * 0.20, w * 0.06, h * 0.26, 12);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.roundRect(w * 0.25, h * 0.46, w * 0.10, h * 0.18, 12);
      ctx.fill();
      ctx.font = 'bold 48px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('WAIT', w * 0.5, h * 0.87, w - 88);
    } else {
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.18);
      ctx.lineTo(w * 0.78, h * 0.68);
      ctx.lineTo(w * 0.22, h * 0.68);
      ctx.closePath();
      ctx.stroke();
      ctx.fillRect(w * 0.47, h * 0.34, w * 0.06, h * 0.17);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.59, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 44px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CAUTION', w * 0.5, h * 0.88, w - 88);
    }
  }, {
    width: 512, height: 512,
    roughness: 0.16, metalness: 0.05,
    alphaTest: 0.35, transparent: false,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.72,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matKioskDecal = makeCanvasDecal('mat_kiosk_label_decal', (ctx, w, h) => {
    ctx.fillStyle = '#1E242C';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = pal.hazard;
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#EEF4FA';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PRESS TO CROSS', w * 0.5, h * 0.46, w - 32);
    ctx.fillStyle = pal.hazard;
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('PEDESTRIAN SIGNAL', w * 0.5, h * 0.78, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.10 });

  const matServiceDecal = makeCanvasDecal('mat_service_plate_decal', (ctx, w, h) => {
    ctx.fillStyle = '#252B34';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = pal.hazard;
    ctx.fillRect(10, 10, w - 20, 22);
    ctx.fillStyle = '#1C2026';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HIGH VOLTAGE HOLO', w * 0.5, 27, w - 28);
    ctx.fillStyle = '#C8D2DC';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('UNIT XW-09', w * 0.5, h * 0.62, w - 28);
    ctx.font = '14px sans-serif';
    ctx.fillText('OPTICAL EMITTER', w * 0.5, h * 0.84, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_metro;
    const stHex = STATE_COLORS[applied.signalState] || '#00E5FF';
    const hHex = rHex(applied.accentColor, stHex);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_dark) matByName.mat_sign_dark.color.set(p.dark);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.hardware);
    if (matByName.mat_sign_emissive) {
      matByName.mat_sign_emissive.color.set(hHex);
      setDayEmissive(matByName.mat_sign_emissive, hHex, 0.55);
      setNightEmissive(matByName.mat_sign_emissive, hHex, 1.45);
    }
    if (matByName.mat_holo_pane) {
      matByName.mat_holo_pane.color.set(hHex);
      setDayEmissive(matByName.mat_holo_pane, hHex, 0.32);
      setNightEmissive(matByName.mat_holo_pane, hHex, 0.85);
    }
    if (matByName.mat_holo_beam) {
      matByName.mat_holo_beam.color.set(hHex);
      setDayEmissive(matByName.mat_holo_beam, hHex, 0.40);
      setNightEmissive(matByName.mat_holo_beam, hHex, 1.15);
    }
    if (matByName.mat_holo_crosswalk_decal) {
      setDayEmissive(matByName.mat_holo_crosswalk_decal, hHex, 0.72);
      setNightEmissive(matByName.mat_holo_crosswalk_decal, hHex, 1.50);
    }
  });

  // 1. Anchored Octagonal Base Plinth & Shock Bumper
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rBolt = 0.022 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.036 * S, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bolt = makeMesh(`plinth_anchor_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(Math.cos(a) * (L.rPlinth * 0.76), L.plinthH + 0.008 * S, Math.sin(a) * (L.rPlinth * 0.76));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperW, L.bumperH, L.bumperD, 0.032 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.84
  }));
  const bumperMesh = markNamedPart(makeMesh('base_shock_collar', bumperGeo, matBody));
  bumperMesh.position.set(0, L.plinthH + L.bumperH * 0.5 - 0.012 * S, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperW * 0.86, 0.042 * S, L.bumperD * 0.86, 0.012 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const collarRing = makeMesh('base_trim_collar', collarRingGeo, matTrim);
  collarRing.position.set(0, L.plinthH + L.bumperH - 0.010 * S, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  // 2. Main Structural Column, Side Ribs & Rear Armored Conduit (Back-3/4 Detail)
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.026 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.86
  }));
  const colMesh = markNamedPart(makeMesh('main_post_column', colGeo, matBody));
  colMesh.position.set(0, L.colBaseY + L.colH * 0.5, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.colH * 0.86, L.colD * 0.54, 0.010 * S, {
    segments: 2, smoothness: smoothVal
  }));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`column_side_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (L.colW * 0.5 - 0.004 * S), L.colBaseY + L.colH * 0.48, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const conduitPts = [
    [0, L.plinthH + L.bumperH * 0.5, -L.colD * 0.5 - 0.022 * S],
    [0, L.colBaseY + L.colH * 0.35, -L.colD * 0.5 - 0.026 * S],
    [0, L.colBaseY + L.colH * 0.72, -L.colD * 0.5 - 0.024 * S],
    [0, L.bayBotY + 0.06 * S, -L.colD * 0.5 + 0.015 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.024 * S, 14, 8, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('rear_power_conduit', conduitGeo, matDark));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.056 * S, 0.008 * S, { segments: 1, smoothness: smoothVal }));
  for (const [idx, cyFrac] of [[1, 0.20], [2, 0.46], [3, 0.70]]) {
    const clampMesh = makeMesh(`rear_conduit_clamp_${idx}`, clampGeo, matTrim);
    clampMesh.position.set(0, L.colBaseY + L.colH * cyFrac, -L.colD * 0.5 - 0.012 * S);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  const serviceHatchGeo = makeRecessedPanel(0.15 * S, 0.28 * S, 0.036 * S, 0.018 * S, 0.014 * S, 0.006 * S, { face: '-z' });
  const serviceHatch = markNamedPart(makeMesh('rear_service_hatch', serviceHatchGeo, matTrim));
  serviceHatch.position.set(0, L.kioskY - 0.24 * S, -L.colD * 0.5 - 0.010 * S);
  animGroup.add(serviceHatch);
  serviceHatchGeo.dispose();

  mountSurfaceDecal('rear_service_decal', serviceHatch, matServiceDecal, [0.11 * S, 0.065 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Pedestrian Push-Button Kiosk Module (+Z Front)
  const kioskGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW, L.kioskH, L.kioskD, 0.022 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const kioskMesh = markNamedPart(makeMesh('pedestrian_button_kiosk', kioskGeo, matTrim));
  kioskMesh.position.set(0, L.kioskY, L.colD * 0.5 + L.kioskD * 0.5 - 0.018 * S);
  animGroup.add(kioskMesh);
  kioskGeo.dispose();

  const btnBayGeo = makeRecessedPanel(L.kioskW * 0.78, L.kioskH * 0.44, 0.034 * S, 0.016 * S, 0.016 * S, 0.006 * S, { face: '+z' });
  const btnBay = makeMesh('kiosk_button_bay', btnBayGeo, matDark);
  btnBay.position.set(0, L.kioskY - L.kioskH * 0.18, L.kioskFrontZ - 0.002 * S);
  animGroup.add(btnBay);
  btnBayGeo.dispose();

  const rButton = 0.036 * S;
  const btnGeo = makeLatheProfile([
    [0, 0], [rButton, 0], [rButton, 0.014 * S], [rButton * 0.82, 0.024 * S], [0, 0.026 * S]
  ], 16);
  const btnMesh = markNamedPart(makeMesh('pedestrian_push_button', btnGeo, matHardware));
  btnMesh.rotation.x = Math.PI * 0.5;
  btnMesh.position.set(0, L.kioskY - L.kioskH * 0.18, L.kioskFrontZ + 0.004 * S);
  animGroup.add(btnMesh);
  btnGeo.dispose();

  const btnRing = makeMesh('pedestrian_button_glow_ring', new THREE.TorusGeometry(rButton * 1.12, 0.007 * S, 8, 20), matEmissive, false);
  btnRing.position.set(0, L.kioskY - L.kioskH * 0.18, L.kioskFrontZ + 0.012 * S);
  animGroup.add(btnRing);

  mountSurfaceDecal('kiosk_instruction_decal', kioskMesh, matKioskDecal, [L.kioskW * 0.78, L.kioskH * 0.28], {
    face: '+z',
    offsetUV: [0, L.kioskH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Holographic Projector Cradle, Upper Hood & Heatsink Fins
  const lowerCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.10 * S, 0.34 * S, 0.020 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const lowerCradle = markNamedPart(makeMesh('holo_lower_cradle', lowerCradleGeo, matBody));
  lowerCradle.position.set(0, L.bayBotY - 0.03 * S, L.holoZ - 0.08 * S);
  animGroup.add(lowerCradle);
  lowerCradleGeo.dispose();

  const upperHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.11 * S, 0.36 * S, 0.022 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const upperHood = markNamedPart(makeMesh('holo_upper_hood', upperHoodGeo, matBody));
  upperHood.position.set(0, L.bayTopY + 0.04 * S, L.holoZ - 0.08 * S);
  animGroup.add(upperHood);
  upperHoodGeo.dispose();

  // Rear heatsink fins on upper projector head (back-3/4 detail)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.18 * S, 0.072 * S, 0.005 * S, { segments: 1, smoothness: smoothVal }));
  for (let i = -2; i <= 2; i++) {
    const fin = makeMesh(`projector_heatsink_fin_${i + 3}`, finGeo, matDark);
    fin.position.set(i * 0.044 * S, L.bayTopY - 0.04 * S, -L.colD * 0.5 - 0.018 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Side emitter guard rails bridging lower cradle to upper hood
  for (const sx of [-1, 1]) {
    const sideStrut = makeStrutBetween(
      `projector_guard_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.13 * S, L.bayBotY, L.colD * 0.5 + 0.03 * S],
      [sx * 0.13 * S, L.bayTopY, L.colD * 0.5 + 0.03 * S],
      0.018 * S, matTrim, { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(sideStrut);
  }

  // Optical emitter lenses (bottom + top)
  const rLens = 0.068 * S;
  const lensBezelGeo = makeLatheProfile([
    [0, 0], [rLens * 1.18, 0], [rLens * 1.12, 0.034 * S], [rLens * 0.92, 0.042 * S], [0, 0.036 * S]
  ], 18);
  const lensDomeGeo = new THREE.SphereGeometry(rLens * 0.85, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);

  const botLensBezel = markNamedPart(makeMesh('emitter_lens_bottom', lensBezelGeo, matHardware));
  botLensBezel.position.set(0, L.bayBotY + 0.010 * S, L.holoZ);
  animGroup.add(botLensBezel);

  const botLensGlass = makeMesh('emitter_glass_bottom', lensDomeGeo, matLensGlass, false);
  botLensGlass.position.set(0, L.bayBotY + 0.040 * S, L.holoZ);
  animGroup.add(botLensGlass);

  const botGlowRing = makeMesh('emitter_ring_bottom', new THREE.TorusGeometry(rLens * 0.96, 0.008 * S, 8, 22), matEmissive, false);
  botGlowRing.rotation.x = Math.PI * 0.5;
  botGlowRing.position.set(0, L.bayBotY + 0.048 * S, L.holoZ);
  animGroup.add(botGlowRing);

  const topLensBezel = markNamedPart(makeMesh('emitter_lens_top', lensBezelGeo, matHardware));
  topLensBezel.rotation.x = Math.PI;
  topLensBezel.position.set(0, L.bayTopY - 0.006 * S, L.holoZ);
  animGroup.add(topLensBezel);

  const topGlowRing = makeMesh('emitter_ring_top', new THREE.TorusGeometry(rLens * 0.96, 0.008 * S, 8, 22), matEmissive, false);
  topGlowRing.rotation.x = Math.PI * 0.5;
  topGlowRing.position.set(0, L.bayTopY - 0.042 * S, L.holoZ);
  animGroup.add(topGlowRing);
  lensBezelGeo.dispose();
  lensDomeGeo.dispose();

  // 5. Floating Holographic Crosswalk Sign under beacon_core
  const beaconCorePivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.holoCenterY, L.holoZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] },
    idleMotion: { bobAmpMeters: 0.015, bobHz: 0.85 }
  }));

  const holoPaneGeo = makeRoundedBox(L.holoW, L.holoH, 0.018 * S, 0.006 * S, { segments: 1, smoothness: 2.2 });
  const holoPane = markNamedPart(makeMesh('holo_crosswalk_pane', holoPaneGeo, matHoloPane, false));
  holoPane.userData.allowFloat = true;
  beaconCorePivot.add(holoPane);
  holoPaneGeo.dispose();

  const holoFrontDecal = mountSurfaceDecal('holo_icon_front', holoPane, matHoloDecal, [L.holoW * 0.92, L.holoH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: beaconCorePivot
  });
  if (holoFrontDecal) holoFrontDecal.userData.allowFloat = true;

  const holoBackDecal = mountSurfaceDecal('holo_icon_back', holoPane, matHoloDecal, [L.holoW * 0.92, L.holoH * 0.92], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: beaconCorePivot
  });
  if (holoBackDecal) holoBackDecal.userData.allowFloat = true;

  // Holographic corner reticle brackets
  const retGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.022 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const ret = makeMesh(`holo_reticle_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, retGeo, matEmissive, false);
      ret.position.set(sx * (L.holoW * 0.5 + 0.012 * S), sy * (L.holoH * 0.5 + 0.012 * S), 0);
      ret.userData.allowFloat = true;
      beaconCorePivot.add(ret);
    }
  }
  retGeo.dispose();

  // Subtle upward projection cone from lower lens to holo pane
  const beamGeo = new THREE.CylinderGeometry(L.holoW * 0.36, rLens * 0.72, L.bayH * 0.42, 16, 1, true);
  const beamMesh = makeMesh('holo_projection_beam', beamGeo, matHoloBeam, false);
  beamMesh.position.set(0, L.bayBotY + L.bayH * 0.24, L.holoZ);
  beamMesh.userData.allowFloat = true;
  animGroup.add(beamMesh);
  beamGeo.dispose();

  // 6. Top Weather Crown Cap, Sensor Puck & Comms Antennas (Top-Down Detail)
  const capOctPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    capOctPts.push([Math.cos(a) * 0.16 * S, Math.sin(a) * 0.16 * S]);
  }
  const topCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capOctPts, 0.075 * S, 0.012 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const topCapMesh = markNamedPart(makeMesh('top_crown_cap', topCapGeo, matTrim));
  topCapMesh.position.set(0, L.colTopY + 0.025 * S, 0);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  const sensorPuckGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.082 * S, 0.044 * S], [0.062 * S, 0.058 * S], [0, 0.062 * S]
  ], 18);
  const sensorPuck = markNamedPart(makeMesh('top_lidar_puck', sensorPuckGeo, matDark));
  sensorPuck.position.set(0, L.colTopY + 0.060 * S, 0);
  animGroup.add(sensorPuck);
  sensorPuckGeo.dispose();

  const topBeaconRing = makeMesh('top_status_beacon_ring', new THREE.TorusGeometry(0.084 * S, 0.008 * S, 8, 22), matEmissive, false);
  topBeaconRing.rotation.x = Math.PI * 0.5;
  topBeaconRing.position.set(0, L.colTopY + 0.088 * S, 0);
  animGroup.add(topBeaconRing);

  const antA = makeStrutBetween('comms_antenna_main',
    [-0.085 * S, L.colTopY + 0.05 * S, -0.06 * S],
    [-0.105 * S, L.colTopY + 0.34 * S, -0.09 * S],
    [0.010 * S, 0.005 * S], matHardware, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  const antB = makeStrutBetween('comms_antenna_aux',
    [0.082 * S, L.colTopY + 0.05 * S, -0.055 * S],
    [0.095 * S, L.colTopY + 0.24 * S, -0.075 * S],
    [0.009 * S, 0.005 * S], matHardware, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(antA);
  markNamedPart(antB);

  // 7. Optional Side Cantilever Gantry Boom (Structure Knob)
  let boomArm = null;
  let boomPod = null;
  if (hasSideCantilever) {
    const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boomLen, 0.088 * S, 0.11 * S, 0.016 * S, {
      segments: 2, smoothness: smoothVal
    }));
    boomArm = markNamedPart(makeMesh('cantilever_boom_arm', boomGeo, matBody));
    boomArm.position.set(L.boomLen * 0.5 + L.colW * 0.32, L.boomY, 0);
    animGroup.add(boomArm);
    boomGeo.dispose();

    const braceStrut = makeStrutBetween('cantilever_diagonal_brace',
      [L.colW * 0.44, L.boomY - 0.42 * S, 0],
      [L.colW * 0.32 + L.boomLen * 0.62, L.boomY - 0.02 * S, 0],
      0.022 * S, matTrim, { embed: 0.024 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(braceStrut);

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.22 * S, 0.022 * S, {
      segments: 2, smoothness: smoothVal
    }));
    boomPod = markNamedPart(makeMesh('cantilever_projector_pod', podGeo, matTrim));
    boomPod.position.set(L.colW * 0.32 + L.boomLen - 0.04 * S, L.boomY - 0.075 * S, 0);
    animGroup.add(boomPod);
    podGeo.dispose();

    const podLensGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.060 * S, 0.030 * S], [0, 0.032 * S]
    ], 16);
    const podLens = makeMesh('cantilever_down_emitter', podLensGeo, matHardware);
    podLens.rotation.x = Math.PI;
    podLens.position.set(L.colW * 0.32 + L.boomLen - 0.04 * S, L.boomY - 0.145 * S, 0);
    animGroup.add(podLens);
    podLensGeo.dispose();

    const podRing = makeMesh('cantilever_emitter_ring', new THREE.TorusGeometry(0.062 * S, 0.008 * S, 8, 20), matEmissive, false);
    podRing.rotation.x = Math.PI * 0.5;
    podRing.position.set(L.colW * 0.32 + L.boomLen - 0.04 * S, L.boomY - 0.174 * S, 0);
    animGroup.add(podRing);

    const chevGeo = makeBeveledExtrude([
      [-0.12 * S, 0.04 * S], [0, -0.08 * S], [0.12 * S, 0.04 * S],
      [0.08 * S, 0.08 * S], [0, 0.0], [-0.08 * S, 0.08 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const chevMesh = markNamedPart(makeMesh('cantilever_holo_chevron', chevGeo, matEmissive, false));
    chevMesh.position.set(L.colW * 0.32 + L.boomLen - 0.04 * S, L.boomY - 0.32 * S, 0);
    chevMesh.userData.allowFloat = true;
    animGroup.add(chevMesh);
    chevGeo.dispose();

    const chimeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.14 * S, 0.12 * S, 0.016 * S, {
      segments: 2, smoothness: smoothVal
    }));
    const chimePod = makeMesh('side_audio_chime_pod', chimeGeo, matDark);
    chimePod.position.set(-L.colW * 0.5 - 0.032 * S, L.boomY - 0.12 * S, 0);
    animGroup.add(chimePod);
    chimeGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.kioskY, L.kioskFrontZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_beacon', animGroup, [0, L.topCapY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('holo_fx', beaconCorePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, bumperMesh, colMesh], {
    name: 'col_post_column',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerCradle, upperHood], {
    name: 'col_projector_head',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasSideCantilever && boomArm && boomPod) {
    addAutoCollider([boomArm, boomPod], {
      name: 'col_cantilever_boom',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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