// Asset: urban_photo_booth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Walk-in retro-modern urban photo booth kiosk with articulated privacy curtain-door,
// interior camera/ring-flash studio, swivel stool, exterior sample lightbox, and print chute.

export const meta = {
  id: 'urban_photo_booth',
  name: 'Urban Photo Booth',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'interactive_kiosk', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['urban', 'photo_booth', 'retro_tech', 'kiosk', 'arcade', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Interior swivel stool seat cushion for seated characters or props',
    interior_socket: 'Exterior print dispenser pickup tray for photo strips or small pickups',
    top_stack: 'Top center of booth roof or marquee crown for stacking props or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tokyo_coral',
      options: ['tokyo_coral', 'berlin_teal', 'nyc_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.98,
      max: 1.36,
      step: 0.04
    },
    hasRoofMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Tokyo Coral Street Booth',
      values: { colorway: 'tokyo_coral', accentColor: '', boothWidth: 1.16, hasRoofMarquee: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Kiosk',
      values: { colorway: 'nyc_chrome', accentColor: '', boothWidth: 0.98, hasRoofMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Wide Arcade Booth',
      values: { colorway: 'berlin_teal', accentColor: '', boothWidth: 1.36, hasRoofMarquee: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Flash Booth',
      values: { colorway: 'berlin_teal', accentColor: '#00E5FF', boothWidth: 1.20, hasRoofMarquee: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Open-Curtain Booth',
      values: { colorway: 'nyc_chrome', accentColor: '#FF9E2C', boothWidth: 1.24, hasRoofMarquee: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_payphone_booth',
    'street_vending_machine',
    'arcade_claw_cabinet',
    'neon_street_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tokyo_coral', 'berlin_teal', 'nyc_chrome'], 'tokyo_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothWidth = clamp(options.boothWidth, 0.98, 1.36, 1.16);
  const hasRoofMarquee = options.hasRoofMarquee !== undefined ? Boolean(options.hasRoofMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boothWidth, hasRoofMarquee, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    tokyo_coral: {
      body: '#D94E4E',
      trim: '#2D343E',
      chrome: '#C8D2DC',
      curtain: '#2B3A67',
      interior: '#F4EDE1',
      seat: '#C93B4B',
      glow: '#FF9E2C',
      marqueeBg: '#FFF6E5'
    },
    berlin_teal: {
      body: '#2C7A7B',
      trim: '#262C36',
      chrome: '#C2CCD6',
      curtain: '#8C2F39',
      interior: '#EFE9DD',
      seat: '#D4A24C',
      glow: '#00E5FF',
      marqueeBg: '#EAF7FA'
    },
    nyc_chrome: {
      body: '#485260',
      trim: '#222730',
      chrome: '#D4DCE4',
      curtain: '#B8333A',
      interior: '#ECECE6',
      seat: '#3A414A',
      glow: '#FF3B6B',
      marqueeBg: '#F6F7FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tokyo_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boothW = boothWidth * S;
  const boothD = 1.24 * S;
  const plinthH = 0.08 * S;
  const wallT = 0.075 * S;
  const bodyH = 1.88 * S;
  const floorT = 0.045 * S;
  const lintelH = 0.20 * S;
  const roofT = 0.085 * S;
  const innerW = boothW - wallT * 2;
  const innerD = boothD - wallT * 2;
  const floorTopY = plinthH + floorT;
  const roofBaseY = plinthH + bodyH;
  const roofTopY = roofBaseY + roofT;
  const doorH = bodyH - floorT - lintelH - 0.02 * S;
  const doorW = innerW - 0.03 * S;
  const marqueeH = hasRoofMarquee ? 0.26 * S : 0.0;
  const totalTopY = roofTopY + marqueeH;
  const stoolH = 0.50 * S;
  const rStoolBase = 0.17 * S;
  const rStoolSeat = 0.155 * S;
  const rLens = 0.068 * S;
  const rRivet = 0.009 * S;
  const rConduit = 0.015 * S;

  const L = strictLayout({
    S, boothW, boothD, plinthH, wallT, bodyH, floorT, lintelH, roofT,
    innerW, innerD, floorTopY, roofBaseY, roofTopY, doorH, doorW,
    marqueeH, totalTopY, stoolH, rStoolBase, rStoolSeat, rLens, rRivet, rConduit,
    hasRoofMarquee
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matBody = makeMat('mat_booth_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_booth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_booth_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCurtain = makeMat('mat_booth_curtain', 'cloth_accent', {
    color: pal.curtain, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matInterior = makeMat('mat_booth_interior', 'primary_surface', {
    color: pal.interior, roughness: 0.80, metalness: 0.02
  });
  const matSeat = makeMat('mat_booth_seat', 'cloth_accent', {
    color: pal.seat, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matMarqueeSign = makeCanvasDecal('mat_booth_marquee_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 116px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PHOTOS', w * 0.5, h * 0.46, w - 64);
    ctx2d.fillStyle = pal.body;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('INSTANT 4-STRIP STUDIO', w * 0.5, h * 0.80, w - 72);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.04, transparent: false,
    dayEmissive: pal.marqueeBg, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.marqueeBg, nightEmissiveIntensity: 0.88
  });

  const matSampleStrips = makeCanvasDecal('mat_booth_sample_strips', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAMPLE STRIPS', w * 0.5, 42, w - 40);
    const stripCols = [
      ['#FF8A80', '#FFD180', '#80D8FF', '#B9F6CA'],
      ['#EA80FC', '#8C9EFF', '#84FFFF', '#FFE57F'],
      ['#CFD8DC', '#B0BEC5', '#90A4AE', '#ECEFF1']
    ];
    for (let c = 0; c < 3; c++) {
      const sx = 32 + c * 156;
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(sx, 78, 134, 404);
      for (let r = 0; r < 4; r++) {
        const py = 92 + r * 94;
        ctx2d.fillStyle = stripCols[c][r];
        ctx2d.fillRect(sx + 10, py, 114, 82);
        ctx2d.fillStyle = '#2D343E';
        ctx2d.beginPath();
        ctx2d.arc(sx + 67, py + 34, 18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.arc(sx + 67, py + 76, 26, Math.PI, 0);
        ctx2d.fill();
      }
    }
  }, {
    width: 512, height: 512, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.65
  });

  const matPreviewScreen = makeCanvasDecal('mat_booth_preview_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182230';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SMILE!', w * 0.5, h * 0.34, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('3 - 2 - 1', w * 0.5, h * 0.66, w - 56);
  }, {
    width: 256, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#D8F3FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#D8F3FF', nightEmissiveIntensity: 0.85
  });

  const matSidePoster = makeCanvasDecal('mat_booth_side_poster', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2D343E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D94E4E';
    ctx2d.fillRect(24, 24, w - 48, 72);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24H PHOTO', w * 0.5, 60, w - 64);
    ctx2d.fillStyle = '#2D343E';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('COLOR & B/W', w * 0.5, 148, w - 64);
    ctx2d.fillText('PASSPORT ID', w * 0.5, 198, w - 64);
  }, {
    width: 256, height: 256, roughness: 0.58, metalness: 0.02, transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tokyo_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
    if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
    if (matByName.mat_booth_chrome) matByName.mat_booth_chrome.color.set(p.chrome);
    if (matByName.mat_booth_curtain) matByName.mat_booth_curtain.color.set(p.curtain);
    if (matByName.mat_booth_interior) matByName.mat_booth_interior.color.set(p.interior);
    if (matByName.mat_booth_seat) matByName.mat_booth_seat.color.set(p.seat);
    if (matByName.mat_booth_glow) {
      matByName.mat_booth_glow.color.set(gHex);
      setDayEmissive(matByName.mat_booth_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_booth_glow, gHex, 1.35);
    }
    if (matByName.mat_booth_marquee_sign) {
      setDayEmissive(matByName.mat_booth_marquee_sign, p.marqueeBg, 0.14);
      setNightEmissive(matByName.mat_booth_marquee_sign, p.marqueeBg, 0.88);
    }
    if (matByName.mat_booth_sample_strips) {
      setDayEmissive(matByName.mat_booth_sample_strips, '#FFF6E5', 0.08);
      setNightEmissive(matByName.mat_booth_sample_strips, '#FFF6E5', 0.65);
    }
    if (matByName.mat_booth_preview_screen) {
      setDayEmissive(matByName.mat_booth_preview_screen, '#D8F3FF', 0.18);
      setNightEmissive(matByName.mat_booth_preview_screen, '#D8F3FF', 0.85);
    }
  });

  // 1. Primary Hollow Booth Shell (Plinth, Floor, Walls, Header, Roof Cornice)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.04 * S, L.plinthH, L.boothD + 0.04 * S, 0.016 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('booth_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorGeo = makeRoundedBox(L.innerW - 0.008 * S, L.floorT, L.innerD - 0.008 * S, 0.008 * S, 1, 2.5);
  const floorMesh = makeMesh('booth_interior_floor', floorGeo, matTrim);
  floorMesh.position.set(0, L.plinthH + L.floorT * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.bodyH, L.boothD, 0.016 * S, 2, smooth));
  const wallLeft = markNamedPart(makeMesh('booth_wall_l', sideWallGeo, matBody));
  wallLeft.position.set(L.boothW * 0.5 - L.wallT * 0.5, L.plinthH + L.bodyH * 0.5, 0);
  wallLeft.userData.aoOccluder = false;
  animGroup.add(wallLeft);

  const wallRight = markNamedPart(makeMesh('booth_wall_r', sideWallGeo, matBody));
  wallRight.position.set(-(L.boothW * 0.5 - L.wallT * 0.5), L.plinthH + L.bodyH * 0.5, 0);
  wallRight.userData.aoOccluder = false;
  animGroup.add(wallRight);
  sideWallGeo.dispose();

  const rearWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.bodyH, L.wallT, 0.014 * S, 2, smooth));
  const wallRear = markNamedPart(makeMesh('booth_wall_rear', rearWallGeo, matBody));
  wallRear.position.set(0, L.plinthH + L.bodyH * 0.5, -L.boothD * 0.5 + L.wallT * 0.5);
  wallRear.userData.aoOccluder = false;
  animGroup.add(wallRear);
  rearWallGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.lintelH, L.wallT, 0.014 * S, 2, smooth));
  const frontLintel = markNamedPart(makeMesh('booth_front_lintel', lintelGeo, matBody));
  frontLintel.position.set(0, L.roofBaseY - L.lintelH * 0.5, L.boothD * 0.5 - L.wallT * 0.5);
  animGroup.add(frontLintel);
  lintelGeo.dispose();

  const lintelTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.016 * S, 0.036 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const lintelTrim = makeMesh('booth_front_chrome_trim', lintelTrimGeo, matChrome);
  lintelTrim.position.set(0, L.roofBaseY - L.lintelH + 0.018 * S, L.boothD * 0.5 + 0.008 * S);
  animGroup.add(lintelTrim);
  lintelTrimGeo.dispose();

  const kickGeo = makeRoundedBox(L.innerW, 0.042 * S, L.wallT * 0.82, 0.008 * S, 1, 2.5);
  const kickPlate = makeMesh('booth_front_threshold', kickGeo, matChrome);
  kickPlate.position.set(0, L.plinthH + 0.021 * S, L.boothD * 0.5 - L.wallT * 0.5);
  animGroup.add(kickPlate);
  kickGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.055 * S, L.roofT, L.boothD + 0.055 * S, 0.020 * S, 2, smooth));
  const roofMesh = markNamedPart(makeMesh('booth_roof_cap', roofGeo, matTrim));
  roofMesh.position.set(0, L.roofBaseY + L.roofT * 0.5, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  // Interior Acoustic Panels & Corner Molding
  const innerBackPanelGeo = makeRoundedBox(L.innerW - 0.04 * S, L.bodyH - 0.14 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const innerBackPanel = makeMesh('booth_inner_lining_back', innerBackPanelGeo, matInterior);
  innerBackPanel.position.set(0, L.floorTopY + (L.bodyH - 0.14 * S) * 0.5, -L.boothD * 0.5 + L.wallT + 0.009 * S);
  animGroup.add(innerBackPanel);
  innerBackPanelGeo.dispose();

  const cornerStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH - 0.02 * S, 0.036 * S, 0.010 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strip = makeMesh(`booth_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStripGeo, matChrome);
      strip.position.set(sx * (L.boothW * 0.5 - 0.008 * S), L.plinthH + L.bodyH * 0.5, sz * (L.boothD * 0.5 - 0.008 * S));
      animGroup.add(strip);
    }
  }
  cornerStripGeo.dispose();

  // 2. Interior Studio Camera Console, Ring-Flash & Swivel Stool
  const consoleW = Math.min(0.62 * S, L.innerW - 0.12 * S);
  const consoleH = 0.72 * S;
  const consoleD = 0.075 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.042 * S, 0.034 * S, 0.012 * S, { upAxis: '+z' });
  const cameraConsole = markNamedPart(makeMesh('booth_camera_console', consoleGeo, matTrim));
  cameraConsole.position.set(0, L.floorTopY + 1.12 * S, -L.boothD * 0.5 + L.wallT + 0.018 * S + consoleD * 0.5);
  animGroup.add(cameraConsole);
  consoleGeo.dispose();

  const lensProfile = [
    [0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.022 * S],
    [L.rLens * 0.96, 0.028 * S], [L.rLens * 0.96, 0.058 * S],
    [L.rLens * 0.78, 0.064 * S], [0, 0.064 * S]
  ];
  const lensGeo = makeLatheProfile(lensProfile, lodSeg(18, 12));
  const lensBarrel = markNamedPart(makeMesh('booth_camera_lens', lensGeo, matChrome));
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.set(0, L.floorTopY + 1.24 * S, -L.boothD * 0.5 + L.wallT + 0.045 * S);
  animGroup.add(lensBarrel);
  lensGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.72, lodSeg(14, 10), 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
  const lensGlass = makeMesh('booth_camera_lens_glass', lensGlassGeo, matGlass, false);
  lensGlass.rotation.x = Math.PI / 2;
  lensGlass.position.set(0, L.floorTopY + 1.24 * S, -L.boothD * 0.5 + L.wallT + 0.095 * S);
  animGroup.add(lensGlass);
  lensGlassGeo.dispose();

  const ringFlashGeo = new THREE.TorusGeometry(L.rLens * 1.48, 0.016 * S, 10, lodSeg(24, 16));
  const ringFlash = markNamedPart(makeMesh('booth_ring_flash', ringFlashGeo, matGlow, false));
  ringFlash.position.set(0, L.floorTopY + 1.24 * S, -L.boothD * 0.5 + L.wallT + 0.072 * S);
  animGroup.add(ringFlash);
  ringFlashGeo.dispose();

  const screenBackGeo = makeRoundedBox(consoleW * 0.62, 0.24 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const screenBack = makeMesh('booth_preview_bezel', screenBackGeo, matChrome);
  screenBack.position.set(0, L.floorTopY + 0.94 * S, -L.boothD * 0.5 + L.wallT + 0.062 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('booth_preview_screen_decal', screenBack, matPreviewScreen, [consoleW * 0.54, 0.20 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Interior Swivel Stool
  const stoolBaseProfile = [
    [0, 0], [L.rStoolBase, 0], [L.rStoolBase * 0.96, 0.025 * S],
    [0.042 * S, 0.068 * S], [0.032 * S, L.stoolH - 0.09 * S],
    [0.055 * S, L.stoolH - 0.075 * S], [0, L.stoolH - 0.075 * S]
  ];
  const stoolBaseGeo = makeLatheProfile(stoolBaseProfile, lodSeg(18, 12));
  const stoolBase = markNamedPart(makeMesh('booth_stool_pedestal', stoolBaseGeo, matChrome));
  stoolBase.position.set(0, L.floorTopY, 0.08 * S);
  animGroup.add(stoolBase);
  stoolBaseGeo.dispose();

  const footrestGeo = new THREE.TorusGeometry(L.rStoolBase * 0.72, 0.011 * S, 8, lodSeg(18, 12));
  const stoolFootrest = makeMesh('booth_stool_footrest', footrestGeo, matChrome);
  stoolFootrest.rotation.x = Math.PI / 2;
  stoolFootrest.position.set(0, L.floorTopY + 0.16 * S, 0.08 * S);
  animGroup.add(stoolFootrest);
  footrestGeo.dispose();

  const cushionProfile = [
    [0, 0], [L.rStoolSeat * 0.94, 0], [L.rStoolSeat, 0.028 * S],
    [L.rStoolSeat * 0.98, 0.070 * S], [L.rStoolSeat * 0.72, 0.090 * S], [0, 0.094 * S]
  ];
  const cushionGeo = makeLatheProfile(cushionProfile, lodSeg(20, 12));
  const stoolCushion = markNamedPart(makeMesh('booth_stool_cushion', cushionGeo, matSeat));
  stoolCushion.position.set(0, L.floorTopY + L.stoolH - 0.085 * S, 0.08 * S);
  animGroup.add(stoolCushion);
  cushionGeo.dispose();

  // 3. Articulated Privacy Curtain-Door (`door_l_pivot` on -X front jamb, swings outward -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.innerW * 0.5 + 0.015 * S,
    L.floorTopY + L.doorH * 0.5,
    L.boothD * 0.5 - L.wallT * 0.5
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const hingeStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.doorH - 0.02 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const hingeStile = makeMesh('booth_door_stile', hingeStileGeo, matChrome);
  hingeStile.position.set(0.012 * S, 0, 0);
  doorOffset.add(hingeStile);
  hingeStileGeo.dispose();

  const topRailGeo = makeRoundedBox(L.doorW, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.5);
  const topRail = makeMesh('booth_curtain_rod', topRailGeo, matChrome);
  topRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - 0.028 * S, 0);
  doorOffset.add(topRail);
  topRailGeo.dispose();

  const curtainGeo = makeSubdividedSheet(L.doorW - 0.04 * S, L.doorH - 0.14 * S, 0.022 * S, {
    segX: 12, segY: 6, pleatAmp: 0.024 * S, pleatCount: 6, centered: true
  });
  const curtainMesh = markNamedPart(makeMesh('booth_privacy_curtain', curtainGeo, matCurtain));
  curtainMesh.position.set(L.doorW * 0.5 + 0.008 * S, -0.025 * S, 0);
  doorOffset.add(curtainMesh);
  curtainGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6;
    const ring = makeMesh(`booth_curtain_ring_${i + 1}`, ringGeo, matChrome);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(0.04 * S + t * (L.doorW - 0.08 * S), L.doorH * 0.5 - 0.034 * S, 0);
    doorOffset.add(ring);
  }
  ringGeo.dispose();

  const handleGeo = makeRoundedBox(0.022 * S, 0.14 * S, 0.044 * S, 0.008 * S, 1, 2.5);
  const doorHandle = makeMesh('booth_door_handle', handleGeo, matChrome);
  doorHandle.position.set(L.doorW - 0.035 * S, -0.04 * S, 0.022 * S);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  // 4. Exterior +X Side Facade: Sample Photo-Strip Lightbox, Payment Terminal & Print Chute
  const lightboxW = 0.062 * S;
  const lightboxH = 0.68 * S;
  const lightboxD = 0.56 * S;
  const lightboxGeo = makeRecessedPanel(lightboxW, lightboxH, lightboxD, 0.040 * S, 0.030 * S, 0.012 * S, { upAxis: '+x' });
  const sampleLightbox = markNamedPart(makeMesh('booth_sample_lightbox', lightboxGeo, matChrome));
  sampleLightbox.position.set(L.boothW * 0.5 + lightboxW * 0.5 - 0.006 * S, L.plinthH + L.bodyH * 0.65, 0.04 * S);
  animGroup.add(sampleLightbox);
  lightboxGeo.dispose();

  const samplePanelGeo = makeRoundedBox(0.016 * S, lightboxH - 0.09 * S, lightboxD - 0.09 * S, 0.004 * S, 1, 2.4);
  const samplePanel = makeMesh('booth_sample_backing', samplePanelGeo, matTrim);
  samplePanel.position.set(L.boothW * 0.5 + 0.034 * S, L.plinthH + L.bodyH * 0.65, 0.04 * S);
  animGroup.add(samplePanel);
  samplePanelGeo.dispose();

  mountSurfaceDecal('booth_sample_strips_decal', samplePanel, matSampleStrips, [lightboxD - 0.10 * S, lightboxH - 0.10 * S], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const payBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.34 * S, 0.24 * S, 0.014 * S, 2, smooth));
  const payTerminal = markNamedPart(makeMesh('booth_payment_terminal', payBoxGeo, matChrome));
  payTerminal.position.set(L.boothW * 0.5 + 0.028 * S, L.plinthH + L.bodyH * 0.34, 0.25 * S);
  animGroup.add(payTerminal);
  payBoxGeo.dispose();

  const nfcPadGeo = makeRoundedBox(0.018 * S, 0.085 * S, 0.11 * S, 0.006 * S, 1, 2.4);
  const nfcPad = makeMesh('booth_nfc_pad', nfcPadGeo, matGlow, false);
  nfcPad.position.set(L.boothW * 0.5 + 0.064 * S, L.plinthH + L.bodyH * 0.37, 0.25 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.018 * S, 0.065 * S, 0.036 * S, 0.005 * S, 1, 2.4);
  const coinSlot = makeMesh('booth_coin_slot', coinSlotGeo, matTrim);
  coinSlot.position.set(L.boothW * 0.5 + 0.064 * S, L.plinthH + L.bodyH * 0.29, 0.25 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const chuteW = 0.064 * S;
  const chuteH = 0.24 * S;
  const chuteD = 0.28 * S;
  const chuteGeo = makeRecessedPanel(chuteW, chuteH, chuteD, 0.032 * S, 0.038 * S, 0.010 * S, { upAxis: '+x' });
  const printChute = markNamedPart(makeMesh('booth_print_chute', chuteGeo, matTrim));
  printChute.position.set(L.boothW * 0.5 + chuteW * 0.5 - 0.006 * S, L.plinthH + L.bodyH * 0.28, -0.22 * S);
  animGroup.add(printChute);
  chuteGeo.dispose();

  const chuteFlapGeo = makeRoundedBox(0.010 * S, chuteH - 0.08 * S, chuteD - 0.08 * S, 0.004 * S, 1, 2.2);
  const chuteFlap = makeMesh('booth_print_chute_flap', chuteFlapGeo, matGlass, false);
  chuteFlap.position.set(L.boothW * 0.5 + chuteW - 0.012 * S, L.plinthH + L.bodyH * 0.28, -0.22 * S);
  animGroup.add(chuteFlap);
  chuteFlapGeo.dispose();

  const stripGeo = makeRoundedBox(0.055 * S, 0.006 * S, 0.14 * S, 0.002 * S, 1, 2.0);
  const freshStrip = makeMesh('booth_fresh_photo_strip', stripGeo, matInterior);
  freshStrip.position.set(L.boothW * 0.5 + 0.052 * S, L.plinthH + L.bodyH * 0.24, -0.22 * S);
  freshStrip.rotation.z = -0.22;
  animGroup.add(freshStrip);
  stripGeo.dispose();

  // 5. Exterior -X Side & -Z Back Details (back_34 Polish)
  const louverBayGeo = makeRecessedPanel(0.050 * S, 0.36 * S, 0.48 * S, 0.032 * S, 0.026 * S, 0.010 * S, { upAxis: '-x' });
  const louverBay = markNamedPart(makeMesh('booth_side_vent_bay', louverBayGeo, matTrim));
  louverBay.position.set(-L.boothW * 0.5 - 0.019 * S, L.plinthH + L.bodyH * 0.24, -0.18 * S);
  animGroup.add(louverBay);
  louverBayGeo.dispose();

  const slatGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.39 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`booth_vent_slat_${i + 1}`, slatGeo, matChrome);
    slat.position.set(-L.boothW * 0.5 - 0.030 * S, L.plinthH + L.bodyH * 0.16 + i * 0.044 * S, -0.18 * S);
    slat.rotation.z = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  mountSurfaceDecal('booth_side_poster_decal', wallRight, matSidePoster, [0.46 * S, 0.46 * S], {
    face: '-x', offsetUV: [0.12 * S, 0.28 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const conduitGeo = makeTaperedTube([
    [-L.boothW * 0.5 - 0.022 * S, L.plinthH + 0.12 * S, -L.boothD * 0.38],
    [-L.boothW * 0.5 - 0.022 * S, L.roofBaseY - 0.12 * S, -L.boothD * 0.38],
    [-L.boothW * 0.5 + 0.015 * S, L.roofBaseY - 0.06 * S, -L.boothD * 0.38]
  ], L.rConduit, 14, 8);
  const conduitMesh = makeMesh('booth_power_conduit', conduitGeo, matChrome);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const serviceHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.72, 0.78 * S, 0.036 * S, 0.012 * S, 2, smooth));
  const serviceHatch = markNamedPart(makeMesh('booth_rear_service_hatch', serviceHatchGeo, matTrim));
  serviceHatch.position.set(0, L.plinthH + L.bodyH * 0.42, -L.boothD * 0.5 - 0.012 * S);
  animGroup.add(serviceHatch);
  serviceHatchGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const rx of [-1, 1]) {
    for (const ry of [-1, 1]) {
      const rv = makeMesh(`booth_hatch_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matChrome);
      rv.position.set(rx * (L.innerW * 0.31), L.plinthH + L.bodyH * 0.42 + ry * 0.32 * S, -L.boothD * 0.5 - 0.032 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const latchGeo = makeRoundedBox(0.08 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  const rearLatch = makeMesh('booth_rear_latch', latchGeo, matChrome);
  rearLatch.position.set(L.innerW * 0.22, L.plinthH + L.bodyH * 0.42, -L.boothD * 0.5 - 0.036 * S);
  animGroup.add(rearLatch);
  latchGeo.dispose();

  // 6. Roof Crown & Optional Illuminated "PHOTOS" Marquee (`hasRoofMarquee`)
  if (L.hasRoofMarquee) {
    const marqueeW = L.boothW - 0.04 * S;
    const marqueeD = L.boothD - 0.14 * S;
    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, L.marqueeH, marqueeD, 0.018 * S, 2, smooth));
    const marqueeBox = markNamedPart(makeMesh('booth_marquee_crown', marqueeGeo, matBody));
    marqueeBox.position.set(0, L.roofTopY + L.marqueeH * 0.5 - 0.008 * S, 0.04 * S);
    animGroup.add(marqueeBox);
    marqueeGeo.dispose();

    mountSurfaceDecal('booth_marquee_front_decal', marqueeBox, matMarqueeSign, [marqueeW - 0.12 * S, L.marqueeH - 0.06 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('booth_marquee_side_l_decal', marqueeBox, matMarqueeSign, [marqueeD - 0.14 * S, L.marqueeH - 0.06 * S], {
      face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const neonBarGeo = makeRoundedBox(marqueeW + 0.02 * S, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.4);
    const neonBar = makeMesh('booth_marquee_neon_bar', neonBarGeo, matGlow, false);
    neonBar.position.set(0, L.roofTopY + 0.008 * S, 0.04 * S + marqueeD * 0.5 + 0.008 * S);
    animGroup.add(neonBar);
    neonBarGeo.dispose();

    // Asymmetric Rooftop HVAC Capacitor Box & Retro Antenna (top_down & hero asymmetry)
    const hvacGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.28 * S, 0.014 * S, 2, smooth));
    const hvacBox = makeMesh('booth_roof_hvac', hvacGeo, matTrim);
    hvacBox.position.set(-L.boothW * 0.22, L.totalTopY + 0.052 * S, -0.22 * S);
    animGroup.add(hvacBox);
    hvacGeo.dispose();

    const antGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.018 * S, 0.03 * S], [0.007 * S, 0.24 * S], [0.014 * S, 0.26 * S], [0, 0.275 * S]
    ], 10);
    const roofAntenna = makeMesh('booth_roof_antenna', antGeo, matChrome);
    roofAntenna.position.set(L.boothW * 0.30, L.totalTopY - 0.006 * S, -0.30 * S);
    animGroup.add(roofAntenna);
    antGeo.dispose();
  } else {
    const ventPuckGeo = makeLatheProfile([
      [0, 0], [0.16 * S, 0], [0.15 * S, 0.055 * S], [0.11 * S, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(16, 12));
    const ventPuck = markNamedPart(makeMesh('booth_roof_vent_cap', ventPuckGeo, matChrome));
    ventPuck.position.set(-0.14 * S, L.roofTopY - 0.006 * S, -0.18 * S);
    animGroup.add(ventPuck);
    ventPuckGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('seat_point', animGroup, [0, L.floorTopY + L.stoolH + 0.01 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [L.boothW * 0.5 + 0.055 * S, L.plinthH + L.bodyH * 0.28, -0.22 * S], [0, Math.PI / 2, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_photo_booth_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_photo_booth_door',
    type: 'box',
    parentNode: doorOffset,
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