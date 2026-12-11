// Asset: wooden_folding_screen | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: 3/4-Panel Articulated Wooden Shoji Folding Screen (Hinged Accordion Divider)
// Visuals: Cozy Artisan Walnut/Cypress/Ebony, 512px Botanical Ink-Wash Panels, Kumiko Lattice & Hanging Lantern

export const meta = {
    id: 'wooden_folding_screen',
    name: 'Wooden Folding Screen',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['room_divider', 'folding_screen', 'privacy_partition', 'decorative_panel'],
    sceneTags: ['folding_screen', 'room_divider', 'furniture', 'interior', 'wood', 'shoji', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'cypress_shoji', 'ebony_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasTopLattice: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut 3-Panel Screen',
            values: { colorway: 'warm_walnut', accentColor: '', panelCount: 3, hasTopLattice: true, foldAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cypress Divider',
            values: { colorway: 'cypress_shoji', accentColor: '', panelCount: 3, hasTopLattice: false, foldAmount: 0.55, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Ebony 4-Panel',
            values: { colorway: 'ebony_lacquer', accentColor: '', panelCount: 4, hasTopLattice: true, foldAmount: 0.25, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Lanternlit Evening Screen',
            values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', panelCount: 4, hasTopLattice: true, foldAmount: 0.40, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Folded Cypress 4-Panel',
            values: { colorway: 'cypress_shoji', accentColor: '#00E5FF', panelCount: 4, hasTopLattice: false, foldAmount: 0.85, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['artisan_tea_table', 'woven_floor_cushion', 'wooden_display_cabinet', 'paper_floor_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'cypress_shoji', 'ebony_lacquer'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelCount = clampInt(options.panelCount, 3, 4, 3);
    const hasTopLattice = options.hasTopLattice !== undefined ? Boolean(options.hasTopLattice) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, panelCount, hasTopLattice, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: { wood: '#7B4B2A', trim: '#53311A', paper: '#F5ECD7', brass: '#D4A24C', ink: '#3B483E', seal: '#C93B4B', glow: '#FF9E2C' },
        cypress_shoji: { wood: '#C89B64', trim: '#8F6438', paper: '#FBF6E9', brass: '#C29A4E', ink: '#4A5D4E', seal: '#C93B4B', glow: '#FFD07A' },
        ebony_lacquer: { wood: '#332C2C', trim: '#4F3C32', paper: '#EFE3CA', brass: '#E0B45A', ink: '#2B3538', seal: '#D64550', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        panelCount,
        hasTopLattice: hasTopLattice ? 1 : 0,
        panelW: 0.52 * S,
        panelH: 1.72 * S,
        panelD: 0.044 * S,
        legH: 0.095 * S,
        stileW: 0.050 * S,
        railH: 0.050 * S,
        crownH: 0.030 * S,
        hingeGap: 0.022 * S,
        wainscotH: 0.40 * S,
        latticeH: hasTopLattice ? 0.25 * S : 0.0,
        rFootBot: 0.017 * S,
        rFootTop: 0.024 * S,
        rHinge: 0.010 * S,
        rLantern: 0.068 * S,
        foldAngleRad: ((12 + foldAmount * 30) * Math.PI) / 180
    });

    const innerW = L.panelW - L.stileW * 2;
    const frameBotY = L.legH;
    const frameTopY = L.panelH - L.crownH;
    const frameH = frameTopY - frameBotY;
    const botRailY = frameBotY + L.railH * 0.5;
    const wainscotBotY = frameBotY + L.railH;
    const wainscotTopY = wainscotBotY + L.wainscotH;
    const midRailY = wainscotTopY + L.railH * 0.5;
    const topRailY = frameTopY - L.railH * 0.5;
    const latticeBotY = hasTopLattice ? (frameTopY - L.railH - L.latticeH) : (frameTopY - L.railH);
    const upperRailY = hasTopLattice ? (latticeBotY - L.railH * 0.5) : topRailY;
    const midBayBotY = wainscotTopY + L.railH;
    const midBayTopY = hasTopLattice ? (latticeBotY - L.railH) : (frameTopY - L.railH);
    const midBayH = midBayTopY - midBayBotY;
    const midBayCenterY = (midBayBotY + midBayTopY) * 0.5;
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matWood = makeMat('mat_screen_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_screen_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.04,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matPaper = makeMat('mat_screen_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_screen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_screen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const createPanelDecalMat = (panelIdx) => makeCanvasDecal(`mat_screen_art_${panelIdx}`, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Subtle parchment border frame
        ctx.strokeStyle = 'rgba(130, 96, 56, 0.42)';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.35)';
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        // Soft ink-wash mountain silhouettes spanning panels
        const mShift = panelIdx * 0.22;
        ctx.fillStyle = 'rgba(65, 82, 74, 0.22)';
        ctx.beginPath();
        ctx.moveTo(32, h - 34);
        ctx.quadraticCurveTo(w * (0.28 + mShift * 0.2), h * (0.52 - mShift * 0.08), w * 0.58, h * 0.68);
        ctx.quadraticCurveTo(w * 0.82, h * 0.56, w - 32, h * 0.72);
        ctx.lineTo(w - 32, h - 34);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(48, 64, 56, 0.34)';
        ctx.beginPath();
        ctx.moveTo(32, h - 34);
        ctx.quadraticCurveTo(w * 0.35, h * (0.68 + (panelIdx % 2) * 0.06), w * 0.72, h * 0.76);
        ctx.quadraticCurveTo(w * 0.88, h * 0.70, w - 32, h * 0.82);
        ctx.lineTo(w - 32, h - 34);
        ctx.closePath();
        ctx.fill();

        // Warm gold sun / moon disc on center & right panels
        if (panelIdx === 0 || panelIdx === 2) {
            ctx.fillStyle = panelIdx === 0 ? 'rgba(218, 146, 68, 0.42)' : 'rgba(212, 162, 76, 0.32)';
            ctx.beginPath();
            ctx.arc(panelIdx === 0 ? w * 0.66 : w * 0.36, h * 0.26, w * 0.13, 0, Math.PI * 2);
            ctx.fill();
        }

        // Stylized bamboo stalks & leaves
        const stalkX = panelIdx % 2 === 0 ? w * 0.28 : w * 0.72;
        ctx.strokeStyle = 'rgba(44, 66, 52, 0.72)';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(stalkX, h - 38);
        ctx.quadraticCurveTo(stalkX + (panelIdx % 2 === 0 ? 18 : -18), h * 0.55, stalkX + (panelIdx % 2 === 0 ? 34 : -28), h * 0.16);
        ctx.stroke();

        // Bamboo nodes & leaf clusters
        ctx.fillStyle = 'rgba(52, 82, 62, 0.68)';
        for (let i = 0; i < 4; i++) {
            const ly = h * (0.24 + i * 0.16);
            const lx = stalkX + (panelIdx % 2 === 0 ? 14 : -14);
            for (const dir of [-1, 1]) {
                ctx.save();
                ctx.translate(lx, ly);
                ctx.rotate(dir * (0.45 + i * 0.12));
                ctx.beginPath();
                ctx.ellipse(dir * 34, 0, 36, 9, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        // Crimson artisan chop seal stamp on lower corner
        const sealX = panelIdx % 2 === 0 ? w - 92 : 52;
        ctx.fillStyle = 'rgba(196, 52, 64, 0.85)';
        ctx.fillRect(sealX, h - 102, 42, 42);
        ctx.strokeStyle = '#F5ECD7';
        ctx.lineWidth = 3;
        ctx.strokeRect(sealX + 5, h - 97, 32, 32);
        ctx.fillStyle = '#F5ECD7';
        ctx.font = 'bold 20px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('木', sealX + 21, h - 81, 28);
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });

    const decalMats = [0, 1, 2, 3].map((i) => createPanelDecalMat(i));

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_screen_wood) matByName.mat_screen_wood.color.set(p.wood);
        if (matByName.mat_screen_trim) matByName.mat_screen_trim.color.set(p.trim);
        if (matByName.mat_screen_paper) matByName.mat_screen_paper.color.set(p.paper);
        if (matByName.mat_screen_brass) matByName.mat_screen_brass.color.set(p.brass);
        if (matByName.mat_screen_glow) {
            matByName.mat_screen_glow.color.set(g);
            setDayEmissive(matByName.mat_screen_glow, g, 0.20);
            setNightEmissive(matByName.mat_screen_glow, g, 1.55);
        }
    });

    // Shared geometries (disposed cleanly after panel assembly)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, frameH, L.panelD, 0.009 * S, 2, smooth));
    const railGeo = makeRoundedBox(innerW + 0.008 * S, L.railH, L.panelD - 0.008 * S, 0.007 * S, 1, smooth);
    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.012 * S, L.crownH, L.panelD + 0.012 * S, 0.009 * S, 2, smooth));
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFootBot, 0], [L.rFootBot * 1.12, 0.022 * S],
        [L.rFootTop * 0.92, 0.055 * S], [L.rFootTop, L.legH + 0.012 * S], [0, L.legH + 0.012 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rFootBot * 1.08, 0], [L.rFootBot * 1.18, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const wainscotFrontGeo = makeRecessedPanel(innerW - 0.004 * S, L.wainscotH - 0.004 * S, 0.014 * S, 0.028 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
    const wainscotBackGeo = makeRecessedPanel(innerW - 0.004 * S, L.wainscotH - 0.004 * S, 0.014 * S, 0.028 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
    const paperGeo = makeRoundedBox(innerW + 0.010 * S, midBayH + 0.010 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.008 * S, 0.003 * S, 1, 2.5));
    const rearVertBarGeo = makeRoundedBox(0.016 * S, midBayH + 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5);
    const rearHorzBarGeo = makeRoundedBox(innerW + 0.006 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.5);
    const hingePinGeo = makeLatheProfile([
        [0, -0.044 * S], [L.rHinge * 1.25, -0.044 * S], [L.rHinge * 1.25, -0.034 * S],
        [L.rHinge, -0.034 * S], [L.rHinge, 0.034 * S],
        [L.rHinge * 1.25, 0.034 * S], [L.rHinge * 1.25, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const hingeLeafGeo = makeRoundedBox(0.036 * S, 0.060 * S, 0.007 * S, 0.002 * S, 1, 2.5);
    const latticeBarGeo = hasTopLattice ? makeRoundedBox(0.015 * S, L.latticeH + 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5) : null;
    const latticeDiaGeo = hasTopLattice ? bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.058 * S, 0.020 * S, 0.005 * S, 1, 2.5)) : null;

    const buildScreenPanel = (panelTag, panelIdx, hostGroup, centerOffsetX) => {
        const pg = makeGroup(`panel_${panelTag}_group`);
        pg.position.set(centerOffsetX, 0, 0);
        hostGroup.add(pg);

        const stileOffsetX = L.panelW * 0.5 - L.stileW * 0.5;
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const stile = markNamedPart(makeMesh(`screen_${panelTag}_stile_${sTag}`, stileGeo, matWood));
            stile.position.set(sx * stileOffsetX, frameBotY + frameH * 0.5, 0);
            const foot = makeMesh(`screen_${panelTag}_foot_${sTag}`, footGeo, matTrim);
            foot.position.set(sx * stileOffsetX, 0, 0);
            const fer = makeMesh(`screen_${panelTag}_ferrule_${sTag}`, ferruleGeo, matBrass);
            fer.position.set(sx * stileOffsetX, 0, 0);
            pg.add(stile, foot, fer);

            // Chunky brass corner plaques on front corners (proud of stile face)
            for (const cy of [frameBotY + 0.036 * S, frameTopY - 0.036 * S]) {
                const brk = makeMesh(`screen_${panelTag}_corner_${sTag}_${cy > 1.0 * S ? 'top' : 'bot'}`, cornerBracketGeo, matBrass);
                brk.position.set(sx * stileOffsetX, cy, L.panelD * 0.5 + 0.004 * S);
                pg.add(brk);
            }
        }

        // Horizontal rails & sculpted crown cap
        const botRail = makeMesh(`screen_${panelTag}_rail_bot`, railGeo, matWood);
        botRail.position.set(0, botRailY, 0);
        const midRail = makeMesh(`screen_${panelTag}_rail_mid`, railGeo, matWood);
        midRail.position.set(0, midRailY, 0);
        const topRail = makeMesh(`screen_${panelTag}_rail_top`, railGeo, matWood);
        topRail.position.set(0, topRailY, 0);
        const crown = markNamedPart(makeMesh(`screen_${panelTag}_crown`, crownGeo, matTrim));
        crown.position.set(0, L.panelH - L.crownH * 0.5, 0);
        pg.add(botRail, midRail, topRail, crown);

        // Dual-sided recessed wainscot panels (detailed front + back)
        const wCenterY = (wainscotBotY + wainscotTopY) * 0.5;
        const wFront = makeMesh(`screen_${panelTag}_wainscot_front`, wainscotFrontGeo, matTrim);
        wFront.position.set(0, wCenterY, 0.009 * S);
        const wBack = makeMesh(`screen_${panelTag}_wainscot_back`, wainscotBackGeo, matTrim);
        wBack.position.set(0, wCenterY, -0.009 * S);
        pg.add(wFront, wBack);

        // Central shoji/silk panel + 512px front botanical ink-wash decal
        const paperMesh = markNamedPart(makeMesh(`screen_${panelTag}_paper`, paperGeo, matPaper));
        paperMesh.position.set(0, midBayCenterY, 0);
        pg.add(paperMesh);

        mountSurfaceDecal(
            `screen_${panelTag}_art_decal`,
            paperMesh,
            decalMats[panelIdx % decalMats.length],
            [innerW * 0.90, midBayH * 0.90],
            { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pg }
        );

        // Rear shoji backing lattice muntins (stepped in Z to eliminate coplanar Z-fighting)
        const rearV = makeMesh(`screen_${panelTag}_rear_muntin_v`, rearVertBarGeo, matTrim);
        rearV.position.set(0, midBayCenterY, -0.012 * S);
        pg.add(rearV);
        for (const frac of [0.33, 0.67]) {
            const rearH = makeMesh(`screen_${panelTag}_rear_muntin_h_${Math.round(frac * 100)}`, rearHorzBarGeo, matWood);
            rearH.position.set(0, midBayBotY + midBayH * frac, -0.008 * S);
            pg.add(rearH);
        }

        // Optional carved upper kumiko lattice transom
        if (hasTopLattice && latticeBarGeo && latticeDiaGeo) {
            const upperRail = makeMesh(`screen_${panelTag}_rail_upper`, railGeo, matWood);
            upperRail.position.set(0, upperRailY, 0);
            pg.add(upperRail);

            const latCenterY = latticeBotY + L.latticeH * 0.5;
            for (const fx of [-0.28, 0, 0.28]) {
                const lBar = makeMesh(`screen_${panelTag}_lattice_v_${Math.round((fx + 0.5) * 10)}`, latticeBarGeo, matTrim);
                lBar.position.set(innerW * fx, latCenterY, 0);
                pg.add(lBar);
            }
            const dia = makeMesh(`screen_${panelTag}_lattice_diamond`, latticeDiaGeo, matBrass);
            dia.position.set(0, latCenterY, 0);
            dia.rotation.z = Math.PI * 0.25;
            pg.add(dia);
        }

        return pg;
    };

    const buildHingeAssembly = (hingeTag, pivotNode) => {
        for (const [idx, hy] of [frameBotY + 0.22 * S, midRailY, frameTopY - 0.16 * S].entries()) {
            const pin = makeMesh(`hinge_${hingeTag}_pin_${idx}`, hingePinGeo, matBrass);
            pin.position.set(0, hy, 0);
            const leafFront = makeMesh(`hinge_${hingeTag}_strap_f_${idx}`, hingeLeafGeo, matBrass);
            leafFront.position.set(0, hy, L.panelD * 0.5 + 0.004 * S);
            const leafBack = makeMesh(`hinge_${hingeTag}_strap_b_${idx}`, hingeLeafGeo, matBrass);
            leafBack.position.set(0, hy, -(L.panelD * 0.5 + 0.004 * S));
            pivotNode.add(pin, leafFront, leafBack);
        }
    };

    // 1. Center Hero Panel (anchored on animGroup)
    const centerPanel = buildScreenPanel('center', 0, animGroup, 0);

    // Asymmetric Hero Accent: Hanging Mini Shoji Lantern on top-left corner of center panel
    if (hasTopLattice) {
        const hookX = L.panelW * 0.34;
        const hookY = L.panelH - 0.04 * S;
        const lanternZ = L.panelD * 0.5 + 0.105 * S;
        makeStrutBetween('screen_lantern_bracket', [hookX, hookY, L.panelD * 0.35], [hookX, hookY + 0.012 * S, lanternZ], 0.008 * S, matBrass, { parent: centerPanel, embed: 0.012 * S });
        makeStrutBetween('screen_lantern_cord', [hookX, hookY + 0.010 * S, lanternZ], [hookX, hookY - 0.075 * S, lanternZ], 0.004 * S, matBrass, { parent: centerPanel });

        const lanCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 0.85, 0], [L.rLantern * 0.65, 0.022 * S], [0, 0.022 * S]], 10);
        const lanCoreGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0], [L.rLantern, 0.065 * S],
            [L.rLantern * 0.72, 0.13 * S], [0, 0.13 * S]
        ], 12);
        const lanTop = makeMesh('screen_lantern_top', lanCapGeo, matTrim);
        lanTop.position.set(hookX, hookY - 0.088 * S, lanternZ);
        const lanCore = markNamedPart(makeMesh('screen_lantern_glow', lanCoreGeo, matGlow, false));
        lanCore.position.set(hookX, hookY - 0.212 * S, lanternZ);
        const lanBot = makeMesh('screen_lantern_bot', lanCapGeo, matTrim);
        lanBot.position.set(hookX, hookY - 0.230 * S, lanternZ);
        const lanTassel = makeMesh('screen_lantern_tassel', makeLatheProfile([[0, 0], [0.010 * S, 0.010 * S], [0.014 * S, 0.055 * S], [0, 0.062 * S]], 8), matBrass);
        lanTassel.position.set(hookX, hookY - 0.288 * S, lanternZ);
        centerPanel.add(lanTop, lanCore, lanBot, lanTassel);
        lanCapGeo.dispose();
        lanCoreGeo.dispose();
    }

    // 2. Left Articulated Wing (door_l_pivot at +X edge of center panel)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.panelW * 0.5 + L.hingeGap * 0.5, 0, 0], {
        role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-85, 85] }, defaultOpenRatio: foldAmount
    }));
    buildHingeAssembly('left', doorLPivot);
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_fold_offset', { rot: [0, L.foldAngleRad, 0] });
    const leftPanel = buildScreenPanel('left', 1, doorLOff, L.panelW * 0.5 + L.hingeGap * 0.5);

    // 3. Right Articulated Wing (door_r_pivot at -X edge of center panel)
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-(L.panelW * 0.5 + L.hingeGap * 0.5), 0, 0], {
        role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-85, 85] }, defaultOpenRatio: foldAmount
    }));
    buildHingeAssembly('right', doorRPivot);
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_fold_offset', { rot: [0, L.foldAngleRad, 0] });
    const rightPanel = buildScreenPanel('right', 2, doorROff, -(L.panelW * 0.5 + L.hingeGap * 0.5));

    // 4. Optional 4th Accordion Wing (chained onto outer -X edge of right wing)
    let extPanel = null;
    if (panelCount >= 4) {
        const extPivot = markNamedPart(mountPivotAtLocal('panel_ext_pivot', doorROff, [-(L.panelW + L.hingeGap), 0, 0], {
            role: 'hinge_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-95, 95] }, defaultOpenRatio: foldAmount
        }));
        buildHingeAssembly('ext', extPivot);
        const extOff = makeOffsetGroup(extPivot, 'panel_ext_fold_offset', { rot: [0, -2.0 * L.foldAngleRad, 0] });
        extPanel = buildScreenPanel('ext', 3, extOff, -(L.panelW * 0.5 + L.hingeGap * 0.5));
    }

    // Dispose temporary shared geometries
    stileGeo.dispose(); railGeo.dispose(); crownGeo.dispose();
    footGeo.dispose(); ferruleGeo.dispose();
    wainscotFrontGeo.dispose(); wainscotBackGeo.dispose();
    paperGeo.dispose(); cornerBracketGeo.dispose();
    rearVertBarGeo.dispose(); rearHorzBarGeo.dispose();
    hingePinGeo.dispose(); hingeLeafGeo.dispose();
    if (latticeBarGeo) latticeBarGeo.dispose();
    if (latticeDiaGeo) latticeDiaGeo.dispose();

    // Standard Hardware Sockets
    addSocket('top_stack', animGroup, [0, L.panelH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, midBayCenterY, L.panelD * 0.5 + 0.008 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.legH, 0.24 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    // OBB Analytical Colliders per articulated panel
    addAutoCollider(centerPanel, { name: 'col_screen_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(leftPanel, { name: 'col_screen_left', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(rightPanel, { name: 'col_screen_right', type: 'box', parentNode: doorROff, layer: 'prop' });
    if (extPanel) {
        addAutoCollider(extPanel, { name: 'col_screen_ext', type: 'box', parentNode: extPanel.parent, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}