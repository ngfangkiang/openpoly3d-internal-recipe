// Asset: siege_battering_ram | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Wheeled medieval siege battering ram with pitched timber penthouse, spoked iron-bound wheels,
// and chain-suspended oak ram log with sculpted bronze ram's head and hanging fire brazier.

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
    affordances: ['driveable_vehicle', 'siege_weapon', 'swinging_ram'],
    sceneTags: ['siege', 'medieval', 'battering_ram', 'vehicle', 'military', 'wood_iron'],
    region: ['europe_medieval'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'royal_crimson', 'nordic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.8, min: 3.4, max: 4.2, step: 0.2 },
        hasRoofArmor: { type: 'boolean', group: 'structure', default: true },
        ramSwing: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Oak Siege', values: { colorway: 'iron_oak', accentColor: '', chassisLength: 3.8, hasRoofArmor: true, ramSwing: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Assault Ram', values: { colorway: 'nordic_ash', accentColor: '', chassisLength: 3.4, hasRoofArmor: false, ramSwing: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Gatebreaker', values: { colorway: 'royal_crimson', accentColor: '', chassisLength: 4.2, hasRoofArmor: true, ramSwing: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Torch Siege', values: { colorway: 'iron_oak', accentColor: '#FF7A1A', chassisLength: 3.8, hasRoofArmor: true, ramSwing: -0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Frame Raider', values: { colorway: 'royal_crimson', accentColor: '#D4A24C', chassisLength: 4.0, hasRoofArmor: false, ramSwing: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_castle_gate', 'siege_trebuchet', 'medieval_war_wagon', 'iron_knight_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'royal_crimson', 'nordic_ash'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.4, 4.2, 3.8);
    const hasRoofArmor = options.hasRoofArmor !== undefined ? Boolean(options.hasRoofArmor) : true;
    const ramSwing = clamp(options.ramSwing, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofArmor, ramSwing, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: { wood: '#8B5E34', woodDark: '#5A3A1E', log: '#6F4A28', iron: '#383F48', bronze: '#C99342', cloth: '#A62C3B', hide: '#6D543D', glow: '#FF8C24' },
        royal_crimson: { wood: '#7D4E2B', woodDark: '#4D2E18', log: '#623B1F', iron: '#333942', bronze: '#D8A648', cloth: '#C93B4B', hide: '#5C4332', glow: '#FF9E2C' },
        nordic_ash: { wood: '#96826B', woodDark: '#5E5144', log: '#736250', iron: '#434C56', bronze: '#B89B62', cloth: '#2F5FA3', hide: '#6B6257', glow: '#FFA940' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const clothHex = resolveHex(accentColor, pal.cloth);

    const len = chassisLength * S;
    const rWheel = 0.46 * S;
    const eaveY = 1.92 * S;
    const roofPitchH = 0.84 * S;
    const ridgeY = eaveY + roofPitchH;
    const ramPivotY = ridgeY - 0.14 * S;
    const ramCenterY = 1.16 * S;

    const L = strictLayout({
        S,
        length: len,
        frameW: 1.64 * S,
        sillX: 0.72 * S,
        sillY: rWheel + 0.16 * S,
        sillH: 0.16 * S,
        sillW: 0.15 * S,
        rWheel,
        tireW: 0.22 * S,
        trackHalfW: 1.04 * S,
        frontAxleZ: len * 0.30,
        rearAxleZ: -len * 0.30,
        postHalfW: 0.72 * S,
        frontPostZ: len * 0.36,
        rearPostZ: -len * 0.36,
        eaveY,
        roofPitchH,
        ridgeY,
        roofW: 2.24 * S,
        roofD: len * 0.94,
        roofThick: 0.08 * S,
        roofSag: 0.06 * S,
        ramPivotY,
        ramCenterY,
        ramLocalY: ramCenterY - ramPivotY,
        ramLen: len * 0.92,
        rLogFront: 0.21 * S,
        rLogRear: 0.17 * S,
        ramFrontZ: len * 0.46,
        ramRearZ: -len * 0.46,
        hasRoofArmor
    });

    const matWood = makeMat('mat_ram_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_ram_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.80, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matLog = makeMat('mat_ram_log', 'wood_natural', { color: pal.log, roughness: 0.74, metalness: 0.03, microKind: 'bark', weathering: 'subtle' });
    const matWheelWood = makeMat('mat_ram_wheel_wood', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_ram_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', aoAxis: 'radial_x' });
    const matIron = makeMat('mat_ram_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matBronze = makeMat('mat_ram_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_ram_cloth', 'cloth_accent', { color: clothHex, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matHide = makeMat('mat_ram_hide', 'secondary_trim', { color: pal.hide, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matEmber = makeMat('mat_ram_ember', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ram_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.bronze, accentColor: '#FFF6E5', transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const gx = rHex(applied.accentColor, p.glow);
        const cx = rHex(applied.accentColor, p.cloth);
        if (matByName.mat_ram_wood) matByName.mat_ram_wood.color.set(p.wood);
        if (matByName.mat_ram_wood_dark) matByName.mat_ram_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ram_log) matByName.mat_ram_log.color.set(p.log);
        if (matByName.mat_ram_wheel_wood) matByName.mat_ram_wheel_wood.color.set(p.woodDark);
        if (matByName.mat_ram_bronze) matByName.mat_ram_bronze.color.set(p.bronze);
        if (matByName.mat_ram_cloth) matByName.mat_ram_cloth.color.set(cx);
        if (matByName.mat_ram_hide) matByName.mat_ram_hide.color.set(p.hide);
        if (matByName.mat_ram_ember) {
            matByName.mat_ram_ember.color.set(gx);
            setDayEmissive(matByName.mat_ram_ember, gx, 0.45);
            setNightEmissive(matByName.mat_ram_ember, gx, 1.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Undercarriage Timber Frame & Crossbeams
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.length, 0.022 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = markNamedPart(makeMesh(`chassis_sill_${tag}`, sillGeo, matWoodDark));
        sill.position.set(sgn * L.sillX, L.sillY, 0);
        chassisPivot.add(sill);

        const deckPlank = makeMesh(`side_catwalk_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.055 * S, L.length * 0.86, 0.012 * S, 2, 2.5)), matWood);
        deckPlank.position.set(sgn * (L.sillX - 0.16 * S), L.sillY + L.sillH * 0.5 + 0.02 * S, 0);
        chassisPivot.add(deckPlank);
    }
    sillGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.12 * S, L.sillH * 0.92, 0.16 * S, 0.02 * S, 2, 2.5));
    const crossZs = [L.length * 0.45, L.frontAxleZ, L.rearAxleZ, -L.length * 0.45];
    for (let i = 0; i < crossZs.length; i++) {
        const cb = makeMesh(`chassis_crossbeam_${i}`, crossGeo, matWoodDark);
        cb.position.set(0, L.sillY - 0.01 * S, crossZs[i]);
        chassisPivot.add(cb);
    }
    crossGeo.dispose();

    // Heavy front iron-shod ramming bumper
    const frontBumper = makeMesh('front_bumper_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.24 * S, 0.20 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matIron);
    frontBumper.position.set(0, L.sillY, L.length * 0.5 + 0.02 * S);
    chassisPivot.add(frontBumper);
    for (const sgn of [-1, 1]) {
        const guard = makeMesh(`front_corner_bracket_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.24 * S, 0.018 * S, 2, 2.4)), matIron);
        guard.position.set(sgn * L.sillX, L.sillY, L.length * 0.48);
        chassisPivot.add(guard);
    }

    // Rear operator push-bar station & wheel chock rack
    const pushBar = makeMesh('rear_push_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.92, 0.08 * S, 0.08 * S, 0.024 * S, 2, 2.5)), matWood);
    pushBar.position.set(0, L.sillY + 0.44 * S, -L.length * 0.5 - 0.22 * S);
    chassisPivot.add(pushBar);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`push_strut_top_${tag}`, [sgn * L.sillX, L.sillY + 0.48 * S, L.rearPostZ], [sgn * L.sillX * 0.88, L.sillY + 0.44 * S, -L.length * 0.5 - 0.22 * S], 0.042 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`push_strut_bot_${tag}`, [sgn * L.sillX, L.sillY, -L.length * 0.46], [sgn * L.sillX * 0.88, L.sillY + 0.44 * S, -L.length * 0.5 - 0.22 * S], 0.036 * S, matIron, { parent: chassisPivot });
    }
    const chockWedge = makeMesh('rear_spare_chock', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.18 * S, 0.018 * S, 2, 2.4, 0.65)), matWood);
    chockWedge.position.set(-0.34 * S, L.sillY + 0.14 * S, -L.length * 0.45);
    chockWedge.rotation.y = 0.22;
    chassisPivot.add(chockWedge);

    // 2. Spoked Wooden & Iron-Bound Siege Wheels (4x with Axles & Yokes)
    const wheelRimGeo = makeLatheProfile([
        [L.rWheel - 0.11 * S, -L.tireW * 0.46],
        [L.rWheel - 0.024 * S, -L.tireW * 0.46],
        [L.rWheel - 0.024 * S, L.tireW * 0.46],
        [L.rWheel - 0.11 * S, L.tireW * 0.46],
        [L.rWheel - 0.11 * S, -L.tireW * 0.46]
    ], 18);
    wheelRimGeo.rotateZ(Math.PI * 0.5);

    const tireBandGeo = makeLatheProfile([
        [L.rWheel - 0.028 * S, -L.tireW * 0.50],
        [L.rWheel, -L.tireW * 0.48],
        [L.rWheel, L.tireW * 0.48],
        [L.rWheel - 0.028 * S, L.tireW * 0.50],
        [L.rWheel - 0.028 * S, -L.tireW * 0.50]
    ], 18);
    tireBandGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.66],
        [0.12 * S, -L.tireW * 0.62],
        [0.145 * S, -L.tireW * 0.28],
        [0.145 * S, L.tireW * 0.28],
        [0.12 * S, L.tireW * 0.62],
        [0, L.tireW * 0.66]
    ], 14);
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, (L.rWheel - 0.06 * S) * 2, 0.075 * S, 0.012 * S, 2, 2.4));
    const boltGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.072 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mountBracket = makeMesh(`axle_bracket_${axleTag}${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.20 * S, 0.018 * S, 2, 2.4)), matIron);
            mountBracket.position.set(sgn * L.sillX, L.rWheel + 0.08 * S, zPos);
            chassisPivot.add(mountBracket);

            const steerHost = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-20, 20] }
                }))
                : chassisPivot;

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, steerHost, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(
                makeMesh(`wheel_rim_${axleTag}${side}`, wheelRimGeo, matWheelWood),
                makeMesh(`wheel_tire_${axleTag}${side}`, tireBandGeo, matWheelIron),
                makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelIron)
            );
            for (let sp = 0; sp < 4; sp++) {
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${sp}`, spokeGeo, matWheelWood);
                spoke.rotation.x = sp * Math.PI * 0.25;
                wPivot.add(spoke);
            }
            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, boltGeo, matBronze);
            cap.position.set(sgn * (L.tireW * 0.64), 0, 0);
            wPivot.add(cap);
        }
    }
    wheelRimGeo.dispose();
    tireBandGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();
    boltGeo.dispose();

    // 3. Protective Timber Penthouse Frame, Side Mantlets & Pitched Roof
    const postH = L.eaveY - L.sillY + 0.06 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.02 * S, 2, 2.5));
    const postZs = [L.frontPostZ, 0, L.rearPostZ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < postZs.length; i++) {
            const p = makeMesh(`frame_post_${tag}_${i}`, postGeo, matWoodDark);
            p.position.set(sgn * L.postHalfW, L.sillY + postH * 0.5 - 0.03 * S, postZs[i]);
            chassisPivot.add(p);
        }
        const eaveBeam = makeMesh(`eave_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.length * 0.88, 0.02 * S, 2, 2.5)), matWoodDark);
        eaveBeam.position.set(sgn * L.postHalfW, L.eaveY - 0.04 * S, 0);
        chassisPivot.add(eaveBeam);

        // Diagonal knee braces for structural integrity
        makeStrutBetween(`knee_brace_f_${tag}`, [sgn * L.postHalfW, L.sillY + 0.45 * S, L.frontPostZ], [sgn * L.postHalfW, L.eaveY - 0.08 * S, L.frontPostZ - 0.42 * S], 0.045 * S, matWood, { parent: chassisPivot });
        makeStrutBetween(`knee_brace_r_${tag}`, [sgn * L.postHalfW, L.sillY + 0.45 * S, L.rearPostZ], [sgn * L.postHalfW, L.eaveY - 0.08 * S, L.rearPostZ + 0.42 * S], 0.045 * S, matWood, { parent: chassisPivot });

        // Side timber mantlet wall panel with heraldic crest decal
        const mantlet = markNamedPart(makeMesh(`side_mantlet_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.88 * S, L.length * 0.72, 0.016 * S, 2, 2.5)), matWood));
        mantlet.position.set(sgn * (L.postHalfW + 0.06 * S), L.sillY + 0.68 * S, 0);
        chassisPivot.add(mantlet);

        mountSurfaceDecal(`crest_decal_${tag}`, mantlet, matCrestDecal, [0.56 * S, 0.56 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto'
        });

        // Iron horizontal binding straps on mantlet
        for (const dy of [-0.28 * S, 0.28 * S]) {
            const strap = makeMesh(`mantlet_strap_${tag}_${dy > 0 ? 't' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.065 * S, L.length * 0.74, 0.008 * S, 1, 2.5)), matIron);
            strap.position.set(sgn * (L.postHalfW + 0.105 * S), L.sillY + 0.68 * S + dy, 0);
            chassisPivot.add(strap);
        }
    }
    postGeo.dispose();

    // Gable end tie beams, king posts, and heavy ridge beam
    for (const [gTag, gz] of [['f', L.frontPostZ], ['r', L.rearPostZ]]) {
        const tieBeam = makeMesh(`gable_tie_${gTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postHalfW * 2 + 0.18 * S, 0.13 * S, 0.13 * S, 0.018 * S, 2, 2.5)), matWoodDark);
        tieBeam.position.set(0, L.eaveY - 0.04 * S, gz);
        const kingH = L.roofPitchH - 0.08 * S;
        const kingPost = makeMesh(`gable_king_${gTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, kingH, 0.13 * S, 0.018 * S, 2, 2.5)), matWoodDark);
        kingPost.position.set(0, L.eaveY + kingH * 0.5, gz);
        chassisPivot.add(tieBeam, kingPost);
    }
    const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, L.roofD * 0.96, 0.022 * S, 2, 2.5)), matWoodDark));
    ridgeBeam.position.set(0, L.ridgeY - 0.07 * S, 0);
    chassisPivot.add(ridgeBeam);

    // Pitched Flared Timber Roof (ridgeAxis: 'z' runs front-to-back)
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
    const roofMesh = markNamedPart(makeMesh('siege_penthouse_roof', roofGeo, matWood));
    roofMesh.position.set(0, L.eaveY, 0);
    chassisPivot.add(roofMesh);
    roofGeo.dispose();

    const ridgeCapY = L.eaveY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, { ridgeAxis: 'z' });
    const ridgeCap = makeMesh('roof_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, L.roofD + 0.06 * S, 0.02 * S, 2, 2.4)), matIron);
    ridgeCap.position.set(0, ridgeCapY + 0.04 * S, 0);
    chassisPivot.add(ridgeCap);

    // Structure Toggle: Heavy Iron Roof Armor Plates, Ridge Spikes & Flank Boss Shields
    if (L.hasRoofArmor) {
        const slopeDx = L.roofW * 0.44;
        const yTop = evalFlaredRoofY(0.12 * S, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, { ridgeAxis: 'z' });
        const yBot = evalFlaredRoofY(L.roofW * 0.46, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, { ridgeAxis: 'z' });
        const slopeAng = Math.atan2(yTop - yBot, L.roofW * 0.46 - 0.12 * S);
        const plateW = Math.hypot(L.roofW * 0.34, yTop - yBot);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.036 * S, L.roofD * 0.86, 0.010 * S, 2, 2.4));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const midX = sgn * L.roofW * 0.26;
            const midY = L.eaveY + evalFlaredRoofY(midX, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, { ridgeAxis: 'z' });
            const plate = makeMesh(`roof_armor_plate_${tag}`, plateGeo, matHide);
            plate.position.set(midX, midY + 0.032 * S, 0);
            plate.rotation.z = -sgn * slopeAng;
            chassisPivot.add(plate);

            const bossShield = makeMesh(`side_iron_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.46 * S, 0.42 * S, 0.016 * S, 2, 2.5)), matIron);
            bossShield.position.set(sgn * (L.postHalfW + 0.13 * S), L.sillY + 0.68 * S, L.frontPostZ * 0.56);
            chassisPivot.add(bossShield);
        }
        plateGeo.dispose();

        const spikeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.022 * S, 0.09 * S], [0, 0.17 * S]], 8);
        const spikeCount = 5;
        for (let i = 0; i < spikeCount; i++) {
            const sz = -L.roofD * 0.38 + (i / (spikeCount - 1)) * (L.roofD * 0.76);
            const sp = makeMesh(`roof_ridge_spike_${i}`, spikeGeo, matIron);
            sp.position.set(0, ridgeCapY + 0.075 * S, sz);
            chassisPivot.add(sp);
        }
        spikeGeo.dispose();
        void slopeDx;
    }

    // 4. Hero Asymmetry: Left Hanging Fire Brazier & Right War Banner
    const brazierX = L.postHalfW + 0.34 * S;
    const brazierY = L.eaveY - 0.28 * S;
    const brazierZ = L.frontPostZ + 0.02 * S;
    makeStrutBetween('brazier_arm', [L.postHalfW, brazierY + 0.18 * S, brazierZ], [brazierX, brazierY + 0.18 * S, brazierZ], 0.026 * S, matIron, { parent: chassisPivot });
    makeStrutBetween('brazier_brace', [L.postHalfW, brazierY - 0.06 * S, brazierZ], [brazierX - 0.08 * S, brazierY + 0.18 * S, brazierZ], 0.020 * S, matIron, { parent: chassisPivot });
    makeStrutBetween('brazier_chain', [brazierX, brazierY + 0.18 * S, brazierZ], [brazierX, brazierY - 0.04 * S, brazierZ], 0.016 * S, matIron, { parent: chassisPivot });

    const bowlGeo = makeLatheProfile([[0, -0.11 * S], [0.09 * S, -0.09 * S], [0.14 * S, 0.02 * S], [0.12 * S, 0.03 * S], [0.07 * S, -0.06 * S], [0, -0.07 * S]], 12);
    const brazierBowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
    brazierBowl.position.set(brazierX, brazierY - 0.08 * S, brazierZ);
    const emberCore = makeMesh('brazier_embers', makeRoundedBox(0.15 * S, 0.10 * S, 0.15 * S, 0.042 * S, 2, 2.6), matEmber, false);
    emberCore.position.set(brazierX, brazierY - 0.07 * S, brazierZ);
    chassisPivot.add(brazierBowl, emberCore);
    bowlGeo.dispose();

    // Right rear angled war banner
    const bannerBaseX = -(L.postHalfW + 0.08 * S);
    const bannerBaseZ = L.rearPostZ - 0.06 * S;
    const bannerGroup = markNamedPart(mountPivotAtLocal('banner_mount_group', chassisPivot, [bannerBaseX, L.eaveY - 0.34 * S, bannerBaseZ]));
    const bannerTilt = makeOffsetGroup(bannerGroup, 'banner_tilt_offset', { rot: [-0.14, 0, 0.14] });
    const staffGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 1.38 * S], [0, 1.48 * S]], 10);
    const staff = makeMesh('war_banner_staff', staffGeo, matWoodDark);
    const crossbar = makeMesh('war_banner_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.04 * S, 0.04 * S, 0.012 * S, 1, 2.4)), matBronze);
    crossbar.position.set(0, 1.24 * S, 0);
    const clothGeo = makeSubdividedSheet(0.44 * S, 0.78 * S, 0.016 * S, { segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.76, curveZ: -0.09 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false });
    const pennant = makeMesh('war_banner_pennant', clothGeo, matCloth);
    pennant.position.set(0, 1.22 * S, 0);
    pennant.receiveShadow = false;
    bannerTilt.add(staff, crossbar, pennant);
    staffGeo.dispose();
    clothGeo.dispose();

    // 5. Swinging Battering Ram Pivot, Oak Log, Bronze Ram's Head & Iron Chains
    const ramPivot = markNamedPart(mountPivotAtLocal('ram_pivot', chassisPivot, [0, L.ramPivotY, 0], {
        role: 'pendulum_ram', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const ramOffset = makeOffsetGroup(ramPivot, 'ram_offset', { rot: [-ramSwing * 0.36, 0, 0] });

    // Massive oak battering log (oriented along +Z)
    const logGeo = makeLatheProfile([
        [0, L.ramRearZ],
        [L.rLogRear, L.ramRearZ + 0.03 * S],
        [L.rLogRear * 1.04, 0],
        [L.rLogFront, L.ramFrontZ - 0.16 * S],
        [L.rLogFront * 0.94, L.ramFrontZ],
        [0, L.ramFrontZ + 0.02 * S]
    ], 16);
    logGeo.rotateX(Math.PI * 0.5);
    const ramLog = markNamedPart(makeMesh('battering_ram_log', logGeo, matLog));
    ramLog.position.set(0, L.ramLocalY, 0);
    ramOffset.add(ramLog);
    logGeo.dispose();

    // Forged iron reinforcement bands along log
    const bandZs = [L.ramRearZ * 0.65, -0.45 * S, 0.45 * S, L.ramFrontZ * 0.72];
    const bandGeo = makeLatheProfile([
        [L.rLogFront * 0.92, -0.055 * S],
        [L.rLogFront * 1.09, -0.05 * S],
        [L.rLogFront * 1.09, 0.05 * S],
        [L.rLogFront * 0.92, 0.055 * S],
        [L.rLogFront * 0.92, -0.055 * S]
    ], 16);
    bandGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < bandZs.length; i++) {
        const band = makeMesh(`ram_iron_band_${i}`, bandGeo, matIron);
        band.position.set(0, L.ramLocalY, bandZs[i]);
        ramOffset.add(band);
    }
    bandGeo.dispose();

    // Sculpted Cast-Bronze Ram's Head Impact Cap (+Z front)
    const headBaseZ = L.ramFrontZ - 0.04 * S;
    const collarGeo = makeLatheProfile([
        [0, -0.08 * S],
        [L.rLogFront * 1.18, -0.06 * S],
        [L.rLogFront * 1.24, 0.08 * S],
        [L.rLogFront * 1.08, 0.14 * S],
        [0, 0.14 * S]
    ], 16);
    collarGeo.rotateX(Math.PI * 0.5);
    const headCollar = makeMesh('ram_head_collar', collarGeo, matBronze);
    headCollar.position.set(0, L.ramLocalY, headBaseZ);
    collarGeo.dispose();

    const snout = markNamedPart(makeMesh('ram_head_snout', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.36 * S, 0.44 * S, 0.06 * S, 3, 2.4, 0.84)), matBronze));
    snout.position.set(0, L.ramLocalY - 0.01 * S, headBaseZ + 0.22 * S);
    const browPlate = makeMesh('ram_head_brow', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.28 * S, 0.03 * S, 2, 2.4)), matIron);
    browPlate.position.set(0, L.ramLocalY + 0.14 * S, headBaseZ + 0.18 * S);
    browPlate.rotation.x = 0.22;
    ramOffset.add(headCollar, snout, browPlate);

    // Swept curled bronze ram horns + glowing ember eyes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * 0.14 * S, L.ramLocalY + 0.14 * S, headBaseZ + 0.14 * S],
            [sgn * 0.29 * S, L.ramLocalY + 0.20 * S, headBaseZ + 0.02 * S],
            [sgn * 0.34 * S, L.ramLocalY + 0.06 * S, headBaseZ - 0.14 * S],
            [sgn * 0.30 * S, L.ramLocalY - 0.12 * S, headBaseZ - 0.08 * S],
            [sgn * 0.25 * S, L.ramLocalY - 0.09 * S, headBaseZ + 0.08 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.068 * S, 0.056 * S, 0.044 * S, 0.032 * S, 0.016 * S], 14, 8);
        ramOffset.add(makeMesh(`ram_horn_${tag}`, hornGeo, matBronze));
        hornGeo.dispose();

        const eye = makeMesh(`ram_eye_${tag}`, makeRoundedBox(0.05 * S, 0.04 * S, 0.05 * S, 0.014 * S, 1, 2.6), matEmber, false);
        eye.position.set(sgn * 0.16 * S, L.ramLocalY + 0.04 * S, headBaseZ + 0.32 * S);
        ramOffset.add(eye);
    }

    // Rear iron pull-handle on aft end of log
    const rearRing = makeMesh('ram_rear_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.06 * S, 0.06 * S, 0.02 * S, 2, 2.4)), matIron);
    rearRing.position.set(0, L.ramLocalY, L.ramRearZ - 0.02 * S);
    ramOffset.add(rearRing);

    // Forged Iron Suspension Chains connecting ridge beam shackles to log bands
    const shackleGeo = new THREE.TorusGeometry(0.055 * S, 0.018 * S, 6, 12);
    for (const [cTag, cz] of [['f', 0.45 * S], ['r', -0.45 * S]]) {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const topPt = [sgn * 0.07 * S, 0.02 * S, cz];
            const botPt = [sgn * (L.rLogFront * 0.96), L.ramLocalY + L.rLogFront * 0.72, cz];
            makeStrutBetween(`ram_chain_${cTag}${sideTag}`, topPt, botPt, 0.024 * S, matIron, { parent: ramOffset, radialSeg: 8 });

            const shackleTop = makeMesh(`chain_shackle_top_${cTag}${sideTag}`, shackleGeo, matIron);
            shackleTop.position.set(topPt[0], topPt[1] - 0.03 * S, cz);
            shackleTop.rotation.y = Math.PI * 0.5;
            const shackleBot = makeMesh(`chain_shackle_bot_${cTag}${sideTag}`, shackleGeo, matIron);
            shackleBot.position.set(botPt[0], botPt[1], cz);
            ramOffset.add(shackleTop, shackleBot);
        }
    }
    shackleGeo.dispose();

    // Subtle organic wood variation on spare chock
    void rand;

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.sillY + 0.06 * S, -L.length * 0.5 - 0.42 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('ram_impact', ramOffset, [0, L.ramLocalY, headBaseZ + 0.44 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('roof_mount', chassisPivot, [0, ridgeCapY + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_ram_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(ramOffset, { name: 'col_ram_beam', type: 'box', parentNode: ramOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}