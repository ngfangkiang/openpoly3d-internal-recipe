// Asset: dance_arcade_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Dual/single rhythm dance cabinet with illuminated arrow stage, chrome safety bars, and hinged coin bay.
export const meta = {
  id: 'dance_arcade_machine',
  name: 'Dance Arcade Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_arcade', 'openable_service_door', 'night_emissive'],
  sceneTags: ['arcade', 'dance', 'rhythm', 'retro', 'neon', 'cabinet', 'game'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower front coin/service bay for token box or diagnostic pickup',
    top_stack: 'Top center of arcade cabinet roof for plushies, trophies, or status VFX',
    cup_slot: 'Beverage holder on left control deck for energy drink cans or bottles',
    slot_1: 'Player 1 dance pad center for rhythm aura or step-hit VFX',
    slot_2: 'Player 2 dance pad center for dual-player rhythm VFX (when dual stage active)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_cyber',
      options: ['neon_cyber', 'retro_sunset', 'arcade_pop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.85,
      max: 2.40,
      step: 0.05
    },
    hasDualStage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOverheadPods: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Dual Stage',
      values: { colorway: 'neon_cyber', accentColor: '', cabinetHeight: 2.15, hasDualStage: true, hasOverheadPods: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Solo Compact Cabinet',
      values: { colorway: 'retro_sunset', accentColor: '', cabinetHeight: 1.85, hasDualStage: false, hasOverheadPods: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Championship Pop Rig',
      values: { colorway: 'arcade_pop', accentColor: '', cabinetHeight: 2.40, hasDualStage: true, hasOverheadPods: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Neon Arcade',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', cabinetHeight: 2.20, hasDualStage: true, hasOverheadPods: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Solo Winged Sunset',
      values: { colorway: 'retro_sunset', accentColor: '#FF9E2C', cabinetHeight: 2.05, hasDualStage: false, hasOverheadPods: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'arcade_token_changer',
    'claw_prize_machine',
    'retro_fighting_cabinet',
    'neon_arcade_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_cyber', 'retro_sunset', 'arcade_pop'], 'neon_cyber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.85, 2.40, 2.15);
  const hasDualStage = options.hasDualStage !== undefined ? Boolean(options.hasDualStage) : true;
  const hasOverheadPods = options.hasOverheadPods !== undefined ? Boolean(options.hasOverheadPods) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasDualStage, hasOverheadPods, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    neon_cyber:   { body: '#262E44', trim: '#1C2230', steel: '#B4C0CE', chrome: '#DCE6F0', pad: '#2B303A', neonA: '#00E5FF', neonB: '#FF3B6B', hazard: '#FFCA3A' },
    retro_sunset: { body: '#4A2B4C', trim: '#2A1D32', steel: '#B8BDC6', chrome: '#E2E6EC', pad: '#2E2936', neonA: '#FF9E2C', neonB: '#FF3B6B', hazard: '#FFE066' },
    arcade_pop:   { body: '#2F6FD6', trim: '#1E2C48', steel: '#C2CCD8', chrome: '#E8F0F8', pad: '#2B3340', neonA: '#3FB950', neonB: '#FF5E7E', hazard: '#FFCA3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_cyber;
  const neonAHex = resolveHex(accentColor, pal.neonA);

  const cabH = cabinetHeight;
  const cabW = hasDualStage ? 1.54 : 0.96;
  const cabD = 0.72;
  const cabBackZ = -0.78;
  const cabFrontZ = cabBackZ + cabD;
  const cabCenterZ = (cabBackZ + cabFrontZ) * 0.5;
  const footH = 0.032;
  const plinthH = 0.058;
  const plinthTopY = footH + plinthH;
  const pedTopY = 0.88;
  const pedH = pedTopY - plinthTopY;
  const cheekT = 0.056;
  const innerW = cabW - cheekT * 2;
  const marqH = 0.28;
  const marqY = cabH - marqH * 0.5 - 0.02;
  const scrTopY = cabH - marqH - 0.08;
  const scrBotY = pedTopY + 0.16;
  const scrH = Math.max(0.56, scrTopY - scrBotY);
  const scrY = (scrTopY + scrBotY) * 0.5;
  const scrW = Math.min(innerW - 0.08, hasDualStage ? 1.16 : 0.74);
  const stageW = hasDualStage ? 1.72 : 0.96;
  const stageD = 0.96;
  const stageH = 0.092;
  const stageRearZ = -0.02;
  const stageFrontZ = stageRearZ + stageD;
  const stageCenterZ = (stageRearZ + stageFrontZ) * 0.5;
  const bayW = 0.34;
  const bayH = 0.42;
  const bayD = 0.14;
  const bayY = 0.46;
  const bayCenterZ = cabFrontZ + 0.055;
  const bayFrontZ = bayCenterZ + bayD * 0.5;
  const barH = 0.88;
  const barZ = stageFrontZ - 0.075;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    cabH, cabW, cabD, cabBackZ, cabFrontZ, cabCenterZ,
    footH, plinthH, plinthTopY, pedTopY, pedH, cheekT, innerW,
    marqH, marqY, scrTopY, scrBotY, scrH, scrY, scrW,
    stageW, stageD, stageH, stageRearZ, stageFrontZ, stageCenterZ,
    bayW, bayH, bayD, bayY, bayCenterZ, bayFrontZ, barH, barZ, smooth
  });

  const matBody = makeMat('mat_cab_primary', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_deck_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matChrome = makeMat('mat_rail_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matPad = makeMat('mat_rubber_tread', 'secondary_trim', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matHazard = makeMat('mat_hazard_trim', 'cloth_accent', {
    color: pal.hazard, roughness: 0.48, metalness: 0.05
  });
  const matGlass = makeMat('mat_screen_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonA = makeMat('mat_neon_a', 'emissive_core', {
    color: neonAHex, roughness: 0.14, metalness: 0.10,
    emissive: neonAHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
    dayEmissive: neonAHex, dayEmissiveIntensity: 0.32,
    nightEmissive: neonAHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matNeonB = makeMat('mat_neon_b', 'emissive_core', {
    color: pal.neonB, roughness: 0.14, metalness: 0.10,
    emissive: pal.neonB, emissiveIntensity: nightMode ? 1.42 : 0.28,
    dayEmissive: pal.neonB, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.neonB, nightEmissiveIntensity: 1.42
  });
  const matLedGreen = makeMat('mat_led_green', 'emissive_core', {
    color: '#3FB950', roughness: 0.16, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.25,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#091026');
    grad.addColorStop(0.65, '#19123B');
    grad.addColorStop(1, '#2B1142');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 40) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    const lanes = [w * 0.18, w * 0.39, w * 0.61, w * 0.82];
    const laneCols = ['#00E5FF', '#FF3B6B', '#FFCA3A', '#3FB950'];
    const drawArrow = (cx, cy, r, ang, fill, stroke) => {
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.moveTo(0, -r);
      ctx2d.lineTo(r * 0.92, r * 0.1);
      ctx2d.lineTo(r * 0.42, r * 0.1);
      ctx2d.lineTo(r * 0.42, r * 0.92);
      ctx2d.lineTo(-r * 0.42, r * 0.92);
      ctx2d.lineTo(-r * 0.42, r * 0.1);
      ctx2d.lineTo(-r * 0.92, r * 0.1);
      ctx2d.closePath();
      if (fill) { ctx2d.fillStyle = fill; ctx2d.fill(); }
      ctx2d.strokeStyle = stroke;
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
      ctx2d.restore();
    };
    const angles = [-Math.PI / 2, Math.PI, 0, Math.PI / 2];
    lanes.forEach((lx, i) => {
      drawArrow(lx, 74, 24, angles[i], 'rgba(255,255,255,0.12)', '#DCE6F0');
    });
    drawArrow(lanes[0], 165, 24, angles[0], laneCols[0], '#FFFFFF');
    drawArrow(lanes[2], 225, 24, angles[2], laneCols[2], '#FFFFFF');
    drawArrow(lanes[1], 290, 24, angles[1], laneCols[1], '#FFFFFF');
    drawArrow(lanes[3], 290, 24, angles[3], laneCols[3], '#FFFFFF');

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, 16, w * 0.42, 16);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 16, w * 0.48, 16);

    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillStyle = '#FFE066';
    ctx2d.fillText('PERFECT!!', w * 0.5, h * 0.54, w - 60);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('128 COMBO', w * 0.5, h * 0.64, w - 80);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillText('SCORE 0984500   BPM 148', w * 0.5, h - 22, w - 48);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.16, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.45,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#FF3B6B');
    grad.addColorStop(0.5, '#251749');
    grad.addColorStop(1, '#00E5FF');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#FFE066';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillText('BEAT PULSE DX', w * 0.5, h * 0.56, w - 56);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#FFE066';
    ctx2d.fillText('RHYTHM DANCE STAGE · INSERT COIN', w * 0.5, h * 0.82, w - 64);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.18, metalness: 0.06,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.30 : 0.45,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.30
  });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillRect(14, 14, w - 28, 28);
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#11151C';
    ctx2d.fillText('CAUTION · AC 220V', w * 0.5, 34, w - 36);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.fillText('MODEL BP-DX98', w * 0.5, 72, w - 36);
    ctx2d.fillText('SERVICE ACCESS ONLY', w * 0.5, 102, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_cyber;
    const nAHex = rHex(applied.accentColor, p.neonA);
    if (matByName.mat_cab_primary) matByName.mat_cab_primary.color.set(p.body);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_deck_steel) matByName.mat_deck_steel.color.set(p.steel);
    if (matByName.mat_rail_chrome) matByName.mat_rail_chrome.color.set(p.chrome);
    if (matByName.mat_rubber_tread) matByName.mat_rubber_tread.color.set(p.pad);
    if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.hazard);
    if (matByName.mat_neon_a) {
      matByName.mat_neon_a.color.set(nAHex);
      setDayEmissive(matByName.mat_neon_a, nAHex, 0.32);
      setNightEmissive(matByName.mat_neon_a, nAHex, 1.50);
    }
    if (matByName.mat_neon_b) {
      matByName.mat_neon_b.color.set(p.neonB);
      setDayEmissive(matByName.mat_neon_b, p.neonB, 0.28);
      setNightEmissive(matByName.mat_neon_b, p.neonB, 1.42);
    }
    if (matByName.mat_led_green) {
      setDayEmissive(matByName.mat_led_green, '#3FB950', 0.25);
      setNightEmissive(matByName.mat_led_green, '#3FB950', 1.25);
    }
    if (matByName.mat_screen_decal) {
      setDayEmissive(matByName.mat_screen_decal, '#FFFFFF', 0.45);
      setNightEmissive(matByName.mat_screen_decal, '#FFFFFF', 1.15);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.45);
      setNightEmissive(matByName.mat_marquee_decal, '#FFFFFF', 1.30);
    }
  });

  // ---- 1. Main Cabinet Plinth, Feet & Pedestal ----
  const footGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.046, 0.012], [0.032, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cab_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPad);
      foot.position.set(sx * (L.cabW * 0.5 - 0.11), 0, L.cabCenterZ + sz * (L.cabD * 0.5 - 0.11));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.cabW - 0.06, L.plinthH, L.cabD - 0.06, 0.014, 1, L.smooth);
  const plinthMesh = makeMesh('cab_plinth', plinthGeo, matTrim);
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, L.cabCenterZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = makeRoundedBox(L.innerW + 0.02, L.pedH, L.cabD - 0.02, 0.022, 2, L.smooth);
  const pedMesh = markNamedPart(makeMesh('cabinet_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.plinthTopY + L.pedH * 0.5, L.cabCenterZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // ---- 2. Sculpted Arcade Side Cheeks & Neon T-Molding ----
  const cheekPts = [
    [L.cabBackZ, L.plinthTopY],
    [L.cabFrontZ, L.plinthTopY],
    [L.cabFrontZ + 0.13, L.pedTopY + 0.02],
    [L.cabFrontZ + 0.11, L.pedTopY + 0.12],
    [L.cabFrontZ - 0.07, L.scrBotY],
    [L.cabFrontZ - 0.15, L.scrTopY],
    [L.cabFrontZ + 0.13, L.cabH - L.marqH - 0.01],
    [L.cabFrontZ + 0.09, L.cabH],
    [L.cabBackZ + 0.05, L.cabH],
    [L.cabBackZ, L.cabH - 0.10]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekT, 0.012, {
    axis: 'x', cornerRadius: 0.026, bevelSegments: 2
  }));
  const trimPathPts = [
    [0, L.plinthTopY + 0.04, L.cabFrontZ + 0.008],
    [0, L.pedTopY + 0.02, L.cabFrontZ + 0.136],
    [0, L.pedTopY + 0.12, L.cabFrontZ + 0.116],
    [0, L.scrBotY, L.cabFrontZ - 0.062],
    [0, L.scrTopY, L.cabFrontZ - 0.142],
    [0, L.cabH - L.marqH - 0.01, L.cabFrontZ + 0.136],
    [0, L.cabH - 0.01, L.cabFrontZ + 0.095]
  ];
  const neonTrimGeo = makeTaperedTube(trimPathPts, 0.013, 36, 8, { profile: 'round' });

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`cab_cheek_${sideTag}`, cheekGeo, matBody));
    cheek.position.set(sx * (L.cabW * 0.5 - L.cheekT * 0.5), 0, 0);
    animGroup.add(cheek);

    const trimPipe = makeMesh(`cab_neon_trim_${sideTag}`, neonTrimGeo, sx > 0 ? matNeonA : matNeonB, false);
    trimPipe.position.set(sx * (L.cabW * 0.5 - L.cheekT * 0.5), 0, 0);
    animGroup.add(trimPipe);
  }
  cheekGeo.dispose();
  neonTrimGeo.dispose();

  // ---- 3. Upper Rear Housing, Top Roof Cap & Recessed Screen Bay ----
  const upperBackH = L.cabH - L.pedTopY - 0.02;
  const upperBackD = L.cabD - 0.16;
  const upperBackGeo = makeRoundedBox(L.innerW + 0.016, upperBackH, upperBackD, 0.020, 1, L.smooth);
  const upperBackMesh = markNamedPart(makeMesh('cab_upper_core', upperBackGeo, matBody));
  upperBackMesh.position.set(0, L.pedTopY + upperBackH * 0.5, L.cabBackZ + upperBackD * 0.5 + 0.01);
  animGroup.add(upperBackMesh);
  upperBackGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.08, 0.036, upperBackD - 0.10, 0.010, 1, 2.6));
  const roofCap = makeMesh('cab_roof_vent_cap', roofCapGeo, matTrim);
  roofCap.position.set(0, L.cabH + 0.012, L.cabBackZ + upperBackD * 0.5 + 0.02);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const scrBayGeo = makeRecessedPanel(L.scrW + 0.12, L.scrH + 0.10, 0.12, 0.055, 0.068, 0.014, { upAxis: '+z' });
  const scrBayMesh = markNamedPart(makeMesh('monitor_bezel', scrBayGeo, matTrim));
  scrBayMesh.position.set(0, L.scrY, L.cabFrontZ - 0.12);
  scrBayMesh.rotation.x = -0.11;
  animGroup.add(scrBayMesh);
  scrBayGeo.dispose();

  const scrPlateGeo = makeRoundedBox(L.scrW, L.scrH - 0.02, 0.020, 0.006, 1, 2.5);
  const scrPlate = makeMesh('monitor_screen_plate', scrPlateGeo, matTrim);
  scrPlate.position.set(0, L.scrY, L.cabFrontZ - 0.13);
  scrPlate.rotation.x = -0.11;
  animGroup.add(scrPlate);
  scrPlateGeo.dispose();

  mountSurfaceDecal('monitor_display_ui', scrPlate, matScreenDecal, [L.scrW - 0.02, L.scrH - 0.04], {
    face: '+z', surfaceOffset: 0.005, parent: animGroup
  });

  const scrGlassGeo = makeRoundedBox(L.scrW, L.scrH - 0.02, 0.008, 0.004, 1, 2.5);
  const scrGlass = makeMesh('monitor_glass_cover', scrGlassGeo, matGlass, false);
  scrGlass.position.set(0, L.scrY, L.cabFrontZ - 0.105);
  scrGlass.rotation.x = -0.11;
  animGroup.add(scrGlass);
  scrGlassGeo.dispose();

  // ---- 4. Overhanging Marquee Lightbox & Optional Overhead Speaker/Spotlight Pods ----
  const marqBoxGeo = makeRecessedPanel(L.innerW + 0.02, L.marqH, 0.24, 0.032, 0.052, 0.012, { upAxis: '+z' });
  const marqBox = markNamedPart(makeMesh('marquee_housing', marqBoxGeo, matTrim));
  marqBox.position.set(0, L.marqY, L.cabFrontZ + 0.01);
  animGroup.add(marqBox);
  marqBoxGeo.dispose();

  const marqBackGeo = makeRoundedBox(L.innerW - 0.05, L.marqH - 0.065, 0.018, 0.004, 1, 2.5);
  const marqBack = makeMesh('marquee_banner_plate', marqBackGeo, matTrim);
  marqBack.position.set(0, L.marqY, L.cabFrontZ + 0.085);
  animGroup.add(marqBack);
  marqBackGeo.dispose();

  mountSurfaceDecal('marquee_banner_art', marqBack, matMarqueeDecal, [L.innerW - 0.07, L.marqH - 0.08], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  if (hasOverheadPods) {
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.30, 0.22, 0.028, 2, L.smooth));
    const wooferRingGeo = makeLatheProfile([[0, 0], [0.082, 0], [0.082, 0.024], [0.064, 0.028], [0.054, 0.008], [0, 0.008]], 18);
    const spotHousingGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.038, 0.068], [0.032, 0.078], [0, 0.072]], 14);
    const spotLensGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.010, 12);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const podX = sx * (L.cabW * 0.5 + 0.16);
      const podY = L.marqY - 0.02;
      const podZ = L.cabFrontZ + 0.02;

      makeStrutBetween(`overhead_strut_${tag}`, [sx * (L.cabW * 0.5 - 0.02), podY, podZ - 0.02], [podX, podY, podZ - 0.02], 0.026, matSteel, { embed: 0.025, parent: animGroup });

      const pod = markNamedPart(makeMesh(`overhead_speaker_pod_${tag}`, podGeo, matBody));
      pod.position.set(podX, podY, podZ);
      pod.rotation.set(0.18, -sx * 0.22, 0);
      animGroup.add(pod);

      const ring = makeMesh(`overhead_woofer_ring_${tag}`, wooferRingGeo, sx > 0 ? matNeonA : matNeonB, false);
      ring.position.set(podX - sx * 0.022, podY - 0.018, podZ + 0.105);
      ring.rotation.set(Math.PI / 2 + 0.18, 0, sx * 0.22);
      animGroup.add(ring);

      const spot = makeMesh(`overhead_spotlight_${tag}`, spotHousingGeo, matTrim);
      spot.position.set(podX, podY + 0.17, podZ + 0.03);
      spot.rotation.set(Math.PI * 0.72, -sx * 0.18, 0);
      animGroup.add(spot);

      const lens = makeMesh(`overhead_spot_lens_${tag}`, spotLensGeo, sx > 0 ? matNeonB : matNeonA, false);
      lens.position.set(podX - sx * 0.01, podY + 0.125, podZ + 0.088);
      lens.rotation.set(Math.PI * 0.72, -sx * 0.18, 0);
      animGroup.add(lens);
    }
    podGeo.dispose(); wooferRingGeo.dispose(); spotHousingGeo.dispose(); spotLensGeo.dispose();
  }

  // ---- 5. Control Deck, Selection Buttons, NFC Scanner (Right) & Cup Holder (Left) ----
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.01, 0.12, 0.26, 0.020, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('control_deck', deckGeo, matTrim));
  deckMesh.position.set(0, L.pedTopY + 0.06, L.cabFrontZ + 0.02);
  deckMesh.rotation.x = 0.22;
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const btnPodCenters = hasDualStage ? [-0.30, 0.30] : [0];
  const btnTriGeo = makeRoundedBox(0.056, 0.028, 0.052, 0.008, 1, 2.4);
  const btnStartGeo = makeRoundedBox(0.072, 0.032, 0.058, 0.010, 1, 2.4);

  btnPodCenters.forEach((bx, idx) => {
    const pNum = idx + 1;
    const btnL = makeMesh(`deck_btn_left_p${pNum}`, btnTriGeo, matNeonA, false);
    btnL.position.set(bx - 0.088, L.pedTopY + 0.116, L.cabFrontZ + 0.062);
    btnL.rotation.x = 0.22;
    animGroup.add(btnL);

    const btnStart = makeMesh(`deck_btn_start_p${pNum}`, btnStartGeo, matLedGreen, false);
    btnStart.position.set(bx, L.pedTopY + 0.120, L.cabFrontZ + 0.064);
    btnStart.rotation.x = 0.22;
    animGroup.add(btnStart);

    const btnR = makeMesh(`deck_btn_right_p${pNum}`, btnTriGeo, matNeonB, false);
    btnR.position.set(bx + 0.088, L.pedTopY + 0.116, L.cabFrontZ + 0.062);
    btnR.rotation.x = 0.22;
    animGroup.add(btnR);
  });
  btnTriGeo.dispose(); btnStartGeo.dispose();

  // Asymmetric hero details: NFC IC-card scanner on right (-X), beverage cup holder on left (+X)
  const nfcX = -(L.innerW * 0.5 - 0.11);
  const nfcBaseGeo = makeRoundedBox(0.11, 0.034, 0.13, 0.012, 1, 2.5);
  const nfcBase = markNamedPart(makeMesh('nfc_card_reader', nfcBaseGeo, matSteel));
  nfcBase.position.set(nfcX, L.pedTopY + 0.118, L.cabFrontZ + 0.058);
  nfcBase.rotation.x = 0.22;
  animGroup.add(nfcBase);
  nfcBaseGeo.dispose();

  const nfcRingGeo = new THREE.TorusGeometry(0.030, 0.006, 8, 16);
  const nfcRing = makeMesh('nfc_reader_ring', nfcRingGeo, matNeonA, false);
  nfcRing.position.set(nfcX, L.pedTopY + 0.136, L.cabFrontZ + 0.062);
  nfcRing.rotation.x = Math.PI / 2 + 0.22;
  animGroup.add(nfcRing);
  nfcRingGeo.dispose();

  const cupX = L.innerW * 0.5 - 0.10;
  const cupHolderGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.052, 0.075], [0.044, 0.075], [0.040, 0.012], [0, 0.012]], 16);
  const cupHolder = markNamedPart(makeMesh('deck_cup_holder', cupHolderGeo, matChrome));
  cupHolder.position.set(cupX, L.pedTopY + 0.065, L.cabFrontZ + 0.095);
  animGroup.add(cupHolder);
  cupHolderGeo.dispose();

  // ---- 6. Lower Front Recessed Coin/Service Bay + Hinged Door (door_l_pivot) + Subwoofers ----
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.024, 0.105, 0.010, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('coin_service_bay', bayGeo, matTrim));
  bayMesh.position.set(0, L.bayY, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const coinBucketGeo = makeRoundedBox(0.20, 0.16, 0.075, 0.008, 1, 2.5);
  const coinBucket = makeMesh('coin_collector_box', coinBucketGeo, matSteel);
  coinBucket.position.set(0, L.bayY - 0.09, L.bayCenterZ + 0.01);
  animGroup.add(coinBucket);
  coinBucketGeo.dispose();

  const diagBoardGeo = makeRoundedBox(0.18, 0.12, 0.018, 0.004, 1, 2.5);
  const diagBoard = makeMesh('service_pcb_board', diagBoardGeo, matPad);
  diagBoard.position.set(0, L.bayY + 0.08, L.bayCenterZ - 0.015);
  animGroup.add(diagBoard);
  diagBoardGeo.dispose();

  const diagLedGeo = new THREE.SphereGeometry(0.012, 8, 6);
  const diagLed = makeMesh('service_diag_led', diagLedGeo, matLedGreen, false);
  diagLed.position.set(0.05, L.bayY + 0.09, L.bayCenterZ - 0.002);
  animGroup.add(diagLed);
  diagLedGeo.dispose();

  const doorW = L.bayW - 0.052;
  const doorH = L.bayH - 0.052;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorW * 0.5, L.bayY, L.bayFrontZ + 0.008], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.022, 0.008, 1, 2.6));
  const doorSlab = markNamedPart(makeMesh('coin_door_panel', doorSlabGeo, matSteel));
  doorSlab.position.set(doorW * 0.5, 0, 0.006);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const coinReturnGeo = makeRoundedBox(0.044, 0.052, 0.018, 0.005, 1, 2.5);
  for (const [ci, cx] of [[1, doorW * 0.32], [2, doorW * 0.68]]) {
    const coinBtn = makeMesh(`coin_reject_btn_${ci}`, coinReturnGeo, matNeonB, false);
    coinBtn.position.set(cx, 0.065, 0.020);
    doorOffset.add(coinBtn);
  }
  coinReturnGeo.dispose();

  const camLockGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 10);
  const camLock = makeMesh('coin_door_lock', camLockGeo, matChrome);
  camLock.rotation.x = Math.PI / 2;
  camLock.position.set(doorW - 0.036, 0, 0.020);
  doorOffset.add(camLock);
  camLockGeo.dispose();

  if (hasDualStage) {
    const subBezelGeo = makeLatheProfile([[0, 0], [0.155, 0], [0.155, 0.034], [0.128, 0.040], [0.105, 0.014], [0, 0.014]], 20);
    const subConeGeo = makeLatheProfile([[0, 0.010], [0.038, 0.032], [0.108, 0.014], [0, 0.014]], 18);
    for (const sx of [-1, 1]) {
      const subTag = sx > 0 ? 'l' : 'r';
      const subX = sx * 0.45;
      const bezel = markNamedPart(makeMesh(`lower_subwoofer_bezel_${subTag}`, subBezelGeo, matTrim));
      bezel.rotation.x = Math.PI / 2;
      bezel.position.set(subX, L.bayY, L.cabFrontZ - 0.005);
      animGroup.add(bezel);

      const cone = makeMesh(`lower_subwoofer_cone_${subTag}`, subConeGeo, matPad);
      cone.rotation.x = Math.PI / 2;
      cone.position.set(subX, L.bayY, L.cabFrontZ - 0.002);
      animGroup.add(cone);

      const halo = makeMesh(`lower_subwoofer_halo_${subTag}`, new THREE.TorusGeometry(0.136, 0.009, 8, 22), sx > 0 ? matNeonA : matNeonB, false);
      halo.position.set(subX, L.bayY, L.cabFrontZ + 0.036);
      animGroup.add(halo);
    }
    subBezelGeo.dispose(); subConeGeo.dispose();
  }

  // ---- 7. Back-3/4 Detail: Rear Service Hatch, Louvers, Power Cord & Bumper Rails ----
  const rearHatchGeo = makeRoundedBox(L.innerW * 0.72, L.pedH * 0.76, 0.026, 0.010, 1, 2.5);
  const rearHatch = markNamedPart(makeMesh('cab_rear_service_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.plinthTopY + L.pedH * 0.5, L.cabBackZ - 0.006);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('cab_rear_spec_plate', rearHatch, matRearPlateDecal, [0.24, 0.12], {
    face: '-z', offsetUV: [0, 0.14], surfaceOffset: 0.0045, parent: animGroup
  });

  const louverGeo = makeRoundedBox(L.innerW * 0.52, 0.020, 0.022, 0.004, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`cab_rear_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.pedTopY + 0.32 + li * 0.055, L.cabBackZ - 0.008);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cordPts = [
    [L.innerW * 0.24, L.plinthTopY + 0.14, L.cabBackZ - 0.01],
    [L.innerW * 0.24, L.plinthTopY + 0.08, L.cabBackZ - 0.06],
    [L.innerW * 0.18, 0.022, L.cabBackZ - 0.08],
    [L.innerW * 0.12, 0.020, L.cabBackZ - 0.04]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.011, 16, 8, { profile: 'round' });
  animGroup.add(makeMesh('cab_rear_power_cord', cordGeo, matPad));
  cordGeo.dispose();

  makeStrutBetween('cab_rear_bumper_top', [-L.innerW * 0.36, L.pedTopY + 0.08, L.cabBackZ - 0.045], [L.innerW * 0.36, L.pedTopY + 0.08, L.cabBackZ - 0.045], 0.018, matSteel, { embed: 0.01, parent: animGroup });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`cab_rear_bumper_mount_${sx > 0 ? 'l' : 'r'}`, [sx * L.innerW * 0.34, L.pedTopY + 0.08, L.cabBackZ + 0.015], [sx * L.innerW * 0.34, L.pedTopY + 0.08, L.cabBackZ - 0.045], 0.016, matSteel, { embed: 0.015, parent: animGroup });
  }

  // ---- 8. Cable Bridge & Illuminated Dance Stage Platform ----
  const bridgeGeo = makeRoundedBox(L.cabW * 0.78, 0.056, 0.16, 0.012, 1, 2.5);
  const bridgeMesh = makeMesh('stage_cable_bridge', bridgeGeo, matTrim);
  bridgeMesh.position.set(0, 0.028, (L.cabFrontZ + L.stageRearZ) * 0.5);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const stageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stageW, L.stageH, L.stageD, 0.020, 2, 2.5));
  const stageMesh = markNamedPart(makeMesh('dance_stage_deck', stageGeo, matSteel));
  stageMesh.position.set(0, L.stageH * 0.5, L.stageCenterZ);
  animGroup.add(stageMesh);
  stageGeo.dispose();

  // Hazard corner bumpers on the dance stage
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.stageH + 0.008, 0.11, 0.014, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bmp = makeMesh(`stage_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matHazard);
      bmp.position.set(sx * (L.stageW * 0.5 - 0.042), (L.stageH + 0.008) * 0.5, L.stageCenterZ + sz * (L.stageD * 0.5 - 0.042));
      animGroup.add(bmp);
    }
  }
  bumperGeo.dispose();

  // Illuminated 4-Arrow Step Pads & Rear Chrome Safety Handrails
  const padCenters = hasDualStage ? [-0.41, 0.41] : [0];
  const framePlateGeo = makeRoundedBox(0.74, 0.012, 0.74, 0.008, 1, 2.5);
  const cornerTileGeo = makeRoundedBox(0.20, 0.014, 0.20, 0.006, 1, 2.5);
  const centerTileGeo = makeRoundedBox(0.20, 0.014, 0.20, 0.006, 1, 2.5);
  const arrowBezelGeo = makeRoundedBox(0.22, 0.016, 0.22, 0.006, 1, 2.5);
  const arrowGlowGeo = makeRoundedBox(0.184, 0.016, 0.184, 0.005, 1, 2.4);
  const chevronPts = [
    [0, 0.064], [0.060, 0.002], [0.026, 0.002], [0.026, -0.056],
    [-0.026, -0.056], [-0.026, 0.002], [-0.060, 0.002]
  ];
  const chevronGeo = makeBeveledExtrude(chevronPts, 0.008, 0.002, { axis: 'y', cornerRadius: 0.006, bevelSegments: 1 });
  const flangeGeo = makeLatheProfile([[0, 0], [0.046, 0], [0.046, 0.016], [0.032, 0.028], [0, 0.028]], 14);

  const rBarTube = 0.022;
  const barHalfW = 0.27;
  const barPath = [
    [-barHalfW, L.stageH - 0.018, L.barZ],
    [-barHalfW, L.barH - 0.11, L.barZ],
    [-barHalfW + 0.06, L.barH, L.barZ],
    [0, L.barH + 0.015, L.barZ],
    [barHalfW - 0.06, L.barH, L.barZ],
    [barHalfW, L.barH - 0.11, L.barZ],
    [barHalfW, L.stageH - 0.018, L.barZ]
  ];
  const safetyBarGeo = makeTaperedTube(barPath, rBarTube, 30, 10, { profile: 'round' });
  const gripSleeveGeo = makeRoundedBox(0.30, 0.054, 0.054, 0.020, 1, 2.6);

  const arrowSpecs = [
    { name: 'up',    dx: 0,     dz: -0.23, rotY: 0,             mat: matNeonB },
    { name: 'down',  dx: 0,     dz: 0.23,  rotY: Math.PI,       mat: matNeonB },
    { name: 'left',  dx: -0.23, dz: 0,     rotY: Math.PI / 2,   mat: matNeonA },
    { name: 'right', dx: 0.23,  dz: 0,     rotY: -Math.PI / 2,  mat: matNeonA }
  ];

  padCenters.forEach((px, pIdx) => {
    const pTag = `p${pIdx + 1}`;
    const padCenterZ = L.stageCenterZ - 0.04;

    const frame = makeMesh(`pad_frame_${pTag}`, framePlateGeo, matTrim);
    frame.position.set(px, L.stageH + 0.004, padCenterZ);
    animGroup.add(frame);

    const centerTile = makeMesh(`pad_center_${pTag}`, centerTileGeo, matPad);
    centerTile.position.set(px, L.stageH + 0.010, padCenterZ);
    animGroup.add(centerTile);

    for (const cx of [-0.23, 0.23]) {
      for (const cz of [-0.23, 0.23]) {
        const cTile = makeMesh(`pad_corner_${pTag}_${cx > 0 ? 'l' : 'r'}_${cz > 0 ? 'f' : 'b'}`, cornerTileGeo, matPad);
        cTile.position.set(px + cx, L.stageH + 0.010, padCenterZ + cz);
        animGroup.add(cTile);
      }
    }

    for (const aSpec of arrowSpecs) {
      const ax = px + aSpec.dx;
      const az = padCenterZ + aSpec.dz;

      const aBezel = makeMesh(`pad_bezel_${pTag}_${aSpec.name}`, arrowBezelGeo, matTrim);
      aBezel.position.set(ax, L.stageH + 0.011, az);
      animGroup.add(aBezel);

      const aGlow = makeMesh(`pad_arrow_tile_${pTag}_${aSpec.name}`, arrowGlowGeo, aSpec.mat, false);
      aGlow.position.set(ax, L.stageH + 0.016, az);
      animGroup.add(aGlow);

      const chev = makeMesh(`pad_chevron_${pTag}_${aSpec.name}`, chevronGeo, matChrome, false);
      chev.position.set(ax, L.stageH + 0.025, az);
      chev.rotation.y = aSpec.rotY;
      animGroup.add(chev);
    }

    // Rear U-shaped chrome safety handrail
    const rail = markNamedPart(makeMesh(`safety_handrail_${pTag}`, safetyBarGeo, matChrome));
    rail.position.set(px, 0, 0);
    animGroup.add(rail);

    const grip = makeMesh(`safety_grip_${pTag}`, gripSleeveGeo, matPad);
    grip.position.set(px, L.barH + 0.012, L.barZ);
    animGroup.add(grip);

    makeStrutBetween(`safety_crossbar_${pTag}`, [px - barHalfW + 0.01, L.stageH + 0.34, L.barZ], [px + barHalfW - 0.01, L.stageH + 0.34, L.barZ], 0.014, matSteel, { embed: 0.016, parent: animGroup });

    for (const fx of [-barHalfW, barHalfW]) {
      const flg = makeMesh(`safety_flange_${pTag}_${fx > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
      flg.position.set(px + fx, L.stageH - 0.004, L.barZ);
      animGroup.add(flg);
    }
  });

  framePlateGeo.dispose(); cornerTileGeo.dispose(); centerTileGeo.dispose();
  arrowBezelGeo.dispose(); arrowGlowGeo.dispose(); chevronGeo.dispose();
  flangeGeo.dispose(); safetyBarGeo.dispose(); gripSleeveGeo.dispose();

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.bayY - 0.02, L.bayCenterZ + 0.01], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.cabH + 0.03, L.cabBackZ + upperBackD * 0.5 + 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('cup_slot', animGroup, [cupX, L.pedTopY + 0.135, L.cabFrontZ + 0.095], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [padCenters[0], L.stageH + 0.025, L.stageCenterZ - 0.04], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  if (hasDualStage) {
    addSocket('slot_2', animGroup, [padCenters[1], L.stageH + 0.025, L.stageCenterZ - 0.04], [0, 0, 0], {
      accepts: ['vfx_status', 'prop_small']
    });
  }

  addCollider({
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.cabH * 0.5, L.cabCenterZ + 0.04],
    halfExtents: [L.cabW * 0.5 + (hasOverheadPods ? 0.24 : 0.02), L.cabH * 0.5, L.cabD * 0.5 + 0.08],
    layer: 'prop'
  });
  addCollider({
    name: 'col_dance_stage',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.stageH * 0.5, L.stageCenterZ],
    halfExtents: [L.stageW * 0.5, L.stageH * 0.5 + 0.015, L.stageD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_safety_bars',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.stageH + L.barH) * 0.5, L.barZ],
    halfExtents: [hasDualStage ? 0.72 : 0.30, (L.barH - L.stageH) * 0.5 + 0.03, 0.05],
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