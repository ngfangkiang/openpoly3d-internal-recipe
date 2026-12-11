// Asset: farm_wooden_cart | Pack: farm | OpenPoly3D V1.0 Recipe
// Stylized two-wheeled wooden farm cart with spoked iron-rimmed wheels, hinged rear tailgate, curved pull shafts, harvest cargo, and hanging brass lantern.
export const meta = {
  id: 'farm_wooden_cart',
  name: 'Farm Wooden Cart',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cargo_container', 'customizable_colorway', 'night_lantern'],
  sceneTags: ['farm', 'cart', 'wooden', 'wagon', 'harvest', 'rural', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front hitch yoke between pull shafts for draft animal or handler',
    roof_mount: 'Upper lantern post mount for hanging light or farm banner',
    cargo_slot_1: 'Front center of cart bed for hay bales, sacks, or harvest crates',
    cargo_slot_2: 'Rear center of cart bed for pumpkins, barrels, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_oak',
      options: ['harvest_oak', 'barn_crimson', 'weathered_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bedLength: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.32,
      max: 1.88,
      step: 0.14
    },
    hasHarvestCargo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tailgateOpen: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Oak Loaded',
      values: { colorway: 'harvest_oak', accentColor: '', bedLength: 1.56, hasHarvestCargo: true, tailgateOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Pine',
      values: { colorway: 'weathered_pine', accentColor: '', bedLength: 1.32, hasHarvestCargo: false, tailgateOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Harvest',
      values: { colorway: 'barn_crimson', accentColor: '', bedLength: 1.88, hasHarvestCargo: true, tailgateOpen: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Lit Dusk Cart',
      values: { colorway: 'harvest_oak', accentColor: '#FF9E2C', bedLength: 1.60, hasHarvestCargo: true, tailgateOpen: 0.25, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Unloading Barn Cart',
      values: { colorway: 'barn_crimson', accentColor: '#FFBE42', bedLength: 1.74, hasHarvestCargo: false, tailgateOpen: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'farm_wooden_barn',
    'farm_hay_bale_stack',
    'farm_pumpkin_patch',
    'farm_water_well'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_oak', 'barn_crimson', 'weathered_pine'], 'harvest_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bedLength = clamp(options.bedLength, 1.32, 1.88, 1.56);
  const hasHarvestCargo = options.hasHarvestCargo !== undefined ? Boolean(options.hasHarvestCargo) : true;
  const tailgateOpen = clamp(options.tailgateOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, bedLength, hasHarvestCargo, tailgateOpen, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    harvest_oak:    { wood: '#9C6B3F', darkWood: '#6E4726', trim: '#3A414A', brass: '#D4A24C', signBg: '#5C3A1E', lantern: '#FF9E2C' },
    barn_crimson:   { wood: '#A8423B', darkWood: '#5E3922', trim: '#343A42', brass: '#DFB054', signBg: '#4E221E', lantern: '#FFAE38' },
    weathered_pine: { wood: '#B08D63', darkWood: '#765D42', trim: '#464E58', brass: '#C89B4C', signBg: '#564736', lantern: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_oak;
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const rWheel = 0.44 * S;
  const bedW = 1.08 * S;
  const bedL = bedLength * S;
  const bedThick = 0.068 * S;
  const axleY = rWheel;
  const axleZ = -0.06 * S;
  const bedY = axleY + 0.145 * S;
  const sideH = 0.46 * S;
  const sideFlare = 0.085;
  const trackHalfW = bedW * 0.5 + 0.135 * S;
  const shaftLen = 0.94 * S;
  const tailgateH = sideH * 0.92;
  const tailgateThick = 0.044 * S;
  const tailgatePivotY = bedY + 0.025 * S;
  const tailgatePivotZ = -bedL * 0.5 + 0.015 * S;

  const L = strictLayout({
    S, rWheel, wheelThick: 0.082 * S, rHub: 0.095 * S,
    bedW, bedL, bedThick, axleY, axleZ, bedY, sideH, sideFlare,
    trackHalfW, shaftLen, tailgateH, tailgateThick, tailgatePivotY, tailgatePivotZ,
    hasHarvestCargo
  });

  const matWoodMain = makeMat('mat_cart_wood_main', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.trim, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_x'
  });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
  });
  const matHay = makeMat('mat_cart_hay', 'primary_surface', {
    color: '#D8B152', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matRope = makeMat('mat_cart_rope', 'cloth_accent', {
    color: '#B89B6A', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPumpkin = makeMat('mat_cart_pumpkin', 'organic_skin', {
    color: '#E07228', roughness: 0.46, metalness: 0.02
  });
  const matApple = makeMat('mat_cart_apple', 'organic_skin', {
    color: '#C93B4B', roughness: 0.36, metalness: 0.04
  });
  const matStem = makeMat('mat_cart_stem', 'wood_natural', {
    color: '#4E6B32', roughness: 0.82, metalness: 0.02
  });
  const matGlass = makeMat('mat_cart_lantern_glass', 'glass_clear', {
    color: '#FFECC8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
  });
  const matLanternCore = makeMat('mat_cart_lantern_core', 'emissive_core', {
    color: lanternHex, roughness: 0.14, metalness: 0.05,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.24,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB054';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OAKRIDGE FARM', w * 0.5, h * 0.40, w - 90);
    ctx2d.fillStyle = '#DFB054';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('EST. HARVEST CO.', w * 0.5, h * 0.68, w - 120);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.06 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_oak;
    const lx = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_cart_wood_main) matByName.mat_cart_wood_main.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.darkWood);
    if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.trim);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.trim);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_lantern_core) {
      matByName.mat_cart_lantern_core.color.set(lx);
      setDayEmissive(matByName.mat_cart_lantern_core, lx, 0.24);
      setNightEmissive(matByName.mat_cart_lantern_core, lx, 1.65);
    }
  });

  const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
    role: 'cart_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-6, 6] }
  }));

  // ---- Undercarriage, Axle Beam, Stringers & Resting Front Prop Leg ----
  const axleBeam = markNamedPart(makeMesh(
    'cart_axle_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2 + 0.08 * S, 0.095 * S, 0.095 * S, 0.018 * S, 2, 2.5)),
    matWoodDark
  ));
  axleBeam.position.set(0, L.axleY, L.axleZ);
  chassisPivot.add(axleBeam);

  const bolsterBlock = makeMesh(
    'cart_axle_bolster',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.92, 0.075 * S, 0.13 * S, 0.016 * S, 2, 2.5)),
    matWoodDark
  );
  bolsterBlock.position.set(0, L.axleY + 0.068 * S, L.axleZ);
  chassisPivot.add(bolsterBlock);

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.12 * S, 0.010 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const strap = makeMesh(`cart_axle_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sgn * L.bedW * 0.36, L.axleY + 0.032 * S, L.axleZ);
    chassisPivot.add(strap);

    const stringer = makeMesh(
      `cart_stringer_${sgn > 0 ? 'l' : 'r'}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.078 * S, L.bedL * 0.96, 0.014 * S, 2, 2.5)),
      matWoodDark
    );
    stringer.position.set(sgn * L.bedW * 0.36, L.bedY - 0.048 * S, 0);
    chassisPivot.add(stringer);
  }
  strapGeo.dispose();

  for (const [tag, zPos] of [['front', L.bedL * 0.42], ['rear', -L.bedL * 0.42]]) {
    const cross = makeMesh(
      `cart_crossbeam_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.96, 0.064 * S, 0.082 * S, 0.012 * S, 2, 2.5)),
      matWoodDark
    );
    cross.position.set(0, L.bedY - 0.052 * S, zPos);
    chassisPivot.add(cross);
  }

  const standZ = L.bedL * 0.42;
  const standTopY = L.bedY - 0.05 * S;
  const standLeg = markNamedPart(makeMesh(
    'cart_front_stand_leg',
    bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, standTopY, 0.072 * S, 0.014 * S, 2, 2.5, 0.88)),
    matWoodDark
  ));
  standLeg.position.set(0, standTopY * 0.5, standZ);
  const standFoot = makeMesh(
    'cart_front_stand_foot',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.14 * S, 0.012 * S, 2, 2.4)),
    matWoodDark
  );
  standFoot.position.set(0, 0.021 * S, standZ);
  makeStrutBetween('cart_stand_brace', [0, standTopY * 0.38, standZ], [0, L.bedY - 0.05 * S, standZ - 0.24 * S], 0.024 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
  chassisPivot.add(standLeg, standFoot);

  // ---- Planked Wooden Bed & Perimeter Sill ----
  const plankCount = 5;
  const plankW = (L.bedW - 0.06 * S) / plankCount - 0.008 * S;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.bedThick, L.bedL - 0.02 * S, 0.012 * S, 2, 2.45));
  for (let i = 0; i < plankCount; i++) {
    const px = -((plankCount - 1) * 0.5) * (plankW + 0.008 * S) + i * (plankW + 0.008 * S);
    const plank = makeMesh(`cart_bed_plank_${i + 1}`, plankGeo, matWoodMain);
    plank.position.set(px, L.bedY + (rand() - 0.5) * 0.004 * S, 0);
    plank.rotation.z = (rand() - 0.5) * 0.012;
    chassisPivot.add(plank);
  }
  plankGeo.dispose();

  const sillFront = makeMesh('cart_sill_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.03 * S, L.bedThick + 0.016 * S, 0.062 * S, 0.012 * S, 2, 2.5)), matWoodDark);
  sillFront.position.set(0, L.bedY + 0.004 * S, L.bedL * 0.5 - 0.022 * S);
  const sillRear = makeMesh('cart_sill_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.03 * S, L.bedThick + 0.014 * S, 0.056 * S, 0.012 * S, 2, 2.5)), matWoodDark);
  sillRear.position.set(0, L.bedY + 0.002 * S, -L.bedL * 0.5 + 0.020 * S);
  chassisPivot.add(sillFront, sillRear);

  // ---- Flared Slatted Side Rails, Corner Stakes, Front Headboard & Hardware ----
  const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.sideH + 0.08 * S, 0.054 * S, 0.012 * S, 2, 2.5));
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.098 * S, L.bedL + 0.01 * S, 0.010 * S, 2, 2.45));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const stakeZs = [-L.bedL * 0.46, -L.bedL * 0.15, L.bedL * 0.15, L.bedL * 0.46];

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const sideSill = makeMesh(`cart_sill_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.bedThick + 0.016 * S, L.bedL + 0.02 * S, 0.012 * S, 2, 2.5)), matWoodDark);
    sideSill.position.set(sgn * (L.bedW * 0.5 - 0.014 * S), L.bedY + 0.004 * S, 0);
    chassisPivot.add(sideSill);

    for (let si = 0; si < stakeZs.length; si++) {
      const st = makeMesh(`cart_stake_${sideTag}_${si + 1}`, stakeGeo, matWoodDark);
      const midY = L.bedY + L.sideH * 0.5;
      st.position.set(sgn * (L.bedW * 0.5 + Math.sin(L.sideFlare) * L.sideH * 0.42), midY, stakeZs[si]);
      st.rotation.z = -sgn * L.sideFlare;
      chassisPivot.add(st);
    }

    for (let ri = 0; ri < 3; ri++) {
      const hFrac = 0.22 + ri * 0.34;
      const ry = L.bedY + L.sideH * hFrac;
      const rx = sgn * (L.bedW * 0.5 + Math.sin(L.sideFlare) * L.sideH * hFrac + 0.022 * S);
      const slat = makeMesh(`cart_side_slat_${sideTag}_${ri + 1}`, slatGeo, matWoodMain);
      slat.position.set(rx, ry, 0);
      slat.rotation.z = -sgn * L.sideFlare;
      chassisPivot.add(slat);
    }

    for (const sz of [-1, 1]) {
      const brk = makeMesh(`cart_corner_bracket_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      brk.position.set(sgn * (L.bedW * 0.5 + 0.004 * S), L.bedY + 0.018 * S, sz * (L.bedL * 0.5 - 0.012 * S));
      const riv = makeMesh(`cart_corner_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sgn * (L.bedW * 0.5 + 0.036 * S), L.bedY + 0.024 * S, sz * (L.bedL * 0.5 - 0.012 * S));
      chassisPivot.add(brk, riv);
    }

    const plateY = L.bedY + L.sideH * 0.56;
    const plateX = sgn * (L.bedW * 0.5 + Math.sin(L.sideFlare) * L.sideH * 0.56 + 0.048 * S);
    const namePlaque = makeMesh(`cart_nameplate_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.22 * S, 0.44 * S, 0.008 * S, 1, 2.6)), matWoodDark);
    namePlaque.position.set(plateX, plateY, 0);
    namePlaque.rotation.z = -sgn * L.sideFlare;
    chassisPivot.add(namePlaque);
    mountSurfaceDecal(`cart_sign_decal_${sideTag}`, namePlaque, matSignDecal, [0.40 * S, 0.19 * S], {
      face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });
  }
  stakeGeo.dispose(); slatGeo.dispose(); bracketGeo.dispose();

  const headPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.02 * S, 0.105 * S, 0.042 * S, 0.010 * S, 2, 2.45));
  for (let hi = 0; hi < 3; hi++) {
    const hp = makeMesh(`cart_headboard_plank_${hi + 1}`, headPlankGeo, matWoodMain);
    hp.position.set(0, L.bedY + 0.095 * S + hi * 0.145 * S, L.bedL * 0.5 - 0.018 * S);
    chassisPivot.add(hp);
  }
  headPlankGeo.dispose();

  // ---- Articulated Rear Tailgate (Zeroed Pivot + Offset Sink) ----
  const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.tailgatePivotY, L.tailgatePivotZ], {
    role: 'tailgate_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: tailgateOpen
  }));
  const tgOpenRad = -tailgateOpen * 1.48;
  const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_open_offset', { rot: [tgOpenRad, 0, 0] });

  const tgPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, 0.098 * S, L.tailgateThick, 0.010 * S, 2, 2.45));
  for (let ti = 0; ti < 3; ti++) {
    const tp = makeMesh(`cart_tailgate_plank_${ti + 1}`, tgPlankGeo, matWoodMain);
    tp.position.set(0, 0.068 * S + ti * 0.132 * S, 0);
    tailgateOffset.add(tp);
  }
  tgPlankGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.tailgateH, 0.018 * S, 0.006 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hs = makeMesh(`cart_tailgate_strap_${tag}`, hingeStrapGeo, matIron);
    hs.position.set(sgn * (L.bedW * 0.34), L.tailgateH * 0.48, -L.tailgateThick * 0.5 - 0.005 * S);
    const hr = makeMesh(`cart_tailgate_rivet_${tag}`, rivetGeo, matBrass);
    hr.position.set(sgn * (L.bedW * 0.34), L.tailgateH * 0.84, -L.tailgateThick * 0.5 - 0.014 * S);
    tailgateOffset.add(hs, hr);

    const cleatY = L.tailgateH * 0.86;
    const postTopX = sgn * (L.bedW * 0.5 + Math.sin(L.sideFlare) * L.sideH * 0.86);
    const postTopY = L.bedY + L.sideH * 0.86;
    const postTopZ = -L.bedL * 0.46;
    const worldCleatY = L.tailgatePivotY + cleatY * Math.cos(tgOpenRad);
    const worldCleatZ = L.tailgatePivotZ + cleatY * Math.sin(tgOpenRad);
    makeStrutBetween(`cart_tailgate_chain_${tag}`, [postTopX, postTopY, postTopZ], [sgn * (L.bedW * 0.46), worldCleatY, worldCleatZ], 0.012 * S, matIron, { parent: chassisPivot, embed: 0.014 * S });
  }
  hingeStrapGeo.dispose();
  rivetGeo.dispose();

  const tgHandle = makeMesh('cart_tailgate_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.8)), matIron);
  tgHandle.position.set(0, L.tailgateH * 0.82, -L.tailgateThick * 0.5 - 0.022 * S);
  tailgateOffset.add(tgHandle);

  // ---- Curved Front Pull Shafts & Hitch Yoke ----
  const hitchRingGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 8, 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xBase = sgn * L.bedW * 0.36;
    const xTip = sgn * L.bedW * 0.32;
    const shaftPts = [
      [xBase, L.bedY - 0.048 * S, L.bedL * 0.28],
      [xBase, L.bedY - 0.035 * S, L.bedL * 0.5 + L.shaftLen * 0.25],
      [xTip, L.bedY + 0.035 * S, L.bedL * 0.5 + L.shaftLen * 0.68],
      [xTip, L.bedY + 0.095 * S, L.bedL * 0.5 + L.shaftLen]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.038 * S, 0.035 * S, 0.030 * S, 0.024 * S], 14, 8, {
      profile: 'rect', normalHint: [0, 1, 0], capEnds: true
    });
    chassisPivot.add(markNamedPart(makeMesh(`cart_pull_shaft_${tag}`, shaftGeo, matWoodDark)));
    shaftGeo.dispose();

    const ring = makeMesh(`cart_hitch_ring_${tag}`, hitchRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(xTip, L.bedY + 0.055 * S, L.bedL * 0.5 + L.shaftLen * 0.88);
    chassisPivot.add(ring);
  }
  hitchRingGeo.dispose();

  makeStrutBetween(
    'cart_yoke_crossbar',
    [-L.bedW * 0.33, L.bedY + 0.025 * S, L.bedL * 0.5 + L.shaftLen * 0.62],
    [L.bedW * 0.33, L.bedY + 0.025 * S, L.bedL * 0.5 + L.shaftLen * 0.62],
    0.026 * S, matWoodDark, { parent: chassisPivot, embed: 0.022 * S }
  );

  // ---- Two Spoked Wooden Wheels (Zeroed Pivots, Radial-X AO) ----
  const tireHalfW = L.wheelThick * 0.5;
  const rInnerRim = L.rWheel - 0.068 * S;
  const ironTireGeo = makeLatheProfile([
    [L.rWheel - 0.018 * S, -tireHalfW - 0.004 * S],
    [L.rWheel, -tireHalfW - 0.004 * S],
    [L.rWheel, tireHalfW + 0.004 * S],
    [L.rWheel - 0.018 * S, tireHalfW + 0.004 * S],
    [L.rWheel - 0.018 * S, -tireHalfW - 0.004 * S]
  ], 24);
  ironTireGeo.rotateZ(Math.PI * 0.5);

  const woodFelloeGeo = makeLatheProfile([
    [rInnerRim, -tireHalfW],
    [L.rWheel - 0.014 * S, -tireHalfW],
    [L.rWheel - 0.014 * S, tireHalfW],
    [rInnerRim, tireHalfW],
    [rInnerRim, -tireHalfW]
  ], 24);
  woodFelloeGeo.rotateZ(Math.PI * 0.5);

  const hubGeo = makeLatheProfile([
    [0, -0.095 * S], [0.068 * S, -0.095 * S], [L.rHub, -0.055 * S],
    [L.rHub, 0.055 * S], [0.068 * S, 0.095 * S], [0, 0.095 * S]
  ], 16);
  hubGeo.rotateZ(Math.PI * 0.5);

  const spokeLen = rInnerRim - L.rHub + 0.04 * S;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, spokeLen, 0.036 * S, 0.008 * S, 1, 2.6));
  const capGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.042 * S, 10);
  capGeo.rotateZ(Math.PI * 0.5);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.axleY, L.axleZ], {
      role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    wPivot.add(
      makeMesh(`wheel_tire_${side}`, ironTireGeo, matWheelIron),
      makeMesh(`wheel_felloe_${side}`, woodFelloeGeo, matWheelWood),
      makeMesh(`wheel_hub_${side}`, hubGeo, matWheelWood)
    );

    const hubCap = makeMesh(`wheel_cap_${side}`, capGeo, matBrass);
    hubCap.position.set(sgn * 0.10 * S, 0, 0);
    wPivot.add(hubCap);

    const spokeCount = 8;
    const spokeMidR = (L.rHub + rInnerRim) * 0.5;
    for (let k = 0; k < spokeCount; k++) {
      const ang = (k / spokeCount) * Math.PI * 2;
      const sp = makeMesh(`wheel_spoke_${side}_${k + 1}`, spokeGeo, matWheelWood);
      sp.position.set(0, Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR);
      sp.rotation.x = ang;
      wPivot.add(sp);
    }
  }
  ironTireGeo.dispose(); woodFelloeGeo.dispose(); hubGeo.dispose(); spokeGeo.dispose(); capGeo.dispose();

  // ---- Hero Asymmetric Accent: Hanging Brass Farm Lantern (Right Front Post) ----
  const postBaseX = -(L.bedW * 0.5 + 0.036 * S);
  const postBaseY = L.bedY + L.sideH * 0.72;
  const postBaseZ = L.bedL * 0.46;
  const crookPts = [
    [postBaseX, postBaseY, postBaseZ],
    [postBaseX - 0.04 * S, postBaseY + 0.34 * S, postBaseZ + 0.04 * S],
    [postBaseX - 0.10 * S, postBaseY + 0.44 * S, postBaseZ + 0.14 * S],
    [postBaseX - 0.12 * S, postBaseY + 0.39 * S, postBaseZ + 0.20 * S]
  ];
  const crookGeo = makeTaperedTube(crookPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S], 12, 8, { capEnds: true });
  chassisPivot.add(markNamedPart(makeMesh('cart_lantern_post', crookGeo, matIron)));
  crookGeo.dispose();

  const lanX = postBaseX - 0.12 * S;
  const lanTopY = postBaseY + 0.34 * S;
  const lanZ = postBaseZ + 0.20 * S;
  makeStrutBetween('cart_lantern_chain', [lanX, postBaseY + 0.39 * S, lanZ], [lanX, lanTopY, lanZ], 0.008 * S, matIron, { parent: chassisPivot, embed: 0.010 * S });

  const lanCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.042 * S, 0.042 * S], [0.018 * S, 0.062 * S], [0, 0.068 * S]], 10);
  const lanCap = markNamedPart(makeMesh('cart_lantern_cap', lanCapGeo, matBrass));
  lanCap.position.set(lanX, lanTopY - 0.062 * S, lanZ);
  const lanBase = makeMesh('cart_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.6)), matBrass);
  lanBase.position.set(lanX, lanTopY - 0.205 * S, lanZ);
  const lanGlass = makeMesh('cart_lantern_glass', makeRoundedBox(0.088 * S, 0.132 * S, 0.088 * S, 0.018 * S, 1, 2.4), matGlass, false);
  lanGlass.position.set(lanX, lanTopY - 0.128 * S, lanZ);
  const lanCore = makeMesh('cart_lantern_flame', makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 3 }), matLanternCore, false);
  lanCore.position.set(lanX, lanTopY - 0.135 * S, lanZ);
  chassisPivot.add(lanCap, lanBase, lanGlass, lanCore);
  lanCapGeo.dispose();

  // ---- Toggleable Harvest Cargo (Hay Bale, Produce Crate, Pumpkins & Grain Sack) ----
  if (L.hasHarvestCargo) {
    const floorTopY = L.bedY + L.bedThick * 0.5 - 0.008 * S;

    const hayW = 0.48 * S, hayH = 0.36 * S, hayD = 0.62 * S;
    const hayX = -0.18 * S, hayZ = 0.10 * S;
    const hayBale = markNamedPart(makeMesh('cargo_hay_bale', makeRoundedBox(hayW, hayH, hayD, 0.055 * S, 2, 2.2), matHay));
    hayBale.position.set(hayX, floorTopY + hayH * 0.5, hayZ);
    hayBale.rotation.y = 0.04;
    chassisPivot.add(hayBale);

    const tieOffs = [-0.16 * S, 0.16 * S];
    for (let ti = 0; ti < tieOffs.length; ti++) {
      const tz = hayZ + tieOffs[ti];
      const hw = hayW * 0.5 + 0.008 * S;
      const hh = hayH * 0.5 + 0.008 * S;
      const cy = floorTopY + hayH * 0.5;
      const tiePts = [
        [hayX - hw, cy - hh, tz], [hayX + hw, cy - hh, tz],
        [hayX + hw, cy + hh, tz], [hayX - hw, cy + hh, tz]
      ];
      const tieGeo = makeTaperedTube(tiePts, 0.012 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.6, normalHint: [0, 0, 1] });
      chassisPivot.add(makeMesh(`cargo_hay_twine_${ti + 1}`, tieGeo, matRope));
      tieGeo.dispose();
    }

    const crateW = 0.36 * S, crateH = 0.24 * S, crateD = 0.38 * S;
    const crateX = 0.24 * S, crateZ = 0.16 * S;
    const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.032 * S, crateH * 0.70, 0.010 * S, { upAxis: '+y' });
    const crateMesh = markNamedPart(makeMesh('cargo_produce_crate', crateGeo, matWoodMain));
    crateMesh.position.set(crateX, floorTopY + crateH * 0.5, crateZ);
    crateMesh.rotation.y = -0.06;
    chassisPivot.add(crateMesh);
    crateGeo.dispose();

    const appleGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.90, seed: 5 });
    for (const [ai, ax, ay, az] of [
      [1, -0.07, 0.16, -0.06], [2, 0.06, 0.16, -0.05],
      [3, -0.05, 0.16, 0.07], [4, 0.07, 0.16, 0.06], [5, 0.0, 0.23, 0.0]
    ]) {
      const ap = makeMesh(`cargo_apple_${ai}`, appleGeo, matApple);
      ap.position.set(crateX + ax * S, floorTopY + ay * S, crateZ + az * S);
      chassisPivot.add(ap);
    }
    appleGeo.dispose();

    for (const [pi, px, pz, rPump, yaw] of [
      [1, 0.19 * S, -L.bedL * 0.24, 0.16 * S, 0.4],
      [2, -0.22 * S, -L.bedL * 0.28, 0.125 * S, -0.6]
    ]) {
      const pGeo = makeSmoothBlob(rPump, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 5.0, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.12, seed: 11 + pi });
      const pump = markNamedPart(makeMesh(`cargo_pumpkin_${pi}`, pGeo, matPumpkin));
      pump.position.set(px, floorTopY + rPump * 0.74, pz);
      pump.rotation.y = yaw;
      chassisPivot.add(pump);
      pGeo.dispose();

      const stemGeo = makeTaperedTube(
        [[px, floorTopY + rPump * 1.42, pz], [px + 0.015 * S, floorTopY + rPump * 1.65, pz - 0.01 * S], [px + 0.032 * S, floorTopY + rPump * 1.78, pz - 0.02 * S]],
        [0.022 * S, 0.015 * S, 0.010 * S], 6, 6, { capEnds: true }
      );
      chassisPivot.add(makeMesh(`cargo_pumpkin_stem_${pi}`, stemGeo, matStem));
      stemGeo.dispose();
    }

    const sackGeo = makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 0.95, scaleY: 1.18, scaleZ: 0.78, seed: 19 });
    const sack = markNamedPart(makeMesh('cargo_grain_sack', sackGeo, matRope));
    sack.position.set(0.24 * S, floorTopY + 0.19 * S, L.bedL * 0.5 - 0.22 * S);
    sack.rotation.x = -0.18;
    chassisPivot.add(sack);
    sackGeo.dispose();
  }

  // ---- Standard Sockets & Analytical Collider ----
  addSocket('front_entry', chassisPivot, [0, L.bedY + 0.04 * S, L.bedL * 0.5 + L.shaftLen * 0.72], [0, 0, 0], {
    accepts: ['character_rider', 'reins_anchor']
  });
  addSocket('roof_mount', chassisPivot, [lanX, lanTopY + 0.06 * S, lanZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('cargo_slot_1', chassisPivot, [0, L.bedY + L.bedThick * 0.5 + 0.01 * S, L.bedL * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cargo_slot_2', chassisPivot, [0, L.bedY + L.bedThick * 0.5 + 0.01 * S, -L.bedL * 0.18], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisPivot, {
    name: 'col_farm_cart_main',
    type: 'box',
    parentNode: chassisPivot,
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