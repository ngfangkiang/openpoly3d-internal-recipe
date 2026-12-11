// Asset: corporate_monolith_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Architectural plaza monolith totem with backlit tenant directory, 3D brand crest, side wayfinding fin & rear service bay.

export const meta = {
  id: 'corporate_monolith_sign',
  name: 'Corporate Monolith Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'wayfinding_landmark', 'customizable_colorway'],
  sceneTags: ['corporate', 'monolith', 'sign', 'wayfinding', 'plaza', 'modern', 'office', 'totem', 'billboard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown center for mounting rooftop beacons, cameras, or seasonal toppers',
    front_entry: 'Front plaza standing point aligned with the main directory face',
    wall_mount: 'Left flank rail mount for attaching a QR kiosk, brochure box, or secondary blade'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_chrome',
      options: ['obsidian_chrome', 'alpine_titanium', 'bronze_prestige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.1,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    panelTiers: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideFin: {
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
      label: 'Obsidian HQ Monolith',
      values: { colorway: 'obsidian_chrome', accentColor: '', signHeight: 3.1, panelTiers: 3, hasSideFin: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lobby Totem',
      values: { colorway: 'alpine_titanium', accentColor: '', signHeight: 2.4, panelTiers: 2, hasSideFin: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Campus Pylon',
      values: { colorway: 'bronze_prestige', accentColor: '', signHeight: 4.0, panelTiers: 4, hasSideFin: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Illuminated Plaza',
      values: { colorway: 'obsidian_chrome', accentColor: '#00E5FF', signHeight: 3.3, panelTiers: 3, hasSideFin: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Twin-Tier Slab',
      values: { colorway: 'alpine_titanium', accentColor: '#FF9E2C', signHeight: 2.8, panelTiers: 2, hasSideFin: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'illuminated_plaza_bollard',
    'corporate_glass_revolving_door',
    'digital_wayfinding_kiosk',
    'architectural_concrete_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_chrome', 'alpine_titanium', 'bronze_prestige'], 'obsidian_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.4, 4.0, 3.1);
  const panelTiers = clampInt(options.panelTiers, 2, 4, 3);
  const hasSideFin = options.hasSideFin !== undefined ? Boolean(options.hasSideFin) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, panelTiers, hasSideFin, nightMode, scale: scaleVal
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
    obsidian_chrome: {
      body: '#2C323B',
      plinth: '#6E7580',
      trim: '#C2CCD8',
      dark: '#1D2229',
      panelBg: '#161B22',
      accent: '#00E5FF'
    },
    alpine_titanium: {
      body: '#D8DFE8',
      plinth: '#7C848F',
      trim: '#525C68',
      dark: '#2F3640',
      panelBg: '#1E2633',
      accent: '#2F6FD6'
    },
    bronze_prestige: {
      body: '#36322E',
      plinth: '#7B746C',
      trim: '#C99B52',
      dark: '#23201D',
      panelBg: '#1B1815',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_chrome;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = signHeight * S;
  const footH = 0.14 * S;
  const stepH = 0.10 * S;
  const plinthTopY = footH + stepH;
  const collarH = 0.09 * S;
  const crownH = 0.10 * S;
  const bodyH = totalH - plinthTopY - collarH - crownH;
  const bodyBaseY = plinthTopY + collarH;
  const bodyCenterY = bodyBaseY + bodyH * 0.5;
  const crownTopY = bodyBaseY + bodyH + crownH;

  const monolithW = 1.16 * S;
  const monolithD = 0.30 * S;
  const plinthW = monolithW + 0.34 * S;
  const plinthD = monolithD + 0.36 * S;
  const railW = 0.068 * S;
  const railD = monolithD + 0.032 * S;
  const finW = 0.24 * S;
  const finD = 0.052 * S;
  const finH = bodyH * 0.72;
  const finCenterX = monolithW * 0.5 + railW * 0.5 + 0.085 * S + finW * 0.5;
  const finCenterY = bodyBaseY + bodyH * 0.56;
  const rBolt = 0.014 * S;
  const rSensor = 0.038 * S;

  const L = strictLayout({
    S, totalH, footH, stepH, plinthTopY, collarH, crownH,
    bodyH, bodyBaseY, bodyCenterY, crownTopY,
    monolithW, monolithD, plinthW, plinthD,
    railW, railD, finW, finD, finH, finCenterX, finCenterY,
    rBolt, rSensor, panelTiers, hasSideFin
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.plinth, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: weather
  });
  const matBody = makeMat('mat_monolith_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: 'none'
  });
  const matTrim = makeMat('mat_trim_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_dark_hardware', 'secondary_trim', {
    color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  // 1. Tiered Architectural Plinth & Ground Uplights
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.footH, L.plinthD, 0.018 * S, 2, smooth, 0.96));
  const footMesh = markNamedPart(makeMesh('plinth_footing', footGeo, matPlinth));
  footMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.stepH + 0.012 * S, L.plinthD - 0.12 * S, 0.014 * S, 2, smooth, 0.97));
  const stepMesh = markNamedPart(makeMesh('plinth_step', stepGeo, matPlinth));
  stepMesh.position.set(0, L.footH + L.stepH * 0.5 - 0.006 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const collarGeo = makeRoundedBox(L.monolithW - 0.04 * S, L.collarH + 0.02 * S, L.monolithD - 0.03 * S, 0.012 * S, 1, 2.4);
  const collarMesh = markNamedPart(makeMesh('monolith_collar', collarGeo, matDark));
  collarMesh.position.set(0, L.plinthTopY + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const anchor = makeMesh(`plinth_anchor_${tag}`, anchorGeo, matDark);
      anchor.position.set(sx * (L.monolithW * 0.5 - 0.06 * S), L.plinthTopY + 0.015 * S, sz * (L.monolithD * 0.5 + 0.022 * S));
      animGroup.add(anchor);

      const bolt = makeMesh(`plinth_bolt_${tag}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.monolithW * 0.5 - 0.06 * S), L.plinthTopY + 0.038 * S, sz * (L.monolithD * 0.5 + 0.038 * S));
      animGroup.add(bolt);
    }
  }
  anchorGeo.dispose();
  boltGeo.dispose();

  const uplightHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.034 * S, 0.088 * S, 0.008 * S, 1, 2.5));
  const uplightCoreGeo = makeRoundedBox(0.10 * S, 0.014 * S, 0.048 * S, 0.004 * S, 1, 2.2);
  const uplightLensGeo = makeRoundedBox(0.11 * S, 0.012 * S, 0.056 * S, 0.004 * S, 1, 2.2);
  for (const [ui, sx] of [-1, 1].entries()) {
    const ux = sx * (L.monolithW * 0.28);
    const uz = L.plinthD * 0.5 - 0.11 * S;
    const house = makeMesh(`uplight_housing_${ui + 1}`, uplightHouseGeo, matDark);
    house.position.set(ux, L.plinthTopY + 0.010 * S, uz);
    animGroup.add(house);

    const core = makeMesh(`uplight_core_${ui + 1}`, uplightCoreGeo, matLed, false);
    core.position.set(ux, L.plinthTopY + 0.024 * S, uz);
    animGroup.add(core);

    const lens = makeMesh(`uplight_lens_${ui + 1}`, uplightLensGeo, matGlass, false);
    lens.position.set(ux, L.plinthTopY + 0.033 * S, uz);
    animGroup.add(lens);
  }
  uplightHouseGeo.dispose();
  uplightCoreGeo.dispose();
  uplightLensGeo.dispose();

  // 2. Main Monolith Body, Frame Rails, LED Edge Channels & Crown Cap
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monolithW, L.bodyH + 0.016 * S, L.monolithD, 0.028 * S, 2, smooth, 0.96));
  const bodyMesh = markNamedPart(makeMesh('monolith_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.bodyH + L.collarH * 0.5, L.railD, 0.012 * S, 2, 2.5));
  const ledStripGeo = makeRoundedBox(0.016 * S, L.bodyH * 0.92, 0.020 * S, 0.004 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const railX = sx * (L.monolithW * 0.5 + L.railW * 0.24);
    const rail = markNamedPart(makeMesh(`frame_rail_${sideTag}`, railGeo, matTrim));
    rail.position.set(railX, L.bodyCenterY - L.collarH * 0.22, 0);
    animGroup.add(rail);

    const strip = makeMesh(`led_edge_strip_${sideTag}`, ledStripGeo, matLed, false);
    strip.position.set(sx * (L.monolithW * 0.5 + L.railW * 0.62), L.bodyCenterY, L.railD * 0.34);
    animGroup.add(strip);
  }
  railGeo.dispose();
  ledStripGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monolithW + L.railW * 1.15, L.crownH + 0.012 * S, L.railD + 0.024 * S, 0.016 * S, 2, 2.4, 0.94));
  const crownMesh = markNamedPart(makeMesh('monolith_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.bodyBaseY + L.bodyH + L.crownH * 0.5 - 0.006 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const sensorBaseGeo = new THREE.CylinderGeometry(L.rSensor, L.rSensor * 1.15, 0.026 * S, 12);
  const sensorBase = makeMesh('crown_sensor_base', sensorBaseGeo, matDark);
  sensorBase.position.set(-L.monolithW * 0.24, L.crownTopY + 0.006 * S, 0);
  animGroup.add(sensorBase);
  sensorBaseGeo.dispose();

  const sensorDomeGeo = new THREE.SphereGeometry(L.rSensor * 0.78, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const sensorDome = makeMesh('crown_sensor_dome', sensorDomeGeo, matGlass, false);
  sensorDome.position.set(-L.monolithW * 0.24, L.crownTopY + 0.018 * S, 0);
  animGroup.add(sensorDome);
  sensorDomeGeo.dispose();

  const eyeGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const eye = makeMesh(`crown_lift_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matDark);
    eye.position.set(sx * (L.monolithW * 0.36), L.crownTopY + 0.010 * S, -L.monolithD * 0.16);
    animGroup.add(eye);
  }
  eyeGeo.dispose();

  // 3. Front Hero Header Bay (3D Brand Emblem + Crisp Backlit Title Plaque)
  const frontZ = L.monolithD * 0.5;
  const headerW = L.monolithW * 0.80;
  const headerH = L.bodyH * 0.24;
  const headerY = L.bodyBaseY + L.bodyH - headerH * 0.5 - 0.12 * S;

  const headerBezelGeo = makeRecessedPanel(headerW, headerH, 0.044 * S, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const headerBezel = markNamedPart(makeMesh('header_brand_bezel', headerBezelGeo, matTrim));
  headerBezel.position.set(0, headerY, frontZ + 0.014 * S);
  animGroup.add(headerBezel);
  headerBezelGeo.dispose();

  const headerBackGeo = makeRoundedBox(headerW - 0.072 * S, headerH - 0.072 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const headerBack = markNamedPart(makeMesh('header_brand_plate', headerBackGeo, matDark));
  headerBack.position.set(0, headerY, frontZ + 0.016 * S);
  animGroup.add(headerBack);
  headerBackGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.panelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4F8FC';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX TOWER', 165, h * 0.40, w - 195);
    ctx2d.fillStyle = '#9FB2C8';
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('CORPORATE HEADQUARTERS · PLAZA 1', 165, h * 0.70, w - 195);
  }, {
    width: 512, height: 192, roughness: 0.18, metalness: 0.08,
    transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#DDEEFF', nightEmissiveIntensity: 0.58
  });
  mountSurfaceDecal('header_brand_decal', headerBack, matHeaderDecal, [headerW - 0.092 * S, headerH - 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Sculpted 3D Architectural Hex Emblem inside the left zone of the header bay
  const logoX = -headerW * 0.30;
  const logoZ = frontZ + 0.032 * S;
  const rLogo = Math.min(headerH * 0.28, 0.11 * S);
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    hexPts.push([Math.cos(a) * rLogo, Math.sin(a) * rLogo]);
  }
  const logoFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const logoFrame = markNamedPart(makeMesh('brand_logo_hex', logoFrameGeo, matTrim));
  logoFrame.position.set(logoX, headerY, logoZ);
  animGroup.add(logoFrame);
  logoFrameGeo.dispose();

  const logoCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLogo * 0.52, 0)));
  const logoCore = makeMesh('brand_logo_core', logoCoreGeo, matLed, false);
  logoCore.scale.set(0.85, 1.0, 0.42);
  logoCore.position.set(logoX, headerY, logoZ + 0.015 * S);
  animGroup.add(logoCore);
  logoCoreGeo.dispose();

  // 4. Modular Tenant Directory Tiers (2–4 Backlit Recessed Plaques)
  const DIRECTORY_ENTRIES = [
    { floor: 'L12', title: 'EXECUTIVE SUITES', sub: 'BOARDROOM & CONCIERGE' },
    { floor: 'L08', title: 'INNOVATION LABS', sub: 'R&D · DIGITAL STUDIO' },
    { floor: 'L04', title: 'CONFERENCE ATRIUM', sub: 'AUDITORIUM · MEDIA HALL' },
    { floor: 'P01', title: 'SKY GARDEN & CAFE', sub: 'VISITOR PARKING · TRANSIT' }
  ];

  const dirTopY = headerY - headerH * 0.5 - 0.11 * S;
  const dirBotY = L.bodyBaseY + 0.18 * S;
  const dirSpanH = Math.max(0.55 * S, dirTopY - dirBotY);
  const tierGap = 0.055 * S;
  const tierH = Math.min(0.30 * S, (dirSpanH - tierGap * (L.panelTiers - 1)) / L.panelTiers);
  const tierW = headerW;
  const tierDecalMats = [];

  const tierBezelGeo = makeRecessedPanel(tierW, tierH, 0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  const tierBackGeo = makeRoundedBox(tierW - 0.056 * S, tierH - 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const tierAccentGeo = makeRoundedBox(0.018 * S, tierH - 0.068 * S, 0.018 * S, 0.003 * S, 1, 2.0);

  for (let i = 0; i < L.panelTiers; i++) {
    const entry = DIRECTORY_ENTRIES[i % DIRECTORY_ENTRIES.length];
    const ty = dirTopY - tierH * 0.5 - i * (tierH + tierGap);

    const bezel = markNamedPart(makeMesh(`directory_bezel_${i + 1}`, tierBezelGeo, matTrim));
    bezel.position.set(0, ty, frontZ + 0.010 * S);
    animGroup.add(bezel);

    const backing = makeMesh(`directory_plate_${i + 1}`, tierBackGeo, matDark);
    backing.position.set(0, ty, frontZ + 0.012 * S);
    animGroup.add(backing);

    const pip = makeMesh(`directory_led_pip_${i + 1}`, tierAccentGeo, matLed, false);
    pip.position.set(-tierW * 0.5 + 0.046 * S, ty, frontZ + 0.016 * S);
    animGroup.add(pip);

    const matTierDecal = makeCanvasDecal(`mat_tier_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.panelBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = accentHex;
      ctx2d.fillRect(16, 18, 86, h - 36);
      ctx2d.fillStyle = '#0D131A';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(entry.floor, 59, h * 0.52, 74);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(entry.title, 122, h * 0.38, w - 180);
      ctx2d.fillStyle = '#8FA4BC';
      ctx2d.font = '600 18px sans-serif';
      ctx2d.fillText(entry.sub, 122, h * 0.72, w - 180);
      ctx2d.fillStyle = accentHex;
      ctx2d.font = 'bold 32px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.fillText('>', w - 22, h * 0.52, 34);
    }, {
      width: 512, height: 128, roughness: 0.16, metalness: 0.06,
      transparent: false,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
      nightEmissive: '#DDEEFF', nightEmissiveIntensity: 0.52
    });
    tierDecalMats.push(matTierDecal);

    mountSurfaceDecal(`directory_decal_${i + 1}`, backing, matTierDecal, [tierW - 0.072 * S, tierH - 0.068 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  tierBezelGeo.dispose();
  tierBackGeo.dispose();
  tierAccentGeo.dispose();

  // 5. Optional Asymmetric Illuminated Wayfinding Side Fin (+X)
  if (L.hasSideFin) {
    const finPts = [
      [-L.finW * 0.5, -L.finH * 0.5],
      [L.finW * 0.5, -L.finH * 0.44],
      [L.finW * 0.5, L.finH * 0.46],
      [-L.finW * 0.5, L.finH * 0.5]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, L.finD, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    const finMesh = markNamedPart(makeMesh('wayfinding_side_fin', finGeo, matBody));
    finMesh.position.set(L.finCenterX, L.finCenterY, 0);
    animGroup.add(finMesh);
    finGeo.dispose();

    const finAttachX = L.monolithW * 0.5 + L.railW * 0.28;
    const finInnerX = L.finCenterX - L.finW * 0.5;
    for (const [si, frac] of [-0.36, 0.0, 0.36].entries()) {
      const sy = L.finCenterY + L.finH * frac;
      makeStrutBetween(`fin_standoff_${si + 1}`, [finAttachX, sy, 0], [finInnerX, sy, 0], 0.016 * S, matTrim, {
        embed: 0.025 * S, radialSeg: 8, parent: animGroup
      });
    }

    const finBeaconGeo = makeRoundedBox(0.032 * S, L.finH * 0.86, 0.024 * S, 0.006 * S, 1, 2.2);
    const finBeacon = makeMesh('side_fin_led_edge', finBeaconGeo, matLed, false);
    finBeacon.position.set(L.finCenterX + L.finW * 0.5 + 0.006 * S, L.finCenterY, 0);
    animGroup.add(finBeacon);
    finBeaconGeo.dispose();

    const finCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.finW * 0.56, 0.075 * S, L.finD + 0.018 * S, 0.010 * S, 1, 2.4));
    const finCap = makeMesh('side_fin_beacon_shroud', finCapGeo, matGlass, false);
    finCap.position.set(L.finCenterX + L.finW * 0.14, L.finCenterY + L.finH * 0.48 + 0.028 * S, 0);
    animGroup.add(finCap);
    finCapGeo.dispose();

    const matFinDecal = makeCanvasDecal('mat_fin_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.panelBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = accentHex;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = accentHex;
      ctx2d.font = 'bold 48px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('P1', w * 0.5, h * 0.18, w - 24);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('NORTH', w * 0.5, h * 0.42, w - 20);
      ctx2d.fillText('PLAZA', w * 0.5, h * 0.54, w - 20);
      ctx2d.fillStyle = accentHex;
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.fillText('^', w * 0.5, h * 0.80, w - 24);
    }, {
      width: 128, height: 384, roughness: 0.22, metalness: 0.08,
      transparent: false,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
      nightEmissive: '#DDEEFF', nightEmissiveIntensity: 0.48
    });
    tierDecalMats.push(matFinDecal);

    mountSurfaceDecal('side_fin_decal', finMesh, matFinDecal, [L.finW * 0.78, L.finH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Back-3/4 Architectural Detail: Service Access Bay, Hinges, Lock & Cooling Louvers (-Z)
  const rearZ = -L.monolithD * 0.5;
  const hatchW = L.monolithW * 0.62;
  const hatchH = L.bodyH * 0.34;
  const hatchY = L.bodyBaseY + hatchH * 0.5 + 0.22 * S;

  const hatchGeo = makeRecessedPanel(hatchW, hatchH, 0.030 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const hatchMesh = markNamedPart(makeMesh('rear_service_hatch', hatchGeo, matTrim));
  hatchMesh.position.set(0, hatchY, rearZ - 0.006 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const hingeGeo = makeRoundedBox(0.022 * S, 0.075 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  for (const [hi, hy] of [-0.28, 0.28].entries()) {
    const hinge = makeMesh(`rear_hatch_hinge_${hi + 1}`, hingeGeo, matDark);
    hinge.position.set(-hatchW * 0.5 + 0.014 * S, hatchY + hatchH * hy, rearZ - 0.022 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const camGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.018 * S, 10);
  const camLock = makeMesh('rear_service_lock', camGeo, matDark);
  camLock.rotation.x = Math.PI / 2;
  camLock.position.set(hatchW * 0.38, hatchY, rearZ - 0.020 * S);
  animGroup.add(camLock);
  camGeo.dispose();

  const ventW = L.monolithW * 0.64;
  const ventH = L.bodyH * 0.22;
  const ventY = L.bodyBaseY + L.bodyH - ventH * 0.5 - 0.20 * S;
  const ventFrameGeo = makeRecessedPanel(ventW, ventH, 0.030 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const ventFrame = markNamedPart(makeMesh('rear_vent_bay', ventFrameGeo, matDark));
  ventFrame.position.set(0, ventY, rearZ - 0.006 * S);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.064 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.2);
  for (let li = 0; li < 4; li++) {
    const ly = ventY + ventH * 0.30 - li * (ventH * 0.20);
    const slat = makeMesh(`rear_vent_louver_${li + 1}`, slatGeo, matTrim);
    slat.position.set(0, ly, rearZ - 0.014 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const specPlateGeo = makeRoundedBox(0.24 * S, 0.10 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const specPlate = makeMesh('rear_spec_plate', specPlateGeo, matDark);
  specPlate.position.set(0, hatchY + hatchH * 0.5 + 0.13 * S, rearZ - 0.008 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MONOLITH-3000 · IP65', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = '600 16px monospace';
    ctx2d.fillText('240V AC · 60HZ · LED', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.28, transparent: false });
  mountSurfaceDecal('rear_spec_decal', specPlate, matSpecDecal, [0.22 * S, 0.088 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Live Style & Day/Night Emissive Hot-Reload Updater
  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_chrome;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
    if (matByName.mat_monolith_body) matByName.mat_monolith_body.color.set(p.body);
    if (matByName.mat_trim_metal) matByName.mat_trim_metal.color.set(p.trim);
    if (matByName.mat_dark_hardware) matByName.mat_dark_hardware.color.set(p.dark);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_led_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_led_accent, aHex, 1.65);
    }
    if (matByName.mat_header_decal) {
      setDayEmissive(matByName.mat_header_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_header_decal, '#DDEEFF', 0.58);
    }
    for (const dMat of tierDecalMats) {
      setDayEmissive(dMat, '#FFFFFF', 0.06);
      setNightEmissive(dMat, '#DDEEFF', 0.50);
    }
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [-(L.monolithW * 0.5 + L.railW * 0.72), L.bodyCenterY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([footMesh, stepMesh], {
    name: 'col_monolith_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bodyMesh, crownMesh], {
    name: 'col_monolith_tower',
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