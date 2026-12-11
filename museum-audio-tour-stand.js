// Asset: museum_audio_tour_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center
// Interactive museum audio-guide charging stand with docked handsets, backlit 512px kiosk header, sliding supply drawer & brochure rack.

export const meta = {
  id: 'museum_audio_tour_stand',
  name: 'Museum Audio Tour Stand',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.60,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_kiosk', 'openable_drawer', 'audio_guide_dock', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'audio', 'tour', 'stand', 'kiosk', 'headphones', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top console deck center for exhibit maps, pamphlets, or small props',
    slot_1: 'Left audio guide charging bay for docking handsets or headsets',
    slot_2: 'Center audio guide charging bay for docking handsets or headsets',
    slot_3: 'Right audio guide charging bay for docking handsets or headsets',
    interior_socket: 'Inside sliding supply drawer for spare ear cushions, batteries, or guide cards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'gallery_marble', 'modern_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.02,
      step: 0.05
    },
    hasBrochureRack: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany & Brass Kiosk',
      values: { colorway: 'mahogany_brass', accentColor: '', standWidth: 0.78, hasBrochureRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gallery Pedestal',
      values: { colorway: 'modern_slate', accentColor: '', standWidth: 0.62, hasBrochureRack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Curatorial Station',
      values: { colorway: 'mahogany_brass', accentColor: '', standWidth: 1.02, hasBrochureRack: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Exhibit Mode',
      values: { colorway: 'modern_slate', accentColor: '#00E5FF', standWidth: 0.82, hasBrochureRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Marble Atrium Dock',
      values: { colorway: 'gallery_marble', accentColor: '#FF9E2C', standWidth: 0.92, hasBrochureRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'glass_artifact_vitrine',
    'exhibit_info_lectern',
    'gallery_bench_tufted'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'gallery_marble', 'modern_slate'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.62, 1.02, 0.78);
  const hasBrochureRack = options.hasBrochureRack !== undefined ? Boolean(options.hasBrochureRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, standWidth, hasBrochureRack, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mahogany_brass: {
      body: '#6E3F24', trim: '#D4A24C', dark: '#2E333B', handset: '#3A414A',
      velvet: '#7A2332', brochureA: '#2F6FD6', brochureB: '#D4A24C', brochureC: '#3B8C5A', glow: '#3FB950'
    },
    gallery_marble: {
      body: '#E6E2D8', trim: '#C89B3C', dark: '#3E4550', handset: '#495260',
      velvet: '#284B7A', brochureA: '#C93B4B', brochureB: '#2F6FD6', brochureC: '#D4A24C', glow: '#FF9E2C'
    },
    modern_slate: {
      body: '#3C4450', trim: '#B8C4D0', dark: '#232830', handset: '#525C6B',
      velvet: '#2A4D45', brochureA: '#00A8CC', brochureB: '#FF9E2C', brochureC: '#C93B4B', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const dockCount = standWidth < 0.72 ? 3 : (standWidth > 0.90 ? 5 : 4);
  const W = standWidth * S;
  const D = 0.48 * S;
  const footH = 0.022 * S;
  const plinthH = 0.072 * S;
  const deckY = 0.80 * S;
  const topThick = 0.044 * S;
  const bayH = 0.145 * S;
  const lowerH = deckY - topThick - bayH - (footH + plinthH);
  const lowerBaseY = footH + plinthH;
  const bayBotY = lowerBaseY + lowerH;
  const bayCenterY = bayBotY + bayH * 0.5;
  const sideCheekW = 0.056 * S;
  const drawerW = W - sideCheekW * 2 - 0.020 * S;
  const drawerH = bayH - 0.018 * S;
  const drawerD = D - 0.085 * S;
  const drawerStroke = 0.26 * S;
  const consoleSlopeH = 0.115 * S;
  const mastTopY = 1.46 * S;
  const headerW = Math.min(W * 0.86, 0.76 * S);
  const headerH = 0.34 * S;
  const headerCenterY = 1.24 * S;

  const L = strictLayout({
    S, W, D, footH, plinthH, deckY, topThick, bayH, lowerH, lowerBaseY, bayBotY, bayCenterY,
    sideCheekW, drawerW, drawerH, drawerD, drawerStroke, consoleSlopeH, mastTopY,
    headerW, headerH, headerCenterY, dockCount, hasBrochureRack
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const matBody = makeMat('mat_stand_body', colorway === 'gallery_marble' ? 'stone_mineral' : 'wood_natural', {
    color: pal.body, roughness: colorway === 'gallery_marble' ? 0.56 : 0.72, metalness: 0.03
  });
  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_stand_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matHandset = makeMat('mat_audio_handset', 'primary_surface', {
    color: pal.handset, roughness: 0.44, metalness: 0.08, microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#DDF3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBrochA = makeMat('mat_brochure_a', 'cloth_accent', { color: pal.brochureA, roughness: 0.68, metalness: 0.0 });
  const matBrochB = makeMat('mat_brochure_b', 'cloth_accent', { color: pal.brochureB, roughness: 0.68, metalness: 0.0 });
  const matBrochC = makeMat('mat_brochure_c', 'cloth_accent', { color: pal.brochureC, roughness: 0.68, metalness: 0.0 });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_decal', (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#132033');
    grad.addColorStop(1, '#1D334D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 8;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    ctx.fillStyle = '#D4A24C';
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AUDIO TOUR GUIDE', w * 0.5, 86, w - 72);

    ctx.fillStyle = '#9BD8F5';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('EN  |  MY  |  ZH  |  JP  |  FR', w * 0.5, 134, w - 80);

    const barCount = 18;
    const barW = 14;
    const gap = 8;
    const totalW = barCount * (barW + gap) - gap;
    const startX = (w - totalW) * 0.5;
    for (let i = 0; i < barCount; i++) {
      const bh = 22 + Math.abs(Math.sin(i * 0.68 + 0.5)) * 54;
      ctx.fillStyle = i % 3 === 0 ? '#00E5FF' : '#F2C14E';
      ctx.fillRect(startX + i * (barW + gap), 194 - bh * 0.5, barW, bh);
    }

    ctx.fillStyle = '#EBF6FF';
    ctx.font = '24px sans-serif';
    ctx.fillText('PICK UP HANDSET & DIAL EXHIBIT #01-99', w * 0.5, 268, w - 72);
  }, {
    width: 512, height: 320, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#385C7A', dayEmissiveIntensity: 0.24,
    nightEmissive: '#6ED4FF', nightEmissiveIntensity: 0.95
  });

  const matPlaqueDecal = makeCanvasDecal('mat_front_plaque_decal', (ctx, w, h) => {
    ctx.fillStyle = '#2B2218';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#F5D68A';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GALLERY AUDIO STATION', w * 0.5, 48, w - 36);
    ctx.fillStyle = '#D8C7A0';
    ctx.font = '18px sans-serif';
    ctx.fillText('RETURN DEVICE TO CHARGING BAY', w * 0.5, 84, w - 36);
  }, { width: 320, height: 112, roughness: 0.28, metalness: 0.42 });

  const matKeypadDecal = makeCanvasDecal('mat_handset_keypad_decal', (ctx, w, h) => {
    ctx.fillStyle = '#1E242D';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0F2B3A';
    ctx.fillRect(16, 14, w - 32, 40);
    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('CH 04', w * 0.5, 43, w - 44);
    ctx.fillStyle = '#C9D3DE';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        ctx.fillRect(20 + c * 32, 68 + r * 28, 22, 18);
      }
    }
  }, { width: 128, height: 192, roughness: 0.34, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
    if (matByName.mat_audio_handset) matByName.mat_audio_handset.color.set(p.handset);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_brochure_a) matByName.mat_brochure_a.color.set(p.brochureA);
    if (matByName.mat_brochure_b) matByName.mat_brochure_b.color.set(p.brochureB);
    if (matByName.mat_brochure_c) matByName.mat_brochure_c.color.set(p.brochureC);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(g);
      setDayEmissive(matByName.mat_stand_glow, g, 0.22);
      setNightEmissive(matByName.mat_stand_glow, g, 1.45);
    }
    if (matByName.mat_kiosk_screen_decal) {
      setDayEmissive(matByName.mat_kiosk_screen_decal, '#385C7A', 0.24);
      setNightEmissive(matByName.mat_kiosk_screen_decal, '#6ED4FF', 0.95);
    }
  });

  // 1. Stepped Plinth & Leveling Feet
  const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.W * 0.5 - 0.045 * S), 0, sz * (L.D * 0.5 - 0.045 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh('stand_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.056 * S, L.plinthH, L.D + 0.056 * S, 0.014 * S, 2, smooth)), matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);

  const plinthTrim = makeMesh('stand_plinth_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.024 * S, 0.020 * S, L.D + 0.024 * S, 0.006 * S, 1, smooth)), matTrim);
  plinthTrim.position.set(0, L.lowerBaseY + 0.004 * S, 0);
  animGroup.add(plinthTrim);

  // 2. Lower Pedestal Carcass (Front Wainscot + Rear Service Panel)
  const lowerBody = markNamedPart(makeMesh('stand_lower_carcass', makeRoundedBox(L.W, L.lowerH + 0.012 * S, L.D, 0.016 * S, 2, smooth), matBody));
  lowerBody.position.set(0, L.lowerBaseY + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);

  const frontWainscot = markNamedPart(makeMesh('stand_front_wainscot', makeRecessedPanel(L.W - 0.09 * S, L.lowerH - 0.08 * S, 0.032 * S, 0.036 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }), matBody));
  frontWainscot.position.set(0, L.lowerBaseY + L.lowerH * 0.5, L.D * 0.5 + 0.004 * S);
  animGroup.add(frontWainscot);

  const plaqueW = Math.min(L.W * 0.62, 0.42 * S);
  const plaqueH = 0.135 * S;
  const plaqueFrame = markNamedPart(makeMesh('stand_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.006 * S, 1, 2.8)), matTrim));
  mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0.03 * S, 0], animGroup);
  mountSurfaceDecal('stand_front_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.82], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Service Panel, Louvers & Power Cable Grommet (-Z Face)
  const rearService = markNamedPart(makeMesh('stand_rear_service_panel', makeRecessedPanel(L.W - 0.10 * S, L.lowerH - 0.08 * S, 0.032 * S, 0.034 * S, 0.018 * S, 0.007 * S, { upAxis: '-z' }), matDark));
  rearService.position.set(0, L.lowerBaseY + L.lowerH * 0.5, -L.D * 0.5 - 0.004 * S);
  animGroup.add(rearService);

  const louverW = L.W - 0.24 * S;
  const louverGeo = makeRoundedBox(louverW, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`stand_rear_louver_${i + 1}`, louverGeo, matTrim);
    slat.position.set(0, L.lowerBaseY + L.lowerH * 0.62 - i * 0.032 * S, -L.D * 0.5 - 0.012 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const thumbGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`stand_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, thumbGeo, matTrim);
      screw.rotation.x = Math.PI / 2;
      screw.position.set(sx * (L.W * 0.5 - 0.085 * S), L.lowerBaseY + L.lowerH * 0.5 + sy * (L.lowerH * 0.36), -L.D * 0.5 - 0.020 * S);
      animGroup.add(screw);
    }
  }
  thumbGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]], 10);
  const rearGrommet = makeMesh('stand_rear_cable_grommet', grommetGeo, matTrim);
  rearGrommet.rotation.x = -Math.PI / 2;
  rearGrommet.position.set(0, L.lowerBaseY + 0.09 * S, -L.D * 0.5 - 0.014 * S);
  animGroup.add(rearGrommet);
  grommetGeo.dispose();

  const powerCord = makeMesh('stand_rear_power_cord', makeTaperedTube([
    [0, L.lowerBaseY + 0.09 * S, -L.D * 0.5 - 0.024 * S],
    [0.03 * S, L.lowerBaseY + 0.02 * S, -L.D * 0.5 - 0.065 * S],
    [0.08 * S, 0.014 * S, -L.D * 0.5 - 0.055 * S],
    [0.02 * S, 0.012 * S, -L.D * 0.5 - 0.015 * S]
  ], 0.008 * S, 16, 8), matDark);
  animGroup.add(powerCord);

  // 3. Upper Open Drawer Bay (Side Cheeks + Rear Wall) & Prismatic Sliding Supply Drawer
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`stand_bay_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.sideCheekW, L.bayH + 0.012 * S, L.D, 0.010 * S, 2, smooth), matBody);
    cheek.position.set(sgn * (L.W * 0.5 - L.sideCheekW * 0.5), L.bayCenterY, 0);
    animGroup.add(cheek);
  }
  const bayBack = makeMesh('stand_bay_back', makeRoundedBox(L.W - L.sideCheekW * 1.6, L.bayH + 0.012 * S, 0.044 * S, 0.008 * S, 1, smooth), matBody);
  bayBack.position.set(0, L.bayCenterY, -L.D * 0.5 + 0.022 * S);
  animGroup.add(bayBack);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.bayCenterY, L.D * 0.5 - 0.02 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('stand_supply_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matBody));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerLiner = makeMesh('stand_drawer_velvet_liner', makeRoundedBox(L.drawerW - 0.046 * S, 0.010 * S, L.drawerD - 0.046 * S, 0.003 * S, 1, 2.5), matVelvet);
  drawerLiner.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);
  const drawerFront = makeMesh('stand_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.028 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, smooth)), matBody);
  drawerFront.position.set(0, 0, 0.014 * S);
  const drawerPull = makeMesh('stand_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.8)), matTrim);
  drawerPull.position.set(0, 0, 0.032 * S);
  drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull);

  // Spare earpad rings & battery cartridges inside drawer
  const earpadGeo = new THREE.TorusGeometry(0.034 * S, 0.011 * S, 8, 14);
  for (let i = 0; i < 3; i++) {
    const pad = makeMesh(`drawer_spare_earpad_${i + 1}`, earpadGeo, matVelvet);
    pad.rotation.x = Math.PI / 2;
    pad.position.set(-L.drawerW * 0.24 + i * 0.088 * S, -L.drawerH * 0.16, -L.drawerD * 0.48 + (i % 2) * 0.03 * S);
    drawerOff.add(pad);
  }
  earpadGeo.dispose();

  const battGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.088 * S, 0.006 * S, 1, 2.6);
  for (let b = 0; b < 2; b++) {
    const batt = makeMesh(`drawer_spare_battery_${b + 1}`, battGeo, matHandset);
    batt.position.set(L.drawerW * 0.22, -L.drawerH * 0.14 + b * 0.028 * S, -L.drawerD * 0.46);
    batt.rotation.y = (b === 0 ? 0.04 : -0.06);
    drawerOff.add(batt);
  }
  battGeo.dispose();

  // 4. Console Deck (y = 0.80 * S) & Angled Charging Dock Bay
  const deckMesh = markNamedPart(makeMesh('stand_console_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.048 * S, L.topThick, L.D + 0.048 * S, 0.014 * S, 2, smooth)), matBody));
  deckMesh.position.set(0, L.deckY - L.topThick * 0.5, 0);
  animGroup.add(deckMesh);

  const deckRim = makeMesh('stand_deck_brass_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.056 * S, 0.014 * S, L.D + 0.056 * S, 0.005 * S, 1, 2.8)), matTrim);
  deckRim.position.set(0, L.deckY - L.topThick + 0.004 * S, 0);
  animGroup.add(deckRim);

  const dockTrayW = L.W - 0.06 * S;
  const dockTrayD = 0.24 * S;
  const dockTray = markNamedPart(makeMesh('stand_charging_dock_tray', makeRecessedPanel(dockTrayW, 0.056 * S, dockTrayD, 0.024 * S, 0.034 * S, 0.008 * S, { upAxis: '+y' }), matDark));
  dockTray.position.set(0, L.deckY + 0.022 * S, 0.055 * S);
  dockTray.rotation.x = 0.14;
  animGroup.add(dockTray);

  // Individual Charging Cradles + Audio Guide Handsets + Glowing Status LEDs
  const handsetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.148 * S, 0.026 * S, 0.010 * S, 2, 2.3));
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.046 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const ledGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const slotSpan = dockTrayW - 0.12 * S;

  for (let i = 0; i < L.dockCount; i++) {
    const frac = L.dockCount === 1 ? 0.5 : i / (L.dockCount - 1);
    const sx = -slotSpan * 0.5 + frac * slotSpan;
    const sz = 0.055 * S;

    const cradle = makeMesh(`dock_cradle_${i + 1}`, cradleGeo, matTrim);
    cradle.position.set(sx, L.deckY + 0.044 * S, sz);
    cradle.rotation.x = -0.18;
    animGroup.add(cradle);

    const led = makeMesh(`dock_status_led_${i + 1}`, ledGeo, matGlow, false);
    led.position.set(sx, L.deckY + 0.054 * S, sz + 0.024 * S);
    animGroup.add(led);

    const handset = markNamedPart(makeMesh(`audio_handset_${i + 1}`, handsetGeo, matHandset));
    handset.position.set(sx, L.deckY + 0.112 * S, sz - 0.006 * S);
    handset.rotation.set(-0.22, (rand() - 0.5) * 0.05, 0);
    animGroup.add(handset);

    mountSurfaceDecal(`handset_keypad_${i + 1}`, handset, matKeypadDecal, [0.044 * S, 0.088 * S], {
      face: '+z', surfaceOffset: 0.0035 * S, offsetUV: [0, -0.010 * S], parent: animGroup
    });

    const earGrill = makeMesh(`handset_speaker_${i + 1}`, makeRoundedBox(0.032 * S, 0.012 * S, 0.008 * S, 0.004 * S, 1, 2.4), matTrim);
    earGrill.position.set(sx, L.deckY + 0.166 * S, sz - 0.006 * S);
    earGrill.rotation.x = -0.22;
    animGroup.add(earGrill);
  }
  handsetGeo.dispose(); cradleGeo.dispose(); ledGeo.dispose();

  // 5. Twin Brass Header Stanchions & Backlit 512px Kiosk Display Signboard
  const postX = L.headerW * 0.36;
  const postZ = -L.D * 0.5 + 0.085 * S;
  const collarGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.030 * S, 0.024 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * postX;
    const collar = makeMesh(`stand_mast_collar_${tag}`, collarGeo, matTrim);
    collar.position.set(px, L.deckY - 0.004 * S, postZ);
    animGroup.add(collar);

    makeStrutBetween(`stand_mast_post_${tag}`, [px, L.deckY, postZ], [px, L.headerCenterY + L.headerH * 0.36, postZ], 0.016 * S, matTrim, {
      parent: animGroup, embed: 0.016 * S, radialSeg: 12
    });
  }
  collarGeo.dispose();

  const headerHousing = markNamedPart(makeMesh('kiosk_header_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, 0.056 * S, 0.016 * S, 2, smooth)), matDark));
  headerHousing.position.set(0, L.headerCenterY, postZ + 0.016 * S);
  animGroup.add(headerHousing);

  const headerBezel = makeMesh('kiosk_header_bezel', makeRecessedPanel(L.headerW - 0.016 * S, L.headerH - 0.016 * S, 0.026 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
  headerBezel.position.set(0, L.headerCenterY, postZ + 0.038 * S);
  animGroup.add(headerBezel);

  const screenPlate = makeMesh('kiosk_screen_plate', makeRoundedBox(L.headerW - 0.074 * S, L.headerH - 0.074 * S, 0.008 * S, 0.002 * S, 1, 2.4), matDark);
  screenPlate.position.set(0, L.headerCenterY, postZ + 0.038 * S);
  animGroup.add(screenPlate);

  mountSurfaceDecal('kiosk_screen_graphics', screenPlate, matScreenDecal, [L.headerW - 0.080 * S, L.headerH - 0.080 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const screenGlass = makeMesh('kiosk_screen_glass', makeRoundedBox(L.headerW - 0.072 * S, L.headerH - 0.072 * S, 0.005 * S, 0.002 * S, 1, 2.4), matGlass, false);
  screenGlass.position.set(0, L.headerCenterY, postZ + 0.052 * S);
  animGroup.add(screenGlass);

  const rearHeaderPlate = makeMesh('kiosk_header_rear_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.headerW - 0.08 * S, L.headerH - 0.08 * S, 0.014 * S, 0.006 * S, 1, 2.6)), matBody);
  rearHeaderPlate.position.set(0, L.headerCenterY, postZ - 0.014 * S);
  animGroup.add(rearHeaderPlate);

  const accentStrip = makeMesh('kiosk_header_glow_strip', makeRoundedBox(L.headerW - 0.06 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
  accentStrip.position.set(0, L.headerCenterY - L.headerH * 0.5 - 0.004 * S, postZ + 0.034 * S);
  animGroup.add(accentStrip);

  // 6. Top Sculpted 3D Headphone Finial Signifier
  const finialStem = makeMesh('header_finial_stem', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.018 * S, 0.034 * S], [0.014 * S, 0.052 * S], [0, 0.052 * S]], 10), matTrim);
  finialStem.position.set(0, L.headerCenterY + L.headerH * 0.5 - 0.004 * S, postZ + 0.016 * S);
  animGroup.add(finialStem);

  const iconBaseY = L.headerCenterY + L.headerH * 0.5 + 0.056 * S;
  const iconBand = markNamedPart(makeMesh('header_headphone_arch', makeTaperedTube([
    [-0.068 * S, iconBaseY, postZ + 0.016 * S],
    [-0.064 * S, iconBaseY + 0.062 * S, postZ + 0.016 * S],
    [0, iconBaseY + 0.092 * S, postZ + 0.016 * S],
    [0.064 * S, iconBaseY + 0.062 * S, postZ + 0.016 * S],
    [0.068 * S, iconBaseY, postZ + 0.016 * S]
  ], 0.011 * S, 18, 8, { profile: 'strap', aspect: 1.5 }), matTrim));
  animGroup.add(iconBand);

  const cupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.054 * S, 0.044 * S, 0.012 * S, 2, 2.2));
  for (const sgn of [-1, 1]) {
    const cup = makeMesh(`header_headphone_cup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matHandset);
    cup.position.set(sgn * 0.068 * S, iconBaseY - 0.004 * S, postZ + 0.016 * S);
    const ring = makeMesh(`header_headphone_glow_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12), matGlow, false);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(sgn * 0.083 * S, iconBaseY - 0.004 * S, postZ + 0.016 * S);
    animGroup.add(cup, ring);
  }
  cupGeo.dispose();

  // 7. Side-Mounted Brochure Rack & Opposite Headphone Hook (Hero Asymmetry)
  if (L.hasBrochureRack) {
    const rackX = L.W * 0.5 + 0.042 * S;
    const rackY = L.lowerBaseY + L.lowerH * 0.64;
    const rackPocket = markNamedPart(makeMesh('side_brochure_pocket', makeRecessedPanel(0.072 * S, 0.22 * S, 0.20 * S, 0.014 * S, 0.18 * S, 0.006 * S, { upAxis: '+y' }), matTrim));
    rackPocket.position.set(rackX, rackY, 0.02 * S);
    animGroup.add(rackPocket);

    const brochMats = [matBrochA, matBrochB, matBrochC];
    const brochGeo = makeRoundedBox(0.010 * S, 0.22 * S, 0.145 * S, 0.003 * S, 1, 2.4);
    for (let b = 0; b < 3; b++) {
      const leaflet = makeMesh(`side_brochure_leaflet_${b + 1}`, brochGeo, brochMats[b]);
      leaflet.position.set(rackX - 0.014 * S + b * 0.014 * S, rackY + 0.048 * S + b * 0.008 * S, 0.02 * S + (b - 1) * 0.016 * S);
      leaflet.rotation.set((b - 1) * 0.06, 0, -0.05 - b * 0.03);
      animGroup.add(leaflet);
    }
    brochGeo.dispose();

    const hookX = -L.W * 0.5;
    const hookY = L.bayCenterY - 0.02 * S;
    const hookArm = markNamedPart(makeMesh('side_headphone_hook', makeTaperedTube([
      [hookX + 0.012 * S, hookY, 0.02 * S],
      [hookX - 0.055 * S, hookY, 0.02 * S],
      [hookX - 0.068 * S, hookY + 0.026 * S, 0.02 * S]
    ], 0.009 * S, 12, 8), matTrim));
    animGroup.add(hookArm);

    const demoBand = makeMesh('hanging_demo_headband', makeTaperedTube([
      [hookX - 0.052 * S, hookY - 0.012 * S, -0.045 * S],
      [hookX - 0.052 * S, hookY - 0.065 * S, -0.062 * S],
      [hookX - 0.052 * S, hookY - 0.125 * S, -0.046 * S]
    ], 0.008 * S, 12, 8), matHandset);
    const demoBandB = makeMesh('hanging_demo_headband_b', makeTaperedTube([
      [hookX - 0.052 * S, hookY - 0.012 * S, 0.085 * S],
      [hookX - 0.052 * S, hookY - 0.065 * S, 0.102 * S],
      [hookX - 0.052 * S, hookY - 0.125 * S, 0.086 * S]
    ], 0.008 * S, 12, 8), matHandset);
    const demoArch = makeMesh('hanging_demo_arch', makeTaperedTube([
      [hookX - 0.052 * S, hookY - 0.012 * S, -0.045 * S],
      [hookX - 0.052 * S, hookY + 0.008 * S, 0.02 * S],
      [hookX - 0.052 * S, hookY - 0.012 * S, 0.085 * S]
    ], 0.010 * S, 12, 8, { profile: 'strap', aspect: 1.4 }), matVelvet);
    const demoCupGeo = makeRoundedBox(0.032 * S, 0.064 * S, 0.054 * S, 0.014 * S, 2, 2.2);
    const demoCupA = makeMesh('hanging_demo_earcup_a', demoCupGeo, matHandset);
    demoCupA.position.set(hookX - 0.052 * S, hookY - 0.135 * S, -0.046 * S);
    const demoCupB = makeMesh('hanging_demo_earcup_b', demoCupGeo, matHandset);
    demoCupB.position.set(hookX - 0.052 * S, hookY - 0.135 * S, 0.086 * S);
    animGroup.add(demoBand, demoBandB, demoArch, demoCupA, demoCupB);
    demoCupGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckY, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('slot_1', animGroup, [-slotSpan * 0.42, L.deckY + 0.05 * S, 0.055 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('slot_2', animGroup, [0, L.deckY + 0.05 * S, 0.055 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('slot_3', animGroup, [slotSpan * 0.42, L.deckY + 0.05 * S, 0.055 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

  addAutoCollider([plinthMesh, lowerBody, deckMesh], {
    name: 'col_stand_pedestal', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider([headerHousing, iconBand], {
    name: 'col_stand_header', type: 'box', parentNode: animGroup, layer: 'prop'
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