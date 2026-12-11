// Asset: bent_metal_signpost | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Bent galvanized street signpost with cracked plinth, impact kink, multi-sign clamps & solar beacon

export const meta = {
  id: 'bent_metal_signpost',
  name: 'Bent Metal Signpost',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'landmark_signifier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['signpost', 'metal', 'bent', 'street', 'hazard', 'signage', 'urban', 'damaged'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the bent signpost or beacon housing for perched birds or status VFX',
    slot_1: 'Mid-post clamp anchor for hanging lanterns, flyers, or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'rust_highway', 'civic_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.9,
      min: 2.4,
      max: 3.6,
      step: 0.1
    },
    bendAngleDeg: {
      type: 'number',
      group: 'proportion',
      default: 22,
      min: 8,
      max: 38,
      step: 2
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Bent Hazard Signpost',
      values: { colorway: 'hazard_yellow', accentColor: '', postHeight: 2.9, bendAngleDeg: 22, signCount: 2, hasBeacon: true, nightMode: false }
    },
    compact_min: {
      label: 'Short Highway Warning Post',
      values: { colorway: 'rust_highway', accentColor: '', postHeight: 2.4, bendAngleDeg: 10, signCount: 1, hasBeacon: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Multi-Sign Civic Post',
      values: { colorway: 'civic_blue', accentColor: '', postHeight: 3.6, bendAngleDeg: 34, signCount: 3, hasBeacon: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Beacon Hazard Post',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', postHeight: 3.0, bendAngleDeg: 24, signCount: 2, hasBeacon: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Severely Bent Scrap Post',
      values: { colorway: 'rust_highway', accentColor: '#00E5FF', postHeight: 2.7, bendAngleDeg: 36, signCount: 3, hasBeacon: false, nightMode: false }
    }
  },
  relatedAssets: [
    'street_hazard_barricade',
    'dented_metal_trash_bin',
    'solar_street_bollard',
    'rusted_traffic_cone_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'rust_highway', 'civic_blue'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.4, 3.6, 2.9);
  const bendAngleDeg = clamp(options.bendAngleDeg, 8, 38, 22);
  const signCount = clampInt(options.signCount, 1, 3, 2);
  const hasBeacon = options.hasBeacon !== undefined ? Boolean(options.hasBeacon) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, bendAngleDeg, signCount, hasBeacon, nightMode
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
    hazard_yellow: {
      signPrimary: '#E8B228',
      signSecondary: '#2F3640',
      signAux: '#C93B4B',
      steel: '#AEB8C4',
      iron: '#3E4652',
      concrete: '#7D848F',
      beacon: '#FF9E2C',
      decalInk: '#1F242B',
      decalLight: '#FFF6E5'
    },
    rust_highway: {
      signPrimary: '#C86634',
      signSecondary: '#47524A',
      signAux: '#B84336',
      steel: '#8D8278',
      iron: '#453A34',
      concrete: '#75716B',
      beacon: '#FF5E2B',
      decalInk: '#251D19',
      decalLight: '#F4E6D2'
    },
    civic_blue: {
      signPrimary: '#2F6FD6',
      signSecondary: '#2D3A4B',
      signAux: '#3B8C5A',
      steel: '#BCC6D2',
      iron: '#39424E',
      concrete: '#848C96',
      beacon: '#00E5FF',
      decalInk: '#172230',
      decalLight: '#F2F7FC'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const bendRad = (bendAngleDeg * Math.PI) / 180;
  const rawDir = new THREE.Vector3(Math.sin(bendRad), Math.cos(bendRad), Math.sin(bendRad * 0.32)).normalize();
  const plinthW = 0.56;
  const plinthH = 0.22;
  const plinthCapH = 0.055;
  const flangeY = plinthH + plinthCapH;
  const flangeH = 0.036;
  const rFlange = 0.165;
  const rPost = 0.044;
  const kinkY = postHeight * 0.42;
  const upperLen = postHeight - kinkY;
  const primarySignSize = 0.62;
  const primarySignThick = 0.024;
  const bladeW = 0.66;
  const bladeH = 0.19;
  const bladeThick = 0.020;
  const auxW = 0.34;
  const auxH = 0.24;
  const auxThick = 0.018;
  const rBeacon = 0.068;

  const L = strictLayout({
    postHeight, bendAngleDeg, bendRad, signCount,
    plinthW, plinthH, plinthCapH, flangeY, flangeH, rFlange,
    rPost, kinkY, upperLen,
    primarySignSize, primarySignThick,
    bladeW, bladeH, bladeThick,
    auxW, auxH, auxThick, rBeacon,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSignPrimary = makeMat('mat_sign_primary', 'primary_surface', {
    color: pal.signPrimary, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSignSecondary = makeMat('mat_sign_secondary', 'secondary_trim', {
    color: pal.signSecondary, roughness: 0.52, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSignAux = makeMat('mat_sign_aux', 'cloth_accent', {
    color: pal.signAux, roughness: 0.48, metalness: 0.06,
    weathering: 'subtle'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPrimaryDecal = makeCanvasDecal('mat_sign_primary_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.signPrimary;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 44);
    ctx2d.lineTo(w - 50, h - 62);
    ctx2d.lineTo(50, h - 62);
    ctx2d.closePath();
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillRect(w * 0.5 - 10, 92, 20, 62);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 174, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h - 36, w - 52);
  }, {
    width: 256, height: 256, roughness: 0.36, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: pal.signPrimary, nightEmissiveIntensity: 0.32
  });

  const matBladeDecal = makeCanvasDecal('mat_sign_blade_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.signSecondary;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalLight;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalLight;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 07', 24, h * 0.5, w - 92);
    ctx2d.beginPath();
    ctx2d.moveTo(w - 64, h * 0.5 - 14);
    ctx2d.lineTo(w - 30, h * 0.5);
    ctx2d.lineTo(w - 64, h * 0.5 + 14);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256, height: 128, roughness: 0.38, metalness: 0.06,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: pal.decalLight, nightEmissiveIntensity: 0.25
  });

  const matBackStripeDecal = makeCanvasDecal('mat_sign_back_stripe', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalLight;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    for (let sx = -h; sx < w + h; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 22, h);
      ctx2d.lineTo(sx + 22 + h * 0.6, 0);
      ctx2d.lineTo(sx + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, {
    width: 256, height: 64, roughness: 0.34, metalness: 0.06,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FF5A5A', nightEmissiveIntensity: 0.28
  });

  const matAuxDecal = makeCanvasDecal('mat_sign_aux_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signAux;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalLight;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalLight;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZONE B', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('NO ENTRY', w * 0.5, h * 0.70, w - 32);
  }, {
    width: 192, height: 128, roughness: 0.38, metalness: 0.06,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: pal.decalLight, nightEmissiveIntensity: 0.24
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_primary) matByName.mat_sign_primary.color.set(p.signPrimary);
    if (matByName.mat_sign_secondary) matByName.mat_sign_secondary.color.set(p.signSecondary);
    if (matByName.mat_sign_aux) matByName.mat_sign_aux.color.set(p.signAux);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.18);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
    if (matByName.mat_sign_primary_decal) {
      setDayEmissive(matByName.mat_sign_primary_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_sign_primary_decal, p.signPrimary, 0.32);
    }
    if (matByName.mat_sign_blade_decal) {
      setDayEmissive(matByName.mat_sign_blade_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_sign_blade_decal, p.decalLight, 0.25);
    }
    if (matByName.mat_sign_back_stripe) {
      setDayEmissive(matByName.mat_sign_back_stripe, '#000000', 0.0);
      setNightEmissive(matByName.mat_sign_back_stripe, '#FF5A5A', 0.28);
    }
    if (matByName.mat_sign_aux_decal) {
      setDayEmissive(matByName.mat_sign_aux_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_sign_aux_decal, p.decalLight, 0.24);
    }
  });

  // 1. Concrete Footing Plinth & Impact Rubble
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.032, {
    segments: 2, smoothness: L.smoothness, taper: 0.86, taperAnchor: 'bottom'
  }));
  const plinthBase = markNamedPart(makeMesh('concrete_plinth_base', plinthBaseGeo, matConcrete));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.82, L.plinthCapH, L.plinthW * 0.82, 0.018, {
    segments: 2, smoothness: L.smoothness, taper: 0.92, taperAnchor: 'bottom'
  }));
  const plinthCap = markNamedPart(makeMesh('concrete_plinth_cap', plinthCapGeo, matConcrete));
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.008, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const rubbleSpecs = [
    [1, 0.24, 0.045, 0.16, 0.068],
    [2, -0.22, 0.038, 0.20, 0.056],
    [3, 0.18, 0.036, -0.22, 0.052]
  ];
  for (const [ri, rx, ry, rz, rRad] of rubbleSpecs) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
      wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.6, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 11 + ri * 5
    })));
    const rubble = makeMesh(`concrete_rubble_${ri}`, rGeo, matConcrete);
    rubble.position.set(rx, ry, rz);
    rubble.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
    animGroup.add(rubble);
    rGeo.dispose();
  }

  // 2. Heavy Steel Base Flange, Bolts & Gusset Ribs
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.72],
    [L.rFlange * 0.90, L.flangeH],
    [L.rPost * 1.48, L.flangeH],
    [L.rPost * 1.32, L.flangeH + 0.055],
    [0, L.flangeH + 0.055]
  ], 16);
  const flangeMesh = markNamedPart(makeMesh('steel_base_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.flangeY - 0.012, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.028, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095, 0], [0.012, 0.11], [0, 0.11]],
    0.014, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bMesh = makeMesh(`base_bolt_${i + 1}`, boltGeo, matSteel);
    bMesh.position.set(Math.cos(ang) * (L.rFlange * 0.74), L.flangeY + L.flangeH * 0.85, Math.sin(ang) * (L.rFlange * 0.74));
    animGroup.add(bMesh);

    const gAng = (i * Math.PI) / 2;
    const gusset = makeMesh(`base_gusset_${i + 1}`, gussetGeo, matIron);
    gusset.position.set(Math.cos(gAng) * (L.rPost * 0.82), L.flangeY + L.flangeH * 0.65, Math.sin(gAng) * (L.rPost * 0.82));
    gusset.rotation.y = -gAng;
    animGroup.add(gusset);
  }
  boltGeo.dispose();
  gussetGeo.dispose();

  // 3. Bent Galvanized Steel Post (Continuous Tapered Tube + Impact Kink Collar)
  const tipPos = [
    rawDir.x * L.upperLen,
    L.kinkY + rawDir.y * L.upperLen,
    rawDir.z * L.upperLen
  ];
  const postPts = [
    [0, L.plinthH * 0.6, 0],
    [0, L.kinkY * 0.55, 0],
    [0, L.kinkY - 0.08, 0],
    [rawDir.x * 0.06, L.kinkY + rawDir.y * 0.06, rawDir.z * 0.06],
    [rawDir.x * (L.upperLen * 0.52), L.kinkY + rawDir.y * (L.upperLen * 0.52), rawDir.z * (L.upperLen * 0.52)],
    tipPos
  ];
  const postRadii = [L.rPost * 1.06, L.rPost * 1.02, L.rPost * 1.0, L.rPost * 0.94, L.rPost * 0.96, L.rPost * 0.94];
  const postGeo = makeTaperedTube(postPts, postRadii, 28, 12, { profile: 'round', capEnds: true });
  const postMesh = markNamedPart(makeMesh('bent_post_tube', postGeo, matSteel));
  animGroup.add(postMesh);
  postGeo.dispose();

  const upperQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), rawDir);
  const upperGroup = makeGroup('post_upper_bent_group');
  upperGroup.position.set(0, L.kinkY, 0);
  upperGroup.quaternion.copy(upperQuat);
  animGroup.add(upperGroup);

  const kinkSleeveGeo = makeLatheProfile([
    [0, -0.055],
    [L.rPost * 1.18, -0.055],
    [L.rPost * 1.32, -0.015],
    [L.rPost * 1.06, 0.015],
    [L.rPost * 1.24, 0.048],
    [L.rPost * 1.12, 0.072],
    [0, 0.072]
  ], 12);
  const kinkSleeve = markNamedPart(makeMesh('kink_crease_collar', kinkSleeveGeo, matIron));
  kinkSleeve.position.set(0, 0.01, 0);
  upperGroup.add(kinkSleeve);
  kinkSleeveGeo.dispose();

  const stressRingGeo = new THREE.TorusGeometry(L.rPost * 1.16, 0.011, 8, 14);
  const stressRing = makeMesh('kink_stress_ring', stressRingGeo, matSteel);
  stressRing.rotation.x = Math.PI / 2;
  stressRing.position.set(0, 0.068, 0);
  upperGroup.add(stressRing);
  stressRingGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, -0.025],
    [L.rPost * 1.14, -0.025],
    [L.rPost * 1.18, 0.018],
    [L.rPost * 0.96, 0.044],
    [L.rPost * 0.48, 0.060],
    [0, 0.066]
  ], 12);
  const finialCap = markNamedPart(makeMesh('post_finial_cap', finialGeo, matIron));
  finialCap.position.set(0, L.upperLen - 0.008, 0);
  upperGroup.add(finialCap);
  finialGeo.dispose();

  // 4. Primary Upper Hazard Diamond Sign Plate + Clamps + Stiffener + Bolts + Decals
  const primaryY = L.upperLen - 0.36;
  const primaryGroup = makeGroup('sign_primary_assembly');
  primaryGroup.position.set(0, primaryY, 0);
  primaryGroup.rotation.set(0.04, -0.08, -0.07);
  upperGroup.add(primaryGroup);

  const halfDiag = L.primarySignSize * 0.5;
  const diamondPts = [
    [0, halfDiag],
    [halfDiag, 0],
    [0, -halfDiag],
    [-halfDiag, 0]
  ];
  const primaryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diamondPts, L.primarySignThick, 0.007, {
    axis: 'z', cornerRadius: 0.036, bevelSegments: 2
  }));
  const primaryPlate = markNamedPart(makeMesh('sign_primary_plate', primaryGeo, matSignPrimary));
  primaryPlate.position.set(0, 0, L.rPost + L.primarySignThick * 0.5 + 0.012);
  primaryGroup.add(primaryPlate);
  primaryGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.038, L.rPost * 2.45, 0.008, 1, 2.8));
  for (const [ci, cy] of [[1, 0.14], [2, -0.14]]) {
    const clampMesh = makeMesh(`sign_primary_clamp_${ci === 1 ? 'top' : 'bot'}`, clampGeo, matIron);
    clampMesh.position.set(0, cy, 0.004);
    primaryGroup.add(clampMesh);

    const fBolt = makeMesh(`sign_primary_bolt_${ci}`, new THREE.CylinderGeometry(0.013, 0.013, 0.022, 6), matSteel);
    fBolt.rotation.x = Math.PI / 2;
    fBolt.position.set(0, cy, L.rPost + L.primarySignThick + 0.016);
    primaryGroup.add(fBolt);
  }
  clampGeo.dispose();

  const stiffenerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.primarySignSize * 0.64, 0.024, 0.005, 1, 2.8));
  const stiffenerMesh = makeMesh('sign_primary_stiffener', stiffenerGeo, matSteel);
  stiffenerMesh.position.set(0, 0, L.rPost + 0.002);
  primaryGroup.add(stiffenerMesh);
  stiffenerGeo.dispose();

  mountSurfaceDecal('sign_primary_decal', primaryPlate, matPrimaryDecal, [L.primarySignSize * 0.54, L.primarySignSize * 0.54], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: primaryGroup
  });
  mountSurfaceDecal('sign_primary_back_stripe', primaryPlate, matBackStripeDecal, [L.primarySignSize * 0.44, 0.068], {
    face: '-z',
    offsetUV: [0, 0.04],
    surfaceOffset: 0.0045,
    parent: primaryGroup
  });

  // 5. Secondary Directional Street Blade (signCount >= 2)
  if (L.signCount >= 2) {
    const bladeY = L.upperLen - 0.86;
    const bladeGroup = makeGroup('sign_blade_assembly');
    bladeGroup.position.set(0, bladeY, 0);
    bladeGroup.rotation.set(-0.05, 0.24, -0.11);
    upperGroup.add(bladeGroup);

    const bw = L.bladeW * 0.5;
    const bh = L.bladeH * 0.5;
    const bladePts = [
      [-bw, bh],
      [bw - 0.10, bh],
      [bw, 0],
      [bw - 0.10, -bh],
      [-bw, -bh]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.005, {
      axis: 'z', cornerRadius: 0.014, bevelSegments: 2
    }));
    const bladeMesh = markNamedPart(makeMesh('sign_secondary_blade', bladeGeo, matSignSecondary));
    bladeMesh.position.set(0.11, 0, L.rPost + L.bladeThick * 0.5 + 0.010);
    bladeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bladeClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.5, 0.044, L.rPost * 2.4, 0.008, 1, 2.8));
    const bladeClamp = makeMesh('sign_blade_clamp', bladeClampGeo, matIron);
    bladeClamp.position.set(0, 0, 0.004);
    bladeGroup.add(bladeClamp);
    bladeClampGeo.dispose();

    for (const [bi, bx] of [[1, -0.04], [2, 0.04]]) {
      const bBolt = makeMesh(`sign_blade_bolt_${bi}`, new THREE.CylinderGeometry(0.011, 0.011, 0.020, 6), matSteel);
      bBolt.rotation.x = Math.PI / 2;
      bBolt.position.set(bx, 0, L.rPost + L.bladeThick + 0.014);
      bladeGroup.add(bBolt);
    }

    mountSurfaceDecal('sign_blade_decal', bladeMesh, matBladeDecal, [L.bladeW * 0.72, L.bladeH * 0.74], {
      face: '+z',
      offsetUV: [-0.03, 0],
      surfaceOffset: 0.0045,
      parent: bladeGroup
    });
    mountSurfaceDecal('sign_blade_back_stripe', bladeMesh, matBackStripeDecal, [L.bladeW * 0.62, L.bladeH * 0.42], {
      face: '-z',
      offsetUV: [-0.03, 0],
      surfaceOffset: 0.0045,
      parent: bladeGroup
    });
  }

  // 6. Tertiary Auxiliary Caution Tag (signCount >= 3)
  if (L.signCount >= 3) {
    const auxY = L.upperLen - 1.24;
    const auxGroup = makeGroup('sign_aux_assembly');
    auxGroup.position.set(0, auxY, 0);
    auxGroup.rotation.set(0.03, -0.32, 0.09);
    upperGroup.add(auxGroup);

    const auxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.auxW, L.auxH, L.auxThick, 0.008, 2, 2.6));
    const auxMesh = markNamedPart(makeMesh('sign_auxiliary_plate', auxGeo, matSignAux));
    auxMesh.position.set(-0.08, 0, L.rPost + L.auxThick * 0.5 + 0.010);
    auxGroup.add(auxMesh);
    auxGeo.dispose();

    const auxClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.45, 0.036, L.rPost * 2.38, 0.007, 1, 2.8));
    const auxClamp = makeMesh('sign_aux_clamp', auxClampGeo, matIron);
    auxClamp.position.set(0, 0, 0.004);
    auxGroup.add(auxClamp);
    auxClampGeo.dispose();

    mountSurfaceDecal('sign_aux_decal', auxMesh, matAuxDecal, [L.auxW * 0.84, L.auxH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: auxGroup
    });
  }

  // 7. Optional Top Solar Warning Beacon (hasBeacon)
  let topCrownLocalY = L.upperLen + 0.058;
  if (hasBeacon) {
    const beaconBaseY = L.upperLen + 0.045;
    const beaconNeckGeo = makeLatheProfile([
      [0, -0.02],
      [L.rBeacon * 0.72, -0.02],
      [L.rBeacon * 1.06, 0.015],
      [L.rBeacon * 1.06, 0.055],
      [L.rBeacon * 0.88, 0.068],
      [0, 0.068]
    ], 14);
    const beaconBase = markNamedPart(makeMesh('beacon_housing_base', beaconNeckGeo, matIron));
    beaconBase.position.set(0, beaconBaseY, 0);
    upperGroup.add(beaconBase);
    beaconNeckGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.52, L.rBeacon * 0.58, 0.085, 12);
    const beaconCore = markNamedPart(makeMesh('beacon_emissive_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(0, beaconBaseY + 0.105, 0);
    upperGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.86, 0],
      [L.rBeacon * 0.88, 0.082],
      [L.rBeacon * 0.72, 0.125],
      [L.rBeacon * 0.36, 0.148],
      [0, 0.154]
    ], 14);
    const beaconDome = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
    beaconDome.position.set(0, beaconBaseY + 0.060, 0);
    upperGroup.add(beaconDome);
    domeGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeacon * 2.15, 0.024, L.rBeacon * 2.15, 0.008, 1, 2.8));
    const beaconHood = makeMesh('beacon_top_hood', hoodGeo, matIron);
    beaconHood.position.set(0, beaconBaseY + 0.214, 0);
    upperGroup.add(beaconHood);
    hoodGeo.dispose();

    const guardGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.16, 6);
    for (let gi = 0; gi < 4; gi++) {
      const gAng = (gi * Math.PI) / 2 + Math.PI / 4;
      const guard = makeMesh(`beacon_cage_bar_${gi + 1}`, guardGeo, matSteel);
      guard.position.set(Math.cos(gAng) * (L.rBeacon * 0.94), beaconBaseY + 0.132, Math.sin(gAng) * (L.rBeacon * 0.94));
      upperGroup.add(guard);
    }
    guardGeo.dispose();

    topCrownLocalY = beaconBaseY + 0.228;
  }

  // 8. Sockets & Colliders
  const topCrownWorld = new THREE.Vector3(0, topCrownLocalY, 0).applyQuaternion(upperQuat).add(new THREE.Vector3(0, L.kinkY, 0));
  addSocket('top_stack', animGroup, [topCrownWorld.x, topCrownWorld.y, topCrownWorld.z], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.kinkY * 0.65, L.rPost + 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthBase, plinthCap, flangeMesh], {
    name: 'col_signpost_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, upperGroup], {
    name: 'col_signpost_upper',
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