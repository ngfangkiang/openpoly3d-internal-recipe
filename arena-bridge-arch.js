// Asset: arena_bridge_arch | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m stylized arena bridge span with triumphal masonry arch, recessed drainage,
// iron balustrades, corner bronze braziers, and dual-sided heraldic keystone medallions.

export const meta = {
    id: 'arena_bridge_arch',
    name: 'Arena Bridge Arch',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_arch_span', 'tiling_surface'],
    sceneTags: ['arena', 'bridge', 'arch', 'colosseum', 'stone', 'modular', 'fortress'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'colosseum_stone', options: ['colosseum_stone', 'obsidian_forge', 'gilded_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.6, step: 0.2 },
        pillarRibCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBraziersAndBanners: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Colosseum Arena Arch', values: { colorway: 'colosseum_stone', accentColor: '', archHeight: 3.6, pillarRibCount: 3, hasBraziersAndBanners: true, nightMode: false } },
        compact_min: { label: 'Low Bare Span', values: { colorway: 'colosseum_stone', accentColor: '', archHeight: 2.8, pillarRibCount: 2, hasBraziersAndBanners: false, nightMode: false } },
        grand_max: { label: 'Grand Gilded Triumph', values: { colorway: 'gilded_marble', accentColor: '', archHeight: 4.6, pillarRibCount: 4, hasBraziersAndBanners: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Torch Night', values: { colorway: 'obsidian_forge', accentColor: '#FF9E2C', archHeight: 3.8, pillarRibCount: 3, hasBraziersAndBanners: true, nightMode: true } },
        alt_silhouette: { label: 'Open Marble Viaduct', values: { colorway: 'gilded_marble', accentColor: '#00E5FF', archHeight: 4.2, pillarRibCount: 4, hasBraziersAndBanners: false, nightMode: false } }
    },
    relatedAssets: ['arena_gate_portcullis', 'arena_spectator_wall', 'arena_combat_pillar', 'arena_torch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['colosseum_stone', 'obsidian_forge', 'gilded_marble'], 'colosseum_stone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.8, 4.6, 3.6);
    const pillarRibCount = clampInt(options.pillarRibCount, 2, 4, 3);
    const hasBraziersAndBanners = options.hasBraziersAndBanners !== undefined ? Boolean(options.hasBraziersAndBanners) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, pillarRibCount, hasBraziersAndBanners, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        colosseum_stone: {
            deck: '#686E78', masonry: '#9C9486', trim: '#736B60',
            iron: '#3A414A', brass: '#D4A24C', banner: '#C93B4B', glow: '#FF9E2C'
        },
        obsidian_forge: {
            deck: '#2E333B', masonry: '#49505C', trim: '#343A44',
            iron: '#262B33', brass: '#C48A3B', banner: '#7C2D3B', glow: '#FF6A2B'
        },
        gilded_marble: {
            deck: '#828891', masonry: '#D9D2C5', trim: '#B3A794',
            iron: '#454D59', brass: '#E2B44F', banner: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.colosseum_stone;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness || 2.45, 2.2, 2.65, 2.45);

    const L = strictLayout({
        snap: 6.0,
        roadW: 4.16,
        curbW: 0.92,
        totalW: 6.0,
        deckH: 0.42,
        curbH: 0.24,
        parapetH: 0.68,
        pierW: 0.86,
        pierD: 0.96,
        springY: 1.48,
        archHeight,
        archThickness: 0.44,
        archDepth: 0.78,
        archInnerSpanX: 2.08,
        archOuterSpanX: 2.66,
        pillarRibCount,
        hasBraziersAndBanners
    });

    const matDeck = makeMat('mat_bridge_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMasonry = makeMat('mat_bridge_masonry', 'primary_surface', {
        color: pal.masonry, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBanner = makeMat('mat_bridge_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_bridge_emblem', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim,
            primaryColor: pal.brass,
            accentColor: pal.banner,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 512, roughness: 0.42, metalness: 0.22,
        clipCircle: true, transparent: true, polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.colosseum_stone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_masonry) matByName.mat_bridge_masonry.color.set(p.masonry);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_banner) matByName.mat_bridge_banner.color.set(p.banner);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.50);
        }
    });

    // 1. Primary Bridge Deck & Sub-Base (strict 6.000m Z lock with flush mating seams)
    const deckBase = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.roadW + 0.08, L.deckH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matDeck
    ));
    deckBase.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckBase);

    const subPlinth = makeMesh(
        'bridge_sub_plinth',
        makeRoundedBox(L.totalW - 0.16, 0.14, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matTrim
    );
    subPlinth.position.set(0, 0.07, 0);
    animGroup.add(subPlinth);

    // Raised solid stone pavers & bronze expansion joints (>= 0.014m, no polygonOffset)
    const centerRunnerGeo = makeRoundedBox(0.84, 0.018, L.snap - 0.06, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const centerRunner = markNamedPart(makeMesh('bridge_center_runner', centerRunnerGeo, matMasonry));
    centerRunner.position.set(0, L.deckH + 0.009, 0);
    animGroup.add(centerRunner);
    centerRunnerGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.18, 0.016, 0.11, 0.004, 1, 2.6));
    for (const [idx, ez] of [-2.82, 2.82].entries()) {
        const expJoint = markNamedPart(makeMesh(`bridge_expansion_joint_${idx + 1}`, expJointGeo, matBrass));
        expJoint.position.set(0, L.deckH + 0.008, ez);
        animGroup.add(expJoint);
    }
    expJointGeo.dispose();

    const paverGeo = makeRoundedBox(0.56, 0.016, 0.56, 0.008, 1, 2.5);
    const paveStepZ = L.snap / (L.pillarRibCount + 1);
    for (let i = 0; i < L.pillarRibCount; i++) {
        const pz = -L.snap * 0.5 + (i + 1) * paveStepZ;
        const paver = makeMesh(`bridge_center_medallion_stone_${i + 1}`, paverGeo, matBrass);
        paver.position.set(0, L.deckH + 0.018, pz);
        animGroup.add(paver);
    }
    paverGeo.dispose();

    // 2. Side Parapet Curbs, Recessed Scupper Drains, Stanchions & Guardrails
    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.50, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const curbTotalH = L.deckH + L.curbH;
    const capH = 0.09;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.parapetH, 0.24, 0.018, 1, smoothVal));
    const stanchionCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.07, 0.30, 0.014, 1, smoothVal));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.09, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.06, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const runeGemGeo = makeRoundedBox(0.06, 0.10, 0.14, 0.010, 1, 2.5);

    const stanchionZs = [];
    for (let i = 0; i < L.pillarRibCount; i++) {
        const u = L.pillarRibCount === 1 ? 0 : (i / (L.pillarRibCount - 1)) * 2 - 1;
        const zVal = u * 2.52;
        if (Math.abs(zVal) > 0.62) stanchionZs.push(zVal);
    }
    if (stanchionZs.length < 2) {
        stanchionZs.length = 0;
        stanchionZs.push(-2.52, 2.52);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);

        const curbBody = markNamedPart(makeMesh(
            `bridge_curb_wall_${tag}`,
            makeRoundedBox(L.curbW, curbTotalH, L.snap, 0.020, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matMasonry
        ));
        curbBody.position.set(curbX, curbTotalH * 0.5, 0);
        animGroup.add(curbBody);

        const curbCap = makeMesh(
            `bridge_curb_coping_${tag}`,
            makeRoundedBox(L.curbW + 0.04, capH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matTrim
        );
        curbCap.position.set(curbX, curbTotalH + capH * 0.5 - 0.01, 0);
        animGroup.add(curbCap);

        const curbTopY = curbTotalH + capH - 0.01;

        for (const [dIdx, dz] of [-1.65, 1.65].entries()) {
            const drain = markNamedPart(makeMesh(`bridge_scupper_drain_${tag}_${dIdx + 1}`, drainGeo, matIron));
            drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckH - 0.018, dz);
            animGroup.add(drain);
        }

        const railX = sgn * (L.roadW * 0.5 + 0.30);
        const topRail = markNamedPart(makeMesh(`bridge_guardrail_top_${tag}`, topRailGeo, matIron));
        topRail.position.set(railX, curbTopY + L.parapetH - 0.06, 0);
        animGroup.add(topRail);

        const midRail = makeMesh(`bridge_guardrail_mid_${tag}`, midRailGeo, matIron);
        midRail.position.set(railX, curbTopY + L.parapetH * 0.46, 0);
        animGroup.add(midRail);

        for (const [sIdx, sz] of stanchionZs.entries()) {
            const st = makeMesh(`bridge_stanchion_${tag}_${sIdx + 1}`, stanchionGeo, matMasonry);
            st.position.set(railX, curbTopY + L.parapetH * 0.5 - 0.02, sz);
            animGroup.add(st);

            const stCap = makeMesh(`bridge_stanchion_cap_${tag}_${sIdx + 1}`, stanchionCapGeo, matBrass);
            stCap.position.set(railX, curbTopY + L.parapetH + 0.015, sz);
            animGroup.add(stCap);

            const rune = makeMesh(`bridge_curb_rune_${tag}_${sIdx + 1}`, runeGemGeo, matGlow, false);
            rune.position.set(sgn * (L.roadW * 0.5 + 0.02), L.deckH + L.curbH * 0.55, sz);
            animGroup.add(rune);
        }

        // Diagonal bronze bracing struts between stanchions and central pier
        for (const dirZ of [-1, 1]) {
            makeStrutBetween(
                `bridge_brace_strut_${tag}_${dirZ > 0 ? 'f' : 'b'}`,
                [railX, curbTopY + 0.08, dirZ * 0.52],
                [railX, curbTopY + L.parapetH - 0.08, dirZ * 1.42],
                0.032, matBrass, { embed: 0.025, radialSeg: 6, parent: animGroup }
            );
        }

        // 3. Monumental Arch Piers at z = 0 (stepped plinth + shaft + recessed inner niche + capital)
        const pierX = sgn * 2.48;
        const pierBase = markNamedPart(makeMesh(
            `arch_pier_base_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.14, 0.42, L.pierD + 0.16, 0.024, 1, smoothVal)),
            matTrim
        ));
        pierBase.position.set(pierX, curbTopY + 0.19, 0);
        animGroup.add(pierBase);

        const shaftH = L.springY - (curbTopY + 0.34);
        const pierShaft = markNamedPart(makeMesh(
            `arch_pier_shaft_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, shaftH, L.pierD, 0.024, 1, smoothVal)),
            matMasonry
        ));
        pierShaft.position.set(pierX, curbTopY + 0.34 + shaftH * 0.5, 0);
        animGroup.add(pierShaft);

        const nicheFace = sgn > 0 ? '-x' : '+x';
        const nicheGeo = makeRecessedPanel(0.14, shaftH * 0.62, 0.54, 0.07, 0.09, 0.012, { upAxis: nicheFace });
        const pierNiche = makeMesh(`arch_pier_niche_${tag}`, nicheGeo, matTrim);
        pierNiche.position.set(pierX - sgn * (L.pierW * 0.5 - 0.05), curbTopY + 0.34 + shaftH * 0.5, 0);
        animGroup.add(pierNiche);
        nicheGeo.dispose();

        const pierCapital = markNamedPart(makeMesh(
            `arch_pier_capital_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.18, 0.18, L.pierD + 0.18, 0.022, 1, smoothVal)),
            matTrim
        ));
        pierCapital.position.set(pierX, L.springY - 0.04, 0);
        animGroup.add(pierCapital);

        const capitalBand = makeMesh(
            `arch_pier_brass_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.22, 0.055, L.pierD + 0.22, 0.010, 1, 2.5)),
            matBrass
        );
        capitalBand.position.set(pierX, L.springY + 0.04, 0);
        animGroup.add(capitalBand);
    }
    drainGeo.dispose(); stanchionGeo.dispose(); stanchionCapGeo.dispose();
    topRailGeo.dispose(); midRailGeo.dispose(); runeGemGeo.dispose();

    // 4. Overhead Triumphal Arch Ring, Spandrel Rib & Dual-Sided Keystone Crest
    const archOuterRise = L.archHeight - L.springY;
    const archInnerRise = Math.max(0.75, archOuterRise - L.archThickness);
    const archPts = [];
    const arcSegs = 16;
    for (let i = 0; i <= arcSegs; i++) {
        const ang = (i / arcSegs) * Math.PI;
        archPts.push([Math.cos(ang) * L.archOuterSpanX, Math.sin(ang) * archOuterRise]);
    }
    for (let i = arcSegs; i >= 0; i--) {
        const ang = (i / arcSegs) * Math.PI;
        archPts.push([Math.cos(ang) * L.archInnerSpanX, Math.sin(ang) * archInnerRise]);
    }

    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archDepth, 0.032, {
        axis: 'z', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    }));
    const archSpan = markNamedPart(makeMesh('bridge_arch_span', archGeo, matMasonry));
    archSpan.position.set(0, L.springY - 0.03, 0);
    animGroup.add(archSpan);
    archGeo.dispose();

    // Inner bronze soffit trim ring inset cleanly inside the arch depth
    const trimPts = [];
    for (let i = 0; i <= arcSegs; i++) {
        const ang = (i / arcSegs) * Math.PI;
        trimPts.push([Math.cos(ang) * (L.archInnerSpanX + 0.08), Math.sin(ang) * (archInnerRise + 0.08)]);
    }
    for (let i = arcSegs; i >= 0; i--) {
        const ang = (i / arcSegs) * Math.PI;
        trimPts.push([Math.cos(ang) * (L.archInnerSpanX - 0.02), Math.sin(ang) * (archInnerRise - 0.02)]);
    }
    const soffitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trimPts, L.archDepth + 0.05, 0.014, {
        axis: 'z', bevelSegments: 1, smoothBevel: true
    }));
    const soffitTrim = makeMesh('bridge_arch_soffit_trim', soffitGeo, matBrass);
    soffitTrim.position.set(0, L.springY - 0.03, 0);
    animGroup.add(soffitTrim);
    soffitGeo.dispose();

    // Stepped Keystone Crest at Apex + Dual-Sided Circular Heraldic Medallions (front +Z & back -Z)
    const keystoneY = L.archHeight - L.archThickness * 0.44;
    const keystone = markNamedPart(makeMesh(
        'bridge_arch_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.72, L.archDepth + 0.14, 0.030, { segments: 1, smoothness: smoothVal, taper: 1.14 })),
        matTrim
    ));
    keystone.position.set(0, keystoneY, 0);
    animGroup.add(keystone);

    const crownFinial = makeMesh(
        'bridge_arch_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.16, L.archDepth + 0.22, 0.020, 1, smoothVal)),
        matBrass
    );
    crownFinial.position.set(0, keystoneY + 0.40, 0);
    animGroup.add(crownFinial);

    const apexBeacon = makeMesh(
        'bridge_arch_apex_beacon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.18, 0.24, 0.024, 1, 2.4)),
        matGlow, false
    );
    apexBeacon.position.set(0, keystoneY + 0.54, 0);
    animGroup.add(apexBeacon);

    mountSurfaceDecal('decal_keystone_emblem_front', keystone, matEmblem, [0.46, 0.46], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('decal_keystone_emblem_back', keystone, matEmblem, [0.46, 0.46], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Parametric Voussoir Ribs along the arch shoulders
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.50, L.archDepth + 0.08, 0.016, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let r = 1; r <= L.pillarRibCount; r++) {
            const frac = r / (L.pillarRibCount + 1);
            const ang = sgn > 0 ? frac * (Math.PI * 0.42) : Math.PI - frac * (Math.PI * 0.42);
            const rMidX = (L.archInnerSpanX + L.archOuterSpanX) * 0.5;
            const rMidY = (archInnerRise + archOuterRise) * 0.5;
            const rib = makeMesh(`bridge_arch_voussoir_${tag}_${r}`, ribGeo, matTrim);
            rib.position.set(Math.cos(ang) * rMidX, L.springY - 0.03 + Math.sin(ang) * rMidY, 0);
            rib.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 5. Structural Toggle: 4 Corner Bronze Braziers + 2 Hanging Arena Banners
    if (L.hasBraziersAndBanners) {
        const curbTopY = curbTotalH + capH - 0.01;
        const brazierProfile = [
            [0, 0], [0.16, 0], [0.18, 0.05], [0.10, 0.10],
            [0.12, 0.22], [0.28, 0.34], [0.31, 0.42],
            [0.25, 0.43], [0.20, 0.34], [0, 0.30]
        ];
        const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile(brazierProfile, 12));
        const emberGeo = makeLatheProfile([[0, 0], [0.18, 0.02], [0.14, 0.14], [0.06, 0.24], [0, 0.30]], 10);

        for (const sgnX of [-1, 1]) {
            for (const sgnZ of [-1, 1]) {
                const bx = sgnX * (L.roadW * 0.5 + 0.56);
                const bz = sgnZ * 2.52;
                const tag = `${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`;

                const ped = makeMesh(
                    `brazier_pedestal_${tag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.46, 0.38, 0.020, 1, smoothVal)),
                    matTrim
                );
                ped.position.set(bx, curbTopY + 0.21, bz);
                animGroup.add(ped);

                const bowl = markNamedPart(makeMesh(`arena_brazier_bowl_${tag}`, brazierGeo, matBrass));
                bowl.position.set(bx, curbTopY + 0.42, bz);
                animGroup.add(bowl);

                const flame = makeMesh(`arena_brazier_flame_${tag}`, emberGeo, matGlow, false);
                flame.position.set(bx, curbTopY + 0.72, bz);
                animGroup.add(flame);
            }
        }
        brazierGeo.dispose();
        emberGeo.dispose();

        // Twin Hanging Arena Banners flanking the overhead arch shoulders
        const bannerGeo = makeSubdividedSheet(0.46, 1.06, 0.018, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.05, pleatAmp: 0.016, pleatCount: 2, centered: false
        });
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.045, 0.045, 0.012, 1, 2.5));
        for (const sgnX of [-1, 1]) {
            const tag = sgnX > 0 ? 'l' : 'r';
            const ang = sgnX > 0 ? Math.PI * 0.28 : Math.PI * 0.72;
            const bx = Math.cos(ang) * (L.archOuterSpanX - 0.14);
            const by = L.springY - 0.03 + Math.sin(ang) * (archOuterRise - 0.14);
            const bz = L.archDepth * 0.5 + 0.08;

            const bar = makeMesh(`arena_banner_rod_${tag}`, barGeo, matBrass);
            bar.position.set(bx, by, bz);
            animGroup.add(bar);

            const cloth = markNamedPart(makeMesh(`arena_banner_cloth_${tag}`, bannerGeo, matBanner));
            cloth.position.set(bx, by - 0.02, bz);
            cloth.receiveShadow = false;
            animGroup.add(cloth);
        }
        bannerGeo.dispose();
        barGeo.dispose();
    }

    // 6. Subtle Asymmetric Storytelling Detail (Arena Victory Horn Bracket on +X/+Z Pier)
    const hornBracket = makeMesh(
        'arena_pier_trophy_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.44, 0.34, 0.018, 1, 2.5)),
        matBrass
    );
    hornBracket.position.set(2.48 - L.pierW * 0.5 - 0.02, L.springY - 0.44, 0);
    animGroup.add(hornBracket);

    // 7. Standard Road/Bridge Port Sockets & Passable Archway Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.totalW * 0.5, L.deckH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_parapet_pier_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.roadW * 0.5 + L.curbW * 0.5, L.springY * 0.5, 0],
        halfExtents: [L.curbW * 0.5, L.springY * 0.5, L.snap * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_parapet_pier_r',
        type: 'box',
        parentNode: animGroup,
        center: [-(L.roadW * 0.5 + L.curbW * 0.5), L.springY * 0.5, 0],
        halfExtents: [L.curbW * 0.5, L.springY * 0.5, L.snap * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archHeight - L.archThickness * 0.5, 0],
        halfExtents: [L.archOuterSpanX, L.archThickness * 0.65, L.archDepth * 0.6],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}