// Asset: rejuvenation_antler_rack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Druid rejuvenation stag antler headpiece with host-envelope circlet, articulated lotus brow core, and asymmetric charms.

export const meta = {
    id: 'rejuvenation_antler_rack',
    name: 'Rejuvenation Antler Rack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'rejuvenation_aura'],
    sceneTags: ['antler', 'crown', 'druid', 'rejuvenation', 'wearable', 'fantasy', 'hat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_grove', options: ['emerald_grove', 'autumn_amber', 'moonlit_frost'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.98, max: 1.16, step: 0.02 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        tineTier: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCharms: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Emerald Grove Crown',
            values: { colorway: 'emerald_grove', fitClearance: 1.04, spanRatio: 1.0, tineTier: 3, hasCharms: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Fawn Sapling Rack',
            values: { colorway: 'emerald_grove', fitClearance: 0.98, spanRatio: 0.8, tineTier: 2, hasCharms: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Elder Stag Sovereign',
            values: { colorway: 'autumn_amber', fitClearance: 1.12, spanRatio: 1.3, tineTier: 4, hasCharms: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Rejuvenation Bloom',
            values: { colorway: 'moonlit_frost', fitClearance: 1.04, spanRatio: 1.1, tineTier: 3, hasCharms: true, openAmount: 1.0, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bare Autumn Antlers',
            values: { colorway: 'autumn_amber', fitClearance: 1.08, spanRatio: 1.2, tineTier: 4, hasCharms: false, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['druid_staff_of_bloom', 'forest_sage_cape', 'healing_dew_flask', 'mossy_stag_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_grove', 'autumn_amber', 'moonlit_frost'], 'emerald_grove');
    const fitClearance = clamp(options.fitClearance, 0.98, 1.16, 1.04);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const tineTier = clampInt(options.tineTier, 2, 4, 3);
    const hasCharms = options.hasCharms !== undefined ? Boolean(options.hasCharms) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, spanRatio, tineTier, hasCharms, openAmount, nightMode });

    const PALETTES = {
        emerald_grove: {
            bark: '#6E4726',
            antler: '#E8D9BE',
            brass: '#D4A24C',
            moss: '#3B8C5A',
            cloth: '#2E6F40',
            core: '#3EF29B',
            glass: '#A4F9D2'
        },
        autumn_amber: {
            bark: '#5A3A22',
            antler: '#DFC59C',
            brass: '#CFA049',
            moss: '#B85D2B',
            cloth: '#8E3B2E',
            core: '#FF9E2C',
            glass: '#FFD599'
        },
        moonlit_frost: {
            bark: '#4A5260',
            antler: '#EEF5FB',
            brass: '#B8C4D0',
            moss: '#3E828E',
            cloth: '#2F6FD6',
            core: '#00E5FF',
            glass: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_grove;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42;
    const clr = evalWearableClearance('hat', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.05
    });

    const innerRx = Math.max(clr.innerRx || 0.168, 0.168);
    const innerRz = Math.max(clr.innerRz || 0.178, 0.178);

    const L = strictLayout({
        headH,
        spanRatio,
        tineTier,
        innerRx,
        innerRz,
        rBand: 0.017,
        bandRx: innerRx + 0.017,
        bandRz: innerRz + 0.017,
        bandY: 0.022,
        browPeakY: 0.056,
        burrX: (innerRx + 0.014) * 0.88,
        burrY: 0.036,
        burrZ: 0.018,
        rBurr: 0.027,
        rBeamBase: 0.019,
        rackSpanX: 0.28 * spanRatio,
        rackHeightY: 0.34 * spanRatio,
        rackSweepZ: 0.14 * spanRatio,
        coreY: 0.092,
        coreZ: innerRz + 0.036,
        rCrystal: 0.028
    });

    const matBark = makeMat('mat_druid_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matAntler = makeMat('mat_stag_antler', 'organic_skin', {
        color: pal.antler, roughness: 0.50, metalness: 0.03, microKind: 'horn_bone',
        aoMode: 'warm', aoBottom: 0.68, aoTop: 1.04
    });
    const matBrass = makeMat('mat_gilded_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_grove_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.66, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_ribbon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCore = makeMat('mat_rejuv_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.3, 1.55] });

    const matGlass = makeMat('mat_dew_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });

    const decalSigilMat = makeCanvasDecal('mat_druid_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = '#241B14';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.04;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rOuter * 0.52);
        ctx.lineTo(cx, cy - rOuter * 0.52);
        ctx.stroke();

        for (const s of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx, cy + rOuter * 0.18);
            ctx.quadraticCurveTo(cx + s * rOuter * 0.48, cy + rOuter * 0.04, cx + s * rOuter * 0.32, cy - rOuter * 0.34);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx, cy - rOuter * 0.10);
            ctx.quadraticCurveTo(cx + s * rOuter * 0.24, cy - rOuter * 0.22, cx + s * rOuter * 0.16, cy - rOuter * 0.44);
            ctx.stroke();
        }

        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(cx, cy - rOuter * 0.52, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.22,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_grove;
        if (matByName.mat_druid_bark) matByName.mat_druid_bark.color.set(p.bark);
        if (matByName.mat_stag_antler) matByName.mat_stag_antler.color.set(p.antler);
        if (matByName.mat_gilded_brass) matByName.mat_gilded_brass.color.set(p.brass);
        if (matByName.mat_grove_moss) matByName.mat_grove_moss.color.set(p.moss);
        if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(p.cloth);
        if (matByName.mat_dew_glass) matByName.mat_dew_glass.color.set(p.glass);
        if (matByName.mat_rejuv_core) {
            matByName.mat_rejuv_core.color.set(p.core);
            setDayEmissive(matByName.mat_rejuv_core, p.core, 0.35);
            setNightEmissive(matByName.mat_rejuv_core, p.core, 1.55);
        }
        if (matByName.mat_druid_sigil_decal) {
            setDayEmissive(matByName.mat_druid_sigil_decal, p.core, 0.18);
            setNightEmissive(matByName.mat_druid_sigil_decal, p.core, 0.95);
        }
    });

    // ---- 1. Sculpted Druid Circlet & Gilded Trim Rails ----
    const ringPts = [];
    const trimTopPts = [];
    const trimBotPts = [];
    const ringSegs = 28;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        const sinA = Math.sin(a);
        const cosA = Math.cos(a);
        const frontLift = Math.pow(Math.max(0, cosA), 2.4) * 0.024;
        const backLift = Math.pow(Math.max(0, -cosA), 2.2) * 0.012;
        const y = L.bandY + frontLift + backLift;
        const x = sinA * L.bandRx;
        const z = cosA * L.bandRz;
        ringPts.push([x, y, z]);
        trimTopPts.push([sinA * (L.bandRx + 0.005), y + 0.014, cosA * (L.bandRz + 0.005)]);
        trimBotPts.push([sinA * (L.bandRx + 0.005), y - 0.012, cosA * (L.bandRz + 0.005)]);
    }

    const circletBand = markNamedPart(makeMesh(
        'circlet_bark_band',
        makeTaperedTube(ringPts, L.rBand, 36, 10, { closed: true, profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] }),
        matBark
    ));
    const trimUpper = makeMesh(
        'circlet_brass_trim_upper',
        makeTaperedTube(trimTopPts, 0.0052, 32, 6, { closed: true }),
        matBrass
    );
    const trimLower = makeMesh(
        'circlet_brass_trim_lower',
        makeTaperedTube(trimBotPts, 0.0046, 32, 6, { closed: true }),
        matBrass
    );
    animGroup.add(circletBand, trimUpper, trimLower);

    // Circumferential brass rivets & side leaf clasps
    const rivetAngles = [0.55, 1.35, 2.25, -0.55, -1.35, -2.25];
    for (const [idx, ang] of rivetAngles.entries()) {
        const rx = Math.sin(ang) * (L.bandRx + 0.013);
        const rz = Math.cos(ang) * (L.bandRz + 0.013);
        const ry = L.bandY + Math.pow(Math.max(0, Math.cos(ang)), 2.4) * 0.024 + Math.pow(Math.max(0, -Math.cos(ang)), 2.2) * 0.012;
        const clasp = makeMesh(`circlet_clasp_${idx + 1}`, makeRoundedBox(0.022, 0.028, 0.012, 0.004, 2, 2.4), matBrass);
        clasp.position.set(rx, ry, rz);
        clasp.rotation.y = ang;
        animGroup.add(clasp);
    }

    // ---- 2. Front Brow Crest & Back Clasp (4-View Detail) ----
    const browShieldGeo = makeBeveledExtrude([
        [0, -0.030], [0.036, -0.014], [0.044, 0.018], [0.022, 0.044],
        [0, 0.052], [-0.022, 0.044], [-0.044, 0.018], [-0.036, -0.014]
    ], 0.022, 0.005, { bevelSegments: 2 });
    const browShield = markNamedPart(makeMesh('brow_crest_plate', browShieldGeo, matBrass));
    browShield.position.set(0, L.browPeakY, L.bandRz + 0.006);
    animGroup.add(browShield);

    const browMedallion = makeMesh(
        'brow_sigil_disc',
        makeLatheProfile([[0, -0.006], [0.026, -0.006], [0.028, 0.0], [0.025, 0.007], [0, 0.007]], 18),
        matBark
    );
    browMedallion.rotation.x = Math.PI * 0.5;
    browMedallion.position.set(0, L.browPeakY + 0.002, L.bandRz + 0.020);
    animGroup.add(browMedallion);
    mountSurfaceDecal('brow_sigil_decal', browMedallion, decalSigilMat, [0.044, 0.044], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // Rear druid knot clasp for back_34 richness
    const rearClasp = markNamedPart(makeMesh(
        'rear_clasp_plate',
        makeRoundedBox(0.064, 0.046, 0.024, 0.008, 2, 2.5),
        matBrass
    ));
    rearClasp.position.set(0, L.bandY + 0.012, -(L.bandRz + 0.008));
    const rearCabochon = makeMesh(
        'rear_clasp_gem',
        makeFaceted(new THREE.OctahedronGeometry(0.016, 0)),
        matCore,
        false
    );
    rearCabochon.scale.set(1.0, 1.15, 0.65);
    rearCabochon.position.set(0, L.bandY + 0.012, -(L.bandRz + 0.020));
    animGroup.add(rearClasp, rearCabochon);

    // ---- 3. Rejuvenation Core Pivot & Articulated Lotus Petals ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.007, bobHz: 0.85 }
    }));
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', {
        pos: [0, openAmount * 0.018, openAmount * 0.008],
        rot: [0, openAmount * 0.45, 0]
    });
    const coreGem = markNamedPart(makeMesh(
        'rejuv_core_crystal',
        makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)),
        matCore,
        false
    ));
    coreGem.scale.set(0.82, 1.48, 0.78);
    const coreHalo = makeMesh(
        'rejuv_core_halo',
        new THREE.TorusGeometry(L.rCrystal * 1.42, 0.0045, 8, 20),
        matGlass,
        false
    );
    coreHalo.rotation.x = Math.PI * 0.14;
    coreOffset.add(coreGem, coreHalo);

    const petalShape = [
        [0, 0], [0.014, 0.010], [0.020, 0.036], [0.010, 0.064],
        [0, 0.074], [-0.010, 0.064], [-0.020, 0.036], [-0.014, 0.010]
    ];
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const petalPivot = markNamedPart(mountPivotAtLocal(`petal_${side}_pivot`, animGroup, [sgn * 0.024, L.browPeakY + 0.014, L.bandRz + 0.014], {
            role: 'petal_bloom',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-48, 8] } : { z: [-8, 48] },
            defaultOpenRatio: openAmount
        }));
        const petalOffset = makeOffsetGroup(petalPivot, `petal_${side}_offset`, {
            rot: [0.14, sgn * -0.18, sgn * -(0.18 + openAmount * 0.56)]
        });
        const petalMesh = makeMesh(
            `brow_lotus_petal_${side}`,
            makeBeveledExtrude(petalShape, 0.008, 0.0025, { bevelSegments: 2 }),
            matBrass
        );
        petalMesh.position.set(0, -0.006, 0);
        petalOffset.add(petalMesh);
    }

    // ---- 4. Branching Stag Antler Rack (Left & Right) ----
    const burrProfile = [
        [0, -0.016], [L.rBurr * 0.86, -0.016], [L.rBurr * 1.12, -0.004],
        [L.rBurr * 1.24, 0.006], [L.rBurr * 1.06, 0.016], [L.rBeamBase * 1.02, 0.026], [0, 0.026]
    ];

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const asymTilt = side === 'l' ? 1.03 : 0.97;
        const bx = sgn * L.burrX;
        const by = L.burrY;
        const bz = L.burrZ;

        // Sculpted brass collar + bone coronet burr embedded into circlet
        const collar = makeMesh(
            `antler_collar_${side}`,
            makeLatheProfile([[0, -0.014], [L.rBurr * 1.18, -0.014], [L.rBurr * 1.28, 0.002], [L.rBurr * 1.08, 0.014], [0, 0.014]], 14),
            matBrass
        );
        collar.position.set(bx, by - 0.006, bz);
        collar.rotation.z = -sgn * 0.42;
        animGroup.add(collar);

        const burr = markNamedPart(makeMesh(`antler_burr_${side}`, makeLatheProfile(burrProfile, 14), matAntler));
        burr.position.set(bx, by + 0.004, bz);
        burr.rotation.z = -sgn * 0.44;
        animGroup.add(burr);

        // Main sweeping stag beam
        const sx = L.rackSpanX * asymTilt;
        const sy = L.rackHeightY * asymTilt;
        const sz = L.rackSweepZ;
        const p0 = [bx, by + 0.002, bz];
        const p1 = [bx + sgn * sx * 0.34, by + sy * 0.24, bz - sz * 0.24];
        const p2 = [bx + sgn * sx * 0.72, by + sy * 0.56, bz - sz * 0.46];
        const p3 = [bx + sgn * sx * 0.92, by + sy * 0.84, bz - sz * 0.22];
        const p4 = [bx + sgn * sx * 0.78, by + sy * 1.04, bz + sz * 0.08];

        const beamMesh = markNamedPart(makeMesh(
            `antler_beam_${side}`,
            makeTaperedTube([p0, p1, p2, p3, p4], [L.rBeamBase, L.rBeamBase * 0.84, L.rBeamBase * 0.68, L.rBeamBase * 0.48, 0.0055], 20, 10),
            matAntler
        ));
        animGroup.add(beamMesh);

        // Tier 1: Brow tine sweeping forward & upward
        const browTinePts = [
            p1,
            [p1[0] + sgn * 0.032 * spanRatio, p1[1] + 0.036 * spanRatio, p1[2] + 0.072 * spanRatio],
            [p1[0] + sgn * 0.044 * spanRatio, p1[1] + 0.098 * spanRatio, p1[2] + 0.112 * spanRatio]
        ];
        animGroup.add(makeMesh(
            `antler_brow_tine_${side}`,
            makeTaperedTube(browTinePts, [L.rBeamBase * 0.62, L.rBeamBase * 0.38, 0.0048], 10, 8),
            matAntler
        ));

        // Tier 2: Bez/Trez outer tine
        if (tineTier >= 2) {
            const trezPts = [
                p2,
                [p2[0] + sgn * 0.065 * spanRatio, p2[1] + 0.055 * spanRatio, p2[2] + 0.035 * spanRatio],
                [p2[0] + sgn * 0.095 * spanRatio, p2[1] + 0.132 * spanRatio, p2[2] + 0.068 * spanRatio]
            ];
            animGroup.add(makeMesh(
                `antler_trez_tine_${side}`,
                makeTaperedTube(trezPts, [L.rBeamBase * 0.56, L.rBeamBase * 0.34, 0.0045], 10, 8),
                matAntler
            ));
        }

        // Tier 3: Royal back-crown fork
        if (tineTier >= 3) {
            const royalPts = [
                p3,
                [p3[0] + sgn * 0.048 * spanRatio, p3[1] + 0.064 * spanRatio, p3[2] - 0.042 * spanRatio],
                [p3[0] + sgn * 0.032 * spanRatio, p3[1] + 0.128 * spanRatio, p3[2] - 0.056 * spanRatio]
            ];
            animGroup.add(makeMesh(
                `antler_royal_tine_${side}`,
                makeTaperedTube(royalPts, [L.rBeamBase * 0.44, L.rBeamBase * 0.28, 0.0042], 10, 7),
                matAntler
            ));
        }

        // Tier 4: Inner imperial crown tine
        if (tineTier >= 4) {
            const imperialPts = [
                [p2[0] * 0.5 + p3[0] * 0.5, p2[1] * 0.5 + p3[1] * 0.5, p2[2] * 0.5 + p3[2] * 0.5],
                [p3[0] - sgn * 0.042 * spanRatio, p3[1] + 0.062 * spanRatio, p3[2] + 0.018 * spanRatio],
                [p3[0] - sgn * 0.074 * spanRatio, p3[1] + 0.124 * spanRatio, p3[2] + 0.032 * spanRatio]
            ];
            animGroup.add(makeMesh(
                `antler_imperial_tine_${side}`,
                makeTaperedTube(imperialPts, [L.rBeamBase * 0.42, L.rBeamBase * 0.26, 0.004], 10, 7),
                matAntler
            ));
        }

        // Spiral mossy vine wrapping lower beam + sculpted sprout leaves
        const vinePts = [];
        const vineSteps = 12;
        for (let k = 0; k <= vineSteps; k++) {
            const t = k / vineSteps;
            const vx = p0[0] * (1 - t) * (1 - t) + 2 * p1[0] * (1 - t) * t + p2[0] * t * t;
            const vy = p0[1] * (1 - t) * (1 - t) + 2 * p1[1] * (1 - t) * t + p2[1] * t * t;
            const vz = p0[2] * (1 - t) * (1 - t) + 2 * p1[2] * (1 - t) * t + p2[2] * t * t;
            const spiralA = t * Math.PI * 3.6 * sgn;
            const rWrap = L.rBeamBase * (0.98 - t * 0.22);
            vinePts.push([vx + Math.cos(spiralA) * rWrap * 0.55, vy + Math.sin(spiralA) * rWrap * 0.45, vz + Math.sin(spiralA) * rWrap]);
        }
        animGroup.add(makeMesh(`antler_vine_${side}`, makeTaperedTube(vinePts, [0.0052, 0.0036], 16, 6), matMoss));

        // Sprouting botanical leaves tucked into forks
        const leafAnchors = [
            { pos: p1, rot: [0.35, sgn * 0.4, -sgn * 0.55], len: 0.056 },
            { pos: p2, rot: [-0.25, sgn * 0.7, -sgn * 0.35], len: 0.048 }
        ];
        for (const [lIdx, lf] of leafAnchors.entries()) {
            const leafGeo = makeFeatherGeo(lf.len, lf.len * 0.48, 0.005, { segL: 4, ringPts: 6, droop: 0.012, side });
            const leafMesh = makeMesh(`antler_leaf_${side}_${lIdx + 1}`, leafGeo, matMoss);
            leafMesh.position.set(lf.pos[0], lf.pos[1], lf.pos[2]);
            leafMesh.rotation.set(lf.rot[0] + (rand() - 0.5) * 0.12, lf.rot[1], lf.rot[2]);
            animGroup.add(leafMesh);
        }

        // Hanging rejuvenation dewdrop crystal charms on antler forks
        if (hasCharms) {
            const charmAnchors = [
                [p1[0] + sgn * 0.018 * spanRatio, p1[1] + 0.018 * spanRatio, p1[2] + 0.036 * spanRatio],
                [p2[0] + sgn * 0.025 * spanRatio, p2[1] + 0.022 * spanRatio, p2[2] + 0.012 * spanRatio]
            ];
            if (tineTier >= 3) {
                charmAnchors.push([p3[0], p3[1] - 0.008 * spanRatio, p3[2]]);
            }
            for (const [cIdx, anchor] of charmAnchors.entries()) {
                const charmGroup = makeGroup(`dewdrop_charm_${side}_${cIdx + 1}`);
                charmGroup.position.set(anchor[0], anchor[1], anchor[2]);
                const stemLen = 0.024 + (cIdx % 2) * 0.008;
                const stem = makeMesh(
                    `dewdrop_stem_${side}_${cIdx + 1}`,
                    makeTaperedTube([[0, 0.006, 0], [0, -stemLen, 0]], [0.0032, 0.0026], 6, 6),
                    matBrass
                );
                const cap = makeMesh(
                    `dewdrop_cap_${side}_${cIdx + 1}`,
                    makeLatheProfile([[0, 0.004], [0.009, 0.004], [0.012, -0.004], [0, -0.004]], 10),
                    matBrass
                );
                cap.position.set(0, -stemLen, 0);
                const drop = makeMesh(
                    `dewdrop_crystal_${side}_${cIdx + 1}`,
                    makeFaceted(new THREE.OctahedronGeometry(0.0135, 0)),
                    matCore,
                    false
                );
                drop.scale.set(0.76, 1.38, 0.76);
                drop.position.set(0, -stemLen - 0.014, 0);
                charmGroup.add(stem, cap, drop);
                animGroup.add(charmGroup);
            }
        }
    }

    // ---- 5. Asymmetric Skinned Druid Ribbon Tassel (Hero Asymmetry) ----
    if (hasCharms) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [L.burrX * 0.92, L.bandY + 0.016, -0.032], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-24, 34], z: [-28, 28] }
        }));
        const tasselPts = [
            [0, 0.008, 0],
            [0.024, -0.056, -0.018],
            [0.036, -0.132, -0.034],
            [0.044, -0.208, -0.042]
        ];
        const tasselRig = makeSkinnedTube('druid_ribbon_tassel', tasselPts, [0.011, 0.014, 0.016, 0.006], matCloth, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 0.36,
            normalHint: [1, 0, 0]
        });
        const tipBead = makeMesh(
            'tassel_tip_bead',
            makeLatheProfile([[0, -0.016], [0.008, -0.006], [0.011, 0.004], [0.007, 0.012], [0, 0.012]], 10),
            matBrass
        );
        tipBead.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(tipBead);
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addSocket('aura_fx', corePivot, [0, 0.036, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_circlet_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bandY + 0.014, 0],
        halfExtents: [L.bandRx + 0.024, 0.042, L.bandRz + 0.028],
        layer: 'equipment'
    });
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        addCollider({
            name: `col_antler_${side}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (L.burrX + L.rackSpanX * 0.56), L.burrY + L.rackHeightY * 0.56, L.burrZ - L.rackSweepZ * 0.14],
            rot: [0.14, 0, -sgn * 0.42],
            halfExtents: [L.rackSpanX * 0.52, L.rackHeightY * 0.54, 0.11 * spanRatio],
            layer: 'equipment'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}