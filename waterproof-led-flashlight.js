// Asset: waterproof_led_flashlight | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rugged IP68 waterproof LED flashlight with parabolic reflector, CNC cooling fins, tactile switch, USB-C gasket flap, and optional clip + paracord lanyard.
// Rig: static_diorama + core_pivot (LED emitter) + switch_pivot (prismatic) + port_cover_pivot (hinge) + lanyard_1..3_bone (skinned cord).

export const meta = {
  id: 'waterproof_led_flashlight',
  name: 'Waterproof LED Flashlight',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'handheld_tool', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'flashlight', 'torch', 'waterproof', 'led', 'survival', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Mid-barrel hand grip anchor for equipping the flashlight as a handheld tool',
    beam_fx: 'Front optical lens center for volumetric light cone or beam VFX attachment',
    lanyard_hook: 'Rear tail-cap D-ring anchor for attaching carabiners or camp gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'tactical_slate', 'expedition_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.66,
      max: 1.10,
      step: 0.04
    },
    finCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTacticalClipAndLanyard: {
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
      label: 'Rescue Orange IP68',
      values: {
        colorway: 'rescue_orange',
        accentColor: '',
        barrelLength: 0.86,
        finCount: 4,
        hasTacticalClipAndLanyard: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pocket Torch',
      values: {
        colorway: 'tactical_slate',
        accentColor: '',
        barrelLength: 0.66,
        finCount: 2,
        hasTacticalClipAndLanyard: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Expedition Searchlight',
      values: {
        colorway: 'expedition_olive',
        accentColor: '',
        barrelLength: 1.10,
        finCount: 6,
        hasTacticalClipAndLanyard: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'High-Lumen Night Beam',
      values: {
        colorway: 'rescue_orange',
        accentColor: '#00E5FF',
        barrelLength: 0.90,
        finCount: 5,
        hasTacticalClipAndLanyard: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tactical Streamline Slate',
      values: {
        colorway: 'tactical_slate',
        accentColor: '#FF9E2C',
        barrelLength: 0.78,
        finCount: 3,
        hasTacticalClipAndLanyard: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'camping_gas_lantern',
    'waterproof_dry_bag',
    'portable_solar_powerbank',
    'survival_compass_whistle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeRecessedPanel, makeTaperedTube, makeSkinnedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'tactical_slate', 'expedition_olive'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.66, 1.10, 0.86);
  const finCount = clampInt(options.finCount, 2, 6, 4);
  const hasTacticalClipAndLanyard = options.hasTacticalClipAndLanyard !== undefined ? Boolean(options.hasTacticalClipAndLanyard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    barrelLength,
    finCount,
    hasTacticalClipAndLanyard,
    nightMode,
    scale: scaleVal
  });

  const PALETTES = {
    rescue_orange:    { body: '#E05A2B', rubber: '#252A32', metal: '#B8C4D0', seal: '#FF9E2C', led: '#FFF6E5' },
    tactical_slate:   { body: '#3A424E', rubber: '#1F242B', metal: '#9AA6B4', seal: '#00E5FF', led: '#E8F7FF' },
    expedition_olive: { body: '#4A5D3F', rubber: '#272B26', metal: '#B2B8A8', seal: '#E6B84C', led: '#FFF4DC' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const ledHex = resolveHex(accentColor, pal.led);
  const sealHex = resolveHex(accentColor, pal.seal);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const totalLen = barrelLength * S;
  const rBarrel = 0.086 * S;
  const rHead = 0.142 * S;
  const rHeadOuter = 0.162 * S;
  const yCenter = rHeadOuter;
  const zTailEnd = -totalLen * 0.50;
  const zTailCapFront = zTailEnd + totalLen * 0.16;
  const zGripFront = totalLen * 0.06;
  const zNeckFront = totalLen * 0.20;
  const zHeadFront = totalLen * 0.43;
  const zBezelFront = totalLen * 0.50;
  const cupDepth = 0.072 * S;

  const L = strictLayout({
    S,
    totalLen,
    rBarrel,
    rHead,
    rHeadOuter,
    yCenter,
    zTailEnd,
    zTailCapFront,
    zGripFront,
    zNeckFront,
    zHeadFront,
    zBezelFront,
    cupDepth,
    finCount,
    hasTacticalClipAndLanyard
  });

  const matBody = makeMat('mat_fl_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.34,
    metalness: 0.42,
    hdrMetalness: 0.78,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_fl_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_fl_knurl', 'secondary_trim', {
    color: '#2D333C',
    roughness: 0.78,
    metalness: 0.08,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_fl_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matReflector = makeMat('mat_fl_reflector', 'metal_hardware', {
    color: '#DCE6F0',
    roughness: 0.14,
    metalness: 0.58,
    hdrMetalness: 0.96
  });
  const matSeal = makeMat('mat_fl_seal', 'cloth_accent', {
    color: sealHex,
    roughness: 0.62,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fl_glass', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLedCore = makeMat('mat_fl_led_core', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_fl_status_led', 'emissive_core', {
    color: '#3FB950',
    roughness: 0.16,
    metalness: 0.08,
    emissive: '#3FB950',
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: '#3FB950',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950',
    nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextSeal = rHex(applied.accentColor, p.seal);
    if (matByName.mat_fl_body) matByName.mat_fl_body.color.set(p.body);
    if (matByName.mat_fl_rubber) matByName.mat_fl_rubber.color.set(p.rubber);
    if (matByName.mat_fl_metal) matByName.mat_fl_metal.color.set(p.metal);
    if (matByName.mat_fl_seal) matByName.mat_fl_seal.color.set(nextSeal);
    if (matByName.mat_fl_led_core) {
      matByName.mat_fl_led_core.color.set(nextLed);
      setDayEmissive(matByName.mat_fl_led_core, nextLed, 0.28);
      setNightEmissive(matByName.mat_fl_led_core, nextLed, 1.85);
    }
    if (matByName.mat_fl_status_led) {
      setDayEmissive(matByName.mat_fl_status_led, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_fl_status_led, '#3FB950', 1.35);
    }
  });

  // 1. Primary Anodized Body (watertight lathe aligned along +Z via rotation.x = +PI/2)
  const bodyGeo = makeLatheProfile([
    [0, L.zTailCapFront - 0.015 * S],
    [L.rBarrel * 0.94, L.zTailCapFront - 0.015 * S],
    [L.rBarrel, L.zTailCapFront + 0.008 * S],
    [L.rBarrel, L.zGripFront],
    [L.rBarrel * 1.12, L.zGripFront + 0.025 * S],
    [L.rHead * 0.95, L.zNeckFront],
    [L.rHead, L.zNeckFront + 0.020 * S],
    [L.rHead, L.zHeadFront - L.cupDepth * 0.65],
    [L.rHead * 0.96, L.zHeadFront - L.cupDepth * 0.55],
    [0, L.zHeadFront - L.cupDepth * 0.55]
  ], 24);
  const bodyMesh = markNamedPart(makeMesh('flashlight_main_body', bodyGeo, matBody));
  bodyMesh.rotation.x = Math.PI * 0.5;
  bodyMesh.position.set(0, L.yCenter, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Knurled Grip Sleeve
  const gripZ0 = L.zTailCapFront + 0.022 * S;
  const gripZ1 = L.zGripFront - 0.016 * S;
  const knurlGeo = makeLatheProfile([
    [0, gripZ0],
    [L.rBarrel * 0.98, gripZ0],
    [L.rBarrel + 0.009 * S, gripZ0 + 0.014 * S],
    [L.rBarrel + 0.009 * S, gripZ1 - 0.014 * S],
    [L.rBarrel * 0.98, gripZ1],
    [0, gripZ1]
  ], 24);
  const knurlMesh = markNamedPart(makeMesh('flashlight_knurl_grip', knurlGeo, matKnurl));
  knurlMesh.rotation.x = Math.PI * 0.5;
  knurlMesh.position.set(0, L.yCenter, 0);
  animGroup.add(knurlMesh);
  knurlGeo.dispose();

  // 3. Waterproof Screw-On Tail Cap + Anti-Roll Ribs + Recessed Tail Switch (Back 3/4 Detail)
  const tailCapGeo = makeLatheProfile([
    [0, L.zTailEnd + 0.014 * S],
    [L.rBarrel * 0.88, L.zTailEnd + 0.014 * S],
    [L.rBarrel + 0.015 * S, L.zTailEnd + 0.032 * S],
    [L.rBarrel + 0.015 * S, L.zTailCapFront - 0.008 * S],
    [L.rBarrel * 1.02, L.zTailCapFront + 0.006 * S],
    [0, L.zTailCapFront + 0.006 * S]
  ], 24);
  const tailCapMesh = markNamedPart(makeMesh('flashlight_tail_cap', tailCapGeo, matBody));
  tailCapMesh.rotation.x = Math.PI * 0.5;
  tailCapMesh.position.set(0, L.yCenter, 0);
  animGroup.add(tailCapMesh);
  tailCapGeo.dispose();

  const tailRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.018 * S, (L.zTailCapFront - L.zTailEnd) * 0.62, 0.005 * S, 2, roleProfile.smoothness));
  const tailRibZ = (L.zTailEnd + L.zTailCapFront) * 0.5 + 0.008 * S;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rib = makeMesh(`flashlight_tail_rib_${i + 1}`, tailRibGeo, matRubber);
    rib.position.set(
      Math.cos(ang) * (L.rBarrel + 0.015 * S),
      L.yCenter + Math.sin(ang) * (L.rBarrel + 0.015 * S),
      tailRibZ
    );
    rib.rotation.z = ang + Math.PI * 0.5;
    animGroup.add(rib);
  }
  tailRibGeo.dispose();

  const tailBootGeo = makeRecessedPanel(L.rBarrel * 1.56, L.rBarrel * 1.56, 0.034 * S, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' });
  const tailBoot = markNamedPart(makeMesh('flashlight_tail_boot', tailBootGeo, matRubber));
  tailBoot.position.set(0, L.yCenter, L.zTailEnd + 0.017 * S);
  animGroup.add(tailBoot);
  tailBootGeo.dispose();

  const tailBtnGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.036 * S, 0.012 * S],
    [0.026 * S, 0.020 * S],
    [0, 0.022 * S]
  ], 16);
  const tailBtn = markNamedPart(makeMesh('flashlight_tail_switch', tailBtnGeo, matSeal));
  tailBtn.rotation.x = -Math.PI * 0.5;
  tailBtn.position.set(0, L.yCenter, L.zTailEnd + 0.018 * S);
  animGroup.add(tailBtn);
  tailBtnGeo.dispose();

  // 4. Octagonal Anti-Roll Rubber Head Bumper (Bottom Flat Rests on y = 0)
  const octPts = [];
  const octR = L.rHeadOuter / Math.cos(Math.PI / 8);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * octR, Math.sin(a) * octR]);
  }
  const bumperD = 0.068 * S;
  const bumperGeo = makeBeveledExtrude(octPts, bumperD, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  });
  const bumperMesh = markNamedPart(makeMesh('flashlight_head_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.yCenter, L.zHeadFront - L.cupDepth * 0.92);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Rear Rubber Stabilizer Pad (embedded into tail bumper so flashlight sits level and grounded)
  const rearPadH = L.rHeadOuter - (L.rBarrel + 0.015 * S) + 0.018 * S;
  const rearPadGeo = makeRoundedBox(0.088 * S, rearPadH, 0.068 * S, 0.012 * S, 2, roleProfile.smoothness);
  const rearPad = makeMesh('flashlight_tail_rest_pad', rearPadGeo, matRubber);
  rearPad.position.set(0, rearPadH * 0.5, tailRibZ);
  animGroup.add(rearPad);
  rearPadGeo.dispose();

  // 5. Waterproof Silicone O-Ring Seals (3 rings)
  const oringSpecs = [
    ['tail', L.rBarrel + 0.006 * S, L.zTailCapFront + 0.004 * S],
    ['neck', L.rBarrel + 0.008 * S, L.zGripFront + 0.006 * S],
    ['bezel', L.rHead + 0.004 * S, L.zHeadFront - 0.006 * S]
  ];
  for (const [tag, rRing, zRing] of oringSpecs) {
    const oGeo = new THREE.TorusGeometry(rRing, 0.0075 * S, 8, 24);
    const oMesh = makeMesh(`flashlight_oring_${tag}`, oGeo, matSeal);
    oMesh.position.set(0, L.yCenter, zRing);
    animGroup.add(oMesh);
    oGeo.dispose();
  }

  // 6. Parametric CNC Heat-Sink Cooling Fins (finCount: 2..6)
  const finSpanStart = L.zNeckFront + 0.018 * S;
  const finSpanEnd = L.zHeadFront - L.cupDepth * 1.48;
  const finThick = 0.011 * S;
  const finGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -finThick * 0.5],
    [L.rHead + 0.014 * S, -finThick * 0.5],
    [L.rHead + 0.016 * S, 0],
    [L.rHead + 0.014 * S, finThick * 0.5],
    [0, finThick * 0.5]
  ], 24));
  for (let i = 0; i < L.finCount; i++) {
    const t = L.finCount === 1 ? 0.5 : i / (L.finCount - 1);
    const zFin = finSpanStart + t * (finSpanEnd - finSpanStart);
    const fin = makeMesh(`flashlight_cooling_fin_${i + 1}`, finGeo, matMetal);
    fin.rotation.x = Math.PI * 0.5;
    fin.position.set(0, L.yCenter, zFin);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 7. Parabolic Optical Reflector Dish (Watertight Lathe Cup)
  const zRefBack = L.zHeadFront - L.cupDepth * 0.60;
  const reflectorGeo = makeLatheProfile([
    [0, 0],
    [L.rHead * 0.99, 0],
    [L.rHead * 0.99, L.cupDepth],
    [L.rHead * 0.88, L.cupDepth],
    [L.rHead * 0.78, L.cupDepth * 0.72],
    [L.rHead * 0.62, L.cupDepth * 0.42],
    [L.rHead * 0.42, L.cupDepth * 0.18],
    [L.rHead * 0.24, L.cupDepth * 0.08],
    [0, L.cupDepth * 0.08]
  ], 24);
  const reflectorMesh = markNamedPart(makeMesh('flashlight_reflector_dish', reflectorGeo, matReflector));
  reflectorMesh.rotation.x = Math.PI * 0.5;
  reflectorMesh.position.set(0, L.yCenter, zRefBack);
  animGroup.add(reflectorMesh);
  reflectorGeo.dispose();

  // 8. High-Lumen Quad-Die LED Emitter Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yCenter, zRefBack + L.cupDepth * 0.09], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const mcpcbGeo = makeRoundedBox(0.058 * S, 0.058 * S, 0.012 * S, 0.006 * S, 2, 2.4);
  const mcpcb = makeMesh('flashlight_led_substrate', mcpcbGeo, matRubber);
  corePivot.add(mcpcb);
  mcpcbGeo.dispose();

  const dieGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  let dieIdx = 0;
  for (const dx of [-0.012 * S, 0.012 * S]) {
    for (const dy of [-0.012 * S, 0.012 * S]) {
      dieIdx++;
      const die = makeMesh(`flashlight_led_die_${dieIdx}`, dieGeo, matLedCore, false);
      die.position.set(dx, dy, 0.007 * S);
      corePivot.add(die);
    }
  }
  dieGeo.dispose();

  const ledDomeGeo = new THREE.SphereGeometry(0.026 * S, 14, 10);
  const ledDome = makeMesh('flashlight_led_dome', ledDomeGeo, matLedCore, false);
  ledDome.scale.set(1, 1, 0.55);
  ledDome.position.set(0, 0, 0.010 * S);
  corePivot.add(ledDome);
  ledDomeGeo.dispose();

  // 9. Crenellated Stainless Steel Strike Bezel + Optical Glass Lens
  const zBezelBack = zRefBack + L.cupDepth - 0.014 * S;
  const bezelLen = L.zBezelFront - zBezelBack;
  const bezelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHead * 0.87, 0],
    [L.rHead * 1.03, 0],
    [L.rHead * 1.03, bezelLen * 0.72],
    [L.rHead * 0.96, bezelLen * 0.86],
    [L.rHead * 0.87, bezelLen * 0.86],
    [L.rHead * 0.87, 0]
  ], 24));
  const bezelRing = markNamedPart(makeMesh('flashlight_strike_bezel', bezelRingGeo, matMetal));
  bezelRing.rotation.x = Math.PI * 0.5;
  bezelRing.position.set(0, L.yCenter, zBezelBack);
  animGroup.add(bezelRing);
  bezelRingGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.028 * S, 0.005 * S, 2, 2.4));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const tooth = makeMesh(`flashlight_bezel_tooth_${i + 1}`, toothGeo, matMetal);
    tooth.position.set(
      Math.cos(ang) * (L.rHead * 0.93),
      L.yCenter + Math.sin(ang) * (L.rHead * 0.93),
      L.zBezelFront - 0.008 * S
    );
    tooth.rotation.z = ang + Math.PI * 0.5;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  const lensGeo = new THREE.CylinderGeometry(L.rHead * 0.86, L.rHead * 0.86, 0.012 * S, 24);
  const lensMesh = markNamedPart(makeMesh('flashlight_optical_lens', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, L.yCenter, zRefBack + L.cupDepth + 0.002 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 10. Top Thumb Power Switch Saddle, Prismatic Power Button, Status LEDs & IP68 Spec Decal
  const switchZ = (L.zGripFront + L.zNeckFront) * 0.5 + 0.010 * S;
  const switchBaseY = L.yCenter + L.rBarrel * 1.10;
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.135 * S, 0.012 * S, 2, roleProfile.smoothness));
  const saddleMesh = markNamedPart(makeMesh('flashlight_switch_saddle', saddleGeo, matBody));
  saddleMesh.position.set(0, switchBaseY, switchZ);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  const switchRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.018 * S, 0.068 * S, 0.009 * S, 2, 2.5));
  const switchRing = makeMesh('flashlight_switch_bezel', switchRingGeo, matMetal);
  switchRing.position.set(0, switchBaseY + 0.022 * S, switchZ - 0.016 * S);
  animGroup.add(switchRing);
  switchRingGeo.dispose();

  const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [0, switchBaseY + 0.030 * S, switchZ - 0.016 * S], {
    role: 'button_press',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.008 * S, 0] }
  }));
  const btnGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.052 * S, 0.008 * S, 2, 2.4);
  const btnMesh = makeMesh('flashlight_power_button', btnGeo, matRubber);
  switchPivot.add(btnMesh);
  btnGeo.dispose();

  const statusGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  for (const [idx, sx] of [[1, -0.020 * S], [2, 0], [3, 0.020 * S]]) {
    const led = makeMesh(`flashlight_battery_led_${idx}`, statusGeo, matStatusLed, false);
    led.position.set(sx, switchBaseY + 0.023 * S, switchZ + 0.036 * S);
    animGroup.add(led);
  }
  statusGeo.dispose();

  // Top IP68 Spec Badge Plate + 512px Canvas Decal
  const specPlateGeo = makeRoundedBox(0.096 * S, 0.018 * S, 0.132 * S, 0.005 * S, 2, 2.4);
  const specPlate = markNamedPart(makeMesh('flashlight_spec_plate', specPlateGeo, matMetal));
  specPlate.position.set(0, L.yCenter + L.rHead + 0.002 * S, (finSpanStart + finSpanEnd) * 0.5);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_fl_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 28, w - 48, 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IP68', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('2000 LM', w * 0.5, h * 0.68, w - 56);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('WATERPROOF', w * 0.5, h * 0.85, w - 56);
  }, { width: 256, height: 320, roughness: 0.30, metalness: 0.20, transparent: false });

  mountSurfaceDecal('flashlight_spec_decal', specPlate, matSpecDecal, [0.082 * S, 0.114 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 11. Side (-X) Recessed Waterproof USB-C Charging Port + Hinged Gasket Flap
  const portBayGeo = makeRecessedPanel(0.032 * S, 0.048 * S, 0.072 * S, 0.008 * S, 0.018 * S, 0.004 * S, { upAxis: '-x' });
  const portBay = markNamedPart(makeMesh('flashlight_usbc_bay', portBayGeo, matMetal));
  portBay.position.set(-(L.rBarrel * 1.06), L.yCenter, switchZ);
  animGroup.add(portBay);
  portBayGeo.dispose();

  const portCoverPivot = markNamedPart(mountPivotAtLocal('port_cover_pivot', animGroup, [-(L.rBarrel * 1.06 + 0.014 * S), L.yCenter + 0.022 * S, switchZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-95, 0] }
  }));
  const flapGeo = makeRoundedBox(0.014 * S, 0.048 * S, 0.070 * S, 0.005 * S, 2, 2.4);
  const flapMesh = makeMesh('flashlight_usbc_flap', flapGeo, matRubber);
  flapMesh.position.set(0, -0.022 * S, 0);
  portCoverPivot.add(flapMesh);
  flapGeo.dispose();

  const pullTabGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.2);
  const pullTab = makeMesh('flashlight_usbc_pulltab', pullTabGeo, matSeal);
  pullTab.position.set(-0.008 * S, -0.040 * S, 0);
  portCoverPivot.add(pullTab);
  pullTabGeo.dispose();

  // 12. Optional Tactical Pocket Clip (+X) & Braided Paracord Lanyard (-Z)
  if (L.hasTacticalClipAndLanyard) {
    const clipCollarGeo = new THREE.TorusGeometry(L.rBarrel + 0.010 * S, 0.008 * S, 8, 24);
    const clipCollar = makeMesh('flashlight_clip_collar', clipCollarGeo, matMetal);
    clipCollar.position.set(0, L.yCenter, L.zGripFront - 0.014 * S);
    animGroup.add(clipCollar);
    clipCollarGeo.dispose();

    const clipX = L.rBarrel + 0.014 * S;
    const clipPts = [
      [clipX - 0.006 * S, L.yCenter, L.zGripFront - 0.014 * S],
      [clipX + 0.018 * S, L.yCenter, L.zGripFront - 0.032 * S],
      [clipX + 0.022 * S, L.yCenter, (L.zGripFront + L.zTailCapFront) * 0.5],
      [clipX + 0.016 * S, L.yCenter, L.zTailCapFront + 0.042 * S],
      [clipX + 0.030 * S, L.yCenter, L.zTailCapFront + 0.018 * S]
    ];
    const clipGeo = bakeConvexEdgeHighlight(makeTaperedTube(clipPts, 0.013 * S, 14, 8, {
      profile: 'strap',
      aspect: 0.35,
      widthHint: [0, 1, 0],
      capEnds: true
    }));
    const clipMesh = markNamedPart(makeMesh('flashlight_pocket_clip', clipGeo, matMetal));
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 16);
    const eyeletMesh = markNamedPart(makeMesh('flashlight_lanyard_eyelet', eyeletGeo, matMetal));
    eyeletMesh.rotation.y = Math.PI * 0.5;
    eyeletMesh.position.set(0, L.yCenter + L.rBarrel * 0.65, L.zTailEnd + 0.006 * S);
    animGroup.add(eyeletMesh);
    eyeletGeo.dispose();

    const cordPts = [
      [0, L.yCenter + L.rBarrel * 0.65, L.zTailEnd - 0.008 * S],
      [0.016 * S, L.yCenter + 0.030 * S, L.zTailEnd - 0.085 * S],
      [0.045 * S, L.yCenter - 0.025 * S, L.zTailEnd - 0.165 * S],
      [0.012 * S, L.yCenter - 0.055 * S, L.zTailEnd - 0.220 * S]
    ];
    const lanyardRig = makeSkinnedTube('flashlight_paracord_lanyard', cordPts, 0.0095 * S, matSeal, {
      boneCount: 3,
      bonePrefix: 'lanyard',
      parent: animGroup,
      pinRoot: true,
      tubularSeg: 14,
      radialSeg: 8
    });

    const toggleGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.030 * S, 0.006 * S, 2, 2.4);
    const toggleMesh = makeMesh('flashlight_cord_lock', toggleGeo, matRubber);
    toggleMesh.position.set(0, 0, 0);
    lanyardRig.tipBone.add(toggleMesh);
    toggleGeo.dispose();
  }

  // 13. Standard Sockets & Analytical Collider
  addSocket('grip', animGroup, [0, L.yCenter, (L.zTailCapFront + L.zGripFront) * 0.5], [Math.PI * 0.5, 0, 0], {
    provides: 'tool'
  });
  addSocket('beam_fx', animGroup, [0, L.yCenter, L.zBezelFront + 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('lanyard_hook', animGroup, [0, L.yCenter + L.rBarrel * 0.65, L.zTailEnd - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_flashlight_body',
    type: 'capsule',
    axis: 'z',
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