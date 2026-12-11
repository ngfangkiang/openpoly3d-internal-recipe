// Asset: christmas_wreath | Pack: holiday | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized Christmas wreath with layered pine boughs, glossy baubles,
// pinecones, holly berries, woven garland, optional velvet bow & jingle bells, and night fairy lights.

export const meta = {
  id: 'christmas_wreath',
  name: 'Festive Christmas Wreath',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'festive_decor', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'wreath', 'winter', 'festive', 'decor', 'wall'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear brass hanger anchor facing wall surface (-Z) for door or wall mounting',
    slot_1: 'Center aperture anchor for optional festive emblem, bell, or floating status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pine',
      options: ['classic_pine', 'frosted_winter', 'gilded_velvet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wreathRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.46,
      step: 0.02
    },
    ornamentCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 4,
      max: 12,
      step: 2
    },
    hasRibbonBow: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Pine Wreath',
      values: { colorway: 'classic_pine', accentColor: '', wreathRadius: 0.34, ornamentCount: 8, hasRibbonBow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Frosted Ring',
      values: { colorway: 'frosted_winter', accentColor: '', wreathRadius: 0.24, ornamentCount: 4, hasRibbonBow: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Gilded Velvet Wreath',
      values: { colorway: 'gilded_velvet', accentColor: '', wreathRadius: 0.44, ornamentCount: 12, hasRibbonBow: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Fairy-Lit Night Wreath',
      values: { colorway: 'classic_pine', accentColor: '#FF9E2C', wreathRadius: 0.36, ornamentCount: 10, hasRibbonBow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Aurora Ice Minimal Wreath',
      values: { colorway: 'frosted_winter', accentColor: '#00E5FF', wreathRadius: 0.30, ornamentCount: 6, hasRibbonBow: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holiday_gift_box',
    'festive_fireplace_stocking',
    'winter_pine_garland',
    'brass_holiday_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pine', 'frosted_winter', 'gilded_velvet'], 'classic_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wreathRadius = clamp(options.wreathRadius, 0.24, 0.46, 0.34);
  const ornamentCount = clampInt(options.ornamentCount, 4, 12, 8);
  const hasRibbonBow = options.hasRibbonBow !== undefined ? Boolean(options.hasRibbonBow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, wreathRadius, ornamentCount, hasRibbonBow, nightMode, scale: scaleVal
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
    classic_pine: {
      pine: '#265E38', pineLight: '#3B7D4C', holly: '#1F5230',
      wood: '#7A4E2B', pinecone: '#6B4223', ribbon: '#C93242',
      brass: '#D8A64A', ornA: '#D1303E', ornB: '#E5B44A',
      berry: '#D92638', bulb: '#FF9E2C'
    },
    frosted_winter: {
      pine: '#4A7368', pineLight: '#C8DCE4', holly: '#345E58',
      wood: '#7E6452', pinecone: '#6F5544', ribbon: '#2E62A8',
      brass: '#C4D0DC', ornA: '#4CA6E0', ornB: '#E6F1F8',
      berry: '#C43B52', bulb: '#8FD3F4'
    },
    gilded_velvet: {
      pine: '#1F4F35', pineLight: '#2E6A47', holly: '#173E29',
      wood: '#5E3A20', pinecone: '#5C371C', ribbon: '#8C1D35',
      brass: '#E2B44B', ornA: '#E8BC52', ornB: '#A8223C',
      berry: '#E03A4A', bulb: '#FFB648'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pine;
  const bulbHex = resolveHex(accentColor, pal.bulb);
  const ribbonHex = resolveHex(accentColor, pal.ribbon);

  const S = scaleVal;
  const rRing = wreathRadius * S;
  const rTube = clamp(wreathRadius * 0.28, 0.068, 0.12, 0.092) * S;
  const rBauble = rTube * 0.44;
  const rBulb = rTube * 0.16;
  const rBerry = rTube * 0.14;
  const rBell = rTube * 0.42;
  const backZ = -rTube * 0.56;
  const L = strictLayout({
    S, rRing, rTube, rBauble, rBulb, rBerry, rBell, backZ,
    ornamentCount, hasRibbonBow
  });

  const matPine = makeMat('mat_wreath_pine', 'primary_surface', {
    color: pal.pine, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matPineLight = makeMat('mat_wreath_pine_light', 'primary_surface', {
    color: pal.pineLight, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.45
  });
  const matHolly = makeMat('mat_wreath_holly', 'secondary_trim', {
    color: pal.holly, roughness: 0.44, metalness: 0.04
  });
  const matWood = makeMat('mat_wreath_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.65
  });
  const matPinecone = makeMat('mat_wreath_pinecone', 'wood_natural', {
    color: pal.pinecone, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'bark', normalScale: 0.7
  });
  const matRibbon = makeMat('mat_wreath_ribbon', 'cloth_accent', {
    color: ribbonHex, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.5
  });
  const matBrass = makeMat('mat_wreath_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matOrnA = makeMat('mat_wreath_orn_a', 'secondary_trim', {
    color: pal.ornA, roughness: 0.14, metalness: 0.36, hdrMetalness: 0.72
  });
  const matOrnB = makeMat('mat_wreath_orn_b', 'secondary_trim', {
    color: pal.ornB, roughness: 0.16, metalness: 0.42, hdrMetalness: 0.80
  });
  const matBerry = makeMat('mat_wreath_berry', 'secondary_trim', {
    color: pal.berry, roughness: 0.16, metalness: 0.08
  });
  const matBulb = makeMat('mat_wreath_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pine;
    const bHex = rHex(applied.accentColor, p.bulb);
    const rCol = rHex(applied.accentColor, p.ribbon);
    if (matByName.mat_wreath_pine) matByName.mat_wreath_pine.color.set(p.pine);
    if (matByName.mat_wreath_pine_light) matByName.mat_wreath_pine_light.color.set(p.pineLight);
    if (matByName.mat_wreath_holly) matByName.mat_wreath_holly.color.set(p.holly);
    if (matByName.mat_wreath_wood) matByName.mat_wreath_wood.color.set(p.wood);
    if (matByName.mat_wreath_pinecone) matByName.mat_wreath_pinecone.color.set(p.pinecone);
    if (matByName.mat_wreath_ribbon) matByName.mat_wreath_ribbon.color.set(rCol);
    if (matByName.mat_wreath_brass) matByName.mat_wreath_brass.color.set(p.brass);
    if (matByName.mat_wreath_orn_a) matByName.mat_wreath_orn_a.color.set(p.ornA);
    if (matByName.mat_wreath_orn_b) matByName.mat_wreath_orn_b.color.set(p.ornB);
    if (matByName.mat_wreath_berry) matByName.mat_wreath_berry.color.set(p.berry);
    if (matByName.mat_wreath_bulb) {
      matByName.mat_wreath_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_wreath_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_wreath_bulb, bHex, 1.45);
    }
  });

  // 1. Rear Woven Rattan Backing Ring & Brass Wall Hanger (Back-3/4 Polish)
  const backRingPts = [];
  const coreRingPts = [];
  const coreRingRadii = [];
  const ringSamples = lodSeg(24, 16);
  for (let i = 0; i < ringSamples; i++) {
    const a = (i / ringSamples) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    backRingPts.push([ca * L.rRing * 0.96, sa * L.rRing * 0.96, L.backZ]);
    coreRingPts.push([ca * L.rRing, sa * L.rRing, 0]);
    coreRingRadii.push(L.rTube * (0.86 + 0.14 * Math.sin(a * 6 + 0.5) + (rand() - 0.5) * 0.08));
  }

  const backRingGeo = makeTaperedTube(backRingPts, L.rTube * 0.42, {
    closed: true, tubularSeg: lodSeg(28, 18), radialSeg: 8
  });
  const backRingMesh = markNamedPart(makeMesh('wreath_rattan_backing', backRingGeo, matWood));
  animGroup.add(backRingMesh);
  backRingGeo.dispose();

  const hangerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.084 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const hangerPlate = markNamedPart(makeMesh('wreath_wall_bracket', hangerPlateGeo, matBrass));
  hangerPlate.position.set(0, L.rRing * 0.98, L.backZ - 0.012 * S);
  animGroup.add(hangerPlate);
  hangerPlateGeo.dispose();

  const hangerLoopGeo = new THREE.TorusGeometry(0.036 * S, 0.0085 * S, 8, 16);
  const hangerLoop = markNamedPart(makeMesh('wreath_top_hanger_loop', hangerLoopGeo, matBrass));
  hangerLoop.position.set(0, L.rRing + L.rTube * 0.85, L.backZ * 0.45);
  animGroup.add(hangerLoop);
  hangerLoopGeo.dispose();

  makeStrutBetween(
    'wreath_hanger_stem',
    [0, L.rRing * 0.92, L.backZ * 0.45],
    [0, L.rRing + L.rTube * 0.56, L.backZ * 0.45],
    0.010 * S,
    matBrass,
    { embed: 0.015 * S, parent: animGroup }
  );

  // 2. Primary Sculpted Evergreen Pine Ring + Overlapping Layered Bough Tufts
  const coreRingGeo = makeTaperedTube(coreRingPts, coreRingRadii, {
    closed: true, tubularSeg: lodSeg(32, 20), radialSeg: 10
  });
  const coreRingMesh = markNamedPart(makeMesh('wreath_foliage_core', coreRingGeo, matPine));
  animGroup.add(coreRingMesh);
  coreRingGeo.dispose();

  const boughCount = 16;
  const boughGeoA = makeSmoothBlob(L.rTube * 0.72, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.48, scaleY: 0.84, scaleZ: 0.88, seed: 11
  });
  const boughGeoB = makeSmoothBlob(L.rTube * 0.64, {
    wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.8, scaleX: 1.38, scaleY: 0.76, scaleZ: 0.82, seed: 29
  });
  for (let i = 0; i < boughCount; i++) {
    const a = (i / boughCount) * Math.PI * 2;
    const isOuter = i % 2 === 0;
    const radOff = isOuter ? L.rRing + L.rTube * 0.30 : L.rRing - L.rTube * 0.18;
    const zOff = isOuter ? L.rTube * 0.16 : L.rTube * 0.36;
    const tuft = makeMesh(
      `wreath_bough_${i + 1}`,
      isOuter ? boughGeoA : boughGeoB,
      i % 3 === 0 ? matPineLight : matPine
    );
    tuft.position.set(Math.cos(a) * radOff, Math.sin(a) * radOff, zOff);
    tuft.rotation.set(
      (rand() - 0.5) * 0.14,
      (rand() - 0.5) * 0.14,
      a + Math.PI * 0.5 + (isOuter ? 0.22 : -0.18)
    );
    animGroup.add(tuft);
  }
  boughGeoA.dispose();
  boughGeoB.dispose();

  // 3. Helical Woven Brass Garland Cord Spiraling Around the Wreath
  const garlandPts = [];
  const garlandSamples = lodSeg(48, 32);
  const garlandTurns = 6;
  for (let i = 0; i < garlandSamples; i++) {
    const t = i / garlandSamples;
    const theta = t * Math.PI * 2;
    const phi = t * garlandTurns * Math.PI * 2;
    const rLocal = L.rTube * 0.96;
    const rr = L.rRing + Math.cos(phi) * rLocal;
    const zz = Math.sin(phi) * rLocal * 0.88 + L.rTube * 0.12;
    garlandPts.push([Math.cos(theta) * rr, Math.sin(theta) * rr, zz]);
  }
  const garlandGeo = makeTaperedTube(garlandPts, 0.011 * S, {
    closed: true, profile: 'strap', aspect: 0.45, tubularSeg: lodSeg(48, 32), radialSeg: 6
  });
  const garlandMesh = markNamedPart(makeMesh('wreath_gold_garland', garlandGeo, matBrass));
  animGroup.add(garlandMesh);
  garlandGeo.dispose();

  // 4. Tertiary Festive Ornaments: Glossy Baubles, Pinecones, Holly Sprays & Fairy Lights
  const baubleGeo = new THREE.SphereGeometry(L.rBauble, lodSeg(12, 8), lodSeg(10, 6));
  const capGeo = makeLatheProfile([
    [0, 0], [L.rBauble * 0.34, 0], [L.rBauble * 0.36, L.rBauble * 0.24],
    [L.rBauble * 0.22, L.rBauble * 0.36], [0, L.rBauble * 0.38]
  ], 10);
  const pineconeGeo = makeLatheProfile([
    [0, 0], [L.rTube * 0.24, L.rTube * 0.10], [L.rTube * 0.36, L.rTube * 0.32],
    [L.rTube * 0.32, L.rTube * 0.56], [L.rTube * 0.20, L.rTube * 0.78], [0, L.rTube * 0.92]
  ], 10);
  const hollyLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.032 * S], [0.026 * S, 0.052 * S],
    [0, 0.078 * S], [-0.026 * S, 0.052 * S], [-0.014 * S, 0.032 * S], [-0.022 * S, 0.014 * S]
  ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const berryGeo = new THREE.SphereGeometry(L.rBerry, 8, 6);
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
  const bulbBaseGeo = new THREE.CylinderGeometry(L.rBulb * 0.65, L.rBulb * 0.78, L.rBulb * 0.95, 8);

  const bowClearSpan = L.hasRibbonBow ? 0.58 : 0.0;
  const startAngle = -Math.PI * 0.5 + bowClearSpan * 0.5;
  const usableArc = Math.PI * 2 - bowClearSpan;

  for (let i = 0; i < L.ornamentCount; i++) {
    const u = L.hasRibbonBow
      ? (i + 0.5) / L.ornamentCount
      : i / L.ornamentCount;
    const a = startAngle + u * usableArc;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const radBias = (i % 2 === 0 ? 0.18 : -0.14) * L.rTube;
    const bx = ca * (L.rRing + radBias);
    const by = sa * (L.rRing + radBias);
    const bz = L.rTube * 0.78;

    const bauble = makeMesh(`wreath_bauble_${i + 1}`, baubleGeo, i % 2 === 0 ? matOrnA : matOrnB);
    bauble.position.set(bx, by, bz);
    animGroup.add(bauble);

    const cap = makeMesh(`wreath_bauble_cap_${i + 1}`, capGeo, matBrass);
    cap.position.set(bx, by + L.rBauble * 0.82, bz);
    cap.rotation.z = (rand() - 0.5) * 0.18;
    animGroup.add(cap);

    // Fairy light bulb offset slightly along the ring
    const la = a + (usableArc / L.ornamentCount) * 0.42;
    const lx = Math.cos(la) * (L.rRing + (i % 2 === 0 ? -0.22 : 0.24) * L.rTube);
    const ly = Math.sin(la) * (L.rRing + (i % 2 === 0 ? -0.22 : 0.24) * L.rTube);
    const lz = L.rTube * 0.88;

    const bulbSocket = makeMesh(`wreath_bulb_socket_${i + 1}`, bulbBaseGeo, matBrass);
    bulbSocket.position.set(lx, ly, lz - L.rBulb * 0.85);
    bulbSocket.rotation.x = Math.PI * 0.5;
    animGroup.add(bulbSocket);

    const bulb = makeMesh(`wreath_fairy_bulb_${i + 1}`, bulbGeo, matBulb, false);
    bulb.position.set(lx, ly, lz);
    animGroup.add(bulb);

    // Alternating pinecones and holly berry clusters
    if (i % 2 === 0) {
      const pa = a + (usableArc / L.ornamentCount) * 0.55;
      const pc = makeMesh(`wreath_pinecone_${Math.floor(i / 2) + 1}`, pineconeGeo, matPinecone);
      pc.position.set(
        Math.cos(pa) * (L.rRing + L.rTube * 0.12),
        Math.sin(pa) * (L.rRing + L.rTube * 0.12),
        L.rTube * 0.62
      );
      pc.rotation.set(0.75, 0, pa - Math.PI * 0.5 + 0.35);
      animGroup.add(pc);
    } else {
      const ha = a + (usableArc / L.ornamentCount) * 0.52;
      const hx = Math.cos(ha) * (L.rRing - L.rTube * 0.05);
      const hy = Math.sin(ha) * (L.rRing - L.rTube * 0.05);
      const hz = L.rTube * 0.72;

      for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`wreath_holly_leaf_${i}_${sgn > 0 ? 'l' : 'r'}`, hollyLeafGeo, matHolly);
        leaf.position.set(hx, hy, hz - 0.008 * S);
        leaf.rotation.set(-0.22, sgn * 0.18, ha + sgn * 0.62);
        animGroup.add(leaf);
      }
      for (const [bi, ox, oy] of [[1, 0, 0.011], [2, -0.011, -0.008], [3, 0.011, -0.008]]) {
        const berry = makeMesh(`wreath_berry_${i}_${bi}`, berryGeo, matBerry);
        berry.position.set(hx + ox * S, hy + oy * S, hz + L.rBerry * 0.55);
        animGroup.add(berry);
      }
    }
  }
  baubleGeo.dispose();
  capGeo.dispose();
  pineconeGeo.dispose();
  hollyLeafGeo.dispose();
  berryGeo.dispose();
  bulbGeo.dispose();
  bulbBaseGeo.dispose();

  // 5. Optional Sculpted Velvet Bow, Draping Tails, Star Medallion & Twin Jingle Bells
  if (L.hasRibbonBow) {
    const bowY = -L.rRing * 0.96;
    const bowZ = L.rTube * 0.96;

    const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.048 * S, 0.016 * S, 2, 2.35));
    const knotMesh = markNamedPart(makeMesh('wreath_bow_knot', knotGeo, matRibbon));
    knotMesh.position.set(0, bowY, bowZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    for (const sgn of [-1, 1]) {
      const loopPts = [
        [sgn * 0.012 * S, bowY, bowZ],
        [sgn * 0.088 * S, bowY + 0.054 * S, bowZ + 0.022 * S],
        [sgn * 0.155 * S, bowY + 0.024 * S, bowZ + 0.008 * S],
        [sgn * 0.145 * S, bowY - 0.036 * S, bowZ - 0.006 * S],
        [sgn * 0.072 * S, bowY - 0.038 * S, bowZ + 0.008 * S],
        [sgn * 0.012 * S, bowY - 0.006 * S, bowZ]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.024 * S, 0.036 * S, 0.044 * S, 0.040 * S, 0.030 * S, 0.022 * S], {
        closed: false, profile: 'ribbon', aspect: 0.34, normalHint: [0, 0, 1], tubularSeg: 18, radialSeg: 8
      });
      const loopMesh = markNamedPart(makeMesh(`wreath_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon));
      animGroup.add(loopMesh);
      loopGeo.dispose();

      const tailGeo = makeSubdividedSheet(0.064 * S, 0.21 * S, 0.009 * S, {
        segX: 4, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.18,
        curveZ: 0.026 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
      });
      const tailMesh = markNamedPart(makeMesh(`wreath_bow_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matRibbon));
      tailMesh.position.set(sgn * 0.022 * S, bowY - 0.012 * S, bowZ - 0.008 * S);
      tailMesh.rotation.set(0.06, sgn * 0.14, sgn * 0.26);
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }

    // Circular Brass Star Medallion on Bow Knot (Decal Hygiene: clipCircle + shape: 'circle')
    const medGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.030 * S, 0.005 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const medMesh = markNamedPart(makeMesh('wreath_bow_medallion', medGeo, matBrass));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(0, bowY, bowZ + 0.022 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    const matStarDecal = makeCanvasDecal('mat_wreath_star_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#5E1A22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C96B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFE394';
      ctx2d.beginPath();
      const spikes = 8;
      for (let k = 0; k < spikes * 2; k++) {
        const rr = k % 2 === 0 ? w * 0.34 : w * 0.13;
        const ang = (k / (spikes * 2)) * Math.PI * 2 - Math.PI * 0.5;
        const px = w * 0.5 + Math.cos(ang) * rr;
        const py = h * 0.5 + Math.sin(ang) * rr;
        if (k === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    mountSurfaceDecal('wreath_medallion_star', medMesh, matStarDecal, [0.048 * S, 0.048 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Twin Hanging Brass Bells Nested in the Top Inner Rim
    const bellGeo = makeLatheProfile([
      [0, 0], [L.rBell * 0.32, 0], [L.rBell * 0.48, -L.rBell * 0.55],
      [L.rBell * 0.72, -L.rBell * 1.12], [L.rBell * 0.88, -L.rBell * 1.38],
      [L.rBell * 0.74, -L.rBell * 1.42], [L.rBell * 0.56, -L.rBell * 1.16],
      [0, -L.rBell * 1.05]
    ], 12);
    const clapperGeo = new THREE.SphereGeometry(L.rBell * 0.24, 8, 6);
    const bellAnchorY = L.rRing - L.rTube * 0.52;
    for (const sgn of [-1, 1]) {
      const bTop = [sgn * 0.022 * S, bellAnchorY + 0.025 * S, L.rTube * 0.22];
      const bMount = [sgn * 0.048 * S, bellAnchorY - 0.032 * S, L.rTube * 0.28];
      makeStrutBetween(`wreath_bell_cord_${sgn > 0 ? 'l' : 'r'}`, bTop, bMount, 0.007 * S, matBrass, {
        embed: 0.012 * S, parent: animGroup
      });

      const bell = markNamedPart(makeMesh(`wreath_bell_${sgn > 0 ? 'l' : 'r'}`, bellGeo, matBrass));
      bell.position.set(bMount[0], bMount[1], bMount[2]);
      bell.rotation.z = sgn * 0.24;
      animGroup.add(bell);

      const clapper = makeMesh(`wreath_bell_clapper_${sgn > 0 ? 'l' : 'r'}`, clapperGeo, matBrass);
      clapper.position.set(
        bMount[0] + Math.sin(sgn * 0.24) * L.rBell * 1.25,
        bMount[1] - Math.cos(sgn * 0.24) * L.rBell * 1.25,
        bMount[2]
      );
      animGroup.add(clapper);
    }
    bellGeo.dispose();
    clapperGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, L.rRing * 0.98, L.backZ - 0.022 * S], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('slot_1', animGroup, [0, 0, L.rTube * 0.15], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_wreath_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}