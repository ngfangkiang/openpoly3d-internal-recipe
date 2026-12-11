// Asset: championship_trophy_cup | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi championship trophy cup with walnut plinth, S-scroll handles, engraved plaque, and optional laurel/star crown.
// Rig: handheld_showcase (core_pivot energy star, pickup_center socket, analytical colliders).

export const meta = {
    id: 'championship_trophy_cup',
    name: 'Championship Trophy Cup',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'victory_reward', 'display_trophy'],
    sceneTags: ['trophy', 'cup', 'award', 'victory', 'gold', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'gold', options: ['gold', 'silver', 'bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasCrownAndLaurels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Gold Champion', values: { finish: 'gold', accentColor: '', cupHeight: 1.0, hasCrownAndLaurels: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bronze Cup', values: { finish: 'bronze', accentColor: '', cupHeight: 0.84, hasCrownAndLaurels: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Imperial Sovereign Cup', values: { finish: 'gold', accentColor: '#FF9E2C', cupHeight: 1.20, hasCrownAndLaurels: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Star Trophy', values: { finish: 'gold', accentColor: '#00E5FF', cupHeight: 1.05, hasCrownAndLaurels: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Silver Chalice', values: { finish: 'silver', accentColor: '#2F6FD6', cupHeight: 0.94, hasCrownAndLaurels: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['golden_victory_medal', 'champion_display_pedestal', 'golden_elixir_flask', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['gold', 'silver', 'bronze'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.82, 1.22, 1.0);
    const hasCrownAndLaurels = options.hasCrownAndLaurels !== undefined ? Boolean(options.hasCrownAndLaurels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, cupHeight, hasCrownAndLaurels, nightMode, scale: S });

    const rarityMap = { gold: 'legendary', silver: 'epic', bronze: 'rare' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'legendary'
    });

    const PALETTES = {
        gold: { metal: '#E4B84A', trim: '#C48F2E', wood: '#5C3820', cloth: '#C93B4B', gem: '#FF3B6B' },
        silver: { metal: '#C6D2DE', trim: '#8F9EAD', wood: '#3A414A', cloth: '#2F6FD6', gem: '#00E5FF' },
        bronze: { metal: '#C57D4A', trim: '#945832', wood: '#4E311E', cloth: '#3B8C5A', gem: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthBotH = 0.068 * S;
    const plinthTopH = 0.036 * S;
    const plinthTopY = plinthBotH + plinthTopH;
    const stemH = 0.118 * S * cupHeight;
    const cupBaseY = plinthTopY + stemH;
    const cupH = 0.215 * S * cupHeight;
    const cupTopY = cupBaseY + cupH;
    const starCenterY = cupTopY + 0.056 * S;

    const L = strictLayout({
        S, cupHeight, hasCrownAndLaurels,
        plinthW: 0.215 * S,
        plinthTopW: 0.178 * S,
        plinthBotH, plinthTopH, plinthTopY,
        stemH, cupBaseY, cupH, cupTopY, starCenterY,
        rFoot: 0.070 * S,
        rStem: 0.024 * S,
        rKnop: 0.040 * S,
        rCupBase: 0.044 * S,
        rCupBelly: 0.104 * S,
        rCupRim: 0.120 * S,
        rGem: 0.024 * S,
        rStar: 0.044 * S
    });

    const matMetal = makeMat('mat_trophy_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        hdrClearcoat: 0.25, hdrClearcoatRoughness: 0.18
    });
    const matTrim = makeMat('mat_trophy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_trophy_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_trophy_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_trophy_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_trophy_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6B4916';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 16, w - 36, h - 32);
        ctx.strokeStyle = '#FFF3C4';
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 26, w - 56, h - 52);
        ctx.fillStyle = '#3B2508';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHAMPION', w * 0.5, h * 0.42, w - 96);
        ctx.fillStyle = '#6B4916';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('1ST PLACE', w * 0.5, h * 0.72, w - 120);
    }, {
        width: 512, height: 256, roughness: 0.32, metalness: 0.42,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_trophy_metal) matByName.mat_trophy_metal.color.set(p.metal);
        if (matByName.mat_trophy_trim) matByName.mat_trophy_trim.color.set(p.trim);
        if (matByName.mat_trophy_wood) matByName.mat_trophy_wood.color.set(p.wood);
        if (matByName.mat_trophy_cloth) matByName.mat_trophy_cloth.color.set(p.cloth);
        if (matByName.mat_trophy_gem) {
            matByName.mat_trophy_gem.color.set(g);
            setDayEmissive(matByName.mat_trophy_gem, g, 0.22);
            setNightEmissive(matByName.mat_trophy_gem, g, 1.35);
        }
        if (matByName.mat_trophy_plaque_decal) {
            setNightEmissive(matByName.mat_trophy_plaque_decal, g, 0.28);
        }
    });

    // ---- 1. Stepped Walnut Plinth & Engraved Front/Rear Plaques ----
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBotH, L.plinthW, 0.014 * S, 2, 2.35, 0.96));
    const plinthBase = markNamedPart(makeMesh('trophy_plinth_base', plinthBaseGeo, matWood));
    plinthBase.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH + 0.010 * S, L.plinthTopW, 0.010 * S, 2, 2.35, 0.94));
    const plinthUpper = markNamedPart(makeMesh('trophy_plinth_upper', plinthUpperGeo, matWood));
    plinthUpper.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.005 * S, 0);
    animGroup.add(plinthUpper);
    plinthUpperGeo.dispose();

    const velvetPadGeo = makeLatheProfile([
        [0, L.plinthTopY - 0.004 * S], [L.rFoot * 1.12, L.plinthTopY - 0.004 * S],
        [L.rFoot * 1.15, L.plinthTopY + 0.008 * S], [L.rFoot * 1.06, L.plinthTopY + 0.012 * S],
        [0, L.plinthTopY + 0.012 * S]
    ], 18);
    animGroup.add(makeMesh('trophy_plinth_velvet_pad', velvetPadGeo, matCloth));
    velvetPadGeo.dispose();

    const footBeadGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.024 * S, 0.007 * S, 2, 2.4);
    let footIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`trophy_plinth_foot_${footIdx++}`, footBeadGeo, matTrim);
            foot.position.set(sx * (L.plinthW * 0.44), 0.009 * S, sz * (L.plinthW * 0.44));
            animGroup.add(foot);
        }
    }
    footBeadGeo.dispose();

    const plaqueW = L.plinthW * 0.66;
    const plaqueH = L.plinthBotH * 0.64;
    const plaqueD = 0.014 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 2, 2.4));
    const frontPlaque = markNamedPart(makeMesh('trophy_front_plaque', plaqueGeo, matTrim));
    frontPlaque.position.set(0, L.plinthBotH * 0.50, L.plinthW * 0.50 + 0.002 * S);
    animGroup.add(frontPlaque);

    mountSurfaceDecal('trophy_plaque_decal', frontPlaque, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    let rIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`trophy_plaque_rivet_${rIdx++}`, rivetGeo, matMetal);
            riv.position.set(sx * plaqueW * 0.42, L.plinthBotH * 0.50 + sy * plaqueH * 0.36, L.plinthW * 0.50 + plaqueD * 0.50 + 0.002 * S);
            animGroup.add(riv);
        }
    }

    const rearHallmarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW * 0.56, plaqueH * 0.58, plaqueD, 0.004 * S, 2, 2.4));
    const rearHallmark = makeMesh('trophy_rear_hallmark', rearHallmarkGeo, matTrim);
    rearHallmark.position.set(0, L.plinthBotH * 0.50, -(L.plinthW * 0.50 + 0.002 * S));
    animGroup.add(rearHallmark);
    plaqueGeo.dispose();
    rearHallmarkGeo.dispose();
    rivetGeo.dispose();

    // ---- 2. Turned Pedestal Stem, Fluted Knop & Calyx Collar ----
    const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthTopY - 0.002 * S], [L.rFoot, L.plinthTopY - 0.002 * S],
        [L.rFoot * 1.02, L.plinthTopY + 0.016 * S], [L.rFoot * 0.78, L.plinthTopY + 0.028 * S],
        [L.rStem * 1.38, L.plinthTopY + 0.044 * S], [0, L.plinthTopY + 0.046 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('trophy_stem_foot', footCollarGeo, matMetal)));
    footCollarGeo.dispose();

    const yKnop = L.plinthTopY + L.stemH * 0.56;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthTopY + 0.032 * S], [L.rStem * 1.25, L.plinthTopY + 0.032 * S],
        [L.rStem * 0.92, L.plinthTopY + L.stemH * 0.36],
        [L.rKnop, yKnop],
        [L.rStem * 0.88, L.plinthTopY + L.stemH * 0.78],
        [L.rCupBase * 1.16, L.cupBaseY + 0.012 * S], [0, L.cupBaseY + 0.014 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('trophy_stem_baluster', stemGeo, matMetal)));
    stemGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const bead = makeMesh(`trophy_knop_bead_${i + 1}`, beadGeo, matTrim);
        bead.position.set(Math.cos(ang) * (L.rKnop + 0.003 * S), yKnop, Math.sin(ang) * (L.rKnop + 0.003 * S));
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupBaseY - 0.014 * S], [L.rCupBase * 0.98, L.cupBaseY - 0.014 * S],
        [L.rCupBase * 1.36, L.cupBaseY + 0.008 * S], [L.rCupBase * 1.18, L.cupBaseY + 0.022 * S],
        [0, L.cupBaseY + 0.020 * S]
    ], 18));
    animGroup.add(makeMesh('trophy_calyx_collar', calyxGeo, matTrim));
    calyxGeo.dispose();

    // ---- 3. Sculpted Thick-Walled Chalice Bowl (Concave Top-Down Interior) ----
    const cupStations = [
        [0.00, L.rCupBase],
        [0.16, L.rCupBelly * 0.74],
        [0.36, L.rCupBelly * 0.96],
        [0.54, L.rCupBelly],
        [0.76, L.rCupBelly * 0.94],
        [0.92, L.rCupRim * 0.95],
        [1.00, L.rCupRim]
    ];
    const evalCupOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.cupBaseY) / L.cupH));
        for (let i = 0; i < cupStations.length - 1; i++) {
            const [u0, r0] = cupStations[i];
            const [u1, r1] = cupStations[i + 1];
            if (u <= u1) {
                const t = (u - u0) / Math.max(1e-4, u1 - u0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rCupRim;
    };

    const bowlProfile = [[0, L.cupBaseY]];
    for (const [u, r] of cupStations) {
        bowlProfile.push([r, L.cupBaseY + u * L.cupH]);
    }
    bowlProfile.push(
        [L.rCupRim + 0.009 * S, L.cupTopY + 0.006 * S],
        [L.rCupRim + 0.004 * S, L.cupTopY + 0.014 * S],
        [L.rCupRim - 0.012 * S, L.cupTopY + 0.013 * S],
        [L.rCupBelly * 0.80, L.cupBaseY + L.cupH * 0.74],
        [L.rCupBelly * 0.76, L.cupBaseY + L.cupH * 0.42],
        [L.rCupBase * 0.70, L.cupBaseY + 0.030 * S],
        [0, L.cupBaseY + 0.026 * S]
    );
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 24));
    animGroup.add(markNamedPart(makeMesh('trophy_chalice_bowl', bowlGeo, matMetal)));
    bowlGeo.dispose();

    const yGirdle = L.cupBaseY + L.cupH * 0.74;
    const rGirdle = evalCupOuterR(yGirdle);
    const girdleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rGirdle - 0.006 * S, yGirdle - 0.009 * S], [rGirdle + 0.008 * S, yGirdle - 0.005 * S],
        [rGirdle + 0.008 * S, yGirdle + 0.005 * S], [rGirdle - 0.006 * S, yGirdle + 0.009 * S]
    ], 22));
    animGroup.add(makeMesh('trophy_bowl_girdle', girdleGeo, matTrim));
    girdleGeo.dispose();

    // ---- 4. Front Hero Crest Gem & Rear Relief Medallion ----
    const yCrest = L.cupBaseY + L.cupH * 0.48;
    const zCrest = evalCupOuterR(yCrest);
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rGem * 1.42, -0.012 * S], [L.rGem * 1.48, 0.006 * S],
        [L.rGem * 1.15, 0.014 * S], [0, 0.008 * S]
    ], 14));
    const frontBezel = markNamedPart(makeMesh('trophy_front_bezel', bezelGeo, matTrim));
    frontBezel.rotation.x = Math.PI * 0.5;
    frontBezel.position.set(0, yCrest, zCrest - 0.002 * S);
    animGroup.add(frontBezel);
    bezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const frontGem = markNamedPart(makeMesh('trophy_front_gem', gemGeo, matCore));
    frontGem.scale.set(0.95, 1.18, 0.65);
    frontGem.position.set(0, yCrest, zCrest + 0.012 * S);
    animGroup.add(frontGem);
    gemGeo.dispose();

    const rearEmblemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.018 * S, 0.006 * S, 2, 2.35));
    const rearEmblem = makeMesh('trophy_rear_emblem', rearEmblemGeo, matTrim);
    rearEmblem.position.set(0, yCrest, -(zCrest - 0.002 * S));
    animGroup.add(rearEmblem);
    rearEmblemGeo.dispose();

    // ---- 5. Sweeping S-Scroll Twin Handles ----
    const yHandleTop = L.cupBaseY + L.cupH * 0.88;
    const yHandleBot = L.cupBaseY + L.cupH * 0.24;
    const rTopAttach = evalCupOuterR(yHandleTop);
    const rBotAttach = evalCupOuterR(yHandleBot);
    const bolsterGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.4);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const handlePts = [
            [sgn * (rTopAttach - 0.012 * S), yHandleTop, 0],
            [sgn * (L.rCupRim + 0.036 * S), yHandleTop + 0.024 * S, 0],
            [sgn * (L.rCupRim + 0.070 * S), yHandleTop - 0.018 * S, 0],
            [sgn * (L.rCupRim + 0.056 * S), L.cupBaseY + L.cupH * 0.50, 0],
            [sgn * (L.rCupBelly + 0.032 * S), yHandleBot + 0.016 * S, 0],
            [sgn * (rBotAttach - 0.012 * S), yHandleBot, 0]
        ];
        const handleRadii = [0.013 * S, 0.015 * S, 0.014 * S, 0.012 * S, 0.013 * S, 0.012 * S];
        const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, handleRadii, 18, 8, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
        }));
        animGroup.add(markNamedPart(makeMesh(`trophy_handle_${side}`, handleGeo, matMetal)));
        handleGeo.dispose();

        const bTop = makeMesh(`trophy_handle_bolster_t_${side}`, bolsterGeo, matTrim);
        bTop.position.set(sgn * (rTopAttach + 0.002 * S), yHandleTop, 0);
        animGroup.add(bTop);

        const bBot = makeMesh(`trophy_handle_bolster_b_${side}`, bolsterGeo, matTrim);
        bBot.position.set(sgn * (rBotAttach + 0.002 * S), yHandleBot, 0);
        animGroup.add(bBot);
    }
    bolsterGeo.dispose();

    // ---- 6. Optional Victory Star Crown, Side Laurels & Ribbon Sash (Structure Knob) ----
    if (L.hasCrownAndLaurels) {
        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.cupBaseY + 0.018 * S], [0.022 * S, L.cupBaseY + 0.018 * S],
            [0.014 * S, L.cupBaseY + L.cupH * 0.55], [0.010 * S, L.cupTopY + 0.014 * S],
            [0.018 * S, L.cupTopY + 0.022 * S], [0.008 * S, L.starCenterY - L.rStar * 0.55],
            [0, L.starCenterY - L.rStar * 0.50]
        ], 12));
        animGroup.add(makeMesh('trophy_crown_spire', spireGeo, matTrim));
        spireGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.starCenterY, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });

        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
            const rad = i % 2 === 0 ? L.rStar : L.rStar * 0.46;
            starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.018 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }));
        corePivot.add(markNamedPart(makeMesh('trophy_victory_star', starGeo, matMetal)));
        starGeo.dispose();

        const starCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rStar * 0.34, 0)));
        const starCore = makeMesh('trophy_star_core', starCoreGeo, matCore);
        starCore.scale.set(1.0, 1.0, 0.72);
        corePivot.add(starCore);
        starCoreGeo.dispose();

        const leafGeo = makeRoundedBox(0.014 * S, 0.028 * S, 0.007 * S, 0.003 * S, 1, 2.3);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const boughPts = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                const y = L.cupBaseY + L.cupH * (0.20 + t * 0.50);
                const ang = sgn * (0.28 + t * 0.72);
                const r = evalCupOuterR(y) + 0.008 * S;
                boughPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
            }
            const boughGeo = makeTaperedTube(boughPts, [0.005 * S, 0.006 * S, 0.005 * S, 0.004 * S, 0.0035 * S, 0.003 * S], 10, 6);
            animGroup.add(makeMesh(`trophy_laurel_stem_${side}`, boughGeo, matTrim));
            boughGeo.dispose();

            for (let k = 1; k <= 4; k++) {
                const pt = boughPts[k];
                const leaf = makeMesh(`trophy_laurel_leaf_${side}_${k}`, leafGeo, matMetal);
                leaf.position.set(pt[0], pt[1], pt[2]);
                leaf.rotation.set(-0.18, sgn * (0.28 + (k / 5) * 0.72), sgn * -0.45);
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();

        const sashCollarGeo = makeLatheProfile([
            [L.rStem * 0.90, L.cupBaseY - 0.028 * S], [L.rStem * 1.48, L.cupBaseY - 0.024 * S],
            [L.rStem * 1.48, L.cupBaseY - 0.010 * S], [L.rStem * 0.90, L.cupBaseY - 0.008 * S]
        ], 16);
        animGroup.add(makeMesh('trophy_ribbon_collar', sashCollarGeo, matCloth));
        sashCollarGeo.dispose();

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const tailPts = [
                [sgn * 0.014 * S, L.cupBaseY - 0.018 * S, L.rStem * 1.25],
                [sgn * 0.036 * S, L.cupBaseY - 0.052 * S, L.rStem * 1.65],
                [sgn * 0.052 * S, L.plinthTopY + 0.026 * S, L.rFoot * 0.86]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.008 * S, 0.010 * S, 0.012 * S], 10, 6, {
                profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`trophy_ribbon_tail_${side}`, tailGeo, matCloth));
            tailGeo.dispose();
        }
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.cupBaseY + L.cupH * 0.35, 0], [0, 0, 0], { provides: 'pickup' });
    addCollider({
        name: 'col_trophy_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthTopY * 0.5, 0],
        halfExtents: [L.plinthW * 0.52, L.plinthTopY * 0.52, L.plinthW * 0.52],
        layer: 'pickup'
    });
    addAutoCollider(animGroup, { name: 'col_trophy_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}