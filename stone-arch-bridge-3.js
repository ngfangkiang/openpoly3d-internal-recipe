// Asset: stone_arch_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m arched stone bridge with sculpted voussoirs, cutwater piers, configurable parapets & iron lanterns.

export const meta = {
    id: 'stone_arch_bridge',
    name: 'Stone Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'tiling_surface'],
    sceneTags: ['bridge', 'stone', 'arch', 'masonry', 'crossing', 'medieval', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_granite', options: ['weathered_granite', 'warm_sandstone', 'mossy_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.20, max: 1.95, step: 0.15 },
        parapetStyle: { type: 'select', group: 'structure', default: 'balustrade', options: ['balustrade', 'crenellated', 'low_curb'] },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Balustrade Bridge', values: { colorway: 'weathered_granite', accentColor: '', archHeight: 1.55, parapetStyle: 'balustrade', hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Sandstone Crossing', values: { colorway: 'warm_sandstone', accentColor: '', archHeight: 1.20, parapetStyle: 'low_curb', hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Fortified High-Arch Span', values: { colorway: 'weathered_granite', accentColor: '', archHeight: 1.95, parapetStyle: 'crenellated', hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Basalt Span', values: { colorway: 'mossy_basalt', accentColor: '#FF9E2C', archHeight: 1.65, parapetStyle: 'balustrade', hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Sunlit Crenellated Span', values: { colorway: 'warm_sandstone', accentColor: '#FF9E2C', archHeight: 1.40, parapetStyle: 'crenellated', hasLanterns: false, nightMode: false } }
    },
    relatedAssets: ['stone_bridge_abutment', 'stone_viaduct_pillar', 'cobblestone_approach_road', 'wrought_iron_bridge_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_granite', 'warm_sandstone', 'mossy_basalt'], 'weathered_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.20, 1.95, 1.55);
    const parapetStyle = pick(options.parapetStyle, ['balustrade', 'crenellated', 'low_curb'], 'balustrade');
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, parapetStyle, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_granite: {
            masonry: '#7A828E', cobble: '#5C636E', trim: '#A4ACB8',
            iron: '#3A414A', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C', moss: '#4E6E46'
        },
        warm_sandstone: {
            masonry: '#B69A74', cobble: '#8E7555', trim: '#D6C2A3',
            iron: '#453F3A', brass: '#D9A74A', glass: '#A7D8F0', glow: '#FFB03B', moss: '#6B7D4B'
        },
        mossy_basalt: {
            masonry: '#4F5660', cobble: '#3B414A', trim: '#757E8A',
            iron: '#2E343D', brass: '#C89844', glass: '#84C8E8', glow: '#FF9E2C', moss: '#3E6B42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 6.0;
    const halfSnap = snap * 0.5;
    const deckH = 0.22;
    const deckBotY = archHeight;
    const roadTopY = deckBotY + deckH;
    const curbH = 0.16;
    const curbTopY = roadTopY + curbH;

    const L = strictLayout({
        snap,
        halfSnap,
        coreW: 4.56,
        roadW: 3.64,
        curbW: 0.48,
        deckH,
        deckBotY,
        roadTopY,
        curbH,
        curbTopY,
        archHalfSpan: 1.96,
        springY: 0.26,
        archCrownY: deckBotY - 0.26,
        parapetX: 2.08,
        pierZ: 2.46,
        parapetH: parapetStyle === 'low_curb' ? 0.34 : (parapetStyle === 'crenellated' ? 0.86 : 0.78),
        smoothness: roleProfile.smoothness || 2.35
    });

    const matMasonry = makeMat('mat_bridge_masonry', 'stone_mineral', {
        color: pal.masonry, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.65
    });
    const matCobble = makeMat('mat_bridge_cobble', 'stone_mineral', {
        color: pal.cobble, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', normalScale: 0.75
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.45
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.35
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCobbleDecal = makeCanvasDecal('mat_bridge_cobble_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26, 28, 32, 0.28)';
        const rows = 14;
        const rowH = h / rows;
        for (let r = 0; r < rows; r++) {
            const y = r * rowH;
            ctx.fillRect(0, y, w, 3);
            const cols = 7;
            const colW = w / cols;
            const off = (r % 2) * (colW * 0.5);
            for (let c = 0; c <= cols; c++) {
                ctx.fillRect((c * colW + off) % w, y, 3, rowH);
            }
        }
        ctx.fillStyle = 'rgba(20, 22, 26, 0.24)';
        ctx.fillRect(w * 0.24, 0, w * 0.11, h);
        ctx.fillRect(w * 0.65, 0, w * 0.11, h);
        ctx.strokeStyle = 'rgba(235, 224, 200, 0.26)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, roughness: 0.84, metalness: 0.02, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_masonry) matByName.mat_bridge_masonry.color.set(p.masonry);
        if (matByName.mat_bridge_cobble) matByName.mat_bridge_cobble.color.set(p.cobble);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.22);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
    });

    // 1. Primary Sculpted Stone Arch Spandrel Vault (strict 6.0m Z span)
    const archBevel = 0.018;
    const halfU = L.halfSnap - archBevel;
    const archRise = Math.max(0.45, L.archCrownY - L.springY);
    const archPts = [
        [-halfU, 0],
        [-halfU, L.deckBotY],
        [halfU, L.deckBotY],
        [halfU, 0],
        [L.archHalfSpan, 0],
        [L.archHalfSpan, L.springY]
    ];
    const arcSteps = 14;
    for (let i = 1; i < arcSteps; i++) {
        const ang = (i / arcSteps) * Math.PI;
        archPts.push([
            Math.cos(ang) * L.archHalfSpan,
            L.springY + Math.sin(ang) * archRise
        ]);
    }
    archPts.push([-L.archHalfSpan, L.springY], [-L.archHalfSpan, 0]);

    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.coreW, archBevel, {
        axis: 'x', bevelSegments: 1, smoothBevel: true, creaseDeg: 42
    }));
    const archVault = markNamedPart(makeMesh('bridge_arch_vault', archGeo, matMasonry));
    animGroup.add(archVault);

    // 2. Stepped Pier Footings & Beveled Upstream/Downstream Cutwaters
    const footingD = (L.halfSnap - L.archHalfSpan) + 0.08;
    const footingH = 0.24;
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW + 0.26, footingH, footingD, 0.018, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['z']
    }));
    const cutwaterPts = [
        [-0.38, -0.26], [0.38, -0.26], [0.22, 0.24], [0, 0.42], [-0.22, 0.24]
    ];
    const cutwaterH = L.springY + archRise * 0.34;
    const cutwaterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cutwaterPts, cutwaterH, 0.018, {
        axis: 'y', bevelSegments: 1, smoothBevel: true
    }));
    const cutCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cutwaterPts, 0.09, 0.014, {
        axis: 'y', bevelSegments: 1, smoothBevel: true
    }));

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'exit' : 'entry';
        const footZ = zSgn * (L.halfSnap - footingD * 0.5);
        const footing = markNamedPart(makeMesh(`pier_footing_${zTag}`, footingGeo, matTrim));
        footing.position.set(0, footingH * 0.5, footZ);
        animGroup.add(footing);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const cw = makeMesh(`pier_cutwater_${zTag}_${xTag}`, cutwaterGeo, matMasonry);
            cw.position.set(xSgn * (L.coreW * 0.5 + 0.14), cutwaterH * 0.5, zSgn * L.pierZ);
            cw.rotation.y = xSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(cw);

            const cwCap = makeMesh(`pier_cutwater_cap_${zTag}_${xTag}`, cutCapGeo, matTrim);
            cwCap.position.set(xSgn * (L.coreW * 0.5 + 0.15), cutwaterH + 0.04, zSgn * L.pierZ);
            cwCap.rotation.y = xSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            cwCap.scale.set(1.06, 1.0, 1.06);
            animGroup.add(cwCap);
        }
    }
    footingGeo.dispose(); cutwaterGeo.dispose(); cutCapGeo.dispose();

    // 3. Cobblestone Deck Slab, Decal, Sidewalk Curbs & Cornice Stringcourses (flush Z seams)
    const deckGeo = makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['z']
    });
    const deckSlab = markNamedPart(makeMesh('bridge_deck_slab', deckGeo, matCobble));
    deckSlab.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    mountSurfaceDecal('bridge_cobble_overlay', deckSlab, matCobbleDecal, [L.roadW - 0.12, L.snap - 0.24], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const curbTotalH = L.deckH + L.curbH;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, curbTotalH, L.snap, 0.016, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['z']
    }));
    const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.12, L.snap, 0.014, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['z']
    }));
    const drainGeo = makeRecessedPanel(0.28, 0.045, 0.42, 0.035, 0.032, 0.006, { upAxis: '+y' });

    for (const xSgn of [-1, 1]) {
        const tag = xSgn > 0 ? 'l' : 'r';
        const curbX = xSgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(curbX, L.deckBotY + curbTotalH * 0.5, 0);
        animGroup.add(curb);

        const cornice = markNamedPart(makeMesh(`bridge_cornice_${tag}`, corniceGeo, matTrim));
        cornice.position.set(xSgn * (L.coreW * 0.5 + 0.06), L.deckBotY + 0.02, 0);
        animGroup.add(cornice);

        const drain = markNamedPart(makeMesh(`bridge_drain_${tag}`, drainGeo, matIron));
        drain.position.set(xSgn * (L.roadW * 0.5 - 0.20), L.roadTopY - 0.016, xSgn * 1.15);
        animGroup.add(drain);
    }
    curbGeo.dispose(); corniceGeo.dispose(); drainGeo.dispose();

    // Raised Iron Expansion Joint Strips (solid >= 0.014m, zero polygonOffset)
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.016, 0.10, 0.004, 1, 2.6));
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'exit' : 'entry';
        const expJoint = markNamedPart(makeMesh(`bridge_expansion_joint_${tag}`, expJointGeo, matIron));
        expJoint.position.set(0, L.roadTopY + 0.008, zSgn * (L.halfSnap - 0.16));
        animGroup.add(expJoint);
    }
    expJointGeo.dispose();

    // 4. Sculpted Arch Voussoir Ring & Oversized Hero Keystone on Both Faces
    const voussoirCount = 9;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.26, 0.28, 0.016, 1, 2.4));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.36, 0.34, 0.020, 1, 2.3, 1.18));
    const studGeo = makeRoundedBox(0.06, 0.06, 0.06, 0.012, 1, 2.4);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const faceX = xSgn * (L.coreW * 0.5 + 0.02);
        for (let i = 0; i < voussoirCount; i++) {
            const isKey = i === Math.floor(voussoirCount / 2);
            const t = (i + 0.5) / voussoirCount;
            const ang = 0.12 + t * (Math.PI - 0.24);
            const vz = Math.cos(ang) * (L.archHalfSpan + 0.09);
            const vy = L.springY + Math.sin(ang) * (archRise + 0.09);
            const dx = -Math.sin(ang) * L.archHalfSpan;
            const dy = Math.cos(ang) * archRise;
            const tangentAng = Math.atan2(dy, dx);

            const stone = makeMesh(
                isKey ? `arch_keystone_${xTag}` : `arch_voussoir_${xTag}_${i + 1}`,
                isKey ? keystoneGeo : voussoirGeo,
                matTrim
            );
            stone.position.set(faceX + (isKey ? xSgn * 0.03 : 0), vy, vz);
            stone.rotation.x = -tangentAng + (isKey ? 0 : (rand() - 0.5) * 0.04);
            if (isKey) markNamedPart(stone);
            animGroup.add(stone);

            if (isKey) {
                const boss = makeMesh(`keystone_crest_stud_${xTag}`, studGeo, matBrass);
                boss.position.set(faceX + xSgn * 0.12, vy, 0);
                animGroup.add(boss);
            }
        }
    }
    voussoirGeo.dispose(); keystoneGeo.dispose(); studGeo.dispose();

    // 5. Corner Buttress Piers & Parametric Parapets (balustrade | crenellated | low_curb)
    const pierPostH = L.parapetH + 0.14;
    const pierPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, pierPostH, 0.42, 0.022, 1, L.smoothness));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.10, 0.50, 0.020, 1, 2.3));
    const guideLightGeo = makeRoundedBox(0.06, 0.03, 0.12, 0.008, 1, 2.4);

    // Pre-build reusable parapet geometries per style
    const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.16, L.snap, 0.014, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['z']
    }));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.12, L.snap, 0.016, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['z']
    }));
    const balusterH = Math.max(0.32, L.parapetH - 0.24);
    const balusterGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.085, 0.0],
        [0.085, balusterH * 0.14],
        [0.052, balusterH * 0.28],
        [0.078, balusterH * 0.52],
        [0.048, balusterH * 0.78],
        [0.082, balusterH * 0.90],
        [0.082, balusterH],
        [0.0, balusterH]
    ], 8);
    const midPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.parapetH + 0.06, 0.36, 0.020, 1, L.smoothness));
    const crenelWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.parapetH * 0.64, L.snap, 0.014, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['z']
    }));
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, L.parapetH * 0.38, 0.68, 0.016, 1, L.smoothness));
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.07, 0.74, 0.014, 1, 2.3));
    const wheelGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.26, 0.84, 0.022, 1, L.smoothness));
    const ringGeo = new THREE.TorusGeometry(0.075, 0.018, 6, 10);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const px = xSgn * L.parapetX;

        // 2 Corner Piers per side
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'exit' : 'entry';
            const post = markNamedPart(makeMesh(`bridge_pier_post_${xTag}_${zTag}`, pierPostGeo, matMasonry));
            post.position.set(px, L.curbTopY + pierPostH * 0.5 - 0.02, zSgn * L.pierZ);
            animGroup.add(post);

            const cap = makeMesh(`bridge_pier_cap_${xTag}_${zTag}`, pierCapGeo, matTrim);
            cap.position.set(px, L.curbTopY + pierPostH + 0.02, zSgn * L.pierZ);
            animGroup.add(cap);

            // Recessed footpath guide light at pier base facing roadway
            const gl = makeMesh(`bridge_guide_light_${xTag}_${zTag}`, guideLightGeo, matGlow, false);
            gl.position.set(px - xSgn * 0.21, L.curbTopY + 0.14, zSgn * L.pierZ);
            animGroup.add(gl);
        }

        if (parapetStyle === 'balustrade') {
            const plinth = markNamedPart(makeMesh(`parapet_plinth_${xTag}`, basePlinthGeo, matMasonry));
            plinth.position.set(px, L.curbTopY + 0.06, 0);
            animGroup.add(plinth);

            const rail = markNamedPart(makeMesh(`parapet_coping_${xTag}`, topRailGeo, matTrim));
            rail.position.set(px, L.curbTopY + L.parapetH - 0.06, 0);
            animGroup.add(rail);

            const midPier = makeMesh(`parapet_mid_pier_${xTag}`, midPierGeo, matMasonry);
            midPier.position.set(px, L.curbTopY + (L.parapetH + 0.06) * 0.5 - 0.02, 0);
            animGroup.add(midPier);

            const balZList = [-1.84, -1.24, -0.64, 0.64, 1.24, 1.84];
            for (let b = 0; b < balZList.length; b++) {
                const bal = makeMesh(`parapet_baluster_${xTag}_${b + 1}`, balusterGeo, matTrim);
                bal.position.set(px, L.curbTopY + 0.12, balZList[b]);
                animGroup.add(bal);
            }
        } else if (parapetStyle === 'crenellated') {
            const wallH = L.parapetH * 0.64;
            const wall = markNamedPart(makeMesh(`parapet_battlement_${xTag}`, crenelWallGeo, matMasonry));
            wall.position.set(px, L.curbTopY + wallH * 0.5 - 0.02, 0);
            animGroup.add(wall);

            const merlonZ = [-1.52, 0.0, 1.52];
            for (let m = 0; m < merlonZ.length; m++) {
                const merlon = makeMesh(`parapet_merlon_${xTag}_${m + 1}`, merlonGeo, matMasonry);
                merlon.position.set(px, L.curbTopY + wallH + L.parapetH * 0.17 - 0.02, merlonZ[m]);
                animGroup.add(merlon);

                const mCap = makeMesh(`parapet_merlon_cap_${xTag}_${m + 1}`, merlonCapGeo, matTrim);
                mCap.position.set(px, L.curbTopY + wallH + L.parapetH * 0.36, merlonZ[m]);
                animGroup.add(mCap);
            }
        } else {
            // low_curb: heavy wheel-guard stone blocks + wrought iron mooring rings
            const guardZ = [-1.45, 0.0, 1.45];
            for (let g = 0; g < guardZ.length; g++) {
                const wg = makeMesh(`parapet_wheel_guard_${xTag}_${g + 1}`, wheelGuardGeo, matMasonry);
                wg.position.set(px, L.curbTopY + 0.11, guardZ[g]);
                wg.rotation.y = (rand() - 0.5) * 0.03;
                animGroup.add(wg);
            }
            const ring = makeMesh(`bridge_mooring_ring_${xTag}`, ringGeo, matIron);
            ring.position.set(px - xSgn * 0.14, L.curbTopY + 0.14, 0);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);
        }
    }
    pierPostGeo.dispose(); pierCapGeo.dispose(); guideLightGeo.dispose();
    basePlinthGeo.dispose(); topRailGeo.dispose(); balusterGeo.dispose();
    midPierGeo.dispose(); crenelWallGeo.dispose(); merlonGeo.dispose();
    merlonCapGeo.dispose(); wheelGuardGeo.dispose(); ringGeo.dispose();

    // 6. Optional Wrought-Iron Bridge Lanterns on Corner Piers
    if (hasLanterns) {
        const lanBaseGeo = makeLatheProfile([
            [0.0, 0.0], [0.13, 0.0], [0.11, 0.05], [0.06, 0.11], [0.09, 0.16], [0.0, 0.16]
        ], 8);
        const lanGlassGeo = makeRoundedBox(0.16, 0.22, 0.16, 0.014, 1, 2.4);
        const lanCoreGeo = makeRoundedBox(0.08, 0.14, 0.08, 0.022, 1, 2.2);
        const lanRoofGeo = makeLatheProfile([
            [0.0, 0.0], [0.15, 0.0], [0.12, 0.04], [0.03, 0.13], [0.0, 0.15]
        ], 4);
        const lanFinialGeo = makeLatheProfile([
            [0.0, 0.0], [0.026, 0.0], [0.034, 0.03], [0.012, 0.08], [0.0, 0.095]
        ], 6);

        const capTopY = L.curbTopY + pierPostH + 0.065;
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const px = xSgn * L.parapetX;
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'exit' : 'entry';
                const pz = zSgn * L.pierZ;

                const lBase = markNamedPart(makeMesh(`lantern_base_${xTag}_${zTag}`, lanBaseGeo, matIron));
                lBase.position.set(px, capTopY - 0.015, pz);
                animGroup.add(lBase);

                const glassY = capTopY + 0.24;
                const lCore = makeMesh(`lantern_flame_${xTag}_${zTag}`, lanCoreGeo, matGlow, false);
                lCore.position.set(px, glassY, pz);
                animGroup.add(lCore);

                const lGlass = makeMesh(`lantern_glass_${xTag}_${zTag}`, lanGlassGeo, matGlass, false);
                lGlass.position.set(px, glassY, pz);
                animGroup.add(lGlass);

                for (const cx of [-0.085, 0.085]) {
                    for (const cz of [-0.085, 0.085]) {
                        makeStrutBetween(
                            `lantern_rib_${xTag}_${zTag}_${cx > 0 ? 'p' : 'n'}${cz > 0 ? 'p' : 'n'}`,
                            [px + cx, capTopY + 0.12, pz + cz],
                            [px + cx, capTopY + 0.37, pz + cz],
                            0.011, matIron, { embed: 0.01, radialSeg: 6, parent: animGroup }
                        );
                    }
                }

                const lRoof = makeMesh(`lantern_roof_${xTag}_${zTag}`, lanRoofGeo, matIron);
                lRoof.position.set(px, capTopY + 0.35, pz);
                lRoof.rotation.y = Math.PI * 0.25;
                animGroup.add(lRoof);

                const lFinial = makeMesh(`lantern_finial_${xTag}_${zTag}`, lanFinialGeo, matBrass);
                lFinial.position.set(px, capTopY + 0.49, pz);
                animGroup.add(lFinial);
            }
        }
        lanBaseGeo.dispose(); lanGlassGeo.dispose(); lanCoreGeo.dispose();
        lanRoofGeo.dispose(); lanFinialGeo.dispose();
    }

    // Hero Asymmetric Detail: Carved Milestone Tablet on +X, +Z Roadway Shoulder
    const milestoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.42, 0.24, 0.024, 1, 2.3));
    const milestone = markNamedPart(makeMesh('bridge_milestone_marker', milestoneGeo, matTrim));
    milestone.position.set(L.roadW * 0.5 + 0.04, L.curbTopY + 0.19, 1.92);
    milestone.rotation.y = -0.06;
    animGroup.add(milestone);
    milestoneGeo.dispose();

    // Modular Road Sockets (exact 6.0m boundary tangents)
    addSocket('entry_port', animGroup, [0, L.roadTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.roadTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    // Analytical Physics Colliders (passable arch tunnel underneath)
    const pierDepthCol = L.halfSnap - L.archHalfSpan;
    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckBotY + L.deckH * 0.5, 0],
        halfExtents: [L.coreW * 0.5, L.deckH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_entry', type: 'box', parentNode: animGroup,
        center: [0, L.deckBotY * 0.5, -(L.archHalfSpan + pierDepthCol * 0.5)],
        halfExtents: [L.coreW * 0.5 + 0.12, L.deckBotY * 0.5, pierDepthCol * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_exit', type: 'box', parentNode: animGroup,
        center: [0, L.deckBotY * 0.5, L.archHalfSpan + pierDepthCol * 0.5],
        halfExtents: [L.coreW * 0.5 + 0.12, L.deckBotY * 0.5, pierDepthCol * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_parapet_l', type: 'box', parentNode: animGroup,
        center: [L.parapetX, L.curbTopY + L.parapetH * 0.5, 0],
        halfExtents: [0.22, L.parapetH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_parapet_r', type: 'box', parentNode: animGroup,
        center: [-L.parapetX, L.curbTopY + L.parapetH * 0.5, 0],
        halfExtents: [0.22, L.parapetH * 0.5, L.halfSnap],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}