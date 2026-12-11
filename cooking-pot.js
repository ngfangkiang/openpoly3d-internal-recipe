// Asset: cooking_pot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center
// Stylized artisan cooking pot with hollow lathe vessel, hinged domed lid, trivet & simmering stew.

export const meta = {
  id: 'cooking_pot',
  name: 'Stylized Cooking Pot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['camping', 'cooking', 'pot', 'kitchen', 'stew', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pot cavity above stew surface for steam VFX or ingredient pickups',
    top_stack: 'Top center of closed lid knob for stacking small props or garnish bowls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'enamel_crimson',
      options: ['enamel_crimson', 'cast_iron', 'artisan_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasSimmeringStew: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTrivetStand: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Enamel Camp Stew Pot',
      values: { colorway: 'enamel_crimson', accentColor: '', potRadius: 0.28, hasSimmeringStew: true, hasTrivetStand: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cast-Iron Pot',
      values: { colorway: 'cast_iron', accentColor: '', potRadius: 0.22, hasSimmeringStew: false, hasTrivetStand: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Copper Cauldron',
      values: { colorway: 'artisan_copper', accentColor: '', potRadius: 0.36, hasSimmeringStew: true, hasTrivetStand: true, openAmount: 0.55, nightMode: false }
    },
    night_or_state: {
      label: 'Night Hearth Simmer',
      values: { colorway: 'cast_iron', accentColor: '#FF9E2C', potRadius: 0.30, hasSimmeringStew: true, hasTrivetStand: true, openAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tabletop Dutch Oven',
      values: { colorway: 'enamel_crimson', accentColor: '#FF6B35', potRadius: 0.32, hasSimmeringStew: true, hasTrivetStand: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'campfire_log_ring',
    'wooden_soup_bowl',
    'camp_spice_rack',
    'cast_iron_skillet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['enamel_crimson', 'cast_iron', 'artisan_copper'], 'enamel_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potRadius = clamp(options.potRadius, 0.22, 0.36, 0.28);
  const hasSimmeringStew = options.hasSimmeringStew !== undefined ? Boolean(options.hasSimmeringStew) : true;
  const hasTrivetStand = options.hasTrivetStand !== undefined ? Boolean(options.hasTrivetStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, potRadius, hasSimmeringStew, hasTrivetStand, openAmount, nightMode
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
    enamel_crimson: {
      body: '#C93B4B',
      rim: '#FFF6E5',
      iron: '#3A414A',
      brass: '#D4A24C',
      wood: '#9C6B3F',
      stew: '#D45B2C',
      ember: '#FF9E2C',
      bodyRough: 0.28,
      bodyMetal: 0.14,
      bodyHdrMetal: 0.22
    },
    cast_iron: {
      body: '#3A414A',
      rim: '#525964',
      iron: '#2E333B',
      brass: '#D4A24C',
      wood: '#8B5A32',
      stew: '#D9822B',
      ember: '#FF8C24',
      bodyRough: 0.46,
      bodyMetal: 0.50,
      bodyHdrMetal: 0.82
    },
    artisan_copper: {
      body: '#C87544',
      rim: '#B8C4D0',
      iron: '#3A414A',
      brass: '#E2B455',
      wood: '#7A4E2A',
      stew: '#DF9B35',
      ember: '#FF9E2C',
      bodyRough: 0.26,
      bodyMetal: 0.56,
      bodyHdrMetal: 0.90
    }
  };
  const pal = PALETTES[colorway] || PALETTES.enamel_crimson;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = potRadius / 0.28;
  const rPot = potRadius;
  const potH = rPot * 0.92;
  const wallThick = 0.024 * S;
  const footH = hasTrivetStand ? 0.0 : 0.022 * S;
  const trivetH = hasTrivetStand ? 0.135 * S : 0.0;
  const potBaseY = hasTrivetStand ? trivetH : footH;
  const rBase = rPot * 0.78;
  const rBelly = rPot * 1.04;
  const rRim = rPot * 0.98;
  const rInner = rRim - wallThick;
  const rimY = potBaseY + potH;
  const stewY = potBaseY + potH * 0.72;
  const lidH = 0.095 * S;
  const lidHingeY = rimY + 0.008 * S;
  const lidHingeZ = -(rRim + 0.016 * S);

  const L = strictLayout({
    S, rPot, potH, wallThick, footH, trivetH, potBaseY,
    rBase, rBelly, rRim, rInner, rimY, stewY, lidH, lidHingeY, lidHingeZ,
    hasSimmeringStew, hasTrivetStand
  });

  const matBody = makeMat('mat_pot_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_pot_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.34,
    metalness: 0.28,
    hdrMetalness: 0.65
  });
  const matIron = makeMat('mat_pot_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.03
  });
  const matCharcoal = makeMat('mat_pot_charcoal', 'stone_mineral', {
    color: '#2B2F36',
    roughness: 0.90,
    metalness: 0.02
  });
  const matStew = makeMat('mat_pot_stew', 'organic_skin', {
    color: pal.stew,
    roughness: 0.14,
    metalness: 0.05,
    emissive: pal.stew,
    emissiveIntensity: nightMode ? 0.28 : 0.04,
    dayEmissive: pal.stew,
    dayEmissiveIntensity: 0.04,
    nightEmissive: pal.stew,
    nightEmissiveIntensity: 0.28
  });
  const matCarrot = makeMat('mat_stew_carrot', 'cloth_accent', {
    color: '#F27D24',
    roughness: 0.42,
    metalness: 0.02
  });
  const matPotato = makeMat('mat_stew_potato', 'organic_skin', {
    color: '#E5C687',
    roughness: 0.58,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: '#469A42',
    roughness: 0.66,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_pot_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.enamel_crimson;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_pot_body) {
      matByName.mat_pot_body.color.set(p.body);
      setBasePbr(matByName.mat_pot_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: p.bodyHdrMetal
      });
    }
    if (matByName.mat_pot_rim) matByName.mat_pot_rim.color.set(p.rim);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_stew) {
      matByName.mat_pot_stew.color.set(p.stew);
      setDayEmissive(matByName.mat_pot_stew, p.stew, 0.04);
      setNightEmissive(matByName.mat_pot_stew, p.stew, 0.28);
    }
    if (matByName.mat_pot_ember) {
      matByName.mat_pot_ember.color.set(eHex);
      setDayEmissive(matByName.mat_pot_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_pot_ember, eHex, 1.65);
    }
  });

  // 1. Hollow Watertight Double-Walled Pot Vessel
  const vesselProfile = [
    [0, 0],
    [L.rBase * 0.86, 0],
    [L.rBase, 0.014 * S],
    [L.rBelly * 0.96, L.potH * 0.22],
    [L.rBelly, L.potH * 0.48],
    [L.rBelly * 0.98, L.potH * 0.72],
    [L.rRim * 0.97, L.potH * 0.89],
    [L.rRim + 0.014 * S, L.potH * 0.95],
    [L.rRim + 0.012 * S, L.potH],
    [L.rRim - 0.006 * S, L.potH],
    [L.rInner, L.potH * 0.93],
    [L.rInner * 1.01, L.potH * 0.50],
    [L.rInner * 0.84, L.wallThick * 1.25],
    [0, L.wallThick]
  ];
  const vesselGeo = makeLatheProfile(vesselProfile, 28, null, 38);
  const vesselMesh = markNamedPart(makeMesh('pot_vessel', vesselGeo, matBody));
  vesselMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // Rolled Contrasting Lip Collar
  const lipGeo = new THREE.TorusGeometry(L.rRim + 0.004 * S, 0.013 * S, 10, 28);
  const lipMesh = markNamedPart(makeMesh('pot_rim_collar', lipGeo, matRim));
  lipMesh.rotation.x = Math.PI * 0.5;
  lipMesh.position.set(0, L.rimY - 0.006 * S, 0);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  // Decorative Forged Belly Band + 8 Domed Brass Rivets
  const bellyBandGeo = new THREE.TorusGeometry(L.rBelly + 0.003 * S, 0.009 * S, 8, 28);
  const bellyBand = makeMesh('pot_belly_band', bellyBandGeo, matIron);
  bellyBand.rotation.x = Math.PI * 0.5;
  bellyBand.position.set(0, L.potBaseY + L.potH * 0.54, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rPos = L.rBelly + 0.009 * S;
    const rv = makeMesh(`pot_belly_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(ang) * rPos, L.potBaseY + L.potH * 0.54, Math.cos(ang) * rPos);
    animGroup.add(rv);
  }

  // Low-Profile Cast-Iron Pot Feet when Trivet Stand is Disabled
  if (!L.hasTrivetStand) {
    const potFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.036 * S, 0.010 * S],
      [0.026 * S, L.footH + 0.016 * S],
      [0, L.footH + 0.016 * S]
    ], 10));
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const rFoot = L.rBase * 0.72;
      const fMesh = makeMesh(`pot_foot_${i + 1}`, potFootGeo, matIron);
      fMesh.position.set(Math.sin(ang) * rFoot, 0, Math.cos(ang) * rFoot);
      animGroup.add(fMesh);
    }
    potFootGeo.dispose();
  }

  // 2. Sculpted Side Loop Handles (+X / -X) with Riveted Plates & Wood Grips
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.135 * S, 0.007 * S, 1, 2.5));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hPlate = markNamedPart(makeMesh(`pot_handle_plate_${sideTag}`, plateGeo, matIron));
    hPlate.position.set(sx * (L.rBelly - 0.004 * S), L.potBaseY + L.potH * 0.72, 0);
    animGroup.add(hPlate);

    for (const [ri, rz] of [[1, -0.044 * S], [2, 0.044 * S]]) {
      const hr = makeMesh(`pot_handle_rivet_${sideTag}_${ri}`, rivetGeo, matBrass);
      hr.position.set(sx * (L.rBelly + 0.009 * S), L.potBaseY + L.potH * 0.72, rz);
      animGroup.add(hr);
    }

    const loopPts = [
      [sx * (L.rBelly - 0.008 * S), L.potBaseY + L.potH * 0.71, -0.044 * S],
      [sx * (L.rBelly + 0.064 * S), L.potBaseY + L.potH * 0.76, -0.040 * S],
      [sx * (L.rBelly + 0.082 * S), L.potBaseY + L.potH * 0.78, 0],
      [sx * (L.rBelly + 0.064 * S), L.potBaseY + L.potH * 0.76, 0.040 * S],
      [sx * (L.rBelly - 0.008 * S), L.potBaseY + L.potH * 0.71, 0.044 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.013 * S, 14, 10, { profile: 'round', capEnds: true });
    const loopMesh = markNamedPart(makeMesh(`pot_handle_loop_${sideTag}`, loopGeo, matIron));
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const gripPts = [
      [sx * (L.rBelly + 0.068 * S), L.potBaseY + L.potH * 0.765, -0.030 * S],
      [sx * (L.rBelly + 0.082 * S), L.potBaseY + L.potH * 0.78, 0],
      [sx * (L.rBelly + 0.068 * S), L.potBaseY + L.potH * 0.765, 0.030 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.017 * S, 0.020 * S, 0.017 * S], 8, 10, { profile: 'round', capEnds: true });
    const gripMesh = makeMesh(`pot_handle_grip_${sideTag}`, gripGeo, matWood);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }
  plateGeo.dispose();

  // 3. Front Artisan Emblem Medallion + Circular Canvas Decal (+Z)
  const badgeRadius = 0.056 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [badgeRadius, 0],
    [badgeRadius, 0.014 * S],
    [badgeRadius * 0.90, 0.019 * S],
    [0, 0.019 * S]
  ], 18));
  const badgeMesh = markNamedPart(makeMesh('pot_front_medallion', badgeGeo, matBrass));
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(0, L.potBaseY + L.potH * 0.34, L.rBelly - 0.010 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pot_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, h * 0.20);
    ctx2d.quadraticCurveTo(w * 0.68, h * 0.46, cx, h * 0.64);
    ctx2d.quadraticCurveTo(w * 0.32, h * 0.46, cx, h * 0.20);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEARTH', cx, h * 0.76, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('pot_front_emblem_decal', badgeMesh, matCrestDecal, [badgeRadius * 1.62, badgeRadius * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 4. Asymmetric Hero Accent: Forged Side Hook & Hanging Wooden Ladle (-X Side)
  const hookPts = [
    [-(L.rRim + 0.002 * S), L.rimY - 0.025 * S, 0.055 * S],
    [-(L.rRim + 0.048 * S), L.rimY - 0.020 * S, 0.068 * S],
    [-(L.rRim + 0.056 * S), L.rimY - 0.046 * S, 0.072 * S],
    [-(L.rRim + 0.040 * S), L.rimY - 0.058 * S, 0.070 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.007 * S, 10, 8, { profile: 'round', capEnds: true });
  const hookMesh = makeMesh('pot_ladle_hook', hookGeo, matBrass);
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const ladleGroup = markNamedPart(K.makeGroup('pot_wooden_ladle'));
  ladleGroup.position.set(-(L.rRim + 0.050 * S), L.rimY - 0.044 * S, 0.070 * S);
  ladleGroup.rotation.set(0.08, -0.35, -0.14);
  animGroup.add(ladleGroup);

  const ladleShaftGeo = makeTaperedTube([
    [0, 0.015 * S, 0],
    [0, -0.095 * S, 0.004 * S],
    [0, -0.205 * S, 0.012 * S]
  ], [0.013 * S, 0.010 * S, 0.012 * S], 10, 8, { profile: 'round', capEnds: true });
  ladleGroup.add(makeMesh('ladle_handle', ladleShaftGeo, matWood));
  ladleShaftGeo.dispose();

  const ladleRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
  const ladleRing = makeMesh('ladle_hang_ring', ladleRingGeo, matBrass);
  ladleRing.position.set(0, 0.018 * S, 0);
  ladleGroup.add(ladleRing);
  ladleRingGeo.dispose();

  const ladleBowlGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0.004 * S],
    [0.046 * S, 0.022 * S],
    [0.044 * S, 0.036 * S],
    [0.036 * S, 0.036 * S],
    [0.034 * S, 0.018 * S],
    [0, 0.010 * S]
  ], 14);
  const ladleBowl = makeMesh('ladle_bowl', ladleBowlGeo, matWood);
  ladleBowl.position.set(0, -0.228 * S, 0.032 * S);
  ladleBowl.rotation.x = 0.25;
  ladleGroup.add(ladleBowl);
  ladleBowlGeo.dispose();

  // 5. Rear Forged Hinge Bracket & Pin (Physical Bridge to lid_pivot)
  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const rearBracket = markNamedPart(makeMesh('pot_rear_hinge_bracket', rearBracketGeo, matIron));
  rearBracket.position.set(0, L.lidHingeY - 0.022 * S, L.lidHingeZ + 0.014 * S);
  animGroup.add(rearBracket);
  rearBracketGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.112 * S, 10);
  const hingePin = makeMesh('pot_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // 6. Optional Wrought-Iron Trivet Stand & Glowing Charcoal Ember Bed
  if (L.hasTrivetStand) {
    const rTrivet = L.rBase * 0.94;
    const upperRingGeo = new THREE.TorusGeometry(rTrivet, 0.013 * S, 10, 28);
    const upperRing = markNamedPart(makeMesh('trivet_upper_ring', upperRingGeo, matIron));
    upperRing.rotation.x = Math.PI * 0.5;
    upperRing.position.set(0, L.potBaseY + 0.005 * S, 0);
    animGroup.add(upperRing);
    upperRingGeo.dispose();

    const lowerRingGeo = new THREE.TorusGeometry(rTrivet * 1.06, 0.009 * S, 8, 24);
    const lowerRing = makeMesh('trivet_lower_ring', lowerRingGeo, matIron);
    lowerRing.rotation.x = Math.PI * 0.5;
    lowerRing.position.set(0, L.trivetH * 0.34, 0);
    animGroup.add(lowerRing);
    lowerRingGeo.dispose();

    const legFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.028 * S, 0.010 * S],
      [0.016 * S, 0.020 * S],
      [0, 0.020 * S]
    ], 10));

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 3;
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const legPts = [
        [sx * rTrivet, L.potBaseY + 0.006 * S, sz * rTrivet],
        [sx * (rTrivet * 1.08), L.trivetH * 0.55, sz * (rTrivet * 1.08)],
        [sx * (rTrivet * 1.18), 0.012 * S, sz * (rTrivet * 1.18)]
      ];
      const legGeo = makeTaperedTube(legPts, [0.013 * S, 0.012 * S, 0.014 * S], 10, 8, { profile: 'round', capEnds: true });
      animGroup.add(makeMesh(`trivet_leg_${i + 1}`, legGeo, matIron));
      legGeo.dispose();

      const fPad = makeMesh(`trivet_foot_${i + 1}`, legFootGeo, matIron);
      fPad.position.set(sx * (rTrivet * 1.18), 0, sz * (rTrivet * 1.18));
      animGroup.add(fPad);
    }
    legFootGeo.dispose();

    // Forged Ash Pan resting at y = 0
    const ashPanGeo = makeLatheProfile([
      [0, 0],
      [rTrivet * 0.86, 0],
      [rTrivet * 0.94, 0.022 * S],
      [rTrivet * 0.88, 0.026 * S],
      [rTrivet * 0.80, 0.012 * S],
      [0, 0.010 * S]
    ], 20);
    const ashPan = markNamedPart(makeMesh('trivet_ash_pan', ashPanGeo, matIron));
    animGroup.add(ashPan);
    ashPanGeo.dispose();

    // Faceted Charcoal Chunks + Localized Glowing Ember Cores
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.038 * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.45, scaleY: 0.65, scaleZ: 0.85, seed: 11
    })));
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 + 0.25;
      const dist = rTrivet * (0.28 + (i % 2) * 0.22);
      const coal = makeMesh(`hearth_charcoal_${i + 1}`, coalGeo, matCharcoal);
      coal.position.set(Math.sin(ang) * dist, 0.024 * S, Math.cos(ang) * dist);
      coal.rotation.set((rand() - 0.5) * 0.12, ang + 0.5, (rand() - 0.5) * 0.12);
      animGroup.add(coal);
    }
    coalGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    for (const [ei, ex, ez] of [[1, 0, 0], [2, 0.048, 0.032], [3, -0.045, 0.028], [4, 0.010, -0.052]]) {
      const emb = makeMesh(`hearth_ember_${ei}`, emberGeo, matEmber, false);
      emb.position.set(ex * S, 0.030 * S, ez * S);
      emb.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
      animGroup.add(emb);
    }
    emberGeo.dispose();
  }

  // 7. Optional Simmering Stew & Chunky Ingredients
  if (L.hasSimmeringStew) {
    const stewGeo = makeLatheProfile([
      [0, 0],
      [L.rInner * 0.99, 0],
      [L.rInner * 0.99, 0.016 * S],
      [L.rInner * 0.65, 0.022 * S],
      [0, 0.025 * S]
    ], 24);
    const stewMesh = markNamedPart(makeMesh('pot_stew_surface', stewGeo, matStew));
    stewMesh.position.set(0, L.stewY - 0.010 * S, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    const carrotGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.028 * S, 0.008 * S],
      [0.025 * S, 0.016 * S],
      [0, 0.016 * S]
    ], 12);
    for (const [ci, cx, cz] of [[1, -0.085, 0.055], [2, 0.095, -0.045], [3, -0.015, -0.095]]) {
      const cMesh = makeMesh(`stew_carrot_${ci}`, carrotGeo, matCarrot);
      cMesh.position.set(cx * S, L.stewY + 0.004 * S, cz * S);
      cMesh.rotation.set((rand() - 0.5) * 0.25, ci * 1.1, (rand() - 0.5) * 0.25);
      animGroup.add(cMesh);
    }
    carrotGeo.dispose();

    const potatoGeo = makeFaceted(makeSmoothBlob(0.028 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 23
    }));
    for (const [pi, px, pz] of [[1, 0.068, 0.072], [2, -0.095, -0.052], [3, 0.012, 0.018]]) {
      const pMesh = makeMesh(`stew_potato_${pi}`, potatoGeo, matPotato);
      pMesh.position.set(px * S, L.stewY + 0.002 * S, pz * S);
      pMesh.rotation.set(0.3 * pi, 0.8 * pi, 0.2 * pi);
      animGroup.add(pMesh);
    }
    potatoGeo.dispose();

    const herbGeo = makeBeveledExtrude([
      [0, -0.022 * S], [0.014 * S, -0.005 * S], [0.010 * S, 0.018 * S], [0, 0.026 * S],
      [-0.010 * S, 0.018 * S], [-0.014 * S, -0.005 * S]
    ], 0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
    for (const [hi, hx, hz] of [[1, -0.042, 0.088], [2, 0.082, 0.015], [3, -0.058, -0.012]]) {
      const hMesh = makeMesh(`stew_herb_${hi}`, herbGeo, matHerb);
      hMesh.position.set(hx * S, L.stewY + 0.012 * S, hz * S);
      hMesh.rotation.set(0.12, hi * 1.4, -0.08);
      animGroup.add(hMesh);
    }
    herbGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bi, bx, bz] of [[1, 0.038, -0.065], [2, -0.028, 0.035], [3, 0.115, 0.030]]) {
      const bMesh = makeMesh(`stew_bubble_${bi}`, bubbleGeo, matStew, false);
      bMesh.position.set(bx * S, L.stewY + 0.008 * S, bz * S);
      bMesh.scale.set(1, 0.65, 1);
      animGroup.add(bMesh);
    }
    bubbleGeo.dispose();
  }

  // 8. Hinged Domed Lid Assembly (Zeroed lid_pivot + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hollow Domed Lid Shell (Watertight Lathe Profile)
  const lidProfile = [
    [0, L.lidH - 0.020 * S],
    [L.rInner * 0.88, 0.012 * S],
    [L.rInner * 0.96, -0.014 * S],
    [L.rInner * 0.99, -0.014 * S],
    [L.rRim + 0.008 * S, 0.0],
    [L.rRim + 0.012 * S, 0.014 * S],
    [L.rRim * 0.92, 0.036 * S],
    [L.rRim * 0.68, L.lidH * 0.72],
    [L.rRim * 0.34, L.lidH * 0.96],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 28, null, 38);
  const lidMesh = markNamedPart(makeMesh('pot_lid_dome', lidGeo, matBody));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Perimeter Rim Trim Ring
  const lidRimGeo = new THREE.TorusGeometry(L.rRim + 0.008 * S, 0.009 * S, 8, 28);
  const lidRim = makeMesh('pot_lid_rim_trim', lidRimGeo, matBrass);
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, 0.008 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Lid Hinge Strap Bridging Lid Dome to Hinge Pin at [0, 0, 0]
  const lidStrap = makeStrutBetween(
    'pot_lid_hinge_strap',
    [0, 0, 0],
    [0, 0.020 * S, lidCenterZ - L.rRim * 0.82],
    [0.016 * S, 0.013 * S],
    matIron,
    { embedA: 0.006 * S, embedB: 0.018 * S, radialSeg: 8, parent: lidOffset }
  );
  markNamedPart(lidStrap);

  // Turned Brass Lid Finial Knob + Collar Washer
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.046 * S, 0.010 * S],
    [0.022 * S, 0.014 * S],
    [0.020 * S, 0.032 * S],
    [0.042 * S, 0.042 * S],
    [0.044 * S, 0.056 * S],
    [0.028 * S, 0.068 * S],
    [0, 0.072 * S]
  ], 18));
  const knobMesh = markNamedPart(makeMesh('pot_lid_knob', knobGeo, matBrass));
  knobMesh.position.set(0, L.lidH - 0.008 * S, lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  // Steam Vent Brass Eyelet (Top-Down & Front-3/4 Detail)
  const ventGeo = new THREE.TorusGeometry(0.015 * S, 0.005 * S, 8, 14);
  const ventMesh = makeMesh('pot_lid_steam_vent', ventGeo, matBrass);
  ventMesh.rotation.set(Math.PI * 0.5 + 0.34, 0, -0.22);
  ventMesh.position.set(L.rRim * 0.36, L.lidH * 0.72, lidCenterZ + L.rRim * 0.38);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  // Front Brass Thumb-Lift Affordance Tab
  const liftTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, -0.010 * S], [0.036 * S, -0.010 * S],
    [0.028 * S, 0.034 * S], [-0.028 * S, 0.034 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const liftTab = markNamedPart(makeMesh('pot_lid_lift_tab', liftTabGeo, matBrass));
  liftTab.position.set(0, 0.012 * S, lidCenterZ + L.rRim + 0.022 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.stewY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.064 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cooking_pot',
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