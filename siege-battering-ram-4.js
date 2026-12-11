// Asset: siege_battering_ram | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Wheeled medieval siege battering ram with articulated iron-rimmed wheels, pitched mantlet roof,
// and chain-suspended horned iron battering log on a zeroed pendulum pivot.

export const meta = {
    id: 'siege_battering_ram',
    name: 'Siege Battering Ram',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_ram_swing', 'night_braziers'],
    sceneTags: ['siege', 'medieval', 'battering_ram', 'vehicle', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'royal_crimson', 'ashen_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carriageLength: { type: 'number', group: 'proportion', default: 3.6, min: 3.1, max: 4.2, step: 0.1 },
        hasMantletRoof: { type: 'boolean', group: 'structure', default: true },
        swingAmount: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Oak Hero',
            values: { colorway: 'iron_oak', accentColor: '', carriageLength: 3.6, hasMantletRoof: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Open Ram',
            values: { colorway: 'iron_oak', accentColor: '', carriageLength: 3.1, hasMantletRoof: false, swingAmount: 0.0, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Siege Cocked',
            values: { colorway: 'iron_oak', accentColor: '#D4A24C', carriageLength: 4.2, hasMantletRoof: true, swingAmount: -0.6, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Night Assault',
            values: { colorway: 'ashen_siege', accentColor: '#FF9E2C', carriageLength: 3.8, hasMantletRoof: true, swingAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Royal Open Frame',
            values: { colorway: 'royal_crimson', accentColor: '#D4A24C', carriageLength: 3.4, hasMantletRoof: false, swingAmount: 0.6, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['medieval_trebuchet_engine', 'siege_tower_mobile', 'iron_fortress_gatehouse', 'war_ballista_carriage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'royal_crimson', 'ashen_siege'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carriageLength = clamp(options.carriageLength, 3.1, 4.2, 3.6);
    const hasMantletRoof = options.hasMantletRoof !== undefined ? Boolean(options.hasMantletRoof) : true;
    const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carriageLength, hasMantletRoof, swingAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: { wood: '#9C6B3F', woodDark: '#6E4726', hide: '#7A5434', iron: '#3A414A', brass: '#D4A24C', banner: '#B8323E', ember: '#FF9E2C' },
        royal_crimson: { wood: '#8A5B36', woodDark: '#59361E', hide: '#6B2A30', iron: '#353C46', brass: '#E0B256', banner: '#C93B4B', ember: '#FFAE38' },
        ashen_siege: { wood: '#665A4E', woodDark: '#423931', hide: '#4A433D', iron: '#2B3038', brass: '#C49244', banner: '#3B5C8C', ember: '#FF8424' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        length: carriageLength * S,
        halfL: carriageLength * 0.5 * S,
        frameW: 1.66 * S,
        halfW: 0.83 * S,
        rWheel: 0.44 * S,
        wheelW: 0.20 * S,
        trackHalfW: 1.02 * S,
        frontAxleZ: carriageLength * 0.30 * S,
        rearAxleZ: -carriageLength * 0.30 * S,
        deckY: 0.62 * S,
        eaveY: 1.98 * S,
        ridgeY: 2.74 * S,
        ramY: 1.24 * S,
        ramLen: carriageLength * 1.14 * S,
        rRam: 0.23 * S,
        rAxle: 0.068 * S,
        rPost: 0.068 * S,
        hasMantletRoof
    });

    const smoothVal = Math.min(2.5, Math.max(2.15, roleProfile.smoothness || 2.35));

    const matWood = makeMat('mat_ram_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_ram_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'bark', weathering: 'subtle' });
    const matHide = makeMat('mat_ram_hide', 'primary_surface', { color: pal.hide, roughness: 0.82, metalness: 0.02, microKind: 'leather', weathering: 'subtle' });
    const matIron = makeMat('mat_ram_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.86, microKind: 'metal' });
    const matBrass = makeMat('mat_ram_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_ram_banner', 'cloth_accent', { color: pal.banner, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRope = makeMat('mat_ram_rope', 'secondary_trim', { color: '#C2A478', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matWheelWood = makeMat('mat_ram_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_ram_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matWheelBrass = makeMat('mat_ram_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matEmber = makeMat('mat_ram_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ram_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.banner, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ram_wood) matByName.mat_ram_wood.color.set(p.wood);
        if (matByName.mat_ram_wood_dark) matByName.mat_ram_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ram_hide) matByName.mat_ram_hide.color.set(p.hide);
        if (matByName.mat_ram_iron) matByName.mat_ram_iron.color.set(p.iron);
        if (matByName.mat_ram_brass) matByName.mat_ram_brass.color.set(p.brass);
        if (matByName.mat_ram_banner) matByName.mat_ram_banner.color.set(p.banner);
        if (matByName.mat_ram_wheel_wood) matByName.mat_ram_wheel_wood.color.set(p.wood);
        if (matByName.mat_ram_wheel_iron) matByName.mat_ram_wheel_iron.color.set(p.iron);
        if (matByName.mat_ram_wheel_brass) matByName.mat_ram_wheel_brass.color.set(p.brass);
        if (matByName.mat_ram_ember) {
            matByName.mat_ram_ember.color.set(ex);
            setDayEmissive(matByName.mat_ram_ember, ex, 0.22);
            setNightEmissive(matByName.mat_ram_ember, ex, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. HEAVY TIMBER UNDERCARRIAGE & DECK
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, L.length, 0.024 * S, 2, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = markNamedPart(makeMesh(`chassis_sill_${tag}`, sillGeo, matWoodDark));
        sill.position.set(sgn * (L.halfW - 0.09 * S), L.deckY - 0.06 * S, 0);
        chassisPivot.add(sill);
    }
    sillGeo.dispose();

    const bearerZList = [L.halfL - 0.14 * S, L.frontAxleZ, 0, L.rearAxleZ, -L.halfL + 0.14 * S];
    const bearerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.08 * S, 0.13 * S, 0.14 * S, 0.02 * S, 2, smoothVal));
    for (const [idx, zPos] of bearerZList.entries()) {
        const bearer = makeMesh(`chassis_crossbearer_${idx}`, bearerGeo, matWood);
        bearer.position.set(0, L.deckY - 0.08 * S, zPos);
        chassisPivot.add(bearer);
    }
    bearerGeo.dispose();

    const plankCount = 5;
    const plankW = (L.frameW - 0.22 * S) / plankCount;
    const plankGeo = makeRoundedBox(plankW - 0.014 * S, 0.055 * S, L.length - 0.18 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5) * plankW + i * plankW;
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.deckY + 0.032 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.02;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.16 * S, 0.19 * S, 0.16 * S, 0.024 * S, 2, smoothVal));
    const frontBumper = markNamedPart(makeMesh('front_bumper_beam', bumperGeo, matIron));
    frontBumper.position.set(0, L.deckY + 0.02 * S, L.halfL + 0.05 * S);
    chassisPivot.add(frontBumper);
    bumperGeo.dispose();

    const towRingGeo = new THREE.TorusGeometry(0.072 * S, 0.018 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`tow_ring_${sgn > 0 ? 'l' : 'r'}`, towRingGeo, matBrass);
        ring.position.set(sgn * 0.52 * S, L.deckY + 0.01 * S, L.halfL + 0.14 * S);
        ring.rotation.x = Math.PI * 0.18;
        chassisPivot.add(ring);
    }
    towRingGeo.dispose();

    const pushBar = makeMesh('rear_push_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.84, 0.072 * S, 0.072 * S, 0.016 * S, 2, 2.4)), matWoodDark);
    pushBar.position.set(0, L.deckY + 0.42 * S, -L.halfL - 0.18 * S);
    chassisPivot.add(pushBar);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`rear_push_arm_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.62 * S, L.deckY + 0.02 * S, -L.halfL + 0.04 * S],
            [sgn * 0.62 * S, L.deckY + 0.42 * S, -L.halfL - 0.18 * S],
            0.036 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
    }

    // 2. ARTICULATED HEAVY IRON-RIMMED SIEGE WHEELS (Radial-X AO)
    const wheelSeg = lodSeg(18, 12);
    const rRimOut = L.rWheel;
    const rRimIn = L.rWheel - 0.042 * S;
    const rFelloeIn = L.rWheel - 0.125 * S;
    const halfWW = L.wheelW * 0.5;

    const rimGeo = makeLatheProfile([
        [rRimIn, -halfWW], [rRimOut, -halfWW * 0.92], [rRimOut, halfWW * 0.92], [rRimIn, halfWW], [rRimIn, -halfWW]
    ], wheelSeg);
    rimGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [rFelloeIn, -halfWW * 0.84], [rRimIn + 0.008 * S, -halfWW * 0.84],
        [rRimIn + 0.008 * S, halfWW * 0.84], [rFelloeIn, halfWW * 0.84], [rFelloeIn, -halfWW * 0.84]
    ], wheelSeg);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -halfWW * 1.18], [0.105 * S, -halfWW * 1.18], [0.135 * S, -halfWW * 0.72],
        [0.145 * S, 0], [0.135 * S, halfWW * 0.72], [0.105 * S, halfWW * 1.18], [0, halfWW * 1.18]
    ], lodSeg(12, 8));
    hubGeo.rotateZ(Math.PI * 0.5);

    const capGeo = makeLatheProfile([
        [0, -0.055 * S], [0.068 * S, -0.055 * S], [0.075 * S, 0.02 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]
    ], 10);
    capGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 0.46, (rFelloeIn + 0.04 * S) * 2, 0.072 * S, 0.012 * S, 1, 2.4));

    const axleBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.22 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, smoothVal));
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        const axleBlock = makeMesh(`axle_beam_${axleTag}`, axleBlockGeo, matWoodDark);
        axleBlock.position.set(0, L.rWheel + 0.02 * S, zPos);
        chassisPivot.add(axleBlock);

        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], L.rAxle, matIron, { embed: 0.04 * S, parent: chassisPivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const steerHost = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, steerHost, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(
                makeMesh(`wheel_rim_${axleTag}${side}`, rimGeo, matWheelIron),
                makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood),
                makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelIron)
            );
            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, capGeo, matWheelBrass);
            cap.position.set(sgn * (halfWW * 1.16), 0, 0);
            wPivot.add(cap);

            for (let sp = 0; sp < 3; sp++) {
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${sp}`, spokeGeo, matWheelWood);
                spoke.rotation.x = (sp * Math.PI) / 3;
                wPivot.add(spoke);
            }
        }
    }
    rimGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    capGeo.dispose();
    spokeGeo.dispose();
    axleBlockGeo.dispose();

    // 3. HEAVY A-FRAME TIMBER SUPERSTRUCTURE & HERALDIC SIDE ARMOR
    const ridgeBeam = markNamedPart(makeMesh('ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, L.length + 0.16 * S, 0.026 * S, 2, smoothVal)), matWoodDark));
    ridgeBeam.position.set(0, L.ridgeY - 0.11 * S, 0);
    chassisPivot.add(ridgeBeam);

    const postZList = [L.halfL - 0.24 * S, 0, -L.halfL + 0.24 * S];
    const sideTopX = L.halfW - 0.22 * S;
    const sideBotX = L.halfW - 0.08 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eaveRail = makeMesh(`eave_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.length + 0.06 * S, 0.02 * S, 2, smoothVal)), matWood);
        eaveRail.position.set(sgn * sideTopX, L.eaveY, 0);
        chassisPivot.add(eaveRail);

        for (const [idx, zPos] of postZList.entries()) {
            makeStrutBetween(`aframe_post_${tag}_${idx}`,
                [sgn * sideBotX, L.deckY, zPos],
                [sgn * sideTopX, L.eaveY, zPos],
                L.rPost, matWoodDark, { embed: 0.04 * S, parent: chassisPivot });
            makeStrutBetween(`rafter_strut_${tag}_${idx}`,
                [sgn * sideTopX, L.eaveY, zPos],
                [0, L.ridgeY - 0.10 * S, zPos],
                L.rPost * 0.9, matWood, { embed: 0.04 * S, parent: chassisPivot });
        }

        // Diagonal longitudinal cross-braces for structural rigidity
        makeStrutBetween(`side_brace_f_${tag}`, [sgn * sideBotX, L.deckY + 0.06 * S, postZList[1]], [sgn * sideTopX, L.eaveY - 0.06 * S, postZList[0]], 0.044 * S, matWood, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`side_brace_r_${tag}`, [sgn * sideBotX, L.deckY + 0.06 * S, postZList[1]], [sgn * sideTopX, L.eaveY - 0.06 * S, postZList[2]], 0.044 * S, matWood, { embed: 0.03 * S, parent: chassisPivot });

        // Lower side mantlet armor shield boards + iron bands + heraldic decal
        const shieldLen = L.length * 0.78;
        const shieldH = 0.62 * S;
        const shieldBoard = markNamedPart(makeMesh(`side_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, shieldH, shieldLen, 0.016 * S, 2, smoothVal)), matWood));
        shieldBoard.position.set(sgn * (L.halfW + 0.015 * S), L.deckY + 0.44 * S, 0);
        chassisPivot.add(shieldBoard);

        const strapGeo = makeRoundedBox(0.098 * S, shieldH + 0.03 * S, 0.075 * S, 0.01 * S, 1, 2.4);
        for (const zOff of [-shieldLen * 0.36, 0, shieldLen * 0.36]) {
            const strap = makeMesh(`side_strap_${tag}_${zOff > 0 ? 'f' : (zOff < 0 ? 'r' : 'm')}`, strapGeo, matIron);
            strap.position.set(sgn * (L.halfW + 0.018 * S), L.deckY + 0.44 * S, zOff);
            chassisPivot.add(strap);
        }
        strapGeo.dispose();

        mountSurfaceDecal(`crest_decal_${tag}`, shieldBoard, matCrestDecal, [0.46 * S, 0.46 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
        });
    }

    // Rear diagonal cross-truss framing the crew entry (back-3/4 focal detail)
    const rearTie = makeMesh('rear_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - 0.32 * S, 0.13 * S, 0.13 * S, 0.02 * S, 2, smoothVal)), matWoodDark);
    rearTie.position.set(0, L.eaveY, -L.halfL + 0.24 * S);
    chassisPivot.add(rearTie);

    // 4. CONDITIONAL PITCHED MANTLET ROOF (Structure Knob)
    if (hasMantletRoof) {
        const slopeDx = sideTopX + 0.26 * S;
        const slopeDy = L.ridgeY - L.eaveY + 0.14 * S;
        const slopeLen = Math.hypot(slopeDx, slopeDy);
        const slopeAng = Math.atan2(slopeDy, slopeDx);
        const roofLen = L.length + 0.32 * S;

        const roofSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen, 0.105 * S, roofLen, 0.02 * S, 2, smoothVal));
        const roofStrapGeo = makeRoundedBox(slopeLen + 0.03 * S, 0.128 * S, 0.095 * S, 0.012 * S, 1, 2.4);
        const hideDrapeGeo = makeRoundedBox(slopeLen * 0.72, 0.036 * S, roofLen * 0.86, 0.014 * S, 2, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * (slopeDx * 0.5);
            const cy = L.ridgeY - slopeDy * 0.5 + 0.04 * S;

            const slab = markNamedPart(makeMesh(`mantlet_roof_${tag}`, roofSlabGeo, matWood));
            slab.position.set(cx, cy, 0);
            slab.rotation.z = -sgn * slopeAng;
            chassisPivot.add(slab);

            const hide = makeMesh(`roof_hide_${tag}`, hideDrapeGeo, matHide);
            hide.position.set(cx + sgn * 0.035 * S, cy + 0.056 * S, 0);
            hide.rotation.z = -sgn * slopeAng;
            chassisPivot.add(hide);

            for (const [bIdx, bZ] of [-roofLen * 0.36, 0, roofLen * 0.36].entries()) {
                const band = makeMesh(`roof_iron_band_${tag}_${bIdx}`, roofStrapGeo, matIron);
                band.position.set(cx, cy, bZ);
                band.rotation.z = -sgn * slopeAng;
                chassisPivot.add(band);
            }
        }
        roofSlabGeo.dispose();
        roofStrapGeo.dispose();
        hideDrapeGeo.dispose();

        const ridgeCap = markNamedPart(makeMesh('roof_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, roofLen + 0.06 * S, 0.028 * S, 2, smoothVal)), matIron));
        ridgeCap.position.set(0, L.ridgeY + 0.085 * S, 0);
        chassisPivot.add(ridgeCap);

        const browShield = makeMesh('front_brow_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.86, 0.34 * S, 0.08 * S, 0.016 * S, 2, smoothVal)), matIron);
        browShield.position.set(0, L.eaveY + 0.04 * S, L.halfL + 0.14 * S);
        browShield.rotation.x = -0.22;
        chassisPivot.add(browShield);
    }

    // 5. SUSPENDED ARTICULATED BATTERING RAM (Zeroed Pendulum Pivot)
    const ramSwingPivot = markNamedPart(mountPivotAtLocal('ram_swing_pivot', chassisPivot, [0, L.ridgeY - 0.14 * S, 0], {
        role: 'ram_pendulum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const swingRad = swingAmount * 0.38;
    const ramSwingOffset = makeOffsetGroup(ramSwingPivot, 'ram_swing_offset', { rot: [swingRad, 0, 0] });

    const ramDropY = L.ramY - (L.ridgeY - 0.14 * S);
    const halfRamL = L.ramLen * 0.5;
    const ramFwdShift = 0.24 * S;

    // Massive carved oak battering log
    const logGeo = makeLatheProfile([
        [0, -halfRamL],
        [L.rRam * 0.78, -halfRamL + 0.06 * S],
        [L.rRam * 0.84, -halfRamL * 0.45],
        [L.rRam * 0.94, 0],
        [L.rRam * 1.02, halfRamL * 0.62],
        [L.rRam * 1.06, halfRamL - 0.34 * S],
        [0, halfRamL - 0.32 * S]
    ], lodSeg(14, 10));
    logGeo.rotateX(Math.PI * 0.5);
    const ramLog = markNamedPart(makeMesh('battering_ram_log', logGeo, matWoodDark));
    ramLog.position.set(0, ramDropY, ramFwdShift);
    ramSwingOffset.add(ramLog);
    logGeo.dispose();

    // Heavy iron reinforcement hoops & twin suspension chain hangers
    const hoopZList = [-halfRamL * 0.55 + ramFwdShift, ramFwdShift, halfRamL * 0.52 + ramFwdShift];
    const hoopGeo = new THREE.TorusGeometry(L.rRam * 1.02, 0.028 * S, 6, lodSeg(14, 10));
    for (const [hIdx, hz] of hoopZList.entries()) {
        const hoop = makeMesh(`ram_iron_hoop_${hIdx}`, hoopGeo, matIron);
        hoop.position.set(0, ramDropY, hz);
        ramSwingOffset.add(hoop);
    }
    hoopGeo.dispose();

    const chainZList = [hoopZList[0], hoopZList[2]];
    const collarGeo = makeRoundedBox(0.28 * S, 0.12 * S, 0.14 * S, 0.018 * S, 1, 2.4);
    for (const [cIdx, cz] of chainZList.entries()) {
        const topYoke = makeMesh(`chain_top_yoke_${cIdx}`, collarGeo, matIron);
        topYoke.position.set(0, 0, cz);
        ramSwingOffset.add(topYoke);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`suspension_chain_${cIdx}_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.11 * S, -0.02 * S, cz],
                [sgn * (L.rRam * 0.92), ramDropY + L.rRam * 0.45, cz],
                0.028 * S, matIron, { embed: 0.03 * S, parent: ramSwingOffset });
        }
    }
    collarGeo.dispose();

    // Rear crew grip handles on the ram log
    const gripGeo = makeRoundedBox(L.rRam * 2.55, 0.056 * S, 0.056 * S, 0.014 * S, 1, 2.4);
    for (const gz of [-halfRamL * 0.72 + ramFwdShift, -halfRamL * 0.42 + ramFwdShift]) {
        const grip = makeMesh(`ram_crew_grip_${gz < -0.8 * S ? 'r' : 'f'}`, gripGeo, matWood);
        grip.position.set(0, ramDropY, gz);
        ramSwingOffset.add(grip);
    }
    gripGeo.dispose();

    // Sculpted Cast-Iron & Brass Horned Ram's-Head Striking Cap
    const headBaseZ = halfRamL - 0.36 * S + ramFwdShift;
    const capCollarGeo = makeLatheProfile([
        [0, 0], [L.rRam * 1.14, 0.02 * S], [L.rRam * 1.24, 0.18 * S],
        [L.rRam * 1.18, 0.38 * S], [L.rRam * 0.88, 0.56 * S], [0, 0.60 * S]
    ], lodSeg(12, 8));
    capCollarGeo.rotateX(Math.PI * 0.5);
    const ramHeadCap = markNamedPart(makeMesh('ram_iron_head_cap', bakeConvexEdgeHighlight(capCollarGeo), matIron));
    ramHeadCap.position.set(0, ramDropY, headBaseZ);
    ramSwingOffset.add(ramHeadCap);
    capCollarGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.28 * S, 0.26 * S, 0.22 * S, 0.045 * S, 1, 2.2)));
    const ramBoss = makeMesh('ram_impact_boss', bossGeo, matBrass);
    ramBoss.position.set(0, ramDropY + 0.02 * S, headBaseZ + 0.52 * S);
    ramSwingOffset.add(ramBoss);
    bossGeo.dispose();

    const crestPts = [[-0.08 * S, 0.06 * S], [0.22 * S, 0.14 * S], [0.34 * S, 0.04 * S], [0.18 * S, -0.04 * S], [-0.08 * S, -0.02 * S]];
    const browPlate = makeMesh('ram_brow_crest', bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.14 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 })), matBrass);
    browPlate.position.set(0, ramDropY + L.rRam * 0.82, headBaseZ + 0.24 * S);
    ramSwingOffset.add(browPlate);

    for (const sgn of [-1, 1]) {
        const hornPts = [
            [sgn * 0.14 * S, ramDropY + 0.14 * S, headBaseZ + 0.32 * S],
            [sgn * 0.32 * S, ramDropY + 0.24 * S, headBaseZ + 0.18 * S],
            [sgn * 0.36 * S, ramDropY + 0.08 * S, headBaseZ - 0.04 * S],
            [sgn * 0.26 * S, ramDropY - 0.08 * S, headBaseZ + 0.10 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.062 * S, 0.052 * S, 0.036 * S, 0.018 * S], 12, 8);
        ramSwingOffset.add(makeMesh(`ram_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBrass));
        hornGeo.dispose();
    }

    // 6. HERO ASYMMETRY (LEFT WAR BANNER + RIGHT ROPE COIL) & NIGHT BRAZIERS
    const poleX = L.halfW + 0.06 * S;
    const poleZ = -L.halfL + 0.36 * S;
    makeStrutBetween('war_banner_pole', [poleX, L.deckY + 0.05 * S, poleZ], [poleX, L.ridgeY + 0.62 * S, poleZ], 0.026 * S, matWoodDark, { embed: 0.03 * S, parent: chassisPivot });
    const finial = makeMesh('banner_finial', makeLatheProfile([[0, 0], [0.045 * S, 0.04 * S], [0.028 * S, 0.11 * S], [0, 0.18 * S]], 8), matBrass);
    finial.position.set(poleX, L.ridgeY + 0.60 * S, poleZ);
    chassisPivot.add(finial);

    const bannerGeo = makeSubdividedSheet(0.48 * S, 0.86 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.65, curveZ: -0.09 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
    });
    const bannerCloth = markNamedPart(makeMesh('war_banner_cloth', bannerGeo, matBanner));
    bannerCloth.position.set(poleX, L.ridgeY + 0.48 * S, poleZ - 0.02 * S);
    bannerCloth.rotation.y = Math.PI * 0.5;
    chassisPivot.add(bannerCloth);
    bannerGeo.dispose();

    const ropeCoilGeo = new THREE.TorusGeometry(0.16 * S, 0.048 * S, 7, 14);
    ropeCoilGeo.rotateY(Math.PI * 0.5);
    const ropeCoil = makeMesh('side_rope_coil', ropeCoilGeo, matRope);
    ropeCoil.position.set(-(L.halfW + 0.085 * S), L.deckY + 0.52 * S, -L.halfL + 0.68 * S);
    chassisPivot.add(ropeCoil);
    ropeCoilGeo.dispose();

    // Twin Front-Corner Iron Fire Braziers (Localized Night Accents <= 10%)
    const basketGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0.02 * S], [0.115 * S, 0.12 * S], [0.125 * S, 0.22 * S], [0.098 * S, 0.22 * S], [0.088 * S, 0.06 * S], [0, 0.04 * S]
    ], 10);
    const emberGeo = makeFaceted(makeRoundedBox(0.13 * S, 0.11 * S, 0.13 * S, 0.036 * S, 1, 2.2));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.halfW + 0.08 * S);
        const by = L.deckY + 0.88 * S;
        const bz = L.halfL + 0.14 * S;
        makeStrutBetween(`brazier_bracket_${tag}`,
            [sgn * (L.halfW - 0.06 * S), L.deckY + 0.72 * S, L.halfL - 0.18 * S],
            [bx, by + 0.04 * S, bz], 0.022 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
        const basket = makeMesh(`brazier_basket_${tag}`, basketGeo, matIron);
        basket.position.set(bx, by, bz);
        const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
        ember.position.set(bx, by + 0.16 * S, bz);
        chassisPivot.add(basket, ember);
    }
    basketGeo.dispose();
    emberGeo.dispose();

    // 7. SOCKETS & ANALYTICAL COLLIDERS
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.06 * S, -L.halfL * 0.48], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', ramSwingOffset, [0, ramDropY + 0.02 * S, headBaseZ + 0.64 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_muzzle'] });

    addAutoCollider(chassisPivot, { name: 'col_siege_carriage', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(ramSwingOffset, { name: 'col_battering_ram', type: 'capsule', parentNode: ramSwingOffset, axis: 'z', layer: 'vehicle' });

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