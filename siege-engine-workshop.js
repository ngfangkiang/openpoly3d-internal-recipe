// Asset: siege_engine_workshop | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi miniature diorama
export const meta = {
    id: 'siege_engine_workshop',
    name: 'Medieval Siege Engine Workshop',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'craft_station'],
    sceneTags: ['building', 'workshop', 'siege', 'medieval', 'forge', 'craft', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'royal_crimson', 'siege_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.4, max: 5.6, step: 0.3 },
        hasCraneAndForge: { type: 'boolean', group: 'structure', default: true },
        hasYardProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Oak Workshop',
            values: { colorway: 'iron_oak', accentColor: '', footprintWidth: 5.0, hasCraneAndForge: true, hasYardProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Carpenter Shed',
            values: { colorway: 'iron_oak', accentColor: '', footprintWidth: 4.4, hasCraneAndForge: false, hasYardProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Siege Arsenal',
            values: { colorway: 'royal_crimson', accentColor: '', footprintWidth: 5.6, hasCraneAndForge: true, hasYardProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Forge Shift',
            values: { colorway: 'siege_slate', accentColor: '#FF8A2B', footprintWidth: 5.0, hasCraneAndForge: true, hasYardProps: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Timber Yard',
            values: { colorway: 'royal_crimson', accentColor: '#FFB347', footprintWidth: 4.7, hasCraneAndForge: false, hasYardProps: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_trebuchet_catapult', 'iron_battering_ram', 'siege_engineer_vinyl', 'wooden_ballista_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'royal_crimson', 'siege_slate'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 5.6, 5.0);
    const hasCraneAndForge = options.hasCraneAndForge !== undefined ? Boolean(options.hasCraneAndForge) : true;
    const hasYardProps = options.hasYardProps !== undefined ? Boolean(options.hasYardProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasCraneAndForge, hasYardProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iron_oak: { plaster: '#ECE2CF', timber: '#6B4424', oak: '#9C6B3F', stone: '#757E8A', roof: '#4A5768', banner: '#B83A3A', glow: '#FF9E2C', ember: '#FF5E1A' },
        royal_crimson: { plaster: '#F2E8DA', timber: '#5A351E', oak: '#A57242', stone: '#6E747E', roof: '#8B323C', banner: '#2F5FA8', glow: '#FFB347', ember: '#FF6A22' },
        siege_slate: { plaster: '#E2DDD2', timber: '#4F3725', oak: '#875D38', stone: '#616A76', roof: '#374759', banner: '#C68B2C', glow: '#FF8A2B', ember: '#FF4E18' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const emberHex = resolveHex(accentColor, pal.ember);

    const wallWBase = footprintWidth - 0.65;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.65) * S,
        plinthH: 0.24 * S,
        plinthD: 5.25 * S,
        hallX: -0.26 * S,
        hallZ: -0.36 * S,
        wallW: wallWBase * S,
        wallH: 2.68 * S,
        wallD: 3.30 * S,
        wallTaper: clamp(roleProfile.wallTaper, 0.91, 0.96, 0.94),
        roofW: (wallWBase + 0.86) * S,
        roofD: 4.18 * S,
        pitchH: 1.92 * S,
        roofThick: 0.17 * S,
        roofSag: clamp(roleProfile.roofSag, 0.06, 0.14, 0.10) * S,
        hasCraneAndForge,
        hasYardProps
    });

    const matPlaster = makeMat('mat_ws_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_ws_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matOak = makeMat('mat_ws_oak', 'wood_natural', { color: pal.oak, roughness: 0.70, metalness: 0.02 });
    const matStone = makeMat('mat_ws_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_ws_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_ws_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ws_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_ws_rope', 'cloth_accent', { color: '#C7A978', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matBanner = makeMat('mat_ws_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGrass = makeMat('mat_ws_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_ws_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matEmber = makeMat('mat_ws_forge_ember', 'emissive_core', {
        color: emberHex, roughness: 0.20, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const g = rHex(applied.accentColor, p.glow);
        const e = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ws_plaster) matByName.mat_ws_plaster.color.set(p.plaster);
        if (matByName.mat_ws_timber) matByName.mat_ws_timber.color.set(p.timber);
        if (matByName.mat_ws_oak) matByName.mat_ws_oak.color.set(p.oak);
        if (matByName.mat_ws_stone) matByName.mat_ws_stone.color.set(p.stone);
        if (matByName.mat_ws_roof) matByName.mat_ws_roof.color.set(p.roof);
        if (matByName.mat_ws_banner) matByName.mat_ws_banner.color.set(p.banner);
        if (matByName.mat_ws_window_glow) {
            matByName.mat_ws_window_glow.color.set(g);
            setDayEmissive(matByName.mat_ws_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_ws_window_glow, g, 1.45);
        }
        if (matByName.mat_ws_forge_ember) {
            matByName.mat_ws_forge_ember.color.set(e);
            setDayEmissive(matByName.mat_ws_forge_ember, e, 0.45);
            setNightEmissive(matByName.mat_ws_forge_ember, e, 1.65);
        }
    });

    const plinth = markNamedPart(makeMesh('workshop_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPad = makeMesh('workshop_yard_cobble', makeRoundedBox(L.plinthW - 0.30 * S, 0.05 * S, L.plinthD - 0.30 * S, 0.02 * S, 2, 2.5), matStone);
    yardPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(yardPad);

    const wallBaseY = L.plinthH + 0.02 * S;
    const hallMesh = markNamedPart(makeMesh('workshop_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    hallMesh.position.set(L.hallX, wallBaseY + L.wallH * 0.5, L.hallZ);
    animGroup.add(hallMesh);

    const stoneDado = makeMesh('workshop_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.66 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(L.hallX, wallBaseY + 0.33 * S, L.hallZ);
    animGroup.add(stoneDado);

    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.06 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`timber_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTimber);
            cp.position.set(L.hallX + sx * (L.wallW * 0.475), wallBaseY + L.wallH * 0.5, L.hallZ + sz * (L.wallD * 0.475));
            animGroup.add(cp);
        }
    }
    cornerPostGeo.dispose();

    const beltBeamY = wallBaseY + 1.98 * S;
    const taperAtBelt = 1 - (1 - L.wallTaper) * ((beltBeamY - wallBaseY) / L.wallH);
    const beltBeamF = makeMesh('timber_belt_front', makeRoundedBox(L.wallW * taperAtBelt + 0.12 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5), matTimber);
    beltBeamF.position.set(L.hallX, beltBeamY, L.hallZ + L.wallD * 0.5 * taperAtBelt + 0.01 * S);
    const beltBeamB = makeMesh('timber_belt_back', makeRoundedBox(L.wallW * taperAtBelt + 0.12 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5), matTimber);
    beltBeamB.position.set(L.hallX, beltBeamY, L.hallZ - L.wallD * 0.5 * taperAtBelt - 0.01 * S);
    animGroup.add(beltBeamF, beltBeamB);

    for (const sx of [-1, 1]) {
        const bx = L.hallX + sx * (L.wallW * 0.48 * taperAtBelt);
        makeStrutBetween(`side_brace_${sx > 0 ? 'l' : 'r'}_a`, [bx, wallBaseY + 0.64 * S, L.hallZ - L.wallD * 0.42], [bx, beltBeamY, L.hallZ + L.wallD * 0.42], 0.065 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`side_brace_${sx > 0 ? 'l' : 'r'}_b`, [bx, wallBaseY + 0.64 * S, L.hallZ + L.wallD * 0.42], [bx, beltBeamY, L.hallZ - L.wallD * 0.42], 0.065 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }
    const backWallZ = L.hallZ - L.wallD * 0.48 * taperAtBelt;
    makeStrutBetween('back_brace_l', [L.hallX + L.wallW * 0.18, wallBaseY + 0.64 * S, backWallZ], [L.hallX + L.wallW * 0.44, beltBeamY, backWallZ], 0.06 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('back_brace_r', [L.hallX - L.wallW * 0.18, wallBaseY + 0.64 * S, backWallZ], [L.hallX - L.wallW * 0.44, beltBeamY, backWallZ], 0.06 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('workshop_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.hallX, roofBaseY, L.hallZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('workshop_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(L.hallX, roofBaseY + L.pitchH + 0.06 * S, L.hallZ);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.02 * S], [0.11 * S, 0.10 * S], [0.05 * S, 0.18 * S], [0, 0.24 * S]], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matIron);
        fin.position.set(L.hallX + sx * (L.roofW * 0.5 + 0.08 * S), roofBaseY + L.pitchH + 0.06 * S, L.hallZ);
        fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`workshop_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(L.hallX + sgn * (L.wallW * 0.44), roofBaseY, L.hallZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const dormerX = L.hallX - 0.55 * S;
    const dormerZ = L.hallZ + L.roofD * 0.24;
    const dormerY = roofBaseY + L.pitchH * 0.46;
    const dormerBox = makeMesh('roof_dormer_body', makeRoundedBox(0.92 * S, 0.72 * S, 0.86 * S, 0.04 * S, 2, 2.5), matTimber);
    dormerBox.position.set(dormerX, dormerY, dormerZ);
    const dormerRoof = makeMesh('roof_dormer_cap', makeFlaredRoof(1.18 * S, 0.44 * S, 1.06 * S, 0.11 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(dormerX, dormerY + 0.30 * S, dormerZ + 0.06 * S);
    const dormerGlass = makeMesh('roof_dormer_glass', makeRoundedBox(0.56 * S, 0.40 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    dormerGlass.position.set(dormerX, dormerY - 0.02 * S, dormerZ + 0.42 * S);
    animGroup.add(dormerBox, dormerRoof, dormerGlass);

    const doorX = L.hallX - 0.38 * S;
    const doorZ = L.hallZ + L.wallD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('siege_bay_door_frame', makeRecessedPanel(1.66 * S, 1.88 * S, 0.26 * S, 0.12 * S, 0.18 * S, 0.025 * S), matTimber));
    doorFrame.position.set(doorX, wallBaseY + 0.94 * S, doorZ);
    animGroup.add(doorFrame);

    for (const sd of [-1, 1]) {
        const leaf = makeMesh(`siege_door_leaf_${sd > 0 ? 'l' : 'r'}`, makeRoundedBox(0.68 * S, 1.62 * S, 0.08 * S, 0.02 * S, 1, 2.5), matOak);
        leaf.position.set(doorX + sd * 0.36 * S, wallBaseY + 0.92 * S, doorZ + 0.01 * S);
        animGroup.add(leaf);
        for (const hy of [0.46 * S, 1.36 * S]) {
            const strap = makeMesh(`door_hinge_${sd > 0 ? 'l' : 'r'}_${hy > S ? 't' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.6)), matIron);
            strap.position.set(doorX + sd * 0.42 * S, wallBaseY + hy, doorZ + 0.055 * S);
            animGroup.add(strap);
        }
        const ring = makeMesh(`door_pull_${sd > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, -0.02 * S], [0.07 * S, -0.02 * S], [0.07 * S, 0.02 * S], [0, 0.02 * S]], 10), matBrass);
        ring.position.set(doorX + sd * 0.11 * S, wallBaseY + 0.92 * S, doorZ + 0.065 * S);
        ring.rotation.x = Math.PI * 0.5;
        animGroup.add(ring);
    }

    const rampSlab = makeMesh('siege_bay_ramp', makeRoundedBox(1.86 * S, 0.10 * S, 0.62 * S, 0.025 * S, 2, 2.5), matOak);
    rampSlab.position.set(doorX, L.plinthH + 0.045 * S, doorZ + 0.34 * S);
    rampSlab.rotation.x = 0.08;
    animGroup.add(rampSlab);

    const doorCanopy = makeMesh('siege_bay_awning', makeRoundedBox(2.14 * S, 0.14 * S, 0.84 * S, 0.03 * S, 2, 2.4), matRoof);
    doorCanopy.position.set(doorX, wallBaseY + 2.08 * S, doorZ + 0.38 * S);
    doorCanopy.rotation.x = 0.26;
    animGroup.add(doorCanopy);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}`, [doorX + sgn * 0.84 * S, wallBaseY + 1.54 * S, L.hallZ + L.wallD * 0.48], [doorX + sgn * 0.84 * S, wallBaseY + 2.00 * S, doorZ + 0.68 * S], 0.05 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const crestPlaque = markNamedPart(makeMesh('workshop_guild_crest_plaque', makeRoundedBox(0.76 * S, 0.56 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTimber));
    crestPlaque.position.set(doorX, wallBaseY + 2.34 * S, doorZ + 0.06 * S);
    animGroup.add(crestPlaque);

    const guildCrestMat = makeCanvasDecal('mat_ws_guild_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.banner });
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = Math.max(4, w * 0.022);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SIEGE WORKS', w * 0.5, h * 0.88, w * 0.86);
    }, { width: 512, height: 384, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('workshop_crest_decal', crestPlaque, guildCrestMat, [0.64 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup });

    const lanternX = doorX + 1.06 * S;
    const lanternY = wallBaseY + 1.62 * S;
    const lanternZ = doorZ + 0.22 * S;
    makeStrutBetween('lantern_bracket', [lanternX, lanternY + 0.26 * S, L.hallZ + L.wallD * 0.48], [lanternX, lanternY + 0.26 * S, lanternZ + 0.08 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [lanternX, lanternY + 0.26 * S, lanternZ], [lanternX, lanternY + 0.10 * S, lanternZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanternCap = makeMesh('workshop_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0.01 * S], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 8), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.04 * S, lanternZ);
    const lanternCore = makeMesh('workshop_lantern_glow', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false);
    lanternCore.position.set(lanternX, lanternY - 0.05 * S, lanternZ);
    animGroup.add(lanternCap, lanternCore);

    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.46 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.hallX + L.wallW * 0.30, L.hallZ + L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.hallX - L.wallW * 0.26, L.hallZ - L.wallD * 0.5 * taperAtWin - 0.02 * S, Math.PI, -slopeZ],
        [3, L.hallX + L.wallW * 0.26, L.hallZ - L.wallD * 0.5 * taperAtWin - 0.02 * S, Math.PI, -slopeZ],
        [4, L.hallX + L.wallW * 0.5 * taperAtWin + 0.02 * S, L.hallZ - 0.10 * S, Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`workshop_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`workshop_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`workshop_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.43 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    const rearLoftDoor = makeMesh('rear_loft_hatch', makeRecessedPanel(0.92 * S, 0.98 * S, 0.18 * S, 0.08 * S, 0.11 * S, 0.02 * S), matOak);
    rearLoftDoor.position.set(L.hallX, wallBaseY + 2.02 * S, L.hallZ - L.wallD * 0.5 * taperAtBelt - 0.02 * S);
    rearLoftDoor.rotation.y = Math.PI;
    animGroup.add(rearLoftDoor);
    makeStrutBetween('rear_hoist_beam', [L.hallX, roofBaseY + 0.18 * S, L.hallZ - L.wallD * 0.40], [L.hallX, roofBaseY + 0.18 * S, L.hallZ - L.wallD * 0.5 - 0.52 * S], 0.06 * S, matTimber, { parent: animGroup, embed: 0.04 * S });

    if (L.hasCraneAndForge) {
        const forgeX = L.hallX - L.wallW * 0.5 - 0.34 * S;
        const forgeZ = L.hallZ - 0.18 * S;
        const chimH = L.wallH + L.pitchH + 0.45 * S;
        const chimney = markNamedPart(makeMesh('forge_chimney_stack', makeRoundedBox(0.84 * S, chimH, 0.92 * S, 0.06 * S, 2, 2.5, 0.84), matStone));
        chimney.position.set(forgeX, wallBaseY + chimH * 0.5, forgeZ);
        const chimCap = makeMesh('forge_chimney_cap', makeRoundedBox(0.96 * S, 0.20 * S, 1.04 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(forgeX, wallBaseY + chimH + 0.04 * S, forgeZ);
        animGroup.add(chimney, chimCap);

        const hearthBox = markNamedPart(makeMesh('forge_hearth_alcove', makeRecessedPanel(0.32 * S, 0.88 * S, 0.86 * S, 0.10 * S, 0.20 * S, 0.02 * S, { upAxis: '-x' }), matStone));
        hearthBox.position.set(forgeX - 0.40 * S, wallBaseY + 0.72 * S, forgeZ);
        const emberBed = makeMesh('forge_ember_coals', makeRoundedBox(0.18 * S, 0.16 * S, 0.58 * S, 0.04 * S, 1, 2.4), matEmber, false);
        emberBed.position.set(forgeX - 0.36 * S, wallBaseY + 0.44 * S, forgeZ);
        animGroup.add(hearthBox, emberBed);
        for (const gz of [-0.18 * S, 0, 0.18 * S]) {
            makeStrutBetween(`hearth_grate_${gz.toFixed(2)}`, [forgeX - 0.50 * S, wallBaseY + 0.36 * S, forgeZ + gz], [forgeX - 0.50 * S, wallBaseY + 0.94 * S, forgeZ + gz], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const anvilX = Math.max(-L.plinthW * 0.5 + 0.45 * S, forgeX - 0.28 * S);
        const anvilZ = Math.min(L.plinthD * 0.5 - 0.52 * S, forgeZ + 1.06 * S);
        const stump = makeMesh('forge_anvil_stump', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.21 * S, 0.44 * S], [0, 0.44 * S]], 10), matTimber);
        stump.position.set(anvilX, L.plinthH + 0.02 * S, anvilZ);
        const anvilBase = makeMesh('forge_anvil_body', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matIron);
        anvilBase.position.set(anvilX, L.plinthH + 0.54 * S, anvilZ);
        const anvilHorn = makeMesh('forge_anvil_horn', makeLatheProfile([[0, 0], [0.09 * S, 0.01 * S], [0.03 * S, 0.24 * S], [0, 0.26 * S]], 8), matIron);
        anvilHorn.position.set(anvilX, L.plinthH + 0.58 * S, anvilZ + 0.21 * S);
        anvilHorn.rotation.x = Math.PI * 0.5;
        animGroup.add(stump, anvilBase, anvilHorn);

        const mastX = Math.min(L.plinthW * 0.5 - 0.48 * S, L.hallX + L.wallW * 0.5 + 0.46 * S);
        const mastZ = L.hallZ + 0.62 * S;
        const mastH = L.wallH + 1.05 * S;
        const craneMast = markNamedPart(makeMesh('hoist_crane_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, mastH, 0.26 * S, 0.03 * S, 2, 2.5)), matTimber));
        craneMast.position.set(mastX, L.plinthH + mastH * 0.5, mastZ);
        animGroup.add(craneMast);

        const boomTipX = Math.min(L.plinthW * 0.5 - 0.42 * S, mastX + 0.58 * S);
        const boomTipY = L.plinthH + mastH + 0.34 * S;
        const boomTipZ = Math.min(L.plinthD * 0.5 - 0.62 * S, mastZ + 1.08 * S);
        makeStrutBetween('hoist_crane_jib', [mastX, L.plinthH + mastH - 0.38 * S, mastZ], [boomTipX, boomTipY, boomTipZ], 0.09 * S, matTimber, { parent: animGroup, embed: 0.06 * S });
        makeStrutBetween('hoist_crane_strut', [mastX, L.plinthH + mastH - 1.18 * S, mastZ], [mastX + (boomTipX - mastX) * 0.64, L.plinthH + mastH + 0.08 * S, mastZ + (boomTipZ - mastZ) * 0.64], 0.065 * S, matTimber, { parent: animGroup, embed: 0.05 * S });
        makeStrutBetween('hoist_wall_tie', [L.hallX + L.wallW * 0.46, wallBaseY + L.wallH - 0.36 * S, mastZ], [mastX, wallBaseY + L.wallH - 0.36 * S, mastZ], 0.07 * S, matIron, { parent: animGroup, embed: 0.05 * S });

        const rPulley = 0.16 * S;
        const pulleyWheel = makeMesh('hoist_pulley_wheel', makeLatheProfile([[0, -0.05 * S], [rPulley, -0.05 * S], [rPulley * 0.78, 0], [rPulley, 0.05 * S], [0, 0.05 * S]], 12), matIron);
        pulleyWheel.position.set(boomTipX, boomTipY - 0.14 * S, boomTipZ);
        pulleyWheel.rotation.z = Math.PI * 0.5;
        animGroup.add(pulleyWheel);

        const rWinch = 0.17 * S;
        const winchDrum = makeMesh('hoist_winch_drum', makeLatheProfile([[0, -0.22 * S], [rWinch * 1.15, -0.22 * S], [rWinch, -0.17 * S], [rWinch, 0.17 * S], [rWinch * 1.15, 0.22 * S], [0, 0.22 * S]], 12), matRope);
        winchDrum.position.set(mastX, L.plinthH + 1.08 * S, mastZ + 0.22 * S);
        winchDrum.rotation.z = Math.PI * 0.5;
        animGroup.add(winchDrum);

        const loadY = L.plinthH + 1.65 * S;
        makeStrutBetween('hoist_rope_vertical', [boomTipX, boomTipY - 0.14 * S, boomTipZ], [boomTipX, loadY, boomTipZ], 0.022 * S, matRope, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('hoist_rope_winch', [mastX, L.plinthH + 1.18 * S, mastZ + 0.22 * S], [boomTipX, boomTipY - 0.14 * S, boomTipZ], 0.02 * S, matRope, { parent: animGroup, embed: 0.03 * S });
        const hungBeam = markNamedPart(makeMesh('hoist_suspended_timber', makeRoundedBox(0.22 * S, 0.22 * S, 1.18 * S, 0.025 * S, 2, 2.5), matOak));
        hungBeam.position.set(boomTipX, loadY - 0.08 * S, boomTipZ);
        hungBeam.rotation.y = 0.22;
        const slingBand = makeMesh('hoist_sling_band', makeRoundedBox(0.26 * S, 0.26 * S, 0.14 * S, 0.02 * S, 1, 2.5), matIron);
        slingBand.position.set(boomTipX, loadY - 0.08 * S, boomTipZ);
        slingBand.rotation.y = 0.22;
        animGroup.add(hungBeam, slingBand);

        const bannerX = L.hallX + L.wallW * 0.34;
        const bannerZ = L.hallZ + L.wallD * 0.5 + 0.12 * S;
        const bannerPole = makeMesh('workshop_banner_bar', makeRoundedBox(0.68 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matIron);
        bannerPole.position.set(bannerX, wallBaseY + 2.38 * S, bannerZ);
        const bannerCloth = makeMesh('workshop_guild_banner', makeRoundedBox(0.54 * S, 0.72 * S, 0.04 * S, 0.012 * S, 2, 2.5), matBanner);
        bannerCloth.position.set(bannerX, wallBaseY + 2.00 * S, bannerZ);
        animGroup.add(bannerPole, bannerCloth);
    }

    if (L.hasYardProps) {
        const cribX = Math.min(L.plinthW * 0.5 - 0.66 * S, L.hallX + L.wallW * 0.38);
        const cribZ = Math.min(L.plinthD * 0.5 - 0.56 * S, L.hallZ + L.wallD * 0.5 + 0.88 * S);
        const ammoCrib = makeMesh('siege_ammo_crib', makeRoundedBox(0.92 * S, 0.14 * S, 0.88 * S, 0.025 * S, 2, 2.5), matTimber);
        ammoCrib.position.set(cribX, L.plinthH + 0.08 * S, cribZ);
        animGroup.add(ammoCrib);

        const rBoulder = 0.20 * S;
        const boulderGeo = makeFaceted(makeSmoothBlob(rBoulder, { wSeg: 8, hSeg: 6, amp: 0.09, seed: 17 }));
        for (const [bi, dx, dy, dz] of [
            [1, -0.20 * S, 0.26 * S, 0.14 * S],
            [2, 0.20 * S, 0.26 * S, 0.14 * S],
            [3, 0, 0.26 * S, -0.18 * S],
            [4, 0, 0.54 * S, 0.02 * S]
        ]) {
            const bMesh = makeMesh(`siege_boulder_${bi}`, boulderGeo, matStone);
            bMesh.position.set(cribX + dx, L.plinthH + dy, cribZ + dz);
            bMesh.rotation.set(rand() * 0.4, rand() * 3.1, rand() * 0.4);
            animGroup.add(bMesh);
        }
        boulderGeo.dispose();

        const wheelX = L.hallX + L.wallW * 0.48 + 0.14 * S;
        const wheelZ = L.hallZ + L.wallD * 0.46 + 0.14 * S;
        const rWheel = 0.46 * S;
        const wheelGroup = new THREE.Group();
        wheelGroup.name = 'spare_siege_wheel_group';
        wheelGroup.position.set(wheelX, L.plinthH + rWheel - 0.01 * S, wheelZ);
        wheelGroup.rotation.set(-0.20, 0.48, 0.12);
        const rimGeo = makeLatheProfile([
            [0, -0.07 * S], [rWheel, -0.07 * S], [rWheel, 0.07 * S], [0, 0.07 * S]
        ], 14);
        const wheelTire = markNamedPart(makeMesh('spare_siege_wheel_tire', rimGeo, matIron));
        wheelTire.rotation.x = Math.PI * 0.5;
        const wheelWood = makeMesh('spare_siege_wheel_wood', makeLatheProfile([
            [0, -0.08 * S], [rWheel * 0.88, -0.08 * S], [rWheel * 0.88, 0.08 * S], [0, 0.08 * S]
        ], 14), matOak);
        wheelWood.rotation.x = Math.PI * 0.5;
        const wheelHub = makeMesh('spare_siege_wheel_hub', makeLatheProfile([
            [0, -0.13 * S], [0.12 * S, -0.13 * S], [0.12 * S, 0.13 * S], [0, 0.13 * S]
        ], 10), matIron);
        wheelHub.rotation.x = Math.PI * 0.5;
        wheelGroup.add(wheelTire, wheelWood, wheelHub);
        for (let si = 0; si < 6; si++) {
            const ang = (si / 6) * Math.PI * 2;
            makeStrutBetween(`wheel_spoke_${si}`, [0, 0, 0], [Math.cos(ang) * rWheel * 0.84, Math.sin(ang) * rWheel * 0.84, 0], 0.026 * S, matTimber, { parent: wheelGroup, embed: 0.02 * S });
        }
        rimGeo.dispose();
        animGroup.add(wheelGroup);

        const benchX = Math.max(-L.plinthW * 0.5 + 0.88 * S, doorX - 1.18 * S);
        const benchZ = Math.min(L.plinthD * 0.5 - 0.46 * S, doorZ + 0.58 * S);
        const sawhorseTop = makeMesh('carpenter_sawhorse_bar', makeRoundedBox(1.06 * S, 0.12 * S, 0.16 * S, 0.02 * S, 1, 2.5), matTimber);
        sawhorseTop.position.set(benchX, L.plinthH + 0.58 * S, benchZ);
        animGroup.add(sawhorseTop);
        for (const lx of [-0.38 * S, 0.38 * S]) {
            for (const lz of [-0.20 * S, 0.20 * S]) {
                makeStrutBetween(`sawhorse_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, [benchX + lx, L.plinthH + 0.02 * S, benchZ + lz], [benchX + lx, L.plinthH + 0.56 * S, benchZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
            }
        }
        const workBeam = makeMesh('catapult_arm_workpiece', makeRoundedBox(1.36 * S, 0.14 * S, 0.18 * S, 0.025 * S, 2, 2.5), matOak);
        workBeam.position.set(benchX, L.plinthH + 0.70 * S, benchZ);
        workBeam.rotation.y = 0.06;
        animGroup.add(workBeam);
    }

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.82, scaleZ: 1.08 });
    for (const [bi, bx, bz] of [
        [1, -L.plinthW * 0.5 + 0.44 * S, -L.plinthD * 0.5 + 0.46 * S],
        [2, L.plinthW * 0.5 - 0.44 * S, -L.plinthD * 0.5 + 0.48 * S]
    ]) {
        const bush = makeMesh(`workshop_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.18 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    addSocket('front_entry', animGroup, [doorX, L.plinthH + 0.02 * S, doorZ + 0.52 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('roof_mount', animGroup, [L.hallX, roofBaseY + L.pitchH + 0.18 * S, L.hallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [doorX, wallBaseY + 2.34 * S, doorZ + 0.12 * S], [0, 0, 0], { accepts: ['shield', 'tool'] });
    if (L.hasCraneAndForge) {
        addSocket('vfx_exhaust', animGroup, [L.hallX - L.wallW * 0.5 - 0.34 * S, wallBaseY + L.wallH + L.pitchH + 0.58 * S, L.hallZ - 0.18 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addAutoCollider(hallMesh, { name: 'col_workshop_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_workshop_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_workshop_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });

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