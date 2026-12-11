// Asset: viking_throne | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'viking_throne',
    name: 'Viking Jarl Throne',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_throne', 'openable_drawer', 'surface_placement'],
    sceneTags: ['viking', 'nordic', 'throne', 'chair', 'furniture', 'mead_hall', 'wood', 'iron', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jarl_oak', options: ['jarl_oak', 'frost_birch', 'valhalla_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.58, min: 1.30, max: 1.85, step: 0.05 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jarl Oak Throne', values: { colorway: 'jarl_oak', accentColor: '', backHeight: 1.58, hasBraziers: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hall Chair', values: { colorway: 'frost_birch', accentColor: '', backHeight: 1.30, hasBraziers: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Valhalla High Throne', values: { colorway: 'valhalla_iron', accentColor: '', backHeight: 1.85, hasBraziers: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Mead Hall Hearth', values: { colorway: 'jarl_oak', accentColor: '#FF9E2C', backHeight: 1.65, hasBraziers: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Birch Seat', values: { colorway: 'frost_birch', accentColor: '#00E5FF', backHeight: 1.45, hasBraziers: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_mead_table', 'viking_weapon_rack', 'viking_hearth_brazier', 'nordic_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jarl_oak', 'frost_birch', 'valhalla_iron'], 'jarl_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.30, 1.85, 1.58);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasBraziers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        jarl_oak: { wood: '#7D512D', woodDark: '#4D301A', iron: '#3A414A', brass: '#D4A24C', leather: '#8F2D3A', pelt: '#DDD5C7', glow: '#FF9E2C' },
        frost_birch: { wood: '#C4A47C', woodDark: '#7C5D3D', iron: '#4B5563', brass: '#C8B078', leather: '#2B5B84', pelt: '#EEF3F7', glow: '#00E5FF' },
        valhalla_iron: { wood: '#463A34', woodDark: '#2B2420', iron: '#2C313A', brass: '#E0AC48', leather: '#6E222E', pelt: '#6B625C', glow: '#FF5E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.jarl_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.04 * S, plinthH: 0.075 * S, plinthD: 0.90 * S,
        stepW: 0.92 * S, stepH: 0.050 * S, stepD: 0.78 * S,
        baseTopY: 0.125 * S,
        seatW: 0.76 * S, seatD: 0.64 * S, seatDeckY: 0.435 * S, seatDeckH: 0.055 * S,
        cushionH: 0.052 * S, seatTopY: 0.505 * S,
        postW: 0.088 * S, postHalfX: 0.365 * S, frontPostZ: 0.285 * S, rearPostZ: -0.275 * S,
        armY: 0.715 * S, armH: 0.058 * S, armW: 0.115 * S,
        backH: backHeight * S, backPanelW: 0.66 * S,
        drawerW: 0.56 * S, drawerH: 0.19 * S, drawerD: 0.48 * S, drawerY: 0.275 * S, drawerStroke: 0.30 * S,
        rMedallion: 0.145 * S, rShield: 0.185 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_throne_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood' });
    const matWoodDark = makeMat('mat_throne_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood' });
    const matIron = makeMat('mat_throne_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle' });
    const matBrass = makeMat('mat_throne_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_throne_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather' });
    const matPelt = makeMat('mat_throne_pelt', 'cloth_accent', { color: pal.pelt, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_throne_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_viking_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#332216';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C'; ctx.lineWidth = w * 0.045;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#E8C574'; ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.18, cy + Math.sin(a) * r * 0.18);
            ctx.lineTo(cx + Math.cos(a) * r * 0.74, cy + Math.sin(a) * r * 0.74);
            ctx.stroke();
            const px = cx + Math.cos(a) * r * 0.58, py = cy + Math.sin(a) * r * 0.58;
            const nx = -Math.sin(a) * r * 0.11, ny = Math.cos(a) * r * 0.11;
            ctx.beginPath(); ctx.moveTo(px - nx, py - ny); ctx.lineTo(px + nx, py + ny); ctx.stroke();
        }
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2); ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const decalRearRune = makeCanvasDecal('decal_viking_rear_rune', (ctx, w, h) => {
        ctx.fillStyle = '#2B1F16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C99B49'; ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#E0B96B'; ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16); ctx.lineTo(w * 0.5, h * 0.84);
        ctx.moveTo(w * 0.26, h * 0.34); ctx.lineTo(w * 0.5, h * 0.18); ctx.lineTo(w * 0.74, h * 0.34);
        ctx.moveTo(w * 0.30, h * 0.62); ctx.lineTo(w * 0.70, h * 0.38);
        ctx.moveTo(w * 0.70, h * 0.62); ctx.lineTo(w * 0.30, h * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#E8C574';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('JARL HALL', w * 0.5, h * 0.90, w * 0.78);
    }, { width: 256, height: 320, roughness: 0.55, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jarl_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_wood_dark) matByName.mat_throne_wood_dark.color.set(p.woodDark);
        if (matByName.mat_throne_iron) matByName.mat_throne_iron.color.set(p.iron);
        if (matByName.mat_throne_brass) matByName.mat_throne_brass.color.set(p.brass);
        if (matByName.mat_throne_leather) matByName.mat_throne_leather.color.set(p.leather);
        if (matByName.mat_throne_pelt) matByName.mat_throne_pelt.color.set(p.pelt);
        if (matByName.mat_throne_ember) {
            matByName.mat_throne_ember.color.set(g);
            setDayEmissive(matByName.mat_throne_ember, g, 0.32);
            setNightEmissive(matByName.mat_throne_ember, g, 1.65);
        }
        if (matByName.decal_viking_crest) {
            setDayEmissive(matByName.decal_viking_crest, g, 0.12);
            setNightEmissive(matByName.decal_viking_crest, g, 0.75);
        }
    });

    // 1. Stepped Timber Plinth Base
    const plinthBase = markNamedPart(makeMesh('throne_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smooth)), matWoodDark));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    const plinthStep = markNamedPart(makeMesh('throne_plinth_step', bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.014 * S, 2, L.smooth)), matWood));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5, 0);
    animGroup.add(plinthBase, plinthStep);

    const rRivet = 0.012 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(`throne_plinth_bracket_${tag}`, makeRoundedBox(0.08 * S, L.plinthH + 0.010 * S, 0.08 * S, 0.008 * S, 1, 2.5), matIron);
            brk.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), L.plinthH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.032 * S));
            const riv = makeMesh(`throne_plinth_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.plinthW * 0.5 - 0.005 * S), L.plinthH * 0.55, sz * (L.plinthD * 0.5 - 0.032 * S));
            animGroup.add(brk, riv);
        }
    }

    // 2. Corner Posts, Recessed Side Cheeks & Rear Base Wainscot
    const frontPostH = L.armY + 0.015 * S - L.baseTopY;
    const rearPostH = L.backH - L.baseTopY;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fPost = markNamedPart(makeMesh(`throne_post_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, frontPostH, L.postW, 0.015 * S, 2, 2.4)), matWoodDark));
        fPost.position.set(sx * L.postHalfX, L.baseTopY + frontPostH * 0.5 - 0.008 * S, L.frontPostZ);

        const rPost = markNamedPart(makeMesh(`throne_post_rear_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.06, rearPostH, L.postW * 1.06, 0.016 * S, 2, 2.4)), matWoodDark));
        rPost.position.set(sx * L.postHalfX, L.baseTopY + rearPostH * 0.5 - 0.008 * S, L.rearPostZ);

        const bandLow = makeMesh(`throne_post_band_low_${tag}`, makeRoundedBox(L.postW * 1.18, 0.042 * S, L.postW * 1.18, 0.008 * S, 1, 2.5), matIron);
        bandLow.position.set(sx * L.postHalfX, L.baseTopY + 0.16 * S, L.frontPostZ);

        const bandHigh = makeMesh(`throne_post_band_high_${tag}`, makeRoundedBox(L.postW * 1.22, 0.048 * S, L.postW * 1.22, 0.008 * S, 1, 2.5), matIron);
        bandHigh.position.set(sx * L.postHalfX, L.backH - 0.14 * S, L.rearPostZ);

        const sidePanelH = L.seatDeckY - L.baseTopY + 0.01 * S;
        const sidePanelD = L.frontPostZ - L.rearPostZ - L.postW * 0.72;
        const sidePanel = markNamedPart(makeMesh(`throne_side_panel_${tag}`, makeRecessedPanel(0.054 * S, sidePanelH, sidePanelD, 0.048 * S, 0.022 * S, 0.008 * S, { face: sx > 0 ? '+x' : '-x' }), matWood));
        sidePanel.position.set(sx * L.postHalfX, L.baseTopY + sidePanelH * 0.5 - 0.005 * S, (L.frontPostZ + L.rearPostZ) * 0.5);

        const sideRail = makeMesh(`throne_arm_subrail_${tag}`, makeRoundedBox(0.056 * S, 0.052 * S, sidePanelD + 0.02 * S, 0.009 * S, 1, 2.5), matWood);
        sideRail.position.set(sx * L.postHalfX, L.seatDeckY + 0.125 * S, (L.frontPostZ + L.rearPostZ) * 0.5);

        for (const bz of [-0.11 * S, 0.11 * S]) {
            const baluster = makeMesh(`throne_baluster_${tag}_${bz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.040 * S, L.armY - L.seatDeckY - 0.02 * S, 0.040 * S, 0.008 * S, 1, 2.4), matWoodDark);
            baluster.position.set(sx * L.postHalfX, (L.armY + L.seatDeckY) * 0.5, bz);
            animGroup.add(baluster);
        }
        animGroup.add(fPost, rPost, bandLow, bandHigh, sidePanel, sideRail);
    }

    const rearLowerH = L.seatDeckY - L.baseTopY + 0.01 * S;
    const rearLower = markNamedPart(makeMesh('throne_rear_lower_panel', makeRecessedPanel(L.backPanelW, rearLowerH, 0.056 * S, 0.052 * S, 0.022 * S, 0.008 * S, { face: '-z' }), matWood));
    rearLower.position.set(0, L.baseTopY + rearLowerH * 0.5 - 0.005 * S, L.rearPostZ);
    animGroup.add(rearLower);

    // 3. Ergonomic Seat Deck, Quilted Leather Cushion & Draped Fur Pelt
    const seatDeck = markNamedPart(makeMesh('throne_seat_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatDeckH, L.seatD, 0.016 * S, 2, L.smooth)), matWood));
    seatDeck.position.set(0, L.seatDeckY, 0.02 * S);

    const frontApron = makeMesh('throne_seat_front_apron', makeRoundedBox(L.backPanelW + 0.04 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5), matIron);
    frontApron.position.set(0, L.seatDeckY - 0.032 * S, L.frontPostZ + 0.012 * S);

    const cushion = markNamedPart(makeMesh('throne_seat_cushion', makeRoundedBox(L.seatW - 0.13 * S, L.cushionH, L.seatD - 0.12 * S, 0.026 * S, 3, 2.2), matLeather));
    cushion.position.set(0, L.seatDeckY + L.seatDeckH * 0.5 + L.cushionH * 0.42, 0.02 * S);

    const peltSeat = markNamedPart(makeMesh('throne_fur_pelt_seat', makeRoundedBox(L.seatW * 0.54, 0.026 * S, L.seatD * 0.62, 0.012 * S, 2, 2.15), matPelt));
    peltSeat.position.set(-0.045 * S, L.seatTopY + 0.006 * S, 0.05 * S);
    peltSeat.rotation.y = 0.08;

    const peltDrapeGeo = makeSubdividedSheet(0.38 * S, 0.58 * S, 0.022 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.72, bottomWidthRatio: 1.18,
        curveZ: 0.055 * S, slopeZ: 0.09 * S, wrapCurvX: 0.85, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
    });
    const peltDrape = markNamedPart(makeMesh('throne_fur_pelt_drape', peltDrapeGeo, matPelt));
    peltDrape.position.set(-0.055 * S, L.seatDeckY + 0.62 * S, L.rearPostZ + 0.068 * S);
    peltDrape.rotation.z = -0.05;
    animGroup.add(seatDeck, frontApron, cushion, peltSeat, peltDrape);
    peltDrapeGeo.dispose();

    // 4. Hidden Under-Seat Treasure Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_treasure_pivot', animGroup, [0, L.drawerY, L.frontPostZ - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_treasure_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('throne_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.026 * S, L.drawerH * 0.76, 0.007 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh('throne_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.030 * S, 0.009 * S, 2, 2.4)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerStrap = makeMesh('throne_drawer_strap', makeRoundedBox(L.drawerW * 0.78, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
    drawerStrap.position.set(0, 0, 0.026 * S);

    const pullPlate = makeMesh('throne_drawer_pull_plate', makeRoundedBox(0.068 * S, 0.068 * S, 0.016 * S, 0.006 * S, 1, 2.4), matBrass);
    pullPlate.position.set(0, 0, 0.032 * S);

    const pullRingGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 16);
    const pullRing = makeMesh('throne_drawer_pull_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, -0.022 * S, 0.044 * S);
    pullRing.rotation.x = 0.24;

    const gobletGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.012 * S], [0.012 * S, 0.030 * S], [0.012 * S, 0.062 * S], [0.038 * S, 0.088 * S], [0.042 * S, 0.125 * S], [0, 0.125 * S]], 12);
    const goblet = makeMesh('throne_drawer_goblet', gobletGeo, matBrass);
    goblet.position.set(0.11 * S, -L.drawerH * 0.34, -L.drawerD * 0.42);
    goblet.rotation.z = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerStrap, pullPlate, pullRing, goblet);
    pullRingGeo.dispose(); gobletGeo.dispose();

    // 5. Sculpted Armrests & Carved Nordic Dragon-Head Finials
    const dragonPts = [
        [-0.02 * S, -0.032 * S], [0.075 * S, -0.030 * S], [0.125 * S, -0.005 * S],
        [0.135 * S, 0.032 * S], [0.095 * S, 0.062 * S], [0.055 * S, 0.072 * S],
        [0.020 * S, 0.095 * S], [-0.015 * S, 0.062 * S], [-0.025 * S, 0.025 * S]
    ];
    const dragonGeo = makeBeveledExtrude(dragonPts, 0.078 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`throne_armrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armH, L.frontPostZ - L.rearPostZ + 0.16 * S, 0.016 * S, 2, L.smooth)), matWood));
        arm.position.set(sx * L.postHalfX, L.armY, (L.frontPostZ + L.rearPostZ) * 0.5 + 0.03 * S);

        const armBand = makeMesh(`throne_arm_strap_${tag}`, makeRoundedBox(L.armW + 0.014 * S, L.armH + 0.012 * S, 0.044 * S, 0.008 * S, 1, 2.5), matIron);
        armBand.position.set(sx * L.postHalfX, L.armY, L.frontPostZ - 0.01 * S);

        const finial = markNamedPart(makeMesh(`throne_arm_finial_${tag}`, dragonGeo, matWoodDark));
        finial.position.set(sx * L.postHalfX, L.armY + 0.006 * S, L.frontPostZ + 0.09 * S);

        const collar = makeMesh(`throne_arm_collar_${tag}`, makeRoundedBox(L.armW * 0.88, L.armH * 0.92, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
        collar.position.set(sx * L.postHalfX, L.armY + 0.002 * S, L.frontPostZ + 0.08 * S);

        animGroup.add(arm, armBand, finial, collar);
    }
    dragonGeo.dispose();

    // 6. Towering Carved High-Backrest, Crown Arch, Rune Medallion & Rear Paneling
    const backSpanH = L.backH - L.seatDeckY - 0.16 * S;
    const backCenterY = L.seatDeckY + backSpanH * 0.5 + 0.01 * S;
    const backFrontPanel = markNamedPart(makeMesh('throne_back_panel_front', makeRecessedPanel(L.backPanelW, backSpanH, 0.046 * S, 0.056 * S, 0.020 * S, 0.008 * S, { face: '+z' }), matWood));
    backFrontPanel.position.set(0, backCenterY, L.rearPostZ + 0.022 * S);

    const backRearPanel = markNamedPart(makeMesh('throne_back_panel_rear', makeRecessedPanel(L.backPanelW, backSpanH, 0.044 * S, 0.056 * S, 0.020 * S, 0.008 * S, { face: '-z' }), matWoodDark));
    backRearPanel.position.set(0, backCenterY, L.rearPostZ - 0.024 * S);

    const crownPts = [
        [-L.postHalfX - 0.05 * S, 0], [L.postHalfX + 0.05 * S, 0],
        [L.postHalfX + 0.02 * S, 0.14 * S], [0.22 * S, 0.22 * S],
        [0, 0.28 * S], [-0.22 * S, 0.22 * S], [-L.postHalfX - 0.02 * S, 0.14 * S]
    ];
    const crownGeo = makeBeveledExtrude(crownPts, 0.086 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 });
    const crownArch = markNamedPart(makeMesh('throne_crown_arch', crownGeo, matWoodDark));
    crownArch.position.set(0, L.backH - 0.16 * S, L.rearPostZ);
    crownGeo.dispose();

    const crownBar = makeMesh('throne_crown_iron_bar', makeRoundedBox(L.backPanelW + 0.08 * S, 0.038 * S, 0.098 * S, 0.008 * S, 1, 2.5), matIron);
    crownBar.position.set(0, L.backH - 0.165 * S, L.rearPostZ);

    const medGeo = makeLatheProfile([[0, 0], [L.rMedallion, 0], [L.rMedallion, 0.026 * S], [L.rMedallion * 0.88, 0.034 * S], [0, 0.034 * S]], 20);
    const medallion = markNamedPart(makeMesh('throne_rune_medallion', medGeo, matBrass));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, L.backH - 0.11 * S, L.rearPostZ + 0.044 * S);
    medGeo.dispose();
    animGroup.add(backFrontPanel, backRearPanel, crownArch, crownBar, medallion);

    mountSurfaceDecal('decal_throne_medallion', medallion, decalCrest, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Rear 3/4 Architectural Cross-Braces & Carved Heraldic Plaque
    makeStrutBetween('throne_rear_brace_a', [-L.postHalfX + 0.03 * S, L.seatDeckY + 0.08 * S, L.rearPostZ - 0.042 * S], [L.postHalfX - 0.03 * S, L.backH - 0.24 * S, L.rearPostZ - 0.042 * S], 0.015 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    makeStrutBetween('throne_rear_brace_b', [L.postHalfX - 0.03 * S, L.seatDeckY + 0.08 * S, L.rearPostZ - 0.042 * S], [-L.postHalfX + 0.03 * S, L.backH - 0.24 * S, L.rearPostZ - 0.042 * S], 0.015 * S, matIron, { parent: animGroup, embed: 0.01 * S });

    const rearPlaque = markNamedPart(makeMesh('throne_rear_plaque', makeRoundedBox(0.28 * S, 0.34 * S, 0.024 * S, 0.008 * S, 1, 2.5), matBrass));
    mountOnBounds(rearPlaque, backRearPanel, '-z', 0.002 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('decal_throne_rear_plaque', rearPlaque, decalRearRune, [0.23 * S, 0.29 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 7. Structure Knob: Twin Iron Post Braziers + Asymmetric Side Viking Shield OR Carved Finials
    if (hasBraziers) {
        const bowlGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.056 * S, 0.035 * S], [0.095 * S, 0.095 * S], [0.084 * S, 0.105 * S], [0.064 * S, 0.052 * S], [0, 0.048 * S]], 14);
        const emberGeo = makeFaceted(new THREE.IcosahedronGeometry(0.054 * S, 1));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * L.postHalfX, by = L.backH + 0.01 * S, bz = L.rearPostZ;
            const bowl = markNamedPart(makeMesh(`throne_brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by, bz);
            const rim = makeMesh(`throne_brazier_rim_${tag}`, new THREE.TorusGeometry(0.092 * S, 0.011 * S, 8, 16), matBrass);
            rim.rotation.x = Math.PI * 0.5;
            rim.position.set(bx, by + 0.098 * S, bz);
            const ember = markNamedPart(makeMesh(`throne_brazier_ember_${tag}`, emberGeo, matEmber, false));
            ember.scale.set(1.0, 0.72, 1.0);
            ember.position.set(bx, by + 0.088 * S, bz);
            animGroup.add(bowl, rim, ember);
        }
        bowlGeo.dispose(); emberGeo.dispose();

        // Asymmetric Hero Accent: Mounted Viking Round Shield on Left Cheek (+X)
        const shieldGeo = makeLatheProfile([[0, 0], [L.rShield, 0], [L.rShield, 0.024 * S], [L.rShield * 0.92, 0.030 * S], [0, 0.030 * S]], 20);
        const shield = markNamedPart(makeMesh('throne_side_shield', shieldGeo, matWood));
        shield.rotation.z = -Math.PI * 0.5;
        shield.position.set(L.postHalfX + 0.038 * S, L.baseTopY + 0.22 * S, 0.01 * S);
        const shieldRim = makeMesh('throne_side_shield_rim', new THREE.TorusGeometry(L.rShield, 0.014 * S, 8, 20), matIron);
        shieldRim.rotation.y = Math.PI * 0.5;
        shieldRim.position.set(L.postHalfX + 0.052 * S, L.baseTopY + 0.22 * S, 0.01 * S);
        const shieldBoss = makeMesh('throne_side_shield_boss', new THREE.SphereGeometry(0.052 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), matBrass);
        shieldBoss.rotation.z = -Math.PI * 0.5;
        shieldBoss.position.set(L.postHalfX + 0.064 * S, L.baseTopY + 0.22 * S, 0.01 * S);
        animGroup.add(shield, shieldRim, shieldBoss);
        shieldGeo.dispose();
    } else {
        const finialGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.052 * S, 0.035 * S], [0.036 * S, 0.085 * S], [0.048 * S, 0.125 * S], [0.016 * S, 0.185 * S], [0, 0.205 * S]], 12);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const fin = markNamedPart(makeMesh(`throne_post_finial_${tag}`, finialGeo, matBrass));
            fin.position.set(sx * L.postHalfX, L.backH - 0.008 * S, L.rearPostZ);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    }

    rivetGeo.dispose();

    // 8. Sockets & Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.22, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider([plinthBase, plinthStep, seatDeck], { name: 'col_throne_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backFrontPanel, crownArch], { name: 'col_throne_back', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}