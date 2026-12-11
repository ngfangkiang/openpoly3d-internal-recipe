// Asset: arcane_enchanting_table | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Arcane Enchanting Table with hollow reagent drawer, hinged grimoire lectern, glowing rune circle, and levitating focus crystal.
// Rig: hinge_mechanism (lid_pivot + drawer_pivot prismatic slide + core_pivot energy_core) | 4-view hero polish.

export const meta = {
  id: 'arcane_enchanting_table',
  name: 'Arcane Enchanting Table',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_drawer', 'emissive_rune', 'customizable_colorway'],
  sceneTags: ['enchanting', 'table', 'arcane', 'crafting', 'magic', 'grimoire', 'rune', 'fantasy', 'altar'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the rune tabletop for placing weapons, gems, or relics to enchant',
    interior_socket: 'Inside the sliding front reagent drawer for scrolls, mana dust, or small pickups',
    slot_1: 'Front-left tabletop ritual corner for potions, candles, or focus crystals',
    slot_2: 'Front-right tabletop ritual corner for potions, candles, or focus crystals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'ivory_celestial', 'emerald_druid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.88,
      max: 1.32,
      step: 0.04
    },
    hasCandelabraAndCrystals: {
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
      label: 'Obsidian Arcane Altar',
      values: { colorway: 'obsidian_arcane', accentColor: '', tableWidth: 1.06, hasCandelabraAndCrystals: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Lectern',
      values: { colorway: 'ivory_celestial', accentColor: '', tableWidth: 0.88, hasCandelabraAndCrystals: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Sanctum',
      values: { colorway: 'obsidian_arcane', accentColor: '#FF3B6B', tableWidth: 1.32, hasCandelabraAndCrystals: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Druid Ritual Night',
      values: { colorway: 'emerald_druid', accentColor: '#00E5FF', tableWidth: 1.12, hasCandelabraAndCrystals: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Enchanter Desk',
      values: { colorway: 'ivory_celestial', accentColor: '#FF9E2C', tableWidth: 1.16, hasCandelabraAndCrystals: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_bookshelf_stack',
    'alchemist_brewing_stand',
    'floating_spell_grimoire',
    'crystal_mana_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'ivory_celestial', 'emerald_druid'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 0.88, 1.32, 1.06);
  const hasCandelabraAndCrystals = options.hasCandelabraAndCrystals !== undefined ? Boolean(options.hasCandelabraAndCrystals) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableWidth, hasCandelabraAndCrystals, openAmount, nightMode, scale: scaleVal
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
    obsidian_arcane: {
      stone: '#3E4352',
      stoneDark: '#2A2E3A',
      cloth: '#7E2440',
      wood: '#5A3825',
      brass: '#D4A24C',
      iron: '#323842',
      parchment: '#EFE2C4',
      wax: '#F5EAD6',
      crystal: '#00E5FF',
      flame: '#FF9E2C'
    },
    ivory_celestial: {
      stone: '#D6D0C4',
      stoneDark: '#A8A092',
      cloth: '#2B4C8C',
      wood: '#7A5233',
      brass: '#E0B454',
      iron: '#4C5360',
      parchment: '#F7EFE0',
      wax: '#FFF8EB',
      crystal: '#FF9E2C',
      flame: '#FFAE42'
    },
    emerald_druid: {
      stone: '#5E6860',
      stoneDark: '#3D453F',
      cloth: '#2D6A4F',
      wood: '#6B4426',
      brass: '#C99B48',
      iron: '#363E39',
      parchment: '#EDE0BE',
      wax: '#F2E8CF',
      crystal: '#52FF9A',
      flame: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const crystalHex = resolveHex(accentColor, pal.crystal);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.35);

  const S = scaleVal;
  const tableW = tableWidth * S;
  const tableD = 0.74 * S;
  const footH = 0.045 * S;
  const plinthH = 0.095 * S;
  const bodyH = 0.56 * S;
  const bodyW = tableW * 0.80;
  const bodyD = tableD * 0.78;
  const topThick = 0.095 * S;
  const tableY = footH + plinthH + bodyH + topThick;
  const drawerW = bodyW * 0.56;
  const drawerH = 0.145 * S;
  const drawerD = bodyD * 0.56;
  const drawerY = footH + plinthH + bodyH * 0.64;
  const drawerRestZ = bodyD * 0.5 - drawerD * 0.5 + 0.008 * S;
  const drawerSlideMax = 0.22 * S;
  const clothThick = 0.014 * S;
  const lecternZ = -0.11 * S;
  const lecternH = 0.115 * S;
  const bookW = 0.30 * S;
  const bookD = 0.22 * S;
  const bookThick = 0.044 * S;
  const bookHingeY = tableY + clothThick + lecternH + bookThick;
  const bookHingeZ = lecternZ - bookD * 0.5;
  const coreY = tableY + clothThick + lecternH + 0.28 * S;
  const coreZ = lecternZ + 0.02 * S;

  const L = strictLayout({
    S, tableW, tableD, footH, plinthH, bodyH, bodyW, bodyD, topThick, tableY,
    drawerW, drawerH, drawerD, drawerY, drawerRestZ, drawerSlideMax,
    clothThick, lecternZ, lecternH, bookW, bookD, bookThick,
    bookHingeY, bookHingeZ, coreY, coreZ,
    hasCandelabraAndCrystals
  });

  const matStone = makeMat('mat_table_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_table_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
  });
  const matCloth = makeMat('mat_table_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_table_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matParchment = makeMat('mat_table_parchment', 'wood_natural', {
    color: pal.parchment, roughness: 0.78, metalness: 0.0
  });
  const matWax = makeMat('mat_table_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.48, metalness: 0.02
  });
  const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_table_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCrystal = makeMat('mat_table_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.12, metalness: 0.18,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.38 : 0.24,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.24,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_table_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.16, metalness: 0.05,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.45 : 0.38,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.38,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.45
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_circle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.44;
    const rMid = w * 0.34;
    const rIn = w * 0.20;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMid, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rIn, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a0 = (i * Math.PI) / 4;
      const a1 = ((i + 3) * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMid, cy + Math.sin(a0) * rMid);
      ctx2d.lineTo(cx + Math.cos(a1) * rMid, cy + Math.sin(a1) * rMid);
      ctx2d.stroke();
      const gx = cx + Math.cos(a0 + Math.PI / 8) * ((rOut + rMid) * 0.5);
      const gy = cy + Math.sin(a0 + Math.PI / 8) * ((rOut + rMid) * 0.5);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(gx, gy, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 512, clipCircle: true, tint: crystalHex,
    roughness: 0.22, metalness: 0.12,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.20,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matPageDecal = makeCanvasDecal('mat_grimoire_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE2C4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B4A2B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 14);
    ctx2d.lineTo(w * 0.5, h - 14);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2B5EA8';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.26, h * 0.45, 36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A3423';
    for (let row = 0; row < 6; row++) {
      const ly = 36 + row * 28;
      ctx2d.fillRect(w * 0.56, ly, w * 0.34, 6);
    }
    ctx2d.fillStyle = '#8C2F39';
    ctx2d.font = 'bold 20px serif';
    ctx2d.fillText('ARCANA', w * 0.14, h * 0.84, w * 0.30);
  }, { width: 256, height: 256, roughness: 0.74, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_table_stone) matByName.mat_table_stone.color.set(p.stone);
    if (matByName.mat_table_stone_dark) matByName.mat_table_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
    if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
    if (matByName.mat_table_parchment) matByName.mat_table_parchment.color.set(p.parchment);
    if (matByName.mat_table_wax) matByName.mat_table_wax.color.set(p.wax);
    if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
    if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
    if (matByName.mat_table_crystal) {
      matByName.mat_table_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_table_crystal, cHex, 0.24);
      setNightEmissive(matByName.mat_table_crystal, cHex, 1.38);
    }
    if (matByName.mat_table_flame) {
      matByName.mat_table_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_table_flame, p.flame, 0.38);
      setNightEmissive(matByName.mat_table_flame, p.flame, 1.45);
    }
    if (matByName.mat_rune_circle_decal) {
      matByName.mat_rune_circle_decal.color.set(cHex);
      setDayEmissive(matByName.mat_rune_circle_decal, cHex, 0.20);
      setNightEmissive(matByName.mat_rune_circle_decal, cHex, 1.25);
    }
  });

  // 1. Stepped Stone Plinth & Corner Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH + 0.012 * S, 0.14 * S, 0.014 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`table_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.tableW * 0.41), L.footH * 0.5, sz * (L.tableD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.94, L.plinthH * 0.62, L.tableD * 0.92, 0.020 * S, 2, smooth, 0.96));
  const plinthLower = markNamedPart(makeMesh('table_plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.position.set(0, L.footH + L.plinthH * 0.30, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.87, L.plinthH * 0.52, L.tableD * 0.85, 0.018 * S, 2, smooth, 0.96));
  const plinthUpper = makeMesh('table_plinth_upper', plinthUpperGeo, matStone);
  plinthUpper.position.set(0, L.footH + L.plinthH * 0.78, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  // 2. Main Pedestal Core with Hollow Front Drawer Bay & Recessed Back/Side Reliefs
  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH + 0.016 * S, L.bodyD, 0.022 * S, 2, smooth, 0.95));
  const coreMesh = markNamedPart(makeMesh('table_pedestal_body', coreGeo, matStone));
  coreMesh.position.set(0, L.footH + L.plinthH + L.bodyH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const drawerBayGeo = makeRecessedPanel(L.drawerW + 0.056 * S, L.drawerH + 0.052 * S, 0.095 * S, 0.026 * S, 0.068 * S, 0.010 * S, { upAxis: '+z' });
  const drawerBay = markNamedPart(makeMesh('table_drawer_bay', drawerBayGeo, matStoneDark));
  drawerBay.position.set(0, L.drawerY, L.bodyD * 0.5 - 0.018 * S);
  animGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const backPanelGeo = makeRecessedPanel(L.bodyW * 0.62, L.bodyH * 0.66, 0.048 * S, 0.032 * S, 0.024 * S, 0.010 * S, { upAxis: '-z' });
  const backPanel = markNamedPart(makeMesh('table_back_relief', backPanelGeo, matStoneDark));
  backPanel.position.set(0, L.footH + L.plinthH + L.bodyH * 0.50, -L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const backSigilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.085 * S], [0.062 * S, 0], [0, -0.085 * S], [-0.062 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const backSigil = makeMesh('table_back_sigil', backSigilGeo, matBrass);
  backSigil.position.set(0, L.footH + L.plinthH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(backSigil);
  backSigilGeo.dispose();

  const backGem = makeMesh('table_back_sigil_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matCrystal, false);
  backGem.position.set(0, L.footH + L.plinthH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.020 * S);
  animGroup.add(backGem);

  const sideRecessGeoL = makeRecessedPanel(0.045 * S, L.bodyH * 0.62, L.bodyD * 0.56, 0.028 * S, 0.022 * S, 0.009 * S, { upAxis: '+x' });
  const sideRecessGeoR = makeRecessedPanel(0.045 * S, L.bodyH * 0.62, L.bodyD * 0.56, 0.028 * S, 0.022 * S, 0.009 * S, { upAxis: '-x' });
  const sidePanelL = makeMesh('table_side_panel_l', sideRecessGeoL, matStoneDark);
  sidePanelL.position.set(L.bodyW * 0.5 - 0.008 * S, L.footH + L.plinthH + L.bodyH * 0.50, 0);
  animGroup.add(sidePanelL);
  const sidePanelR = makeMesh('table_side_panel_r', sideRecessGeoR, matStoneDark);
  sidePanelR.position.set(-L.bodyW * 0.5 + 0.008 * S, L.footH + L.plinthH + L.bodyH * 0.50, 0);
  animGroup.add(sidePanelR);
  sideRecessGeoL.dispose();
  sideRecessGeoR.dispose();

  // 4 Corner Buttress Pilasters + Brass Collars & Rivets
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.bodyH + 0.024 * S, 0.095 * S, 0.014 * S, 2, smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.036 * S, 0.112 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.bodyW * 0.48);
      const pz = sz * (L.bodyD * 0.48);
      const pil = makeMesh(`table_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneDark);
      pil.position.set(px, L.footH + L.plinthH + L.bodyH * 0.5, pz);
      animGroup.add(pil);

      const colBot = makeMesh(`table_collar_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matBrass);
      colBot.position.set(px, L.footH + L.plinthH + 0.032 * S, pz);
      animGroup.add(colBot);

      const colTop = makeMesh(`table_collar_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matBrass);
      colTop.position.set(px, L.footH + L.plinthH + L.bodyH - 0.026 * S, pz);
      animGroup.add(colTop);

      const riv = makeMesh(`table_pilaster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(px, L.footH + L.plinthH + L.bodyH * 0.5, pz + sz * 0.052 * S);
      animGroup.add(riv);
    }
  }
  pilasterGeo.dispose();
  collarGeo.dispose();

  // 3. Sliding Front Reagent Drawer (Prismatic Slide Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [0, L.drawerY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerSlideMax]
  });

  const drawerTrayGeo = makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.010 * S, L.drawerD, 0.024 * S, L.drawerH * 0.72, 0.008 * S, { upAxis: '+y' });
  const drawerTray = markNamedPart(makeMesh('reagent_drawer_tray', drawerTrayGeo, matWood));
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.010 * S, 0.028 * S, 0.009 * S, 2, smooth));
  const drawerFront = makeMesh('reagent_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, L.drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.042 * S, 0.014 * S, 0.006 * S, 1, 2.8));
  const pullPlate = makeMesh('reagent_drawer_pull_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0, L.drawerD * 0.5 + 0.022 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRing = makeMesh('reagent_drawer_pull_ring', new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 14), matBrass);
  pullRing.rotation.x = 0.28;
  pullRing.position.set(0, -0.014 * S, L.drawerD * 0.5 + 0.036 * S);
  drawerOffset.add(pullRing);

  const scrollGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, L.drawerW * 0.42, 10);
  scrollGeo.rotateZ(Math.PI * 0.5);
  const scrollMesh = makeMesh('reagent_scroll', scrollGeo, matParchment);
  scrollMesh.position.set(-L.drawerW * 0.14, -0.012 * S, 0.03 * S);
  scrollMesh.rotation.y = 0.12;
  drawerOffset.add(scrollMesh);
  scrollGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (const [si, sx, sz] of [[1, 0.10, 0.04], [2, 0.15, -0.02]]) {
    const shard = makeMesh(`reagent_crystal_${si}`, shardGeo, matCrystal, false);
    shard.position.set(sx * S, -0.008 * S, sz * S);
    shard.rotation.set(0.4 * si, 0.8 * si, 0.3);
    drawerOffset.add(shard);
  }
  shardGeo.dispose();

  // 4. Overhanging Tabletop Slab, Brass Corner Caps, Altar Runner & Rune Circle Decal
  const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.022 * S, 2, smooth, 1.04));
  const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matStone));
  topMesh.position.set(0, L.tableY - L.topThick * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.topThick + 0.014 * S, 0.115 * S, 0.014 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`table_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
      cap.position.set(sx * (L.tableW * 0.5 - 0.044 * S), L.tableY - L.topThick * 0.5, sz * (L.tableD * 0.5 - 0.044 * S));
      animGroup.add(cap);

      const topRiv = makeMesh(`table_cap_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      topRiv.position.set(sx * (L.tableW * 0.5 - 0.044 * S), L.tableY + 0.010 * S, sz * (L.tableD * 0.5 - 0.044 * S));
      animGroup.add(topRiv);
    }
  }
  capGeo.dispose();
  rivetGeo.dispose();

  const runnerW = L.tableW * 0.54;
  const runnerGeo = makeRoundedBox(runnerW, L.clothThick + 0.008 * S, L.tableD + 0.012 * S, 0.006 * S, 2, 2.3);
  const runnerMesh = markNamedPart(makeMesh('table_velvet_runner', runnerGeo, matCloth));
  runnerMesh.position.set(0, L.tableY + L.clothThick * 0.5, 0);
  animGroup.add(runnerMesh);
  runnerGeo.dispose();

  const drapeH = 0.20 * S;
  const drapeGeo = makeSubdividedSheet(runnerW * 0.96, drapeH, 0.012 * S, {
    segX: 10, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
    curveZ: 0.014 * S, pleatAmp: 0.009 * S, pleatCount: 3, centered: false
  });
  const drapeFront = makeMesh('table_cloth_drape_front', drapeGeo, matCloth);
  drapeFront.position.set(0, L.tableY + 0.002 * S, L.tableD * 0.5 + 0.010 * S);
  animGroup.add(drapeFront);

  const drapeBack = makeMesh('table_cloth_drape_back', drapeGeo, matCloth);
  drapeBack.rotation.y = Math.PI;
  drapeBack.position.set(0, L.tableY + 0.002 * S, -L.tableD * 0.5 - 0.010 * S);
  animGroup.add(drapeBack);
  drapeGeo.dispose();

  const tasselGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.008 * S], [0.009 * S, 0.036 * S], [0, 0.042 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tas = makeMesh(`cloth_tassel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tasselGeo, matBrass);
      tas.position.set(sx * runnerW * 0.42, L.tableY - drapeH - 0.028 * S, sz * (L.tableD * 0.5 + 0.018 * S));
      animGroup.add(tas);
    }
  }
  tasselGeo.dispose();

  const runeDiameter = Math.min(runnerW * 0.88, L.tableD * 0.68);
  mountSurfaceDecal('table_rune_circle', runnerMesh, matRuneDecal, [runeDiameter, runeDiameter], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -0.05 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Arcane Lectern & Articulated Grimoire (lid_pivot at Z < 0)
  const lecternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW + 0.08 * S, L.lecternH, L.bookD + 0.05 * S, 0.014 * S, 2, smooth, 0.88));
  const lecternBase = markNamedPart(makeMesh('grimoire_lectern', lecternBaseGeo, matBrass));
  lecternBase.position.set(0, L.tableY + L.clothThick + L.lecternH * 0.5 - 0.006 * S, L.lecternZ);
  animGroup.add(lecternBase);
  lecternBaseGeo.dispose();

  const bookBaseGeo = makeRoundedBox(L.bookW, L.bookThick * 0.25, L.bookD, 0.006 * S, 1, 2.5);
  const bookBase = makeMesh('grimoire_back_cover', bookBaseGeo, matWood);
  bookBase.position.set(0, L.tableY + L.clothThick + L.lecternH + L.bookThick * 0.10, L.lecternZ);
  animGroup.add(bookBase);
  bookBaseGeo.dispose();

  const pagesGeo = makeRoundedBox(L.bookW * 0.92, L.bookThick * 0.72, L.bookD * 0.92, 0.005 * S, 1, 2.4);
  const pagesMesh = markNamedPart(makeMesh('grimoire_pages', pagesGeo, matParchment));
  pagesMesh.position.set(0, L.tableY + L.clothThick + L.lecternH + L.bookThick * 0.55, L.lecternZ);
  animGroup.add(pagesMesh);
  pagesGeo.dispose();

  mountSurfaceDecal('grimoire_spell_diagram', pagesMesh, matPageDecal, [L.bookW * 0.84, L.bookD * 0.82], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bookHingeY, L.bookHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, 0.016 * S, L.bookD, 0.006 * S, 2, smooth));
  const coverMesh = markNamedPart(makeMesh('grimoire_front_cover', coverGeo, matWood));
  coverMesh.position.set(0, 0.008 * S, L.bookD * 0.5);
  lidOffset.add(coverMesh);
  coverGeo.dispose();

  const coverTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW * 0.52, 0.010 * S, L.bookD * 0.52, 0.004 * S, 1, 2.6));
  const coverTrim = makeMesh('grimoire_cover_trim', coverTrimGeo, matBrass);
  coverTrim.position.set(0, 0.018 * S, L.bookD * 0.5);
  lidOffset.add(coverTrim);
  coverTrimGeo.dispose();

  const coverGem = makeMesh('grimoire_cover_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matCrystal, false);
  coverGem.position.set(0, 0.032 * S, L.bookD * 0.5);
  lidOffset.add(coverGem);

  // 6. Levitating Arcane Focus Crystal & Astrolabe Ring (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.8 }
  }));

  const rCrystal = 0.072 * S;
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
  crystalGeo.scale(0.82, 1.48, 0.82);
  const coreCrystal = markNamedPart(makeMesh('arcane_focus_crystal', crystalGeo, matCrystal, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  crystalGeo.dispose();

  const astroRing = makeMesh('arcane_astrolabe_ring', new THREE.TorusGeometry(0.118 * S, 0.009 * S, 8, 22), matBrass, false);
  astroRing.rotation.set(0.52, 0.25, 0.34);
  astroRing.userData.allowFloat = true;
  corePivot.add(astroRing);

  // 7. Structure Knob: Corner Crystal Pylons, Triple Candelabra & Alchemical Inkwell
  if (L.hasCandelabraAndCrystals) {
    const sockGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.044 * S, 0.022 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const pylonGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    pylonGeo.scale(0.75, 1.85, 0.75);

    const pylonPositions = [
      ['l_b', -L.tableW * 0.39, -L.tableD * 0.34, 1.15],
      ['r_b', L.tableW * 0.39, -L.tableD * 0.34, 1.05],
      ['r_f', L.tableW * 0.39, L.tableD * 0.30, 0.92]
    ];
    for (const [tag, px, pz, hMul] of pylonPositions) {
      const sock = makeMesh(`pylon_socket_${tag}`, sockGeo, matBrass);
      sock.position.set(px, L.tableY - 0.006 * S, pz);
      animGroup.add(sock);

      const pylon = makeMesh(`pylon_crystal_${tag}`, pylonGeo, matCrystal, false);
      pylon.scale.set(1, hMul, 1);
      pylon.position.set(px, L.tableY + 0.052 * S * hMul, pz);
      pylon.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(pylon);
    }
    sockGeo.dispose();
    pylonGeo.dispose();

    // Rear Brass Conduit Arcs bridging rear pylons to lectern
    for (const sx of [-1, 1]) {
      const arcPts = [
        [sx * L.tableW * 0.38, L.tableY + 0.015 * S, -L.tableD * 0.33],
        [sx * L.tableW * 0.24, L.tableY + 0.125 * S, -L.tableD * 0.28],
        [sx * (L.bookW * 0.52), L.tableY + L.lecternH * 0.72, L.lecternZ - 0.02 * S]
      ];
      const arcGeo = makeTaperedTube(arcPts, [0.013 * S, 0.010 * S, 0.012 * S], 12, 8, { profile: 'round' });
      const arcMesh = makeMesh(`arcane_conduit_arc_${sx > 0 ? 'l' : 'r'}`, arcGeo, matBrass);
      animGroup.add(arcMesh);
      arcGeo.dispose();
    }

    // Asymmetric Hero Accent (Front-Left): Triple Wax Candelabra Cluster
    const candBaseX = -L.tableW * 0.38;
    const candBaseZ = L.tableD * 0.29;
    const saucerGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.074 * S, 0.016 * S], [0.056 * S, 0.022 * S], [0, 0.014 * S]
    ], 14);
    const saucer = markNamedPart(makeMesh('candelabra_saucer', saucerGeo, matBrass));
    saucer.position.set(candBaseX, L.tableY - 0.004 * S, candBaseZ);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0.010 * S], [0.008 * S, 0.026 * S], [0, 0.042 * S]
    ], 8);
    const candles = [
      [1, 0, 0, 0.115 * S, 0.017 * S],
      [2, -0.028 * S, 0.022 * S, 0.078 * S, 0.015 * S],
      [3, 0.026 * S, 0.018 * S, 0.062 * S, 0.014 * S]
    ];
    for (const [ci, ox, oz, ch, rCandle] of candles) {
      const cGeo = new THREE.CylinderGeometry(rCandle * 0.92, rCandle, ch, 10);
      const candle = makeMesh(`ritual_candle_${ci}`, cGeo, matWax);
      candle.position.set(candBaseX + ox, L.tableY + 0.010 * S + ch * 0.5, candBaseZ + oz);
      candle.rotation.z = (rand() - 0.5) * 0.06;
      animGroup.add(candle);
      cGeo.dispose();

      const flame = makeMesh(`ritual_flame_${ci}`, flameGeo, matFlame, false);
      flame.position.set(candBaseX + ox, L.tableY + 0.010 * S + ch + 0.002 * S, candBaseZ + oz);
      animGroup.add(flame);
    }
    flameGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.tableY + L.clothThick + 0.004 * S, 0.11 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('interior_socket', drawerOffset, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.tableW * 0.38, L.tableY + 0.004 * S, L.tableD * 0.29], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.tableW * 0.39, L.tableY + 0.004 * S, L.tableD * 0.30], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_enchanting_table',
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