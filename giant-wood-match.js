// Asset: giant_wood_match | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Oversized stylized wooden matchstick with sculpted phosphorus head, optional matchbox striker base & flame crown.

export const meta = {
  id: 'giant_wood_match',
  name: 'Giant Wood Match',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'camping_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'match', 'wood', 'fire', 'giant', 'whimsical', 'prop', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Crown tip of the match head for flame, smoke, or spark VFX emitters',
    top_stack: 'Flat ledge on the striker base or shaft collar for tiny camp props or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'campfire_sulfur', 'forest_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matchHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.5,
      max: 2.7,
      step: 0.1
    },
    hasStrikerBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    isLit: {
      type: 'boolean',
      group: 'state',
      default: false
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Giant Match',
      values: { colorway: 'classic_crimson', accentColor: '', matchHeight: 2.1, hasStrikerBase: true, isLit: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standalone Matchstick',
      values: { colorway: 'campfire_sulfur', accentColor: '', matchHeight: 1.5, hasStrikerBase: false, isLit: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Lit Campfire Match',
      values: { colorway: 'classic_crimson', accentColor: '', matchHeight: 2.7, hasStrikerBase: true, isLit: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ember Torch Match',
      values: { colorway: 'campfire_sulfur', accentColor: '#FF9E2C', matchHeight: 2.2, hasStrikerBase: true, isLit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Emerald Standalone Beacon',
      values: { colorway: 'forest_emerald', accentColor: '#38E59A', matchHeight: 2.0, hasStrikerBase: false, isLit: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_camping_matchbox',
    'camp_firewood_bundle',
    'brass_camp_lantern',
    'enamel_campfire_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'campfire_sulfur', 'forest_emerald'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matchHeight = clamp(options.matchHeight, 1.5, 2.7, 2.1);
  const hasStrikerBase = options.hasStrikerBase !== undefined ? Boolean(options.hasStrikerBase) : true;
  const isLit = options.isLit !== undefined ? Boolean(options.isLit) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, matchHeight, hasStrikerBase, isLit, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_crimson: {
      wood: '#D9B182',
      woodDark: '#A87849',
      head: '#C93B4B',
      tip: '#FFF5E1',
      box: '#C49A6C',
      tray: '#E6CFA8',
      striker: '#5E2B26',
      leather: '#5A3A22',
      brass: '#D4A24C',
      char: '#3E2E26',
      ember: '#FF9E2C'
    },
    campfire_sulfur: {
      wood: '#CFA06E',
      woodDark: '#9A693B',
      head: '#E0A82E',
      tip: '#FFF7E6',
      box: '#4A5D4E',
      tray: '#DCC39B',
      striker: '#522C24',
      leather: '#4E3220',
      brass: '#D8AB52',
      char: '#382B24',
      ember: '#FFB338'
    },
    forest_emerald: {
      wood: '#D4AF85',
      woodDark: '#9E734A',
      head: '#2E8F5B',
      tip: '#F2FAF5',
      box: '#3D5A6C',
      tray: '#E0CDA9',
      striker: '#4F2D27',
      leather: '#543824',
      brass: '#CFA04E',
      char: '#362B26',
      ember: '#38E59A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);
  const footH = hasStrikerBase ? 0.032 * S : 0.0;
  const boxW = 0.72 * S;
  const boxH = hasStrikerBase ? 0.24 * S : 0.0;
  const boxD = 0.50 * S;
  const baseTopY = footH + boxH;
  const heelH = 0.048 * S;
  const shaftW = 0.145 * S;
  const headH = 0.34 * S;
  const rHead = 0.128 * S;
  const shaftBotY = hasStrikerBase ? baseTopY - 0.04 * S : heelH * 0.75;
  const totalH = matchHeight * S;
  const shaftH = Math.max(0.85 * S, totalH - shaftBotY - headH * 0.82);
  const shaftTopY = shaftBotY + shaftH;
  const headBaseY = shaftTopY - 0.025 * S;
  const headTopY = headBaseY + headH;
  const flameBaseY = headTopY - 0.012 * S;
  const wrapCenterY = shaftBotY + shaftH * 0.26;
  const rRing = 0.046 * S;

  const L = strictLayout({
    S, smooth, footH, boxW, boxH, boxD, baseTopY, heelH,
    shaftW, headH, rHead, shaftBotY, totalH, shaftH, shaftTopY,
    headBaseY, headTopY, flameBaseY, wrapCenterY, rRing,
    hasStrikerBase, isLit
  });

  const matWood = makeMat('mat_match_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.55
  });
  const matWoodDark = makeMat('mat_match_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.65
  });
  const matChar = makeMat('mat_match_char', 'secondary_trim', {
    color: pal.char, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.7
  });
  const matHead = makeMat('mat_match_head', 'secondary_trim', {
    color: pal.head, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'cork', normalScale: 0.35
  });
  const matTip = makeMat('mat_match_tip', 'primary_surface', {
    color: pal.tip, roughness: 0.36, metalness: 0.02
  });
  const matBox = makeMat('mat_matchbox_sleeve', 'primary_surface', {
    color: pal.box, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.4
  });
  const matTray = makeMat('mat_matchbox_tray', 'wood_natural', {
    color: pal.tray, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.4
  });
  const matStriker = makeMat('mat_matchbox_striker', 'stone_mineral', {
    color: pal.striker, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.85
  });
  const matLeather = makeMat('mat_match_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.5
  });
  const matBrass = makeMat('mat_match_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEmber = makeMat('mat_match_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : (isLit ? 0.85 : 0.14),
    dayEmissive: emberHex, dayEmissiveIntensity: isLit ? 0.85 : 0.14,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_match_flame_halo', 'glass_clear', {
    color: emberHex, roughness: 0.12, metalness: 0.05,
    transparent: true, opacity: 0.32, depthWrite: false,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.95 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const eHex = rHex(applied.accentColor, p.ember);
    const litState = Boolean(applied.isLit);
    if (matByName.mat_match_wood) matByName.mat_match_wood.color.set(p.wood);
    if (matByName.mat_match_wood_dark) matByName.mat_match_wood_dark.color.set(p.woodDark);
    if (matByName.mat_match_char) matByName.mat_match_char.color.set(p.char);
    if (matByName.mat_match_head) matByName.mat_match_head.color.set(p.head);
    if (matByName.mat_match_tip) matByName.mat_match_tip.color.set(p.tip);
    if (matByName.mat_matchbox_sleeve) matByName.mat_matchbox_sleeve.color.set(p.box);
    if (matByName.mat_matchbox_tray) matByName.mat_matchbox_tray.color.set(p.tray);
    if (matByName.mat_matchbox_striker) matByName.mat_matchbox_striker.color.set(p.striker);
    if (matByName.mat_match_leather) matByName.mat_match_leather.color.set(p.leather);
    if (matByName.mat_match_brass) matByName.mat_match_brass.color.set(p.brass);
    if (matByName.mat_match_ember) {
      matByName.mat_match_ember.color.set(eHex);
      setDayEmissive(matByName.mat_match_ember, eHex, litState ? 0.85 : 0.14);
      setNightEmissive(matByName.mat_match_ember, eHex, 1.35);
    }
    if (matByName.mat_match_flame_halo) {
      matByName.mat_match_flame_halo.color.set(eHex);
      setDayEmissive(matByName.mat_match_flame_halo, eHex, 0.45);
      setNightEmissive(matByName.mat_match_flame_halo, eHex, 0.95);
    }
  });

  // ---- Primary: Wooden Matchstick Shaft & Heel ----
  const shaftGeo = makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.022 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.93, taperAnchor: 'bottom'
  });
  const shaftMesh = markNamedPart(makeMesh('match_shaft', shaftGeo, matWood));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.12, L.heelH, L.shaftW * 1.12, 0.012 * S, 2, L.smooth));
  const heelMesh = markNamedPart(makeMesh('match_heel_cap', heelGeo, matWoodDark));
  heelMesh.position.set(0, L.hasStrikerBase ? L.baseTopY + L.heelH * 0.35 : L.heelH * 0.5, 0);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  // Four subtle wood grain bevel ribs along corners
  const ribGeo = makeRoundedBox(0.022 * S, L.shaftH * 0.86, 0.022 * S, 0.006 * S, 1, 2.5);
  let ribIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      ribIdx++;
      const rib = makeMesh(`match_grain_rib_${ribIdx}`, ribGeo, matWoodDark);
      const rOff = L.shaftW * 0.43;
      rib.position.set(sx * rOff, L.shaftBotY + L.shaftH * 0.5, sz * rOff);
      rib.rotation.y = Math.PI * 0.25;
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // ---- Secondary: Charred Transition Collar & Bulbous Phosphorus Head ----
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.shaftW * 0.56, 0],
    [L.shaftW * 0.62, 0.025 * S],
    [L.rHead * 0.64, 0.068 * S],
    [0, 0.068 * S]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('match_char_collar', collarGeo, matChar));
  collarMesh.position.set(0, L.headBaseY - 0.036 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.54, 0.012 * S],
    [L.rHead * 0.84, 0.065 * S],
    [L.rHead * 1.00, 0.145 * S],
    [L.rHead * 0.96, 0.225 * S],
    [L.rHead * 0.72, 0.295 * S],
    [L.rHead * 0.36, 0.332 * S],
    [0, L.headH]
  ], 20);
  const headMesh = markNamedPart(makeMesh('match_head_bulb', headGeo, matHead));
  headMesh.position.set(0, L.headBaseY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Strike-anywhere cream phosphorus tip cap
  const tipH = 0.068 * S;
  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.62, 0.006 * S],
    [L.rHead * 0.50, 0.036 * S],
    [L.rHead * 0.26, 0.058 * S],
    [0, tipH]
  ], 18);
  const tipMesh = markNamedPart(makeMesh('match_head_tip_cap', tipGeo, matTip));
  tipMesh.position.set(0, L.headBaseY + L.headH - 0.056 * S, 0);
  animGroup.add(tipMesh);
  tipGeo.dispose();

  // Hand-dipped organic phosphorus drip beads around head collar
  const dripGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.012 * S],
    [0.026 * S, 0.034 * S],
    [0.018 * S, 0.062 * S],
    [0, 0.072 * S]
  ], 10);
  for (const [dIdx, angDeg, dropOff] of [[1, 28, -0.014], [2, 152, -0.020], [3, 275, -0.010]]) {
    const rad = (angDeg * Math.PI) / 180;
    const drip = makeMesh(`match_head_drip_${dIdx}`, dripGeo, matHead);
    drip.position.set(
      Math.cos(rad) * L.rHead * 0.56,
      L.headBaseY + dropOff * S,
      Math.sin(rad) * L.rHead * 0.56
    );
    drip.rotation.z = (rand() - 0.5) * 0.08;
    animGroup.add(drip);
  }
  dripGeo.dispose();

  // Glowing ember accent collar ring (subtle day, warm glow at night)
  const emberRingGeo = new THREE.TorusGeometry(L.rHead * 0.58, 0.011 * S, 8, 20);
  const emberRing = markNamedPart(makeMesh('match_ember_ring', emberRingGeo, matEmber, false));
  emberRing.rotation.x = Math.PI * 0.5;
  emberRing.position.set(0, L.headBaseY + 0.016 * S, 0);
  animGroup.add(emberRing);
  emberRingGeo.dispose();

  // ---- Tertiary: Artisan Leather Grip Bands, Brass Clasp & Asymmetric Hanging Loop ----
  const wrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.16, 0.044 * S, L.shaftW * 1.16, 0.012 * S, 2, L.smooth));
  for (const [wIdx, dy] of [[1, -0.036 * S], [2, 0.036 * S]]) {
    const band = makeMesh(`match_wrap_band_${wIdx}`, wrapGeo, matLeather);
    band.position.set(0, L.wrapCenterY + dy, 0);
    band.rotation.z = (wIdx === 1 ? 1 : -1) * 0.028;
    animGroup.add(band);
  }
  wrapGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const claspMesh = markNamedPart(makeMesh('match_wrap_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.wrapCenterY, L.shaftW * 0.58 + 0.006 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [rvIdx, ry] of [[1, 0.034 * S], [2, -0.034 * S]]) {
    const rv = makeMesh(`match_wrap_rivet_${rvIdx}`, rivetGeo, matBrass);
    rv.position.set(0, L.wrapCenterY + ry, L.shaftW * 0.58 + 0.018 * S);
    animGroup.add(rv);
  }

  // Asymmetric brass lanyard ring on +X side of grip wrap
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, 16);
  const hangRing = markNamedPart(makeMesh('match_hanging_ring', ringGeo, matBrass));
  hangRing.position.set(L.shaftW * 0.58 + L.rRing * 0.72, L.wrapCenterY, 0);
  hangRing.rotation.y = 0.22;
  hangRing.rotation.z = -0.18;
  animGroup.add(hangRing);
  ringGeo.dispose();

  // Curled wood shavings nestled at base collar for cozy craftsmanship
  const shavingGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.4);
  for (const [shIdx, sx, sz, ry] of [[1, -0.10 * S, 0.07 * S, 0.45], [2, 0.09 * S, -0.06 * S, -0.62]]) {
    const sh = makeMesh(`match_wood_shaving_${shIdx}`, shavingGeo, matWoodDark);
    sh.position.set(sx, (L.hasStrikerBase ? L.baseTopY : 0) + 0.010 * S, sz);
    sh.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
    animGroup.add(sh);
  }
  shavingGeo.dispose();

  // ---- Wood Shaft Decals (Front Brand Emblem & Back Camp Ruler) ----
  const matShaftBrand = makeCanvasDecal('mat_match_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.52, w * 0.5, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.52, w * 0.5, 28);
    ctx2d.fill();
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP NO.1', w * 0.5, h - 26, w - 28);
  }, { width: 128, height: 192, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('match_brand_decal', shaftMesh, matShaftBrand, [L.shaftW * 0.72, L.shaftW * 1.08], {
    face: '+z',
    offsetUV: [0, L.shaftH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackScale = makeCanvasDecal('mat_match_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 4;
    for (let i = 1; i <= 7; i++) {
      const y = (h / 8) * i;
      const tickW = i % 2 === 0 ? w * 0.42 : w * 0.26;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.2, y);
      ctx2d.lineTo(w * 0.2 + tickW, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ASPEN', w * 0.5, h - 18, w - 20);
  }, { width: 128, height: 256, roughness: 0.74, metalness: 0.02 });
  mountSurfaceDecal('match_back_scale_decal', shaftMesh, matBackScale, [L.shaftW * 0.68, L.shaftW * 1.45], {
    face: '-z',
    offsetUV: [0, L.shaftH * 0.08],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Optional Structure: Giant Matchbox Striker Base ----
  const baseNodes = [];
  if (L.hasStrikerBase) {
    const sleeveGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.024 * S, 2, L.smooth);
    const sleeveMesh = markNamedPart(makeMesh('matchbox_sleeve', sleeveGeo, matBox));
    sleeveMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
    animGroup.add(sleeveMesh);
    baseNodes.push(sleeveMesh);
    sleeveGeo.dispose();

    // Slightly pulled-out inner matchbox drawer tray on +X for macro asymmetry
    const trayGeo = makeRecessedPanel(L.boxW * 0.34, L.boxH * 0.84, L.boxD * 0.88, 0.026 * S, L.boxH * 0.55, 0.010 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('matchbox_drawer_tray', trayGeo, matTray));
    trayMesh.position.set(L.boxW * 0.44, L.footH + L.boxH * 0.48, 0);
    animGroup.add(trayMesh);
    baseNodes.push(trayMesh);
    trayGeo.dispose();

    // 4 rubber/brass corner feet + 4 corner trim guards + rivets
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.012 * S, 1, 2.8));
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.boxH + 0.012 * S, 0.048 * S, 0.009 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`matchbox_foot_${tag}`, footGeo, matChar);
        foot.position.set(sx * (L.boxW * 0.5 - 0.06 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.06 * S));
        animGroup.add(foot);

        const corner = makeMesh(`matchbox_corner_${tag}`, cornerGeo, matBrass);
        corner.position.set(sx * (L.boxW * 0.5 - 0.014 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.014 * S));
        animGroup.add(corner);

        const rv = makeMesh(`matchbox_rivet_${tag}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.footH + L.boxH * 0.78, sz * (L.boxD * 0.5 + 0.010 * S));
        animGroup.add(rv);
      }
    }
    footGeo.dispose();
    cornerGeo.dispose();

    // Recessed sandpaper striker strips on front (+Z) and back (-Z) faces
    const strikerGeoF = makeRecessedPanel(L.boxW * 0.76, L.boxH * 0.34, 0.026 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
    const strikerFront = markNamedPart(makeMesh('matchbox_striker_front', strikerGeoF, matStriker));
    strikerFront.position.set(0, L.footH + L.boxH * 0.28, L.boxD * 0.5 + 0.008 * S);
    animGroup.add(strikerFront);
    strikerGeoF.dispose();

    const strikerGeoB = makeRecessedPanel(L.boxW * 0.76, L.boxH * 0.34, 0.026 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
    const strikerBack = markNamedPart(makeMesh('matchbox_striker_back', strikerGeoB, matStriker));
    strikerBack.position.set(0, L.footH + L.boxH * 0.28, -(L.boxD * 0.5 + 0.008 * S));
    animGroup.add(strikerBack);
    strikerGeoB.dispose();

    // Socket collar & twin brass diagonal struts anchoring the matchstick to the box top
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.48, 0.064 * S, L.shaftW * 1.48, 0.014 * S, 2, L.smooth));
    const socketMesh = markNamedPart(makeMesh('matchbox_socket_collar', socketGeo, matBrass));
    socketMesh.position.set(0, L.baseTopY + 0.022 * S, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    for (const [stIdx, sx] of [[1, -1], [2, 1]]) {
      makeStrutBetween(
        `matchbox_brace_${stIdx}`,
        [sx * (L.boxW * 0.28), L.baseTopY - 0.01 * S, 0],
        [sx * (L.shaftW * 0.45), L.baseTopY + 0.14 * S, 0],
        0.018 * S,
        matBrass,
        { embed: 0.016 * S, parent: animGroup }
      );
    }

    // Vintage matchbox labels on front (+Z) and back (-Z) upper sleeve
    const matBoxLabelFront = makeCanvasDecal('mat_matchbox_label_front', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#3E2E26';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('GIANT SAFETY MATCH', w * 0.5, h * 0.54, w - 44);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('STRIKE ON BOX · CAMPING EDITION', w * 0.5, h * 0.82, w - 44);
    }, { width: 512, height: 128, roughness: 0.65, metalness: 0.02 });
    mountSurfaceDecal('matchbox_label_front', sleeveMesh, matBoxLabelFront, [L.boxW * 0.74, L.boxH * 0.38], {
      face: '+z',
      offsetUV: [0, L.boxH * 0.22],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const matBoxLabelBack = makeCanvasDecal('mat_matchbox_label_back', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5E6CC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5A3A22';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('KEEP DRY · OUTDOOR SUPPLY', w * 0.5, h * 0.62, w - 40);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.02 });
    mountSurfaceDecal('matchbox_label_back', sleeveMesh, matBoxLabelBack, [L.boxW * 0.72, L.boxH * 0.36], {
      face: '-z',
      offsetUV: [0, L.boxH * 0.22],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  rivetGeo.dispose();

  // ---- Standard Energy Core Node (core_pivot) & Optional Stylized Flame Crown ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 1.4 }
  }));

  if (L.isLit) {
    const flameH = 0.36 * S;
    const rFlame = 0.105 * S;
    const flameGeo = makeLatheProfile([
      [0, 0],
      [rFlame * 0.78, 0.035 * S],
      [rFlame * 1.00, 0.110 * S],
      [rFlame * 0.74, 0.215 * S],
      [rFlame * 0.34, 0.305 * S],
      [0, flameH]
    ], 16);
    const flamePair = makeVolumetricShellPair('match_flame_shell', flameGeo, matEmber, matFlameHalo, {
      coreScale: 0.68,
      gltfSafeOpaqueCore: true
    });
    corePivot.add(flamePair.group);
    flameGeo.dispose();

    const tongueGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0.04 * S],
      [0.024 * S, 0.12 * S],
      [0, 0.19 * S]
    ], 10);
    for (const [tIdx, tx, tz, rz] of [[1, -0.055 * S, 0.025 * S, 0.28], [2, 0.052 * S, -0.028 * S, -0.26]]) {
      const tongue = makeMesh(`match_flame_tongue_${tIdx}`, tongueGeo, matEmber, false);
      tongue.position.set(tx, 0.06 * S, tz);
      tongue.rotation.z = rz;
      corePivot.add(tongue);
    }
    tongueGeo.dispose();

    const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (const [spIdx, sx, sy, sz] of [[1, 0.095 * S, 0.28 * S, 0.04 * S], [2, -0.082 * S, 0.35 * S, -0.03 * S], [3, 0.02 * S, 0.41 * S, -0.06 * S]]) {
      const spark = makeMesh(`match_ember_spark_${spIdx}`, sparkGeo, matEmber, false);
      spark.userData.allowFloat = true;
      spark.position.set(sx, sy, sz);
      spark.rotation.set(0.4 * spIdx, 0.7 * spIdx, 0.2 * spIdx);
      corePivot.add(spark);
    }
    sparkGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('vfx_emitter', corePivot, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket(
    'top_stack',
    animGroup,
    L.hasStrikerBase ? [L.boxW * 0.44, L.baseTopY, 0] : [0, L.wrapCenterY + 0.08 * S, L.shaftW * 0.58],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider([shaftMesh, headMesh, heelMesh], {
    name: 'col_match_stick',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasStrikerBase && baseNodes.length > 0) {
    addAutoCollider(baseNodes, {
      name: 'col_matchbox_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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