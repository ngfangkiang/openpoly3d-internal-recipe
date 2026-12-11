// Asset: folding_screen_panel | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted multi-panel articulated room divider with Kumiko transom lattice, double-knuckle brass hinges, and optional lantern crest.
// Rig: hinge_mechanism (zeroed *_pivot hierarchy with zig-zag preview offsets via makeOffsetGroup).

export const meta = {
    id: 'folding_screen_panel',
    name: 'Artisan Folding Screen Panel',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['room_divider', 'hinged_panels', 'privacy_screen'],
    sceneTags: ['folding_screen', 'room_divider', 'shoji', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_washi', options: ['hinoki_washi', 'walnut_linen', 'lacquer_gold'] },
        panelHeight: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.15 },
        panelCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasLanternCrest: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hinoki Washi Tri-Fold',
            values: { colorway: 'hinoki_washi', panelHeight: 1.75, panelCount: 3, hasLanternCrest: true, foldAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Walnut Screen',
            values: { colorway: 'walnut_linen', panelHeight: 1.45, panelCount: 3, hasLanternCrest: false, foldAmount: 0.65, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Lacquer 4-Panel',
            values: { colorway: 'lacquer_gold', panelHeight: 2.05, panelCount: 4, hasLanternCrest: true, foldAmount: 0.35, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Lantern-Lit Evening Screen',
            values: { colorway: 'hinoki_washi', panelHeight: 1.75, panelCount: 4, hasLanternCrest: true, foldAmount: 0.50, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Clean 4-Panel Divider',
            values: { colorway: 'walnut_linen', panelHeight: 1.90, panelCount: 4, hasLanternCrest: false, foldAmount: 0.20, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['low_tea_table', 'tatami_floor_cushion', 'wooden_bookcase_cabinet', 'paper_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_washi', 'walnut_linen', 'lacquer_gold'], 'hinoki_washi');
    const panelHeight = clamp(options.panelHeight, 1.45, 2.05, 1.75);
    const panelCount = clampInt(options.panelCount, 3, 4, 3);
    const hasLanternCrest = options.hasLanternCrest !== undefined ? Boolean(options.hasLanternCrest) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, panelHeight, panelCount, hasLanternCrest, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_washi: {
            wood: '#B88450', woodDark: '#7D532B', screen: '#F6EFE0',
            brass: '#D4A24C', tassel: '#C93B4B', glow: '#FFAD42',
            ink: '#353C42', accentArt: '#C94B3B', foliage: '#4E7A52'
        },
        walnut_linen: {
            wood: '#6E4726', woodDark: '#472D18', screen: '#E8DFCE',
            brass: '#C59B52', tassel: '#3B6E5C', glow: '#FFC266',
            ink: '#2C3138', accentArt: '#B57B44', foliage: '#3B6E5C'
        },
        lacquer_gold: {
            wood: '#2B2527', woodDark: '#1A1618', screen: '#F2E5C4',
            brass: '#E2B44E', tassel: '#B8293A', glow: '#FF9E2C',
            ink: '#262326', accentArt: '#C93B4B', foliage: '#2F6F4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_washi;

    const L = strictLayout({
        S,
        panelW: 0.54 * S,
        panelH: panelHeight * S,
        panelD: 0.038 * S,
        stileW: 0.044 * S,
        railH: 0.046 * S,
        footH: 0.056 * S,
        hingeGap: 0.014 * S,
        rHinge: 0.0085 * S,
        waistY: panelHeight * 0.30 * S,
        transomY: panelHeight * 0.78 * S,
        foldRad: foldAmount * (Math.PI * 0.42),
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_screen_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_screen_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matScreen = makeMat('mat_screen_washi', 'cloth_accent', {
        color: pal.screen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold',
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow, nightEmissiveIntensity: nightMode ? 0.14 : 0.0
    });
    const matBrass = makeMat('mat_screen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTassel = makeMat('mat_screen_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.18, metalness: 0.02,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const makeBotanicalDecal = (variantIdx) => makeCanvasDecal(
        `decal_screen_art_${variantIdx}`,
        (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = 'rgba(214, 186, 130, 0.16)';
            ctx.fillRect(0, h * 0.68, w, h * 0.12);
            ctx.fillRect(0, h * 0.24, w, h * 0.08);

            if (variantIdx === 1) {
                ctx.fillStyle = pal.accentArt;
                ctx.beginPath();
                ctx.arc(w * 0.56, h * 0.28, w * 0.14, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = 'rgba(60, 70, 74, 0.22)';
            ctx.beginPath();
            ctx.moveTo(0, h);
            ctx.quadraticCurveTo(w * 0.35, h * (0.64 - variantIdx * 0.04), w * 0.72, h * 0.78);
            ctx.quadraticCurveTo(w * 0.88, h * 0.72, w, h * 0.82);
            ctx.lineTo(w, h);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = pal.ink;
            ctx.lineWidth = 10;
            ctx.lineCap = 'round';
            ctx.beginPath();
            if (variantIdx === 0) {
                ctx.moveTo(w * 0.08, h * 0.74);
                ctx.bezierCurveTo(w * 0.36, h * 0.62, w * 0.62, h * 0.44, w * 0.94, h * 0.34);
            } else if (variantIdx === 1) {
                ctx.moveTo(w * 0.04, h * 0.38);
                ctx.bezierCurveTo(w * 0.34, h * 0.44, w * 0.66, h * 0.54, w * 0.96, h * 0.48);
            } else {
                ctx.moveTo(w * 0.06, h * 0.52);
                ctx.bezierCurveTo(w * 0.38, h * 0.42, w * 0.68, h * 0.60, w * 0.92, h * 0.72);
            }
            ctx.stroke();

            ctx.fillStyle = pal.foliage;
            const clusters = [
                [0.24, 0.56, 0.09], [0.46, 0.46, 0.11], [0.68, 0.42, 0.10],
                [0.80, 0.50, 0.08], [0.34, 0.36, 0.07]
            ];
            for (const [cx, cy, cr] of clusters) {
                const shiftY = variantIdx === 1 ? -0.05 : variantIdx === 2 ? 0.06 : 0.0;
                ctx.beginPath();
                ctx.ellipse(w * cx, h * (cy + shiftY), w * cr * 1.15, h * cr * 0.52, -0.25, 0, Math.PI * 2);
                ctx.fill();
            }

            if (variantIdx === 2) {
                ctx.fillStyle = pal.accentArt;
                ctx.fillRect(w * 0.74, h * 0.80, w * 0.11, h * 0.08);
                ctx.strokeStyle = '#FFF6E5';
                ctx.lineWidth = 3;
                ctx.strokeRect(w * 0.755, h * 0.812, w * 0.08, h * 0.056);
            }
        },
        { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: true }
    );

    const artDecals = [makeBotanicalDecal(0), makeBotanicalDecal(1), makeBotanicalDecal(2)];

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_washi;
        if (matByName.mat_screen_wood) matByName.mat_screen_wood.color.set(p.wood);
        if (matByName.mat_screen_wood_dark) matByName.mat_screen_wood_dark.color.set(p.woodDark);
        if (matByName.mat_screen_washi) {
            matByName.mat_screen_washi.color.set(p.screen);
            setDayEmissive(matByName.mat_screen_washi, p.glow, 0.0);
            setNightEmissive(matByName.mat_screen_washi, p.glow, 0.14);
        }
        if (matByName.mat_screen_brass) matByName.mat_screen_brass.color.set(p.brass);
        if (matByName.mat_screen_tassel) matByName.mat_screen_tassel.color.set(p.tassel);
        if (matByName.mat_lantern_glow) {
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.55);
        }
    });

    const innerW = L.panelW - L.stileW * 2;
    const frameBotY = L.footH;
    const frameH = L.panelH - L.footH;
    const kickH = L.waistY - (frameBotY + L.railH);
    const kickCenterY = frameBotY + L.railH + kickH * 0.5;
    const artBayH = L.transomY - (L.waistY + L.railH);
    const artBayCenterY = L.waistY + L.railH + artBayH * 0.5;
    const transomH = (L.panelH - L.railH) - (L.transomY + L.railH * 0.72);
    const transomCenterY = L.transomY + L.railH * 0.72 + transomH * 0.5;

    const footGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.016 * S], [0.019 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0215 * S, 0], [0.025 * S, 0.018 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.044 * S], [L.rHinge * 0.55, -0.044 * S], [L.rHinge * 1.12, -0.036 * S],
        [L.rHinge, -0.028 * S], [L.rHinge, 0.028 * S],
        [L.rHinge * 1.12, 0.036 * S], [L.rHinge * 0.55, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const crestGeo = makeBeveledExtrude([
        [-innerW * 0.44, 0], [-innerW * 0.36, 0.032 * S], [-innerW * 0.16, 0.042 * S],
        [0, 0.068 * S], [innerW * 0.16, 0.042 * S], [innerW * 0.36, 0.032 * S], [innerW * 0.44, 0]
    ], 0.022 * S, 0.005 * S, { cornerRadius: 0.008 * S, cornerSegments: 2 });

    const buildPanelAssembly = (tag, hostParent, centerX, decalVariant) => {
        const pGroup = makeGroup(`panel_group_${tag}`);
        pGroup.position.set(centerX, 0, 0);
        hostParent.add(pGroup);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const stileX = sx * (L.panelW * 0.5 - L.stileW * 0.5);
            const stile = markNamedPart(makeMesh(
                `panel_${tag}_stile_${side}`,
                makeRoundedBox(L.stileW, frameH, L.panelD, 0.007 * S, 2, L.smoothness),
                matWood
            ));
            stile.position.set(stileX, frameBotY + frameH * 0.5, 0);
            pGroup.add(stile);

            const foot = makeMesh(`panel_${tag}_foot_${side}`, footGeo, matWoodDark);
            foot.position.set(stileX, 0, 0);
            const ferrule = makeMesh(`panel_${tag}_ferrule_${side}`, ferruleGeo, matBrass);
            ferrule.position.set(stileX, 0, 0);
            pGroup.add(foot, ferrule);

            for (const sy of [frameBotY + 0.022 * S, L.panelH - 0.022 * S]) {
                const capTag = sy < L.waistY ? 'bot' : 'top';
                const cornerCap = makeMesh(
                    `panel_${tag}_brass_${side}_${capTag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.008 * S, 0.036 * S, L.panelD + 0.008 * S, 0.005 * S, 1, 2.5)),
                    matBrass
                );
                cornerCap.position.set(stileX, sy, 0);
                pGroup.add(cornerCap);
            }
        }

        const railSpecs = [
            ['bot', frameBotY + L.railH * 0.5, L.railH, L.panelD - 0.004 * S],
            ['waist', L.waistY + L.railH * 0.5, L.railH, L.panelD - 0.004 * S],
            ['transom', L.transomY + L.railH * 0.36, L.railH * 0.72, L.panelD - 0.006 * S],
            ['top', L.panelH - L.railH * 0.5, L.railH, L.panelD - 0.004 * S]
        ];
        for (const [rName, ry, rh, rd] of railSpecs) {
            const rail = makeMesh(
                `panel_${tag}_rail_${rName}`,
                makeRoundedBox(innerW + 0.016 * S, rh, rd, 0.005 * S, 1, 2.4),
                matWood
            );
            rail.position.set(0, ry, 0);
            pGroup.add(rail);
        }

        const kickFront = markNamedPart(makeMesh(
            `panel_${tag}_kick_front`,
            makeRecessedPanel(innerW + 0.010 * S, kickH + 0.010 * S, L.panelD * 0.44, 0.024 * S, 0.008 * S, 0.004 * S),
            matWoodDark
        ));
        kickFront.position.set(0, kickCenterY, L.panelD * 0.20);
        const kickBack = makeMesh(
            `panel_${tag}_kick_back`,
            makeRecessedPanel(innerW + 0.010 * S, kickH + 0.010 * S, L.panelD * 0.44, 0.024 * S, 0.008 * S, 0.004 * S),
            matWoodDark
        );
        kickBack.rotation.y = Math.PI;
        kickBack.position.set(0, kickCenterY, -L.panelD * 0.20);
        pGroup.add(kickFront, kickBack);

        const fullScreenH = (L.panelH - L.railH) - (L.waistY + L.railH) + 0.012 * S;
        const fullScreenY = (L.waistY + L.railH + (L.panelH - L.railH)) * 0.5;
        const screenCore = markNamedPart(makeMesh(
            `panel_${tag}_washi_core`,
            makeRoundedBox(innerW + 0.012 * S, fullScreenH, 0.010 * S, 0.003 * S, 1, 2.6),
            matScreen
        ));
        screenCore.position.set(0, fullScreenY, 0);
        pGroup.add(screenCore);

        const artTarget = makeMesh(
            `panel_${tag}_art_plate`,
            makeRoundedBox(innerW - 0.018 * S, artBayH - 0.018 * S, 0.014 * S, 0.002 * S, 1, 2.6),
            matScreen
        );
        artTarget.position.set(0, artBayCenterY, 0);
        pGroup.add(artTarget);

        mountSurfaceDecal(
            `panel_${tag}_art_decal`,
            artTarget,
            artDecals[decalVariant % artDecals.length],
            [innerW - 0.028 * S, artBayH - 0.028 * S],
            { face: '+z', surfaceOffset: 0.0045, parent: pGroup }
        );

        for (const zSign of [-1, 1]) {
            const zFace = zSign * 0.010 * S;
            const zTag = zSign > 0 ? 'f' : 'b';
            for (const xFrac of [-0.26, 0, 0.26]) {
                const vBar = makeMesh(
                    `panel_${tag}_kumiko_v_${zTag}_${Math.round((xFrac + 1) * 10)}`,
                    makeRoundedBox(0.012 * S, transomH + 0.010 * S, 0.007 * S, 0.002 * S, 1, 2.5),
                    matWood
                );
                vBar.position.set(innerW * xFrac, transomCenterY, zFace);
                pGroup.add(vBar);
            }
            const hBar = makeMesh(
                `panel_${tag}_kumiko_h_${zTag}`,
                makeRoundedBox(innerW + 0.010 * S, 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.5),
                matWood
            );
            hBar.position.set(0, transomCenterY, zFace + zSign * 0.002 * S);
            pGroup.add(hBar);
        }

        const rearMidMullion = makeMesh(
            `panel_${tag}_rear_mullion`,
            makeRoundedBox(0.014 * S, artBayH + 0.010 * S, 0.009 * S, 0.002 * S, 1, 2.5),
            matWood
        );
        rearMidMullion.position.set(0, artBayCenterY, -0.011 * S);
        const rearCrossBar = makeMesh(
            `panel_${tag}_rear_crossbar`,
            makeRoundedBox(innerW + 0.010 * S, 0.014 * S, 0.009 * S, 0.002 * S, 1, 2.5),
            matWood
        );
        rearCrossBar.position.set(0, artBayCenterY, -0.013 * S);
        pGroup.add(rearMidMullion, rearCrossBar);

        if (hasLanternCrest) {
            const crest = makeMesh(`panel_${tag}_top_crest`, crestGeo, matWoodDark);
            crest.position.set(0, L.panelH - 0.006 * S, 0);
            pGroup.add(crest);
            const crestBoss = makeMesh(
                `panel_${tag}_crest_boss`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5)),
                matBrass
            );
            crestBoss.position.set(0, L.panelH + 0.022 * S, 0);
            pGroup.add(crestBoss);
        }

        return pGroup;
    };

    const addHingeSeamHardware = (seamTag, pivotNode) => {
        const hingeHeights = [L.footH + 0.22 * S, L.panelH * 0.54, L.panelH - 0.20 * S];
        for (const [idx, hy] of hingeHeights.entries()) {
            const barrel = makeMesh(`hinge_${seamTag}_barrel_${idx}`, hingeBarrelGeo, matBrass);
            barrel.position.set(0, hy, 0);
            const strap = makeMesh(
                `hinge_${seamTag}_strap_${idx}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, L.panelD + 0.006 * S, 0.003 * S, 1, 2.5)),
                matBrass
            );
            strap.position.set(0, hy, 0);
            pivotNode.add(barrel, strap);
        }
    };

    const centerPanel = buildPanelAssembly('center', animGroup, 0, 1);

    const doorLPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot', animGroup, [L.panelW * 0.5 + L.hingeGap * 0.5, 0, 0],
        { role: 'screen_wing_l', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-135, 135] }, defaultOpenRatio: foldAmount }
    ));
    addHingeSeamHardware('l', doorLPivot);
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_fold_offset', { rot: [0, -L.foldRad, 0] });
    buildPanelAssembly('wing_l', doorLOff, L.panelW * 0.5 + L.hingeGap * 0.5, 0);

    const doorRPivot = markNamedPart(mountPivotAtLocal(
        'door_r_pivot', animGroup, [-(L.panelW * 0.5 + L.hingeGap * 0.5), 0, 0],
        { role: 'screen_wing_r', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-135, 135] }, defaultOpenRatio: foldAmount }
    ));
    addHingeSeamHardware('r', doorRPivot);
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_fold_offset', { rot: [0, L.foldRad, 0] });
    buildPanelAssembly('wing_r', doorROff, -(L.panelW * 0.5 + L.hingeGap * 0.5), 2);

    let outerWingOff = null;
    if (panelCount >= 4) {
        const wingROuterPivot = markNamedPart(mountPivotAtLocal(
            'wing_r_outer_pivot', doorROff, [-(L.panelW + L.hingeGap), 0, 0],
            { role: 'screen_wing_outer', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-135, 135] }, defaultOpenRatio: foldAmount }
        ));
        addHingeSeamHardware('r_outer', wingROuterPivot);
        outerWingOff = makeOffsetGroup(wingROuterPivot, 'wing_r_outer_offset', { rot: [0, -L.foldRad * 1.4, 0] });
        buildPanelAssembly('wing_r_outer', outerWingOff, -(L.panelW * 0.5 + L.hingeGap * 0.5), 1);
    }

    if (hasLanternCrest) {
        const hookX = L.panelW + L.hingeGap * 0.5;
        const hookBaseY = L.panelH - 0.14 * S;
        const hookTipX = hookX + 0.085 * S;
        const hookTipY = hookBaseY + 0.055 * S;
        makeStrutBetween('lantern_hook_arm', [hookX - 0.015 * S, hookBaseY, 0], [hookTipX, hookTipY, 0.02 * S], 0.006 * S, matBrass, { parent: doorLOff });
        makeStrutBetween('lantern_hook_drop', [hookTipX, hookTipY, 0.02 * S], [hookTipX, hookTipY - 0.045 * S, 0.02 * S], 0.004 * S, matBrass, { parent: doorLOff });

        const lanternGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.004 * S], [0.052 * S, 0.036 * S],
            [0.058 * S, 0.075 * S], [0.052 * S, 0.114 * S],
            [0.026 * S, 0.146 * S], [0, 0.150 * S]
        ], 12);
        const capGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.034 * S, 0.014 * S], [0, 0.018 * S]
        ], 10);
        const tasselGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.006 * S], [0.009 * S, 0.055 * S], [0.012 * S, 0.068 * S], [0, 0.072 * S]
        ], 8);

        const lanternY = hookTipY - 0.045 * S - 0.150 * S;
        const lanternBody = markNamedPart(makeMesh('accent_hanging_lantern', lanternGeo, matGlow, false));
        lanternBody.position.set(hookTipX, lanternY, 0.02 * S);
        const capTop = makeMesh('lantern_cap_top', capGeo, matBrass);
        capTop.position.set(hookTipX, lanternY + 0.140 * S, 0.02 * S);
        const capBot = makeMesh('lantern_cap_bot', capGeo, matBrass);
        capBot.position.set(hookTipX, lanternY - 0.006 * S, 0.02 * S);
        const tassel = makeMesh('lantern_tassel', tasselGeo, matTassel);
        tassel.position.set(hookTipX, lanternY - 0.074 * S, 0.02 * S);
        doorLOff.add(lanternBody, capTop, capBot, tassel);

        lanternGeo.dispose();
        capGeo.dispose();
        tasselGeo.dispose();
    }

    footGeo.dispose();
    ferruleGeo.dispose();
    hingeBarrelGeo.dispose();
    crestGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.panelH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.waistY + L.railH, L.panelD * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(centerPanel, { name: 'col_screen_center', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorLOff, { name: 'col_screen_wing_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(doorROff, { name: 'col_screen_wing_r', type: 'box', parentNode: doorROff, layer: 'prop' });
    if (outerWingOff) {
        addAutoCollider(outerWingOff, { name: 'col_screen_wing_r_outer', type: 'box', parentNode: outerWingOff, layer: 'prop' });
    }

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