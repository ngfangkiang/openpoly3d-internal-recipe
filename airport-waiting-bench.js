// Asset: airport_waiting_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Tandem airport terminal waiting bench with cast-aluminum beam frame, contoured leather seats,
// optional integrated USB-C charging side table, and gate priority signage placard.

export const meta = {
    id: 'airport_waiting_bench',
    name: 'Airport Waiting Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'public_terminal_bench', 'charging_surface'],
    sceneTags: ['airport', 'terminal', 'bench', 'seating', 'furniture', 'lounge', 'charging', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terminal_navy', options: ['terminal_navy', 'lounge_cognac', 'nordic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasChargingTable: { type: 'boolean', group: 'structure', default: true },
        hasGatePlacard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terminal 3-Seat Hero',
            values: { colorway: 'terminal_navy', accentColor: '', seatCount: 3, hasChargingTable: true, hasGatePlacard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Seat Gate',
            values: { colorway: 'nordic_ash', accentColor: '', seatCount: 2, hasChargingTable: false, hasGatePlacard: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand 4-Seat Lounge',
            values: { colorway: 'lounge_cognac', accentColor: '', seatCount: 4, hasChargingTable: true, hasGatePlacard: true, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Red-Eye Night Terminal',
            values: { colorway: 'terminal_navy', accentColor: '#00E5FF', seatCount: 3, hasChargingTable: true, hasGatePlacard: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cognac 4-Seat Priority',
            values: { colorway: 'lounge_cognac', accentColor: '#FF9E2C', seatCount: 4, hasChargingTable: false, hasGatePlacard: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_flight_info_board', 'terminal_charging_kiosk', 'airport_luggage_trolley', 'terminal_waste_sorting_bin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terminal_navy', 'lounge_cognac', 'nordic_ash'], 'terminal_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatCount = clampInt(options.seatCount, 2, 4, 3);
    const hasChargingTable = options.hasChargingTable !== undefined ? Boolean(options.hasChargingTable) : true;
    const hasGatePlacard = options.hasGatePlacard !== undefined ? Boolean(options.hasGatePlacard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatCount, hasChargingTable, hasGatePlacard, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terminal_navy: {
            cushion: '#2B3E58',
            shell: '#262C36',
            alu: '#B8C4D0',
            rubber: '#22262D',
            table: '#4A5260',
            chrome: '#D4DCE4',
            glow: '#00E5FF',
            signBg: '#1D2C44'
        },
        lounge_cognac: {
            cushion: '#9C5E36',
            shell: '#352B25',
            alu: '#C4BFB6',
            rubber: '#25211E',
            table: '#7A5132',
            chrome: '#D4A24C',
            glow: '#FF9E2C',
            signBg: '#2C221C'
        },
        nordic_ash: {
            cushion: '#606B78',
            shell: '#3B424C',
            alu: '#CBD4DC',
            rubber: '#2B3038',
            table: '#C8B08E',
            chrome: '#DCE4EC',
            glow: '#58E6B8',
            signBg: '#2E3947'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terminal_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatPitchRaw = 0.58;
    const tableBayRaw = hasChargingTable ? 0.44 : 0.0;
    const totalSpanRaw = seatCount * seatPitchRaw + tableBayRaw + 0.14;

    const L = strictLayout({
        S,
        seatCount,
        hasChargingTable,
        hasGatePlacard,
        smoothness: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4)),
        seatPitch: seatPitchRaw * S,
        seatW: 0.48 * S,
        seatD: 0.46 * S,
        seatThick: 0.072 * S,
        seatTopY: 0.45 * S,
        seatCenterZ: 0.04 * S,
        backH: 0.41 * S,
        backThick: 0.056 * S,
        backTiltRad: -0.20,
        beamY: 0.275 * S,
        beamH: 0.074 * S,
        beamD: 0.088 * S,
        beamZ: -0.02 * S,
        tableBayW: tableBayRaw * S,
        totalW: totalSpanRaw * S,
        armH: 0.635 * S,
        legFootSpreadZ: 0.27 * S,
        rGlide: 0.028 * S,
        rBolt: 0.011 * S,
        rArmTube: 0.019 * S,
        rPost: 0.015 * S
    });

    const matCushion = makeMat('mat_bench_cushion', 'primary_surface', {
        color: pal.cushion,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matShell = makeMat('mat_bench_shell', 'secondary_trim', {
        color: pal.shell,
        roughness: 0.56,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matAlu = makeMat('mat_bench_alu', 'metal_hardware', {
        color: pal.alu,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matTable = makeMat('mat_bench_table', 'wood_natural', {
        color: pal.table,
        roughness: 0.68,
        metalness: 0.03
    });
    const matChrome = makeMat('mat_bench_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const powerDecalMat = makeCanvasDecal('mat_bench_power_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#E8F0F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('POWER STATION', w * 0.5, 58, w - 36);

        ctx.fillStyle = '#2B3340';
        ctx.fillRect(34, 86, 84, 58);
        ctx.fillRect(138, 86, 84, 58);
        ctx.fillStyle = '#0D1015';
        ctx.fillRect(50, 108, 52, 16);
        ctx.fillRect(154, 108, 52, 16);

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('USB-C PD 65W', w * 0.5, 196, w - 36);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('AC 230V · GATE B12', w * 0.5, 228, w - 36);
    }, {
        size: 256,
        roughness: 0.34,
        metalness: 0.08,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.42,
        nightUseAccent: true
    });

    const placardDecalMat = makeCanvasDecal('mat_bench_placard_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = glowHex;
        ctx.fillRect(0, 0, w, 34);
        ctx.fillStyle = '#11161E';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TERMINAL 1 · DEPARTURES', w * 0.5, 24, w - 20);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('GATE B12', w * 0.5, 118, w - 28);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(28, 144);
        ctx.lineTo(w - 28, 144);
        ctx.stroke();

        ctx.fillStyle = '#D8E4F0';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PRIORITY SEATING', w * 0.5, 188, w - 28);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('ROW A · BOARDING ZONE', w * 0.5, 226, w - 28);
    }, {
        size: 256,
        roughness: 0.28,
        metalness: 0.06,
        transparent: false,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.36,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terminal_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_cushion) matByName.mat_bench_cushion.color.set(p.cushion);
        if (matByName.mat_bench_shell) matByName.mat_bench_shell.color.set(p.shell);
        if (matByName.mat_bench_alu) matByName.mat_bench_alu.color.set(p.alu);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_table) matByName.mat_bench_table.color.set(p.table);
        if (matByName.mat_bench_chrome) matByName.mat_bench_chrome.color.set(p.chrome);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.28);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
        if (matByName.mat_bench_power_decal) {
            setDayEmissive(matByName.mat_bench_power_decal, g, 0.06);
            setNightEmissive(matByName.mat_bench_power_decal, g, 0.42);
        }
        if (matByName.mat_bench_placard_decal) {
            setNightEmissive(matByName.mat_bench_placard_decal, g, 0.36);
        }
    });

    // --- 1. Main Structural Steel Beam & End Caps ---
    const beamLen = L.totalW - 0.06 * S;
    const mainBeam = markNamedPart(makeMesh(
        'bench_main_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(beamLen, L.beamH, L.beamD, 0.014 * S, 2, 2.5)),
        matAlu
    ));
    mainBeam.position.set(0, L.beamY, L.beamZ);
    animGroup.add(mainBeam);

    const rearRail = makeMesh(
        'bench_rear_stiffener_rail',
        makeRoundedBox(beamLen - 0.08 * S, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.5),
        matShell
    );
    rearRail.position.set(0, L.beamY - 0.012 * S, L.beamZ - L.beamD * 0.5 - 0.008 * S);
    animGroup.add(rearRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(
            `bench_beam_cap_${tag}`,
            makeRoundedBox(0.024 * S, L.beamH + 0.008 * S, L.beamD + 0.008 * S, 0.008 * S, 2, 2.5),
            matShell
        );
        cap.position.set(sgn * (beamLen * 0.5 + 0.004 * S), L.beamY, L.beamZ);
        animGroup.add(cap);
    }

    // --- 2. Sculpted Cast-Aluminum Tandem Legs (Continuous Beam-to-Floor Support) ---
    const legPositionsX = seatCount >= 4
        ? [-(L.totalW * 0.5 - 0.24 * S), 0, (L.totalW * 0.5 - 0.24 * S)]
        : [-(L.totalW * 0.5 - 0.24 * S), (L.totalW * 0.5 - 0.24 * S)];

    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rGlide, 0],
        [L.rGlide * 0.96, 0.014 * S],
        [L.rGlide * 0.62, 0.024 * S],
        [0, 0.024 * S]
    ], 12);
    const boltGeo = makeLatheProfile([
        [0, 0],
        [L.rBolt, 0],
        [L.rBolt, 0.012 * S],
        [0, 0.012 * S]
    ], 6);

    for (const [idx, lx] of legPositionsX.entries()) {
        const legTag = legPositionsX.length === 3
            ? (idx === 0 ? 'r' : idx === 1 ? 'mid' : 'l')
            : (idx === 0 ? 'r' : 'l');

        const collar = makeMesh(
            `bench_leg_collar_${legTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.beamH + 0.026 * S, L.beamD + 0.026 * S, 0.012 * S, 2, 2.5)),
            matAlu
        );
        collar.position.set(lx, L.beamY, L.beamZ);
        animGroup.add(collar);

        const columnH = L.beamY - 0.095 * S;
        const column = markNamedPart(makeMesh(
            `bench_leg_column_${legTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, columnH + 0.04 * S, 0.092 * S, 0.014 * S, 2, 2.4, 0.85)),
            matAlu
        ));
        column.position.set(lx, 0.095 * S + columnH * 0.5, L.beamZ);
        animGroup.add(column);

        const skiCurve = makeTaperedTube(
            [
                [lx, 0.032 * S, L.beamZ + L.legFootSpreadZ],
                [lx, 0.068 * S, L.beamZ + L.legFootSpreadZ * 0.45],
                [lx, 0.115 * S, L.beamZ],
                [lx, 0.068 * S, L.beamZ - L.legFootSpreadZ * 0.45],
                [lx, 0.032 * S, L.beamZ - L.legFootSpreadZ]
            ],
            [0.022 * S, 0.028 * S, 0.034 * S, 0.028 * S, 0.022 * S],
            16, 10,
            { profile: 'strap', aspect: 0.72, normalHint: [0, 1, 0] }
        );
        const skiMesh = markNamedPart(makeMesh(`bench_leg_ski_${legTag}`, skiCurve, matAlu));
        animGroup.add(skiMesh);

        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const fz = L.beamZ + sz * L.legFootSpreadZ;
            const glide = makeMesh(`bench_foot_glide_${legTag}_${fTag}`, glideGeo, matRubber);
            glide.position.set(lx, 0, fz);
            animGroup.add(glide);

            makeStrutBetween(
                `bench_leg_gusset_${legTag}_${fTag}`,
                [lx, L.beamY - 0.015 * S, L.beamZ + sz * 0.025 * S],
                [lx, 0.068 * S, L.beamZ + sz * L.legFootSpreadZ * 0.56],
                [0.015 * S, 0.013 * S],
                matAlu,
                { parent: animGroup, embed: 0.016 * S }
            );
        }

        const boltF = makeMesh(`bench_leg_bolt_f_${legTag}`, boltGeo, matChrome);
        boltF.rotation.x = Math.PI * 0.5;
        boltF.position.set(lx, L.beamY, L.beamZ + L.beamD * 0.5 + 0.012 * S);
        const boltB = makeMesh(`bench_leg_bolt_b_${legTag}`, boltGeo, matChrome);
        boltB.rotation.x = -Math.PI * 0.5;
        boltB.position.set(lx, L.beamY, L.beamZ - L.beamD * 0.5 - 0.012 * S);
        animGroup.add(boltF, boltB);
    }

    // --- 3. Seat Array & Ergonomic Contoured Shells ---
    const seatsStartX = -(L.totalW * 0.5) + 0.07 * S + L.seatPitch * 0.5;
    const seatCentersX = [];
    for (let i = 0; i < seatCount; i++) {
        seatCentersX.push(seatsStartX + i * L.seatPitch);
    }

    for (const [i, sx] of seatCentersX.entries()) {
        const sNum = i + 1;

        // Under-seat cast cradle linking beam to seat pan
        const cradle = makeMesh(
            `seat_cradle_${sNum}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.24 * S, 0.012 * S, 2, 2.5)),
            matShell
        );
        cradle.position.set(sx, L.beamY + L.beamH * 0.5 + 0.032 * S, L.beamZ + 0.02 * S);
        animGroup.add(cradle);

        // Molded seat base pan
        const seatPanY = L.seatTopY - L.seatThick - 0.012 * S;
        const seatPan = makeMesh(
            `seat_pan_${sNum}`,
            makeRoundedBox(L.seatW + 0.014 * S, 0.032 * S, L.seatD + 0.012 * S, 0.012 * S, 2, 2.5),
            matShell
        );
        seatPan.position.set(sx, seatPanY, L.seatCenterZ);
        animGroup.add(seatPan);

        // Plump contoured leather seat cushion
        const seatCushion = markNamedPart(makeMesh(
            `seat_cushion_${sNum}`,
            makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.028 * S, 3, 2.2),
            matCushion
        ));
        seatCushion.position.set(sx, L.seatTopY - L.seatThick * 0.5, L.seatCenterZ);
        animGroup.add(seatCushion);

        // Front waterfall bolster roll for ergonomic comfort
        const bolster = makeMesh(
            `seat_bolster_${sNum}`,
            makeTaperedTube(
                [[sx - L.seatW * 0.44, L.seatTopY - 0.036 * S, L.seatCenterZ + L.seatD * 0.46],
                 [sx + L.seatW * 0.44, L.seatTopY - 0.036 * S, L.seatCenterZ + L.seatD * 0.46]],
                0.026 * S, 8, 10
            ),
            matCushion
        );
        animGroup.add(bolster);

        // Reclined backrest assembly (front cushion + rear sculpted recessed shell)
        const backCenterY = L.seatTopY + L.backH * 0.5 + 0.035 * S;
        const backCenterZ = L.seatCenterZ - L.seatD * 0.5 - 0.035 * S;

        const backCushion = markNamedPart(makeMesh(
            `seat_back_cushion_${sNum}`,
            makeRoundedBox(L.seatW * 0.96, L.backH, L.backThick, 0.024 * S, 3, 2.25),
            matCushion
        ));
        backCushion.position.set(sx, backCenterY, backCenterZ);
        backCushion.rotation.x = L.backTiltRad;
        animGroup.add(backCushion);

        // Back 3/4 polish: Recessed polymer shell on -Z rear of backrest
        const backShell = makeMesh(
            `seat_back_shell_${sNum}`,
            makeRecessedPanel(L.seatW * 0.98, L.backH + 0.016 * S, 0.034 * S, 0.042 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' }),
            matShell
        );
        backShell.position.set(sx, backCenterY - 0.004 * S, backCenterZ - L.backThick * 0.5 - 0.010 * S);
        backShell.rotation.x = L.backTiltRad;
        animGroup.add(backShell);

        // Twin brushed-aluminum backrest spine ribs connecting cradle to rear shell
        for (const rx of [-1, 1]) {
            const rTag = rx > 0 ? 'l' : 'r';
            const ribX = sx + rx * (L.seatW * 0.24);
            makeStrutBetween(
                `seat_spine_low_${sNum}_${rTag}`,
                [ribX, L.beamY + 0.02 * S, L.beamZ - 0.02 * S],
                [ribX, L.seatTopY - 0.02 * S, backCenterZ - 0.025 * S],
                [0.017 * S, 0.015 * S],
                matAlu,
                { parent: animGroup, embed: 0.016 * S }
            );
            makeStrutBetween(
                `seat_spine_up_${sNum}_${rTag}`,
                [ribX, L.seatTopY - 0.025 * S, backCenterZ - 0.025 * S],
                [ribX, backCenterY + L.backH * 0.24, backCenterZ - 0.075 * S],
                [0.015 * S, 0.012 * S],
                matAlu,
                { parent: animGroup, embed: 0.016 * S }
            );
        }

        // Ergonomic seat socket
        addSocket(`seat_point_${sNum}`, animGroup, [sx, L.seatTopY, L.seatCenterZ], [0, 0, 0], {
            accepts: ['character_rider']
        });
    }

    // --- 4. Cast-Aluminum Loop Armrests & Soft-Touch Rubber Pads ---
    const armXList = [];
    for (let i = 0; i <= seatCount; i++) {
        armXList.push(seatsStartX - L.seatPitch * 0.5 + i * L.seatPitch);
    }

    for (const [idx, ax] of armXList.entries()) {
        const aNum = idx + 1;
        const armLoopGeo = makeTaperedTube(
            [
                [ax, L.beamY + 0.015 * S, L.beamZ + 0.015 * S],
                [ax, L.seatTopY - 0.03 * S, L.seatCenterZ + 0.14 * S],
                [ax, L.armH - 0.025 * S, L.seatCenterZ + 0.17 * S],
                [ax, L.armH, L.seatCenterZ + 0.02 * S],
                [ax, L.armH - 0.015 * S, L.seatCenterZ - 0.15 * S],
                [ax, L.beamY + 0.02 * S, L.beamZ - 0.025 * S]
            ],
            [L.rArmTube * 1.15, L.rArmTube, L.rArmTube * 0.95, L.rArmTube * 1.05, L.rArmTube * 0.95, L.rArmTube * 1.15],
            20, 10,
            { profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0] }
        );
        const armMesh = markNamedPart(makeMesh(`bench_armrest_${aNum}`, armLoopGeo, matAlu));
        animGroup.add(armMesh);

        const armPad = makeMesh(
            `bench_armpad_${aNum}`,
            makeRoundedBox(0.044 * S, 0.020 * S, 0.29 * S, 0.008 * S, 2, 2.4),
            matRubber
        );
        armPad.position.set(ax, L.armH + 0.012 * S, L.seatCenterZ + 0.015 * S);
        animGroup.add(armPad);

        const clampBlock = makeMesh(
            `bench_arm_clamp_${aNum}`,
            makeRoundedBox(0.046 * S, L.beamH + 0.014 * S, L.beamD + 0.016 * S, 0.008 * S, 1, 2.5),
            matShell
        );
        clampBlock.position.set(ax, L.beamY, L.beamZ);
        animGroup.add(clampBlock);
    }

    // --- 5. Optional Integrated USB-C Charging Side Table (Structure Knob) ---
    if (hasChargingTable) {
        const tableX = seatsStartX + (seatCount - 0.5) * L.seatPitch + L.tableBayW * 0.5;
        const tableTopY = L.seatTopY + 0.04 * S;
        const tableW = L.tableBayW - 0.04 * S;
        const tableD = L.seatD + 0.02 * S;

        const pedestal = makeMesh(
            'charging_table_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, tableTopY - L.beamY + 0.02 * S, 0.14 * S, 0.014 * S, 2, 2.5)),
            matShell
        );
        pedestal.position.set(tableX, L.beamY + (tableTopY - L.beamY) * 0.5, L.beamZ + 0.01 * S);
        animGroup.add(pedestal);

        const tableDeck = markNamedPart(makeMesh(
            'charging_table_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(tableW, 0.036 * S, tableD, 0.012 * S, 2, 2.5)),
            matTable
        ));
        tableDeck.position.set(tableX, tableTopY - 0.018 * S, L.seatCenterZ);
        animGroup.add(tableDeck);

        // Qi wireless charging pad + glowing ring indicator
        const qiPadGeo = makeLatheProfile([
            [0, 0],
            [0.072 * S, 0],
            [0.068 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 16);
        const qiPad = makeMesh('charging_qi_pad', qiPadGeo, matRubber);
        qiPad.position.set(tableX, tableTopY, L.seatCenterZ + 0.065 * S);
        animGroup.add(qiPad);
        qiPadGeo.dispose();

        const qiRingGeo = makeLatheProfile([
            [0.056 * S, 0],
            [0.064 * S, 0],
            [0.064 * S, 0.005 * S],
            [0.056 * S, 0.005 * S],
            [0.056 * S, 0]
        ], 18);
        const qiRing = makeMesh('charging_qi_ring', qiRingGeo, matGlow, false);
        qiRing.position.set(tableX, tableTopY + 0.006 * S, L.seatCenterZ + 0.065 * S);
        animGroup.add(qiRing);
        qiRingGeo.dispose();

        // Rear power turret with recessed socket bay, LED accent bar, and canvas decal
        const turretH = 0.145 * S;
        const turretZ = L.seatCenterZ - tableD * 0.5 + 0.062 * S;
        const turret = markNamedPart(makeMesh(
            'charging_power_turret',
            bakeConvexEdgeHighlight(makeRoundedBox(tableW * 0.78, turretH, 0.095 * S, 0.014 * S, 2, 2.5)),
            matShell
        ));
        turret.position.set(tableX, tableTopY + turretH * 0.5 - 0.012 * S, turretZ);
        animGroup.add(turret);

        const rearVent = makeMesh(
            'charging_turret_rear_vent',
            makeRecessedPanel(tableW * 0.62, turretH * 0.62, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
            matAlu
        );
        rearVent.position.set(tableX, tableTopY + turretH * 0.5 - 0.012 * S, turretZ - 0.046 * S);
        animGroup.add(rearVent);

        const ledStrip = makeMesh(
            'charging_led_strip',
            makeRoundedBox(tableW * 0.66, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matGlow,
            false
        );
        ledStrip.position.set(tableX, tableTopY + turretH - 0.022 * S, turretZ + 0.046 * S);
        animGroup.add(ledStrip);

        mountSurfaceDecal('charging_power_decal', turret, powerDecalMat, [tableW * 0.64, turretH * 0.68], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            offsetUV: [0, -0.008 * S],
            conformToSurface: 'auto',
            parent: animGroup
        });

        addSocket('tabletop_center', animGroup, [tableX, tableTopY, L.seatCenterZ + 0.065 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    // --- 6. Optional Gate Row / Priority Signage Placard (Structure Knob) ---
    if (hasGatePlacard) {
        const postX = seatsStartX - L.seatPitch * 0.5 - 0.018 * S;
        const postZ = L.beamZ - 0.065 * S;
        const postTopY = L.seatTopY + L.backH + 0.25 * S;

        makeStrutBetween(
            'placard_mount_bracket',
            [postX + 0.025 * S, L.beamY, L.beamZ],
            [postX, L.beamY, postZ],
            0.016 * S,
            matAlu,
            { parent: animGroup, embed: 0.016 * S }
        );

        makeStrutBetween(
            'placard_stanchion_post',
            [postX, L.beamY - 0.01 * S, postZ],
            [postX, postTopY, postZ],
            [L.rPost * 1.15, L.rPost],
            matAlu,
            { parent: animGroup, embed: 0.018 * S }
        );

        const signW = 0.24 * S;
        const signH = 0.21 * S;
        const signFrame = markNamedPart(makeMesh(
            'gate_placard_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.026 * S, 0.008 * S, 2, 2.5)),
            matShell
        ));
        signFrame.position.set(postX + 0.055 * S, postTopY + signH * 0.42, postZ);
        animGroup.add(signFrame);

        const signTopLed = makeMesh(
            'gate_placard_beacon',
            makeRoundedBox(signW * 0.72, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5),
            matGlow,
            false
        );
        signTopLed.position.set(postX + 0.055 * S, postTopY + signH * 0.92 + 0.006 * S, postZ);
        animGroup.add(signTopLed);

        mountSurfaceDecal('gate_placard_front_decal', signFrame, placardDecalMat, [signW * 0.88, signH * 0.86], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });
        mountSurfaceDecal('gate_placard_back_decal', signFrame, placardDecalMat, [signW * 0.88, signH * 0.86], {
            face: '-z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    glideGeo.dispose();
    boltGeo.dispose();

    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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