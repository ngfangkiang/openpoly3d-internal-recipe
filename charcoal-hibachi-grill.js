// Asset: charcoal_hibachi_grill | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted cast-iron & cedar charcoal hibachi with hollow firebox, glowing embers, hinged dome lid, and sliding draft vent.

export const meta = {
  id: 'charcoal_hibachi_grill',
  name: 'Charcoal Hibachi Grill',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'heat_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'hibachi', 'grill', 'charcoal', 'japanese', 'cooking', 'prop'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the cast-iron cooking grate for skewers, pans, or kettle props',
    top_stack: 'Top crown of the hinged hibachi dome lid when closed',
    slot_1: 'Left grate zone for secondary skewers or grilling accessories',
    slot_2: 'Right grate zone for secondary skewers or grilling accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_cedar',
      options: ['cast_iron_cedar', 'terracotta_konro', 'obsidian_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grillWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    hasSkewers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Cast Iron & Cedar Hibachi',
      values: { colorway: 'cast_iron_cedar', accentColor: '', grillWidth: 0.72, hasSkewers: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Konro',
      values: { colorway: 'terracotta_konro', accentColor: '', grillWidth: 0.56, hasSkewers: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Izakaya Hibachi',
      values: { colorway: 'obsidian_brass', accentColor: '', grillWidth: 0.96, hasSkewers: true, openAmount: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Glowing Embers',
      values: { colorway: 'obsidian_brass', accentColor: '#FF6A1A', grillWidth: 0.76, hasSkewers: true, openAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Grate Konro',
      values: { colorway: 'terracotta_konro', accentColor: '#FF9E2C', grillWidth: 0.88, hasSkewers: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bamboo_yakitori_platter',
    'cast_iron_charcoal_tongs',
    'ceramic_tare_sauce_pot',
    'wooden_charcoal_binchotan_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_cedar', 'terracotta_konro', 'obsidian_brass'], 'cast_iron_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grillWidth = clamp(options.grillWidth, 0.56, 0.96, 0.72);
  const hasSkewers = options.hasSkewers !== undefined ? Boolean(options.hasSkewers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, grillWidth, hasSkewers, openAmount, nightMode, scale: scaleVal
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
    cast_iron_cedar:  { body: '#3A4049', wood: '#9C6B3F', trim: '#D4A24C', grate: '#2B3038', ember: '#FF7B24', meat: '#B8522E', glaze: '#8F3218', veg: '#5A9E47' },
    terracotta_konro: { body: '#A8583B', wood: '#7D512D', trim: '#C99B4E', grate: '#343A42', ember: '#FF8C2A', meat: '#C45B33', glaze: '#7D2C16', veg: '#559642' },
    obsidian_brass:   { body: '#272B33', wood: '#5A3A22', trim: '#E5B852', grate: '#3B424D', ember: '#FF5E1A', meat: '#A84828', glaze: '#6E2614', veg: '#4C8E40' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_cedar;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const legH = 0.055 * S;
  const standH = 0.036 * S;
  const standW = (grillWidth + 0.08) * S;
  const standD = 0.44 * S;
  const riserGap = 0.028 * S;
  const boxW = grillWidth * S;
  const boxH = 0.195 * S;
  const boxD = 0.36 * S;
  const wallT = 0.038 * S;
  const boxBotY = legH + standH + riserGap;
  const boxTopY = boxBotY + boxH;
  const ashTopY = boxBotY + boxH * 0.42;
  const grateY = boxTopY - 0.008 * S;
  const grateBarH = 0.012 * S;
  const lidH = 0.055 * S;
  const archH = 0.088 * S;
  const lidHingeY = boxTopY;
  const lidHingeZ = -boxD * 0.5;
  const ventSlideMax = 0.072 * S;
  const L = strictLayout({
    S, legH, standH, standW, standD, riserGap,
    boxW, boxH, boxD, wallT, boxBotY, boxTopY,
    ashTopY, grateY, grateBarH, lidH, archH,
    lidHingeY, lidHingeZ, ventSlideMax
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matBody = makeMat('mat_hibachi_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal', weathering: weatherVal
  });
  const matWood = makeMat('mat_hibachi_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: weatherVal
  });
  const matBrass = makeMat('mat_hibachi_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrate = makeMat('mat_hibachi_grate', 'secondary_trim', {
    color: pal.grate, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCharcoal = makeMat('mat_hibachi_charcoal', 'stone_mineral', {
    color: '#252629', roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matAsh = makeMat('mat_hibachi_ash', 'stone_mineral', {
    color: '#6E7075', roughness: 0.92, metalness: 0.0
  });
  const matEmber = makeMat('mat_hibachi_ember', 'emissive_core', {
    color: emberHex, roughness: 0.26, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBamboo = makeMat('mat_hibachi_bamboo', 'wood_natural', {
    color: '#D9B675', roughness: 0.68, metalness: 0.02
  });
  const matMeat = makeMat('mat_hibachi_meat', 'organic_skin', {
    color: pal.meat, roughness: 0.20, metalness: 0.04
  });
  const matVeg = makeMat('mat_hibachi_veg', 'cloth_accent', {
    color: pal.veg, roughness: 0.38, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_cedar;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hibachi_body) matByName.mat_hibachi_body.color.set(p.body);
    if (matByName.mat_hibachi_wood) matByName.mat_hibachi_wood.color.set(p.wood);
    if (matByName.mat_hibachi_brass) matByName.mat_hibachi_brass.color.set(p.trim);
    if (matByName.mat_hibachi_grate) matByName.mat_hibachi_grate.color.set(p.grate);
    if (matByName.mat_hibachi_meat) matByName.mat_hibachi_meat.color.set(p.meat);
    if (matByName.mat_hibachi_veg) matByName.mat_hibachi_veg.color.set(p.veg);
    if (matByName.mat_hibachi_ember) {
      matByName.mat_hibachi_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hibachi_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_hibachi_ember, eHex, 1.55);
    }
  });

  // 1. Base wooden heat-shield tray & 4 sturdy feet with brass ferrules
  const standGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.014 * S, 2, smoothVal, 0.96);
  const standMesh = markNamedPart(makeMesh('hibachi_wood_stand', standGeo, matWood));
  standMesh.position.set(0, L.legH + L.standH * 0.5, 0);
  animGroup.add(standMesh);
  standGeo.dispose();

  const legGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.012 * S],
    [0.032 * S, L.legH * 0.65], [0.036 * S, L.legH + 0.010 * S], [0, L.legH + 0.010 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.029 * S, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.riserGap + 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * (L.standW * 0.5 - 0.058 * S);
      const lz = sz * (L.standD * 0.5 - 0.055 * S);

      const leg = makeMesh(`hibachi_leg_${tag}`, legGeo, matGrate);
      leg.position.set(lx, 0, lz);
      animGroup.add(leg);

      const ferrule = makeMesh(`hibachi_ferrule_${tag}`, ferruleGeo, matBrass);
      ferrule.position.set(lx, 0.001 * S, lz);
      animGroup.add(ferrule);

      const riser = makeMesh(`hibachi_riser_${tag}`, riserGeo, matGrate);
      riser.position.set(
        sx * (L.boxW * 0.5 - 0.055 * S),
        L.legH + L.standH + L.riserGap * 0.5,
        sz * (L.boxD * 0.5 - 0.052 * S)
      );
      animGroup.add(riser);
    }
  }
  legGeo.dispose(); ferruleGeo.dispose(); riserGeo.dispose();

  // 2. Hollow cast-iron firebox cavity + rim + corner ribs + rivets
  const fireboxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.76, 0.016 * S, { upAxis: '+y' });
  const fireboxMesh = markNamedPart(makeMesh('hibachi_firebox', fireboxGeo, matBody));
  fireboxMesh.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.022 * S, 0.024 * S, L.boxD + 0.022 * S, 0.008 * S, 1, 2.8));
  const rimFrame = markNamedPart(makeMesh('hibachi_lower_collar', rimGeo, matGrate));
  rimFrame.position.set(0, L.boxBotY + 0.016 * S, 0);
  animGroup.add(rimFrame);
  rimGeo.dispose();

  const cornerRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH - 0.012 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const rib = makeMesh(`hibachi_corner_rib_${tag}`, cornerRibGeo, matGrate);
      rib.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.boxBotY + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.008 * S));
      animGroup.add(rib);

      for (const ryFrac of [0.24, 0.78]) {
        const rivet = makeMesh(`hibachi_rivet_${tag}_${ryFrac > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.boxW * 0.5 - 0.006 * S),
          L.boxBotY + L.boxH * ryFrac,
          sz * (L.boxD * 0.5 + 0.010 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  cornerRibGeo.dispose(); rivetGeo.dispose();

  // 3. Side wooden carry handles on twin cast-iron standoff brackets
  const handleBarrelGeo = makeLatheProfile([
    [0, -0.085 * S], [0.014 * S, -0.085 * S], [0.020 * S, -0.055 * S],
    [0.022 * S, 0], [0.020 * S, 0.055 * S], [0.014 * S, 0.085 * S], [0, 0.085 * S]
  ], 12);
  handleBarrelGeo.rotateX(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.boxW * 0.5 + 0.048 * S);
    const hy = L.boxBotY + L.boxH * 0.56;
    const handle = markNamedPart(makeMesh(`hibachi_handle_${side}`, handleBarrelGeo, matWood));
    handle.position.set(hx, hy, 0);
    animGroup.add(handle);

    for (const sz of [-1, 1]) {
      const bz = sz * 0.068 * S;
      makeStrutBetween(
        `hibachi_handle_arm_${side}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.boxW * 0.5 - 0.012 * S), hy - 0.012 * S, bz],
        [hx, hy, bz],
        0.009 * S,
        matBrass,
        { embed: 0.012 * S, parent: animGroup }
      );
    }
  }
  handleBarrelGeo.dispose();

  // 4. Front sliding draft vent (prismatic_slide) & rear balance vent louver
  const ventFrameW = Math.min(0.22 * S, L.boxW * 0.34);
  const ventFrameH = 0.062 * S;
  const ventY = L.boxBotY + L.boxH * 0.34;
  const ventFrameGeo = makeRecessedPanel(ventFrameW, ventFrameH, 0.024 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const ventFrameF = markNamedPart(makeMesh('hibachi_vent_frame_f', ventFrameGeo, matGrate));
  ventFrameF.position.set(0, ventY, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(ventFrameF);
  ventFrameGeo.dispose();

  const ventBackGeo = makeRecessedPanel(ventFrameW * 0.85, ventFrameH * 0.85, 0.022 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const ventFrameB = makeMesh('hibachi_vent_frame_b', ventBackGeo, matGrate);
  ventFrameB.position.set(0, ventY, -L.boxD * 0.5 - 0.006 * S);
  animGroup.add(ventFrameB);
  ventBackGeo.dispose();

  const ventPivot = markNamedPart(mountPivotAtLocal('vent_slide_pivot', animGroup, [0, ventY, L.boxD * 0.5 + 0.020 * S], {
    role: 'vent_damper_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [0, L.ventSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const ventOffset = makeOffsetGroup(ventPivot, 'vent_slide_offset', { pos: [openAmount * L.ventSlideMax * 0.85, 0, 0] });

  const ventDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(ventFrameW * 0.54, ventFrameH * 0.72, 0.012 * S, 0.004 * S, 1, 2.6));
  const ventDoor = makeMesh('hibachi_vent_door', ventDoorGeo, matBrass);
  ventDoor.position.set(-ventFrameW * 0.16, 0, 0);
  ventOffset.add(ventDoor);
  ventDoorGeo.dispose();

  const ventKnobGeo = makeRoundedBox(0.016 * S, 0.032 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const ventKnob = makeMesh('hibachi_vent_knob', ventKnobGeo, matWood);
  ventKnob.position.set(-ventFrameW * 0.34, 0, 0.014 * S);
  ventOffset.add(ventKnob);
  ventKnobGeo.dispose();

  // Front wooden apron emblem decal
  const matFrontBadge = makeCanvasDecal('mat_hibachi_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2313';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIBACHI', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.20 });
  mountSurfaceDecal('hibachi_front_plaque', standMesh, matFrontBadge, [0.16 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior ash bed, faceted binchotan charcoal logs & localized glowing ember cores
  const innerW = L.boxW - L.wallT * 2.15;
  const innerD = L.boxD - L.wallT * 2.15;
  const ashBedGeo = makeRoundedBox(innerW, 0.034 * S, innerD, 0.008 * S, 1, 2.4);
  const ashBed = makeMesh('hibachi_ash_bed', ashBedGeo, matAsh);
  ashBed.position.set(0, L.ashTopY - 0.014 * S, 0);
  animGroup.add(ashBed);
  ashBedGeo.dispose();

  const coalCount = Math.max(7, Math.round(grillWidth * 13));
  const coalCols = Math.max(4, Math.ceil(coalCount / 2));
  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.032 * S, {
    wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.6, scaleX: 1.55, scaleY: 0.72, scaleZ: 0.88, seed: 11
  })));
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));

  for (let i = 0; i < coalCount; i++) {
    const row = i % 2;
    const col = Math.floor(i / 2);
    const u = coalCols > 1 ? col / (coalCols - 1) - 0.5 : 0;
    const cx = u * (innerW - 0.09 * S) + (rand() - 0.5) * 0.028 * S;
    const cz = (row === 0 ? -0.24 : 0.24) * (innerD - 0.07 * S) + (rand() - 0.5) * 0.024 * S;
    const coal = makeMesh(`hibachi_charcoal_${i + 1}`, coalGeo, matCharcoal);
    coal.position.set(cx, L.ashTopY + 0.014 * S, cz);
    coal.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
    animGroup.add(coal);
  }
  for (let e = 0; e < 6; e++) {
    const u = (e / 5) - 0.5;
    const ex = u * (innerW - 0.12 * S) + (rand() - 0.5) * 0.02 * S;
    const ez = (e % 2 === 0 ? 0.10 : -0.10) * innerD;
    const ember = makeMesh(`hibachi_ember_${e + 1}`, emberGeo, matEmber, false);
    ember.position.set(ex, L.ashTopY + 0.012 * S, ez);
    ember.rotation.set(rand() * 1.4, rand() * 2.2, rand() * 1.4);
    animGroup.add(ember);
  }
  coalGeo.dispose(); emberGeo.dispose();

  // 6. Cast-iron grill grate (non-coplanar cross rails + parallel bars + lift ears)
  const grateW = L.boxW - L.wallT * 1.15;
  const grateD = L.boxD - L.wallT * 1.15;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(grateW, L.grateBarH, 0.016 * S, 0.004 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`hibachi_grate_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matGrate);
    rail.position.set(0, L.grateY - 0.007 * S, sz * (grateD * 0.5 - 0.012 * S));
    animGroup.add(rail);
  }
  railGeo.dispose();

  const barCount = Math.max(9, Math.round(grillWidth * 15));
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.grateBarH, grateD, 0.003 * S, 1, 2.2));
  for (let b = 0; b < barCount; b++) {
    const u = barCount > 1 ? b / (barCount - 1) - 0.5 : 0;
    const bar = makeMesh(`hibachi_grate_bar_${b + 1}`, barGeo, matGrate);
    bar.position.set(u * (grateW - 0.028 * S), L.grateY, 0);
    animGroup.add(bar);
  }
  barGeo.dispose();

  const earGeo = makeRoundedBox(0.032 * S, 0.010 * S, 0.068 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`hibachi_grate_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matGrate);
    ear.position.set(sx * (grateW * 0.5 + 0.008 * S), L.grateY + 0.002 * S, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  // Optional structure knob: Yakitori bamboo skewers resting across the grate
  if (hasSkewers) {
    const skewerCount = grillWidth >= 0.84 ? 4 : 3;
    const skewerLen = grateD + 0.075 * S;
    const skewerY = L.grateY + L.grateBarH * 0.5 + 0.016 * S;
    const stickGeo = makeLatheProfile([
      [0, -skewerLen * 0.5], [0.0035 * S, -skewerLen * 0.5],
      [0.0042 * S, skewerLen * 0.5], [0, skewerLen * 0.5]
    ], 8);
    stickGeo.rotateX(Math.PI / 2);
    const meatGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.25, seed: 19 });
    const vegGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.022 * S, 0.008 * S, 1, 2.4);

    for (let s = 0; s < skewerCount; s++) {
      const u = skewerCount > 1 ? s / (skewerCount - 1) - 0.5 : 0;
      const sxPos = u * (grateW * 0.62) + (s === 0 ? -0.012 * S : 0);
      const yawJitter = (rand() - 0.5) * 0.08;

      const stick = markNamedPart(makeMesh(`hibachi_skewer_${s + 1}`, stickGeo, matBamboo));
      stick.position.set(sxPos, skewerY, 0.024 * S);
      stick.rotation.y = yawJitter;
      animGroup.add(stick);

      const offsetsZ = [-0.075 * S, -0.022 * S, 0.032 * S];
      for (const [mIdx, oz] of offsetsZ.entries()) {
        const isVeg = mIdx === 1;
        const chunk = makeMesh(`hibachi_skewer_${s + 1}_bit_${mIdx + 1}`, isVeg ? vegGeo : meatGeo, isVeg ? matVeg : matMeat);
        chunk.position.set(sxPos + Math.sin(yawJitter) * oz, skewerY, 0.024 * S + Math.cos(yawJitter) * oz);
        chunk.rotation.y = yawJitter + mIdx * 0.4;
        animGroup.add(chunk);
      }
    }
    stickGeo.dispose(); meatGeo.dispose(); vegGeo.dispose();
  }

  // 7. Hinged hollow dome lid (Zeroed Rest Pose lid_pivot + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.013 * S, -0.028 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hibachi_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(sx * (L.boxW * 0.32), L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.96, L.lidH, L.boxD, L.boxD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('hibachi_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidH + 0.012 * S, L.boxD + 0.018 * S, L.boxD + 0.020 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const band = makeMesh(`hibachi_lid_band_${bIdx}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Front lid wooden grip handle
  const lidGripGeo = makeLatheProfile([
    [0, -0.095 * S], [0.012 * S, -0.095 * S], [0.018 * S, -0.065 * S],
    [0.020 * S, 0], [0.018 * S, 0.065 * S], [0.012 * S, 0.095 * S], [0, 0.095 * S]
  ], 12);
  lidGripGeo.rotateZ(Math.PI / 2);
  const lidGrip = markNamedPart(makeMesh('hibachi_lid_handle', lidGripGeo, matWood));
  lidGrip.position.set(0, L.lidH * 0.62, L.boxD + 0.042 * S);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hibachi_lid_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.072 * S, L.lidH * 0.55, L.boxD - 0.010 * S],
      [sx * 0.072 * S, L.lidH * 0.62, L.boxD + 0.042 * S],
      0.008 * S,
      matBrass,
      { embed: 0.010 * S, parent: lidOffset }
    );
  }

  // Top rotary chimney daisy-wheel vent + circular thermometer dial decal
  const topVentGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, 0.016 * S], [0.044 * S, 0.020 * S],
    [0.014 * S, 0.020 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const topVent = markNamedPart(makeMesh('hibachi_top_vent', topVentGeo, matGrate));
  topVent.position.set(L.boxW * 0.14, L.lidH + L.archH - 0.008 * S, L.boxD * 0.5);
  lidOffset.add(topVent);
  topVentGeo.dispose();

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.014 * S], [0.028 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  dialBezelGeo.rotateX(Math.PI / 2);
  const dialBezel = markNamedPart(makeMesh('hibachi_temp_gauge', dialBezelGeo, matBrass));
  dialBezel.position.set(-L.boxW * 0.14, L.lidH + L.archH * 0.56, L.boxD * 0.86);
  dialBezel.rotation.x = -0.32;
  lidOffset.add(dialBezel);
  dialBezelGeo.dispose();

  const matTempDial = makeCanvasDecal('mat_hibachi_temp_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D9432E';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, -Math.PI * 0.25, Math.PI * 0.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('240C', cx, cy + r * 0.52, r * 1.1);
  }, { size: 128, clipCircle: true, roughness: 0.14, metalness: 0.08 });
  mountSurfaceDecal('hibachi_temp_dial_face', dialBezel, matTempDial, [0.052 * S, 0.052 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 8. Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.grateY + L.grateBarH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-grateW * 0.26, L.grateY + L.grateBarH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [grateW * 0.26, L.grateY + L.grateBarH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_hibachi_body',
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