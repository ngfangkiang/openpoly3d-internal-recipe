// Asset: command_pavilion_tent | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Medieval Command Pavilion Tent with Flared Canopy, Skinned Banners & Tactical Camp
export const meta = {
    id: 'command_pavilion_tent',
    name: 'Command Pavilion Tent',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['tent', 'pavilion', 'command', 'medieval', 'war_camp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'azure_vanguard', 'emerald_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'crowned_ridge', options: ['crowned_ridge', 'twin_spire'] },
        hasCommandCamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Crimson Pavilion', values: { colorway: 'royal_crimson', accentColor: '', footprintWidth: 4.4, roofStyle: 'crowned_ridge', hasCommandCamp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Scout Tent', values: { colorway: 'royal_crimson', accentColor: '', footprintWidth: 3.8, roofStyle: 'crowned_ridge', hasCommandCamp: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Azure War HQ', values: { colorway: 'azure_vanguard', accentColor: '', footprintWidth: 5.0, roofStyle: 'twin_spire', hasCommandCamp: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit War Camp', values: { colorway: 'emerald_ranger', accentColor: '#FF9E2C', footprintWidth: 4.4, roofStyle: 'twin_spire', hasCommandCamp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin Spire Bare Pavilion', values: { colorway: 'azure_vanguard', accentColor: '#E6B84C', footprintWidth: 4.7, roofStyle: 'twin_spire', hasCommandCamp: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_war_table', 'medieval_camp_brazier', 'medieval_weapon_rack', 'medieval_banner_standard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'azure_vanguard', 'emerald_ranger'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['crowned_ridge', 'twin_spire'], 'crowned_ridge');
    const hasCommandCamp = options.hasCommandCamp !== undefined ? Boolean(options.hasCommandCamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasCommandCamp, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: { roof: '#A82E3A', canvas: '#F3E8D2', trim: '#D8A846', timber: '#6E4726', leather: '#5A3A22', glow: '#FF9E2C' },
        azure_vanguard: { roof: '#2C5FA8', canvas: '#EFE8DC', trim: '#E0B44E', timber: '#5E3F24', leather: '#4D3320', glow: '#FFAE38' },
        emerald_ranger: { roof: '#2B6E4A', canvas: '#EDE5D0', trim: '#D6A444', timber: '#664324', leather: '#523620', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = Math.min(0.94, roleProfile.wallTaper || 0.92);
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.22 * S,
        plinthD: 5.15 * S,
        deckH: 0.08 * S,
        wallW: footprintWidth * S,
        wallH: 2.28 * S,
        wallD: 3.35 * S,
        wallTaper,
        roofW: (footprintWidth + 0.86) * S,
        roofD: 4.18 * S,
        pitchH: 1.72 * S,
        roofThick: 0.14 * S,
        roofSag: 0.12 * S,
        hasCommandCamp: hasCommandCamp ? 1 : 0
    });

    const matEarth = makeMat('mat_pav_earth', 'stone_mineral', { color: '#7D684E', roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_pav_stone', 'stone_mineral', { color: '#757E8A', roughness: 0.88, metalness: 0.02, aoMode: 'warm' });
    const matCanvas = makeMat('mat_pav_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm' });
    const matRoof = makeMat('mat_pav_roof', 'primary_surface', { color: pal.roof, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold', aoMode: 'warm' });
    const matBanner = makeMat('mat_pav_banner', 'cloth_accent', { color: pal.roof, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matTrim = makeMat('mat_pav_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.24, aoMode: 'warm' });
    const matTimber = makeMat('mat_pav_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02, aoMode: 'warm' });
    const matLeather = makeMat('mat_pav_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_pav_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_pav_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85 });
    const matGlow = makeMat('mat_pav_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pav_roof) matByName.mat_pav_roof.color.set(p.roof);
        if (matByName.mat_pav_banner) matByName.mat_pav_banner.color.set(p.roof);
        if (matByName.mat_pav_canvas) matByName.mat_pav_canvas.color.set(p.canvas);
        if (matByName.mat_pav_trim) matByName.mat_pav_trim.color.set(p.trim);
        if (matByName.mat_pav_timber) matByName.mat_pav_timber.color.set(p.timber);
        if (matByName.mat_pav_leather) matByName.mat_pav_leather.color.set(p.leather);
        if (matByName.mat_pav_glow) {
            matByName.mat_pav_glow.color.set(g);
            setDayEmissive(matByName.mat_pav_glow, g, 0.24);
            setNightEmissive(matByName.mat_pav_glow, g, 1.55);
        }
    });

    // 1. Grounded Plinth, Stone Curbing & Raised Timber Duckboard Deck
    const plinth = markNamedPart(makeMesh('pavilion_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curb = makeMesh('pavilion_stone_curb', makeRoundedBox(L.plinthW + 0.08 * S, L.plinthH * 0.55, L.plinthD + 0.08 * S, 0.08 * S, 2, 2.45), matStone);
    curb.position.set(0, L.plinthH * 0.275, 0);
    animGroup.add(curb);

    const deckY = L.plinthH + L.deckH * 0.5 - 0.01 * S;
    const deckMesh = markNamedPart(makeMesh('pavilion_timber_deck', makeRoundedBox(L.wallW + 0.36 * S, L.deckH, L.wallD + 0.44 * S, 0.03 * S, 2, 2.5), matTimber));
    deckMesh.position.set(0, deckY, 0.06 * S);
    animGroup.add(deckMesh);

    // 2. Tapered Canvas Pavilion Walls, Leather Mud-Skirt, Stripes & Corner Poles
    const wallBaseY = L.plinthH + L.deckH - 0.025 * S;
    const wallMesh = markNamedPart(makeMesh('pavilion_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.16 * S, 2, 2.35, L.wallTaper), matCanvas));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const mudSkirt = makeMesh('pavilion_mud_skirt', makeRoundedBox(L.wallW + 0.08 * S, 0.32 * S, L.wallD + 0.08 * S, 0.06 * S, 2, 2.45, 0.98), matLeather);
    mudSkirt.position.set(0, wallBaseY + 0.16 * S, 0);
    animGroup.add(mudSkirt);

    const wallSlopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const wallSlopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const midTaper = 1 - (1 - L.wallTaper) * 0.5;
    const stripeGeo = makeRoundedBox(0.32 * S, L.wallH - 0.18 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const frontStripe = makeMesh(`pavilion_stripe_f_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matRoof);
        frontStripe.position.set(sx * L.wallW * 0.33, wallBaseY + L.wallH * 0.5 + 0.04 * S, L.wallD * 0.5 * midTaper + 0.02 * S);
        frontStripe.rotation.x = -wallSlopeZ;
        const backStripe = makeMesh(`pavilion_stripe_b_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matRoof);
        backStripe.position.set(sx * L.wallW * 0.30, wallBaseY + L.wallH * 0.5 + 0.04 * S, -(L.wallD * 0.5 * midTaper + 0.02 * S));
        backStripe.rotation.x = wallSlopeZ;
        animGroup.add(frontStripe, backStripe);
    }
    for (const sx of [-1, 1]) {
        for (const sz of [-0.28, 0.28]) {
            const sideStripe = makeMesh(`pavilion_stripe_s_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stripeGeo, matRoof);
            sideStripe.position.set(sx * (L.wallW * 0.5 * midTaper + 0.02 * S), wallBaseY + L.wallH * 0.5 + 0.04 * S, sz * L.wallD);
            sideStripe.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            sideStripe.rotateX(-wallSlopeX);
            animGroup.add(sideStripe);
        }
    }
    stripeGeo.dispose();

    const rPole = 0.075 * S;
    const poleGeo = makeLatheProfile([
        [0, 0], [rPole * 1.15, 0], [rPole * 1.15, 0.12 * S], [rPole, 0.16 * S],
        [rPole * 0.92, L.wallH + 0.08 * S], [0, L.wallH + 0.08 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [rPole * 1.28, 0], [rPole * 1.28, 0.14 * S], [0, 0.14 * S]
    ], 10);
    const stakeGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.02 * S], [0.052 * S, 0.26 * S], [0.062 * S, 0.30 * S], [0, 0.32 * S]
    ], 8);
    const plinthHalfW = L.plinthW * 0.5 - 0.18 * S;
    const plinthHalfD = L.plinthD * 0.5 - 0.18 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.485);
            const pz = sz * (L.wallD * 0.485);
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pole = makeMesh(`corner_pole_${tag}`, poleGeo, matTimber);
            pole.position.set(px, wallBaseY - 0.02 * S, pz);
            const ferrule = makeMesh(`corner_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(px, wallBaseY + L.wallH - 0.24 * S, pz);
            animGroup.add(pole, ferrule);

            const stakeX = Math.max(-plinthHalfW, Math.min(plinthHalfW, sx * (L.wallW * 0.5 + 0.46 * S)));
            const stakeZ = Math.max(-plinthHalfD, Math.min(plinthHalfD, sz * (L.wallD * 0.5 + 0.48 * S)));
            const stake = makeMesh(`tent_stake_${tag}`, stakeGeo, matTimber);
            stake.position.set(stakeX, L.plinthH - 0.04 * S, stakeZ);
            stake.rotation.set(sz * 0.22, 0, -sx * 0.22);
            animGroup.add(stake);

            makeStrutBetween(
                `guy_rope_${tag}`,
                [px, wallBaseY + L.wallH - 0.08 * S, pz],
                [stakeX, L.plinthH + 0.20 * S, stakeZ],
                0.015 * S, matLeather, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }
    poleGeo.dispose(); ferruleGeo.dispose(); stakeGeo.dispose();

    // 3. Flared Scalloped Pavilion Roof, Gables, Valance Trim & Roof Finials
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('pavilion_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`pavilion_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        g.position.set(sgn * (L.wallW * 0.45), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const ridgeBeam = makeMesh('pavilion_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    // Scalloped eaves valance trim along front, back & sides
    const valanceFBGeo = makeRoundedBox(L.roofW + 0.04 * S, 0.22 * S, 0.08 * S, 0.02 * S, 2, 2.45);
    const valanceSideGeo = makeRoundedBox(0.08 * S, 0.22 * S, L.roofD - 0.10 * S, 0.02 * S, 2, 2.45);
    for (const sz of [-1, 1]) {
        const vfb = makeMesh(`eaves_valance_${sz > 0 ? 'f' : 'b'}`, valanceFBGeo, matTrim);
        vfb.position.set(0, roofBaseY - 0.08 * S, sz * (L.roofD * 0.5 - 0.03 * S));
        animGroup.add(vfb);
    }
    for (const sx of [-1, 1]) {
        const vs = makeMesh(`eaves_valance_${sx > 0 ? 'l' : 'r'}`, valanceSideGeo, matTrim);
        vs.position.set(sx * (L.roofW * 0.5 - 0.03 * S), roofBaseY - 0.08 * S, 0);
        animGroup.add(vs);
    }
    valanceFBGeo.dispose(); valanceSideGeo.dispose();

    // Finial & Skinned Pennant Helper
    const makeFinialGeo = (hScale) => makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.10 * S, 0.10 * S], [0.06 * S, 0.18 * S],
        [0.14 * S, 0.30 * S * hScale], [0.12 * S, 0.40 * S * hScale],
        [0.04 * S, 0.52 * S * hScale], [0.025 * S, 0.88 * S * hScale], [0, 0.96 * S * hScale]
    ], 12);

    const mountPennant = (namePrefix, pos, w, h) => {
        const penGeo = makeSubdividedSheet(w, h, 0.018 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.05 * S, pleatAmp: 0.022 * S, pleatCount: 2
        });
        penGeo.translate(w * 0.5, 0, 0);
        const rig = bindAutoSkinByAxis(namePrefix, penGeo, matBanner, {
            boneCount: 3, bonePrefix: `${namePrefix}_seg`, axis: 'x', pinRoot: true, parent: animGroup
        });
        rig.group.position.set(pos[0], pos[1], pos[2]);
        rig.mesh.receiveShadow = false;
        return rig;
    };

    const ridgeTopY = roofBaseY + L.pitchH + 0.12 * S;
    let roofSocketY = ridgeTopY + 0.96 * S;
    if (roofStyle === 'crowned_ridge') {
        const centerFinGeo = makeFinialGeo(1.15);
        const endFinGeo = makeFinialGeo(0.75);
        const centerFin = markNamedPart(makeMesh('roof_crown_finial', centerFinGeo, matBrass));
        centerFin.position.set(0, ridgeTopY - 0.02 * S, 0);
        animGroup.add(centerFin);
        for (const sx of [-1, 1]) {
            const endFin = makeMesh(`roof_end_finial_${sx > 0 ? 'l' : 'r'}`, endFinGeo, matBrass);
            endFin.position.set(sx * (L.roofW * 0.44), ridgeTopY - 0.02 * S, 0);
            animGroup.add(endFin);
        }
        mountPennant('flag_ridge', [0.02 * S, ridgeTopY + 0.82 * S, 0], 1.15 * S, 0.34 * S);
        centerFinGeo.dispose(); endFinGeo.dispose();
        roofSocketY = ridgeTopY + 1.12 * S;
    } else {
        const spireConeGeo = makeLatheProfile([
            [0, 0], [0.56 * S, 0], [0.46 * S, 0.32 * S], [0.30 * S, 0.76 * S],
            [0.14 * S, 1.16 * S], [0.05 * S, 1.38 * S], [0, 1.44 * S]
        ], 12);
        const spireRingGeo = makeLatheProfile([
            [0, 0], [0.59 * S, 0], [0.59 * S, 0.10 * S], [0.48 * S, 0.12 * S], [0, 0.12 * S]
        ], 12);
        const spireFinGeo = makeFinialGeo(0.85);
        for (const sx of [-1, 1]) {
            const spX = sx * (L.wallW * 0.28);
            const tag = sx > 0 ? 'l' : 'r';
            const cone = markNamedPart(makeMesh(`pavilion_spire_${tag}`, spireConeGeo, matRoof));
            cone.position.set(spX, ridgeTopY - 0.32 * S, 0);
            const ring = makeMesh(`pavilion_spire_ring_${tag}`, spireRingGeo, matTrim);
            ring.position.set(spX, ridgeTopY - 0.30 * S, 0);
            const fin = makeMesh(`pavilion_spire_finial_${tag}`, spireFinGeo, matBrass);
            fin.position.set(spX, ridgeTopY + 1.06 * S, 0);
            animGroup.add(cone, ring, fin);
            mountPennant(`flag_spire_${tag}`, [spX + 0.02 * S, ridgeTopY + 1.66 * S, 0], 0.92 * S, 0.28 * S);
        }
        spireConeGeo.dispose(); spireRingGeo.dispose(); spireFinGeo.dispose();
        roofSocketY = ridgeTopY + 1.86 * S;
    }

    // 4. Deep Recessed Front Command Entrance, Draped Curtains & Canopy Awning
    const entryZ = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * 0.42) + 0.05 * S;
    const entryFrame = markNamedPart(makeMesh('pavilion_entry_arch', makeRecessedPanel(1.48 * S, 1.90 * S, 0.34 * S, 0.14 * S, 0.24 * S, 0.025 * S), matTimber));
    entryFrame.position.set(0, wallBaseY + 0.95 * S, entryZ);
    animGroup.add(entryFrame);

    const entryGlow = makeMesh('pavilion_entry_glow', makeRoundedBox(1.14 * S, 1.56 * S, 0.05 * S, 0.015 * S, 1, 2.5), matGlow, false);
    entryGlow.position.set(0, wallBaseY + 0.95 * S, entryZ - 0.03 * S);
    animGroup.add(entryGlow);

    const curtainGeo = makeRoundedBox(0.32 * S, 1.72 * S, 0.22 * S, 0.08 * S, 2, 2.3, 0.78);
    const tieGeo = makeRoundedBox(0.36 * S, 0.12 * S, 0.26 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const curtain = makeMesh(`entry_curtain_${tag}`, curtainGeo, matRoof);
        curtain.position.set(sx * 0.56 * S, wallBaseY + 0.90 * S, entryZ + 0.12 * S);
        curtain.rotation.z = sx * 0.08;
        const tie = makeMesh(`curtain_tie_${tag}`, tieGeo, matTrim);
        tie.position.set(sx * 0.60 * S, wallBaseY + 0.78 * S, entryZ + 0.14 * S);
        animGroup.add(curtain, tie);
    }
    curtainGeo.dispose(); tieGeo.dispose();

    const awningZ = entryZ + 0.54 * S;
    const awningMesh = markNamedPart(makeMesh('pavilion_entry_awning', makeRoundedBox(1.94 * S, 0.16 * S, 1.06 * S, 0.04 * S, 2, 2.4), matRoof));
    awningMesh.position.set(0, wallBaseY + 2.02 * S, awningZ);
    awningMesh.rotation.x = 0.20;
    animGroup.add(awningMesh);

    const awningFascia = makeMesh('pavilion_awning_fascia', makeRoundedBox(1.98 * S, 0.28 * S, 0.09 * S, 0.025 * S, 2, 2.45), matTrim);
    awningFascia.position.set(0, wallBaseY + 1.88 * S, awningZ + 0.52 * S);
    animGroup.add(awningFascia);

    const awningCapGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.08 * S], [0.05 * S, 0.18 * S], [0, 0.22 * S]], 10);
    for (const sx of [-1, 1]) {
        const ax = sx * 0.84 * S;
        const az = awningZ + 0.44 * S;
        makeStrutBetween(`awning_pole_${sx > 0 ? 'l' : 'r'}`, [ax, L.plinthH, az], [ax, wallBaseY + 1.94 * S, az], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S, radialSeg: 10 });
        const cap = makeMesh(`awning_cap_${sx > 0 ? 'l' : 'r'}`, awningCapGeo, matBrass);
        cap.position.set(ax, wallBaseY + 2.00 * S, az);
        animGroup.add(cap);
    }
    awningCapGeo.dispose();

    // 512px Heraldic Royal Command Crest Decal mounted on front awning fascia
    const crestMat = makeCanvasDecal('mat_pav_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.roof, primaryColor: '#F0C65A', accentColor: pal.canvas });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('pavilion_heraldic_crest', awningFascia, crestMat, [0.46 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 5. Side Windows, Side Heraldic Shields & Back-3/4 Supply Details
    const sideWinFrameGeo = makeRecessedPanel(0.76 * S, 0.72 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const sideWinGlowGeo = makeRoundedBox(0.56 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const sideShieldGeo = makeBeveledExtrude([
        [-0.22 * S, 0.28 * S], [0.22 * S, 0.28 * S], [0.22 * S, -0.04 * S],
        [0, -0.32 * S], [-0.22 * S, -0.04 * S]
    ], 0.06 * S, 0.018 * S, { cornerRadius: 0.02 * S });
    const winY = wallBaseY + 1.32 * S;
    const winTaper = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wx = sx * (L.wallW * 0.5 * winTaper + 0.02 * S);
        const ry = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        const wf = makeMesh(`side_win_frame_${tag}`, sideWinFrameGeo, matTimber);
        wf.position.set(wx, winY, 0.15 * S);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-wallSlopeX);
        const wg = makeMesh(`side_win_glow_${tag}`, sideWinGlowGeo, matGlow, false);
        wg.position.set(wx + sx * 0.01 * S, winY, 0.15 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-wallSlopeX);
        const shield = makeMesh(`side_shield_${tag}`, sideShieldGeo, matBrass);
        shield.position.set(wx + sx * 0.04 * S, winY - 0.04 * S, -0.78 * S);
        shield.rotation.set(0, ry, 0);
        shield.rotateX(-wallSlopeX);
        animGroup.add(wf, wg, shield);
    }
    sideWinFrameGeo.dispose(); sideWinGlowGeo.dispose(); sideShieldGeo.dispose();

    // Back-3/4 Ventilation Flap, Rolled Blind, Supply Crates & Barrel
    const rearZ = -(L.wallD * 0.5 * winTaper + 0.02 * S);
    const rearVent = makeMesh('pavilion_rear_vent', makeRecessedPanel(1.04 * S, 0.78 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S), matTimber);
    rearVent.position.set(0, winY, rearZ);
    rearVent.rotation.set(0, Math.PI, 0);
    rearVent.rotateX(-wallSlopeZ);
    const rearGlow = makeMesh('pavilion_rear_glow', makeRoundedBox(0.84 * S, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    rearGlow.position.set(0, winY, rearZ - 0.01 * S);
    rearGlow.rotation.set(0, Math.PI, 0);
    rearGlow.rotateX(-wallSlopeZ);
    const rolledBlind = makeMesh('pavilion_rear_blind', makeLatheProfile([
        [0, -0.58 * S], [0.11 * S, -0.58 * S], [0.11 * S, 0.58 * S], [0, 0.58 * S]
    ], 10), matRoof);
    rolledBlind.position.set(0, winY + 0.44 * S, rearZ - 0.08 * S);
    rolledBlind.rotation.z = Math.PI * 0.5;
    animGroup.add(rearVent, rearGlow, rolledBlind);

    const crateZ = Math.max(-plinthHalfD + 0.34 * S, -(L.wallD * 0.5 + 0.36 * S));
    const crate1 = makeMesh('rear_supply_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.52 * S, 0.54 * S, 0.03 * S, 2, 2.5)), matTimber);
    crate1.position.set(-0.62 * S, L.plinthH + 0.25 * S, crateZ);
    crate1.rotation.y = (rand() - 0.5) * 0.14;
    const crate2 = makeMesh('rear_supply_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.40 * S, 0.44 * S, 0.03 * S, 2, 2.5)), matTimber);
    crate2.position.set(-0.56 * S, L.plinthH + 0.70 * S, crateZ + 0.02 * S);
    crate2.rotation.y = 0.22;
    const rBarrel = 0.24 * S;
    const barrel = makeMesh('rear_supply_barrel', makeLatheProfile([
        [0, 0], [rBarrel * 0.84, 0], [rBarrel, 0.24 * S], [rBarrel, 0.44 * S],
        [rBarrel * 0.84, 0.68 * S], [0, 0.68 * S]
    ], 12), matLeather);
    barrel.position.set(0.68 * S, L.plinthH - 0.01 * S, crateZ);
    animGroup.add(crate1, crate2, barrel);

    // 6. Hero Asymmetric Command Camp (Banner Standard, Brazier, Lantern Post, Tactical Map Lectern)
    if (hasCommandCamp) {
        // Left-Front Royal Command Banner Standard (clamped inside plinth)
        const stdX = Math.min(plinthHalfW - 0.18 * S, L.wallW * 0.5 + 0.30 * S);
        const stdZ = Math.min(plinthHalfD - 0.22 * S, L.wallD * 0.5 + 0.48 * S);
        const stdBase = makeMesh('banner_std_base', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.18 * S, 0.14 * S], [0.11 * S, 0.22 * S], [0, 0.22 * S]
        ], 10), matStone);
        stdBase.position.set(stdX, L.plinthH - 0.01 * S, stdZ);
        const stdPoleH = 3.25 * S;
        makeStrutBetween('banner_std_pole', [stdX, L.plinthH + 0.08 * S, stdZ], [stdX, L.plinthH + stdPoleH, stdZ], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S, radialSeg: 10 });
        makeStrutBetween('banner_std_crossbar', [stdX - 0.44 * S, L.plinthH + stdPoleH - 0.28 * S, stdZ + 0.04 * S], [stdX + 0.44 * S, L.plinthH + stdPoleH - 0.28 * S, stdZ + 0.04 * S], 0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        const stdSpear = makeMesh('banner_std_spear', makeLatheProfile([
            [0, 0], [0.06 * S, 0.04 * S], [0.09 * S, 0.14 * S], [0, 0.36 * S]
        ], 8), matBrass);
        stdSpear.position.set(stdX, L.plinthH + stdPoleH - 0.02 * S, stdZ);
        animGroup.add(stdBase, stdSpear);

        const clothGeo = makeSubdividedSheet(0.76 * S, 1.48 * S, 0.02 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.86,
            curveZ: 0.06 * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('flag_command_banner', clothGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag_banner', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        bannerRig.group.position.set(stdX, L.plinthH + stdPoleH - 0.30 * S, stdZ + 0.05 * S);
        bannerRig.mesh.receiveShadow = false;

        // Right-Front Cast-Iron Camp Brazier (clamped inside plinth)
        const brzX = Math.max(-plinthHalfW + 0.32 * S, -(L.wallW * 0.5 + 0.22 * S));
        const brzZ = Math.min(plinthHalfD - 0.30 * S, L.wallD * 0.5 + 0.52 * S);
        const rBrazier = 0.28 * S;
        const brzBowl = markNamedPart(makeMesh('camp_brazier_bowl', makeLatheProfile([
            [0, 0.42 * S], [0.14 * S, 0.42 * S], [rBrazier, 0.56 * S], [rBrazier * 1.12, 0.72 * S],
            [rBrazier * 0.96, 0.74 * S], [rBrazier * 0.84, 0.62 * S], [0, 0.58 * S]
        ], 12), matIron));
        brzBowl.position.set(brzX, L.plinthH, brzZ);
        const embers = makeMesh('camp_brazier_embers', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1 }), matGlow, false);
        embers.position.set(brzX, L.plinthH + 0.68 * S, brzZ);
        animGroup.add(brzBowl, embers);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `brazier_leg_${i + 1}`,
                [brzX + Math.cos(ang) * 0.24 * S, L.plinthH, brzZ + Math.sin(ang) * 0.24 * S],
                [brzX + Math.cos(ang) * 0.16 * S, L.plinthH + 0.52 * S, brzZ + Math.sin(ang) * 0.16 * S],
                0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }

        // Front-Right Hanging Lantern Bracket on Awning Pole
        const lantX = -0.84 * S;
        const lantZ = awningZ + 0.44 * S;
        makeStrutBetween('lantern_arm', [lantX, wallBaseY + 1.66 * S, lantZ], [lantX - 0.34 * S, wallBaseY + 1.72 * S, lantZ + 0.06 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        const lantCap = makeMesh('camp_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.11 * S, 0.06 * S], [0, 0.14 * S]], 8), matIron);
        lantCap.position.set(lantX - 0.32 * S, wallBaseY + 1.54 * S, lantZ + 0.06 * S);
        const lantGlass = makeMesh('camp_lantern_glow', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false);
        lantGlass.position.set(lantX - 0.32 * S, wallBaseY + 1.42 * S, lantZ + 0.06 * S);
        const lantBot = makeMesh('camp_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
        lantBot.position.set(lantX - 0.32 * S, wallBaseY + 1.28 * S, lantZ + 0.06 * S);
        makeStrutBetween('lantern_chain', [lantX - 0.32 * S, wallBaseY + 1.72 * S, lantZ + 0.06 * S], [lantX - 0.32 * S, wallBaseY + 1.66 * S, lantZ + 0.06 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        animGroup.add(lantCap, lantGlass, lantBot);

        // Right-Side Tactical Map Lectern & Dispatch Chest (clamped inside plinth)
        const mapX = Math.max(-plinthHalfW + 0.34 * S, -(L.wallW * 0.5 + 0.36 * S));
        const mapZ = -0.18 * S;
        const mapStand = makeMesh('tactical_map_stand', makeRoundedBox(0.42 * S, 0.76 * S, 0.68 * S, 0.03 * S, 2, 2.5, 0.86), matTimber);
        mapStand.position.set(mapX, L.plinthH + 0.37 * S, mapZ);
        const mapTop = markNamedPart(makeMesh('tactical_map_board', makeRoundedBox(0.62 * S, 0.08 * S, 0.92 * S, 0.02 * S, 2, 2.5), matTimber));
        mapTop.position.set(mapX, L.plinthH + 0.78 * S, mapZ);
        mapTop.rotation.z = 0.22;
        animGroup.add(mapStand, mapTop);

        const mapDecalMat = makeCanvasDecal('mat_pav_tactical_map', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E8D6B2';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6B4826';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.strokeStyle = '#9C3B34';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(80, 410);
            ctx2d.bezierCurveTo(180, 320, 260, 260, 410, 110);
            ctx2d.stroke();
            ctx2d.fillStyle = '#9C3B34';
            ctx2d.beginPath();
            ctx2d.arc(410, 110, 22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#2C5FA8';
            ctx2d.fillRect(96, 360, 42, 42);
            ctx2d.fillStyle = '#4A3219';
            ctx2d.font = 'bold 34px serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('SECTOR IV', w * 0.5, 76, w - 72);
        }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02 });
        mountSurfaceDecal('tactical_map_sheet', mapTop, mapDecalMat, [0.50 * S, 0.76 * S], { face: '+y', surfaceOffset: 0.006 * S, parent: mapTop });

        const chest = makeMesh('dispatch_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.64 * S, 0.03 * S, 2, 2.5)), matLeather);
        chest.position.set(mapX + 0.02 * S, L.plinthH + 0.16 * S, mapZ - 0.84 * S);
        const chestClasp = makeMesh('dispatch_chest_clasp', makeRoundedBox(0.06 * S, 0.10 * S, 0.12 * S, 0.01 * S, 1, 2.5), matBrass);
        chestClasp.position.set(mapX - 0.22 * S, L.plinthH + 0.20 * S, mapZ - 0.84 * S);
        animGroup.add(chest, chestClasp);
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.deckH, awningZ + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasCommandCamp) {
        const mapSockX = Math.max(-plinthHalfW + 0.34 * S, -(L.wallW * 0.5 + 0.36 * S));
        addSocket('tabletop_center', animGroup, [mapSockX, L.plinthH + 0.86 * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'tome', 'pickup'] });
    }

    addAutoCollider(plinth, { name: 'col_pavilion_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallMesh, { name: 'col_pavilion_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofPitchRad = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    for (const sz of [-1, 1]) {
        addCollider({
            name: `col_pavilion_roof_${sz > 0 ? 'f' : 'b'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, roofBaseY + L.pitchH * 0.5, sz * L.roofD * 0.25],
            rot: [sz * roofPitchRad, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}