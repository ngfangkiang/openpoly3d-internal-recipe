// Asset: red_iron_bound_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hollow Octagonal Iron-Bound Casket

export const meta = {
  id: 'red_iron_bound_coffin',
  name: 'Red Iron-Bound Coffin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'coffin', 'crypt', 'gothic', 'iron', 'red', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow velvet-lined coffin cavity for relics, pickups, or status VFX',
    top_stack: 'Top center of closed coffin lid for stacking candelabras, skulls, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_crypt',
      options: ['crimson_crypt', 'obsidian_vampire', 'gilded_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.30,
      max: 2.00,
      step: 0.05
    },
    hasRelicInside: {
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
      label: 'Crimson Crypt Coffin',
      values: { colorway: 'crimson_crypt', accentColor: '', coffinLength: 1.65, hasRelicInside: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Casket',
      values: { colorway: 'obsidian_vampire', accentColor: '', coffinLength: 1.30, hasRelicInside: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Sarcophagus',
      values: { colorway: 'gilded_reliquary', accentColor: '', coffinLength: 2.00, hasRelicInside: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Blood Seal',
      values: { colorway: 'crimson_crypt', accentColor: '#FF2E54', coffinLength: 1.70, hasRelicInside: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Obsidian Reliquary',
      values: { colorway: 'obsidian_vampire', accentColor: '#00E5FF', coffinLength: 1.85, hasRelicInside: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'crypt_stone_pedestal',
    'dungeon_iron_key',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_crypt', 'obsidian_vampire', 'gilded_reliquary'], 'crimson_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.30, 2.00, 1.65);
  const hasRelicInside = options.hasRelicInside !== undefined ? Boolean(options.hasRelicInside) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasRelicInside, openAmount, nightMode, scale: scaleVal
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
    crimson_crypt:    { wood: '#8E1F28', darkWood: '#5C1118', iron: '#353B45', brass: '#C99546', velvet: '#4A1224', gem: '#FF2E54' },
    obsidian_vampire: { wood: '#4D1722', darkWood: '#2F0D14', iron: '#2A303A', brass: '#A6B2C2', velvet: '#6E162B', gem: '#00E5FF' },
    gilded_reliquary: { wood: '#A62626', darkWood: '#6E1616', iron: '#443832', brass: '#E2B04A', velvet: '#3F1020', gem: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_crypt;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const len = coffinLength * S;
  const halfL = len * 0.5;
  const shX0 = -len * 0.27;
  const shX1 = len * 0.05;
  const midX = (shX0 + shX1) * 0.5;
  const shD = 0.36 * S;
  const headD = 0.22 * S;
  const footD = 0.18 * S;
  const wallT = 0.054 * S;
  const footH = 0.054 * S;
  const plinthH = 0.044 * S;
  const baseH = 0.34 * S;
  const floorH = 0.042 * S;
  const lidRimH = 0.072 * S;
  const lidCrownH = 0.078 * S;
  const lidHingeY = footH + plinthH + baseH;

  const L = strictLayout({
    S, len, halfL, shX0, shX1, midX, shD, headD, footD,
    wallT, footH, plinthH, baseH, floorH, lidRimH, lidCrownH, lidHingeY
  });

  const evalHalfD = (x) => {
    if (x <= L.shX0) {
      const t = Math.max(0, Math.min(1, (x + L.halfL) / Math.max(1e-4, L.shX0 + L.halfL)));
      return L.headD + t * (L.shD - L.headD);
    }
    if (x >= L.shX1) {
      const t = Math.max(0, Math.min(1, (x - L.shX1) / Math.max(1e-4, L.halfL - L.shX1)));
      return L.shD + t * (L.footD - L.shD);
    }
    return L.shD;
  };

  const makeCoffinPoly = (inset, cw = false) => {
    const pts = [
      [-L.halfL + inset, -(L.headD - inset * 0.85)],
      [L.shX0 + inset * 0.25, -(L.shD - inset)],
      [L.shX1 - inset * 0.25, -(L.shD - inset)],
      [L.halfL - inset, -(L.footD - inset * 0.85)],
      [L.halfL - inset, L.footD - inset * 0.85],
      [L.shX1 - inset * 0.25, L.shD - inset],
      [L.shX0 + inset * 0.25, L.shD - inset],
      [-L.halfL + inset, L.headD - inset * 0.85]
    ];
    return cw ? pts.reverse() : pts;
  };

  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_coffin_dark_wood', 'primary_surface', {
    color: pal.darkWood, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_coffin_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matParchment = makeMat('mat_coffin_parchment', 'primary_surface', {
    color: '#E6D6B8', roughness: 0.82, metalness: 0.0
  });
  const matGem = makeMat('mat_coffin_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_crypt;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_dark_wood) matByName.mat_coffin_dark_wood.color.set(p.darkWood);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_gem) {
      matByName.mat_coffin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_coffin_gem, gHex, 1.40);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCoffinPoly(-0.022 * S), L.plinthH, 0.008 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('coffin_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeBeveledExtrude(makeCoffinPoly(0), L.baseH, 0.010 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2,
    holes: [makeCoffinPoly(L.wallT, true)]
  });
  const bodyMesh = markNamedPart(makeMesh('coffin_body', bodyGeo, matWood));
  bodyMesh.userData.aoOccluder = false;
  bodyMesh.position.set(0, L.footH + L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const floorGeo = makeBeveledExtrude(makeCoffinPoly(L.wallT * 0.5), L.floorH, 0.004 * S, {
    axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
  });
  const floorMesh = makeMesh('coffin_floor', floorGeo, matDarkWood);
  floorMesh.position.set(0, L.footH + L.plinthH + L.floorH * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const velvetGeo = makeBeveledExtrude(makeCoffinPoly(L.wallT + 0.006 * S), 0.024 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1
  });
  const velvetMesh = markNamedPart(makeMesh('coffin_velvet_liner', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.footH + L.plinthH + L.floorH + 0.012 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.014 * S, 2, 2.4, 0.88));
  const footXs = [L.shX0 - 0.14 * S, L.shX1 + 0.34 * S];
  for (const [fxIdx, fx] of footXs.entries()) {
    const fd = evalHalfD(fx) - 0.062 * S;
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`coffin_foot_${fxIdx + 1}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(fx, (L.footH + 0.012 * S) * 0.5, sz * fd);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const bandXs = [L.shX0 + 0.03 * S, L.midX, L.shX1 + 0.30 * S];
  const cornerPts = makeCoffinPoly(0);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.016 * S, 0.044 * S, 0.009 * S, 1, 2.6));
  for (const [ci, [cx, cz]] of cornerPts.entries()) {
    const post = makeMesh(`coffin_corner_post_${ci + 1}`, cornerPostGeo, matIron);
    post.position.set(cx, L.footH + L.plinthH + L.baseH * 0.5, cz);
    animGroup.add(post);

    const rTop = makeMesh(`coffin_corner_rivet_${ci + 1}`, rivetGeo, matBrass);
    rTop.position.set(cx * 1.012, L.lidHingeY - 0.042 * S, cz + Math.sign(cz) * 0.022 * S);
    animGroup.add(rTop);
  }
  cornerPostGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.010 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const [bi, bx] of bandXs.entries()) {
    const hd = evalHalfD(bx);
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`coffin_side_rib_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matIron);
      rib.position.set(bx, L.footH + L.plinthH + L.baseH * 0.5, sz * (hd + 0.008 * S));
      if (bx > L.shX1) {
        const slopeAng = Math.atan2(L.shD - L.footD, L.halfL - L.shX1);
        rib.rotation.y = sz * slopeAng;
      }
      animGroup.add(rib);

      for (const ry of [0.24, 0.76]) {
        const rv = makeMesh(`coffin_rib_rivet_${bi + 1}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(bx, L.footH + L.plinthH + L.baseH * ry, sz * (hd + 0.021 * S));
        animGroup.add(rv);
      }
    }
  }
  ribGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.022 * S, 0.010 * S, 1, 2.5));
  const rRing = 0.048 * S;
  const handleGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, 16);
  const handleXs = [L.shX0 - 0.16 * S, L.shX1 + 0.38 * S];
  for (const [hi, hx] of handleXs.entries()) {
    const hd = evalHalfD(hx);
    const slopeAng = hx < L.shX0
      ? -Math.atan2(L.shD - L.headD, L.shX0 + L.halfL)
      : Math.atan2(L.shD - L.footD, L.halfL - L.shX1);
    for (const sz of [-1, 1]) {
      const boss = makeMesh(`coffin_handle_boss_${hi + 1}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matIron);
      boss.position.set(hx, L.footH + L.plinthH + L.baseH * 0.56, sz * (hd + 0.006 * S));
      boss.rotation.y = sz * slopeAng;
      animGroup.add(boss);

      const ring = makeMesh(`coffin_handle_ring_${hi + 1}_${sz > 0 ? 'f' : 'b'}`, handleGeo, matBrass);
      ring.position.set(hx, L.footH + L.plinthH + L.baseH * 0.48, sz * (hd + 0.022 * S));
      ring.rotation.y = sz * slopeAng;
      animGroup.add(ring);
    }
  }
  bossGeo.dispose();
  handleGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.052 * S], [0.068 * S, 0.052 * S], [0.052 * S, -0.058 * S], [0, -0.088 * S], [-0.052 * S, -0.058 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('coffin_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(L.midX, L.lidHingeY - 0.055 * S, L.shD + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const rLockGem = 0.024 * S;
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLockGem, 0)));
  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(L.midX, L.lidHingeY - 0.052 * S, L.shD + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_coffin_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99546';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#8E1F28';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XIII', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });

  mountSurfaceDecal('coffin_front_crest', bodyMesh, matCrestDecal, [0.19 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [L.midX, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const pillowGeo = makeRoundedBox(0.24 * S, 0.072 * S, 0.30 * S, 0.026 * S, 2, 2.2);
  const pillowMesh = markNamedPart(makeMesh('coffin_head_pillow', pillowGeo, matVelvet));
  pillowMesh.position.set(-L.halfL + 0.22 * S, L.footH + L.plinthH + L.floorH + 0.052 * S, 0);
  pillowMesh.rotation.z = -0.14;
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  if (hasRelicInside) {
    const interiorY = L.footH + L.plinthH + L.floorH + 0.024 * S;
    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.052 * S, 0.016 * S], [0.020 * S, 0.036 * S],
      [0.016 * S, 0.086 * S], [0.028 * S, 0.098 * S], [0.068 * S, 0.132 * S],
      [0.074 * S, 0.182 * S], [0.062 * S, 0.184 * S], [0.048 * S, 0.128 * S], [0, 0.118 * S]
    ], 16);
    const chalice = markNamedPart(makeMesh('coffin_relic_chalice', chaliceGeo, matBrass));
    chalice.position.set(L.midX - 0.04 * S, interiorY + 0.062 * S, -0.06 * S);
    chalice.rotation.z = Math.PI * 0.48;
    chalice.rotation.y = 0.25 + (rand() - 0.5) * 0.08;
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const rCrystal = 0.055 * S;
    const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
    const relic = markNamedPart(makeMesh('coffin_relic_crystal', relicGeo, matGem, false));
    relic.position.set(L.midX + 0.18 * S, interiorY + 0.048 * S, 0.05 * S);
    relic.rotation.set(0.35, 0.65, 0.22);
    relic.scale.set(1.45, 0.85, 0.95);
    animGroup.add(relic);
    relicGeo.dispose();

    const cradleGeo = new THREE.TorusGeometry(0.058 * S, 0.010 * S, 8, 16);
    const cradle = makeMesh('coffin_relic_cradle', cradleGeo, matIron);
    cradle.position.set(L.midX + 0.18 * S, interiorY + 0.012 * S, 0.05 * S);
    cradle.rotation.x = Math.PI * 0.5;
    animGroup.add(cradle);
    cradleGeo.dispose();

    const scrollGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.24 * S, 12);
    const scroll = markNamedPart(makeMesh('coffin_relic_scroll', scrollGeo, matParchment));
    scroll.position.set(L.shX1 + 0.34 * S, interiorY + 0.022 * S, -0.02 * S);
    scroll.rotation.set(Math.PI * 0.5, 0, 0.18 + (rand() - 0.5) * 0.08);
    animGroup.add(scroll);
    scrollGeo.dispose();

    const sealGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.026 * S, 10);
    const seal = makeMesh('coffin_scroll_seal', sealGeo, matGem, false);
    seal.position.set(L.shX1 + 0.34 * S, interiorY + 0.024 * S, -0.02 * S);
    seal.rotation.set(Math.PI * 0.5, 0, 0.18);
    animGroup.add(seal);
    sealGeo.dispose();
  }

  const hingeXs = [L.shX0 + 0.11 * S, L.shX1 - 0.11 * S];
  const rHinge = 0.018 * S;
  const knuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.072 * S, 10);
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  for (const [hIdx, hx] of hingeXs.entries()) {
    const knuckle = makeMesh(`coffin_hinge_knuckle_${hIdx + 1}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, -L.shD - 0.010 * S);
    animGroup.add(knuckle);

    const hBase = makeMesh(`coffin_hinge_base_${hIdx + 1}`, hingeBaseGeo, matIron);
    hBase.position.set(hx, L.lidHingeY - 0.055 * S, -L.shD - 0.008 * S);
    animGroup.add(hBase);
  }
  knuckleGeo.dispose();
  hingeBaseGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.shD], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidRimGeo = makeBeveledExtrude(makeCoffinPoly(-0.012 * S), L.lidRimH, 0.009 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2,
    holes: [makeCoffinPoly(L.wallT * 0.92, true)]
  });
  const lidRimMesh = markNamedPart(makeMesh('coffin_lid_rim', lidRimGeo, matWood));
  lidRimMesh.userData.aoOccluder = false;
  lidRimMesh.position.set(0, L.lidRimH * 0.5, L.shD);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const lidCrownGeo = makeBeveledExtrude(makeCoffinPoly(0.058 * S), L.lidCrownH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const lidCrownMesh = markNamedPart(makeMesh('coffin_lid_crown', lidCrownGeo, matWood));
  lidCrownMesh.position.set(0, L.lidRimH + L.lidCrownH * 0.5 - 0.008 * S, L.shD);
  lidOffset.add(lidCrownMesh);
  lidCrownGeo.dispose();

  const lidTrimFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCoffinPoly(0.038 * S), 0.022 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1,
    holes: [makeCoffinPoly(0.088 * S, true)]
  }));
  const lidTrimFrame = makeMesh('coffin_lid_iron_frame', lidTrimFrameGeo, matIron);
  lidTrimFrame.position.set(0, L.lidRimH + 0.008 * S, L.shD);
  lidOffset.add(lidTrimFrame);
  lidTrimFrameGeo.dispose();

  for (const [bi, bx] of bandXs.entries()) {
    const hd = evalHalfD(bx);
    const strapW = hd * 2 + 0.036 * S;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.022 * S, strapW, 0.006 * S, 1, 2.5));
    const strap = makeMesh(`coffin_lid_strap_${bi + 1}`, strapGeo, matIron);
    strap.position.set(bx, L.lidRimH + L.lidCrownH + 0.002 * S, L.shD);
    lidOffset.add(strap);
    strapGeo.dispose();

    for (const sz of [-1, 1]) {
      const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.lidRimH + L.lidCrownH + 0.012 * S, 0.024 * S, 0.006 * S, 1, 2.5));
      const cap = makeMesh(`coffin_lid_strap_end_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, capGeo, matIron);
      cap.position.set(bx, (L.lidRimH + L.lidCrownH) * 0.5, L.shD + sz * (hd + 0.012 * S));
      lidOffset.add(cap);
      capGeo.dispose();

      const rv = makeMesh(`coffin_lid_rivet_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(bx, L.lidRimH + L.lidCrownH + 0.015 * S, L.shD + sz * (hd - 0.075 * S));
      lidOffset.add(rv);
    }
  }

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.14 * S, 0.005 * S, 1, 2.5));
  for (const [hIdx, hx] of hingeXs.entries()) {
    const leaf = makeMesh(`coffin_hinge_leaf_${hIdx + 1}`, hingeLeafGeo, matIron);
    leaf.position.set(hx, L.lidRimH + 0.012 * S, 0.065 * S);
    lidOffset.add(leaf);
  }
  hingeLeafGeo.dispose();

  const crossLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.len * 0.56, 0.028 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const crossLong = markNamedPart(makeMesh('coffin_lid_cross_long', crossLongGeo, matIron));
  crossLong.position.set(0.04 * S, L.lidRimH + L.lidCrownH + 0.012 * S, L.shD);
  lidOffset.add(crossLong);
  crossLongGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.030 * S, L.shD * 1.15, 0.008 * S, 1, 2.6));
  const crossBar = makeMesh('coffin_lid_cross_bar', crossBarGeo, matIron);
  crossBar.position.set(L.midX, L.lidRimH + L.lidCrownH + 0.013 * S, L.shD);
  lidOffset.add(crossBar);
  crossBarGeo.dispose();

  const crossMedallionGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const crossMedallion = makeMesh('coffin_lid_emblem_gem', crossMedallionGeo, matBrass);
  crossMedallion.position.set(L.midX, L.lidRimH + L.lidCrownH + 0.024 * S, L.shD);
  crossMedallion.scale.set(1.2, 0.55, 1.2);
  lidOffset.add(crossMedallion);
  crossMedallionGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, 0.022 * S, 0.007 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('coffin_lid_hasp', haspGeo, matBrass));
  hasp.position.set(L.midX, -0.008 * S, L.shD * 2 + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.plinthH + L.floorH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [L.midX, L.lidRimH + L.lidCrownH + 0.030 * S, L.shD], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_coffin_body',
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