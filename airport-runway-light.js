// Asset: airport_runway_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Elevated ICAO/FAA runway & taxiway luminaire with frangible coupling, Fresnel dome,
// day/night aviation emitter core, optional protective wire cage, and solar glare hood.

export const meta = {
  id: 'airport_runway_light',
  name: 'Airport Runway Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'airport_navigation', 'customizable_colorway'],
  sceneTags: ['airport', 'runway', 'aviation', 'beacon', 'lamp', 'industrial', 'safety'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Center of the Fresnel optical dome for aviation beam flares or strobe glow VFX',
    top_stack: 'Top crown of the runway light housing for status markers or bird-deterrent spikes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'runway_edge',
      options: ['runway_edge', 'taxiway_blue', 'threshold_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.42,
      max: 1.12,
      step: 0.05
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarHood: {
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
      label: 'Runway Edge Beacon',
      values: {
        colorway: 'runway_edge',
        accentColor: '',
        mastHeight: 0.72,
        hasProtectiveCage: true,
        hasSolarHood: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Taxiway Stub',
      values: {
        colorway: 'taxiway_blue',
        accentColor: '',
        mastHeight: 0.42,
        hasProtectiveCage: false,
        hasSolarHood: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Tall Threshold Mast',
      values: {
        colorway: 'threshold_green',
        accentColor: '',
        mastHeight: 1.12,
        hasProtectiveCage: true,
        hasSolarHood: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Taxiway Blue',
      values: {
        colorway: 'taxiway_blue',
        accentColor: '#00E5FF',
        mastHeight: 0.82,
        hasProtectiveCage: true,
        hasSolarHood: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Solar Hazard Marker',
      values: {
        colorway: 'runway_edge',
        accentColor: '#FF5A36',
        mastHeight: 0.57,
        hasProtectiveCage: false,
        hasSolarHood: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'airport_windsock_mast',
    'runway_distance_sign',
    'apron_wheel_chock_set',
    'airfield_approach_bar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['runway_edge', 'taxiway_blue', 'threshold_green'], 'runway_edge');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.42, 1.12, 0.72);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasSolarHood = options.hasSolarHood !== undefined ? Boolean(options.hasSolarHood) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasProtectiveCage, hasSolarHood, nightMode, scale: scaleVal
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
    runway_edge: {
      body: '#E5A924',
      stripe: '#2C313A',
      plinth: '#6E757F',
      iron: '#363D47',
      steel: '#B8C4D0',
      glass: '#FFF2CC',
      emitter: '#FFB347',
      code: 'RWY 09L'
    },
    taxiway_blue: {
      body: '#D9822B',
      stripe: '#232A34',
      plinth: '#6A727D',
      iron: '#3A434F',
      steel: '#BCC8D4',
      glass: '#8FD8FF',
      emitter: '#00C8FF',
      code: 'TWY B4'
    },
    threshold_green: {
      body: '#5D6B7A',
      stripe: '#E5A924',
      plinth: '#676E77',
      iron: '#2F3640',
      steel: '#C0CCD8',
      glass: '#A2F5C0',
      emitter: '#2EE66B',
      code: 'THR 27R'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.runway_edge;
  const emitHex = resolveHex(accentColor, pal.emitter);

  const S = scaleVal;
  const plinthH = 0.055 * S;
  const rPlinth = 0.168 * S;
  const flangeH = 0.032 * S;
  const flangeBotY = plinthH - 0.008 * S;
  const flangeTopY = flangeBotY + flangeH;
  const rFlange = 0.126 * S;
  const couplingH = 0.068 * S;
  const couplingBotY = flangeTopY - 0.010 * S;
  const couplingTopY = couplingBotY + couplingH;
  const rCoupling = 0.044 * S;
  const rMast = 0.030 * S;
  const mastBotY = couplingTopY - 0.012 * S;
  const mastSpan = mastHeight * S;
  const mastTopY = mastBotY + mastSpan;
  const headH = 0.118 * S;
  const headBotY = mastTopY - 0.014 * S;
  const bezelTopY = headBotY + headH;
  const rHead = 0.090 * S;
  const domeH = 0.148 * S;
  const rDome = 0.072 * S;
  const domeBotY = bezelTopY - 0.010 * S;
  const domeTopY = domeBotY + domeH;
  const emitterY = bezelTopY + 0.010 * S;
  const jboxW = 0.088 * S;
  const jboxH = 0.118 * S;
  const jboxD = 0.068 * S;
  const jboxY = mastBotY + mastSpan * 0.42;
  const jboxX = rMast + jboxW * 0.5 + 0.014 * S;
  const solarClampY = mastBotY + mastSpan * 0.62;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    S,
    plinthH, rPlinth,
    flangeH, flangeBotY, flangeTopY, rFlange,
    couplingH, couplingBotY, couplingTopY, rCoupling,
    rMast, mastBotY, mastSpan, mastTopY,
    headH, headBotY, bezelTopY, rHead,
    domeH, rDome, domeBotY, domeTopY,
    emitterY,
    jboxW, jboxH, jboxD, jboxY, jboxX,
    solarClampY,
    smooth,
    hasProtectiveCage,
    hasSolarHood
  });

  const matBody = makeMat('mat_runway_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_runway_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.52,
    metalness: 0.08
  });
  const matPlinth = makeMat('mat_runway_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_runway_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_runway_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_runway_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_runway_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_runway_emitter', 'emissive_core', {
    color: emitHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: emitHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: emitHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: emitHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_runway_status', 'emissive_core', {
    color: '#3FB950',
    roughness: 0.16,
    metalness: 0.10,
    emissive: '#3FB950',
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: '#3FB950',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950',
    nightEmissiveIntensity: 1.35
  });

  const matStencil = makeCanvasDecal('mat_runway_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillRect(0, h - 22, w, 22);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 34, w - 16, h - 62);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIRFIELD L-862', w * 0.5, 14, w - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText(pal.code, w * 0.5, h * 0.52, w - 32);
    ctx2d.fillStyle = '#A8B5C4';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('6.6A · FRANGIBLE', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.runway_edge;
    const eHex = rHex(applied.accentColor, p.emitter);
    if (matByName.mat_runway_body) matByName.mat_runway_body.color.set(p.body);
    if (matByName.mat_runway_stripe) matByName.mat_runway_stripe.color.set(p.stripe);
    if (matByName.mat_runway_plinth) matByName.mat_runway_plinth.color.set(p.plinth);
    if (matByName.mat_runway_iron) matByName.mat_runway_iron.color.set(p.iron);
    if (matByName.mat_runway_steel) matByName.mat_runway_steel.color.set(p.steel);
    if (matByName.mat_runway_glass) matByName.mat_runway_glass.color.set(p.glass);
    if (matByName.mat_runway_emitter) {
      matByName.mat_runway_emitter.color.set(eHex);
      setDayEmissive(matByName.mat_runway_emitter, eHex, 0.24);
      setNightEmissive(matByName.mat_runway_emitter, eHex, 1.65);
    }
    if (matByName.mat_runway_status) {
      setDayEmissive(matByName.mat_runway_status, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_runway_status, '#3FB950', 1.35);
    }
  });

  // 1. Concrete Mounting Plinth & Cast-Iron Anchor Flange
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.62],
    [L.rPlinth * 0.90, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(16, 10), null, 38);
  const plinthMesh = markNamedPart(makeMesh('runway_base_plinth', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.56],
    [L.rFlange * 0.88, L.flangeH * 0.78],
    [L.rFlange * 0.62, L.flangeH],
    [0, L.flangeH]
  ], lodSeg(18, 12), null, 34);
  const flangeMesh = markNamedPart(makeMesh('runway_anchor_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.flangeBotY, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rBoltRing = L.rFlange * 0.76;
  const washerGeo = new THREE.CylinderGeometry(0.017 * S, 0.018 * S, 0.008 * S, 8);
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
    const bx = Math.cos(ang) * rBoltRing;
    const bz = Math.sin(ang) * rBoltRing;
    const washer = makeMesh(`anchor_washer_${i + 1}`, washerGeo, matSteel);
    washer.position.set(bx, L.flangeBotY + L.flangeH * 0.66, bz);
    animGroup.add(washer);
    const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(bx, L.flangeBotY + L.flangeH * 0.82, bz);
    animGroup.add(bolt);
  }
  washerGeo.dispose();
  boltGeo.dispose();

  // 2. Frangible Breakaway Coupling & Support Mast
  const couplingGeo = makeLatheProfile([
    [0, 0],
    [L.rCoupling * 1.15, 0],
    [L.rCoupling * 1.15, L.couplingH * 0.34],
    [L.rCoupling * 0.78, L.couplingH * 0.48],
    [L.rCoupling * 0.78, L.couplingH * 0.58],
    [L.rCoupling * 1.06, L.couplingH * 0.72],
    [L.rCoupling * 1.02, L.couplingH],
    [0, L.couplingH]
  ], 6, null, 28);
  const couplingMesh = markNamedPart(makeMesh('frangible_coupling', couplingGeo, matSteel));
  couplingMesh.position.set(0, L.couplingBotY, 0);
  animGroup.add(couplingMesh);
  couplingGeo.dispose();

  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMast * 1.18, 0],
    [L.rMast * 1.18, 0.022 * S],
    [L.rMast, 0.036 * S],
    [L.rMast, L.mastSpan - 0.028 * S],
    [L.rMast * 1.24, L.mastSpan - 0.012 * S],
    [L.rMast * 1.24, L.mastSpan],
    [0, L.mastSpan]
  ], lodSeg(18, 12), null, 34);
  const mastMesh = markNamedPart(makeMesh('runway_mast_column', mastGeo, matBody));
  mastMesh.position.set(0, L.mastBotY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const bandH = 0.038 * S;
  const rBand = L.rMast + 0.008 * S;
  const bandGeo = makeLatheProfile([
    [0, 0],
    [rBand * 0.94, 0],
    [rBand, bandH * 0.18],
    [rBand, bandH * 0.82],
    [rBand * 0.94, bandH],
    [0, bandH]
  ], lodSeg(16, 10), null, 36);
  for (const [bIdx, frac] of [[1, 0.22], [2, 0.78]]) {
    const band = makeMesh(`mast_safety_band_${bIdx}`, bandGeo, matStripe);
    band.position.set(0, L.mastBotY + L.mastSpan * frac - bandH * 0.5, 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  // 3. Asymmetric Side Junction Box, Conduit Cable & Stencil Plate
  const jboxClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jboxX + L.rMast * 0.5, 0.044 * S, 0.056 * S, 0.009 * S, 2, L.smooth));
  const jboxClamp = makeMesh('jbox_mast_clamp', jboxClampGeo, matIron);
  jboxClamp.position.set(L.jboxX * 0.48, L.jboxY, 0);
  animGroup.add(jboxClamp);
  jboxClampGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jboxW, L.jboxH, L.jboxD, 0.011 * S, 2, L.smooth));
  const jboxMesh = markNamedPart(makeMesh('control_junction_box', jboxGeo, matIron));
  jboxMesh.position.set(L.jboxX, L.jboxY, 0);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const jboxLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jboxW * 0.86, L.jboxH * 0.84, 0.012 * S, 0.004 * S, 1, 2.8));
  const jboxLid = makeMesh('jbox_rear_cover', jboxLidGeo, matSteel);
  jboxLid.position.set(L.jboxX, L.jboxY, -(L.jboxD * 0.5 + 0.003 * S));
  animGroup.add(jboxLid);
  jboxLidGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const statusLed = makeMesh('jbox_status_led', statusLedGeo, matStatus, false);
  statusLed.position.set(L.jboxX + L.jboxW * 0.46, L.jboxY + L.jboxH * 0.28, L.jboxD * 0.22);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  mountSurfaceDecal('runway_stencil_plate', jboxMesh, matStencil, [L.jboxW * 0.78, L.jboxH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glandGeo = new THREE.CylinderGeometry(0.015 * S, 0.018 * S, 0.026 * S, 8);
  const baseGland = makeMesh('conduit_base_gland', glandGeo, matSteel);
  baseGland.position.set(L.rFlange * 0.82, L.flangeBotY + L.flangeH * 0.62, 0);
  animGroup.add(baseGland);
  glandGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.jboxX, L.jboxY - L.jboxH * 0.42, 0],
    [L.jboxX * 1.08, L.jboxY - L.jboxH * 0.78, -0.006 * S],
    [L.rFlange * 0.96, L.flangeTopY + 0.045 * S, -0.008 * S],
    [L.rFlange * 0.82, L.flangeBotY + L.flangeH * 0.55, 0]
  ], 0.010 * S, 14, 8, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('armored_power_conduit', conduitGeo, matRubber));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 4. Ribbed Die-Cast Optical Head Housing & Bezel Clamps
  const headGeo = makeLatheProfile([
    [0, 0],
    [L.rMast * 1.38, 0],
    [L.rHead * 0.72, L.headH * 0.22],
    [L.rHead * 0.94, L.headH * 0.48],
    [L.rHead * 0.98, L.headH * 0.76],
    [L.rHead * 1.06, L.headH * 0.82],
    [L.rHead * 1.06, L.headH * 0.96],
    [L.rHead * 0.86, L.headH],
    [0, L.headH]
  ], lodSeg(22, 14), null, 34);
  const headMesh = markNamedPart(makeMesh('optical_head_housing', headGeo, matBody));
  headMesh.position.set(0, L.headBotY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.headH * 0.52, 0.036 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const ang = i * (Math.PI / 3);
    const fin = makeMesh(`head_cooling_fin_${i + 1}`, finGeo, matIron);
    fin.position.set(
      Math.sin(ang) * (L.rHead * 0.84),
      L.headBotY + L.headH * 0.48,
      Math.cos(ang) * (L.rHead * 0.84)
    );
    fin.rotation.y = ang;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const bezelRingGeo = makeLatheProfile([
    [0, 0],
    [L.rDome + 0.016 * S, 0],
    [L.rDome + 0.018 * S, 0.020 * S],
    [L.rDome + 0.008 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(20, 12), null, 32);
  const bezelRing = markNamedPart(makeMesh('lens_bezel_collar', bezelRingGeo, matIron));
  bezelRing.position.set(0, L.bezelTopY - 0.006 * S, 0);
  animGroup.add(bezelRing);
  bezelRingGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.034 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 3; i++) {
    const ang = Math.PI / 3 + i * ((Math.PI * 2) / 3);
    const latch = makeMesh(`bezel_clamp_${i + 1}`, clampGeo, matSteel);
    latch.position.set(
      Math.sin(ang) * (L.rHead * 1.02),
      L.bezelTopY - 0.004 * S,
      Math.cos(ang) * (L.rHead * 1.02)
    );
    latch.rotation.y = ang;
    animGroup.add(latch);
  }
  clampGeo.dispose();

  // 5. Inner Aviation Emitter Core (Standard core_pivot) & Fresnel Glass Dome
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emitterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const reflectorGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.036 * S, -0.014 * S],
    [0.044 * S, 0.008 * S],
    [0.030 * S, 0.018 * S],
    [0, 0.012 * S]
  ], lodSeg(16, 10), null, 32);
  const reflectorMesh = markNamedPart(makeMesh('emitter_reflector_cup', reflectorGeo, matSteel));
  corePivot.add(reflectorMesh);
  reflectorGeo.dispose();

  const emitterGeo = makeLatheProfile([
    [0, 0.008 * S],
    [0.024 * S, 0.012 * S],
    [0.029 * S, 0.038 * S],
    [0.032 * S, 0.056 * S],
    [0.026 * S, 0.078 * S],
    [0.014 * S, 0.092 * S],
    [0, 0.096 * S]
  ], lodSeg(16, 10), null, 34);
  const emitterMesh = markNamedPart(makeMesh('beacon_emitter_core', emitterGeo, matEmitter, false));
  corePivot.add(emitterMesh);
  emitterGeo.dispose();

  const prismRingGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 8, lodSeg(16, 10));
  const prismRing = makeMesh('emitter_prism_ring', prismRingGeo, matEmitter, false);
  prismRing.rotation.x = Math.PI * 0.5;
  prismRing.position.set(0, 0.050 * S, 0);
  corePivot.add(prismRing);
  prismRingGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rDome, 0],
    [L.rDome, L.domeH * 0.22],
    [L.rDome * 1.03, L.domeH * 0.28],
    [L.rDome * 0.98, L.domeH * 0.36],
    [L.rDome * 1.02, L.domeH * 0.44],
    [L.rDome * 0.96, L.domeH * 0.54],
    [L.rDome * 0.99, L.domeH * 0.62],
    [L.rDome * 0.88, L.domeH * 0.74],
    [L.rDome * 0.68, L.domeH * 0.88],
    [L.rDome * 0.36, L.domeH * 0.97],
    [0, L.domeH]
  ], lodSeg(24, 14), null, 45);
  const domeMesh = markNamedPart(makeMesh('fresnel_glass_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.domeBotY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 6. Optional Protective Wire Guard Cage (Structure Toggle)
  if (hasProtectiveCage) {
    const rCrown = L.rDome * 0.58;
    const crownY = L.domeTopY + 0.014 * S;
    const crownGeo = new THREE.TorusGeometry(rCrown, 0.007 * S, 8, lodSeg(16, 10));
    const crownMesh = markNamedPart(makeMesh('cage_top_crown', crownGeo, matSteel));
    crownMesh.rotation.x = Math.PI * 0.5;
    crownMesh.position.set(0, crownY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribGeo = makeTaperedTube([
        [ca * (L.rDome + 0.012 * S), L.bezelTopY - 0.004 * S, sa * (L.rDome + 0.012 * S)],
        [ca * (L.rDome + 0.022 * S), L.domeBotY + L.domeH * 0.48, sa * (L.rDome + 0.022 * S)],
        [ca * (L.rDome * 0.94), L.domeBotY + L.domeH * 0.86, sa * (L.rDome * 0.94)],
        [ca * rCrown, crownY, sa * rCrown]
      ], 0.0055 * S, 12, 6, { capEnds: true });
      const rib = makeMesh(`cage_guard_rib_${i + 1}`, ribGeo, matSteel);
      animGroup.add(rib);
      ribGeo.dispose();
    }
  }

  // 7. Optional Cantilevered Solar Panel & Rear Glare Visor (Structure Toggle)
  if (hasSolarHood) {
    const hoodGeo = makeCurvedPatch(L.rDome * 2.15, L.domeH * 0.84, 0.009 * S, 1.0 / (L.rDome * 1.48), 0.14, {
      segX: 12, segY: 6, oval: 0.18
    });
    const hoodMesh = markNamedPart(makeMesh('rear_glare_visor', hoodGeo, matStripe));
    hoodMesh.position.set(0, L.domeBotY + L.domeH * 0.50, -(L.rDome + 0.032 * S));
    hoodMesh.rotation.y = Math.PI;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `glare_visor_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.rHead * 0.84), L.bezelTopY - 0.010 * S, -(L.rHead * 0.46)],
        [sx * (L.rDome * 0.84), L.domeBotY + L.domeH * 0.34, -(L.rDome + 0.014 * S)],
        0.0065 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const solarCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMast * 2.6, 0.038 * S, L.rMast * 2.5, 0.008 * S, 2, L.smooth));
    const solarCollar = makeMesh('solar_mast_collar', solarCollarGeo, matIron);
    solarCollar.position.set(-0.006 * S, L.solarClampY, 0);
    animGroup.add(solarCollar);
    solarCollarGeo.dispose();

    const solarW = 0.165 * S;
    const solarD = 0.128 * S;
    const solarH = 0.020 * S;
    const solarCenterX = -(L.rMast + 0.125 * S);
    const solarCenterY = L.solarClampY + 0.068 * S;

    const solarGroup = K.makeGroup('solar_panel_assembly');
    solarGroup.position.set(solarCenterX, solarCenterY, 0);
    solarGroup.rotation.set(0.24, 0, 0.36);
    animGroup.add(solarGroup);

    const solarTrayGeo = makeRecessedPanel(solarW, solarH, solarD, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
    const solarTray = markNamedPart(makeMesh('solar_panel_frame', solarTrayGeo, matIron));
    solarGroup.add(solarTray);
    solarTrayGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_solar_cells', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#152B4A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6AA8E8';
      ctx2d.lineWidth = 3;
      const cols = 4;
      const rows = 3;
      for (let c = 1; c < cols; c++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w / cols) * c, 0);
        ctx2d.lineTo((w / cols) * c, h);
        ctx2d.stroke();
      }
      for (let r = 1; r < rows; r++) {
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h / rows) * r);
        ctx2d.lineTo(w, (h / rows) * r);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#DCE8F5';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 192, transparent: false, roughness: 0.18, metalness: 0.38 });

    mountSurfaceDecal('solar_cell_grid', solarTray, matSolarDecal, [solarW * 0.82, solarD * 0.80], {
      face: '+y',
      insideRecess: true,
      recessDepth: 0.007 * S,
      surfaceOffset: 0.003 * S,
      parent: solarGroup
    });

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `solar_support_strut_${sz > 0 ? 'f' : 'b'}`,
        [-L.rMast * 0.85, L.solarClampY, sz * 0.018 * S],
        [solarCenterX + 0.020 * S, solarCenterY - 0.008 * S, sz * 0.028 * S],
        0.0075 * S,
        matSteel,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 8. Sockets & Analytical Colliders
  addSocket('vfx_emitter', corePivot, [0, 0.052 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.domeTopY + (hasProtectiveCage ? 0.022 * S : 0.006 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, flangeMesh, jboxMesh], {
    name: 'col_runway_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, headMesh, domeMesh], {
    name: 'col_runway_column',
    type: 'capsule',
    axis: 'y',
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