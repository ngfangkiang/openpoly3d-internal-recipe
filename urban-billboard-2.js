// Asset: urban_billboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11 luminaire_signage) | Rig: static_diorama
// Stylized urban monopole billboard with recessed backlit display, floodlights, catwalk & rear truss

export const meta = {
  id: 'urban_billboard',
  name: 'Urban Billboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['urban', 'city', 'billboard', 'signage', 'street', 'advertising', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level viewing zone in front of billboard plinth for street props or cones',
    top_stack: 'Top center of billboard cap for rooftop antennas, birds, or status beacons',
    wall_mount: 'Side of main monopole column for mounting utility meters or street flyers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_transit',
      options: ['metro_transit', 'cyber_neon', 'retro_diner']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.2,
      max: 3.8,
      step: 0.2
    },
    hasCatwalk: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lampCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Transit Billboard',
      values: { colorway: 'metro_transit', accentColor: '', boardWidth: 3.0, hasCatwalk: true, lampCount: 3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Signboard',
      values: { colorway: 'retro_diner', accentColor: '', boardWidth: 2.2, hasCatwalk: false, lampCount: 2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Highway Billboard',
      values: { colorway: 'metro_transit', accentColor: '', boardWidth: 3.8, hasCatwalk: true, lampCount: 4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber District Night Display',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', boardWidth: 3.2, hasCatwalk: true, lampCount: 3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Diner Wide Sign',
      values: { colorway: 'retro_diner', accentColor: '#FF9E2C', boardWidth: 2.6, hasCatwalk: false, lampCount: 4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_wayfinding_kiosk',
    'neon_storefront_sign',
    'bus_stop_shelter_sign',
    'highway_gantry_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_transit', 'cyber_neon', 'retro_diner'], 'metro_transit');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 2.2, 3.8, 3.0);
  const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
  const lampCount = clampInt(options.lampCount, 2, 4, 3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasCatwalk, lampCount, nightMode, scale: scaleVal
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
    metro_transit: {
      frame: '#3A4556',
      steel: '#687485',
      hardware: '#B8C4D0',
      trim: '#2F6FD6',
      concrete: '#7A828E',
      lamp: '#FFF2CC',
      posterBg: '#1C2B45',
      posterAccent: '#38BDF8',
      posterSub: '#FF9E2C',
      headline: 'METRO LINK'
    },
    cyber_neon: {
      frame: '#262B38',
      steel: '#464E5E',
      hardware: '#9AA6B8',
      trim: '#FF3B6B',
      concrete: '#5E6570',
      lamp: '#00E5FF',
      posterBg: '#141326',
      posterAccent: '#00E5FF',
      posterSub: '#FF3B6B',
      headline: 'NEO PULSE'
    },
    retro_diner: {
      frame: '#4E3B35',
      steel: '#7B6F67',
      hardware: '#D4A24C',
      trim: '#C93B4B',
      concrete: '#8A847C',
      lamp: '#FF9E2C',
      posterBg: '#FFF4DC',
      posterAccent: '#C93B4B',
      posterSub: '#2E6F40',
      headline: 'STAR DINER'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_transit;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const trimHex = resolveHex(accentColor, pal.trim);

  const S = scaleVal;
  const smoothVal = roleProfile.smoothness || 2.4;
  const plinthW = 0.96 * S;
  const plinthH = 0.28 * S;
  const plinthD = 0.96 * S;
  const plateW = 0.68 * S;
  const plateH = 0.045 * S;
  const plateD = 0.68 * S;
  const rPoleBot = 0.175 * S;
  const rPoleTop = 0.145 * S;
  const poleH = 2.65 * S;
  const boardW = boardWidth * S;
  const boardH = 1.48 * S;
  const boardD = 0.24 * S;
  const frameBorder = 0.105 * S;
  const recessDepth = 0.068 * S;
  const boardBotY = 1.98 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const boardZ = 0.14 * S;
  const capH = 0.075 * S;
  const catwalkD = 0.44 * S;
  const catwalkY = boardBotY - 0.055 * S;
  const railH = 0.56 * S;
  const rBolt = 0.028 * S;
  const rConduit = 0.022 * S;
  const rRail = 0.018 * S;
  const L = strictLayout({
    S, smoothVal, plinthW, plinthH, plinthD, plateW, plateH, plateD,
    rPoleBot, rPoleTop, poleH, boardW, boardH, boardD, frameBorder, recessDepth,
    boardBotY, boardCenterY, boardTopY, boardZ, capH, catwalkD, catwalkY, railH,
    rBolt, rConduit, rRail, hasCatwalk, lampCount
  });

  const matConcrete = makeMat('mat_billboard_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matFrame = makeMat('mat_billboard_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.55, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_billboard_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matHardware = makeMat('mat_billboard_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_billboard_trim', 'secondary_trim', {
    color: trimHex, roughness: 0.40, metalness: 0.14
  });
  const matGlass = makeMat('mat_billboard_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLampCore = makeMat('mat_billboard_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPoster = makeCanvasDecal('mat_billboard_poster', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.posterBg;
    ctx2d.fillRect(0, 0, w, h);

    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.posterAccent);
    grad.addColorStop(1, pal.posterSub);
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.60, 0);
    ctx2d.lineTo(w, 0);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(w * 0.46, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(255,255,255,0.14)';
    for (let i = 0; i < 5; i++) {
      const bx = w * (0.56 + i * 0.085);
      const bh = h * (0.28 + (i % 3) * 0.16);
      ctx2d.fillRect(bx, h - bh, w * 0.065, bh);
    }

    ctx2d.strokeStyle = pal.posterAccent;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = colorway === 'retro_diner' ? '#2A1D18' : '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.headline, 36, h * 0.40, w * 0.56);

    ctx2d.fillStyle = pal.posterSub;
    ctx2d.fillRect(36, h * 0.57, w * 0.34, 8);

    ctx2d.fillStyle = colorway === 'retro_diner' ? '#4E3B35' : '#D4E4F7';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CITY CENTRAL · 24H', 36, h * 0.72, w * 0.50);
  }, {
    width: 512, height: 256, roughness: 0.38, metalness: 0.04, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.04,
    nightEmissive: '#E8F4FF', nightEmissiveIntensity: 0.30
  });

  const matHazard = makeCanvasDecal('mat_billboard_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.fillRect(16, 26, w - 32, h - 52);
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 26, w - 32, h - 52);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_transit;
    const lHex = rHex(applied.accentColor, p.lamp);
    const tHex = rHex(applied.accentColor, p.trim);
    if (matByName.mat_billboard_concrete) matByName.mat_billboard_concrete.color.set(p.concrete);
    if (matByName.mat_billboard_frame) matByName.mat_billboard_frame.color.set(p.frame);
    if (matByName.mat_billboard_steel) matByName.mat_billboard_steel.color.set(p.steel);
    if (matByName.mat_billboard_hardware) matByName.mat_billboard_hardware.color.set(p.hardware);
    if (matByName.mat_billboard_trim) matByName.mat_billboard_trim.color.set(tHex);
    if (matByName.mat_billboard_lamp_core) {
      matByName.mat_billboard_lamp_core.color.set(lHex);
      setDayEmissive(matByName.mat_billboard_lamp_core, lHex, 0.16);
      setNightEmissive(matByName.mat_billboard_lamp_core, lHex, 1.45);
    }
    if (matByName.mat_billboard_poster) {
      setDayEmissive(matByName.mat_billboard_poster, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_billboard_poster, '#E8F4FF', 0.30);
    }
  });

  // 1. Foundation Plinth, Baseplate, Gussets & Anchor Bolts
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.90, taperAnchor: 'bottom'
  });
  const plinthMesh = markNamedPart(makeMesh('billboard_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, 2, L.smoothVal));
  const plateMesh = markNamedPart(makeMesh('billboard_baseplate', plateGeo, matSteel));
  plateMesh.position.set(0, L.plinthH + L.plateH * 0.5 - 0.010 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.045 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.plateW * 0.38), L.plinthH + L.plateH + 0.008 * S, sz * (L.plateD * 0.38));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0.02 * S, 0.24 * S], [0, 0.24 * S]],
    0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const gusset = makeMesh(`base_gusset_${i + 1}`, gussetGeo, matSteel);
    gusset.rotation.y = ang;
    gusset.position.set(
      Math.cos(ang) * (L.rPoleBot - 0.018 * S),
      L.plinthH + L.plateH - 0.015 * S,
      -Math.sin(ang) * (L.rPoleBot - 0.018 * S)
    );
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Monopole Column, Flange Collars & Structural V-Braces
  const poleProfile = [
    [0, 0],
    [L.rPoleBot * 1.12, 0],
    [L.rPoleBot * 1.12, 0.06 * S],
    [L.rPoleBot, 0.09 * S],
    [L.rPoleBot * 0.96, L.poleH * 0.42],
    [L.rPoleBot * 1.10, L.poleH * 0.43],
    [L.rPoleBot * 1.10, L.poleH * 0.47],
    [L.rPoleTop * 1.04, L.poleH * 0.49],
    [L.rPoleTop, L.poleH * 0.94],
    [L.rPoleTop * 1.16, L.poleH * 0.96],
    [L.rPoleTop * 1.16, L.poleH],
    [0, L.poleH]
  ];
  const poleGeo = makeLatheProfile(poleProfile, lodSeg(16, 10));
  const poleMesh = markNamedPart(makeMesh('billboard_monopole', poleGeo, matSteel));
  poleMesh.position.set(0, L.plinthH + L.plateH - 0.018 * S, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.68, 0.16 * S, 0.22 * S, 0.018 * S, 2, L.smoothVal));
  const saddleMesh = markNamedPart(makeMesh('billboard_mount_saddle', saddleGeo, matSteel));
  saddleMesh.position.set(0, L.boardCenterY - 0.06 * S, L.boardZ - L.boardD * 0.5 - 0.07 * S);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const collarY = L.plinthH + L.poleH * 0.45;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `support_v_brace_${sideTag}`,
      [sx * (L.rPoleBot * 0.78), collarY, 0.02 * S],
      [sx * (L.boardW * 0.34), L.boardBotY + 0.08 * S, L.boardZ - L.boardD * 0.5 + 0.01 * S],
      [0.034 * S, 0.028 * S],
      matSteel,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 3. Billboard Cabinet, Recessed Display Backing & Corner Hardware
  const cabinetGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.022 * S, {
    upAxis: '+z'
  });
  const cabinetMesh = markNamedPart(makeMesh('billboard_cabinet', cabinetGeo, matFrame));
  cabinetMesh.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const screenW = L.boardW - L.frameBorder * 2.15;
  const screenH = L.boardH - L.frameBorder * 2.15;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.024 * S, 0.006 * S, 1, 2.2);
  const screenBackMesh = markNamedPart(makeMesh('billboard_display_backing', screenBackGeo, matFrame));
  screenBackMesh.position.set(0, L.boardCenterY, L.boardZ + L.boardD * 0.5 - L.recessDepth + 0.012 * S);
  animGroup.add(screenBackMesh);
  screenBackGeo.dispose();

  mountSurfaceDecal('billboard_poster_face', screenBackMesh, matPoster, [screenW * 0.985, screenH * 0.985], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.08 * S, L.capH, L.boardD + 0.07 * S, 0.018 * S, 2, L.smoothVal));
  const capMesh = markNamedPart(makeMesh('billboard_top_cap', capGeo, matTrim));
  capMesh.position.set(0, L.boardTopY + L.capH * 0.5 - 0.014 * S, L.boardZ + 0.01 * S);
  animGroup.add(capMesh);
  capGeo.dispose();

  const botTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.04 * S, 0.048 * S, L.boardD + 0.036 * S, 0.012 * S, 2, L.smoothVal));
  const botTrim = makeMesh('billboard_bottom_trim', botTrimGeo, matTrim);
  botTrim.position.set(0, L.boardBotY - 0.012 * S, L.boardZ);
  animGroup.add(botTrim);
  botTrimGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.boardD + 0.028 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (L.boardW * 0.5 - 0.042 * S);
      const cy = L.boardCenterY + sy * (L.boardH * 0.5 - 0.042 * S);
      const corner = makeMesh(`cabinet_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matHardware);
      corner.position.set(cx, cy, L.boardZ);
      animGroup.add(corner);

      const rivet = makeMesh(`cabinet_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(cx, cy, L.boardZ + L.boardD * 0.5 + 0.018 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Top Aviation / Status Beacons (Back-3/4 + Top-Down Accent)
  const beaconBaseGeo = makeRoundedBox(0.095 * S, 0.055 * S, 0.095 * S, 0.012 * S, 1, 2.4);
  const beaconCoreGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.055 * S, 10);
  const beaconDomeGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * (L.boardW * 0.42);
    const by = L.boardTopY + L.capH - 0.012 * S;
    const bBase = makeMesh(`top_beacon_base_${bTag}`, beaconBaseGeo, matHardware);
    bBase.position.set(bx, by + 0.022 * S, L.boardZ);
    animGroup.add(bBase);

    const bCore = makeMesh(`top_beacon_core_${bTag}`, beaconCoreGeo, matLampCore, false);
    bCore.position.set(bx, by + 0.068 * S, L.boardZ);
    animGroup.add(bCore);

    const bDome = makeMesh(`top_beacon_dome_${bTag}`, beaconDomeGeo, matGlass, false);
    bDome.position.set(bx, by + 0.078 * S, L.boardZ);
    animGroup.add(bDome);
  }
  beaconBaseGeo.dispose();
  beaconCoreGeo.dispose();
  beaconDomeGeo.dispose();

  // 4. Rear Truss Cross-Bracing & Asymmetric Breaker Box (Back-3/4 Polish)
  const rearZ = L.boardZ - L.boardD * 0.5 - 0.028 * S;
  for (const [chTag, cy] of [['top', L.boardTopY - 0.22 * S], ['bot', L.boardBotY + 0.22 * S]]) {
    makeStrutBetween(
      `rear_channel_${chTag}`,
      [-L.boardW * 0.44, cy, rearZ],
      [L.boardW * 0.44, cy, rearZ],
      0.030 * S,
      matSteel,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  for (const [xTag, xA, xB] of [['l', 0.08 * S, L.boardW * 0.42], ['r', -L.boardW * 0.42, -0.08 * S]]) {
    makeStrutBetween(
      `rear_diag_a_${xTag}`,
      [xA, L.boardBotY + 0.22 * S, rearZ - 0.016 * S],
      [xB, L.boardTopY - 0.22 * S, rearZ - 0.016 * S],
      0.019 * S,
      matSteel,
      { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      `rear_diag_b_${xTag}`,
      [xA, L.boardTopY - 0.22 * S, rearZ - 0.036 * S],
      [xB, L.boardBotY + 0.22 * S, rearZ - 0.036 * S],
      0.019 * S,
      matSteel,
      { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const boxW = 0.28 * S;
  const boxH = 0.42 * S;
  const boxD = 0.16 * S;
  const boxX = L.rPoleBot + boxW * 0.5 - 0.025 * S;
  const boxY = L.plinthH + 1.05 * S;
  const breakerGeo = makeRecessedPanel(boxW, boxH, boxD, 0.026 * S, 0.018 * S, 0.010 * S, { upAxis: '-z' });
  const breakerMesh = markNamedPart(makeMesh('power_breaker_box', breakerGeo, matFrame));
  breakerMesh.position.set(boxX, boxY, -0.02 * S);
  animGroup.add(breakerMesh);
  breakerGeo.dispose();

  mountSurfaceDecal('breaker_hazard_decal', breakerMesh, matHazard, [boxW * 0.72, boxH * 0.28], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitGeo = makeTaperedTube([
    [boxX, boxY + boxH * 0.42, -0.02 * S],
    [boxX, L.boardBotY - 0.18 * S, -0.02 * S],
    [boxX * 0.92, L.boardBotY + 0.12 * S, rearZ + 0.02 * S]
  ], L.rConduit, 12, 8);
  const conduitMesh = makeMesh('power_conduit_pipe', conduitGeo, matHardware);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 5. Cantilevered Floodlight Array (Structure Knob: lampCount 2..4)
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.18 * S, 0.020 * S, 2, L.smoothVal));
  const emitterGeo = makeRoundedBox(0.18 * S, 0.028 * S, 0.12 * S, 0.008 * S, 1, 2.2);
  const lensGeo = makeRoundedBox(0.20 * S, 0.016 * S, 0.14 * S, 0.006 * S, 1, 2.2);

  for (let i = 0; i < L.lampCount; i++) {
    const t = L.lampCount === 1 ? 0.5 : i / (L.lampCount - 1);
    const lx = (-0.36 + t * 0.72) * L.boardW;
    const armPts = [
      [lx, L.boardTopY - 0.03 * S, L.boardZ + L.boardD * 0.35],
      [lx, L.boardTopY + 0.16 * S, L.boardZ + L.boardD * 0.5 + 0.26 * S],
      [lx, L.boardTopY + 0.10 * S, L.boardZ + L.boardD * 0.5 + 0.54 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.024 * S, 0.020 * S, 0.018 * S], 10, 8);
    const armMesh = makeMesh(`floodlight_arm_${i + 1}`, armGeo, matSteel);
    animGroup.add(armMesh);
    armGeo.dispose();

    const lampX = lx;
    const lampY = L.boardTopY + 0.08 * S;
    const lampZ = L.boardZ + L.boardD * 0.5 + 0.56 * S;
    const tiltX = 0.58;

    const hood = markNamedPart(makeMesh(`floodlight_hood_${i + 1}`, hoodGeo, matFrame));
    hood.position.set(lampX, lampY, lampZ);
    hood.rotation.x = tiltX;
    animGroup.add(hood);

    const core = makeMesh(`floodlight_core_${i + 1}`, emitterGeo, matLampCore, false);
    core.position.set(lampX, lampY - 0.042 * S * Math.cos(tiltX), lampZ - 0.042 * S * Math.sin(tiltX));
    core.rotation.x = tiltX;
    animGroup.add(core);

    const lens = makeMesh(`floodlight_lens_${i + 1}`, lensGeo, matGlass, false);
    lens.position.set(lampX, lampY - 0.056 * S * Math.cos(tiltX), lampZ - 0.056 * S * Math.sin(tiltX));
    lens.rotation.x = tiltX;
    animGroup.add(lens);
  }
  hoodGeo.dispose();
  emitterGeo.dispose();
  lensGeo.dispose();

  // 6. Front Service Catwalk, Safety Guardrails & Side Access Ladder (Structure Knob: hasCatwalk)
  if (L.hasCatwalk) {
    const deckW = L.boardW * 0.94;
    const deckZ = L.boardZ + L.boardD * 0.5 + L.catwalkD * 0.5 + 0.02 * S;
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, 0.055 * S, L.catwalkD, 0.010 * S, 1, 2.5));
    const deckMesh = markNamedPart(makeMesh('service_catwalk_deck', deckGeo, matSteel));
    deckMesh.position.set(0, L.catwalkY, deckZ);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    for (const [brIdx, bx] of [[1, -deckW * 0.36], [2, 0], [3, deckW * 0.36]]) {
      makeStrutBetween(
        `catwalk_bracket_${brIdx}`,
        [bx, L.catwalkY - 0.24 * S, L.boardZ - L.boardD * 0.25],
        [bx, L.catwalkY - 0.015 * S, deckZ + L.catwalkD * 0.38],
        0.024 * S,
        matSteel,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const railFrontZ = deckZ + L.catwalkD * 0.5 - 0.028 * S;
    const railBackZ = L.boardZ + L.boardD * 0.5 + 0.025 * S;
    const postXs = [-deckW * 0.48, -deckW * 0.16, deckW * 0.16, deckW * 0.48];
    for (const [pIdx, px] of postXs.entries()) {
      makeStrutBetween(
        `catwalk_post_${pIdx + 1}`,
        [px, L.catwalkY + 0.01 * S, railFrontZ],
        [px, L.catwalkY + L.railH, railFrontZ],
        L.rRail,
        matHardware,
        { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
      );
    }

    for (const [rTag, ry] of [['top', L.catwalkY + L.railH], ['mid', L.catwalkY + L.railH * 0.52]]) {
      makeStrutBetween(
        `catwalk_front_rail_${rTag}`,
        [-deckW * 0.48, ry, railFrontZ],
        [deckW * 0.48, ry, railFrontZ],
        L.rRail * 0.92,
        matHardware,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
      for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
        makeStrutBetween(
          `catwalk_side_rail_${sTag}_${rTag}`,
          [sx * deckW * 0.48, ry, railFrontZ],
          [sx * deckW * 0.48, ry, railBackZ],
          L.rRail * 0.88,
          matHardware,
          { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    // Asymmetric Side Access Ladder (-X side of monopole up to catwalk)
    const ladderX = -L.rPoleBot - 0.14 * S;
    const ladderY0 = L.plinthH + 0.24 * S;
    const ladderY1 = L.catwalkY + 0.04 * S;
    const ladderZHalf = 0.15 * S;
    for (const [lrTag, sz] of [['f', 1], ['b', -1]]) {
      makeStrutBetween(
        `access_ladder_rail_${lrTag}`,
        [ladderX, ladderY0, sz * ladderZHalf],
        [ladderX, ladderY1, sz * ladderZHalf],
        0.018 * S,
        matHardware,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
      const ry = ladderY0 + ((r + 0.5) / rungCount) * (ladderY1 - ladderY0);
      makeStrutBetween(
        `access_ladder_rung_${r + 1}`,
        [ladderX, ry, -ladderZHalf],
        [ladderX, ry, ladderZHalf],
        0.012 * S,
        matHardware,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }
    for (const [stTag, sy] of [['low', ladderY0 + 0.28 * S], ['high', ladderY1 - 0.28 * S]]) {
      makeStrutBetween(
        `ladder_standoff_${stTag}`,
        [ladderX, sy, 0],
        [-L.rPoleTop * 0.82, sy, 0],
        0.016 * S,
        matSteel,
        { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.30 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY + L.capH, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [L.rPoleBot + 0.02 * S, L.plinthH + 1.55 * S, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'tool']
  });

  addCollider({
    name: 'col_billboard_base_pole',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.plinthH + L.boardBotY) * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, (L.plinthH + L.boardBotY) * 0.5, L.plinthD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_billboard_board',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardZ + (L.hasCatwalk ? L.catwalkD * 0.25 : 0)],
    halfExtents: [
      L.boardW * 0.52,
      L.boardH * 0.54,
      (L.boardD + (L.hasCatwalk ? L.catwalkD : 0.12 * S)) * 0.52
    ],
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