// Asset: recliner_lounge_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Mid-century artisan recliner lounge chair with articulated backrest, footrest, recline lever & optional swing side tray.

export const meta = {
    id: 'recliner_lounge_chair',
    name: 'Recliner Lounge Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'reclining_backrest', 'extendable_footrest', 'surface_placement'],
    sceneTags: ['chair', 'recliner', 'lounge', 'seating', 'furniture', 'interior', 'living_room', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cognac_walnut', options: ['cognac_walnut', 'sage_oak', 'slate_espresso'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.90, step: 0.04 },
        hasSideTable: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.20, min: 0.0, max: 1.0, step: 0.20 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cognac Walnut Recliner', values: { colorway: 'cognac_walnut', accentColor: '', seatWidth: 0.78, hasSideTable: true, reclineAmount: 0.20, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reading Chair', values: { colorway: 'sage_oak', accentColor: '', seatWidth: 0.68, hasSideTable: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Recline Lounge', values: { colorway: 'slate_espresso', accentColor: '', seatWidth: 0.90, hasSideTable: true, reclineAmount: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Fireside Glow', values: { colorway: 'cognac_walnut', accentColor: '#FF9E2C', seatWidth: 0.82, hasSideTable: true, reclineAmount: 0.60, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Armless-Tray Lounge', values: { colorway: 'sage_oak', accentColor: '#00E5FF', seatWidth: 0.78, hasSideTable: false, reclineAmount: 0.40, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['midcentury_floor_lamp', 'walnut_coffee_table', 'tufted_ottoman_pouf', 'artisan_bookshelf_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cognac_walnut', 'sage_oak', 'slate_espresso'], 'cognac_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.68, 0.90, 0.78);
    const hasSideTable = options.hasSideTable !== undefined ? Boolean(options.hasSideTable) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.20);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasSideTable, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cognac_walnut: {
            leather: '#9A542E', pillow: '#E8D8C3', wood: '#6B4226',
            brass: '#D4A24C', iron: '#353B45', ceramic: '#F4EDE1', glow: '#FF9E2C'
        },
        sage_oak: {
            leather: '#5C7A67', pillow: '#EFE7D6', wood: '#B98C5A',
            brass: '#C9A962', iron: '#444B56', ceramic: '#EAE3D2', glow: '#FFF0A8'
        },
        slate_espresso: {
            leather: '#434C59', pillow: '#C9544D', wood: '#3E2A1E',
            brass: '#C2CDD8', iron: '#252930', ceramic: '#DCE3EA', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cognac_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.35;

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.60 * S,
        seatTopY: 0.45 * S,
        cushionH: 0.145 * S,
        shellH: 0.065 * S,
        apronY: 0.275 * S,
        apronH: 0.078 * S,
        legH: 0.265 * S,
        armThick: 0.056 * S,
        armH: 0.30 * S,
        armD: 0.58 * S,
        outerHalfW: (seatWidth * 0.5 + 0.056) * S,
        backW: (seatWidth - 0.04) * S,
        backH: 0.64 * S,
        backThick: 0.135 * S,
        backHingeY: 0.365 * S,
        backHingeZ: -0.245 * S,
        footW: (seatWidth - 0.08) * S,
        footH: 0.245 * S,
        footThick: 0.082 * S,
        footHingeY: 0.315 * S,
        footHingeZ: 0.295 * S,
        rLegBot: 0.017 * S,
        rLegTop: 0.029 * S,
        rButton: 0.013 * S,
        rRivet: 0.0085 * S
    });

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.02,
        microKind: colorway === 'sage_oak' ? 'cloth_fold' : 'leather', normalScale: 0.55
    });
    const matPillow = makeMat('mat_chair_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.84, metalness: 0.01,
        microKind: 'cloth_fold', normalScale: 0.65
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_chair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matCeramic = makeMat('mat_chair_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.04
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBadge = makeCanvasDecal('mat_chair_badge', (ctx, w, h) => {
        ctx.fillStyle = '#3B2516';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6E7C8';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.38, w - 44);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('LOUNGE · NO. 04', w * 0.5, h * 0.68, w - 44);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cognac_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_pillow) matByName.mat_chair_pillow.color.set(p.pillow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_iron) matByName.mat_chair_iron.color.set(p.iron);
        if (matByName.mat_chair_ceramic) matByName.mat_chair_ceramic.color.set(p.ceramic);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // ---- 1. Turned Splayed Legs, Apron Chassis & Stretchers ----
    const baseGroupMeshes = [];
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.045 * S],
        [L.rLegTop * 0.92, L.legH * 0.65], [L.rLegTop, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.08, 0], [L.rLegBot * 1.24, 0.052 * S], [0, 0.052 * S]
    ], 12);

    const legX = L.seatW * 0.5 - 0.045 * S;
    const legZF = L.seatD * 0.5 - 0.075 * S;
    const legZB = -L.seatD * 0.5 + 0.075 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const topPos = [sx * legX, L.apronY, sz > 0 ? legZF : legZB];
            const botPos = [sx * (legX + 0.045 * S), 0, (sz > 0 ? legZF : legZB) + sz * 0.045 * S];
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(botPos[0], 0, botPos[2]);
            leg.rotation.set(sz * 0.16, 0, -sx * 0.16);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(botPos[0], 0, botPos[2]);
            fer.rotation.copy(leg.rotation);
            animGroup.add(leg, fer);
            baseGroupMeshes.push(leg);
        }
        makeStrutBetween(
            `chair_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * (legX + 0.025 * S), 0.115 * S, legZB - 0.025 * S],
            [sx * (legX + 0.025 * S), 0.115 * S, legZF + 0.025 * S],
            0.015 * S, matWood, { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    makeStrutBetween('chair_cross_stretcher', [-legX - 0.02 * S, 0.115 * S, 0], [legX + 0.02 * S, 0.115 * S, 0], 0.015 * S, matIron, { parent: animGroup, embed: 0.018 * S });

    const chassisBox = markNamedPart(makeMesh(
        'chair_chassis_apron',
        makeRoundedBox(L.seatW + 0.04 * S, L.apronH, L.seatD - 0.04 * S, 0.016 * S, 2, sm),
        matWood
    ));
    chassisBox.position.set(0, L.apronY, 0);
    animGroup.add(chassisBox);
    baseGroupMeshes.push(chassisBox);

    const mechBox = makeMesh(
        'chair_recline_mech_housing',
        makeRoundedBox(L.seatW * 0.72, 0.068 * S, L.seatD * 0.68, 0.012 * S, 1, 2.5),
        matIron
    );
    mechBox.position.set(0, L.apronY - 0.022 * S, 0.01 * S);
    animGroup.add(mechBox);

    const underGlowBar = makeMesh(
        'chair_under_glow_strip',
        makeRoundedBox(L.seatW * 0.42, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    underGlowBar.position.set(0, L.apronY - L.apronH * 0.5 - 0.004 * S, legZF - 0.03 * S);
    animGroup.add(underGlowBar);

    // ---- 2. Seat Cradle, Plump Tufted Seat Cushion & Armrests ----
    const seatShell = markNamedPart(makeMesh(
        'chair_seat_shell',
        makeRoundedBox(L.seatW + 0.02 * S, L.shellH, L.seatD, 0.022 * S, 2, sm),
        matWood
    ));
    seatShell.position.set(0, L.seatTopY - L.cushionH - L.shellH * 0.38, 0.01 * S);
    animGroup.add(seatShell);

    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.seatW - 0.01 * S, L.cushionH, L.seatD + 0.025 * S, 0.056 * S, 3, 2.2),
        matLeather
    ));
    seatCushion.position.set(0, L.seatTopY - L.cushionH * 0.5, 0.025 * S);
    animGroup.add(seatCushion);
    baseGroupMeshes.push(seatCushion);

    const weltSeatGeo = makeTaperedTube([
        [-L.seatW * 0.46, L.seatTopY - 0.028 * S, -L.seatD * 0.44],
        [L.seatW * 0.46, L.seatTopY - 0.028 * S, -L.seatD * 0.44],
        [L.seatW * 0.46, L.seatTopY - 0.028 * S, L.seatD * 0.48],
        [-L.seatW * 0.46, L.seatTopY - 0.028 * S, L.seatD * 0.48]
    ], 0.0085 * S, 24, 6, { closed: true });
    animGroup.add(makeMesh('chair_seat_piping', weltSeatGeo, matPillow));

    const tuftGeo = new THREE.SphereGeometry(L.rButton, 8, 6);
    for (const tx of [-0.18 * S, 0.18 * S]) {
        for (const tz of [-0.11 * S, 0.13 * S]) {
            const btn = makeMesh(`seat_tuft_${tx > 0 ? 'l' : 'r'}_${tz > 0 ? 'f' : 'b'}`, tuftGeo, matPillow);
            btn.scale.set(1, 0.45, 1);
            btn.position.set(tx, L.seatTopY - 0.002 * S, tz);
            animGroup.add(btn);
        }
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * (L.seatW * 0.5 + L.armThick * 0.42);
        const armPanel = markNamedPart(makeMesh(
            `chair_arm_wood_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armThick, L.armH, L.armD, 0.018 * S, 2, sm)),
            matWood
        ));
        armPanel.position.set(armX, L.apronY + L.armH * 0.5 - 0.015 * S, -0.01 * S);
        animGroup.add(armPanel);
        baseGroupMeshes.push(armPanel);

        const armPad = markNamedPart(makeMesh(
            `chair_arm_pad_${tag}`,
            makeRoundedBox(L.armThick + 0.042 * S, 0.072 * S, L.armD + 0.025 * S, 0.032 * S, 2, 2.2),
            matLeather
        ));
        armPad.position.set(armX, L.apronY + L.armH + 0.012 * S, 0.005 * S);
        animGroup.add(armPad);

        for (const rz of [-0.18 * S, 0.16 * S]) {
            const riv = makeMesh(`arm_bolt_${tag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(armX + sgn * (L.armThick * 0.5 + 0.002 * S), L.apronY + 0.04 * S, rz);
            animGroup.add(riv);
        }
    }

    // ---- 3. Articulated Reclining Backrest (`backrest_pivot`) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.backHingeY, L.backHingeZ], {
        role: 'recline_backrest', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-38, 0] }, defaultOpenRatio: reclineAmount
    }));
    const backTiltRad = THREE.MathUtils.degToRad(10 + reclineAmount * 28);
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-backTiltRad, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`back_hinge_knuckle_${tag}`, makeRoundedBox(0.034 * S, 0.072 * S, 0.052 * S, 0.010 * S, 1, 2.5), matBrass);
        hingeKnuckle.position.set(sgn * (L.backW * 0.40), 0.01 * S, -0.01 * S);
        backrestOff.add(hingeKnuckle);

        const spineBracket = makeMesh(`back_spine_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.backH * 0.62, 0.022 * S, 0.007 * S, 1, 2.5)), matBrass);
        spineBracket.position.set(sgn * (L.backW * 0.28), L.backH * 0.36, -L.backThick * 0.5 - 0.032 * S);
        backrestOff.add(spineBracket);
    }

    const backWoodShell = markNamedPart(makeMesh(
        'chair_back_wood_shell',
        makeRecessedPanel(L.backW + 0.02 * S, L.backH, 0.042 * S, 0.042 * S, 0.018 * S, 0.012 * S, { upAxis: '-z' }),
        matWood
    ));
    backWoodShell.position.set(0, L.backH * 0.5, -L.backThick * 0.5 - 0.012 * S);
    backrestOff.add(backWoodShell);

    const badgeFrame = makeMesh('chair_rear_badge_frame', makeRoundedBox(0.145 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(badgeFrame, backWoodShell, '-z', 0.003 * S, [0, L.backH * 0.28, 0], backrestOff);
    mountSurfaceDecal('chair_rear_badge_decal', badgeFrame, matBadge, [0.128 * S, 0.056 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backrestOff
    });

    const lumbarCushion = markNamedPart(makeMesh(
        'chair_back_lumbar',
        makeRoundedBox(L.backW - 0.015 * S, L.backH * 0.48, L.backThick, 0.052 * S, 3, 2.2),
        matLeather
    ));
    lumbarCushion.position.set(0, L.backH * 0.26, 0.012 * S);
    backrestOff.add(lumbarCushion);

    const upperBackCushion = markNamedPart(makeMesh(
        'chair_back_upper',
        makeRoundedBox(L.backW - 0.015 * S, L.backH * 0.54, L.backThick * 0.96, 0.052 * S, 3, 2.2),
        matLeather
    ));
    upperBackCushion.position.set(0, L.backH * 0.72, 0.006 * S);
    backrestOff.add(upperBackCushion);

    for (const tx of [-0.15 * S, 0.15 * S]) {
        for (const ty of [L.backH * 0.28, L.backH * 0.64]) {
            const bTuft = makeMesh(`back_tuft_${tx > 0 ? 'l' : 'r'}_${ty > L.backH * 0.4 ? 'u' : 'l'}`, tuftGeo, matPillow);
            bTuft.scale.set(1, 1, 0.45);
            bTuft.position.set(tx, ty, L.backThick * 0.5 + 0.005 * S);
            backrestOff.add(bTuft);
        }
    }

    const headPillow = markNamedPart(makeMesh(
        'chair_headrest_pillow',
        makeRoundedBox(L.backW * 0.64, 0.155 * S, 0.095 * S, 0.044 * S, 3, 2.15),
        matPillow
    ));
    headPillow.position.set(0, L.backH * 0.87, L.backThick * 0.48 + 0.025 * S);
    backrestOff.add(headPillow);

    for (const sgn of [-1, 1]) {
        const strapGeo = makeTaperedTube([
            [sgn * L.backW * 0.20, L.backH * 0.90, L.backThick * 0.45],
            [sgn * L.backW * 0.20, L.backH + 0.012 * S, 0.0],
            [sgn * L.backW * 0.20, L.backH * 0.86, -L.backThick * 0.5 - 0.036 * S]
        ], 0.011 * S, 12, 6, { profile: 'strap', aspect: 2.2 });
        backrestOff.add(makeMesh(`headrest_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather));
        const buckle = makeMesh(`headrest_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.030 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
        buckle.position.set(sgn * L.backW * 0.20, L.backH * 0.86, -L.backThick * 0.5 - 0.038 * S);
        backrestOff.add(buckle);
    }

    // ---- 4. Articulated Extendable Footrest (`footrest_pivot`) ----
    const footrestPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', animGroup, [0, L.footHingeY, L.footHingeZ], {
        role: 'recline_footrest', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: reclineAmount
    }));
    const footLiftRad = THREE.MathUtils.degToRad(reclineAmount * 78);
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_extend_offset', { rot: [-footLiftRad, 0, 0] });

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `footrest_link_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.footW * 0.34, 0, -0.02 * S],
            [sgn * L.footW * 0.34, -L.footH * 0.56, 0.028 * S],
            0.012 * S, matIron, { parent: footrestOff, embed: 0.014 * S }
        );
    }

    const footBoard = markNamedPart(makeMesh(
        'chair_footrest_board',
        makeRoundedBox(L.footW, L.footH, 0.028 * S, 0.010 * S, 2, sm),
        matWood
    ));
    footBoard.position.set(0, -L.footH * 0.52, 0.026 * S);
    footrestOff.add(footBoard);

    const footPad = markNamedPart(makeMesh(
        'chair_footrest_pad',
        makeRoundedBox(L.footW + 0.015 * S, L.footH + 0.012 * S, L.footThick, 0.034 * S, 3, 2.2),
        matLeather
    ));
    footPad.position.set(0, -L.footH * 0.52, 0.026 * S + L.footThick * 0.52);
    footrestOff.add(footPad);

    // ---- 5. Articulated Side Recline Lever (`lever_pivot` on Right `-X`) ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.outerHalfW - 0.008 * S, L.apronY + 0.05 * S, 0.12 * S], {
        role: 'recline_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-42, 0] }, defaultOpenRatio: reclineAmount
    }));
    const leverEscutcheon = makeMesh('chair_lever_plate', makeRoundedBox(0.014 * S, 0.075 * S,0.005 * S, 1, 2.5), matBrass);
    leverEscutcheon.position.set(-L.outerHalfW - 0.004 * S, L.apronY + 0.05 * S, 0.12 * S);
    animGroup.add(leverEscutcheon);

    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-THREE.MathUtils.degToRad(reclineAmount * 38), 0, 0] });
    makeStrutBetween('chair_lever_stalk', [0.008 * S, 0, 0], [-0.048 * S, 0.025 * S, 0.095 * S], 0.0085 * S, matIron, { parent: leverOff, embed: 0.01 * S });
    const leverPaddle = markNamedPart(makeMesh('chair_lever_paddle', makeRoundedBox(0.026 * S, 0.042 * S, 0.088 * S, 0.011 * S, 2, 2.3), matWood));
    leverPaddle.position.set(-0.052 * S, 0.032 * S, 0.122 * S);
    leverOff.add(leverPaddle);

    // ---- 6. Optional Cantilevered Side Tray, Mug & Reading Accent (`hasSideTable` on Left `+X`) ----
    const trayTopY = L.apronY + L.armH + 0.115 * S;
    const trayX = L.outerHalfW + 0.125 * S;
    const trayZ = 0.16 * S;
    if (hasSideTable) {
        const clampCollar = makeMesh('side_tray_clamp', makeRoundedBox(0.036 * S, 0.056 * S, 0.068 * S, 0.009 * S, 1, 2.5), matBrass);
        clampCollar.position.set(L.outerHalfW + 0.008 * S, L.apronY + L.armH * 0.72, 0.14 * S);
        animGroup.add(clampCollar);

        makeStrutBetween('side_tray_arm_h', [L.outerHalfW, L.apronY + L.armH * 0.72, 0.14 * S], [trayX, L.apronY + L.armH * 0.72, trayZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween('side_tray_arm_v', [trayX, L.apronY + L.armH * 0.72, trayZ], [trayX, trayTopY - 0.012 * S, trayZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.014 * S });

        const trayTop = markNamedPart(makeMesh(
            'side_tray_tabletop',
            makeRoundedBox(0.24 * S, 0.024 * S, 0.30 * S, 0.010 * S, 2, sm),
            matWood
        ));
        trayTop.position.set(trayX, trayTopY - 0.012 * S, trayZ);
        animGroup.add(trayTop);

        const coasterRing = makeMesh('side_tray_coaster', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.006 * S], [0, 0.006 * S]], 16), matBrass);
        coasterRing.position.set(trayX, trayTopY, trayZ - 0.045 * S);
        animGroup.add(coasterRing);

        const mugGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.076 * S],
            [0.031 * S, 0.076 * S], [0.029 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const mug = makeMesh('side_tray_mug', mugGeo, matCeramic);
        mug.position.set(trayX, trayTopY + 0.005 * S, trayZ - 0.045 * S);
        animGroup.add(mug);
        mugGeo.dispose();

        const handleGeo = makeTaperedTube([
            [trayX + 0.034 * S, trayTopY + 0.062 * S, trayZ - 0.045 * S],
            [trayX + 0.056 * S, trayTopY + 0.052 * S, trayZ - 0.045 * S],
            [trayX + 0.054 * S, trayTopY + 0.028 * S, trayZ - 0.045 * S],
            [trayX + 0.034 * S, trayTopY + 0.022 * S, trayZ - 0.045 * S]
        ], 0.0055 * S, 10, 6);
        animGroup.add(makeMesh('side_tray_mug_handle', handleGeo, matCeramic));

        const lampAccent = makeMesh('side_tray_glow_accent', makeRoundedBox(0.16 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        lampAccent.position.set(trayX, trayTopY + 0.005 * S, trayZ + 0.125 * S);
        animGroup.add(lampAccent);

        addSocket('cup_slot', animGroup, [trayX, trayTopY + 0.006 * S, trayZ + 0.055 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    tuftGeo.dispose();
    rivetGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', backrestOff, [0, L.backH + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroupMeshes, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    addAutoCollider(footrestOff, { name: 'col_chair_footrest', type: 'box', parentNode: footrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}