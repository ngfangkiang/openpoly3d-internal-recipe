// Asset: suspension_rope_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m catenary suspension rope bridge with stone abutments, timber pylons, braided cables & optional trail lanterns.

export const meta = {
    id: 'suspension_rope_bridge',
    name: 'Suspension Rope Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'walkable_span'],
    sceneTags: ['bridge', 'rope', 'suspension', 'wood', 'canyon', 'modular', 'trail'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'timber_hemp', options: ['timber_hemp', 'jungle_bamboo', 'alpine_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckSag: { type: 'number', group: 'proportion', default: 0.24, min: 0.12, max: 0.36, step: 0.04 },
        plankCount: { type: 'number', group: 'structure', default: 14, min: 10, max: 18, step: 2 },
        hasLanternPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Canyon Timber Span',
            values: { colorway: 'timber_hemp', accentColor: '', deckSag: 0.24, plankCount: 14, hasLanternPosts: true, nightMode: false }
        },
        compact_min: {
            label: 'Taut Alpine Footbridge',
            values: { colorway: 'alpine_cedar', accentColor: '', deckSag: 0.12, plankCount: 10, hasLanternPosts: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep-Sag Gorge Crossing',
            values: { colorway: 'timber_hemp', accentColor: '#FF9E2C', deckSag: 0.36, plankCount: 18, hasLanternPosts: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Span',
            values: { colorway: 'alpine_cedar', accentColor: '#FF9E2C', deckSag: 0.24, plankCount: 16, hasLanternPosts: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Jungle Bamboo Crossing',
            values: { colorway: 'jungle_bamboo', accentColor: '#00E5FF', deckSag: 0.28, plankCount: 12, hasLanternPosts: false, nightMode: false }
        }
    },
    relatedAssets: ['stone_arch_viaduct', 'canyon_wooden_trestle', 'mountain_tunnel_portal', 'trailhead_signpost_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_hemp', 'jungle_bamboo', 'alpine_cedar'], 'timber_hemp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckSag = clamp(options.deckSag, 0.12, 0.36, 0.24);
    const plankCount = clampInt(options.plankCount, 10, 18, 14);
    const hasLanternPosts = options.hasLanternPosts !== undefined ? Boolean(options.hasLanternPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckSag, plankCount, hasLanternPosts, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        timber_hemp: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            stone: '#7A828E',
            rope: '#C8A97E',
            iron: '#3A414A',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        jungle_bamboo: {
            wood: '#A98A47',
            woodDark: '#6E5A2E',
            stone: '#6B776E',
            rope: '#BFA66A',
            iron: '#3B423D',
            brass: '#C99B3B',
            glow: '#00E5FF'
        },
        alpine_cedar: {
            wood: '#8D5B3A',
            woodDark: '#593722',
            stone: '#8B929E',
            rope: '#D4C2A3',
            iron: '#424A56',
            brass: '#D8A952',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.timber_hemp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 2.10,
        abutmentD: 0.66,
        plinthH: 0.24,
        abutmentH: 0.58,
        deckY: 0.58,
        deckSag,
        spanHalfZ: 2.34,
        postZ: 2.48,
        postX: 1.18,
        postH: 1.56,
        postW: 0.20,
        railTopY: 1.84,
        railMidY: 1.18,
        rRopeMain: 0.044,
        rRopeMid: 0.026,
        rRopeDrop: 0.018,
        plankW: 1.98,
        plankH: 0.068,
        plankCount,
        hasLanternPosts
    });

    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodDark = makeMat('mat_bridge_timber_dark', 'secondary_trim', {
        color: pal.woodDark,
        roughness: 0.78,
        metalness: 0.04,
        microTexture: true,
        microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRope = makeMat('mat_bridge_rope', 'cloth_accent', {
        color: pal.rope,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEAF7',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bridge_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#5B3A1E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, h * 0.34, w - 56);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX 2 CROSSING', w * 0.5, h * 0.68, w - 56);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_hemp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.wood);
        if (matByName.mat_bridge_timber_dark) matByName.mat_bridge_timber_dark.color.set(p.woodDark);
        if (matByName.mat_bridge_rope) matByName.mat_bridge_rope.color.set(p.rope);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
    });

    const evalDeckY = (z) => {
        const u = clamp(z / L.spanHalfZ, -1, 1, 0);
        return L.deckY - L.deckSag * (1 - u * u);
    };
    const evalDeckPitch = (z) => {
        const u = clamp(z / L.spanHalfZ, -1, 1, 0);
        const dydz = (2 * L.deckSag * u) / L.spanHalfZ;
        return -Math.atan(dydz);
    };
    const evalHandrailY = (z) => {
        const u = clamp(z / L.postZ, -1, 1, 0);
        return L.railTopY - (L.deckSag + 0.34) * (1 - u * u);
    };
    const evalMidRailY = (z) => {
        const u = clamp(z / L.postZ, -1, 1, 0);
        return L.railMidY - (L.deckSag + 0.16) * (1 - u * u);
    };

    // 1. Stone Abutments (flush at z = ±3.000m with flatAxes: ['z'])
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.72, L.plinthH, L.abutmentD, 0.022, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const upperAbutH = L.abutmentH - L.plinthH + 0.015;
    const upperAbutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.44, upperAbutH, L.abutmentD - 0.04, 0.020, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.16, 0.14, 0.18, 0.018, 1, 2.4));
    const anchorPlateGeo = makeRecessedPanel(0.28, 0.05, 0.24, 0.035, 0.032, 0.006, { upAxis: '+y' });
    const studGeo = makeRoundedBox(0.068, 0.028, 0.068, 0.008, 1, 2.4);

    const entryAbutGroup = [];
    const exitAbutGroup = [];

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        const plinthZ = endSgn * (L.halfSnap - L.abutmentD * 0.5);
        const upperZ = endSgn * (L.halfSnap - (L.abutmentD - 0.04) * 0.5);

        const plinth = markNamedPart(makeMesh(`abutment_plinth_${endTag}`, plinthGeo, matStone));
        plinth.position.set(0, L.plinthH * 0.5, plinthZ);
        animGroup.add(plinth);

        const upper = markNamedPart(makeMesh(`abutment_deck_${endTag}`, upperAbutGeo, matStone));
        upper.position.set(0, L.plinthH - 0.015 + upperAbutH * 0.5, upperZ);
        animGroup.add(upper);

        const sill = markNamedPart(makeMesh(`approach_sill_${endTag}`, sillGeo, matWoodDark));
        sill.position.set(0, L.abutmentH - 0.055, endSgn * (L.halfSnap - L.abutmentD + 0.04));
        animGroup.add(sill);

        if (endSgn < 0) entryAbutGroup.push(plinth, upper, sill);
        else exitAbutGroup.push(plinth, upper, sill);

        for (const sideSgn of [-1, 1]) {
            const sTag = sideSgn > 0 ? 'l' : 'r';
            const anchorPlate = makeMesh(`anchor_plate_${endTag}_${sTag}`, anchorPlateGeo, matIron);
            anchorPlate.position.set(sideSgn * L.postX, L.abutmentH - 0.012, endSgn * 2.82);
            animGroup.add(anchorPlate);

            const stud = makeMesh(`trail_reflector_${endTag}_${sTag}`, studGeo, matGlow, false);
            stud.position.set(sideSgn * (L.bridgeW * 0.5 - 0.14), L.abutmentH + 0.014, endSgn * 2.66);
            animGroup.add(stud);
        }
    }
    plinthGeo.dispose(); upperAbutGeo.dispose(); sillGeo.dispose(); anchorPlateGeo.dispose(); studGeo.dispose();

    // 2. Corner Anchor Pylon Posts, Collars, Iron Bands, Knee Braces & Optional Lanterns
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.026, { segments: 1, smoothness: 2.3, taper: 0.86 }));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.08, 0.14, L.postW + 0.08, 0.018, 1, 2.4));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.068, L.postW + 0.036, 0.010, 1, 2.4));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.06, 0.085, L.postW + 0.06, 0.022, { segments: 1, smoothness: 2.2, taper: 0.72 }));

    const lanternCapGeo = makeLatheProfile([
        [0.0, 0.0], [0.095, 0.0], [0.082, 0.045], [0.045, 0.095], [0.018, 0.125], [0.0, 0.135]
    ], 10);
    const lanternBaseGeo = makeRoundedBox(0.15, 0.045, 0.15, 0.010, 1, 2.4);
    const lanternGlassGeo = makeRoundedBox(0.115, 0.16, 0.115, 0.014, 1, 2.4);
    const lanternCoreGeo = makeRoundedBox(0.055, 0.095, 0.055, 0.014, 1, 2.4);
    const lanternPillarGeo = makeRoundedBox(0.018, 0.17, 0.018, 0.004, 1, 2.4);

    let signHostPost = null;

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn < 0 ? 'entry' : 'exit';
        for (const sideSgn of [-1, 1]) {
            const sTag = sideSgn > 0 ? 'l' : 'r';
            const px = sideSgn * L.postX;
            const pz = endSgn * L.postZ;
            const postBaseY = L.abutmentH - 0.14;

            const post = markNamedPart(makeMesh(`pylon_post_${endTag}_${sTag}`, postGeo, matWoodDark));
            post.position.set(px, postBaseY + L.postH * 0.5, pz);
            animGroup.add(post);
            if (endSgn > 0 && sideSgn > 0) signHostPost = post;

            const collar = makeMesh(`pylon_collar_${endTag}_${sTag}`, collarGeo, matStone);
            collar.position.set(px, L.abutmentH + 0.045, pz);
            animGroup.add(collar);

            for (const by of [L.railMidY, L.railTopY]) {
                const band = makeMesh(`pylon_band_${endTag}_${sTag}_${Math.round(by * 100)}`, bandGeo, matIron);
                band.position.set(px, by, pz);
                animGroup.add(band);
            }

            const cap = makeMesh(`pylon_cap_${endTag}_${sTag}`, capGeo, matBrass);
            cap.position.set(px, postBaseY + L.postH + 0.025, pz);
            animGroup.add(cap);

            // Structural timber knee brace from pylon into stone abutment
            makeStrutBetween(
                `pylon_brace_${endTag}_${sTag}`,
                [px, L.abutmentH + 0.42, pz],
                [px - sideSgn * 0.18, L.abutmentH - 0.02, pz + endSgn * 0.24],
                0.036,
                matWoodDark,
                { embed: 0.03, radialSeg: 6, parent: animGroup }
            );

            // Anchor back-stay cable from pylon top down into recessed iron anchor plate
            makeStrutBetween(
                `cable_backstay_${endTag}_${sTag}`,
                [px, L.railTopY, pz],
                [px, L.abutmentH - 0.01, endSgn * 2.82],
                L.rRopeMain * 0.92,
                matRope,
                { embed: 0.025, radialSeg: 7, parent: animGroup }
            );

            if (hasLanternPosts) {
                const armDirX = -sideSgn;
                const armPts = [
                    [px, L.railTopY + 0.04, pz],
                    [px + armDirX * 0.16, L.railTopY + 0.14, pz],
                    [px + armDirX * 0.30, L.railTopY + 0.10, pz]
                ];
                const armGeo = makeTaperedTube(armPts, [0.020, 0.016, 0.014], 8, 6);
                const armMesh = makeMesh(`lantern_arm_${endTag}_${sTag}`, armGeo, matIron);
                animGroup.add(armMesh);

                const lx = px + armDirX * 0.30;
                const lyTop = L.railTopY + 0.08;
                makeStrutBetween(`lantern_chain_${endTag}_${sTag}`, [lx, lyTop + 0.02, pz], [lx, lyTop - 0.08, pz], 0.008, matIron, { embed: 0.01, radialSeg: 6, parent: animGroup });

                const lCap = makeMesh(`lantern_cap_${endTag}_${sTag}`, lanternCapGeo, matBrass);
                lCap.position.set(lx, lyTop - 0.18, pz);
                animGroup.add(lCap);

                const lBase = makeMesh(`lantern_base_${endTag}_${sTag}`, lanternBaseGeo, matBrass);
                lBase.position.set(lx, lyTop - 0.36, pz);
                animGroup.add(lBase);

                const lCore = makeMesh(`lantern_flame_${endTag}_${sTag}`, lanternCoreGeo, matGlow, false);
                lCore.position.set(lx, lyTop - 0.26, pz);
                animGroup.add(lCore);

                const lGlass = makeMesh(`lantern_glass_${endTag}_${sTag}`, lanternGlassGeo, matGlass, false);
                lGlass.position.set(lx, lyTop - 0.26, pz);
                animGroup.add(lGlass);

                for (const cx of [-0.056, 0.056]) {
                    for (const cz of [-0.056, 0.056]) {
                        const lp = makeMesh(`lantern_strut_${endTag}_${sTag}_${cx > 0 ? 1 : 0}${cz > 0 ? 1 : 0}`, lanternPillarGeo, matIron, false);
                        lp.position.set(lx + cx, lyTop - 0.26, pz + cz);
                        animGroup.add(lp);
                    }
                }
            }
        }
    }
    postGeo.dispose(); collarGeo.dispose(); bandGeo.dispose(); capGeo.dispose();
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose(); lanternPillarGeo.dispose();

    // 3. Asymmetric Trail Crossing Signboard (Front-Left Pylon) & Coiled Spare Rope (Rear-Right Plinth)
    if (signHostPost) {
        const signBoard = markNamedPart(makeMesh('bridge_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, 0.042, 0.008, 1, 2.4)), matWood));
        signBoard.position.set(L.postX + 0.02, L.railMidY + 0.26, L.postZ + 0.125);
        animGroup.add(signBoard);
        mountSurfaceDecal('bridge_sign_face', signBoard, matSignDecal, [0.42, 0.20], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    const coilPts = [];
    for (let i = 0; i <= 18; i++) {
        const a = (i / 18) * Math.PI * 4.2;
        const rCoil = 0.08 + (i / 18) * 0.11;
        coilPts.push([-L.postX - 0.02 + Math.cos(a) * rCoil, L.plinthH + 0.024 + Math.floor(i / 10) * 0.026, -L.postZ - 0.12 + Math.sin(a) * rCoil]);
    }
    const spareCoil = markNamedPart(makeMesh('spare_rope_coil', makeTaperedTube(coilPts, 0.022, 18, 6), matRope));
    animGroup.add(spareCoil);

    // 4. Suspended Catenary Deck Planks & Lashings
    const plankStep = (L.spanHalfZ * 2) / plankCount;
    const plankD = Math.min(0.28, plankStep * 0.78);
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankW, L.plankH, plankD, 0.012, 1, 2.3));
    const lashGeo = makeRoundedBox(0.065, L.plankH + 0.028, 0.048, 0.012, 1, 2.4);
    const deckMeshes = [];

    for (let i = 0; i < plankCount; i++) {
        const pz = -L.spanHalfZ + (i + 0.5) * plankStep;
        const py = evalDeckY(pz);
        const pitch = evalDeckPitch(pz);
        const tiltZ = (rand() - 0.5) * 0.042;
        const yawY = (rand() - 0.5) * 0.036;
        const plankMat = i % 3 === 0 ? matWoodDark : matWood;

        const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, plankMat);
        plank.position.set((rand() - 0.5) * 0.025, py - L.plankH * 0.5, pz);
        plank.rotation.set(pitch, yawY, tiltZ);
        animGroup.add(plank);
        deckMeshes.push(plank);

        for (const sgn of [-1, 1]) {
            const lash = makeMesh(`plank_lashing_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, lashGeo, matRope, false);
            lash.position.set(sgn * (L.plankW * 0.5 - 0.16), py - L.plankH * 0.5, pz);
            lash.rotation.set(pitch, yawY, tiltZ);
            animGroup.add(lash);
        }
    }
    plankGeo.dispose(); lashGeo.dispose();

    // 5. Continuous Catenary Suspension Cables & Vertical Dropper Ropes
    const cableSamples = 14;
    const railColliders = { l: [], r: [] };

    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        const deckCableX = sgn * (L.plankW * 0.5 - 0.16);
        const railCableX = sgn * L.postX;

        const underPts = [];
        const handPts = [];
        const midPts = [];

        for (let i = 0; i <= cableSamples; i++) {
            const t = i / cableSamples;
            const zDeck = -L.spanHalfZ - 0.12 + t * ((L.spanHalfZ + 0.12) * 2);
            underPts.push([deckCableX, evalDeckY(zDeck) - L.plankH - 0.012, zDeck]);

            const zRail = -L.postZ + t * (L.postZ * 2);
            handPts.push([railCableX, evalHandrailY(zRail), zRail]);
            midPts.push([railCableX - sgn * 0.08, evalMidRailY(zRail), zRail]);
        }

        const underCable = markNamedPart(makeMesh(`under_cable_${sTag}`, makeTaperedTube(underPts, L.rRopeMain * 0.88, 16, 7), matRope));
        animGroup.add(underCable);

        const handCable = markNamedPart(makeMesh(`handrail_cable_${sTag}`, makeTaperedTube(handPts, L.rRopeMain, 16, 7), matRope));
        animGroup.add(handCable);
        railColliders[sTag].push(handCable);

        const midCable = markNamedPart(makeMesh(`midrail_cable_${sTag}`, makeTaperedTube(midPts, L.rRopeMid, 14, 6), matRope));
        animGroup.add(midCable);
        railColliders[sTag].push(midCable);

        // Vertical rope droppers tying handrail -> mid-rail -> deck edge
        const dropperCount = Math.max(5, Math.floor(plankCount * 0.42));
        const knotGeo = makeRoundedBox(0.068, 0.058, 0.068, 0.018, 1, 2.2);
        for (let d = 0; d < dropperCount; d++) {
            const dz = -L.spanHalfZ * 0.84 + (d / (dropperCount - 1)) * (L.spanHalfZ * 1.68);
            const topY = evalHandrailY(dz);
            const botY = evalDeckY(dz) - L.plankH * 0.6;
            const dropper = makeStrutBetween(
                `rope_dropper_${sTag}_${d + 1}`,
                [railCableX, topY, dz],
                [deckCableX, botY, dz],
                L.rRopeDrop,
                matRope,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            railColliders[sTag].push(dropper);

            const knot = makeMesh(`dropper_knot_${sTag}_${d + 1}`, knotGeo, matRope, false);
            knot.position.set(railCableX, topY, dz);
            animGroup.add(knot);
        }
        knotGeo.dispose();
    }

    // 6. Modular Snap Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(entryAbutGroup, { name: 'col_abutment_entry', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(exitAbutGroup, { name: 'col_abutment_exit', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(deckMeshes, { name: 'col_bridge_span', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(railColliders.l, { name: 'col_rail_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(railColliders.r, { name: 'col_rail_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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