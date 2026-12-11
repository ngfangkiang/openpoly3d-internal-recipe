// Asset: covered_battering_ram | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Wheeled medieval siege battering ram with pitched timber penthouse, armor plating, and swinging ram head.
export const meta = {
    id: 'covered_battering_ram',
    name: 'Covered Battering Ram',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_ram', 'swinging_beam'],
    sceneTags: ['siege', 'medieval', 'battering_ram', 'vehicle', 'military', 'wooden'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad_oak', options: ['ironclad_oak', 'royal_crimson', 'nordic_ash'] },
        frameLength: { type: 'number', group: 'proportion', default: 3.8, min: 3.2, max: 4.5, step: 0.2 },
        armorPlating: { type: 'boolean', group: 'structure', default: true },
        hasLanternAndBanner: { type: 'boolean', group: 'structure', default: true },
        ramSwing: { type: 'number', group: 'state', default: 0.0, min: -0.5, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironclad Siege Ram', values: { colorway: 'ironclad_oak', frameLength: 3.8, armorPlating: true, hasLanternAndBanner: true, ramSwing: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Timber Ram', values: { colorway: 'nordic_ash', frameLength: 3.2, armorPlating: false, hasLanternAndBanner: false, ramSwing: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand War Ram Strike', values: { colorway: 'royal_crimson', frameLength: 4.5, armorPlating: true, hasLanternAndBanner: true, ramSwing: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Siege Assault', values: { colorway: 'ironclad_oak', frameLength: 3.8, armorPlating: true, hasLanternAndBanner: true, ramSwing: -0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unhooded Raider Ram', values: { colorway: 'royal_crimson', frameLength: 4.0, armorPlating: false, hasLanternAndBanner: true, ramSwing: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['siege_catapult_onager', 'medieval_castle_gatehouse', 'mobile_siege_tower', 'ironbound_ballista_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_oak', 'royal_crimson', 'nordic_ash'], 'ironclad_oak');
    const frameLength = clamp(options.frameLength, 3.2, 4.5, 3.8);
    const armorPlating = options.armorPlating !== undefined ? Boolean(options.armorPlating) : true;
    const hasLanternAndBanner = options.hasLanternAndBanner !== undefined ? Boolean(options.hasLanternAndBanner) : true;
    const ramSwing = clamp(options.ramSwing, -0.5, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, frameLength, armorPlating, hasLanternAndBanner, ramSwing, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironclad_oak: { wood: '#94633A', woodDark: '#5E3B1E', iron: '#3A414A', bronze: '#D4A24C', cloth: '#B8323E', ember: '#FF9E2C' },
        royal_crimson: { wood: '#7D4E2D', woodDark: '#4D2C16', iron: '#2F3640', bronze: '#E0B254', cloth: '#C93B4B', ember: '#FFAE38' },
        nordic_ash: { wood: '#A88A64', woodDark: '#6A5338', iron: '#48505A', bronze: '#C59A5B', cloth: '#2F6FD6', ember: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad_oak;

    const frameLen = frameLength * S;
    const halfL = frameLen * 0.5;
    const frameW = 2.04 * S;
    const halfW = frameW * 0.5;
    const rWheel = 0.50 * S;
    const tireW = 0.24 * S;
    const eaveY = 1.66 * S;
    const ridgeY = 2.64 * S;
    const ramPivotY = ridgeY - 0.24 * S;
    const ramBeamY = 1.12 * S;

    const L = strictLayout({
        S,
        frameLen,
        halfL,
        frameW,
        halfW,
        rWheel,
        tireW,
        rAxle: 0.075 * S,
        trackHalfW: halfW + tireW * 0.5 + 0.07 * S,
        frontAxleZ: halfL * 0.62,
        rearAxleZ: -halfL * 0.62,
        sillY: rWheel + 0.16 * S,
        sillH: 0.18 * S,
        sillW: 0.18 * S,
        postW: 0.15 * S,
        eaveY,
        ridgeY,
        roofOverhangX: 0.28 * S,
        roofOverhangZ: 0.30 * S,
        roofSlopeRun: halfW + 0.28 * S,
        roofSlopeRise: ridgeY - eaveY,
        ramPivotY,
        ramBeamY,
        ramDropH: ramPivotY - ramBeamY,
        ramLen: frameLen + 0.96 * S,
        rRam: 0.20 * S
    });

    const roofPitchRad = Math.atan2(L.roofSlopeRise, L.roofSlopeRun);
    const roofSlopeLen = Math.hypot(L.roofSlopeRun, L.roofSlopeRise);

    const matWood = makeMat('mat_ram_wood', 'wood_natural', { color: pal.wood, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_ram_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.82, metalness: 0.03, microKind: 'wood' });
    const matWoodWheel = makeMat('mat_ram_wood_wheel', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matIron = makeMat('mat_ram_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86 });
    const matIronWheel = makeMat('mat_ram_iron_wheel', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matBronze = makeMat('mat_ram_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_ram_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRope = makeMat('mat_ram_rope', 'secondary_trim', { color: '#C9A875', roughness: 0.90, metalness: 0.01, microKind: 'woven_basket' });
    const matEmber = makeMat('mat_ram_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.14, metalness: 0.05,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const matCrestDecal = makeCanvasDecal('mat_ram_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.bronze, accentColor: '#FFF6E5', transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.18, alphaTest: 0.2 });

    const matBannerDecal = makeCanvasDecal('mat_ram_banner_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.bronze, accentColor: '#FFF6E5', transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.04, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_oak;
        if (matByName.mat_ram_wood) matByName.mat_ram_wood.color.set(p.wood);
        if (matByName.mat_ram_wood_wheel) matByName.mat_ram_wood_wheel.color.set(p.wood);
        if (matByName.mat_ram_wood_dark) matByName.mat_ram_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ram_iron) matByName.mat_ram_iron.color.set(p.iron);
        if (matByName.mat_ram_iron_wheel) matByName.mat_ram_iron_wheel.color.set(p.iron);
        if (matByName.mat_ram_bronze) matByName.mat_ram_bronze.color.set(p.bronze);
        if (matByName.mat_ram_cloth) matByName.mat_ram_cloth.color.set(p.cloth);
        if (matByName.mat_ram_ember) {
            matByName.mat_ram_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_ram_ember, p.ember, 0.28);
            setNightEmissive(matByName.mat_ram_ember, p.ember, 1.65);
        }
    });

    // ---- 1. Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- 2. Axles, Bolsters, Sill Beams & Interior Push Deck ----
    const axleLen = (L.trackHalfW + L.tireW * 0.5 + 0.09 * S) * 2;
    const axleGeo = bakeConvexEdgeHighlight(makeRoundedBox(axleLen, L.rAxle * 2, L.rAxle * 2, 0.022 * S, 2, 2.4));
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.26 * S, 0.018 * S, 2, 2.4));
    const pinGeo = makeRoundedBox(0.03 * S, 0.17 * S, 0.03 * S, 0.008 * S, 1, 2.4);

    for (const [tag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        const axle = makeMesh(`siege_axle_${tag}`, axleGeo, matWoodDark);
        axle.position.set(0, L.rWheel, zPos);
        chassisPivot.add(axle);
        for (const sgn of [-1, 1]) {
            const st = sgn > 0 ? 'l' : 'r';
            const bolster = makeMesh(`axle_bolster_${tag}${st}`, bolsterGeo, matIron);
            bolster.position.set(sgn * (L.halfW - L.sillW * 0.5), L.rWheel + 0.08 * S, zPos);
            const pin = makeMesh(`axle_linchpin_${tag}${st}`, pinGeo, matIron);
            pin.position.set(sgn * (L.trackHalfW + L.tireW * 0.5 + 0.045 * S), L.rWheel, zPos);
            chassisPivot.add(bolster, pin);
        }
    }
    axleGeo.dispose();
    bolsterGeo.dispose();
    pinGeo.dispose();

    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.frameLen + 0.16 * S, 0.022 * S, 2, 2.4));
    const sillShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW + 0.024 * S, L.sillH + 0.024 * S, 0.16 * S, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        const sillX = sgn * (L.halfW - L.sillW * 0.5);
        const sill = makeMesh(`sill_beam_${st}`, sillGeo, matWoodDark);
        sill.position.set(sillX, L.sillY, 0);
        chassisPivot.add(sill);
        for (const [zTag, zEnd] of [['f', L.halfL + 0.02 * S], ['r', -L.halfL - 0.02 * S]]) {
            const shoe = makeMesh(`sill_shoe_${st}_${zTag}`, sillShoeGeo, matIron);
            shoe.position.set(sillX, L.sillY, zEnd);
            chassisPivot.add(shoe);
        }
    }
    sillGeo.dispose();
    sillShoeGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - L.sillW * 1.4, 0.14 * S, 0.16 * S, 0.018 * S, 2, 2.4));
    for (const [tag, zPos] of [['front', L.halfL - 0.16 * S], ['mid', 0], ['rear', -L.halfL + 0.16 * S]]) {
        const cb = makeMesh(`cross_tie_${tag}`, crossBeamGeo, matWoodDark);
        cb.position.set(0, L.sillY - 0.01 * S, zPos);
        chassisPivot.add(cb);
    }
    crossBeamGeo.dispose();

    const deckCount = Math.max(5, Math.round(frameLength * 1.8));
    const deckSpan = L.frameLen - 0.42 * S;
    const deckPlankD = (deckSpan / deckCount) * 0.86;
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - L.sillW * 2.1, 0.045 * S, deckPlankD, 0.010 * S, 1, 2.4));
    for (let i = 0; i < deckCount; i++) {
        const z = -deckSpan * 0.5 + (i + 0.5) * (deckSpan / deckCount);
        const plank = makeMesh(`deck_plank_${i}`, deckGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(0, L.sillY + 0.045 * S + (rand() - 0.5) * 0.004 * S, z);
        plank.rotation.z = (rand() - 0.5) * 0.015;
        chassisPivot.add(plank);
    }
    deckGeo.dispose();

    // Rear push-bar for siege crew
    const pushBarGeo = makeRoundedBox(L.frameW - 0.24 * S, 0.085 * S, 0.085 * S, 0.022 * S, 2, 2.4);
    const pushBar = makeMesh('rear_push_bar', pushBarGeo, matWood);
    pushBar.position.set(0, L.sillY + 0.42 * S, -L.halfL - 0.14 * S);
    chassisPivot.add(pushBar);
    pushBarGeo.dispose();
    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`push_bar_arm_${st}`,
            [sgn * (L.halfW - L.sillW * 0.5), L.sillY + 0.36 * S, -L.halfL + 0.12 * S],
            [sgn * (L.halfW - L.sillW * 0.5), L.sillY + 0.42 * S, -L.halfL - 0.14 * S],
            0.032 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
    }

    // ---- 3. Four Heavy Iron-Banded Wooden Siege Wheels ----
    const buildSiegeWheel = (name, parentPivot, side) => {
        const sgn = side === 'l' ? 1 : -1;
        const grp = makeGroup(`${name}_geo`);
        parentPivot.add(grp);

        const rTire = L.rWheel;
        const rFelloeOut = L.rWheel - 0.032 * S;
        const rFelloeIn = L.rWheel * 0.70;
        const halfT = L.tireW * 0.5;

        const tireRingGeo = makeLatheProfile([
            [rFelloeOut, -halfT], [rTire, -halfT + 0.014 * S], [rTire, halfT - 0.014 * S],
            [rFelloeOut, halfT], [rFelloeOut - 0.01 * S, halfT], [rFelloeOut - 0.01 * S, -halfT], [rFelloeOut, -halfT]
        ], 18);
        tireRingGeo.rotateZ(-Math.PI * 0.5);
        grp.add(makeMesh(`${name}_iron_tire`, tireRingGeo, matIronWheel));
        tireRingGeo.dispose();

        const felloeGeo = makeLatheProfile([
            [rFelloeIn, -halfT * 0.88], [rFelloeOut + 0.005 * S, -halfT * 0.88],
            [rFelloeOut + 0.005 * S, halfT * 0.88], [rFelloeIn, halfT * 0.88], [rFelloeIn, -halfT * 0.88]
        ], 18);
        felloeGeo.rotateZ(-Math.PI * 0.5);
        grp.add(makeMesh(`${name}_wood_rim`, felloeGeo, matWoodWheel));
        felloeGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -halfT * 1.15], [0.13 * S, -halfT * 1.15], [0.16 * S, -halfT * 0.72],
            [0.16 * S, halfT * 0.72], [0.13 * S, halfT * 1.15], [0, halfT * 1.15]
        ], 12);
        hubGeo.rotateZ(-Math.PI * 0.5);
        grp.add(makeMesh(`${name}_hub`, hubGeo, matIronWheel));
        hubGeo.dispose();

        const spokeLen = (rFelloeIn + 0.05 * S) * 2;
        const spokeGeo = makeRoundedBox(L.tireW * 0.48, spokeLen, 0.085 * S, 0.016 * S, 1, 2.4);
        for (let k = 0; k < 3; k++) {
            const sp = makeMesh(`${name}_spoke_${k}`, spokeGeo, matWoodWheel);
            sp.rotation.x = (k * Math.PI) / 3;
            grp.add(sp);
        }
        spokeGeo.dispose();

        const studGeo = makeRoundedBox(0.032 * S, 0.038 * S, 0.038 * S, 0.008 * S, 1, 2.4);
        for (let k = 0; k < 6; k++) {
            const ang = (k * Math.PI) / 3 + Math.PI / 6;
            const rStud = (rFelloeIn + rFelloeOut) * 0.5;
            const stud = makeMesh(`${name}_stud_${k}`, studGeo, matIronWheel);
            stud.position.set(sgn * (halfT * 0.90), Math.sin(ang) * rStud, Math.cos(ang) * rStud);
            grp.add(stud);
        }
        studGeo.dispose();
    };

    for (const [aTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${aTag}${side}_pivot`, chassisPivot,
                [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            ));
            buildSiegeWheel(`wheel_${aTag}${side}`, wPivot, side);
        }
    }

    // ---- 4. Timber A-Frame Posts, Side Planked Shield Walls & Bracing ----
    const postH = L.eaveY - L.sillY + 0.06 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.018 * S, 2, 2.4));
    const postZs = [-L.halfL + 0.22 * S, 0, L.halfL - 0.22 * S];
    const postX = L.halfW - L.sillW * 0.5;

    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        for (const [idx, pz] of postZs.entries()) {
            const post = makeMesh(`frame_post_${st}_${idx}`, postGeo, matWoodDark);
            post.position.set(sgn * postX, L.sillY + postH * 0.5 - 0.02 * S, pz);
            chassisPivot.add(post);
        }

        // Top eave plate beam
        const eaveBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, L.frameLen + L.roofOverhangZ * 1.4, 0.018 * S, 2, 2.4));
        const eaveBeam = makeMesh(`eave_beam_${st}`, eaveBeamGeo, matWoodDark);
        eaveBeam.position.set(sgn * postX, L.eaveY, 0);
        chassisPivot.add(eaveBeam);
        eaveBeamGeo.dispose();

        // Horizontal side shield planks (leaving upper arrow-slit gap so interior ram is readable)
        const wallBotY = L.sillY + L.sillH * 0.45;
        const wallTopY = L.eaveY - 0.16 * S;
        const plankCount = 4;
        const plankH = ((wallTopY - wallBotY) / plankCount) * 0.88;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, plankH, L.frameLen - 0.18 * S, 0.012 * S, 1, 2.4));
        for (let i = 0; i < plankCount; i++) {
            const py = wallBotY + (i + 0.5) * ((wallTopY - wallBotY) / plankCount);
            const plank = makeMesh(`side_plank_${st}_${i}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
            plank.position.set(sgn * (L.halfW - 0.015 * S), py, 0);
            plank.rotation.x = (rand() - 0.5) * 0.012;
            chassisPivot.add(plank);
        }
        plankGeo.dispose();

        // Vertical iron reinforcement straps along side shield walls
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, wallTopY - wallBotY + 0.08 * S, 0.085 * S, 0.008 * S, 1, 2.5));
        for (const [idx, pz] of postZs.entries()) {
            const strap = makeMesh(`side_iron_strap_${st}_${idx}`, strapGeo, matIron);
            strap.position.set(sgn * (L.halfW + 0.016 * S), (wallBotY + wallTopY) * 0.5, pz);
            chassisPivot.add(strap);
        }
        strapGeo.dispose();

        // Diagonal timber knee braces inside each bay
        makeStrutBetween(`side_brace_f_${st}`,
            [sgn * postX, L.sillY + 0.06 * S, 0],
            [sgn * postX, L.eaveY - 0.06 * S, L.halfL - 0.22 * S],
            0.042 * S, matWood, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`side_brace_r_${st}`,
            [sgn * postX, L.sillY + 0.06 * S, 0],
            [sgn * postX, L.eaveY - 0.06 * S, -L.halfL + 0.22 * S],
            0.042 * S, matWood, { embed: 0.03 * S, parent: chassisPivot });
    }
    postGeo.dispose();

    // ---- 5. Pitched A-Frame Roof, Rafters, Ridge Beam & Conditional Armor Plating ----
    const roofTotalLen = L.frameLen + L.roofOverhangZ * 2;
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, roofTotalLen + 0.10 * S, 0.024 * S, 2, 2.4));
    const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', ridgeGeo, matWoodDark));
    ridgeBeam.position.set(0, L.ridgeY, 0);
    chassisPivot.add(ridgeBeam);
    ridgeGeo.dispose();

    // A-frame rafters at front, mid, rear
    for (const [idx, pz] of postZs.entries()) {
        for (const sgn of [-1, 1]) {
            const st = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`roof_rafter_${st}_${idx}`,
                [sgn * (L.halfW + L.roofOverhangX * 0.55), L.eaveY - 0.04 * S, pz],
                [0, L.ridgeY - 0.04 * S, pz],
                0.055 * S, matWoodDark, { embed: 0.04 * S, parent: chassisPivot });
        }
        // Upper collar tie beam
        makeStrutBetween(`roof_collar_tie_${idx}`,
            [-L.halfW * 0.58, L.eaveY + L.roofSlopeRise * 0.42, pz],
            [L.halfW * 0.58, L.eaveY + L.roofSlopeRise * 0.42, pz],
            0.045 * S, matWood, { embed: 0.04 * S, parent: chassisPivot });
    }

    // Sloped thick timber roof panels
    const roofPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(roofSlopeLen, 0.095 * S, roofTotalLen, 0.018 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        const roofPanel = markNamedPart(makeMesh(`roof_deck_${st}`, roofPanelGeo, matWood));
        roofPanel.position.set(sgn * (L.roofSlopeRun * 0.5), L.eaveY + L.roofSlopeRise * 0.5 + 0.04 * S, 0);
        roofPanel.rotation.z = -sgn * roofPitchRad;
        chassisPivot.add(roofPanel);
    }
    roofPanelGeo.dispose();

    // Iron ridge cap & optional heavy armor plating + front mantlet brow
    if (armorPlating) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.09 * S, roofTotalLen + 0.14 * S, 0.020 * S, 2, 2.5));
        const ridgeCap = markNamedPart(makeMesh('roof_iron_ridge_cap', capGeo, matIron));
        ridgeCap.position.set(0, L.ridgeY + 0.11 * S, 0);
        chassisPivot.add(ridgeCap);
        capGeo.dispose();

        // Overlapping iron/bronze armor shingle plates on both roof slopes
        const plateCols = Math.max(4, Math.round(frameLength * 1.25));
        const plateZStep = (roofTotalLen - 0.14 * S) / plateCols;
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(roofSlopeLen * 0.46, 0.032 * S, plateZStep * 0.88, 0.008 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const st = sgn > 0 ? 'l' : 'r';
            for (let row = 0; row < 2; row++) {
                const frac = row === 0 ? 0.28 : 0.74;
                const px = sgn * (L.roofSlopeRun * frac);
                const py = L.ridgeY - L.roofSlopeRise * frac + 0.098 * S + (row === 0 ? 0.014 * S : 0);
                for (let c = 0; c < plateCols; c++) {
                    const pz = -(roofTotalLen - 0.14 * S) * 0.5 + (c + 0.5) * plateZStep;
                    const plate = makeMesh(`roof_armor_${st}_${row}_${c}`, plateGeo, (c + row) % 3 === 0 ? matBronze : matIron);
                    plate.position.set(px, py, pz);
                    plate.rotation.z = -sgn * roofPitchRad;
                    chassisPivot.add(plate);
                }
            }
        }
        plateGeo.dispose();

        // Spine crest spikes along the ridge cap
        const spikeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.04 * S], [0.008 * S, 0.18 * S], [0, 0.19 * S]], 6);
        const spikeCount = Math.max(4, Math.round(frameLength * 1.1));
        for (let i = 0; i < spikeCount; i++) {
            const sz = -(roofTotalLen * 0.42) + (i / (spikeCount - 1)) * (roofTotalLen * 0.84);
            const sp = makeMesh(`ridge_spike_${i}`, spikeGeo, matBronze);
            sp.position.set(0, L.ridgeY + 0.14 * S, sz);
            chassisPivot.add(sp);
        }
        spikeGeo.dispose();

        // Front armored gable mantlet brow shield + heraldic crest decal
        const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.68, 0.46 * S, 0.075 * S, 0.018 * S, 2, 2.4, 0.78));
        const mantlet = markNamedPart(makeMesh('front_mantlet_shield', mantletGeo, matIron));
        mantlet.position.set(0, L.eaveY + 0.36 * S, L.halfL + L.roofOverhangZ - 0.04 * S);
        chassisPivot.add(mantlet);
        mantletGeo.dispose();

        mountSurfaceDecal('front_mantlet_crest', mantlet, matCrestDecal, [0.34 * S, 0.34 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.006 * S, conformToSurface: 'auto'
        });

        // Front sill iron bumper tusks
        const tuskGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.055 * S, 0.08 * S], [0.012 * S, 0.32 * S], [0, 0.34 * S]], 8);
        tuskGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const st = sgn > 0 ? 'l' : 'r';
            const tusk = makeMesh(`prow_tusk_${st}`, tuskGeo, matIron);
            tusk.position.set(sgn * postX, L.sillY, L.halfL + 0.08 * S);
            chassisPivot.add(tusk);
        }
        tuskGeo.dispose();
    }

    // ---- 6. Suspended Swinging Battering Ram (ram_swing_pivot -> ram_swing_offset) ----
    // Iron suspension shackles under ridge beam
    const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 2, 2.4));
    for (const [tag, sz] of [['f', L.halfL * 0.42], ['r', -L.halfL * 0.42]]) {
        const shackle = makeMesh(`ridge_shackle_${tag}`, shackleGeo, matIron);
        shackle.position.set(0, L.ramPivotY + 0.06 * S, sz);
        chassisPivot.add(shackle);
    }
    shackleGeo.dispose();

    const ramSwingPivot = markNamedPart(mountPivotAtLocal('ram_swing_pivot', chassisPivot, [0, L.ramPivotY, 0], {
        role: 'siege_ram_swing', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 22] }
    }));
    const ramSwingOffset = makeOffsetGroup(ramSwingPivot, 'ram_swing_offset', { rot: [-ramSwing * 0.24, 0, 0] });

    // Heavy oak ram log (centered at y = -L.ramDropH in ramSwingOffset local space)
    const rHalfLen = L.ramLen * 0.5;
    const ramLogGeo = makeLatheProfile([
        [0, -rHalfLen],
        [L.rRam * 0.88, -rHalfLen],
        [L.rRam * 0.94, -rHalfLen * 0.55],
        [L.rRam * 1.02, 0],
        [L.rRam * 1.06, rHalfLen * 0.62],
        [L.rRam * 0.98, rHalfLen],
        [0, rHalfLen]
    ], 14);
    ramLogGeo.rotateX(Math.PI * 0.5);
    const ramLog = markNamedPart(makeMesh('ram_oak_log', ramLogGeo, matWood));
    ramLog.position.set(0, -L.ramDropH, 0.12 * S);
    ramSwingOffset.add(ramLog);
    ramLogGeo.dispose();

    // Iron clamp bands around the ram log + 4 heavy hanging suspension chains
    const bandGeo = makeLatheProfile([
        [L.rRam * 0.98, -0.065 * S], [L.rRam * 1.14, -0.065 * S],
        [L.rRam * 1.14, 0.065 * S], [L.rRam * 0.98, 0.065 * S], [L.rRam * 0.98, -0.065 * S]
    ], 14);
    bandGeo.rotateX(Math.PI * 0.5);
    const chainZs = [L.halfL * 0.42, -L.halfL * 0.42];
    for (const [idx, cz] of chainZs.entries()) {
        const band = makeMesh(`ram_clamp_band_${idx}`, bandGeo, matIron);
        band.position.set(0, -L.ramDropH, cz);
        ramSwingOffset.add(band);

        for (const sgn of [-1, 1]) {
            const st = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`ram_chain_${idx}_${st}`,
                [sgn * 0.05 * S, 0.02 * S, cz],
                [sgn * (L.rRam * 0.98), -L.ramDropH + L.rRam * 0.65, cz],
                0.026 * S, matIron, { embed: 0.03 * S, parent: ramSwingOffset });
        }
    }
    // Rear counterweight iron cap band
    const rearBand = makeMesh('ram_rear_band', bandGeo, matIron);
    rearBand.position.set(0, -L.ramDropH, -rHalfLen + 0.22 * S);
    ramSwingOffset.add(rearBand);
    bandGeo.dispose();

    // Side crew grip handles along rear half of ram log
    const gripGeo = makeRoundedBox(0.28 * S, 0.048 * S, 0.048 * S, 0.014 * S, 1, 2.4);
    for (const [idx, gz] of [-rHalfLen * 0.72, -rHalfLen * 0.36].entries()) {
        for (const sgn of [-1, 1]) {
            const st = sgn > 0 ? 'l' : 'r';
            const grip = makeMesh(`ram_handle_${idx}_${st}`, gripGeo, matWoodDark);
            grip.position.set(sgn * (L.rRam + 0.10 * S), -L.ramDropH, gz);
            ramSwingOffset.add(grip);
        }
    }
    gripGeo.dispose();

    // ---- 7. Sculpted Cast-Bronze Battering Ram Head (Hero Focal Centerpiece at +Z) ----
    const headBaseZ = rHalfLen + 0.06 * S;
    const headCollarGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rRam * 1.16, -0.14 * S], [L.rRam * 1.24, 0.02 * S],
        [L.rRam * 1.10, 0.14 * S], [0, 0.14 * S]
    ], 14);
    headCollarGeo.rotateX(Math.PI * 0.5);
    const headCollar = makeMesh('ram_head_collar', headCollarGeo, matIron);
    headCollar.position.set(0, -L.ramDropH, headBaseZ);
    ramSwingOffset.add(headCollar);
    headCollarGeo.dispose();

    const skullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 0.46 * S, 0.08 * S, 2, 2.4, 0.86));
    const ramSkull = markNamedPart(makeMesh('ram_bronze_head', skullGeo, matBronze));
    ramSkull.position.set(0, -L.ramDropH + 0.02 * S, headBaseZ + 0.22 * S);
    ramSwingOffset.add(ramSkull);
    skullGeo.dispose();

    // Heavy domed battering forehead boss & snout ridge
    const browBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.18 * S, 0.06 * S, 2, 2.5));
    const browBoss = makeMesh('ram_brow_boss', browBossGeo, matIron);
    browBoss.position.set(0, -L.ramDropH + 0.08 * S, headBaseZ + 0.42 * S);
    ramSwingOffset.add(browBoss);
    browBossGeo.dispose();

    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.20 * S, 0.05 * S, 2, 2.4));
    const snout = makeMesh('ram_snout', snoutGeo, matBronze);
    snout.position.set(0, -L.ramDropH - 0.12 * S, headBaseZ + 0.40 * S);
    ramSwingOffset.add(snout);
    snoutGeo.dispose();

    // Twin sweeping curled ram horns + glowing forge-ember eyes
    const eyeGeo = makeRoundedBox(0.055 * S, 0.048 * S, 0.045 * S, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const st = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * 0.14 * S, -L.ramDropH + 0.16 * S, headBaseZ + 0.22 * S],
            [sgn * 0.34 * S, -L.ramDropH + 0.24 * S, headBaseZ + 0.06 * S],
            [sgn * 0.44 * S, -L.ramDropH + 0.06 * S, headBaseZ - 0.10 * S],
            [sgn * 0.38 * S, -L.ramDropH - 0.14 * S, headBaseZ + 0.02 * S],
            [sgn * 0.29 * S, -L.ramDropH - 0.08 * S, headBaseZ + 0.18 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.095 * S, 0.078 * S, 0.060 * S, 0.042 * S, 0.018 * S], 14, 8, { capEnds: true });
        const horn = markNamedPart(makeMesh(`ram_horn_${st}`, hornGeo, matBronze));
        ramSwingOffset.add(horn);
        hornGeo.dispose();

        const eye = makeMesh(`ram_eye_${st}`, eyeGeo, matEmber, false);
        eye.position.set(sgn * 0.175 * S, -L.ramDropH + 0.02 * S, headBaseZ + 0.36 * S);
        ramSwingOffset.add(eye);
    }
    eyeGeo.dispose();

    // ---- 8. Hero Asymmetry: War Banner, Hanging Brazier Lantern & Coiled Rope ----
    if (hasLanternAndBanner) {
        // Front-right (-X, +Z) angled heraldic war banner
        const poleBase = [-postX - 0.02 * S, L.eaveY - 0.12 * S, L.halfL - 0.22 * S];
        const poleTop = [-postX - 0.34 * S, L.ridgeY + 0.62 * S, L.halfL - 0.18 * S];
        makeStrutBetween('banner_pole', poleBase, poleTop, 0.024 * S, matWoodDark, { embed: 0.04 * S, parent: chassisPivot });

        const bannerCrossGeo = makeRoundedBox(0.03 * S, 0.03 * S, 0.52 * S, 0.008 * S, 1, 2.4);
        const bannerCross = makeMesh('banner_crossbar', bannerCrossGeo, matBronze);
        bannerCross.position.set(poleTop[0], poleTop[1] - 0.06 * S, poleTop[2] - 0.22 * S);
        chassisPivot.add(bannerCross);
        bannerCrossGeo.dispose();

        const bannerGeo = makeSubdividedSheet(0.46 * S, 0.88 * S, 0.014 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.08 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('heraldic_war_banner', bannerGeo, matCloth));
        bannerMesh.position.set(poleTop[0] - 0.01 * S, poleTop[1] - 0.07 * S, poleTop[2] - 0.22 * S);
        bannerMesh.rotation.y = -Math.PI * 0.5;
        bannerMesh.receiveShadow = false;
        chassisPivot.add(bannerMesh);
        bannerGeo.dispose();

        mountSurfaceDecal('war_banner_emblem', bannerMesh, matBannerDecal, [0.34 * S, 0.34 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.008 * S, offsetUV: [0, 0.08 * S], conformToSurface: 'auto'
        });

        // Rear-left (+X, -Z) hanging iron brazier lantern
        const hookBase = [postX, L.eaveY - 0.08 * S, -L.halfL + 0.14 * S];
        const hookTip = [postX + 0.26 * S, L.eaveY - 0.04 * S, -L.halfL - 0.14 * S];
        makeStrutBetween('lantern_hook_arm', hookBase, hookTip, 0.018 * S, matIron, { embed: 0.04 * S, parent: chassisPivot });
        makeStrutBetween('lantern_hang_chain', hookTip, [hookTip[0], hookTip[1] - 0.18 * S, hookTip[2]], 0.010 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });

        const lanternCapGeo = makeLatheProfile([[0, 0], [0.12 * S, 0], [0.09 * S, 0.07 * S], [0.02 * S, 0.12 * S], [0, 0.12 * S]], 6);
        const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matIron);
        lanternCap.position.set(hookTip[0], hookTip[1] - 0.24 * S, hookTip[2]);
        const lanternBase = makeMesh('lantern_base', lanternCapGeo, matIron);
        lanternBase.rotation.x = Math.PI;
        lanternBase.position.set(hookTip[0], hookTip[1] - 0.44 * S, hookTip[2]);
        const lanternCoreGeo = makeRoundedBox(0.11 * S, 0.17 * S, 0.11 * S, 0.025 * S, 1, 2.4);
        const lanternCore = markNamedPart(makeMesh('lantern_fire_core', lanternCoreGeo, matEmber, false));
        lanternCore.position.set(hookTip[0], hookTip[1] - 0.34 * S, hookTip[2]);
        chassisPivot.add(lanternCap, lanternBase, lanternCore);
        lanternCapGeo.dispose();
        lanternCoreGeo.dispose();
    }

    // Rear-right deck coiled siege rope (permanent storytelling detail for back_34 & top_down)
    const ropeCoilGeo = new THREE.TorusGeometry(0.16 * S, 0.036 * S, 7, 16);
    ropeCoilGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const coil = makeMesh(`siege_rope_coil_${i}`, ropeCoilGeo, matRope);
        coil.position.set(-L.halfW + 0.44 * S, L.sillY + 0.095 * S + i * 0.056 * S, -L.halfL + 0.48 * S);
        coil.rotation.z = (rand() - 0.5) * 0.06;
        chassisPivot.add(coil);
    }
    ropeCoilGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.sillY + 0.10 * S, -L.halfL + 0.62 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', ramSwingOffset, [0, -L.ramDropH, headBaseZ + 0.50 * S], [0, 0, 0], {
        accepts: ['vfx_impact', 'vfx_muzzle']
    });

    addAutoCollider(chassisPivot, { name: 'col_ram_penthouse', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_ram_beam', type: 'capsule', parentNode: ramSwingOffset,
        center: [0, -L.ramDropH, 0.18 * S], radius: L.rRam * 1.25, height: L.ramLen + 0.45 * S,
        axis: 'z', layer: 'vehicle'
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