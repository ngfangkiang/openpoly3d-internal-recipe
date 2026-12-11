// Asset: camping_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z bit)
export const meta = {
    id: 'camping_axe',
    name: 'Timberline Camping Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'equippable_tool', 'lanyard_sway'],
    sceneTags: ['weapon', 'axe', 'hatchet', 'camping', 'outdoor', 'survival', 'tool', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'hickory', options: ['hickory', 'walnut', 'birch_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.84, step: 0.06 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.17, max: 0.28, step: 0.02 },
        hasParacordLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hickory Camp Hatchet', values: { woodFinish: 'hickory', accentColor: '', handleLength: 0.64, bladeWidth: 0.22, hasParacordLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pocket Axe', values: { woodFinish: 'birch_ranger', accentColor: '', handleLength: 0.48, bladeWidth: 0.17, hasParacordLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Forest Felling Axe', values: { woodFinish: 'walnut', accentColor: '', handleLength: 0.84, bladeWidth: 0.28, hasParacordLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Campfire Ember Axe', values: { woodFinish: 'walnut', accentColor: '#FF9E2C', handleLength: 0.68, bladeWidth: 0.22, hasParacordLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranger Bearded Axe', values: { woodFinish: 'birch_ranger', accentColor: '#3B8C5A', handleLength: 0.56, bladeWidth: 0.26, hasParacordLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['camp_lantern', 'hiking_backpack', 'campfire_log_pit', 'survival_canteen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLoftSurface, makeBeveledExtrude,
        makeRoundedBox, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['hickory', 'walnut', 'birch_ranger'], 'hickory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.48, 0.84, 0.64);
    const bladeWidth = clamp(options.bladeWidth, 0.17, 0.28, 0.22);
    const hasParacordLanyard = options.hasParacordLanyard !== undefined ? Boolean(options.hasParacordLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, handleLength, bladeWidth, hasParacordLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        hickory: { wood: '#9C6B3F', leather: '#5A3A22', cord: '#C93B4B', stripe: '#C93B4B', glow: '#FF9E2C', brass: '#D4A24C' },
        walnut: { wood: '#6E4726', leather: '#432A18', cord: '#D48A2C', stripe: '#E2C285', glow: '#FF9E2C', brass: '#D4A24C' },
        birch_ranger: { wood: '#C8A274', leather: '#563924', cord: '#3B8C5A', stripe: '#3B8C5A', glow: '#00E5FF', brass: '#C49A48' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.hickory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftBotY = -0.175 * S;
    const haftTopY = haftBotY + handleLength * S;
    const headCenterY = haftTopY - 0.068 * S;
    const L = strictLayout({
        S,
        haftBotY,
        haftTopY,
        headCenterY,
        rGrip: 0.025 * S,
        gripHalfH: 0.092 * S,
        headThickX: 0.066 * S,
        bitThickX: 0.034 * S,
        eyeW: 0.072 * S,
        eyeH: 0.108 * S,
        eyeD: 0.088 * S,
        bladeReachZ: bladeWidth * S,
        bladeH: (0.145 + (bladeWidth - 0.17) * 0.42) * S,
        pollReachZ: 0.078 * S,
        rRivet: 0.0085 * S,
        rBolt: 0.0115 * S,
        rGrommet: 0.016 * S,
        rBead: 0.013 * S
    });

    const matBlade = makeMat('mat_axe_blade', 'metal_hardware', {
        color: '#D0DAE4', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
    });
    const matForged = makeMat('mat_axe_forged', 'metal_hardware', {
        color: '#3A414A', roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_axe_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matCord = makeMat('mat_axe_paracord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_axe_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.62, metalness: 0.04
    });
    const matEmber = makeMat('mat_axe_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.hickory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_leather) matByName.mat_axe_leather.color.set(p.leather);
        if (matByName.mat_axe_paracord) matByName.mat_axe_paracord.color.set(p.cord);
        if (matByName.mat_axe_stripe) matByName.mat_axe_stripe.color.set(p.stripe);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_ember) {
            matByName.mat_axe_ember.color.set(g);
            setDayEmissive(matByName.mat_axe_ember, g, 0.25);
            setNightEmissive(matByName.mat_axe_ember, g, 1.45);
        }
    });

    // Layer 1: Sculpted S-curved hickory haft & ergonomic wrapped grip
    const haftSpan = L.haftTopY - L.haftBotY;
    const haftPath = [
        [0, L.haftBotY, -0.016 * S],
        [0, L.haftBotY + 0.055 * S, -0.004 * S],
        [0, -L.gripHalfH, 0],
        [0, 0, 0],
        [0, L.gripHalfH, 0.002 * S],
        [0, L.haftBotY + haftSpan * 0.62, -0.008 * S],
        [0, L.headCenterY - 0.08 * S, -0.004 * S],
        [0, L.haftTopY, 0]
    ];
    const haftStations = [
        { t: 0.00, profile: 'circle', scaleX: L.rGrip * 1.10, scaleY: L.rGrip * 1.48 },
        { t: 0.14, profile: 'circle', scaleX: L.rGrip * 0.96, scaleY: L.rGrip * 1.12 },
        { t: 0.28, profile: 'circle', scaleX: L.rGrip * 0.96, scaleY: L.rGrip * 1.04 },
        { t: 0.44, profile: 'circle', scaleX: L.rGrip * 0.92, scaleY: L.rGrip * 1.06 },
        { t: 0.68, profile: 'circle', scaleX: L.rGrip * 0.88, scaleY: L.rGrip * 1.16 },
        { t: 0.88, profile: 'circle', scaleX: L.rGrip * 1.04, scaleY: L.rGrip * 1.34 },
        { t: 1.00, profile: 'circle', scaleX: L.rGrip * 1.08, scaleY: L.rGrip * 1.38 }
    ];
    const haftGeo = makeLoftSurface(haftPath, haftStations, {
        tubularSeg: 24, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const haftMesh = markNamedPart(makeMesh('axe_haft_main', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    const pommelGeo = makeRoundedBox(L.rGrip * 2.45, 0.044 * S, L.rGrip * 3.35, 0.014 * S, 2, 2.5);
    const pommelMesh = markNamedPart(makeMesh('axe_pommel_foot', pommelGeo, matWood));
    pommelMesh.position.set(0, L.haftBotY + 0.012 * S, -0.018 * S);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.15, 0.018 * S, L.rGrip * 2.95, 0.008 * S, 2, 2.4), 0.12);
    const pommelCap = makeMesh('axe_pommel_plate', pommelCapGeo, matBrass);
    pommelCap.position.set(0, L.haftBotY - 0.006 * S, -0.018 * S);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (_y, t) => L.rGrip * (1.03 + 0.04 * Math.sin(t * Math.PI)),
        -L.gripHalfH, L.gripHalfH,
        { turns: 6, samples: 64, thickness: 0.007 * S, width: 0.022 * S, embed: 0.0025 * S, profile: 'strap' }
    );
    const wrapMesh = markNamedPart(makeMesh('axe_grip_wrap', wrapGeo, matLeather));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.28, 0.020 * S, L.rGrip * 2.48, 0.008 * S, 2, 2.5), 0.12);
    const collarBot = makeMesh('axe_grip_collar_bot', collarGeo, matBrass);
    collarBot.position.set(0, -L.gripHalfH - 0.006 * S, 0);
    animGroup.add(collarBot);
    const collarTop = makeMesh('axe_grip_collar_top', collarGeo, matBrass);
    collarTop.position.set(0, L.gripHalfH + 0.006 * S, 0.002 * S);
    animGroup.add(collarTop);
    collarGeo.dispose();

    const stripeY1 = L.gripHalfH + 0.052 * S;
    const stripeGeo1 = makeRoundedBox(L.rGrip * 2.02, 0.022 * S, L.rGrip * 2.46, 0.008 * S, 2, 2.4);
    const stripe1 = makeMesh('axe_handle_stripe_1', stripeGeo1, matStripe);
    stripe1.position.set(0, stripeY1, -0.002 * S);
    animGroup.add(stripe1);
    stripeGeo1.dispose();

    const stripeGeo2 = makeRoundedBox(L.rGrip * 1.98, 0.014 * S, L.rGrip * 2.42, 0.006 * S, 2, 2.4);
    const stripe2 = makeMesh('axe_handle_stripe_2', stripeGeo2, matBrass);
    stripe2.position.set(0, stripeY1 + 0.026 * S, -0.004 * S);
    animGroup.add(stripe2);
    stripeGeo2.dispose();

    // Layer 2: Leather overstrike guard collar, cinch straps & domed rivets
    const overstrikeY = L.headCenterY - L.eyeH * 0.5 - 0.044 * S;
    const overstrikeGeo = makeRoundedBox(L.rGrip * 2.58, 0.092 * S, L.rGrip * 3.16, 0.014 * S, 2, 2.4, 1.08);
    const overstrikeMesh = markNamedPart(makeMesh('axe_overstrike_guard', overstrikeGeo, matLeather));
    overstrikeMesh.position.set(0, overstrikeY, -0.002 * S);
    animGroup.add(overstrikeMesh);
    overstrikeGeo.dispose();

    const strapGeo = makeRoundedBox(L.rGrip * 2.74, 0.015 * S, L.rGrip * 3.34, 0.006 * S, 2, 2.4);
    const strapBot = makeMesh('axe_overstrike_strap_bot', strapGeo, matForged);
    strapBot.position.set(0, overstrikeY - 0.026 * S, -0.002 * S);
    animGroup.add(strapBot);
    const strapTop = makeMesh('axe_overstrike_strap_top', strapGeo, matForged);
    strapTop.position.set(0, overstrikeY + 0.026 * S, -0.002 * S);
    animGroup.add(strapTop);
    strapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, dy] of [-0.026 * S, 0.026 * S].entries()) {
            const riv = makeMesh(`axe_overstrike_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rGrip * 1.38), overstrikeY + dy, 0.004 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Layer 3: Forged dark-iron eye socket, top wood plug & steel wedge
    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW, L.eyeH, L.eyeD, 0.014 * S, 2, 2.35), 0.12);
    const eyeMesh = markNamedPart(makeMesh('axe_head_eye', eyeGeo, matForged));
    eyeMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(eyeMesh);
    eyeGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeW * 0.90, 0.026 * S, L.eyeD * 0.94, 0.009 * S, 2, 2.4), 0.10);
    const bolsterMesh = makeMesh('axe_eye_bolster', bolsterGeo, matForged);
    bolsterMesh.position.set(0, L.headCenterY - L.eyeH * 0.5 - 0.006 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const plugGeo = makeRoundedBox(L.rGrip * 2.18, 0.024 * S, L.rGrip * 2.78, 0.008 * S, 2, 2.4);
    const plugMesh = makeMesh('axe_top_wood_plug', plugGeo, matWood);
    plugMesh.position.set(0, L.headCenterY + L.eyeH * 0.5 + 0.005 * S, 0);
    animGroup.add(plugMesh);
    plugGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, L.rGrip * 2.35, 0.004 * S, 2, 2.4), 0.14);
    const wedgeMesh = markNamedPart(makeMesh('axe_top_steel_wedge', wedgeGeo, matBrass));
    wedgeMesh.position.set(0, L.headCenterY + L.eyeH * 0.5 + 0.015 * S, 0);
    animGroup.add(wedgeMesh);
    wedgeGeo.dispose();

    // Layer 4: Chunky sculpted axe cheek, bright curved cutting bit, fullers & hammer poll
    const hHalf = L.bladeH * 0.5;
    const cheekPts = [
        [-L.pollReachZ * 0.85, -L.eyeH * 0.38],
        [0.02 * S, -L.eyeH * 0.44],
        [L.bladeReachZ * 0.52, -hHalf * 0.86],
        [L.bladeReachZ * 0.66, -hHalf * 0.78],
        [L.bladeReachZ * 0.68, hHalf * 0.66],
        [L.bladeReachZ * 0.48, hHalf * 0.72],
        [0.015 * S, L.eyeH * 0.46],
        [-L.pollReachZ * 0.85, L.eyeH * 0.40]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.headThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const cheekMesh = markNamedPart(makeMesh('axe_head_body', cheekGeo, matForged));
    cheekMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(cheekMesh);
    cheekGeo.dispose();

    const bitPts = [
        [L.bladeReachZ * 0.44, -hHalf * 0.82],
        [L.bladeReachZ * 0.82, -hHalf * 1.02],
        [L.bladeReachZ * 1.00, -hHalf * 0.54],
        [L.bladeReachZ * 1.04, 0.005 * S],
        [L.bladeReachZ * 0.96, hHalf * 0.56],
        [L.bladeReachZ * 0.74, hHalf * 0.88],
        [L.bladeReachZ * 0.42, hHalf * 0.68]
    ];
    const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitPts, L.bitThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.18);
    const bitMesh = markNamedPart(makeMesh('axe_blade_bit', bitGeo, matBlade));
    bitMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(bitMesh);
    bitGeo.dispose();

    // Recessed fuller panels on both +X and -X cheeks (strictly proud of cheek surface)
    const fullerW = 0.016 * S;
    const fullerH = L.eyeH * 0.54;
    const fullerD = L.bladeReachZ * 0.36;
    const fullerZ = L.bladeReachZ * 0.34;
    const fullerX = L.headThickX * 0.5 + 0.006 * S;
    for (const side of ['+x', '-x']) {
        const sgn = side === '+x' ? 1 : -1;
        const fGeo = makeRecessedPanel(fullerW, fullerH, fullerD, 0.009 * S, 0.007 * S, 0.004 * S, { upAxis: side });
        const fMesh = makeMesh(`axe_cheek_fuller_${sgn > 0 ? 'l' : 'r'}`, fGeo, matBlade);
        fMesh.position.set(sgn * fullerX, L.headCenterY, fullerZ);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    // Rear camp-stake hammer poll (-Z) for rich back-3/4 silhouette
    const pollGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.92, L.eyeH * 0.76, 0.044 * S, 0.011 * S, 2, 2.4), 0.14);
    const pollMesh = markNamedPart(makeMesh('axe_hammer_poll', pollGeo, matForged));
    pollMesh.position.set(0, L.headCenterY, -L.pollReachZ * 0.86);
    animGroup.add(pollMesh);
    pollGeo.dispose();

    const pollCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.74, L.eyeH * 0.58, 0.018 * S, 0.006 * S, 2, 2.5), 0.16);
    const pollCap = makeMesh('axe_hammer_poll_cap', pollCapGeo, matBlade);
    pollCap.position.set(0, L.headCenterY, -L.pollReachZ * 0.86 - 0.022 * S);
    animGroup.add(pollCap);
    pollCapGeo.dispose();

    const beardLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.58, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.4), 0.12);
    const beardLug = makeMesh('axe_beard_lug', beardLugGeo, matBrass);
    beardLug.position.set(0, L.headCenterY - L.eyeH * 0.44, 0.056 * S);
    animGroup.add(beardLug);
    beardLugGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`axe_head_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
        bolt.position.set(sx * (L.eyeW * 0.50), L.headCenterY, 0);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Layer 5: Maker's circular crest decal, localized ember trail-marker core & skinned paracord lanyard
    const emblemMat = makeCanvasDecal('mat_axe_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2A3038';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.74, h * 0.60);
        ctx2d.lineTo(w * 0.26, h * 0.60);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAMP', w * 0.5, h * 0.80, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('axe_cheek_emblem', eyeMesh, emblemMat, [0.054 * S, 0.054 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0], parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY + L.eyeH * 0.28, L.bladeReachZ * 0.30], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.12);
    corePivot.add(makeMesh('axe_ember_core', emberGeo, matEmber, false));
    emberGeo.dispose();

    if (hasParacordLanyard) {
        const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.005 * S, 6, 12);
        const grommetMesh = makeMesh('axe_lanyard_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(0, L.haftBotY - 0.016 * S, -0.022 * S);
        grommetMesh.rotation.y = Math.PI * 0.5;
        animGroup.add(grommetMesh);
        grommetGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.haftBotY - 0.022 * S, -0.022 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('axe_paracord_lanyard', [
            [0, 0, 0],
            [0.008 * S, -0.062 * S, -0.012 * S],
            [0.012 * S, -0.128 * S, -0.020 * S]
        ], [0.0085 * S, 0.0095 * S, 0.0075 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round', tubularSeg: 14, radialSeg: 8
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBead * 1.9, L.rBead * 2.1, L.rBead * 1.9, 0.005 * S, 2, 2.5), 0.14);
        const beadMesh = makeMesh('axe_lanyard_bead', beadGeo, matBrass);
        beadMesh.position.set(...lanyard.tipLocalPos);
        lanyard.tipBone.add(beadMesh);
        beadGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headCenterY + 0.005 * S, L.bladeReachZ * 1.04], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([eyeMesh, cheekMesh, bitMesh, pollMesh], { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}