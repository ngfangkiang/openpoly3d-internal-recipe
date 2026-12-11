// Asset: hospital_medicine_cabinet | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Persona: clinical_lab_pro
// Features: Recessed glass-front upper pharmacy display, stocked shelves, sliding drawers, digital climate header & sharps bin.

export const meta = {
    id: 'hospital_medicine_cabinet',
    name: 'Hospital Medicine Cabinet',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_storage', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['hospital', 'clinic', 'medicine', 'cabinet', 'pharmacy', 'medical', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'mint_ward', 'icu_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.92, min: 0.78, max: 1.12, step: 0.06 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical White Pharmacy', values: { colorway: 'clinical_white', accentColor: '', widthSpan: 0.92, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Unit', values: { colorway: 'mint_ward', accentColor: '', widthSpan: 0.78, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand ICU Supply Open', values: { colorway: 'icu_slate', accentColor: '', widthSpan: 1.12, shelfTiers: 4, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Ward', values: { colorway: 'clinical_white', accentColor: '#00E5FF', widthSpan: 0.96, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Mint Dispensary', values: { colorway: 'mint_ward', accentColor: '#FF3B6B', widthSpan: 1.04, shelfTiers: 4, openAmount: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['hospital_rolling_crash_cart', 'clinic_examination_bed', 'medical_iv_drip_stand', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'mint_ward', 'icu_slate'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.78, 1.12, 0.92);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothK = roleProfile ? roleProfile.smoothness : 2.5;

    const PALETTES = {
        clinical_white: { shell: '#EEF3F7', trim: '#C6D4E0', steel: '#B8C4D0', accent: '#D63D4A', teal: '#2E96A8', amber: '#B86A28', glow: '#00E5FF', dark: '#2F3640' },
        mint_ward: { shell: '#DFF2EC', trim: '#9DC9BC', steel: '#B8C4D0', accent: '#E04B5A', teal: '#277D8E', amber: '#C2742C', glow: '#4DF3C8', dark: '#2A383A' },
        icu_slate: { shell: '#4E5866', trim: '#38404C', steel: '#C2CDD8', accent: '#E54858', teal: '#3B96D4', amber: '#C8782B', glow: '#00E5FF', dark: '#22272F' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabD = 0.46 * S;
    const upperD = 0.40 * S;
    const wallT = 0.032 * S;
    const backT = 0.032 * S;
    const legH = 0.14 * S;
    const lowerH = 0.62 * S;
    const counterH = 0.04 * S;
    const upperH = 0.92 * S;
    const crownH = 0.095 * S;
    const lowerCenterY = legH + lowerH * 0.5;
    const counterTopY = legH + lowerH + counterH;
    const upperCenterY = counterTopY + upperH * 0.5;
    const upperCenterZ = -(cabD - upperD) * 0.5;
    const upperFrontZ = upperCenterZ + upperD * 0.5;
    const innerW = cabW - 2 * wallT;
    const upperInnerH = upperH - 2 * wallT;
    const upperRecessD = upperD - backT;
    const lowerInnerH = lowerH - 2 * wallT;
    const drawerGap = 0.016 * S;
    const drawerH = (lowerInnerH - drawerGap * 3) * 0.5;
    const drawerW = innerW - 0.016 * S;
    const drawerD = cabD - backT - 0.036 * S;
    const drawerStroke = 0.28 * S;
    const totalH = counterTopY + upperH + crownH;

    const L = strictLayout({
        S, cabW, cabD, upperD, wallT, backT, legH, lowerH, counterH, upperH, crownH,
        lowerCenterY, counterTopY, upperCenterY, upperCenterZ, upperFrontZ,
        innerW, upperInnerH, upperRecessD, lowerInnerH,
        drawerH, drawerW, drawerD, drawerStroke, totalH, shelfTiers
    });

    const matShell = makeMat('mat_cab_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.40, metalness: 0.04, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.06, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_cab_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
        color: pal.dark, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_cab_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.46, metalness: 0.04
    });
    const matTeal = makeMat('mat_med_teal', 'secondary_trim', {
        color: pal.teal, roughness: 0.48, metalness: 0.04
    });
    const matAmber = makeMat('mat_med_amber', 'primary_surface', {
        color: pal.amber, roughness: 0.16, metalness: 0.08
    });
    const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
        color: '#C8ECFA', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalCross = makeCanvasDecal('mat_decal_pharmacy', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C6D4E0';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        const cx = h * 0.5, cy = h * 0.5, arm = h * 0.30, thick = h * 0.13;
        ctx.fillStyle = pal.accent;
        ctx.fillRect(cx - thick * 0.5, cy - arm, thick, arm * 2);
        ctx.fillRect(cx - arm, cy - thick * 0.5, arm * 2, thick);
        ctx.fillStyle = '#253240';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PHARMACY', h * 0.96, h * 0.38, w - h * 1.12);
        ctx.fillStyle = '#4A6075';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('RX-04 · STERILE', h * 0.96, h * 0.70, w - h * 1.12);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.02, transparent: false });

    const matDecalScreen = makeCanvasDecal('mat_decal_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3C52';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('4.2°C', 24, h * 0.42, w * 0.48);
        ctx.fillStyle = '#6EF2B4';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('RH 44% · OK', 24, h * 0.78, w * 0.55);
        ctx.fillStyle = openAmount > 0.05 ? '#FF9E2C' : '#4DF3C8';
        ctx.fillRect(w * 0.64, h * 0.22, w * 0.30, h * 0.26);
        ctx.fillStyle = '#0D1B26';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(openAmount > 0.05 ? 'OPEN' : 'LOCKED', w * 0.79, h * 0.35, w * 0.28);
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i < 3 ? '#00E5FF' : '#254358';
            ctx.fillRect(w * 0.64 + i * 38, h * 0.62, 28, 26);
        }
    }, {
        width: 512, height: 192, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matDecalSharps = makeCanvasDecal('mat_decal_sharps', (ctx, w, h) => {
        ctx.fillStyle = '#FFF5F5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D63D4A';
        ctx.fillRect(0, 0, w, h * 0.32);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHARPS', w * 0.5, h * 0.16, w * 0.88);
        ctx.fillStyle = '#2A2F36';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('BIO-SAFE', w * 0.5, h * 0.66, w * 0.88);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_shell) matByName.mat_cab_shell.color.set(p.shell);
        if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
        if (matByName.mat_cab_steel) matByName.mat_cab_steel.color.set(p.steel);
        if (matByName.mat_cab_accent) matByName.mat_cab_accent.color.set(p.accent);
        if (matByName.mat_med_teal) matByName.mat_med_teal.color.set(p.teal);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(g);
            setDayEmissive(matByName.mat_cab_glow, g, 0.25);
            setNightEmissive(matByName.mat_cab_glow, g, 1.45);
        }
        if (matByName.mat_decal_telemetry) {
            setDayEmissive(matByName.mat_decal_telemetry, '#FFFFFF', 0.28);
            setNightEmissive(matByName.mat_decal_telemetry, '#FFFFFF', 1.15);
        }
    });

    // 1. Base Legs & Stretcher Chassis (Zero Orphaned Legs)
    const rLegTop = 0.024 * S;
    const rLegBot = 0.018 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [rLegBot * 1.25, 0], [rLegBot * 1.25, 0.018 * S],
        [rLegBot, 0.024 * S], [rLegTop, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]
    ], 10);
    const padGeo = makeLatheProfile([
        [0, 0], [rLegBot * 1.38, 0], [rLegBot * 1.38, 0.014 * S], [0, 0.014 * S]
    ], 10);
    const legOffX = L.cabW * 0.5 - 0.075 * S;
    const legOffZ = L.cabD * 0.5 - 0.070 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`cab_leg_${tag}`, legGeo, matSteel));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            const pad = makeMesh(`cab_foot_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * legOffX, 0, sz * legOffZ);
            animGroup.add(leg, pad);
        }
        makeStrutBetween(
            `cab_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffX, 0.065 * S, -legOffZ],
            [sx * legOffX, 0.065 * S, legOffZ],
            0.012 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween('cab_rear_stretcher', [-legOffX, 0.065 * S, -legOffZ], [legOffX, 0.065 * S, -legOffZ], 0.012 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    legGeo.dispose();
    padGeo.dispose();

    const plinthFrame = makeMesh('cab_lower_plinth', makeRoundedBox(L.cabW - 0.04 * S, 0.036 * S, L.cabD - 0.04 * S, 0.008 * S, 2, smoothK), matTrim);
    plinthFrame.position.set(0, L.legH - 0.006 * S, 0);
    animGroup.add(plinthFrame);

    // 2. Lower Cabinet Carcass (True Recessed Cavity for Sliding Drawers)
    const lowerBody = markNamedPart(makeMesh(
        'cab_lower_carcass',
        makeRecessedPanel(L.cabW, L.lowerH, L.cabD, L.wallT, L.cabD - L.backT, 0.010 * S, { upAxis: '+z' }),
        matShell
    ));
    lowerBody.position.set(0, L.lowerCenterY, 0);
    animGroup.add(lowerBody);

    const midDivider = makeMesh('cab_drawer_divider', makeRoundedBox(L.innerW + 0.008 * S, 0.016 * S, L.cabD - L.backT - 0.02 * S, 0.004 * S, 1, 2.5), matTrim);
    midDivider.position.set(0, L.lowerCenterY, -0.01 * S);
    animGroup.add(midDivider);

    // Ergonomic Stainless Countertop Ledge
    const counterMesh = markNamedPart(makeMesh(
        'cab_stainless_counter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, L.counterH, L.cabD + 0.018 * S, 0.010 * S, 2, smoothK)),
        matSteel
    ));
    counterMesh.position.set(0, L.counterTopY - L.counterH * 0.5, 0.006 * S);
    animGroup.add(counterMesh);

    // 3. Sliding Medical Drawers (prismatic_slide with +Y Recessed Trays)
    const drawerSpecs = [
        { name: 'top', y: L.lowerCenterY + L.drawerH * 0.5 + 0.012 * S, ratio: openAmount, stocked: true },
        { name: 'bot', y: L.lowerCenterY - L.drawerH * 0.5 - 0.012 * S, ratio: openAmount * 0.35, stocked: false }
    ];
    let drawerTopOff = null;
    for (const ds of drawerSpecs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${ds.name}_pivot`, animGroup, [0, ds.y, L.cabD * 0.5 - 0.016 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: ds.ratio
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${ds.name}_offset`, { pos: [0, 0, ds.ratio * L.drawerStroke] });
        if (ds.name === 'top') drawerTopOff = dOff;

        const dBox = makeMesh(
            `cab_drawer_box_${ds.name}`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matTrim
        );
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = markNamedPart(makeMesh(
            `cab_drawer_front_${ds.name}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.006 * S, 0.024 * S, 0.008 * S, 2, smoothK)),
            matShell
        ));
        dFront.position.set(0, 0, 0.010 * S);

        const dHandle = makeMesh(
            `cab_drawer_pull_${ds.name}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.34, 0.020 * S, 0.020 * S, 0.006 * S, 1, 2.6)),
            matSteel
        );
        dHandle.position.set(0, 0.022 * S, 0.036 * S);
        for (const hsx of [-1, 1]) {
            const post = makeMesh(`cab_drawer_post_${ds.name}_${hsx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.024 * S, 8), matSteel);
            post.rotation.x = Math.PI * 0.5;
            post.position.set(hsx * (L.drawerW * 0.13), 0.022 * S, 0.024 * S);
            dOff.add(post);
        }
        const labelBar = makeMesh(`cab_drawer_label_${ds.name}`, makeRoundedBox(0.14 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTeal);
        labelBar.position.set(0, -0.026 * S, 0.023 * S);
        dOff.add(dBox, dFront, dHandle, labelBar);

        if (ds.stocked) {
            for (const bx of [-0.22, 0.0, 0.22]) {
                const pack = makeMesh(`drawer_med_pack_${bx < 0 ? 'r' : bx > 0 ? 'l' : 'c'}`, makeRoundedBox(0.14 * S, 0.036 * S, 0.18 * S, 0.006 * S, 1, 2.5), bx === 0 ? matAccent : matTeal);
                pack.position.set(bx * L.drawerW, -L.drawerH * 0.22, -L.drawerD * 0.48);
                pack.rotation.y = (rand() - 0.5) * 0.08;
                dOff.add(pack);
            }
        }
    }

    // 4. Upper Display Cabinet Carcass (True Recessed Cavity)
    const upperBody = markNamedPart(makeMesh(
        'cab_upper_carcass',
        makeRecessedPanel(L.cabW, L.upperH, L.upperD, L.wallT, L.upperRecessD, 0.010 * S, { upAxis: '+z' }),
        matShell
    ));
    upperBody.position.set(0, L.upperCenterY, L.upperCenterZ);
    animGroup.add(upperBody);

    // Interior Localized LED Strip under upper ceiling
    const ledHousing = makeMesh('cab_interior_led_rail', makeRoundedBox(L.innerW * 0.82, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.5), matSteel);
    ledHousing.position.set(0, L.counterTopY + L.upperH - L.wallT - 0.007 * S, L.upperFrontZ - 0.055 * S);
    const ledStrip = makeMesh('cab_interior_led_strip', makeRoundedBox(L.innerW * 0.78, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(0, L.counterTopY + L.upperH - L.wallT - 0.015 * S, L.upperFrontZ - 0.055 * S);
    animGroup.add(ledHousing, ledStrip);

    // Interior Glass Shelves & Stocked Pharmacy Supplies (driven by shelfTiers)
    const rBottle = 0.024 * S;
    const rCap = 0.016 * S;
    const bottleTallGeo = makeLatheProfile([
        [0, 0], [rBottle, 0], [rBottle, 0.085 * S], [rCap * 0.9, 0.108 * S],
        [rCap, 0.112 * S], [rCap, 0.132 * S], [0, 0.132 * S]
    ], 10);
    const bottleShortGeo = makeLatheProfile([
        [0, 0], [rBottle * 1.15, 0], [rBottle * 1.15, 0.060 * S], [rCap, 0.075 * S],
        [rCap * 1.05, 0.092 * S], [0, 0.092 * S]
    ], 10);

    const floorY = L.counterTopY + L.wallT;
    const tierStep = L.upperInnerH / (L.shelfTiers + 0.15);
    const shelfDepth = L.upperRecessD - 0.044 * S;
    const shelfZ = L.upperFrontZ - L.upperRecessD * 0.5 - 0.010 * S;

    // Bottom shelf First-Aid Box + Supplies
    const firstAidBox = markNamedPart(makeMesh('prop_first_aid_kit', makeRoundedBox(0.24 * S, 0.14 * S, 0.16 * S, 0.012 * S, 2, smoothK), matAccent));
    firstAidBox.position.set(-L.innerW * 0.24, floorY + 0.07 * S, shelfZ + 0.01 * S);
    firstAidBox.rotation.y = 0.05;
    const kitCrossH = makeMesh('prop_kit_cross_h', makeRoundedBox(0.068 * S, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.5), matShell);
    kitCrossH.position.set(0, 0, 0.082 * S);
    const kitCrossV = makeMesh('prop_kit_cross_v', makeRoundedBox(0.022 * S, 0.068 * S, 0.008 * S, 0.002 * S, 1, 2.5), matShell);
    kitCrossV.position.set(0, 0, 0.082 * S);
    firstAidBox.add(kitCrossH, kitCrossV);
    animGroup.add(firstAidBox);

    const supplyStack = makeMesh('prop_gauze_box', makeRoundedBox(0.20 * S, 0.11 * S, 0.15 * S, 0.008 * S, 1, 2.5), matTeal);
    supplyStack.position.set(L.innerW * 0.24, floorY + 0.055 * S, shelfZ - 0.01 * S);
    supplyStack.rotation.y = -0.04;
    animGroup.add(supplyStack);

    // Dynamic Glass Shelves + Bottles per tier
    for (let t = 1; t <= L.shelfTiers; t++) {
        const sy = floorY + t * tierStep;
        const shelf = markNamedPart(makeMesh(`cab_glass_shelf_${t}`, makeRoundedBox(L.innerW - 0.016 * S, 0.012 * S, shelfDepth, 0.004 * S, 1, 2.5), matGlass, false));
        shelf.position.set(0, sy, shelfZ);
        animGroup.add(shelf);

        for (const sx of [-1, 1]) {
            const bracket = makeMesh(`cab_shelf_pin_${t}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.012 * S, shelfDepth * 0.72, 0.003 * S, 1, 2.5), matSteel);
            bracket.position.set(sx * (L.innerW * 0.5 - 0.006 * S), sy - 0.011 * S, shelfZ);
            animGroup.add(bracket);
        }

        const itemCols = Math.max(3, Math.floor(L.innerW / (0.16 * S)));
        for (let c = 0; c < itemCols; c++) {
            const frac = itemCols === 1 ? 0 : (c / (itemCols - 1)) - 0.5;
            const px = frac * (L.innerW - 0.16 * S);
            const pz = shelfZ + (c % 2 === 0 ? 0.03 * S : -0.04 * S);
            const isTall = (t + c) % 2 === 0;
            const bMat = (t + c) % 3 === 0 ? matAmber : ((t + c) % 3 === 1 ? matTeal : matShell);
            const bottle = makeMesh(`prop_bottle_t${t}_${c}`, isTall ? bottleTallGeo : bottleShortGeo, bMat);
            bottle.position.set(px, sy + 0.006 * S, pz);
            bottle.rotation.y = (rand() - 0.5) * 0.4;
            animGroup.add(bottle);
        }
    }
    bottleTallGeo.dispose();
    bottleShortGeo.dispose();

    // 5. Double Hinged Glass Doors (Outward +Z Swing, Zero Clipping)
    const doorW = L.cabW * 0.5 - 0.008 * S;
    const doorH = L.upperH - 0.016 * S;
    const doorT = 0.024 * S;
    const frameW = 0.046 * S;
    const glassW = doorW - frameW * 2 + 0.008 * S;
    const glassH = doorH - frameW * 2 + 0.008 * S;
    const openRad = openAmount * 1.42;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.cabW * 0.5 - 0.008 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.upperCenterY, L.upperFrontZ + doorT * 0.5 + 0.004 * S], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 110] : [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn * openRad, 0] });

        const cx = -sgn * doorW * 0.5;
        const topRail = makeMesh(`door_${side}_rail_top`, makeRoundedBox(doorW, frameW, doorT, 0.006 * S, 2, smoothK), matShell);
        topRail.position.set(cx, doorH * 0.5 - frameW * 0.5, 0);
        const botRail = makeMesh(`door_${side}_rail_bot`, makeRoundedBox(doorW, frameW, doorT, 0.006 * S, 2, smoothK), matShell);
        botRail.position.set(cx, -doorH * 0.5 + frameW * 0.5, 0);
        const outerStile = makeMesh(`door_${side}_stile_outer`, makeRoundedBox(frameW, doorH - frameW * 2 + 0.004 * S, doorT - 0.002 * S, 0.005 * S, 2, smoothK), matShell);
        outerStile.position.set(-sgn * (frameW * 0.5), 0, 0);
        const innerStile = makeMesh(`door_${side}_stile_inner`, makeRoundedBox(frameW, doorH - frameW * 2 + 0.004 * S, doorT - 0.002 * S, 0.005 * S, 2, smoothK), matShell);
        innerStile.position.set(-sgn * (doorW - frameW * 0.5), 0, 0);

        const pane = markNamedPart(makeMesh(`door_${side}_glass`, makeRoundedBox(glassW, glassH, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false));
        pane.position.set(cx, 0, -0.002 * S);

        const handleX = -sgn * (doorW - frameW * 0.52);
        const handleBar = makeMesh(`door_${side}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.16 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matSteel);
        handleBar.position.set(handleX, -0.08 * S, doorT * 0.5 + 0.022 * S);
        for (const hy of [-0.06, 0.06]) {
            const stand = makeMesh(`door_${side}_standoff_${hy > 0 ? 't' : 'b'}`, new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.024 * S, 8), matSteel);
            stand.rotation.x = Math.PI * 0.5;
            stand.position.set(handleX, -0.08 * S + hy * S, doorT * 0.5 + 0.010 * S);
            doorOff.add(stand);
        }

        if (side === 'r') {
            const lockCyl = makeMesh('door_lock_cylinder', new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 10), matSteel);
            lockCyl.rotation.x = Math.PI * 0.5;
            lockCyl.position.set(handleX, 0.06 * S, doorT * 0.5 + 0.004 * S);
            doorOff.add(lockCyl);
        }

        doorOff.add(topRail, botRail, outerStile, innerStile, pane, handleBar);

        const rHinge = 0.010 * S;
        for (const hy of [-0.32, 0.32]) {
            const barrel = makeMesh(`cab_hinge_${side}_${hy > 0 ? 't' : 'b'}`, new THREE.CylinderGeometry(rHinge, rHinge, 0.044 * S, 8), matSteel);
            barrel.position.set(hingeX + sgn * 0.004 * S, L.upperCenterY + hy * S, L.upperFrontZ + 0.004 * S);
            animGroup.add(barrel);
        }
    }

    // 6. Top Clinical Crown Header (Pharmacy Plaque + Digital Climate Telemetry + Beacon)
    const crownY = L.counterTopY + L.upperH + L.crownH * 0.5;
    const crownMesh = markNamedPart(makeMesh(
        'cab_crown_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.crownH, L.upperD + 0.020 * S, 0.012 * S, 2, smoothK)),
        matTrim
    ));
    crownMesh.position.set(0, crownY, L.upperCenterZ + 0.006 * S);
    animGroup.add(crownMesh);

    const plaqueW = L.cabW * 0.44;
    const plaqueH = L.crownH * 0.68;
    const plaqueFrame = makeMesh('cab_pharmacy_plaque', makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.004 * S, 1, 2.5), matShell);
    mountOnBounds(plaqueFrame, crownMesh, '+z', 0.004 * S, [-L.cabW * 0.22, 0, 0], animGroup);
    mountSurfaceDecal('decal_pharmacy_sign', plaqueFrame, matDecalCross, [plaqueW * 0.94, plaqueH * 0.88], { face: '+z', surfaceOffset: 0.0045 });

    const screenW = L.cabW * 0.34;
    const screenH = L.crownH * 0.68;
    const screenBezel = makeMesh('cab_telemetry_bezel', makeRoundedBox(screenW, screenH, 0.018 * S, 0.004 * S, 1, 2.5), matRubber);
    mountOnBounds(screenBezel, crownMesh, '+z', 0.004 * S, [L.cabW * 0.24, 0, 0], animGroup);
    mountSurfaceDecal('decal_telemetry_screen', screenBezel, matDecalScreen, [screenW * 0.88, screenH * 0.82], { face: '+z', surfaceOffset: 0.0045 });

    const rBeacon = 0.018 * S;
    const beaconBase = makeMesh('cab_status_beacon_base', new THREE.CylinderGeometry(rBeacon * 1.25, rBeacon * 1.35, 0.014 * S, 10), matSteel);
    beaconBase.position.set(L.cabW * 0.38, L.totalH + 0.005 * S, L.upperFrontZ - 0.06 * S);
    const beaconDome = makeMesh('cab_status_beacon_dome', new THREE.SphereGeometry(rBeacon, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matGlow, false);
    beaconDome.position.set(L.cabW * 0.38, L.totalH + 0.010 * S, L.upperFrontZ - 0.06 * S);
    animGroup.add(beaconBase, beaconDome);

    // 7. Hero Asymmetric Accent: Side-Mounted Biohazard Sharps Container (+X)
    const sharpsW = 0.13 * S;
    const sharpsH = 0.24 * S;
    const sharpsD = 0.16 * S;
    const sharpsX = L.cabW * 0.5 + sharpsW * 0.5 + 0.014 * S;
    const sharpsY = L.counterTopY + 0.20 * S;
    const sharpsBracket = makeMesh('cab_sharps_bracket', makeRoundedBox(0.030 * S, 0.14 * S, 0.10 * S, 0.005 * S, 1, 2.5), matSteel);
    sharpsBracket.position.set(L.cabW * 0.5 + 0.004 * S, sharpsY, L.upperCenterZ + 0.02 * S);
    const sharpsBody = markNamedPart(makeMesh('cab_sharps_bin', makeRoundedBox(sharpsW, sharpsH, sharpsD, 0.014 * S, 2, smoothK, 1.06), matAccent));
    sharpsBody.position.set(sharpsX, sharpsY, L.upperCenterZ + 0.02 * S);
    const sharpsLid = makeMesh('cab_sharps_lid', makeRoundedBox(sharpsW + 0.016 * S, 0.036 * S, sharpsD + 0.016 * S, 0.008 * S, 2, smoothK), matShell);
    sharpsLid.position.set(sharpsX, sharpsY + sharpsH * 0.5 + 0.014 * S, L.upperCenterZ + 0.02 * S);
    animGroup.add(sharpsBracket, sharpsBody, sharpsLid);
    mountSurfaceDecal('decal_sharps_label', sharpsBody, matDecalSharps, [sharpsD * 0.72, sharpsH * 0.44], { face: '+x', surfaceOffset: 0.005 });

    // 8. Rear Service Detail (-Z Face: Recessed Panel, Louvers, Power Inlet & Wall Brackets)
    const rearPanelZ = -L.cabD * 0.5;
    const rearService = markNamedPart(makeMesh(
        'cab_rear_service_panel',
        makeRecessedPanel(L.cabW * 0.74, L.lowerH * 0.68, 0.024 * S, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matTrim
    ));
    rearService.rotation.y = Math.PI;
    rearService.position.set(0, L.lowerCenterY, rearPanelZ - 0.008 * S);
    animGroup.add(rearService);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`cab_rear_louver_${i}`, makeRoundedBox(L.cabW * 0.58, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matSteel);
        louver.position.set(0, L.upperCenterY + 0.14 * S + i * 0.044 * S, rearPanelZ - 0.006 * S);
        animGroup.add(louver);
    }

    const powerBox = makeMesh('cab_rear_power_inlet', makeRoundedBox(0.11 * S, 0.09 * S, 0.026 * S, 0.006 * S, 1, 2.5), matRubber);
    powerBox.position.set(-L.cabW * 0.24, L.lowerCenterY - 0.14 * S, rearPanelZ - 0.018 * S);
    animGroup.add(powerBox);

    for (const sx of [-1, 1]) {
        const wallBracket = makeMesh(`cab_rear_anchor_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.075 * S, 0.032 * S, 0.005 * S, 1, 2.5), matSteel);
        wallBracket.position.set(sx * (L.cabW * 0.36), L.totalH - 0.05 * S, rearPanelZ - 0.010 * S);
        animGroup.add(wallBracket);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterTopY, L.cabD * 0.5 - 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.totalH, L.upperCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, floorY + 0.01 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (drawerTopOff) {
        addSocket('slot_1', drawerTopOff, [0, -L.drawerH * 0.22, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_hospital_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}