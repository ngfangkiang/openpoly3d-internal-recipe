// Asset: bakery_chalk_menu | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Cozy Artisan A-Frame Bakery Sidewalk Chalkboard Menu (Front+Back 512px Chalk Art, 3D Croissant Crest, Chalk Ledge, Optional Brass Lantern & Herb Planter)
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center | Forward: +Z

export const meta = {
  id: 'bakery_chalk_menu',
  name: 'Bakery Chalk Menu',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'street_signage', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['bakery', 'cafe', 'chalkboard', 'menu', 'sign', 'a_frame', 'shop', 'street', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest mount for small hanging charms, seasonal toppers, or status badges',
    slot_1: 'Front chalk ledge tray slot for extra chalk, miniature pastry props, or flyers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'parisian_espresso', 'sage_cottage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    hasTopLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPlanterBox: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Bistro Menu',
      values: { colorway: 'warm_oak', accentColor: '', boardWidth: 0.62, hasTopLantern: true, hasPlanterBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Board',
      values: { colorway: 'sage_cottage', accentColor: '', boardWidth: 0.50, hasTopLantern: false, hasPlanterBox: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boulangerie Easel',
      values: { colorway: 'parisian_espresso', accentColor: '#FF9E2C', boardWidth: 0.78, hasTopLantern: true, hasPlanterBox: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lantern Menu',
      values: { colorway: 'parisian_espresso', accentColor: '#FF9E2C', boardWidth: 0.66, hasTopLantern: true, hasPlanterBox: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Garden Herb Menu Stand',
      values: { colorway: 'sage_cottage', accentColor: '#FFE082', boardWidth: 0.70, hasTopLantern: false, hasPlanterBox: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bakery_pastry_display_case',
    'cafe_bistro_table_set',
    'striped_bakery_awning',
    'wicker_baguette_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'parisian_espresso', 'sage_cottage'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.50, 0.78, 0.62);
  const hasTopLantern = options.hasTopLantern !== undefined ? Boolean(options.hasTopLantern) : true;
  const hasPlanterBox = options.hasPlanterBox !== undefined ? Boolean(options.hasPlanterBox) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTopLantern, hasPlanterBox, nightMode, scale: scaleVal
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
    warm_oak:          { wood: '#9C6B3F', woodDark: '#6E4726', slate: '#262B30', brass: '#D4A24C', iron: '#3A414A', pastry: '#E3A44B', foliage: '#4E8F52', blossom: '#F4A6B8', glow: '#FF9E2C' },
    parisian_espresso: { wood: '#5A3A22', woodDark: '#3B2415', slate: '#1F2429', brass: '#E2B454', iron: '#2B3038', pastry: '#E8AC52', foliage: '#3B7A4A', blossom: '#FFF2CC', glow: '#FFAD42' },
    sage_cottage:      { wood: '#6F8F72', woodDark: '#4D6B50', slate: '#283034', brass: '#D4A85A', iron: '#3E464E', pastry: '#E5A850', foliage: '#5AA458', blossom: '#FF9EAA', glow: '#FFE082' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const splayRad = 14.5 * Math.PI / 180;
  const cosS = Math.cos(splayRad);
  const sinS = Math.sin(splayRad);
  const frameW = boardWidth * S;
  const panelH = 0.80 * S;
  const frameD = 0.044 * S;
  const borderW = 0.052 * S;
  const recessDepth = 0.022 * S;
  const slateD = 0.010 * S;
  const legW = 0.046 * S;
  const legExtH = 0.24 * S;
  const legLen = panelH + legExtH;
  const footH = 0.024 * S;
  const hingeY = footH + legLen * cosS;
  const footZ = legLen * sinS;
  const legX = frameW * 0.5 - legW * 0.5;
  const crestH = 0.16 * S;
  const stayFrac = 0.64;
  const stayY = hingeY - legLen * stayFrac * cosS;
  const stayZ = legLen * stayFrac * sinS;
  const planterFrac = 0.82;
  const planterY = hingeY - legLen * planterFrac * cosS;
  const planterZHalf = legLen * planterFrac * sinS;
  const planterW = Math.max(0.26 * S, frameW - legW * 2 - 0.024 * S);
  const planterD = Math.max(0.14 * S, planterZHalf * 2 - frameD - 0.036 * S);
  const planterH = 0.125 * S;

  const L = strictLayout({
    S, splayRad, cosS, sinS, frameW, panelH, frameD, borderW, recessDepth, slateD,
    legW, legExtH, legLen, footH, hingeY, footZ, legX, crestH,
    stayFrac, stayY, stayZ, planterFrac, planterY, planterZHalf, planterW, planterD, planterH,
    hasTopLantern, hasPlanterBox
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_menu_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_menu_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.03
  });
  const matSlate = makeMat('mat_menu_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02
  });
  const matBrass = makeMat('mat_menu_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_menu_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPastry = makeMat('mat_menu_pastry', 'primary_surface', {
    color: pal.pastry, roughness: 0.44, metalness: 0.04
  });
  const matChalkWhite = makeMat('mat_chalk_white', 'secondary_trim', {
    color: '#F5F2EA', roughness: 0.90, metalness: 0.0
  });
  const matChalkPink = makeMat('mat_chalk_pink', 'secondary_trim', {
    color: '#F6B2C0', roughness: 0.90, metalness: 0.0
  });
  const matChalkGold = makeMat('mat_chalk_gold', 'secondary_trim', {
    color: '#F7DC88', roughness: 0.90, metalness: 0.0
  });
  const matFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
    color: '#343A40', roughness: 0.89, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: '#4A3425', roughness: 0.92, metalness: 0.0
  });
  const matFoliage = makeMat('mat_planter_foliage', 'cloth_accent', {
    color: pal.foliage, roughness: 0.82, metalness: 0.02
  });
  const matBlossom = makeMat('mat_planter_blossom', 'secondary_trim', {
    color: pal.blossom, roughness: 0.56, metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF8E8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matBulb = makeMat('mat_lantern_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_menu_wood) matByName.mat_menu_wood.color.set(p.wood);
    if (matByName.mat_menu_wood_dark) matByName.mat_menu_wood_dark.color.set(p.woodDark);
    if (matByName.mat_menu_slate) matByName.mat_menu_slate.color.set(p.slate);
    if (matByName.mat_menu_brass) matByName.mat_menu_brass.color.set(p.brass);
    if (matByName.mat_menu_iron) matByName.mat_menu_iron.color.set(p.iron);
    if (matByName.mat_menu_pastry) matByName.mat_menu_pastry.color.set(p.pastry);
    if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
    if (matByName.mat_planter_blossom) matByName.mat_planter_blossom.color.set(p.blossom);
    if (matByName.mat_lantern_bulb) {
      matByName.mat_lantern_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_bulb, gHex, 1.65);
    }
  });

  const matFrontDecal = makeCanvasDecal('mat_chalk_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(248, 244, 232, 0.78)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.setLineDash([7, 7]);
    ctx2d.lineWidth = 2;
    ctx2d.strokeStyle = 'rgba(247, 220, 136, 0.65)';
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.setLineDash([]);

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#F7DC88';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('FRESH BAKERY', w * 0.5, 92, w - 88);

    ctx2d.fillStyle = '#F6B2C0';
    ctx2d.font = 'italic bold 24px Georgia, serif';
    ctx2d.fillText("TODAY'S SPECIALS", w * 0.5, 132, w - 96);

    ctx2d.strokeStyle = '#F5F2EA';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 152);
    ctx2d.lineTo(w - 64, 152);
    ctx2d.stroke();

    // Hand-drawn chalk croissant emblem
    ctx2d.save();
    ctx2d.translate(w * 0.5, 204);
    ctx2d.strokeStyle = '#F7DC88';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(0, 12, 34, Math.PI * 1.12, Math.PI * 1.88);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(0, 26, 22, Math.PI * 1.16, Math.PI * 1.84);
    ctx2d.stroke();
    ctx2d.restore();

    const items = [
      ['Butter Croissant', '$3.50'],
      ['Country Sourdough', '$6.00'],
      ['Honey Brioche', '$4.50'],
      ['Cinnamon Roll', '$4.00'],
      ['Cafe Latte', '$3.80']
    ];
    ctx2d.font = 'bold 26px sans-serif';
    items.forEach(([label, price], idx) => {
      const y = 278 + idx * 54;
      ctx2d.textAlign = 'left';
      ctx2d.fillStyle = '#F5F2EA';
      ctx2d.fillText(label, 52, y, w - 180);
      ctx2d.textAlign = 'right';
      ctx2d.fillStyle = '#F7DC88';
      ctx2d.fillText(price, w - 52, y, 108);
      ctx2d.strokeStyle = 'rgba(245, 242, 234, 0.25)';
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(52, y + 14);
      ctx2d.lineTo(w - 52, y + 14);
      ctx2d.stroke();
    });

    ctx2d.fillStyle = 'rgba(246, 178, 192, 0.22)';
    ctx2d.fillRect(54, h - 98, w - 108, 48);
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('BAKED WARM DAILY', w * 0.5, h - 66, w - 124);
  }, { width: 512, height: 640, roughness: 0.88, metalness: 0.0 });

  const matBackDecal = makeCanvasDecal('mat_chalk_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(248, 244, 232, 0.72)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#F7DC88';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('COME ON IN!', w * 0.5, 118, w - 90);

    ctx2d.fillStyle = '#F6B2C0';
    ctx2d.font = 'italic bold 28px Georgia, serif';
    ctx2d.fillText('Coffee & Pastries', w * 0.5, 166, w - 96);

    // Chalk coffee cup illustration
    ctx2d.strokeStyle = '#F5F2EA';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.5 - 56, 238, 112, 92, [6, 6, 36, 36]);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 58, 282, 24, -Math.PI * 0.45, Math.PI * 0.45);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 78, 344);
    ctx2d.lineTo(w * 0.5 + 78, 344);
    ctx2d.stroke();
    // Steam wisps
    ctx2d.strokeStyle = 'rgba(247, 220, 136, 0.85)';
    ctx2d.lineWidth = 3.5;
    for (const sx of [-24, 0, 24]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + sx, 224);
      ctx2d.quadraticCurveTo(w * 0.5 + sx - 10, 204, w * 0.5 + sx + 4, 186);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F5F2EA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('OPEN 7AM - 6PM', w * 0.5, 434, w - 96);
    ctx2d.fillStyle = '#F7DC88';
    ctx2d.font = 'italic 24px Georgia, serif';
    ctx2d.fillText('Fresh From The Oven', w * 0.5, 488, w - 96);
    ctx2d.fillStyle = '#F6B2C0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('ARTISAN BREADS & CAKES', w * 0.5, 548, w - 96);
  }, { width: 512, height: 640, roughness: 0.88, metalness: 0.0 });

  // Helper to construct each half of the A-frame (front tilts -splayRad, back tilts +splayRad)
  const innerW = L.frameW - L.borderW * 2;
  const innerH = L.panelH - L.borderW * 2;
  const frontPanelGroup = makeGroup('front_board_group');
  frontPanelGroup.position.set(0, L.hingeY, 0);
  frontPanelGroup.rotation.x = -L.splayRad;
  animGroup.add(frontPanelGroup);

  const backPanelGroup = makeGroup('back_board_group');
  backPanelGroup.position.set(0, L.hingeY, 0);
  backPanelGroup.rotation.x = L.splayRad;
  animGroup.add(backPanelGroup);

  const frontFrameGeo = makeRecessedPanel(L.frameW, L.panelH, L.frameD, L.borderW, L.recessDepth, 0.009 * S, { upAxis: '+z' });
  const backFrameGeo = makeRecessedPanel(L.frameW, L.panelH, L.frameD, L.borderW, L.recessDepth, 0.009 * S, { upAxis: '-z' });
  const slateGeo = makeRoundedBox(innerW + 0.004 * S, innerH + 0.004 * S, L.slateD, 0.003 * S, 1, 2.6);
  const legGeo = makeRoundedBox(L.legW, L.legExtH + 0.04 * S, L.frameD - 0.004 * S, 0.009 * S, 1, smoothVal);
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.009 * S, 0.003 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  const panelCenterY = -L.panelH * 0.5;
  const frontFrame = markNamedPart(makeMesh('front_menu_frame', frontFrameGeo, matWood));
  frontFrame.position.set(0, panelCenterY, 0);
  frontPanelGroup.add(frontFrame);

  const frontSlate = markNamedPart(makeMesh('front_chalk_slate', slateGeo, matSlate));
  frontSlate.position.set(0, panelCenterY, 0.006 * S);
  frontPanelGroup.add(frontSlate);
  mountSurfaceDecal('front_chalk_menu_decal', frontSlate, matFrontDecal, [innerW * 0.94, innerH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: frontPanelGroup
  });

  const backFrame = markNamedPart(makeMesh('back_menu_frame', backFrameGeo, matWood));
  backFrame.position.set(0, panelCenterY, 0);
  backPanelGroup.add(backFrame);

  const backSlate = markNamedPart(makeMesh('back_chalk_slate', slateGeo, matSlate));
  backSlate.position.set(0, panelCenterY, -0.006 * S);
  backPanelGroup.add(backSlate);
  mountSurfaceDecal('back_chalk_menu_decal', backSlate, matBackDecal, [innerW * 0.94, innerH * 0.94], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: backPanelGroup
  });

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const fLeg = makeMesh(`front_leg_${tag}`, legGeo, matWoodDark);
    fLeg.position.set(sx * L.legX, -L.panelH - L.legExtH * 0.5 + 0.015 * S, 0);
    frontPanelGroup.add(fLeg);

    const bLeg = makeMesh(`back_leg_${tag}`, legGeo, matWoodDark);
    bLeg.position.set(sx * L.legX, -L.panelH - L.legExtH * 0.5 + 0.015 * S, 0);
    backPanelGroup.add(bLeg);

    for (const [cyIdx, cy] of [panelCenterY + L.panelH * 0.5 - 0.032 * S, panelCenterY - L.panelH * 0.5 + 0.032 * S].entries()) {
      const fBrk = makeMesh(`front_corner_plate_${tag}_${cyIdx}`, cornerBracketGeo, matBrass);
      fBrk.position.set(sx * (L.frameW * 0.5 - 0.032 * S), cy, L.frameD * 0.5 + 0.004 * S);
      frontPanelGroup.add(fBrk);

      const fRiv = makeMesh(`front_corner_rivet_${tag}_${cyIdx}`, rivetGeo, matBrass);
      fRiv.position.set(sx * (L.frameW * 0.5 - 0.032 * S), cy, L.frameD * 0.5 + 0.009 * S);
      frontPanelGroup.add(fRiv);

      const bBrk = makeMesh(`back_corner_plate_${tag}_${cyIdx}`, cornerBracketGeo, matBrass);
      bBrk.position.set(sx * (L.frameW * 0.5 - 0.032 * S), cy, -(L.frameD * 0.5 + 0.004 * S));
      backPanelGroup.add(bBrk);
    }
    void sideIdx;
  }

  frontFrameGeo.dispose(); backFrameGeo.dispose(); slateGeo.dispose(); legGeo.dispose(); cornerBracketGeo.dispose();

  // Floor-resting iron leveling shoes (flush at y = 0)
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.016 * S, L.footH, L.frameD + 0.020 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`leg_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(sx * L.legX, L.footH * 0.5, sz * L.footZ);
      animGroup.add(shoe);
    }
  }
  shoeGeo.dispose();

  // Top brass hinge barrels & mounting straps
  const rHinge = 0.015 * S;
  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S], [rHinge, -0.042 * S], [rHinge * 1.15, -0.032 * S],
    [rHinge, -0.022 * S], [rHinge, 0.022 * S], [rHinge * 1.15, 0.032 * S],
    [rHinge, 0.042 * S], [0, 0.042 * S]
  ], 12));
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.064 * S, 0.008 * S, 0.003 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.frameW * 0.34);
    const barrel = makeMesh(`top_hinge_barrel_${tag}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.hingeY + 0.004 * S, 0);
    animGroup.add(barrel);

    const strapF = makeMesh(`top_hinge_strap_f_${tag}`, hingeStrapGeo, matBrass);
    strapF.position.set(hx, -0.032 * S, L.frameD * 0.5 + 0.003 * S);
    frontPanelGroup.add(strapF);

    const strapB = makeMesh(`top_hinge_strap_b_${tag}`, hingeStrapGeo, matBrass);
    strapB.position.set(hx, -0.032 * S, -(L.frameD * 0.5 + 0.003 * S));
    backPanelGroup.add(strapB);
  }
  hingeBarrelGeo.dispose(); hingeStrapGeo.dispose();

  // Articulated brass folding side stays (left & right)
  const stayKnuckleGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xOut = sx * (L.frameW * 0.5 + 0.006 * S);
    const pFront = [xOut, L.stayY, L.stayZ];
    const pMid = [xOut + sx * 0.004 * S, L.stayY + 0.024 * S, 0];
    const pBack = [xOut, L.stayY, -L.stayZ];
    makeStrutBetween(`side_stay_front_${tag}`, pFront, pMid, 0.007 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
    makeStrutBetween(`side_stay_back_${tag}`, pMid, pBack, 0.007 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
    const knuckle = makeMesh(`side_stay_knuckle_${tag}`, stayKnuckleGeo, matIron);
    knuckle.position.set(pMid[0], pMid[1], pMid[2]);
    animGroup.add(knuckle);
  }
  stayKnuckleGeo.dispose();

  // Sculpted Bakery Arch Header Crest + 3D Croissant Emblem
  const crestHalfW = L.frameW * 0.44;
  const crestPts = [
    [-crestHalfW, 0],
    [crestHalfW, 0],
    [crestHalfW * 0.94, L.crestH * 0.42],
    [crestHalfW * 0.62, L.crestH * 0.84],
    [0, L.crestH],
    [-crestHalfW * 0.62, L.crestH * 0.84],
    [-crestHalfW * 0.94, L.crestH * 0.42]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('bakery_header_crest', crestGeo, matWoodDark));
  crestMesh.position.set(0, L.hingeY - 0.008 * S, 0);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  // Sculpted 3D croissant emblem on front & back of crest
  const croissPts = [];
  const croissRadii = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = -Math.PI * 0.44 + t * Math.PI * 0.88;
    const bulge = Math.sin(t * Math.PI);
    croissPts.push([Math.sin(ang) * 0.072 * S, Math.cos(ang) * 0.038 * S - 0.018 * S, 0]);
    croissRadii.push((0.008 + 0.017 * Math.pow(bulge, 0.72)) * S);
  }
  const croissantGeo = makeTaperedTube(croissPts, croissRadii, 16, 10, { capEnds: true });
  for (const sz of [-1, 1]) {
    const croiss = markNamedPart(makeMesh(`crest_croissant_${sz > 0 ? 'front' : 'back'}`, croissantGeo, matPastry));
    croiss.position.set(0, L.hingeY + L.crestH * 0.46, sz * 0.024 * S);
    animGroup.add(croiss);
  }
  croissantGeo.dispose();

  // Front wooden chalk ledge tray + chalk sticks + wooden eraser
  const ledgeW = L.frameW * 0.78;
  const ledgeD = 0.062 * S;
  const ledgeY = -L.panelH + 0.022 * S;
  const ledgeZ = L.frameD * 0.5 + ledgeD * 0.42;
  const ledgeGeo = makeRoundedBox(ledgeW, 0.020 * S, ledgeD, 0.005 * S, 1, smoothVal);
  const ledgeLipGeo = makeRoundedBox(ledgeW, 0.022 * S, 0.012 * S, 0.004 * S, 1, smoothVal);
  const chalkLedge = markNamedPart(makeMesh('chalk_ledge_tray', ledgeGeo, matWoodDark));
  chalkLedge.position.set(0, ledgeY, ledgeZ);
  frontPanelGroup.add(chalkLedge);

  const chalkLip = makeMesh('chalk_ledge_lip', ledgeLipGeo, matWood);
  chalkLip.position.set(0, ledgeY + 0.012 * S, ledgeZ + ledgeD * 0.5 - 0.006 * S);
  frontPanelGroup.add(chalkLip);
  ledgeGeo.dispose(); ledgeLipGeo.dispose();

  const rChalk = 0.007 * S;
  const chalkGeo = new THREE.CylinderGeometry(rChalk, rChalk, 0.068 * S, 8);
  const chalkDefs = [
    ['chalk_white', -ledgeW * 0.28, 0.004 * S, 0.08, matChalkWhite],
    ['chalk_pink', -ledgeW * 0.12, -0.006 * S, -0.06, matChalkPink],
    ['chalk_gold', 0.04 * S, 0.002 * S, 0.05, matChalkGold]
  ];
  for (const [cName, cx, czOff, cTilt, cMat] of chalkDefs) {
    const stick = makeMesh(cName, chalkGeo, cMat);
    stick.rotation.set(0, cTilt + (rand() - 0.5) * 0.08, Math.PI * 0.5);
    stick.position.set(cx, ledgeY + 0.010 * S + rChalk, ledgeZ + czOff);
    frontPanelGroup.add(stick);
  }
  chalkGeo.dispose();

  const eraserBodyGeo = makeRoundedBox(0.082 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.5);
  const eraserFeltGeo = makeRoundedBox(0.080 * S, 0.011 * S, 0.031 * S, 0.002 * S, 1, 2.5);
  const eraserX = ledgeW * 0.27;
  const eraserYaw = (rand() - 0.5) * 0.12;
  const eraserFelt = makeMesh('chalk_eraser_felt', eraserFeltGeo, matFelt);
  eraserFelt.position.set(eraserX, ledgeY + 0.010 * S + 0.0055 * S, ledgeZ - 0.002 * S);
  eraserFelt.rotation.y = eraserYaw;
  frontPanelGroup.add(eraserFelt);

  const eraserWood = markNamedPart(makeMesh('chalk_eraser_wood', eraserBodyGeo, matWood));
  eraserWood.position.set(eraserX, ledgeY + 0.010 * S + 0.011 * S + 0.010 * S, ledgeZ - 0.002 * S);
  eraserWood.rotation.y = eraserYaw;
  frontPanelGroup.add(eraserWood);
  eraserBodyGeo.dispose(); eraserFeltGeo.dispose();

  // Optional Structure 1: Top Wrought-Iron Gooseneck Bracket + Warm Bakery Lantern
  if (L.hasTopLantern) {
    const lanternGroup = markNamedPart(makeGroup('bakery_top_lantern'));
    const neckPts = [
      [0, L.hingeY + L.crestH - 0.015 * S, 0],
      [0, L.hingeY + L.crestH + 0.11 * S, -0.01 * S],
      [0, L.hingeY + L.crestH + 0.18 * S, 0.075 * S],
      [0, L.hingeY + L.crestH + 0.155 * S, 0.155 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8, { capEnds: true });
    const neckMesh = makeMesh('lantern_gooseneck_arm', neckGeo, matIron);
    lanternGroup.add(neckMesh);
    neckGeo.dispose();

    const scrollPts = [
      [0, L.hingeY + L.crestH + 0.045 * S, 0.006 * S],
      [0, L.hingeY + L.crestH + 0.075 * S, 0.062 * S],
      [0, L.hingeY + L.crestH + 0.145 * S, 0.078 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, 0.0065 * S, 10, 6, { capEnds: true });
    lanternGroup.add(makeMesh('lantern_bracket_scroll', scrollGeo, matIron));
    scrollGeo.dispose();

    const lantX = 0;
    const lantTopY = L.hingeY + L.crestH + 0.155 * S;
    const lantZ = 0.155 * S;

    const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const ring = makeMesh('lantern_hang_ring', ringGeo, matBrass);
    ring.position.set(lantX, lantTopY - 0.010 * S, lantZ);
    lanternGroup.add(ring);
    ringGeo.dispose();

    const rLantern = 0.068 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.056 * S], [0.016 * S, 0.052 * S], [0.024 * S, 0.036 * S],
      [rLantern * 0.96, 0.010 * S], [rLantern * 1.06, 0.0], [rLantern * 0.85, -0.006 * S], [0, -0.006 * S]
    ], 12));
    const hood = makeMesh('lantern_brass_hood', hoodGeo, matBrass);
    hood.position.set(lantX, lantTopY - 0.072 * S, lantZ);
    lanternGroup.add(hood);
    hoodGeo.dispose();

    const glassH = 0.092 * S;
    const glassGeo = makeLatheProfile([
      [0, glassH * 0.5], [rLantern * 0.72, glassH * 0.5], [rLantern * 0.78, 0],
      [rLantern * 0.62, -glassH * 0.5], [0, -glassH * 0.5]
    ], 12);
    const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    glassMesh.position.set(lantX, lantTopY - 0.074 * S - glassH * 0.5, lantZ);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    const rBulb = 0.024 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
    const bulbMesh = markNamedPart(makeMesh('lantern_emissive_bulb', bulbGeo, matBulb, false));
    bulbMesh.position.set(lantX, lantTopY - 0.074 * S - glassH * 0.44, lantZ);
    lanternGroup.add(bulbMesh);
    bulbGeo.dispose();

    const baseCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.006 * S], [rLantern * 0.68, 0.006 * S], [rLantern * 0.56, -0.012 * S],
      [0.016 * S, -0.026 * S], [0, -0.034 * S]
    ], 12));
    const baseCup = makeMesh('lantern_brass_base', baseCupGeo, matBrass);
    baseCup.position.set(lantX, lantTopY - 0.074 * S - glassH, lantZ);
    lanternGroup.add(baseCup);
    baseCupGeo.dispose();

    animGroup.add(lanternGroup);
  }

  // Optional Structure 2: Lower A-Frame Rustic Herb & Flower Planter Box
  if (L.hasPlanterBox) {
    const planterGroup = markNamedPart(makeGroup('bakery_herb_planter'));
    // Twin support crossbars bridging front & rear legs
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const xBar = sx * (L.legX - 0.010 * S);
      makeStrutBetween(
        `planter_crossbar_${tag}`,
        [xBar, L.planterY - L.planterH * 0.42, L.planterZHalf],
        [xBar, L.planterY - L.planterH * 0.42, -L.planterZHalf],
        0.014 * S,
        matWoodDark,
        { embed: 0.014 * S, parent: planterGroup }
      );
    }

    const boxGeo = makeRecessedPanel(L.planterW, L.planterH, L.planterD, 0.022 * S, L.planterH * 0.55, 0.007 * S, { upAxis: '+y' });
    const boxMesh = makeMesh('planter_wood_box', boxGeo, matWood);
    boxMesh.position.set(0, L.planterY, 0);
    planterGroup.add(boxMesh);
    boxGeo.dispose();

    const soilGeo = makeSmoothBlob(L.planterW * 0.24, {
      wSeg: 10, hSeg: 6, amp: 0.05, freq: 2.8,
      scaleX: 1.72, scaleY: 0.22, scaleZ: (L.planterD * 0.42) / (L.planterW * 0.24), seed: 19
    });
    const soilMesh = makeMesh('planter_soil_bed', soilGeo, matSoil);
    soilMesh.position.set(0, L.planterY + L.planterH * 0.30, 0);
    planterGroup.add(soilMesh);
    soilGeo.dispose();

    const herbPositions = [
      [-L.planterW * 0.28, 0.012 * S],
      [0, -0.008 * S],
      [L.planterW * 0.28, 0.010 * S]
    ];
    const blossomGeo = new THREE.SphereGeometry(0.014 * S, 7, 6);
    herbPositions.forEach(([hx, hz], hIdx) => {
      const clump = makeGroundFoliageClump(`planter_herb_clump_${hIdx}`, matFoliage, {
        blades: 7, width: 0.095 * S, height: 0.115 * S, tiltDeg: 22
      });
      clump.position.set(hx, L.planterY + L.planterH * 0.34, hz);
      clump.rotation.y = hIdx * 1.15;
      planterGroup.add(clump);

      const bloom = makeMesh(`planter_blossom_${hIdx}`, blossomGeo, matBlossom);
      bloom.position.set(hx + (hIdx - 1) * 0.012 * S, L.planterY + L.planterH * 0.34 + 0.095 * S, hz + 0.014 * S);
      planterGroup.add(bloom);
    });
    blossomGeo.dispose();

    animGroup.add(planterGroup);
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.hingeY + L.crestH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', frontPanelGroup, [0, ledgeY + 0.012 * S, ledgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bakery_chalk_menu',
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