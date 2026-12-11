// Asset: wheeled_stretcher_bed | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated medical transport stretcher with hinged backrest, gas spring, folding rails, and sliding supply tray.

export const meta = {
    id: 'wheeled_stretcher_bed',
    name: 'Wheeled Stretcher Bed',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['patient_transport', 'articulating_backrest', 'folding_side_rails', 'openable_drawer', 'surface_placement'],
    sceneTags: ['hospital', 'clinic', 'stretcher', 'gurney', 'bed', 'medical', 'wheeled', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_blue', options: ['clinical_blue', 'emergency_red', 'mint_ward'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.00, min: 1.75, max: 2.20, step: 0.15 },
        hasIvPoleAndMonitor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Ward Stretcher',
            values: { colorway: 'clinical_blue', accentColor: '', bedLength: 2.00, hasIvPoleAndMonitor: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Transfer Gurney',
            values: { colorway: 'mint_ward', accentColor: '', bedLength: 1.75, hasIvPoleAndMonitor: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Trauma ICU Stretcher',
            values: { colorway: 'emergency_red', accentColor: '', bedLength: 2.20, hasIvPoleAndMonitor: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Shift Telemetry',
            values: { colorway: 'clinical_blue', accentColor: '#00E5FF', bedLength: 2.00, hasIvPoleAndMonitor: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Patient Transfer Open',
            values: { colorway: 'emergency_red', accentColor: '#FF9E2C', bedLength: 1.90, hasIvPoleAndMonitor: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['clinic_iv_drip_stand', 'hospital_vitals_monitor', 'medical_crash_cart', 'clinic_examination_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_blue', 'emergency_red', 'mint_ward'], 'clinical_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.75, 2.20, 2.00);
    const hasIvPoleAndMonitor = options.hasIvPoleAndMonitor !== undefined ? Boolean(options.hasIvPoleAndMonitor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasIvPoleAndMonitor, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        clinical_blue: { shell: '#EEF3F7', mattress: '#2F6FD6', accent: '#D9383A', frame: '#343B45', steel: '#C2CDD8', glow: '#00E5FF', ecg: '#2EE6A6' },
        emergency_red: { shell: '#F4F1EC', mattress: '#C93B4B', accent: '#E8922A', frame: '#2C313A', steel: '#C4CFD9', glow: '#FF9E2C', ecg: '#FF6B6B' },
        mint_ward: { shell: '#F0F6F3', mattress: '#3B8C5A', accent: '#2F6FD6', frame: '#364148', steel: '#C0CCD4', glow: '#38F2B0', ecg: '#42F5B3' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedL = bedLength * S;
    const bedW = 0.78 * S;
    const rWheel = 0.075 * S;
    const wWheel = 0.044 * S;
    const baseY = rWheel * 2 + 0.055 * S;
    const baseH = 0.092 * S;
    const deckY = 0.74 * S;
    const frameH = 0.072 * S;
    const mattressH = 0.096 * S;
    const backHingeZ = -bedL * 0.08;
    const backLen = bedL * 0.39;
    const seatLen = bedL * 0.51;

    const L = strictLayout({
        S, bedL, bedW, rWheel, wWheel,
        baseW: 0.62 * S, baseL: bedL * 0.72, baseY, baseH,
        casterX: 0.25 * S, casterZ: bedL * 0.30,
        colOffsetZ: bedL * 0.21, deckY, frameH, mattressH,
        backHingeZ, backLen, seatLen,
        railLen: bedL * 0.54, railH: 0.26 * S, railOffsetX: bedW * 0.5 + 0.022 * S,
        trayW: 0.44 * S, trayH: 0.095 * S, trayD: 0.42 * S, trayStroke: 0.28 * S,
        rBumper: 0.042 * S, rTank: 0.068 * S, rPole: 0.014 * S,
        hasIvPoleAndMonitor
    });

    const matShell = makeMat('mat_bed_shell', 'primary_surface', {
        color: pal.shell, roughness: roleProfile.roughnessLadder.primary || 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matMattress = makeMat('mat_bed_mattress', 'secondary_trim', {
        color: pal.mattress, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matPillow = makeMat('mat_bed_pillow', 'cloth_accent', {
        color: '#F5F7FA', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_bed_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_bed_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_bed_rubber', 'secondary_trim', {
        color: '#282C33', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_bed_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.48, metalness: 0.04
    });
    const matTank = makeMat('mat_o2_tank', 'metal_hardware', {
        color: '#2E8B63', roughness: 0.32, metalness: 0.48, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_o2_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvGlass = makeMat('mat_iv_glass', 'glass_clear', {
        color: '#C8EEFF', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matSaline = makeMat('mat_iv_saline', 'primary_surface', {
        color: '#7DD3FC', roughness: 0.18, metalness: 0.05
    });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matVitalsScreen = makeCanvasDecal('mat_vitals_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.14)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 20); ctx.lineTo(gx, h - 20); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx.beginPath(); ctx.moveTo(20, gy); ctx.lineTo(w - 20, gy); ctx.stroke();
        }
        ctx.fillStyle = '#142638';
        ctx.fillRect(16, 16, w - 32, 46);
        ctx.fillStyle = '#E2F4FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('WARD-04 · PATIENT VITALS', 28, 48, w - 56);
        ctx.strokeStyle = pal.ecg;
        ctx.lineWidth = 7;
        ctx.beginPath();
        const pts = [[24, 150], [90, 150], [110, 134], [128, 150], [148, 150], [164, 178], [182, 76], [202, 198], [220, 150], [270, 150], [292, 128], [318, 150], [385, 150], [404, 174], [422, 82], [442, 192], [460, 150], [488, 150]];
        pts.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
        ctx.stroke();
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let x = 24; x <= w - 24; x += 8) {
            const y = 270 - Math.sin((x - 24) * 0.055) * 26 - Math.sin((x - 24) * 0.11) * 10;
            if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = pal.ecg;
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('HR 72', 28, 388, 210);
        ctx.fillStyle = '#38BDF8';
        ctx.fillText('SpO2 98%', 256, 388, 232);
        ctx.fillStyle = '#FBBF24';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('NIBP 120/80 mmHg', 28, 456, 320);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('36.7 C', 380, 456, 110);
    }, {
        size: 512, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matChartDecal = makeCanvasDecal('mat_ward_chart', (ctx, w, h) => {
        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.mattress;
        ctx.fillRect(0, 0, w, 58);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('STRETCHER UNIT 04', 16, 38, w - 32);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('MAX LOAD: 250 KG', 18, 96, w - 36);
        ctx.fillText('BRAKE LOCK: REAR', 18, 128, w - 36);
        ctx.fillStyle = '#64748B';
        for (let r = 0; r < 3; r++) {
            ctx.fillRect(18, 152 + r * 24, w - 36 - r * 28, 10);
        }
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w - 58, 186, 40, 12);
        ctx.fillRect(w - 44, 172, 12, 40);
    }, { size: 256, transparent: false, roughness: 0.55, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_shell) matByName.mat_bed_shell.color.set(p.shell);
        if (matByName.mat_bed_mattress) matByName.mat_bed_mattress.color.set(p.mattress);
        if (matByName.mat_bed_accent) matByName.mat_bed_accent.color.set(p.accent);
        if (matByName.mat_bed_frame) matByName.mat_bed_frame.color.set(p.frame);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_glow, g, 1.45);
        }
    });

    // ---- 1. Undercarriage Base, 4 Heavy-Duty Swivel Casters & Brake Bar ----
    const baseGroup = makeGroup('stretcher_base_group');
    animGroup.add(baseGroup);

    const baseShroud = markNamedPart(makeMesh(
        'stretcher_base_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseL, 0.028 * S, 2, 2.45)),
        matShell
    ));
    baseShroud.position.set(0, L.baseY, 0);
    baseGroup.add(baseShroud);

    const baseSkirt = makeMesh(
        'stretcher_base_skirt',
        makeRoundedBox(L.baseW * 0.94, 0.028 * S, L.baseL * 0.94, 0.010 * S, 1, 2.5),
        matFrame
    );
    baseSkirt.position.set(0, L.baseY - L.baseH * 0.5 - 0.004 * S, 0);
    baseGroup.add(baseSkirt);

    const baseWell = makeMesh(
        'stretcher_base_storage_well',
        makeRecessedPanel(L.baseW * 0.80, 0.044 * S, L.baseL * 0.54, 0.024 * S, 0.030 * S, 0.006 * S, { upAxis: '+y' }),
        matFrame
    );
    baseWell.position.set(0, L.baseY + L.baseH * 0.5 + 0.014 * S, 0);
    baseGroup.add(baseWell);

    const stripGeo = makeRoundedBox(L.baseW * 0.52, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.5);
    const ledFront = makeMesh('stretcher_base_led_front', stripGeo, matGlow, false);
    ledFront.position.set(0, L.baseY, L.baseL * 0.5 + 0.003 * S);
    const ledRear = makeMesh('stretcher_base_led_rear', stripGeo, matGlow, false);
    ledRear.position.set(0, L.baseY, -L.baseL * 0.5 - 0.003 * S);
    baseGroup.add(ledFront, ledRear);
    stripGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -L.wWheel * 0.5],
        [L.rWheel * 0.72, -L.wWheel * 0.5],
        [L.rWheel, -L.wWheel * 0.34],
        [L.rWheel, L.wWheel * 0.34],
        [L.rWheel * 0.72, L.wWheel * 0.5],
        [0, L.wWheel * 0.5]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -L.wWheel * 0.56],
        [L.rWheel * 0.48, -L.wWheel * 0.56],
        [L.rWheel * 0.52, -L.wWheel * 0.44],
        [L.rWheel * 0.52, L.wWheel * 0.44],
        [L.rWheel * 0.48, L.wWheel * 0.56],
        [0, L.wWheel * 0.56]
    ], 12);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.casterX;
            const cz = sz * L.casterZ;

            const tire = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber));
            tire.rotation.z = Math.PI * 0.5;
            tire.position.set(cx, L.rWheel, cz);

            const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rWheel, cz);

            const forkCrown = makeMesh(
                `caster_crown_${tag}`,
                makeRoundedBox(L.wWheel + 0.026 * S, 0.026 * S, 0.078 * S, 0.008 * S, 1, 2.5),
                matSteel
            );
            forkCrown.position.set(cx, L.rWheel * 2 + 0.012 * S, cz);

            for (const fs of [-1, 1]) {
                const cheek = makeMesh(
                    `caster_cheek_${tag}_${fs > 0 ? 'a' : 'b'}`,
                    makeRoundedBox(0.012 * S, L.rWheel + 0.024 * S, 0.038 * S, 0.004 * S, 1, 2.5),
                    matSteel
                );
                cheek.position.set(cx + fs * (L.wWheel * 0.5 + 0.008 * S), L.rWheel * 1.48, cz);
                baseGroup.add(cheek);
            }

            const stem = makeMesh(`caster_stem_${tag}`, stemGeo, matFrame);
            stem.position.set(cx, L.rWheel * 2 + 0.015 * S, cz);
            baseGroup.add(tire, hub, forkCrown, stem);

            if (sz < 0) {
                const brakePedal = makeMesh(
                    `caster_brake_${tag}`,
                    makeRoundedBox(0.048 * S, 0.018 * S, 0.068 * S, 0.006 * S, 1, 2.5),
                    matAccent
                );
                brakePedal.position.set(cx, L.rWheel * 1.65, cz - 0.075 * S);
                brakePedal.rotation.x = 0.28;
                baseGroup.add(brakePedal);
            }
        }
    }
    wheelGeo.dispose(); hubGeo.dispose(); stemGeo.dispose();

    makeStrutBetween(
        'stretcher_brake_crossbar',
        [-L.casterX, L.rWheel * 1.85, -L.casterZ - 0.04 * S],
        [L.casterX, L.rWheel * 1.85, -L.casterZ - 0.04 * S],
        0.014 * S,
        matFrame,
        { parent: baseGroup, embed: 0.015 * S }
    );

    // ---- 2. Lower Oxygen Cylinder (Asymmetric Medical Focal Detail) ----
    const tankLen = L.baseL * 0.44;
    const tankGeo = makeLatheProfile([
        [0, 0],
        [L.rTank * 0.92, 0.006 * S],
        [L.rTank, 0.03 * S],
        [L.rTank, tankLen * 0.78],
        [L.rTank * 0.72, tankLen * 0.92],
        [L.rTank * 0.30, tankLen],
        [0, tankLen]
    ], 14);
    const o2Tank = markNamedPart(makeMesh('stretcher_o2_cylinder', tankGeo, matTank));
    o2Tank.rotation.x = Math.PI * 0.5;
    o2Tank.position.set(-L.baseW * 0.16, L.baseY + L.baseH * 0.5 + L.rTank * 0.78, -tankLen * 0.5);
    const o2Valve = makeMesh(
        'stretcher_o2_valve',
        makeRoundedBox(0.046 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.5),
        matBrass
    );
    o2Valve.position.set(-L.baseW * 0.16, L.baseY + L.baseH * 0.5 + L.rTank * 0.88, tankLen * 0.5 + 0.02 * S);
    baseGroup.add(o2Tank, o2Valve);
    tankGeo.dispose();

    // ---- 3. Dual Telescoping Hydraulic Lift Columns & Structural X-Braces ----
    const colH = L.deckY - L.baseY;
    const outerColGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, colH * 0.58], [0.056 * S, colH * 0.62], [0, colH * 0.62]
    ], 14);
    const innerRodGeo = makeLatheProfile([
        [0, colH * 0.52], [0.042 * S, colH * 0.52], [0.042 * S, colH + 0.02 * S], [0, colH + 0.02 * S]
    ], 12);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const cz = sz * L.colOffsetZ;
        const colOuter = markNamedPart(makeMesh(`hydraulic_col_outer_${tag}`, outerColGeo, matFrame));
        colOuter.position.set(0, L.baseY, cz);
        const colInner = makeMesh(`hydraulic_col_rod_${tag}`, innerRodGeo, matSteel);
        colInner.position.set(0, L.baseY, cz);
        const collar = makeMesh(
            `hydraulic_col_collar_${tag}`,
            makeRoundedBox(0.15 * S, 0.028 * S, 0.15 * S, 0.010 * S, 1, 2.5),
            matAccent
        );
        collar.position.set(0, L.baseY + colH * 0.60, cz);
        animGroup.add(colOuter, colInner, collar);
    }
    outerColGeo.dispose(); innerRodGeo.dispose();

    makeStrutBetween('hydraulic_brace_a', [0.055 * S, L.baseY + 0.06 * S, -L.colOffsetZ], [0.055 * S, L.deckY - 0.06 * S, L.colOffsetZ], 0.014 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('hydraulic_brace_b', [-0.055 * S, L.baseY + 0.06 * S, L.colOffsetZ], [-0.055 * S, L.deckY - 0.06 * S, -L.colOffsetZ], 0.014 * S, matFrame, { parent: animGroup, embed: 0.02 * S });

    // ---- 4. Upper Litter Deck, Corner Roller Bumpers, Footboard & Push Handles ----
    const deckGroup = makeGroup('stretcher_deck_group');
    animGroup.add(deckGroup);

    const litterFrame = markNamedPart(makeMesh(
        'stretcher_litter_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.frameH, L.bedL, 0.022 * S, 2, 2.45)),
        matShell
    ));
    litterFrame.position.set(0, L.deckY - L.frameH * 0.5, 0);
    deckGroup.add(litterFrame);

    const litterUnderRail = makeMesh(
        'stretcher_litter_subframe',
        makeRoundedBox(L.bedW * 0.84, 0.036 * S, L.bedL * 0.86, 0.010 * S, 1, 2.5),
        matFrame
    );
    litterUnderRail.position.set(0, L.deckY - L.frameH - 0.012 * S, 0);
    deckGroup.add(litterUnderRail);

    const bumperGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rBumper, -0.018 * S], [L.rBumper * 1.06, 0], [L.rBumper, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bump = makeMesh(`stretcher_bumper_${tag}`, bumperGeo, matRubber);
            bump.position.set(sx * (L.bedW * 0.5 + 0.010 * S), L.deckY - L.frameH * 0.5, sz * (L.bedL * 0.5 + 0.010 * S));
            deckGroup.add(bump);
        }
    }
    bumperGeo.dispose();

    // Footboard (+Z end) with recessed chart pocket & Ward ID Decal
    const footboard = markNamedPart(makeMesh(
        'stretcher_footboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.88, 0.26 * S, 0.044 * S, 0.016 * S, 2, 2.45)),
        matShell
    ));
    footboard.position.set(0, L.deckY + 0.11 * S, L.bedL * 0.5 - 0.028 * S);
    deckGroup.add(footboard);

    const chartPlaque = makeMesh(
        'stretcher_chart_plaque',
        makeRoundedBox(0.28 * S, 0.18 * S, 0.012 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    mountOnBounds(chartPlaque, footboard, '+z', 0.002 * S, [0, 0.01 * S, 0], deckGroup);
    mountSurfaceDecal('decal_ward_chart', chartPlaque, matChartDecal, [0.25 * S, 0.155 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Head-End (-Z) Recessed Service Panel & Ergonomic Push Handles (Back-3/4 Polish)
    const rearPanel = makeMesh(
        'stretcher_head_service_panel',
        makeRecessedPanel(L.bedW * 0.64, 0.12 * S, 0.036 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matFrame
    );
    rearPanel.position.set(0, L.deckY - 0.035 * S, -L.bedL * 0.5 + 0.012 * S);
    deckGroup.add(rearPanel);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * (L.bedW * 0.34);
        const handleCurve = [
            [hx, L.deckY - 0.02 * S, -L.bedL * 0.5 + 0.02 * S],
            [hx, L.deckY + 0.08 * S, -L.bedL * 0.5 - 0.07 * S],
            [hx, L.deckY + 0.24 * S, -L.bedL * 0.5 - 0.08 * S],
            [hx * 0.62, L.deckY + 0.26 * S, -L.bedL * 0.5 - 0.08 * S]
        ];
        const handleTube = makeMesh(
            `stretcher_push_handle_${tag}`,
            makeTaperedTube(handleCurve, 0.016 * S, 12, 8),
            matSteel
        );
        const grip = makeMesh(
            `stretcher_push_grip_${tag}`,
            makeRoundedBox(0.11 * S, 0.036 * S, 0.036 * S, 0.014 * S, 2, 2.4),
            matRubber
        );
        grip.position.set(hx * 0.78, L.deckY + 0.255 * S, -L.bedL * 0.5 - 0.08 * S);
        deckGroup.add(handleTube, grip);
    }

    // ---- 5. Sliding Under-Deck Supply Tray (prismatic_slide Joint) ----
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.deckY - L.frameH - 0.068 * S, L.bedL * 0.32], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] },
        defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh(
        'stretcher_supply_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matShell
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayHandle = makeMesh(
        'stretcher_tray_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matSteel
    );
    trayHandle.position.set(0, 0.006 * S, 0.016 * S);
    const medPouch = makeMesh(
        'stretcher_tray_medkit',
        makeRoundedBox(0.20 * S, 0.048 * S, 0.16 * S, 0.012 * S, 2, 2.4),
        matAccent
    );
    medPouch.position.set(-0.04 * S, -0.005 * S, -L.trayD * 0.48);
    medPouch.rotation.y = 0.08;
    trayOff.add(trayBox, trayHandle, medPouch);

    // ---- 6. Fixed Lower Mattress & Articulated Hinged Backrest ----
    const seatMattress = markNamedPart(makeMesh(
        'stretcher_mattress_seat',
        makeRoundedBox(L.bedW * 0.90, L.mattressH, L.seatLen, 0.036 * S, 3, 2.2),
        matMattress
    ));
    seatMattress.position.set(0, L.deckY + L.mattressH * 0.5 - 0.006 * S, L.backHingeZ + L.seatLen * 0.5 + 0.012 * S);
    deckGroup.add(seatMattress);

    // Patient Safety Restraint Straps & Buckles (stepped proud of mattress surface)
    for (const [idx, sz] of [L.backHingeZ + L.seatLen * 0.30, L.backHingeZ + L.seatLen * 0.68].entries()) {
        const strap = makeMesh(
            `stretcher_restraint_strap_${idx + 1}`,
            makeRoundedBox(L.bedW * 0.93, L.mattressH + 0.016 * S, 0.052 * S, 0.008 * S, 1, 2.5),
            matFrame
        );
        strap.position.set(0, L.deckY + L.mattressH * 0.5 - 0.004 * S, sz);
        const buckle = makeMesh(
            `stretcher_restraint_buckle_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.064 * S, 0.006 * S, 1, 2.5)),
            matAccent
        );
        buckle.position.set(0.04 * S, L.deckY + L.mattressH + 0.012 * S, sz);
        deckGroup.add(strap, buckle);
    }

    // Hinged Backrest Pivot (positive X pitch lifts -Z head section cleanly upward)
    const backrestAngle = openAmount * (52 * Math.PI / 180);
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.deckY, L.backHingeZ], {
        role: 'backrest_recline',
        kind: 'rigid_pivot',
        axes: ['x'],
        limitsDeg: { x: [0, 55] },
        defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [backrestAngle, 0, 0] });

    const backPan = makeMesh(
        'stretcher_backrest_pan',
        makeRoundedBox(L.bedW * 0.86, 0.028 * S, L.backLen, 0.010 * S, 1, 2.5),
        matFrame
    );
    backPan.position.set(0, 0.010 * S, -L.backLen * 0.5);
    const backMattress = markNamedPart(makeMesh(
        'stretcher_mattress_backrest',
        makeRoundedBox(L.bedW * 0.90, L.mattressH, L.backLen, 0.036 * S, 3, 2.2),
        matMattress
    ));
    backMattress.position.set(0, L.mattressH * 0.5 + 0.008 * S, -L.backLen * 0.5);

    const pillow = markNamedPart(makeMesh(
        'stretcher_pillow',
        makeRoundedBox(L.bedW * 0.62, 0.092 * S, 0.30 * S, 0.042 * S, 3, 2.15),
        matPillow
    ));
    pillow.position.set(0, L.mattressH + 0.046 * S, -L.backLen * 0.72);
    pillow.rotation.set(0.04, 0.03, -0.02);
    backrestOff.add(backPan, backMattress, pillow);

    // Coupled Hydraulic Gas-Spring Assist Supporting the Backrest
    buildTelescopingPiston(
        'backrest_gas_spring',
        animGroup,
        [0, L.deckY - 0.04 * S, L.backHingeZ - L.backLen * 0.72],
        backrestOff,
        [0, 0.005 * S, -L.backLen * 0.52],
        [0.016 * S, 0.010 * S],
        { cylinder: matFrame, rod: matSteel },
        { maxStrokeRatio: 2.2 }
    );

    // ---- 7. Articulated Folding Side Guard Rails (rail_l_pivot / rail_r_pivot) ----
    const railFoldRad = openAmount * (95 * Math.PI / 180);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Only lower the transfer side (-X right) on partial open, both on full open
        const sideFold = sgn < 0 ? railFoldRad : Math.max(0, (openAmount - 0.5) * 2) * (95 * Math.PI / 180);
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup, [sgn * L.railOffsetX, L.deckY - 0.012 * S, -L.bedL * 0.02], {
            role: 'side_guard_rail',
            kind: 'rigid_pivot',
            axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-110, 0] } : { z: [0, 110] },
            defaultOpenRatio: openAmount
        }));
        const railOff = makeOffsetGroup(railPivot, `rail_${tag}_offset`, { rot: [0, 0, -sgn * sideFold] });

        const topBar = markNamedPart(makeMesh(
            `side_rail_top_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.034 * S, L.railLen, 0.014 * S, 2, 2.5)),
            matSteel
        ));
        topBar.position.set(0, L.railH, 0);

        const botBar = makeMesh(
            `side_rail_bot_${tag}`,
            makeRoundedBox(0.024 * S, 0.024 * S, L.railLen * 0.92, 0.008 * S, 1, 2.5),
            matFrame
        );
        botBar.position.set(0, 0.022 * S, 0);
        railOff.add(topBar, botBar);

        for (const [bIdx, bz] of [-L.railLen * 0.42, 0, L.railLen * 0.42].entries()) {
            makeStrutBetween(
                `side_rail_post_${tag}_${bIdx + 1}`,
                [0, 0.022 * S, bz],
                [0, L.railH, bz],
                0.011 * S,
                matSteel,
                { parent: railOff, embed: 0.012 * S }
            );
        }

        const latch = makeMesh(
            `side_rail_latch_${tag}`,
            makeRoundedBox(0.034 * S, 0.042 * S, 0.072 * S, 0.008 * S, 1, 2.5),
            matAccent
        );
        latch.position.set(sgn * 0.008 * S, L.railH * 0.52, L.railLen * 0.34);
        railOff.add(latch);
    }

    // ---- 8. Optional Structure Knob: Telescoping IV Drip Pole & Vitals Monitor ----
    if (L.hasIvPoleAndMonitor) {
        const ivGroup = makeGroup('stretcher_iv_monitor_group');
        animGroup.add(ivGroup);

        // Head-Left (+X, -Z) IV Drip Pole + Translucent Saline Bag
        const ivX = L.bedW * 0.46;
        const ivZ = -L.bedL * 0.44;
        const poleH = 1.06 * S;
        const poleGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.6, 0], [L.rPole * 1.6, 0.06 * S],
            [L.rPole, 0.07 * S], [L.rPole, poleH * 0.55],
            [L.rPole * 1.35, poleH * 0.56], [L.rPole * 1.35, poleH * 0.61],
            [L.rPole * 0.78, poleH * 0.62], [L.rPole * 0.78, poleH], [0, poleH]
        ], 10);
        const ivPole = markNamedPart(makeMesh('stretcher_iv_pole', poleGeo, matSteel));
        ivPole.position.set(ivX, L.deckY - 0.02 * S, ivZ);
        ivGroup.add(ivPole);
        poleGeo.dispose();

        const hookY = L.deckY + poleH - 0.03 * S;
        for (const hs of [-1, 1]) {
            const hookCurve = [
                [ivX, hookY, ivZ],
                [ivX + hs * 0.06 * S, hookY + 0.04 * S, ivZ],
                [ivX + hs * 0.10 * S, hookY - 0.01 * S, ivZ],
                [ivX + hs * 0.08 * S, hookY - 0.04 * S, ivZ]
            ];
            const hook = makeMesh(`stretcher_iv_hook_${hs > 0 ? 'a' : 'b'}`, makeTaperedTube(hookCurve, 0.006 * S, 10, 6), matSteel);
            ivGroup.add(hook);
        }

        const bagX = ivX - 0.085 * S;
        const bagY = hookY - 0.14 * S;
        const ivBagOuter = markNamedPart(makeMesh(
            'stretcher_iv_bag_outer',
            makeRoundedBox(0.088 * S, 0.165 * S, 0.042 * S, 0.016 * S, 2, 2.3),
            matIvGlass,
            false
        ));
        ivBagOuter.position.set(bagX, bagY, ivZ);
        const ivFluid = makeMesh(
            'stretcher_iv_saline_fluid',
            makeRoundedBox(0.068 * S, 0.105 * S, 0.026 * S, 0.010 * S, 2, 2.4),
            matSaline
        );
        ivFluid.position.set(bagX, bagY - 0.018 * S, ivZ);
        const dripTube = makeMesh(
            'stretcher_iv_tube',
            makeTaperedTube([
                [bagX, bagY - 0.08 * S, ivZ],
                [bagX, bagY - 0.28 * S, ivZ + 0.04 * S],
                [ivX - 0.02 * S, L.deckY + 0.26 * S, ivZ + 0.18 * S],
                [L.bedW * 0.44, L.deckY + 0.14 * S, ivZ + 0.34 * S]
            ], 0.005 * S, 14, 6),
            matShell
        );
        ivGroup.add(ivBagOuter, ivFluid, dripTube);

        // Head-Right (-X, -Z) Clip-On Patient Vitals Monitor with 512px ECG Screen
        const monX = -L.bedW * 0.56;
        const monY = L.deckY + 0.34 * S;
        const monZ = -L.bedL * 0.34;
        makeStrutBetween(
            'vitals_mount_arm',
            [-L.bedW * 0.46, L.deckY - 0.01 * S, monZ],
            [monX + 0.02 * S, monY - 0.08 * S, monZ],
            0.015 * S,
            matFrame,
            { parent: ivGroup, embed: 0.018 * S }
        );

        const monitorHolder = makeGroup('vitals_monitor_holder');
        monitorHolder.position.set(monX, monY, monZ);
        monitorHolder.rotation.set(-0.14, 0.42, 0);
        ivGroup.add(monitorHolder);

        const monBody = markNamedPart(makeMesh(
            'vitals_monitor_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.085 * S, 0.018 * S, 2, 2.45)),
            matShell
        ));
        const monBezel = makeMesh(
            'vitals_monitor_bezel',
            makeRecessedPanel(0.21 * S, 0.155 * S, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }),
            matFrame
        );
        monBezel.position.set(0, 0.008 * S, 0.038 * S);
        const monAlarmLed = makeMesh(
            'vitals_monitor_alarm_led',
            makeRoundedBox(0.056 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.5),
            matGlow,
            false
        );
        monAlarmLed.position.set(0, 0.106 * S, 0.010 * S);
        monitorHolder.add(monBody, monBezel, monAlarmLed);

        mountSurfaceDecal('decal_vitals_ecg', monBezel, matVitalsScreen, [0.184 * S, 0.128 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.003
        });
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deckY + L.mattressH * 0.72, L.backHingeZ + L.seatLen * 0.45], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'character_rider']
    });
    addSocket('interior_socket', trayOff, [0, 0.01 * S, -L.trayD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', backrestOff, [0, L.mattressH + 0.02 * S, -L.backLen * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(baseGroup, { name: 'col_stretcher_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(deckGroup, { name: 'col_stretcher_deck', type: 'box', parentNode: animGroup, layer: 'prop' });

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