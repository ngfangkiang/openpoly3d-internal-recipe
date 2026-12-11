// Asset: pirate_captain_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Pirate Captain's Quarterdeck Chair with sliding under-seat stash drawer, ship's wheel crest & gimbal lantern.

export const meta = {
    id: 'pirate_captain_chair',
    name: 'Pirate Captain Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'openable_drawer', 'nautical_prop'],
    sceneTags: ['pirate', 'chair', 'captain_chair', 'furniture', 'nautical', 'wood', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'captain_mahogany', options: ['captain_mahogany', 'driftwood_teal', 'blackbeard_ebony'] },
        seatWidth: { type: 'number', group: 'proportion', default: 0.72, min: 0.62, max: 0.84, step: 0.04 },
        hasHelmCrest: { type: 'boolean', group: 'structure', default: true },
        hasCaptainsGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain Mahogany', values: { colorway: 'captain_mahogany', seatWidth: 0.72, hasHelmCrest: true, hasCaptainsGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Armchair', values: { colorway: 'driftwood_teal', seatWidth: 0.62, hasHelmCrest: false, hasCaptainsGear: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Blackbeard Throne', values: { colorway: 'blackbeard_ebony', seatWidth: 0.84, hasHelmCrest: true, hasCaptainsGear: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Quarterdeck Night Watch', values: { colorway: 'captain_mahogany', seatWidth: 0.76, hasHelmCrest: true, hasCaptainsGear: true, openAmount: 0.4, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Driftwood Navigator', values: { colorway: 'driftwood_teal', seatWidth: 0.76, hasHelmCrest: false, hasCaptainsGear: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_captains_desk', 'pirate_treasure_chest', 'nautical_globe_stand', 'pirate_tavern_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['captain_mahogany', 'driftwood_teal', 'blackbeard_ebony'], 'captain_mahogany');
    const seatWidth = clamp(options.seatWidth, 0.62, 0.84, 0.72);
    const hasHelmCrest = options.hasHelmCrest !== undefined ? Boolean(options.hasHelmCrest) : true;
    const hasCaptainsGear = options.hasCaptainsGear !== undefined ? Boolean(options.hasCaptainsGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, seatWidth, hasHelmCrest, hasCaptainsGear, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        captain_mahogany: {
            wood: '#6A3D22', woodDark: '#4B2A16', leather: '#9E2A35',
            brass: '#D4A24C', iron: '#383F49', rope: '#C9AD7F',
            parchment: '#EAD8B1', glow: '#FF9E2C', glass: '#9FD8F0'
        },
        driftwood_teal: {
            wood: '#7E7265', woodDark: '#574E45', leather: '#265D66',
            brass: '#C49246', iron: '#343B44', rope: '#D2C09B',
            parchment: '#E6D9BD', glow: '#00E5FF', glass: '#AEE4F5'
        },
        blackbeard_ebony: {
            wood: '#3A312C', woodDark: '#26201D', leather: '#5E2438',
            brass: '#E2B34B', iron: '#2B3038', rope: '#BFA57A',
            parchment: '#DFCBA3', glow: '#FF6B35', glass: '#98C9DF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.captain_mahogany;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

    const seatW = seatWidth * S;
    const seatD = 0.62 * S;
    const seatFrameY = 0.39 * S;
    const cushionH = 0.085 * S;
    const seatTopY = seatFrameY + cushionH * 0.82;
    const legInsetX = 0.055 * S;
    const legInsetZ = 0.055 * S;
    const legX = seatW * 0.5 - legInsetX;
    const legZ = seatD * 0.5 - legInsetZ;
    const apronH = 0.125 * S;
    const apronCenterY = seatFrameY - 0.015 * S - apronH * 0.5;
    const backTopY = 1.14 * S;
    const armY = seatTopY + 0.21 * S;

    const L = strictLayout({
        S, seatW, seatD, seatFrameY, cushionH, seatTopY,
        legX, legZ, apronH, apronCenterY, backTopY, armY,
        drawerW: seatW - 0.24 * S,
        drawerH: 0.095 * S,
        drawerD: seatD - 0.15 * S,
        drawerStroke: 0.24 * S,
        backTiltRad: -0.09,
        stileW: 0.068 * S,
        rMedallion: 0.088 * S,
        hasHelmCrest,
        hasCaptainsGear
    });

    const matWood = makeMat('mat_pirate_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_pirate_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_pirate_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_pirate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_pirate_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRope = makeMat('mat_pirate_rope', 'secondary_trim', {
        color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matParchment = makeMat('mat_pirate_parchment', 'secondary_trim', {
        color: pal.parchment, roughness: 0.84, metalness: 0.0
    });
    const matGlass = makeMat('mat_pirate_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pirate_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pirate_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B2314';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#E6B852'; ctx.lineWidth = w * 0.045;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#F2C96B';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? r * 0.72 : r * 0.46;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
            ctx.lineTo(cx + Math.cos(ang + 0.22) * r * 0.16, cy + Math.sin(ang + 0.22) * r * 0.16);
            ctx.lineTo(cx + Math.cos(ang - 0.22) * r * 0.16, cy + Math.sin(ang - 0.22) * r * 0.16);
            ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#FFF3D1';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2); ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.48 });

    const matRearPlaque = makeCanvasDecal('mat_pirate_rear_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#C9963B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5E3D12'; ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2E1A08';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAPT. QUARTERS', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.captain_mahogany;
        if (matByName.mat_pirate_wood) matByName.mat_pirate_wood.color.set(p.wood);
        if (matByName.mat_pirate_wood_dark) matByName.mat_pirate_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pirate_leather) matByName.mat_pirate_leather.color.set(p.leather);
        if (matByName.mat_pirate_brass) matByName.mat_pirate_brass.color.set(p.brass);
        if (matByName.mat_pirate_iron) matByName.mat_pirate_iron.color.set(p.iron);
        if (matByName.mat_pirate_rope) matByName.mat_pirate_rope.color.set(p.rope);
        if (matByName.mat_pirate_glow) {
            matByName.mat_pirate_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_pirate_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_pirate_glow, p.glow, 1.65);
        }
    });

    // 1. Turned Legs, Brass Ferrules & Continuous H-Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.030 * S, 0.055 * S], [0.025 * S, 0.12 * S],
        [0.038 * S, 0.22 * S], [0.032 * S, 0.30 * S], [0.042 * S, L.seatFrameY + 0.015 * S],
        [0, L.seatFrameY + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.032 * S, 0.058 * S], [0.029 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tagZ = sz > 0 ? 'f' : 'b';
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tagX}_${tagZ}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`chair_ferrule_${tagX}_${tagZ}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `chair_stretcher_side_${tagX}`,
            [sx * L.legX, 0.14 * S, -L.legZ],
            [sx * L.legX, 0.14 * S, L.legZ],
            0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
        );
    }
    makeStrutBetween(
        'chair_stretcher_rear',
        [-L.legX, 0.14 * S, -L.legZ],
        [L.legX, 0.14 * S, -L.legZ],
        0.019 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
    );
    makeStrutBetween(
        'chair_stretcher_mid',
        [-L.legX, 0.14 * S, -0.02 * S],
        [L.legX, 0.14 * S, -0.02 * S],
        0.017 * S, matIron, { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Under-Seat Apron Box, Rear Wainscot & Corner Iron Brackets
    const sideApronGeo = makeRoundedBox(0.038 * S, L.apronH, L.seatD - 0.12 * S, 0.008 * S, 2, smoothVal);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_side_${tag}`, sideApronGeo, matWood);
        sideApron.position.set(sx * (L.legX - 0.004 * S), L.apronCenterY, 0);
        animGroup.add(sideApron);
    }
    sideApronGeo.dispose();

    const rearApron = markNamedPart(makeMesh(
        'chair_apron_rear',
        makeRecessedPanel(L.seatW - 0.12 * S, L.apronH, 0.042 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearApron.position.set(0, L.apronCenterY, -L.legZ);
    animGroup.add(rearApron);

    const floorTray = makeMesh(
        'chair_drawer_floor',
        makeRoundedBox(L.seatW - 0.14 * S, 0.022 * S, L.seatD - 0.14 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    floorTray.position.set(0, L.apronCenterY - L.apronH * 0.5 + 0.011 * S, -0.01 * S);
    animGroup.add(floorTray);

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.056 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const brk = makeMesh(`chair_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
            brk.position.set(sx * (L.legX + 0.006 * S), L.apronCenterY + 0.024 * S, sz * (L.legZ + 0.006 * S));
            animGroup.add(brk);
        }
    }
    bracketGeo.dispose();

    // 3. Sliding Under-Seat Captain's Stash Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_stash_pivot',
        animGroup,
        [0, L.apronCenterY + 0.006 * S, L.legZ],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_stash_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'chair_stash_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'chair_stash_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, smoothVal)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const pullPlate = makeMesh(
        'chair_drawer_pull_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    pullPlate.position.set(0, 0, 0.022 * S);

    const pullRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 16);
    const pullRing = makeMesh('chair_drawer_pull_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, -0.008 * S, 0.032 * S);
    pullRing.rotation.x = 0.25;
    pullRingGeo.dispose();

    // Hidden Treasure inside Stash Drawer: Gold Doubloon Stack & Rolled Map
    const coinStackGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const coinStackA = makeMesh('chair_stash_coins_a', coinStackGeo, matBrass);
    coinStackA.position.set(-L.drawerW * 0.22, -L.drawerH * 0.24, -L.drawerD * 0.35);
    const coinStackB = makeMesh('chair_stash_coins_b', coinStackGeo, matBrass);
    coinStackB.position.set(-L.drawerW * 0.14, -L.drawerH * 0.24, -L.drawerD * 0.44);
    coinStackB.scale.set(0.92, 0.72, 0.92);
    coinStackGeo.dispose();

    const mapScrollGeo = makeLatheProfile([
        [0, -0.085 * S], [0.018 * S, -0.085 * S], [0.018 * S, 0.085 * S], [0, 0.085 * S]
    ], 10);
    const mapScroll = makeMesh('chair_stash_map_scroll', mapScrollGeo, matParchment);
    mapScroll.position.set(L.drawerW * 0.16, -L.drawerH * 0.12, -L.drawerD * 0.42);
    mapScroll.rotation.set(0, 0.28, Math.PI * 0.5);
    mapScrollGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, pullPlate, pullRing, coinStackA, coinStackB, mapScroll);

    // 4. Sculpted Seat Frame & Plump Tufted Leather Cushion
    const seatFrame = markNamedPart(makeMesh(
        'chair_seat_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, 0.044 * S, L.seatD, 0.014 * S, 2, smoothVal)),
        matWood
    ));
    seatFrame.position.set(0, L.seatFrameY, 0);
    animGroup.add(seatFrame);

    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.seatW - 0.055 * S, L.cushionH, L.seatD - 0.065 * S, 0.038 * S, 3, 2.2),
        matLeather
    ));
    seatCushion.position.set(0, L.seatFrameY + L.cushionH * 0.42, 0.012 * S);
    animGroup.add(seatCushion);

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const u = -0.38 + (i / 5) * 0.76;
        const stud = makeMesh(`chair_seat_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(u * L.seatW, L.seatFrameY + 0.018 * S, L.seatD * 0.5 - 0.006 * S);
        animGroup.add(stud);
    }

    // 5. High-Backed Captain's Backrest (Stiles, Wainscot Back, Tufted Cushion & Rear Plaque)
    const backGroup = makeOffsetGroup(animGroup, 'chair_backrest_assembly', {
        pos: [0, L.seatFrameY, -L.legZ],
        rot: [L.backTiltRad, 0, 0]
    });
    const backH = L.backTopY - L.seatFrameY;

    const stileGeo = makeRoundedBox(L.stileW, backH, 0.064 * S, 0.016 * S, 2, smoothVal);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.022 * S, 0.025 * S], [0.040 * S, 0.065 * S],
        [0.036 * S, 0.095 * S], [0.014 * S, 0.118 * S], [0, 0.128 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`chair_back_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sx * L.legX, backH * 0.5, 0);
        const finial = makeMesh(`chair_back_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sx * L.legX, backH - 0.006 * S, 0);
        backGroup.add(stile, finial);
    }
    stileGeo.dispose();
    finialGeo.dispose();

    const innerBackW = L.legX * 2 - L.stileW * 0.7;
    const lowerRail = makeMesh(
        'chair_back_rail_lower',
        makeRoundedBox(innerBackW + 0.03 * S, 0.072 * S, 0.048 * S, 0.012 * S, 2, smoothVal),
        matWood
    );
    lowerRail.position.set(0, 0.12 * S, 0);

    const upperRail = makeMesh(
        'chair_back_rail_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(innerBackW + 0.04 * S, 0.088 * S, 0.056 * S, 0.015 * S, 2, smoothVal)),
        matWood
    );
    upperRail.position.set(0, backH - 0.055 * S, 0);

    const backPanel = markNamedPart(makeMesh(
        'chair_back_wainscot',
        makeRecessedPanel(innerBackW, backH - 0.22 * S, 0.044 * S, 0.042 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    backPanel.position.set(0, backH * 0.50, -0.004 * S);

    const backCushion = markNamedPart(makeMesh(
        'chair_back_cushion',
        makeRoundedBox(innerBackW - 0.055 * S, backH - 0.26 * S, 0.078 * S, 0.034 * S, 3, 2.2),
        matLeather
    ));
    backCushion.position.set(0, backH * 0.50, 0.036 * S);

    // Back 3/4 Structural Iron Straps & Brass Nameplate
    for (const sy of [-1, 1]) {
        const strap = makeMesh(
            `chair_back_iron_strap_${sy > 0 ? 'top' : 'bot'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(innerBackW + 0.08 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matIron
        );
        strap.position.set(0, backH * 0.50 + sy * (backH * 0.28), -0.032 * S);
        backGroup.add(strap);
    }

    const rearPlaqueFrame = makeMesh(
        'chair_rear_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.088 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    backGroup.add(lowerRail, upperRail, backPanel, backCushion, rearPlaqueFrame);
    mountOnBounds(rearPlaqueFrame, upperRail, '-z', 0.004 * S, [0, 0, 0], backGroup);
    mountSurfaceDecal('chair_rear_plaque_decal', rearPlaqueFrame, matRearPlaque, [0.21 * S, 0.072 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    // 6. Optional Grand Ship's Wheel Crown Crest & Compass Medallion
    if (L.hasHelmCrest) {
        const crestPts = [
            [-innerBackW * 0.46, 0], [innerBackW * 0.46, 0],
            [innerBackW * 0.38, 0.11 * S], [innerBackW * 0.16, 0.17 * S],
            [0, 0.19 * S], [-innerBackW * 0.16, 0.17 * S], [-innerBackW * 0.38, 0.11 * S]
        ];
        const crestArch = markNamedPart(makeMesh(
            'chair_helm_crest_arch',
            bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S })),
            matWood
        ));
        crestArch.position.set(0, backH - 0.025 * S, 0);
        backGroup.add(crestArch);

        const rWheel = 0.155 * S;
        const wheelCenterY = backH + 0.045 * S;
        const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.016 * S, 10, 24, Math.PI * 1.15);
        const wheelRim = makeMesh('chair_helm_wheel_rim', wheelRimGeo, matWoodDark);
        wheelRim.position.set(0, wheelCenterY, 0.004 * S);
        wheelRim.rotation.z = -Math.PI * 0.075;
        backGroup.add(wheelRim);
        wheelRimGeo.dispose();

        const spokeGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.015 * S, rWheel * 0.72],
            [0.018 * S, rWheel + 0.036 * S], [0.010 * S, rWheel + 0.056 * S], [0, rWheel + 0.062 * S]
        ], 8);
        for (let i = 0; i < 5; i++) {
            const ang = -Math.PI * 0.42 + (i / 4) * Math.PI * 0.84;
            const spoke = makeMesh(`chair_helm_spoke_${i + 1}`, spokeGeo, matBrass);
            spoke.position.set(0, wheelCenterY, 0.004 * S);
            spoke.rotation.z = ang;
            backGroup.add(spoke);
        }
        spokeGeo.dispose();

        const bossGeo = makeLatheProfile([
            [0, -0.028 * S], [L.rMedallion, -0.028 * S],
            [L.rMedallion * 0.94, 0.028 * S], [0, 0.028 * S]
        ], 18);
        const crestBoss = markNamedPart(makeMesh('chair_crest_medallion_boss', bossGeo, matBrass));
        crestBoss.position.set(0, wheelCenterY, 0.014 * S);
        crestBoss.rotation.x = Math.PI * 0.5;
        backGroup.add(crestBoss);
        bossGeo.dispose();

        mountSurfaceDecal('chair_crest_compass_decal', crestBoss, matCrestDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // 7. Scrolled Captain's Armrests & Turned Front Arm Stumps
    const stumpGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.024 * S, 0.05 * S], [0.036 * S, 0.13 * S],
        [0.026 * S, 0.21 * S], [0.034 * S, L.armY - L.seatFrameY + 0.01 * S],
        [0, L.armY - L.seatFrameY + 0.01 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armX = sx * (L.legX + 0.012 * S);
        const stump = markNamedPart(makeMesh(`chair_arm_stump_${tag}`, stumpGeo, matWood));
        stump.position.set(armX, L.seatFrameY - 0.01 * S, L.legZ - 0.02 * S);

        const armPts = [
            [armX, L.armY + 0.01 * S, -L.legZ + 0.01 * S],
            [armX, L.armY + 0.015 * S, 0],
            [armX, L.armY + 0.005 * S, L.legZ - 0.02 * S],
            [armX, L.armY - 0.025 * S, L.legZ + 0.055 * S]
        ];
        const armRail = markNamedPart(makeMesh(
            `chair_armrest_${tag}`,
            makeTaperedTube(armPts, [0.034 * S, 0.038 * S, 0.042 * S, 0.030 * S], 14, 10, {
                profile: 'rect', aspect: 0.58, normalHint: [0, 1, 0], capEnds: true
            }),
            matWood
        ));

        const armPad = makeMesh(
            `chair_arm_pad_${tag}`,
            makeRoundedBox(0.068 * S, 0.022 * S, L.seatD * 0.44, 0.010 * S, 2, 2.2),
            matLeather
        );
        armPad.position.set(armX, L.armY + 0.032 * S, -0.02 * S);

        const armBracket = makeMesh(
            `chair_arm_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.065 * S, 0.042 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        armBracket.position.set(armX - sx * 0.025 * S, L.armY - 0.035 * S, L.legZ - 0.02 * S);

        animGroup.add(stump, armRail, armPad, armBracket);
    }
    stumpGeo.dispose();

    // 8. Optional Asymmetric Captain's Gear (Right Gimbal Lantern + Left Coiled Rope & Spyglass)
    if (L.hasCaptainsGear) {
        const lanternX = -(L.legX + 0.135 * S);
        const lanternTopY = L.armY + 0.16 * S;
        const hookPts = [
            [-(L.legX + 0.01 * S), L.armY + 0.02 * S, -L.legZ + 0.12 * S],
            [-(L.legX + 0.06 * S), L.armY + 0.18 * S, -L.legZ + 0.12 * S],
            [lanternX, lanternTopY + 0.04 * S, -L.legZ + 0.16 * S],
            [lanternX, lanternTopY, -L.legZ + 0.16 * S]
        ];
        const hookMesh = markNamedPart(makeMesh(
            'chair_lantern_hook',
            makeTaperedTube(hookPts, 0.010 * S, 12, 8, { capEnds: true }),
            matIron
        ));
        animGroup.add(hookMesh);

        const lz = -L.legZ + 0.16 * S;
        const capGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.044 * S, 0.032 * S], [0.016 * S, 0.056 * S], [0, 0.062 * S]
        ], 10);
        const lanternCap = makeMesh('chair_lantern_cap', capGeo, matBrass);
        lanternCap.position.set(lanternX, lanternTopY - 0.058 * S, lz);

        const glassGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.048 * S, 0.055 * S], [0.042 * S, 0.105 * S], [0, 0.105 * S]
        ], 10);
        const lanternGlass = makeMesh('chair_lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lanternX, lanternTopY - 0.162 * S, lz);

        const flameGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0.018 * S], [0.014 * S, 0.046 * S], [0, 0.068 * S]
        ], 8);
        const lanternCore = markNamedPart(makeMesh('chair_lantern_core', flameGeo, matGlow, false));
        lanternCore.position.set(lanternX, lanternTopY - 0.145 * S, lz);

        const baseGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.050 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const lanternBase = makeMesh('chair_lantern_base', baseGeo, matBrass);
        lanternBase.position.set(lanternX, lanternTopY - 0.184 * S, lz);

        animGroup.add(lanternCap, lanternGlass, lanternCore, lanternBase);
        capGeo.dispose(); glassGeo.dispose(); flameGeo.dispose(); baseGeo.dispose();

        // Left-side Coiled Nautical Rope & Brass Spyglass Holster (Asymmetry)
        const ropeX = L.legX + 0.045 * S;
        const ropeY = L.seatFrameY - 0.04 * S;
        const ropeGeo = new THREE.TorusGeometry(0.062 * S, 0.014 * S, 8, 18);
        for (let r = 0; r < 2; r++) {
            const coil = makeMesh(`chair_side_rope_coil_${r + 1}`, ropeGeo, matRope);
            coil.position.set(ropeX + r * 0.018 * S, ropeY - r * 0.012 * S, -0.02 * S);
            coil.rotation.set(0.12 * (rand() - 0.5), Math.PI * 0.5, 0.15);
            animGroup.add(coil);
        }
        ropeGeo.dispose();

        const holster = makeMesh(
            'chair_spyglass_holster',
            makeRoundedBox(0.052 * S, 0.14 * S, 0.056 * S, 0.014 * S, 2, 2.3),
            matLeather
        );
        holster.position.set(L.legX + 0.036 * S, L.seatFrameY + 0.05 * S, 0.11 * S);
        holster.rotation.x = 0.22;

        const spyGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.09 * S],
            [0.022 * S, 0.092 * S], [0.022 * S, 0.17 * S], [0, 0.17 * S]
        ], 12);
        const spyglass = markNamedPart(makeMesh('chair_captains_spyglass', spyGeo, matBrass));
        spyglass.position.set(L.legX + 0.036 * S, L.seatFrameY + 0.04 * S, 0.11 * S);
        spyglass.rotation.x = 0.22;
        animGroup.add(holster, spyglass);
        spyGeo.dispose();
    }

    studGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.42], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('cup_slot', animGroup, [-(L.legX + 0.012 * S), L.armY + 0.032 * S, L.legZ - 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_chair_seat_base', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, L.seatTopY * 0.5, 0],
        halfExtents: [L.seatW * 0.52, L.seatTopY * 0.5, L.seatD * 0.52]
    });
    addCollider({
        name: 'col_chair_backrest', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, (L.seatFrameY + L.backTopY) * 0.5, -L.legZ - 0.03 * S],
        halfExtents: [L.seatW * 0.50, (L.backTopY - L.seatFrameY) * 0.52, 0.09 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}