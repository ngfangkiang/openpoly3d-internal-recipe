// Asset: belaying_pin_rack | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime tall-ship fife rail with turned belaying pins, brass ferrules, coiled hemp lines, and optional watch lantern.

export const meta = {
  id: 'belaying_pin_rack',
  name: 'Belaying Pin Rack',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'nautical_rigging', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['nautical', 'ship', 'deck', 'rigging', 'pirate', 'harbor', 'wood', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top face of the upper pinrail for lanterns, compasses, or small nautical props',
    slot_1: 'Left deck plinth bay for extra coiled ropes or tackle pickups',
    slot_2: 'Right deck plinth bay for extra coiled ropes or tackle pickups',
    front_entry: 'Front sailor working stance facing the belaying pins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_teak',
      options: ['weathered_teak', 'royal_mahogany', 'ironclad_slate']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.92,
      max: 1.68,
      step: 0.04
    },
    pinCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasRiggingCoils: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDeckLantern: {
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
      label: 'Teak Fife Rail',
      values: { colorway: 'weathered_teak', rackWidth: 1.28, pinCount: 6, hasRiggingCoils: true, hasDeckLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Skiff Pinrail',
      values: { colorway: 'ironclad_slate', rackWidth: 0.92, pinCount: 4, hasRiggingCoils: false, hasDeckLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Galleon Master Rack',
      values: { colorway: 'royal_mahogany', rackWidth: 1.68, pinCount: 8, hasRiggingCoils: true, hasDeckLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Fife Rail',
      values: { colorway: 'royal_mahogany', rackWidth: 1.36, pinCount: 6, hasRiggingCoils: true, hasDeckLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Harbor Pinrail',
      values: { colorway: 'ironclad_slate', rackWidth: 1.48, pinCount: 8, hasRiggingCoils: false, hasDeckLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ship_helm_wheel',
    'coiled_hemp_rope_stack',
    'brass_nautical_cleat',
    'ship_deck_capstan'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_teak', 'royal_mahogany', 'ironclad_slate'], 'weathered_teak');
  const rackWidth = clamp(options.rackWidth, 0.92, 1.68, 1.28);
  const rawPins = clampInt(options.pinCount, 4, 8, 6);
  const pinCount = rawPins % 2 === 0 ? rawPins : rawPins - 1;
  const hasRiggingCoils = options.hasRiggingCoils !== undefined ? Boolean(options.hasRiggingCoils) : true;
  const hasDeckLantern = options.hasDeckLantern !== undefined ? Boolean(options.hasDeckLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackWidth, pinCount, hasRiggingCoils, hasDeckLantern, nightMode, scale: scaleVal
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
    weathered_teak: {
      wood: '#96653C',
      woodDark: '#674325',
      pinWood: '#B8834E',
      brass: '#D4A24C',
      iron: '#3B424C',
      rope: '#CBB07E',
      glass: '#A8DFF5',
      flame: '#FF9E2C'
    },
    royal_mahogany: {
      wood: '#733827',
      woodDark: '#4D2317',
      pinWood: '#A55B34',
      brass: '#E2B44E',
      iron: '#34363E',
      rope: '#D4BC8B',
      glass: '#B8E5F8',
      flame: '#FFB040'
    },
    ironclad_slate: {
      wood: '#625A52',
      woodDark: '#433E39',
      pinWood: '#98724B',
      brass: '#C49A48',
      iron: '#2E343E',
      rope: '#BFA77A',
      glass: '#8FD3F4',
      flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_teak;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const plinthW = rackW + 0.08 * S;
  const plinthH = 0.072 * S;
  const plinthD = 0.42 * S;
  const railH = 0.092 * S;
  const railD = 0.21 * S;
  const railY = 0.80 * S;
  const postX = rackW * 0.5 - 0.145 * S;
  const lowerBarY = 0.25 * S;
  const lowerBarH = 0.068 * S;
  const lowerBarD = 0.115 * S;
  const rPostBase = 0.072 * S;
  const rPinHandle = 0.025 * S;
  const rPinShank = 0.0155 * S;
  const pinAboveH = 0.215 * S;
  const pinBelowH = 0.135 * S;
  const rRope = 0.0145 * S;
  const rSheave = 0.056 * S;
  const rLantern = 0.072 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rackW, plinthW, plinthH, plinthD, railH, railD, railY, postX,
    lowerBarY, lowerBarH, lowerBarD, rPostBase, rPinHandle, rPinShank,
    pinAboveH, pinBelowH, rRope, rSheave, rLantern, smoothness,
    pinCount, hasRiggingCoils: hasRiggingCoils ? 1 : 0, hasDeckLantern: hasDeckLantern ? 1 : 0
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matPinWood = makeMat('mat_pin_wood', 'wood_natural', {
    color: pal.pinWood, roughness: 0.68, metalness: 0.03
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.04,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_teak;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pin_wood) matByName.mat_pin_wood.color.set(p.pinWood);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_lantern_flame, p.flame, 0.24);
      setNightEmissive(matByName.mat_lantern_flame, p.flame, 1.55);
    }
  });

  // 1. Deck Plinth & Anchor Shoes
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.94
  });
  const plinthMesh = markNamedPart(makeMesh('rack_deck_plinth', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.085 * S, 0.010 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const shoe = makeMesh(`deck_shoe_${tag}`, shoeGeo, matIron);
      shoe.position.set(sx * (L.plinthW * 0.5 - 0.068 * S), 0.022 * S, sz * (L.plinthD * 0.5 - 0.028 * S));
      animGroup.add(shoe);

      const bolt = makeMesh(`deck_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.068 * S), 0.048 * S, sz * (L.plinthD * 0.5 - 0.028 * S));
      animGroup.add(bolt);
    }
  }
  shoeGeo.dispose();
  boltGeo.dispose();

  // 2. Turned Stanchion Posts, Capitals & Carved Knees
  const stanchionH = L.railY - L.railH * 0.5 - L.plinthH + 0.03 * S;
  const stanchionProfile = [
    [0, 0],
    [L.rPostBase, 0],
    [L.rPostBase, 0.045 * S],
    [L.rPostBase * 0.86, 0.075 * S],
    [L.rPostBase * 0.62, 0.14 * S],
    [L.rPostBase * 0.84, 0.28 * S],
    [L.rPostBase * 0.78, 0.42 * S],
    [L.rPostBase * 0.56, 0.54 * S],
    [L.rPostBase * 0.72, 0.62 * S],
    [L.rPostBase * 0.68, stanchionH - 0.04 * S],
    [L.rPostBase * 0.82, stanchionH],
    [0, stanchionH]
  ];
  const stanchionGeo = makeLatheProfile(stanchionProfile, lodSeg(16, 10));
  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPostBase * 1.12, 0], [L.rPostBase * 1.16, 0.018 * S],
    [L.rPostBase * 1.06, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(14, 10)));
  const kneeGeo = makeBeveledExtrude([
    [0, 0],
    [0.14 * S, 0],
    [0.13 * S, 0.032 * S],
    [0.055 * S, 0.068 * S],
    [0.032 * S, 0.145 * S],
    [0, 0.155 * S]
  ], 0.056 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1 });

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`stanchion_${side}`, stanchionGeo, matWood));
    post.position.set(sx * L.postX, L.plinthH - 0.015 * S, 0);
    animGroup.add(post);

    const baseCollar = makeMesh(`stanchion_collar_${side}`, collarRingGeo, matIron);
    baseCollar.position.set(sx * L.postX, L.plinthH - 0.004 * S, 0);
    animGroup.add(baseCollar);

    const topCap = makeMesh(`stanchion_cap_${side}`, makeRoundedBox(0.145 * S, 0.042 * S, 0.155 * S, 0.010 * S, 1, 2.5), matWoodDark);
    topCap.position.set(sx * L.postX, L.railY - L.railH * 0.5 - 0.018 * S, 0);
    animGroup.add(topCap);

    // Lower deck knee facing inward
    const lowKnee = makeMesh(`stanchion_knee_low_${side}`, kneeGeo, matWoodDark);
    lowKnee.position.set(sx * (L.postX - 0.042 * S), L.plinthH - 0.006 * S, 0);
    if (sx > 0) lowKnee.rotation.y = Math.PI;
    animGroup.add(lowKnee);

    // Upper under-rail knee facing inward
    const upKnee = makeMesh(`stanchion_knee_up_${side}`, kneeGeo, matWoodDark);
    upKnee.position.set(sx * (L.postX - 0.042 * S), L.railY - L.railH * 0.5 + 0.004 * S, 0);
    upKnee.rotation.z = sx > 0 ? Math.PI : 0;
    upKnee.rotation.x = Math.PI;
    if (sx < 0) upKnee.rotation.y = Math.PI;
    animGroup.add(upKnee);
  }
  stanchionGeo.dispose();
  collarRingGeo.dispose();
  kneeGeo.dispose();

  // 3. Lower Crossbeam & Brass Deck-Lead Sheaves
  const lowerBarW = L.postX * 2 + 0.02 * S;
  const lowerBarGeo = makeRoundedBox(lowerBarW, L.lowerBarH, L.lowerBarD, 0.012 * S, {
    segments: 2, smoothness: L.smoothness
  });
  const lowerBar = markNamedPart(makeMesh('lower_crossbeam', lowerBarGeo, matWood));
  lowerBar.position.set(0, L.lowerBarY, 0);
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const sheaveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S], [L.rSheave, -0.018 * S], [L.rSheave * 0.78, 0],
    [L.rSheave, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(14, 10)));
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.098 * S, 0.145 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const shX = sx * (L.postX * 0.46);
    const cheek = makeMesh(`sheave_housing_${side}`, cheekGeo, matIron);
    cheek.position.set(shX, L.lowerBarY, 0);
    animGroup.add(cheek);

    const sheave = makeMesh(`deck_sheave_${side}`, sheaveGeo, matBrass);
    sheave.rotation.z = Math.PI * 0.5;
    sheave.position.set(shX, L.lowerBarY, 0);
    animGroup.add(sheave);
  }
  sheaveGeo.dispose();
  cheekGeo.dispose();

  // 4. Upper Pinrail Beam, End Brass Straps & Rivets
  const railGeo = makeRoundedBox(L.rackW, L.railH, L.railD, 0.018 * S, {
    segments: 2, smoothness: L.smoothness, taper: 1.03
  });
  const railMesh = markNamedPart(makeMesh('pinrail_beam', railGeo, matWood));
  railMesh.position.set(0, L.railY, 0);
  animGroup.add(railMesh);
  railGeo.dispose();

  const endBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.railH + 0.016 * S, L.railD + 0.018 * S, 0.012 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const band = makeMesh(`rail_end_band_${side}`, endBandGeo, matBrass);
    band.position.set(sx * (L.rackW * 0.5 - 0.022 * S), L.railY, 0);
    animGroup.add(band);

    for (const sz of [-1, 1]) {
      for (const ry of [-0.024 * S, 0.024 * S]) {
        const riv = makeMesh(`rail_rivet_${side}_${sz > 0 ? 'f' : 'b'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matIron);
        riv.position.set(sx * (L.rackW * 0.5 - 0.022 * S), L.railY + ry, sz * (L.railD * 0.5 + 0.011 * S));
        animGroup.add(riv);
      }
    }
  }
  endBandGeo.dispose();

  // Front Brass Plaque Decal & Rear Inspection Plate (4-View Polish)
  const matPlaqueDecal = makeCanvasDecal('mat_fife_rail_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382412';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F2CA68';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIFE RAIL', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 84, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('rail_front_plaque', railMesh, matPlaqueDecal, [0.24 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.054 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const rearPlate = makeMesh('rail_rear_brace_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.railY, -L.railD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 5. Turned Belaying Pins & Brass Ferrules (+ Interactive Hero Pin Slide)
  const railTopY = L.railY + L.railH * 0.5;
  const pinProfile = [
    [0, -L.pinBelowH],
    [L.rPinShank * 0.78, -L.pinBelowH],
    [L.rPinShank, -L.pinBelowH + 0.02 * S],
    [L.rPinShank, 0.010 * S],
    [L.rPinHandle * 1.15, 0.016 * S],
    [L.rPinHandle * 1.18, 0.036 * S],
    [L.rPinHandle * 0.72, 0.070 * S],
    [L.rPinHandle * 0.88, 0.135 * S],
    [L.rPinHandle * 1.12, 0.180 * S],
    [L.rPinHandle * 0.92, 0.205 * S],
    [L.rPinHandle * 0.45, L.pinAboveH],
    [0, L.pinAboveH]
  ];
  const pinGeo = makeLatheProfile(pinProfile, lodSeg(14, 10));
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rPinHandle * 1.38, -0.008 * S],
    [L.rPinHandle * 1.42, 0.006 * S],
    [L.rPinHandle * 1.24, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(14, 10)));

  const usableSpan = L.rackW - 0.24 * S;
  const pinXs = [];
  for (let i = 0; i < L.pinCount; i++) {
    const t = L.pinCount > 1 ? i / (L.pinCount - 1) : 0.5;
    pinXs.push(-usableSpan * 0.5 + t * usableSpan);
  }

  const heroPinIdx = Math.floor(L.pinCount * 0.5) - 1;
  for (let i = 0; i < pinXs.length; i++) {
    const px = pinXs[i];
    const ferrule = makeMesh(`pin_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.position.set(px, railTopY, 0);
    animGroup.add(ferrule);

    if (i === heroPinIdx) {
      const heroPivot = markNamedPart(mountPivotAtLocal('pin_hero_pivot', animGroup, [px, railTopY, 0], {
        role: 'pin_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, 0.22 * S] },
        defaultOpenRatio: 0.12
      }));
      const heroOffset = makeOffsetGroup(heroPivot, 'pin_hero_offset', { pos: [0, 0.026 * S, 0] });
      const heroPin = markNamedPart(makeMesh(`belaying_pin_${i + 1}`, pinGeo, matPinWood));
      heroOffset.add(heroPin);
    } else {
      const pinMesh = makeMesh(`belaying_pin_${i + 1}`, pinGeo, matPinWood);
      pinMesh.position.set(px, railTopY, 0);
      pinMesh.rotation.set((rand() - 0.5) * 0.035, rand() * Math.PI * 2, (rand() - 0.5) * 0.035);
      animGroup.add(pinMesh);
    }
  }
  pinGeo.dispose();
  ferruleGeo.dispose();

  // 6. Rigging Lines, Figure-Eight Pin Wraps & Deck Rope Coils
  if (hasRiggingCoils) {
    const coilPinIndices = pinXs.length >= 6 ? [0, 2, pinXs.length - 1] : [0, pinXs.length - 1];
    for (let ci = 0; ci < coilPinIndices.length; ci++) {
      const px = pinXs[coilPinIndices[ci]];
      // Helical belay wrap around pin above rail
      const wrapPts = [];
      const turns = 2.6;
      const steps = 28;
      for (let k = 0; k <= steps; k++) {
        const u = k / steps;
        const ang = u * Math.PI * 2 * turns;
        const rWrap = L.rPinHandle * 1.16 + L.rRope * 0.72 + Math.sin(u * Math.PI) * 0.004 * S;
        wrapPts.push([
          px + Math.cos(ang) * rWrap,
          railTopY + 0.022 * S + u * 0.092 * S,
          Math.sin(ang) * rWrap
        ]);
      }
      const wrapGeo = makeTaperedTube(wrapPts, L.rRope * 0.85, lodSeg(26, 16), lodSeg(7, 6));
      const wrapMesh = makeMesh(`pin_rope_wrap_${ci + 1}`, wrapGeo, matRope);
      animGroup.add(wrapMesh);
      wrapGeo.dispose();

      // Hanging halyard loop draped down the front of the fife rail
      const hangH = (0.34 + (ci % 2) * 0.08) * S;
      const loopW = 0.058 * S;
      const zFront = L.railD * 0.5 + L.rRope * 1.15;
      const hangPts = [
        [px - loopW * 0.45, railTopY + 0.04 * S, 0.025 * S],
        [px - loopW * 0.82, railTopY - 0.04 * S, zFront],
        [px - loopW * 0.95, railTopY - hangH * 0.55, zFront + 0.018 * S],
        [px, railTopY - hangH, zFront + 0.024 * S],
        [px + loopW * 0.95, railTopY - hangH * 0.55, zFront + 0.018 * S],
        [px + loopW * 0.82, railTopY - 0.04 * S, zFront],
        [px + loopW * 0.45, railTopY + 0.04 * S, 0.025 * S]
      ];
      const hangGeo = makeTaperedTube(hangPts, L.rRope, lodSeg(22, 14), lodSeg(7, 6), { closed: true });
      const hangMesh = makeMesh(`hanging_rope_coil_${ci + 1}`, hangGeo, matRope);
      animGroup.add(hangMesh);
      hangGeo.dispose();
    }

    // Stacked deck rope coils resting flush on the plinth
    const deckCoilSpecs = [
      { x: -L.postX * 0.54, z: 0.05 * S, rBase: 0.105 * S, layers: 3 },
      { x: L.postX * 0.48, z: -0.03 * S, rBase: 0.092 * S, layers: 2 }
    ];
    for (let di = 0; di < deckCoilSpecs.length; di++) {
      const dc = deckCoilSpecs[di];
      const coilGroup = makeGroup(`deck_rope_coil_${di + 1}`);
      for (let ly = 0; ly < dc.layers; ly++) {
        const lyR = dc.rBase - ly * 0.014 * S;
        const pts = [];
        const segs = 20;
        for (let k = 0; k < segs; k++) {
          const a = (k / segs) * Math.PI * 2;
          pts.push([Math.cos(a) * lyR, L.plinthH + L.rRope * (0.85 + ly * 1.55), Math.sin(a) * lyR]);
        }
        const ringGeo = makeTaperedTube(pts, L.rRope * 0.98, lodSeg(20, 12), lodSeg(7, 6), { closed: true });
        const ringMesh = makeMesh(`deck_coil_${di + 1}_ring_${ly + 1}`, ringGeo, matRope);
        coilGroup.add(ringMesh);
        ringGeo.dispose();
      }
      coilGroup.position.set(dc.x, 0, dc.z);
      animGroup.add(coilGroup);
    }
  }

  // 7. Asymmetric Hero Hardware: Left Stanchion Horn Cleat + Right Stanchion Watch Lantern
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.088 * S, 0.032 * S],
    [0.088 * S, 0.032 * S],
    [0.072 * S, 0.008 * S],
    [0.032 * S, 0.004 * S],
    [0.026 * S, -0.026 * S],
    [-0.026 * S, -0.026 * S],
    [-0.032 * S, 0.004 * S],
    [-0.072 * S, 0.008 * S]
  ], 0.026 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const cleatMesh = markNamedPart(makeMesh('stanchion_horn_cleat', cleatGeo, matIron));
  cleatMesh.rotation.y = -Math.PI * 0.5;
  cleatMesh.rotation.x = Math.PI * 0.5;
  cleatMesh.position.set(-L.postX - L.rPostBase * 0.95, L.railY - 0.24 * S, 0);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  if (hasDeckLantern) {
    const lanternRootX = L.postX + 0.01 * S;
    const bracketBaseY = L.railY + L.railH * 0.35;
    const hookX = L.postX + 0.175 * S;
    const hookY = L.railY + 0.31 * S;
    const bracketPts = [
      [lanternRootX, bracketBaseY - 0.02 * S, 0],
      [lanternRootX + 0.02 * S, bracketBaseY + 0.14 * S, 0],
      [lanternRootX + 0.085 * S, hookY + 0.045 * S, 0],
      [hookX, hookY + 0.028 * S, 0],
      [hookX, hookY - 0.008 * S, 0]
    ];
    const bracketGeo = makeTaperedTube(bracketPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], lodSeg(18, 12), 8);
    const bracketMesh = markNamedPart(makeMesh('lantern_bracket_arm', bracketGeo, matIron));
    animGroup.add(bracketMesh);
    bracketGeo.dispose();

    const lanternRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 14), matBrass);
    lanternRing.position.set(hookX, hookY - 0.022 * S, 0);
    animGroup.add(lanternRing);

    const lanternCenterY = hookY - 0.145 * S;
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.068 * S],
      [L.rLantern * 1.08, 0.068 * S],
      [L.rLantern * 0.84, 0.095 * S],
      [L.rLantern * 0.42, 0.116 * S],
      [L.rLantern * 0.24, 0.128 * S],
      [0, 0.128 * S]
    ], lodSeg(14, 10)));
    const lanternCap = markNamedPart(makeMesh('lantern_dome_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(hookX, lanternCenterY, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.096 * S],
      [L.rLantern * 0.76, -0.096 * S],
      [L.rLantern * 1.04, -0.068 * S],
      [L.rLantern * 0.98, -0.056 * S],
      [0, -0.056 * S]
    ], lodSeg(14, 10)));
    const lanternBase = makeMesh('lantern_base_cup', lanternBaseGeo, matBrass);
    lanternBase.position.set(hookX, lanternCenterY, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.058 * S],
      [L.rLantern * 0.80, -0.058 * S],
      [L.rLantern * 0.86, 0.005 * S],
      [L.rLantern * 0.78, 0.070 * S],
      [0, 0.070 * S]
    ], lodSeg(14, 10));
    const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    glassMesh.position.set(hookX, lanternCenterY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.032 * S],
      [0.022 * S, -0.022 * S],
      [0.026 * S, 0.002 * S],
      [0.012 * S, 0.030 * S],
      [0, 0.044 * S]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flameMesh.position.set(hookX, lanternCenterY, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = hookX + Math.cos(ang) * L.rLantern * 0.96;
      const gz = Math.sin(ang) * L.rLantern * 0.96;
      makeStrutBetween(
        `lantern_guard_${gi + 1}`,
        [gx, lanternCenterY - 0.062 * S, gz],
        [gx, lanternCenterY + 0.072 * S, gz],
        0.0055 * S,
        matBrass,
        { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
      );
    }
  }
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, railTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.postX * 0.54, L.plinthH, 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.postX * 0.48, L.plinthH, -0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.32 * S], [0, 0, 0], {
    accepts: ['character_rider']
  });

  addAutoCollider([plinthMesh], {
    name: 'col_deck_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_belaying_rack_body',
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