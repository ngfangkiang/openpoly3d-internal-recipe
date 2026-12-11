// Asset: folding_paper_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m origami accordion-folded paper bridge with pleated arch truss, brass clasps & lanterns.

export const meta = {
    id: 'folding_paper_bridge',
    name: 'Folding Paper Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'origami_fold'],
    sceneTags: ['bridge', 'origami', 'paper', 'folding', 'modular', 'craft', 'span'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'washi_cream', options: ['washi_cream', 'kraft_blueprint', 'sakura_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.24, max: 0.66, step: 0.06 },
        foldCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasOrigamiRails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Washi Origami Span', values: { colorway: 'washi_cream', accentColor: '', archHeight: 0.42, foldCount: 6, hasOrigamiRails: true, nightMode: false } },
        compact_min: { label: 'Low Kraft Deck', values: { colorway: 'kraft_blueprint', accentColor: '', archHeight: 0.24, foldCount: 4, hasOrigamiRails: false, nightMode: false } },
        grand_max: { label: 'Grand Sakura Arch', values: { colorway: 'sakura_indigo', accentColor: '', archHeight: 0.66, foldCount: 8, hasOrigamiRails: true, nightMode: false } },
        night_or_state: { label: 'Lantern Night Span', values: { colorway: 'sakura_indigo', accentColor: '#FF9E2C', archHeight: 0.48, foldCount: 6, hasOrigamiRails: true, nightMode: true } },
        alt_silhouette: { label: 'Blueprint Pleat Deck', values: { colorway: 'kraft_blueprint', accentColor: '#00E5FF', archHeight: 0.36, foldCount: 8, hasOrigamiRails: false, nightMode: false } }
    },
    relatedAssets: ['origami_stone_tunnel_portal', 'paper_lantern_footbridge', 'folding_cardboard_viaduct', 'craft_timber_drawbridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['washi_cream', 'kraft_blueprint', 'sakura_indigo'], 'washi_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.24, 0.66, 0.42);
    const foldCount = clampInt(options.foldCount, 4, 8, 6);
    const hasOrigamiRails = options.hasOrigamiRails !== undefined ? Boolean(options.hasOrigamiRails) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, foldCount, hasOrigamiRails, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        washi_cream: {
            paper: '#F4EDE0', fold: '#D8C7AE', abutment: '#8C7A68',
            wood: '#9C6B3F', metal: '#D4A24C', stripe: '#C93B4B', glow: '#FF9E2C'
        },
        kraft_blueprint: {
            paper: '#C9A274', fold: '#2F5C8F', abutment: '#6E5A48',
            wood: '#7A502C', metal: '#B8C4D0', stripe: '#FFF6E5', glow: '#00E5FF'
        },
        sakura_indigo: {
            paper: '#F6E6EA', fold: '#34496E', abutment: '#5C6170',
            wood: '#6E4726', metal: '#D4A24C', stripe: '#D95B7A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.washi_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 4.10,
        curbW: 0.62,
        abutLen: 0.72,
        abutH: 0.34,
        archH: archHeight,
        deckThick: 0.11,
        ribThick: 0.16,
        railH: 0.54,
        rPost: 0.065,
        rLantern: 0.145,
        rRivet: 0.032,
        rScroll: 0.095,
        smooth: Math.min(2.55, Math.max(2.2, roleProfile.smoothness || 2.35))
    });

    const spanZ = L.snap - L.abutLen * 2;
    const halfSpan = spanZ * 0.5;
    const totalW = L.deckW + L.curbW * 2;

    const matPaper = makeMat('mat_origami_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matFold = makeMat('mat_origami_fold', 'secondary_trim', {
        color: pal.fold, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matAbut = makeMat('mat_origami_abutment', 'stone_mineral', {
        color: pal.abutment, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'cork', weathering: 'subtle'
    });
    const matWood = makeMat('mat_origami_batten', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matStripe = makeMat('mat_origami_accent', 'cloth_accent', {
        color: pal.stripe, roughness: 0.66, metalness: 0.02
    });
    const matMetal = makeMat('mat_origami_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matGlow = makeMat('mat_origami_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalGuideMat = makeCanvasDecal('decal_origami_fold_guide', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(52, 73, 110, 0.72)';
        ctx.lineWidth = 6;
        ctx.setLineDash([20, 14]);
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.moveTo(40, h * 0.5);
        ctx.lineTo(w - 40, h * 0.5);
        ctx.moveTo(w * 0.5, 40);
        ctx.lineTo(w * 0.5, h - 40);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(201, 59, 75, 0.82)';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 52);
        ctx.lineTo(w * 0.5 + 26, 98);
        ctx.lineTo(w * 0.5 - 26, 98);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h - 52);
        ctx.lineTo(w * 0.5 + 26, h - 98);
        ctx.lineTo(w * 0.5 - 26, h - 98);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(52, 73, 110, 0.85)';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FOLD AXIS 01', w * 0.5, h * 0.28, w - 96);
        ctx.fillText('SPAN 6.0M', w * 0.5, h * 0.72, w - 96);
    }, { size: 512, roughness: 0.78, metalness: 0.02, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.washi_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_origami_paper) matByName.mat_origami_paper.color.set(p.paper);
        if (matByName.mat_origami_fold) matByName.mat_origami_fold.color.set(p.fold);
        if (matByName.mat_origami_abutment) matByName.mat_origami_abutment.color.set(p.abutment);
        if (matByName.mat_origami_batten) matByName.mat_origami_batten.color.set(p.wood);
        if (matByName.mat_origami_accent) matByName.mat_origami_accent.color.set(p.stripe);
        if (matByName.mat_origami_brass) matByName.mat_origami_brass.color.set(p.metal);
        if (matByName.mat_origami_lantern_glow) {
            matByName.mat_origami_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_origami_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_origami_lantern_glow, g, 1.55);
        }
    });

    // Compute origami accordion arch fold vertices along Z
    const verts = [];
    for (let i = 0; i <= foldCount; i++) {
        const t = i / foldCount;
        const z = -halfSpan + t * spanZ;
        const pleat = (i > 0 && i < foldCount) ? ((i % 2 === 1 ? 1 : -1) * 0.028) : 0;
        const y = L.abutH + L.archH * Math.sin(Math.PI * t) + pleat;
        verts.push({ z, y, t });
    }

    // 1. Flush 6.0m-locked End Abutments & Expansion Thresholds
    const abutSlabGeo = makeRoundedBox(totalW, L.abutH, L.abutLen, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const abutFootingGeo = makeRoundedBox(totalW + 0.16, 0.11, L.abutLen - 0.06, 0.015, { segments: 1, smoothness: L.smooth });
    const threshBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.10, 0.018, 0.11, 0.004, { segments: 1, smoothness: 2.5 }));
    const scupperGeo = makeRecessedPanel(0.38, 0.06, 0.42, 0.045, 0.040, 0.006, { upAxis: '+y' });
    const rivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRivet * 2, 0.024, L.rRivet * 2, 0.008, { segments: 1, smoothness: 2.5 }));

    const abutmentMeshes = [];
    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        const abutZ = endSgn * (L.halfSnap - L.abutLen * 0.5);

        const abut = markNamedPart(makeMesh(`bridge_abutment_${endTag}`, abutSlabGeo, matAbut));
        abut.position.set(0, L.abutH * 0.5, abutZ);
        animGroup.add(abut);
        abutmentMeshes.push(abut);

        const foot = makeMesh(`bridge_footing_${endTag}`, abutFootingGeo, matWood);
        foot.position.set(0, 0.055, abutZ - endSgn * 0.03);
        animGroup.add(foot);

        const thresh = markNamedPart(makeMesh(`bridge_threshold_joint_${endTag}`, threshBarGeo, matMetal));
        thresh.position.set(0, L.abutH + 0.009, endSgn * (halfSpan + 0.06));
        animGroup.add(thresh);

        for (const sideSgn of [-1, 1]) {
            const sTag = sideSgn > 0 ? 'l' : 'r';
            const scupper = makeMesh(`bridge_scupper_${endTag}_${sTag}`, scupperGeo, matFold);
            scupper.position.set(sideSgn * (L.deckW * 0.5 + L.curbW * 0.45), L.abutH - 0.022, abutZ - endSgn * 0.04);
            animGroup.add(scupper);

            const riv = makeMesh(`abutment_clasp_rivet_${endTag}_${sTag}`, rivetGeo, matMetal);
            riv.position.set(sideSgn * (L.deckW * 0.5 - 0.14), L.abutH + 0.012, endSgn * (L.halfSnap - 0.18));
            animGroup.add(riv);
        }
    }
    abutSlabGeo.dispose(); abutFootingGeo.dispose(); threshBarGeo.dispose(); scupperGeo.dispose(); rivetGeo.dispose();

    // 2. Accordion-Pleated Origami Deck Panels, Crease Hinge Strips & Side Aprons
    const hingeStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + L.curbW * 1.85, 0.022, 0.055, 0.005, { segments: 1, smoothness: 2.5 }));
    const deckMeshes = [];
    let crownPanel = null;
    const crownIdx = Math.floor((foldCount - 1) * 0.5);

    for (let i = 0; i < foldCount; i++) {
        const v0 = verts[i];
        const v1 = verts[i + 1];
        const dz = v1.z - v0.z;
        const dy = v1.y - v0.y;
        const segLen = Math.hypot(dz, dy);
        const rx = -Math.atan2(dy, dz);
        const midZ = (v0.z + v1.z) * 0.5;
        const midY = (v0.y + v1.y) * 0.5;

        const panelMat = i % 2 === 0 ? matPaper : matFold;
        const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, segLen + 0.035, 0.014, { segments: 1, smoothness: L.smooth }));
        const panel = markNamedPart(makeMesh(`origami_deck_panel_${i + 1}`, panelGeo, panelMat));
        panel.position.set(0, midY - Math.cos(rx) * L.deckThick * 0.5, midZ + Math.sin(rx) * L.deckThick * 0.5);
        panel.rotation.set(rx, 0, 0);
        animGroup.add(panel);
        deckMeshes.push(panel);
        if (i === crownIdx) crownPanel = panel;

        const stripeGeo = makeRoundedBox(0.18, 0.016, segLen * 0.68, 0.004, { segments: 1, smoothness: 2.6 });
        const stripe = makeMesh(`origami_deck_stripe_${i + 1}`, stripeGeo, matStripe);
        stripe.position.set(0, midY + Math.cos(rx) * 0.008, midZ - Math.sin(rx) * 0.008);
        stripe.rotation.set(rx, 0, 0);
        animGroup.add(stripe);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const curbX = sgn * (L.deckW * 0.5 + L.curbW * 0.5);
            const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.deckThick + 0.055, segLen + 0.03, 0.014, { segments: 1, smoothness: L.smooth }));
            const curb = makeMesh(`origami_curb_panel_${i + 1}_${sTag}`, curbGeo, i % 2 === 0 ? matFold : matPaper);
            curb.position.set(curbX, midY + 0.025 - Math.cos(rx) * L.deckThick * 0.5, midZ + Math.sin(rx) * L.deckThick * 0.5);
            curb.rotation.set(rx, 0, 0);
            animGroup.add(curb);
        }

        if (i > 0) {
            const hinge = makeMesh(`origami_crease_hinge_${i}`, hingeStripGeo, matMetal);
            hinge.position.set(0, v0.y + 0.010, v0.z);
            animGroup.add(hinge);
        }
    }
    hingeStripGeo.dispose();

    if (crownPanel) {
        mountSurfaceDecal('origami_crown_guide_decal', crownPanel, decalGuideMat, [1.45, 0.58], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 3. Sculpted Origami Under-Arch Pleated Truss Ribs & Structural Struts
    const archPts = [];
    for (let i = 0; i <= foldCount; i++) {
        archPts.push([verts[i].z, verts[i].y - 0.04]);
    }
    archPts.push([halfSpan + 0.14, 0.04]);
    archPts.push([halfSpan * 0.54, L.abutH * 0.42 + L.archH * 0.34]);
    archPts.push([0, L.abutH * 0.54 + L.archH * 0.58]);
    archPts.push([-halfSpan * 0.54, L.abutH * 0.42 + L.archH * 0.34]);
    archPts.push([-halfSpan - 0.14, 0.04]);

    const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.ribThick, 0.014, {
        axis: 'x', bevelSegments: 2, cornerRadius: 0.015
    }));
    const battenGeo = makeRoundedBox(L.deckW + 0.30, 0.075, 0.10, 0.010, { segments: 1, smoothness: L.smooth });

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const ribX = sgn * (L.deckW * 0.5 - 0.12);
        const rib = markNamedPart(makeMesh(`origami_arch_rib_${sTag}`, archRibGeo, matFold));
        rib.position.set(ribX, 0, 0);
        animGroup.add(rib);

        for (const endSgn of [-1, 1]) {
            const endTag = endSgn < 0 ? 'entry' : 'exit';
            const anchorZ = endSgn * (halfSpan + 0.12);
            const targetIdx = endSgn < 0 ? 1 : foldCount - 1;
            const tv = verts[targetIdx];
            makeStrutBetween(
                `origami_under_brace_${endTag}_${sTag}`,
                [ribX, 0.14, anchorZ],
                [ribX, tv.y - 0.08, tv.z],
                [0.042, 0.036],
                matWood,
                { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }
    }
    archRibGeo.dispose();

    for (let i = 1; i < foldCount; i += 2) {
        const v = verts[i];
        const batten = makeMesh(`origami_cross_batten_${i}`, battenGeo, matWood);
        batten.position.set(0, v.y - L.deckThick - 0.02, v.z);
        animGroup.add(batten);
    }
    battenGeo.dispose();

    // 4. Origami Accordion Parapet Walls, Brass Binder-Clip Stanchions & Paper Lanterns
    if (hasOrigamiRails) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, L.railH + 0.18, L.rPost * 2, 0.012, { segments: 1, smoothness: L.smooth }));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.7, 0.055, L.rPost * 2.7, 0.010, { segments: 1, smoothness: L.smooth }));
        const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [L.rLantern * 0.55, 0.04], [L.rLantern, 0.14],
            [L.rLantern * 0.62, 0.25], [0, 0.29]
        ], 6)));
        const lanternRoofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0.23], [L.rLantern * 1.18, 0.25], [L.rLantern * 0.48, 0.34], [0, 0.37]
        ], 6)));
        const clipLoopGeo = makeTaperedTube([
            [-0.045, 0, 0], [-0.055, 0.12, 0], [0, 0.155, 0], [0.055, 0.12, 0], [0.045, 0, 0]
        ], 0.012, 12, 6);

        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            const railX = sgn * (L.deckW * 0.5 + L.curbW * 0.68);

            // Origami sawtooth folded parapet wall along the arch
            const railPts = [];
            for (let i = 0; i <= foldCount; i++) {
                const peak = i % 2 === 1 ? L.railH + 0.10 : L.railH - 0.05;
                railPts.push([verts[i].z, verts[i].y + peak]);
            }
            for (let i = foldCount; i >= 0; i--) {
                railPts.push([verts[i].z, verts[i].y - 0.02]);
            }
            const railWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railPts, 0.085, 0.010, {
                axis: 'x', bevelSegments: 2, cornerRadius: 0.010
            }));
            const railWall = markNamedPart(makeMesh(`origami_parapet_wall_${sTag}`, railWallGeo, matPaper));
            railWall.position.set(railX, 0, 0);
            animGroup.add(railWall);

            // Corner & crown stanchion posts with brass binder clasps + origami lanterns
            const stanchionIndices = [0, Math.floor(foldCount * 0.5), foldCount];
            for (const [k, idx] of stanchionIndices.entries()) {
                const sv = verts[idx];
                const postBaseY = sv.y - 0.03;
                const postH = L.railH + 0.18;
                const post = markNamedPart(makeMesh(`origami_stanchion_${sTag}_${k + 1}`, postGeo, matWood));
                post.position.set(railX, postBaseY + postH * 0.5, sv.z);
                animGroup.add(post);

                const cap = makeMesh(`origami_stanchion_cap_${sTag}_${k + 1}`, capGeo, matMetal);
                cap.position.set(railX, postBaseY + postH + 0.015, sv.z);
                animGroup.add(cap);

                const clip = makeMesh(`origami_binder_clip_${sTag}_${k + 1}`, clipLoopGeo, matMetal);
                clip.position.set(railX - sgn * 0.055, sv.y + 0.04, sv.z);
                clip.rotation.set(0, sgn * Math.PI * 0.5, 0);
                animGroup.add(clip);

                const lanternY = postBaseY + postH + 0.025;
                const lCore = markNamedPart(makeMesh(`origami_lantern_core_${sTag}_${k + 1}`, lanternCoreGeo, matGlow, false));
                lCore.position.set(railX, lanternY, sv.z);
                animGroup.add(lCore);

                const lRoof = makeMesh(`origami_lantern_roof_${sTag}_${k + 1}`, lanternRoofGeo, matStripe);
                lRoof.position.set(railX, lanternY, sv.z);
                animGroup.add(lRoof);
            }
        }
        postGeo.dispose(); capGeo.dispose(); lanternCoreGeo.dispose(); lanternRoofGeo.dispose(); clipLoopGeo.dispose();

        // Asymmetric hero focal 1: folded origami paper crane perched on front-left crown post
        const midV = verts[Math.floor(foldCount * 0.5)];
        const craneX = L.deckW * 0.5 + L.curbW * 0.68;
        const craneY = midV.y - 0.03 + (L.railH + 0.18) + 0.37;
        const craneBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.14, 0.0], [0.14, 0.0], [0.22, 0.14], [0.08, 0.09], [-0.18, 0.13]
        ], 0.045, 0.005, { axis: 'x', bevelSegments: 1 }));
        const craneBody = markNamedPart(makeMesh('origami_crane_body', craneBodyGeo, matStripe));
        craneBody.position.set(craneX, craneY, midV.z);
        craneBody.rotation.set(0, -0.35, 0);
        animGroup.add(craneBody);

        const wingPts = [[0, 0], [0.22, 0.11], [0.12, 0.02], [0, -0.02]];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.018, 0.003, { axis: 'z', bevelSegments: 1 }));
        for (const ws of [-1, 1]) {
            const wing = makeMesh(`origami_crane_wing_${ws > 0 ? 'l' : 'r'}`, wingGeo, matPaper);
            wing.position.set(craneX, craneY + 0.05, midV.z);
            wing.rotation.set(0, -0.35 + (ws < 0 ? Math.PI : 0), ws * 0.24);
            animGroup.add(wing);
        }
        wingGeo.dispose();
    } else {
        // Low-profile folded paper edge-markers when rails are off (ensures night visibility)
        const beaconGeo = makeRoundedBox(0.11, 0.036, 0.11, 0.008, { segments: 1, smoothness: 2.5 });
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            for (const idx of [1, Math.floor(foldCount * 0.5), foldCount - 1]) {
                const bv = verts[idx];
                const beacon = makeMesh(`origami_edge_beacon_${sTag}_${idx}`, beaconGeo, matGlow, false);
                beacon.position.set(sgn * (L.deckW * 0.5 + L.curbW * 0.42), bv.y + 0.042, bv.z);
                animGroup.add(beacon);
            }
        }
        beaconGeo.dispose();
    }

    // Asymmetric hero focal 2: rolled kraft blueprint scroll bundle on rear-right abutment apron
    const scrollGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rScroll, 0.01], [L.rScroll, 0.56], [0, 0.57]
    ], 12));
    const scroll = markNamedPart(makeMesh('origami_blueprint_scroll', scrollGeo, matPaper));
    scroll.position.set(-(L.deckW * 0.5 + L.curbW * 0.35), L.abutH + L.rScroll * 0.85, -(L.halfSnap - 0.36));
    scroll.rotation.set(0, 0.32, Math.PI * 0.5);
    animGroup.add(scroll);

    const bandGeo = makeRoundedBox(0.06, L.rScroll * 2.15, L.rScroll * 2.15, 0.012, { segments: 1, smoothness: 2.5 });
    const scrollBand = makeMesh('origami_scroll_ribbon', bandGeo, matStripe);
    scrollBand.position.set(-(L.deckW * 0.5 + L.curbW * 0.35) - 0.28, L.abutH + L.rScroll * 0.85, -(L.halfSnap - 0.36) + 0.09);
    scrollBand.rotation.set(0, 0.32, 0);
    animGroup.add(scrollBand);

    // Modular 6.0m road/bridge sockets & analytical colliders
    addSocket('entry_port', animGroup, [0, L.abutH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.abutH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(abutmentMeshes, { name: 'col_bridge_abutments', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(deckMeshes, { name: 'col_bridge_span', type: 'box', parentNode: animGroup, layer: 'terrain' });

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