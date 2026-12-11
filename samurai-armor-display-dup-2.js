// Asset: samurai_armor_display | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Features: Wainscoted lacquer plinth, sliding gusoku-bitsu drawer, sculpted O-Yoroi armor, Kabuto crest, optional vitrine

export const meta = {
  id: 'samurai_armor_display',
  name: 'Samurai Armor Display',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'museum_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'samurai', 'armor', 'display', 'japan', 'vitrine', 'cabinet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the velvet display riser for small artifacts or companion relics',
    interior_socket: 'Inside the sliding lacquer storage drawer for scrolls, seals, or pickups',
    slot_1: 'Front-right plinth corner slot for a companion katana rack or incense censer'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_shogun',
      options: ['crimson_shogun', 'obsidian_ronin', 'indigo_daimyo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.78,
      max: 1.10,
      step: 0.04
    },
    hasGlassVitrine: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Shogun Vitrine',
      values: { colorway: 'crimson_shogun', accentColor: '', plinthWidth: 0.92, hasGlassVitrine: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ronin Stand',
      values: { colorway: 'obsidian_ronin', accentColor: '', plinthWidth: 0.78, hasGlassVitrine: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Daimyo Showcase',
      values: { colorway: 'indigo_daimyo', accentColor: '', plinthWidth: 1.10, hasGlassVitrine: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Gallery Spotlight',
      values: { colorway: 'crimson_shogun', accentColor: '#FF9E2C', plinthWidth: 0.96, hasGlassVitrine: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Dojo Daimyo Stand',
      values: { colorway: 'indigo_daimyo', accentColor: '#00E5FF', plinthWidth: 1.02, hasGlassVitrine: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_katana_pedestal',
    'lacquer_scroll_cabinet',
    'gallery_velvet_stanchion',
    'bronze_incense_censer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeCurvedPatch, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_shogun', 'obsidian_ronin', 'indigo_daimyo'], 'crimson_shogun');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.78, 1.10, 0.92);
  const hasGlassVitrine = options.hasGlassVitrine !== undefined ? Boolean(options.hasGlassVitrine) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasGlassVitrine, openAmount, nightMode, scale: S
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
    crimson_shogun: {
      wood: '#4B281E',
      armor: '#A62834',
      armorDark: '#262428',
      silk: '#C93B4B',
      velvet: '#6D1D28',
      brass: '#D8A84E',
      steel: '#68717D',
      glow: '#FF9E2C'
    },
    obsidian_ronin: {
      wood: '#3A322D',
      armor: '#2A2E36',
      armorDark: '#1C1F25',
      silk: '#8E323C',
      velvet: '#39323C',
      brass: '#C9A258',
      steel: '#8894A2',
      glow: '#FFB85C'
    },
    indigo_daimyo: {
      wood: '#3E2B22',
      armor: '#243F6E',
      armorDark: '#1B2334',
      silk: '#3367A8',
      velvet: '#233654',
      brass: '#E0B455',
      steel: '#7B8796',
      glow: '#FFE08A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_shogun;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = plinthWidth * S;
  const plinthD = 0.72 * S;
  const footH = 0.044 * S;
  const plinthH = 0.48 * S;
  const crownH = 0.044 * S;
  const plinthTopY = footH + plinthH + crownH;
  const riserW = plinthW - 0.14 * S;
  const riserD = plinthD - 0.14 * S;
  const riserH = 0.056 * S;
  const riserTopY = plinthTopY + riserH;

  const drawerW = plinthW - 0.22 * S;
  const drawerH = plinthH - 0.20 * S;
  const drawerD = plinthD * 0.62;
  const drawerY = footH + plinthH * 0.5;
  const drawerStroke = 0.28 * S;

  const standPostH = 1.04 * S;
  const waistY = riserTopY + 0.34 * S;
  const doH = 0.42 * S;
  const doW = 0.34 * S;
  const doD = 0.24 * S;
  const doCenterY = waistY + doH * 0.5;
  const shoulderY = waistY + doH - 0.03 * S;
  const neckY = shoulderY + 0.10 * S;
  const kabutoY = neckY + 0.15 * S;
  const vitrineTopY = kabutoY + 0.44 * S;
  const vitrineCapH = 0.058 * S;

  const L = strictLayout({
    S, plinthW, plinthD, footH, plinthH, crownH, plinthTopY,
    riserW, riserD, riserH, riserTopY,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    standPostH, waistY, doH, doW, doD, doCenterY, shoulderY, neckY, kabutoY,
    vitrineTopY, vitrineCapH
  });

  const matWood = makeMat('mat_display_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_armor_lacquer', 'primary_surface', {
    color: pal.armor, roughness: 0.36, metalness: 0.18, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matArmorDark = makeMat('mat_armor_iron', 'secondary_trim', {
    color: pal.armorDark, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78
  });
  const matSilk = makeMat('mat_armor_silk', 'cloth_accent', {
    color: pal.silk, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_gilded_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_forged_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_scroll_paper', 'secondary_trim', {
    color: '#F2E7CF', roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_gallery_spotlight', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_shogun;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_display_wood) matByName.mat_display_wood.color.set(p.wood);
    if (matByName.mat_armor_lacquer) matByName.mat_armor_lacquer.color.set(p.armor);
    if (matByName.mat_armor_iron) matByName.mat_armor_iron.color.set(p.armorDark);
    if (matByName.mat_armor_silk) matByName.mat_armor_silk.color.set(p.silk);
    if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
    if (matByName.mat_gilded_brass) matByName.mat_gilded_brass.color.set(p.brass);
    if (matByName.mat_forged_steel) matByName.mat_forged_steel.color.set(p.steel);
    if (matByName.mat_gallery_spotlight) {
      matByName.mat_gallery_spotlight.color.set(g);
      setDayEmissive(matByName.mat_gallery_spotlight, g, 0.20);
      setNightEmissive(matByName.mat_gallery_spotlight, g, 1.55);
    }
  });

  // ---- 1. Wainscoted Lacquer Plinth & Rear Service Detail ----
  const plinthBodyGeo = makeRecessedPanel(
    L.plinthW, L.plinthH, L.plinthD,
    0.09 * S, L.plinthD * 0.72, 0.014 * S,
    { upAxis: '+z' }
  );
  const plinthBody = markNamedPart(makeMesh('plinth_cabinet_body', plinthBodyGeo, matWood));
  plinthBody.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthBody);
  plinthBodyGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, 2.4));
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthH - 0.02 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matArmorDark);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.068 * S));
      const trim = makeMesh(`plinth_corner_trim_${tag}`, cornerTrimGeo, matBrass);
      trim.position.set(sx * (L.plinthW * 0.5 - 0.014 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.014 * S));
      const riv = makeMesh(`plinth_corner_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.84, sz * (L.plinthD * 0.5 + 0.012 * S));
      animGroup.add(foot, trim, riv);
    }

    const sideFrame = makeMesh(
      `plinth_side_panel_${sx > 0 ? 'l' : 'r'}`,
      makeRecessedPanel(0.024 * S, L.plinthH * 0.62, L.plinthD * 0.64, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
      matWood
    );
    sideFrame.position.set(sx * (L.plinthW * 0.5 + 0.008 * S), L.footH + L.plinthH * 0.5, 0);
    animGroup.add(sideFrame);
  }
  footGeo.dispose();
  cornerTrimGeo.dispose();
  rivetGeo.dispose();

  const rearPanel = markNamedPart(makeMesh(
    'plinth_rear_service_panel',
    makeRecessedPanel(L.plinthW * 0.68, L.plinthH * 0.68, 0.024 * S, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
    matWood
  ));
  rearPanel.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);

  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`plinth_rear_louver_${i + 1}`, makeRoundedBox(L.plinthW * 0.42, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6), matBrass);
    louver.position.set(0, L.footH + L.plinthH * (0.36 + i * 0.14), -L.plinthD * 0.5 - 0.016 * S);
    animGroup.add(louver);
  }

  const crownMesh = markNamedPart(makeMesh(
    'plinth_crown_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.045 * S, L.crownH, L.plinthD + 0.045 * S, 0.014 * S, 2, 2.4)),
    matWood
  ));
  crownMesh.position.set(0, L.footH + L.plinthH + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);

  const riserMesh = markNamedPart(makeMesh(
    'plinth_velvet_riser',
    makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.016 * S, 2, 2.3),
    matVelvet
  ));
  riserMesh.position.set(0, L.plinthTopY + L.riserH * 0.5, 0);
  animGroup.add(riserMesh);

  // ---- 2. Sliding Gusoku-Bitsu Storage Drawer (prismatic_slide) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, L.drawerY, L.plinthD * 0.5 - 0.025 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_lacquer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFront = makeMesh(
    'drawer_front_face',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.020 * S, 0.028 * S, 0.008 * S, 2, 2.4)),
    matWood
  );
  drawerFront.position.set(0, 0, 0.010 * S);

  const drawerPlate = makeMesh(
    'drawer_brass_escutcheon',
    bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.08 * S, 0.036 * S], [0.08 * S, 0.036 * S], [0.062 * S, -0.036 * S], [-0.062 * S, -0.036 * S]],
      0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    )),
    matBrass
  );
  drawerPlate.position.set(0, 0, 0.028 * S);

  const drawerRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 14), matBrass);
  drawerRing.position.set(0, -0.012 * S, 0.042 * S);
  drawerRing.rotation.x = 0.25;

  const scrollBodyGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, L.drawerW * 0.58], [0, L.drawerW * 0.58]], 12);
  const scrollBody = markNamedPart(makeMesh('drawer_clan_scroll', scrollBodyGeo, matPaper));
  scrollBody.rotation.z = Math.PI * 0.5;
  scrollBody.position.set(L.drawerW * 0.29, -L.drawerH * 0.16, -L.drawerD * 0.48);
  scrollBodyGeo.dispose();

  const scrollTieGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.036 * S], [0, 0.036 * S]], 10);
  const scrollTie = makeMesh('drawer_scroll_ribbon', scrollTieGeo, matSilk);
  scrollTie.rotation.z = Math.PI * 0.5;
  scrollTie.position.set(0.018 * S, -L.drawerH * 0.16, -L.drawerD * 0.48);
  scrollTieGeo.dispose();

  drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerRing, scrollBody, scrollTie);

  // ---- 3. Wooden Yoroi-Kake Armor Stand ----
  const postGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.048 * S, 0.04 * S], [0.028 * S, 0.08 * S],
    [0.026 * S, L.standPostH - 0.06 * S], [0.036 * S, L.standPostH - 0.03 * S], [0, L.standPostH]
  ], 12);
  const standPost = markNamedPart(makeMesh('armor_stand_post', postGeo, matWood));
  standPost.position.set(0, L.riserTopY - 0.015 * S, -0.02 * S);
  animGroup.add(standPost);
  postGeo.dispose();

  const shoulderBar = makeMesh('armor_stand_crossbar', makeRoundedBox(0.58 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, 2.5), matWood);
  shoulderBar.position.set(0, L.shoulderY, -0.02 * S);
  animGroup.add(shoulderBar);

  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`stand_bar_cap_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.042 * S, 0.006 * S, 1, 2.8)), matBrass);
    cap.position.set(sgn * 0.295 * S, L.shoulderY, -0.02 * S);
    animGroup.add(cap);
  }

  // ---- 4. Sculpted O-Yoroi Samurai Armor ----
  const cuirassGeo = makeRoundedBox(L.doW, L.doH, L.doD, 0.048 * S, { segments: 2, smoothness: 2.3, taper: 1.12 });
  const cuirass = markNamedPart(makeMesh('armor_cuirass_do', cuirassGeo, matArmor));
  cuirass.position.set(0, L.doCenterY, 0);
  animGroup.add(cuirass);
  cuirassGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const frac = i / 3;
    const bandY = L.waistY + 0.065 * S + frac * (L.doH - 0.14 * S);
    const wBand = L.doW * (0.98 + frac * 0.10) + 0.016 * S;
    const dBand = L.doD * (0.98 + frac * 0.08) + 0.016 * S;
    const band = makeMesh(
      `armor_lamellar_tier_${i + 1}`,
      makeRoundedBox(wBand, 0.030 * S, dBand, 0.009 * S, 1, 2.4),
      i % 2 === 0 ? matSilk : matArmorDark
    );
    band.position.set(0, bandY, 0);
    animGroup.add(band);
  }

  const breastTrim = makeMesh(
    'armor_chest_trim_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doW * 0.88, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
    matBrass
  );
  breastTrim.position.set(0, L.doCenterY + L.doH * 0.34, L.doD * 0.5 + 0.012 * S);
  animGroup.add(breastTrim);

  // Circular Clan Crest (Mon) Decal on Upper Chest
  const matClanMon = makeCanvasDecal('mat_clan_mon_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#241B18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B852';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C663';
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI * 2) / 3 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * w * 0.17, cy + Math.sin(a) * h * 0.17, w * 0.10, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });

  mountSurfaceDecal('armor_chest_clan_mon', cuirass, matClanMon, [0.115 * S, 0.115 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.055 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back Agemaki Ceremonial Silk Bow (BACK 3/4 Polish)
  const agemakiRing = makeMesh('armor_back_agemaki_knot', new THREE.TorusGeometry(0.036 * S, 0.012 * S, 8, 14), matSilk);
  agemakiRing.position.set(0, L.doCenterY + 0.06 * S, -L.doD * 0.5 - 0.022 * S);
  animGroup.add(agemakiRing);

  for (const sgn of [-1, 1]) {
    const tasselGeo = makeTaperedTube(
      [
        [sgn * 0.018 * S, L.doCenterY + 0.04 * S, -L.doD * 0.5 - 0.022 * S],
        [sgn * 0.048 * S, L.doCenterY - 0.05 * S, -L.doD * 0.5 - 0.034 * S],
        [sgn * 0.056 * S, L.doCenterY - 0.15 * S, -L.doD * 0.5 - 0.028 * S]
      ],
      [0.012 * S, 0.014 * S, 0.018 * S],
      10, 8
    );
    const tassel = makeMesh(`armor_back_tassel_${sgn > 0 ? 'l' : 'r'}`, tasselGeo, matSilk);
    animGroup.add(tassel);
    tasselGeo.dispose();
  }

  // Waist Tassets (Kusazuri) — Front, Back, Left, Right
  const kusazuriFrontGeo = makeCurvedPatch(0.24 * S, 0.24 * S, 0.024 * S, 0.45, 0.15, { segX: 8, segY: 6 });
  const kusazuriSideGeo = makeCurvedPatch(0.20 * S, 0.23 * S, 0.022 * S, 0.40, 0.14, { segX: 8, segY: 6 });

  const tassetF = markNamedPart(makeMesh('armor_kusazuri_front', kusazuriFrontGeo, matArmor));
  tassetF.position.set(0, L.waistY - 0.095 * S, L.doD * 0.5 + 0.018 * S);
  tassetF.rotation.x = -0.20;

  const tassetB = makeMesh('armor_kusazuri_back', kusazuriFrontGeo, matArmor);
  tassetB.position.set(0, L.waistY - 0.095 * S, -L.doD * 0.5 - 0.018 * S);
  tassetB.rotation.set(0.20, Math.PI, 0);
  animGroup.add(tassetF, tassetB);

  for (const sgn of [-1, 1]) {
    const tSide = makeMesh(`armor_kusazuri_${sgn > 0 ? 'l' : 'r'}`, kusazuriSideGeo, matArmor);
    tSide.position.set(sgn * (L.doW * 0.5 + 0.022 * S), L.waistY - 0.09 * S, 0);
    tSide.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.22);
    animGroup.add(tSide);
  }
  kusazuriFrontGeo.dispose();
  kusazuriSideGeo.dispose();

  // Layered Shoulder Pauldrons (Sode) — 3 Overlapping Curved Plates per Side
  const sodePlateGeo = makeCurvedPatch(0.18 * S, 0.095 * S, 0.018 * S, 0.55, 0.18, { segX: 8, segY: 4 });
  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    for (let t = 0; t < 3; t++) {
      const plate = makeMesh(`armor_sode_${sideTag}_${t + 1}`, sodePlateGeo, t === 1 ? matSilk : matArmor);
      plate.position.set(
        sgn * (L.doW * 0.5 + 0.075 * S + t * 0.018 * S),
        L.shoulderY - 0.02 * S - t * 0.078 * S,
        0
      );
      plate.rotation.set(0, sgn * Math.PI * 0.5, -sgn * (0.28 + t * 0.06));
      animGroup.add(plate);
    }
    const sodeCap = makeMesh(`armor_sode_cap_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.185 * S, 0.006 * S, 1, 2.6)), matBrass);
    sodeCap.position.set(sgn * (L.doW * 0.5 + 0.068 * S), L.shoulderY + 0.028 * S, 0);
    animGroup.add(sodeCap);
  }
  sodePlateGeo.dispose();

  // Fierce Half-Mask (Menpo) & Throat Guard (Nodowa)
  const menpoGeo = makeCurvedPatch(0.135 * S, 0.088 * S, 0.020 * S, 1.35, 0.35, { segX: 8, segY: 5 });
  const menpo = markNamedPart(makeMesh('armor_menpo_mask', menpoGeo, matArmorDark));
  menpo.position.set(0, L.neckY + 0.035 * S, 0.068 * S);
  animGroup.add(menpo);
  menpoGeo.dispose();

  const gorgetGeo = makeCurvedPatch(0.155 * S, 0.068 * S, 0.016 * S, 1.10, 0.20, { segX: 8, segY: 4 });
  const gorget = makeMesh('armor_throat_nodowa', gorgetGeo, matSilk);
  gorget.position.set(0, L.neckY - 0.035 * S, 0.076 * S);
  gorget.rotation.x = -0.28;
  animGroup.add(gorget);
  gorgetGeo.dispose();

  // ---- 5. Hero Kabuto Helmet & Golden Crescent Maedate Crest ----
  const hachiGeo = makeLatheProfile([
    [0, 0], [0.118 * S, 0.0], [0.128 * S, 0.045 * S], [0.116 * S, 0.105 * S],
    [0.084 * S, 0.152 * S], [0.038 * S, 0.178 * S], [0, 0.184 * S]
  ], 18);
  const kabutoBowl = markNamedPart(makeMesh('kabuto_helmet_bowl', hachiGeo, matArmorDark));
  kabutoBowl.position.set(0, L.kabutoY, -0.01 * S);
  animGroup.add(kabutoBowl);
  hachiGeo.dispose();

  const finialGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.024 * S], [0, 0.026 * S]], 12);
  const kabutoFinial = makeMesh('kabuto_tehen_finial', finialGeo, matBrass);
  kabutoFinial.position.set(0, L.kabutoY + 0.176 * S, -0.01 * S);
  animGroup.add(kabutoFinial);
  finialGeo.dispose();

  const visorGeo = makeCurvedPatch(0.18 * S, 0.062 * S, 0.014 * S, 1.05, 0.18, { segX: 10, segY: 4 });
  const kabutoVisor = makeMesh('kabuto_front_visor', visorGeo, matArmor);
  kabutoVisor.position.set(0, L.kabutoY + 0.008 * S, 0.112 * S);
  kabutoVisor.rotation.x = 0.58;
  animGroup.add(kabutoVisor);
  visorGeo.dispose();

  // Sweeping Neck Guard (Shikoro) & Side Turnbacks (Fukigaeshi)
  const shikoroBackGeo = makeCurvedPatch(0.28 * S, 0.135 * S, 0.018 * S, 0.95, 0.16, { segX: 10, segY: 5 });
  const shikoroBack = markNamedPart(makeMesh('kabuto_shikoro_guard', shikoroBackGeo, matArmor));
  shikoroBack.position.set(0, L.kabutoY - 0.028 * S, -0.118 * S);
  shikoroBack.rotation.set(0.36, Math.PI, 0);
  animGroup.add(shikoroBack);
  shikoroBackGeo.dispose();

  const earWingGeo = makeCurvedPatch(0.088 * S, 0.095 * S, 0.016 * S, 0.50, 0.15, { segX: 6, segY: 4 });
  for (const sgn of [-1, 1]) {
    const wing = makeMesh(`kabuto_fukigaeshi_${sgn > 0 ? 'l' : 'r'}`, earWingGeo, matBrass);
    wing.position.set(sgn * 0.132 * S, L.kabutoY + 0.005 * S, 0.042 * S);
    wing.rotation.set(0.12, sgn * 1.15, -sgn * 0.18);
    animGroup.add(wing);
  }
  earWingGeo.dispose();

  // Iconic Sweeping Golden Crescent Crest (Maedate)
  const crescentPts = [
    [0.0, 0.0],
    [0.095 * S, 0.025 * S],
    [0.185 * S, 0.115 * S],
    [0.215 * S, 0.235 * S],
    [0.168 * S, 0.155 * S],
    [0.088 * S, 0.082 * S],
    [0.0, 0.068 * S],
    [-0.088 * S, 0.082 * S],
    [-0.168 * S, 0.155 * S],
    [-0.215 * S, 0.235 * S],
    [-0.185 * S, 0.115 * S],
    [-0.095 * S, 0.025 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.016 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const crestMesh = markNamedPart(makeMesh('kabuto_maedate_crescent', crestGeo, matBrass));
  crestMesh.position.set(0, L.kabutoY + 0.058 * S, 0.118 * S);
  crestMesh.rotation.x = -0.18;
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const crestSunGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.018 * S], [0, 0.020 * S]], 14);
  const crestSun = makeMesh('kabuto_maedate_sun', crestSunGeo, matBrass);
  crestSun.rotation.x = Math.PI * 0.5 - 0.18;
  crestSun.position.set(0, L.kabutoY + 0.092 * S, 0.126 * S);
  animGroup.add(crestSun);
  crestSunGeo.dispose();

  // ---- 6. Asymmetric Plinth Accents: Museum Brass Plaque & Companion Wakizashi Stand ----
  const plaqueX = L.riserW * 0.28;
  const plaqueZ = L.riserD * 0.34;
  const plaqueStand = makeMesh('museum_plaque_stand', makeRoundedBox(0.18 * S, 0.020 * S, 0.09 * S, 0.006 * S, 1, 2.6), matArmorDark);
  plaqueStand.position.set(plaqueX, L.riserTopY + 0.010 * S, plaqueZ);
  animGroup.add(plaqueStand);

  const plaqueFace = markNamedPart(makeMesh(
    'museum_plaque_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.095 * S, 0.014 * S, 0.004 * S, 1, 2.8)),
    matBrass
  ));
  plaqueFace.position.set(plaqueX, L.riserTopY + 0.052 * S, plaqueZ + 0.004 * S);
  plaqueFace.rotation.x = -0.52;
  animGroup.add(plaqueFace);

  const matPlaqueDecal = makeCanvasDecal('mat_museum_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B455';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E7B8';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O-YOROI ARMOR', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#D4A84E';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('EDO PERIOD · GALLERY IV', w * 0.5, h * 0.74, w - 48);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('museum_plaque_text', plaqueFace, matPlaqueDecal, [0.168 * S, 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Companion Wakizashi Stand on Opposite Front Corner (-X)
  const swordX = -L.riserW * 0.25;
  const swordZ = L.riserD * 0.31;
  const swordBase = makeMesh('wakizashi_rack_base', makeRoundedBox(0.24 * S, 0.022 * S, 0.082 * S, 0.006 * S, 1, 2.5), matWood);
  swordBase.position.set(swordX, L.riserTopY + 0.011 * S, swordZ);
  swordBase.rotation.y = 0.22;
  animGroup.add(swordBase);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `wakizashi_rack_post_${sgn > 0 ? 'l' : 'r'}`,
      [swordX + sgn * 0.072 * S, L.riserTopY + 0.015 * S, swordZ - sgn * 0.016 * S],
      [swordX + sgn * 0.072 * S, L.riserTopY + 0.115 * S, swordZ - sgn * 0.016 * S],
      0.010 * S, matWood, { parent: animGroup, embed: 0.008 * S }
    );
  }

  const sayaGeo = makeTaperedTube(
    [
      [swordX - 0.135 * S, L.riserTopY + 0.115 * S, swordZ + 0.032 * S],
      [swordX, L.riserTopY + 0.105 * S, swordZ],
      [swordX + 0.145 * S, L.riserTopY + 0.122 * S, swordZ - 0.032 * S]
    ],
    [0.014 * S, 0.016 * S, 0.015 * S],
    12, 8
  );
  const sayaMesh = markNamedPart(makeMesh('wakizashi_scabbard', sayaGeo, matArmor));
  animGroup.add(sayaMesh);
  sayaGeo.dispose();

  const tsubaGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.010 * S], [0, 0.010 * S]], 12);
  const tsubaMesh = makeMesh('wakizashi_tsuba_guard', tsubaGeo, matBrass);
  tsubaMesh.rotation.set(0, 0.22, Math.PI * 0.5);
  tsubaMesh.position.set(swordX + 0.088 * S, L.riserTopY + 0.114 * S, swordZ - 0.019 * S);
  animGroup.add(tsubaMesh);
  tsubaGeo.dispose();

  // ---- 7. Optional Museum Glass Vitrine Hood & Overhead Spotlights ----
  if (hasGlassVitrine) {
    const vHalfW = L.plinthW * 0.5 - 0.016 * S;
    const vHalfD = L.plinthD * 0.5 - 0.016 * S;
    const postH = L.vitrineTopY - L.plinthTopY;
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, postH, 0.026 * S, 0.005 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const mullion = makeMesh(`vitrine_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matBrass);
        mullion.position.set(sx * vHalfW, L.plinthTopY + postH * 0.5, sz * vHalfD);
        animGroup.add(mullion);
      }
    }
    mullionGeo.dispose();

    const glassH = postH - 0.024 * S;
    const glassW = L.plinthW - 0.068 * S;
    const glassD = L.plinthD - 0.068 * S;
    const paneFBGeo = new THREE.BoxGeometry(glassW, glassH, 0.006 * S);
    const paneLRGeo = new THREE.BoxGeometry(0.006 * S, glassH, glassD);

    const glassF = markNamedPart(makeMesh('vitrine_glass_front', paneFBGeo, matGlass, false));
    glassF.position.set(0, L.plinthTopY + postH * 0.5, vHalfD);
    const glassB = makeMesh('vitrine_glass_back', paneFBGeo, matGlass, false);
    glassB.position.set(0, L.plinthTopY + postH * 0.5, -vHalfD);
    const glassL = makeMesh('vitrine_glass_left', paneLRGeo, matGlass, false);
    glassL.position.set(vHalfW, L.plinthTopY + postH * 0.5, 0);
    const glassR = makeMesh('vitrine_glass_right', paneLRGeo, matGlass, false);
    glassR.position.set(-vHalfW, L.plinthTopY + postH * 0.5, 0);
    animGroup.add(glassF, glassB, glassL, glassR);
    paneFBGeo.dispose();
    paneLRGeo.dispose();

    const capGeo = makeRecessedPanel(
      L.plinthW + 0.045 * S, L.vitrineCapH, L.plinthD + 0.045 * S,
      0.065 * S, 0.026 * S, 0.012 * S,
      { upAxis: '-y' }
    );
    const vitrineCap = markNamedPart(makeMesh('vitrine_top_canopy', capGeo, matWood));
    vitrineCap.position.set(0, L.vitrineTopY + L.vitrineCapH * 0.5, 0);
    animGroup.add(vitrineCap);
    capGeo.dispose();

    const capTrim = makeMesh('vitrine_cap_brass_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.062 * S, 0.016 * S, L.plinthD + 0.062 * S, 0.005 * S, 1, 2.8)), matBrass);
    capTrim.position.set(0, L.vitrineTopY + L.vitrineCapH - 0.012 * S, 0);
    animGroup.add(capTrim);

    const spotHousingGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const spotLensGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const sgn of [-1, 1]) {
      const sx = sgn * L.plinthW * 0.24;
      const sz = L.plinthD * 0.22;
      const housing = makeMesh(`vitrine_spot_housing_${sgn > 0 ? 'l' : 'r'}`, spotHousingGeo, matBrass);
      housing.position.set(sx, L.vitrineTopY - 0.014 * S, sz);
      const lens = makeMesh(`vitrine_spot_lens_${sgn > 0 ? 'l' : 'r'}`, spotLensGeo, matGlow, false);
      lens.position.set(sx, L.vitrineTopY - 0.016 * S, sz);
      animGroup.add(housing, lens);
    }
    spotHousingGeo.dispose();
    spotLensGeo.dispose();
  } else {
    const uplightBar = makeMesh('stand_front_uplight_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.6)), matArmorDark);
    uplightBar.position.set(0, L.riserTopY + 0.011 * S, L.riserD * 0.42);
    const uplightLens = makeMesh('stand_front_uplight_lens', makeRoundedBox(0.20 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.4), matGlow, false);
    uplightLens.position.set(0, L.riserTopY + 0.023 * S, L.riserD * 0.42);
    animGroup.add(uplightBar, uplightLens);
  }

  // ---- 8. Standard Sockets & Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.riserTopY, L.riserD * 0.26], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.10, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [swordX, L.riserTopY, swordZ], [0, 0, 0], {
    accepts: ['prop_small', 'weapon_melee']
  });

  addAutoCollider(animGroup, {
    name: 'col_samurai_display_main',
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