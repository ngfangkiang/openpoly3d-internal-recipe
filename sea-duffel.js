// Asset: sea_duffel | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Nautical waxed-canvas sea duffel with hinged storm flap, leather cinch straps, and clipped storm beacon.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'sea_duffel',
  name: 'Sea Duffel',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['nautical', 'maritime', 'duffel', 'bag', 'sailor', 'fishing', 'harbor', 'luggage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside duffel cavity for nautical charts, gear, or pickup loot',
    top_stack: 'Top center of closed storm flap for stacking a lantern, compass, or small prop',
    slot_1: 'Left-end brass D-ring attachment point for hanging a charm, canteen, or beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'navy_canvas',
      options: ['navy_canvas', 'harbor_olive', 'storm_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasSideGear: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Navy Sailor Duffel',
      values: { colorway: 'navy_canvas', accentColor: '', bagLength: 0.78, hasSideGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Harbor Pack',
      values: { colorway: 'harbor_olive', accentColor: '', bagLength: 0.62, hasSideGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Oilskin Duffel',
      values: { colorway: 'storm_yellow', accentColor: '', bagLength: 0.98, hasSideGear: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Harbor Watch Duffel',
      values: { colorway: 'navy_canvas', accentColor: '#FF9E2C', bagLength: 0.82, hasSideGear: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Deck Kitbag',
      values: { colorway: 'storm_yellow', accentColor: '#00E5FF', bagLength: 0.90, hasSideGear: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_rope_coil',
    'brass_storm_lantern',
    'wooden_tackle_box',
    'sailor_compass_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['navy_canvas', 'harbor_olive', 'storm_yellow'], 'navy_canvas');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagLength = clamp(options.bagLength, 0.62, 0.98, 0.78);
  const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagLength, hasSideGear, openAmount, nightMode, scale: scaleVal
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
    navy_canvas: {
      canvas: '#2A4D78',
      tub: '#1E2A38',
      leather: '#724426',
      lining: '#DFD2B8',
      oilskin: '#C95A3A',
      brass: '#D4A24C',
      beacon: '#FF9E2C'
    },
    harbor_olive: {
      canvas: '#4A634A',
      tub: '#283029',
      leather: '#5E3820',
      lining: '#D9CBAE',
      oilskin: '#C48A32',
      brass: '#CCA04E',
      beacon: '#FFB347'
    },
    storm_yellow: {
      canvas: '#D69A28',
      tub: '#26303B',
      leather: '#5A351E',
      lining: '#E5DAC4',
      oilskin: '#2B5B7C',
      brass: '#D9A74A',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.navy_canvas;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bagLen = bagLength * S;
  const bagD = 0.42 * S;
  const skidH = 0.018 * S;
  const tubH = 0.072 * S;
  const bodyH = 0.30 * S;
  const lidH = 0.068 * S;
  const archH = 0.064 * S;
  const bodyBaseY = skidH + tubH - 0.012 * S;
  const lidHingeY = bodyBaseY + bodyH;
  const lidHingeZ = -bagD * 0.5 + 0.012 * S;
  const rEnd = Math.min(bodyH, bagD) * 0.46;
  const rRoll = 0.062 * S;
  const rBeacon = 0.044 * S;
  const L = strictLayout({
    S, bagLen, bagD, skidH, tubH, bodyH, lidH, archH,
    bodyBaseY, lidHingeY, lidHingeZ, rEnd, rRoll, rBeacon
  });

  const matCanvas = makeMat('mat_duffel_canvas', 'primary_surface', {
    color: pal.canvas,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matTub = makeMat('mat_duffel_tub', 'secondary_trim', {
    color: pal.tub,
    roughness: 0.62,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    aoMode: 'warm'
  });
  const matLeather = makeMat('mat_duffel_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    aoMode: 'warm'
  });
  const matRope = makeMat('mat_duffel_rope', 'wood_natural', {
    color: '#C9AD7E',
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    aoMode: 'warm'
  });
  const matLining = makeMat('mat_duffel_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matOilskin = makeMat('mat_duffel_oilskin', 'secondary_trim', {
    color: pal.oilskin,
    roughness: 0.52,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_duffel_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_duffel_glass', 'glass_clear', {
    color: '#A9DFF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_duffel_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.navy_canvas;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_duffel_canvas) matByName.mat_duffel_canvas.color.set(p.canvas);
    if (matByName.mat_duffel_tub) matByName.mat_duffel_tub.color.set(p.tub);
    if (matByName.mat_duffel_leather) matByName.mat_duffel_leather.color.set(p.leather);
    if (matByName.mat_duffel_lining) matByName.mat_duffel_lining.color.set(p.lining);
    if (matByName.mat_duffel_oilskin) matByName.mat_duffel_oilskin.color.set(p.oilskin);
    if (matByName.mat_duffel_brass) matByName.mat_duffel_brass.color.set(p.brass);
    if (matByName.mat_duffel_beacon) {
      matByName.mat_duffel_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_duffel_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_duffel_beacon, bHex, 1.45);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  // Waterproof rubberized bottom tub and molded corner skids
  const tubGeo = makeRoundedBox(L.bagLen * 0.96, L.tubH, L.bagD * 0.96, 0.032 * S, {
    segments: 2, smoothness: smoothVal, taper: 1.04
  });
  const tubMesh = markNamedPart(makeMesh('duffel_base_tub', tubGeo, matTub));
  tubMesh.position.set(0, L.skidH + L.tubH * 0.5 - 0.004 * S, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const skidGeo = makeRoundedBox(0.11 * S, L.skidH + 0.010 * S, 0.075 * S, 0.009 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const skid = makeMesh(`duffel_skid_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skidGeo, matTub);
      skid.position.set(
        sx * (L.bagLen * 0.34),
        (L.skidH + 0.010 * S) * 0.5,
        sz * (L.bagD * 0.32)
      );
      animGroup.add(skid);
    }
  }
  skidGeo.dispose();

  // Main hollow canvas duffel body (upward-opening cavity)
  const bodyGeo = makeRecessedPanel(
    L.bagLen, L.bodyH, L.bagD,
    0.052 * S, L.bodyH * 0.72, 0.044 * S,
    { upAxis: '+y' }
  );
  const bodyMesh = markNamedPart(makeMesh('duffel_body', bodyGeo, matCanvas));
  bodyMesh.position.set(0, L.bodyBaseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Rounded barrel end-cap gussets on +/-X
  const endCapGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rEnd * 0.92, -0.022 * S],
    [L.rEnd * 1.02, 0.004 * S],
    [L.rEnd * 0.98, 0.032 * S],
    [L.rEnd * 0.78, 0.056 * S],
    [0, 0.064 * S]
  ], lodSeg(18, 12));
  const endPipingGeo = new THREE.TorusGeometry(L.rEnd * 0.96, 0.011 * S, 8, lodSeg(18, 12));
  const dRingGeo = new THREE.TorusGeometry(0.030 * S, 0.0075 * S, 8, 14);
  const grommetGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endCap = markNamedPart(makeMesh(`duffel_end_cap_${tag}`, endCapGeo, matCanvas));
    endCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endCap.position.set(sx * (L.bagLen * 0.5 - 0.010 * S), L.bodyBaseY + L.bodyH * 0.50, 0);
    animGroup.add(endCap);

    const piping = makeMesh(`duffel_end_piping_${tag}`, endPipingGeo, matLeather);
    piping.rotation.y = Math.PI * 0.5;
    piping.position.set(sx * (L.bagLen * 0.5 - 0.004 * S), L.bodyBaseY + L.bodyH * 0.50, 0);
    animGroup.add(piping);

    const dPatchGeo = makeRoundedBox(0.016 * S, 0.075 * S, 0.075 * S, 0.006 * S, 1, 2.4);
    const dPatch = makeMesh(`duffel_end_patch_${tag}`, dPatchGeo, matLeather);
    dPatch.position.set(sx * (L.bagLen * 0.5 + 0.044 * S), L.bodyBaseY + L.bodyH * 0.60, 0);
    animGroup.add(dPatch);
    dPatchGeo.dispose();

    const dRing = makeMesh(`duffel_end_dring_${tag}`, dRingGeo, matBrass);
    dRing.rotation.y = Math.PI * 0.5;
    dRing.position.set(sx * (L.bagLen * 0.5 + 0.056 * S), L.bodyBaseY + L.bodyH * 0.60, 0);
    animGroup.add(dRing);

    const haulPts = [
      [sx * (L.bagLen * 0.5 + 0.036 * S), L.bodyBaseY + L.bodyH * 0.44, -0.055 * S],
      [sx * (L.bagLen * 0.5 + 0.078 * S), L.bodyBaseY + L.bodyH * 0.36, -0.025 * S],
      [sx * (L.bagLen * 0.5 + 0.078 * S), L.bodyBaseY + L.bodyH * 0.36, 0.025 * S],
      [sx * (L.bagLen * 0.5 + 0.036 * S), L.bodyBaseY + L.bodyH * 0.44, 0.055 * S]
    ];
    const haulGeo = makeTaperedTube(haulPts, 0.012 * S, 10, 8, { profile: 'round' });
    const haulLoop = makeMesh(`duffel_haul_loop_${tag}`, haulGeo, matRope);
    animGroup.add(haulLoop);
    haulGeo.dispose();

    for (const gz of [-0.052 * S, 0.052 * S]) {
      const grom = makeMesh(`duffel_grommet_${tag}_${gz > 0 ? 'f' : 'b'}`, grommetGeo, matBrass);
      grom.rotation.y = Math.PI * 0.5;
      grom.position.set(sx * (L.bagLen * 0.5 + 0.044 * S), L.bodyBaseY + L.bodyH * 0.44, gz);
      animGroup.add(grom);
    }
  }
  endCapGeo.dispose(); endPipingGeo.dispose(); dRingGeo.dispose(); grommetGeo.dispose();

  // Interior lining rim + packed nautical cargo (visible when storm flap opens)
  const liningFloorGeo = makeRoundedBox(L.bagLen * 0.82, 0.030 * S, L.bagD * 0.76, 0.012 * S, 1, 2.3);
  const liningFloor = makeMesh('duffel_interior_lining', liningFloorGeo, matLining);
  liningFloor.position.set(0, L.bodyBaseY + L.bodyH * 0.34, 0);
  animGroup.add(liningFloor);
  liningFloorGeo.dispose();

  const blanketGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.45, scaleY: 0.58, scaleZ: 0.92, seed: 11
  });
  const blanketMesh = makeMesh('duffel_inner_blanket', blanketGeo, matLining);
  blanketMesh.position.set(-L.bagLen * 0.14, L.bodyBaseY + L.bodyH * 0.54, -0.02 * S);
  blanketMesh.rotation.y = 0.08 + (rand() - 0.5) * 0.06;
  animGroup.add(blanketMesh);
  blanketGeo.dispose();

  const rChart = 0.034 * S;
  const chartLen = L.bagLen * 0.46;
  const chartGeo = makeTaperedTube(
    [[-chartLen * 0.5, 0, 0], [0, 0.004 * S, 0], [chartLen * 0.5, 0, 0]],
    rChart, 8, 10, { profile: 'round' }
  );
  const chartMesh = markNamedPart(makeMesh('duffel_nautical_chart', chartGeo, matRope));
  chartMesh.position.set(L.bagLen * 0.12, L.bodyBaseY + L.bodyH * 0.62, 0.03 * S);
  chartMesh.rotation.set(0.04, -0.14, 0.05);
  animGroup.add(chartMesh);
  chartGeo.dispose();

  const chartTieGeo = new THREE.TorusGeometry(rChart + 0.004 * S, 0.006 * S, 6, 12);
  const chartTie = makeMesh('duffel_chart_tie', chartTieGeo, matLeather);
  chartTie.rotation.y = Math.PI * 0.5 - 0.14;
  chartTie.position.copy(chartMesh.position);
  animGroup.add(chartTie);
  chartTieGeo.dispose();

  const rRope = 0.058 * S;
  const innerRopeGeo = new THREE.TorusGeometry(rRope, 0.015 * S, 8, 16);
  for (let ri = 0; ri < 2; ri++) {
    const coil = makeMesh(`duffel_inner_rope_${ri + 1}`, innerRopeGeo, matRope);
    coil.rotation.x = Math.PI * 0.5 + (ri === 1 ? 0.10 : -0.04);
    coil.position.set(-L.bagLen * 0.22, L.bodyBaseY + L.bodyH * 0.56 + ri * 0.026 * S, 0.035 * S);
    animGroup.add(coil);
  }
  innerRopeGeo.dispose();

  // Twin circumferential leather cinch straps with chunky brass buckles & rivets
  const strapW = 0.048 * S;
  const strapT = 0.012 * S;
  const strapGeo = makeRoundedBox(strapW, L.bodyH + 0.022 * S, L.bagD + 0.020 * S, 0.006 * S, 1, 2.5);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW + 0.018 * S, 0.052 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const [idx, sx] of [[1, -1], [2, 1]]) {
    const strapX = sx * L.bagLen * 0.26;
    const strap = markNamedPart(makeMesh(`duffel_cinch_strap_${idx}`, strapGeo, matLeather));
    strap.position.set(strapX, L.bodyBaseY + L.bodyH * 0.49, 0);
    animGroup.add(strap);

    const buckle = makeMesh(`duffel_front_buckle_${idx}`, buckleGeo, matBrass);
    buckle.position.set(strapX, L.bodyBaseY + L.bodyH * 0.74, L.bagD * 0.5 + 0.012 * S);
    animGroup.add(buckle);

    const rearBuckle = makeMesh(`duffel_rear_buckle_${idx}`, buckleGeo, matBrass);
    rearBuckle.position.set(strapX, L.bodyBaseY + L.bodyH * 0.74, -L.bagD * 0.5 - 0.012 * S);
    animGroup.add(rearBuckle);

    for (const sz of [-1, 1]) {
      const r1 = makeMesh(`duffel_strap_rivet_${idx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      r1.position.set(strapX, L.bodyBaseY + L.bodyH * 0.26, sz * (L.bagD * 0.5 + 0.013 * S));
      animGroup.add(r1);
    }
  }
  strapGeo.dispose(); buckleGeo.dispose(); rivetGeo.dispose();

  // Front maritime anchor stencil decal on +Z face
  const matStencilDecal = makeCanvasDecal('mat_duffel_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(246, 238, 220, 0.90)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    drawCivilizationMotif(ctx2d, w * 0.42, h, 'maritime_anchor', {
      primaryColor: '#F6EEDC',
      accentColor: '#D4A24C',
      transparentBg: true
    });
    ctx2d.fillStyle = '#F6EEDC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT 07', w * 0.68, h * 0.42, w * 0.46);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('SEA GEAR', w * 0.68, h * 0.68, w * 0.46);
  }, { width: 256, height: 128, roughness: 0.76, metalness: 0.04 });

  mountSurfaceDecal('duffel_front_stencil', bodyMesh, matStencilDecal, [L.bagLen * 0.34, L.bodyH * 0.56], {
    face: '+z',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back-3/4 stitched leather luggage ID tag on -Z face
  const idTagGeo = makeRoundedBox(0.11 * S, 0.068 * S, 0.012 * S, 0.005 * S, 1, 2.4);
  const idTag = markNamedPart(makeMesh('duffel_rear_id_tag', idTagGeo, matLeather));
  idTag.position.set(0, L.bodyBaseY + L.bodyH * 0.68, -L.bagD * 0.5 - 0.008 * S);
  idTag.rotation.z = 0.05;
  animGroup.add(idTag);
  idTagGeo.dispose();

  const matIdDecal = makeCanvasDecal('mat_duffel_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE3C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A351E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2A4D78';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('S.S. COVE', w * 0.5, h * 0.5, w - 24);
  }, { width: 128, height: 64, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('duffel_rear_id_label', idTag, matIdDecal, [0.086 * S, 0.046 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Draped shoulder sling strap curving around the rear-lower perimeter (zero lid interference)
  const slingPts = [
    [L.bagLen * 0.5 + 0.052 * S, L.bodyBaseY + L.bodyH * 0.60, 0],
    [L.bagLen * 0.44, L.bodyBaseY + L.bodyH * 0.36, -L.bagD * 0.5 - 0.028 * S],
    [0.04 * S, L.bodyBaseY + L.bodyH * 0.24, -L.bagD * 0.5 - 0.036 * S],
    [-L.bagLen * 0.44, L.bodyBaseY + L.bodyH * 0.38, -L.bagD * 0.5 - 0.026 * S],
    [-L.bagLen * 0.5 - 0.052 * S, L.bodyBaseY + L.bodyH * 0.60, 0]
  ];
  const slingGeo = makeTaperedTube(slingPts, 0.018 * S, 18, 8, { profile: 'strap', aspect: 0.35 });
  const slingMesh = markNamedPart(makeMesh('duffel_shoulder_sling', slingGeo, matLeather));
  animGroup.add(slingMesh);
  slingGeo.dispose();

  // Hinged top storm flap (Zeroed Rest Pose on lid_pivot, preview openAmount sunk into lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.bagLen * 0.98, L.bagLen * 0.90, L.lidH,
    L.bagD * 0.98, L.bagD * 0.90, L.archH,
    { hollow: true, wallThickness: 0.032 * S }
  );
  const lidMesh = markNamedPart(makeMesh('duffel_storm_flap', lidGeo, matCanvas));
  lidMesh.position.set(0, L.lidH * 0.5, L.bagD * 0.5 - 0.012 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow lid compression bands aligned with body cinch straps
  const lidBandGeo = makeVaultedChestBox(
    strapW + 0.008 * S, strapW + 0.004 * S, L.lidH + 0.012 * S,
    L.bagD + 0.016 * S, L.bagD * 0.92 + 0.016 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  );
  for (const [bIdx, bx] of [[1, -L.bagLen * 0.26], [2, L.bagLen * 0.26]]) {
    const lBand = makeMesh(`duffel_flap_band_${bIdx}`, lidBandGeo, matLeather);
    lBand.position.set(bx, L.lidH * 0.5, L.bagD * 0.5 - 0.012 * S);
    lidOffset.add(lBand);
  }
  lidBandGeo.dispose();

  // Front overhanging leather clasp tongue + focal brass turn-lock affordance
  const tongueGeo = makeRoundedBox(0.088 * S, 0.095 * S, 0.018 * S, 0.007 * S, 1, 2.5);
  const tongueMesh = markNamedPart(makeMesh('duffel_clasp_tongue', tongueGeo, matLeather));
  tongueMesh.position.set(0, -0.014 * S, L.bagD - 0.004 * S);
  lidOffset.add(tongueMesh);
  tongueGeo.dispose();

  const turnLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const turnLock = markNamedPart(makeMesh('duffel_brass_turnlock', turnLockGeo, matBrass));
  turnLock.position.set(0, -0.022 * S, L.bagD + 0.009 * S);
  lidOffset.add(turnLock);
  turnLockGeo.dispose();

  // Sculpted top leather carry handle on lidOffset
  const handlePts = [
    [-0.14 * S, L.lidH + L.archH - 0.012 * S, L.bagD * 0.5 - 0.012 * S],
    [-0.11 * S, L.lidH + L.archH + 0.068 * S, L.bagD * 0.5 - 0.012 * S],
    [0, L.lidH + L.archH + 0.082 * S, L.bagD * 0.5 - 0.012 * S],
    [0.11 * S, L.lidH + L.archH + 0.068 * S, L.bagD * 0.5 - 0.012 * S],
    [0.14 * S, L.lidH + L.archH - 0.012 * S, L.bagD * 0.5 - 0.012 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.015 * S, 14, 8, { profile: 'strap', aspect: 0.55 });
  const handleMesh = markNamedPart(makeMesh('duffel_top_handle', handleGeo, matLeather));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const gripPadGeo = makeRoundedBox(0.12 * S, 0.032 * S, 0.034 * S, 0.011 * S, 1, 2.3);
  const gripPad = makeMesh('duffel_handle_grip', gripPadGeo, matLeather);
  gripPad.position.set(0, L.lidH + L.archH + 0.082 * S, L.bagD * 0.5 - 0.012 * S);
  lidOffset.add(gripPad);
  gripPadGeo.dispose();

  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.038 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const anchor = makeMesh(`duffel_handle_anchor_${sx > 0 ? 'l' : 'r'}`, anchorGeo, matBrass);
    anchor.position.set(sx * 0.14 * S, L.lidH + L.archH - 0.004 * S, L.bagD * 0.5 - 0.012 * S);
    lidOffset.add(anchor);
  }
  anchorGeo.dispose();

  // Structure knob: toggleable side waterproof pouch, rolled oilskin coat, and clipped brass storm beacon
  if (hasSideGear) {
    // 1. Right-end zippered waterproof pouch (embedded into -X end cap)
    const pouchGeo = makeRoundedBox(0.072 * S, L.bodyH * 0.56, L.bagD * 0.52, 0.018 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('duffel_side_pouch', pouchGeo, matOilskin));
    pouchMesh.position.set(-L.bagLen * 0.5 - 0.056 * S, L.bodyBaseY + L.bodyH * 0.44, 0);
    animGroup.add(pouchMesh);
    pouchGeo.dispose();

    const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.8));
    const zipPull = makeMesh('duffel_pouch_zipper', zipPullGeo, matBrass);
    zipPull.position.set(-L.bagLen * 0.5 - 0.092 * S, L.bodyBaseY + L.bodyH * 0.62, 0.042 * S);
    animGroup.add(zipPull);
    zipPullGeo.dispose();

    // 2. Rolled waterproof oilskin raincoat strapped to lower-rear face (clears lid_pivot sweep)
    const rollLen = L.bagLen * 0.62;
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5],
      [L.rRoll * 0.88, -rollLen * 0.5],
      [L.rRoll * 1.02, -rollLen * 0.32],
      [L.rRoll * 0.98, 0],
      [L.rRoll * 1.02, rollLen * 0.32],
      [L.rRoll * 0.88, rollLen * 0.5],
      [0, rollLen * 0.5]
    ], lodSeg(16, 10));
    const rollY = L.bodyBaseY + L.bodyH * 0.34;
    const rollZ = -L.bagD * 0.5 - L.rRoll * 0.78;
    const rollMesh = markNamedPart(makeMesh('duffel_oilskin_roll', rollGeo, matOilskin));
    rollMesh.rotation.z = Math.PI * 0.5;
    rollMesh.position.set(0, rollY, rollZ);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const rollStrapGeo = new THREE.TorusGeometry(L.rRoll + 0.005 * S, 0.009 * S, 6, 14);
    for (const [rIdx, rx] of [[1, -L.bagLen * 0.22], [2, L.bagLen * 0.22]]) {
      const rStrap = makeMesh(`duffel_roll_strap_${rIdx}`, rollStrapGeo, matLeather);
      rStrap.rotation.y = Math.PI * 0.5;
      rStrap.position.set(rx, rollY, rollZ);
      animGroup.add(rStrap);
    }
    rollStrapGeo.dispose();

    // 3. Clipped brass storm beacon lantern hung from +X end D-ring
    const bX = L.bagLen * 0.5 + 0.068 * S;
    const bTopY = L.bodyBaseY + L.bodyH * 0.58;
    const bCenterY = bTopY - 0.115 * S;
    const bZ = 0.012 * S;

    const carabiner = makeStrutBetween(
      'duffel_beacon_clip',
      [L.bagLen * 0.5 + 0.056 * S, bTopY, 0],
      [bX, bCenterY + 0.060 * S, bZ],
      0.007 * S,
      matBrass,
      { embed: 0.010 * S, parent: animGroup }
    );
    markNamedPart(carabiner);

    const bCapGeo = makeLatheProfile([
      [0, 0.022 * S],
      [L.rBeacon * 0.62, 0.018 * S],
      [L.rBeacon * 1.08, 0.004 * S],
      [L.rBeacon * 1.04, -0.010 * S],
      [0, -0.010 * S]
    ], 12);
    const bCap = makeMesh('duffel_beacon_cap', bCapGeo, matBrass);
    bCap.position.set(bX, bCenterY + 0.044 * S, bZ);
    animGroup.add(bCap);
    bCapGeo.dispose();

    const bBaseGeo = makeLatheProfile([
      [0, -0.016 * S],
      [L.rBeacon * 1.06, -0.016 * S],
      [L.rBeacon * 1.02, 0.012 * S],
      [0, 0.012 * S]
    ], 12);
    const bBase = makeMesh('duffel_beacon_base', bBaseGeo, matBrass);
    bBase.position.set(bX, bCenterY - 0.044 * S, bZ);
    animGroup.add(bBase);
    bBaseGeo.dispose();

    const bGlassGeo = new THREE.CylinderGeometry(L.rBeacon * 0.86, L.rBeacon * 0.86, 0.072 * S, 12);
    const bGlass = markNamedPart(makeMesh('duffel_beacon_glass', bGlassGeo, matGlass, false));
    bGlass.position.set(bX, bCenterY, bZ);
    animGroup.add(bGlass);
    bGlassGeo.dispose();

    const bCoreGeo = makeSmoothBlob(L.rBeacon * 0.44, { wSeg: 10, hSeg: 8, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 3 });
    const bCore = markNamedPart(makeMesh('duffel_beacon_core', bCoreGeo, matBeacon, false));
    bCore.position.set(bX, bCenterY, bZ);
    animGroup.add(bCore);
    bCoreGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci / 3) * Math.PI * 2 + 0.35;
      const cx = bX + Math.cos(ang) * L.rBeacon * 0.96;
      const cz = bZ + Math.sin(ang) * L.rBeacon * 0.96;
      makeStrutBetween(
        `duffel_beacon_cage_${ci + 1}`,
        [cx, bCenterY - 0.042 * S, cz],
        [cx, bCenterY + 0.042 * S, cz],
        0.0045 * S,
        matBrass,
        { embed: 0.008 * S, parent: animGroup }
      );
    }
  }

  // Standard sockets and analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.bodyBaseY + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.010 * S, L.bagD * 0.5 - 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bagLen * 0.5 + 0.056 * S, L.bodyBaseY + L.bodyH * 0.60, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sea_duffel',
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