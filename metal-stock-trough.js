// Asset: metal_stock_trough | Pack: farm | OpenPoly3D V1.0 Recipe
// Galvanized corrugated livestock watering trough on oak sleeper skids with float-valve assembly.
// Standalone farm prop (static_diorama) with hollow basin, adjustable water fill, and dusk indicator.

export const meta = {
  id: 'metal_stock_trough',
  name: 'Metal Stock Trough',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_source', 'farm_livestock_prop', 'customizable_colorway'],
  sceneTags: ['farm', 'ranch', 'trough', 'livestock', 'metal', 'water', 'galvanized', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front livestock drinking approach point along +Z',
    interior_socket: 'Inside trough basin for floating items or water VFX',
    pipe_inlet: 'Right-end plumbing connection port for farm water lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_zinc',
      options: ['galvanized_zinc', 'weathered_ranch', 'barn_red_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughLength: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.10,
      step: 0.15
    },
    hasFloatValveKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    waterLevel: {
      type: 'number',
      group: 'state',
      default: 0.78,
      min: 0.0,
      max: 0.92,
      step: 0.06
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Stock Trough',
      values: {
        colorway: 'galvanized_zinc',
        accentColor: '',
        troughLength: 1.65,
        hasFloatValveKit: true,
        waterLevel: 0.78,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Calf Trough',
      values: {
        colorway: 'weathered_ranch',
        accentColor: '',
        troughLength: 1.20,
        hasFloatValveKit: false,
        waterLevel: 0.66,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Cattle Tank',
      values: {
        colorway: 'barn_red_enamel',
        accentColor: '',
        troughLength: 2.10,
        hasFloatValveKit: true,
        waterLevel: 0.84,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Dusk Sensor Trough',
      values: {
        colorway: 'galvanized_zinc',
        accentColor: '#00E5FF',
        troughLength: 1.80,
        hasFloatValveKit: true,
        waterLevel: 0.84,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Drained Open Trough',
      values: {
        colorway: 'weathered_ranch',
        accentColor: '#FF9E2C',
        troughLength: 1.95,
        hasFloatValveKit: false,
        waterLevel: 0.0,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wooden_hay_feeder',
    'farm_wind_pump',
    'corral_split_fence',
    'galvanized_milk_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_zinc', 'weathered_ranch', 'barn_red_enamel'], 'galvanized_zinc');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughLength = clamp(options.troughLength, 1.20, 2.10, 1.65);
  const hasFloatValveKit = options.hasFloatValveKit !== undefined ? Boolean(options.hasFloatValveKit) : true;
  const waterLevel = clamp(options.waterLevel, 0.0, 0.92, 0.78);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughLength, hasFloatValveKit, waterLevel, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    galvanized_zinc: {
      body: '#AEB9C4',
      inner: '#8F9CA8',
      rim: '#C8D2DC',
      iron: '#3A414A',
      brass: '#D4A24C',
      wood: '#8A5E38',
      accent: '#C93B4B',
      water: '#4EAAD6',
      waterDeep: '#2A6F94',
      led: '#FF9E2C'
    },
    weathered_ranch: {
      body: '#8E979E',
      inner: '#737D85',
      rim: '#A9B2BA',
      iron: '#423A36',
      brass: '#BD8E42',
      wood: '#6E4A2C',
      accent: '#D97B29',
      water: '#569E98',
      waterDeep: '#316460',
      led: '#FF9E2C'
    },
    barn_red_enamel: {
      body: '#A8383E',
      inner: '#8F9BA6',
      rim: '#C6D0DA',
      iron: '#343A42',
      brass: '#DCA84E',
      wood: '#7C5230',
      accent: '#2F6FD6',
      water: '#52B4E0',
      waterDeep: '#2C759E',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_zinc;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const bodyW = troughLength * S;
  const bodyH = 0.50 * S;
  const bodyD = 0.72 * S;
  const wallT = 0.044 * S;
  const cavityD = bodyH * 0.84;
  const skidH = 0.082 * S;
  const skidW = 0.13 * S;
  const skidD = bodyD + 0.08 * S;
  const baseY = skidH - 0.010 * S;
  const rimY = baseY + bodyH;
  const floorY = rimY - cavityD;
  const innerW = bodyW - wallT * 2;
  const innerD = bodyD - wallT * 2;
  const rRim = 0.024 * S;
  const rPipe = 0.022 * S;
  const rWheel = 0.064 * S;
  const rFloat = 0.056 * S;
  const rRivet = 0.0085 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, wallT, cavityD,
    skidH, skidW, skidD, baseY, rimY, floorY,
    innerW, innerD, rRim, rPipe, rWheel, rFloat, rRivet,
    hasFloatValveKit, waterLevel
  });

  const matBody = makeMat('mat_trough_body', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matInner = makeMat('mat_trough_inner', 'primary_surface', {
    color: pal.inner, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'metal'
  });
  const matRim = makeMat('mat_trough_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_trough_skid_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02
  });
  const matAccent = makeMat('mat_trough_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.44, metalness: 0.12
  });
  const matWaterDeep = makeMat('mat_trough_water_deep', 'primary_surface', {
    color: pal.waterDeep, roughness: 0.16, metalness: 0.08
  });
  const matWater = makeMat('mat_trough_water', 'glass_clear', {
    color: pal.water, roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_trough_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_zinc;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_trough_body) matByName.mat_trough_body.color.set(p.body);
    if (matByName.mat_trough_inner) matByName.mat_trough_inner.color.set(p.inner);
    if (matByName.mat_trough_rim) matByName.mat_trough_rim.color.set(p.rim);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_trough_skid_wood) matByName.mat_trough_skid_wood.color.set(p.wood);
    if (matByName.mat_trough_accent) matByName.mat_trough_accent.color.set(aHex);
    if (matByName.mat_trough_water_deep) matByName.mat_trough_water_deep.color.set(p.waterDeep);
    if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
    if (matByName.mat_trough_led) {
      matByName.mat_trough_led.color.set(lHex);
      setDayEmissive(matByName.mat_trough_led, lHex, 0.16);
      setNightEmissive(matByName.mat_trough_led, lHex, 1.40);
    }
  });

  // 1. Timber sleeper skids & forged iron cradle brackets
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.016 * S, 2, 2.45);
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.028 * S, 0.024 * S, L.bodyD + 0.028 * S, 0.008 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rRivet * 1.15, L.rRivet * 1.15, 0.014 * S, 6);
  const skidPositionsX = L.bodyW > 1.75 * S
    ? [-L.bodyW * 0.36, 0, L.bodyW * 0.36]
    : [-L.bodyW * 0.34, L.bodyW * 0.34];

  for (const [si, sx] of skidPositionsX.entries()) {
    const skid = makeMesh(`trough_skid_${si + 1}`, skidGeo, matWood);
    skid.position.set(sx, L.skidH * 0.5, 0);
    skid.rotation.y = (rand() - 0.5) * 0.03;
    animGroup.add(skid);

    const cradle = makeMesh(`trough_cradle_${si + 1}`, cradleGeo, matIron);
    cradle.position.set(sx, L.skidH - 0.004 * S, 0);
    animGroup.add(cradle);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`trough_skid_bolt_${si + 1}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      bolt.position.set(sx, L.skidH + 0.006 * S, sz * (L.bodyD * 0.5 + 0.006 * S));
      animGroup.add(bolt);
    }
  }
  skidGeo.dispose();
  cradleGeo.dispose();

  // 2. Primary galvanized hollow tank basin
  const basinGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityD, 0.022 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matBody));
  basinMesh.position.set(0, L.baseY + L.bodyH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 3. Rolled tubular top lip & corner reinforcement gussets
  const rimPts = [];
  const halfRW = L.bodyW * 0.5 - L.wallT * 0.42;
  const halfRD = L.bodyD * 0.5 - L.wallT * 0.42;
  const cRad = 0.045 * S;
  const corners = [
    [halfRW - cRad, halfRD - cRad, 0],
    [-halfRW + cRad, halfRD - cRad, Math.PI * 0.5],
    [-halfRW + cRad, -halfRD + cRad, Math.PI],
    [halfRW - cRad, -halfRD + cRad, Math.PI * 1.5]
  ];
  for (const [cx, cz, startAng] of corners) {
    for (let k = 0; k <= 3; k++) {
      const a = startAng + (k / 3) * (Math.PI * 0.5);
      rimPts.push([cx + Math.cos(a) * cRad, L.rimY + L.rRim * 0.32, cz + Math.sin(a) * cRad]);
    }
  }
  const rimGeo = makeTaperedTube(rimPts, L.rRim, 32, 10, { closed: true, profile: 'round' });
  const rimMesh = markNamedPart(makeMesh('trough_rolled_rim', rimGeo, matRim));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.088 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const gusset = makeMesh(`trough_corner_gusset_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matRim);
      gusset.position.set(sx * (L.bodyW * 0.5 - 0.028 * S), L.rimY - 0.008 * S, sz * (L.bodyD * 0.5 - 0.028 * S));
      animGroup.add(gusset);

      const cornerRivet = makeMesh(`trough_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      cornerRivet.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.rimY + 0.016 * S, sz * (L.bodyD * 0.5 - 0.016 * S));
      animGroup.add(cornerRivet);
    }
  }
  gussetGeo.dispose();

  // 4. Horizontal swage corrugation bands (upper & lower, leaving center clear for front decal)
  const ribH = 0.042 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.026 * S, ribH, L.bodyD + 0.026 * S, 0.014 * S, 2, 2.35));
  for (const [ri, yFrac] of [[1, 0.22], [2, 0.78]]) {
    const rib = markNamedPart(makeMesh(`trough_swage_rib_${ri}`, ribGeo, matRim));
    rib.position.set(0, L.baseY + L.bodyH * yFrac, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Vertical lap-seam reinforcement straps + rivets on both front (+Z) and back (-Z)
  const seamStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.bodyH - 0.04 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const strapX = sx * L.bodyW * 0.30;
      const strapZ = sz * (L.bodyD * 0.5 + 0.012 * S);
      const strap = makeMesh(`trough_seam_strap_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, seamStrapGeo, matRim);
      strap.position.set(strapX, L.baseY + L.bodyH * 0.5, strapZ);
      animGroup.add(strap);

      for (const [rvIdx, rvFrac] of [[1, 0.22], [2, 0.50], [3, 0.78]]) {
        const rv = makeMesh(`trough_seam_rivet_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}_${rvIdx}`, rivetGeo, matIron);
        rv.position.set(strapX, L.baseY + L.bodyH * rvFrac, strapZ + sz * 0.009 * S);
        animGroup.add(rv);
      }
    }
  }
  seamStrapGeo.dispose();

  // Center rear stiffener rib for back_34 silhouette richness
  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.bodyH - 0.06 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const backSpine = makeMesh('trough_back_stiffener', backSpineGeo, matIron);
  backSpine.position.set(0, L.baseY + L.bodyH * 0.5, -(L.bodyD * 0.5 + 0.012 * S));
  animGroup.add(backSpine);
  backSpineGeo.dispose();

  // 5. Interior corrugated floor liner & brass drain assembly
  const floorLinerGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.014 * S, L.innerD - 0.016 * S, 0.005 * S, 1, 2.5);
  const floorLiner = makeMesh('trough_floor_liner', floorLinerGeo, matInner);
  floorLiner.position.set(0, L.floorY + 0.007 * S, 0);
  animGroup.add(floorLiner);
  floorLinerGeo.dispose();

  const floorRibGeo = makeRoundedBox(L.innerW - 0.09 * S, 0.012 * S, 0.026 * S, 0.005 * S, 1, 2.4);
  for (const [fri, fz] of [[-0.16 * S, 1], [0, 2], [0.16 * S, 3]].map(([z, idx]) => [idx, z])) {
    const fRib = makeMesh(`trough_floor_rib_${fri}`, floorRibGeo, matInner);
    fRib.position.set(0, L.floorY + 0.016 * S, fz);
    animGroup.add(fRib);
  }
  floorRibGeo.dispose();

  const drainX = -L.innerW * 0.36;
  const drainStrainerGeo = makeLatheProfile(
    [[0, 0], [0.042 * S, 0], [0.046 * S, 0.008 * S], [0.036 * S, 0.014 * S], [0, 0.014 * S]],
    14
  );
  const drainStrainer = markNamedPart(makeMesh('trough_drain_strainer', drainStrainerGeo, matBrass));
  drainStrainer.position.set(drainX, L.floorY + 0.014 * S, 0);
  animGroup.add(drainStrainer);
  drainStrainerGeo.dispose();

  // Exterior brass drain plug on lower left-front wall
  const plugBossGeo = makeLatheProfile(
    [[0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.032 * S], [0.024 * S, 0.046 * S], [0, 0.046 * S]],
    10
  );
  const plugBoss = markNamedPart(makeMesh('trough_drain_plug', plugBossGeo, matBrass));
  plugBoss.rotation.x = Math.PI * 0.5;
  plugBoss.position.set(-L.bodyW * 0.38, L.baseY + 0.095 * S, L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(plugBoss);
  plugBossGeo.dispose();

  const plugCap = makeMesh('trough_drain_hex', boltGeo, matIron);
  plugCap.rotation.x = Math.PI * 0.5;
  plugCap.position.set(-L.bodyW * 0.38, L.baseY + 0.095 * S, L.bodyD * 0.5 + 0.040 * S);
  animGroup.add(plugCap);
  boltGeo.dispose();

  // 6. Side forged iron carry handles
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.056 * S, 0.16 * S, 0.006 * S, 1, 2.6));
  const handleLoopGeo = new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 14, Math.PI);
  for (const sx of [-1, 1]) {
    const hY = L.baseY + L.bodyH * 0.50;
    const hMount = makeMesh(`trough_handle_plate_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matIron);
    hMount.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), hY, 0);
    animGroup.add(hMount);

    const hLoop = makeMesh(`trough_handle_bar_${sx > 0 ? 'l' : 'r'}`, handleLoopGeo, matIron);
    hLoop.rotation.set(0, Math.PI * 0.5, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
    hLoop.rotation.x = Math.PI * 0.5;
    hLoop.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), hY - 0.006 * S, 0);
    animGroup.add(hLoop);
  }
  handleMountGeo.dispose();
  handleLoopGeo.dispose();

  // 7. 512px Stamped Ranch Manufacturer Badge Decal on unobstructed +Z front center
  const matBadgeDecal = makeCanvasDecal('mat_trough_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3138';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STOCK-PRO', w * 0.5, h * 0.40, w - 84);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('HEAVY GALV. 220L', w * 0.5, h * 0.72, w - 84);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.24 });

  mountSurfaceDecal('trough_front_badge', basinMesh, matBadgeDecal, [0.38 * S, 0.17 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 8. Water fill volume, concentric ripple rings & floating brass ballcock
  if (L.waterLevel > 0.02) {
    const waterY = L.floorY + 0.03 * S + (L.cavityD - 0.08 * S) * L.waterLevel;
    const waterW = L.innerW - 0.018 * S;
    const waterD = L.innerD - 0.018 * S;

    const waterDeepGeo = makeRoundedBox(waterW - 0.006 * S, 0.018 * S, waterD - 0.006 * S, 0.006 * S, 1, 2.5);
    const waterDeepMesh = makeMesh('trough_water_sublayer', waterDeepGeo, matWaterDeep, false);
    waterDeepMesh.position.set(0, waterY - 0.016 * S, 0);
    animGroup.add(waterDeepMesh);
    waterDeepGeo.dispose();

    const waterTopGeo = makeRoundedBox(waterW, 0.010 * S, waterD, 0.004 * S, 1, 2.5);
    const waterTopMesh = markNamedPart(makeMesh('trough_water_surface', waterTopGeo, matWater, false));
    waterTopMesh.position.set(0, waterY, 0);
    animGroup.add(waterTopMesh);
    waterTopGeo.dispose();

    const rippleX = L.hasFloatValveKit ? L.innerW * 0.24 : 0;
    for (const [rpi, rpRad] of [[1, 0.085 * S], [2, 0.145 * S]]) {
      const rpGeo = new THREE.TorusGeometry(rpRad, 0.0045 * S, 6, 20);
      const rp = makeMesh(`trough_water_ripple_${rpi}`, rpGeo, matRim, false);
      rp.rotation.x = Math.PI * 0.5;
      rp.scale.set(1.0, 1.0, 0.35);
      rp.position.set(rippleX, waterY + 0.005 * S, 0);
      animGroup.add(rp);
      rpGeo.dispose();
    }

    if (L.hasFloatValveKit) {
      const floatGeo = makeLatheProfile(
        [
          [0, -L.rFloat],
          [L.rFloat * 0.72, -L.rFloat * 0.70],
          [L.rFloat, 0],
          [L.rFloat * 0.72, L.rFloat * 0.70],
          [0, L.rFloat]
        ],
        14
      );
      const floatBall = markNamedPart(makeMesh('trough_brass_float', floatGeo, matBrass));
      floatBall.position.set(L.innerW * 0.26, waterY + L.rFloat * 0.12, 0);
      animGroup.add(floatBall);
      floatGeo.dispose();

      makeStrutBetween(
        'trough_float_arm',
        [L.innerW * 0.26, waterY + L.rFloat * 0.28, 0],
        [L.innerW * 0.44, L.rimY - 0.04 * S, 0],
        0.007 * S,
        matBrass,
        { parent: animGroup, embed: 0.012 * S }
      );
    }
  }

  // 9. Asymmetric right-end (+X) Float-Valve Guard Hood, Inlet Standpipe, Shutoff Handwheel & Dusk LED
  if (L.hasFloatValveKit) {
    const hoodW = 0.24 * S;
    const hoodH = 0.13 * S;
    const hoodD = L.bodyD * 0.76;
    const hoodPts = [
      [-hoodW * 0.5, 0],
      [hoodW * 0.5, 0],
      [hoodW * 0.5, hoodH],
      [-hoodW * 0.18, hoodH],
      [-hoodW * 0.5, hoodH * 0.48]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, hoodD, 0.012 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const hoodMesh = markNamedPart(makeMesh('trough_valve_hood', hoodGeo, matRim));
    hoodMesh.position.set(L.bodyW * 0.5 - hoodW * 0.46, L.rimY - 0.012 * S, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    // Vertical galvanized standpipe & floor flange on +X outside
    const pipeX = L.bodyW * 0.5 + 0.095 * S;
    const pipeTopY = L.rimY + 0.15 * S;

    const flangeGeo = makeLatheProfile(
      [[0, 0], [0.068 * S, 0], [0.068 * S, 0.018 * S], [0.040 * S, 0.028 * S], [0.040 * S, 0.048 * S], [0, 0.048 * S]],
      12
    );
    const flange = makeMesh('trough_pipe_flange', flangeGeo, matIron);
    flange.position.set(pipeX, 0, 0);
    animGroup.add(flange);
    flangeGeo.dispose();

    const pipeGeo = makeLatheProfile(
      [[0, 0], [L.rPipe, 0], [L.rPipe, pipeTopY], [0, pipeTopY]],
      12
    );
    const standpipe = markNamedPart(makeMesh('trough_inlet_standpipe', pipeGeo, matRim));
    standpipe.position.set(pipeX, 0.012 * S, 0);
    animGroup.add(standpipe);
    pipeGeo.dispose();

    // Pipe wall-clamp braces bridging standpipe to trough +X wall
    for (const [bi, by] of [[1, L.baseY + L.bodyH * 0.24], [2, L.baseY + L.bodyH * 0.78]]) {
      makeStrutBetween(
        `trough_pipe_brace_${bi}`,
        [L.bodyW * 0.5 - 0.015 * S, by, 0],
        [pipeX, by, 0],
        0.014 * S,
        matIron,
        { parent: animGroup, embed: 0.015 * S }
      );
    }

    // Brass valve body & curved filler spout into hood
    const valveBodyGeo = makeRoundedBox(0.068 * S, 0.072 * S, 0.068 * S, 0.014 * S, 1, 2.4);
    const valveBody = markNamedPart(makeMesh('trough_valve_body', valveBodyGeo, matBrass));
    valveBody.position.set(pipeX, pipeTopY, 0);
    animGroup.add(valveBody);
    valveBodyGeo.dispose();

    const spoutPts = [
      [pipeX, pipeTopY, 0],
      [L.bodyW * 0.5 + 0.03 * S, pipeTopY, 0],
      [L.bodyW * 0.5 - 0.04 * S, pipeTopY - 0.04 * S, 0],
      [L.bodyW * 0.5 - 0.08 * S, L.rimY + 0.02 * S, 0]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [L.rPipe * 0.92, L.rPipe * 0.86, L.rPipe * 0.80, L.rPipe * 0.76], 16, 10, {
      profile: 'round', capEnds: true
    });
    const spoutMesh = makeMesh('trough_filler_spout', spoutGeo, matBrass);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    // Stylized spoked shutoff handwheel on top of valve body
    const wheelY = pipeTopY + 0.068 * S;
    makeStrutBetween(
      'trough_valve_stem',
      [pipeX, pipeTopY + 0.02 * S, 0],
      [pipeX, wheelY, 0],
      0.011 * S,
      matBrass,
      { parent: animGroup, embed: 0.012 * S }
    );
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.011 * S, 8, 16);
    const wheelRim = markNamedPart(makeMesh('trough_valve_handwheel', wheelRimGeo, matAccent));
    wheelRim.rotation.x = Math.PI * 0.5;
    wheelRim.position.set(pipeX, wheelY, 0);
    animGroup.add(wheelRim);
    wheelRimGeo.dispose();

    for (let sp = 0; sp < 4; sp++) {
      const a = sp * (Math.PI * 0.5);
      makeStrutBetween(
        `trough_wheel_spoke_${sp + 1}`,
        [pipeX, wheelY, 0],
        [pipeX + Math.cos(a) * L.rWheel, wheelY, Math.sin(a) * L.rWheel],
        0.0065 * S,
        matAccent,
        { parent: animGroup, embed: 0.008 * S }
      );
    }

    // Compact solar dusk water-level indicator pod on valve hood
    const podX = L.bodyW * 0.5 - hoodW * 0.24;
    const podY = L.rimY + hoodH - 0.004 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.036 * S, 0.096 * S, 0.009 * S, 1, 2.5));
    const podMesh = makeMesh('trough_sensor_pod', podGeo, matIron);
    podMesh.position.set(podX, podY + 0.014 * S, hoodD * 0.24);
    animGroup.add(podMesh);
    podGeo.dispose();

    const ledGeo = makeLatheProfile(
      [[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.010 * S, 0.020 * S], [0, 0.022 * S]],
      12
    );
    const ledMesh = markNamedPart(makeMesh('trough_dusk_indicator', ledGeo, matLed, false));
    ledMesh.position.set(podX, podY + 0.028 * S, hoodD * 0.24);
    animGroup.add(ledMesh);
    ledGeo.dispose();
  }

  rivetGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('front_entry', animGroup, [0, 0, L.bodyD * 0.5 + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket(
    'pipe_inlet',
    animGroup,
    [L.hasFloatValveKit ? L.bodyW * 0.5 + 0.095 * S : L.bodyW * 0.5, 0.04 * S, 0],
    [0, Math.PI * 0.5, 0],
    { accepts: ['pipe_port'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_metal_stock_trough',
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