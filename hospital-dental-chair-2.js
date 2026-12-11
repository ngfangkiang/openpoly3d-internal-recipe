// Asset: hospital_dental_chair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (+Z front)
// Features: Reclining backrest/legrest, hydraulic pedestal, cuspidor unit, sliding instrument tray, overhead lamp, 512px telemetry screen.

export const meta = {
    id: 'hospital_dental_chair',
    name: 'Hospital Dental Chair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'medical_workstation', 'reclining_chair', 'articulated_lamp', 'instrument_tray'],
    sceneTags: ['dental_chair', 'hospital', 'clinic', 'medical', 'chair', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_mint', options: ['clinical_mint', 'pediatric_sky', 'surgical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chairWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.56, max: 0.72, step: 0.04 },
        hasDentalUnit: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Mint Unit', values: { colorway: 'clinical_mint', accentColor: '', chairWidth: 0.62, hasDentalUnit: true, reclineAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Exam Chair', values: { colorway: 'pediatric_sky', accentColor: '', chairWidth: 0.56, hasDentalUnit: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Reclined Surgical Rig', values: { colorway: 'surgical_slate', accentColor: '', chairWidth: 0.72, hasDentalUnit: true, reclineAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Procedure Light', values: { colorway: 'clinical_mint', accentColor: '#00E5FF', chairWidth: 0.66, hasDentalUnit: true, reclineAmount: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Recliner', values: { colorway: 'pediatric_sky', accentColor: '#FF9E2C', chairWidth: 0.68, hasDentalUnit: false, reclineAmount: 0.60, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_rolling_cart', 'clinic_xray_lightbox', 'hospital_exam_stool', 'medical_autoclave_sterilizer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_mint', 'pediatric_sky', 'surgical_slate'], 'clinical_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chairWidth = clamp(options.chairWidth, 0.56, 0.72, 0.62);
    const hasDentalUnit = options.hasDentalUnit !== undefined ? Boolean(options.hasDentalUnit) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chairWidth, hasDentalUnit, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_mint: { shell: '#F2F6F9', upholstery: '#3EB49E', trim: '#D6E2EA', frame: '#3A434E', steel: '#C8D3DC', rubber: '#2D333B', glow: '#00E5FF' },
        pediatric_sky: { shell: '#F7F8FA', upholstery: '#3D8CE0', trim: '#DCE8F5', frame: '#44505E', steel: '#CBD5DF', rubber: '#333A44', glow: '#5CE1FF' },
        surgical_slate: { shell: '#E2E7EC', upholstery: '#4C5A6B', trim: '#B8C4D0', frame: '#262C34', steel: '#BCC8D4', rubber: '#22272E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const L = strictLayout({
        S,
        seatW: chairWidth * S,
        seatD: 0.56 * S,
        seatY: 0.48 * S,
        seatThick: 0.105 * S,
        baseW: 0.56 * S,
        baseD: 0.88 * S,
        baseH: 0.075 * S,
        backW: (chairWidth * 0.90) * S,
        backH: 0.66 * S,
        backThick: 0.088 * S,
        legW: (chairWidth * 0.86) * S,
        legLen: 0.42 * S,
        legThick: 0.082 * S,
        cuspX: (chairWidth * 0.5 + 0.24) * S,
        cuspZ: 0.02 * S,
        cuspW: 0.28 * S,
        cuspH: 0.68 * S,
        cuspD: 0.42 * S,
        postTopY: 1.56 * S,
        trayW: 0.44 * S,
        trayD: 0.30 * S,
        trayStroke: 0.14 * S
    });

    const matShell = makeMat('mat_chair_shell', 'primary_surface', { color: pal.shell, roughness: 0.36, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matUpholstery = makeMat('mat_chair_upholstery', 'cloth_accent', { color: pal.upholstery, roughness: 0.72, metalness: 0.02, microKind: 'leather' });
    const matTrim = makeMat('mat_chair_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.08 });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', { color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82 });
    const matSteel = makeMat('mat_chair_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matCeramic = makeMat('mat_spittoon_ceramic', 'stone_mineral', { color: '#F6FAFC', roughness: 0.16, metalness: 0.04 });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', { color: '#DCF4FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalConsole = makeCanvasDecal('mat_dental_console_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0F1B26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A52';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('DENTAL UNIT OS', 28, 48, w - 56);
        ctx.fillStyle = '#6CE5B1';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('RPM 320K  |  H2O OK', 28, 84, w - 56);
        for (let i = 0; i < 6; i++) {
            const bx = 28 + i * 76;
            ctx.fillStyle = i < 4 ? '#1B3A4B' : '#142A38';
            ctx.fillRect(bx, 110, 64, 54);
            ctx.strokeStyle = i === 1 ? '#00E5FF' : '#35607A';
            ctx.lineWidth = 3;
            ctx.strokeRect(bx, 110, 64, 54);
            ctx.fillStyle = '#E6F7FF';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText(`M${i + 1}`, bx + 16, 144, 40);
        }
        ctx.fillStyle = '#183040';
        ctx.fillRect(28, 186, w - 56, 26);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(28, 186, (w - 56) * 0.72, 26);
        ctx.fillStyle = '#9BC2D6';
        ctx.font = '18px monospace';
        ctx.fillText('LAMP 72%   CHAIR MEM-2', 28, 240, w - 56);
    }, { width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05, emissive: '#66E8FF', emissiveIntensity: nightMode ? 0.85 : 0.25, dayEmissive: '#66E8FF', dayEmissiveIntensity: 0.25, nightEmissive: '#66E8FF', nightEmissiveIntensity: 0.85 });

    const decalXray = makeCanvasDecal('mat_dental_xray_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0B131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A4E6E';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#A8D8F0';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.30, 0.2, Math.PI - 0.2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.58, w * 0.28, Math.PI + 0.2, Math.PI * 2 - 0.2);
        ctx.stroke();
        ctx.fillStyle = '#D8F2FF';
        for (let i = -3; i <= 3; i++) {
            const tx = w * 0.5 + i * 24;
            ctx.fillRect(tx - 7, h * 0.36, 14, 24);
            ctx.fillRect(tx - 7, h * 0.56, 14, 24);
        }
        ctx.fillStyle = '#5CE1FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('PANORAMIC SCAN', 24, 38, w - 48);
    }, { width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.05, emissive: '#7CE6FF', emissiveIntensity: nightMode ? 0.90 : 0.22, dayEmissive: '#7CE6FF', dayEmissiveIntensity: 0.22, nightEmissive: '#7CE6FF', nightEmissiveIntensity: 0.90 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_upholstery) matByName.mat_chair_upholstery.color.set(p.upholstery);
        if (matByName.mat_chair_trim) matByName.mat_chair_trim.color.set(p.trim);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_steel) matByName.mat_chair_steel.color.set(p.steel);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.28);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // 1. Heavy Floor Base, Hydraulic Lift Column & Foot Control Pedal
    const baseGroup = makeGroup('dental_base_group');
    animGroup.add(baseGroup);

    const basePlate = markNamedPart(makeMesh('dental_base_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth)), matFrame));
    basePlate.position.set(0, L.baseH * 0.5, -0.05 * S);
    const baseShell = makeMesh('dental_base_cover', makeRoundedBox(L.baseW - 0.06 * S, 0.055 * S, L.baseD - 0.08 * S, 0.022 * S, 2, smooth), matShell);
    baseShell.position.set(0, L.baseH + 0.022 * S, -0.06 * S);
    const rearServiceBox = markNamedPart(makeMesh('dental_rear_junction_box', makeRecessedPanel(0.30 * S, 0.16 * S, 0.18 * S, 0.02 * S, 0.016 * S, 0.008 * S, { face: '-z' }), matShell));
    rearServiceBox.position.set(0, L.baseH + 0.08 * S, -L.baseD * 0.5 + 0.06 * S);
    baseGroup.add(basePlate, baseShell, rearServiceBox);

    const bellowsPts = [[0, 0]];
    const bellowsH = 0.28 * S;
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const rad = (i % 2 === 0 ? 0.095 : 0.072) * S;
        bellowsPts.push([rad, t * bellowsH]);
    }
    bellowsPts.push([0, bellowsH]);
    const bellowsGeo = makeLatheProfile(bellowsPts, 14);
    const liftBellows = markNamedPart(makeMesh('dental_lift_bellows', bellowsGeo, matRubber));
    liftBellows.position.set(0, L.baseH + 0.03 * S, -0.10 * S);
    baseGroup.add(liftBellows);
    bellowsGeo.dispose();

    makeStrutBetween('dental_lift_arm_l', [0.11 * S, L.baseH + 0.04 * S, -0.22 * S], [0.11 * S, L.seatY - 0.09 * S, 0.06 * S], 0.028 * S, matFrame, { parent: baseGroup, embed: 0.02 * S });
    makeStrutBetween('dental_lift_arm_r', [-0.11 * S, L.baseH + 0.04 * S, -0.22 * S], [-0.11 * S, L.seatY - 0.09 * S, 0.06 * S], 0.028 * S, matFrame, { parent: baseGroup, embed: 0.02 * S });
    makeStrutBetween('dental_lift_ram', [0, L.baseH + 0.04 * S, -0.30 * S], [0, L.seatY - 0.10 * S, -0.02 * S], [0.024 * S, 0.018 * S], matSteel, { parent: baseGroup, embed: 0.02 * S });

    // Foot control pedal anchored with umbilical cable on right side (-X)
    const pedalX = -L.baseW * 0.5 - 0.18 * S, pedalZ = -0.26 * S;
    const pedalGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.092 * S, 0.028 * S], [0.065 * S, 0.042 * S], [0, 0.042 * S]], 14);
    const footPedal = markNamedPart(makeMesh('dental_foot_pedal', pedalGeo, matFrame));
    footPedal.position.set(pedalX, 0, pedalZ);
    const pedalPad = makeMesh('dental_pedal_button', makeRoundedBox(0.08 * S, 0.018 * S, 0.08 * S, 0.008 * S, 1, 2.5), matSteel);
    pedalPad.position.set(pedalX, 0.044 * S, pedalZ);
    const pedalCableGeo = makeTaperedTube([
        [-L.baseW * 0.42, 0.03 * S, -0.32 * S],
        [pedalX * 0.65, 0.018 * S, -0.34 * S],
        [pedalX, 0.018 * S, pedalZ]
    ], 0.010 * S, 12, 8);
    const pedalCable = makeMesh('dental_pedal_cable', pedalCableGeo, matRubber);
    baseGroup.add(footPedal, pedalPad, pedalCable);
    pedalGeo.dispose(); pedalCableGeo.dispose();

    // 2. Seat Chassis, Contoured Cushion & Sculpted Armrests
    const seatPan = markNamedPart(makeMesh('dental_seat_pan', makeRoundedBox(L.seatW * 0.94, 0.068 * S, L.seatD * 0.94, 0.024 * S, 2, smooth), matShell));
    seatPan.position.set(0, L.seatY - L.seatThick * 0.72, 0);
    const seatCushion = markNamedPart(makeMesh('dental_seat_cushion', makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.042 * S, 3, 2.2), matUpholstery));
    seatCushion.position.set(0, L.seatY - L.seatThick * 0.45, 0.01 * S);
    animGroup.add(seatPan, seatCushion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`dental_seat_bolster_${tag}`, makeRoundedBox(0.085 * S, 0.055 * S, L.seatD * 0.86, 0.025 * S, 2, 2.2), matUpholstery);
        bolster.position.set(sgn * (L.seatW * 0.5 - 0.035 * S), L.seatY - 0.015 * S, 0.01 * S);
        animGroup.add(bolster);

        const armX = sgn * (L.seatW * 0.5 + 0.055 * S);
        const armY = L.seatY + 0.145 * S;
        makeStrutBetween(`dental_arm_bracket_${tag}`, [sgn * (L.seatW * 0.40), L.seatY - 0.07 * S, -0.10 * S], [armX, armY - 0.02 * S, -0.06 * S], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        const armShell = markNamedPart(makeMesh(`dental_armrest_${tag}`, makeRoundedBox(0.078 * S, 0.044 * S, 0.36 * S, 0.018 * S, 2, smooth), matShell));
        armShell.position.set(armX, armY, 0.04 * S);
        const armPad = makeMesh(`dental_armpad_${tag}`, makeRoundedBox(0.072 * S, 0.028 * S, 0.32 * S, 0.014 * S, 2, 2.2), matUpholstery);
        armPad.position.set(armX, armY + 0.026 * S, 0.04 * S);
        animGroup.add(armShell, armPad);
    }

    // 3. Articulated Reclining Backrest & Headrest (Zeroed Pivot + Offset Group)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.seatY - 0.03 * S, -L.seatD * 0.44], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-58, 5] }, defaultOpenRatio: reclineAmount
    }));
    const backTiltRad = -(0.22 + reclineAmount * 0.78);
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [backTiltRad, 0, 0] });

    const backShell = markNamedPart(makeMesh('dental_back_shell', makeRoundedBox(L.backW * 0.92, L.backH, 0.052 * S, 0.022 * S, { segments: 2, smoothness: smooth, taper: 0.80 }), matShell));
    backShell.position.set(0, L.backH * 0.5, -0.028 * S);
    const backCushion = markNamedPart(makeMesh('dental_back_cushion', makeRoundedBox(L.backW, L.backH * 0.96, L.backThick, 0.038 * S, { segments: 3, smoothness: 2.2, taper: 0.78 }), matUpholstery));
    backCushion.position.set(0, L.backH * 0.49, 0.018 * S);
    const backLumbar = makeMesh('dental_lumbar_pad', makeRoundedBox(L.backW * 0.82, 0.16 * S, 0.055 * S, 0.024 * S, 2, 2.2), matUpholstery);
    backLumbar.position.set(0, 0.14 * S, 0.052 * S);

    // Rear backrest detail for BACK 3/4 view (recessed panel + brushed assist handle)
    const backRearPanel = makeMesh('dental_back_service_panel', makeRecessedPanel(L.backW * 0.56, L.backH * 0.52, 0.024 * S, 0.022 * S, 0.012 * S, 0.006 * S, { face: '-z' }), matTrim);
    backRearPanel.position.set(0, L.backH * 0.48, -0.052 * S);
    makeStrutBetween('dental_back_handle_bar', [-0.14 * S, L.backH * 0.82, -0.088 * S], [0.14 * S, L.backH * 0.82, -0.088 * S], 0.012 * S, matSteel, { parent: backrestOff, embed: 0.01 * S });
    makeStrutBetween('dental_back_handle_l', [0.13 * S, L.backH * 0.82, -0.045 * S], [0.13 * S, L.backH * 0.82, -0.088 * S], 0.011 * S, matSteel, { parent: backrestOff, embed: 0.01 * S });
    makeStrutBetween('dental_back_handle_r', [-0.13 * S, L.backH * 0.82, -0.045 * S], [-0.13 * S, L.backH * 0.82, -0.088 * S], 0.011 * S, matSteel, { parent: backrestOff, embed: 0.01 * S });

    // Double-jointed headrest
    makeStrutBetween('dental_headrest_stem', [0, L.backH - 0.03 * S, -0.01 * S], [0, L.backH + 0.10 * S, 0.02 * S], 0.016 * S, matSteel, { parent: backrestOff, embed: 0.02 * S });
    const headShell = makeMesh('dental_headrest_shell', makeRoundedBox(0.22 * S, 0.14 * S, 0.036 * S, 0.014 * S, 2, smooth), matShell);
    headShell.position.set(0, L.backH + 0.14 * S, 0.016 * S);
    const headCushion = markNamedPart(makeMesh('dental_headrest_cushion', makeRoundedBox(0.24 * S, 0.15 * S, 0.072 * S, 0.032 * S, 3, 2.2), matUpholstery));
    headCushion.position.set(0, L.backH + 0.145 * S, 0.048 * S);
    backrestOff.add(backShell, backCushion, backLumbar, backRearPanel, headShell, headCushion);

    // 4. Articulated Legrest & Rubber Scuff Mat
    const legrestPivot = markNamedPart(mountPivotAtLocal('legrest_pivot', animGroup, [0, L.seatY - 0.04 * S, L.seatD * 0.44], {
        role: 'legrest_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 10] }, defaultOpenRatio: reclineAmount
    }));
    const legTiltRad = -(0.35 + reclineAmount * 0.72);
    const legrestOff = makeOffsetGroup(legrestPivot, 'legrest_tilt_offset', { rot: [legTiltRad, 0, 0] });

    const legShell = makeMesh('dental_legrest_shell', makeRoundedBox(L.legW * 0.90, L.legLen, 0.046 * S, 0.018 * S, 2, smooth), matShell);
    legShell.position.set(0, -L.legLen * 0.5, -0.018 * S);
    const legCushion = markNamedPart(makeMesh('dental_legrest_cushion', makeRoundedBox(L.legW, L.legLen * 0.94, L.legThick, 0.032 * S, 3, 2.2), matUpholstery));
    legCushion.position.set(0, -L.legLen * 0.48, 0.022 * S);
    const scuffMat = makeMesh('dental_foot_scuff_mat', makeRoundedBox(L.legW * 0.88, 0.14 * S, 0.022 * S, 0.008 * S, 1, 2.5), matRubber);
    scuffMat.position.set(0, -L.legLen + 0.08 * S, 0.056 * S);
    legrestOff.add(legShell, legCushion, scuffMat);

    // 5. Optional Side Dental Delivery Unit: Cuspidor, Sliding Instrument Tray & Overhead Operating Lamp
    let traySocketParent = animGroup;
    let traySocketPos = [0, L.seatY + 0.18 * S, 0.10 * S];
    let drawerSocketParent = animGroup;
    let drawerSocketPos = [0, L.baseH + 0.08 * S, -0.20 * S];
    let unitGroup = null;

    if (hasDentalUnit) {
        unitGroup = makeGroup('dental_unit_group');
        animGroup.add(unitGroup);

        // Structural bridge arm connecting cuspidor pedestal to floor base
        makeStrutBetween('dental_unit_bridge', [L.baseW * 0.36, L.baseH + 0.02 * S, 0.02 * S], [L.cuspX, 0.24 * S, L.cuspZ], 0.042 * S, matFrame, { parent: unitGroup, embed: 0.03 * S });

        const cuspBase = makeMesh('dental_cuspidor_foot', makeRoundedBox(L.cuspW + 0.04 * S, 0.05 * S, L.cuspD + 0.04 * S, 0.018 * S, 2, smooth), matFrame);
        cuspBase.position.set(L.cuspX, 0.025 * S, L.cuspZ);
        const cuspBody = markNamedPart(makeMesh('dental_cuspidor_body', makeRoundedBox(L.cuspW, L.cuspH, L.cuspD, 0.036 * S, 2, smooth), matShell));
        cuspBody.position.set(L.cuspX, 0.04 * S + L.cuspH * 0.5, L.cuspZ);
        const cuspRearBay = makeMesh('dental_cuspidor_rear_panel', makeRecessedPanel(L.cuspW * 0.72, L.cuspH * 0.56, 0.026 * S, 0.020 * S, 0.014 * S, 0.006 * S, { face: '-z' }), matTrim);
        cuspRearBay.position.set(L.cuspX, 0.04 * S + L.cuspH * 0.48, L.cuspZ - L.cuspD * 0.5 + 0.006 * S);
        const statusStrip = makeMesh('dental_status_led', makeRoundedBox(L.cuspW * 0.55, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matGlow, false);
        statusStrip.position.set(L.cuspX, 0.04 * S + L.cuspH * 0.82, L.cuspZ + L.cuspD * 0.5 + 0.002 * S);
        unitGroup.add(cuspBase, cuspBody, cuspRearBay, statusStrip);

        // Ceramic Spittoon Bowl & Chrome Cup Filler Faucet
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.068 * S, 0.03 * S], [0.118 * S, 0.085 * S],
            [0.112 * S, 0.098 * S], [0.095 * S, 0.098 * S], [0.052 * S, 0.032 * S], [0, 0.025 * S]
        ], 16);
        const spittoonBowl = markNamedPart(makeMesh('dental_spittoon_bowl', bowlGeo, matCeramic));
        spittoonBowl.position.set(L.cuspX - 0.01 * S, 0.04 * S + L.cuspH - 0.01 * S, L.cuspZ + 0.06 * S);
        const faucetGeo = makeTaperedTube([
            [L.cuspX + 0.06 * S, 0.04 * S + L.cuspH - 0.01 * S, L.cuspZ - 0.04 * S],
            [L.cuspX + 0.06 * S, 0.04 * S + L.cuspH + 0.14 * S, L.cuspZ - 0.04 * S],
            [L.cuspX + 0.02 * S, 0.04 * S + L.cuspH + 0.16 * S, L.cuspZ + 0.02 * S],
            [L.cuspX - 0.01 * S, 0.04 * S + L.cuspH + 0.11 * S, L.cuspZ + 0.06 * S]
        ], 0.009 * S, 12, 8);
        const faucetMesh = makeMesh('dental_cup_faucet', faucetGeo, matSteel);
        unitGroup.add(spittoonBowl, faucetMesh);
        bowlGeo.dispose(); faucetGeo.dispose();

        // Articulated Swing-Out Instrument Delivery Arm & Sliding Tray
        const trayArmPivot = markNamedPart(mountPivotAtLocal('tray_arm_pivot', animGroup, [L.cuspX, 0.62 * S, L.cuspZ + L.cuspD * 0.42], {
            role: 'instrument_arm_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-45, 45] }, defaultOpenRatio: reclineAmount
        }));
        const trayArmOff = makeOffsetGroup(trayArmPivot, 'tray_arm_offset', { rot: [0, -0.18 + reclineAmount * 0.24, 0] });

        const trayEndLocal = [-0.26 * S, 0.18 * S, 0.46 * S];
        makeStrutBetween('dental_tray_boom_top', [0, 0.02 * S, 0], [trayEndLocal[0], trayEndLocal[1] + 0.02 * S, trayEndLocal[2]], 0.016 * S, matSteel, { parent: trayArmOff, embed: 0.02 * S });
        makeStrutBetween('dental_tray_boom_bot', [0, -0.04 * S, 0], [trayEndLocal[0], trayEndLocal[1] - 0.04 * S, trayEndLocal[2]], 0.014 * S, matFrame, { parent: trayArmOff, embed: 0.02 * S });

        const consoleHost = makeGroup('dental_console_host');
        consoleHost.position.set(trayEndLocal[0], trayEndLocal[1], trayEndLocal[2]);
        trayArmOff.add(consoleHost);

        const consoleBody = markNamedPart(makeMesh('dental_instrument_console', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, 0.085 * S, L.trayD, 0.020 * S, 2, smooth)), matShell));
        consoleHost.add(consoleBody);

        // Angled 512px clinical telemetry control panel
        const screenBezel = makeMesh('dental_console_screen_bezel', makeRoundedBox(0.19 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, 2.5), matFrame);
        screenBezel.position.set(-0.10 * S, 0.072 * S, -0.09 * S);
        screenBezel.rotation.x = -0.35;
        consoleHost.add(screenBezel);
        mountSurfaceDecal('dental_console_screen', screenBezel, decalConsole, [0.165 * S, 0.085 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Sliding Stainless Steel Instrument Tray (prismatic_slide)
        const drawerTrayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', consoleHost, [0.06 * S, 0.036 * S, 0.02 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: reclineAmount * 0.5
        }));
        const drawerTrayOff = makeOffsetGroup(drawerTrayPivot, 'drawer_tray_offset', { pos: [0, 0, reclineAmount * 0.5 * L.trayStroke] });
        const steelTray = markNamedPart(makeMesh('dental_steel_tray', makeRecessedPanel(0.24 * S, 0.028 * S, 0.18 * S, 0.014 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matSteel));
        const probeMesh = makeMesh('dental_mirror_probe', makeRoundedBox(0.14 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matTrim);
        probeMesh.position.set(0, 0.004 * S, 0.02 * S);
        probeMesh.rotation.y = 0.25;
        drawerTrayOff.add(steelTray, probeMesh);
        traySocketParent = drawerTrayOff;
        traySocketPos = [0, 0.015 * S, 0];
        drawerSocketParent = drawerTrayOff;
        drawerSocketPos = [0, 0.010 * S, -0.02 * S];

        // 3 Dental Handpieces & Drooping Umbilical Hoses
        const handpieceGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.012 * S, 0.08 * S], [0.007 * S, 0.13 * S], [0, 0.13 * S]], 8);
        for (let i = 0; i < 3; i++) {
            const hx = (-0.13 + i * 0.085) * S;
            const holster = makeMesh(`dental_holster_${i + 1}`, makeRoundedBox(0.036 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.4), matTrim);
            holster.position.set(hx, 0.01 * S, L.trayD * 0.5 + 0.012 * S);
            const hp = makeMesh(`dental_handpiece_${i + 1}`, handpieceGeo, matSteel);
            hp.position.set(hx, 0.02 * S, L.trayD * 0.5 + 0.018 * S);
            hp.rotation.x = 0.35;
            const hoseGeo = makeTaperedTube([
                [hx, 0.01 * S, L.trayD * 0.5 + 0.01 * S],
                [hx, -0.15 * S, L.trayD * 0.45],
                [hx * 0.6, -0.10 * S, 0.02 * S],
                [hx * 0.5, -0.03 * S, -0.04 * S]
            ], 0.007 * S, 10, 6);
            const hose = makeMesh(`dental_hose_${i + 1}`, hoseGeo, matRubber);
            consoleHost.add(holster, hp, hose);
            hoseGeo.dispose();
        }
        handpieceGeo.dispose();

        // Tall Light Post, Panoramic X-Ray Monitor & Overhead Scialytic Operating Lamp
        const postX = L.cuspX + 0.02 * S, postZ = L.cuspZ - 0.10 * S;
        makeStrutBetween('dental_lamp_post', [postX, 0.04 * S + L.cuspH - 0.04 * S, postZ], [postX, L.postTopY, postZ], 0.022 * S, matSteel, { parent: unitGroup, embed: 0.02 * S });

        // Panoramic X-Ray Monitor on Side Arm
        makeStrutBetween('dental_xray_arm', [postX, 1.18 * S, postZ], [postX - 0.06 * S, 1.18 * S, postZ + 0.22 * S], 0.012 * S, matFrame, { parent: unitGroup, embed: 0.015 * S });
        const xrayHousing = markNamedPart(makeMesh('dental_xray_monitor', makeRoundedBox(0.24 * S, 0.22 * S, 0.032 * S, 0.010 * S, 2, smooth), matFrame));
        xrayHousing.position.set(postX - 0.08 * S, 1.18 * S, postZ + 0.24 * S);
        xrayHousing.rotation.y = -0.55;
        unitGroup.add(xrayHousing);
        mountSurfaceDecal('dental_xray_screen', xrayHousing, decalXray, [0.20 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Articulated Overhead Lamp Pivot
        const lampArmPivot = markNamedPart(mountPivotAtLocal('lamp_arm_pivot', animGroup, [postX, L.postTopY, postZ], {
            role: 'overhead_lamp_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-60, 60] }, defaultOpenRatio: 0.0
        }));
        const lampArmOff = makeOffsetGroup(lampArmPivot, 'lamp_arm_offset', { rot: [0, 0.08, 0] });

        const elbowPos = [-postX * 0.45, 0.24 * S, 0.02 * S];
        const headPos = [-postX, 0.12 * S, 0.12 * S];
        makeStrutBetween('dental_lamp_boom_1', [0, 0, 0], elbowPos, 0.016 * S, matSteel, { parent: lampArmOff, embed: 0.015 * S });
        const elbowKnuckle = makeMesh('dental_lamp_knuckle', makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.018 * S, 2, 2.4), matFrame);
        elbowKnuckle.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        makeStrutBetween('dental_lamp_boom_2', elbowPos, [headPos[0], headPos[1] + 0.05 * S, headPos[2]], 0.014 * S, matSteel, { parent: lampArmOff, embed: 0.015 * S });

        const lampHead = markNamedPart(makeMesh('dental_lamp_head', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.095 * S, 0.20 * S, 0.032 * S, 2, smooth)), matShell));
        lampHead.position.set(headPos[0], headPos[1], headPos[2]);
        lampHead.rotation.x = 0.28;
        const lampEmitter = makeMesh('dental_lamp_emitter', makeRoundedBox(0.20 * S, 0.022 * S, 0.12 * S, 0.008 * S, 1, 2.4), matGlow, false);
        lampEmitter.position.set(headPos[0], headPos[1] - 0.040 * S, headPos[2] + 0.01 * S);
        lampEmitter.rotation.x = 0.28;
        const lampLens = makeMesh('dental_lamp_lens', makeRoundedBox(0.22 * S, 0.018 * S, 0.14 * S, 0.008 * S, 1, 2.4), matGlass, false);
        lampLens.position.set(headPos[0], headPos[1] - 0.048 * S, headPos[2] + 0.012 * S);
        lampLens.rotation.x = 0.28;
        lampArmOff.add(elbowKnuckle, lampHead, lampEmitter, lampLens);

        for (const sgn of [-1, 1]) {
            const handleGeo = makeTaperedTube([
                [headPos[0] + sgn * 0.13 * S, headPos[1], headPos[2] + 0.02 * S],
                [headPos[0] + sgn * 0.175 * S, headPos[1] - 0.03 * S, headPos[2] + 0.06 * S],
                [headPos[0] + sgn * 0.165 * S, headPos[1] - 0.08 * S, headPos[2] + 0.08 * S]
            ], 0.009 * S, 8, 6);
            const handleMesh = makeMesh(`dental_lamp_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
            lampArmOff.add(handleMesh);
            handleGeo.dispose();
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', traySocketParent, traySocketPos, [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerSocketParent, drawerSocketPos, [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });

    addAutoCollider([baseGroup, seatPan, seatCushion], { name: 'col_dental_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_dental_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    if (unitGroup) {
        addAutoCollider(unitGroup, { name: 'col_dental_unit', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}