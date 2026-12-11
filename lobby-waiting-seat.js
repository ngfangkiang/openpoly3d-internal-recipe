// Asset: lobby_waiting_seat | Pack: interior | OpenPoly3D V1.0 Recipe
// Architectural multi-bay lobby waiting bench with contoured cushions, timber shells, rear spine channel & optional side table.

export const meta = {
    id: 'lobby_waiting_seat',
    name: 'Lobby Waiting Seat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'multi_seat_bench', 'surface_placement'],
    sceneTags: ['lobby', 'waiting', 'seat', 'bench', 'furniture', 'lounge', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_walnut', options: ['slate_walnut', 'sage_oak', 'terracotta_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasSideTable: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Executive 3-Seat Lobby',
            values: { colorway: 'slate_walnut', accentColor: '', seatCount: 3, hasArmrests: true, hasSideTable: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Seat Alcove',
            values: { colorway: 'sage_oak', accentColor: '', seatCount: 2, hasArmrests: false, hasSideTable: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand 4-Seat Concourse',
            values: { colorway: 'terracotta_brass', accentColor: '', seatCount: 4, hasArmrests: true, hasSideTable: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Lounge Glow',
            values: { colorway: 'slate_walnut', accentColor: '#FF9E2C', seatCount: 3, hasArmrests: true, hasSideTable: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armless Side-Table Bench',
            values: { colorway: 'sage_oak', accentColor: '#00E5FF', seatCount: 3, hasArmrests: false, hasSideTable: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['reception_front_desk', 'lobby_coffee_table', 'standing_wayfinding_sign', 'potted_ficus_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_walnut', 'sage_oak', 'terracotta_brass'], 'slate_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatCount = clampInt(options.seatCount, 2, 4, 3);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasSideTable = options.hasSideTable !== undefined ? Boolean(options.hasSideTable) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatCount, hasArmrests, hasSideTable, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_walnut: {
            fabric: '#3D4B5C', wood: '#7C512E', frame: '#2E343E',
            metal: '#D4A24C', rubber: '#262A30', ceramic: '#EFECE6',
            bookA: '#C93B4B', bookB: '#2F6FD6', glow: '#FF9E2C'
        },
        sage_oak: {
            fabric: '#4E7361', wood: '#C8A276', frame: '#434A56',
            metal: '#B8C4D0', rubber: '#2C3138', ceramic: '#FFF6E5',
            bookA: '#D4A24C', bookB: '#3B8C5A', glow: '#FFF0B8'
        },
        terracotta_brass: {
            fabric: '#B5553E', wood: '#5E3B22', frame: '#2A2D34',
            metal: '#D9A74A', rubber: '#22252A', ceramic: '#F4EDE1',
            bookA: '#2F6FD6', bookB: '#E2C285', glow: '#FF8A4C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 0.56 * S;
    const bayGap = 0.036 * S;
    const seatsSpanW = seatCount * bayW + (seatCount - 1) * bayGap;
    const tableW = hasSideTable ? 0.44 * S : 0;
    const tableGap = hasSideTable ? 0.04 * S : 0;
    const totalW = seatsSpanW + tableW + tableGap;

    const L = strictLayout({
        S,
        seatCount,
        bayW,
        bayGap,
        seatsSpanW,
        tableW,
        tableGap,
        totalW,
        beamW: totalW - 0.08 * S,
        beamH: 0.072 * S,
        beamD: 0.115 * S,
        beamY: 0.305 * S,
        beamZ: -0.02 * S,
        seatD: 0.50 * S,
        shellH: 0.042 * S,
        cushionH: 0.082 * S,
        seatTopY: 0.45 * S,
        seatCenterZ: 0.035 * S,
        backH: 0.39 * S,
        backThick: 0.036 * S,
        backCushionD: 0.078 * S,
        backTiltX: -0.17,
        backCenterY: 0.655 * S,
        backCenterZ: -0.225 * S,
        armH: 0.195 * S,
        armW: 0.056 * S,
        armD: 0.42 * S,
        tableTopY: 0.475 * S,
        tableThick: 0.034 * S,
        tableD: 0.48 * S,
        rLegTube: 0.020 * S,
        rGlide: 0.026 * S,
        rBolt: 0.011 * S
    });

    const matFabric = makeMat('mat_lobby_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_lobby_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_lobby_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matMetal = makeMat('mat_lobby_accent_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_lobby_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matCeramic = makeMat('mat_lobby_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.20, metalness: 0.04
    });
    const matBookA = makeMat('mat_lobby_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.62, metalness: 0.02
    });
    const matBookB = makeMat('mat_lobby_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.62, metalness: 0.02
    });
    const matGlow = makeMat('mat_lobby_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_lobby_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = '#F5ECD8';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOUNGE · A1', w * 0.50, h * 0.52, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.18, transparent: false });

    const usbDecalMat = makeCanvasDecal('mat_lobby_usb_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#20252D';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.fillStyle = '#0E1116';
        ctx.fillRect(w * 0.28, h * 0.35, w * 0.44, h * 0.12);
        ctx.fillRect(w * 0.34, h * 0.56, w * 0.32, h * 0.10);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('USB-C', w * 0.5, h * 0.80, w * 0.62);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lobby_fabric) matByName.mat_lobby_fabric.color.set(p.fabric);
        if (matByName.mat_lobby_wood) matByName.mat_lobby_wood.color.set(p.wood);
        if (matByName.mat_lobby_frame) matByName.mat_lobby_frame.color.set(p.frame);
        if (matByName.mat_lobby_accent_metal) matByName.mat_lobby_accent_metal.color.set(p.metal);
        if (matByName.mat_lobby_ceramic) matByName.mat_lobby_ceramic.color.set(p.ceramic);
        if (matByName.mat_lobby_book_a) matByName.mat_lobby_book_a.color.set(p.bookA);
        if (matByName.mat_lobby_book_b) matByName.mat_lobby_book_b.color.set(p.bookB);
        if (matByName.mat_lobby_glow) {
            matByName.mat_lobby_glow.color.set(g);
            setDayEmissive(matByName.mat_lobby_glow, g, 0.18);
            setNightEmissive(matByName.mat_lobby_glow, g, 1.45);
        }
    });

    const benchRoot = animGroup;
    const seatGroup = new THREE.Group();
    seatGroup.name = 'lobby_seats_group';
    const backGroup = new THREE.Group();
    backGroup.name = 'lobby_backs_group';
    benchRoot.add(seatGroup, backGroup);

    // 1. Continuous architectural main beam + rear cable channel + under-beam ambient diffuser
    const mainBeam = markNamedPart(makeMesh(
        'bench_main_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.014 * S, 2, 2.5)),
        matFrame
    ));
    mainBeam.position.set(0, L.beamY, L.beamZ);
    benchRoot.add(mainBeam);

    const endCapGeo = makeRoundedBox(0.022 * S, L.beamH * 0.88, L.beamD * 0.90, 0.008 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`beam_endcap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matMetal);
        cap.position.set(sgn * (L.beamW * 0.5 + 0.004 * S), L.beamY, L.beamZ);
        benchRoot.add(cap);
    }
    endCapGeo.dispose();

    const rearChannel = markNamedPart(makeMesh(
        'bench_rear_cable_channel',
        makeRecessedPanel(L.beamW * 0.86, 0.052 * S, 0.048 * S, 0.010 * S, 0.028 * S, 0.005 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearChannel.position.set(0, L.beamY - 0.004 * S, L.beamZ - L.beamD * 0.5 - 0.018 * S);
    benchRoot.add(rearChannel);

    const underLed = makeMesh(
        'bench_under_ambient_strip',
        makeRoundedBox(L.beamW * 0.78, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    );
    underLed.position.set(0, L.beamY - L.beamH * 0.5 - 0.002 * S, L.beamZ + 0.012 * S);
    benchRoot.add(underLed);

    // Front row badge plaque mounted cleanly proud of the main beam
    const plaquePlate = markNamedPart(makeMesh(
        'bench_row_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.046 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
        matMetal
    ));
    mountOnBounds(plaquePlate, mainBeam, '+z', 0.002 * S, [0, 0, 0], benchRoot);
    mountSurfaceDecal('bench_row_plaque_face', plaquePlate, plaqueDecalMat, [0.098 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: benchRoot
    });

    // 2. Sculpted A-frame architectural floor legs (strictly anchored into continuous overhead mainBeam)
    const legSpanX = L.beamW * 0.5 - 0.16 * S;
    const legPositionsX = seatCount >= 4 ? [-legSpanX, 0, legSpanX] : [-legSpanX, legSpanX];
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rGlide, 0], [L.rGlide * 1.04, 0.010 * S],
        [L.rLegTube * 1.06, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rLegTube * 1.24, 0], [L.rLegTube * 1.24, 0.022 * S], [0, 0.022 * S]
    ], 10);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, L.beamD + 0.036 * S, 0.010 * S, 2, 2.5));

    legPositionsX.forEach((lx, idx) => {
        const tag = `leg_unit_${idx + 1}`;
        const saddle = markNamedPart(makeMesh(`bench_leg_saddle_${idx + 1}`, saddleGeo, matFrame));
        saddle.position.set(lx, L.beamY - 0.018 * S, L.beamZ);
        benchRoot.add(saddle);

        const footZf = L.seatCenterZ + L.seatD * 0.42;
        const footZb = L.beamZ - 0.24 * S;
        const topZf = L.beamZ + L.beamD * 0.34;
        const topZb = L.beamZ - L.beamD * 0.34;

        makeStrutBetween(
            `${tag}_front`, [lx, 0.018 * S, footZf], [lx, L.beamY - 0.010 * S, topZf],
            [L.rLegTube * 0.88, L.rLegTube * 1.12], matFrame, { parent: benchRoot, embed: 0.015 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `${tag}_rear`, [lx, 0.018 * S, footZb], [lx, L.beamY - 0.010 * S, topZb],
            [L.rLegTube * 0.88, L.rLegTube * 1.12], matFrame, { parent: benchRoot, embed: 0.015 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `${tag}_tie`, [lx, 0.125 * S, footZb + 0.08 * S], [lx, 0.125 * S, footZf - 0.08 * S],
            0.013 * S, matMetal, { parent: benchRoot, embed: 0.016 * S, radialSeg: 8 }
        );

        for (const [fTag, fz] of [['f', footZf], ['b', footZb]]) {
            const glide = makeMesh(`${tag}_glide_${fTag}`, glideGeo, matRubber);
            glide.position.set(lx, 0, fz);
            const collar = makeMesh(`${tag}_ferrule_${fTag}`, collarGeo, matMetal);
            collar.position.set(lx, 0.020 * S, fz);
            benchRoot.add(glide, collar);
        }
    });
    glideGeo.dispose();
    collarGeo.dispose();
    saddleGeo.dispose();

    // 3. Individual sculpted seat bays (timber shell + plump cloth cushion + contoured backrest + rear spine brackets)
    const seatsStartX = -L.totalW * 0.5 + L.bayW * 0.5;
    const seatShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.shellH, L.seatD, 0.020 * S, 2, 2.45));
    const seatCushionGeo = makeRoundedBox(L.bayW - 0.024 * S, L.cushionH, L.seatD - 0.024 * S, 0.036 * S, 3, 2.20);
    const frontBolsterGeo = makeTaperedTube(
        [[-L.bayW * 0.41, 0, 0], [0, 0.004 * S, 0.006 * S], [L.bayW * 0.41, 0, 0]],
        0.022 * S, 10, 8, { capEnds: true }
    );
    const backShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.012 * S, L.backH, L.backThick, 0.022 * S, 2, 2.45));
    const backCushionGeo = makeRoundedBox(L.bayW - 0.036 * S, L.backH - 0.034 * S, L.backCushionD, 0.032 * S, 3, 2.20);
    const tuftGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.014 * S, 0.008 * S], [0, 0.012 * S]], 8);
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.010 * S], [0, 0.014 * S]], 8);
    const cradleBarGeo = makeRoundedBox(0.032 * S, 0.034 * S, L.seatD * 0.72, 0.008 * S, 1, 2.5);

    const seatBayCentersX = [];
    for (let i = 0; i < seatCount; i++) {
        const idx = i + 1;
        const sx = seatsStartX + i * (L.bayW + L.bayGap);
        seatBayCentersX.push(sx);

        const shellY = L.seatTopY - L.cushionH - L.shellH * 0.42;
        const seatShell = markNamedPart(makeMesh(`seat_shell_${idx}`, seatShellGeo, matWood));
        seatShell.position.set(sx, shellY, L.seatCenterZ);
        seatGroup.add(seatShell);

        const seatCushion = markNamedPart(makeMesh(`seat_cushion_${idx}`, seatCushionGeo, matFabric));
        seatCushion.position.set(sx, L.seatTopY - L.cushionH * 0.5, L.seatCenterZ + 0.006 * S);
        seatGroup.add(seatCushion);

        const frontBolster = makeMesh(`seat_bolster_${idx}`, frontBolsterGeo, matFabric);
        frontBolster.position.set(sx, L.seatTopY - L.cushionH * 0.36, L.seatCenterZ + L.seatD * 0.47);
        seatGroup.add(frontBolster);

        // Twin under-seat support cradles embedding into mainBeam and seatShell
        for (const sgn of [-1, 1]) {
            const bx = sx + sgn * (L.bayW * 0.28);
            const cradle = makeMesh(`seat_cradle_${idx}_${sgn > 0 ? 'l' : 'r'}`, cradleBarGeo, matFrame);
            cradle.position.set(bx, L.beamY + L.beamH * 0.45, L.seatCenterZ - 0.01 * S);
            seatGroup.add(cradle);

            // Curved rear spine bracket connecting mainBeam to backShell (rich BACK 3/4 silhouette)
            const spinePts = [
                [bx, L.beamY, L.beamZ - 0.01 * S],
                [bx, L.beamY + 0.02 * S, L.backCenterZ - 0.01 * S],
                [bx, L.seatTopY + 0.06 * S, L.backCenterZ - 0.028 * S],
                [bx, L.backCenterY + 0.02 * S, L.backCenterZ - 0.042 * S]
            ];
            const spineGeo = makeTaperedTube(spinePts, [0.016 * S, 0.015 * S, 0.014 * S, 0.012 * S], 12, 8, {
                profile: 'rect', squareness: 0.72, capEnds: true
            });
            const spineMesh = makeMesh(`back_spine_${idx}_${sgn > 0 ? 'l' : 'r'}`, spineGeo, matFrame);
            backGroup.add(spineMesh);
            spineGeo.dispose();

            // Exposed brass mounting bolt cap on rear wood backrest shell
            const rearBolt = makeMesh(`back_bolt_${idx}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
            rearBolt.rotation.x = -Math.PI * 0.5 + L.backTiltX;
            rearBolt.position.set(bx, L.backCenterY - 0.015 * S, L.backCenterZ - L.backThick * 0.5 - 0.014 * S);
            backGroup.add(rearBolt);
        }

        // Contoured backrest assembly (tilted ergonomically backward)
        const backPivot = new THREE.Group();
        backPivot.name = `back_assembly_${idx}`;
        backPivot.position.set(sx, L.backCenterY, L.backCenterZ);
        backPivot.rotation.x = L.backTiltX;

        const backShell = markNamedPart(makeMesh(`back_shell_${idx}`, backShellGeo, matWood));
        backShell.position.set(0, 0, -L.backThick * 0.42);
        const backCushion = markNamedPart(makeMesh(`back_cushion_${idx}`, backCushionGeo, matFabric));
        backCushion.position.set(0, 0.004 * S, L.backCushionD * 0.40);
        backPivot.add(backShell, backCushion);

        // Dual decorative lumbar tuft buttons on front of backrest cushion
        for (const tSgn of [-1, 1]) {
            const tuft = makeMesh(`back_tuft_${idx}_${tSgn > 0 ? 'l' : 'r'}`, tuftGeo, matMetal);
            tuft.rotation.x = Math.PI * 0.5;
            tuft.position.set(tSgn * L.bayW * 0.18, -0.02 * S, L.backCushionD * 0.86);
            backPivot.add(tuft);
        }
        backGroup.add(backPivot);

        addSocket(`seat_point_${idx}`, benchRoot, [sx, L.seatTopY, L.seatCenterZ], [0, 0, 0], {
            accepts: ['character_rider', 'character_driver']
        });
    }

    seatShellGeo.dispose();
    seatCushionGeo.dispose();
    frontBolsterGeo.dispose();
    backShellGeo.dispose();
    backCushionGeo.dispose();
    tuftGeo.dispose();
    boltGeo.dispose();
    cradleBarGeo.dispose();

    // Primary ergonomic seat_point socket on the hero center seat
    const primarySeatX = seatBayCentersX[Math.floor(seatBayCentersX.length * 0.5)];
    addSocket('seat_point', benchRoot, [primarySeatX, L.seatTopY, L.seatCenterZ], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver']
    });

    // 4. Optional sculpted outer armrests (structure knob)
    if (hasArmrests) {
        const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, 0.032 * S, L.armD, 0.012 * S, 2, 2.5));
        const armPositions = [
            { tag: 'l', x: seatsStartX - L.bayW * 0.5 - L.armW * 0.42 },
            { tag: 'r', x: seatsStartX + (seatCount - 1) * (L.bayW + L.bayGap) + L.bayW * 0.5 + L.armW * 0.42 }
        ];
        const armTopY = L.seatTopY + L.armH;

        for (const arm of armPositions) {
            const tubePts = [
                [arm.x, L.beamY, L.beamZ + 0.02 * S],
                [arm.x, L.beamY + 0.02 * S, L.seatCenterZ + L.armD * 0.34],
                [arm.x, armTopY - 0.012 * S, L.seatCenterZ + L.armD * 0.30],
                [arm.x, armTopY - 0.012 * S, L.seatCenterZ - L.armD * 0.36],
                [arm.x, L.beamY + 0.02 * S, L.beamZ - 0.02 * S]
            ];
            const armLoopGeo = makeTaperedTube(tubePts, 0.015 * S, 20, 8, { capEnds: true });
            const armLoop = markNamedPart(makeMesh(`armrest_frame_${arm.tag}`, armLoopGeo, matFrame));
            const armPad = markNamedPart(makeMesh(`armrest_pad_${arm.tag}`, armPadGeo, matWood));
            armPad.position.set(arm.x, armTopY + 0.008 * S, L.seatCenterZ - 0.02 * S);
            benchRoot.add(armLoop, armPad);
            armLoopGeo.dispose();
        }
        armPadGeo.dispose();
    }

    // 5. Optional integrated lobby side table with magazine tray, USB-C power hub & coffee mug (structure knob)
    const tableGroup = new THREE.Group();
    tableGroup.name = 'lobby_side_table_group';
    if (hasSideTable) {
        const tx = L.totalW * 0.5 - L.tableW * 0.5;
        const tz = L.seatCenterZ - 0.015 * S;
        benchRoot.add(tableGroup);

        // Twin support stanchions from mainBeam up to tabletop
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `side_table_post_${sgn > 0 ? 'l' : 'r'}`,
                [tx + sgn * (L.tableW * 0.28), L.beamY, L.beamZ],
                [tx + sgn * (L.tableW * 0.28), L.tableTopY - L.tableThick * 0.4, tz],
                0.015 * S, matFrame, { parent: tableGroup, embed: 0.014 * S, radialSeg: 8 }
            );
        }

        const tableTop = markNamedPart(makeMesh(
            'side_table_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.tableThick, L.tableD, 0.014 * S, 2, 2.5)),
            matWood
        ));
        tableTop.position.set(tx, L.tableTopY - L.tableThick * 0.5, tz);
        tableGroup.add(tableTop);

        // Recessed lower brochure/magazine tray
        const magTray = markNamedPart(makeMesh(
            'side_table_magazine_tray',
            makeRecessedPanel(L.tableW * 0.86, 0.044 * S, L.tableD * 0.78, 0.014 * S, 0.032 * S, 0.005 * S, { upAxis: '+y' }),
            matFrame
        ));
        magTray.position.set(tx, L.beamY + L.beamH * 0.5 + 0.022 * S, tz);
        tableGroup.add(magTray);

        // Two micro-tilted lobby brochures in the tray
        const magA = makeMesh('lobby_brochure_a', makeRoundedBox(0.18 * S, 0.010 * S, 0.24 * S, 0.003 * S, 1, 2.6), matBookA);
        magA.position.set(tx - 0.04 * S, L.beamY + L.beamH * 0.5 + 0.020 * S, tz + 0.01 * S);
        magA.rotation.y = 0.06 + (rand() - 0.5) * 0.04;
        const magB = makeMesh('lobby_brochure_b', makeRoundedBox(0.16 * S, 0.009 * S, 0.22 * S, 0.003 * S, 1, 2.6), matBookB);
        magB.position.set(tx + 0.03 * S, L.beamY + L.beamH * 0.5 + 0.030 * S, tz - 0.02 * S);
        magB.rotation.y = -0.09 + (rand() - 0.5) * 0.04;
        tableGroup.add(magA, magB);

        // Flush circular USB-C charging hub + subtle indicator LED
        const rHub = 0.044 * S;
        const hubGeo = makeLatheProfile([[0, 0], [rHub, 0], [rHub * 0.96, 0.010 * S], [0, 0.010 * S]], 16);
        const usbHub = markNamedPart(makeMesh('side_table_usb_hub', hubGeo, matMetal));
        usbHub.position.set(tx - L.tableW * 0.20, L.tableTopY - 0.002 * S, tz - L.tableD * 0.24);
        tableGroup.add(usbHub);
        hubGeo.dispose();

        mountSurfaceDecal('side_table_usb_face', usbHub, usbDecalMat, [rHub * 1.72, rHub * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: tableGroup
        });

        const hubLed = makeMesh('side_table_usb_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
        hubLed.position.set(tx - L.tableW * 0.20 + rHub * 0.55, L.tableTopY + 0.008 * S, tz - L.tableD * 0.24 + rHub * 0.55);
        tableGroup.add(hubLed);

        // Coaster & ceramic lobby coffee cup
        const rCoaster = 0.048 * S;
        const coasterGeo = makeLatheProfile([[0, 0], [rCoaster, 0], [rCoaster, 0.006 * S], [0, 0.006 * S]], 14);
        const coaster = makeMesh('side_table_coaster', coasterGeo, matRubber);
        const mx = tx + L.tableW * 0.16;
        const mz = tz + L.tableD * 0.14;
        coaster.position.set(mx, L.tableTopY - 0.001 * S, mz);
        tableGroup.add(coaster);
        coasterGeo.dispose();

        const mugGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.038 * S, 0.025 * S],
            [0.040 * S, 0.088 * S], [0.035 * S, 0.092 * S], [0, 0.084 * S]
        ], 14);
        const mug = makeMesh('side_table_mug', mugGeo, matCeramic);
        mug.position.set(mx, L.tableTopY + 0.004 * S, mz);
        const handleGeo = makeTaperedTube([
            [0.036 * S, 0.072 * S, 0],
            [0.056 * S, 0.064 * S, 0],
            [0.054 * S, 0.032 * S, 0],
            [0.034 * S, 0.024 * S, 0]
        ], 0.006 * S, 10, 6, { capEnds: true });
        const mugHandle = makeMesh('side_table_mug_handle', handleGeo, matCeramic);
        mugHandle.position.set(mx, L.tableTopY + 0.004 * S, mz);
        mugHandle.rotation.y = 0.42;
        tableGroup.add(mug, mugHandle);
        mugGeo.dispose();
        handleGeo.dispose();

        addSocket('tabletop_center', tableGroup, [tx, L.tableTopY, tz], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    // 6. Analytical physics colliders
    addAutoCollider([mainBeam, seatGroup], { name: 'col_lobby_seat_deck', type: 'box', parentNode: benchRoot, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_lobby_backrest', type: 'box', parentNode: benchRoot, layer: 'prop' });
    if (hasSideTable) {
        addAutoCollider(tableGroup, { name: 'col_lobby_side_table', type: 'box', parentNode: benchRoot, layer: 'prop' });
    }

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