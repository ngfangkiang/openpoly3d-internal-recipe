// Asset: wooden_siege_ram | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Wheeled medieval timber siege battering ram with pitched protective roof, suspended iron-shod ram head & heraldic mantlets.

export const meta = {
    id: 'wooden_siege_ram',
    name: 'Wooden Siege Ram',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_weapon', 'pendulum_ram'],
    sceneTags: ['medieval', 'siege', 'ram', 'battering_ram', 'military', 'wheeled_engine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'royal_crimson', 'nordic_charred'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.8, min: 3.3, max: 4.4, step: 0.1 },
        hasSideShields: { type: 'boolean', group: 'structure', default: true },
        ramStrike: { type: 'number', group: 'state', default: 0.0, min: -0.5, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak & Iron Siege Ram', values: { colorway: 'oak_iron', accentColor: '', chassisLength: 3.8, hasSideShields: true, ramStrike: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Assault Ram', values: { colorway: 'nordic_charred', accentColor: '', chassisLength: 3.3, hasSideShields: false, ramStrike: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Royal Siege Breaker', values: { colorway: 'royal_crimson', accentColor: '#D4A24C', chassisLength: 4.4, hasSideShields: true, ramStrike: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Siege Brazier', values: { colorway: 'nordic_charred', accentColor: '#FF9E2C', chassisLength: 3.9, hasSideShields: true, ramStrike: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Frame Strike', values: { colorway: 'royal_crimson', accentColor: '', chassisLength: 3.6, hasSideShields: false, ramStrike: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medieval_siege_tower', 'heavy_trebuchet_engine', 'timber_mantlet_barricade', 'fortified_castle_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'royal_crimson', 'nordic_charred'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.3, 4.4, 3.8);
    const hasSideShields = options.hasSideShields !== undefined ? Boolean(options.hasSideShields) : true;
    const ramStrike = clamp(options.ramStrike, -0.5, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSideShields, ramStrike, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { wood: '#9C6B3F', darkWood: '#634022', iron: '#3A414A', bronze: '#D4A24C', cloth: '#C93B4B', ember: '#FF9E2C' },
        royal_crimson: { wood: '#8B5832', darkWood: '#4E2E17', iron: '#343B46', bronze: '#E0B153', cloth: '#2F6FD6', ember: '#FF8A2B' },
        nordic_charred: { wood: '#6E5540', darkWood: '#3D2E23', iron: '#2C3138', bronze: '#B88940', cloth: '#3B8C5A', ember: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const emberHex = resolveHex(accentColor, pal.ember);

    const len = chassisLength * S;
    const rWheel = 0.48 * S;
    const deckY = rWheel + 0.16 * S;
    const eaveY = deckY + 1.38 * S;
    const roofPitchH = 0.82 * S;
    const ramCenterY = deckY + 0.56 * S;
    const ramLen = len * 1.12;

    const L = strictLayout({
        S,
        length: len,
        frameHalfW: 0.78 * S,
        sillX: 0.68 * S,
        trackHalfW: 1.06 * S,
        rWheel,
        tireW: 0.18 * S,
        rHub: 0.13 * S,
        frontAxleZ: len * 0.30,
        rearAxleZ: -len * 0.30,
        deckY,
        eaveY,
        roofW: 2.24 * S,
        roofD: len + 0.44 * S,
        roofPitchH,
        roofSag: 0.06,
        ridgeY: eaveY + roofPitchH,
        ramPivotY: eaveY - 0.04 * S,
        ramCenterY,
        ramLocalY: -(eaveY - 0.04 * S - ramCenterY),
        ramLen,
        rRam: 0.21 * S,
        ramFrontZ: ramLen * 0.52,
        ramRearZ: -ramLen * 0.48,
        hasSideShields
    });

    const matWood = makeMat('mat_ram_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_ram_wood_dark', 'wood_natural', { color: pal.darkWood, roughness: 0.84, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_ram_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal' });
    const matBronze = makeMat('mat_ram_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matWheelWood = makeMat('mat_ram_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_ram_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCloth = makeMat('mat_ram_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRope = makeMat('mat_ram_rope', 'secondary_trim', { color: '#C5A773', roughness: 0.90, metalness: 0.01, microKind: 'woven_basket' });
    const matEmber = makeMat('mat_ram_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalHeraldry = makeCanvasDecal('decal_ram_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.bronze,
            accentColor: '#FFF6E5'
        });
        ctx.strokeStyle = pal.iron;
        ctx.lineWidth = Math.round(w * 0.035);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
    }, { width: 512, height: 512, roughness: 0.55, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ram_wood) matByName.mat_ram_wood.color.set(p.wood);
        if (matByName.mat_ram_wood_dark) matByName.mat_ram_wood_dark.color.set(p.darkWood);
        if (matByName.mat_ram_wheel_wood) matByName.mat_ram_wheel_wood.color.set(p.wood);
        if (matByName.mat_ram_bronze) matByName.mat_ram_bronze.color.set(p.bronze);
        if (matByName.mat_ram_cloth) matByName.mat_ram_cloth.color.set(p.cloth);
        if (matByName.mat_ram_ember) {
            matByName.mat_ram_ember.color.set(ex);
            setDayEmissive(matByName.mat_ram_ember, ex, 0.25);
            setNightEmissive(matByName.mat_ram_ember, ex, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Heavy Timber Carriage Sills, Crossbeams & Planked Crew Deck
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, L.length, 0.022 * S, 2, 2.35));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = markNamedPart(makeMesh(`carriage_sill_${tag}`, sillGeo, matDarkWood));
        sill.position.set(sgn * L.sillX, L.deckY, 0);
        chassisPivot.add(sill);

        for (const zEnd of [-L.length * 0.46, L.length * 0.46]) {
            const cap = makeMesh(`sill_iron_cap_${tag}_${zEnd > 0 ? 'f' : 'r'}`, makeRoundedBox(0.205 * S, 0.205 * S, 0.14 * S, 0.016 * S, 2, 2.4), matIron);
            cap.position.set(sgn * L.sillX, L.deckY, zEnd);
            chassisPivot.add(cap);
        }
    }
    sillGeo.dispose();

    const crossZList = [L.length * 0.44, 0, -L.length * 0.44];
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillX * 2 + 0.24 * S, 0.15 * S, 0.18 * S, 0.02 * S, 2, 2.35));
    for (const [idx, zPos] of crossZList.entries()) {
        const cb = makeMesh(`carriage_crossbeam_${idx}`, crossGeo, matDarkWood);
        cb.position.set(0, L.deckY - 0.02 * S, zPos);
        chassisPivot.add(cb);
    }
    crossGeo.dispose();

    const plankW = (L.sillX * 2 - 0.22 * S) / 4;
    const plankGeo = makeRoundedBox(plankW - 0.018 * S, 0.055 * S, L.length - 0.28 * S, 0.012 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const px = -L.sillX + 0.11 * S + plankW * (i + 0.5);
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, matWood);
        plank.position.set(px, L.deckY + 0.068 * S + (i % 2) * 0.006 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.02;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // Rear crew push handles & boarding step
    const rearStep = makeMesh('rear_boarding_step', makeRoundedBox(L.sillX * 1.4, 0.07 * S, 0.24 * S, 0.014 * S, 2, 2.4), matWood);
    rearStep.position.set(0, L.deckY - 0.06 * S, -L.length * 0.5 - 0.08 * S);
    chassisPivot.add(rearStep);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pushBar = makeMesh(`rear_push_handle_${tag}`, makeRoundedBox(0.085 * S, 0.085 * S, 0.44 * S, 0.016 * S, 2, 2.4), matWood);
        pushBar.position.set(sgn * (L.sillX - 0.04 * S), L.deckY + 0.14 * S, -L.length * 0.5 - 0.16 * S);
        pushBar.rotation.x = 0.16;
        chassisPivot.add(pushBar);
    }

    // 2. Vertical Timber Posts, Knee Braces & Upper Tie-Beams
    const postZList = [L.length * 0.36, 0, -L.length * 0.36];
    const postH = L.eaveY - L.deckY + 0.08 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, postH, 0.155 * S, 0.02 * S, 2, 2.35));
    const bracketGeo = makeRoundedBox(0.18 * S, 0.11 * S, 0.18 * S, 0.014 * S, 2, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zPos] of postZList.entries()) {
            const post = makeMesh(`frame_post_${tag}_${idx}`, postGeo, matDarkWood);
            post.position.set(sgn * L.sillX, L.deckY + postH * 0.5 - 0.02 * S, zPos);
            chassisPivot.add(post);

            const botBrk = makeMesh(`post_iron_bot_${tag}_${idx}`, bracketGeo, matIron);
            botBrk.position.set(sgn * L.sillX, L.deckY + 0.12 * S, zPos);
            const topBrk = makeMesh(`post_iron_top_${tag}_${idx}`, bracketGeo, matIron);
            topBrk.position.set(sgn * L.sillX, L.eaveY - 0.08 * S, zPos);
            chassisPivot.add(botBrk, topBrk);
        }

        const wallPlate = makeMesh(`upper_wall_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, L.length + 0.18 * S, 0.02 * S, 2, 2.35)), matDarkWood);
        wallPlate.position.set(sgn * L.sillX, L.eaveY, 0);
        chassisPivot.add(wallPlate);

        // Diagonal knee braces for structural triangulation
        makeStrutBetween(`knee_brace_f_${tag}`, [sgn * L.sillX, L.deckY + 0.12 * S, L.length * 0.14], [sgn * L.sillX, L.eaveY - 0.12 * S, L.length * 0.36], 0.052 * S, matWood, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`knee_brace_r_${tag}`, [sgn * L.sillX, L.deckY + 0.12 * S, -L.length * 0.14], [sgn * L.sillX, L.eaveY - 0.12 * S, -L.length * 0.36], 0.052 * S, matWood, { embed: 0.025 * S, parent: chassisPivot });
    }
    postGeo.dispose();
    bracketGeo.dispose();

    const tieGeo = makeRoundedBox(L.sillX * 2 + 0.24 * S, 0.14 * S, 0.15 * S, 0.018 * S, 2, 2.4);
    for (const [idx, zPos] of postZList.entries()) {
        const tie = makeMesh(`upper_tie_beam_${idx}`, tieGeo, matDarkWood);
        tie.position.set(0, L.eaveY + 0.02 * S, zPos);
        chassisPivot.add(tie);
    }
    tieGeo.dispose();

    // 3. Protective Flared Pitched Timber Roof, Iron Ribs & Front Heraldic Gable Shield
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.11 * S, L.roofSag, { ridgeAxis: 'z' });
    const roofMesh = markNamedPart(makeMesh('siege_pitched_roof', roofGeo, matWood));
    roofMesh.position.set(0, L.eaveY + 0.06 * S, 0);
    chassisPivot.add(roofMesh);
    roofGeo.dispose();

    const ridgeCap = makeMesh('roof_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.16 * S, L.roofD + 0.08 * S, 0.024 * S, 2, 2.35)), matDarkWood);
    ridgeCap.position.set(0, L.ridgeY + 0.09 * S, 0);
    chassisPivot.add(ridgeCap);

    // Forged iron reinforcement straps draping across the pitched roof
    const ribZPositions = [L.roofD * 0.36, 0, -L.roofD * 0.36];
    for (const [rIdx, zPos] of ribZPositions.entries()) {
        const ribPts = [];
        for (let k = -4; k <= 4; k++) {
            const rx = (k / 4) * (L.roofW * 0.48);
            const ry = L.eaveY + 0.06 * S + evalFlaredRoofY(rx, zPos, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z') + 0.065 * S;
            ribPts.push([rx, ry, zPos]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.036 * S, 16, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
        chassisPivot.add(makeMesh(`roof_iron_rib_${rIdx}`, ribGeo, matIron));
        ribGeo.dispose();
    }

    // Front gable heraldic crest shield
    const gablePts = [
        [-0.44 * S, 0], [0.44 * S, 0], [0.36 * S, 0.24 * S], [0, 0.56 * S], [-0.36 * S, 0.24 * S]
    ];
    const gableGeo = makeBeveledExtrude(gablePts, 0.09 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2 });
    const gableMesh = markNamedPart(makeMesh('front_gable_crest', gableGeo, matDarkWood));
    gableMesh.position.set(0, L.eaveY + 0.09 * S, L.roofD * 0.5 - 0.14 * S);
    chassisPivot.add(gableMesh);
    gableGeo.dispose();

    mountSurfaceDecal('front_gable_heraldry', gableMesh, decalHeraldry, [0.46 * S, 0.36 * S], {
        face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.05 * S], conformToSurface: 'auto'
    });

    // 4. Conditional Lateral Mantlet Shields & Roof Crest Spikes (`hasSideShields`)
    if (L.hasSideShields) {
        const shieldPts = [
            [-0.24 * S, 0.28 * S], [0.24 * S, 0.28 * S], [0.22 * S, -0.04 * S], [0, -0.30 * S], [-0.22 * S, -0.04 * S]
        ];
        const heaterGeo = makeBeveledExtrude(shieldPts, 0.055 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const faceAxis = sgn > 0 ? '+x' : '-x';
            const mantletGeo = makeRecessedPanel(0.085 * S, 0.66 * S, L.length * 0.74, 0.042 * S, 0.032 * S, 0.01 * S, { upAxis: faceAxis });
            const mantlet = markNamedPart(makeMesh(`side_mantlet_${tag}`, mantletGeo, matDarkWood));
            mantlet.position.set(sgn * (L.sillX + 0.095 * S), L.eaveY - 0.42 * S, 0);
            chassisPivot.add(mantlet);
            mantletGeo.dispose();

            for (const [sIdx, zOff] of [L.length * 0.20, -L.length * 0.20].entries()) {
                const shield = makeMesh(`side_heraldic_shield_${tag}_${sIdx}`, heaterGeo, matIron);
                shield.position.set(sgn * (L.sillX + 0.165 * S), L.eaveY - 0.40 * S, zOff);
                chassisPivot.add(shield);

                mountSurfaceDecal(`shield_decal_${tag}_${sIdx}`, shield, decalHeraldry, [0.34 * S, 0.40 * S], {
                    face: faceAxis, surfaceOffset: 0.005 * S, conformToSurface: 'auto'
                });
            }
        }
        heaterGeo.dispose();

        // Iron ridge defense spikes along the roof spine
        const spikeGeo = makeLatheProfile([[0, 0], [0.038 * S, 0.01 * S], [0.026 * S, 0.06 * S], [0, 0.16 * S]], 8);
        for (let i = -2; i <= 2; i++) {
            const sp = makeMesh(`roof_ridge_spike_${i + 2}`, spikeGeo, matIron);
            sp.position.set(0, L.ridgeY + 0.155 * S, i * (L.roofD * 0.18));
            chassisPivot.add(sp);
        }
        spikeGeo.dispose();
    }

    // 5. Suspended Battering Ram Pendulum (`ram_swing_pivot -> ram_swing_offset`)
    const ramSwingPivot = markNamedPart(mountPivotAtLocal('ram_swing_pivot', chassisPivot, [0, L.ramPivotY, 0], {
        role: 'ram_pendulum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 32] }
    }));
    const ramOffset = makeOffsetGroup(ramSwingPivot, 'ram_swing_offset', { rot: [-ramStrike * 0.28, 0, 0] });

    // Heavy debarked oak ram log
    const ramLogProfile = [
        [0, L.ramRearZ],
        [L.rRam * 0.86, L.ramRearZ + 0.04 * S],
        [L.rRam * 0.96, L.ramRearZ * 0.3],
        [L.rRam * 1.02, L.ramFrontZ * 0.45],
        [L.rRam * 1.08, L.ramFrontZ - 0.46 * S],
        [0, L.ramFrontZ - 0.44 * S]
    ];
    const ramLogGeo = makeLatheProfile(ramLogProfile, 14);
    ramLogGeo.rotateX(Math.PI * 0.5);
    const ramLog = markNamedPart(makeMesh('ram_timber_log', ramLogGeo, matWood));
    ramLog.position.set(0, L.ramLocalY, 0);
    ramOffset.add(ramLog);
    ramLogGeo.dispose();

    // Iron binding collars & suspension chains
    const collarGeo = makeLatheProfile([
        [L.rRam * 0.96, -0.055 * S], [L.rRam * 1.12, -0.045 * S],
        [L.rRam * 1.12, 0.045 * S], [L.rRam * 0.96, 0.055 * S], [L.rRam * 0.96, -0.055 * S]
    ], 14);
    collarGeo.rotateX(Math.PI * 0.5);
    const chainZList = [L.length * 0.22, -L.length * 0.22];
    const linkGeo = new THREE.TorusGeometry(0.048 * S, 0.015 * S, 6, 10);

    for (const [cIdx, zPos] of chainZList.entries()) {
        const collar = makeMesh(`ram_iron_collar_${cIdx}`, collarGeo, matIron);
        collar.position.set(0, L.ramLocalY, zPos);
        ramOffset.add(collar);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `ram_chain_${cIdx}_${tag}`,
                [sgn * 0.34 * S, 0.02 * S, zPos],
                [sgn * 0.14 * S, L.ramLocalY + L.rRam * 0.96, zPos],
                0.024 * S, matIron, { embed: 0.02 * S, parent: ramOffset }
            );
            const ring = makeMesh(`ram_chain_ring_${cIdx}_${tag}`, linkGeo, matBronze);
            ring.position.set(sgn * 0.16 * S, L.ramLocalY + L.rRam * 1.06, zPos);
            ring.rotation.y = Math.PI * 0.5;
            ramOffset.add(ring);
        }
    }
    collarGeo.dispose();
    linkGeo.dispose();

    // Forged Iron & Bronze Charging Ram Head Cap (+Z nose)
    const headSleeveGeo = makeLatheProfile([
        [0, -0.10 * S],
        [L.rRam * 1.16, -0.06 * S],
        [L.rRam * 1.24, 0.16 * S],
        [L.rRam * 1.18, 0.38 * S],
        [L.rRam * 0.88, 0.52 * S],
        [0, 0.56 * S]
    ], 12);
    headSleeveGeo.rotateX(Math.PI * 0.5);
    const headSleeve = markNamedPart(makeMesh('ram_head_iron_sleeve', headSleeveGeo, matIron));
    headSleeve.position.set(0, L.ramLocalY, L.ramFrontZ - 0.48 * S);
    ramOffset.add(headSleeve);
    headSleeveGeo.dispose();

    const ramBrow = makeMesh('ram_head_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.rRam * 1.95, L.rRam * 1.45, 0.34 * S, 0.045 * S, 2, 2.3, 0.86)), matBronze);
    ramBrow.position.set(0, L.ramLocalY + 0.04 * S, L.ramFrontZ - 0.02 * S);
    ramOffset.add(ramBrow);

    const ramSnout = makeMesh('ram_head_muzzle', bakeConvexEdgeHighlight(makeRoundedBox(L.rRam * 1.38, L.rRam * 1.05, 0.22 * S, 0.04 * S, 2, 2.35)), matIron);
    ramSnout.position.set(0, L.ramLocalY - 0.05 * S, L.ramFrontZ + 0.14 * S);
    ramOffset.add(ramSnout);

    // Twin curled bronze ram horns flanking the sculpted ram head
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * L.rRam * 0.72, L.ramLocalY + L.rRam * 0.55, L.ramFrontZ - 0.04 * S],
            [sgn * L.rRam * 1.42, L.ramLocalY + L.rRam * 0.72, L.ramFrontZ - 0.16 * S],
            [sgn * L.rRam * 1.68, L.ramLocalY + L.rRam * 0.18, L.ramFrontZ - 0.34 * S],
            [sgn * L.rRam * 1.45, L.ramLocalY - L.rRam * 0.36, L.ramFrontZ - 0.22 * S],
            [sgn * L.rRam * 1.18, L.ramLocalY - L.rRam * 0.18, L.ramFrontZ - 0.04 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.072 * S, 0.064 * S, 0.052 * S, 0.036 * S, 0.022 * S], 16, 10);
        ramOffset.add(makeMesh(`ram_horn_${tag}`, hornGeo, matBronze));
        hornGeo.dispose();
    }

    // Rear ram end-cap & crew pull-ring
    const rearCap = makeMesh('ram_rear_cap', makeRoundedBox(L.rRam * 1.5, L.rRam * 1.5, 0.10 * S, 0.025 * S, 2, 2.4), matIron);
    rearCap.position.set(0, L.ramLocalY, L.ramRearZ);
    const pullRing = makeMesh('ram_rear_pull_ring', new THREE.TorusGeometry(0.10 * S, 0.022 * S, 8, 14), matBronze);
    pullRing.position.set(0, L.ramLocalY, L.ramRearZ - 0.10 * S);
    pullRing.rotation.x = Math.PI * 0.5;
    ramOffset.add(rearCap, pullRing);

    // 6. Hero Asymmetry: Front-Left Hanging Iron Brazier, Right War Banner & Deck Rope Coil
    const brazierX = L.sillX + 0.22 * S;
    const brazierZ = L.length * 0.36;
    makeStrutBetween('brazier_arm', [L.sillX, L.eaveY - 0.14 * S, brazierZ], [brazierX, L.eaveY - 0.08 * S, brazierZ], 0.024 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('brazier_chain', [brazierX, L.eaveY - 0.08 * S, brazierZ], [brazierX, L.eaveY - 0.34 * S, brazierZ], 0.016 * S, matIron, { embed: 0.015 * S, parent: chassisPivot });
    const brazierBowlGeo = makeLatheProfile([[0, -0.10 * S], [0.09 * S, -0.06 * S], [0.13 * S, 0.08 * S], [0.11 * S, 0.10 * S], [0, 0.06 * S]], 10);
    const brazierBowl = markNamedPart(makeMesh('hanging_brazier_bowl', brazierBowlGeo, matIron));
    brazierBowl.position.set(brazierX, L.eaveY - 0.42 * S, brazierZ);
    const brazierCore = makeMesh('hanging_brazier_embers', makeRoundedBox(0.14 * S, 0.11 * S, 0.14 * S, 0.035 * S, 2, 2.2), matEmber, false);
    brazierCore.position.set(brazierX, L.eaveY - 0.34 * S, brazierZ);
    chassisPivot.add(brazierBowl, brazierCore);
    brazierBowlGeo.dispose();

    // Right-flank asymmetric war pennant pole & cloth banner
    const poleX = -(L.sillX + 0.10 * S);
    const poleZ = -L.length * 0.36;
    makeStrutBetween('war_banner_pole', [poleX, L.deckY + 0.40 * S, poleZ], [poleX, L.ridgeY + 0.56 * S, poleZ], 0.028 * S, matDarkWood, { embed: 0.02 * S, parent: chassisPivot });
    const finial = makeMesh('war_banner_finial', makeRoundedBox(0.075 * S, 0.11 * S, 0.075 * S, 0.02 * S, 2, 2.4), matBronze);
    finial.position.set(poleX, L.ridgeY + 0.60 * S, poleZ);
    const bannerGeo = makeSubdividedSheet(0.04 * S, 0.44 * S, 0.018 * S, { segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.35, curveZ: -0.10 * S, pleatAmp: 0.02 * S, pleatCount: 3 });
    const bannerFlag = markNamedPart(makeMesh('war_banner_cloth', makeSubdividedSheet(0.68 * S, 0.36 * S, 0.018 * S, { segX: 8, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.06 * S, pleatAmp: 0.024 * S, pleatCount: 3 }), matCloth));
    bannerFlag.rotation.y = Math.PI * 0.5;
    bannerFlag.position.set(poleX, L.ridgeY + 0.34 * S, poleZ - 0.36 * S);
    chassisPivot.add(finial, bannerFlag);
    bannerGeo.dispose();

    // Coiled siege rope on left rear deck
    const ropeGeo = new THREE.TorusGeometry(0.14 * S, 0.036 * S, 8, 16);
    ropeGeo.rotateX(Math.PI * 0.5);
    for (let r = 0; r < 2; r++) {
        const coil = makeMesh(`deck_rope_coil_${r}`, ropeGeo, matRope);
        coil.position.set(L.sillX - 0.28 * S, L.deckY + 0.125 * S + r * 0.058 * S, -L.length * 0.30);
        chassisPivot.add(coil);
    }
    ropeGeo.dispose();

    // 7. Heavy Timber Axles, Bolsters & 4 Iron-Rimmed Spoked Siege Wheels (`aoAxis: 'radial_x'`)
    const tireGeo = makeLatheProfile([
        [L.rWheel - 0.034 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.46],
        [L.rWheel, L.tireW * 0.46],
        [L.rWheel - 0.034 * S, L.tireW * 0.5],
        [L.rWheel - 0.034 * S, -L.tireW * 0.5]
    ], 20);
    tireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.125 * S, -L.tireW * 0.44],
        [L.rWheel - 0.028 * S, -L.tireW * 0.44],
        [L.rWheel - 0.028 * S, L.tireW * 0.44],
        [L.rWheel - 0.125 * S, L.tireW * 0.44],
        [L.rWheel - 0.125 * S, -L.tireW * 0.44]
    ], 20);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.68],
        [L.rHub * 0.85, -L.tireW * 0.64],
        [L.rHub, -L.tireW * 0.28],
        [L.rHub, L.tireW * 0.28],
        [L.rHub * 0.85, L.tireW * 0.64],
        [0, L.tireW * 0.68]
    ], 14);
    hubGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -L.tireW * 0.78],
        [L.rHub * 0.56, -L.tireW * 0.76],
        [L.rHub * 0.56, L.tireW * 0.76],
        [0, L.tireW * 0.78]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(0.068 * S, (L.rWheel - 0.06 * S) * 2, 0.072 * S, 0.012 * S, 2, 2.4);
    const bolsterGeo = makeRoundedBox(0.22 * S, 0.18 * S, 0.24 * S, 0.018 * S, 2, 2.4);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.068 * S, matDarkWood, { embed: 0.02 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const bolster = makeMesh(`axle_bolster_${axleTag}${side}`, bolsterGeo, matIron);
            bolster.position.set(sgn * L.sillX, L.rWheel + 0.08 * S, zPos);
            chassisPivot.add(bolster);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(
                makeMesh(`wheel_tire_${axleTag}${side}`, tireGeo, matWheelIron),
                makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood),
                makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood),
                makeMesh(`wheel_hubcap_${axleTag}${side}`, hubCapGeo, matWheelIron)
            );
            for (let k = 0; k < 3; k++) {
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                spoke.rotation.x = (k * Math.PI) / 3;
                wPivot.add(spoke);
            }
        }
    }
    tireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();
    bolsterGeo.dispose();

    // 8. Hardware Interface Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.12 * S, -L.length * 0.34], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', ramOffset, [0, L.ramLocalY, L.ramFrontZ + 0.26 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_impact'] });

    addAutoCollider(chassisPivot, { name: 'col_siege_ram_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(ramOffset, { name: 'col_siege_ram_beam', type: 'box', parentNode: ramOffset, layer: 'vehicle' });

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