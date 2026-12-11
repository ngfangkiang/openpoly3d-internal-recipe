// Asset: siege_catapult_frame | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'siege_catapult_frame',
    name: 'Siege Catapult Frame',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.0,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['siege_engine', 'rotary_machinery', 'equippable_sockets', 'customizable_colorway'],
    sceneTags: ['catapult', 'siege', 'medieval', 'war_machine', 'timber', 'kingdom', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    socketDescriptions: {
        turret_muzzle: 'Throwing arm sling cup center for mounting stone boulders or fiery projectile VFX',
        slot_1: 'Right-side timber ammo rack for staging spare boulders or siege supplies'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'royal_oak',
            options: ['royal_oak', 'iron_siege', 'crimson_vanguard']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        frameWidth: {
            type: 'number',
            group: 'proportion',
            default: 1.85,
            min: 1.55,
            max: 2.15,
            step: 0.15
        },
        hasSiegeKit: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        armTension: {
            type: 'number',
            group: 'state',
            default: 0.2,
            min: 0.0,
            max: 1.0,
            step: 0.1
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Royal Oak Siege Catapult',
            values: { colorway: 'royal_oak', accentColor: '', frameWidth: 1.85, hasSiegeKit: true, armTension: 0.2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sled Frame',
            values: { colorway: 'iron_siege', accentColor: '', frameWidth: 1.55, hasSiegeKit: false, armTension: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Vanguard Engine',
            values: { colorway: 'crimson_vanguard', accentColor: '', frameWidth: 2.15, hasSiegeKit: true, armTension: 0.6, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Siege Fire-Pot',
            values: { colorway: 'royal_oak', accentColor: '#FF9E2C', frameWidth: 1.85, hasSiegeKit: true, armTension: 0.8, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Bare Timber Frame',
            values: { colorway: 'crimson_vanguard', accentColor: '#FF3B6B', frameWidth: 2.00, hasSiegeKit: false, armTension: 0.4, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'siege_boulder_stack',
        'medieval_wooden_mantlet',
        'castle_battering_ram',
        'medieval_camp_brazier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCogPoints,
        makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_siege', 'crimson_vanguard'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameWidth = clamp(options.frameWidth, 1.55, 2.15, 1.85);
    const hasSiegeKit = options.hasSiegeKit !== undefined ? Boolean(options.hasSiegeKit) : true;
    const armTension = clamp(options.armTension, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, frameWidth, hasSiegeKit, armTension, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { oak: '#8E5E36', darkOak: '#5D3B20', iron: '#383F48', brass: '#D4A24C', leather: '#5E3820', rope: '#C8AE82', stone: '#7C848F', banner: '#2F5FA8', glow: '#FF9E2C' },
        iron_siege: { oak: '#6E523A', darkOak: '#443225', iron: '#2E343D', brass: '#B8A074', leather: '#4B3224', rope: '#B49E7A', stone: '#6D747E', banner: '#4E5866', glow: '#FF7A28' },
        crimson_vanguard: { oak: '#7B462B', darkOak: '#4C2919', iron: '#343A42', brass: '#E2B44B', leather: '#632B26', rope: '#D1B98E', stone: '#787D86', banner: '#A82E3A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 0.36 * S;
    const skidH = 0.16 * S;
    const chassisY = hasSiegeKit ? 0.32 * S : 0.14 * S;
    const beamT = 0.20 * S;
    const frameW = frameWidth * S;
    const frameL = 2.86 * S;
    const railX = frameW * 0.5 - beamT * 0.5;
    const zFront = frameL * 0.40;
    const zRear = -frameL * 0.40;
    const zUpright = 0.52 * S;
    const zTorsion = 0.16 * S;
    const zWindlass = -frameL * 0.34;
    const crossbarY = chassisY + 1.56 * S;
    const yTorsion = chassisY + beamT + 0.16 * S;
    const yWindlass = chassisY + beamT + 0.26 * S;
    const armLen = 1.66 * S;

    const L = strictLayout({
        S, frameW, frameL, beamT, railX, chassisY, skidH,
        rWheel, rDrum: 0.13 * S, rRatchet: 0.23 * S, rTorsion: 0.125 * S, rBoulder: 0.19 * S,
        zFront, zRear, zUpright, zTorsion, zWindlass,
        crossbarY, yTorsion, yWindlass, armLen,
        wheelW: 0.15 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matOak = makeMat('mat_catapult_oak', 'wood_natural', { color: pal.oak, roughness: 0.76, metalness: 0.03, weathering: 'subtle' });
    const matDarkOak = makeMat('mat_catapult_dark_oak', 'wood_natural', { color: pal.darkOak, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matIron = makeMat('mat_catapult_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle' });
    const matIronRotary = makeMat('mat_catapult_iron_rotary', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_catapult_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_catapult_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matRope = makeMat('mat_catapult_rope', 'cloth_accent', { color: pal.rope, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket', aoAxis: 'radial_x' });
    const matStone = makeMat('mat_catapult_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matEmber = makeMat('mat_catapult_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_catapult_oak) matByName.mat_catapult_oak.color.set(p.oak);
        if (matByName.mat_catapult_dark_oak) matByName.mat_catapult_dark_oak.color.set(p.darkOak);
        if (matByName.mat_catapult_iron) matByName.mat_catapult_iron.color.set(p.iron);
        if (matByName.mat_catapult_iron_rotary) matByName.mat_catapult_iron_rotary.color.set(p.iron);
        if (matByName.mat_catapult_brass) matByName.mat_catapult_brass.color.set(p.brass);
        if (matByName.mat_catapult_leather) matByName.mat_catapult_leather.color.set(p.leather);
        if (matByName.mat_catapult_rope) matByName.mat_catapult_rope.color.set(p.rope);
        if (matByName.mat_catapult_stone) matByName.mat_catapult_stone.color.set(p.stone);
        if (matByName.mat_catapult_ember) {
            matByName.mat_catapult_ember.color.set(g);
            setDayEmissive(matByName.mat_catapult_ember, g, 0.32);
            setNightEmissive(matByName.mat_catapult_ember, g, 1.65);
        }
    });

    // ---- 1. Main Longitudinal Timber Rails & Crossbeams ----
    const railGeo = makeRoundedBox(L.beamT, L.beamT, L.frameL, 0.028 * S, 2, L.smooth);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamT + 0.024 * S, L.beamT + 0.024 * S, 0.14 * S, 0.016 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`catapult_rail_${sideTag}`, railGeo, matOak));
        rail.position.set(sgn * L.railX, L.chassisY + L.beamT * 0.5, 0);
        animGroup.add(rail);

        for (const sz of [-1, 1]) {
            const cap = makeMesh(`rail_iron_cap_${sideTag}_${sz > 0 ? 'f' : 'b'}`, capGeo, matIron);
            cap.position.set(sgn * L.railX, L.chassisY + L.beamT * 0.5, sz * (L.frameL * 0.5 - 0.08 * S));
            animGroup.add(cap);

            const riv = makeMesh(`rail_cap_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sgn * (L.railX + L.beamT * 0.5 + 0.012 * S), L.chassisY + L.beamT * 0.5, sz * (L.frameL * 0.5 - 0.08 * S));
            animGroup.add(riv);
        }
    }
    railGeo.dispose(); capGeo.dispose();

    const crossSpan = L.frameW - L.beamT * 1.3;
    const crossGeo = makeRoundedBox(crossSpan, L.beamT * 0.86, L.beamT * 0.88, 0.022 * S, 2, L.smooth);
    for (const [ci, cz] of [[1, L.zFront], [2, 0.14 * S], [3, L.zRear]]) {
        const cross = makeMesh(`catapult_crossbeam_${ci}`, crossGeo, matDarkOak);
        cross.position.set(0, L.chassisY + L.beamT * 0.5, cz);
        animGroup.add(cross);
    }
    crossGeo.dispose();

    const deckPlankGeo = makeRoundedBox(crossSpan - 0.08 * S, 0.052 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    for (let pi = 0; pi < 3; pi++) {
        const plank = makeMesh(`rear_deck_plank_${pi + 1}`, deckPlankGeo, matOak);
        plank.position.set(0, L.chassisY + L.beamT * 0.90, L.zRear + 0.08 * S + pi * 0.27 * S);
        plank.rotation.z = (rand() - 0.5) * 0.02;
        animGroup.add(plank);
    }
    deckPlankGeo.dispose();

    // ---- 2. A-Frame Uprights, Diagonal Buttresses & Crossbar Stop ----
    const uprightH = L.crossbarY - (L.chassisY + L.beamT * 0.65);
    const uprightGeo = makeRoundedBox(L.beamT * 0.90, uprightH, L.beamT * 1.06, 0.024 * S, 2, L.smooth);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamT + 0.028 * S, 0.16 * S, L.beamT + 0.04 * S, 0.016 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`aframe_upright_${sideTag}`, uprightGeo, matOak));
        post.position.set(sgn * L.railX, L.chassisY + L.beamT * 0.65 + uprightH * 0.5, L.zUpright);
        animGroup.add(post);

        const baseGusset = makeMesh(`upright_base_iron_${sideTag}`, gussetGeo, matIron);
        baseGusset.position.set(sgn * L.railX, L.chassisY + L.beamT * 0.95, L.zUpright);
        animGroup.add(baseGusset);

        makeStrutBetween(
            `aframe_front_brace_${sideTag}`,
            [sgn * L.railX, L.chassisY + L.beamT * 0.55, L.zFront - 0.06 * S],
            [sgn * L.railX, L.crossbarY - 0.16 * S, L.zUpright + 0.04 * S],
            [0.068 * S, 0.062 * S],
            matDarkOak,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `aframe_rear_brace_${sideTag}`,
            [sgn * L.railX, L.chassisY + L.beamT * 0.55, -0.58 * S],
            [sgn * L.railX, L.crossbarY - 0.14 * S, L.zUpright - 0.04 * S],
            [0.072 * S, 0.064 * S],
            matDarkOak,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }
    uprightGeo.dispose(); gussetGeo.dispose();

    const crossbar = markNamedPart(makeMesh(
        'catapult_stop_crossbar',
        makeRoundedBox(L.frameW + 0.24 * S, 0.24 * S, 0.26 * S, 0.032 * S, 2, L.smooth),
        matOak
    ));
    crossbar.position.set(0, L.crossbarY, L.zUpright);
    animGroup.add(crossbar);

    const crossBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.265 * S, 0.285 * S, 0.016 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const band = makeMesh(`crossbar_iron_band_${sgn > 0 ? 'l' : 'r'}`, crossBandGeo, matIron);
        band.position.set(sgn * L.railX, L.crossbarY, L.zUpright);
        animGroup.add(band);

        const boss = makeMesh(`crossbar_brass_stud_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        boss.position.set(sgn * (L.frameW * 0.5 + 0.12 * S), L.crossbarY, L.zUpright);
        animGroup.add(boss);
    }
    crossBandGeo.dispose();

    const bumperPad = markNamedPart(makeMesh(
        'crossbar_leather_bumper',
        makeRoundedBox(0.56 * S, 0.22 * S, 0.11 * S, 0.036 * S, 2, 2.3),
        matLeather
    ));
    bumperPad.position.set(0, L.crossbarY - 0.02 * S, L.zUpright - 0.15 * S);
    animGroup.add(bumperPad);

    const heraldryMat = makeCanvasDecal('mat_catapult_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.darkOak,
            primaryColor: pal.brass,
            accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('crossbar_heraldry_plaque', crossbar, heraldryMat, [0.32 * S, 0.20 * S], {
        face: '+z',
        offsetUV: [0, 0],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // ---- 3. Torsion Rope Skein & Bearing Housings ----
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamT + 0.04 * S, 0.30 * S, 0.32 * S, 0.022 * S, 2, 2.5));
    const capstanGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.065 * S, 0.06 * S],
        [0.065 * S, 0.12 * S], [0.09 * S, 0.13 * S], [0.09 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const bearing = makeMesh(`torsion_bearing_${sideTag}`, bearingGeo, matIron);
        bearing.position.set(sgn * L.railX, L.yTorsion, L.zTorsion);
        animGroup.add(bearing);

        const capstan = makeMesh(`torsion_capstan_${sideTag}`, capstanGeo, matBrass);
        capstan.rotation.z = -sgn * Math.PI * 0.5;
        capstan.position.set(sgn * (L.railX + L.beamT * 0.5 + 0.01 * S), L.yTorsion, L.zTorsion);
        animGroup.add(capstan);
    }
    bearingGeo.dispose(); capstanGeo.dispose();

    const skeinHalfSpan = L.railX - L.beamT * 0.38;
    const skeinPts = [[0, -skeinHalfSpan]];
    const skeinSteps = 12;
    for (let i = 0; i <= skeinSteps; i++) {
        const t = i / skeinSteps;
        const y = -skeinHalfSpan + t * skeinHalfSpan * 2;
        const rib = 1.0 + 0.09 * Math.sin(t * Math.PI * 10);
        skeinPts.push([L.rTorsion * rib, y]);
    }
    skeinPts.push([0, skeinHalfSpan]);
    const skeinGeo = makeLatheProfile(skeinPts, 14);
    skeinGeo.rotateZ(Math.PI * 0.5);
    const torsionSkein = markNamedPart(makeMesh('torsion_rope_skein', skeinGeo, matRope));
    torsionSkein.position.set(0, L.yTorsion, L.zTorsion);
    animGroup.add(torsionSkein);
    skeinGeo.dispose();

    // ---- 4. Articulated Throwing Arm (barrel_pitch_pivot) ----
    const dzBumper = (L.zUpright - 0.205 * S) - L.zTorsion;
    const dyBumper = L.crossbarY - L.yTorsion;
    const restAngleX = Math.atan2(Math.max(0.06 * S, dzBumper - 0.075 * S), dyBumper);
    const cockedAngleX = -0.82;
    const armTiltRad = restAngleX + armTension * (cockedAngleX - restAngleX);

    const armPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', animGroup, [0, L.yTorsion, L.zTorsion], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-55, 12] },
        defaultOpenRatio: armTension
    }));
    const armOffset = makeOffsetGroup(armPivot, 'arm_tension_offset', { rot: [armTiltRad, 0, 0] });

    const armCollarBase = makeMesh('arm_torsion_sleeve', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matIron);
    armCollarBase.position.set(0, 0.02 * S, 0);
    armOffset.add(armCollarBase);

    const armBeam = markNamedPart(makeMesh(
        'catapult_throwing_arm',
        makeRoundedBox(0.15 * S, L.armLen, 0.15 * S, 0.024 * S, 2, L.smooth, 0.78),
        matOak
    ));
    armBeam.position.set(0, L.armLen * 0.5, 0);
    armOffset.add(armBeam);

    const armBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.075 * S, 0.168 * S, 0.014 * S, 1, 2.5));
    for (const [bi, frac] of [[1, 0.30], [2, 0.58], [3, 0.84]]) {
        const sc = 1.0 - frac * 0.18;
        const band = makeMesh(`arm_iron_band_${bi}`, armBandGeo, matIron);
        band.scale.set(sc, 1, sc);
        band.position.set(0, L.armLen * frac, 0);
        armOffset.add(band);
    }
    armBandGeo.dispose();

    const pullRing = makeMesh('arm_pull_ring', new THREE.TorusGeometry(0.055 * S, 0.014 * S, 8, 14), matBrass);
    pullRing.rotation.y = Math.PI * 0.5;
    pullRing.position.set(0, L.armLen * 0.78, -0.095 * S);
    armOffset.add(pullRing);

    const cupGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0.01 * S], [0.22 * S, 0.07 * S], [0.26 * S, 0.18 * S],
        [0.24 * S, 0.21 * S], [0.21 * S, 0.20 * S], [0.18 * S, 0.09 * S], [0.08 * S, 0.05 * S], [0, 0.045 * S]
    ], 16);
    const cupMesh = markNamedPart(makeMesh('catapult_throwing_cup', cupGeo, matDarkOak));
    cupMesh.position.set(0, L.armLen - 0.03 * S, -0.05 * S);
    cupMesh.rotation.x = -0.35;
    armOffset.add(cupMesh);
    cupGeo.dispose();

    const cupRim = makeMesh('throwing_cup_iron_rim', new THREE.TorusGeometry(0.245 * S, 0.018 * S, 8, 18), matIron);
    cupRim.rotation.x = Math.PI * 0.5 - 0.35;
    cupRim.position.set(0, L.armLen + 0.15 * S, -0.115 * S);
    armOffset.add(cupRim);

    if (hasSiegeKit) {
        const loadedBoulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
            wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.05, scaleY: 0.94, scaleZ: 1.02, seed: 19
        })));
        const loadedBoulder = markNamedPart(makeMesh('catapult_loaded_boulder', loadedBoulderGeo, matStone));
        loadedBoulder.position.set(0, L.armLen + 0.16 * S, -0.11 * S);
        armOffset.add(loadedBoulder);
        loadedBoulderGeo.dispose();
    }

    // ---- 5. Rear Windlass Winch & Ratchet Gear (gear_pivot) ----
    const stanchionH = (L.yWindlass - (L.chassisY + L.beamT * 0.7)) + 0.18 * S;
    const stanchionGeo = makeRoundedBox(0.16 * S, stanchionH, 0.22 * S, 0.022 * S, 2, L.smooth);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const st = makeMesh(`windlass_stanchion_${sideTag}`, stanchionGeo, matDarkOak);
        st.position.set(sgn * L.railX, L.chassisY + L.beamT * 0.7 + stanchionH * 0.5, L.zWindlass);
        animGroup.add(st);
    }
    stanchionGeo.dispose();

    const pawl = makeMesh('windlass_ratchet_pawl', bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.055 * S, 0.22 * S, 0.010 * S, 1, 2.5)), matBrass);
    pawl.position.set(L.railX - L.beamT * 0.72, L.yWindlass + L.rRatchet + 0.025 * S, L.zWindlass - 0.06 * S);
    pawl.rotation.x = 0.28;
    animGroup.add(pawl);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.yWindlass, L.zWindlass], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumHalfLen = L.railX + L.beamT * 0.82;
    const drumGeo = makeLatheProfile([
        [0, -drumHalfLen], [0.065 * S, -drumHalfLen], [0.065 * S, -L.railX + 0.16 * S],
        [L.rDrum, -L.railX + 0.16 * S], [L.rDrum * 1.06, 0],
        [L.rDrum, L.railX - 0.16 * S], [0.065 * S, L.railX - 0.16 * S],
        [0.065 * S, drumHalfLen], [0, drumHalfLen]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('windlass_rope_drum', drumGeo, matRope)));
    drumGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rRatchet, L.rRatchet * 0.78, 0.44),
        0.055 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const spokeGeo = makeRoundedBox(0.045 * S, 0.56 * S, 0.045 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const rGear = makeMesh(`windlass_ratchet_gear_${sideTag}`, ratchetGeo, matIronRotary);
        rGear.position.set(sgn * (L.railX - L.beamT * 0.72), 0, 0);
        gearPivot.add(rGear);

        for (let si = 0; si < 2; si++) {
            const sp = makeMesh(`windlass_handspoke_${sideTag}_${si + 1}`, spokeGeo, matDarkOak);
            sp.position.set(sgn * (L.railX + L.beamT * 0.68), 0, 0);
            sp.rotation.x = si * Math.PI * 0.5;
            gearPivot.add(sp);
        }
    }
    ratchetGeo.dispose(); spokeGeo.dispose();

    // ---- 6. Structure Variant: Wheels + Asymmetric Siege Kit OR Sled Skids ----
    if (hasSiegeKit) {
        const axleZList = [L.frameL * 0.30, -L.frameL * 0.30];
        const axleSpan = L.frameW + 0.38 * S;
        const axleGeo = makeRoundedBox(axleSpan, 0.12 * S, 0.12 * S, 0.020 * S, 1, 2.5);
        const rimTireGeo = new THREE.TorusGeometry(L.rWheel - 0.025 * S, 0.032 * S, 8, 20);
        rimTireGeo.rotateY(Math.PI * 0.5);
        const felloeGeo = new THREE.TorusGeometry(L.rWheel - 0.068 * S, 0.046 * S, 8, 18);
        felloeGeo.rotateY(Math.PI * 0.5);
        const hubGeo = makeLatheProfile([
            [0, -0.095 * S], [0.095 * S, -0.095 * S], [0.115 * S, -0.05 * S],
            [0.115 * S, 0.05 * S], [0.095 * S, 0.095 * S], [0, 0.095 * S]
        ], 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        const wSpokeGeo = makeRoundedBox(0.052 * S, (L.rWheel - 0.06 * S) * 2, 0.058 * S, 0.010 * S, 1, 2.5);
        const wheelX = L.railX + L.beamT * 0.5 + L.wheelW * 0.5 + 0.045 * S;

        for (const [ai, az] of axleZList.entries()) {
            const axleTag = ai === 0 ? 'f' : 'r';
            const axle = makeMesh(`catapult_axle_${axleTag}`, axleGeo, matDarkOak);
            axle.position.set(0, L.rWheel, az);
            animGroup.add(axle);

            for (const sgn of [-1, 1]) {
                const sideTag = sgn > 0 ? 'l' : 'r';
                const wGroup = makeGroup(`catapult_wheel_${axleTag}_${sideTag}`);
                wGroup.position.set(sgn * wheelX, L.rWheel, az);
                wGroup.add(makeMesh(`wheel_tire_${axleTag}_${sideTag}`, rimTireGeo, matIronRotary));
                wGroup.add(makeMesh(`wheel_felloe_${axleTag}_${sideTag}`, felloeGeo, matOak));
                wGroup.add(makeMesh(`wheel_hub_${axleTag}_${sideTag}`, hubGeo, matIronRotary));
                for (let k = 0; k < 3; k++) {
                    const sp = makeMesh(`wheel_spoke_${axleTag}_${sideTag}_${k + 1}`, wSpokeGeo, matDarkOak);
                    sp.rotation.x = (k * Math.PI) / 3;
                    wGroup.add(sp);
                }
                const pin = makeMesh(`wheel_linchpin_${axleTag}_${sideTag}`, rivetGeo, matBrass);
                pin.position.set(sgn * 0.105 * S, 0, 0);
                wGroup.add(pin);
                animGroup.add(wGroup);
            }
        }
        axleGeo.dispose(); rimTireGeo.dispose(); felloeGeo.dispose(); hubGeo.dispose(); wSpokeGeo.dispose();

        // Hero Asymmetric Accent #1 (Left +X): Hanging Iron Fire Brazier
        const brazierX = L.railX + 0.34 * S;
        const craneY = L.crossbarY - 0.18 * S;
        makeStrutBetween('brazier_crane_arm', [L.railX + 0.04 * S, craneY, L.zUpright], [brazierX + 0.06 * S, craneY + 0.04 * S, L.zUpright], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('brazier_crane_strut', [L.railX + 0.06 * S, craneY - 0.24 * S, L.zUpright], [brazierX - 0.06 * S, craneY + 0.01 * S, L.zUpright], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const bowlY = craneY - 0.34 * S;
        for (const dz of [-0.09 * S, 0.09 * S]) {
            makeStrutBetween(`brazier_chain_${dz > 0 ? 'f' : 'b'}`, [brazierX, craneY + 0.03 * S, L.zUpright + dz * 0.4], [brazierX, bowlY + 0.08 * S, L.zUpright + dz], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const brazierGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0.01 * S], [0.15 * S, 0.09 * S], [0.16 * S, 0.15 * S],
            [0.135 * S, 0.15 * S], [0.12 * S, 0.08 * S], [0, 0.05 * S]
        ], 12);
        const brazierBowl = markNamedPart(makeMesh('hanging_fire_brazier', brazierGeo, matIron));
        brazierBowl.position.set(brazierX, bowlY - 0.06 * S, L.zUpright);
        animGroup.add(brazierBowl);
        brazierGeo.dispose();

        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.105 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 31 })));
        const emberCore = makeMesh('brazier_ember_core', emberGeo, matEmber, false);
        emberCore.position.set(brazierX, bowlY + 0.05 * S, L.zUpright);
        animGroup.add(emberCore);
        emberGeo.dispose();

        // Hero Asymmetric Accent #2 (Right -X): Timber Ammo Cradle + 2 Spare Boulders
        const rackX = -(L.railX + L.beamT * 0.5 + 0.22 * S);
        const rackY = L.chassisY + 0.18 * S;
        const ammoTray = markNamedPart(makeMesh('side_ammo_rack', makeRoundedBox(0.38 * S, 0.08 * S, 0.88 * S, 0.018 * S, 2, 2.5), matDarkOak));
        ammoTray.position.set(rackX, rackY, -0.04 * S);
        animGroup.add(ammoTray);

        for (const dz of [-0.30 * S, 0.22 * S]) {
            makeStrutBetween(`ammo_rack_bracket_${dz > 0 ? 'f' : 'b'}`, [-L.railX, L.chassisY + 0.04 * S, dz], [rackX - 0.12 * S, rackY - 0.02 * S, dz], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }
        const spareGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder * 0.88, { wSeg: 10, hSeg: 8, amp: 0.15, freq: 2.5, seed: 43 })));
        for (const [si, sz] of [[1, -0.24 * S], [2, 0.16 * S]]) {
            const b = makeMesh(`spare_boulder_${si}`, spareGeo, matStone);
            b.position.set(rackX, rackY + L.rBoulder * 0.82, sz);
            b.rotation.set(si * 0.5, si * 1.1, 0.2);
            animGroup.add(b);
        }
        spareGeo.dispose();
    } else {
        // Sled Skids Configuration (Bare Frame Silhouette)
        const skidHalfL = L.frameL * 0.5 + 0.14 * S;
        const skidPts = [
            [-skidHalfL, 0],
            [skidHalfL - 0.24 * S, 0],
            [skidHalfL + 0.06 * S, L.skidH * 1.18],
            [skidHalfL - 0.08 * S, L.skidH * 1.32],
            [skidHalfL - 0.28 * S, L.skidH],
            [-skidHalfL + 0.06 * S, L.skidH],
            [-skidHalfL - 0.04 * S, L.skidH * 0.45]
        ];
        const skidGeo = makeBeveledExtrude(skidPts, L.beamT * 1.12, 0.018 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 1 });
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const skid = markNamedPart(makeMesh(`catapult_sled_skid_${sideTag}`, skidGeo, matDarkOak));
            skid.position.set(sgn * L.railX, 0, 0);
            animGroup.add(skid);
        }
        skidGeo.dispose();

        // Compact Frame Lantern on Left Upright for Night Mode Readability
        const lanternX = L.railX + 0.24 * S;
        const lanternY = L.crossbarY - 0.36 * S;
        makeStrutBetween('frame_lantern_hook', [L.railX + 0.04 * S, lanternY + 0.18 * S, L.zUpright], [lanternX, lanternY + 0.18 * S, L.zUpright], 0.020 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const lanternCore = makeMesh('frame_lantern_core', makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.02 * S, 1, 2.5), matEmber, false);
        lanternCore.position.set(lanternX, lanternY + 0.06 * S, L.zUpright);
        const lanternCap = makeMesh('frame_lantern_cap', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.03 * S, 0.07 * S], [0, 0.075 * S]], 8), matIron);
        lanternCap.position.set(lanternX, lanternY + 0.13 * S, L.zUpright);
        animGroup.add(lanternCore, lanternCap);
    }
    rivetGeo.dispose();

    // ---- 7. Sockets & Colliders ----
    addSocket('turret_muzzle', armOffset, [0, L.armLen + 0.16 * S, -0.11 * S], [0, 0, 0], {
        accepts: ['projectile', 'vfx_muzzle']
    });
    addSocket('slot_1', animGroup, [-(L.railX + L.beamT * 0.5 + 0.22 * S), L.chassisY + 0.24 * S, -0.04 * S], [0, 0, 0], {
        accepts: ['projectile', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_catapult_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(armOffset, { name: 'col_catapult_arm', type: 'box', parentNode: armOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}