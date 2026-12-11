// Asset: warning_strobe_beacon | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Industrial vinyl-chibi rotary warning strobe beacon with Fresnel dome, spinning parabolic reflector, optional steel guard cage, and asymmetric side conduit box.

export const meta = {
  id: 'warning_strobe_beacon',
  name: 'Warning Strobe Beacon',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminates', 'rotary_beacon', 'hazard_signifier', 'customizable_colorway'],
  sceneTags: ['warning', 'strobe', 'beacon', 'industrial', 'safety', 'lamp', 'emergency', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the Fresnel dome for volumetric strobe beams and light flares',
    port_a: 'Side conduit port (+X) for industrial power cables or wall pipes',
    top_stack: 'Top crown apex for optional status signifier or mini-antenna'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amber_hazard',
      options: ['amber_hazard', 'crimson_alarm', 'cobalt_patrol', 'emerald_clear']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beaconHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.32,
      max: 0.62,
      step: 0.03
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideConduit: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Amber Hazard Beacon',
      values: {
        colorway: 'amber_hazard',
        accentColor: '',
        beaconHeight: 0.44,
        hasProtectiveCage: true,
        hasSideConduit: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Patrol Strobe',
      values: {
        colorway: 'cobalt_patrol',
        accentColor: '',
        beaconHeight: 0.32,
        hasProtectiveCage: false,
        hasSideConduit: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Heavy Crimson Alarm',
      values: {
        colorway: 'crimson_alarm',
        accentColor: '',
        beaconHeight: 0.62,
        hasProtectiveCage: true,
        hasSideConduit: true,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Active Night Strobe',
      values: {
        colorway: 'amber_hazard',
        accentColor: '#FF9E2C',
        beaconHeight: 0.47,
        hasProtectiveCage: true,
        hasSideConduit: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Uncaged Clear Signal',
      values: {
        colorway: 'emerald_clear',
        accentColor: '#00E5FF',
        beaconHeight: 0.50,
        hasProtectiveCage: false,
        hasSideConduit: true,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'industrial_alarm_horn',
    'hazard_traffic_cone',
    'emergency_pull_station',
    'factory_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amber_hazard', 'crimson_alarm', 'cobalt_patrol', 'emerald_clear'], 'amber_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beaconHeight = clamp(options.beaconHeight, 0.32, 0.62, 0.44);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasSideConduit = options.hasSideConduit !== undefined ? Boolean(options.hasSideConduit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, beaconHeight, hasProtectiveCage, hasSideConduit, nightMode, scale: scaleVal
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
    amber_hazard:  { body: '#D99B26', iron: '#3A414A', steel: '#B8C4D0', rubber: '#2B3038', dome: '#FF9E2C', glow: '#FFB84D', stripe: '#F2B83B' },
    crimson_alarm: { body: '#B8333E', iron: '#343A42', steel: '#C2CCD6', rubber: '#262A30', dome: '#FF3B4E', glow: '#FF5C6C', stripe: '#E04856' },
    cobalt_patrol: { body: '#2F5FA8', iron: '#363E4A', steel: '#BCC8D4', rubber: '#272C34', dome: '#38A8FF', glow: '#00E5FF', stripe: '#4BA3E3' },
    emerald_clear: { body: '#2E7D58', iron: '#384048', steel: '#B9C5D0', rubber: '#292E36', dome: '#3CE088', glow: '#52FFA8', stripe: '#45B87A' }
  };
  const pal = PALETTES[colorway] || PALETTES.amber_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);
  const domeHex = resolveHex(accentColor, pal.dome);

  const S = scaleVal;
  const totalH = beaconHeight * S;
  const flangeH = 0.032 * S;
  const gasketH = 0.018 * S;
  const housingH = Math.max(0.11 * S, totalH * 0.34);
  const collarH = 0.036 * S;
  const domeBaseY = flangeH + gasketH + housingH + collarH;
  const domeH = Math.max(0.14 * S, totalH - domeBaseY);

  const rFlange = 0.168 * S;
  const rGasket = 0.146 * S;
  const rHousingBot = 0.138 * S;
  const rHousingTop = 0.124 * S;
  const rCollar = 0.132 * S;
  const rDome = 0.106 * S;
  const rCage = rDome + 0.024 * S;
  const rBulb = 0.026 * S;
  const rRotorHub = 0.058 * S;

  const rotorY = domeBaseY + 0.018 * S;
  const coreY = domeBaseY + domeH * 0.44;
  const cageTopY = domeBaseY + domeH + 0.030 * S;
  const topApexY = hasProtectiveCage ? cageTopY + 0.016 * S : domeBaseY + domeH;
  const conduitPortX = hasSideConduit ? rHousingBot + 0.072 * S : rHousingBot + 0.012 * S;
  const conduitPortY = flangeH + gasketH + housingH * 0.48;

  const L = strictLayout({
    S, totalH, flangeH, gasketH, housingH, collarH, domeBaseY, domeH,
    rFlange, rGasket, rHousingBot, rHousingTop, rCollar, rDome, rCage, rBulb, rRotorHub,
    rotorY, coreY, cageTopY, topApexY, conduitPortX, conduitPortY,
    hasProtectiveCage, hasSideConduit
  });

  const matBody = makeMat('mat_beacon_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.12,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_beacon_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_beacon_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matReflector = makeMat('mat_beacon_reflector', 'metal_hardware', {
    color: '#E8EEF5',
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_beacon_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matDome = makeMat('mat_beacon_dome', 'glass_clear', {
    color: domeHex,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 6,
    transparentLayer: 'outer',
    emissive: domeHex,
    emissiveIntensity: nightMode ? 0.38 : 0.06,
    dayEmissive: domeHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: domeHex,
    nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.30,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amber_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    const dHex = rHex(applied.accentColor, p.dome);
    if (matByName.mat_beacon_body) matByName.mat_beacon_body.color.set(p.body);
    if (matByName.mat_beacon_iron) matByName.mat_beacon_iron.color.set(p.iron);
    if (matByName.mat_beacon_steel) matByName.mat_beacon_steel.color.set(p.steel);
    if (matByName.mat_beacon_rubber) matByName.mat_beacon_rubber.color.set(p.rubber);
    if (matByName.mat_beacon_dome) {
      matByName.mat_beacon_dome.color.set(dHex);
      setDayEmissive(matByName.mat_beacon_dome, dHex, 0.06);
      setNightEmissive(matByName.mat_beacon_dome, dHex, 0.38);
    }
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.30);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.65);
    }
  });

  const radSeg = lodSeg(24, 16);

  // 1. Primary Base Flange, Rubber Gasket, Cast Housing & Retaining Collar
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.62],
    [L.rFlange * 0.94, L.flangeH],
    [0, L.flangeH]
  ], radSeg, null, 38);
  const flangeMesh = markNamedPart(makeMesh('beacon_flange_base', flangeGeo, matIron));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, L.flangeH - 0.004 * S],
    [L.rGasket, L.flangeH - 0.004 * S],
    [L.rGasket * 1.02, L.flangeH + L.gasketH * 0.5],
    [L.rGasket * 0.98, L.flangeH + L.gasketH],
    [0, L.flangeH + L.gasketH]
  ], radSeg, null, 34);
  const gasketMesh = markNamedPart(makeMesh('beacon_rubber_gasket', gasketGeo, matRubber));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const hY0 = L.flangeH + L.gasketH - 0.004 * S;
  const hY1 = L.flangeH + L.gasketH + L.housingH;
  const housingGeo = makeLatheProfile([
    [0, hY0],
    [L.rHousingBot, hY0],
    [L.rHousingBot * 1.01, hY0 + L.housingH * 0.16],
    [L.rHousingBot * 0.96, hY0 + L.housingH * 0.24],
    [L.rHousingTop * 1.02, hY0 + L.housingH * 0.78],
    [L.rHousingTop, hY1],
    [0, hY1]
  ], radSeg, null, 36);
  const housingMesh = markNamedPart(makeMesh('beacon_housing_body', housingGeo, matBody));
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const cY0 = hY1 - 0.005 * S;
  const cY1 = L.domeBaseY;
  const collarGeo = makeLatheProfile([
    [0, cY0],
    [L.rCollar * 0.96, cY0],
    [L.rCollar, cY0 + L.collarH * 0.35],
    [L.rCollar, cY0 + L.collarH * 0.78],
    [L.rCollar * 0.90, cY1],
    [0, cY1]
  ], radSeg, null, 36);
  const collarMesh = markNamedPart(makeMesh('beacon_lens_collar', collarGeo, matIron));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Mounting Ear Lugs, Anchor Bolts & Cooling Ribs
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.flangeH * 0.88, 0.056 * S, 0.010 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.housingH * 0.62, 0.032 * S, 0.006 * S, 1, 2.8));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ex = Math.cos(ang) * (L.rFlange - 0.004 * S);
    const ez = Math.sin(ang) * (L.rFlange - 0.004 * S);
    const ear = makeMesh(`beacon_ear_${i + 1}`, earGeo, matIron);
    ear.position.set(ex, L.flangeH * 0.44, ez);
    ear.rotation.y = -ang;
    animGroup.add(ear);

    const bolt = makeMesh(`beacon_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * (L.rFlange + 0.006 * S), L.flangeH * 0.88, Math.sin(ang) * (L.rFlange + 0.006 * S));
    animGroup.add(bolt);

    const fin = makeMesh(`beacon_fin_${i + 1}`, finGeo, matIron);
    fin.position.set(
      Math.cos(ang) * (L.rHousingTop + 0.006 * S),
      L.flangeH + L.gasketH + L.housingH * 0.52,
      Math.sin(ang) * (L.rHousingTop + 0.006 * S)
    );
    fin.rotation.y = -ang + Math.PI / 2;
    animGroup.add(fin);
  }
  earGeo.dispose();
  boltGeo.dispose();
  finGeo.dispose();

  // 3. Front Instrument Bezel (+Z), Hazard Nameplate Decal & Status LED
  const bezelW = 0.126 * S;
  const bezelH = Math.min(L.housingH * 0.66, 0.095 * S);
  const bezelD = 0.036 * S;
  const bezelY = L.flangeH + L.gasketH + L.housingH * 0.50;
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelW, bezelH, bezelD, 0.008 * S, { segments: 2, smoothness: 2.6, flatAxes: ['z'] }));
  const frontBezel = markNamedPart(makeMesh('beacon_front_bezel', bezelGeo, matIron));
  frontBezel.position.set(0, bezelY, L.rHousingBot * 0.90);
  animGroup.add(frontBezel);
  bezelGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_beacon_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const stripeW = 28;
    for (let sx = -h; sx < w + h; sx += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + stripeW, 0);
      ctx2d.lineTo(sx + stripeW - 22, 26);
      ctx2d.lineTo(sx - 22, 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · STROBE', w * 0.5, h * 0.56, w - 32);
    ctx2d.fillStyle = '#9BA7B4';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('24V DC · IP67', w * 0.5, h * 0.80, w - 36);
  }, { width: 320, height: 144, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('beacon_front_decal', frontBezel, matHazardDecal, [bezelW * 0.86, bezelH * 0.62], {
    face: '+z',
    offsetUV: [0, -bezelH * 0.08],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledBezelGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.010 * S, 10);
  const ledBezel = makeMesh('beacon_status_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.x = Math.PI / 2;
  ledBezel.position.set(bezelW * 0.30, bezelY + bezelH * 0.32, L.rHousingBot * 0.90 + bezelD * 0.5 + 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const statusLed = makeMesh('beacon_status_led', ledGeo, matCore, false);
  statusLed.position.set(bezelW * 0.30, bezelY + bezelH * 0.32, L.rHousingBot * 0.90 + bezelD * 0.5 + 0.006 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  // 4. Rear Inspection Boss (-Z) & Circular Rating Plate (Back-3/4 Polish)
  const rearW = 0.092 * S;
  const rearH = 0.092 * S;
  const rearD = 0.030 * S;
  const rearGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearW, rearH, rearD, 0.014 * S, { segments: 2, smoothness: 2.6, flatAxes: ['z'] }));
  const rearPlate = markNamedPart(makeMesh('beacon_rear_plate', rearGeo, matIron));
  rearPlate.position.set(0, bezelY, -L.rHousingBot * 0.90);
  animGroup.add(rearPlate);
  rearGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_beacon_rear_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#242A32';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('90 RPM', cx, cy - 18, w * 0.68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLASS-A', cx, cy + 20, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('beacon_rear_decal', rearPlate, matRearDecal, [rearW * 0.78, rearH * 0.78], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Inner Lamp Deck, Rotary Reflector Mechanism (rotor_pivot) & Energy Core (core_pivot)
  const deckGeo = makeLatheProfile([
    [0, L.domeBaseY - 0.006 * S],
    [L.rDome * 0.88, L.domeBaseY - 0.006 * S],
    [L.rDome * 0.84, L.domeBaseY + 0.014 * S],
    [0, L.domeBaseY + 0.014 * S]
  ], lodSeg(18, 12), null, 34);
  const lampDeck = markNamedPart(makeMesh('beacon_lamp_deck', deckGeo, matIron));
  animGroup.add(lampDeck);
  deckGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 90, spinAxis: 'y' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rRotorHub, -0.008 * S],
    [L.rRotorHub * 0.92, 0.014 * S],
    [L.rRotorHub * 0.55, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(16, 12), null, 34);
  const rotorHub = markNamedPart(makeMesh('beacon_rotor_hub', hubGeo, matSteel));
  rotorPivot.add(rotorHub);
  hubGeo.dispose();

  const dishW = L.rDome * 1.18;
  const dishH = L.domeH * 0.54;
  const dishGeo = makeCurvedPatch(dishW, dishH, 0.008 * S, -14.0 / S, -4.0 / S, { segX: 12, segY: 8, oval: 0.72 });
  const reflectorDish = markNamedPart(makeMesh('beacon_reflector_dish', dishGeo, matReflector));
  reflectorDish.position.set(0, L.domeH * 0.36, -L.rDome * 0.42);
  rotorPivot.add(reflectorDish);
  dishGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.domeH * 0.30, 0.022 * S, 0.005 * S, 1, 2.6));
  const reflectorBracket = makeMesh('beacon_reflector_bracket', bracketGeo, matIron);
  reflectorBracket.position.set(0, L.domeH * 0.14, -L.rDome * 0.38);
  rotorPivot.add(reflectorBracket);
  bracketGeo.dispose();

  const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  const counterweight = makeMesh('beacon_reflector_counterweight', cwGeo, matIron);
  counterweight.position.set(0, 0.012 * S, L.rRotorHub * 0.72);
  rotorPivot.add(counterweight);
  cwGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const bulbHalfH = Math.min(L.domeH * 0.28, 0.064 * S);
  const bulbGeo = makeLatheProfile([
    [0, -bulbHalfH],
    [L.rBulb * 0.78, -bulbHalfH],
    [L.rBulb, -bulbHalfH * 0.55],
    [L.rBulb, bulbHalfH * 0.55],
    [L.rBulb * 0.72, bulbHalfH * 0.88],
    [0, bulbHalfH]
  ], lodSeg(14, 10), null, 45);
  const strobeBulb = markNamedPart(makeMesh('beacon_strobe_bulb', bulbGeo, matCore, false));
  corePivot.add(strobeBulb);
  bulbGeo.dispose();

  const bulbCollarGeo = makeLatheProfile([
    [0, -bulbHalfH - 0.036 * S],
    [L.rBulb * 0.92, -bulbHalfH - 0.036 * S],
    [L.rBulb * 0.86, -bulbHalfH + 0.006 * S],
    [0, -bulbHalfH + 0.006 * S]
  ], lodSeg(12, 8), null, 34);
  const bulbCollar = makeMesh('beacon_bulb_collar', bulbCollarGeo, matSteel);
  corePivot.add(bulbCollar);
  bulbCollarGeo.dispose();

  // 6. Translucent Ribbed Fresnel Dome
  const domePts = [
    [0, L.domeBaseY - 0.010 * S],
    [L.rDome, L.domeBaseY - 0.010 * S],
    [L.rDome * 1.02, L.domeBaseY + L.domeH * 0.14],
    [L.rDome * 0.97, L.domeBaseY + L.domeH * 0.24],
    [L.rDome * 1.01, L.domeBaseY + L.domeH * 0.36],
    [L.rDome * 0.96, L.domeBaseY + L.domeH * 0.48],
    [L.rDome * 0.98, L.domeBaseY + L.domeH * 0.60],
    [L.rDome * 0.88, L.domeBaseY + L.domeH * 0.74],
    [L.rDome * 0.68, L.domeBaseY + L.domeH * 0.88],
    [L.rDome * 0.36, L.domeBaseY + L.domeH * 0.97],
    [0, L.domeBaseY + L.domeH]
  ];
  const domeGeo = makeLatheProfile(domePts, radSeg, null, 48);
  const domeMesh = markNamedPart(makeMesh('beacon_fresnel_dome', domeGeo, matDome, false));
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 7. Optional Steel Protective Wire Guard Cage (Structure Knob 1)
  if (L.hasProtectiveCage) {
    const ribRad = 0.0085 * S;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.6));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * (L.rCollar - 0.006 * S), L.domeBaseY - 0.014 * S, sa * (L.rCollar - 0.006 * S)],
        [ca * L.rCage, L.domeBaseY + L.domeH * 0.16, sa * L.rCage],
        [ca * L.rCage, L.domeBaseY + L.domeH * 0.56, sa * L.rCage],
        [ca * (L.rCage * 0.82), L.domeBaseY + L.domeH * 0.88, sa * (L.rCage * 0.82)],
        [ca * (L.rCage * 0.32), L.cageTopY, sa * (L.rCage * 0.32)]
      ];
      const ribGeo = makeTaperedTube(ribPts, ribRad, lodSeg(14, 10), lodSeg(8, 6));
      const ribMesh = makeMesh(`beacon_cage_rib_${i + 1}`, ribGeo, matSteel);
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const clampMesh = makeMesh(`beacon_cage_clamp_${i + 1}`, clampGeo, matIron);
      clampMesh.position.set(ca * (L.rCollar - 0.002 * S), L.domeBaseY - 0.014 * S, sa * (L.rCollar - 0.002 * S));
      clampMesh.rotation.y = -ang;
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const midRingGeo = new THREE.TorusGeometry(L.rCage, 0.0075 * S, 8, radSeg);
    const midRing = markNamedPart(makeMesh('beacon_cage_ring_mid', midRingGeo, matSteel));
    midRing.rotation.x = Math.PI / 2;
    midRing.position.set(0, L.domeBaseY + L.domeH * 0.46, 0);
    animGroup.add(midRing);
    midRingGeo.dispose();

    const upperRingGeo = new THREE.TorusGeometry(L.rCage * 0.86, 0.007 * S, 8, radSeg);
    const upperRing = makeMesh('beacon_cage_ring_upper', upperRingGeo, matSteel);
    upperRing.rotation.x = Math.PI / 2;
    upperRing.position.set(0, L.domeBaseY + L.domeH * 0.82, 0);
    animGroup.add(upperRing);
    upperRingGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, L.cageTopY - 0.008 * S],
      [L.rCage * 0.40, L.cageTopY - 0.008 * S],
      [L.rCage * 0.42, L.cageTopY + 0.006 * S],
      [L.rCage * 0.28, L.cageTopY + 0.016 * S],
      [0, L.cageTopY + 0.016 * S]
    ], lodSeg(16, 12), null, 34);
    const capMesh = markNamedPart(makeMesh('beacon_cage_cap', capGeo, matIron));
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 8. Optional Asymmetric Side Conduit Junction Box & Armored Elbow (Structure Knob 2)
  if (L.hasSideConduit) {
    const boxD = 0.068 * S;
    const boxH = Math.min(L.housingH * 0.72, 0.098 * S);
    const boxZ = 0.088 * S;
    const boxX = L.rHousingBot + boxD * 0.34;
    const boxY = L.conduitPortY;

    const jBoxGeo = makeRecessedPanel(boxD, boxH, boxZ, 0.011 * S, 0.012 * S, 0.006 * S, { upAxis: '+x' });
    const jBoxMesh = markNamedPart(makeMesh('beacon_conduit_box', jBoxGeo, matIron));
    jBoxMesh.position.set(boxX, boxY, 0);
    animGroup.add(jBoxMesh);
    jBoxGeo.dispose();

    const glandGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.024 * S, 0.016 * S],
      [0.018 * S, 0.032 * S],
      [0, 0.032 * S]
    ], lodSeg(12, 8), null, 34);
    const glandMesh = makeMesh('beacon_cable_gland', glandGeo, matSteel);
    glandMesh.rotation.z = -Math.PI / 2;
    glandMesh.position.set(boxX + boxD * 0.36, boxY, 0);
    animGroup.add(glandMesh);
    glandGeo.dispose();

    const pipePts = [
      [boxX + boxD * 0.42, boxY, 0],
      [boxX + boxD * 0.82, boxY, 0],
      [boxX + boxD * 0.96, boxY * 0.56, 0],
      [boxX + boxD * 0.96, 0.010 * S, 0]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.013 * S, lodSeg(12, 8), lodSeg(8, 6));
    const pipeMesh = markNamedPart(makeMesh('beacon_conduit_pipe', pipeGeo, matRubber));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const footCollarGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.024 * S, 0.016 * S],
      [0.017 * S, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(12, 8), null, 34);
    const footCollar = makeMesh('beacon_conduit_foot', footCollarGeo, matIron);
    footCollar.position.set(boxX + boxD * 0.96, 0, 0);
    animGroup.add(footCollar);
    footCollarGeo.dispose();

    const switchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.6));
    const switchBase = makeMesh('beacon_side_switch_base', switchBaseGeo, matSteel);
    switchBase.position.set(boxX, boxY + boxH * 0.14, boxZ * 0.5 + 0.004 * S);
    animGroup.add(switchBase);
    switchBaseGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.6));
    const switchLever = makeMesh('beacon_side_switch_lever', leverGeo, matBody);
    switchLever.position.set(boxX, boxY + boxH * 0.22, boxZ * 0.5 + 0.014 * S);
    switchLever.rotation.x = 0.42;
    animGroup.add(switchLever);
    leverGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('port_a', animGroup, [L.conduitPortX, L.conduitPortY, 0], [0, Math.PI / 2, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.topApexY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([flangeMesh, housingMesh, collarMesh], {
    name: 'col_beacon_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(domeMesh, {
    name: 'col_beacon_dome',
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