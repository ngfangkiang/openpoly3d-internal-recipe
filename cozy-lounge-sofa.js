// Asset: cozy_lounge_sofa | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama
// Sculpted mid-century cozy lounge sofa with recessed walnut wainscoting, plump cloth_fold cushions & asymmetric accents.

export const meta = {
    id: 'cozy_lounge_sofa',
    name: 'Cozy Lounge Sofa',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.20, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'multi_seat', 'surface_placement'],
    sceneTags: ['sofa', 'couch', 'furniture', 'interior', 'living_room', 'cozy', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_walnut', options: ['sage_walnut', 'terracotta_oak', 'navy_brass', 'cream_boucle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatCount: { type: 'select', group: 'structure', default: '3_seater', options: ['2_seater', '3_seater'] },
        hasThrowAndPillows: { type: 'boolean', group: 'structure', default: true },
        armStyle: { type: 'select', group: 'structure', default: 'rolled_plush', options: ['rolled_plush', 'sloped_modern'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sage Walnut 3-Seater',
            values: { colorway: 'sage_walnut', accentColor: '', seatCount: '3_seater', hasThrowAndPillows: true, armStyle: 'rolled_plush', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Boucle Loveseat',
            values: { colorway: 'cream_boucle', accentColor: '', seatCount: '2_seater', hasThrowAndPillows: false, armStyle: 'sloped_modern', nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Navy Lounge',
            values: { colorway: 'navy_brass', accentColor: '', seatCount: '3_seater', hasThrowAndPillows: true, armStyle: 'rolled_plush', nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Terracotta Glow',
            values: { colorway: 'terracotta_oak', accentColor: '#FF9E2C', seatCount: '3_seater', hasThrowAndPillows: true, armStyle: 'sloped_modern', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cozy Boucle Rolled 2-Seater',
            values: { colorway: 'cream_boucle', accentColor: '#FF8A80', seatCount: '2_seater', hasThrowAndPillows: true, armStyle: 'rolled_plush', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['walnut_coffee_table', 'midcentury_armchair', 'brass_arc_floor_lamp', 'woven_living_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_walnut', 'terracotta_oak', 'navy_brass', 'cream_boucle'], 'sage_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatCount = pick(options.seatCount, ['2_seater', '3_seater'], '3_seater');
    const hasThrowAndPillows = options.hasThrowAndPillows !== undefined ? Boolean(options.hasThrowAndPillows) : true;
    const armStyle = pick(options.armStyle, ['rolled_plush', 'sloped_modern'], 'rolled_plush');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatCount, hasThrowAndPillows, armStyle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_walnut: { fabric: '#5E7C6B', accent: '#D8A35D', throwCloth: '#EFE6D5', leather: '#6B442A', wood: '#7A4F2B', brass: '#D4A24C', ceramic: '#F4EDE1', glow: '#FF9E2C' },
        terracotta_oak: { fabric: '#B85B43', accent: '#E6C280', throwCloth: '#41554D', leather: '#5A3A22', wood: '#9C6B3F', brass: '#D9AE5B', ceramic: '#FFF6E5', glow: '#FF9E2C' },
        navy_brass: { fabric: '#2E4365', accent: '#C97B4B', throwCloth: '#D6DDE6', leather: '#4B3222', wood: '#5C3B20', brass: '#E0B45A', ceramic: '#E8EEF5', glow: '#FFD07B' },
        cream_boucle: { fabric: '#E8DFD1', accent: '#7D9282', throwCloth: '#B56B52', leather: '#7A5033', wood: '#8F623B', brass: '#CFA049', ceramic: '#3B6E5C', glow: '#FFB85C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_walnut;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const is3Seater = seatCount === '3_seater';
    const cushions = is3Seater ? 3 : 2;
    const sofaW = (is3Seater ? 2.16 : 1.56) * S;
    const sofaD = 0.90 * S;
    const legH = 0.16 * S;
    const apronH = 0.11 * S;
    const deckTopY = legH + apronH;
    const seatCushH = 0.18 * S;
    const seatY = deckTopY + seatCushH;
    const armW = (armStyle === 'rolled_plush' ? 0.20 : 0.14) * S;
    const innerW = sofaW - armW * 2;
    const backThick = 0.12 * S;
    const backH = 0.56 * S;
    const armTopY = 0.62 * S;

    const L = strictLayout({
        S, cushions, sofaW, sofaD, legH, apronH,
        apronY: legH + apronH * 0.5,
        deckTopY, seatCushH, seatY,
        armW, innerW, backThick, backH, armTopY,
        armH: armTopY - deckTopY + 0.015 * S,
        seatD: sofaD - backThick - 0.04 * S,
        seatCenterZ: 0.07 * S,
        backZ: -sofaD * 0.5 + backThick * 0.5,
        legInsetX: sofaW * 0.5 - 0.11 * S,
        legInsetZ: sofaD * 0.5 - 0.11 * S,
        rLegBot: 0.017 * S,
        rLegTop: 0.032 * S,
        rBolster: 0.095 * S,
        rBtn: 0.016 * S,
        rMug: 0.038 * S
    });

    const smooth = clamp(roleProfile?.smoothness, 2.15, 2.60, 2.35);

    const matFabric = makeMat('mat_sofa_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.85, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_sofa_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.81, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matThrow = makeMat('mat_sofa_throw', 'cloth_accent', {
        color: pal.throwCloth, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_sofa_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
    });
    const matWood = makeMat('mat_sofa_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matBrass = makeMat('mat_sofa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_sofa_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matGlow = makeMat('mat_sofa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const plaqueDecal = makeCanvasDecal('sofa_maker_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2616';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F6DF9F';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER · 04', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_walnut;
        const acc = rHex(applied.accentColor, p.accent);
        const glw = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sofa_fabric) matByName.mat_sofa_fabric.color.set(p.fabric);
        if (matByName.mat_sofa_accent) matByName.mat_sofa_accent.color.set(acc);
        if (matByName.mat_sofa_throw) matByName.mat_sofa_throw.color.set(p.throwCloth);
        if (matByName.mat_sofa_leather) matByName.mat_sofa_leather.color.set(p.leather);
        if (matByName.mat_sofa_wood) matByName.mat_sofa_wood.color.set(p.wood);
        if (matByName.mat_sofa_brass) matByName.mat_sofa_brass.color.set(p.brass);
        if (matByName.mat_sofa_ceramic) matByName.mat_sofa_ceramic.color.set(p.ceramic);
        if (matByName.mat_sofa_glow) {
            matByName.mat_sofa_glow.color.set(glw);
            setDayEmissive(matByName.mat_sofa_glow, glw, 0.12);
            setNightEmissive(matByName.mat_sofa_glow, glw, 1.40);
        }
    });

    // 1. Continuous Structural Plinth Frame & Apron Rails
    const apronFront = markNamedPart(makeMesh('sofa_apron_front', bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW - 0.04 * S, L.apronH, 0.045 * S, 0.012 * S, 2, smooth)), matWood));
    apronFront.position.set(0, L.apronY, L.sofaD * 0.5 - 0.04 * S);
    const apronRear = markNamedPart(makeMesh('sofa_apron_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW - 0.04 * S, L.apronH, 0.045 * S, 0.012 * S, 2, smooth)), matWood));
    apronRear.position.set(0, L.apronY, -L.sofaD * 0.5 + 0.04 * S);
    const deckBase = markNamedPart(makeMesh('sofa_deck_base', makeRoundedBox(L.sofaW - 0.06 * S, L.apronH * 0.85, L.sofaD - 0.10 * S, 0.012 * S, 2, smooth), matFabric));
    deckBase.position.set(0, L.apronY + 0.008 * S, 0);
    animGroup.add(apronFront, apronRear, deckBase);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`sofa_apron_side_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, L.apronH, L.sofaD - 0.09 * S, 0.012 * S, 2, smooth)), matWood);
        sideApron.position.set(sgn * (L.sofaW * 0.5 - 0.04 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    // Localized under-plinth ambient cove strip (subtle warm glow in nightMode)
    const underGlow = makeMesh('sofa_under_glow_strip', makeRoundedBox(L.sofaW * 0.72, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matGlow, false);
    underGlow.position.set(0, L.legH + 0.006 * S, L.sofaD * 0.5 - 0.075 * S);
    animGroup.add(underGlow);

    // 2. Turned Tapered Legs, Brass Ferrules & Continuous Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.08, 0.04 * S],
        [L.rLegTop, L.legH + 0.025 * S], [0, L.legH + 0.025 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.06, 0], [L.rLegBot * 1.24, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const legCols = is3Seater ? [-1, 0, 1] : [-1, 1];
    for (const sx of legCols) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : sx < 0 ? 'r' : 'c'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`sofa_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            if (sx !== 0) {
                leg.rotation.z = -sx * 0.07;
                leg.rotation.x = sz * 0.06;
            }
            const fer = makeMesh(`sofa_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            fer.rotation.copy(leg.rotation);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `sofa_stretcher_side_${tag}`,
            [sgn * L.legInsetX, 0.095 * S, -L.legInsetZ],
            [sgn * L.legInsetX, 0.095 * S, L.legInsetZ],
            0.015 * S, matWood, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'sofa_stretcher_rear',
        [-L.legInsetX, 0.095 * S, -L.legInsetZ],
        [L.legInsetX, 0.095 * S, -L.legInsetZ],
        0.015 * S, matWood, { parent: animGroup, embed: 0.015 * S }
    );

    // 3. Sculpted Backrest Frame & Recessed Rear Wainscoting (BACK 3/4 Polish)
    const backCore = markNamedPart(makeMesh('sofa_back_core', makeRoundedBox(L.sofaW - 0.06 * S, L.backH, L.backThick, 0.022 * S, 2, smooth), matFabric));
    backCore.position.set(0, L.deckTopY + L.backH * 0.5 - 0.015 * S, L.backZ);
    const backCrestRail = markNamedPart(makeMesh('sofa_back_crest_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW - 0.03 * S, 0.052 * S, L.backThick + 0.018 * S, 0.016 * S, 2, smooth)), matWood));
    backCrestRail.position.set(0, L.deckTopY + L.backH - 0.015 * S, L.backZ);
    animGroup.add(backCore, backCrestRail);

    const rearWainscot = markNamedPart(makeMesh(
        'sofa_rear_wainscot',
        makeRecessedPanel(L.sofaW - 0.14 * S, L.backH - 0.09 * S, 0.038 * S, 0.035 * S, 0.018 * S, 0.008 * S),
        matWood
    ));
    rearWainscot.rotation.y = Math.PI;
    rearWainscot.position.set(0, L.deckTopY + L.backH * 0.5 - 0.025 * S, -L.sofaD * 0.5 + 0.018 * S);
    animGroup.add(rearWainscot);

    const stileCount = is3Seater ? 4 : 3;
    for (let i = 0; i < stileCount; i++) {
        const u = (i / (stileCount - 1)) - 0.5;
        const sx = u * (L.sofaW - 0.28 * S);
        const stile = makeMesh(`sofa_rear_stile_${i + 1}`, makeRoundedBox(0.032 * S, L.backH - 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.5), matWood);
        stile.position.set(sx, L.deckTopY + L.backH * 0.5 - 0.025 * S, -L.sofaD * 0.5 + 0.016 * S);
        animGroup.add(stile);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bracket = makeMesh(`sofa_rear_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.042 * S, 0.028 * S, 0.006 * S, 1, 2.5)), matBrass);
        bracket.position.set(sgn * (L.sofaW * 0.5 - 0.065 * S), L.deckTopY + L.backH - 0.045 * S, -L.sofaD * 0.5 + 0.012 * S);
        animGroup.add(bracket);
    }

    // 4. Armrests (rolled_plush vs sloped_modern)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * (L.sofaW * 0.5 - L.armW * 0.5);
        if (armStyle === 'rolled_plush') {
            const armBase = markNamedPart(makeMesh(`sofa_arm_base_${tag}`, makeRoundedBox(L.armW, L.armH - L.rBolster * 0.55, L.sofaD - 0.06 * S, 0.028 * S, 2, 2.2), matFabric));
            armBase.position.set(armX, L.deckTopY + (L.armH - L.rBolster * 0.55) * 0.5 - 0.015 * S, 0.01 * S);
            const bolsterGeo = makeLatheProfile([
                [0, -(L.sofaD - 0.05 * S) * 0.5],
                [L.rBolster * 0.88, -(L.sofaD - 0.05 * S) * 0.5],
                [L.rBolster, -(L.sofaD - 0.14 * S) * 0.5],
                [L.rBolster, (L.sofaD - 0.14 * S) * 0.5],
                [L.rBolster * 0.88, (L.sofaD - 0.05 * S) * 0.5],
                [0, (L.sofaD - 0.05 * S) * 0.5]
            ], 14);
            const bolster = markNamedPart(makeMesh(`sofa_arm_bolster_${tag}`, bolsterGeo, matFabric));
            bolster.rotation.x = Math.PI * 0.5;
            bolster.position.set(armX + sgn * 0.012 * S, L.armTopY - L.rBolster * 0.65, 0.01 * S);
            bolsterGeo.dispose();

            const medallionGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.018 * S], [0, 0.022 * S]], 12);
            const medallion = makeMesh(`sofa_arm_medallion_${tag}`, medallionGeo, matWood);
            medallion.rotation.x = Math.PI * 0.5;
            medallion.position.set(armX + sgn * 0.012 * S, L.armTopY - L.rBolster * 0.65, L.sofaD * 0.5 - 0.018 * S);
            medallionGeo.dispose();

            const stud = makeMesh(`sofa_arm_stud_${tag}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
            stud.position.set(armX + sgn * 0.012 * S, L.armTopY - L.rBolster * 0.65, L.sofaD * 0.5 + 0.002 * S);
            animGroup.add(armBase, bolster, medallion, stud);
        } else {
            const pts = [
                [-L.sofaD * 0.46, 0],
                [L.sofaD * 0.46, 0],
                [L.sofaD * 0.44, L.armH * 0.78],
                [L.sofaD * 0.16, L.armH],
                [-L.sofaD * 0.46, L.armH * 1.04]
            ];
            const armSlab = markNamedPart(makeMesh(`sofa_arm_slab_${tag}`, makeBeveledExtrude(pts, L.armW - 0.012 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }), matFabric));
            armSlab.position.set(armX, L.deckTopY - 0.015 * S, 0.01 * S);
            const armCap = makeMesh(`sofa_arm_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.014 * S, 0.028 * S, L.sofaD * 0.86, 0.008 * S, 2, smooth)), matWood);
            armCap.position.set(armX, L.armTopY + 0.008 * S, -0.02 * S);
            const armTrim = makeMesh(`sofa_arm_trim_${tag}`, makeRoundedBox(L.armW * 0.65, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
            armTrim.position.set(armX, L.deckTopY + L.armH * 0.48, L.sofaD * 0.46 + 0.006 * S);
            animGroup.add(armSlab, armCap, armTrim);
        }
    }

    // 5. Plump Ergonomic Seat & Back Cushions with Tufting Buttons & Leather Piping
    const gap = 0.014 * S;
    const cushW = (L.innerW - gap * (L.cushions + 1)) / L.cushions;
    const backCushH = 0.44 * S;
    const backCushD = 0.17 * S;
    const btnGeo = makeLatheProfile([[0, 0], [L.rBtn, 0], [L.rBtn * 0.82, 0.012 * S], [0, 0.014 * S]], 10);

    for (let i = 0; i < L.cushions; i++) {
        const cx = -L.innerW * 0.5 + gap + cushW * 0.5 + i * (cushW + gap);
        const microTilt = (rand() - 0.5) * 0.02;

        const seatCush = markNamedPart(makeMesh(
            `sofa_seat_cushion_${i + 1}`,
            makeRoundedBox(cushW, L.seatCushH, L.seatD, 0.052 * S, 3, 2.18),
            matFabric
        ));
        seatCush.position.set(cx, L.deckTopY + L.seatCushH * 0.5 - 0.006 * S, L.seatCenterZ);
        seatCush.rotation.z = microTilt;

        const frontWelt = makeMesh(
            `sofa_seat_piping_${i + 1}`,
            makeRoundedBox(cushW - 0.04 * S, 0.018 * S, 0.018 * S, 0.008 * S, 1, 2.4),
            matLeather
        );
        frontWelt.position.set(cx, L.seatY - 0.022 * S, L.seatCenterZ + L.seatD * 0.5 - 0.012 * S);

        const backCush = markNamedPart(makeMesh(
            `sofa_back_cushion_${i + 1}`,
            makeRoundedBox(cushW - 0.008 * S, backCushH, backCushD, 0.062 * S, 3, 2.16),
            matFabric
        ));
        backCush.position.set(cx, L.seatY + backCushH * 0.44, L.backZ + L.backThick * 0.5 + backCushD * 0.42);
        backCush.rotation.set(-0.16, 0, -microTilt * 0.8);
        animGroup.add(seatCush, frontWelt, backCush);

        for (const bx of [-0.24, 0.24]) {
            const bTag = bx < 0 ? 'r' : 'l';
            const sBtn = makeMesh(`sofa_seat_btn_${i + 1}_${bTag}`, btnGeo, matLeather);
            sBtn.position.set(cx + bx * cushW, L.seatY - 0.008 * S, L.seatCenterZ + 0.02 * S);
            const bBtn = makeMesh(`sofa_back_btn_${i + 1}_${bTag}`, btnGeo, matLeather);
            bBtn.rotation.x = Math.PI * 0.5 - 0.16;
            bBtn.position.set(cx + bx * cushW, L.seatY + backCushH * 0.46, L.backZ + L.backThick * 0.5 + backCushD * 0.86);
            animGroup.add(sBtn, bBtn);
        }

        addSocket(`seat_point_${i + 1}`, animGroup, [cx, L.seatY, L.seatCenterZ + 0.04 * S], [0, 0, 0], {
            accepts: ['character_rider', 'prop_small', 'pickup']
        });
    }
    btnGeo.dispose();

    // 6. Maker's Brass Nameplate (Mounted cleanly via mountOnBounds + mountSurfaceDecal)
    const plaqueFrame = makeMesh('sofa_maker_plaque', makeRoundedBox(0.11 * S, 0.042 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, apronFront, '+z', 0.001 * S, [L.sofaW * 0.36, 0, 0], animGroup);
    mountSurfaceDecal('sofa_maker_plaque_face', plaqueFrame, plaqueDecal, [0.098 * S, 0.034 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 7. Asymmetric Cozy Accents (Throw Pillows, Draped Blanket & Armrest Coaster Mug)
    if (hasThrowAndPillows) {
        const pillowL = markNamedPart(makeMesh('sofa_throw_pillow_l', makeRoundedBox(0.32 * S, 0.30 * S, 0.12 * S, 0.055 * S, 3, 2.15), matAccent));
        pillowL.position.set(L.innerW * 0.5 - 0.19 * S, L.seatY + 0.13 * S, -0.05 * S);
        pillowL.rotation.set(-0.22, -0.42, 0.14);

        const pillowR = markNamedPart(makeMesh('sofa_throw_pillow_r', makeRoundedBox(0.30 * S, 0.28 * S, 0.11 * S, 0.052 * S, 3, 2.15), matAccent));
        pillowR.position.set(-L.innerW * 0.5 + 0.18 * S, L.seatY + 0.12 * S, -0.04 * S);
        pillowR.rotation.set(-0.18, 0.36, -0.16);

        const lumbarPillow = makeMesh('sofa_lumbar_bolster', makeRoundedBox(0.38 * S, 0.16 * S, 0.11 * S, 0.052 * S, 3, 2.15), matThrow);
        lumbarPillow.position.set(-L.innerW * 0.5 + 0.32 * S, L.seatY + 0.075 * S, 0.06 * S);
        lumbarPillow.rotation.set(-0.12, 0.22, 0.03);
        animGroup.add(pillowL, pillowR, lumbarPillow);

        // Folded knit throw blanket draped over right armrest (-X)
        const throwTop = markNamedPart(makeMesh('sofa_throw_blanket_top', makeRoundedBox(L.armW + 0.035 * S, 0.026 * S, 0.36 * S, 0.012 * S, 2, 2.2), matThrow));
        throwTop.position.set(-(L.sofaW * 0.5 - L.armW * 0.5), L.armTopY + 0.024 * S, 0.10 * S);
        const throwDrape = makeMesh('sofa_throw_blanket_drape', makeSubdividedSheet(0.34 * S, 0.34 * S, 0.018 * S, {
            segX: 6, segY: 6, topWidthRatio: 0.96, bottomWidthRatio: 1.06, pleatAmp: 0.010 * S, pleatCount: 4, centered: false
        }), matThrow);
        throwDrape.rotation.y = -Math.PI * 0.5;
        throwDrape.position.set(-L.sofaW * 0.5 - 0.014 * S, L.armTopY + 0.018 * S, 0.10 * S);
        animGroup.add(throwTop, throwDrape);

        // Asymmetric walnut armrest coaster tray + cozy ceramic mug on left armrest (+X)
        const trayX = L.sofaW * 0.5 - L.armW * 0.5;
        const armTray = markNamedPart(makeMesh('sofa_arm_tray', bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.03 * S, 0.020 * S, 0.24 * S, 0.006 * S, 2, smooth)), matWood));
        armTray.position.set(trayX, L.armTopY + 0.020 * S, 0.14 * S);
        const mugGeo = makeLatheProfile([
            [0, 0], [L.rMug * 0.85, 0], [L.rMug, 0.02 * S],
            [L.rMug * 1.04, 0.088 * S], [L.rMug * 0.88, 0.088 * S],
            [L.rMug * 0.84, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const mug = makeMesh('sofa_cozy_mug', mugGeo, matCeramic);
        mug.position.set(trayX, L.armTopY + 0.028 * S, 0.15 * S);
        mugGeo.dispose();
        const mugHandle = makeMesh('sofa_mug_handle', makeRoundedBox(0.012 * S, 0.048 * S, 0.026 * S, 0.005 * S, 1, 2.4), matCeramic);
        mugHandle.position.set(trayX + L.rMug + 0.006 * S, L.armTopY + 0.072 * S, 0.15 * S);
        animGroup.add(armTray, mug, mugHandle);
    }

    // 8. Standard Ergonomic Socket & Analytical Physics Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, L.seatCenterZ + 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addCollider({
        name: 'col_sofa_seat', type: 'box', parentNode: animGroup,
        center: [0, L.seatY * 0.5, 0.02 * S],
        halfExtents: [L.sofaW * 0.5, L.seatY * 0.5, L.sofaD * 0.48],
        layer: 'prop'
    });
    addCollider({
        name: 'col_sofa_back', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY + L.backH * 0.5, L.backZ + 0.04 * S],
        halfExtents: [L.sofaW * 0.5, L.backH * 0.5, (L.backThick + 0.12 * S) * 0.5],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}