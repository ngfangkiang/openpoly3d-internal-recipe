// Asset: gothic_stone_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (fence_railing_barrier) | Rig: static_diorama | Grid: 2.000m locked
// Features: pointed gothic arch tracery, sculpted balusters, 3 crown styles, ironwork & night lanterns

export const meta = {
    id: 'gothic_stone_rail',
    name: 'Gothic Stone Rail',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'balustrade_barrier', 'tiling_fence'],
    sceneTags: ['gothic', 'stone', 'rail', 'balustrade', 'fence', 'medieval', 'cathedral', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_slate', options: ['cathedral_slate', 'weathered_limestone', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.26, step: 0.06 },
        archBayCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spired_finial', options: ['spired_finial', 'iron_cresting', 'lantern_crowned'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Slate Balustrade',
            values: { colorway: 'cathedral_slate', accentColor: '', railHeight: 1.08, archBayCount: 3, topTrimStyle: 'spired_finial', nightMode: false }
        },
        compact_min: {
            label: 'Low Two-Bay Parapet',
            values: { colorway: 'cathedral_slate', accentColor: '', railHeight: 0.90, archBayCount: 2, topTrimStyle: 'spired_finial', nightMode: false }
        },
        grand_max: {
            label: 'Tall Lantern Four-Bay Rail',
            values: { colorway: 'weathered_limestone', accentColor: '', railHeight: 1.26, archBayCount: 4, topTrimStyle: 'lantern_crowned', nightMode: false }
        },
        night_or_state: {
            label: 'Crypt Lantern Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', railHeight: 1.08, archBayCount: 3, topTrimStyle: 'lantern_crowned', nightMode: true }
        },
        alt_silhouette: {
            label: 'Limestone Iron Cresting',
            values: { colorway: 'weathered_limestone', accentColor: '#4CC9F0', railHeight: 1.14, archBayCount: 3, topTrimStyle: 'iron_cresting', nightMode: false }
        }
    },
    relatedAssets: ['gothic_stone_pillar', 'gothic_iron_gate', 'gothic_cathedral_arch', 'gothic_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, markNamedPart,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'weathered_limestone', 'obsidian_crypt'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.90, 1.26, 1.08);
    const archBayCount = clampInt(options.archBayCount, 2, 4, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['spired_finial', 'iron_cresting', 'lantern_crowned'], 'spired_finial');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, archBayCount, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_slate: { stone: '#737B88', trim: '#545C68', iron: '#343B45', brass: '#CFA049', glass: '#9ED8F5', glow: '#FF9E2C' },
        weathered_limestone: { stone: '#BDB29C', trim: '#8F846E', iron: '#3A4049', brass: '#D6A854', glass: '#A7DDF7', glow: '#FFAE42' },
        obsidian_crypt: { stone: '#4F5563', trim: '#383D48', iron: '#282E36', brass: '#C49342', glass: '#89C8EA', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        railW: 2.0,
        railH: railHeight,
        plinthH: 0.16,
        plinthD: 0.34,
        moldH: 0.06,
        moldD: 0.28,
        subRailH: 0.065,
        subRailD: 0.22,
        capH: 0.085,
        capD: 0.28,
        pierX: 0.84,
        pierW: 0.25,
        pierD: 0.31,
        pierFootW: 0.30,
        pierFootH: 0.22,
        pierFootD: 0.38,
        pierCapW: 0.30,
        pierCapH: 0.09,
        pierCapD: 0.36,
        innerSpanHalf: 0.715,
        bayCount: archBayCount,
        archDepth: 0.13,
        rBaluster: 0.044,
        rFinialOrb: 0.032,
        rLanternCore: 0.036,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matStone = makeMat('mat_rail_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.railH + 0.36], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_rail_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.83, metalness: 0.04,
        aoYRange: [0, L.railH + 0.36], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_rail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rail_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_rail_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_gothic_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            primaryColor: pal.trim,
            accentColor: pal.brass,
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.12, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rail_stone) matByName.mat_rail_stone.color.set(p.stone);
        if (matByName.mat_rail_trim) matByName.mat_rail_trim.color.set(p.trim);
        if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
        if (matByName.mat_rail_brass) matByName.mat_rail_brass.color.set(p.brass);
        if (matByName.mat_rail_glow) {
            matByName.mat_rail_glow.color.set(gHex);
            setDayEmissive(matByName.mat_rail_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_rail_glow, gHex, 1.65);
        }
    });

    const basePlinth = markNamedPart(makeMesh(
        'rail_base_plinth',
        makeRoundedBox(L.railW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    basePlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseMold = markNamedPart(makeMesh(
        'rail_base_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.moldH, L.moldD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] })),
        matTrim
    ));
    baseMold.position.set(0, L.plinthH + L.moldH * 0.5 - 0.008, 0);
    animGroup.add(baseMold);

    const baseTopY = L.plinthH + L.moldH - 0.008;
    const subRailBotY = L.railH - L.capH - L.subRailH + 0.010;

    const topSubRail = markNamedPart(makeMesh(
        'rail_top_subrail',
        makeRoundedBox(L.railW, L.subRailH, L.subRailD, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    topSubRail.position.set(0, subRailBotY + L.subRailH * 0.5, 0);
    animGroup.add(topSubRail);

    const topCap = markNamedPart(makeMesh(
        'rail_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.capH, L.capD, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] })),
        matStone
    ));
    topCap.position.set(0, L.railH - L.capH * 0.5, 0);
    animGroup.add(topCap);

    const topRidge = makeMesh(
        'rail_top_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.railW - 0.008, 0.036, 0.088, 0.010, { segments: 1, smoothness: 2.3, taper: 0.65 })),
        matTrim
    );
    topRidge.position.set(0, L.railH + 0.010, 0);
    animGroup.add(topRidge);

    const pierShaftH = L.railH + 0.055 - (L.pierFootH - 0.015);
    const pierShaftY = (L.pierFootH - 0.015) + pierShaftH * 0.5;
    const pierCapY = L.railH + 0.045 + L.pierCapH * 0.5;
    const pierTopY = L.railH + 0.045 + L.pierCapH;
    const panelH = Math.max(0.28, (subRailBotY - baseTopY) * 0.74);
    const panelCenterY = baseTopY + (subRailBotY - baseTopY) * 0.5;

    const pierFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierFootW, L.pierFootH, L.pierFootD, 0.014, 2, L.smooth));
    const pierShaftGeo = makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.014, 2, L.smooth);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.pierCapH, L.pierCapD, 0.014, 2, L.smooth));
    const pierPanelGeo = makeRecessedPanel(0.15, panelH, 0.036, 0.026, 0.018, 0.006);
    const clampPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.055, 0.018, 0.004, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const foot = markNamedPart(makeMesh(`pier_foot_${tag}`, pierFootGeo, matTrim));
        foot.position.set(px, L.pierFootH * 0.5, 0);
        animGroup.add(foot);

        const shaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, pierShaftGeo, matStone));
        shaft.position.set(px, pierShaftY, 0);
        animGroup.add(shaft);

        const cap = markNamedPart(makeMesh(`pier_capital_${tag}`, pierCapGeo, matTrim));
        cap.position.set(px, pierCapY, 0);
        animGroup.add(cap);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            const panel = makeMesh(`pier_panel_${zTag}_${tag}`, pierPanelGeo, matTrim);
            panel.position.set(px, panelCenterY, zSgn * (L.pierD * 0.5 + 0.008));
            if (zSgn < 0) panel.rotation.y = Math.PI;
            animGroup.add(panel);

            const clampPlate = makeMesh(`pier_iron_clamp_${zTag}_${tag}`, clampPlateGeo, matIron);
            clampPlate.position.set(px - sgn * 0.11, L.railH - L.capH * 0.5, zSgn * (L.capD * 0.5 + 0.008));
            animGroup.add(clampPlate);

            const rivet = makeMesh(`pier_brass_rivet_${zTag}_${tag}`, rivetGeo, matBrass);
            rivet.position.set(px - sgn * 0.11, L.railH - L.capH * 0.5, zSgn * (L.capD * 0.5 + 0.017));
            animGroup.add(rivet);
        }

        if (topTrimStyle === 'spired_finial') {
            const spireCollar = makeMesh(
                `pier_spire_collar_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.048, 0.20, 0.010, 1, 2.4)),
                matStone
            );
            spireCollar.position.set(px, pierTopY + 0.018, 0);
            animGroup.add(spireCollar);

            const spirePts = [
                [0, 0], [0.088, 0], [0.084, 0.032], [0.064, 0.056],
                [0.072, 0.078], [0.048, 0.18], [0.024, 0.27], [0.008, 0.30], [0, 0.31]
            ];
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spirePts, 8)));
            const spire = markNamedPart(makeMesh(`pier_spire_${tag}`, spireGeo, matStone));
            spire.position.set(px, pierTopY + 0.036, 0);
            animGroup.add(spire);
            spireGeo.dispose();

            const orb = makeMesh(`pier_finial_orb_${tag}`, new THREE.SphereGeometry(L.rFinialOrb, 12, 10), matBrass);
            orb.position.set(px, pierTopY + 0.355, 0);
            animGroup.add(orb);
        } else if (topTrimStyle === 'iron_cresting') {
            const spearPts = [
                [0, 0], [0.055, 0], [0.050, 0.024], [0.022, 0.045],
                [0.032, 0.085], [0.016, 0.115], [0.044, 0.175], [0.018, 0.25], [0, 0.29]
            ];
            const spearGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spearPts, 8)));
            const spear = markNamedPart(makeMesh(`pier_iron_finial_${tag}`, spearGeo, matIron));
            spear.position.set(px, pierTopY - 0.008, 0);
            animGroup.add(spear);
            spearGeo.dispose();

            const collarRing = makeMesh(`pier_finial_ring_${tag}`, new THREE.TorusGeometry(0.036, 0.008, 6, 12), matBrass);
            collarRing.rotation.x = Math.PI * 0.5;
            collarRing.position.set(px, pierTopY + 0.085, 0);
            animGroup.add(collarRing);
        } else if (topTrimStyle === 'lantern_crowned') {
            const lanternBase = makeMesh(
                `lantern_base_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.042, 0.17, 0.008, 1, 2.5)),
                matIron
            );
            lanternBase.position.set(px, pierTopY + 0.015, 0);
            animGroup.add(lanternBase);

            const cageH = 0.20;
            const cageCenterY = pierTopY + 0.032 + cageH * 0.5;
            const postGeo = makeRoundedBox(0.020, cageH, 0.020, 0.004, 1, 2.5);
            for (const cx of [-0.062, 0.062]) {
                for (const cz of [-0.062, 0.062]) {
                    const post = makeMesh(`lantern_post_${tag}_${cx > 0 ? 'a' : 'b'}_${cz > 0 ? 'f' : 'r'}`, postGeo, matIron);
                    post.position.set(px + cx, cageCenterY, cz);
                    animGroup.add(post);
                }
            }
            postGeo.dispose();

            const glassPane = makeMesh(
                `lantern_glass_${tag}`,
                makeRoundedBox(0.115, cageH - 0.024, 0.115, 0.008, 1, 2.4),
                matGlass,
                false
            );
            glassPane.position.set(px, cageCenterY, 0);
            animGroup.add(glassPane);

            const coreGlow = markNamedPart(makeMesh(
                `lantern_core_${tag}`,
                makeFaceted(new THREE.OctahedronGeometry(L.rLanternCore, 0)),
                matGlow,
                false
            ));
            coreGlow.position.set(px, cageCenterY - 0.010, 0);
            animGroup.add(coreGlow);

            const roofPts = [[0, 0], [0.115, 0], [0.105, 0.024], [0.062, 0.072], [0.022, 0.125], [0, 0.145]];
            const roofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(roofPts, 4)));
            const roof = markNamedPart(makeMesh(`lantern_roof_${tag}`, roofGeo, matIron));
            roof.rotation.y = Math.PI * 0.25;
            roof.position.set(px, pierTopY + 0.028 + cageH, 0);
            animGroup.add(roof);
            roofGeo.dispose();

            const roofLoop = makeMesh(`lantern_finial_${tag}`, new THREE.TorusGeometry(0.022, 0.006, 6, 12), matBrass);
            roofLoop.position.set(px, pierTopY + 0.028 + cageH + 0.155, 0);
            animGroup.add(roofLoop);
        }
    }

    pierFootGeo.dispose();
    pierShaftGeo.dispose();
    pierCapGeo.dispose();
    pierPanelGeo.dispose();
    clampPlateGeo.dispose();
    rivetGeo.dispose();

    const clearSpan = L.innerSpanHalf * 2.0;
    const bayW = clearSpan / L.bayCount;
    const openingH = subRailBotY - baseTopY;
    const balusterH = openingH + 0.020;

    const balusterPts = [
        [0, 0], [L.rBaluster * 1.15, 0], [L.rBaluster * 1.10, balusterH * 0.08],
        [L.rBaluster * 0.72, balusterH * 0.18], [L.rBaluster * 1.05, balusterH * 0.36],
        [L.rBaluster * 0.92, balusterH * 0.50], [L.rBaluster * 0.62, balusterH * 0.68],
        [L.rBaluster * 0.85, balusterH * 0.82], [L.rBaluster * 0.68, balusterH * 0.91],
        [L.rBaluster * 1.10, balusterH * 0.96], [L.rBaluster * 1.12, balusterH], [0, balusterH]
    ];
    const balusterGeo = bakeConvexEdgeHighlight(makeLatheProfile(balusterPts, 10));
    const balPlinthGeo = makeRoundedBox(0.115, 0.055, 0.155, 0.008, 1, 2.5);

    for (let i = 1; i < L.bayCount; i++) {
        const bx = -L.innerSpanHalf + i * bayW;
        const bal = markNamedPart(makeMesh(`gothic_baluster_${i}`, balusterGeo, matStone));
        bal.position.set(bx, baseTopY - 0.010, 0);
        animGroup.add(bal);

        const bFoot = makeMesh(`baluster_foot_${i}`, balPlinthGeo, matTrim);
        bFoot.position.set(bx, baseTopY + 0.020, 0);
        animGroup.add(bFoot);

        const bCap = makeMesh(`baluster_cap_${i}`, balPlinthGeo, matTrim);
        bCap.position.set(bx, subRailBotY - 0.020, 0);
        animGroup.add(bCap);
    }
    balusterGeo.dispose();
    balPlinthGeo.dispose();

    const archSpanHalf = bayW * 0.5 + 0.012;
    const archH = Math.min(0.24, openingH * 0.38);
    const archSpringY = -archH * 0.5;
    const archTopY = archH * 0.5;
    const archApexY = archTopY - 0.048;
    const innerHalf = Math.max(0.08, bayW * 0.5 - 0.052);
    const archPts = [
        [-archSpanHalf, archTopY],
        [archSpanHalf, archTopY],
        [archSpanHalf, archSpringY],
        [innerHalf, archSpringY],
        [innerHalf * 0.84, archSpringY + (archApexY - archSpringY) * 0.45],
        [innerHalf * 0.48, archSpringY + (archApexY - archSpringY) * 0.80],
        [0, archApexY],
        [-innerHalf * 0.48, archSpringY + (archApexY - archSpringY) * 0.80],
        [-innerHalf * 0.84, archSpringY + (archApexY - archSpringY) * 0.45],
        [-innerHalf, archSpringY],
        [-archSpanHalf, archSpringY]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archDepth, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.078, L.archDepth + 0.032, 0.008, 1, 2.5));
    const grilleBarH = openingH - 0.03;
    const grilleBarGeo = makeRoundedBox(0.022, grilleBarH, 0.022, 0.004, 1, 2.4);
    const grilleCrossGeo = makeRoundedBox(Math.min(0.16, innerHalf * 1.45), 0.022, 0.026, 0.004, 1, 2.4);
    const diamondGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.085, 0.030, 0.006, 1, 2.5));
    const bossGeo = new THREE.SphereGeometry(0.018, 10, 8);

    for (let i = 0; i < L.bayCount; i++) {
        const cx = -L.innerSpanHalf + (i + 0.5) * bayW;
        const archCenterY = subRailBotY - archH * 0.5 + 0.012;

        const archMesh = markNamedPart(makeMesh(`gothic_arch_bay_${i + 1}`, archGeo, matStone));
        archMesh.position.set(cx, archCenterY, 0);
        animGroup.add(archMesh);

        const keystone = makeMesh(`arch_keystone_${i + 1}`, keystoneGeo, matTrim);
        keystone.position.set(cx, subRailBotY - 0.028, 0);
        animGroup.add(keystone);

        const bar = makeMesh(`grille_vertical_${i + 1}`, grilleBarGeo, matIron);
        bar.position.set(cx, baseTopY + grilleBarH * 0.5 - 0.005, 0);
        animGroup.add(bar);

        const cross = makeMesh(`grille_crossbar_${i + 1}`, grilleCrossGeo, matIron);
        cross.position.set(cx, baseTopY + openingH * 0.44, 0);
        animGroup.add(cross);

        const diamond = makeMesh(`grille_diamond_${i + 1}`, diamondGeo, matIron);
        diamond.position.set(cx, baseTopY + openingH * 0.44, 0);
        diamond.rotation.z = Math.PI * 0.25;
        animGroup.add(diamond);

        for (const zSgn of [-1, 1]) {
            const boss = makeMesh(`grille_boss_${i + 1}_${zSgn > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
            boss.position.set(cx, baseTopY + openingH * 0.44, zSgn * 0.016);
            animGroup.add(boss);
        }
    }

    archGeo.dispose();
    keystoneGeo.dispose();
    grilleBarGeo.dispose();
    grilleCrossGeo.dispose();
    diamondGeo.dispose();
    bossGeo.dispose();

    if (topTrimStyle === 'iron_cresting') {
        const crestSpan = L.innerSpanHalf * 2.0 + 0.04;
        const crestRail = markNamedPart(makeMesh(
            'iron_cresting_rail',
            makeRoundedBox(crestSpan, 0.024, 0.024, 0.005, 1, 2.5),
            matIron
        ));
        crestRail.position.set(0, L.railH + 0.085, 0);
        animGroup.add(crestRail);

        const pikeCount = L.bayCount * 2 + 1;
        const pikeStep = (crestSpan - 0.14) / (pikeCount - 1);
        const pikePts = [[0, 0], [0.012, 0], [0.010, 0.11], [0.028, 0.145], [0.012, 0.195], [0, 0.22]];
        const pikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pikePts, 6)));
        for (let i = 0; i < pikeCount; i++) {
            const px = -(crestSpan - 0.14) * 0.5 + i * pikeStep;
            const pike = makeMesh(`iron_cresting_pike_${i + 1}`, pikeGeo, matIron);
            pike.position.set(px, L.railH + 0.015, 0);
            animGroup.add(pike);
        }
        pikeGeo.dispose();
    }

    const ashlarSpecs = [
        [-0.46, 0.082, L.plinthD * 0.5 + 0.005],
        [0.44, 0.078, L.plinthD * 0.5 + 0.005],
        [-0.42, 0.080, -(L.plinthD * 0.5 + 0.005)],
        [0.48, 0.084, -(L.plinthD * 0.5 + 0.005)]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.095, 0.020, 0.007, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const blk = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matTrim);
        blk.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        blk.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(blk);
    }
    ashlarGeo.dispose();

    mountSurfaceDecal('plinth_crest_front', basePlinth, decalCrestMat, [0.13, 0.13], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('plinth_crest_back', basePlinth, decalCrestMat, [0.13, 0.13], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_gothic_rail_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}