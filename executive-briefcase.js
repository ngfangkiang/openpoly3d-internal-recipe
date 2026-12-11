// Asset: executive_briefcase | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Openable attaché briefcase
// Features hollow base & lid shells, combination latches, handle arch, interior dossiers & tablet

export const meta = {
  id: 'executive_briefcase',
  name: 'Executive Briefcase',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['briefcase', 'attache', 'office', 'business', 'prop', 'luggage', 'case'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower briefcase compartment for documents, laptops, or key items',
    slot_1: 'Left interior organizer slot for folders or compact devices',
    top_stack: 'Top outer surface of closed briefcase lid for stacking notebooks or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_leather',
      options: ['espresso_leather', 'brushed_aluminum', 'midnight_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.60,
      step: 0.02
    },
    hasInteriorContents: {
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
      min: 0.8,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Leather Attaché',
      values: { colorway: 'espresso_leather', accentColor: '', caseWidth: 0.48, hasInteriorContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Aluminum Empty',
      values: { colorway: 'brushed_aluminum', accentColor: '', caseWidth: 0.40, hasInteriorContents: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Executive Open',
      values: { colorway: 'espresso_leather', accentColor: '#FF9E2C', caseWidth: 0.60, hasInteriorContents: true, openAmount: 0.7, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Tactical Armed',
      values: { colorway: 'midnight_tactical', accentColor: '#00E5FF', caseWidth: 0.50, hasInteriorContents: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Aluminum Courier',
      values: { colorway: 'brushed_aluminum', accentColor: '#3FB950', caseWidth: 0.54, hasInteriorContents: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_desk_phone',
    'compact_cassette_deck',
    'security_keycard_reader',
    'aluminum_equipment_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_leather', 'brushed_aluminum', 'midnight_tactical'], 'espresso_leather');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.40, 0.60, 0.48);
  const hasInteriorContents = options.hasInteriorContents !== undefined ? Boolean(options.hasInteriorContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasInteriorContents, openAmount, nightMode, scale: scaleVal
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
    espresso_leather: {
      shell: '#5E3A24', shellRough: 0.70, shellMetal: 0.03, shellHdrMetal: 0.06, shellMicro: 'leather',
      trim: '#3E2516', hardware: '#D4A24C', liner: '#7A2832', led: '#FF9E2C'
    },
    brushed_aluminum: {
      shell: '#B6C2CE', shellRough: 0.30, shellMetal: 0.56, shellHdrMetal: 0.88, shellMicro: 'metal',
      trim: '#46505C', hardware: '#D8E2EC', liner: '#2E3A4A', led: '#00E5FF'
    },
    midnight_tactical: {
      shell: '#2F3642', shellRough: 0.66, shellMetal: 0.08, shellHdrMetal: 0.16, shellMicro: 'carbon_weave',
      trim: '#1E232B', hardware: '#7C8798', liner: '#364454', led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_leather;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = 0.36 * S;
  const footH = 0.014 * S;
  const baseH = 0.082 * S;
  const lidH = 0.056 * S;
  const wallT = 0.022 * S;
  const rimH = 0.010 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const handleHalfW = 0.072 * S;
  const handleProj = 0.064 * S;
  const latchX = caseW * 0.28;
  const hingeX = caseW * 0.30;
  const rHinge = 0.0085 * S;
  const rRivet = 0.0045 * S;
  const rDial = 0.0055 * S;
  const rPen = 0.0055 * S;
  const innerW = caseW - wallT * 2 - 0.012 * S;
  const innerD = caseD - wallT * 2 - 0.012 * S;
  const floorInnerY = footH + baseH * 0.22;

  const L = strictLayout({
    S, caseW, caseD, footH, baseH, lidH, wallT, rimH,
    lidHingeY, lidHingeZ, handleHalfW, handleProj, latchX, hingeX,
    rHinge, rRivet, rDial, rPen, innerW, innerD, floorInnerY
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell,
    roughness: pal.shellRough,
    metalness: pal.shellMetal,
    hdrMetalness: pal.shellHdrMetal,
    microTexture: true,
    microKind: pal.shellMicro,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matHardware = makeMat('mat_case_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: '#262A30',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLiner = makeMat('mat_case_liner', 'cloth_accent', {
    color: pal.liner,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth'
  });
  const matPaper = makeMat('mat_case_paper', 'primary_surface', {
    color: '#F2E7D3',
    roughness: 0.84,
    metalness: 0.0
  });
  const matFolder = makeMat('mat_case_folder', 'cloth_accent', {
    color: '#C79B5E',
    roughness: 0.78,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_case_glass', 'glass_clear', {
    color: '#1D2733',
    roughness: 0.12,
    metalness: 0.22
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_leather;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) {
      matByName.mat_case_shell.color.set(p.shell);
      setBasePbr(matByName.mat_case_shell, {
        roughness: p.shellRough,
        metalness: p.shellMetal,
        hdrMetalness: p.shellHdrMetal
      });
    }
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_case_hardware) matByName.mat_case_hardware.color.set(p.hardware);
    if (matByName.mat_case_liner) matByName.mat_case_liner.color.set(p.liner);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(gHex);
      setDayEmissive(matByName.mat_case_led, gHex, 0.16);
      setNightEmissive(matByName.mat_case_led, gHex, 1.35);
    }
  });

  // --- Lower Briefcase Shell (Hollow Upward Cavity) ---
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.baseH * 0.78, 0.010 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('briefcase_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseRimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.caseW + 0.008 * S, L.rimH, L.caseD + 0.008 * S, L.wallT * 0.65, L.rimH * 0.85, 0.003 * S, { upAxis: '+y' }));
  const baseRim = makeMesh('briefcase_base_rim', baseRimGeo, matHardware);
  baseRim.position.set(0, L.lidHingeY - L.rimH * 0.5, 0);
  animGroup.add(baseRim);
  baseRimGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW, 0.008 * S, L.innerD, 0.003 * S, 1, 2.4);
  const baseLiner = markNamedPart(makeMesh('briefcase_base_liner', linerGeo, matLiner));
  baseLiner.position.set(0, L.floorInnerY + 0.004 * S, 0);
  animGroup.add(baseLiner);
  linerGeo.dispose();

  // --- Rubber Feet & Bottom Corner Guards ---
  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.004 * S, 0.036 * S, 0.006 * S, 1, 2.4);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caseW * 0.5 - 0.042 * S), L.footH * 0.5 + 0.002 * S, sz * (L.caseD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const corner = makeMesh(`case_base_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matHardware);
      corner.position.set(sx * (L.caseW * 0.5 - 0.012 * S), L.footH + 0.014 * S, sz * (L.caseD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`case_base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(sx * (L.caseW * 0.5 - 0.010 * S), L.footH + 0.016 * S, sz * (L.caseD * 0.5 + 0.005 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();

  // --- Front Carry Handle Assembly (+Z) ---
  const handleY = L.footH + L.baseH * 0.54;
  const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const dRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const mount = makeMesh(`handle_mount_${sx > 0 ? 'l' : 'r'}`, mountGeo, matHardware);
    mount.position.set(sx * L.handleHalfW, handleY, L.caseD * 0.5 + 0.002 * S);
    animGroup.add(mount);

    const ring = makeMesh(`handle_dring_${sx > 0 ? 'l' : 'r'}`, dRingGeo, matHardware);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(sx * L.handleHalfW, handleY, L.caseD * 0.5 + 0.014 * S);
    animGroup.add(ring);
  }
  mountGeo.dispose();
  dRingGeo.dispose();

  const handlePts = [
    [-L.handleHalfW, 0, -0.004 * S],
    [-L.handleHalfW * 0.94, 0, L.handleProj * 0.72],
    [0, 0, L.handleProj],
    [L.handleHalfW * 0.94, 0, L.handleProj * 0.72],
    [L.handleHalfW, 0, -0.004 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.0085 * S, 0.0105 * S, 0.0125 * S, 0.0105 * S, 0.0085 * S], 18, 10, {
    profile: 'strap',
    aspect: 0.68,
    normalHint: [0, 1, 0]
  });
  const handleMesh = markNamedPart(makeMesh('briefcase_handle', handleGeo, matTrim));
  handleMesh.position.set(0, handleY, L.caseD * 0.5 + 0.008 * S);
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripWrapGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.026 * S, 0.008 * S, 1, 2.4);
  const gripWrap = makeMesh('briefcase_handle_grip', gripWrapGeo, matShell);
  gripWrap.position.set(0, handleY, L.caseD * 0.5 + L.handleProj + 0.007 * S);
  animGroup.add(gripWrap);
  gripWrapGeo.dispose();

  // --- Front Twin Combination Latches (+Z Lower Housings & Dials) ---
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const dialGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, 0.008 * S, 8);
  const releaseBtnGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const latchBase = markNamedPart(makeMesh(`latch_base_${tag}`, latchBaseGeo, matHardware));
    latchBase.position.set(sx * L.latchX, L.lidHingeY - 0.018 * S, L.caseD * 0.5 + 0.007 * S);
    animGroup.add(latchBase);

    for (let d = -1; d <= 1; d++) {
      const dial = makeMesh(`latch_dial_${tag}_${d + 2}`, dialGeo, matRubber);
      dial.rotation.z = Math.PI * 0.5;
      dial.position.set(sx * L.latchX + d * 0.012 * S, L.lidHingeY - 0.020 * S, L.caseD * 0.5 + 0.015 * S);
      animGroup.add(dial);
    }

    const releaseBtn = makeMesh(`latch_release_${tag}`, releaseBtnGeo, matTrim);
    releaseBtn.position.set(sx * (L.latchX - 0.032 * S), L.lidHingeY - 0.016 * S, L.caseD * 0.5 + 0.011 * S);
    animGroup.add(releaseBtn);
  }
  latchBaseGeo.dispose();
  dialGeo.dispose();
  releaseBtnGeo.dispose();

  // --- Center Biometric / Lock Status Indicator (+Z Focal Affordance) ---
  const statusBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const statusBezel = makeMesh('lock_status_bezel', statusBezelGeo, matHardware);
  statusBezel.position.set(0, L.lidHingeY - 0.014 * S, L.caseD * 0.5 + 0.006 * S);
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
  const statusLed = markNamedPart(makeMesh('lock_status_led', ledGeo, matLed, false));
  statusLed.scale.set(1.5, 0.75, 0.8);
  statusLed.position.set(0, L.lidHingeY - 0.014 * S, L.caseD * 0.5 + 0.012 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // --- Rear Hinges (-Z Back-3/4 Polish) ---
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rHinge, -0.022 * S],
    [L.rHinge, 0.022 * S],
    [0, 0.022 * S]
  ], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const barrel = makeMesh(`rear_hinge_barrel_${tag}`, hingeBarrelGeo, matHardware);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * L.hingeX, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);

    const leafBot = makeMesh(`rear_hinge_leaf_bot_${tag}`, hingeLeafGeo, matHardware);
    leafBot.position.set(sx * L.hingeX, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.002 * S);
    animGroup.add(leafBot);
  }
  hingeBarrelGeo.dispose();

  // --- Interior Contents (Folders, Printed Dossier, Executive Tablet & Fountain Pen) ---
  if (hasInteriorContents) {
    const folderW = L.innerW * 0.46;
    const folderD = L.innerD * 0.82;
    const folderH = 0.012 * S;
    const folderGeo = makeRoundedBox(folderW, folderH, folderD, 0.003 * S, 1, 2.4);

    const folder1 = markNamedPart(makeMesh('interior_folder_bot', folderGeo, matFolder));
    folder1.position.set(-L.innerW * 0.24, L.floorInnerY + 0.014 * S, 0.004 * S);
    folder1.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(folder1);

    const folder2 = makeMesh('interior_folder_top', folderGeo, matPaper);
    folder2.position.set(-L.innerW * 0.23, L.floorInnerY + 0.027 * S, -0.004 * S);
    folder2.rotation.y = (rand() - 0.5) * 0.07;
    animGroup.add(folder2);
    folderGeo.dispose();

    const matDossierDecal = makeCanvasDecal('mat_dossier_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7EFE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(18, 22, w - 36, 44);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CONFIDENTIAL', w * 0.5, 52, w - 52);
      ctx2d.fillStyle = '#3E4652';
      for (let i = 0; i < 6; i++) {
        ctx2d.fillRect(24, 92 + i * 24, w - 48 - (i % 2) * 36, 8);
      }
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });
    mountSurfaceDecal('interior_dossier_sheet', folder2, matDossierDecal, [folderW * 0.84, folderD * 0.84], {
      face: '+y',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const tabW = L.innerW * 0.42;
    const tabD = L.innerD * 0.72;
    const tabH = 0.014 * S;
    const tabletBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabW, tabH, tabD, 0.004 * S, 1, 2.6));
    const tabletBody = markNamedPart(makeMesh('interior_tablet_body', tabletBodyGeo, matRubber));
    tabletBody.position.set(L.innerW * 0.24, L.floorInnerY + 0.015 * S, -0.012 * S);
    animGroup.add(tabletBody);
    tabletBodyGeo.dispose();

    const tabletScreenGeo = makeRoundedBox(tabW * 0.88, 0.004 * S, tabD * 0.84, 0.002 * S, 1, 2.2);
    const tabletScreen = makeMesh('interior_tablet_screen', tabletScreenGeo, matGlass);
    tabletScreen.position.set(L.innerW * 0.24, L.floorInnerY + 0.022 * S, -0.012 * S);
    animGroup.add(tabletScreen);
    tabletScreenGeo.dispose();

    const penGeo = makeLatheProfile([
      [0, -0.068 * S],
      [L.rPen * 0.85, -0.064 * S],
      [L.rPen, 0.040 * S],
      [L.rPen * 0.35, 0.062 * S],
      [0, 0.068 * S]
    ], 10);
    const pen = makeMesh('interior_fountain_pen', penGeo, matHardware);
    pen.rotation.z = Math.PI * 0.5;
    pen.rotation.y = 0.14;
    pen.position.set(L.innerW * 0.22, L.floorInnerY + 0.014 * S, L.innerD * 0.36);
    animGroup.add(pen);
    penGeo.dispose();
  }

  // --- Hinged Upper Lid Pivot (Zeroed Rest Pose + Preview Offset Sink) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH * 0.72, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('briefcase_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.caseW + 0.008 * S, L.rimH, L.caseD + 0.008 * S, L.wallT * 0.65, L.rimH * 0.85, 0.003 * S, { upAxis: '-y' }));
  const lidRim = makeMesh('briefcase_lid_rim', lidRimGeo, matHardware);
  lidRim.position.set(0, L.rimH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Lid Interior Document Pocket Flap
  const pocketGeo = makeRoundedBox(L.innerW * 0.92, 0.008 * S, L.innerD * 0.68, 0.003 * S, 1, 2.4);
  const lidPocket = makeMesh('briefcase_lid_pocket', pocketGeo, matLiner);
  lidPocket.position.set(0, L.lidH * 0.74, L.caseD * 0.44);
  lidOffset.add(lidPocket);
  pocketGeo.dispose();

  // Lid Top Structural Ribs, Corner Guards & Upper Latch Hasps
  const ribGeo = makeRoundedBox(0.026 * S, 0.008 * S, L.caseD - 0.024 * S, 0.003 * S, 1, 2.4);
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rib = makeMesh(`lid_trim_rib_${tag}`, ribGeo, matTrim);
    rib.position.set(sx * L.latchX, L.lidH + 0.002 * S, L.caseD * 0.5);
    lidOffset.add(rib);

    const hasp = makeMesh(`latch_hasp_${tag}`, haspGeo, matHardware);
    hasp.position.set(sx * L.latchX, 0.004 * S, L.caseD + 0.012 * S);
    lidOffset.add(hasp);

    const leafTop = makeMesh(`rear_hinge_leaf_top_${tag}`, hingeLeafGeo, matHardware);
    leafTop.position.set(sx * L.hingeX, 0.014 * S, -0.002 * S);
    lidOffset.add(leafTop);

    for (const sz of [-1, 1]) {
      const topCorner = makeMesh(`case_lid_corner_${tag}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matHardware);
      topCorner.position.set(sx * (L.caseW * 0.5 - 0.012 * S), L.lidH - 0.014 * S, L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.012 * S));
      lidOffset.add(topCorner);

      const topRivet = makeMesh(`case_lid_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      topRivet.position.set(sx * (L.caseW * 0.5 - 0.010 * S), L.lidH + 0.004 * S, L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.010 * S));
      lidOffset.add(topRivet);
    }
  }
  ribGeo.dispose();
  haspGeo.dispose();
  hingeLeafGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Top Monogram Emblem Plate Decal (Top-Down Hero Polish)
  const matBrandDecal = makeCanvasDecal('mat_case_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C574';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATTACHE 01', w * 0.5, h * 0.62, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('briefcase_lid_emblem', lidMesh, matBrandDecal, [0.11 * S, 0.042 * S], {
    face: '+y',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.floorInnerY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.floorInnerY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.005 * S, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_briefcase_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_briefcase_lid',
    type: 'box',
    parentNode: lidOffset,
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