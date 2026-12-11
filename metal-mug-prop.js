// Asset: metal_mug_prop | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'metal_mug_prop',
  name: 'Metal Mug Prop',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'tabletop_prop'],
  sceneTags: ['camping', 'outdoor', 'mug', 'metal', 'cup', 'prop', 'tavern', 'camp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mug cavity for steam VFX, spoon, or small consumable pickups',
    top_stack: 'Top center of hinged lid for stacking small camp charms or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'camp_enamel', 'copper_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasCampKit: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Camp Steel Mug',
      values: { colorway: 'brushed_steel', accentColor: '', mugHeight: 0.28, hasCampKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Enamel Cup',
      values: { colorway: 'camp_enamel', accentColor: '', mugHeight: 0.22, hasCampKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Copper Tankard',
      values: { colorway: 'copper_forge', accentColor: '', mugHeight: 0.36, hasCampKit: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Campfire Ember Mug',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', mugHeight: 0.30, hasCampKit: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Ranger Enamel',
      values: { colorway: 'camp_enamel', accentColor: '#00E5FF', mugHeight: 0.34, hasCampKit: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'camp_iron_kettle',
    'wooden_camp_stool',
    'brass_camp_lantern',
    'tin_ration_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'camp_enamel', 'copper_forge'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mugHeight = clamp(options.mugHeight, 0.22, 0.36, 0.28);
  const hasCampKit = options.hasCampKit !== undefined ? Boolean(options.hasCampKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, mugHeight, hasCampKit, openAmount, nightMode, scale: scaleVal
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
    brushed_steel: {
      body: '#B8C4D0', trim: '#D4A24C', iron: '#3A414A', leather: '#6B4226',
      wood: '#9C6B3F', drink: '#3A2114', foam: '#E8D5B7', gem: '#FF9E2C'
    },
    camp_enamel: {
      body: '#2E6F5E', trim: '#D8DEE6', iron: '#2C343D', leather: '#7A4B2A',
      wood: '#8F6038', drink: '#3E2416', foam: '#F2E5CE', gem: '#00E5FF'
    },
    copper_forge: {
      body: '#C67A4B', trim: '#E0B45A', iron: '#3E332C', leather: '#52321E',
      wood: '#7A4E2B', drink: '#5C2C12', foam: '#F5DFB8', gem: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const mugH = mugHeight * S;
  const coasterH = hasCampKit ? 0.024 * S : 0.0;
  const mugBaseY = coasterH;
  const rBase = 0.102 * S;
  const rBelly = 0.114 * S;
  const rRim = 0.108 * S;
  const wallT = 0.018 * S;
  const rInner = rRim - wallT;
  const innerFloorY = 0.024 * S;
  const rCoaster = rBase + 0.032 * S;
  const lidHingeY = mugBaseY + mugH;
  const lidHingeZ = -(rRim + 0.008 * S);
  const lidCenterZ = -lidHingeZ;
  const lidDomeH = 0.044 * S;
  const finialH = 0.036 * S;
  const drinkY = mugBaseY + mugH * 0.78;
  const segLathe = lodSeg(24, 14);
  const segTube = lodSeg(16, 10);
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, mugH, coasterH, mugBaseY, rBase, rBelly, rRim, wallT, rInner, innerFloorY,
    rCoaster, lidHingeY, lidHingeZ, lidCenterZ, lidDomeH, finialH, drinkY,
    segLathe, segTube, smoothVal
  });

  const matMetal = makeMat('mat_mug_metal', 'primary_surface', {
    color: pal.body, roughness: colorway === 'camp_enamel' ? 0.34 : 0.27,
    metalness: colorway === 'camp_enamel' ? 0.22 : 0.56,
    hdrMetalness: colorway === 'camp_enamel' ? 0.35 : 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_mug_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_mug_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLeather = makeMat('mat_mug_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_mug_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matDrink = makeMat('mat_mug_drink', 'glass_clear', {
    color: pal.drink, roughness: 0.12, metalness: 0.12,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.32 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });
  const matFoam = makeMat('mat_mug_foam', 'organic_skin', {
    color: pal.foam, roughness: 0.62, metalness: 0.02
  });
  const matGem = makeMat('mat_mug_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.gem);
    const isEnamel = applied.colorway === 'camp_enamel';
    if (matByName.mat_mug_metal) {
      matByName.mat_mug_metal.color.set(p.body);
      setBasePbr(matByName.mat_mug_metal, {
        roughness: isEnamel ? 0.34 : 0.27,
        metalness: isEnamel ? 0.22 : 0.56,
        hdrMetalness: isEnamel ? 0.35 : 0.88
      });
    }
    if (matByName.mat_mug_trim) matByName.mat_mug_trim.color.set(p.trim);
    if (matByName.mat_mug_iron) matByName.mat_mug_iron.color.set(p.iron);
    if (matByName.mat_mug_leather) matByName.mat_mug_leather.color.set(p.leather);
    if (matByName.mat_mug_wood) matByName.mat_mug_wood.color.set(p.wood);
    if (matByName.mat_mug_foam) matByName.mat_mug_foam.color.set(p.foam);
    if (matByName.mat_mug_drink) {
      matByName.mat_mug_drink.color.set(p.drink);
      setDayEmissive(matByName.mat_mug_drink, '#000000', 0.0);
      setNightEmissive(matByName.mat_mug_drink, gHex, 0.32);
    }
    if (matByName.mat_mug_gem) {
      matByName.mat_mug_gem.color.set(gHex);
      setDayEmissive(matByName.mat_mug_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_mug_gem, gHex, 1.35);
    }
  });

  // Primary hollow watertight metal mug body
  const mugPairs = [
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase, 0.012 * S],
    [L.rBelly, L.mugH * 0.32],
    [L.rBelly * 1.01, L.mugH * 0.64],
    [L.rRim * 0.99, L.mugH * 0.90],
    [L.rRim, L.mugH * 0.96],
    [L.rRim * 0.95, L.mugH],
    [L.rInner, L.mugH],
    [L.rInner * 0.98, L.mugH * 0.93],
    [L.rInner * 0.96, L.mugH * 0.14],
    [L.rInner * 0.82, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const mugGeo = makeLatheProfile(mugPairs, L.segLathe, null, 38);
  const mugBody = markNamedPart(makeMesh('mug_body', mugGeo, matMetal));
  mugBody.position.set(0, L.mugBaseY, 0);
  animGroup.add(mugBody);
  mugGeo.dispose();

  // Rolled rim bead, base foot ring, and twin embossed belly ribs
  const rimCollarGeo = new THREE.TorusGeometry(L.rRim - 0.002 * S, 0.0085 * S, 8, L.segLathe);
  const rimCollar = markNamedPart(makeMesh('mug_rim_collar', rimCollarGeo, matTrim));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.mugBaseY + L.mugH - 0.005 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const baseRingGeo = new THREE.TorusGeometry(L.rBase - 0.001 * S, 0.009 * S, 8, L.segLathe);
  const baseRing = makeMesh('mug_base_ring', baseRingGeo, matIron);
  baseRing.rotation.x = Math.PI * 0.5;
  baseRing.position.set(0, L.mugBaseY + 0.010 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rBelly + 0.001 * S, 0.0055 * S, 6, L.segLathe);
  for (const [idx, yFrac] of [[1, 0.44], [2, 0.86]]) {
    const band = makeMesh(`mug_belly_band_${idx}`, bandGeo, matTrim);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, L.mugBaseY + L.mugH * yFrac, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // Sculpted D-loop metal strap handle on +X with riveted mounting brackets and thumb rest
  const handlePts = [
    [L.rRim - 0.012 * S, L.mugBaseY + L.mugH * 0.78, 0],
    [L.rBelly + 0.052 * S, L.mugBaseY + L.mugH * 0.80, 0],
    [L.rBelly + 0.088 * S, L.mugBaseY + L.mugH * 0.64, 0],
    [L.rBelly + 0.084 * S, L.mugBaseY + L.mugH * 0.38, 0],
    [L.rBelly + 0.048 * S, L.mugBaseY + L.mugH * 0.22, 0],
    [L.rBelly - 0.012 * S, L.mugBaseY + L.mugH * 0.24, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.018 * S, L.segTube, 10, {
    profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('mug_handle_strap', handleGeo, matIron));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.044 * S, 0.006 * S, 1, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [tag, yFrac] of [['top', 0.78], ['bot', 0.24]]) {
    const by = L.mugBaseY + L.mugH * yFrac;
    const br = makeMesh(`mug_handle_bracket_${tag}`, bracketGeo, matTrim);
    br.position.set(L.rBelly - 0.001 * S, by, 0);
    animGroup.add(br);
    for (const [rIdx, sz] of [[1, -1], [2, 1]]) {
      const rv = makeMesh(`mug_handle_rivet_${tag}_${rIdx}`, rivetGeo, matIron);
      rv.position.set(L.rBelly + 0.009 * S, by, sz * 0.013 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.006 * S], [0.022 * S, -0.004 * S], [0.026 * S, 0.014 * S], [-0.010 * S, 0.010 * S]],
    0.026 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const thumbRest = makeMesh('mug_thumb_rest', thumbRestGeo, matTrim);
  thumbRest.position.set(L.rBelly + 0.046 * S, L.mugBaseY + L.mugH * 0.835, 0);
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  // Rear -Z measurement notch ribs & hinge knuckle mount (back_34 detail)
  const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.5));
  for (const [mIdx, mFrac] of [[1, 0.52], [2, 0.64], [3, 0.76]]) {
    const notch = makeMesh(`mug_back_measure_${mIdx}`, notchGeo, matTrim);
    notch.position.set(0, L.mugBaseY + L.mugH * mFrac, -(L.rBelly + 0.002 * S));
    animGroup.add(notch);
  }
  notchGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 10);
  const knuckle = markNamedPart(makeMesh('mug_hinge_knuckle', knuckleGeo, matIron));
  knuckle.rotation.z = Math.PI * 0.5;
  knuckle.position.set(0, L.lidHingeY - 0.002 * S, L.lidHingeZ);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.024 * S, 0.003 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`mug_hinge_lug_${side}`, lugGeo, matTrim);
    lug.position.set(sx * 0.016 * S, L.lidHingeY - 0.012 * S, -(L.rRim - 0.002 * S));
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // Front +Z stamped camp emblem decal (upper unobstructed chest zone)
  const matCrestDecal = makeCanvasDecal('mat_mug_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#243038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8D5B7';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.62);
    ctx2d.lineTo(w * 0.44, h * 0.28);
    ctx2d.lineTo(w * 0.58, h * 0.48);
    ctx2d.lineTo(w * 0.68, h * 0.36);
    ctx2d.lineTo(w * 0.80, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.66, h * 0.24, w * 0.055, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 01', w * 0.5, h * 0.76, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

  const decalDiameter = Math.min(L.mugH * 0.34, L.rBelly * 0.82);
  mountSurfaceDecal('mug_front_crest', mugBody, matCrestDecal, [decalDiameter, decalDiameter], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, L.mugH * 0.16],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Interior hot beverage & crema foam ring
  const drinkGeo = makeLatheProfile([
    [0, 0], [L.rInner * 0.96, 0], [L.rInner * 0.96, 0.012 * S], [0, 0.012 * S]
  ], L.segLathe, null, 35);
  const drinkMesh = markNamedPart(makeMesh('mug_drink_liquid', drinkGeo, matDrink, false));
  drinkMesh.position.set(0, L.drinkY, 0);
  animGroup.add(drinkMesh);
  drinkGeo.dispose();

  const foamGeo = new THREE.TorusGeometry(L.rInner * 0.64, 0.010 * S, 6, L.segLathe);
  const foamMesh = makeMesh('mug_drink_foam', foamGeo, matFoam, false);
  foamMesh.rotation.x = Math.PI * 0.5;
  foamMesh.scale.set(1, 1, 0.42);
  foamMesh.position.set(0, L.drinkY + 0.012 * S, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  // Optional camp kit: oak coaster, lower leather heat-grip sleeve, handle carabiner & garnish
  if (hasCampKit) {
    const coasterPairs = [
      [0, 0], [L.rCoaster * 0.96, 0], [L.rCoaster, 0.005 * S],
      [L.rCoaster, L.coasterH - 0.005 * S], [L.rCoaster * 0.94, L.coasterH],
      [L.rBase * 1.04, L.coasterH], [L.rBase * 1.02, L.coasterH - 0.003 * S], [0, L.coasterH - 0.003 * S]
    ];
    const coasterGeo = makeLatheProfile(coasterPairs, L.segLathe, null, 35);
    const coasterMesh = markNamedPart(makeMesh('mug_coaster_wood', coasterGeo, matWood));
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const coasterRingGeo = new THREE.TorusGeometry(L.rCoaster - 0.002 * S, 0.0045 * S, 6, L.segLathe);
    const coasterRing = makeMesh('mug_coaster_brass_ring', coasterRingGeo, matTrim);
    coasterRing.rotation.x = Math.PI * 0.5;
    coasterRing.position.set(0, L.coasterH * 0.5, 0);
    animGroup.add(coasterRing);
    coasterRingGeo.dispose();

    // Lower leather heat-grip sleeve (below the front crest decal)
    const sleevePairs = [
      [L.rBase * 1.01, L.mugH * 0.12],
      [L.rBelly + 0.007 * S, L.mugH * 0.15],
      [L.rBelly + 0.008 * S, L.mugH * 0.39],
      [L.rBelly + 0.002 * S, L.mugH * 0.42],
      [L.rBelly - 0.004 * S, L.mugH * 0.42],
      [L.rBase * 0.96, L.mugH * 0.12]
    ];
    const sleeveGeo = makeLatheProfile(sleevePairs, L.segLathe, null, 35);
    const sleeveMesh = markNamedPart(makeMesh('mug_leather_sleeve', sleeveGeo, matLeather));
    sleeveMesh.position.set(0, L.mugBaseY, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, 0.032 * S, 0.004 * S, 1, 2.8));
    const buckle = makeMesh('mug_sleeve_buckle', buckleGeo, matTrim);
    buckle.position.set(-(L.rBelly + 0.008 * S), L.mugBaseY + L.mugH * 0.27, 0);
    animGroup.add(buckle);
    buckleGeo.dispose();

    // Side carabiner clip & hanging brass ID tag mounted on +X handle
    const clipX = L.rBelly + 0.088 * S;
    const clipY = L.mugBaseY + L.mugH * 0.48;
    const carabinerPts = [
      [clipX - 0.004 * S, clipY + 0.028 * S, 0.008 * S],
      [clipX + 0.020 * S, clipY + 0.026 * S, 0.016 * S],
      [clipX + 0.026 * S, clipY - 0.012 * S, 0.018 * S],
      [clipX + 0.010 * S, clipY - 0.034 * S, 0.012 * S],
      [clipX - 0.006 * S, clipY - 0.022 * S, 0.004 * S]
    ];
    const carabinerGeo = makeTaperedTube(carabinerPts, 0.0055 * S, 14, 8, { closed: true });
    const carabiner = markNamedPart(makeMesh('mug_carabiner_loop', carabinerGeo, matTrim));
    animGroup.add(carabiner);
    carabinerGeo.dispose();

    const gateGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.034 * S, 8);
    const gate = makeMesh('mug_carabiner_gate', gateGeo, matIron);
    gate.position.set(clipX + 0.022 * S, clipY + 0.006 * S, 0.017 * S);
    gate.rotation.z = -0.18;
    animGroup.add(gate);
    gateGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.005 * S, 0.004 * S, 1, 2.8));
    const tag = makeMesh('mug_camp_tag', tagGeo, matTrim);
    tag.position.set(clipX + 0.012 * S, clipY - 0.048 * S, 0.012 * S);
    tag.rotation.y = 0.35;
    animGroup.add(tag);
    tagGeo.dispose();

    const stirGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0055 * S, L.mugH * 0.42, 8);
    const stir = makeMesh('mug_garnish_stick', stirGeo, matWood);
    stir.position.set(-L.rInner * 0.32, L.drinkY + 0.002 * S, 0.012 * S);
    stir.rotation.set(0.22, 0.3, 0.48);
    animGroup.add(stir);
    stirGeo.dispose();
  }
  rivetGeo.dispose();

  // Articulated hinged lid assembly (Zeroed Rest Pose on lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidPairs = [
    [0, -0.006 * S],
    [L.rInner * 0.94, -0.006 * S],
    [L.rRim * 1.03, 0.002 * S],
    [L.rRim * 1.03, 0.014 * S],
    [L.rRim * 0.88, L.lidDomeH * 0.62],
    [L.rRim * 0.44, L.lidDomeH * 0.96],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidPairs, L.segLathe, null, 38);
  const lidMesh = markNamedPart(makeMesh('mug_lid_dome', lidGeo, matMetal));
  lidMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, L.rRim * 0.38, 0.004 * S, 1, 2.8));
  const hingeStrap = makeMesh('mug_lid_hinge_strap', hingeStrapGeo, matTrim);
  hingeStrap.position.set(0, 0.008 * S, L.rRim * 0.16);
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  const lidThumbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0], [0.018 * S, 0], [0.014 * S, 0.024 * S], [-0.014 * S, 0.024 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const lidThumb = markNamedPart(makeMesh('mug_lid_thumb_tab', lidThumbGeo, matIron));
  lidThumb.position.set(0, 0.006 * S, -0.014 * S);
  lidThumb.rotation.x = -0.52;
  lidOffset.add(lidThumb);
  lidThumbGeo.dispose();

  const finialBaseGeo = new THREE.CylinderGeometry(0.022 * S, 0.028 * S, 0.014 * S, 12);
  const finialBase = makeMesh('mug_lid_finial_base', finialBaseGeo, matTrim);
  finialBase.position.set(0, L.lidDomeH + 0.004 * S, L.lidCenterZ);
  lidOffset.add(finialBase);
  finialBaseGeo.dispose();

  const finialKnobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.022 * S, 0.014 * S], [0.018 * S, 0.024 * S], [0, 0.026 * S]
  ], 14, null, 35);
  const finialKnob = markNamedPart(makeMesh('mug_lid_finial_knob', finialKnobGeo, matIron));
  finialKnob.position.set(0, L.lidDomeH + 0.010 * S, L.lidCenterZ);
  lidOffset.add(finialKnob);
  finialKnobGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const emberGem = makeMesh('mug_lid_ember_gem', gemGeo, matGem, false);
  emberGem.position.set(0, L.lidDomeH + L.finialH + 0.004 * S, L.lidCenterZ);
  lidOffset.add(emberGem);
  gemGeo.dispose();

  // Sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.mugBaseY + L.mugH * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.finialH + 0.016 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_mug_body',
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