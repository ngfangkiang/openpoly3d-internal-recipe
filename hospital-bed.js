// Asset: hospital_bed | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical articulated hospital bed with motorized backrest tilt, folding side guard rails,
// under-bed linen slide tray, telescoping lift piston, and optional IV drip stand.

export const meta = {
    id: 'hospital_bed',
    name: 'Clinical Hospital Bed',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hospital_bed', 'articulated_backrest', 'foldable_side_rails', 'underbed_drawer'],
    sceneTags: ['hospital', 'bed', 'clinic', 'medical', 'icu', 'furniture', 'clinical_lab_pro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'pediatric_sky', 'icu_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.10, min: 1.90, max: 2.30, step: 0.10 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Ward Bed',
            values: { colorway: 'clinical_white', accentColor: '', bedLength: 2.10, hasIvPole: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pediatric Flat',
            values: { colorway: 'pediatric_sky', accentColor: '', bedLength: 1.90, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'ICU Elevated Full Kit',
            values: { colorway: 'icu_graphite', accentColor: '', bedLength: 2.30, hasIvPole: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Ward Monitor',
            values: { colorway: 'icu_graphite', accentColor: '#00E5FF', bedLength: 2.10, hasIvPole: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Recovery Ward Clean',
            values: { colorway: 'pediatric_sky', accentColor: '#3B8C5A', bedLength: 2.20, hasIvPole: false, openAmount: 0.15, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medical_iv_monitor_cart', 'hospital_overbed_table', 'clinical_supply_cabinet', 'emergency_defibrillator_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'pediatric_sky', 'icu_graphite'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.90, 2.30, 2.10);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasIvPole, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: {
            shell: '#ECEFF4', trim: '#2F6FD6', mattress: '#DCE8F2', blanket: '#5B9BD5',
            pillow: '#F7FAFC', steel: '#B8C4D0', frame: '#3A414A', rubber: '#2B3038',
            fluid: '#7CE4FF', glow: '#00E5FF'
        },
        pediatric_sky: {
            shell: '#F4F7FA', trim: '#3B8C5A', mattress: '#E3F2EC', blanket: '#6CC4A1',
            pillow: '#FFF8EC', steel: '#C2CDD8', frame: '#45505C', rubber: '#323842',
            fluid: '#90F0D4', glow: '#38F2B0'
        },
        icu_graphite: {
            shell: '#D6DCE5', trim: '#C93B4B', mattress: '#CBD4DF', blanket: '#4A5B70',
            pillow: '#EEF2F7', steel: '#B0BCC8', frame: '#282E36', rubber: '#1F242B',
            fluid: '#70DCFF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const trimHex = resolveHex(accentColor, pal.trim);
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedL = bedLength * S;
    const halfL = bedL * 0.5;
    const bedW = 0.96 * S;
    const halfW = bedW * 0.5;
    const rWheel = 0.062 * S;
    const baseY = 0.165 * S;
    const deckY = 0.405 * S;
    const deckH = 0.052 * S;
    const mattressH = 0.092 * S;
    const mattressTopY = deckY + deckH * 0.5 + mattressH - 0.006 * S;
    const boardThick = 0.056 * S;
    const headBoardZ = -halfL + boardThick * 0.5 + 0.02 * S;
    const footBoardZ = halfL - boardThick * 0.5 - 0.02 * S;
    const deckSpanL = footBoardZ - headBoardZ - boardThick - 0.03 * S;
    const hingeZ = headBoardZ + boardThick * 0.5 + deckSpanL * 0.40;
    const backLen = (hingeZ - (headBoardZ + boardThick * 0.5 + 0.024 * S));
    const lowerLen = (footBoardZ - boardThick * 0.5 - 0.022 * S) - hingeZ;

    const L = strictLayout({
        S, bedL, halfL, bedW, halfW,
        rWheel, wheelW: 0.036 * S,
        baseY, baseH: 0.068 * S,
        deckY, deckH,
        mattressW: bedW - 0.09 * S, mattressH, mattressTopY,
        boardThick, headBoardZ, footBoardZ,
        headBoardH: 0.56 * S, footBoardH: 0.44 * S,
        deckSpanL, hingeZ, backLen, lowerLen,
        casterX: halfW - 0.13 * S,
        casterZ: halfL - 0.24 * S,
        railLen: deckSpanL * 0.54,
        railH: 0.27 * S,
        drawerW: 0.52 * S, drawerH: 0.115 * S, drawerD: 0.44 * S, drawerStroke: 0.26 * S,
        rPole: 0.014 * S, rBumper: 0.044 * S,
        maxTiltRad: 58 * Math.PI / 180,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_bed_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: 'none'
    });
    const matTrim = makeMat('mat_bed_trim', 'secondary_trim', {
        color: trimHex, roughness: 0.42, metalness: 0.06, weathering: 'none'
    });
    const matMattress = makeMat('mat_bed_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_bed_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_bed_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_bed_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_bed_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72
    });
    const matRubber = makeMat('mat_bed_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_iv_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFluid = makeMat('mat_iv_fluid', 'primary_surface', {
        color: pal.fluid, roughness: 0.14, metalness: 0.05
    });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matControlDecal = makeCanvasDecal('decal_bed_control', (ctx, w, h) => {
        ctx.fillStyle = '#15202B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B4257';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = '#0D1720';
        ctx.fillRect(24, 24, w * 0.56, h - 48);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        const midY = h * 0.52;
        ctx.moveTo(34, midY);
        ctx.lineTo(82, midY);
        ctx.lineTo(98, midY - 14);
        ctx.lineTo(114, midY + 10);
        ctx.lineTo(128, midY - 62);
        ctx.lineTo(144, midY + 42);
        ctx.lineTo(160, midY);
        ctx.lineTo(205, midY);
        ctx.lineTo(220, midY - 22);
        ctx.lineTo(238, midY);
        ctx.lineTo(295, midY);
        ctx.stroke();

        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HR 72 BPM', 36, 62, 160);
        ctx.fillStyle = '#52F2A8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SpO2 99%', 36, h - 40, 150);

        const bx = w * 0.64;
        const btnColors = ['#2F6FD6', '#3B8C5A', '#D4A24C', '#C93B4B'];
        const btnLabels = ['HEAD +', 'HEAD -', 'LOCK', 'CALL'];
        for (let i = 0; i < 4; i++) {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const x = bx + col * 84;
            const y = 30 + row * 98;
            ctx.fillStyle = btnColors[i];
            ctx.fillRect(x, y, 72, 82);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 16px sans-serif';
            ctx.fillText(btnLabels[i], x + 8, y + 48, 56);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.20,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.20,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
    });

    const matRearBadge = makeCanvasDecal('decal_bed_rear_badge', (ctx, w, h) => {
        ctx.fillStyle = '#E8EDF2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(16, 16, w - 32, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('MED-CARE PRO 400', 28, 48, w - 56);
        ctx.fillStyle = '#282E36';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('MAX LOAD: 250 KG', 28, 96, w - 56);
        ctx.fillText('AC 240V · IPX4 SEALED', 28, 128, w - 56);
    }, { width: 256, height: 160, transparent: false, roughness: 0.34, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const tHex = rHex(applied.accentColor, p.trim);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_shell) matByName.mat_bed_shell.color.set(p.shell);
        if (matByName.mat_bed_trim) matByName.mat_bed_trim.color.set(tHex);
        if (matByName.mat_bed_mattress) matByName.mat_bed_mattress.color.set(p.mattress);
        if (matByName.mat_bed_blanket) matByName.mat_bed_blanket.color.set(p.blanket);
        if (matByName.mat_bed_pillow) matByName.mat_bed_pillow.color.set(p.pillow);
        if (matByName.mat_bed_steel) matByName.mat_bed_steel.color.set(p.steel);
        if (matByName.mat_bed_frame) matByName.mat_bed_frame.color.set(p.frame);
        if (matByName.mat_iv_fluid) matByName.mat_iv_fluid.color.set(p.fluid);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bed_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_bed_glow, gHex, 1.55);
        }
    });

    // 1. Undercarriage: 4 Locking Medical Casters + H-Frame Shroud + Dual Lift Columns
    const wheelGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.90, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.32], [L.rWheel, L.wheelW * 0.32],
        [L.rWheel * 0.90, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56], [L.rWheel * 0.48, -L.wheelW * 0.56],
        [L.rWheel * 0.48, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], 10);
    const forkGeo = makeRoundedBox(L.wheelW + 0.026 * S, 0.082 * S, 0.072 * S, 0.010 * S, 2, 2.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.casterX;
            const cz = sz * L.casterZ;
            const wheel = markNamedPart(makeMesh(`bed_caster_wheel_${tag}`, wheelGeo, matRubber));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(cx, L.rWheel, cz);
            const hub = makeMesh(`bed_caster_hub_${tag}`, hubGeo, matSteel);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rWheel, cz);
            const fork = makeMesh(`bed_caster_fork_${tag}`, forkGeo, matFrame);
            fork.position.set(cx, L.rWheel + 0.056 * S, cz);
            animGroup.add(wheel, hub, fork);
        }
        const sideBeam = makeMesh(`bed_base_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.088 * S, L.baseH, L.casterZ * 2 + 0.09 * S, 0.016 * S, 2, L.smooth), matShell);
        sideBeam.position.set(sx * L.casterX, L.baseY, 0);
        animGroup.add(sideBeam);
    }
    wheelGeo.dispose();
    hubGeo.dispose();
    forkGeo.dispose();

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const brakeBar = makeMesh(`bed_brake_bar_${tag}`, makeRoundedBox(L.casterX * 1.92, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.5), matTrim);
        brakeBar.position.set(0, L.rWheel + 0.038 * S, sz * (L.casterZ + 0.045 * S));
        animGroup.add(brakeBar);
    }

    const baseCore = markNamedPart(makeMesh('bed_base_shroud', makeRoundedBox(L.casterX * 1.88, L.baseH * 1.15, L.casterZ * 1.25, 0.022 * S, 2, L.smooth), matShell));
    baseCore.position.set(0, L.baseY + 0.008 * S, 0);
    const batteryBox = makeMesh('bed_power_module', makeRecessedPanel(L.casterX * 1.10, 0.086 * S, 0.38 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matFrame);
    batteryBox.position.set(0, L.baseY + 0.045 * S, -L.casterZ * 0.42);
    const nightStrip = makeMesh('bed_night_guide_led', makeRoundedBox(L.casterX * 1.30, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGlow, false);
    nightStrip.position.set(0, L.baseY - L.baseH * 0.46, L.casterZ * 0.56);
    animGroup.add(baseCore, batteryBox, nightStrip);

    const colOuterGeo = makeRoundedBox(0.115 * S, 0.145 * S, 0.135 * S, 0.016 * S, 2, 2.5);
    const colInnerGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.16 * S], [0, 0.16 * S]], 12);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const colZ = sz * (L.casterZ * 0.44);
        const outer = makeMesh(`bed_lift_col_${tag}`, colOuterGeo, matFrame);
        outer.position.set(0, L.baseY + 0.088 * S, colZ);
        const inner = makeMesh(`bed_lift_piston_${tag}`, colInnerGeo, matSteel);
        inner.position.set(0, L.baseY + 0.135 * S, colZ);
        animGroup.add(outer, inner);
    }
    colOuterGeo.dispose();
    colInnerGeo.dispose();

    // 2. Main Deck Frame + 4 Corner Wall-Roller Bumpers + Lower Mattress & Blanket
    const deckFrame = markNamedPart(makeMesh('bed_deck_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.deckH, L.bedL - 0.06 * S, 0.016 * S, 2, L.smooth)), matFrame));
    deckFrame.position.set(0, L.deckY, 0);
    animGroup.add(deckFrame);

    const bumperGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rBumper, -0.018 * S], [L.rBumper, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`bed_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
            bumper.position.set(sx * (L.halfW - 0.01 * S), L.deckY, sz * (L.halfL - 0.035 * S));
            animGroup.add(bumper);
        }
    }
    bumperGeo.dispose();

    const lowerCenterZ = L.hingeZ + L.lowerLen * 0.5 + 0.008 * S;
    const lowerPan = makeMesh('bed_lower_deck_pan', makeRoundedBox(L.mattressW + 0.02 * S, 0.022 * S, L.lowerLen - 0.01 * S, 0.006 * S, 1, 2.5), matSteel);
    lowerPan.position.set(0, L.deckY + L.deckH * 0.5 + 0.004 * S, lowerCenterZ);
    const lowerMattress = markNamedPart(makeMesh('bed_mattress_lower', makeRoundedBox(L.mattressW, L.mattressH, L.lowerLen - 0.015 * S, 0.040 * S, 3, 2.2), matMattress));
    lowerMattress.position.set(0, L.deckY + L.deckH * 0.5 + L.mattressH * 0.5, lowerCenterZ);
    animGroup.add(lowerPan, lowerMattress);

    const blanketLen = L.lowerLen * 0.52;
    const blanketZ = lowerCenterZ + L.lowerLen * 0.21;
    const blanket = markNamedPart(makeMesh('bed_folded_blanket', makeRoundedBox(L.mattressW + 0.024 * S, 0.044 * S, blanketLen, 0.020 * S, 2, 2.2), matBlanket));
    blanket.position.set(0, L.mattressTopY + 0.006 * S, blanketZ);
    const blanketCuff = makeMesh('bed_blanket_cuff', makeRoundedBox(L.mattressW + 0.030 * S, 0.026 * S, 0.095 * S, 0.012 * S, 2, 2.2), matPillow);
    blanketCuff.position.set(0, L.mattressTopY + 0.020 * S, blanketZ - blanketLen * 0.42);
    animGroup.add(blanket, blanketCuff);

    // 3. Articulated Backrest Pivot + Upper Mattress + Pillow + Telescoping Actuator Piston
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.deckY + L.deckH * 0.5, L.hingeZ], {
        role: 'backrest_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 68] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [openAmount * L.maxTiltRad, 0, 0] });

    const backPan = markNamedPart(makeMesh('bed_backrest_pan', makeRoundedBox(L.mattressW + 0.02 * S, 0.024 * S, L.backLen, 0.006 * S, 1, 2.5), matSteel));
    backPan.position.set(0, 0.006 * S, -L.backLen * 0.5 - 0.008 * S);
    const backMattress = markNamedPart(makeMesh('bed_mattress_upper', makeRoundedBox(L.mattressW, L.mattressH, L.backLen - 0.01 * S, 0.040 * S, 3, 2.2), matMattress));
    backMattress.position.set(0, L.mattressH * 0.5, -L.backLen * 0.5 - 0.008 * S);
    const pillow = markNamedPart(makeMesh('bed_patient_pillow', makeRoundedBox(L.mattressW * 0.66, 0.088 * S, 0.34 * S, 0.042 * S, 3, 2.15), matPillow));
    pillow.position.set(0.01 * S, L.mattressH + 0.030 * S, -L.backLen * 0.72);
    pillow.rotation.set(0.04, (rand() - 0.5) * 0.05, 0);
    backrestOff.add(backPan, backMattress, pillow);

    buildTelescopingPiston(
        'backrest_actuator',
        animGroup, [0, L.deckY - 0.045 * S, L.hingeZ - 0.06 * S],
        backrestOff, [0, -0.006 * S, -L.backLen * 0.52],
        [0.020 * S, 0.012 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.018 * S, maxStrokeRatio: 1.85 }
    );

    // 4. Headboard (-Z, Back-3/4 Detail) & Footboard (+Z, Hero Front Control Panel)
    const postGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.22 * S], [0, 0.22 * S]], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.halfW - 0.14 * S);
        const hPost = makeMesh(`bed_head_post_${tag}`, postGeo, matSteel);
        hPost.position.set(px, L.deckY - 0.01 * S, L.headBoardZ);
        const fPost = makeMesh(`bed_foot_post_${tag}`, postGeo, matSteel);
        fPost.position.set(px, L.deckY - 0.01 * S, L.footBoardZ);
        animGroup.add(hPost, fPost);
    }
    postGeo.dispose();

    const headBoardY = L.deckY + L.headBoardH * 0.5 + 0.03 * S;
    const headBoard = markNamedPart(makeMesh('bed_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, L.headBoardH, L.boardThick, 0.024 * S, 2, L.smooth)), matShell));
    headBoard.position.set(0, headBoardY, L.headBoardZ);
    const headTrim = makeMesh('bed_headboard_trim', makeRoundedBox(L.bedW - 0.16 * S, 0.075 * S, L.boardThick + 0.012 * S, 0.016 * S, 2, 2.5), matTrim);
    headTrim.position.set(0, headBoardY + L.headBoardH * 0.30, L.headBoardZ);
    const rearService = makeMesh('bed_headboard_rear_service', makeRecessedPanel(L.bedW * 0.56, L.headBoardH * 0.44, 0.024 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matFrame);
    rearService.position.set(0, headBoardY - 0.04 * S, L.headBoardZ - L.boardThick * 0.5 - 0.004 * S);
    animGroup.add(headBoard, headTrim, rearService);

    const rearBadgeHost = makeMesh('bed_rear_badge_plate', makeRoundedBox(0.24 * S, 0.14 * S, 0.010 * S, 0.004 * S, 1, 2.5), matSteel);
    mountOnBounds(rearBadgeHost, rearService, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bed_rear_badge_decal', rearBadgeHost, matRearBadge, [0.22 * S, 0.125 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sx of [-1, 1]) {
        const wallStop = makeMesh(`bed_head_wallstop_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.036 * S, 0.014 * S, 2, 2.4), matRubber);
        wallStop.position.set(sx * (L.halfW - 0.12 * S), headBoardY - L.headBoardH * 0.25, L.headBoardZ - L.boardThick * 0.5 - 0.014 * S);
        animGroup.add(wallStop);
    }

    const footBoardY = L.deckY + L.footBoardH * 0.5 + 0.03 * S;
    const footBoard = markNamedPart(makeMesh('bed_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, L.footBoardH, L.boardThick, 0.024 * S, 2, L.smooth)), matShell));
    footBoard.position.set(0, footBoardY, L.footBoardZ);
    const footTrim = makeMesh('bed_footboard_trim', makeRoundedBox(L.bedW - 0.16 * S, 0.062 * S, L.boardThick + 0.012 * S, 0.014 * S, 2, 2.5), matTrim);
    footTrim.position.set(0, footBoardY + L.footBoardH * 0.30, L.footBoardZ);
    animGroup.add(footBoard, footTrim);

    const ctrlBezel = markNamedPart(makeMesh('bed_control_panel_bezel', makeRoundedBox(0.38 * S, 0.20 * S, 0.022 * S, 0.008 * S, 2, 2.5), matFrame));
    mountOnBounds(ctrlBezel, footBoard, '+z', 0.004 * S, [-0.14 * S, -0.02 * S, 0], animGroup);
    mountSurfaceDecal('bed_control_panel_decal', ctrlBezel, matControlDecal, [0.34 * S, 0.17 * S], { face: '+z', surfaceOffset: 0.0045 });

    const statusLed = makeMesh('bed_foot_status_led', makeRoundedBox(0.065 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
    mountOnBounds(statusLed, footBoard, '+z', 0.002 * S, [-0.14 * S, 0.105 * S, 0], animGroup);

    const chartPocket = makeMesh('bed_chart_pocket', makeRecessedPanel(0.24 * S, 0.18 * S, 0.036 * S, 0.014 * S, 0.14 * S, 0.005 * S, { upAxis: '+y' }), matSteel);
    mountOnBounds(chartPocket, footBoard, '+z', 0.004 * S, [0.22 * S, -0.02 * S, 0], animGroup);
    const chartSheet = makeMesh('bed_chart_clipboard', makeRoundedBox(0.18 * S, 0.21 * S, 0.008 * S, 0.003 * S, 1, 2.5), matPillow);
    chartSheet.position.set(chartPocket.position.x, chartPocket.position.y + 0.045 * S, chartPocket.position.z);
    chartSheet.rotation.z = -0.03;
    animGroup.add(chartSheet);

    // 5. Articulated Split Side Guard Rails (Left +X & Right -X)
    const railZCenter = L.hingeZ - 0.04 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup, [sgn * (L.halfW + 0.012 * S), L.deckY + 0.01 * S, railZCenter], {
            role: 'safety_rail_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-95, 0] : [0, 95] }, defaultOpenRatio: 0
        }));
        const railOff = makeOffsetGroup(railPivot, `rail_${tag}_offset`, { rot: [0, 0, 0] });

        const railTop = markNamedPart(makeMesh(`bed_rail_top_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, L.railLen, 0.018 * S, 2, L.smooth)), matShell));
        railTop.position.set(sgn * 0.018 * S, L.railH, 0);
        const railMid = makeMesh(`bed_rail_bar_${tag}`, makeRoundedBox(0.024 * S, 0.034 * S, L.railLen - 0.06 * S, 0.010 * S, 1, 2.5), matSteel);
        railMid.position.set(sgn * 0.018 * S, L.railH * 0.52, 0);
        const railLatch = makeMesh(`bed_rail_latch_${tag}`, makeRoundedBox(0.042 * S, 0.046 * S, 0.11 * S, 0.010 * S, 1, 2.5), matTrim);
        railLatch.position.set(sgn * 0.020 * S, L.railH - 0.008 * S, L.railLen * 0.26);
        railOff.add(railTop, railMid, railLatch);

        for (const pz of [-0.36, 0.36]) {
            makeStrutBetween(`bed_rail_strut_${tag}_${pz > 0 ? 'f' : 'b'}`,
                [0, 0, pz * L.railLen],
                [sgn * 0.018 * S, L.railH, pz * L.railLen],
                0.013 * S, matSteel, { parent: railOff, embed: 0.015 * S }
            );
            const knuckle = makeMesh(`bed_rail_knuckle_${tag}_${pz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.042 * S, 0.042 * S, 0.048 * S, 0.010 * S, 1, 2.5), matFrame);
            knuckle.position.set(0, 0, pz * L.railLen);
            railOff.add(knuckle);
        }
    }

    // 6. Under-Bed Sliding Linen Tray (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_linen_pivot', animGroup, [0, L.deckY - L.deckH * 0.5 - L.drawerH * 0.5 - 0.008 * S, L.footBoardZ - 0.05 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.4
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_linen_offset', { pos: [0, 0, openAmount * 0.4 * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bed_linen_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matShell));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('bed_linen_drawer_front', makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.008 * S, 2, 2.5), matShell);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerHandle = makeMesh('bed_linen_drawer_handle', makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteel);
    drawerHandle.position.set(0, 0, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle);

    // 7. Optional Telescoping IV Drip Stand & Saline Bag (Hero Asymmetry on Rear-Left +X/-Z)
    if (hasIvPole) {
        const ivGroup = makeGroup('bed_iv_assembly');
        const ivX = L.halfW + 0.018 * S;
        const ivZ = L.headBoardZ + 0.08 * S;
        const poleBaseY = L.deckY - 0.02 * S;
        const poleTopY = L.deckY + 1.34 * S;

        const clampBox = makeMesh('bed_iv_clamp', makeRoundedBox(0.068 * S, 0.085 * S, 0.068 * S, 0.012 * S, 2, 2.5), matFrame);
        clampBox.position.set(ivX - 0.012 * S, L.deckY, ivZ);
        ivGroup.add(clampBox);

        const poleGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.25, 0], [L.rPole * 1.25, 0.68 * S],
            [L.rPole * 0.85, 0.70 * S], [L.rPole * 0.85, poleTopY - poleBaseY],
            [0, poleTopY - poleBaseY]
        ], 10);
        const poleMesh = markNamedPart(makeMesh('bed_iv_pole', poleGeo, matSteel));
        poleMesh.position.set(ivX, poleBaseY, ivZ);
        poleGeo.dispose();

        const collar = makeMesh('bed_iv_collar', makeLatheProfile([[0, 0], [L.rPole * 1.85, 0], [L.rPole * 1.85, 0.048 * S], [0, 0.048 * S]], 10), matTrim);
        collar.position.set(ivX, poleBaseY + 0.66 * S, ivZ);
        ivGroup.add(poleMesh, collar);

        for (const sgn of [-1, 1]) {
            const hookPts = [
                [ivX, poleTopY - 0.01 * S, ivZ],
                [ivX + sgn * 0.055 * S, poleTopY + 0.028 * S, ivZ],
                [ivX + sgn * 0.115 * S, poleTopY + 0.010 * S, ivZ],
                [ivX + sgn * 0.125 * S, poleTopY - 0.036 * S, ivZ],
                [ivX + sgn * 0.095 * S, poleTopY - 0.048 * S, ivZ]
            ];
            const hook = makeMesh(`bed_iv_hook_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hookPts, 0.006 * S, 10, 6), matSteel);
            ivGroup.add(hook);
        }

        const bagX = ivX - 0.108 * S;
        const bagY = poleTopY - 0.175 * S;
        const ivBagOuter = markNamedPart(makeMesh('bed_iv_saline_bag', makeRoundedBox(0.092 * S, 0.165 * S, 0.044 * S, 0.018 * S, 2, 2.2), matGlass, false));
        ivBagOuter.position.set(bagX, bagY, ivZ);
        const ivFluid = makeMesh('bed_iv_saline_fluid', makeRoundedBox(0.074 * S, 0.110 * S, 0.030 * S, 0.012 * S, 2, 2.2), matFluid);
        ivFluid.position.set(bagX, bagY - 0.016 * S, ivZ);
        const dripChamber = makeMesh('bed_iv_drip_chamber', makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.055 * S], [0, 0.055 * S]], 8), matGlass, false);
        dripChamber.position.set(bagX, bagY - 0.125 * S, ivZ);
        const tubePts = [
            [bagX, bagY - 0.12 * S, ivZ],
            [bagX - 0.02 * S, bagY - 0.34 * S, ivZ + 0.08 * S],
            [ivX - 0.06 * S, L.mattressTopY + 0.24 * S, ivZ + 0.24 * S],
            [L.halfW - 0.04 * S, L.mattressTopY + 0.12 * S, ivZ + 0.36 * S]
        ];
        const ivTube = makeMesh('bed_iv_tubing', makeTaperedTube(tubePts, 0.0045 * S, 12, 6), matFluid);
        ivGroup.add(ivBagOuter, ivFluid, dripChamber, ivTube);
        animGroup.add(ivGroup);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.mattressTopY + 0.028 * S, blanketZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_bed_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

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