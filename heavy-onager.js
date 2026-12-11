// Asset: heavy_onager | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Heavy Roman/Medieval wheeled torsion siege onager with articulated throwing arm, windlass winch & removable front mantelet shield.
export const meta = {
    id: 'heavy_onager',
    name: 'Heavy Onager',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wheeled_siege_engine', 'torsion_catapult', 'rotary_winch'],
    sceneTags: ['onager', 'catapult', 'siege', 'artillery', 'military', 'roman', 'medieval', 'wheeled'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'roman_legion', options: ['roman_legion', 'iron_siege', 'royal_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 3.4, min: 3.0, max: 3.9, step: 0.15 },
        hasFrontShield: { type: 'boolean', group: 'structure', default: true },
        armTension: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Legion Siege Onager', values: { colorway: 'roman_legion', accentColor: '', frameLength: 3.4, hasFrontShield: true, armTension: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Field Onager', values: { colorway: 'iron_siege', accentColor: '', frameLength: 3.0, hasFrontShield: false, armTension: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Siege Battery', values: { colorway: 'royal_timber', accentColor: '', frameLength: 3.9, hasFrontShield: true, armTension: 0.85, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Fire-Pot Barrage', values: { colorway: 'iron_siege', accentColor: '#FF6B1A', frameLength: 3.55, hasFrontShield: true, armTension: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Frame Catapult', values: { colorway: 'roman_legion', accentColor: '#D4A24C', frameLength: 3.25, hasFrontShield: false, armTension: 0.55, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['siege_battering_ram', 'heavy_ballista_cart', 'roman_siege_tower', 'fortified_pavise_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['roman_legion', 'iron_siege', 'royal_timber'], 'roman_legion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 3.0, 3.9, 3.4);
    const hasFrontShield = options.hasFrontShield !== undefined ? Boolean(options.hasFrontShield) : true;
    const armTension = clamp(options.armTension, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasFrontShield, armTension, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        roman_legion: { wood: '#9C6B3F', woodDark: '#6A4424', iron: '#3A414A', bronze: '#D4A24C', cloth: '#B8333E', rope: '#C9AD7F', leather: '#5A3A22', stone: '#7C848F', fire: '#FF9E2C' },
        iron_siege: { wood: '#755336', woodDark: '#4D3624', iron: '#2E343D', bronze: '#A8946C', cloth: '#3B4D61', rope: '#B89E74', leather: '#473120', stone: '#68707A', fire: '#FF7B24' },
        royal_timber: { wood: '#A87444', woodDark: '#6B4223', iron: '#434C58', bronze: '#DFB054', cloth: '#2F5FA8', rope: '#D4BC8E', leather: '#664126', stone: '#868E98', fire: '#FFA834' }
    };
    const pal = PALETTES[colorway] || PALETTES.roman_legion;
    const fireHex = resolveHex(accentColor, pal.fire);

    const len = frameLength * S;
    const rWheel = 0.46 * S;
    const wheelW = 0.22 * S;
    const beamW = 0.22 * S;
    const beamH = 0.26 * S;
    const beamX = 0.66 * S;
    const beamY = rWheel + 0.13 * S;
    const deckTopY = beamY + beamH * 0.5;
    const L = strictLayout({
        S, len, rWheel, wheelW, beamW, beamH, beamX, beamY, deckTopY,
        trackHalfW: 0.96 * S,
        frontAxleZ: len * 0.31,
        rearAxleZ: -len * 0.31,
        frontBeamZ: len * 0.43,
        rearBeamZ: -len * 0.43,
        torsionZ: len * 0.12,
        torsionY: beamY,
        archZ: len * 0.25,
        archTopY: deckTopY + 1.38 * S,
        armLen: 2.15 * S,
        rTensioner: 0.16 * S,
        winchZ: -len * 0.33,
        winchY: deckTopY + 0.34 * S,
        rWinch: 0.11 * S,
        rBoulder: 0.22 * S,
        hasFrontShield: hasFrontShield ? 1 : 0,
        armRestRotX: 0.10 - armTension * 1.24
    });

    const matWood = makeMat('mat_onager_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_onager_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.80, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_onager_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle' });
    const matBronze = makeMat('mat_onager_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_onager_rope', 'cloth_accent', { color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matLeather = makeMat('mat_onager_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_onager_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matStone = makeMat('mat_onager_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matWheelWood = makeMat('mat_onager_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_onager_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matWheelBronze = makeMat('mat_onager_wheel_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matFire = makeMat('mat_onager_fire', 'emissive_core', {
        color: fireHex, roughness: 0.16, metalness: 0.05,
        emissive: fireHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: fireHex, dayEmissiveIntensity: 0.22,
        nightEmissive: fireHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.roman_legion;
        const fx = rHex(applied.accentColor, p.fire);
        if (matByName.mat_onager_wood) matByName.mat_onager_wood.color.set(p.wood);
        if (matByName.mat_onager_wheel_wood) matByName.mat_onager_wheel_wood.color.set(p.wood);
        if (matByName.mat_onager_wood_dark) matByName.mat_onager_wood_dark.color.set(p.woodDark);
        if (matByName.mat_onager_iron) matByName.mat_onager_iron.color.set(p.iron);
        if (matByName.mat_onager_wheel_iron) matByName.mat_onager_wheel_iron.color.set(p.iron);
        if (matByName.mat_onager_bronze) matByName.mat_onager_bronze.color.set(p.bronze);
        if (matByName.mat_onager_wheel_bronze) matByName.mat_onager_wheel_bronze.color.set(p.bronze);
        if (matByName.mat_onager_cloth) matByName.mat_onager_cloth.color.set(p.cloth);
        if (matByName.mat_onager_fire) {
            matByName.mat_onager_fire.color.set(fx);
            setDayEmissive(matByName.mat_onager_fire, fx, 0.22);
            setNightEmissive(matByName.mat_onager_fire, fx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Primary Heavy Timber Chassis Frame
    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.len, 0.026 * S, 2, 2.35));
    const capGeo = makeRoundedBox(L.beamW + 0.028 * S, L.beamH + 0.028 * S, 0.14 * S, 0.016 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideBeam = markNamedPart(makeMesh(`chassis_side_beam_${tag}`, sideBeamGeo, matWood));
        sideBeam.position.set(sgn * L.beamX, L.beamY, 0);
        chassisPivot.add(sideBeam);

        for (const [endTag, zEnd] of [['f', L.len * 0.5 - 0.06 * S], ['r', -L.len * 0.5 + 0.06 * S]]) {
            const cap = makeMesh(`beam_iron_cap_${tag}_${endTag}`, capGeo, matIron);
            cap.position.set(sgn * L.beamX, L.beamY, zEnd);
            chassisPivot.add(cap);
        }
    }
    sideBeamGeo.dispose();
    capGeo.dispose();

    const crossSpan = L.beamX * 2 + L.beamW * 0.65;
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.beamH * 0.86, 0.22 * S, 0.024 * S, 2, 2.35));
    const crossZs = [L.frontBeamZ, L.len * 0.02, L.rearBeamZ];
    for (let i = 0; i < crossZs.length; i++) {
        const cb = makeMesh(`chassis_cross_beam_${i + 1}`, crossBeamGeo, matWoodDark);
        cb.position.set(0, L.beamY - 0.012 * S, crossZs[i]);
        chassisPivot.add(cb);
    }
    crossBeamGeo.dispose();

    // Rear operator timber deck planks
    const plankW = (L.beamX * 2 - L.beamW) * 0.96;
    const plankGeo = makeRoundedBox(plankW, 0.055 * S, 0.22 * S, 0.012 * S, 1, 2.4);
    for (let p = 0; p < 5; p++) {
        const pz = -L.len * 0.06 - p * 0.235 * S;
        if (pz < L.rearBeamZ - 0.04 * S) break;
        const plank = makeMesh(`rear_deck_plank_${p + 1}`, plankGeo, p % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(0, L.deckTopY - 0.025 * S, pz);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // Front iron-studded ram bumper & tow rings
    const bumper = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.beamX * 2.15, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.4)), matIron);
    bumper.position.set(0, L.beamY, L.len * 0.5 + 0.05 * S);
    chassisPivot.add(bumper);

    const ringGeo = new THREE.TorusGeometry(0.065 * S, 0.016 * S, 8, 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towRing = makeMesh(`front_tow_ring_${tag}`, ringGeo, matBronze);
        towRing.position.set(sgn * L.beamX * 0.72, L.beamY - 0.02 * S, L.len * 0.5 + 0.14 * S);
        towRing.rotation.x = Math.PI * 0.35;
        chassisPivot.add(towRing);
    }
    ringGeo.dispose();

    // 2. Torsion Skein & Twin Ratchet Tensioner Drums
    const skeinGeo = makeLatheProfile([
        [0, -L.beamX], [0.145 * S, -L.beamX], [0.165 * S, -L.beamX * 0.5],
        [0.18 * S, 0], [0.165 * S, L.beamX * 0.5], [0.145 * S, L.beamX], [0, L.beamX]
    ], 16);
    skeinGeo.rotateZ(Math.PI * 0.5);
    const torsionSkein = markNamedPart(makeMesh('torsion_rope_skein', skeinGeo, matRope));
    torsionSkein.position.set(0, L.torsionY, L.torsionZ);
    chassisPivot.add(torsionSkein);
    skeinGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(0.168 * S, 0.032 * S, 8, 16);
    coilGeo.rotateY(Math.PI * 0.5);
    for (let c = -3; c <= 3; c++) {
        const coil = makeMesh(`torsion_coil_${c + 4}`, coilGeo, matRope);
        coil.position.set(c * 0.15 * S, L.torsionY, L.torsionZ);
        coil.rotation.x = c * 0.35;
        chassisPivot.add(coil);
    }
    coilGeo.dispose();

    const tensDrumGeo = makeLatheProfile([
        [0, 0], [L.rTensioner, 0], [L.rTensioner, 0.08 * S],
        [L.rTensioner * 0.82, 0.10 * S], [L.rTensioner * 0.82, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const tensCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rTensioner * 1.15, L.rTensioner * 0.88, 0.45), 0.048 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = markNamedPart(makeMesh(`torsion_tensioner_${tag}`, tensDrumGeo, matIron));
        drum.rotation.z = -sgn * Math.PI * 0.5;
        drum.position.set(sgn * (L.beamX + L.beamW * 0.48), L.torsionY, L.torsionZ);
        chassisPivot.add(drum);

        const cog = makeMesh(`torsion_ratchet_${tag}`, tensCogGeo, matBronze);
        cog.position.set(sgn * (L.beamX + L.beamW * 0.5 + 0.14 * S), L.torsionY, L.torsionZ);
        chassisPivot.add(cog);
    }
    tensDrumGeo.dispose();
    tensCogGeo.dispose();

    // 3. Heavy A-Frame Stop Arch & Padded Impact Crossbar
    const uprightH = L.archTopY - L.deckTopY + 0.10 * S;
    const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, uprightH, 0.22 * S, 0.022 * S, 2, 2.35));
    const bracketGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.26 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`arch_upright_${tag}`, uprightGeo, matWood));
        post.position.set(sgn * L.beamX, L.deckTopY + uprightH * 0.5 - 0.06 * S, L.archZ);
        chassisPivot.add(post);

        const baseBr = makeMesh(`arch_base_bracket_${tag}`, bracketGeo, matIron);
        baseBr.position.set(sgn * L.beamX, L.deckTopY + 0.05 * S, L.archZ);
        chassisPivot.add(baseBr);

        // Front & rear diagonal timber A-frame struts
        makeStrutBetween(
            `arch_strut_front_${tag}`,
            [sgn * L.beamX, L.deckTopY - 0.02 * S, L.frontBeamZ + 0.02 * S],
            [sgn * L.beamX, L.archTopY - 0.24 * S, L.archZ + 0.02 * S],
            [0.085 * S, 0.075 * S], matWoodDark, { embed: 0.03 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `arch_strut_rear_${tag}`,
            [sgn * L.beamX, L.deckTopY - 0.02 * S, L.archZ - 0.88 * S],
            [sgn * L.beamX, L.archTopY - 0.20 * S, L.archZ - 0.02 * S],
            [0.092 * S, 0.08 * S], matWoodDark, { embed: 0.03 * S, parent: chassisPivot }
        );
    }
    uprightGeo.dispose();
    bracketGeo.dispose();

    const stopBeam = markNamedPart(makeMesh('arch_stop_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.beamX * 2 + 0.42 * S, 0.24 * S, 0.24 * S, 0.024 * S, 2, 2.35)), matWoodDark));
    stopBeam.position.set(0, L.archTopY - 0.08 * S, L.archZ);
    chassisPivot.add(stopBeam);

    // Padded leather impact cushion on rear (-Z) face of stop crossbar
    const cushionGeo = makeLatheProfile([
        [0, -0.34 * S], [0.11 * S, -0.32 * S], [0.135 * S, -0.18 * S],
        [0.14 * S, 0], [0.135 * S, 0.18 * S], [0.11 * S, 0.32 * S], [0, 0.34 * S]
    ], 14);
    cushionGeo.rotateZ(Math.PI * 0.5);
    const stopCushion = markNamedPart(makeMesh('stop_impact_cushion', cushionGeo, matLeather));
    stopCushion.position.set(0, L.archTopY - 0.10 * S, L.archZ - 0.16 * S);
    chassisPivot.add(stopCushion);
    cushionGeo.dispose();

    const lashGeo = new THREE.TorusGeometry(0.145 * S, 0.018 * S, 6, 14);
    lashGeo.rotateY(Math.PI * 0.5);
    for (const lx of [-0.20 * S, 0, 0.20 * S]) {
        const lash = makeMesh(`cushion_lashing_${Math.round(lx * 100)}`, lashGeo, matRope);
        lash.position.set(lx, L.archTopY - 0.10 * S, L.archZ - 0.13 * S);
        chassisPivot.add(lash);
    }
    lashGeo.dispose();

    // 4. Articulated Throwing Arm (barrel_pitch_pivot -> armOffset)
    const armPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', chassisPivot, [0, L.torsionY, L.torsionZ], {
        role: 'catapult_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 12] }
    }));
    const armOffset = makeOffsetGroup(armPivot, 'arm_pitch_offset', { rot: [L.armRestRotX, 0, 0] });

    const armBeam = markNamedPart(makeMesh('throwing_arm_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, L.armLen, 0.18 * S, 0.022 * S, 2, 2.35, 0.68)), matWood));
    armBeam.position.set(0, L.armLen * 0.46, 0);
    armOffset.add(armBeam);

    // Iron reinforcement straps along throwing arm
    const strapFracs = [0.14, 0.36, 0.58, 0.80];
    for (let i = 0; i < strapFracs.length; i++) {
        const fy = strapFracs[i];
        const wAt = (0.17 * (1 - fy * 0.30) + 0.024) * S;
        const dAt = (0.18 * (1 - fy * 0.30) + 0.024) * S;
        const strap = makeMesh(`arm_iron_strap_${i + 1}`, makeRoundedBox(wAt, 0.068 * S, dAt, 0.010 * S, 1, 2.5), matIron);
        strap.position.set(0, fy * L.armLen, 0);
        armOffset.add(strap);
    }

    // Arm draw-ring hook on rear (-Z) face
    const hookY = L.armLen * 0.62;
    const hookZ = -0.095 * S;
    const armHook = makeMesh('arm_draw_ring', new THREE.TorusGeometry(0.055 * S, 0.015 * S, 8, 12), matBronze);
    armHook.position.set(0, hookY, hookZ);
    armHook.rotation.y = Math.PI * 0.5;
    armOffset.add(armHook);

    // Sculpted Iron-Bound Throwing Cup / Spoon
    const cupGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.02 * S], [0.24 * S, 0.12 * S], [0.30 * S, 0.24 * S],
        [0.27 * S, 0.26 * S], [0.21 * S, 0.15 * S], [0.10 * S, 0.08 * S], [0, 0.07 * S]
    ], 16);
    const throwingCup = markNamedPart(makeMesh('throwing_cup', cupGeo, matWoodDark));
    throwingCup.position.set(0, L.armLen - 0.06 * S, 0.02 * S);
    throwingCup.rotation.x = 0.22;
    armOffset.add(throwingCup);
    cupGeo.dispose();

    const cupRim = makeMesh('throwing_cup_rim', new THREE.TorusGeometry(0.285 * S, 0.024 * S, 8, 18), matIron);
    cupRim.position.set(0, L.armLen + 0.18 * S, 0.075 * S);
    cupRim.rotation.x = Math.PI * 0.5 + 0.22;
    armOffset.add(cupRim);

    // Heavy Chiseled Boulder Payload + Night Fire-Pot Ember Core
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.3, seed: 41 })));
    const payloadBoulder = markNamedPart(makeMesh('payload_boulder', boulderGeo, matStone));
    payloadBoulder.position.set(0, L.armLen + 0.16 * S, 0.05 * S);
    armOffset.add(payloadBoulder);
    boulderGeo.dispose();

    const emberCore = makeMesh('payload_fire_core', makeSmoothBlob(L.rBoulder * 0.52, { wSeg: 8, hSeg: 6, amp: 0.15, freq: 3.1, seed: 77 }), matFire, false);
    emberCore.position.set(0, L.armLen + 0.30 * S, 0.08 * S);
    armOffset.add(emberCore);

    // 5. Rear Windlass / Winch Drum & Taut Draw-Rope
    const winchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.46 * S, 0.18 * S, 0.018 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wp = makeMesh(`winch_stanchion_${tag}`, winchPostGeo, matWoodDark);
        wp.position.set(sgn * (L.beamX - 0.02 * S), L.deckTopY + 0.21 * S, L.winchZ);
        chassisPivot.add(wp);
        makeStrutBetween(
            `winch_brace_${tag}`,
            [sgn * (L.beamX - 0.02 * S), L.deckTopY - 0.01 * S, L.winchZ + 0.34 * S],
            [sgn * (L.beamX - 0.02 * S), L.winchY + 0.02 * S, L.winchZ],
            0.055 * S, matWood, { embed: 0.02 * S, parent: chassisPivot }
        );
    }
    winchPostGeo.dispose();

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', chassisPivot, [0, L.winchY, L.winchZ], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumHalfW = L.beamX + 0.18 * S;
    const winchDrumGeo = makeLatheProfile([
        [0, -drumHalfW], [0.065 * S, -drumHalfW], [0.065 * S, -L.beamX * 0.82],
        [L.rWinch, -L.beamX * 0.80], [L.rWinch, L.beamX * 0.80],
        [0.065 * S, L.beamX * 0.82], [0.065 * S, drumHalfW], [0, drumHalfW]
    ], 14);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('winch_drum_shaft', winchDrumGeo, matWheelWood)));
    winchDrumGeo.dispose();

    const ropeWrapGeo = new THREE.TorusGeometry(L.rWinch + 0.014 * S, 0.022 * S, 6, 14);
    ropeWrapGeo.rotateY(Math.PI * 0.5);
    for (let r = -2; r <= 2; r++) {
        const rw = makeMesh(`winch_rope_wrap_${r + 3}`, ropeWrapGeo, matRope);
        rw.position.set(r * 0.045 * S, 0, 0);
        winchPivot.add(rw);
    }
    ropeWrapGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.21 * S, 0.16 * S, 0.46), 0.044 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const winchRatchet = makeMesh('winch_ratchet_gear', ratchetGeo, matWheelIron);
    winchRatchet.position.set(L.beamX - 0.16 * S, 0, 0);
    winchPivot.add(winchRatchet);
    ratchetGeo.dispose();

    // Hand crank spokes on both ends of winch axle
    const spokeBarGeo = makeRoundedBox(0.055 * S, 0.62 * S, 0.055 * S, 0.012 * S, 1, 2.4);
    const gripHandleGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.036 * S, 0.08 * S], [0.028 * S, 0.16 * S], [0, 0.16 * S]], 10);
    gripHandleGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bar1 = makeMesh(`winch_crank_a_${tag}`, spokeBarGeo, matWheelWood);
        bar1.position.set(sgn * (L.beamX + 0.14 * S), 0, 0);
        const bar2 = makeMesh(`winch_crank_b_${tag}`, spokeBarGeo, matWheelWood);
        bar2.position.set(sgn * (L.beamX + 0.14 * S), 0, 0);
        bar2.rotation.x = Math.PI * 0.5;
        winchPivot.add(bar1, bar2);

        for (let h = 0; h < 4; h++) {
            const ang = h * Math.PI * 0.5;
            const handle = makeMesh(`winch_handle_${tag}_${h + 1}`, gripHandleGeo, matWheelBronze);
            handle.position.set(sgn * (L.beamX + 0.16 * S), Math.cos(ang) * 0.27 * S, Math.sin(ang) * 0.27 * S);
            if (sgn < 0) handle.rotation.y = Math.PI;
            winchPivot.add(handle);
        }
    }
    spokeBarGeo.dispose();
    gripHandleGeo.dispose();

    // Taut draw-rope analytically linking winch drum to throwing arm hook
    const hookWorldY = L.torsionY + hookY * Math.cos(L.armRestRotX) - hookZ * Math.sin(L.armRestRotX);
    const hookWorldZ = L.torsionZ + hookY * Math.sin(L.armRestRotX) + hookZ * Math.cos(L.armRestRotX);
    makeStrutBetween(
        'winch_draw_rope',
        [0, L.winchY + L.rWinch * 0.85, L.winchZ],
        [0, hookWorldY, hookWorldZ],
        0.022 * S, matRope, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
    );

    // 6. Optional Front Armored Mantelet Shield (Structure Knob)
    if (hasFrontShield) {
        const shieldW = L.beamX * 2.28;
        const shieldH = 1.12 * S;
        const shieldZ = L.frontBeamZ + 0.24 * S;
        const shieldY = L.deckTopY + shieldH * 0.44;
        const shieldBoard = markNamedPart(makeMesh('front_mantelet_shield', bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.10 * S, 0.022 * S, 2, 2.35)), matWood));
        shieldBoard.position.set(0, shieldY, shieldZ);
        shieldBoard.rotation.x = -0.16;
        chassisPivot.add(shieldBoard);

        const trimBarGeo = makeRoundedBox(shieldW + 0.04 * S, 0.08 * S, 0.125 * S, 0.014 * S, 1, 2.5);
        for (const [bTag, dy] of [['top', shieldH * 0.45], ['bot', -shieldH * 0.45]]) {
            const bar = makeMesh(`shield_iron_trim_${bTag}`, trimBarGeo, matIron);
            bar.position.set(0, shieldY + dy * Math.cos(-0.16), shieldZ - dy * Math.sin(-0.16));
            bar.rotation.x = -0.16;
            chassisPivot.add(bar);
        }
        trimBarGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `shield_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.beamX * 0.72, L.deckTopY - 0.02 * S, L.frontBeamZ - 0.16 * S],
                [sgn * L.beamX * 0.72, shieldY + 0.16 * S, shieldZ - 0.04 * S],
                0.055 * S, matWoodDark, { embed: 0.02 * S, parent: chassisPivot }
            );
        }

        const matCrest = makeCanvasDecal('mat_onager_shield_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.cloth, primaryColor: pal.bronze, accentColor: '#FFF6E5', transparentBg: true
            });
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('LEGIO IX', w * 0.5, h * 0.88, w * 0.72);
        }, { width: 512, height: 512, roughness: 0.55, metalness: 0.15 });
        mountSurfaceDecal('onager_shield_crest', shieldBoard, matCrest, [0.84 * S, 0.76 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: chassisPivot
        });
    }

    // 7. Hero Asymmetry: Left Spare Boulder Crate, Right Brazier Lantern & Left War Pennant
    const crateZ = -L.len * 0.04;
    const crateX = L.beamX + 0.04 * S;
    const crateBox = markNamedPart(makeMesh('side_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.58 * S, 0.018 * S, 2, 2.4)), matWoodDark));
    crateBox.position.set(crateX, L.deckTopY + 0.11 * S, crateZ);
    chassisPivot.add(crateBox);

    const spareGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder * 0.72, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.5, seed: 19 })));
    for (const [idx, dz] of [[-0.14 * S], [0.14 * S]].map((v, i) => [i, v[0]])) {
        const sb = makeMesh(`spare_boulder_${idx + 1}`, spareGeo, matStone);
        sb.position.set(crateX, L.deckTopY + 0.28 * S, crateZ + dz);
        chassisPivot.add(sb);
    }
    spareGeo.dispose();

    // Right-side forged-iron brazier lantern on A-frame upright
    const jibArm = makeStrutBetween(
        'brazier_jib_arm',
        [-L.beamX - 0.08 * S, L.archTopY - 0.36 * S, L.archZ],
        [-L.beamX - 0.34 * S, L.archTopY - 0.30 * S, L.archZ],
        0.024 * S, matIron, { embed: 0.02 * S, parent: chassisPivot }
    );
    const brazierPot = markNamedPart(makeMesh('side_brazier_basket', makeLatheProfile([
        [0, 0], [0.09 * S, 0.02 * S], [0.13 * S, 0.14 * S], [0.11 * S, 0.16 * S], [0.07 * S, 0.06 * S], [0, 0.05 * S]
    ], 12), matIron));
    brazierPot.position.set(-L.beamX - 0.32 * S, L.archTopY - 0.52 * S, L.archZ);
    const brazierChain = makeStrutBetween(
        'brazier_chain',
        [-L.beamX - 0.32 * S, L.archTopY - 0.30 * S, L.archZ],
        [-L.beamX - 0.32 * S, L.archTopY - 0.39 * S, L.archZ],
        0.012 * S, matIron, { embed: 0.015 * S, parent: chassisPivot }
    );
    const brazierEmber = makeMesh('side_brazier_ember', makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, seed: 53 }), matFire, false);
    brazierEmber.position.set(-L.beamX - 0.32 * S, L.archTopY - 0.40 * S, L.archZ);
    chassisPivot.add(brazierPot, brazierEmber);
    void jibArm;
    void brazierChain;

    // Left-side regimental war pennant on A-frame upright
    const mastTopY = L.archTopY + 0.92 * S;
    makeStrutBetween(
        'pennant_mast',
        [L.beamX, L.archTopY - 0.10 * S, L.archZ],
        [L.beamX, mastTopY, L.archZ],
        0.024 * S, matWoodDark, { embed: 0.03 * S, parent: chassisPivot }
    );
    const finial = makeMesh('pennant_finial', makeLatheProfile([[0, 0], [0.042 * S, 0.04 * S], [0.022 * S, 0.12 * S], [0, 0.18 * S]], 10), matBronze);
    finial.position.set(L.beamX, mastTopY - 0.01 * S, L.archZ);
    const pennantGeo = makeSubdividedSheet(0.32 * S, 0.72 * S, 0.014 * S, {
        segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.25, curveZ: -0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
    });
    const pennant = markNamedPart(makeMesh('war_pennant_flag', pennantGeo, matCloth));
    pennant.position.set(L.beamX + 0.02 * S, mastTopY - 0.10 * S, L.archZ);
    pennant.rotation.set(0, -Math.PI * 0.5, 0.12);
    pennant.receiveShadow = false;
    chassisPivot.add(finial, pennant);
    pennantGeo.dispose();

    // 8. Heavy Iron-Bound Spoked Siege Wheels & Axles (Geometry-local X axle -> aoAxis: 'radial_x')
    const ironTireGeo = makeLatheProfile([
        [L.rWheel - 0.042 * S, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.46],
        [L.rWheel, L.wheelW * 0.46], [L.rWheel - 0.042 * S, L.wheelW * 0.5],
        [L.rWheel - 0.048 * S, L.wheelW * 0.46], [L.rWheel - 0.048 * S, -L.wheelW * 0.46],
        [L.rWheel - 0.042 * S, -L.wheelW * 0.5]
    ], 22);
    ironTireGeo.rotateZ(Math.PI * 0.5);

    const woodRimGeo = makeLatheProfile([
        [L.rWheel - 0.135 * S, -L.wheelW * 0.46], [L.rWheel - 0.042 * S, -L.wheelW * 0.46],
        [L.rWheel - 0.042 * S, L.wheelW * 0.46], [L.rWheel - 0.135 * S, L.wheelW * 0.46],
        [L.rWheel - 0.135 * S, -L.wheelW * 0.46]
    ], 22);
    woodRimGeo.rotateZ(Math.PI * 0.5);

    const naveHubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.68], [0.12 * S, -L.wheelW * 0.68], [0.155 * S, -L.wheelW * 0.35],
        [0.155 * S, L.wheelW * 0.35], [0.12 * S, L.wheelW * 0.68], [0, L.wheelW * 0.68]
    ], 14);
    naveHubGeo.rotateZ(Math.PI * 0.5);

    const capBoltGeo = makeLatheProfile([[0, -0.04 * S], [0.068 * S, -0.04 * S], [0.056 * S, 0.05 * S], [0, 0.06 * S]], 10);
    capBoltGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(L.wheelW * 0.44, L.rWheel * 1.66, 0.068 * S, 0.012 * S, 1, 2.4);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_beam_${axleTag}`,
            [-L.trackHalfW, L.rWheel, zPos],
            [L.trackHalfW, L.rWheel, zPos],
            0.072 * S, matWoodDark, { embed: 0.02 * S, radialSeg: 10, parent: chassisPivot }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, ironTireGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, woodRimGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, naveHubGeo, matWheelIron));

            const hubCap = makeMesh(`wheel_cap_${axleTag}${side}`, capBoltGeo, matWheelBronze);
            hubCap.position.set(sgn * (L.wheelW * 0.68), 0, 0);
            if (sgn < 0) hubCap.rotation.y = Math.PI;
            wPivot.add(hubCap);

            for (let sp = 0; sp < 4; sp++) {
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${sp + 1}`, spokeGeo, matWheelWood);
                spoke.rotation.x = sp * (Math.PI * 0.25);
                wPivot.add(spoke);
            }
        }
    }
    ironTireGeo.dispose();
    woodRimGeo.dispose();
    naveHubGeo.dispose();
    capBoltGeo.dispose();
    spokeGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckTopY + 0.04 * S, L.rearBeamZ - 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', armOffset, [0, L.armLen + 0.18 * S, 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(chassisPivot, { name: 'col_onager_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_onager_arm', type: 'box', parentNode: armOffset,
        center: [0, L.armLen * 0.55, 0], halfExtents: [0.30 * S, L.armLen * 0.56, 0.32 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}