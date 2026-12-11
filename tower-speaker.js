// Asset: tower_speaker | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted audiophile floorstanding tower speaker with modular woofer stack, optional Nautilus-style top tweeter pod, brass isolation spikes, and rear bi-wire terminal panel.
export const meta = {
  id: 'tower_speaker',
  name: 'Hi-Fi Tower Speaker',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'audio_source', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['speaker', 'tower_speaker', 'audio', 'hifi', 'interior', 'furniture', 'music'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cabinet surface for placing small decor, vinyl sleeves, or wireless audio receivers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'piano_obsidian', 'nordic_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.06
    },
    wooferCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasTopTweeterPod: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Audiophile Tower',
      values: { colorway: 'walnut_brass', accentColor: '', towerHeight: 1.12, wooferCount: 2, hasTopTweeterPod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Column',
      values: { colorway: 'nordic_oak', accentColor: '', towerHeight: 0.88, wooferCount: 1, hasTopTweeterPod: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Flagship Obsidian Reference',
      values: { colorway: 'piano_obsidian', accentColor: '', towerHeight: 1.36, wooferCount: 3, hasTopTweeterPod: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Studio Glow',
      values: { colorway: 'piano_obsidian', accentColor: '#00E5FF', towerHeight: 1.18, wooferCount: 2, hasTopTweeterPod: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Triple-Woofer Flush Tower',
      values: { colorway: 'nordic_oak', accentColor: '#FF9E2C', towerHeight: 1.06, wooferCount: 3, hasTopTweeterPod: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vinyl_turntable_console',
    'studio_subwoofer_cube',
    'acoustic_bookshelf_speaker',
    'hifi_tube_amplifier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'piano_obsidian', 'nordic_oak'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.88, 1.36, 1.12);
  const wooferCount = clampInt(options.wooferCount, 1, 3, 2);
  const hasTopTweeterPod = options.hasTopTweeterPod !== undefined ? Boolean(options.hasTopTweeterPod) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, wooferCount, hasTopTweeterPod, nightMode, scale: scaleVal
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
    walnut_brass:   { cab: '#7D4E2A', baffle: '#2B3038', metal: '#D4A24C', dark: '#2E343E', cone: '#B87333', rubber: '#1F2329', glow: '#FF9E2C' },
    piano_obsidian: { cab: '#272C35', baffle: '#1C2027', metal: '#C4CFD9', dark: '#353C47', cone: '#D4A438', rubber: '#191C22', glow: '#00E5FF' },
    nordic_oak:     { cab: '#CFA87A', baffle: '#EAE3D5', metal: '#5C6573', dark: '#343B46', cone: '#454E5C', rubber: '#282D35', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = 0.28 * S;
  const cabD = 0.34 * S;
  const cabH = towerHeight * S;
  const plinthW = cabW + 0.084 * S;
  const plinthD = cabD + 0.084 * S;
  const plinthH = 0.036 * S;
  const spikeH = 0.032 * S;
  const cabBaseY = spikeH + plinthH;
  const cabTopY = cabBaseY + cabH;
  const baffleW = cabW - 0.034 * S;
  const baffleH = cabH - 0.044 * S;
  const baffleD = 0.036 * S;
  const baffleZ = cabD * 0.5 - 0.004 * S;
  const baffleFrontZ = baffleZ + baffleD * 0.5;
  const rWoofer = (wooferCount === 3 ? 0.072 : 0.082) * S;
  const rMid = 0.056 * S;
  const rTweeter = 0.036 * S;
  const rPort = 0.032 * S;
  const podH = 0.115 * S;
  const rPod = 0.042 * S;
  const podLen = 0.175 * S;

  const L = strictLayout({
    S, cabW, cabD, cabH, plinthW, plinthD, plinthH, spikeH,
    cabBaseY, cabTopY, baffleW, baffleH, baffleD, baffleZ, baffleFrontZ,
    rWoofer, rMid, rTweeter, rPort, podH, rPod, podLen,
    wooferCount, hasTopTweeterPod, smoothness: roleProfile.smoothness || 2.35
  });

  const matCab = makeMat('mat_speaker_cab', 'wood_natural', {
    color: pal.cab, roughness: 0.70, metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'none'
  });
  const matBaffle = makeMat('mat_speaker_baffle', 'secondary_trim', {
    color: pal.baffle, roughness: 0.84, metalness: 0.02, microKind: 'leather'
  });
  const matMetal = makeMat('mat_speaker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_speaker_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCone = makeMat('mat_speaker_cone', 'cloth_accent', {
    color: pal.cone, roughness: 0.46, metalness: 0.18, microKind: 'carbon_weave'
  });
  const matRubber = makeMat('mat_speaker_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matRedPost = makeMat('mat_binding_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.06
  });
  const matGlow = makeMat('mat_speaker_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_speaker_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EAECEF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AURA HI-FI', w * 0.5, h * 0.38, w - 32);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 5 ? '#3FB950' : (i < 7 ? '#FF9E2C' : '#FF3B6B');
      ctx2d.fillRect(36 + i * 23, h * 0.64, 17, 10);
    }
  }, {
    width: 256, height: 64, roughness: 0.26, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_speaker_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL TS-800 PRO', w * 0.5, 36, w - 28);
    ctx2d.fillStyle = '#A8B3C2';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('8 OHMS  |  250W RMS  |  28Hz-32kHz', w * 0.5, 68, w - 28);
    ctx2d.fillText('BI-WIRE / BI-AMP REFERENCE SERIES', w * 0.5, 96, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_speaker_cab) matByName.mat_speaker_cab.color.set(p.cab);
    if (matByName.mat_speaker_baffle) matByName.mat_speaker_baffle.color.set(p.baffle);
    if (matByName.mat_speaker_metal) matByName.mat_speaker_metal.color.set(p.metal);
    if (matByName.mat_speaker_dark) matByName.mat_speaker_dark.color.set(p.dark);
    if (matByName.mat_speaker_cone) matByName.mat_speaker_cone.color.set(p.cone);
    if (matByName.mat_speaker_rubber) matByName.mat_speaker_rubber.color.set(p.rubber);
    if (matByName.mat_speaker_led) {
      matByName.mat_speaker_led.color.set(gHex);
      setDayEmissive(matByName.mat_speaker_led, gHex, 0.20);
      setNightEmissive(matByName.mat_speaker_led, gHex, 1.40);
    }
    if (matByName.mat_speaker_front_badge) {
      setDayEmissive(matByName.mat_speaker_front_badge, gHex, 0.05);
      setNightEmissive(matByName.mat_speaker_front_badge, gHex, 0.55);
    }
  });

  // 1. Floor Isolation Spikes, Floor Pucks & Outrigger Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('speaker_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.spikeH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const spikeSeg = lodSeg(12, 8);
  const puckGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.006 * S], [0.014 * S, 0.008 * S], [0, 0.008 * S]], spikeSeg);
  const spikeGeo = makeLatheProfile([[0, 0.005 * S], [0.003 * S, 0.006 * S], [0.014 * S, L.spikeH], [0.014 * S, L.spikeH + 0.014 * S], [0, L.spikeH + 0.014 * S]], spikeSeg);
  const nutGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.010 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 8);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.032 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.032 * S);
      const puck = makeMesh(`speaker_puck_${tag}`, puckGeo, matRubber);
      puck.position.set(fx, 0, fz);
      const spike = makeMesh(`speaker_spike_${tag}`, spikeGeo, matMetal);
      spike.position.set(fx, 0, fz);
      const nut = makeMesh(`speaker_plinth_nut_${tag}`, nutGeo, matMetal);
      nut.position.set(fx, L.cabBaseY - 0.002 * S, fz);
      animGroup.add(puck, spike, nut);
    }
  }
  puckGeo.dispose();
  spikeGeo.dispose();
  nutGeo.dispose();

  // 2. Primary Tapered Acoustic Cabinet & Side/Top Trim
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.022 * S, 2, L.smoothness, 0.95);
  const cabMesh = markNamedPart(makeMesh('speaker_cabinet', cabGeo, matCab));
  cabMesh.position.set(0, L.cabBaseY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const topInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.74, 0.012 * S, L.cabD * 0.74, 0.005 * S, 1, 2.5));
  const topInlay = markNamedPart(makeMesh('speaker_top_inlay', topInlayGeo, matDark));
  topInlay.position.set(0, L.cabTopY - 0.002 * S, 0);
  animGroup.add(topInlay);
  topInlayGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.cabH * 0.84, 0.024 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`speaker_side_trim_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matMetal);
    rib.position.set(sx * (L.cabW * 0.492), L.cabBaseY + L.cabH * 0.5, 0.02 * S);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // 3. Front Acoustic Baffle (+Z)
  const baffleGeo = makeRoundedBox(L.baffleW, L.baffleH, L.baffleD, 0.012 * S, 2, 2.4);
  const baffleMesh = markNamedPart(makeMesh('speaker_front_baffle', baffleGeo, matBaffle));
  baffleMesh.position.set(0, L.cabBaseY + L.cabH * 0.5, L.baffleZ);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  // Local helper inside buildAsset for sculpting multi-part acoustic drivers
  const drvSeg = lodSeg(18, 12);
  const boltGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.007 * S, 6);

  const buildDriver = (namePrefix, yPos, rOuter, isMid) => {
    const rSurroundOut = rOuter * 0.84;
    const rSurroundIn = rOuter * 0.68;
    const rPlug = rOuter * (isMid ? 0.24 : 0.28);

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rSurroundOut * 0.96, -0.004 * S],
      [rOuter, -0.004 * S],
      [rOuter, 0.006 * S],
      [rOuter * 0.94, 0.010 * S],
      [rSurroundOut, 0.008 * S],
      [rSurroundOut * 0.96, -0.004 * S]
    ], drvSeg));
    const bezel = markNamedPart(makeMesh(`${namePrefix}_bezel`, bezelGeo, matMetal));
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(0, yPos, L.baffleFrontZ);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const surGeo = makeLatheProfile([
      [rSurroundIn, -0.002 * S],
      [rSurroundIn * 1.05, 0.006 * S],
      [(rSurroundIn + rSurroundOut) * 0.5, 0.011 * S],
      [rSurroundOut * 0.97, 0.006 * S],
      [rSurroundOut, -0.002 * S]
    ], drvSeg);
    const surround = makeMesh(`${namePrefix}_surround`, surGeo, matRubber);
    surround.rotation.x = Math.PI * 0.5;
    surround.position.set(0, yPos, L.baffleFrontZ);
    animGroup.add(surround);
    surGeo.dispose();

    const coneDepth = rOuter * 0.24;
    const coneGeo = makeLatheProfile([
      [0, -coneDepth],
      [rPlug, -coneDepth],
      [rSurroundIn * 0.62, -coneDepth * 0.58],
      [rSurroundIn * 1.02, 0.001 * S],
      [rSurroundIn * 0.94, -0.004 * S],
      [0, -coneDepth - 0.004 * S]
    ], drvSeg);
    const cone = markNamedPart(makeMesh(`${namePrefix}_cone`, coneGeo, matCone));
    cone.rotation.x = Math.PI * 0.5;
    cone.position.set(0, yPos, L.baffleFrontZ);
    animGroup.add(cone);
    coneGeo.dispose();

    const plugGeo = makeLatheProfile([
      [0, -coneDepth - 0.002 * S],
      [rPlug * 1.02, -coneDepth],
      [rPlug * 0.88, -coneDepth + rPlug * 0.55],
      [rPlug * 0.42, -coneDepth + rPlug * 0.96],
      [0, -coneDepth + rPlug * (isMid ? 1.25 : 1.05)]
    ], lodSeg(12, 8));
    const plug = makeMesh(`${namePrefix}_dustcap`, plugGeo, isMid ? matMetal : matDark);
    plug.rotation.x = Math.PI * 0.5;
    plug.position.set(0, yPos, L.baffleFrontZ);
    animGroup.add(plug);
    plugGeo.dispose();

    const rBoltRing = rOuter * 0.93;
    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * 0.5 + 0.25) * Math.PI;
      const bolt = makeMesh(`${namePrefix}_bolt_${bi + 1}`, boltGeo, matDark);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(Math.cos(ang) * rBoltRing, yPos + Math.sin(ang) * rBoltRing, L.baffleFrontZ + 0.008 * S);
      animGroup.add(bolt);
    }
  };

  // 4. Modular Woofer Stack (1–3 Woofers) + Midrange + Tweeter
  const portY = L.cabBaseY + 0.11 * S;
  const wooferZoneBot = portY + L.rPort + L.rWoofer + 0.036 * S;
  const midY = L.cabTopY - (L.hasTopTweeterPod ? 0.145 * S : 0.245 * S);
  const wooferZoneTop = midY - L.rMid - L.rWoofer - 0.030 * S;

  for (let wi = 0; wi < L.wooferCount; wi++) {
    const t = L.wooferCount === 1 ? 0.5 : wi / (L.wooferCount - 1);
    const wy = wooferZoneBot + (wooferZoneTop - wooferZoneBot) * t;
    buildDriver(`speaker_woofer_${wi + 1}`, wy, L.rWoofer, false);
  }
  buildDriver('speaker_midrange', midY, L.rMid, true);

  if (L.hasTopTweeterPod) {
    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.072 * S, 0.008 * S, 1, 2.5));
    const neck = markNamedPart(makeMesh('speaker_tweeter_neck', neckGeo, matMetal));
    neck.position.set(0, L.cabTopY + 0.018 * S, 0.02 * S);
    animGroup.add(neck);
    neckGeo.dispose();

    const podY = L.cabTopY + L.rPod + 0.034 * S;
    const podGeo = makeLatheProfile([
      [0, -L.podLen * 0.62],
      [0.008 * S, -L.podLen * 0.58],
      [L.rPod * 0.45, -L.podLen * 0.28],
      [L.rPod * 0.88, 0.0],
      [L.rPod, L.podLen * 0.24],
      [L.rPod * 0.94, L.podLen * 0.36],
      [L.rPod * 0.72, L.podLen * 0.36],
      [L.rPod * 0.62, L.podLen * 0.24],
      [0, L.podLen * 0.24]
    ], drvSeg);
    const podMesh = markNamedPart(makeMesh('speaker_tweeter_pod', podGeo, matDark));
    podMesh.rotation.x = Math.PI * 0.5;
    podMesh.position.set(0, podY, 0.038 * S);
    animGroup.add(podMesh);
    podGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rPod * 0.64, 0],
      [L.rPod * 0.52, 0.014 * S],
      [0, 0.022 * S]
    ], lodSeg(14, 8));
    const domeMesh = makeMesh('speaker_tweeter_dome', domeGeo, matMetal);
    domeMesh.rotation.x = Math.PI * 0.5;
    domeMesh.position.set(0, podY, 0.038 * S + L.podLen * 0.25);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const ledRing = makeMesh('speaker_tweeter_led_ring', new THREE.TorusGeometry(L.rPod * 0.82, 0.0032 * S, 8, drvSeg), matGlow, false);
    ledRing.position.set(0, podY, 0.038 * S + L.podLen * 0.355);
    animGroup.add(ledRing);
  } else {
    const tweetY = L.cabTopY - 0.115 * S;
    const wgGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rTweeter * 0.52, -0.006 * S],
      [L.rTweeter, -0.004 * S],
      [L.rTweeter, 0.007 * S],
      [L.rTweeter * 0.90, 0.010 * S],
      [L.rTweeter * 0.55, -0.004 * S]
    ], drvSeg));
    const wgMesh = markNamedPart(makeMesh('speaker_tweeter_waveguide', wgGeo, matMetal));
    wgMesh.rotation.x = Math.PI * 0.5;
    wgMesh.position.set(0, tweetY, L.baffleFrontZ);
    animGroup.add(wgMesh);
    wgGeo.dispose();

    const twDomeGeo = makeLatheProfile([
      [0, -0.004 * S],
      [L.rTweeter * 0.52, -0.004 * S],
      [L.rTweeter * 0.36, 0.008 * S],
      [0, 0.012 * S]
    ], lodSeg(12, 8));
    const twDome = makeMesh('speaker_tweeter_dome', twDomeGeo, matDark);
    twDome.rotation.x = Math.PI * 0.5;
    twDome.position.set(0, tweetY, L.baffleFrontZ);
    animGroup.add(twDome);
    twDomeGeo.dispose();
  }
  boltGeo.dispose();

  // 5. Front Bass Reflex Port, Audiophile Badge & Power Status LED
  const portGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rPort * 0.72, -0.022 * S],
    [L.rPort * 0.72, 0.0],
    [L.rPort * 0.96, 0.008 * S],
    [L.rPort * 1.12, 0.008 * S],
    [L.rPort * 1.12, -0.004 * S],
    [L.rPort * 0.80, -0.004 * S],
    [0, -0.025 * S]
  ], drvSeg);
  const frontPort = markNamedPart(makeMesh('speaker_bass_port_front', portGeo, matDark));
  frontPort.rotation.x = Math.PI * 0.5;
  frontPort.position.set(0, portY, L.baffleFrontZ);
  animGroup.add(frontPort);
  portGeo.dispose();

  const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const badgeFrame = markNamedPart(makeMesh('speaker_front_badge', badgeFrameGeo, matDark));
  badgeFrame.position.set(0, L.cabBaseY + 0.048 * S, L.baffleFrontZ + 0.004 * S);
  animGroup.add(badgeFrame);
  badgeFrameGeo.dispose();

  mountSurfaceDecal('speaker_front_badge_decal', badgeFrame, matBadgeDecal, [0.102 * S, 0.025 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledJewel = makeMesh('speaker_power_led', new THREE.SphereGeometry(0.0065 * S, 10, 8), matGlow, false);
  ledJewel.position.set(0.074 * S, L.cabBaseY + 0.048 * S, L.baffleFrontZ + 0.005 * S);
  animGroup.add(ledJewel);

  // 6. Rear Service Plate, Heatsink Fins, Bi-Wire Binding Posts & Spec Decal (-Z Back 3/4 Polish)
  const rearPlateW = L.cabW * 0.68;
  const rearPlateH = L.cabH * 0.44;
  const rearPlateY = L.cabBaseY + L.cabH * 0.32;
  const rearPlateZ = -L.cabD * 0.5 - 0.002 * S;
  const rearPlateGeo = makeRecessedPanel(rearPlateW, rearPlateH, 0.026 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('speaker_rear_terminal_plate', rearPlateGeo, matDark));
  rearPlate.position.set(0, rearPlateY, rearPlateZ);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearInnerZ = rearPlateZ - 0.003 * S;
  const finGeo = makeRoundedBox(0.008 * S, rearPlateH * 0.34, 0.016 * S, 0.002 * S, 1, 2.4);
  for (let fi = -2; fi <= 2; fi++) {
    const fin = makeMesh(`speaker_heatsink_fin_${fi + 3}`, finGeo, matDark);
    fin.position.set(fi * 0.026 * S, rearPlateY + rearPlateH * 0.24, rearInnerZ - 0.007 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.018 * S],
    [0.007 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const collarGeo = new THREE.CylinderGeometry(0.0115 * S, 0.0115 * S, 0.006 * S, 10);
  for (const [rowIdx, ry] of [[1, rearPlateY - rearPlateH * 0.08], [2, rearPlateY - rearPlateH * 0.22]]) {
    for (const [colIdx, cx, isRed] of [[1, -0.036 * S, true], [2, 0.036 * S, false]]) {
      const post = makeMesh(`speaker_binding_post_${rowIdx}_${colIdx}`, postGeo, matMetal);
      post.rotation.x = -Math.PI * 0.5;
      post.position.set(cx, ry, rearInnerZ);
      const collar = makeMesh(`speaker_binding_collar_${rowIdx}_${colIdx}`, collarGeo, isRed ? matRedPost : matRubber);
      collar.rotation.x = -Math.PI * 0.5;
      collar.position.set(cx, ry, rearInnerZ - 0.006 * S);
      animGroup.add(post, collar);
    }
  }
  postGeo.dispose();
  collarGeo.dispose();

  const rearSpecPlateGeo = makeRoundedBox(0.145 * S, 0.068 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const rearSpecPlate = markNamedPart(makeMesh('speaker_rear_spec_plate', rearSpecPlateGeo, matDark));
  rearSpecPlate.position.set(0, L.cabBaseY + L.cabH * 0.72, -L.cabD * 0.492);
  animGroup.add(rearSpecPlate);
  rearSpecPlateGeo.dispose();

  mountSurfaceDecal('speaker_rear_spec_decal', rearSpecPlate, matRearDecal, [0.132 * S, 0.058 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPortGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rPort * 0.62, -0.016 * S],
    [L.rPort * 0.88, 0.006 * S],
    [L.rPort * 0.98, 0.006 * S],
    [L.rPort * 0.98, -0.004 * S],
    [0, -0.018 * S]
  ], lodSeg(14, 10));
  const rearPort = markNamedPart(makeMesh('speaker_bass_port_rear', rearPortGeo, matDark));
  rearPort.rotation.x = -Math.PI * 0.5;
  rearPort.position.set(0, L.cabBaseY + L.cabH * 0.87, -L.cabD * 0.486);
  animGroup.add(rearPort);
  rearPortGeo.dispose();

  // 7. Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.cabTopY, L.hasTopTweeterPod ? -L.cabD * 0.24 : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_tower_speaker',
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