// Asset: steel_hand_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged steel hand axe with interchangeable back poll, throat guard & skinned lanyard.
export const meta = {
    id: 'steel_hand_axe',
    name: 'Steel Hand Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'chopping_tool', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'hand_axe', 'hatchet', 'steel', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.06 },
        backPollStyle: { type: 'select', group: 'structure', default: 'hammer_poll', options: ['hammer_poll', 'spike_beak', 'double_bit'] },
        hasLanyardTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Steel Hatchet', values: { rarity: 'rare', accentColor: '', haftLength: 0.56, backPollStyle: 'hammer_poll', hasLanyardTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Camp Woodcutter Axe', values: { rarity: 'common', accentColor: '', haftLength: 0.44, backPollStyle: 'hammer_poll', hasLanyardTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Runed Twin-Bit Axe', values: { rarity: 'epic', accentColor: '', haftLength: 0.68, backPollStyle: 'double_bit', hasLanyardTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember War Hatchet', values: { rarity: 'epic', accentColor: '#FF6B00', haftLength: 0.58, backPollStyle: 'spike_beak', hasLanyardTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armor-Breaker Beak Axe', values: { rarity: 'rare', accentColor: '#D4A24C', haftLength: 0.52, backPollStyle: 'spike_beak', hasLanyardTassel: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['dwarf_blacksmith_hero', 'wooden_buckler_shield', 'blacksmith_forge_anvil', 'forged_war_hammer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.44, 0.68, 0.56);
    const backPollStyle = pick(options.backPollStyle, ['hammer_poll', 'spike_beak', 'double_bit'], 'hammer_poll');
    const hasLanyardTassel = options.hasLanyardTassel !== undefined ? Boolean(options.hasLanyardTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, backPollStyle, hasLanyardTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { steel: '#B4C0CC', forged: '#48505C', brass: '#8D95A2', wood: '#96653C', leather: '#563722', tassel: '#6E4726', glow: '#FF9E2C' },
        rare: { steel: '#C8D4E0', forged: '#3E4652', brass: '#D4A24C', wood: '#8A5630', leather: '#4C2E1B', tassel: '#B83A3A', glow: '#FF8A2B' },
        epic: { steel: '#DCE6F0', forged: '#2E3440', brass: '#E0B25A', wood: '#6B3E22', leather: '#3B2318', tassel: '#C93B4B', glow: '#FF6B00' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLenVal = 0.22 * S;
    const upperHaftLenVal = Math.max(0.18, haftLength - 0.22) * S;
    const L = strictLayout({
        S,
        gripLen: gripLenVal,
        rGrip: 0.025 * S,
        upperHaftLen: upperHaftLenVal,
        rHaftMidX: 0.019 * S,
        rHaftMidZ: 0.025 * S,
        rHaftTopX: 0.022 * S,
        rHaftTopZ: 0.032 * S,
        eyeThickX: 0.068 * S,
        eyeH: 0.118 * S,
        eyeDepthZ: 0.092 * S,
        bladeReachZ: 0.205 * S,
        bladeThickX: 0.044 * S,
        edgeThickX: 0.024 * S,
        rRivet: 0.0095 * S
    });

    const matSteel = makeMat('mat_axe_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matForged = makeMat('mat_axe_forged', 'primary_surface', {
        color: pal.forged, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_axe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_axe_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_axe_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_steel) matByName.mat_axe_steel.color.set(p.steel);
        if (matByName.mat_axe_forged) matByName.mat_axe_forged.color.set(p.forged);
        if (matByName.mat_axe_brass) matByName.mat_axe_brass.color.set(p.brass);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_leather) matByName.mat_axe_leather.color.set(p.leather);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_ember) {
            matByName.mat_axe_ember.color.set(g);
            setDayEmissive(matByName.mat_axe_ember, g, 0.28);
            setNightEmissive(matByName.mat_axe_ember, g, 1.45);
        }
    });

    // 1. Ergonomic Sculpted Grip & Pommel (centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Curved Hickory Upper Haft (ergonomic S-swell from grip top into axe eye)
    const haftStartY = gripRes.topY - 0.018 * S;
    const headCenterY = gripRes.topY + L.upperHaftLen;
    const headTopY = headCenterY + L.eyeH * 0.5;
    const haftTipY = headTopY + 0.022 * S;

    const haftGeo = makeLoftSurface([
        [0, haftStartY, 0],
        [0, haftStartY + L.upperHaftLen * 0.34, -0.012 * S],
        [0, haftStartY + L.upperHaftLen * 0.68, -0.008 * S],
        [0, headCenterY - 0.035 * S, 0],
        [0, haftTipY, 0]
    ], [
        { t: 0.0, profile: 'circle', scaleX: L.rHaftMidX * 1.05, scaleY: L.rHaftMidZ * 1.02 },
        { t: 0.35, profile: 'circle', scaleX: L.rHaftMidX * 0.94, scaleY: L.rHaftMidZ * 0.98 },
        { t: 0.72, profile: 'circle', scaleX: L.rHaftMidX * 1.08, scaleY: L.rHaftMidZ * 1.16 },
        { t: 0.90, profile: 'circle', scaleX: L.rHaftTopX, scaleY: L.rHaftTopZ },
        { t: 1.0, profile: 'circle', scaleX: L.rHaftTopX * 0.92, scaleY: L.rHaftTopZ * 0.92 }
    ], { tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const haftMesh = markNamedPart(makeMesh('axe_upper_haft', haftGeo, matWood));
    animGroup.add(haftMesh);
    haftGeo.dispose();

    // Leather overstrike guard wrapped around the throat below the axe head
    const throatBotY = headCenterY - L.eyeH * 0.5 - 0.095 * S;
    const throatTopY = headCenterY - L.eyeH * 0.5 - 0.006 * S;
    const throatWrapGeo = wrapRibbonOnSurface(
        (_y, t) => L.rHaftTopZ * (0.86 + 0.14 * t),
        throatBotY, throatTopY,
        { turns: 4.5, samples: 44, thickness: 0.007 * S, width: 0.018 * S, embed: 0.003 * S, profile: 'strap' }
    );
    const throatWrap = markNamedPart(makeMesh('axe_throat_wrap', throatWrapGeo, matLeather));
    animGroup.add(throatWrap);
    throatWrapGeo.dispose();

    // Forged steel throat collar + rivets
    const throatCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.eyeThickX * 0.84, 0.036 * S, L.eyeDepthZ * 0.86, 0.009 * S, 2, 2.4
    ), 0.12);
    const throatCollar = markNamedPart(makeMesh('axe_throat_collar', throatCollarGeo, matBrass));
    throatCollar.position.set(0, headCenterY - L.eyeH * 0.5 - 0.012 * S, 0);
    animGroup.add(throatCollar);
    throatCollarGeo.dispose();

    // 3. Axe Head Assembly Group (Eye, Langets, Forged Blade, Honed Edge, Fullers & Back Poll)
    const headGroup = markNamedPart(makeGroup('axe_head_group'));
    headGroup.position.set(0, headCenterY, 0);
    animGroup.add(headGroup);

    // Eye Core Sleeve
    const eyeHalfZ = L.eyeDepthZ * 0.5;
    const eyeHalfY = L.eyeH * 0.5;
    const eyeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-eyeHalfZ, -eyeHalfY * 0.92],
        [eyeHalfZ, -eyeHalfY],
        [eyeHalfZ * 1.12, 0],
        [eyeHalfZ, eyeHalfY],
        [-eyeHalfZ, eyeHalfY * 0.94],
        [-eyeHalfZ * 1.08, 0]
    ], L.eyeThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const eyeMesh = markNamedPart(makeMesh('axe_eye_core', eyeGeo, matForged));
    headGroup.add(eyeMesh);
    eyeGeo.dispose();

    // Top steel wedge cap sealing the haft inside the eye
    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rHaftTopX * 2.15, 0.022 * S, L.rHaftTopZ * 2.05, 0.006 * S, 2, 2.3
    ), 0.14);
    const wedgeMesh = makeMesh('axe_haft_wedge', wedgeGeo, matSteel);
    wedgeMesh.position.set(0, eyeHalfY + 0.016 * S, 0);
    headGroup.add(wedgeMesh);
    wedgeGeo.dispose();

    // Side Langet Straps reinforcing the eye-to-haft junction
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.135 * S, 0.036 * S, 0.004 * S, 2, 2.3), 0.12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const strap = makeMesh(`axe_langet_${tag}`, langetGeo, matForged);
        strap.position.set(sx * (L.eyeThickX * 0.44), -eyeHalfY - 0.042 * S, 0);
        headGroup.add(strap);

        for (let i = 0; i < 2; i++) {
            const riv = makeMesh(`axe_langet_rivet_${tag}_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.eyeThickX * 0.49), -eyeHalfY - (0.028 + i * 0.048) * S, 0);
            headGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // Primary Forged Steel Blade Cheek (+Z bearded silhouette)
    const bZ = L.bladeReachZ;
    const bladeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [eyeHalfZ * 0.55, -eyeHalfY * 0.72],
        [bZ * 0.56, -eyeHalfY * 1.12],
        [bZ * 0.82, -eyeHalfY * 1.48],
        [bZ * 0.90, -eyeHalfY * 0.42],
        [bZ * 0.92, eyeHalfY * 0.52],
        [bZ * 0.82, eyeHalfY * 1.24],
        [bZ * 0.46, eyeHalfY * 0.98],
        [eyeHalfZ * 0.55, eyeHalfY * 0.78]
    ], L.bladeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
    const bladeBodyMesh = markNamedPart(makeMesh('axe_blade_cheek', bladeBodyGeo, matForged));
    headGroup.add(bladeBodyMesh);
    bladeBodyGeo.dispose();

    // Bright Honed Cutting Edge Bevel (+Z outer crescent)
    const bladeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [bZ * 0.72, -eyeHalfY * 1.38],
        [bZ * 0.94, -eyeHalfY * 1.56],
        [bZ * 1.06, -eyeHalfY * 0.55],
        [bZ * 1.08, eyeHalfY * 0.56],
        [bZ * 0.94, eyeHalfY * 1.32],
        [bZ * 0.72, eyeHalfY * 1.12]
    ], L.edgeThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);
    const bladeEdgeMesh = markNamedPart(makeMesh('axe_blade_edge', bladeEdgeGeo, matSteel));
    headGroup.add(bladeEdgeMesh);
    bladeEdgeGeo.dispose();

    // Recessed Cheek Fullers & Reinforcing Brass Collar Ribs (+X / -X)
    const fullerLGeo = makeRecessedPanel(0.014 * S, 0.068 * S, 0.072 * S, 0.011 * S, 0.008 * S, 0.003 * S, { upAxis: '+x' });
    const fullerL = makeMesh('axe_blade_fuller_l', fullerLGeo, matSteel);
    fullerL.position.set(L.bladeThickX * 0.5 + 0.001 * S, -0.004 * S, bZ * 0.54);
    headGroup.add(fullerL);
    fullerLGeo.dispose();

    const fullerRGeo = makeRecessedPanel(0.014 * S, 0.068 * S, 0.072 * S, 0.011 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' });
    const fullerR = makeMesh('axe_blade_fuller_r', fullerRGeo, matSteel);
    fullerR.position.set(-L.bladeThickX * 0.5 - 0.001 * S, -0.004 * S, bZ * 0.54);
    headGroup.add(fullerR);
    fullerRGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, 0.078 * S, 0.004 * S, 2, 2.3), 0.14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rib = makeMesh(`axe_cheek_rib_${tag}`, ribGeo, matBrass);
        rib.position.set(sx * (L.eyeThickX * 0.44), 0.004 * S, eyeHalfZ * 0.85);
        headGroup.add(rib);

        const eyeRiv = makeMesh(`axe_eye_rivet_${tag}`, rivetGeo, matSteel);
        eyeRiv.position.set(sx * (L.eyeThickX * 0.51), 0.004 * S, 0);
        headGroup.add(eyeRiv);
    }
    ribGeo.dispose();

    // Foundry Maker's Mark & Rune Stamp Decal on both cheeks
    const stampMat = makeCanvasDecal('mat_axe_foundry_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12);
        ctx2d.lineTo(w * 0.86, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.lineTo(w * 0.14, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.68, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.32, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.35,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('axe_stamp_l', fullerL, stampMat, [0.044 * S, 0.044 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: headGroup });
    mountSurfaceDecal('axe_stamp_r', fullerR, stampMat, [0.044 * S, 0.044 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: headGroup });

    // 4. Configurable Back Poll (-Z Structure Knob)
    if (backPollStyle === 'hammer_poll') {
        const pollCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.86, L.eyeH * 0.72, 0.036 * S, 0.008 * S, 2, 2.3), 0.12);
        const pollCollar = makeMesh('axe_poll_collar', pollCollarGeo, matBrass);
        pollCollar.position.set(0, 0, -eyeHalfZ - 0.012 * S);
        headGroup.add(pollCollar);
        pollCollarGeo.dispose();

        const pollBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.94, L.eyeH * 0.78, 0.064 * S, 0.011 * S, 2, 2.4), 0.15);
        const pollBlock = markNamedPart(makeMesh('axe_hammer_poll', pollBlockGeo, matForged));
        pollBlock.position.set(0, 0, -eyeHalfZ - 0.052 * S);
        headGroup.add(pollBlock);
        pollBlockGeo.dispose();

        const strikeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.82, L.eyeH * 0.66, 0.018 * S, 0.005 * S, 2, 2.3), 0.16);
        const strikeCap = makeMesh('axe_poll_strike_face', strikeCapGeo, matSteel);
        strikeCap.position.set(0, 0, -eyeHalfZ - 0.086 * S);
        headGroup.add(strikeCap);
        strikeCapGeo.dispose();

        for (const sx of [-1, 1]) {
            const pRiv = makeMesh(`axe_poll_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            pRiv.position.set(sx * (L.eyeThickX * 0.48), 0, -eyeHalfZ - 0.052 * S);
            headGroup.add(pRiv);
        }
    } else if (backPollStyle === 'spike_beak') {
        const spikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eyeThickX * 0.84, L.eyeH * 0.66, 0.032 * S, 0.008 * S, 2, 2.3), 0.12);
        const spikeCollar = makeMesh('axe_spike_collar', spikeCollarGeo, matBrass);
        spikeCollar.position.set(0, 0.004 * S, -eyeHalfZ - 0.010 * S);
        headGroup.add(spikeCollar);
        spikeCollarGeo.dispose();

        const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-eyeHalfZ * 0.7, -eyeHalfY * 0.42],
            [-bZ * 0.72, -eyeHalfY * 0.24],
            [-bZ * 0.96, -eyeHalfY * 0.62],
            [-bZ * 0.82, eyeHalfY * 0.18],
            [-eyeHalfZ * 0.7, eyeHalfY * 0.48]
        ], L.bladeThickX * 0.76, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);
        const beakMesh = markNamedPart(makeMesh('axe_spike_beak', beakGeo, matSteel));
        headGroup.add(beakMesh);
        beakGeo.dispose();

        const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.088 * S, 0.005 * S, 2, 2.3), 0.14);
        const spineMesh = makeMesh('axe_spike_spine', spineGeo, matForged);
        spineMesh.position.set(0, eyeHalfY * 0.24, -eyeHalfZ - 0.048 * S);
        spineMesh.rotation.x = 0.22;
        headGroup.add(spineMesh);
        spineGeo.dispose();
    } else {
        const rearBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-eyeHalfZ * 0.55, -eyeHalfY * 0.72],
            [-bZ * 0.52, -eyeHalfY * 1.04],
            [-bZ * 0.78, -eyeHalfY * 1.28],
            [-bZ * 0.86, 0],
            [-bZ * 0.78, eyeHalfY * 1.24],
            [-bZ * 0.46, eyeHalfY * 0.96],
            [-eyeHalfZ * 0.55, eyeHalfY * 0.76]
        ], L.bladeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.16);
        const rearBody = markNamedPart(makeMesh('axe_rear_blade_cheek', rearBodyGeo, matForged));
        headGroup.add(rearBody);
        rearBodyGeo.dispose();

        const rearEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-bZ * 0.68, -eyeHalfY * 1.20],
            [-bZ * 0.88, -eyeHalfY * 1.36],
            [-bZ * 0.98, 0],
            [-bZ * 0.88, eyeHalfY * 1.32],
            [-bZ * 0.68, eyeHalfY * 1.14]
        ], L.edgeThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.18);
        const rearEdge = markNamedPart(makeMesh('axe_rear_blade_edge', rearEdgeGeo, matSteel));
        headGroup.add(rearEdge);
        rearEdgeGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const rFullGeo = makeRecessedPanel(0.014 * S, 0.060 * S, 0.064 * S, 0.010 * S, 0.007 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
            const rFull = makeMesh(`axe_rear_fuller_${tag}`, rFullGeo, matSteel);
            rFull.position.set(sx * (L.bladeThickX * 0.5 + 0.001 * S), 0, -bZ * 0.50);
            headGroup.add(rFull);
            rFullGeo.dispose();
        }
    }
    rivetGeo.dispose();

    // 5. Crown Socket & Forge-Ember Core Pivot
    const crownSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.044 * S, 0.007 * S, 2, 2.3), 0.14);
    const crownSocket = makeMesh('axe_crown_socket', crownSocketGeo, matBrass);
    crownSocket.position.set(0, eyeHalfY + 0.028 * S, 0);
    headGroup.add(crownSocket);
    crownSocketGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headTopY + 0.056 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('axe_forge_ember_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    // 6. Optional Pommel Ring & Skinned Leather/Cloth Lanyard Tassel
    if (hasLanyardTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_lanyard_tassel', [
            [0, 0, 0], [0.006 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.135 * S, -0.014 * S]
        ], [0.013 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headCenterY + eyeHalfY * 0.45, bZ * 1.06], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_axe_head', type: 'box', parentNode: headGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}