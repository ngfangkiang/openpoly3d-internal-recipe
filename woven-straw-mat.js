// Asset: woven_straw_mat | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan woven straw mat with stitched fabric border, optional rolled bolster, cushion & brass camp lantern.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'woven_straw_mat',
  name: 'Woven Straw Mat',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.96,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_surface', 'camp_rest_spot', 'customizable_colorway'],
  sceneTags: ['straw', 'mat', 'woven', 'camping', 'picnic', 'tatami', 'cozy', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the woven straw mat for placing tea trays, picnic baskets, or seated props',
    slot_1: 'Front-left corner rest spot for a camp pillow or satchel',
    slot_2: 'Front-right corner anchor for a lantern, flask, or small camp prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_harvest',
      options: ['golden_harvest', 'coastal_reed', 'indigo_tatami']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.10,
      max: 1.88,
      step: 0.04
    },
    hasRolledBolster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCampAccents: {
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
      label: 'Golden Harvest Mat',
      values: { colorway: 'golden_harvest', accentColor: '', matWidth: 1.48, hasRolledBolster: true, hasCampAccents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Mat',
      values: { colorway: 'coastal_reed', accentColor: '', matWidth: 1.12, hasRolledBolster: false, hasCampAccents: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Veranda Mat',
      values: { colorway: 'indigo_tatami', accentColor: '', matWidth: 1.84, hasRolledBolster: true, hasCampAccents: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Camp Mat',
      values: { colorway: 'indigo_tatami', accentColor: '#FF9E2C', matWidth: 1.54, hasRolledBolster: true, hasCampAccents: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flat Picnic Mat',
      values: { colorway: 'coastal_reed', accentColor: '#3B8C5A', matWidth: 1.66, hasRolledBolster: false, hasCampAccents: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'woven_picnic_basket',
    'brass_camp_lantern',
    'wooden_low_tea_table',
    'folded_camp_blanket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_harvest', 'coastal_reed', 'indigo_tatami'], 'golden_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 1.10, 1.88, 1.48);
  const hasRolledBolster = options.hasRolledBolster !== undefined ? Boolean(options.hasRolledBolster) : true;
  const hasCampAccents = options.hasCampAccents !== undefined ? Boolean(options.hasCampAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, hasRolledBolster, hasCampAccents, nightMode, scale: scaleVal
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
    golden_harvest: {
      straw: '#DFBE7D',
      strawDark: '#BA934F',
      border: '#9E3E33',
      cloth: '#C94B3E',
      leather: '#6A4326',
      brass: '#D4A24C',
      iron: '#3C434E',
      glow: '#FF9E2C'
    },
    coastal_reed: {
      straw: '#D8C99B',
      strawDark: '#A89B6C',
      border: '#2E6F5E',
      cloth: '#3B8C6E',
      leather: '#7A5434',
      brass: '#CCA052',
      iron: '#3A444A',
      glow: '#FFB347'
    },
    indigo_tatami: {
      straw: '#C9BA7A',
      strawDark: '#9A8C52',
      border: '#2A3F6E',
      cloth: '#385794',
      leather: '#523420',
      brass: '#D8AA54',
      iron: '#333A46',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const matW = matWidth * S;
  const matD = 0.96 * S;
  const borderW = 0.056 * S;
  const borderH = 0.046 * S;
  const coreH = 0.032 * S;
  const coreBotY = 0.006 * S;
  const coreTopY = coreBotY + coreH;
  const coreW = matW - borderW * 1.4;
  const coreD = matD - borderW * 1.4;
  const innerSideD = matD - borderW * 2.0;
  const cornerSize = borderW + 0.018 * S;
  const cornerH = borderH + 0.010 * S;
  const rBolster = 0.092 * S;
  const bolsterLen = matW * 0.86;
  const bolsterY = coreTopY + rBolster - 0.012 * S;
  const bolsterZ = -matD * 0.5 + rBolster + 0.032 * S;
  const rCushion = 0.16 * S;
  const cushionH = 0.084 * S;
  const cushionX = -matW * 0.30;
  const cushionZ = matD * 0.14;
  const lanternX = matW * 0.31;
  const lanternZ = matD * 0.16;
  const rLantern = 0.072 * S;
  const lanternH = 0.24 * S;

  const L = strictLayout({
    S, matW, matD, borderW, borderH, coreH, coreBotY, coreTopY, coreW, coreD,
    innerSideD, cornerSize, cornerH,
    rBolster, bolsterLen, bolsterY, bolsterZ,
    rCushion, cushionH, cushionX, cushionZ,
    lanternX, lanternZ, rLantern, lanternH
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStraw = makeMat('mat_straw_weave', 'wood_natural', {
    color: pal.straw, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStrawDark = makeMat('mat_straw_dark', 'wood_natural', {
    color: pal.strawDark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.75
  });
  const matBorder = makeMat('mat_mat_border', 'secondary_trim', {
    color: pal.border, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.6
  });
  const matCloth = makeMat('mat_cushion_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.7
  });
  const matLeather = makeMat('mat_strap_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.65
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_straw_weave) matByName.mat_straw_weave.color.set(p.straw);
    if (matByName.mat_straw_dark) matByName.mat_straw_dark.color.set(p.strawDark);
    if (matByName.mat_mat_border) matByName.mat_mat_border.color.set(p.border);
    if (matByName.mat_cushion_cloth) matByName.mat_cushion_cloth.color.set(p.cloth);
    if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.leather);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.85);
    }
  });

  // 1. Primary Woven Straw Mat Core
  const coreGeo = makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.010 * S, 2, smoothVal);
  const coreMesh = markNamedPart(makeMesh('mat_core', coreGeo, matStraw));
  coreMesh.position.set(0, L.coreBotY + L.coreH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 2. Stitched Perimeter Cloth Binding + Raised Corner Patches (zero coplanar overlap)
  const fbBorderGeo = makeRoundedBox(L.matW, L.borderH, L.borderW, 0.012 * S, 2, smoothVal);
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const bMesh = markNamedPart(makeMesh(`mat_border_${tag}`, fbBorderGeo, matBorder));
    bMesh.position.set(0, L.borderH * 0.5, sz * (L.matD * 0.5 - L.borderW * 0.5));
    animGroup.add(bMesh);
  }
  fbBorderGeo.dispose();

  const lrBorderGeo = makeRoundedBox(L.borderW, L.borderH, L.innerSideD, 0.012 * S, 2, smoothVal);
  for (const [tag, sx] of [['left', 1], ['right', -1]]) {
    const sMesh = markNamedPart(makeMesh(`mat_border_${tag}`, lrBorderGeo, matBorder));
    sMesh.position.set(sx * (L.matW * 0.5 - L.borderW * 0.5), L.borderH * 0.5, 0);
    animGroup.add(sMesh);
  }
  lrBorderGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerSize, L.cornerH, L.cornerSize, 0.013 * S, 2, smoothVal));
  const knotGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0.004 * S],
    [0.015 * S, 0.022 * S],
    [0.018 * S, 0.056 * S],
    [0.011 * S, 0.072 * S],
    [0, 0.076 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.matW * 0.5 - L.borderW * 0.5);
      const cz = sz * (L.matD * 0.5 - L.borderW * 0.5);

      const cornerPatch = makeMesh(`mat_corner_patch_${cTag}`, cornerGeo, matBorder);
      cornerPatch.position.set(cx, L.cornerH * 0.5, cz);
      animGroup.add(cornerPatch);

      const knot = makeMesh(`mat_tassel_knot_${cTag}`, knotGeo, matBrass);
      knot.position.set(cx + sx * (L.cornerSize * 0.48), 0.022 * S, cz + sz * (L.cornerSize * 0.48));
      animGroup.add(knot);

      const tassel = makeMesh(`mat_tassel_tuft_${cTag}`, tasselGeo, matStrawDark);
      const diagYaw = Math.atan2(sx, sz) + (rand() - 0.5) * 0.14;
      tassel.position.set(cx + sx * (L.cornerSize * 0.48), 0.020 * S, cz + sz * (L.cornerSize * 0.48));
      tassel.rotation.order = 'YXZ';
      tassel.rotation.set(Math.PI * 0.5, diagYaw, 0);
      animGroup.add(tassel);
    }
  }
  cornerGeo.dispose();
  knotGeo.dispose();
  tasselGeo.dispose();

  // 3. Proud Dyed-Reed Weave Bands (front & back runners, clear of central medallion decal)
  const bandGeo = makeRoundedBox(L.coreW - 0.05 * S, 0.010 * S, 0.048 * S, 0.004 * S, 1, 2.4);
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const band = makeMesh(`mat_weave_band_${tag}`, bandGeo, matStrawDark);
    band.position.set(0, L.coreTopY + 0.002 * S, sz * (L.coreD * 0.34));
    animGroup.add(band);
  }
  bandGeo.dispose();

  // 4. Woven Geometric Tapestry Decal (centered on unobstructed middle zone)
  const matWeaveDecal = makeCanvasDecal('mat_weave_pattern_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(122, 86, 38, 0.52)';
    ctx2d.lineWidth = 4;
    for (let y = 16; y < h; y += 22) {
      ctx2d.beginPath();
      ctx2d.moveTo(12, y);
      ctx2d.lineTo(w - 12, y);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = pal.border;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = pal.strawDark;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);

    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.border;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 64);
    ctx2d.lineTo(cx + 88, cy);
    ctx2d.lineTo(cx, cy + 64);
    ctx2d.lineTo(cx - 88, cy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#F3DFB4';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 42);
    ctx2d.lineTo(cx + 58, cy);
    ctx2d.lineTo(cx, cy + 42);
    ctx2d.lineTo(cx - 58, cy);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02 });

  mountSurfaceDecal('mat_weave_pattern', coreMesh, matWeaveDecal, [L.coreW * 0.36, L.coreD * 0.44], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Rolled Straw Headrest Bolster + Leather Cinch Straps & Rear Carry Handle
  if (hasRolledBolster) {
    const bolsterPts = [
      [0, -L.bolsterLen * 0.5],
      [L.rBolster * 0.88, -L.bolsterLen * 0.5],
      [L.rBolster, -L.bolsterLen * 0.46],
      [L.rBolster * 1.02, -L.bolsterLen * 0.25],
      [L.rBolster * 0.99, 0],
      [L.rBolster * 1.02, L.bolsterLen * 0.25],
      [L.rBolster, L.bolsterLen * 0.46],
      [L.rBolster * 0.88, L.bolsterLen * 0.5],
      [0, L.bolsterLen * 0.5]
    ];
    const bolsterGeo = makeLatheProfile(bolsterPts, 20);
    const bolsterMesh = markNamedPart(makeMesh('mat_bolster_roll', bolsterGeo, matStraw));
    bolsterMesh.rotation.z = -Math.PI * 0.5;
    bolsterMesh.position.set(0, L.bolsterY, L.bolsterZ);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const spiralCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBolster * 0.72, 0],
      [L.rBolster * 0.76, 0.008 * S],
      [L.rBolster * 0.46, 0.014 * S],
      [L.rBolster * 0.22, 0.018 * S],
      [0, 0.018 * S]
    ], 16);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`bolster_spiral_${tag}`, spiralCapGeo, matStrawDark);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * (L.bolsterLen * 0.5 - 0.004 * S), L.bolsterY, L.bolsterZ);
      animGroup.add(cap);
    }
    spiralCapGeo.dispose();

    const strapRingPts = [];
    const rStrap = L.rBolster + 0.006 * S;
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      strapRingPts.push([0, Math.sin(ang) * rStrap, Math.cos(ang) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapRingPts, 0.016 * S, 24, 8, {
      closed: true,
      profile: 'strap',
      aspect: 0.36
    });
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.8));

    const strapX = L.bolsterLen * 0.30;
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const strap = markNamedPart(makeMesh(`bolster_strap_${tag}`, strapGeo, matLeather));
      strap.position.set(sx * strapX, L.bolsterY, L.bolsterZ);
      animGroup.add(strap);

      const buckle = makeMesh(`bolster_buckle_${tag}`, buckleGeo, matBrass);
      buckle.position.set(sx * strapX, L.bolsterY + L.rBolster * 0.45, L.bolsterZ + L.rBolster * 0.94);
      buckle.rotation.x = -0.45;
      animGroup.add(buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    const handlePts = [
      [-strapX, L.bolsterY, L.bolsterZ - L.rBolster + 0.008 * S],
      [-strapX * 0.55, L.bolsterY + 0.012 * S, L.bolsterZ - L.rBolster - 0.042 * S],
      [0, L.bolsterY + 0.016 * S, L.bolsterZ - L.rBolster - 0.056 * S],
      [strapX * 0.55, L.bolsterY + 0.012 * S, L.bolsterZ - L.rBolster - 0.042 * S],
      [strapX, L.bolsterY, L.bolsterZ - L.rBolster + 0.008 * S]
    ];
    const carryHandleGeo = makeTaperedTube(handlePts, 0.014 * S, 16, 8, {
      profile: 'strap',
      aspect: 0.38
    });
    const carryHandle = markNamedPart(makeMesh('bolster_carry_handle', carryHandleGeo, matLeather));
    animGroup.add(carryHandle);
    carryHandleGeo.dispose();
  }

  // 6. Optional Cozy Camp Accents: Plump Floor Cushion & Brass Camp Lantern
  if (hasCampAccents) {
    const cushionYaw = 0.22 + (rand() - 0.5) * 0.08;
    const cushionY = L.coreTopY + L.cushionH * 0.5 - 0.008 * S;
    const cushionGeo = makeRoundedBox(L.rCushion * 2.0, L.cushionH, L.rCushion * 2.0, 0.036 * S, 3, 2.2);
    const cushionBody = markNamedPart(makeMesh('camp_cushion_body', cushionGeo, matCloth));
    cushionBody.position.set(L.cushionX, cushionY, L.cushionZ);
    cushionBody.rotation.y = cushionYaw;
    animGroup.add(cushionBody);
    cushionGeo.dispose();

    const pipePts = [];
    const rPipe = L.rCushion * 0.98;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      const sq = Math.pow(Math.abs(cosA), 2.6) + Math.pow(Math.abs(sinA), 2.6);
      const rad = rPipe / Math.pow(sq, 1 / 2.6);
      pipePts.push([cosA * rad, 0, sinA * rad]);
    }
    const pipeGeo = makeTaperedTube(pipePts, 0.008 * S, 24, 6, { closed: true, profile: 'round' });
    const cushionPipe = makeMesh('camp_cushion_piping', pipeGeo, matBorder);
    cushionPipe.position.set(L.cushionX, cushionY, L.cushionZ);
    cushionPipe.rotation.y = cushionYaw;
    animGroup.add(cushionPipe);
    pipeGeo.dispose();

    const btnGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.002 * S],
      [0.020 * S, 0.012 * S],
      [0, 0.015 * S]
    ], 12);
    const cushionBtn = makeMesh('camp_cushion_button', btnGeo, matBrass);
    cushionBtn.position.set(L.cushionX, cushionY + L.cushionH * 0.45, L.cushionZ);
    animGroup.add(cushionBtn);
    btnGeo.dispose();

    // Cozy Brass Camp Lantern (localized warm amber nightEmissive)
    const lanBaseY = L.coreTopY - 0.006 * S;
    const lanBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.05, 0],
      [L.rLantern * 1.02, 0.022 * S],
      [L.rLantern * 0.86, 0.052 * S],
      [L.rLantern * 0.72, 0.062 * S],
      [0, 0.062 * S]
    ], 16);
    const lanBase = markNamedPart(makeMesh('camp_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(L.lanternX, lanBaseY, L.lanternZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0.016 * S],
      [0.028 * S, 0.044 * S],
      [0.014 * S, 0.072 * S],
      [0, 0.084 * S]
    ], 12);
    const lanCore = markNamedPart(makeMesh('camp_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(L.lanternX, lanBaseY + 0.062 * S, L.lanternZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.66, 0],
      [L.rLantern * 0.78, 0.052 * S],
      [L.rLantern * 0.68, 0.108 * S],
      [0, 0.108 * S]
    ], 16);
    const lanGlass = markNamedPart(makeMesh('camp_lantern_glass', lanGlassGeo, matGlass, false));
    lanGlass.position.set(L.lanternX, lanBaseY + 0.058 * S, L.lanternZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCapY = lanBaseY + 0.162 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.98, 0],
      [L.rLantern * 0.92, 0.014 * S],
      [L.rLantern * 0.54, 0.046 * S],
      [L.rLantern * 0.34, 0.066 * S],
      [0, 0.074 * S]
    ], 16);
    const lanCap = markNamedPart(makeMesh('camp_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(L.lanternX, lanCapY, L.lanternZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      const sx = Math.cos(a) * L.rLantern * 0.84;
      const sz = Math.sin(a) * L.rLantern * 0.84;
      makeStrutBetween(
        `camp_lantern_strut_${i + 1}`,
        [L.lanternX + sx, lanBaseY + 0.048 * S, L.lanternZ + sz],
        [L.lanternX + sx * 0.92, lanCapY + 0.008 * S, L.lanternZ + sz * 0.92],
        0.005 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const bailPts = [
      [L.lanternX - L.rLantern * 0.62, lanCapY + 0.022 * S, L.lanternZ],
      [L.lanternX - L.rLantern * 0.56, lanCapY + 0.088 * S, L.lanternZ],
      [L.lanternX, lanCapY + 0.112 * S, L.lanternZ],
      [L.lanternX + L.rLantern * 0.56, lanCapY + 0.088 * S, L.lanternZ],
      [L.lanternX + L.rLantern * 0.62, lanCapY + 0.022 * S, L.lanternZ]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 14, 6, { profile: 'round' });
    const lanHandle = makeMesh('camp_lantern_handle', bailGeo, matIron);
    animGroup.add(lanHandle);
    bailGeo.dispose();
  }

  // 7. Standardized Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.coreTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });
  addSocket('slot_1', animGroup, [L.cushionX, L.coreTopY, L.cushionZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.lanternX, L.coreTopY, L.lanternZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_straw_mat_bounds',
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