// Asset: heavy_torsion_catapult | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Wheeled heavy torsion siege catapult (onager/mangonel) with braided rope skein,
// articulated throwing arm, rear winch windlass, optional iron-banded mantlet shield, and asymmetric siege gear.

export const meta = {
    id: 'heavy_torsion_catapult',
    name: 'Heavy Torsion Catapult',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_artillery', 'cockable_arm'],
    sceneTags: ['catapult', 'siege', 'torsion', 'medieval', 'military', 'artillery', 'wheeled'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_oak', options: ['imperial_oak', 'ironclad_siege', 'royal_banner'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        cockAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Siege Oak', values: { colorway: 'imperial_oak', accentColor: '', frameLength: 3.2, hasMantletShield: true, cockAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Field Onager', values: { colorway: 'ironclad_siege', accentColor: '', frameLength: 2.8, hasMantletShield: false, cockAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Fortress Mangonel', values: { colorway: 'royal_banner', accentColor: '', frameLength: 3.6, hasMantletShield: true, cockAmount: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Fire-Boulder Siege', values: { colorway: 'ironclad_siege', accentColor: '#FF6A1A', frameLength: 3.2, hasMantletShield: true, cockAmount: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Frame Vanguard', values: { colorway: 'royal_banner', accentColor: '#D4A24C', frameLength: 3.4, hasMantletShield: false, cockAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['siege_battering_ram', 'heavy_ballista_turret', 'fortress_ammo_wagon', 'timber_siege_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeSubdividedSheet,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_oak', 'ironclad_siege', 'royal_banner'], 'imperial_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 2.8, 3.6, 3.2);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const cockAmount = clamp(options.cockAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasMantletShield, cockAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_oak: { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', banner: '#C93B4B', ember: '#FF8A1F' },
        ironclad_siege: { wood: '#6B523B', darkWood: '#463426', iron: '#2F353E', brass: '#B8C4D0', banner: '#4E5866', ember: '#FF5E1A' },
        royal_banner: { wood: '#8B5E38', darkWood: '#5A3A22', iron: '#3E4652', brass: '#E2B454', banner: '#2F6FD6', ember: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        length: frameLength * S,
        frameHalfW: 0.78 * S,
        sillW: 0.18 * S,
        sillH: 0.24 * S,
        rWheel: 0.44 * S,
        tireW: 0.22 * S,
        trackHalfW: 1.05 * S,
        frontAxleZ: frameLength * 0.34 * S,
        rearAxleZ: -frameLength * 0.34 * S,
        frameY: 0.62 * S,
        crossbarY: 2.08 * S,
        crossbarZ: 0.46 * S,
        torsionY: 0.86 * S,
        torsionZ: 0.14 * S,
        armLen: 2.28 * S,
        cupY: 2.08 * S,
        cupZ: -0.14 * S,
        rCup: 0.25 * S,
        winchY: 0.96 * S,
        winchZ: -frameLength * 0.38 * S,
        rDrum: 0.14 * S,
        rRatchet: 0.22 * S,
        rStone: 0.20 * S,
        hasMantletShield,
        cockAmount
    });

    const matWood = makeMat('mat_cat_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_cat_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.04, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_cat_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle' });
    const matBrass = makeMat('mat_cat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matWheelWood = makeMat('mat_cat_wheel_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_cat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matRope = makeMat('mat_cat_rope', 'secondary_trim', { color: '#C2A374', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matLeather = makeMat('mat_cat_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matStone = makeMat('mat_cat_stone', 'stone_mineral', { color: '#7A828E', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matBanner = makeMat('mat_cat_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matEmber = makeMat('mat_cat_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_oak;
        const em = rHex(applied.accentColor, p.ember);
        if (matByName.mat_cat_wood) matByName.mat_cat_wood.color.set(p.wood);
        if (matByName.mat_cat_dark_wood) matByName.mat_cat_dark_wood.color.set(p.darkWood);
        if (matByName.mat_cat_wheel_wood) matByName.mat_cat_wheel_wood.color.set(p.darkWood);
        if (matByName.mat_cat_iron) matByName.mat_cat_iron.color.set(p.iron);
        if (matByName.mat_cat_wheel_iron) matByName.mat_cat_wheel_iron.color.set(p.iron);
        if (matByName.mat_cat_brass) matByName.mat_cat_brass.color.set(p.brass);
        if (matByName.mat_cat_banner) matByName.mat_cat_banner.color.set(p.banner);
        if (matByName.mat_cat_ember) {
            matByName.mat_cat_ember.color.set(em);
            setDayEmissive(matByName.mat_cat_ember, em, 0.22);
            setNightEmissive(matByName.mat_cat_ember, em, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Primary Timber Chassis Frame
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.length, 0.026 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sill = markNamedPart(makeMesh(`chassis_sill_${tag}`, sillGeo, matWood));
        sill.position.set(sgn * L.frameHalfW, L.frameY, 0);
        chassisPivot.add(sill);
    }
    sillGeo.dispose();

    const crossZList = [L.length * 0.43, L.torsionZ, -L.length * 0.43];
    const crossNames = ['crossbeam_front', 'crossbeam_center', 'crossbeam_rear'];
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2.12, L.sillH * 0.88, 0.20 * S, 0.022 * S, 2, 2.45));
    for (let i = 0; i < crossZList.length; i++) {
        const cb = markNamedPart(makeMesh(crossNames[i], crossGeo, matDarkWood));
        cb.position.set(0, L.frameY - 0.01 * S, crossZList[i]);
        chassisPivot.add(cb);
    }
    crossGeo.dispose();

    const plankSpan = L.length * 0.78;
    const plankGeo = makeRoundedBox(0.28 * S, 0.065 * S, plankSpan, 0.012 * S, 1, 2.5);
    for (let p = 0; p < 4; p++) {
        const px = (-0.48 + p * 0.32) * S;
        const plank = makeMesh(`chassis_deck_plank_${p + 1}`, plankGeo, p % 2 === 0 ? matDarkWood : matWood);
        plank.position.set(px, L.frameY - 0.05 * S, -0.02 * S);
        plank.rotation.z = (rand() - 0.5) * 0.035;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, L.sillH + 0.024 * S, 0.24 * S, 0.012 * S, 1, 2.6));
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const strap = makeMesh(`sill_iron_strap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStrapGeo, matIron);
            strap.position.set(sx * L.frameHalfW, L.frameY, sz * (L.length * 0.43));
            chassisPivot.add(strap);
            const bolt = makeMesh(`sill_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.rotation.z = -sx * Math.PI * 0.5;
            bolt.position.set(sx * (L.frameHalfW + 0.105 * S), L.frameY + 0.03 * S, sz * (L.length * 0.43));
            chassisPivot.add(bolt);
        }
    }
    cornerStrapGeo.dispose();
    boltGeo.dispose();

    // 2. Heavy Iron-Rimmed Siege Wheels & Axles
    const wheelRimGeo = makeBeveledExtrude(
        Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [Math.cos(a) * L.rWheel, Math.sin(a) * L.rWheel];
        }),
        L.tireW, 0.016 * S,
        {
            axis: 'x', bevelSegments: 1,
            holes: [Array.from({ length: 16 }, (_, i) => {
                const a = (i / 16) * Math.PI * 2;
                return [Math.cos(a) * (L.rWheel - 0.048 * S), Math.sin(a) * (L.rWheel - 0.048 * S)];
            })]
        }
    );
    const wheelFelloeGeo = makeBeveledExtrude(
        Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [Math.cos(a) * (L.rWheel - 0.042 * S), Math.sin(a) * (L.rWheel - 0.042 * S)];
        }),
        L.tireW - 0.02 * S, 0.014 * S,
        {
            axis: 'x', bevelSegments: 1,
            holes: [Array.from({ length: 16 }, (_, i) => {
                const a = (i / 16) * Math.PI * 2;
                return [Math.cos(a) * (L.rWheel - 0.125 * S), Math.sin(a) * (L.rWheel - 0.125 * S)];
            })]
        }
    );
    const hubGeo = makeLatheProfile([
        [0, -0.14 * S], [0.11 * S, -0.14 * S], [0.14 * S, -0.09 * S],
        [0.14 * S, 0.09 * S], [0.11 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.05 * S], [0.042 * S, 0.08 * S], [0, 0.08 * S]], 8);
    hubCapGeo.rotateZ(Math.PI * 0.5);
    const spokeGeo = makeRoundedBox(0.068 * S, L.rWheel * 1.56, 0.068 * S, 0.012 * S, 1, 2.5);
    const clampGeo = makeRoundedBox(0.20 * S, 0.22 * S, 0.20 * S, 0.016 * S, 1, 2.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_shaft_${axleTag}`,
            [-L.trackHalfW - 0.06 * S, L.rWheel, zPos],
            [L.trackHalfW + 0.06 * S, L.rWheel, zPos],
            0.062 * S, matIron, { parent: chassisPivot, radialSeg: 10 }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const axleClamp = makeMesh(`axle_clamp_${axleTag}${side}`, clampGeo, matIron);
            axleClamp.position.set(sgn * L.frameHalfW, L.rWheel + 0.08 * S, zPos);
            chassisPivot.add(axleClamp);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-22, 22] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, wheelRimGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, wheelFelloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood));
            const cap = makeMesh(`wheel_hubcap_${axleTag}${side}`, hubCapGeo, matBrass);
            cap.position.set(sgn * 0.12 * S, 0, 0);
            if (sgn < 0) cap.rotation.z = Math.PI;
            wPivot.add(cap);
            for (let sp = 0; sp < 3; sp++) {
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${sp + 1}`, spokeGeo, matWheelWood);
                spoke.rotation.x = (sp * Math.PI) / 3;
                wPivot.add(spoke);
            }
        }
    }
    wheelRimGeo.dispose();
    wheelFelloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();
    clampGeo.dispose();

    // 3. A-Frame Upright Stanchions & Padded Recoil Crossbar
    const uprightH = L.crossbarY - L.frameY + 0.16 * S;
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, uprightH, 0.20 * S, 0.022 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`aframe_upright_${tag}`, uprightGeo, matWood));
        post.position.set(sgn * L.frameHalfW, L.frameY + uprightH * 0.5 - 0.04 * S, L.crossbarZ);
        chassisPivot.add(post);

        makeStrutBetween(
            `aframe_brace_front_${tag}`,
            [sgn * L.frameHalfW, L.frameY + 0.04 * S, L.length * 0.42],
            [sgn * L.frameHalfW, L.crossbarY - 0.18 * S, L.crossbarZ + 0.02 * S],
            0.072 * S, matDarkWood, { parent: chassisPivot, embed: 0.05 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `aframe_brace_rear_${tag}`,
            [sgn * L.frameHalfW, L.frameY + 0.04 * S, -L.length * 0.24],
            [sgn * L.frameHalfW, L.crossbarY - 0.12 * S, L.crossbarZ - 0.02 * S],
            0.078 * S, matDarkWood, { parent: chassisPivot, embed: 0.05 * S, radialSeg: 8 }
        );
    }
    uprightGeo.dispose();

    const crossbar = markNamedPart(makeMesh(
        'impact_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2.45, 0.24 * S, 0.24 * S, 0.028 * S, 2, 2.4)),
        matDarkWood
    ));
    crossbar.position.set(0, L.crossbarY, L.crossbarZ);
    chassisPivot.add(crossbar);

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.265 * S, 0.265 * S, 0.016 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`crossbar_iron_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
        cap.position.set(sgn * (L.frameHalfW * 1.18), L.crossbarY, L.crossbarZ);
        chassisPivot.add(cap);
    }
    endCapGeo.dispose();

    const bumperPad = markNamedPart(makeMesh(
        'crossbar_recoil_cushion',
        makeRoundedBox(0.54 * S, 0.26 * S, 0.14 * S, 0.042 * S, 2, 2.2),
        matLeather
    ));
    bumperPad.position.set(0, L.crossbarY - 0.01 * S, L.crossbarZ - 0.14 * S);
    chassisPivot.add(bumperPad);

    // 4. Torsion Rope Skein & Outboard Tensioning Ratchets
    const skeinGeo = makeLatheProfile([
        [0, -L.frameHalfW * 1.06], [0.16 * S, -L.frameHalfW * 1.06],
        [0.19 * S, -0.52 * S], [0.22 * S, -0.24 * S],
        [0.24 * S, 0], [0.22 * S, 0.24 * S],
        [0.19 * S, 0.52 * S], [0.16 * S, L.frameHalfW * 1.06],
        [0, L.frameHalfW * 1.06]
    ], 14);
    skeinGeo.rotateZ(Math.PI * 0.5);
    const torsionSkein = markNamedPart(makeMesh('torsion_rope_skein', skeinGeo, matRope));
    torsionSkein.position.set(0, L.torsionY, L.torsionZ);
    chassisPivot.add(torsionSkein);
    skeinGeo.dispose();

    const ratchetCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rRatchet, L.rRatchet * 0.78, 0.44), 0.075 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    const leverGeo = makeRoundedBox(0.055 * S, 0.46 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    const pawlGeo = makeRoundedBox(0.05 * S, 0.06 * S, 0.20 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gear = markNamedPart(makeMesh(`torsion_ratchet_${tag}`, ratchetCogGeo, matIron));
        gear.position.set(sgn * (L.frameHalfW + 0.13 * S), L.torsionY, L.torsionZ);
        const lever = makeMesh(`torsion_capstan_bar_${tag}`, leverGeo, matBrass);
        lever.position.set(sgn * (L.frameHalfW + 0.185 * S), L.torsionY, L.torsionZ);
        lever.rotation.x = 0.42 * sgn;
        const pawl = makeMesh(`torsion_pawl_${tag}`, pawlGeo, matIron);
        pawl.position.set(sgn * (L.frameHalfW + 0.12 * S), L.torsionY + 0.21 * S, L.torsionZ - 0.10 * S);
        pawl.rotation.x = 0.26;
        chassisPivot.add(gear, lever, pawl);
    }
    ratchetCogGeo.dispose();
    leverGeo.dispose();
    pawlGeo.dispose();

    // 5. Articulated Throwing Arm, Spoon Cup & Fire-Boulder
    const armPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', chassisPivot, [0, L.torsionY, L.torsionZ], {
        role: 'catapult_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 10] }, defaultOpenRatio: cockAmount
    }));
    const armPitchRad = 0.14 - cockAmount * 1.30;
    const armOffset = makeOffsetGroup(armPivot, 'throwing_arm_offset', { rot: [armPitchRad, 0, 0] });

    const armBeam = markNamedPart(makeMesh(
        'throwing_arm_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.armLen, 0.17 * S, 0.024 * S, 2, 2.4, 0.72)),
        matWood
    ));
    armBeam.position.set(0, L.armLen * 0.44, 0);
    armOffset.add(armBeam);

    const bandYFracs = [0.22, 0.54, 0.84];
    for (let b = 0; b < bandYFracs.length; b++) {
        const yFrac = bandYFracs[b];
        const wBand = (0.185 - yFrac * 0.036) * S;
        const band = makeMesh(`arm_iron_band_${b + 1}`, makeRoundedBox(wBand, 0.075 * S, wBand + 0.012 * S, 0.010 * S, 1, 2.6), matIron);
        band.position.set(0, L.armLen * yFrac, 0);
        armOffset.add(band);
    }

    const cupGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [L.rCup, 0.12 * S], [L.rCup + 0.025 * S, 0.22 * S],
        [L.rCup - 0.018 * S, 0.22 * S], [L.rCup - 0.04 * S, 0.12 * S], [0.12 * S, 0.055 * S], [0, 0.05 * S]
    ], 14);
    cupGeo.rotateX(-Math.PI * 0.5);
    const cupMesh = markNamedPart(makeMesh('throwing_spoon_cup', cupGeo, matDarkWood));
    cupMesh.position.set(0, L.cupY, -0.06 * S);
    armOffset.add(cupMesh);
    cupGeo.dispose();

    const cupRimGeo = new THREE.TorusGeometry(L.rCup + 0.008 * S, 0.022 * S, 8, 16);
    const cupRim = makeMesh('throwing_spoon_rim', cupRimGeo, matIron);
    cupRim.position.set(0, L.cupY, -0.275 * S);
    armOffset.add(cupRim);
    cupRimGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone, { wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.3, seed: 42 })));
    const boulderMesh = markNamedPart(makeMesh('loaded_siege_boulder', boulderGeo, matStone));
    boulderMesh.position.set(0, L.cupY, -0.23 * S);
    armOffset.add(boulderMesh);
    boulderGeo.dispose();

    const emberCore = makeMesh('boulder_fire_core', new THREE.SphereGeometry(L.rStone * 0.62, 8, 6), matEmber, false);
    emberCore.position.set(0, L.cupY, -0.25 * S);
    const cageGeo = new THREE.TorusGeometry(L.rStone * 1.02, 0.015 * S, 6, 12);
    const cage1 = makeMesh('boulder_iron_cage_1', cageGeo, matIron);
    cage1.position.set(0, L.cupY, -0.23 * S);
    const cage2 = makeMesh('boulder_iron_cage_2', cageGeo, matIron);
    cage2.position.set(0, L.cupY, -0.23 * S);
    cage2.rotation.y = Math.PI * 0.5;
    armOffset.add(emberCore, cage1, cage2);
    cageGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.055 * S, 0.014 * S, 6, 12);
    const pullRing = makeMesh('arm_winch_hook_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, L.cupY - 0.34 * S, -0.10 * S);
    armOffset.add(pullRing);
    pullRingGeo.dispose();

    // 6. Rear Winch Windlass & Recoil Ground Spades
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.50 * S, 0.24 * S, 0.020 * S, 2, 2.4));
    const spadeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.48 * S, 0.07 * S, 0.014 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`winch_cheek_${tag}`, cheekGeo, matDarkWood);
        cheek.position.set(sgn * L.frameHalfW, L.frameY + 0.30 * S, L.winchZ);
        const spade = makeMesh(`recoil_spade_${tag}`, spadeGeo, matIron);
        spade.position.set(sgn * (L.frameHalfW - 0.02 * S), L.frameY - 0.26 * S, -L.length * 0.49);
        spade.rotation.x = 0.48;
        chassisPivot.add(cheek, spade);
    }
    cheekGeo.dispose();
    spadeGeo.dispose();

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', chassisPivot, [0, L.winchY, L.winchZ], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const winchOffset = makeOffsetGroup(winchPivot, 'winch_drum_offset', { rot: [cockAmount * Math.PI * 1.5, 0, 0] });

    const drumGeo = makeLatheProfile([
        [0, -L.frameHalfW * 1.18], [0.065 * S, -L.frameHalfW * 1.18],
        [0.065 * S, -0.62 * S], [L.rDrum, -0.58 * S],
        [L.rDrum * 1.12, 0], [L.rDrum, 0.58 * S],
        [0.065 * S, 0.62 * S], [0.065 * S, L.frameHalfW * 1.18],
        [0, L.frameHalfW * 1.18]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchOffset.add(markNamedPart(makeMesh('winch_rope_drum', drumGeo, matRope)));
    drumGeo.dispose();

    const winchCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.19 * S, 0.145 * S, 0.45), 0.055 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const winchCog = makeMesh('winch_ratchet_wheel', winchCogGeo, matIron);
    winchCog.position.set(L.frameHalfW - 0.13 * S, 0, 0);
    winchOffset.add(winchCog);
    winchCogGeo.dispose();

    const crankRimGeo = new THREE.TorusGeometry(0.24 * S, 0.024 * S, 8, 16);
    crankRimGeo.rotateY(Math.PI * 0.5);
    const crankSpokeGeo = makeRoundedBox(0.032 * S, 0.46 * S, 0.032 * S, 0.006 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (L.frameHalfW + 0.16 * S);
        const rim = makeMesh(`winch_handwheel_rim_${tag}`, crankRimGeo, matIron);
        rim.position.set(cx, 0, 0);
        const sp1 = makeMesh(`winch_handwheel_spoke1_${tag}`, crankSpokeGeo, matDarkWood);
        sp1.position.set(cx, 0, 0);
        const sp2 = makeMesh(`winch_handwheel_spoke2_${tag}`, crankSpokeGeo, matDarkWood);
        sp2.position.set(cx, 0, 0);
        sp2.rotation.x = Math.PI * 0.5;
        winchOffset.add(rim, sp1, sp2);
    }
    crankRimGeo.dispose();
    crankSpokeGeo.dispose();

    // 7. Optional Front Armored Mantlet Shield (Structure Knob)
    if (hasMantletShield) {
        const shieldZ = L.length * 0.47;
        const shieldH = 1.06 * S;
        const shieldY = L.frameY + 0.44 * S;
        const mantletPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, shieldH, 0.085 * S, 0.014 * S, 2, 2.45));
        let centerShieldPlank = null;
        for (let m = -2; m <= 2; m++) {
            const mp = makeMesh(`mantlet_plank_${m + 3}`, mantletPlankGeo, m % 2 === 0 ? matWood : matDarkWood);
            mp.position.set(m * 0.33 * S, shieldY, shieldZ);
            mp.rotation.x = -0.14;
            if (m === 0) centerShieldPlank = mp;
            chassisPivot.add(mp);
        }
        mantletPlankGeo.dispose();

        const mStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.68 * S, 0.095 * S, 0.11 * S, 0.010 * S, 1, 2.6));
        for (const dy of [-0.30 * S, 0.30 * S]) {
            const ms = makeMesh(`mantlet_iron_strap_${dy > 0 ? 'top' : 'bot'}`, mStrapGeo, matIron);
            ms.position.set(0, shieldY + dy, shieldZ - dy * 0.14 + 0.012 * S);
            ms.rotation.x = -0.14;
            chassisPivot.add(ms);
        }
        mStrapGeo.dispose();

        const spikeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.025 * S, 0.18 * S], [0, 0.28 * S]], 8);
        spikeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `mantlet_brace_${tag}`,
                [sgn * 0.62 * S, L.frameY + 0.08 * S, L.length * 0.24],
                [sgn * 0.62 * S, shieldY + 0.24 * S, shieldZ - 0.04 * S],
                0.048 * S, matDarkWood, { parent: chassisPivot, embed: 0.04 * S, radialSeg: 8 }
            );
            const spike = makeMesh(`mantlet_ram_spike_${tag}`, spikeGeo, matIron);
            spike.position.set(sgn * 0.56 * S, L.frameY + 0.06 * S, shieldZ + 0.06 * S);
            chassisPivot.add(spike);
        }
        spikeGeo.dispose();

        if (centerShieldPlank) {
            const matCrest = makeCanvasDecal('mat_cat_heraldry', (ctx2d, w, h) => {
                drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                    bgColor: pal.banner, primaryColor: pal.brass, accentColor: '#FFF6E5'
                });
            }, { width: 512, height: 512, roughness: 0.55, metalness: 0.15 });
            mountSurfaceDecal('mantlet_heraldry_crest', centerShieldPlank, matCrest, [0.42 * S, 0.46 * S], {
                face: '+z', surfaceOffset: 0.008 * S, clampToHost: false, parent: chassisPivot
            });
        }
    }

    // 8. Hero Asymmetry: Left Ammo Crate & Siege Lantern + Right Faction Pennant & Rope Coil
    const rackX = L.frameHalfW + 0.22 * S;
    const rackZ = -0.32 * S;
    const rackBase = markNamedPart(makeMesh('ammo_rack_base', makeRoundedBox(0.36 * S, 0.07 * S, 0.68 * S, 0.012 * S, 1, 2.5), matDarkWood));
    rackBase.position.set(rackX, L.frameY + 0.04 * S, rackZ);
    const rackWallLongGeo = makeRoundedBox(0.045 * S, 0.22 * S, 0.66 * S, 0.008 * S, 1, 2.5);
    const rackWallOuter = makeMesh('ammo_rack_wall_outer', rackWallLongGeo, matWood);
    rackWallOuter.position.set(rackX + 0.155 * S, L.frameY + 0.16 * S, rackZ);
    const rackWallEndGeo = makeRoundedBox(0.34 * S, 0.22 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    const rackWallF = makeMesh('ammo_rack_wall_f', rackWallEndGeo, matWood);
    rackWallF.position.set(rackX, L.frameY + 0.16 * S, rackZ + 0.31 * S);
    const rackWallB = makeMesh('ammo_rack_wall_b', rackWallEndGeo, matWood);
    rackWallB.position.set(rackX, L.frameY + 0.16 * S, rackZ - 0.31 * S);
    chassisPivot.add(rackBase, rackWallOuter, rackWallF, rackWallB);
    rackWallLongGeo.dispose();
    rackWallEndGeo.dispose();

    const spareStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.145 * S, { wSeg: 8, hSeg: 6, amp: 0.15, freq: 2.2, seed: 17 })));
    for (let s = 0; s < 2; s++) {
        const stone = makeMesh(`spare_boulder_${s + 1}`, spareStoneGeo, matStone);
        stone.position.set(rackX + 0.02 * S, L.frameY + 0.19 * S, rackZ + (s === 0 ? 0.15 * S : -0.15 * S));
        stone.rotation.set(s * 0.7, s * 1.1, 0.2);
        chassisPivot.add(stone);
    }
    spareStoneGeo.dispose();

    // Hanging Siege Lantern on Left A-Frame Upright
    const lanternX = L.frameHalfW + 0.22 * S;
    const lanternY = L.crossbarY - 0.28 * S;
    makeStrutBetween(
        'lantern_bracket_arm',
        [L.frameHalfW + 0.06 * S, lanternY + 0.18 * S, L.crossbarZ],
        [lanternX + 0.04 * S, lanternY + 0.18 * S, L.crossbarZ],
        0.022 * S, matIron, { parent: chassisPivot, embed: 0.03 * S, radialSeg: 6 }
    );
    const lanternCap = makeMesh('siege_lantern_cap', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.055 * S, 0.08 * S], [0, 0.11 * S]], 8), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.06 * S, L.crossbarZ);
    const lanternGlow = makeMesh('siege_lantern_ember', makeLatheProfile([[0, -0.08 * S], [0.062 * S, -0.07 * S], [0.068 * S, 0.06 * S], [0, 0.065 * S]], 8), matEmber, false);
    lanternGlow.position.set(lanternX, lanternY, L.crossbarZ);
    const lanternBase = makeMesh('siege_lantern_base', makeLatheProfile([[0, -0.11 * S], [0.082 * S, -0.11 * S], [0.082 * S, -0.075 * S], [0, -0.075 * S]], 8), matIron);
    lanternBase.position.set(lanternX, lanternY, L.crossbarZ);
    chassisPivot.add(lanternCap, lanternGlow, lanternBase);

    // Right A-Frame Siege Pennant Banner & Spare Rope Coil
    const staffX = -L.frameHalfW - 0.12 * S;
    makeStrutBetween(
        'siege_banner_staff',
        [staffX, L.frameY + 0.40 * S, L.crossbarZ - 0.04 * S],
        [staffX - 0.18 * S, L.crossbarY + 0.72 * S, L.crossbarZ - 0.14 * S],
        0.026 * S, matDarkWood, { parent: chassisPivot, embed: 0.04 * S, radialSeg: 8 }
    );
    const staffFinial = makeMesh('banner_staff_finial', makeLatheProfile([[0, 0], [0.042 * S, 0.04 * S], [0, 0.14 * S]], 8), matBrass);
    staffFinial.position.set(staffX - 0.18 * S, L.crossbarY + 0.71 * S, L.crossbarZ - 0.14 * S);
    const pennantGeo = makeSubdividedSheet(0.28 * S, 0.68 * S, 0.012 * S, {
        segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.25,
        curveZ: -0.08 * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
    });
    const pennantMesh = markNamedPart(makeMesh('siege_faction_pennant', pennantGeo, matBanner));
    pennantMesh.position.set(staffX - 0.16 * S, L.crossbarY + 0.66 * S, L.crossbarZ - 0.14 * S);
    pennantMesh.rotation.y = Math.PI * 0.5;
    pennantMesh.receiveShadow = false;
    chassisPivot.add(staffFinial, pennantMesh);
    pennantGeo.dispose();

    const coilPoints = Array.from({ length: 14 }, (_, i) => {
        const a = (i / 13) * Math.PI * 2;
        return [Math.cos(a) * 0.13 * S, Math.sin(a) * 0.13 * S, 0];
    });
    const ropeCoil = makeMesh('spare_rope_coil', makeTaperedTube(coilPoints, 0.028 * S, 16, 6, { closed: true }), matRope);
    ropeCoil.rotation.y = Math.PI * 0.5;
    ropeCoil.position.set(-L.frameHalfW - 0.115 * S, L.frameY + 0.02 * S, -0.34 * S);
    chassisPivot.add(ropeCoil);

    // 9. Sockets & Analytical Colliders
    addSocket('turret_muzzle', armOffset, [0, L.cupY, -0.24 * S], [0, 0, 0], { accepts: ['projectile', 'vfx_muzzle'] });
    addSocket('driver_seat', chassisPivot, [0, L.frameY + 0.12 * S, -L.length * 0.44], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('ammo_slot', chassisPivot, [rackX, L.frameY + 0.26 * S, rackZ], [0, 0, 0], { accepts: ['projectile', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_catapult_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(armOffset, { name: 'col_catapult_arm', type: 'box', parentNode: armOffset, layer: 'mechanism' });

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