// Asset: office_lounge_sofa | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'office_lounge_sofa',
    name: 'Office Lounge Sofa',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'surface_placement', 'ambient_lighting'],
    sceneTags: ['sofa', 'lounge', 'seating', 'office', 'furniture', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_slate', options: ['nordic_slate', 'cognac_leather', 'sage_boucle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatCount: { type: 'select', group: 'proportion', default: '3', options: ['2', '3'] },
        hasThrowPillows: { type: 'boolean', group: 'structure', default: true },
        hasSideTableArm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Slate 3-Seater', values: { colorway: 'nordic_slate', accentColor: '', seatCount: '3', hasThrowPillows: true, hasSideTableArm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Loveseat', values: { colorway: 'sage_boucle', accentColor: '', seatCount: '2', hasThrowPillows: false, hasSideTableArm: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Cognac Lounge', values: { colorway: 'cognac_leather', accentColor: '', seatCount: '3', hasThrowPillows: true, hasSideTableArm: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'After-Hours Ambient Glow', values: { colorway: 'nordic_slate', accentColor: '#00E5FF', seatCount: '3', hasThrowPillows: false, hasSideTableArm: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cognac 2-Seater Studio', values: { colorway: 'cognac_leather', accentColor: '#FF9E2C', seatCount: '2', hasThrowPillows: true, hasSideTableArm: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['office_coffee_table', 'office_acoustic_pod', 'office_floor_lamp', 'office_modular_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_slate', 'cognac_leather', 'sage_boucle'], 'nordic_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatCount = pick(options.seatCount, ['2', '3'], '3');
    const hasThrowPillows = options.hasThrowPillows !== undefined ? Boolean(options.hasThrowPillows) : true;
    const hasSideTableArm = options.hasSideTableArm !== undefined ? Boolean(options.hasSideTableArm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatCount, hasThrowPillows, hasSideTableArm, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nordic_slate: {
            upholstery: '#4B5563',
            accentCloth: '#D97742',
            wood: '#A6784B',
            metal: '#C2CDD8',
            darkMetal: '#2B303A',
            glow: '#00E5FF',
            micro: 'cloth_fold',
            upholsteryRough: 0.88
        },
        cognac_leather: {
            upholstery: '#9A542C',
            accentCloth: '#E6D8C3',
            wood: '#5C3A21',
            metal: '#D4A24C',
            darkMetal: '#262930',
            glow: '#FF9E2C',
            micro: 'leather',
            upholsteryRough: 0.56
        },
        sage_boucle: {
            upholstery: '#6E8574',
            accentCloth: '#E2B45A',
            wood: '#C8A97E',
            metal: '#B8C4D0',
            darkMetal: '#373E48',
            glow: '#FFF2A6',
            micro: 'cloth_fold',
            upholsteryRough: 0.90
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const seats = seatCount === '2' ? 2 : 3;

    const baseInnerW = seats === 2 ? 1.28 : 1.90;
    const armW = 0.16 * S;
    const innerW = baseInnerW * S;
    const sofaW = innerW + armW * 2;
    const sofaD = 0.88 * S;
    const legH = 0.165 * S;
    const plinthH = 0.115 * S;
    const plinthBotY = legH - 0.015 * S;
    const plinthTopY = plinthBotY + plinthH;
    const seatCushH = 0.195 * S;
    const seatTopY = plinthTopY + seatCushH - 0.01 * S;
    const backShellH = 0.57 * S;
    const backShellD = 0.135 * S;
    const armH = 0.37 * S;

    const L = strictLayout({
        S,
        seats,
        sofaW,
        innerW,
        sofaD,
        armW,
        armH,
        legH,
        plinthH,
        plinthBotY,
        plinthTopY,
        seatCushH,
        seatTopY,
        seatCushD: sofaD - backShellD - 0.02 * S,
        backShellH,
        backShellD,
        backTopY: plinthTopY + backShellH,
        cushGap: 0.014 * S,
        sideTableW: 0.24 * S,
        sideTableD: 0.44 * S,
        sideTableThick: 0.028 * S,
        smooth: Math.min(2.55, Math.max(2.15, roleProfile.smoothness || 2.35)),
        bevelSeg: Math.max(2, roleProfile.bevelSegments || 2)
    });

    const matUpholstery = makeMat('mat_sofa_upholstery', 'primary_surface', {
        color: pal.upholstery,
        roughness: pal.upholsteryRough,
        metalness: 0.02,
        microKind: pal.micro,
        weathering: roleProfile.weatheringPreset
    });
    const matAccentCloth = makeMat('mat_sofa_accent_cloth', 'cloth_accent', {
        color: pal.accentCloth,
        roughness: 0.90,
        metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_sofa_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matMetal = makeMat('mat_sofa_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_sofa_dark_metal', 'secondary_trim', {
        color: pal.darkMetal,
        roughness: 0.42,
        metalness: 0.46,
        hdrMetalness: 0.80
    });
    const matGlow = makeMat('mat_sofa_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const hubDecalMat = makeCanvasDecal('decal_power_hub', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(w * 0.27, h * 0.37, w * 0.46, h * 0.10);
        ctx.fillRect(w * 0.27, h * 0.55, w * 0.46, h * 0.10);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('USB-C', w * 0.5, h * 0.30, w * 0.68);
        ctx.fillText('65W PD', w * 0.5, h * 0.80, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

    const badgeDecalMat = makeCanvasDecal('decal_brand_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STUDIO LOUNGE', w * 0.5, h * 0.5, w * 0.84);
    }, { width: 512, height: 128, transparent: false, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sofa_upholstery) {
            matByName.mat_sofa_upholstery.color.set(p.upholstery);
            setBasePbr(matByName.mat_sofa_upholstery, { roughness: p.upholsteryRough });
        }
        if (matByName.mat_sofa_accent_cloth) matByName.mat_sofa_accent_cloth.color.set(p.accentCloth);
        if (matByName.mat_sofa_wood) matByName.mat_sofa_wood.color.set(p.wood);
        if (matByName.mat_sofa_metal) matByName.mat_sofa_metal.color.set(p.metal);
        if (matByName.mat_sofa_dark_metal) matByName.mat_sofa_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_sofa_glow) {
            matByName.mat_sofa_glow.color.set(g);
            setDayEmissive(matByName.mat_sofa_glow, g, 0.18);
            setNightEmissive(matByName.mat_sofa_glow, g, 1.45);
        }
    });

    // 1. Structural Plinth Base & Under-Chassis Stretchers
    const plinthMesh = markNamedPart(makeMesh(
        'sofa_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW - 0.02 * S, L.plinthH, L.sofaD - 0.02 * S, 0.022 * S, L.bevelSeg, L.smooth)),
        matWood
    ));
    plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const underRailY = L.plinthBotY - 0.012 * S;
    const legInsetX = L.sofaW * 0.5 - 0.11 * S;
    const legInsetZ = L.sofaD * 0.5 - 0.11 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.017 * S, 0],
        [0.021 * S, 0.045 * S],
        [0.032 * S, L.legH + 0.015 * S],
        [0, L.legH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.008 * S],
        [0.019 * S, 0.008 * S],
        [0.023 * S, 0.056 * S],
        [0, 0.056 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [0.021 * S, 0],
        [0.021 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legInsetX;
            const lz = sz * legInsetZ;
            const leg = markNamedPart(makeMesh(`sofa_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`sofa_ferrule_${tag}`, ferruleGeo, matMetal);
            ferrule.position.set(lx, 0, lz);
            const glide = makeMesh(`sofa_glide_${tag}`, glideGeo, matDarkMetal);
            glide.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule, glide);
        }
        makeStrutBetween(
            `sofa_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legInsetX, underRailY, -legInsetZ],
            [sx * legInsetX, underRailY, legInsetZ],
            0.014 * S,
            matDarkMetal,
            { parent: animGroup, embed: 0.018 * S }
        );
    }
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `sofa_stretcher_long_${sz > 0 ? 'f' : 'b'}`,
            [-legInsetX, underRailY, sz * legInsetZ],
            [legInsetX, underRailY, sz * legInsetZ],
            0.014 * S,
            matDarkMetal,
            { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();

    // Center support rail for 3-seater stability
    if (L.seats === 3) {
        makeStrutBetween('sofa_center_brace', [0, underRailY, -legInsetZ], [0, underRailY, legInsetZ], 0.015 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S });
    }

    // Localized Under-Plinth Ambient LED Bar (Night Accent <= 10%)
    const ledHousing = makeMesh(
        'sofa_ambient_led_housing',
        makeRoundedBox(L.innerW * 0.78, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.5),
        matDarkMetal
    );
    ledHousing.position.set(0, L.plinthBotY - 0.004 * S, L.sofaD * 0.5 - 0.08 * S);
    const ledStrip = markNamedPart(makeMesh(
        'sofa_ambient_led_strip',
        makeRoundedBox(L.innerW * 0.74, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    ));
    ledStrip.position.set(0, L.plinthBotY - 0.010 * S, L.sofaD * 0.5 - 0.074 * S);
    animGroup.add(ledHousing, ledStrip);

    // 2. Sculpted Armrests with Architectural Recessed Side Panels
    const armGeo = makeRoundedBox(L.armW, L.armH, L.sofaD - 0.03 * S, 0.048 * S, 3, 2.25);
    const sideRecessH = L.armH * 0.62;
    const sideRecessD = L.sofaD * 0.68;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * (L.sofaW * 0.5 - L.armW * 0.5);
        const armMesh = markNamedPart(makeMesh(`sofa_arm_${tag}`, armGeo, matUpholstery));
        armMesh.position.set(armX, L.plinthTopY + L.armH * 0.5 - 0.012 * S, 0);
        animGroup.add(armMesh);

        const panelGeo = makeRecessedPanel(
            0.034 * S,
            sideRecessH,
            sideRecessD,
            0.022 * S,
            0.014 * S,
            0.006 * S,
            { upAxis: sgn > 0 ? '+x' : '-x' }
        );
        const sidePanel = makeMesh(`sofa_arm_panel_${tag}`, panelGeo, matWood);
        sidePanel.position.set(sgn * (L.sofaW * 0.5 - 0.008 * S), L.plinthTopY + L.armH * 0.44, 0);
        animGroup.add(sidePanel);

        const bracket = makeMesh(
            `sofa_arm_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, L.sofaD * 0.74, 0.006 * S, 1, 2.5)),
            matMetal
        );
        bracket.position.set(sgn * (L.sofaW * 0.5 - 0.012 * S), L.plinthTopY + 0.012 * S, 0);
        animGroup.add(bracket);
    }
    armGeo.dispose();

    // 3. Outer Backrest Shell & Acoustic Wood Slatted Rear Facade (Back 3/4 Polish)
    const backZ = -L.sofaD * 0.5 + L.backShellD * 0.5 + 0.01 * S;
    const backShell = markNamedPart(makeMesh(
        'sofa_backrest_shell',
        makeRoundedBox(L.sofaW - 0.04 * S, L.backShellH, L.backShellD, 0.045 * S, 3, 2.25),
        matUpholstery
    ));
    backShell.position.set(0, L.plinthTopY + L.backShellH * 0.5 - 0.015 * S, backZ);
    animGroup.add(backShell);

    const rearPanelW = L.sofaW - 0.16 * S;
    const rearPanelH = L.backShellH * 0.72;
    const rearRecess = markNamedPart(makeMesh(
        'sofa_rear_acoustic_panel',
        makeRecessedPanel(rearPanelW, rearPanelH, 0.038 * S, 0.030 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearRecess.position.set(0, L.plinthTopY + L.backShellH * 0.48, -L.sofaD * 0.5 + 0.016 * S);
    animGroup.add(rearRecess);

    const slatCount = L.seats === 2 ? 7 : 11;
    const slatSpanW = rearPanelW - 0.10 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, rearPanelH - 0.07 * S, 0.016 * S, 0.005 * S, 1, 2.5));
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount > 1 ? (i / (slatCount - 1)) - 0.5 : 0;
        const slat = makeMesh(`sofa_rear_slat_${i + 1}`, slatGeo, matWood);
        slat.position.set(u * slatSpanW, L.plinthTopY + L.backShellH * 0.48, -L.sofaD * 0.5 + 0.006 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const rearBadgePlate = makeMesh(
        'sofa_rear_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.040 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matMetal
    );
    rearBadgePlate.position.set(0, L.plinthBotY + L.plinthH * 0.5, -L.sofaD * 0.5 + 0.008 * S);
    animGroup.add(rearBadgePlate);
    mountSurfaceDecal('sofa_rear_badge_decal', rearBadgePlate, badgeDecalMat, [0.135 * S, 0.032 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 4. Plump Multi-Segment Seat Cushions & Ergonomic Angled Back Cushions
    const seatCushW = (L.innerW - L.cushGap * (L.seats + 1)) / L.seats;
    const seatCushZ = L.backShellD * 0.5 + 0.01 * S;
    const seatCushGeo = makeRoundedBox(seatCushW, L.seatCushH, L.seatCushD, 0.064 * S, 3, 2.2);
    const backCushH = L.backShellH * 0.78;
    const backCushD = 0.165 * S;
    const backCushGeo = makeRoundedBox(seatCushW * 0.98, backCushH, backCushD, 0.056 * S, 3, 2.2);
    const rTuft = 0.015 * S;
    const tuftGeo = makeLatheProfile([
        [0, 0],
        [rTuft, 0.003 * S],
        [rTuft * 0.92, 0.011 * S],
        [0, 0.014 * S]
    ], 10);

    for (let i = 0; i < L.seats; i++) {
        const cx = -L.innerW * 0.5 + L.cushGap + seatCushW * 0.5 + i * (seatCushW + L.cushGap);
        const seatCush = markNamedPart(makeMesh(`sofa_seat_cushion_${i + 1}`, seatCushGeo, matUpholstery));
        seatCush.position.set(cx, L.plinthTopY + L.seatCushH * 0.5 - 0.01 * S, seatCushZ);
        animGroup.add(seatCush);

        const backCush = markNamedPart(makeMesh(`sofa_back_cushion_${i + 1}`, backCushGeo, matUpholstery));
        backCush.position.set(cx, L.seatTopY + backCushH * 0.44, backZ + L.backShellD * 0.5 + backCushD * 0.34);
        backCush.rotation.x = -0.16;
        animGroup.add(backCush);

        for (const tx of [-seatCushW * 0.22, seatCushW * 0.22]) {
            const tuft = makeMesh(`sofa_tuft_${i + 1}_${tx > 0 ? 'l' : 'r'}`, tuftGeo, matMetal);
            tuft.position.set(cx + tx, L.seatTopY + backCushH * 0.46, backZ + L.backShellD * 0.5 + backCushD * 0.80);
            tuft.rotation.x = Math.PI * 0.5 - 0.16;
            animGroup.add(tuft);
        }

        addSocket(`seat_point_${i + 1}`, animGroup, [cx, L.seatTopY, seatCushZ + 0.04 * S], [0, 0, 0], {
            accepts: ['character_rider', 'character_driver']
        });
    }
    seatCushGeo.dispose();
    backCushGeo.dispose();
    tuftGeo.dispose();

    // 5. Optional Asymmetric Throw Pillows & Folded Knit Blanket
    if (hasThrowPillows) {
        const pillowGeo = makeRoundedBox(0.34 * S, 0.31 * S, 0.125 * S, 0.056 * S, 3, 2.15);
        const pilL = markNamedPart(makeMesh('sofa_throw_pillow_l', pillowGeo, matAccentCloth));
        pilL.position.set(L.innerW * 0.5 - 0.19 * S, L.seatTopY + 0.14 * S, backZ + L.backShellD * 0.5 + 0.20 * S);
        pilL.rotation.set(-0.22, -0.44 + (rand() - 0.5) * 0.06, 0.11);

        const pilR = markNamedPart(makeMesh('sofa_throw_pillow_r', pillowGeo, matAccentCloth));
        pilR.position.set(-L.innerW * 0.5 + 0.21 * S, L.seatTopY + 0.135 * S, backZ + L.backShellD * 0.5 + 0.22 * S);
        pilR.rotation.set(-0.18, 0.36 + (rand() - 0.5) * 0.06, -0.09);

        const blanketTop = markNamedPart(makeMesh(
            'sofa_throw_blanket_top',
            makeRoundedBox(L.armW + 0.036 * S, 0.032 * S, 0.34 * S, 0.015 * S, 2, 2.2),
            matAccentCloth
        ));
        blanketTop.position.set(L.sofaW * 0.5 - L.armW * 0.5, L.plinthTopY + L.armH - 0.002 * S, 0.12 * S);

        const blanketDropOut = makeMesh(
            'sofa_throw_blanket_outer',
            makeRoundedBox(0.030 * S, 0.24 * S, 0.33 * S, 0.013 * S, 2, 2.2),
            matAccentCloth
        );
        blanketDropOut.position.set(L.sofaW * 0.5 + 0.006 * S, L.plinthTopY + L.armH - 0.125 * S, 0.12 * S);
        blanketDropOut.rotation.z = 0.04;

        const blanketDropIn = makeMesh(
            'sofa_throw_blanket_inner',
            makeRoundedBox(0.028 * S, 0.16 * S, 0.33 * S, 0.012 * S, 2, 2.2),
            matAccentCloth
        );
        blanketDropIn.position.set(L.sofaW * 0.5 - L.armW - 0.005 * S, L.plinthTopY + L.armH - 0.088 * S, 0.12 * S);
        blanketDropIn.rotation.z = -0.04;

        animGroup.add(pilL, pilR, blanketTop, blanketDropOut, blanketDropIn);
        pillowGeo.dispose();
    }

    // 6. Optional Integrated Right-Arm Laptop Side Table & USB-C Power Hub
    if (hasSideTableArm) {
        const tableX = -L.sofaW * 0.5 - L.sideTableW * 0.36;
        const tableY = L.plinthTopY + L.armH + 0.018 * S;
        const tableZ = 0.06 * S;

        const sideTable = markNamedPart(makeMesh(
            'sofa_side_table_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.sideTableW, L.sideTableThick, L.sideTableD, 0.012 * S, 2, 2.5)),
            matWood
        ));
        sideTable.position.set(tableX, tableY, tableZ);
        animGroup.add(sideTable);

        for (const sz of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(
                `sofa_side_table_strut_${sz > 0 ? 'f' : 'b'}`,
                [-L.sofaW * 0.5 + 0.02 * S, L.plinthTopY + 0.02 * S, tableZ + sz],
                [tableX - 0.02 * S, tableY - 0.006 * S, tableZ + sz],
                0.013 * S,
                matMetal,
                { parent: animGroup, embed: 0.016 * S }
            );
        }

        const rHub = 0.042 * S;
        const hubBezelGeo = makeLatheProfile([
            [0, 0],
            [rHub, 0],
            [rHub, 0.012 * S],
            [rHub * 0.90, 0.016 * S],
            [0, 0.016 * S]
        ], 16);
        const hubBezel = markNamedPart(makeMesh('sofa_power_hub_bezel', hubBezelGeo, matMetal));
        hubBezel.position.set(tableX, tableY + L.sideTableThick * 0.5 - 0.004 * S, tableZ - L.sideTableD * 0.28);
        animGroup.add(hubBezel);
        hubBezelGeo.dispose();

        mountSurfaceDecal('sofa_power_hub_decal', hubBezel, hubDecalMat, [rHub * 1.65, rHub * 1.65], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        const hubLedGeo = makeLatheProfile([
            [0, 0],
            [0.010 * S, 0],
            [0.010 * S, 0.007 * S],
            [0, 0.007 * S]
        ], 10);
        const hubLed = makeMesh('sofa_power_hub_led', hubLedGeo, matGlow, false);
        hubLed.position.set(tableX + 0.056 * S, tableY + L.sideTableThick * 0.5 - 0.001 * S, tableZ - L.sideTableD * 0.28);
        animGroup.add(hubLed);
        hubLedGeo.dispose();

        addSocket('cup_slot', animGroup, [tableX, tableY + L.sideTableThick * 0.5, tableZ + L.sideTableD * 0.16], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    // Primary Ergonomic Seat Socket & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, seatCushZ + 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver']
    });
    addAutoCollider([plinthMesh, backShell], { name: 'col_sofa_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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