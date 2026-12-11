// Asset: wooden_bunk_bed | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_bunk_bed',
    name: 'Wooden Bunk Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bunk_bed', 'openable_drawer', 'surface_placement', 'climbable_ladder'],
    sceneTags: ['bed', 'bunk_bed', 'furniture', 'bedroom', 'wood', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'honey_pine', options: ['honey_pine', 'walnut_cabin', 'nordic_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.95, min: 1.80, max: 2.10, step: 0.05 },
        hasReadingSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Honey Pine Bunk', values: { colorway: 'honey_pine', accentColor: '', bedLength: 1.95, hasReadingSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Bunk', values: { colorway: 'nordic_oak', accentColor: '', bedLength: 1.80, hasReadingSconces: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cabin Bunk', values: { colorway: 'walnut_cabin', accentColor: '', bedLength: 2.10, hasReadingSconces: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Night Reading', values: { colorway: 'walnut_cabin', accentColor: '#FF9E2C', bedLength: 2.00, hasReadingSconces: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Oak Frame', values: { colorway: 'nordic_oak', accentColor: '#3B8C5A', bedLength: 1.95, hasReadingSconces: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_nightstand', 'bedroom_wardrobe', 'study_desk_chair', 'cozy_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['honey_pine', 'walnut_cabin', 'nordic_oak'], 'honey_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.80, 2.10, 1.95);
    const hasReadingSconces = options.hasReadingSconces !== undefined ? Boolean(options.hasReadingSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasReadingSconces, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

    const PALETTES = {
        honey_pine: { wood: '#B67D46', woodDark: '#87562B', mattress: '#F7EFE2', blanket: '#3B6E5C', pillow: '#E6B86A', brass: '#D4A24C', metal: '#3A414A', glow: '#FF9E2C' },
        walnut_cabin: { wood: '#6F4829', woodDark: '#4D301A', mattress: '#F3EAD8', blanket: '#A63A3A', pillow: '#D9A76A', brass: '#D8A652', metal: '#2C313A', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D7B88E', woodDark: '#B08D63', mattress: '#FAF6F0', blanket: '#4C749E', pillow: '#E0C7A8', brass: '#C6B084', metal: '#4B535E', glow: '#FFF0A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.honey_pine;
    const blanketHex = resolveHex(accentColor, pal.blanket);
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedW = bedLength * S;
    const bedD = 1.02 * S;
    const postW = 0.088 * S;
    const postH = 1.76 * S;
    const postX = bedW * 0.5 - postW * 0.5;
    const postZ = bedD * 0.5 - postW * 0.5;
    const innerSpanX = bedW - postW * 2;
    const innerSpanZ = bedD - postW * 2;
    const railH = 0.11 * S;
    const railD = 0.042 * S;
    const lowerRailY = 0.34 * S;
    const upperRailY = 1.24 * S;
    const lowerDeckY = 0.315 * S;
    const upperDeckY = 1.215 * S;
    const mattH = 0.15 * S;
    const lowerMattTopY = lowerDeckY + 0.014 * S + mattH;
    const upperMattTopY = upperDeckY + 0.014 * S + mattH;
    const drawerW = (innerSpanX - 0.10 * S) * 0.5;
    const drawerH = 0.22 * S;
    const drawerD = bedD - 0.16 * S;
    const drawerStroke = 0.42 * S;
    const ladderW = 0.42 * S;
    const ladderX = postX - 0.30 * S;

    const L = strictLayout({
        S, bedW, bedD, postW, postH, postX, postZ, innerSpanX, innerSpanZ,
        railH, railD, lowerRailY, upperRailY, lowerDeckY, upperDeckY,
        mattH, lowerMattTopY, upperMattTopY,
        drawerW, drawerH, drawerD, drawerStroke, ladderW, ladderX
    });

    const matWood = makeMat('mat_bunk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_bunk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matMattress = makeMat('mat_bunk_mattress', 'cloth_accent', { color: pal.mattress, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBlanket = makeMat('mat_bunk_blanket', 'cloth_accent', { color: blanketHex, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold' });
    const matPillow = makeMat('mat_bunk_pillow', 'secondary_trim', { color: pal.pillow, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_bunk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matMetal = makeMat('mat_bunk_metal', 'metal_hardware', { color: pal.metal, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84 });
    const matGlow = makeMat('mat_bunk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bunk_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B868';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PINEWOOD CRAFT', w * 0.5, h * 0.38, w - 48);
        ctx.font = '24px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1984 · BUNK NO. 04', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.honey_pine;
        const bHex = rHex(applied.accentColor, p.blanket);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunk_wood) matByName.mat_bunk_wood.color.set(p.wood);
        if (matByName.mat_bunk_wood_dark) matByName.mat_bunk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bunk_mattress) matByName.mat_bunk_mattress.color.set(p.mattress);
        if (matByName.mat_bunk_blanket) matByName.mat_bunk_blanket.color.set(bHex);
        if (matByName.mat_bunk_pillow) matByName.mat_bunk_pillow.color.set(p.pillow);
        if (matByName.mat_bunk_brass) matByName.mat_bunk_brass.color.set(p.brass);
        if (matByName.mat_bunk_metal) matByName.mat_bunk_metal.color.set(p.metal);
        if (matByName.mat_bunk_glow) {
            matByName.mat_bunk_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bunk_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_bunk_glow, gHex, 1.55);
        }
    });

    // 1. Four Corner Posts + Brass Foot Ferrules + Turned Finials
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.016 * S, 2, smooth));
    const ferruleGeo = makeRoundedBox(L.postW + 0.008 * S, 0.045 * S, L.postW + 0.008 * S, 0.010 * S, 2, smooth);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.040 * S, 0.014 * S], [0.024 * S, 0.026 * S],
        [0.036 * S, 0.052 * S], [0.028 * S, 0.072 * S], [0.010 * S, 0.082 * S], [0, 0.086 * S]
    ], 12);
    const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx < 0 ? 'head' : 'foot'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.postX;
            const pz = sz * L.postZ;
            const post = markNamedPart(makeMesh(`bunk_post_${tag}`, postGeo, matWood));
            post.position.set(px, L.postH * 0.5, pz);
            const fer = makeMesh(`bunk_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(px, 0.0225 * S, pz);
            const fin = makeMesh(`bunk_finial_${tag}`, finialGeo, matWoodDark);
            fin.position.set(px, L.postH - 0.006 * S, pz);
            animGroup.add(post, fer, fin);

            for (const ry of [L.lowerRailY, L.upperRailY]) {
                const bolt = makeMesh(`bunk_bolt_${tag}_${ry > 1 ? 'u' : 'l'}`, boltGeo, matBrass);
                bolt.position.set(px, ry, pz + sz * (L.postW * 0.5 + 0.003 * S));
                animGroup.add(bolt);
            }
        }
    }
    postGeo.dispose(); ferruleGeo.dispose(); finialGeo.dispose(); boltGeo.dispose();

    // 2. Longitudinal Side Rails (Lower & Upper, Front & Back) + Under-Bed Center Divider
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanX + 0.03 * S, L.railH, L.railD, 0.010 * S, 2, smooth));
    const upperFrontRail = markNamedPart(makeMesh('bunk_rail_upper_f', sideRailGeo, matWood));
    upperFrontRail.position.set(0, L.upperRailY, L.postZ);
    const upperBackRail = markNamedPart(makeMesh('bunk_rail_upper_b', sideRailGeo, matWood));
    upperBackRail.position.set(0, L.upperRailY, -L.postZ);
    const lowerFrontRail = markNamedPart(makeMesh('bunk_rail_lower_f', sideRailGeo, matWood));
    lowerFrontRail.position.set(0, L.lowerRailY, L.postZ);
    const lowerBackRail = markNamedPart(makeMesh('bunk_rail_lower_b', sideRailGeo, matWood));
    lowerBackRail.position.set(0, L.lowerRailY, -L.postZ);
    animGroup.add(upperFrontRail, upperBackRail, lowerFrontRail, lowerBackRail);
    sideRailGeo.dispose();

    // Rear lower dust kick-board so BACK 3/4 view is enclosed and finished
    const rearKick = makeMesh('bunk_rear_kickboard', makeRecessedPanel(L.innerSpanX + 0.02 * S, 0.25 * S, 0.036 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matWoodDark);
    rearKick.position.set(0, 0.145 * S, -L.postZ);
    const centerDivider = makeMesh('bunk_drawer_divider', makeRoundedBox(0.034 * S, 0.26 * S, L.bedD - 0.14 * S, 0.006 * S, 1, smooth), matWoodDark);
    centerDivider.position.set(0, 0.155 * S, 0);
    animGroup.add(rearKick, centerDivider);

    // 3. Headboard (-X) & Footboard (+X) Wainscoting Panels & Slatted End Frames
    const endRailGeo = makeRoundedBox(L.railD, 0.075 * S, L.innerSpanZ + 0.03 * S, 0.009 * S, 2, smooth);
    const slatEndGeo = makeRoundedBox(0.022 * S, 0.24 * S, 0.064 * S, 0.006 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'head' : 'foot';
        const ex = sx * L.postX;
        const faceDir = sx < 0 ? '-x' : '+x';
        const lowPanel = markNamedPart(makeMesh(`bunk_end_panel_low_${tag}`, makeRecessedPanel(0.044 * S, 0.34 * S, L.innerSpanZ + 0.02 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: faceDir }), matWoodDark));
        lowPanel.position.set(ex, 0.56 * S, 0);
        const upPanel = markNamedPart(makeMesh(`bunk_end_panel_up_${tag}`, makeRecessedPanel(0.044 * S, 0.34 * S, L.innerSpanZ + 0.02 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: faceDir }), matWoodDark));
        upPanel.position.set(ex, 1.48 * S, 0);
        animGroup.add(lowPanel, upPanel);

        for (const ry of [0.16 * S, L.lowerRailY, 0.78 * S, L.upperRailY, 1.68 * S]) {
            const er = makeMesh(`bunk_end_rail_${tag}_${Math.round(ry * 100)}`, endRailGeo, matWood);
            er.position.set(ex, ry, 0);
            animGroup.add(er);
        }
        for (let i = -2; i <= 2; i++) {
            const slat = makeMesh(`bunk_end_slat_${tag}_${i + 2}`, slatEndGeo, matWood);
            slat.position.set(ex, 0.98 * S, i * 0.145 * S);
            animGroup.add(slat);
        }
    }
    endRailGeo.dispose(); slatEndGeo.dispose();

    // 4. Bed Slatted Decks (Lower & Upper)
    const slatCount = 9;
    const deckSlatGeo = makeRoundedBox(0.085 * S, 0.022 * S, L.innerSpanZ + 0.04 * S, 0.005 * S, 1, smooth);
    for (const [tierTag, dy] of [['low', L.lowerDeckY], ['up', L.upperDeckY]]) {
        for (let i = 0; i < slatCount; i++) {
            const t = slatCount > 1 ? i / (slatCount - 1) : 0.5;
            const sx = -L.innerSpanX * 0.45 + t * (L.innerSpanX * 0.90);
            const ds = makeMesh(`bunk_deck_slat_${tierTag}_${i}`, deckSlatGeo, matWoodDark);
            ds.position.set(sx, dy, 0);
            animGroup.add(ds);
        }
    }
    deckSlatGeo.dispose();

    // 5. Upper Guardrails (Full Back -Z + Partial Front +Z with Ladder Entry Gap)
    const backGuardGeo = makeRoundedBox(L.innerSpanX + 0.03 * S, 0.056 * S, 0.036 * S, 0.008 * S, 2, smooth);
    const guardSpindleGeo = makeRoundedBox(0.034 * S, 0.34 * S, 0.026 * S, 0.006 * S, 1, smooth);
    for (const gy of [1.48 * S, 1.66 * S]) {
        const bg = makeMesh(`bunk_guard_back_${gy > 1.55 ? 'top' : 'mid'}`, backGuardGeo, matWood);
        bg.position.set(0, gy, -L.postZ);
        animGroup.add(bg);
    }
    for (let i = 0; i < 6; i++) {
        const sx = -L.innerSpanX * 0.42 + (i / 5) * (L.innerSpanX * 0.84);
        const sp = makeMesh(`bunk_guard_spindle_b_${i}`, guardSpindleGeo, matWoodDark);
        sp.position.set(sx, 1.49 * S, -L.postZ);
        animGroup.add(sp);
    }
    backGuardGeo.dispose();

    // Front Upper Guardrail stops before ladder opening
    const frontGuardEndX = L.ladderX - L.ladderW * 0.5 - 0.04 * S;
    const frontGuardStartX = -L.postX;
    const frontGuardLen = frontGuardEndX - frontGuardStartX;
    const frontGuardMidX = (frontGuardStartX + frontGuardEndX) * 0.5;
    const frontGuardGeo = makeRoundedBox(frontGuardLen + 0.02 * S, 0.056 * S, 0.036 * S, 0.008 * S, 2, smooth);
    for (const gy of [1.48 * S, 1.66 * S]) {
        const fg = markNamedPart(makeMesh(`bunk_guard_front_${gy > 1.55 ? 'top' : 'mid'}`, frontGuardGeo, matWood));
        fg.position.set(frontGuardMidX, gy, L.postZ);
        animGroup.add(fg);
    }
    const guardStopPost = makeMesh('bunk_guard_stop_post', makeRoundedBox(0.054 * S, 0.44 * S, 0.054 * S, 0.010 * S, 2, smooth), matWood);
    guardStopPost.position.set(frontGuardEndX, 1.49 * S, L.postZ);
    animGroup.add(guardStopPost);
    for (let i = 0; i < 4; i++) {
        const sx = frontGuardStartX + 0.16 * S + (i / 3) * (frontGuardLen - 0.30 * S);
        const sp = makeMesh(`bunk_guard_spindle_f_${i}`, guardSpindleGeo, matWoodDark);
        sp.position.set(sx, 1.49 * S, L.postZ);
        animGroup.add(sp);
    }
    frontGuardGeo.dispose(); guardSpindleGeo.dispose();

    // Craftsman Brass Plaque on Upper Front Rail (mountOnBounds + mountSurfaceDecal)
    const plaqueFrame = makeMesh('bunk_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.082 * S, 0.014 * S, 0.004 * S, 1, smooth)), matBrass);
    mountOnBounds(plaqueFrame, upperFrontRail, '+z', 0.002 * S, [-0.18 * S, 0, 0], animGroup);
    mountSurfaceDecal('bunk_plaque_face', plaqueFrame, plaqueDecalMat, [0.255 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 6. Angled Front Ladder (Two Stringers + Brass Hooks + 4 Wide Anti-Slip Rungs)
    const ladderBotZ = L.postZ + 0.22 * S;
    const ladderTopZ = L.postZ + 0.032 * S;
    const ladderTopY = L.upperRailY + 0.06 * S;
    const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ladderW - 0.02 * S, 0.028 * S, 0.068 * S, 0.008 * S, 2, smooth));
    const gripStripGeo = makeRoundedBox(L.ladderW - 0.09 * S, 0.006 * S, 0.022 * S, 0.002 * S, 1, smooth);
    const hookGeo = makeRoundedBox(0.034 * S, 0.052 * S, 0.088 * S, 0.006 * S, 1, smooth);
    const ladderFootGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.072 * S, 0.008 * S, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const sx = L.ladderX + sgn * (L.ladderW * 0.5);
        makeStrutBetween(`bunk_ladder_rail_${tag}`, [sx, 0.012 * S, ladderBotZ], [sx, ladderTopY, ladderTopZ], 0.024 * S, matWood, { parent: animGroup, embed: 0.010 * S });
        const foot = makeMesh(`bunk_ladder_foot_${tag}`, ladderFootGeo, matBrass);
        foot.position.set(sx, 0.013 * S, ladderBotZ);
        const hook = makeMesh(`bunk_ladder_hook_${tag}`, hookGeo, matBrass);
        hook.position.set(sx, L.upperRailY + 0.042 * S, L.postZ + 0.012 * S);
        animGroup.add(foot, hook);
    }
    for (let i = 0; i < 4; i++) {
        const t = (i + 0.65) / 4.35;
        const ry = t * ladderTopY;
        const rz = ladderBotZ + t * (ladderTopZ - ladderBotZ);
        const rung = markNamedPart(makeMesh(`bunk_ladder_rung_${i}`, rungGeo, matWoodDark));
        rung.position.set(L.ladderX, ry, rz);
        const strip = makeMesh(`bunk_ladder_grip_${i}`, gripStripGeo, matBrass);
        strip.position.set(L.ladderX, ry + 0.015 * S, rz);
        animGroup.add(rung, strip);
    }
    rungGeo.dispose(); gripStripGeo.dispose(); hookGeo.dispose(); ladderFootGeo.dispose();

    // 7. Two Openable Under-Bed Storage Drawers (prismatic_slide)
    const drawerCenterY = 0.145 * S;
    const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.010 * S, 0.026 * S, 0.008 * S, 2, smooth));
    const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, smooth));
    const casterGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.014 * S, 8);
    casterGeo.rotateZ(Math.PI * 0.5);

    let drawerLOff = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dx = sgn * (L.drawerW * 0.5 + 0.032 * S);
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dx, drawerCenterY, L.postZ - 0.01 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        if (sgn < 0) drawerLOff = dOff;

        const dBox = markNamedPart(makeMesh(`bunk_drawer_box_${tag}`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWoodDark));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`bunk_drawer_front_${tag}`, drawerFrontGeo, matWood);
        dFront.position.set(0, 0, 0.010 * S);
        const dPull = makeMesh(`bunk_drawer_pull_${tag}`, drawerPullGeo, matBrass);
        dPull.position.set(0, 0.015 * S, 0.030 * S);
        dOff.add(dBox, dFront, dPull);

        for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
                const wheel = makeMesh(`bunk_drawer_caster_${tag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'f' : 'b'}`, casterGeo, matMetal);
                wheel.position.set(cx * (L.drawerW * 0.38), -L.drawerH * 0.5 - 0.014 * S, -L.drawerD * 0.5 + cz * (L.drawerD * 0.36));
                dOff.add(wheel);
            }
        }
    }
    drawerFrontGeo.dispose(); drawerPullGeo.dispose(); casterGeo.dispose();

    // Cozy folded spare blanket tucked inside the left drawer cavity
    if (drawerLOff) {
        const spareFold = makeMesh('bunk_drawer_spare_blanket', makeRoundedBox(L.drawerW * 0.56, 0.09 * S, L.drawerD * 0.44, 0.028 * S, 2, 2.2), matBlanket);
        spareFold.position.set(-L.drawerW * 0.12, -0.02 * S, -L.drawerD * 0.34);
        spareFold.rotation.y = (rand() - 0.5) * 0.08;
        drawerLOff.add(spareFold);
    }

    // 8. Plump Vinyl-Chibi Mattresses, Quilted Blankets & Pillows (Lower & Upper Bunks)
    const mattW = L.innerSpanX - 0.02 * S;
    const mattD = L.innerSpanZ - 0.02 * S;
    const mattGeo = makeRoundedBox(mattW, L.mattH, mattD, 0.045 * S, 3, 2.2);
    const blanketW = mattW * 0.62;
    const blanketGeo = makeRoundedBox(blanketW, L.mattH + 0.026 * S, mattD + 0.024 * S, 0.038 * S, 3, 2.2);
    const cuffGeo = makeRoundedBox(0.14 * S, L.mattH + 0.038 * S, mattD + 0.034 * S, 0.028 * S, 2, 2.2);
    const pillowGeo = makeRoundedBox(0.38 * S, 0.13 * S, 0.56 * S, 0.055 * S, 3, 2.15);
    const throwPillowGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.055 * S, 3, 2.15);

    for (const [tierTag, deckY] of [['low', L.lowerDeckY], ['up', L.upperDeckY]]) {
        const mattY = deckY + 0.014 * S + L.mattH * 0.5;
        const matt = markNamedPart(makeMesh(`bunk_mattress_${tierTag}`, mattGeo, matMattress));
        matt.position.set(0, mattY, 0);

        const blanketX = mattW * 0.5 - blanketW * 0.5 + 0.004 * S;
        const blanket = markNamedPart(makeMesh(`bunk_blanket_${tierTag}`, blanketGeo, matBlanket));
        blanket.position.set(blanketX, mattY + 0.010 * S, 0);

        const cuff = makeMesh(`bunk_blanket_cuff_${tierTag}`, cuffGeo, matPillow);
        cuff.position.set(blanketX - blanketW * 0.5 + 0.05 * S, mattY + 0.016 * S, 0);

        const pil = markNamedPart(makeMesh(`bunk_pillow_${tierTag}`, pillowGeo, matMattress));
        pil.position.set(-mattW * 0.5 + 0.24 * S, mattY + L.mattH * 0.5 + 0.048 * S, -0.04 * S);
        pil.rotation.set(0, (rand() - 0.5) * 0.08, -0.14);

        const accentPil = makeMesh(`bunk_accent_pillow_${tierTag}`, throwPillowGeo, matPillow);
        accentPil.position.set(-mattW * 0.5 + 0.34 * S, mattY + L.mattH * 0.5 + 0.095 * S, 0.22 * S);
        accentPil.rotation.set(0.18, 0.35 + (rand() - 0.5) * 0.10, -0.32);

        animGroup.add(matt, blanket, cuff, pil, accentPil);
    }
    mattGeo.dispose(); blanketGeo.dispose(); cuffGeo.dispose(); pillowGeo.dispose(); throwPillowGeo.dispose();

    // 9. Optional Structure Detail: Dual Bedside Reading Sconces + Upper Book Caddy
    if (hasReadingSconces) {
        const mountGeo = makeRoundedBox(0.036 * S, 0.072 * S, 0.052 * S, 0.008 * S, 1, smooth);
        const shadeGeo = makeLatheProfile([
            [0.016 * S, 0.085 * S], [0.068 * S, 0], [0.058 * S, 0], [0.012 * S, 0.078 * S]
        ], 12);
        const bulbGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);

        for (const [tag, sy] of [['low', 0.90 * S], ['up', 1.62 * S]]) {
            const sx = -L.postX + L.postW * 0.5;
            const sz = -L.postZ + 0.14 * S;
            const plate = makeMesh(`bunk_sconce_mount_${tag}`, mountGeo, matBrass);
            plate.position.set(sx + 0.012 * S, sy, sz);
            const neckGeo = makeTaperedTube([
                [sx + 0.018 * S, sy, sz],
                [sx + 0.095 * S, sy + 0.055 * S, sz + 0.035 * S],
                [sx + 0.155 * S, sy + 0.022 * S, sz + 0.075 * S]
            ], 0.009 * S, 10, 8);
            const neck = makeMesh(`bunk_sconce_neck_${tag}`, neckGeo, matBrass);
            const shade = markNamedPart(makeMesh(`bunk_sconce_shade_${tag}`, shadeGeo, matMetal));
            shade.position.set(sx + 0.155 * S, sy - 0.048 * S, sz + 0.075 * S);
            shade.rotation.set(0.28, 0, -0.22);
            const bulb = makeMesh(`bunk_sconce_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(sx + 0.162 * S, sy - 0.022 * S, sz + 0.082 * S);
            animGroup.add(plate, neck, shade, bulb);
        }
        mountGeo.dispose(); shadeGeo.dispose(); bulbGeo.dispose();

        // Clip-on Wooden Book Caddy mounted on Upper Front Guardrail
        const caddyX = -L.postX + 0.34 * S;
        const caddyY = 1.46 * S;
        const caddyZ = L.postZ + 0.068 * S;
        const caddyBox = markNamedPart(makeMesh('bunk_book_caddy', makeRecessedPanel(0.32 * S, 0.16 * S, 0.11 * S, 0.016 * S, 0.13 * S, 0.005 * S, { upAxis: '+y' }), matWood));
        caddyBox.position.set(caddyX, caddyY, caddyZ);
        animGroup.add(caddyBox);
        for (const bx of [-0.11 * S, 0.11 * S]) {
            const clip = makeMesh(`bunk_caddy_clip_${bx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.055 * S, 0.062 * S, 0.004 * S, 1, smooth), matBrass);
            clip.position.set(caddyX + bx, caddyY + 0.055 * S, L.postZ + 0.006 * S);
            animGroup.add(clip);
        }
        const bookSpecs = [
            { x: -0.07 * S, h: 0.17 * S, mat: matBlanket, tilt: 0.06 },
            { x: 0.00 * S, h: 0.155 * S, mat: matPillow, tilt: -0.03 },
            { x: 0.07 * S, h: 0.165 * S, mat: matWoodDark, tilt: -0.08 }
        ];
        bookSpecs.forEach((bk, idx) => {
            const book = makeMesh(`bunk_caddy_book_${idx}`, makeRoundedBox(0.034 * S, bk.h, 0.074 * S, 0.005 * S, 1, smooth), bk.mat);
            book.position.set(caddyX + bk.x, caddyY + 0.035 * S, caddyZ);
            book.rotation.z = bk.tilt;
            animGroup.add(book);
        });
    }

    // 10. Strongly-Bound Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [-0.15 * S, L.lowerMattTopY, L.bedD * 0.34], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [0.15 * S, L.lowerMattTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [0.05 * S, L.upperMattTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerLOff) {
        addSocket('interior_socket', drawerLOff, [L.drawerW * 0.18, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('top_stack', animGroup, [-L.postX, L.postH + 0.086 * S, -L.postZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bunk_frame', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}