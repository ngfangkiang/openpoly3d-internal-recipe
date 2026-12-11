// Asset: modular_stone_arch_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | GridSnap: 6.0m (locked)
// Modular 6m stone arch bridge with single/twin vaults, cutwater piers, voussoirs, parapets & lanterns.

export const meta = {
    id: 'modular_stone_arch_bridge',
    name: 'Modular Stone Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'tiling_surface', 'walkable_span'],
    sceneTags: ['bridge', 'stone', 'arch', 'viaduct', 'modular', 'medieval', 'crossing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_viaduct', options: ['granite_viaduct', 'sandstone_aqueduct', 'mossy_ruin', 'basalt_fortress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.4, max: 2.4, step: 0.1 },
        archCount: { type: 'number', group: 'structure', default: 1, min: 1, max: 2, step: 1 },
        hasParapet: { type: 'boolean', group: 'structure', default: true },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Arch Viaduct', values: { colorway: 'granite_viaduct', accentColor: '', archHeight: 1.85, archCount: 1, hasParapet: true, hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Open Stone Span', values: { colorway: 'granite_viaduct', accentColor: '', archHeight: 1.4, archCount: 1, hasParapet: false, hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Grand Twin Aqueduct', values: { colorway: 'sandstone_aqueduct', accentColor: '', archHeight: 2.4, archCount: 2, hasParapet: true, hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Basalt Night Crossing', values: { colorway: 'basalt_fortress', accentColor: '#FF9E2C', archHeight: 1.9, archCount: 1, hasParapet: true, hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Twin-Arch Causeway', values: { colorway: 'mossy_ruin', accentColor: '#48E5C2', archHeight: 2.1, archCount: 2, hasParapet: false, hasLanterns: true, nightMode: false } }
    },
    relatedAssets: ['stone_bridge_ramp', 'stone_bridge_tower_gate', 'cobblestone_village_road', 'river_canal_tunnel_portal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_viaduct', 'sandstone_aqueduct', 'mossy_ruin', 'basalt_fortress'], 'granite_viaduct');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.4, 2.4, 1.85);
    const archCount = clampInt(options.archCount, 1, 2, 1);
    const hasParapet = options.hasParapet !== undefined ? Boolean(options.hasParapet) : true;
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, archCount, hasParapet, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_viaduct: { stone: '#7C848E', trim: '#9DA5AE', dark: '#545B66', cobble: '#6A717A', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', crestBg: '#5B626D' },
        sandstone_aqueduct: { stone: '#C2A478', trim: '#DEC59B', dark: '#8C724E', cobble: '#A88E68', iron: '#4A423A', brass: '#D8A84E', glow: '#FFB347', crestBg: '#8F7552' },
        mossy_ruin: { stone: '#6D7A6E', trim: '#8B9A86', dark: '#47544A', cobble: '#5C675E', iron: '#38403C', brass: '#B89B54', glow: '#48E5C2', crestBg: '#4E5D52' },
        basalt_fortress: { stone: '#454B54', trim: '#636B76', dark: '#2D323A', cobble: '#3B4048', iron: '#2A2F36', brass: '#C99642', glow: '#FF9E2C', crestBg: '#323842' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_viaduct;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 5.4,
        spandrelW: 5.04,
        roadW: 4.2,
        curbW: 0.6,
        curbH: 0.16,
        deckThick: 0.22,
        archH: archHeight,
        springY: Math.min(0.62, archHeight * 0.34),
        deckBaseY: archHeight + 0.34,
        deckTopY: archHeight + 0.56,
        parapetW: 0.30,
        parapetH: 0.72,
        copingW: 0.38,
        copingH: 0.10,
        spandrelBevel: 0.012,
        smooth: roleProfile.smoothness || 2.45,
        archCount,
        hasParapet,
        hasLanterns
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matDarkStone = makeMat('mat_bridge_plinth', 'stone_mineral', {
        color: pal.dark, roughness: 0.91, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matCobble = makeMat('mat_bridge_cobble', 'primary_surface', {
        color: pal.cobble, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8EEFF', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bridge_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.62, w * 0.22, Math.PI, 0);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.62);
        ctx.lineTo(w * 0.78, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(h * 0.15)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIADUCT', w * 0.5, h * 0.76, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.65, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_viaduct;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_plinth) matByName.mat_bridge_plinth.color.set(p.dark);
        if (matByName.mat_bridge_cobble) matByName.mat_bridge_cobble.color.set(p.cobble);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Spandrel & Vaulted Arch Core (Strictly 6.000m in Z) ----
    const archSpans = L.archCount === 1
        ? [{ z0: -2.12, z1: 2.12 }]
        : [{ z0: -2.44, z1: -0.36 }, { z0: 0.36, z1: 2.44 }];

    const uLim = L.halfSnap - L.spandrelBevel;
    const spandrelPts = [[-uLim, 0]];
    for (const sp of archSpans) {
        spandrelPts.push([sp.z0, 0]);
        spandrelPts.push([sp.z0, L.springY]);
        const archSteps = 12;
        const zMid = (sp.z0 + sp.z1) * 0.5;
        const rSpan = (sp.z1 - sp.z0) * 0.5;
        const rise = L.archH - L.springY;
        for (let i = 1; i < archSteps; i++) {
            const ang = Math.PI * (1 - i / archSteps);
            spandrelPts.push([zMid + Math.cos(ang) * rSpan, L.springY + Math.sin(ang) * rise]);
        }
        spandrelPts.push([sp.z1, L.springY]);
        spandrelPts.push([sp.z1, 0]);
    }
    spandrelPts.push([uLim, 0], [uLim, L.deckBaseY + 0.03], [-uLim, L.deckBaseY + 0.03]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.spandrelW, L.spandrelBevel, {
        axis: 'x', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.06
    });
    const spandrelMesh = markNamedPart(makeMesh('bridge_arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrelMesh);

    // ---- 2. Cutwater Pier Starlings & Stepped Base Plinths ----
    const pierCentersZ = L.archCount === 1 ? [-2.56, 2.56] : [-2.72, 0, 2.72];
    const pierHalfZ = L.archCount === 1 ? 0.38 : 0.28;
    const cutwaterPts = [
        [-pierHalfZ, 0], [pierHalfZ, 0],
        [pierHalfZ * 0.85, 0.24], [0, 0.46], [-pierHalfZ * 0.85, 0.24]
    ];
    const cutwaterH = L.springY + 0.44;
    const cutwaterGeo = makeBeveledExtrude(cutwaterPts, cutwaterH, 0.014, {
        axis: 'y', bevelSegments: 2, smoothBevel: true
    });
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.16, pierHalfZ * 2.04, 0.018, { segments: 1, smoothness: L.smooth, taper: 0.72 }));

    for (let pi = 0; pi < pierCentersZ.length; pi++) {
        const pz = pierCentersZ[pi];
        const plinthW = L.spandrelW + 0.22;
        const plinthD = Math.min(pierHalfZ * 2.1, (L.halfSnap - Math.abs(pz)) * 2 - 0.02);
        const plinth = makeMesh(`bridge_pier_plinth_${pi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(plinthW, 0.24, Math.max(0.46, plinthD), 0.018, { segments: 1, smoothness: L.smooth })), matDarkStone);
        plinth.position.set(0, 0.12, pz);
        animGroup.add(plinth);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cw = makeMesh(`bridge_cutwater_${tag}_${pi + 1}`, cutwaterGeo, matDarkStone);
            cw.position.set(sgn * (L.spandrelW * 0.5 - 0.04), cutwaterH * 0.5, pz);
            cw.rotation.y = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(cw);

            const cap = makeMesh(`bridge_cutwater_cap_${tag}_${pi + 1}`, capGeo, matTrim);
            cap.position.set(sgn * (L.spandrelW * 0.5 + 0.16), cutwaterH + 0.06, pz);
            animGroup.add(cap);
        }
    }
    cutwaterGeo.dispose();
    capGeo.dispose();

    // ---- 3. Sculpted Arch Voussoir Rings, Keystones & Navigation Beacons ----
    const voussoirCount = L.archCount === 1 ? 9 : 7;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.26, 0.016, 1, L.smooth));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.34, 0.30, 0.018, { segments: 1, smoothness: L.smooth, taper: 1.24 }));
    const navHoodGeo = makeRoundedBox(0.14, 0.08, 0.16, 0.012, 1, L.smooth);
    const navBulbGeo = makeRoundedBox(0.08, 0.045, 0.10, 0.010, 1, 2.6);

    for (let si = 0; si < archSpans.length; si++) {
        const sp = archSpans[si];
        const zMid = (sp.z0 + sp.z1) * 0.5;
        const rSpan = (sp.z1 - sp.z0) * 0.5 + 0.08;
        const rise = (L.archH - L.springY) + 0.08;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const vxBase = sgn * (L.spandrelW * 0.5 + 0.02);

            for (let vi = 0; vi < voussoirCount; vi++) {
                const u = (vi + 0.5) / voussoirCount;
                const ang = Math.PI * (1 - u);
                const vz = zMid + Math.cos(ang) * rSpan;
                const vy = L.springY + Math.sin(ang) * rise;
                const isCenter = vi === Math.floor(voussoirCount * 0.5);
                if (isCenter) {
                    const ks = markNamedPart(makeMesh(`bridge_keystone_${tag}_${si + 1}`, keystoneGeo, matTrim));
                    ks.position.set(sgn * (L.spandrelW * 0.5 + 0.05), vy + 0.03, vz);
                    animGroup.add(ks);

                    const navHood = makeMesh(`bridge_nav_hood_${tag}_${si + 1}`, navHoodGeo, matIron);
                    navHood.position.set(sgn * (L.spandrelW * 0.5 + 0.04), L.archH - 0.03, vz);
                    animGroup.add(navHood);

                    const navBulb = makeMesh(`bridge_nav_beacon_${tag}_${si + 1}`, navBulbGeo, matGlow, false);
                    navBulb.position.set(sgn * (L.spandrelW * 0.5 + 0.04), L.archH - 0.075, vz);
                    animGroup.add(navBulb);
                } else {
                    const dz = -Math.sin(ang) * rSpan;
                    const dy = Math.cos(ang) * rise;
                    const tiltX = Math.atan2(dy, dz);
                    const altOut = (vi % 2 === 0 ? 0.02 : 0.0);
                    const vBlock = makeMesh(`bridge_voussoir_${tag}_${si + 1}_${vi + 1}`, voussoirGeo, vi % 2 === 0 ? matTrim : matStone);
                    vBlock.position.set(vxBase + sgn * altOut, vy, vz);
                    vBlock.rotation.x = -tiltX + (rand() - 0.5) * 0.03;
                    animGroup.add(vBlock);
                }
            }
        }
    }
    voussoirGeo.dispose(); keystoneGeo.dispose(); navHoodGeo.dispose(); navBulbGeo.dispose();

    // ---- 4. Roadway Cobble Deck, Curbs, Cornices, Corbels, Drains & Expansion Joints ----
    const roadDeck = markNamedPart(makeMesh('bridge_road_deck', makeRoundedBox(L.roadW, L.deckThick, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matCobble));
    roadDeck.position.set(0, L.deckBaseY + L.deckThick * 0.5, 0);
    animGroup.add(roadDeck);

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.14, 0.022, 0.12, 0.004, 1, 2.6));
    for (const [ji, jz] of [-2.90, 2.90].entries()) {
        const ej = makeMesh(`bridge_expansion_joint_${ji + 1}`, expJointGeo, matIron);
        ej.position.set(0, L.deckTopY + 0.006, jz);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const crownStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.024, 0.72, 0.006, 1, L.smooth));
    for (let ci = 0; ci < 5; ci++) {
        const cz = -2.1 + ci * 1.05;
        const cs = makeMesh(`bridge_center_runner_${ci + 1}`, crownStoneGeo, matTrim);
        cs.position.set((ci % 2 === 0 ? 0.01 : -0.01), L.deckTopY + 0.008, cz);
        animGroup.add(cs);
    }
    crownStoneGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.46, 0.036, 0.034, 0.005, { upAxis: '+y' });
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.22, 0.016, { segments: 1, smoothness: L.smooth, taper: 1.32 }));
    const starAnchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.26, 0.26, 0.008, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbHFull = L.deckThick + L.curbH;
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, makeRoundedBox(L.curbW, curbHFull, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matTrim));
        curb.position.set(curbX, L.deckBaseY + curbHFull * 0.5, 0);
        animGroup.add(curb);

        const cornice = makeMesh(`bridge_cornice_${tag}`, makeRoundedBox(0.22, 0.14, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matDarkStone);
        cornice.position.set(sgn * (L.spandrelW * 0.5 + 0.09), L.deckBaseY + 0.02, 0);
        animGroup.add(cornice);

        for (let ki = 0; ki < 5; ki++) {
            const kz = -2.4 + ki * 1.2;
            const corb = makeMesh(`bridge_corbel_${tag}_${ki + 1}`, corbelGeo, matTrim);
            corb.position.set(sgn * (L.spandrelW * 0.5 + 0.08), L.deckBaseY - 0.15, kz);
            animGroup.add(corb);
        }

        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.24), L.deckTopY - 0.018, sgn * 1.45);
        animGroup.add(drain);

        const tieZs = L.archCount === 1 ? [-2.48, 2.48] : [-2.68, 0, 2.68];
        for (let ti = 0; ti < tieZs.length; ti++) {
            const anchor = makeMesh(`bridge_tie_anchor_${tag}_${ti + 1}`, starAnchorGeo, matIron);
            anchor.position.set(sgn * (L.spandrelW * 0.5 + 0.015), L.deckBaseY - 0.34, tieZs[ti]);
            anchor.rotation.x = Math.PI * 0.25;
            animGroup.add(anchor);
        }
    }
    drainGeo.dispose(); corbelGeo.dispose(); starAnchorGeo.dispose();

    // ---- 5. Parapet Walls, Coping, Pilasters & Heraldic Medallions (or Open Bollards) ----
    const curbTopY = L.deckBaseY + L.deckThick + L.curbH;
    const pilasterZs = [-2.42, 0, 2.42];
    const lanternZs = [-1.85, 1.85];
    const lanternBaseY = L.hasParapet ? curbTopY + L.parapetH + L.copingH - 0.02 : curbTopY + 0.36;

    if (L.hasParapet) {
        const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, L.parapetH + 0.14, 0.44, 0.018, 1, L.smooth));
        const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.10, 0.50, 0.016, { segments: 1, smoothness: L.smooth, taper: 0.86 }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.bridgeW * 0.5 - L.parapetW * 0.5 - 0.04);

            const pWall = markNamedPart(makeMesh(`bridge_parapet_${tag}`, makeRoundedBox(L.parapetW, L.parapetH + 0.02, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matStone));
            pWall.position.set(px, curbTopY + L.parapetH * 0.5 - 0.01, 0);
            animGroup.add(pWall);

            const coping = makeMesh(`bridge_coping_${tag}`, makeRoundedBox(L.copingW, L.copingH, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matTrim);
            coping.position.set(px, curbTopY + L.parapetH + L.copingH * 0.5 - 0.01, 0);
            animGroup.add(coping);

            for (let pi = 0; pi < pilasterZs.length; pi++) {
                const pz = pilasterZs[pi];
                const pil = makeMesh(`bridge_pilaster_${tag}_${pi + 1}`, pilGeo, matTrim);
                pil.position.set(px, curbTopY + (L.parapetH + 0.14) * 0.5 - 0.02, pz);
                animGroup.add(pil);

                const pcap = makeMesh(`bridge_pilaster_cap_${tag}_${pi + 1}`, pilCapGeo, matDarkStone);
                pcap.position.set(px, curbTopY + L.parapetH + 0.15, pz);
                animGroup.add(pcap);

                if (pi === 1) {
                    mountSurfaceDecal(`bridge_crest_decal_${tag}`, pil, matCrestDecal, [0.34, 0.34], {
                        face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
                    });
                }
            }
        }
        pilGeo.dispose(); pilCapGeo.dispose();
    } else {
        const bollardGeo = makeLatheProfile([
            [0, 0], [0.16, 0], [0.16, 0.08], [0.13, 0.12],
            [0.12, 0.32], [0.14, 0.36], [0.10, 0.42], [0, 0.44]
        ], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.bridgeW * 0.5 - 0.24);
            for (const [bi, bz] of [-2.4, -1.85, 0, 1.85, 2.4].entries()) {
                const bol = makeMesh(`bridge_bollard_${tag}_${bi + 1}`, bollardGeo, matTrim);
                bol.position.set(bx, curbTopY - 0.02, bz);
                animGroup.add(bol);
            }
        }
        bollardGeo.dispose();
    }

    // ---- 6. Optional Wrought-Iron Bridge Lanterns ----
    if (L.hasLanterns) {
        const postGeo = makeLatheProfile([
            [0, 0], [0.12, 0], [0.12, 0.06], [0.06, 0.12],
            [0.048, 0.62], [0.07, 0.68], [0.04, 0.72], [0, 0.72]
        ], 10);
        const hoodGeo = makeLatheProfile([
            [0, 0], [0.17, 0], [0.15, 0.06], [0.06, 0.16],
            [0.03, 0.20], [0.045, 0.23], [0, 0.27]
        ], 8);
        const cageBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.05, 0.22, 0.008, 1, 2.6));
        const glassGeo = makeRoundedBox(0.18, 0.26, 0.18, 0.012, 1, 2.4);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.045, 0.03], [0.055, 0.09], [0.025, 0.16], [0, 0.19]
        ], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = L.hasParapet ? sgn * (L.bridgeW * 0.5 - L.parapetW * 0.5 - 0.04) : sgn * (L.bridgeW * 0.5 - 0.24);

            for (let li = 0; li < lanternZs.length; li++) {
                const lz = lanternZs[li];
                const post = markNamedPart(makeMesh(`bridge_lantern_post_${tag}_${li + 1}`, postGeo, matIron));
                post.position.set(lx, lanternBaseY, lz);
                animGroup.add(post);

                const cageY = lanternBaseY + 0.72;
                const cBase = makeMesh(`bridge_lantern_base_${tag}_${li + 1}`, cageBaseGeo, matIron);
                cBase.position.set(lx, cageY + 0.02, lz);
                animGroup.add(cBase);

                const glass = makeMesh(`bridge_lantern_glass_${tag}_${li + 1}`, glassGeo, matGlass, false);
                glass.position.set(lx, cageY + 0.17, lz);
                animGroup.add(glass);

                const flame = makeMesh(`bridge_lantern_core_${tag}_${li + 1}`, flameGeo, matGlow, false);
                flame.position.set(lx, cageY + 0.06, lz);
                animGroup.add(flame);

                const hood = makeMesh(`bridge_lantern_hood_${tag}_${li + 1}`, hoodGeo, matBrass);
                hood.position.set(lx, cageY + 0.29, lz);
                animGroup.add(hood);

                for (const rx of [-0.095, 0.095]) {
                    for (const rz of [-0.095, 0.095]) {
                        makeStrutBetween(
                            `bridge_lantern_rib_${tag}_${li + 1}_${rx > 0 ? 'p' : 'n'}${rz > 0 ? 'p' : 'n'}`,
                            [lx + rx, cageY + 0.02, lz + rz],
                            [lx + rx * 1.12, cageY + 0.30, lz + rz * 1.12],
                            0.011, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
                        );
                    }
                }
            }
        }
        postGeo.dispose(); hoodGeo.dispose(); cageBaseGeo.dispose(); glassGeo.dispose(); flameGeo.dispose();
    }

    // ---- 7. Modular Ports & Analytical Colliders (Arch Passage Preserved Hollow) ----
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckBaseY + L.deckThick * 0.5, 0],
        halfExtents: [L.bridgeW * 0.5, L.deckThick * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    const abutZ = L.archCount === 1 ? 0.88 : 0.56;
    addCollider({
        name: 'col_abutment_start', type: 'box', parentNode: animGroup,
        center: [0, L.deckBaseY * 0.5, -L.halfSnap + abutZ * 0.5],
        halfExtents: [L.spandrelW * 0.5, L.deckBaseY * 0.5, abutZ * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_abutment_end', type: 'box', parentNode: animGroup,
        center: [0, L.deckBaseY * 0.5, L.halfSnap - abutZ * 0.5],
        halfExtents: [L.spandrelW * 0.5, L.deckBaseY * 0.5, abutZ * 0.5],
        layer: 'architecture'
    });
    if (L.archCount === 2) {
        addCollider({
            name: 'col_center_pier', type: 'box', parentNode: animGroup,
            center: [0, L.deckBaseY * 0.5, 0],
            halfExtents: [L.spandrelW * 0.5, L.deckBaseY * 0.5, 0.36],
            layer: 'architecture'
        });
    }
    if (L.hasParapet) {
        const pxCol = L.bridgeW * 0.5 - L.parapetW * 0.5 - 0.04;
        addCollider({
            name: 'col_parapet_l', type: 'box', parentNode: animGroup,
            center: [pxCol, curbTopY + (L.parapetH + L.copingH) * 0.5, 0],
            halfExtents: [L.copingW * 0.5, (L.parapetH + L.copingH) * 0.5, L.halfSnap],
            layer: 'architecture'
        });
        addCollider({
            name: 'col_parapet_r', type: 'box', parentNode: animGroup,
            center: [-pxCol, curbTopY + (L.parapetH + L.copingH) * 0.5, 0],
            halfExtents: [L.copingW * 0.5, (L.parapetH + L.copingH) * 0.5, L.halfSnap],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}