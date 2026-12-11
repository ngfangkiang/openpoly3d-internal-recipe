// Asset: cafe_espresso_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Commercial Italian cafe espresso machine with articulated brew lever, hinged reservoir lid, steam wand & barista props

export const meta = {
  id: 'cafe_espresso_machine',
  name: 'Cafe Espresso Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'interactive_lever', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['cafe', 'espresso', 'coffee', 'barista', 'appliance', 'retro_tech', 'kitchen', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot_1: 'Primary drip-tray grate position for espresso cup under the left/center group head',
    cup_slot_2: 'Secondary drip-tray grate position for espresso cup or frothing pitcher',
    top_stack: 'Upper cup-warmer deck for stacking pre-warmed ceramic demitasse cups',
    interior_socket: 'Rear water reservoir cavity beneath the hinged top refill lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'milano_crimson',
      options: ['milano_crimson', 'crema_cream', 'matte_espresso']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    groupHeads: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasCupStackAndPitcher: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    leverPull: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Milano Dual-Group Hero',
      values: { colorway: 'milano_crimson', accentColor: '', groupHeads: 2, hasCupStackAndPitcher: true, leverPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Boutique Single-Group',
      values: { colorway: 'crema_cream', accentColor: '', groupHeads: 1, hasCupStackAndPitcher: false, leverPull: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Barista Station',
      values: { colorway: 'matte_espresso', accentColor: '', groupHeads: 2, hasCupStackAndPitcher: true, leverPull: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Espresso Bar',
      values: { colorway: 'matte_espresso', accentColor: '#00E5FF', groupHeads: 2, hasCupStackAndPitcher: true, leverPull: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Cream Cafe Single-Group',
      values: { colorway: 'crema_cream', accentColor: '#FF9E2C', groupHeads: 1, hasCupStackAndPitcher: true, leverPull: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'cafe_coffee_grinder',
    'ceramic_espresso_cup_set',
    'barista_knock_box',
    'retro_cafe_menu_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['milano_crimson', 'crema_cream', 'matte_espresso'], 'milano_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const groupHeads = clampInt(options.groupHeads, 1, 2, 2);
  const hasCupStackAndPitcher = options.hasCupStackAndPitcher !== undefined ? Boolean(options.hasCupStackAndPitcher) : true;
  const leverPull = clamp(options.leverPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, groupHeads, hasCupStackAndPitcher, leverPull, nightMode, scale: scaleVal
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
    milano_crimson: { body: '#C4323F', chrome: '#C6D0DA', brass: '#D4A24C', dark: '#343A42', wood: '#7D4E2B', ceramic: '#FFF6E8', glow: '#FF9E2C' },
    crema_cream:    { body: '#EADCC4', chrome: '#C8D2DC', brass: '#CFA049', dark: '#3D434C', wood: '#8B5A32', ceramic: '#F4EAE0', glow: '#FF9E2C' },
    matte_espresso: { body: '#3B3634', chrome: '#BDC8D4', brass: '#D9A74A', dark: '#282C32', wood: '#6E4224', ceramic: '#F8F2E7', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.milano_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const isDual = groupHeads >= 2;
  const bodyW = (isDual ? 0.68 : 0.44) * S;
  const bodyD = 0.48 * S;
  const rearD = 0.30 * S;
  const trayD = 0.18 * S;
  const footH = 0.032 * S;
  const trayTopY = 0.094 * S;
  const brewDeckY = 0.278 * S;
  const topDeckY = 0.432 * S;
  const zRear = -bodyD * 0.5;
  const zFrontWall = zRear + rearD;
  const zHoodFront = zFrontWall + 0.145 * S;
  const zTrayFront = bodyD * 0.5;
  const zGroupCenter = zFrontWall + 0.088 * S;
  const lidW = bodyW * 0.44;
  const lidD = 0.115 * S;
  const lidHingeZ = zRear + 0.028 * S;
  const lidHingeY = topDeckY + 0.004 * S;
  const railH = 0.038 * S;
  const groupXs = isDual ? [-bodyW * 0.22, bodyW * 0.22] : [0];
  const rGauge = 0.036 * S;
  const rFoot = 0.026 * S;
  const rRail = 0.0055 * S;

  const L = strictLayout({
    S, bodyW, bodyD, rearD, trayD, footH, trayTopY, brewDeckY, topDeckY,
    zRear, zFrontWall, zHoodFront, zTrayFront, zGroupCenter,
    lidW, lidD, lidHingeZ, lidHingeY, railH, rGauge, rFoot, rRail
  });

  const smoothBody = Math.min(Math.max(roleProfile.smoothness || 2.35, 2.2), 2.55);

  const matBody = makeMat('mat_espresso_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14, clearcoat: 0.45, clearcoatRoughness: 0.18,
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_espresso_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_espresso_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_espresso_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_espresso_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matCeramic = makeMat('mat_espresso_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.02
  });
  const matCrema = makeMat('mat_espresso_crema', 'primary_surface', {
    color: '#6E3B1E', roughness: 0.18, metalness: 0.04
  });
  const matGlass = makeMat('mat_espresso_glass', 'glass_clear', {
    color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_espresso_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FAF4E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 20, Math.PI * 1.15, Math.PI * 1.55);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 20, Math.PI * 1.55, Math.PI * 1.85);
    ctx2d.stroke();

    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (0.75 + i * 0.1875);
      ctx2d.strokeStyle = '#2B3038';
      ctx2d.lineWidth = i % 2 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r - 32), cy + Math.sin(a) * (r - 32));
      ctx2d.lineTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12));
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + 44, w * 0.42);

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.58) * (r - 24), cy + Math.sin(-Math.PI * 0.58) * (r - 24));
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
    dayEmissive: '#FFF4DF', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFE4B5', nightEmissiveIntensity: 0.72
  });

  const matBackBadgeDecal = makeCanvasDecal('mat_back_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FAF4E8';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MILANO', w * 0.5, h * 0.48, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ESPRESSO 1968', w * 0.5, h * 0.76, w - 44);
  }, { width: 384, height: 160, roughness: 0.30, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.milano_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_espresso_body) matByName.mat_espresso_body.color.set(p.body);
    if (matByName.mat_espresso_chrome) matByName.mat_espresso_chrome.color.set(p.chrome);
    if (matByName.mat_espresso_brass) matByName.mat_espresso_brass.color.set(p.brass);
    if (matByName.mat_espresso_dark) matByName.mat_espresso_dark.color.set(p.dark);
    if (matByName.mat_espresso_wood) matByName.mat_espresso_wood.color.set(p.wood);
    if (matByName.mat_espresso_ceramic) matByName.mat_espresso_ceramic.color.set(p.ceramic);
    if (matByName.mat_espresso_glow) {
      matByName.mat_espresso_glow.color.set(gHex);
      setDayEmissive(matByName.mat_espresso_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_espresso_glow, gHex, 1.45);
    }
    if (matByName.mat_gauge_dial_decal) {
      setDayEmissive(matByName.mat_gauge_dial_decal, '#FFF4DF', 0.05);
      setNightEmissive(matByName.mat_gauge_dial_decal, '#FFE4B5', 0.72);
    }
  });

  // 1. Feet (4 turned rubber-and-chrome feet)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot, 0.008 * S],
    [L.rFoot * 0.78, L.footH * 0.65],
    [L.rFoot * 0.88, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`espresso_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      f.position.set(
        sx * (L.bodyW * 0.5 - 0.052 * S),
        0,
        sz > 0 ? (L.zTrayFront - 0.052 * S) : (L.zRear + 0.052 * S)
      );
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  // 2. Main Rear Chassis & Sculpted Side Cheeks
  const chassisH = L.topDeckY - L.footH;
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, chassisH, L.rearD, 0.022 * S, {
    segments: 2, smoothness: smoothBody, taper: 0.965, taperAnchor: 'bottom'
  }));
  const chassisMesh = markNamedPart(makeMesh('espresso_chassis_body', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + chassisH * 0.5, L.zRear + L.rearD * 0.5);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, chassisH * 0.78, L.rearD * 0.80, 0.007 * S, 2, 2.4));
  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, L.rearD * 0.72, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`espresso_cheek_${tag}`, cheekGeo, matChrome);
    cheek.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.footH + chassisH * 0.48, L.zRear + L.rearD * 0.5);
    animGroup.add(cheek);

    const bar = makeMesh(`espresso_side_trim_${tag}`, trimBarGeo, matBrass);
    bar.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + chassisH * 0.62, L.zRear + L.rearD * 0.5);
    animGroup.add(bar);
  }
  cheekGeo.dispose();
  trimBarGeo.dispose();

  // Front stainless backsplash behind cups
  const splashH = L.brewDeckY - L.trayTopY + 0.024 * S;
  const splashGeo = makeRoundedBox(L.bodyW * 0.86, splashH, 0.016 * S, 0.005 * S, 1, 2.4);
  const splashMesh = makeMesh('espresso_backsplash', splashGeo, matChrome);
  splashMesh.position.set(0, L.trayTopY + splashH * 0.5 - 0.01 * S, L.zFrontWall + 0.002 * S);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  // 3. Back-3/4 Detail: Rear Emblem Plate, Cooling Louvers & Power Cord Boot
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.54, 0.095 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const badgePlate = markNamedPart(makeMesh('espresso_rear_badge', badgePlateGeo, matChrome));
  badgePlate.position.set(0, L.footH + chassisH * 0.68, L.zRear - 0.004 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('espresso_rear_emblem_decal', badgePlate, matBackBadgeDecal, [L.bodyW * 0.48, 0.076 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ventFrameW = L.bodyW * 0.58;
  const ventFrameH = 0.095 * S;
  const ventFrameGeo = makeRecessedPanel(ventFrameW, ventFrameH, 0.018 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const ventFrame = makeMesh('espresso_rear_vent_bay', ventFrameGeo, matDark);
  ventFrame.position.set(0, L.footH + chassisH * 0.28, L.zRear - 0.002 * S);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const louverGeo = makeRoundedBox(ventFrameW - 0.032 * S, 0.009 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`espresso_rear_louver_${i + 1}`, louverGeo, matChrome);
    slat.position.set(0, L.footH + chassisH * 0.28 + (-0.024 + i * 0.016) * S, L.zRear - 0.004 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const cordBootGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.016 * S, 0.014 * S],
    [0.010 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10);
  const cordBoot = makeMesh('espresso_power_grommet', cordBootGeo, matDark);
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(-L.bodyW * 0.36, L.footH + 0.042 * S, L.zRear + 0.006 * S);
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  // 4. Upper Overhang Canopy, Fascia, Pressure Gauge, Switches & Barista LED
  const hoodH = L.topDeckY - L.brewDeckY;
  const hoodD = L.zHoodFront - (L.zFrontWall - 0.035 * S);
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.98, hoodH, hoodD, 0.018 * S, 2, smoothBody));
  const hoodMesh = markNamedPart(makeMesh('espresso_upper_canopy', hoodGeo, matBody));
  hoodMesh.position.set(0, L.brewDeckY + hoodH * 0.5, L.zFrontWall - 0.035 * S + hoodD * 0.5);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, hoodH * 0.72, 0.018 * S, 0.006 * S, 2, 2.5));
  const fasciaMesh = markNamedPart(makeMesh('espresso_control_fascia', fasciaGeo, matChrome));
  fasciaMesh.position.set(0, L.brewDeckY + hoodH * 0.52, L.zHoodFront + 0.003 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // Pressure Gauge (circular bezel + glass + circular clipped decal)
  const gaugeX = isDual ? 0 : L.bodyW * 0.22;
  const gaugeY = L.brewDeckY + hoodH * 0.52;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 1.12, 0],
    [L.rGauge * 1.14, 0.014 * S],
    [L.rGauge * 1.02, 0.022 * S],
    [L.rGauge * 0.90, 0.022 * S],
    [L.rGauge * 0.88, 0.012 * S],
    [0, 0.012 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('espresso_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(gaugeX, gaugeY, L.zHoodFront + 0.005 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const gaugeBackingGeo = new THREE.CylinderGeometry(L.rGauge * 0.92, L.rGauge * 0.92, 0.008 * S, 18);
  const gaugeBacking = makeMesh('espresso_gauge_face', gaugeBackingGeo, matDark, false);
  gaugeBacking.rotation.x = Math.PI * 0.5;
  gaugeBacking.position.set(gaugeX, gaugeY, L.zHoodFront + 0.015 * S);
  animGroup.add(gaugeBacking);
  gaugeBackingGeo.dispose();

  const dialDiam = L.rGauge * 1.66;
  mountSurfaceDecal('espresso_gauge_dial', gaugeBacking, matGaugeDecal, [dialDiam, dialDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.90, L.rGauge * 0.90, 0.004 * S, 18);
  const gaugeGlass = makeMesh('espresso_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = Math.PI * 0.5;
  gaugeGlass.position.set(gaugeX, gaugeY, L.zHoodFront + 0.025 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // Under-group barista work-light bar (localized emissive accent)
  const ledBarGeo = makeRoundedBox(L.bodyW * 0.62, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const ledBar = makeMesh('espresso_barista_led', ledBarGeo, matGlow, false);
  ledBar.position.set(0, L.brewDeckY - 0.002 * S, L.zFrontWall + 0.030 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // Retro brew toggle switches & pilot lamps
  const swBaseGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const swBatGeo = makeLatheProfile([
    [0, 0], [0.004 * S, 0], [0.006 * S, 0.018 * S], [0.003 * S, 0.022 * S], [0, 0.022 * S]
  ], 8);
  const lampGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  for (let i = 0; i < groupXs.length; i++) {
    const gx = groupXs[i];
    const swX = isDual ? gx : -L.bodyW * 0.22;
    const swBase = makeMesh(`espresso_switch_base_${i + 1}`, swBaseGeo, matDark);
    swBase.position.set(swX, gaugeY - 0.006 * S, L.zHoodFront + 0.014 * S);
    animGroup.add(swBase);

    const swBat = makeMesh(`espresso_switch_toggle_${i + 1}`, swBatGeo, matBrass);
    swBat.rotation.x = Math.PI * 0.38;
    swBat.position.set(swX, gaugeY - 0.006 * S, L.zHoodFront + 0.018 * S);
    animGroup.add(swBat);

    const lamp = makeMesh(`espresso_pilot_lamp_${i + 1}`, lampGeo, matGlow, false);
    lamp.position.set(swX, gaugeY + 0.026 * S, L.zHoodFront + 0.014 * S);
    animGroup.add(lamp);
  }
  swBaseGeo.dispose();
  swBatGeo.dispose();
  lampGeo.dispose();

  // 5. Lower Drip Tray Basin & Slotted Grate
  const trayH = L.trayTopY - L.footH;
  const trayFullD = L.trayD + 0.04 * S;
  const trayGeo = makeRecessedPanel(L.bodyW * 0.96, trayH, trayFullD, 0.024 * S, trayH * 0.45, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('espresso_drip_tray', trayGeo, matChrome));
  trayMesh.position.set(0, L.footH + trayH * 0.5, L.zTrayFront - trayFullD * 0.5);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.97, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const trayLip = makeMesh('espresso_tray_front_lip', trayLipGeo, matBrass);
  trayLip.position.set(0, L.trayTopY - 0.012 * S, L.zTrayFront + 0.003 * S);
  animGroup.add(trayLip);
  trayLipGeo.dispose();

  const grateBarW = L.bodyW * 0.84;
  const grateBarGeo = makeRoundedBox(grateBarW, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const bar = makeMesh(`espresso_grate_bar_${i + 1}`, grateBarGeo, matDark);
    bar.position.set(0, L.trayTopY - 0.004 * S, L.zFrontWall + (0.026 + i * 0.032) * S);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // 6. Top Cup-Warmer Rail & Hinged Water Reservoir Lid (lid_pivot)
  const railPostGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.006 * S, L.railH], [0.008 * S, L.railH + 0.006 * S], [0, L.railH + 0.006 * S]
  ], 10);
  const railX = L.bodyW * 0.44;
  const railFrontZ = L.zHoodFront - 0.028 * S;
  const railBackZ = L.zRear + 0.022 * S;
  for (const sx of [-1, 1]) {
    for (const [tagZ, rz] of [['f', railFrontZ], ['b', railBackZ]]) {
      const post = makeMesh(`espresso_rail_post_${sx > 0 ? 'l' : 'r'}_${tagZ}`, railPostGeo, matBrass);
      post.position.set(sx * railX, L.topDeckY - 0.008 * S, rz);
      animGroup.add(post);
    }
    makeStrutBetween(
      `espresso_rail_side_${sx > 0 ? 'l' : 'r'}`,
      [sx * railX, L.topDeckY + L.railH - 0.008 * S, railBackZ],
      [sx * railX, L.topDeckY + L.railH - 0.008 * S, railFrontZ],
      L.rRail, matChrome, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
  }
  makeStrutBetween(
    'espresso_rail_back',
    [-railX, L.topDeckY + L.railH - 0.008 * S, railBackZ],
    [railX, L.topDeckY + L.railH - 0.008 * S, railBackZ],
    L.rRail, matChrome, { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
  );
  railPostGeo.dispose();

  // Recessed water tank well + Hinged refill lid at upper-rear rim
  const tankWellGeo = makeRecessedPanel(L.lidW + 0.016 * S, 0.044 * S, L.lidD + 0.016 * S, 0.014 * S, 0.032 * S, 0.004 * S, { upAxis: '+y' });
  const tankWell = makeMesh('espresso_water_tank_well', tankWellGeo, matDark);
  tankWell.position.set(0, L.topDeckY - 0.018 * S, L.lidHingeZ + L.lidD * 0.5 + 0.008 * S);
  animGroup.add(tankWell);
  tankWellGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: 0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, 0.014 * S, L.lidD, 0.004 * S, 1, 2.5));
  const lidMesh = markNamedPart(makeMesh('espresso_reservoir_lid', lidGeo, matChrome));
  lidMesh.position.set(0, 0.005 * S, L.lidD * 0.5 + 0.006 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTabGeo = makeRoundedBox(0.044 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const lidTab = makeMesh('espresso_lid_tab', lidTabGeo, matBrass);
  lidTab.position.set(0, 0.014 * S, L.lidD - 0.010 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // 7. Group Heads & Portafilters (1 or 2)
  const rGroup = 0.042 * S;
  const groupGeo = makeLatheProfile([
    [0, 0],
    [rGroup * 0.72, 0],
    [rGroup * 0.88, 0.014 * S],
    [rGroup, 0.022 * S],
    [rGroup, 0.044 * S],
    [rGroup * 0.84, 0.056 * S],
    [0, 0.056 * S]
  ], 16);
  const pfBasketGeo = makeLatheProfile([
    [0, 0],
    [rGroup * 0.68, 0],
    [rGroup * 0.86, 0.012 * S],
    [rGroup * 0.90, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const pfHandleGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.011 * S, 0.028 * S],
    [0.015 * S, 0.068 * S],
    [0.017 * S, 0.102 * S],
    [0.012 * S, 0.114 * S],
    [0, 0.114 * S]
  ], 14);
  const spoutGeoL = makeTaperedTube(
    [[0, 0, 0], [0.012 * S, -0.006 * S, 0], [0.018 * S, -0.022 * S, 0]],
    [0.006 * S, 0.005 * S, 0.004 * S], 8, 8
  );
  const spoutGeoR = makeTaperedTube(
    [[0, 0, 0], [-0.012 * S, -0.006 * S, 0], [-0.018 * S, -0.022 * S, 0]],
    [0.006 * S, 0.005 * S, 0.004 * S], 8, 8
  );

  for (let i = 0; i < groupXs.length; i++) {
    const gx = groupXs[i];
    const gh = markNamedPart(makeMesh(`espresso_group_head_${i + 1}`, groupGeo, matChrome));
    gh.position.set(gx, L.brewDeckY - 0.044 * S, L.zGroupCenter);
    animGroup.add(gh);

    const pf = markNamedPart(makeMesh(`espresso_portafilter_${i + 1}`, pfBasketGeo, matChrome));
    pf.position.set(gx, L.brewDeckY - 0.072 * S, L.zGroupCenter);
    animGroup.add(pf);

    const spL = makeMesh(`espresso_spout_${i + 1}_l`, spoutGeoL, matBrass);
    spL.position.set(gx, L.brewDeckY - 0.070 * S, L.zGroupCenter);
    animGroup.add(spL);

    const spR = makeMesh(`espresso_spout_${i + 1}_r`, spoutGeoR, matBrass);
    spR.position.set(gx, L.brewDeckY - 0.070 * S, L.zGroupCenter);
    animGroup.add(spR);

    const handle = makeMesh(`espresso_pf_handle_${i + 1}`, pfHandleGeo, matWood);
    handle.rotation.x = Math.PI * 0.54;
    handle.position.set(gx, L.brewDeckY - 0.056 * S, L.zGroupCenter + rGroup * 0.78);
    animGroup.add(handle);
  }
  groupGeo.dispose();
  pfBasketGeo.dispose();
  pfHandleGeo.dispose();
  spoutGeoL.dispose();
  spoutGeoR.dispose();

  // 8. Articulated Manual Brew Lever (lever_pivot — Zeroed Rest Pose)
  const leverX = isDual ? -L.bodyW * 0.22 - rGroup - 0.012 * S : -rGroup - 0.014 * S;
  const leverY = L.brewDeckY - 0.020 * S;
  const leverZ = L.zGroupCenter;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 68] },
    defaultOpenRatio: leverPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [leverPull * 1.05, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -0.012 * S], [0.016 * S, -0.012 * S], [0.016 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const leverHub = makeMesh('espresso_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = makeTaperedTube(
    [[0, 0, 0], [-0.008 * S, 0.055 * S, 0.025 * S], [-0.010 * S, 0.115 * S, 0.052 * S]],
    [0.0075 * S, 0.0065 * S, 0.0055 * S], 10, 8
  );
  const leverArm = makeMesh('espresso_lever_arm', leverArmGeo, matChrome);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.016 * S, 0.014 * S], [0.017 * S, 0.032 * S], [0.010 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const leverKnob = markNamedPart(makeMesh('espresso_lever_knob', leverKnobGeo, matWood));
  leverKnob.position.set(-0.010 * S, 0.110 * S, 0.050 * S);
  leverKnob.rotation.x = 0.42;
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 9. Articulated Steam Wand (steam_wand_pivot) + Steam Valve Knob + Hot Water Tap
  const wandX = L.bodyW * 0.38;
  const wandY = L.brewDeckY - 0.006 * S;
  const wandZ = L.zFrontWall + 0.068 * S;

  const steamKnobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.022 * S, 0.010 * S], [0.024 * S, 0.024 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const steamValve = markNamedPart(makeMesh('espresso_steam_knob', steamKnobGeo, matDark));
  steamValve.rotation.x = Math.PI * 0.5;
  steamValve.position.set(wandX, L.brewDeckY + hoodH * 0.52, L.zHoodFront + 0.008 * S);
  animGroup.add(steamValve);
  steamKnobGeo.dispose();

  const steamWandPivot = markNamedPart(mountPivotAtLocal('steam_wand_pivot', animGroup, [wandX, wandY, wandZ], {
    role: 'wand_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-25, 35], z: [-25, 25] },
    defaultOpenRatio: leverPull * 0.4
  }));
  const steamWandOffset = makeOffsetGroup(steamWandPivot, 'steam_wand_offset', {
    rot: [leverPull * 0.22, 0, leverPull * 0.14]
  });

  const wandBallGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const wandBall = makeMesh('espresso_wand_ball_joint', wandBallGeo, matBrass);
  steamWandOffset.add(wandBall);
  wandBallGeo.dispose();

  const wandTubeGeo = makeTaperedTube(
    [[0, 0, 0], [0.016 * S, -0.055 * S, 0.012 * S], [0.026 * S, -0.118 * S, 0.028 * S]],
    [0.0055 * S, 0.0052 * S, 0.0048 * S], 12, 8
  );
  const wandTube = makeMesh('espresso_steam_wand', wandTubeGeo, matChrome);
  steamWandOffset.add(wandTube);
  wandTubeGeo.dispose();

  const wandGripGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.026 * S, 10);
  const wandGrip = makeMesh('espresso_wand_grip', wandGripGeo, matDark);
  wandGrip.position.set(0.013 * S, -0.044 * S, 0.010 * S);
  wandGrip.rotation.set(0.20, 0, 0.24);
  steamWandOffset.add(wandGrip);
  wandGripGeo.dispose();

  // Hot water tap on opposite (-X) side for barista asymmetry
  const waterTapGeo = makeTaperedTube(
    [[0, 0.012 * S, 0], [-0.008 * S, -0.024 * S, 0.006 * S], [-0.010 * S, -0.052 * S, 0.008 * S]],
    [0.007 * S, 0.006 * S, 0.008 * S], 8, 8
  );
  const waterTap = makeMesh('espresso_hot_water_tap', waterTapGeo, matChrome);
  waterTap.position.set(-L.bodyW * 0.39, wandY, wandZ);
  animGroup.add(waterTap);
  waterTapGeo.dispose();

  // 10. Optional Barista Props: Espresso Cups, Milk Pitcher & Top Warmer Stack
  if (hasCupStackAndPitcher) {
    const rCup = 0.032 * S;
    const cupGeo = makeLatheProfile([
      [0, 0],
      [rCup * 0.72, 0],
      [rCup * 0.96, 0.022 * S],
      [rCup, 0.054 * S],
      [rCup * 0.86, 0.054 * S],
      [rCup * 0.80, 0.012 * S],
      [0, 0.012 * S]
    ], 16);
    const saucerGeo = makeLatheProfile([
      [0, 0], [rCup * 1.25, 0], [rCup * 1.48, 0.010 * S], [rCup * 1.38, 0.012 * S], [0, 0.006 * S]
    ], 16);
    const cremaGeo = new THREE.CylinderGeometry(rCup * 0.84, rCup * 0.84, 0.006 * S, 14);
    const cupHandleGeo = makeTaperedTube(
      [[rCup * 0.88, 0.042 * S, 0], [rCup * 1.32, 0.036 * S, 0], [rCup * 1.26, 0.018 * S, 0], [rCup * 0.84, 0.016 * S, 0]],
      0.0045 * S, 10, 6
    );

    for (let i = 0; i < groupXs.length; i++) {
      const gx = groupXs[i];
      const saucer = makeMesh(`espresso_saucer_${i + 1}`, saucerGeo, matCeramic);
      saucer.position.set(gx, L.trayTopY - 0.002 * S, L.zGroupCenter);
      animGroup.add(saucer);

      const cup = markNamedPart(makeMesh(`espresso_cup_${i + 1}`, cupGeo, matCeramic));
      cup.position.set(gx, L.trayTopY + 0.004 * S, L.zGroupCenter);
      animGroup.add(cup);

      const handle = makeMesh(`espresso_cup_handle_${i + 1}`, cupHandleGeo, matCeramic);
      handle.position.set(gx, L.trayTopY + 0.004 * S, L.zGroupCenter);
      handle.rotation.y = i === 0 ? -0.35 : 0.45;
      animGroup.add(handle);

      const crema = makeMesh(`espresso_crema_${i + 1}`, cremaGeo, matCrema, false);
      crema.position.set(gx, L.trayTopY + 0.048 * S, L.zGroupCenter);
      animGroup.add(crema);
    }

    // Milk frothing pitcher positioned cleanly by sum-of-radii clearance under steam wand
    const rPitcher = 0.036 * S;
    const pitcherX = isDual ? L.bodyW * 0.37 : L.bodyW * 0.31;
    const pitcherZ = L.zGroupCenter + 0.020 * S;
    const pitcherGeo = makeLatheProfile([
      [0, 0],
      [rPitcher, 0],
      [rPitcher * 0.94, 0.048 * S],
      [rPitcher * 0.82, 0.092 * S],
      [rPitcher * 0.72, 0.092 * S],
      [rPitcher * 0.76, 0.012 * S],
      [0, 0.012 * S]
    ], 16);
    const pitcher = markNamedPart(makeMesh('espresso_milk_pitcher', pitcherGeo, matChrome));
    pitcher.position.set(pitcherX, L.trayTopY - 0.001 * S, pitcherZ);
    animGroup.add(pitcher);
    pitcherGeo.dispose();

    const pitcherHandleGeo = makeTaperedTube(
      [[rPitcher * 0.78, 0.082 * S, 0], [rPitcher * 1.28, 0.072 * S, 0], [rPitcher * 1.22, 0.022 * S, 0], [rPitcher * 0.88, 0.016 * S, 0]],
      0.005 * S, 10, 6
    );
    const pitcherHandle = makeMesh('espresso_pitcher_handle', pitcherHandleGeo, matChrome);
    pitcherHandle.position.set(pitcherX, L.trayTopY - 0.001 * S, pitcherZ);
    animGroup.add(pitcherHandle);
    pitcherHandleGeo.dispose();

    // 2 pre-warmed upside-down cups stacked cleanly on the front warmer deck (clear of rear lid)
    const stackX = isDual ? -L.bodyW * 0.25 : -L.bodyW * 0.16;
    const stackZ = L.zFrontWall + 0.052 * S;
    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const wCup = makeMesh(`espresso_warmer_cup_${sIdx + 1}`, cupGeo, matCeramic);
      wCup.rotation.x = Math.PI;
      wCup.position.set(stackX + sIdx * 0.076 * S, L.topDeckY + 0.053 * S, stackZ);
      animGroup.add(wCup);
    }

    cupGeo.dispose();
    saucerGeo.dispose();
    cremaGeo.dispose();
    cupHandleGeo.dispose();
  }

  // 11. Sockets & Analytical Colliders
  addSocket('cup_slot_1', animGroup, [groupXs[0], L.trayTopY, L.zGroupCenter], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot_2', animGroup, [isDual ? groupXs[1] : L.bodyW * 0.30, L.trayTopY, L.zGroupCenter], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY, L.zFrontWall + 0.048 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.topDeckY - 0.020 * S, L.lidHingeZ + L.lidD * 0.5 + 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_espresso_machine_body',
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