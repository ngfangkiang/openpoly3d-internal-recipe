// Asset: boar_bristle_hairbrush | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Artisan cushioned boar bristle hairbrush showcase with sculpted wood paddle, pneumatic pad, and optional vanity plinth.

export const meta = {
    id: 'boar_bristle_hairbrush',
    name: 'Artisan Boar Bristle Hairbrush',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'grooming_product'],
    sceneTags: ['ecommerce', 'product', 'hairbrush', 'boar_bristle', 'grooming', 'artisan_wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'ebony_rose', 'beech_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        paddleWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.50, step: 0.04 },
        bristleRows: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut & Brass Hero',
            values: { colorway: 'walnut_brass', accentColor: '', paddleWidth: 0.42, bristleRows: 7, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Travel Beech Brush',
            values: { colorway: 'beech_ivory', accentColor: '', paddleWidth: 0.34, bristleRows: 5, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ebony Paddle',
            values: { colorway: 'ebony_rose', accentColor: '', paddleWidth: 0.50, bristleRows: 9, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Boutique Night Display',
            values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', paddleWidth: 0.46, bristleRows: 7, hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Standalone Ebony Salon',
            values: { colorway: 'ebony_rose', accentColor: '#E8A87C', paddleWidth: 0.38, bristleRows: 9, hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['artisan_wooden_comb', 'ceramic_shaving_bowl', 'brass_vanity_mirror', 'botanical_hair_oil_bottle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'ebony_rose', 'beech_ivory'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const paddleWidth = clamp(options.paddleWidth, 0.34, 0.50, 0.42);
    const bristleRows = clampInt(options.bristleRows, 5, 9, 7);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, paddleWidth, bristleRows, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        walnut_brass: {
            wood: '#7A4B2A', woodDark: '#56331B', brass: '#D4A24C',
            cushion: '#242326', bristle: '#281E17', bristleTip: '#C9A472',
            leather: '#5A3620', plinth: '#2A282B', tray: '#3D3530', glow: '#FF9E2C'
        },
        ebony_rose: {
            wood: '#2F2A2E', woodDark: '#1E1A1D', brass: '#D89682',
            cushion: '#1D1C20', bristle: '#1F1A18', bristleTip: '#D8BA92',
            leather: '#4A2C2A', plinth: '#232227', tray: '#382B2E', glow: '#FFB088'
        },
        beech_ivory: {
            wood: '#C59664', woodDark: '#9A6F42', brass: '#C8A65E',
            cushion: '#353230', bristle: '#3B2B1E', bristleTip: '#E5CFA8',
            leather: '#7C4E2D', plinth: '#36322E', tray: '#4D443B', glow: '#FFD27D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        hasPedestal,
        bristleRows,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.56 * S,
        handleLen: 0.44 * S,
        rHandleMax: 0.056 * S,
        rHandleNeck: 0.036 * S,
        rPommel: 0.048 * S,
        paddleW: paddleWidth * S,
        paddleH: 0.56 * S,
        paddleD: 0.064 * S,
        cushionW: paddleWidth * 0.80 * S,
        cushionH: 0.46 * S,
        cushionD: 0.056 * S,
        bristleLen: 0.072 * S,
        rTuftBase: 0.011 * S,
        rTuftTop: 0.017 * S,
        rPin: 0.0042 * S,
        rMedallion: 0.058 * S,
        brushTiltRad: hasPedestal ? -0.18 : 0.0,
        brushBaseY: hasPedestal ? (0.14 * S + 0.048 * S) : 0.012 * S,
        brushBaseZ: hasPedestal ? -0.02 * S : 0.0,
        paddleCenterY: 0.44 * S + 0.56 * S * 0.45,
        topAnchorY: (hasPedestal ? 0.188 * S : 0.012 * S) + 0.44 * S + 0.56 * S + 0.14 * S
    });

    const matWood = makeMat('mat_brush_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.66, metalness: 0.03, microKind: 'wood', hdrClearcoat: 0.28
    });
    const matWoodRim = makeMat('mat_brush_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_brush_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_brush_cushion', 'secondary_trim', {
        color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matBristle = makeMat('mat_boar_bristle', 'primary_surface', {
        color: pal.bristle, roughness: 0.54, metalness: 0.04
    });
    const matBristleTip = makeMat('mat_boar_tip', 'organic_skin', {
        color: pal.bristleTip, roughness: 0.46, metalness: 0.04
    });
    const matLeather = makeMat('mat_brush_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matTray = makeMat('mat_plinth_tray', 'cloth_accent', {
        color: pal.tray, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_brush_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181517';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F7EFE2';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BOAR BRISTLE', w * 0.5, h * 0.39, w - 48);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('100% NATURAL • HANDCRAFTED', w * 0.5, h * 0.72, w - 56);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_brush_medallion_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A211B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5E6CC';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATELIER', w * 0.5, h * 0.42, w * 0.64);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('BOAR 100%', w * 0.5, h * 0.64, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
        if (matByName.mat_brush_wood_dark) matByName.mat_brush_wood_dark.color.set(p.woodDark);
        if (matByName.mat_brush_brass) matByName.mat_brush_brass.color.set(p.brass);
        if (matByName.mat_brush_cushion) matByName.mat_brush_cushion.color.set(p.cushion);
        if (matByName.mat_boar_bristle) matByName.mat_boar_bristle.color.set(p.bristle);
        if (matByName.mat_boar_tip) matByName.mat_boar_tip.color.set(p.bristleTip);
        if (matByName.mat_brush_leather) matByName.mat_brush_leather.color.set(p.leather);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
        if (matByName.mat_plinth_tray) matByName.mat_plinth_tray.color.set(p.tray);
        if (matByName.mat_showcase_glow) {
            matByName.mat_showcase_glow.color.set(g);
            setDayEmissive(matByName.mat_showcase_glow, g, 0.22);
            setNightEmissive(matByName.mat_showcase_glow, g, 1.45);
        }
        if (matByName.mat_brush_plaque_decal) {
            setDayEmissive(matByName.mat_brush_plaque_decal, g, 0.15);
            setNightEmissive(matByName.mat_brush_plaque_decal, g, 1.15);
        }
    });

    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'vanity_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinth);

        const footGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.048 * S, 0.012 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const trayPad = markNamedPart(makeMesh(
            'vanity_tray_pad',
            makeRoundedBox(L.plinthW - 0.09 * S, 0.022 * S, L.plinthD - 0.09 * S, 0.008 * S, 2, 2.4),
            matTray
        ));
        trayPad.position.set(0, L.plinthH + 0.018 * S + 0.004 * S, 0);
        animGroup.add(trayPad);

        const glowTrim = makeMesh(
            'vanity_plinth_glow_trim',
            makeRoundedBox(L.plinthW - 0.05 * S, 0.010 * S, L.plinthD - 0.05 * S, 0.004 * S, 2, 2.4),
            matGlow,
            false
        );
        glowTrim.position.set(0, L.plinthH + 0.014 * S, 0);
        animGroup.add(glowTrim);

        const plaqueBezel = markNamedPart(makeMesh(
            'vanity_plaque_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.35 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('vanity_plaque_face', plaqueBezel, matPlaque, [0.30 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const cradleBase = markNamedPart(makeMesh(
            'brass_cradle_base',
            makeLatheProfile([
                [0, 0], [0.115 * S, 0], [0.118 * S, 0.018 * S], [0.088 * S, 0.032 * S],
                [0.072 * S, 0.075 * S], [0.064 * S, 0.078 * S], [0.054 * S, 0.042 * S], [0, 0.042 * S]
            ], 18),
            matBrass
        ));
        cradleBase.position.set(0, L.plinthH + 0.012 * S, L.brushBaseZ);
        animGroup.add(cradleBase);

        const neckRestY = L.brushBaseY + L.handleLen * 0.72 * Math.cos(L.brushTiltRad);
        const neckRestZ = L.brushBaseZ + L.handleLen * 0.72 * Math.sin(L.brushTiltRad) - L.rHandleNeck * 0.92;
        for (const sx of [-1, 1]) {
            const armPts = [
                [sx * 0.068 * S, L.plinthH + 0.022 * S, L.brushBaseZ - 0.03 * S],
                [sx * 0.096 * S, L.plinthH + 0.16 * S, neckRestZ - 0.045 * S],
                [sx * 0.064 * S, neckRestY - 0.04 * S, neckRestZ - 0.018 * S],
                [sx * 0.046 * S, neckRestY, neckRestZ + 0.024 * S]
            ];
            const armGeo = makeTaperedTube(armPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 14, 8, {
                profile: 'strap', widthHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`brass_cradle_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBrass));
        }

        const neckYokePts = [
            [-0.048 * S, neckRestY, neckRestZ + 0.026 * S],
            [-0.034 * S, neckRestY, neckRestZ - 0.006 * S],
            [0, neckRestY, neckRestZ - 0.016 * S],
            [0.034 * S, neckRestY, neckRestZ - 0.006 * S],
            [0.048 * S, neckRestY, neckRestZ + 0.026 * S]
        ];
        const neckYoke = markNamedPart(makeMesh(
            'brass_cradle_yoke',
            makeTaperedTube(neckYokePts, 0.011 * S, 12, 8, { profile: 'strap', widthHint: [0, 1, 0] }),
            matBrass
        ));
        animGroup.add(neckYoke);
    }

    const brushPivot = markNamedPart(mountPivotAtLocal('brush_pivot', animGroup, [0, L.brushBaseY, L.brushBaseZ], {
        role: 'showcase_turntable', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const brushOffset = makeOffsetGroup(brushPivot, 'brush_offset', { rot: [L.brushTiltRad, 0, 0], pos: [0, 0, 0] });

    const pommelCap = markNamedPart(makeMesh(
        'brush_pommel_cap',
        makeLatheProfile([
            [0, 0], [L.rPommel * 0.74, 0], [L.rPommel * 0.94, 0.014 * S],
            [L.rPommel * 1.02, 0.034 * S], [L.rPommel * 0.96, 0.056 * S], [0, 0.056 * S]
        ], 18, [1.0, 1.0, 0.80]),
        matBrass
    ));
    brushOffset.add(pommelCap);

    const handleGeo = makeLatheProfile([
        [0, 0.042 * S],
        [L.rPommel * 0.92, 0.046 * S],
        [L.rHandleMax * 0.98, 0.12 * S],
        [L.rHandleMax, 0.21 * S],
        [L.rHandleMax * 0.84, 0.30 * S],
        [L.rHandleNeck * 1.02, 0.37 * S],
        [L.rHandleNeck * 1.10, L.handleLen],
        [L.rHandleNeck * 1.24, L.handleLen + 0.045 * S],
        [0, L.handleLen + 0.045 * S]
    ], 20, [1.0, 1.0, 0.78]);
    const handleMesh = markNamedPart(makeMesh('brush_wood_handle', handleGeo, matWood));
    brushOffset.add(handleMesh);

    const grommet = makeMesh(
        'brush_lanyard_grommet',
        makeLatheProfile([
            [0, -0.014 * S], [0.017 * S, -0.014 * S], [0.019 * S, 0],
            [0.017 * S, 0.014 * S], [0, 0.014 * S]
        ], 12),
        matBrass
    );
    grommet.rotation.x = Math.PI * 0.5;
    grommet.position.set(0, 0.088 * S, 0);
    brushOffset.add(grommet);

    const loopPts = [
        [0, 0.088 * S, 0.018 * S],
        [0.042 * S, 0.068 * S, 0.040 * S],
        [0.072 * S, 0.036 * S, 0.018 * S],
        [0.064 * S, 0.030 * S, -0.022 * S],
        [0.034 * S, 0.064 * S, -0.038 * S],
        [0, 0.088 * S, -0.018 * S]
    ];
    const leatherLoop = markNamedPart(makeMesh(
        'brush_leather_loop',
        makeTaperedTube(loopPts, 0.0085 * S, 18, 8, { profile: 'strap', widthHint: [0, 1, 0] }),
        matLeather
    ));
    brushOffset.add(leatherLoop);

    const neckCollar = markNamedPart(makeMesh(
        'brush_neck_ferrule',
        makeLatheProfile([
            [0, 0], [L.rHandleNeck * 1.18, 0], [L.rHandleNeck * 1.26, 0.012 * S],
            [L.rHandleNeck * 1.28, 0.034 * S], [L.rHandleNeck * 1.20, 0.046 * S], [0, 0.046 * S]
        ], 18, [1.14, 1.0, 0.84]),
        matBrass
    ));
    neckCollar.position.set(0, L.handleLen - 0.028 * S, 0);
    brushOffset.add(neckCollar);

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const rivet = makeMesh(`brush_neck_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.rHandleNeck * 1.38), L.handleLen - 0.006 * S, 0);
        brushOffset.add(rivet);
    }
    rivetGeo.dispose();

    const paddlePts = [];
    const paddleSegs = 28;
    for (let i = 0; i < paddleSegs; i++) {
        const a = (i / paddleSegs) * Math.PI * 2;
        const sinA = Math.sin(a);
        const cosA = Math.cos(a);
        const taperFactor = sinA < 0 ? (1.0 + 0.16 * sinA) : (1.0 - 0.05 * sinA);
        paddlePts.push([cosA * (L.paddleW * 0.5) * taperFactor, sinA * (L.paddleH * 0.5)]);
    }
    const paddleBody = markNamedPart(makeMesh(
        'brush_paddle_body',
        makeBeveledExtrude(paddlePts, L.paddleD, 0.022 * S, { axis: 'z', bevelSegments: 3, smoothBevel: true }),
        matWood
    ));
    paddleBody.position.set(0, L.paddleCenterY, 0);
    brushOffset.add(paddleBody);

    const paddleRimPts = [];
    for (let i = 0; i < paddleSegs; i++) {
        const a = (i / paddleSegs) * Math.PI * 2;
        const sinA = Math.sin(a);
        const cosA = Math.cos(a);
        const taperFactor = sinA < 0 ? (1.0 + 0.16 * sinA) : (1.0 - 0.05 * sinA);
        paddleRimPts.push([cosA * (L.paddleW * 0.455) * taperFactor, sinA * (L.paddleH * 0.465)]);
    }
    const paddleRim = makeMesh(
        'brush_paddle_front_bezel',
        makeBeveledExtrude(paddleRimPts, 0.022 * S, 0.008 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true }),
        matWoodRim
    );
    paddleRim.position.set(0, L.paddleCenterY, L.paddleD * 0.42);
    brushOffset.add(paddleRim);

    const backDome = markNamedPart(makeMesh(
        'brush_paddle_back_dome',
        makeSmoothBlob(1.0, {
            wSeg: 18, hSeg: 14, amp: 0,
            scaleX: L.paddleW * 0.44, scaleY: L.paddleH * 0.45, scaleZ: L.paddleD * 0.52
        }),
        matWood
    ));
    backDome.position.set(0, L.paddleCenterY, -L.paddleD * 0.34);
    brushOffset.add(backDome);

    const backMedallion = markNamedPart(makeMesh(
        'brush_back_medallion',
        makeLatheProfile([
            [0, 0], [L.rMedallion * 1.04, 0], [L.rMedallion, 0.012 * S],
            [L.rMedallion * 0.92, 0.016 * S], [0, 0.016 * S]
        ], 20),
        matBrass
    ));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, L.paddleCenterY + 0.01 * S, -L.paddleD * 0.80);
    brushOffset.add(backMedallion);
    mountSurfaceDecal('brush_back_crest_decal', backMedallion, matMedallionDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: brushOffset
    });

    const cushionMesh = markNamedPart(makeMesh(
        'brush_air_cushion',
        makeSmoothBlob(1.0, {
            wSeg: 20, hSeg: 16, amp: 0,
            scaleX: L.cushionW * 0.5, scaleY: L.cushionH * 0.5, scaleZ: L.cushionD
        }),
        matCushion
    ));
    cushionMesh.position.set(0, L.paddleCenterY, L.paddleD * 0.38);
    brushOffset.add(cushionMesh);

    const cRx = L.cushionW * 0.5;
    const cRy = L.cushionH * 0.5;
    const cRz = L.cushionD;
    const cBaseZ = L.paddleD * 0.38;

    const ventNy = -0.64;
    const ventNz = Math.sqrt(Math.max(0.1, 1 - ventNy * ventNy));
    const ventRing = makeMesh(
        'brush_air_vent_grommet',
        makeLatheProfile([
            [0, 0], [0.010 * S, 0], [0.011 * S, 0.008 * S], [0.005 * S, 0.008 * S], [0, 0.004 * S]
        ], 10),
        matBrass
    );
    ventRing.rotation.x = Math.PI * 0.5;
    ventRing.position.set(0, L.paddleCenterY + ventNy * cRy, cBaseZ + ventNz * cRz - 0.003 * S);
    brushOffset.add(ventRing);

    const tuftGeo = makeLatheProfile([
        [0, 0],
        [L.rTuftBase * 0.92, 0.002 * S],
        [L.rTuftBase, 0.018 * S],
        [L.rTuftBase * 1.28, L.bristleLen * 0.58],
        [L.rTuftTop, L.bristleLen * 0.92],
        [L.rTuftTop * 0.72, L.bristleLen],
        [0, L.bristleLen]
    ], 6);

    const tipGeo = makeLatheProfile([
        [0, L.bristleLen * 0.45],
        [L.rTuftBase * 0.68, L.bristleLen * 0.52],
        [L.rTuftTop * 0.82, L.bristleLen * 0.98],
        [L.rTuftTop * 0.48, L.bristleLen * 1.10],
        [0, L.bristleLen * 1.12]
    ], 6);

    const pinGeo = makeLatheProfile([
        [0, 0],
        [L.rPin, 0.012 * S],
        [L.rPin * 0.78, L.bristleLen * 1.18],
        [L.rPin * 1.45, L.bristleLen * 1.24],
        [L.rPin * 1.35, L.bristleLen * 1.32],
        [0, L.bristleLen * 1.35]
    ], 6);

    const upAxis = new THREE.Vector3(0, 1, 0);
    const maxCols = Math.max(5, Math.round(L.bristleRows * (paddleWidth / 0.48)));
    let tuftIdx = 0;

    for (let r = 0; r < L.bristleRows; r++) {
        const vFrac = L.bristleRows > 1 ? (r / (L.bristleRows - 1)) * 2 - 1 : 0;
        const ny = vFrac * 0.76;
        const rowSpanX = Math.sqrt(Math.max(0, 0.78 - ny * ny));
        const colCount = Math.max(1, Math.round(maxCols * rowSpanX));

        for (let c = 0; c < colCount; c++) {
            const uFrac = colCount > 1 ? (c / (colCount - 1)) * 2 - 1 : 0;
            const nx = uFrac * rowSpanX * 0.90;
            if (nx * nx + ny * ny > 0.76) continue;
            if (Math.abs(nx) < 0.14 && ny < -0.50) continue;

            const nz = Math.sqrt(Math.max(0.08, 1 - nx * nx - ny * ny));
            const nVec = new THREE.Vector3(nx / cRx, ny / cRy, nz / cRz).normalize();
            const embed = 0.014 * S;
            const px = nx * cRx - nVec.x * embed;
            const py = L.paddleCenterY + ny * cRy - nVec.y * embed;
            const pz = cBaseZ + nz * cRz - nVec.z * embed;

            const tiltX = (rand() - 0.5) * 0.06;
            const tiltZ = (rand() - 0.5) * 0.06;
            const tuftDir = nVec.clone().add(new THREE.Vector3(tiltX, 0, tiltZ)).normalize();
            const qTuft = new THREE.Quaternion().setFromUnitVectors(upAxis, tuftDir);

            const tuftMesh = makeMesh(`boar_tuft_${tuftIdx}`, tuftGeo, matBristle);
            tuftMesh.position.set(px, py, pz);
            tuftMesh.quaternion.copy(qTuft);
            brushOffset.add(tuftMesh);

            if ((r + c) % 2 === 0) {
                const tipMesh = makeMesh(`boar_tuft_tip_${tuftIdx}`, tipGeo, matBristleTip);
                tipMesh.position.set(px, py, pz);
                tipMesh.quaternion.copy(qTuft);
                brushOffset.add(tipMesh);
            } else if ((r + c) % 3 === 1) {
                const pinMesh = makeMesh(`detangle_pin_${tuftIdx}`, pinGeo, matBristleTip);
                pinMesh.position.set(px, py, pz);
                pinMesh.quaternion.copy(qTuft);
                brushOffset.add(pinMesh);
            }
            tuftIdx++;
        }
    }
    tuftGeo.dispose();
    tipGeo.dispose();
    pinGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hairbrush_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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