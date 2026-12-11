// Asset: bunk_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Dual-tier timber bunk with sliding storage drawers & reading caddy
export const meta = {
    id: 'bunk_bed',
    name: 'Cozy Timber Bunk Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_bunk', 'openable_drawer', 'climbable_ladder', 'surface_placement'],
    sceneTags: ['bunk_bed', 'bed', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_pine', options: ['warm_pine', 'nordic_birch', 'cabin_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.00, min: 1.80, max: 2.20, step: 0.10 },
        hasReadingCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Pine Bunk', values: { colorway: 'warm_pine', accentColor: '', bedLength: 2.00, hasReadingCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Bunk', values: { colorway: 'nordic_birch', accentColor: '', bedLength: 1.80, hasReadingCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cabin Bunk', values: { colorway: 'cabin_walnut', accentColor: '', bedLength: 2.20, hasReadingCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Bedtime Reading Glow', values: { colorway: 'warm_pine', accentColor: '#FF9E2C', bedLength: 2.10, hasReadingCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Minimal Frame', values: { colorway: 'nordic_birch', accentColor: '#00E5FF', bedLength: 2.00, hasReadingCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bedroom_nightstand', 'kids_study_desk', 'timber_wardrobe', 'plush_reading_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_pine', 'nordic_birch', 'cabin_walnut'], 'warm_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.80, 2.20, 2.00);
    const hasReadingCaddy = options.hasReadingCaddy !== undefined ? Boolean(options.hasReadingCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasReadingCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_pine: { wood: '#A87644', woodDark: '#734B27', mattress: '#F7EFE2', blanket: '#2F6FD6', blanketUp: '#C93B4B', pillow: '#FFF6E5', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
        nordic_birch: { wood: '#D8B98E', woodDark: '#9A7B56', mattress: '#F8F5F0', blanket: '#3B8C5A', blanketUp: '#5A78A8', pillow: '#FFF8EC', brass: '#C2CDD8', iron: '#4A5260', glow: '#FFF2A6' },
        cabin_walnut: { wood: '#6E4726', woodDark: '#472C16', mattress: '#F2E8D5', blanket: '#B84238', blanketUp: '#366E5E', pillow: '#EFE3CE', brass: '#D4A24C', iron: '#2B3038', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedW = bedLength * S;
    const bedD = 1.04 * S;
    const postW = 0.088 * S;
    const postX = bedW * 0.5 - postW * 0.5;
    const postZ = bedD * 0.5 - postW * 0.5;
    const innerW = bedW - postW * 2;
    const innerD = bedD - postW * 2;
    const lowerDeckY = 0.34 * S;
    const upperDeckY = 1.24 * S;
    const mattH = 0.16 * S;
    const drawerW = (innerW - 0.10 * S) * 0.5;

    const L = strictLayout({
        S,
        bedW, bedD, bedH: 1.78 * S,
        postW, postX, postZ, innerW, innerD,
        railH: 0.13 * S, railT: 0.042 * S,
        lowerDeckY, upperDeckY,
        mattW: innerW - 0.02 * S, mattH, mattD: innerD - 0.02 * S,
        lowerMattTopY: lowerDeckY + 0.01 * S + mattH,
        upperMattTopY: upperDeckY + 0.01 * S + mattH,
        guardTopY: 1.66 * S,
        ladderW: 0.38 * S, ladderX: postX - 0.30 * S,
        drawerW, drawerH: 0.21 * S, drawerD: innerD - 0.08 * S,
        drawerY: 0.14 * S, drawerStroke: 0.36 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_bunk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_bunk_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matMattress = makeMat('mat_bunk_mattress', 'primary_surface', { color: pal.mattress, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBlanketLow = makeMat('mat_bunk_blanket_low', 'cloth_accent', { color: pal.blanket, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matBlanketUp = makeMat('mat_bunk_blanket_up', 'cloth_accent', { color: pal.blanketUp, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matPillow = makeMat('mat_bunk_pillow', 'cloth_accent', { color: pal.pillow, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_bunk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_bunk_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matGlow = makeMat('mat_bunk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunk_wood) matByName.mat_bunk_wood.color.set(p.wood);
        if (matByName.mat_bunk_wood_dark) matByName.mat_bunk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bunk_mattress) matByName.mat_bunk_mattress.color.set(p.mattress);
        if (matByName.mat_bunk_blanket_low) matByName.mat_bunk_blanket_low.color.set(p.blanket);
        if (matByName.mat_bunk_blanket_up) matByName.mat_bunk_blanket_up.color.set(p.blanketUp);
        if (matByName.mat_bunk_pillow) matByName.mat_bunk_pillow.color.set(p.pillow);
        if (matByName.mat_bunk_brass) matByName.mat_bunk_brass.color.set(p.brass);
        if (matByName.mat_bunk_iron) matByName.mat_bunk_iron.color.set(p.iron);
        if (matByName.mat_bunk_glow) {
            matByName.mat_bunk_glow.color.set(g);
            setDayEmissive(matByName.mat_bunk_glow, g, 0.25);
            setNightEmissive(matByName.mat_bunk_glow, g, 1.55);
        }
    });

    // 1. Corner Posts, Brass Ferrules & Turned Finials
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.bedH, L.postW, 0.018 * S, 2, L.smooth));
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.050 * S, 0.014 * S], [0.047 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.016 * S], [0.032 * S, 0.028 * S],
        [0.042 * S, 0.056 * S], [0.034 * S, 0.082 * S], [0.014 * S, 0.096 * S], [0, 0.100 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.postX;
            const pz = sz * L.postZ;
            const post = markNamedPart(makeMesh(`bunk_post_${tag}`, postGeo, matWood));
            post.position.set(px, L.bedH * 0.5, pz);
            const ferrule = makeMesh(`bunk_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(px, 0, pz);
            const finial = makeMesh(`bunk_finial_${tag}`, finialGeo, matWoodDark);
            finial.position.set(px, L.bedH - 0.008 * S, pz);
            animGroup.add(post, ferrule, finial);
        }
    }
    postGeo.dispose();
    ferruleGeo.dispose();
    finialGeo.dispose();

    // 2. Lower & Upper Deck Side Rails, End Panels, Slats & Brass Corner Brackets
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.036 * S, L.railH, L.railT, 0.010 * S, 2, L.smooth));
    const slatGeo = makeRoundedBox(0.095 * S, 0.022 * S, L.innerD + 0.024 * S, 0.005 * S, 1, 2.5);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.085 * S, 0.012 * S, 0.004 * S, 1, 2.6));

    const deckLevels = [
        { tag: 'lower', y: L.lowerDeckY },
        { tag: 'upper', y: L.upperDeckY }
    ];
    let lowerFrontRail = null;

    for (const deck of deckLevels) {
        for (const sz of [-1, 1]) {
            const sideTag = sz > 0 ? 'front' : 'back';
            const rail = markNamedPart(makeMesh(`bunk_rail_${deck.tag}_${sideTag}`, sideRailGeo, matWood));
            rail.position.set(0, deck.y, sz * (L.postZ - 0.010 * S));
            animGroup.add(rail);
            if (deck.tag === 'lower' && sz > 0) lowerFrontRail = rail;

            // Rear & front brass corner gusset brackets for structural detail
            for (const sx of [-1, 1]) {
                const brk = makeMesh(`bunk_bracket_${deck.tag}_${sideTag}_${sx > 0 ? 'r' : 'l'}`, bracketGeo, matBrass);
                brk.position.set(sx * (L.postX - L.postW * 0.5 - 0.028 * S), deck.y, sz * (L.postZ - 0.010 * S + sz * (L.railT * 0.5 + 0.005 * S)));
                animGroup.add(brk);
            }
        }
        // 5 timber deck slats per bunk
        for (let i = 0; i < 5; i++) {
            const frac = (i / 4) - 0.5;
            const slat = makeMesh(`bunk_slat_${deck.tag}_${i + 1}`, slatGeo, matWoodDark);
            slat.position.set(frac * (L.innerW - 0.22 * S), deck.y - 0.018 * S, 0);
            animGroup.add(slat);
        }
    }
    sideRailGeo.dispose();
    slatGeo.dispose();
    bracketGeo.dispose();

    // Recessed Headboard (-X) & Footboard (+X) Wainscot Panels for Lower & Upper Tiers
    const endPanelH = 0.34 * S;
    const endPanelD = 0.044 * S;
    const endPanelW = L.innerD + 0.032 * S;
    for (const sx of [-1, 1]) {
        const endTag = sx < 0 ? 'headboard' : 'footboard';
        const faceAxis = sx < 0 ? '-x' : '+x';
        const endGeo = makeRecessedPanel(endPanelD, endPanelH, endPanelW, 0.042 * S, 0.014 * S, 0.008 * S, { upAxis: faceAxis });
        const lowEnd = markNamedPart(makeMesh(`bunk_${endTag}_lower`, endGeo, matWood));
        lowEnd.position.set(sx * (L.postX - 0.006 * S), L.lowerDeckY + 0.16 * S, 0);
        const upEnd = markNamedPart(makeMesh(`bunk_${endTag}_upper`, endGeo, matWood));
        upEnd.position.set(sx * (L.postX - 0.006 * S), L.upperDeckY + 0.22 * S, 0);
        const capBar = makeMesh(`bunk_${endTag}_cap`, makeRoundedBox(0.058 * S, 0.042 * S, L.innerD + 0.034 * S, 0.010 * S, 2, L.smooth), matWoodDark);
        capBar.position.set(sx * (L.postX - 0.006 * S), L.upperDeckY + 0.40 * S, 0);
        animGroup.add(lowEnd, upEnd, capBar);
        endGeo.dispose();
    }

    // 3. Upper Guardrails (Full Rear -Z & Partial Front +Z with Ladder Entry Gap)
    const guardRailH = 0.048 * S;
    const guardRailT = 0.034 * S;
    const rearGuardGeo = makeRoundedBox(L.innerW + 0.032 * S, guardRailH, guardRailT, 0.008 * S, 2, L.smooth);
    const rearGuardLow = makeMesh('bunk_guard_back_low', rearGuardGeo, matWood);
    rearGuardLow.position.set(0, L.upperDeckY + 0.24 * S, -(L.postZ - 0.012 * S));
    const rearGuardTop = markNamedPart(makeMesh('bunk_guard_back_top', rearGuardGeo, matWoodDark));
    rearGuardTop.position.set(0, L.guardTopY, -(L.postZ - 0.012 * S));
    animGroup.add(rearGuardLow, rearGuardTop);
    rearGuardGeo.dispose();

    const balusterGeo = makeRoundedBox(0.034 * S, L.guardTopY - L.upperDeckY - 0.04 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const bx = ((i + 1) / 6 - 0.5) * L.innerW;
        const bal = makeMesh(`bunk_baluster_back_${i + 1}`, balusterGeo, matWood);
        bal.position.set(bx, (L.upperDeckY + L.guardTopY) * 0.5, -(L.postZ - 0.012 * S));
        animGroup.add(bal);
    }

    const frontGapLeftX = L.ladderX - L.ladderW * 0.5 - 0.06 * S;
    const frontGuardSpan = frontGapLeftX - (-L.postX + L.postW * 0.5) + 0.024 * S;
    const frontGuardCenterX = (-L.postX + L.postW * 0.5 + frontGapLeftX) * 0.5;
    const frontGuardGeo = makeRoundedBox(frontGuardSpan, guardRailH, guardRailT, 0.008 * S, 2, L.smooth);
    const frontGuardLow = makeMesh('bunk_guard_front_low', frontGuardGeo, matWood);
    frontGuardLow.position.set(frontGuardCenterX, L.upperDeckY + 0.24 * S, L.postZ - 0.012 * S);
    const frontGuardTop = markNamedPart(makeMesh('bunk_guard_front_top', frontGuardGeo, matWoodDark));
    frontGuardTop.position.set(frontGuardCenterX, L.guardTopY, L.postZ - 0.012 * S);
    const entryStile = makeMesh('bunk_guard_entry_stile', makeRoundedBox(0.052 * S, L.guardTopY - L.upperDeckY + 0.05 * S, 0.042 * S, 0.010 * S, 2, L.smooth), matWoodDark);
    entryStile.position.set(frontGapLeftX, (L.upperDeckY + L.guardTopY) * 0.5 + 0.01 * S, L.postZ - 0.010 * S);
    animGroup.add(frontGuardLow, frontGuardTop, entryStile);
    frontGuardGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const frac = (i + 1) / 4;
        const bx = (-L.postX + L.postW * 0.5) + frac * (frontGuardSpan - 0.04 * S);
        const bal = makeMesh(`bunk_baluster_front_${i + 1}`, balusterGeo, matWood);
        bal.position.set(bx, (L.upperDeckY + L.guardTopY) * 0.5, L.postZ - 0.012 * S);
        animGroup.add(bal);
    }
    balusterGeo.dispose();

    // 4. Climb Ladder (Anchored between Lower & Upper Front Rails so Drawers Slide Freely)
    const ladderZ = L.postZ + 0.058 * S;
    const ladderBotY = L.lowerDeckY - 0.02 * S;
    const ladderTopY = L.upperDeckY + 0.14 * S;
    const ladderH = ladderTopY - ladderBotY;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, ladderH, 0.046 * S, 0.010 * S, 2, L.smooth));
    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.046 * S, 0.095 * S, 0.008 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const stTag = sgn < 0 ? 'l' : 'r';
        const sx = L.ladderX + sgn * (L.ladderW * 0.5 - 0.022 * S);
        const stile = markNamedPart(makeMesh(`bunk_ladder_stile_${stTag}`, stileGeo, matWoodDark));
        stile.position.set(sx, (ladderBotY + ladderTopY) * 0.5, ladderZ);
        const topHook = makeMesh(`bunk_ladder_hook_top_${stTag}`, hookGeo, matBrass);
        topHook.position.set(sx, L.upperDeckY + 0.03 * S, ladderZ - 0.038 * S);
        const botBracket = makeMesh(`bunk_ladder_bracket_bot_${stTag}`, hookGeo, matBrass);
        botBracket.position.set(sx, L.lowerDeckY, ladderZ - 0.038 * S);
        animGroup.add(stile, topHook, botBracket);
    }
    const rungGeo = makeRoundedBox(L.ladderW - 0.04 * S, 0.032 * S, 0.054 * S, 0.009 * S, 2, L.smooth);
    for (let i = 0; i < 4; i++) {
        const ry = ladderBotY + 0.14 * S + i * ((ladderH - 0.24 * S) / 3);
        const rung = makeMesh(`bunk_ladder_rung_${i + 1}`, rungGeo, matWood);
        rung.position.set(L.ladderX, ry, ladderZ);
        animGroup.add(rung);
    }
    stileGeo.dispose();
    hookGeo.dispose();
    rungGeo.dispose();

    // 5. Mattresses, Folded Blankets & Pillows (Both Tiers)
    const mattGeo = makeRoundedBox(L.mattW, L.mattH, L.mattD, 0.045 * S, 3, 2.2);
    const pillowGeo = makeRoundedBox(0.36 * S, 0.11 * S, 0.54 * S, 0.045 * S, 3, 2.15);
    const quiltW = L.mattW * 0.64;
    const quiltGeo = makeRoundedBox(quiltW, L.mattH * 0.52, L.mattD + 0.026 * S, 0.034 * S, 3, 2.2);
    const cuffGeo = makeRoundedBox(0.16 * S, L.mattH * 0.58, L.mattD + 0.034 * S, 0.032 * S, 2, 2.2);

    const bunkConfigs = [
        { tag: 'lower', deckY: L.lowerDeckY, blanketMat: matBlanketLow },
        { tag: 'upper', deckY: L.upperDeckY, blanketMat: matBlanketUp }
    ];
    for (const cfg of bunkConfigs) {
        const mattY = cfg.deckY + 0.01 * S + L.mattH * 0.5;
        const matt = markNamedPart(makeMesh(`bunk_mattress_${cfg.tag}`, mattGeo, matMattress));
        matt.position.set(0, mattY, 0);

        const quilt = markNamedPart(makeMesh(`bunk_blanket_${cfg.tag}`, quiltGeo, cfg.blanketMat));
        quilt.position.set(L.mattW * 0.5 - quiltW * 0.5 + 0.006 * S, mattY + L.mattH * 0.30, 0);

        const cuff = makeMesh(`bunk_blanket_cuff_${cfg.tag}`, cuffGeo, matPillow);
        cuff.position.set(L.mattW * 0.5 - quiltW + 0.04 * S, mattY + L.mattH * 0.32, 0);

        const pillow = markNamedPart(makeMesh(`bunk_pillow_${cfg.tag}`, pillowGeo, matPillow));
        pillow.position.set(-L.mattW * 0.5 + 0.24 * S, cfg.deckY + 0.01 * S + L.mattH + 0.042 * S, (rand() - 0.5) * 0.05 * S);
        pillow.rotation.set(0, (rand() - 0.5) * 0.09, -0.10);

        animGroup.add(matt, quilt, cuff, pillow);
    }
    // Cozy asymmetric bolster cushion on lower bunk
    const bolsterGeo = makeLatheProfile([
        [0, -0.18 * S], [0.058 * S, -0.165 * S], [0.068 * S, -0.10 * S],
        [0.068 * S, 0.10 * S], [0.058 * S, 0.165 * S], [0, 0.18 * S]
    ], 12);
    const bolster = makeMesh('bunk_bolster_lower', bolsterGeo, matBlanketUp);
    bolster.rotation.x = Math.PI * 0.5;
    bolster.rotation.z = 0.08;
    bolster.position.set(-L.mattW * 0.5 + 0.44 * S, L.lowerMattTopY + 0.055 * S, -0.06 * S);
    animGroup.add(bolster);
    mattGeo.dispose();
    pillowGeo.dispose();
    quiltGeo.dispose();
    cuffGeo.dispose();
    bolsterGeo.dispose();

    // 6. Under-Bed Cabinet Enclosure & Twin Sliding Storage Drawers (prismatic_slide)
    const rearKick = makeMesh('bunk_rear_kickboard', makeRecessedPanel(L.innerW + 0.032 * S, L.lowerDeckY - 0.05 * S, 0.036 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matWood);
    rearKick.position.set(0, (L.lowerDeckY - 0.05 * S) * 0.5 + 0.015 * S, -(L.postZ - 0.012 * S));
    const centerDiv = makeMesh('bunk_drawer_divider', makeRoundedBox(0.038 * S, L.lowerDeckY - 0.05 * S, L.innerD - 0.04 * S, 0.006 * S, 1, 2.5), matWoodDark);
    centerDiv.position.set(0, (L.lowerDeckY - 0.05 * S) * 0.5 + 0.015 * S, 0);
    animGroup.add(rearKick, centerDiv);

    const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' });
    const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.022 * S, 0.026 * S, 0.008 * S, 2, L.smooth));
    const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.026 * S, 0.008 * S, 2, 2.4));
    const foldedLinenGeo = makeRoundedBox(L.drawerW * 0.56, 0.075 * S, L.drawerD * 0.44, 0.024 * S, 2, 2.2);

    const drawerOffsets = {};
    for (const sgn of [-1, 1]) {
        const dTag = sgn < 0 ? 'l' : 'r';
        const dx = sgn * (L.drawerW * 0.5 + 0.032 * S);
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${dTag}_pivot`, animGroup, [dx, L.drawerY, L.postZ - 0.016 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${dTag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        drawerOffsets[dTag] = dOff;

        const dBox = markNamedPart(makeMesh(`bunk_drawer_box_${dTag}`, drawerBoxGeo, matWoodDark));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`bunk_drawer_front_${dTag}`, drawerFrontGeo, matWood);
        dFront.position.set(0, 0.004 * S, 0.010 * S);
        const dPull = makeMesh(`bunk_drawer_pull_${dTag}`, drawerPullGeo, matBrass);
        dPull.position.set(0, 0.014 * S, 0.028 * S);
        const dLinen = makeMesh(`bunk_drawer_linen_${dTag}`, foldedLinenGeo, sgn < 0 ? matBlanketLow : matPillow);
        dLinen.position.set(sgn * 0.04 * S, -0.022 * S, -L.drawerD * 0.46);
        dLinen.rotation.y = (rand() - 0.5) * 0.14;
        dOff.add(dBox, dFront, dPull, dLinen);
    }
    drawerBoxGeo.dispose();
    drawerFrontGeo.dispose();
    drawerPullGeo.dispose();
    foldedLinenGeo.dispose();

    // 7. Always-Present Under-Bunk Nightlight Strip + Maker's Brass Nameplate
    const nightBar = makeMesh('bunk_nightlight_bar', makeRoundedBox(0.32 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4), matGlow, false);
    nightBar.position.set(-L.innerW * 0.22, L.upperDeckY - L.railH * 0.5 - 0.004 * S, -(L.postZ - 0.05 * S));
    animGroup.add(nightBar);

    const plaqueFrame = makeMesh('bunk_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.6)), matBrass);
    mountOnBounds(plaqueFrame, lowerFrontRail, '+z', 0.002 * S, [-0.14 * S, 0, 0], animGroup);
    const plaqueDecalMat = makeCanvasDecal('mat_bunk_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3A2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF2CF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIMBER BUNK · 04', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.42, transparent: false });
    mountSurfaceDecal('bunk_maker_plaque_face', plaqueFrame, plaqueDecalMat, [0.21 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 8. Optional Structure Toggle: Reading Sconces, Hanging Book Caddy & Bedside Clock
    if (hasReadingCaddy) {
        const shadeGeo = makeLatheProfile([
            [0.022 * S, 0.078 * S], [0.068 * S, 0], [0.060 * S, 0], [0.018 * S, 0.072 * S]
        ], 12);
        const plateGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.042 * S, 0.014 * S], [0.036 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        const bulbGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

        const lampHeights = [
            { tag: 'lower', y: L.lowerDeckY + 0.52 * S },
            { tag: 'upper', y: L.upperDeckY + 0.34 * S }
        ];
        const postInnerX = -L.postX + L.postW * 0.5;
        const lampZ = -L.postZ * 0.62;
        for (const lh of lampHeights) {
            const plate = makeMesh(`bunk_sconce_plate_${lh.tag}`, plateGeo, matBrass);
            plate.rotation.z = -Math.PI * 0.5;
            plate.position.set(postInnerX - 0.006 * S, lh.y, lampZ);
            makeStrutBetween(`bunk_sconce_arm_${lh.tag}`, [postInnerX, lh.y, lampZ], [postInnerX + 0.11 * S, lh.y + 0.04 * S, lampZ + 0.04 * S], 0.008 * S, matBrass, { parent: animGroup });
            const shade = markNamedPart(makeMesh(`bunk_sconce_shade_${lh.tag}`, shadeGeo, matIron));
            shade.position.set(postInnerX + 0.12 * S, lh.y - 0.01 * S, lampZ + 0.05 * S);
            shade.rotation.set(0.22, 0, -0.35);
            const bulb = makeMesh(`bunk_sconce_bulb_${lh.tag}`, bulbGeo, matGlow, false);
            bulb.position.set(postInnerX + 0.125 * S, lh.y + 0.008 * S, lampZ + 0.055 * S);
            animGroup.add(plate, shade, bulb);
        }
        shadeGeo.dispose();
        plateGeo.dispose();
        bulbGeo.dispose();

        // Hanging Upper-Bunk Reading Caddy + Tilted Books + Alarm Clock
        const caddyX = -L.postX + 0.34 * S;
        const caddyY = L.upperDeckY + 0.04 * S;
        const caddyZ = L.postZ + 0.068 * S;
        const caddyBox = markNamedPart(makeMesh('bunk_reading_caddy', makeRecessedPanel(0.38 * S, 0.11 * S, 0.13 * S, 0.016 * S, 0.088 * S, 0.005 * S, { upAxis: '+y' }), matWoodDark));
        caddyBox.position.set(caddyX, caddyY, caddyZ);
        animGroup.add(caddyBox);
        for (const hs of [-1, 1]) {
            const cHook = makeMesh(`bunk_caddy_hook_${hs < 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.075 * S, 0.065 * S, 0.005 * S, 1, 2.5), matBrass);
            cHook.position.set(caddyX + hs * 0.13 * S, caddyY + 0.06 * S, caddyZ - 0.052 * S);
            animGroup.add(cHook);
        }

        const book1 = makeMesh('bunk_caddy_book_1', makeRoundedBox(0.032 * S, 0.15 * S, 0.095 * S, 0.005 * S, 1, 2.4), matBlanketLow);
        book1.position.set(caddyX - 0.11 * S, caddyY + 0.055 * S, caddyZ);
        book1.rotation.z = -0.10;
        const book2 = makeMesh('bunk_caddy_book_2', makeRoundedBox(0.028 * S, 0.14 * S, 0.092 * S, 0.005 * S, 1, 2.4), matBlanketUp);
        book2.position.set(caddyX - 0.068 * S, caddyY + 0.050 * S, caddyZ + 0.004 * S);
        book2.rotation.z = -0.18;
        animGroup.add(book1, book2);

        // Retro Twin-Bell Alarm Clock inside Caddy
        const clockX = caddyX + 0.08 * S;
        const clockY = caddyY + 0.042 * S;
        const clockBodyGeo = makeLatheProfile([
            [0, -0.024 * S], [0.046 * S, -0.024 * S], [0.052 * S, 0], [0.046 * S, 0.024 * S], [0, 0.024 * S]
        ], 14);
        const clockBody = makeMesh('bunk_alarm_clock', clockBodyGeo, matBrass);
        clockBody.rotation.x = Math.PI * 0.5;
        clockBody.position.set(clockX, clockY, caddyZ + 0.005 * S);
        animGroup.add(clockBody);
        clockBodyGeo.dispose();

        const bellGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
        for (const bs of [-1, 1]) {
            const bell = makeMesh(`bunk_clock_bell_${bs < 0 ? 'l' : 'r'}`, bellGeo, matIron);
            bell.position.set(clockX + bs * 0.036 * S, clockY + 0.046 * S, caddyZ + 0.005 * S);
            animGroup.add(bell);
        }
        bellGeo.dispose();

        const clockFaceMat = makeCanvasDecal('mat_bunk_clock_dial', (ctx, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rDial = w * 0.44;
            ctx.fillStyle = '#FFFDF5';
            ctx.beginPath();
            ctx.arc(cx, cy, rDial, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#2B3038';
            ctx.lineWidth = 8;
            ctx.stroke();
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - rDial * 0.58);
            ctx.moveTo(cx, cy); ctx.lineTo(cx + rDial * 0.42, cy + rDial * 0.14);
            ctx.stroke();
        }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });
        mountSurfaceDecal('bunk_clock_dial_face', clockBody, clockFaceMat, [0.078 * S, 0.078 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('seat_point', animGroup, [0, L.lowerMattTopY, 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.upperMattTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOffsets.l, [0, 0, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOffsets.r, [0, 0, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_bunk_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}