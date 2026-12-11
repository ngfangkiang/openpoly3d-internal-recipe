// Asset: multi_canopy_expedition_tent | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Multi-canopy expedition basecamp tent with double-tiered flared rainfly, modular cantilevered wing awnings,
// hanging brass storm lantern, skinned wind-fluttering pennant flag, and expedition camp gear.

export const meta = {
  id: 'multi_canopy_expedition_tent',
  name: 'Multi-Canopy Expedition Basecamp Tent',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.8,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'shelter_canopy', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['camping', 'expedition', 'tent', 'basecamp', 'canopy', 'outdoor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front entrance porch under the main expedition sun awning',
    top_stack: 'Top center of the upper rainfly ridge for flags or beacons',
    interior_socket: 'Sheltered timber deck interior for bedrolls, maps, or camp gear',
    slot_1: 'Side canopy gear station for supply crates or camp stove'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_ochre',
      options: ['alpine_ochre', 'ranger_pine', 'arctic_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tentWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.8,
      max: 4.2,
      step: 0.2
    },
    sideCanopyWings: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 2,
      step: 1
    },
    hasCampGear: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Expedition Camp',
      values: { colorway: 'alpine_ochre', accentColor: '', tentWidth: 3.4, sideCanopyWings: 2, hasCampGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Trail Tent',
      values: { colorway: 'ranger_pine', accentColor: '', tentWidth: 2.8, sideCanopyWings: 0, hasCampGear: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Basecamp HQ',
      values: { colorway: 'arctic_cobalt', accentColor: '', tentWidth: 4.2, sideCanopyWings: 2, hasCampGear: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Camp',
      values: { colorway: 'alpine_ochre', accentColor: '#FF9E2C', tentWidth: 3.6, sideCanopyWings: 2, hasCampGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Asymmetric Scout Outpost',
      values: { colorway: 'ranger_pine', accentColor: '#00E5FF', tentWidth: 3.2, sideCanopyWings: 1, hasCampGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'expedition_camp_lantern',
    'foldable_field_map_table',
    'stone_ring_campfire_pit',
    'strapped_expedition_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_ochre', 'ranger_pine', 'arctic_cobalt'], 'alpine_ochre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tentWidth = clamp(options.tentWidth, 2.8, 4.2, 3.4);
  const sideCanopyWings = clampInt(options.sideCanopyWings, 0, 2, 2);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, tentWidth, sideCanopyWings, hasCampGear, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_ochre:  { canvas: '#E5CFA8', fly: '#C95A3B', skirt: '#6A523B', wood: '#8C5E35', leather: '#5A3A22', earth: '#7C7365', glow: '#FF9E2C' },
    ranger_pine:   { canvas: '#D8DEC8', fly: '#346B4A', skirt: '#454F3E', wood: '#7D5432', leather: '#523420', earth: '#6D7366', glow: '#FFB84D' },
    arctic_cobalt: { canvas: '#E8EFF5', fly: '#2E629E', skirt: '#3E4C5E', wood: '#876342', leather: '#4B3424', earth: '#7D8792', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_ochre;
  const glowHex = resolveHex(accentColor, pal.glow);

  const wallW = tentWidth * S;
  const wallH = 1.62 * S;
  const wallD = 2.65 * S;
  const wingSpan = 1.32 * S;
  const extraLeft = sideCanopyWings >= 1 ? wingSpan + 0.34 * S : 0.42 * S;
  const extraRight = sideCanopyWings >= 2 ? wingSpan + 0.34 * S : 0.42 * S;
  const plinthW = wallW + extraLeft + extraRight;
  const plinthOffsetX = (extraLeft - extraRight) * 0.5;
  const plinthH = 0.18 * S;
  const plinthD = wallD + 2.15 * S;
  const deckW = wallW + 0.42 * S;
  const deckH = 0.10 * S;
  const deckD = wallD + 0.92 * S;
  const deckTopY = plinthH + deckH - 0.02 * S;
  const wallBaseY = deckTopY - 0.02 * S;
  const roofW = wallW + 0.72 * S;
  const roofD = wallD + 0.76 * S;
  const pitchH = 1.38 * S;
  const roofThick = 0.11 * S;
  const roofSag = 0.10 * S;
  const roofBaseY = wallBaseY + wallH - 0.06 * S;
  const rainflyLift = 0.22 * S;
  const rainflyW = roofW * 0.76;
  const rainflyD = roofD * 0.46;
  const rainflyPitch = 0.56 * S;
  const rainflyTopY = roofBaseY + pitchH + rainflyLift + rainflyPitch * 0.35;

  const L = strictLayout({
    S, wallW, wallH, wallD, wingSpan, extraLeft, extraRight,
    plinthW, plinthOffsetX, plinthH, plinthD,
    deckW, deckH, deckD, deckTopY, wallBaseY,
    roofW, roofD, pitchH, roofThick, roofSag, roofBaseY,
    rainflyLift, rainflyW, rainflyD, rainflyPitch, rainflyTopY,
    rPole: 0.044 * S, rStake: 0.024 * S, rFinial: 0.056 * S,
    rBedroll: 0.13 * S, rLantern: 0.085 * S
  });

  const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matFly = makeMat('mat_tent_fly', 'cloth_accent', {
    color: pal.fly, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSkirt = makeMat('mat_tent_skirt', 'secondary_trim', {
    color: pal.skirt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_tent_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matLeather = makeMat('mat_tent_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather'
  });
  const matEarth = makeMat('mat_tent_earth', 'stone_mineral', {
    color: pal.earth, roughness: 0.90, metalness: 0.02
  });
  const matIron = makeMat('mat_tent_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_tent_rope', 'cloth_accent', {
    color: '#D6C4A1', roughness: 0.86, metalness: 0.01
  });
  const matInterior = makeMat('mat_tent_interior', 'primary_surface', {
    color: '#3B2C20', roughness: 0.88, metalness: 0.02
  });
  const matGlow = makeMat('mat_tent_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_ochre;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
    if (matByName.mat_tent_fly) matByName.mat_tent_fly.color.set(p.fly);
    if (matByName.mat_tent_skirt) matByName.mat_tent_skirt.color.set(p.skirt);
    if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
    if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
    if (matByName.mat_tent_earth) matByName.mat_tent_earth.color.set(p.earth);
    if (matByName.mat_tent_lantern_glow) {
      matByName.mat_tent_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tent_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_tent_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Grounded diorama plinth & raised timber camp deck
  const plinth = markNamedPart(makeMesh(
    'tent_ground_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
    matEarth
  ));
  plinth.position.set(L.plinthOffsetX, L.plinthH * 0.5, 0.14 * S);
  animGroup.add(plinth);

  const timberDeck = markNamedPart(makeMesh(
    'tent_timber_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.032 * S, 2, 2.5)),
    matWood
  ));
  timberDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0.18 * S);
  animGroup.add(timberDeck);

  // Deck plank trim slats (stepped proud by 8mm, zero coplanar overlap)
  const slatGeo = makeRoundedBox(L.deckW - 0.14 * S, 0.022 * S, 0.16 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`deck_porch_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, L.deckTopY + 0.008 * S, L.wallD * 0.5 + 0.08 * S + i * 0.18 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 2. Main tapered canvas pavilion body + mud-skirt + corner timber poles
  const wallMesh = markNamedPart(makeMesh(
    'tent_main_walls',
    makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, 0.94),
    matCanvas
  ));
  wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
  animGroup.add(wallMesh);

  const mudSkirt = makeMesh(
    'tent_mud_skirt',
    makeRoundedBox(L.wallW + 0.048 * S, 0.34 * S, L.wallD + 0.048 * S, 0.05 * S, 2, 2.5, 0.98),
    matSkirt
  );
  mudSkirt.position.set(0, L.wallBaseY + 0.17 * S, 0);
  animGroup.add(mudSkirt);

  const cornerPoleGeo = makeLatheProfile(
    [[0, 0], [L.rPole * 1.15, 0], [L.rPole, 0.08 * S], [L.rPole * 0.92, L.wallH + 0.06 * S], [0, L.wallH + 0.06 * S]],
    10
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pole = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPoleGeo, matWood);
      pole.position.set(sx * (L.wallW * 0.48), L.wallBaseY, sz * (L.wallD * 0.48));
      animGroup.add(pole);
    }
  }
  cornerPoleGeo.dispose();

  // 3. Primary flared ridge canopy + matched gable end panels
  const mainRoof = markNamedPart(makeMesh(
    'tent_main_canopy',
    makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
    matCanvas
  ));
  mainRoof.position.set(0, L.roofBaseY, 0);
  animGroup.add(mainRoof);

  // Contrasting canvas trim valance along front & back eaves
  const valanceGeo = makeRoundedBox(L.roofW + 0.03 * S, 0.14 * S, 0.05 * S, 0.015 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const val = makeMesh(`tent_eave_valance_${sz > 0 ? 'f' : 'b'}`, valanceGeo, matFly);
    val.position.set(0, L.roofBaseY - 0.04 * S, sz * (L.roofD * 0.495));
    animGroup.add(val);
  }
  valanceGeo.dispose();

  // Exact gable wall extrusions matching evalFlaredRoofY(..., 'x') + 0.03*S embed
  const gHalfD = L.wallD * 0.46;
  const gablePts = [[-gHalfD, -0.02 * S]];
  for (let k = 0; k <= 8; k++) {
    const gz = -gHalfD + (k / 8) * gHalfD * 2;
    const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
    gablePts.push([gz, gy]);
  }
  gablePts.push([gHalfD, -0.02 * S]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
  for (const sgn of [-1, 1]) {
    const g = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
    g.position.set(sgn * (L.wallW * 0.44), L.roofBaseY, 0);
    animGroup.add(g);
  }
  gableGeo.dispose();

  // 4. Elevated secondary clerestory rainfly canopy + ridge pole + brass finials
  const upperRainfly = markNamedPart(makeMesh(
    'tent_upper_rainfly',
    makeFlaredRoof(L.rainflyW, L.rainflyPitch, L.rainflyD, 0.08 * S, 0.06 * S, { ridgeAxis: 'x' }),
    matFly
  ));
  upperRainfly.position.set(0, L.roofBaseY + L.pitchH - 0.12 * S + L.rainflyLift, 0);
  animGroup.add(upperRainfly);

  // 4 timber vent riser struts supporting the upper rainfly
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rx = sx * (L.rainflyW * 0.38);
      const rz = sz * (L.rainflyD * 0.32);
      const yBot = L.roofBaseY + evalFlaredRoofY(rx, rz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
      const yTop = L.roofBaseY + L.pitchH - 0.12 * S + L.rainflyLift + evalFlaredRoofY(rx, rz, L.rainflyW, L.rainflyPitch, L.rainflyD, 0.06 * S, 'x');
      makeStrutBetween(
        `rainfly_riser_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [rx, yBot, rz], [rx, yTop, rz],
        0.028 * S, matWood, { parent: animGroup, embed: 0.04 * S }
      );
    }
  }

  const ridgeBeam = makeMesh(
    'tent_ridge_pole',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rainflyW + 0.24 * S, 0.11 * S, 0.11 * S, 0.025 * S, 2, 2.5)),
    matWood
  );
  const ridgeY = L.roofBaseY + L.pitchH - 0.12 * S + L.rainflyLift + L.rainflyPitch + 0.03 * S;
  ridgeBeam.position.set(0, ridgeY, 0);
  animGroup.add(ridgeBeam);

  const finialGeo = makeLatheProfile([
    [0, 0], [L.rFinial * 0.72, 0.02 * S], [L.rFinial * 0.55, 0.07 * S],
    [L.rFinial, 0.13 * S], [L.rFinial * 0.78, 0.19 * S], [0, 0.23 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`tent_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.rainflyW * 0.5 + 0.08 * S), ridgeY, 0);
    fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // 5. Recessed front vestibule entrance + tied-back rolled flaps + front sun-awning canopy
  const entryRecess = markNamedPart(makeMesh(
    'tent_front_vestibule',
    makeRecessedPanel(1.24 * S, 1.46 * S, 0.26 * S, 0.11 * S, 0.20 * S, 0.022 * S),
    matWood
  ));
  entryRecess.position.set(0, L.wallBaseY + 0.74 * S, L.wallD * 0.5 + 0.02 * S);
  animGroup.add(entryRecess);

  const innerBacking = makeMesh(
    'tent_interior_backing',
    makeRoundedBox(1.02 * S, 1.24 * S, 0.04 * S, 0.01 * S, 1, 2.6),
    matInterior
  );
  innerBacking.position.set(0, L.wallBaseY + 0.74 * S, L.wallD * 0.5 - 0.02 * S);
  animGroup.add(innerBacking);

  // Subtle warm interior hearth/lamp glow pane inside vestibule
  const innerWarmGlow = makeMesh(
    'tent_interior_glow_pane',
    makeRoundedBox(0.56 * S, 0.62 * S, 0.03 * S, 0.01 * S, 1, 2.6),
    matGlow, false
  );
  innerWarmGlow.position.set(0, L.wallBaseY + 0.86 * S, L.wallD * 0.5 + 0.005 * S);
  animGroup.add(innerWarmGlow);

  // Rolled-back doorway canvas flaps with leather cinch bands
  const strapGeo = new THREE.TorusGeometry(0.105 * S, 0.018 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const flapGeo = makeTaperedTube(
      [
        [sx * 0.52 * S, L.wallBaseY + 1.42 * S, L.wallD * 0.5 + 0.12 * S],
        [sx * 0.68 * S, L.wallBaseY + 0.82 * S, L.wallD * 0.5 + 0.15 * S],
        [sx * 0.62 * S, L.wallBaseY + 0.06 * S, L.wallD * 0.5 + 0.12 * S]
      ],
      [0.085 * S, 0.102 * S, 0.092 * S], 10, 10
    );
    const flap = makeMesh(`tent_door_flap_${sx > 0 ? 'l' : 'r'}`, flapGeo, matFly);
    animGroup.add(flap);
    flapGeo.dispose();

    const tie = makeMesh(`tent_door_tie_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
    tie.position.set(sx * 0.68 * S, L.wallBaseY + 0.82 * S, L.wallD * 0.5 + 0.15 * S);
    tie.rotation.x = Math.PI * 0.5;
    animGroup.add(tie);
  }
  strapGeo.dispose();

  // Front entrance sun-awning canopy projecting over the porch
  const awningW = 1.92 * S;
  const awningD = 1.08 * S;
  const awningGeo = makeSubdividedSheet(awningW, awningD, 0.055 * S, {
    segX: 10, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
    curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 4, centered: true
  });
  const frontAwning = markNamedPart(makeMesh('tent_front_awning', awningGeo, matFly));
  frontAwning.rotation.x = -Math.PI * 0.5 + 0.22;
  frontAwning.position.set(0, L.roofBaseY + 0.06 * S, L.roofD * 0.46 + awningD * 0.42);
  animGroup.add(frontAwning);
  awningGeo.dispose();

  const stakeGeo = makeLatheProfile([
    [0, 0], [L.rStake * 0.5, 0.03 * S], [L.rStake, 0.16 * S],
    [L.rStake * 1.4, 0.18 * S], [L.rStake * 1.4, 0.21 * S], [0, 0.22 * S]
  ], 8);

  const frontPoleZ = L.roofD * 0.46 + awningD * 0.82;
  const frontPoleTopY = L.roofBaseY - 0.06 * S;
  const frontStakeZ = Math.min(frontPoleZ + 0.42 * S, L.plinthD * 0.5 + 0.14 * S - 0.16 * S);
  for (const sx of [-1, 1]) {
    const px = sx * (awningW * 0.46);
    makeStrutBetween(
      `front_awning_pole_${sx > 0 ? 'l' : 'r'}`,
      [px, L.plinthH - 0.02 * S, frontPoleZ],
      [px, frontPoleTopY, frontPoleZ],
      L.rPole * 0.82, matWood, { parent: animGroup, embed: 0.03 * S }
    );
    const sxStake = sx * (awningW * 0.54);
    const stake = makeMesh(`front_stake_${sx > 0 ? 'l' : 'r'}`, stakeGeo, matBrass);
    stake.position.set(sxStake, L.plinthH - 0.04 * S, frontStakeZ);
    stake.rotation.x = -0.24;
    animGroup.add(stake);

    makeStrutBetween(
      `front_guyline_${sx > 0 ? 'l' : 'r'}`,
      [px, frontPoleTopY - 0.04 * S, frontPoleZ],
      [sxStake, L.plinthH + 0.12 * S, frontStakeZ],
      0.011 * S, matRope, { parent: animGroup, embed: 0.015 * S }
    );
  }

  // Front expedition emblem medallion + 512px compass crest decal
  const medallion = makeMesh(
    'tent_gable_medallion',
    bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.08 * S, 0.02 * S, 2, 2.5)),
    matWood
  );
  medallion.position.set(0, L.roofBaseY + 0.30 * S, L.roofD * 0.42);
  animGroup.add(medallion);

  const crestMat = makeCanvasDecal('mat_tent_expedition_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B2219', primaryColor: '#E6B84C', accentColor: pal.fly
    });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('BASECAMP 04', w * 0.5, h - 20, w - 48);
  }, { width: 512, height: 320, roughness: 0.36, metalness: 0.16 });
  mountSurfaceDecal('tent_expedition_badge', medallion, crestMat, [0.46 * S, 0.26 * S], {
    face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
  });

  // 6. Back-3/4 detail: rear screened vent window + propped shutter + rear guy-lines
  const rearWin = makeMesh(
    'tent_rear_vent_window',
    makeRecessedPanel(0.92 * S, 0.64 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S),
    matWood
  );
  rearWin.position.set(0, L.wallBaseY + 1.02 * S, -(L.wallD * 0.5 + 0.01 * S));
  rearWin.rotation.y = Math.PI;
  animGroup.add(rearWin);

  const rearGlow = makeMesh(
    'tent_rear_vent_glow',
    makeRoundedBox(0.72 * S, 0.44 * S, 0.03 * S, 0.008 * S, 1, 2.6),
    matGlow, false
  );
  rearGlow.position.set(0, L.wallBaseY + 1.02 * S, -(L.wallD * 0.5 + 0.02 * S));
  animGroup.add(rearGlow);

  const rearShutter = makeMesh(
    'tent_rear_shutter_flap',
    makeRoundedBox(0.96 * S, 0.06 * S, 0.56 * S, 0.015 * S, 1, 2.5),
    matFly
  );
  rearShutter.position.set(0, L.wallBaseY + 1.38 * S, -(L.wallD * 0.5 + 0.28 * S));
  rearShutter.rotation.x = -0.32;
  animGroup.add(rearShutter);

  const rearStakeZ = -(L.wallD * 0.5 + 0.68 * S);
  for (const sx of [-1, 1]) {
    const rpx = sx * (L.roofW * 0.42);
    const rsx = sx * (L.wallW * 0.46);
    const rStake = makeMesh(`rear_stake_${sx > 0 ? 'l' : 'r'}`, stakeGeo, matBrass);
    rStake.position.set(rsx, L.plinthH - 0.04 * S, rearStakeZ);
    rStake.rotation.x = 0.24;
    animGroup.add(rStake);

    makeStrutBetween(
      `rear_guyline_${sx > 0 ? 'l' : 'r'}`,
      [rpx, L.roofBaseY + 0.04 * S, -L.roofD * 0.46],
      [rsx, L.plinthH + 0.12 * S, rearStakeZ],
      0.011 * S, matRope, { parent: animGroup, embed: 0.015 * S }
    );
  }

  // 7. Modular cantilevered side canopy wings (0, 1, or 2 wings)
  const wingSides = sideCanopyWings >= 2 ? [1, -1] : (sideCanopyWings === 1 ? [1] : []);
  for (const sgn of wingSides) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wingDepth = L.wallD * 0.88;
    const innerX = sgn * (L.wallW * 0.48);
    const outerX = sgn * (L.wallW * 0.48 + L.wingSpan);
    const midX = (innerX + outerX) * 0.5;
    const wingTopY = L.roofBaseY + 0.10 * S;
    const wingOuterY = L.roofBaseY - 0.26 * S;
    const wingMidY = (wingTopY + wingOuterY) * 0.5;
    const wingTiltZ = -sgn * Math.atan2(wingTopY - wingOuterY, L.wingSpan);

    const wingGeo = makeSubdividedSheet(L.wingSpan + 0.16 * S, wingDepth, 0.052 * S, {
      segX: 10, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
      curveZ: 0.05 * S, pleatAmp: 0.014 * S, pleatCount: 3, centered: true
    });
    const wingMesh = markNamedPart(makeMesh(`tent_wing_canopy_${tag}`, wingGeo, matCanvas));
    wingMesh.position.set(midX, wingMidY, 0);
    wingMesh.rotation.set(-Math.PI * 0.5, 0, wingTiltZ);
    animGroup.add(wingMesh);
    wingGeo.dispose();

    const trimBar = makeMesh(
      `tent_wing_valance_${tag}`,
      makeRoundedBox(0.055 * S, 0.14 * S, wingDepth + 0.02 * S, 0.014 * S, 1, 2.5),
      matFly
    );
    trimBar.position.set(outerX, wingOuterY - 0.06 * S, 0);
    animGroup.add(trimBar);

    const stakeX = sgn * Math.min(
      Math.abs(outerX) + 0.22 * S,
      L.plinthW * 0.5 + sgn * L.plinthOffsetX - 0.16 * S
    );
    for (const sz of [-1, 1]) {
      const pz = sz * (wingDepth * 0.44);
      makeStrutBetween(
        `wing_pole_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [outerX, L.plinthH - 0.02 * S, pz],
        [outerX, wingOuterY + 0.04 * S, pz],
        L.rPole * 0.84, matWood, { parent: animGroup, embed: 0.03 * S }
      );
      const cap = makeMesh(`wing_pole_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, new THREE.SphereGeometry(L.rPole * 1.15, 8, 6), matBrass);
      cap.position.set(outerX, wingOuterY + 0.06 * S, pz);
      animGroup.add(cap);

      const wStake = makeMesh(`wing_stake_${tag}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matBrass);
      wStake.position.set(stakeX, L.plinthH - 0.04 * S, pz);
      wStake.rotation.z = sgn * 0.24;
      animGroup.add(wStake);

      makeStrutBetween(
        `wing_guyline_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [outerX, wingOuterY - 0.02 * S, pz],
        [stakeX, L.plinthH + 0.12 * S, pz],
        0.011 * S, matRope, { parent: animGroup, embed: 0.015 * S }
      );
    }

    // Diagonal brace under wing eave
    makeStrutBetween(
      `wing_eave_brace_${tag}`,
      [innerX, L.wallBaseY + L.wallH * 0.65, 0],
      [midX, wingMidY, 0],
      0.032 * S, matWood, { parent: animGroup, embed: 0.03 * S }
    );
  }
  stakeGeo.dispose();

  // 8. Hanging brass storm lantern under front awning (asymmetric +X offset)
  const lantX = awningW * 0.24;
  const lantTopY = frontPoleTopY + 0.02 * S;
  const lantZ = frontPoleZ - 0.22 * S;
  makeStrutBetween(
    'lantern_hang_hook',
    [lantX, lantTopY + 0.06 * S, lantZ],
    [lantX, lantTopY - 0.16 * S, lantZ],
    0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S }
  );

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.25, 0.01 * S], [L.rLantern * 1.05, 0.04 * S],
    [L.rLantern * 0.45, 0.09 * S], [0, 0.11 * S]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('tent_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lantX, lantTopY - 0.25 * S, lantZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.88, 0.08 * S],
    [L.rLantern * 0.74, 0.16 * S], [0, 0.16 * S]
  ], 12);
  const lanternGlass = makeMesh('tent_lantern_core', lanternGlassGeo, matGlow, false);
  lanternGlass.position.set(lantX, lantTopY - 0.41 * S, lantZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.95, 0], [L.rLantern * 1.08, 0.035 * S],
    [L.rLantern * 0.82, 0.065 * S], [0, 0.065 * S]
  ], 12);
  const lanternBase = makeMesh('tent_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lantX, lantTopY - 0.47 * S, lantZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // 9. Optional expedition camp gear: skinned pennant flag, supply crate, bedroll, field stool
  if (hasCampGear) {
    // Asymmetric tall expedition flagpole + skinned wind-fluttering pennant
    const flagPoleX = L.deckW * 0.46;
    const flagPoleZ = L.deckD * 0.44;
    const flagPoleH = L.rainflyTopY + 0.55 * S;
    makeStrutBetween(
      'expedition_flagpole',
      [flagPoleX, L.plinthH - 0.02 * S, flagPoleZ],
      [flagPoleX, flagPoleH, flagPoleZ],
      0.034 * S, matWood, { parent: animGroup, embed: 0.04 * S }
    );
    const poleFinial = makeMesh('flagpole_finial', new THREE.SphereGeometry(0.052 * S, 10, 8), matBrass);
    poleFinial.position.set(flagPoleX, flagPoleH + 0.02 * S, flagPoleZ);
    animGroup.add(poleFinial);

    const flagW = 0.76 * S;
    const flagH = 0.36 * S;
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.012 * S, {
      segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.75,
      curveZ: 0.05 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
    });
    flagGeo.translate(flagW * 0.5 + 0.02 * S, -flagH * 0.5, 0);
    const flagRig = bindAutoSkinByAxis('flag_pennant', flagGeo, matFly, {
      boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
    });
    flagRig.group.position.set(flagPoleX, flagPoleH - 0.14 * S, flagPoleZ);
    flagRig.mesh.receiveShadow = false;
    flagGeo.dispose();

    // Wooden supply crate + stencil decal (clamped inside plinth)
    const crateW = 0.58 * S;
    const crateH = 0.42 * S;
    const crateD = 0.44 * S;
    const crateX = sideCanopyWings >= 1 ? (L.wallW * 0.5 + 0.58 * S) : (L.wallW * 0.36);
    const crateZ = sideCanopyWings >= 1 ? 0.24 * S : (L.wallD * 0.5 + 0.52 * S);
    const crateBaseY = sideCanopyWings >= 1 ? L.plinthH : L.deckTopY;
    const crate = markNamedPart(makeMesh(
      'camp_supply_crate',
      bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.025 * S, 2, 2.5)),
      matWood
    ));
    crate.position.set(crateX, crateBaseY + crateH * 0.5 - 0.01 * S, crateZ);
    crate.rotation.y = (rand() - 0.5) * 0.12;
    animGroup.add(crate);

    const crateDecalMat = makeCanvasDecal('mat_crate_stencil', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#523420';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('EXPEDITION', w * 0.5, h * 0.38, w - 44);
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.fillText('SUPPLY KIT', w * 0.5, h * 0.70, w - 44);
    }, { width: 256, height: 160, roughness: 0.48, metalness: 0.06 });
    mountSurfaceDecal('crate_front_stencil', crate, crateDecalMat, [crateW * 0.76, crateH * 0.62], {
      face: '+z', surfaceOffset: 0.006 * S, parent: crate
    });

    // Rolled canvas bedroll resting cleanly beside the crate (sum-of-radii spaced)
    const bedrollLen = 0.58 * S;
    const bedrollGeo = makeLatheProfile([
      [0, -bedrollLen * 0.5], [L.rBedroll, -bedrollLen * 0.5],
      [L.rBedroll * 1.04, 0], [L.rBedroll, bedrollLen * 0.5], [0, bedrollLen * 0.5]
    ], 12);
    const bedroll = markNamedPart(makeMesh('camp_bedroll', bedrollGeo, matFly));
    const bedX = crateX;
    const bedZ = crateZ - (crateD * 0.5 + L.rBedroll + 0.12 * S);
    bedroll.position.set(bedX, crateBaseY + L.rBedroll - 0.01 * S, bedZ);
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.rotation.y = 0.18;
    animGroup.add(bedroll);
    bedrollGeo.dispose();

    const cinchGeo = new THREE.TorusGeometry(L.rBedroll * 1.03, 0.014 * S, 8, 14);
    for (const dx of [-0.15 * S, 0.15 * S]) {
      const cinch = makeMesh(`bedroll_strap_${dx > 0 ? 'l' : 'r'}`, cinchGeo, matLeather);
      cinch.position.set(bedX + dx, crateBaseY + L.rBedroll - 0.01 * S, bedZ);
      cinch.rotation.y = Math.PI * 0.5 + 0.18;
      animGroup.add(cinch);
    }
    cinchGeo.dispose();

    // Compact folding field table on right side (-X) when 2nd wing or porch space exists
    const tableX = sideCanopyWings >= 2 ? -(L.wallW * 0.5 + 0.56 * S) : -(L.wallW * 0.34);
    const tableZ = sideCanopyWings >= 2 ? 0.16 * S : (L.wallD * 0.5 + 0.52 * S);
    const tableBaseY = sideCanopyWings >= 2 ? L.plinthH : L.deckTopY;
    const tableH = 0.56 * S;
    const tableTop = markNamedPart(makeMesh(
      'camp_field_table_top',
      bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.055 * S, 0.48 * S, 0.016 * S, 1, 2.5)),
      matWood
    ));
    tableTop.position.set(tableX, tableBaseY + tableH, tableZ);
    animGroup.add(tableTop);

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `field_table_leg_a_${sx > 0 ? 'l' : 'r'}`,
        [tableX + sx * 0.26 * S, tableBaseY - 0.01 * S, tableZ - 0.16 * S],
        [tableX + sx * 0.26 * S, tableBaseY + tableH, tableZ + 0.16 * S],
        0.022 * S, matWood, { parent: animGroup, embed: 0.015 * S }
      );
      makeStrutBetween(
        `field_table_leg_b_${sx > 0 ? 'l' : 'r'}`,
        [tableX + sx * 0.26 * S, tableBaseY - 0.01 * S, tableZ + 0.16 * S],
        [tableX + sx * 0.26 * S, tableBaseY + tableH, tableZ - 0.16 * S],
        0.022 * S, matWood, { parent: animGroup, embed: 0.015 * S }
      );
    }

    // Brass camp mug on the field table
    const mugGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.052 * S, 0.11 * S], [0.044 * S, 0.11 * S], [0, 0.095 * S]
    ], 10);
    const mug = makeMesh('camp_brass_mug', mugGeo, matBrass);
    mug.position.set(tableX + 0.14 * S, tableBaseY + tableH + 0.022 * S, tableZ + 0.06 * S);
    animGroup.add(mug);
    mugGeo.dispose();
  }

  // 10. Standard sockets & analytical colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, frontPoleZ + 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.rainflyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.deckTopY, 0.15 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.wallW * 0.5 + 0.55 * S, L.plinthH, 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinth, wallMesh], {
    name: 'col_tent_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([mainRoof, upperRainfly], {
    name: 'col_tent_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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