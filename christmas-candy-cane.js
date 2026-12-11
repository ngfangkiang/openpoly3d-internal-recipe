// Asset: christmas_candy_cane | Pack: holiday | OpenPoly3D V1.0 Recipe
// Blueprint: Glossy vinyl-chibi J-hook candy cane with dual volumetric helical sugar stripes,
// optional velvet holiday bow + holly + brass jingle bell, snow-draped wooden plinth, and night fairy lights.

export const meta = {
  id: 'christmas_candy_cane',
  name: 'Christmas Candy Cane',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'holiday_decor', 'emissive_night_lights', 'customizable_colorway'],
  sceneTags: ['christmas', 'holiday', 'candy_cane', 'winter', 'festive', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the candy cane hook for hanging ornaments or star toppers',
    slot_1: 'Front bow knot anchor for custom holiday charms or bells'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_peppermint',
      options: ['classic_peppermint', 'winter_mint', 'gingerbread_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caneHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.10
    },
    hasFestiveBow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSnowPlinth: {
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
      label: 'Classic Peppermint Hero',
      values: { colorway: 'classic_peppermint', accentColor: '', caneHeight: 1.35, hasFestiveBow: true, hasSnowPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Candy Cane',
      values: { colorway: 'winter_mint', accentColor: '', caneHeight: 0.95, hasFestiveBow: false, hasSnowPlinth: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Yard Cane',
      values: { colorway: 'gingerbread_gold', accentColor: '', caneHeight: 1.85, hasFestiveBow: true, hasSnowPlinth: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Fairy-Light Cane',
      values: { colorway: 'classic_peppermint', accentColor: '#FF9E2C', caneHeight: 1.45, hasFestiveBow: true, hasSnowPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Frosted Mint Bow Cane',
      values: { colorway: 'winter_mint', accentColor: '#00E5FF', caneHeight: 1.25, hasFestiveBow: true, hasSnowPlinth: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'christmas_gift_box',
    'decorated_christmas_tree',
    'holiday_snow_lantern',
    'festive_door_wreath'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_peppermint', 'winter_mint', 'gingerbread_gold'], 'classic_peppermint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caneHeight = clamp(options.caneHeight, 0.95, 1.85, 1.35);
  const hasFestiveBow = options.hasFestiveBow !== undefined ? Boolean(options.hasFestiveBow) : true;
  const hasSnowPlinth = options.hasSnowPlinth !== undefined ? Boolean(options.hasSnowPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caneHeight, hasFestiveBow, hasSnowPlinth, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_peppermint: {
      base: '#FFF7EC', stripeMain: '#D62839', stripeThin: '#2E8B57',
      bow: '#C93B4B', wood: '#7D4F2D', brass: '#D4A24C',
      holly: '#2E6F40', berry: '#D62839', bulb: '#FF9E2C'
    },
    winter_mint: {
      base: '#F2FAFF', stripeMain: '#2F81F7', stripeThin: '#6EE7D8',
      bow: '#2F6FD6', wood: '#5E6B7A', brass: '#C0CCD8',
      holly: '#2C7A68', berry: '#FF5C77', bulb: '#00E5FF'
    },
    gingerbread_gold: {
      base: '#FFF2DC', stripeMain: '#B84A27', stripeThin: '#D4A24C',
      bow: '#9E2A2B', wood: '#6E4726', brass: '#E6B84C',
      holly: '#3B7A4A', berry: '#E63946', bulb: '#FFBE4F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_peppermint;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const totalH = caneHeight * S;
  const plinthH = hasSnowPlinth ? 0.125 * S : 0.0;
  const rPlinth = 0.255 * S;
  const rCane = 0.068 * S;
  const rHook = 0.185 * S;
  const shaftX = -rHook * 0.48;
  const yStart = hasSnowPlinth ? (plinthH - 0.014 * S) : (rCane * 0.92);
  const yHookCenter = Math.max(yStart + 0.42 * S, totalH - rHook - rCane);
  const shaftLen = yHookCenter - yStart;
  const yBow = yHookCenter - Math.min(0.15 * S, shaftLen * 0.26);
  const rBell = 0.036 * S;
  const rBulb = 0.018 * S;

  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rCane, rHook, shaftX, yStart, yHookCenter,
    shaftLen, yBow, rBell, rBulb, hasFestiveBow, hasSnowPlinth
  });

  const matCandyBase = makeMat('mat_candy_base', 'primary_surface', {
    color: pal.base, roughness: 0.16, metalness: 0.02, clearcoat: 0.88, clearcoatRoughness: 0.12,
    aoMode: 'warm'
  });
  const matStripeMain = makeMat('mat_candy_stripe_main', 'secondary_trim', {
    color: pal.stripeMain, roughness: 0.15, metalness: 0.03, clearcoat: 0.86, clearcoatRoughness: 0.12
  });
  const matStripeThin = makeMat('mat_candy_stripe_thin', 'secondary_trim', {
    color: pal.stripeThin, roughness: 0.18, metalness: 0.06, clearcoat: 0.80, clearcoatRoughness: 0.16
  });
  const matBow = makeMat('mat_holiday_bow', 'cloth_accent', {
    color: pal.bow, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: roleProfile.roughnessLadder.fabricOrWood || 0.74, metalness: 0.02
  });
  const matSnow = makeMat('mat_holiday_snow', 'primary_surface', {
    color: '#EEF5FB', roughness: 0.88, metalness: 0.0, aoMode: 'cool'
  });
  const matBrass = makeMat('mat_holiday_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHolly = makeMat('mat_holiday_holly', 'organic_skin', {
    color: pal.holly, roughness: 0.52, metalness: 0.02
  });
  const matBerry = makeMat('mat_holiday_berry', 'secondary_trim', {
    color: pal.berry, roughness: 0.14, metalness: 0.04, clearcoat: 0.82, clearcoatRoughness: 0.14
  });
  const matWire = makeMat('mat_fairy_wire', 'metal_hardware', {
    color: '#2B4032', roughness: 0.56, metalness: 0.28
  });
  const matBulb = makeMat('mat_fairy_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.24,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_peppermint;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_candy_base) matByName.mat_candy_base.color.set(p.base);
    if (matByName.mat_candy_stripe_main) matByName.mat_candy_stripe_main.color.set(p.stripeMain);
    if (matByName.mat_candy_stripe_thin) matByName.mat_candy_stripe_thin.color.set(p.stripeThin);
    if (matByName.mat_holiday_bow) matByName.mat_holiday_bow.color.set(p.bow);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_holiday_brass) matByName.mat_holiday_brass.color.set(p.brass);
    if (matByName.mat_holiday_holly) matByName.mat_holiday_holly.color.set(p.holly);
    if (matByName.mat_holiday_berry) matByName.mat_holiday_berry.color.set(p.berry);
    if (matByName.mat_fairy_bulb) {
      matByName.mat_fairy_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_fairy_bulb, bHex, 0.24);
      setNightEmissive(matByName.mat_fairy_bulb, bHex, 1.55);
    }
  });

  const hookEndAngle = -0.16 * Math.PI;
  const hookArcRad = Math.PI - hookEndAngle;
  const hookArcLen = L.rHook * hookArcRad;
  const totalCurveLen = L.shaftLen + hookArcLen;

  const evalCaneFrame = (uRaw) => {
    const u = Math.max(0, Math.min(1, uRaw));
    const dist = u * totalCurveLen;
    if (dist <= L.shaftLen) {
      return {
        pos: [L.shaftX, L.yStart + dist, 0],
        tangent: [0, 1, 0],
        normal: [-1, 0, 0],
        binormal: [0, 0, 1]
      };
    }
    const arcDist = dist - L.shaftLen;
    const theta = Math.PI - (arcDist / L.rHook);
    const cx = L.shaftX + L.rHook;
    const cy = L.yHookCenter;
    return {
      pos: [cx + L.rHook * Math.cos(theta), cy + L.rHook * Math.sin(theta), 0],
      tangent: [Math.sin(theta), -Math.cos(theta), 0],
      normal: [Math.cos(theta), Math.sin(theta), 0],
      binormal: [0, 0, 1]
    };
  };

  // Primary: Glossy candy cane core body + rounded tip dome
  const canePts = [];
  const caneSegs = 36;
  for (let i = 0; i <= caneSegs; i++) {
    canePts.push(evalCaneFrame(i / caneSegs).pos);
  }
  const caneBodyGeo = makeTaperedTube(canePts, L.rCane, caneSegs, 14, { capEnds: true });
  const caneBodyMesh = markNamedPart(makeMesh('candy_cane_body', caneBodyGeo, matCandyBase));
  animGroup.add(caneBodyMesh);
  caneBodyGeo.dispose();

  const tipFrame = evalCaneFrame(1.0);
  const tipCapGeo = new THREE.SphereGeometry(L.rCane * 0.995, 14, 10);
  const tipCapMesh = markNamedPart(makeMesh('candy_cane_tip_dome', tipCapGeo, matCandyBase));
  tipCapMesh.position.set(tipFrame.pos[0], tipFrame.pos[1], tipFrame.pos[2]);
  animGroup.add(tipCapMesh);
  tipCapGeo.dispose();

  // Primary Volumetric Helical Stripes (zero Z-fighting raised glaze ribbons)
  const stripeTurns = Math.max(4.5, (totalCurveLen / S) * 3.1);
  const buildHelixPoints = (uMin, uMax, steps, phaseRad, radialOffset) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const u = uMin + (uMax - uMin) * (i / steps);
      const fr = evalCaneFrame(u);
      const ang = u * stripeTurns * Math.PI * 2 + phaseRad;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      pts.push([
        fr.pos[0] + (fr.normal[0] * ca + fr.binormal[0] * sa) * radialOffset,
        fr.pos[1] + (fr.normal[1] * ca + fr.binormal[1] * sa) * radialOffset,
        fr.pos[2] + (fr.normal[2] * ca + fr.binormal[2] * sa) * radialOffset
      ]);
    }
    return pts;
  };

  const mainStripePts = buildHelixPoints(0.015, 0.985, 64, 0.0, L.rCane + 0.0018 * S);
  const mainStripeGeo = makeTaperedTube(mainStripePts, L.rCane * 0.34, 64, 6, { profile: 'strap', aspect: 0.28, capEnds: true });
  animGroup.add(markNamedPart(makeMesh('candy_stripe_main', mainStripeGeo, matStripeMain)));
  mainStripeGeo.dispose();

  const thinStripePts = buildHelixPoints(0.02, 0.98, 56, Math.PI, L.rCane + 0.0022 * S);
  const thinStripeGeo = makeTaperedTube(thinStripePts, L.rCane * 0.16, 56, 6, { profile: 'strap', aspect: 0.34, capEnds: true });
  animGroup.add(markNamedPart(makeMesh('candy_stripe_accent', thinStripeGeo, matStripeThin)));
  thinStripeGeo.dispose();

  // Brass decorative ferrule rings on shaft (always present for structured detail)
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCane * 0.96, -0.014 * S], [L.rCane * 1.14, -0.010 * S],
    [L.rCane * 1.14, 0.010 * S], [L.rCane * 0.96, 0.014 * S]
  ], 16));
  const lowerBandY = L.yStart + Math.min(0.14 * S, L.shaftLen * 0.22);
  const lowerBand = makeMesh('candy_shaft_band_lower', bandGeo, matBrass);
  lowerBand.position.set(L.shaftX, lowerBandY, 0);
  animGroup.add(lowerBand);

  const upperBand = makeMesh('candy_shaft_band_upper', bandGeo, matBrass);
  upperBand.position.set(L.shaftX, L.yHookCenter - 0.025 * S, 0);
  animGroup.add(upperBand);
  bandGeo.dispose();

  // Secondary: Snow-Draped Holiday Plinth OR Standalone Brass Foot Cap
  if (L.hasSnowPlinth) {
    const woodPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rPlinth, 0], [L.rPlinth, 0.026 * S],
      [L.rPlinth * 0.92, 0.036 * S], [L.rPlinth * 0.88, L.plinthH - 0.024 * S],
      [L.rPlinth * 0.95, L.plinthH - 0.010 * S], [L.rPlinth * 0.90, L.plinthH], [0, L.plinthH]
    ], 22));
    const woodPlinthMesh = markNamedPart(makeMesh('holiday_wood_plinth', woodPlinthGeo, matWood));
    animGroup.add(woodPlinthMesh);
    woodPlinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rPlinth * 0.89, 0.026 * S], [L.rPlinth * 1.03, 0.030 * S],
      [L.rPlinth * 1.03, 0.048 * S], [L.rPlinth * 0.89, 0.052 * S]
    ], 22));
    animGroup.add(makeMesh('plinth_brass_trim', plinthTrimGeo, matBrass));
    plinthTrimGeo.dispose();

    const snowGeo = makeSmoothBlob(L.rPlinth * 0.72, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.12, scaleY: 0.34, scaleZ: 1.08, seed: 12
    });
    const snowMesh = markNamedPart(makeMesh('plinth_snow_mound', snowGeo, matSnow));
    snowMesh.position.set(0, L.plinthH + 0.018 * S, 0);
    animGroup.add(snowMesh);
    snowGeo.dispose();

    const mintGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.042 * S, 0.010 * S], [0.038 * S, 0.020 * S], [0, 0.022 * S]
    ], 12);
    const mintSpecs = [
      [1, L.rPlinth * 0.44, L.rPlinth * 0.36, 0.14],
      [2, -L.rPlinth * 0.48, L.rPlinth * 0.28, -0.18],
      [3, L.rPlinth * 0.30, -L.rPlinth * 0.42, 0.12]
    ];
    for (const [mi, mx, mz, tilt] of mintSpecs) {
      const mint = makeMesh(`plinth_peppermint_${mi}`, mintGeo, mi % 2 === 1 ? matStripeMain : matCandyBase);
      mint.position.set(mx, L.plinthH + 0.036 * S, mz);
      mint.rotation.set(tilt + (rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(mint);
    }
    mintGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.064 * S, 0.020 * S, 0.006 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.plinthH * 0.54, L.rPlinth * 0.91);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2314';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NORTH POLE', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('plinth_plaque_label', plaqueMesh, matPlaqueDecal, [0.142 * S, 0.048 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  } else {
    const footCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCane * 1.18, 0], [L.rCane * 1.22, 0.022 * S],
      [L.rCane * 1.08, 0.044 * S], [L.rCane * 1.02, 0.068 * S], [0, 0.068 * S]
    ], 16));
    const footCap = markNamedPart(makeMesh('candy_cane_foot_cap', footCapGeo, matBrass));
    footCap.position.set(L.shaftX, 0, 0);
    animGroup.add(footCap);
    footCapGeo.dispose();
  }

  // Secondary & Tertiary: Festive Velvet Bow, Holly Sprig, Berries & Golden Jingle Bell
  if (L.hasFestiveBow) {
    const collarPts = [];
    for (let i = 0; i <= 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      collarPts.push([
        L.shaftX + Math.cos(a) * (L.rCane + 0.008 * S),
        L.yBow,
        Math.sin(a) * (L.rCane + 0.008 * S)
      ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 16, 6, { profile: 'strap', aspect: 1.6, closed: true });
    animGroup.add(markNamedPart(makeMesh('bow_shaft_collar', collarGeo, matBow)));
    collarGeo.dispose();

    const bowZ = L.rCane + 0.026 * S;
    const knotGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.044 * S, 0.016 * S, 2, 2.35);
    const knotMesh = markNamedPart(makeMesh('bow_center_knot', knotGeo, matBow));
    knotMesh.position.set(L.shaftX, L.yBow, bowZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    for (const [sideIdx, sx] of [['l', 1], ['r', -1]]) {
      const loopPts = [
        [L.shaftX + sx * 0.018 * S, L.yBow + 0.008 * S, bowZ],
        [L.shaftX + sx * 0.115 * S, L.yBow + 0.072 * S, bowZ + 0.020 * S],
        [L.shaftX + sx * 0.155 * S, L.yBow + 0.012 * S, bowZ + 0.006 * S],
        [L.shaftX + sx * 0.112 * S, L.yBow - 0.058 * S, bowZ + 0.018 * S],
        [L.shaftX + sx * 0.018 * S, L.yBow - 0.008 * S, bowZ]
      ];
      const loopGeo = makeTaperedTube(loopPts, [0.018 * S, 0.032 * S, 0.034 * S, 0.030 * S, 0.018 * S], 18, 6, { profile: 'ribbon', aspect: 0.48, capEnds: true });
      animGroup.add(markNamedPart(makeMesh(`bow_loop_${sideIdx}`, loopGeo, matBow)));
      loopGeo.dispose();

      const tailPts = [
        [L.shaftX + sx * 0.014 * S, L.yBow - 0.016 * S, bowZ + 0.004 * S],
        [L.shaftX + sx * 0.068 * S, L.yBow - 0.115 * S, bowZ + 0.022 * S],
        [L.shaftX + sx * 0.105 * S, L.yBow - 0.225 * S, bowZ + 0.012 * S],
        [L.shaftX + sx * 0.125 * S, L.yBow - 0.300 * S, bowZ + 0.026 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.020 * S, 0.026 * S, 0.030 * S, 0.024 * S], 14, 6, { profile: 'ribbon', aspect: 0.32, capEnds: true });
      animGroup.add(markNamedPart(makeMesh(`bow_tail_${sideIdx}`, tailGeo, matBow)));
      tailGeo.dispose();
    }

    const leafPts2D = [
      [0, 0], [0.024 * S, 0.026 * S], [0.014 * S, 0.048 * S], [0.030 * S, 0.072 * S],
      [0.012 * S, 0.095 * S], [0, 0.122 * S], [-0.012 * S, 0.095 * S],
      [-0.030 * S, 0.072 * S], [-0.014 * S, 0.048 * S], [-0.024 * S, 0.026 * S]
    ];
    const hollyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts2D, 0.009 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    for (const [hi, angZ, tiltX] of [[1, 0.62, -0.18], [2, -0.58, -0.16], [3, 0.05, -0.26]]) {
      const leaf = makeMesh(`holly_leaf_${hi}`, hollyGeo, matHolly);
      leaf.position.set(L.shaftX, L.yBow + 0.018 * S, bowZ + 0.016 * S);
      leaf.rotation.set(tiltX, 0, angZ);
      animGroup.add(leaf);
    }
    hollyGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    for (const [bi, bx, by, bz] of [[1, 0, 0.014, 0.028], [2, -0.018, -0.002, 0.026], [3, 0.018, -0.004, 0.026]]) {
      const berry = makeMesh(`holly_berry_${bi}`, berryGeo, matBerry);
      berry.position.set(L.shaftX + bx * S, L.yBow + by * S, bowZ + bz * S);
      animGroup.add(berry);
    }
    berryGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.rBell], [L.rBell * 0.72, -L.rBell * 0.84], [L.rBell, -L.rBell * 0.12],
      [L.rBell * 0.96, L.rBell * 0.45], [L.rBell * 0.56, L.rBell * 0.92], [0, L.rBell]
    ], 14));
    const bellMesh = markNamedPart(makeMesh('holiday_jingle_bell', bellGeo, matBrass));
    bellMesh.position.set(L.shaftX, L.yBow - 0.056 * S, bowZ + 0.014 * S);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const bellRingGeo = new THREE.TorusGeometry(L.rBell * 0.34, 0.005 * S, 6, 12);
    const bellRing = makeMesh('holiday_jingle_bell_ring', bellRingGeo, matBrass);
    bellRing.position.set(L.shaftX, L.yBow - 0.022 * S, bowZ + 0.014 * S);
    animGroup.add(bellRing);
    bellRingGeo.dispose();
  }

  // Tertiary: Wrapped Fairy-Light String & 8 Vintage Glowing Bulbs (360-degree front/back/top detail)
  const wirePts = buildHelixPoints(0.08, 0.92, 48, Math.PI * 0.5, L.rCane + 0.013 * S);
  const wireGeo = makeTaperedTube(wirePts, 0.0045 * S, 48, 5, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('fairy_light_wire', wireGeo, matWire)));
  wireGeo.dispose();

  const bulbCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBulb * 0.56, 0], [L.rBulb * 0.62, 0.012 * S], [0, 0.012 * S]
  ], 8));
  const bulbGlassGeo = makeLatheProfile([
    [0, 0.010 * S], [L.rBulb * 0.65, 0.012 * S], [L.rBulb, 0.024 * S],
    [L.rBulb * 0.72, 0.038 * S], [0, 0.044 * S]
  ], 10);

  const bulbCount = 8;
  for (let i = 0; i < bulbCount; i++) {
    const u = 0.11 + (i / (bulbCount - 1)) * 0.79;
    const fr = evalCaneFrame(u);
    const ang = u * stripeTurns * Math.PI * 2 + Math.PI * 0.5;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const outDir = new THREE.Vector3(
      fr.normal[0] * ca + fr.binormal[0] * sa,
      fr.normal[1] * ca + fr.binormal[1] * sa,
      fr.normal[2] * ca + fr.binormal[2] * sa
    ).normalize();
    const basePos = [
      fr.pos[0] + outDir.x * (L.rCane + 0.011 * S),
      fr.pos[1] + outDir.y * (L.rCane + 0.011 * S),
      fr.pos[2] + outDir.z * (L.rCane + 0.011 * S)
    ];
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), outDir);

    const cap = makeMesh(`fairy_bulb_cap_${i + 1}`, bulbCapGeo, matBrass);
    cap.position.set(basePos[0], basePos[1], basePos[2]);
    cap.quaternion.copy(quat);
    animGroup.add(cap);

    const bulb = makeMesh(`fairy_bulb_glow_${i + 1}`, bulbGlassGeo, matBulb, false);
    bulb.position.set(basePos[0], basePos[1], basePos[2]);
    bulb.quaternion.copy(quat);
    animGroup.add(bulb);
  }
  bulbCapGeo.dispose();
  bulbGlassGeo.dispose();

  // Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.shaftX + L.rHook, L.yHookCenter + L.rHook + L.rCane, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.shaftX, L.yBow, L.rCane + 0.052 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_candy_cane_main',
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