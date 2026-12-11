// Asset: braided_instrument_cable | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Coiled 1/4-inch TS braided instrument cable with machined knurled plugs, strain-relief boots, and leather tie.
// Supports straight/right-angle plug configurations, dynamic coil loop counts, and localized night LED indicators.

export const meta = {
  id: 'braided_instrument_cable',
  name: 'Braided Instrument Cable',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['audio', 'cable', 'instrument', 'guitar', 'studio', 'braided', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Product specification badge anchor floating above the coiled braided cable',
    plug_a_tip: 'Primary 1/4-inch TS instrument jack tip connection point',
    plug_b_tip: 'Secondary 1/4-inch TS instrument jack tip connection point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_tweed',
      options: ['vintage_tweed', 'studio_obsidian', 'crimson_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilLoops: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 5,
      step: 1
    },
    plugStyle: {
      type: 'select',
      group: 'structure',
      default: 'straight_angled',
      options: ['straight_pair', 'straight_angled', 'angled_pair']
    },
    hasCableTie: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Tweed Pro',
      values: { colorway: 'vintage_tweed', accentColor: '', coilLoops: 3, plugStyle: 'straight_angled', hasCableTie: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Studio Patch',
      values: { colorway: 'studio_obsidian', accentColor: '', coilLoops: 2, plugStyle: 'straight_pair', hasCableTie: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Stage Coil',
      values: { colorway: 'crimson_stage', accentColor: '', coilLoops: 5, plugStyle: 'straight_angled', hasCableTie: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Studio Signal',
      values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', coilLoops: 4, plugStyle: 'angled_pair', hasCableTie: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Right-Angle Loom',
      values: { colorway: 'vintage_tweed', accentColor: '#FF9E2C', coilLoops: 3, plugStyle: 'angled_pair', hasCableTie: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_over_ear_headphones',
    'guitar_overdrive_pedal',
    'desktop_audio_interface',
    'condenser_studio_microphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_tweed', 'studio_obsidian', 'crimson_stage'], 'vintage_tweed');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilLoops = clampInt(options.coilLoops, 2, 5, 3);
  const plugStyle = pick(options.plugStyle, ['straight_pair', 'straight_angled', 'angled_pair'], 'straight_angled');
  const hasCableTie = options.hasCableTie !== undefined ? Boolean(options.hasCableTie) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilLoops, plugStyle, hasCableTie, nightMode, scale: scaleVal
  });

  const PALETTES = {
    vintage_tweed: {
      braid: '#C89F5D',
      tracer: '#5C3A21',
      barrel: '#3B424D',
      gold: '#E5B64C',
      rubber: '#252930',
      leather: '#6E4226',
      led: '#FF9E2C'
    },
    studio_obsidian: {
      braid: '#353C46',
      tracer: '#5A6576',
      barrel: '#B4C0CE',
      gold: '#E8BC52',
      rubber: '#1F2329',
      leather: '#2C323B',
      led: '#00E5FF'
    },
    crimson_stage: {
      braid: '#A8323E',
      tracer: '#2D2326',
      barrel: '#343A45',
      gold: '#F0C254',
      rubber: '#22262C',
      leather: '#4E2921',
      led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_tweed;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const rCable = 0.028 * S;
  const rCoilX = 0.34 * S;
  const rCoilZ = 0.30 * S;
  const rBarrel = 0.045 * S;
  const rSleeve = 0.017 * S;
  const barrelLen = 0.165 * S;
  const bootLen = 0.095 * S;
  const jackLen = 0.135 * S;
  const coilLayerH = rCable * 1.72;
  const L = strictLayout({
    S, coilLoops, rCable, rCoilX, rCoilZ, rBarrel, rSleeve,
    barrelLen, bootLen, jackLen, coilLayerH
  });

  const matBraid = makeMat('mat_cable_braid', 'cloth_accent', {
    color: pal.braid, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', normalScale: 1.35
  });
  const matTracer = makeMat('mat_cable_tracer', 'secondary_trim', {
    color: pal.tracer, roughness: 0.80, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matBarrel = makeMat('mat_plug_barrel', 'metal_hardware', {
    color: pal.barrel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
  });
  const matGold = makeMat('mat_plug_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_plug_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_cable_tie', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matLed = makeMat('mat_signal_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_tweed;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cable_braid) matByName.mat_cable_braid.color.set(p.braid);
    if (matByName.mat_cable_tracer) matByName.mat_cable_tracer.color.set(p.tracer);
    if (matByName.mat_plug_barrel) matByName.mat_plug_barrel.color.set(p.barrel);
    if (matByName.mat_plug_gold) matByName.mat_plug_gold.color.set(p.gold);
    if (matByName.mat_plug_rubber) matByName.mat_plug_rubber.color.set(p.rubber);
    if (matByName.mat_cable_tie) matByName.mat_cable_tie.color.set(p.leather);
    if (matByName.mat_signal_led) {
      matByName.mat_signal_led.color.set(gHex);
      setDayEmissive(matByName.mat_signal_led, gHex, 0.22);
      setNightEmissive(matByName.mat_signal_led, gHex, 1.45);
    }
  });

  const coilSpecs = [];
  for (let i = 0; i < L.coilLoops; i++) {
    const isUpper = i >= 2;
    const rowIdx = isUpper ? (i - 2) : i;
    const rOffset = isUpper
      ? (rowIdx - 0.5 * Math.max(0, L.coilLoops - 3)) * (L.rCable * 1.95)
      : (rowIdx - 0.5) * (L.rCable * 2.02);
    const rx = L.rCoilX + rOffset;
    const rz = L.rCoilZ + rOffset * 0.94;
    const baseY = isUpper ? (L.rCable + L.coilLayerH) : L.rCable;
    coilSpecs.push({ rx, rz, baseY, phase: i * 1.35 });

    const pts = [];
    const segs = 28;
    for (let k = 0; k < segs; k++) {
      const th = (k / segs) * Math.PI * 2;
      const waveY = isUpper ? Math.sin(th * 2 + i) * 0.004 * S : 0;
      const ox = Math.cos(th) * rx;
      const oz = Math.sin(th) * rz;
      pts.push([ox, Math.max(L.rCable, baseY + waveY), oz]);
    }
    const loopGeo = makeTaperedTube(pts, L.rCable, { tubularSeg: 38, radialSeg: 10, closed: true });
    const loopMesh = markNamedPart(makeMesh(`cable_coil_loop_${i + 1}`, loopGeo, matBraid));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  const topSpec = coilSpecs[coilSpecs.length - 1];
  const tracerPtsA = [];
  const tracerPtsB = [];
  const tracerSamples = 48;
  for (let k = 0; k < tracerSamples; k++) {
    const th = (k / tracerSamples) * Math.PI * 2;
    const cx = Math.cos(th) * topSpec.rx;
    const cz = Math.sin(th) * topSpec.rz;
    const cy = topSpec.baseY;
    const radX = Math.cos(th);
    const radZ = Math.sin(th);
    const spinA = th * 14;
    const spinB = -th * 14 + Math.PI * 0.5;
    const rHelix = L.rCable * 0.94;
    tracerPtsA.push([
      cx + radX * Math.cos(spinA) * rHelix,
      cy + Math.sin(spinA) * rHelix,
      cz + radZ * Math.cos(spinA) * rHelix
    ]);
    tracerPtsB.push([
      cx + radX * Math.cos(spinB) * rHelix,
      cy + Math.sin(spinB) * rHelix,
      cz + radZ * Math.cos(spinB) * rHelix
    ]);
  }
  const tracerGeoA = makeTaperedTube(tracerPtsA, 0.0052 * S, { tubularSeg: 52, radialSeg: 6, closed: true });
  const tracerGeoB = makeTaperedTube(tracerPtsB, 0.0052 * S, { tubularSeg: 52, radialSeg: 6, closed: true });
  animGroup.add(makeMesh('cable_braid_tracer_a', tracerGeoA, matTracer));
  animGroup.add(makeMesh('cable_braid_tracer_b', tracerGeoB, matTracer));
  tracerGeoA.dispose();
  tracerGeoB.dispose();

  const buildLeadAndPlug = (tag, sideSign, isRightAngle, anchorZ, endPos, yawRad) => {
    const exitX = sideSign * (L.rCoilX * 0.68);
    const exitZ = anchorZ;
    const midX = sideSign * (L.rCoilX * 0.82);
    const midZ = anchorZ + 0.14 * S;
    const dirX = Math.sin(yawRad);
    const dirZ = Math.cos(yawRad);
    const prePlugX = endPos[0] - dirX * 0.055 * S;
    const prePlugZ = endPos[2] - dirZ * 0.055 * S;
    const embedX = endPos[0] + dirX * 0.018 * S;
    const embedZ = endPos[2] + dirZ * 0.018 * S;

    const leadPts = [
      [exitX * 0.86, L.rCable * 1.12, exitZ - 0.03 * S],
      [exitX, L.rCable * 1.06, exitZ],
      [midX, L.rCable * 1.15, midZ],
      [prePlugX, endPos[1] * 0.86, prePlugZ],
      [embedX, endPos[1], embedZ]
    ];
    const leadGeo = makeTaperedTube(leadPts, L.rCable, { tubularSeg: 24, radialSeg: 10 });
    const leadMesh = markNamedPart(makeMesh(`cable_lead_${tag}`, leadGeo, matBraid));
    animGroup.add(leadMesh);
    leadGeo.dispose();

    const idBandGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rCable * 1.16, -0.016 * S], [L.rCable * 1.18, 0],
      [L.rCable * 1.16, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const idBand = makeMesh(`cable_id_band_${tag}`, idBandGeo, matGold);
    idBand.position.set(prePlugX, endPos[1] * 0.90, prePlugZ);
    idBand.rotation.set(Math.PI * 0.5, 0, -yawRad);
    animGroup.add(idBand);
    idBandGeo.dispose();

    const plugGroup = makeGroup(`plug_${tag}_assembly`);
    plugGroup.position.set(endPos[0], endPos[1], endPos[2]);
    plugGroup.rotation.y = yawRad;
    animGroup.add(plugGroup);

    const ferruleGeo = makeLatheProfile([
      [0, -0.012 * S], [L.rCable * 1.12, -0.012 * S], [L.rCable * 1.15, 0.010 * S],
      [L.rCable * 1.24, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const ferrule = makeMesh(`plug_${tag}_ferrule`, ferruleGeo, matRubber);
    ferrule.rotation.x = Math.PI * 0.5;
    plugGroup.add(ferrule);
    ferruleGeo.dispose();

    const bootPts = [[0, 0.014 * S], [L.rCable * 1.18, 0.014 * S]];
    for (let r = 0; r < 4; r++) {
      const y0 = 0.022 * S + r * 0.016 * S;
      const radOut = L.rCable * (1.28 + r * 0.07);
      const radIn = radOut - 0.006 * S;
      bootPts.push([radOut, y0 + 0.003 * S], [radOut, y0 + 0.009 * S], [radIn, y0 + 0.013 * S]);
    }
    bootPts.push([L.rBarrel * 0.92, L.bootLen], [0, L.bootLen]);
    const bootGeo = makeLatheProfile(bootPts, 16);
    const bootMesh = markNamedPart(makeMesh(`plug_${tag}_boot`, bootGeo, matRubber));
    bootMesh.rotation.x = Math.PI * 0.5;
    plugGroup.add(bootMesh);
    bootGeo.dispose();

    const springGeo = new THREE.TorusGeometry(L.rCable * 1.24, 0.0042 * S, 6, 16);
    for (const [sIdx, sz] of [[1, 0.026 * S], [2, 0.042 * S]]) {
      const sp = makeMesh(`plug_${tag}_spring_${sIdx}`, springGeo, matGold);
      sp.position.set(0, 0, sz);
      plugGroup.add(sp);
    }
    springGeo.dispose();

    const ledGeo = makeLatheProfile([
      [0, L.bootLen - 0.006 * S], [L.rBarrel * 0.98, L.bootLen - 0.006 * S],
      [L.rBarrel * 1.01, L.bootLen + 0.002 * S], [L.rBarrel * 0.98, L.bootLen + 0.010 * S],
      [0, L.bootLen + 0.010 * S]
    ], 16);
    const ledMesh = makeMesh(`plug_${tag}_led`, ledGeo, matLed, false);
    ledMesh.rotation.x = Math.PI * 0.5;
    plugGroup.add(ledMesh);
    ledGeo.dispose();

    const jackPts = [
      [0, 0], [L.rSleeve, 0], [L.rSleeve, L.jackLen * 0.66],
      [L.rSleeve * 0.84, L.jackLen * 0.68], [L.rSleeve * 0.84, L.jackLen * 0.76],
      [L.rSleeve * 1.06, L.jackLen * 0.82], [L.rSleeve * 0.72, L.jackLen * 0.96],
      [0, L.jackLen]
    ];
    const jackGeo = makeLatheProfile(jackPts, 16);
    const insGeo = makeLatheProfile([
      [0, L.jackLen * 0.655], [L.rSleeve * 1.02, L.jackLen * 0.655],
      [L.rSleeve * 1.02, L.jackLen * 0.765], [0, L.jackLen * 0.765]
    ], 16);
    const collarGeo = makeLatheProfile([
      [0, 0], [L.rBarrel * 0.82, 0], [L.rBarrel * 0.76, 0.016 * S],
      [L.rSleeve * 1.48, 0.024 * S], [0, 0.024 * S]
    ], 16);

    if (!isRightAngle) {
      const zStart = L.bootLen + 0.006 * S;
      const barrelGeo = makeLatheProfile([
        [0, zStart], [L.rBarrel * 0.94, zStart], [L.rBarrel, zStart + 0.012 * S],
        [L.rBarrel, zStart + L.barrelLen - 0.024 * S], [L.rBarrel * 0.84, zStart + L.barrelLen],
        [0, zStart + L.barrelLen]
      ], 18);
      const barrelMesh = markNamedPart(makeMesh(`plug_${tag}_barrel`, barrelGeo, matBarrel));
      barrelMesh.rotation.x = Math.PI * 0.5;
      plugGroup.add(barrelMesh);
      barrelGeo.dispose();

      const knurlGeo = makeLatheProfile([
        [0, zStart + 0.028 * S], [L.rBarrel * 1.045, zStart + 0.032 * S],
        [L.rBarrel * 1.045, zStart + L.barrelLen - 0.048 * S], [0, zStart + L.barrelLen - 0.044 * S]
      ], 18);
      const knurlMesh = makeMesh(`plug_${tag}_knurl`, knurlGeo, matBarrel);
      knurlMesh.rotation.x = Math.PI * 0.5;
      plugGroup.add(knurlMesh);
      knurlGeo.dispose();

      const collarMesh = makeMesh(`plug_${tag}_collar`, collarGeo, matGold);
      collarMesh.rotation.x = Math.PI * 0.5;
      collarMesh.position.set(0, 0, zStart + L.barrelLen - 0.004 * S);
      plugGroup.add(collarMesh);

      const jackBaseZ = zStart + L.barrelLen + 0.016 * S;
      const jackMesh = markNamedPart(makeMesh(`plug_${tag}_jack`, jackGeo, matGold));
      jackMesh.rotation.x = Math.PI * 0.5;
      jackMesh.position.set(0, 0, jackBaseZ);
      plugGroup.add(jackMesh);

      const insMesh = makeMesh(`plug_${tag}_insulator`, insGeo, matRubber);
      insMesh.rotation.x = Math.PI * 0.5;
      insMesh.position.set(0, 0, jackBaseZ);
      plugGroup.add(insMesh);

      addSocket(`plug_${tag}_tip`, plugGroup, [0, 0, jackBaseZ + L.jackLen], [0, 0, 0], {
        provides: 'pipe_port'
      });
    } else {
      const zCenter = L.bootLen + 0.056 * S;
      const elbowW = 0.106 * S;
      const elbowH = 0.068 * S;
      const elbowD = 0.112 * S;
      const elbowGeo = bakeConvexEdgeHighlight(makeRoundedBox(elbowW, elbowH, elbowD, 0.018 * S, 2, roleProfile.smoothness));
      const elbowMesh = markNamedPart(makeMesh(`plug_${tag}_elbow`, elbowGeo, matBarrel));
      elbowMesh.position.set(0, 0, zCenter);
      plugGroup.add(elbowMesh);
      elbowGeo.dispose();

      const capPlateGeo = makeRecessedPanel(elbowW * 0.72, elbowD * 0.72, 0.016 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
      const capPlate = makeMesh(`plug_${tag}_elbow_cap`, capPlateGeo, matBarrel);
      capPlate.position.set(0, elbowH * 0.5 - 0.003 * S, zCenter);
      plugGroup.add(capPlate);
      capPlateGeo.dispose();

      const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 6);
      for (const [scIdx, sx, sz] of [[1, -0.026 * S, -0.026 * S], [2, 0.026 * S, 0.026 * S]]) {
        const sc = makeMesh(`plug_${tag}_screw_${scIdx}`, screwGeo, matGold);
        sc.position.set(sx, elbowH * 0.5 + 0.004 * S, zCenter + sz);
        plugGroup.add(sc);
      }
      screwGeo.dispose();

      const jackDir = -sideSign;
      const bossX = jackDir * (elbowW * 0.5 - 0.004 * S);
      const collarMesh = makeMesh(`plug_${tag}_collar`, collarGeo, matGold);
      collarMesh.rotation.z = -jackDir * Math.PI * 0.5;
      collarMesh.position.set(bossX, 0, zCenter);
      plugGroup.add(collarMesh);

      const jackBaseX = bossX + jackDir * 0.018 * S;
      const jackMesh = markNamedPart(makeMesh(`plug_${tag}_jack`, jackGeo, matGold));
      jackMesh.rotation.z = -jackDir * Math.PI * 0.5;
      jackMesh.position.set(jackBaseX, 0, zCenter);
      plugGroup.add(jackMesh);

      const insMesh = makeMesh(`plug_${tag}_insulator`, insGeo, matRubber);
      insMesh.rotation.z = -jackDir * Math.PI * 0.5;
      insMesh.position.set(jackBaseX, 0, zCenter);
      plugGroup.add(insMesh);

      addSocket(`plug_${tag}_tip`, plugGroup, [jackBaseX + jackDir * L.jackLen, 0, zCenter], [0, jackDir * Math.PI * 0.5, 0], {
        provides: 'pipe_port'
      });
    }

    jackGeo.dispose();
    insGeo.dispose();
    collarGeo.dispose();
  };

  const isPlugAAngled = plugStyle === 'angled_pair';
  const isPlugBAngled = plugStyle === 'straight_angled' || plugStyle === 'angled_pair';

  buildLeadAndPlug('a', -1, isPlugAAngled, L.rCoilZ * 0.80, [-0.18 * S, 0.052 * S, L.rCoilZ + 0.14 * S], -0.26);
  buildLeadAndPlug('b', 1, isPlugBAngled, L.rCoilZ * 0.72, [0.22 * S, 0.052 * S, L.rCoilZ + 0.10 * S], 0.34);

  const stackTopY = (L.coilLoops > 2 ? (L.rCable + L.coilLayerH) : L.rCable) + L.rCable;
  const rearZCenter = -L.rCoilZ;
  const bundleSpanZ = L.rCable * (L.coilLoops >= 4 ? 3.2 : 2.3);

  if (hasCableTie) {
    const tiePts = [];
    const tieSegs = 20;
    const strapRx = bundleSpanZ * 0.54 + 0.010 * S;
    const strapRy = stackTopY * 0.52 + 0.008 * S;
    const strapCy = stackTopY * 0.50;
    for (let k = 0; k < tieSegs; k++) {
      const th = (k / tieSegs) * Math.PI * 2;
      tiePts.push([0, Math.max(0.006 * S, strapCy + Math.sin(th) * strapRy), rearZCenter + Math.cos(th) * strapRx]);
    }
    const tieGeo = makeTaperedTube(tiePts, 0.011 * S, {
      tubularSeg: 28, radialSeg: 8, closed: true, profile: 'strap', aspect: 2.8, widthHint: [1, 0, 0]
    });
    const tieMesh = markNamedPart(makeMesh('cable_tie_strap', tieGeo, matLeather));
    animGroup.add(tieMesh);
    tieGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.052 * S, 0.006 * S, 2, roleProfile.smoothness));
    const keeper = makeMesh('cable_tie_keeper', keeperGeo, matLeather);
    keeper.position.set(0, strapCy + strapRy + 0.004 * S, rearZCenter);
    animGroup.add(keeper);
    keeperGeo.dispose();

    const snapGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.018 * S, 0.006 * S], [0.014 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const snap = makeMesh('cable_tie_snap', snapGeo, matGold);
    snap.position.set(0, strapCy + strapRy + 0.011 * S, rearZCenter);
    animGroup.add(snap);
    snapGeo.dispose();

    const tagW = 0.145 * S;
    const tagH = 0.014 * S;
    const tagD = 0.078 * S;
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.005 * S, 2, roleProfile.smoothness));
    const tagMesh = markNamedPart(makeMesh('cable_brand_tag', tagGeo, matLeather));
    tagMesh.position.set(0.115 * S, strapCy + strapRy - 0.002 * S, rearZCenter - 0.016 * S);
    tagMesh.rotation.set(0.08, -0.22, -0.06);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_cable_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E1B18';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E5B64C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#F5E6C8';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PRO AUDIO', w * 0.5, h * 0.38, w - 64);
      ctx2d.fillStyle = '#E5B64C';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('6.35MM BRAIDED', w * 0.5, h * 0.70, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('cable_brand_tag_face', tagMesh, matTagDecal, [tagW * 0.84, tagD * 0.80], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, stackTopY * 0.92, bundleSpanZ + 0.028 * S, 0.010 * S, 2, roleProfile.smoothness));
    const clipMesh = markNamedPart(makeMesh('cable_rear_binder_clip', clipGeo, matRubber));
    clipMesh.position.set(0, stackTopY * 0.48, rearZCenter);
    animGroup.add(clipMesh);
    clipGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, stackTopY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_braided_cable_bundle',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}