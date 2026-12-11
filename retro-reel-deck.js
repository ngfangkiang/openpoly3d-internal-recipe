// Asset: retro_reel_deck | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Analog Reel-to-Reel Studio Tape Deck | Archetype: interactive_prop | Rig: hinge_mechanism
// Features dual spinning NAB reels, tape path, sliding reel drawer, transport lever, VU meter bridge & back-3/4 I/O

export const meta = {
  id: 'retro_reel_deck',
  name: 'Retro Reel-to-Reel Tape Deck',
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
  affordances: ['placeable_floor', 'openable_container', 'rotary_reels', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'reel_deck', 'tape_recorder', 'analog_audio', 'studio', 'vintage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the deck or meter bridge for stacking headphones, tapes, or small studio props',
    interior_socket: 'Inside the lower pull-out tape drawer for storing spare reels or audio pickups',
    slot_1: 'Right-side headphone jack port for audio cables or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_walnut',
      options: ['studio_walnut', 'broadcast_slate', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.54,
      max: 0.74,
      step: 0.02
    },
    hasMeterBridge: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Walnut Master Deck',
      values: { colorway: 'studio_walnut', accentColor: '', deckWidth: 0.62, hasMeterBridge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Portable Field Deck',
      values: { colorway: 'broadcast_slate', accentColor: '', deckWidth: 0.54, hasMeterBridge: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Mastering Console Deck',
      values: { colorway: 'champagne_gold', accentColor: '', deckWidth: 0.74, hasMeterBridge: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Broadcast Session',
      values: { colorway: 'broadcast_slate', accentColor: '#00E5FF', deckWidth: 0.64, hasMeterBridge: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Walnut Deck',
      values: { colorway: 'studio_walnut', accentColor: '#FF9E2C', deckWidth: 0.68, hasMeterBridge: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_studio_headphones',
    'analog_tape_reel_box',
    'retro_cassette_boombox',
    'studio_mixer_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, attachCenteredSpinMesh,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_walnut', 'broadcast_slate', 'champagne_gold'], 'studio_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.54, 0.74, 0.62);
  const hasMeterBridge = options.hasMeterBridge !== undefined ? Boolean(options.hasMeterBridge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasMeterBridge, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_walnut:  { wood: '#8B5A32', face: '#C8D0D8', dark: '#343B44', brass: '#D4A24C', reel: '#D8E0E8', rec: '#C93B4B', glow: '#FF9E2C' },
    broadcast_slate:{ wood: '#48505C', face: '#9AA4B0', dark: '#272C34', brass: '#B8C4D0', reel: '#CFD8E2', rec: '#E04650', glow: '#00E5FF' },
    champagne_gold: { wood: '#6E4726', face: '#DFCFAF', dark: '#3A3530', brass: '#E2B454', reel: '#EFE3C8', rec: '#C93B4B', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const deckW = deckWidth * S;
  const deckD = 0.30 * S;
  const footH = 0.032 * S;
  const plinthH = 0.125 * S;
  const bodyH = 0.50 * S;
  const bodyBotY = footH + plinthH;
  const bodyTopY = bodyBotY + bodyH;
  const cheekT = 0.032 * S;
  const innerW = deckW - cheekT * 2;
  const faceZ = deckD * 0.5;
  const rReel = Math.min(innerW * 0.235, 0.138 * S);
  const reelSpanX = Math.max(innerW * 0.265, rReel + 0.016 * S);
  const reelCenterY = bodyBotY + bodyH * 0.67;
  const reelZ = faceZ + 0.026 * S;
  const headY = bodyBotY + bodyH * 0.34;
  const ctrlY = bodyBotY + bodyH * 0.15;
  const bridgeW = innerW * 0.84;
  const bridgeH = 0.135 * S;
  const bridgeD = 0.155 * S;
  const drawerSlideMax = 0.14 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, deckW, deckD, footH, plinthH, bodyH, bodyBotY, bodyTopY, cheekT, innerW, faceZ,
    rReel, reelSpanX, reelCenterY, reelZ, headY, ctrlY, bridgeW, bridgeH, bridgeD,
    drawerSlideMax, smoothness, hasMeterBridge
  });

  const matWood = makeMat('mat_deck_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matFace = makeMat('mat_deck_faceplate', 'primary_surface', {
    color: pal.face, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35
  });
  const matDark = makeMat('mat_deck_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.45
  });
  const matBrass = makeMat('mat_deck_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matReelMetal = makeMat('mat_reel_aluminum', 'metal_hardware', {
    color: pal.reel, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matRubber = makeMat('mat_deck_rubber', 'secondary_trim', {
    color: '#282C33', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.4
  });
  const matTape = makeMat('mat_magnetic_tape', 'secondary_trim', {
    color: '#3B281E', roughness: 0.44, metalness: 0.14
  });
  const matRec = makeMat('mat_deck_rec_accent', 'cloth_accent', {
    color: pal.rec, roughness: 0.42, metalness: 0.06
  });
  const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
    color: '#CBE8F6', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_deck_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawVuFace = (ctx2d, w, h, label, needleAng) => {
    ctx2d.fillStyle = '#F7EBD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2F36';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    const cx = w * 0.5;
    const cy = h * 0.92;
    const rArc = h * 0.64;
    ctx2d.strokeStyle = '#2A2F38';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, Math.PI * 1.18, Math.PI * 1.66);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rArc, Math.PI * 1.66, Math.PI * 1.82);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (1.18 + (0.64 * i) / 8);
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2A2F38';
      ctx2d.lineWidth = i % 2 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rArc - 10), cy + Math.sin(a) * (rArc - 10));
      ctx2d.lineTo(cx + Math.cos(a) * (rArc + 8), cy + Math.sin(a) * (rArc + 8));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(label, cx, h * 0.58, w - 36);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('-20   -7   -3   0   +3', cx, h * 0.30, w - 40);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * (rArc + 6), cy + Math.sin(needleAng) * (rArc + 6));
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  };

  const matVuL = makeCanvasDecal('mat_vu_decal_l', (ctx2d, w, h) => drawVuFace(ctx2d, w, h, 'VU  CH-L', Math.PI * 1.54), {
    width: 256, height: 144, transparent: false, roughness: 0.30, metalness: 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  const matVuR = makeCanvasDecal('mat_vu_decal_r', (ctx2d, w, h) => drawVuFace(ctx2d, w, h, 'VU  CH-R', Math.PI * 1.62), {
    width: 256, height: 144, transparent: false, roughness: 0.30, metalness: 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL RD-740 PRO', 24, 46, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('2-TRACK STEREO  15 / 7.5 IPS', 24, 78, w - 48);
    ctx2d.fillStyle = '#9AA4B0';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('AC 120/240V 50-60Hz  SER# 07419', 24, 108, w - 48);
  }, { width: 320, height: 128, transparent: false, roughness: 0.36, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
    if (matByName.mat_deck_faceplate) matByName.mat_deck_faceplate.color.set(p.face);
    if (matByName.mat_deck_dark) matByName.mat_deck_dark.color.set(p.dark);
    if (matByName.mat_deck_brass) matByName.mat_deck_brass.color.set(p.brass);
    if (matByName.mat_reel_aluminum) matByName.mat_reel_aluminum.color.set(p.reel);
    if (matByName.mat_deck_rec_accent) matByName.mat_deck_rec_accent.color.set(p.rec);
    if (matByName.mat_deck_emissive) {
      matByName.mat_deck_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_deck_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_deck_emissive, gHex, 1.45);
    }
    for (const vuName of ['mat_vu_decal_l', 'mat_vu_decal_r']) {
      if (matByName[vuName]) {
        setDayEmissive(matByName[vuName], gHex, 0.14);
        setNightEmissive(matByName[vuName], gHex, 0.85);
      }
    }
  });

  // 1. Isolation Feet (4 corners with brass collar rings)
  const rFoot = 0.028 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.68], [rFoot * 0.82, L.footH], [0, L.footH]
  ], lodSeg(14, 10));
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.56], [rFoot * 1.05, L.footH * 0.56], [rFoot * 1.05, L.footH * 0.82], [0, L.footH * 0.82]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.deckW * 0.5 - 0.055 * S);
      const fz = sz * (L.deckD * 0.5 - 0.052 * S);
      const foot = makeMesh(`deck_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const collar = makeMesh(`deck_foot_collar_${tag}`, footCollarGeo, matBrass);
      collar.position.set(fx, 0, fz);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Lower Plinth Base with Recessed Tape-Storage Drawer Bay (+Z hollow cavity)
  const plinthBorder = 0.022 * S;
  const plinthRecessD = L.deckD * 0.72;
  const plinthGeo = makeRecessedPanel(L.deckW, L.plinthH, L.deckD, plinthBorder, plinthRecessD, 0.010 * S, { face: '+z' });
  const plinthMesh = markNamedPart(makeMesh('deck_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Sliding Tape-Storage Drawer (prismatic_slide along +Z)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tape_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, L.faceZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drwW = L.deckW - plinthBorder * 2 - 0.012 * S;
  const drwH = L.plinthH - plinthBorder * 2 - 0.012 * S;
  const drwD = plinthRecessD - 0.016 * S;
  const drwBoxGeo = makeRecessedPanel(drwW, drwH, drwD, 0.014 * S, drwH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drwBox = markNamedPart(makeMesh('drawer_tray', drwBoxGeo, matDark));
  drwBox.position.set(0, 0, -drwD * 0.5 - 0.004 * S);
  drawerOffset.add(drwBox);
  drwBoxGeo.dispose();

  const drwFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(drwW + 0.006 * S, drwH + 0.004 * S, 0.018 * S, 0.005 * S, 1, L.smoothness));
  const drwFront = makeMesh('drawer_front_panel', drwFrontGeo, matFace);
  drwFront.position.set(0, 0, 0.004 * S);
  drawerOffset.add(drwFront);
  drwFrontGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(drwW * 0.34, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const drwHandle = makeMesh('drawer_handle_bar', handleBarGeo, matBrass);
  drwHandle.position.set(0, 0, 0.024 * S);
  drawerOffset.add(drwHandle);
  handleBarGeo.dispose();
  for (const sx of [-1, 1]) {
    makeStrutBetween(`drawer_handle_post_${sx > 0 ? 'l' : 'r'}`, [sx * drwW * 0.14, 0, 0.006 * S], [sx * drwW * 0.14, 0, 0.024 * S], 0.005 * S, matBrass, {
      embed: 0.004 * S, radialSeg: 8, parent: drawerOffset
    });
  }

  // Spare tape cartridge pack nested cleanly inside drawer
  const spareTapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(drwW * 0.34, drwH * 0.42, drwD * 0.56, 0.005 * S, 1, 2.4));
  const spareTape = makeMesh('drawer_spare_tape_box', spareTapeGeo, matRec);
  spareTape.position.set(-drwW * 0.22, -drwH * 0.10, -drwD * 0.48);
  drawerOffset.add(spareTape);
  spareTapeGeo.dispose();

  // 3. Main Vertical Cabinet (Walnut Side Cheeks, Top Crown, Core Housing & Back Panel)
  const coreGeo = makeRoundedBox(L.innerW + 0.008 * S, L.bodyH, L.deckD - 0.012 * S, 0.010 * S, 2, L.smoothness);
  const coreMesh = markNamedPart(makeMesh('deck_main_chassis', coreGeo, matDark));
  coreMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekT, L.bodyH + 0.014 * S, L.deckD + 0.008 * S, 0.010 * S, 2, L.smoothness, 0.97));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`deck_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.deckW * 0.5 - L.cheekT * 0.5), L.bodyBotY + L.bodyH * 0.5 + 0.002 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const topCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.010 * S, 0.024 * S, L.deckD + 0.004 * S, 0.008 * S, 1, L.smoothness));
  const topCrown = makeMesh('deck_top_crown', topCrownGeo, matWood);
  topCrown.position.set(0, L.bodyTopY + 0.004 * S, 0);
  animGroup.add(topCrown);
  topCrownGeo.dispose();

  // Front Brushed-Aluminum Upper Transport Faceplate & Lower Control Strip
  const upperFaceH = L.bodyH * 0.68;
  const upperFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.006 * S, upperFaceH, 0.016 * S, 0.005 * S, 1, 2.5));
  const upperFace = markNamedPart(makeMesh('deck_upper_faceplate', upperFaceGeo, matFace));
  upperFace.position.set(0, L.bodyBotY + L.bodyH * 0.65, L.faceZ - 0.002 * S);
  animGroup.add(upperFace);
  upperFaceGeo.dispose();

  const lowerFaceH = L.bodyH * 0.29;
  const lowerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.006 * S, lowerFaceH, 0.020 * S, 0.005 * S, 1, 2.5));
  const lowerFace = markNamedPart(makeMesh('deck_control_panel', lowerFaceGeo, matDark));
  lowerFace.position.set(0, L.ctrlY, L.faceZ);
  animGroup.add(lowerFace);
  lowerFaceGeo.dispose();

  // Decorative horizontal brass trim divider
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.010 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const divider = makeMesh('deck_face_divider', dividerGeo, matBrass);
  divider.position.set(0, L.bodyBotY + L.bodyH * 0.305, L.faceZ + 0.008 * S);
  animGroup.add(divider);
  dividerGeo.dispose();

  // 4. Dual Spinning NAB Aluminum Tape Reels (reel_l_pivot & reel_r_pivot)
  const rHub = L.rReel * 0.28;
  const rRimIn = L.rReel * 0.84;
  const flangeT = 0.0055 * S;
  const reelDepth = 0.024 * S;

  const buildTapeReel = (side, tapeFillRatio) => {
    const sx = side === 'l' ? 1 : -1;
    const rPivot = markNamedPart(mountPivotAtLocal(`reel_${side}_pivot`, animGroup, [sx * L.reelSpanX, L.reelCenterY, L.reelZ], {
      role: 'tape_reel_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'z' }
    }));

    const reelAsm = makeGroup(`reel_${side}_assembly`);

    // Spindle shaft connecting reel hub into faceplate
    const spindleGeo = makeLatheProfile([
      [0, -0.028 * S], [rHub * 0.42, -0.028 * S], [rHub * 0.42, 0.020 * S], [rHub * 0.22, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(14, 10));
    const spindle = makeMesh(`reel_${side}_spindle`, spindleGeo, matBrass);
    spindle.rotation.x = Math.PI * 0.5;
    reelAsm.add(spindle);
    spindleGeo.dispose();

    // Central NAB Hub Ring
    const hubGeo = makeLatheProfile([
      [0, -reelDepth * 0.5], [rHub, -reelDepth * 0.5], [rHub, reelDepth * 0.5], [rHub * 0.65, reelDepth * 0.62], [0, reelDepth * 0.62]
    ], lodSeg(18, 12));
    const hubMesh = makeMesh(`reel_${side}_hub`, hubGeo, matDark);
    hubMesh.rotation.x = Math.PI * 0.5;
    reelAsm.add(hubMesh);
    hubGeo.dispose();

    // Magnetic Tape Pancake (asymmetric fill L vs R for playback realism)
    const rTape = rHub + (L.rReel * 0.90 - rHub) * tapeFillRatio;
    const tapeGeo = makeLatheProfile([
      [rHub * 0.96, -reelDepth * 0.36], [rTape, -reelDepth * 0.36],
      [rTape, reelDepth * 0.36], [rHub * 0.96, reelDepth * 0.36]
    ], lodSeg(22, 14));
    const tapeMesh = makeMesh(`reel_${side}_tape_pack`, tapeGeo, matTape);
    tapeMesh.rotation.x = Math.PI * 0.5;
    reelAsm.add(tapeMesh);
    tapeGeo.dispose();

    // Front & Back Aluminum Flanges (outer ring + 3 NAB spokes)
    const ringGeo = makeLatheProfile([
      [rRimIn, -flangeT * 0.5], [L.rReel, -flangeT * 0.5],
      [L.rReel, flangeT * 0.5], [rRimIn, flangeT * 0.5]
    ], lodSeg(24, 16));
    const spokeLen = rRimIn - rHub * 0.85;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeLen, L.rReel * 0.22, flangeT, 0.002 * S, 1, 2.4));

    for (const [fTag, fz] of [['back', -reelDepth * 0.44], ['front', reelDepth * 0.44]]) {
      const ring = makeMesh(`reel_${side}_ring_${fTag}`, ringGeo, matReelMetal);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.z = fz;
      reelAsm.add(ring);

      for (let k = 0; k < 3; k++) {
        const ang = (k * Math.PI * 2) / 3 + (side === 'l' ? 0.25 : -0.15);
        const midR = rHub * 0.85 + spokeLen * 0.5;
        const spoke = makeMesh(`reel_${side}_spoke_${fTag}_${k + 1}`, spokeGeo, matReelMetal);
        spoke.position.set(Math.cos(ang) * midR, Math.sin(ang) * midR, fz);
        spoke.rotation.z = ang;
        reelAsm.add(spoke);
      }
    }
    ringGeo.dispose();
    spokeGeo.dispose();

    attachCenteredSpinMesh(rPivot, reelAsm, 'z');
    return rTape;
  };

  const rTapeL = buildTapeReel('l', 0.82);
  const rTapeR = buildTapeReel('r', 0.52);

  // 5. Magnetic Headblock Assembly, Tension Rollers & Threaded Tape Ribbon
  const headW = L.innerW * 0.34;
  const headH = 0.072 * S;
  const headD = 0.036 * S;
  const headPts = [
    [-headW * 0.5, -headH * 0.5], [headW * 0.5, -headH * 0.5],
    [headW * 0.42, headH * 0.5], [-headW * 0.42, headH * 0.5]
  ];
  const headCoverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, headD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const headCover = markNamedPart(makeMesh('deck_headblock_cover', headCoverGeo, matDark));
  headCover.position.set(0, L.headY, L.faceZ + headD * 0.42);
  animGroup.add(headCover);
  headCoverGeo.dispose();

  const headStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(headW * 0.72, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.4));
  const headStrip = makeMesh('deck_headblock_badge', headStripGeo, matBrass);
  headStrip.position.set(0, L.headY + 0.006 * S, L.faceZ + headD + 0.002 * S);
  animGroup.add(headStrip);
  headStripGeo.dispose();

  const rRoller = 0.018 * S;
  const rollerGeo = makeLatheProfile([
    [0, -0.014 * S], [rRoller * 1.12, -0.014 * S], [rRoller * 1.12, -0.010 * S],
    [rRoller, -0.010 * S], [rRoller, 0.010 * S], [rRoller * 1.12, 0.010 * S],
    [rRoller * 1.12, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(14, 10));
  const rollerX = L.reelSpanX * 0.92;
  const rollerY = L.headY - 0.008 * S;
  for (const sx of [-1, 1]) {
    const roller = makeMesh(`deck_tension_roller_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matBrass);
    roller.rotation.x = Math.PI * 0.5;
    roller.position.set(sx * rollerX, rollerY, L.reelZ);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  // Pinch Roller (rubber capstan roller to the right of headblock)
  const rPinch = 0.020 * S;
  const pinchGeo = makeLatheProfile([
    [0, -0.012 * S], [rPinch, -0.012 * S], [rPinch, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(14, 10));
  const pinchMesh = makeMesh('deck_pinch_roller', pinchGeo, matRubber);
  pinchMesh.rotation.x = Math.PI * 0.5;
  pinchMesh.position.set(headW * 0.64, L.headY - 0.014 * S, L.reelZ);
  animGroup.add(pinchMesh);
  pinchGeo.dispose();

  // Threaded Magnetic Tape Ribbon connecting Left Reel -> Tension Rollers -> Headblock -> Right Reel
  const tapePath = [
    [L.reelSpanX + rTapeL * 0.72, L.reelCenterY - rTapeL * 0.62, L.reelZ],
    [rollerX + rRoller * 0.85, rollerY - rRoller * 0.45, L.reelZ],
    [headW * 0.46, L.headY - headH * 0.44, L.reelZ],
    [-headW * 0.46, L.headY - headH * 0.44, L.reelZ],
    [-rollerX - rRoller * 0.85, rollerY - rRoller * 0.45, L.reelZ],
    [-L.reelSpanX - rTapeR * 0.72, L.reelCenterY - rTapeR * 0.62, L.reelZ]
  ];
  const tapeRibbonGeo = makeTaperedTube(tapePath, 0.0055 * S, 24, 6, {
    profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1]
  });
  const tapeRibbon = makeMesh('deck_threaded_tape', tapeRibbonGeo, matTape, false);
  animGroup.add(tapeRibbon);
  tapeRibbonGeo.dispose();

  // 6. Lower Control Panel: Transport Lever (lever_pivot), Piano Keys, Rotary Knobs & LED
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.innerW * 0.34, L.ctrlY + 0.012 * S, L.faceZ + 0.010 * S], {
    role: 'transport_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(openAmount - 0.5) * 0.55, 0, 0] });

  const leverEscutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const leverEscut = makeMesh('deck_lever_plate', leverEscutGeo, matBrass);
  leverEscut.position.set(-L.innerW * 0.34, L.ctrlY + 0.012 * S, L.faceZ + 0.012 * S);
  animGroup.add(leverEscut);
  leverEscutGeo.dispose();

  makeStrutBetween('deck_lever_stem', [0, 0, 0], [0, 0.022 * S, 0.044 * S], 0.0055 * S, matReelMetal, {
    embed: 0.004 * S, radialSeg: 8, parent: leverOffset
  });
  const leverKnobGeo = new THREE.SphereGeometry(0.014 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('deck_lever_knob', leverKnobGeo, matRec));
  leverKnob.position.set(0, 0.022 * S, 0.046 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 5 Tactile Piano-Key Transport Buttons (REW, PLAY, FF, STOP, REC)
  const keyW = 0.026 * S;
  const keyH = 0.022 * S;
  const keyD = 0.022 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 5; i++) {
    const kx = -L.innerW * 0.16 + i * (keyW + 0.008 * S);
    const kMat = i === 4 ? matRec : matFace;
    const keyMesh = makeMesh(`deck_transport_key_${i + 1}`, keyGeo, kMat);
    keyMesh.position.set(kx, L.ctrlY - 0.022 * S, L.faceZ + 0.015 * S);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // 3 Knurled Gain/Bias Rotary Knobs
  const rKnob = 0.019 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.12, 0], [rKnob * 1.12, 0.005 * S],
    [rKnob, 0.007 * S], [rKnob * 0.94, 0.022 * S], [rKnob * 0.78, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(16, 10));
  const knobCapGeo = makeLatheProfile([
    [0, 0.024 * S], [rKnob * 0.72, 0.024 * S], [rKnob * 0.72, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(14, 10));
  for (let i = 0; i < 3; i++) {
    const kx = L.innerW * 0.17 + i * (rKnob * 2.65);
    const knob = makeMesh(`deck_rotary_knob_${i + 1}`, knobGeo, matDark);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(kx, L.ctrlY + 0.008 * S, L.faceZ + 0.008 * S);
    animGroup.add(knob);
    const cap = makeMesh(`deck_rotary_cap_${i + 1}`, knobCapGeo, matBrass);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(kx, L.ctrlY + 0.008 * S, L.faceZ + 0.008 * S);
    animGroup.add(cap);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  // Power Indicator Jewel LED (localized <= 10% emissive accent)
  const rLed = 0.0085 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const ledMesh = makeMesh('deck_power_led', ledGeo, matGlow, false);
  ledMesh.position.set(L.innerW * 0.40, L.ctrlY + 0.044 * S, L.faceZ + 0.012 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 7. Structure Knob: Raised Studio VU Meter Bridge + Chrome Rack Handles OR Compact Front VU Meters
  const addVuPod = (prefix, hostParent, cx, cy, cz, podW, podH, podD, matDecal) => {
    const bezelGeo = makeRecessedPanel(podW, podH, podD, 0.010 * S, 0.012 * S, 0.004 * S, { face: '+z' });
    const bezel = makeMesh(`${prefix}_bezel`, bezelGeo, matDark);
    bezel.position.set(cx, cy, cz);
    hostParent.add(bezel);
    bezelGeo.dispose();

    mountSurfaceDecal(`${prefix}_dial`, bezel, matDecal, [podW - 0.024 * S, podH - 0.024 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: hostParent
    });

    const glassGeo = makeRoundedBox(podW - 0.022 * S, podH - 0.022 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
    const glass = makeMesh(`${prefix}_glass`, glassGeo, matGlass, false);
    glass.position.set(cx, cy, cz + podD * 0.5 - 0.002 * S);
    hostParent.add(glass);
    glassGeo.dispose();
  };

  if (L.hasMeterBridge) {
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.012 * S, 2, L.smoothness, 0.92));
    const bridgeMesh = markNamedPart(makeMesh('deck_meter_bridge', bridgeGeo, matWood));
    bridgeMesh.position.set(0, L.bodyTopY + L.bridgeH * 0.5 + 0.008 * S, -0.02 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const podW = L.bridgeW * 0.40;
    const podH = L.bridgeH * 0.68;
    const podD = 0.024 * S;
    const podY = L.bodyTopY + L.bridgeH * 0.52 + 0.008 * S;
    const podZ = -0.02 * S + L.bridgeD * 0.5 + 0.004 * S;
    addVuPod('bridge_vu_l', animGroup, -L.bridgeW * 0.23, podY, podZ, podW, podH, podD, matVuL);
    addVuPod('bridge_vu_r', animGroup, L.bridgeW * 0.23, podY, podZ, podW, podH, podD, matVuR);

    // Dual Peak LEDs between the bridge VU meters
    const peakGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [pIdx, py] of [[1, podY + 0.018 * S], [2, podY - 0.018 * S]]) {
      const peak = makeMesh(`bridge_peak_led_${pIdx}`, peakGeo, matGlow, false);
      peak.position.set(0, py, podZ + 0.010 * S);
      animGroup.add(peak);
    }
    peakGeo.dispose();

    // Twin Brushed-Chrome Rack Roll-Bar Handles flanking the meter bridge
    for (const sx of [-1, 1]) {
      const hx = sx * (L.bridgeW * 0.5 + 0.026 * S);
      const hyBot = L.bodyTopY + 0.008 * S;
      const hyTop = L.bodyTopY + L.bridgeH * 0.84;
      makeStrutBetween(`deck_rack_handle_post_f_${sx > 0 ? 'l' : 'r'}`, [hx, hyBot, 0.048 * S], [hx, hyTop, 0.048 * S], 0.008 * S, matReelMetal, { embed: 0.006 * S, radialSeg: 10, parent: animGroup });
      makeStrutBetween(`deck_rack_handle_post_b_${sx > 0 ? 'l' : 'r'}`, [hx, hyBot, -0.068 * S], [hx, hyTop, -0.068 * S], 0.008 * S, matReelMetal, { embed: 0.006 * S, radialSeg: 10, parent: animGroup });
      makeStrutBetween(`deck_rack_handle_rail_${sx > 0 ? 'l' : 'r'}`, [hx, hyTop, 0.052 * S], [hx, hyTop, -0.072 * S], 0.0085 * S, matReelMetal, { embed: 0.004 * S, radialSeg: 10, parent: animGroup });
    }
  } else {
    // Compact Front-Panel Mini VU Meters on the lower control strip
    const miniW = L.innerW * 0.19;
    const miniH = 0.056 * S;
    addVuPod('front_vu_l', animGroup, -L.innerW * 0.09, L.ctrlY + 0.026 * S, L.faceZ + 0.014 * S, miniW, miniH, 0.016 * S, matVuL);
    addVuPod('front_vu_r', animGroup, L.innerW * 0.09, L.ctrlY + 0.026 * S, L.faceZ + 0.014 * S, miniW, miniH, 0.016 * S, matVuR);
  }

  // 8. Asymmetric Studio Focal Accent: Right-Side Headphone Jack + Hook
  const rJack = 0.010 * S;
  const jackGeo = makeLatheProfile([
    [0, 0], [rJack * 1.35, 0], [rJack * 1.35, 0.008 * S], [rJack * 0.9, 0.012 * S],
    [rJack * 0.9, 0.028 * S], [rJack * 0.5, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(12, 8));
  const jackMesh = makeMesh('deck_side_headphone_jack', jackGeo, matBrass);
  jackMesh.rotation.z = Math.PI * 0.5;
  jackMesh.position.set(-L.deckW * 0.5, L.ctrlY + 0.015 * S, 0.04 * S);
  animGroup.add(jackMesh);
  jackGeo.dispose();

  makeStrutBetween('deck_side_hook_stem', [-L.deckW * 0.5 + 0.006 * S, L.bodyBotY + L.bodyH * 0.72, 0.01 * S], [-L.deckW * 0.5 - 0.034 * S, L.bodyBotY + L.bodyH * 0.72, 0.01 * S], 0.006 * S, matDark, { embed: 0.004 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('deck_side_hook_tip', [-L.deckW * 0.5 - 0.032 * S, L.bodyBotY + L.bodyH * 0.715, 0.01 * S], [-L.deckW * 0.5 - 0.032 * S, L.bodyBotY + L.bodyH * 0.755, 0.01 * S], 0.006 * S, matBrass, { embed: 0.003 * S, radialSeg: 8, parent: animGroup });

  // 9. Back-3/4 Polish: Rear Ventilation Grille, Heatsink Fins, RCA Patch Jacks & Spec Plate
  const ventGeo = makeRecessedPanel(L.innerW * 0.76, L.bodyH * 0.34, 0.018 * S, 0.016 * S, 0.012 * S, 0.004 * S, { face: '-z' });
  const ventMesh = makeMesh('deck_rear_vent_bay', ventGeo, matDark);
  ventMesh.position.set(0, L.bodyBotY + L.bodyH * 0.72, -L.faceZ + 0.004 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const finGeo = makeRoundedBox(L.innerW * 0.68, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 5; i++) {
    const fin = makeMesh(`deck_rear_heatsink_${i + 1}`, finGeo, matReelMetal);
    fin.position.set(0, L.bodyBotY + L.bodyH * (0.62 + i * 0.048), -L.faceZ - 0.004 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const ioPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.76, L.bodyH * 0.24, 0.014 * S, 0.004 * S, 1, 2.4));
  const ioPlate = makeMesh('deck_rear_io_plate', ioPlateGeo, matFace);
  ioPlate.position.set(0, L.bodyBotY + L.bodyH * 0.24, -L.faceZ - 0.002 * S);
  animGroup.add(ioPlate);
  ioPlateGeo.dispose();

  const rRca = 0.008 * S;
  const rcaGeo = makeLatheProfile([
    [0, 0], [rRca * 1.2, 0], [rRca * 1.2, 0.008 * S], [rRca * 0.82, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(10, 8));
  for (let i = 0; i < 4; i++) {
    const rx = -L.innerW * 0.28 + i * (0.032 * S);
    const rcaMat = i % 2 === 0 ? matRec : matBrass;
    const rca = makeMesh(`deck_rear_rca_${i + 1}`, rcaGeo, rcaMat);
    rca.rotation.x = -Math.PI * 0.5;
    rca.position.set(rx, L.bodyBotY + L.bodyH * 0.24, -L.faceZ - 0.008 * S);
    animGroup.add(rca);
  }
  rcaGeo.dispose();

  mountSurfaceDecal('deck_rear_spec_plate', ioPlate, matRearPlate, [L.innerW * 0.34, L.bodyH * 0.18], {
    face: '-z', offsetUV: [L.innerW * 0.16, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 10. Hardware Sockets & Analytical Colliders
  const topStackY = L.hasMeterBridge ? L.bodyTopY + L.bridgeH + 0.012 * S : L.bodyTopY + 0.016 * S;
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [drwW * 0.16, -drwH * 0.18, -drwD * 0.46], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.deckW * 0.5 - 0.036 * S, L.ctrlY + 0.015 * S, 0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, coreMesh, upperFace], {
    name: 'col_deck_cabinet',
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