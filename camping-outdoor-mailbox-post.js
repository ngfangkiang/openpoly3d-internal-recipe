// Asset: camping_outdoor_mailbox_post | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'camping_outdoor_mailbox_post',
  name: 'Mailbox Post Cozy Outdoor',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'mail_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'mailbox', 'prop', 'cozy', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mailbox cavity for letters or small packages',
    top_stack: 'Top of the mailbox post for decorative birds or small lantern mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_red',
      options: ['cozy_red', 'forest_pine', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasWelcomeSign: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Red Mailbox',
      values: { colorway: 'cozy_red', accentColor: '', postHeight: 1.35, hasWelcomeSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Rustic Pine Mailbox',
      values: { colorway: 'forest_pine', accentColor: '', postHeight: 1.10, hasWelcomeSign: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gilded Mailbox',
      values: { colorway: 'vintage_brass', accentColor: '', postHeight: 1.65, hasWelcomeSign: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Chibi Midnight Beacon',
      values: { colorway: 'cozy_red', accentColor: '#FF9E2C', postHeight: 1.40, hasWelcomeSign: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Forest Mailbox',
      values: { colorway: 'forest_pine', accentColor: '#FF3B6B', postHeight: 1.50, hasWelcomeSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_wooden_bench',
    'camping_outdoor_lantern',
    'chibi_delivery_letter',
    'rustic_picket_fence'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_red', 'forest_pine', 'vintage_brass'], 'cozy_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.10, 1.65, 1.35);
  const hasWelcomeSign = options.hasWelcomeSign !== undefined ? Boolean(options.hasWelcomeSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasWelcomeSign, openAmount, nightMode, scale: scaleVal
  });

  // 60-30-10 Cozy Palette (Pop Mart Chibi Styling)
  const PALETTES = {
    cozy_red:      { post: '#9C6B3F', box: '#C93B4B', metal: '#4A312C', flag: '#FF9E2C', sign: '#FFF6E5' },
    forest_pine:   { post: '#5A3A22', box: '#2E6F40', metal: '#3A414A', flag: '#FF3B6B', sign: '#EEF5FB' },
    vintage_brass: { post: '#6E4726', box: '#D4A24C', metal: '#4A3A2E', flag: '#2F6FD6', sign: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_red;
  const flagColor = resolveHex(accentColor, pal.flag);

  const S = scaleVal;
  const totalH = postHeight * S;
  const postW = 0.095 * S;
  const postD = 0.095 * S;
  
  // Mailbox Dimensions (Proportionally chunky)
  const mailW = 0.28 * S;
  const mailH = 0.32 * S;
  const mailD = 0.44 * S;
  const roofH = 0.10 * S;
  
  const L = strictLayout({ S, totalH, postW, postD, mailW, mailH, mailD, roofH });

  // PBR Materials using the 5-Tier Roughness Ladder
  const matPostWood = makeMat('mat_mailbox_post', 'wood_natural', { color: pal.post, roughness: 0.78, metalness: 0.02 });
  const matBoxBody  = makeMat('mat_mailbox_box', 'primary_surface', { color: pal.box, roughness: 0.42, metalness: 0.05 }); // Smooth vinyl shell
  const matMetal    = makeMat('mat_mailbox_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85 });
  const matFlag     = makeMat('mat_mailbox_flag', 'emissive_core', {
    color: flagColor, roughness: 0.18, metalness: 0.20,
    emissive: flagColor, emissiveIntensity: nightMode ? 1.20 : 0.15,
    dayEmissive: flagColor, dayEmissiveIntensity: 0.15,
    nightEmissive: flagColor, nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });
  const matSign     = makeMat('mat_mailbox_sign', 'wood_natural', { color: pal.sign, roughness: 0.85, metalness: 0.01 });

  // Dynamic style updates
  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_red;
    const fHex = rHex(applied.accentColor, p.flag);
    if (matByName.mat_mailbox_post) matByName.mat_mailbox_post.color.set(p.post);
    if (matByName.mat_mailbox_box) matByName.mat_mailbox_box.color.set(p.box);
    if (matByName.mat_mailbox_metal) matByName.mat_mailbox_metal.color.set(p.metal);
    if (matByName.mat_mailbox_sign) matByName.mat_mailbox_sign.color.set(p.sign);
    if (matByName.mat_mailbox_flag) {
      matByName.mat_mailbox_flag.color.set(fHex);
      setDayEmissive(matByName.mat_mailbox_flag, fHex, 0.15);
      setNightEmissive(matByName.mat_mailbox_flag, fHex, 1.20);
    }
  });

  // --- 1. Main Post Structure (Chunky Chamfered Base & Post) ---
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.totalH - L.mailH * 0.5, L.postD, 0.018 * S, 1, 2.5));
  const mainPost = markNamedPart(makeMesh('mailbox_post_trunk', postGeo, matPostWood));
  mainPost.position.set(0, (L.totalH - L.mailH * 0.5) * 0.5, 0);
  animGroup.add(mainPost);
  postGeo.dispose();

  // Chunky base plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.8, 0.08 * S, L.postD * 1.8, 0.018 * S, 1, 2.5));
  const plinth = makeMesh('mailbox_plinth', plinthGeo, matPostWood);
  plinth.position.set(0, 0.04 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  // Side strut bracket holding the mailbox shelf cantilever
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.8, 0.22 * S, 0.18 * S, 0.012 * S, 1, 2.5));
  const bracket = makeMesh('mailbox_support_bracket', bracketGeo, matPostWood);
  bracket.position.set(0, L.totalH - L.mailH * 1.1, L.mailD * 0.22);
  bracket.rotation.x = -0.32; // Stylishly tilted support strut
  animGroup.add(bracket);
  bracketGeo.dispose();

  // Shelf base for the mailbox to rest upon
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mailW * 1.1, 0.042 * S, L.mailD * 1.05, 0.010 * S, 1, 2.5));
  const shelf = makeMesh('mailbox_shelf', shelfGeo, matPostWood);
  shelf.position.set(0, L.totalH - L.mailH * 0.54, L.mailD * 0.15);
  animGroup.add(shelf);
  shelfGeo.dispose();

  // --- 2. Mailbox Vinyl Shell Body (Hollow Recessed Cavity) ---
  const mailY = L.totalH;
  const mailZ = L.mailD * 0.15;
  
  // Custom double-walled hollow mailbox using recessed panel
  const boxGeo = makeRecessedPanel(L.mailW, L.mailH, L.mailD, 0.038 * S, L.mailH * 0.82, 0.018 * S, { upAxis: '+y' });
  const boxMesh = markNamedPart(makeMesh('mailbox_box_hull', boxGeo, matBoxBody));
  boxMesh.position.set(0, mailY, mailZ);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  // Vaulted curved roof cap to give it the classic dome shape
  const capGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(L.mailW * 1.01, L.mailW * 1.01, L.roofH, L.mailD * 1.01, L.mailD * 1.01, L.roofH * 0.8, { hollow: true, wallThickness: 0.030 * S }));
  const roofMesh = makeMesh('mailbox_roof', capGeo, matBoxBody);
  roofMesh.position.set(0, mailY + L.mailH * 0.5, mailZ);
  animGroup.add(roofMesh);
  capGeo.dispose();

  // --- 3. Interactive Hinge Door (Opens Forward/Downwards) ---
  const doorHingeY = mailY - L.mailH * 0.44;
  const doorHingeZ = mailZ + L.mailD * 0.5;

  const doorPivot = markNamedPart(mountPivotAtLocal('door_pivot', animGroup, [0, doorHingeY, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 85] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [openAmount * 1.48, 0, 0] });

  // Rounded mailbox door panel with beveled handle
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mailW * 0.94, L.mailH * 0.88, 0.032 * S, 0.016 * S, 1, 2.5));
  const doorMesh = markNamedPart(makeMesh('mailbox_door', doorGeo, matBoxBody));
  doorMesh.position.set(0, L.mailH * 0.44, 0.012 * S);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.024 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const handle = makeMesh('mailbox_door_handle', handleGeo, matMetal);
  handle.position.set(0, L.mailH * 0.72, 0.032 * S);
  doorOffset.add(handle);
  handleGeo.dispose();

  // --- 4. Signal Flag Mechanism (Rotary Joint) ---
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [L.mailW * 0.51, mailY, mailZ + L.mailD * 0.15], {
    role: 'signal_flag',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const flagOffset = makeOffsetGroup(flagPivot, 'flag_rotation_offset', { rot: [0, 0, -openAmount * Math.PI * 0.5] });

  // Stylized flag arm & crest
  const flagArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.22 * S, 0.016 * S, 0.006 * S, 1, 2.0));
  const flagArm = makeMesh('mailbox_flag_arm', flagArmGeo, matMetal);
  flagArm.position.set(0.010 * S, 0.10 * S, 0);
  flagOffset.add(flagArm);
  flagArmGeo.dispose();

  const flagCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.08 * S, 0.12 * S, 0.008 * S, 1, 2.0));
  const flagCrest = makeMesh('mailbox_flag_crest', flagCrestGeo, matFlag);
  flagCrest.position.set(0.010 * S, 0.20 * S, 0.038 * S);
  flagOffset.add(flagCrest);
  flagCrestGeo.dispose();

  // Joint cap rivet
  const jointCapGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.016 * S, 12, 1);
  const jointCap = makeMesh('mailbox_flag_joint', jointCapGeo, matMetal);
  jointCap.rotation.z = Math.PI / 2;
  jointCap.position.set(0.004 * S, 0, 0);
  flagOffset.add(jointCap);

  // --- 5. Asymmetric Welcome Wooden Sign ---
  if (hasWelcomeSign) {
    const signChain1 = makeMesh('sign_chain_l', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matMetal);
    signChain1.position.set(-0.12 * S, L.totalH - L.mailH * 1.25, L.mailD * 0.20);
    animGroup.add(signChain1);

    const signChain2 = makeMesh('sign_chain_r', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matMetal);
    signChain2.position.set(0.12 * S, L.totalH - L.mailH * 1.25, L.mailD * 0.20);
    animGroup.add(signChain2);

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.14 * S, 0.024 * S, 0.010 * S, 1, 2.5));
    const signBoard = makeMesh('mailbox_welcome_sign', signGeo, matSign);
    signBoard.position.set(0, L.totalH - L.mailH * 1.35, L.mailD * 0.20);
    signBoard.rotation.z = 0.04; // Micro-tilt (2.3 degrees) for Cozy Artisan asymmetry
    animGroup.add(signBoard);
    signGeo.dispose();

    // Decal with text graphics for the Welcome Sign
    const matWelcomeText = makeCanvasDecal('mat_mailbox_welcome_text', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.font = 'bold 32px sans-serif';
      ctx2d.fillStyle = '#4A312C';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WELCOME', w * 0.5, h * 0.5, w * 0.85);
    }, { width: 256, height: 128, transparent: true, roughness: 0.80 });

    mountSurfaceDecal('mailbox_sign_label', signBoard, matWelcomeText, [0.32 * S, 0.10 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- 6. Interior Letter (Loot/Affordance packing) ---
  const letterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.012 * S, 0.20 * S, 0.004 * S, 1, 2.0));
  const letter = makeMesh('mailbox_interior_letter', letterGeo, matSign);
  letter.position.set(-0.02 * S, mailY - L.mailH * 0.32, mailZ);
  letter.rotation.y = 0.25; // Placed tilted inside the cavity
  animGroup.add(letter);
  letterGeo.dispose();

  // --- Sockets, Colliders & Finalization ---
  addSocket('interior_socket', animGroup, [0, mailY - L.mailH * 0.34, mailZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  
  addSocket('top_stack', animGroup, [0, mailY + L.mailH * 0.5 + L.roofH, mailZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mailbox_body',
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