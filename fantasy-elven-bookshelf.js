// Asset: fantasy_elven_bookshelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Fantasy Elven Library Bookshelf with articulated lower filigree doors, prismatic scroll drawer, and sculpted ogee arch crown.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'fantasy_elven_bookshelf',
    name: 'Fantasy Elven Bookshelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bookshelf', 'elven', 'fantasy', 'library', 'furniture', 'interior', 'cabinet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silverwood_gold', options: ['silverwood_gold', 'heartwood_emerald', 'moonlit_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.88, max: 1.36, step: 0.12 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Silverwood Archive',
            values: { colorway: 'silverwood_gold', accentColor: '', widthSpan: 1.12, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Study Alcove',
            values: { colorway: 'heartwood_emerald', accentColor: '', widthSpan: 0.88, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand High Archive',
            values: { colorway: 'silverwood_gold', accentColor: '', widthSpan: 1.36, shelfTiers: 4, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Moonlit Arcane Study',
            values: { colorway: 'moonlit_ebony', accentColor: '#00E5FF', widthSpan: 1.12, shelfTiers: 4, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low Credenza Library',
            values: { colorway: 'heartwood_emerald', accentColor: '#FF9E2C', widthSpan: 1.24, shelfTiers: 2, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_reading_desk', 'elven_astrolabe_stand', 'elven_scroll_lectern', 'elven_crystal_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silverwood_gold', 'heartwood_emerald', 'moonlit_ebony'], 'silverwood_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.88, 1.36, 1.12);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silverwood_gold: {
            wood: '#C8B8A2', trim: '#8E7B64', gold: '#D8AD52', velvet: '#2E6F5E',
            leatherA: '#9C3B45', leatherB: '#335D8A', parchment: '#F3E8D0', glow: '#66E8FF'
        },
        heartwood_emerald: {
            wood: '#8F5E38', trim: '#5C3A21', gold: '#D4A24C', velvet: '#2B6E47',
            leatherA: '#B04A38', leatherB: '#4A5D3B', parchment: '#F2E5C6', glow: '#78FF9B'
        },
        moonlit_ebony: {
            wood: '#3D4252', trim: '#272B36', gold: '#C4D0DE', velvet: '#5C3A78',
            leatherA: '#873558', leatherB: '#2C5E8F', parchment: '#EAE3D2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silverwood_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shelfStepH = 0.27 * S;
    const legH = 0.085 * S;
    const plinthH = 0.055 * S;
    const cabH = 0.48 * S;
    const drawerZoneH = 0.135 * S;
    const ledgeH = 0.042 * S;
    const upperH = shelfTiers * shelfStepH + 0.05 * S;
    const crownH = 0.22 * S;

    const L = strictLayout({
        S,
        shelfTiers,
        openAmount,
        cabW: widthSpan * S,
        cabD: 0.42 * S,
        upperD: 0.36 * S,
        sideThick: 0.048 * S,
        backThick: 0.034 * S,
        legH,
        plinthH,
        cabH,
        drawerZoneH,
        ledgeH,
        shelfStepH,
        upperH,
        crownH,
        plinthY: legH + plinthH * 0.5,
        cabBotY: legH + plinthH,
        cabCenterY: legH + plinthH + cabH * 0.5,
        drawerCenterY: legH + plinthH + cabH + drawerZoneH * 0.5,
        ledgeTopY: legH + plinthH + cabH + drawerZoneH + ledgeH,
        upperBotY: legH + plinthH + cabH + drawerZoneH + ledgeH,
        upperTopY: legH + plinthH + cabH + drawerZoneH + ledgeH + upperH,
        drawerStroke: 0.24 * S,
        doorMaxDeg: 102
    });

    const matWood = makeMat('mat_elven_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_elven_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matGold = makeMat('mat_elven_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_elven_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookA = makeMat('mat_book_leather_a', 'primary_surface', {
        color: pal.leatherA, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_leather_b', 'primary_surface', {
        color: pal.leatherB, roughness: 0.70, metalness: 0.03, microKind: 'leather'
    });
    const matParchment = makeMat('mat_book_parchment', 'stone_mineral', {
        color: pal.parchment, roughness: 0.88, metalness: 0.01
    });
    const matGlass = makeMat('mat_crystal_glass', 'glass_clear', {
        color: '#C8F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_elven_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.trim, primaryColor: pal.gold, accentColor: glowHex, transparentBg: false
        });
    }, {
        size: 512, roughness: 0.34, metalness: 0.35, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silverwood_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_wood) matByName.mat_elven_wood.color.set(p.wood);
        if (matByName.mat_elven_trim) matByName.mat_elven_trim.color.set(p.trim);
        if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.gold);
        if (matByName.mat_elven_velvet) matByName.mat_elven_velvet.color.set(p.velvet);
        if (matByName.mat_book_leather_a) matByName.mat_book_leather_a.color.set(p.leatherA);
        if (matByName.mat_book_leather_b) matByName.mat_book_leather_b.color.set(p.leatherB);
        if (matByName.mat_book_parchment) matByName.mat_book_parchment.color.set(p.parchment);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.26);
            setNightEmissive(matByName.mat_rune_glow, g, 1.55);
        }
        if (matByName.mat_elven_crest_decal) {
            setDayEmissive(matByName.mat_elven_crest_decal, g, 0.08);
            setNightEmissive(matByName.mat_elven_crest_decal, g, 0.45);
        }
    });

    // 1. Turned Elven Feet & Continuous Lower Plinth
    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.022 * S], [0.020 * S, 0.048 * S],
        [0.036 * S, 0.075 * S], [0.038 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.030 * S, 0.026 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.cabW * 0.5 - 0.075 * S);
            const fz = sz * (L.cabD * 0.5 - 0.068 * S);
            const foot = markNamedPart(makeMesh(`bookshelf_foot_${tag}`, footGeo, matWood));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`bookshelf_ferrule_${tag}`, ferruleGeo, matGold);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh(
        'bookshelf_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.plinthH, L.cabD + 0.02 * S, 0.014 * S, 2, 2.4)),
        matWood
    ));
    plinthMesh.position.set(0, L.plinthY, 0);
    animGroup.add(plinthMesh);

    const plinthTrim = makeMesh(
        'bookshelf_plinth_gold_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, 0.016 * S, L.cabD + 0.032 * S, 0.005 * S, 1, 2.6)),
        matGold
    );
    plinthTrim.position.set(0, L.cabBotY - 0.006 * S, 0);
    animGroup.add(plinthTrim);

    // 2. Lower Cabinet Recessed Cavity + Interior Shelf + Interior Props
    const cabBody = markNamedPart(makeMesh(
        'bookshelf_lower_cabinet',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.sideThick, L.cabD * 0.78, 0.012 * S, { upAxis: '+z' }),
        matWood
    ));
    cabBody.position.set(0, L.cabCenterY, 0);
    animGroup.add(cabBody);

    const innerCabW = L.cabW - L.sideThick * 2 - 0.012 * S;
    const innerCabD = L.cabD * 0.70;
    const cabMidShelf = makeMesh(
        'bookshelf_cab_inner_shelf',
        makeRoundedBox(innerCabW, 0.024 * S, innerCabD, 0.006 * S, 1, 2.5),
        matTrim
    );
    cabMidShelf.position.set(0, L.cabCenterY - 0.01 * S, -0.02 * S);
    animGroup.add(cabMidShelf);

    // Interior cabinet potion flask & stacked folio visible when doors open
    const flaskGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.046 * S, 0.032 * S], [0.038 * S, 0.072 * S],
        [0.016 * S, 0.095 * S], [0.020 * S, 0.118 * S], [0, 0.118 * S]
    ], 12);
    const flaskGlass = makeMesh('cab_potion_flask', flaskGeo, matGlass, false);
    flaskGlass.position.set(-innerCabW * 0.24, L.cabCenterY + 0.002 * S, -0.02 * S);
    const flaskCore = makeMesh('cab_potion_liquid', new THREE.SphereGeometry(0.030 * S, 10, 8), matGlow, false);
    flaskCore.position.set(-innerCabW * 0.24, L.cabCenterY + 0.042 * S, -0.02 * S);
    const cabTome = makeMesh('cab_hidden_tome', makeRoundedBox(0.18 * S, 0.045 * S, 0.22 * S, 0.008 * S, 2, 2.5), matVelvet);
    cabTome.position.set(innerCabW * 0.20, L.cabCenterY + 0.024 * S, -0.02 * S);
    cabTome.rotation.y = -0.14;
    animGroup.add(flaskGlass, flaskCore, cabTome);
    flaskGeo.dispose();

    // 3. Articulated Twin Lower Cabinet Doors (door_l_pivot at +X, door_r_pivot at -X)
    const doorGap = 0.010 * S;
    const doorW = (L.cabW - L.sideThick * 1.4 - doorGap) * 0.5;
    const doorH = L.cabH - 0.024 * S;
    const doorThick = 0.026 * S;
    const doorFrontZ = L.cabD * 0.5 + 0.004 * S;
    const openRad = THREE.MathUtils.degToRad(L.doorMaxDeg * openAmount);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.009 * S, 0.012 * S], [0.018 * S, 0.022 * S],
        [0.014 * S, 0.032 * S], [0, 0.034 * S]
    ], 10);

    for (const sgn of [1, -1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.cabW * 0.5 - L.sideThick * 0.7);
        const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.cabCenterY, doorFrontZ], {
            role: 'cabinet_door',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, L.doorMaxDeg] } : { y: [-L.doorMaxDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(pivot, `door_${side}_open_offset`, { rot: [0, sgn * openRad, 0] });

        const panel = markNamedPart(makeMesh(
            `bookshelf_door_${side}_panel`,
            makeRecessedPanel(doorW, doorH, doorThick, 0.038 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
            matWood
        ));
        panel.position.set(-sgn * doorW * 0.5, 0, doorThick * 0.5);
        doorOff.add(panel);

        // Elven arched filigree vine trim on each door face
        const archPts = [
            [-sgn * (doorW * 0.22), -doorH * 0.30, doorThick + 0.004 * S],
            [-sgn * (doorW * 0.20), 0.04 * S, doorThick + 0.005 * S],
            [-sgn * (doorW * 0.50), doorH * 0.32, doorThick + 0.006 * S],
            [-sgn * (doorW * 0.80), 0.04 * S, doorThick + 0.005 * S],
            [-sgn * (doorW * 0.78), -doorH * 0.30, doorThick + 0.004 * S]
        ];
        const filigree = makeMesh(
            `bookshelf_door_${side}_filigree`,
            makeTaperedTube(archPts, [0.006 * S, 0.008 * S, 0.010 * S, 0.008 * S, 0.006 * S], 18, 6),
            matGold
        );
        doorOff.add(filigree);

        const knob = makeMesh(`bookshelf_door_${side}_knob`, knobGeo, matGold);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(-sgn * (doorW - 0.042 * S), 0.03 * S, doorThick - 0.002 * S);
        doorOff.add(knob);

        // Twin brass hinge knuckles at the outer edge
        for (const hy of [-doorH * 0.32, doorH * 0.32]) {
            const hKnuckle = makeMesh(
                `bookshelf_door_${side}_hinge_${hy > 0 ? 't' : 'b'}`,
                makeRoundedBox(0.018 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.5),
                matGold
            );
            hKnuckle.position.set(-sgn * 0.004 * S, hy, 0.006 * S);
            doorOff.add(hKnuckle);
        }
    }
    knobGeo.dispose();

    // 4. Prismatic-Slide Scroll Drawer Zone & Waist Ledge
    const drawerHousing = markNamedPart(makeMesh(
        'bookshelf_drawer_housing',
        makeRecessedPanel(L.cabW, L.drawerZoneH, L.cabD, L.sideThick, L.cabD * 0.80, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerHousing.position.set(0, L.drawerCenterY, 0);
    animGroup.add(drawerHousing);

    const drawerW = L.cabW - L.sideThick * 2 - 0.018 * S;
    const drawerH = L.drawerZoneH - 0.022 * S;
    const drawerD = L.cabD * 0.74;

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_scroll_pivot', animGroup, [0, L.drawerCenterY, L.cabD * 0.5 - 0.008 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_scroll_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'bookshelf_scroll_drawer_box',
        makeRecessedPanel(drawerW, drawerH, drawerD, 0.018 * S, drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matTrim
    ));
    drawerBox.position.set(0, 0, -drawerD * 0.5);
    const drawerLiner = makeMesh(
        'bookshelf_drawer_velvet_liner',
        makeRoundedBox(drawerW - 0.044 * S, 0.008 * S, drawerD - 0.044 * S, 0.003 * S, 1, 2.5),
        matVelvet
    );
    drawerLiner.position.set(0, -drawerH * 0.28, -drawerD * 0.5);
    const drawerFront = makeMesh(
        'bookshelf_scroll_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.028 * S, drawerH + 0.012 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.012 * S);
    const drawerPull = makeMesh(
        'bookshelf_scroll_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matGold
    );
    drawerPull.position.set(0, 0, 0.032 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull);

    // Rolled parchment scrolls resting inside the sliding drawer
    const scrollGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.019 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    const bandGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.021 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const sx = (i - 1) * 0.068 * S;
        const sc = makeMesh(`drawer_scroll_${i + 1}`, scrollGeo, matParchment);
        sc.rotation.set(0, (rand() - 0.5) * 0.14, Math.PI * 0.5);
        sc.position.set(sx + 0.11 * S, -drawerH * 0.12, -drawerD * 0.48 + (i - 1) * 0.042 * S);
        const sb = makeMesh(`drawer_scroll_ribbon_${i + 1}`, bandGeo, matGold);
        sb.rotation.copy(sc.rotation);
        sb.position.set(sx + 0.011 * S, sc.position.y, sc.position.z);
        drawerOff.add(sc, sb);
    }
    scrollGeo.dispose();
    bandGeo.dispose();

    // Waist Credenza Ledge separating lower cabinet from upper shelves
    const waistLedge = markNamedPart(makeMesh(
        'bookshelf_waist_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.042 * S, L.ledgeH, L.cabD + 0.032 * S, 0.014 * S, 2, 2.4)),
        matWood
    ));
    waistLedge.position.set(0, L.ledgeTopY - L.ledgeH * 0.5, 0.008 * S);
    animGroup.add(waistLedge);

    // 5. Upper Shelving Carcass, Elven Vine Pilasters & Detailed Back Panel (-Z)
    const upperZCenter = -(L.cabD - L.upperD) * 0.5;
    const upperCenterY = L.upperBotY + L.upperH * 0.5;
    const innerShelfW = L.cabW - L.sideThick * 2;

    const upperBackPanel = markNamedPart(makeMesh(
        'bookshelf_upper_back_panel',
        makeRecessedPanel(L.cabW - 0.024 * S, L.upperH, L.backThick, 0.045 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
        matTrim
    ));
    upperBackPanel.position.set(0, upperCenterY, upperZCenter - L.upperD * 0.5 + L.backThick * 0.5);
    animGroup.add(upperBackPanel);

    // Detailed Rear Wainscoting & Elven Spine Rib on -Z (for BACK 3/4 view richness)
    const rearWainscot = markNamedPart(makeMesh(
        'bookshelf_rear_wainscot',
        makeRecessedPanel(L.cabW - 0.08 * S, L.cabH + L.drawerZoneH - 0.04 * S, 0.022 * S, 0.045 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearWainscot.position.set(0, L.cabBotY + (L.cabH + L.drawerZoneH) * 0.5, -L.cabD * 0.5 - 0.005 * S);
    const rearUpperSpine = makeMesh(
        'bookshelf_rear_gold_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.upperH - 0.08 * S, 0.016 * S, 0.006 * S, 1, 2.5)),
        matGold
    );
    rearUpperSpine.position.set(0, upperCenterY, upperZCenter - L.upperD * 0.5 - 0.004 * S);
    animGroup.add(rearWainscot, rearUpperSpine);

    // Sculpted Left & Right Side Columns with Flowing Elven Vine Ribs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.cabW * 0.5 - L.sideThick * 0.5);
        const sideCol = markNamedPart(makeMesh(
            `bookshelf_side_pillar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick, L.upperH, L.upperD, 0.012 * S, 2, 2.4)),
            matWood
        ));
        sideCol.position.set(px, upperCenterY, upperZCenter);
        animGroup.add(sideCol);

        // Sweeping golden elven vine along the front edge of each pillar
        const vinePts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const vy = L.upperBotY + 0.02 * S + t * (L.upperH - 0.04 * S);
            const vx = px + sgn * 0.008 * S + Math.sin(t * Math.PI * 2) * sgn * 0.010 * S;
            const vz = upperZCenter + L.upperD * 0.5 + 0.006 * S;
            vinePts.push([vx, vy, vz]);
        }
        const vineMesh = makeMesh(
            `bookshelf_pillar_vine_${tag}`,
            makeTaperedTube(vinePts, [0.010 * S, 0.008 * S, 0.011 * S, 0.008 * S, 0.010 * S, 0.008 * S, 0.006 * S], 20, 6),
            matGold
        );
        const capCollar = makeMesh(
            `bookshelf_pillar_capital_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick + 0.022 * S, 0.036 * S, L.upperD + 0.022 * S, 0.008 * S, 2, 2.5)),
            matGold
        );
        capCollar.position.set(px, L.upperTopY - 0.016 * S, upperZCenter);
        animGroup.add(vineMesh, capCollar);
    }

    // Top Cornice Cap
    const topCornice = markNamedPart(makeMesh(
        'bookshelf_top_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, 0.048 * S, L.upperD + 0.05 * S, 0.014 * S, 2, 2.4)),
        matWood
    ));
    topCornice.position.set(0, L.upperTopY + 0.024 * S, upperZCenter + 0.006 * S);
    animGroup.add(topCornice);

    // 6. Shelf Tiers, Carved Ogee Brackets & Curated Elven Library Props
    const bracketPts = [
        [0, 0], [0.068 * S, 0], [0.068 * S, -0.018 * S],
        [0.036 * S, -0.034 * S], [0.016 * S, -0.072 * S], [0, -0.072 * S]
    ];
    const bracketGeo = makeBeveledExtrude(bracketPts, 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S });
    const bookMats = [matBookA, matBookB, matVelvet, matTrim];

    for (let tier = 0; tier < shelfTiers; tier++) {
        const deckY = L.upperBotY + tier * L.shelfStepH;

        // Shelf board for tiers >= 1 (tier 0 sits on the waist ledge)
        if (tier > 0) {
            const shelfBoard = markNamedPart(makeMesh(
                `bookshelf_shelf_tier_${tier}`,
                bakeConvexEdgeHighlight(makeRoundedBox(innerShelfW + 0.016 * S, 0.028 * S, L.upperD - L.backThick - 0.01 * S, 0.008 * S, 2, 2.5)),
                matWood
            ));
            shelfBoard.position.set(0, deckY - 0.014 * S, upperZCenter + L.backThick * 0.5);
            const shelfTrim = makeMesh(
                `bookshelf_shelf_trim_${tier}`,
                makeRoundedBox(innerShelfW - 0.008 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6),
                matGold
            );
            shelfTrim.position.set(0, deckY - 0.014 * S, upperZCenter + L.upperD * 0.5 - 0.006 * S);
            animGroup.add(shelfBoard, shelfTrim);

            for (const sgn of [-1, 1]) {
                const brk = makeMesh(`bookshelf_bracket_t${tier}_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matGold);
                brk.position.set(sgn * (innerShelfW * 0.5 - 0.004 * S), deckY - 0.024 * S, upperZCenter + L.upperD * 0.5 - 0.036 * S);
                if (sgn > 0) brk.rotation.y = Math.PI;
                animGroup.add(brk);
            }
        }

        // Populate books & thematic elven artifacts on each tier
        const usableW = innerShelfW - 0.08 * S;
        const startX = -usableW * 0.5;
        const bookZ = upperZCenter + 0.015 * S;
        const leftClusterCount = Math.max(3, Math.floor((usableW / S) * 5.2));
        let curX = startX + 0.018 * S;

        for (let b = 0; b < leftClusterCount && curX < usableW * 0.14; b++) {
            const bw = (0.028 + rand() * 0.018) * S;
            const bh = (0.155 + rand() * 0.055) * S;
            const bd = (0.165 + rand() * 0.032) * S;
            const bMat = bookMats[(tier * 3 + b) % bookMats.length];
            const book = makeMesh(
                `shelf_t${tier}_book_${b}`,
                makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.5),
                bMat
            );
            const isLeaning = b === leftClusterCount - 1 || (curX + bw > usableW * 0.08);
            const leanZ = isLeaning ? -0.18 : (rand() - 0.5) * 0.04;
            book.position.set(curX + bw * 0.5 + (isLeaning ? 0.018 * S : 0), deckY + bh * 0.5 - 0.002 * S, bookZ + (rand() - 0.5) * 0.018 * S);
            book.rotation.set(0, (rand() - 0.5) * 0.06, leanZ);
            animGroup.add(book);

            const spineBand = makeMesh(
                `shelf_t${tier}_book_band_${b}`,
                makeRoundedBox(bw + 0.004 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.6),
                matGold
            );
            spineBand.position.set(book.position.x, deckY + bh * 0.72, book.position.z + bd * 0.5 + 0.002 * S);
            spineBand.rotation.z = leanZ;
            animGroup.add(spineBand);

            curX += bw + 0.004 * S;
        }

        // Right-side focal ornament per tier (Asymmetric storytelling)
        const focalX = usableW * 0.28;
        if (tier === 0) {
            // Stacked horizontal leather tomes + glowing crystal prism
            for (let st = 0; st < 2; st++) {
                const hTome = makeMesh(
                    `shelf_t0_stack_tome_${st}`,
                    makeRoundedBox(0.20 * S, 0.038 * S, 0.16 * S, 0.007 * S, 1, 2.5),
                    st === 0 ? matBookB : matBookA
                );
                hTome.position.set(focalX, deckY + (0.019 + st * 0.038) * S, bookZ);
                hTome.rotation.y = st === 0 ? 0.08 : -0.12;
                animGroup.add(hTome);
            }
            const pagesBlock = makeMesh(
                'shelf_t0_stack_pages',
                makeRoundedBox(0.185 * S, 0.026 * S, 0.145 * S, 0.003 * S, 1, 2.6),
                matParchment
            );
            pagesBlock.position.set(focalX + 0.005 * S, deckY + 0.019 * S, bookZ + 0.006 * S);
            animGroup.add(pagesBlock);
        } else if (tier === shelfTiers - 1) {
            // Top tier: Elven arcane crystal bell jar (glows in night mode)
            const jarBase = makeMesh(
                'shelf_crystal_jar_base',
                makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.024 * S], [0, 0.024 * S]], 12),
                matGold
            );
            jarBase.position.set(focalX, deckY, bookZ);
            const jarDome = makeMesh(
                'shelf_crystal_jar_dome',
                makeLatheProfile([
                    [0.046 * S, 0.020 * S], [0.048 * S, 0.125 * S], [0.036 * S, 0.165 * S],
                    [0.016 * S, 0.182 * S], [0, 0.186 * S]
                ], 14),
                matGlass,
                false
            );
            jarDome.position.set(focalX, deckY, bookZ);
            const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
            const crystalCore = makeMesh('shelf_arcane_crystal', crystalGeo, matGlow, false);
            crystalCore.scale.set(0.75, 1.55, 0.75);
            crystalCore.position.set(focalX, deckY + 0.095 * S, bookZ);
            animGroup.add(jarBase, jarDome, crystalCore);
        } else {
            // Mid tier: Miniature golden elven astrolabe
            const astroGroup = makeGroup(`shelf_t${tier}_astrolabe`);
            astroGroup.position.set(focalX, deckY, bookZ);
            const astroBase = makeMesh(
                `astro_base_t${tier}`,
                makeLatheProfile([[0, 0], [0.046 * S, 0], [0.032 * S, 0.022 * S], [0.012 * S, 0.055 * S], [0, 0.055 * S]], 10),
                matGold
            );
            const rOuterRing = 0.058 * S;
            const ringA = makeMesh(`astro_ring_a_t${tier}`, new THREE.TorusGeometry(rOuterRing, 0.006 * S, 6, 18), matGold);
            ringA.position.y = 0.112 * S;
            const ringB = makeMesh(`astro_ring_b_t${tier}`, new THREE.TorusGeometry(rOuterRing * 0.78, 0.005 * S, 6, 16), matGold);
            ringB.position.y = 0.112 * S;
            ringB.rotation.set(0.45, 0.75, 0.25);
            const orb = makeMesh(`astro_orb_t${tier}`, new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false);
            orb.position.y = 0.112 * S;
            astroGroup.add(astroBase, ringA, ringB, orb);
            animGroup.add(astroGroup);
        }
    }
    bracketGeo.dispose();

    // 7. Elven Pointed Ogee Crown Arch, Crest Medallion & Faceted Finial
    const crownBaseY = L.upperTopY + 0.042 * S;
    const archHalfW = L.cabW * 0.48;
    const archShape = [
        [-archHalfW, 0],
        [-archHalfW * 0.88, L.crownH * 0.34],
        [-archHalfW * 0.56, L.crownH * 0.58],
        [-archHalfW * 0.22, L.crownH * 0.82],
        [0, L.crownH],
        [archHalfW * 0.22, L.crownH * 0.82],
        [archHalfW * 0.56, L.crownH * 0.58],
        [archHalfW * 0.88, L.crownH * 0.34],
        [archHalfW, 0]
    ];
    const crownArch = markNamedPart(makeMesh(
        'bookshelf_elven_crown_arch',
        bakeConvexEdgeHighlight(makeBeveledExtrude(archShape, 0.048 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.018 * S })),
        matWood
    ));
    crownArch.position.set(0, crownBaseY, upperZCenter + L.upperD * 0.5 - 0.036 * S);
    animGroup.add(crownArch);

    // Sweeping twin golden crest scrolls flanking the ogee arch
    for (const sgn of [-1, 1]) {
        const scrollPts = [
            [sgn * archHalfW * 0.92, crownBaseY + 0.018 * S, crownArch.position.z + 0.028 * S],
            [sgn * archHalfW * 0.58, crownBaseY + L.crownH * 0.50, crownArch.position.z + 0.032 * S],
            [sgn * archHalfW * 0.20, crownBaseY + L.crownH * 0.78, crownArch.position.z + 0.034 * S],
            [sgn * 0.022 * S, crownBaseY + L.crownH * 0.96, crownArch.position.z + 0.034 * S]
        ];
        const crestVine = makeMesh(
            `bookshelf_crown_scroll_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube(scrollPts, [0.012 * S, 0.011 * S, 0.009 * S, 0.006 * S], 16, 6),
            matGold
        );
        animGroup.add(crestVine);
    }

    // Circular gold crest medallion + 512px elven filigree decal
    const rMedallion = 0.064 * S;
    const medallionHost = makeMesh(
        'bookshelf_crown_medallion',
        makeLatheProfile([
            [0, 0], [rMedallion, 0], [rMedallion * 1.04, 0.014 * S], [rMedallion * 0.92, 0.022 * S], [0, 0.022 * S]
        ], 18),
        matGold
    );
    medallionHost.rotation.x = Math.PI * 0.5;
    medallionHost.position.set(0, crownBaseY + L.crownH * 0.44, crownArch.position.z + 0.024 * S);
    animGroup.add(medallionHost);

    mountSurfaceDecal('bookshelf_crest_decal', medallionHost, matCrestDecal, [rMedallion * 1.66, rMedallion * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    // Faceted arcane apex finial gem
    const finialStem = makeMesh(
        'bookshelf_apex_stem',
        makeLatheProfile([[0, 0], [0.024 * S, 0], [0.014 * S, 0.038 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]], 10),
        matGold
    );
    finialStem.position.set(0, crownBaseY + L.crownH - 0.008 * S, crownArch.position.z);
    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    const finialGem = markNamedPart(makeMesh('bookshelf_apex_crystal', finialGemGeo, matGlow, false));
    finialGem.scale.set(0.72, 1.45, 0.72);
    finialGem.position.set(0, crownBaseY + L.crownH + 0.078 * S, crownArch.position.z);
    animGroup.add(finialStem, finialGem);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.ledgeTopY, 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });
    addSocket('interior_socket', drawerOff, [0, -drawerH * 0.18, -drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('slot_1', animGroup, [0, L.upperBotY, upperZCenter + 0.02 * S], [0, 0, 0], {
        accepts: ['tome', 'prop_small', 'pickup']
    });
    addSocket('slot_2', animGroup, [0, L.upperBotY + L.shelfStepH, upperZCenter + 0.02 * S], [0, 0, 0], {
        accepts: ['tome', 'prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.upperTopY + 0.048 * S, upperZCenter], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([plinthMesh, cabBody, drawerHousing, waistLedge], {
        name: 'col_bookshelf_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([upperBackPanel, topCornice, crownArch], {
        name: 'col_bookshelf_upper', type: 'box', parentNode: animGroup, layer: 'prop'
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