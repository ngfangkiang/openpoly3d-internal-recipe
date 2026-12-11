// Asset: oversized_thumbtack | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'oversized_thumbtack',
  name: 'Oversized Thumbtack',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tabletop_obstacle', 'customizable_colorway'],
  sceneTags: ['thumbtack', 'pushpin', 'oversized', 'stationery', 'corkboard', 'minigame', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown center of the oversized thumbtack head for stacking mini props or status icons',
    slot_1: 'Front-left corkboard plinth surface for small companion stationery or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_vinyl',
      options: ['crimson_vinyl', 'cobalt_studio', 'sunburst_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.68,
      max: 1.24,
      step: 0.04
    },
    hasPinnedNote: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Crimson Studio Pushpin',
      values: { colorway: 'crimson_vinyl', accentColor: '', headRadius: 0.34, pinHeight: 0.92, hasPinnedNote: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cobalt Pin',
      values: { colorway: 'cobalt_studio', accentColor: '', headRadius: 0.24, pinHeight: 0.68, hasPinnedNote: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sunburst Marker',
      values: { colorway: 'sunburst_brass', accentColor: '', headRadius: 0.44, pinHeight: 1.24, hasPinnedNote: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Night Pin',
      values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', headRadius: 0.36, pinHeight: 0.96, hasPinnedNote: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Brass Tack',
      values: { colorway: 'sunburst_brass', accentColor: '#FF9E2C', headRadius: 0.40, pinHeight: 0.80, hasPinnedNote: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_binder_clip',
    'oversized_eraser_block',
    'corkboard_memo_wall',
    'jumbo_pencil_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, mountOnBounds,
    makeRoundedBox, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_vinyl', 'cobalt_studio', 'sunburst_brass'], 'crimson_vinyl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headRadius = clamp(options.headRadius, 0.24, 0.44, 0.34);
  const pinHeight = clamp(options.pinHeight, 0.68, 1.24, 0.92);
  const hasPinnedNote = options.hasPinnedNote !== undefined ? Boolean(options.hasPinnedNote) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, headRadius, pinHeight, hasPinnedNote, nightMode, scale: scaleVal
  });

  const PALETTES = {
    crimson_vinyl:  { head: '#C93B4B', wood: '#9C6B3F', cork: '#C89B6B', brass: '#D4A24C', steel: '#C2CDD8', note: '#FFF4C2', glow: '#FF9E2C' },
    cobalt_studio:  { head: '#2F6FD6', wood: '#6E4726', cork: '#B88D60', brass: '#B8C4D0', steel: '#DCE4EC', note: '#E6F7FF', glow: '#00E5FF' },
    sunburst_brass: { head: '#E6A032', wood: '#7D4E2B', cork: '#C99E6F', brass: '#D4A24C', steel: '#B8C4D0', note: '#FFF6E5', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_vinyl;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.026 * S;
  const trayH = 0.082 * S;
  const plinthW = Math.max(0.96, headRadius * 2.75) * S;
  const plinthD = Math.max(0.92, headRadius * 2.65) * S;
  const corkH = 0.044 * S;
  const corkTopY = footH + trayH + 0.018 * S;
  const noteThick = 0.014 * S;
  const noteW = plinthW * 0.56;
  const noteD = plinthD * 0.54;
  const pinEntryY = hasPinnedNote ? corkTopY + noteThick - 0.002 * S : corkTopY;
  const pinH = pinHeight * S;
  const needleH = pinH * 0.36;
  const headBotY = needleH + 0.028 * S;
  const headH = pinH - headBotY;
  const rHead = headRadius * S;
  const rSkirt = rHead * 0.78;
  const rWaist = rHead * 0.48;
  const rNeedle = 0.032 * S;
  const rMedallion = rHead * 0.54;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, footH, trayH, plinthW, plinthD, corkH, corkTopY,
    noteThick, noteW, noteD, pinEntryY, pinH, needleH,
    headBotY, headH, rHead, rSkirt, rWaist, rNeedle, rMedallion, smooth
  });

  const matVinylHead = makeMat('mat_tack_head', 'primary_surface', {
    color: pal.head, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matWoodFrame = makeMat('mat_tack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matCork = makeMat('mat_tack_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.88, metalness: 0.02, microKind: 'cork', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_tack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_tack_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tack_rubber', 'secondary_trim', {
    color: '#3A414A', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_tack_paper', 'cloth_accent', {
    color: pal.note, roughness: 0.82, metalness: 0.01
  });
  const matGlow = makeMat('mat_tack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_vinyl;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tack_head) matByName.mat_tack_head.color.set(p.head);
    if (matByName.mat_tack_wood) matByName.mat_tack_wood.color.set(p.wood);
    if (matByName.mat_tack_cork) matByName.mat_tack_cork.color.set(p.cork);
    if (matByName.mat_tack_brass) matByName.mat_tack_brass.color.set(p.brass);
    if (matByName.mat_tack_steel) matByName.mat_tack_steel.color.set(p.steel);
    if (matByName.mat_tack_paper) matByName.mat_tack_paper.color.set(p.note);
    if (matByName.mat_tack_glow) {
      matByName.mat_tack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tack_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_tack_glow, gHex, 1.45);
    }
  });

  const trayGeo = makeRoundedBox(L.plinthW, L.trayH, L.plinthD, 0.026 * S, 2, L.smooth);
  const trayMesh = markNamedPart(makeMesh('cork_frame_tray', trayGeo, matWoodFrame));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const corkGeo = makeRoundedBox(L.plinthW - 0.11 * S, L.corkH, L.plinthD - 0.11 * S, 0.016 * S, 2, 2.3);
  const corkMesh = markNamedPart(makeMesh('cork_base_pad', corkGeo, matCork));
  corkMesh.position.set(0, L.corkTopY - L.corkH * 0.5, 0);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.014 * S, 2, 2.4);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.trayH + 0.014 * S, 0.088 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.095 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.095 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.plinthW * 0.5 - 0.030 * S), L.footH + L.trayH * 0.5, sz * (L.plinthD * 0.5 - 0.030 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.024 * S), L.footH + L.trayH + 0.009 * S, sz * (L.plinthD * 0.5 - 0.024 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.058 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matBrass));
  mountOnBounds(plaqueMesh, trayMesh, '+z', 0.008 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2420';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIN MARKER', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('plinth_nameplate_face', plaqueMesh, matPlaqueDecal, [0.24 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearHangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  const rearHanger = makeMesh('plinth_rear_hanger', rearHangerGeo, matSteel);
  mountOnBounds(rearHanger, trayMesh, '-z', 0.008 * S, [0, 0.004 * S, 0], animGroup);
  rearHangerGeo.dispose();

  if (hasPinnedNote) {
    const noteGroup = makeGroup('pinned_note_group');
    noteGroup.position.set(0.09 * S, L.corkTopY + L.noteThick * 0.5 - 0.002 * S, 0.07 * S);
    noteGroup.rotation.y = -0.18;
    animGroup.add(noteGroup);

    const noteGeo = makeRoundedBox(L.noteW, L.noteThick, L.noteD, 0.004 * S, 1, 2.4);
    const noteMesh = markNamedPart(makeMesh('pinned_memo_note', noteGeo, matPaper));
    noteGroup.add(noteMesh);
    noteGeo.dispose();

    const matNoteDecal = makeCanvasDecal('mat_tack_note_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF4C2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E8C55A';
      ctx2d.fillRect(0, 0, w, 58);
      ctx2d.fillStyle = '#3A2E24';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MEMO #01', 28, 30, w - 56);
      ctx2d.strokeStyle = '#D9B86C';
      ctx2d.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        const ly = 118 + i * 54;
        ctx2d.beginPath();
        ctx2d.moveTo(28, ly);
        ctx2d.lineTo(w - 28, ly);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w - 58, h - 56, 22, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 384, height: 384, roughness: 0.80, metalness: 0.0 });
    mountSurfaceDecal('pinned_memo_face', noteMesh, matNoteDecal, [L.noteW * 0.92, L.noteD * 0.92], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: noteGroup
    });

    const curlGeo = makeRoundedBox(L.noteW * 0.24, 0.010 * S, L.noteD * 0.22, 0.003 * S, 1, 2.2);
    const curlTab = makeMesh('pinned_note_curl', curlGeo, matPaper);
    curlTab.position.set(L.noteW * 0.36, 0.016 * S, L.noteD * 0.36);
    curlTab.rotation.set(-0.26, 0.14, 0.24);
    noteGroup.add(curlTab);
    curlGeo.dispose();

    const miniPinX = -L.plinthW * 0.31;
    const miniPinZ = -L.plinthD * 0.28;
    const miniNeedleGeo = makeLatheProfile([
      [0, -0.025 * S], [0.008 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const miniNeedle = makeMesh('companion_pin_needle', miniNeedleGeo, matSteel);
    miniNeedle.position.set(miniPinX, L.corkTopY, miniPinZ);
    miniNeedle.rotation.set(-0.14, 0, 0.16);
    animGroup.add(miniNeedle);
    miniNeedleGeo.dispose();

    const miniHeadGeo = makeLatheProfile([
      [0, 0.024 * S], [0.044 * S, 0.028 * S], [0.048 * S, 0.052 * S], [0.030 * S, 0.072 * S], [0, 0.078 * S]
    ], 14);
    const miniHead = markNamedPart(makeMesh('companion_mini_pin', miniHeadGeo, matBrass));
    miniHead.position.set(miniPinX, L.corkTopY, miniPinZ);
    miniHead.rotation.set(-0.14, 0, 0.16);
    animGroup.add(miniHead);
    miniHeadGeo.dispose();
  }

  const grommetGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rNeedle * 2.15, -0.006 * S], [L.rNeedle * 2.15, 0.008 * S],
    [L.rNeedle * 1.85, 0.016 * S], [L.rNeedle * 0.95, 0.016 * S], [0, 0.006 * S]
  ], 18);
  const grommetMesh = markNamedPart(makeMesh('cork_pin_grommet', grommetGeo, matBrass));
  grommetMesh.position.set(0, L.pinEntryY, 0);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const tackGroup = makeGroup('tack_assembly');
  tackGroup.position.set(0, L.pinEntryY, 0);
  tackGroup.rotation.set(0.14, 0.10, -0.12);
  animGroup.add(tackGroup);

  const needleGeo = makeLatheProfile([
    [0, -0.055 * S],
    [L.rNeedle * 0.35, -0.022 * S],
    [L.rNeedle * 0.85, L.needleH * 0.35],
    [L.rNeedle, L.needleH + 0.032 * S],
    [0, L.needleH + 0.032 * S]
  ], 18);
  const needleMesh = markNamedPart(makeMesh('tack_steel_needle', needleGeo, matSteel));
  tackGroup.add(needleMesh);
  needleGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, L.needleH - 0.018 * S],
    [L.rNeedle * 1.65, L.needleH - 0.018 * S],
    [L.rNeedle * 2.15, L.needleH + 0.004 * S],
    [L.rNeedle * 2.15, L.needleH + 0.034 * S],
    [L.rNeedle * 1.85, L.needleH + 0.054 * S],
    [0, L.needleH + 0.054 * S]
  ], 20);
  const ferruleMesh = markNamedPart(makeMesh('tack_ferrule_collar', ferruleGeo, matSteel));
  tackGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, L.headBotY],
    [L.rSkirt * 0.88, L.headBotY],
    [L.rSkirt, L.headBotY + L.headH * 0.07],
    [L.rSkirt * 0.98, L.headBotY + L.headH * 0.18],
    [L.rWaist * 1.18, L.headBotY + L.headH * 0.32],
    [L.rWaist, L.headBotY + L.headH * 0.50],
    [L.rWaist * 1.12, L.headBotY + L.headH * 0.66],
    [L.rHead * 0.94, L.headBotY + L.headH * 0.78],
    [L.rHead, L.headBotY + L.headH * 0.85],
    [L.rHead * 0.98, L.headBotY + L.headH * 0.93],
    [L.rHead * 0.82, L.pinH],
    [0, L.pinH]
  ], 28);
  const headMesh = markNamedPart(makeMesh('tack_vinyl_head', headGeo, matVinylHead));
  tackGroup.add(headMesh);
  headGeo.dispose();

  const skirtTrimGeo = new THREE.TorusGeometry(L.rSkirt * 0.96, 0.014 * S, 8, 24);
  const skirtTrim = makeMesh('tack_skirt_trim', skirtTrimGeo, matBrass);
  skirtTrim.rotation.x = Math.PI * 0.5;
  skirtTrim.position.set(0, L.headBotY + L.headH * 0.13, 0);
  tackGroup.add(skirtTrim);
  skirtTrimGeo.dispose();

  const waistBandGeo = new THREE.TorusGeometry(L.rWaist * 1.01, 0.015 * S, 8, 24);
  const waistBand = makeMesh('tack_waist_band', waistBandGeo, matSteel);
  waistBand.rotation.x = Math.PI * 0.5;
  waistBand.position.set(0, L.headBotY + L.headH * 0.50, 0);
  tackGroup.add(waistBand);
  waistBandGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.headH * 0.28, 0.036 * S, 0.008 * S, 1, 2.4));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rib = makeMesh(`tack_grip_rib_${i + 1}`, ribGeo, matBrass);
    rib.position.set(
      Math.cos(ang) * (L.rWaist * 1.02),
      L.headBotY + L.headH * 0.50,
      Math.sin(ang) * (L.rWaist * 1.02)
    );
    rib.rotation.y = -ang + Math.PI * 0.5;
    tackGroup.add(rib);
  }
  ribGeo.dispose();

  const crownBezelGeo = new THREE.TorusGeometry(L.rHead * 0.72, 0.016 * S, 10, 28);
  const crownBezel = markNamedPart(makeMesh('tack_crown_bezel', crownBezelGeo, matBrass));
  crownBezel.rotation.x = Math.PI * 0.5;
  crownBezel.position.set(0, L.pinH + 0.002 * S, 0);
  tackGroup.add(crownBezel);
  crownBezelGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rHead * 0.61, 0.011 * S, 8, 28);
  const glowRing = markNamedPart(makeMesh('tack_crown_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.pinH + 0.006 * S, 0);
  tackGroup.add(glowRing);
  glowRingGeo.dispose();

  const medGeo = makeLatheProfile([
    [0, L.pinH - 0.006 * S],
    [L.rMedallion, L.pinH - 0.006 * S],
    [L.rMedallion, L.pinH + 0.009 * S],
    [L.rMedallion * 0.94, L.pinH + 0.014 * S],
    [0, L.pinH + 0.014 * S]
  ], 24);
  const medMesh = markNamedPart(makeMesh('tack_crown_medallion', medGeo, matSteel));
  tackGroup.add(medMesh);
  medGeo.dispose();

  const matCrownDecal = makeCanvasDecal('mat_tack_crown_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('tack_crown_emblem', medMesh, matCrownDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: tackGroup
  });

  addSocket('top_stack', tackGroup, [0, L.pinH + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.24, L.corkTopY, L.plinthD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_oversized_thumbtack',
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