// Asset: smart_led_tv | Pack: interior | OpenPoly3D V1.0 Recipe
// 55"-75" Ultra-Slim Smart LED TV with 4K UI Decal, Rear I/O + VESA + Ambilight & Optional Soundbar

export const meta = {
  id: 'smart_led_tv',
  name: 'Smart LED TV',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'smart_display', 'ambient_lighting', 'customizable_colorway'],
  sceneTags: ['tv', 'smart_tv', 'led', 'electronics', 'living_room', 'interior', 'display', 'home_theater'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center bezel edge for mounting a webcam, IR sensor bar, or ambient lightbar',
    slot_1: 'Front deck slot in front of the TV stand for a streaming box, game controller, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_slate',
      options: ['obsidian_slate', 'brushed_silver', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasSoundbar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    standStyle: {
      type: 'select',
      group: 'structure',
      default: 'center_pedestal',
      options: ['center_pedestal', 'dual_blade_legs']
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '55" Smart Cinema TV',
      values: {
        colorway: 'obsidian_slate',
        accentColor: '',
        screenWidth: 1.25,
        hasSoundbar: true,
        standStyle: 'center_pedestal',
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: '43" Minimal Bedroom TV',
      values: {
        colorway: 'brushed_silver',
        accentColor: '',
        screenWidth: 0.95,
        hasSoundbar: false,
        standStyle: 'dual_blade_legs',
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: '75" Home Theater Flagship',
      values: {
        colorway: 'champagne_gold',
        accentColor: '',
        screenWidth: 1.65,
        hasSoundbar: true,
        standStyle: 'center_pedestal',
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Movie Night Ambilight',
      values: {
        colorway: 'obsidian_slate',
        accentColor: '#00E5FF',
        screenWidth: 1.35,
        hasSoundbar: true,
        standStyle: 'center_pedestal',
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Gallery Dual-Blade TV',
      values: {
        colorway: 'brushed_silver',
        accentColor: '#FF9E2C',
        screenWidth: 1.40,
        hasSoundbar: false,
        standStyle: 'dual_blade_legs',
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'modern_media_console',
    'wireless_subwoofer_speaker',
    'living_room_coffee_table',
    'smart_floor_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_slate', 'brushed_silver', 'champagne_gold'], 'obsidian_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.95, 1.65, 1.25);
  const hasSoundbar = options.hasSoundbar !== undefined ? Boolean(options.hasSoundbar) : true;
  const standStyle = pick(options.standStyle, ['center_pedestal', 'dual_blade_legs'], 'center_pedestal');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasSoundbar, standStyle, nightMode, scale: scaleVal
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
    obsidian_slate: {
      bezel: '#2A3038',
      backShell: '#1E232A',
      metal: '#505966',
      rubber: '#171A1F',
      fabric: '#323842',
      accent: '#00E5FF'
    },
    brushed_silver: {
      bezel: '#B8C4D0',
      backShell: '#2D333C',
      metal: '#CDD7E2',
      rubber: '#20242B',
      fabric: '#464E59',
      accent: '#3B9EFF'
    },
    champagne_gold: {
      bezel: '#C9AD7F',
      backShell: '#262428',
      metal: '#D8BE90',
      rubber: '#1E1D21',
      fabric: '#3C3940',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_slate;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const screenW = screenWidth * S;
  const screenH = screenW * (9 / 16);
  const panelD = 0.032 * S;
  const bezelW = 0.018 * S;
  const recessD = 0.014 * S;
  const innerW = screenW - bezelW * 2 - 0.006 * S;
  const innerH = screenH - bezelW * 2 - 0.006 * S;
  const standClearH = 0.135 * S;
  const screenCenterY = standClearH + screenH * 0.5;
  const bumpW = screenW * 0.62;
  const bumpH = screenH * 0.52;
  const bumpD = 0.042 * S;
  const bumpY = standClearH + bumpH * 0.5 + 0.032 * S;
  const bumpZ = -panelD * 0.5 - bumpD * 0.5 + 0.008 * S;
  const pedW = Math.min(screenW * 0.44, 0.56 * S);
  const pedD = 0.28 * S;
  const pedH = 0.024 * S;
  const footH = 0.008 * S;
  const neckW = 0.14 * S;
  const neckD = 0.044 * S;
  const neckZ = -0.048 * S;
  const sbW = Math.min(screenW * 0.68, 0.92 * S);
  const sbH = 0.062 * S;
  const sbD = 0.088 * S;
  const sbZ = 0.23 * S;
  const smoothVal = roleProfile ? roleProfile.smoothness : 2.55;

  const L = strictLayout({
    S, screenW, screenH, panelD, bezelW, recessD, innerW, innerH,
    standClearH, screenCenterY, bumpW, bumpH, bumpD, bumpY, bumpZ,
    pedW, pedD, pedH, footH, neckW, neckD, neckZ,
    sbW, sbH, sbD, sbZ, smoothVal
  });

  const matBezel = makeMat('mat_tv_bezel', 'primary_surface', {
    color: pal.bezel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBack = makeMat('mat_tv_back_shell', 'secondary_trim', {
    color: pal.backShell, roughness: 0.76, metalness: 0.04, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_tv_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_tv_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFabric = makeMat('mat_tv_speaker_mesh', 'cloth_accent', {
    color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPortDark = makeMat('mat_tv_port_dark', 'metal_hardware', {
    color: '#191D24', roughness: 0.42, metalness: 0.44, hdrMetalness: 0.75
  });
  const matPortGold = makeMat('mat_tv_port_gold', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPortBlue = makeMat('mat_tv_port_blue', 'secondary_trim', {
    color: '#2F6FD6', roughness: 0.46, metalness: 0.06
  });
  const matLed = makeMat('mat_tv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRemotePower = makeMat('mat_tv_remote_power', 'emissive_core', {
    color: '#E03E4F', roughness: 0.32, metalness: 0.05,
    emissive: '#E03E4F', emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: '#E03E4F', dayEmissiveIntensity: 0.08,
    nightEmissive: '#E03E4F', nightEmissiveIntensity: 0.65
  });

  const matScreenUI = makeCanvasDecal('mat_tv_screen_ui', (ctx2d, w, h) => {
    const bg = ctx2d.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0B132B');
    bg.addColorStop(0.55, '#1C2541');
    bg.addColorStop(1, '#12182B');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    // Top status bar
    ctx2d.fillStyle = 'rgba(255,255,255,0.08)';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#E8F1FF';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('SMART OS  |  HOME  |  APPS  |  4K HDR', 22, 22, 310);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('Wi-Fi  20:45', w - 118, 22, 100);

    // Featured hero card
    const heroGrad = ctx2d.createLinearGradient(22, 46, w - 22, 152);
    heroGrad.addColorStop(0, '#1B4965');
    heroGrad.addColorStop(0.6, '#2E6FD6');
    heroGrad.addColorStop(1, '#5A189A');
    ctx2d.fillStyle = heroGrad;
    ctx2d.fillRect(22, 46, w - 44, 108);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(22, 46, w - 44, 108);

    // Decorative cinema glow orb on hero right
    const orbGrad = ctx2d.createRadialGradient(w - 110, 100, 6, w - 110, 100, 56);
    orbGrad.addColorStop(0, 'rgba(0,229,255,0.85)');
    orbGrad.addColorStop(0.6, 'rgba(255,158,44,0.35)');
    orbGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx2d.fillStyle = orbGrad;
    ctx2d.fillRect(w - 180, 48, 150, 104);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('FEATURED  4K UHD  DOLBY VISION', 38, 72, 290);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OPENPOLY CINEMA', 38, 106, 310);
    ctx2d.fillStyle = '#D8E6FF';
    ctx2d.font = '13px sans-serif';
    ctx2d.fillText('Ultra-HD Streaming  •  Spatial Audio Ready', 38, 132, 310);

    // Bottom app row (5 tiles)
    const apps = [
      { label: 'STREAM+', c: '#E50914' },
      { label: 'PLAYBOX', c: '#2F6FD6' },
      { label: 'MUSIC', c: '#1DB954' },
      { label: 'LIVE TV', c: '#FF9E2C' },
      { label: 'CAST', c: '#9B5DE5' }
    ];
    const tileW = 84;
    const tileH = 62;
    const gap = 12;
    const startX = 22;
    const tileY = 170;
    for (let i = 0; i < apps.length; i++) {
      const tx = startX + i * (tileW + gap);
      ctx2d.fillStyle = apps[i].c;
      ctx2d.fillRect(tx, tileY, tileW, tileH);
      ctx2d.strokeStyle = i === 0 ? '#FFFFFF' : 'rgba(255,255,255,0.22)';
      ctx2d.lineWidth = i === 0 ? 3 : 1.5;
      ctx2d.strokeRect(tx, tileY, tileW, tileH);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 13px sans-serif';
      ctx2d.fillText(apps[i].label, tx + 10, tileY + 37, tileW - 18);
    }

    // Bottom nav indicator pill
    ctx2d.fillStyle = 'rgba(255,255,255,0.25)';
    ctx2d.fillRect(w * 0.5 - 48, h - 12, 96, 4);
  }, {
    width: 512,
    height: 256,
    roughness: 0.12,
    metalness: 0.10,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.10 : 0.34,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.34,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.10
  });

  const matRearSpec = makeCanvasDecal('mat_tv_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#15181E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7686';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SMART LED TV  4K UHD', 18, 34, w - 36);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.font = '13px sans-serif';
    ctx2d.fillText('MODEL: OP3D-QLED  120Hz  HDR10+', 18, 60, w - 36);
    ctx2d.fillText('AC 100-240V ~ 50/60Hz  145W', 18, 82, w - 36);
    // Barcode lines
    ctx2d.fillStyle = '#D0D8E2';
    for (let x = 18; x < w - 24; x += 6) {
      ctx2d.fillRect(x, 94, (x % 12 === 0) ? 3 : 1.5, 20);
    }
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_slate;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tv_bezel) matByName.mat_tv_bezel.color.set(p.bezel);
    if (matByName.mat_tv_back_shell) matByName.mat_tv_back_shell.color.set(p.backShell);
    if (matByName.mat_tv_metal) matByName.mat_tv_metal.color.set(p.metal);
    if (matByName.mat_tv_rubber) matByName.mat_tv_rubber.color.set(p.rubber);
    if (matByName.mat_tv_speaker_mesh) matByName.mat_tv_speaker_mesh.color.set(p.fabric);
    if (matByName.mat_tv_led) {
      matByName.mat_tv_led.color.set(gHex);
      setDayEmissive(matByName.mat_tv_led, gHex, 0.18);
      setNightEmissive(matByName.mat_tv_led, gHex, 1.45);
    }
    if (matByName.mat_tv_screen_ui) {
      setDayEmissive(matByName.mat_tv_screen_ui, '#FFFFFF', 0.34);
      setNightEmissive(matByName.mat_tv_screen_ui, '#FFFFFF', 1.10);
    }
  });

  // ---- 1. Stand Base Assembly (Grounded at y = 0) ----
  const rFootGeo = makeRoundedBox(0.044 * S, L.footH, 0.044 * S, 0.004 * S, 1, 2.4);
  if (standStyle === 'center_pedestal') {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tv_ped_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rFootGeo, matRubber);
        foot.position.set(sx * (L.pedW * 0.5 - 0.045 * S), L.footH * 0.5, sz * (L.pedD * 0.5 - 0.042 * S));
        animGroup.add(foot);
      }
    }
    const pedBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.010 * S, 2, L.smoothVal));
    const pedBase = markNamedPart(makeMesh('tv_pedestal_base', pedBaseGeo, matBezel));
    pedBase.position.set(0, L.footH + L.pedH * 0.5, 0);
    animGroup.add(pedBase);
    pedBaseGeo.dispose();

    const pedTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.024 * S, 0.008 * S, L.pedD - 0.024 * S, 0.004 * S, 2, L.smoothVal));
    const pedTop = makeMesh('tv_pedestal_trim', pedTopGeo, matMetal);
    pedTop.position.set(0, L.footH + L.pedH + 0.004 * S, 0);
    animGroup.add(pedTop);
    pedTopGeo.dispose();

    const neckH = L.bumpY - (L.footH + L.pedH) + 0.04 * S;
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW, neckH, L.neckD, 0.009 * S, 2, L.smoothVal, 0.88));
    const neckMesh = markNamedPart(makeMesh('tv_stand_neck', neckGeo, matMetal));
    neckMesh.position.set(0, L.footH + L.pedH + neckH * 0.5 - 0.012 * S, L.neckZ);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const cableClipGeo = makeRoundedBox(0.048 * S, 0.036 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    const cableClip = makeMesh('tv_neck_cable_clip', cableClipGeo, matRubber);
    cableClip.position.set(0, L.footH + L.pedH + neckH * 0.35, L.neckZ - L.neckD * 0.5 - 0.008 * S);
    animGroup.add(cableClip);
    cableClipGeo.dispose();
  } else {
    const legX = L.screenW * 0.36;
    const legSpreadZ = 0.135 * S;
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.056 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const gx = sx * legX;
      const gusset = markNamedPart(makeMesh(`tv_leg_gusset_${sideTag}`, gussetGeo, matMetal));
      gusset.position.set(gx, L.standClearH - 0.006 * S, -0.004 * S);
      animGroup.add(gusset);

      for (const sz of [-1, 1]) {
        const fbTag = sz > 0 ? 'f' : 'b';
        const footPos = [gx + sx * 0.028 * S, L.footH * 0.5, sz * legSpreadZ];
        const pad = makeMesh(`tv_blade_pad_${sideTag}_${fbTag}`, rFootGeo, matRubber);
        pad.position.set(footPos[0], footPos[1], footPos[2]);
        animGroup.add(pad);

        makeStrutBetween(
          `tv_blade_leg_${sideTag}_${fbTag}`,
          [footPos[0], L.footH + 0.004 * S, footPos[2]],
          [gx, L.standClearH + 0.006 * S, -0.004 * S],
          [0.011 * S, 0.015 * S],
          matMetal,
          { parent: animGroup, embed: 0.008 * S, radialSeg: 8 }
        );
      }
    }
    gussetGeo.dispose();
  }
  rFootGeo.dispose();

  // ---- 2. Display Chassis & Swivel Pivot ----
  const displayPivot = markNamedPart(mountPivotAtLocal('screen_swivel_pivot', animGroup, [0, L.screenCenterY, 0], {
    role: 'swivel_mount',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-25, 25] }
  }));

  const bezelGeo = makeRecessedPanel(L.screenW, L.screenH, L.panelD, L.bezelW, L.recessD, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('tv_display_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(0, 0, 0);
  displayPivot.add(bezelMesh);
  bezelGeo.dispose();

  // Inner screen backing plane + 4K Smart UI decal
  const screenBackGeo = makeRoundedBox(L.innerW, L.innerH, 0.006 * S, 0.002 * S, 1, 2.4);
  const screenBack = markNamedPart(makeMesh('tv_screen_backing', screenBackGeo, matRubber, false));
  screenBack.position.set(0, 0, L.panelD * 0.5 - L.recessD + 0.003 * S);
  displayPivot.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('tv_screen_ui', screenBack, matScreenUI, [L.innerW * 0.992, L.innerH * 0.992], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: displayPivot
  });

  // Lower metallic chin trim + centered IR sensor pill + standby LED
  const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW - 0.012 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const chinMesh = makeMesh('tv_chin_trim', chinGeo, matMetal);
  chinMesh.position.set(0, -L.screenH * 0.5 + 0.009 * S, L.panelD * 0.5 + 0.004 * S);
  displayPivot.add(chinMesh);
  chinGeo.dispose();

  const irModuleGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const irModule = makeMesh('tv_ir_sensor_module', irModuleGeo, matRubber);
  irModule.position.set(0, -L.screenH * 0.5 - 0.006 * S, L.panelD * 0.5 - 0.006 * S);
  displayPivot.add(irModule);
  irModuleGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  const statusLed = makeMesh('tv_standby_led', statusLedGeo, matLed, false);
  statusLed.position.set(0, -L.screenH * 0.5 - 0.006 * S, L.panelD * 0.5 + 0.004 * S);
  displayPivot.add(statusLed);
  statusLedGeo.dispose();

  // ---- 3. Rear Electronics Bump, Louvers, VESA Mount, I/O Ports & Ambilight ----
  const bumpRelY = L.bumpY - L.screenCenterY;
  const bumpGeo = makeRoundedBox(L.bumpW, L.bumpH, L.bumpD, 0.014 * S, 2, L.smoothVal, 0.94);
  const bumpMesh = markNamedPart(makeMesh('tv_rear_housing', bumpGeo, matBack));
  bumpMesh.position.set(0, bumpRelY, L.bumpZ);
  displayPivot.add(bumpMesh);
  bumpGeo.dispose();

  // Cooling vent louver slats along upper rear bump
  const ventGeo = makeRoundedBox(L.bumpW * 0.58, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const vent = makeMesh(`tv_rear_vent_${i + 1}`, ventGeo, matRubber);
    vent.position.set(0, bumpRelY + L.bumpH * 0.34 - i * 0.015 * S, L.bumpZ - L.bumpD * 0.5 - 0.002 * S);
    displayPivot.add(vent);
  }
  ventGeo.dispose();

  // 4 VESA wall-mount bosses
  const rBoss = 0.014 * S;
  const bossGeo = makeLatheProfile([[0, 0], [rBoss, 0], [rBoss, 0.012 * S], [rBoss * 0.65, 0.015 * S], [0, 0.015 * S]], 10);
  const vesaHalf = Math.min(L.bumpW * 0.24, 0.18 * S);
  const vesaHalfY = Math.min(L.bumpH * 0.28, 0.12 * S);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const boss = makeMesh(`tv_vesa_boss_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bossGeo, matMetal);
      boss.rotation.x = -Math.PI * 0.5;
      boss.position.set(sx * vesaHalf, bumpRelY + sy * vesaHalfY, L.bumpZ - L.bumpD * 0.5 + 0.002 * S);
      displayPivot.add(boss);
    }
  }
  bossGeo.dispose();

  // Rear regulatory spec sticker decal
  mountSurfaceDecal('tv_rear_spec_label', bumpMesh, matRearSpec, [0.16 * S, 0.08 * S], {
    face: '-z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: displayPivot
  });

  // Recessed side I/O port bay on rear right (-X) flank
  const ioBayW = 0.036 * S;
  const ioBayH = 0.165 * S;
  const ioBayD = 0.030 * S;
  const ioBayGeo = makeRecessedPanel(ioBayW, ioBayH, ioBayD, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '-x' });
  const ioBay = markNamedPart(makeMesh('tv_io_port_bay', ioBayGeo, matRubber));
  ioBay.position.set(-L.bumpW * 0.5 + 0.008 * S, bumpRelY - 0.01 * S, L.bumpZ);
  displayPivot.add(ioBay);
  ioBayGeo.dispose();

  const hdmiGeo = makeRoundedBox(0.010 * S, 0.018 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let p = 0; p < 3; p++) {
    const port = makeMesh(`tv_hdmi_port_${p + 1}`, hdmiGeo, p === 0 ? matPortGold : matPortDark);
    port.position.set(-L.bumpW * 0.5 - 0.002 * S, bumpRelY + 0.046 * S - p * 0.026 * S, L.bumpZ);
    displayPivot.add(port);
  }
  hdmiGeo.dispose();

  const usbGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  const usbPort = makeMesh('tv_usb_port', usbGeo, matPortBlue);
  usbPort.position.set(-L.bumpW * 0.5 - 0.002 * S, bumpRelY - 0.036 * S, L.bumpZ);
  displayPivot.add(usbPort);
  usbGeo.dispose();

  // Power AC inlet on opposite (+X) rear flank
  const acInletGeo = makeRoundedBox(0.024 * S, 0.034 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const acInlet = makeMesh('tv_ac_power_inlet', acInletGeo, matRubber);
  acInlet.position.set(L.bumpW * 0.5 - 0.006 * S, bumpRelY - 0.04 * S, L.bumpZ);
  displayPivot.add(acInlet);
  acInletGeo.dispose();

  // Rear Ambilight LED strips (3-sided perimeter bias lighting)
  const ledTopGeo = makeRoundedBox(L.screenW * 0.78, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const ledTop = makeMesh('tv_ambilight_top', ledTopGeo, matLed, false);
  ledTop.position.set(0, L.screenH * 0.5 - 0.048 * S, -L.panelD * 0.5 - 0.004 * S);
  displayPivot.add(ledTop);
  ledTopGeo.dispose();

  const ledSideGeo = makeRoundedBox(0.012 * S, L.screenH * 0.68, 0.010 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const ledSide = makeMesh(`tv_ambilight_${sx > 0 ? 'l' : 'r'}`, ledSideGeo, matLed, false);
    ledSide.position.set(sx * (L.screenW * 0.5 - 0.048 * S), 0.01 * S, -L.panelD * 0.5 - 0.004 * S);
    displayPivot.add(ledSide);
  }
  ledSideGeo.dispose();

  // ---- 4. Optional Wireless Soundbar & Smart Voice Remote ----
  if (hasSoundbar) {
    const sbFootH = 0.006 * S;
    const sbFootGeo = makeRoundedBox(0.055 * S, sbFootH, L.sbD * 0.72, 0.003 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const sbFoot = makeMesh(`soundbar_foot_${sx > 0 ? 'l' : 'r'}`, sbFootGeo, matRubber);
      sbFoot.position.set(sx * (L.sbW * 0.36), sbFootH * 0.5, L.sbZ);
      animGroup.add(sbFoot);
    }
    sbFootGeo.dispose();

    const sbBodyY = sbFootH + L.sbH * 0.5;
    const sbBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sbW, L.sbH, L.sbD, 0.014 * S, 2, L.smoothVal));
    const sbBody = markNamedPart(makeMesh('soundbar_body', sbBodyGeo, matBezel));
    sbBody.position.set(0, sbBodyY, L.sbZ);
    animGroup.add(sbBody);
    sbBodyGeo.dispose();

    const sbGrilleGeo = makeRoundedBox(L.sbW - 0.048 * S, L.sbH - 0.014 * S, 0.010 * S, 0.005 * S, 1, 2.4);
    const sbGrille = makeMesh('soundbar_front_grille', sbGrilleGeo, matFabric);
    sbGrille.position.set(0, sbBodyY, L.sbZ + L.sbD * 0.5 + 0.002 * S);
    animGroup.add(sbGrille);
    sbGrilleGeo.dispose();

    // Top-firing Atmos speaker mesh rings + capacitive touch buttons
    const rAtmos = 0.026 * S;
    const atmosGeo = makeLatheProfile([[0, 0], [rAtmos, 0], [rAtmos, 0.004 * S], [0, 0.004 * S]], 12);
    for (const sx of [-1, 1]) {
      const atmos = makeMesh(`soundbar_atmos_${sx > 0 ? 'l' : 'r'}`, atmosGeo, matFabric);
      atmos.position.set(sx * (L.sbW * 0.32), sbFootH + L.sbH, L.sbZ);
      animGroup.add(atmos);
    }
    atmosGeo.dispose();

    const rButton = 0.006 * S;
    const btnGeo = makeLatheProfile([[0, 0], [rButton, 0], [rButton, 0.003 * S], [0, 0.003 * S]], 8);
    for (let b = 0; b < 4; b++) {
      const btn = makeMesh(`soundbar_btn_${b + 1}`, btnGeo, matMetal);
      btn.position.set((-0.036 + b * 0.024) * S, sbFootH + L.sbH, L.sbZ + 0.008 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    const sbLedGeo = makeRoundedBox(0.036 * S, 0.005 * S, 0.004 * S, 0.002 * S, 1, 2.4);
    const sbLed = makeMesh('soundbar_status_led', sbLedGeo, matLed, false);
    sbLed.position.set(0, sbBodyY, L.sbZ + L.sbD * 0.5 + 0.008 * S);
    animGroup.add(sbLed);
    sbLedGeo.dispose();

    // Sleek Smart Voice Remote beside the soundbar
    const remX = L.sbW * 0.5 + 0.085 * S;
    const remZ = L.sbZ + 0.01 * S;
    const remH = 0.014 * S;
    const remGroup = K.makeGroup('smart_remote_group');
    remGroup.position.set(remX, 0, remZ);
    remGroup.rotation.y = -0.22;
    animGroup.add(remGroup);

    const remBodyGeo = makeRoundedBox(0.040 * S, remH, 0.145 * S, 0.006 * S, 2, 2.5);
    const remBody = markNamedPart(makeMesh('smart_remote_body', remBodyGeo, matRubber));
    remBody.position.set(0, remH * 0.5, 0);
    remGroup.add(remBody);
    remBodyGeo.dispose();

    const rDpad = 0.013 * S;
    const dpadGeo = makeLatheProfile([[0, 0], [rDpad, 0], [rDpad, 0.0035 * S], [0, 0.0035 * S]], 10);
    const dpad = makeMesh('smart_remote_dpad', dpadGeo, matMetal);
    dpad.position.set(0, remH, -0.022 * S);
    remGroup.add(dpad);
    dpadGeo.dispose();

    const pwrGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const pwrBtn = makeMesh('smart_remote_power', pwrGeo, matRemotePower, false);
    pwrBtn.position.set(-0.010 * S, remH + 0.001 * S, -0.055 * S);
    remGroup.add(pwrBtn);
    pwrGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', displayPivot, [0, L.screenH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, hasSoundbar ? L.sbH + 0.006 * S : L.footH + L.pedH, hasSoundbar ? L.sbZ : 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(displayPivot, {
    name: 'col_tv_display',
    type: 'box',
    parentNode: displayPivot,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_tv_base',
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