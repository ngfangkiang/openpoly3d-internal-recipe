// Asset: iron_sabaton_foot_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'iron_sabaton_foot_armor',
    name: 'Iron Sabaton Foot Armor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_foot', 'articulated_lames', 'spinning_rowel_spur'],
    sceneTags: ['armor', 'sabaton', 'medieval', 'knight', 'wearable', 'iron'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'paladin_gilded', 'obsidian_dread'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.20, step: 0.05 },
        lameCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSpur: { type: 'boolean', group: 'structure', default: true },
        flexAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Knight', values: { colorway: 'forged_iron', fitClearance: 1.05, lameCount: 4, hasSpur: true, flexAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Footman', values: { colorway: 'forged_iron', fitClearance: 0.95, lameCount: 3, hasSpur: false, flexAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin Greave', values: { colorway: 'paladin_gilded', fitClearance: 1.20, lameCount: 5, hasSpur: true, flexAmount: 0.2, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Dread Knight Stride', values: { colorway: 'obsidian_dread', fitClearance: 1.10, lameCount: 4, hasSpur: true, flexAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tournament Articulated', values: { colorway: 'paladin_gilded', fitClearance: 1.00, lameCount: 5, hasSpur: false, flexAmount: 0.4, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['iron_gauntlet_hand_armor', 'paladin_great_helm', 'knight_pauldron_guard', 'aegis_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeCurvedPatch, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'paladin_gilded', 'obsidian_dread'], 'forged_iron');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.20, 1.05);
    const lameCount = clampInt(options.lameCount, 3, 5, 4);
    const hasSpur = options.hasSpur !== undefined ? Boolean(options.hasSpur) : true;
    const flexAmount = clamp(options.flexAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, fitClearance, lameCount, hasSpur, flexAmount, nightMode, scale: S });

    const PALETTES = {
        forged_iron: { iron: '#9AA6B4', darkIron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C', crestBg: '#3A414A' },
        paladin_gilded: { iron: '#C2CDD8', darkIron: '#4A5260', brass: '#E2B44F', leather: '#6E3236', glow: '#00E5FF', crestBg: '#2F6FD6' },
        obsidian_dread: { iron: '#434A54', darkIron: '#262A30', brass: '#B6833E', leather: '#3A241B', glow: '#FF3B6B', crestBg: '#2A1D24' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'paladin_knight' });
    const clr = evalWearableClearance('hat', { fitClearance, buildWidth: roleProfile.hostBuildWidth });
    const fitScale = fitClearance * (clr && clr.innerRx ? Math.max(0.95, Math.min(1.12, clr.innerRx / 0.165)) : 1.0);

    const L = strictLayout({
        S,
        fit: fitScale,
        lameCount,
        soleY: -0.108 * S,
        soleH: 0.024 * S,
        footW: 0.146 * S * fitScale,
        heelZ: -0.098 * S,
        ballZ: 0.082 * S,
        toeLen: 0.128 * S,
        rAnkleX: 0.062 * S * fitScale,
        rAnkleZ: 0.070 * S * fitScale,
        greaveTopY: 0.168 * S,
        rRondel: 0.036 * S,
        rRivet: 0.0085 * S,
        rRowel: 0.025 * S,
        rHobnail: 0.007 * S
    });

    const matIron = makeMat('mat_iron_plate', 'primary_surface', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_dark_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_leather_liner', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCavity = makeMat('mat_inner_cavity', 'stone_mineral', {
        color: '#1C1918', roughness: 0.90, metalness: 0.02
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.14,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_greave_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        if (matByName.mat_iron_plate) matByName.mat_iron_plate.color.set(p.iron);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.darkIron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_leather_liner) matByName.mat_leather_liner.color.set(p.leather);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(p.glow);
            setDayEmissive(matByName.mat_rune_core, p.glow, 0.20);
            setNightEmissive(matByName.mat_rune_core, p.glow, 1.45);
        }
    });

    // 1. Rear Sole, Heel Block & Inner Leather Boot Core
    const soleRear = markNamedPart(makeMesh('sole_rear_plate', makeRoundedBox(L.footW * 0.94, L.soleH, 0.185 * S, 0.008 * S, 2, 2.3), matDarkIron));
    soleRear.position.set(0, L.soleY + L.soleH * 0.5, -0.006 * S);
    animGroup.add(soleRear);

    const heelBlock = makeMesh('heel_lift_block', makeRoundedBox(L.footW * 0.84, 0.014 * S, 0.082 * S, 0.005 * S, 2, 2.2), matIron);
    heelBlock.position.set(0, L.soleY + 0.004 * S, -0.058 * S);
    animGroup.add(heelBlock);

    const soleWelt = makeMesh('sole_leather_welt', makeRoundedBox(L.footW * 0.90, 0.014 * S, 0.175 * S, 0.006 * S, 2, 2.4), matLeather);
    soleWelt.position.set(0, L.soleY + L.soleH + 0.005 * S, -0.005 * S);
    animGroup.add(soleWelt);

    const innerBoot = markNamedPart(makeMesh('inner_leather_boot', makeRoundedBox(L.footW * 0.78, 0.082 * S, 0.176 * S, 0.028 * S, 2, 2.5), matLeather));
    innerBoot.position.set(0, L.soleY + L.soleH + 0.044 * S, 0.002 * S);
    animGroup.add(innerBoot);

    const ankleShaft = makeMesh('inner_ankle_shaft', makeLatheProfile([
        [0, -0.045 * S], [L.rAnkleX * 0.94, -0.045 * S],
        [L.rAnkleX * 0.96, 0.040 * S], [L.rAnkleX * 1.04, 0.115 * S],
        [L.rAnkleX * 1.12, 0.132 * S], [L.rAnkleX * 0.98, 0.144 * S],
        [L.rAnkleX * 0.82, 0.132 * S], [0, 0.132 * S]
    ], 16, [1.0, 1.0, L.rAnkleZ / L.rAnkleX]), matLeather);
    ankleShaft.position.set(0, 0.0, -0.012 * S);
    animGroup.add(ankleShaft);

    const innerCavity = makeMesh('ankle_inner_cavity', makeLatheProfile([
        [0, 0.112 * S], [L.rAnkleX * 0.74, 0.112 * S],
        [L.rAnkleX * 0.78, 0.136 * S], [0, 0.136 * S]
    ], 14, [1.0, 1.0, L.rAnkleZ / L.rAnkleX]), matCavity);
    innerCavity.position.set(0, 0.004 * S, -0.012 * S);
    animGroup.add(innerCavity);

    // 2. Sculpted Heel Cup & Achilles Rear Guard (Back-3/4 Polish)
    const heelCup = markNamedPart(makeMesh('heel_cup_shell', makeCurvedPatch(L.footW * 1.12, 0.095 * S, 0.014 * S, 0.056 * S, 0.012 * S, { segX: 12, segY: 8, oval: 0.35 }), matIron));
    heelCup.position.set(0, L.soleY + L.soleH + 0.048 * S, L.heelZ - 0.004 * S);
    heelCup.rotation.y = Math.PI;
    animGroup.add(heelCup);

    const heelRimTrim = makeMesh('heel_cup_brass_rim', makeTaperedTube([
        [-L.footW * 0.48, L.soleY + L.soleH + 0.088 * S, -0.048 * S],
        [-L.footW * 0.42, L.soleY + L.soleH + 0.096 * S, L.heelZ + 0.006 * S],
        [0, L.soleY + L.soleH + 0.102 * S, L.heelZ - 0.010 * S],
        [L.footW * 0.42, L.soleY + L.soleH + 0.096 * S, L.heelZ + 0.006 * S],
        [L.footW * 0.48, L.soleY + L.soleH + 0.088 * S, -0.048 * S]
    ], [0.007 * S, 0.008 * S, 0.009 * S, 0.008 * S, 0.007 * S], 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matBrass);
    animGroup.add(heelRimTrim);

    const achillesGuard = markNamedPart(makeMesh('achilles_rear_guard', makeRoundedBox(0.068 * S * L.fit, 0.128 * S, 0.022 * S, 0.008 * S, 2, 2.4, 0.86), matIron));
    achillesGuard.position.set(0, 0.068 * S, -L.rAnkleZ - 0.014 * S);
    achillesGuard.rotation.x = -0.10;
    animGroup.add(achillesGuard);

    const achillesSpine = makeMesh('achilles_brass_spine', makeRoundedBox(0.016 * S, 0.112 * S, 0.014 * S, 0.005 * S, 2, 2.3), matBrass);
    achillesSpine.position.set(0, 0.068 * S, -L.rAnkleZ - 0.024 * S);
    achillesSpine.rotation.x = -0.10;
    animGroup.add(achillesSpine);

    // 3. Protective Ankle Boss Rondels & Asymmetric Outer Rune Gem
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rondel = markNamedPart(makeMesh(`ankle_rondel_${tag}`, makeLatheProfile([
            [0, -0.006 * S], [L.rRondel, -0.006 * S],
            [L.rRondel, 0.006 * S], [L.rRondel * 0.72, 0.016 * S],
            [L.rRondel * 0.34, 0.022 * S], [0, 0.024 * S]
        ], 14), matIron));
        rondel.position.set(sgn * (L.rAnkleX + 0.006 * S), 0.008 * S, -0.012 * S);
        rondel.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(rondel);

        const rondelRing = makeMesh(`ankle_rondel_ring_${tag}`, makeLatheProfile([
            [0, 0.002 * S], [L.rRondel * 1.06, 0.002 * S],
            [L.rRondel * 1.06, 0.010 * S], [L.rRondel * 0.82, 0.010 * S], [0, 0.008 * S]
        ], 14), matBrass);
        rondelRing.position.set(sgn * (L.rAnkleX + 0.006 * S), 0.008 * S, -0.012 * S);
        rondelRing.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(rondelRing);

        if (idx === 1) {
            const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [sgn * (L.rAnkleX + 0.028 * S), 0.008 * S, -0.012 * S], {
                role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
                idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
            }));
            const runeGem = makeMesh('ankle_rune_gem', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matCore, false);
            runeGem.scale.set(0.55, 1.0, 1.0);
            corePivot.add(runeGem);
        } else {
            const bossStud = makeMesh(`ankle_boss_stud_${tag}`, makeLatheProfile([
                [0, 0], [0.012 * S, 0], [0.010 * S, 0.009 * S], [0, 0.012 * S]
            ], 8), matBrass);
            bossStud.position.set(sgn * (L.rAnkleX + 0.026 * S), 0.008 * S, -0.012 * S);
            bossStud.rotation.z = -sgn * Math.PI * 0.5;
            animGroup.add(bossStud);
        }
    }

    // 4. Instep Cinch Strap & Chunky Brass Roller Buckle (Asymmetric Focal Detail)
    const instepStrap = markNamedPart(makeMesh('instep_cinch_strap', makeTaperedTube([
        [-L.footW * 0.48, L.soleY + L.soleH + 0.014 * S, 0.004 * S],
        [-L.footW * 0.50, L.soleY + L.soleH + 0.056 * S, 0.008 * S],
        [0, L.soleY + L.soleH + 0.088 * S, 0.012 * S],
        [L.footW * 0.50, L.soleY + L.soleH + 0.056 * S, 0.008 * S],
        [L.footW * 0.48, L.soleY + L.soleH + 0.014 * S, 0.004 * S]
    ], 0.012 * S, 16, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }), matLeather));
    animGroup.add(instepStrap);

    const buckleOuter = [[-0.018 * S, -0.015 * S], [0.018 * S, -0.015 * S], [0.018 * S, 0.015 * S], [-0.018 * S, 0.015 * S]];
    const buckleHole = [[-0.010 * S, -0.008 * S], [0.010 * S, -0.008 * S], [0.010 * S, 0.008 * S], [-0.010 * S, 0.008 * S]];
    const instepBuckle = markNamedPart(makeMesh('instep_brass_buckle', makeBeveledExtrude(buckleOuter, 0.008 * S, 0.002 * S, {
        axis: 'x', cornerRadius: 0.004 * S, holes: [buckleHole]
    }), matBrass));
    instepBuckle.position.set(L.footW * 0.51, L.soleY + L.soleH + 0.048 * S, 0.008 * S);
    animGroup.add(instepBuckle);

    const bucklePin = makeMesh('instep_buckle_pin', makeRoundedBox(0.006 * S, 0.005 * S, 0.024 * S, 0.002 * S, 2, 2.2), matBrass);
    bucklePin.position.set(L.footW * 0.52, L.soleY + L.soleH + 0.048 * S, 0.008 * S);
    animGroup.add(bucklePin);

    // 5. Overlapping Articulated Instep Armor Lames (Driven by lameCount)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rearLameCount = Math.max(2, L.lameCount - 1);
    for (let i = 0; i < rearLameCount; i++) {
        const u = rearLameCount > 1 ? i / (rearLameCount - 1) : 0.5;
        const lameZ = 0.014 * S + u * 0.062 * S;
        const lameY = L.soleY + L.soleH + (0.072 - u * 0.018) * S + i * 0.004 * S;
        const lameW = L.footW * (1.06 - u * 0.06);
        const lameH = 0.036 * S;
        const lame = markNamedPart(makeMesh(`instep_lame_${i + 1}`, makeCurvedPatch(lameW, lameH, 0.011 * S, 0.048 * S, 0.008 * S, { segX: 10, segY: 6, oval: 0.2 }), matIron));
        lame.position.set(0, lameY, lameZ);
        lame.rotation.x = -0.92 - u * 0.18;
        animGroup.add(lame);

        const lameBead = makeMesh(`instep_lame_bead_${i + 1}`, makeTaperedTube([
            [-lameW * 0.44, -0.010 * S, 0.005 * S],
            [0, 0.006 * S, 0.011 * S],
            [lameW * 0.44, -0.010 * S, 0.005 * S]
        ], 0.0042 * S, 10, 6), matBrass);
        lameBead.position.set(0, lameY + 0.008 * S, lameZ + 0.006 * S);
        animGroup.add(lameBead);

        for (const sgn of [-1, 1]) {
            const riv = makeMesh(`instep_lame_rivet_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sgn * (lameW * 0.46), lameY - 0.014 * S, lameZ);
            animGroup.add(riv);
        }
    }

    // 6. Articulated Forefoot / Toe Flex Hinge (toe_flex_pivot -> toe_flex_offset)
    const toeFlexPivot = markNamedPart(mountPivotAtLocal('toe_flex_pivot', animGroup, [0, L.soleY + L.soleH * 0.85, L.ballZ], {
        role: 'toe_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 8] }
    }));
    const toeFlexOffset = makeOffsetGroup(toeFlexPivot, 'toe_flex_offset', { rot: [-flexAmount * 0.55, 0, 0] });

    const soleForefoot = markNamedPart(makeMesh('sole_forefoot_plate', makeRoundedBox(L.footW * 0.86, L.soleH * 0.92, L.toeLen * 0.92, 0.008 * S, 2, 2.3, 0.88), matDarkIron));
    soleForefoot.position.set(0, -L.soleH * 0.35, L.toeLen * 0.44);
    toeFlexOffset.add(soleForefoot);

    const hobPositions = [
        [-0.032 * S, 0.025 * S], [0.032 * S, 0.025 * S],
        [-0.024 * S, 0.072 * S], [0.024 * S, 0.072 * S]
    ];
    for (const [hIdx, [hx, hz]] of hobPositions.entries()) {
        const hob = makeMesh(`sole_hobnail_${hIdx + 1}`, new THREE.CylinderGeometry(L.rHobnail, L.rHobnail * 1.15, 0.008 * S, 6), matIron);
        hob.position.set(hx, -L.soleH * 0.82, hz);
        toeFlexOffset.add(hob);
    }

    const frontBridgeLame = markNamedPart(makeMesh('forefoot_bridge_lame', makeCurvedPatch(L.footW * 0.98, 0.038 * S, 0.012 * S, 0.044 * S, 0.008 * S, { segX: 10, segY: 6, oval: 0.25 }), matIron));
    frontBridgeLame.position.set(0, 0.046 * S, 0.012 * S);
    frontBridgeLame.rotation.x = -1.16;
    toeFlexOffset.add(frontBridgeLame);

    // Sculpted Gothic Iron Toe Cap via makeLoftSurface (10-pt arch profile with dorsal keel)
    const archProfile = [
        [-1.0, 0.0], [-0.96, 0.36], [-0.74, 0.72], [-0.36, 0.92], [0.0, 1.06],
        [0.36, 0.92], [0.74, 0.72], [0.96, 0.36], [1.0, 0.0], [0.0, -0.04]
    ];
    const toeCapGeo = makeLoftSurface([
        [0, 0.002 * S, 0.002 * S],
        [0, 0.004 * S, L.toeLen * 0.38],
        [0, 0.006 * S, L.toeLen * 0.74],
        [0, 0.012 * S, L.toeLen * 1.02]
    ], [
        { t: 0.0, profile: archProfile, scaleX: L.footW * 0.48, scaleY: 0.056 * S },
        { t: 0.38, profile: archProfile, scaleX: L.footW * 0.44, scaleY: 0.050 * S },
        { t: 0.74, profile: archProfile, scaleX: L.footW * 0.30, scaleY: 0.036 * S },
        { t: 1.0, profile: archProfile, scaleX: L.footW * 0.09, scaleY: 0.016 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const toeCap = markNamedPart(makeMesh('toe_cap_shell', toeCapGeo, matIron));
    toeFlexOffset.add(toeCap);

    const toeKeel = markNamedPart(makeMesh('toe_keel_crest', makeTaperedTube([
        [0, 0.058 * S, 0.006 * S],
        [0, 0.054 * S, L.toeLen * 0.42],
        [0, 0.040 * S, L.toeLen * 0.78],
        [0, 0.022 * S, L.toeLen * 0.98]
    ], [0.009 * S, 0.008 * S, 0.007 * S, 0.004 * S], 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }), matBrass));
    toeFlexOffset.add(toeKeel);

    const toeFinialGem = makeMesh('toe_keel_gem', makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)), matCore, false);
    toeFinialGem.position.set(0, 0.057 * S, 0.022 * S);
    toeFlexOffset.add(toeFinialGem);

    for (const sgn of [-1, 1]) {
        const toeRiv = makeMesh(`toe_cap_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        toeRiv.position.set(sgn * L.footW * 0.45, 0.024 * S, 0.018 * S);
        toeFlexOffset.add(toeRiv);
    }

    // 7. Articulated Lower-Greave Cuff Hinge (greave_cuff_pivot -> greave_cuff_offset)
    const greavePivot = markNamedPart(mountPivotAtLocal('greave_cuff_pivot', animGroup, [0, 0.032 * S, 0.034 * S], {
        role: 'ankle_cuff_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 18] }
    }));
    const greaveOffset = makeOffsetGroup(greavePivot, 'greave_cuff_offset', { rot: [flexAmount * 0.14, 0, 0] });

    const greaveH = L.greaveTopY - 0.018 * S;
    const greavePlate = markNamedPart(makeMesh('greave_front_shield', makeCurvedPatch(L.footW * 1.04, greaveH, 0.013 * S, 0.050 * S, 0.008 * S, { segX: 12, segY: 8, oval: 0.22 }), matIron));
    greavePlate.position.set(0, greaveH * 0.45, 0.036 * S);
    greaveOffset.add(greavePlate);

    mountSurfaceDecal('greave_heraldry_decal', greavePlate, matCrestDecal, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, 0.012 * S], parent: greaveOffset
    });

    const greaveTopLip = makeMesh('greave_top_brass_lip', makeTaperedTube([
        [-L.footW * 0.46, greaveH * 0.88, -0.004 * S],
        [-L.footW * 0.30, greaveH * 0.94, 0.032 * S],
        [0, greaveH * 0.97, 0.044 * S],
        [L.footW * 0.30, greaveH * 0.94, 0.032 * S],
        [L.footW * 0.46, greaveH * 0.88, -0.004 * S]
    ], [0.0065 * S, 0.0075 * S, 0.0085 * S, 0.0075 * S, 0.0065 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matBrass);
    greaveOffset.add(greaveTopLip);

    const greaveStrap = makeMesh('greave_calf_strap', makeTaperedTube([
        [-L.rAnkleX * 1.02, greaveH * 0.56, 0.002 * S],
        [-L.rAnkleX * 1.06, greaveH * 0.56, -L.rAnkleZ * 0.72],
        [0, greaveH * 0.56, -L.rAnkleZ * 1.18 - 0.022 * S],
        [L.rAnkleX * 1.06, greaveH * 0.56, -L.rAnkleZ * 0.72],
        [L.rAnkleX * 1.02, greaveH * 0.56, 0.002 * S]
    ], 0.011 * S, 16, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }), matLeather);
    greaveOffset.add(greaveStrap);

    const greaveClasp = makeMesh('greave_brass_clasp', makeBeveledExtrude(buckleOuter, 0.007 * S, 0.002 * S, {
        axis: 'x', cornerRadius: 0.004 * S, holes: [buckleHole]
    }), matBrass);
    greaveClasp.position.set(L.rAnkleX * 1.08, greaveH * 0.56, -0.014 * S);
    greaveOffset.add(greaveClasp);

    for (const [rx, ry] of [[-0.044, 0.028], [0.044, 0.028], [-0.046, 0.104], [0.046, 0.104]]) {
        const gRiv = makeMesh(`greave_rivet_${rx > 0 ? 'l' : 'r'}_${ry > 0.06 ? 'top' : 'bot'}`, rivetGeo, matBrass);
        gRiv.position.set(rx * S * L.fit, ry * S, 0.024 * S);
        greaveOffset.add(gRiv);
    }

    // 8. Optional Forged Knight's Heel Spur & Spinning Star Rowel (hasSpur)
    if (hasSpur) {
        const spurY = L.soleY + L.soleH + 0.032 * S;
        const spurYoke = markNamedPart(makeMesh('heel_spur_yoke', makeTaperedTube([
            [-L.footW * 0.46, spurY + 0.006 * S, -0.022 * S],
            [-L.footW * 0.44, spurY, L.heelZ - 0.008 * S],
            [0, spurY, L.heelZ - 0.022 * S],
            [L.footW * 0.44, spurY, L.heelZ - 0.008 * S],
            [L.footW * 0.46, spurY + 0.006 * S, -0.022 * S]
        ], 0.0075 * S, 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matDarkIron));
        animGroup.add(spurYoke);

        const spurNeck = makeMesh('heel_spur_neck', makeTaperedTube([
            [0, spurY, L.heelZ - 0.016 * S],
            [0, spurY - 0.004 * S, L.heelZ - 0.056 * S],
            [0, spurY - 0.002 * S, L.heelZ - 0.076 * S]
        ], [0.009 * S, 0.007 * S, 0.006 * S], 10, 8), matDarkIron);
        animGroup.add(spurNeck);

        const rowelPivot = markNamedPart(mountPivotAtLocal('spur_rowel_pivot', animGroup, [0, spurY - 0.002 * S, L.heelZ - 0.092 * S], {
            role: 'spur_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const rowelPts = makeCogPoints(8, L.rRowel, L.rRowel * 0.42, 0.34);
        const rowelStar = markNamedPart(makeMesh('spur_rowel_star', makeBeveledExtrude(rowelPts, 0.007 * S, 0.0018 * S, { axis: 'x' }), matBrass));
        rowelPivot.add(rowelStar);

        const rowelPin = makeMesh('spur_rowel_pin', new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.018 * S, 6), matIron);
        rowelPin.rotation.z = Math.PI * 0.5;
        rowelPivot.add(rowelPin);

        addCollider({ name: 'col_sabaton_spur', type: 'sphere', parentNode: rowelPivot, center: [0, 0, 0], radius: L.rRowel * 1.15, layer: 'equipment' });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'character_foot_ik' });
    addSocket('vfx_step_impact', toeFlexOffset, [0, -L.soleH * 0.5, L.toeLen * 0.5], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });

    addCollider({
        name: 'col_sabaton_main', type: 'box', parentNode: animGroup,
        center: [0, 0.025 * S, -0.012 * S], halfExtents: [L.footW * 0.56, 0.140 * S, 0.105 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_sabaton_toe', type: 'box', parentNode: toeFlexOffset,
        center: [0, 0.022 * S, L.toeLen * 0.48], halfExtents: [L.footW * 0.50, 0.044 * S, L.toeLen * 0.54], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}