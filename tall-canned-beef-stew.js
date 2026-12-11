// Asset: tall_canned_beef_stew | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Tall vinyl-chibi tin can of hearty beef stew with articulated pull-tab lid, layered stew chunks, vintage wrap decals, and side-strapped camp spoon.
// Pivot: bottom-center (auto-bottom) | Rig: handheld_showcase (lid_pivot)

export const meta = {
    id: 'tall_canned_beef_stew',
    name: 'Tall Canned Beef Stew',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'stackable_ration'],
    sceneTags: ['food', 'canned', 'beef_stew', 'ration', 'pantry', 'survival', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'hearth_amber', 'camp_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.02 },
        lidOpen: { type: 'boolean', group: 'structure', default: true },
        hasCampSpoon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Open Hearty Stew', values: { colorway: 'classic_red', accentColor: '', canHeight: 0.36, lidOpen: true, hasCampSpoon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Pocket Tin', values: { colorway: 'camp_olive', accentColor: '', canHeight: 0.28, lidOpen: false, hasCampSpoon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Jumbo Camp Ration', values: { colorway: 'hearth_amber', accentColor: '', canHeight: 0.44, lidOpen: true, hasCampSpoon: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Hot Campfire Stew', values: { colorway: 'classic_red', accentColor: '#FF9E2C', canHeight: 0.38, lidOpen: true, hasCampSpoon: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sealed Field Ration', values: { colorway: 'camp_olive', accentColor: '#E6B84C', canHeight: 0.34, lidOpen: false, hasCampSpoon: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['camp_tin_mug', 'hearty_stew_pot', 'wooden_ration_crate', 'rustic_bread_loaf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'hearth_amber', 'camp_olive'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canHeight = clamp(options.canHeight, 0.28, 0.46, 0.36);
    const lidOpen = options.lidOpen !== undefined ? Boolean(options.lidOpen) : true;
    const hasCampSpoon = options.hasCampSpoon !== undefined ? Boolean(options.hasCampSpoon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canHeight, lidOpen, hasCampSpoon, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'uncommon'
    });

    const PALETTES = {
        classic_red: { label: '#B9343A', band: '#F5E8CE', accent: '#E89B35', strap: '#6E4427', trim: '#D4A24C' },
        hearth_amber: { label: '#C66626', band: '#F7ECD5', accent: '#FFB03B', strap: '#5C371E', trim: '#DDA94B' },
        camp_olive: { label: '#4A6943', band: '#EFE6CC', accent: '#D99B38', strap: '#5A3D26', trim: '#C89B48' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const accHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        canH: canHeight * S,
        rWall: 0.102 * S,
        rLabel: 0.1085 * S,
        rRim: 0.115 * S,
        rimH: 0.018 * S,
        cavityDepth: 0.040 * S,
        labelBotY: 0.050 * S,
        labelTopY: (canHeight - 0.050) * S,
        strapY: canHeight * 0.28 * S,
        rStrap: 0.1155 * S,
        lidOpen,
        hasCampSpoon
    });

    const matTin = makeMat('mat_can_tin', 'metal_hardware', {
        color: '#C2CCD6', roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRim = makeMat('mat_can_rim', 'secondary_trim', {
        color: '#D8E0E8', roughness: 0.21, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLabel = makeMat('mat_label_paper', 'primary_surface', {
        color: pal.label, roughness: 0.78, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_strap_leather', 'wood_natural', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matGravy = makeMat('mat_stew_gravy', 'organic_skin', {
        color: '#4B2312', roughness: 0.14, metalness: 0.06, aoMode: 'warm'
    });
    const matBeef = makeMat('mat_beef_chunk', 'organic_skin', {
        color: '#63301A', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matCarrot = makeMat('mat_stew_carrot', 'organic_skin', {
        color: '#E66E24', roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matPotato = makeMat('mat_stew_potato', 'organic_skin', {
        color: '#E9D29B', roughness: 0.44, metalness: 0.0, aoMode: 'warm'
    });
    const matPea = makeMat('mat_stew_pea', 'organic_skin', {
        color: '#4E9A3A', roughness: 0.28, metalness: 0.02, aoMode: 'warm'
    });
    const matIndicator = makeMat('mat_heat_indicator', 'emissive_core', {
        color: accHex, roughness: 0.16, metalness: 0.08,
        emissive: accHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: accHex, dayEmissiveIntensity: 0.22,
        nightEmissive: accHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.band;
        ctx.beginPath();
        ctx.roundRect(18, 22, w - 36, h - 44, 34);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.stroke();

        ctx.fillStyle = pal.label;
        ctx.fillRect(36, 48, w - 72, 82);
        ctx.fillStyle = '#FFF8EA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BEEF STEW', w * 0.5, 90, w - 96);

        ctx.fillStyle = '#5B2D18';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.55, 118, 62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D96B27';
        ctx.beginPath();
        ctx.arc(w * 0.42, h * 0.53, 18, 0, Math.PI * 2);
        ctx.arc(w * 0.58, h * 0.57, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8CF96';
        ctx.beginPath();
        ctx.arc(w * 0.51, h * 0.50, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4E9A3A';
        ctx.beginPath();
        ctx.arc(w * 0.47, h * 0.60, 10, 0, Math.PI * 2);
        ctx.arc(w * 0.57, h * 0.49, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#3B281E';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.56, 128, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.stroke();

        ctx.fillStyle = '#3A2318';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('HEARTY TALL TIN', w * 0.5, h - 98, w - 96);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = pal.label;
        ctx.fillText('SLOW SIMMERED · 680g', w * 0.5, h - 58, w - 96);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.0, transparent: true });

    const matDecalBack = makeCanvasDecal('mat_decal_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.band;
        ctx.beginPath();
        ctx.roundRect(24, 30, w - 48, h - 60, 26);
        ctx.fill();
        ctx.strokeStyle = '#4B3424';
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.fillStyle = '#2E1E14';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RATION FACTS', w * 0.5, 76, w - 84);

        ctx.fillRect(54, 104, w - 108, 6);
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        const rows = [
            ['ENERGY', '420 kcal'],
            ['PROTEIN', '28 g'],
            ['BEEF CUTS', '62 %'],
            ['ROOT VEG', '26 %'],
            ['NET WT', '680 g']
        ];
        rows.forEach(([k, v], idx) => {
            const ry = 148 + idx * 44;
            ctx.fillText(k, 60, ry, 210);
            ctx.textAlign = 'right';
            ctx.fillText(v, w - 60, ry, 160);
            ctx.textAlign = 'left';
            ctx.fillStyle = '#B8A68B';
            ctx.fillRect(60, ry + 18, w - 120, 2);
            ctx.fillStyle = '#2E1E14';
        });

        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0) ? 7 : 3;
            ctx.fillRect(92 + i * 14, h - 122, bw, 58);
        }
    }, { width: 512, height: 512, roughness: 0.76, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_label_paper) matByName.mat_label_paper.color.set(p.label);
        if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.strap);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.trim);
        if (matByName.mat_heat_indicator) {
            matByName.mat_heat_indicator.color.set(g);
            setDayEmissive(matByName.mat_heat_indicator, g, 0.22);
            setNightEmissive(matByName.mat_heat_indicator, g, 1.35);
        }
    });

    const tinPts = L.lidOpen ? [
        [0, 0.008 * S],
        [L.rWall * 0.94, 0.008 * S],
        [L.rWall, L.rimH],
        [L.rWall, L.canH - L.rimH * 0.5],
        [L.rWall - 0.007 * S, L.canH - L.rimH * 0.5],
        [L.rWall - 0.007 * S, L.canH - L.cavityDepth],
        [0, L.canH - L.cavityDepth]
    ] : [
        [0, 0.008 * S],
        [L.rWall * 0.94, 0.008 * S],
        [L.rWall, L.rimH],
        [L.rWall, L.canH - L.rimH * 0.5],
        [L.rWall - 0.007 * S, L.canH - L.rimH * 0.5],
        [L.rWall - 0.007 * S, L.canH - L.rimH * 0.85],
        [0, L.canH - L.rimH * 0.85]
    ];
    const tinGeo = makeLatheProfile(tinPts, 24);
    const tinMesh = markNamedPart(makeMesh('can_tin_body', tinGeo, matTin));
    animGroup.add(tinMesh);
    tinGeo.dispose();

    const botRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWall * 0.88, 0.004 * S],
        [L.rRim * 0.94, 0],
        [L.rRim, 0.006 * S],
        [L.rRim, L.rimH - 0.004 * S],
        [L.rWall + 0.002 * S, L.rimH],
        [L.rWall * 0.88, L.rimH * 0.5]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('can_bottom_rim', botRimGeo, matRim)));
    botRimGeo.dispose();

    const topRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWall - 0.006 * S, L.canH - L.rimH * 0.5],
        [L.rRim, L.canH - L.rimH],
        [L.rRim, L.canH - 0.004 * S],
        [L.rRim * 0.96, L.canH],
        [L.rWall - 0.006 * S, L.canH - 0.002 * S],
        [L.rWall - 0.006 * S, L.canH - L.rimH * 0.5]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('can_top_rim', topRimGeo, matRim)));
    topRimGeo.dispose();

    const ribHeights = [
        ['can_rib_lower_1', L.rimH + 0.010 * S],
        ['can_rib_lower_2', L.rimH + 0.022 * S],
        ['can_rib_upper_1', L.canH - L.rimH - 0.022 * S],
        ['can_rib_upper_2', L.canH - L.rimH - 0.010 * S]
    ];
    for (const [rName, ry] of ribHeights) {
        const ribGeo = makeLatheProfile([
            [L.rWall - 0.001 * S, ry - 0.004 * S],
            [L.rWall + 0.0045 * S, ry],
            [L.rWall - 0.001 * S, ry + 0.004 * S]
        ], 22);
        animGroup.add(makeMesh(rName, ribGeo, matRim));
        ribGeo.dispose();
    }

    const labelGeo = makeLatheProfile([
        [L.rWall + 0.002 * S, L.labelBotY],
        [L.rLabel, L.labelBotY + 0.004 * S],
        [L.rLabel, L.labelTopY - 0.004 * S],
        [L.rWall + 0.002 * S, L.labelTopY]
    ], 24);
    const labelMesh = markNamedPart(makeMesh('can_paper_label', labelGeo, matLabel));
    animGroup.add(labelMesh);
    labelGeo.dispose();

    const labelSpanH = L.labelTopY - L.labelBotY;
    const decalH = Math.min(labelSpanH * 0.86, 0.195 * S);
    const decalW = Math.min(L.rLabel * 1.48, 0.165 * S);
    mountSurfaceDecal('decal_front_label', labelMesh, matDecalFront, [decalW, decalH], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('decal_back_nutrition', labelMesh, matDecalBack, [decalW * 0.92, decalH * 0.90], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const seamGeo = makeRoundedBox(0.008 * S, labelSpanH * 0.96, 0.008 * S, 0.003 * S, 1, 2.4);
    const seamMesh = makeMesh('can_side_seam_weld', seamGeo, matTin);
    const seamAng = Math.PI * 0.78;
    seamMesh.position.set(Math.sin(seamAng) * (L.rLabel + 0.001 * S), (L.labelBotY + L.labelTopY) * 0.5, Math.cos(seamAng) * (L.rLabel + 0.001 * S));
    seamMesh.rotation.y = seamAng;
    animGroup.add(seamMesh);
    seamGeo.dispose();

    const stampGeo = makeLatheProfile([
        [0, 0.004 * S], [L.rWall * 0.56, 0.004 * S], [L.rWall * 0.56, 0.009 * S], [0, 0.009 * S]
    ], 16);
    animGroup.add(makeMesh('can_bottom_foot_stamp', stampGeo, matRim));
    stampGeo.dispose();

    const badgeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.015 * S, 0.007 * S], [0.011 * S, 0.009 * S], [0, 0.009 * S]
    ], 12));
    const badgeBezel = makeMesh('can_front_seal_badge', badgeBezelGeo, matBrass);
    badgeBezel.rotation.x = Math.PI * 0.5;
    badgeBezel.position.set(0, L.canH - L.rimH - 0.016 * S, L.rWall + 0.003 * S);
    animGroup.add(badgeBezel);
    badgeBezelGeo.dispose();

    const badgeDotGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
    const badgeDot = markNamedPart(makeMesh('can_front_seal_gem', badgeDotGeo, matIndicator, false));
    badgeDot.position.set(0, L.canH - L.rimH - 0.016 * S, L.rWall + 0.011 * S);
    animGroup.add(badgeDot);
    badgeDotGeo.dispose();

    const rLid = L.rWall - 0.009 * S;
    const lidPivotY = L.canH - L.rimH * 0.55;
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, lidPivotY, -rLid], {
        role: 'hinge_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-115, 0] },
        defaultOpenRatio: L.lidOpen ? 0.72 : 0
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [L.lidOpen ? -1.28 : 0, 0, 0] });

    const lidDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.003 * S],
        [rLid, -0.003 * S],
        [rLid, 0.004 * S],
        [rLid * 0.80, 0.004 * S],
        [rLid * 0.74, 0.007 * S],
        [rLid * 0.64, 0.004 * S],
        [rLid * 0.44, 0.007 * S],
        [rLid * 0.34, 0.004 * S],
        [0, 0.004 * S]
    ], 22));
    const lidDisc = markNamedPart(makeMesh('can_lid_disc', lidDiscGeo, matRim));
    lidDisc.position.set(0, 0, rLid);
    lidOffset.add(lidDisc);
    lidDiscGeo.dispose();

    const rivetGeo = makeLatheProfile([
        [0, 0.003 * S], [0.010 * S, 0.003 * S], [0.009 * S, 0.010 * S], [0, 0.011 * S]
    ], 10);
    const rivetMesh = makeMesh('lid_pull_rivet', rivetGeo, matBrass);
    rivetMesh.position.set(0, 0, rLid + rLid * 0.36);
    lidOffset.add(rivetMesh);
    rivetGeo.dispose();

    const tabPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        tabPts.push([Math.cos(a) * 0.017 * S, 0.011 * S, rLid + rLid * 0.56 + Math.sin(a) * 0.022 * S]);
    }
    const tabGeo = makeTaperedTube(tabPts, 0.0045 * S, 16, 6, { closed: true, profile: 'strap' });
    lidOffset.add(markNamedPart(makeMesh('lid_pull_tab_ring', tabGeo, matBrass)));
    tabGeo.dispose();

    if (L.lidOpen) {
        const gravyTopY = L.canH - L.rimH * 0.88;
        const gravyBotY = L.canH - L.cavityDepth + 0.002 * S;
        const gravyGeo = makeLatheProfile([
            [0, gravyBotY],
            [rLid, gravyBotY],
            [rLid, gravyTopY - 0.004 * S],
            [rLid * 0.72, gravyTopY],
            [0, gravyTopY + 0.003 * S]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('stew_gravy_surface', gravyGeo, matGravy)));
        gravyGeo.dispose();

        const beefSpecs = [
            [0.028, 0.024, 0.026, 1.15, 0.85, 0.95],
            [-0.036, 0.018, 0.024, 1.05, 0.90, 1.10],
            [0.006, -0.032, 0.025, 1.10, 0.88, 0.92],
            [-0.026, -0.026, 0.021, 0.95, 0.84, 1.05],
            [0.042, -0.018, 0.020, 0.92, 0.80, 0.96]
        ];
        beefSpecs.forEach(([bx, bz, br, sx, sy, sz], idx) => {
            const bGeo = makeSmoothBlob(br * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + idx * 13 });
            const chunk = makeMesh(`stew_beef_${idx + 1}`, bGeo, matBeef);
            chunk.position.set(bx * S, gravyTopY + 0.003 * S, bz * S);
            chunk.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI * 2, (rand() - 0.5) * 0.4);
            animGroup.add(chunk);
            bGeo.dispose();
        });

        const carrotSpecs = [
            [-0.004, 0.044, 0.017],
            [0.044, 0.006, 0.015],
            [-0.044, -0.004, 0.016],
            [0.018, -0.006, 0.015]
        ];
        carrotSpecs.forEach(([cx, cz, cr], idx) => {
            const cGeo = makeLatheProfile([
                [0, -0.006 * S], [cr * S, -0.005 * S], [cr * S, 0.005 * S], [0, 0.006 * S]
            ], 12);
            const carrot = makeMesh(`stew_carrot_${idx + 1}`, cGeo, matCarrot);
            carrot.position.set(cx * S, gravyTopY + 0.007 * S, cz * S);
            carrot.rotation.set((rand() - 0.5) * 0.55, rand() * Math.PI, (rand() - 0.5) * 0.55);
            animGroup.add(carrot);
            cGeo.dispose();
        });

        const potatoSpecs = [
            [-0.016, 0.004, 0.024],
            [0.032, -0.036, 0.022],
            [-0.034, 0.038, 0.021],
            [0.004, 0.020, 0.020]
        ];
        potatoSpecs.forEach(([px, pz, ps], idx) => {
            const pGeo = makeRoundedBox(ps * S, ps * 0.82 * S, ps * 0.92 * S, 0.006 * S, 2, 2.3);
            const pot = makeMesh(`stew_potato_${idx + 1}`, pGeo, matPotato);
            pot.position.set(px * S, gravyTopY + 0.005 * S, pz * S);
            pot.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
            animGroup.add(pot);
            pGeo.dispose();
        });

        const peaGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        const peaPos = [
            [0.012, 0.038], [-0.022, 0.032], [0.036, 0.032],
            [-0.008, -0.018], [0.028, 0.006], [-0.044, -0.022]
        ];
        peaPos.forEach(([gx, gz], idx) => {
            const pea = makeMesh(`stew_pea_${idx + 1}`, peaGeo, matPea);
            pea.position.set(gx * S, gravyTopY + 0.008 * S, gz * S);
            animGroup.add(pea);
        });
        peaGeo.dispose();
    }

    if (L.hasCampSpoon) {
        const strapGeo = makeLatheProfile([
            [L.rLabel + 0.002 * S, L.strapY - 0.016 * S],
            [L.rStrap, L.strapY - 0.014 * S],
            [L.rStrap, L.strapY + 0.014 * S],
            [L.rLabel + 0.002 * S, L.strapY + 0.016 * S]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('ration_belt_strap', strapGeo, matStrap)));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.040 * S, 0.034 * S, 0.003 * S, 1, 2.4));
        const buckle = makeMesh('ration_belt_buckle', buckleGeo, matBrass);
        buckle.position.set(-(L.rStrap + 0.003 * S), L.strapY, 0);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const loopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.034 * S, 0.028 * S, 0.004 * S, 1, 2.4));
        const holderLoop = makeMesh('spoon_holder_loop', loopGeo, matStrap);
        holderLoop.position.set(L.rStrap + 0.008 * S, L.strapY, 0);
        animGroup.add(holderLoop);
        loopGeo.dispose();

        const spoonX = L.rStrap + 0.016 * S;
        const spoonBotY = Math.max(0.048 * S, L.strapY - 0.068 * S);
        const spoonTopY = Math.min(L.canH - 0.018 * S, L.strapY + 0.145 * S);
        const handlePts = [
            [spoonX, spoonBotY, 0],
            [spoonX, L.strapY, 0],
            [spoonX + 0.004 * S, spoonTopY - 0.045 * S, 0],
            [spoonX + 0.008 * S, spoonTopY, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.0055 * S, 0.0065 * S, 0.006 * S, 0.005 * S], 12, 8, {
            profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh('camp_spoon_handle', handleGeo, matRim)));
        handleGeo.dispose();

        const bowlGeo = makeSmoothBlob(0.024 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.45, scaleY: 1.38, scaleZ: 0.92, seed: 88 });
        const spoonBowl = markNamedPart(makeMesh('camp_spoon_bowl', bowlGeo, matRim));
        spoonBowl.position.set(spoonX + 0.011 * S, spoonTopY + 0.016 * S, 0);
        spoonBowl.rotation.z = -0.14;
        animGroup.add(spoonBowl);
        bowlGeo.dispose();

        const lanyardGeo = makeLatheProfile([
            [0.006 * S, -0.003 * S], [0.011 * S, 0], [0.006 * S, 0.003 * S]
        ], 12);
        const lanyard = makeMesh('camp_spoon_lanyard_ring', lanyardGeo, matBrass);
        lanyard.rotation.z = Math.PI * 0.5;
        lanyard.position.set(spoonX, spoonBotY - 0.006 * S, 0);
        animGroup.add(lanyard);
        lanyardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.canH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_canned_stew_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}