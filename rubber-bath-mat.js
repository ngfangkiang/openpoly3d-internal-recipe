// Asset: rubber_bath_mat | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Primary: rounded suction-cup mat base | Secondary: pebble/ribbed anti-slip tread & drainage ports | Tertiary: corner spa caddy, steel grommet & night guide strip

export const meta = {
  id: 'rubber_bath_mat',
  name: 'Rubber Bath Mat',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'anti_slip_surface', 'customizable_colorway'],
  sceneTags: ['bathroom', 'interior', 'bath_mat', 'rubber', 'spa', 'floor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the bath mat for placing bath props, slippers, or foot IK targets',
    top_stack: 'Rear-left corner caddy zone for stacking small spa bottles or soap bars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spa_sage',
      options: ['spa_sage', 'coastal_blue', 'warm_terracotta', 'charcoal_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matLength: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 0.96,
      step: 0.05
    },
    treadStyle: {
      type: 'select',
      group: 'structure',
      default: 'pebble_massage',
      options: ['pebble_massage', 'ribbed_channel']
    },
    hasCornerSoapCaddy: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spa Sage Pebble Mat',
      values: { colorway: 'spa_sage', accentColor: '', matLength: 0.76, treadStyle: 'pebble_massage', hasCornerSoapCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Ribbed Mat',
      values: { colorway: 'charcoal_slate', accentColor: '', matLength: 0.56, treadStyle: 'ribbed_channel', hasCornerSoapCaddy: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Coastal Spa Mat',
      values: { colorway: 'coastal_blue', accentColor: '', matLength: 0.96, treadStyle: 'pebble_massage', hasCornerSoapCaddy: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Glow Safety Mat',
      values: { colorway: 'charcoal_slate', accentColor: '#00E5FF', matLength: 0.76, treadStyle: 'ribbed_channel', hasCornerSoapCaddy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Terracotta Minimal Pebble Mat',
      values: { colorway: 'warm_terracotta', accentColor: '#FF9E2C', matLength: 0.86, treadStyle: 'pebble_massage', hasCornerSoapCaddy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'wooden_bath_stool',
    'rolled_spa_towel_basket',
    'wall_mounted_towel_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spa_sage', 'coastal_blue', 'warm_terracotta', 'charcoal_slate'], 'spa_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matLength = clamp(options.matLength, 0.56, 0.96, 0.76);
  const treadStyle = pick(options.treadStyle, ['pebble_massage', 'ribbed_channel'], 'pebble_massage');
  const hasCornerSoapCaddy = options.hasCornerSoapCaddy !== undefined ? Boolean(options.hasCornerSoapCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, matLength, treadStyle, hasCornerSoapCaddy, nightMode, scale: S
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
    spa_sage:        { base: '#6E9484', trim: '#4F7366', pebble: '#95B5A6', drain: '#2F423B', soap: '#FFF6E5', pumice: '#B8ADA0', metal: '#C4CED8', glow: '#66F0D5' },
    coastal_blue:    { base: '#4A7FA8', trim: '#325D80', pebble: '#7EAED0', drain: '#223A4F', soap: '#F4F9FC', pumice: '#C4B9AA', metal: '#C8D2DC', glow: '#00E5FF' },
    warm_terracotta: { base: '#B96A52', trim: '#8F4C38', pebble: '#D48F78', drain: '#4E291F', soap: '#FFF2DF', pumice: '#B9ABA0', metal: '#D4A24C', glow: '#FF9E2C' },
    charcoal_slate:  { base: '#48505C', trim: '#313740', pebble: '#6B7482', drain: '#1E2229', soap: '#EEF5FB', pumice: '#9FA6AE', metal: '#B8C4D0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.spa_sage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const matW = matLength * S;
  const matD = 0.46 * S;
  const suctionH = 0.014 * S;
  const matThick = 0.022 * S;
  const baseTopY = suctionH + matThick;
  const rimH = 0.012 * S;
  const rimW = 0.032 * S;
  const rSuction = 0.022 * S;
  const rDrain = 0.015 * S;
  const rGrommet = 0.018 * S;
  const caddyW = 0.165 * S;
  const caddyD = 0.125 * S;
  const caddyH = 0.034 * S;

  const L = strictLayout({
    S, matW, matD, suctionH, matThick, baseTopY, rimH, rimW,
    rSuction, rDrain, rGrommet, caddyW, caddyD, caddyH,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBase = makeMat('mat_bath_rubber_base', 'primary_surface', {
    color: pal.base, roughness: 0.84, metalness: 0.02, microKind: 'rubber', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_bath_rubber_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.02, microKind: 'rubber', aoMode: 'warm'
  });
  const matPebble = makeMat('mat_bath_rubber_pebble', 'secondary_trim', {
    color: pal.pebble, roughness: 0.48, metalness: 0.04, microKind: 'rubber', aoMode: 'warm'
  });
  const matDrain = makeMat('mat_bath_drain_well', 'secondary_trim', {
    color: pal.drain, roughness: 0.88, metalness: 0.02
  });
  const matMetal = makeMat('mat_bath_steel_grommet', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoap = makeMat('mat_bath_artisan_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matPumice = makeMat('mat_bath_pumice_stone', 'stone_mineral', {
    color: pal.pumice, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matWater = makeMat('mat_bath_water_drop', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false
  });
  const matGlow = makeMat('mat_bath_night_guide', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spa_sage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bath_rubber_base) matByName.mat_bath_rubber_base.color.set(p.base);
    if (matByName.mat_bath_rubber_trim) matByName.mat_bath_rubber_trim.color.set(p.trim);
    if (matByName.mat_bath_rubber_pebble) matByName.mat_bath_rubber_pebble.color.set(p.pebble);
    if (matByName.mat_bath_drain_well) matByName.mat_bath_drain_well.color.set(p.drain);
    if (matByName.mat_bath_steel_grommet) matByName.mat_bath_steel_grommet.color.set(p.metal);
    if (matByName.mat_bath_artisan_soap) matByName.mat_bath_artisan_soap.color.set(p.soap);
    if (matByName.mat_bath_pumice_stone) matByName.mat_bath_pumice_stone.color.set(p.pumice);
    if (matByName.mat_bath_night_guide) {
      matByName.mat_bath_night_guide.color.set(gHex);
      setDayEmissive(matByName.mat_bath_night_guide, gHex, 0.14);
      setNightEmissive(matByName.mat_bath_night_guide, gHex, 1.45);
    }
  });

  const baseGeo = makeRoundedBox(L.matW, L.matThick, L.matD, 0.010 * S, 2, 2.35);
  const baseMesh = markNamedPart(makeMesh('bath_mat_base_slab', baseGeo, matBase));
  baseMesh.position.set(0, L.suctionH + L.matThick * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const rimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW - L.rimW * 2.1, L.rimH, L.rimW, 0.005 * S, 2, 2.4));
  const rimShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimW, L.rimH, L.matD - L.rimW * 2.1, 0.005 * S, 2, 2.4));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimW * 1.15, L.rimH + 0.002 * S, L.rimW * 1.15, 0.008 * S, 2, 2.2));
  const rimY = L.baseTopY + L.rimH * 0.5 - 0.004 * S;

  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const rim = markNamedPart(makeMesh(`bath_mat_rim_${tag}`, rimLongGeo, matTrim));
    rim.position.set(0, rimY, sz * (L.matD * 0.5 - L.rimW * 0.58));
    animGroup.add(rim);
  }
  for (const [tag, sx] of [['left', 1], ['right', -1]]) {
    const rim = markNamedPart(makeMesh(`bath_mat_rim_${tag}`, rimShortGeo, matTrim));
    rim.position.set(sx * (L.matW * 0.5 - L.rimW * 0.58), rimY, 0);
    animGroup.add(rim);
  }
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`bath_mat_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.matW * 0.5 - L.rimW * 0.62), rimY + 0.001 * S, sz * (L.matD * 0.5 - L.rimW * 0.62));
      animGroup.add(corner);
    }
  }
  rimLongGeo.dispose();
  rimShortGeo.dispose();
  cornerGeo.dispose();

  const suctionGeo = makeLatheProfile([
    [0, 0],
    [L.rSuction, 0],
    [L.rSuction * 0.88, L.suctionH * 0.35],
    [L.rSuction * 0.54, L.suctionH * 0.78],
    [L.rSuction * 0.62, L.suctionH + 0.006 * S],
    [0, L.suctionH + 0.006 * S]
  ], 10);
  let suctionIdx = 0;
  for (let ix = 0; ix < 4; ix++) {
    const ux = -0.37 + (ix / 3) * 0.74;
    for (let iz = 0; iz < 3; iz++) {
      const uz = -0.34 + (iz / 2) * 0.68;
      suctionIdx++;
      const cup = makeMesh(`bath_mat_suction_${suctionIdx}`, suctionGeo, matTrim);
      cup.position.set(ux * L.matW, 0, uz * L.matD);
      animGroup.add(cup);
    }
  }
  suctionGeo.dispose();

  const drainCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rDrain * 1.32, 0],
    [L.rDrain * 1.24, 0.007 * S],
    [L.rDrain * 0.82, 0.008 * S],
    [0, 0.008 * S]
  ], 10);
  const drainWellGeo = new THREE.CylinderGeometry(L.rDrain * 0.72, L.rDrain * 0.62, 0.005 * S, 8);
  const drainCoords = [
    [-0.30, -0.26], [0.0, -0.26], [0.30, -0.26],
    [-0.30,  0.26], [0.0,  0.26], [0.30,  0.26]
  ];
  for (let i = 0; i < drainCoords.length; i++) {
    const [dx, dz] = drainCoords[i];
    const px = dx * L.matW;
    const pz = dz * L.matD;
    const collar = makeMesh(`bath_mat_drain_collar_${i + 1}`, drainCollarGeo, matTrim);
    collar.position.set(px, L.baseTopY - 0.003 * S, pz);
    const well = makeMesh(`bath_mat_drain_well_${i + 1}`, drainWellGeo, matDrain, false);
    well.position.set(px, L.baseTopY + 0.0035 * S, pz);
    animGroup.add(collar, well);
  }
  drainCollarGeo.dispose();
  drainWellGeo.dispose();

  if (treadStyle === 'pebble_massage') {
    const archGeo = makeRoundedBox(L.matW * 0.24, 0.010 * S, L.matD * 0.42, 0.004 * S, 2, 2.2);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const arch = markNamedPart(makeMesh(`bath_mat_arch_${sideTag}`, archGeo, matTrim));
      arch.position.set(sx * L.matW * 0.16, L.baseTopY + 0.001 * S, 0.02 * S);
      animGroup.add(arch);
    }
    archGeo.dispose();

    const pebbleGeoA = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 6, amp: 0.06, freq: 2.6, scaleX: 1.32, scaleY: 0.46, scaleZ: 0.96, seed: 11 });
    const pebbleGeoB = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 6, amp: 0.07, freq: 2.8, scaleX: 1.18, scaleY: 0.48, scaleZ: 1.05, seed: 23 });
    let pIdx = 0;
    for (let row = 0; row < 3; row++) {
      const rz = (-0.17 + row * 0.17) * L.matD;
      for (let col = 0; col < 6; col++) {
        const cx = (-0.34 + (col / 5) * 0.68) * L.matW;
        if (hasCornerSoapCaddy && cx > L.matW * 0.22 && rz < -L.matD * 0.12) continue;
        pIdx++;
        const isAlt = (row + col) % 2 === 0;
        const pebble = makeMesh(`bath_mat_pebble_${pIdx}`, isAlt ? pebbleGeoA : pebbleGeoB, isAlt ? matPebble : matTrim);
        pebble.position.set(cx + (rand() - 0.5) * 0.012 * S, L.baseTopY + 0.003 * S, rz + (rand() - 0.5) * 0.010 * S);
        pebble.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.55, (rand() - 0.5) * 0.05);
        animGroup.add(pebble);
      }
    }
    pebbleGeoA.dispose();
    pebbleGeoB.dispose();
  } else {
    const ribSpanW = L.matW - L.rimW * 3.4;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribSpanW, 0.011 * S, 0.016 * S, 0.004 * S, 1, 2.35));
    const ribShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribSpanW * 0.68, 0.011 * S, 0.016 * S, 0.004 * S, 1, 2.35));
    for (let i = 0; i < 8; i++) {
      const rz = (-0.30 + (i / 7) * 0.60) * L.matD;
      const clippedByCaddy = hasCornerSoapCaddy && rz < -L.matD * 0.10;
      const rib = markNamedPart(makeMesh(`bath_mat_rib_${i + 1}`, clippedByCaddy ? ribShortGeo : ribGeo, i % 2 === 0 ? matPebble : matTrim));
      rib.position.set(clippedByCaddy ? -ribSpanW * 0.16 : 0, L.baseTopY + 0.002 * S, rz);
      animGroup.add(rib);
    }
    ribGeo.dispose();
    ribShortGeo.dispose();

    const chevGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
      const sx = i < 2 ? -1 : 1;
      const sz = i % 2 === 0 ? -1 : 1;
      if (hasCornerSoapCaddy && sx > 0 && sz < 0) continue;
      const chev = makeMesh(`bath_mat_chevron_${i + 1}`, chevGeo, matPebble);
      chev.position.set(sx * L.matW * 0.24, L.baseTopY + 0.0025 * S, sz * L.matD * 0.12);
      chev.rotation.y = sx * sz * 0.28;
      animGroup.add(chev);
    }
    chevGeo.dispose();
  }

  const guideGeo = makeRoundedBox(L.matW * 0.44, 0.006 * S, 0.009 * S, 0.0025 * S, 1, 2.5);
  for (const [gTag, sz] of [['front', 1], ['back', -1]]) {
    const guide = markNamedPart(makeMesh(`bath_mat_night_guide_${gTag}`, guideGeo, matGlow, false));
    guide.position.set(0, L.baseTopY + L.rimH - 0.002 * S, sz * (L.matD * 0.5 - L.rimW * 0.58));
    animGroup.add(guide);
  }
  guideGeo.dispose();

  const tabGeo = makeRoundedBox(0.088 * S, L.matThick * 0.76, 0.056 * S, 0.008 * S, 2, 2.2);
  const hangTab = markNamedPart(makeMesh('bath_mat_hang_tab', tabGeo, matTrim));
  hangTab.position.set(0, L.suctionH + L.matThick * 0.44, -L.matD * 0.5 - 0.018 * S);
  animGroup.add(hangTab);
  tabGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0055 * S, 8, 16);
  const grommet = markNamedPart(makeMesh('bath_mat_steel_grommet', grommetGeo, matMetal));
  grommet.rotation.x = Math.PI / 2;
  grommet.position.set(0, L.suctionH + L.matThick * 0.80, -L.matD * 0.5 - 0.024 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.008 * S, 0.056 * S, 0.003 * S, 1, 2.5));
  const badgeMesh = markNamedPart(makeMesh('bath_mat_brand_badge', badgeGeo, matTrim));
  badgeMesh.position.set(-L.matW * 0.30, L.baseTopY + 0.001 * S, L.matD * 0.5 - L.rimW * 1.48);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_bath_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCEAE4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANTI-SLIP', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.06 });
  mountSurfaceDecal('bath_mat_brand_decal', badgeMesh, matBrandDecal, [0.102 * S, 0.046 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasCornerSoapCaddy) {
    const cx = L.matW * 0.5 - L.rimW - L.caddyW * 0.52;
    const cz = -L.matD * 0.5 + L.rimW + L.caddyD * 0.52;

    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.016 * S, L.caddyH * 0.62, 0.005 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('bath_mat_soap_caddy', caddyGeo, matTrim));
    caddyMesh.position.set(cx, L.baseTopY + L.caddyH * 0.5 - 0.006 * S, cz);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const slatGeo = makeRoundedBox(L.caddyW - 0.044 * S, 0.007 * S, 0.010 * S, 0.0025 * S, 1, 2.4);
    for (let s = 0; s < 3; s++) {
      const slat = makeMesh(`bath_mat_caddy_slat_${s + 1}`, slatGeo, matPebble);
      slat.position.set(cx, L.baseTopY + 0.008 * S, cz + (-0.026 + s * 0.026) * S);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const soapGeo = makeRoundedBox(0.082 * S, 0.028 * S, 0.054 * S, 0.011 * S, 2, 2.15);
    const soapMesh = markNamedPart(makeMesh('bath_mat_artisan_soap', soapGeo, matSoap));
    soapMesh.position.set(cx - 0.018 * S, L.baseTopY + 0.024 * S, cz + 0.006 * S);
    soapMesh.rotation.y = 0.18;
    animGroup.add(soapMesh);
    soapGeo.dispose();

    const pumiceGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 7, amp: 0.11, freq: 3.4, scaleX: 1.12, scaleY: 0.72, scaleZ: 0.94, seed: 41 });
    const pumiceMesh = markNamedPart(makeMesh('bath_mat_pumice_stone', pumiceGeo, matPumice));
    pumiceMesh.position.set(cx + 0.042 * S, L.baseTopY + 0.022 * S, cz - 0.014 * S);
    pumiceMesh.rotation.set(0.08, -0.45, 0.06);
    animGroup.add(pumiceMesh);
    pumiceGeo.dispose();

    const dropGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [dIdx, dx, dz] of [[1, 0.056, 0.042], [2, -0.062, -0.036]]) {
      const drop = makeMesh(`bath_mat_water_drop_${dIdx}`, dropGeo, matWater, false);
      drop.scale.set(1.2, 0.55, 1.1);
      drop.position.set(cx + dx * S, L.baseTopY + L.caddyH - 0.004 * S, cz + dz * S);
      animGroup.add(drop);
    }
    dropGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.baseTopY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.matW * 0.5 - L.rimW - L.caddyW * 0.52, L.baseTopY + L.caddyH, -L.matD * 0.5 + L.rimW + L.caddyD * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_rubber_bath_mat',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}