// Asset: retro_cd_jewel_case | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_cd_jewel_case',
  name: 'Retro CD Jewel Case',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'collectible_media', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'cd_case', 'music', 'jewel_case', 'media', 'desk_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the disc tray cavity for placing compact discs, notes, or small pickups',
    top_stack: 'Top center of the hinged acrylic lid for stacking additional CD cases or desk items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'synth_wave',
      options: ['synth_wave', 'charcoal_studio', 'crystal_pop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasCompactDisc: {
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
      label: 'Synthwave Album Case',
      values: { colorway: 'synth_wave', accentColor: '', caseWidth: 0.36, hasCompactDisc: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Studio Case',
      values: { colorway: 'charcoal_studio', accentColor: '', caseWidth: 0.28, hasCompactDisc: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Open Crystal Collector Case',
      values: { colorway: 'crystal_pop', accentColor: '', caseWidth: 0.44, hasCompactDisc: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Holo Showcase',
      values: { colorway: 'synth_wave', accentColor: '#00E5FF', caseWidth: 0.38, hasCompactDisc: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Promo Case',
      values: { colorway: 'crystal_pop', accentColor: '#FF9E2C', caseWidth: 0.40, hasCompactDisc: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'portable_cd_player',
    'cassette_tape_case',
    'floppy_disk_box',
    'desktop_cd_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['synth_wave', 'charcoal_studio', 'crystal_pop'], 'synth_wave');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.28, 0.44, 0.36);
  const hasCompactDisc = options.hasCompactDisc !== undefined ? Boolean(options.hasCompactDisc) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasCompactDisc, openAmount, nightMode, scale: scaleVal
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
    synth_wave:      { tray: '#262938', spine: '#3D315B', acrylic: '#D8F0FF', disc: '#C4D6E8', paper: '#F4EDE4', metal: '#B8C4D0', glow: '#FF3B6B', coverA: '#1C1638', coverB: '#FF3B6B', coverC: '#00E5FF', title: 'NEON DRIVE' },
    charcoal_studio: { tray: '#2E333B', spine: '#444B56', acrylic: '#E4EEF5', disc: '#CBD5DF', paper: '#EFECE6', metal: '#A8B3BE', glow: '#FF9E2C', coverA: '#1E242B', coverB: '#E07A38', coverC: '#F2C94C', title: 'STUDIO 94' },
    crystal_pop:     { tray: '#E4EAF2', spine: '#2F6FD6', acrylic: '#EEF8FF', disc: '#D4E4F4', paper: '#FFF8EC', metal: '#C6D2DE', glow: '#00E5FF', coverA: '#1A4FA8', coverB: '#00D4FF', coverC: '#FFD166', title: 'HYPER POP' }
  };
  const pal = PALETTES[colorway] || PALETTES.synth_wave;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = caseW * 0.88;
  const footH = 0.005 * S;
  const baseH = 0.024 * S;
  const lidH = 0.014 * S;
  const wallBorder = 0.012 * S;
  const recessDepth = baseH * 0.66;
  const trayTopY = footH + baseH - recessDepth + 0.004 * S;
  const rDisc = Math.min(caseW, caseD) * 0.415;
  const rWell = rDisc + 0.009 * S;
  const rSpindle = rDisc * 0.145;
  const rPin = 0.0038 * S;
  const discThick = 0.0042 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;

  const L = strictLayout({
    S, caseW, caseD, footH, baseH, lidH, wallBorder, recessDepth,
    trayTopY, rDisc, rWell, rSpindle, rPin, discThick, lidHingeY, lidHingeZ,
    hasCompactDisc
  });

  const matTray = makeMat('mat_case_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.72, metalness: 0.04, microKind: 'panel_lines'
  });
  const matSpine = makeMat('mat_case_spine', 'secondary_trim', {
    color: pal.spine, roughness: 0.52, metalness: 0.06, microKind: 'panel_lines'
  });
  const matAcrylic = makeMat('mat_case_acrylic', 'glass_clear', {
    color: pal.acrylic, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matDisc = makeMat('mat_disc_surface', 'metal_hardware', {
    color: pal.disc, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
  });
  const matMetal = makeMat('mat_hub_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_booklet_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.01
  });
  const matGlow = makeMat('mat_status_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.synth_wave;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_tray) matByName.mat_case_tray.color.set(p.tray);
    if (matByName.mat_case_spine) matByName.mat_case_spine.color.set(p.spine);
    if (matByName.mat_case_acrylic) matByName.mat_case_acrylic.color.set(p.acrylic);
    if (matByName.mat_disc_surface) matByName.mat_disc_surface.color.set(p.disc);
    if (matByName.mat_hub_metal) matByName.mat_hub_metal.color.set(p.metal);
    if (matByName.mat_booklet_paper) matByName.mat_booklet_paper.color.set(p.paper);
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(gHex);
      setDayEmissive(matByName.mat_status_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_status_glow, gHex, 1.35);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallBorder, L.recessDepth, 0.004 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_bottom_shell', baseGeo, matTray));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.022 * S, L.footH + 0.003 * S, 0.022 * S, 0.003 * S, 1, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSpine);
      foot.position.set(sx * (L.caseW * 0.5 - 0.028 * S), L.footH * 0.5 + 0.001 * S, sz * (L.caseD * 0.5 - 0.028 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trayGeo = makeRoundedBox(L.caseW - L.wallBorder * 2.15, 0.004 * S, L.caseD - L.wallBorder * 2.15, 0.0015 * S, 1, smoothVal);
  const trayMesh = markNamedPart(makeMesh('case_disc_tray', trayGeo, matSpine));
  trayMesh.position.set(0, L.trayTopY - 0.002 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const wellRimGeo = makeLatheProfile([
    [L.rWell, 0],
    [L.rWell + 0.008 * S, 0],
    [L.rWell + 0.008 * S, 0.0065 * S],
    [L.rWell + 0.001 * S, 0.0065 * S],
    [L.rWell, 0.002 * S],
    [L.rWell, 0]
  ], 32);
  const wellRim = markNamedPart(makeMesh('case_disc_well_rim', wellRimGeo, matTray));
  wellRim.position.set(0, L.trayTopY - 0.001 * S, 0);
  animGroup.add(wellRim);
  wellRimGeo.dispose();

  const spindleBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.15, 0],
    [L.rSpindle * 1.05, 0.005 * S],
    [L.rSpindle * 0.85, 0.009 * S],
    [0, 0.009 * S]
  ], 18);
  const spindleBase = markNamedPart(makeMesh('case_spindle_base', spindleBaseGeo, matTray));
  spindleBase.position.set(0, L.trayTopY - 0.001 * S, 0);
  animGroup.add(spindleBase);
  spindleBaseGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0055 * S, 0.011 * S, 0.0085 * S, 0.0015 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const tooth = makeMesh(`case_spindle_tooth_${i + 1}`, toothGeo, matMetal);
    tooth.position.set(Math.cos(ang) * (L.rSpindle * 0.76), L.trayTopY + 0.0055 * S, Math.sin(ang) * (L.rSpindle * 0.76));
    tooth.rotation.y = -ang;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  const spineRibGeo = makeRoundedBox(0.012 * S, L.baseH * 0.76, 0.004 * S, 0.0012 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const rx = (-0.34 + i * 0.17) * L.caseW;
    const rib = makeMesh(`case_spine_rib_${i + 1}`, spineRibGeo, matSpine);
    rib.position.set(rx, L.footH + L.baseH * 0.5, -L.caseD * 0.5 - 0.0012 * S);
    animGroup.add(rib);
  }
  spineRibGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.0068 * S, 0.0068 * S, 0.028 * S, 12);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.036 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const kx = sx * (L.caseW * 0.5 - 0.036 * S);
    const knuckle = makeMesh(`case_hinge_knuckle_${side}`, knuckleGeo, matSpine);
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);

    const pin = makeMesh(`case_hinge_pin_${side}`, pinGeo, matMetal);
    pin.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.008 * S], [0.034 * S, 0.008 * S], [0.026 * S, -0.008 * S], [-0.026 * S, -0.008 * S]],
    0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const claspTab = markNamedPart(makeMesh('case_front_clasp_tab', claspGeo, matMetal));
  claspTab.position.set(0, L.footH + L.baseH * 0.56, L.caseD * 0.5 + 0.002 * S);
  animGroup.add(claspTab);
  claspGeo.dispose();

  const glowStripGeo = makeRoundedBox(0.044 * S, 0.0042 * S, 0.005 * S, 0.0012 * S, 1, 2.5);
  const glowStrip = markNamedPart(makeMesh('case_glow_strip', glowStripGeo, matGlow, false));
  glowStrip.position.set(0, L.footH + L.baseH * 0.56, L.caseD * 0.5 + 0.0065 * S);
  animGroup.add(glowStrip);
  glowStripGeo.dispose();

  const matSpineDecal = makeCanvasDecal('mat_case_spine_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.coverA;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.coverB;
    ctx2d.fillRect(0, 0, 26, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${pal.title}  ·  CD-01`, w * 0.53, h * 0.52, w - 48);
  }, { width: 256, height: 48, roughness: 0.42, metalness: 0.1 });
  mountSurfaceDecal('case_spine_decal', baseMesh, matSpineDecal, [L.caseW * 0.52, L.baseH * 0.62], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasCompactDisc) {
    const discY = L.trayTopY + 0.0022 * S;
    const discGeo = makeLatheProfile([
      [L.rSpindle * 1.06, 0],
      [L.rDisc - 0.002 * S, 0],
      [L.rDisc, L.discThick * 0.35],
      [L.rDisc, L.discThick * 0.75],
      [L.rDisc - 0.002 * S, L.discThick],
      [L.rSpindle * 1.06, L.discThick],
      [L.rSpindle * 1.06, 0]
    ], 36);
    const discMesh = markNamedPart(makeMesh('cd_disc_body', discGeo, matDisc));
    discMesh.position.set(0, discY, 0);
    animGroup.add(discMesh);
    discGeo.dispose();

    const clampRingGeo = new THREE.TorusGeometry(L.rSpindle * 1.48, 0.0018 * S, 8, 24);
    clampRingGeo.rotateX(Math.PI * 0.5);
    const clampRing = makeMesh('cd_mirror_ring', clampRingGeo, matMetal);
    clampRing.position.set(0, discY + L.discThick + 0.0005 * S, 0);
    animGroup.add(clampRing);
    clampRingGeo.dispose();

    const matDiscDecal = makeCanvasDecal('mat_cd_label_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.48;
      const grad = ctx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, pal.coverA);
      grad.addColorStop(0.55, pal.coverB);
      grad.addColorStop(1, pal.coverC);
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(pal.title, cx, cy - rad * 0.42, rad * 1.25);

      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillStyle = 'rgba(255,255,255,0.9)';
      ctx2d.fillText('STEREO · 74 MIN · HI-FI', cx, cy + rad * 0.54, rad * 1.25);

      ctx2d.fillStyle = '#C8D6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.28, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.tray;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.15, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.35 });

    mountSurfaceDecal('cd_label_decal', discMesh, matDiscDecal, [L.rDisc * 1.82, L.rDisc * 1.82], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0022 * S,
      parent: animGroup
    });
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallBorder * 0.85, L.lidH * 0.62, 0.0032 * S, { upAxis: '-y' });
  const lidFrame = markNamedPart(makeMesh('lid_acrylic_frame', lidFrameGeo, matAcrylic));
  lidFrame.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const hingeArmGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.026 * S, 0.0025 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`lid_hinge_arm_${sx > 0 ? 'l' : 'r'}`, hingeArmGeo, matSpine);
    arm.position.set(sx * (L.caseW * 0.5 - 0.036 * S), 0.002 * S, 0.010 * S);
    lidOffset.add(arm);
  }
  hingeArmGeo.dispose();

  const bookletW = L.caseW - L.wallBorder * 2.5;
  const bookletD = L.caseD - L.wallBorder * 2.5;
  const bookletGeo = makeRoundedBox(bookletW, 0.0034 * S, bookletD, 0.001 * S, 1, 2.4);
  const bookletMesh = markNamedPart(makeMesh('lid_booklet_card', bookletGeo, matPaper));
  bookletMesh.position.set(0, L.lidH * 0.42, L.caseD * 0.5);
  lidOffset.add(bookletMesh);
  bookletGeo.dispose();

  const tabGeo = makeRoundedBox(0.010 * S, 0.004 * S, 0.022 * S, 0.0015 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const tz of [0.26, 0.74]) {
      const tab = makeMesh(`lid_booklet_tab_${sx > 0 ? 'l' : 'r'}_${tz < 0.5 ? 'b' : 'f'}`, tabGeo, matSpine);
      tab.position.set(sx * (bookletW * 0.5 + 0.001 * S), L.lidH * 0.24, L.caseD * tz);
      lidOffset.add(tab);
    }
  }
  tabGeo.dispose();

  const frontLipGeo = makeRoundedBox(L.caseW * 0.28, 0.0055 * S, 0.008 * S, 0.0018 * S, 1, 2.6);
  const frontLip = markNamedPart(makeMesh('lid_front_lip', frontLipGeo, matSpine));
  frontLip.position.set(0, L.lidH * 0.28, L.caseD + 0.002 * S);
  lidOffset.add(frontLip);
  frontLipGeo.dispose();

  const claspAccentGeo = makeRoundedBox(0.032 * S, 0.0045 * S, 0.005 * S, 0.0012 * S, 1, 2.5);
  const claspAccent = makeMesh('lid_clasp_accent', claspAccentGeo, matMetal);
  claspAccent.position.set(0, L.lidH * 0.28, L.caseD + 0.0052 * S);
  lidOffset.add(claspAccent);
  claspAccentGeo.dispose();

  const holoBadgeGeo = makeRoundedBox(0.026 * S, 0.003 * S, 0.026 * S, 0.002 * S, 1, 2.5);
  const holoBadge = markNamedPart(makeMesh('lid_holo_badge', holoBadgeGeo, matGlow, false));
  holoBadge.position.set(bookletW * 0.38, L.lidH + 0.0008 * S, L.caseD * 0.22);
  lidOffset.add(holoBadge);
  holoBadgeGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_album_cover_decal', (ctx2d, w, h) => {
    const bg = ctx2d.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, pal.coverA);
    bg.addColorStop(0.65, pal.coverB);
    bg.addColorStop(1, '#12131F');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    const sunGrad = ctx2d.createLinearGradient(0, h * 0.22, 0, h * 0.62);
    sunGrad.addColorStop(0, '#FFF6E5');
    sunGrad.addColorStop(0.45, pal.coverC);
    sunGrad.addColorStop(1, pal.coverB);
    ctx2d.fillStyle = sunGrad;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.coverA;
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(w * 0.24, h * (0.48 + i * 0.042), w * 0.52, 6 + i * 2);
    }

    ctx2d.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      const gy = h * (0.66 + i * 0.055);
      ctx2d.beginPath();
      ctx2d.moveTo(20, gy);
      ctx2d.lineTo(w - 20, gy);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.16, w - 80);

    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillStyle = pal.coverC;
    ctx2d.fillText('COMPACT DISC DIGITAL AUDIO', w * 0.5, h * 0.88, w - 80);
  }, { width: 512, height: 512, roughness: 0.45, metalness: 0.08 });

  mountSurfaceDecal('lid_cover_decal', bookletMesh, matCoverDecal, [bookletW * 0.94, bookletD * 0.94], {
    face: '+y',
    surfaceOffset: 0.0022 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.002 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cd_case_body',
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