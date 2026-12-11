// Asset: isometric_stone_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Sculpted 6m modular arched stone bridge with voussoir keystone, cutwater buttresses, and wrought-iron lanterns.
export const meta = {
    id: 'isometric_stone_bridge',
    name: 'Isometric Stone Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'stone', 'arch', 'isometric', 'medieval', 'modular', 'river_crossing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_mason', options: ['granite_mason', 'mossy_cobble', 'sandstone_arch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.75, step: 0.15 },
        pillarCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Arch Bridge', values: { colorway: 'granite_mason', accentColor: '', archHeight: 1.45, pillarCount: 3, hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Footbridge', values: { colorway: 'granite_mason', accentColor: '', archHeight: 1.15, pillarCount: 2, hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Grand Sandstone Span', values: { colorway: 'sandstone_arch', accentColor: '', archHeight: 1.75, pillarCount: 4, hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Lanternlit River Span', values: { colorway: 'mossy_cobble', accentColor: '#FF9E2C', archHeight: 1.45, pillarCount: 4, hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Unlit Crossing', values: { colorway: 'mossy_cobble', accentColor: '#00E5FF', archHeight: 1.60, pillarCount: 3, hasLanterns: false, nightMode: false } }
    },
    relatedAssets: ['stone_river_embankment', 'cobblestone_village_road', 'wooden_canal_barge', 'stone_bridge_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_mason', 'mossy_cobble', 'sandstone_arch'], 'granite_mason');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.15, 1.75, 1.45);
    const pillarCount = clampInt(options.pillarCount, 2, 4, 3);
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, pillarCount, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_mason: { stone: '#7A828E', trim: '#9AA2AE', cobble: '#636B76', iron: '#3A414A', brass: '#D4A24C', moss: '#4E8C45', glow: '#FF9E2C' },
        mossy_cobble: { stone: '#68736D', trim: '#8B9488', cobble: '#545E5A', iron: '#333A42', brass: '#C49A48', moss: '#3E8242', glow: '#FF9E2C' },
        sandstone_arch: { stone: '#C6A377', trim: '#DEC096', cobble: '#A8865D', iron: '#433D38', brass: '#D9A74A', moss: '#5C8A46', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_mason;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 4.4,
        roadW: 3.6,
        parapetW: 0.40,
        parapetH: 0.68,
        deckH: 0.22,
        deckY: archHeight,
        curbW: 0.30,
        curbH: 0.13,
        archHalfSpan: 2.02,
        archCrownY: archHeight - 0.34,
        archBevel: 0.022,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03,
        microTexture: true, microKind: 'stone', aoMode: 'warm'
    });
    const matCobble = makeMat('mat_bridge_cobble', 'primary_surface', {
        color: pal.cobble, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoMode: 'warm'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matMoss = makeMat('mat_bridge_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_bridge_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.iron, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.62, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_mason;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_cobble) matByName.mat_bridge_cobble.color.set(p.cobble);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_moss) matByName.mat_bridge_moss.color.set(p.moss);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.60);
        }
    });

    // 1. Primary Sculpted Arch Masonry Body (extruded along X, inset by archBevel so Z stays strictly 6.000m)
    const archPts = [];
    const uMax = L.halfSnap - L.archBevel;
    const archTopY = L.deckY - L.deckH + 0.03;
    archPts.push([-uMax, 0]);
    archPts.push([-L.archHalfSpan, 0]);
    const archSteps = lodSeg(14, 8);
    for (let i = 1; i < archSteps; i++) {
        const a = Math.PI - (i / archSteps) * Math.PI;
        const u = Math.cos(a) * L.archHalfSpan;
        const v = Math.sin(a) * L.archCrownY;
        archPts.push([u, v]);
    }
    archPts.push([L.archHalfSpan, 0]);
    archPts.push([uMax, 0]);
    archPts.push([uMax, archTopY]);
    archPts.push([-uMax, archTopY]);

    const archBodyGeo = makeBeveledExtrude(archPts, L.bridgeW - 0.14, L.archBevel, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    });
    const archBody = markNamedPart(makeMesh('bridge_arch_body', archBodyGeo, matStone));
    animGroup.add(archBody);

    // 2. Roadway Deck Slab (flatAxes: ['z'] for flush 6.0m modular seams)
    const deckGeo = makeRoundedBox(L.roadW + 0.14, L.deckH, L.snap, 0.018, {
        segments: 1, smoothness: L.smooth, flatAxes: ['z']
    });
    const roadDeck = markNamedPart(makeMesh('bridge_road_deck', deckGeo, matCobble));
    roadDeck.position.set(0, L.deckY - L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // 3. Raised Cobblestone Relief Flagstones (solid >= 0.014m proud, no polygonOffset)
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.022, 0.44, 0.006, 1, 2.5));
    const paverRows = [-2.25, -1.50, -0.75, 0.0, 0.75, 1.50, 2.25];
    for (let r = 0; r < paverRows.length; r++) {
        const zPos = paverRows[r];
        const xOffsets = r % 2 === 0 ? [-0.95, 0.0, 0.95] : [-0.52, 0.52];
        for (let c = 0; c < xOffsets.length; c++) {
            const pv = makeMesh(`bridge_flagstone_${r}_${c}`, paverGeo, r % 2 === 0 ? matTrim : matStone);
            pv.position.set(xOffsets[c] + (rand() - 0.5) * 0.04, L.deckY + 0.006, zPos);
            pv.rotation.set((rand() - 0.5) * 0.02, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.02);
            animGroup.add(pv);
        }
    }
    paverGeo.dispose();

    // 4. Steel Expansion Joint Strips near Entry/Exit Ports (solid >= 0.014m proud)
    const expGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - L.curbW * 2 - 0.08, 0.018, 0.10, 0.004, 1, 2.6));
    for (const [idx, ez] of [-2.84, 2.84].entries()) {
        const expJoint = markNamedPart(makeMesh(`bridge_expansion_joint_${idx + 1}`, expGeo, matIron));
        expJoint.position.set(0, L.deckY + 0.009, ez);
        animGroup.add(expJoint);
    }
    expGeo.dispose();

    // 5. Cutwater Abutment Buttresses + Mooring Rings + Voussoir Arch Ring & Keystones
    const cutwaterPts = [[-0.24, -0.34], [0.24, -0.34], [0.34, 0.0], [0.24, 0.34], [-0.24, 0.34]];
    const cutwaterH = L.deckY * 0.54;
    const cutwaterGeo = makeBeveledExtrude(cutwaterPts, cutwaterH, 0.02, { axis: 'y', bevelSegments: 2, smoothBevel: true });
    const cutwaterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.10, 0.72, 0.02, { segments: 1, smoothness: 2.4, taper: 0.76 }));
    const ringPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.16, 0.16, 0.008, 1, 2.5));
    const ringTorusGeo = new THREE.TorusGeometry(0.075, 0.018, 6, 10);
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.28, 0.016, 1, 2.4));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.32, 0.34, 0.020, { segments: 1, smoothness: 2.35, taper: 1.18 }));
    const drainGeo = makeRecessedPanel(0.28, 0.05, 0.44, 0.036, 0.034, 0.006, { upAxis: '+y' });
    const guideStudGeo = makeRoundedBox(0.07, 0.022, 0.09, 0.006, 1, 2.5);

    // Lantern shared geometries
    const rPostBase = 0.065;
    const postProfile = [
        [0, 0], [rPostBase * 1.45, 0], [rPostBase * 1.45, 0.05], [rPostBase, 0.09],
        [rPostBase * 0.72, 0.24], [rPostBase * 0.88, 0.30], [rPostBase * 0.56, 0.34],
        [rPostBase * 0.52, 0.58], [rPostBase * 1.25, 0.62], [rPostBase * 1.25, 0.67], [0, 0.67]
    ];
    const lanternPostGeo = makeLatheProfile(postProfile, lodSeg(10, 8));
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.16, 0], [0.15, 0.04], [0.09, 0.11], [0.035, 0.15], [0.045, 0.19], [0, 0.22]
    ], lodSeg(10, 8));
    const lanternGlassGeo = makeRoundedBox(0.16, 0.22, 0.16, 0.018, 1, 2.5);
    const lanternCoreGeo = makeSmoothBlob(0.052, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.35 });
    const lanternFinialRingGeo = new THREE.TorusGeometry(0.048, 0.010, 6, 10);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.12, L.parapetH + 0.16, 0.48, 0.022, 1, 2.45));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.22, 0.11, 0.58, 0.022, { segments: 1, smoothness: 2.4, taper: 0.86 }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        // Curb along roadway edge
        const curbX = sgn * (L.roadW * 0.5 - L.curbW * 0.5);
        const curbGeo = makeRoundedBox(L.curbW, L.curbH + 0.02, L.snap, 0.016, {
            segments: 1, smoothness: L.smooth, flatAxes: ['z']
        });
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(curbX, L.deckY + (L.curbH - 0.02) * 0.5, 0);
        animGroup.add(curb);

        // Parapet wall & wider overhanging coping rail
        const paraX = sgn * (L.roadW * 0.5 + L.parapetW * 0.5);
        const paraGeo = makeRoundedBox(L.parapetW, L.parapetH, L.snap, 0.022, {
            segments: 1, smoothness: L.smooth, flatAxes: ['z']
        });
        const parapet = markNamedPart(makeMesh(`bridge_parapet_${tag}`, paraGeo, matStone));
        parapet.position.set(paraX, L.deckY + L.parapetH * 0.5 - 0.02, 0);
        animGroup.add(parapet);

        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW + 0.06, 0.09, L.snap, 0.018, {
            segments: 1, smoothness: 2.45, flatAxes: ['z']
        }));
        const coping = markNamedPart(makeMesh(`bridge_coping_${tag}`, copingGeo, matTrim));
        coping.position.set(paraX, L.deckY + L.parapetH + 0.02, 0);
        animGroup.add(coping);

        // Recessed gutter storm drain
        const drain = markNamedPart(makeMesh(`bridge_drain_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * (L.roadW * 0.5 - L.curbW - 0.18), L.deckY - 0.016, sgn * 1.42);
        animGroup.add(drain);

        // Night-guide reflector studs embedded along curb inner lip
        for (const [si, sz] of [-1.8, 0, 1.8].entries()) {
            const stud = makeMesh(`bridge_curb_stud_${tag}_${si + 1}`, guideStudGeo, matGlow, false);
            stud.position.set(sgn * (L.roadW * 0.5 - L.curbW + 0.04), L.deckY + L.curbH + 0.008, sz);
            animGroup.add(stud);
        }

        // Twin Cutwater Abutment Buttresses + Mooring Rings
        for (const [bi, bz] of [-2.48, 2.48].entries()) {
            const cw = markNamedPart(makeMesh(`bridge_cutwater_${tag}_${bi + 1}`, cutwaterGeo, matStone));
            cw.position.set(sgn * (L.bridgeW * 0.5 - 0.02), cutwaterH * 0.5, bz);
            if (sgn < 0) cw.rotation.y = Math.PI;
            animGroup.add(cw);

            const cwCap = makeMesh(`bridge_cutwater_cap_${tag}_${bi + 1}`, cutwaterCapGeo, matTrim);
            cwCap.position.set(sgn * (L.bridgeW * 0.5 + 0.02), cutwaterH + 0.04, bz);
            animGroup.add(cwCap);

            const rPlate = makeMesh(`bridge_mooring_plate_${tag}_${bi + 1}`, ringPlateGeo, matIron);
            rPlate.position.set(sgn * (L.bridgeW * 0.5 + 0.22), cutwaterH * 0.52, bz);
            animGroup.add(rPlate);

            const rTorus = makeMesh(`bridge_mooring_ring_${tag}_${bi + 1}`, ringTorusGeo, matIron);
            rTorus.position.set(sgn * (L.bridgeW * 0.5 + 0.25), cutwaterH * 0.52 - 0.06, bz);
            rTorus.rotation.y = Math.PI * 0.5;
            animGroup.add(rTorus);
        }

        // Sculpted Voussoir Arch Ring & Proud Keystone with Heraldic Medallion
        const vCount = 9;
        for (let vi = 0; vi < vCount; vi++) {
            const t = (vi + 0.5) / vCount;
            const ang = Math.PI * (0.10 + t * 0.80);
            const vz = Math.cos(ang) * (L.archHalfSpan + 0.06);
            const vy = Math.sin(ang) * (L.archCrownY + 0.06);
            if (vi === Math.floor(vCount / 2)) {
                const ks = markNamedPart(makeMesh(`bridge_keystone_${tag}`, keystoneGeo, matTrim));
                ks.position.set(sgn * (L.bridgeW * 0.5 - 0.01), L.archCrownY + 0.08, 0);
                animGroup.add(ks);

                const medal = mountSurfaceDecal(`bridge_keystone_crest_${tag}`, ks, crestDecalMat, [0.20, 0.20], {
                    face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
                });
                if (medal) markNamedPart(medal);
            } else {
                const vs = makeMesh(`bridge_voussoir_${tag}_${vi + 1}`, voussoirGeo, vi % 2 === 0 ? matTrim : matStone);
                vs.position.set(sgn * (L.bridgeW * 0.5 - 0.04 + (vi % 2) * 0.015), vy, vz);
                vs.rotation.x = -(ang - Math.PI * 0.5) + (rand() - 0.5) * 0.03;
                animGroup.add(vs);
            }
        }

        // Parapet Piers (pillarCount: 2..4) & Optional Wrought-Iron Lanterns
        for (let pi = 0; pi < pillarCount; pi++) {
            const zFrac = pillarCount === 1 ? 0 : -1 + (2 * pi) / (pillarCount - 1);
            const pz = zFrac * 2.55;
            const pier = markNamedPart(makeMesh(`bridge_pier_${tag}_${pi + 1}`, pierGeo, matStone));
            pier.position.set(paraX, L.deckY + (L.parapetH + 0.16) * 0.5 - 0.02, pz);
            animGroup.add(pier);

            const capY = L.deckY + L.parapetH + 0.17;
            const cap = makeMesh(`bridge_pier_cap_${tag}_${pi + 1}`, pierCapGeo, matTrim);
            cap.position.set(paraX, capY, pz);
            animGroup.add(cap);

            // Mount lanterns on end piers (and center piers when pillarCount >= 4)
            const mountLantern = hasLanterns && (pi === 0 || pi === pillarCount - 1);
            if (mountLantern) {
                const baseY = capY + 0.04;
                const lPost = markNamedPart(makeMesh(`bridge_lantern_post_${tag}_${pi + 1}`, lanternPostGeo, matIron));
                lPost.position.set(paraX, baseY, pz);
                animGroup.add(lPost);

                const cageBotY = baseY + 0.65;
                const cageTopY = cageBotY + 0.24;
                const lGlass = makeMesh(`bridge_lantern_glass_${tag}_${pi + 1}`, lanternGlassGeo, matGlass, false);
                lGlass.position.set(paraX, cageBotY + 0.12, pz);
                animGroup.add(lGlass);

                const lCore = makeMesh(`bridge_lantern_core_${tag}_${pi + 1}`, lanternCoreGeo, matGlow, false);
                lCore.position.set(paraX, cageBotY + 0.11, pz);
                animGroup.add(lCore);

                for (const cx of [-0.085, 0.085]) {
                    for (const cz of [-0.085, 0.085]) {
                        makeStrutBetween(
                            `bridge_lantern_bar_${tag}_${pi + 1}_${cx > 0 ? 1 : 0}_${cz > 0 ? 1 : 0}`,
                            [paraX + cx, cageBotY, pz + cz],
                            [paraX + cx * 1.12, cageTopY, pz + cz * 1.12],
                            0.010, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
                        );
                    }
                }

                const lCap = makeMesh(`bridge_lantern_cap_${tag}_${pi + 1}`, lanternCapGeo, matIron);
                lCap.position.set(paraX, cageTopY - 0.01, pz);
                animGroup.add(lCap);

                const lRing = makeMesh(`bridge_lantern_brass_${tag}_${pi + 1}`, lanternFinialRingGeo, matBrass);
                lRing.position.set(paraX, cageTopY + 0.14, pz);
                lRing.rotation.x = Math.PI * 0.5;
                animGroup.add(lRing);
            }
        }
    }

    cutwaterGeo.dispose(); cutwaterCapGeo.dispose(); ringPlateGeo.dispose();
    ringTorusGeo.dispose(); voussoirGeo.dispose(); keystoneGeo.dispose();
    drainGeo.dispose(); guideStudGeo.dispose(); pierGeo.dispose(); pierCapGeo.dispose();
    lanternPostGeo.dispose(); lanternCapGeo.dispose(); lanternGlassGeo.dispose();
    lanternCoreGeo.dispose(); lanternFinialRingGeo.dispose();

    // 6. Asymmetric Diorama Moss Tufts at Abutment Waterline & Parapet Base
    const mossSpecs = [
        { pos: [L.bridgeW * 0.5 + 0.16, 0.10, -2.18], r: 0.18, sy: 0.65 },
        { pos: [L.bridgeW * 0.5 + 0.08, 0.08, -1.94], r: 0.12, sy: 0.72 },
        { pos: [-L.bridgeW * 0.5 - 0.14, 0.09, 2.22], r: 0.16, sy: 0.68 },
        { pos: [-L.roadW * 0.5 - 0.04, L.deckY + 0.06, -1.15], r: 0.11, sy: 0.55 }
    ];
    for (let mi = 0; mi < mossSpecs.length; mi++) {
        const ms = mossSpecs[mi];
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.1, scaleX: 1.25, scaleY: ms.sy, scaleZ: 1.15, seed: 41 + mi * 17 });
        const moss = makeMesh(`bridge_moss_tuft_${mi + 1}`, mGeo, matMoss);
        moss.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        animGroup.add(moss);
    }

    // 7. Modular 6m Boundary Sockets & Analytical Colliders (open arch waterway underneath)
    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.deckY - L.deckH * 0.5, 0], halfExtents: [L.bridgeW * 0.5, L.deckH * 0.5, L.halfSnap]
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: sgn > 0 ? 'col_parapet_l' : 'col_parapet_r', type: 'box', parentNode: animGroup, layer: 'architecture',
            center: [sgn * (L.roadW * 0.5 + L.parapetW * 0.5), L.deckY + L.parapetH * 0.5, 0],
            halfExtents: [L.parapetW * 0.55, L.parapetH * 0.55, L.halfSnap]
        });
    }
    const abutDepth = L.halfSnap - L.archHalfSpan;
    for (const sgn of [-1, 1]) {
        addCollider({
            name: sgn > 0 ? 'col_abutment_s' : 'col_abutment_n', type: 'box', parentNode: animGroup, layer: 'architecture',
            center: [0, (L.deckY - L.deckH) * 0.5, sgn * (L.archHalfSpan + abutDepth * 0.5)],
            halfExtents: [L.bridgeW * 0.5, (L.deckY - L.deckH) * 0.5, abutDepth * 0.5]
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}