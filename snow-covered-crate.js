// Asset: snow_covered_crate | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Snow-covered expedition wooden supply crate with hinged lid, sculpted snowdrifts, translucent icicles, and winter cargo.
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Align: bottom-only

export const meta = {
  id: 'snow_covered_crate',
  name: 'Snow Covered Crate',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['winter', 'snow', 'crate', 'camping', 'outdoor', 'expedition', 'supply', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for winter rations, lanterns, or loot pickups',
    top_stack: 'Top center of snow-covered lid for stacking lanterns, packs, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_pine',
      options: ['alpine_pine', 'frost_cedar', 'arctic_cargo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.20,
      step: 0.06
    },
    snowDepth: {
      type: 'select',
      group: 'structure',
      default: 'heavy',
      options: ['light', 'heavy', 'drifted']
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Supply Crate',
      values: { colorway: 'alpine_pine', accentColor: '', crateWidth: 0.96, snowDepth: 'heavy', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Frosted Ration Box',
      values: { colorway: 'frost_cedar', accentColor: '', crateWidth: 0.78, snowDepth: 'light', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Drifted Expedition Cargo',
      values: { colorway: 'arctic_cargo', accentColor: '', crateWidth: 1.18, snowDepth: 'drifted', openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arctic Beacon Crate',
      values: { colorway: 'arctic_cargo', accentColor: '#00E5FF', crateWidth: 1.02, snowDepth: 'heavy', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Cedar Supply Chest',
      values: { colorway: 'frost_cedar', accentColor: '#FF9E2C', crateWidth: 1.08, snowDepth: 'light', openAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'snowy_camp_lantern',
    'winter_supply_sled',
    'frosted_firewood_stack',
    'arctic_expedition_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_pine', 'frost_cedar', 'arctic_cargo'], 'alpine_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.20, 0.96);
  const snowDepth = pick(options.snowDepth, ['light', 'heavy', 'drifted'], 'heavy');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, snowDepth, openAmount, nightMode, scale: scaleVal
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
    alpine_pine:  { wood: '#9C6B3F', trim: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', beacon: '#FF9E2C', stencil: '#FFF6E5' },
    frost_cedar:  { wood: '#845638', trim: '#563722', iron: '#434C58', brass: '#C79B52', cloth: '#3B8C5A', beacon: '#FF9E2C', stencil: '#F2E7D5' },
    arctic_cargo: { wood: '#706860', trim: '#4B4744', iron: '#2F3640', brass: '#B8C4D0', cloth: '#2F6FD6', beacon: '#00E5FF', stencil: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_pine;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.62 * S;
  const baseD = 0.76 * S;
  const skidH = 0.055 * S;
  const wallThick = 0.055 * S;
  const lidH = 0.086 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const frameThick = 0.028 * S;
  const frameW = 0.068 * S;
  const snowCapH = (snowDepth === 'drifted' ? 0.16 : snowDepth === 'heavy' ? 0.11 : 0.055) * S;
  const isHeavySnow = snowDepth === 'heavy' || snowDepth === 'drifted';
  const isDriftedSnow = snowDepth === 'drifted';

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallThick, lidH, lidHingeY, lidHingeZ,
    frameThick, frameW, snowCapH, isHeavySnow, isDriftedSnow
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTrimWood = makeMat('mat_crate_trim_wood', 'wood_natural', {
    color: pal.trim,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSnow = makeMat('mat_crate_snow', 'stone_mineral', {
    color: '#EEF5FB',
    roughness: 0.88,
    metalness: 0.0,
    aoMode: 'cool',
    aoBottom: 0.84,
    aoTop: 1.0
  });
  const matIce = makeMat('mat_crate_ice', 'glass_clear', {
    color: '#B8E6FF',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.76,
    depthWrite: false
  });
  const matCloth = makeMat('mat_crate_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_crate_rope', 'secondary_trim', {
    color: '#C8A97E',
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_pine;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_trim_wood) matByName.mat_crate_trim_wood.color.set(p.trim);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_cloth) matByName.mat_crate_cloth.color.set(p.cloth);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Structure: Runner Skids & Hollow Upward-Opening Crate Base
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.skidH + 0.012 * S, L.baseD * 0.96, 0.012 * S, 2, 2.35));
  for (const [idx, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`crate_skid_${idx === 0 ? 'r' : 'l'}`, skidGeo, matTrimWood));
    skid.position.set(sx * (L.baseW * 0.5 - 0.11 * S), (L.skidH + 0.012 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.78, 0.015 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Secondary Framing: Corner Posts, Horizontal Rails & Recessed Diagonal Braces
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.baseH + 0.004 * S, L.frameW, 0.010 * S, 2, 2.4));
  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - L.frameW * 1.4, L.frameW * 0.85, L.frameThick, 0.008 * S, 1, 2.5));
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.frameW * 0.85, L.baseD - L.frameW * 1.4, 0.008 * S, 1, 2.5));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.018 * S, 0.072 * S, L.frameW + 0.018 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  const postOffX = L.baseW * 0.5 - L.frameW * 0.34;
  const postOffZ = L.baseD * 0.5 - L.frameW * 0.34;
  const railBotY = L.skidH + L.frameW * 0.45;
  const railTopY = L.skidH + L.baseH - L.frameW * 0.45;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`crate_post_${sideTag}`, cornerPostGeo, matTrimWood);
      post.position.set(sx * postOffX, L.skidH + L.baseH * 0.5, sz * postOffZ);
      animGroup.add(post);

      for (const [bIdx, by] of [L.skidH + 0.042 * S, L.skidH + L.baseH - 0.042 * S].entries()) {
        const bracket = makeMesh(`crate_bracket_${sideTag}_${bIdx}`, bracketGeo, matIron);
        bracket.position.set(sx * postOffX, by, sz * postOffZ);
        animGroup.add(bracket);

        const rivet = makeMesh(`crate_rivet_${sideTag}_${bIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (postOffX + 0.016 * S), by, sz * (postOffZ + L.frameW * 0.5 + 0.008 * S));
        animGroup.add(rivet);
      }
    }
  }

  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    for (const [rIdx, ry] of [railBotY, railTopY].entries()) {
      const rail = makeMesh(`crate_rail_${fTag}_${rIdx}`, railFBGeo, matTrimWood);
      rail.position.set(0, ry, sz * (L.baseD * 0.5 + L.frameThick * 0.28));
      animGroup.add(rail);
    }
  }
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const [rIdx, ry] of [railBotY, railTopY].entries()) {
      const rail = makeMesh(`crate_rail_${sTag}_${rIdx}`, railLRGeo, matTrimWood);
      rail.position.set(sx * (L.baseW * 0.5 + L.frameThick * 0.28), ry, 0);
      animGroup.add(rail);
    }
  }
  cornerPostGeo.dispose(); railFBGeo.dispose(); railLRGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // Diagonal timber braces on back (-Z) and sides (±X), inset in depth from outer rails
  const backBraceZ = -(L.baseD * 0.5 + 0.006 * S);
  makeStrutBetween('crate_brace_back',
    [-L.baseW * 0.38, railBotY + 0.02 * S, backBraceZ],
    [L.baseW * 0.38, railTopY - 0.02 * S, backBraceZ],
    0.018 * S, matTrimWood, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const braceX = sx * (L.baseW * 0.5 + 0.006 * S);
    makeStrutBetween(`crate_brace_${sTag}`,
      [braceX, railBotY + 0.02 * S, -L.baseD * 0.34],
      [braceX, railTopY - 0.02 * S, L.baseD * 0.34],
      0.018 * S, matTrimWood, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Side Rope Carry Handles & Iron Plates (±X)
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.16 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`crate_handle_plate_${sTag}`, handlePlateGeo, matIron));
    plate.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.56, 0);
    animGroup.add(plate);

    const ropePts = [
      [sx * (L.baseW * 0.5 + 0.012 * S), L.skidH + L.baseH * 0.56, -0.056 * S],
      [sx * (L.baseW * 0.5 + 0.042 * S), L.skidH + L.baseH * 0.45, -0.042 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.skidH + L.baseH * 0.41, 0],
      [sx * (L.baseW * 0.5 + 0.042 * S), L.skidH + L.baseH * 0.45, 0.042 * S],
      [sx * (L.baseW * 0.5 + 0.012 * S), L.skidH + L.baseH * 0.56, 0.056 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.014 * S, 12, 8, { profile: 'round' });
    const ropeMesh = makeMesh(`crate_rope_handle_${sTag}`, ropeGeo, matRope);
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  handlePlateGeo.dispose();

  // Rear Hinge Knuckles (-Z)
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.085 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  for (const [hIdx, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const hinge = makeMesh(`crate_hinge_base_${hIdx === 0 ? 'r' : 'l'}`, hingeGeo, matIron);
    hinge.position.set(hx, L.lidHingeY - 0.036 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // Front Stencil Decal & Illuminated Beacon Clasp Affordance (+Z)
  const matStencil = makeCanvasDecal('mat_crate_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCTIC 04', w * 0.5, h * 0.40, w - 42);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('COLD CARGO', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('crate_front_stencil', baseMesh, matStencil, [L.baseW * 0.52, L.baseH * 0.34], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.028 * S, 0.010 * S, 2, 2.5));
  const latchPlate = markNamedPart(makeMesh('crate_latch_plate', latchPlateGeo, matIron));
  latchPlate.position.set(0, L.lidHingeY - 0.062 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const beaconCore = markNamedPart(makeMesh('crate_beacon_core', beaconGeo, matBeacon, false));
  beaconCore.position.set(0, L.lidHingeY - 0.062 * S, L.baseD * 0.5 + 0.036 * S);
  animGroup.add(beaconCore);
  beaconGeo.dispose();

  // 3. Interior Winter Supplies (Packed Cleanly Inside Hollow Base Cavity)
  const floorY = L.skidH + L.baseH * 0.22;
  const rollLen = L.baseW * 0.48;
  const rRoll = 0.095 * S;
  const rollGeo = makeLatheProfile([
    [0, -rollLen * 0.5], [rRoll * 0.92, -rollLen * 0.5], [rRoll, -rollLen * 0.42],
    [rRoll, rollLen * 0.42], [rRoll * 0.92, rollLen * 0.5], [0, rollLen * 0.5]
  ], 14);
  const blanketRoll = markNamedPart(makeMesh('crate_interior_blanket', rollGeo, matCloth));
  blanketRoll.rotation.z = Math.PI * 0.5;
  blanketRoll.position.set(-L.baseW * 0.10, floorY + rRoll, -L.baseD * 0.14);
  animGroup.add(blanketRoll);
  rollGeo.dispose();

  const strapGeo = new THREE.TorusGeometry(rRoll + 0.005 * S, 0.008 * S, 6, 14);
  for (const [sIdx, sx] of [-rollLen * 0.28, rollLen * 0.28].entries()) {
    const strap = makeMesh(`crate_blanket_strap_${sIdx}`, strapGeo, matTrimWood);
    strap.rotation.y = Math.PI * 0.5;
    strap.position.set(-L.baseW * 0.10 + sx, floorY + rRoll, -L.baseD * 0.14);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  const rFlask = 0.062 * S;
  const flaskH = 0.26 * S;
  const flaskGeo = makeLatheProfile([
    [0, 0], [rFlask * 0.95, 0], [rFlask, 0.02 * S], [rFlask, flaskH * 0.72],
    [rFlask * 0.62, flaskH * 0.84], [rFlask * 0.62, flaskH * 0.96], [0, flaskH]
  ], 12);
  const capGeo = makeLatheProfile([
    [0, 0], [rFlask * 0.68, 0], [rFlask * 0.68, 0.042 * S], [rFlask * 0.56, 0.052 * S], [0, 0.052 * S]
  ], 12);
  for (const [fIdx, fx, fz] of [[1, L.baseW * 0.22, -L.baseD * 0.08], [2, L.baseW * 0.18, L.baseD * 0.14]]) {
    const flask = makeMesh(`crate_thermos_${fIdx}`, flaskGeo, matIron);
    flask.position.set(fx, floorY, fz);
    animGroup.add(flask);

    const cap = makeMesh(`crate_thermos_cap_${fIdx}`, capGeo, matBrass);
    cap.position.set(fx, floorY + flaskH * 0.86, fz);
    animGroup.add(cap);
  }
  flaskGeo.dispose(); capGeo.dispose();

  const warmerGeo = makeRoundedBox(0.16 * S, 0.095 * S, 0.14 * S, 0.016 * S, 2, 2.3);
  const warmerMesh = makeMesh('crate_thermal_pack', warmerGeo, matTrimWood);
  warmerMesh.position.set(-L.baseW * 0.16, floorY + 0.048 * S, L.baseD * 0.15);
  animGroup.add(warmerMesh);
  warmerGeo.dispose();

  const warmerGlow = makeMesh('crate_thermal_glow', makeRoundedBox(0.09 * S, 0.032 * S, 0.07 * S, 0.008 * S, 1, 2.5), matBeacon, false);
  warmerGlow.position.set(-L.baseW * 0.16, floorY + 0.098 * S, L.baseD * 0.15);
  animGroup.add(warmerGlow);

  // 4. Hinged Lid Assembly (Zeroed Rest Pose + Preview Open Offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.03, L.lidH, L.baseD * 1.03, 0.016 * S, 2, 2.3));
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidMainGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidMainGeo.dispose();

  const lidBattenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.024 * S, L.baseD * 1.01, 0.008 * S, 1, 2.4));
  for (const [bIdx, bx] of [-L.baseW * 0.34, L.baseW * 0.34].entries()) {
    const batten = makeMesh(`crate_lid_batten_${bIdx === 0 ? 'r' : 'l'}`, lidBattenGeo, matTrimWood);
    batten.position.set(bx, L.lidH + 0.006 * S, L.baseD * 0.5);
    lidOffset.add(batten);
  }
  lidBattenGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, 0.004 * S, L.baseD + 0.020 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 5. Sculpted Snow Cover on Lid (Moves with Lid)
  const snowMainGeo = makeSmoothBlob(L.baseW * 0.44, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6,
    scaleX: 1.12, scaleY: (L.snowCapH / (L.baseW * 0.44)) * 0.85, scaleZ: (L.baseD / L.baseW) * 1.08, seed: 11
  });
  const snowCapMain = markNamedPart(makeMesh('crate_snow_cap_main', snowMainGeo, matSnow));
  snowCapMain.position.set(0.02 * S, L.lidH + L.snowCapH * 0.34, L.baseD * 0.49);
  lidOffset.add(snowCapMain);
  snowMainGeo.dispose();

  const snowPillowGeo = makeSmoothBlob(L.baseW * 0.24, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.1,
    scaleX: 1.15, scaleY: 0.46, scaleZ: 0.92, seed: 23
  });
  const snowPillowL = makeMesh('crate_snow_pillow_l', snowPillowGeo, matSnow);
  snowPillowL.position.set(L.baseW * 0.21, L.lidH + L.snowCapH * 0.48, L.baseD * 0.34);
  snowPillowL.rotation.set(0.04, 0.22, -0.05);
  lidOffset.add(snowPillowL);

  const snowPillowR = makeMesh('crate_snow_pillow_r', snowPillowGeo, matSnow);
  snowPillowR.position.set(-L.baseW * 0.24, L.lidH + L.snowCapH * 0.38, L.baseD * 0.66);
  snowPillowR.rotation.set(-0.03, -0.18, 0.04);
  lidOffset.add(snowPillowR);
  snowPillowGeo.dispose();

  // 6. Heavy & Drifted Snow Features: Overhanging Eaves, Icicles & Ground Snowdrifts
  if (L.isHeavySnow) {
    const eaveGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 2.3, scaleY: 0.45, scaleZ: 0.65, seed: 31
    });
    const eaveF = makeMesh('crate_snow_eave_f', eaveGeo, matSnow);
    eaveF.position.set(L.baseW * 0.16, L.lidH + 0.008 * S, L.baseD * 0.99);
    lidOffset.add(eaveF);
    eaveGeo.dispose();

    const icicleSpots = [
      [L.baseW * 0.34, L.baseD * 1.01, 0.125 * S],
      [L.baseW * 0.22, L.baseD * 1.02, 0.095 * S],
      [L.baseW * 0.11, L.baseD * 1.01, 0.140 * S],
      [-L.baseW * 0.28, L.baseD * 1.01, 0.105 * S],
      [L.baseW * 0.51, L.baseD * 0.72, 0.115 * S],
      [L.baseW * 0.51, L.baseD * 0.36, 0.090 * S]
    ];
    for (const [iIdx, [ix, iz, iLen]] of icicleSpots.entries()) {
      const rIcicle = 0.016 * S * (0.85 + rand() * 0.3);
      const icicleGeo = makeLatheProfile([
        [0, -iLen], [rIcicle * 0.28, -iLen * 0.62], [rIcicle * 0.74, -iLen * 0.22],
        [rIcicle, 0], [rIcicle * 0.85, 0.018 * S], [0, 0.018 * S]
      ], 8);
      const icicle = makeMesh(`crate_icicle_${iIdx + 1}`, icicleGeo, matIce, false);
      icicle.position.set(ix, L.lidH - 0.004 * S, iz);
      icicle.rotation.set((rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.08);
      lidOffset.add(icicle);
      icicleGeo.dispose();
    }

    const railSnowGeo = makeSmoothBlob(0.06 * S, {
      wSeg: 8, hSeg: 6, amp: 0.09, freq: 3.2, scaleX: 2.4, scaleY: 0.42, scaleZ: 0.52, seed: 41
    });
    const railSnowF = makeMesh('crate_rail_snow_f', railSnowGeo, matSnow);
    railSnowF.position.set(-L.baseW * 0.18, railBotY + L.frameW * 0.46, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(railSnowF);
    railSnowGeo.dispose();
  }

  if (L.isDriftedSnow) {
    // Ground-level snowdrift mounds with flat y=0 undersides (zero floor lift)
    const driftSpecs = [
      { name: 'crate_ground_drift_r', x: -L.baseW * 0.48, z: L.baseD * 0.22, r: 0.22 * S, h: 0.14 * S },
      { name: 'crate_ground_drift_l', x: L.baseW * 0.46, z: -L.baseD * 0.18, r: 0.20 * S, h: 0.12 * S },
      { name: 'crate_ground_drift_b', x: -L.baseW * 0.12, z: -L.baseD * 0.50, r: 0.25 * S, h: 0.15 * S }
    ];
    for (const d of driftSpecs) {
      const driftGeo = makeLatheProfile([
        [0, 0], [d.r, 0], [d.r * 0.92, d.h * 0.28], [d.r * 0.65, d.h * 0.72],
        [d.r * 0.28, d.h * 0.96], [0, d.h]
      ], 14, [1.15, 1.0, 0.85]);
      const driftMesh = markNamedPart(makeMesh(d.name, driftGeo, matSnow));
      driftMesh.position.set(d.x, 0, d.z);
      animGroup.add(driftMesh);
      driftGeo.dispose();
    }
  }

  // 7. Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.snowCapH * 0.72, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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