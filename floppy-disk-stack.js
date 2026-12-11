// Asset: floppy_disk_stack | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized 3.5" floppy disk stack with articulated sliding steel shutter, 512px retro label decal, and optional desk caddy.
export const meta = {
  id: 'floppy_disk_stack',
  name: 'Retro Floppy Disk Stack',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactable_mechanism', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'tech', 'floppy', 'disk', 'office', 'desk', 'computer', '90s', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the hero floppy disk for stacking small desk props or figurines',
    slot_1: 'Front-right caddy corner pocket for a small pickup, stylus, or status marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_90s',
      options: ['classic_90s', 'cyber_neon', 'beige_archive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    diskCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasDeskCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shutterOpen: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 90s Desk Stack',
      values: { colorway: 'classic_90s', accentColor: '', diskCount: 5, hasDeskCaddy: true, shutterOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Loose 3-Disk Archive',
      values: { colorway: 'beige_archive', accentColor: '', diskCount: 3, hasDeskCaddy: false, shutterOpen: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Full 7-Disk Software Set',
      values: { colorway: 'classic_90s', accentColor: '', diskCount: 7, hasDeskCaddy: true, shutterOpen: 0.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cyber Neon Data Bank',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', diskCount: 5, hasDeskCaddy: true, shutterOpen: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Loose Cyber Stack',
      values: { colorway: 'cyber_neon', accentColor: '#FF9E2C', diskCount: 6, hasDeskCaddy: false, shutterOpen: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_crt_monitor',
    'mechanical_beige_keyboard',
    'cassette_tape_deck',
    'desktop_floppy_drive'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_90s', 'cyber_neon', 'beige_archive'], 'classic_90s');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const diskCount = clampInt(options.diskCount, 3, 7, 5);
  const hasDeskCaddy = options.hasDeskCaddy !== undefined ? Boolean(options.hasDeskCaddy) : true;
  const shutterOpen = clamp(options.shutterOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, diskCount, hasDeskCaddy, shutterOpen, nightMode, scale: scaleVal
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
    classic_90s: {
      shells: ['#2F6FD6', '#C93B4B', '#D99B26', '#3A414A'],
      caddy: '#D8D1C0',
      caddyTrim: '#525964',
      metal: '#C2CCD6',
      rubber: '#2B3038',
      paper: '#FFF7E8',
      platter: '#262328',
      led: '#3FB950',
      tab: '#FF6B4A'
    },
    cyber_neon: {
      shells: ['#29324F', '#C72C6C', '#1D7F91', '#222633'],
      caddy: '#2F3545',
      caddyTrim: '#4E5870',
      metal: '#B4C2D4',
      rubber: '#1A1E26',
      paper: '#EEF5FB',
      platter: '#1B1E29',
      led: '#00E5FF',
      tab: '#FF9E2C'
    },
    beige_archive: {
      shells: ['#455A75', '#8C7A5B', '#5A6E58', '#6B564A'],
      caddy: '#DFD6C3',
      caddyTrim: '#8A8273',
      metal: '#B8C0C8',
      rubber: '#3C3A36',
      paper: '#FAF3E3',
      platter: '#282524',
      led: '#FF9E2C',
      tab: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_90s;
  const ledHex = resolveHex(accentColor, pal.led);
  const tabHex = resolveHex(accentColor, pal.tab);

  const S = scaleVal;
  const diskW = 0.44 * S;
  const diskD = 0.46 * S;
  const diskH = 0.044 * S;
  const diskStepY = 0.039 * S;
  const cornerCut = 0.062 * S;
  const footH = 0.018 * S;
  const caddyW = 0.54 * S;
  const caddyD = 0.56 * S;
  const caddyH = 0.088 * S;
  const caddyWall = 0.036 * S;
  const caddyRecess = 0.052 * S;
  const stackBaseY = hasDeskCaddy ? (footH + caddyH - caddyRecess - 0.004 * S) : 0;
  const shutterW = 0.168 * S;
  const shutterD = 0.152 * S;
  const shutterH = 0.016 * S;
  const shutterSlideMax = 0.062 * S;
  const shutterRestX = -0.028 * S;
  const shutterZ = diskD * 0.5 - shutterD * 0.5 + 0.006 * S;

  const L = strictLayout({
    S, diskCount, hasDeskCaddy,
    diskW, diskD, diskH, diskStepY, cornerCut,
    footH, caddyW, caddyD, caddyH, caddyWall, caddyRecess, stackBaseY,
    shutterW, shutterD, shutterH, shutterSlideMax, shutterRestX, shutterZ
  });

  const shellMats = [0, 1, 2, 3].map((idx) =>
    makeMat(`mat_disk_shell_${idx}`, 'primary_surface', {
      color: pal.shells[idx],
      roughness: 0.46,
      metalness: 0.04,
      weathering: roleProfile.weatheringPreset
    })
  );
  const matCaddy = makeMat('mat_caddy_body', 'secondary_trim', {
    color: pal.caddy,
    roughness: 0.50,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matCaddyTrim = makeMat('mat_caddy_trim', 'secondary_trim', {
    color: pal.caddyTrim,
    roughness: 0.58,
    metalness: 0.06
  });
  const matMetal = makeMat('mat_shutter_steel', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_feet', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPaper = makeMat('mat_label_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.84,
    metalness: 0.0
  });
  const matPlatter = makeMat('mat_magnetic_platter', 'glass_clear', {
    color: pal.platter,
    roughness: 0.14,
    metalness: 0.42
  });
  const matTab = makeMat('mat_write_tab', 'cloth_accent', {
    color: tabHex,
    roughness: 0.42,
    metalness: 0.04
  });
  const matLed = makeMat('mat_disk_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_90s;
    const lHex = rHex(applied.accentColor, p.led);
    const tHex = rHex(applied.accentColor, p.tab);
    for (let i = 0; i < 4; i++) {
      const m = matByName[`mat_disk_shell_${i}`];
      if (m) m.color.set(p.shells[i]);
    }
    if (matByName.mat_caddy_body) matByName.mat_caddy_body.color.set(p.caddy);
    if (matByName.mat_caddy_trim) matByName.mat_caddy_trim.color.set(p.caddyTrim);
    if (matByName.mat_shutter_steel) matByName.mat_shutter_steel.color.set(p.metal);
    if (matByName.mat_rubber_feet) matByName.mat_rubber_feet.color.set(p.rubber);
    if (matByName.mat_label_paper) matByName.mat_label_paper.color.set(p.paper);
    if (matByName.mat_magnetic_platter) matByName.mat_magnetic_platter.color.set(p.platter);
    if (matByName.mat_write_tab) matByName.mat_write_tab.color.set(tHex);
    if (matByName.mat_disk_led) {
      matByName.mat_disk_led.color.set(lHex);
      setDayEmissive(matByName.mat_disk_led, lHex, 0.22);
      setNightEmissive(matByName.mat_disk_led, lHex, 1.45);
    }
  });

  if (L.hasDeskCaddy) {
    const caddyGeo = makeRecessedPanel(
      L.caddyW, L.caddyH, L.caddyD,
      L.caddyWall, L.caddyRecess, 0.012 * S,
      { upAxis: '+y' }
    );
    const caddyMesh = markNamedPart(makeMesh('desk_caddy_tray', caddyGeo, matCaddy));
    caddyMesh.position.set(0, L.footH + L.caddyH * 0.5, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const footGeo = makeRoundedBox(0.082 * S, L.footH + 0.006 * S, 0.082 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.caddyW * 0.5 - 0.058 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.caddyD * 0.5 - 0.058 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const backLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW * 0.84, 0.072 * S, 0.028 * S, 0.009 * S, 2, 2.4));
    const backLip = markNamedPart(makeMesh('caddy_rear_index_lip', backLipGeo, matCaddyTrim));
    backLip.position.set(0, L.footH + L.caddyH + 0.022 * S, -L.caddyD * 0.5 + 0.018 * S);
    animGroup.add(backLip);
    backLipGeo.dispose();

    const matRearDecal = makeCanvasDecal('mat_caddy_rear_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3038';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF7E8';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARCHIVE · 3.5" HD', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 64, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('caddy_rear_badge', backLip, matRearDecal, [L.caddyW * 0.56, 0.044 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const frontBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW * 0.72, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    const frontBezel = markNamedPart(makeMesh('caddy_front_bezel', frontBezelGeo, matCaddyTrim));
    frontBezel.position.set(0, L.footH + L.caddyH * 0.48, L.caddyD * 0.5 + 0.006 * S);
    animGroup.add(frontBezel);
    frontBezelGeo.dispose();

    const ledGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const ledBar = markNamedPart(makeMesh('caddy_status_led', ledGeo, matLed, false));
    ledBar.position.set(L.caddyW * 0.24, L.footH + L.caddyH * 0.48, L.caddyD * 0.5 + 0.015 * S);
    animGroup.add(ledBar);
    ledGeo.dispose();

    const matFrontBadge = makeCanvasDecal('mat_caddy_front_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#232830';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.fillRect(10, 10, 12, h - 20);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DATA BANK 1.44M', 32, h * 0.52, w - 44);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('caddy_front_badge', frontBezel, matFrontBadge, [L.caddyW * 0.44, 0.028 * S], {
      face: '+z',
      offsetUV: [-0.045 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.22 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const grip = makeMesh(`caddy_side_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matMetal);
      grip.position.set(sx * (L.caddyW * 0.5 + 0.006 * S), L.footH + L.caddyH * 0.56, 0);
      animGroup.add(grip);
    }
    gripGeo.dispose();
  }

  const hw = L.diskW * 0.5;
  const hd = L.diskD * 0.5;
  const diskOutline = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd - L.cornerCut],
    [hw - L.cornerCut, hd],
    [-hw, hd]
  ];
  const diskShellGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(diskOutline, L.diskH, 0.006 * S, {
      axis: 'y',
      cornerRadius: 0.014 * S,
      cornerSegments: 2,
      bevelSegments: 2
    })
  );
  const lowerShutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.diskH + 0.008 * S, 0.036 * S, 0.006 * S, 1, 2.5));
  const spineTabGeo = makeRoundedBox(0.034 * S, L.diskH * 0.58, 0.018 * S, 0.004 * S, 1, 2.4);
  const spineLabelGeo = makeRoundedBox(L.diskW * 0.58, L.diskH * 0.52, 0.012 * S, 0.003 * S, 1, 2.2);

  let topDiskGroup = null;
  let topDiskShell = null;

  for (let i = 0; i < L.diskCount; i++) {
    const isTop = i === L.diskCount - 1;
    const diskGroup = makeGroup(isTop ? 'hero_floppy_disk' : `floppy_disk_${i + 1}`);
    const yaw = isTop ? 0.035 : ((rand() - 0.5) * 0.14);
    const offX = isTop ? 0 : ((rand() - 0.5) * 0.018 * S);
    const offZ = isTop ? 0 : ((rand() - 0.5) * 0.018 * S);
    const yPos = L.stackBaseY + i * L.diskStepY;

    diskGroup.position.set(offX, yPos, offZ);
    diskGroup.rotation.y = yaw;
    animGroup.add(diskGroup);

    const matShell = shellMats[i % shellMats.length];
    const shellMesh = makeMesh(`disk_shell_${i + 1}`, diskShellGeo, matShell);
    shellMesh.position.set(0, L.diskH * 0.5, 0);
    if (isTop) markNamedPart(shellMesh);
    diskGroup.add(shellMesh);

    const rearTab = makeMesh(`disk_write_tab_${i + 1}`, spineTabGeo, matTab);
    rearTab.position.set(-hw + 0.048 * S, L.diskH * 0.5, -hd - 0.004 * S);
    diskGroup.add(rearTab);

    const spineStrip = makeMesh(`disk_rear_spine_${i + 1}`, spineLabelGeo, matPaper);
    spineStrip.position.set(0.02 * S, L.diskH * 0.5, -hd - 0.003 * S);
    diskGroup.add(spineStrip);

    if (!isTop) {
      const lowShut = makeMesh(`disk_shutter_lip_${i + 1}`, lowerShutterGeo, matMetal);
      lowShut.position.set(L.shutterRestX, L.diskH * 0.5, hd - 0.010 * S);
      diskGroup.add(lowShut);
    } else {
      topDiskGroup = diskGroup;
      topDiskShell = shellMesh;
    }
  }
  diskShellGeo.dispose();
  lowerShutterGeo.dispose();
  spineTabGeo.dispose();
  spineLabelGeo.dispose();

  const bayW = L.shutterW + L.shutterSlideMax + 0.024 * S;
  const bayFrameGeo = makeRoundedBox(bayW, 0.008 * S, L.shutterD + 0.012 * S, 0.003 * S, 1, 2.4);
  const bayFrame = markNamedPart(makeMesh('hero_shutter_bay', bayFrameGeo, matRubber));
  bayFrame.position.set(L.shutterRestX + L.shutterSlideMax * 0.5, L.diskH + 0.002 * S, L.shutterZ - 0.004 * S);
  topDiskGroup.add(bayFrame);
  bayFrameGeo.dispose();

  const platterGeo = makeRoundedBox(0.056 * S, 0.006 * S, L.shutterD * 0.72, 0.002 * S, 1, 2.2);
  const platterMesh = markNamedPart(makeMesh('hero_magnetic_platter', platterGeo, matPlatter));
  platterMesh.position.set(L.shutterRestX + 0.008 * S, L.diskH + 0.007 * S, L.shutterZ - 0.006 * S);
  topDiskGroup.add(platterMesh);
  platterGeo.dispose();

  const shutterPivot = markNamedPart(mountPivotAtLocal(
    'shutter_pivot',
    topDiskGroup,
    [L.shutterRestX, L.diskH + 0.011 * S, L.shutterZ],
    {
      role: 'shutter_slide',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['x'],
      slideAxis: [1, 0, 0],
      limitsMeters: { x: [0, L.shutterSlideMax] },
      defaultOpenRatio: shutterOpen
    }
  ));
  const shutterOffset = makeOffsetGroup(shutterPivot, 'shutter_slide_offset', [0, 0, 0], [shutterOpen * L.shutterSlideMax, 0, 0]);

  const shutterTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.shutterH, L.shutterD, 0.005 * S, 2, 2.4));
  const shutterTop = markNamedPart(makeMesh('hero_metal_shutter', shutterTopGeo, matMetal));
  shutterTop.position.set(0, 0, 0);
  shutterOffset.add(shutterTop);
  shutterTopGeo.dispose();

  const shutterFrontWrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.diskH + 0.008 * S, 0.020 * S, 0.004 * S, 1, 2.4));
  const shutterFrontWrap = makeMesh('hero_shutter_front_lip', shutterFrontWrapGeo, matMetal);
  shutterFrontWrap.position.set(0, -L.diskH * 0.5 - 0.004 * S, L.shutterD * 0.5 - 0.006 * S);
  shutterOffset.add(shutterFrontWrap);
  shutterFrontWrapGeo.dispose();

  const slotGeo = makeRoundedBox(0.044 * S, 0.006 * S, L.shutterD * 0.64, 0.002 * S, 1, 2.2);
  const shutterSlot = makeMesh('hero_shutter_window', slotGeo, matRubber);
  shutterSlot.position.set(-L.shutterW * 0.22, L.shutterH * 0.5 + 0.001 * S, -0.006 * S);
  shutterOffset.add(shutterSlot);
  slotGeo.dispose();

  const ribGeo = makeRoundedBox(0.010 * S, 0.005 * S, L.shutterD * 0.58, 0.002 * S, 1, 2.2);
  for (let r = 0; r < 3; r++) {
    const rib = makeMesh(`hero_shutter_rib_${r + 1}`, ribGeo, matCaddyTrim);
    rib.position.set(L.shutterW * 0.16 + r * 0.022 * S, L.shutterH * 0.5 + 0.001 * S, -0.004 * S);
    shutterOffset.add(rib);
  }
  ribGeo.dispose();

  const labelW = L.diskW * 0.72;
  const labelD = L.diskD * 0.50;
  const labelPlateGeo = makeRoundedBox(labelW, 0.008 * S, labelD, 0.003 * S, 1, 2.4);
  const labelPlate = markNamedPart(makeMesh('hero_label_plate', labelPlateGeo, matPaper));
  labelPlate.position.set(0, L.diskH + 0.004 * S, -L.diskD * 0.21);
  topDiskGroup.add(labelPlate);
  labelPlateGeo.dispose();

  const matDiskLabel = makeCanvasDecal('mat_hero_disk_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, 92);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(0, 92, w, 12);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY OS v1.0', 26, 48, w - 160);

    ctx2d.fillStyle = '#FFE082';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('1.44 MB', w - 24, 48, 128);

    ctx2d.strokeStyle = '#C9D2DC';
    ctx2d.lineWidth = 3;
    for (let row = 0; row < 4; row++) {
      const ly = 176 + row * 68;
      ctx2d.beginPath();
      ctx2d.moveTo(26, ly);
      ctx2d.lineTo(w - 26, ly);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SYSTEM BOOT DISK 01', 30, 152, w - 60);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('DO NOT ERASE · BACKUP', 30, 222, w - 60);
    ctx2d.fillStyle = '#4A5568';
    ctx2d.font = '26px monospace';
    ctx2d.fillText('HIGH DENSITY · 3.5" HD', 30, 290, w - 60);
    ctx2d.fillText('SECTOR 00-79 VERIFIED', 30, 358, w - 60);
  }, { width: 512, height: 420, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('hero_disk_label_decal', labelPlate, matDiskLabel, [labelW * 0.94, labelD * 0.92], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: topDiskGroup
  });

  const arrowGeo = makeBeveledExtrude(
    [[0, 0.022 * S], [-0.018 * S, -0.014 * S], [0.018 * S, -0.014 * S]],
    0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  );
  const insertArrow = makeMesh('hero_insert_arrow', arrowGeo, matCaddyTrim);
  insertArrow.position.set(-hw + 0.044 * S, L.diskH + 0.003 * S, hd - 0.056 * S);
  topDiskGroup.add(insertArrow);
  arrowGeo.dispose();

  const notchFrameGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.4);
  const wpHousing = makeMesh('hero_write_protect_housing', notchFrameGeo, matRubber);
  wpHousing.position.set(-hw + 0.034 * S, L.diskH + 0.003 * S, -hd + 0.036 * S);
  topDiskGroup.add(wpHousing);

  const hdHousing = makeMesh('hero_hd_hole_ring', notchFrameGeo, matMetal);
  hdHousing.position.set(hw - 0.034 * S, L.diskH + 0.003 * S, -hd + 0.036 * S);
  topDiskGroup.add(hdHousing);
  notchFrameGeo.dispose();

  const wpSliderGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.2);
  const wpSlider = makeMesh('hero_write_protect_slider', wpSliderGeo, matTab);
  wpSlider.position.set(-hw + 0.034 * S, L.diskH + 0.006 * S, -hd + 0.040 * S);
  topDiskGroup.add(wpSlider);
  wpSliderGeo.dispose();

  const sideRibGeo = makeRoundedBox(0.012 * S, L.diskH * 0.44, 0.024 * S, 0.003 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (let g = 0; g < 2; g++) {
      const gripRib = makeMesh(`hero_side_grip_${sx > 0 ? 'l' : 'r'}_${g + 1}`, sideRibGeo, matCaddyTrim);
      gripRib.position.set(sx * (hw + 0.003 * S), L.diskH * 0.5, -0.04 * S + g * 0.046 * S);
      topDiskGroup.add(gripRib);
    }
  }
  sideRibGeo.dispose();

  if (!L.hasDeskCaddy && topDiskShell) {
    const topLedGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    const topLed = markNamedPart(makeMesh('hero_data_led', topLedGeo, matLed, false));
    topLed.position.set(hw - 0.068 * S, L.diskH + 0.004 * S, hd - 0.088 * S);
    topDiskGroup.add(topLed);
    topLedGeo.dispose();
  }

  addSocket('top_stack', topDiskGroup, [0, L.diskH + 0.009 * S, -L.diskD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.caddyW * 0.34, L.stackBaseY + 0.02 * S, L.caddyD * 0.38], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_floppy_disk_stack',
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