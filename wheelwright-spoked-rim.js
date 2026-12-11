// Asset: wheelwright_spoked_rim | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Wheelwright spoked wooden rim with forged iron tire, turned oak nave, and removable A-frame truing stand.
// Articulated rotor_pivot on axle centerline (+Z) with warm inspection lantern and guild stamp decals.

export const meta = {
  id: 'wheelwright_spoked_rim',
  name: 'Wheelwright Spoked Rim',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'rotary_inspect', 'customizable_colorway'],
  sceneTags: ['wheelwright', 'spoked_wheel', 'rim', 'crafting', 'woodworking', 'workshop', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    hub_axle_front: 'Front hub cap mount on the spinning spoked rim for decorative finials or axle caps',
    top_stack: 'Top crown clearance above the rim for hanging signage or status markers',
    slot_1: 'Workshop tool tray or base slot for mallets, spoke-shaves, or small crafting pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'ironbound_ash', 'gilded_carriage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rimRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.38,
      max: 0.68,
      step: 0.02
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 6,
      max: 12,
      step: 2
    },
    hasTruingStand: {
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
      label: 'Artisan Oak Truing Rim',
      values: { colorway: 'artisan_oak', accentColor: '', rimRadius: 0.52, spokeCount: 10, hasTruingStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chocked Cart Rim',
      values: { colorway: 'ironbound_ash', accentColor: '', rimRadius: 0.40, spokeCount: 6, hasTruingStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Carriage Wheel Rig',
      values: { colorway: 'gilded_carriage', accentColor: '', rimRadius: 0.66, spokeCount: 12, hasTruingStand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Workshop',
      values: { colorway: 'artisan_oak', accentColor: '#FF9E2C', rimRadius: 0.54, spokeCount: 10, hasTruingStand: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Gilded Rim',
      values: { colorway: 'gilded_carriage', accentColor: '#00E5FF', rimRadius: 0.58, spokeCount: 8, hasTruingStand: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wheelwright_spoke_shave_bench',
    'blacksmith_tire_brazier',
    'wooden_cart_axle_assembly',
    'artisan_mallet_and_calipers'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'ironbound_ash', 'gilded_carriage'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rimRadius = clamp(options.rimRadius, 0.38, 0.68, 0.52);
  const spokeCount = clampInt(options.spokeCount, 6, 12, 10);
  const evenSpokes = spokeCount % 2 === 0 ? spokeCount : Math.max(6, spokeCount - 1);
  const hasTruingStand = options.hasTruingStand !== undefined ? Boolean(options.hasTruingStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    rimRadius,
    spokeCount: evenSpokes,
    hasTruingStand,
    nightMode,
    scale: scaleVal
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
    artisan_oak:     { rimWood: '#9C6B3F', spokeWood: '#BA8856', standWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
    ironbound_ash:   { rimWood: '#7D6A56', spokeWood: '#9B8974', standWood: '#4E433A', iron: '#2F3640', brass: '#B6C0CC', leather: '#47362A', glow: '#00E5FF' },
    gilded_carriage: { rimWood: '#7B3F28', spokeWood: '#A85C3A', standWood: '#522C1C', iron: '#343842', brass: '#E8B84B', leather: '#632B24', glow: '#FFAD3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rRim = rimRadius * S;
  const tireThick = 0.022 * S;
  const felloeRadialH = 0.068 * S;
  const rFelloeOuter = rRim - tireThick + 0.005 * S;
  const rFelloeInner = rFelloeOuter - felloeRadialH;
  const felloeD = 0.076 * S;
  const tireD = felloeD + 0.010 * S;

  const rHubBelly = clamp(rRim * 0.21, 0.082 * S, 0.135 * S, 0.105 * S);
  const rHubEnd = rHubBelly * 0.70;
  const hubHalfD = 0.125 * S;
  const rAxle = 0.024 * S;

  const standLiftY = hasTruingStand ? 0.155 * S : 0.0;
  const axleY = rRim + standLiftY;
  const skidH = 0.064 * S;
  const skidW = Math.max(rRim * 1.48, 0.76 * S);
  const skidD = 0.072 * S;
  const standHalfZ = hubHalfD + 0.125 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S,
    rRim,
    tireThick,
    felloeRadialH,
    rFelloeOuter,
    rFelloeInner,
    felloeD,
    tireD,
    rHubBelly,
    rHubEnd,
    hubHalfD,
    rAxle,
    standLiftY,
    axleY,
    skidH,
    skidW,
    skidD,
    standHalfZ,
    evenSpokes,
    hasTruingStand,
    smooth
  });

  const matRimWood = makeMat('mat_rim_wood', 'wood_natural', {
    color: pal.rimWood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matSpokeWood = makeMat('mat_spoke_wood', 'wood_natural', {
    color: pal.spokeWood,
    roughness: 0.68,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.standWood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    aoAxis: 'radial_z'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#F5E8CC',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.54,
    depthWrite: false
  });
  const matGlowCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rim_wood) matByName.mat_rim_wood.color.set(p.rimWood);
    if (matByName.mat_spoke_wood) matByName.mat_spoke_wood.color.set(p.spokeWood);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  const makeCirclePts = (radius, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
    role: 'wheel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'z' }
  }));

  const rimSegs = lodSeg(36, 24);
  const felloeGeo = makeBeveledExtrude(
    makeCirclePts(L.rFelloeOuter, rimSegs),
    L.felloeD,
    0.009 * S,
    { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rFelloeInner, rimSegs)] }
  );
  const felloeMesh = markNamedPart(makeMesh('wheel_wooden_felloe', felloeGeo, matRimWood));
  rotorPivot.add(felloeMesh);
  felloeGeo.dispose();

  const tireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rRim, rimSegs),
    L.tireD,
    0.006 * S,
    { axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rFelloeOuter - 0.004 * S, rimSegs)] }
  ));
  const tireMesh = markNamedPart(makeMesh('wheel_iron_tire', tireGeo, matIron));
  rotorPivot.add(tireMesh);
  tireGeo.dispose();

  const hubProfile = [
    [0, -L.hubHalfD],
    [L.rHubEnd * 0.84, -L.hubHalfD],
    [L.rHubEnd, -L.hubHalfD * 0.86],
    [L.rHubEnd * 1.06, -L.hubHalfD * 0.56],
    [L.rHubBelly * 0.96, -L.hubHalfD * 0.34],
    [L.rHubBelly, -L.hubHalfD * 0.14],
    [L.rHubBelly * 1.03, 0],
    [L.rHubBelly, L.hubHalfD * 0.14],
    [L.rHubBelly * 0.96, L.hubHalfD * 0.34],
    [L.rHubEnd * 1.06, L.hubHalfD * 0.56],
    [L.rHubEnd, L.hubHalfD * 0.86],
    [L.rHubEnd * 0.84, L.hubHalfD],
    [0, L.hubHalfD]
  ];
  const hubGeo = makeLatheProfile(hubProfile, lodSeg(18, 12));
  const hubMesh = markNamedPart(makeMesh('wheel_turned_nave', hubGeo, matRimWood));
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const hubBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHubEnd * 1.05, 0.010 * S, 8, lodSeg(18, 12)));
  const hubInnerBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHubBelly * 0.98, 0.009 * S, 8, lodSeg(18, 12)));
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rHubEnd * 0.86, -0.010 * S],
    [L.rHubEnd * 0.88, 0.008 * S],
    [L.rHubEnd * 0.72, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(16, 10)));
  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rAxle * 1.45, L.rAxle * 1.45, 0.022 * S, 6)));

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'rear';
    const outerBand = makeMesh(`hub_iron_band_outer_${tag}`, hubBandGeo, matIron);
    outerBand.position.set(0, 0, sz * L.hubHalfD * 0.72);
    rotorPivot.add(outerBand);

    const innerBand = makeMesh(`hub_iron_band_inner_${tag}`, hubInnerBandGeo, matBrass);
    innerBand.position.set(0, 0, sz * L.hubHalfD * 0.34);
    rotorPivot.add(innerBand);

    const cap = makeMesh(`hub_brass_cap_${tag}`, capGeo, matBrass);
    cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    cap.position.set(0, 0, sz * (L.hubHalfD + 0.004 * S));
    rotorPivot.add(cap);

    const nut = makeMesh(`hub_linch_nut_${tag}`, nutGeo, matIron);
    nut.rotation.x = Math.PI * 0.5;
    nut.position.set(0, 0, sz * (L.hubHalfD + 0.024 * S));
    rotorPivot.add(nut);
  }
  hubBandGeo.dispose();
  hubInnerBandGeo.dispose();
  capGeo.dispose();
  nutGeo.dispose();

  const spokeStartR = L.rHubBelly * 0.78;
  const spokeEndR = L.rFelloeInner + 0.018 * S;
  const spokeLen = spokeEndR - spokeStartR;
  const rSpokeBase = 0.020 * S;
  const spokeProfile = [
    [0, 0],
    [rSpokeBase * 1.15, 0],
    [rSpokeBase * 1.18, spokeLen * 0.14],
    [rSpokeBase * 0.82, spokeLen * 0.28],
    [rSpokeBase * 0.94, spokeLen * 0.55],
    [rSpokeBase * 0.72, spokeLen * 0.84],
    [rSpokeBase * 0.96, spokeLen * 0.92],
    [rSpokeBase * 0.85, spokeLen],
    [0, spokeLen]
  ];
  const spokeGeo = makeLatheProfile(spokeProfile, lodSeg(10, 8));
  const collarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rSpokeBase * 1.04, 0.005 * S, 6, 10));
  const tireRivetGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.011 * S, 8, 6));
  const splicePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.8));

  for (let i = 0; i < L.evenSpokes; i++) {
    const theta = (i / L.evenSpokes) * Math.PI * 2;
    const cosA = Math.cos(theta);
    const sinA = Math.sin(theta);

    const spoke = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, matSpokeWood);
    spoke.position.set(cosA * spokeStartR, sinA * spokeStartR, 0);
    spoke.rotation.z = theta - Math.PI * 0.5;
    rotorPivot.add(spoke);

    const collar = makeMesh(`spoke_brass_collar_${i + 1}`, collarGeo, matBrass);
    const collarR = spokeStartR + spokeLen * 0.14;
    collar.position.set(cosA * collarR, sinA * collarR, 0);
    collar.rotation.y = Math.PI * 0.5;
    collar.rotation.x = theta;
    rotorPivot.add(collar);

    const midTheta = theta + Math.PI / L.evenSpokes;
    const midCos = Math.cos(midTheta);
    const midSin = Math.sin(midTheta);

    const rivet = makeMesh(`tire_tread_rivet_${i + 1}`, tireRivetGeo, matBrass);
    rivet.position.set(midCos * (L.rRim - 0.002 * S), midSin * (L.rRim - 0.002 * S), 0);
    rotorPivot.add(rivet);

    if (i % 2 === 0) {
      const rSplice = (L.rFelloeInner + L.rFelloeOuter) * 0.5;
      for (const sz of [-1, 1]) {
        const plate = makeMesh(`felloe_splice_${i + 1}_${sz > 0 ? 'f' : 'b'}`, splicePlateGeo, matIron);
        plate.position.set(midCos * rSplice, midSin * rSplice, sz * (L.felloeD * 0.5 + 0.004 * S));
        plate.rotation.z = midTheta;
        rotorPivot.add(plate);
      }
    }
  }
  spokeGeo.dispose();
  collarGeo.dispose();
  tireRivetGeo.dispose();
  splicePlateGeo.dispose();

  const matHubStamp = makeCanvasDecal('mat_wheelwright_guild_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#523418';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD', w * 0.5, h * 0.5, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.24 });

  const guildMedallionGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rHubEnd * 0.56, -0.004 * S],
    [L.rHubEnd * 0.56, 0.004 * S],
    [0, 0.004 * S]
  ], lodSeg(14, 10));
  const guildMedallion = makeMesh('hub_guild_medallion', guildMedallionGeo, matBrass);
  guildMedallion.rotation.x = Math.PI * 0.5;
  guildMedallion.position.set(0, 0, L.hubHalfD + 0.036 * S);
  rotorPivot.add(guildMedallion);
  guildMedallionGeo.dispose();

  mountSurfaceDecal('hub_guild_decal', guildMedallion, matHubStamp, [L.rHubEnd * 0.96, L.rHubEnd * 0.96], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorPivot
  });

  if (L.hasTruingStand) {
    const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.010 * S, 2, L.smooth);
    const stretcherW = 0.064 * S;
    const stretcherD = L.standHalfZ * 2 + L.skidD * 0.4;
    const stretcherGeo = makeRoundedBox(stretcherW, L.skidH * 0.84, stretcherD, 0.009 * S, 2, L.smooth);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.084 * S, 0.008 * S, 1, 3.0));
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.088 * S, 0.072 * S, 0.010 * S, 2, 2.8));

    let frontSkidMesh = null;
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'front' : 'rear';
      const skid = markNamedPart(makeMesh(`stand_skid_${zTag}`, skidGeo, matStandWood));
      skid.position.set(0, L.skidH * 0.5, sz * L.standHalfZ);
      animGroup.add(skid);
      if (sz > 0) frontSkidMesh = skid;

      const cradle = markNamedPart(makeMesh(`stand_axle_cradle_${zTag}`, cradleGeo, matIron));
      cradle.position.set(0, L.axleY - 0.018 * S, sz * L.standHalfZ);
      animGroup.add(cradle);

      for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const legBotX = sx * (L.skidW * 0.36);
        const legTopX = sx * 0.032 * S;
        makeStrutBetween(
          `stand_aframe_leg_${zTag}_${xTag}`,
          [legBotX, L.skidH * 0.55, sz * L.standHalfZ],
          [legTopX, L.axleY - 0.035 * S, sz * L.standHalfZ],
          [0.028 * S, 0.024 * S],
          matStandWood,
          { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
        );

        const cornerBracket = makeMesh(`stand_bracket_${zTag}_${xTag}`, bracketGeo, matIron);
        cornerBracket.position.set(sx * (L.skidW * 0.36), L.skidH * 0.52, sz * L.standHalfZ);
        animGroup.add(cornerBracket);
      }

      const tieY = L.skidH + (L.axleY - L.skidH) * 0.34;
      const tieHalfX = L.skidW * 0.24;
      makeStrutBetween(
        `stand_cross_brace_${zTag}`,
        [-tieHalfX, tieY, sz * L.standHalfZ],
        [tieHalfX, tieY, sz * L.standHalfZ],
        0.020 * S,
        matStandWood,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    for (const sx of [-1, 1]) {
      const stretcher = makeMesh(`stand_stretcher_${sx > 0 ? 'l' : 'r'}`, stretcherGeo, matStandWood);
      stretcher.position.set(sx * (L.skidW * 0.36), L.skidH * 0.48, 0);
      animGroup.add(stretcher);
    }

    skidGeo.dispose();
    stretcherGeo.dispose();
    bracketGeo.dispose();
    cradleGeo.dispose();

    const axleHalfLen = L.standHalfZ + 0.072 * S;
    const axleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -axleHalfLen],
      [L.rAxle * 0.85, -axleHalfLen],
      [L.rAxle * 1.15, -axleHalfLen + 0.016 * S],
      [L.rAxle, -axleHalfLen + 0.032 * S],
      [L.rAxle, axleHalfLen - 0.032 * S],
      [L.rAxle * 1.15, axleHalfLen - 0.016 * S],
      [L.rAxle * 0.85, axleHalfLen],
      [0, axleHalfLen]
    ], lodSeg(12, 8)));
    const axleMesh = markNamedPart(makeMesh('stand_axle_shaft', axleGeo, matIron));
    axleMesh.rotation.x = Math.PI * 0.5;
    axleMesh.position.set(0, L.axleY, 0);
    animGroup.add(axleMesh);
    axleGeo.dispose();

    const gaugeBaseX = -(L.skidW * 0.36);
    const gaugeTopX = -(L.rRim + 0.055 * S);
    const gaugeTipX = -(L.rRim + 0.020 * S);
    const gaugePostY = L.axleY - 0.04 * S;
    makeStrutBetween(
      'truing_gauge_post',
      [gaugeBaseX, L.skidH * 0.7, 0],
      [gaugeTopX, gaugePostY, 0],
      0.016 * S,
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    const gaugeCollarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.038 * S, 10));
    const gaugeCollar = markNamedPart(makeMesh('truing_gauge_collar', gaugeCollarGeo, matBrass));
    gaugeCollar.position.set(gaugeTopX, gaugePostY, 0);
    animGroup.add(gaugeCollar);
    gaugeCollarGeo.dispose();

    const needleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.010 * S, 0.025 * S],
      [0.002 * S, Math.abs(gaugeTipX - gaugeTopX) + 0.012 * S],
      [0, Math.abs(gaugeTipX - gaugeTopX) + 0.015 * S]
    ], 8));
    const needleMesh = makeMesh('truing_gauge_needle', needleGeo, matBrass);
    needleMesh.rotation.z = -Math.PI * 0.5;
    needleMesh.position.set(gaugeTopX - 0.008 * S, gaugePostY, 0);
    animGroup.add(needleMesh);
    needleGeo.dispose();

    const jibBaseX = L.skidW * 0.36;
    const jibHookX = L.rRim + 0.145 * S;
    const jibTopY = L.axleY + L.rRim * 0.42;
    const jibGeo = makeTaperedTube(
      [
        [jibBaseX, L.skidH * 0.6, 0],
        [jibBaseX + 0.05 * S, L.axleY * 0.65, 0],
        [jibHookX - 0.05 * S, jibTopY + 0.05 * S, 0],
        [jibHookX, jibTopY, 0]
      ],
      [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S],
      14,
      8
    );
    const jibMesh = markNamedPart(makeMesh('workshop_lantern_jib', jibGeo, matIron));
    animGroup.add(jibMesh);
    jibGeo.dispose();

    const lanternY = jibTopY - 0.125 * S;
    makeStrutBetween(
      'lantern_hang_link',
      [jibHookX, jibTopY, 0],
      [jibHookX, lanternY + 0.068 * S, 0],
      0.005 * S,
      matIron,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.044 * S, 0.022 * S],
      [0.018 * S, 0.042 * S],
      [0, 0.046 * S]
    ], 6));
    const lanternCap = makeMesh('lantern_brass_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(jibHookX, lanternY + 0.036 * S, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.024 * S],
      [0.046 * S, -0.024 * S],
      [0.054 * S, 0],
      [0, 0]
    ], 6));
    const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(jibHookX, lanternY - 0.038 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = new THREE.CylinderGeometry(0.042 * S, 0.038 * S, 0.076 * S, 6);
    const lanternGlass = markNamedPart(makeMesh('lantern_glass_chimney', lanternGlassGeo, matLanternGlass, false));
    lanternGlass.position.set(jibHookX, lanternY, 0);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', lanternCoreGeo, matGlowCore, false));
    lanternCore.position.set(jibHookX, lanternY - 0.004 * S, 0);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const trayW = 0.28 * S;
    const trayH = 0.048 * S;
    const trayD = 0.16 * S;
    const trayX = L.skidW * 0.28;
    const trayZ = L.standHalfZ;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, 0.030 * S, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('workshop_tool_tray', trayGeo, matRimWood));
    trayMesh.position.set(trayX, L.skidH + trayH * 0.5 - 0.004 * S, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const malletY = L.skidH + trayH * 0.45 + 0.024 * S;
    const malletHeadGeo = makeLatheProfile([
      [0, -0.044 * S],
      [0.026 * S, -0.044 * S],
      [0.030 * S, 0],
      [0.026 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 10);
    const malletHead = markNamedPart(makeMesh('wheelwright_mallet_head', malletHeadGeo, matSpokeWood));
    malletHead.position.set(trayX - 0.045 * S, malletY, trayZ);
    malletHead.rotation.z = Math.PI * 0.5;
    malletHead.rotation.y = 0.22 + (rand() - 0.5) * 0.08;
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    const malletHandleGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0],
      [0.009 * S, 0.14 * S],
      [0.013 * S, 0.18 * S],
      [0, 0.185 * S]
    ], 8);
    const malletHandle = makeMesh('wheelwright_mallet_handle', malletHandleGeo, matLeather);
    malletHandle.position.set(trayX - 0.045 * S, malletY, trayZ);
    malletHandle.rotation.z = -Math.PI * 0.5 + 0.12;
    malletHandle.rotation.y = 0.22;
    animGroup.add(malletHandle);
    malletHandleGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_stand_nameplate', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2818';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WHEELWRIGHT', w * 0.5, h * 0.5, w - 28);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.22 });

    if (frontSkidMesh) {
      mountSurfaceDecal('stand_front_plaque', frontSkidMesh, matPlaque, [0.22 * S, 0.044 * S], {
        face: '+z',
        offsetUV: [-0.08 * S, 0],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }

    addSocket('slot_1', animGroup, [trayX + 0.04 * S, L.skidH + trayH * 0.5, trayZ], [0, 0, 0], {
      accepts: ['tool', 'pickup', 'prop_small']
    });
  } else {
    const chockW = 0.12 * S;
    const chockH = 0.082 * S;
    const chockD = L.tireD + 0.048 * S;
    const chockGeo = makeBeveledExtrude(
      [
        [-chockW * 0.5, 0],
        [chockW * 0.5, 0],
        [chockW * 0.34, chockH],
        [-chockW * 0.42, chockH * 0.45]
      ],
      chockD,
      0.008 * S,
      { axis: 'z', bevelSegments: 2 }
    );
    const chockOffsetX = L.rRim * 0.38;
    for (const sx of [-1, 1]) {
      const chock = markNamedPart(makeMesh(`rim_wheel_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matStandWood));
      chock.position.set(sx * chockOffsetX, 0, 0);
      if (sx < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);
    }
    chockGeo.dispose();

    makeStrutBetween(
      'chock_tie_rod',
      [-chockOffsetX, chockH * 0.32, 0],
      [chockOffsetX, chockH * 0.32, 0],
      0.011 * S,
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    const strapGeo = makeTaperedTube(
      [
        [-chockOffsetX * 0.65, chockH * 0.58, L.tireD * 0.5 + 0.012 * S],
        [0, chockH * 0.42, L.tireD * 0.5 + 0.018 * S],
        [chockOffsetX * 0.65, chockH * 0.58, L.tireD * 0.5 + 0.012 * S]
      ],
      0.010 * S,
      10,
      6,
      { profile: 'strap', aspect: 1.8 }
    );
    const strapMesh = makeMesh('chock_leather_strap', strapGeo, matLeather);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const hubPinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const hubPin = markNamedPart(makeMesh('hub_calibration_gem', hubPinGeo, matGlowCore, false));
    hubPin.position.set(0, L.rHubEnd * 0.62, L.hubHalfD + 0.022 * S);
    rotorPivot.add(hubPin);
    hubPinGeo.dispose();

    addSocket('slot_1', animGroup, [0, chockH * 0.55, L.tireD * 0.5 + 0.04 * S], [0, 0, 0], {
      accepts: ['tool', 'pickup', 'prop_small']
    });
  }

  addSocket('hub_axle_front', rotorPivot, [0, 0, L.hubHalfD + 0.044 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status'],
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.axleY + L.rRim + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(rotorPivot, {
    name: 'col_wheel_rim',
    type: 'box',
    parentNode: rotorPivot,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_wheelwright_base',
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