// Asset: volcanic_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | 6.0m Locked Modular Span

export const meta = {
    id: 'volcanic_bridge',
    name: 'Volcanic Basalt Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'volcanic', 'lava', 'basalt', 'obsidian', 'arch', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ashen_basalt', 'sulfuric_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.85, max: 1.65, step: 0.10 },
        pillarCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        hasParapetRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Magma Span',
            values: { colorway: 'obsidian_magma', accentColor: '', archHeight: 1.25, pillarCount: 3, hasBraziers: true, hasParapetRail: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Ashen Crossing',
            values: { colorway: 'ashen_basalt', accentColor: '', archHeight: 0.85, pillarCount: 2, hasBraziers: false, hasParapetRail: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sulfuric Viaduct',
            values: { colorway: 'sulfuric_forge', accentColor: '', archHeight: 1.65, pillarCount: 4, hasBraziers: true, hasParapetRail: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Caldera Glow',
            values: { colorway: 'obsidian_magma', accentColor: '#FF5A1F', archHeight: 1.25, pillarCount: 4, hasBraziers: true, hasParapetRail: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Brazier Causeway',
            values: { colorway: 'ashen_basalt', accentColor: '#FFB020', archHeight: 1.45, pillarCount: 3, hasBraziers: true, hasParapetRail: false, nightMode: false }
        }
    },
    relatedAssets: ['obsidian_bridge_gate', 'volcanic_lava_ramp', 'basalt_brazier_pillar', 'caldera_magma_vent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ashen_basalt', 'sulfuric_forge'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.85, 1.65, 1.25);
    const pillarCount = clampInt(options.pillarCount, 2, 4, 3);
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const hasParapetRail = options.hasParapetRail !== undefined ? Boolean(options.hasParapetRail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, pillarCount, hasBraziers, hasParapetRail, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: {
            basalt: '#3D3B42',
            obsidian: '#25242B',
            iron: '#454C56',
            brass: '#C98A3C',
            ember: '#FF5E1A'
        },
        ashen_basalt: {
            basalt: '#5C5A5E',
            obsidian: '#3B3940',
            iron: '#5A616B',
            brass: '#B8894A',
            ember: '#FF9E2C'
        },
        sulfuric_forge: {
            basalt: '#463F3B',
            obsidian: '#2B2624',
            iron: '#3E444D',
            brass: '#D4A24C',
            ember: '#FFAA1D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 4.16,
        curbW: 0.72,
        deckH: 0.24,
        curbH: 0.22,
        archH: archHeight,
        deckBotY: archHeight,
        deckTopY: archHeight + 0.24,
        curbTopY: archHeight + 0.46,
        abutD: 0.74,
        abutW: 0.86,
        ribThick: 0.56,
        pierW: 0.50,
        pierH: 0.74,
        pillarCount,
        hasBraziers: hasBraziers ? 1 : 0,
        hasParapetRail: hasParapetRail ? 1 : 0,
        rArchInner: 2.08,
        rBrazier: 0.22,
        rEmber: 0.14,
        rRivet: 0.026
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matBasalt = makeMat('mat_volcanic_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_volcanic_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.70, metalness: 0.08,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_volcanic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matEmber = makeMat('mat_magma_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_volcanic_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#201E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C98A3C';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#FF6B2B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 58);
        ctx.lineTo(w * 0.78, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.66);
        ctx.lineTo(w * 0.22, h * 0.48);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FF8A3D';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8D5B7';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CALDERA SPAN', w * 0.5, h - 56, w - 72);
    }, {
        width: 512, height: 384, roughness: 0.52, metalness: 0.14,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.15,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_volcanic_basalt) matByName.mat_volcanic_basalt.color.set(p.basalt);
        if (matByName.mat_volcanic_obsidian) matByName.mat_volcanic_obsidian.color.set(p.obsidian);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_volcanic_brass) matByName.mat_volcanic_brass.color.set(p.brass);
        if (matByName.mat_magma_ember) {
            matByName.mat_magma_ember.color.set(g);
            setDayEmissive(matByName.mat_magma_ember, g, 0.45);
            setNightEmissive(matByName.mat_magma_ember, g, 1.55);
        }
        if (matByName.mat_volcanic_plaque_decal) {
            setDayEmissive(matByName.mat_volcanic_plaque_decal, g, 0.15);
            setNightEmissive(matByName.mat_volcanic_plaque_decal, g, 0.65);
        }
    });

    // 1. Primary Roadway Deck & Flush 6.0m Seam Slabs
    const roadDeck = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.02, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matBasalt
    ));
    roadDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // Raised volcanic obsidian runner flagstones (>= 0.018m thick, zero polygonOffset)
    const flagCount = 6;
    const flagPitch = (L.snap - 0.56) / flagCount;
    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.024, flagPitch * 0.74, 0.008, 1, 2.5));
    for (let i = 0; i < flagCount; i++) {
        const fz = -L.halfSnap + 0.28 + (i + 0.5) * flagPitch;
        const flag = makeMesh(`bridge_flagstone_${i + 1}`, flagGeo, matObsidian);
        flag.position.set((rand() - 0.5) * 0.03, L.deckTopY + 0.010, fz);
        flag.rotation.y = (rand() - 0.5) * 0.03;
        animGroup.add(flag);
    }
    flagGeo.dispose();

    // Forged iron expansion joint strips at seam ends and mid-span
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.16, 0.018, 0.14, 0.005, 1, 2.6));
    for (const [idx, ez] of [-2.82, 0, 2.82].entries()) {
        const exp = markNamedPart(makeMesh(`bridge_expansion_joint_${idx + 1}`, expJointGeo, matIron));
        exp.position.set(0, L.deckTopY + 0.008, ez);
        animGroup.add(exp);
    }
    expJointGeo.dispose();

    // 2. Sculpted Basalt Arch Spandrel Walls, End Abutments & Cross-Vault
    const archSpringY = 0.16;
    const archTopY = L.deckBotY + 0.05;
    const archRise = Math.max(0.45, L.deckBotY - 0.28);
    const archSpanHalf = L.halfSnap - L.abutD + 0.10;
    const archPts = [
        [-archSpanHalf, archTopY],
        [archSpanHalf, archTopY],
        [archSpanHalf, 0.02]
    ];
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
        const theta = (i / archSegs) * Math.PI;
        const u = L.rArchInner * Math.cos(theta);
        const v = archSpringY + archRise * Math.sin(theta);
        archPts.push([u, v]);
    }
    archPts.push([-archSpanHalf, 0.02]);

    const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.ribThick, 0.025, {
        axis: 'x', bevelSegments: 2, creaseDeg: 35
    }));
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutW, L.deckBotY + 0.06, L.abutD, 0.025, {
        segments: 1, smoothness: smoothVal, flatAxes: ['z']
    }));
    const abutFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abutW + 0.22, 0.22, L.abutD - 0.04, 0.025, {
        segments: 1, smoothness: smoothVal, flatAxes: ['z']
    }));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribThick + 0.16, 0.34, 0.36, 0.018, 1, 2.5, 1.24));
    const flankRecessGeo = makeRecessedPanel(0.08, Math.min(0.68, L.deckBotY * 0.56), 0.44, 0.05, 0.045, 0.008, { upAxis: '+x' });
    const flankRecessGeoR = makeRecessedPanel(0.08, Math.min(0.68, L.deckBotY * 0.56), 0.44, 0.05, 0.045, 0.008, { upAxis: '-x' });

    const ribX = L.deckW * 0.5 + 0.06;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const archRib = markNamedPart(makeMesh(`bridge_arch_rib_${tag}`, archRibGeo, matBasalt));
        archRib.position.set(sgn * ribX, 0, 0);
        animGroup.add(archRib);

        const keystone = markNamedPart(makeMesh(`bridge_arch_keystone_${tag}`, keystoneGeo, matObsidian));
        keystone.position.set(sgn * ribX, archSpringY + archRise + 0.06, 0);
        animGroup.add(keystone);

        for (const [endIdx, zSgn] of [-1, 1].entries()) {
            const az = zSgn * (L.halfSnap - L.abutD * 0.5);
            const abut = markNamedPart(makeMesh(`bridge_abutment_${tag}_${endIdx + 1}`, abutGeo, matObsidian));
            abut.position.set(sgn * ribX, (L.deckBotY + 0.06) * 0.5, az);
            animGroup.add(abut);

            const foot = makeMesh(`bridge_abutment_foot_${tag}_${endIdx + 1}`, abutFootGeo, matBasalt);
            foot.position.set(sgn * ribX, 0.11, az);
            animGroup.add(foot);

            const recess = makeMesh(`bridge_abutment_relief_${tag}_${endIdx + 1}`, sgn > 0 ? flankRecessGeo : flankRecessGeoR, matIron);
            recess.position.set(sgn * (ribX + L.abutW * 0.5 + 0.01), Math.max(0.42, L.deckBotY * 0.52), az);
            animGroup.add(recess);
        }
    }
    archRibGeo.dispose(); abutGeo.dispose(); abutFootGeo.dispose();
    keystoneGeo.dispose(); flankRecessGeo.dispose(); flankRecessGeoR.dispose();

    // Underside structural cross-beams and forged iron X-bracing struts
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.12, 0.18, 0.28, 0.015, 1, 2.6));
    for (const [idx, bz] of [-1.85, 0, 1.85].entries()) {
        const beam = makeMesh(`bridge_under_beam_${idx + 1}`, crossBeamGeo, matObsidian);
        beam.position.set(0, L.deckBotY - 0.05, bz);
        animGroup.add(beam);
    }
    crossBeamGeo.dispose();

    const innerRibX = ribX - L.ribThick * 0.5 + 0.04;
    const braceLowY = Math.max(0.32, archSpringY + 0.18);
    const braceTopY = L.deckBotY - 0.04;
    for (const [idx, zPair] of [[-2.15, -0.75], [0.75, 2.15]].entries()) {
        makeStrutBetween(`bridge_iron_brace_a_${idx + 1}`, [-innerRibX, braceLowY, zPair[0]], [innerRibX, braceTopY, zPair[1]], 0.048, matIron, { embed: 0.05, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`bridge_iron_brace_b_${idx + 1}`, [innerRibX, braceLowY, zPair[0]], [-innerRibX, braceTopY, zPair[1]], 0.048, matIron, { embed: 0.05, radialSeg: 8, parent: animGroup });
    }

    // 3. Curbs, Recessed Magma Drains, Ember Gutters, Parapet Piers & Iron Rails
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.deckH + L.curbH + 0.03, L.snap, 0.022, {
        segments: 1, smoothness: smoothVal, flatAxes: ['z']
    }));
    const gutterFrameGeo = makeRoundedBox(0.18, 0.030, L.snap - 0.36, 0.006, 1, 2.6);
    const emberStripGeo = makeRoundedBox(0.08, 0.018, L.snap - 0.44, 0.004, 1, 2.6);
    const grateGeo = makeRecessedPanel(0.30, 0.055, 0.48, 0.04, 0.038, 0.006, { upAxis: '+y' });
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.022, 1, smoothVal, 0.90));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.10, 0.12, L.pierW + 0.10, 0.018, 1, smoothVal, 1.08));
    const pierCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.06, 0.06, L.pierW + 0.06, 0.010, 1, 2.6));
    const railTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.09, L.snap, 0.012, {
        segments: 1, smoothness: 2.6, flatAxes: ['z']
    }));
    const railLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.06, L.snap, 0.010, {
        segments: 1, smoothness: 2.6, flatAxes: ['z']
    }));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.032, 6);

    const brazierPts = [
        [0, 0], [0.11, 0], [0.13, 0.04], [0.08, 0.10],
        [0.10, 0.18], [L.rBrazier, 0.28], [L.rBrazier + 0.02, 0.34],
        [L.rBrazier - 0.03, 0.34], [0.14, 0.22], [0, 0.20]
    ];
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile(brazierPts, 12));
    const emberCoalGeo = makeFaceted(makeSmoothBlob(L.rEmber, { wSeg: 7, hSeg: 5, amp: 0.24, freq: 2.4, scaleY: 0.72, seed: 19 }));

    const pierZs = [];
    for (let i = 0; i < L.pillarCount; i++) {
        const t = L.pillarCount === 1 ? 0.5 : i / (L.pillarCount - 1);
        pierZs.push(-2.32 + t * 4.64);
    }

    let plaqueHost = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.deckW * 0.5 + L.curbW * 0.5);

        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matBasalt));
        curb.position.set(curbX, L.deckBotY - 0.03 + (L.deckH + L.curbH + 0.03) * 0.5, 0);
        animGroup.add(curb);

        const gutterX = sgn * (L.deckW * 0.5 - 0.14);
        const gutterFrame = makeMesh(`bridge_ember_channel_${tag}`, gutterFrameGeo, matIron);
        gutterFrame.position.set(gutterX, L.deckTopY + 0.012, 0);
        animGroup.add(gutterFrame);

        const emberStrip = markNamedPart(makeMesh(`bridge_lava_vein_${tag}`, emberStripGeo, matEmber, false));
        emberStrip.position.set(gutterX, L.deckTopY + 0.024, 0);
        animGroup.add(emberStrip);

        for (const [gIdx, gz] of [-1.45, 1.45].entries()) {
            const grate = makeMesh(`bridge_magma_grate_${tag}_${gIdx + 1}`, grateGeo, matIron);
            grate.position.set(sgn * (L.deckW * 0.5 - 0.42), L.deckTopY - 0.016, gz);
            animGroup.add(grate);
        }

        for (const [pIdx, pz] of pierZs.entries()) {
            const pier = markNamedPart(makeMesh(`bridge_parapet_pier_${tag}_${pIdx + 1}`, pierGeo, matObsidian));
            pier.position.set(curbX, L.curbTopY - 0.04 + L.pierH * 0.5, pz);
            animGroup.add(pier);

            const collar = makeMesh(`bridge_pier_collar_${tag}_${pIdx + 1}`, pierCollarGeo, matBrass);
            collar.position.set(curbX, L.curbTopY + L.pierH - 0.10, pz);
            animGroup.add(collar);

            const cap = makeMesh(`bridge_pier_cap_${tag}_${pIdx + 1}`, pierCapGeo, matBasalt);
            cap.position.set(curbX, L.curbTopY + L.pierH + 0.01, pz);
            animGroup.add(cap);

            if (sgn > 0 && pIdx === pierZs.length - 1) plaqueHost = pier;

            if (hasBraziers && (pIdx === 0 || pIdx === pierZs.length - 1)) {
                const brazierY = L.curbTopY + L.pierH + 0.05;
                const brazier = markNamedPart(makeMesh(`bridge_brazier_${tag}_${pIdx + 1}`, brazierGeo, matIron));
                brazier.position.set(curbX, brazierY, pz);
                animGroup.add(brazier);

                const coal = markNamedPart(makeMesh(`bridge_brazier_ember_${tag}_${pIdx + 1}`, emberCoalGeo, matEmber, false));
                coal.position.set(curbX, brazierY + 0.29, pz);
                animGroup.add(coal);
            }
        }

        if (hasParapetRail) {
            const railTop = markNamedPart(makeMesh(`bridge_parapet_rail_top_${tag}`, railTopGeo, matIron));
            railTop.position.set(curbX, L.curbTopY + 0.54, 0);
            animGroup.add(railTop);

            const railLow = makeMesh(`bridge_parapet_rail_low_${tag}`, railLowGeo, matIron);
            railLow.position.set(curbX, L.curbTopY + 0.24, 0);
            animGroup.add(railLow);

            for (let i = 0; i < pierZs.length - 1; i++) {
                const z0 = pierZs[i] + 0.22;
                const z1 = pierZs[i + 1] - 0.22;
                const zMid = (z0 + z1) * 0.5;
                makeStrutBetween(`bridge_rail_strut_a_${tag}_${i + 1}`, [curbX, L.curbTopY + 0.24, z0], [curbX, L.curbTopY + 0.54, zMid], 0.028, matIron, { embed: 0.025, radialSeg: 6, parent: animGroup });
                makeStrutBetween(`bridge_rail_strut_b_${tag}_${i + 1}`, [curbX, L.curbTopY + 0.54, zMid], [curbX, L.curbTopY + 0.24, z1], 0.028, matIron, { embed: 0.025, radialSeg: 6, parent: animGroup });

                const rivet = makeMesh(`bridge_rail_rivet_${tag}_${i + 1}`, rivetGeo, matBrass);
                rivet.rotation.z = Math.PI * 0.5;
                rivet.position.set(curbX - sgn * 0.045, L.curbTopY + 0.54, zMid);
                animGroup.add(rivet);
            }
        }
    }
    curbGeo.dispose(); gutterFrameGeo.dispose(); emberStripGeo.dispose(); grateGeo.dispose();
    pierGeo.dispose(); pierCapGeo.dispose(); pierCollarGeo.dispose();
    railTopGeo.dispose(); railLowGeo.dispose(); rivetGeo.dispose();
    brazierGeo.dispose(); emberCoalGeo.dispose();

    // 4. Asymmetric Hero Accent: Volcanic Warning Plaque + Basalt Footing Boulders
    if (plaqueHost) {
        mountSurfaceDecal('bridge_caldera_plaque', plaqueHost, matPlaqueDecal, [0.34, 0.26], {
            face: '-x', surfaceOffset: 0.005, offsetUV: [0, 0.02], conformToSurface: 'auto'
        });
    }

    const rockConfigs = [
        { x: ribX + 0.34, z: 2.15, r: 0.24, sy: 0.78, seed: 31 },
        { x: ribX + 0.26, z: 1.82, r: 0.16, sy: 0.90, seed: 47 },
        { x: -ribX - 0.32, z: -2.08, r: 0.22, sy: 0.74, seed: 63 }
    ];
    for (const [idx, rc] of rockConfigs.entries()) {
        const rockGeo = makeFaceted(makeSmoothBlob(rc.r, { wSeg: 7, hSeg: 5, amp: 0.28, freq: 2.2, scaleY: rc.sy, seed: rc.seed }));
        const rock = makeMesh(`bridge_basalt_boulder_${idx + 1}`, rockGeo, matBasalt);
        rock.position.set(rc.x, rc.r * rc.sy * 0.62, rc.z);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }

    // 5. Modular Road Ports & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckBotY + L.deckH * 0.5, 0],
        halfExtents: [L.deckW * 0.5 + L.curbW, L.deckH * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_abutment_n', type: 'box', parentNode: animGroup,
        center: [0, L.deckBotY * 0.5, -(L.halfSnap - L.abutD * 0.5)],
        halfExtents: [ribX + L.abutW * 0.5, L.deckBotY * 0.5, L.abutD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_abutment_s', type: 'box', parentNode: animGroup,
        center: [0, L.deckBotY * 0.5, L.halfSnap - L.abutD * 0.5],
        halfExtents: [ribX + L.abutW * 0.5, L.deckBotY * 0.5, L.abutD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const parapetH = L.curbH + L.pierH + (hasBraziers ? 0.34 : 0.08);
        addCollider({
            name: `col_parapet_${tag}`, type: 'box', parentNode: animGroup,
            center: [sgn * (L.deckW * 0.5 + L.curbW * 0.5), L.deckTopY + parapetH * 0.5, 0],
            halfExtents: [L.curbW * 0.5, parapetH * 0.5, L.halfSnap],
            layer: 'architecture'
        });
    }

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