// Asset: skewer_barbecue_stand | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'skewer_barbecue_stand',
  name: 'Skewer Barbecue Stand',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'barbecue', 'grill', 'skewer', 'cooking', 'street_food', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of grill grate for extra skewers, cookware, or sizzle smoke VFX',
    top_stack: 'Top crown of closed grill hood for stacking small utensils or props',
    slot_1: 'Left prep shelf surface for plates, sauces, or seasoning jars',
    slot_2: 'Right prep shelf surface for tongs, beverages, or skewer trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_brass',
      options: ['charcoal_brass', 'street_vermilion', 'forest_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grillWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    skewerCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 0,
      max: 8,
      step: 1
    },
    hasSideShelves: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Charcoal Brass Grill',
      values: { colorway: 'charcoal_brass', accentColor: '', grillWidth: 1.04, skewerCount: 5, hasSideShelves: true, openAmount: 0.75, nightMode: false }
    },
    compact_min: {
      label: 'Compact Closed Camp Grill',
      values: { colorway: 'forest_camp', accentColor: '', grillWidth: 0.78, skewerCount: 0, hasSideShelves: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Street Skewer Cart',
      values: { colorway: 'street_vermilion', accentColor: '', grillWidth: 1.32, skewerCount: 8, hasSideShelves: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night Market Ember Stand',
      values: { colorway: 'charcoal_brass', accentColor: '#FF6B1A', grillWidth: 1.08, skewerCount: 6, hasSideShelves: true, openAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimal Side-Free Pit',
      values: { colorway: 'street_vermilion', accentColor: '#FF9E2C', grillWidth: 0.90, skewerCount: 3, hasSideShelves: false, openAmount: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'camp_folding_stool',
    'wooden_picnic_cooler',
    'hanging_camp_lantern',
    'seasoning_spice_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charcoal_brass', 'street_vermilion', 'forest_camp'], 'charcoal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grillWidth = clamp(options.grillWidth, 0.78, 1.32, 1.04);
  const skewerCount = clampInt(options.skewerCount, 0, 8, 5);
  const hasSideShelves = options.hasSideShelves !== undefined ? Boolean(options.hasSideShelves) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, grillWidth, skewerCount, hasSideShelves, openAmount, nightMode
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
    charcoal_brass:   { body: '#373E47', wood: '#9C6B3F', trim: '#D4A24C', steel: '#B8C4D0', ember: '#FF7B1C', signBg: '#2A2F36' },
    street_vermilion: { body: '#B83935', wood: '#8B5A32', trim: '#E0AE4F', steel: '#C2CDD8', ember: '#FF6B1A', signBg: '#5C1E1B' },
    forest_camp:      { body: '#355E4B', wood: '#9A6C42', trim: '#C89B54', steel: '#AEB9C4', ember: '#FF8C2B', signBg: '#233D31' }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_brass;
  const emberHex = resolveHex(accentColor, pal.ember);

  const standH = 0.82;
  const grillW = grillWidth;
  const grillD = 0.48;
  const fireboxH = 0.24;
  const fireboxBotY = standH - fireboxH;
  const lidH = 0.13;
  const archH = 0.105;
  const lidHingeY = standH;
  const lidHingeZ = -grillD * 0.5;
  const lowerShelfY = 0.23;
  const rWheel = 0.088;
  const legInsetX = 0.075;
  const legInsetZ = 0.055;
  const sideShelfW = 0.30;
  const sideShelfD = grillD * 0.86;
  const sideShelfThick = 0.032;
  const sideShelfY = standH - 0.055;
  const rGauge = 0.044;
  const rChimney = 0.036;

  const L = strictLayout({
    standH, grillW, grillD, fireboxH, fireboxBotY,
    lidH, archH, lidHingeY, lidHingeZ, lowerShelfY,
    rWheel, legInsetX, legInsetZ,
    sideShelfW, sideShelfD, sideShelfThick, sideShelfY,
    rGauge, rChimney, skewerCount, hasSideShelves
  });

  const matBody = makeMat('mat_grill_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.42,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_grill_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_grill_brass', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_grill_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_grill_iron', 'metal_hardware', {
    color: '#2F343B', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_grill_rubber', 'stone_mineral', {
    color: '#262A30', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
  });
  const matCharcoal = makeMat('mat_grill_charcoal', 'stone_mineral', {
    color: '#23252A', roughness: 0.92, metalness: 0.02
  });
  const matEmber = makeMat('mat_grill_ember', 'emissive_core', {
    color: emberHex, roughness: 0.36, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matMeat = makeMat('mat_skewer_meat', 'organic_skin', {
    color: '#9E4728', roughness: 0.36, metalness: 0.02
  });
  const matPepper = makeMat('mat_skewer_pepper', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.42, metalness: 0.02
  });
  const matOnion = makeMat('mat_skewer_onion', 'cloth_accent', {
    color: '#F2DC9B', roughness: 0.46, metalness: 0.02
  });
  const matSack = makeMat('mat_charcoal_sack', 'cloth_accent', {
    color: '#B89B74', roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_spice_ceramic', 'primary_surface', {
    color: '#F4EDE1', roughness: 0.34, metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF3D6', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_brass;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_grill_body) matByName.mat_grill_body.color.set(p.body);
    if (matByName.mat_grill_wood) matByName.mat_grill_wood.color.set(p.wood);
    if (matByName.mat_grill_brass) matByName.mat_grill_brass.color.set(p.trim);
    if (matByName.mat_grill_steel) matByName.mat_grill_steel.color.set(p.steel);
    if (matByName.mat_grill_ember) {
      matByName.mat_grill_ember.color.set(eHex);
      setDayEmissive(matByName.mat_grill_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_grill_ember, eHex, 1.85);
    }
  });

  // 1. Hollow Firebox Trough & Structural Rim
  const fireboxGeo = makeRecessedPanel(L.grillW, L.fireboxH, L.grillD, 0.040, L.fireboxH * 0.74, 0.014, { upAxis: '+y' });
  const fireboxMesh = markNamedPart(makeMesh('grill_firebox', fireboxGeo, matBody));
  fireboxMesh.position.set(0, L.fireboxBotY + L.fireboxH * 0.5, 0);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, L.fireboxH + 0.012, 0.046, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`firebox_corner_${tag}`, cornerBracketGeo, matTrim);
      corner.position.set(sx * (L.grillW * 0.5 - 0.014), L.fireboxBotY + L.fireboxH * 0.5, sz * (L.grillD * 0.5 - 0.014));
      animGroup.add(corner);

      const rivet = makeMesh(`firebox_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.grillW * 0.5 - 0.012), L.fireboxBotY + L.fireboxH * 0.80, sz * (L.grillD * 0.5 + 0.009));
      animGroup.add(rivet);
    }
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // Front draft-vent slider & Rear grease-drip cup (front_34 + back_34 detail)
  const ventFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.048, 0.018, 0.006, 1, 2.6));
  const ventFrame = makeMesh('front_draft_vent', ventFrameGeo, matIron);
  ventFrame.position.set(L.grillW * 0.24, L.fireboxBotY + 0.068, L.grillD * 0.5 + 0.008);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const ventKnobGeo = makeLatheProfile([[0, 0], [0.010, 0], [0.010, 0.014], [0.015, 0.022], [0, 0.024]], 10);
  const ventKnob = makeMesh('front_vent_knob', ventKnobGeo, matTrim);
  ventKnob.rotation.x = Math.PI * 0.5;
  ventKnob.position.set(L.grillW * 0.24 + 0.04, L.fireboxBotY + 0.068, L.grillD * 0.5 + 0.014);
  animGroup.add(ventKnob);
  ventKnobGeo.dispose();

  const dripCupGeo = makeLatheProfile([[0, 0], [0.038, 0], [0.044, 0.075], [0.036, 0.075], [0.032, 0.010], [0, 0.010]], 14);
  const dripCup = makeMesh('rear_grease_cup', dripCupGeo, matSteel);
  dripCup.position.set(-L.grillW * 0.22, L.fireboxBotY - 0.02, -L.grillD * 0.5 - 0.046);
  animGroup.add(dripCup);
  dripCupGeo.dispose();

  const dripBracket = makeStrutBetween(
    'rear_drip_bracket',
    [-L.grillW * 0.22, L.fireboxBotY + 0.055, -L.grillD * 0.5 + 0.01],
    [-L.grillW * 0.22, L.fireboxBotY + 0.045, -L.grillD * 0.5 - 0.046],
    0.009, matIron, { embed: 0.012, parent: animGroup }
  );
  dripBracket.castShadow = true;

  // Front Enamel Nameplate Decal
  const matSignDecal = makeCanvasDecal('mat_grill_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SKEWER BBQ', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.16 });
  mountSurfaceDecal('grill_front_sign', fireboxMesh, matSignDecal, [Math.min(0.32, L.grillW * 0.34), 0.115], {
    face: '+z',
    offsetUV: [-L.grillW * 0.14, 0.008],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // 2. Splayed Cart Legs, Wheels, Leveling Feet & Lower Storage Shelf
  const legTopX = L.grillW * 0.5 - L.legInsetX;
  const legTopZ = L.grillD * 0.5 - L.legInsetZ;
  const legBotX = legTopX + 0.04;
  const legBotZ = legTopZ + 0.03;

  const footPadGeo = makeLatheProfile([[0, 0], [0.028, 0], [0.024, 0.024], [0, 0.024]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const botY = sx < 0 ? L.rWheel : 0.016;
      makeStrutBetween(
        `stand_leg_${tag}`,
        [sx * legTopX, L.fireboxBotY + 0.025, sz * legTopZ],
        [sx * legBotX, botY, sz * legBotZ],
        [0.019, 0.017], matIron, { embed: 0.012, radialSeg: 10, parent: animGroup }
      );

      if (sx > 0) {
        const foot = makeMesh(`stand_foot_${tag}`, footPadGeo, matRubber);
        foot.position.set(sx * legBotX, 0, sz * legBotZ);
        animGroup.add(foot);
      }
    }
  }
  footPadGeo.dispose();

  // Rear/Right-side Axle & Chunky Wheels on -X side (y = rWheel so tires plant flat at y = 0)
  makeStrutBetween(
    'wheel_axle',
    [-legBotX - 0.036, L.rWheel, -legBotZ - 0.04],
    [-legBotX - 0.036, L.rWheel, legBotZ + 0.04],
    0.012, matSteel, { embed: 0.01, radialSeg: 10, parent: animGroup }
  );
  const wheelGeo = makeLatheProfile([
    [0, -0.022], [L.rWheel * 0.88, -0.022], [L.rWheel, -0.014],
    [L.rWheel, 0.014], [L.rWheel * 0.88, 0.022], [0, 0.022]
  ], 18);
  const hubGeo = makeLatheProfile([
    [0, -0.025], [L.rWheel * 0.48, -0.025], [L.rWheel * 0.48, 0.025], [0, 0.025]
  ], 12);
  for (const sz of [-1, 1]) {
    const wTag = sz > 0 ? 'f' : 'b';
    const wheel = markNamedPart(makeMesh(`cart_wheel_${wTag}`, wheelGeo, matRubber));
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(-legBotX - 0.036, L.rWheel, sz * (legBotZ + 0.022));
    animGroup.add(wheel);

    const hub = makeMesh(`cart_hub_${wTag}`, hubGeo, matTrim);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(-legBotX - 0.036, L.rWheel, sz * (legBotZ + 0.022));
    animGroup.add(hub);
  }
  wheelGeo.dispose();
  hubGeo.dispose();

  // Lower Wood Slatted Storage Shelf + Charcoal Sack
  const shelfW = legBotX * 1.94;
  const shelfD = legBotZ * 1.90;
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `lower_rail_${sz > 0 ? 'f' : 'b'}`,
      [-legBotX, L.lowerShelfY - 0.012, sz * legBotZ],
      [legBotX, L.lowerShelfY - 0.012, sz * legBotZ],
      0.012, matIron, { embed: 0.012, parent: animGroup }
    );
  }
  const slatCount = 4;
  const slatD = (shelfD - 0.04) / slatCount;
  const slatGeo = makeRoundedBox(shelfW, 0.024, slatD * 0.86, 0.006, 1, 2.4);
  for (let i = 0; i < slatCount; i++) {
    const zPos = -shelfD * 0.5 + 0.02 + slatD * (i + 0.5);
    const slat = makeMesh(`lower_shelf_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, L.lowerShelfY + 0.008, zPos);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const sackGeo = makeSmoothBlob(0.115, {
    wSeg: 12, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.92, seed: 19
  });
  const sackMesh = markNamedPart(makeMesh('charcoal_sack', sackGeo, matSack));
  sackMesh.position.set(-shelfW * 0.22, L.lowerShelfY + 0.088, 0.01);
  sackMesh.rotation.y = 0.18;
  animGroup.add(sackMesh);
  sackGeo.dispose();

  const sackTieGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.028, 0.022], [0.052, 0.045], [0, 0.042]], 10);
  const sackTie = makeMesh('charcoal_sack_neck', sackTieGeo, matSack);
  sackTie.position.set(-shelfW * 0.22 - 0.06, L.lowerShelfY + 0.14, 0.01);
  sackTie.rotation.z = 0.45;
  animGroup.add(sackTie);
  sackTieGeo.dispose();

  // 3. Charcoal Bed, Glowing Embers & Grill Grate
  const innerW = L.grillW - 0.095;
  const innerD = L.grillD - 0.095;
  const ashFloorY = L.fireboxBotY + 0.072;

  const ashBedGeo = makeRoundedBox(innerW, 0.026, innerD, 0.006, 1, 2.2);
  const ashBed = makeMesh('charcoal_ash_bed', ashBedGeo, matCharcoal);
  ashBed.position.set(0, ashFloorY, 0);
  animGroup.add(ashBed);
  ashBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.032, 0)));
  const coalCols = Math.max(5, Math.round(innerW / 0.11));
  const coalRows = 3;
  for (let cx = 0; cx < coalCols; cx++) {
    for (let cz = 0; cz < coalRows; cz++) {
      const fx = (cx + 0.5) / coalCols - 0.5;
      const fz = (cz + 0.5) / coalRows - 0.5;
      const isGlowing = ((cx + cz) % 2 === 0) || (cz === 1);
      const coal = makeMesh(`charcoal_lump_${cx}_${cz}`, coalGeo, isGlowing ? matEmber : matCharcoal, false);
      coal.position.set(
        fx * (innerW - 0.07) + (rand() - 0.5) * 0.028,
        ashFloorY + 0.024 + rand() * 0.012,
        fz * (innerD - 0.06) + (rand() - 0.5) * 0.024
      );
      coal.rotation.set(rand() * 2.5, rand() * 3.0, rand() * 2.5);
      coal.scale.set(0.85 + rand() * 0.4, 0.55 + rand() * 0.25, 0.85 + rand() * 0.4);
      animGroup.add(coal);
    }
  }
  coalGeo.dispose();

  // Non-overlapping X & Z Grill Grate Bars
  const grateY = L.standH - 0.022;
  const barXGeo = new THREE.CylinderGeometry(0.0045, 0.0045, innerW + 0.015, 6);
  const barZGeo = new THREE.CylinderGeometry(0.0052, 0.0052, innerD + 0.015, 6);
  for (const bz of [-0.36, -0.18, 0, 0.18, 0.36]) {
    const bar = makeMesh(`grate_bar_x_${Math.round((bz + 1) * 10)}`, barXGeo, matSteel, false);
    bar.rotation.z = Math.PI * 0.5;
    bar.position.set(0, grateY, bz * innerD);
    animGroup.add(bar);
  }
  for (const bx of [-0.35, 0, 0.35]) {
    const rail = makeMesh(`grate_rail_z_${Math.round((bx + 1) * 10)}`, barZGeo, matSteel, false);
    rail.rotation.x = Math.PI * 0.5;
    rail.position.set(bx * innerW, grateY - 0.009, 0);
    animGroup.add(rail);
  }
  barXGeo.dispose();
  barZGeo.dispose();

  // 4. Skewers on Grate (Structure Knob: skewerCount = 0..8)
  if (L.skewerCount > 0) {
    const stickLen = innerD * 0.92;
    const stickGeo = new THREE.CylinderGeometry(0.0038, 0.0028, stickLen, 6);
    const handleTipGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.009, 0.042], [0.005, 0.048], [0, 0.048]], 8);
    const meatGeo = makeRoundedBox(0.036, 0.028, 0.042, 0.009, 1, 2.2);
    const pepperGeo = makeRoundedBox(0.038, 0.024, 0.016, 0.006, 1, 2.4);
    const onionGeo = makeSmoothBlob(0.017, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.72, seed: 31 });

    const spanW = Math.min(innerW - 0.10, Math.max(0.24, (L.skewerCount - 1) * 0.105));
    for (let i = 0; i < L.skewerCount; i++) {
      const frac = L.skewerCount === 1 ? 0 : (i / (L.skewerCount - 1)) - 0.5;
      const sx = frac * spanW;
      const skY = grateY + 0.018;
      const tiltY = (rand() - 0.5) * 0.07;

      const skGroup = markNamedPart(new THREE.Group());
      skGroup.name = `bbq_skewer_${i + 1}`;
      skGroup.position.set(sx, skY, 0);
      skGroup.rotation.y = tiltY;
      animGroup.add(skGroup);

      const stick = makeMesh(`skewer_stick_${i + 1}`, stickGeo, matSteel, false);
      stick.rotation.x = Math.PI * 0.5;
      skGroup.add(stick);

      const tipHandle = makeMesh(`skewer_handle_${i + 1}`, handleTipGeo, matWood, false);
      tipHandle.rotation.x = Math.PI * 0.5;
      tipHandle.position.set(0, 0, stickLen * 0.5 - 0.048);
      skGroup.add(tipHandle);

      const pieceSlots = [
        [-0.115, 'meat'], [-0.068, 'pepper'], [-0.022, 'meat'],
        [0.026, 'onion'], [0.074, 'meat']
      ];
      for (const [pz, kind] of pieceSlots) {
        const g = kind === 'meat' ? meatGeo : (kind === 'pepper' ? pepperGeo : onionGeo);
        const m = kind === 'meat' ? matMeat : (kind === 'pepper' ? matPepper : matOnion);
        const chunk = makeMesh(`skewer_${i + 1}_${kind}_${Math.round((pz + 1) * 100)}`, g, m, false);
        chunk.position.set(0, 0.002, pz);
        chunk.rotation.z = (rand() - 0.5) * 0.35;
        skGroup.add(chunk);
      }
    }
    stickGeo.dispose();
    handleTipGeo.dispose();
    meatGeo.dispose();
    pepperGeo.dispose();
    onionGeo.dispose();
  }

  // 5. Hinged Vaulted Grill Hood (Zeroed Rest Pose + Hollow Interior)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.grillW, L.grillW * 0.96, L.lidH, L.grillD, L.grillD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.030
  });
  const lidMesh = markNamedPart(makeMesh('grill_hood', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.grillD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.048, 0.050, L.lidH + 0.012, L.grillD + 0.018, L.grillD * 0.96 + 0.018, L.archH + 0.010,
    { hollow: true, wallThickness: 0.022 }
  ));
  for (const [bIdx, bx] of [[1, -L.grillW * 0.32], [2, L.grillW * 0.32]]) {
    const strap = makeMesh(`hood_strap_${bIdx}`, strapGeo, matTrim);
    strap.position.set(bx, L.lidH * 0.5, L.grillD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // Rear Hinge Knuckles (visible in back_34)
  const hingeGeo = makeLatheProfile([[0, -0.026], [0.016, -0.026], [0.016, 0.026], [0, 0.026]], 10);
  for (const [hIdx, hx] of [[1, -L.grillW * 0.32], [2, L.grillW * 0.32]]) {
    const knuckle = makeMesh(`hood_hinge_${hIdx}`, hingeGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // Chunky Wooden Front Hood Handle
  const handleW = Math.min(0.38, L.grillW * 0.42);
  const handleBarGeo = makeLatheProfile([
    [0, -handleW * 0.5], [0.016, -handleW * 0.5], [0.020, -handleW * 0.35],
    [0.020, handleW * 0.35], [0.016, handleW * 0.5], [0, handleW * 0.5]
  ], 12);
  const hoodHandle = markNamedPart(makeMesh('hood_handle', handleBarGeo, matWood));
  hoodHandle.rotation.z = Math.PI * 0.5;
  hoodHandle.position.set(0, 0.048, L.grillD + 0.056);
  lidOffset.add(hoodHandle);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hood_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * (handleW * 0.38), 0.048, L.grillD - 0.008],
      [sx * (handleW * 0.38), 0.048, L.grillD + 0.056],
      0.009, matSteel, { embed: 0.010, parent: lidOffset }
    );
  }

  // Asymmetric Smokestack Chimney (Right Top of Hood)
  const chimneyGeo = makeLatheProfile([
    [0, 0], [L.rChimney * 1.25, 0], [L.rChimney * 1.25, 0.022],
    [L.rChimney, 0.026], [L.rChimney * 0.92, 0.165], [0, 0.165]
  ], 14);
  const chimneyMesh = markNamedPart(makeMesh('hood_chimney', chimneyGeo, matIron));
  chimneyMesh.position.set(L.grillW * 0.28, L.lidH + L.archH * 0.72, L.grillD * 0.48);
  lidOffset.add(chimneyMesh);
  chimneyGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rChimney * 1.48, 0], [L.rChimney * 1.48, 0.014],
    [L.rChimney * 0.45, 0.038], [0, 0.042]
  ], 14);
  const chimneyCap = makeMesh('hood_chimney_cap', capGeo, matTrim);
  chimneyCap.position.set(L.grillW * 0.28, L.lidH + L.archH * 0.72 + 0.185, L.grillD * 0.48);
  lidOffset.add(chimneyCap);
  capGeo.dispose();

  for (const ang of [0, 2.094, 4.188]) {
    const px = Math.cos(ang) * L.rChimney * 0.78;
    const pz = Math.sin(ang) * L.rChimney * 0.78;
    makeStrutBetween(
      `chimney_cap_strut_${Math.round(ang * 10)}`,
      [L.grillW * 0.28 + px, L.lidH + L.archH * 0.72 + 0.150, L.grillD * 0.48 + pz],
      [L.grillW * 0.28 + px, L.lidH + L.archH * 0.72 + 0.192, L.grillD * 0.48 + pz],
      0.0045, matSteel, { embed: 0.006, parent: lidOffset }
    );
  }

  // Circular Temperature Gauge Bezel + 256px Dial Decal
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.022], [L.rGauge * 0.88, 0.026], [0, 0.026]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('hood_temp_gauge', gaugeBezelGeo, matTrim));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, L.lidH + 0.026, L.grillD - 0.012);
  lidOffset.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_temp_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF8EB';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#373E47';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D6453A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.35, Math.PI * 0.18);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#262A30';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.38);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });
  mountSurfaceDecal('hood_temp_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  // 6. Optional Side Prep Shelves, Condiment Jars, Serving Tray & Camp Lantern (Structure Knob)
  if (L.hasSideShelves) {
    const sideShelfGeo = makeRoundedBox(L.sideShelfW, L.sideShelfThick, L.sideShelfD, 0.008, 1, 2.4);
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const shelfCenterX = sx * (L.grillW * 0.5 + L.sideShelfW * 0.5 + 0.006);
      const shelf = markNamedPart(makeMesh(`side_prep_shelf_${sTag}`, sideShelfGeo, matWood));
      shelf.position.set(shelfCenterX, L.sideShelfY, 0);
      animGroup.add(shelf);

      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `side_shelf_brace_${sTag}_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.grillW * 0.5 - 0.018), L.fireboxBotY + 0.02, sz * (L.sideShelfD * 0.34)],
          [sx * (L.grillW * 0.5 + L.sideShelfW * 0.72), L.sideShelfY - 0.012, sz * (L.sideShelfD * 0.34)],
          0.009, matIron, { embed: 0.012, parent: animGroup }
        );
      }
    }
    sideShelfGeo.dispose();

    // Left Shelf (+X): Spice Jars & Stacked Plates
    const leftX = L.grillW * 0.5 + L.sideShelfW * 0.5 + 0.006;
    const shelfTopY = L.sideShelfY + L.sideShelfThick * 0.5;
    const jarGeo = makeLatheProfile([
      [0, 0], [0.028, 0], [0.032, 0.022], [0.030, 0.072],
      [0.020, 0.088], [0.022, 0.098], [0, 0.098]
    ], 12);
    const capJarGeo = makeLatheProfile([[0, 0], [0.023, 0], [0.023, 0.018], [0, 0.018]], 10);
    for (const [jIdx, jx, jz, jMat] of [[1, -0.055, -0.07, matCeramic], [2, 0.025, -0.09, matBody]]) {
      const jar = makeMesh(`spice_jar_${jIdx}`, jarGeo, jMat);
      jar.position.set(leftX + jx, shelfTopY - 0.002, jz);
      animGroup.add(jar);
      const jCap = makeMesh(`spice_jar_cap_${jIdx}`, capJarGeo, matTrim);
      jCap.position.set(leftX + jx, shelfTopY + 0.095, jz);
      animGroup.add(jCap);
    }
    jarGeo.dispose();
    capJarGeo.dispose();

    const plateGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.084, 0.014], [0.076, 0.016], [0.058, 0.006], [0, 0.006]], 16);
    for (let p = 0; p < 2; p++) {
      const plate = makeMesh(`serving_plate_${p + 1}`, plateGeo, matCeramic);
      plate.position.set(leftX + 0.015, shelfTopY - 0.001 + p * 0.016, 0.075);
      animGroup.add(plate);
    }
    plateGeo.dispose();

    // Right Shelf (-X): Metal Prep Tray & Shepherd's Hook Camp Lantern (clear of lid sweep!)
    const rightX = -(L.grillW * 0.5 + L.sideShelfW * 0.5 + 0.006);
    const trayGeo = makeRecessedPanel(0.21, 0.022, 0.25, 0.016, 0.014, 0.005, { upAxis: '+y' });
    const tray = markNamedPart(makeMesh('prep_metal_tray', trayGeo, matSteel));
    tray.position.set(rightX, shelfTopY + 0.009, 0.03);
    animGroup.add(tray);
    trayGeo.dispose();

    // Curved Shepherd's Hook mounted outside lid width & behind hinge line for 100% sweep clearance
    const hookX = -(L.grillW * 0.5 + L.sideShelfW * 0.78);
    const hookZ = -L.sideShelfD * 0.42;
    const hookPts = [
      [hookX, shelfTopY - 0.012, hookZ],
      [hookX, shelfTopY + 0.36, hookZ],
      [hookX, shelfTopY + 0.56, hookZ + 0.02],
      [hookX + 0.055, shelfTopY + 0.62, hookZ + 0.06],
      [hookX + 0.11, shelfTopY + 0.55, hookZ + 0.09]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.010, 0.009, 0.0085, 0.0075, 0.0065], 18, 8);
    const hookMesh = markNamedPart(makeMesh('lantern_hook_post', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternX = hookX + 0.11;
    const lanternTopY = shelfTopY + 0.54;
    const lanternZ = hookZ + 0.09;

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.056, 0], [0.048, 0.022], [0.018, 0.036], [0, 0.038]
    ], 12);
    const lanternCap = makeMesh('camp_lantern_cap', lanternCapGeo, matTrim);
    lanternCap.position.set(lanternX, lanternTopY - 0.042, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.048, 0], [0.052, 0.026], [0.040, 0.034], [0, 0.034]
    ], 12);
    const lanternBase = makeMesh('camp_lantern_base', lanternBaseGeo, matTrim);
    lanternBase.position.set(lanternX, lanternTopY - 0.158, lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlobeGeo = makeLatheProfile([
      [0.036, 0], [0.046, 0.042], [0.036, 0.086]
    ], 14);
    const lanternGlobe = markNamedPart(makeMesh('camp_lantern_globe', lanternGlobeGeo, matGlass, false));
    lanternGlobe.position.set(lanternX, lanternTopY - 0.126, lanternZ);
    animGroup.add(lanternGlobe);
    lanternGlobeGeo.dispose();

    const flameGeo = makeSmoothBlob(0.018, { wSeg: 8, hSeg: 8, amp: 0.08, freq: 2.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 5 });
    const lanternCore = makeMesh('camp_lantern_flame', flameGeo, matEmber, false);
    lanternCore.position.set(lanternX, lanternTopY - 0.095, lanternZ);
    animGroup.add(lanternCore);
    flameGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, grateY + 0.025, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.grillD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    animGroup,
    [L.hasSideShelves ? (L.grillW * 0.5 + L.sideShelfW * 0.5 + 0.006) : (L.grillW * 0.5 + 0.04), L.sideShelfY + L.sideShelfThick * 0.5, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket(
    'slot_2',
    animGroup,
    [L.hasSideShelves ? -(L.grillW * 0.5 + L.sideShelfW * 0.5 + 0.006) : -(L.grillW * 0.5 + 0.04), L.sideShelfY + L.sideShelfThick * 0.5, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_skewer_barbecue_stand',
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