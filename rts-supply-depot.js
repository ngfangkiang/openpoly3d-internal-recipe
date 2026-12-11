// Asset: rts_supply_depot | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical stylized vinyl-chibi RTS Supply Depot with recessed cargo bay, modular roof variants, pressurized fuel silos, and rotating comms radar.

export const meta = {
    id: 'rts_supply_depot',
    name: 'RTS Supply Depot',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'interactive_door'],
    sceneTags: ['rts', 'supply_depot', 'bunker', 'scifi', 'military', 'base', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_blue', options: ['terran_blue', 'vanguard_olive', 'crimson_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'armored_dome', options: ['armored_dome', 'heli_pad', 'cargo_deck'] },
        hasCommsAndSilos: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terran Armored Depot', values: { colorway: 'terran_blue', accentColor: '', footprintWidth: 4.6, roofStyle: 'armored_dome', hasCommsAndSilos: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Outpost Cache', values: { colorway: 'vanguard_olive', accentColor: '', footprintWidth: 4.0, roofStyle: 'armored_dome', hasCommsAndSilos: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Logistics Hub', values: { colorway: 'crimson_ops', accentColor: '', footprintWidth: 5.2, roofStyle: 'cargo_deck', hasCommsAndSilos: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Drop-Pad Depot', values: { colorway: 'terran_blue', accentColor: '#00E5FF', footprintWidth: 4.6, roofStyle: 'heli_pad', hasCommsAndSilos: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forward Heli-Supply', values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', footprintWidth: 4.9, roofStyle: 'heli_pad', hasCommsAndSilos: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_laser_turret', 'rts_barracks_bunker', 'rts_resource_harvester'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_blue', 'vanguard_olive', 'crimson_ops'], 'terran_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const roofStyle = pick(options.roofStyle, ['armored_dome', 'heli_pad', 'cargo_deck'], 'armored_dome');
    const hasCommsAndSilos = options.hasCommsAndSilos !== undefined ? Boolean(options.hasCommsAndSilos) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasCommsAndSilos, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terran_blue: { armor: '#C8D3DF', trim: '#3D4B5E', faction: '#2F6FD6', hazard: '#D8A23A', concrete: '#727A85', crate: '#5C6F52', glow: '#00E5FF' },
        vanguard_olive: { armor: '#B8BFA8', trim: '#3F4A3C', faction: '#3B8C5A', hazard: '#D49B38', concrete: '#767B75', crate: '#8D6E48', glow: '#FF9E2C' },
        crimson_ops: { armor: '#CFC8C4', trim: '#42393D', faction: '#B83644', hazard: '#DFA33C', concrete: '#6E7278', crate: '#5A5550', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.28 * S,
        plinthD: 4.85 * S,
        deckH: 0.12 * S,
        hullW: footprintWidth * S,
        hullH: 2.18 * S,
        hullD: 3.45 * S,
        wallTaper: Math.min(0.92, Math.max(0.86, roleProfile.wallTaper || 0.90)),
        bayW: Math.min(2.05, footprintWidth * 0.44) * S,
        bayH: 1.56 * S,
        bayD: 0.44 * S,
        bayRecess: 0.24 * S,
        roofH: 0.56 * S,
        rSilo: 0.34 * S,
        rDish: 0.52 * S,
        rBeacon: 0.08 * S,
        rCore: 0.26 * S
    });

    const matConcrete = makeMat('mat_depot_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matArmor = makeMat('mat_depot_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_depot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.16, microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_depot_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.42, metalness: 0.10
    });
    const matMetal = makeMat('mat_depot_metal', 'metal_hardware', {
        color: '#48525E', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_depot_hazard', 'metal_hardware', {
        color: pal.hazard, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.82
    });
    const matCrate = makeMat('mat_depot_crate', 'wood_natural', {
        color: pal.crate, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_depot_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_depot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_depot_concrete) matByName.mat_depot_concrete.color.set(p.concrete);
        if (matByName.mat_depot_armor) matByName.mat_depot_armor.color.set(p.armor);
        if (matByName.mat_depot_trim) matByName.mat_depot_trim.color.set(p.trim);
        if (matByName.mat_depot_faction) matByName.mat_depot_faction.color.set(p.faction);
        if (matByName.mat_depot_hazard) matByName.mat_depot_hazard.color.set(p.hazard);
        if (matByName.mat_depot_crate) matByName.mat_depot_crate.color.set(p.crate);
        if (matByName.mat_depot_glow) {
            matByName.mat_depot_glow.color.set(g);
            setDayEmissive(matByName.mat_depot_glow, g, 0.28);
            setNightEmissive(matByName.mat_depot_glow, g, 1.55);
        }
    });

    // 1. Stepped Reinforced Concrete Plinth
    const plinth = markNamedPart(makeMesh(
        'depot_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckW = L.plinthW - 0.22 * S;
    const deckD = L.plinthD - 0.22 * S;
    const deckTopY = L.plinthH + L.deckH - 0.02 * S;
    const plinthDeck = markNamedPart(makeMesh(
        'depot_plinth_deck',
        makeRoundedBox(deckW, L.deckH, deckD, 0.05 * S, 2, 2.45),
        matTrim
    ));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthDeck);

    // Corner anchor bollards clamped inside plinth footprint
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.08 * S], [0.068 * S, 0.11 * S],
        [0.062 * S, 0.34 * S], [0.075 * S, 0.38 * S], [0.055 * S, 0.42 * S], [0, 0.42 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (deckW * 0.5 - 0.18 * S);
            const bz = sz * (deckD * 0.5 - 0.18 * S);
            const bollard = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matHazard);
            bollard.position.set(bx, deckTopY - 0.015 * S, bz);
            animGroup.add(bollard);
        }
    }
    bollardGeo.dispose();

    // 2. Armored Tapered Main Bunker Hull
    const wallBaseY = deckTopY - 0.02 * S;
    const hullMesh = markNamedPart(makeMesh(
        'depot_bunker_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.14 * S, 2, 2.38, L.wallTaper)),
        matArmor
    ));
    hullMesh.position.set(0, wallBaseY + L.hullH * 0.5, 0);
    animGroup.add(hullMesh);

    const dadoSkirt = makeMesh(
        'depot_armor_skirt',
        makeRoundedBox(L.hullW + 0.14 * S, 0.46 * S, L.hullD + 0.14 * S, 0.07 * S, 2, 2.45, 0.96),
        matTrim
    );
    dadoSkirt.position.set(0, wallBaseY + 0.23 * S, 0);
    animGroup.add(dadoSkirt);

    // Faction stripe collar around upper hull
    const bandY = wallBaseY + L.hullH * 0.78;
    const taperAtBand = 1 - (1 - L.wallTaper) * 0.78;
    const factionBand = makeMesh(
        'depot_faction_band',
        makeRoundedBox(L.hullW * taperAtBand + 0.08 * S, 0.22 * S, L.hullD * taperAtBand + 0.08 * S, 0.04 * S, 2, 2.5),
        matFaction
    );
    factionBand.position.set(0, bandY, 0);
    animGroup.add(factionBand);

    // Chunky corner armor buttress ribs (4 corners)
    const buttressPts = [
        [-0.22 * S, 0], [0.22 * S, 0], [0.16 * S, L.hullH * 0.68],
        [0.06 * S, L.hullH * 0.94], [-0.14 * S, L.hullH * 0.94], [-0.22 * S, L.hullH * 0.65]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.28 * S, 0.03 * S, { cornerRadius: 0.03 * S }));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`hull_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            b.position.set(sx * (L.hullW * 0.46), wallBaseY - 0.01 * S, sz * (L.hullD * 0.46));
            b.rotation.y = Math.atan2(sx, sz);
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 3. Recessed Front Cargo Bay & Articulated Sliding Blast Door (+Z)
    const bayZ = L.hullD * 0.5 + 0.06 * S;
    const bayCenterY = wallBaseY + L.bayH * 0.5 + 0.02 * S;
    const cargoBay = markNamedPart(makeMesh(
        'depot_cargo_bay',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.14 * S, L.bayRecess, 0.03 * S, { upAxis: '+z' }),
        matTrim
    ));
    cargoBay.position.set(0, bayCenterY, bayZ);
    animGroup.add(cargoBay);

    // Loading ramp lip embedded into plinth deck
    const rampPts = [[-0.02 * S, 0], [0.46 * S, 0], [0.44 * S, 0.05 * S], [0.02 * S, 0.14 * S], [-0.02 * S, 0.14 * S]];
    const cargoRamp = makeMesh(
        'depot_cargo_ramp',
        makeBeveledExtrude(rampPts, L.bayW - 0.12 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.015 * S }),
        matMetal
    );
    cargoRamp.position.set(0, deckTopY - 0.01 * S, bayZ + L.bayD * 0.5 - 0.06 * S);
    animGroup.add(cargoRamp);

    // Interior cargo crates inside the recessed vestibule (visible under raised blast door)
    const innerCrateGeo = makeRoundedBox(0.42 * S, 0.34 * S, 0.20 * S, 0.03 * S, 1, 2.5);
    const innerCrateZ = bayZ + L.bayD * 0.5 - L.bayRecess + 0.11 * S;
    for (const [ci, cx, cy] of [[1, -0.34 * S, wallBaseY + 0.19 * S], [2, 0.32 * S, wallBaseY + 0.19 * S], [3, -0.02 * S, wallBaseY + 0.51 * S]]) {
        const ic = makeMesh(`bay_inner_crate_${ci}`, innerCrateGeo, ci === 3 ? matHazard : matCrate);
        ic.position.set(cx, cy, innerCrateZ);
        animGroup.add(ic);
    }
    innerCrateGeo.dispose();

    // Articulated blast door pivot (prismatic_slide +Y, zeroed rest pose with preview lift in offset group)
    const blastDoorPivot = mountPivotAtLocal('blast_door_pivot', animGroup, [0, bayCenterY, bayZ + L.bayD * 0.5 - 0.06 * S], {
        role: 'door_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.bayH * 0.55] },
        defaultOpenRatio: 0.35
    });
    const blastDoorOffset = makeOffsetGroup(blastDoorPivot, 'blast_door_offset', [0, 0, 0], [0, L.bayH * 0.22, 0]);
    const doorSlab = markNamedPart(makeMesh(
        'depot_blast_door_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.30 * S, L.bayH * 0.62, 0.08 * S, 0.02 * S, 2, 2.5)),
        matMetal
    ));
    doorSlab.position.set(0, 0, 0);
    const doorLip = makeMesh(
        'depot_blast_door_lip',
        makeRoundedBox(L.bayW - 0.32 * S, 0.12 * S, 0.11 * S, 0.02 * S, 1, 2.5),
        matHazard
    );
    doorLip.position.set(0, -L.bayH * 0.31 + 0.06 * S, 0.015 * S);
    blastDoorOffset.add(doorSlab, doorLip);

    // Armored brow hood & tactical stencil plaque above cargo bay
    const browHood = markNamedPart(makeMesh(
        'depot_bay_brow_hood',
        makeRoundedBox(L.bayW + 0.32 * S, 0.34 * S, 0.42 * S, 0.05 * S, 2, 2.4),
        matTrim
    ));
    browHood.position.set(0, wallBaseY + L.bayH + 0.22 * S, bayZ + 0.02 * S);
    animGroup.add(browHood);

    const statusStripFront = makeMesh(
        'depot_front_status_strip',
        makeRoundedBox(L.bayW * 0.72, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.6),
        matGlow,
        false
    );
    statusStripFront.position.set(0, wallBaseY + L.bayH + 0.07 * S, bayZ + 0.22 * S);
    animGroup.add(statusStripFront);

    // 512px Front Tactical Stencil Decal
    const stencilMat = makeCanvasDecal('mat_depot_stencil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: pal.trim, primaryColor: pal.hazard, accentColor: pal.faction
        });
        ctx2d.fillStyle = '#1C222A';
        ctx2d.fillRect(w * 0.08, h * 0.22, w * 0.84, h * 0.56);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(w * 0.08, h * 0.22, w * 0.84, h * 0.56);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUPPLY 04', w * 0.5, h * 0.50, w * 0.76);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('depot_front_stencil', browHood, stencilMat, [L.bayW * 0.76, 0.24 * S], {
        face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Front observation slit windows flanking cargo bay
    const slitFrameGeo = makeRecessedPanel(0.58 * S, 0.34 * S, 0.18 * S, 0.06 * S, 0.09 * S, 0.015 * S, { upAxis: '+z' });
    const slitGlassGeo = makeRoundedBox(0.42 * S, 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const slitY = wallBaseY + L.hullH * 0.58;
    const taperAtSlit = 1 - (1 - L.wallTaper) * 0.58;
    const slitZ = L.hullD * 0.5 * taperAtSlit + 0.04 * S;
    const slitXOff = Math.min(L.hullW * 0.36, L.bayW * 0.5 + 0.48 * S);
    for (const sgn of [-1, 1]) {
        const sf = makeMesh(`front_slit_frame_${sgn > 0 ? 'l' : 'r'}`, slitFrameGeo, matTrim);
        sf.position.set(sgn * slitXOff, slitY, slitZ);
        const sg = makeMesh(`front_slit_glass_${sgn > 0 ? 'l' : 'r'}`, slitGlassGeo, matGlass, false);
        sg.position.set(sgn * slitXOff, slitY, slitZ + 0.02 * S);
        const sb = makeMesh(`front_slit_glow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.36 * S, 0.06 * S, 0.02 * S, 0.008 * S, 1, 2.6), matGlow, false);
        sb.position.set(sgn * slitXOff, slitY, slitZ - 0.01 * S);
        animGroup.add(sf, sg, sb);
    }
    slitFrameGeo.dispose(); slitGlassGeo.dispose();

    // 4. Rear Power-Cell Exhaust Manifold & Side Intake Louvers (-Z, +X, -X for back_34 & top_down richness)
    const rearManifoldZ = -(L.hullD * 0.5 + 0.05 * S);
    const rearManifold = markNamedPart(makeMesh(
        'depot_rear_manifold',
        makeRecessedPanel(L.hullW * 0.58, 1.24 * S, 0.36 * S, 0.12 * S, 0.16 * S, 0.025 * S, { upAxis: '-z' }),
        matTrim
    ));
    rearManifold.position.set(0, wallBaseY + 0.88 * S, rearManifoldZ);
    animGroup.add(rearManifold);

    const finGeo = makeRoundedBox(L.hullW * 0.46, 0.08 * S, 0.16 * S, 0.015 * S, 1, 2.5);
    for (let fi = 0; fi < 4; fi++) {
        const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matMetal);
        fin.position.set(0, wallBaseY + 0.56 * S + fi * 0.21 * S, rearManifoldZ - 0.08 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearDiagBar = makeMesh(
        'depot_rear_diag_glow',
        makeRoundedBox(L.hullW * 0.38, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.6),
        matGlow,
        false
    );
    rearDiagBar.position.set(0, wallBaseY + 1.56 * S, rearManifoldZ - 0.08 * S);
    animGroup.add(rearDiagBar);

    // Side recessed intake bays on +X and -X
    const sideIntakeGeoL = makeRecessedPanel(0.24 * S, 0.72 * S, 1.38 * S, 0.08 * S, 0.11 * S, 0.02 * S, { upAxis: '+x' });
    const sideIntakeGeoR = makeRecessedPanel(0.24 * S, 0.72 * S, 1.38 * S, 0.08 * S, 0.11 * S, 0.02 * S, { upAxis: '-x' });
    const sideY = wallBaseY + L.hullH * 0.52;
    const taperAtSide = 1 - (1 - L.wallTaper) * 0.52;
    const sideX = L.hullW * 0.5 * taperAtSide + 0.04 * S;
    const sideBayL = makeMesh('depot_side_intake_l', sideIntakeGeoL, matTrim);
    sideBayL.position.set(sideX, sideY, 0.12 * S);
    const sideBayR = makeMesh('depot_side_intake_r', sideIntakeGeoR, matTrim);
    sideBayR.position.set(-sideX, sideY, 0.12 * S);
    animGroup.add(sideBayL, sideBayR);
    sideIntakeGeoL.dispose(); sideIntakeGeoR.dispose();

    // 5. Modular Roof Structure (3 Distinct Roof Variants via roofStyle knob)
    const roofBaseY = wallBaseY + L.hullH - 0.04 * S;
    const roofBaseW = L.hullW * L.wallTaper - 0.12 * S;
    const roofBaseD = L.hullD * L.wallTaper - 0.12 * S;

    const roofParapet = markNamedPart(makeMesh(
        'depot_roof_parapet',
        makeRoundedBox(roofBaseW + 0.16 * S, 0.22 * S, roofBaseD + 0.16 * S, 0.06 * S, 2, 2.45),
        matTrim
    ));
    roofParapet.position.set(0, roofBaseY + 0.11 * S, 0);
    animGroup.add(roofParapet);

    let roofMountY = roofBaseY + 0.24 * S;
    let roofCapMesh = roofParapet;

    if (roofStyle === 'armored_dome') {
        const domeCap = markNamedPart(makeMesh(
            'depot_armored_roof_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(roofBaseW * 0.86, L.roofH, roofBaseD * 0.84, 0.14 * S, 2, 2.35, 0.74)),
            matArmor
        ));
        domeCap.position.set(0, roofBaseY + 0.18 * S + L.roofH * 0.5, 0);
        animGroup.add(domeCap);
        roofCapMesh = domeCap;

        const ventGeo = makeRecessedPanel(0.68 * S, 0.16 * S, 0.96 * S, 0.07 * S, 0.08 * S, 0.015 * S, { upAxis: '+y' });
        for (const sgn of [-1, 1]) {
            const vent = makeMesh(`roof_vent_bay_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
            vent.position.set(sgn * (roofBaseW * 0.25), roofBaseY + 0.18 * S + L.roofH - 0.02 * S, 0);
            animGroup.add(vent);
        }
        ventGeo.dispose();

        // Central recessed energy core collar + spinning core_pivot
        const coreCollar = makeMesh(
            'depot_core_collar',
            makeLatheProfile([
                [0, 0], [L.rCore * 1.48, 0], [L.rCore * 1.48, 0.14 * S],
                [L.rCore * 1.24, 0.20 * S], [0, 0.20 * S]
            ], 16),
            matMetal
        );
        coreCollar.position.set(0, roofBaseY + 0.16 * S + L.roofH, 0);
        animGroup.add(coreCollar);

        const corePivotY = roofBaseY + 0.34 * S + L.roofH;
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, corePivotY, 0], {
            role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.8 }
        });
        const coreCrystal = markNamedPart(makeMesh(
            'depot_power_core',
            makeLatheProfile([
                [0, -0.14 * S], [L.rCore * 0.88, -0.05 * S], [L.rCore * 0.94, 0.06 * S],
                [L.rCore * 0.52, 0.16 * S], [0, 0.18 * S]
            ], 10),
            matGlow,
            false
        ));
        const coreRing = makeMesh(
            'depot_core_cage',
            makeRoundedBox(L.rCore * 2.15, 0.07 * S, L.rCore * 2.15, 0.02 * S, 1, 2.5),
            matHazard
        );
        corePivot.add(coreCrystal, coreRing);
        roofMountY = corePivotY + 0.22 * S;
    } else if (roofStyle === 'heli_pad') {
        const padPlate = markNamedPart(makeMesh(
            'depot_helipad_plate',
            makeRoundedBox(roofBaseW * 0.94, 0.16 * S, roofBaseD * 0.92, 0.05 * S, 2, 2.5),
            matConcrete
        ));
        padPlate.position.set(0, roofBaseY + 0.26 * S, 0);
        animGroup.add(padPlate);
        roofCapMesh = padPlate;

        const padSize = Math.min(roofBaseW, roofBaseD) * 0.72;
        const padDecalMat = makeCanvasDecal('mat_depot_helipad_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B424C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.hazard;
            ctx2d.lineWidth = 22;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#EEF3F8';
            ctx2d.lineWidth = 10;
            ctx2d.setLineDash([28, 18]);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.setLineDash([]);
            ctx2d.fillStyle = '#EEF3F8';
            ctx2d.font = 'bold 170px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('S', w * 0.5, h * 0.52, w * 0.55);
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.76, metalness: 0.04 });
        mountSurfaceDecal('depot_helipad_marking', padPlate, padDecalMat, [padSize, padSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });

        const pylonGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.07 * S, 0.22 * S], [0.055 * S, 0.26 * S], [0, 0.26 * S]
        ], 10);
        const lampGeo = makeLatheProfile([
            [0, 0], [L.rBeacon, 0.02 * S], [L.rBeacon * 0.85, 0.10 * S], [0, 0.12 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = sx * (roofBaseW * 0.41);
                const pz = sz * (roofBaseD * 0.40);
                const py = roofBaseY + 0.32 * S;
                const pylon = makeMesh(`helipad_pylon_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pylonGeo, matMetal);
                pylon.position.set(px, py, pz);
                const lamp = makeMesh(`helipad_lamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lampGeo, matGlow, false);
                lamp.position.set(px, py + 0.24 * S, pz);
                animGroup.add(pylon, lamp);
            }
        }
        pylonGeo.dispose(); lampGeo.dispose();
        roofMountY = roofBaseY + 0.36 * S;
    } else {
        // cargo_deck: Stepped industrial deck + overhead gantry frame + roof cargo pods
        const deckSlab = markNamedPart(makeMesh(
            'depot_cargo_deck_slab',
            makeRoundedBox(roofBaseW * 0.90, 0.24 * S, roofBaseD * 0.88, 0.06 * S, 2, 2.45),
            matArmor
        ));
        deckSlab.position.set(0, roofBaseY + 0.28 * S, 0);
        animGroup.add(deckSlab);
        roofCapMesh = deckSlab;

        const gantryY = roofBaseY + 0.38 * S;
        const gantryH = 0.84 * S;
        const gX = roofBaseW * 0.36;
        const gZ = roofBaseD * 0.30;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `gantry_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * gX, gantryY, sz * gZ],
                    [sx * gX, gantryY + gantryH, sz * gZ],
                    0.065 * S, matHazard, { parent: animGroup, embed: 0.03 * S }
                );
            }
            makeStrutBetween(
                `gantry_rail_${sx > 0 ? 'l' : 'r'}`,
                [sx * gX, gantryY + gantryH, -gZ],
                [sx * gX, gantryY + gantryH, gZ],
                0.06 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
            );
        }
        makeStrutBetween(
            'gantry_crossbeam',
            [-gX, gantryY + gantryH, 0],
            [gX, gantryY + gantryH, 0],
            0.075 * S, matHazard, { parent: animGroup, embed: 0.03 * S }
        );

        const podGeo = makeRoundedBox(0.92 * S, 0.56 * S, 0.68 * S, 0.06 * S, 2, 2.4);
        for (const [pi, px, pz] of [[1, -0.62 * S, -0.18 * S], [2, 0.56 * S, 0.14 * S]]) {
            const pod = makeMesh(`roof_supply_pod_${pi}`, podGeo, pi === 1 ? matFaction : matCrate);
            pod.position.set(px, gantryY + 0.26 * S, pz);
            animGroup.add(pod);
        }
        podGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, gantryY + gantryH + 0.12 * S, 0], {
            role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const hoistBeacon = markNamedPart(makeMesh(
            'gantry_beacon_core',
            makeLatheProfile([[0, -0.06 * S], [0.14 * S, 0], [0.11 * S, 0.14 * S], [0, 0.18 * S]], 10),
            matGlow,
            false
        ));
        corePivot.add(hoistBeacon);
        roofMountY = gantryY + gantryH + 0.30 * S;
    }

    // 6. Hero Asymmetric Focal Accents (Fuel Silos + Rotating Comms Radar Dish + Exterior Crates)
    if (hasCommsAndSilos) {
        // Left Side (+X): Twin pressurized fuel silos clamped strictly inside plinth deck
        const siloX = Math.min(deckW * 0.5 - L.rSilo - 0.10 * S, L.hullW * 0.5 + L.rSilo * 0.58);
        const siloGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.06, 0], [L.rSilo * 1.06, 0.14 * S],
            [L.rSilo, 0.18 * S], [L.rSilo, 1.38 * S],
            [L.rSilo * 0.84, 1.56 * S], [L.rSilo * 0.36, 1.66 * S], [0, 1.68 * S]
        ], 14);
        const collarGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.12, 0], [L.rSilo * 1.12, 0.09 * S], [0, 0.09 * S]
        ], 14);

        for (const [si, sz] of [[1, -0.58 * S], [2, 0.34 * S]]) {
            const silo = markNamedPart(makeMesh(`depot_fuel_silo_${si}`, siloGeo, matArmor));
            silo.position.set(siloX, deckTopY - 0.015 * S, sz);
            const collar = makeMesh(`depot_silo_collar_${si}`, collarGeo, matHazard);
            collar.position.set(siloX, deckTopY + 0.88 * S, sz);
            animGroup.add(silo, collar);
            makeStrutBetween(
                `silo_brace_${si}`,
                [L.hullW * 0.44, deckTopY + 0.92 * S, sz],
                [siloX, deckTopY + 0.92 * S, sz],
                0.055 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
            );
        }
        siloGeo.dispose(); collarGeo.dispose();

        // Overhead curved fuel conduit into hull roof
        const conduitPts = [
            [siloX, deckTopY + 1.58 * S, -0.58 * S],
            [siloX, deckTopY + 1.84 * S, -0.58 * S],
            [L.hullW * 0.38, deckTopY + 1.84 * S, -0.58 * S],
            [L.hullW * 0.34, deckTopY + 1.62 * S, -0.58 * S]
        ];
        const conduit = makeMesh('depot_fuel_conduit', makeTaperedTube(conduitPts, 0.055 * S, 14, 8), matMetal);
        animGroup.add(conduit);

        // Right Side (-X): Comms Sponson + Mast + Rotating Radar Dish (rotor_pivot)
        const mastX = -Math.min(deckW * 0.5 - 0.34 * S, L.hullW * 0.5 + 0.22 * S);
        const mastZ = -0.78 * S;
        const mastBaseH = 0.72 * S;
        const mastSponson = markNamedPart(makeMesh(
            'depot_comms_sponson',
            makeRoundedBox(0.58 * S, mastBaseH, 0.64 * S, 0.05 * S, 2, 2.45),
            matTrim
        ));
        mastSponson.position.set(mastX, deckTopY + mastBaseH * 0.5 - 0.015 * S, mastZ);
        animGroup.add(mastSponson);

        const mastTopY = wallBaseY + L.hullH + 0.95 * S;
        makeStrutBetween(
            'depot_comms_mast',
            [mastX, deckTopY + mastBaseH - 0.04 * S, mastZ],
            [mastX, mastTopY, mastZ],
            [0.09 * S, 0.065 * S], matMetal, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'depot_comms_hull_tie',
            [-L.hullW * 0.44, wallBaseY + L.hullH * 0.72, mastZ],
            [mastX, wallBaseY + L.hullH * 0.72, mastZ],
            0.05 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
        );

        const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [mastX, mastTopY, mastZ], {
            role: 'radar_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 15, spinAxis: 'y' }
        });
        const dishHub = makeMesh('radar_dish_hub', makeRoundedBox(0.22 * S, 0.20 * S, 0.24 * S, 0.04 * S, 1, 2.5), matTrim);
        const dishCup = markNamedPart(makeMesh(
            'radar_dish_cup',
            makeLatheProfile([
                [0, 0], [0.18 * S, 0.02 * S], [L.rDish * 0.72, 0.12 * S],
                [L.rDish, 0.24 * S], [L.rDish * 0.94, 0.26 * S],
                [L.rDish * 0.65, 0.15 * S], [0, 0.05 * S]
            ], 16),
            matArmor
        ));
        dishCup.rotation.x = Math.PI * 0.38;
        dishCup.position.set(0, 0.06 * S, 0.08 * S);
        const dishFeed = makeMesh(
            'radar_feed_horn',
            makeLatheProfile([[0, 0], [0.035 * S, 0], [0.055 * S, 0.28 * S], [0, 0.32 * S]], 8),
            matGlow,
            false
        );
        dishFeed.rotation.x = Math.PI * 0.38;
        dishFeed.position.set(0, 0.11 * S, 0.12 * S);
        rotorPivot.add(dishHub, dishCup, dishFeed);

        // Front-Right Exterior Supply Crate Stack clamped inside plinth footprint
        const crateStackX = -Math.min(deckW * 0.5 - 0.52 * S, L.hullW * 0.42);
        const crateStackZ = Math.min(deckD * 0.5 - 0.44 * S, L.hullD * 0.5 + 0.34 * S);
        const extCrate1 = markNamedPart(makeMesh(
            'exterior_supply_crate_1',
            makeRoundedBox(0.68 * S, 0.44 * S, 0.52 * S, 0.04 * S, 2, 2.45),
            matCrate
        ));
        extCrate1.position.set(crateStackX, deckTopY + 0.205 * S, crateStackZ);
        extCrate1.rotation.y = 0.14;
        const extCrate2 = makeMesh(
            'exterior_supply_crate_2',
            makeRoundedBox(0.46 * S, 0.34 * S, 0.38 * S, 0.035 * S, 2, 2.45),
            matFaction
        );
        extCrate2.position.set(crateStackX + 0.05 * S, deckTopY + 0.58 * S, crateStackZ - 0.02 * S);
        extCrate2.rotation.y = -0.18;
        animGroup.add(extCrate1, extCrate2);
    }

    // 7. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, bayZ + L.bayD * 0.5 + 0.38 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cargo_slot_1', animGroup, [L.bayW * 0.5 + 0.42 * S, deckTopY, Math.min(deckD * 0.5 - 0.36 * S, bayZ + 0.28 * S)], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', animGroup, [-(L.bayW * 0.5 + 0.42 * S), deckTopY, Math.min(deckD * 0.5 - 0.36 * S, bayZ + 0.28 * S)], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_depot_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hullMesh, roofCapMesh], { name: 'col_depot_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });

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