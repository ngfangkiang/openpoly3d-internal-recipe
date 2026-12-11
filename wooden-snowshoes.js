// Asset: wooden_snowshoes | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Traditional steam-bent ash snowshoes with woven rawhide webbing, hinged leather bindings, and optional expedition gear.

export const meta = {
  id: 'wooden_snowshoes',
  name: 'Wooden Snowshoes',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_binding', 'winter_expedition_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'winter', 'snowshoes', 'wooden', 'expedition', 'alpine', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center deck of the left snowshoe footbed for placing small winter props or boots',
    slot_1: 'Right snowshoe binding deck for pairing small camping gear or pickups',
    interior_socket: 'Front strap clip anchor between the snowshoes for small lanterns or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_ash',
      options: ['warm_ash', 'arctic_birch', 'nordic_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shoeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.14,
      step: 0.02
    },
    hasExpeditionGear: {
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
      label: 'Warm Ash Trail Pair',
      values: { colorway: 'warm_ash', accentColor: '', shoeLength: 0.94, hasExpeditionGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bearpaw Pair',
      values: { colorway: 'arctic_birch', accentColor: '', shoeLength: 0.76, hasExpeditionGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Long Alaskan Expedition Set',
      values: { colorway: 'nordic_walnut', accentColor: '', shoeLength: 1.14, hasExpeditionGear: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Trail Beacon Set',
      values: { colorway: 'arctic_birch', accentColor: '#FF9E2C', shoeLength: 0.96, hasExpeditionGear: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Walnut Touring Pair Only',
      values: { colorway: 'nordic_walnut', accentColor: '#00E5FF', shoeLength: 1.06, hasExpeditionGear: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_camping_sled',
    'expedition_canvas_backpack',
    'brass_storm_lantern',
    'pine_ski_poles_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, sat, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeBeveledExtrude,
    makeCurvedPatch, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_ash', 'arctic_birch', 'nordic_walnut'], 'warm_ash');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shoeLength = clamp(options.shoeLength, 0.76, 1.14, 0.94);
  const hasExpeditionGear = options.hasExpeditionGear !== undefined ? Boolean(options.hasExpeditionGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shoeLength, hasExpeditionGear, openAmount, nightMode, scale: scaleVal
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
    warm_ash:      { wood: '#A47141', darkWood: '#6B4423', rawhide: '#DEC398', leather: '#5E3820', brass: '#D4A24C', iron: '#3E4652', glow: '#FF9E2C' },
    arctic_birch:  { wood: '#C8A97E', darkWood: '#826241', rawhide: '#EFE3CA', leather: '#6F4930', brass: '#C9B27C', iron: '#4B5563', glow: '#00E5FF' },
    nordic_walnut: { wood: '#6E4528', darkWood: '#462A18', rawhide: '#C9AE82', leather: '#3F2516', brass: '#D99B3E', iron: '#313742', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_ash;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const shoeL = shoeLength * S;
  const shoeW = 0.30 * S;
  const halfL = shoeL * 0.5;
  const halfW = shoeW * 0.5;
  const rRail = 0.0155 * S;
  const tipLift = 0.095 * S;
  const shoeSepX = 0.195 * S;
  const staggerZ = 0.055 * S;
  const toeBarZ = 0.19 * halfL;
  const heelBarZ = -0.34 * halfL;
  const barH = 0.022 * S;
  const barD = 0.028 * S;
  const rCord = 0.0046 * S;
  const rPole = 0.013 * S;
  const poleLen = shoeL * 1.12;
  const poleX = shoeSepX + halfW + 0.075 * S;
  const L = strictLayout({
    S, shoeL, shoeW, halfL, halfW, rRail, tipLift,
    shoeSepX, staggerZ, toeBarZ, heelBarZ, barH, barD, rCord,
    rPole, poleLen, poleX, hasExpeditionGear
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_snowshoe_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.45, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_snowshoe_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.48, weathering: 'subtle'
  });
  const matRawhide = makeMat('mat_snowshoe_rawhide', 'cloth_accent', {
    color: pal.rawhide, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.42
  });
  const matLeather = makeMat('mat_snowshoe_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matBrass = makeMat('mat_snowshoe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_snowshoe_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_snowshoe_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_snowshoe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_ash;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_snowshoe_wood) matByName.mat_snowshoe_wood.color.set(p.wood);
    if (matByName.mat_snowshoe_dark_wood) matByName.mat_snowshoe_dark_wood.color.set(p.darkWood);
    if (matByName.mat_snowshoe_rawhide) matByName.mat_snowshoe_rawhide.color.set(p.rawhide);
    if (matByName.mat_snowshoe_leather) matByName.mat_snowshoe_leather.color.set(p.leather);
    if (matByName.mat_snowshoe_brass) matByName.mat_snowshoe_brass.color.set(p.brass);
    if (matByName.mat_snowshoe_iron) matByName.mat_snowshoe_iron.color.set(p.iron);
    if (matByName.mat_snowshoe_glow) {
      matByName.mat_snowshoe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_snowshoe_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_snowshoe_glow, gHex, 1.45);
    }
  });

  const evalFrameHalfW = (zLocal) => {
    const s = Math.max(-0.995, Math.min(0.995, zLocal / L.halfL));
    const u = (s + 1.0) * 0.5;
    const sinT = Math.sqrt(Math.max(0.0, 1.0 - s * s));
    return Math.min(L.halfW, sinT * Math.pow(u, 0.38) * 1.22 * L.halfW);
  };

  const evalRailY = (zLocal) => {
    const s = zLocal / L.halfL;
    const noseT = sat((s - 0.44) / 0.56);
    return L.rRail + L.tipLift * noseT * noseT;
  };

  const framePts = [];
  const frameSamples = 40;
  for (let i = 0; i < frameSamples; i++) {
    const theta = (i / frameSamples) * Math.PI * 2;
    const s = Math.cos(theta);
    const zLocal = s * L.halfL;
    const u = (s + 1.0) * 0.5;
    const xLocal = Math.sin(theta) * Math.pow(u, 0.38) * 1.22 * L.halfW;
    const yLocal = evalRailY(zLocal);
    framePts.push([xLocal, yLocal, zLocal]);
  }
  const frameGeo = bakeConvexEdgeHighlight(makeTaperedTube(framePts, L.rRail, {
    profile: 'rect', aspect: 1.18, squareness: 0.55, closed: true,
    tubularSeg: 44, radialSeg: 10, normalHint: [0, 1, 0]
  }));

  const matMakerDecal = makeCanvasDecal('mat_snowshoe_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2D18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C57B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.64, 58);
    ctx2d.lineTo(w * 0.36, 58);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ASH TRAIL', w * 0.5, 98, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  const rRivet = 0.0075 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const cleatShape = [
    [-0.036 * S, 0.0], [0.036 * S, 0.0],
    [0.030 * S, -0.016 * S], [0.016 * S, -0.006 * S],
    [0.0, -0.020 * S], [-0.016 * S, -0.006 * S],
    [-0.030 * S, -0.016 * S]
  ];
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleatShape, 0.012 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));

  const shoeConfigs = [
    { side: 'l', x: -L.shoeSepX, z: L.staggerZ * 0.5 },
    { side: 'r', x: L.shoeSepX, z: -L.staggerZ * 0.5 }
  ];

  const bindingOffsets = {};
  const toeBarMeshes = {};

  for (const cfg of shoeConfigs) {
    const tag = cfg.side;
    const shoeGroup = markNamedPart(makeGroup(`snowshoe_${tag}_group`));
    shoeGroup.position.set(cfg.x, 0, cfg.z);
    animGroup.add(shoeGroup);

    const frameMesh = markNamedPart(makeMesh(`snowshoe_frame_${tag}`, frameGeo, matWood));
    shoeGroup.add(frameMesh);

    const toeSpanW = evalFrameHalfW(L.toeBarZ) * 2.0 + L.rRail * 0.6;
    const heelSpanW = evalFrameHalfW(L.heelBarZ) * 2.0 + L.rRail * 0.6;

    const toeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(toeSpanW, L.barH, L.barD, 0.005 * S, 2, smoothVal));
    const toeBar = markNamedPart(makeMesh(`snowshoe_toebar_${tag}`, toeBarGeo, matDarkWood));
    toeBar.position.set(0, L.rRail + 0.002 * S, L.toeBarZ);
    shoeGroup.add(toeBar);
    toeBarGeo.dispose();
    toeBarMeshes[tag] = toeBar;

    const heelBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(heelSpanW, L.barH, L.barD, 0.005 * S, 2, smoothVal));
    const heelBar = makeMesh(`snowshoe_heelbar_${tag}`, heelBarGeo, matDarkWood);
    heelBar.position.set(0, L.rRail + 0.002 * S, L.heelBarZ);
    shoeGroup.add(heelBar);
    heelBarGeo.dispose();

    const tailClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rRail * 2.3, 0.072 * S, 0.005 * S, 2, 2.6));
    const tailClamp = makeMesh(`snowshoe_tail_clamp_${tag}`, tailClampGeo, matIron);
    tailClamp.position.set(0, L.rRail + 0.001 * S, -L.halfL + 0.044 * S);
    shoeGroup.add(tailClamp);
    tailClampGeo.dispose();

    for (const [rIdx, rz] of [[-1, -L.halfL + 0.026 * S], [1, -L.halfL + 0.062 * S]]) {
      const rv = makeMesh(`snowshoe_tail_rivet_${tag}_${rIdx > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(0, L.rRail * 2.25, rz);
      shoeGroup.add(rv);
    }

    for (const [zIdx, barZ] of [[1, L.toeBarZ], [2, L.heelBarZ]]) {
      const hw = evalFrameHalfW(barZ);
      for (const sx of [-1, 1]) {
        const lashGeo = makeRoundedBox(0.024 * S, L.rRail * 2.25, 0.036 * S, 0.006 * S, 1, 2.2);
        const lash = makeMesh(`snowshoe_lash_${tag}_${zIdx}_${sx > 0 ? 'l' : 'r'}`, lashGeo, matRawhide);
        lash.position.set(sx * hw, L.rRail + 0.001 * S, barZ);
        shoeGroup.add(lash);
        lashGeo.dispose();

        const rv = makeMesh(`snowshoe_bar_rivet_${tag}_${zIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rv.position.set(sx * (hw - 0.012 * S), L.rRail + L.barH * 0.55, barZ);
        shoeGroup.add(rv);
      }
    }

    const addWeaveSection = (secName, zStart, zEnd, crossCount, diagCount, yBase, hasToeHole) => {
      for (let i = 1; i <= crossCount; i++) {
        const t = i / (crossCount + 1);
        const z = zStart + (zEnd - zStart) * t;
        const hw = evalFrameHalfW(z);
        if (hw < 0.022 * S) continue;
        const y = evalRailY(z) + yBase;
        if (hasToeHole && z > L.toeBarZ - 0.095 * S && z < L.toeBarZ - 0.015 * S) {
          const holeHalfW = 0.048 * S;
          for (const sx of [-1, 1]) {
            if (hw > holeHalfW + 0.012 * S) {
              const pA = [sx * holeHalfW, y, z];
              const pB = [sx * (hw + 0.006 * S), y, z];
              const cGeo = makeTaperedTube([pA, pB], L.rCord, { tubularSeg: 4, radialSeg: 6, capEnds: true });
              shoeGroup.add(makeMesh(`weave_${tag}_${secName}_h${i}_${sx > 0 ? 'l' : 'r'}`, cGeo, matRawhide));
              cGeo.dispose();
            }
          }
          continue;
        }
        const cGeo = makeTaperedTube([[-hw - 0.005 * S, y, z], [0, y - 0.002 * S, z], [hw + 0.005 * S, y, z]], L.rCord, {
          tubularSeg: 8, radialSeg: 6, capEnds: true
        });
        shoeGroup.add(makeMesh(`weave_${tag}_${secName}_c${i}`, cGeo, matRawhide));
        cGeo.dispose();
      }

      for (let d = 0; d < diagCount; d++) {
        const frac = (d + 0.5) / diagCount;
        const zA = zStart + (zEnd - zStart) * Math.max(0.04, frac - 0.22);
        const zB = zStart + (zEnd - zStart) * Math.min(0.96, frac + 0.22);
        const hwA = evalFrameHalfW(zA);
        const hwB = evalFrameHalfW(zB);
        if (hwA < 0.02 * S || hwB < 0.02 * S) continue;
        const yA = evalRailY(zA) + yBase + 0.004 * S;
        const yB = evalRailY(zB) + yBase + 0.004 * S;
        const yMid = (yA + yB) * 0.5 - 0.002 * S;
        const zMid = (zA + zB) * 0.5;
        for (const sx of [-1, 1]) {
          const dGeo = makeTaperedTube([
            [-sx * hwA * 0.96, yA, zA],
            [0, yMid, zMid],
            [sx * hwB * 0.96, yB, zB]
          ], L.rCord * 0.92, { tubularSeg: 8, radialSeg: 6, capEnds: true });
          shoeGroup.add(makeMesh(`weave_${tag}_${secName}_d${d}_${sx > 0 ? 'p' : 'n'}`, dGeo, matRawhide));
          dGeo.dispose();
        }
      }
    };

    addWeaveSection('toe', L.toeBarZ + 0.022 * S, L.halfL - 0.055 * S, 4, 3, -0.001 * S, false);
    addWeaveSection('mid', L.heelBarZ + 0.022 * S, L.toeBarZ - 0.022 * S, 5, 4, 0.001 * S, true);
    addWeaveSection('tail', -L.halfL + 0.095 * S, L.heelBarZ - 0.022 * S, 4, 3, -0.001 * S, false);

    const hingeRodGeo = makeTaperedTube(
      [[-0.068 * S, 0, 0], [0.068 * S, 0, 0]],
      0.0075 * S,
      { tubularSeg: 6, radialSeg: 8, capEnds: true }
    );
    const hingeRod = makeMesh(`snowshoe_hinge_rod_${tag}`, hingeRodGeo, matIron);
    hingeRod.position.set(0, L.rRail + L.barH * 0.58, L.toeBarZ - 0.018 * S);
    shoeGroup.add(hingeRod);
    hingeRodGeo.dispose();

    const bindingPivot = markNamedPart(mountPivotAtLocal(
      `binding_${tag}_pivot`,
      shoeGroup,
      [0, L.rRail + L.barH * 0.58, L.toeBarZ - 0.018 * S],
      {
        role: 'binding_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 0] },
        defaultOpenRatio: openAmount
      }
    ));
    const liftRad = openAmount * 0.74;
    const bindingOffset = makeOffsetGroup(bindingPivot, `binding_${tag}_offset`, { rot: [-liftRad, 0, 0] });
    bindingOffsets[tag] = bindingOffset;

    const footplateLen = 0.21 * S;
    const footplateW = 0.105 * S;
    const footplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(footplateW, 0.014 * S, footplateLen, 0.004 * S, 2, 2.3));
    const footplate = markNamedPart(makeMesh(`binding_footplate_${tag}`, footplateGeo, matLeather));
    footplate.position.set(0, 0.007 * S, -footplateLen * 0.48);
    bindingOffset.add(footplate);
    footplateGeo.dispose();

    const cleat = makeMesh(`binding_crampon_${tag}`, cleatGeo, matIron);
    cleat.position.set(0, -0.001 * S, -0.042 * S);
    bindingOffset.add(cleat);

    const toeCapGeo = makeCurvedPatch(0.112 * S, 0.088 * S, 0.012 * S, 0.036 * S, 0.014 * S, { segX: 10, segY: 8, oval: 0.45 });
    const toeCap = makeMesh(`binding_toecap_${tag}`, toeCapGeo, matLeather);
    toeCap.rotation.x = -Math.PI * 0.44;
    toeCap.position.set(0, 0.038 * S, -0.046 * S);
    bindingOffset.add(toeCap);
    toeCapGeo.dispose();

    for (const [sIdx, sz, archH] of [[1, -0.068 * S, 0.056 * S], [2, -0.128 * S, 0.062 * S]]) {
      const strapPts = [
        [-footplateW * 0.48, 0.008 * S, sz],
        [-footplateW * 0.42, archH * 0.85, sz],
        [0, archH, sz],
        [footplateW * 0.42, archH * 0.85, sz],
        [footplateW * 0.48, 0.008 * S, sz]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.0085 * S, {
        profile: 'strap', aspect: 0.42, tubularSeg: 14, radialSeg: 8, capEnds: true, normalHint: [0, 0, 1]
      });
      bindingOffset.add(makeMesh(`binding_strap_${tag}_${sIdx}`, strapGeo, matLeather));
      strapGeo.dispose();

      const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.003 * S, 1, 2.8));
      const buckle = makeMesh(`binding_buckle_${tag}_${sIdx}`, buckleGeo, matBrass);
      buckle.position.set((tag === 'l' ? -1 : 1) * (footplateW * 0.44), archH * 0.62, sz);
      bindingOffset.add(buckle);
      buckleGeo.dispose();
    }

    const heelLoopPts = [
      [-footplateW * 0.46, 0.014 * S, -0.145 * S],
      [-footplateW * 0.44, 0.044 * S, -0.215 * S],
      [0, 0.052 * S, -0.242 * S],
      [footplateW * 0.44, 0.044 * S, -0.215 * S],
      [footplateW * 0.46, 0.014 * S, -0.145 * S]
    ];
    const heelLoopGeo = makeTaperedTube(heelLoopPts, 0.0082 * S, {
      profile: 'strap', aspect: 0.45, tubularSeg: 16, radialSeg: 8, capEnds: true, normalHint: [0, 1, 0]
    });
    bindingOffset.add(makeMesh(`binding_heel_strap_${tag}`, heelLoopGeo, matLeather));
    heelLoopGeo.dispose();

    const heelBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.8));
    const heelBuckle = makeMesh(`binding_heel_buckle_${tag}`, heelBuckleGeo, matBrass);
    heelBuckle.position.set(0, 0.052 * S, -0.246 * S);
    bindingOffset.add(heelBuckle);
    heelBuckleGeo.dispose();
  }

  frameGeo.dispose();
  rivetGeo.dispose();
  cleatGeo.dispose();

  mountSurfaceDecal('snowshoe_maker_stamp', toeBarMeshes.l, matMakerDecal, [0.068 * S, 0.022 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  if (L.hasExpeditionGear) {
    const gearGroup = markNamedPart(makeGroup('expedition_gear_group'));
    animGroup.add(gearGroup);

    const carryStrapPts = [
      [-L.shoeSepX + evalFrameHalfW(L.toeBarZ) * 0.92, L.rRail * 2.1, L.toeBarZ + L.staggerZ * 0.5],
      [-0.06 * S, L.rRail * 2.8, L.toeBarZ + 0.04 * S],
      [0.0, L.rRail * 2.4, L.toeBarZ + 0.02 * S],
      [0.06 * S, L.rRail * 2.7, L.toeBarZ - 0.01 * S],
      [L.shoeSepX - evalFrameHalfW(L.toeBarZ) * 0.92, L.rRail * 2.1, L.toeBarZ - L.staggerZ * 0.5]
    ];
    const carryStrapGeo = makeTaperedTube(carryStrapPts, 0.009 * S, {
      profile: 'strap', aspect: 0.45, tubularSeg: 16, radialSeg: 8, capEnds: true, normalHint: [0, 1, 0]
    });
    gearGroup.add(makeMesh('carry_tether_strap', carryStrapGeo, matLeather));
    carryStrapGeo.dispose();

    const rLantern = 0.036 * S;
    const lanternGroup = markNamedPart(makeGroup('trail_beacon_lantern'));
    lanternGroup.position.set(0, 0, L.toeBarZ + 0.095 * S);
    lanternGroup.rotation.y = (rand() - 0.5) * 0.14;
    gearGroup.add(lanternGroup);

    const baseLathe = makeLatheProfile([
      [0, 0], [rLantern * 1.12, 0], [rLantern * 1.15, 0.016 * S],
      [rLantern * 0.94, 0.024 * S], [0, 0.024 * S]
    ], 14);
    lanternGroup.add(makeMesh('lantern_base', baseLathe, matBrass));
    baseLathe.dispose();

    const glassGeo = makeLatheProfile([
      [rLantern * 0.86, 0.022 * S], [rLantern * 0.96, 0.056 * S], [rLantern * 0.84, 0.090 * S]
    ], 14);
    lanternGroup.add(makeMesh('lantern_glass', glassGeo, matGlass, false));
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const coreMesh = makeMesh('lantern_flame_core', coreGeo, matGlow, false);
    coreMesh.position.set(0, 0.056 * S, 0);
    lanternGroup.add(coreMesh);
    coreGeo.dispose();

    const capLathe = makeLatheProfile([
      [0, 0.088 * S], [rLantern * 1.08, 0.088 * S], [rLantern * 0.92, 0.106 * S],
      [rLantern * 0.42, 0.122 * S], [0, 0.126 * S]
    ], 14);
    lanternGroup.add(makeMesh('lantern_cap', capLathe, matBrass));
    capLathe.dispose();

    const bailGeo = new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 8, 12);
    const bail = makeMesh('lantern_bail', bailGeo, matIron);
    bail.position.set(0, 0.136 * S, 0);
    lanternGroup.add(bail);
    bailGeo.dispose();

    for (let p = 0; p < 3; p++) {
      const ang = (p / 3) * Math.PI * 2 + 0.3;
      const gx = Math.cos(ang) * rLantern * 0.98;
      const gz = Math.sin(ang) * rLantern * 0.98;
      const cageGeo = makeTaperedTube([[gx, 0.020 * S, gz], [gx, 0.092 * S, gz]], 0.0032 * S, {
        tubularSeg: 4, radialSeg: 6, capEnds: true
      });
      lanternGroup.add(makeMesh(`lantern_cage_${p + 1}`, cageGeo, matIron));
      cageGeo.dispose();
    }

    const poleGroup = markNamedPart(makeGroup('trekking_pole_assembly'));
    poleGroup.position.set(L.poleX, 0, -0.02 * S);
    gearGroup.add(poleGroup);

    const basketR = 0.058 * S;
    const poleY = basketR;
    const shaftPts = [
      [0, poleY, -L.poleLen * 0.48],
      [0, poleY, L.poleLen * 0.48]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [L.rPole * 0.78, L.rPole], {
      tubularSeg: 10, radialSeg: 10, capEnds: true
    });
    poleGroup.add(makeMesh('trekking_pole_shaft', shaftGeo, matDarkWood));
    shaftGeo.dispose();

    const gripGeo = makeTaperedTube(
      [[0, poleY, L.poleLen * 0.34], [0, poleY, L.poleLen * 0.50]],
      [L.rPole * 1.48, L.rPole * 1.62],
      { tubularSeg: 8, radialSeg: 10, capEnds: true }
    );
    poleGroup.add(makeMesh('trekking_pole_grip', gripGeo, matLeather));
    gripGeo.dispose();

    const pommelGeo = new THREE.SphereGeometry(L.rPole * 1.68, 10, 8);
    const pommel = makeMesh('trekking_pole_pommel', pommelGeo, matBrass);
    pommel.position.set(0, poleY, L.poleLen * 0.505);
    poleGroup.add(pommel);
    pommelGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0], [L.rPole * 0.88, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const tipMesh = makeMesh('trekking_pole_tip', tipGeo, matIron);
    tipMesh.rotation.x = Math.PI * 0.5;
    tipMesh.position.set(0, poleY, -L.poleLen * 0.53);
    poleGroup.add(tipMesh);
    tipGeo.dispose();

    const basketRingGeo = new THREE.TorusGeometry(basketR, 0.008 * S, 8, 18);
    const basketRing = makeMesh('trekking_pole_basket_ring', basketRingGeo, matWood);
    basketRing.position.set(0, poleY, -L.poleLen * 0.40);
    poleGroup.add(basketRing);
    basketRingGeo.dispose();

    for (let sp = 0; sp < 4; sp++) {
      const ang = (sp / 4) * Math.PI;
      const sx = Math.cos(ang) * basketR;
      const sy = Math.sin(ang) * basketR;
      const spokeGeo = makeTaperedTube(
        [[-sx, poleY - sy, -L.poleLen * 0.40], [sx, poleY + sy, -L.poleLen * 0.40]],
        0.0042 * S,
        { tubularSeg: 4, radialSeg: 6, capEnds: true }
      );
      poleGroup.add(makeMesh(`trekking_pole_spoke_${sp + 1}`, spokeGeo, matRawhide));
      spokeGeo.dispose();
    }
  }

  addSocket('top_stack', bindingOffsets.l, [0, 0.055 * S, -0.095 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', bindingOffsets.r, [0, 0.055 * S, -0.095 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, 0.14 * S, L.toeBarZ + 0.095 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wooden_snowshoes',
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