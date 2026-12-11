// Asset: arena_stone_obelisk | Pack: greco_roman | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'arena_stone_obelisk',
    name: 'Arena Stone Obelisk',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'obelisk', 'stone', 'monument', 'gladiator', 'greco_roman', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_bronze', options: ['travertine_bronze', 'obsidian_gold', 'sandstone_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.0, step: 0.4 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasRuneBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Travertine Arena Obelisk',
            values: { colorway: 'travertine_bronze', accentColor: '', shaftHeight: 4.8, hasBraziersAndBanner: true, hasRuneBands: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Bare Marker',
            values: { colorway: 'travertine_bronze', accentColor: '', shaftHeight: 3.6, hasBraziersAndBanner: false, hasRuneBands: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Obsidian Spire',
            values: { colorway: 'obsidian_gold', accentColor: '', shaftHeight: 6.0, hasBraziersAndBanner: true, hasRuneBands: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Arena Monument',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', shaftHeight: 5.2, hasBraziersAndBanner: true, hasRuneBands: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Runed Sandstone Pillar',
            values: { colorway: 'sandstone_jade', accentColor: '#00E5FF', shaftHeight: 4.4, hasBraziersAndBanner: false, hasRuneBands: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['colosseum_arch_wall', 'gladiator_weapon_rack', 'roman_victory_brazier', 'imperial_laurel_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_bronze', 'obsidian_gold', 'sandstone_jade'], 'travertine_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 3.6, 6.0, 4.8);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const hasRuneBands = options.hasRuneBands !== undefined ? Boolean(options.hasRuneBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasBraziersAndBanner, hasRuneBands, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_bronze: { stone: '#C9BFA9', trim: '#7A7368', bronze: '#C79545', banner: '#B8333E', glow: '#FF9E2C' },
        obsidian_gold: { stone: '#4B505B', trim: '#32363F', bronze: '#DDA94B', banner: '#8E2938', glow: '#FF8A2B' },
        sandstone_jade: { stone: '#D7BA8C', trim: '#8F7552', bronze: '#B89B5E', banner: '#2E7A5E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 3.10 * S, plinthD: 3.10 * S, plinthH1: 0.28 * S,
        plinthMidW: 2.46 * S, plinthMidD: 2.46 * S, plinthH2: 0.26 * S,
        pedW: 1.66 * S, pedD: 1.66 * S, pedH: 1.28 * S, pedTaper: 0.94,
        corniceW: 1.84 * S, corniceD: 1.84 * S, corniceH: 0.20 * S,
        collarW: 1.32 * S, collarH: 0.22 * S,
        shaftW: 1.06 * S, shaftH: shaftHeight * S, shaftTaper: 0.56,
        pyraH: 0.88 * S,
        rShield: 0.34 * S, rRivet: 0.036 * S, rGem: 0.11 * S,
        rBowl: 0.24 * S, rPole: 0.042 * S
    });

    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_obelisk_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matBronze = makeMat('mat_obelisk_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_obelisk_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBanner = makeMat('mat_obelisk_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matMoss = makeMat('mat_obelisk_moss', 'primary_surface', {
        color: '#4F8A42', roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_obelisk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim, primaryColor: pal.bronze, accentColor: '#F3DFB2'
        });
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = Math.round(w * 0.032);
        ctx2d.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx2d.fillStyle = '#FFF4D4';
        ctx2d.font = `bold ${Math.round(h * 0.13)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARENA IV', w * 0.5, h * 0.82, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_trim) matByName.mat_obelisk_trim.color.set(p.trim);
        if (matByName.mat_obelisk_bronze) matByName.mat_obelisk_bronze.color.set(p.bronze);
        if (matByName.mat_obelisk_banner) matByName.mat_obelisk_banner.color.set(p.banner);
        if (matByName.mat_obelisk_glow) {
            matByName.mat_obelisk_glow.color.set(g);
            setDayEmissive(matByName.mat_obelisk_glow, g, 0.24);
            setNightEmissive(matByName.mat_obelisk_glow, g, 1.55);
        }
    });

    // 1. Stepped Plinth & Pedestal Base
    const plinthBase = markNamedPart(makeMesh('obelisk_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.07 * S, 2, 2.45)), matTrim));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const midBaseY = L.plinthH1 - 0.02 * S;
    const plinthMid = markNamedPart(makeMesh('obelisk_plinth_mid', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMidW, L.plinthH2, L.plinthMidD, 0.06 * S, 2, 2.45)), matStone));
    plinthMid.position.set(0, midBaseY + L.plinthH2 * 0.5, 0);
    animGroup.add(plinthMid);

    const pedBaseY = midBaseY + L.plinthH2 - 0.02 * S;
    const pedBlock = markNamedPart(makeMesh('obelisk_pedestal_block', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.06 * S, 2, 2.4, L.pedTaper)), matStone));
    pedBlock.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedBlock);

    const corniceBaseY = pedBaseY + L.pedH - 0.02 * S;
    const pedCornice = markNamedPart(makeMesh('obelisk_pedestal_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.05 * S, 2, 2.45, 1.05)), matTrim));
    pedCornice.position.set(0, corniceBaseY + L.corniceH * 0.5, 0);
    animGroup.add(pedCornice);

    // 4 Corner Buttress Quoins
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.pedH * 0.78, 0.32 * S, 0.04 * S, 2, 2.4, 0.70));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`pedestal_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            b.position.set(sx * (L.pedW * 0.47), pedBaseY + L.pedH * 0.38, sz * (L.pedD * 0.47));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // Front & Back Recessed Arena Relief Plaques
    const pedMidY = pedBaseY + L.pedH * 0.52;
    const pedSlope = Math.atan2(L.pedD * 0.5 * (1 - L.pedTaper), L.pedH);
    const pedHalfAtMid = L.pedD * 0.5 * (1 - (1 - L.pedTaper) * 0.52);
    const plaqueGeo = makeRecessedPanel(0.92 * S, 0.76 * S, 0.14 * S, 0.08 * S, 0.07 * S, 0.015 * S);
    for (const [tag, sz, ry, face] of [['front', 1, 0, '+z'], ['back', -1, Math.PI, '+z']]) {
        const pf = markNamedPart(makeMesh(`plaque_frame_${tag}`, plaqueGeo, matTrim));
        pf.position.set(0, pedMidY, sz * (pedHalfAtMid + 0.055 * S));
        pf.rotation.set(0, ry, 0);
        pf.rotateX(-pedSlope);
        animGroup.add(pf);
        mountSurfaceDecal(`plaque_decal_${tag}`, pf, plaqueDecalMat, [0.70 * S, 0.56 * S], {
            face, insideRecess: true, recessDepth: 0.07 * S, surfaceOffset: 0.008 * S, parent: pf
        });
    }
    plaqueGeo.dispose();

    // Left & Right Bronze Medallion Shields + Rivets
    const shieldGeo = makeLatheProfile([
        [0, 0], [L.rShield, 0], [L.rShield * 0.96, 0.045 * S], [L.rShield * 0.62, 0.085 * S], [0, 0.11 * S]
    ], 16);
    const rivetGeo = makeSmoothBlob(L.rRivet, { wSeg: 8, hSeg: 6, amp: 0.04 });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const shield = markNamedPart(makeMesh(`side_shield_${tag}`, shieldGeo, matBronze));
        shield.position.set(sx * (pedHalfAtMid + 0.01 * S), pedMidY, 0);
        shield.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(shield);
        for (const [ri, dy, dz] of [[1, 0.28 * S, 0.28 * S], [2, 0.28 * S, -0.28 * S], [3, -0.28 * S, 0.28 * S], [4, -0.28 * S, -0.28 * S]]) {
            const rv = makeMesh(`side_rivet_${tag}_${ri}`, rivetGeo, matBronze);
            rv.position.set(sx * (pedHalfAtMid + 0.025 * S), pedMidY + dy, dz);
            animGroup.add(rv);
        }
    }
    shieldGeo.dispose();

    // 2. Obelisk Collar, Tapered Monolith Shaft & Pyramidion Apex
    const collarBaseY = corniceBaseY + L.corniceH - 0.02 * S;
    const baseCollar = markNamedPart(makeMesh('obelisk_base_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.04 * S, 2, 2.4, 0.90)), matBronze));
    baseCollar.position.set(0, collarBaseY + L.collarH * 0.5, 0);
    animGroup.add(baseCollar);

    const shaftBaseY = collarBaseY + L.collarH - 0.03 * S;
    const shaftMesh = markNamedPart(makeMesh('obelisk_shaft_main', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.05 * S, 2, 2.35, L.shaftTaper)), matStone));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const shaftTopW = L.shaftW * L.shaftTaper;
    const shaftSlope = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const evalShaftHalfW = (u) => L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * u);

    // 4 Lower Bronze Corner Fluting Ribs
    const ribH = L.shaftH * 0.34;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, ribH, 0.11 * S, 0.02 * S, 1, 2.5, 0.84));
    const ribMidU = 0.17;
    const ribOff = evalShaftHalfW(ribMidU) - 0.015 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`shaft_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matBronze);
            rib.position.set(sx * ribOff, shaftBaseY + ribH * 0.5, sz * ribOff);
            rib.rotation.set(-sz * shaftSlope, 0, sx * shaftSlope);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const neckBaseY = shaftBaseY + L.shaftH - 0.04 * S;
    const neckCollar = markNamedPart(makeMesh('obelisk_neck_collar', bakeConvexEdgeHighlight(makeRoundedBox(shaftTopW + 0.12 * S, 0.16 * S, shaftTopW + 0.12 * S, 0.03 * S, 2, 2.45)), matBronze));
    neckCollar.position.set(0, neckBaseY + 0.08 * S, 0);
    animGroup.add(neckCollar);

    const pyraBaseY = neckBaseY + 0.13 * S;
    const rPyraBase = (shaftTopW + 0.04 * S) * Math.SQRT1_2;
    const pyraGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [rPyraBase, 0], [rPyraBase * 0.94, 0.07 * S], [0, L.pyraH]
    ], 4)));
    const pyraMesh = markNamedPart(makeMesh('obelisk_pyramidion', pyraGeo, matBronze));
    pyraMesh.position.set(0, pyraBaseY, 0);
    pyraMesh.rotation.y = Math.PI * 0.25;
    animGroup.add(pyraMesh);

    // 4 Pyramidion Corner Clamps
    const clampGeo = makeRoundedBox(0.10 * S, 0.22 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    const clampOff = shaftTopW * 0.48;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cl = makeMesh(`pyra_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matTrim);
            cl.position.set(sx * clampOff, pyraBaseY + 0.08 * S, sz * clampOff);
            animGroup.add(cl);
        }
    }
    clampGeo.dispose();

    const apexTopY = pyraBaseY + L.pyraH;
    const finialGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.16 * S, 0.06 * S], [0.09 * S, 0.12 * S], [0, 0.14 * S]
    ], 12);
    const apexFinial = markNamedPart(makeMesh('obelisk_apex_finial', finialGeo, matBronze));
    apexFinial.position.set(0, apexTopY - 0.05 * S, 0);
    animGroup.add(apexFinial);

    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rGem, { wSeg: 6, hSeg: 5, amp: 0.05, scaleY: 1.45 })));
    const apexGem = markNamedPart(makeMesh('obelisk_apex_gem', apexGemGeo, matGlow, false));
    apexGem.position.set(0, apexTopY + 0.14 * S, 0);
    animGroup.add(apexGem);

    // 3. Optional Bronze Containment Bands & Glowing Recessed Rune Tablets
    if (hasRuneBands) {
        for (const [bi, u] of [[1, 0.36], [2, 0.72]]) {
            const bw = evalShaftHalfW(u) * 2 + 0.08 * S;
            const by = shaftBaseY + L.shaftH * u;
            const band = markNamedPart(makeMesh(`shaft_band_${bi}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.14 * S, bw, 0.028 * S, 2, 2.5)), matBronze));
            band.position.set(0, by, 0);
            animGroup.add(band);
            for (const [rx, rz] of [[0, bw * 0.5], [0, -bw * 0.5], [bw * 0.5, 0], [-bw * 0.5, 0]]) {
                const rv = makeMesh(`band_rivet_${bi}_${rx !== 0 ? (rx > 0 ? 'l' : 'r') : (rz > 0 ? 'f' : 'b')}`, rivetGeo, matIron);
                rv.position.set(rx, by, rz);
                animGroup.add(rv);
            }
        }

        const runeU = 0.54;
        const runeY = shaftBaseY + L.shaftH * runeU;
        const runeOff = evalShaftHalfW(runeU) + 0.032 * S;
        const runeFrameGeo = makeRecessedPanel(0.32 * S, 1.08 * S, 0.10 * S, 0.05 * S, 0.05 * S, 0.012 * S);
        const runeBarGeo = makeRoundedBox(0.14 * S, 0.84 * S, 0.035 * S, 0.01 * S, 1, 2.6);
        for (const [tag, px, pz, ry] of [
            ['f', 0, runeOff, 0],
            ['b', 0, -runeOff, Math.PI],
            ['l', runeOff, 0, Math.PI * 0.5],
            ['r', -runeOff, 0, -Math.PI * 0.5]
        ]) {
            const rf = markNamedPart(makeMesh(`rune_tablet_${tag}`, runeFrameGeo, matTrim));
            rf.position.set(px, runeY, pz);
            rf.rotation.set(0, ry, 0);
            rf.rotateX(-shaftSlope);
            const rc = makeMesh(`rune_core_${tag}`, runeBarGeo, matGlow, false);
            rc.position.set(0, 0, 0.018 * S);
            rf.add(rc);
            animGroup.add(rf);
        }
        runeFrameGeo.dispose();
        runeBarGeo.dispose();
    }

    // 4. Optional Twin Arena Braziers & Hero Asymmetric Champion Banner
    if (hasBraziersAndBanner) {
        const bPosX = Math.min(L.plinthW * 0.5 - 0.38 * S, 1.12 * S);
        const bPosZ = Math.min(L.plinthD * 0.5 - 0.38 * S, 1.12 * S);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.20 * S, 0.12 * S], [L.rBowl, 0.24 * S],
            [L.rBowl * 0.88, 0.25 * S], [0.14 * S, 0.13 * S], [0, 0.12 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
        const bBaseGeo = makeRoundedBox(0.42 * S, 0.20 * S, 0.42 * S, 0.03 * S, 2, 2.45);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * bPosX;
            const bz = bPosZ;
            const bBase = makeMesh(`brazier_pedestal_${tag}`, bBaseGeo, matTrim);
            bBase.position.set(bx, L.plinthH1 + 0.08 * S, bz);
            animGroup.add(bBase);

            const bowlY = L.plinthH1 + 0.62 * S;
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(bx, bowlY, bz);
            animGroup.add(bowl);

            for (let li = 0; li < 3; li++) {
                const ang = (li / 3) * Math.PI * 2 + Math.PI * 0.16;
                makeStrutBetween(
                    `brazier_leg_${tag}_${li + 1}`,
                    [bx + Math.cos(ang) * 0.14 * S, L.plinthH1 + 0.16 * S, bz + Math.sin(ang) * 0.14 * S],
                    [bx + Math.cos(ang) * 0.17 * S, bowlY + 0.16 * S, bz + Math.sin(ang) * 0.17 * S],
                    0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S }
                );
            }

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(bx, bowlY + 0.22 * S, bz);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        bBaseGeo.dispose();

        // Hero Asymmetric Champion Banner Pole (+X, -Z on Tier 2)
        const banX = L.plinthMidW * 0.5 - 0.24 * S;
        const banZ = -(L.plinthMidD * 0.5 - 0.24 * S);
        const banBaseY = midBaseY + L.plinthH2 - 0.02 * S;
        const poleH = 2.65 * S;

        const poleFoot = makeMesh('banner_pole_foot', makeRoundedBox(0.28 * S, 0.18 * S, 0.28 * S, 0.03 * S, 2, 2.45), matTrim);
        poleFoot.position.set(banX, banBaseY + 0.09 * S, banZ);
        animGroup.add(poleFoot);

        const poleGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.25, 0], [L.rPole, 0.18 * S], [L.rPole * 0.85, poleH],
            [L.rPole * 1.6, poleH + 0.08 * S], [0, poleH + 0.28 * S]
        ], 10);
        const poleMesh = markNamedPart(makeMesh('banner_pole', poleGeo, matBronze));
        poleMesh.position.set(banX, banBaseY + 0.14 * S, banZ);
        animGroup.add(poleMesh);

        const crossY = banBaseY + poleH - 0.12 * S;
        makeStrutBetween('banner_crossbar', [banX - 0.02 * S, crossY, banZ], [banX + 0.56 * S, crossY, banZ], 0.026 * S, matBronze, { parent: animGroup, embed: 0.02 * S });

        const clothGeo = makeSubdividedSheet(0.46 * S, 1.38 * S, 0.022 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.06 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const clothMesh = markNamedPart(makeMesh('arena_banner_cloth', clothGeo, matBanner));
        clothMesh.receiveShadow = false;
        clothMesh.position.set(banX + 0.30 * S, crossY - 0.05 * S, banZ);
        animGroup.add(clothMesh);

        for (const dx of [0.14 * S, 0.44 * S]) {
            makeStrutBetween(`banner_ring_${dx > 0.3 * S ? 'outer' : 'inner'}`, [banX + dx, crossY + 0.01 * S, banZ], [banX + dx, crossY - 0.08 * S, banZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
    }

    rivetGeo.dispose();

    // 5. Grounded Diorama Scatter (Chiseled Arena Pavers & Vinyl Moss Tufts)
    const rubbleCoords = [
        [L.plinthW * 0.46, 0.10 * S, -L.plinthD * 0.44, 0.38 * S, 0.20 * S, 0.32 * S],
        [-L.plinthW * 0.48, 0.09 * S, -L.plinthD * 0.36, 0.34 * S, 0.18 * S, 0.28 * S],
        [-L.plinthW * 0.45, 0.08 * S, L.plinthD * 0.46, 0.30 * S, 0.16 * S, 0.26 * S]
    ];
    for (const [idx, [rx, ry, rz, rw, rh, rd]] of rubbleCoords.entries()) {
        const rb = makeMesh(`arena_rubble_${idx + 1}`, bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(rw, rh, rd, 0.04 * S, 1, 2.3))), matStone);
        rb.position.set(rx, ry, rz);
        rb.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.06);
        animGroup.add(rb);
    }

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.2 });
    for (const [mi, mx, mz] of [
        [1, -L.plinthW * 0.42, L.plinthD * 0.38],
        [2, L.plinthW * 0.40, -L.plinthD * 0.38],
        [3, -L.plinthW * 0.34, -L.plinthD * 0.44]
    ]) {
        const moss = makeMesh(`arena_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH1 + 0.04 * S, mz);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, apexTopY + 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, pedMidY, pedHalfAtMid + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthMid, pedBlock, pedCornice], {
        name: 'col_obelisk_base', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([shaftMesh, pyraMesh], {
        name: 'col_obelisk_shaft', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}