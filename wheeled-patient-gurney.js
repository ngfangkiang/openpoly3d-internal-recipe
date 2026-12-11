// Asset: wheeled_patient_gurney | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'wheeled_patient_gurney',
    name: 'Wheeled Patient Gurney',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_gurney', 'patient_bed', 'openable_drawer', 'hinged_rails', 'surface_placement'],
    sceneTags: ['gurney', 'stretcher', 'hospital', 'clinic', 'medical', 'bed', 'wheeled', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'emergency_red', 'pediatric_sky'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.88, min: 1.65, max: 2.05, step: 0.05 },
        hasIvAndMonitor: { type: 'boolean', group: 'structure', default: true },
        hasOxygenTank: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical ER Gurney',
            values: { colorway: 'clinical_teal', accentColor: '', bedLength: 1.88, hasIvAndMonitor: true, hasOxygenTank: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Transport Bed',
            values: { colorway: 'pediatric_sky', accentColor: '', bedLength: 1.65, hasIvAndMonitor: false, hasOxygenTank: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Trauma ICU Stretcher',
            values: { colorway: 'emergency_red', accentColor: '', bedLength: 2.05, hasIvAndMonitor: true, hasOxygenTank: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Ward Telemetry',
            values: { colorway: 'clinical_teal', accentColor: '#00E5FF', bedLength: 1.88, hasIvAndMonitor: true, hasOxygenTank: false, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Triage Oxygen Gurney',
            values: { colorway: 'emergency_red', accentColor: '#FF9E2C', bedLength: 1.80, hasIvAndMonitor: false, hasOxygenTank: true, openAmount: 0.2, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['mobile_vital_monitor', 'hospital_iv_stand', 'medical_crash_cart', 'clinic_exam_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'emergency_red', 'pediatric_sky'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.65, 2.05, 1.88);
    const hasIvAndMonitor = options.hasIvAndMonitor !== undefined ? Boolean(options.hasIvAndMonitor) : true;
    const hasOxygenTank = options.hasOxygenTank !== undefined ? Boolean(options.hasOxygenTank) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasIvAndMonitor, hasOxygenTank, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: {
            shell: '#F2F6F9', mattress: '#2A7B88', linen: '#EBF2F7',
            accent: '#1DA3A8', tank: '#2E8B57', glow: '#00E5FF'
        },
        emergency_red: {
            shell: '#F4F3F1', mattress: '#384654', linen: '#F5EFE6',
            accent: '#D13B40', tank: '#2E7D52', glow: '#FF9E2C'
        },
        pediatric_sky: {
            shell: '#F7F9FC', mattress: '#4B8ED4', linen: '#FFF6E5',
            accent: '#F0A830', tank: '#3B9C70', glow: '#5CE1E6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedLen = bedLength * S;
    const bedW = 0.74 * S;
    const rCaster = 0.082 * S;
    const baseY = rCaster * 2 + 0.042 * S;
    const deckY = 0.65 * S;
    const deckH = 0.072 * S;
    const mattH = 0.095 * S;
    const deckTopY = deckY + deckH * 0.5 + mattH;
    const splitX = -bedLen * 0.14;
    const backLen = bedLen * 0.34;
    const mainLen = bedLen * 0.61;

    const L = strictLayout({
        S, bedLen, bedW, rCaster, baseY, deckY, deckH, mattH, deckTopY,
        splitX, backLen, mainLen,
        baseLen: bedLen * 0.72,
        baseW: bedW * 0.76,
        baseH: 0.075 * S,
        casterX: bedLen * 0.31,
        casterZ: bedW * 0.34,
        rCol: 0.048 * S,
        rRail: 0.015 * S,
        rBumper: 0.056 * S,
        rPole: 0.012 * S,
        rTank: 0.068 * S,
        railLen: bedLen * 0.56,
        railH: 0.25 * S,
        trayW: 0.42 * S,
        trayH: 0.068 * S,
        trayD: 0.48 * S,
        trayStroke: 0.30 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_gurney_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matMattress = makeMat('mat_gurney_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matLinen = makeMat('mat_gurney_linen', 'secondary_trim', {
        color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_gurney_steel', 'metal_hardware', {
        color: '#C4CFD9', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_gurney_dark', 'metal_hardware', {
        color: '#343C46', roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_gurney_rubber', 'secondary_trim', {
        color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_gurney_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_gurney_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.44, metalness: 0.06
    });
    const matTank = makeMat('mat_gurney_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.45
    });
    const matGlass = makeMat('mat_gurney_glass', 'glass_clear', {
        color: '#D6F3FF', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matFluid = makeMat('mat_gurney_fluid', 'secondary_trim', {
        color: '#7DD3FC', roughness: 0.16, metalness: 0.04
    });
    const matGlow = makeMat('mat_gurney_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalEcg = makeCanvasDecal('decal_gurney_ecg', (ctx, w, h) => {
        ctx.fillStyle = '#0A1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.16)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#22FF88';
        ctx.lineWidth = 6;
        ctx.beginPath();
        const pts = [
            [20, 120], [85, 120], [105, 96], [122, 126], [140, 120],
            [158, 134], [174, 42], [192, 152], [208, 120], [238, 98],
            [268, 120], [335, 120], [355, 96], [372, 126], [390, 120],
            [408, 134], [424, 46], [442, 150], [458, 120], [492, 120]
        ];
        pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.stroke();

        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 20; x <= 490; x += 10) {
            const y = 230 + Math.sin(x * 0.05) * 18 + Math.cos(x * 0.1) * 8;
            if (x === 20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.fillStyle = '#22FF88';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('HR 74', 24, 62, 160);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText('SpO2 99%', 24, 296, 200);
        ctx.fillStyle = '#FFB74D';
        ctx.fillText('118/76', 320, 296, 170);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.05,
        emissive: '#183C4A', emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: '#183C4A', dayEmissiveIntensity: 0.45,
        nightEmissive: '#22C8D8', nightEmissiveIntensity: 1.25
    });

    const decalChart = makeCanvasDecal('decal_gurney_chart', (ctx, w, h) => {
        ctx.fillStyle = '#FFFDF7';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1DA3A8';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('WARD TRIAGE', 18, 32, w - 36);
        ctx.fillStyle = '#263238';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('BAY 04 - ER', 18, 82, w - 36);
        ctx.fillStyle = '#CFD8DC';
        for (let r = 0; r < 6; r++) {
            ctx.fillRect(18, 108 + r * 30, w - 36 - (r % 2) * 34, 12);
        }
        ctx.fillStyle = '#D13B40';
        ctx.fillRect(18, 286, 86, 18);
    }, { width: 256, height: 320, transparent: false, roughness: 0.72, metalness: 0.0 });

    const decalGauge = makeCanvasDecal('decal_gurney_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2E8B57';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.76, Math.PI * 0.8, Math.PI * 1.9); ctx.stroke();
        ctx.strokeStyle = '#D13B40';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.76, Math.PI * 1.9, Math.PI * 2.2); ctx.stroke();
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.55, cy - r * 0.35); ctx.stroke();
        ctx.fillStyle = '#1E293B';
        ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.16, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gurney_shell) matByName.mat_gurney_shell.color.set(p.shell);
        if (matByName.mat_gurney_mattress) matByName.mat_gurney_mattress.color.set(p.mattress);
        if (matByName.mat_gurney_linen) matByName.mat_gurney_linen.color.set(p.linen);
        if (matByName.mat_gurney_accent) matByName.mat_gurney_accent.color.set(p.accent);
        if (matByName.mat_gurney_tank) matByName.mat_gurney_tank.color.set(p.tank);
        if (matByName.mat_gurney_glow) {
            matByName.mat_gurney_glow.color.set(g);
            setDayEmissive(matByName.mat_gurney_glow, g, 0.30);
            setNightEmissive(matByName.mat_gurney_glow, g, 1.55);
        }
    });

    // 1. Undercarriage Base Shroud & 4 Heavy-Duty Swivel Casters
    const baseShroud = markNamedPart(makeMesh(
        'gurney_base_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseLen, L.baseH, L.baseW, 0.024 * S, 2, L.smooth)),
        matShell
    ));
    baseShroud.position.set(0, L.baseY, 0);
    animGroup.add(baseShroud);

    const baseTray = makeMesh(
        'gurney_base_storage_well',
        makeRecessedPanel(L.baseLen * 0.78, 0.036 * S, L.baseW * 0.72, 0.024 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }),
        matDark
    );
    baseTray.position.set(0, L.baseY + L.baseH * 0.5 + 0.006 * S, 0);
    animGroup.add(baseTray);

    const wheelTireGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rCaster * 0.88, -0.024 * S], [L.rCaster, -0.014 * S],
        [L.rCaster, 0.014 * S], [L.rCaster * 0.88, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const wheelHubGeo = makeLatheProfile([
        [0, -0.027 * S], [L.rCaster * 0.54, -0.027 * S], [L.rCaster * 0.58, 0],
        [L.rCaster * 0.54, 0.027 * S], [0, 0.027 * S]
    ], 12);
    const casterCapGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.024 * S], [0.032 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx < 0 ? 'head' : 'foot'}_${sz > 0 ? 'f' : 'r'}`;
            const cx = sx * L.casterX;
            const cz = sz * L.casterZ;

            const tire = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelTireGeo, matRubber));
            tire.rotation.x = Math.PI * 0.5;
            tire.position.set(cx, L.rCaster, cz);

            const hub = makeMesh(`caster_hub_${tag}`, wheelHubGeo, matSteel);
            hub.rotation.x = Math.PI * 0.5;
            hub.position.set(cx, L.rCaster, cz);

            const forkTop = makeMesh(`caster_swivel_${tag}`, casterCapGeo, matDark);
            forkTop.position.set(cx, L.rCaster * 2 - 0.008 * S, cz);

            makeStrutBetween(`caster_fork_a_${tag}`, [cx, L.rCaster, cz + 0.032 * S], [cx, L.baseY - 0.01 * S, cz + 0.022 * S], 0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
            makeStrutBetween(`caster_fork_b_${tag}`, [cx, L.rCaster, cz - 0.032 * S], [cx, L.baseY - 0.01 * S, cz - 0.022 * S], 0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

            const brakePedal = makeMesh(`caster_brake_${tag}`, makeRoundedBox(0.068 * S, 0.018 * S, 0.036 * S, 0.006 * S, 1, 2.5), matAccent);
            brakePedal.position.set(cx + sx * 0.055 * S, L.rCaster * 1.48, cz + sz * 0.038 * S);
            brakePedal.rotation.z = -sx * 0.22;

            animGroup.add(tire, hub, forkTop, brakePedal);
        }
    }
    wheelTireGeo.dispose(); wheelHubGeo.dispose(); casterCapGeo.dispose();

    // Brake crossbar & dual hydraulic lift columns
    for (const sx of [-1, 1]) {
        const colX = sx * L.baseLen * 0.25;
        makeStrutBetween(`gurney_brake_bar_${sx < 0 ? 'head' : 'foot'}`, [sx * L.casterX, L.baseY - 0.022 * S, -L.casterZ], [sx * L.casterX, L.baseY - 0.022 * S, L.casterZ], 0.014 * S, matDark, { parent: animGroup, embed: 0.015 * S });

        const colLower = markNamedPart(makeMesh(
            `hydraulic_column_${sx < 0 ? 'head' : 'foot'}`,
            makeLatheProfile([
                [0, 0], [L.rCol * 1.55, 0], [L.rCol * 1.42, 0.06 * S],
                [L.rCol * 1.25, 0.22 * S], [L.rCol * 1.32, 0.24 * S], [0, 0.24 * S]
            ], 14),
            matDark
        ));
        colLower.position.set(colX, L.baseY + L.baseH * 0.35, 0);

        const colPiston = makeMesh(
            `hydraulic_piston_${sx < 0 ? 'head' : 'foot'}`,
            makeLatheProfile([[0, 0], [L.rCol * 0.78, 0], [L.rCol * 0.78, L.deckY - L.baseY - 0.14 * S], [0, L.deckY - L.baseY - 0.14 * S]], 12),
            matSteel
        );
        colPiston.position.set(colX, L.baseY + 0.18 * S, 0);
        animGroup.add(colLower, colPiston);
    }

    // Foot-operated hydraulic pump pedals on front & rear sides
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'r';
        makeStrutBetween(`pump_arm_${tag}`, [0, L.baseY, sz * L.baseW * 0.36], [0, L.baseY - 0.018 * S, sz * (L.baseW * 0.5 + 0.065 * S)], 0.012 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        const pedalPad = makeMesh(`pump_pedal_${tag}`, makeRoundedBox(0.11 * S, 0.022 * S, 0.052 * S, 0.007 * S, 1, 2.5), matRubber);
        pedalPad.position.set(0, L.baseY - 0.012 * S, sz * (L.baseW * 0.5 + 0.072 * S));
        animGroup.add(pedalPad);
    }

    // 2. Main Stretcher Chassis Deck, Corner Wall Bumpers & Status LED Strip
    const deckFrame = markNamedPart(makeMesh(
        'gurney_deck_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedLen, L.deckH, L.bedW, 0.022 * S, 2, L.smooth)),
        matShell
    ));
    deckFrame.position.set(0, L.deckY, 0);
    animGroup.add(deckFrame);

    const chassisSubRail = makeMesh(
        'gurney_chassis_subframe',
        makeRoundedBox(L.bedLen * 0.88, 0.044 * S, L.bedW * 0.78, 0.012 * S, 1, 2.5),
        matDark
    );
    chassisSubRail.position.set(0, L.deckY - L.deckH * 0.5 - 0.014 * S, 0);
    animGroup.add(chassisSubRail);

    // Recessed cable/hose routing channel along rear (-Z) deck apron for back_34 detail
    const rearChannel = makeMesh(
        'gurney_rear_service_channel',
        makeRecessedPanel(L.bedLen * 0.62, 0.046 * S, 0.028 * S, 0.010 * S, 0.014 * S, 0.004 * S),
        matDark
    );
    rearChannel.rotation.y = Math.PI;
    rearChannel.position.set(0, L.deckY - 0.008 * S, -L.bedW * 0.5 - 0.006 * S);
    animGroup.add(rearChannel);

    // Localized night-visible power/telemetry status LED strips (front & rear)
    for (const sz of [-1, 1]) {
        const ledStrip = makeMesh(`gurney_status_led_${sz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.24 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
        ledStrip.position.set(-L.bedLen * 0.28, L.deckY, sz * (L.bedW * 0.5 + 0.003 * S));
        animGroup.add(ledStrip);
    }

    // 4 Chunky Corner Rubber Roller Bumpers
    const bumperGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rBumper * 0.85, -0.018 * S], [L.rBumper, -0.008 * S],
        [L.rBumper, 0.008 * S], [L.rBumper * 0.85, 0.018 * S], [0, 0.018 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bTag = `${sx < 0 ? 'head' : 'foot'}_${sz > 0 ? 'f' : 'r'}`;
            const bump = makeMesh(`corner_bumper_${bTag}`, bumperGeo, matRubber);
            bump.position.set(sx * (L.bedLen * 0.5 - 0.012 * S), L.deckY, sz * (L.bedW * 0.5 - 0.012 * S));
            animGroup.add(bump);
        }
    }
    bumperGeo.dispose();

    // 3. Slide-Out Under-Deck Medical Instrument Tray (Prismatic Slide)
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.bedLen * 0.16, L.deckY - L.deckH * 0.5 - 0.042 * S, L.bedW * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });
    const trayBox = markNamedPart(makeMesh(
        'gurney_supply_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matShell
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayFront = makeMesh('gurney_tray_front', makeRoundedBox(L.trayW + 0.012 * S, L.trayH + 0.008 * S, 0.022 * S, 0.006 * S, 2, 2.5), matAccent);
    trayFront.position.set(0, 0, 0.006 * S);
    const trayPull = makeMesh('gurney_tray_pull', makeRoundedBox(0.13 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5), matSteel);
    trayPull.position.set(0, 0, 0.024 * S);
    // Small medical kit bottle & gauze pack inside the recessed tray
    const trayBottle = makeMesh('tray_antiseptic_bottle', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.052 * S], [0.012 * S, 0.068 * S], [0, 0.068 * S]], 10), matBrass);
    trayBottle.position.set(-0.08 * S, -L.trayH * 0.28, -L.trayD * 0.36);
    const trayGauze = makeMesh('tray_gauze_pack', makeRoundedBox(0.11 * S, 0.032 * S, 0.085 * S, 0.008 * S, 1, 2.5), matLinen);
    trayGauze.position.set(0.06 * S, -L.trayH * 0.16, -L.trayD * 0.42);
    trayOff.add(trayBox, trayFront, trayPull, trayBottle, trayGauze);

    // 4. Lower Mattress Section & Draped Foot Blanket (+X)
    const mainMatt = markNamedPart(makeMesh(
        'gurney_mattress_main',
        makeRoundedBox(L.mainLen, L.mattH, L.bedW - 0.05 * S, 0.038 * S, 3, 2.3),
        matMattress
    ));
    mainMatt.position.set(L.splitX + L.mainLen * 0.5 + 0.016 * S, L.deckY + L.deckH * 0.5 + L.mattH * 0.5 - 0.006 * S, 0);
    animGroup.add(mainMatt);

    const blanket = makeMesh(
        'gurney_folded_blanket',
        makeRoundedBox(L.mainLen * 0.44, 0.042 * S, L.bedW - 0.018 * S, 0.020 * S, 2, 2.2),
        matLinen
    );
    blanket.position.set(L.bedLen * 0.28, L.deckTopY + 0.012 * S, 0);
    animGroup.add(blanket);

    // 5. Articulated Backrest Section, Contoured Pillow & Head Push Handles (-X)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [L.splitX, L.deckY + L.deckH * 0.5, 0], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-58, 0] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [0, 0, -openAmount * 0.68] });

    const backPan = markNamedPart(makeMesh(
        'gurney_backrest_pan',
        makeRoundedBox(L.backLen, 0.028 * S, L.bedW - 0.08 * S, 0.010 * S, 2, 2.5),
        matDark
    ));
    backPan.position.set(-L.backLen * 0.5 - 0.01 * S, 0.012 * S, 0);

    const backMatt = markNamedPart(makeMesh(
        'gurney_mattress_head',
        makeRoundedBox(L.backLen, L.mattH, L.bedW - 0.05 * S, 0.038 * S, 3, 2.3),
        matMattress
    ));
    backMatt.position.set(-L.backLen * 0.5 - 0.01 * S, L.mattH * 0.5 + 0.014 * S, 0);

    const pillow = markNamedPart(makeMesh(
        'gurney_patient_pillow',
        makeRoundedBox(0.28 * S, 0.072 * S, L.bedW * 0.64, 0.034 * S, 3, 2.15),
        matLinen
    ));
    pillow.position.set(-L.backLen * 0.66, L.mattH + 0.040 * S, 0);
    backrestOff.add(backPan, backMatt, pillow);

    // Foot-end (+X) & Head-end (-X) Chrome Push-Handle Loops + Chart Clipboard
    const footHandleX = L.bedLen * 0.5 + 0.028 * S;
    const footHandleTopY = L.deckTopY + 0.16 * S;
    const footCurve = [
        [L.bedLen * 0.46, L.deckY, -L.bedW * 0.34],
        [footHandleX, L.deckY + 0.02 * S, -L.bedW * 0.34],
        [footHandleX + 0.02 * S, footHandleTopY, -L.bedW * 0.30],
        [footHandleX + 0.02 * S, footHandleTopY, L.bedW * 0.30],
        [footHandleX, L.deckY + 0.02 * S, L.bedW * 0.34],
        [L.bedLen * 0.46, L.deckY, L.bedW * 0.34]
    ];
    const footHandle = markNamedPart(makeMesh('gurney_foot_pushbar', makeTaperedTube(footCurve, L.rRail * 1.05, 24, 10), matSteel));
    animGroup.add(footHandle);

    // Patient Chart Clipboard mounted on Foot-End Pushbar
    const chartBoard = makeMesh('gurney_chart_clipboard', makeRoundedBox(0.018 * S, 0.24 * S, 0.19 * S, 0.006 * S, 1, 2.5), matDark);
    chartBoard.position.set(footHandleX + 0.028 * S, footHandleTopY - 0.11 * S, 0);
    const chartClip = makeMesh('gurney_chart_clip', makeRoundedBox(0.024 * S, 0.026 * S, 0.072 * S, 0.005 * S, 1, 2.5), matBrass);
    chartClip.position.set(footHandleX + 0.036 * S, footHandleTopY - 0.008 * S, 0);
    animGroup.add(chartBoard, chartClip);
    mountSurfaceDecal('gurney_chart_decal', chartBoard, decalChart, [0.16 * S, 0.20 * S], { face: '+x', surfaceOffset: 0.0045 });

    // Head-end (-X) Twin Curved Push Handles
    for (const sz of [-1, 1]) {
        const hCurve = [
            [-L.bedLen * 0.46, L.deckY, sz * L.bedW * 0.33],
            [-L.bedLen * 0.5 - 0.04 * S, L.deckY + 0.04 * S, sz * L.bedW * 0.33],
            [-L.bedLen * 0.5 - 0.055 * S, L.deckTopY + 0.14 * S, sz * L.bedW * 0.28],
            [-L.bedLen * 0.5 - 0.015 * S, L.deckTopY + 0.15 * S, sz * L.bedW * 0.16]
        ];
        const hMesh = makeMesh(`gurney_head_handle_${sz > 0 ? 'f' : 'r'}`, makeTaperedTube(hCurve, L.rRail, 16, 10), matSteel);
        const hGrip = makeMesh(`gurney_head_grip_${sz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.11 * S, 0.012 * S, 1, 2.4), matAccent);
        hGrip.position.set(-L.bedLen * 0.5 - 0.035 * S, L.deckTopY + 0.145 * S, sz * L.bedW * 0.22);
        animGroup.add(hMesh, hGrip);
    }

    // 6. Hinged Collapsible Side Guardrails (+Z Front & -Z Rear)
    for (const sz of [1, -1]) {
        const isFront = sz > 0;
        const rTag = isFront ? 'front' : 'rear';
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${rTag}_pivot`, animGroup, [0.06 * S, L.deckY + 0.016 * S, sz * (L.bedW * 0.5 + 0.014 * S)], {
            role: 'side_guardrail', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: isFront ? { x: [0, 105] } : { x: [-105, 0] },
            defaultOpenRatio: isFront ? openAmount : 0
        }));
        const railOff = makeOffsetGroup(railPivot, `rail_${rTag}_offset`, {
            rot: [isFront ? openAmount * 1.48 : 0, 0, 0]
        });

        const topRailCurve = [
            [-L.railLen * 0.5, 0.02 * S, 0],
            [-L.railLen * 0.48, L.railH, 0],
            [0, L.railH + 0.018 * S, 0],
            [L.railLen * 0.48, L.railH, 0],
            [L.railLen * 0.5, 0.02 * S, 0]
        ];
        const topRail = markNamedPart(makeMesh(`guardrail_loop_${rTag}`, makeTaperedTube(topRailCurve, L.rRail, 22, 10), matSteel));
        const botRail = makeMesh(`guardrail_bar_${rTag}`, makeRoundedBox(L.railLen * 0.96, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.5), matShell);
        botRail.position.set(0, 0.034 * S, 0);
        railOff.add(topRail, botRail);

        for (const bx of [-0.34, -0.11, 0.11, 0.34]) {
            makeStrutBetween(`guardrail_post_${rTag}_${bx > 0 ? 'p' : 'n'}${Math.abs(Math.round(bx * 100))}`,
                [bx * L.railLen, 0.03 * S, 0], [bx * L.railLen, L.railH, 0], 0.010 * S, matSteel, { parent: railOff, embed: 0.010 * S });
        }

        const latch = makeMesh(`guardrail_latch_${rTag}`, makeRoundedBox(0.11 * S, 0.044 * S, 0.036 * S, 0.010 * S, 1, 2.4), matAccent);
        latch.position.set(0, L.railH * 0.54, sz * 0.012 * S);
        railOff.add(latch);
    }

    // 7. Optional Telescoping IV Pole, Dual Saline Bags & Vital Signs Monitor
    if (hasIvAndMonitor) {
        const poleX = -L.bedLen * 0.42;
        const poleZ = -L.bedW * 0.42;
        const poleTopY = L.deckTopY + 0.96 * S;

        const poleClamp = makeMesh('iv_pole_clamp', makeRoundedBox(0.062 * S, 0.088 * S, 0.062 * S, 0.012 * S, 1, 2.5), matDark);
        poleClamp.position.set(poleX, L.deckY + 0.02 * S, poleZ);
        animGroup.add(poleClamp);

        makeStrutBetween('iv_pole_lower', [poleX, L.deckY, poleZ], [poleX, L.deckTopY + 0.46 * S, poleZ], L.rPole * 1.25, matSteel, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('iv_pole_upper', [poleX, L.deckTopY + 0.44 * S, poleZ], [poleX, poleTopY, poleZ], L.rPole * 0.92, matSteel, { parent: animGroup, embed: 0.015 * S });

        const poleCollar = makeMesh('iv_pole_collar', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 10), matAccent);
        poleCollar.position.set(poleX, L.deckTopY + 0.43 * S, poleZ);
        animGroup.add(poleCollar);

        // Dual curved IV hooks + translucent saline drip bags
        for (const hs of [-1, 1]) {
            const hTag = hs > 0 ? 'a' : 'b';
            const hookPts = [
                [poleX, poleTopY - 0.01 * S, poleZ],
                [poleX + hs * 0.075 * S, poleTopY + 0.035 * S, poleZ],
                [poleX + hs * 0.115 * S, poleTopY - 0.008 * S, poleZ]
            ];
            const hook = makeMesh(`iv_hook_${hTag}`, makeTaperedTube(hookPts, 0.006 * S, 12, 8), matSteel);
            const bagShell = markNamedPart(makeMesh(`iv_saline_bag_${hTag}`, makeRoundedBox(0.078 * S, 0.145 * S, 0.036 * S, 0.014 * S, 2, 2.2), matGlass, false));
            bagShell.position.set(poleX + hs * 0.112 * S, poleTopY - 0.092 * S, poleZ);
            const bagFluid = makeMesh(`iv_saline_fluid_${hTag}`, makeRoundedBox(0.062 * S, 0.092 * S, 0.024 * S, 0.010 * S, 2, 2.2), matFluid, false);
            bagFluid.position.set(poleX + hs * 0.112 * S, poleTopY - 0.112 * S, poleZ);
            animGroup.add(hook, bagShell, bagFluid);
        }

        // Clamp-Mounted Vital Signs ECG Monitor facing front-3/4 (+Z)
        const monY = L.deckTopY + 0.34 * S;
        const monZ = poleZ + 0.12 * S;
        makeStrutBetween('monitor_arm', [poleX, monY, poleZ], [poleX + 0.04 * S, monY, monZ - 0.03 * S], 0.014 * S, matDark, { parent: animGroup, embed: 0.015 * S });

        const monBody = markNamedPart(makeMesh(
            'vital_monitor_housing',
            makeRecessedPanel(0.28 * S, 0.21 * S, 0.088 * S, 0.018 * S, 0.014 * S, 0.008 * S),
            matShell
        ));
        monBody.position.set(poleX + 0.05 * S, monY, monZ);
        monBody.rotation.y = 0.28;
        animGroup.add(monBody);

        mountSurfaceDecal('vital_monitor_ecg_screen', monBody, decalEcg, [0.22 * S, 0.15 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.003
        });

        const monBeacon = makeMesh('vital_monitor_beacon', makeRoundedBox(0.072 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.4), matGlow, false);
        monBeacon.position.set(poleX + 0.05 * S, monY + 0.112 * S, monZ);
        monBeacon.rotation.y = 0.28;
        animGroup.add(monBeacon);
    }

    // 8. Optional Undercarriage Oxygen Cylinder, Brass Regulator & Supply Hose
    if (hasOxygenTank) {
        const tankY = L.baseY + L.baseH * 0.5 + L.rTank + 0.014 * S;
        const tankZ = -L.baseW * 0.16;
        const tankLen = 0.56 * S;

        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.025 * S],
            [L.rTank, tankLen * 0.78], [L.rTank * 0.72, tankLen * 0.90],
            [L.rTank * 0.28, tankLen * 0.96], [L.rTank * 0.28, tankLen], [0, tankLen]
        ], 16);
        const tankMesh = markNamedPart(makeMesh('oxygen_cylinder_tank', tankGeo, matTank));
        tankMesh.rotation.z = Math.PI * 0.5;
        tankMesh.position.set(tankLen * 0.42, tankY, tankZ);
        animGroup.add(tankMesh);
        tankGeo.dispose();

        // Twin cradle straps securing the O2 tank to the undercarriage
        for (const sx of [-0.14, 0.14]) {
            const strap = makeMesh(`oxygen_cradle_strap_${sx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.rTank * 1.45, L.rTank * 2.25, 0.008 * S, 1, 2.5), matDark);
            strap.position.set(sx * S, tankY - L.rTank * 0.38, tankZ);
            animGroup.add(strap);
        }

        // Brass regulator manifold + circular pressure gauge dial
        const regX = -tankLen * 0.58 - 0.03 * S;
        const regBody = makeMesh('oxygen_regulator_brass', makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.010 * S, 1, 2.5), matBrass);
        regBody.position.set(regX, tankY, tankZ);

        const gaugeHousing = makeMesh(
            'oxygen_pressure_gauge',
            makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.020 * S], [0, 0.020 * S]], 14),
            matBrass
        );
        gaugeHousing.rotation.x = Math.PI * 0.5;
        gaugeHousing.position.set(regX, tankY + 0.044 * S, tankZ + 0.010 * S);
        animGroup.add(regBody, gaugeHousing);

        mountSurfaceDecal('oxygen_gauge_dial', gaugeHousing, decalGauge, [0.048 * S, 0.048 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004
        });

        // Flexible oxygen tube routing up to head deck
        const hosePts = [
            [regX, tankY + 0.01 * S, tankZ],
            [regX - 0.08 * S, tankY + 0.10 * S, tankZ - 0.08 * S],
            [-L.bedLen * 0.36, L.deckY - 0.12 * S, tankZ - 0.10 * S],
            [-L.bedLen * 0.32, L.deckY - 0.02 * S, tankZ - 0.04 * S]
        ];
        const hoseMesh = makeMesh('oxygen_supply_hose', makeTaperedTube(hosePts, 0.008 * S, 18, 8), matAccent);
        animGroup.add(hoseMesh);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0.10 * S, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [-0.06 * S, L.deckTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', trayOff, [0, -0.01 * S, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [-L.backLen * 0.5, L.mattH + 0.014 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([deckFrame, mainMatt, backMatt], { name: 'col_gurney_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([baseShroud, baseTray], { name: 'col_gurney_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}