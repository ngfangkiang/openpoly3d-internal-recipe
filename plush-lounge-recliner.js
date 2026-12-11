// Asset: plush_lounge_recliner | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic articulated lounge recliner with hinged backrest, flip-out scissor footrest, side lever, and optional cup/console kit.

export const meta = {
    id: 'plush_lounge_recliner',
    name: 'Plush Lounge Recliner',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'recline_mechanism', 'footrest_extend', 'cup_holder'],
    sceneTags: ['recliner', 'armchair', 'chair', 'lounge', 'furniture', 'interior', 'living_room', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cognac_leather', options: ['cognac_leather', 'sage_velvet', 'midnight_theater'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.66, step: 0.04 },
        hasSideTableAndCup: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cognac Leather Hero', values: { colorway: 'cognac_leather', accentColor: '', seatWidth: 0.56, hasSideTableAndCup: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reading Chair', values: { colorway: 'sage_velvet', accentColor: '', seatWidth: 0.48, hasSideTableAndCup: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Recline Theater', values: { colorway: 'midnight_theater', accentColor: '', seatWidth: 0.66, hasSideTableAndCup: true, reclineAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cinema Night Lounge', values: { colorway: 'midnight_theater', accentColor: '#00E5FF', seatWidth: 0.60, hasSideTableAndCup: true, reclineAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Sage Recliner', values: { colorway: 'sage_velvet', accentColor: '#FF9E2C', seatWidth: 0.56, hasSideTableAndCup: false, reclineAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['midcentury_coffee_table', 'warm_arc_floor_lamp', 'tufted_storage_ottoman', 'walnut_media_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cognac_leather', 'sage_velvet', 'midnight_theater'], 'cognac_leather');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.66, 0.56);
    const hasSideTableAndCup = options.hasSideTableAndCup !== undefined ? Boolean(options.hasSideTableAndCup) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasSideTableAndCup, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cognac_leather: { primary: '#9A5B32', trim: '#754120', pillow: '#E5D3B3', wood: '#5E3A20', brass: '#D4A24C', steel: '#343A44', glow: '#FF9E2C' },
        sage_velvet: { primary: '#5B7C65', trim: '#415B49', pillow: '#F2E5CF', wood: '#8B5E3C', brass: '#D8B15C', steel: '#3F4650', glow: '#FFE082' },
        midnight_theater: { primary: '#2F384A', trim: '#202633', pillow: '#C93B4B', wood: '#3A2A22', brass: '#B8C4D0', steel: '#232830', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cognac_leather;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        armW: 0.165 * S,
        totalW: (seatWidth + 0.33) * S,
        seatH: 0.45 * S,
        seatD: 0.56 * S,
        footH: 0.085 * S,
        baseH: 0.18 * S,
        cushionH: 0.195 * S,
        armH: 0.62 * S,
        armD: 0.72 * S,
        backH: 0.68 * S,
        backD: 0.18 * S,
        footrestH: 0.27 * S,
        footrestD: 0.085 * S,
        reclineRad: reclineAmount * 0.62,
        footrestRad: reclineAmount * 1.36,
        footrestLiftY: reclineAmount * 0.045 * S,
        footrestFwdZ: reclineAmount * 0.14 * S,
        leverRad: reclineAmount * 0.72,
        smooth: roleProfile.smoothness || 2.25
    });

    const isVelvet = colorway === 'sage_velvet';
    const matUpholstery = makeMat('mat_recliner_upholstery', 'primary_surface', {
        color: pal.primary,
        roughness: isVelvet ? 0.86 : 0.74,
        metalness: 0.02,
        microKind: isVelvet ? 'cloth_fold' : 'leather'
    });
    const matTrimFabric = makeMat('mat_recliner_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: isVelvet ? 0.88 : 0.78,
        metalness: 0.02,
        microKind: isVelvet ? 'cloth_fold' : 'leather'
    });
    const matPillow = makeMat('mat_recliner_pillow', 'cloth_accent', {
        color: pal.pillow,
        roughness: 0.86,
        metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_recliner_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.68,
        metalness: 0.03
    });
    const matBrass = makeMat('mat_recliner_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_recliner_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_recliner_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_recliner_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1F16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F3D48B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER LOUNGE', w * 0.5, h * 0.42, w - 36);
        ctx.font = '20px sans-serif';
        ctx.fillStyle = '#C9A86A';
        ctx.fillText('EST. 1968 · NO. 04', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    const consoleDecalMat = makeCanvasDecal('mat_recliner_console_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#525C6B';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#B8C4D0';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.28, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E232B';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('▲', w * 0.5, h * 0.28, 36);
        ctx.fillStyle = '#B8C4D0';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.60, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E232B';
        ctx.fillText('▼', w * 0.5, h * 0.60, 36);
        ctx.fillStyle = '#0F1318';
        ctx.fillRect(w * 0.28, h * 0.80, w * 0.44, h * 0.11);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('USB', w * 0.5, h * 0.855, w * 0.40);
    }, { width: 128, height: 256, roughness: 0.28, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cognac_leather;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_recliner_upholstery) matByName.mat_recliner_upholstery.color.set(p.primary);
        if (matByName.mat_recliner_trim) matByName.mat_recliner_trim.color.set(p.trim);
        if (matByName.mat_recliner_pillow) matByName.mat_recliner_pillow.color.set(p.pillow);
        if (matByName.mat_recliner_wood) matByName.mat_recliner_wood.color.set(p.wood);
        if (matByName.mat_recliner_brass) matByName.mat_recliner_brass.color.set(p.brass);
        if (matByName.mat_recliner_steel) matByName.mat_recliner_steel.color.set(p.steel);
        if (matByName.mat_recliner_glow) {
            matByName.mat_recliner_glow.color.set(g);
            setDayEmissive(matByName.mat_recliner_glow, g, 0.18);
            setNightEmissive(matByName.mat_recliner_glow, g, 1.45);
        }
    });

    // ---- 1. Base Plinth, Steel Sub-Frame & Turned Legs ----
    const plinthY = L.footH + L.baseH * 0.5;
    const basePlinth = markNamedPart(makeMesh(
        'recliner_base_plinth',
        makeRoundedBox(L.seatW + L.armW * 1.72, L.baseH, L.armD - 0.04 * S, 0.024 * S, 2, 2.4),
        matTrimFabric
    ));
    basePlinth.position.set(0, plinthY, -0.02 * S);
    animGroup.add(basePlinth);

    const woodSkirt = makeMesh(
        'recliner_wood_apron',
        makeRoundedBox(L.seatW + L.armW * 1.76, 0.045 * S, L.armD - 0.02 * S, 0.012 * S, 2, 2.5),
        matWood
    );
    woodSkirt.position.set(0, L.footH + 0.018 * S, -0.02 * S);
    animGroup.add(woodSkirt);

    const underFrame = makeMesh(
        'recliner_under_frame',
        makeRoundedBox(L.seatW * 0.86, 0.04 * S, L.seatD * 0.78, 0.008 * S, 1, 2.5),
        matSteel
    );
    underFrame.position.set(0, L.footH + 0.005 * S, 0);
    animGroup.add(underFrame);

    const legGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.03 * S], [0.036 * S, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]], 10);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.027 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const legOffX = (L.seatW + L.armW * 1.40) * 0.5;
    const legOffZFront = L.armD * 0.5 - 0.11 * S;
    const legOffZBack = -L.armD * 0.5 + 0.08 * S;

    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        for (const [tagZ, lz] of [['f', legOffZFront], ['b', legOffZBack]]) {
            const leg = markNamedPart(makeMesh(`recliner_leg_${tagX}_${tagZ}`, legGeo, matWood));
            leg.position.set(sx * legOffX, 0, lz);
            const ferrule = makeMesh(`recliner_ferrule_${tagX}_${tagZ}`, ferruleGeo, matBrass);
            ferrule.position.set(sx * legOffX, 0, lz);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(
            `recliner_stretcher_${tagX}`,
            [sx * legOffX, L.footH - 0.015 * S, legOffZBack],
            [sx * legOffX, L.footH - 0.015 * S, legOffZFront],
            0.013 * S,
            matSteel,
            { parent: animGroup, embed: 0.015 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const underGlow = makeMesh(
        'recliner_under_glow',
        makeRoundedBox(L.seatW * 0.72, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    underGlow.position.set(0, L.footH - 0.002 * S, legOffZFront - 0.01 * S);
    animGroup.add(underGlow);

    // ---- 2. Plush Seat Cushion & Front Waterfall Bolster ----
    const seatCushionY = L.seatH - L.cushionH * 0.5;
    const seatCushion = markNamedPart(makeMesh(
        'recliner_seat_cushion',
        makeRoundedBox(L.seatW + 0.02 * S, L.cushionH, L.seatD, 0.068 * S, 3, 2.18),
        matUpholstery
    ));
    seatCushion.position.set(0, seatCushionY, 0.03 * S);
    animGroup.add(seatCushion);

    const seatFrontRoll = makeMesh(
        'recliner_seat_bolster_front',
        makeRoundedBox(L.seatW + 0.01 * S, 0.095 * S, 0.11 * S, 0.044 * S, 3, 2.15),
        matUpholstery
    );
    seatFrontRoll.position.set(0, L.seatH - 0.055 * S, L.seatD * 0.5 + 0.015 * S);
    animGroup.add(seatFrontRoll);

    const seatWelt = makeMesh(
        'recliner_seat_welt',
        makeRoundedBox(L.seatW + 0.026 * S, 0.022 * S, L.seatD - 0.04 * S, 0.010 * S, 2, 2.4),
        matTrimFabric
    );
    seatWelt.position.set(0, L.footH + L.baseH + 0.008 * S, 0.02 * S);
    animGroup.add(seatWelt);

    // ---- 3. Sculpted Armrests, Front Wood Fascia & Brass Studs ----
    const armCenterX = L.seatW * 0.5 + L.armW * 0.5;
    const armBodyH = L.armH - L.footH - 0.09 * S;
    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * armCenterX;

        const armBase = markNamedPart(makeMesh(
            `recliner_arm_base_${tag}`,
            makeRoundedBox(L.armW, armBodyH, L.armD, 0.030 * S, 2, 2.35),
            matTrimFabric
        ));
        armBase.position.set(ax, L.footH + armBodyH * 0.5 + 0.01 * S, -0.02 * S);
        animGroup.add(armBase);

        const armPad = markNamedPart(makeMesh(
            `recliner_arm_pad_${tag}`,
            makeRoundedBox(L.armW + 0.032 * S, 0.115 * S, L.armD + 0.025 * S, 0.052 * S, 3, 2.18),
            matUpholstery
        ));
        armPad.position.set(ax + sgn * 0.008 * S, L.armH - 0.042 * S, -0.01 * S);
        animGroup.add(armPad);

        const armTrim = makeMesh(
            `recliner_arm_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW * 0.72, armBodyH * 0.76, 0.024 * S, 0.008 * S, 2, 2.5)),
            matWood
        );
        armTrim.position.set(ax, L.footH + armBodyH * 0.48 + 0.01 * S, L.armD * 0.5 - 0.015 * S);
        animGroup.add(armTrim);

        for (let i = 0; i < 3; i++) {
            const stud = makeMesh(`recliner_arm_stud_${tag}_${i + 1}`, studGeo, matBrass);
            stud.position.set(
                ax,
                L.footH + armBodyH * (0.24 + i * 0.25) + 0.01 * S,
                L.armD * 0.5 + 0.001 * S
            );
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // ---- 4. Right-Side (-X) Recline Lever (`lever_pivot`) ----
    const leverBaseX = -(armCenterX + L.armW * 0.5);
    const leverY = L.footH + L.baseH * 1.15;
    const leverZ = 0.08 * S;

    const leverPlate = makeMesh(
        'recliner_lever_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.10 * S, 0.12 * S, 0.006 * S, 2, 2.5)),
        matBrass
    );
    leverPlate.position.set(leverBaseX - 0.004 * S, leverY, leverZ);
    animGroup.add(leverPlate);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBaseX - 0.014 * S, leverY, leverZ], {
        role: 'recline_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-48, 0] }, defaultOpenRatio: reclineAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-L.leverRad, 0, 0] });

    const leverShaft = makeMesh(
        'recliner_lever_shaft',
        makeRoundedBox(0.036 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matSteel
    );
    leverShaft.position.set(-0.014 * S, 0, 0);
    const leverHandle = makeMesh(
        'recliner_lever_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.048 * S, 0.135 * S, 0.011 * S, 2, 2.3)),
        matWood
    );
    leverHandle.position.set(-0.034 * S, 0.018 * S, 0.045 * S);
    leverOff.add(leverShaft, leverHandle);

    // ---- 5. Articulated Backrest (`backrest_pivot` + Detailed Rear `-Z` Paneling) ----
    const backPivotY = L.seatH - 0.08 * S;
    const backPivotZ = -L.seatD * 0.5 + 0.03 * S;
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, backPivotY, backPivotZ], {
        role: 'recline_backrest', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-42, 0] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-L.reclineRad, 0, 0] });

    const lumbarH = L.backH * 0.36;
    const lumbar = markNamedPart(makeMesh(
        'recliner_back_lumbar',
        makeRoundedBox(L.seatW + 0.04 * S, lumbarH, L.backD * 0.95, 0.065 * S, 3, 2.18),
        matUpholstery
    ));
    lumbar.position.set(0, lumbarH * 0.5 + 0.01 * S, 0.015 * S);
    backrestOff.add(lumbar);

    const upperH = L.backH * 0.52;
    const upperBack = markNamedPart(makeMesh(
        'recliner_back_upper',
        makeRoundedBox(L.seatW + 0.09 * S, upperH, L.backD, 0.072 * S, 3, 2.18),
        matUpholstery
    ));
    upperBack.position.set(0, lumbarH + upperH * 0.44, -0.015 * S);
    backrestOff.add(upperBack);

    const headrest = markNamedPart(makeMesh(
        'recliner_headrest_pillow',
        makeRoundedBox(L.seatW * 0.88, 0.16 * S, 0.135 * S, 0.058 * S, 3, 2.15),
        matUpholstery
    ));
    headrest.position.set(0, L.backH - 0.03 * S, 0.025 * S);
    backrestOff.add(headrest);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = makeMesh(
            `recliner_back_wing_${tag}`,
            makeRoundedBox(0.115 * S, L.backH * 0.66, 0.16 * S, 0.045 * S, 3, 2.2),
            matUpholstery
        );
        wing.position.set(sgn * (L.seatW * 0.5 + 0.035 * S), L.backH * 0.54, 0.03 * S);
        wing.rotation.y = -sgn * 0.24;
        backrestOff.add(wing);

        makeStrutBetween(
            `recliner_hinge_bracket_${tag}`,
            [sgn * (L.seatW * 0.44), backPivotY - 0.06 * S, backPivotZ - 0.02 * S],
            [sgn * (L.seatW * 0.44), backPivotY + 0.03 * S, backPivotZ - 0.03 * S],
            0.018 * S,
            matSteel,
            { parent: animGroup, embed: 0.015 * S }
        );
    }

    // Back-3/4 sculpted rear shell, recessed panel & brass maker plaque
    const backShell = markNamedPart(makeMesh(
        'recliner_back_shell',
        makeRoundedBox(L.seatW + 0.06 * S, L.backH * 0.92, 0.065 * S, 0.025 * S, 2, 2.4),
        matTrimFabric
    ));
    backShell.position.set(0, L.backH * 0.48, -L.backD * 0.5 - 0.015 * S);
    backrestOff.add(backShell);

    const backRecess = makeMesh(
        'recliner_back_recess_panel',
        makeRecessedPanel(L.seatW * 0.80, L.backH * 0.68, 0.036 * S, 0.032 * S, 0.016 * S, 0.008 * S, { face: '-z' }),
        matWood
    );
    backRecess.position.set(0, L.backH * 0.48, -L.backD * 0.5 - 0.042 * S);
    backrestOff.add(backRecess);

    const backPlaque = makeMesh(
        'recliner_back_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    backPlaque.position.set(0, L.backH * 0.72, -L.backD * 0.5 - 0.056 * S);
    backrestOff.add(backPlaque);
    mountSurfaceDecal('recliner_back_plaque_decal', backPlaque, plaqueDecalMat, [0.125 * S, 0.050 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 6. Articulated Flip-Out Footrest (`footrest_pivot`) & Scissor Linkage ----
    const footrestPivotY = L.footH + L.baseH * 0.68;
    const footrestPivotZ = L.seatD * 0.5 + 0.01 * S;
    const footrestPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', animGroup, [0, footrestPivotY, footrestPivotZ], {
        role: 'recline_footrest', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: reclineAmount
    }));
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_extend_offset', {
        rot: [-L.footrestRad, 0, 0],
        pos: [0, L.footrestLiftY, L.footrestFwdZ]
    });

    const footrestBoard = makeMesh(
        'recliner_footrest_board',
        makeRoundedBox(L.seatW * 0.94, L.footrestH * 0.92, 0.026 * S, 0.008 * S, 2, 2.5),
        matWood
    );
    footrestBoard.position.set(0, -L.footrestH * 0.46, 0.008 * S);

    const footrestPad = markNamedPart(makeMesh(
        'recliner_footrest_pad',
        makeRoundedBox(L.seatW + 0.01 * S, L.footrestH, L.footrestD, 0.036 * S, 3, 2.2),
        matUpholstery
    ));
    footrestPad.position.set(0, -L.footrestH * 0.46, L.footrestD * 0.5 + 0.014 * S);
    footrestOff.add(footrestBoard, footrestPad);

    // Compute exact footrest bracket world position in animGroup space so scissor struts stay coupled at every reclineAmount
    const midYLocal = -L.footrestH * 0.44;
    const cosF = Math.cos(-L.footrestRad);
    const sinF = Math.sin(-L.footrestRad);
    const braceTargetY = footrestPivotY + L.footrestLiftY + midYLocal * cosF;
    const braceTargetZ = footrestPivotZ + L.footrestFwdZ + midYLocal * sinF;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.seatW * 0.34);
        makeStrutBetween(
            `recliner_scissor_arm_${tag}`,
            [sx, L.footH + 0.055 * S, L.seatD * 0.24],
            [sx, braceTargetY, braceTargetZ],
            0.012 * S,
            matSteel,
            { parent: animGroup, embed: 0.016 * S }
        );
        makeStrutBetween(
            `recliner_scissor_brace_${tag}`,
            [sx, L.footH + 0.135 * S, L.seatD * 0.36],
            [sx, braceTargetY - 0.025 * S * cosF, braceTargetZ - 0.025 * S * sinF],
            0.010 * S,
            matSteel,
            { parent: animGroup, embed: 0.015 * S }
        );
    }

    // ---- 7. Optional Cup Holder, USB Control Console, Side Pocket & Throw Pillow ----
    if (hasSideTableAndCup) {
        const cupX = armCenterX + 0.008 * S;
        const cupY = L.armH + 0.014 * S;
        const cupZ = L.armD * 0.5 - 0.125 * S;

        const cupBezelGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.055 * S, 0.014 * S], [0.044 * S, 0.014 * S], [0.042 * S, 0.004 * S], [0, 0.004 * S]
        ], 14);
        const cupBezel = markNamedPart(makeMesh('recliner_cup_bezel', cupBezelGeo, matBrass));
        cupBezel.position.set(cupX, cupY - 0.004 * S, cupZ);
        animGroup.add(cupBezel);
        cupBezelGeo.dispose();

        const cupWellGeo = makeLatheProfile([[0, 0], [0.041 * S, 0], [0.041 * S, 0.011 * S], [0, 0.011 * S]], 12);
        const cupWell = makeMesh('recliner_cup_well', cupWellGeo, matSteel);
        cupWell.position.set(cupX, cupY - 0.003 * S, cupZ);
        animGroup.add(cupWell);
        cupWellGeo.dispose();

        const sideX = armCenterX + L.armW * 0.5 + 0.010 * S;
        const usbPanel = markNamedPart(makeMesh(
            'recliner_usb_panel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.125 * S, 0.068 * S, 0.005 * S, 1, 2.5)),
            matSteel
        ));
        usbPanel.position.set(sideX, L.footH + armBodyH * 0.62, L.armD * 0.22);
        animGroup.add(usbPanel);
        mountSurfaceDecal('recliner_usb_panel_decal', usbPanel, consoleDecalMat, [0.056 * S, 0.112 * S], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const usbLed = makeMesh(
            'recliner_usb_led',
            new THREE.SphereGeometry(0.006 * S, 8, 6),
            matGlow,
            false
        );
        usbLed.position.set(sideX + 0.011 * S, L.footH + armBodyH * 0.62 + 0.050 * S, L.armD * 0.22);
        animGroup.add(usbLed);

        const pocket = makeMesh(
            'recliner_side_pocket',
            makeRoundedBox(0.040 * S, 0.18 * S, 0.22 * S, 0.016 * S, 2, 2.3),
            matUpholstery
        );
        pocket.position.set(sideX + 0.006 * S, L.footH + armBodyH * 0.36, -0.04 * S);
        animGroup.add(pocket);

        const remote = makeMesh(
            'recliner_remote_prop',
            makeRoundedBox(0.018 * S, 0.13 * S, 0.044 * S, 0.006 * S, 1, 2.5),
            matSteel
        );
        remote.position.set(sideX + 0.012 * S, L.footH + armBodyH * 0.36 + 0.08 * S, -0.02 * S);
        remote.rotation.set(0.12, 0, -0.10);
        animGroup.add(remote);

        // Asymmetric cozy accent throw pillow nestled in the left seat-back corner
        const throwPillow = markNamedPart(makeMesh(
            'recliner_throw_pillow',
            makeRoundedBox(0.24 * S, 0.22 * S, 0.095 * S, 0.044 * S, 3, 2.15),
            matPillow
        ));
        throwPillow.position.set(L.seatW * 0.23, L.seatH + 0.095 * S, -L.seatD * 0.16);
        throwPillow.rotation.set(-0.26, -0.34, 0.12);
        animGroup.add(throwPillow);
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('cup_slot', animGroup, [armCenterX + 0.008 * S, L.armH + 0.012 * S, L.armD * 0.5 - 0.125 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', backrestOff, [0, L.backH + 0.05 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([basePlinth, seatCushion], { name: 'col_recliner_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([lumbar, upperBack, headrest, backShell], { name: 'col_recliner_back', type: 'box', parentNode: backrestOff, layer: 'prop' });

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