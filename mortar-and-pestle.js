// Asset: mortar_and_pestle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'mortar_and_pestle',
  name: 'Apothecary Mortar & Pestle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['alchemy', 'apothecary', 'crafting', 'mortar', 'pestle', 'herbs', 'kitchen', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mortar bowl cavity for crushed herbs, powders, or alchemical VFX',
    top_stack: 'Pestle pommel tip anchor for magic glint or interaction signifier VFX',
    slot_1: 'Auxiliary tabletop slot beside the mortar for small ingredient jars or vials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_apothecary',
      options: ['granite_apothecary', 'jade_alchemist', 'obsidian_runic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasHerbTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassCollar: {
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
      label: 'Granite Apothecary Set',
      values: { colorway: 'granite_apothecary', accentColor: '', bowlWidth: 0.34, hasHerbTray: true, hasBrassCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Mortar',
      values: { colorway: 'granite_apothecary', accentColor: '', bowlWidth: 0.26, hasHerbTray: false, hasBrassCollar: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Jade Alchemist',
      values: { colorway: 'jade_alchemist', accentColor: '', bowlWidth: 0.44, hasHerbTray: true, hasBrassCollar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Runic Night Elixir',
      values: { colorway: 'obsidian_runic', accentColor: '#00E5FF', bowlWidth: 0.36, hasHerbTray: true, hasBrassCollar: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Banded Field Mortar',
      values: { colorway: 'jade_alchemist', accentColor: '#FF9E2C', bowlWidth: 0.40, hasHerbTray: false, hasBrassCollar: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'apothecary_herb_rack',
    'alchemist_glass_alembic',
    'wooden_ingredient_crate',
    'brass_balance_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_apothecary', 'jade_alchemist', 'obsidian_runic'], 'granite_apothecary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlWidth = clamp(options.bowlWidth, 0.26, 0.44, 0.34);
  const hasHerbTray = options.hasHerbTray !== undefined ? Boolean(options.hasHerbTray) : true;
  const hasBrassCollar = options.hasBrassCollar !== undefined ? Boolean(options.hasBrassCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlWidth, hasHerbTray, hasBrassCollar, nightMode, scale: scaleVal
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
    granite_apothecary: {
      stone: '#7E848E', stoneDark: '#5A606A', wood: '#96653C', woodDark: '#6B4425',
      brass: '#D4A24C', iron: '#3C434D', herb: '#4F9A47', mash: '#6CC454', glow: '#76FF6B', cork: '#C69663'
    },
    jade_alchemist: {
      stone: '#4E8272', stoneDark: '#355D52', wood: '#7D4F2D', woodDark: '#57351D',
      brass: '#E0B454', iron: '#3A4548', herb: '#3F8E58', mash: '#58C78A', glow: '#38F2B0', cork: '#BE8E5C'
    },
    obsidian_runic: {
      stone: '#3D424D', stoneDark: '#262A32', wood: '#5C3C2A', woodDark: '#3D271B',
      brass: '#C99646', iron: '#2A2F38', herb: '#528A62', mash: '#4EC2D4', glow: '#00E5FF', cork: '#B38252'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_apothecary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBowl = bowlWidth * 0.5 * S;
  const bowlH = (0.21 + (bowlWidth - 0.26) * 0.22) * S;
  const rFoot = rBowl * 0.68;
  const rBelly = rBowl * 0.98;
  const rRimOuter = rBowl;
  const rRimMid = rBowl * 0.89;
  const rRimInner = rBowl * 0.78;
  const innerFloorY = bowlH * 0.26;
  const footH = hasHerbTray ? 0.012 * S : 0;
  const trayH = hasHerbTray ? 0.030 * S : 0;
  const mortarBaseY = footH + trayH;

  const rPestleBulb = Math.min(rRimInner * 0.34, 0.042 * S);
  const rPestleWaist = rPestleBulb * 0.56;
  const rPestleTop = rPestleBulb * 0.78;
  const pestleLen = bowlH * 1.48;

  const rBowlClear = rRimOuter + (hasBrassCollar ? 0.028 * S : 0.010 * S);
  const rVial = 0.044 * S;
  const vialX = rBowlClear + rVial + 0.032 * S;
  const vialZ = 0.042 * S;
  const herbX = -(rBowlClear + 0.068 * S);
  const herbZ = 0.036 * S;
  const trayW = Math.max((vialX + rVial + 0.060 * S) * 2, rBowl * 3.1);
  const trayD = Math.max(rBowl * 2.55 + 0.08 * S, 0.42 * S);

  const L = strictLayout({
    S, rBowl, bowlH, rFoot, rBelly, rRimOuter, rRimMid, rRimInner, innerFloorY,
    footH, trayH, mortarBaseY,
    rPestleBulb, rPestleWaist, rPestleTop, pestleLen,
    rBowlClear, rVial, vialX, vialZ, herbX, herbZ, trayW, trayD
  });

  const matStone = makeMat('mat_mortar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.85, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_mortar_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_tray_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matHerb = makeMat('mat_herb_leaf', 'cloth_accent', {
    color: pal.herb, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_vial_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matMash = makeMat('mat_herb_mash', 'primary_surface', {
    color: pal.mash, roughness: 0.46, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.45 : 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  const matGlow = makeMat('mat_elixir_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_apothecary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mortar_stone) matByName.mat_mortar_stone.color.set(p.stone);
    if (matByName.mat_mortar_stone_dark) matByName.mat_mortar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_wood_dark) matByName.mat_tray_wood_dark.color.set(p.woodDark);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
    if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.herb);
    if (matByName.mat_vial_cork) matByName.mat_vial_cork.color.set(p.cork);
    if (matByName.mat_herb_mash) {
      matByName.mat_herb_mash.color.set(p.mash);
      setDayEmissive(matByName.mat_herb_mash, gHex, 0.04);
      setNightEmissive(matByName.mat_herb_mash, gHex, 0.45);
    }
    if (matByName.mat_elixir_glow) {
      matByName.mat_elixir_glow.color.set(gHex);
      setDayEmissive(matByName.mat_elixir_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_elixir_glow, gHex, 1.35);
    }
  });

  // ---- 1. Primary Mortar Bowl (Watertight Thick-Walled Lathe) ----
  const bowlProfile = [
    [0, 0],
    [L.rFoot * 0.90, 0],
    [L.rFoot, 0.014 * S],
    [L.rFoot * 0.92, 0.036 * S],
    [L.rBelly * 0.90, L.bowlH * 0.34],
    [L.rBelly, L.bowlH * 0.62],
    [L.rRimOuter * 0.99, L.bowlH * 0.88],
    [L.rRimOuter * 1.03, L.bowlH * 0.96],
    [L.rRimMid, L.bowlH],
    [L.rRimInner, L.bowlH * 0.96],
    [L.rRimInner * 0.95, L.bowlH * 0.72],
    [L.rRimInner * 0.76, L.bowlH * 0.44],
    [L.rRimInner * 0.40, L.innerFloorY + 0.012 * S],
    [0, L.innerFloorY]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, lodSeg(26, 18), null, 38);
  const bowlMesh = markNamedPart(makeMesh('mortar_bowl', bowlGeo, matStone));
  bowlMesh.position.set(0, L.mortarBaseY - (hasHerbTray ? 0.002 * S : 0), 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const baseRingGeo = new THREE.TorusGeometry(L.rFoot * 0.96, 0.011 * S, 8, lodSeg(24, 16));
  baseRingGeo.rotateX(Math.PI / 2);
  const baseRing = markNamedPart(makeMesh('mortar_base_ring', baseRingGeo, matStoneDark));
  baseRing.position.set(0, L.mortarBaseY + 0.014 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const rimBeadGeo = new THREE.TorusGeometry(L.rRimMid, 0.012 * S, 8, lodSeg(24, 16));
  rimBeadGeo.rotateX(Math.PI / 2);
  const rimBead = makeMesh('mortar_rim_bead', rimBeadGeo, matStoneDark);
  rimBead.position.set(0, L.mortarBaseY + L.bowlH - 0.006 * S, 0);
  animGroup.add(rimBead);
  rimBeadGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028 * S, -0.018 * S], [0.028 * S, -0.018 * S], [0.016 * S, 0.026 * S], [-0.016 * S, 0.026 * S]],
    0.036 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const spoutMesh = markNamedPart(makeMesh('mortar_pour_spout', spoutGeo, matStone));
  spoutMesh.rotation.y = Math.PI / 2;
  spoutMesh.position.set(-L.rRimOuter * 0.96, L.mortarBaseY + L.bowlH - 0.020 * S, 0);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Front Relief Medallion + Circular Apothecary Decal (+Z) & Rear Maker's Stamp (-Z)
  const medGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.036 * S, 0.040 * S, 0.014 * S, 16));
  medGeo.rotateX(Math.PI / 2);
  const medMesh = markNamedPart(makeMesh('mortar_medallion', medGeo, hasBrassCollar ? matBrass : matStoneDark));
  medMesh.position.set(0, L.mortarBaseY + L.bowlH * 0.56, L.rBelly - 0.002 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_mortar_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B85C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8CF08C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.5, h * 0.76);
    ctx2d.moveTo(w * 0.5, h * 0.44);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.34, w * 0.68, h * 0.52);
    ctx2d.moveTo(w * 0.5, h * 0.54);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.44, w * 0.32, h * 0.62);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('mortar_front_emblem', medMesh, matEmblemDecal, [0.062 * S, 0.062 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const matRearStamp = makeCanvasDecal('mat_mortar_rear_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#383B42';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C9A052';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RX', w * 0.5, h * 0.52, w * 0.60);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('mortar_rear_mark', bowlMesh, matRearStamp, [0.056 * S, 0.056 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // ---- 2. Optional Forged Brass Collar, Rivets & Side Ring Handles ----
  if (hasBrassCollar) {
    const collarGeo = new THREE.TorusGeometry(L.rBelly + 0.003 * S, 0.011 * S, 8, lodSeg(26, 18));
    collarGeo.rotateX(Math.PI / 2);
    const collarMesh = markNamedPart(makeMesh('mortar_brass_collar', collarGeo, matBrass));
    collarMesh.position.set(0, L.mortarBaseY + L.bowlH * 0.56, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const lowerCollarGeo = new THREE.TorusGeometry(L.rBelly * 0.92 + 0.003 * S, 0.008 * S, 8, lodSeg(24, 16));
    lowerCollarGeo.rotateX(Math.PI / 2);
    const lowerCollar = makeMesh('mortar_lower_band', lowerCollarGeo, matBrass);
    lowerCollar.position.set(0, L.mortarBaseY + L.bowlH * 0.34, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const rx = Math.sin(ang) * (L.rBelly + 0.011 * S);
      const rz = Math.cos(ang) * (L.rBelly + 0.011 * S);
      const rv = makeMesh(`mortar_collar_rivet_${i + 1}`, rivetGeo, matBrass);
      rv.position.set(rx, L.mortarBaseY + L.bowlH * 0.56, rz);
      animGroup.add(rv);
    }
    rivetGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.032 * S, 0.032 * S, 0.005 * S, 1, 2.8));
    const handleRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 14);
    handleRingGeo.rotateY(Math.PI / 2);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const boss = makeMesh(`mortar_handle_boss_${sideTag}`, bossGeo, matIron);
      boss.position.set(sx * (L.rBelly + 0.002 * S), L.mortarBaseY + L.bowlH * 0.56, 0);
      animGroup.add(boss);

      const hRing = markNamedPart(makeMesh(`mortar_ring_handle_${sideTag}`, handleRingGeo, matBrass));
      hRing.position.set(sx * (L.rBelly + 0.014 * S), L.mortarBaseY + L.bowlH * 0.49, 0);
      hRing.rotation.z = sx * 0.22;
      animGroup.add(hRing);
    }
    bossGeo.dispose();
    handleRingGeo.dispose();
  }

  // ---- 3. Crushed Herb Mash, Faceted Crystals & Fresh Leaves Inside Bowl ----
  const mashGeo = makeSmoothBlob(L.rRimInner * 0.66, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 11
  });
  const mashMesh = markNamedPart(makeMesh('mortar_herb_mash', mashGeo, matMash));
  mashMesh.position.set(0, L.mortarBaseY + L.innerFloorY + 0.024 * S, 0);
  animGroup.add(mashMesh);
  mashGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const crystalCoords = [
    [-0.036, 0.014, 0.026],
    [0.042, 0.012, -0.022],
    [-0.018, 0.016, -0.040],
    [0.028, 0.015, 0.034]
  ];
  for (let i = 0; i < crystalCoords.length; i++) {
    const [cx, cy, cz] = crystalCoords[i];
    const cr = makeMesh(`mortar_crystal_${i + 1}`, crystalGeo, matGlow, false);
    cr.position.set(cx * S, L.mortarBaseY + L.innerFloorY + 0.024 * S + cy * S, cz * S);
    cr.rotation.set(0.4 * (i + 1), 0.9 * (i + 1), 0.3 * i);
    animGroup.add(cr);
  }
  crystalGeo.dispose();

  const leafPts = [[0, -0.024 * S], [0.014 * S, -0.004 * S], [0.010 * S, 0.018 * S], [0, 0.028 * S], [-0.010 * S, 0.018 * S], [-0.014 * S, -0.004 * S]];
  const leafGeo = makeBeveledExtrude(leafPts, 0.004 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const leafSpots = [
    [-0.046, 0.018, -0.012, 0.25, 0.6, -0.18],
    [0.032, 0.016, 0.040, -0.22, 2.1, 0.24],
    [-0.012, 0.020, 0.048, 0.18, 3.8, -0.15]
  ];
  for (let i = 0; i < leafSpots.length; i++) {
    const [lx, ly, lz, rx, ry, rz] = leafSpots[i];
    const lf = makeMesh(`mortar_leaf_${i + 1}`, leafGeo, matHerb);
    lf.position.set(lx * S, L.mortarBaseY + L.innerFloorY + 0.024 * S + ly * S, lz * S);
    lf.rotation.set(rx, ry, rz);
    animGroup.add(lf);
  }
  leafGeo.dispose();

  // ---- 4. Articulated Pestle (Zeroed Pivot + Resting Tilt Offset) ----
  const pestlePivot = markNamedPart(mountPivotAtLocal(
    'pestle_pivot',
    animGroup,
    [0, L.mortarBaseY + L.innerFloorY + L.rPestleBulb * 0.92, 0],
    {
      role: 'grinding_pestle',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-28, 28], y: [-180, 180], z: [-28, 28] }
    }
  ));
  const pestleOffset = makeOffsetGroup(pestlePivot, 'pestle_rest_offset', { rot: [0.12, 0.28, -0.34] });

  const pestleProfile = [
    [0, -L.rPestleBulb * 0.92],
    [L.rPestleBulb * 0.68, -L.rPestleBulb * 0.72],
    [L.rPestleBulb, -L.rPestleBulb * 0.18],
    [L.rPestleBulb * 0.94, L.rPestleBulb * 0.42],
    [L.rPestleWaist * 1.12, L.pestleLen * 0.28],
    [L.rPestleWaist, L.pestleLen * 0.54],
    [L.rPestleTop * 0.88, L.pestleLen * 0.78],
    [L.rPestleTop, L.pestleLen * 0.92],
    [L.rPestleTop * 0.74, L.pestleLen * 0.99],
    [0, L.pestleLen]
  ];
  const pestleGeo = makeLatheProfile(pestleProfile, lodSeg(20, 14), null, 42);
  const pestleMesh = markNamedPart(makeMesh('pestle_body', pestleGeo, matStone));
  pestleOffset.add(pestleMesh);
  pestleGeo.dispose();

  const gripBandGeo = new THREE.TorusGeometry(L.rPestleWaist * 1.04, 0.0065 * S, 8, 18);
  gripBandGeo.rotateX(Math.PI / 2);
  const gripBand = markNamedPart(makeMesh('pestle_grip_band', gripBandGeo, matBrass));
  gripBand.position.set(0, L.pestleLen * 0.56, 0);
  pestleOffset.add(gripBand);
  gripBandGeo.dispose();

  const pommelGeo = new THREE.SphereGeometry(L.rPestleTop * 0.62, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const pommelCap = makeMesh('pestle_pommel_cap', pommelGeo, matBrass);
  pommelCap.position.set(0, L.pestleLen * 0.94, 0);
  pestleOffset.add(pommelCap);
  pommelGeo.dispose();

  const tipPasteGeo = makeSmoothBlob(L.rPestleBulb * 0.68, {
    wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.5, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 23
  });
  const tipPaste = makeMesh('pestle_tip_paste', tipPasteGeo, matMash);
  tipPaste.position.set(0, -L.rPestleBulb * 0.78, 0);
  pestleOffset.add(tipPaste);
  tipPasteGeo.dispose();

  // ---- 5. Optional Carved Oak Apothecary Tray, Elixir Vial & Herb Bundle ----
  if (hasHerbTray) {
    const trayGeo = makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.012 * S, {
      segments: 2, smoothness: 2.35, taper: 0.98
    });
    const trayMesh = markNamedPart(makeMesh('apothecary_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.004 * S, 0.056 * S, 0.006 * S, 1, 2.8));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.trayH + 0.006 * S, 0.044 * S, 0.006 * S, 1, 2.8));
    const trayRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const tf = makeMesh(`tray_foot_${tag}`, trayFootGeo, matWoodDark);
        tf.position.set(sx * (L.trayW * 0.5 - 0.048 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.048 * S));
        animGroup.add(tf);

        const br = makeMesh(`tray_corner_bracket_${tag}`, bracketGeo, matBrass);
        br.position.set(sx * (L.trayW * 0.5 - 0.018 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.018 * S));
        animGroup.add(br);

        const tr = makeMesh(`tray_corner_rivet_${tag}`, trayRivetGeo, matIron);
        tr.position.set(sx * (L.trayW * 0.5 - 0.022 * S), L.mortarBaseY + 0.004 * S, sz * (L.trayD * 0.5 - 0.022 * S));
        animGroup.add(tr);
      }
    }
    trayFootGeo.dispose();
    bracketGeo.dispose();
    trayRivetGeo.dispose();

    const matPlateDecal = makeCanvasDecal('mat_tray_nameplate', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4B3219';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D9AA4E';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#F7DF9B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('APOTHECARY', w * 0.5, h * 0.52, w - 34);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.24 });

    mountSurfaceDecal('tray_front_nameplate', trayMesh, matPlateDecal, [0.16 * S, 0.022 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Corked Elixir Vial on +X Side (Sum-of-Radii Spaced)
    const vialProfile = [
      [0, 0],
      [L.rVial * 0.86, 0],
      [L.rVial, 0.022 * S],
      [L.rVial * 0.96, 0.068 * S],
      [L.rVial * 0.44, 0.096 * S],
      [L.rVial * 0.42, 0.126 * S],
      [L.rVial * 0.54, 0.136 * S],
      [L.rVial * 0.46, 0.142 * S],
      [0, 0.142 * S]
    ];
    const vialGeo = makeLatheProfile(vialProfile, lodSeg(18, 12), null, 36);
    const vialMesh = markNamedPart(makeMesh('elixir_vial_glass', vialGeo, matGlass, false));
    vialMesh.position.set(L.vialX, L.mortarBaseY - 0.002 * S, L.vialZ);
    animGroup.add(vialMesh);
    vialGeo.dispose();

    const liquidProfile = [
      [0, 0.006 * S],
      [L.rVial * 0.78, 0.006 * S],
      [L.rVial * 0.86, 0.024 * S],
      [L.rVial * 0.82, 0.064 * S],
      [0, 0.064 * S]
    ];
    const liquidGeo = makeLatheProfile(liquidProfile, lodSeg(16, 12), null, 32);
    const liquidMesh = markNamedPart(makeMesh('elixir_vial_liquid', liquidGeo, matGlow, false));
    liquidMesh.position.set(L.vialX, L.mortarBaseY, L.vialZ);
    animGroup.add(liquidMesh);
    liquidGeo.dispose();

    const corkGeo = new THREE.CylinderGeometry(L.rVial * 0.42, L.rVial * 0.34, 0.032 * S, 12);
    const corkMesh = markNamedPart(makeMesh('elixir_vial_cork', corkGeo, matCork));
    corkMesh.position.set(L.vialX, L.mortarBaseY + 0.146 * S, L.vialZ);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const neckRingGeo = new THREE.TorusGeometry(L.rVial * 0.46, 0.0055 * S, 8, 14);
    neckRingGeo.rotateX(Math.PI / 2);
    const neckRing = makeMesh('elixir_vial_neck_ring', neckRingGeo, matBrass);
    neckRing.position.set(L.vialX, L.mortarBaseY + 0.112 * S, L.vialZ);
    animGroup.add(neckRing);
    neckRingGeo.dispose();

    // Dried Herb Bundle + Brass Measuring Scoop on -X Side
    const stemSpecs = [
      [0, 0, -0.012, 0.012],
      [-0.016, 0.012, 0.008, -0.010],
      [0.016, 0.012, -0.006, 0.014]
    ];
    for (let i = 0; i < stemSpecs.length; i++) {
      const [ox, oy, tiltX, tiltZ] = stemSpecs[i];
      const stemGeo = makeTaperedTube(
        [
          [0, 0, -0.092 * S],
          [tiltX * S, 0.006 * S, 0],
          [-tiltX * 0.6 * S, 0.014 * S, 0.095 * S]
        ],
        [0.011 * S, 0.013 * S, 0.007 * S],
        10, 8
      );
      const stem = makeMesh(`dried_herb_stem_${i + 1}`, stemGeo, matHerb);
      stem.position.set(L.herbX + ox * S, L.mortarBaseY + 0.011 * S + oy * S, L.herbZ + tiltZ * S);
      stem.rotation.y = 0.24 + (rand() - 0.5) * 0.08;
      animGroup.add(stem);
      stemGeo.dispose();
    }

    const tieGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
    const tieMesh = markNamedPart(makeMesh('herb_bundle_tie', tieGeo, matCork));
    tieMesh.position.set(L.herbX, L.mortarBaseY + 0.020 * S, L.herbZ);
    tieMesh.rotation.y = 0.24;
    animGroup.add(tieMesh);
    tieGeo.dispose();

    const scoopHandleGeo = makeTaperedTube(
      [[0, 0, -0.055 * S], [0, 0.004 * S, 0.045 * S]],
      [0.005 * S, 0.007 * S],
      8, 8
    );
    const scoopHandle = markNamedPart(makeMesh('brass_scoop_handle', scoopHandleGeo, matBrass));
    scoopHandle.position.set(L.herbX + 0.018 * S, L.mortarBaseY + 0.008 * S, L.herbZ - 0.105 * S);
    scoopHandle.rotation.y = -0.35;
    animGroup.add(scoopHandle);
    scoopHandleGeo.dispose();

    const scoopBowlGeo = new THREE.SphereGeometry(0.020 * S, 12, 8, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55);
    const scoopBowl = makeMesh('brass_scoop_bowl', scoopBowlGeo, matBrass);
    scoopBowl.position.set(L.herbX - 0.004 * S, L.mortarBaseY + 0.020 * S, L.herbZ - 0.160 * S);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.mortarBaseY + L.innerFloorY + 0.040 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', pestleOffset, [0, L.pestleLen, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', animGroup, [L.vialX, L.mortarBaseY, -0.085 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mortar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pestleOffset, {
    name: 'col_pestle',
    type: 'capsule',
    parentNode: pestleOffset,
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