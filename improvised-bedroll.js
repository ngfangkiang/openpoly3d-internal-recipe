// Asset: improvised_bedroll | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
export const meta = {
  id: 'improvised_bedroll',
  name: 'Improvised Bedroll',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rest_point', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bedroll', 'survival', 'sleep', 'improvised', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of folded patchwork blanket for maps, journals, or small camp gear',
    slot_1: 'Exposed quilted mat surface near the bolster for resting a canteen or charm',
    slot_2: 'Ground slot beside the foot corner for a backpack, boots, or extra gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_canvas',
      options: ['ranger_canvas', 'desert_nomad', 'frost_expedition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bedLength: {
      type: 'number',
      group: 'proportion',
      default: 1.86,
      min: 1.55,
      max: 2.15,
      step: 0.05
    },
    hasCampLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGearBundle: {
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
      label: 'Ranger Camp Bedroll',
      values: { colorway: 'ranger_canvas', accentColor: '', bedLength: 1.86, hasCampLantern: true, hasGearBundle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Scout Mat',
      values: { colorway: 'desert_nomad', accentColor: '', bedLength: 1.55, hasCampLantern: false, hasGearBundle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Base Bedroll',
      values: { colorway: 'frost_expedition', accentColor: '', bedLength: 2.15, hasCampLantern: true, hasGearBundle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Camp',
      values: { colorway: 'ranger_canvas', accentColor: '#FF9E2C', bedLength: 1.90, hasCampLantern: true, hasGearBundle: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nomad Stash Bedroll',
      values: { colorway: 'desert_nomad', accentColor: '#00E5FF', bedLength: 1.75, hasCampLantern: false, hasGearBundle: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campfire_cooking_tripod',
    'weathered_canvas_tarp_shelter',
    'brass_storm_lantern',
    'expedition_field_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_canvas', 'desert_nomad', 'frost_expedition'], 'ranger_canvas');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bedLength = clamp(options.bedLength, 1.55, 2.15, 1.86);
  const hasCampLantern = options.hasCampLantern !== undefined ? Boolean(options.hasCampLantern) : true;
  const hasGearBundle = options.hasGearBundle !== undefined ? Boolean(options.hasGearBundle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bedLength, hasCampLantern, hasGearBundle, nightMode, scale: scaleVal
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
    ranger_canvas: {
      tarp: '#4B5B45',
      mat: '#8A795D',
      blanket: '#A84239',
      lining: '#E8D8B8',
      patch: '#5D7A56',
      leather: '#5A3A22',
      wood: '#8D5E38',
      brass: '#D4A24C',
      iron: '#3D444E',
      glow: '#FF9E2C'
    },
    desert_nomad: {
      tarp: '#9C8360',
      mat: '#C9AE82',
      blanket: '#B85D38',
      lining: '#F2E5C9',
      patch: '#3F6F78',
      leather: '#6B4226',
      wood: '#9A6C42',
      brass: '#E0AE52',
      iron: '#4A433E',
      glow: '#FFB347'
    },
    frost_expedition: {
      tarp: '#47596B',
      mat: '#7B8A99',
      blanket: '#2F638E',
      lining: '#EAE4D7',
      patch: '#C85242',
      leather: '#4E3424',
      wood: '#7A5438',
      brass: '#D8AD5C',
      iron: '#343B46',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_canvas;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tarpLen = bedLength * S;
  const tarpW = 0.96 * S;
  const tarpH = 0.026 * S;
  const matLen = tarpLen - 0.18 * S;
  const matW = tarpW - 0.18 * S;
  const matH = 0.086 * S;
  const matY = tarpH - 0.008 * S + matH * 0.5;
  const matTopY = tarpH - 0.008 * S + matH;
  const baffleH = 0.026 * S;

  const rPillow = 0.104 * S;
  const pillowLen = matW * 0.86;
  const pillowX = -matLen * 0.5 + rPillow + 0.042 * S;
  const pillowY = matTopY + rPillow - 0.016 * S;

  const blanketLen = matLen * 0.56;
  const blanketW = matW + 0.034 * S;
  const blanketH = 0.046 * S;
  const blanketX = matLen * 0.5 - blanketLen * 0.5 + 0.012 * S;
  const blanketY = matTopY + baffleH * 0.5 + blanketH * 0.5 - 0.010 * S;
  const blanketTopY = blanketY + blanketH * 0.5;

  const rCoaster = 0.118 * S;
  const lanternX = -tarpLen * 0.34;
  const lanternZ = tarpW * 0.5 + rCoaster + 0.032 * S;
  const coasterH = 0.024 * S;

  const rLog = 0.040 * S;
  const logLen = 0.36 * S;
  const bundleX = -tarpLen * 0.32;
  const bundleZ = -(tarpW * 0.5 + rLog * 2.2 + 0.042 * S);
  const satchelW = 0.24 * S;
  const satchelH = 0.18 * S;
  const satchelD = 0.14 * S;
  const satchelX = bundleX + logLen * 0.5 + satchelW * 0.5 + 0.048 * S;
  const satchelZ = bundleZ + 0.010 * S;

  const L = strictLayout({
    S, tarpLen, tarpW, tarpH, matLen, matW, matH, matY, matTopY, baffleH,
    rPillow, pillowLen, pillowX, pillowY,
    blanketLen, blanketW, blanketH, blanketX, blanketY, blanketTopY,
    rCoaster, lanternX, lanternZ, coasterH,
    rLog, logLen, bundleX, bundleZ,
    satchelW, satchelH, satchelD, satchelX, satchelZ
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matTarp = makeMat('mat_bedroll_tarp', 'primary_surface', {
    color: pal.tarp, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matPad = makeMat('mat_bedroll_pad', 'primary_surface', {
    color: pal.mat, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth', weathering: 'subtle'
  });
  const matBlanket = makeMat('mat_bedroll_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLining = makeMat('mat_bedroll_lining', 'secondary_trim', {
    color: pal.lining, roughness: 0.82, metalness: 0.01,
    microTexture: true, microKind: 'cloth'
  });
  const matPatch = makeMat('mat_bedroll_patch', 'cloth_accent', {
    color: pal.patch, roughness: 0.85, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matLeather = makeMat('mat_bedroll_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'leather', weathering: 'subtle'
  });
  const matWood = makeMat('mat_bedroll_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bedroll_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bedroll_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_canvas;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bedroll_tarp) matByName.mat_bedroll_tarp.color.set(p.tarp);
    if (matByName.mat_bedroll_pad) matByName.mat_bedroll_pad.color.set(p.mat);
    if (matByName.mat_bedroll_blanket) matByName.mat_bedroll_blanket.color.set(p.blanket);
    if (matByName.mat_bedroll_lining) matByName.mat_bedroll_lining.color.set(p.lining);
    if (matByName.mat_bedroll_patch) matByName.mat_bedroll_patch.color.set(p.patch);
    if (matByName.mat_bedroll_leather) matByName.mat_bedroll_leather.color.set(p.leather);
    if (matByName.mat_bedroll_wood) matByName.mat_bedroll_wood.color.set(p.wood);
    if (matByName.mat_bedroll_brass) matByName.mat_bedroll_brass.color.set(p.brass);
    if (matByName.mat_bedroll_iron) matByName.mat_bedroll_iron.color.set(p.iron);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  const bedGroup = markNamedPart(makeGroup('bedroll_main_group'));
  animGroup.add(bedGroup);

  const tarpGeo = makeRoundedBox(L.tarpLen, L.tarpH, L.tarpW, 0.011 * S, { segments: 2, smoothness: smoothVal });
  const tarpMesh = markNamedPart(makeMesh('bedroll_tarp', tarpGeo, matTarp));
  tarpMesh.position.set(0, L.tarpH * 0.5, 0);
  bedGroup.add(tarpMesh);
  tarpGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 14);
  const rStake = 0.013 * S;
  const stakeGeo = makeLatheProfile([
    [0, 0],
    [rStake * 0.45, 0.008 * S],
    [rStake * 0.88, 0.050 * S],
    [rStake, 0.106 * S],
    [rStake * 1.18, 0.114 * S],
    [rStake * 0.92, 0.128 * S],
    [0, 0.132 * S]
  ], lodSeg(10, 8));
  const stakeTilt = 0.16;
  const stakeLiftY = rStake * Math.sin(stakeTilt) + 0.002 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'f' : 'h'}_${sz > 0 ? 'l' : 'r'}`;
      const gx = sx * (L.tarpLen * 0.5 - 0.044 * S);
      const gz = sz * (L.tarpW * 0.5 - 0.044 * S);

      const grommet = makeMesh(`tarp_grommet_${tag}`, grommetGeo, matBrass);
      grommet.rotation.x = Math.PI * 0.5;
      grommet.position.set(gx, L.tarpH - 0.001 * S, gz);
      bedGroup.add(grommet);

      const stake = makeMesh(`tarp_stake_${tag}`, stakeGeo, matWood);
      stake.position.set(gx, stakeLiftY, gz);
      stake.rotation.set(-sz * stakeTilt, (rand() - 0.5) * 0.2, sx * stakeTilt);
      bedGroup.add(stake);
    }
  }
  grommetGeo.dispose();
  stakeGeo.dispose();

  const padGeo = makeRoundedBox(L.matLen, L.matH, L.matW, 0.032 * S, { segments: 2, smoothness: smoothVal });
  const padMesh = markNamedPart(makeMesh('bedroll_mattress', padGeo, matPad));
  padMesh.position.set(0, L.matY, 0);
  bedGroup.add(padMesh);
  padGeo.dispose();

  const baffleCount = 5;
  const baffleSpan = L.matLen * 0.78;
  const baffleGeo = makeRoundedBox(0.115 * S, L.baffleH, L.matW - 0.055 * S, 0.011 * S, { segments: 2, smoothness: smoothVal });
  for (let i = 0; i < baffleCount; i++) {
    const t = i / (baffleCount - 1);
    const bx = -baffleSpan * 0.44 + t * baffleSpan;
    const baffle = makeMesh(`mattress_baffle_${i + 1}`, baffleGeo, matPad);
    baffle.position.set(bx, L.matTopY + L.baffleH * 0.5 - 0.010 * S, 0);
    bedGroup.add(baffle);
  }
  baffleGeo.dispose();

  const blanketGeo = makeRoundedBox(L.blanketLen, L.blanketH, L.blanketW, 0.018 * S, { segments: 2, smoothness: smoothVal });
  const blanketMesh = markNamedPart(makeMesh('bedroll_blanket', blanketGeo, matBlanket));
  blanketMesh.position.set(L.blanketX, L.blanketY, 0);
  bedGroup.add(blanketMesh);
  blanketGeo.dispose();

  const cuffW = 0.145 * S;
  const cuffH = 0.034 * S;
  const cuffGeo = makeRoundedBox(cuffW, cuffH, L.blanketW + 0.014 * S, 0.014 * S, { segments: 2, smoothness: smoothVal });
  const cuffMesh = markNamedPart(makeMesh('blanket_fold_cuff', cuffGeo, matLining));
  cuffMesh.position.set(L.blanketX - L.blanketLen * 0.5 + cuffW * 0.44, L.blanketTopY + cuffH * 0.5 - 0.012 * S, 0);
  cuffMesh.rotation.y = 0.025;
  bedGroup.add(cuffMesh);
  cuffGeo.dispose();

  const patch1Geo = makeRoundedBox(0.18 * S, 0.012 * S, 0.15 * S, 0.004 * S, { segments: 1, smoothness: 2.5 });
  const patch1 = makeMesh('blanket_patch_1', patch1Geo, matPatch);
  patch1.position.set(L.blanketX + L.blanketLen * 0.18, L.blanketTopY + 0.003 * S, -L.blanketW * 0.22);
  patch1.rotation.y = 0.08;
  bedGroup.add(patch1);
  patch1Geo.dispose();

  const patch2Geo = makeRoundedBox(0.14 * S, 0.012 * S, 0.12 * S, 0.004 * S, { segments: 1, smoothness: 2.5 });
  const patch2 = makeMesh('blanket_patch_2', patch2Geo, matLining);
  patch2.position.set(L.blanketX + L.blanketLen * 0.26, L.blanketTopY + 0.003 * S, L.blanketW * 0.24);
  patch2.rotation.y = -0.06;
  bedGroup.add(patch2);
  patch2Geo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_bedroll_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B4837';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8D8B8';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#E8D8B8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 34);
    ctx2d.lineTo(w * 0.66, 98);
    ctx2d.lineTo(w * 0.34, 98);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillRect(w * 0.46, 98, w * 0.08, 22);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 04', w * 0.5, h - 46, w - 48);
  }, { width: 256, height: 192, roughness: 0.80, metalness: 0.02 });
  mountSurfaceDecal('bedroll_camp_patch_decal', blanketMesh, matStencilDecal, [0.22 * S, 0.165 * S], {
    face: '+y',
    offsetUV: [-0.04 * S, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: bedGroup
  });

  const pillowHalfL = L.pillowLen * 0.5;
  const pillowGeo = makeLatheProfile([
    [0, -pillowHalfL],
    [L.rPillow * 0.84, -pillowHalfL],
    [L.rPillow * 0.98, -pillowHalfL * 0.88],
    [L.rPillow * 1.03, -pillowHalfL * 0.35],
    [L.rPillow * 0.99, 0],
    [L.rPillow * 1.03, pillowHalfL * 0.35],
    [L.rPillow * 0.98, pillowHalfL * 0.88],
    [L.rPillow * 0.84, pillowHalfL],
    [0, pillowHalfL]
  ], lodSeg(20, 14));
  const pillowMesh = markNamedPart(makeMesh('bedroll_pillow_bolster', pillowGeo, matLining));
  pillowMesh.rotation.x = Math.PI * 0.5;
  pillowMesh.position.set(L.pillowX, L.pillowY, 0);
  bedGroup.add(pillowMesh);
  pillowGeo.dispose();

  const spiralOuterGeo = new THREE.TorusGeometry(L.rPillow * 0.62, 0.009 * S, 8, 16);
  const spiralInnerGeo = new THREE.TorusGeometry(L.rPillow * 0.32, 0.008 * S, 8, 14);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'l' : 'r';
    const spOut = makeMesh(`pillow_spiral_outer_${tag}`, spiralOuterGeo, matBlanket);
    spOut.position.set(L.pillowX, L.pillowY, sz * (pillowHalfL - 0.002 * S));
    bedGroup.add(spOut);

    const spIn = makeMesh(`pillow_spiral_inner_${tag}`, spiralInnerGeo, matTarp);
    spIn.position.set(L.pillowX, L.pillowY, sz * (pillowHalfL + 0.001 * S));
    bedGroup.add(spIn);
  }
  spiralOuterGeo.dispose();
  spiralInnerGeo.dispose();

  const strapGeo = new THREE.TorusGeometry(L.rPillow * 1.03, 0.012 * S, 8, 22);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.046 * S, 0.005 * S, { segments: 1, smoothness: 2.8 }));
  const pinGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [sIdx, sz] of [[1, -1], [2, 1]]) {
    const strapZ = sz * (L.pillowLen * 0.27);
    const strap = makeMesh(`pillow_cinch_strap_${sIdx}`, strapGeo, matLeather);
    strap.scale.set(1.0, 1.0, 1.45);
    strap.position.set(L.pillowX, L.pillowY, strapZ);
    bedGroup.add(strap);

    const buckle = makeMesh(`pillow_cinch_buckle_${sIdx}`, buckleGeo, matBrass);
    buckle.position.set(L.pillowX + L.rPillow * 0.42, L.pillowY + L.rPillow * 0.96, strapZ);
    buckle.rotation.z = -0.42;
    bedGroup.add(buckle);

    const pin = makeMesh(`pillow_buckle_pin_${sIdx}`, pinGeo, matIron);
    pin.position.set(L.pillowX + L.rPillow * 0.45, L.pillowY + L.rPillow * 1.04, strapZ);
    bedGroup.add(pin);
  }
  strapGeo.dispose();
  buckleGeo.dispose();
  pinGeo.dispose();

  if (hasCampLantern) {
    const lanternGroup = markNamedPart(makeGroup('camp_lantern_group'));
    lanternGroup.position.set(L.lanternX, 0, L.lanternZ);
    animGroup.add(lanternGroup);

    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.96, 0],
      [L.rCoaster, L.coasterH * 0.45],
      [L.rCoaster * 0.94, L.coasterH],
      [0, L.coasterH]
    ], lodSeg(16, 12));
    const coasterMesh = makeMesh('lantern_wood_coaster', coasterGeo, matWood);
    lanternGroup.add(coasterMesh);
    coasterGeo.dispose();

    const baseY0 = L.coasterH - 0.006 * S;
    const rFount = 0.088 * S;
    const fountH = 0.072 * S;
    const baseGeo = makeLatheProfile([
      [0, 0],
      [rFount, 0],
      [rFount * 1.04, fountH * 0.28],
      [rFount * 0.92, fountH * 0.72],
      [rFount * 0.72, fountH],
      [0, fountH]
    ], lodSeg(16, 12));
    const fountMesh = markNamedPart(makeMesh('lantern_brass_base', baseGeo, matBrass));
    fountMesh.position.set(0, baseY0, 0);
    lanternGroup.add(fountMesh);
    baseGeo.dispose();

    const glassY0 = baseY0 + fountH - 0.006 * S;
    const glassH = 0.132 * S;
    const rGlass = 0.068 * S;
    const glassGeo = makeLatheProfile([
      [rGlass * 0.76, 0],
      [rGlass * 1.02, glassH * 0.45],
      [rGlass * 0.98, glassH * 0.72],
      [rGlass * 0.74, glassH]
    ], lodSeg(16, 12));
    const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    glassMesh.position.set(0, glassY0, 0);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 1)));
    const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    coreMesh.scale.set(0.75, 1.35, 0.75);
    coreMesh.position.set(0, glassY0 + glassH * 0.44, 0);
    lanternGroup.add(coreMesh);
    coreGeo.dispose();

    const capY0 = glassY0 + glassH - 0.006 * S;
    const capH = 0.064 * S;
    const rCap = 0.092 * S;
    const capGeo = makeLatheProfile([
      [0, 0],
      [rCap, 0],
      [rCap * 0.96, capH * 0.24],
      [rCap * 0.62, capH * 0.68],
      [rCap * 0.44, capH * 0.85],
      [rCap * 0.34, capH],
      [0, capH]
    ], lodSeg(16, 12));
    const capMesh = makeMesh('lantern_brass_cap', capGeo, matBrass);
    capMesh.position.set(0, capY0, 0);
    lanternGroup.add(capMesh);
    capGeo.dispose();

    const guardR = rFount * 0.86;
    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi * Math.PI) * 0.5 + Math.PI * 0.25;
      const gx = Math.cos(ang) * guardR;
      const gz = Math.sin(ang) * guardR;
      makeStrutBetween(
        `lantern_guard_${gi + 1}`,
        [gx, baseY0 + fountH * 0.78, gz],
        [gx * 0.96, capY0 + capH * 0.15, gz * 0.96],
        0.006 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: lanternGroup }
      );
    }

    const bailGeo = new THREE.TorusGeometry(0.044 * S, 0.0065 * S, 8, 16);
    const bailMesh = makeMesh('lantern_handle_bail', bailGeo, matIron);
    bailMesh.position.set(0, capY0 + capH + 0.022 * S, 0);
    bailMesh.rotation.y = 0.45;
    lanternGroup.add(bailMesh);
    bailGeo.dispose();

    addAutoCollider(lanternGroup, {
      name: 'col_camp_lantern',
      type: 'box',
      parentNode: lanternGroup,
      layer: 'prop'
    });
  }

  if (hasGearBundle) {
    const gearGroup = markNamedPart(makeGroup('camp_gear_bundle_group'));
    animGroup.add(gearGroup);

    const logHalfL = L.logLen * 0.5;
    const logGeo = makeLatheProfile([
      [0, -logHalfL],
      [L.rLog * 0.94, -logHalfL],
      [L.rLog * 1.02, -logHalfL * 0.4],
      [L.rLog * 0.96, logHalfL * 0.3],
      [L.rLog * 0.92, logHalfL],
      [0, logHalfL]
    ], lodSeg(10, 8));
    const logOffsets = [
      [1, L.rLog, -L.rLog - 0.002 * S],
      [2, L.rLog, L.rLog + 0.002 * S],
      [3, L.rLog + L.rLog * Math.sqrt(3), 0]
    ];
    for (const [li, ly, dz] of logOffsets) {
      const log = makeMesh(`firewood_log_${li}`, logGeo, matWood);
      log.rotation.z = Math.PI * 0.5;
      log.position.set(L.bundleX, ly, L.bundleZ + dz);
      gearGroup.add(log);
    }
    logGeo.dispose();

    const bundleStrapGeo = new THREE.TorusGeometry(L.rLog * 1.92, 0.009 * S, 8, 18);
    for (const [bi, bxOff] of [[1, -0.095 * S], [2, 0.095 * S]]) {
      const bStrap = makeMesh(`firewood_strap_${bi}`, bundleStrapGeo, matLeather);
      bStrap.rotation.y = Math.PI * 0.5;
      bStrap.position.set(L.bundleX + bxOff, L.rLog * 1.56, L.bundleZ);
      gearGroup.add(bStrap);
    }
    bundleStrapGeo.dispose();

    const satchelGeo = makeRoundedBox(L.satchelW, L.satchelH, L.satchelD, 0.022 * S, { segments: 2, smoothness: smoothVal });
    const satchelMesh = markNamedPart(makeMesh('camp_leather_satchel', satchelGeo, matLeather));
    satchelMesh.position.set(L.satchelX, L.satchelH * 0.5, L.satchelZ);
    satchelMesh.rotation.y = -0.18;
    gearGroup.add(satchelMesh);
    satchelGeo.dispose();

    const flapGeo = makeRoundedBox(L.satchelW * 0.92, L.satchelH * 0.52, L.satchelD + 0.018 * S, 0.014 * S, { segments: 2, smoothness: smoothVal });
    const flapMesh = makeMesh('satchel_top_flap', flapGeo, matLeather);
    flapMesh.position.set(L.satchelX, L.satchelH * 0.72, L.satchelZ);
    flapMesh.rotation.y = -0.18;
    gearGroup.add(flapMesh);
    flapGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.005 * S, { segments: 1, smoothness: 2.8 }));
    const claspMesh = makeMesh('satchel_brass_clasp', claspGeo, matBrass);
    claspMesh.position.set(
      L.satchelX - Math.sin(-0.18) * (L.satchelD * 0.5 + 0.012 * S),
      L.satchelH * 0.56,
      L.satchelZ + Math.cos(-0.18) * (L.satchelD * 0.5 + 0.012 * S)
    );
    claspMesh.rotation.y = -0.18;
    gearGroup.add(claspMesh);
    claspGeo.dispose();

    addAutoCollider(gearGroup, {
      name: 'col_gear_bundle',
      type: 'box',
      parentNode: gearGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', animGroup, [L.blanketX, L.blanketTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.pillowX + L.rPillow + 0.16 * S, L.matTopY + L.baffleH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.tarpLen * 0.34, L.tarpH, L.tarpW * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bedGroup, {
    name: 'col_bedroll_main',
    type: 'box',
    parentNode: bedGroup,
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