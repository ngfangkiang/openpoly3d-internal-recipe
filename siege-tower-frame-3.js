// Asset: siege_tower_frame | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'siege_tower_frame',
    name: 'Siege Tower Frame',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['siege_engine', 'hinged_drawbridge', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['medieval', 'siege', 'tower', 'timber', 'frame', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_citadel', 'crusader_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasShieldMantlet: { type: 'boolean', group: 'structure', default: true },
        drawbridgeOpen: { type: 'number', group: 'state', default: 0.15, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Belfry', values: { colorway: 'royal_oak', accentColor: '', tiers: 3, hasShieldMantlet: true, drawbridgeOpen: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Timber Frame', values: { colorway: 'crusader_pine', accentColor: '', tiers: 2, hasShieldMantlet: false, drawbridgeOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Tower', values: { colorway: 'iron_citadel', accentColor: '', tiers: 3, hasShieldMantlet: true, drawbridgeOpen: 0.35, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Siege Assault', values: { colorway: 'iron_citadel', accentColor: '#FF9E2C', tiers: 3, hasShieldMantlet: true, drawbridgeOpen: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low Assault Ramp', values: { colorway: 'crusader_pine', accentColor: '#D4A24C', tiers: 2, hasShieldMantlet: true, drawbridgeOpen: 0.85, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_battering_ram', 'medieval_trebuchet', 'castle_curtain_wall', 'medieval_siege_mantlet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_citadel', 'crusader_pine'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 2, 3, 3);
    const hasShieldMantlet = options.hasShieldMantlet !== undefined ? Boolean(options.hasShieldMantlet) : true;
    const drawbridgeOpen = clamp(options.drawbridgeOpen, 0, 1, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tiers, hasShieldMantlet, drawbridgeOpen, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#6A4424', iron: '#3A414A', brass: '#D4A24C', banner: '#C93B4B', earth: '#776D62', ember: '#FF9E2C' },
        iron_citadel: { wood: '#7C583A', woodDark: '#4D3522', iron: '#323842', brass: '#C79A4A', banner: '#2F6FD6', earth: '#676C74', ember: '#FF8A2B' },
        crusader_pine: { wood: '#AE7D4B', woodDark: '#754F2B', iron: '#434952', brass: '#DFB152', banner: '#3B8C5A', earth: '#807563', ember: '#FFB338' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S, tiers, hasShieldMantlet, drawbridgeOpen,
        plinthW: 3.65 * S, plinthH: 0.16 * S, plinthD: 4.15 * S,
        trackH: 0.08 * S, trackW: 0.44 * S, trackX: 1.24 * S,
        rWheel: 0.54 * S, wheelW: 0.24 * S, rAxle: 0.10 * S,
        axleZ: 1.12 * S, wheelX: 1.24 * S,
        chassisW: 2.38 * S, chassisD: 2.86 * S, chassisH: 0.24 * S,
        baseSpanX: 2.24 * S, baseSpanZ: 2.48 * S,
        topSpanX: 1.72 * S, topSpanZ: 1.88 * S,
        tierH: 1.48 * S, postW: 0.20 * S, girtW: 0.16 * S, braceW: 0.11 * S,
        parapetH: 0.88 * S, bridgeW: 1.56 * S, bridgeH: 1.76 * S, bridgeT: 0.12 * S
    });

    const wheelCenterY = L.plinthH + L.trackH + L.rWheel - 0.018 * S;
    const chassisY = wheelCenterY + L.rAxle * 0.5 + L.chassisH * 0.5;
    const frameBaseY = chassisY + L.chassisH * 0.5 - 0.02 * S;
    const totalFrameH = L.tiers * L.tierH;
    const topDeckY = frameBaseY + totalFrameH;

    const matEarth = makeMat('mat_siege_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02 });
    const matWood = makeMat('mat_siege_oak', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matWoodDark = makeMat('mat_siege_dark_wood', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matWheelWood = makeMat('mat_siege_wheel_wood', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_y' });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matWheelIron = makeMat('mat_siege_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_siege_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_siege_banner', 'cloth_accent', { color: pal.banner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRope = makeMat('mat_siege_rope', 'secondary_trim', { color: '#C8AE82', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25, nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_siege_earth) matByName.mat_siege_earth.color.set(p.earth);
        if (matByName.mat_siege_oak) matByName.mat_siege_oak.color.set(p.wood);
        if (matByName.mat_siege_dark_wood) matByName.mat_siege_dark_wood.color.set(p.woodDark);
        if (matByName.mat_siege_wheel_wood) matByName.mat_siege_wheel_wood.color.set(p.woodDark);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_wheel_iron) matByName.mat_siege_wheel_iron.color.set(p.iron);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_banner) matByName.mat_siege_banner.color.set(p.banner);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(eHex);
            setDayEmissive(matByName.mat_siege_ember, eHex, 0.25);
            setNightEmissive(matByName.mat_siege_ember, eHex, 1.55);
        }
    });

    const upVec = new THREE.Vector3(0, 1, 0);
    const addTimberBeam = (name, pA, pB, thickX, thickZ, mat, parentNode = animGroup, embed = 0.03 * S) => {
        const vA = new THREE.Vector3(pA[0], pA[1], pA[2]);
        const vB = new THREE.Vector3(pB[0], pB[1], pB[2]);
        const dir = new THREE.Vector3().subVectors(vB, vA);
        const len = dir.length();
        const mid = new THREE.Vector3().addVectors(vA, vB).multiplyScalar(0.5);
        const geo = bakeConvexEdgeHighlight(makeRoundedBox(thickX, len + embed * 2, thickZ, Math.min(thickX, thickZ) * 0.16, 1, 2.5));
        const mesh = makeMesh(name, geo, mat);
        mesh.position.copy(mid);
        mesh.quaternion.setFromUnitVectors(upVec, dir.normalize());
        parentNode.add(mesh);
        return mesh;
    };

    const spanAtT = (t) => ({
        hx: (L.baseSpanX + (L.topSpanX - L.baseSpanX) * t) * 0.5,
        hz: (L.baseSpanZ + (L.topSpanZ - L.baseSpanZ) * t) * 0.5
    });

    const plinth = markNamedPart(makeMesh('siege_ground_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const trackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackW, L.trackH, L.plinthD - 0.36 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const tr = makeMesh(`siege_wheel_track_${sx > 0 ? 'l' : 'r'}`, trackGeo, matWoodDark);
        tr.position.set(sx * L.trackX, L.plinthH + L.trackH * 0.5 - 0.01 * S, 0);
        animGroup.add(tr);
    }
    trackGeo.dispose();

    const wheelCoreGeo = makeLatheProfile([
        [0, -L.wheelW * 0.44], [L.rWheel * 0.88, -L.wheelW * 0.44],
        [L.rWheel * 0.88, L.wheelW * 0.44], [0, L.wheelW * 0.44]
    ], 16);
    const wheelRimGeo = makeLatheProfile([
        [0, -L.wheelW * 0.50], [L.rWheel * 0.86, -L.wheelW * 0.50],
        [L.rWheel, -L.wheelW * 0.46], [L.rWheel, L.wheelW * 0.46],
        [L.rWheel * 0.86, L.wheelW * 0.50], [0, L.wheelW * 0.50]
    ], 18);
    const wheelHubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.68], [L.rAxle * 1.45, -L.wheelW * 0.68],
        [L.rAxle * 1.65, -L.wheelW * 0.50], [L.rAxle * 1.65, L.wheelW * 0.50],
        [L.rAxle * 1.45, L.wheelW * 0.68], [0, L.wheelW * 0.68]
    ], 14);
    const spokeGeo = makeRoundedBox(L.wheelW * 0.96, L.rWheel * 1.62, 0.10 * S, 0.02 * S, 1, 2.5);

    for (const [wTag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const wx = sx * L.wheelX;
        const wz = sz * L.axleZ;
        const wCore = markNamedPart(makeMesh(`siege_wheel_${wTag}`, wheelCoreGeo, matWheelWood));
        wCore.position.set(wx, wheelCenterY, wz);
        wCore.rotation.z = Math.PI * 0.5;
        const wRim = makeMesh(`siege_wheel_rim_${wTag}`, wheelRimGeo, matWheelIron);
        wRim.position.set(wx, wheelCenterY, wz);
        wRim.rotation.z = Math.PI * 0.5;
        const wHub = makeMesh(`siege_wheel_hub_${wTag}`, wheelHubGeo, matWheelIron);
        wHub.position.set(wx, wheelCenterY, wz);
        wHub.rotation.z = Math.PI * 0.5;
        const sp1 = makeMesh(`siege_wheel_spoke_a_${wTag}`, spokeGeo, matWood);
        sp1.position.set(wx, wheelCenterY, wz);
        const sp2 = makeMesh(`siege_wheel_spoke_b_${wTag}`, spokeGeo, matWood);
        sp2.position.set(wx, wheelCenterY, wz);
        sp2.rotation.x = Math.PI * 0.5;
        animGroup.add(wCore, wRim, wHub, sp1, sp2);
    }
    wheelCoreGeo.dispose(); wheelRimGeo.dispose(); wheelHubGeo.dispose(); spokeGeo.dispose();

    for (const [aTag, sz] of [['front', 1], ['rear', -1]]) {
        makeStrutBetween(`siege_axle_${aTag}`, [-L.wheelX - 0.16 * S, wheelCenterY, sz * L.axleZ], [L.wheelX + 0.16 * S, wheelCenterY, sz * L.axleZ], L.rAxle, matWoodDark, { parent: animGroup, radialSeg: 10, embed: 0.02 * S });
    }

    const chockGeo = makeRoundedBox(0.32 * S, 0.16 * S, 0.24 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const ch = makeMesh(`siege_wheel_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matWood);
        ch.position.set(sx * L.wheelX, L.plinthH + L.trackH + 0.06 * S, -L.axleZ - L.rWheel - 0.06 * S);
        ch.rotation.x = 0.24;
        animGroup.add(ch);
    }
    chockGeo.dispose();

    const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.chassisH, L.chassisD + 0.34 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const sill = markNamedPart(makeMesh(`chassis_sill_${sx > 0 ? 'l' : 'r'}`, sideSillGeo, matWoodDark));
        sill.position.set(sx * (L.baseSpanX * 0.5), chassisY, 0);
        animGroup.add(sill);
    }
    sideSillGeo.dispose();

    const crossSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.24 * S, L.chassisH * 0.88, 0.22 * S, 0.03 * S, 1, 2.5));
    for (const [ci, cz] of [[1, L.baseSpanZ * 0.5], [2, 0], [3, -L.baseSpanZ * 0.5]]) {
        const cs = makeMesh(`chassis_cross_${ci}`, crossSillGeo, matWood);
        cs.position.set(0, chassisY + 0.015 * S, cz);
        animGroup.add(cs);
    }
    crossSillGeo.dispose();

    const baseDeck = markNamedPart(makeMesh('siege_base_deck', makeRoundedBox(L.baseSpanX - 0.14 * S, 0.10 * S, L.baseSpanZ - 0.12 * S, 0.02 * S, 1, 2.5), matWood));
    baseDeck.position.set(0, frameBaseY + 0.03 * S, 0);
    animGroup.add(baseDeck);

    for (const [cTag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const pBot = [sx * L.baseSpanX * 0.5, frameBaseY, sz * L.baseSpanZ * 0.5];
        const pTop = [sx * L.topSpanX * 0.5, topDeckY + L.parapetH * 0.92, sz * L.topSpanZ * 0.5];
        markNamedPart(addTimberBeam(`frame_corner_post_${cTag}`, pBot, pTop, L.postW, L.postW, matWoodDark, animGroup, 0.04 * S));
    }

    const boltGeo = makeRoundedBox(0.06 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.4);
    for (let ti = 1; ti <= L.tiers; ti++) {
        const t0 = (ti - 1) / L.tiers;
        const t1 = ti / L.tiers;
        const y0 = frameBaseY + (ti - 1) * L.tierH;
        const y1 = frameBaseY + ti * L.tierH;
        const s0 = spanAtT(t0);
        const s1 = spanAtT(t1);

        addTimberBeam(`tier_${ti}_girt_front`, [-s1.hx, y1, s1.hz], [s1.hx, y1, s1.hz], L.girtW, L.girtW, matWood);
        addTimberBeam(`tier_${ti}_girt_back`, [-s1.hx, y1, -s1.hz], [s1.hx, y1, -s1.hz], L.girtW, L.girtW, matWood);
        addTimberBeam(`tier_${ti}_girt_left`, [s1.hx, y1, -s1.hz], [s1.hx, y1, s1.hz], L.girtW, L.girtW, matWood);
        addTimberBeam(`tier_${ti}_girt_right`, [-s1.hx, y1, -s1.hz], [-s1.hx, y1, s1.hz], L.girtW, L.girtW, matWood);

        const deckW = s1.hx * 2 - 0.14 * S;
        const deckD = s1.hz * 2 - 0.14 * S;
        const deck = markNamedPart(makeMesh(`tier_${ti}_deck`, makeRoundedBox(deckW, 0.10 * S, deckD, 0.02 * S, 1, 2.5), matWood));
        deck.position.set(0, y1 + 0.02 * S, 0);
        animGroup.add(deck);

        for (const sx of [-1, 1]) {
            const xOffA = sx * 0.014 * S;
            const xOffB = -sx * 0.014 * S;
            addTimberBeam(`tier_${ti}_xbrace_${sx > 0 ? 'l' : 'r'}_a`, [sx * s0.hx + xOffA, y0 + 0.08 * S, -s0.hz + 0.06 * S], [sx * s1.hx + xOffA, y1 - 0.06 * S, s1.hz - 0.06 * S], L.braceW, L.braceW, matWoodDark, animGroup, 0.015 * S);
            addTimberBeam(`tier_${ti}_xbrace_${sx > 0 ? 'l' : 'r'}_b`, [sx * s0.hx + xOffB, y0 + 0.08 * S, s0.hz - 0.06 * S], [sx * s1.hx + xOffB, y1 - 0.06 * S, -s1.hz + 0.06 * S], L.braceW, L.braceW, matWood, animGroup, 0.015 * S);
        }
        addTimberBeam(`tier_${ti}_xbrace_back_a`, [-s0.hx + 0.06 * S, y0 + 0.08 * S, -s0.hz - 0.014 * S], [s1.hx - 0.06 * S, y1 - 0.06 * S, -s1.hz - 0.014 * S], L.braceW, L.braceW, matWoodDark, animGroup, 0.015 * S);
        addTimberBeam(`tier_${ti}_xbrace_back_b`, [s0.hx - 0.06 * S, y0 + 0.08 * S, -s0.hz + 0.014 * S], [-s1.hx + 0.06 * S, y1 - 0.06 * S, -s1.hz + 0.014 * S], L.braceW, L.braceW, matWood, animGroup, 0.015 * S);

        const ladX = (ti % 2 === 1 ? -0.34 : 0.34) * S;
        const ladBotZ = -s0.hz * 0.42;
        const ladTopZ = s1.hz * 0.24;
        for (const rSgn of [-1, 1]) {
            makeStrutBetween(`tier_${ti}_ladder_rail_${rSgn > 0 ? 'l' : 'r'}`, [ladX + rSgn * 0.22 * S, y0 + 0.04 * S, ladBotZ], [ladX + rSgn * 0.22 * S, y1 + 0.08 * S, ladTopZ], 0.032 * S, matWoodDark, { parent: animGroup, radialSeg: 8, embed: 0.02 * S });
        }
        for (let r = 1; r <= 4; r++) {
            const rf = r / 5;
            const ry = y0 + rf * L.tierH + 0.05 * S;
            const rz = ladBotZ + (ladTopZ - ladBotZ) * rf;
            makeStrutBetween(`tier_${ti}_ladder_rung_${r}`, [ladX - 0.22 * S, ry, rz], [ladX + 0.22 * S, ry, rz], 0.024 * S, matWood, { parent: animGroup, radialSeg: 6, embed: 0.015 * S });
        }

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const collar = makeMesh(`tier_${ti}_iron_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.postW + 0.05 * S, 0.14 * S, L.postW + 0.05 * S, 0.02 * S, 1, 2.5), matIron);
                collar.position.set(sx * s1.hx, y1, sz * s1.hz);
                animGroup.add(collar);
            }
        }
    }
    boltGeo.dispose();

    const sTop = spanAtT(1.0);
    const paraY = topDeckY + L.parapetH * 0.5;
    const paraBack = markNamedPart(makeMesh('parapet_wall_back', makeRoundedBox(sTop.hx * 2 - 0.08 * S, L.parapetH * 0.72, 0.12 * S, 0.02 * S, 1, 2.5), matWood));
    paraBack.position.set(0, topDeckY + L.parapetH * 0.38, -sTop.hz);
    animGroup.add(paraBack);

    for (const sx of [-1, 1]) {
        const pSide = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, L.parapetH * 0.72, sTop.hz * 2 - 0.08 * S, 0.02 * S, 1, 2.5), matWood);
        pSide.position.set(sx * sTop.hx, topDeckY + L.parapetH * 0.38, 0);
        animGroup.add(pSide);
        for (const mz of [-0.48 * S, 0.48 * S]) {
            const merlon = makeMesh(`parapet_merlon_${sx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.42 * S, 0.025 * S, 1, 2.5)), matWoodDark);
            merlon.position.set(sx * sTop.hx, topDeckY + L.parapetH * 0.84, mz);
            animGroup.add(merlon);
        }
    }
    for (const mx of [-0.46 * S, 0.46 * S]) {
        const mBack = makeMesh(`parapet_merlon_back_${mx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.16 * S, 0.025 * S, 1, 2.5)), matWoodDark);
        mBack.position.set(mx, topDeckY + L.parapetH * 0.84, -sTop.hz);
        animGroup.add(mBack);
    }

    const drawbridgePivot = mountPivotAtLocal('drawbridge_pivot', animGroup, [0, topDeckY + 0.06 * S, sTop.hz + 0.08 * S], {
        role: 'drawbridge_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 92] }, defaultOpenRatio: drawbridgeOpen
    });
    const drawbridgeOffset = makeOffsetGroup(drawbridgePivot, 'drawbridge_offset', { rot: [drawbridgeOpen * Math.PI * 0.48, 0, 0] });

    const bridgeSlab = markNamedPart(makeMesh('siege_drawbridge_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeT, 0.025 * S, 2, 2.5)), matWood));
    bridgeSlab.position.set(0, L.bridgeH * 0.5, 0);
    drawbridgeOffset.add(bridgeSlab);

    for (const sx of [-1, 1]) {
        const strap = makeMesh(`drawbridge_iron_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, L.bridgeH - 0.12 * S, L.bridgeT + 0.04 * S, 0.016 * S, 1, 2.5), matIron);
        strap.position.set(sx * (L.bridgeW * 0.34), L.bridgeH * 0.5, 0);
        const hook = makeMesh(`drawbridge_hook_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.24 * S, 0.18 * S, 0.018 * S, 1, 2.4), matIron);
        hook.position.set(sx * (L.bridgeW * 0.34), L.bridgeH + 0.06 * S, 0.08 * S);
        hook.rotation.x = 0.45;
        drawbridgeOffset.add(strap, hook);
    }
    for (let bi = 0; bi < 4; bi++) {
        const cleat = makeMesh(`drawbridge_cleat_${bi + 1}`, makeRoundedBox(L.bridgeW - 0.14 * S, 0.07 * S, 0.05 * S, 0.012 * S, 1, 2.5), matWoodDark);
        cleat.position.set(0, 0.32 * S + bi * 0.38 * S, -(L.bridgeT * 0.5 + 0.02 * S));
        drawbridgeOffset.add(cleat);
    }

    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('drawbridge_heraldry_crest', bridgeSlab, heraldryMat, [0.76 * S, 0.76 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: drawbridgeOffset
    });

    const winchY = topDeckY + 0.42 * S;
    const winchZ = -sTop.hz * 0.46;
    const winchDrum = markNamedPart(makeMesh('siege_winch_drum', makeLatheProfile([
        [0, -0.46 * S], [0.14 * S, -0.46 * S], [0.14 * S, 0.46 * S], [0, 0.46 * S]
    ], 14), matRope));
    winchDrum.position.set(0, winchY, winchZ);
    winchDrum.rotation.z = Math.PI * 0.5;
    animGroup.add(winchDrum);
    for (const sx of [-1, 1]) {
        const wPost = makeMesh(`winch_stand_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.48 * S, 0.14 * S, 0.02 * S, 1, 2.5), matWoodDark);
        wPost.position.set(sx * 0.52 * S, topDeckY + 0.24 * S, winchZ);
        const davit = makeMesh(`pulley_davit_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.12 * S, 0.58 * S, 0.02 * S, 1, 2.5), matWoodDark);
        davit.position.set(sx * sTop.hx, topDeckY + L.parapetH + 0.04 * S, sTop.hz + 0.18 * S);
        const wheel = makeMesh(`pulley_sheave_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([
            [0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.04 * S], [0, 0.04 * S]
        ], 12), matIron);
        wheel.position.set(sx * sTop.hx, topDeckY + L.parapetH - 0.04 * S, sTop.hz + 0.42 * S);
        wheel.rotation.z = Math.PI * 0.5;
        animGroup.add(wPost, davit, wheel);
    }

    if (L.hasShieldMantlet) {
        for (let ti = 1; ti <= L.tiers; ti++) {
            const tMid = (ti - 0.5) / L.tiers;
            const sMid = spanAtT(tMid);
            const yMid = frameBaseY + (ti - 0.5) * L.tierH;
            const mantletTilt = Math.atan2((L.baseSpanZ - L.topSpanZ) * 0.5, totalFrameH);
            for (const px of [-0.52 * S, 0, 0.52 * S]) {
                const plank = makeMesh(`mantlet_plank_${ti}_${px === 0 ? 'c' : px > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.tierH - 0.12 * S, 0.08 * S, 0.016 * S, 1, 2.5)), matWood);
                plank.position.set(px * (sMid.hx / (L.baseSpanX * 0.5)), yMid, sMid.hz + 0.07 * S);
                plank.rotation.x = -mantletTilt;
                plank.rotation.z = (rand() - 0.5) * 0.025;
                animGroup.add(plank);
            }
            const ironBand = makeMesh(`mantlet_iron_band_${ti}`, makeRoundedBox(sMid.hx * 1.94, 0.10 * S, 0.05 * S, 0.012 * S, 1, 2.5), matIron);
            ironBand.position.set(0, yMid, sMid.hz + 0.11 * S);
            ironBand.rotation.x = -mantletTilt;
            animGroup.add(ironBand);
        }
    }

    const jibY = topDeckY + 0.24 * S;
    const jibTipX = sTop.hx + 0.72 * S;
    const jibZ = 0.26 * S;
    addTimberBeam('brazier_jib_arm', [sTop.hx - 0.12 * S, jibY, jibZ], [jibTipX + 0.08 * S, jibY + 0.18 * S, jibZ], 0.10 * S, 0.10 * S, matWoodDark);
    makeStrutBetween('brazier_jib_brace', [sTop.hx, jibY - 0.54 * S, jibZ], [jibTipX - 0.16 * S, jibY + 0.08 * S, jibZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const brazierY = jibY - 0.42 * S;
    for (const dz of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`brazier_chain_${dz > 0 ? 'f' : 'b'}`, [jibTipX, jibY + 0.15 * S, jibZ + dz * 0.4], [jibTipX, brazierY + 0.12 * S, jibZ + dz], 0.014 * S, matIron, { parent: animGroup, radialSeg: 6, embed: 0.015 * S });
    }
    const brazierBowl = markNamedPart(makeMesh('siege_iron_brazier', makeLatheProfile([
        [0, -0.14 * S], [0.12 * S, -0.14 * S], [0.24 * S, 0.04 * S], [0.26 * S, 0.14 * S],
        [0.21 * S, 0.14 * S], [0.18 * S, 0.02 * S], [0, -0.06 * S]
    ], 12), matIron));
    brazierBowl.position.set(jibTipX, brazierY, jibZ);
    const emberCore = markNamedPart(makeMesh('siege_brazier_embers', makeLatheProfile([
        [0, 0.0], [0.18 * S, 0.02 * S], [0.14 * S, 0.14 * S], [0, 0.22 * S]
    ], 10), matEmber, false));
    emberCore.position.set(jibTipX, brazierY + 0.02 * S, jibZ);
    animGroup.add(brazierBowl, emberCore);

    const poleX = -(sTop.hx + 0.14 * S);
    const poleZ = -sTop.hz * 0.42;
    const poleBotY = topDeckY + 0.10 * S;
    const poleTopY = topDeckY + L.parapetH + 1.32 * S;
    makeStrutBetween('siege_banner_pole', [poleX, poleBotY, poleZ], [poleX - 0.16 * S, poleTopY, poleZ - 0.10 * S], 0.032 * S, matWoodDark, { parent: animGroup, radialSeg: 8, embed: 0.02 * S });
    const finial = makeMesh('siege_banner_finial', makeLatheProfile([
        [0, 0], [0.06 * S, 0.06 * S], [0.04 * S, 0.16 * S], [0, 0.26 * S]
    ], 10), matBrass);
    finial.position.set(poleX - 0.16 * S, poleTopY - 0.02 * S, poleZ - 0.10 * S);
    animGroup.add(finial);

    const bannerGeo = makeSubdividedSheet(0.62 * S, 1.12 * S, 0.02 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.68,
        curveZ: -0.10 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
    });
    const bannerMesh = markNamedPart(makeMesh('siege_war_banner', bannerGeo, matBanner));
    bannerMesh.position.set(poleX - 0.16 * S, poleTopY - 0.14 * S, poleZ - 0.10 * S);
    bannerMesh.rotation.y = -Math.PI * 0.5;
    bannerMesh.receiveShadow = false;
    animGroup.add(bannerMesh);

    for (const sx of [-1, 1]) {
        const pushBar = makeMesh(`rear_push_pole_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.82 * S, 0.02 * S, 1, 2.5), matWood);
        pushBar.position.set(sx * 0.68 * S, chassisY + 0.02 * S, -(L.baseSpanZ * 0.5 + 0.34 * S));
        animGroup.add(pushBar);
    }
    const pushCross = makeMesh('rear_push_handle', makeRoundedBox(1.52 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matWoodDark);
    pushCross.position.set(0, chassisY + 0.02 * S, -(L.baseSpanZ * 0.5 + 0.70 * S));
    animGroup.add(pushCross);

    addSocket('front_entry', animGroup, [0, L.plinthH, L.chassisD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, topDeckY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', drawbridgeOffset, [0, L.bridgeH * 0.5, 0.08 * S], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_siege_frame_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(drawbridgeOffset, { name: 'col_siege_drawbridge', type: 'box', parentNode: drawbridgeOffset, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}