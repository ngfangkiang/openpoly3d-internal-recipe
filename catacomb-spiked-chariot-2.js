// Asset: catacomb_spiked_chariot | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Armored ossuary war chariot with 8-spoked scythed wheels, rib-cage bulwarks, hinged rear ramp, soul-braziers & dual-steed yoke.
// Rig: wheeled_vehicle (chassis_pivot -> wheel_rl/rr_pivot, yoke_pivot, tailgate_pivot, banner_pivot).

export const meta = {
    id: 'catacomb_spiked_chariot',
    name: 'Catacomb Spiked Chariot',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_ramp', 'hitchable_yoke'],
    sceneTags: ['vehicle', 'chariot', 'catacomb', 'undead', 'spiked', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ossuary_iron', options: ['ossuary_iron', 'gilded_crypt', 'ashen_plague'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poleLength: { type: 'number', group: 'proportion', default: 2.15, min: 1.85, max: 2.55, step: 0.1 },
        hasScytheBlades: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ossuary War Chariot', values: { colorway: 'ossuary_iron', accentColor: '', poleLength: 2.15, hasScytheBlades: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Crypt Cart', values: { colorway: 'ashen_plague', accentColor: '', poleLength: 1.85, hasScytheBlades: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Gilded Dread Chariot', values: { colorway: 'gilded_crypt', accentColor: '', poleLength: 2.55, hasScytheBlades: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Soulfire Night Charge', values: { colorway: 'ossuary_iron', accentColor: '#00E5FF', poleLength: 2.25, hasScytheBlades: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceremonial Open Ramp', values: { colorway: 'gilded_crypt', accentColor: '#FF9E2C', poleLength: 2.05, hasScytheBlades: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crypt_war_steed', 'catacomb_iron_portcullis', 'ossuary_brazier_pillar', 'skeletal_charioteer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeCurvedPatch, makeRecessedPanel, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ossuary_iron', 'gilded_crypt', 'ashen_plague'], 'ossuary_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poleLength = clamp(options.poleLength, 1.85, 2.55, 2.15);
    const hasScytheBlades = options.hasScytheBlades !== undefined ? Boolean(options.hasScytheBlades) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, poleLength, hasScytheBlades, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ossuary_iron: { iron: '#343A44', steel: '#8B96A4', trim: '#C29346', bone: '#DDD3BE', wood: '#5A3E28', cloth: '#9E2A3B', flame: '#00E5FF' },
        gilded_crypt: { iron: '#2A2730', steel: '#A89F91', trim: '#D8A648', bone: '#E8DEC8', wood: '#4C3322', cloth: '#7B1E3A', flame: '#FF9E2C' },
        ashen_plague: { iron: '#3B423D', steel: '#7D8B84', trim: '#8F8A64', bone: '#CEC8B4', wood: '#484136', cloth: '#3B6E52', flame: '#5CFF9E' }
    };
    const pal = PALETTES[colorway] || PALETTES.ossuary_iron;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        S,
        rWheel: 0.64 * S,
        tireW: 0.16 * S,
        rHub: 0.145 * S,
        rAxle: 0.055 * S,
        axleZ: -0.34 * S,
        trackHalfW: 0.96 * S,
        deckY: 0.56 * S,
        deckW: 1.24 * S,
        deckLen: 1.46 * S,
        deckFrontZ: 0.44 * S,
        deckRearZ: -1.02 * S,
        prowH: 1.06 * S,
        prowTopY: 1.62 * S,
        poleLen: poleLength * S,
        poleTipZ: 0.44 * S + poleLength * S,
        rPole: 0.062 * S,
        yokeHalfW: 0.92 * S,
        yokeY: 0.94 * S,
        skidZ: 0.44 * S + poleLength * 0.54 * S,
        hasScytheBlades
    });

    const matIron = makeMat('mat_chariot_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_chariot_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matBronze = makeMat('mat_chariot_bronze', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBone = makeMat('mat_chariot_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.84, metalness: 0.02,
        microKind: 'horn_bone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_chariot_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03,
        microKind: 'wood', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_chariot_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matWheelIron = makeMat('mat_wheel_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', aoAxis: 'radial_x'
    });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03,
        microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelBronze = makeMat('mat_wheel_bronze', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoAxis: 'radial_x'
    });
    const matWheelSteel = makeMat('mat_wheel_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal', aoAxis: 'radial_x'
    });
    const matSoulFlame = makeMat('mat_soul_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_catacomb_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#20242C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.steel;
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx - sgn * r * 0.58, cy + r * 0.52);
            ctx.lineTo(cx + sgn * r * 0.46, cy - r * 0.42);
            ctx.quadraticCurveTo(cx + sgn * r * 0.72, cy - r * 0.28, cx + sgn * r * 0.64, cy + r * 0.02);
            ctx.stroke();
        }

        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.10, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - r * 0.19, cy + r * 0.10, r * 0.38, r * 0.24);

        ctx.fillStyle = '#14171D';
        ctx.beginPath();
        ctx.arc(cx - r * 0.13, cy - r * 0.08, r * 0.085, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.13, cy - r * 0.08, r * 0.085, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.02);
        ctx.lineTo(cx - r * 0.055, cy + r * 0.13);
        ctx.lineTo(cx + r * 0.055, cy + r * 0.13);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#14171D';
        ctx.lineWidth = w * 0.018;
        for (let i = -2; i <= 2; i++) {
            const tx = cx + i * r * 0.068;
            ctx.beginPath();
            ctx.moveTo(tx, cy + r * 0.20);
            ctx.lineTo(tx, cy + r * 0.34);
            ctx.stroke();
        }

        ctx.fillStyle = pal.trim;
        ctx.font = `bold ${Math.round(w * 0.085)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('IX · OSSUARY', cx, cy + r * 0.72, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ossuary_iron;
        const fx = rHex(applied.accentColor, p.flame);
        if (matByName.mat_chariot_iron) matByName.mat_chariot_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_chariot_steel) matByName.mat_chariot_steel.color.set(p.steel);
        if (matByName.mat_wheel_steel) matByName.mat_wheel_steel.color.set(p.steel);
        if (matByName.mat_chariot_bronze) matByName.mat_chariot_bronze.color.set(p.trim);
        if (matByName.mat_wheel_bronze) matByName.mat_wheel_bronze.color.set(p.trim);
        if (matByName.mat_chariot_bone) matByName.mat_chariot_bone.color.set(p.bone);
        if (matByName.mat_chariot_wood) matByName.mat_chariot_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_chariot_cloth) matByName.mat_chariot_cloth.color.set(p.cloth);
        if (matByName.mat_soul_flame) {
            matByName.mat_soul_flame.color.set(fx);
            setDayEmissive(matByName.mat_soul_flame, fx, 0.35);
            setNightEmissive(matByName.mat_soul_flame, fx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-7, 7], z: [-7, 7] }
    }));

    // 1. Armored Undercarriage Frame & Timber Deck
    const deckFrame = markNamedPart(makeMesh(
        'chariot_deck_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.11 * S, L.deckLen, 0.022 * S, 2, 2.35)),
        matIron
    ));
    deckFrame.position.set(0, L.deckY, (L.deckFrontZ + L.deckRearZ) * 0.5);
    chassisPivot.add(deckFrame);

    const plankCount = 5;
    const plankW = (L.deckW - 0.16 * S) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5) * plankW + i * plankW;
        const plank = makeMesh(
            `deck_plank_${i + 1}`,
            makeRoundedBox(plankW - 0.014 * S, 0.042 * S, L.deckLen - 0.10 * S, 0.008 * S, 2, 2.3),
            matWood
        );
        plank.position.set(px, L.deckY + 0.064 * S, (L.deckFrontZ + L.deckRearZ) * 0.5);
        plank.rotation.z = (rand() - 0.5) * 0.025;
        chassisPivot.add(plank);
    }

    for (const [idx, bz] of [L.deckFrontZ - 0.18 * S, L.axleZ, L.deckRearZ + 0.16 * S].entries()) {
        const strap = makeMesh(
            `deck_iron_strap_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.024 * S, 0.026 * S, 0.075 * S, 0.006 * S, 2, 2.5)),
            matBronze
        );
        strap.position.set(0, L.deckY + 0.082 * S, bz);
        chassisPivot.add(strap);
    }

    // 2. Curved Armored Prow Shield & Rib-Cage Side Bulwarks
    const prowShield = markNamedPart(makeMesh(
        'prow_armored_shield',
        bakeConvexEdgeHighlight(makeCurvedPatch(L.deckW * 1.18, L.prowH, 0.085 * S, 0.72, 0.12, { segX: 16, segY: 8 })),
        matIron
    ));
    prowShield.position.set(0, L.deckY + L.prowH * 0.50, L.deckFrontZ + 0.14 * S);
    prowShield.rotation.x = -0.14;
    chassisPivot.add(prowShield);

    const prowTopRail = makeMesh(
        'prow_parapet_rail',
        bakeConvexEdgeHighlight(makeTaperedTube([
            [-L.deckW * 0.50, L.prowTopY - 0.12 * S, L.deckRearZ + 0.16 * S],
            [-L.deckW * 0.52, L.prowTopY - 0.04 * S, L.deckFrontZ - 0.08 * S],
            [-L.deckW * 0.34, L.prowTopY + 0.04 * S, L.deckFrontZ + 0.22 * S],
            [0, L.prowTopY + 0.08 * S, L.deckFrontZ + 0.32 * S],
            [L.deckW * 0.34, L.prowTopY + 0.04 * S, L.deckFrontZ + 0.22 * S],
            [L.deckW * 0.52, L.prowTopY - 0.04 * S, L.deckFrontZ - 0.08 * S],
            [L.deckW * 0.50, L.prowTopY - 0.12 * S, L.deckRearZ + 0.16 * S]
        ], 0.046 * S, 28, 10, { profile: 'd_trim', normalHint: [0, 1, 0] })),
        matBronze
    );
    chassisPivot.add(prowTopRail);

    const driverGrabBar = makeMesh(
        'driver_grab_rail',
        makeTaperedTube([
            [-L.deckW * 0.36, L.deckY + 0.84 * S, L.deckFrontZ - 0.04 * S],
            [-L.deckW * 0.22, L.deckY + 0.88 * S, L.deckFrontZ + 0.08 * S],
            [L.deckW * 0.22, L.deckY + 0.88 * S, L.deckFrontZ + 0.08 * S],
            [L.deckW * 0.36, L.deckY + 0.84 * S, L.deckFrontZ - 0.04 * S]
        ], 0.026 * S, 14, 8),
        matSteel
    );
    chassisPivot.add(driverGrabBar);

    const sideWallShape = [
        [L.deckRearZ + 0.08 * S, 0],
        [L.deckFrontZ + 0.04 * S, 0],
        [L.deckFrontZ + 0.04 * S, L.prowH * 0.92],
        [L.axleZ + 0.14 * S, L.prowH * 0.80],
        [L.deckRearZ + 0.12 * S, L.prowH * 0.52],
        [L.deckRearZ + 0.08 * S, L.prowH * 0.36]
    ];
    const sideWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideWallShape, 0.072 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = makeMesh(`bulwark_wall_${tag}`, sideWallGeo, matIron);
        wall.position.set(sgn * (L.deckW * 0.50 - 0.02 * S), L.deckY + 0.04 * S, 0);
        chassisPivot.add(wall);

        for (let r = 0; r < 4; r++) {
            const zRib = L.deckRearZ + 0.28 * S + r * 0.32 * S;
            const ribTopY = L.deckY + (0.64 + r * 0.11) * S;
            const rib = makeMesh(
                `ossuary_rib_${tag}_${r + 1}`,
                makeTaperedTube([
                    [sgn * (L.deckW * 0.49), L.deckY + 0.05 * S, zRib],
                    [sgn * (L.deckW * 0.59), L.deckY + 0.42 * S, zRib + 0.04 * S],
                    [sgn * (L.deckW * 0.52), ribTopY, zRib + 0.02 * S]
                ], [0.032 * S, 0.038 * S, 0.024 * S], 10, 8),
                matBone
            );
            chassisPivot.add(rib);
        }

        const rearPost = makeMesh(
            `rear_corner_pillar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.84 * S, 0.095 * S, 0.018 * S, 2, 2.3)),
            matBronze
        );
        rearPost.position.set(sgn * (L.deckW * 0.49), L.deckY + 0.44 * S, L.deckRearZ + 0.06 * S);
        chassisPivot.add(rearPost);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0.02 * S], [0.048 * S, 0.09 * S], [0.022 * S, 0.18 * S], [0, 0.24 * S]
        ], 10);
        const finial = makeMesh(`rear_post_spike_${tag}`, finialGeo, matSteel);
        finial.position.set(sgn * (L.deckW * 0.49), L.deckY + 0.85 * S, L.deckRearZ + 0.06 * S);
        chassisPivot.add(finial);
        finialGeo.dispose();
    }
    sideWallGeo.dispose();

    // 3. Front Ossuary Crest Plate + 512px Heraldry Decal & Ram Tusks
    const crestDiscGeo = makeLatheProfile([
        [0, 0], [0.29 * S, 0], [0.31 * S, 0.025 * S], [0.27 * S, 0.062 * S], [0, 0.062 * S]
    ], 20);
    crestDiscGeo.rotateX(Math.PI * 0.5);
    const crestPlate = markNamedPart(makeMesh('prow_crest_plate', crestDiscGeo, matBronze));
    crestPlate.position.set(0, L.deckY + L.prowH * 0.54, L.deckFrontZ + 0.25 * S);
    crestPlate.rotation.x = -0.14;
    chassisPivot.add(crestPlate);
    crestDiscGeo.dispose();

    mountSurfaceDecal('prow_crest_heraldry', crestPlate, crestDecalMat, [0.48 * S, 0.48 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ramBumper = makeMesh(
        'prow_ram_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 1.06, 0.18 * S, 0.22 * S, 0.03 * S, 2, 2.3)),
        matIron
    );
    ramBumper.position.set(0, L.deckY + 0.06 * S, L.deckFrontZ + 0.18 * S);
    chassisPivot.add(ramBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tusk = makeMesh(
            `prow_bone_tusk_${tag}`,
            makeTaperedTube([
                [sgn * 0.42 * S, L.deckY + 0.08 * S, L.deckFrontZ + 0.16 * S],
                [sgn * 0.58 * S, L.deckY + 0.04 * S, L.deckFrontZ + 0.58 * S],
                [sgn * 0.50 * S, L.deckY + 0.28 * S, L.deckFrontZ + 0.92 * S]
            ], [0.056 * S, 0.042 * S, 0.008 * S], 12, 8),
            matBone
        );
        chassisPivot.add(tusk);

        if (L.hasScytheBlades) {
            const prowSpikeGeo = makeLatheProfile([
                [0, 0], [0.044 * S, 0.015 * S], [0.032 * S, 0.14 * S], [0, 0.34 * S]
            ], 8);
            prowSpikeGeo.rotateX(Math.PI * 0.5);
            const spike = makeMesh(`prow_iron_spike_${tag}`, prowSpikeGeo, matSteel);
            spike.position.set(sgn * 0.24 * S, L.deckY + 0.06 * S, L.deckFrontZ + 0.24 * S);
            chassisPivot.add(spike);
            prowSpikeGeo.dispose();
        }
    }

    // 4. Twin Front Soul-Lantern Braziers (Localized Night Glow)
    const brazierCupGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0.01 * S], [0.095 * S, 0.09 * S], [0.115 * S, 0.16 * S], [0.085 * S, 0.16 * S], [0, 0.08 * S]
    ], 12);
    const flameGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0.04 * S], [0.045 * S, 0.12 * S], [0.018 * S, 0.19 * S], [0, 0.23 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.deckW * 0.54);
        const by = L.prowTopY + 0.02 * S;
        const bz = L.deckFrontZ + 0.08 * S;
        makeStrutBetween(`brazier_arm_${tag}`, [sgn * (L.deckW * 0.46), L.prowTopY - 0.14 * S, bz], [bx, by, bz], 0.026 * S, matIron, { parent: chassisPivot });
        const cup = makeMesh(`soul_brazier_cup_${tag}`, brazierCupGeo, matBronze);
        cup.position.set(bx, by - 0.02 * S, bz);
        const flame = makeMesh(`soul_brazier_flame_${tag}`, flameGeo, matSoulFlame, false);
        flame.position.set(bx, by + 0.08 * S, bz);
        chassisPivot.add(cup, flame);
    }
    brazierCupGeo.dispose();
    flameGeo.dispose();

    // 5. Hinged Rear Boarding Ramp / Tailgate (Articulated via openAmount)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.deckY + 0.04 * S, L.deckRearZ], {
        role: 'rear_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 82] }
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 1.25, 0, 0] });
    const rampPanel = makeMesh(
        'rear_ramp_panel',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.deckW * 0.84, 0.62 * S, 0.068 * S, 0.065 * S, 0.024 * S, 0.008 * S)),
        matIron
    );
    rampPanel.position.set(0, 0.31 * S, -0.02 * S);
    const rampTimber = makeMesh(
        'rear_ramp_timber',
        makeRoundedBox(L.deckW * 0.68, 0.48 * S, 0.036 * S, 0.008 * S, 2, 2.3),
        matWood
    );
    rampTimber.position.set(0, 0.31 * S, -0.014 * S);
    const rampLatch = makeMesh(
        'rear_ramp_latch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.075 * S, 0.085 * S, 0.012 * S, 2, 2.4)),
        matBronze
    );
    rampLatch.position.set(0, 0.56 * S, -0.045 * S);
    tailgateOffset.add(rampPanel, rampTimber, rampLatch);

    // 6. Heavy Iron Axle, Suspension Brackets & Spiked Wheel Guards
    makeStrutBetween('main_axle_beam', [-L.trackHalfW, L.rWheel, L.axleZ], [L.trackHalfW, L.rWheel, L.axleZ], L.rAxle, matIron, { parent: chassisPivot });
    const fenderArcGeo = new THREE.TorusGeometry(L.rWheel + 0.085 * S, 0.042 * S, 8, 16, Math.PI * 0.72);
    fenderArcGeo.rotateZ(Math.PI * 0.14);
    fenderArcGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`axle_brace_${tag}_f`, [sgn * (L.deckW * 0.42), L.deckY, L.axleZ + 0.36 * S], [sgn * (L.trackHalfW - 0.18 * S), L.rWheel, L.axleZ], 0.036 * S, matBronze, { parent: chassisPivot });
        makeStrutBetween(`axle_brace_${tag}_r`, [sgn * (L.deckW * 0.42), L.deckY, L.axleZ - 0.36 * S], [sgn * (L.trackHalfW - 0.18 * S), L.rWheel, L.axleZ], 0.036 * S, matBronze, { parent: chassisPivot });

        const guard = makeMesh(`wheel_guard_arch_${tag}`, fenderArcGeo, matIron);
        guard.position.set(sgn * (L.trackHalfW - 0.06 * S), L.rWheel, L.axleZ);
        chassisPivot.add(guard);
        makeStrutBetween(`guard_stay_${tag}`, [sgn * (L.deckW * 0.48), L.deckY + 0.54 * S, L.axleZ], [sgn * (L.trackHalfW - 0.06 * S), L.rWheel + L.rWheel + 0.06 * S, L.axleZ], 0.026 * S, matBronze, { parent: chassisPivot });
    }
    fenderArcGeo.dispose();

    // 7. Massive 8-Spoked Ossuary War Wheels + Curved Hub Scythes (Radial X AO)
    const wheelRimGeo = makeLatheProfile([
        [L.rWheel - 0.075 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.5],
        [L.rWheel + 0.012 * S, -L.tireW * 0.25],
        [L.rWheel + 0.012 * S, L.tireW * 0.25],
        [L.rWheel, L.tireW * 0.5],
        [L.rWheel - 0.075 * S, L.tireW * 0.5],
        [L.rWheel - 0.075 * S, -L.tireW * 0.5]
    ], 24);
    wheelRimGeo.rotateZ(Math.PI * 0.5);

    const wheelWoodFelloeGeo = makeLatheProfile([
        [L.rWheel - 0.135 * S, -L.tireW * 0.42],
        [L.rWheel - 0.072 * S, -L.tireW * 0.42],
        [L.rWheel - 0.072 * S, L.tireW * 0.42],
        [L.rWheel - 0.135 * S, L.tireW * 0.42],
        [L.rWheel - 0.135 * S, -L.tireW * 0.42]
    ], 24);
    wheelWoodFelloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rHub, -0.14 * S], [L.rHub * 1.15, -0.06 * S],
        [L.rHub * 1.15, 0.06 * S], [L.rHub * 0.85, 0.16 * S], [0, 0.22 * S]
    ], 14);
    hubGeo.rotateZ(-Math.PI * 0.5);

    const scytheShape = [
        [0, -0.04 * S],
        [0.44 * S, -0.02 * S],
        [0.64 * S, 0.10 * S],
        [0.54 * S, 0.18 * S],
        [0.34 * S, 0.08 * S],
        [0, 0.05 * S]
    ];
    const scytheBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scytheShape, 0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));

    const spokeGeo = makeRoundedBox(0.055 * S, L.rWheel * 0.86, 0.055 * S, 0.012 * S, 2, 2.3);
    const rimStudGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.01 * S], [0.016 * S, 0.045 * S], [0, 0.068 * S]], 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        const rimMesh = makeMesh(`wheel_rim_r${side}`, wheelRimGeo, matWheelIron);
        const felloeMesh = makeMesh(`wheel_felloe_r${side}`, wheelWoodFelloeGeo, matWheelWood);
        const hubMesh = makeMesh(`wheel_hub_r${side}`, hubGeo, matWheelBronze);
        if (sgn < 0) hubMesh.rotation.y = Math.PI;
        wPivot.add(rimMesh, felloeMesh, hubMesh);

        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            const spoke = makeMesh(`wheel_spoke_r${side}_${k + 1}`, spokeGeo, matWheelWood);
            spoke.position.set(0, Math.cos(ang) * (L.rWheel * 0.44), Math.sin(ang) * (L.rWheel * 0.44));
            spoke.rotation.x = ang;
            wPivot.add(spoke);

            const stud = makeMesh(`wheel_stud_r${side}_${k + 1}`, rimStudGeo, matWheelSteel);
            stud.position.set(0, Math.cos(ang) * (L.rWheel + 0.004 * S), Math.sin(ang) * (L.rWheel + 0.004 * S));
            stud.rotation.x = ang;
            wPivot.add(stud);
        }

        if (L.hasScytheBlades) {
            const capSpikeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.02 * S], [0.042 * S, 0.14 * S], [0, 0.36 * S]], 10);
            capSpikeGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
            const capSpike = makeMesh(`wheel_hub_spike_r${side}`, capSpikeGeo, matWheelSteel);
            capSpike.position.set(sgn * 0.14 * S, 0, 0);
            wPivot.add(capSpike);
            capSpikeGeo.dispose();

            for (let b = 0; b < 3; b++) {
                const bAng = (b / 3) * Math.PI * 2;
                const blade = makeMesh(`wheel_scythe_r${side}_${b + 1}`, scytheBladeGeo, matWheelSteel);
                blade.position.set(sgn * 0.18 * S, 0, 0);
                blade.rotation.set(bAng, sgn > 0 ? -0.35 : Math.PI + 0.35, 0);
                wPivot.add(blade);
            }
        }
    }
    wheelRimGeo.dispose();
    wheelWoodFelloeGeo.dispose();
    hubGeo.dispose();
    scytheBladeGeo.dispose();
    spokeGeo.dispose();
    rimStudGeo.dispose();

    // 8. Forward Iron-Shod Draft Pole, Ground Support Skid & Articulated Dual-Steed Yoke
    const draftPole = markNamedPart(makeMesh(
        'draft_pole_beam',
        makeTaperedTube([
            [0, L.deckY - 0.02 * S, L.axleZ + 0.12 * S],
            [0, L.deckY + 0.02 * S, L.deckFrontZ + 0.18 * S],
            [0, L.yokeY - 0.08 * S, L.poleTipZ - 0.25 * S],
            [0, L.yokeY, L.poleTipZ]
        ], [L.rPole * 1.15, L.rPole, L.rPole * 0.88, L.rPole * 0.78], 18, 10),
        matWood
    ));
    chassisPivot.add(draftPole);

    for (let i = 0; i < 3; i++) {
        const t = 0.22 + i * 0.28;
        const bz = L.deckFrontZ + t * L.poleLen;
        const by = L.deckY + 0.02 * S + t * (L.yokeY - L.deckY - 0.04 * S);
        const band = makeMesh(
            `pole_iron_collar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.rPole * 2.35, L.rPole * 2.35, 0.085 * S, 0.016 * S, 2, 2.5)),
            matBronze
        );
        band.position.set(0, by, bz);
        chassisPivot.add(band);
    }

    // Grounded front rest skid so the chariot stands level at rest on y = 0
    const skidFootY = 0.045 * S;
    const poleAtSkidY = L.deckY + 0.02 * S + 0.54 * (L.yokeY - L.deckY - 0.04 * S);
    makeStrutBetween('front_skid_leg_l', [-0.14 * S, skidFootY, L.skidZ], [-0.02 * S, poleAtSkidY, L.skidZ], 0.028 * S, matIron, { parent: chassisPivot });
    makeStrutBetween('front_skid_leg_r', [0.14 * S, skidFootY, L.skidZ], [0.02 * S, poleAtSkidY, L.skidZ], 0.028 * S, matIron, { parent: chassisPivot });
    const skidShoe = makeMesh(
        'front_skid_shoe',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.09 * S, 0.28 * S, 0.02 * S, 2, 2.3)),
        matIron
    );
    skidShoe.position.set(0, skidFootY, L.skidZ);
    chassisPivot.add(skidShoe);

    const yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', chassisPivot, [0, L.yokeY, L.poleTipZ], {
        role: 'steering_yoke', order: 'YXZ', axes: ['y', 'x'], limitsDeg: { y: [-28, 28], x: [-15, 15] }
    }));
    const yokeBar = makeMesh(
        'yoke_crossbar',
        makeTaperedTube([
            [-L.yokeHalfW, -0.05 * S, -0.06 * S],
            [-L.yokeHalfW * 0.5, 0.06 * S, 0.02 * S],
            [0, 0.02 * S, 0.04 * S],
            [L.yokeHalfW * 0.5, 0.06 * S, 0.02 * S],
            [L.yokeHalfW, -0.05 * S, -0.06 * S]
        ], [0.036 * S, 0.048 * S, 0.054 * S, 0.048 * S, 0.036 * S], 18, 8),
        matBronze
    );
    yokePivot.add(yokeBar);

    const collarArchGeo = new THREE.TorusGeometry(0.18 * S, 0.034 * S, 8, 14, Math.PI);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arch = makeMesh(`yoke_steed_collar_${tag}`, collarArchGeo, matIron);
        arch.position.set(sgn * (L.yokeHalfW * 0.54), -0.06 * S, 0);
        yokePivot.add(arch);

        const tipHorn = makeMesh(
            `yoke_bone_horn_${tag}`,
            makeTaperedTube([
                [sgn * (L.yokeHalfW - 0.04 * S), -0.04 * S, -0.05 * S],
                [sgn * (L.yokeHalfW + 0.14 * S), 0.04 * S, 0.08 * S],
                [sgn * (L.yokeHalfW + 0.08 * S), 0.18 * S, 0.20 * S]
            ], [0.036 * S, 0.024 * S, 0.006 * S], 10, 6),
            matBone
        );
        yokePivot.add(tipHorn);
    }
    collarArchGeo.dispose();

    // 9. Hero Asymmetry: Left Rear Ossuary War Standard + Right Prow Chained Skull Censer
    const bannerPivot = markNamedPart(mountPivotAtLocal('banner_pivot', chassisPivot, [L.deckW * 0.49, L.deckY + 0.84 * S, L.deckRearZ + 0.06 * S], {
        role: 'banner_sway', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-16, 16], z: [-12, 12] }
    }));
    const standardPole = makeMesh(
        'war_standard_pole',
        makeTaperedTube([[0, -0.04 * S, 0], [0, 1.38 * S, -0.08 * S]], [0.026 * S, 0.018 * S], 10, 8),
        matIron
    );
    const standardCrossbar = makeMesh(
        'war_standard_crossbar',
        makeRoundedBox(0.56 * S, 0.038 * S, 0.038 * S, 0.008 * S, 2, 2.4),
        matBone
    );
    standardCrossbar.position.set(0, 1.24 * S, -0.08 * S);
    const pennant = makeMesh(
        'war_standard_pennant',
        makeSubdividedSheet(0.46 * S, 0.88 * S, 0.012 * S, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.42,
            curveZ: -0.14 * S, wrapCurvX: 0.75, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
        }),
        matCloth
    );
    pennant.receiveShadow = false;
    pennant.position.set(0, 1.22 * S, -0.10 * S);
    bannerPivot.add(standardPole, standardCrossbar, pennant);

    // Right-side hanging trophy skull & chain censer
    const trophyX = -(L.deckW * 0.56);
    makeStrutBetween('censer_chain_r', [trophyX, L.prowTopY - 0.16 * S, L.deckFrontZ - 0.18 * S], [trophyX - 0.04 * S, L.prowTopY - 0.44 * S, L.deckFrontZ - 0.18 * S], 0.014 * S, matSteel, { parent: chassisPivot });
    const censerSkull = makeMesh(
        'trophy_censer_skull',
        makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.055 * S, 2, 2.2, 0.82),
        matBone
    );
    censerSkull.position.set(trophyX - 0.04 * S, L.prowTopY - 0.50 * S, L.deckFrontZ - 0.18 * S);
    censerSkull.rotation.y = -0.35;
    chassisPivot.add(censerSkull);

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.085 * S, -0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('reins_anchor', yokePivot, [0, 0.08 * S, 0.06 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('hip_sheath_l', chassisPivot, [L.deckW * 0.36, L.deckY + 0.62 * S, -0.46 * S], [0, Math.PI * 0.5, 0], { accepts: ['weapon_melee'] });

    addAutoCollider(deckFrame, { name: 'col_chariot_chassis', type: 'box', parentNode: chassisPivot, pad: 0.04 * S, layer: 'vehicle' });
    addCollider({
        name: 'col_chariot_prow', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY + L.prowH * 0.48, L.deckFrontZ + 0.14 * S],
        halfExtents: [L.deckW * 0.56, L.prowH * 0.52, 0.26 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_draft_pole', type: 'box', parentNode: chassisPivot,
        center: [0, (L.deckY + L.yokeY) * 0.5, L.deckFrontZ + L.poleLen * 0.5],
        halfExtents: [L.yokeHalfW * 0.55, 0.24 * S, L.poleLen * 0.52], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.skidZ - L.axleZ).toFixed(4))
        }
    });
}