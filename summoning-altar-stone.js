// Asset: summoning_altar_stone | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (with zeroed core_pivot energy core)
// Stylized stepped octagonal ritual dais, carved monolith pedestal, rune tablets, braziers & levitating crystal.

export const meta = {
  id: 'summoning_altar_stone',
  name: 'Summoning Altar Stone',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_trigger', 'emissive_night_glow', 'customizable_colorway'],
  sceneTags: ['dungeon', 'altar', 'summoning', 'ritual', 'arcane', 'stone', 'magic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the altar ritual basin for placing tomes, relics, or offerings',
    vfx_core: 'Levitating summoning crystal center for arcane aura or portal VFX',
    front_entry: 'Front dais step anchor for ritual circles or interaction prompts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'mossy_ruin', 'crimson_bloodstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasCornerBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRuneArch: {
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
      label: 'Obsidian Summoning Altar',
      values: { colorway: 'obsidian_arcane', accentColor: '', altarHeight: 1.05, hasCornerBraziers: true, hasRuneArch: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mossy Shrine',
      values: { colorway: 'mossy_ruin', accentColor: '', altarHeight: 0.85, hasCornerBraziers: false, hasRuneArch: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bloodstone Sanctum',
      values: { colorway: 'crimson_bloodstone', accentColor: '', altarHeight: 1.30, hasCornerBraziers: true, hasRuneArch: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Midnight Ritual',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', altarHeight: 1.10, hasCornerBraziers: true, hasRuneArch: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Brazier Pedestal',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', altarHeight: 1.00, hasCornerBraziers: true, hasRuneArch: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_rune_obelisk',
    'iron_ritual_brazier',
    'ancient_grimoire_lectern',
    'dungeon_summoning_circle_vfx'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'mossy_ruin', 'crimson_bloodstone'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarHeight = clamp(options.altarHeight, 0.85, 1.35, 1.05);
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const hasRuneArch = options.hasRuneArch !== undefined ? Boolean(options.hasRuneArch) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarHeight, hasCornerBraziers, hasRuneArch, nightMode, scale: scaleVal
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
    obsidian_arcane:    { stone: '#5B6270', obsidian: '#2B303A', iron: '#3A414A', brass: '#D4A24C', wax: '#EDE3CE', rune: '#00E5FF', flame: '#48D1FF' },
    mossy_ruin:         { stone: '#6E7970', obsidian: '#3B443E', iron: '#444C4A', brass: '#C79B52', wax: '#F2E7CF', rune: '#4ADE80', flame: '#FF9E2C' },
    crimson_bloodstone: { stone: '#584B52', obsidian: '#2F2329', iron: '#352D33', brass: '#DFAA4F', wax: '#EADBC8', rune: '#FF3B6B', flame: '#FF6B35' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const daisLowerH = 0.12 * S;
  const daisUpperH = 0.11 * S;
  const rDaisLower = 1.02 * S;
  const rDaisUpper = 0.80 * S;
  const daisTopY = daisLowerH + daisUpperH - 0.012 * S;
  const tableThick = 0.13 * S;
  const pedestalH = Math.max(0.46 * S, altarHeight * S - daisTopY - tableThick);
  const pedestalW = 0.66 * S;
  const pedestalD = 0.56 * S;
  const tableW = 0.86 * S;
  const tableD = 0.74 * S;
  const tableTopY = daisTopY + pedestalH - 0.015 * S + tableThick;
  const rBasin = 0.27 * S;
  const coreY = tableTopY + 0.34 * S;
  const rCrystal = 0.088 * S;
  const crystalH = 0.34 * S;
  const rRing = 0.21 * S;
  const brazierDist = 0.64 * S;
  const rBrazier = 0.105 * S;
  const brazierH = 0.44 * S;

  const L = strictLayout({
    S, daisLowerH, daisUpperH, rDaisLower, rDaisUpper, daisTopY,
    tableThick, pedestalH, pedestalW, pedestalD, tableW, tableD, tableTopY,
    rBasin, coreY, rCrystal, crystalH, rRing, brazierDist, rBrazier, brazierH
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matObsidian = makeMat('mat_altar_obsidian', 'stone_mineral', {
    color: pal.obsidian,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_altar_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.54,
    metalness: 0.02
  });
  const matRune = makeMat('mat_altar_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_altar_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.50 : 0.42,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matSigilDecal = makeCanvasDecal('mat_altar_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let t = 0; t < 2; t++) {
      ctx2d.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 - Math.PI / 2 + t * (Math.PI / 3);
        const px = cx + Math.cos(a) * r * 0.74;
        const py = cy + Math.sin(a) * r * 0.74;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();
    }
    ctx2d.fillStyle = runeHex;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * r * 0.89, cy + Math.sin(a) * r * 0.89, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.22, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  const matTabletDecal = makeCanvasDecal('mat_altar_tablet_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.48);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.28, h * 0.48);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.moveTo(w * 0.34, h * 0.36);
    ctx2d.lineTo(w * 0.66, h * 0.36);
    ctx2d.stroke();
  }, {
    width: 128, height: 192, transparent: false,
    roughness: 0.30, metalness: 0.20,
    emissive: runeHex, emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const rColor = rHex(applied.accentColor, p.rune);
    const fColor = rHex(applied.accentColor, p.flame);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_obsidian) matByName.mat_altar_obsidian.color.set(p.obsidian);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_wax) matByName.mat_altar_wax.color.set(p.wax);
    if (matByName.mat_altar_rune) {
      matByName.mat_altar_rune.color.set(rColor);
      setDayEmissive(matByName.mat_altar_rune, rColor, 0.24);
      setNightEmissive(matByName.mat_altar_rune, rColor, 1.40);
    }
    if (matByName.mat_altar_flame) {
      matByName.mat_altar_flame.color.set(fColor);
      setDayEmissive(matByName.mat_altar_flame, fColor, 0.42);
      setNightEmissive(matByName.mat_altar_flame, fColor, 1.50);
    }
    if (matByName.mat_altar_sigil_decal) {
      setDayEmissive(matByName.mat_altar_sigil_decal, rColor, 0.22);
      setNightEmissive(matByName.mat_altar_sigil_decal, rColor, 1.30);
    }
    if (matByName.mat_altar_tablet_decal) {
      setDayEmissive(matByName.mat_altar_tablet_decal, rColor, 0.16);
      setNightEmissive(matByName.mat_altar_tablet_decal, rColor, 0.95);
    }
  });

  // --- Primary: Stepped Octagonal Ritual Dais ---
  const daisLowerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDaisLower), L.daisLowerH, 0.018 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }
  ));
  const daisLower = markNamedPart(makeMesh('altar_dais_lower', daisLowerGeo, matStone));
  daisLower.position.set(0, L.daisLowerH * 0.5, 0);
  animGroup.add(daisLower);
  daisLowerGeo.dispose();

  const daisUpperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDaisUpper), L.daisUpperH, 0.016 * S, { axis: 'y', cornerRadius: 0.026 * S, bevelSegments: 2 }
  ));
  const daisUpper = markNamedPart(makeMesh('altar_dais_upper', daisUpperGeo, matObsidian));
  daisUpper.position.set(0, L.daisLowerH + L.daisUpperH * 0.5 - 0.012 * S, 0);
  animGroup.add(daisUpper);
  daisUpperGeo.dispose();

  // --- Primary: Tapered Monolith Pedestal & Overhanging Altar Table ---
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.pedestalW, L.pedestalH + 0.02 * S, L.pedestalD, 0.036 * S,
    { segments: 2, smoothness: 2.35, taper: 0.88, taperAnchor: 'bottom' }
  ));
  const pedestalMesh = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedestalMesh.position.set(0, L.daisTopY + (L.pedestalH + 0.02 * S) * 0.5 - 0.02 * S, 0);
  animGroup.add(pedestalMesh);
  pedGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.pedestalW + 0.06 * S, 0.065 * S, L.pedestalD + 0.06 * S, 0.016 * S,
    { segments: 2, smoothness: 2.4, taper: 0.94, taperAnchor: 'bottom' }
  ));
  const plinthTrim = makeMesh('altar_pedestal_plinth', plinthTrimGeo, matObsidian);
  plinthTrim.position.set(0, L.daisTopY + 0.024 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const tableGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.tableW, L.tableThick, L.tableD, 0.028 * S,
    { segments: 2, smoothness: 2.4, taper: 1.06, taperAnchor: 'bottom' }
  ));
  const tableMesh = markNamedPart(makeMesh('altar_table_slab', tableGeo, matStone));
  tableMesh.position.set(0, L.tableTopY - L.tableThick * 0.5, 0);
  animGroup.add(tableMesh);
  tableGeo.dispose();

  // --- Ritual Basin & Circular Sigil Decal ---
  const basinSegs = lodSeg(20, 12);
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBasin + 0.048 * S, 0],
    [L.rBasin + 0.042 * S, 0.032 * S],
    [L.rBasin + 0.010 * S, 0.036 * S],
    [L.rBasin - 0.006 * S, 0.016 * S],
    [0, 0.016 * S]
  ], basinSegs));
  const basinMesh = markNamedPart(makeMesh('altar_ritual_basin', basinGeo, matObsidian));
  basinMesh.position.set(0, L.tableTopY - 0.008 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const sigilPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rBasin - 0.008 * S, 0],
    [L.rBasin - 0.012 * S, 0.012 * S],
    [0, 0.012 * S]
  ], basinSegs);
  const sigilPlate = makeMesh('altar_sigil_disc', sigilPlateGeo, matObsidian);
  sigilPlate.position.set(0, L.tableTopY + 0.006 * S, 0);
  animGroup.add(sigilPlate);
  sigilPlateGeo.dispose();

  const sigilDiam = (L.rBasin - 0.018 * S) * 1.82;
  mountSurfaceDecal('altar_sigil_decal', sigilPlate, matSigilDecal, [sigilDiam, sigilDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Secondary: Corner Buttresses, Collars, Rivets & Flank Rings ---
  const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.115 * S, L.pedestalH * 0.90, 0.115 * S, 0.020 * S,
    { segments: 2, smoothness: 2.4, taper: 0.82, taperAnchor: 'bottom' }
  ));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.042 * S, 0.132 * S, 0.010 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  let bIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      bIdx++;
      const bx = sx * (L.pedestalW * 0.5 - 0.018 * S);
      const bz = sz * (L.pedestalD * 0.5 - 0.018 * S);
      const butt = makeMesh(`altar_buttress_${bIdx}`, buttGeo, matObsidian);
      butt.position.set(bx, L.daisTopY + L.pedestalH * 0.43, bz);
      animGroup.add(butt);

      const collar = makeMesh(`altar_collar_${bIdx}`, collarGeo, matBrass);
      collar.position.set(bx * 0.97, L.daisTopY + L.pedestalH * 0.78, bz * 0.97);
      animGroup.add(collar);

      const rivet = makeMesh(`altar_rivet_${bIdx}`, rivetGeo, matBrass);
      rivet.position.set(bx + sx * 0.048 * S, L.daisTopY + L.pedestalH * 0.78, bz + sz * 0.048 * S);
      animGroup.add(rivet);
    }

    const sideRing = makeMesh(`altar_flank_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14), matIron);
    sideRing.rotation.y = Math.PI / 2;
    sideRing.position.set(sx * (L.pedestalW * 0.5 + 0.012 * S), L.daisTopY + L.pedestalH * 0.54, 0);
    animGroup.add(sideRing);

    const ringMount = makeMesh(`altar_flank_mount_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    ringMount.scale.set(1.3, 1.5, 1.5);
    ringMount.position.set(sx * (L.pedestalW * 0.5 - 0.004 * S), L.daisTopY + L.pedestalH * 0.59, 0);
    animGroup.add(ringMount);
  }
  buttGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose();

  // --- Secondary: Front & Rear Recessed Rune Tablets (4-View Polish) ---
  const tabW = 0.24 * S;
  const tabH = Math.min(0.32 * S, L.pedestalH * 0.68);
  const tabD = 0.042 * S;
  const tabY = L.daisTopY + L.pedestalH * 0.50;
  for (const [sideTag, sz, faceDir] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const tabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(tabW, tabH, tabD, 0.030 * S, 0.018 * S, 0.008 * S, { upAxis: faceDir }));
    const tabMesh = markNamedPart(makeMesh(`altar_tablet_${sideTag}`, tabGeo, matBrass));
    tabMesh.position.set(0, tabY, sz * (L.pedestalD * 0.5 + 0.006 * S));
    animGroup.add(tabMesh);
    tabGeo.dispose();

    mountSurfaceDecal(`altar_tablet_rune_${sideTag}`, tabMesh, matTabletDecal, [tabW - 0.068 * S, tabH - 0.068 * S], {
      face: faceDir,
      insideRecess: true,
      recessDepth: 0.016 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- Tertiary Asymmetric Storytelling: Wax Candles (Front-Right) & Ritual Chalice (Front-Left) ---
  const candleSpecs = [
    { dx: -0.29 * S, dz: 0.23 * S, r: 0.022 * S, h: 0.095 * S },
    { dx: -0.24 * S, dz: 0.25 * S, r: 0.018 * S, h: 0.068 * S },
    { dx: -0.32 * S, dz: 0.18 * S, r: 0.016 * S, h: 0.052 * S }
  ];
  const flameTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.012 * S, 0.010 * S], [0.008 * S, 0.026 * S], [0, 0.040 * S]
  ], 6)));
  for (const [ci, c] of candleSpecs.entries()) {
    const cGeo = makeLatheProfile([
      [0, 0], [c.r * 1.08, 0], [c.r, c.h * 0.85], [c.r * 0.82, c.h], [0, c.h * 0.94]
    ], 10);
    const candle = makeMesh(`altar_candle_${ci + 1}`, cGeo, matWax);
    candle.position.set(c.dx, L.tableTopY - 0.006 * S, c.dz);
    candle.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(candle);
    cGeo.dispose();

    const cf = makeMesh(`altar_candle_flame_${ci + 1}`, flameTipGeo, matFlame, false);
    cf.position.set(c.dx, L.tableTopY + c.h - 0.008 * S, c.dz);
    animGroup.add(cf);
  }
  flameTipGeo.dispose();

  const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.040 * S, 0.014 * S], [0.014 * S, 0.026 * S],
    [0.012 * S, 0.068 * S], [0.048 * S, 0.095 * S], [0.056 * S, 0.132 * S],
    [0.044 * S, 0.134 * S], [0.036 * S, 0.102 * S], [0, 0.092 * S]
  ], lodSeg(14, 10)));
  const chalice = markNamedPart(makeMesh('altar_ritual_chalice', chaliceGeo, matBrass));
  chalice.position.set(0.28 * S, L.tableTopY - 0.006 * S, 0.21 * S);
  animGroup.add(chalice);
  chaliceGeo.dispose();

  // --- Structure Toggle 1: 4 Forged-Iron Corner Braziers ---
  if (hasCornerBraziers) {
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBrazier * 0.45, 0], [L.rBrazier * 0.92, 0.048 * S],
      [L.rBrazier, 0.095 * S], [L.rBrazier * 0.82, 0.098 * S],
      [L.rBrazier * 0.72, 0.042 * S], [0, 0.036 * S]
    ], lodSeg(14, 10)));
    const brazierFlameGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [L.rBrazier * 0.62, 0.024 * S], [L.rBrazier * 0.48, 0.088 * S],
      [L.rBrazier * 0.22, 0.145 * S], [0, 0.195 * S]
    ], 6)));

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const bx = Math.cos(ang) * L.brazierDist;
      const bz = Math.sin(ang) * L.brazierDist;
      const bowlY = L.daisTopY + L.brazierH;

      const bowl = makeMesh(`altar_brazier_bowl_${i + 1}`, bowlGeo, matIron);
      bowl.position.set(bx, bowlY, bz);
      animGroup.add(bowl);

      const flame = makeMesh(`altar_brazier_flame_${i + 1}`, brazierFlameGeo, matFlame, false);
      flame.position.set(bx, bowlY + 0.028 * S, bz);
      flame.rotation.y = ang;
      animGroup.add(flame);

      for (let legIdx = 0; legIdx < 3; legIdx++) {
        const la = ang + (legIdx / 3) * Math.PI * 2;
        const pTop = [bx + Math.cos(la) * L.rBrazier * 0.68, bowlY + 0.035 * S, bz + Math.sin(la) * L.rBrazier * 0.68];
        const pBot = [bx + Math.cos(la) * L.rBrazier * 1.05, L.daisTopY - 0.012 * S, bz + Math.sin(la) * L.rBrazier * 1.05];
        makeStrutBetween(`altar_brazier_leg_${i + 1}_${legIdx + 1}`, pTop, pBot, [0.014 * S, 0.018 * S], matIron, {
          embed: 0.014 * S, radialSeg: 6, parent: animGroup
        });
      }
    }
    bowlGeo.dispose();
    brazierFlameGeo.dispose();
  }

  // --- Structure Toggle 2: Twin Curved Summoning Rune Arch Horns ---
  if (hasRuneArch) {
    const archTopY = L.coreY + L.crystalH * 0.78;
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const hornPts = [
        [sx * 0.56 * S, L.daisTopY - 0.025 * S, -0.34 * S],
        [sx * 0.62 * S, L.tableTopY - 0.05 * S, -0.36 * S],
        [sx * 0.54 * S, L.coreY + 0.04 * S, -0.30 * S],
        [sx * 0.28 * S, archTopY, -0.22 * S],
        [sx * 0.12 * S, archTopY + 0.08 * S, -0.18 * S]
      ];
      const hornRadii = [0.115 * S, 0.095 * S, 0.078 * S, 0.056 * S, 0.026 * S];
      const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, hornRadii, {
        tubularSeg: lodSeg(16, 10), radialSeg: 8, profile: 'rect', squareness: 0.72, aspect: 0.85, capEnds: true
      }));
      const hornMesh = markNamedPart(makeMesh(`altar_rune_horn_${sideTag}`, hornGeo, matStone));
      animGroup.add(hornMesh);
      hornGeo.dispose();

      const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.052 * S, 0.16 * S, 0.012 * S, 1, 3.0));
      const bandMesh = makeMesh(`altar_horn_band_${sideTag}`, bandGeo, matBrass);
      bandMesh.position.set(sx * 0.59 * S, L.tableTopY - 0.06 * S, -0.35 * S);
      bandMesh.rotation.z = sx * 0.14;
      animGroup.add(bandMesh);
      bandGeo.dispose();
    }

    const keystoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const keystone = markNamedPart(makeMesh('altar_arch_keystone', keystoneGeo, matRune, false));
    keystone.position.set(0, archTopY + 0.11 * S, -0.17 * S);
    keystone.scale.set(0.75, 1.35, 0.65);
    keystone.userData.allowFloat = true;
    animGroup.add(keystone);
    keystoneGeo.dispose();
  }

  // --- Standard Energy Core Pivot (Zeroed Rest Pose + Idle Spin/Bob) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.7 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.crystalH * 0.5],
    [L.rCrystal * 0.82, -L.crystalH * 0.14],
    [L.rCrystal, L.crystalH * 0.08],
    [L.rCrystal * 0.68, L.crystalH * 0.28],
    [0, L.crystalH * 0.5]
  ], 6)));
  const crystalMesh = markNamedPart(makeMesh('altar_core_crystal', crystalGeo, matRune, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const ringOffset = makeOffsetGroup(corePivot, 'core_ring_offset', { rot: [0.36, 0, 0.24] });
  const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.015 * S, 8, lodSeg(24, 14)));
  const ringMesh = markNamedPart(makeMesh('altar_core_ring', ringGeo, matBrass, false));
  ringMesh.userData.allowFloat = true;
  ringOffset.add(ringMesh);
  ringGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const stud = makeMesh(`altar_core_stud_${i + 1}`, studGeo, matRune, false);
    stud.position.set(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0);
    stud.userData.allowFloat = true;
    ringOffset.add(stud);
  }
  studGeo.dispose();

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.tableTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rDaisLower + 0.05 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(daisLower, {
    name: 'col_altar_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedestalMesh, tableMesh], {
    name: 'col_altar_pedestal',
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