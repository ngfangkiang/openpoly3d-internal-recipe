// Asset: burned_wooden_barricade | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized charred timber A-frame cover barricade with iron straps, hazard stencil, optional stakes/sandbags, and smoldering embers.

export const meta = {
  id: 'burned_wooden_barricade',
  name: 'Burned Wooden Barricade',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'destructible_obstacle', 'customizable_colorway'],
  sceneTags: ['barricade', 'burned', 'wooden', 'debris', 'cover', 'battlefield', 'survival', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the barricade rail for lanterns, warning beacons, or small debris props',
    snap_left: 'Left edge alignment point for chaining barricades into a defensive line',
    snap_right: 'Right edge alignment point for chaining barricades into a defensive line'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charred_pine',
      options: ['charred_pine', 'ash_oak', 'ember_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.40,
      max: 2.40,
      step: 0.05
    },
    plankRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSpikesAndSandbags: {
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
      label: 'Charred Pine Barricade',
      values: {
        colorway: 'charred_pine',
        accentColor: '',
        barricadeWidth: 1.85,
        plankRows: 3,
        hasSpikesAndSandbags: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Light Ash Roadblock',
      values: {
        colorway: 'ash_oak',
        accentColor: '',
        barricadeWidth: 1.40,
        plankRows: 2,
        hasSpikesAndSandbags: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Fortified Ember Wall',
      values: {
        colorway: 'ember_cedar',
        accentColor: '',
        barricadeWidth: 2.40,
        plankRows: 4,
        hasSpikesAndSandbags: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Smoldering Night Cover',
      values: {
        colorway: 'charred_pine',
        accentColor: '#FF6B1A',
        barricadeWidth: 1.95,
        plankRows: 3,
        hasSpikesAndSandbags: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tall Stripped Timber Wall',
      values: {
        colorway: 'ash_oak',
        accentColor: '#FF9E2C',
        barricadeWidth: 2.15,
        plankRows: 4,
        hasSpikesAndSandbags: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'charred_crate_cluster',
    'barbed_wire_horse',
    'burnt_oil_drum',
    'sandbag_bunker_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charred_pine', 'ash_oak', 'ember_cedar'], 'charred_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 1.40, 2.40, 1.85);
  const plankRows = clampInt(options.plankRows, 2, 4, 3);
  const hasSpikesAndSandbags = options.hasSpikesAndSandbags !== undefined ? Boolean(options.hasSpikesAndSandbags) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    barricadeWidth,
    plankRows,
    hasSpikesAndSandbags,
    nightMode,
    scale: scaleVal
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
    charred_pine: {
      charred: '#2C2725',
      scorched: '#6A4A32',
      ash: '#46494E',
      iron: '#3A414A',
      brass: '#C49246',
      burlap: '#7C684E',
      ember: '#FF6B1A'
    },
    ash_oak: {
      charred: '#343234',
      scorched: '#5D4B3C',
      ash: '#585D64',
      iron: '#454D57',
      brass: '#B89B62',
      burlap: '#6E6254',
      ember: '#FF8A2B'
    },
    ember_cedar: {
      charred: '#2A211F',
      scorched: '#7A462B',
      ash: '#423E40',
      iron: '#353A42',
      brass: '#D4A24C',
      burlap: '#876B4B',
      ember: '#FF4E1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.charred_pine;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalW = barricadeWidth * S;
  const halfW = totalW * 0.5;
  const postW = 0.135 * S;
  const postD = 0.135 * S;
  const plankH = 0.215 * S;
  const plankD = 0.068 * S;
  const plankGap = 0.045 * S;
  const bottomClearY = 0.14 * S;
  const topPlankY = bottomClearY + (plankRows - 1) * (plankH + plankGap) + plankH * 0.5;
  const postH = topPlankY + plankH * 0.5 + 0.18 * S;
  const postX = halfW * 0.62;
  const skidW = 0.15 * S;
  const skidH = 0.095 * S;
  const skidD = 0.92 * S;
  const skidZ = -0.18 * S;
  const frontPostZ = 0.12 * S;
  const plankZ = frontPostZ + postD * 0.5 + plankD * 0.5 + 0.008 * S;
  const rBolt = 0.014 * S;
  const rStake = 0.044 * S;
  const stakeLen = 0.86 * S;
  const rRing = 0.042 * S;
  const rEmber = 0.032 * S;
  const bagW = 0.34 * S;
  const bagH = 0.13 * S;
  const bagD = 0.21 * S;

  const L = strictLayout({
    S, totalW, halfW, postW, postD, postH, postX,
    plankH, plankD, plankGap, bottomClearY, topPlankY,
    skidW, skidH, skidD, skidZ, frontPostZ, plankZ,
    rBolt, rStake, stakeLen, rRing, rEmber,
    bagW, bagH, bagD
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matCharred = makeMat('mat_barricade_charred', 'wood_natural', {
    color: pal.charred,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    weathering: 'subtle'
  });
  const matScorched = makeMat('mat_barricade_scorched', 'primary_surface', {
    color: pal.scorched,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matAsh = makeMat('mat_barricade_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_barricade_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_barricade_brass', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBurlap = makeMat('mat_barricade_burlap', 'cloth_accent', {
    color: pal.burlap,
    roughness: 0.84,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_barricade_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.18,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charred_pine;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_barricade_charred) matByName.mat_barricade_charred.color.set(p.charred);
    if (matByName.mat_barricade_scorched) matByName.mat_barricade_scorched.color.set(p.scorched);
    if (matByName.mat_barricade_ash) matByName.mat_barricade_ash.color.set(p.ash);
    if (matByName.mat_barricade_iron) matByName.mat_barricade_iron.color.set(p.iron);
    if (matByName.mat_barricade_brass) matByName.mat_barricade_brass.color.set(p.brass);
    if (matByName.mat_barricade_burlap) matByName.mat_barricade_burlap.color.set(p.burlap);
    if (matByName.mat_barricade_ember) {
      matByName.mat_barricade_ember.color.set(eHex);
      setDayEmissive(matByName.mat_barricade_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_barricade_ember, eHex, 1.65);
    }
  });

  // Ground skids and A-frame vertical uprights
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.018 * S, 2, smoothVal));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.020 * S, 2, smoothVal, 0.92));
  const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.postW * 0.44, 0)));
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 14);
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`barricade_skid_${tag}`, skidGeo, matCharred));
    skid.position.set(px, L.skidH * 0.5, L.skidZ);
    animGroup.add(skid);

    const post = markNamedPart(makeMesh(`barricade_post_${tag}`, postGeo, sx < 0 ? matCharred : matScorched));
    post.position.set(px, L.postH * 0.5, L.frontPostZ);
    post.rotation.z = sx * (0.025 + rand() * 0.02);
    animGroup.add(post);

    const postCharCap = makeMesh(`barricade_post_cap_${tag}`, capGeo, matCharred);
    postCharCap.position.set(px + sx * 0.01 * S, L.postH + 0.01 * S, L.frontPostZ);
    postCharCap.scale.set(1.05, 0.62, 1.02);
    postCharCap.rotation.set(0.2 * sx, 0.7, 0.15);
    animGroup.add(postCharCap);

    // Rear diagonal A-frame buttress strut
    makeStrutBetween(
      `barricade_strut_${tag}`,
      [px, L.postH * 0.74, L.frontPostZ - L.postD * 0.35],
      [px, L.skidH * 0.72, L.skidZ - L.skidD * 0.38],
      [0.052 * S, 0.058 * S],
      matCharred,
      { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
    );

    // Rear iron tie-down ring on back of upright
    const ring = makeMesh(`barricade_rear_ring_${tag}`, ringGeo, matIron);
    ring.position.set(px, L.postH * 0.48, L.frontPostZ - L.postD * 0.5 - 0.022 * S);
    ring.rotation.x = Math.PI * 0.12;
    animGroup.add(ring);
  }
  skidGeo.dispose();
  postGeo.dispose();
  capGeo.dispose();
  ringGeo.dispose();

  // Center rear reinforcement stud & rear structural cross-braces for back_34 polish
  const centerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.84, L.postH * 0.86, L.postD * 0.82, 0.016 * S, 2, smoothVal, 0.94));
  const centerPost = markNamedPart(makeMesh('barricade_center_post', centerPostGeo, matCharred));
  centerPost.position.set(0, L.postH * 0.43, L.frontPostZ - 0.012 * S);
  animGroup.add(centerPost);
  centerPostGeo.dispose();

  makeStrutBetween(
    'barricade_rear_crossbar',
    [-L.postX, L.postH * 0.40, L.skidZ - L.skidD * 0.18],
    [L.postX, L.postH * 0.40, L.skidZ - L.skidD * 0.18],
    [0.044 * S, 0.044 * S],
    matScorched,
    { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'barricade_rear_x_brace',
    [-L.postX, L.skidH + 0.08 * S, L.frontPostZ - L.postD * 0.45],
    [L.postX, L.postH * 0.68, L.frontPostZ - L.postD * 0.45],
    [0.036 * S, 0.036 * S],
    matCharred,
    { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
  );

  // Horizontal scorched & burned planks + iron clamp brackets + bolts
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.plankH + 0.022 * S, L.plankD + 0.026 * S, 0.010 * S, 2, 2.8));
  const splinterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.plankH * 0.32, 0.14 * S, 5)));
  let decalHostPlank = null;

  for (let i = 0; i < plankRows; i++) {
    const isTop = i === plankRows - 1;
    const isMid = i === Math.floor(plankRows * 0.5);
    const rowY = L.bottomClearY + i * (L.plankH + L.plankGap) + L.plankH * 0.5;
    const widthFactor = isTop ? 0.88 : (i === 0 ? 0.96 : 1.0);
    const rowW = L.totalW * widthFactor;
    const xShift = isTop ? -0.08 * S : (i % 2 === 0 ? 0.03 * S : -0.02 * S);
    const zStagger = (i % 2 === 0 ? 0.0 : 0.008 * S);
    const tiltZ = (rand() - 0.5) * 0.055;

    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(rowW, L.plankH, L.plankD, 0.015 * S, 2, smoothVal));
    const plankMat = isTop ? matCharred : (i === 0 ? matCharred : matScorched);
    const plank = markNamedPart(makeMesh(`barricade_plank_${i + 1}`, plankGeo, plankMat));
    plank.position.set(xShift, rowY, L.plankZ + zStagger);
    plank.rotation.z = tiltZ;
    animGroup.add(plank);
    plankGeo.dispose();

    if (isMid) decalHostPlank = plank;

    // Burned broken timber stub on snapped top edge
    if (isTop) {
      const stub = makeMesh('barricade_burned_stub', splinterGeo, matCharred);
      stub.position.set(xShift + rowW * 0.5 + 0.035 * S, rowY + 0.01 * S, L.plankZ + zStagger);
      stub.rotation.z = -Math.PI * 0.5 + tiltZ;
      stub.scale.set(0.85, 1.0, 0.42);
      animGroup.add(stub);
    }

    // Iron clamp straps & chunky brass rivets at each upright crossing
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.postX;
      const bracket = makeMesh(`barricade_bracket_${i + 1}_${tag}`, bracketGeo, matIron);
      bracket.position.set(bx, rowY + tiltZ * (bx - xShift), L.plankZ + zStagger);
      bracket.rotation.z = tiltZ;
      animGroup.add(bracket);

      const bolt = makeMesh(`barricade_bolt_${i + 1}_${tag}`, boltGeo, matBrass);
      bolt.position.set(bx, rowY + tiltZ * (bx - xShift), L.plankZ + zStagger + L.plankD * 0.5 + 0.016 * S);
      animGroup.add(bolt);
    }
  }
  bracketGeo.dispose();
  splinterGeo.dispose();
  boltGeo.dispose();

  // Scorched warning stencil decal on the middle front plank
  const matHazardDecal = makeCanvasDecal('mat_barricade_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221C';
    ctx2d.fillRect(0, 0, w, h);

    // Hazard diagonal stripes along top & bottom edges
    ctx2d.fillStyle = '#D99B26';
    for (let sx = -h; sx < w + h; sx += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 14, 0);
      ctx2d.lineTo(sx + 4, 20);
      ctx2d.lineTo(sx - 10, 20);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 20);
      ctx2d.lineTo(sx + 14, h - 20);
      ctx2d.lineTo(sx + 4, h);
      ctx2d.lineTo(sx - 10, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Inner dark stencil band
    ctx2d.fillStyle = '#1E1916';
    ctx2d.fillRect(10, 24, w - 20, h - 48);
    ctx2d.strokeStyle = '#C94B2B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 26, w - 24, h - 52);

    ctx2d.fillStyle = '#E8D5B5';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP OUT', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.05 });

  if (decalHostPlank) {
    mountSurfaceDecal('barricade_warning_decal', decalHostPlank, matHazardDecal, [0.46 * S, L.plankH * 0.78], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // Ground-level ash/soot mounds and a fallen charred timber beam
  const ashMoundSpecs = [
    { name: 'barricade_ash_center', pos: [0.05 * S, 0.045 * S, 0.16 * S], r: 0.32 * S, sx: 1.45, sy: 0.24, sz: 0.92, seed: 11 },
    { name: 'barricade_ash_left', pos: [-L.postX * 0.88, 0.036 * S, 0.24 * S], r: 0.24 * S, sx: 1.20, sy: 0.22, sz: 0.88, seed: 23 },
    { name: 'barricade_ash_rear', pos: [-0.28 * S, 0.034 * S, -0.34 * S], r: 0.26 * S, sx: 1.32, sy: 0.20, sz: 0.85, seed: 37 }
  ];
  for (const m of ashMoundSpecs) {
    const moundGeo = makeSmoothBlob(m.r, {
      wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8,
      scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: m.seed
    });
    const mound = makeMesh(m.name, moundGeo, matAsh);
    mound.position.set(m.pos[0], m.pos[1], m.pos[2]);
    animGroup.add(mound);
    moundGeo.dispose();
  }

  const fallenBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.064 * S, 0.115 * S, 0.014 * S, 2, 2.4));
  const fallenBeam = makeMesh('barricade_fallen_timber', fallenBeamGeo, matCharred);
  fallenBeam.position.set(-0.22 * S, 0.036 * S, 0.34 * S);
  fallenBeam.rotation.y = 0.26;
  animGroup.add(fallenBeam);
  fallenBeamGeo.dispose();

  // Optional sharpened defensive stakes + scorched burlap sandbag stack
  if (hasSpikesAndSandbags) {
    const stakeGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [
        [0, 0],
        [L.rStake, 0],
        [L.rStake * 1.04, L.stakeLen * 0.18],
        [L.rStake * 0.95, L.stakeLen * 0.68],
        [L.rStake * 0.58, L.stakeLen * 0.84],
        [L.rStake * 0.12, L.stakeLen * 0.98],
        [0, L.stakeLen]
      ],
      8
    ));
    const collarGeo = new THREE.CylinderGeometry(L.rStake * 1.18, L.rStake * 1.18, 0.045 * S, 8);
    const stakeXs = [-L.halfW * 0.68, -L.halfW * 0.24, L.halfW * 0.24, L.halfW * 0.68];

    for (let si = 0; si < stakeXs.length; si++) {
      const sxPos = stakeXs[si];
      const stake = markNamedPart(makeMesh(`barricade_stake_${si + 1}`, stakeGeo, si % 2 === 0 ? matCharred : matScorched));
      stake.position.set(sxPos, L.skidH + 0.12 * S, L.frontPostZ + 0.02 * S);
      stake.rotation.set(0.76 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.08);
      animGroup.add(stake);

      const collar = makeMesh(`barricade_stake_collar_${si + 1}`, collarGeo, matIron);
      collar.position.set(sxPos, L.skidH + 0.20 * S, L.frontPostZ + 0.10 * S);
      collar.rotation.copy(stake.rotation);
      animGroup.add(collar);
    }
    stakeGeo.dispose();
    collarGeo.dispose();

    // Asymmetric rear sandbag stack behind the right skid (2 pyramid tiers, zero clipping)
    const bagGeo = makeSmoothBlob(L.bagW * 0.5, {
      wSeg: 10, hSeg: 7, amp: 0.06, freq: 2.4,
      scaleX: 1.0, scaleY: L.bagH / L.bagW, scaleZ: L.bagD / L.bagW, seed: 51
    });
    const bagBaseX = L.postX * 0.34;
    const bagBaseZ = L.skidZ - L.skidD * 0.26;
    const bagLayout = [
      { idx: 1, x: bagBaseX - L.bagW * 0.54, y: L.bagH * 0.48, z: bagBaseZ, ry: 0.08 },
      { idx: 2, x: bagBaseX + L.bagW * 0.54, y: L.bagH * 0.48, z: bagBaseZ - 0.03 * S, ry: -0.06 },
      { idx: 3, x: bagBaseX, y: L.bagH * 1.28, z: bagBaseZ - 0.015 * S, ry: 0.04 },
      { idx: 4, x: bagBaseX - L.bagW * 0.42, y: L.bagH * 0.48, z: bagBaseZ - L.bagD * 1.08, ry: -0.14 },
      { idx: 5, x: bagBaseX + L.bagW * 0.42, y: L.bagH * 0.48, z: bagBaseZ - L.bagD * 1.05, ry: 0.12 }
    ];
    for (const b of bagLayout) {
      const bag = makeMesh(`barricade_sandbag_${b.idx}`, bagGeo, matBurlap);
      bag.position.set(b.x, b.y, b.z);
      bag.rotation.y = b.ry;
      animGroup.add(bag);
    }
    bagGeo.dispose();
  }

  // Localized smoldering ember coals (<= 10% accent ratio for atmospheric nightMode)
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0)));
  const emberSpecs = [
    { idx: 1, pos: [0.08 * S, 0.082 * S, 0.22 * S], s: [1.3, 0.65, 1.1] },
    { idx: 2, pos: [-0.04 * S, 0.072 * S, 0.14 * S], s: [0.95, 0.55, 0.9] },
    { idx: 3, pos: [0.18 * S, 0.068 * S, 0.11 * S], s: [0.85, 0.50, 0.85] },
    { idx: 4, pos: [L.totalW * 0.34, L.topPlankY - 0.04 * S, L.plankZ + L.plankD * 0.48], s: [1.1, 0.45, 0.5] },
    { idx: 5, pos: [-L.postX * 0.82, 0.062 * S, 0.26 * S], s: [0.9, 0.52, 0.9] }
  ];
  for (const em of emberSpecs) {
    const ember = makeMesh(`barricade_ember_${em.idx}`, emberGeo, matEmber, false);
    ember.position.set(em.pos[0], em.pos[1], em.pos[2]);
    ember.scale.set(em.s[0], em.s[1], em.s[2]);
    ember.rotation.set(0.4 * em.idx, 0.8 * em.idx, 0.25 * em.idx);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // Standard sockets & analytical physics collider
  addSocket('top_stack', animGroup, [0, L.topPlankY + L.plankH * 0.5, L.plankZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [-L.halfW, 0, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [L.halfW, 0, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_barricade_main',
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