// Asset: hospital_bed_frame | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Articulated clinical hospital bed frame with hydraulic backrest, folding rails, locking casters & IV pole
// Rig: hinge_mechanism (drawer_linen_pivot prismatic_slide, backrest_pivot + telescoping piston, rail_l/r_pivot)

export const meta = {
    id: 'hospital_bed_frame',
    name: 'Hospital Bed Frame',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_bed', 'articulated_backrest', 'folding_side_rails', 'locking_casters', 'openable_drawer'],
    sceneTags: ['hospital', 'bed', 'medical', 'clinic', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_mint', options: ['clinical_mint', 'icu_cobalt', 'warm_pediatric'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.85, max: 2.25, step: 0.10 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        backrestTilt: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Ward Bed', values: { colorway: 'clinical_mint', accentColor: '', bedLength: 2.05, hasIvPole: true, backrestTilt: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Triage Frame', values: { colorway: 'warm_pediatric', accentColor: '', bedLength: 1.85, hasIvPole: false, backrestTilt: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'ICU Elevated Bed', values: { colorway: 'icu_cobalt', accentColor: '', bedLength: 2.25, hasIvPole: true, backrestTilt: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Ward', values: { colorway: 'icu_cobalt', accentColor: '#00E5FF', bedLength: 2.05, hasIvPole: true, backrestTilt: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Recovery Frame', values: { colorway: 'warm_pediatric', accentColor: '#FF9E2C', bedLength: 1.95, hasIvPole: false, backrestTilt: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_iv_stand', 'hospital_vitals_monitor', 'clinical_bedside_cabinet', 'medical_crash_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_mint', 'icu_cobalt', 'warm_pediatric'], 'clinical_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.85, 2.25, 2.05);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const backrestTilt = clamp(options.backrestTilt, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasIvPole, backrestTilt, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_mint: { shell: '#EEF4F7', trim: '#53B2A1', steel: '#B8C4D0', darkSteel: '#3A434E', rubber: '#2C3138', deck: '#CFD9E2', brake: '#D9434E', glow: '#00E5FF' },
        icu_cobalt: { shell: '#E7EEF6', trim: '#2F6FD6', steel: '#C0CCD8', darkSteel: '#2E3642', rubber: '#262B32', deck: '#C4D0DE', brake: '#E04848', glow: '#38D9FF' },
        warm_pediatric: { shell: '#F7F3EA', trim: '#E59A4B', steel: '#C4CCD4', darkSteel: '#464C54', rubber: '#33373E', deck: '#D8D4CC', brake: '#D64550', glow: '#FFAD42' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: 0.96 * S,
        halfW: 0.48 * S,
        bedL: bedLength * S,
        halfL: bedLength * 0.5 * S,
        rWheel: 0.062 * S,
        wheelW: 0.036 * S,
        baseY: 0.165 * S,
        deckY: 0.50 * S,
        frameH: 0.068 * S,
        frameRailW: 0.052 * S,
        boardThick: 0.058 * S,
        headBoardH: 0.56 * S,
        footBoardH: 0.46 * S,
        backHingeZ: -0.06 * S,
        backLen: (bedLength * 0.5 - 0.16) * S - 0.06 * S,
        legDeckLen: (bedLength * 0.5 - 0.16) * S + 0.06 * S,
        railH: 0.30 * S,
        railLen: bedLength * 0.54 * S,
        drawerW: 0.54 * S,
        drawerH: 0.11 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        rBumper: 0.044 * S,
        rPole: 0.015 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_bed_shell', 'primary_surface', { color: pal.shell, roughness: 0.38, metalness: 0.04 });
    const matTrim = makeMat('mat_bed_trim', 'secondary_trim', { color: pal.trim, roughness: 0.42, metalness: 0.06 });
    const matSteel = makeMat('mat_bed_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkSteel = makeMat('mat_bed_dark_steel', 'metal_hardware', { color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matDeck = makeMat('mat_bed_deck', 'metal_hardware', { color: pal.deck, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_bed_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y' });
    const matBrake = makeMat('mat_bed_brake', 'cloth_accent', { color: pal.brake, roughness: 0.46, metalness: 0.05 });
    const matIvBag = makeMat('mat_bed_iv_bag', 'glass_clear', { color: '#D8F2FA', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide });
    const matIvFluid = makeMat('mat_bed_iv_fluid', 'primary_surface', { color: '#8FD3F4', roughness: 0.16, metalness: 0.06 });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalControl = makeCanvasDecal('mat_bed_control_ui', (ctx, w, h) => {
        ctx.fillStyle = '#1B2530';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38D9FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#243445';
        ctx.fillRect(24, 24, w * 0.46, h - 48);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('28°', 44, 105, w * 0.40);
        ctx.fillStyle = '#9AD6E8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('LOCKED', 44, 152, w * 0.40);
        ctx.fillStyle = '#53B2A1';
        ctx.fillRect(44, 174, 140, 20);
        const btnCols = ['#53B2A1', '#2F6FD6', '#E59A4B', '#D9434E'];
        for (let i = 0; i < 4; i++) {
            const bx = w * 0.56 + (i % 2) * 96;
            const by = 36 + Math.floor(i / 2) * 94;
            ctx.fillStyle = btnCols[i];
            ctx.fillRect(bx, by, 76, 72);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 26px sans-serif';
            ctx.fillText(['UP', 'DN', 'CPR', 'CALL'][i], bx + 10, by + 46, 58);
        }
    }, { width: 512, height: 256, transparent: false, roughness: 0.16, emissive: '#103040', emissiveIntensity: nightMode ? 0.65 : 0.15, dayEmissive: '#103040', dayEmissiveIntensity: 0.15, nightEmissive: '#227799', nightEmissiveIntensity: 0.65 });

    const decalSpecPlate = makeCanvasDecal('mat_bed_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#E6ECF2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A434E';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#24303C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MED-FRAME 400', 26, 62, w - 52);
        ctx.font = '24px sans-serif';
        ctx.fillText('SWL 250 KG · CLASS I', 26, 108, w - 52);
        ctx.fillStyle = '#53B2A1';
        ctx.fillRect(26, 128, w - 52, 16);
    }, { width: 384, height: 176, transparent: false, roughness: 0.34 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_shell) matByName.mat_bed_shell.color.set(p.shell);
        if (matByName.mat_bed_trim) matByName.mat_bed_trim.color.set(p.trim);
        if (matByName.mat_bed_steel) matByName.mat_bed_steel.color.set(p.steel);
        if (matByName.mat_bed_dark_steel) matByName.mat_bed_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_bed_deck) matByName.mat_bed_deck.color.set(p.deck);
        if (matByName.mat_bed_brake) matByName.mat_bed_brake.color.set(p.brake);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_glow, g, 1.55);
        }
    });

    // 1. Undercarriage H-Frame & 4 Locking Medical Casters
    const casterX = L.halfW - 0.11 * S;
    const casterZ = L.halfL - 0.22 * S;
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.85, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.85, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56], [L.rWheel * 0.46, -L.wheelW * 0.56], [L.rWheel * 0.46, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * casterX;
            const cz = sz * casterZ;
            const tire = markNamedPart(makeMesh(`bed_caster_wheel_${tag}`, wheelGeo, matRubber));
            tire.rotation.z = Math.PI * 0.5;
            tire.position.set(cx, L.rWheel, cz);
            const hub = makeMesh(`bed_caster_hub_${tag}`, hubGeo, matSteel);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rWheel, cz);
            const fork = makeMesh(`bed_caster_fork_${tag}`, makeRoundedBox(0.068 * S, 0.11 * S, 0.088 * S, 0.014 * S, 2, 2.4), matDarkSteel);
            fork.position.set(cx, L.rWheel + 0.06 * S, cz);
            animGroup.add(tire, hub, fork);
            if (sz > 0) {
                const pedal = makeMesh(`bed_brake_pedal_${tag}`, makeRoundedBox(0.056 * S, 0.018 * S, 0.044 * S, 0.006 * S, 1, 2.5), matBrake);
                pedal.position.set(cx, L.rWheel + 0.04 * S, cz + 0.052 * S);
                pedal.rotation.x = 0.28;
                animGroup.add(pedal);
            }
        }
        const sideBaseRail = makeMesh(`bed_base_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.058 * S, 0.056 * S, casterZ * 2 + 0.08 * S, 0.012 * S, 2, 2.5), matDarkSteel);
        sideBaseRail.position.set(sx * casterX, L.baseY, 0);
        animGroup.add(sideBaseRail);
    }
    wheelGeo.dispose();
    hubGeo.dispose();

    for (const [idx, cz] of [-casterZ, 0, casterZ].entries()) {
        const crossBeam = makeMesh(`bed_base_cross_${idx}`, makeRoundedBox(casterX * 2 + 0.02 * S, 0.052 * S, 0.064 * S, 0.012 * S, 2, 2.5), matDarkSteel);
        crossBeam.position.set(0, L.baseY, cz);
        animGroup.add(crossBeam);
    }

    // Dual Telescoping Lift Columns & Under-Bed Control Box
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const colZ = sz * (L.halfL * 0.44);
        const colOuter = markNamedPart(makeMesh(`bed_lift_col_low_${tag}`, makeRoundedBox(0.16 * S, 0.20 * S, 0.14 * S, 0.02 * S, 2, 2.4), matDarkSteel));
        colOuter.position.set(0, L.baseY + 0.11 * S, colZ);
        const colInner = makeMesh(`bed_lift_col_up_${tag}`, makeRoundedBox(0.11 * S, 0.22 * S, 0.10 * S, 0.014 * S, 2, 2.4), matSteel);
        colInner.position.set(0, L.baseY + 0.24 * S, colZ);
        animGroup.add(colOuter, colInner);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`bed_lift_brace_${tag}_${sx > 0 ? 'l' : 'r'}`, [sx * casterX, L.baseY + 0.01 * S, colZ], [sx * 0.06 * S, L.baseY + 0.16 * S, colZ], 0.018 * S, matDarkSteel, { parent: animGroup, embed: 0.02 * S });
        }
    }
    const motorBox = makeMesh('bed_motor_housing', makeRoundedBox(0.34 * S, 0.11 * S, 0.28 * S, 0.018 * S, 2, 2.4), matShell);
    motorBox.position.set(0, L.baseY + 0.06 * S, 0);
    animGroup.add(motorBox);

    // Under-bed Nightlight Strips (<= 10% accent emissive)
    for (const sx of [-1, 1]) {
        const nLight = makeMesh(`bed_nightlight_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.014 * S, 0.36 * S, 0.005 * S, 1, 2.5), matGlow, false);
        nLight.position.set(sx * (casterX - 0.032 * S), L.baseY - 0.026 * S, 0);
        animGroup.add(nLight);
    }

    // 2. Main Perimeter Steel Bed Chassis & 4 Wall-Bumper Rollers
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const mainSide = markNamedPart(makeMesh(`bed_frame_side_${tag}`, makeRoundedBox(L.frameRailW, L.frameH, L.bedL - 0.08 * S, 0.014 * S, 2, 2.5), matShell));
        mainSide.position.set(sx * (L.halfW - L.frameRailW * 0.5), L.deckY - L.frameH * 0.5, 0);
        const trimStripe = makeMesh(`bed_frame_stripe_${tag}`, makeRoundedBox(0.010 * S, 0.020 * S, L.bedL - 0.24 * S, 0.004 * S, 1, 2.5), matTrim);
        trimStripe.position.set(sx * (L.halfW + 0.003 * S), L.deckY - L.frameH * 0.5, 0);
        animGroup.add(mainSide, trimStripe);
    }
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const endBeam = makeMesh(`bed_frame_end_${tag}`, makeRoundedBox(L.bedW - 0.04 * S, L.frameH, 0.072 * S, 0.014 * S, 2, 2.5), matDarkSteel);
        endBeam.position.set(0, L.deckY - L.frameH * 0.5, sz * (L.halfL - 0.056 * S));
        animGroup.add(endBeam);
    }

    const bumperGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rBumper * 0.85, -0.022 * S], [L.rBumper, 0], [L.rBumper * 0.85, 0.022 * S], [0, 0.022 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bump = makeMesh(`bed_bumper_${tag}`, bumperGeo, matRubber);
            bump.position.set(sx * (L.halfW + 0.012 * S), L.deckY - L.frameH * 0.5, sz * (L.halfL - 0.025 * S));
            animGroup.add(bump);
        }
    }
    bumperGeo.dispose();

    // 3. Fixed Leg/Center Ventilated Steel Deck Pan & Mattress Retainer Bar
    const deckInnerW = L.bedW - L.frameRailW * 2 - 0.02 * S;
    const legDeckCenterZ = L.backHingeZ + 0.03 * S + L.legDeckLen * 0.5;
    const legDeck = markNamedPart(makeMesh('bed_deck_leg_pan', makeRecessedPanel(deckInnerW, 0.042 * S, L.legDeckLen, 0.042 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }), matDeck));
    legDeck.position.set(0, L.deckY - 0.008 * S, legDeckCenterZ);
    animGroup.add(legDeck);

    for (let i = 0; i < 4; i++) {
        const rz = L.backHingeZ + 0.14 * S + i * (L.legDeckLen - 0.22 * S) / 3;
        const slat = makeMesh(`bed_deck_leg_slat_${i}`, makeRoundedBox(deckInnerW - 0.06 * S, 0.016 * S, 0.055 * S, 0.005 * S, 1, 2.5), matSteel);
        slat.position.set(0, L.deckY + 0.004 * S, rz);
        animGroup.add(slat);
    }
    const retainerPts = [
        [-0.22 * S, L.deckY + 0.005 * S, L.halfL - 0.15 * S],
        [-0.22 * S, L.deckY + 0.075 * S, L.halfL - 0.15 * S],
        [0.22 * S, L.deckY + 0.075 * S, L.halfL - 0.15 * S],
        [0.22 * S, L.deckY + 0.005 * S, L.halfL - 0.15 * S]
    ];
    const retainerBar = makeMesh('bed_mattress_retainer', makeTaperedTube(retainerPts, 0.010 * S, 14, 8), matSteel);
    animGroup.add(retainerBar);

    // 4. Articulated Backrest Deck (`backrest_pivot` + Hydraulic Telescoping Piston)
    const backrestAngleRad = backrestTilt * (56 * Math.PI / 180);
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.deckY, L.backHingeZ], {
        role: 'backrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 58] }, defaultOpenRatio: backrestTilt
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [backrestAngleRad, 0, 0] });

    const backPan = markNamedPart(makeMesh('bed_deck_backrest_pan', makeRecessedPanel(deckInnerW, 0.044 * S, L.backLen, 0.042 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }), matDeck));
    backPan.position.set(0, -0.008 * S, -L.backLen * 0.5);
    backrestOff.add(backPan);

    for (let i = 0; i < 4; i++) {
        const rz = -0.10 * S - i * (L.backLen - 0.20 * S) / 3;
        const slat = makeMesh(`bed_deck_back_slat_${i}`, makeRoundedBox(deckInnerW - 0.06 * S, 0.016 * S, 0.055 * S, 0.005 * S, 1, 2.5), matSteel);
        slat.position.set(0, 0.004 * S, rz);
        backrestOff.add(slat);
    }

    buildTelescopingPiston(
        'backrest_piston',
        animGroup, [0, L.baseY + 0.06 * S, L.backHingeZ - 0.08 * S],
        backrestOff, [0, -0.022 * S, -L.backLen * 0.52],
        [0.026 * S, 0.015 * S],
        { cylinder: matDarkSteel, rod: matSteel },
        { embed: 0.018 * S, maxStrokeRatio: 1.9 }
    );

    // 5. Headboard (-Z Rear) & Footboard (+Z Front) with Integrated Grab Rails & Decals
    const buildEndBoard = (tag, zSign, boardH) => {
        const bz = zSign * (L.halfL - 0.045 * S);
        const panelY = L.deckY + boardH * 0.5 - 0.04 * S;
        for (const sx of [-1, 1]) {
            makeStrutBetween(`bed_${tag}_post_${sx > 0 ? 'l' : 'r'}`, [sx * (L.halfW - 0.09 * S), L.deckY - L.frameH * 0.6, bz], [sx * (L.halfW - 0.09 * S), L.deckY + boardH * 0.85, bz], 0.020 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
        }
        const panel = markNamedPart(makeMesh(`bed_${tag}_panel`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.06 * S, boardH - 0.06 * S, L.boardThick, 0.022 * S, 2, L.smoothness)), matShell));
        panel.position.set(0, panelY, bz);
        const accentBand = makeMesh(`bed_${tag}_band`, makeRoundedBox(L.bedW - 0.14 * S, 0.064 * S, L.boardThick + 0.012 * S, 0.012 * S, 2, 2.4), matTrim);
        accentBand.position.set(0, panelY + boardH * 0.24, bz);
        const railY0 = panelY + boardH * 0.44;
        const grabPts = [
            [-L.halfW + 0.14 * S, railY0 - 0.02 * S, bz],
            [-L.halfW + 0.14 * S, railY0 + 0.075 * S, bz],
            [L.halfW - 0.14 * S, railY0 + 0.075 * S, bz],
            [L.halfW - 0.14 * S, railY0 - 0.02 * S, bz]
        ];
        const grabRail = makeMesh(`bed_${tag}_grab_rail`, makeTaperedTube(grabPts, 0.016 * S, 16, 8), matSteel);
        animGroup.add(panel, accentBand, grabRail);
        return { panel, bz, panelY };
    };

    const foot = buildEndBoard('footboard', 1, L.footBoardH);
    const head = buildEndBoard('headboard', -1, L.headBoardH);

    // Footboard (+Z Front) Nurse Control Console + Status LED Strip
    const consoleBezel = makeMesh('bed_foot_console_bezel', makeRecessedPanel(0.32 * S, 0.16 * S, 0.026 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matDarkSteel);
    consoleBezel.position.set(0, foot.panelY - 0.02 * S, foot.bz + L.boardThick * 0.5 + 0.011 * S);
    animGroup.add(consoleBezel);
    mountSurfaceDecal('bed_foot_console_ui', consoleBezel, decalControl, [0.27 * S, 0.12 * S], { face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.0045 });

    const footLed = makeMesh('bed_foot_status_led', makeRoundedBox(0.18 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    footLed.position.set(0, foot.panelY + 0.088 * S, foot.bz + L.boardThick * 0.5 + 0.008 * S);
    animGroup.add(footLed);

    // Headboard (-Z Back) Service Panel, CPR Release Bar & Spec Plate (4-View Back Polish)
    const rearRecess = makeMesh('bed_head_rear_bay', makeRecessedPanel(0.46 * S, 0.22 * S, 0.024 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }), matDarkSteel);
    rearRecess.position.set(0, head.panelY - 0.03 * S, head.bz - L.boardThick * 0.5 - 0.010 * S);
    const cprHandle = makeMesh('bed_head_cpr_handle', makeRoundedBox(0.18 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.5), matBrake);
    cprHandle.position.set(0.18 * S, head.panelY - 0.18 * S, head.bz - L.boardThick * 0.5 - 0.016 * S);
    animGroup.add(rearRecess, cprHandle);
    mountSurfaceDecal('bed_head_spec_plate', rearRecess, decalSpecPlate, [0.34 * S, 0.14 * S], { face: '-z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.0045 });

    // 6. Articulated Folding Side Safety Rails (`rail_l_pivot`, `rail_r_pivot`)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup, [sx * (L.halfW + 0.012 * S), L.deckY + 0.01 * S, -0.08 * S], {
            role: 'safety_rail_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: sx > 0 ? { z: [-90, 0] } : { z: [0, 90] }
        }));
        const railOff = makeOffsetGroup(railPivot, `rail_${tag}_offset`, { rot: [0, 0, 0] });

        const topBar = makeMesh(`bed_rail_top_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.056 * S, L.railLen, 0.016 * S, 2, L.smoothness)), matShell);
        topBar.position.set(0, L.railH, 0);
        const topTrim = makeMesh(`bed_rail_trim_${tag}`, makeRoundedBox(0.044 * S, 0.020 * S, L.railLen * 0.64, 0.006 * S, 1, 2.5), matTrim);
        topTrim.position.set(0, L.railH, 0);
        const botBar = makeMesh(`bed_rail_bot_${tag}`, makeRoundedBox(0.028 * S, 0.028 * S, L.railLen - 0.06 * S, 0.008 * S, 1, 2.5), matSteel);
        botBar.position.set(0, 0.045 * S, 0);
        const latch = makeMesh(`bed_rail_latch_${tag}`, makeRoundedBox(0.046 * S, 0.034 * S, 0.068 * S, 0.008 * S, 1, 2.5), matBrake);
        latch.position.set(sx * 0.006 * S, L.railH - 0.045 * S, L.railLen * 0.28);
        railOff.add(topBar, topTrim, botBar, latch);

        for (let i = 0; i < 4; i++) {
            const bz = -L.railLen * 0.40 + i * (L.railLen * 0.80) / 3;
            makeStrutBetween(`bed_rail_bar_${tag}_${i}`, [0, 0.04 * S, bz], [0, L.railH - 0.01 * S, bz], 0.011 * S, matSteel, { parent: railOff, embed: 0.014 * S });
        }
        for (const sz of [-1, 1]) {
            const bracket = makeMesh(`bed_rail_hinge_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036 * S, 0.052 * S, 0.042 * S, 0.008 * S, 1, 2.5), matDarkSteel);
            bracket.position.set(-sx * 0.010 * S, 0.02 * S, sz * (L.railLen * 0.36));
            railOff.add(bracket);
        }
    }

    // 7. Under-Bed Sliding Linen / Utility Drawer (`drawer_linen_pivot`, prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_linen_pivot', animGroup, [0, L.deckY - L.frameH - L.drawerH * 0.5 - 0.008 * S, L.halfL - 0.14 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: 0.0
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_linen_offset', { pos: [0, 0, 0] });
    const drawerBox = markNamedPart(makeMesh('bed_linen_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matShell));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bed_linen_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matTrim);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('bed_linen_drawer_pull', makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5), matSteel);
    drawerPull.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 8. Optional Corner-Mounted Telescoping IV Pole & Saline Bag (`hasIvPole`)
    if (hasIvPole) {
        const px = L.halfW - 0.03 * S;
        const pz = -L.halfL + 0.045 * S;
        const poleBaseY = L.deckY - L.frameH * 0.5;
        const poleH = 1.38 * S;
        const poleGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.45, 0], [L.rPole * 1.45, 0.12 * S],
            [L.rPole, 0.13 * S], [L.rPole, 0.78 * S],
            [L.rPole * 1.35, 0.79 * S], [L.rPole * 1.35, 0.84 * S],
            [L.rPole * 0.78, 0.85 * S], [L.rPole * 0.78, poleH], [0, poleH]
        ], 10);
        const ivPole = markNamedPart(makeMesh('bed_iv_pole', poleGeo, matSteel));
        ivPole.position.set(px, poleBaseY, pz);
        animGroup.add(ivPole);
        poleGeo.dispose();

        const topY = poleBaseY + poleH;
        for (const sgn of [-1, 1]) {
            const hookPts = [
                [px, topY - 0.02 * S, pz],
                [px + sgn * 0.09 * S, topY + 0.03 * S, pz],
                [px + sgn * 0.13 * S, topY - 0.02 * S, pz],
                [px + sgn * 0.11 * S, topY - 0.055 * S, pz]
            ];
            const hook = makeMesh(`bed_iv_hook_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hookPts, 0.006 * S, 10, 6), matSteel);
            animGroup.add(hook);
        }
        const bagX = px + 0.115 * S;
        const bagY = topY - 0.16 * S;
        const ivBag = markNamedPart(makeMesh('bed_iv_saline_bag', makeRoundedBox(0.085 * S, 0.16 * S, 0.038 * S, 0.016 * S, 2, 2.3), matIvBag, false));
        ivBag.position.set(bagX, bagY, pz);
        const ivFluid = makeMesh('bed_iv_saline_fluid', makeRoundedBox(0.068 * S, 0.095 * S, 0.024 * S, 0.010 * S, 2, 2.3), matIvFluid, false);
        ivFluid.position.set(bagX, bagY - 0.020 * S, pz);
        animGroup.add(ivBag, ivFluid);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.deckY + 0.02 * S, 0.10 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, L.deckY + 0.02 * S, 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', backrestOff, [0, 0.02 * S, -L.backLen * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_bed_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}