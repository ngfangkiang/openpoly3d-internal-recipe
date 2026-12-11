// Asset: modular_water_bridge_slab | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m arched water bridge slab with scrolling caustics channel, recessed drains, and optional parapet lanterns.
export const meta = {
    id: 'modular_water_bridge_slab',
    name: 'Modular Water Bridge Slab',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'water_channel', 'tiling_surface'],
    sceneTags: ['bridge', 'water', 'canal', 'slab', 'modular', 'river', 'arch', 'span'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_canal', options: ['granite_canal', 'limestone_aqueduct', 'steel_waterway'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.52, max: 0.96, step: 0.04 },
        balusterCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasParapetRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Canal Span', values: { colorway: 'granite_canal', accentColor: '', archHeight: 0.72, balusterCount: 4, hasParapetRail: true, nightMode: false } },
        compact_min: { label: 'Low-Arch Open Slab', values: { colorway: 'granite_canal', accentColor: '', archHeight: 0.52, balusterCount: 2, hasParapetRail: false, nightMode: false } },
        grand_max: { label: 'High-Arch Aqueduct', values: { colorway: 'limestone_aqueduct', accentColor: '', archHeight: 0.96, balusterCount: 6, hasParapetRail: true, nightMode: false } },
        night_or_state: { label: 'Steel Waterway Night', values: { colorway: 'steel_waterway', accentColor: '#00E5FF', archHeight: 0.76, balusterCount: 4, hasParapetRail: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Limestone Causeway', values: { colorway: 'limestone_aqueduct', accentColor: '#FF9E2C', archHeight: 0.64, balusterCount: 3, hasParapetRail: false, nightMode: false } }
    },
    relatedAssets: ['canal_arch_bridge_end', 'harbor_stone_quay_wall', 'river_sluice_gate_span', 'canal_ferry_boat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_canal', 'limestone_aqueduct', 'steel_waterway'], 'granite_canal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.52, 0.96, 0.72);
    const balusterCount = clampInt(options.balusterCount, 2, 6, 4);
    const hasParapetRail = options.hasParapetRail !== undefined ? Boolean(options.hasParapetRail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, balusterCount, hasParapetRail, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_canal: {
            deck: '#4B525C', masonry: '#7A828E', trim: '#98A0AB', bed: '#50565E',
            stripe: '#E8DEC8', metal: '#3E4652', brass: '#D4A24C', water: '#2C8FB5', glow: '#FF9E2C'
        },
        limestone_aqueduct: {
            deck: '#7D7568', masonry: '#C2B49A', trim: '#DDD1BA', bed: '#6A6254',
            stripe: '#F4ECDC', metal: '#4D5259', brass: '#D6A44B', water: '#36A0B8', glow: '#FFB347'
        },
        steel_waterway: {
            deck: '#2E343E', masonry: '#56606E', trim: '#788494', bed: '#383F48',
            stripe: '#00E5FF', metal: '#8E9AA8', brass: '#C89B48', water: '#1E7399', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_canal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedH = 0.14;
    const waterY = bedH + 0.14;
    const deckH = 0.22;
    const curbH = 0.16;
    const deckBotY = waterY + archHeight;
    const deckTopY = deckBotY + deckH;
    const curbTopY = deckTopY + curbH;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.2,
        curbW: 0.80,
        deckW: 5.80,
        bedW: 5.96,
        bedH,
        waterY,
        archHeight,
        archHalfSpan: 2.15,
        pierDepth: 0.72,
        deckH,
        curbH,
        deckBotY,
        deckTopY,
        curbTopY,
        railH: 0.72,
        balusterCount,
        hasParapetRail
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matDeck = makeMat('mat_bridge_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.88, metalness: 0.02, weathering: weatherMode
    });
    const matMasonry = makeMat('mat_bridge_masonry', 'stone_mineral', {
        color: pal.masonry, roughness: 0.84, metalness: 0.04, weathering: weatherMode
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.05, weathering: weatherMode
    });
    const matBed = makeMat('mat_riverbed_stone', 'stone_mineral', {
        color: pal.bed, roughness: 0.90, metalness: 0.02
    });
    const matStripe = makeMat('mat_bridge_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256,
        wrap: 'repeat',
        colorRamp: ['#1A5C7A', pal.water, '#7CDCF0', '#E8FAFF']
    });
    const matWater = makeMat('mat_bridge_water', 'glass_clear', {
        color: pal.water,
        map: causticsTex,
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.80,
        depthWrite: false
    });
    registerMaterialEffect(matWater, { scrollUV: [0.06, 0.0] });

    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#9BE3F8',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDeckDecal = makeCanvasDecal('mat_bridge_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(244, 236, 220, 0.72)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.29, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = -1; i <= 1; i++) {
            const wy = cy + i * 26;
            ctx.beginPath();
            ctx.moveTo(cx - 90, wy);
            ctx.quadraticCurveTo(cx - 45, wy - 16, cx, wy);
            ctx.quadraticCurveTo(cx + 45, wy + 16, cx + 90, wy);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(244, 236, 220, 0.85)';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WATERWAY', cx, cy - 110, w * 0.72);
        ctx.fillText('SPAN 06M', cx, cy + 112, w * 0.72);
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.72,
        metalness: 0.04,
        polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_canal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_masonry) matByName.mat_bridge_masonry.color.set(p.masonry);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_riverbed_stone) matByName.mat_riverbed_stone.color.set(p.bed);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_water) matByName.mat_bridge_water.color.set(p.water);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.22);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
    });

    const bedGroup = makeGroup('bridge_channel_bed');
    animGroup.add(bedGroup);

    const riverbedSlab = markNamedPart(makeMesh(
        'bridge_riverbed_slab',
        makeRoundedBox(L.bedW, L.bedH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matBed
    ));
    riverbedSlab.position.set(0, L.bedH * 0.5, 0);
    bedGroup.add(riverbedSlab);

    const pebbleCoords = [
        [-2.1, -0.95, 0.22], [-1.25, 0.65, 0.18], [-0.35, -0.45, 0.24],
        [0.45, 0.85, 0.20], [1.35, -0.75, 0.21], [2.05, 0.35, 0.19]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, rPebble] = pebbleCoords[i];
        const pebGeo = makeSmoothBlob(rPebble, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4,
            scaleX: 1.25, scaleY: 0.42, scaleZ: 0.92, seed: 41 + i * 17
        });
        const peb = makeMesh(`riverbed_cobble_${i + 1}`, pebGeo, matMasonry);
        peb.position.set(px, L.bedH + rPebble * 0.16, pz);
        peb.rotation.y = (rand() - 0.5) * Math.PI;
        bedGroup.add(peb);
    }

    const waterSurface = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(L.bedW - 0.02, 0.03, L.snap - 0.02, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matWater,
        false
    ));
    waterSurface.position.set(0, L.waterY, 0);
    animGroup.add(waterSurface);

    const structureGroup = makeGroup('bridge_arch_structure');
    animGroup.add(structureGroup);

    const pierH = L.deckBotY - L.bedH + 0.08;
    const pierGeo = makeRoundedBox(L.deckW - 0.06, pierH, L.pierDepth, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const cutwaterPts = [
        [-0.24, -0.26], [0.24, -0.26], [0.34, 0.0], [0.0, 0.34], [-0.34, 0.0]
    ];
    const cutwaterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cutwaterPts, pierH * 0.72, 0.018, { axis: 'y', bevelSegments: 2 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'n' : 's';
        const pierZ = sgn * (L.halfSnap - L.pierDepth * 0.5);
        const pier = markNamedPart(makeMesh(`bridge_pier_${tag}`, pierGeo, matMasonry));
        pier.position.set(0, L.bedH + pierH * 0.5 - 0.02, pierZ);
        structureGroup.add(pier);

        for (const sideSgn of [-1, 1]) {
            const sideTag = sideSgn > 0 ? 'l' : 'r';
            const cw = makeMesh(`bridge_cutwater_${tag}_${sideTag}`, cutwaterGeo, matTrim);
            cw.position.set(sideSgn * (L.deckW * 0.5 - 0.02), L.bedH + pierH * 0.34, sgn * (L.halfSnap - L.pierDepth * 0.55));
            cw.rotation.y = sideSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            structureGroup.add(cw);
        }
    }
    pierGeo.dispose();
    cutwaterGeo.dispose();

    const archPts = [];
    const archSteps = 14;
    const springY = L.waterY - 0.02;
    const crownY = L.deckBotY - 0.08;
    const archRise = Math.max(0.24, crownY - springY);
    const spandrelTopY = L.deckBotY + 0.05;
    const outerHalfZ = L.halfSnap - L.pierDepth + 0.14;

    archPts.push([-outerHalfZ, spandrelTopY]);
    archPts.push([outerHalfZ, spandrelTopY]);
    archPts.push([outerHalfZ, springY]);
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const ang = t * Math.PI;
        const u = Math.cos(ang) * L.archHalfSpan;
        const v = springY + Math.sin(ang) * archRise;
        archPts.push([u, v]);
    }
    archPts.push([-outerHalfZ, springY]);

    const archVaultGeo = makeBeveledExtrude(archPts, L.deckW - 0.14, 0.016, { axis: 'x', bevelSegments: 2 });
    const archVault = markNamedPart(makeMesh('bridge_arch_vault', archVaultGeo, matMasonry));
    archVault.position.set(0, 0, 0);
    structureGroup.add(archVault);

    const ringPts = [];
    const ringOuterR = L.archHalfSpan + 0.18;
    const ringOuterRise = archRise + 0.14;
    for (let i = 0; i <= archSteps; i++) {
        const ang = (i / archSteps) * Math.PI;
        ringPts.push([Math.cos(ang) * ringOuterR, springY + Math.sin(ang) * ringOuterRise]);
    }
    for (let i = archSteps; i >= 0; i--) {
        const ang = (i / archSteps) * Math.PI;
        ringPts.push([Math.cos(ang) * (L.archHalfSpan - 0.02), springY + Math.sin(ang) * (archRise - 0.02)]);
    }
    const archRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringPts, 0.12, 0.014, { axis: 'x', bevelSegments: 2 }));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.24, 0.28, 0.018, { segments: 1, smoothness: smoothVal, taper: 1.18 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ring = markNamedPart(makeMesh(`bridge_arch_ring_${tag}`, archRingGeo, matTrim));
        ring.position.set(sgn * (L.deckW * 0.5 - 0.04), 0, 0);
        structureGroup.add(ring);

        const ks = markNamedPart(makeMesh(`bridge_keystone_${tag}`, keystoneGeo, matTrim));
        ks.position.set(sgn * (L.deckW * 0.5 + 0.02), crownY + 0.06, 0);
        structureGroup.add(ks);
    }
    archRingGeo.dispose();
    keystoneGeo.dispose();

    const tieBeamGeo = makeRoundedBox(L.deckW - 0.26, 0.10, 0.18, 0.012, 1, smoothVal);
    for (const tz of [-1.45, 1.45]) {
        const beam = makeMesh(`bridge_soffit_beam_${tz > 0 ? 'n' : 's'}`, tieBeamGeo, matMetal);
        beam.position.set(0, L.deckBotY - 0.03, tz);
        structureGroup.add(beam);
    }
    tieBeamGeo.dispose();

    const deckGroup = makeGroup('bridge_deck_assembly');
    animGroup.add(deckGroup);

    const roadDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matDeck
    ));
    roadDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    deckGroup.add(roadDeck);

    const deckEmblem = mountSurfaceDecal('bridge_deck_emblem_decal', roadDeck, matDeckDecal, [1.55, 1.55], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: deckGroup
    });
    if (deckEmblem) markNamedPart(deckEmblem);

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.018, 0.16, 0.004, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${sgn > 0 ? 'n' : 's'}`, expJointGeo, matMetal));
        ej.position.set(0, L.deckTopY + 0.009, sgn * (L.halfSnap - 0.14));
        deckGroup.add(ej);
    }
    expJointGeo.dispose();

    const dashGeo = makeRoundedBox(0.14, 0.015, 0.72, 0.004, 1, 2.6);
    for (const dz of [-1.85, 1.85]) {
        const dash = makeMesh(`bridge_center_dash_${dz > 0 ? 'n' : 's'}`, dashGeo, matStripe);
        dash.position.set(0, L.deckTopY + 0.0075, dz);
        deckGroup.add(dash);
    }
    dashGeo.dispose();

    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.48, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.022, 0.09, 0.005, 1, 2.6);
    const curbTotalH = L.deckH + L.curbH;
    const copingGeo = makeRoundedBox(0.28, 0.14, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.10, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const midBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.06, L.snap, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const balusterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, L.railH - 0.12, 0.12, 0.016, { segments: 1, smoothness: smoothVal, taper: 0.88 }));
    const lowBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.14, 0.36, 0.018, 1, smoothVal));
    const endPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, L.railH + 0.16, 0.30, 0.022, 1, smoothVal));
    const lanternCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.07, 0.34, 0.014, { segments: 1, smoothness: smoothVal, taper: 0.72 }));
    const lanternGlassGeo = makeRoundedBox(0.19, 0.22, 0.19, 0.016, 1, 2.4);
    const lanternCoreGeo = makeRoundedBox(0.09, 0.14, 0.09, 0.014, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(
            `bridge_curb_${tag}`,
            makeRoundedBox(L.curbW, curbTotalH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matTrim
        ));
        curb.position.set(curbX, L.deckBotY + curbTotalH * 0.5, 0);
        deckGroup.add(curb);

        const edgeLine = makeMesh(
            `bridge_edge_line_${tag}`,
            makeRoundedBox(0.10, 0.014, L.snap - 0.04, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.18), L.deckTopY + 0.007, 0);
        deckGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.24), L.deckTopY - 0.018, sgn * 1.15);
        deckGroup.add(drain);

        for (const cz of [-1.95, 0, 1.95]) {
            const ce = makeMesh(`bridge_cateye_${tag}_${cz === 0 ? 'mid' : (cz > 0 ? 'n' : 's')}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.06), L.deckTopY + 0.011, cz);
            deckGroup.add(ce);
        }

        const railX = sgn * (L.deckW * 0.5 - 0.22);
        if (L.hasParapetRail) {
            const coping = makeMesh(`parapet_coping_${tag}`, copingGeo, matMasonry);
            coping.position.set(railX, L.curbTopY + 0.05, 0);
            deckGroup.add(coping);

            const topRail = markNamedPart(makeMesh(`parapet_handrail_${tag}`, topRailGeo, matTrim));
            topRail.position.set(railX, L.curbTopY + L.railH, 0);
            deckGroup.add(topRail);

            const midBar = makeMesh(`parapet_midbar_${tag}`, midBarGeo, matMetal);
            midBar.position.set(railX, L.curbTopY + L.railH * 0.54, 0);
            deckGroup.add(midBar);

            const spanSpan = 4.2;
            for (let b = 0; b < L.balusterCount; b++) {
                const bz = L.balusterCount === 1 ? 0 : -spanSpan * 0.5 + (b / (L.balusterCount - 1)) * spanSpan;
                const bal = makeMesh(`parapet_baluster_${tag}_${b + 1}`, balusterGeo, matTrim);
                bal.position.set(railX, L.curbTopY + L.railH * 0.5 + 0.02, bz);
                deckGroup.add(bal);
            }

            for (const pz of [-2.55, 2.55]) {
                const pTag = pz > 0 ? 'n' : 's';
                const endPost = markNamedPart(makeMesh(`parapet_post_${tag}_${pTag}`, endPostGeo, matMasonry));
                endPost.position.set(railX, L.curbTopY + (L.railH + 0.16) * 0.5 - 0.02, pz);
                deckGroup.add(endPost);

                const lanternBaseY = L.curbTopY + L.railH + 0.14;
                const glass = makeMesh(`bridge_lantern_glass_${tag}_${pTag}`, lanternGlassGeo, matGlass, false);
                glass.position.set(railX, lanternBaseY + 0.11, pz);
                deckGroup.add(glass);

                const core = markNamedPart(makeMesh(`bridge_lantern_core_${tag}_${pTag}`, lanternCoreGeo, matGlow, false));
                core.position.set(railX, lanternBaseY + 0.11, pz);
                deckGroup.add(core);

                const cap = makeMesh(`bridge_lantern_cap_${tag}_${pTag}`, lanternCapGeo, matBrass);
                cap.position.set(railX, lanternBaseY + 0.24, pz);
                deckGroup.add(cap);
            }
        } else {
            const blockSpan = 4.4;
            for (let b = 0; b < L.balusterCount; b++) {
                const bz = L.balusterCount === 1 ? 0 : -blockSpan * 0.5 + (b / (L.balusterCount - 1)) * blockSpan;
                const blk = makeMesh(`curb_bollard_${tag}_${b + 1}`, lowBlockGeo, matMasonry);
                blk.position.set(railX, L.curbTopY + 0.05, bz);
                deckGroup.add(blk);
            }
        }
    }
    drainGeo.dispose();
    catEyeGeo.dispose();
    copingGeo.dispose();
    topRailGeo.dispose();
    midBarGeo.dispose();
    balusterGeo.dispose();
    lowBlockGeo.dispose();
    endPostGeo.dispose();
    lanternCapGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(deckGroup, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bedGroup, { name: 'col_water_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });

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