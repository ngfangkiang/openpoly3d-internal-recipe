// Asset: port_storage_shed | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Maritime harbor cargo storage shed on a timber-and-stone seawall plinth with flared roof, sliding bay doors, and dockside hoist.

export const meta = {
    id: 'port_storage_shed',
    name: 'Port Storage Shed',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'port', 'harbor', 'storage', 'shed', 'maritime', 'warehouse', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_slate', options: ['harbor_slate', 'coastal_ochre', 'maritime_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled_vent', options: ['gabled_vent', 'skylight_ridge'] },
        hasHoistAndCrates: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Slate Shed', values: { colorway: 'harbor_slate', accentColor: '', footprintWidth: 4.8, roofStyle: 'gabled_vent', hasHoistAndCrates: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pier Store', values: { colorway: 'coastal_ochre', accentColor: '', footprintWidth: 4.0, roofStyle: 'gabled_vent', hasHoistAndCrates: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cargo Depot', values: { colorway: 'maritime_teal', accentColor: '', footprintWidth: 5.6, roofStyle: 'skylight_ridge', hasHoistAndCrates: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Harbor Watch', values: { colorway: 'harbor_slate', accentColor: '#FF9E2C', footprintWidth: 4.8, roofStyle: 'skylight_ridge', hasHoistAndCrates: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Skylight Bare Shed', values: { colorway: 'coastal_ochre', accentColor: '#00E5FF', footprintWidth: 5.2, roofStyle: 'skylight_ridge', hasHoistAndCrates: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_crate_stack', 'maritime_cargo_crane', 'dockside_beacon_lantern', 'pirate_cove_wooden_pier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_slate', 'coastal_ochre', 'maritime_teal'], 'harbor_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.6, 4.8);
    const roofStyle = pick(options.roofStyle, ['gabled_vent', 'skylight_ridge'], 'gabled_vent');
    const hasHoistAndCrates = options.hasHoistAndCrates !== undefined ? Boolean(options.hasHoistAndCrates) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasHoistAndCrates, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_slate: { wall: '#5D7082', roof: '#3A4A5B', timber: '#8A5E36', darkTimber: '#5C3B1E', stone: '#767E88', awning: '#C94A38', glow: '#FF9E2C' },
        coastal_ochre: { wall: '#DFC7A0', roof: '#8E4133', timber: '#7C502B', darkTimber: '#523218', stone: '#7B7974', awning: '#2F6FD6', glow: '#FFB84D' },
        maritime_teal: { wall: '#4B8282', roof: '#2E4C52', timber: '#8F623A', darkTimber: '#5A3A20', stone: '#6E7A7C', awning: '#D49A3A', glow: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.96, 0.94);
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.30 * S,
        plinthD: 5.15 * S,
        deckH: 0.12 * S,
        deckTopY: 0.40 * S,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.45 * S,
        wallTaper,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.35 * S,
        pitchH: 1.65 * S,
        roofThick: 0.16 * S,
        roofSag: 0.08 * S,
        roofBaseY: 0.40 * S + 2.65 * S - 0.08 * S,
        roofPeakY: 0.40 * S + 2.65 * S - 0.08 * S + 1.65 * S,
        bayCenterX: -0.28 * S,
        bayW: 1.78 * S,
        bayH: 1.98 * S
    });

    const matStone = makeMat('mat_shed_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_shed_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matDarkTimber = makeMat('mat_shed_dark_timber', 'wood_natural', { color: pal.darkTimber, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matWall = makeMat('mat_shed_wall', 'primary_surface', { color: pal.wall, roughness: 0.66, metalness: 0.12, microKind: 'panel_lines', weathering: 'subtle' });
    const matRoof = makeMat('mat_shed_roof', 'secondary_trim', { color: pal.roof, roughness: 0.52, metalness: 0.26, microKind: 'roof_tiles', weathering: 'subtle' });
    const matIron = makeMat('mat_shed_iron', 'metal_hardware', { color: '#383F48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_shed_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matAwning = makeMat('mat_shed_awning', 'cloth_accent', { color: pal.awning, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_shed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shed_wall) matByName.mat_shed_wall.color.set(p.wall);
        if (matByName.mat_shed_roof) matByName.mat_shed_roof.color.set(p.roof);
        if (matByName.mat_shed_timber) matByName.mat_shed_timber.color.set(p.timber);
        if (matByName.mat_shed_dark_timber) matByName.mat_shed_dark_timber.color.set(p.darkTimber);
        if (matByName.mat_shed_stone) matByName.mat_shed_stone.color.set(p.stone);
        if (matByName.mat_shed_awning) matByName.mat_shed_awning.color.set(p.awning);
        if (matByName.mat_shed_glow) {
            matByName.mat_shed_glow.color.set(g);
            setDayEmissive(matByName.mat_shed_glow, g, 0.22);
            setNightEmissive(matByName.mat_shed_glow, g, 1.50);
        }
    });

    const plinth = markNamedPart(makeMesh('shed_seawall_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dockDeck = markNamedPart(makeMesh('shed_dock_deck', makeRoundedBox(L.plinthW - 0.16 * S, L.deckH, L.plinthD - 0.16 * S, 0.04 * S, 2, 2.5), matTimber));
    dockDeck.position.set(0, L.deckTopY - L.deckH * 0.5, 0);
    animGroup.add(dockDeck);

    const apronPlankGeo = makeRoundedBox(L.plinthW - 0.34 * S, 0.055 * S, 0.22 * S, 0.015 * S, 1, 2.5);
    for (let pi = 0; pi < 4; pi++) {
        const plank = makeMesh(`shed_apron_plank_${pi + 1}`, apronPlankGeo, pi % 2 === 0 ? matTimber : matDarkTimber);
        plank.position.set(0, L.deckTopY + 0.012 * S, L.wallD * 0.5 + 0.24 * S + pi * 0.24 * S);
        plank.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(plank);
    }
    apronPlankGeo.dispose();

    const wallBaseY = L.deckTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('shed_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('shed_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.52 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.26 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.035 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`shed_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkTimber);
            p.position.set(sx * (L.wallW * 0.49), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.49));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const battenGeo = makeRoundedBox(0.11 * S, L.wallH - 0.44 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    const midTaper = 1 - (1 - L.wallTaper) * 0.52;
    for (const [bi, bx, bz] of [
        [1, -L.wallW * 0.24, -(L.wallD * 0.5 * midTaper + 0.02 * S)],
        [2, L.wallW * 0.24, -(L.wallD * 0.5 * midTaper + 0.02 * S)],
        [3, L.wallW * 0.5 * midTaper + 0.02 * S, -L.wallD * 0.22],
        [4, L.wallW * 0.5 * midTaper + 0.02 * S, L.wallD * 0.22],
        [5, -(L.wallW * 0.5 * midTaper + 0.02 * S), -L.wallD * 0.22],
        [6, -(L.wallW * 0.5 * midTaper + 0.02 * S), L.wallD * 0.22]
    ]) {
        const b = makeMesh(`shed_wall_batten_${bi}`, battenGeo, matDarkTimber);
        b.position.set(bx, wallBaseY + 0.46 * S + (L.wallH - 0.44 * S) * 0.5, bz);
        animGroup.add(b);
    }
    battenGeo.dispose();

    const roofMesh = markNamedPart(makeMesh('shed_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('shed_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matIron);
    ridgeBeam.position.set(0, L.roofPeakY + 0.08 * S, 0);
    animGroup.add(ridgeBeam);

    const roofSlopeLen = Math.hypot(L.roofD * 0.47, L.pitchH);
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.47);
    const seamGeo = makeRoundedBox(0.08 * S, 0.07 * S, roofSlopeLen * 0.94, 0.016 * S, 1, 2.5);
    for (const sgnZ of [-1, 1]) {
        for (const fracX of [-0.34, 0.34]) {
            const seam = makeMesh(`shed_roof_seam_${sgnZ > 0 ? 'f' : 'b'}_${fracX > 0 ? 'l' : 'r'}`, seamGeo, matIron);
            seam.position.set(L.roofW * fracX, L.roofBaseY + L.pitchH * 0.50 + 0.04 * S, sgnZ * (L.roofD * 0.24));
            seam.rotation.x = sgnZ * roofSlopeAng;
            animGroup.add(seam);
        }
    }
    seamGeo.dispose();

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`shed_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        g.position.set(sgn * (L.wallW * 0.455), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    if (roofStyle === 'gabled_vent') {
        const cupW = 1.48 * S, cupH = 0.44 * S, cupD = 0.72 * S;
        const cupY = L.roofPeakY + 0.16 * S;
        const cupBase = markNamedPart(makeMesh('shed_cupola_base', makeRoundedBox(cupW, cupH, cupD, 0.04 * S, 2, 2.5), matDarkTimber));
        cupBase.position.set(0, cupY + cupH * 0.5, 0);
        const cupRoof = makeMesh('shed_cupola_roof', makeRoundedBox(cupW + 0.26 * S, 0.14 * S, cupD + 0.26 * S, 0.04 * S, 2, 2.4, 0.88), matRoof);
        cupRoof.position.set(0, cupY + cupH + 0.06 * S, 0);
        animGroup.add(cupBase, cupRoof);
        const louverGeo = makeRoundedBox(cupW * 0.78, 0.22 * S, 0.08 * S, 0.015 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const lv = makeMesh(`shed_cupola_louver_${sz > 0 ? 'f' : 'b'}`, louverGeo, matIron);
            lv.position.set(0, cupY + cupH * 0.52, sz * (cupD * 0.5 + 0.02 * S));
            animGroup.add(lv);
        }
        louverGeo.dispose();
        const rFinial = 0.07 * S;
        const finial = makeMesh('shed_cupola_finial', makeLatheProfile([[0, 0], [rFinial, 0.04 * S], [rFinial * 0.6, 0.22 * S], [rFinial * 1.1, 0.30 * S], [0, 0.42 * S]], 10), matBrass);
        finial.position.set(0, cupY + cupH + 0.11 * S, 0);
        animGroup.add(finial);
    } else {
        const skyW = L.wallW * 0.56, skyH = 0.36 * S, skyD = 0.78 * S;
        const skyY = L.roofPeakY + 0.12 * S;
        const skyCurb = markNamedPart(makeMesh('shed_skylight_curb', makeRoundedBox(skyW, skyH, skyD, 0.04 * S, 2, 2.5), matIron));
        skyCurb.position.set(0, skyY + skyH * 0.5, 0);
        const skyCap = makeMesh('shed_skylight_cap', makeRoundedBox(skyW + 0.20 * S, 0.12 * S, skyD + 0.20 * S, 0.035 * S, 2, 2.5), matRoof);
        skyCap.position.set(0, skyY + skyH + 0.05 * S, 0);
        animGroup.add(skyCurb, skyCap);
        const skyGlassGeo = makeRoundedBox(skyW * 0.86, 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const sg = makeMesh(`shed_skylight_glass_${sz > 0 ? 'f' : 'b'}`, skyGlassGeo, matGlow, false);
            sg.position.set(0, skyY + skyH * 0.52, sz * (skyD * 0.5 + 0.015 * S));
            animGroup.add(sg);
        }
        skyGlassGeo.dispose();
        const mulGeo = makeRoundedBox(0.06 * S, 0.26 * S, skyD + 0.08 * S, 0.01 * S, 1, 2.5);
        for (const mx of [-skyW * 0.24, 0, skyW * 0.24]) {
            const m = makeMesh(`shed_skylight_mullion_${Math.round((mx / S) * 10)}`, mulGeo, matIron);
            m.position.set(mx, skyY + skyH * 0.52, 0);
            animGroup.add(m);
        }
        mulGeo.dispose();
    }

    const bayFrame = markNamedPart(makeMesh('shed_cargo_bay_frame', makeRecessedPanel(L.bayW, L.bayH, 0.28 * S, 0.12 * S, 0.20 * S, 0.025 * S), matDarkTimber));
    bayFrame.position.set(L.bayCenterX, wallBaseY + L.bayH * 0.5, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(bayFrame);

    const trackRail = makeMesh('shed_door_track_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.88 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5)), matIron);
    trackRail.position.set(L.bayCenterX, wallBaseY + L.bayH + 0.08 * S, L.wallD * 0.5 + 0.18 * S);
    animGroup.add(trackRail);

    const doorLeafW = L.bayW * 0.44, doorLeafH = L.bayH - 0.18 * S;
    const doorLeafGeo = makeRoundedBox(doorLeafW, doorLeafH, 0.09 * S, 0.02 * S, 1, 2.5);
    const rollerGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const dx = L.bayCenterX + sgn * (doorLeafW * 0.56);
        const leaf = markNamedPart(makeMesh(`shed_cargo_door_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matTimber));
        leaf.position.set(dx, wallBaseY + doorLeafH * 0.5 + 0.06 * S, L.wallD * 0.5 + 0.14 * S);
        const roller = makeMesh(`shed_door_roller_${sgn > 0 ? 'l' : 'r'}`, rollerGeo, matIron);
        roller.position.set(dx, wallBaseY + L.bayH + 0.04 * S, L.wallD * 0.5 + 0.18 * S);
        animGroup.add(leaf, roller);
        makeStrutBetween(`shed_door_brace_${sgn > 0 ? 'l' : 'r'}`,
            [dx - doorLeafW * 0.34, wallBaseY + 0.24 * S, L.wallD * 0.5 + 0.19 * S],
            [dx + doorLeafW * 0.34, wallBaseY + doorLeafH - 0.14 * S, L.wallD * 0.5 + 0.19 * S],
            0.028 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    doorLeafGeo.dispose(); rollerGeo.dispose();

    const awning = markNamedPart(makeMesh('shed_loading_awning', makeRoundedBox(L.bayW + 0.62 * S, 0.11 * S, 0.88 * S, 0.03 * S, 2, 2.4), matAwning));
    awning.position.set(L.bayCenterX, wallBaseY + L.bayH + 0.32 * S, L.wallD * 0.5 + 0.42 * S);
    awning.rotation.x = 0.26;
    animGroup.add(awning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`shed_awning_strut_${sgn > 0 ? 'l' : 'r'}`,
            [L.bayCenterX + sgn * (L.bayW * 0.52), wallBaseY + L.bayH - 0.12 * S, L.wallD * 0.5],
            [L.bayCenterX + sgn * (L.bayW * 0.52), wallBaseY + L.bayH + 0.22 * S, L.wallD * 0.5 + 0.72 * S],
            0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }

    const rearDoor = markNamedPart(makeMesh('shed_rear_service_door', makeRecessedPanel(0.98 * S, 1.66 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matDarkTimber));
    rearDoor.position.set(0, wallBaseY + 0.83 * S, -(L.wallD * 0.5 + 0.03 * S));
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.78 * S, 0.18 * S, 0.075 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.56 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.28, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.26, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.26, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`shed_win_frame_${wi}`, winFrameGeo, matDarkTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`shed_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`shed_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.045 * S, winY - 0.40 * S, wz + Math.cos(ry) * 0.045 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    const lanternX = L.bayCenterX + L.bayW * 0.5 + 0.34 * S;
    const lanternY = wallBaseY + 1.88 * S;
    const lanternZ = L.wallD * 0.5 + 0.26 * S;
    makeStrutBetween('shed_lantern_bracket', [lanternX, lanternY + 0.14 * S, L.wallD * 0.5 - 0.02 * S], [lanternX, lanternY + 0.14 * S, lanternZ + 0.04 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const rLantern = 0.12 * S;
    const lanternCap = makeMesh('shed_lantern_cap', makeLatheProfile([[0, 0], [rLantern * 1.15, 0.02 * S], [rLantern * 0.72, 0.10 * S], [0, 0.14 * S]], 10), matBrass);
    lanternCap.position.set(lanternX, lanternY + 0.06 * S, lanternZ);
    const lanternCore = markNamedPart(makeMesh('shed_lantern_core', makeRoundedBox(0.16 * S, 0.20 * S, 0.16 * S, 0.04 * S, 1, 2.4), matGlow, false));
    lanternCore.position.set(lanternX, lanternY - 0.04 * S, lanternZ);
    const lanternBase = makeMesh('shed_lantern_base', makeLatheProfile([[0, 0], [rLantern * 0.95, 0.02 * S], [rLantern * 0.65, 0.06 * S], [0, 0.06 * S]], 10), matBrass);
    lanternBase.position.set(lanternX, lanternY - 0.17 * S, lanternZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    const plaqueBoard = markNamedPart(makeMesh('shed_harbor_plaque_board', makeRoundedBox(1.42 * S, 0.42 * S, 0.09 * S, 0.02 * S, 1, 2.5), matDarkTimber));
    plaqueBoard.position.set(L.bayCenterX, wallBaseY + L.bayH + 0.56 * S, L.wallD * 0.5 * 0.94 + 0.06 * S);
    animGroup.add(plaqueBoard);

    const matPlaqueDecal = makeCanvasDecal('mat_shed_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#24303C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BERTH 04 · PORT SHED', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('shed_harbor_plaque_decal', plaqueBoard, matPlaqueDecal, [1.28 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const rMedallion = 0.34 * S;
    const medallionDisc = makeMesh('shed_gable_medallion_disc', makeLatheProfile([[0, 0], [rMedallion, 0], [rMedallion, 0.08 * S], [0, 0.08 * S]], 16), matDarkTimber);
    medallionDisc.rotation.z = -Math.PI * 0.5;
    medallionDisc.position.set(L.wallW * 0.48 + 0.03 * S, L.roofBaseY + L.pitchH * 0.46, 0);
    animGroup.add(medallionDisc);

    const matCompassDecal = makeCanvasDecal('mat_shed_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#24303C', primaryColor: '#E6B84C', accentColor: pal.awning });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('shed_gable_compass_decal', medallionDisc, matCompassDecal, [rMedallion * 1.76, rMedallion * 1.76], { face: '+x', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

    if (hasHoistAndCrates) {
        const hoistY = L.roofBaseY + L.pitchH * 0.58;
        const hoistStartX = -(L.wallW * 0.44);
        const hoistEndX = -(L.wallW * 0.5 + 0.92 * S);
        const hoistBeam = markNamedPart(makeMesh('shed_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(1.15 * S, 0.18 * S, 0.18 * S, 0.03 * S, 1, 2.5)), matDarkTimber));
        hoistBeam.position.set((hoistStartX + hoistEndX) * 0.5, hoistY, 0);
        animGroup.add(hoistBeam);
        makeStrutBetween('shed_hoist_brace', [hoistStartX, hoistY - 0.72 * S, 0], [hoistEndX + 0.22 * S, hoistY - 0.04 * S, 0], 0.048 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const rPulley = 0.14 * S;
        const pulley = makeMesh('shed_hoist_pulley', makeLatheProfile([[0, -0.05 * S], [rPulley, -0.05 * S], [rPulley * 0.76, 0], [rPulley, 0.05 * S], [0, 0.05 * S]], 12), matIron);
        pulley.rotation.x = Math.PI * 0.5;
        pulley.position.set(hoistEndX + 0.12 * S, hoistY - 0.24 * S, 0);
        animGroup.add(pulley);
        makeStrutBetween('shed_hoist_clevis', [hoistEndX + 0.12 * S, hoistY - 0.06 * S, 0], [hoistEndX + 0.12 * S, hoistY - 0.24 * S, 0], 0.025 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('shed_hoist_rope', [hoistEndX + 0.12 * S, hoistY - 0.34 * S, 0], [hoistEndX + 0.12 * S, wallBaseY + 0.96 * S, 0], 0.018 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        const hookBall = makeMesh('shed_hoist_hook_weight', makeLatheProfile([[0, 0], [0.09 * S, 0.06 * S], [0.07 * S, 0.18 * S], [0, 0.22 * S]], 10), matBrass);
        hookBall.position.set(hoistEndX + 0.12 * S, wallBaseY + 0.78 * S, 0);
        animGroup.add(hookBall);

        const crateBase = markNamedPart(makeMesh('shed_cargo_crate_base', makeRoundedBox(0.76 * S, 0.66 * S, 0.72 * S, 0.03 * S, 1, 2.5), matTimber));
        placeOnPlinth(crateBase, dockDeck, { xRatio: 0.66, zRatio: 0.76, margin: 0.14 * S, embed: 0.015 * S });
        crateBase.rotation.y = 0.14;
        const crateTop = makeMesh('shed_cargo_crate_top', makeRoundedBox(0.54 * S, 0.48 * S, 0.52 * S, 0.025 * S, 1, 2.5), matDarkTimber);
        crateTop.position.set(crateBase.position.x - 0.04 * S, crateBase.position.y + 0.55 * S, crateBase.position.z + 0.02 * S);
        crateTop.rotation.y = -0.22;
        animGroup.add(crateBase, crateTop);

        const rBarrel = 0.24 * S;
        const barrel = markNamedPart(makeMesh('shed_cargo_barrel', makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel, 0.24 * S], [rBarrel, 0.44 * S], [rBarrel * 0.84, 0.68 * S], [0, 0.68 * S]
        ], 14), matDarkTimber));
        placeOnPlinth(barrel, dockDeck, { xRatio: 0.38, zRatio: 0.82, margin: 0.12 * S, embed: 0.015 * S });
        animGroup.add(barrel);

        const rBollard = 0.13 * S;
        const bollard = markNamedPart(makeMesh('shed_mooring_bollard', makeLatheProfile([
            [0, 0], [rBollard * 1.45, 0], [rBollard * 1.35, 0.08 * S], [rBollard * 0.88, 0.12 * S],
            [rBollard * 0.82, 0.36 * S], [rBollard * 1.18, 0.44 * S], [rBollard * 1.12, 0.52 * S], [0, 0.54 * S]
        ], 12), matIron));
        placeOnPlinth(bollard, dockDeck, { xRatio: -0.78, zRatio: 0.82, margin: 0.12 * S, embed: 0.015 * S });
        animGroup.add(bollard);

        const signX = L.wallW * 0.46;
        const signZ = L.wallD * 0.5 + 0.32 * S;
        makeStrutBetween('shed_sign_arm', [signX, wallBaseY + 2.24 * S, L.wallD * 0.5 - 0.02 * S], [signX, wallBaseY + 2.24 * S, signZ + 0.38 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('shed_hanging_sign', makeRoundedBox(0.09 * S, 0.44 * S, 0.58 * S, 0.02 * S, 1, 2.5), matTimber));
        signBoard.position.set(signX, wallBaseY + 1.80 * S, signZ + 0.12 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`shed_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.24 * S, signZ + 0.12 * S + dz], [signX, wallBaseY + 2.00 * S, signZ + 0.12 * S + dz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }
    }

    addSocket('front_entry', animGroup, [L.bayCenterX, L.deckTopY, L.wallD * 0.5 + 0.48 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofPeakY + 0.58 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cargo_dock_slot', animGroup, [L.wallW * 0.32, L.deckTopY, L.wallD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_shed_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (const sgnZ of [-1, 1]) {
        addCollider({
            name: `col_shed_roof_${sgnZ > 0 ? 'f' : 'b'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, L.roofBaseY + L.pitchH * 0.48, sgnZ * (L.roofD * 0.24)],
            rot: [sgnZ * roofSlopeAng, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.6, roofSlopeLen * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}