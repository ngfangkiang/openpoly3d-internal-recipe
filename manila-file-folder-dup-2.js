// Asset: manila_file_folder | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stylized detective manila dossier with hinged cover, protruding index tab,
// redacted inner sheets, brass fastener, optional evidence photo/paperclip/binder clip/sticky note, and UV night tag.

export const meta = {
  id: 'manila_file_folder',
  name: 'Manila File Folder',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'openable_container', 'inspectable_clue', 'customizable_colorway'],
  sceneTags: ['folder', 'manila', 'dossier', 'file', 'detective', 'office', 'evidence', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or holding the manila file folder',
    interior_socket: 'Center of inner dossier pages for placing small clue cards or keys',
    top_stack: 'Top center of the hinged front cover for stacking pens, badges, or notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_manila',
      options: ['classic_manila', 'kraft_archive', 'bureau_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    folderWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.48,
      step: 0.02
    },
    hasEvidenceKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      min: 0.8,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Case Dossier',
      values: { colorway: 'classic_manila', accentColor: '', folderWidth: 0.38, hasEvidenceKit: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Kraft Folder',
      values: { colorway: 'kraft_archive', accentColor: '', folderWidth: 0.32, hasEvidenceKit: false, openAmount: 0.0, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Open Evidence File',
      values: { colorway: 'classic_manila', accentColor: '', folderWidth: 0.48, hasEvidenceKit: true, openAmount: 0.65, nightMode: false, scale: 1.32 }
    },
    night_or_state: {
      label: 'UV Forensic Bureau File',
      values: { colorway: 'bureau_slate', accentColor: '#00E5FF', folderWidth: 0.40, hasEvidenceKit: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Archive File',
      values: { colorway: 'kraft_archive', accentColor: '#FF9E2C', folderWidth: 0.44, hasEvidenceKit: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'detective_magnifying_glass',
    'redacted_evidence_board',
    'brass_desk_stamp_kit',
    'polaroid_clue_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_manila', 'kraft_archive', 'bureau_slate'], 'classic_manila');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const folderWidth = clamp(options.folderWidth, 0.32, 0.48, 0.38);
  const hasEvidenceKit = options.hasEvidenceKit !== undefined ? Boolean(options.hasEvidenceKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, folderWidth, hasEvidenceKit, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    classic_manila: { folder: '#E5C687', spine: '#D2AE6D', paper: '#F7F3E8', tabTrim: '#C93B4B', brass: '#D4A24C', steel: '#B8C4D0', clip: '#343B44', note: '#FFE066', uv: '#00E5FF' },
    kraft_archive:  { folder: '#B88A58', spine: '#9A6F42', paper: '#EFE6D5', tabTrim: '#3B8C5A', brass: '#C9963E', steel: '#A6B2BE', clip: '#3E332B', note: '#FF9E2C', uv: '#FF9E2C' },
    bureau_slate:   { folder: '#6D7A89', spine: '#525E6B', paper: '#F2F5F8', tabTrim: '#2F6FD6', brass: '#C2CDD8', steel: '#C8D3DE', clip: '#252B33', note: '#7CE8FF', uv: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_manila;
  const uvHex = resolveHex(accentColor, pal.uv);

  const S = scaleVal;
  const folderW = folderWidth * S;
  const folderD = folderW * 0.74;
  const coverT = 0.012 * S;
  const tabW = folderW * 0.36;
  const tabD = 0.036 * S;
  const tabX = -folderW * 0.24;
  const stackW = folderW - 0.044 * S;
  const stackD = folderD - 0.042 * S;
  const stackH = 0.014 * S;
  const sheetH = 0.005 * S;
  const lidHingeY = coverT + stackH + sheetH * 2 + 0.012 * S;
  const lidHingeZ = -folderD * 0.5;
  const spineH = lidHingeY + coverT;
  const rSpine = 0.014 * S;
  const rStud = 0.0042 * S;
  const rWire = 0.0028 * S;

  const L = strictLayout({
    S, folderW, folderD, coverT, tabW, tabD, tabX,
    stackW, stackD, stackH, sheetH, lidHingeY, lidHingeZ, spineH,
    rSpine, rStud, rWire
  });

  const matFolder = makeMat('mat_folder_cardstock', 'primary_surface', {
    color: pal.folder, roughness: 0.84, metalness: 0.0, microKind: 'cloth', weathering: roleProfile.weatheringPreset
  });
  const matSpine = makeMat('mat_folder_spine', 'primary_surface', {
    color: pal.spine, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
  });
  const matPaper = makeMat('mat_dossier_paper', 'secondary_trim', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matTabTrim = makeMat('mat_tab_trim', 'cloth_accent', {
    color: pal.tabTrim, roughness: 0.44, metalness: 0.04
  });
  const matBrass = makeMat('mat_folder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_folder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matClip = makeMat('mat_binder_clip', 'metal_hardware', {
    color: pal.clip, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
  });
  const matNote = makeMat('mat_sticky_note', 'cloth_accent', {
    color: pal.note, roughness: 0.78, metalness: 0.0
  });
  const matPhotoFrame = makeMat('mat_photo_frame', 'secondary_trim', {
    color: '#FAF8F2', roughness: 0.16, metalness: 0.04
  });
  const matUvTag = makeMat('mat_uv_evidence_tag', 'emissive_core', {
    color: uvHex, roughness: 0.16, metalness: 0.08,
    emissive: uvHex, emissiveIntensity: nightMode ? 1.35 : 0.10,
    dayEmissive: uvHex, dayEmissiveIntensity: 0.10,
    nightEmissive: uvHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_manila;
    const uHex = rHex(applied.accentColor, p.uv);
    if (matByName.mat_folder_cardstock) matByName.mat_folder_cardstock.color.set(p.folder);
    if (matByName.mat_folder_spine) matByName.mat_folder_spine.color.set(p.spine);
    if (matByName.mat_dossier_paper) matByName.mat_dossier_paper.color.set(p.paper);
    if (matByName.mat_tab_trim) matByName.mat_tab_trim.color.set(p.tabTrim);
    if (matByName.mat_folder_brass) matByName.mat_folder_brass.color.set(p.brass);
    if (matByName.mat_folder_steel) matByName.mat_folder_steel.color.set(p.steel);
    if (matByName.mat_binder_clip) matByName.mat_binder_clip.color.set(p.clip);
    if (matByName.mat_sticky_note) matByName.mat_sticky_note.color.set(p.note);
    if (matByName.mat_uv_evidence_tag) {
      matByName.mat_uv_evidence_tag.color.set(uHex);
      setDayEmissive(matByName.mat_uv_evidence_tag, uHex, 0.10);
      setNightEmissive(matByName.mat_uv_evidence_tag, uHex, 1.35);
    }
  });

  const backCoverGeo = makeRoundedBox(L.folderW, L.coverT, L.folderD, 0.004 * S, 2, 2.4);
  const backCover = markNamedPart(makeMesh('folder_back_cover', backCoverGeo, matFolder));
  backCover.position.set(0, L.coverT * 0.5, 0);
  animGroup.add(backCover);
  backCoverGeo.dispose();

  const tabGeo = makeRoundedBox(L.tabW, L.coverT, L.tabD, 0.004 * S, 2, 2.3);
  const indexTab = markNamedPart(makeMesh('folder_index_tab', tabGeo, matFolder));
  indexTab.position.set(L.tabX, L.coverT * 0.5, L.folderD * 0.5 + L.tabD * 0.5);
  animGroup.add(indexTab);
  tabGeo.dispose();

  const tabCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tabW * 0.96, 0.005 * S, 0.020 * S, 0.0018 * S, 1, 2.6));
  const tabCollar = makeMesh('folder_tab_collar', tabCollarGeo, matTabTrim);
  tabCollar.position.set(L.tabX, L.coverT + 0.0025 * S, L.folderD * 0.5 + 0.001 * S);
  animGroup.add(tabCollar);
  tabCollarGeo.dispose();

  const matTabDecal = makeCanvasDecal('mat_tab_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#4A3B28';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CASE #407', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.72, metalness: 0.0 });
  mountSurfaceDecal('folder_tab_label_decal', indexTab, matTabDecal, [L.tabW * 0.84, L.tabD * 0.68], {
    face: '+y',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const spineGeo = makeRoundedBox(L.folderW + 0.004 * S, L.spineH, L.rSpine * 2, 0.006 * S, 2, 2.2);
  const spineMesh = markNamedPart(makeMesh('folder_spine', spineGeo, matSpine));
  spineMesh.position.set(0, L.spineH * 0.5, L.lidHingeZ - L.rSpine * 0.55);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ribGeo = makeRoundedBox(0.012 * S, L.spineH * 0.76, 0.008 * S, 0.003 * S, 1, 2.5);
  for (const [ri, rx] of [[1, -L.folderW * 0.34], [2, 0], [3, L.folderW * 0.34]]) {
    const rib = makeMesh(`folder_spine_rib_${ri}`, ribGeo, matTabTrim);
    rib.position.set(rx, L.spineH * 0.5, L.lidHingeZ - L.rSpine * 1.45);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.folderW * 0.24, L.spineH * 0.52, 0.008 * S, 0.002 * S, 1, 2.8));
  const spinePlate = makeMesh('folder_spine_plate', spinePlateGeo, matBrass);
  spinePlate.position.set(0, L.spineH * 0.5, L.lidHingeZ - L.rSpine * 1.50);
  animGroup.add(spinePlate);
  spinePlateGeo.dispose();

  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const stud = makeMesh(`folder_spine_rivet_${side}`, studGeo, matBrass);
    stud.position.set(sx * L.folderW * 0.095, L.spineH * 0.5, L.lidHingeZ - L.rSpine * 1.66);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const stackGeo = makeRoundedBox(L.stackW, L.stackH, L.stackD, 0.003 * S, 1, 2.5);
  const paperStack = markNamedPart(makeMesh('dossier_paper_stack', stackGeo, matPaper));
  paperStack.position.set(0, L.coverT + L.stackH * 0.5, 0.004 * S);
  animGroup.add(paperStack);
  stackGeo.dispose();

  const sheetMidGeo = makeRoundedBox(L.stackW * 0.96, L.sheetH, L.stackD * 0.95, 0.0018 * S, 1, 2.5);
  const sheetMid = makeMesh('dossier_sheet_mid', sheetMidGeo, matPaper);
  sheetMid.position.set(0.004 * S, L.coverT + L.stackH + L.sheetH * 0.5, 0.006 * S);
  sheetMid.rotation.y = 0.038;
  animGroup.add(sheetMid);
  sheetMidGeo.dispose();

  const sheetTopGeo = makeRoundedBox(L.stackW * 0.94, L.sheetH, L.stackD * 0.93, 0.0018 * S, 1, 2.5);
  const sheetTop = markNamedPart(makeMesh('dossier_sheet_top', sheetTopGeo, matPaper));
  sheetTop.position.set(-0.003 * S, L.coverT + L.stackH + L.sheetH * 1.5, 0.005 * S);
  sheetTop.rotation.y = -0.026;
  animGroup.add(sheetTop);
  sheetTopGeo.dispose();

  const matDossierDecal = makeCanvasDecal('mat_dossier_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9BFA8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#2B2620';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('INCIDENT DOSSIER #407', 34, 62, w - 68);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(34, 78, w - 68, 5);
    const lines = [114, 146, 178, 210, 242, 274, 306];
    for (let i = 0; i < lines.length; i++) {
      ctx2d.fillStyle = '#554E46';
      ctx2d.fillRect(34, lines[i], w * (0.48 + (i % 3) * 0.12), 10);
      if (i === 1 || i === 3 || i === 5) {
        ctx2d.fillStyle = '#1E1E22';
        ctx2d.fillRect(w * 0.36, lines[i] - 4, w * 0.34, 18);
      }
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(34, 344, 170, 44);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('VERIFIED', 48, 374, 142);
  }, { width: 512, height: 420, roughness: 0.82, metalness: 0.0 });
  mountSurfaceDecal('dossier_page_decal', sheetTop, matDossierDecal, [L.stackW * 0.84, L.stackD * 0.82], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: sheetTop
  });

  const fastenerY = L.coverT + L.stackH + L.sheetH * 2;
  const fastenerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stackW * 0.28, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.8));
  const fastenerBar = markNamedPart(makeMesh('brass_fastener_bar', fastenerBarGeo, matBrass));
  fastenerBar.position.set(-L.stackW * 0.16, fastenerY + 0.003 * S, -L.stackD * 0.36);
  animGroup.add(fastenerBar);
  fastenerBarGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const prong = makeMesh(`brass_fastener_prong_${side}`, prongGeo, matBrass);
    prong.position.set(-L.stackW * 0.16 + sx * L.stackW * 0.11, fastenerY + 0.004 * S, -L.stackD * 0.36);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  if (hasEvidenceKit) {
    const photoW = L.stackW * 0.32;
    const photoD = photoW * 1.16;
    const photoGeo = makeRoundedBox(photoW, 0.005 * S, photoD, 0.0016 * S, 1, 2.6);
    const photoCard = markNamedPart(makeMesh('evidence_photo_card', photoGeo, matPhotoFrame));
    photoCard.position.set(L.stackW * 0.24, fastenerY + 0.0025 * S, L.stackD * 0.16);
    photoCard.rotation.y = 0.12;
    animGroup.add(photoCard);
    photoGeo.dispose();

    const matPhotoDecal = makeCanvasDecal('mat_evidence_photo_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF8F2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#2A3A4A';
      ctx2d.fillRect(18, 18, w - 36, h * 0.68);
      ctx2d.fillStyle = '#5D7B93';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.52, h * 0.36, 46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(48, 44, w - 96, h * 0.44);
      ctx2d.fillStyle = '#3A3A40';
      ctx2d.font = 'bold 22px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('EXHIBIT A-12', w * 0.5, h * 0.87, w - 32);
    }, { width: 256, height: 296, roughness: 0.18, metalness: 0.02 });
    mountSurfaceDecal('evidence_photo_decal', photoCard, matPhotoDecal, [photoW * 0.92, photoD * 0.92], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: photoCard
    });

    const clipPts = [
      [-0.012 * S, 0.0045 * S, -photoD * 0.52],
      [-0.012 * S, 0.0045 * S, -photoD * 0.24],
      [0.0, 0.0045 * S, -photoD * 0.18],
      [0.012 * S, 0.0045 * S, -photoD * 0.24],
      [0.012 * S, 0.0045 * S, -photoD * 0.54],
      [0.0, 0.0045 * S, -photoD * 0.58],
      [-0.008 * S, 0.0045 * S, -photoD * 0.52],
      [-0.008 * S, 0.0045 * S, -photoD * 0.30]
    ];
    const paperclipGeo = makeTaperedTube(clipPts, L.rWire, 18, 6);
    const paperclip = markNamedPart(makeMesh('evidence_paperclip', paperclipGeo, matSteel));
    paperclip.position.set(-photoW * 0.22, 0.002 * S, 0);
    photoCard.add(paperclip);
    paperclipGeo.dispose();

    const noteW = L.folderW * 0.22;
    const noteD = noteW * 0.92;
    const noteGeo = makeRoundedBox(noteW, 0.005 * S, noteD, 0.0015 * S, 1, 2.4);
    const stickyNote = markNamedPart(makeMesh('sticky_note_pad', noteGeo, matNote));
    stickyNote.position.set(L.folderW * 0.42, fastenerY + 0.0025 * S, -L.folderD * 0.18);
    stickyNote.rotation.y = -0.10;
    animGroup.add(stickyNote);
    noteGeo.dispose();

    const matNoteDecal = makeCanvasDecal('mat_sticky_note_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFE066';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#332C1E';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('CHECK', 18, 52, w - 36);
      ctx2d.fillText('ALIBI!', 18, 92, w - 36);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(18, 108, w - 42, 6);
    }, { width: 160, height: 144, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('sticky_note_decal', stickyNote, matNoteDecal, [noteW * 0.88, noteD * 0.88], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: stickyNote
    });

    const binderW = 0.032 * S;
    const binderH = L.coverT + L.stackH + L.sheetH * 2 + 0.008 * S;
    const binderD = 0.056 * S;
    const binderGeo = bakeConvexEdgeHighlight(makeRoundedBox(binderW, binderH, binderD, 0.005 * S, 1, 2.8));
    const binderClip = markNamedPart(makeMesh('binder_clip_body', binderGeo, matClip));
    binderClip.position.set(L.folderW * 0.5 - binderW * 0.28, binderH * 0.5, L.folderD * 0.24);
    animGroup.add(binderClip);
    binderGeo.dispose();

    for (const [wi, wy] of [['top', binderH * 0.42], ['bot', -binderH * 0.42]]) {
      const wirePts = [
        [binderW * 0.35, wy, -binderD * 0.34],
        [binderW * 1.45, wy * 1.15, -binderD * 0.20],
        [binderW * 1.55, wy * 1.18, 0],
        [binderW * 1.45, wy * 1.15, binderD * 0.20],
        [binderW * 0.35, wy, binderD * 0.34]
      ];
      const wireGeo = makeTaperedTube(wirePts, L.rWire, 14, 6);
      const wireMesh = makeMesh(`binder_clip_wire_${wi}`, wireGeo, matSteel);
      binderClip.add(wireMesh);
      wireGeo.dispose();
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const topCoverGeo = makeRoundedBox(L.folderW, L.coverT, L.folderD, 0.004 * S, 2, 2.4);
  const topCover = markNamedPart(makeMesh('folder_top_cover', topCoverGeo, matFolder));
  topCover.position.set(0, L.coverT * 0.5, L.folderD * 0.5);
  lidOffset.add(topCover);
  topCoverGeo.dispose();

  const matCoverDecal = makeCanvasDecal('mat_cover_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(62, 46, 28, 0.65)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#3E2E1C';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('METRO ARCHIVE · DEPT. 04', 40, 68, w - 80);
    for (let i = 0; i < 3; i++) {
      ctx2d.fillStyle = 'rgba(62, 46, 28, 0.45)';
      ctx2d.fillRect(40, 96 + i * 32, w - 120, 4);
    }
    ctx2d.save();
    ctx2d.translate(w * 0.54, h * 0.64);
    ctx2d.rotate(-0.18);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(-156, -42, 312, 84);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONFIDENTIAL', 0, 2, 286);
    ctx2d.restore();
  }, { width: 512, height: 384, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('folder_cover_stamp_decal', topCover, matCoverDecal, [L.folderW * 0.82, L.folderD * 0.76], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const uvTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.005 * S, 0.022 * S, 0.0018 * S, 1, 2.6));
  const uvTag = markNamedPart(makeMesh('uv_evidence_tag', uvTagGeo, matUvTag, false));
  uvTag.position.set(L.folderW * 0.32, L.coverT + 0.0025 * S, L.folderD * 0.16);
  lidOffset.add(uvTag);
  uvTagGeo.dispose();

  if (hasEvidenceKit) {
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.coverT + 0.008 * S, 0.036 * S, 0.004 * S, 1, 2.8));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const corner = makeMesh(`cover_corner_${side}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.folderW * 0.5 - 0.012 * S), L.coverT * 0.5, L.folderD - 0.012 * S);
      lidOffset.add(corner);
    }
    cornerGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.spineH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, fastenerY + 0.004 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.coverT, L.folderD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_manila_folder',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}