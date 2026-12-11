// Asset: urban_street_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: #10 ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'urban_street_bench',
    name: 'Urban Street Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.05,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating', 'street_furniture', 'plaza_rest', 'night_accent'],
    sceneTags: ['bench', 'street', 'urban', 'park', 'campus', 'seating', 'furniture', 'wood', 'cast_iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cedar_cast_iron',
            options: ['cedar_cast_iron', 'heritage_green', 'modern_slate']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.20, max: 2.00, step: 0.10 },
        hasCenterArmrest: { type: 'boolean', group: 'structure', default: true },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Urban Bench',
            values: {
                colorway: 'cedar_cast_iron',
                accentColor: '',
                widthSpan: 1.60,
                hasCenterArmrest: true,
                hasBackrest: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Park Bench',
            values: {
                colorway: 'heritage_green',
                accentColor: '',
                widthSpan: 1.20,
                hasCenterArmrest: false,
                hasBackrest: true,
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Grand Boulevard Bench',
            values: {
                colorway: 'modern_slate',
                accentColor: '',
                widthSpan: 2.00,
                hasCenterArmrest: true,
                hasBackrest: true,
                nightMode: false,
                scale: 1.10
            }
        },
        night_or_state: {
            label: 'Night Plaza Bench',
            values: {
                colorway: 'cedar_cast_iron',
                accentColor: '#FF9E2C',
                widthSpan: 1.70,
                hasCenterArmrest: true,
                hasBackrest: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Backless Promenade Bench',
            values: {
                colorway: 'modern_slate',
                accentColor: '#00E5FF',
                widthSpan: 1.50,
                hasCenterArmrest: false,
                hasBackrest: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['urban_street_lamp', 'city_trash_bin', 'sidewalk_planter_box', 'bus_stop_shelter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_cast_iron', 'heritage_green', 'modern_slate'], 'cedar_cast_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 2.00, 1.60);
    const hasCenterArmrest = options.hasCenterArmrest !== undefined ? Boolean(options.hasCenterArmrest) : true;
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCenterArmrest, hasBackrest, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cedar_cast_iron: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            iron: '#343B44',
            brass: '#D4A24C',
            pad: '#252A30',
            glow: '#FF9E2C'
        },
        heritage_green: {
            wood: '#8A5A34',
            woodDark: '#5C3A1E',
            iron: '#284C3D',
            brass: '#CFA04E',
            pad: '#22282B',
            glow: '#FFD27A'
        },
        modern_slate: {
            wood: '#6E5A49',
            woodDark: '#4B3C30',
            iron: '#454E59',
            brass: '#B8C4D0',
            pad: '#1F2329',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_cast_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        seatH: 0.45 * S,
        seatD: 0.50 * S,
        backTopY: 0.86 * S,
        backTiltRad: 0.24,
        slatThick: 0.032 * S,
        slatDepth: 0.076 * S,
        frameInsetX: 0.14 * S,
        frameThickX: 0.044 * S,
        legFrontZ: 0.20 * S,
        legRearZ: -0.20 * S,
        footPadW: 0.088 * S,
        footPadH: 0.022 * S,
        footPadD: 0.105 * S,
        gasketH: 0.010 * S,
        cradleY: 0.395 * S,
        stretcherY: 0.165 * S,
        armTopY: 0.635 * S,
        rArm: 0.017 * S,
        rStrut: 0.014 * S,
        rRing: 0.068 * S,
        rBolt: 0.0085 * S,
        plaqueW: 0.22 * S,
        plaqueH: 0.062 * S,
        plaqueD: 0.010 * S,
        hasCenterArmrest,
        hasBackrest
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matWoodTrim = makeMat('mat_bench_wood_trim', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.72,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.42,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_bench_pad', 'stone_mineral', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2D18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE70';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#9E7835';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F2D28B';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CIVIC PLAZA', w * 0.5, h * 0.39, w - 76);
        ctx.font = '600 24px sans-serif';
        ctx.fillStyle = '#D6B064';
        ctx.fillText('EST. 1998  •  SECTOR 04', w * 0.5, h * 0.70, w - 84);
    }, {
        width: 512,
        height: 160,
        roughness: 0.28,
        metalness: 0.52,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_cast_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_trim) matByName.mat_bench_wood_trim.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.08);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    const seatGroup = makeGroup('bench_seat_assembly');
    const backGroup = makeGroup('bench_backrest_assembly');
    animGroup.add(seatGroup, backGroup);

    const frameHalfSpan = L.benchW * 0.5 - L.frameInsetX;
    const frameSpecs = [
        { tag: 'l', x: frameHalfSpan, isEnd: true },
        { tag: 'r', x: -frameHalfSpan, isEnd: true }
    ];
    if (L.hasCenterArmrest) {
        frameSpecs.push({ tag: 'c', x: 0, isEnd: false });
    }

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footPadW, L.footPadH, L.footPadD, 0.006 * S, 2, smoothVal));
    const gasketGeo = makeRoundedBox(L.footPadW + 0.010 * S, L.gasketH, L.footPadD + 0.010 * S, 0.004 * S, 1, 2.5);
    const hexBoltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rBolt * 1.15, 0],
        [L.rBolt * 1.1, 0.004 * S],
        [L.rBolt * 0.65, 0.009 * S],
        [0, 0.011 * S]
    ], lodSeg(8, 6));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.013 * S, lodSeg(8, 6), lodSeg(16, 10));
    ringGeo.rotateY(Math.PI * 0.5);
    const bossGeo = makeLatheProfile([
        [0, -0.016 * S],
        [0.022 * S, -0.016 * S],
        [0.024 * S, 0],
        [0.022 * S, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(10, 6));
    bossGeo.rotateZ(Math.PI * 0.5);

    for (const fSpec of frameSpecs) {
        const fx = fSpec.x;
        const tag = fSpec.tag;

        for (const [zTag, lz] of [['f', L.legFrontZ], ['b', L.legRearZ]]) {
            const gasket = makeMesh(`bench_gasket_${tag}_${zTag}`, gasketGeo, matPad);
            gasket.position.set(fx, L.gasketH * 0.5, lz);
            const foot = markNamedPart(makeMesh(`bench_foot_${tag}_${zTag}`, footPadGeo, matIron));
            foot.position.set(fx, L.gasketH + L.footPadH * 0.5 - 0.002 * S, lz);
            seatGroup.add(gasket, foot);

            for (const bx of [-0.026 * S, 0.026 * S]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}_${zTag}_${bx > 0 ? 'l' : 'r'}`, hexBoltGeo, matBrass, false);
                bolt.position.set(fx + bx, L.gasketH + L.footPadH + 0.003 * S, lz + (zTag === 'f' ? 0.028 * S : -0.028 * S));
                seatGroup.add(bolt);
            }
        }

        const legFrontPts = [
            [fx, L.gasketH + L.footPadH * 0.5, L.legFrontZ],
            [fx, L.seatH * 0.45, L.legFrontZ - 0.018 * S],
            [fx, L.cradleY + 0.018 * S, L.legFrontZ - 0.004 * S]
        ];
        const legRearPts = [
            [fx, L.gasketH + L.footPadH * 0.5, L.legRearZ],
            [fx, L.seatH * 0.45, L.legRearZ + 0.016 * S],
            [fx, L.cradleY + 0.018 * S, L.legRearZ + 0.004 * S]
        ];
        const legFrontGeo = makeTaperedTube(legFrontPts, [0.024 * S, 0.020 * S, 0.023 * S], lodSeg(10, 6), lodSeg(8, 6), {
            profile: 'rect',
            squareness: 0.65,
            normalHint: [1, 0, 0]
        });
        const legRearGeo = makeTaperedTube(legRearPts, [0.024 * S, 0.020 * S, 0.023 * S], lodSeg(10, 6), lodSeg(8, 6), {
            profile: 'rect',
            squareness: 0.65,
            normalHint: [1, 0, 0]
        });
        const legFront = markNamedPart(makeMesh(`bench_leg_front_${tag}`, legFrontGeo, matIron));
        const legRear = markNamedPart(makeMesh(`bench_leg_rear_${tag}`, legRearGeo, matIron));
        seatGroup.add(legFront, legRear);

        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThickX, 0.036 * S, L.seatD - 0.02 * S, 0.009 * S, 2, smoothVal));
        const cradle = markNamedPart(makeMesh(`bench_cradle_${tag}`, cradleGeo, matIron));
        cradle.position.set(fx, L.cradleY, 0);
        seatGroup.add(cradle);

        const archPts = [
            [fx, L.stretcherY, L.legFrontZ - 0.012 * S],
            [fx, L.stretcherY + 0.075 * S, 0.08 * S],
            [fx, L.stretcherY + 0.095 * S, 0],
            [fx, L.stretcherY + 0.075 * S, -0.08 * S],
            [fx, L.stretcherY, L.legRearZ + 0.012 * S]
        ];
        const archGeo = makeTaperedTube(archPts, 0.015 * S, lodSeg(12, 8), lodSeg(8, 6), {
            profile: 'round',
            normalHint: [1, 0, 0]
        });
        const archMesh = makeMesh(`bench_side_arch_${tag}`, archGeo, matIron);
        seatGroup.add(archMesh);

        if (fSpec.isEnd) {
            const ringMesh = makeMesh(`bench_side_medallion_${tag}`, ringGeo, matIron);
            ringMesh.position.set(fx, L.cradleY - 0.082 * S, 0);
            const bossMesh = makeMesh(`bench_side_boss_${tag}`, bossGeo, matBrass);
            bossMesh.position.set(fx, L.cradleY - 0.082 * S, 0);
            seatGroup.add(ringMesh, bossMesh);
        }

        const armPts = L.hasBackrest
            ? [
                [fx, L.cradleY + 0.010 * S, L.legFrontZ - 0.015 * S],
                [fx, L.armTopY - 0.018 * S, L.legFrontZ - 0.010 * S],
                [fx, L.armTopY, 0.04 * S],
                [fx, L.armTopY - 0.008 * S, -0.16 * S],
                [fx, L.armTopY - 0.032 * S, -0.255 * S]
            ]
            : [
                [fx, L.cradleY + 0.010 * S, L.legFrontZ - 0.015 * S],
                [fx, L.armTopY - 0.055 * S, L.legFrontZ - 0.010 * S],
                [fx, L.armTopY - 0.040 * S, 0],
                [fx, L.armTopY - 0.055 * S, L.legRearZ + 0.010 * S],
                [fx, L.cradleY + 0.010 * S, L.legRearZ + 0.015 * S]
            ];
        const armTubeGeo = makeTaperedTube(armPts, L.rArm, lodSeg(14, 8), lodSeg(8, 6), {
            profile: 'd_trim',
            normalHint: [0, 1, 0]
        });
        const armTube = markNamedPart(makeMesh(`bench_armrest_frame_${tag}`, armTubeGeo, matIron));
        seatGroup.add(armTube);

        const armPadLen = L.hasBackrest ? 0.34 * S : 0.28 * S;
        const armPadY = L.hasBackrest ? L.armTopY + 0.014 * S : L.armTopY - 0.026 * S;
        const armPadZ = L.hasBackrest ? 0.01 * S : 0;
        const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, armPadLen, 0.008 * S, 2, smoothVal));
        const armPad = makeMesh(`bench_armrest_pad_${tag}`, armPadGeo, matWoodTrim);
        armPad.position.set(fx, armPadY, armPadZ);
        seatGroup.add(armPad);
    }

    const tieLen = frameHalfSpan * 2 + 0.02 * S;
    const frontTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(tieLen, 0.034 * S, 0.034 * S, 0.007 * S, 2, smoothVal));
    const frontTie = markNamedPart(makeMesh('bench_tie_beam_front', frontTieGeo, matIron));
    frontTie.position.set(0, L.cradleY - 0.012 * S, L.legFrontZ - 0.055 * S);
    const rearTie = markNamedPart(makeMesh('bench_tie_beam_rear', frontTieGeo, matIron));
    rearTie.position.set(0, L.cradleY - 0.012 * S, L.legRearZ + 0.055 * S);
    seatGroup.add(frontTie, rearTie);

    makeStrutBetween('bench_lower_stretcher', [-frameHalfSpan, L.stretcherY, 0], [frameHalfSpan, L.stretcherY, 0], L.rStrut, matIron, {
        parent: seatGroup,
        embed: 0.020 * S
    });
    makeStrutBetween('bench_under_brace_l', [-frameHalfSpan, L.stretcherY + 0.01 * S, 0], [-frameHalfSpan * 0.35, L.cradleY - 0.01 * S, L.legRearZ + 0.055 * S], L.rStrut * 0.85, matIron, {
        parent: seatGroup,
        embed: 0.018 * S
    });
    makeStrutBetween('bench_under_brace_r', [frameHalfSpan, L.stretcherY + 0.01 * S, 0], [frameHalfSpan * 0.35, L.cradleY - 0.01 * S, L.legRearZ + 0.055 * S], L.rStrut * 0.85, matIron, {
        parent: seatGroup,
        embed: 0.018 * S
    });

    const ledHousingW = L.benchW * 0.72;
    const ledHousingGeo = makeRoundedBox(ledHousingW, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    const ledHousing = makeMesh('bench_led_housing', ledHousingGeo, matIron);
    ledHousing.position.set(0, L.cradleY - 0.034 * S, L.legFrontZ - 0.055 * S);
    const ledStripGeo = makeRoundedBox(ledHousingW - 0.03 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    const ledStrip = makeMesh('bench_led_strip', ledStripGeo, matGlow, false);
    ledStrip.position.set(0, L.cradleY - 0.044 * S, L.legFrontZ - 0.055 * S);
    seatGroup.add(ledHousing, ledStrip);

    const seatSlatConfigs = [
        { z: 0.210 * S, yOff: -0.012 * S, tiltX: 0.22 },
        { z: 0.112 * S, yOff: 0.004 * S, tiltX: 0.03 },
        { z: 0.010 * S, yOff: 0.000 * S, tiltX: -0.04 },
        { z: -0.092 * S, yOff: -0.004 * S, tiltX: -0.07 },
        { z: -0.190 * S, yOff: 0.002 * S, tiltX: -0.10 }
    ];
    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatDepth, 0.009 * S, 2, smoothVal));
    for (const [idx, cfg] of seatSlatConfigs.entries()) {
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${idx + 1}`, seatSlatGeo, matWood));
        const microTilt = (rand() - 0.5) * 0.012;
        slat.position.set(0, L.seatH - L.slatThick * 0.5 + cfg.yOff, cfg.z);
        slat.rotation.set(cfg.tiltX + microTilt, 0, (rand() - 0.5) * 0.006);
        seatGroup.add(slat);

        for (const fSpec of frameSpecs) {
            const bolt = makeMesh(`bench_seat_bolt_${idx + 1}_${fSpec.tag}`, rivetGeo, matBrass, false);
            bolt.position.set(fSpec.x, L.seatH + cfg.yOff + 0.001 * S, cfg.z);
            bolt.rotation.x = cfg.tiltX;
            seatGroup.add(bolt);
        }
    }

    if (L.hasBackrest) {
        const backOriginY = L.cradleY + 0.015 * S;
        const backOriginZ = L.legRearZ + 0.005 * S;

        for (const fSpec of frameSpecs) {
            const fx = fSpec.x;
            const tag = fSpec.tag;
            const stanPts = [
                [fx, L.cradleY - 0.005 * S, backOriginZ + 0.02 * S],
                [fx, backOriginY + 0.12 * S, backOriginZ - 0.035 * S],
                [fx, backOriginY + 0.28 * S, backOriginZ - 0.085 * S],
                [fx, L.backTopY - 0.02 * S, backOriginZ - 0.130 * S]
            ];
            const stanGeo = makeTaperedTube(stanPts, [0.021 * S, 0.019 * S, 0.017 * S, 0.015 * S], lodSeg(12, 8), lodSeg(8, 6), {
                profile: 'rect',
                squareness: 0.65,
                normalHint: [1, 0, 0]
            });
            const stanMesh = markNamedPart(makeMesh(`bench_back_stanchion_${tag}`, stanGeo, matIron));
            backGroup.add(stanMesh);
        }

        const backSlatHeights = [0.13 * S, 0.23 * S, 0.33 * S, 0.43 * S];
        const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatDepth * 1.04, L.slatThick, 0.009 * S, 2, smoothVal));
        let topSlatPos = [0, backOriginY + 0.43 * S, backOriginZ - 0.10 * S];

        for (const [idx, hDist] of backSlatHeights.entries()) {
            const sy = backOriginY + Math.cos(L.backTiltRad) * hDist;
            const sz = backOriginZ - Math.sin(L.backTiltRad) * hDist + 0.018 * S;
            const slat = markNamedPart(makeMesh(`bench_back_slat_${idx + 1}`, backSlatGeo, matWood));
            slat.position.set(0, sy, sz);
            slat.rotation.set(-L.backTiltRad + (rand() - 0.5) * 0.010, 0, (rand() - 0.5) * 0.005);
            backGroup.add(slat);
            if (idx === backSlatHeights.length - 1) topSlatPos = [0, sy, sz];

            for (const fSpec of frameSpecs) {
                const fBolt = makeMesh(`bench_back_bolt_${idx + 1}_${fSpec.tag}`, rivetGeo, matBrass, false);
                fBolt.position.set(fSpec.x, sy, sz + L.slatThick * 0.5 + 0.001 * S);
                fBolt.rotation.set(Math.PI * 0.5 - L.backTiltRad, 0, 0);
                backGroup.add(fBolt);
            }
        }

        const braceBotY = backOriginY + 0.06 * S;
        const braceBotZ = backOriginZ - 0.025 * S;
        const braceTopY = backOriginY + 0.36 * S;
        const braceTopZ = backOriginZ - 0.105 * S;
        makeStrutBetween('bench_rear_xbrace_1', [-frameHalfSpan, braceBotY, braceBotZ], [0, braceTopY, braceTopZ], L.rStrut * 0.80, matIron, {
            parent: backGroup,
            embed: 0.015 * S
        });
        makeStrutBetween('bench_rear_xbrace_2', [frameHalfSpan, braceBotY, braceBotZ], [0, braceTopY, braceTopZ], L.rStrut * 0.80, matIron, {
            parent: backGroup,
            embed: 0.015 * S
        });

        const plaqueAnchor = makeGroup('bench_plaque_anchor');
        plaqueAnchor.position.set(topSlatPos[0], topSlatPos[1], topSlatPos[2] + L.slatThick * 0.5 + L.plaqueD * 0.5 - 0.001 * S);
        plaqueAnchor.rotation.set(-L.backTiltRad, 0, 0);
        backGroup.add(plaqueAnchor);

        const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.004 * S, 2, 2.4));
        const plaqueFrame = markNamedPart(makeMesh('bench_heritage_plaque', plaqueFrameGeo, matBrass));
        plaqueAnchor.add(plaqueFrame);
        mountSurfaceDecal('bench_plaque_face', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.78], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: plaqueAnchor
        });
        backSlatGeo.dispose();
    } else {
        const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH * 0.80, L.plaqueD, 0.004 * S, 2, 2.4));
        const plaqueFrame = markNamedPart(makeMesh('bench_heritage_plaque', plaqueFrameGeo, matBrass));
        plaqueFrame.position.set(0, L.cradleY - 0.012 * S, L.legFrontZ - 0.038 * S);
        seatGroup.add(plaqueFrame);
        mountSurfaceDecal('bench_plaque_face', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.86, L.plaqueH * 0.64], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: seatGroup
        });
    }

    footPadGeo.dispose();
    gasketGeo.dispose();
    hexBoltGeo.dispose();
    rivetGeo.dispose();
    ringGeo.dispose();
    bossGeo.dispose();
    frontTieGeo.dispose();
    seatSlatGeo.dispose();

    const seatOffsetX = L.hasCenterArmrest ? -L.benchW * 0.24 : 0;
    addSocket('seat_point', animGroup, [seatOffsetX, L.seatH, 0.03 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    if (L.hasCenterArmrest || widthSpan >= 1.40) {
        addSocket('seat_point_2', animGroup, [L.benchW * 0.24, L.seatH, 0.03 * S], [0, 0, 0], {
            accepts: ['character_rider', 'prop_small']
        });
    }

    addAutoCollider(seatGroup, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (L.hasBackrest) {
        addAutoCollider(backGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}