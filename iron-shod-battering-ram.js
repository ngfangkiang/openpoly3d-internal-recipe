// Asset: iron_shod_battering_ram | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Wheeled medieval siege battering ram with iron-shod horned oak beam, suspended swing rig & armored penthouse roof.

export const meta = {
    id: 'iron_shod_battering_ram',
    name: 'Iron-Shod Battering Ram',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_ram', 'swinging_mechanism'],
    sceneTags: ['siege', 'medieval', 'battering_ram', 'military', 'wheeled', 'iron_shod', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'charred_siege', 'ironclad_legion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.8, min: 3.4, max: 4.3, step: 0.15 },
        roofArmor: { type: 'select', group: 'structure', default: 'ironclad_penthouse', options: ['ironclad_penthouse', 'timber_penthouse', 'open_gantry'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironclad Siege Ram', values: { colorway: 'royal_oak', accentColor: '', chassisLength: 3.8, roofArmor: 'ironclad_penthouse', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Gantry Ram', values: { colorway: 'charred_siege', accentColor: '', chassisLength: 3.4, roofArmor: 'open_gantry', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Legion Ram', values: { colorway: 'ironclad_legion', accentColor: '', chassisLength: 4.3, roofArmor: 'ironclad_penthouse', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Assault Ram', values: { colorway: 'charred_siege', accentColor: '#FF9E2C', chassisLength: 3.8, roofArmor: 'timber_penthouse', openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cocked Open Gantry', values: { colorway: 'royal_oak', accentColor: '#C93B4B', chassisLength: 4.0, roofArmor: 'open_gantry', openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_siege_tower', 'iron_bound_catapult', 'castle_portcullis_gate', 'wooden_mantlet_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFlaredRoof, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'charred_siege', 'ironclad_legion'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.4, 4.3, 3.8);
    const roofArmor = pick(options.roofArmor, ['ironclad_penthouse', 'timber_penthouse', 'open_gantry'], 'ironclad_penthouse');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, roofArmor, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { oak: '#8E5E36', darkTimber: '#5A3A22', iron: '#3A414A', brightIron: '#9CA7B4', brass: '#D4A24C', banner: '#B8333F', hide: '#6D4C33', ember: '#FF9E2C' },
        charred_siege: { oak: '#5A4332', darkTimber: '#36271D', iron: '#2C3138', brightIron: '#7F8A96', brass: '#C48F3E', banner: '#9C3B28', hide: '#4A3628', ember: '#FF7B24' },
        ironclad_legion: { oak: '#7B573A', darkTimber: '#463224', iron: '#343D48', brightIron: '#B8C4D0', brass: '#D9AE54', banner: '#2F5FA8', hide: '#524034', ember: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const emberHex = resolveHex(accentColor, pal.ember);
    const bannerHex = resolveHex(accentColor, pal.banner);

    const lenS = chassisLength * S;
    const L = strictLayout({
        S,
        length: lenS,
        rWheel: 0.46 * S,
        tireW: 0.22 * S,
        trackHalfW: 1.02 * S,
        frontAxleZ: lenS * 0.30,
        rearAxleZ: -lenS * 0.30,
        sillX: 0.74 * S,
        sillY: 0.56 * S,
        sillW: 0.16 * S,
        sillH: 0.16 * S,
        eaveY: 1.66 * S,
        eaveX: 0.86 * S,
        ridgeY: 2.46 * S,
        roofHalfW: 1.22 * S,
        roofLen: lenS + 0.36 * S,
        ramPivotY: 2.28 * S,
        ramDrop: 1.16 * S,
        rRam: 0.23 * S,
        ramFrontZ: lenS * 0.50 + 0.78 * S,
        ramRearZ: -(lenS * 0.50 + 0.32 * S),
        chainZ: lenS * 0.22
    });

    const matOak = makeMat('mat_ram_oak', 'wood_natural', { color: pal.oak, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matDarkTimber = makeMat('mat_ram_timber_dark', 'secondary_trim', { color: pal.darkTimber, roughness: 0.82, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_ram_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle' });
    const matBrightIron = makeMat('mat_ram_iron_bright', 'metal_hardware', { color: pal.brightIron, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal' });
    const matBrass = makeMat('mat_ram_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matHide = makeMat('mat_ram_hide', 'cloth_accent', { color: pal.hide, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matBanner = makeMat('mat_ram_banner', 'cloth_accent', { color: bannerHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matWheelWood = makeMat('mat_ram_wheel_wood', 'wood_natural', { color: pal.oak, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_ram_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matEmber = makeMat('mat_ram_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.26,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_ram_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.darkTimber, primaryColor: bannerHex, accentColor: pal.brass
        });
        ctx.strokeStyle = pal.iron;
        ctx.lineWidth = Math.round(w * 0.035);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const ex = rHex(applied.accentColor, p.ember);
        const bx = rHex(applied.accentColor, p.banner);
        if (matByName.mat_ram_oak) matByName.mat_ram_oak.color.set(p.oak);
        if (matByName.mat_ram_wheel_wood) matByName.mat_ram_wheel_wood.color.set(p.oak);
        if (matByName.mat_ram_timber_dark) matByName.mat_ram_timber_dark.color.set(p.darkTimber);
        if (matByName.mat_ram_iron) matByName.mat_ram_iron.color.set(p.iron);
        if (matByName.mat_ram_wheel_iron) matByName.mat_ram_wheel_iron.color.set(p.iron);
        if (matByName.mat_ram_iron_bright) matByName.mat_ram_iron_bright.color.set(p.brightIron);
        if (matByName.mat_ram_brass) matByName.mat_ram_brass.color.set(p.brass);
        if (matByName.mat_ram_hide) matByName.mat_ram_hide.color.set(p.hide);
        if (matByName.mat_ram_banner) matByName.mat_ram_banner.color.set(bx);
        if (matByName.mat_ram_ember) {
            matByName.mat_ram_ember.color.set(ex);
            setDayEmissive(matByName.mat_ram_ember, ex, 0.26);
            setNightEmissive(matByName.mat_ram_ember, ex, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Primary Timber Chassis Frame (Sills, Crossbeams, Axle Bolsters, Footboards, Push Handles)
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.length, 0.018 * S, 2, 2.4));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW + 0.03 * S, L.sillH + 0.025 * S, 0.14 * S, 0.012 * S, 2, 2.4));
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.24 * S, 0.016 * S, 2, 2.4));
    const footboardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, L.length * 0.72, 0.012 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = makeMesh(`chassis_sill_${tag}`, sillGeo, matDarkTimber);
        sill.position.set(sgn * L.sillX, L.sillY, 0);
        chassisPivot.add(sill);

        const board = makeMesh(`crew_footboard_${tag}`, footboardGeo, matOak);
        board.position.set(sgn * (L.sillX - 0.16 * S), L.sillY + 0.025 * S, -0.06 * S);
        chassisPivot.add(board);

        for (const [bIdx, bZ] of [-L.length * 0.44, 0, L.length * 0.44].entries()) {
            const brk = makeMesh(`sill_iron_band_${tag}_${bIdx}`, bracketGeo, matIron);
            brk.position.set(sgn * L.sillX, L.sillY, bZ);
            chassisPivot.add(brk);
        }

        for (const [aTag, aZ] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
            const bol = makeMesh(`axle_bolster_${aTag}${tag}`, bolsterGeo, matDarkTimber);
            bol.position.set(sgn * L.sillX, L.rWheel + 0.04 * S, aZ);
            chassisPivot.add(bol);
        }

        const handlePts = [
            [sgn * L.sillX, L.sillY, -L.length * 0.46],
            [sgn * (L.sillX + 0.04 * S), L.sillY + 0.16 * S, -L.length * 0.56],
            [sgn * (L.sillX + 0.06 * S), L.sillY + 0.34 * S, -L.length * 0.64]
        ];
        chassisPivot.add(makeMesh(`rear_push_handle_${tag}`, makeTaperedTube(handlePts, [0.042 * S, 0.036 * S, 0.032 * S], lodSeg(10, 6), lodSeg(8, 6)), matOak));
    }
    sillGeo.dispose();
    bracketGeo.dispose();
    bolsterGeo.dispose();
    footboardGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillX * 2 + 0.06 * S, 0.13 * S, 0.16 * S, 0.015 * S, 2, 2.4));
    for (const [cIdx, cZ] of [-L.length * 0.44, L.rearAxleZ, L.frontAxleZ, L.length * 0.44].entries()) {
        const cb = makeMesh(`chassis_crossbeam_${cIdx}`, crossBeamGeo, matOak);
        cb.position.set(0, L.sillY - 0.02 * S, cZ);
        chassisPivot.add(cb);
    }
    crossBeamGeo.dispose();

    // 2. Heavy Forged Iron-Rimmed Siege Wheels (Radial-X AO Iron Law)
    const wheelSeg = lodSeg(18, 12);
    const tireOuterR = L.rWheel;
    const tireInnerR = L.rWheel - 0.045 * S;
    const felloeInnerR = L.rWheel - 0.115 * S;
    const halfTW = L.tireW * 0.5;
    const tireGeo = makeLatheProfile([
        [tireInnerR, -halfTW], [tireOuterR, -halfTW + 0.01 * S],
        [tireOuterR, halfTW - 0.01 * S], [tireInnerR, halfTW],
        [tireInnerR, -halfTW]
    ], wheelSeg, null, 35);
    tireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [felloeInnerR, -halfTW * 0.92], [tireInnerR + 0.012 * S, -halfTW * 0.92],
        [tireInnerR + 0.012 * S, halfTW * 0.92], [felloeInnerR, halfTW * 0.92],
        [felloeInnerR, -halfTW * 0.92]
    ], wheelSeg, null, 35);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const rHub = 0.13 * S;
    const hubGeo = makeLatheProfile([
        [0, -halfTW * 1.32], [rHub * 0.72, -halfTW * 1.32],
        [rHub, -halfTW * 0.95], [rHub, halfTW * 0.95],
        [rHub * 0.72, halfTW * 1.32], [0, halfTW * 1.32]
    ], lodSeg(12, 8), null, 35);
    hubGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -halfTW * 1.48], [rHub * 0.44, -halfTW * 1.48],
        [rHub * 0.52, -halfTW * 1.24], [0, -halfTW * 1.24]
    ], lodSeg(10, 6));
    hubCapGeo.rotateZ(Math.PI * 0.5);

    const spokeLen = felloeInnerR - rHub * 0.7 + 0.04 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW * 0.44, spokeLen, 0.068 * S, 0.012 * S, 1, 2.4));
    const cleatGeo = makeRoundedBox(L.tireW + 0.018 * S, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.4);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.062 * S, matIron, { parent: chassisPivot, embed: 0.04 * S });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] } })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }));
            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, tireGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelIron));
            const cap = makeMesh(`wheel_hubcap_${axleTag}${side}`, hubCapGeo, matBrass);
            if (sgn > 0) cap.rotation.y = Math.PI;
            wPivot.add(cap);

            for (let k = 0; k < 8; k++) {
                const ang = (k / 8) * Math.PI * 2;
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                const rMid = (rHub * 0.72 + felloeInnerR) * 0.5;
                sp.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
                sp.rotation.x = ang;
                wPivot.add(sp);
                if (k % 2 === 0) {
                    const cl = makeMesh(`wheel_cleat_${axleTag}${side}_${k}`, cleatGeo, matWheelIron);
                    cl.position.set(0, Math.cos(ang) * (tireOuterR + 0.004 * S), Math.sin(ang) * (tireOuterR + 0.004 * S));
                    cl.rotation.x = ang;
                    wPivot.add(cl);
                }
            }
        }
    }
    tireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();
    cleatGeo.dispose();

    // 3. Timber A-Frame Gantry & King-Post Truss
    const postZList = [-L.length * 0.42, 0, L.length * 0.42];
    const postH = L.eaveY - L.sillY + 0.08 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.016 * S, 2, 2.4));
    const purlinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.length + 0.16 * S, 0.016 * S, 2, 2.4));
    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eaveX * 2 + 0.12 * S, 0.13 * S, 0.13 * S, 0.015 * S, 2, 2.4));
    const ironTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.16 * S, 0.010 * S, 1, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const purlin = makeMesh(`gantry_purlin_${tag}`, purlinGeo, matDarkTimber);
        purlin.position.set(sgn * L.eaveX, L.eaveY, 0);
        chassisPivot.add(purlin);

        for (const [pIdx, pZ] of postZList.entries()) {
            const post = makeMesh(`gantry_post_${tag}_${pIdx}`, postGeo, matOak);
            post.position.set(sgn * ((L.sillX + L.eaveX) * 0.5), L.sillY + postH * 0.5 - 0.04 * S, pZ);
            post.rotation.z = -sgn * 0.10;
            chassisPivot.add(post);

            makeStrutBetween(`gantry_rafter_${tag}_${pIdx}`, [sgn * L.eaveX, L.eaveY, pZ], [0, L.ridgeY, pZ], 0.068 * S, matDarkTimber, { parent: chassisPivot, embed: 0.03 * S });
        }

        makeStrutBetween(`gantry_brace_f_${tag}`, [sgn * L.sillX, L.sillY + 0.04 * S, L.length * 0.40], [sgn * L.eaveX, L.eaveY - 0.04 * S, 0.06 * S], 0.052 * S, matOak, { parent: chassisPivot, embed: 0.025 * S });
        makeStrutBetween(`gantry_brace_r_${tag}`, [sgn * L.sillX, L.sillY + 0.04 * S, -L.length * 0.40], [sgn * L.eaveX, L.eaveY - 0.04 * S, -0.06 * S], 0.052 * S, matOak, { parent: chassisPivot, embed: 0.025 * S });
    }

    for (const [tIdx, tZ] of postZList.entries()) {
        if (tIdx !== 1) {
            const tie = makeMesh(`gantry_tie_beam_${tIdx}`, tieBeamGeo, matOak);
            tie.position.set(0, L.eaveY + 0.02 * S, tZ);
            chassisPivot.add(tie);
        }
        const apexClamp = makeMesh(`ridge_iron_clamp_${tIdx}`, ironTieGeo, matIron);
        apexClamp.position.set(0, L.ridgeY - 0.02 * S, tZ);
        chassisPivot.add(apexClamp);
    }

    const ridgeBeam = makeMesh('gantry_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, L.length + 0.28 * S, 0.020 * S, 2, 2.4)), matDarkTimber);
    ridgeBeam.position.set(0, L.ridgeY, 0);
    chassisPivot.add(ridgeBeam);
    postGeo.dispose();
    purlinGeo.dispose();
    tieBeamGeo.dispose();
    ironTieGeo.dispose();

    // 4. Protective Penthouse Roof & Ironclad Pavise Shields (Structure Knob)
    if (roofArmor !== 'open_gantry') {
        const roofPitchH = L.ridgeY - L.eaveY + 0.10 * S;
        const roofGeo = makeFlaredRoof(L.roofHalfW * 2, roofPitchH, L.roofLen, 0.11 * S, 0.03 * S, { ridgeAxis: 'z' });
        const roofMesh = markNamedPart(makeMesh('penthouse_roof_deck', roofGeo, matOak));
        roofMesh.position.set(0, L.eaveY - 0.06 * S, 0);
        chassisPivot.add(roofMesh);
        roofGeo.dispose();

        const ridgeCap = makeMesh('roof_iron_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.09 * S, L.roofLen + 0.06 * S, 0.018 * S, 2, 2.4)), matIron);
        ridgeCap.position.set(0, L.ridgeY + 0.11 * S, 0);
        chassisPivot.add(ridgeCap);

        const slopeDx = L.roofHalfW;
        const slopeDy = roofPitchH;
        const slopeLen = Math.hypot(slopeDx, slopeDy) * 0.96;
        const slopeAng = Math.atan2(slopeDy, slopeDx);
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen, 0.036 * S, 0.12 * S, 0.008 * S, 1, 2.4));
        const hideGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen * 0.84, 0.028 * S, L.roofLen * 0.34, 0.010 * S, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const midX = sgn * slopeDx * 0.50;
            const midY = L.eaveY + slopeDy * 0.50 + 0.05 * S;
            for (const [sIdx, sZ] of [-L.roofLen * 0.38, 0, L.roofLen * 0.38].entries()) {
                const strap = makeMesh(`roof_iron_strap_${tag}_${sIdx}`, strapGeo, matIron);
                strap.position.set(midX, midY, sZ);
                strap.rotation.z = -sgn * slopeAng;
                chassisPivot.add(strap);
            }
            const hideDrape = makeMesh(`roof_wet_hide_${tag}`, hideGeo, matHide);
            hideDrape.position.set(midX + sgn * 0.015 * S, midY + 0.022 * S, sgn > 0 ? 0.18 * S : -0.18 * S);
            hideDrape.rotation.z = -sgn * slopeAng;
            chassisPivot.add(hideDrape);
        }
        strapGeo.dispose();
        hideGeo.dispose();

        const gablePts = [[-L.eaveX * 0.86, 0], [L.eaveX * 0.86, 0], [0, roofPitchH * 0.86]];
        const gableGeo = makeBeveledExtrude(gablePts, 0.09 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.02 * S });
        const frontGable = makeMesh('roof_gable_front', gableGeo, matDarkTimber);
        frontGable.position.set(0, L.eaveY + 0.04 * S, L.length * 0.45);
        const rearGable = makeMesh('roof_gable_rear', gableGeo, matDarkTimber);
        rearGable.position.set(0, L.eaveY + 0.04 * S, -L.length * 0.45);
        chassisPivot.add(frontGable, rearGable);
        gableGeo.dispose();

        mountSurfaceDecal('front_gable_heraldry', frontGable, crestDecalMat, [0.46 * S, 0.42 * S], {
            face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.08 * S], conformToSurface: 'auto', parent: chassisPivot
        });

        if (roofArmor === 'ironclad_penthouse') {
            const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.64 * S, 0.56 * S, 0.014 * S, 2, 2.4));
            const shieldRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.065 * S, 0.58 * S, 0.008 * S, 1, 2.4));
            const bossGeo = new THREE.SphereGeometry(0.075 * S, 10, 8);
            bossGeo.scale(0.45, 1, 1);
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                for (const [kIdx, kZ] of [-L.length * 0.24, 0, L.length * 0.24].entries()) {
                    const sh = makeMesh(`side_pavise_${tag}_${kIdx}`, shieldGeo, matIron);
                    sh.position.set(sgn * (L.eaveX + 0.06 * S), L.eaveY - 0.34 * S, kZ);
                    sh.rotation.z = sgn * 0.08;
                    const rim = makeMesh(`side_pavise_rim_${tag}_${kIdx}`, shieldRimGeo, matBrass);
                    rim.position.set(sgn * (L.eaveX + 0.06 * S), L.eaveY - 0.06 * S, kZ);
                    const boss = makeMesh(`side_pavise_boss_${tag}_${kIdx}`, bossGeo, matBrightIron);
                    boss.position.set(sgn * (L.eaveX + 0.095 * S), L.eaveY - 0.34 * S, kZ);
                    chassisPivot.add(sh, rim, boss);
                }
            }
            shieldGeo.dispose();
            shieldRimGeo.dispose();
            bossGeo.dispose();
        }
    }

    // 5. Hero Asymmetry: Front-Right Hanging Siege Brazier Lantern + Rear-Left War Banner + Wheel Chock
    const lanternX = -(L.eaveX + 0.14 * S);
    const lanternZ = L.length * 0.46;
    const lanternArmY = L.eaveY - 0.10 * S;
    makeStrutBetween('lantern_crane_arm', [-L.eaveX + 0.04 * S, lanternArmY, lanternZ], [lanternX, lanternArmY, lanternZ], 0.022 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('lantern_chain_link', [lanternX, lanternArmY, lanternZ], [lanternX, lanternArmY - 0.24 * S, lanternZ], 0.014 * S, matIron, { parent: chassisPivot, embed: 0.02 * S });
    const lanternTopY = lanternArmY - 0.24 * S;
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.09 * S], [0, 0.12 * S]], 8);
    const lanternCap = makeMesh('siege_lantern_cap', lanternCapGeo, matIron);
    lanternCap.position.set(lanternX, lanternTopY - 0.08 * S, lanternZ);
    const lanternBase = makeMesh('siege_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.012 * S, 1, 2.4), matIron);
    lanternBase.position.set(lanternX, lanternTopY - 0.32 * S, lanternZ);
    const lanternCore = makeMesh('siege_lantern_ember', makeLatheProfile([[0, 0], [0.058 * S, 0.04 * S], [0.042 * S, 0.15 * S], [0, 0.19 * S]], 10), matEmber, false);
    lanternCore.position.set(lanternX, lanternTopY - 0.30 * S, lanternZ);
    chassisPivot.add(lanternCap, lanternBase, lanternCore);
    lanternCapGeo.dispose();
    for (const [bx, bz] of [[-0.07, -0.07], [0.07, -0.07], [-0.07, 0.07], [0.07, 0.07]]) {
        makeStrutBetween(`lantern_bar_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`,
            [lanternX + bx * S, lanternTopY - 0.31 * S, lanternZ + bz * S],
            [lanternX + bx * S, lanternTopY - 0.08 * S, lanternZ + bz * S],
            0.010 * S, matBrightIron, { parent: chassisPivot, embed: 0.01 * S });
    }

    const poleBase = [L.sillX + 0.04 * S, L.sillY + 0.04 * S, -L.length * 0.44];
    const poleTop = [L.sillX + 0.24 * S, L.ridgeY + 0.56 * S, -L.length * 0.54];
    makeStrutBetween('war_banner_pole', poleBase, poleTop, [0.028 * S, 0.020 * S], matDarkTimber, { parent: chassisPivot, embed: 0.04 * S });
    const finial = makeMesh('war_banner_finial', makeLatheProfile([[0, 0], [0.045 * S, 0.04 * S], [0.018 * S, 0.16 * S], [0, 0.20 * S]], 8), matBrass);
    finial.position.set(poleTop[0], poleTop[1] - 0.02 * S, poleTop[2]);
    const pennantGeo = makeSubdividedSheet(0.36 * S, 0.78 * S, 0.012 * S, {
        segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.28, curveZ: -0.08 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const pennant = makeMesh('war_banner_pennant', pennantGeo, matBanner);
    pennant.position.set(poleTop[0] + 0.02 * S, poleTop[1] - 0.10 * S, poleTop[2]);
    pennant.rotation.y = Math.PI * 0.42;
    pennant.receiveShadow = false;
    chassisPivot.add(finial, pennant);
    pennantGeo.dispose();

    const chock = makeMesh('spare_wheel_chock', makeBeveledExtrude([[0, 0], [0.24 * S, 0], [0.04 * S, 0.15 * S]], 0.16 * S, 0.010 * S, { axis: 'x' }), matOak);
    chock.position.set(L.sillX - 0.18 * S, L.sillY + 0.045 * S, -L.length * 0.34);
    chassisPivot.add(chock);

    // 6. Articulated Suspended Iron-Shod Battering Ram Beam (Zeroed Rest Pose + Offset Sink)
    const ramSwingPivot = markNamedPart(mountPivotAtLocal('ram_swing_pivot', chassisPivot, [0, L.ramPivotY, 0], {
        role: 'siege_ram_swing', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-26, 22] }
    }));
    const ramOffset = makeOffsetGroup(ramSwingPivot, 'ram_offset', { rot: [openAmount * 0.38, 0, 0] });

    const ramTotalLen = L.ramFrontZ - L.ramRearZ;
    const logSeg = lodSeg(14, 10);
    const logBodyFront = L.ramFrontZ - 0.62 * S;
    const logGeo = makeLatheProfile([
        [0, L.ramRearZ], [L.rRam * 0.86, L.ramRearZ],
        [L.rRam * 0.94, L.ramRearZ + 0.28 * S],
        [L.rRam * 0.98, 0],
        [L.rRam * 1.06, logBodyFront],
        [0, logBodyFront]
    ], logSeg, null, 40);
    logGeo.rotateX(Math.PI * 0.5);
    const ramLog = markNamedPart(makeMesh('battering_ram_log', logGeo, matOak));
    ramLog.position.set(0, -L.ramDrop, 0);
    ramOffset.add(ramLog);
    logGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rRam * 1.08, -0.055 * S],
        [L.rRam * 1.12, -0.04 * S], [L.rRam * 1.12, 0.04 * S],
        [L.rRam * 1.08, 0.055 * S], [0, 0.055 * S]
    ], logSeg);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bIdx, bZ] of [L.ramRearZ + 0.14 * S, -L.chainZ, 0, L.chainZ, logBodyFront - 0.14 * S].entries()) {
        const band = makeMesh(`ram_iron_band_${bIdx}`, bandGeo, matIron);
        band.position.set(0, -L.ramDrop, bZ);
        ramOffset.add(band);
    }
    bandGeo.dispose();

    // Suspension Chains & Top Iron Yokes
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.16 * S, 0.012 * S, 1, 2.4));
    const linkGeo = new THREE.TorusGeometry(0.052 * S, 0.016 * S, 6, 10);
    for (const [cTag, cZ] of [['f', L.chainZ], ['r', -L.chainZ]]) {
        const yoke = makeMesh(`ram_suspend_yoke_${cTag}`, yokeGeo, matIron);
        yoke.position.set(0, 0.02 * S, cZ);
        ramOffset.add(yoke);
        for (const sgn of [-1, 1]) {
            const xOff = sgn * 0.06 * S;
            makeStrutBetween(`ram_chain_core_${cTag}_${sgn > 0 ? 'l' : 'r'}`, [xOff, 0, cZ], [xOff, -L.ramDrop + L.rRam * 0.88, cZ], 0.020 * S, matIron, { parent: ramOffset, embed: 0.03 * S });
            for (let li = 0; li < 5; li++) {
                const ly = -0.16 * S - li * ((L.ramDrop - L.rRam - 0.16 * S) / 4.5);
                const lnk = makeMesh(`ram_chain_link_${cTag}_${sgn > 0 ? 'l' : 'r'}_${li}`, linkGeo, matBrightIron);
                lnk.position.set(xOff, ly, cZ);
                lnk.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
                ramOffset.add(lnk);
            }
        }
    }
    yokeGeo.dispose();
    linkGeo.dispose();

    // Sculpted Iron-Shod Ram's Head / Armored Siege Prow
    const headBaseZ = logBodyFront - 0.10 * S;
    const headTipZ = L.ramFrontZ;
    const prowGeo = makeLatheProfile([
        [0, headBaseZ], [L.rRam * 1.18, headBaseZ],
        [L.rRam * 1.24, headBaseZ + 0.18 * S],
        [L.rRam * 1.16, headBaseZ + 0.44 * S],
        [L.rRam * 0.92, headTipZ - 0.10 * S],
        [L.rRam * 0.78, headTipZ],
        [0, headTipZ]
    ], lodSeg(12, 8), [0.94, 1.06, 1.0], 30);
    prowGeo.rotateX(Math.PI * 0.5);
    const ramHead = markNamedPart(makeMesh('iron_ram_head_sheath', prowGeo, matIron));
    ramHead.position.set(0, -L.ramDrop, 0);
    ramOffset.add(ramHead);
    prowGeo.dispose();

    const strikeBoss = makeMesh('iron_ram_striking_boss', bakeConvexEdgeHighlight(makeRoundedBox(L.rRam * 1.38, L.rRam * 1.52, 0.16 * S, 0.028 * S, 2, 2.3)), matBrightIron);
    strikeBoss.position.set(0, -L.ramDrop, headTipZ - 0.02 * S);
    const browCrest = makeMesh('iron_ram_brow_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.58 * S, 0.018 * S, 2, 2.4)), matBrightIron);
    browCrest.position.set(0, -L.ramDrop + L.rRam * 1.14, headBaseZ + 0.34 * S);
    const collarBrass = makeMesh('iron_ram_neck_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.rRam * 2.38, L.rRam * 2.38, 0.08 * S, 0.024 * S, 2, 2.4)), matBrass);
    collarBrass.position.set(0, -L.ramDrop, headBaseZ + 0.04 * S);
    ramOffset.add(strikeBoss, browCrest, collarBrass);

    const eyeStudGeo = new THREE.SphereGeometry(0.036 * S, 8, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * L.rRam * 0.72, -L.ramDrop + L.rRam * 0.85, headBaseZ + 0.36 * S],
            [sgn * L.rRam * 1.52, -L.ramDrop + L.rRam * 1.24, headBaseZ + 0.18 * S],
            [sgn * L.rRam * 1.72, -L.ramDrop + L.rRam * 0.78, headBaseZ - 0.16 * S],
            [sgn * L.rRam * 1.38, -L.ramDrop + L.rRam * 0.18, headBaseZ - 0.04 * S]
        ];
        ramOffset.add(makeMesh(`iron_ram_horn_${tag}`, makeTaperedTube(hornPts, [0.068 * S, 0.056 * S, 0.042 * S, 0.024 * S], lodSeg(14, 10), lodSeg(8, 6)), matBrightIron));

        const eyeStud = makeMesh(`iron_ram_eye_${tag}`, eyeStudGeo, matEmber, false);
        eyeStud.position.set(sgn * L.rRam * 1.08, -L.ramDrop + L.rRam * 0.32, headBaseZ + 0.44 * S);
        ramOffset.add(eyeStud);

        const pullGrip = makeMesh(`ram_rear_grip_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.065 * S, 0.065 * S, 0.016 * S, 1, 2.4)), matHide);
        pullGrip.position.set(sgn * (L.rRam * 0.86 + 0.10 * S), -L.ramDrop, L.ramRearZ + 0.24 * S);
        ramOffset.add(pullGrip);
    }
    eyeStudGeo.dispose();

    const buttRing = makeMesh('ram_rear_tow_ring', new THREE.TorusGeometry(0.095 * S, 0.024 * S, 8, 12), matIron);
    buttRing.position.set(0, -L.ramDrop, L.ramRearZ - 0.06 * S);
    buttRing.rotation.y = Math.PI * 0.5;
    ramOffset.add(buttRing);

    // 7. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.sillY + 0.12 * S, -L.length * 0.28], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', ramOffset, [0, -L.ramDrop, headTipZ + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_impact'] });

    addAutoCollider(chassisPivot, { name: 'col_ram_carriage', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(ramOffset, { name: 'col_ram_beam', type: 'box', parentNode: ramOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)),
            ramLength: Number(ramTotalLen.toFixed(4))
        }
    });
}