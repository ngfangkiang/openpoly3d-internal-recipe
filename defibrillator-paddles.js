// Asset: defibrillator_paddles | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Twin manual defibrillator paddles docked in a clinical charging cradle with coiled cords, 512px ECG console & hinged lid.
// Rig: hinge_mechanism | Pivot: bottom-center (bottom-only) | Style: vinyl_chibi clinical_lab_pro

export const meta = {
    id: 'defibrillator_paddles',
    name: 'Defibrillator Paddles',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'table', clearanceRadius: 0.34, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_equipment', 'openable_lid', 'deployable_paddles'],
    sceneTags: ['medical', 'hospital', 'clinic', 'defibrillator', 'paddles', 'emergency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_red', options: ['clinical_red', 'ems_amber', 'icu_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasProtectiveLid: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.3, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Emergency Red', values: { colorway: 'clinical_red', accentColor: '', widthSpan: 0.46, hasProtectiveLid: true, openAmount: 0.3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open ICU Dock', values: { colorway: 'icu_teal', accentColor: '', widthSpan: 0.40, hasProtectiveLid: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide Deployed EMS Unit', values: { colorway: 'ems_amber', accentColor: '', widthSpan: 0.54, hasProtectiveLid: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Standby Charge', values: { colorway: 'clinical_red', accentColor: '#00E5FF', widthSpan: 0.48, hasProtectiveLid: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lidless Field Ready', values: { colorway: 'ems_amber', accentColor: '#FF9E2C', widthSpan: 0.50, hasProtectiveLid: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hospital_crash_cart', 'vital_signs_monitor', 'medical_iv_stand', 'emergency_first_aid_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_red', 'ems_amber', 'icu_teal'], 'clinical_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.40, 0.54, 0.46);
    const hasProtectiveLid = options.hasProtectiveLid !== undefined ? Boolean(options.hasProtectiveLid) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasProtectiveLid, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_red: { shell: '#F2F5F8', accent: '#C93B4B', shock: '#FF6B1A', rubber: '#2C323B', steel: '#C2CCD6', darkMetal: '#3E4652', glow: '#00E5FF', ecg: '#2BFF88' },
        ems_amber: { shell: '#EEF1F4', accent: '#E09624', shock: '#D9383A', rubber: '#272D35', steel: '#BFC9D4', darkMetal: '#39414C', glow: '#FF9E2C', ecg: '#38F2A2' },
        icu_teal: { shell: '#F0F6F7', accent: '#1E858C', shock: '#FF7A24', rubber: '#2A343B', steel: '#C4CFD8', darkMetal: '#3A464E', glow: '#00E5FF', ecg: '#00F0D8' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseW = widthSpan * S;
    const baseD = 0.28 * S;
    const footH = 0.016 * S;
    const baseH = 0.115 * S;
    const bayW = Math.min(0.132 * S, baseW * 0.30);
    const bayD = 0.175 * S;
    const bayX = baseW * 0.5 - bayW * 0.5 - 0.022 * S;
    const bayZ = 0.018 * S;
    const deckTopY = footH + baseH;
    const bayDepth = 0.024 * S;
    const bayFloorY = deckTopY - bayDepth + 0.008 * S;

    const L = strictLayout({
        S, baseW, baseD, footH, baseH, deckTopY,
        bayW, bayD, bayX, bayZ, bayDepth, bayFloorY,
        consoleW: Math.max(0.115 * S, baseW - bayW * 2 - 0.068 * S),
        consoleH: 0.062 * S,
        consoleD: 0.175 * S,
        paddleW: bayW - 0.016 * S,
        paddleD: bayD - 0.018 * S,
        plateH: 0.016 * S,
        skirtH: 0.020 * S,
        bodyH: 0.036 * S,
        handleH: 0.068 * S,
        paddlePivotY: bayFloorY + 0.016 * S,
        paddlePivotZ: bayZ - bayD * 0.42,
        lidHingeY: deckTopY + 0.010 * S,
        lidHingeZ: -baseD * 0.5 + 0.026 * S,
        lidSpanD: baseD - 0.034 * S,
        lidArchH: 0.138 * S,
        rFoot: 0.022 * S,
        rDial: 0.021 * S,
        rCable: 0.0065 * S,
        rCoil: 0.016 * S,
        rBottle: 0.022 * S,
        rKnuckle: 0.011 * S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.40)
    });

    const matShell = makeMat('mat_defib_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.40, metalness: 0.04, weathering: 'none'
    });
    const matAccent = makeMat('mat_defib_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
    });
    const matShockBtn = makeMat('mat_shock_trigger', 'secondary_trim', {
        color: pal.shock, roughness: 0.36, metalness: 0.05
    });
    const matRubber = makeMat('mat_defib_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_paddle_grip', 'secondary_trim', {
        color: '#38404B', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_electrode_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_chassis_hardware', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_defib_glass', 'glass_clear', {
        color: '#CBE8F6', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_charge_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGelBottle = makeMat('mat_gel_bottle', 'cloth_accent', {
        color: '#2F88D6', roughness: 0.46, metalness: 0.04
    });

    const matEcgScreen = makeCanvasDecal('mat_ecg_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1920';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(43, 255, 136, 0.16)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.strokeStyle = pal.ecg;
        ctx.lineWidth = 6;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        const midY = h * 0.56;
        const pts = [
            [0.04, 0], [0.16, 0], [0.21, -0.08], [0.25, 0], [0.29, 0.06],
            [0.33, -0.34], [0.37, 0.18], [0.41, 0], [0.47, -0.10], [0.53, 0],
            [0.64, 0], [0.69, -0.08], [0.73, 0], [0.77, 0.06], [0.81, -0.34],
            [0.85, 0.18], [0.89, 0], [0.96, 0]
        ];
        pts.forEach(([px, py], i) => {
            if (i === 0) ctx.moveTo(px * w, midY + py * h);
            else ctx.lineTo(px * w, midY + py * h);
        });
        ctx.stroke();
        ctx.fillStyle = '#2BFF88';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('72 BPM', 22, 46, w * 0.45);
        ctx.fillStyle = '#FF9E2C';
        ctx.textAlign = 'right';
        ctx.fillText('200 J READY', w - 22, 46, w * 0.48);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('SYNC  BIPHASIC  AED-200', 22, h - 18, w - 44);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#1D6B4F', emissiveIntensity: nightMode ? 1.10 : 0.40,
        dayEmissive: '#1D6B4F', dayEmissiveIntensity: 0.40,
        nightEmissive: '#2BFF88', nightEmissiveIntensity: 1.10
    });

    const makePaddleLabelMat = (matName, labelText) => makeCanvasDecal(matName, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.roundRect(10, 14, w - 20, h - 28, 18);
        ctx.fill();
        ctx.strokeStyle = '#FFB300';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = '#FFB300';
        ctx.beginPath();
        ctx.moveTo(46, 30); ctx.lineTo(30, 66); ctx.lineTo(44, 66);
        ctx.lineTo(34, 98); ctx.lineTo(62, 58); ctx.lineTo(46, 58);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText(labelText, 76, h * 0.52, w - 96);
    }, { width: 256, height: 128, alphaTest: 0.35, roughness: 0.38 });

    const matLabelSternum = makePaddleLabelMat('mat_label_sternum', 'STERNUM');
    const matLabelApex = makePaddleLabelMat('mat_label_apex', 'APEX');

    const matDialDecal = makeCanvasDecal('mat_energy_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#222830';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#C2CCD6';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (-135 + i * 38.5) * Math.PI / 180 - Math.PI * 0.5;
            ctx.strokeStyle = i >= 6 ? '#FF6B1A' : '#8FD3F4';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.62, cy + Math.sin(ang) * r * 0.62);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.86, cy + Math.sin(ang) * r * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('200J', cx, cy + 4, r * 1.15);
    }, { width: 256, height: 256, clipCircle: true, alphaTest: 0.35, roughness: 0.30 });

    const matRearPlate = makeCanvasDecal('mat_rear_spec_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252C34';
        ctx.beginPath(); ctx.roundRect(8, 12, w - 16, h - 24, 12); ctx.fill();
        ctx.strokeStyle = '#9AA6B2';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HIGH VOLTAGE 360J MAX', 22, 48, w - 44);
        ctx.fillStyle = '#DCE4EC';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('MODEL AED-200C  24V DC', 22, 86, w - 44);
    }, { width: 256, height: 128, alphaTest: 0.35, roughness: 0.36 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_defib_shell) matByName.mat_defib_shell.color.set(p.shell);
        if (matByName.mat_defib_accent) matByName.mat_defib_accent.color.set(p.accent);
        if (matByName.mat_shock_trigger) matByName.mat_shock_trigger.color.set(p.shock);
        if (matByName.mat_defib_rubber) matByName.mat_defib_rubber.color.set(p.rubber);
        if (matByName.mat_electrode_steel) matByName.mat_electrode_steel.color.set(p.steel);
        if (matByName.mat_charge_led) {
            matByName.mat_charge_led.color.set(g);
            setDayEmissive(matByName.mat_charge_led, g, 0.35);
            setNightEmissive(matByName.mat_charge_led, g, 1.55);
        }
    });

    const baseGroup = makeGroup('defib_cradle_group');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH], [0, L.footH + 0.008 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`cradle_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.045 * S));
            baseGroup.add(foot);
        }
    }
    footGeo.dispose();

    const lowerBumper = markNamedPart(makeMesh(
        'cradle_rubber_bumper',
        makeRoundedBox(L.baseW + 0.012 * S, 0.032 * S, L.baseD + 0.012 * S, 0.014 * S, 2, L.smooth),
        matRubber
    ));
    lowerBumper.position.set(0, L.footH + 0.016 * S, 0);
    baseGroup.add(lowerBumper);

    const mainHousing = markNamedPart(makeMesh(
        'cradle_main_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH - 0.016 * S, L.baseD, 0.020 * S, 3, L.smooth, 0.96)),
        matShell
    ));
    mainHousing.position.set(0, L.footH + 0.016 * S + (L.baseH - 0.016 * S) * 0.5, 0);
    baseGroup.add(mainHousing);

    const frontAccentBand = makeMesh(
        'cradle_front_accent_band',
        makeRoundedBox(L.baseW - 0.036 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.5),
        matAccent
    );
    frontAccentBand.position.set(0, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.001 * S);
    baseGroup.add(frontAccentBand);

    const statusLedStrip = makeMesh(
        'cradle_status_led_strip',
        makeRoundedBox(L.consoleW * 0.62, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.6),
        matGlow, false
    );
    statusLedStrip.position.set(0, L.footH + L.baseH * 0.80, L.baseD * 0.5 + 0.002 * S);
    baseGroup.add(statusLedStrip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bay = markNamedPart(makeMesh(
            `paddle_bay_${tag}`,
            makeRecessedPanel(L.bayW, L.bayDepth + 0.010 * S, L.bayD, 0.014 * S, L.bayDepth, 0.005 * S, { upAxis: '+y' }),
            matDarkMetal
        ));
        bay.position.set(sgn * L.bayX, L.deckTopY - (L.bayDepth + 0.010 * S) * 0.5 + 0.006 * S, L.bayZ);
        baseGroup.add(bay);

        const contactPad = makeMesh(
            `bay_charge_pad_${tag}`,
            makeRoundedBox(L.bayW * 0.56, 0.008 * S, L.bayD * 0.42, 0.003 * S, 1, 2.6),
            matSteel
        );
        contactPad.position.set(sgn * L.bayX, L.bayFloorY - 0.002 * S, L.bayZ + 0.006 * S);
        baseGroup.add(contactPad);
    }

    const consoleBridge = markNamedPart(makeMesh(
        'cradle_ecg_console',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.014 * S, 2, L.smooth, 0.92)),
        matAccent
    ));
    consoleBridge.position.set(0, L.deckTopY + L.consoleH * 0.5 - 0.012 * S, L.bayZ - 0.008 * S);
    baseGroup.add(consoleBridge);

    const screenFrame = markNamedPart(makeMesh(
        'ecg_screen_bezel',
        makeRecessedPanel(L.consoleW * 0.84, 0.016 * S, L.consoleD * 0.54, 0.009 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }),
        matRubber
    ));
    screenFrame.position.set(0, L.deckTopY + L.consoleH - 0.014 * S, L.bayZ - 0.028 * S);
    baseGroup.add(screenFrame);

    mountSurfaceDecal('ecg_screen_decal', screenFrame, matEcgScreen, [L.consoleW * 0.68, L.consoleD * 0.42], {
        face: '+y', surfaceOffset: 0.0025 * S, insideRecess: true, recessDepth: 0.006 * S, parent: baseGroup
    });

    const screenGlass = makeMesh(
        'ecg_screen_glass',
        makeRoundedBox(L.consoleW * 0.72, 0.004 * S, L.consoleD * 0.45, 0.002 * S, 1, 2.6),
        matGlass, false
    );
    screenGlass.position.set(0, L.deckTopY + L.consoleH - 0.004 * S, L.bayZ - 0.028 * S);
    baseGroup.add(screenGlass);

    const dialPivot = markNamedPart(mountPivotAtLocal('energy_dial_pivot', baseGroup, [0, L.deckTopY + L.consoleH - 0.012 * S, L.bayZ + L.consoleD * 0.28], {
        role: 'rotary_dial', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-135, 135] }
    }));
    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.06, 0], [L.rDial * 1.06, 0.008 * S],
        [L.rDial, 0.010 * S], [L.rDial * 0.94, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const dialMesh = makeMesh('energy_selector_dial', dialGeo, matDarkMetal);
    dialPivot.add(dialMesh);
    dialGeo.dispose();
    mountSurfaceDecal('energy_dial_decal', dialMesh, matDialDecal, [L.rDial * 1.65, L.rDial * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.002 * S, parent: dialPivot
    });

    const btnColors = [matSteel, matShockBtn, matGlow];
    const btnNames = ['btn_analyze', 'btn_charge', 'btn_sync'];
    for (let i = 0; i < 3; i++) {
        const bx = (i - 1) * (L.consoleW * 0.28);
        const btn = makeMesh(btnNames[i], makeRoundedBox(0.018 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), btnColors[i], i !== 2);
        btn.position.set(bx, L.deckTopY + L.consoleH - 0.009 * S, L.bayZ + L.consoleD * 0.44);
        baseGroup.add(btn);
    }

    const rearPanel = markNamedPart(makeMesh(
        'cradle_rear_service_bay',
        makeRecessedPanel(L.baseW * 0.78, L.baseH * 0.62, 0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S),
        matDarkMetal
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 + 0.004 * S);
    baseGroup.add(rearPanel);

    for (let vi = 0; vi < 4; vi++) {
        const vy = L.footH + L.baseH * (0.34 + vi * 0.11);
        const slat = makeMesh(`rear_vent_slat_${vi + 1}`, makeRoundedBox(L.baseW * 0.24, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5), matRubber);
        slat.position.set(L.baseW * 0.18, vy, -L.baseD * 0.5 - 0.001 * S);
        baseGroup.add(slat);
    }

    const rearSpecBox = makeMesh('rear_spec_plaque', makeRoundedBox(L.baseW * 0.28, L.baseH * 0.34, 0.008 * S, 0.003 * S, 1, 2.5), matSteel);
    rearSpecBox.position.set(-L.baseW * 0.17, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.002 * S);
    baseGroup.add(rearSpecBox);
    mountSurfaceDecal('rear_spec_decal', rearSpecBox, matRearPlate, [L.baseW * 0.25, L.baseH * 0.29], {
        face: '-z', surfaceOffset: 0.0025 * S, parent: baseGroup
    });

    const handlePts = [
        [-L.consoleW * 0.44, L.deckTopY - 0.008 * S, -L.baseD * 0.5 + 0.022 * S],
        [-L.consoleW * 0.40, L.deckTopY + 0.018 * S, -L.baseD * 0.5 - 0.024 * S],
        [0, L.deckTopY + 0.022 * S, -L.baseD * 0.5 - 0.032 * S],
        [L.consoleW * 0.40, L.deckTopY + 0.018 * S, -L.baseD * 0.5 - 0.024 * S],
        [L.consoleW * 0.44, L.deckTopY - 0.008 * S, -L.baseD * 0.5 + 0.022 * S]
    ];
    const carryHandle = markNamedPart(makeMesh(
        'cradle_rear_carry_handle',
        makeTaperedTube(handlePts, 0.011 * S, 18, 10, { capEnds: true }),
        matRubber
    ));
    baseGroup.add(carryHandle);

    const holsterX = -L.baseW * 0.5 - 0.026 * S;
    const holster = markNamedPart(makeMesh(
        'side_gel_holster',
        makeRecessedPanel(0.056 * S, 0.064 * S, 0.062 * S, 0.008 * S, 0.048 * S, 0.004 * S, { upAxis: '+y' }),
        matDarkMetal
    ));
    holster.position.set(holsterX + 0.006 * S, L.footH + 0.054 * S, 0.012 * S);
    baseGroup.add(holster);

    const gelGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.85, 0], [L.rBottle, 0.012 * S],
        [L.rBottle * 0.96, 0.072 * S], [L.rBottle * 0.55, 0.094 * S],
        [L.rBottle * 0.52, 0.112 * S], [0, 0.112 * S]
    ], 12);
    const gelBottle = markNamedPart(makeMesh('conductive_gel_bottle', gelGeo, matGelBottle));
    gelBottle.position.set(holsterX + 0.006 * S, L.footH + 0.034 * S, 0.012 * S);
    baseGroup.add(gelBottle);
    gelGeo.dispose();

    const gelCapGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.56, 0], [L.rBottle * 0.34, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const gelCap = makeMesh('conductive_gel_cap', gelCapGeo, matShell);
    gelCap.position.set(holsterX + 0.006 * S, L.footH + 0.140 * S, 0.012 * S);
    baseGroup.add(gelCap);
    gelCapGeo.dispose();

    const paddleOffsets = {};
    const paddleConfigs = [
        { tag: 'l', sgn: 1, labelMat: matLabelSternum },
        { tag: 'r', sgn: -1, labelMat: matLabelApex }
    ];

    for (const cfg of paddleConfigs) {
        const { tag, sgn, labelMat } = cfg;
        const pPivot = markNamedPart(mountPivotAtLocal(`paddle_${tag}_pivot`, animGroup, [sgn * L.bayX, L.paddlePivotY, L.paddlePivotZ], {
            role: 'paddle_deploy', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-35, 0] }, defaultOpenRatio: openAmount
        }));
        const pOff = makeOffsetGroup(pPivot, `paddle_${tag}_offset`, { rot: [-openAmount * 0.42, 0, 0] });
        paddleOffsets[tag] = pOff;

        const zMid = L.bayD * 0.42;
        const shockPlate = markNamedPart(makeMesh(
            `paddle_${tag}_shock_plate`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.paddleW, L.plateH, L.paddleD, 0.014 * S, 2, 2.35)),
            matSteel
        ));
        shockPlate.position.set(0, -0.008 * S, zMid);
        pOff.add(shockPlate);

        const bumperSkirt = makeMesh(
            `paddle_${tag}_insulator_skirt`,
            makeRoundedBox(L.paddleW + 0.012 * S, L.skirtH, L.paddleD + 0.012 * S, 0.012 * S, 2, 2.45),
            matRubber
        );
        bumperSkirt.position.set(0, L.plateH * 0.5 + L.skirtH * 0.5 - 0.012 * S, zMid);
        pOff.add(bumperSkirt);

        const bodyY = L.plateH * 0.5 + L.skirtH + L.bodyH * 0.5 - 0.016 * S;
        const paddleBody = markNamedPart(makeMesh(
            `paddle_${tag}_housing`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.paddleW * 0.94, L.bodyH, L.paddleD * 0.92, 0.014 * S, 2, L.smooth, 0.88)),
            matAccent
        ));
        paddleBody.position.set(0, bodyY, zMid);
        pOff.add(paddleBody);

        mountSurfaceDecal(`paddle_${tag}_label_decal`, paddleBody, labelMat, [L.paddleW * 0.72, L.paddleD * 0.34], {
            face: '+y', surfaceOffset: 0.003 * S, offsetUV: [0, -0.032 * S], parent: pOff
        });

        const hBaseY = bodyY + L.bodyH * 0.42;
        const hTopY = hBaseY + L.handleH;
        const gripPts = [
            [0, hBaseY - 0.008 * S, zMid - L.paddleD * 0.30],
            [0, hTopY, zMid - L.paddleD * 0.24],
            [0, hTopY + 0.008 * S, zMid],
            [0, hTopY, zMid + L.paddleD * 0.24],
            [0, hBaseY - 0.008 * S, zMid + L.paddleD * 0.30]
        ];
        const handleArch = markNamedPart(makeMesh(
            `paddle_${tag}_handle_arch`,
            makeTaperedTube(gripPts, 0.015 * S, 20, 10, { capEnds: true }),
            matShell
        ));
        pOff.add(handleArch);

        const gripSleeve = makeMesh(
            `paddle_${tag}_grip_sleeve`,
            makeRoundedBox(0.034 * S, 0.028 * S, L.paddleD * 0.38, 0.011 * S, 2, 2.35),
            matGrip
        );
        gripSleeve.position.set(0, hTopY + 0.005 * S, zMid);
        pOff.add(gripSleeve);

        const shockTrigger = markNamedPart(makeMesh(
            `paddle_${tag}_shock_button`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.028 * S, 0.006 * S, 2, 2.4)),
            matShockBtn
        ));
        shockTrigger.position.set(0, hTopY + 0.016 * S, zMid + L.paddleD * 0.20);
        shockTrigger.rotation.x = 0.28;
        pOff.add(shockTrigger);

        const chargeLed = makeMesh(
            `paddle_${tag}_charge_led`,
            makeRoundedBox(0.028 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.6),
            matGlow, false
        );
        chargeLed.position.set(0, bodyY + L.bodyH * 0.50, zMid - L.paddleD * 0.34);
        pOff.add(chargeLed);

        const bootGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.012 * S, 0.024 * S], [0.008 * S, 0.032 * S], [0, 0.032 * S]
        ], 10);
        const strainBoot = makeMesh(`paddle_${tag}_cable_boot`, bootGeo, matRubber);
        strainBoot.rotation.x = -Math.PI * 0.5;
        strainBoot.position.set(0, 0.010 * S, 0.016 * S);
        pOff.add(strainBoot);
        bootGeo.dispose();

        const portX = sgn * (L.bayX + 0.018 * S);
        const portY = L.footH + L.baseH * 0.55;
        const portZ = -L.baseD * 0.5 - 0.004 * S;
        const glandGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.010 * S, 0.024 * S], [0, 0.024 * S]], 10);
        const gland = makeMesh(`rear_cable_gland_${tag}`, glandGeo, matDarkMetal);
        gland.rotation.x = -Math.PI * 0.5;
        gland.position.set(portX, portY, portZ + 0.012 * S);
        baseGroup.add(gland);
        glandGeo.dispose();

        const coilPts = [];
        const coilTurns = 5;
        const coilSamples = 26;
        const startPt = [portX, portY, portZ];
        const endPt = [sgn * L.bayX, L.paddlePivotY + 0.010 * S, L.paddlePivotZ + 0.006 * S];
        for (let ci = 0; ci <= coilSamples; ci++) {
            const t = ci / coilSamples;
            const env = Math.sin(t * Math.PI);
            const ang = t * coilTurns * Math.PI * 2;
            const bx = startPt[0] + (endPt[0] - startPt[0]) * t + sgn * Math.sin(t * Math.PI) * 0.036 * S;
            const by = startPt[1] + (endPt[1] - startPt[1]) * t + Math.sin(t * Math.PI) * 0.022 * S;
            const bz = startPt[2] + (endPt[2] - startPt[2]) * t - Math.sin(t * Math.PI) * 0.042 * S;
            coilPts.push([
                bx + Math.cos(ang) * L.rCoil * env,
                by + Math.sin(ang) * L.rCoil * env,
                bz + Math.cos(ang) * L.rCoil * 0.35 * env
            ]);
        }
        const coiledCable = markNamedPart(makeMesh(
            `paddle_${tag}_coiled_cable`,
            makeTaperedTube(coilPts, L.rCable, 36, 8, { capEnds: true }),
            matRubber
        ));
        baseGroup.add(coiledCable);
    }

    let lidOff = null;
    if (hasProtectiveLid) {
        const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
            role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-90, 0] }, defaultOpenRatio: openAmount
        }));
        lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

        const knuckleGeo = makeLatheProfile([[0, 0], [L.rKnuckle, 0], [L.rKnuckle, 0.034 * S], [0, 0.034 * S]], 10);
        for (const sgn of [-1, 1]) {
            const kn = makeMesh(`lid_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
            kn.rotation.z = Math.PI * 0.5;
            kn.position.set(sgn * (L.baseW * 0.34) + 0.017 * S, 0, 0);
            baseGroup.add(kn);
        }
        knuckleGeo.dispose();

        const lidRearBar = makeMesh(
            'lid_rear_frame_bar',
            makeRoundedBox(L.baseW * 0.94, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.5),
            matAccent
        );
        lidRearBar.position.set(0, 0.008 * S, 0.010 * S);
        lidOff.add(lidRearBar);

        const lidTopPlate = markNamedPart(makeMesh(
            'lid_protective_dome',
            makeRoundedBox(L.baseW * 0.94, 0.014 * S, L.lidSpanD, 0.010 * S, 2, 2.4),
            matGlass, false
        ));
        lidTopPlate.position.set(0, L.lidArchH, L.lidSpanD * 0.5);
        lidOff.add(lidTopPlate);

        for (const sgn of [-1, 1]) {
            const sideRail = makeMesh(
                `lid_side_arch_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.014 * S, L.lidArchH, L.lidSpanD * 0.96, 0.005 * S, 1, 2.5),
                matGlass, false
            );
            sideRail.position.set(sgn * (L.baseW * 0.465), L.lidArchH * 0.5, L.lidSpanD * 0.5);
            lidOff.add(sideRail);

            makeStrutBetween(
                `lid_frame_rib_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.baseW * 0.455), 0.008 * S, 0.014 * S],
                [sgn * (L.baseW * 0.455), L.lidArchH - 0.004 * S, L.lidSpanD - 0.016 * S],
                0.006 * S, matDarkMetal, { parent: lidOff, embed: 0.008 * S }
            );
        }

        const lidFrontLip = makeMesh(
            'lid_front_latch_bar',
            makeRoundedBox(L.baseW * 0.94, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.5),
            matAccent
        );
        lidFrontLip.position.set(0, L.lidArchH - 0.016 * S, L.lidSpanD - 0.004 * S);
        lidOff.add(lidFrontLip);

        const frontLatch = makeMesh(
            'lid_front_clasp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
            matSteel
        );
        frontLatch.position.set(0, L.lidArchH - 0.020 * S, L.lidSpanD + 0.008 * S);
        lidOff.add(frontLatch);
    }

    addSocket('slot_1', paddleOffsets.l, [0, L.bodyH + L.handleH + 0.02 * S, L.bayD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status'], provides: 'tool'
    });
    addSocket('slot_2', paddleOffsets.r, [0, L.bodyH + L.handleH + 0.02 * S, L.bayD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status'], provides: 'tool'
    });
    addSocket('interior_socket', baseGroup, [0, L.deckTopY + L.consoleH, L.bayZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('top_stack', lidOff || baseGroup, lidOff ? [0, L.lidArchH + 0.008 * S, L.lidSpanD * 0.5] : [0, L.deckTopY + L.consoleH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(baseGroup, { name: 'col_defib_base', type: 'box', parentNode: baseGroup, layer: 'prop' });
    addAutoCollider(paddleOffsets.l, { name: 'col_paddle_l', type: 'box', parentNode: paddleOffsets.l, layer: 'equipment' });
    addAutoCollider(paddleOffsets.r, { name: 'col_paddle_r', type: 'box', parentNode: paddleOffsets.r, layer: 'equipment' });
    if (lidOff) {
        addAutoCollider(lidOff, { name: 'col_lid_cover', type: 'box', parentNode: lidOff, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}