// Asset: seam_ripper | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase
export const meta = {
    id: 'seam_ripper',
    name: 'Ergonomic Seam Ripper',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'tailor_tool', 'handheld_craft'],
    sceneTags: ['sewing', 'tailor', 'craft', 'tool', 'ecommerce', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'atelier_crimson', options: ['atelier_crimson', 'heritage_walnut', 'studio_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.76, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasProtectiveCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Atelier Crimson Showcase', values: { colorway: 'atelier_crimson', accentColor: '', handleLength: 0.62, hasPedestal: true, hasProtectiveCap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Ripper (Posted Cap)', values: { colorway: 'studio_teal', accentColor: '', handleLength: 0.50, hasPedestal: false, hasProtectiveCap: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Tailor Edition', values: { colorway: 'heritage_walnut', accentColor: '', handleLength: 0.76, hasPedestal: true, hasProtectiveCap: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'LED Stitch-Light Active', values: { colorway: 'atelier_crimson', accentColor: '#00E5FF', handleLength: 0.66, hasPedestal: true, hasProtectiveCap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Uncapped Bench Tool', values: { colorway: 'heritage_walnut', accentColor: '#FF9E2C', handleLength: 0.58, hasPedestal: false, hasProtectiveCap: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tailor_fabric_shears', 'wooden_thread_spool_rack', 'tomato_pincushion_kit', 'retractable_measuring_tape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['atelier_crimson', 'heritage_walnut', 'studio_teal'], 'atelier_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.50, 0.76, 0.62);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasProtectiveCap = options.hasProtectiveCap !== undefined ? Boolean(options.hasProtectiveCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, handleLength, hasPedestal, hasProtectiveCap, nightMode, scale: S });

    const PALETTES = {
        atelier_crimson: { handle: '#C93B4B', grip: '#2D323C', steel: '#C2CDD8', brass: '#D4A24C', plinth: '#5C3D26', thread: '#E2C285', ball: '#E63946', glow: '#FFF3C4' },
        heritage_walnut: { handle: '#8C5A34', grip: '#2B2420', steel: '#B8C4D0', brass: '#D8A64E', plinth: '#3B281B', thread: '#C93B4B', ball: '#D92B3A', glow: '#FF9E2C' },
        studio_teal: { handle: '#2B7A78', grip: '#263038', steel: '#C8D4E0', brass: '#C9B37E', plinth: '#3A424D', thread: '#FF8A80', ball: '#E84545', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.atelier_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const footH = 0.024 * S;
    const plinthH = 0.140 * S;
    const plinthDeckY = footH * 0.5 + plinthH + 0.020 * S;
    const capH = 0.450 * S;
    const ripperBaseY = hasPedestal ? (plinthDeckY + 0.018 * S) : (hasProtectiveCap ? (capH - 0.055 * S) : 0.022 * S);
    const handleH = handleLength * S;
    const ferruleBaseY = ripperBaseY + handleH - 0.018 * S;
    const ferruleH = 0.135 * S;
    const ferruleTopY = ferruleBaseY + ferruleH;
    const bladeBaseY = ferruleTopY - 0.022 * S;

    const L = strictLayout({
        S,
        footH,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.48 * S,
        plinthBaseY: footH * 0.5 + plinthH * 0.5,
        plinthTopY: footH * 0.5 + plinthH,
        plinthDeckY,
        capH,
        capDockX: 0.245 * S,
        spoolX: -0.245 * S,
        ripperBaseY,
        handleH,
        ferruleBaseY,
        ferruleH,
        ferruleTopY,
        bladeBaseY,
        rBall: 0.028 * S,
        rSpool: 0.068 * S,
        rRivet: 0.0085 * S
    });

    const matHandle = makeMat('mat_ripper_handle', 'primary_surface', {
        color: pal.handle, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.55,
        microKind: colorway === 'heritage_walnut' ? 'wood' : undefined
    });
    const matGrip = makeMat('mat_ripper_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_ripper_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.23, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_ripper_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBall = makeMat('mat_ripper_safety_ball', 'primary_surface', {
        color: pal.ball, roughness: 0.12, metalness: 0.06, hdrClearcoat: 0.95
    });
    const matPlinth = makeMat('mat_ripper_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matThread = makeMat('mat_ripper_thread', 'cloth_accent', {
        color: pal.thread, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCapGlass = makeMat('mat_ripper_cap_glass', 'glass_clear', {
        color: '#E6F4FA', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_ripper_led_ring', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.atelier_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ripper_handle) matByName.mat_ripper_handle.color.set(p.handle);
        if (matByName.mat_ripper_grip) matByName.mat_ripper_grip.color.set(p.grip);
        if (matByName.mat_ripper_steel) matByName.mat_ripper_steel.color.set(p.steel);
        if (matByName.mat_ripper_brass) matByName.mat_ripper_brass.color.set(p.brass);
        if (matByName.mat_ripper_plinth) matByName.mat_ripper_plinth.color.set(p.plinth);
        if (matByName.mat_ripper_thread) matByName.mat_ripper_thread.color.set(p.thread);
        if (matByName.mat_ripper_safety_ball) matByName.mat_ripper_safety_ball.color.set(p.ball);
        if (matByName.mat_ripper_led_ring) {
            matByName.mat_ripper_led_ring.color.set(g);
            setDayEmissive(matByName.mat_ripper_led_ring, g, 0.25);
            setNightEmissive(matByName.mat_ripper_led_ring, g, 1.55);
        }
    });

    const segL = lodSeg(24, 14);

    // 1. Optional Tailor's Display Plinth + Front Plaque + Side Thread Spool
    if (hasPedestal) {
        const plinthBase = markNamedPart(makeMesh(
            'ripper_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthBase.position.set(0, L.plinthBaseY, 0);
        animGroup.add(plinthBase);

        const plinthPad = makeMesh(
            'ripper_plinth_deck',
            makeRoundedBox(L.plinthW * 0.88, 0.024 * S, L.plinthD * 0.84, 0.012 * S, 2, roleProfile.smoothness),
            matGrip
        );
        plinthPad.position.set(0, L.plinthTopY + 0.008 * S, 0);
        animGroup.add(plinthPad);

        const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`ripper_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'ripper_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.084 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_ripper_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#F7F3E8';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SEAM RIPPER · PRO', w * 0.5, h * 0.42, w - 56);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.font = '600 22px monospace';
            ctx2d.fillText('PRECISION TAILOR TOOL', w * 0.5, h * 0.74, w - 64);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
        });
        mountSurfaceDecal('ripper_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.062 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const cradleCup = markNamedPart(makeMesh(
            'ripper_cradle_cup',
            makeLatheProfile([
                [0, 0], [0.095 * S, 0], [0.102 * S, 0.022 * S],
                [0.088 * S, 0.055 * S], [0.084 * S, 0.092 * S],
                [0.068 * S, 0.092 * S], [0.064 * S, 0.026 * S], [0, 0.026 * S]
            ], segL, [1.0, 1.0, 0.82]),
            matBrass
        ));
        cradleCup.position.set(0, L.plinthDeckY - 0.010 * S, 0);
        animGroup.add(cradleCup);

        // Asymmetric Hero Accent: Mini Wooden Thread Spool on -X
        const spoolH = 0.145 * S;
        const spoolBaseY = L.plinthDeckY - 0.008 * S;
        const spoolWood = markNamedPart(makeMesh(
            'ripper_spool_wood',
            makeLatheProfile([
                [0, 0], [L.rSpool, 0], [L.rSpool, 0.020 * S],
                [L.rSpool * 0.54, 0.030 * S], [L.rSpool * 0.54, spoolH - 0.030 * S],
                [L.rSpool, spoolH - 0.020 * S], [L.rSpool, spoolH], [0, spoolH]
            ], segL),
            matPlinth
        ));
        spoolWood.position.set(L.spoolX, spoolBaseY, 0.015 * S);
        animGroup.add(spoolWood);

        const spoolThread = makeMesh(
            'ripper_spool_thread',
            makeLatheProfile([
                [0, 0.022 * S], [L.rSpool * 0.86, 0.024 * S],
                [L.rSpool * 0.92, spoolH * 0.5], [L.rSpool * 0.86, spoolH - 0.024 * S],
                [0, spoolH - 0.022 * S]
            ], segL),
            matThread
        );
        spoolThread.position.set(L.spoolX, spoolBaseY, 0.015 * S);
        animGroup.add(spoolThread);

        const spoolPin = makeMesh(
            'ripper_spool_pin',
            makeLatheProfile([
                [0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0.022 * S, 0.030 * S], [0, 0.034 * S]
            ], 12),
            matBrass
        );
        spoolPin.position.set(L.spoolX, spoolBaseY + spoolH - 0.006 * S, 0.015 * S);
        animGroup.add(spoolPin);

        if (hasProtectiveCap) {
            const capDock = makeMesh(
                'ripper_cap_dock',
                makeLatheProfile([
                    [0, 0], [0.078 * S, 0], [0.082 * S, 0.018 * S],
                    [0.072 * S, 0.044 * S], [0.058 * S, 0.044 * S], [0, 0.016 * S]
                ], segL, [1.0, 1.0, 0.82]),
                matBrass
            );
            capDock.position.set(L.capDockX, L.plinthDeckY - 0.008 * S, -0.015 * S);
            animGroup.add(capDock);
        }
    }

    // 2. Sculpted Ergonomic Handle & Pommel Hardware
    const handleProfile = [
        [0, 0],
        [0.048 * S, 0.003 * S],
        [0.062 * S, L.handleH * 0.10],
        [0.078 * S, L.handleH * 0.30],
        [0.084 * S, L.handleH * 0.44],
        [0.072 * S, L.handleH * 0.62],
        [0.065 * S, L.handleH * 0.74],
        [0.072 * S, L.handleH * 0.90],
        [0.062 * S, L.handleH * 0.97],
        [0.054 * S, L.handleH],
        [0, L.handleH]
    ];
    const handleBody = markNamedPart(makeMesh(
        'ripper_handle_body',
        makeLatheProfile(handleProfile, segL, [1.0, 1.0, 0.78]),
        matHandle
    ));
    handleBody.position.set(0, L.ripperBaseY, 0);
    animGroup.add(handleBody);

    const pommelCap = markNamedPart(makeMesh(
        'ripper_pommel_cap',
        makeLatheProfile([
            [0, -0.018 * S], [0.042 * S, -0.018 * S], [0.056 * S, 0.0],
            [0.064 * S, 0.036 * S], [0.052 * S, 0.044 * S], [0, 0.044 * S]
        ], segL, [1.0, 1.0, 0.78]),
        matBrass
    ));
    pommelCap.position.set(0, L.ripperBaseY + 0.004 * S, 0);
    animGroup.add(pommelCap);

    if (!hasPedestal && !hasProtectiveCap) {
        const lanyardRing = makeMesh('ripper_lanyard_ring', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 16), matSteel);
        lanyardRing.position.set(0.046 * S, L.ripperBaseY + 0.018 * S, 0);
        lanyardRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanyardRing);
    }

    // Front & Rear Soft-Touch Rubber Grip Pads + Tactile Ribs
    const gripY = L.ripperBaseY + L.handleH * 0.68;
    const gripH = L.handleH * 0.30;
    const padGeo = makeRoundedBox(0.088 * S, gripH, 0.026 * S, 0.010 * S, 2, 2.5);
    const ribGeo = makeRoundedBox(0.068 * S, 0.011 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
        const pad = markNamedPart(makeMesh(`ripper_grip_pad_${tag}`, padGeo, matGrip));
        pad.position.set(0, gripY, sz * 0.048 * S);
        animGroup.add(pad);
        for (let i = 0; i < 4; i++) {
            const frac = (i - 1.5) / 1.5;
            const rib = makeMesh(`ripper_grip_rib_${tag}_${i}`, ribGeo, matBrass);
            rib.position.set(0, gripY + frac * (gripH * 0.30), sz * 0.061 * S);
            animGroup.add(rib);
        }
    }
    padGeo.dispose();
    ribGeo.dispose();

    // Side Metallic Accent Inlays (Left & Right)
    const sideInlayGeo = makeRoundedBox(0.018 * S, L.handleH * 0.44, 0.028 * S, 0.006 * S, 2, 2.5);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const inlay = makeMesh(`ripper_side_inlay_${tag}`, sideInlayGeo, matBrass);
        inlay.position.set(sx * 0.074 * S, L.ripperBaseY + L.handleH * 0.42, 0);
        animGroup.add(inlay);
    }
    sideInlayGeo.dispose();

    // Front Brand Medallion & Rear Millimeter Stitch-Gauge Ruler (Back-3/4 Polish)
    const badgeBezel = makeMesh(
        'ripper_badge_bezel',
        makeRoundedBox(0.078 * S, 0.090 * S, 0.022 * S, 0.008 * S, 2, 2.5),
        matBrass
    );
    badgeBezel.position.set(0, L.ripperBaseY + L.handleH * 0.34, 0.058 * S);
    animGroup.add(badgeBezel);

    const matBadge = makeCanvasDecal('mat_ripper_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NO.1', w * 0.5, h * 0.42, w - 48);
        ctx2d.fillStyle = '#E63946';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('STITCH', w * 0.5, h * 0.74, w - 48);
    }, { width: 256, height: 256, transparent: false });
    mountSurfaceDecal('ripper_badge_face', badgeBezel, matBadge, [0.062 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rulerPlate = makeMesh(
        'ripper_ruler_plate',
        makeRoundedBox(0.050 * S, L.handleH * 0.28, 0.020 * S, 0.006 * S, 2, 2.5),
        matSteel
    );
    rulerPlate.position.set(0, L.ripperBaseY + L.handleH * 0.34, -0.058 * S);
    animGroup.add(rulerPlate);

    const matRuler = makeCanvasDecal('mat_ripper_ruler_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#D8E0E8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#242A33';
        for (let i = 0; i <= 10; i++) {
            const y = 24 + (i / 10) * (h - 48);
            const tickW = i % 5 === 0 ? w * 0.58 : w * 0.34;
            ctx2d.fillRect(10, y - 3, tickW, 6);
        }
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MM', w - 12, h * 0.5, w * 0.45);
    }, { width: 160, height: 384, transparent: false });
    mountSurfaceDecal('ripper_ruler_face', rulerPlate, matRuler, [0.038 * S, L.handleH * 0.23], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Machined Metal Ferrule + Built-In LED Stitch-Light Collar
    const ferruleCollar = markNamedPart(makeMesh(
        'ripper_ferrule_collar',
        makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.064 * S, 0.022 * S],
            [0.054 * S, 0.056 * S], [0.044 * S, 0.095 * S],
            [0.036 * S, L.ferruleH], [0, L.ferruleH]
        ], segL, [1.0, 1.0, 0.80]),
        matSteel
    ));
    ferruleCollar.position.set(0, L.ferruleBaseY, 0);
    animGroup.add(ferruleCollar);

    const ferruleRingBot = makeMesh(
        'ripper_ferrule_ring_bot',
        makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.070 * S, 0.012 * S], [0.068 * S, 0.024 * S], [0, 0.024 * S]
        ], segL, [1.0, 1.0, 0.80]),
        matBrass
    );
    ferruleRingBot.position.set(0, L.ferruleBaseY + 0.010 * S, 0);
    animGroup.add(ferruleRingBot);

    const ledRing = markNamedPart(makeMesh(
        'ripper_led_ring',
        makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.051 * S, 0.009 * S], [0.048 * S, 0.018 * S], [0, 0.018 * S]
        ], segL, [1.0, 1.0, 0.80]),
        matLed,
        false
    ));
    ledRing.position.set(0, L.ferruleBaseY + L.ferruleH * 0.68, 0);
    animGroup.add(ledRing);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rivet = makeMesh(`ripper_ferrule_rivet_${i}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(ang) * 0.055 * S, L.ferruleBaseY + 0.048 * S, Math.sin(ang) * 0.044 * S);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 4. Iconic Forked Steel Blade + Honed Crotch Edge + Glossy Red Safety Ball Tip
    const bladeTang = makeMesh(
        'ripper_blade_tang',
        makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.024 * S, 0.088 * S], [0, 0.088 * S]
        ], 16, [1.0, 1.0, 0.56]),
        matSteel
    );
    bladeTang.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeTang);

    const forkPts = [
        [0.022 * S, 0.000 * S],
        [0.028 * S, 0.075 * S],
        [0.056 * S, 0.138 * S],
        [0.072 * S, 0.198 * S],
        [0.068 * S, 0.236 * S],
        [0.054 * S, 0.242 * S],
        [0.044 * S, 0.196 * S],
        [0.026 * S, 0.148 * S],
        [0.006 * S, 0.134 * S],
        [-0.012 * S, 0.148 * S],
        [-0.024 * S, 0.220 * S],
        [-0.022 * S, 0.320 * S],
        [-0.008 * S, 0.410 * S],
        [-0.014 * S, 0.432 * S],
        [-0.044 * S, 0.345 * S],
        [-0.056 * S, 0.235 * S],
        [-0.046 * S, 0.135 * S],
        [-0.028 * S, 0.075 * S],
        [-0.022 * S, 0.000 * S]
    ];
    const forkGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(forkPts, 0.022 * S, 0.0045 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }),
        0.16, 0.42
    );
    const bladeFork = markNamedPart(makeMesh('ripper_blade_fork', forkGeo, matSteel));
    bladeFork.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeFork);

    const crotchCurve = [
        [0.046 * S, L.bladeBaseY + 0.196 * S, 0],
        [0.028 * S, L.bladeBaseY + 0.150 * S, 0],
        [0.006 * S, L.bladeBaseY + 0.136 * S, 0],
        [-0.014 * S, L.bladeBaseY + 0.152 * S, 0],
        [-0.024 * S, L.bladeBaseY + 0.206 * S, 0]
    ];
    const crotchEdge = makeMesh(
        'ripper_blade_crotch_edge',
        makeTaperedTube(crotchCurve, 0.0055 * S, 14, 8, { profile: 'round', capEnds: true }),
        matBrass
    );
    animGroup.add(crotchEdge);

    const spineCurve = [
        [-0.042 * S, L.bladeBaseY + 0.140 * S, 0],
        [-0.052 * S, L.bladeBaseY + 0.235 * S, 0],
        [-0.040 * S, L.bladeBaseY + 0.342 * S, 0]
    ];
    const bladeSpine = makeMesh(
        'ripper_blade_spine',
        makeTaperedTube(spineCurve, [0.008 * S, 0.007 * S, 0.004 * S], 10, 8, { profile: 'round', capEnds: true }),
        matSteel
    );
    animGroup.add(bladeSpine);

    const safetyBallNeck = makeMesh(
        'ripper_safety_ball_neck',
        makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.014 * S, 0.022 * S], [0, 0.022 * S]
        ], 12),
        matBrass
    );
    safetyBallNeck.position.set(0.060 * S, L.bladeBaseY + 0.222 * S, 0);
    animGroup.add(safetyBallNeck);

    const safetyBall = markNamedPart(makeMesh(
        'ripper_safety_ball_tip',
        new THREE.SphereGeometry(L.rBall, 16, 12),
        matBall
    ));
    safetyBall.position.set(0.060 * S, L.bladeBaseY + 0.248 * S, 0);
    animGroup.add(safetyBall);

    // 5. Optional Translucent Protective Cap (Docked on Plinth or Posted on Pommel)
    if (hasProtectiveCap) {
        const capOrigin = hasPedestal
            ? [L.capDockX, L.plinthDeckY + 0.008 * S, -0.015 * S]
            : [0, L.ripperBaseY + 0.055 * S, 0];
        const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, capOrigin, {
            role: 'protective_cap', kind: 'prismatic_slide', order: 'XYZ',
            axes: ['y'], limitsMeters: { y: [0, 0.18 * S] }, defaultOpenRatio: 0
        }));
        const capHost = hasPedestal
            ? capPivot
            : makeOffsetGroup(capPivot, 'cap_posted_offset', [0, 0, Math.PI], [0, 0, 0]);

        const capShell = markNamedPart(makeMesh(
            'ripper_cap_shell',
            makeLatheProfile([
                [0, 0], [0.060 * S, 0], [0.058 * S, L.capH * 0.28],
                [0.050 * S, L.capH * 0.72], [0.036 * S, L.capH * 0.94],
                [0.018 * S, L.capH * 0.99], [0, L.capH]
            ], segL, [1.0, 1.0, 0.80]),
            matCapGlass,
            false
        ));
        capHost.add(capShell);

        const capRim = makeMesh(
            'ripper_cap_rim_collar',
            makeLatheProfile([
                [0, 0], [0.064 * S, 0], [0.066 * S, 0.014 * S], [0.064 * S, 0.028 * S], [0, 0.028 * S]
            ], segL, [1.0, 1.0, 0.80]),
            matBrass
        );
        capHost.add(capRim);

        const clipBand = makeMesh(
            'ripper_cap_clip_band',
            makeLatheProfile([
                [0, 0], [0.054 * S, 0], [0.056 * S, 0.012 * S], [0.054 * S, 0.024 * S], [0, 0.024 * S]
            ], segL, [1.0, 1.0, 0.80]),
            matBrass
        );
        clipBand.position.set(0, L.capH * 0.76, 0);
        capHost.add(clipBand);

        const clipArm = makeMesh(
            'ripper_cap_pocket_clip',
            makeRoundedBox(0.016 * S, L.capH * 0.56, 0.018 * S, 0.005 * S, 2, 2.5),
            matBrass
        );
        clipArm.position.set(0.062 * S, L.capH * 0.50, 0);
        capHost.add(clipArm);

        const clipFinial = makeMesh('ripper_cap_clip_ball', new THREE.SphereGeometry(0.013 * S, 10, 8), matBrass);
        clipFinial.position.set(0.062 * S, L.capH * 0.22, 0);
        capHost.add(clipFinial);
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.bladeBaseY + 0.52 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.ripperBaseY + L.handleH * 0.55, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_seam_ripper_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}