// Asset: rts_resource_depot | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical miniature-diorama RTS mineral drop-off bunker with twin storage silos, faceted ore bin, and tiered gantry crane.
// Rig: static_diorama | Sockets: front_entry, roof_mount, port_a | Colliders: plinth + main hull

export const meta = {
    id: 'rts_resource_depot',
    name: 'RTS Resource Depot',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'resource_dropoff', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'building', 'depot', 'refinery', 'base', 'sci_fi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'crimson_dominion', 'sand_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        depotTier: { type: 'select', group: 'structure', default: 'standard', options: ['outpost', 'standard', 'fortress'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Depot', values: { colorway: 'vanguard_blue', accentColor: '', footprintWidth: 4.8, depotTier: 'standard', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Outpost', values: { colorway: 'sand_syndicate', accentColor: '', footprintWidth: 4.2, depotTier: 'outpost', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dominion Fortress', values: { colorway: 'crimson_dominion', accentColor: '', footprintWidth: 5.4, depotTier: 'fortress', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Depot', values: { colorway: 'vanguard_blue', accentColor: '#00E5FF', footprintWidth: 4.8, depotTier: 'fortress', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Sand Relay', values: { colorway: 'sand_syndicate', accentColor: '#FF9E2C', footprintWidth: 5.1, depotTier: 'outpost', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_harvester_truck', 'rts_mineral_crystal_node', 'rts_defense_turret', 'rts_command_center'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_dominion', 'sand_syndicate'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const depotTier = pick(options.depotTier, ['outpost', 'standard', 'fortress'], 'standard');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, depotTier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_blue: { hull: '#38629B', trim: '#28364A', concrete: '#7D848E', steel: '#A8B5C4', hazard: '#E5A93B', glow: '#00E5FF' },
        crimson_dominion: { hull: '#A1363E', trim: '#322B30', concrete: '#747880', steel: '#9CA6B2', hazard: '#E89B32', glow: '#FF6B3D' },
        sand_syndicate: { hull: '#C79B58', trim: '#463E34', concrete: '#8A8478', steel: '#AEB3B8', hazard: '#D97B29', glow: '#38F29C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isStandardPlus = depotTier === 'standard' || depotTier === 'fortress';
    const isFortress = depotTier === 'fortress';
    const wallTaper = clamp(roleProfile.wallTaper, 0.90, 0.94, 0.92);

    const plinthW = (footprintWidth + 1.1) * S;
    const plinthH = 0.26 * S;
    const plinthD = 5.0 * S;
    const hullW = footprintWidth * 0.64 * S;
    const hullH = (isFortress ? 2.45 : 2.20) * S;
    const hullD = 2.72 * S;
    const hullZ = -0.58 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        hullW, hullH, hullD, hullZ,
        hullBaseY: plinthH - 0.02 * S,
        hullFrontZ: hullZ + hullD * 0.5,
        hullRearZ: hullZ - hullD * 0.5,
        dadoH: 0.50 * S,
        bayW: hullW * 0.58,
        bayH: 1.46 * S,
        bayD: 0.32 * S,
        bayRecess: 0.22 * S,
        roofW: hullW * 0.96,
        roofH: 0.34 * S,
        roofD: hullD * 0.96,
        monW: hullW * 0.54,
        monH: 0.40 * S,
        monD: hullD * 0.50,
        rSilo: 0.40 * S,
        siloH: (isFortress ? 2.35 : 2.05) * S,
        binW: 0.84 * S,
        binH: 0.52 * S,
        binD: 1.32 * S,
        apronW: hullW * 0.58 + 0.52 * S,
        apronH: 0.06 * S,
        apronD: 1.24 * S,
        rBollard: 0.08 * S,
        rPipe: 0.085 * S,
        rBeacon: 0.14 * S
    });

    const matConcrete = makeMat('mat_depot_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matHull = makeMat('mat_depot_hull', 'primary_surface', { color: pal.hull, roughness: 0.50, metalness: 0.14, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_depot_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.24, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_depot_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matHazard = makeMat('mat_depot_hazard', 'metal_hardware', { color: pal.hazard, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82 });
    const matGlass = makeMat('mat_depot_glass', 'glass_clear', { color: '#9AD8F4', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.55, depthWrite: false });
    const matGlow = makeMat('mat_depot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_depot_hull) matByName.mat_depot_hull.color.set(p.hull);
        if (matByName.mat_depot_trim) matByName.mat_depot_trim.color.set(p.trim);
        if (matByName.mat_depot_concrete) matByName.mat_depot_concrete.color.set(p.concrete);
        if (matByName.mat_depot_steel) matByName.mat_depot_steel.color.set(p.steel);
        if (matByName.mat_depot_hazard) matByName.mat_depot_hazard.color.set(p.hazard);
        if (matByName.mat_depot_glow) {
            matByName.mat_depot_glow.color.set(g);
            setDayEmissive(matByName.mat_depot_glow, g, 0.32);
            setNightEmissive(matByName.mat_depot_glow, g, 1.45);
        }
    });

    // 1. Foundation Plinth & Front Loading Apron
    const plinth = markNamedPart(makeMesh('depot_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4)), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronZ = L.hullFrontZ + L.apronD * 0.5 + 0.12 * S;
    const apron = markNamedPart(makeMesh('depot_loading_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.02 * S, 2, 2.5), matTrim));
    apron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.01 * S, apronZ);
    animGroup.add(apron);

    const apronDecalMat = makeCanvasDecal('mat_depot_apron_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A313C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        const stripeW = w * 0.11;
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripeW * 1.8, 0);
            ctx2d.lineTo(i * stripeW * 1.8 + stripeW, 0);
            ctx2d.lineTo(i * stripeW * 1.8 + stripeW - h * 0.25, h * 0.16);
            ctx2d.lineTo(i * stripeW * 1.8 - h * 0.25, h * 0.16);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripeW * 1.8, h * 0.84);
            ctx2d.lineTo(i * stripeW * 1.8 + stripeW, h * 0.84);
            ctx2d.lineTo(i * stripeW * 1.8 + stripeW - h * 0.25, h);
            ctx2d.lineTo(i * stripeW * 1.8 - h * 0.25, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(w * 0.08, h * 0.24, w * 0.84, h * 0.52);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DROP ZONE', w * 0.5, h * 0.5, w * 0.74);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08, transparent: false });
    mountSurfaceDecal('depot_apron_markings', apron, apronDecalMat, [L.apronW * 0.88, L.apronD * 0.82], { face: '+y', surfaceOffset: 0.005 * S, parent: animGroup });

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.35, 0], [L.rBollard * 1.35, 0.08 * S],
        [L.rBollard, 0.12 * S], [L.rBollard * 0.92, 0.44 * S], [L.rBollard * 0.62, 0.50 * S], [0, 0.50 * S]
    ], 10);
    const bollardX = Math.min(L.apronW * 0.5 + 0.18 * S, L.plinthW * 0.5 - 0.18 * S);
    for (const sx of [-1, 1]) {
        for (const [bi, bz] of [[1, L.hullFrontZ + 0.42 * S], [2, L.hullFrontZ + 1.18 * S]]) {
            const b = makeMesh(`depot_bollard_${sx > 0 ? 'l' : 'r'}_${bi}`, bollardGeo, matHazard);
            b.position.set(sx * bollardX, L.plinthH - 0.015 * S, Math.min(bz, L.plinthD * 0.5 - 0.18 * S));
            animGroup.add(b);
        }
    }
    bollardGeo.dispose();

    // 2. Main Armored Bunker Hull, Dado & Corner Buttresses
    const hullMesh = markNamedPart(makeMesh('depot_main_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.09 * S, 2, 2.45, wallTaper)), matHull));
    hullMesh.position.set(0, L.hullBaseY + L.hullH * 0.5, L.hullZ);
    animGroup.add(hullMesh);

    const dadoMesh = makeMesh('depot_armor_dado', makeRoundedBox(L.hullW + 0.12 * S, L.dadoH, L.hullD + 0.12 * S, 0.06 * S, 2, 2.5), matTrim);
    dadoMesh.position.set(0, L.hullBaseY + L.dadoH * 0.5, L.hullZ);
    animGroup.add(dadoMesh);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.hullH * 0.90, 0.30 * S, 0.04 * S, 2, 2.5, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`depot_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            rib.position.set(sx * (L.hullW * 0.48), L.hullBaseY + L.hullH * 0.45, L.hullZ + sz * (L.hullD * 0.47));
            animGroup.add(rib);
        }
    }
    buttressGeo.dispose();

    // 3. Front Recessed Harvester Drop-Off Bay & Blast Lintel
    const bayCenterZ = L.hullFrontZ + L.bayRecess - L.bayD * 0.5 + 0.02 * S;
    const bayFrame = markNamedPart(makeMesh('depot_dropoff_bay', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.12 * S, L.bayRecess, 0.02 * S), matTrim));
    bayFrame.position.set(0, L.hullBaseY + L.bayH * 0.5, bayCenterZ);
    animGroup.add(bayFrame);

    const shutterSlatGeo = makeRoundedBox(L.bayW - 0.28 * S, 0.16 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    const shutterZ = bayCenterZ + L.bayD * 0.5 - L.bayRecess + 0.04 * S;
    for (let k = 0; k < 5; k++) {
        const slat = makeMesh(`depot_shutter_slat_${k + 1}`, shutterSlatGeo, k === 0 ? matHazard : matSteel);
        slat.position.set(0, L.hullBaseY + 0.22 * S + k * 0.22 * S, shutterZ);
        animGroup.add(slat);
    }
    shutterSlatGeo.dispose();

    const lintelW = L.bayW + 0.34 * S;
    const lintelH = 0.38 * S;
    const lintelD = 0.44 * S;
    const lintelY = L.hullBaseY + L.bayH + lintelH * 0.5 - 0.02 * S;
    const lintelZ = L.hullFrontZ + lintelD * 0.5 - 0.08 * S;
    const blastLintel = markNamedPart(makeMesh('depot_blast_lintel', bakeConvexEdgeHighlight(makeRoundedBox(lintelW, lintelH, lintelD, 0.04 * S, 2, 2.5)), matTrim));
    blastLintel.position.set(0, lintelY, lintelZ);
    animGroup.add(blastLintel);

    const statusBar = makeMesh('depot_bay_status_bar', makeRoundedBox(L.bayW * 0.72, 0.07 * S, 0.05 * S, 0.015 * S, 1, 2.5), matGlow, false);
    statusBar.position.set(0, lintelY - lintelH * 0.36, lintelZ + lintelD * 0.5 + 0.015 * S);
    animGroup.add(statusBar);

    const lintelDecalMat = makeCanvasDecal('mat_depot_lintel_id', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hull;
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(24, h * 0.22, 22, h * 0.56);
        ctx2d.fillRect(w - 46, h * 0.22, 22, h * 0.56);
        ctx2d.fillStyle = '#F5F8FC';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DEPOT-01', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 512, height: 192, roughness: 0.40, metalness: 0.16, transparent: false });
    mountSurfaceDecal('depot_lintel_sign', blastLintel, lintelDecalMat, [lintelW * 0.70, lintelH * 0.62], { face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    // 4. Sloped Armored Roof Deck, Clerestory Monitor & Beacon Core
    const roofBaseY = L.hullBaseY + L.hullH - 0.04 * S;
    const roofDeck = markNamedPart(makeMesh('depot_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.08 * S, 2, 2.4, 0.86)), matTrim));
    roofDeck.position.set(0, roofBaseY + L.roofH * 0.5, L.hullZ);
    animGroup.add(roofDeck);

    const monBaseY = roofBaseY + L.roofH - 0.02 * S;
    const roofMonitor = markNamedPart(makeMesh('depot_roof_monitor', bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, L.monD, 0.06 * S, 2, 2.45, 0.86)), matHull));
    roofMonitor.position.set(0, monBaseY + L.monH * 0.5, L.hullZ);
    animGroup.add(roofMonitor);

    const monGlass = makeMesh('depot_monitor_skylight', makeRoundedBox(L.monW * 0.72, 0.14 * S, L.monD * 0.82, 0.02 * S, 1, 2.5), matGlass, false);
    monGlass.position.set(0, monBaseY + L.monH * 0.54, L.hullZ);
    animGroup.add(monGlass);

    const monGlowCore = makeMesh('depot_monitor_glow', makeRoundedBox(L.monW * 0.60, 0.10 * S, L.monD * 0.68, 0.015 * S, 1, 2.5), matGlow, false);
    monGlowCore.position.set(0, monBaseY + L.monH * 0.52, L.hullZ);
    animGroup.add(monGlowCore);

    const roofMotifMat = makeCanvasDecal('mat_depot_roof_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.hazard, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.20, transparent: false });
    mountSurfaceDecal('depot_roof_emblem', roofMonitor, roofMotifMat, [L.monW * 0.68, L.monD * 0.68], { face: '+y', surfaceOffset: 0.006 * S, parent: animGroup });

    const beaconBaseY = monBaseY + L.monH - 0.02 * S;
    const beaconCollar = makeMesh('depot_beacon_collar', makeLatheProfile([
        [0, 0], [L.rBeacon * 1.45, 0], [L.rBeacon * 1.35, 0.12 * S], [L.rBeacon * 1.05, 0.16 * S], [0, 0.16 * S]
    ], 12), matSteel);
    beaconCollar.position.set(0, beaconBaseY, L.hullZ);
    const beaconCore = markNamedPart(makeMesh('beacon_core', makeLatheProfile([
        [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon, 0.14 * S], [L.rBeacon * 0.72, 0.26 * S], [0, 0.28 * S]
    ], 12), matGlow, false));
    beaconCore.position.set(0, beaconBaseY + 0.14 * S, L.hullZ);
    animGroup.add(beaconCollar, beaconCore);

    // 5. Left-Side Resource Storage Silos (-X, clamped strictly inside plinth)
    const siloX = -Math.min(L.hullW * 0.5 + L.rSilo + 0.14 * S, L.plinthW * 0.5 - L.rSilo - 0.14 * S);
    const siloZs = isStandardPlus ? [L.hullZ - 0.50 * S, L.hullZ + 0.50 * S] : [L.hullZ];
    const siloGeo = makeLatheProfile([
        [0, 0], [L.rSilo * 1.08, 0], [L.rSilo * 1.08, 0.16 * S],
        [L.rSilo, 0.22 * S], [L.rSilo, L.siloH * 0.80],
        [L.rSilo * 0.88, L.siloH * 0.92], [L.rSilo * 0.54, L.siloH], [0, L.siloH]
    ], 14);
    const siloBandGeo = makeLatheProfile([
        [0, 0], [L.rSilo * 1.09, 0], [L.rSilo * 1.09, 0.10 * S], [0, 0.10 * S]
    ], 14);
    const sightGeo = makeRoundedBox(0.10 * S, L.siloH * 0.44, 0.10 * S, 0.02 * S, 1, 2.5);
    for (const [si, sz] of siloZs.entries()) {
        const silo = markNamedPart(makeMesh(`depot_silo_${si + 1}`, siloGeo, matSteel));
        silo.position.set(siloX, L.plinthH - 0.02 * S, sz);
        const band = makeMesh(`depot_silo_band_${si + 1}`, siloBandGeo, matHazard);
        band.position.set(siloX, L.plinthH + L.siloH * 0.48, sz);
        const sight = makeMesh(`depot_silo_sight_${si + 1}`, sightGeo, matGlow, false);
        sight.position.set(siloX - L.rSilo * 0.92, L.plinthH + L.siloH * 0.48, sz);
        animGroup.add(silo, band, sight);

        makeStrutBetween(
            `depot_silo_pipe_${si + 1}`,
            [siloX + L.rSilo * 0.65, L.plinthH + L.siloH * 0.72, sz],
            [-(L.hullW * 0.44), L.plinthH + L.siloH * 0.62, sz],
            L.rPipe, matTrim, { parent: animGroup, embed: 0.04 * S }
        );
    }
    siloGeo.dispose(); siloBandGeo.dispose(); sightGeo.dispose();

    // 6. Right-Side Mineral Ore Hopper Bin + Faceted Crystals (+X Hero Asymmetry)
    const binX = Math.min(L.hullW * 0.5 + L.binW * 0.5 + 0.14 * S, L.plinthW * 0.5 - L.binW * 0.5 - 0.14 * S);
    const binZ = L.hullZ + 0.16 * S;
    const oreBin = markNamedPart(makeMesh('depot_ore_hopper', makeRecessedPanel(L.binW, L.binH, L.binD, 0.09 * S, 0.34 * S, 0.02 * S, { upAxis: '+y' }), matTrim));
    oreBin.position.set(binX, L.plinthH + L.binH * 0.5 - 0.015 * S, binZ);
    animGroup.add(oreBin);

    const crystalOffsets = [
        [0.00, 0.00, 0.68, 0.22],
        [-0.14, 0.28, 0.54, 0.18],
        [0.14, -0.26, 0.58, 0.19],
        [-0.12, -0.30, 0.46, 0.16],
        [0.13, 0.26, 0.48, 0.16]
    ];
    for (const [ci, [dx, dz, ch, rCry]] of crystalOffsets.entries()) {
        const cryGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rCry * 0.85 * S, 0], [rCry * S, ch * 0.62 * S], [0, ch * S]
        ], 6)));
        const crystal = makeMesh(`depot_ore_crystal_${ci + 1}`, cryGeo, matGlow);
        crystal.position.set(binX + dx * S, L.plinthH + 0.14 * S, binZ + dz * S);
        crystal.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI * 2, (rand() - 0.5) * 0.28);
        animGroup.add(crystal);
    }

    // 7. Back-3/4 Industrial Detail (-Z: Rear Exhaust Manifold, Stacks & Service Hatch)
    const rearHatchD = 0.20 * S;
    const rearHatchRecess = 0.11 * S;
    const rearHatchCenterZ = L.hullRearZ - rearHatchRecess + rearHatchD * 0.5 - 0.02 * S;
    const rearHatch = markNamedPart(makeMesh('depot_rear_hatch', makeRecessedPanel(0.92 * S, 0.98 * S, rearHatchD, 0.09 * S, rearHatchRecess, 0.018 * S, { face: '-z' }), matSteel));
    rearHatch.position.set(-0.36 * S, L.hullBaseY + 0.72 * S, rearHatchCenterZ);
    animGroup.add(rearHatch);

    const exhaustBox = makeMesh('depot_rear_exhaust_box', makeRoundedBox(0.76 * S, 0.72 * S, 0.34 * S, 0.04 * S, 2, 2.5), matTrim);
    exhaustBox.position.set(0.56 * S, L.hullBaseY + 0.74 * S, L.hullRearZ - 0.12 * S);
    animGroup.add(exhaustBox);

    const stackGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 1.05 * S], [0.13 * S, 1.15 * S], [0.12 * S, 1.24 * S], [0, 1.24 * S]
    ], 10);
    for (const [ei, ex] of [[1, 0.38 * S], [2, 0.74 * S]]) {
        const stack = makeMesh(`depot_exhaust_stack_${ei}`, stackGeo, matSteel);
        stack.position.set(ex, L.hullBaseY + 1.02 * S, L.hullRearZ - 0.16 * S);
        animGroup.add(stack);
    }
    stackGeo.dispose();

    // 8. Tiered Structure Extensions (Standard Comms Mast / Fortress Overhead Gantry & Parapets)
    if (isStandardPlus) {
        const mastX = L.roofW * 0.30;
        const mastZ = L.hullZ - L.roofD * 0.28;
        const mastBaseY = roofBaseY + L.roofH - 0.03 * S;
        const mastTopY = mastBaseY + 1.38 * S;
        makeStrutBetween('depot_comms_mast', [mastX, mastBaseY, mastZ], [mastX, mastTopY, mastZ], [0.065 * S, 0.038 * S], matSteel, { parent: animGroup, embed: 0.04 * S });
        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.34 * S, 0.16 * S], [0.32 * S, 0.19 * S], [0.04 * S, 0.05 * S], [0, 0.05 * S]
        ], 12);
        const dish = markNamedPart(makeMesh('depot_comms_dish', dishGeo, matHull));
        dish.position.set(mastX, mastTopY - 0.24 * S, mastZ + 0.08 * S);
        dish.rotation.set(0.95, 0.32, 0);
        const tipLamp = makeMesh('depot_mast_beacon', makeLatheProfile([[0, 0], [0.06 * S, 0.04 * S], [0.05 * S, 0.11 * S], [0, 0.13 * S]], 8), matGlow, false);
        tipLamp.position.set(mastX, mastTopY - 0.01 * S, mastZ);
        animGroup.add(dish, tipLamp);
    }

    if (isFortress) {
        const legX = Math.min(L.apronW * 0.5 + 0.22 * S, L.plinthW * 0.5 - 0.16 * S);
        const legZ = L.hullFrontZ + 0.78 * S;
        const bridgeY = L.hullBaseY + L.hullH + 0.18 * S;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`gantry_leg_${tag}_f`, [sx * legX, L.plinthH, legZ + 0.26 * S], [sx * legX, bridgeY, legZ], 0.08 * S, matHazard, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`gantry_leg_${tag}_b`, [sx * legX, L.plinthH, legZ - 0.26 * S], [sx * legX, bridgeY, legZ], 0.08 * S, matHazard, { parent: animGroup, embed: 0.04 * S });
        }
        const gantryBeam = markNamedPart(makeMesh('depot_gantry_beam', bakeConvexEdgeHighlight(makeRoundedBox(legX * 2 + 0.36 * S, 0.24 * S, 0.32 * S, 0.03 * S, 2, 2.5)), matHazard));
        gantryBeam.position.set(0, bridgeY, legZ);
        const trolley = makeMesh('depot_gantry_trolley', makeRoundedBox(0.56 * S, 0.28 * S, 0.42 * S, 0.03 * S, 2, 2.5), matTrim);
        trolley.position.set(0.28 * S, bridgeY - 0.14 * S, legZ);
        const clawBase = makeMesh('depot_gantry_claw', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.26 * S, 0.14 * S], [0.14 * S, 0.22 * S], [0, 0.22 * S]], 10), matSteel);
        clawBase.position.set(0.28 * S, bridgeY - 0.68 * S, legZ);
        makeStrutBetween('gantry_hoist_cable_l', [0.18 * S, bridgeY - 0.24 * S, legZ], [0.20 * S, bridgeY - 0.50 * S, legZ], 0.02 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('gantry_hoist_cable_r', [0.38 * S, bridgeY - 0.24 * S, legZ], [0.36 * S, bridgeY - 0.50 * S, legZ], 0.02 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        animGroup.add(gantryBeam, trolley, clawBase);

        const parapetGeo = makeRoundedBox(0.46 * S, 0.26 * S, 0.46 * S, 0.04 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const par = makeMesh(`depot_parapet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, parapetGeo, matHull);
                par.position.set(sx * (L.roofW * 0.36), roofBaseY + L.roofH + 0.10 * S, L.hullZ + sz * (L.roofD * 0.34));
                animGroup.add(par);
            }
        }
        parapetGeo.dispose();
    }

    // 9. Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.apronH, apronZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, beaconBaseY + 0.42 * S, L.hullZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [siloX - L.rSilo - 0.04 * S, L.plinthH + 0.58 * S, siloZs[0]], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_depot_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hullMesh, roofDeck, roofMonitor], { name: 'col_depot_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}