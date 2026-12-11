// Asset: toy_building_crane | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Style: vinyl_chibi
// Slewing toy tower crane with lattice mast, side cab, winding gear, trolley & cargo block

export const meta = {
    id: 'toy_building_crane',
    name: 'Toy Building Crane',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'crane_hoist', 'toy_playset'],
    sceneTags: ['toy', 'crane', 'construction', 'tower_crane', 'machinery', 'building', 'vinyl', 'playset'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'classic_yellow',
            options: ['classic_yellow', 'pastel_blocks', 'crimson_builder']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerLevels: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        jibLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasCargoBlock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Yellow Crane',
            values: { colorway: 'classic_yellow', accentColor: '', towerLevels: 3, jibLength: 1.0, hasCargoBlock: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nursery Crane',
            values: { colorway: 'pastel_blocks', accentColor: '', towerLevels: 2, jibLength: 0.85, hasCargoBlock: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Mega Builder',
            values: { colorway: 'crimson_builder', accentColor: '', towerLevels: 4, jibLength: 1.25, hasCargoBlock: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift Beacon',
            values: { colorway: 'classic_yellow', accentColor: '#00E5FF', towerLevels: 3, jibLength: 1.05, hasCargoBlock: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Long-Reach Pastel Crane',
            values: { colorway: 'pastel_blocks', accentColor: '#FF9E2C', towerLevels: 3, jibLength: 1.15, hasCargoBlock: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['toy_dump_truck', 'toy_excavator_loader', 'toy_cement_mixer', 'toy_wooden_block_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'pastel_blocks', 'crimson_builder'], 'classic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerLevels = clampInt(options.towerLevels, 2, 4, 3);
    const jibLength = clamp(options.jibLength, 0.85, 1.25, 1.0);
    const hasCargoBlock = options.hasCargoBlock !== undefined ? Boolean(options.hasCargoBlock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, towerLevels, jibLength, hasCargoBlock, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_yellow: {
            primary: '#F4B41A',
            secondary: '#D63A3A',
            wood: '#C9945C',
            dark: '#3A414A',
            metal: '#B8C4D0',
            rubber: '#282D35',
            glass: '#8FD3F4',
            blockAccent: '#2F6FD6',
            glow: '#FF9E2C'
        },
        pastel_blocks: {
            primary: '#5EC2B7',
            secondary: '#FF7A6B',
            wood: '#D9AE7E',
            dark: '#464E5C',
            metal: '#D8E0E8',
            rubber: '#333944',
            glass: '#A8E6FF',
            blockAccent: '#F4C542',
            glow: '#00E5FF'
        },
        crimson_builder: {
            primary: '#C93B4B',
            secondary: '#F2B705',
            wood: '#9C6B3F',
            dark: '#2F353E',
            metal: '#C2CCD6',
            rubber: '#22262E',
            glass: '#8FD3F4',
            blockAccent: '#3B8C5A',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayH = 0.40 * S;
    const baseH = 0.14 * S;
    const collarH = 0.09 * S;
    const mastBotY = baseH + collarH;
    const mastTopY = mastBotY + towerLevels * bayH;
    const slewY = mastTopY + 0.06 * S;
    const jibLen = 1.42 * jibLength * S;
    const counterLen = 0.74 * S;

    const L = strictLayout({
        S,
        towerLevels,
        jibLength,
        hasCargoBlock,
        baseW: 0.78 * S,
        baseH,
        baseD: 0.78 * S,
        collarW: 0.52 * S,
        collarH,
        outReach: 0.60 * S,
        rPad: 0.105 * S,
        mastHalf: 0.155 * S,
        bayH,
        mastBotY,
        mastTopY,
        slewY,
        rSlew: 0.23 * S,
        deckW: 0.54 * S,
        deckH: 0.095 * S,
        deckD: 0.62 * S,
        apexY: 0.68 * S,
        jibLen,
        jibHalfW: 0.125 * S,
        jibBotY: 0.15 * S,
        jibTopY: 0.35 * S,
        counterLen,
        trolleyZ: jibLen * 0.66,
        cableDrop: 0.52 * S,
        rGear: 0.125 * S,
        rBeacon: 0.052 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.42,
        metalness: 0.05,
        weathering: 'subtle'
    });
    const matSecondary = makeMat('mat_crane_secondary', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.44,
        metalness: 0.06,
        weathering: 'subtle'
    });
    const matWood = makeMat('mat_crane_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matBlockAccent = makeMat('mat_crane_block_accent', 'cloth_accent', {
        color: pal.blockAccent,
        roughness: 0.46,
        metalness: 0.04
    });
    const matDark = makeMat('mat_crane_dark', 'metal_hardware', {
        color: pal.dark,
        roughness: 0.38,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_crane_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_crane_gear', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_crane_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_crane_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4B41A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#252932';
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i + 22 - h * 0.55, h);
            ctx.lineTo(i - h * 0.55, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx.strokeStyle = '#252932';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx.fillStyle = '#252932';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRANE 01', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.48 });

    const matCabDash = makeCanvasDecal('mat_crane_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181E28';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#3FB950';
        ctx.fillRect(28, h * 0.55, w * 0.24, h * 0.22);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.38, h * 0.35, w * 0.24, h * 0.42);
        ctx.fillStyle = '#FF3B6B';
        ctx.fillRect(w * 0.68, h * 0.48, w * 0.18, h * 0.29);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HOIST OK', w * 0.5, h * 0.22, w * 0.78);
    }, {
        width: 256,
        height: 128,
        transparent: false,
        dayEmissive: '#00E5FF',
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matBlockStar = makeCanvasDecal('mat_crane_block_star', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D63A3A';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#D63A3A';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A', w * 0.5, h * 0.54, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_secondary) matByName.mat_crane_secondary.color.set(p.secondary);
        if (matByName.mat_crane_wood) matByName.mat_crane_wood.color.set(p.wood);
        if (matByName.mat_crane_block_accent) matByName.mat_crane_block_accent.color.set(p.blockAccent);
        if (matByName.mat_crane_dark) matByName.mat_crane_dark.color.set(p.dark);
        if (matByName.mat_crane_metal) matByName.mat_crane_metal.color.set(p.metal);
        if (matByName.mat_crane_gear) matByName.mat_crane_gear.color.set(p.metal);
        if (matByName.mat_crane_rubber) matByName.mat_crane_rubber.color.set(p.rubber);
        if (matByName.mat_crane_glass) matByName.mat_crane_glass.color.set(p.glass);
        if (matByName.mat_crane_glow) {
            matByName.mat_crane_glow.color.set(g);
            setDayEmissive(matByName.mat_crane_glow, g, 0.28);
            setNightEmissive(matByName.mat_crane_glow, g, 1.55);
        }
        if (matByName.mat_crane_dash_decal) {
            setDayEmissive(matByName.mat_crane_dash_decal, '#00E5FF', 0.22);
            setNightEmissive(matByName.mat_crane_dash_decal, g, 1.15);
        }
    });

    // ---- 1. Static Base Plinth, Outriggers & Ballast ----
    const basePlinth = markNamedPart(makeMesh(
        'crane_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matWood
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    mountSurfaceDecal('crane_base_front_plaque', basePlinth, matHazardDecal, [0.46 * S, 0.095 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });
    mountSurfaceDecal('crane_base_back_plaque', basePlinth, matHazardDecal, [0.46 * S, 0.095 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const baseCollar = markNamedPart(makeMesh(
        'crane_base_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.024 * S, 2, L.smooth)),
        matPrimary
    ));
    baseCollar.position.set(0, L.baseH + L.collarH * 0.5 - 0.008 * S, 0);
    animGroup.add(baseCollar);

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad * 1.04, 0.025 * S],
        [L.rPad * 0.92, 0.068 * S],
        [L.rPad * 0.72, 0.082 * S],
        [0, 0.082 * S]
    ], 14);
    const boltCapGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.044 * S, 0.028 * S],
        [0.034 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const ox = sx * L.outReach;
            const oz = sz * L.outReach;
            makeStrutBetween(
                `crane_outrigger_arm_${tag}`,
                [sx * 0.24 * S, L.baseH * 0.62, sz * 0.24 * S],
                [ox, 0.075 * S, oz],
                [0.052 * S, 0.042 * S],
                matDark,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
            const pad = makeMesh(`crane_outrigger_pad_${tag}`, padGeo, matRubber);
            pad.position.set(ox, 0, oz);
            animGroup.add(pad);

            const cap = makeMesh(`crane_outrigger_bolt_${tag}`, boltCapGeo, matMetal);
            cap.position.set(ox, 0.076 * S, oz);
            animGroup.add(cap);
        }
    }
    padGeo.dispose();
    boltCapGeo.dispose();

    const ballastGeo = makeRoundedBox(0.22 * S, 0.085 * S, 0.14 * S, 0.018 * S, 2, L.smooth);
    for (const sz of [-1, 1]) {
        const ballast = makeMesh(`crane_base_ballast_${sz > 0 ? 'f' : 'b'}`, ballastGeo, matDark);
        ballast.position.set(0, L.baseH + 0.036 * S, sz * 0.31 * S);
        animGroup.add(ballast);
    }
    ballastGeo.dispose();

    if (L.hasCargoBlock) {
        const spareGeo = makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.016 * S, 2, L.smooth);
        const spareA = makeMesh('crane_base_spare_block_a', spareGeo, matBlockAccent);
        spareA.position.set(-0.30 * S, L.baseH + 0.044 * S, 0.26 * S);
        spareA.rotation.y = 0.22;
        const spareB = makeMesh('crane_base_spare_block_b', spareGeo, matSecondary);
        spareB.position.set(-0.30 * S, L.baseH + 0.136 * S, 0.26 * S);
        spareB.rotation.y = -0.18;
        animGroup.add(spareA, spareB);
        spareGeo.dispose();
    }

    // ---- 2. Modular Lattice Mast Tower ----
    const mastH = L.mastTopY - L.mastBotY;
    const postGeo = makeRoundedBox(0.056 * S, mastH + 0.05 * S, 0.056 * S, 0.014 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`crane_mast_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matPrimary);
            post.position.set(sx * L.mastHalf, L.mastBotY + mastH * 0.5, sz * L.mastHalf);
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const railXGeo = makeRoundedBox(L.mastHalf * 2 - 0.02 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, L.smooth);
    const railZGeo = makeRoundedBox(0.036 * S, 0.036 * S, L.mastHalf * 2 - 0.02 * S, 0.008 * S, 1, L.smooth);
    for (let b = 0; b <= L.towerLevels; b++) {
        const yRing = L.mastBotY + b * L.bayH;
        for (const sz of [-1, 1]) {
            const rx = makeMesh(`crane_mast_rail_x_${b}_${sz > 0 ? 'f' : 'b'}`, railXGeo, matPrimary);
            rx.position.set(0, yRing, sz * L.mastHalf);
            animGroup.add(rx);
        }
        for (const sx of [-1, 1]) {
            const rz = makeMesh(`crane_mast_rail_z_${b}_${sx > 0 ? 'l' : 'r'}`, railZGeo, matPrimary);
            rz.position.set(sx * L.mastHalf, yRing + 0.006 * S, 0);
            animGroup.add(rz);
        }
        if (b < L.towerLevels) {
            const y0 = yRing;
            const y1 = yRing + L.bayH;
            const dir = b % 2 === 0 ? 1 : -1;
            makeStrutBetween(`crane_mast_diag_f_${b}`, [-dir * L.mastHalf, y0, L.mastHalf], [dir * L.mastHalf, y1, L.mastHalf], 0.017 * S, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`crane_mast_diag_b_${b}`, [dir * L.mastHalf, y0, -L.mastHalf], [-dir * L.mastHalf, y1, -L.mastHalf], 0.017 * S, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`crane_mast_diag_l_${b}`, [L.mastHalf, y0, -dir * L.mastHalf], [L.mastHalf, y1, dir * L.mastHalf], 0.017 * S, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`crane_mast_diag_r_${b}`, [-L.mastHalf, y0, dir * L.mastHalf], [-L.mastHalf, y1, -dir * L.mastHalf], 0.017 * S, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
        }
    }
    railXGeo.dispose();
    railZGeo.dispose();

    // Rear toy ladder along -Z face for back-3/4 detail
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.055 * S, L.mastBotY, -L.mastHalf - 0.042 * S],
            [sx * 0.055 * S, L.mastTopY, -L.mastHalf - 0.042 * S],
            0.011 * S,
            matMetal,
            { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
        );
    }
    const rungCount = L.towerLevels * 3;
    const rungGeo = makeRoundedBox(0.115 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, L.smooth);
    for (let r = 0; r < rungCount; r++) {
        const rung = makeMesh(`crane_ladder_rung_${r + 1}`, rungGeo, matMetal);
        rung.position.set(0, L.mastBotY + (r + 0.5) * (mastH / rungCount), -L.mastHalf - 0.042 * S);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // ---- 3. Slewing Ring Bearing ----
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.48),
        0.068 * S,
        0.010 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('crane_slew_ring', slewGearGeo, matDark));
    slewRing.position.set(0, L.mastTopY + 0.032 * S, 0);
    animGroup.add(slewRing);
    slewGearGeo.dispose();

    // ---- 4. Slewing Upper Assembly (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewDeck = markNamedPart(makeMesh(
        'crane_slew_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.026 * S, 2, L.smooth)),
        matDark
    ));
    slewDeck.position.set(0, L.deckH * 0.5, 0);
    turretYawPivot.add(slewDeck);

    // ---- 5. Asymmetric Side Operator Cab (+X side) ----
    const cabW = 0.34 * S;
    const cabH = 0.36 * S;
    const cabD = 0.42 * S;
    const cabX = 0.31 * S;
    const cabY = L.deckH + cabH * 0.5 - 0.012 * S;
    const cabZ = 0.14 * S;

    const cabBody = markNamedPart(makeMesh(
        'crane_operator_cab',
        bakeConvexEdgeHighlight(makeRoundedBox(cabW, cabH, cabD, 0.038 * S, 2, L.smooth)),
        matPrimary
    ));
    cabBody.position.set(cabX, cabY, cabZ);
    turretYawPivot.add(cabBody);

    const cabRoof = makeMesh(
        'crane_cab_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(cabW + 0.03 * S, 0.065 * S, cabD + 0.04 * S, 0.022 * S, 2, L.smooth)),
        matSecondary
    );
    cabRoof.position.set(cabX, cabY + cabH * 0.5 + 0.022 * S, cabZ + 0.01 * S);
    turretYawPivot.add(cabRoof);

    // Front recessed windshield & side recessed window
    const frontFrame = makeMesh(
        'crane_cab_windshield_frame',
        makeRecessedPanel(cabW * 0.80, cabH * 0.58, 0.045 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' }),
        matDark
    );
    frontFrame.position.set(cabX, cabY + 0.025 * S, cabZ + cabD * 0.5 + 0.012 * S);
    turretYawPivot.add(frontFrame);

    const frontGlass = makeMesh(
        'crane_cab_windshield_glass',
        makeRoundedBox(cabW * 0.68, cabH * 0.46, 0.016 * S, 0.006 * S, 1, L.smooth),
        matGlass,
        false
    );
    frontGlass.position.set(cabX, cabY + 0.025 * S, cabZ + cabD * 0.5 + 0.016 * S);
    turretYawPivot.add(frontGlass);

    const sideFrame = makeMesh(
        'crane_cab_side_window_frame',
        makeRecessedPanel(0.042 * S, cabH * 0.54, cabD * 0.64, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' }),
        matDark
    );
    sideFrame.position.set(cabX + cabW * 0.5 + 0.010 * S, cabY + 0.025 * S, cabZ);
    turretYawPivot.add(sideFrame);

    const sideGlass = makeMesh(
        'crane_cab_side_glass',
        makeRoundedBox(0.014 * S, cabH * 0.42, cabD * 0.52, 0.005 * S, 1, L.smooth),
        matGlass,
        false
    );
    sideGlass.position.set(cabX + cabW * 0.5 + 0.014 * S, cabY + 0.025 * S, cabZ);
    turretYawPivot.add(sideGlass);

    mountSurfaceDecal('crane_cab_dash_screen', frontFrame, matCabDash, [cabW * 0.52, cabH * 0.20], {
        face: '+z',
        offsetUV: [0, -0.055 * S],
        surfaceOffset: 0.004 * S,
        parent: turretYawPivot
    });

    const cabLampBezel = makeMesh(
        'crane_cab_spotlight_bezel',
        makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.04 * S], [0.036 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matDark
    );
    cabLampBezel.rotation.x = Math.PI * 0.5;
    cabLampBezel.position.set(cabX + 0.08 * S, cabY + cabH * 0.5 + 0.068 * S, cabZ + cabD * 0.44);
    turretYawPivot.add(cabLampBezel);

    const cabLampLens = makeMesh('crane_cab_spotlight_lens', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    cabLampLens.position.set(cabX + 0.08 * S, cabY + cabH * 0.5 + 0.068 * S, cabZ + cabD * 0.44 + 0.048 * S);
    turretYawPivot.add(cabLampLens);

    // ---- 6. A-Frame Cathead Apex & Aviation Beacon ----
    const apexCap = markNamedPart(makeMesh(
        'crane_apex_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.032 * S, 2, L.smooth)),
        matSecondary
    ));
    apexCap.position.set(0, L.apexY, 0);
    turretYawPivot.add(apexCap);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `crane_apex_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * 0.17 * S, L.deckH - 0.01 * S, sz * 0.17 * S],
                [sx * 0.075 * S, L.apexY - 0.02 * S, sz * 0.075 * S],
                [0.032 * S, 0.024 * S],
                matPrimary,
                { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
            );
        }
    }

    const beaconBase = makeMesh(
        'crane_apex_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 12),
        matDark
    );
    beaconBase.position.set(0, L.apexY + 0.052 * S, 0);
    const beaconBulb = markNamedPart(makeMesh('crane_apex_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
    beaconBulb.position.set(0, L.apexY + 0.108 * S, 0);
    turretYawPivot.add(beaconBase, beaconBulb);

    // ---- 7. Forward Triangular Truss Jib Boom (+Z) ----
    const jibStartZ = 0.06 * S;
    const jibSpan = L.jibLen - jibStartZ;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_jib_bot_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.jibHalfW, L.jibBotY, jibStartZ],
            [sx * L.jibHalfW, L.jibBotY, L.jibLen],
            0.026 * S,
            matPrimary,
            { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
        );
    }
    makeStrutBetween(
        'crane_jib_top_ridge',
        [0, L.jibTopY, jibStartZ],
        [0, L.jibTopY, L.jibLen - 0.04 * S],
        0.028 * S,
        matPrimary,
        { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
    );

    const jibBays = 5;
    for (let i = 0; i < jibBays; i++) {
        const z0 = jibStartZ + (i / jibBays) * jibSpan;
        const z1 = jibStartZ + ((i + 1) / jibBays) * jibSpan;
        const zMid = (z0 + z1) * 0.5;
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `crane_jib_web_a_${i}_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.jibHalfW, L.jibBotY, z0],
                [0, L.jibTopY, zMid],
                0.015 * S,
                matPrimary,
                { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot }
            );
            makeStrutBetween(
                `crane_jib_web_b_${i}_${sx > 0 ? 'l' : 'r'}`,
                [0, L.jibTopY, zMid],
                [sx * L.jibHalfW, L.jibBotY, z1],
                0.015 * S,
                matPrimary,
                { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot }
            );
        }
        makeStrutBetween(
            `crane_jib_cross_${i}`,
            [-L.jibHalfW, L.jibBotY + 0.008 * S, z1],
            [L.jibHalfW, L.jibBotY + 0.008 * S, z1],
            0.014 * S,
            matPrimary,
            { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot }
        );
    }

    const jibTipCap = markNamedPart(makeMesh(
        'crane_jib_tip_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.jibHalfW * 2.35, 0.24 * S, 0.11 * S, 0.028 * S, 2, L.smooth)),
        matSecondary
    ));
    jibTipCap.position.set(0, (L.jibBotY + L.jibTopY) * 0.5, L.jibLen + 0.02 * S);
    turretYawPivot.add(jibTipCap);

    // Twin suspension tie-rods from A-frame apex to jib
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_jib_pendant_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.065 * S, L.apexY, 0.05 * S],
            [sx * 0.032 * S, L.jibTopY, L.jibLen * 0.78],
            0.013 * S,
            matMetal,
            { embed: 0.018 * S, radialSeg: 6, parent: turretYawPivot }
        );
    }

    // ---- 8. Rear Counter-Jib, Counterweights & Toy Winding Gear (-Z) ----
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_counter_beam_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.135 * S, L.jibBotY, -0.06 * S],
            [sx * 0.135 * S, L.jibBotY, -L.counterLen],
            0.028 * S,
            matPrimary,
            { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
        );
        makeStrutBetween(
            `crane_counter_pendant_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.065 * S, L.apexY, -0.05 * S],
            [sx * 0.13 * S, L.jibBotY + 0.04 * S, -L.counterLen + 0.06 * S],
            0.013 * S,
            matMetal,
            { embed: 0.018 * S, radialSeg: 6, parent: turretYawPivot }
        );
    }

    const counterTray = makeMesh(
        'crane_counter_tray',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.055 * S, 0.34 * S, 0.016 * S, 2, L.smooth)),
        matDark
    );
    counterTray.position.set(0, L.jibBotY + 0.012 * S, -L.counterLen + 0.14 * S);
    turretYawPivot.add(counterTray);

    const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.072 * S, 0.018 * S, 2, L.smooth));
    let lastCwMesh = null;
    for (let c = 0; c < 3; c++) {
        const cw = makeMesh(`crane_counterweight_${c + 1}`, cwGeo, c === 1 ? matPrimary : matSecondary);
        cw.position.set(0, L.jibBotY + 0.115 * S, -L.counterLen + 0.045 * S + c * 0.088 * S);
        turretYawPivot.add(cw);
        if (c === 0) lastCwMesh = cw;
    }
    cwGeo.dispose();

    if (lastCwMesh) {
        mountSurfaceDecal('crane_counterweight_decal', lastCwMesh, matHazardDecal, [0.24 * S, 0.075 * S], {
            face: '-z',
            surfaceOffset: 0.0045 * S,
            parent: turretYawPivot
        });
    }

    // Winch drum housing + X-axis exposed winding gear_pivot
    const winchHousing = markNamedPart(makeMesh(
        'crane_winch_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.16 * S, 0.22 * S, 0.026 * S, 2, L.smooth)),
        matDark
    ));
    winchHousing.position.set(0, L.jibBotY + 0.095 * S, -0.28 * S);
    turretYawPivot.add(winchHousing);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYawPivot, [-0.20 * S, L.jibBotY + 0.10 * S, -0.28 * S], {
        role: 'winch_gear',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rGear, L.rGear * 0.76, 0.48),
        0.048 * S,
        0.009 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('crane_winch_cog', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.046 * S, -0.055 * S], [0.046 * S, 0.055 * S], [0, 0.055 * S]], 10);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('crane_winch_hub', gearHubGeo, matDark));
    gearHubGeo.dispose();

    const crankKnobGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.055 * S], [0.024 * S, 0.072 * S], [0, 0.072 * S]], 10);
    crankKnobGeo.rotateZ(Math.PI * 0.5);
    const crankKnob = makeMesh('crane_winch_crank_handle', crankKnobGeo, matSecondary);
    crankKnob.position.set(-0.02 * S, 0.068 * S, 0);
    gearPivot.add(crankKnob);
    crankKnobGeo.dispose();

    // ---- 9. Prismatic Sliding Trolley & Swinging Hook Block ----
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', turretYawPivot, [0, L.jibBotY - 0.025 * S, L.trolleyZ], {
        role: 'trolley_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.jibLen * 0.38, L.jibLen * 0.20] },
        defaultOpenRatio: 0
    }));

    const trolleyBody = markNamedPart(makeMesh(
        'crane_trolley_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(L.jibHalfW * 2.45, 0.072 * S, 0.24 * S, 0.018 * S, 2, L.smooth)),
        matSecondary
    ));
    trolleyBody.position.set(0, 0.01 * S, 0);
    trolleyPivot.add(trolleyBody);

    const rollerGeo = makeLatheProfile([[0, -0.022 * S], [0.036 * S, -0.022 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]], 10);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const roller = makeMesh(`crane_trolley_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matDark);
            roller.position.set(sx * L.jibHalfW, 0.048 * S, sz * 0.075 * S);
            trolleyPivot.add(roller);
        }
    }
    rollerGeo.dispose();

    // Hoist cable descending from trolley to hook_pivot
    makeStrutBetween(
        'crane_hoist_cable',
        [0, -0.015 * S, 0],
        [0, -L.cableDrop, 0],
        0.011 * S,
        matDark,
        { embed: 0.015 * S, radialSeg: 8, parent: trolleyPivot }
    );

    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', trolleyPivot, [0, -L.cableDrop, 0], {
        role: 'crane_hook',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [-25, 25] }
    }));

    const hookBlock = markNamedPart(makeMesh(
        'crane_hook_sheave_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.14 * S, 0.11 * S, 0.024 * S, 2, L.smooth)),
        matSecondary
    ));
    hookBlock.position.set(0, -0.045 * S, 0);
    hookPivot.add(hookBlock);

    const hookCollar = makeMesh(
        'crane_hook_swivel_collar',
        makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.045 * S], [0.026 * S, 0.06 * S], [0, 0.06 * S]], 10),
        matDark
    );
    hookCollar.position.set(0, -0.145 * S, 0);
    hookPivot.add(hookCollar);

    const hookPts = [
        [0, -0.12 * S, 0],
        [0, -0.175 * S, 0],
        [0, -0.225 * S, -0.026 * S],
        [0, -0.265 * S, 0.018 * S],
        [0, -0.252 * S, 0.072 * S],
        [0, -0.205 * S, 0.086 * S],
        [0, -0.175 * S, 0.060 * S]
    ];
    const hookRadii = [0.024 * S, 0.022 * S, 0.025 * S, 0.027 * S, 0.022 * S, 0.016 * S, 0.010 * S];
    const hookJ = markNamedPart(makeMesh('crane_j_hook', makeTaperedTube(hookPts, hookRadii, 18, 10), matMetal));
    hookPivot.add(hookJ);

    // ---- 10. Optional Suspended Toy Cargo Block ----
    if (L.hasCargoBlock) {
        const cargoY = -0.50 * S;
        const cargoSize = 0.24 * S;
        const cargoBlock = markNamedPart(makeMesh(
            'crane_cargo_toy_block',
            bakeConvexEdgeHighlight(makeRoundedBox(cargoSize, cargoSize, cargoSize, 0.028 * S, 2, L.smooth)),
            matWood
        ));
        cargoBlock.position.set(0, cargoY, 0);
        hookPivot.add(cargoBlock);

        const band = makeMesh(
            'crane_cargo_band',
            makeRoundedBox(cargoSize + 0.016 * S, 0.055 * S, cargoSize + 0.016 * S, 0.010 * S, 1, L.smooth),
            matBlockAccent
        );
        band.position.set(0, cargoY, 0);
        hookPivot.add(band);

        mountSurfaceDecal('crane_cargo_emblem_f', cargoBlock, matBlockStar, [0.15 * S, 0.15 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            parent: hookPivot
        });
        mountSurfaceDecal('crane_cargo_emblem_b', cargoBlock, matBlockStar, [0.15 * S, 0.15 * S], {
            face: '-z',
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            parent: hookPivot
        });

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `crane_cargo_sling_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [0, -0.245 * S, 0.02 * S],
                    [sx * cargoSize * 0.42, cargoY + cargoSize * 0.45, sz * cargoSize * 0.42],
                    0.008 * S,
                    matDark,
                    { embed: 0.012 * S, radialSeg: 6, parent: hookPivot }
                );
            }
        }
    }

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('claw_tip', hookPivot, [0, -0.245 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('port_a', animGroup, [-L.baseW * 0.5, L.baseH * 0.5, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.5, L.baseH * 0.5, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, baseCollar], { name: 'col_crane_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(slewRing, { name: 'col_crane_mast', type: 'box', parentNode: animGroup, pad: 0.02 * S, layer: 'mechanism' });
    addAutoCollider([slewDeck, cabBody, apexCap, jibTipCap, counterTray], { name: 'col_crane_boom', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(hookPivot, { name: 'col_crane_hook', type: 'box', parentNode: hookPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}