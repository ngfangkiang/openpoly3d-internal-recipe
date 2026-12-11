// Asset: classified_intelligence_folder | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase + hinged lid_pivot | Pivot: bottom-center

export const meta = {
  id: 'classified_intelligence_folder',
  name: 'Classified Intelligence Folder',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'inspectable_evidence', 'openable_dossier', 'customizable_colorway'],
  sceneTags: ['detective', 'classified', 'folder', 'dossier', 'intelligence', 'evidence', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at dossier center for character grip or evidence tray placement',
    top_stack: 'Top cover surface anchor for stacking keys, magnifying glasses, or small clues'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'manila_top_secret',
      options: ['manila_top_secret', 'crimson_black_ops', 'slate_cyber_intel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    folderThickness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.5,
      step: 0.1
    },
    hasIntelAttachments: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.18,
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Manila Top Secret Dossier',
      values: {
        colorway: 'manila_top_secret',
        accentColor: '',
        folderThickness: 1.0,
        hasIntelAttachments: true,
        openAmount: 0.18,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Slim Sealed Brief',
      values: {
        colorway: 'manila_top_secret',
        accentColor: '',
        folderThickness: 0.7,
        hasIntelAttachments: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Black Ops Master File',
      values: {
        colorway: 'crimson_black_ops',
        accentColor: '',
        folderThickness: 1.5,
        hasIntelAttachments: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Encrypted Night Intel',
      values: {
        colorway: 'slate_cyber_intel',
        accentColor: '#00E5FF',
        folderThickness: 1.1,
        hasIntelAttachments: true,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Redacted Case File',
      values: {
        colorway: 'crimson_black_ops',
        accentColor: '#FF9E2C',
        folderThickness: 1.2,
        hasIntelAttachments: false,
        openAmount: 0.45,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'brass_magnifying_glass',
    'encrypted_micro_drive',
    'red_wax_seal_stamp',
    'detective_evidence_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['manila_top_secret', 'crimson_black_ops', 'slate_cyber_intel'],
    'manila_top_secret'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const folderThickness = clamp(options.folderThickness, 0.7, 1.5, 1.0);
  const hasIntelAttachments = options.hasIntelAttachments !== undefined ? Boolean(options.hasIntelAttachments) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.18);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    folderThickness,
    hasIntelAttachments,
    openAmount,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'slate_cyber_intel' ? 'epic' : 'rare'
  });

  const PALETTES = {
    manila_top_secret: {
      folder: '#D8BA82',
      spine: '#8C3B34',
      paper: '#F7F1E1',
      metal: '#D4A24C',
      steel: '#B8C4D0',
      dark: '#2F3540',
      seal: '#C93B4B',
      led: '#FF3B6B'
    },
    crimson_black_ops: {
      folder: '#6E262E',
      spine: '#2D292C',
      paper: '#F2EBD9',
      metal: '#D4A24C',
      steel: '#A6B2BF',
      dark: '#252932',
      seal: '#D9822B',
      led: '#FF9E2C'
    },
    slate_cyber_intel: {
      folder: '#3D4856',
      spine: '#222832',
      paper: '#EBF2F7',
      metal: '#9AA8B8',
      steel: '#C4D0DC',
      dark: '#1E242E',
      seal: '#2F6FD6',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.manila_top_secret;
  const ledHex = resolveHex(accentColor, pal.led);
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const folderW = 0.36 * S;
  const folderD = 0.44 * S;
  const backCoverH = 0.013 * S;
  const frontCoverH = 0.013 * S;
  const stackH = 0.030 * S * folderThickness;
  const spineH = backCoverH + stackH + frontCoverH + 0.006 * S;
  const spineD = 0.032 * S;
  const paperW = folderW - 0.036 * S;
  const paperD = folderD - 0.036 * S;
  const lidHingeY = backCoverH + stackH + 0.003 * S;
  const lidHingeZ = -folderD * 0.5;
  const rRivet = 0.0055 * S;
  const rSeal = 0.028 * S;
  const rWire = 0.0028 * S;

  const L = strictLayout({
    S,
    folderW,
    folderD,
    backCoverH,
    frontCoverH,
    stackH,
    spineH,
    spineD,
    paperW,
    paperD,
    lidHingeY,
    lidHingeZ,
    rRivet,
    rSeal,
    rWire,
    hasIntelAttachments: hasIntelAttachments ? 1 : 0
  });

  const matFolder = makeMat('mat_folder_cardstock', 'primary_surface', {
    color: pal.folder,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.32,
    weathering: roleProfile.weatheringPreset
  });
  const matSpine = makeMat('mat_folder_spine', 'cloth_accent', {
    color: pal.spine,
    roughness: 0.84,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.42
  });
  const matPaper = makeMat('mat_folder_paper', 'secondary_trim', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0
  });
  const matBrass = makeMat('mat_folder_brass', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_folder_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDarkTech = makeMat('mat_folder_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.42,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.25
  });
  const matSeal = makeMat('mat_folder_seal', 'organic_skin', {
    color: sealHex,
    roughness: 0.18,
    metalness: 0.06
  });
  const matPhoto = makeMat('mat_folder_photo_base', 'secondary_trim', {
    color: '#F5F7FA',
    roughness: 0.16,
    metalness: 0.04
  });
  const matTabRed = makeMat('mat_tab_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.72, metalness: 0.02 });
  const matTabAmber = makeMat('mat_tab_amber', 'cloth_accent', { color: '#E2A43B', roughness: 0.72, metalness: 0.02 });
  const matTabBlue = makeMat('mat_tab_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.72, metalness: 0.02 });
  const matLed = makeMat('mat_folder_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.manila_top_secret;
    const gLed = rHex(applied.accentColor, p.led);
    const gSeal = rHex(applied.accentColor, p.seal);
    if (matByName.mat_folder_cardstock) matByName.mat_folder_cardstock.color.set(p.folder);
    if (matByName.mat_folder_spine) matByName.mat_folder_spine.color.set(p.spine);
    if (matByName.mat_folder_paper) matByName.mat_folder_paper.color.set(p.paper);
    if (matByName.mat_folder_brass) matByName.mat_folder_brass.color.set(p.metal);
    if (matByName.mat_folder_steel) matByName.mat_folder_steel.color.set(p.steel);
    if (matByName.mat_folder_dark) matByName.mat_folder_dark.color.set(p.dark);
    if (matByName.mat_folder_seal) matByName.mat_folder_seal.color.set(gSeal);
    if (matByName.mat_folder_led) {
      matByName.mat_folder_led.color.set(gLed);
      setDayEmissive(matByName.mat_folder_led, gLed, 0.22);
      setNightEmissive(matByName.mat_folder_led, gLed, 1.45);
    }
  });

  // 1. Back cover, die-cut tab, and reinforced cloth spine
  const backCoverGeo = makeRoundedBox(L.folderW, L.backCoverH, L.folderD, 0.004 * S, 2, 2.4);
  const backCover = markNamedPart(makeMesh('folder_back_cover', backCoverGeo, matFolder));
  backCover.position.set(0, L.backCoverH * 0.5, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const tabGeo = makeBeveledExtrude(
    [[-0.068 * S, -0.010 * S], [0.068 * S, -0.010 * S], [0.056 * S, 0.022 * S], [-0.056 * S, 0.022 * S]],
    L.backCoverH * 0.92,
    0.0025 * S,
    { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  );
  const backTab = makeMesh('folder_back_tab', tabGeo, matFolder);
  backTab.position.set(-L.folderW * 0.24, L.backCoverH * 0.5, L.folderD * 0.5 + 0.004 * S);
  animGroup.add(backTab);

  const spineGeo = makeRoundedBox(L.folderW + 0.008 * S, L.spineH, L.spineD, 0.008 * S, 2, 2.2);
  const spineMesh = markNamedPart(makeMesh('folder_spine', spineGeo, matSpine));
  spineMesh.position.set(0, L.spineH * 0.5, -L.folderD * 0.5 - L.spineD * 0.22);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const spineClampGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.036 * S, L.spineH + 0.008 * S, L.spineD + 0.008 * S, 0.005 * S, 1, 2.8)
  );
  for (const [ci, cx] of [[1, -L.folderW * 0.34], [2, 0], [3, L.folderW * 0.34]]) {
    const clampMesh = makeMesh(`folder_spine_clamp_${ci}`, spineClampGeo, matBrass);
    clampMesh.position.set(cx, L.spineH * 0.5, -L.folderD * 0.5 - L.spineD * 0.22);
    animGroup.add(clampMesh);
  }
  spineClampGeo.dispose();

  const matSpineLabel = makeCanvasDecal('mat_spine_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INTEL // 04-X // EYES ONLY', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('folder_spine_label', spineMesh, matSpineLabel, [L.folderW * 0.46, L.spineH * 0.54], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Back brass corner protectors & rivets
  const cornerGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.038 * S, L.backCoverH + 0.006 * S, 0.038 * S, 0.004 * S, 1, 2.8)
  );
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const cMesh = makeMesh(`folder_back_corner_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matBrass);
    cMesh.position.set(sx * (L.folderW * 0.5 - 0.015 * S), L.backCoverH * 0.5, L.folderD * 0.5 - 0.015 * S);
    animGroup.add(cMesh);

    const rMesh = makeMesh(`folder_back_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
    rMesh.position.set(sx * (L.folderW * 0.5 - 0.018 * S), L.backCoverH + 0.003 * S, L.folderD * 0.5 - 0.018 * S);
    animGroup.add(rMesh);
  }

  // 3. Layered interior classified paper stack + redacted briefing decal
  const baseStackH = L.stackH * 0.62;
  const sheetH = L.stackH * 0.19;
  const stackBaseGeo = makeRoundedBox(L.paperW, baseStackH, L.paperD, 0.002 * S, 1, 2.8);
  const stackBase = markNamedPart(makeMesh('intel_paper_stack', stackBaseGeo, matPaper));
  stackBase.position.set(0, L.backCoverH + baseStackH * 0.5, 0.002 * S);
  animGroup.add(stackBase);
  stackBaseGeo.dispose();

  const sheetGeo = makeRoundedBox(L.paperW * 0.985, sheetH, L.paperD * 0.985, 0.0018 * S, 1, 2.8);
  const sheetMid = makeMesh('intel_paper_sheet_mid', sheetGeo, matPaper);
  sheetMid.position.set(0.003 * S, L.backCoverH + baseStackH + sheetH * 0.5, 0.004 * S);
  sheetMid.rotation.y = 0.028;
  animGroup.add(sheetMid);

  const topSheetY = L.backCoverH + baseStackH + sheetH + sheetH * 0.5;
  const sheetTop = markNamedPart(makeMesh('intel_paper_sheet_top', sheetGeo, matPaper));
  sheetTop.position.set(-0.002 * S, topSheetY, 0.002 * S);
  sheetTop.rotation.y = -0.014;
  animGroup.add(sheetTop);
  sheetGeo.dispose();

  const matBriefingDecal = makeCanvasDecal('mat_intel_briefing_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CASE FILE: 04-X // ARCHIVE', 38, 66, w - 76);

    ctx2d.fillStyle = '#B8323A';
    ctx2d.fillRect(38, 82, w - 76, 4);

    // Simulated typed lines + black redaction bars
    for (let i = 0; i < 6; i++) {
      const y = 116 + i * 32;
      ctx2d.fillStyle = '#4A515C';
      ctx2d.fillRect(38, y, w - 92, 9);
      if (i === 1 || i === 3 || i === 4) {
        ctx2d.fillStyle = '#181A1F';
        ctx2d.fillRect(110 + (i % 2) * 40, y - 4, 185, 17);
      }
    }

    // Tactical grid box
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(38, 326, 210, 134);
    for (let g = 1; g < 4; g++) {
      ctx2d.beginPath();
      ctx2d.moveTo(38 + g * 52, 326);
      ctx2d.lineTo(38 + g * 52, 460);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(142, 392, 32, 0, Math.PI * 2);
    ctx2d.stroke();

    // Redacted stamp
    ctx2d.save();
    ctx2d.translate(362, 396);
    ctx2d.rotate(-0.18);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(-92, -26, 184, 52);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REDACTED', 0, 2, 168);
    ctx2d.restore();
  }, { width: 512, height: 512, roughness: 0.85, metalness: 0.0 });

  mountSurfaceDecal('intel_briefing_page_decal', sheetTop, matBriefingDecal, [L.paperW * 0.90, L.paperD * 0.90], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Brass two-prong paper fastener at top of stack
  const fastenerBarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.115 * S, 0.005 * S, 0.016 * S, 0.002 * S, 1, 2.8)
  );
  const fastenerBar = makeMesh('intel_fastener_bar', fastenerBarGeo, matBrass);
  fastenerBar.position.set(0, topSheetY + sheetH * 0.5 + 0.003 * S, -L.paperD * 0.42);
  animGroup.add(fastenerBar);
  fastenerBarGeo.dispose();

  for (const sx of [-1, 1]) {
    const prongCap = makeMesh(`intel_fastener_cap_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    prongCap.position.set(sx * 0.044 * S, topSheetY + sheetH * 0.5 + 0.005 * S, -L.paperD * 0.42);
    animGroup.add(prongCap);
  }

  // 4. Optional Intel Attachments (structure knob: adds/removes real meshes)
  const topSurfaceY = topSheetY + sheetH * 0.5;
  if (hasIntelAttachments) {
    // Clipped reconnaissance polaroid photo
    const photoW = 0.115 * S;
    const photoD = 0.135 * S;
    const photoH = 0.004 * S;
    const photoGeo = makeRoundedBox(photoW, photoH, photoD, 0.0015 * S, 1, 2.8);
    const photoMesh = markNamedPart(makeMesh('intel_recon_photo', photoGeo, matPhoto));
    photoMesh.position.set(0.068 * S, topSurfaceY + photoH * 0.5 + 0.002 * S, -0.042 * S);
    photoMesh.rotation.y = 0.11;
    animGroup.add(photoMesh);
    photoGeo.dispose();

    const matPhotoDecal = makeCanvasDecal('mat_intel_photo_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#232B36';
      ctx2d.fillRect(16, 16, w - 32, h - 68);
      ctx2d.strokeStyle = '#58A6FF';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, (h - 52) * 0.5, 56, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#8FD3F4';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, (h - 52) * 0.5 - 12, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillRect(w * 0.5 - 30, (h - 52) * 0.5 + 14, 60, 28);
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('TARGET #09', w * 0.5, h - 22, w - 32);
    }, { width: 256, height: 256, roughness: 0.16, metalness: 0.04 });
    mountSurfaceDecal('intel_recon_photo_art', photoMesh, matPhotoDecal, [photoW * 0.92, photoD * 0.92], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    // Sculpted steel paperclip clamping the photo
    const clipPts = [
      [0.088 * S, topSurfaceY + photoH + 0.005 * S, -0.095 * S],
      [0.088 * S, topSurfaceY + photoH + 0.005 * S, -0.118 * S],
      [0.104 * S, topSurfaceY + photoH + 0.005 * S, -0.118 * S],
      [0.104 * S, topSurfaceY + photoH + 0.005 * S, -0.082 * S],
      [0.093 * S, topSurfaceY + photoH + 0.005 * S, -0.082 * S],
      [0.093 * S, topSurfaceY + photoH + 0.005 * S, -0.108 * S]
    ];
    const clipGeo = makeTaperedTube(clipPts, L.rWire, 14, 6, { profile: 'round' });
    animGroup.add(makeMesh('intel_paperclip', clipGeo, matSteel));
    clipGeo.dispose();

    // Encrypted clearance keycard + gold chip + emissive LED
    const cardW = 0.092 * S;
    const cardH = 0.006 * S;
    const cardD = 0.058 * S;
    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(cardW, cardH, cardD, 0.0025 * S, 1, 2.8));
    const cardMesh = markNamedPart(makeMesh('intel_clearance_keycard', cardGeo, matDarkTech));
    cardMesh.position.set(-0.072 * S, topSurfaceY + cardH * 0.5 + 0.002 * S, 0.086 * S);
    cardMesh.rotation.y = -0.14;
    animGroup.add(cardMesh);
    cardGeo.dispose();

    const chipGeo = makeRoundedBox(0.018 * S, 0.003 * S, 0.014 * S, 0.001 * S, 1, 2.8);
    const chipMesh = makeMesh('intel_keycard_chip', chipGeo, matBrass);
    chipMesh.position.set(-0.092 * S, topSurfaceY + cardH + 0.0025 * S, 0.083 * S);
    chipMesh.rotation.y = -0.14;
    animGroup.add(chipMesh);
    chipGeo.dispose();

    const cardLedGeo = makeRoundedBox(0.014 * S, 0.003 * S, 0.006 * S, 0.001 * S, 1, 2.6);
    const cardLed = makeMesh('intel_keycard_led', cardLedGeo, matLed, false);
    cardLed.position.set(-0.044 * S, topSurfaceY + cardH + 0.0025 * S, 0.090 * S);
    cardLed.rotation.y = -0.14;
    animGroup.add(cardLed);
    cardLedGeo.dispose();

    // Color-coded sticky index tabs protruding along +X edge (visible even when closed)
    const stickyGeo = makeRoundedBox(0.032 * S, 0.004 * S, 0.048 * S, 0.0015 * S, 1, 2.6);
    const tabSpecs = [
      ['intel_side_tab_1', -0.105 * S, matTabRed, L.backCoverH + baseStackH * 0.42],
      ['intel_side_tab_2', -0.025 * S, matTabAmber, L.backCoverH + baseStackH * 0.78],
      ['intel_side_tab_3', 0.055 * S, matTabBlue, topSheetY]
    ];
    for (const [tName, tz, tMat, ty] of tabSpecs) {
      const tMesh = makeMesh(tName, stickyGeo, tMat);
      tMesh.position.set(L.folderW * 0.5 + 0.006 * S, ty, tz);
      animGroup.add(tMesh);
    }
    stickyGeo.dispose();
  }

  // 5. Hinged front cover (Zeroed Rest Pose lid_pivot + offset group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const frontCoverGeo = makeRoundedBox(L.folderW, L.frontCoverH, L.folderD, 0.004 * S, 2, 2.4);
  const frontCover = markNamedPart(makeMesh('folder_front_cover', frontCoverGeo, matFolder));
  frontCover.position.set(0, L.frontCoverH * 0.5, L.folderD * 0.5);
  lidOffset.add(frontCover);
  frontCoverGeo.dispose();

  const frontTab = makeMesh('folder_front_tab', tabGeo, matFolder);
  frontTab.position.set(L.folderW * 0.22, L.frontCoverH * 0.5, L.folderD + 0.004 * S);
  lidOffset.add(frontTab);
  tabGeo.dispose();

  // Front brass corner protectors & rivets on lidOffset
  for (const sx of [-1, 1]) {
    const fcMesh = makeMesh(`folder_front_corner_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matBrass);
    fcMesh.position.set(sx * (L.folderW * 0.5 - 0.015 * S), L.frontCoverH * 0.5, L.folderD - 0.015 * S);
    lidOffset.add(fcMesh);

    const frMesh = makeMesh(`folder_front_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
    frMesh.position.set(sx * (L.folderW * 0.5 - 0.018 * S), L.frontCoverH + 0.003 * S, L.folderD - 0.018 * S);
    lidOffset.add(frMesh);
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front clasp plate + latch + localized biometric status LED
  const claspGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.068 * S, L.frontCoverH + 0.009 * S, 0.044 * S, 0.004 * S, 1, 2.8)
  );
  const claspPlate = markNamedPart(makeMesh('folder_clasp_plate', claspGeo, matDarkTech));
  claspPlate.position.set(0, L.frontCoverH * 0.5 + 0.001 * S, L.folderD - 0.012 * S);
  lidOffset.add(claspPlate);
  claspGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.036 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.6)
  );
  const claspLatch = makeMesh('folder_clasp_latch', latchGeo, matBrass);
  claspLatch.position.set(0, L.frontCoverH + 0.006 * S, L.folderD - 0.008 * S);
  lidOffset.add(claspLatch);
  latchGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.007 * S, 0.0015 * S, 1, 2.6);
  const statusLed = makeMesh('folder_biometric_led', statusLedGeo, matLed, false);
  statusLed.position.set(0, L.frontCoverH + 0.006 * S, L.folderD - 0.028 * S);
  lidOffset.add(statusLed);
  statusLedGeo.dispose();

  // Optional wax/lead security seal on cover when attachments enabled
  if (hasIntelAttachments) {
    const sealGeo = makeLatheProfile([
      [0, 0],
      [L.rSeal, 0],
      [L.rSeal * 0.96, 0.005 * S],
      [L.rSeal * 0.78, 0.008 * S],
      [L.rSeal * 0.72, 0.005 * S],
      [0, 0.005 * S]
    ], 16);
    const sealMesh = markNamedPart(makeMesh('folder_security_seal', sealGeo, matSeal));
    sealMesh.position.set(-L.folderW * 0.28, L.frontCoverH - 0.001 * S, L.folderD * 0.80);
    lidOffset.add(sealMesh);
    sealGeo.dispose();

    const ribbonGeo = makeRoundedBox(0.016 * S, 0.003 * S, 0.056 * S, 0.001 * S, 1, 2.6);
    const ribbonL = makeMesh('folder_seal_ribbon_l', ribbonGeo, matSpine);
    ribbonL.position.set(-L.folderW * 0.28 - 0.008 * S, L.frontCoverH + 0.0015 * S, L.folderD * 0.86);
    ribbonL.rotation.y = 0.22;
    lidOffset.add(ribbonL);

    const ribbonR = makeMesh('folder_seal_ribbon_r', ribbonGeo, matSpine);
    ribbonR.position.set(-L.folderW * 0.28 + 0.008 * S, L.frontCoverH + 0.0015 * S, L.folderD * 0.86);
    ribbonR.rotation.y = -0.22;
    lidOffset.add(ribbonR);
    ribbonGeo.dispose();
  }

  // High-resolution "TOP SECRET" cover stamp decal
  const matCoverDecal = makeCanvasDecal('mat_folder_cover_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);

    // Subtle dark border & header rules
    ctx2d.strokeStyle = 'rgba(34, 38, 46, 0.75)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Agency emblem circle
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 118, 44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 118, 28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(34, 38, 46, 0.85)';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INTEL', w * 0.5, 118, 72);

    // Bold angled crimson TOP SECRET stamp
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.52);
    ctx2d.rotate(-0.16);
    ctx2d.fillStyle = 'rgba(201, 59, 75, 0.14)';
    ctx2d.fillRect(-195, -52, 390, 104);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 9;
    ctx2d.strokeRect(-195, -52, 390, 104);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(-182, -40, 364, 80);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 52px monospace';
    ctx2d.fillText('TOP SECRET', 0, 2, 344);
    ctx2d.restore();

    // Footer file code lines
    ctx2d.fillStyle = 'rgba(34, 38, 46, 0.85)';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CLEARANCE: LEVEL 5 // NOFORN', w * 0.5, h - 98, w - 84);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('DOSSIER ID: 774-ALPHA', w * 0.5, h - 62, w - 84);
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('folder_cover_stamp_decal', frontCover, matCoverDecal, [L.folderW * 0.84, L.folderD * 0.82], {
    face: '+y',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 6. Sockets & Colliders
  addSocket('pickup_center', animGroup, [0, L.spineH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', lidOffset, [0, L.frontCoverH + 0.004 * S, L.folderD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_classified_folder',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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