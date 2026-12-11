// Asset: medbay_autodoc_bed | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical-grade sci-fi Medbay AutoDoc Bed with hinged biostasis canopy, sliding surgical tray, and optional scanner gantry.

export const meta = {
    id: 'medbay_autodoc_bed',
    name: 'Medbay AutoDoc Bed',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_bed', 'openable_canopy', 'openable_drawer', 'diagnostic_scanner'],
    sceneTags: ['medbay', 'autodoc', 'hospital', 'clinic', 'medical', 'bed', 'scifi', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'orbital_navy', 'triage_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.85, max: 2.25, step: 0.10 },
        hasScannerArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical AutoDoc Mk-IV',
            values: { colorway: 'clinical_white', accentColor: '', bedLength: 2.05, hasScannerArch: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recovery Bed',
            values: { colorway: 'orbital_navy', accentColor: '', bedLength: 1.85, hasScannerArch: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Triage Trauma Bay Open',
            values: { colorway: 'triage_amber', accentColor: '', bedLength: 2.25, hasScannerArch: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Watch Telemetry',
            values: { colorway: 'orbital_navy', accentColor: '#00E5FF', bedLength: 2.15, hasScannerArch: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Ward Recovery Table',
            values: { colorway: 'clinical_white', accentColor: '#38E8A0', bedLength: 1.95, hasScannerArch: false, openAmount: 0.20, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medbay_diagnostic_cart', 'cryo_stasis_pod', 'surgical_arm_console', 'medical_supply_locker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'orbital_navy', 'triage_amber'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.85, 2.25, 2.05);
    const hasScannerArch = options.hasScannerArch !== undefined ? Boolean(options.hasScannerArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasScannerArch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: {
            hull: '#EDF2F7', chassis: '#3A4452', metal: '#C4D0DC',
            mattress: '#2B6E8C', rubber: '#262B33', glass: '#9CE3F8',
            glow: '#00E5FF', badge: '#E04856'
        },
        orbital_navy: {
            hull: '#354962', chassis: '#1F2937', metal: '#B8C6D6',
            mattress: '#274B63', rubber: '#181E26', glass: '#84D6F5',
            glow: '#38E8A0', badge: '#00E5FF'
        },
        triage_amber: {
            hull: '#EFE7D8', chassis: '#3C3A36', metal: '#C7BFA8',
            mattress: '#8A4336', rubber: '#292724', glass: '#B5E4F2',
            glow: '#FF9E2C', badge: '#D95B26'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedL = bedLength * S;
    const bedW = 0.96 * S;
    const plinthH = 0.11 * S;
    const chassisBotY = 0.50 * S;
    const chassisH = 0.18 * S;
    const deckY = chassisBotY + chassisH;
    const mattressH = 0.10 * S;
    const mattressTopY = deckY + mattressH;

    const canopyLen = bedL * 0.56;
    const canopyCenterX = -bedL * 0.15;
    const canopyHingeY = deckY + 0.05 * S;
    const canopyHingeZ = -bedW * 0.43;
    const canopySpanZ = bedW * 0.84;
    const canopyArchH = 0.42 * S;
    const canopyMaxOpenDeg = 68;

    const archX = bedL * 0.30;
    const archH = 0.72 * S;

    const L = strictLayout({
        S,
        bedL, bedW,
        plinthW: bedL * 0.80, plinthH, plinthD: bedW * 0.78,
        colSpacingX: bedL * 0.25,
        chassisBotY, chassisH, deckY,
        mattressH, mattressTopY,
        drawerW: 0.48 * S, drawerH: 0.115 * S, drawerD: 0.42 * S, drawerStroke: 0.28 * S,
        drawerX: bedL * 0.12, drawerY: chassisBotY + chassisH * 0.48,
        canopyLen, canopyCenterX, canopyHingeY, canopyHingeZ, canopySpanZ, canopyArchH,
        canopyMaxOpenDeg,
        archX, archH,
        headTowerX: -bedL * 0.48,
        headTowerH: 1.24 * S
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matHull = makeMat('mat_hull_primary', 'primary_surface', {
        color: pal.hull, roughness: 0.38, metalness: 0.06,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matChassis = makeMat('mat_chassis_dark', 'secondary_trim', {
        color: pal.chassis, roughness: 0.52, metalness: 0.32, hdrMetalness: 0.65
    });
    const matMetal = makeMat('mat_steel_hw', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMattress = makeMat('mat_mattress_pad', 'cloth_accent', {
        color: pal.mattress, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_rubber_bumper', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_canopy_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matVitalsScreen = makeCanvasDecal('mat_vitals_screen', (ctx, w, h) => {
        ctx.fillStyle = '#091522';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#18344E';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 32) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.fillStyle = '#10263B';
        ctx.fillRect(16, 14, w - 32, 34);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('AUTODOC MK-IV // BIO-TELEMETRY', 26, 38, w - 52);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        const ecgPts = [
            [20, 124], [86, 124], [104, 110], [118, 124], [134, 124],
            [146, 68], [160, 166], [174, 102], [190, 124], [260, 124],
            [276, 112], [290, 124], [312, 72], [326, 160], [340, 124], [492, 124]
        ];
        ecgPts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.stroke();
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('HR 72 BPM', 24, 212, 145);
        ctx.fillStyle = '#4FF2A8';
        ctx.fillText('SpO2 99%', 186, 212, 140);
        ctx.fillStyle = '#FFD166';
        ctx.fillText('TEMP 36.8C', 344, 212, 148);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(8, 8, w - 16, h - 16);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.05,
        transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matMedBadge = makeCanvasDecal('mat_med_badge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx.fillStyle = '#F7FAFC';
        ctx.beginPath(); ctx.arc(cx, cy, rOuter, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = pal.badge;
        ctx.beginPath(); ctx.arc(cx, cy, rOuter - 8, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = pal.badge;
        ctx.fillRect(cx - 22, cy - 68, 44, 136);
        ctx.fillRect(cx - 68, cy - 22, 136, 44);
        ctx.fillStyle = '#253242';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MEDBAY', cx, h - 28, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hull_primary) matByName.mat_hull_primary.color.set(p.hull);
        if (matByName.mat_chassis_dark) matByName.mat_chassis_dark.color.set(p.chassis);
        if (matByName.mat_steel_hw) matByName.mat_steel_hw.color.set(p.metal);
        if (matByName.mat_mattress_pad) matByName.mat_mattress_pad.color.set(p.mattress);
        if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.rubber);
        if (matByName.mat_canopy_glass) matByName.mat_canopy_glass.color.set(p.glass);
        if (matByName.mat_status_glow) {
            matByName.mat_status_glow.color.set(g);
            setDayEmissive(matByName.mat_status_glow, g, 0.28);
            setNightEmissive(matByName.mat_status_glow, g, 1.55);
        }
        if (matByName.mat_vitals_screen) {
            setDayEmissive(matByName.mat_vitals_screen, '#FFFFFF', 0.35);
            setNightEmissive(matByName.mat_vitals_screen, '#FFFFFF', 0.95);
        }
    });

    // ---- 1. Floor Plinth & Hydraulic Lift Pedestals ----
    const plinth = markNamedPart(makeMesh(
        'bed_floor_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, smooth, 0.95)),
        matChassis
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh(
        'bed_plinth_collar',
        makeRoundedBox(L.plinthW * 0.88, 0.032 * S, L.plinthD * 0.82, 0.012 * S, 2, smooth),
        matHull
    );
    plinthCap.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(plinthCap);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'f' : 'h'}_${sz > 0 ? 'l' : 'r'}`;
            const pad = makeMesh(
                `bed_floor_bumper_${tag}`,
                makeRoundedBox(0.16 * S, 0.055 * S, 0.14 * S, 0.018 * S, 2, 2.4),
                matRubber
            );
            pad.position.set(sx * (L.plinthW * 0.5 - 0.06 * S), 0.0275 * S, sz * (L.plinthD * 0.5 - 0.05 * S));
            animGroup.add(pad);
        }
    }

    const colH = L.chassisBotY - L.plinthH + 0.04 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.145 * S, 0.04 * S],
        [0.115 * S, colH * 0.45], [0.115 * S, colH * 0.55],
        [0.095 * S, colH * 0.56], [0.095 * S, colH], [0, colH]
    ], 14);
    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'head' : 'foot';
        const cx = sx * L.colSpacingX;
        const col = markNamedPart(makeMesh(`bed_lift_column_${tag}`, colGeo, matChassis));
        col.position.set(cx, L.plinthH - 0.015 * S, 0);
        animGroup.add(col);
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `bed_guide_rod_${tag}_${sz > 0 ? 'front' : 'rear'}`,
                [cx, L.plinthH, sz * 0.18 * S],
                [cx, L.chassisBotY + 0.02 * S, sz * 0.18 * S],
                0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    colGeo.dispose();

    const powerCore = makeMesh(
        'bed_central_power_bus',
        makeRoundedBox(L.colSpacingX * 1.45, colH * 0.62, 0.28 * S, 0.02 * S, 2, smooth),
        matHull
    );
    powerCore.position.set(0, L.plinthH + colH * 0.46, 0);
    animGroup.add(powerCore);

    // ---- 2. Main Bed Chassis, Recessed Front Bay & Rear Service Wall ----
    const chassis = markNamedPart(makeMesh(
        'bed_main_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedL, L.chassisH, L.bedW, 0.032 * S, 2, smooth)),
        matHull
    ));
    chassis.position.set(0, L.chassisBotY + L.chassisH * 0.5, 0);
    animGroup.add(chassis);

    const chassisTrim = makeMesh(
        'bed_chassis_undertrim',
        makeRoundedBox(L.bedL - 0.08 * S, 0.042 * S, L.bedW - 0.06 * S, 0.014 * S, 2, smooth),
        matChassis
    );
    chassisTrim.position.set(0, L.chassisBotY + 0.012 * S, 0);
    animGroup.add(chassisTrim);

    const frontStatusStrip = makeMesh(
        'bed_front_status_strip',
        makeRoundedBox(L.bedL * 0.34, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.4),
        matGlow, false
    );
    frontStatusStrip.position.set(-L.bedL * 0.22, L.chassisBotY + L.chassisH * 0.64, L.bedW * 0.5 + 0.004 * S);
    animGroup.add(frontStatusStrip);

    const frontBayFrame = markNamedPart(makeMesh(
        'bed_drawer_bay_recess',
        makeRecessedPanel(L.drawerW + 0.05 * S, L.drawerH + 0.04 * S, 0.055 * S, 0.022 * S, 0.036 * S, 0.006 * S, { face: '+z' }),
        matChassis
    ));
    frontBayFrame.position.set(L.drawerX, L.drawerY, L.bedW * 0.5 - 0.015 * S);
    animGroup.add(frontBayFrame);

    // Rear (-Z) service manifold, louvered vent & O2 canisters for rich back_34 view
    const rearPanel = markNamedPart(makeMesh(
        'bed_rear_service_panel',
        makeRecessedPanel(L.bedL * 0.52, L.chassisH * 0.76, 0.045 * S, 0.022 * S, 0.024 * S, 0.006 * S, { face: '+z' }),
        matChassis
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(L.bedL * 0.06, L.chassisBotY + L.chassisH * 0.5, -L.bedW * 0.5 + 0.012 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(
            `bed_rear_louver_${i + 1}`,
            makeRoundedBox(L.bedL * 0.22, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4),
            matMetal
        );
        louver.position.set(L.bedL * 0.16, L.chassisBotY + 0.045 * S + i * 0.028 * S, -L.bedW * 0.5 - 0.006 * S);
        louver.rotation.x = 0.35;
        animGroup.add(louver);
    }

    const tankGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.052 * S, 0.02 * S],
        [0.052 * S, 0.24 * S], [0.034 * S, 0.28 * S],
        [0.020 * S, 0.29 * S], [0.020 * S, 0.32 * S], [0, 0.32 * S]
    ], 12);
    for (let i = 0; i < 2; i++) {
        const tx = -L.bedL * 0.28 + i * 0.13 * S;
        const tank = makeMesh(`bed_rear_o2_tank_${i + 1}`, tankGeo, i === 0 ? matMetal : matHull);
        tank.position.set(tx, L.plinthH + 0.08 * S, -L.bedW * 0.44);
        animGroup.add(tank);
        makeStrutBetween(
            `bed_o2_bracket_${i + 1}`,
            [tx, L.plinthH + 0.24 * S, -L.bedW * 0.44],
            [tx, L.plinthH + 0.24 * S, -L.bedW * 0.22],
            0.014 * S, matChassis, { parent: animGroup, embed: 0.015 * S }
        );
        const hose = makeMesh(
            `bed_o2_hose_${i + 1}`,
            makeTaperedTube([
                [tx, L.plinthH + 0.39 * S, -L.bedW * 0.44],
                [tx, L.chassisBotY - 0.01 * S, -L.bedW * 0.47],
                [tx + 0.04 * S, L.chassisBotY + 0.04 * S, -L.bedW * 0.38]
            ], 0.011 * S, 10, 8),
            matRubber
        );
        animGroup.add(hose);
    }
    tankGeo.dispose();

    // Foot-end bumper bar & medical badge
    const footBumper = makeMesh(
        'bed_foot_bumper',
        makeRoundedBox(0.055 * S, L.chassisH * 0.64, L.bedW * 0.82, 0.016 * S, 2, smooth),
        matRubber
    );
    footBumper.position.set(L.bedL * 0.5 + 0.014 * S, L.chassisBotY + L.chassisH * 0.5, 0);
    animGroup.add(footBumper);

    const badgePlate = makeMesh(
        'bed_foot_badge_plate',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.016 * S], [0, 0.016 * S]], 16),
        matMetal
    );
    badgePlate.rotation.z = -Math.PI * 0.5;
    badgePlate.position.set(L.bedL * 0.5 + 0.036 * S, L.chassisBotY + L.chassisH * 0.5, 0);
    animGroup.add(badgePlate);
    mountSurfaceDecal('bed_foot_med_decal', badgePlate, matMedBadge, [0.115 * S, 0.115 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045
    });

    // Side safety grab rails (+Z and -Z)
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const rz = sz * (L.bedW * 0.5 + 0.022 * S);
        const rail = makeMesh(
            `bed_side_rail_${tag}`,
            makeTaperedTube([
                [-L.bedL * 0.38, L.deckY - 0.02 * S, sz * (L.bedW * 0.45)],
                [-L.bedL * 0.35, L.deckY + 0.045 * S, rz],
                [L.bedL * 0.35, L.deckY + 0.045 * S, rz],
                [L.bedL * 0.38, L.deckY - 0.02 * S, sz * (L.bedW * 0.45)]
            ], 0.014 * S, 16, 8),
            matMetal
        );
        animGroup.add(rail);
    }

    // ---- 3. Ergonomic 3-Zone Contoured Patient Mattress ----
    const zones = [
        { name: 'mattress_head_zone', x: -L.bedL * 0.31, len: L.bedL * 0.28 },
        { name: 'mattress_torso_zone', x: 0.0, len: L.bedL * 0.32 },
        { name: 'mattress_leg_zone', x: L.bedL * 0.31, len: L.bedL * 0.28 }
    ];
    for (const z of zones) {
        const pad = markNamedPart(makeMesh(
            z.name,
            makeRoundedBox(z.len, L.mattressH, L.bedW * 0.80, 0.034 * S, 2, 2.2),
            matMattress
        ));
        pad.position.set(z.x, L.deckY + L.mattressH * 0.5 - 0.006 * S, 0);
        animGroup.add(pad);
    }

    const headPillow = makeMesh(
        'bed_ergo_pillow',
        makeRoundedBox(0.24 * S, 0.068 * S, L.bedW * 0.56, 0.028 * S, 2, 2.15),
        matHull
    );
    headPillow.position.set(-L.bedL * 0.35, L.mattressTopY + 0.022 * S, 0);
    headPillow.rotation.z = -0.14;
    animGroup.add(headPillow);

    for (const bx of [-L.bedL * 0.14, L.bedL * 0.14]) {
        const strap = makeMesh(
            `bed_biosensor_band_${bx < 0 ? 'upper' : 'lower'}`,
            makeRoundedBox(0.055 * S, 0.014 * S, L.bedW * 0.83, 0.004 * S, 1, 2.5),
            matChassis
        );
        strap.position.set(bx, L.mattressTopY + 0.002 * S, 0);
        animGroup.add(strap);
    }

    // ---- 4. Articulated Sliding Surgical Instrument Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_med_pivot', animGroup, [L.drawerX, L.drawerY, L.bedW * 0.5 - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerTray = markNamedPart(makeMesh(
        'med_drawer_tray',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matHull
    ));
    drawerTray.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'med_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, smooth)),
        matHull
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerHandle = makeMesh(
        'med_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matMetal
    );
    drawerHandle.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerTray, drawerFront, drawerHandle);

    // Sterile medical vials & injector packed inside hollow drawer tray
    const vialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.048 * S], [0.012 * S, 0.062 * S], [0, 0.062 * S]], 10);
    for (let i = 0; i < 3; i++) {
        const vial = makeMesh(`drawer_med_vial_${i + 1}`, vialGeo, i === 1 ? matGlow : matGlass, false);
        vial.position.set(-0.14 * S + i * 0.065 * S, -L.drawerH * 0.28, -0.14 * S);
        drawerOff.add(vial);
    }
    vialGeo.dispose();

    const injector = makeMesh(
        'drawer_med_injector',
        makeRoundedBox(0.14 * S, 0.026 * S, 0.036 * S, 0.010 * S, 2, 2.4),
        matMetal
    );
    injector.position.set(0.10 * S, -L.drawerH * 0.24, -0.16 * S);
    injector.rotation.y = 0.22;
    drawerOff.add(injector);

    // ---- 5. Hinged AutoDoc Biostasis Canopy Dome (lid_pivot on rear -Z rim) ----
    const openAngleRad = THREE.MathUtils.degToRad(openAmount * L.canopyMaxOpenDeg);
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.canopyCenterX, L.canopyHingeY, L.canopyHingeZ], {
        role: 'canopy_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-L.canopyMaxOpenDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAngleRad, 0, 0] });

    // Sculpted rear hinge knuckles anchored on bed deck
    for (const sx of [-1, 1]) {
        const knuckle = makeMesh(
            `canopy_hinge_knuckle_${sx < 0 ? 'head' : 'mid'}`,
            makeRoundedBox(0.065 * S, 0.052 * S, 0.065 * S, 0.014 * S, 2, smooth),
            matChassis
        );
        knuckle.position.set(L.canopyCenterX + sx * (L.canopyLen * 0.40), L.canopyHingeY - 0.01 * S, L.canopyHingeZ);
        animGroup.add(knuckle);
    }

    // Build curved polycarbonate canopy shell via makeLoftSurface along X inside lidOff
    const archSteps = 10;
    const shellThick = 0.016 * S;
    const outerArc = [];
    const innerArc = [];
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const z = t * L.canopySpanZ;
        const y = Math.sin(t * Math.PI) * L.canopyArchH + 0.04 * S * Math.sin(t * Math.PI * 0.5);
        outerArc.push([y + shellThick, z]);
        innerArc.unshift([y, z]);
    }
    const canopySection = [...outerArc, ...innerArc];
    const halfCL = L.canopyLen * 0.5;
    const canopyGlassGeo = makeLoftSurface(
        [[-halfCL + 0.03 * S, 0, 0], [0, 0, 0], [halfCL - 0.03 * S, 0, 0]],
        [
            { t: 0, profile: canopySection, scaleX: 0.96, scaleY: 1.0 },
            { t: 0.5, profile: canopySection, scaleX: 1.0, scaleY: 1.0 },
            { t: 1, profile: canopySection, scaleX: 0.96, scaleY: 1.0 }
        ],
        { tubularSeg: 10, radialSeg: canopySection.length, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const canopyGlass = markNamedPart(makeMesh('autodoc_canopy_glass', canopyGlassGeo, matGlass, false));
    lidOff.add(canopyGlass);

    // Canopy structural arch ribs (head, center, foot) & front latch rail
    const ribPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const z = t * L.canopySpanZ;
        const y = Math.sin(t * Math.PI) * L.canopyArchH + 0.04 * S * Math.sin(t * Math.PI * 0.5) + shellThick * 0.7;
        ribPts.push([0, y, z]);
    }
    for (const [idx, rx] of [-halfCL + 0.025 * S, 0, halfCL - 0.025 * S].entries()) {
        const rib = makeMesh(
            `canopy_arch_rib_${idx + 1}`,
            makeTaperedTube(ribPts.map((p) => [rx, p[1], p[2]]), idx === 1 ? 0.015 * S : 0.024 * S, 12, 8, { profile: 'd_trim' }),
            idx === 1 ? matMetal : matHull
        );
        lidOff.add(rib);
    }

    const frontLip = makeMesh(
        'canopy_front_latch_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.canopyLen, 0.034 * S, 0.042 * S, 0.010 * S, 2, smooth)),
        matHull
    );
    frontLip.position.set(0, 0.024 * S, L.canopySpanZ);
    const latchHandle = makeMesh(
        'canopy_front_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.020 * S, 0.034 * S, 0.006 * S, 1, 2.5)),
        matMetal
    );
    latchHandle.position.set(0, 0.022 * S, L.canopySpanZ + 0.028 * S);
    const canopyCrownLed = makeMesh(
        'canopy_crown_status_bar',
        makeRoundedBox(L.canopyLen * 0.58, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4),
        matGlow, false
    );
    canopyCrownLed.position.set(0, L.canopyArchH + 0.046 * S, L.canopySpanZ * 0.5);
    lidOff.add(frontLip, latchHandle, canopyCrownLed);

    // Coupled hydraulic lift damper pistons on head & mid sides of canopy
    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'head' : 'mid';
        const px = sx * (halfCL - 0.03 * S);
        buildTelescopingPiston(
            `canopy_damper_${tag}`,
            animGroup, [L.canopyCenterX + px, L.deckY - 0.01 * S, L.canopyHingeZ + 0.24 * S],
            lidOff, [px, 0.16 * S, 0.14 * S],
            [0.014 * S, 0.008 * S],
            { cylinder: matChassis, rod: matMetal },
            { maxStrokeRatio: 2.1, embed: 0.012 * S }
        );
    }

    // ---- 6. Headboard Stanchion & Articulated Vitals Telemetry Monitor (-X End) ----
    const headStanchion = markNamedPart(makeMesh(
        'bed_headboard_tower',
        bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, L.headTowerH - L.chassisBotY, L.bedW * 0.72, 0.024 * S, 2, smooth)),
        matHull
    ));
    headStanchion.position.set(L.headTowerX, L.chassisBotY + (L.headTowerH - L.chassisBotY) * 0.5, 0);
    animGroup.add(headStanchion);

    const headCap = makeMesh(
        'bed_headboard_cap',
        makeRoundedBox(0.115 * S, 0.036 * S, L.bedW * 0.75, 0.012 * S, 2, smooth),
        matChassis
    );
    headCap.position.set(L.headTowerX, L.headTowerH + 0.01 * S, 0);
    animGroup.add(headCap);

    // Articulated monitor boom strictly on -X outer flank (zero canopy collision)
    const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [L.headTowerX - 0.02 * S, L.headTowerH - 0.04 * S, L.bedW * 0.26], {
        role: 'monitor_swivel', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-45, 45] }
    }));
    const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_swivel_offset', { rot: [0, 0.28, 0] });

    makeStrutBetween('monitor_boom_arm', [0, 0, 0], [0.06 * S, 0.10 * S, 0.12 * S], 0.016 * S, matMetal, { parent: monitorOff, embed: 0.015 * S });
    const monitorBody = markNamedPart(makeMesh(
        'vitals_monitor_housing',
        makeRecessedPanel(0.42 * S, 0.24 * S, 0.042 * S, 0.020 * S, 0.014 * S, 0.008 * S, { face: '+z' }),
        matChassis
    ));
    monitorBody.position.set(0.08 * S, 0.14 * S, 0.14 * S);
    monitorOff.add(monitorBody);

    mountSurfaceDecal('vitals_screen_decal', monitorBody, matVitalsScreen, [0.36 * S, 0.185 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003
    });

    const monitorLed = makeMesh(
        'vitals_monitor_led',
        makeRoundedBox(0.055 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4),
        matGlow, false
    );
    monitorLed.position.set(0.22 * S, 0.245 * S, 0.162 * S);
    monitorOff.add(monitorLed);

    // ---- 7. Optional Structure: Overhead Diagnostic Scanner Gantry (+X Foot Half) ----
    if (hasScannerArch) {
        const archHalfZ = L.bedW * 0.46;
        const archTubePts = [
            [L.archX, L.deckY - 0.04 * S, -archHalfZ],
            [L.archX, L.deckY + L.archH * 0.55, -archHalfZ - 0.04 * S],
            [L.archX, L.deckY + L.archH * 0.94, -archHalfZ * 0.55],
            [L.archX, L.deckY + L.archH, 0],
            [L.archX, L.deckY + L.archH * 0.94, archHalfZ * 0.55],
            [L.archX, L.deckY + L.archH * 0.55, archHalfZ + 0.04 * S],
            [L.archX, L.deckY - 0.04 * S, archHalfZ]
        ];
        const archFrame = markNamedPart(makeMesh(
            'scanner_gantry_arch',
            makeTaperedTube(archTubePts, 0.048 * S, 20, 10, { profile: 'rect', aspect: 1.35, squareness: 0.72 }),
            matHull
        ));
        animGroup.add(archFrame);

        for (const sz of [-1, 1]) {
            const mount = makeMesh(
                `scanner_arch_foot_${sz > 0 ? 'front' : 'rear'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.095 * S, 0.018 * S, 2, smooth)),
                matChassis
            );
            mount.position.set(L.archX, L.deckY + 0.01 * S, sz * archHalfZ);
            animGroup.add(mount);
        }

        const scannerPod = markNamedPart(makeMesh(
            'scanner_emitter_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.44 * S, 0.024 * S, 2, smooth)),
            matChassis
        ));
        scannerPod.position.set(L.archX, L.deckY + L.archH - 0.015 * S, 0);
        animGroup.add(scannerPod);

        const scannerBar = makeMesh(
            'scanner_emitter_bar',
            makeRoundedBox(0.065 * S, 0.018 * S, 0.34 * S, 0.006 * S, 1, 2.4),
            matGlow, false
        );
        scannerBar.position.set(L.archX, L.deckY + L.archH - 0.072 * S, 0);
        animGroup.add(scannerBar);

        const scanHeadPivot = markNamedPart(mountPivotAtLocal('scanner_head_pivot', animGroup, [L.archX - 0.08 * S, L.deckY + L.archH - 0.06 * S, 0], {
            role: 'scanner_tilt', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: { z: [-25, 25] }
        }));
        const scanHeadOff = makeOffsetGroup(scanHeadPivot, 'scanner_head_offset', { rot: [0, 0, -0.18] });
        const lensGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.042 * S], [0.016 * S, 0.052 * S], [0, 0.052 * S]], 10);
        const lens = makeMesh('scanner_optical_head', lensGeo, matMetal);
        lens.rotation.z = Math.PI;
        lens.position.set(0, 0, 0);
        const lensTip = makeMesh('scanner_optical_tip', new THREE.SphereGeometry(0.015 * S, 8, 6), matGlow, false);
        lensTip.position.set(0, -0.052 * S, 0);
        scanHeadOff.add(lens, lensTip);
        lensGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.mattressTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    addSocket('top_stack', lidOff, [0, L.canopyArchH + 0.055 * S, L.canopySpanZ * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('monitor_slot', monitorOff, [0.08 * S, 0.27 * S, 0.14 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinth, chassis], { name: 'col_autodoc_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headStanchion, { name: 'col_autodoc_headboard', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}