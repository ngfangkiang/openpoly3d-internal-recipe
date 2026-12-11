// Asset: hospital_waiting_chair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Tandem clinical waiting bench with contoured shells, stainless steel T-leg beam frame,
// rear lumbar spines, optional loop armrests, integrated side table, and under-beam night LED.

export const meta = {
    id: 'hospital_waiting_chair',
    name: 'Hospital Waiting Chair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating_bench', 'surface_placement', 'priority_seating'],
    sceneTags: ['hospital', 'clinic', 'waiting_chair', 'bench', 'furniture', 'medical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'clinic_teal',
            options: ['clinic_teal', 'sterile_blue', 'warm_sage']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSideTable: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '3-Seat Clinic Bench',
            values: {
                colorway: 'clinic_teal', accentColor: '', seatCount: 3,
                hasSideTable: true, hasArmrests: true, nightMode: false, scale: 1.0
            }
        },
        compact_min: {
            label: '2-Seat Corridor Pair',
            values: {
                colorway: 'sterile_blue', accentColor: '', seatCount: 2,
                hasSideTable: false, hasArmrests: true, nightMode: false, scale: 0.90
            }
        },
        grand_max: {
            label: '4-Seat Lobby Row',
            values: {
                colorway: 'warm_sage', accentColor: '', seatCount: 4,
                hasSideTable: true, hasArmrests: true, nightMode: false, scale: 1.10
            }
        },
        night_or_state: {
            label: 'Night Ward Courtesy',
            values: {
                colorway: 'clinic_teal', accentColor: '#00E5FF', seatCount: 3,
                hasSideTable: true, hasArmrests: false, nightMode: true, scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Armless Open Bench',
            values: {
                colorway: 'sterile_blue', accentColor: '#38BDF8', seatCount: 3,
                hasSideTable: false, hasArmrests: false, nightMode: false, scale: 1.0
            }
        }
    },
    relatedAssets: [
        'hospital_iv_drip_stand',
        'clinic_reception_desk',
        'medical_crash_cart',
        'hospital_patient_bed'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinic_teal', 'sterile_blue', 'warm_sage'], 'clinic_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatCount = clampInt(options.seatCount, 2, 4, 3);
    const hasSideTable = options.hasSideTable !== undefined ? Boolean(options.hasSideTable) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatCount, hasSideTable, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinic_teal: {
            cushion: '#2D8A8A', shell: '#EEF4F7', steel: '#B8C4D0',
            rubber: '#343B44', accent: '#1F636B', priority: '#D94E5A', glow: '#00E5FF'
        },
        sterile_blue: {
            cushion: '#2F6FD6', shell: '#F2F6FA', steel: '#C2CDD8',
            rubber: '#2E343E', accent: '#1D4FA0', priority: '#E57A35', glow: '#38BDF8'
        },
        warm_sage: {
            cushion: '#4E8B6E', shell: '#F4F3EC', steel: '#B5BFC8',
            rubber: '#3D4248', accent: '#366850', priority: '#C94A5A', glow: '#7CF2D4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinic_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatPitchRaw = 0.56 * S;
    const tableBayRaw = hasSideTable ? 0.46 * S : 0;
    const seatsSpanRaw = seatCount * seatPitchRaw;
    const totalSpanRaw = seatsSpanRaw + tableBayRaw;

    const L = strictLayout({
        S,
        seatCount,
        hasSideTable,
        hasArmrests,
        seatPitch: seatPitchRaw,
        seatW: 0.48 * S,
        seatD: 0.44 * S,
        seatH: 0.45 * S,
        backH: 0.40 * S,
        backW: 0.46 * S,
        backZ: -0.21 * S,
        beamY: 0.31 * S,
        beamH: 0.068 * S,
        beamD: 0.074 * S,
        beamLen: totalSpanRaw + 0.06 * S,
        totalSpan: totalSpanRaw,
        seatsStartX: -totalSpanRaw * 0.5 + seatPitchRaw * 0.5,
        tableX: totalSpanRaw * 0.5 - tableBayRaw * 0.5,
        tableW: 0.42 * S,
        tableD: 0.44 * S,
        tableY: 0.46 * S,
        legFootD: 0.56 * S,
        legFootH: 0.055 * S,
        armH: 0.63 * S,
        rGlide: 0.024 * S,
        rBolt: 0.009 * S,
        rTube: 0.017 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matCushion = makeMat('mat_chair_cushion', 'primary_surface', {
        color: pal.cushion, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matShell = makeMat('mat_chair_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matSteel = makeMat('mat_chair_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_chair_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPriority = makeMat('mat_chair_priority', 'cloth_accent', {
        color: pal.priority, roughness: 0.58, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_chair_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinic_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_steel) matByName.mat_chair_steel.color.set(p.steel);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_accent) matByName.mat_chair_accent.color.set(p.accent);
        if (matByName.mat_chair_priority) matByName.mat_chair_priority.color.set(p.priority);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.16);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // ---- 1. Main Structural Steel Beam & Under-Beam Courtesy LED ----
    const mainBeam = markNamedPart(makeMesh(
        'chair_main_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamLen, L.beamH, L.beamD, 0.012 * S, 2, smoothVal)),
        matSteel
    ));
    mainBeam.position.set(0, L.beamY, -0.02 * S);
    animGroup.add(mainBeam);

    const endCapGeo = makeRoundedBox(0.022 * S, L.beamH + 0.008 * S, L.beamD + 0.008 * S, 0.006 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`chair_beam_cap_${sgn < 0 ? 'r' : 'l'}`, endCapGeo, matRubber);
        cap.position.set(sgn * (L.beamLen * 0.5 + 0.004 * S), L.beamY, -0.02 * S);
        animGroup.add(cap);
    }
    endCapGeo.dispose();

    const ledHousing = makeMesh(
        'chair_led_housing',
        makeRoundedBox(L.beamLen * 0.82, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matRubber
    );
    ledHousing.position.set(0, L.beamY - L.beamH * 0.5 - 0.004 * S, 0.008 * S);
    const ledStrip = markNamedPart(makeMesh(
        'chair_led_courtesy_strip',
        makeRoundedBox(L.beamLen * 0.78, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    ));
    ledStrip.position.set(0, L.beamY - L.beamH * 0.5 - 0.010 * S, 0.012 * S);
    animGroup.add(ledHousing, ledStrip);

    // ---- 2. Flared T-Leg Pedestals & Grounded Rubber Leveling Glides ----
    const legPositions = L.seatCount >= 4
        ? [-L.beamLen * 0.41, 0, L.beamLen * 0.41]
        : [-L.beamLen * 0.39, L.beamLen * 0.39];

    const sledPts = [
        [-L.legFootD * 0.50, 0.024 * S],
        [-L.legFootD * 0.46, 0.056 * S],
        [-0.08 * S, 0.095 * S],
        [0.08 * S, 0.095 * S],
        [L.legFootD * 0.46, 0.056 * S],
        [L.legFootD * 0.50, 0.024 * S],
        [L.legFootD * 0.44, 0.018 * S],
        [0.08 * S, 0.044 * S],
        [-0.08 * S, 0.044 * S],
        [-L.legFootD * 0.44, 0.018 * S]
    ];
    const sledGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sledPts, 0.048 * S, 0.007 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rGlide, 0],
        [L.rGlide * 0.94, 0.016 * S],
        [L.rGlide * 0.55, 0.026 * S],
        [0, 0.026 * S]
    ], 10);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.beamY - 0.04 * S, 0.072 * S, 0.010 * S, 2, smoothVal, 0.84));
    const saddleGeo = makeRoundedBox(0.076 * S, 0.036 * S, L.beamD + 0.024 * S, 0.008 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.009 * S], [L.rBolt * 0.72, 0.013 * S], [0, 0.013 * S]
    ], 6);

    for (const [idx, lx] of legPositions.entries()) {
        const legTag = idx === 0 ? 'l' : (idx === legPositions.length - 1 ? 'r' : 'c');
        const sled = markNamedPart(makeMesh(`chair_leg_sled_${legTag}`, sledGeo, matSteel));
        sled.position.set(lx, 0, -0.02 * S);
        animGroup.add(sled);

        for (const sz of [-1, 1]) {
            const glide = makeMesh(`chair_leg_glide_${legTag}_${sz > 0 ? 'f' : 'b'}`, glideGeo, matRubber);
            glide.position.set(lx, 0, -0.02 * S + sz * (L.legFootD * 0.45));
            animGroup.add(glide);
        }

        const col = markNamedPart(makeMesh(`chair_leg_col_${legTag}`, colGeo, matSteel));
        col.position.set(lx, 0.055 * S + (L.beamY - 0.04 * S) * 0.5, -0.02 * S);
        const saddle = makeMesh(`chair_leg_saddle_${legTag}`, saddleGeo, matRubber);
        saddle.position.set(lx, L.beamY - 0.004 * S, -0.02 * S);
        animGroup.add(col, saddle);

        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`chair_leg_bolt_${legTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            bolt.position.set(lx, L.beamY - 0.004 * S, -0.02 * S + sz * (L.beamD * 0.5 + 0.012 * S));
            animGroup.add(bolt);
        }
    }
    sledGeo.dispose();
    glideGeo.dispose();
    colGeo.dispose();
    saddleGeo.dispose();

    // ---- 3. Contoured Ergonomic Seats, Backrests & Rear Lumbar Spines ----
    const seatShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, 0.044 * S, L.seatD, 0.016 * S, 2, 2.35));
    const seatCushGeo = makeRoundedBox(L.seatW - 0.040 * S, 0.048 * S, L.seatD - 0.044 * S, 0.022 * S, 2, 2.2);
    const backShellGeo = makeCurvedPatch(L.backW, L.backH, 0.032 * S, -0.22, -0.08, { segX: 10, segY: 8, oval: 0.14 });
    const backCushGeo = makeCurvedPatch(L.backW - 0.048 * S, L.backH - 0.056 * S, 0.034 * S, -0.22, -0.08, { segX: 10, segY: 8, oval: 0.16 });
    const bracketGeo = makeRoundedBox(0.16 * S, 0.052 * S, 0.24 * S, 0.010 * S, 2, 2.5);
    const topGripGeo = makeRoundedBox(L.backW * 0.44, 0.028 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const spineCapGeo = makeRoundedBox(0.084 * S, 0.054 * S, 0.028 * S, 0.008 * S, 2, 2.5);

    const priorityDecalMat = makeCanvasDecal('decal_priority_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.priority;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        const cx = w * 0.24, cy = h * 0.5;
        ctx.fillRect(cx - 10, cy - 28, 20, 56);
        ctx.fillRect(cx - 28, cy - 10, 56, 20);

        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRIORITY', w * 0.40, h * 0.52, w * 0.50);
    }, { width: 256, height: 112, roughness: 0.36, metalness: 0.04 });

    for (let i = 0; i < L.seatCount; i++) {
        const sx = L.seatsStartX + i * L.seatPitch;
        const idx = i + 1;
        const isPriority = i === 0;

        const bracket = makeMesh(`chair_seat_bracket_${idx}`, bracketGeo, matSteel);
        bracket.position.set(sx, L.beamY + L.beamH * 0.5 + 0.014 * S, -0.02 * S);
        animGroup.add(bracket);

        const spinePts = [
            [sx, L.beamY + 0.01 * S, -0.04 * S],
            [sx, L.beamY + 0.04 * S, -0.18 * S],
            [sx, L.seatH + 0.04 * S, L.backZ - 0.055 * S],
            [sx, L.seatH + L.backH * 0.56, L.backZ - 0.072 * S]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.028 * S, 0.026 * S, 0.023 * S, 0.020 * S], 12, 8, {
            profile: 'rect', aspect: 0.62, normalHint: [0, 0, 1]
        });
        const spine = markNamedPart(makeMesh(`chair_rear_spine_${idx}`, spineGeo, matSteel));
        const spineCap = makeMesh(`chair_spine_cap_${idx}`, spineCapGeo, matRubber);
        spineCap.position.set(sx, L.seatH + L.backH * 0.56, L.backZ - 0.062 * S);
        animGroup.add(spine, spineCap);
        spineGeo.dispose();

        for (const bx of [-0.022 * S, 0.022 * S]) {
            const rBoltMesh = makeMesh(`chair_spine_bolt_${idx}_${bx < 0 ? 'r' : 'l'}`, boltGeo, matSteel);
            rBoltMesh.rotation.x = -Math.PI * 0.5;
            rBoltMesh.position.set(sx + bx, L.seatH + L.backH * 0.56, L.backZ - 0.074 * S);
            animGroup.add(rBoltMesh);
        }

        const seatShell = markNamedPart(makeMesh(`chair_seat_shell_${idx}`, seatShellGeo, matShell));
        seatShell.position.set(sx, L.seatH - 0.048 * S, 0.01 * S);
        seatShell.rotation.x = -0.045;

        const seatCush = markNamedPart(makeMesh(`chair_seat_cushion_${idx}`, seatCushGeo, isPriority ? matPriority : matCushion));
        seatCush.position.set(sx, L.seatH - 0.020 * S, 0.018 * S);
        seatCush.rotation.x = -0.045;

        const backY = L.seatH + L.backH * 0.56;
        const backShell = markNamedPart(makeMesh(`chair_back_shell_${idx}`, backShellGeo, matShell));
        backShell.position.set(sx, backY, L.backZ - 0.012 * S);
        backShell.rotation.x = -0.14;

        const backCush = markNamedPart(makeMesh(`chair_back_cushion_${idx}`, backCushGeo, isPriority ? matPriority : matCushion));
        backCush.position.set(sx, backY + 0.004 * S, L.backZ + 0.012 * S);
        backCush.rotation.x = -0.14;

        const topGrip = makeMesh(`chair_back_grip_${idx}`, topGripGeo, matAccent);
        topGrip.position.set(sx, backY + L.backH * 0.48, L.backZ - 0.040 * S);
        topGrip.rotation.x = -0.14;

        animGroup.add(seatShell, seatCush, backShell, backCush, topGrip);

        if (isPriority) {
            mountSurfaceDecal('decal_priority_seat', backCush, priorityDecalMat, [0.16 * S, 0.070 * S], {
                face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.085 * S], conformToSurface: 'auto'
            });
        }

        addSocket(`seat_point_${idx}`, animGroup, [sx, L.seatH, 0.02 * S], [0, 0, 0], {
            accepts: ['character_rider']
        });
    }

    const primarySeatIdx = Math.floor(L.seatCount * 0.5);
    addSocket('seat_point', animGroup, [L.seatsStartX + primarySeatIdx * L.seatPitch, L.seatH, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider']
    });

    seatShellGeo.dispose();
    seatCushGeo.dispose();
    backShellGeo.dispose();
    backCushGeo.dispose();
    bracketGeo.dispose();
    topGripGeo.dispose();
    spineCapGeo.dispose();
    boltGeo.dispose();

    // ---- 4. Sculpted Curved Loop Armrests (Optional Structure Knob) ----
    if (L.hasArmrests) {
        const armXs = [
            L.seatsStartX - L.seatPitch * 0.50,
            L.seatsStartX + (L.seatCount - 0.5) * L.seatPitch
        ];
        if (L.seatCount >= 3) {
            armXs.push(L.seatsStartX + Math.floor(L.seatCount * 0.5 - 0.5) * L.seatPitch + L.seatPitch * 0.5);
        }

        const armLoopPts = [
            [0, L.beamY + 0.01 * S, -0.02 * S],
            [0, L.seatH - 0.01 * S, -0.15 * S],
            [0, L.armH - 0.02 * S, -0.15 * S],
            [0, L.armH, 0.14 * S],
            [0, L.seatH + 0.02 * S, 0.18 * S],
            [0, L.beamY + 0.01 * S, 0.02 * S]
        ];
        const armTubeGeo = makeTaperedTube(armLoopPts, L.rTube, 18, 8, {
            profile: 'd_trim', aspect: 0.72, normalHint: [1, 0, 0]
        });
        const armPadGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.28 * S, 0.009 * S, 2, 2.3);
        const armClampGeo = makeRoundedBox(0.048 * S, 0.042 * S, L.beamD + 0.018 * S, 0.008 * S, 2, 2.5);

        for (const [ai, ax] of armXs.entries()) {
            const armTube = markNamedPart(makeMesh(`chair_armrest_loop_${ai + 1}`, armTubeGeo, matSteel));
            armTube.position.set(ax, 0, 0);
            const armPad = makeMesh(`chair_armrest_pad_${ai + 1}`, armPadGeo, matRubber);
            armPad.position.set(ax, L.armH + 0.008 * S, -0.005 * S);
            const armClamp = makeMesh(`chair_armrest_clamp_${ai + 1}`, armClampGeo, matRubber);
            armClamp.position.set(ax, L.beamY, -0.02 * S);
            animGroup.add(armTube, armPad, armClamp);
        }
        armTubeGeo.dispose();
        armPadGeo.dispose();
        armClampGeo.dispose();
    }

    // ---- 5. Integrated Clinical Side Table + Sanitizer & Brochure Props ----
    if (L.hasSideTable) {
        const tx = L.tableX;
        const tableStem = makeMesh(
            'chair_side_table_stem',
            makeRoundedBox(0.08 * S, L.tableY - L.beamY + 0.01 * S, 0.08 * S, 0.010 * S, 2, 2.5),
            matSteel
        );
        tableStem.position.set(tx, L.beamY + (L.tableY - L.beamY) * 0.5, -0.02 * S);

        const tableTop = markNamedPart(makeMesh(
            'chair_side_table_top',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, 0.036 * S, L.tableD, 0.024 * S, 0.010 * S, 0.008 * S, { upAxis: '+y' })),
            matShell
        ));
        tableTop.position.set(tx, L.tableY, 0.01 * S);
        animGroup.add(tableStem, tableTop);

        const surfaceY = L.tableY + 0.008 * S;

        // Clinical hand sanitizer pump bottle
        const rBottle = 0.036 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0],
            [rBottle * 0.92, 0],
            [rBottle, 0.02 * S],
            [rBottle, 0.115 * S],
            [rBottle * 0.56, 0.140 * S],
            [rBottle * 0.36, 0.145 * S],
            [0, 0.145 * S]
        ], 12);
        const pumpCollarGeo = makeLatheProfile([
            [0, 0], [rBottle * 0.42, 0], [rBottle * 0.42, 0.024 * S], [rBottle * 0.16, 0.026 * S], [rBottle * 0.16, 0.048 * S], [0, 0.048 * S]
        ], 10);
        const bx = tx + 0.10 * S, bz = -0.10 * S;
        const bottle = markNamedPart(makeMesh('table_sanitizer_bottle', bottleGeo, matGlass));
        bottle.position.set(bx, surfaceY, bz);
        const gelCore = makeMesh('table_sanitizer_gel', makeLatheProfile([
            [0, 0.008 * S], [rBottle * 0.84, 0.008 * S], [rBottle * 0.84, 0.095 * S], [0, 0.095 * S]
        ], 10), matCushion);
        gelCore.position.set(bx, surfaceY, bz);
        const pumpCollar = makeMesh('table_sanitizer_pump', pumpCollarGeo, matShell);
        pumpCollar.position.set(bx, surfaceY + 0.140 * S, bz);
        const pumpSpout = makeMesh('table_sanitizer_spout', makeRoundedBox(0.014 * S, 0.012 * S, 0.046 * S, 0.004 * S, 1, 2.4), matShell);
        pumpSpout.position.set(bx, surfaceY + 0.184 * S, bz + 0.020 * S);
        animGroup.add(bottle, gelCore, pumpCollar, pumpSpout);
        bottleGeo.dispose();
        pumpCollarGeo.dispose();

        // Micro-tilted clinic guide brochures
        const guideDecalMat = makeCanvasDecal('decal_clinic_guide', (ctx, w, h) => {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = pal.cushion;
            ctx.fillRect(0, 0, w, h * 0.34);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 28px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('CLINIC GUIDE', w * 0.5, h * 0.18, w * 0.86);
            ctx.fillStyle = pal.priority;
            ctx.fillRect(w * 0.44, h * 0.46, w * 0.12, h * 0.24);
            ctx.fillRect(w * 0.36, h * 0.54, w * 0.28, h * 0.08);
            ctx.fillStyle = '#64748B';
            ctx.fillRect(w * 0.18, h * 0.78, w * 0.64, 10);
            ctx.fillRect(w * 0.24, h * 0.86, w * 0.52, 8);
        }, { width: 256, height: 320, roughness: 0.48, metalness: 0.02, transparent: false });

        const pamphA = makeMesh('table_brochure_bottom', makeRoundedBox(0.14 * S, 0.008 * S, 0.19 * S, 0.003 * S, 1, 2.5), matAccent);
        pamphA.position.set(tx - 0.08 * S, surfaceY + 0.004 * S, -0.05 * S);
        pamphA.rotation.y = (rand() - 0.5) * 0.14 + 0.12;

        const pamphB = markNamedPart(makeMesh('table_brochure_top', makeRoundedBox(0.14 * S, 0.008 * S, 0.19 * S, 0.003 * S, 1, 2.5), matShell));
        pamphB.position.set(tx - 0.072 * S, surfaceY + 0.013 * S, -0.042 * S);
        pamphB.rotation.y = (rand() - 0.5) * 0.14 - 0.08;
        animGroup.add(pamphA, pamphB);

        mountSurfaceDecal('decal_brochure_cover', pamphB, guideDecalMat, [0.132 * S, 0.182 * S], {
            face: '+y', surfaceOffset: 0.0035, conformToSurface: false
        });

        addSocket('tabletop_center', animGroup, [tx, surfaceY, 0.09 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    // ---- 6. Analytical Colliders ----
    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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