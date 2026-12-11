// Asset: enamel_camp_cup | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Speckled enamel camp mug with rolled steel rim, welded D-handle, heritage emblem, optional hot coffee + spoon, and cedar coaster + carabiner.

export const meta = {
  id: 'enamel_camp_cup',
  name: 'Enamel Camp Cup',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.18,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'camp_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'enamel', 'mug', 'cup', 'coffee', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cup cavity for beverage fills, utensils, or steam VFX',
    top_stack: 'Top rim center for stacking a camp lid or nested mug',
    handle_clip: 'Outer handle loop anchor for carabiner or pack strap attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_speckle',
      options: ['cobalt_speckle', 'forest_pine', 'campfire_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.28,
      step: 0.02
    },
    hasCoffeeAndSpoon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoasterAndCarabiner: {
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
      label: 'Cobalt Trail Mug',
      values: { colorway: 'cobalt_speckle', accentColor: '', cupHeight: 0.22, hasCoffeeAndSpoon: true, hasCoasterAndCarabiner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pine Mug',
      values: { colorway: 'forest_pine', accentColor: '', cupHeight: 0.16, hasCoffeeAndSpoon: false, hasCoasterAndCarabiner: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Campfire Coffee Mug',
      values: { colorway: 'campfire_red', accentColor: '', cupHeight: 0.28, hasCoffeeAndSpoon: true, hasCoasterAndCarabiner: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Ember-Lit Night Camp Mug',
      values: { colorway: 'cobalt_speckle', accentColor: '#FF9E2C', cupHeight: 0.22, hasCoffeeAndSpoon: true, hasCoasterAndCarabiner: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Empty Trail Mug',
      values: { colorway: 'campfire_red', accentColor: '#D4A24C', cupHeight: 0.26, hasCoffeeAndSpoon: false, hasCoasterAndCarabiner: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_tin_kettle',
    'camp_brass_lantern',
    'wooden_camp_stool',
    'trail_backpack_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_speckle', 'forest_pine', 'campfire_red'], 'cobalt_speckle');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupHeight = clamp(options.cupHeight, 0.16, 0.28, 0.22);
  const hasCoffeeAndSpoon = options.hasCoffeeAndSpoon !== undefined ? Boolean(options.hasCoffeeAndSpoon) : true;
  const hasCoasterAndCarabiner = options.hasCoasterAndCarabiner !== undefined ? Boolean(options.hasCoasterAndCarabiner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupHeight, hasCoffeeAndSpoon, hasCoasterAndCarabiner, nightMode, scale: scaleVal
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
    cobalt_speckle: { enamel: '#26538D', trim: '#FFF5E1', carabiner: '#D95338', ember: '#FF9E2C', badgeBg: '#1C3961' },
    forest_pine:    { enamel: '#2E6B47', trim: '#F6EBD4', carabiner: '#D4A24C', ember: '#FF9E2C', badgeBg: '#1F4A31' },
    campfire_red:   { enamel: '#B8363B', trim: '#FFF3DC', carabiner: '#3A7CA5', ember: '#FFAE38', badgeBg: '#7A2226' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_speckle;
  const carabinerHex = resolveHex(accentColor, pal.carabiner);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const coasterH = hasCoasterAndCarabiner ? 0.028 * S : 0;
  const cupBaseY = hasCoasterAndCarabiner ? coasterH - 0.004 * S : 0;
  const cupH = cupHeight * S;
  const rBot = 0.092 * S;
  const rMid = 0.100 * S;
  const rTop = 0.103 * S;
  const rInner = 0.091 * S;
  const rRimTube = 0.0095 * S;
  const innerFloorY = 0.020 * S;
  const coffeeY = cupBaseY + cupH * 0.76;
  const handleTopY = cupBaseY + cupH * 0.78;
  const handleBotY = cupBaseY + cupH * 0.24;
  const handleReachX = 0.072 * S;
  const rCoaster = 0.132 * S;
  const rBark = 0.142 * S;

  const L = strictLayout({
    S, coasterH, cupBaseY, cupH, rBot, rMid, rTop, rInner, rRimTube,
    innerFloorY, coffeeY, handleTopY, handleBotY, handleReachX, rCoaster, rBark
  });

  const matEnamel = makeMat('mat_cup_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.36,
    metalness: 0.08,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18,
    hdrClearcoat: 0.75,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_cup_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.24
  });
  const matSteel = makeMat('mat_cup_steel', 'metal_hardware', {
    color: '#B8C4D0',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cup_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_cup_iron', 'metal_hardware', {
    color: '#343B44',
    roughness: 0.54,
    metalness: 0.48,
    hdrMetalness: 0.78
  });
  const matCarabiner = makeMat('mat_cup_carabiner', 'metal_hardware', {
    color: carabinerHex,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_coaster_wood', 'wood_natural', {
    color: '#A67547',
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBark = makeMat('mat_coaster_bark', 'wood_natural', {
    color: '#5C3C24',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matCoffee = makeMat('mat_cup_coffee', 'secondary_trim', {
    color: '#3A1F12',
    roughness: 0.12,
    metalness: 0.06,
    clearcoat: 0.75,
    clearcoatRoughness: 0.10
  });
  const matCrema = makeMat('mat_cup_crema', 'cloth_accent', {
    color: '#C78E54',
    roughness: 0.62,
    metalness: 0.02
  });
  const matMarshmallow = makeMat('mat_cup_marshmallow', 'cloth_accent', {
    color: '#FBF0DC',
    roughness: 0.78,
    metalness: 0.0
  });
  const matEmber = makeMat('mat_cup_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_speckle;
    const cHex = rHex(applied.accentColor, p.carabiner);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_cup_enamel) matByName.mat_cup_enamel.color.set(p.enamel);
    if (matByName.mat_cup_trim) matByName.mat_cup_trim.color.set(p.trim);
    if (matByName.mat_cup_carabiner) matByName.mat_cup_carabiner.color.set(cHex);
    if (matByName.mat_cup_ember) {
      matByName.mat_cup_ember.color.set(eHex);
      setDayEmissive(matByName.mat_cup_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_cup_ember, eHex, 1.40);
    }
  });

  const radialSeg = lodSeg(26, 16);

  const cupProfile = [
    [0, 0.004 * S],
    [L.rBot * 0.72, 0.004 * S],
    [L.rBot * 0.86, 0.0],
    [L.rBot * 0.96, 0.0],
    [L.rBot, 0.010 * S],
    [L.rMid * 0.985, L.cupH * 0.18],
    [L.rMid, L.cupH * 0.50],
    [L.rTop * 0.995, L.cupH * 0.86],
    [L.rTop, L.cupH - 0.006 * S],
    [L.rTop + 0.004 * S, L.cupH],
    [L.rInner + 0.004 * S, L.cupH + 0.002 * S],
    [L.rInner, L.cupH - 0.008 * S],
    [L.rInner * 0.985, L.cupH * 0.50],
    [L.rInner * 0.94, L.innerFloorY + 0.010 * S],
    [L.rInner * 0.84, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const cupGeo = makeLatheProfile(cupProfile, radialSeg, null, 38);
  const cupBody = markNamedPart(makeMesh('cup_outer_body', cupGeo, matEnamel));
  cupBody.position.set(0, L.cupBaseY, 0);
  animGroup.add(cupBody);
  cupGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rTop - 0.001 * S, L.rRimTube, lodSeg(10, 8), radialSeg);
  const rimMesh = markNamedPart(makeMesh('cup_rolled_rim', rimGeo, matSteel));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, L.cupBaseY + L.cupH, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const footRingGeo = new THREE.TorusGeometry(L.rBot * 0.91, 0.0055 * S, 8, radialSeg);
  const footRing = markNamedPart(makeMesh('cup_bottom_ring', footRingGeo, matIron));
  footRing.rotation.x = Math.PI * 0.5;
  footRing.position.set(0, L.cupBaseY + 0.0045 * S, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const upperBandGeo = new THREE.TorusGeometry(L.rTop - 0.001 * S, 0.0032 * S, 8, radialSeg);
  const upperBand = makeMesh('cup_enamel_band_upper', upperBandGeo, matTrim);
  upperBand.rotation.x = Math.PI * 0.5;
  upperBand.position.set(0, L.cupBaseY + L.cupH * 0.85, 0);
  animGroup.add(upperBand);
  upperBandGeo.dispose();

  const lowerBandGeo = new THREE.TorusGeometry(L.rMid - 0.0005 * S, 0.0032 * S, 8, radialSeg);
  const lowerBand = makeMesh('cup_enamel_band_lower', lowerBandGeo, matTrim);
  lowerBand.rotation.x = Math.PI * 0.5;
  lowerBand.position.set(0, L.cupBaseY + L.cupH * 0.17, 0);
  animGroup.add(lowerBand);
  lowerBandGeo.dispose();

  const innerLineGeo = new THREE.TorusGeometry(L.rInner - 0.002 * S, 0.0024 * S, 6, radialSeg);
  const innerLine = makeMesh('cup_inner_fill_line', innerLineGeo, matSteel);
  innerLine.rotation.x = Math.PI * 0.5;
  innerLine.position.set(0, L.cupBaseY + L.cupH * 0.72, 0);
  animGroup.add(innerLine);
  innerLineGeo.dispose();

  const handlePts = [
    [L.rTop - 0.012 * S, L.handleTopY, 0],
    [L.rTop + L.handleReachX * 0.58, L.handleTopY + 0.006 * S, 0],
    [L.rTop + L.handleReachX, L.cupBaseY + L.cupH * 0.60, 0],
    [L.rTop + L.handleReachX * 0.96, L.cupBaseY + L.cupH * 0.40, 0],
    [L.rMid + L.handleReachX * 0.52, L.handleBotY - 0.004 * S, 0],
    [L.rMid - 0.012 * S, L.handleBotY, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0125 * S, lodSeg(22, 14), lodSeg(10, 8), {
    profile: 'strap',
    aspect: 0.48,
    normalHint: [0, 0, 1]
  });
  const handleMesh = markNamedPart(makeMesh('cup_handle_loop', handleGeo, matEnamel));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const weldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.032 * S, 0.004 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [tag, wy, rx] of [['top', L.handleTopY, L.rTop], ['bot', L.handleBotY, L.rMid]]) {
    const weld = makeMesh(`cup_handle_weld_${tag}`, weldGeo, matSteel);
    weld.position.set(rx - 0.001 * S, wy, 0);
    animGroup.add(weld);

    const rivet = makeMesh(`cup_handle_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(rx + 0.007 * S, wy, 0);
    animGroup.add(rivet);
  }
  weldGeo.dispose();

  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const backPlaque = markNamedPart(makeMesh('cup_back_plaque', backPlaqueGeo, matBrass));
  backPlaque.position.set(0, L.cupBaseY + L.cupH * 0.50, -(L.rMid - 0.002 * S));
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const br = makeMesh(`cup_back_rivet_${side}`, rivetGeo, matSteel);
    br.position.set(sx * 0.020 * S, L.cupBaseY + L.cupH * 0.50, -(L.rMid + 0.005 * S));
    animGroup.add(br);
  }
  rivetGeo.dispose();

  const chipGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.3, scaleY: 0.85, scaleZ: 0.35, seed: 11 });
  const chip1 = makeMesh('cup_enamel_chip_1', chipGeo, matIron);
  chip1.position.set(-L.rMid * 0.72, L.cupBaseY + L.cupH * 0.28, L.rMid * 0.68);
  chip1.rotation.y = -Math.PI * 0.25;
  animGroup.add(chip1);

  const chip2 = makeMesh('cup_enamel_chip_2', chipGeo, matIron);
  chip2.position.set(-L.rMid * 0.84, L.cupBaseY + L.cupH * 0.66, -L.rMid * 0.52);
  chip2.rotation.y = -Math.PI * 0.68;
  animGroup.add(chip2);
  chipGeo.dispose();

  const emberBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const emberBezel = makeMesh('cup_ember_bezel', emberBezelGeo, matBrass);
  emberBezel.position.set(0, L.cupBaseY + L.cupH * 0.25, L.rMid - 0.001 * S);
  animGroup.add(emberBezel);
  emberBezelGeo.dispose();

  const emberGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const emberGem = markNamedPart(makeMesh('cup_ember_indicator', emberGemGeo, matEmber, false));
  emberGem.position.set(0, L.cupBaseY + L.cupH * 0.25, L.rMid + 0.006 * S);
  animGroup.add(emberGem);
  emberGemGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_cup_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF5E1';
    ctx2d.lineWidth = w * 0.036;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - r * 0.34, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.beginPath();
    ctx2d.moveTo(cx - r * 0.58, cy + r * 0.20);
    ctx2d.lineTo(cx - r * 0.16, cy - r * 0.26);
    ctx2d.lineTo(cx + r * 0.12, cy + r * 0.06);
    ctx2d.lineTo(cx + r * 0.32, cy - r * 0.14);
    ctx2d.lineTo(cx + r * 0.58, cy + r * 0.20);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = `bold ${Math.round(w * 0.125)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TRAIL CAMP', cx, cy + r * 0.44, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.08 });

  const emblemSize = Math.min(L.cupH * 0.44, L.rMid * 0.96);
  mountSurfaceDecal('cup_front_emblem', cupBody, matEmblemDecal, [emblemSize, emblemSize], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, L.cupH * 0.06],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasCoffeeAndSpoon) {
    const coffeeGeo = makeLatheProfile([
      [0, 0.003 * S],
      [L.rInner * 0.85, 0.002 * S],
      [L.rInner * 0.985, 0.005 * S],
      [L.rInner * 0.985, -0.010 * S],
      [0, -0.010 * S]
    ], radialSeg, null, 40);
    const coffeeMesh = markNamedPart(makeMesh('cup_coffee_surface', coffeeGeo, matCoffee));
    coffeeMesh.position.set(0, L.coffeeY, 0);
    animGroup.add(coffeeMesh);
    coffeeGeo.dispose();

    const cremaGeo = new THREE.TorusGeometry(L.rInner * 0.84, 0.008 * S, 8, radialSeg);
    cremaGeo.scale(1, 1, 0.35);
    const cremaMesh = makeMesh('cup_coffee_crema_ring', cremaGeo, matCrema);
    cremaMesh.rotation.x = Math.PI * 0.5;
    cremaMesh.position.set(0, L.coffeeY + 0.003 * S, 0);
    animGroup.add(cremaMesh);
    cremaGeo.dispose();

    const mallowGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.009 * S, 2, 2.2);
    const mallowSpecs = [
      [1, -0.022 * S, 0.016 * S, 0.22],
      [2, 0.024 * S, -0.012 * S, -0.35],
      [3, -0.004 * S, -0.030 * S, 0.48]
    ];
    for (const [idx, mx, mz, ry] of mallowSpecs) {
      const mallow = makeMesh(`cup_marshmallow_${idx}`, mallowGeo, matMarshmallow);
      mallow.position.set(mx, L.coffeeY + 0.005 * S, mz);
      mallow.rotation.set((rand() - 0.5) * 0.14, ry, (rand() - 0.5) * 0.14);
      animGroup.add(mallow);
    }
    mallowGeo.dispose();

    const spoonStemPts = [
      [0.018 * S, L.cupBaseY + L.innerFloorY + 0.016 * S, -0.014 * S],
      [-0.022 * S, L.coffeeY, 0.012 * S],
      [-L.rInner * 0.88, L.cupBaseY + L.cupH + 0.004 * S, 0.036 * S],
      [-L.rTop * 1.18, L.cupBaseY + L.cupH + 0.046 * S, 0.048 * S]
    ];
    const spoonStemGeo = makeTaperedTube(spoonStemPts, [0.0055 * S, 0.0048 * S, 0.0060 * S, 0.0072 * S], 16, 8, {
      profile: 'strap',
      aspect: 0.42,
      normalHint: [0, 0, 1]
    });
    const spoonStem = markNamedPart(makeMesh('cup_spoon_handle', spoonStemGeo, matSteel));
    animGroup.add(spoonStem);
    spoonStemGeo.dispose();

    const spoonBowlGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.25, scaleY: 0.38, scaleZ: 0.92, seed: 3 });
    const spoonBowl = makeMesh('cup_spoon_bowl', spoonBowlGeo, matSteel);
    spoonBowl.position.set(0.020 * S, L.cupBaseY + L.innerFloorY + 0.016 * S, -0.015 * S);
    spoonBowl.rotation.set(0.25, 0.4, 0.72);
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    const hookPts = [
      [-L.rTop * 1.16, L.cupBaseY + L.cupH + 0.044 * S, 0.047 * S],
      [-L.rTop * 1.26, L.cupBaseY + L.cupH + 0.056 * S, 0.052 * S],
      [-L.rTop * 1.32, L.cupBaseY + L.cupH + 0.044 * S, 0.055 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0048 * S, 10, 6);
    const spoonHook = makeMesh('cup_spoon_hook', hookGeo, matSteel);
    animGroup.add(spoonHook);
    hookGeo.dispose();
  }

  if (hasCoasterAndCarabiner) {
    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.96, 0],
      [L.rCoaster, 0.004 * S],
      [L.rCoaster, L.coasterH - 0.004 * S],
      [L.rCoaster * 0.95, L.coasterH],
      [0, L.coasterH]
    ], radialSeg, null, 35);
    const coasterMesh = markNamedPart(makeMesh('coaster_wood_slice', coasterGeo, matWood));
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const barkGeo = makeFaceted(makeLatheProfile([
      [L.rCoaster - 0.004 * S, 0.001 * S],
      [L.rBark, 0.003 * S],
      [L.rBark * 1.01, L.coasterH * 0.50],
      [L.rBark * 0.99, L.coasterH - 0.003 * S],
      [L.rCoaster - 0.004 * S, L.coasterH - 0.001 * S]
    ], lodSeg(18, 12), null, 60));
    const barkMesh = makeMesh('coaster_bark_rim', barkGeo, matBark);
    animGroup.add(barkMesh);
    barkGeo.dispose();

    const matGrainDecal = makeCanvasDecal('mat_coaster_grain_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#B07D4F';
      ctx2d.fillRect(0, 0, w, h);
      for (let i = 1; i <= 7; i++) {
        ctx2d.strokeStyle = i % 2 === 0 ? '#7D532F' : '#8F623A';
        ctx2d.lineWidth = w * 0.012;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, (w * 0.44 * i) / 7, 0, Math.PI * 2);
        ctx2d.stroke();
      }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('coaster_grain_decal', coasterMesh, matGrainDecal, [L.rCoaster * 1.82, L.rCoaster * 1.82], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const coasterInlay = makeMesh('coaster_brass_inlay', inlayGeo, matBrass);
    coasterInlay.position.set(0, L.coasterH * 0.52, L.rBark - 0.001 * S);
    animGroup.add(coasterInlay);
    inlayGeo.dispose();

    const cX = L.rTop + L.handleReachX + 0.004 * S;
    const cY = L.cupBaseY + L.cupH * 0.50;
    const cPts = [
      [cX + 0.002 * S, cY + 0.032 * S, 0.012 * S],
      [cX - 0.012 * S, cY + 0.022 * S, 0.024 * S],
      [cX - 0.014 * S, cY - 0.022 * S, 0.024 * S],
      [cX + 0.006 * S, cY - 0.034 * S, 0.010 * S],
      [cX + 0.022 * S, cY - 0.022 * S, -0.014 * S],
      [cX + 0.020 * S, cY + 0.022 * S, -0.014 * S]
    ];
    const carabinerGeo = makeTaperedTube(cPts, 0.0056 * S, 18, 8);
    const carabinerBody = markNamedPart(makeMesh('carabiner_body', carabinerGeo, matCarabiner));
    animGroup.add(carabinerBody);
    carabinerGeo.dispose();

    makeStrutBetween('carabiner_gate', [cX + 0.020 * S, cY + 0.020 * S, -0.013 * S], [cX + 0.003 * S, cY + 0.031 * S, 0.011 * S], 0.0042 * S, matSteel, {
      embed: 0.005 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const collarGeo = makeLatheProfile([
      [0, -0.008 * S],
      [0.0068 * S, -0.008 * S],
      [0.0074 * S, 0],
      [0.0068 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 10);
    const collar = makeMesh('carabiner_collar', collarGeo, matBrass);
    collar.position.set(cX + 0.012 * S, cY + 0.026 * S, -0.001 * S);
    collar.rotation.set(0.65, 0.35, 0.72);
    animGroup.add(collar);
    collarGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    const pin = makeMesh('carabiner_hinge_pin', pinGeo, matSteel);
    pin.position.set(cX + 0.020 * S, cY + 0.021 * S, -0.013 * S);
    animGroup.add(pin);
    pinGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.cupBaseY + L.innerFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cupBaseY + L.cupH + L.rRimTube, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('handle_clip', animGroup, [L.rTop + L.handleReachX, L.cupBaseY + L.cupH * 0.50, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_enamel_cup_body',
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