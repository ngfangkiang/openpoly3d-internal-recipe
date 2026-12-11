// Asset: cast_iron_waffle_maker | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cast_iron_waffle_maker',
  name: 'Cast Iron Waffle Maker',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'cast_iron', 'waffle', 'kitchen', 'cookware', 'hearth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of lower waffle grid cavity for cooked waffles, food props, or steam VFX',
    top_stack: 'Top center medallion of upper hinged lid for stacking utensils or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'seasoned_iron',
      options: ['seasoned_iron', 'hearth_copper', 'heritage_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.46,
      step: 0.02
    },
    hasEmberStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaffle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Seasoned Camp Waffle Iron',
      values: {
        colorway: 'seasoned_iron',
        accentColor: '',
        plateDiameter: 0.36,
        hasEmberStand: true,
        hasWaffle: true,
        openAmount: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Closed Travel Iron',
      values: {
        colorway: 'seasoned_iron',
        accentColor: '',
        plateDiameter: 0.30,
        hasEmberStand: false,
        hasWaffle: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Hearth Copper Iron',
      values: {
        colorway: 'hearth_copper',
        accentColor: '',
        plateDiameter: 0.46,
        hasEmberStand: true,
        hasWaffle: true,
        openAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Glowing Campfire Hearth',
      values: {
        colorway: 'hearth_copper',
        accentColor: '#FF6B1A',
        plateDiameter: 0.38,
        hasEmberStand: true,
        hasWaffle: true,
        openAmount: 0.55,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Heritage Enamel Stovetop Iron',
      values: {
        colorway: 'heritage_enamel',
        accentColor: '#FF9E2C',
        plateDiameter: 0.40,
        hasEmberStand: false,
        hasWaffle: true,
        openAmount: 0.45,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'camp_cast_iron_skillet',
    'maple_syrup_jug',
    'campfire_tripod_grill',
    'enamel_coffee_percolator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['seasoned_iron', 'hearth_copper', 'heritage_enamel'], 'seasoned_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateDiameter = clamp(options.plateDiameter, 0.30, 0.46, 0.36);
  const hasEmberStand = options.hasEmberStand !== undefined ? Boolean(options.hasEmberStand) : true;
  const hasWaffle = options.hasWaffle !== undefined ? Boolean(options.hasWaffle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, plateDiameter, hasEmberStand, hasWaffle, openAmount, nightMode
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
    seasoned_iron: {
      iron: '#2E333B',
      lidBody: '#343A44',
      gridDark: '#20252C',
      hardware: '#D4A24C',
      wood: '#7D4E2D',
      waffle: '#D99136',
      butter: '#FFE47A',
      charcoal: '#25282E',
      ember: '#FF6B1A'
    },
    hearth_copper: {
      iron: '#343138',
      lidBody: '#C46E41',
      gridDark: '#222126',
      hardware: '#E2B45A',
      wood: '#9C6B3F',
      waffle: '#E09838',
      butter: '#FFEB85',
      charcoal: '#26242A',
      ember: '#FF8C24'
    },
    heritage_enamel: {
      iron: '#2C313A',
      lidBody: '#A8323A',
      gridDark: '#1F242B',
      hardware: '#C4CDD6',
      wood: '#B48454',
      waffle: '#D88E34',
      butter: '#FFE87C',
      charcoal: '#25282E',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.seasoned_iron;
  const emberHex = resolveHex(accentColor, pal.ember);
  const isEnamel = colorway === 'heritage_enamel';
  const isCopper = colorway === 'hearth_copper';

  const S = plateDiameter / 0.36;
  const rPan = plateDiameter * 0.5;
  const rCavity = rPan * 0.83;
  const rStand = rPan * 0.90;
  const rWaffle = rPan * 0.78;
  const rHandle = 0.020 * S;
  const rPin = 0.009 * S;
  const rDial = 0.028 * S;
  const standH = hasEmberStand ? 0.088 * S : 0.0;
  const footH = hasEmberStand ? 0.030 * S : 0.018 * S;
  const panBaseY = hasEmberStand ? standH - 0.010 * S : footH - 0.004 * S;
  const plateH = 0.044 * S;
  const splitY = panBaseY + plateH;
  const lidH = 0.052 * S;
  const hingeToCenterZ = rPan + 0.018 * S;
  const lidHingeY = splitY;
  const lidHingeZ = -hingeToCenterZ;
  const tangLen = 0.068 * S;
  const gripLen = 0.145 * S;

  const L = strictLayout({
    S, rPan, rCavity, rStand, rWaffle, rHandle, rPin, rDial,
    standH, footH, panBaseY, plateH, splitY, lidH,
    hingeToCenterZ, lidHingeY, lidHingeZ, tangLen, gripLen,
    hasEmberStand, hasWaffle
  });

  const matIron = makeMat('mat_waffle_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.58,
    metalness: 0.48,
    hdrMetalness: 0.76,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matLidBody = makeMat('mat_waffle_lid_body', 'secondary_trim', {
    color: pal.lidBody,
    roughness: isEnamel ? 0.22 : (isCopper ? 0.28 : 0.54),
    metalness: isEnamel ? 0.08 : (isCopper ? 0.56 : 0.48),
    hdrMetalness: isEnamel ? 0.14 : (isCopper ? 0.90 : 0.78),
    clearcoat: isEnamel ? 0.55 : 0.0,
    clearcoatRoughness: 0.18,
    microTexture: !isEnamel,
    microKind: isCopper ? 'metal' : 'stone',
    normalScale: isCopper ? 0.22 : 0.32
  });
  const matGridDark = makeMat('mat_waffle_grid', 'secondary_trim', {
    color: pal.gridDark,
    roughness: 0.48,
    metalness: 0.52,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.25
  });
  const matHardware = makeMat('mat_waffle_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_waffle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.42
  });
  const matWaffle = makeMat('mat_waffle_batter', 'organic_skin', {
    color: pal.waffle,
    roughness: 0.84,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cork',
    normalScale: 0.35
  });
  const matButter = makeMat('mat_waffle_butter', 'cloth_accent', {
    color: pal.butter,
    roughness: 0.34,
    metalness: 0.02
  });
  const matCharcoal = makeMat('mat_waffle_charcoal', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    normalScale: 0.55
  });
  const matEmber = makeMat('mat_waffle_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.seasoned_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    const enamel = applied.colorway === 'heritage_enamel';
    const copper = applied.colorway === 'hearth_copper';
    if (matByName.mat_waffle_iron) matByName.mat_waffle_iron.color.set(p.iron);
    if (matByName.mat_waffle_lid_body) {
      matByName.mat_waffle_lid_body.color.set(p.lidBody);
      setBasePbr(matByName.mat_waffle_lid_body, {
        roughness: enamel ? 0.22 : (copper ? 0.28 : 0.54),
        metalness: enamel ? 0.08 : (copper ? 0.56 : 0.48),
        hdrMetalness: enamel ? 0.14 : (copper ? 0.90 : 0.78)
      });
    }
    if (matByName.mat_waffle_grid) matByName.mat_waffle_grid.color.set(p.gridDark);
    if (matByName.mat_waffle_hardware) matByName.mat_waffle_hardware.color.set(p.hardware);
    if (matByName.mat_waffle_wood) matByName.mat_waffle_wood.color.set(p.wood);
    if (matByName.mat_waffle_batter) matByName.mat_waffle_batter.color.set(p.waffle);
    if (matByName.mat_waffle_butter) matByName.mat_waffle_butter.color.set(p.butter);
    if (matByName.mat_waffle_charcoal) matByName.mat_waffle_charcoal.color.set(p.charcoal);
    if (matByName.mat_waffle_ember) {
      matByName.mat_waffle_ember.color.set(eHex);
      setDayEmissive(matByName.mat_waffle_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_waffle_ember, eHex, 1.45);
    }
  });

  const latheSeg = lodSeg(24, 16);

  // 1. Hearth Ember Stand or Low-Profile Feet
  if (L.hasEmberStand) {
    const ringGeo = makeLatheProfile([
      [L.rStand * 0.80, L.footH * 0.75],
      [L.rStand * 0.96, L.footH * 0.75],
      [L.rStand * 1.00, L.footH * 0.95],
      [L.rStand * 0.98, L.standH * 0.84],
      [L.rStand * 1.04, L.standH * 0.96],
      [L.rStand * 1.02, L.standH],
      [L.rStand * 0.86, L.standH],
      [L.rStand * 0.84, L.standH - 0.016 * S],
      [L.rStand * 0.78, L.footH * 0.82],
      [L.rStand * 0.80, L.footH * 0.75]
    ], latheSeg);
    const standRing = markNamedPart(makeMesh('hearth_stand_ring', ringGeo, matIron));
    animGroup.add(standRing);
    ringGeo.dispose();

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.footH + 0.016 * S, 0.044 * S, 0.008 * S, 1, 2.5, 0.84));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const leg = makeMesh(`hearth_foot_${i + 1}`, legGeo, matIron);
      leg.position.set(Math.cos(ang) * (L.rStand * 0.88), (L.footH + 0.016 * S) * 0.5, Math.sin(ang) * (L.rStand * 0.88));
      leg.rotation.y = -ang;
      animGroup.add(leg);
    }
    legGeo.dispose();

    const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4));
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      const vent = makeMesh(`hearth_vent_lug_${i + 1}`, ventGeo, matHardware);
      vent.position.set(Math.cos(ang) * (L.rStand * 0.99), L.standH * 0.58, Math.sin(ang) * (L.rStand * 0.99));
      vent.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(vent);
    }
    ventGeo.dispose();

    const coalBedGeo = makeSmoothBlob(L.rStand * 0.74, {
      wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.14, scaleZ: 1.0, seed: 11
    });
    const coalBed = markNamedPart(makeMesh('hearth_charcoal_bed', coalBedGeo, matCharcoal));
    coalBed.position.set(0, L.footH + 0.012 * S, 0);
    animGroup.add(coalBed);
    coalBedGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.022 * S, 0)));
    const emberSpots = [
      [0.0, 0.016, 0.0],
      [-0.048, 0.012, 0.036],
      [0.052, 0.013, 0.028],
      [-0.036, 0.012, -0.046],
      [0.042, 0.014, -0.040]
    ];
    for (let i = 0; i < emberSpots.length; i++) {
      const [ex, ey, ez] = emberSpots[i];
      const ember = makeMesh(`hearth_ember_${i + 1}`, emberGeo, matEmber, false);
      ember.position.set(ex * S, L.footH + ey * S, ez * S);
      ember.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.4);
      ember.scale.set(1.15, 0.65, 0.95);
      animGroup.add(ember);
    }
    emberGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.032 * S, 0.0065 * S, 8, 14);
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lug = makeMesh(`hearth_bail_lug_${tag}`, lugGeo, matIron);
      lug.position.set(sx * (L.rStand * 0.98), L.standH * 0.62, 0);
      animGroup.add(lug);

      const bail = makeMesh(`hearth_bail_ring_${tag}`, bailGeo, matHardware);
      bail.rotation.y = Math.PI * 0.5;
      bail.rotation.x = sx * 0.32;
      bail.position.set(sx * (L.rStand * 1.03 + 0.014 * S), L.standH * 0.56, 0);
      animGroup.add(bail);
    }
    bailGeo.dispose();
    lugGeo.dispose();
  } else {
    const lowFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.footH + 0.008 * S, 0.032 * S, 0.008 * S, 1, 2.5, 0.85));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ft = makeMesh(`pan_low_foot_${i + 1}`, lowFootGeo, matIron);
      ft.position.set(Math.cos(ang) * (L.rPan * 0.72), (L.footH + 0.008 * S) * 0.5, Math.sin(ang) * (L.rPan * 0.72));
      ft.rotation.y = -ang;
      animGroup.add(ft);
    }
    lowFootGeo.dispose();
  }

  // 2. Lower Cast-Iron Waffle Pan & Recessed Waffle Stud Grid
  const lowerPanGeo = makeLatheProfile([
    [0, 0],
    [L.rPan * 0.76, 0],
    [L.rPan * 0.90, L.plateH * 0.22],
    [L.rPan * 0.98, L.plateH * 0.65],
    [L.rPan * 1.03, L.plateH * 0.82],
    [L.rPan * 1.03, L.plateH],
    [L.rCavity + 0.006 * S, L.plateH],
    [L.rCavity, L.plateH - 0.014 * S],
    [0, L.plateH - 0.014 * S]
  ], latheSeg);
  const lowerPan = markNamedPart(makeMesh('waffle_lower_pan', lowerPanGeo, matIron));
  lowerPan.position.set(0, L.panBaseY, 0);
  animGroup.add(lowerPan);
  lowerPanGeo.dispose();

  const lowerFloorGeo = makeLatheProfile([
    [0, 0],
    [L.rCavity - 0.003 * S, 0],
    [L.rCavity - 0.003 * S, 0.005 * S],
    [0, 0.005 * S]
  ], latheSeg);
  const lowerFloor = makeMesh('waffle_lower_cavity_floor', lowerFloorGeo, matGridDark);
  lowerFloor.position.set(0, L.splitY - 0.014 * S, 0);
  animGroup.add(lowerFloor);
  lowerFloorGeo.dispose();

  const studStep = L.rCavity * 0.34;
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(studStep * 0.64, 0.010 * S, studStep * 0.64, 0.003 * S, 1, 2.4, 0.72));
  let studIdx = 0;
  for (let gx = -2; gx <= 2; gx++) {
    for (let gz = -2; gz <= 2; gz++) {
      const sx = gx * studStep;
      const sz = gz * studStep;
      if (Math.hypot(sx, sz) <= L.rCavity - studStep * 0.55) {
        studIdx++;
        const st = makeMesh(`lower_grid_stud_${studIdx}`, studGeo, matGridDark);
        st.position.set(sx, L.splitY - 0.008 * S, sz);
        animGroup.add(st);
      }
    }
  }

  // 3. Lower Front Handle (+Z), Brass Ferrule, Wood Grip & Latch
  const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, L.tangLen + 0.022 * S, 0.005 * S, 1, 2.4));
  const lowerTang = markNamedPart(makeMesh('lower_handle_tang', tangGeo, matIron));
  lowerTang.position.set(0, L.splitY - 0.014 * S, L.rPan + L.tangLen * 0.5 - 0.008 * S);
  animGroup.add(lowerTang);

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.92, 0],
    [L.rHandle * 1.12, 0.008 * S],
    [L.rHandle * 1.06, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const lowerFerrule = makeMesh('lower_handle_ferrule', ferruleGeo, matHardware);
  lowerFerrule.rotation.x = Math.PI * 0.5;
  lowerFerrule.position.set(0, L.splitY - 0.014 * S, L.rPan + L.tangLen - 0.006 * S);
  animGroup.add(lowerFerrule);

  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.92, 0],
    [L.rHandle * 0.98, L.gripLen * 0.18],
    [L.rHandle * 1.24, L.gripLen * 0.55],
    [L.rHandle * 1.14, L.gripLen * 0.86],
    [L.rHandle * 0.82, L.gripLen],
    [0, L.gripLen]
  ], 16);
  const lowerGrip = markNamedPart(makeMesh('lower_wood_handle', gripGeo, matWood));
  lowerGrip.rotation.x = Math.PI * 0.5;
  lowerGrip.position.set(0, L.splitY - 0.014 * S, L.rPan + L.tangLen + 0.012 * S);
  animGroup.add(lowerGrip);

  const endCapGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.85, 0],
    [L.rHandle * 0.72, 0.010 * S],
    [0, 0.014 * S]
  ], 12);
  const lowerCap = makeMesh('lower_handle_endcap', endCapGeo, matHardware);
  lowerCap.rotation.x = Math.PI * 0.5;
  lowerCap.position.set(0, L.splitY - 0.014 * S, L.rPan + L.tangLen + L.gripLen + 0.008 * S);
  animGroup.add(lowerCap);

  const hangLoop = makeMesh('lower_handle_hang_loop', new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 14), matHardware);
  hangLoop.rotation.x = Math.PI * 0.5;
  hangLoop.position.set(0, L.splitY - 0.014 * S, L.rPan + L.tangLen + L.gripLen + 0.028 * S);
  animGroup.add(hangLoop);

  const latchCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const latchCatch = makeMesh('lower_latch_catch', latchCatchGeo, matHardware);
  latchCatch.position.set(-0.024 * S, L.splitY - 0.010 * S, L.rPan + 0.030 * S);
  animGroup.add(latchCatch);
  latchCatchGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`lower_tang_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    rv.position.set(sx * 0.011 * S, L.splitY - 0.004 * S, L.rPan + 0.022 * S);
    animGroup.add(rv);
  }

  // 4. Rear Hinge Ears & Brass Hinge Pin (-Z)
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.028 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`hinge_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matIron);
    ear.position.set(sx * 0.042 * S, L.lidHingeY - 0.008 * S, L.lidHingeZ + 0.012 * S);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.118 * S, 12);
  const hingePin = markNamedPart(makeMesh('hinge_brass_pin', pinGeo, matHardware));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 5. Optional Golden Belgian Waffle & Melting Butter Pat
  if (L.hasWaffle) {
    const waffleGeo = makeLatheProfile([
      [0, 0],
      [L.rWaffle * 0.94, 0],
      [L.rWaffle, 0.006 * S],
      [L.rWaffle, 0.014 * S],
      [L.rWaffle * 0.93, 0.019 * S],
      [0, 0.019 * S]
    ], latheSeg);
    const waffleMesh = markNamedPart(makeMesh('cooked_golden_waffle', waffleGeo, matWaffle));
    waffleMesh.position.set(0, L.splitY - 0.006 * S, 0);
    animGroup.add(waffleMesh);
    waffleGeo.dispose();

    const matWaffleDecal = makeCanvasDecal('mat_waffle_grid_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.48;
      const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.15, cx, cy, rad);
      grad.addColorStop(0, '#E8A540');
      grad.addColorStop(0.76, '#D0832A');
      grad.addColorStop(1, '#9E5618');
      ctx2d.fillStyle = grad;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = '#8F4D16';
      const step = w * 0.15;
      const box = step * 0.62;
      for (let gx = -2; gx <= 2; gx++) {
        for (let gz = -2; gz <= 2; gz++) {
          const px = cx + gx * step;
          const py = cy + gz * step;
          if (Math.hypot(px - cx, py - cy) < rad * 0.78) {
            ctx2d.fillRect(px - box * 0.5, py - box * 0.5, box, box);
            ctx2d.strokeStyle = '#F5C16C';
            ctx2d.lineWidth = 3;
            ctx2d.strokeRect(px - box * 0.5, py - box * 0.5, box, box);
          }
        }
      }
    }, { size: 256, roughness: 0.78, metalness: 0.01, clipCircle: true });

    mountSurfaceDecal('waffle_top_grid_decal', waffleMesh, matWaffleDecal, [L.rWaffle * 1.76, L.rWaffle * 1.76], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const butterPuddleGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.032 * S, 0.003 * S],
      [0, 0.003 * S]
    ], 14);
    const butterPuddle = makeMesh('waffle_butter_puddle', butterPuddleGeo, matButter);
    butterPuddle.position.set(0.014 * S, L.splitY + 0.013 * S, 0.010 * S);
    animGroup.add(butterPuddle);
    butterPuddleGeo.dispose();

    const butterPatGeo = makeRoundedBox(0.042 * S, 0.011 * S, 0.042 * S, 0.004 * S, 1, 2.2);
    const butterPat = markNamedPart(makeMesh('waffle_butter_pat', butterPatGeo, matButter));
    butterPat.position.set(0.014 * S, L.splitY + 0.018 * S, 0.010 * S);
    butterPat.rotation.set(0.04, 0.38, -0.03);
    animGroup.add(butterPat);
    butterPatGeo.dispose();
  }

  // 6. Hinged Upper Waffle Lid (`lid_pivot` Zeroed Rest Pose -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const upperLidGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rCavity, 0.012 * S],
    [L.rCavity + 0.008 * S, 0],
    [L.rPan * 1.03, 0],
    [L.rPan * 1.03, L.lidH * 0.24],
    [L.rPan * 0.96, L.lidH * 0.44],
    [L.rPan * 0.90, L.lidH * 0.66],
    [L.rPan * 0.80, L.lidH * 0.84],
    [L.rPan * 0.64, L.lidH * 0.94],
    [L.rPan * 0.58, L.lidH],
    [0, L.lidH]
  ], latheSeg);
  const upperLid = markNamedPart(makeMesh('waffle_upper_lid', upperLidGeo, matLidBody));
  upperLid.position.set(0, 0, L.hingeToCenterZ);
  lidOffset.add(upperLid);
  upperLidGeo.dispose();

  const upperRimRingGeo = new THREE.TorusGeometry(L.rPan * 0.88, 0.007 * S, 8, latheSeg);
  const upperRimRing = makeMesh('upper_lid_heat_rib', upperRimRingGeo, matHardware);
  upperRimRing.rotation.x = Math.PI * 0.5;
  upperRimRing.position.set(0, L.lidH * 0.68, L.hingeToCenterZ);
  lidOffset.add(upperRimRing);
  upperRimRingGeo.dispose();

  const upperInnerPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rCavity - 0.004 * S, 0],
    [L.rCavity - 0.004 * S, 0.004 * S],
    [0, 0.004 * S]
  ], latheSeg);
  const upperInnerPlate = makeMesh('upper_lid_inner_plate', upperInnerPlateGeo, matGridDark);
  upperInnerPlate.position.set(0, 0.010 * S, L.hingeToCenterZ);
  lidOffset.add(upperInnerPlate);
  upperInnerPlateGeo.dispose();

  let topStudIdx = 0;
  for (let gx = -2; gx <= 2; gx++) {
    for (let gz = -2; gz <= 2; gz++) {
      const sx = gx * studStep;
      const sz = gz * studStep;
      if (Math.hypot(sx, sz) <= L.rCavity - studStep * 0.55) {
        topStudIdx++;
        const st = makeMesh(`upper_grid_stud_${topStudIdx}`, studGeo, matGridDark);
        st.rotation.x = Math.PI;
        st.position.set(sx, 0.006 * S, L.hingeToCenterZ + sz);
        lidOffset.add(st);
      }
    }
  }
  studGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.4));
  const lidKnuckle = makeMesh('lid_hinge_knuckle', knuckleGeo, matIron);
  lidKnuckle.position.set(0, 0.006 * S, 0.014 * S);
  lidOffset.add(lidKnuckle);
  knuckleGeo.dispose();

  // Upper Front Handle (+Z in lidOffset space)
  const upperTang = markNamedPart(makeMesh('upper_handle_tang', tangGeo, matIron));
  upperTang.position.set(0, 0.016 * S, L.hingeToCenterZ + L.rPan + L.tangLen * 0.5 - 0.008 * S);
  lidOffset.add(upperTang);
  tangGeo.dispose();

  const upperFerrule = makeMesh('upper_handle_ferrule', ferruleGeo, matHardware);
  upperFerrule.rotation.x = Math.PI * 0.5;
  upperFerrule.position.set(0, 0.016 * S, L.hingeToCenterZ + L.rPan + L.tangLen - 0.006 * S);
  lidOffset.add(upperFerrule);
  ferruleGeo.dispose();

  const upperGrip = markNamedPart(makeMesh('upper_wood_handle', gripGeo, matWood));
  upperGrip.rotation.x = Math.PI * 0.5;
  upperGrip.position.set(0, 0.016 * S, L.hingeToCenterZ + L.rPan + L.tangLen + 0.012 * S);
  lidOffset.add(upperGrip);
  gripGeo.dispose();

  const upperCap = makeMesh('upper_handle_endcap', endCapGeo, matHardware);
  upperCap.rotation.x = Math.PI * 0.5;
  upperCap.position.set(0, 0.016 * S, L.hingeToCenterZ + L.rPan + L.tangLen + L.gripLen + 0.008 * S);
  lidOffset.add(upperCap);
  endCapGeo.dispose();

  const upperClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const upperClip = makeMesh('upper_latch_hook', upperClipGeo, matHardware);
  upperClip.position.set(-0.024 * S, 0.008 * S, L.hingeToCenterZ + L.rPan + 0.030 * S);
  lidOffset.add(upperClip);
  upperClipGeo.dispose();

  for (const sx of [-1, 1]) {
    const rv = makeMesh(`upper_tang_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
    rv.position.set(sx * 0.011 * S, 0.026 * S, L.hingeToCenterZ + L.rPan + 0.022 * S);
    lidOffset.add(rv);
  }
  rivetGeo.dispose();

  // Top Foundry Medallion Decal & Front Brass Heat Gauge
  const matMedallionDecal = makeCanvasDecal('mat_waffle_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#252A31';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#B8883B';
    ctx2d.lineWidth = 4;
    for (let i = -1; i <= 1; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + i * 22, cy - 34);
      ctx2d.lineTo(cx + i * 22, cy + 34);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 34, cy + i * 22);
      ctx2d.lineTo(cx + 34, cy + i * 22);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON HEARTH', cx, cy - 62, w * 0.62);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NO. 8 • CAST', cx, cy + 64, w * 0.56);
  }, { size: 256, roughness: 0.42, metalness: 0.35, clipCircle: true });

  mountSurfaceDecal('lid_foundry_medallion', upperLid, matMedallionDecal, [L.rPan * 1.02, L.rPan * 1.02], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const dialBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.012 * S],
    [L.rDial * 0.84, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  const dialBezel = markNamedPart(makeMesh('lid_temp_dial_bezel', dialBezelGeo, matHardware));
  dialBezel.position.set(0, L.lidH * 0.72, L.hingeToCenterZ + L.rPan * 0.74);
  dialBezel.rotation.x = 0.42;
  lidOffset.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_waffle_temp_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E0482A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.68, -Math.PI * 0.25, Math.PI * 0.15);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#1F242B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.28);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOT', cx, cy + 44, w * 0.46);
  }, { size: 128, roughness: 0.18, metalness: 0.05, clipCircle: true });

  mountSurfaceDecal('lid_temp_dial_face', dialBezel, matDialDecal, [L.rDial * 1.56, L.rDial * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.splitY + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.hingeToCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_waffle_maker_body',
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