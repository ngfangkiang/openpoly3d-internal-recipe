// Asset: siege_catapult | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: vinyl_chibi siege diorama
// Articulated 4-wheel oak torsion catapult with cockable throwing arm, ratchet winch, mantlet shield & brazier

export const meta = {
    id: 'siege_catapult',
    name: 'Siege Catapult',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_artillery', 'cockable_arm'],
    sceneTags: ['siege', 'catapult', 'medieval', 'artillery', 'war_machine', 'military_tactics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_siege', 'crimson_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armLength: { type: 'number', group: 'proportion', default: 2.35, min: 2.0, max: 2.7, step: 0.1 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        drawRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Siege', values: { colorway: 'royal_oak', accentColor: '', armLength: 2.35, hasMantletShield: true, drawRatio: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Skirmish Onager', values: { colorway: 'iron_siege', accentColor: '', armLength: 2.0, hasMantletShield: false, drawRatio: 0.15, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vanguard Drawn', values: { colorway: 'crimson_vanguard', accentColor: '', armLength: 2.7, hasMantletShield: true, drawRatio: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Fire-Pitch Siege', values: { colorway: 'royal_oak', accentColor: '#FF6A1A', armLength: 2.45, hasMantletShield: true, drawRatio: 0.7, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Frame Iron Engine', values: { colorway: 'iron_siege', accentColor: '#FFB347', armLength: 2.25, hasMantletShield: false, drawRatio: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['siege_battering_ram', 'medieval_trebuchet', 'fortress_ballista', 'ironclad_siege_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_siege', 'crimson_vanguard'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armLength = clamp(options.armLength, 2.0, 2.7, 2.35);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const drawRatio = clamp(options.drawRatio, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, armLength, hasMantletShield, drawRatio, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', banner: '#2F6FD6', leather: '#5A3A22', rope: '#C8A978', stone: '#7A828E', ember: '#FF6A1A' },
        iron_siege: { wood: '#6F543E', woodDark: '#4B3626', iron: '#313740', brass: '#B8C4D0', banner: '#4E5B6B', leather: '#473324', rope: '#B89E72', stone: '#68707A', ember: '#FF9E2C' },
        crimson_vanguard: { wood: '#8B5A36', woodDark: '#5B371E', iron: '#363A42', brass: '#DFAA4B', banner: '#C93B4B', leather: '#522F20', rope: '#D1B382', stone: '#7E848C', ember: '#FF4E2A' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const emberHex = resolveHex(accentColor, pal.ember);
    const drawAngleRad = -(0.08 + drawRatio * 1.02);

    const L = strictLayout({
        S,
        length: 3.16 * S,
        frameHalfW: 0.72 * S,
        beamW: 0.20 * S,
        beamH: 0.22 * S,
        beamY: 0.56 * S,
        rWheel: 0.44 * S,
        tireW: 0.18 * S,
        rHub: 0.12 * S,
        frontAxleZ: 1.02 * S,
        rearAxleZ: -1.02 * S,
        trackHalfW: 0.99 * S,
        torsionY: 0.74 * S,
        torsionZ: 0.28 * S,
        rTorsion: 0.145 * S,
        crossbarY: 1.88 * S,
        crossbarZ: 0.46 * S,
        armLen: armLength * S,
        rBoulder: 0.24 * S,
        winchY: 0.90 * S,
        winchZ: -1.24 * S,
        rWinch: 0.12 * S,
        mantletZ: 1.44 * S,
        drawAngleRad
    });

    const matWood = makeMat('mat_cat_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_cat_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matWheelWood = makeMat('mat_cat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matIron = makeMat('mat_cat_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matWheelIron = makeMat('mat_cat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_cat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_cat_leather', 'secondary_trim', { color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matRope = makeMat('mat_cat_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matWinchRope = makeMat('mat_cat_winch_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'radial_x' });
    const matBanner = makeMat('mat_cat_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matStone = makeMat('mat_cat_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matEmber = makeMat('mat_cat_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_cat_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.banner, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const em = rHex(applied.accentColor, p.ember);
        if (matByName.mat_cat_wood) matByName.mat_cat_wood.color.set(p.wood);
        if (matByName.mat_cat_wood_dark) matByName.mat_cat_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cat_wheel_wood) matByName.mat_cat_wheel_wood.color.set(p.wood);
        if (matByName.mat_cat_iron) matByName.mat_cat_iron.color.set(p.iron);
        if (matByName.mat_cat_wheel_iron) matByName.mat_cat_wheel_iron.color.set(p.iron);
        if (matByName.mat_cat_brass) matByName.mat_cat_brass.color.set(p.brass);
        if (matByName.mat_cat_banner) matByName.mat_cat_banner.color.set(p.banner);
        if (matByName.mat_cat_ember) {
            matByName.mat_cat_ember.color.set(em);
            setDayEmissive(matByName.mat_cat_ember, em, 0.25);
            setNightEmissive(matByName.mat_cat_ember, em, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Primary Heavy Timber Chassis Frame
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.length, 0.024 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beam = markNamedPart(makeMesh(`chassis_sleeper_${tag}`, sleeperGeo, matWood));
        beam.position.set(sgn * L.frameHalfW, L.beamY, 0);
        chassisPivot.add(beam);
    }
    sleeperGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2.18, L.beamH * 0.88, 0.24 * S, 0.022 * S, 2, 2.45));
    for (const [cTag, cz] of [['front', 1.24 * S], ['mid', 0.28 * S], ['rear', -1.24 * S]]) {
        const cross = makeMesh(`chassis_crossbeam_${cTag}`, crossGeo, matWoodDark);
        cross.position.set(0, L.beamY - 0.014 * S, cz);
        chassisPivot.add(cross);
    }
    crossGeo.dispose();

    const deckPlankGeo = makeRoundedBox(L.frameHalfW * 1.82, 0.065 * S, 0.24 * S, 0.012 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const plank = makeMesh(`operator_deck_plank_${i + 1}`, deckPlankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(0, L.beamY + 0.06 * S, -0.96 * S + i * 0.26 * S);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        chassisPivot.add(plank);
    }
    deckPlankGeo.dispose();

    const cornerIronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.25 * S, 0.26 * S, 0.016 * S, 2, 2.55));
    const rivetGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const tx = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tz = sz > 0 ? 'f' : 'b';
            const cap = makeMesh(`iron_corner_${tx}_${tz}`, cornerIronGeo, matIron);
            cap.position.set(sx * L.frameHalfW, L.beamY, sz * (L.length * 0.5 - 0.08 * S));
            chassisPivot.add(cap);
        }
        for (let r = 0; r < 4; r++) {
            const stud = makeMesh(`rail_rivet_${tx}_${r + 1}`, rivetGeo, matBrass);
            stud.position.set(sx * (L.frameHalfW + L.beamW * 0.5 + 0.008 * S), L.beamY, -0.92 * S + r * 0.62 * S);
            chassisPivot.add(stud);
        }
    }
    cornerIronGeo.dispose();
    rivetGeo.dispose();

    const towRingGeo = new THREE.TorusGeometry(0.085 * S, 0.022 * S, 8, 14);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`rear_tow_ring_${sgn > 0 ? 'l' : 'r'}`, towRingGeo, matIron);
        ring.position.set(sgn * 0.42 * S, L.beamY - 0.02 * S, -L.length * 0.5 - 0.04 * S);
        ring.rotation.x = 0.28;
        chassisPivot.add(ring);
    }
    towRingGeo.dispose();

    // 2. Axles, Bolsters & 4 Articulated Iron-Rimmed Medieval Spoked Wheels
    const bolsterGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.24 * S, 0.016 * S, 2, 2.5);
    const tireGeo = makeLatheProfile([
        [L.rWheel - 0.042 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.48],
        [L.rWheel, L.tireW * 0.48],
        [L.rWheel - 0.042 * S, L.tireW * 0.5],
        [L.rWheel - 0.042 * S, -L.tireW * 0.5]
    ], 18);
    tireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.115 * S, -L.tireW * 0.44],
        [L.rWheel - 0.036 * S, -L.tireW * 0.44],
        [L.rWheel - 0.036 * S, L.tireW * 0.44],
        [L.rWheel - 0.115 * S, L.tireW * 0.44],
        [L.rWheel - 0.115 * S, -L.tireW * 0.44]
    ], 18);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.72],
        [L.rHub * 0.85, -L.tireW * 0.72],
        [L.rHub, -L.tireW * 0.52],
        [L.rHub, L.tireW * 0.52],
        [L.rHub * 0.85, L.tireW * 0.72],
        [0, L.tireW * 0.72]
    ], 14);
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(L.tireW * 0.44, (L.rWheel - 0.07 * S) * 2, 0.068 * S, 0.012 * S, 1, 2.5);
    const linchGeo = makeRoundedBox(0.036 * S, 0.12 * S, 0.036 * S, 0.008 * S, 1, 2.6);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bolster = makeMesh(`axle_bolster_${axleTag}${side}`, bolsterGeo, matIron);
            bolster.position.set(sgn * L.frameHalfW, L.rWheel + 0.05 * S, zPos);
            chassisPivot.add(bolster);

            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, tireGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelIron));
            for (let sp = 0; sp < 4; sp++) {
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${sp + 1}`, spokeGeo, matWheelWood);
                spoke.rotation.x = sp * (Math.PI / 4);
                wPivot.add(spoke);
            }
            const pin = makeMesh(`wheel_linchpin_${axleTag}${side}`, linchGeo, matBrass);
            pin.position.set(sgn * (L.tireW * 0.74), 0, 0);
            wPivot.add(pin);
        }
    }
    bolsterGeo.dispose();
    tireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();
    linchGeo.dispose();

    // 3. Heavy A-Frame Uprights & Padded Arresting Crossbar
    const apexPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.28 * S, 0.018 * S, 2, 2.55));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.frameHalfW;
        makeStrutBetween(`aframe_front_leg_${tag}`, [sx, L.beamY + 0.04 * S, 1.06 * S], [sx, L.crossbarY, L.crossbarZ], [0.095 * S, 0.082 * S], matWood, { embed: 0.04 * S, parent: chassisPivot });
        makeStrutBetween(`aframe_rear_leg_${tag}`, [sx, L.beamY + 0.04 * S, -0.58 * S], [sx, L.crossbarY, L.crossbarZ], [0.095 * S, 0.082 * S], matWood, { embed: 0.04 * S, parent: chassisPivot });
        makeStrutBetween(`aframe_mid_brace_${tag}`, [sx, L.beamY + 0.56 * S, 0.76 * S], [sx, L.beamY + 0.56 * S, -0.14 * S], 0.068 * S, matWoodDark, { embed: 0.03 * S, parent: chassisPivot });
        const apex = makeMesh(`aframe_apex_iron_${tag}`, apexPlateGeo, matIron);
        apex.position.set(sx, L.crossbarY, L.crossbarZ);
        chassisPivot.add(apex);
    }
    apexPlateGeo.dispose();

    const crossbar = markNamedPart(makeMesh('stop_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2.26, 0.22 * S, 0.22 * S, 0.024 * S, 2, 2.45)), matWoodDark));
    crossbar.position.set(0, L.crossbarY, L.crossbarZ);
    const cushion = makeMesh('stop_cushion_pad', makeRoundedBox(0.46 * S, 0.25 * S, 0.13 * S, 0.035 * S, 2, 2.3), matLeather);
    cushion.position.set(0, L.crossbarY, L.crossbarZ - 0.125 * S);
    chassisPivot.add(crossbar, cushion);

    const strapGeo = makeRoundedBox(0.055 * S, 0.27 * S, 0.27 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-0.14 * S, 0.14 * S]) {
        const strap = makeMesh(`cushion_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(sx, L.crossbarY, L.crossbarZ - 0.04 * S);
        chassisPivot.add(strap);
    }
    strapGeo.dispose();

    // 4. Torsion Rope Skein & Outboard Ratchet Tensioners
    const skeinGeo = makeLatheProfile([
        [0, -L.frameHalfW * 1.05],
        [L.rTorsion * 0.92, -L.frameHalfW * 1.05],
        [L.rTorsion * 1.05, -L.frameHalfW * 0.55],
        [L.rTorsion * 0.96, 0],
        [L.rTorsion * 1.05, L.frameHalfW * 0.55],
        [L.rTorsion * 0.92, L.frameHalfW * 1.05],
        [0, L.frameHalfW * 1.05]
    ], 16);
    skeinGeo.rotateZ(Math.PI * 0.5);
    const torsionSkein = markNamedPart(makeMesh('torsion_rope_skein', skeinGeo, matRope));
    torsionSkein.position.set(0, L.torsionY, L.torsionZ);
    chassisPivot.add(torsionSkein);
    skeinGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.19 * S, 0.14 * S, 0.45), 0.065 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 }));
    const tensionLeverGeo = makeRoundedBox(0.055 * S, 0.34 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rWheelMesh = makeMesh(`torsion_ratchet_${tag}`, ratchetGeo, matBrass);
        rWheelMesh.position.set(sgn * (L.frameHalfW + 0.13 * S), L.torsionY, L.torsionZ);
        const lever = makeMesh(`torsion_lever_${tag}`, tensionLeverGeo, matIron);
        lever.position.set(sgn * (L.frameHalfW + 0.18 * S), L.torsionY + 0.06 * S, L.torsionZ);
        lever.rotation.x = sgn * 0.35;
        chassisPivot.add(rWheelMesh, lever);
    }
    ratchetGeo.dispose();
    tensionLeverGeo.dispose();

    // 5. Articulated Throwing Arm (Zeroed barrel_pitch_pivot + drawRatio Offset Sink)
    const armPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', chassisPivot, [0, L.torsionY, L.torsionZ], {
        role: 'catapult_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 8] }
    }));
    const armOffset = makeOffsetGroup(armPivot, 'arm_offset', { rot: [L.drawAngleRad, 0, 0] });

    const armShaftGeo = makeTaperedTube(
        [[0, -0.10 * S, 0], [0, L.armLen * 0.45, 0], [0, L.armLen - 0.16 * S, 0]],
        [0.095 * S, 0.082 * S, 0.068 * S],
        10, 8, { profile: 'rect', aspect: 1.08 }
    );
    armOffset.add(markNamedPart(makeMesh('catapult_throwing_arm', armShaftGeo, matWood)));
    armShaftGeo.dispose();

    const bandGeo = makeRoundedBox(0.185 * S, 0.075 * S, 0.195 * S, 0.012 * S, 1, 2.6);
    for (const frac of [0.22, 0.52, 0.78]) {
        const band = makeMesh(`arm_iron_band_${Math.round(frac * 100)}`, bandGeo, matIron);
        band.position.set(0, L.armLen * frac, 0);
        armOffset.add(band);
    }
    bandGeo.dispose();

    // Throwing Cup / Spoon Bowl
    const cupY = L.armLen;
    const cupZ = -0.14 * S;
    const spoonGeo = makeLatheProfile([
        [0, -0.15 * S],
        [0.14 * S, -0.14 * S],
        [0.28 * S, -0.04 * S],
        [0.32 * S, 0.10 * S],
        [0.27 * S, 0.10 * S],
        [0.22 * S, -0.02 * S],
        [0.10 * S, -0.09 * S],
        [0, -0.10 * S]
    ], 16);
    spoonGeo.rotateX(-Math.PI * 0.5);
    const spoon = markNamedPart(makeMesh('catapult_spoon_cup', spoonGeo, matWoodDark));
    spoon.position.set(0, cupY, cupZ);
    armOffset.add(spoon);
    spoonGeo.dispose();

    const spoonRimGeo = new THREE.TorusGeometry(0.295 * S, 0.028 * S, 8, 16);
    const spoonRim = makeMesh('catapult_spoon_rim', spoonRimGeo, matIron);
    spoonRim.position.set(0, cupY, cupZ - 0.09 * S);
    armOffset.add(spoonRim);
    spoonRimGeo.dispose();

    // Faceted Siege Boulder + Night-Active Pitch Fire Core
    const boulderGeo = makeFaceted(makeSmoothBlob(L.rBoulder, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.4, seed: 42 }));
    const boulder = markNamedPart(makeMesh('catapult_boulder', boulderGeo, matStone));
    boulder.position.set(0, cupY, cupZ - 0.06 * S);
    armOffset.add(boulder);
    boulderGeo.dispose();

    const emberGeo = makeSmoothBlob(L.rBoulder * 0.55, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.1, seed: 99 });
    const boulderEmber = makeMesh('catapult_boulder_ember', emberGeo, matEmber, false);
    boulderEmber.position.set(0, cupY + 0.02 * S, cupZ - 0.19 * S);
    armOffset.add(boulderEmber);
    emberGeo.dispose();

    const hookRing = makeMesh('arm_pull_ring', new THREE.TorusGeometry(0.065 * S, 0.018 * S, 8, 12), matBrass);
    hookRing.position.set(0, L.armLen * 0.84, -0.10 * S);
    hookRing.rotation.y = Math.PI * 0.5;
    armOffset.add(hookRing);

    // 6. Rear Ratchet Winch Drum, Crank & Tensioned Pullback Rope
    const winchStanchionGeo = makeRoundedBox(0.14 * S, 0.44 * S, 0.18 * S, 0.016 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`winch_post_${sgn > 0 ? 'l' : 'r'}`, winchStanchionGeo, matWoodDark);
        post.position.set(sgn * L.frameHalfW, L.beamY + 0.26 * S, L.winchZ);
        chassisPivot.add(post);
    }
    winchStanchionGeo.dispose();

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', chassisPivot, [0, L.winchY, L.winchZ], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([
        [0, -L.frameHalfW * 0.92],
        [L.rWinch * 1.15, -L.frameHalfW * 0.92],
        [L.rWinch * 1.15, -L.frameHalfW * 0.78],
        [L.rWinch, -L.frameHalfW * 0.76],
        [L.rWinch, L.frameHalfW * 0.76],
        [L.rWinch * 1.15, L.frameHalfW * 0.78],
        [L.rWinch * 1.15, L.frameHalfW * 0.92],
        [0, L.frameHalfW * 0.92]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('winch_rope_drum', drumGeo, matWinchRope)));
    drumGeo.dispose();

    const winchGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.18 * S, 0.135 * S, 0.46), 0.05 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const crankArmGeo = makeRoundedBox(0.045 * S, 0.26 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const crankGripGeo = makeRoundedBox(0.18 * S, 0.048 * S, 0.048 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wg = makeMesh(`winch_gear_${tag}`, winchGearGeo, matWheelIron);
        wg.position.set(sgn * (L.frameHalfW + 0.11 * S), 0, 0);
        const ca = makeMesh(`winch_crank_arm_${tag}`, crankArmGeo, matWheelIron);
        ca.position.set(sgn * (L.frameHalfW + 0.17 * S), 0.10 * S, 0);
        const cg = makeMesh(`winch_crank_grip_${tag}`, crankGripGeo, matWheelWood);
        cg.position.set(sgn * (L.frameHalfW + 0.26 * S), 0.21 * S, 0);
        winchPivot.add(wg, ca, cg);
    }
    winchGearGeo.dispose();
    crankArmGeo.dispose();
    crankGripGeo.dispose();

    // Dynamic Pullback Rope bridging Winch Drum -> Cocked Throwing Arm Hook Ring
    const hookLocalY = L.armLen * 0.84;
    const hookLocalZ = -0.10 * S;
    const cosA = Math.cos(L.drawAngleRad);
    const sinA = Math.sin(L.drawAngleRad);
    const hookWorldY = L.torsionY + hookLocalY * cosA - hookLocalZ * sinA;
    const hookWorldZ = L.torsionZ + hookLocalY * sinA + hookLocalZ * cosA;
    makeStrutBetween('winch_pullback_rope', [0, L.winchY + L.rWinch * 0.85, L.winchZ], [0, hookWorldY, hookWorldZ], 0.026 * S, matRope, { embed: 0.02 * S, parent: chassisPivot });

    // Release Trigger Lever on Rear Right
    const releaseLever = makeMesh('release_trigger_lever', makeRoundedBox(0.05 * S, 0.42 * S, 0.05 * S, 0.01 * S, 1, 2.5), matBrass);
    releaseLever.position.set(-0.46 * S, L.beamY + 0.24 * S, -1.16 * S);
    releaseLever.rotation.x = -0.26;
    chassisPivot.add(releaseLever);

    // 7. Hero Asymmetry: Right Iron Pitch Brazier + Left Ammo Crate & Heraldic Pennant
    makeStrutBetween('brazier_mount_arm', [-L.frameHalfW - 0.04 * S, L.beamY + 0.06 * S, -0.36 * S], [-L.frameHalfW - 0.34 * S, L.beamY + 0.36 * S, -0.36 * S], 0.032 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
    const brazierGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.18 * S, 0.16 * S], [0.16 * S, 0.18 * S], [0.10 * S, 0.07 * S], [0, 0.06 * S]], 12);
    const brazierBowl = markNamedPart(makeMesh('side_pitch_brazier', brazierGeo, matIron));
    brazierBowl.position.set(-L.frameHalfW - 0.34 * S, L.beamY + 0.34 * S, -0.36 * S);
    const brazierCoals = makeMesh('side_brazier_coals', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.0, scaleY: 0.7, seed: 17 }), matEmber, false);
    brazierCoals.position.set(-L.frameHalfW - 0.34 * S, L.beamY + 0.47 * S, -0.36 * S);
    chassisPivot.add(brazierBowl, brazierCoals);
    brazierGeo.dispose();

    const crateMesh = markNamedPart(makeMesh('spare_ammo_crate', makeRecessedPanel(0.46 * S, 0.26 * S, 0.56 * S, 0.045 * S, 0.16 * S, 0.012 * S, { upAxis: '+y' }), matWoodDark));
    crateMesh.position.set(L.frameHalfW + 0.04 * S, L.beamY + 0.22 * S, -0.54 * S);
    chassisPivot.add(crateMesh);
    const spareBoulderGeo = makeFaceted(makeSmoothBlob(0.145 * S, { wSeg: 8, hSeg: 6, amp: 0.15, freq: 2.5, seed: 31 }));
    for (const dz of [-0.12 * S, 0.12 * S]) {
        const sb = makeMesh(`spare_boulder_${dz > 0 ? 'f' : 'b'}`, spareBoulderGeo, matStone);
        sb.position.set(L.frameHalfW + 0.04 * S, L.beamY + 0.34 * S, -0.54 * S + dz);
        chassisPivot.add(sb);
    }
    spareBoulderGeo.dispose();

    // Heraldic Pennant Flag on Rear-Left Stanchion
    makeStrutBetween('banner_pole', [L.frameHalfW, L.beamY + 0.08 * S, -1.24 * S], [L.frameHalfW, L.beamY + 1.56 * S, -1.24 * S], 0.024 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
    const finial = makeMesh('banner_finial', makeLatheProfile([[0, 0], [0.045 * S, 0.04 * S], [0.018 * S, 0.14 * S], [0, 0.18 * S]], 8), matBrass);
    finial.position.set(L.frameHalfW, L.beamY + 1.54 * S, -1.24 * S);
    const pennantGeo = makeSubdividedSheet(0.32 * S, 0.78 * S, 0.014 * S, { segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.18, curveZ: -0.09 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false });
    const pennant = markNamedPart(makeMesh('heraldic_pennant', pennantGeo, matBanner));
    pennant.position.set(L.frameHalfW, L.beamY + 1.48 * S, -1.26 * S);
    pennant.rotation.y = Math.PI * 0.5;
    pennant.receiveShadow = false;
    chassisPivot.add(finial, pennant);
    pennantGeo.dispose();

    // 8. Optional Front Siege Mantlet Shield + 512px Heraldry Decal (Structure Knob)
    if (hasMantletShield) {
        const shieldGroup = markNamedPart(mountPivotAtLocal('mantlet_mount_pivot', chassisPivot, [0, L.beamY + 0.10 * S, L.mantletZ], {
            role: 'static_shield', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
        }));
        const shieldOffset = makeOffsetGroup(shieldGroup, 'mantlet_offset', { rot: [-0.22, 0, 0] });
        const shieldW = L.frameHalfW * 2.18;
        const shieldH = 1.08 * S;
        const shieldMesh = markNamedPart(makeMesh('front_mantlet_shield', makeRecessedPanel(shieldW, shieldH, 0.12 * S, 0.09 * S, 0.04 * S, 0.014 * S), matWood));
        shieldMesh.position.set(0, shieldH * 0.48, 0);
        shieldOffset.add(shieldMesh);

        mountSurfaceDecal('mantlet_heraldry_decal', shieldMesh, matCrest, [0.56 * S, 0.56 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: shieldOffset
        });

        const sBandGeo = makeRoundedBox(shieldW + 0.03 * S, 0.075 * S, 0.145 * S, 0.012 * S, 1, 2.6);
        for (const sy of [0.16 * S, 0.86 * S]) {
            const sb = makeMesh(`mantlet_iron_band_${sy > 0.5 * S ? 'top' : 'bot'}`, sBandGeo, matIron);
            sb.position.set(0, sy, 0);
            shieldOffset.add(sb);
        }
        sBandGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`mantlet_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.frameHalfW, L.beamY + 0.08 * S, 0.92 * S], [sgn * L.frameHalfW, L.beamY + 0.72 * S, L.mantletZ - 0.14 * S], 0.052 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
        }
    }

    // 9. Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.beamY + 0.10 * S, -0.78 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', armOffset, [0, cupY, cupZ - 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('cargo_slot_1', chassisPivot, [L.frameHalfW + 0.04 * S, L.beamY + 0.36 * S, -0.54 * S], [0, 0, 0], { accepts: ['prop_small', 'projectile'] });

    addAutoCollider(chassisPivot, { name: 'col_catapult_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({ name: 'col_catapult_aframe', type: 'box', parentNode: chassisPivot, center: [0, 1.32 * S, 0.42 * S], halfExtents: [L.frameHalfW + 0.14 * S, 0.68 * S, 0.58 * S], layer: 'vehicle' });
    addCollider({ name: 'col_catapult_arm', type: 'box', parentNode: armOffset, center: [0, L.armLen * 0.5, -0.06 * S], halfExtents: [0.28 * S, L.armLen * 0.56, 0.28 * S], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}