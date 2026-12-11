// Asset: rolling_siege_tower | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Features: 4 Iron-Rimmed Spoked Wheels, Articulated Assault Drawbridge, Optional Battering Ram & Asymmetric War Banner

export const meta = {
    id: 'rolling_siege_tower',
    name: 'Rolling Siege Tower',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'deployable_drawbridge', 'fortified_tower'],
    sceneTags: ['siege', 'tower', 'medieval', 'wheeled', 'military', 'vehicle', 'fortification'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'iron_vanguard', 'timber_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        hasBatteringRam: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Siege Tower', values: { colorway: 'royal_crimson', accentColor: '', towerHeight: 5.4, hasBatteringRam: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Assault Tower', values: { colorway: 'timber_raider', accentColor: '', towerHeight: 4.6, hasBatteringRam: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Vanguard Deployed', values: { colorway: 'iron_vanguard', accentColor: '', towerHeight: 6.2, hasBatteringRam: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Siege Assault', values: { colorway: 'iron_vanguard', accentColor: '#FF9E2C', towerHeight: 5.8, hasBatteringRam: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raider Bridge Lowered', values: { colorway: 'timber_raider', accentColor: '#C93B4B', towerHeight: 5.0, hasBatteringRam: false, openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['siege_battering_ram', 'medieval_trebuchet', 'castle_gatehouse_wall', 'iron_shield_pavise'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'iron_vanguard', 'timber_raider'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.6, 6.2, 5.4);
    const hasBatteringRam = options.hasBatteringRam !== undefined ? Boolean(options.hasBatteringRam) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasBatteringRam, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: { wood: '#9C6B3F', darkWood: '#6A4424', hide: '#5C3B24', iron: '#3C434D', brass: '#D4A24C', cloth: '#C93B4B', ember: '#FF9E2C' },
        iron_vanguard: { wood: '#7D5C40', darkWood: '#4C3624', hide: '#433832', iron: '#353C46', brass: '#B8C4D0', cloth: '#2F6FD6', ember: '#FF8C24' },
        timber_raider: { wood: '#AA7846', darkWood: '#734B26', hide: '#6E4A2E', iron: '#44484E', brass: '#C7923E', cloth: '#3B8C5A', ember: '#FFAA33' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const emberHex = resolveHex(accentColor, pal.ember);

    const rWheel = 0.56 * S;
    const tireW = 0.26 * S;
    const chassisW = 2.48 * S;
    const chassisL = 3.56 * S;
    const baseHalfW = chassisW * 0.5;
    const baseHalfD = chassisL * 0.5;
    const sillY = rWheel + 0.16 * S;
    const deck1Y = sillY + 0.22 * S;
    const hullBotW = 2.24 * S;
    const hullBotD = 2.76 * S;
    const hullTaper = 0.86;
    const topDeckY = towerHeight * S;
    const hullH = topDeckY - deck1Y;
    const topW = hullBotW * hullTaper;
    const topD = hullBotD * hullTaper;

    const L = strictLayout({
        S,
        rWheel,
        tireW,
        rHub: 0.16 * S,
        rAxle: 0.075 * S,
        chassisW,
        chassisL,
        baseHalfW,
        baseHalfD,
        trackHalfW: baseHalfW + tireW * 0.72,
        frontAxleZ: baseHalfD - 0.66 * S,
        rearAxleZ: -baseHalfD + 0.66 * S,
        sillY,
        deck1Y,
        hullBotW,
        hullBotD,
        hullTaper,
        hullH,
        topDeckY,
        topW,
        topD,
        topHalfW: topW * 0.5,
        topHalfD: topD * 0.5,
        parapetH: 0.78 * S,
        bridgeW: topW * 0.76,
        bridgeLen: 1.95 * S,
        bridgeThick: 0.11 * S,
        rRam: 0.15 * S,
        rMast: 0.048 * S,
        rPulley: 0.12 * S,
        rBrazier: 0.20 * S,
        hasBatteringRam
    });

    const matWood = makeMat('mat_siege_wood', 'wood_natural', { color: pal.wood, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_siege_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.82, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matHide = makeMat('mat_siege_hide', 'primary_surface', { color: pal.hide, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle' });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matCloth = makeMat('mat_siege_cloth', 'cloth_accent', { color: clothHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal', aoAxis: 'radial_x' });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.24, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalHeraldry = makeCanvasDecal('decal_siege_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.darkWood,
            primaryColor: clothHex,
            accentColor: pal.brass,
            transparentBg: false
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const cx = rHex(applied.accentColor, p.cloth);
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_dark_wood) matByName.mat_siege_dark_wood.color.set(p.darkWood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.darkWood);
        if (matByName.mat_siege_hide) matByName.mat_siege_hide.color.set(p.hide);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_cloth) matByName.mat_siege_cloth.color.set(cx);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(ex);
            setDayEmissive(matByName.mat_siege_ember, ex, 0.35);
            setNightEmissive(matByName.mat_siege_ember, ex, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Heavy Timber Chassis Frame & Lower Deck
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, L.chassisL, 0.025 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const sill = makeMesh(`chassis_sill_${sgn > 0 ? 'l' : 'r'}`, sillGeo, matDarkWood);
        sill.position.set(sgn * (L.baseHalfW - 0.14 * S), L.sillY, 0);
        chassisPivot.add(sill);
    }
    sillGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.10 * S, 0.22 * S, 0.24 * S, 0.024 * S, 2, 2.4));
    for (const [tag, zPos] of [['front', L.baseHalfD - 0.14 * S], ['mid', 0], ['rear', -L.baseHalfD + 0.14 * S]]) {
        const beam = makeMesh(`chassis_cross_${tag}`, crossGeo, matDarkWood);
        beam.position.set(0, L.sillY + 0.02 * S, zPos);
        chassisPivot.add(beam);
    }
    crossGeo.dispose();

    const lowerDeck = markNamedPart(makeMesh(
        'chassis_lower_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.06 * S, 0.14 * S, L.chassisL - 0.14 * S, 0.02 * S, 2, 2.5)),
        matWood
    ));
    lowerDeck.position.set(0, L.deck1Y - 0.07 * S, 0);
    chassisPivot.add(lowerDeck);

    // Rear push handles / tow timber bars
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `rear_push_bar_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.baseHalfW - 0.22 * S), L.sillY + 0.06 * S, -L.baseHalfD + 0.10 * S],
            [sgn * (L.baseHalfW - 0.22 * S), L.sillY + 0.14 * S, -L.baseHalfD - 0.42 * S],
            0.055 * S, matDarkWood, { embed: 0.03 * S, parent: chassisPivot }
        );
    }

    // 2. Four Heavy Iron-Rimmed Spoked Siege Wheels & Axles
    const wheelRimGeo = makeLatheProfile([
        [L.rWheel - 0.06 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.48],
        [L.rWheel, L.tireW * 0.48],
        [L.rWheel - 0.06 * S, L.tireW * 0.5],
        [L.rWheel - 0.06 * S, -L.tireW * 0.5]
    ], 18);
    wheelRimGeo.rotateZ(Math.PI * 0.5);

    const wheelFelloeGeo = makeLatheProfile([
        [L.rWheel - 0.16 * S, -L.tireW * 0.44],
        [L.rWheel - 0.052 * S, -L.tireW * 0.44],
        [L.rWheel - 0.052 * S, L.tireW * 0.44],
        [L.rWheel - 0.16 * S, L.tireW * 0.44],
        [L.rWheel - 0.16 * S, -L.tireW * 0.44]
    ], 16);
    wheelFelloeGeo.rotateZ(Math.PI * 0.5);

    const wheelHubGeo = makeLatheProfile([
        [0, -L.tireW * 0.64],
        [L.rHub * 0.85, -L.tireW * 0.64],
        [L.rHub, -L.tireW * 0.52],
        [L.rHub, L.tireW * 0.52],
        [L.rHub * 0.85, L.tireW * 0.64],
        [0, L.tireW * 0.64]
    ], 14);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(L.tireW * 0.52, (L.rWheel - 0.10 * S) * 2, 0.095 * S, 0.016 * S, 1, 2.4);
    const mudGuardGeo = new THREE.TorusGeometry(L.rWheel + 0.09 * S, 0.052 * S, 6, 12, Math.PI);
    mudGuardGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_beam_${axleTag}`,
            [-L.trackHalfW, L.rWheel, zPos],
            [L.trackHalfW, L.rWheel, zPos],
            L.rAxle, matIron, { embed: 0.04 * S, parent: chassisPivot }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(
                `axle_brace_${axleTag}${side}`,
                [sgn * (L.baseHalfW - 0.14 * S), L.sillY, zPos + (axleTag === 'f' ? -0.32 * S : 0.32 * S)],
                [sgn * (L.baseHalfW + 0.04 * S), L.rWheel, zPos],
                0.055 * S, matDarkWood, { embed: 0.03 * S, parent: chassisPivot }
            );
            const guard = makeMesh(`wheel_guard_${axleTag}${side}`, mudGuardGeo, matIron);
            guard.position.set(sgn * L.trackHalfW, L.rWheel, zPos);
            chassisPivot.add(guard);

            const steerHost = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-18, 18] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(
                `wheel_${axleTag}${side}_pivot`,
                steerHost,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            ));

            const rim = makeMesh(`wheel_rim_${axleTag}${side}`, wheelRimGeo, matWheelIron);
            const felloe = makeMesh(`wheel_felloe_${axleTag}${side}`, wheelFelloeGeo, matWheelWood);
            const hub = makeMesh(`wheel_hub_${axleTag}${side}`, wheelHubGeo, matWheelIron);
            wPivot.add(rim, felloe, hub);

            for (let k = 0; k < 3; k++) {
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                sp.rotation.x = (k * Math.PI) / 3;
                wPivot.add(sp);
            }
        }
    }
    wheelRimGeo.dispose();
    wheelFelloeGeo.dispose();
    wheelHubGeo.dispose();
    spokeGeo.dispose();
    mudGuardGeo.dispose();

    // 3. Optional Suspended Battering Ram inside Lower Chassis Bay
    if (L.hasBatteringRam) {
        const ramPivot = markNamedPart(mountPivotAtLocal('ram_pivot', chassisPivot, [0, L.deck1Y - 0.14 * S, 0.18 * S], {
            role: 'siege_ram', axes: ['x'], limitsDeg: { x: [-18, 22] }
        }));
        const ramY = -(L.deck1Y - 0.14 * S - (L.rWheel - 0.04 * S));
        const ramLen = L.chassisL * 0.72;

        const ramLogGeo = makeLatheProfile([
            [0, -ramLen * 0.5],
            [L.rRam * 0.88, -ramLen * 0.48],
            [L.rRam, ramLen * 0.36],
            [L.rRam * 1.12, ramLen * 0.50],
            [0, ramLen * 0.52]
        ], 12);
        ramLogGeo.rotateX(Math.PI * 0.5);
        const ramLog = makeMesh('battering_ram_log', ramLogGeo, matDarkWood);
        ramLog.position.set(0, ramY, 0.14 * S);
        ramLogGeo.dispose();

        const ramHead = makeMesh(
            'battering_ram_head',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rRam * 2.35, L.rRam * 2.25, 0.44 * S, 0.045 * S, 2, 2.3, 0.84)),
            matIron
        );
        ramHead.position.set(0, ramY, ramLen * 0.5 + 0.10 * S);

        const ramBandGeo = makeLatheProfile([
            [0, -0.05 * S], [L.rRam * 1.12, -0.05 * S], [L.rRam * 1.12, 0.05 * S], [0, 0.05 * S]
        ], 12);
        ramBandGeo.rotateX(Math.PI * 0.5);
        const ramBandF = makeMesh('ram_band_f', ramBandGeo, matBrass);
        ramBandF.position.set(0, ramY, ramLen * 0.28 + 0.14 * S);
        const ramBandR = makeMesh('ram_band_r', ramBandGeo, matBrass);
        ramBandR.position.set(0, ramY, -ramLen * 0.24 + 0.14 * S);
        ramBandGeo.dispose();

        ramPivot.add(ramLog, ramHead, ramBandF, ramBandR);

        for (const zOff of [-0.52 * S, 0.62 * S]) {
            makeStrutBetween(
                `ram_chain_${zOff > 0 ? 'f' : 'r'}`,
                [0, 0.02 * S, zOff],
                [0, ramY + L.rRam * 0.8, zOff],
                0.026 * S, matIron, { embed: 0.02 * S, parent: ramPivot }
            );
        }
    }

    // 4. Battered Multi-Tier Timber Tower Core, Corner Posts & Iron Girth Bands
    const hullMesh = markNamedPart(makeMesh(
        'tower_timber_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullBotW, L.hullH, L.hullBotD, 0.055 * S, 2, 2.4, L.hullTaper)),
        matWood
    ));
    hullMesh.position.set(0, L.deck1Y + L.hullH * 0.5, -0.08 * S);
    chassisPivot.add(hullMesh);

    const hullCenterZ = -0.08 * S;
    const evalHalfW = (yVal) => {
        const u = clamp((yVal - L.deck1Y) / L.hullH, 0, 1, 0);
        return (L.hullBotW * 0.5) * (1 - (1 - L.hullTaper) * u);
    };
    const evalHalfD = (yVal) => {
        const u = clamp((yVal - L.deck1Y) / L.hullH, 0, 1, 0);
        return (L.hullBotD * 0.5) * (1 - (1 - L.hullTaper) * u);
    };

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pBot = [sx * (L.hullBotW * 0.5 + 0.02 * S), L.deck1Y - 0.04 * S, hullCenterZ + sz * (L.hullBotD * 0.5 + 0.02 * S)];
            const pTop = [sx * (L.topHalfW + 0.02 * S), L.topDeckY + 0.06 * S, hullCenterZ + sz * (L.topHalfD + 0.02 * S)];
            makeStrutBetween(
                `tower_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                pBot, pTop, [0.105 * S, 0.095 * S], matDarkWood, { embed: 0.04 * S, parent: chassisPivot }
            );
        }
    }

    const tierFracs = [0.26, 0.58, 0.88];
    for (const [idx, f] of tierFracs.entries()) {
        const yBand = L.deck1Y + L.hullH * f;
        const bw = evalHalfW(yBand) * 2 + 0.14 * S;
        const bd = evalHalfD(yBand) * 2 + 0.14 * S;
        const band = makeMesh(
            `tower_iron_band_${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.11 * S, bd, 0.018 * S, 2, 2.6)),
            matIron
        );
        band.position.set(0, yBand, hullCenterZ);
        chassisPivot.add(band);
    }

    // 5. Armored Front Fire-Hide Shield Panels & Recessed Embrasures (+Z)
    const shieldTilt = Math.atan2((L.hullBotD - L.topD) * 0.5, L.hullH);
    for (let t = 0; t < 2; t++) {
        const yPanel = L.deck1Y + L.hullH * (0.24 + t * 0.36);
        const pw = evalHalfW(yPanel) * 1.72;
        const zFront = hullCenterZ + evalHalfD(yPanel) + 0.048 * S;
        const shield = makeMesh(
            `front_hide_shield_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pw, L.hullH * 0.25, 0.075 * S, 0.02 * S, 2, 2.3)),
            matHide
        );
        shield.position.set(0, yPanel, zFront);
        shield.rotation.x = -shieldTilt;
        chassisPivot.add(shield);

        for (const sx of [-1, 1]) {
            const stud = makeMesh(`front_shield_stud_${t}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.04 * S, 0.015 * S, 1, 2.4), matBrass);
            stud.position.set(sx * pw * 0.38, yPanel, zFront + 0.032 * S);
            stud.rotation.x = -shieldTilt;
            chassisPivot.add(stud);
        }
    }

    const slitY = L.deck1Y + L.hullH * 0.78;
    const slitZ = hullCenterZ + evalHalfD(slitY) + 0.055 * S;
    for (const sx of [-1, 1]) {
        const slit = makeMesh(
            `front_embrasure_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.32 * S, 0.52 * S, 0.09 * S, 0.055 * S, 0.055 * S, 0.012 * S),
            matIron
        );
        slit.position.set(sx * evalHalfW(slitY) * 0.44, slitY, slitZ);
        slit.rotation.x = -shieldTilt;
        chassisPivot.add(slit);
    }

    // 6. Side X-Bracing Trusses & 512px Heraldic Shield Plaques (±X)
    const sideTilt = Math.atan2((L.hullBotW - L.topW) * 0.5, L.hullH);
    const plaqueY = L.deck1Y + L.hullH * 0.44;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const xBot = sx * (L.hullBotW * 0.5 + 0.045 * S);
        const xMid = sx * (evalHalfW(L.deck1Y + L.hullH * 0.55) + 0.045 * S);
        const zFBot = hullCenterZ + L.hullBotD * 0.40;
        const zBBot = hullCenterZ - L.hullBotD * 0.40;
        const zFMid = hullCenterZ + evalHalfD(L.deck1Y + L.hullH * 0.55) * 0.40;
        const zBMid = hullCenterZ - evalHalfD(L.deck1Y + L.hullH * 0.55) * 0.40;

        makeStrutBetween(
            `side_brace_a_${tag}`,
            [xBot, L.deck1Y + 0.14 * S, zFBot],
            [xMid, L.deck1Y + L.hullH * 0.55, zBMid],
            0.055 * S, matDarkWood, { embed: 0.02 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `side_brace_b_${tag}`,
            [xBot + sx * 0.028 * S, L.deck1Y + 0.14 * S, zBBot],
            [xMid + sx * 0.028 * S, L.deck1Y + L.hullH * 0.55, zFMid],
            0.055 * S, matDarkWood, { embed: 0.02 * S, parent: chassisPivot }
        );

        const plaqueX = sx * (evalHalfW(plaqueY) + 0.085 * S);
        const plaque = makeMesh(
            `heraldic_plaque_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.92 * S, 0.92 * S, 0.02 * S, 2, 2.5)),
            matIron
        );
        plaque.position.set(plaqueX, plaqueY, hullCenterZ);
        plaque.rotation.z = sx * sideTilt;
        chassisPivot.add(plaque);

        mountSurfaceDecal(`heraldry_decal_${tag}`, plaque, decalHeraldry, [0.78 * S, 0.78 * S], {
            face: sx > 0 ? '+x' : '-x',
            surfaceOffset: 0.006 * S,
            parent: chassisPivot
        });
    }

    // 7. Rear Troop Entry Vestibule & External Assault Ladder (-Z)
    const entryH = 1.28 * S;
    const entryY = L.deck1Y + entryH * 0.5 + 0.04 * S;
    const entryZ = hullCenterZ - evalHalfD(entryY) - 0.06 * S;
    const rearEntry = makeMesh(
        'rear_troop_entry',
        makeRecessedPanel(0.96 * S, entryH, 0.24 * S, 0.11 * S, 0.18 * S, 0.018 * S, { face: '-z' }),
        matDarkWood
    );
    rearEntry.position.set(0, entryY, entryZ);
    chassisPivot.add(rearEntry);

    const ladW = 0.34 * S;
    const ladXOff = -L.topHalfW * 0.42;
    for (const side of [-1, 1]) {
        const lx = ladXOff + side * ladW * 0.5;
        makeStrutBetween(
            `rear_ladder_rail_${side > 0 ? 'l' : 'r'}`,
            [lx, L.deck1Y + 0.08 * S, hullCenterZ - L.hullBotD * 0.5 - 0.16 * S],
            [lx, L.topDeckY + 0.18 * S, hullCenterZ - L.topHalfD - 0.14 * S],
            0.036 * S, matDarkWood, { embed: 0.03 * S, parent: chassisPivot }
        );
    }
    const rungCount = 8;
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.6) / rungCount;
        const ry = L.deck1Y + 0.16 * S + u * (L.hullH - 0.18 * S);
        const rz = hullCenterZ - (L.hullBotD * 0.5 * (1 - u) + L.topHalfD * u) - 0.15 * S;
        makeStrutBetween(
            `rear_ladder_rung_${r}`,
            [ladXOff - ladW * 0.5, ry, rz],
            [ladXOff + ladW * 0.5, ry, rz],
            0.024 * S, matWood, { embed: 0.02 * S, parent: chassisPivot }
        );
    }

    // 8. Top Fighting Deck, Battlements & Drawbridge Pulley Frame
    const topDeck = markNamedPart(makeMesh(
        'tower_top_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.28 * S, 0.16 * S, L.topD + 0.28 * S, 0.03 * S, 2, 2.4)),
        matDarkWood
    ));
    topDeck.position.set(0, L.topDeckY + 0.06 * S, hullCenterZ);
    chassisPivot.add(topDeck);

    const floorHatch = makeMesh(
        'deck_access_hatch',
        makeRecessedPanel(0.76 * S, 0.08 * S, 0.76 * S, 0.08 * S, 0.04 * S, 0.012 * S, { upAxis: '+y' }),
        matWood
    );
    floorHatch.position.set(-0.22 * S, L.topDeckY + 0.15 * S, hullCenterZ - 0.20 * S);
    chassisPivot.add(floorHatch);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.parapetH, 0.15 * S, 0.024 * S, 2, 2.4));
    const parapetY = L.topDeckY + 0.12 * S + L.parapetH * 0.5;
    for (const mx of [-0.62 * S, 0, 0.62 * S]) {
        const mRear = makeMesh(`merlon_rear_${mx.toFixed(2)}`, merlonGeo, matWood);
        mRear.position.set(mx, parapetY, hullCenterZ - L.topHalfD - 0.05 * S);
        mRear.rotation.z = (rand() - 0.5) * 0.04;
        chassisPivot.add(mRear);
    }
    const sideMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.parapetH, 0.52 * S, 0.024 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const [mIdx, mz] of [-0.66 * S, 0.0, 0.66 * S].entries()) {
            const mSide = makeMesh(`merlon_${sx > 0 ? 'l' : 'r'}_${mIdx}`, sideMerlonGeo, matWood);
            mSide.position.set(sx * (L.topHalfW + 0.05 * S), parapetY, hullCenterZ + mz);
            mSide.rotation.x = (rand() - 0.5) * 0.04;
            chassisPivot.add(mSide);
        }
    }
    merlonGeo.dispose();
    sideMerlonGeo.dispose();

    // Front Drawbridge Pulley Horn-Posts & Sheaves
    const pulleyPostY = L.topDeckY + 0.12 * S;
    const pulleyTopY = L.topDeckY + L.parapetH + 0.52 * S;
    const pulleyZ = hullCenterZ + L.topHalfD + 0.06 * S;
    const sheaveGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rPulley, -0.045 * S], [L.rPulley * 0.78, 0], [L.rPulley, 0.045 * S], [0, 0.045 * S]
    ], 14);
    sheaveGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const px = sx * (L.bridgeW * 0.5 + 0.12 * S);
        makeStrutBetween(
            `pulley_post_${sx > 0 ? 'l' : 'r'}`,
            [px, pulleyPostY - 0.04 * S, pulleyZ],
            [px, pulleyTopY, pulleyZ + 0.10 * S],
            0.075 * S, matDarkWood, { embed: 0.04 * S, parent: chassisPivot }
        );
        const sheave = makeMesh(`pulley_sheave_${sx > 0 ? 'l' : 'r'}`, sheaveGeo, matIron);
        sheave.position.set(px, pulleyTopY - 0.08 * S, pulleyZ + 0.18 * S);
        chassisPivot.add(sheave);
    }
    sheaveGeo.dispose();

    // 9. Articulated Front Assault Drawbridge (Zeroed Rest Pose + Offset Sink)
    const bridgeHingeY = L.topDeckY + 0.08 * S;
    const bridgeHingeZ = hullCenterZ + L.topHalfD + 0.14 * S;
    const drawbridgePivot = markNamedPart(mountPivotAtLocal('drawbridge_pivot', chassisPivot, [0, bridgeHingeY, bridgeHingeZ], {
        role: 'drawbridge_hinge', axes: ['x'], limitsDeg: { x: [0, 92] }, defaultOpenRatio: openAmount
    }));
    const openRad = openAmount * (Math.PI * 0.49);
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_offset', { rot: [openRad, 0, 0] });

    const bridgeSlab = markNamedPart(makeMesh(
        'drawbridge_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeLen, L.bridgeThick, 0.022 * S, 2, 2.4)),
        matWood
    ));
    bridgeSlab.position.set(0, L.bridgeLen * 0.5, 0);
    drawbridgeOffset.add(bridgeSlab);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.05 * S, 0.085 * S, L.bridgeThick + 0.028 * S, 0.012 * S, 1, 2.6));
    for (const [sIdx, frac] of [0.18, 0.52, 0.84].entries()) {
        const strap = makeMesh(`drawbridge_strap_${sIdx}`, strapGeo, matIron);
        strap.position.set(0, L.bridgeLen * frac, 0);
        drawbridgeOffset.add(strap);
    }
    strapGeo.dispose();

    const cleatGeo = makeRoundedBox(L.bridgeW * 0.84, 0.055 * S, 0.032 * S, 0.01 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const cleat = makeMesh(`drawbridge_cleat_${c}`, cleatGeo, matDarkWood);
        cleat.position.set(0, L.bridgeLen * (0.12 + c * 0.24), -L.bridgeThick * 0.5 - 0.014 * S);
        drawbridgeOffset.add(cleat);
    }
    cleatGeo.dispose();

    const spikeGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0.02 * S], [0.032 * S, 0.14 * S], [0, 0.28 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        const spike = makeMesh(`drawbridge_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matIron);
        spike.position.set(sx * L.bridgeW * 0.36, L.bridgeLen - 0.02 * S, 0);
        drawbridgeOffset.add(spike);
    }
    spikeGeo.dispose();

    // 10. Hero Asymmetry #1: Left-Rear Tall Heraldic War Banner Mast & Hinged Pennant
    const mastX = L.topHalfW * 0.72;
    const mastZ = hullCenterZ - L.topHalfD * 0.62;
    const mastTopY = L.topDeckY + 2.35 * S;
    makeStrutBetween(
        'war_banner_mast',
        [mastX, L.topDeckY + 0.08 * S, mastZ],
        [mastX, mastTopY, mastZ],
        [L.rMast, L.rMast * 0.78], matDarkWood, { embed: 0.04 * S, parent: chassisPivot }
    );
    const finialGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.04 * S], [0.048 * S, 0.16 * S], [0, 0.28 * S]
    ], 10);
    const finial = makeMesh('banner_finial', finialGeo, matBrass);
    finial.position.set(mastX, mastTopY - 0.02 * S, mastZ);
    chassisPivot.add(finial);
    finialGeo.dispose();

    const bannerPivot = markNamedPart(mountPivotAtLocal('banner_pivot', chassisPivot, [mastX, mastTopY - 0.16 * S, mastZ], {
        role: 'cloth_banner', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-14, 14] },
        idleMotion: { swayAmpDeg: 9, swayHz: 0.75 }
    }));
    makeStrutBetween('banner_crossbar', [-0.46 * S, 0, 0], [0.46 * S, 0, 0], 0.026 * S, matBrass, { embed: 0.01 * S, parent: bannerPivot });
    const bannerMesh = makeMesh(
        'war_banner_cloth',
        makeSubdividedSheet(0.82 * S, 1.38 * S, 0.018 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
            curveZ: -0.14 * S, pleatAmp: 0.032 * S, pleatCount: 3, centered: false
        }),
        matCloth
    );
    bannerMesh.receiveShadow = false;
    bannerMesh.position.set(0, -0.02 * S, -0.04 * S);
    bannerPivot.add(bannerMesh);

    // 11. Hero Asymmetry #2: Front-Right Iron Fire Brazier & Rear Entry Lantern (Localized Night Emissives)
    const brazierX = -L.topHalfW * 0.72;
    const brazierZ = hullCenterZ + L.topHalfD * 0.56;
    const brazierY = L.topDeckY + 0.68 * S;
    const bowlGeo = makeLatheProfile([
        [0, -0.12 * S], [L.rBrazier * 0.55, -0.10 * S], [L.rBrazier, 0.06 * S],
        [L.rBrazier * 0.86, 0.08 * S], [0, -0.02 * S]
    ], 12);
    const bowl = makeMesh('brazier_bowl', bowlGeo, matIron);
    bowl.position.set(brazierX, brazierY, brazierZ);
    chassisPivot.add(bowl);
    bowlGeo.dispose();

    const emberCore = makeMesh('brazier_ember_core', makeRoundedBox(L.rBrazier * 1.18, 0.14 * S, L.rBrazier * 1.18, 0.055 * S, 2, 2.2), matEmber, false);
    emberCore.position.set(brazierX, brazierY + 0.05 * S, brazierZ);
    chassisPivot.add(emberCore);

    for (let leg = 0; leg < 3; leg++) {
        const ang = (leg * Math.PI * 2) / 3 + 0.4;
        makeStrutBetween(
            `brazier_leg_${leg}`,
            [brazierX + Math.cos(ang) * 0.16 * S, L.topDeckY + 0.10 * S, brazierZ + Math.sin(ang) * 0.16 * S],
            [brazierX + Math.cos(ang) * 0.10 * S, brazierY - 0.06 * S, brazierZ + Math.sin(ang) * 0.10 * S],
            0.024 * S, matIron, { embed: 0.02 * S, parent: chassisPivot }
        );
    }

    const lanternX = 0.64 * S;
    const lanternY = entryY + entryH * 0.36;
    const lanternZ = entryZ - 0.22 * S;
    makeStrutBetween(
        'rear_lantern_bracket',
        [lanternX, lanternY + 0.10 * S, entryZ + 0.08 * S],
        [lanternX, lanternY + 0.10 * S, lanternZ],
        0.022 * S, matIron, { embed: 0.02 * S, parent: chassisPivot }
    );
    const lanternCap = makeMesh('rear_lantern_cap', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.4), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.06 * S, lanternZ);
    const lanternCore = makeMesh('rear_lantern_glow', makeRoundedBox(0.13 * S, 0.18 * S, 0.13 * S, 0.02 * S, 1, 2.5), matEmber, false);
    lanternCore.position.set(lanternX, lanternY - 0.05 * S, lanternZ);
    chassisPivot.add(lanternCap, lanternCore);

    // 12. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deck1Y + 0.06 * S, -L.baseHalfD * 0.22], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('pintle_mount', chassisPivot, [0, L.topDeckY + L.parapetH * 0.85, hullCenterZ + L.topHalfD - 0.08 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });

    addCollider({
        name: 'col_chassis_base',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.deck1Y * 0.5, 0],
        halfExtents: [L.trackHalfW + L.tireW * 0.5, L.deck1Y * 0.5, L.baseHalfD + 0.08 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tower_hull',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.deck1Y + (L.hullH + L.parapetH) * 0.5, hullCenterZ],
        halfExtents: [L.hullBotW * 0.52, (L.hullH + L.parapetH) * 0.5, L.hullBotD * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_drawbridge',
        type: 'box',
        parentNode: drawbridgeOffset,
        center: [0, L.bridgeLen * 0.5, 0],
        halfExtents: [L.bridgeW * 0.52, L.bridgeLen * 0.52, L.bridgeThick * 0.65],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}