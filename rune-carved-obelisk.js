// Asset: rune_carved_obelisk | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'rune_carved_obelisk',
  name: 'Rune Carved Obelisk',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'arcane_waypoint', 'emissive_landmark', 'customizable_colorway'],
  sceneTags: ['dungeon', 'obelisk', 'rune', 'monolith', 'arcane', 'stone', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex crown socket above the pyramidion for floating relics or beacon VFX',
    front_entry: 'Front plinth offering ledge facing +Z for quest pickups or ritual props',
    slot_1: 'Plinth corner offering slot for candles, scrolls, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_cyan',
      options: ['obsidian_cyan', 'mossy_granite', 'sunstone_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    obeliskHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.8,
      step: 0.2
    },
    hasFloatingCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrazierPillars: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Arcane Obelisk',
      values: { colorway: 'obsidian_cyan', accentColor: '', obeliskHeight: 2.8, hasFloatingCrown: true, hasBrazierPillars: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Weathered Waystone',
      values: { colorway: 'mossy_granite', accentColor: '', obeliskHeight: 2.2, hasFloatingCrown: false, hasBrazierPillars: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sunstone Monolith',
      values: { colorway: 'sunstone_gold', accentColor: '', obeliskHeight: 3.8, hasFloatingCrown: true, hasBrazierPillars: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Blood-Rune Spire',
      values: { colorway: 'obsidian_cyan', accentColor: '#FF3B6B', obeliskHeight: 3.0, hasFloatingCrown: true, hasBrazierPillars: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Capped Sanctuary Obelisk',
      values: { colorway: 'mossy_granite', accentColor: '#FF9E2C', obeliskHeight: 3.2, hasFloatingCrown: false, hasBrazierPillars: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_rune_pedestal',
    'dungeon_brazier_stand',
    'mossy_waystone_marker',
    'crystal_mana_pylon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_cyan', 'mossy_granite', 'sunstone_gold'], 'obsidian_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const obeliskHeight = clamp(options.obeliskHeight, 2.2, 3.8, 2.8);
  const hasFloatingCrown = options.hasFloatingCrown !== undefined ? Boolean(options.hasFloatingCrown) : true;
  const hasBrazierPillars = options.hasBrazierPillars !== undefined ? Boolean(options.hasBrazierPillars) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, obeliskHeight, hasFloatingCrown, hasBrazierPillars, nightMode, scale: scaleVal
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
    obsidian_cyan: { stone: '#4E5563', plinth: '#393F4A', iron: '#2C313A', brass: '#C99B49', moss: '#3B6E4C', rune: '#00E5FF', tabletBg: '#232833' },
    mossy_granite: { stone: '#7A828E', plinth: '#5C636E', iron: '#3A414A', brass: '#B89552', moss: '#4E8A44', rune: '#5CE67A', tabletBg: '#3A4048' },
    sunstone_gold: { stone: '#C49F6E', plinth: '#9A784C', iron: '#4A3C31', brass: '#E2B44B', moss: '#6E7F3E', rune: '#FF9E2C', tabletBg: '#5C4428' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthBotW = 1.46 * S;
  const plinthBotH = 0.16 * S;
  const plinthMidW = 1.06 * S;
  const plinthMidH = 0.18 * S;
  const plinthTopY = plinthBotH + plinthMidH - 0.012 * S;
  const collarW = 0.76 * S;
  const collarH = 0.13 * S;
  const shaftBotY = plinthTopY + collarH * 0.72;
  const pyramidionH = 0.44 * S;
  const shaftH = Math.max(1.25 * S, (obeliskHeight * S) - shaftBotY - pyramidionH);
  const shaftBotW = 0.62 * S;
  const shaftTaper = 0.66;
  const shaftTopW = shaftBotW * shaftTaper;
  const shaftTopY = shaftBotY + shaftH;
  const apexY = shaftTopY + pyramidionH;
  const slopeRad = Math.atan2((shaftBotW - shaftTopW) * 0.5, shaftH);

  const L = strictLayout({
    S, plinthBotW, plinthBotH, plinthMidW, plinthMidH, plinthTopY,
    collarW, collarH, shaftBotY, shaftH, shaftBotW, shaftTaper, shaftTopW,
    shaftTopY, pyramidionH, apexY, slopeRad, hasFloatingCrown, hasBrazierPillars
  });

  const halfWAtY = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
    return L.shaftBotW * 0.5 * (1 - (1 - L.shaftTaper) * t);
  };

  const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_plinth_stone', 'primary_surface', {
    color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_trim_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_trim_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_moss_accent', 'cloth_accent', {
    color: pal.moss, roughness: 0.86, metalness: 0.0
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matRuneCore, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

  const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.tabletBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    const drawGlyph = (cx, cy, r, kind) => {
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.strokeStyle = runeHex;
      ctx2d.lineWidth = 9;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.beginPath();
      if (kind === 0) {
        ctx2d.moveTo(0, -r); ctx2d.lineTo(r * 0.72, 0); ctx2d.lineTo(0, r); ctx2d.lineTo(-r * 0.72, 0); ctx2d.closePath();
        ctx2d.moveTo(0, -r * 0.45); ctx2d.lineTo(0, r * 0.45);
      } else if (kind === 1) {
        ctx2d.moveTo(-r * 0.55, -r * 0.85); ctx2d.lineTo(r * 0.55, -r * 0.15);
        ctx2d.lineTo(-r * 0.55, r * 0.55); ctx2d.lineTo(r * 0.55, r * 0.85);
        ctx2d.moveTo(0, -r); ctx2d.lineTo(0, r);
      } else if (kind === 2) {
        ctx2d.arc(0, 0, r * 0.58, 0, Math.PI * 2);
        ctx2d.moveTo(-r * 0.8, 0); ctx2d.lineTo(r * 0.8, 0);
        ctx2d.moveTo(0, -r); ctx2d.lineTo(0, r);
      } else {
        ctx2d.moveTo(-r * 0.65, r * 0.75); ctx2d.lineTo(0, -r * 0.9); ctx2d.lineTo(r * 0.65, r * 0.75);
        ctx2d.moveTo(-r * 0.45, r * 0.1); ctx2d.lineTo(r * 0.45, r * 0.1);
      }
      ctx2d.stroke();
      ctx2d.restore();
    };

    const rows = 4;
    for (let i = 0; i < rows; i++) {
      const cy = h * (0.17 + i * 0.22);
      drawGlyph(w * 0.5, cy, w * 0.24, i % 4);
      if (i < rows - 1) {
        ctx2d.fillStyle = runeHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, cy + h * 0.11, 5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, {
    width: 256, height: 512, roughness: 0.46, metalness: 0.12,
    transparent: false,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
    if (matByName.mat_trim_iron) matByName.mat_trim_iron.color.set(p.iron);
    if (matByName.mat_trim_brass) matByName.mat_trim_brass.color.set(p.brass);
    if (matByName.mat_moss_accent) matByName.mat_moss_accent.color.set(p.moss);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(rColor);
      setDayEmissive(matByName.mat_rune_core, rColor, 0.28);
      setNightEmissive(matByName.mat_rune_core, rColor, 1.45);
    }
    if (matByName.mat_rune_decal) {
      setDayEmissive(matByName.mat_rune_decal, rColor, 0.22);
      setNightEmissive(matByName.mat_rune_decal, rColor, 1.15);
    }
  });

  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotW, 0.036 * S, {
    segments: 2, smoothness: roleProfile.smoothness, taper: 0.94, taperAnchor: 'bottom'
  }));
  const plinthBot = markNamedPart(makeMesh('obelisk_plinth_base', plinthBotGeo, matPlinth));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMidW, L.plinthMidH, L.plinthMidW, 0.032 * S, {
    segments: 2, smoothness: 2.45, taper: 0.92, taperAnchor: 'bottom'
  }));
  const plinthMid = markNamedPart(makeMesh('obelisk_plinth_mid', plinthMidGeo, matStone));
  plinthMid.position.set(0, L.plinthBotH - 0.012 * S + L.plinthMidH * 0.5, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.024 * S, {
    segments: 2, smoothness: 2.5, taper: 0.92, taperAnchor: 'bottom'
  }));
  const collarMesh = markNamedPart(makeMesh('obelisk_base_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthTopY + L.collarH * 0.5 - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.36 * S, 0.22 * S, 0.022 * S, {
    segments: 2, smoothness: 2.45, taper: 0.72, taperAnchor: 'bottom'
  }));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.collarH + 0.03 * S, 0.08 * S, 0.012 * S, 1, 2.8));
  const rRivet = 0.016 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const sx = Math.sign(Math.cos(ang));
    const sz = Math.sign(Math.sin(ang));

    const buttress = makeMesh(`obelisk_buttress_${i + 1}`, buttressGeo, matPlinth);
    buttress.position.set(sx * L.plinthMidW * 0.34, L.plinthBotH + 0.16 * S, sz * L.plinthMidW * 0.34);
    buttress.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(buttress);

    const cornerClamp = makeMesh(`collar_clamp_${i + 1}`, clampGeo, matBrass);
    cornerClamp.position.set(sx * (L.collarW * 0.5 - 0.024 * S), L.plinthTopY + L.collarH * 0.5 - 0.010 * S, sz * (L.collarW * 0.5 - 0.024 * S));
    animGroup.add(cornerClamp);

    const rivet = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(sx * (L.collarW * 0.5 + 0.012 * S), L.plinthTopY + L.collarH * 0.52, sz * (L.collarW * 0.5 + 0.012 * S));
    animGroup.add(rivet);
  }
  buttressGeo.dispose();
  clampGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotW, 0.038 * S, {
    segments: 2, smoothness: 2.5, taper: L.shaftTaper, taperAnchor: 'bottom'
  }));
  const shaftMesh = markNamedPart(makeMesh('obelisk_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const crownCollarW = L.shaftTopW + 0.064 * S;
  const crownCollarH = 0.088 * S;
  const crownCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownCollarW, crownCollarH, crownCollarW, 0.018 * S, {
    segments: 2, smoothness: 2.5, taper: 0.95, taperAnchor: 'bottom'
  }));
  const crownCollar = markNamedPart(makeMesh('obelisk_crown_collar', crownCollarGeo, matIron));
  crownCollar.position.set(0, L.shaftTopY - 0.012 * S, 0);
  animGroup.add(crownCollar);
  crownCollarGeo.dispose();

  const rPyrBase = (L.shaftTopW * 0.5) * Math.SQRT2 * 0.98;
  const pyrRaw = makeLatheProfile([
    [0, 0],
    [rPyrBase, 0],
    [rPyrBase * 0.92, 0.04 * S],
    [rPyrBase * 0.16, L.pyramidionH * 0.90],
    [0, L.pyramidionH]
  ], 4);
  const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(pyrRaw));
  const pyramidionMesh = markNamedPart(makeMesh('obelisk_pyramidion', pyrGeo, matStone));
  pyramidionMesh.position.set(0, L.shaftTopY + 0.015 * S, 0);
  pyramidionMesh.rotation.y = Math.PI * 0.25;
  animGroup.add(pyramidionMesh);
  pyrGeo.dispose();

  const capFinialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const capFinial = makeMesh('obelisk_apex_finial', capFinialGeo, matBrass);
  capFinial.position.set(0, L.apexY - 0.012 * S, 0);
  capFinial.scale.set(1.0, 1.35, 1.0);
  animGroup.add(capFinial);
  capFinialGeo.dispose();

  for (const [bIdx, yFrac] of [[1, 0.14], [2, 0.86]]) {
    const bandY = L.shaftBotY + L.shaftH * yFrac;
    const bandW = halfWAtY(bandY) * 2 + 0.048 * S;
    const bandH = 0.068 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, bandH, bandW, 0.014 * S, {
      segments: 1, smoothness: 2.6, taper: 0.97, taperAnchor: 'bottom'
    }));
    const bandMesh = makeMesh(`obelisk_iron_band_${bIdx}`, bandGeo, matIron);
    bandMesh.position.set(0, bandY, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const stud = makeMesh(`band_${bIdx}_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        stud.position.set(sx * (bandW * 0.5 - 0.004 * S), bandY, sz * (bandW * 0.5 - 0.004 * S));
        animGroup.add(stud);
      }
    }
  }
  rivetGeo.dispose();

  const tabletY = L.shaftBotY + L.shaftH * 0.50;
  const tabletW = L.shaftBotW * 0.46;
  const tabletH = L.shaftH * 0.60;
  const tabletD = 0.046 * S;
  const tabletRecess = 0.016 * S;
  const tabletSurfaceDist = halfWAtY(tabletY) + 0.008 * S;
  const tabletGeo = bakeConvexEdgeHighlight(makeRecessedPanel(tabletW, tabletH, tabletD, 0.036 * S, tabletRecess, 0.008 * S, { upAxis: '+z' }));

  const faceConfigs = [
    { tag: 'front', ry: 0 },
    { tag: 'back', ry: Math.PI },
    { tag: 'left', ry: Math.PI * 0.5 },
    { tag: 'right', ry: -Math.PI * 0.5 }
  ];
  for (const fc of faceConfigs) {
    const faceGroup = makeGroup(`rune_tablet_${fc.tag}_grp`);
    faceGroup.position.set(0, tabletY, 0);
    faceGroup.rotation.y = fc.ry;
    animGroup.add(faceGroup);

    const tabletMesh = markNamedPart(makeMesh(`rune_tablet_${fc.tag}`, tabletGeo, matPlinth));
    tabletMesh.position.set(0, 0, tabletSurfaceDist);
    tabletMesh.rotation.x = -L.slopeRad;
    faceGroup.add(tabletMesh);

    mountSurfaceDecal(`rune_script_${fc.tag}`, tabletMesh, matRuneDecal, [tabletW * 0.72, tabletH * 0.84], {
      face: '+z',
      insideRecess: true,
      recessDepth: tabletRecess,
      surfaceOffset: 0.0045 * S,
      parent: faceGroup
    });
  }
  tabletGeo.dispose();

  if (L.hasFloatingCrown) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.apexY + 0.28 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.7 }
    }));

    const rCrystal = 0.115 * S;
    const crystalRaw = makeLatheProfile([
      [0, -0.22 * S],
      [rCrystal, -0.02 * S],
      [rCrystal * 0.88, 0.06 * S],
      [0, 0.24 * S]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw));
    const crystalMesh = markNamedPart(makeMesh('arcane_crown_crystal', crystalGeo, matRuneCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const rOrbit = 0.23 * S;
    const haloGeo = new THREE.TorusGeometry(rOrbit, 0.016 * S, 8, 24);
    const haloMesh = makeMesh('arcane_crown_halo', haloGeo, matBrass, false);
    haloMesh.rotation.x = Math.PI * 0.5 + 0.22;
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);
    haloGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      const shard = makeMesh(`arcane_orbit_shard_${k + 1}`, shardGeo, matRuneCore, false);
      shard.position.set(Math.cos(a) * rOrbit, Math.sin(a) * 0.045 * S, Math.sin(a) * rOrbit);
      shard.scale.set(0.75, 1.45, 0.75);
      shard.userData.allowFloat = true;
      corePivot.add(shard);
    }
    shardGeo.dispose();
  }

  if (L.hasBrazierPillars) {
    const rBrazier = 0.15 * S;
    const brazierH = 0.42 * S;
    const maxOffset = L.plinthBotW * 0.5 - rBrazier - 0.028 * S;
    const brazierSpecs = [
      { tag: 'l', x: -maxOffset, z: maxOffset * 0.62 },
      { tag: 'r', x: maxOffset, z: -maxOffset * 0.52 }
    ];

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(rBrazier * 1.45, brazierH, rBrazier * 1.45, 0.020 * S, {
      segments: 2, smoothness: 2.45, taper: 0.84, taperAnchor: 'bottom'
    }));
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [rBrazier * 0.55, 0],
      [rBrazier * 0.96, 0.065 * S],
      [rBrazier * 1.02, 0.105 * S],
      [rBrazier * 0.80, 0.105 * S],
      [rBrazier * 0.58, 0.045 * S],
      [0, 0.045 * S]
    ], 10);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)));

    for (const bs of brazierSpecs) {
      const ped = markNamedPart(makeMesh(`brazier_pedestal_${bs.tag}`, pedGeo, matPlinth));
      ped.position.set(bs.x, L.plinthBotH - 0.015 * S + brazierH * 0.5, bs.z);
      animGroup.add(ped);

      const bowlY = L.plinthBotH - 0.015 * S + brazierH - 0.012 * S;
      const bowl = makeMesh(`brazier_bowl_${bs.tag}`, bowlGeo, matIron);
      bowl.position.set(bs.x, bowlY, bs.z);
      animGroup.add(bowl);

      const ember = makeMesh(`brazier_ember_${bs.tag}`, emberGeo, matRuneCore, false);
      ember.position.set(bs.x, bowlY + 0.095 * S, bs.z);
      ember.scale.set(1.15, 0.85, 1.15);
      animGroup.add(ember);

      const anchorShaftX = Math.sign(bs.x) * (L.collarW * 0.45);
      const anchorShaftZ = Math.sign(bs.z) * (L.collarW * 0.35);
      makeStrutBetween(
        `brazier_chain_${bs.tag}`,
        [anchorShaftX, L.plinthTopY + L.collarH * 0.45, anchorShaftZ],
        [bs.x * 0.86, bowlY + 0.03 * S, bs.z * 0.86],
        [0.018 * S, 0.016 * S],
        matIron,
        { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
      );
    }
    pedGeo.dispose();
    bowlGeo.dispose();
    emberGeo.dispose();
  }

  const leaningStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, {
    wSeg: 7, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.05, scaleY: 1.35, scaleZ: 0.82, seed: 19
  })));
  const leaningStone = markNamedPart(makeMesh('asymmetric_relic_stone', leaningStoneGeo, matStone));
  leaningStone.position.set(L.plinthBotW * 0.33, L.plinthBotH + 0.08 * S, L.plinthBotW * 0.32);
  leaningStone.rotation.set(0.12, -0.45, -0.18);
  animGroup.add(leaningStone);
  leaningStoneGeo.dispose();

  const mossConfigs = [
    { x: -L.plinthMidW * 0.44, y: L.plinthBotH + 0.025 * S, z: -L.plinthMidW * 0.42, rMoss: 0.11 * S, sx: 1.35, sy: 0.55, sz: 1.15, seed: 3 },
    { x: -L.collarW * 0.46, y: L.plinthTopY + 0.015 * S, z: L.collarW * 0.24, rMoss: 0.085 * S, sx: 1.1, sy: 0.52, sz: 1.25, seed: 11 },
    { x: L.plinthMidW * 0.40, y: L.plinthBotH + 0.02 * S, z: -L.plinthMidW * 0.18, rMoss: 0.095 * S, sx: 1.25, sy: 0.48, sz: 1.05, seed: 23 }
  ];
  for (let m = 0; m < mossConfigs.length; m++) {
    const mc = mossConfigs[m];
    const mossGeo = makeSmoothBlob(mc.rMoss, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.1, scaleX: mc.sx, scaleY: mc.sy, scaleZ: mc.sz, seed: mc.seed
    });
    const mossMesh = makeMesh(`obelisk_moss_tuft_${m + 1}`, mossGeo, matMoss);
    mossMesh.position.set(mc.x, mc.y, mc.z);
    mossMesh.rotation.y = (rand() - 0.5) * 0.6;
    animGroup.add(mossMesh);
    mossGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.apexY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', animGroup, [0, L.plinthBotH, L.plinthBotW * 0.44], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [-L.plinthBotW * 0.34, L.plinthBotH, L.plinthBotW * 0.32], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthBot, plinthMid], {
    name: 'col_obelisk_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, pyramidionMesh], {
    name: 'col_obelisk_shaft',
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