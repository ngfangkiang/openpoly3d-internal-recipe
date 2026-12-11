// Asset: card_carving_base | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan card-carving pedestal with recessed cradle, hinged magnifier frame, sliding tool drawer, and optional chisel rack.
// Rig: hinge_mechanism (lid_pivot + drawer_tools_pivot) | Alignment: bottom-only

export const meta = {
  id: 'card_carving_base',
  name: 'Card Carving Base',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_container', 'customizable_colorway'],
  sceneTags: ['crafting', 'carving', 'card', 'bench', 'artisan', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed card carving bed for placing blank or enchanted cards',
    slot_1: 'Inside the sliding front tool drawer for spare chisels, wax seals, or ink vials',
    top_stack: 'Top center of the hinged alignment frame when closed for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'arcane_slate', 'gilded_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    hasToolRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Artisan Walnut Carving Base',
      values: { colorway: 'artisan_walnut', accentColor: '', baseWidth: 0.86, hasToolRack: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Carving Plinth',
      values: { colorway: 'arcane_slate', accentColor: '', baseWidth: 0.65, hasToolRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Guild Engraving Station',
      values: { colorway: 'gilded_jade', accentColor: '', baseWidth: 1.15, hasToolRack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Night Carving Altar',
      values: { colorway: 'arcane_slate', accentColor: '#00E5FF', baseWidth: 0.90, hasToolRack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Jade Base',
      values: { colorway: 'gilded_jade', accentColor: '#FF9E2C', baseWidth: 1.05, hasToolRack: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'engraving_chisel_set',
    'arcane_wax_seal_stamp',
    'carved_rune_deck_box',
    'artisan_magnifying_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'arcane_slate', 'gilded_jade'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseWidth = clamp(options.baseWidth, 0.65, 1.15, 0.86);
  const hasToolRack = options.hasToolRack !== undefined ? Boolean(options.hasToolRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseWidth, hasToolRack, openAmount, nightMode, scale: scaleVal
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
    artisan_walnut: { wood: '#7D4E2D', darkWood: '#52321C', slab: '#6A717D', brass: '#D4A24C', iron: '#3A414A', card: '#E8D8B9', rune: '#FF9E2C' },
    arcane_slate:   { wood: '#484E5A', darkWood: '#2F343E', slab: '#5B6472', brass: '#B8C4D0', iron: '#2A3038', card: '#D6DEE8', rune: '#00E5FF' },
    gilded_jade:    { wood: '#6B4226', darkWood: '#472B19', slab: '#3B6E5C', brass: '#E2B44B', iron: '#353C42', card: '#F2E7CF', rune: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const baseW = baseWidth * S;
  const baseH = 0.28 * S;
  const baseD = 0.62 * S;
  const footH = 0.042 * S;
  const slabW = baseW + 0.048 * S;
  const slabD = baseD + 0.048 * S;
  const slabH = 0.064 * S;
  const slabCenterY = footH + baseH + slabH * 0.5 - 0.008 * S;
  const slabTopY = slabCenterY + slabH * 0.5;
  const drawerW = baseW - 0.116 * S;
  const drawerH = baseH - 0.116 * S;
  const drawerD = baseD * 0.46;
  const drawerY = footH + baseH * 0.5;
  const drawerZ = baseD * 0.5 - drawerD * 0.5 - 0.004 * S;
  const drawerTravel = drawerD * 0.68;
  const cradleW = Math.min(baseW * 0.54, 0.46 * S);
  const cradleD = 0.44 * S;
  const cradleH = 0.042 * S;
  const cardX = hasToolRack ? -0.085 * S : 0;
  const cardZ = 0.02 * S;
  const cradleY = slabTopY + cradleH * 0.5 - 0.008 * S;
  const cardW = cradleW - 0.088 * S;
  const cardD = cradleD - 0.088 * S;
  const cardH = 0.016 * S;
  const cardY = cradleY - cradleH * 0.12 + cardH * 0.5 - 0.002 * S;
  const cardTopY = cardY + cardH * 0.5;
  const hingeY = cradleY + cradleH * 0.5;
  const hingeZ = cardZ - cradleD * 0.5;
  const frameThick = 0.022 * S;
  const frameBarW = 0.032 * S;
  const rRivet = 0.010 * S;
  const rLens = Math.min(cardW * 0.24, 0.068 * S);

  const L = strictLayout({
    S, smoothness, baseW, baseH, baseD, footH,
    slabW, slabD, slabH, slabCenterY, slabTopY,
    drawerW, drawerH, drawerD, drawerY, drawerZ, drawerTravel,
    cradleW, cradleD, cradleH, cardX, cardZ, cradleY,
    cardW, cardD, cardH, cardY, cardTopY,
    hingeY, hingeZ, frameThick, frameBarW, rRivet, rLens
  });

  const matWood = makeMat('mat_base_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_base_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matSlab = makeMat('mat_carving_slab', 'stone_mineral', {
    color: pal.slab, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCard = makeMat('mat_card_blank', 'primary_surface', {
    color: pal.card, roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matLens = makeMat('mat_lens_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matRune = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_base_wood) matByName.mat_base_wood.color.set(p.wood);
    if (matByName.mat_base_dark_wood) matByName.mat_base_dark_wood.color.set(p.darkWood);
    if (matByName.mat_carving_slab) matByName.mat_carving_slab.color.set(p.slab);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_card_blank) matByName.mat_card_blank.color.set(p.card);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_rune_core, gHex, 0.16);
      setNightEmissive(matByName.mat_rune_core, gHex, 1.35);
    }
  });

  // 1. Pedestal Body with Front Recessed Drawer Bay
  const baseBodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.048 * S, L.baseD * 0.52, 0.014 * S, { upAxis: '+z' });
  const baseBody = markNamedPart(makeMesh('carving_base_body', baseBodyGeo, matWood));
  baseBody.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseBody);
  baseBodyGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.012 * S, 2, L.smoothness, 0.88));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.baseH + 0.010 * S, 0.046 * S, 0.009 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`base_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(rivet);
    }

    const sideGrip = makeMesh(`base_side_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.046 * S, 0.010 * S, 8, 14), matIron);
    sideGrip.rotation.y = Math.PI / 2;
    sideGrip.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(sideGrip);
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // Rear Brass Maker's Plate for Back-3/4 Polish
  const rearPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.045 * S], [0.14 * S, 0.045 * S], [0.11 * S, -0.045 * S], [-0.11 * S, -0.045 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rearPlate = markNamedPart(makeMesh('base_rear_plate', rearPlateGeo, matBrass));
  rearPlate.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 2. Sliding Front Tool Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tools_pivot', animGroup, [0, L.drawerY, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerTravel] },
    defaultOpenRatio: openAmount * 0.65
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerTravel * 0.65]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.68, 0.008 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_tray', drawerBoxGeo, matDarkWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.026 * S, 0.007 * S, 2, L.smoothness));
  const drawerFront = markNamedPart(makeMesh('drawer_front_panel', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, L.drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullGeo = makeTaperedTube([
    [-0.068 * S, 0, L.drawerD * 0.5 + 0.014 * S],
    [-0.056 * S, 0, L.drawerD * 0.5 + 0.044 * S],
    [0.056 * S, 0, L.drawerD * 0.5 + 0.044 * S],
    [0.068 * S, 0, L.drawerD * 0.5 + 0.014 * S]
  ], 0.010 * S, 12, 8);
  const drawerPull = makeMesh('drawer_pull_handle', pullGeo, matBrass);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const spareBlankGeo = makeRoundedBox(0.11 * S, 0.014 * S, 0.16 * S, 0.004 * S, 1, 2.4);
  const spareBlank = makeMesh('drawer_spare_card_stack', spareBlankGeo, matCard);
  spareBlank.position.set(-L.drawerW * 0.22, -L.drawerH * 0.16, 0);
  spareBlank.rotation.y = (rand() - 0.5) * 0.08;
  drawerOffset.add(spareBlank);
  spareBlankGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_guild_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D27A';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARVING GUILD', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('drawer_guild_plaque', drawerFront, matPlaqueDecal, [Math.min(L.drawerW * 0.52, 0.28 * S), 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: drawerOffset
  });

  // 3. Beveled Stone Carving Workbed Slab
  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.016 * S, 2, L.smoothness, 0.96));
  const slabMesh = markNamedPart(makeMesh('carving_work_slab', slabGeo, matSlab));
  slabMesh.position.set(0, L.slabCenterY, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  // 4. Recessed Card Cradle, Clamps, Rune Gems & Engraved Hero Card
  const cradleGeo = makeRecessedPanel(L.cradleW, L.cradleH, L.cradleD, 0.036 * S, L.cradleH * 0.62, 0.010 * S, { upAxis: '+y' });
  const cradleMesh = markNamedPart(makeMesh('card_cradle_bed', cradleGeo, matDarkWood));
  cradleMesh.position.set(L.cardX, L.cradleY, L.cardZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.005 * S, 2, 2.3));
  const cardMesh = markNamedPart(makeMesh('carved_hero_card', cardGeo, matCard));
  cardMesh.position.set(L.cardX, L.cardY, L.cardZ);
  animGroup.add(cardMesh);
  cardGeo.dispose();

  const matCardArt = makeCanvasDecal('mat_card_art_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8D8B9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(44, 44, w - 88, h - 88);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.24, 0, Math.PI * 2);
    ctx2d.strokeStyle = '#52321C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? w * 0.21 : w * 0.085;
      const px = w * 0.5 + Math.cos(a) * r;
      const py = h * 0.46 + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fillStyle = '#B87333';
    ctx2d.fill();
    ctx2d.fillStyle = '#4A2E17';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANA I', w * 0.5, h * 0.82, w - 110);
  }, { width: 512, height: 512, roughness: 0.44, metalness: 0.14 });
  mountSurfaceDecal('card_engraving_art', cardMesh, matCardArt, [L.cardW * 0.90, L.cardD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = L.cardX + sx * (L.cradleW * 0.5 - 0.016 * S);
      const cz = L.cardZ + sz * (L.cradleD * 0.5 - 0.016 * S);
      const clampDog = makeMesh(`card_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBrass);
      clampDog.position.set(cx, L.cradleY + L.cradleH * 0.5 + 0.004 * S, cz);
      animGroup.add(clampDog);

      const runeGem = makeMesh(`cradle_rune_gem_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gemGeo, matRune, false);
      runeGem.position.set(cx, L.cradleY + L.cradleH * 0.5 + 0.022 * S, cz);
      animGroup.add(runeGem);
    }
  }
  clampGeo.dispose();
  gemGeo.dispose();

  // 5. Hinged Stencil & Magnifier Frame (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.cardX, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.38, 0, 0]
  });

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.056 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`frame_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(sx * (L.cradleW * 0.30), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeBarrelGeo.dispose();

  const sideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameBarW, L.frameThick, L.cradleD, 0.006 * S, 1, 2.4));
  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW - L.frameBarW * 1.8, L.frameThick, L.frameBarW, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const sBar = makeMesh(`stencil_frame_side_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matBrass);
    sBar.position.set(sx * (L.cradleW * 0.5 - L.frameBarW * 0.5), L.frameThick * 0.5 + 0.012 * S, L.cradleD * 0.5);
    lidOffset.add(sBar);
  }
  for (const [tag, zPos] of [['rear', L.frameBarW * 0.5], ['front', L.cradleD - L.frameBarW * 0.5]]) {
    const cBar = makeMesh(`stencil_frame_${tag}`, crossBarGeo, matBrass);
    cBar.position.set(0, L.frameThick * 0.5 + 0.012 * S, zPos);
    lidOffset.add(cBar);
  }
  sideBarGeo.dispose();
  crossBarGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.4));
  const liftTab = makeMesh('stencil_frame_lift_tab', liftTabGeo, matIron);
  liftTab.position.set(0, L.frameThick * 0.5 + 0.012 * S, L.cradleD + 0.014 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // Magnifying Loupe Bridge & Crystal Lens mounted inside Stencil Frame
  const loupeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW - L.frameBarW * 1.4, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const loupeBar = makeMesh('magnifier_cross_bridge', loupeBarGeo, matIron);
  loupeBar.position.set(0, L.frameThick + 0.018 * S, L.cradleD * 0.44);
  lidOffset.add(loupeBar);
  loupeBarGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rLens, 0.011 * S, 8, 18);
  const lensBezel = markNamedPart(makeMesh('magnifier_lens_bezel', bezelGeo, matBrass));
  lensBezel.rotation.x = Math.PI / 2;
  lensBezel.position.set(0, L.frameThick + 0.020 * S, L.cradleD * 0.44);
  lidOffset.add(lensBezel);
  bezelGeo.dispose();

  const lensGlassGeo = new THREE.CylinderGeometry(L.rLens * 0.92, L.rLens * 0.92, 0.008 * S, 16);
  const lensGlass = makeMesh('magnifier_lens_glass', lensGlassGeo, matLens, false);
  lensGlass.position.set(0, L.frameThick + 0.020 * S, L.cradleD * 0.44);
  lidOffset.add(lensGlass);
  lensGlassGeo.dispose();

  // 6. Optional Asymmetric Chisel Rack, Ink Pot & Stylus (Structure Knob)
  if (hasToolRack) {
    const rackW = 0.11 * S;
    const rackH = 0.088 * S;
    const rackD = 0.25 * S;
    const rackX = L.cardX + L.cradleW * 0.5 + 0.032 * S + rackW * 0.5;
    const rackZ = -0.055 * S;

    const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, rackH, rackD, 0.012 * S, 2, L.smoothness, 0.90));
    const rackMesh = markNamedPart(makeMesh('chisel_tool_rack', rackGeo, matWood));
    rackMesh.position.set(rackX, L.slabTopY + rackH * 0.5 - 0.008 * S, rackZ);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.015 * S, 0.028 * S], [0.013 * S, 0.068 * S],
      [0.018 * S, 0.105 * S], [0.012 * S, 0.128 * S], [0, 0.132 * S]
    ], 10);
    const ferruleGeo = new THREE.CylinderGeometry(0.012 * S, 0.011 * S, 0.018 * S, 8);
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.009 * S, 0], [0.009 * S, 0], [0.006 * S, 0.055 * S], [0, 0.068 * S], [-0.006 * S, 0.055 * S]],
      0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
    ));

    for (const [idx, dz] of [[-0.072 * S], [0], [0.072 * S]].map((v, i) => [i + 1, v[0]])) {
      const chiselPivot = makeOffsetGroup(animGroup, `carving_chisel_${idx}`, {
        rot: [(rand() - 0.5) * 0.07, (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.07],
        pos: [rackX, L.slabTopY + rackH - 0.014 * S, rackZ + dz]
      });
      const ferrule = makeMesh(`chisel_ferrule_${idx}`, ferruleGeo, matBrass);
      ferrule.position.set(0, 0.008 * S, 0);
      chiselPivot.add(ferrule);

      const handle = makeMesh(`chisel_handle_${idx}`, handleGeo, idx === 2 ? matDarkWood : matWood);
      handle.position.set(0, 0.014 * S, 0);
      chiselPivot.add(handle);

      const blade = makeMesh(`chisel_blade_${idx}`, bladeGeo, matIron);
      blade.position.set(0, -0.022 * S, 0);
      blade.rotation.x = Math.PI;
      chiselPivot.add(blade);
    }
    handleGeo.dispose();
    ferruleGeo.dispose();
    bladeGeo.dispose();

    // Arcane Ink & Wax Pot in Front-Right Corner
    const potX = rackX;
    const potZ = rackZ + rackD * 0.5 + 0.078 * S;
    const potGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.044 * S, 0.022 * S], [0.040 * S, 0.054 * S],
      [0.028 * S, 0.068 * S], [0.032 * S, 0.078 * S], [0, 0.078 * S]
    ], 12);
    const inkPot = markNamedPart(makeMesh('engraving_ink_pot', potGeo, matIron));
    inkPot.position.set(potX, L.slabTopY - 0.006 * S, potZ);
    animGroup.add(inkPot);
    potGeo.dispose();

    const inkCoreGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.008 * S, 10);
    const inkCore = makeMesh('engraving_ink_glow', inkCoreGeo, matRune, false);
    inkCore.position.set(potX, L.slabTopY + 0.074 * S, potZ);
    animGroup.add(inkCore);
    inkCoreGeo.dispose();

    // Resting Carving Stylus angled across Ink Pot rim
    const stylusGeo = makeTaperedTube([
      [potX - 0.020 * S, L.slabTopY + 0.045 * S, potZ + 0.012 * S],
      [potX + 0.042 * S, L.slabTopY + 0.145 * S, potZ + 0.048 * S]
    ], [0.004 * S, 0.008 * S], 8, 8);
    const stylus = makeMesh('engraving_stylus', stylusGeo, matBrass);
    animGroup.add(stylus);
    stylusGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.cardX, L.cardTopY, L.cardZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOffset, [0, -L.drawerH * 0.08, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.frameThick + 0.028 * S, L.cradleD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_card_carving_base',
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