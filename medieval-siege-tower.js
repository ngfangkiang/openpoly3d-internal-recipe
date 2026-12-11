// Asset: medieval_siege_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Wheeled timber siege tower with hinged drawbridge ramp, radial-AO oak wheels, war brazier, and optional battering ram.

export const meta = {
    id: 'medieval_siege_tower',
    name: 'Medieval Siege Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['siege_engine', 'drawbridge_ramp', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['medieval', 'siege_tower', 'fortification', 'war_machine', 'timber', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'crimson_crusade', 'charred_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerFloors: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasRamAndShields: { type: 'boolean', group: 'structure', default: true },
        drawbridgeOpen: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Iron Belfry',
            values: { colorway: 'oak_iron', accentColor: '', towerFloors: 3, hasRamAndShields: true, drawbridgeOpen: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Assault Tower',
            values: { colorway: 'oak_iron', accentColor: '', towerFloors: 2, hasRamAndShields: false, drawbridgeOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crusade Siege',
            values: { colorway: 'crimson_crusade', accentColor: '', towerFloors: 4, hasRamAndShields: true, drawbridgeOpen: 0.85, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ember Siege',
            values: { colorway: 'charred_obsidian', accentColor: '#FF9E2C', towerFloors: 3, hasRamAndShields: true, drawbridgeOpen: 0.45, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Bare Belfry',
            values: { colorway: 'crimson_crusade', accentColor: '#FF6B2B', towerFloors: 4, hasRamAndShields: false, drawbridgeOpen: 0.7, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['medieval_battering_ram', 'medieval_trebuchet', 'medieval_castle_gatehouse', 'medieval_palisade_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'crimson_crusade', 'charred_obsidian'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerFloors = clampInt(options.towerFloors, 2, 4, 3);
    const hasRamAndShields = options.hasRamAndShields !== undefined ? Boolean(options.hasRamAndShields) : true;
    const drawbridgeOpen = clamp(options.drawbridgeOpen, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerFloors, hasRamAndShields, drawbridgeOpen, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: {
            oak: '#8E5F36', darkWood: '#5A391E', hide: '#A8845B', roof: '#465260',
            iron: '#3B424D', brass: '#D4A24C', banner: '#2F6FD6', ember: '#FF9E2C'
        },
        crimson_crusade: {
            oak: '#82522E', darkWood: '#4E2F18', hide: '#B5946B', roof: '#7D2E38',
            iron: '#353B45', brass: '#E0AF4E', banner: '#C93B4B', ember: '#FF9E2C'
        },
        charred_obsidian: {
            oak: '#5B4638', darkWood: '#3A2C23', hide: '#6D5D50', roof: '#323842',
            iron: '#2C313A', brass: '#C7923E', banner: '#B8432E', ember: '#FF7B24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const emberHex = resolveHex(accentColor, pal.ember);

    const floorH = 1.18 * S;
    const towerH = towerFloors * floorH;
    const baseW = 2.08 * S;
    const baseD = 2.30 * S;
    const taper = 0.82;
    const topW = baseW * taper;
    const topD = baseD * taper;
    const towerBaseY = 0.66 * S;
    const deckY = towerBaseY + towerH;

    const L = strictLayout({
        S,
        towerFloors,
        hasRamAndShields,
        drawbridgeOpen,
        rWheel: 0.56 * S,
        wheelW: 0.22 * S,
        wheelTrackX: 1.34 * S,
        wheelAxleZ: 1.18 * S,
        sledW: 2.20 * S,
        sledD: 3.10 * S,
        sledH: 0.26 * S,
        sledY: 0.56 * S,
        towerBaseY,
        floorH,
        towerH,
        baseW,
        baseD,
        taper,
        topW,
        topD,
        deckY,
        deckW: topW + 0.44 * S,
        deckD: topD + 0.44 * S,
        deckH: 0.18 * S,
        parapetH: 0.78 * S,
        rampW: topW * 0.72,
        rampH: 1.66 * S,
        rampThick: 0.11 * S,
        rShield: 0.34 * S,
        rRam: 0.15 * S,
        rBrazier: 0.22 * S
    });

    const matOak = makeMat('mat_siege_oak', 'wood_natural', { color: pal.oak, roughness: 0.76, metalness: 0.03 });
    const matDarkWood = makeMat('mat_siege_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.04 });
    const matHide = makeMat('mat_siege_hide', 'primary_surface', { color: pal.hide, roughness: 0.66, metalness: 0.02, microKind: 'leather' });
    const matRoof = makeMat('mat_siege_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matWheelWood = makeMat('mat_siege_wheel_wood', 'wood_natural', { color: pal.oak, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_siege_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matBanner = makeMat('mat_siege_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRope = makeMat('mat_siege_rope', 'secondary_trim', { color: '#C5A572', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_siege_oak) matByName.mat_siege_oak.color.set(p.oak);
        if (matByName.mat_siege_darkwood) matByName.mat_siege_darkwood.color.set(p.darkWood);
        if (matByName.mat_siege_hide) matByName.mat_siege_hide.color.set(p.hide);
        if (matByName.mat_siege_roof) matByName.mat_siege_roof.color.set(p.roof);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_wheel_wood) matByName.mat_siege_wheel_wood.color.set(p.oak);
        if (matByName.mat_siege_wheel_iron) matByName.mat_siege_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_banner) matByName.mat_siege_banner.color.set(p.banner);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(ex);
            setDayEmissive(matByName.mat_siege_ember, ex, 0.24);
            setNightEmissive(matByName.mat_siege_ember, ex, 1.55);
        }
    });

    const evalScaleAtY = (y) => 1 - (1 - L.taper) * clamp((y - L.towerBaseY) / L.towerH, 0, 1, 0);
    const evalHalfWAtY = (y) => L.baseW * 0.5 * evalScaleAtY(y);
    const evalHalfDAtY = (y) => L.baseD * 0.5 * evalScaleAtY(y);
    const wallSlopeZ = Math.atan2(L.baseD * 0.5 * (1 - L.taper), L.towerH);
    const wallSlopeX = Math.atan2(L.baseW * 0.5 * (1 - L.taper), L.towerH);

    // 1. Heavy Wheeled Undercarriage Sled Frame
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.sledH, L.sledD, 0.035 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const runner = makeMesh(`sled_runner_${sgn > 0 ? 'l' : 'r'}`, runnerGeo, matDarkWood);
        runner.position.set(sgn * (L.sledW * 0.5 - 0.14 * S), L.sledY, 0);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    const crossTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW - 0.10 * S, L.sledH * 0.88, 0.24 * S, 0.03 * S, 2, 2.5));
    for (const [idx, cz] of [-1.18 * S, 0, 1.18 * S].entries()) {
        const tie = makeMesh(`sled_crosstie_${idx + 1}`, crossTieGeo, matOak);
        tie.position.set(0, L.sledY + 0.015 * S, cz);
        animGroup.add(tie);
    }
    crossTieGeo.dispose();

    const sledDeck = markNamedPart(makeMesh('siege_chassis_deck', makeRoundedBox(L.sledW - 0.04 * S, 0.10 * S, L.sledD - 0.28 * S, 0.025 * S, 2, 2.5), matOak));
    sledDeck.position.set(0, L.sledY + L.sledH * 0.5 + 0.03 * S, 0);
    animGroup.add(sledDeck);

    const frontBumper = makeMesh('sled_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.sledW + 0.14 * S, 0.24 * S, 0.20 * S, 0.035 * S, 2, 2.5)), matIron);
    frontBumper.position.set(0, L.sledY + 0.02 * S, L.sledD * 0.5 + 0.04 * S);
    animGroup.add(frontBumper);

    const bumperSpikeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.048 * S, 0.12 * S], [0, 0.24 * S]], 8);
    bumperSpikeGeo.rotateX(Math.PI * 0.5);
    for (const [si, sx] of [-0.72 * S, 0, 0.72 * S].entries()) {
        const sp = makeMesh(`bumper_spike_${si + 1}`, bumperSpikeGeo, matIron);
        sp.position.set(sx, L.sledY + 0.02 * S, L.sledD * 0.5 + 0.12 * S);
        animGroup.add(sp);
    }
    bumperSpikeGeo.dispose();

    // Rear push-bar assembly (back_34 detail)
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rear_push_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.78 * S, L.sledY + 0.06 * S, -L.sledD * 0.45], [sgn * 0.78 * S, L.sledY + 0.24 * S, -L.sledD * 0.5 - 0.36 * S], 0.06 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    }
    makeStrutBetween('rear_push_crossbar', [-0.88 * S, L.sledY + 0.24 * S, -L.sledD * 0.5 - 0.36 * S], [0.88 * S, L.sledY + 0.24 * S, -L.sledD * 0.5 - 0.36 * S], 0.055 * S, matOak, { parent: animGroup, embed: 0.02 * S });

    // 2. Four Heavy Iron-Rimmed Timber Wheels (radial_x AO, zeroed pivots)
    const wheelDiscGeo = makeLatheProfile([
        [0, -L.wheelW * 0.44], [L.rWheel * 0.90, -L.wheelW * 0.44],
        [L.rWheel * 0.90, L.wheelW * 0.44], [0, L.wheelW * 0.44]
    ], 16);
    wheelDiscGeo.rotateZ(Math.PI * 0.5);

    const wheelTireGeo = makeLatheProfile([
        [L.rWheel * 0.87, -L.wheelW * 0.50], [L.rWheel, -L.wheelW * 0.48],
        [L.rWheel, L.wheelW * 0.48], [L.rWheel * 0.87, L.wheelW * 0.50],
        [L.rWheel * 0.87, -L.wheelW * 0.50]
    ], 16);
    wheelTireGeo.rotateZ(Math.PI * 0.5);

    const wheelHubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.68], [L.rWheel * 0.22, -L.wheelW * 0.62],
        [L.rWheel * 0.26, -L.wheelW * 0.45], [L.rWheel * 0.26, L.wheelW * 0.45],
        [L.rWheel * 0.22, L.wheelW * 0.62], [0, L.wheelW * 0.68]
    ], 12);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 0.96, L.rWheel * 1.72, 0.11 * S, 0.018 * S, 1, 2.5));

    for (const [axleTag, zPos] of [['f', L.wheelAxleZ], ['r', -L.wheelAxleZ]]) {
        makeStrutBetween(`siege_axle_${axleTag}`, [-L.wheelTrackX, L.rWheel, zPos], [L.wheelTrackX, L.rWheel, zPos], 0.085 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, animGroup, [sgn * L.wheelTrackX, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const disc = makeMesh(`wheel_disc_${axleTag}${side}`, wheelDiscGeo, matWheelWood);
            const tire = makeMesh(`wheel_tire_${axleTag}${side}`, wheelTireGeo, matWheelIron);
            const hub = makeMesh(`wheel_hub_${axleTag}${side}`, wheelHubGeo, matWheelIron);
            const sp1 = makeMesh(`wheel_spoke_a_${axleTag}${side}`, spokeGeo, matWheelWood);
            const sp2 = makeMesh(`wheel_spoke_b_${axleTag}${side}`, spokeGeo, matWheelWood);
            sp2.rotation.x = Math.PI * 0.5;
            wPivot.add(disc, tire, hub, sp1, sp2);
        }
    }
    wheelDiscGeo.dispose(); wheelTireGeo.dispose(); wheelHubGeo.dispose(); spokeGeo.dispose();

    // 3. Tapered Multi-Tier Timber Siege Tower Body
    const towerCore = markNamedPart(makeMesh('siege_tower_core', makeRoundedBox(L.baseW, L.towerH, L.baseD, 0.08 * S, 2, 2.45, L.taper), matOak));
    towerCore.position.set(0, L.towerBaseY + L.towerH * 0.5, 0);
    animGroup.add(towerCore);

    // 4 Canted Corner Timber Posts following exact tower taper
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pBot = [sx * (L.baseW * 0.49), L.towerBaseY - 0.04 * S, sz * (L.baseD * 0.49)];
            const pTop = [sx * (L.topW * 0.49), L.deckY + 0.04 * S, sz * (L.topD * 0.49)];
            makeStrutBetween(`corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pBot, pTop, 0.105 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // Horizontal Tier Bands, Side X-Bracing & Boiled Leather Fire-Retardant Hides
    const rivetGeo = new THREE.SphereGeometry(0.032 * S, 6, 5);
    for (let fl = 0; fl < L.towerFloors; fl++) {
        const yBot = L.towerBaseY + fl * L.floorH;
        const yMid = yBot + L.floorH * 0.5;
        const yTop = yBot + L.floorH;
        const hwBot = evalHalfWAtY(yBot);
        const hdBot = evalHalfDAtY(yBot);
        const hwTop = evalHalfWAtY(yTop);
        const hdTop = evalHalfDAtY(yTop);
        const hwMid = evalHalfWAtY(yMid);
        const hdMid = evalHalfDAtY(yMid);

        if (fl > 0) {
            const band = makeMesh(`tier_band_${fl}`, bakeConvexEdgeHighlight(makeRoundedBox(hwBot * 2 + 0.12 * S, 0.15 * S, hdBot * 2 + 0.12 * S, 0.025 * S, 1, 2.5)), matDarkWood);
            band.position.set(0, yBot, 0);
            animGroup.add(band);
        }

        // Boiled leather hide cladding panels on flanks
        const hideGeo = makeRoundedBox(0.06 * S, L.floorH * 0.74, hdMid * 1.62, 0.02 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const hide = makeMesh(`flank_hide_${fl + 1}_${sgn > 0 ? 'l' : 'r'}`, hideGeo, matHide);
            hide.position.set(sgn * (hwMid + 0.012 * S), yMid, 0);
            hide.rotation.z = sgn * wallSlopeX;
            animGroup.add(hide);

            // Diagonal structural X-brace timber struts on flanks
            makeStrutBetween(`flank_brace_a_${fl + 1}_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (hwBot + 0.04 * S), yBot + 0.08 * S, -hdBot * 0.82],
                [sgn * (hwTop + 0.04 * S), yTop - 0.08 * S, hdTop * 0.82],
                0.048 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`flank_brace_b_${fl + 1}_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (hwBot + 0.04 * S), yBot + 0.08 * S, hdBot * 0.82],
                [sgn * (hwTop + 0.04 * S), yTop - 0.08 * S, -hdTop * 0.82],
                0.048 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        }
        hideGeo.dispose();

        // Front iron armor strap + brass rivets per floor
        const strap = makeMesh(`front_iron_strap_${fl + 1}`, makeRoundedBox(hwMid * 1.94, 0.095 * S, 0.055 * S, 0.015 * S, 1, 2.5), matIron);
        strap.position.set(0, yMid - L.floorH * 0.28, hdMid + 0.025 * S);
        strap.rotation.x = -wallSlopeZ;
        animGroup.add(strap);

        for (const rx of [-hwMid * 0.72, 0, hwMid * 0.72]) {
            const rv = makeMesh(`front_rivet_${fl + 1}_${rx > 0 ? 'l' : rx < 0 ? 'r' : 'c'}`, rivetGeo, matBrass, false);
            rv.position.set(rx, yMid - L.floorH * 0.28, hdMid + 0.055 * S);
            animGroup.add(rv);
        }

        // Front Recessed Arrow-Slit Loopholes with interior lantern glow
        if (fl < L.towerFloors - 1) {
            const slitFrame = makeMesh(`front_slit_frame_${fl + 1}`, makeRecessedPanel(0.32 * S, 0.56 * S, 0.14 * S, 0.065 * S, 0.08 * S, 0.012 * S), matDarkWood);
            slitFrame.position.set(0, yMid + 0.08 * S, hdMid + 0.045 * S);
            slitFrame.rotation.x = -wallSlopeZ;
            const slitGlow = makeMesh(`front_slit_glow_${fl + 1}`, makeRoundedBox(0.14 * S, 0.38 * S, 0.03 * S, 0.008 * S, 1, 2.5), matEmber, false);
            slitGlow.position.set(0, yMid + 0.08 * S, hdMid + 0.055 * S);
            slitGlow.rotation.x = -wallSlopeZ;
            animGroup.add(slitFrame, slitGlow);
        }
    }
    rivetGeo.dispose();

    // 4. Back (-Z) Troop Entry Vestibule, Boarding Ladder & Rope Supply
    const rearEntryY = L.towerBaseY + 0.62 * S;
    const rearEntryZ = -(evalHalfDAtY(rearEntryY) + 0.08 * S);
    const rearVestibule = markNamedPart(makeMesh('rear_troop_entry', makeRecessedPanel(0.86 * S, 1.18 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.018 * S), matDarkWood));
    rearVestibule.position.set(-0.22 * S, rearEntryY, rearEntryZ);
    rearVestibule.rotation.y = Math.PI;
    rearVestibule.rotateX(-wallSlopeZ);
    animGroup.add(rearVestibule);

    // Exterior Climbing Ladder along right-rear face up to top fighting deck
    const ladderX = 0.52 * S;
    const ladZBot = -(L.baseD * 0.5 + 0.14 * S);
    const ladZTop = -(L.topD * 0.5 + 0.14 * S);
    for (const dx of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
            [ladderX + dx, L.sledY + 0.08 * S, ladZBot],
            [ladderX + dx, L.deckY + 0.18 * S, ladZTop],
            0.036 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
    }
    const rungCount = L.towerFloors * 3 + 1;
    for (let r = 0; r < rungCount; r++) {
        const t = (r + 0.5) / rungCount;
        const ry = (L.sledY + 0.18 * S) + t * (L.deckY - L.sledY - 0.12 * S);
        const rz = ladZBot + t * (ladZTop - ladZBot);
        makeStrutBetween(`rear_ladder_rung_${r + 1}`,
            [ladderX - 0.18 * S, ry, rz],
            [ladderX + 0.18 * S, ry, rz],
            0.022 * S, matOak, { parent: animGroup, embed: 0.015 * S });
    }

    // Coiled siege rope on rear sled deck
    const ropeCoil = makeMesh('rear_rope_coil', new THREE.TorusGeometry(0.18 * S, 0.065 * S, 7, 14), matRope);
    ropeCoil.rotation.x = Math.PI * 0.5;
    ropeCoil.position.set(-0.62 * S, L.sledY + L.sledH * 0.5 + 0.12 * S, -L.sledD * 0.42);
    animGroup.add(ropeCoil);

    // 5. Top Overhanging Fighting Deck, Corbels, Crenellated Parapet & Archer Canopy
    const fightingDeck = markNamedPart(makeMesh('siege_fighting_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.5)), matDarkWood));
    fightingDeck.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(fightingDeck);

    // 4 Angled Corbel Brackets supporting overhanging deck
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`deck_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.topW * 0.46), L.deckY - 0.46 * S, sz * (L.topD * 0.46)],
                [sx * (L.deckW * 0.44), L.deckY + 0.02 * S, sz * (L.deckD * 0.44)],
                0.065 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        }
    }

    const deckTopY = L.deckY + L.deckH;
    const paraThick = 0.13 * S;
    // Left & Right side parapet walls with timber merlons
    for (const sgn of [-1, 1]) {
        const sideWall = makeMesh(`parapet_wall_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(paraThick, L.parapetH * 0.72, L.deckD - 0.16 * S, 0.025 * S, 1, 2.5), matOak);
        sideWall.position.set(sgn * (L.deckW * 0.5 - paraThick * 0.5 - 0.02 * S), deckTopY + L.parapetH * 0.36, 0);
        animGroup.add(sideWall);

        for (const [mi, mz] of [-L.deckD * 0.34, 0, L.deckD * 0.34].entries()) {
            const merlon = makeMesh(`parapet_merlon_${sgn > 0 ? 'l' : 'r'}_${mi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(paraThick + 0.03 * S, L.parapetH * 0.38, 0.42 * S, 0.025 * S, 1, 2.5)), matDarkWood);
            merlon.position.set(sgn * (L.deckW * 0.5 - paraThick * 0.5 - 0.02 * S), deckTopY + L.parapetH * 0.84, mz);
            animGroup.add(merlon);
        }
    }

    // Rear parapet wall
    const rearParapet = makeMesh('parapet_wall_rear', makeRoundedBox(L.deckW - paraThick * 2 - 0.06 * S, L.parapetH * 0.78, paraThick, 0.025 * S, 1, 2.5), matOak);
    rearParapet.position.set(0, deckTopY + L.parapetH * 0.39, -(L.deckD * 0.5 - paraThick * 0.5 - 0.02 * S));
    animGroup.add(rearParapet);

    // Front recessed assault doorway cheeks flanking the drawbridge
    const cheekW = (L.deckW - L.rampW) * 0.5 - 0.06 * S;
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`front_door_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(cheekW, L.parapetH * 1.18, 0.18 * S, 0.025 * S, 1, 2.5)), matDarkWood);
        cheek.position.set(sgn * (L.rampW * 0.5 + cheekW * 0.5 + 0.02 * S), deckTopY + L.parapetH * 0.58, L.deckD * 0.5 - 0.10 * S);
        animGroup.add(cheek);
    }

    // Rear Archer Canopy (4 posts + flared roof with ridgeAxis: 'x')
    const canopyPostH = 1.48 * S;
    const canopyZFront = 0.12 * S;
    const canopyZRear = -(L.deckD * 0.5 - 0.12 * S);
    const canopyPostX = L.deckW * 0.5 - 0.12 * S;
    const canopyPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, canopyPostH, 0.14 * S, 0.025 * S, 1, 2.5));
    for (const [px, pz, tag] of [
        [canopyPostX, canopyZFront, 'fl'], [-canopyPostX, canopyZFront, 'fr'],
        [canopyPostX, canopyZRear, 'rl'], [-canopyPostX, canopyZRear, 'rr']
    ]) {
        const cp = makeMesh(`canopy_post_${tag}`, canopyPostGeo, matDarkWood);
        cp.position.set(px, deckTopY + canopyPostH * 0.5 - 0.02 * S, pz);
        animGroup.add(cp);
    }
    canopyPostGeo.dispose();

    const canopyCenterZ = (canopyZFront + canopyZRear) * 0.5;
    const canopyRoofD = (canopyZFront - canopyZRear) + 0.42 * S;
    const canopyRoofW = L.deckW + 0.34 * S;
    const canopyRoofY = deckTopY + canopyPostH - 0.05 * S;
    const canopyRoof = markNamedPart(makeMesh('siege_archer_roof', makeFlaredRoof(canopyRoofW, 0.58 * S, canopyRoofD, 0.12 * S, 0.05 * S, { ridgeAxis: 'x' }), matRoof));
    canopyRoof.position.set(0, canopyRoofY, canopyCenterZ);
    animGroup.add(canopyRoof);

    const roofRidge = makeMesh('siege_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(canopyRoofW + 0.12 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5)), matDarkWood);
    roofRidge.position.set(0, canopyRoofY + 0.60 * S, canopyCenterZ);
    animGroup.add(roofRidge);

    // Drawbridge Capstan Winch Drum on fighting deck
    const winchZ = -0.22 * S;
    const winchY = deckTopY + 0.36 * S;
    for (const sgn of [-1, 1]) {
        const wUp = makeMesh(`winch_upright_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.46 * S, 0.14 * S, 0.02 * S, 1, 2.5), matDarkWood);
        wUp.position.set(sgn * 0.48 * S, deckTopY + 0.22 * S, winchZ);
        animGroup.add(wUp);
    }
    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [0, winchY, winchZ], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.44 * S], [0.14 * S, -0.44 * S], [0.11 * S, -0.36 * S],
        [0.11 * S, 0.36 * S], [0.14 * S, 0.44 * S], [0, 0.44 * S]
    ], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(makeMesh('winch_rope_drum', drumGeo, matRope));
    drumGeo.dispose();

    // 6. Hinged Front Assault Drawbridge Ramp (Zeroed Pivot + Offset Group)
    const hingeY = deckTopY - 0.02 * S;
    const hingeZ = L.deckD * 0.5 - 0.03 * S;
    const drawbridgePivot = markNamedPart(mountPivotAtLocal('drawbridge_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'drawbridge_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 95] }, defaultOpenRatio: drawbridgeOpen
    }));
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_open_offset', {
        rot: [drawbridgeOpen * Math.PI * 0.5, 0, 0]
    });

    const rampMain = markNamedPart(makeMesh('drawbridge_plank_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampH, L.rampThick, 0.025 * S, 2, 2.5)), matOak));
    rampMain.position.set(0, L.rampH * 0.5, 0);
    drawbridgeOffset.add(rampMain);

    // Walking cleats on inner (-Z) face
    const cleatGeo = makeRoundedBox(L.rampW * 0.88, 0.065 * S, 0.045 * S, 0.012 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const cleat = makeMesh(`drawbridge_cleat_${c + 1}`, cleatGeo, matDarkWood);
        cleat.position.set(0, L.rampH * (0.20 + c * 0.21), -(L.rampThick * 0.5 + 0.014 * S));
        drawbridgeOffset.add(cleat);
    }
    cleatGeo.dispose();

    // Iron reinforcement straps + hinges on outer (+Z) face
    const strapGeo = makeRoundedBox(0.085 * S, L.rampH * 0.94, 0.035 * S, 0.008 * S, 1, 2.5);
    const knuckleGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.15 * S, 0.025 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rStrap = makeMesh(`drawbridge_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        rStrap.position.set(sgn * (L.rampW * 0.36), L.rampH * 0.5, L.rampThick * 0.5 + 0.012 * S);
        const knuckle = makeMesh(`drawbridge_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
        knuckle.position.set(sgn * (L.rampW * 0.36), 0.02 * S, 0);
        drawbridgeOffset.add(rStrap, knuckle);
    }
    strapGeo.dispose(); knuckleGeo.dispose();

    // Iron wall-grapple hooks at top tip of drawbridge
    const grappleGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.030 * S, 0.12 * S], [0, 0.22 * S]], 8);
    for (const [gi, gx] of [-L.rampW * 0.34, -L.rampW * 0.11, L.rampW * 0.11, L.rampW * 0.34].entries()) {
        const gr = makeMesh(`drawbridge_grapple_${gi + 1}`, grappleGeo, matIron);
        gr.position.set(gx, L.rampH - 0.02 * S, 0.02 * S);
        gr.rotation.x = 0.28;
        drawbridgeOffset.add(gr);
    }
    grappleGeo.dispose();

    // 512px Medieval Heraldry Crest on Drawbridge Outer Face
    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.darkWood, primaryColor: pal.brass, accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('siege_drawbridge_crest', rampMain, heraldryMat, [L.rampW * 0.52, L.rampW * 0.52], {
        face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.016 * S, parent: drawbridgeOffset
    });

    // 7. Hero Asymmetry #1: Front-Left Iron War Brazier with Glowing Embers
    const brazX = L.deckW * 0.5 - 0.12 * S;
    const brazZ = L.deckD * 0.5 - 0.12 * S;
    const brazBaseY = deckTopY + L.parapetH * 1.15;
    const brazBowlGeo = makeLatheProfile([
        [0, 0], [L.rBrazier * 0.45, 0], [L.rBrazier * 0.55, 0.08 * S],
        [L.rBrazier, 0.24 * S], [L.rBrazier * 0.85, 0.26 * S], [0, 0.14 * S]
    ], 12);
    const brazBowl = markNamedPart(makeMesh('siege_war_brazier', brazBowlGeo, matIron));
    brazBowl.position.set(brazX, brazBaseY, brazZ);
    animGroup.add(brazBowl);
    brazBowlGeo.dispose();

    const emberCore = makeMesh('brazier_ember_core', new THREE.SphereGeometry(L.rBrazier * 0.68, 10, 8), matEmber, false);
    emberCore.scale.set(1.0, 0.65, 1.0);
    emberCore.position.set(brazX, brazBaseY + 0.22 * S, brazZ);
    animGroup.add(emberCore);

    // 8. Conditional Structure Knob: Suspended Battering Ram, Flank Mantlet Shields & Skinned War Banner
    if (L.hasRamAndShields) {
        // Suspended Battering Ram under front belly
        const ramY = L.sledY - 0.22 * S;
        const ramLen = 1.85 * S;
        const ramLogGeo = makeLatheProfile([
            [0, -ramLen * 0.5], [L.rRam * 0.85, -ramLen * 0.5],
            [L.rRam, ramLen * 0.36], [L.rRam * 0.92, ramLen * 0.5], [0, ramLen * 0.5]
        ], 12);
        ramLogGeo.rotateX(Math.PI * 0.5);
        const ramLog = markNamedPart(makeMesh('battering_ram_beam', ramLogGeo, matDarkWood));
        ramLog.position.set(0, ramY, 0.32 * S);
        animGroup.add(ramLog);
        ramLogGeo.dispose();

        const ramHeadGeo = makeLatheProfile([
            [0, 0], [L.rRam * 1.18, 0.04 * S], [L.rRam * 1.24, 0.24 * S],
            [L.rRam * 0.92, 0.42 * S], [0, 0.48 * S]
        ], 12);
        ramHeadGeo.rotateX(Math.PI * 0.5);
        const ramHead = markNamedPart(makeMesh('battering_ram_head', ramHeadGeo, matIron));
        ramHead.position.set(0, ramY, 0.32 * S + ramLen * 0.44);
        animGroup.add(ramHead);
        ramHeadGeo.dispose();

        for (const [rz, tag] of [[-0.25 * S, 'r'], [0.75 * S, 'f']]) {
            for (const sgn of [-1, 1]) {
                makeStrutBetween(`ram_chain_${tag}_${sgn > 0 ? 'l' : 'r'}`,
                    [sgn * 0.46 * S, L.sledY, rz],
                    [sgn * (L.rRam * 0.72), ramY + L.rRam * 0.5, rz],
                    0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
        }

        // 4 Round Heraldic Mantlet Shields on tower flanks with circular decals
        const shieldGeo = makeLatheProfile([
            [0, -0.04 * S], [L.rShield, -0.02 * S], [L.rShield, 0.03 * S], [0, 0.055 * S]
        ], 16);
        shieldGeo.rotateZ(Math.PI * 0.5);
        const bossGeo = new THREE.SphereGeometry(0.085 * S, 8, 6);
        const shieldDecalMat = makeCanvasDecal('mat_shield_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.banner, primaryColor: pal.brass, accentColor: pal.darkWood
            });
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.14 });

        const shieldY = L.towerBaseY + L.towerH * 0.52;
        const shieldHW = evalHalfWAtY(shieldY);
        for (const sgn of [-1, 1]) {
            for (const [si, sz] of [-0.46 * S, 0.46 * S].entries()) {
                const sh = makeMesh(`flank_shield_${sgn > 0 ? 'l' : 'r'}_${si + 1}`, shieldGeo, matOak);
                sh.position.set(sgn * (shieldHW + 0.075 * S), shieldY, sz);
                sh.rotation.z = sgn * wallSlopeX;
                sh.rotation.x = (rand() - 0.5) * 0.06;
                const boss = makeMesh(`flank_shield_boss_${sgn > 0 ? 'l' : 'r'}_${si + 1}`, bossGeo, matBrass);
                boss.position.set(sgn * 0.045 * S, 0, 0);
                sh.add(boss);
                animGroup.add(sh);
                mountSurfaceDecal(`shield_decal_${sgn > 0 ? 'l' : 'r'}_${si + 1}`, sh, shieldDecalMat, [L.rShield * 1.65, L.rShield * 1.65], {
                    face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.006 * S, parent: sh
                });
            }
        }
        shieldGeo.dispose(); bossGeo.dispose();

        // Hero Asymmetry #2: Tall Rear-Right Banner Mast + Skinned War Pennant
        const mastX = -(L.deckW * 0.5 - 0.14 * S);
        const mastZ = -(L.deckD * 0.5 - 0.14 * S);
        const mastH = 2.65 * S;
        const mast = makeMesh('war_banner_mast', makeRoundedBox(0.08 * S, mastH, 0.08 * S, 0.02 * S, 1, 2.5), matDarkWood);
        mast.position.set(mastX, deckTopY + mastH * 0.5, mastZ);
        const finial = makeMesh('war_banner_finial', new THREE.SphereGeometry(0.095 * S, 10, 8), matBrass);
        finial.position.set(mastX, deckTopY + mastH + 0.05 * S, mastZ);
        animGroup.add(mast, finial);

        const flagGeo = makeSubdividedSheet(0.54 * S, 1.38 * S, 0.018 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.25,
            curveZ: -0.14 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateZ(-Math.PI * 0.5);
        flagGeo.rotateY(Math.PI * 0.5);
        const flagRig = bindAutoSkinByAxis('war_banner_pennant', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'z', invert: true, pinRoot: true, parent: animGroup, shadow: true
        });
        flagRig.group.position.set(mastX, deckTopY + mastH - 0.28 * S, mastZ - 0.03 * S);
        flagRig.mesh.receiveShadow = false;
        flagGeo.dispose();
    }

    // 9. Standard Building & Siege Sockets + Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.sledD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, canopyRoofY + 0.68 * S, canopyCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, deckTopY + 0.02 * S, L.deckD * 0.24], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });

    addAutoCollider(animGroup, { name: 'col_siege_tower_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_siege_drawbridge', type: 'box', parentNode: drawbridgeOffset,
        center: [0, L.rampH * 0.5, 0], halfExtents: [L.rampW * 0.5, L.rampH * 0.5, L.rampThick * 0.5 + 0.02 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}