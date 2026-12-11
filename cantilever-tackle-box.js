// Asset: cantilever_tackle_box | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized vinyl cantilever tackle box with hollow vaulted lid, 1-3 tiered trays & tackle contents

export const meta = {
  id: 'cantilever_tackle_box',
  name: 'Cantilever Tackle Box',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'tackle_box', 'cantilever', 'cozy', 'outdoor', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Deep bottom hull bay for reels, line spools, or fishing tools',
    slot_1: 'Primary cantilever tray compartment for bobbers, lures, or bait pickups',
    top_stack: 'Top crown of the closed lid for stacking lanterns, mugs, or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lake_teal',
      options: ['lake_teal', 'angler_crimson', 'moss_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.50,
      max: 0.82,
      step: 0.02
    },
    trayTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasTackleContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.70,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Lake Teal 2-Tier Angler Box',
      values: { colorway: 'lake_teal', accentColor: '', boxWidth: 0.66, trayTiers: 2, hasTackleContents: true, openAmount: 0.70, nightMode: false }
    },
    compact_min: {
      label: 'Closed Moss Field Box',
      values: { colorway: 'moss_olive', accentColor: '', boxWidth: 0.50, trayTiers: 1, hasTackleContents: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Crimson 3-Tier Pro Box',
      values: { colorway: 'angler_crimson', accentColor: '', boxWidth: 0.82, trayTiers: 3, hasTackleContents: true, openAmount: 0.95, nightMode: false }
    },
    night_or_state: {
      label: 'Night Bite-Lamp Tackle Box',
      values: { colorway: 'lake_teal', accentColor: '#00E5FF', boxWidth: 0.68, trayTiers: 2, hasTackleContents: true, openAmount: 0.80, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty 3-Tier Organizer',
      values: { colorway: 'angler_crimson', accentColor: '#FF9E2C', boxWidth: 0.74, trayTiers: 3, hasTackleContents: false, openAmount: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'woven_fish_creel_basket',
    'folding_camp_stool',
    'brass_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lake_teal', 'angler_crimson', 'moss_olive'], 'lake_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.50, 0.82, 0.66);
  const trayTiers = clampInt(options.trayTiers, 1, 3, 2);
  const hasTackleContents = options.hasTackleContents !== undefined ? Boolean(options.hasTackleContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.70);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxWidth, trayTiers, hasTackleContents, openAmount, nightMode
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
    lake_teal:      { body: '#2E7D87', lid: '#F2E8D5', tray: '#E5CFA8', rubber: '#2F363D', brass: '#D4A24C', steel: '#B8C4D0', cork: '#B88754', lure: '#E0483E', glow: '#FF9E2C' },
    angler_crimson: { body: '#B83A3A', lid: '#F6EDE0', tray: '#E8D6B9', rubber: '#33363C', brass: '#DCAA4E', steel: '#BCC8D4', cork: '#AE7D4B', lure: '#2F9E66', glow: '#00E5FF' },
    moss_olive:     { body: '#4E6B47', lid: '#E7DEC8', tray: '#D6C29D', rubber: '#2C312B', brass: '#C99846', steel: '#AEB9C4', cork: '#A87948', lure: '#E36B2C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.lake_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = boxWidth / 0.66;
  const baseW = boxWidth;
  const baseD = 0.37 * S;
  const footH = 0.024 * S;
  const baseH = 0.22 * S;
  const wallT = 0.026 * S;
  const cavityDepth = baseH * 0.80;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.092 * S;
  const lidArchH = 0.030 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const trayW = baseW - wallT * 2 - 0.036 * S;
  const trayD = baseD * 0.43;
  const trayH = 0.042 * S;
  const armX = trayW * 0.5 + 0.009 * S;
  const openRad = openAmount * 1.82;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, wallT, cavityDepth, cavityFloorY,
    lidH, lidArchH, lidHingeY, lidHingeZ, trayW, trayD, trayH, armX, openRad
  });

  const matBody = makeMat('mat_tackle_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_tackle_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.46, metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matTray = makeMat('mat_tackle_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.48, metalness: 0.02
  });
  const matRubber = makeMat('mat_tackle_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_tackle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_tackle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_tackle_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matLure = makeMat('mat_tackle_lure', 'cloth_accent', {
    color: pal.lure, roughness: 0.34, metalness: 0.06
  });
  const matLureWhite = makeMat('mat_tackle_lure_white', 'secondary_trim', {
    color: '#F7F4EC', roughness: 0.36, metalness: 0.04
  });
  const matGlow = makeMat('mat_tackle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_tackle_glass', 'glass_clear', {
    color: '#C8ECFA', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.46, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lake_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tackle_body) matByName.mat_tackle_body.color.set(p.body);
    if (matByName.mat_tackle_lid) matByName.mat_tackle_lid.color.set(p.lid);
    if (matByName.mat_tackle_tray) matByName.mat_tackle_tray.color.set(p.tray);
    if (matByName.mat_tackle_rubber) matByName.mat_tackle_rubber.color.set(p.rubber);
    if (matByName.mat_tackle_brass) matByName.mat_tackle_brass.color.set(p.brass);
    if (matByName.mat_tackle_steel) matByName.mat_tackle_steel.color.set(p.steel);
    if (matByName.mat_tackle_cork) matByName.mat_tackle_cork.color.set(p.cork);
    if (matByName.mat_tackle_lure) matByName.mat_tackle_lure.color.set(p.lure);
    if (matByName.mat_tackle_glow) {
      matByName.mat_tackle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tackle_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_tackle_glow, gHex, 1.45);
    }
  });

  // 1. Primary Lower Hull (hollow upward-opening cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.014 * L.S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tackle_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Molded perimeter bumper rails (offset proud of hull walls for crisp vinyl layering)
  const railFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.82, 0.022 * L.S, 0.016 * L.S, 0.006 * L.S, 2, 2.4));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`base_rib_${sz > 0 ? 'f' : 'b'}`, railFrontGeo, matRubber);
    rail.position.set(0, L.footH + L.baseH * 0.24, sz * (L.baseD * 0.5 + 0.004 * L.S));
    animGroup.add(rail);
  }
  railFrontGeo.dispose();

  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * L.S, 0.022 * L.S, L.baseD * 0.72, 0.006 * L.S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`base_rib_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matRubber);
    sideRail.position.set(sx * (L.baseW * 0.5 + 0.004 * L.S), L.footH + L.baseH * 0.24, 0);
    animGroup.add(sideRail);
  }
  railSideGeo.dispose();

  // Corner rubber feet + chunky protective corner bumpers
  const footGeo = makeRoundedBox(0.072 * L.S, L.footH, 0.072 * L.S, 0.009 * L.S, 2, 2.5);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * L.S, L.baseH * 0.90, 0.044 * L.S, 0.011 * L.S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * L.S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tackle_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * L.S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.042 * L.S));
      animGroup.add(foot);

      const bumper = makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * L.S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.012 * L.S));
      animGroup.add(bumper);

      const rivet = makeMesh(`corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * L.S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.011 * L.S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bumperGeo.dispose();

  // Twin front brass latch strike plates + twin rear barrel hinges (back_34 detail)
  const strikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, 0.068 * L.S, 0.020 * L.S, 0.006 * L.S, 2, 2.6));
  const hingeBarrelGeo = makeLatheProfile(
    [[0, -0.028 * L.S], [0.013 * L.S, -0.028 * L.S], [0.015 * L.S, -0.018 * L.S], [0.015 * L.S, 0.018 * L.S], [0.013 * L.S, 0.028 * L.S], [0, 0.028 * L.S]],
    10
  );
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * L.S, 0.046 * L.S, 0.014 * L.S, 0.004 * L.S, 1, 2.8));

  for (const [idx, sx] of [-1, 1].entries()) {
    const lx = sx * L.baseW * 0.28;
    const strike = markNamedPart(makeMesh(`front_latch_base_${idx + 1}`, strikeGeo, matBrass));
    strike.position.set(lx, L.lidHingeY - 0.042 * L.S, L.baseD * 0.5 + 0.008 * L.S);
    animGroup.add(strike);

    const hBarrel = makeMesh(`rear_hinge_barrel_${idx + 1}`, hingeBarrelGeo, matBrass);
    hBarrel.rotation.z = Math.PI * 0.5;
    hBarrel.position.set(lx, L.lidHingeY, L.lidHingeZ - 0.008 * L.S);
    animGroup.add(hBarrel);

    const hLeaf = makeMesh(`rear_hinge_leaf_${idx + 1}`, hingeLeafGeo, matSteel);
    hLeaf.position.set(lx, L.lidHingeY - 0.024 * L.S, L.lidHingeZ - 0.006 * L.S);
    animGroup.add(hLeaf);
  }
  strikeGeo.dispose(); hingeBarrelGeo.dispose(); hingeLeafGeo.dispose();

  // Asymmetric focal accent: clip-on Night Bite-Alarm / Tackle Lamp on +X side wall
  const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * L.S, 0.078 * L.S, 0.064 * L.S, 0.010 * L.S, 2, 2.4));
  const lampHousing = markNamedPart(makeMesh('side_bite_lamp_housing', lampHousingGeo, matRubber));
  lampHousing.position.set(L.baseW * 0.5 + 0.016 * L.S, L.footH + L.baseH * 0.62, L.baseD * 0.14);
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const lampCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * L.S, 1));
  const lampCore = markNamedPart(makeMesh('side_bite_lamp_core', lampCoreGeo, matGlow, false));
  lampCore.position.set(L.baseW * 0.5 + 0.036 * L.S, L.footH + L.baseH * 0.65, L.baseD * 0.14);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampLensGeo = new THREE.SphereGeometry(0.022 * L.S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const lampLens = makeMesh('side_bite_lamp_lens', lampLensGeo, matGlass, false);
  lampLens.rotation.z = -Math.PI * 0.5;
  lampLens.position.set(L.baseW * 0.5 + 0.034 * L.S, L.footH + L.baseH * 0.65, L.baseD * 0.14);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // Left-side (-X) stainless pliers holster clip (balances silhouette with functional asymmetry)
  const clipBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * L.S, 0.056 * L.S, 0.088 * L.S, 0.006 * L.S, 1, 2.6));
  const clipBracket = makeMesh('side_tool_holster', clipBracketGeo, matBrass);
  clipBracket.position.set(-(L.baseW * 0.5 + 0.008 * L.S), L.footH + L.baseH * 0.60, 0);
  animGroup.add(clipBracket);
  clipBracketGeo.dispose();

  // Front enamel angler emblem decal
  const matFrontBadge = makeCanvasDecal('mat_tackle_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24343B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COZY ANGLER', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.47, h * 0.72, 26, 11, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.47 + 22, h * 0.72);
    ctx2d.lineTo(w * 0.47 + 38, h * 0.72 - 11);
    ctx2d.lineTo(w * 0.47 + 38, h * 0.72 + 11);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('tackle_front_badge', baseMesh, matFrontBadge, [0.18 * L.S, 0.082 * L.S], {
    face: '+z',
    offsetUV: [0, 0.015 * L.S],
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  // 2. Hinged Hollow Vaulted Lid + Top Folding Handle
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.98, L.lidH, L.baseD, L.baseD * 0.95, L.lidArchH, {
    hollow: true, wallThickness: 0.024 * L.S
  });
  const lidMesh = markNamedPart(makeMesh('tackle_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid contrasting side trim straps (hollow so they never clip interior trays)
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * L.S, 0.044 * L.S, L.lidH + 0.010 * L.S,
    L.baseD + 0.016 * L.S, L.baseD * 0.95 + 0.016 * L.S, L.lidArchH + 0.008 * L.S,
    { hollow: true, wallThickness: 0.018 * L.S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const band = makeMesh(`lid_strap_band_${bIdx + 1}`, lidBandGeo, matBody);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Front lid clasps (aligned with base strike plates when closed)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * L.S, 0.058 * L.S, 0.018 * L.S, 0.005 * L.S, 1, 2.6));
  for (const [idx, sx] of [-1, 1].entries()) {
    const clasp = makeMesh(`lid_clasp_${idx + 1}`, claspGeo, matBrass);
    clasp.position.set(sx * L.baseW * 0.28, 0.008 * L.S, L.baseD + 0.010 * L.S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // Top fish-ruler decal molded onto lid crown
  const matRulerDecal = makeCanvasDecal('mat_lid_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8DCC4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334048';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#243038';
    for (let i = 0; i <= 20; i++) {
      const rx = 24 + (i / 20) * (w - 48);
      const tickH = i % 5 === 0 ? h * 0.44 : h * 0.24;
      ctx2d.fillRect(rx - 2, 6, 4, tickH);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('0    5    10    15    20 cm', w * 0.5, h - 8, w - 36);
  }, { width: 512, height: 96, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('lid_top_ruler', lidMesh, matRulerDecal, [L.baseW * 0.68, 0.052 * L.S], {
    face: '+y',
    offsetUV: [0, -0.095 * L.S],
    surfaceOffset: 0.005 * L.S,
    parent: lidOffset
  });

  // Top carry handle with zeroed pivot + cork grip
  const handleBaseY = L.lidH + L.lidArchH - 0.008 * L.S;
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', lidOffset, [0, handleBaseY, L.baseD * 0.5], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] },
    defaultOpenRatio: 0
  }));
  const handleAnchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * L.S, 0.024 * L.S, 0.044 * L.S, 0.006 * L.S, 1, 2.6));
  const handleSpan = L.baseW * 0.34;
  for (const sx of [-1, 1]) {
    const anchor = makeMesh(`handle_mount_${sx > 0 ? 'l' : 'r'}`, handleAnchorGeo, matBrass);
    anchor.position.set(sx * handleSpan * 0.5, 0.006 * L.S, 0);
    lidOffset.add(anchor);
  }
  handleAnchorGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [
      [-handleSpan * 0.5, 0.006 * L.S, 0],
      [-handleSpan * 0.5, 0.058 * L.S, 0],
      [-handleSpan * 0.36, 0.072 * L.S, 0],
      [handleSpan * 0.36, 0.072 * L.S, 0],
      [handleSpan * 0.5, 0.058 * L.S, 0],
      [handleSpan * 0.5, 0.006 * L.S, 0]
    ],
    0.011 * L.S, 24, 10, { profile: 'round' }
  );
  const handleBar = markNamedPart(makeMesh('carry_handle_bail', handleBarGeo, matSteel));
  handlePivot.add(handleBar);
  handleBarGeo.dispose();

  const gripGeo = makeLatheProfile(
    [
      [0, -handleSpan * 0.28], [0.014 * L.S, -handleSpan * 0.28],
      [0.020 * L.S, -handleSpan * 0.22], [0.022 * L.S, 0],
      [0.020 * L.S, handleSpan * 0.22], [0.014 * L.S, handleSpan * 0.28],
      [0, handleSpan * 0.28]
    ],
    14
  );
  const handleGrip = markNamedPart(makeMesh('carry_handle_cork', gripGeo, matCork));
  handleGrip.rotation.z = Math.PI * 0.5;
  handleGrip.position.set(0, 0.072 * L.S, 0);
  handlePivot.add(handleGrip);
  gripGeo.dispose();

  // 3. Cantilever Folding Trays (1-3 tiers) + Coupled 4-Bar Parallelogram Linkage Arms
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.013 * L.S, L.trayH * 0.74, 0.005 * L.S, { upAxis: '+y' });
  const divLongGeo = makeRoundedBox(L.trayW - 0.028 * L.S, L.trayH * 0.62, 0.008 * L.S, 0.002 * L.S, 1, 2.6);
  const divCrossGeo = makeRoundedBox(0.008 * L.S, L.trayH * 0.62, L.trayD - 0.028 * L.S, 0.002 * L.S, 1, 2.6);

  const trayOffsets = [];
  const trayWorldAnchors = [];
  const hullAnchorFrontY = L.footH + L.baseH * 0.62;
  const hullAnchorFrontZ = L.baseD * 0.12;
  const hullAnchorRearY = L.footH + L.baseH * 0.62;
  const hullAnchorRearZ = -L.baseD * 0.14;

  for (let i = 0; i < trayTiers; i++) {
    const yClosed = L.footH + L.baseH * 0.56 + i * (L.trayH + 0.005 * L.S);
    const zClosed = 0;
    const yOpen = L.lidHingeY + 0.026 * L.S + i * (L.trayH + 0.024 * L.S);
    const zOpen = 0.042 * L.S + i * (L.trayD * 0.66);
    const dyMax = yOpen - yClosed;
    const dzMax = zOpen - zClosed;
    const dyCur = dyMax * openAmount;
    const dzCur = dzMax * openAmount;

    const tPivot = markNamedPart(mountPivotAtLocal(`tray_${i + 1}_pivot`, animGroup, [0, yClosed, zClosed], {
      role: 'cantilever_tray',
      kind: 'prismatic_slide',
      axes: ['y', 'z'],
      limitsMeters: { y: [0, dyMax], z: [0, dzMax] },
      defaultOpenRatio: openAmount
    }));
    const tOffset = makeOffsetGroup(tPivot, `tray_${i + 1}_offset`, { pos: [0, dyCur, dzCur] });
    trayOffsets.push(tOffset);
    trayWorldAnchors.push({ y: yClosed + dyCur, z: zClosed + dzCur });

    const tMesh = markNamedPart(makeMesh(`cantilever_tray_${i + 1}`, trayGeo, matTray));
    tOffset.add(tMesh);

    // Interior compartment dividers (2x4 cubbies)
    const dLong = makeMesh(`tray_${i + 1}_div_long`, divLongGeo, matTray);
    dLong.position.set(0, 0.002 * L.S, 0);
    tOffset.add(dLong);

    for (const dxFrac of [-0.26, 0, 0.26]) {
      const dCross = makeMesh(`tray_${i + 1}_div_c_${dxFrac < 0 ? 'l' : dxFrac > 0 ? 'r' : 'm'}`, divCrossGeo, matTray);
      dCross.position.set(dxFrac * L.trayW, 0.002 * L.S, 0);
      tOffset.add(dCross);
    }

    // Brass linkage pins on left & right sides of each tray
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pin = makeMesh(`tray_${i + 1}_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        pin.position.set(sx * (L.trayW * 0.5 + 0.004 * L.S), 0, sz * L.trayD * 0.28);
        tOffset.add(pin);
      }
    }
  }
  trayGeo.dispose(); divLongGeo.dispose(); divCrossGeo.dispose(); rivetGeo.dispose();

  // Build coupled parallelogram cantilever struts on both sides (zero gaps at any openAmount)
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const xOuter = sx * L.armX;
    const xInner = sx * (L.armX + 0.005 * L.S);
    const topTray = trayWorldAnchors[trayWorldAnchors.length - 1];
    makeStrutBetween(
      `cantilever_arm_front_${sTag}`,
      [xOuter, hullAnchorFrontY, hullAnchorFrontZ],
      [xOuter, topTray.y, topTray.z + L.trayD * 0.28],
      0.0065 * L.S, matSteel, { embed: 0.008 * L.S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `cantilever_arm_rear_${sTag}`,
      [xInner, hullAnchorRearY, hullAnchorRearZ],
      [xInner, topTray.y, topTray.z - L.trayD * 0.28],
      0.0065 * L.S, matBrass, { embed: 0.008 * L.S, radialSeg: 8, parent: animGroup }
    );
  }

  // 4. Stylized Tackle Contents (Bottom Hull + Tray Compartments)
  if (hasTackleContents) {
    // Bottom hull: fishing line spool + needle-nose pliers + sinker tin
    const spoolGeo = makeLatheProfile(
      [
        [0, -0.026 * L.S], [0.046 * L.S, -0.026 * L.S], [0.046 * L.S, -0.018 * L.S],
        [0.032 * L.S, -0.016 * L.S], [0.032 * L.S, 0.016 * L.S],
        [0.046 * L.S, 0.018 * L.S], [0.046 * L.S, 0.026 * L.S], [0, 0.026 * L.S]
      ],
      16
    );
    const spool = markNamedPart(makeMesh('hull_line_spool', spoolGeo, matLureWhite));
    spool.position.set(-L.baseW * 0.22, L.cavityFloorY + 0.026 * L.S, -L.baseD * 0.14);
    animGroup.add(spool);
    spoolGeo.dispose();

    const tinGeo = makeLatheProfile(
      [[0, 0], [0.044 * L.S, 0], [0.044 * L.S, 0.028 * L.S], [0.038 * L.S, 0.032 * L.S], [0, 0.032 * L.S]],
      14
    );
    const sinkerTin = makeMesh('hull_sinker_tin', tinGeo, matBrass);
    sinkerTin.position.set(L.baseW * 0.20, L.cavityFloorY, -L.baseD * 0.16);
    animGroup.add(sinkerTin);
    tinGeo.dispose();

    // Stylized pliers resting flat inside hull
    const gripHandleGeo = makeRoundedBox(0.016 * L.S, 0.012 * L.S, 0.11 * L.S, 0.005 * L.S, 1, 2.4);
    const jawGeo = makeRoundedBox(0.010 * L.S, 0.010 * L.S, 0.065 * L.S, 0.003 * L.S, 1, 2.4);
    for (const [pIdx, sx] of [-1, 1].entries()) {
      const pHandle = makeMesh(`hull_pliers_grip_${pIdx + 1}`, gripHandleGeo, matLure);
      pHandle.position.set(sx * 0.016 * L.S, L.cavityFloorY + 0.008 * L.S, -L.baseD * 0.08);
      pHandle.rotation.y = sx * 0.16;
      animGroup.add(pHandle);

      const pJaw = makeMesh(`hull_pliers_jaw_${pIdx + 1}`, jawGeo, matSteel);
      pJaw.position.set(sx * 0.006 * L.S, L.cavityFloorY + 0.008 * L.S, -L.baseD * 0.24);
      pJaw.rotation.y = -sx * 0.06;
      animGroup.add(pJaw);
    }
    gripHandleGeo.dispose(); jawGeo.dispose();

    // Tray 1 contents: classic red-and-white round bobbers + brass spinner spoons
    const rBobber = 0.017 * L.S;
    const bobberTopGeo = new THREE.SphereGeometry(rBobber, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const bobberBotGeo = new THREE.SphereGeometry(rBobber, 12, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
    const spoonGeo = makeSmoothBlob(0.016 * L.S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 1.8, scaleY: 0.28, scaleZ: 0.72, seed: 11 });

    const t1 = trayOffsets[0];
    const tFloorY = -L.trayH * 0.24;
    for (const [bIdx, bx] of [-0.36, -0.14].entries()) {
      const bobTop = makeMesh(`tray1_bobber_top_${bIdx + 1}`, bobberTopGeo, matLure);
      bobTop.position.set(bx * L.trayW, tFloorY + rBobber, -L.trayD * 0.22);
      t1.add(bobTop);
      const bobBot = makeMesh(`tray1_bobber_bot_${bIdx + 1}`, bobberBotGeo, matLureWhite);
      bobBot.position.set(bx * L.trayW, tFloorY + rBobber, -L.trayD * 0.22);
      t1.add(bobBot);
    }
    for (const [sIdx, bx] of [0.13, 0.35].entries()) {
      const spoon = makeMesh(`tray1_spinner_spoon_${sIdx + 1}`, spoonGeo, sIdx === 0 ? matBrass : matSteel);
      spoon.position.set(bx * L.trayW, tFloorY + 0.007 * L.S, L.trayD * 0.22);
      spoon.rotation.y = (rand() - 0.5) * 0.35;
      t1.add(spoon);
    }
    bobberTopGeo.dispose(); bobberBotGeo.dispose(); spoonGeo.dispose();

    // Tray 2 contents (when trayTiers >= 2): crankbait minnow lures + night glow jig
    if (trayTiers >= 2 && trayOffsets[1]) {
      const t2 = trayOffsets[1];
      const crankGeo = makeSmoothBlob(0.015 * L.S, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 2.1, scaleY: 0.72, scaleZ: 0.65, seed: 23 });
      for (const [cIdx, bx, bz, useGlow] of [[1, -0.35, 0.20, false], [2, -0.12, -0.20, false], [3, 0.14, 0.20, true]]) {
        const crank = makeMesh(`tray2_crankbait_${cIdx}`, crankGeo, useGlow ? matGlow : (cIdx === 1 ? matLure : matBody), !useGlow);
        crank.position.set(bx * L.trayW, tFloorY + 0.012 * L.S, bz * L.trayD);
        crank.rotation.y = (rand() - 0.5) * 0.28;
        t2.add(crank);
      }
      crankGeo.dispose();

      const wormGeo = new THREE.TorusGeometry(0.018 * L.S, 0.0055 * L.S, 8, 14);
      const worm = makeMesh('tray2_soft_worm_coil', wormGeo, matCork);
      worm.rotation.x = Math.PI * 0.5;
      worm.position.set(0.36 * L.trayW, tFloorY + 0.007 * L.S, -L.trayD * 0.20);
      t2.add(worm);
      wormGeo.dispose();
    }

    // Tray 3 contents (when trayTiers >= 3): micro feather flies + swivels
    if (trayTiers >= 3 && trayOffsets[2]) {
      const t3 = trayOffsets[2];
      const flyGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * L.S, 0));
      for (const [fIdx, bx, bz] of [[1, -0.34, 0.20], [2, -0.12, -0.20], [3, 0.13, 0.20], [4, 0.36, -0.20]]) {
        const fly = makeMesh(`tray3_fly_lure_${fIdx}`, flyGeo, fIdx % 2 === 0 ? matGlow : matLure, fIdx % 2 !== 0);
        fly.scale.set(1.5, 0.65, 0.8);
        fly.position.set(bx * L.trayW, tFloorY + 0.009 * L.S, bz * L.trayD);
        fly.rotation.y = 0.4 * fIdx;
        t3.add(fly);
      }
      flyGeo.dispose();
    }
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * L.S, -L.baseD * 0.12], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', trayOffsets[0] || animGroup, [0, 0.005 * L.S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.004 * L.S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_tackle_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_tackle_lid',
    type: 'box',
    parentNode: lidOffset,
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