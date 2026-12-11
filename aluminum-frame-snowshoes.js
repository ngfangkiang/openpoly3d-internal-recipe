// Asset: aluminum_frame_snowshoes | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Pair of tubular aluminum-frame alpine snowshoes with rocker noses, open toe-crampon bays,
// hinged boot binding cradles, flip-up televator heel lifters, and clip-on trail beacon.

export const meta = {
  id: 'aluminum_frame_snowshoes',
  name: 'Aluminum Frame Snowshoes',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_binding', 'winter_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'winter', 'snowshoes', 'alpine', 'gear', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left snowshoe boot binding cradle anchor for winter boots or small gear',
    slot_2: 'Right snowshoe boot binding cradle anchor for winter boots or small gear',
    top_stack: 'Center top clearance point above the snowshoe pair for stacking camp gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_cobalt',
      options: ['alpine_cobalt', 'rescue_crimson', 'glacier_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameLength: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasIceCrampons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bindingLift: {
      type: 'number',
      group: 'state',
      default: 0.1,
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
      label: 'Alpine Trail Pair',
      values: { colorway: 'alpine_cobalt', accentColor: '', frameLength: 0.68, hasIceCrampons: true, bindingLift: 0.1, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Youth Pair',
      values: { colorway: 'glacier_slate', accentColor: '', frameLength: 0.56, hasIceCrampons: false, bindingLift: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Backcountry Powder Pair',
      values: { colorway: 'rescue_crimson', accentColor: '', frameLength: 0.84, hasIceCrampons: true, bindingLift: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Rescue Pair',
      values: { colorway: 'rescue_crimson', accentColor: '#00E5FF', frameLength: 0.72, hasIceCrampons: true, bindingLift: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Touring Flat-Deck Pair',
      values: { colorway: 'glacier_slate', accentColor: '#FF9E2C', frameLength: 0.76, hasIceCrampons: false, bindingLift: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alpine_trekking_poles',
    'insulated_camping_thermos',
    'expedition_ice_axe',
    'winter_basecamp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, smooth01, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeTaperedTube, makeLoftSurface, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_cobalt', 'rescue_crimson', 'glacier_slate'], 'alpine_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameLength = clamp(options.frameLength, 0.56, 0.84, 0.68);
  const hasIceCrampons = options.hasIceCrampons !== undefined ? Boolean(options.hasIceCrampons) : true;
  const bindingLift = clamp(options.bindingLift, 0.0, 1.0, 0.1);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameLength, hasIceCrampons, bindingLift, nightMode, scale: scaleVal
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
    alpine_cobalt:  { alu: '#C4D0DC', deck: '#2F6FD6', rubber: '#333A44', strap: '#2A313C', buckle: '#FF9E2C', steel: '#464F5B', beacon: '#00E5FF' },
    rescue_crimson: { alu: '#D0D8E2', deck: '#C93B4B', rubber: '#2E333B', strap: '#3A414A', buckle: '#F2B83B', steel: '#414954', beacon: '#FF9E2C' },
    glacier_slate:  { alu: '#B8C4D0', deck: '#4F6478', rubber: '#2D343E', strap: '#3B4552', buckle: '#3B8C5A', steel: '#3E4652', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_cobalt;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const buckleHex = resolveHex(accentColor, pal.buckle);

  const S = scaleVal;
  const shoeLen = frameLength * S;
  const halfL = shoeLen * 0.5;
  const shoeW = 0.236 * S;
  const halfW = shoeW * 0.5;
  const rTube = 0.0135 * S;
  const rAxle = 0.0085 * S;
  const rBail = 0.0055 * S;
  const rRivet = 0.0052 * S;
  const rCarabiner = 0.0045 * S;
  const cramponDrop = hasIceCrampons ? 0.016 * S : 0.0;
  const frameY = rTube + cramponDrop;
  const rockerLift = 0.068 * S;
  const deckThick = 0.008 * S;
  const pairGap = 0.066 * S;
  const pairOffsetX = halfW + pairGap * 0.5;
  const zAxle = 0.08 * halfL;
  const zWindowRear = 0.06 * halfL;
  const zWindowFront = 0.44 * halfL;
  const zHeelLift = -0.34 * halfL;
  const L = strictLayout({
    S, shoeLen, halfL, shoeW, halfW,
    rTube, rAxle, rBail, rRivet, rCarabiner,
    cramponDrop, frameY, rockerLift, deckThick,
    pairGap, pairOffsetX, zAxle, zWindowRear, zWindowFront, zHeelLift
  });

  const matAlu = makeMat('mat_snowshoe_alu', 'metal_hardware', {
    color: pal.alu, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matDeck = makeMat('mat_snowshoe_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_snowshoe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_snowshoe_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth'
  });
  const matBuckle = makeMat('mat_snowshoe_buckle', 'metal_hardware', {
    color: buckleHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_snowshoe_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBeacon = makeMat('mat_snowshoe_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_cobalt;
    const bHex = rHex(applied.accentColor, p.beacon);
    const kHex = rHex(applied.accentColor, p.buckle);
    if (matByName.mat_snowshoe_alu) matByName.mat_snowshoe_alu.color.set(p.alu);
    if (matByName.mat_snowshoe_deck) matByName.mat_snowshoe_deck.color.set(p.deck);
    if (matByName.mat_snowshoe_rubber) matByName.mat_snowshoe_rubber.color.set(p.rubber);
    if (matByName.mat_snowshoe_strap) matByName.mat_snowshoe_strap.color.set(p.strap);
    if (matByName.mat_snowshoe_buckle) matByName.mat_snowshoe_buckle.color.set(kHex);
    if (matByName.mat_snowshoe_steel) matByName.mat_snowshoe_steel.color.set(p.steel);
    if (matByName.mat_snowshoe_beacon) {
      matByName.mat_snowshoe_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_snowshoe_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_snowshoe_beacon, bHex, 1.45);
    }
  });

  const matDeckDecal = makeCanvasDecal('mat_snowshoe_deck_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 3; i++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.72, 46 + i * 24, Math.PI * 1.15, Math.PI * 1.85);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.54);
    ctx2d.lineTo(w * 0.44, h * 0.24);
    ctx2d.lineTo(w * 0.54, h * 0.40);
    ctx2d.lineTo(w * 0.64, h * 0.28);
    ctx2d.lineTo(w * 0.76, h * 0.54);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(w * 0.18, h * 0.60, w * 0.64, 8);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALPINE 25', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.10 });

  const evalFrameAtTheta = (theta) => {
    const u = Math.cos(theta);
    const z = u * L.halfL;
    const wMod = 0.82 + 0.18 * smooth01((u + 0.72) / 1.18) - 0.12 * Math.pow(Math.max(0, -u), 1.5);
    const x = Math.sin(theta) * L.halfW * wMod;
    const rockerT = Math.max(0, (u - 0.46) / 0.54);
    const y = L.frameY + L.rockerLift * Math.pow(rockerT, 1.85);
    return [x, y, z];
  };

  const evalFrameHalfWAtU = (u) => {
    const clampedU = Math.max(-0.995, Math.min(0.995, u));
    const sinT = Math.sqrt(Math.max(0, 1 - clampedU * clampedU));
    const wMod = 0.82 + 0.18 * smooth01((clampedU + 0.72) / 1.18) - 0.12 * Math.pow(Math.max(0, -clampedU), 1.5);
    return sinT * L.halfW * wMod;
  };

  const evalFrameYAtU = (u) => {
    const rockerT = Math.max(0, (u - 0.46) / 0.54);
    return L.frameY + L.rockerLift * Math.pow(rockerT, 1.85);
  };

  const buildDeckLoft = (uStart, uEnd, steps) => {
    const path = [];
    const stations = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const u = uStart + (uEnd - uStart) * t;
      const z = u * L.halfL;
      const y = evalFrameYAtU(u);
      const hw = Math.max(0.012 * S, evalFrameHalfWAtU(u) - L.rTube * 0.45);
      path.push([0, y, z]);
      stations.push({ t, profile: 'rect', scaleX: hw, scaleY: L.deckThick * 0.5 });
    }
    return makeLoftSurface(path, stations, {
      tubularSeg: steps * 2,
      radialSeg: 10,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0]
    });
  };

  const framePoints = [];
  const frameSegs = 36;
  for (let i = 0; i < frameSegs; i++) {
    framePoints.push(evalFrameAtTheta((i / frameSegs) * Math.PI * 2));
  }
  const frameGeo = bakeConvexEdgeHighlight(makeTaperedTube(framePoints, L.rTube, {
    closed: true, tubularSeg: 44, radialSeg: 10
  }));
  const rearDeckGeo = buildDeckLoft(-0.92, 0.06, 8);
  const noseDeckGeo = buildDeckLoft(0.44, 0.92, 6);
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rTube * 2.15, 0.024 * S, 0.005 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const bushingGeo = new THREE.CylinderGeometry(L.rAxle * 1.65, L.rAxle * 1.65, 0.022 * S, 10);
  bushingGeo.rotateZ(Math.PI * 0.5);

  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.016 * S, 0.255 * S, 0.006 * S, 1, 2.3));
  const heelPadGeo = makeRoundedBox(0.112 * S, 0.012 * S, 0.145 * S, 0.005 * S, 1, 2.4);
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  const buckleLatchGeo = makeRoundedBox(0.014 * S, 0.007 * S, 0.018 * S, 0.002 * S, 1, 2.2);

  const fangGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[-0.009 * S, 0.008 * S], [0.009 * S, 0.008 * S], [0.0, -0.022 * S]],
    0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }
  )));

  const buildSingleSnowshoe = (sideTag, sx, zStagger, yawRad) => {
    const shoeGroup = markNamedPart(makeGroup(`snowshoe_${sideTag}`));
    shoeGroup.position.set(sx * L.pairOffsetX, 0, zStagger);
    shoeGroup.rotation.y = yawRad;
    animGroup.add(shoeGroup);

    const frameMesh = markNamedPart(makeMesh(`frame_${sideTag}`, frameGeo, matAlu));
    shoeGroup.add(frameMesh);

    const rearDeck = markNamedPart(makeMesh(`deck_rear_${sideTag}`, rearDeckGeo, matDeck));
    shoeGroup.add(rearDeck);

    const noseDeck = makeMesh(`deck_nose_${sideTag}`, noseDeckGeo, matDeck);
    shoeGroup.add(noseDeck);

    for (const edgeSign of [-1, 1]) {
      const gussetW = 0.026 * S;
      const gussetLen = L.zWindowFront - L.zWindowRear + 0.028 * S;
      const midU = (0.06 + 0.44) * 0.5;
      const edgeX = edgeSign * (evalFrameHalfWAtU(midU) - L.rTube * 0.55 - gussetW * 0.35);
      const gussetGeo = makeRoundedBox(gussetW, L.deckThick, gussetLen, 0.0025 * S, 1, 2.2);
      const gusset = makeMesh(`deck_gusset_${sideTag}_${edgeSign > 0 ? 'l' : 'r'}`, gussetGeo, matDeck);
      gusset.position.set(edgeX, L.frameY, (L.zWindowRear + L.zWindowFront) * 0.5);
      shoeGroup.add(gusset);
      gussetGeo.dispose();
    }

    const clipUs = [-0.72, -0.32, 0.04, 0.62];
    for (const [ci, cu] of clipUs.entries()) {
      const cz = cu * L.halfL;
      const cy = evalFrameYAtU(cu);
      const chw = evalFrameHalfWAtU(cu);
      for (const edgeSign of [-1, 1]) {
        const clip = makeMesh(`deck_clip_${sideTag}_${ci}_${edgeSign > 0 ? 'l' : 'r'}`, clipGeo, matRubber);
        clip.position.set(edgeSign * (chw - L.rTube * 0.35), cy, cz);
        shoeGroup.add(clip);

        const rivet = makeMesh(`deck_rivet_${sideTag}_${ci}_${edgeSign > 0 ? 'l' : 'r'}`, rivetGeo, matAlu);
        rivet.position.set(edgeSign * (chw - L.rTube * 1.15), cy + L.rTube * 0.95, cz);
        shoeGroup.add(rivet);
      }
    }

    const axleHalfW = evalFrameHalfWAtU(0.08);
    makeStrutBetween(`axle_bar_${sideTag}`, [-axleHalfW, L.frameY, L.zAxle], [axleHalfW, L.frameY, L.zAxle], L.rAxle, matSteel, {
      embed: 0.010 * S, radialSeg: 10, parent: shoeGroup
    });

    for (const edgeSign of [-1, 1]) {
      const bush = makeMesh(`axle_bushing_${sideTag}_${edgeSign > 0 ? 'l' : 'r'}`, bushingGeo, matRubber);
      bush.position.set(edgeSign * 0.064 * S, L.frameY, L.zAxle);
      shoeGroup.add(bush);
    }

    const heelPad = makeMesh(`heel_pad_${sideTag}`, heelPadGeo, matRubber);
    heelPad.position.set(0, L.frameY + L.deckThick * 0.5 + 0.005 * S, -0.36 * L.halfL);
    shoeGroup.add(heelPad);

    mountSurfaceDecal(`deck_decal_${sideTag}`, rearDeck, matDeckDecal, [0.115 * S, 0.115 * S], {
      face: '+y',
      offsetUV: [0, 0.21 * L.halfL],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: shoeGroup
    });

    const bindingPivot = markNamedPart(mountPivotAtLocal(`binding_${sideTag}_pivot`, shoeGroup, [0, L.frameY, L.zAxle], {
      role: 'binding_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-12, 48] },
      defaultOpenRatio: bindingLift
    }));
    const bindingOffset = makeOffsetGroup(bindingPivot, `binding_${sideTag}_offset`, {
      rot: [bindingLift * 0.56, 0, 0]
    });

    const footPlate = markNamedPart(makeMesh(`binding_plate_${sideTag}`, footPlateGeo, matRubber));
    footPlate.position.set(0, 0.018 * S, -0.042 * S);
    bindingOffset.add(footPlate);

    const toeArchPts = [
      [-0.056 * S, 0.022 * S, 0.068 * S],
      [-0.052 * S, 0.054 * S, 0.088 * S],
      [0, 0.066 * S, 0.095 * S],
      [0.052 * S, 0.054 * S, 0.088 * S],
      [0.056 * S, 0.022 * S, 0.068 * S]
    ];
    const toeArchGeo = makeTaperedTube(toeArchPts, 0.011 * S, {
      tubularSeg: 14, radialSeg: 8, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0]
    });
    const toeArch = makeMesh(`binding_toe_bumper_${sideTag}`, toeArchGeo, matRubber);
    bindingOffset.add(toeArch);
    toeArchGeo.dispose();

    const strapZList = [0.024 * S, -0.048 * S];
    for (const [si, sz] of strapZList.entries()) {
      const archH = (si === 0 ? 0.082 : 0.094) * S;
      const strapPts = [
        [-0.058 * S, 0.018 * S, sz],
        [-0.054 * S, archH * 0.78, sz],
        [0, archH, sz],
        [0.054 * S, archH * 0.78, sz],
        [0.058 * S, 0.018 * S, sz]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.012 * S, {
        tubularSeg: 16, radialSeg: 8, profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
      });
      const strapMesh = makeMesh(`binding_strap_${sideTag}_${si + 1}`, strapGeo, matStrap);
      bindingOffset.add(strapMesh);
      strapGeo.dispose();

      const bSide = sx;
      const buckle = makeMesh(`binding_buckle_${sideTag}_${si + 1}`, buckleGeo, matBuckle);
      buckle.position.set(bSide * 0.054 * S, archH * 0.62, sz);
      buckle.rotation.z = -bSide * 0.85;
      bindingOffset.add(buckle);

      const latch = makeMesh(`binding_latch_${sideTag}_${si + 1}`, buckleLatchGeo, matAlu);
      latch.position.set(bSide * 0.062 * S, archH * 0.68, sz);
      latch.rotation.z = -bSide * 0.85;
      bindingOffset.add(latch);
    }

    const heelStrapPts = [
      [-0.054 * S, 0.022 * S, -0.115 * S],
      [-0.048 * S, 0.056 * S, -0.178 * S],
      [0, 0.064 * S, -0.194 * S],
      [0.048 * S, 0.056 * S, -0.178 * S],
      [0.054 * S, 0.022 * S, -0.115 * S]
    ];
    const heelStrapGeo = makeTaperedTube(heelStrapPts, 0.0095 * S, {
      tubularSeg: 14, radialSeg: 8, profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0]
    });
    const heelStrap = makeMesh(`binding_heel_strap_${sideTag}`, heelStrapGeo, matStrap);
    bindingOffset.add(heelStrap);
    heelStrapGeo.dispose();

    const pullTabGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const pullTab = makeMesh(`binding_pull_tab_${sideTag}`, pullTabGeo, matBeacon, false);
    pullTab.position.set(0, 0.064 * S, -0.202 * S);
    bindingOffset.add(pullTab);
    pullTabGeo.dispose();

    const clawBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.014 * S, 0.036 * S, 0.003 * S, 1, 2.6));
    const clawBar = makeMesh(`crampon_front_bar_${sideTag}`, clawBarGeo, matSteel);
    clawBar.position.set(0, -0.004 * S, 0.038 * S);
    bindingOffset.add(clawBar);
    clawBarGeo.dispose();

    const fangXs = hasIceCrampons ? [-0.038, -0.014, 0.014, 0.038] : [-0.032, 0.032];
    for (const [fi, fx] of fangXs.entries()) {
      const fang = makeMesh(`crampon_fang_${sideTag}_${fi + 1}`, fangGeo, matSteel);
      fang.position.set(fx * S, -0.010 * S, 0.044 * S);
      fang.rotation.x = 0.18;
      bindingOffset.add(fang);
    }

    const leverPivot = markNamedPart(mountPivotAtLocal(`lever_${sideTag}_pivot`, shoeGroup, [0, L.frameY + 0.014 * S, L.zHeelLift], {
      role: 'heel_lifter_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 82] },
      defaultOpenRatio: bindingLift
    }));
    const leverOffset = makeOffsetGroup(leverPivot, `lever_${sideTag}_offset`, {
      rot: [bindingLift * 1.28, 0, 0]
    });

    const bailPts = [
      [-0.042 * S, 0, 0],
      [-0.042 * S, 0, -0.068 * S],
      [0.042 * S, 0, -0.068 * S],
      [0.042 * S, 0, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, L.rBail, { tubularSeg: 16, radialSeg: 8 });
    const bailMesh = markNamedPart(makeMesh(`heel_lifter_bail_${sideTag}`, bailGeo, matSteel));
    leverOffset.add(bailMesh);
    bailGeo.dispose();

    const bailSleeveGeo = makeRoundedBox(0.056 * S, 0.015 * S, 0.015 * S, 0.004 * S, 1, 2.2);
    const bailSleeve = makeMesh(`heel_lifter_grip_${sideTag}`, bailSleeveGeo, matBuckle);
    bailSleeve.position.set(0, 0, -0.068 * S);
    leverOffset.add(bailSleeve);
    bailSleeveGeo.dispose();

    if (hasIceCrampons) {
      const railLen = 0.24 * S;
      const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, railLen, 0.0025 * S, 1, 2.6));
      for (const edgeSign of [-1, 1]) {
        const railX = edgeSign * (evalFrameHalfWAtU(-0.22) - L.rTube * 0.45);
        const railMesh = makeMesh(`traction_rail_${sideTag}_${edgeSign > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        railMesh.position.set(railX, L.frameY - L.rTube - 0.004 * S, -0.22 * L.halfL);
        shoeGroup.add(railMesh);

        for (let ti = 0; ti < 3; ti++) {
          const tooth = makeMesh(`rail_tooth_${sideTag}_${edgeSign > 0 ? 'l' : 'r'}_${ti + 1}`, fangGeo, matSteel);
          tooth.position.set(railX, L.frameY - L.rTube - 0.008 * S, (-0.22 * L.halfL) + (ti - 1) * 0.072 * S);
          tooth.rotation.y = Math.PI * 0.5;
          shoeGroup.add(tooth);
        }
      }
      railGeo.dispose();

      const noseGuardPts = [];
      for (let i = -3; i <= 3; i++) {
        noseGuardPts.push(evalFrameAtTheta((i / 3) * 0.42));
      }
      const noseGuardGeo = bakeConvexEdgeHighlight(makeTaperedTube(noseGuardPts, L.rTube * 1.28, {
        tubularSeg: 14, radialSeg: 10
      }));
      const noseGuard = makeMesh(`nose_bumper_${sideTag}`, noseGuardGeo, matRubber);
      shoeGroup.add(noseGuard);
      noseGuardGeo.dispose();
    }

    if (sideTag === 'l') {
      const tailPt = evalFrameAtTheta(Math.PI * 0.88);
      const carabinerPts = [
        [tailPt[0], tailPt[1] + 0.006 * S, tailPt[2]],
        [tailPt[0] + 0.022 * S, tailPt[1] + 0.012 * S, tailPt[2] - 0.018 * S],
        [tailPt[0] + 0.018 * S, tailPt[1] + 0.010 * S, tailPt[2] - 0.044 * S],
        [tailPt[0] - 0.008 * S, tailPt[1] + 0.006 * S, tailPt[2] - 0.036 * S]
      ];
      const carabinerGeo = makeTaperedTube(carabinerPts, L.rCarabiner, { closed: true, tubularSeg: 16, radialSeg: 8 });
      const carabiner = makeMesh('trail_carabiner_l', carabinerGeo, matBuckle);
      shoeGroup.add(carabiner);
      carabinerGeo.dispose();

      const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.046 * S, 0.006 * S, 1, 2.4));
      const beaconBody = markNamedPart(makeMesh('trail_beacon_body_l', beaconBodyGeo, matRubber));
      beaconBody.position.set(tailPt[0] + 0.012 * S, tailPt[1] + 0.010 * S, tailPt[2] - 0.056 * S);
      beaconBody.rotation.y = -0.35;
      shoeGroup.add(beaconBody);
      beaconBodyGeo.dispose();

      const beaconLensGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.2);
      const beaconLens = makeMesh('trail_beacon_lens_l', beaconLensGeo, matBeacon, false);
      beaconLens.position.set(tailPt[0] + 0.012 * S, tailPt[1] + 0.018 * S, tailPt[2] - 0.056 * S);
      beaconLens.rotation.y = -0.35;
      shoeGroup.add(beaconLens);
      beaconLensGeo.dispose();
    }

    addSocket(sideTag === 'l' ? 'slot_1' : 'slot_2', bindingOffset, [0, 0.032 * S, -0.042 * S], [0, 0, 0], {
      accepts: ['character_foot_ik', 'prop_small', 'pickup']
    });

    addAutoCollider(shoeGroup, {
      name: `col_snowshoe_${sideTag}`,
      type: 'box',
      parentNode: shoeGroup,
      layer: 'prop'
    });

    return shoeGroup;
  };

  buildSingleSnowshoe('l', 1, 0.022 * S, 0.045);
  buildSingleSnowshoe('r', -1, -0.022 * S, -0.045);

  frameGeo.dispose();
  rearDeckGeo.dispose();
  noseDeckGeo.dispose();
  clipGeo.dispose();
  rivetGeo.dispose();
  bushingGeo.dispose();
  footPlateGeo.dispose();
  heelPadGeo.dispose();
  buckleGeo.dispose();
  buckleLatchGeo.dispose();
  fangGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.frameY + 0.115 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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