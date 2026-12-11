// Asset: wooden_trencher_plate | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Medieval carved wooden trencher plate with corner salt cellar, forged handles, and optional tavern feast.

export const meta = {
  id: 'wooden_trencher_plate',
  name: 'Wooden Trencher Plate',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'placeable_tabletop', 'culinary_platter', 'customizable_colorway'],
  sceneTags: ['food', 'plate', 'trencher', 'medieval', 'tavern', 'wooden', 'culinary', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup grip point for carrying or equipping the wooden trencher plate',
    top_stack: 'Recessed trencher well center for placing meals, mugs, or small tabletop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hearth_oak',
      options: ['hearth_oak', 'walnut_banquet', 'nordic_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    hasTavernFeast: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerHandles: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hearth Oak Feast Trencher',
      values: { colorway: 'hearth_oak', accentColor: '', plateWidth: 0.48, hasTavernFeast: true, hasCornerHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ash Board',
      values: { colorway: 'nordic_ash', accentColor: '', plateWidth: 0.36, hasTavernFeast: false, hasCornerHandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Walnut Banquet Platter',
      values: { colorway: 'walnut_banquet', accentColor: '', plateWidth: 0.62, hasTavernFeast: true, hasCornerHandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hearthlight Tavern Serving',
      values: { colorway: 'hearth_oak', accentColor: '#FF9E2C', plateWidth: 0.50, hasTavernFeast: true, hasCornerHandles: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Ironbound Empty Platter',
      values: { colorway: 'walnut_banquet', accentColor: '#C93B4B', plateWidth: 0.54, hasTavernFeast: false, hasCornerHandles: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'medieval_oak_tankard',
    'artisan_bread_loaf',
    'spiced_stew_bowl',
    'forged_table_cutlery'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hearth_oak', 'walnut_banquet', 'nordic_ash'], 'hearth_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 0.36, 0.62, 0.48);
  const hasTavernFeast = options.hasTavernFeast !== undefined ? Boolean(options.hasTavernFeast) : true;
  const hasCornerHandles = options.hasCornerHandles !== undefined ? Boolean(options.hasCornerHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateWidth, hasTavernFeast, hasCornerHandles, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'common'
  });

  const PALETTES = {
    hearth_oak: {
      wood: '#9C6B3F', woodDark: '#6E4726', woodLight: '#B88454',
      iron: '#3A414A', brass: '#D4A24C', salt: '#F4F1EA',
      bread: '#C48342', crumb: '#F2DCAC', roast: '#7D3B22',
      glaze: '#A83226', cheese: '#E8A838', herb: '#3B7A43', accent: '#FF9E2C'
    },
    walnut_banquet: {
      wood: '#6E472B', woodDark: '#472C1A', woodLight: '#8B5E3C',
      iron: '#2F353E', brass: '#E2B454', salt: '#EFECE4',
      bread: '#B87538', crumb: '#ECD3A0', roast: '#6E2E1B',
      glaze: '#9E2430', cheese: '#E09A2E', herb: '#2E6A3A', accent: '#C93B4B'
    },
    nordic_ash: {
      wood: '#C29B6B', woodDark: '#8F6A42', woodLight: '#D8B688',
      iron: '#4A525C', brass: '#C49A52', salt: '#F7F6F2',
      bread: '#C98A49', crumb: '#F5E4BC', roast: '#884429',
      glaze: '#B5422B', cheese: '#EDB546', herb: '#46874E', accent: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hearth_oak;
  const accentHex = resolveHex(accentColor, pal.accent);

  const plateW = plateWidth * S;
  const plateD = plateWidth * 0.74 * S;
  const plateH = 0.046 * S;
  const footH = 0.015 * S;
  const rimW = 0.042 * S;
  const recessD = 0.022 * S;
  const innerW = plateW - rimW * 2;
  const innerD = plateD - rimW * 2;
  const topY = footH + plateH;
  const wellFloorY = topY - recessD;
  const staveH = 0.007 * S;
  const staveTopY = wellFloorY + staveH;
  const rSalt = 0.022 * S;
  const rBezel = 0.017 * S;
  const L = strictLayout({
    S, plateW, plateD, plateH, footH, rimW, recessD,
    innerW, innerD, topY, wellFloorY, staveH, staveTopY, rSalt, rBezel
  });

  const matWood = makeMat('mat_trencher_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_trencher_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodLight = makeMat('mat_trencher_wood_light', 'wood_natural', {
    color: pal.woodLight, roughness: 0.70, metalness: 0.02, microKind: 'wood'
  });
  const matIron = makeMat('mat_trencher_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_trencher_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matSalt = makeMat('mat_trencher_salt', 'stone_mineral', {
    color: pal.salt, roughness: 0.88, metalness: 0.0
  });
  const matHearthCore = makeMat('mat_trencher_hearth_core', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBread = makeMat('mat_feast_bread', 'organic_skin', {
    color: pal.bread, roughness: 0.78, metalness: 0.0, aoMode: 'warm'
  });
  const matCrumb = makeMat('mat_feast_crumb', 'organic_skin', {
    color: pal.crumb, roughness: 0.84, metalness: 0.0, aoMode: 'warm'
  });
  const matRoast = makeMat('mat_feast_roast', 'organic_skin', {
    color: pal.roast, roughness: 0.24, metalness: 0.04, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_feast_glaze', 'organic_skin', {
    color: pal.glaze, roughness: 0.14, metalness: 0.06, aoMode: 'warm'
  });
  const matCheese = makeMat('mat_feast_cheese', 'organic_skin', {
    color: pal.cheese, roughness: 0.38, metalness: 0.02, aoMode: 'warm'
  });
  const matHerb = makeMat('mat_feast_herb', 'cloth_accent', {
    color: pal.herb, roughness: 0.66, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hearth_oak;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_trencher_wood) matByName.mat_trencher_wood.color.set(p.wood);
    if (matByName.mat_trencher_wood_dark) matByName.mat_trencher_wood_dark.color.set(p.woodDark);
    if (matByName.mat_trencher_wood_light) matByName.mat_trencher_wood_light.color.set(p.woodLight);
    if (matByName.mat_trencher_iron) matByName.mat_trencher_iron.color.set(p.iron);
    if (matByName.mat_trencher_brass) matByName.mat_trencher_brass.color.set(p.brass);
    if (matByName.mat_trencher_salt) matByName.mat_trencher_salt.color.set(p.salt);
    if (matByName.mat_feast_bread) matByName.mat_feast_bread.color.set(p.bread);
    if (matByName.mat_feast_crumb) matByName.mat_feast_crumb.color.set(p.crumb);
    if (matByName.mat_feast_roast) matByName.mat_feast_roast.color.set(p.roast);
    if (matByName.mat_feast_glaze) matByName.mat_feast_glaze.color.set(p.glaze);
    if (matByName.mat_feast_cheese) matByName.mat_feast_cheese.color.set(p.cheese);
    if (matByName.mat_feast_herb) matByName.mat_feast_herb.color.set(p.herb);
    if (matByName.mat_trencher_hearth_core) {
      matByName.mat_trencher_hearth_core.color.set(aHex);
      setDayEmissive(matByName.mat_trencher_hearth_core, aHex, 0.18);
      setNightEmissive(matByName.mat_trencher_hearth_core, aHex, 1.35);
    }
  });

  // 1. Primary Carved Trencher Body (True Hollow Cavity)
  const bodyGeo = makeRecessedPanel(L.plateW, L.plateH, L.plateD, L.rimW, L.recessD, 0.010 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('trencher_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.footH + L.plateH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Underside recessed plinth skirt & twin flat-seated runner feet
  const skirtGeo = makeRoundedBox(L.plateW - 0.042 * S, 0.012 * S, L.plateD - 0.042 * S, 0.004 * S, 1, 2.4);
  const skirtMesh = makeMesh('trencher_plinth_skirt', skirtGeo, matWoodDark);
  skirtMesh.position.set(0, L.footH - 0.002 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.006 * S, L.plateD * 0.76, 0.005 * S, 1, 2.3);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const foot = markNamedPart(makeMesh(`trencher_foot_${side}`, footGeo, matWoodDark));
    foot.position.set(sx * L.plateW * 0.34, (L.footH + 0.006 * S) * 0.5, 0);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3 hand-planed inner stave planks inside the recessed cavity
  const staveD = (L.innerD - 0.022 * S) / 3;
  const staveGeo = makeRoundedBox(L.innerW - 0.012 * S, L.staveH, staveD - 0.003 * S, 0.0025 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const zPos = (i - 1) * staveD;
    const stave = makeMesh(`trencher_inner_stave_${i + 1}`, staveGeo, i === 1 ? matWoodLight : matWood);
    stave.position.set(0, L.wellFloorY + L.staveH * 0.5, zPos);
    stave.rotation.z = (rand() - 0.5) * 0.008;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  // 4 wood joinery bowtie inlays on the rim corners
  const bowtieGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, -0.007 * S], [0.016 * S, -0.007 * S], [0.009 * S, 0], [0.016 * S, 0.007 * S], [-0.016 * S, 0.007 * S], [-0.009 * S, 0]],
    0.006 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.0015 * S, bevelSegments: 1 }
  ));
  const rimOffX = L.plateW * 0.5 - L.rimW * 0.52;
  const rimOffZ = L.plateD * 0.5 - L.rimW * 0.52;
  let btIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      btIdx++;
      const bt = makeMesh(`trencher_bowtie_${btIdx}`, bowtieGeo, matWoodDark);
      bt.position.set(sx * (rimOffX - 0.036 * S), L.topY + 0.001 * S, sz * rimOffZ);
      animGroup.add(bt);
    }
  }
  bowtieGeo.dispose();

  // 2. Asymmetric Rear-Right Carved Salt Cellar + Salt Mound + Wooden Pinch Scoop
  const saltX = -rimOffX;
  const saltZ = -rimOffZ;
  const saltCupGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rSalt * 0.86, -0.006 * S], [L.rSalt * 1.06, 0.006 * S],
    [L.rSalt * 0.96, 0.013 * S], [L.rSalt * 0.72, 0.013 * S], [L.rSalt * 0.64, 0.002 * S], [0, 0.002 * S]
  ], 14);
  const saltCup = markNamedPart(makeMesh('trencher_salt_cellar', saltCupGeo, matWoodDark));
  saltCup.position.set(saltX, L.topY, saltZ);
  animGroup.add(saltCup);
  saltCupGeo.dispose();

  const saltMoundGeo = makeSmoothBlob(L.rSalt * 0.58, {
    wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 13
  });
  const saltMound = makeMesh('trencher_salt_mound', saltMoundGeo, matSalt);
  saltMound.position.set(saltX, L.topY + 0.008 * S, saltZ);
  animGroup.add(saltMound);
  saltMoundGeo.dispose();

  const scoopGeo = makeTaperedTube(
    [[0, 0, 0], [0.022 * S, 0.004 * S, 0.008 * S], [0.044 * S, 0.008 * S, 0.016 * S]],
    [0.0055 * S, 0.003 * S, 0.0038 * S], 8, 6, { profile: 'ribbon', aspect: 0.55 }
  );
  const scoopMesh = makeMesh('trencher_salt_scoop', scoopGeo, matWoodLight);
  scoopMesh.position.set(saltX + 0.002 * S, L.topY + 0.010 * S, saltZ + 0.002 * S);
  animGroup.add(scoopMesh);
  scoopGeo.dispose();

  // Rear-Left Brass Hearth-Mark Medallion + Localized Night-Mode Accent Core
  const medX = rimOffX;
  const medZ = -rimOffZ;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S], [L.rBezel, -0.004 * S], [L.rBezel * 1.04, 0.005 * S],
    [L.rBezel * 0.72, 0.007 * S], [0, 0.004 * S]
  ], 12));
  const bezelMesh = markNamedPart(makeMesh('trencher_hearth_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(medX, L.topY, medZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBezel * 0.46, 0)));
  const coreMesh = makeMesh('trencher_hearth_core', coreGeo, matHearthCore, false);
  coreMesh.scale.set(1.0, 0.55, 1.0);
  coreMesh.position.set(medX, L.topY + 0.006 * S, medZ);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Front Rim Wood-Burned Tavern Brand Decal
  const matBrandDecal = makeCanvasDecal('mat_trencher_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 24, 12, 0.88)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2DCAC';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEARTH & OAK', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.62, metalness: 0.08 });
  mountSurfaceDecal('trencher_brand_decal', bodyMesh, matBrandDecal, [Math.min(0.15 * S, L.plateW * 0.34), L.plateH * 0.58], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // 3. Optional Forged Iron & Brass Side Grip Handles + Corner Straps
  if (hasCornerHandles) {
    const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.plateH * 0.64, 0.115 * S, 0.003 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.plateH + 0.004 * S, 0.032 * S, 0.005 * S, 1, 2.8));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const esc = markNamedPart(makeMesh(`trencher_handle_plate_${side}`, escGeo, matIron));
      esc.position.set(sx * (L.plateW * 0.5 + 0.002 * S), L.footH + L.plateH * 0.52, 0);
      animGroup.add(esc);

      const bailPts = [
        [sx * (L.plateW * 0.5 - 0.002 * S), L.footH + L.plateH * 0.54, -0.040 * S],
        [sx * (L.plateW * 0.5 + 0.030 * S), L.footH + L.plateH * 0.56, -0.028 * S],
        [sx * (L.plateW * 0.5 + 0.036 * S), L.footH + L.plateH * 0.56, 0],
        [sx * (L.plateW * 0.5 + 0.030 * S), L.footH + L.plateH * 0.56, 0.028 * S],
        [sx * (L.plateW * 0.5 - 0.002 * S), L.footH + L.plateH * 0.54, 0.040 * S]
      ];
      const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.0072 * S, 14, 8, { profile: 'round' }));
      animGroup.add(markNamedPart(makeMesh(`trencher_handle_${side}`, bailGeo, matBrass)));
      bailGeo.dispose();

      for (const [rzIdx, rz] of [[1, -0.042 * S], [2, 0.042 * S]]) {
        const rv = makeMesh(`trencher_handle_rivet_${side}_${rzIdx}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.plateW * 0.5 + 0.007 * S), L.footH + L.plateH * 0.52, rz);
        animGroup.add(rv);
      }

      for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
        const strap = makeMesh(`trencher_corner_strap_${side}_${zTag}`, cornerStrapGeo, matIron);
        strap.position.set(sx * (L.plateW * 0.5 - 0.008 * S), L.footH + L.plateH * 0.5, sz * (L.plateD * 0.5 - 0.008 * S));
        animGroup.add(strap);
      }
    }
    escGeo.dispose();
    rivetGeo.dispose();
    cornerStrapGeo.dispose();
  }

  // 4. Optional Sculpted Tavern Feast (Strictly Partitioned Inside Recessed Cavity)
  if (hasTavernFeast) {
    // Zone A (Rear-Left): Artisan Crusty Bread Heel + Crumb + Melting Butter Pat
    const breadX = -L.innerW * 0.24;
    const breadZ = -L.innerD * 0.14;
    const rBread = Math.min(0.056 * S, L.innerW * 0.17, L.innerD * 0.24);
    const breadGeo = makeSmoothBlob(rBread, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.8, scaleX: 1.18, scaleY: 0.62, scaleZ: 0.92, seed: 21
    });
    const breadMesh = markNamedPart(makeMesh('feast_bread_loaf', breadGeo, matBread));
    breadMesh.position.set(breadX, L.staveTopY + rBread * 0.46, breadZ);
    breadMesh.rotation.y = 0.22;
    animGroup.add(breadMesh);
    breadGeo.dispose();

    const crumbGeo = makeRoundedBox(rBread * 1.18, rBread * 0.48, 0.012 * S, 0.004 * S, 1, 2.3);
    const crumbMesh = makeMesh('feast_bread_crumb', crumbGeo, matCrumb);
    crumbMesh.position.set(breadX + rBread * 0.26, L.staveTopY + rBread * 0.42, breadZ + rBread * 0.52);
    crumbMesh.rotation.y = 0.22;
    animGroup.add(crumbMesh);
    crumbGeo.dispose();

    const butterGeo = makeRoundedBox(rBread * 0.52, rBread * 0.20, rBread * 0.44, 0.004 * S, 1, 2.2);
    const butterMesh = makeMesh('feast_butter_pat', butterGeo, matCheese);
    butterMesh.position.set(breadX - rBread * 0.12, L.staveTopY + rBread * 0.92, breadZ - rBread * 0.04);
    butterMesh.rotation.set(0.06, -0.35, -0.05);
    animGroup.add(butterMesh);
    butterGeo.dispose();

    // Zone B (Front-Left): Wedge of Aged Tavern Cheese + Waxed Rind
    const cheeseX = -L.innerW * 0.23;
    const cheeseZ = L.innerD * 0.24;
    const cw = Math.min(0.068 * S, L.innerW * 0.19);
    const cd = Math.min(0.052 * S, L.innerD * 0.21);
    const ch = 0.032 * S;
    const cheeseGeo = makeBeveledExtrude(
      [[-cw * 0.5, -cd * 0.45], [cw * 0.5, -cd * 0.12], [-cw * 0.25, cd * 0.5]],
      ch, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
    );
    const cheeseMesh = markNamedPart(makeMesh('feast_cheese_wedge', cheeseGeo, matCheese));
    cheeseMesh.position.set(cheeseX, L.staveTopY + ch * 0.5 - 0.002 * S, cheeseZ);
    cheeseMesh.rotation.y = -0.18;
    animGroup.add(cheeseMesh);
    cheeseGeo.dispose();

    const rindGeo = makeRoundedBox(cw * 0.62, ch * 0.96, 0.008 * S, 0.002 * S, 1, 2.4);
    const rindMesh = makeMesh('feast_cheese_rind', rindGeo, matGlaze);
    rindMesh.position.set(cheeseX - cw * 0.34, L.staveTopY + ch * 0.48, cheeseZ + cd * 0.04);
    rindMesh.rotation.y = 1.18;
    animGroup.add(rindMesh);
    rindGeo.dispose();

    // Zone C (Center-Right): Herb-Glazed Roast Medallions + Glossy Sauce Pool + Rosemary & Berries
    const roastX = L.innerW * 0.17;
    const roastZ = -L.innerD * 0.08;
    const rPool = Math.min(0.072 * S, L.innerW * 0.21, L.innerD * 0.28);
    const poolGeo = makeLatheProfile([
      [0, 0], [rPool, 0], [rPool * 0.92, 0.0045 * S], [0, 0.005 * S]
    ], 16, [1.12, 1.0, 0.88]);
    const poolMesh = makeMesh('feast_glaze_pool', poolGeo, matGlaze);
    poolMesh.position.set(roastX, L.staveTopY - 0.001 * S, roastZ);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    const sliceW = Math.min(0.080 * S, L.innerW * 0.22);
    const sliceD = Math.min(0.056 * S, L.innerD * 0.24);
    const sliceGeo = makeRoundedBox(sliceW, 0.018 * S, sliceD, 0.008 * S, 2, 2.2);
    for (const [idx, dx, dy, dz, rx, rz] of [
      [1, -0.026, 0.011, -0.014, 0.08, -0.12],
      [2, 0.002, 0.018, 0.002, 0.12, -0.10],
      [3, 0.028, 0.024, 0.016, 0.14, -0.08]
    ]) {
      const slice = markNamedPart(makeMesh(`feast_roast_slice_${idx}`, sliceGeo, matRoast));
      slice.position.set(roastX + dx * S, L.staveTopY + dy * S, roastZ + dz * S);
      slice.rotation.set(rx, 0.18 + idx * 0.08, rz);
      animGroup.add(slice);
    }
    sliceGeo.dispose();

    const herbGeo = makeTaperedTube(
      [[0, 0, 0], [0.022 * S, 0.009 * S, -0.008 * S], [0.044 * S, 0.004 * S, -0.018 * S]],
      [0.004 * S, 0.005 * S, 0.002 * S], 8, 6, { profile: 'ribbon', aspect: 0.5 }
    );
    for (const [hIdx, hx, hz, hRot] of [
      [1, roastX - 0.022 * S, roastZ + 0.022 * S, 0.45],
      [2, roastX + 0.018 * S, roastZ - 0.026 * S, -1.95]
    ]) {
      const herb = makeMesh(`feast_rosemary_${hIdx}`, herbGeo, matHerb);
      herb.position.set(hx, L.staveTopY + 0.028 * S, hz);
      herb.rotation.y = hRot;
      animGroup.add(herb);
    }
    herbGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [bIdx, bx, bz] of [
      [1, roastX - 0.044 * S, roastZ + 0.028 * S],
      [2, roastX - 0.028 * S, roastZ + 0.036 * S],
      [3, roastX + 0.046 * S, roastZ - 0.018 * S]
    ]) {
      const berry = makeMesh(`feast_garnish_berry_${bIdx}`, berryGeo, matGlaze);
      berry.position.set(bx, L.staveTopY + 0.008 * S, bz);
      animGroup.add(berry);
    }
    berryGeo.dispose();

    // Zone D (Front-Right): Forged Tavern Eating Knife (Strictly Inside Cavity)
    const knifeLen = Math.min(0.155 * S, L.innerW * 0.42);
    const bladeLen = knifeLen * 0.56;
    const handleLen = knifeLen * 0.40;
    const knifeGroup = new THREE.Group();
    knifeGroup.name = 'feast_knife_group';
    knifeGroup.position.set(L.innerW * 0.16, L.staveTopY + 0.008 * S, L.innerD * 0.30);
    knifeGroup.rotation.y = -0.08;
    animGroup.add(knifeGroup);

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.007 * S], [bladeLen * 0.78, -0.008 * S], [bladeLen, 0.002 * S], [bladeLen * 0.82, 0.006 * S], [0, 0.006 * S]],
      0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.001 * S, bevelSegments: 1 }
    ));
    const bladeMesh = markNamedPart(makeMesh('feast_knife_blade', bladeGeo, matIron));
    bladeMesh.position.set(-knifeLen * 0.04, 0, 0);
    knifeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.013 * S, 0.014 * S, 0.0025 * S, 1, 2.6));
    const bolsterMesh = makeMesh('feast_knife_bolster', bolsterGeo, matBrass);
    bolsterMesh.position.set(-knifeLen * 0.06, 0, 0);
    knifeGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const gripGeo = makeRoundedBox(handleLen, 0.012 * S, 0.015 * S, 0.004 * S, 1, 2.3);
    const gripMesh = makeMesh('feast_knife_handle', gripGeo, matWoodDark);
    gripMesh.position.set(-knifeLen * 0.06 - handleLen * 0.5, 0, 0);
    knifeGroup.add(gripMesh);
    gripGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.plateH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.staveTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_trencher_plate',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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