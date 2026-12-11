// Asset: charcoal_sticks_box | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan hinged wooden charcoal box with analytically stacked willow & compressed sticks,
// paper blending stump, kneaded eraser, brass extender, and vintage studio lid decals.

export const meta = {
  id: 'charcoal_sticks_box',
  name: 'Charcoal Sticks Box',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.38,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'crafting_supply', 'customizable_colorway'],
  sceneTags: ['charcoal', 'art', 'studio', 'drawing', 'craft', 'wood', 'box', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside box cavity for extra art tools or glowing studio pickups',
    slot_1: 'Primary charcoal stick bed anchor inside the wooden box',
    top_stack: 'Top center of the hinged lid for stacking sketchbooks or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_walnut',
      options: ['atelier_walnut', 'beech_studio', 'ebony_academy']
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    stickLayers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasArtistTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Walnut Charcoal Box',
      values: {
        colorway: 'atelier_walnut',
        boxWidth: 0.46,
        stickLayers: 2,
        hasArtistTools: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Closed Pocket Sketch Box',
      values: {
        colorway: 'beech_studio',
        boxWidth: 0.36,
        stickLayers: 1,
        hasArtistTools: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Master Academy Chest',
      values: {
        colorway: 'ebony_academy',
        boxWidth: 0.58,
        stickLayers: 2,
        hasArtistTools: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Late-Night Studio Set',
      values: {
        colorway: 'ebony_academy',
        boxWidth: 0.48,
        stickLayers: 2,
        hasArtistTools: true,
        openAmount: 0.55,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Single-Tier Beech Box',
      values: {
        colorway: 'beech_studio',
        boxWidth: 0.52,
        stickLayers: 1,
        hasArtistTools: true,
        openAmount: 0.9,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_sketch_easel',
    'ceramic_brush_jar',
    'artist_paint_palette',
    'linen_sketchbook_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_walnut', 'beech_studio', 'ebony_academy'], 'atelier_walnut');
  const boxWidth = clamp(options.boxWidth, 0.36, 0.58, 0.46);
  const stickLayers = clampInt(options.stickLayers, 1, 2, 2);
  const hasArtistTools = options.hasArtistTools !== undefined ? Boolean(options.hasArtistTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, boxWidth, stickLayers, hasArtistTools, openAmount, nightMode, scale: scaleVal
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
    atelier_walnut: {
      wood: '#855331',
      trim: '#5E381E',
      felt: '#2F4A3E',
      brass: '#D4A24C',
      sleeve: '#EFE4CE',
      sleeveStripe: '#B84237',
      seal: '#FF9E2C',
      labelBg: '#F4E9D2',
      labelInk: '#2D2016'
    },
    beech_studio: {
      wood: '#C29563',
      trim: '#8C6239',
      felt: '#4A3138',
      brass: '#C99642',
      sleeve: '#F5EFE2',
      sleeveStripe: '#2F6FD6',
      seal: '#FF9E2C',
      labelBg: '#FAF3E3',
      labelInk: '#36271A'
    },
    ebony_academy: {
      wood: '#3A3638',
      trim: '#262326',
      felt: '#27354A',
      brass: '#E0B25A',
      sleeve: '#E8DEC8',
      sleeveStripe: '#C93B4B',
      seal: '#00E5FF',
      labelBg: '#EDE3CD',
      labelInk: '#1F1B1D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_walnut;

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = baseW * 0.66;
  const baseH = 0.084 * S;
  const footH = 0.014 * S;
  const wallT = 0.018 * S;
  const bevel = 0.0065 * S;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const linerH = 0.006 * S;
  const trayTopY = cavityFloorY + linerH;
  const lidH = 0.032 * S;
  const lidW = baseW + 0.004 * S;
  const lidD = baseD + 0.004 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const divX = hasArtistTools ? innerW * 0.21 : innerW * 0.5;
  const divThick = 0.009 * S;
  const stickMinX = -innerW * 0.5 + 0.008 * S;
  const stickMaxX = hasArtistTools ? divX - divThick * 0.5 - 0.008 * S : innerW * 0.5 - 0.008 * S;
  const stickCenterX = (stickMinX + stickMaxX) * 0.5;
  const stickLen = Math.max(0.14 * S, stickMaxX - stickMinX - 0.006 * S);
  const toolMinX = divX + divThick * 0.5 + 0.008 * S;
  const toolMaxX = innerW * 0.5 - 0.008 * S;
  const toolCenterX = (toolMinX + toolMaxX) * 0.5;
  const toolBayW = Math.max(0.04 * S, toolMaxX - toolMinX);
  const rStick = 0.0092 * S;
  const stickPitchZ = rStick * 2.28;
  const row1Count = Math.max(5, Math.min(8, Math.floor((innerD - 0.022 * S) / stickPitchZ)));
  const rHinge = 0.0075 * S;
  const rRivet = 0.0048 * S;
  const rStump = 0.0088 * S;
  const rExtender = 0.0076 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT, bevel, cavityDepth, cavityFloorY,
    innerW, innerD, linerH, trayTopY, lidH, lidW, lidD, lidHingeY, lidHingeZ,
    divX, divThick, stickMinX, stickMaxX, stickCenterX, stickLen,
    toolMinX, toolMaxX, toolCenterX, toolBayW, rStick, stickPitchZ, row1Count,
    rHinge, rRivet, rStump, rExtender
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matTrimWood = makeMat('mat_box_trim_wood', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matFelt = makeMat('mat_box_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matCharcoalComp = makeMat('mat_charcoal_compressed', 'stone_mineral', {
    color: '#202328', roughness: 0.91, metalness: 0.01, microTexture: true, microKind: 'stone'
  });
  const matCharcoalWillow = makeMat('mat_charcoal_willow', 'stone_mineral', {
    color: '#2A2827', roughness: 0.89, metalness: 0.01, microTexture: true, microKind: 'bark'
  });
  const matSleeve = makeMat('mat_paper_sleeve', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.80, metalness: 0.01
  });
  const matSleeveStripe = makeMat('mat_sleeve_stripe', 'cloth_accent', {
    color: pal.sleeveStripe, roughness: 0.74, metalness: 0.02
  });
  const matEraser = makeMat('mat_kneaded_eraser', 'organic_skin', {
    color: '#8C9099', roughness: 0.78, metalness: 0.01, microTexture: true, microKind: 'rubber'
  });
  const matSeal = makeMat('mat_clasp_seal', 'emissive_core', {
    color: pal.seal, roughness: 0.14, metalness: 0.16,
    emissive: pal.seal, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.seal, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.seal, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_walnut;
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_trim_wood) matByName.mat_box_trim_wood.color.set(p.trim);
    if (matByName.mat_box_felt) matByName.mat_box_felt.color.set(p.felt);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_paper_sleeve) matByName.mat_paper_sleeve.color.set(p.sleeve);
    if (matByName.mat_sleeve_stripe) matByName.mat_sleeve_stripe.color.set(p.sleeveStripe);
    if (matByName.mat_clasp_seal) {
      matByName.mat_clasp_seal.color.set(p.seal);
      setDayEmissive(matByName.mat_clasp_seal, p.seal, 0.16);
      setNightEmissive(matByName.mat_clasp_seal, p.seal, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, L.bevel, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('charcoal_box_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW - 0.004 * S, L.linerH, L.innerD - 0.004 * S, 0.002 * S, 1, smoothVal);
  const linerMesh = markNamedPart(makeMesh('charcoal_tray_liner', linerGeo, matFelt));
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH, 0.044 * S, 0.005 * S, 1, 2.5));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.baseH * 0.84, 0.026 * S, 0.005 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, lodSeg(8, 6), lodSeg(6, 5));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrimWood);
      foot.position.set(sx * (L.baseW * 0.5 - 0.026 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.026 * S));
      animGroup.add(foot);

      const cap = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(cap);

      const rivet = makeMesh(`box_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.footH + L.baseH * 0.72, sz * (L.baseD * 0.5 + 0.007 * S));
      animGroup.add(rivet);
    }

    const handleGeo = makeTaperedTube(
      [
        [0, 0, -0.036 * S],
        [0.011 * S, -0.004 * S, -0.026 * S],
        [0.013 * S, -0.006 * S, 0],
        [0.011 * S, -0.004 * S, 0.026 * S],
        [0, 0, 0.036 * S]
      ],
      0.0052 * S,
      lodSeg(10, 8),
      lodSeg(8, 6)
    );
    const handle = makeMesh(`box_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
    handle.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.52, 0);
    if (sx < 0) handle.rotation.y = Math.PI;
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footGeo.dispose();
  cornerCapGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.020 * S], [0.032 * S, 0.020 * S], [0.026 * S, -0.022 * S], [0, -0.032 * S], [-0.026 * S, -0.022 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('box_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const sealGem = markNamedPart(makeMesh('box_clasp_seal', sealGeo, matSeal, false));
  sealGem.position.set(0, L.lidHingeY - 0.024 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(sealGem);
  sealGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.048 * S, lodSeg(10, 8));
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const baseLeaf = makeMesh(`hinge_base_leaf_${hIdx}`, hingeLeafGeo, matBrass);
    baseLeaf.position.set(hx, L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(baseLeaf);

    const barrel = makeMesh(`hinge_barrel_${hIdx}`, hingeBarrelGeo, matBrass);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.003 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const compStickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stickLen, L.rStick * 1.82, L.rStick * 1.82, 0.0022 * S, 1, 2.2));
  const sleeveGeo = makeRoundedBox(L.stickLen * 0.52, L.rStick * 1.98, L.rStick * 1.98, 0.0024 * S, 1, 2.2);
  const stripeGeo = makeRoundedBox(L.stickLen * 0.10, L.rStick * 2.04, L.rStick * 2.04, 0.0020 * S, 1, 2.2);

  const row1SpanZ = (L.row1Count - 1) * L.stickPitchZ;
  const row1StartZ = -row1SpanZ * 0.5;
  const yRow1 = L.trayTopY + L.rStick;
  const compCount = Math.min(3, Math.floor(L.row1Count * 0.5));

  for (let i = 0; i < L.row1Count; i++) {
    const zPos = row1StartZ + i * L.stickPitchZ;
    const isCompressed = i >= L.row1Count - compCount;
    const microYaw = (rand() - 0.5) * 0.025;
    if (isCompressed) {
      const stick = makeMesh(`charcoal_comp_stick_${i + 1}`, compStickGeo, matCharcoalComp);
      stick.position.set(L.stickCenterX, yRow1, zPos);
      stick.rotation.y = microYaw;
      animGroup.add(stick);

      const sleeve = makeMesh(`charcoal_sleeve_${i + 1}`, sleeveGeo, matSleeve);
      sleeve.position.set(L.stickCenterX - L.stickLen * 0.06, yRow1, zPos);
      sleeve.rotation.y = microYaw;
      animGroup.add(sleeve);

      const stripe = makeMesh(`charcoal_sleeve_stripe_${i + 1}`, stripeGeo, matSleeveStripe);
      stripe.position.set(L.stickCenterX + L.stickLen * 0.12, yRow1, zPos);
      stripe.rotation.y = microYaw;
      animGroup.add(stripe);
    } else {
      const bendY = (rand() - 0.5) * 0.003 * S;
      const bendZ = (rand() - 0.5) * 0.003 * S;
      const halfLen = L.stickLen * 0.48;
      const wGeo = makeTaperedTube(
        [
          [-halfLen, 0, 0],
          [-halfLen * 0.35, bendY, bendZ],
          [halfLen * 0.35, -bendY * 0.7, bendZ * 0.6],
          [halfLen, 0, 0]
        ],
        [L.rStick * 0.82, L.rStick * 0.94, L.rStick * 0.88, L.rStick * 0.76],
        lodSeg(8, 6),
        lodSeg(8, 6)
      );
      const willow = makeMesh(`charcoal_willow_r1_${i + 1}`, wGeo, matCharcoalWillow);
      willow.position.set(L.stickCenterX, yRow1, zPos);
      willow.rotation.y = microYaw;
      animGroup.add(willow);
      wGeo.dispose();
    }
  }
  compStickGeo.dispose();
  sleeveGeo.dispose();
  stripeGeo.dispose();

  if (stickLayers >= 2) {
    const yRow2 = L.trayTopY + L.rStick + L.rStick * Math.sqrt(3);
    const willowCountR1 = L.row1Count - compCount;
    const row2Count = Math.max(2, willowCountR1 - 1);
    for (let j = 0; j < row2Count; j++) {
      const zPos = row1StartZ + (j + 0.5) * L.stickPitchZ;
      const halfLen = L.stickLen * 0.45;
      const bendY = (rand() - 0.5) * 0.0025 * S;
      const w2Geo = makeTaperedTube(
        [
          [-halfLen, 0, 0],
          [-halfLen * 0.3, bendY, 0],
          [halfLen * 0.3, -bendY, 0],
          [halfLen, 0, 0]
        ],
        [L.rStick * 0.78, L.rStick * 0.88, L.rStick * 0.84, L.rStick * 0.74],
        lodSeg(8, 6),
        lodSeg(8, 6)
      );
      const willow2 = makeMesh(`charcoal_willow_r2_${j + 1}`, w2Geo, matCharcoalWillow);
      willow2.position.set(L.stickCenterX + (rand() - 0.5) * 0.006 * S, yRow2, zPos);
      willow2.rotation.y = (rand() - 0.5) * 0.03;
      animGroup.add(willow2);
      w2Geo.dispose();
    }

    const zBandMin = row1StartZ - L.rStick * 1.1;
    const zBandMax = row1StartZ + (willowCountR1 - 1) * L.stickPitchZ + L.rStick * 1.1;
    const yBandBot = L.trayTopY + 0.002 * S;
    const yBandTop = yRow2 + L.rStick * 1.1;
    const strapPts = [
      [0, yBandBot, zBandMin],
      [0, yBandBot, zBandMax],
      [0, yBandTop, zBandMax - L.rStick * 0.5],
      [0, yBandTop, zBandMin + L.rStick * 0.5]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0032 * S, lodSeg(14, 10), lodSeg(6, 5), {
      closed: true, profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0]
    });
    const bundleStrap = markNamedPart(makeMesh('charcoal_bundle_strap', strapGeo, matSleeveStripe));
    bundleStrap.position.set(L.stickCenterX, 0, 0);
    animGroup.add(bundleStrap);
    strapGeo.dispose();
  }

  if (hasArtistTools) {
    const divGeo = makeRoundedBox(L.divThick, L.cavityDepth * 0.86, L.innerD - 0.004 * S, 0.002 * S, 1, 2.3);
    const divider = markNamedPart(makeMesh('box_tool_divider', divGeo, matTrimWood));
    divider.position.set(L.divX, L.cavityFloorY + L.cavityDepth * 0.43, 0);
    animGroup.add(divider);
    divGeo.dispose();

    const subDivGeo = makeRoundedBox(L.toolBayW + 0.012 * S, L.cavityDepth * 0.72, L.divThick * 0.85, 0.002 * S, 1, 2.3);
    const subDiv = makeMesh('box_tool_subdivider', subDivGeo, matTrimWood);
    subDiv.position.set(L.toolCenterX, L.cavityFloorY + L.cavityDepth * 0.36, L.innerD * 0.14);
    animGroup.add(subDiv);
    subDivGeo.dispose();

    const eraserGeo = makeSmoothBlob(Math.min(L.toolBayW * 0.34, 0.028 * S), {
      wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.11, freq: 2.8,
      scaleX: 1.05, scaleY: 0.62, scaleZ: 0.92, seed: 19
    });
    const eraser = markNamedPart(makeMesh('kneaded_charcoal_eraser', eraserGeo, matEraser));
    eraser.position.set(L.toolCenterX, L.trayTopY + 0.014 * S, L.innerD * 0.31);
    eraser.rotation.y = 0.28;
    animGroup.add(eraser);
    eraserGeo.dispose();

    const stumpLen = Math.min(L.innerD * 0.52, 0.115 * S);
    const stumpGeo = makeLatheProfile([
      [0, -stumpLen * 0.5],
      [L.rStump * 0.22, -stumpLen * 0.44],
      [L.rStump, -stumpLen * 0.24],
      [L.rStump, stumpLen * 0.22],
      [L.rStump * 0.20, stumpLen * 0.44],
      [0, stumpLen * 0.5]
    ], lodSeg(12, 8));
    stumpGeo.rotateX(Math.PI * 0.5);
    const stump = markNamedPart(makeMesh('paper_blending_stump', stumpGeo, matSleeve));
    stump.position.set(L.toolCenterX - L.toolBayW * 0.22, L.trayTopY + L.rStump, -L.innerD * 0.18);
    stump.rotation.y = 0.08;
    animGroup.add(stump);
    stumpGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0],
      [L.rStump * 0.62, -stumpLen * 0.14],
      [0, -stumpLen * 0.15]
    ], lodSeg(10, 6));
    tipGeo.rotateX(Math.PI * 0.5);
    const stumpTip = makeMesh('blending_stump_tip', tipGeo, matCharcoalComp);
    stumpTip.position.set(L.toolCenterX - L.toolBayW * 0.22 + Math.sin(0.08) * stumpLen * 0.505, L.trayTopY + L.rStump, -L.innerD * 0.18 + Math.cos(0.08) * stumpLen * 0.505);
    stumpTip.rotation.y = 0.08;
    animGroup.add(stumpTip);
    tipGeo.dispose();

    const extLen = Math.min(L.innerD * 0.48, 0.105 * S);
    const extGeo = makeLatheProfile([
      [0, -extLen * 0.5],
      [L.rExtender * 0.9, -extLen * 0.48],
      [L.rExtender, -extLen * 0.42],
      [L.rExtender, extLen * 0.44],
      [L.rExtender * 1.14, extLen * 0.48],
      [0, extLen * 0.5]
    ], lodSeg(12, 8));
    extGeo.rotateX(Math.PI * 0.5);
    const extender = markNamedPart(makeMesh('brass_charcoal_extender', extGeo, matBrass));
    extender.position.set(L.toolCenterX + L.toolBayW * 0.22, L.trayTopY + L.rExtender * 1.05, -L.innerD * 0.18);
    extender.rotation.y = -0.06;
    animGroup.add(extender);
    extGeo.dispose();

    const nubGeo = makeRoundedBox(L.rExtender * 1.25, L.rExtender * 1.25, 0.022 * S, 0.002 * S, 1, 2.2);
    const nub = makeMesh('extender_charcoal_nub', nubGeo, matCharcoalComp);
    nub.position.set(L.toolCenterX + L.toolBayW * 0.22 - Math.sin(0.06) * (extLen * 0.5 + 0.008 * S), L.trayTopY + L.rExtender * 1.05, -L.innerD * 0.18 + Math.cos(0.06) * (extLen * 0.5 + 0.008 * S));
    nub.rotation.y = -0.06;
    animGroup.add(nub);
    nubGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.wallT * 0.92, L.lidH * 0.54, L.bevel * 0.85, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('charcoal_box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidInlayGeo = makeRoundedBox(L.lidW * 0.82, 0.007 * S, L.lidD * 0.74, 0.003 * S, 1, smoothVal);
  const lidInlay = markNamedPart(makeMesh('lid_top_inlay', lidInlayGeo, matTrimWood));
  lidInlay.position.set(0, L.lidH + 0.0035 * S, L.baseD * 0.5);
  lidOffset.add(lidInlay);
  lidInlayGeo.dispose();

  const lidInnerPadGeo = makeRoundedBox(L.innerW * 0.88, 0.004 * S, L.innerD * 0.84, 0.002 * S, 1, smoothVal);
  const lidInnerPad = makeMesh('lid_inner_felt_pad', lidInnerPadGeo, matFelt);
  lidInnerPad.position.set(0, L.lidH * 0.46 - 0.002 * S, L.baseD * 0.5);
  lidOffset.add(lidInnerPad);
  lidInnerPadGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.lidH * 0.86, 0.026 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lCap = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lCap.position.set(sx * (L.lidW * 0.5 - 0.006 * S), L.lidH * 0.52, L.baseD * 0.5 + sz * (L.lidD * 0.5 - 0.006 * S));
      lidOffset.add(lCap);
    }
  }
  lidCornerGeo.dispose();

  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const lidLeaf = makeMesh(`hinge_lid_leaf_${hIdx}`, hingeLeafGeo, matBrass);
    lidLeaf.position.set(hx, L.lidH * 0.48, -0.003 * S);
    lidOffset.add(lidLeaf);
  }
  hingeLeafGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, 0.011 * S, 0.003 * S, 1, 2.6));
  const hasp = markNamedPart(makeMesh('lid_front_hasp', haspGeo, matBrass));
  hasp.position.set(0, 0.002 * S, L.baseD + 0.006 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const haspRivet = makeMesh('lid_hasp_rivet', rivetGeo, matBrass);
  haspRivet.position.set(0, 0.008 * S, L.baseD + 0.012 * S);
  lidOffset.add(haspRivet);
  rivetGeo.dispose();

  const matTopLabel = makeCanvasDecal('mat_charcoal_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('ATELIER CHARCOAL', w * 0.5, h * 0.34, w - 88);

    ctx2d.fillStyle = pal.sleeveStripe;
    ctx2d.fillRect(w * 0.24, h * 0.50, w * 0.52, 5);

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('WILLOW & COMPRESSED STICKS', w * 0.5, h * 0.66, w - 92);

    ctx2d.font = 'italic 20px Georgia, serif';
    ctx2d.fillText('EXTRA SOFT · FINE ART GRADE', w * 0.5, h * 0.80, w - 96);
  }, { width: 512, height: 256, roughness: 0.64, metalness: 0.05 });

  mountSurfaceDecal('lid_top_label_decal', lidInlay, matTopLabel, [L.lidW * 0.68, L.lidD * 0.54], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const matInnerStamp = makeCanvasDecal('mat_charcoal_inner_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = pal.brass;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('NO. 12 STUDIO SET', w * 0.5, h * 0.42, w - 84);
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('SOFT · MEDIUM · VINE', w * 0.5, h * 0.66, w - 84);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.28, alphaTest: 0.15 });

  mountSurfaceDecal('lid_inner_stamp_decal', lidInnerPad, matInnerStamp, [L.innerW * 0.62, L.innerD * 0.46], {
    face: '-y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.stickCenterX, L.trayTopY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.007 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_charcoal_box_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_charcoal_box_lid',
    type: 'box',
    parentNode: lidOffset,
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