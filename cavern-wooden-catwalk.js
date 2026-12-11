// Asset: cavern_wooden_catwalk | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular cavern timber catwalk with trestle braces, selectable railings, and hanging mine lantern.
// Strict x in [-1.000, +1.000] flush mating stringers, zero floating parts, and multi-tier wood/stone/iron/brass PBR.

export const meta = {
    id: 'cavern_wooden_catwalk',
    name: 'Cavern Wooden Catwalk',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_catwalk', 'elevated_platform'],
    sceneTags: ['cave', 'cavern', 'mine', 'mining', 'catwalk', 'wooden', 'bridge', 'modular', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'timber_mine', options: ['timber_mine', 'damp_lichen', 'iron_deep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.8, max: 1.8, step: 0.2 },
        plankCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 1 },
        railingStyle: { type: 'select', group: 'structure', default: 'timber_rail', options: ['timber_rail', 'rope_rail', 'open_bridge'] },
        hasMineLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Timber Mine Catwalk',
            values: { colorway: 'timber_mine', accentColor: '', deckHeight: 1.2, plankCount: 8, railingStyle: 'timber_rail', hasMineLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Plankway',
            values: { colorway: 'timber_mine', accentColor: '', deckHeight: 0.8, plankCount: 6, railingStyle: 'open_bridge', hasMineLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'High Deep-Mine Span',
            values: { colorway: 'iron_deep', accentColor: '', deckHeight: 1.8, plankCount: 10, railingStyle: 'timber_rail', hasMineLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Cavern Rope Walk',
            values: { colorway: 'damp_lichen', accentColor: '#FF9E2C', deckHeight: 1.2, plankCount: 8, railingStyle: 'rope_rail', hasMineLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Rope Catwalk',
            values: { colorway: 'damp_lichen', accentColor: '#00E5FF', deckHeight: 1.4, plankCount: 7, railingStyle: 'rope_rail', hasMineLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['mine_support_arch_2m', 'cavern_crystal_cluster', 'mining_ore_crate', 'wooden_mine_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_mine', 'damp_lichen', 'iron_deep'], 'timber_mine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 0.8, 1.8, 1.2);
    const plankCount = clampInt(options.plankCount, 6, 10, 8);
    const railingStyle = pick(options.railingStyle, ['timber_rail', 'rope_rail', 'open_bridge'], 'timber_rail');
    const hasMineLantern = options.hasMineLantern !== undefined ? Boolean(options.hasMineLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, plankCount, railingStyle, hasMineLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        timber_mine: {
            wood: '#9C6B3F',
            darkWood: '#6E4726',
            stone: '#6D747E',
            iron: '#3A414A',
            brass: '#D4A24C',
            rope: '#C9AA79',
            glow: '#FF9E2C',
            hazard: '#E5A823'
        },
        damp_lichen: {
            wood: '#7A6B52',
            darkWood: '#4E4638',
            stone: '#56645C',
            iron: '#323A3E',
            brass: '#B89452',
            rope: '#A99C7C',
            glow: '#FF9E2C',
            hazard: '#63B876'
        },
        iron_deep: {
            wood: '#6D5442',
            darkWood: '#46362C',
            stone: '#4E535D',
            iron: '#2E343D',
            brass: '#C99642',
            rope: '#B49A74',
            glow: '#00E5FF',
            hazard: '#E07A2F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.timber_mine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasRailings = railingStyle !== 'open_bridge';
    const railH = hasRailings ? 0.92 : (hasMineLantern ? 1.12 : 0.24);

    const L = strictLayout({
        spanW: 2.0,
        deckD: 1.24,
        deckHeight,
        plankCount,
        plankH: 0.056,
        beamH: 0.145,
        beamThick: 0.11,
        bearerH: 0.125,
        bearerThick: 0.12,
        footingH: 0.14,
        legW: 0.125,
        postX: 0.72,
        legZ: 0.47,
        railZ: 0.565,
        railH,
        totalH: deckHeight + railH,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_catwalk_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matDarkWood = makeMat('mat_catwalk_dark_wood', 'wood_natural', {
        color: pal.darkWood,
        roughness: 0.78,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matStone = makeMat('mat_catwalk_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        aoYRange: [0, L.footingH * 1.4]
    });
    const matIron = makeMat('mat_catwalk_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_catwalk_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_catwalk_rope', 'cloth_accent', {
        color: pal.rope,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_catwalk_glass', 'glass_clear', {
        color: '#BCE8F8',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_catwalk_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_catwalk_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = pal.hazard;
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(28 + i * 24, 30, 12, 16);
            ctx.fillRect(w - 40 - i * 24, h - 46, 12, 16);
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MINE-04', w * 0.5, h * 0.5 + 2, w - 56);
    }, { width: 256, height: 128, roughness: 0.64, metalness: 0.12, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_mine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_catwalk_wood) matByName.mat_catwalk_wood.color.set(p.wood);
        if (matByName.mat_catwalk_dark_wood) matByName.mat_catwalk_dark_wood.color.set(p.darkWood);
        if (matByName.mat_catwalk_stone) matByName.mat_catwalk_stone.color.set(p.stone);
        if (matByName.mat_catwalk_iron) matByName.mat_catwalk_iron.color.set(p.iron);
        if (matByName.mat_catwalk_brass) matByName.mat_catwalk_brass.color.set(p.brass);
        if (matByName.mat_catwalk_rope) matByName.mat_catwalk_rope.color.set(p.rope);
        if (matByName.mat_catwalk_glow) {
            matByName.mat_catwalk_glow.color.set(g);
            setDayEmissive(matByName.mat_catwalk_glow, g, 0.35);
            setNightEmissive(matByName.mat_catwalk_glow, g, 1.65);
        }
    });

    // 1. Primary Structural Stringers (exact 2.000m flush mating on X)
    const stringerY = L.deckHeight - L.plankH - L.beamH * 0.5 + 0.008;
    const stringerZ = L.deckD * 0.5 - L.beamThick * 0.5 - 0.045;
    const stringerGeo = makeRoundedBox(L.spanW, L.beamH, L.beamThick, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });

    const stringerFront = markNamedPart(makeMesh('catwalk_stringer_front', stringerGeo, matDarkWood));
    stringerFront.position.set(0, stringerY, stringerZ);
    animGroup.add(stringerFront);

    const stringerBack = markNamedPart(makeMesh('catwalk_stringer_back', stringerGeo, matDarkWood));
    stringerBack.position.set(0, stringerY, -stringerZ);
    animGroup.add(stringerBack);
    stringerGeo.dispose();

    const spineGeo = makeRoundedBox(L.spanW, L.beamH * 0.84, L.beamThick * 0.82, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const spineBeam = markNamedPart(makeMesh('catwalk_center_joist', spineGeo, matDarkWood));
    spineBeam.position.set(0, stringerY + L.beamH * 0.08, 0);
    animGroup.add(spineBeam);
    spineGeo.dispose();

    mountSurfaceDecal('catwalk_hazard_plate', stringerFront, matStencil, [0.34, 0.11], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0.22, 0],
        conformToSurface: 'auto'
    });

    // 2. Transverse Cross-Bearers, Trestle Legs, Stone Footings & Knee Braces
    const bearerY = stringerY - L.beamH * 0.5 - L.bearerH * 0.5 + 0.014;
    const bearerGeo = makeRoundedBox(L.bearerThick, L.bearerH, L.deckD - 0.06, 0.014, 1, L.smooth);
    const footingGeo = makeFaceted(makeRoundedBox(0.24, L.footingH, 0.24, 0.032, { segments: 1, smoothness: 2.2, taper: 0.76 }));
    const legTopY = bearerY - L.bearerH * 0.5 + 0.024;
    const legBotY = L.footingH - 0.032;
    const legH = Math.max(0.22, legTopY - legBotY);
    const legGeo = makeRoundedBox(L.legW, legH, L.legW, 0.016, 1, L.smooth);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.036, 0.16, 0.024, 0.006, 1, 2.6));
    const rBolt = 0.016;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const lashingGeo = new THREE.TorusGeometry(0.082, 0.018, 6, 12);
    lashingGeo.rotateX(Math.PI * 0.5);

    const braceLowY = legBotY + legH * 0.28;
    const braceHighY = stringerY - L.beamH * 0.35;

    for (const sgnX of [-1, 1]) {
        const sideX = sgnX > 0 ? 'l' : 'r';
        const px = sgnX * L.postX;

        const bearer = markNamedPart(makeMesh(`trestle_bearer_${sideX}`, bearerGeo, matDarkWood));
        bearer.position.set(px, bearerY, 0);
        animGroup.add(bearer);

        for (const sgnZ of [-1, 1]) {
            const sideZ = sgnZ > 0 ? 'f' : 'b';
            const pz = sgnZ * L.legZ;

            const footing = makeMesh(`stone_footing_${sideX}_${sideZ}`, footingGeo, matStone);
            footing.position.set(px, L.footingH * 0.5, pz);
            footing.rotation.y = (rand() - 0.5) * 0.22;
            animGroup.add(footing);

            const leg = markNamedPart(makeMesh(`trestle_leg_${sideX}_${sideZ}`, legGeo, matDarkWood));
            leg.position.set(px, legBotY + legH * 0.5, pz);
            animGroup.add(leg);

            const bracket = makeMesh(`iron_gusset_${sideX}_${sideZ}`, bracketGeo, matIron);
            bracket.position.set(px, bearerY + 0.02, pz + sgnZ * (L.legW * 0.5 + 0.008));
            animGroup.add(bracket);

            for (const byOff of [-0.042, 0.042]) {
                const bolt = makeMesh(`gusset_bolt_${sideX}_${sideZ}_${byOff > 0 ? 't' : 'b'}`, boltGeo, matIron);
                bolt.position.set(px, bearerY + 0.02 + byOff, pz + sgnZ * (L.legW * 0.5 + 0.022));
                animGroup.add(bolt);
            }

            const lashing = makeMesh(`rope_lashing_${sideX}_${sideZ}`, lashingGeo, matRope);
            lashing.position.set(px, legTopY - 0.06, pz);
            animGroup.add(lashing);

            // Longitudinal diagonal knee brace from leg up to stringer
            makeStrutBetween(
                `knee_brace_${sideX}_${sideZ}`,
                [px, braceLowY, pz],
                [sgnX * 0.34, braceHighY, sgnZ * stringerZ],
                0.036,
                matWood,
                { embed: 0.024, radialSeg: 6, parent: animGroup }
            );
        }

        // Transverse X-bracing between front & back legs (offset in X to prevent coplanar Z-fighting)
        makeStrutBetween(
            `trestle_xbrace_${sideX}_a`,
            [px - 0.02, legBotY + legH * 0.16, L.legZ],
            [px - 0.02, legTopY - 0.04, -L.legZ],
            0.032,
            matWood,
            { embed: 0.024, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            `trestle_xbrace_${sideX}_b`,
            [px + 0.02, legBotY + legH * 0.16, -L.legZ],
            [px + 0.02, legTopY - 0.04, L.legZ],
            0.032,
            matWood,
            { embed: 0.024, radialSeg: 6, parent: animGroup }
        );
    }

    bearerGeo.dispose();
    footingGeo.dispose();
    legGeo.dispose();
    bracketGeo.dispose();
    boltGeo.dispose();
    lashingGeo.dispose();

    // 3. Planked Walkway Deck & Continuous Toe-Kick Curbs
    const usableSpan = 1.96;
    const pitchX = usableSpan / L.plankCount;
    const plankW = pitchX * 0.84;

    for (let i = 0; i < L.plankCount; i++) {
        const px = -usableSpan * 0.5 + pitchX * (i + 0.5);
        const lenJitter = (rand() - 0.5) * 0.036;
        const thickJitter = (rand() - 0.5) * 0.008;
        const pGeo = makeRoundedBox(plankW, L.plankH + thickJitter, L.deckD - 0.02 + lenJitter, 0.011, 1, L.smooth);
        const pMat = (i % 3 === 1) ? matDarkWood : matWood;
        const plank = markNamedPart(makeMesh(`deck_plank_${i + 1}`, pGeo, pMat));
        plank.position.set(px, L.deckHeight - L.plankH * 0.5 + thickJitter * 0.5, (rand() - 0.5) * 0.014);
        plank.rotation.set((rand() - 0.5) * 0.018, (rand() - 0.5) * 0.022, (rand() - 0.5) * 0.024);
        animGroup.add(plank);
        pGeo.dispose();
    }

    // Flush 2.000m side toe-kick curbs
    const curbGeo = makeRoundedBox(L.spanW, 0.058, 0.056, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgnZ of [-1, 1]) {
        const curb = markNamedPart(makeMesh(`deck_curb_${sgnZ > 0 ? 'f' : 'b'}`, curbGeo, matDarkWood));
        curb.position.set(0, L.deckHeight + 0.022, sgnZ * (L.deckD * 0.5 - 0.038));
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 4. Railing System (timber_rail | rope_rail | open_bridge)
    const postH = 0.94;
    const postBotY = L.deckHeight - 0.05;
    const postTopY = postBotY + postH;

    if (hasRailings) {
        const postGeo = makeRoundedBox(0.088, postH, 0.088, 0.014, 1, L.smooth);
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106, 0.032, 0.106, 0.008, 1, 2.6));
        const eyeGeo = new THREE.TorusGeometry(0.026, 0.008, 6, 10);

        for (const sgnX of [-1, 1]) {
            const sideX = sgnX > 0 ? 'l' : 'r';
            for (const sgnZ of [-1, 1]) {
                const sideZ = sgnZ > 0 ? 'f' : 'b';
                const post = markNamedPart(makeMesh(`rail_post_${sideX}_${sideZ}`, postGeo, matDarkWood));
                post.position.set(sgnX * L.postX, postBotY + postH * 0.5, sgnZ * L.railZ);
                animGroup.add(post);

                const cap = makeMesh(`rail_cap_${sideX}_${sideZ}`, capGeo, matIron);
                cap.position.set(sgnX * L.postX, postTopY + 0.008, sgnZ * L.railZ);
                animGroup.add(cap);

                if (railingStyle === 'rope_rail') {
                    for (const [ri, ry] of [[1, L.deckHeight + 0.44], [2, L.deckHeight + 0.80]]) {
                        const eye = makeMesh(`rope_eye_${sideX}_${sideZ}_${ri}`, eyeGeo, matIron);
                        eye.position.set(sgnX * L.postX, ry, sgnZ * (L.railZ - sgnZ * 0.05));
                        animGroup.add(eye);
                    }
                }
            }
        }
        postGeo.dispose();
        capGeo.dispose();
        eyeGeo.dispose();

        if (railingStyle === 'timber_rail') {
            const topRailGeo = makeRoundedBox(L.spanW, 0.068, 0.096, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
            const midRailGeo = makeRoundedBox(L.spanW, 0.052, 0.048, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });

            for (const sgnZ of [-1, 1]) {
                const sideZ = sgnZ > 0 ? 'f' : 'b';
                const topRail = markNamedPart(makeMesh(`timber_handrail_${sideZ}`, topRailGeo, matWood));
                topRail.position.set(0, L.deckHeight + 0.86, sgnZ * L.railZ);
                animGroup.add(topRail);

                const midRail = markNamedPart(makeMesh(`timber_midrail_${sideZ}`, midRailGeo, matWood));
                midRail.position.set(0, L.deckHeight + 0.46, sgnZ * L.railZ);
                animGroup.add(midRail);

                // Diagonal timber baluster strut inside the bay
                makeStrutBetween(
                    `rail_diag_${sideZ}`,
                    [-L.postX + 0.03, L.deckHeight + 0.06, sgnZ * L.railZ],
                    [L.postX - 0.03, L.deckHeight + 0.82, sgnZ * L.railZ],
                    0.026,
                    matWood,
                    { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }
            topRailGeo.dispose();
            midRailGeo.dispose();
        } else {
            // Catenary hemp rope rails matching seamlessly at x = ±1.000
            const rRope = 0.022;
            for (const sgnZ of [-1, 1]) {
                const sideZ = sgnZ > 0 ? 'f' : 'b';
                const rz = sgnZ * (L.railZ - sgnZ * 0.042);
                for (const [ri, baseY, sag] of [[1, L.deckHeight + 0.80, 0.10], [2, L.deckHeight + 0.44, 0.075]]) {
                    const pts = [
                        [-1.0, baseY - sag * 0.45, rz],
                        [-L.postX, baseY, rz],
                        [-0.36, baseY - sag * 0.72, rz],
                        [0.0, baseY - sag, rz],
                        [0.36, baseY - sag * 0.72, rz],
                        [L.postX, baseY, rz],
                        [1.0, baseY - sag * 0.45, rz]
                    ];
                    const ropeGeo = makeTaperedTube(pts, rRope, 14, 7, { capEnds: true });
                    const ropeMesh = markNamedPart(makeMesh(`rope_rail_${sideZ}_${ri}`, ropeGeo, matRope));
                    animGroup.add(ropeMesh);
                    ropeGeo.dispose();
                }
            }
        }
    } else {
        // Low chunky timber-and-iron tie-down bollards for open_bridge silhouette
        const bollardGeo = makeRoundedBox(0.11, 0.24, 0.11, 0.018, 1, L.smooth);
        const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.126, 0.032, 0.126, 0.008, 1, 2.6));
        for (const sgnX of [-1, 1]) {
            const sideX = sgnX > 0 ? 'l' : 'r';
            for (const sgnZ of [-1, 1]) {
                const sideZ = sgnZ > 0 ? 'f' : 'b';
                const bPost = makeMesh(`open_bollard_${sideX}_${sideZ}`, bollardGeo, matDarkWood);
                bPost.position.set(sgnX * L.postX, L.deckHeight + 0.08, sgnZ * L.railZ);
                animGroup.add(bPost);

                const bCap = makeMesh(`open_bollard_cap_${sideX}_${sideZ}`, bollardCapGeo, matIron);
                bCap.position.set(sgnX * L.postX, L.deckHeight + 0.20, sgnZ * L.railZ);
                animGroup.add(bCap);
            }
        }
        bollardGeo.dispose();
        bollardCapGeo.dispose();
    }

    // 5. Hero Asymmetric Focal Accent: Hanging Cavern Mine Lantern
    if (hasMineLantern) {
        const lanX = -L.postX;
        const lanZ = L.railZ;
        let jibBaseY = postTopY - 0.08;

        if (!hasRailings) {
            const lpH = 1.14;
            const lpGeo = makeRoundedBox(0.092, lpH, 0.092, 0.014, 1, L.smooth);
            const lp = markNamedPart(makeMesh('lantern_support_post', lpGeo, matDarkWood));
            lp.position.set(lanX, L.deckHeight - 0.05 + lpH * 0.5, lanZ);
            animGroup.add(lp);
            lpGeo.dispose();
            jibBaseY = L.deckHeight + lpH - 0.12;
        }

        const hookX = lanX + 0.24;
        const hookY = jibBaseY + 0.14;
        const jibPts = [
            [lanX, jibBaseY - 0.02, lanZ],
            [lanX + 0.08, jibBaseY + 0.14, lanZ],
            [hookX, hookY, lanZ],
            [hookX + 0.02, hookY - 0.05, lanZ]
        ];
        const jibGeo = makeTaperedTube(jibPts, 0.015, 10, 6, { capEnds: true });
        const jibArm = markNamedPart(makeMesh('lantern_jib_arm', jibGeo, matIron));
        animGroup.add(jibArm);
        jibGeo.dispose();

        const lanCenterY = hookY - 0.21;
        const ringGeo = new THREE.TorusGeometry(0.024, 0.006, 6, 10);
        const lanRing = makeMesh('lantern_hang_ring', ringGeo, matIron);
        lanRing.position.set(hookX, hookY - 0.068, lanZ);
        animGroup.add(lanRing);
        ringGeo.dispose();

        const hoodGeo = makeLatheProfile([
            [0.0, 0.09], [0.028, 0.086], [0.052, 0.055], [0.096, 0.018], [0.096, 0.0], [0.0, 0.0]
        ], 10);
        const lanHood = markNamedPart(makeMesh('mine_lantern_hood', hoodGeo, matBrass));
        lanHood.position.set(hookX, lanCenterY + 0.068, lanZ);
        animGroup.add(lanHood);
        hoodGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0.0, 0.0], [0.072, 0.0], [0.082, 0.022], [0.068, 0.048], [0.0, 0.048]
        ], 10);
        const lanBase = makeMesh('mine_lantern_base', baseGeo, matBrass);
        lanBase.position.set(hookX, lanCenterY - 0.115, lanZ);
        animGroup.add(lanBase);
        baseGeo.dispose();

        const glassGeo = new THREE.CylinderGeometry(0.062, 0.056, 0.138, 10);
        const lanGlass = markNamedPart(makeMesh('mine_lantern_glass', glassGeo, matGlass, false));
        lanGlass.position.set(hookX, lanCenterY, lanZ);
        animGroup.add(lanGlass);
        glassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));
        const lanCore = markNamedPart(makeMesh('mine_lantern_core', coreGeo, matGlow, false));
        lanCore.position.set(hookX, lanCenterY - 0.006, lanZ);
        animGroup.add(lanCore);
        coreGeo.dispose();

        const cageStrutGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.152, 6);
        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
            const guard = makeMesh(`lantern_guard_${ci + 1}`, cageStrutGeo, matBrass);
            guard.position.set(hookX + Math.cos(ang) * 0.072, lanCenterY, lanZ + Math.sin(ang) * 0.072);
            animGroup.add(guard);
        }
        cageStrutGeo.dispose();
    }

    // 6. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_catwalk'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_catwalk'] });
    addSocket('top_stack', animGroup, [0, L.deckHeight, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const deckColHalfY = (L.plankH + L.beamH) * 0.5;
    addCollider({
        name: 'col_catwalk_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckHeight - deckColHalfY, 0],
        halfExtents: [1.0, deckColHalfY, L.deckD * 0.5],
        layer: 'architecture'
    });

    const underH = Math.max(0.2, L.deckHeight - deckColHalfY * 2);
    addCollider({
        name: 'col_catwalk_trestle',
        type: 'box',
        parentNode: animGroup,
        center: [0, underH * 0.5, 0],
        halfExtents: [0.84, underH * 0.5, L.legZ + 0.12],
        layer: 'architecture'
    });

    if (hasRailings) {
        for (const sgnZ of [-1, 1]) {
            addCollider({
                name: `col_catwalk_rail_${sgnZ > 0 ? 'f' : 'b'}`,
                type: 'box',
                parentNode: animGroup,
                center: [0, L.deckHeight + 0.46, sgnZ * L.railZ],
                halfExtents: [1.0, 0.46, 0.06],
                layer: 'architecture'
            });
        }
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