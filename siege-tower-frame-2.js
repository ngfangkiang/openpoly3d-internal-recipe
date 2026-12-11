// Asset: siege_tower_frame | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Tapered medieval timber siege tower frame with iron-rimmed wheels, X-bracing, internal ladder,
// hinged heraldic assault drawbridge, and optional side mantelets, winch, braziers & skinned war banner.

export const meta = {
    id: 'siege_tower_frame',
    name: 'Siege Tower Frame',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['siege_structure', 'articulated_ramp', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['siege_tower', 'medieval', 'timber_frame', 'fortification', 'warfare', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'charred_siege', 'royal_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasWarShieldsAndBanner: { type: 'boolean', group: 'structure', default: true },
        rampOpenAmount: { type: 'number', group: 'state', default: 0.15, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Iron Siege Frame', values: { colorway: 'oak_iron', accentColor: '', tiers: 3, hasWarShieldsAndBanner: true, rampOpenAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Tier Frame', values: { colorway: 'oak_iron', accentColor: '', tiers: 2, hasWarShieldsAndBanner: false, rampOpenAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 4-Tier Belfry', values: { colorway: 'royal_crimson', accentColor: '', tiers: 4, hasWarShieldsAndBanner: true, rampOpenAmount: 0.35, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Siege Assault', values: { colorway: 'charred_siege', accentColor: '#FF9E2C', tiers: 3, hasWarShieldsAndBanner: true, rampOpenAmount: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Assault Frame', values: { colorway: 'charred_siege', accentColor: '#C93B4B', tiers: 3, hasWarShieldsAndBanner: false, rampOpenAmount: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_battering_ram', 'medieval_trebuchet_frame', 'medieval_palisade_gate', 'medieval_siege_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeStrutBetween, makeSubdividedSheet, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'charred_siege', 'royal_crimson'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 2, 4, 3);
    const hasWarShieldsAndBanner = options.hasWarShieldsAndBanner !== undefined ? Boolean(options.hasWarShieldsAndBanner) : true;
    const rampOpenAmount = clamp(options.rampOpenAmount, 0, 1, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tiers, hasWarShieldsAndBanner, rampOpenAmount, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { timber: '#9C6B3F', timberDark: '#6A4424', iron: '#3A414A', brass: '#D4A24C', banner: '#C93B4B', rope: '#C9AE7E', glow: '#FF9E2C' },
        charred_siege: { timber: '#6E513B', timberDark: '#473325', iron: '#2F353E', brass: '#B88940', banner: '#4E5B6B', rope: '#B59B72', glow: '#FF7A24' },
        royal_crimson: { timber: '#A87444', timberDark: '#6E4626', iron: '#434B56', brass: '#E2B44F', banner: '#A82638', rope: '#D6BC8C', glow: '#FFB838' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tiers,
        rWheel: 0.50 * S,
        wheelW: 0.24 * S,
        wheelTrackX: 1.56 * S,
        wheelBaseZ: 1.14 * S,
        chassisY: 0.64 * S,
        chassisH: 0.24 * S,
        baseW: 2.86 * S,
        baseD: 3.04 * S,
        frameWBot: 2.48 * S,
        frameDBot: 2.58 * S,
        frameWTop: 1.88 * S,
        frameDTop: 1.96 * S,
        tierH: 1.36 * S,
        towerH: tiers * 1.36 * S,
        postThick: 0.21 * S,
        beamThick: 0.14 * S,
        braceRadius: 0.058 * S,
        topDeckW: 2.32 * S,
        topDeckD: 2.42 * S,
        topDeckH: 0.16 * S,
        parapetH: 0.78 * S,
        rampW: 1.44 * S,
        rampLen: 1.62 * S,
        rampThick: 0.11 * S,
        rampOpenRad: rampOpenAmount * Math.PI * 0.48
    });

    const deckStartY = L.chassisY + L.chassisH * 0.5;
    const topY = deckStartY + L.towerH;

    const evalFrameHalfW = (t) => (L.frameWBot + (L.frameWTop - L.frameWBot) * t) * 0.5;
    const evalFrameHalfD = (t) => (L.frameDBot + (L.frameDTop - L.frameDBot) * t) * 0.5;

    const matTimber = makeMat('mat_siege_timber', 'wood_natural', { color: pal.timber, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matTimberDark = makeMat('mat_siege_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset });
    const matWheelWood = makeMat('mat_siege_wheel_wood', 'wood_natural', { color: pal.timberDark, roughness: 0.74, metalness: 0.03, aoAxis: 'radial_x' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matWheelIron = makeMat('mat_siege_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_siege_rope', 'cloth_accent', { color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matBanner = makeMat('mat_siege_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_siege_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siege_timber) matByName.mat_siege_timber.color.set(p.timber);
        if (matByName.mat_siege_timber_dark) matByName.mat_siege_timber_dark.color.set(p.timberDark);
        if (matByName.mat_siege_wheel_wood) matByName.mat_siege_wheel_wood.color.set(p.timberDark);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_wheel_iron) matByName.mat_siege_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_banner) matByName.mat_siege_banner.color.set(p.banner);
        if (matByName.mat_siege_rope) matByName.mat_siege_rope.color.set(p.rope);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(g);
            setDayEmissive(matByName.mat_siege_ember, g, 0.28);
            setNightEmissive(matByName.mat_siege_ember, g, 1.65);
        }
    });

    // ---- 1. Undercarriage Chassis, Axles & 4 Iron-Rimmed Siege Wheels ----
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.chassisH, L.baseD + 0.34 * S, 0.035 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const runner = markNamedPart(makeMesh(`chassis_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matTimberDark));
        runner.position.set(sx * (L.frameWBot * 0.5), L.chassisY, 0);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.chassisH * 0.88, 0.26 * S, 0.03 * S, 2, 2.45));
    for (const sz of [-1, 1]) {
        const sill = makeMesh(`chassis_cross_sill_${sz > 0 ? 'f' : 'b'}`, sillGeo, matTimberDark);
        sill.position.set(0, L.chassisY + 0.015 * S, sz * (L.frameDBot * 0.5));
        animGroup.add(sill);
    }
    sillGeo.dispose();

    const baseDeck = markNamedPart(makeMesh('chassis_base_deck', makeRoundedBox(L.frameWBot - 0.06 * S, 0.12 * S, L.frameDBot - 0.06 * S, 0.024 * S, 2, 2.5), matTimber));
    baseDeck.position.set(0, deckStartY - 0.02 * S, 0);
    animGroup.add(baseDeck);

    // Rear push-handles & front bumper timbers
    const pushBarGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.72 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pushBar = makeMesh(`chassis_push_bar_${sx > 0 ? 'l' : 'r'}`, pushBarGeo, matTimberDark);
        pushBar.position.set(sx * 0.76 * S, L.chassisY + 0.02 * S, -(L.baseD * 0.5 + 0.26 * S));
        animGroup.add(pushBar);
    }
    pushBarGeo.dispose();

    const axleGeo = makeLatheProfile([
        [0, -(L.wheelTrackX + 0.24 * S)],
        [0.095 * S, -(L.wheelTrackX + 0.24 * S)],
        [0.115 * S, -(L.wheelTrackX - 0.12 * S)],
        [0.115 * S, L.wheelTrackX - 0.12 * S],
        [0.095 * S, L.wheelTrackX + 0.24 * S],
        [0, L.wheelTrackX + 0.24 * S]
    ], 10);
    const wheelRimGeo = makeLatheProfile([
        [L.rWheel * 0.80, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.48],
        [L.rWheel, L.wheelW * 0.48],
        [L.rWheel * 0.80, L.wheelW * 0.5],
        [L.rWheel * 0.78, L.wheelW * 0.42],
        [L.rWheel * 0.78, -L.wheelW * 0.42],
        [L.rWheel * 0.80, -L.wheelW * 0.5]
    ], 16);
    const wheelFelloeGeo = makeLatheProfile([
        [L.rWheel * 0.28, -L.wheelW * 0.42],
        [L.rWheel * 0.82, -L.wheelW * 0.42],
        [L.rWheel * 0.82, L.wheelW * 0.42],
        [L.rWheel * 0.28, L.wheelW * 0.42],
        [L.rWheel * 0.28, -L.wheelW * 0.42]
    ], 16);
    const wheelHubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.68],
        [0.18 * S, -L.wheelW * 0.62],
        [0.22 * S, -L.wheelW * 0.44],
        [0.22 * S, L.wheelW * 0.44],
        [0.18 * S, L.wheelW * 0.62],
        [0, L.wheelW * 0.68]
    ], 12);
    const spokeGeo = makeRoundedBox(L.wheelW * 0.52, L.rWheel * 1.62, 0.11 * S, 0.02 * S, 1, 2.5);
    const axleBracketGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.025 * S, 1, 2.5);

    for (const sz of [-1, 1]) {
        const az = sz * L.wheelBaseZ;
        const axle = markNamedPart(makeMesh(`siege_axle_${sz > 0 ? 'f' : 'r'}`, axleGeo, matTimberDark));
        axle.rotation.z = Math.PI * 0.5;
        axle.position.set(0, L.rWheel, az);
        animGroup.add(axle);

        for (const sx of [-1, 1]) {
            const sideTag = `${sz > 0 ? 'f' : 'r'}${sx > 0 ? 'l' : 'r'}`;
            const brk = makeMesh(`axle_bracket_${sideTag}`, axleBracketGeo, matIron);
            brk.position.set(sx * (L.frameWBot * 0.5), L.rWheel + 0.08 * S, az);
            animGroup.add(brk);

            const wx = sx * L.wheelTrackX;
            const rim = markNamedPart(makeMesh(`siege_wheel_rim_${sideTag}`, wheelRimGeo, matWheelIron));
            rim.rotation.z = Math.PI * 0.5;
            rim.position.set(wx, L.rWheel, az);

            const felloe = makeMesh(`siege_wheel_disk_${sideTag}`, wheelFelloeGeo, matWheelWood);
            felloe.rotation.z = Math.PI * 0.5;
            felloe.position.set(wx, L.rWheel, az);

            const hub = makeMesh(`siege_wheel_hub_${sideTag}`, wheelHubGeo, matWheelIron);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(wx, L.rWheel, az);

            const spA = makeMesh(`siege_wheel_spoke_a_${sideTag}`, spokeGeo, matWheelWood);
            spA.position.set(wx, L.rWheel, az);
            const spB = makeMesh(`siege_wheel_spoke_b_${sideTag}`, spokeGeo, matWheelWood);
            spB.position.set(wx, L.rWheel, az);
            spB.rotation.x = Math.PI * 0.5;

            animGroup.add(rim, felloe, hub, spA, spB);
        }
    }
    axleGeo.dispose(); wheelRimGeo.dispose(); wheelFelloeGeo.dispose(); wheelHubGeo.dispose(); spokeGeo.dispose(); axleBracketGeo.dispose();

    // ---- 2. Four Canted Corner Timber Uprights & Iron Base Shoes ----
    const ironShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.06 * S, 0.28 * S, L.postThick + 0.06 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pBot = [sx * evalFrameHalfW(0), deckStartY - 0.04 * S, sz * evalFrameHalfD(0)];
            const pTop = [sx * evalFrameHalfW(1), topY + 0.04 * S, sz * evalFrameHalfD(1)];
            const postTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = makeStrutBetween(`tower_corner_post_${postTag}`, pBot, pTop, [L.postThick * 0.62, L.postThick * 0.54], matTimberDark, {
                parent: animGroup, embed: 0.04 * S, radialSeg: 8
            });
            markNamedPart(post);

            const shoe = makeMesh(`tower_post_shoe_${postTag}`, ironShoeGeo, matIron);
            shoe.position.set(pBot[0], deckStartY + 0.10 * S, pBot[2]);
            animGroup.add(shoe);
        }
    }
    ironShoeGeo.dispose();

    // ---- 3. Multi-Tier Horizontal Ledgers, Decks, X-Bracing & Front Armor Beams ----
    const bracketGeo = makeRoundedBox(0.26 * S, 0.18 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const rivetGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.045 * S, 0.014 * S, 1, 2.6);

    for (let i = 0; i < tiers; i++) {
        const t0 = i / tiers;
        const t1 = (i + 1) / tiers;
        const y0 = deckStartY + i * L.tierH;
        const y1 = deckStartY + (i + 1) * L.tierH;
        const hw0 = evalFrameHalfW(t0), hd0 = evalFrameHalfD(t0);
        const hw1 = evalFrameHalfW(t1), hd1 = evalFrameHalfD(t1);
        const hwMid = (hw0 + hw1) * 0.5, hdMid = (hd0 + hd1) * 0.5;
        const yMid = (y0 + y1) * 0.5;

        // Horizontal perimeter ledgers at top of tier i (inset slightly in Y to avoid coplanar overlap)
        const ledgerXGeo = makeRoundedBox(hw1 * 2.0 + 0.06 * S, L.beamThick, L.beamThick * 0.92, 0.022 * S, 1, 2.5);
        const ledgerZGeo = makeRoundedBox(L.beamThick * 0.92, L.beamThick, hd1 * 2.0 + 0.06 * S, 0.022 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const lx = makeMesh(`tier_${i + 1}_ledger_${sz > 0 ? 'f' : 'b'}`, ledgerXGeo, matTimber);
            lx.position.set(0, y1 - L.beamThick * 0.42, sz * hd1);
            animGroup.add(lx);
        }
        for (const sx of [-1, 1]) {
            const lz = makeMesh(`tier_${i + 1}_ledger_${sx > 0 ? 'l' : 'r'}`, ledgerZGeo, matTimber);
            lz.position.set(sx * hw1, y1 - L.beamThick * 0.42 + 0.012 * S, 0);
            animGroup.add(lz);
        }
        ledgerXGeo.dispose(); ledgerZGeo.dispose();

        // Intermediate floor deck (skip top tier since assault deck sits on topY)
        if (i < tiers - 1) {
            const deckW = hw1 * 1.92;
            const deckD = hd1 * 1.92;
            // Split into main floor + ladder hatch side strip so soldiers have a climbable opening
            const mainFloor = makeMesh(`tier_${i + 1}_deck_main`, makeRoundedBox(deckW * 0.64, 0.09 * S, deckD, 0.018 * S, 1, 2.5), matTimber);
            mainFloor.position.set(-deckW * 0.18, y1 + 0.03 * S, 0);
            const hatchFloor = makeMesh(`tier_${i + 1}_deck_strip`, makeRoundedBox(deckW * 0.34, 0.09 * S, deckD * 0.52, 0.018 * S, 1, 2.5), matTimber);
            hatchFloor.position.set(deckW * 0.32, y1 + 0.03 * S, deckD * 0.24);
            animGroup.add(mainFloor, hatchFloor);
        }

        // Diagonal X-bracing on left (+X), right (-X), and rear (-Z) faces (offset by ±0.03*S to eliminate Z-fighting)
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`tier_${i + 1}_brace_${sTag}_a`, [sx * (hw0 - 0.025 * S), y0 + 0.08 * S, -hd0 + 0.08 * S], [sx * (hw1 - 0.025 * S), y1 - 0.08 * S, hd1 - 0.08 * S], L.braceRadius, matTimber, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
            makeStrutBetween(`tier_${i + 1}_brace_${sTag}_b`, [sx * (hw0 + 0.025 * S), y0 + 0.08 * S, hd0 - 0.08 * S], [sx * (hw1 + 0.025 * S), y1 - 0.08 * S, -hd1 + 0.08 * S], L.braceRadius, matTimber, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        }
        makeStrutBetween(`tier_${i + 1}_brace_back_a`, [-hw0 + 0.08 * S, y0 + 0.08 * S, -(hd0 - 0.025 * S)], [hw1 - 0.08 * S, y1 - 0.08 * S, -(hd1 - 0.025 * S)], L.braceRadius, matTimber, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        makeStrutBetween(`tier_${i + 1}_brace_back_b`, [hw0 - 0.08 * S, y0 + 0.08 * S, -(hd0 + 0.025 * S)], [-hw1 + 0.08 * S, y1 - 0.08 * S, -(hd1 + 0.025 * S)], L.braceRadius, matTimber, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });

        // Armored front (+Z) heavy timber fascia planks + iron bolt studs
        const frontBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(hwMid * 2.04, 0.28 * S, 0.13 * S, 0.024 * S, 1, 2.45));
        for (const [bi, yOff] of [[-0.28 * S], [0.24 * S]].map((v, idx) => [idx, v[0]])) {
            const fb = makeMesh(`tier_${i + 1}_front_armor_${bi + 1}`, frontBeamGeo, matTimber);
            const zFront = hdMid + (yOff < 0 ? 0.025 * S : -0.025 * S) + 0.03 * S;
            fb.position.set(0, yMid + yOff, zFront);
            fb.rotation.z = (rand() - 0.5) * 0.025;
            animGroup.add(fb);
            for (const rx of [-hwMid * 0.72, 0, hwMid * 0.72]) {
                const rv = makeMesh(`tier_${i + 1}_rivet_${bi + 1}_${rx > 0 ? 'l' : rx < 0 ? 'r' : 'c'}`, rivetGeo, matIron);
                rv.position.set(rx, yMid + yOff, zFront + 0.068 * S);
                animGroup.add(rv);
            }
        }
        frontBeamGeo.dispose();

        // Corner iron gusset collars
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const col = makeMesh(`tier_${i + 1}_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
                col.position.set(sx * hw1, y1 - L.beamThick * 0.42, sz * hd1);
                animGroup.add(col);
            }
        }
    }
    bracketGeo.dispose(); rivetGeo.dispose();

    // ---- 4. Internal Climbing Ladder (Base Deck -> Top Assault Platform) ----
    const ladderX = L.frameWTop * 0.34;
    const ladZBot = -L.frameDBot * 0.34;
    const ladZTop = -L.frameDTop * 0.26;
    for (const dx of [-0.24 * S, 0.24 * S]) {
        makeStrutBetween(`ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladderX + dx, deckStartY, ladZBot], [ladderX + dx, topY + 0.14 * S, ladZTop], 0.034 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    }
    const rungCount = tiers * 4;
    for (let r = 1; r <= rungCount; r++) {
        const u = r / (rungCount + 1);
        const ry = deckStartY + u * L.towerH;
        const rz = ladZBot + (ladZTop - ladZBot) * u;
        makeStrutBetween(`ladder_rung_${r}`, [ladderX - 0.24 * S, ry, rz], [ladderX + 0.24 * S, ry, rz], 0.022 * S, matTimber, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    // ---- 5. Top Assault Platform, Corbel Brackets & Crenellated Parapet ----
    const topDeck = markNamedPart(makeMesh('tower_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.topDeckW, L.topDeckH, L.topDeckD, 0.03 * S, 2, 2.45)), matTimber));
    topDeck.position.set(0, topY + L.topDeckH * 0.5, 0);
    animGroup.add(topDeck);

    // Corbel support struts under top deck overhang
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`top_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * evalFrameHalfW(0.84), topY - 0.52 * S, sz * evalFrameHalfD(0.84)],
                [sx * (L.topDeckW * 0.44), topY + 0.02 * S, sz * (L.topDeckD * 0.44)],
                0.052 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
            );
        }
    }

    const parapetBaseY = topY + L.topDeckH - 0.02 * S;
    const sideParaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.parapetH, L.topDeckD - 0.08 * S, 0.025 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const sp = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, sideParaGeo, matTimberDark);
        sp.position.set(sx * (L.topDeckW * 0.5 - 0.07 * S), parapetBaseY + L.parapetH * 0.5, 0);
        animGroup.add(sp);
    }
    sideParaGeo.dispose();

    const rearPara = makeMesh('parapet_wall_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.topDeckW - 0.28 * S, L.parapetH * 0.92, 0.14 * S, 0.025 * S, 2, 2.45)), matTimberDark);
    rearPara.position.set(0, parapetBaseY + L.parapetH * 0.46, -(L.topDeckD * 0.5 - 0.07 * S));
    animGroup.add(rearPara);

    // Front twin parapet gateposts framing the drawbridge
    const gatePostH = L.parapetH + 0.84 * S;
    const gatePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, gatePostH, 0.18 * S, 0.03 * S, 2, 2.5));
    const gatePostX = L.rampW * 0.5 + 0.14 * S;
    const gatePostZ = L.topDeckD * 0.5 - 0.10 * S;
    for (const sx of [-1, 1]) {
        const gp = markNamedPart(makeMesh(`drawbridge_post_${sx > 0 ? 'l' : 'r'}`, gatePostGeo, matTimberDark));
        gp.position.set(sx * gatePostX, parapetBaseY + gatePostH * 0.5, gatePostZ);
        animGroup.add(gp);
    }
    gatePostGeo.dispose();

    // Overhead cross-lintel above drawbridge posts
    const topLintel = makeMesh('drawbridge_top_lintel', bakeConvexEdgeHighlight(makeRoundedBox(gatePostX * 2.0 + 0.26 * S, 0.16 * S, 0.18 * S, 0.028 * S, 2, 2.5)), matTimber);
    topLintel.position.set(0, parapetBaseY + gatePostH - 0.06 * S, gatePostZ);
    animGroup.add(topLintel);

    // Chunky crenellation merlons on sides & back
    const merlonGeo = makeRoundedBox(0.18 * S, 0.26 * S, 0.42 * S, 0.026 * S, 1, 2.45);
    for (const sx of [-1, 1]) {
        for (const mz of [-0.72 * S, 0, 0.72 * S]) {
            const m = makeMesh(`parapet_merlon_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : mz < 0 ? 'b' : 'm'}`, merlonGeo, matTimber);
            m.position.set(sx * (L.topDeckW * 0.5 - 0.07 * S), parapetBaseY + L.parapetH + 0.11 * S, mz);
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();

    // ---- 6. Articulated Hinged Drawbridge Assault Ramp (+X Pitch Opens Forward) ----
    const hingeY = topY + L.topDeckH;
    const hingeZ = L.topDeckD * 0.5 - 0.06 * S;
    const drawbridgePivot = markNamedPart(mountPivotAtLocal('drawbridge_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'drawbridge_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 95] }, defaultOpenRatio: rampOpenAmount
    }));
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_open_offset', { rot: [L.rampOpenRad, 0, 0] });

    const rampMesh = markNamedPart(makeMesh('drawbridge_ramp_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampLen, L.rampThick, 0.026 * S, 2, 2.45)), matTimber));
    rampMesh.position.set(0, L.rampLen * 0.5, 0);
    drawbridgeOffset.add(rampMesh);

    const strapGeo = makeRoundedBox(0.11 * S, L.rampLen * 0.90, L.rampThick + 0.036 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`drawbridge_iron_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(sx * (L.rampW * 0.36), L.rampLen * 0.48, 0);
        drawbridgeOffset.add(strap);
    }
    strapGeo.dispose();

    const cleatGeo = makeRoundedBox(L.rampW * 0.86, 0.055 * S, 0.05 * S, 0.012 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const cleat = makeMesh(`drawbridge_cleat_${c + 1}`, cleatGeo, matTimberDark);
        cleat.position.set(0, 0.26 * S + c * 0.36 * S, -L.rampThick * 0.5 - 0.016 * S);
        drawbridgeOffset.add(cleat);
    }
    cleatGeo.dispose();

    // 512px Medieval Heraldry Decal on outer (+Z) face of drawbridge
    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.banner, primaryColor: '#E6B84C', accentColor: pal.iron });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('drawbridge_heraldry_crest', rampMesh, heraldryMat, [0.76 * S, 0.76 * S], {
        face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.008 * S, parent: drawbridgeOffset
    });

    // Twin iron suspension chains bridged dynamically from gateposts to drawbridge rings at current rampOpenRad
    const chainAttachDist = L.rampLen * 0.76;
    const chainEndY = hingeY + Math.cos(L.rampOpenRad) * chainAttachDist;
    const chainEndZ = hingeZ + Math.sin(L.rampOpenRad) * chainAttachDist;
    for (const sx of [-1, 1]) {
        makeStrutBetween(`drawbridge_chain_${sx > 0 ? 'l' : 'r'}`,
            [sx * (gatePostX - 0.04 * S), parapetBaseY + gatePostH - 0.14 * S, gatePostZ + 0.06 * S],
            [sx * (L.rampW * 0.46), chainEndY, chainEndZ],
            0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S, radialSeg: 6 }
        );
    }

    // ---- 7. Optional Structure Knob: Side Mantelet Shields, Hoisting Winch, Braziers & Skinned War Banner ----
    const brazierEmberPos = [evalFrameHalfW(0.75) + 0.44 * S, deckStartY + L.towerH * 0.78, 0.28 * S];

    if (hasWarShieldsAndBanner) {
        // Asymmetric Right-Side (-X) Hoisting Winch & Crank Wheel
        const winchX = -(evalFrameHalfW(0.18) + 0.28 * S);
        const winchY = deckStartY + 0.56 * S;
        const winchDrum = markNamedPart(makeMesh('siege_winch_drum', makeLatheProfile([
            [0, -0.34 * S], [0.16 * S, -0.34 * S], [0.16 * S, -0.28 * S],
            [0.11 * S, -0.26 * S], [0.11 * S, 0.26 * S],
            [0.16 * S, 0.28 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]
        ], 12), matRope));
        winchDrum.rotation.x = Math.PI * 0.5;
        winchDrum.position.set(winchX, winchY, -0.18 * S);
        animGroup.add(winchDrum);

        for (const dz of [-0.36 * S, 0.36 * S]) {
            makeStrutBetween(`winch_bracket_${dz > 0 ? 'f' : 'b'}`,
                [-evalFrameHalfW(0.18), winchY, -0.18 * S + dz],
                [winchX - 0.08 * S, winchY, -0.18 * S + dz],
                0.042 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
            );
        }
        const crankWheel = makeMesh('siege_winch_wheel', new THREE.TorusGeometry(0.24 * S, 0.032 * S, 8, 14), matBrass);
        crankWheel.position.set(winchX, winchY, 0.24 * S);
        animGroup.add(crankWheel);

        // Asymmetric Left-Side (+X) Forged Iron Fire Brazier + Secondary Top-Right Parapet Brazier
        const bowlGeo = makeLatheProfile([[0, 0], [0.14 * S, 0.04 * S], [0.22 * S, 0.20 * S], [0.19 * S, 0.22 * S], [0.10 * S, 0.08 * S], [0, 0.06 * S]], 12);
        const emberGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1 });

        makeStrutBetween('brazier_side_arm', [evalFrameHalfW(0.75), brazierEmberPos[1] - 0.18 * S, 0.28 * S], [brazierEmberPos[0], brazierEmberPos[1] - 0.08 * S, 0.28 * S], 0.034 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        const sideBowl = markNamedPart(makeMesh('siege_brazier_side', bowlGeo, matIron));
        sideBowl.position.set(brazierEmberPos[0], brazierEmberPos[1] - 0.16 * S, brazierEmberPos[2]);
        const sideEmber = makeMesh('siege_ember_side', emberGeo, matGlow, false);
        sideEmber.position.set(brazierEmberPos[0], brazierEmberPos[1] + 0.02 * S, brazierEmberPos[2]);
        animGroup.add(sideBowl, sideEmber);

        const topBrazPos = [-(L.topDeckW * 0.5 - 0.08 * S), parapetBaseY + L.parapetH + 0.24 * S, -(L.topDeckD * 0.5 - 0.10 * S)];
        const topBowl = makeMesh('siege_brazier_top', bowlGeo, matIron);
        topBowl.position.set(topBrazPos[0], topBrazPos[1] - 0.12 * S, topBrazPos[2]);
        const topEmber = makeMesh('siege_ember_top', emberGeo, matGlow, false);
        topEmber.position.set(topBrazPos[0], topBrazPos[1] + 0.06 * S, topBrazPos[2]);
        animGroup.add(topBowl, topEmber);
        bowlGeo.dispose(); emberGeo.dispose();

        // Side Timber Mantelet Shields on Upper Tier Flanks
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.78 * S, 0.62 * S, 0.022 * S, 2, 2.45));
        const bossGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.01 * S], [0.09 * S, 0.04 * S], [0, 0.06 * S]], 10);
        const shieldY = topY - L.tierH * 0.48;
        const shieldHW = evalFrameHalfW((tiers - 0.48) / tiers) + 0.09 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-0.46 * S, 0.46 * S]) {
                const sh = makeMesh(`mantelet_shield_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shieldGeo, matTimberDark);
                sh.position.set(sx * shieldHW, shieldY, sz);
                const boss = makeMesh(`mantelet_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
                boss.rotation.z = -sx * Math.PI * 0.5;
                boss.position.set(sx * (shieldHW + 0.035 * S), shieldY, sz);
                animGroup.add(sh, boss);
            }
        }
        shieldGeo.dispose(); bossGeo.dispose();

        // Asymmetric Rear-Left War Flagpole & Skinned Pennant Banner (flag_1..3_bone)
        const poleX = L.topDeckW * 0.44;
        const poleZ = -(L.topDeckD * 0.44);
        const poleH = 2.05 * S;
        const flagpole = markNamedPart(makeMesh('siege_flagpole', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, poleH], [0, poleH + 0.14 * S]], 10), matTimberDark));
        flagpole.position.set(poleX, parapetBaseY + L.parapetH - 0.12 * S, poleZ);
        animGroup.add(flagpole);

        const bannerW = 0.03 * S;
        const bannerH = 0.68 * S;
        const bannerLen = 1.24 * S;
        const bannerGeo = makeSubdividedSheet(bannerLen, bannerH, bannerW, {
            segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.12 * S, pleatAmp: 0.045 * S, pleatCount: 2, centered: false
        });
        bannerGeo.rotateY(Math.PI * 0.5);
        const bannerRig = bindAutoSkinByAxis('siege_war_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'z', invert: true, pinRoot: true, parent: animGroup
        });
        bannerRig.group.position.set(poleX, parapetBaseY + L.parapetH + poleH - 0.22 * S, poleZ - 0.04 * S);
        bannerRig.mesh.receiveShadow = false;
        markNamedPart(bannerRig.mesh);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, topY + L.topDeckH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', drawbridgeOffset, [0, L.rampLen * 0.85, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });
    addSocket('vfx_emitter', animGroup, [brazierEmberPos[0], brazierEmberPos[1] + 0.08 * S, brazierEmberPos[2]], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_siege_base', type: 'box', parentNode: animGroup,
        center: [0, L.rWheel + 0.12 * S, 0],
        halfExtents: [L.wheelTrackX + L.wheelW * 0.55, L.rWheel + 0.12 * S, L.baseD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_siege_frame', type: 'box', parentNode: animGroup,
        center: [0, deckStartY + (L.towerH + L.parapetH) * 0.5, 0],
        halfExtents: [L.frameWBot * 0.52, (L.towerH + L.parapetH) * 0.5, L.frameDBot * 0.52],
        layer: 'architecture'
    });
    addAutoCollider(rampMesh, { name: 'col_siege_drawbridge', type: 'box', parentNode: drawbridgeOffset, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}