// Asset: arena_wooden_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m timber-and-stone arena bridge with sculpted under-arch trusses, iron-strapped planks, shield parapets & corner torch braziers.

export const meta = {
    id: 'arena_wooden_bridge',
    name: 'Arena Wooden Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'walkable_span', 'arena_crossing'],
    sceneTags: ['arena', 'bridge', 'wooden', 'timber', 'gladiator', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gladiator_oak', options: ['gladiator_oak', 'nordic_pine', 'ironwood_fort'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.24, max: 0.60, step: 0.06 },
        plankCount: { type: 'number', group: 'structure', default: 12, min: 10, max: 16, step: 2 },
        hasParapet: { type: 'boolean', group: 'structure', default: true },
        hasTorchBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Gladiator Oak Span',
            values: { colorway: 'gladiator_oak', accentColor: '', archHeight: 0.42, plankCount: 12, hasParapet: true, hasTorchBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Plank Crossing',
            values: { colorway: 'nordic_pine', accentColor: '', archHeight: 0.24, plankCount: 10, hasParapet: false, hasTorchBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Arch Fortified Span',
            values: { colorway: 'gladiator_oak', accentColor: '#FF9E2C', archHeight: 0.60, plankCount: 16, hasParapet: true, hasTorchBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Night Arena',
            values: { colorway: 'ironwood_fort', accentColor: '#FF9E2C', archHeight: 0.42, plankCount: 14, hasParapet: true, hasTorchBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Unlit Ironwood Bastion',
            values: { colorway: 'ironwood_fort', accentColor: '#C93B4B', archHeight: 0.48, plankCount: 12, hasParapet: true, hasTorchBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['arena_stone_gatehouse', 'arena_weapon_rack', 'arena_torch_pillar', 'arena_combat_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gladiator_oak', 'nordic_pine', 'ironwood_fort'], 'gladiator_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.24, 0.60, 0.42);
    const plankCount = clampInt(options.plankCount, 10, 16, 12);
    const hasParapet = options.hasParapet !== undefined ? Boolean(options.hasParapet) : true;
    const hasTorchBraziers = options.hasTorchBraziers !== undefined ? Boolean(options.hasTorchBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, plankCount, hasParapet, hasTorchBraziers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        gladiator_oak: {
            plank: '#9C6B3F',
            timberDark: '#6A4424',
            stone: '#847C70',
            iron: '#3A414A',
            brass: '#D4A24C',
            banner: '#C93B4B',
            ember: '#FF9E2C'
        },
        nordic_pine: {
            plank: '#B08556',
            timberDark: '#735332',
            stone: '#7A828E',
            iron: '#454E59',
            brass: '#CFA052',
            banner: '#2F6FD6',
            ember: '#FFB347'
        },
        ironwood_fort: {
            plank: '#76583E',
            timberDark: '#4D3827',
            stone: '#656C76',
            iron: '#2F353D',
            brass: '#D69F45',
            banner: '#9E2B3A',
            ember: '#FF7B29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gladiator_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 4.50,
        abutW: 4.74,
        abutD: 0.72,
        archH: archHeight,
        stringerH: 0.22,
        stringerW: 0.24,
        deckBaseY: archHeight + 0.14,
        plankH: 0.095,
        deckTopY: archHeight + 0.14 + 0.095,
        curbW: 0.30,
        curbH: 0.13,
        postW: 0.20,
        postH: 0.96,
        railH: 0.11,
        railW: 0.10,
        rShield: 0.26,
        rBrazier: 0.16,
        rEmber: 0.095,
        rRivet: 0.022
    });

    const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matPlank = makeMat('mat_wood_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_wood_dark', 'secondary_trim', {
        color: pal.timberDark, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matStone = makeMat('mat_stone_abutment', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_arena_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#33261D';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#E8C678';
        ctx.lineWidth = w * 0.028;
        ctx.lineCap = 'round';
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx - sgn * rOuter * 0.48, cy + rOuter * 0.42);
            ctx.lineTo(cx + sgn * rOuter * 0.48, cy - rOuter * 0.42);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(cx - sgn * rOuter * 0.34, cy + rOuter * 0.16);
            ctx.lineTo(cx - sgn * rOuter * 0.14, cy + rOuter * 0.36);
            ctx.stroke();
        }

        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.018;
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_wood_plank) matByName.mat_wood_plank.color.set(p.plank);
        if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.timberDark);
        if (matByName.mat_stone_abutment) matByName.mat_stone_abutment.color.set(p.stone);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(p.banner);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(g);
            setDayEmissive(matByName.mat_ember_core, g, 0.35);
            setNightEmissive(matByName.mat_ember_core, g, 1.65);
        }
    });

    // 1. Twin Stone Abutments (flush at z = ±3.0m)
    const abutH = L.deckBaseY - 0.02;
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutW, abutH, L.abutD, 0.032, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutW + 0.16, Math.min(0.14, abutH * 0.38), L.abutD - 0.08, 0.024, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'entry' : 'exit';
        const az = sgn * (L.halfSnap - L.abutD * 0.5);
        const abut = markNamedPart(makeMesh(`bridge_abutment_${tag}`, abutGeo, matStone));
        abut.position.set(0, abutH * 0.5, az);
        animGroup.add(abut);

        const foot = makeMesh(`bridge_footing_${tag}`, footingGeo, matStone);
        foot.position.set(0, Math.min(0.14, abutH * 0.38) * 0.5, az - sgn * 0.04);
        animGroup.add(foot);
    }
    abutGeo.dispose();
    footingGeo.dispose();

    // 2. Sculpted Timber Arch Ribs & Sub-Deck Truss Struts
    const archSpanHalf = L.halfSnap - L.abutD * 0.45;
    const archPts = [];
    const archSegs = 10;
    const ribThick = 0.15;
    for (let i = 0; i <= archSegs; i++) {
        const t = i / archSegs;
        const u = -archSpanHalf + t * archSpanHalf * 2;
        const arc = Math.sin(t * Math.PI);
        const yTop = L.deckBaseY - L.stringerH + 0.04 + (arc - 1) * (L.archH * 0.55);
        archPts.push([u, Math.max(0.08, yTop)]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const t = i / archSegs;
        const u = -archSpanHalf + t * archSpanHalf * 2;
        const arc = Math.sin(t * Math.PI);
        const yBot = L.deckBaseY - L.stringerH + 0.04 + (arc - 1) * (L.archH * 0.55) - ribThick;
        archPts.push([u, Math.max(0.02, yBot)]);
    }
    const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.20, 0.016, { axis: 'x', bevelSegments: 2 }));
    const stringerXList = [-1.68, 0, 1.68];
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW, L.stringerH, L.snap, 0.018, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    for (let i = 0; i < stringerXList.length; i++) {
        const sx = stringerXList[i];
        const rib = markNamedPart(makeMesh(`bridge_arch_rib_${i + 1}`, archRibGeo, matDarkWood));
        rib.position.set(sx, 0, 0);
        animGroup.add(rib);

        const str = makeMesh(`bridge_stringer_${i + 1}`, stringerGeo, matDarkWood);
        str.position.set(sx, L.deckBaseY - L.stringerH * 0.5 + 0.01, 0);
        animGroup.add(str);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `bridge_under_brace_${i + 1}_${sgn < 0 ? 'n' : 'p'}`,
                [sx, 0.12, sgn * (L.halfSnap - L.abutD * 0.85)],
                [sx, L.deckBaseY - L.stringerH * 0.5, sgn * 1.15],
                [0.055, 0.055],
                matDarkWood,
                { embed: 0.04, radialSeg: 6, parent: animGroup }
            );
        }
    }
    archRibGeo.dispose();
    stringerGeo.dispose();

    // 3. Recessed Shadow Sub-Deck Backing & Transverse Hand-Hewn Planks
    const subDeck = makeMesh(
        'bridge_sub_deck',
        makeRoundedBox(L.deckW - 0.14, 0.045, L.snap - 0.04, 0.008, { segments: 1, smoothness: sm, flatAxes: ['z'] }),
        matDarkWood
    );
    subDeck.position.set(0, L.deckBaseY - 0.012, 0);
    animGroup.add(subDeck);

    const plankSpanZ = L.snap - 0.10;
    const stepZ = plankSpanZ / plankCount;
    const plankD = stepZ * 0.86;
    const plankW = L.deckW - 0.06;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.plankH, plankD, 0.014, { segments: 1, smoothness: sm }));
    for (let i = 0; i < plankCount; i++) {
        const pz = -plankSpanZ * 0.5 + (i + 0.5) * stepZ;
        const plank = makeMesh(`bridge_deck_plank_${i + 1}`, plankGeo, i % 3 === 0 ? matDarkWood : matPlank);
        const microY = (rand() - 0.5) * 0.006;
        plank.position.set((rand() - 0.5) * 0.025, L.deckBaseY + L.plankH * 0.5 + microY, pz);
        plank.rotation.z = (rand() - 0.5) * 0.014;
        plank.rotation.y = (rand() - 0.5) * 0.008;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 4. Longitudinal Timber Curbs, Iron Straps & Expansion Plates
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.snap, 0.020, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.024, L.curbH + 0.016, 0.14, 0.008, { segments: 1, smoothness: 2.6 }));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.024, 6);
    const guideStudGeo = makeRoundedBox(0.06, 0.022, 0.06, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (L.deckW * 0.5 - L.curbW * 0.5 + 0.06);
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matDarkWood));
        curb.position.set(cx, L.deckTopY + L.curbH * 0.5 - 0.02, 0);
        animGroup.add(curb);

        for (const sz of [-2.25, -0.75, 0.75, 2.25]) {
            const strap = makeMesh(`curb_iron_strap_${tag}_${sz > 0 ? 'p' : 'n'}${Math.round(Math.abs(sz) * 10)}`, strapGeo, matIron);
            strap.position.set(cx, L.deckTopY + L.curbH * 0.5 - 0.018, sz);
            animGroup.add(strap);

            const stud = makeMesh(`curb_brass_stud_${tag}_${sz > 0 ? 'p' : 'n'}${Math.round(Math.abs(sz) * 10)}`, rivetGeo, matBrass);
            stud.position.set(cx, L.deckTopY + L.curbH - 0.005, sz);
            animGroup.add(stud);
        }

        for (const gz of [-1.75, 0, 1.75]) {
            const guide = makeMesh(`deck_guide_stud_${tag}_${Math.round(gz * 10)}`, guideStudGeo, matEmber, false);
            guide.position.set(sgn * (L.deckW * 0.5 - L.curbW - 0.06), L.deckTopY + 0.010, gz);
            animGroup.add(guide);
        }
    }
    curbGeo.dispose();
    strapGeo.dispose();
    guideStudGeo.dispose();

    const expPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - L.curbW * 2 - 0.06, 0.022, 0.24, 0.006, { segments: 1, smoothness: 2.6 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'entry' : 'exit';
        const ez = sgn * (L.halfSnap - 0.14);
        const plate = markNamedPart(makeMesh(`bridge_expansion_plate_${tag}`, expPlateGeo, matIron));
        plate.position.set(0, L.deckTopY + 0.008, ez);
        animGroup.add(plate);

        for (const rx of [-1.45, -0.5, 0.5, 1.45]) {
            const riv = makeMesh(`exp_rivet_${tag}_${Math.round((rx + 2) * 10)}`, rivetGeo, matBrass);
            riv.position.set(rx, L.deckTopY + 0.020, ez);
            animGroup.add(riv);
        }
    }
    expPlateGeo.dispose();

    // 5. Center Recessed Arena Medallion + Circular Crest Decal
    const medFrame = markNamedPart(makeMesh(
        'bridge_arena_medallion',
        makeRecessedPanel(1.06, 0.048, 1.06, 0.09, 0.024, 0.008, { upAxis: '+y' }),
        matIron
    ));
    medFrame.position.set(0, L.deckTopY - 0.004, 0);
    animGroup.add(medFrame);

    const medDisc = makeMesh(
        'bridge_medallion_disc',
        new THREE.CylinderGeometry(0.41, 0.43, 0.024, lodSeg(16, 12)),
        matBrass
    );
    medDisc.position.set(0, L.deckTopY + 0.006, 0);
    animGroup.add(medDisc);

    mountSurfaceDecal('decal_arena_crest_mesh', medDisc, decalCrestMat, [0.74, 0.74], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    // 6. Timber Parapets, X-Truss Bracing & Arena Battle Shields (structure knob)
    const postZList = [-2.62, -0.88, 0.88, 2.62];
    const curbTopY = L.deckTopY + L.curbH - 0.02;
    const parapetX = L.deckW * 0.5 - L.curbW * 0.5 + 0.06;

    if (hasParapet) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.022, { segments: 1, smoothness: sm }));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05, 0.06, L.postW + 0.05, 0.012, { segments: 1, smoothness: 2.5 }));
        const topRailLen = postZList[postZList.length - 1] - postZList[0];
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, topRailLen, 0.016, { segments: 1, smoothness: sm }));
        const shieldRimGeo = new THREE.CylinderGeometry(L.rShield, L.rShield, 0.055, lodSeg(12, 10));
        shieldRimGeo.rotateZ(Math.PI * 0.5);
        const shieldFaceGeo = new THREE.CylinderGeometry(L.rShield * 0.80, L.rShield * 0.80, 0.066, lodSeg(12, 10));
        shieldFaceGeo.rotateZ(Math.PI * 0.5);
        const shieldBossGeo = makeLatheProfile([[0, 0], [0.085, 0], [0.075, 0.035], [0.035, 0.065], [0, 0.072]], lodSeg(10, 8));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * parapetX;
            const parapetGroup = makeGroup(`bridge_parapet_${tag}`);
            animGroup.add(parapetGroup);

            for (let i = 0; i < postZList.length; i++) {
                const pz = postZList[i];
                const post = makeMesh(`parapet_post_${tag}_${i + 1}`, postGeo, matPlank);
                post.position.set(px, curbTopY + L.postH * 0.5 - 0.06, pz);
                parapetGroup.add(post);

                const cap = makeMesh(`parapet_cap_${tag}_${i + 1}`, capGeo, matIron);
                cap.position.set(px, curbTopY + L.postH - 0.035, pz);
                parapetGroup.add(cap);
            }

            const topRail = markNamedPart(makeMesh(`parapet_top_rail_${tag}`, railGeo, matPlank));
            topRail.position.set(px, curbTopY + L.postH - 0.16, 0);
            parapetGroup.add(topRail);

            const midRail = makeMesh(`parapet_mid_rail_${tag}`, railGeo, matDarkWood);
            midRail.position.set(px, curbTopY + L.postH * 0.36, 0);
            parapetGroup.add(midRail);

            // X-braces inside each of the 3 bays
            const yLow = curbTopY + 0.08;
            const yHigh = curbTopY + L.postH - 0.22;
            for (let b = 0; b < postZList.length - 1; b++) {
                const z0 = postZList[b];
                const z1 = postZList[b + 1];
                makeStrutBetween(`parapet_xbrace_${tag}_${b + 1}a`, [px - sgn * 0.012, yLow, z0], [px - sgn * 0.012, yHigh, z1], [0.036, 0.036], matDarkWood, { embed: 0.03, radialSeg: 6, parent: parapetGroup });
                makeStrutBetween(`parapet_xbrace_${tag}_${b + 1}b`, [px + sgn * 0.012, yHigh, z0], [px + sgn * 0.012, yLow, z1], [0.036, 0.036], matDarkWood, { embed: 0.03, radialSeg: 6, parent: parapetGroup });
            }

            // Outer arena battle shields on the two center posts
            for (const sz of [-0.88, 0.88]) {
                const sIdx = sz < 0 ? '1' : '2';
                const shY = curbTopY + L.postH * 0.52;
                const shX = px + sgn * (L.postW * 0.5 + 0.025);
                const shRim = makeMesh(`arena_shield_rim_${tag}_${sIdx}`, shieldRimGeo, matIron);
                shRim.position.set(shX, shY, sz);
                parapetGroup.add(shRim);

                const shFace = makeMesh(`arena_shield_face_${tag}_${sIdx}`, shieldFaceGeo, matBanner);
                shFace.position.set(shX + sgn * 0.008, shY, sz);
                parapetGroup.add(shFace);

                const shBoss = makeMesh(`arena_shield_boss_${tag}_${sIdx}`, shieldBossGeo, matBrass);
                shBoss.position.set(shX + sgn * 0.032, shY, sz);
                shBoss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                parapetGroup.add(shBoss);
            }

            addAutoCollider(parapetGroup, { name: `col_parapet_${tag}`, type: 'box', parentNode: animGroup, layer: 'architecture' });
        }
        postGeo.dispose();
        capGeo.dispose();
        railGeo.dispose();
        shieldRimGeo.dispose();
        shieldFaceGeo.dispose();
        shieldBossGeo.dispose();
    }

    // 7. Four Corner Forged-Iron Arena Torch Braziers (structure knob)
    if (hasTorchBraziers) {
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.45, 0],
            [L.rBrazier * 0.62, 0.05],
            [L.rBrazier * 1.05, 0.14],
            [L.rBrazier * 1.18, 0.20],
            [L.rBrazier * 0.96, 0.21],
            [L.rBrazier * 0.72, 0.12],
            [0, 0.10]
        ], lodSeg(10, 8));
        const emberGeo = makeFaceted(makeSmoothBlob(L.rEmber, { wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.6, scaleY: 1.35, seed: 17 }));
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.46, 0.24, 0.022, { segments: 1, smoothness: sm }));
        const stemGeo = new THREE.CylinderGeometry(0.045, 0.065, 0.16, 6);

        const cornerCoords = [
            [-1, -2.62, 'r_entry'],
            [1, -2.62, 'l_entry'],
            [-1, 2.62, 'r_exit'],
            [1, 2.62, 'l_exit']
        ];
        for (const [sgn, cz, label] of cornerCoords) {
            const bx = sgn * parapetX;
            let baseY = curbTopY + L.postH - 0.01;
            if (!hasParapet) {
                const ped = makeMesh(`brazier_pedestal_${label}`, pedGeo, matStone);
                ped.position.set(bx, curbTopY + 0.20, cz);
                animGroup.add(ped);
                baseY = curbTopY + 0.42;
            }
            const stem = makeMesh(`brazier_stem_${label}`, stemGeo, matIron);
            stem.position.set(bx, baseY + 0.06, cz);
            animGroup.add(stem);

            const bowl = markNamedPart(makeMesh(`arena_brazier_${label}`, bowlGeo, matIron));
            bowl.position.set(bx, baseY + 0.12, cz);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${label}`, emberGeo, matEmber, false);
            ember.position.set(bx, baseY + 0.28, cz);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        pedGeo.dispose();
        stemGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(animGroup, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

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