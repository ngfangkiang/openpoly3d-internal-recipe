// Asset: siege_war_tent | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Chunky vinyl_chibi medieval siege command tent with dual roof modes, tied-back flaps, guy ropes & skinned war banner.

export const meta = {
    id: 'siege_war_tent',
    name: 'Siege War Tent',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tent', 'siege', 'medieval', 'military', 'camp', 'pavilion', 'command', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_iron', options: ['crimson_iron', 'royal_azure', 'ranger_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.0, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'ridged_pavilion', options: ['ridged_pavilion', 'spired_command'] },
        hasWarCampGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Siege Pavilion', values: { colorway: 'crimson_iron', accentColor: '', tentWidth: 4.2, roofStyle: 'ridged_pavilion', hasWarCampGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Field Tent', values: { colorway: 'ranger_olive', accentColor: '', tentWidth: 3.4, roofStyle: 'ridged_pavilion', hasWarCampGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Command', values: { colorway: 'royal_azure', accentColor: '', tentWidth: 5.0, roofStyle: 'spired_command', hasWarCampGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Siege Watch', values: { colorway: 'crimson_iron', accentColor: '#FF9E2C', tentWidth: 4.2, roofStyle: 'spired_command', hasWarCampGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Spired Pavilion', values: { colorway: 'royal_azure', accentColor: '#E6B84C', tentWidth: 4.6, roofStyle: 'spired_command', hasWarCampGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['siege_war_table', 'medieval_catapult', 'camp_fire_brazier', 'wooden_palisade_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_iron', 'royal_azure', 'ranger_olive'], 'crimson_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentWidth = clamp(options.tentWidth, 3.4, 5.0, 4.2);
    const roofStyle = pick(options.roofStyle, ['ridged_pavilion', 'spired_command'], 'ridged_pavilion');
    const hasWarCampGear = options.hasWarCampGear !== undefined ? Boolean(options.hasWarCampGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentWidth, roofStyle, hasWarCampGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_iron: { canvas: '#EFE4CE', canopy: '#9E2B36', trim: '#D4A24C', leather: '#5A3A22', timber: '#6E4726', earth: '#6D5C4B', glow: '#FF9E2C' },
        royal_azure: { canvas: '#F2EBD9', canopy: '#26539C', trim: '#E0B44E', leather: '#4D3322', timber: '#694426', earth: '#685B4E', glow: '#FFB840' },
        ranger_olive: { canvas: '#EAE1CA', canopy: '#356B45', trim: '#C99B49', leather: '#543921', timber: '#634124', earth: '#635949', glow: '#FF962A' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = roleProfile.wallTaper ? clamp(roleProfile.wallTaper, 0.88, 0.94, 0.90) : 0.90;
    const L = strictLayout({
        S,
        plinthW: (tentWidth + 1.65) * S,
        plinthH: 0.24 * S,
        plinthD: 5.1 * S,
        deckW: (tentWidth + 0.32) * S,
        deckH: 0.09 * S,
        deckD: 3.72 * S,
        tentW: tentWidth * S,
        wallH: 2.05 * S,
        tentD: 3.32 * S,
        wallTaper,
        roofW: (tentWidth + 0.72) * S,
        roofD: 4.02 * S,
        pitchH: (roofStyle === 'spired_command' ? 1.15 : 1.72) * S,
        spireH: 1.55 * S,
        roofThick: 0.14 * S,
        roofSag: 0.11 * S,
        doorW: 1.38 * S,
        doorH: 1.68 * S,
        awningD: 0.86 * S,
        rPole: 0.085 * S,
        rFinial: 0.12 * S,
        rBrazier: 0.30 * S,
        rBarrel: 0.24 * S
    });

    const matEarth = makeMat('mat_tent_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02 });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanopy = makeMat('mat_tent_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', { color: pal.trim, roughness: 0.62, metalness: 0.12, microKind: 'cloth_fold' });
    const matTimber = makeMat('mat_tent_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matLeather = makeMat('mat_tent_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matInterior = makeMat('mat_tent_interior', 'primary_surface', { color: '#281E1A', roughness: 0.90, metalness: 0.02 });
    const matRope = makeMat('mat_tent_rope', 'secondary_trim', { color: '#C5AC80', roughness: 0.86, metalness: 0.02 });
    const matIron = makeMat('mat_tent_iron', 'metal_hardware', { color: '#3A404A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_tent_grass', 'primary_surface', { color: '#568E42', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEmber = makeMat('mat_tent_ember', 'emissive_core', {
        color: '#FF6B1A', roughness: 0.26, metalness: 0.04,
        emissive: '#FF5A14', emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: '#FF5A14', dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_canopy) matByName.mat_tent_canopy.color.set(p.canopy);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_timber) matByName.mat_tent_timber.color.set(p.timber);
        if (matByName.mat_tent_leather) matByName.mat_tent_leather.color.set(p.leather);
        if (matByName.mat_tent_earth) matByName.mat_tent_earth.color.set(p.earth);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.24);
            setNightEmissive(matByName.mat_tent_glow, g, 1.55);
        }
        if (matByName.mat_tent_ember) {
            setDayEmissive(matByName.mat_tent_ember, '#FF5A14', 0.42);
            setNightEmissive(matByName.mat_tent_ember, g, 1.85);
        }
    });

    // 1. Plinth & Raised Timber Camp Deck
    const plinth = markNamedPart(makeMesh('camp_earth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckY = L.plinthH - 0.015 * S;
    const deck = markNamedPart(makeMesh('tent_timber_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5), matTimber));
    deck.position.set(0, deckY + L.deckH * 0.5, 0);
    animGroup.add(deck);

    // 2. Tapered Canvas Tent Body & Mud Skirt
    const wallBaseY = deckY + L.deckH - 0.015 * S;
    const tentWalls = markNamedPart(makeMesh('tent_canvas_walls', makeRoundedBox(L.tentW, L.wallH, L.tentD, 0.14 * S, 2, 2.35, L.wallTaper), matCanvas));
    tentWalls.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(tentWalls);

    const mudSkirt = makeMesh('tent_mud_skirt', makeRoundedBox(L.tentW + 0.07 * S, 0.34 * S, L.tentD + 0.07 * S, 0.05 * S, 2, 2.45, 0.96), matLeather);
    mudSkirt.position.set(0, wallBaseY + 0.17 * S, 0);
    animGroup.add(mudSkirt);

    // Side canvas seam ribs & rolled side flaps (left & right)
    const ribGeo = makeRoundedBox(0.06 * S, L.wallH - 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const sideRollGeo = makeLatheProfile([
        [0, -0.52 * S], [0.11 * S, -0.50 * S], [0.125 * S, -0.25 * S], [0.115 * S, 0], [0.125 * S, 0.25 * S], [0.11 * S, 0.50 * S], [0, 0.52 * S]
    ], 10);
    const strapGeo = makeRoundedBox(0.06 * S, 0.22 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    const midWallY = wallBaseY + L.wallH * 0.56;
    const taperMid = 1 - (1 - L.wallTaper) * 0.56;
    const slopeX = Math.atan2(L.tentW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const xWallMid = sx * (L.tentW * 0.5 * taperMid + 0.015 * S);
        for (const [ri, rz] of [[-0.85 * S], [0.85 * S]].map((v, idx) => [idx + 1, v[0]])) {
            const rib = makeMesh(`tent_side_rib_${tag}_${ri}`, ribGeo, matLeather);
            rib.position.set(xWallMid, wallBaseY + L.wallH * 0.5, rz);
            rib.rotation.z = sx * slopeX;
            animGroup.add(rib);
        }
        const roll = makeMesh(`tent_side_roll_${tag}`, sideRollGeo, matCanopy);
        roll.position.set(sx * (L.tentW * 0.5 * taperMid + 0.06 * S), midWallY + 0.24 * S, 0);
        roll.rotation.x = Math.PI * 0.5;
        animGroup.add(roll);
        for (const dz of [-0.30 * S, 0.30 * S]) {
            const st = makeMesh(`tent_roll_strap_${tag}_${dz > 0 ? 'f' : 'b'}`, strapGeo, matLeather);
            st.position.set(sx * (L.tentW * 0.5 * taperMid + 0.14 * S), midWallY + 0.24 * S, dz);
            animGroup.add(st);
        }
    }
    ribGeo.dispose();
    sideRollGeo.dispose();
    strapGeo.dispose();

    // Rear (-Z) supply roll & twin canvas tie-pegs for back_34 polish
    const rearTaper = 1 - (1 - L.wallTaper) * 0.62;
    const rearRollGeo = makeLatheProfile([
        [0, -0.68 * S], [0.11 * S, -0.66 * S], [0.13 * S, 0], [0.11 * S, 0.66 * S], [0, 0.68 * S]
    ], 10);
    const rearRoll = makeMesh('tent_rear_vent_roll', rearRollGeo, matCanopy);
    rearRoll.position.set(0, wallBaseY + L.wallH * 0.68, -(L.tentD * 0.5 * rearTaper + 0.06 * S));
    rearRoll.rotation.z = Math.PI * 0.5;
    animGroup.add(rearRoll);
    rearRollGeo.dispose();

    const rearTrimBar = makeMesh('tent_rear_trim_bar', makeRoundedBox(1.42 * S, 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
    rearTrimBar.position.set(0, wallBaseY + L.wallH * 0.52, -(L.tentD * 0.5 * rearTaper + 0.02 * S));
    animGroup.add(rearTrimBar);

    // 3. Corner Timber Posts, Iron Collars, Guy Ropes & Plinth-Clamped Stakes
    const poleGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.15, 0], [L.rPole, 0.12 * S], [L.rPole * 0.92, L.wallH + 0.08 * S], [0, L.wallH + 0.08 * S]
    ], 10);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPole * 1.32, 0], [L.rPole * 1.32, 0.16 * S], [0, 0.16 * S]
    ], 10);
    const stakeGeo = makeLatheProfile([
        [0, -0.06 * S], [0.055 * S, 0.04 * S], [0.07 * S, 0.34 * S], [0.085 * S, 0.38 * S], [0, 0.40 * S]
    ], 8);

    const maxStakeX = L.plinthW * 0.5 - 0.24 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.24 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.tentW * 0.47);
            const pz = sz * (L.tentD * 0.47);
            const post = makeMesh(`tent_corner_post_${tag}`, poleGeo, matTimber);
            post.position.set(px, wallBaseY, pz);
            const col = makeMesh(`tent_post_collar_${tag}`, collarGeo, matIron);
            col.position.set(px, wallBaseY + L.wallH - 0.22 * S, pz);
            animGroup.add(post, col);

            const stX = clamp(sx * (L.tentW * 0.5 + 0.56 * S), -maxStakeX, maxStakeX, sx * maxStakeX);
            const stZ = clamp(sz * (L.tentD * 0.5 + 0.56 * S), -maxStakeZ, maxStakeZ, sz * maxStakeZ);
            const stake = makeMesh(`tent_stake_${tag}`, stakeGeo, matTimber);
            stake.position.set(stX, L.plinthH - 0.04 * S, stZ);
            stake.rotation.set(-sz * 0.28, 0, sx * 0.28);
            animGroup.add(stake);

            makeStrutBetween(
                `tent_guy_rope_${tag}`,
                [px, wallBaseY + L.wallH - 0.10 * S, pz],
                [stX - sx * 0.04 * S, L.plinthH + 0.22 * S, stZ - sz * 0.04 * S],
                0.022 * S,
                matRope,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    poleGeo.dispose();
    collarGeo.dispose();
    stakeGeo.dispose();

    // 4. Sculpted Roof (Dual Mode: ridged_pavilion vs spired_command)
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('tent_main_canopy', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCanopy));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.tentD * 0.45;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.tentW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const g = makeMesh(`tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        g.position.set(sx * (L.tentW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Scalloped gold-trimmed valance pelmet around eaves
    const tabW = 0.42 * S;
    const tabGeo = makeRoundedBox(tabW, 0.24 * S, 0.06 * S, 0.025 * S, 1, 2.4);
    const numFrontTabs = Math.max(5, Math.floor((L.roofW - 0.3 * S) / (tabW + 0.08 * S)));
    for (const sz of [-1, 1]) {
        for (let i = 0; i < numFrontTabs; i++) {
            const u = numFrontTabs > 1 ? i / (numFrontTabs - 1) - 0.5 : 0;
            const tx = u * (L.roofW - 0.55 * S);
            const tMat = i % 2 === 0 ? matTrim : matCanopy;
            const tab = makeMesh(`valance_fb_${sz > 0 ? 'f' : 'b'}_${i}`, tabGeo, tMat);
            tab.position.set(tx, roofBaseY - 0.08 * S, sz * (L.roofD * 0.5 - 0.04 * S));
            animGroup.add(tab);
        }
    }
    tabGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial * 1.15, 0], [L.rFinial * 0.72, 0.10 * S], [L.rFinial, 0.24 * S],
        [L.rFinial * 0.60, 0.38 * S], [L.rFinial * 0.22, 0.62 * S], [0, 0.72 * S]
    ], 12);

    let roofTopY = roofBaseY + L.pitchH + 0.18 * S;
    if (roofStyle === 'ridged_pavilion') {
        const ridgeBeam = makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matTimber);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        for (const sx of [-1, 1]) {
            const fin = markNamedPart(makeMesh(`tent_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass));
            fin.position.set(sx * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.10 * S, 0);
            animGroup.add(fin);
        }
        roofTopY = roofBaseY + L.pitchH + 0.78 * S;
    } else {
        const spireBaseY = roofBaseY + L.pitchH * 0.52;
        const spireGeo = makeLatheProfile([
            [0, 0], [L.tentW * 0.42, 0], [L.tentW * 0.34, L.spireH * 0.28], [L.tentW * 0.18, L.spireH * 0.66],
            [0.16 * S, L.spireH * 0.96], [0, L.spireH]
        ], 8);
        const spire = markNamedPart(makeMesh('tent_command_spire', spireGeo, matCanopy));
        spire.position.set(0, spireBaseY, 0);
        spire.rotation.y = Math.PI / 8;
        animGroup.add(spire);
        spireGeo.dispose();

        const crownCollar = makeMesh('tent_spire_collar', makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.24 * S, 0.18 * S], [0, 0.20 * S]
        ], 10), matBrass);
        crownCollar.position.set(0, spireBaseY + L.spireH - 0.06 * S, 0);
        animGroup.add(crownCollar);

        const topFinial = markNamedPart(makeMesh('tent_spire_finial', finialGeo, matBrass));
        topFinial.position.set(0, spireBaseY + L.spireH + 0.10 * S, 0);
        animGroup.add(topFinial);
        roofTopY = spireBaseY + L.spireH + 0.80 * S;
    }
    finialGeo.dispose();

    // 5. Recessed Entrance Vestibule, Tied-Back Flaps, Porch Awning & Heraldry
    const frontWallZ = L.tentD * 0.5 * (1 - (1 - L.wallTaper) * 0.45);
    const doorAlcove = markNamedPart(makeMesh('tent_entrance_alcove', makeRecessedPanel(L.doorW, L.doorH, 0.26 * S, 0.11 * S, 0.20 * S, 0.025 * S), matInterior));
    doorAlcove.position.set(0, wallBaseY + L.doorH * 0.5, frontWallZ + 0.04 * S);
    animGroup.add(doorAlcove);

    // Warm interior hearth/table glow strip inside recessed vestibule
    const innerGlow = makeMesh('tent_interior_warmth', makeRoundedBox(L.doorW * 0.68, L.doorH * 0.62, 0.04 * S, 0.015 * S, 1, 2.5), matGlow, false);
    innerGlow.position.set(0, wallBaseY + L.doorH * 0.46, frontWallZ - 0.02 * S);
    animGroup.add(innerGlow);

    // Tied-back doorway canvas flaps
    const flapGeo = makeSubdividedSheet(0.56 * S, L.doorH - 0.08 * S, 0.04 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.08 * S, pleatAmp: 0.03 * S, pleatCount: 3, centered: true
    });
    for (const sx of [-1, 1]) {
        const flap = makeMesh(`tent_entry_flap_${sx > 0 ? 'l' : 'r'}`, flapGeo, matCanopy);
        flap.position.set(sx * (L.doorW * 0.5 + 0.14 * S), wallBaseY + L.doorH * 0.5, frontWallZ + 0.16 * S);
        flap.rotation.y = -sx * 0.34;
        animGroup.add(flap);

        const tie = makeMesh(`tent_flap_tie_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.09 * S, 0.14 * S, 0.02 * S, 1, 2.5), matLeather);
        tie.position.set(sx * (L.doorW * 0.5 + 0.20 * S), wallBaseY + L.doorH * 0.44, frontWallZ + 0.19 * S);
        animGroup.add(tie);
    }
    flapGeo.dispose();

    // Front Awning Canopy & Twin Entry Posts
    const awningZ = frontWallZ + L.awningD * 0.5 + 0.04 * S;
    const awning = markNamedPart(makeMesh('tent_front_awning', makeRoundedBox(L.doorW + 0.68 * S, 0.12 * S, L.awningD + 0.24 * S, 0.035 * S, 2, 2.4), matCanopy));
    awning.position.set(0, wallBaseY + L.doorH + 0.18 * S, awningZ);
    awning.rotation.x = 0.22;
    animGroup.add(awning);

    const awningTrim = makeMesh('tent_awning_trim', makeRoundedBox(L.doorW + 0.72 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
    awningTrim.position.set(0, wallBaseY + L.doorH + 0.06 * S, frontWallZ + L.awningD + 0.12 * S);
    animGroup.add(awningTrim);

    const entryPostGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.065 * S, L.doorH + 0.12 * S], [0, L.doorH + 0.12 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        const ep = makeMesh(`tent_awning_post_${sx > 0 ? 'l' : 'r'}`, entryPostGeo, matTimber);
        ep.position.set(sx * (L.doorW * 0.5 + 0.24 * S), wallBaseY, frontWallZ + L.awningD + 0.02 * S);
        animGroup.add(ep);
    }
    entryPostGeo.dispose();

    // Hanging Iron Camp Lantern under Awning (asymmetric left-of-center)
    const lantX = -0.46 * S;
    const lantTopY = wallBaseY + L.doorH + 0.08 * S;
    const lantZ = frontWallZ + L.awningD - 0.08 * S;
    makeStrutBetween('awning_lantern_chain', [lantX, lantTopY, lantZ], [lantX, lantTopY - 0.24 * S, lantZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lantCap = makeMesh('awning_lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.09 * S, 0.10 * S], [0, 0.12 * S]], 8), matIron);
    lantCap.position.set(lantX, lantTopY - 0.28 * S, lantZ);
    const lantCore = makeMesh('awning_lantern_core', makeRoundedBox(0.16 * S, 0.20 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false);
    lantCore.position.set(lantX, lantTopY - 0.38 * S, lantZ);
    const lantBase = makeMesh('awning_lantern_base', makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
    lantBase.position.set(lantX, lantTopY - 0.50 * S, lantZ);
    animGroup.add(lantCap, lantCore, lantBase);

    // 512px Heraldic Lintel Plaque via drawCivilizationMotif + mountSurfaceDecal
    const lintelPlaque = markNamedPart(makeMesh('tent_heraldic_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.56 * S, 0.10 * S, 0.03 * S, 2, 2.5)), matTimber));
    lintelPlaque.position.set(0, wallBaseY + L.doorH + 0.44 * S, frontWallZ + 0.18 * S);
    animGroup.add(lintelPlaque);

    const heraldryMat = makeCanvasDecal('mat_tent_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.canopy, primaryColor: pal.trim, accentColor: pal.canvas });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('tent_heraldry_decal', lintelPlaque, heraldryMat, [0.50 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Grounded grass tufts around plinth corners
    const tuftGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1 });
    for (const [ti, tx, tz] of [
        [1, L.plinthW * 0.38, -L.plinthD * 0.36],
        [2, -L.plinthW * 0.40, L.plinthD * 0.24],
        [3, -L.plinthW * 0.36, -L.plinthD * 0.38]
    ]) {
        const tuft = makeMesh(`camp_grass_tuft_${ti}`, tuftGeo, matGrass);
        tuft.position.set(tx, L.plinthH + 0.08 * S, tz);
        tuft.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 6. Hero Asymmetric War Camp Gear (Skinned Banner, Iron Brazier, Weapon Rack & Supply Barrel)
    if (hasWarCampGear) {
        // A. Tall War Banner Pole (+X, +Z) with Skinned Fluttering Pennant
        const banX = clamp(L.tentW * 0.5 + 0.46 * S, -maxStakeX, maxStakeX, maxStakeX);
        const banZ = clamp(L.tentD * 0.5 + 0.36 * S, -maxStakeZ, maxStakeZ, maxStakeZ);
        const banH = (L.wallH + L.pitchH + 0.95) * S;

        const banPole = markNamedPart(makeMesh('war_banner_pole', makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.055 * S, banH], [0, banH]
        ], 10), matTimber));
        banPole.position.set(banX, L.plinthH - 0.04 * S, banZ);
        animGroup.add(banPole);

        const banFinial = makeMesh('war_banner_finial', makeLatheProfile([
            [0, 0], [0.09 * S, 0.06 * S], [0.04 * S, 0.24 * S], [0, 0.34 * S]
        ], 8), matBrass);
        banFinial.position.set(banX, L.plinthH + banH - 0.06 * S, banZ);
        animGroup.add(banFinial);

        const flagHost = makeGroup('war_banner_host');
        flagHost.position.set(banX + 0.03 * S, L.plinthH + banH - 0.56 * S, banZ);
        animGroup.add(flagHost);

        const flagGeo = makeSubdividedSheet(1.12 * S, 0.72 * S, 0.03 * S, {
            segX: 10, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 1.0, curveZ: 0.10 * S, pleatAmp: 0.04 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(0.56 * S, 0, 0);
        bindAutoSkinByAxis('war_banner_cloth', flagGeo, matCanopy, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagHost
        });

        // B. Iron Camp Fire Brazier (-X, +Z) with Glowing Embers
        const brzX = clamp(-(L.tentW * 0.5 + 0.42 * S), -maxStakeX, maxStakeX, -maxStakeX);
        const brzZ = clamp(L.tentD * 0.5 + 0.42 * S, -maxStakeZ, maxStakeZ, maxStakeZ);
        const bowlY = L.plinthH + 0.52 * S;
        const bowl = markNamedPart(makeMesh('camp_iron_brazier', makeLatheProfile([
            [0, 0], [L.rBrazier * 0.58, 0.02 * S], [L.rBrazier, 0.22 * S], [L.rBrazier * 1.06, 0.28 * S],
            [L.rBrazier * 0.90, 0.28 * S], [L.rBrazier * 0.72, 0.14 * S], [0, 0.12 * S]
        ], 12), matIron));
        bowl.position.set(brzX, bowlY, brzZ);
        animGroup.add(bowl);

        for (let leg = 0; leg < 3; leg++) {
            const ang = (leg / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `brazier_leg_${leg + 1}`,
                [brzX + Math.cos(ang) * L.rBrazier * 0.65, bowlY + 0.08 * S, brzZ + Math.sin(ang) * L.rBrazier * 0.65],
                [brzX + Math.cos(ang) * L.rBrazier * 0.92, L.plinthH - 0.03 * S, brzZ + Math.sin(ang) * L.rBrazier * 0.92],
                0.032 * S,
                matIron,
                { parent: animGroup, embed: 0.025 * S }
            );
        }

        const emberMound = makeMesh('brazier_ember_core', makeSmoothBlob(L.rBrazier * 0.70, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0 }), matEmber, false);
        emberMound.position.set(brzX, bowlY + 0.22 * S, brzZ);
        animGroup.add(emberMound);

        // C. Banded Oak Supply Barrel & Wooden Crate (+X, -Z rear corner)
        const brlX = clamp(L.tentW * 0.5 + 0.34 * S, -maxStakeX, maxStakeX, maxStakeX);
        const brlZ = clamp(-(L.tentD * 0.5 - 0.25 * S), -maxStakeZ, maxStakeZ, -maxStakeZ);
        const barrel = markNamedPart(makeMesh('camp_supply_barrel', makeLatheProfile([
            [0, 0], [L.rBarrel * 0.85, 0], [L.rBarrel, 0.34 * S], [L.rBarrel * 0.85, 0.68 * S], [0, 0.68 * S]
        ], 12), matTimber));
        barrel.position.set(brlX, L.plinthH - 0.02 * S, brlZ);
        animGroup.add(barrel);

        for (const [hi, hy] of [[1, 0.16 * S], [2, 0.50 * S]]) {
            const hoop = makeMesh(`barrel_hoop_${hi}`, makeLatheProfile([
                [0, 0], [L.rBarrel * 1.01, 0], [L.rBarrel * 1.01, 0.055 * S], [0, 0.055 * S]
            ], 12), matIron);
            hoop.position.set(brlX, L.plinthH + hy, brlZ);
            animGroup.add(hoop);
        }

        const crate = makeMesh('camp_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.52 * S, 0.03 * S, 2, 2.5)), matTimber);
        crate.position.set(brlX - 0.06 * S, L.plinthH + 0.20 * S, brlZ - 0.62 * S);
        crate.rotation.y = 0.22;
        animGroup.add(crate);

        // D. Timber Weapon Rack & Round Shield (-X side)
        const rkX = clamp(-(L.tentW * 0.5 + 0.36 * S), -maxStakeX, maxStakeX, -maxStakeX);
        const rkZ = -0.15 * S;
        for (const dz of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`rack_post_${dz > 0 ? 'f' : 'b'}`, [rkX, L.plinthH - 0.02 * S, rkZ + dz], [rkX, L.plinthH + 0.96 * S, rkZ + dz], 0.042 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('rack_crossbar', [rkX, L.plinthH + 0.78 * S, rkZ - 0.46 * S], [rkX, L.plinthH + 0.78 * S, rkZ + 0.46 * S], 0.038 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

        for (const [si, dz] of [[1, -0.18 * S], [2, 0.14 * S]]) {
            makeStrutBetween(`rack_spear_shaft_${si}`, [rkX - 0.08 * S, L.plinthH - 0.02 * S, rkZ + dz], [rkX + 0.06 * S, L.plinthH + 1.56 * S, rkZ + dz], 0.024 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
            const tip = makeMesh(`rack_spear_tip_${si}`, makeLatheProfile([[0, 0], [0.055 * S, 0.08 * S], [0, 0.26 * S]], 6), matIron);
            tip.position.set(rkX + 0.06 * S, L.plinthH + 1.54 * S, rkZ + dz);
            animGroup.add(tip);
        }

        const shield = makeMesh('camp_buckler_shield', makeLatheProfile([
            [0, -0.03 * S], [0.28 * S, -0.02 * S], [0.30 * S, 0.03 * S], [0.09 * S, 0.06 * S], [0, 0.09 * S]
        ], 12), matCanopy);
        shield.position.set(rkX - 0.10 * S, L.plinthH + 0.34 * S, rkZ + 0.02 * S);
        shield.rotation.set(0, 0, Math.PI * 0.5 - 0.18);
        animGroup.add(shield);
    }

    // 7. Strongly-Bound Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.deckH, frontWallZ + L.awningD + 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.doorW * 0.5 + 0.36 * S, wallBaseY + 1.24 * S, frontWallZ + 0.10 * S], [0, 0, 0], { accepts: ['shield', 'weapon_melee', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([tentWalls, doorAlcove], { name: 'col_tent_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_tent_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}